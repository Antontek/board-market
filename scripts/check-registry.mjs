// 檢查修改 registry.json 的 PR（.github/workflows/check-registry.yml）：
//   node scripts/check-registry.mjs --base-ref origin/main [--summary <檔案>]
//
//   1. registry.json 的格式（scripts/lib.mjs 的 checkRegistry）
//   2. 與 --base-ref 比較，列出新增或變更的廠商、套件（供維護者審核廠商名稱）
//   3. 新增或變更 repo 的套件：以 check-zip.mjs 檢查 repo 最新的 Release（尚未發布 Release 時僅提醒）
// 結果寫在 --summary（GitHub Actions 的 GITHUB_STEP_SUMMARY）。通過檢查也不會自動合併：登記須由維護者確認後合併
import { execFile } from 'node:child_process'
import { appendFile } from 'node:fs/promises'
import { promisify } from 'node:util'
import { checkPackage } from './check-zip.mjs'
import { download, listReleases } from './github.mjs'
import { assetNames, checkRegistry, compareVersions, findAsset, firstLine, option, readPlatform, readRegistry, ROOT, TAG } from './lib.mjs'

const run = promisify(execFile)
const BASE = option('--base-ref')
const SUMMARY = option('--summary')

const lines = []
const say = text => {
  lines.push(text)
  console.log(text)
}

const { registry, problems } = await readRegistry()
let base = { vendors: {}, packages: [] }
if (BASE) {
  try {
    const { stdout } = await run('git', ['show', `${BASE}:registry.json`], { cwd: ROOT })
    base = checkRegistry(JSON.parse(stdout)).registry
  } catch {
    /* main 尚無 registry.json */
  }
}

say('## 檢查登記清單')
if (problems.length) say(problems.map(p => `- ✗ ${p}`).join('\n'))

// ── 廠商 ──
for (const [vendor, owners] of Object.entries(registry.vendors)) {
  const before = base.vendors[vendor]
  if (!before) say(`- 新的廠商名稱 \`${vendor}\`（帳號：${owners.join('、')}）：請確認此名稱可由該帳號使用`)
  else if (JSON.stringify(before) !== JSON.stringify(owners)) say(`- 廠商 \`${vendor}\` 的帳號變更：${before.join('、')} → ${owners.join('、')}`)
}
for (const vendor of Object.keys(base.vendors)) if (!registry.vendors[vendor]) say(`- 移除廠商 \`${vendor}\``)

// ── 套件 ──
const platform = await readPlatform()
const failures = [...problems]
for (const pkg of registry.packages) {
  const before = base.packages.find(p => p.id === pkg.id)
  if (before && before.repo === pkg.repo) {
    if (before.disabled !== pkg.disabled) say(`- \`${pkg.id}\`：${pkg.disabled ? `下架（${pkg.disabled}）` : '重新上架'}`)
    continue
  }
  say(before ? `- \`${pkg.id}\` 的 repo 變更：${before.repo} → ${pkg.repo}` : `- 新登記的套件 \`${pkg.id}\`（${pkg.repo}）`)
  if (problems.length) continue
  try {
    const release = (await listReleases(pkg.repo))
      .filter(r => !r.draft && !r.prerelease && TAG.test(r.tag))
      .sort((a, b) => compareVersions(TAG.exec(b.tag)[1], TAG.exec(a.tag)[1]))[0]
    if (!release) {
      say('  - 尚未發布 Release：登記合併後，發布 Release（附加 npm run pack 產生的 zip）即會開立審核 PR')
      continue
    }
    const version = TAG.exec(release.tag)[1]
    const asset = findAsset(release, pkg.id, version)
    if (!asset) {
      failures.push(`${pkg.id}：Release ${release.tag} 沒有附加 ${assetNames(pkg.id, version).join(' 或 ')}`)
      say(`  - ✗ Release ${release.tag} 沒有附加 ${assetNames(pkg.id, version).join(' 或 ')}（Board Kit 的 npm run pack 產生的檔案）`)
      continue
    }
    const r = checkPackage(await download(asset.url), { id: pkg.id, version, repo: pkg.repo, platform })
    if (r.ok) say(`  - ✓ Release ${release.tag} 的 ${asset.name} 檢查通過`)
    else {
      failures.push(`${pkg.id}：Release ${release.tag} 未通過檢查`)
      say(`  - ✗ Release ${release.tag} 的 ${asset.name} 未通過檢查：\n${r.problems.map(p => `    - ${p}`).join('\n')}`)
    }
    for (const w of r.warnings) say(`    - 提醒：${w}`)
  } catch (e) {
    failures.push(`${pkg.id}：${firstLine(e)}`)
    say(`  - ✗ 無法讀取 https://github.com/${pkg.repo} 的 Release：${firstLine(e)}`)
  }
}
for (const p of base.packages) if (!registry.packages.some(x => x.id === p.id)) say(`- 移除套件 \`${p.id}\`：合併後自開發板商店移除`)

say(failures.length ? `\n**未通過**：${failures.length} 個問題` : '\n**通過**：請確認廠商名稱與 repo 後合併')
if (SUMMARY) await appendFile(SUMMARY, `${lines.join('\n')}\n`)
process.exit(failures.length ? 1 : 0)
