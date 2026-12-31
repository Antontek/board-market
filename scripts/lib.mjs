// 共用定義：登記清單的格式與檢查、版本比較、已核准版本的讀取、命令列參數。
// 由 propose.mjs、check-registry.mjs、build-index.mjs、check-zip.mjs 使用。
import { existsSync } from 'node:fs'
import { readFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

export const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')

export const OFFICIAL = 'Antontek' // 官方的 GitHub 組織
export const OFFICIAL_VENDORS = ['obricks', 'antontek'] // 僅限官方使用的廠商名稱
export const RESERVED_VENDORS = ['example'] // Board Kit 範例使用的廠商名稱，不可登記

const NAME = '[a-z][a-z0-9-]*'
export const VENDOR = new RegExp(`^${NAME}$`)
export const ID = new RegExp(`^${NAME}\\.${NAME}$`) // 套件 id：廠商.產品線；開發板 id：廠商.開發板
export const VERSION = /^\d+\.\d+\.\d+$/
export const TAG = /^v?(\d+\.\d+\.\d+)$/ // Release 的 tag：v1.0.0 或 1.0.0
const REPO = /^[A-Za-z0-9-]+\/[A-Za-z0-9._-]+$/

export const vendorOf = id => String(id).split('.')[0]
export const ownerOf = repo => String(repo).split('/')[0]
export const sameName = (a, b) => String(a).toLowerCase() === String(b).toLowerCase()
// Board Kit 的 npm run pack 產生的檔名；有編譯工具包的套件為 -toolbox.zip
export const assetNames = (id, version) => [`${id}-${version}-toolbox.zip`, `${id}-${version}.zip`]
export const findAsset = (release, id, version) => assetNames(id, version).map(n => release.assets.find(a => a.name === n)).find(Boolean)
export const branchName = (id, version) => `release/${id}-${version}` // 審核 PR 的分支

// ── 版本（規則與網站 src/lib/market/version.js 相同）──

/** a 比 b 新回傳正數，相同回傳 0，較舊回傳負數 */
export function compareVersions(a, b) {
  const pa = a.split('.').map(Number)
  const pb = b.split('.').map(Number)
  for (let i = 0; i < 3; i++) if (pa[i] !== pb[i]) return pa[i] - pb[i]
  return 0
}

const PART = /^(>=|<=|>|<|=)?(\d+\.\d+\.\d+)$/
const TESTS = {
  '>=': c => c >= 0,
  '<=': c => c <= 0,
  '>': c => c > 0,
  '<': c => c < 0,
  '=': c => c === 0,
}

/** app 的寫法有誤時回傳說明，正確時回傳空字串 */
export function rangeProblem(range) {
  if (typeof range !== 'string' || !range.trim()) return 'app 須寫成像 ">=1.0.0" 的文字'
  const bad = range
    .trim()
    .split(/\s+/)
    .filter(p => !PART.test(p))
  return bad.length ? `app 的 ${bad.join('、')} 無法辨識：每個條件寫成 >=1.0.0、<2.0.0，以空白分隔` : ''
}

/** version 是否符合 range（未寫 range 視為符合，寫法有誤視為不符合） */
export function satisfies(version, range) {
  if (range == null || range === '') return true
  if (rangeProblem(range)) return false
  return range
    .trim()
    .split(/\s+/)
    .every(part => {
      const [, op = '=', target] = PART.exec(part)
      return TESTS[op](compareVersions(version, target))
    })
}

// ── 檔案 ──

export async function readJson(path, fallback) {
  return existsSync(path) ? JSON.parse(await readFile(path, 'utf8')) : fallback
}

/** 平台資訊（tools/platform.json，由 scripts/sync-platform.mjs 產生）：{ version, history, allowed } */
export const readPlatform = () => readJson(join(ROOT, 'tools/platform.json'), null)

/** 已核准的版本（packages/<id>/versions.json），新的在前；尚未核准任何版本時為空陣列 */
export const readVersions = (id, root = ROOT) => readJson(join(root, 'packages', id, 'versions.json'), [])

// ── 登記清單 ──

/** 讀取並檢查 registry.json：{ registry: { vendors, packages }, problems } */
export async function readRegistry(path = join(ROOT, 'registry.json')) {
  let data
  try {
    data = JSON.parse(await readFile(path, 'utf8'))
  } catch (e) {
    return { registry: { vendors: {}, packages: [] }, problems: [`${path} 無法讀取或不是正確的 JSON：${e.message}`] }
  }
  return checkRegistry(data)
}

/**
 * registry.json 的格式：
 *   vendors    { 廠商名稱: [GitHub 帳號或組織, …] }：廠商名稱於第一次登記時審核，之後僅限所列帳號的 repo 使用
 *   packages   [{ id, repo, disabled? }]：id 為套件 id（廠商.產品線），repo 為發布 Release 的 GitHub repo；
 *              disabled 為下架原因（文字），寫了就不出現在開發板商店
 */
export function checkRegistry(data, path = 'registry.json') {
  const problems = []
  const vendors = data?.vendors && typeof data.vendors === 'object' && !Array.isArray(data.vendors) ? data.vendors : {}
  const packages = Array.isArray(data?.packages) ? data.packages : []
  if (vendors !== data?.vendors) problems.push(`${path} 的 vendors 須寫成 { "廠商名稱": ["GitHub 帳號"] }`)
  if (packages !== data?.packages) problems.push(`${path} 的 packages 須寫成 [ { "id": …, "repo": … } ]`)
  for (const key of Object.keys(data ?? {}))
    if (!['vendors', 'packages'].includes(key)) problems.push(`${path}：無法辨識的欄位 ${key}（只有 vendors、packages）`)

  for (const [vendor, owners] of Object.entries(vendors)) {
    const at = `${path} 的廠商 ${vendor}`
    if (!VENDOR.test(vendor)) problems.push(`${at}：廠商名稱須為小寫英文字母開頭，僅包含小寫英文字母、數字、-`)
    if (RESERVED_VENDORS.includes(vendor)) problems.push(`${at}：${vendor} 為 Board Kit 範例使用的名稱，不可登記`)
    if (!Array.isArray(owners) || !owners.length || owners.some(o => typeof o !== 'string' || !/^[A-Za-z0-9-]+$/.test(o)))
      problems.push(`${at}：須列出可使用此名稱的 GitHub 帳號或組織，例如 ["${OFFICIAL}"]`)
    else if (OFFICIAL_VENDORS.includes(vendor) && owners.some(o => !sameName(o, OFFICIAL)))
      problems.push(`${at}：${vendor} 僅限官方（${OFFICIAL}）使用`)
  }

  const ids = new Set()
  const repos = new Set()
  for (const [i, p] of packages.entries()) {
    const at = `${path} 的第 ${i + 1} 個套件（${p?.id ?? '?'}）`
    for (const key of Object.keys(p ?? {}))
      if (!['id', 'repo', 'disabled'].includes(key)) problems.push(`${at}：無法辨識的欄位 ${key}（只有 id、repo、disabled）`)
    if (!ID.test(p?.id ?? '')) {
      problems.push(`${at}：id 須寫成 廠商.產品線（例如 acme.robot）`)
    } else {
      const vendor = vendorOf(p.id)
      const owners = vendors[vendor]
      if (!owners) problems.push(`${at}：廠商 ${vendor} 尚未登記（vendors 須有 "${vendor}"）`)
      else if (Array.isArray(owners) && REPO.test(p?.repo ?? '') && !owners.some(o => sameName(o, ownerOf(p.repo))))
        problems.push(`${at}：repo 的擁有者 ${ownerOf(p.repo)} 不在廠商 ${vendor} 的帳號清單（${owners.join('、')}）`)
    }
    if (!REPO.test(p?.repo ?? '')) problems.push(`${at}：repo 須寫成 GitHub 的「帳號/repo 名稱」，例如 ${OFFICIAL}/board-xxx`)
    if (p?.disabled != null && (typeof p.disabled !== 'string' || !p.disabled.trim()))
      problems.push(`${at}：disabled 須寫下架的原因（文字）`)
    if (ids.has(p?.id)) problems.push(`${at}：id 重複`)
    if (repos.has(String(p?.repo).toLowerCase())) problems.push(`${at}：repo 重複`)
    ids.add(p?.id)
    repos.add(String(p?.repo).toLowerCase())
  }
  return { registry: { vendors, packages }, problems }
}

// ── 其他 ──

export const option = name => (process.argv.includes(name) ? process.argv[process.argv.indexOf(name) + 1] : null)

export const kb = n => (n >= 1024 * 1024 ? `${(n / 1024 / 1024).toFixed(1)} MB` : `${(n / 1024).toFixed(1)} KB`)

/** 錯誤的最後一行（git、fetch 的錯誤訊息較長） */
export const firstLine = e =>
  String(e?.stderr || e?.message || e)
    .trim()
    .split('\n')
    .pop()

/** 名稱可為文字或 { 語言: 文字 }：取繁體中文，沒有則取第一個 */
export const textOf = value =>
  value && typeof value === 'object' ? (value['zh-hant'] ?? Object.values(value)[0] ?? '') : String(value ?? '')
