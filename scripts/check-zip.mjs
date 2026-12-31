// 檢查開發板套件的 zip（Board Kit 的 npm run pack 產生的檔案）。
// 開立審核 PR 前（propose.mjs）與檢查登記（check-registry.mjs）時執行；廠商也可在發布前自行執行：
//
//   node scripts/check-zip.mjs <zip> [--id <套件 id>] [--version <版本>]
//
// 本檢查只檢查套件的結構與資訊；積木、程式碼產生等內容由 Board Kit 的 npm run check 檢查（npm run pack 打包前會先執行）。
// 檢查項目：
//   - zip 可正確解開；檔案只能是 npm run pack 產生的種類（board.json、board.js、README、圖示、縮圖、samples/*.obk）
//   - board.json：format、id（廠商.產品線）、version、app、author、name、boards（開發板 id 為 廠商.開發板）、samples、thumbnail
//   - 指定 --id、--version 時，須與 board.json 相同（登記的 id、Release 的 tag）
//   - 編譯工具包（選用）：board.json 的 toolchain 的版本、網址、檔名、sha256（工具包本身於開立審核 PR 前下載檢查，見 check-tools.mjs）
//   - board.js：為 npm run pack 產生的格式；平台功能只能使用開放的路徑（tools/platform.json 的 allowed）；不可 import 其他檔案或網址
import { createHash } from 'node:crypto'
import { readFile } from 'node:fs/promises'
import { pathToFileURL } from 'node:url'
import { toolchainProblems } from './check-tools.mjs'
import { ID, kb, option, rangeProblem, readPlatform, satisfies, vendorOf, VERSION } from './lib.mjs'
import { readZip } from './zip.mjs'

