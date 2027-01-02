// 編譯工具包（board.json 的 toolchain，Board Kit 的 npm run pack:tools 產生）的檢查。
// 工具包留在廠商的 GitHub Release，不複製到開發板商店；桌面版依 board.json 記錄的網址下載並比對 sha256。
//   toolchainProblems   board.json 的欄位（check-zip.mjs 使用，不連線）
//   checkToolPackages   下載工具包，確認大小、sha256 與基本內容（propose.mjs 開立審核 PR 前使用）
import { createHash } from 'node:crypto'
import { download } from './github.mjs'
import { compareVersions, kb, sameName, satisfies, VERSION } from './lib.mjs'

const HOSTS = ['mac-arm64', 'mac-x64', 'win-x64', 'linux-x64', 'linux-arm64']
const SERVER_HOST = 'linux-x64' // 編譯伺服器使用，必備；其他系統供桌面版使用，選用
const FQBN = /^[\w.-]+:[\w.-]+:[\w.-]+(:[\w.,=-]+)?$/ // 與編譯伺服器允許的格式相同
const SINCE = '1.7.0' // 支援編譯工具包的平台版本
const MAX_TOOL = 1024 * 1024 * 1024 // 與桌面版的上限相同（網站專案的 electron/toolchain.cjs）
const SHA256 = /^[0-9a-f]{64}$/
const URL_RE = /^https:\/\/github\.com\/([\w.-]+\/[\w.-]+)\/releases\/download\/[\w.-]+\/([\w.-]+\.zip)$/ // 與桌面版允許的網址相同

/** board.json 的 toolchain 的問題；repo：登記的 repo（選用），工具包須在同一個 repo */
export function toolchainProblems(manifest, { repo, history = [] } = {}) {
  const t = manifest.toolchain
  if (t == null) return []
  const problems = []
  const add = text => problems.push(`board.json 的 toolchain：${text}`)
  if (t.id !== 'arduino-cli') add('id 目前僅支援 arduino-cli')
  if (!VERSION.test(t.version ?? '')) add('version 須寫成 主版號.次版號.修訂號')
  const packages = Object.entries(t.packages && typeof t.packages === 'object' ? t.packages : {})
  if (!packages.length) add('沒有任何系統的工具包（packages）')
  else if (!t.packages[SERVER_HOST]) add(`沒有 ${SERVER_HOST} 的工具包：網頁版由編譯伺服器編譯，Linux 的工具包為必備（Windows、Mac 為選用）`)
  if (!Array.isArray(t.fqbns) || !t.fqbns.length || !t.fqbns.every(f => FQBN.test(f)))
    add('沒有開發板的 fqbns：請以最新的 Board Kit 重新打包（npm run pack）')
  for (const [host, p] of packages) {
    if (!HOSTS.includes(host)) add(`不支援的系統 ${host}`)
    const url = URL_RE.exec(p?.url ?? '')
    if (!url) add(`${host} 的 url 須為 GitHub Release 的下載網址`)
    else {
      if (repo && !sameName(url[1], repo)) add(`${host} 的工具包在 ${url[1]}，須放在登記的 repo ${repo}`)
      const name = `${manifest.id}-${host}-arduino-cli-${t.version}.zip`
      if (url[2] !== name) add(`${host} 的檔名是 ${url[2]}，須為 ${name}`)
    }
    if (!SHA256.test(p?.sha256 ?? '')) add(`${host} 的 sha256 不正確`)
    if (!Number.isInteger(p?.size) || p.size <= 0 || p.size > MAX_TOOL) add(`${host} 的 size 不正確（上限 ${kb(MAX_TOOL)}）`)
  }
  const older = history.filter(v => compareVersions(v, SINCE) < 0 && satisfies(v, manifest.app))
  if (older.length) problems.push(`board.json 的 app（${manifest.app}）須改為 ">=${SINCE}"：平台 ${older.join('、')} 不支援編譯工具包`)
  return problems
}

/** zip 內的檔案路徑（只讀目錄，不解壓縮）；不是正確的 zip 時丟出 Error */
function zipNames(buf) {
  const end = buf.lastIndexOf(Buffer.from([0x50, 0x4b, 5, 6]))
  if (end < 0) throw new Error('不是正確的 zip')
  const names = []
  let at = buf.readUInt32LE(end + 16)
  for (let i = 0; i < buf.readUInt16LE(end + 10); i++) {
    if (buf.readUInt32LE(at) !== 0x02014b50) throw new Error('zip 的目錄不正確')
    const length = buf.readUInt16LE(at + 28)
    names.push(buf.toString('utf8', at + 46, at + 46 + length))
    at += 46 + length + buf.readUInt16LE(at + 30) + buf.readUInt16LE(at + 32)
  }
  return names
}

const unique = items => [...new Set(items.filter(Boolean))].sort()

/**
 * 下載並檢查每個系統的工具包。before：目前上架版本的 toolchain（沒有則為 null）。
 * 與上架版本完全相同的工具包不重新下載（reused）。
 * 回傳 { problems, retry, tools: [{ host, url, size, sha256, reused, cores, libraries }] }；
 * retry：下載失敗或內容不符的說明（可能尚未上傳或上傳錯誤，更正後會再檢查，不記錄為未通過）
 */
export async function checkToolPackages(toolchain, before) {
  const result = { problems: [], retry: [], tools: [] }
  for (const [host, p] of Object.entries(toolchain?.packages ?? {})) {
    const old = before?.packages?.[host]
    const reused = old?.sha256 === p.sha256 && old?.url === p.url
    // 桌面版以版本判斷是否重新下載：版本相同但內容不同時，已安裝的使用者不會取得新的內容
    if (old && before.version === toolchain.version && old.sha256 !== p.sha256) {
      result.problems.push(`${host} 的工具包內容已變更，但版本仍是 ${toolchain.version}：請遞增 toolchain.json 的 version 後重新打包`)
      continue
    }
    if (reused) {
      result.tools.push({ host, ...p, reused, cores: [], libraries: [] })
      continue
    }
    let data
    try {
      data = await download(p.url, { maxBytes: p.size, timeout: 600_000 })
    } catch (e) {
      result.retry.push(`${host} 的工具包無法下載（${p.url}）：${e.message}`)
      continue
    }
    if (data.length !== p.size || createHash('sha256').update(data).digest('hex') !== p.sha256) {
      result.retry.push(`${host} 的工具包與 board.json 記錄的不同：請上傳與積木包一起打包的檔案`)
      continue
    }
    try {
      const names = zipNames(data)
      const cli = host.startsWith('win-') ? 'arduino-cli.exe' : 'arduino-cli'
      const missing = [cli, 'arduino-cli.yaml', 'data/package_index.json'].filter(f => !names.includes(f))
      if (missing.length) result.problems.push(`${host} 的工具包內沒有 ${missing.join('、')}`)
      if (names.some(n => n.startsWith('/') || n.includes('\\') || n.split('/').includes('..')))
        result.problems.push(`${host} 的工具包內有不正確的路徑`)
      result.tools.push({
        host,
        ...p,
        reused,
        cores: unique(names.map(n => /^data\/packages\/([^/]+)\/hardware\/([^/]+)\/([^/]+)\//.exec(n)).map(m => m && `${m[1]}:${m[2]} ${m[3]}`)),
        libraries: unique(names.map(n => /^user\/libraries\/([^/]+)\//.exec(n)?.[1])),
      })
    } catch (e) {
      result.problems.push(`${host} 的工具包：${e.message}`)
    }
  }
  return result
}
