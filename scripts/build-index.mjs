// 產生開發板商店（.github/workflows/build-index.yml 於審核 PR 合併、登記清單變更後執行）：
//   node scripts/build-index.mjs --previous <目前的 index 分支> --out <輸出資料夾>
//
// 依 registry.json 與各套件已核准的版本（packages/<id>/versions.json）產生 index 分支：
//   index.json                              網站讀取的清單（格式見網站的 src/lib/boardPackages/remote.js）
//   packages/<id>/<id>-<版本>.zip           每個已核准版本的 zip
//   packages/<id>/<id>-<版本>.icon.svg 等    最新版的圖示、開發板照片（開發板管理顯示未安裝的套件用）
// 已上架的 zip 由 --previous 沿用；新核准的版本自 Release 下載，sha256 須與核准時記錄的相同，
// 最新版的內容另須與 packages/<id>/files/（審核時看到的內容）完全相同，否則不上架並保留原本的版本。
// 寫了 withdrawn（下架原因）的版本、disabled 的套件、不在登記清單的套件不會出現在清單中。
// 有變動時在 GITHUB_OUTPUT 寫入 changed=true
import { createHash } from 'node:crypto'
import { existsSync } from 'node:fs'
import { appendFile, cp, mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { download } from './github.mjs'
import { firstLine, option, readJson, readRegistry, readVersions, ROOT } from './lib.mjs'
import { readZip } from './zip.mjs'

const PREVIOUS = option('--previous')
const OUT = option('--out') ?? 'out'
const FORMAT = 1 // index.json 的格式（網站 remote.js 的 INDEX_FORMAT）

const { registry, problems } = await readRegistry()
if (problems.length) {
  for (const p of problems) console.log(`✗ ${p}`)
  process.exit(1)
}
const previous = PREVIOUS ? await readJson(join(PREVIOUS, 'index.json'), null) : null
const previousEntry = id => previous?.packages?.find(p => p.id === id) ?? null

await rm(OUT, { recursive: true, force: true })
await mkdir(OUT, { recursive: true })
const sha256 = data => createHash('sha256').update(data).digest('hex')
let failed = false

/** 將 --previous 的檔案複製到輸出（成功回傳 true） */
async function keep(path) {
  if (!PREVIOUS || !path || !existsSync(join(PREVIOUS, path))) return false
  await mkdir(join(OUT, path, '..'), { recursive: true })
  await cp(join(PREVIOUS, path), join(OUT, path))
  return true
}

async function readFolder(dir) {
  if (!existsSync(dir)) return {}
  const files = {}
  for (const entry of await readdir(dir, { recursive: true, withFileTypes: true }))
    if (entry.isFile()) {
      const path = join(entry.parentPath, entry.name)
      files[path.slice(dir.length + 1).split('\\').join('/')] = await readFile(path)
    }
  return files
}

/** zip 的內容是否與資料夾完全相同：相同回傳空字串，否則回傳說明 */
function sameContent(zip, folder) {
  const a = readZip(zip)
  const names = new Set([...Object.keys(a), ...Object.keys(folder)])
  for (const name of names) {
    if (!a[name]) return `zip 內沒有 ${name}`
    if (!folder[name]) return `zip 內多了 ${name}`
    if (Buffer.compare(a[name], folder[name]) !== 0) return `${name} 的內容不同`
  }
  return ''
}

async function buildPackage({ id }) {
  const approved = (await readVersions(id)).filter(v => !v.withdrawn)
  if (!approved.length) return null
  const old = previousEntry(id)
  const folder = await readFolder(join(ROOT, 'packages', id, 'files'))
  const manifest = folder['board.json'] ? JSON.parse(folder['board.json'].toString('utf8')) : null
  const versions = []
  let stale = false // packages/<id>/files/ 與已上架的 zip 不同
  for (const v of approved) {
    const file = `packages/${id}/${id}-${v.version}.zip`
    const listed = old?.versions.find(x => x.version === v.version && x.sha256 === v.sha256)
    if (listed && (await keep(listed.file))) {
      versions.push({ ...pick(v), file: listed.file })
      // 已上架的最新版：packages/<id>/files/ 仍須與上架的 zip 相同（避免直接修改 main 的內容後，清單資訊與 zip 不一致）
      if (v.version === manifest?.version) {
        const diff = sameContent(await readFile(join(OUT, listed.file)), folder)
        if (diff) {
          console.log(`[${id}] ✗ packages/${id}/files/ 與已上架的 ${v.version} 不同（${diff}）：清單資訊沿用原本的`)
          failed = true
          stale = true
        }
      }
      continue
    }
    try {
      const data = await download(v.asset)
      if (data.length !== v.size || sha256(data) !== v.sha256)
        throw new Error('Release 的 zip 與審核時的檔案不同（sha256 不符）：核准後檔案被替換，請發布新的版本')
      if (v.version === manifest?.version) {
        const diff = sameContent(data, folder)
        if (diff) throw new Error(`zip 與 packages/${id}/files/ 的內容不同：${diff}`)
      } else if (v === approved[0]) {
        throw new Error(`packages/${id}/files/ 的版本（${manifest?.version ?? '無'}）與 versions.json 的最新版（${v.version}）不同`)
      }
      await mkdir(join(OUT, 'packages', id), { recursive: true })
      await writeFile(join(OUT, file), data)
      versions.push({ ...pick(v), file })
      console.log(`[${id}] ✓ ${v.version} 上架`)
    } catch (e) {
      failed = true
      console.log(`[${id}] ✗ ${v.version} 沒有上架：${firstLine(e)}`)
    }
  }
  if (!versions.length) return null

  // 清單的名稱、開發板、圖示取最新且已上架的版本；最新版未能上架時沿用原本的清單資訊
  const newest = versions[0].version
  if (manifest?.version === newest && !stale) {
    const entry = {
      id,
      name: manifest.name,
      author: manifest.author,
      samples: manifest.samples ?? 0,
      boards: manifest.boards ?? [],
    }
    const icon = ['icon.svg', 'icon.png'].find(n => folder[n])
    if (icon) entry.icon = await asset(id, newest, icon, folder[icon])
    if (manifest.thumbnail && folder[manifest.thumbnail]) entry.image = await asset(id, newest, manifest.thumbnail, folder[manifest.thumbnail])
    return order({ ...entry, versions })
  }
  if (old) {
    for (const path of [old.icon, old.image]) await keep(path)
    const { versions: _, ...listing } = old
    return order({ ...listing, versions })
  }
  console.log(`[${id}] ✗ 沒有可用的清單資訊（packages/${id}/files/ 不是已上架的版本）`)
  failed = true
  return null
}

async function asset(id, version, name, data) {
  const path = `packages/${id}/${id}-${version}.${name}`
  await mkdir(join(OUT, 'packages', id), { recursive: true })
  await writeFile(join(OUT, path), data)
  return path
}

// index.json 的版本欄位（網站使用 version、app、file、size、sha256、notes）
const pick = v => ({ version: v.version, app: v.app, size: v.size, sha256: v.sha256, ...(v.notes ? { notes: v.notes } : {}) })
// 欄位順序與網站 remote.js 的說明相同
const order = e => ({
  id: e.id,
  name: e.name,
  author: e.author,
  ...(e.icon ? { icon: e.icon } : {}),
  ...(e.image ? { image: e.image } : {}),
  samples: e.samples,
  boards: e.boards,
  versions: e.versions.map(v => ({ version: v.version, app: v.app, file: v.file, size: v.size, sha256: v.sha256, ...(v.notes ? { notes: v.notes } : {}) })),
})

const packages = []
for (const pkg of registry.packages) {
  if (pkg.disabled) {
    if (previousEntry(pkg.id)) console.log(`[${pkg.id}] 已下架：${pkg.disabled}`)
    continue
  }
  const entry = await buildPackage(pkg)
  if (entry) packages.push(entry)
}
for (const p of previous?.packages ?? [])
  if (!registry.packages.some(r => r.id === p.id)) console.log(`[${p.id}] 不在登記清單中，自開發板商店移除`)

// 內容沒有變動時保留原本的 updatedAt
const same = previous && JSON.stringify(previous.packages) === JSON.stringify(packages)
const index = { format: FORMAT, updatedAt: same ? previous.updatedAt : new Date().toISOString(), packages }
await writeFile(join(OUT, 'index.json'), `${JSON.stringify(index, null, 2)}\n`)
await writeFile(
  join(OUT, 'README.md'),
  '# 開發板商店（自動產生）\n\n此分支由 main 分支的 `scripts/build-index.mjs` 產生，每次整個替換，**請勿手動修改**。\n\n- `index.json`：開發板商店的清單（網站讀取此檔）\n- `packages/<套件 id>/`：每個已核准版本的 zip，以及最新版的圖示、開發板照片\n',
)
console.log(`\n${packages.length} 個套件（${packages.map(p => `${p.id} ${p.versions[0].version}`).join('、') || '無'}）${same ? '，沒有變動' : ''}`)
if (process.env.GITHUB_OUTPUT) await appendFile(process.env.GITHUB_OUTPUT, `changed=${!same}\n`)
if (failed) process.exitCode = 1 // 有版本未能上架：其他套件照常更新，但讓這次執行顯示為失敗，以便維護者察覺
