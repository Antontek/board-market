// 找新版本並開立審核 PR（.github/workflows/propose.yml 每小時、登記清單變更時執行）：
//   node scripts/propose.mjs --status <目前的 status 分支> --out <輸出資料夾> [--base origin/main] [--remote origin]
//
// 對 registry.json 的每個套件（disabled 的略過）：
//   1. 讀取 repo 的 Release（不含草稿、預先發布），找出比已核准的最新版還新的版本，由新到舊逐一處理
//   2. 下載 Release 附加的 <id>-<版本>-toolbox.zip 或 <id>-<版本>.zip，以 check-zip.mjs 檢查
//      有編譯工具包（board.json 的 toolchain）時，另下載工具包比對 sha256（check-tools.mjs）
//   3. 通過：建立分支 release/<id>-<版本>，內容為 packages/<id>/files/（zip 解開後的內容）與 versions.json（加入這一版），
//      開立合併到 main 的 PR，等待維護者審核；同一套件已有較舊版本的審核 PR 時，將其關閉並改審新版本
//   4. 未通過：記錄在 status 分支（state.json、logs/<id>.txt）；同一個 Release 檔案不重複檢查，廠商修正後須重新上傳檔案或發布新版本
//   5. 已被關閉（未合併）的審核 PR 視為退回，該版本不再開立 PR
// 每個套件同時只會有一個審核 PR（最新且通過檢查的版本）。
// 狀態有變動時在 GITHUB_OUTPUT 寫入 changed=true（status 分支才需要更新）
import { execFile } from 'node:child_process'
import { existsSync } from 'node:fs'
import { appendFile, mkdir, mkdtemp, readdir, readFile, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { promisify } from 'node:util'
import { checkPackage } from './check-zip.mjs'
import { checkToolPackages } from './check-tools.mjs'
import { closePull, createPull, download, openReviewPulls, pullsOf, listReleases, tagCommit } from './github.mjs'
import {
  assetNames,
  branchName,
  compareVersions,
  findAsset,
  firstLine,
  option,
  readJson,
  readPlatform,
  readRegistry,
  readVersions,
  ROOT,
  TAG,
  textOf,
  vendorOf,
} from './lib.mjs'
import { reviewBody } from './review.mjs'

const run = promisify(execFile)
const git = (...args) => run('git', args, { cwd: ROOT, maxBuffer: 64 * 1024 * 1024 })

const STATUS = option('--status')
const OUT = option('--out') ?? 'status-out'
const BASE = option('--base') ?? 'origin/main'
const REMOTE = option('--remote') ?? 'origin'
const LOG_LINES = 400 // 每個套件的紀錄最多保留幾行
const MAX_NOTES = 20

const { registry, problems } = await readRegistry()
if (problems.length) {
  for (const p of problems) console.log(`✗ ${p}`)
  process.exit(1)
}
const platform = await readPlatform()
if (!platform) {
  console.log('✗ 沒有 tools/platform.json：請先執行 node scripts/sync-platform.mjs')
  process.exit(1)
}

// ── 狀態與紀錄（status 分支）──
const previous = STATUS ? await readJson(join(STATUS, 'state.json'), {}) : {}
// failed：未通過檢查的 Release 檔案（套件 id → tag → 檔案識別）
// superseded：因有更新的版本而關閉的審核 PR 分支（不視為退回，也不再開立）
// notes：各套件這一次的狀況；與上一次相同時不寫入紀錄，紀錄才不會每小時增加
const state = {
  failed: structuredClone(previous.failed ?? {}),
  superseded: structuredClone(previous.superseded ?? {}),
  notes: {},
}
const now = new Date().toISOString()
const logs = {}
const log = (id, text) => {
  ;(logs[id] ??= []).push(...text.split('\n').map(l => `${now} ${l}`))
  console.log(`[${id}] ${text}`)
}
const note = (id, text) => {
  state.notes[id] = state.notes[id] ? `${state.notes[id]}\n${text}` : text
}

// ── 處理每個套件 ──
let open = await openReviewPulls()
const listed = new Set() // 已有上架版本的廠商（判斷是否為廠商第一次上架）
for (const p of registry.packages) if ((await readVersions(p.id)).length) listed.add(vendorOf(p.id))

for (const pkg of registry.packages) {
  if (pkg.disabled) continue
  try {
    await proposePackage(pkg)
  } catch (e) {
    note(pkg.id, `✗ 處理時發生錯誤：${firstLine(e)}`)
  }
  const text = state.notes[pkg.id]
  if (text && previous.notes?.[pkg.id] !== text) log(pkg.id, text)
}

async function proposePackage({ id, repo }) {
  const approved = await readVersions(id)
  const latest = approved[0]?.version ?? null
  let releases
  try {
    releases = await listReleases(repo)
  } catch (e) {
    return note(id, `✗ 無法讀取 https://github.com/${repo} 的 Release：${firstLine(e)}`)
  }
  const candidates = releases
    .filter(r => !r.draft && !r.prerelease && TAG.test(r.tag))
    .map(r => ({ ...r, version: TAG.exec(r.tag)[1] }))
    .filter(r => !latest || compareVersions(r.version, latest) > 0)
    .sort((a, b) => compareVersions(b.version, a.version))
  const pending = open.filter(p => p.branch.startsWith(`release/${id}-`))

  for (const r of candidates) {
    const branch = branchName(id, r.version)
    const waiting = pending.find(p => p.branch === branch)
    if (waiting) return note(id, `${r.version} 檢查通過，等待審核：${waiting.url}`)
    const asset = findAsset(r, id, r.version)
    const key = asset ? `${asset.id}:${asset.updatedAt}` : 'none'
    if (state.failed[id]?.[r.tag] === key || state.superseded[branch]) continue
    const past = await pullsOf(branch)
    const rejected = past.find(p => p.state === 'closed' && !p.merged)
    if (rejected) {
      note(id, `${r.version} 已退回（${rejected.url}）：請修正後發布新的版本`)
      continue
    }
    const fail = reason => {
      log(id, `✗ ${r.tag} 未通過，沒有開立審核：${reason}`)
      ;(state.failed[id] ??= {})[r.tag] = key
    }
    if (!asset) {
      fail(`Release 沒有附加 ${assetNames(id, r.version).join(' 或 ')}（Board Kit 的 npm run pack 產生的檔案）`)
      continue
    }
    let bytes
    try {
      bytes = await download(asset.url)
    } catch (e) {
      // 下載失敗可能是暫時的：不記錄為未通過，下次再試
      return note(id, `✗ ${r.tag} 的 ${asset.name} 下載失敗，稍後重試：${firstLine(e)}`)
    }
    const check = checkPackage(bytes, { id, version: r.version, repo, platform })
    if (!check.ok) {
      fail(`檢查沒有通過：\n${check.problems.map(p => `  - ${p}`).join('\n')}`)
      continue
    }

    const prevFiles = await readFolder(join(ROOT, 'packages', id, 'files'))
    const prevManifest = prevFiles['board.json'] ? JSON.parse(prevFiles['board.json'].toString('utf8')) : null
    const tools = await checkToolPackages(check.manifest.toolchain, prevManifest?.toolchain)
    if (tools.problems.length) {
      fail(`編譯工具包沒有通過：\n${tools.problems.map(p => `  - ${p}`).join('\n')}`)
      continue
    }
    // 工具包可能尚未上傳完成：不記錄為未通過，下次再檢查
    if (tools.retry.length) return note(id, `✗ ${r.tag} 的編譯工具包，稍後重試：\n${tools.retry.map(p => `  - ${p}`).join('\n')}`)

    // ── 開立審核 PR ──
    const entry = {
      version: r.version,
      app: check.manifest.app,
      repo,
      tag: r.tag,
      commit: await tagCommit(repo, r.tag),
      release: r.url,
      asset: asset.url,
      size: check.size,
      sha256: check.sha256,
      ...releaseNotes(r.body),
    }
    const prev = {
      entry: approved[0] ?? null,
      files: prevFiles,
      manifest: prevManifest,
    }
    await writeBranch(branch, id, check.files, [entry, ...approved])
    const body = reviewBody({
      pkg: { id, repo },
      release: r,
      next: { entry, manifest: check.manifest, files: check.files, warnings: check.warnings, platformPaths: check.platformPaths, asset: asset.name, tools: tools.tools },
      prev,
      firstOfVendor: !listed.has(vendorOf(id)),
    })
    const pr = await createPull({ branch, title: `上架 ${textOf(check.manifest.name)}（${id}）${r.version}`, body })
    for (const old of pending) {
      await closePull(old.number, `已有新的版本 ${r.version}，改為審核 #${pr.number}。`)
      state.superseded[old.branch] = true
      log(id, `關閉 ${old.url}：改為審核 ${r.version}`)
    }
    open = open.filter(p => !pending.includes(p))
    delete state.failed[id]?.[r.tag]
    return note(id, `${r.version} 檢查通過，等待審核：${pr.url}`)
  }
  if (pending.length) return note(id, `${pending.map(p => p.url).join('、')} 等待審核`)
  if (!candidates.length) note(id, latest ? `目前上架 ${latest}，沒有新的版本` : '尚未發布 Release：請以 v1.0.0 這樣的 tag 發布，並附加 npm run pack 產生的 zip')
}

/** 在 BASE 上建立分支：packages/<id>/files/ 換成這一版的內容、寫入 versions.json，推送到 REMOTE */
async function writeBranch(branch, id, files, versions) {
  const dir = await mkdtemp(join(tmpdir(), 'board-market-'))
  await git('worktree', 'add', '--quiet', '--force', '-B', branch, dir, BASE)
  try {
    const target = join(dir, 'packages', id)
    await rm(join(target, 'files'), { recursive: true, force: true })
    for (const [path, data] of Object.entries(files)) {
      await mkdir(dirname(join(target, 'files', path)), { recursive: true })
      await writeFile(join(target, 'files', path), data)
    }
    await writeFile(join(target, 'versions.json'), `${JSON.stringify(versions, null, 2)}\n`)
    const g = (...args) => run('git', ['-C', dir, ...args])
    await g('add', '-A', `packages/${id}`)
    await g('commit', '--quiet', '-m', `上架 ${id} ${versions[0].version}`)
    await g('push', '--quiet', '--force', REMOTE, `HEAD:refs/heads/${branch}`)
  } finally {
    await git('worktree', 'remove', '--force', dir)
  }
}

/** 資料夾內的所有檔案 → { 相對路徑: Buffer }（資料夾不存在時為空物件） */
async function readFolder(dir) {
  if (!existsSync(dir)) return {}
  const files = {}
  for (const entry of await readdir(dir, { recursive: true, withFileTypes: true })) {
    if (!entry.isFile()) continue
    const path = join(entry.parentPath, entry.name)
    files[path.slice(dir.length + 1).split('\\').join('/')] = await readFile(path)
  }
  return files
}

/**
 * Release 的說明 → versions.json 的 notes（開發板管理顯示「這一版更新了什麼」）。
 * 以「## zh-hant」「## en」等標題分語言時為 { 語言: [項目] }；否則為 [項目]。
 * 項目取「- 」「* 」開頭的行；沒有清單時取每一行文字。
 */
function releaseNotes(body) {
  const LANGS = ['zh-hant', 'zh-hans', 'en', 'ja']
  const sections = {}
  let current = ''
  for (const raw of String(body ?? '').split(/\r?\n/)) {
    const heading = /^#{1,6}\s+(.+?)\s*$/.exec(raw)
    if (heading) {
      const lang = heading[1].toLowerCase()
      current = LANGS.includes(lang) ? lang : current
      continue
    }
    ;(sections[current] ??= []).push(raw)
  }
  const items = lines => {
    const text = lines.map(l => l.trim()).filter(Boolean)
    const bullets = text.filter(l => /^[-*]\s+/.test(l)).map(l => l.replace(/^[-*]\s+/, ''))
    return (bullets.length ? bullets : text).slice(0, MAX_NOTES).map(l => l.slice(0, 300))
  }
  const langs = Object.keys(sections).filter(k => k && items(sections[k]).length)
  if (langs.length) return { notes: Object.fromEntries(langs.map(l => [l, items(sections[l])])) }
  const plain = items(sections[''] ?? [])
  return plain.length ? { notes: plain } : {}
}

// ── 輸出 status 分支 ──
await rm(OUT, { recursive: true, force: true })
await mkdir(join(OUT, 'logs'), { recursive: true })
for (const { id } of registry.packages) {
  const path = `logs/${id}.txt`
  const before = STATUS && existsSync(join(STATUS, path)) ? (await readFile(join(STATUS, path), 'utf8')).split('\n').filter(Boolean) : []
  const all = [...before, ...(logs[id] ?? [])].slice(-LOG_LINES)
  if (all.length) await writeFile(join(OUT, path), `${all.join('\n')}\n`)
}
await writeFile(join(OUT, 'state.json'), `${JSON.stringify(state, null, 2)}\n`)
await writeFile(
  join(OUT, 'README.md'),
  '# 開發板商店的審核狀態（自動產生）\n\n此分支由 main 分支的 `scripts/propose.mjs` 產生，每次整個替換，**請勿手動修改**。\n\n- `logs/<套件 id>.txt`：每個套件的檢查與審核紀錄（未開立審核的原因也在這裡）\n- `state.json`：未通過檢查的 Release 檔案（同一個檔案不重複檢查）\n',
)
const changed =
  Object.keys(logs).length > 0 ||
  JSON.stringify(state) !==
    JSON.stringify({ failed: previous.failed ?? {}, superseded: previous.superseded ?? {}, notes: previous.notes ?? {} })
console.log(`\n完成${changed ? '' : '，沒有變動'}`)
if (process.env.GITHUB_OUTPUT) await appendFile(process.env.GITHUB_OUTPUT, `changed=${changed}\n`)