export const PACKAGE_FORMAT = 1 // 網站支援的套件格式（src/lib/boardPackages/load.js 的 PACKAGE_FORMAT）
export const MAX_ZIP = 30 * 1024 * 1024
const FILES = [
  /^board\.json$/,
  /^board\.js$/,
  /^README(\.[a-z]+(-[a-z]+)?)?\.md$/,
  /^icon\.(svg|png)$/,
  /^thumbnail\.(png|jpg|jpeg|webp|svg)$/,
  /^samples\/[^/]+\.obk$/,
]
const HEADER = 'export default function (__platform) {'
const STATIC_IMPORT = /^\s*import\s*(?:[\w*{][^;'"]*?\s*from\s*)?['"][^'"]+['"]/m
const PLATFORM_KEY = /__platform\[("(?:[^"\\]|\\.)*")\]/g

const isText = value =>
  (typeof value === 'string' && value.trim() !== '') ||
  (value && typeof value === 'object' && !Array.isArray(value) && Object.values(value).length > 0 && Object.values(value).every(v => typeof v === 'string' && v.trim()))

/**
 * 檢查套件的 zip。
 * 回傳 { ok, problems, warnings, manifest, files, size, sha256 }：problems 為不能上架的問題，warnings 為提醒。
 * expect：{ id, version, repo }（選用；repo 為登記的 repo，編譯工具包須在同一個 repo）；platform：tools/platform.json 的內容
 */
export function checkPackage(bytes, { id, version, repo, platform } = {}) {
  const buf = Buffer.from(bytes)
  const problems = []
  const warnings = []
  const result = {
    problems,
    warnings,
    manifest: null,
    files: null,
    size: buf.length,
    sha256: createHash('sha256').update(buf).digest('hex'),
  }
  const done = () => ({ ok: problems.length === 0, ...result })

  if (buf.length > MAX_ZIP) {
    problems.push(`zip 超過 ${kb(MAX_ZIP)}（${kb(buf.length)}）`)
    return done()
  }
  let files
  try {
    files = readZip(buf)
  } catch (e) {
    problems.push(`zip 無法解開：${e.message}`)
    return done()
  }
  result.files = files

  // ── 檔案種類 ──
  if (!files['board.json']) {
    const nested = Object.keys(files).find(p => p.endsWith('/board.json'))
    problems.push(nested ? `board.json 須在 zip 的最上層（目前在 ${nested}）：請直接上傳 npm run pack 產生的 zip` : 'zip 內沒有 board.json：請上傳 Board Kit 的 npm run pack 產生的 zip')
    return done()
  }
  const unknown = Object.keys(files).filter(p => !FILES.some(re => re.test(p)))
  if (unknown.length) problems.push(`zip 內有 npm run pack 不會產生的檔案：${unknown.join('、')}`)
  if (!files['board.js']) problems.push('zip 內沒有 board.js')

  // ── board.json ──
  let m
  try {
    m = JSON.parse(files['board.json'].toString('utf8'))
  } catch (e) {
    problems.push(`board.json 不是正確的 JSON：${e.message}`)
    return done()
  }
  result.manifest = m
  if (m?.format !== PACKAGE_FORMAT) problems.push(`board.json 的 format 須為 ${PACKAGE_FORMAT}（目前是 ${m?.format ?? '未填'}）：請以最新的 Board Kit 打包`)
  if (!ID.test(m?.id ?? '')) problems.push('board.json 的 id 須寫成 廠商.產品線（例如 acme.robot）')
  if (!VERSION.test(m?.version ?? '')) problems.push('board.json 的 version 須寫成 主版號.次版號.修訂號（例如 1.0.0）')
  const range = rangeProblem(m?.app)
  if (range) problems.push(`board.json 的 ${range}`)
  else if (platform?.version && !satisfies(platform.version, m.app))
    warnings.push(`board.json 的 app（${m.app}）不包含目前的平台 ${platform.version}：網站更新到符合的平台版本之前，開發板管理不會提供這一版`)
  if (typeof m?.author !== 'string' || !m.author.trim()) problems.push('board.json 須填 author（作者）')
  if (!isText(m?.name)) problems.push('board.json 沒有 name（產品線名稱）：請以最新的 Board Kit 打包')
  if (id && m?.id !== id) problems.push(`board.json 的 id 是 ${m?.id}，登記的是 ${id}`)
  if (version && m?.version !== version) problems.push(`board.json 的 version 是 ${m?.version}，Release 的版本是 ${version}`)

  if (m && !range) problems.push(...toolchainProblems(m, { repo, history: platform?.history }))

  if (!Array.isArray(m?.boards) || !m.boards.length) problems.push('board.json 沒有列出開發板（boards）')
  else {
    const seen = new Set()
    for (const b of m.boards) {
      if (!ID.test(b?.id ?? '') || vendorOf(b.id) !== vendorOf(m.id))
        problems.push(`開發板 id「${b?.id}」須寫成 ${vendorOf(m.id)}.開發板（廠商與套件 id 相同）`)
      if (seen.has(b?.id)) problems.push(`開發板 id「${b?.id}」重複`)
      seen.add(b?.id)
      if (!isText(b?.name)) problems.push(`開發板 ${b?.id} 沒有 name`)
      if (!Array.isArray(b?.codeTypes) || !Array.isArray(b?.transports))
        problems.push(`開發板 ${b?.id} 缺少 codeTypes 或 transports：請以最新的 Board Kit 打包`)
    }
  }
  const samples = Object.keys(files).filter(p => p.startsWith('samples/'))
  if (m?.samples !== samples.length) problems.push(`board.json 的 samples 是 ${m?.samples ?? '未填'}，zip 內有 ${samples.length} 個範例`)
  for (const s of samples) {
    try {
      JSON.parse(files[s].toString('utf8'))
    } catch {
      problems.push(`${s} 不是正確的專案檔（JSON）`)
    }
  }
  if (m?.thumbnail != null && !files[m.thumbnail]) problems.push(`board.json 的 thumbnail 是 ${m.thumbnail}，zip 內沒有這個檔案`)

  // ── board.js ──
  const js = files['board.js']?.toString('utf8') ?? ''
  if (js) {
    if (!js.includes(HEADER) || !/\breturn __board\b/.test(js))
      problems.push('board.js 不是 npm run pack 產生的格式（export default function (__platform) { … return __board }）')
    const exports = js.match(/^\s*export\s/gm)?.length ?? 0
    if (exports !== 1) problems.push(`board.js 只能有一個 export（打包產生的 export default function），目前有 ${exports} 個`)
    const imported = STATIC_IMPORT.exec(js)
    if (imported) problems.push(`board.js 不可 import 其他檔案或網址（第 ${js.slice(0, imported.index).split('\n').length} 行）：平台功能由 __platform 提供，其他程式須打包進 board.js`)
    const allowed = new Set(platform?.allowed ?? [])
    const used = [...new Set([...js.matchAll(PLATFORM_KEY)].map(x => JSON.parse(x[1])))]
    result.platformPaths = used
    const notAllowed = used.filter(p => !allowed.has(p))
    if (platform && notAllowed.length) problems.push(`board.js 用到平台未開放的路徑：${notAllowed.join('、')}`)
  }

  if (!Object.keys(files).some(p => /^README(\.[a-z]+(-[a-z]+)?)?\.md$/.test(p))) warnings.push('沒有 README.md')
  return done()
}

// ── 命令列 ──
if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const path = process.argv[2]
  if (!path || path.startsWith('--')) {
    console.log('用法：node scripts/check-zip.mjs <zip> [--id <套件 id>] [--version <版本>]')
    process.exit(1)
  }
  const platform = await readPlatform()
  const r = checkPackage(await readFile(path), { id: option('--id'), version: option('--version'), platform })
  if (r.manifest) console.log(`${r.manifest.id} ${r.manifest.version}（${kb(r.size)}，sha256 ${r.sha256}）`)
  for (const p of r.problems) console.log(`✗ ${p}`)
  for (const w of r.warnings) console.log(`! ${w}`)
  console.log(r.ok ? '✓ 檢查通過' : `\n${r.problems.length} 個問題，無法上架`)
  process.exit(r.ok ? 0 : 1)
}
