// 讀取 zip，不使用外部套件（node:zlib）。
// 支援不壓縮（method 0）與 deflate（method 8）；不支援 zip64 與加密。
// 檔名含 ..、絕對路徑、反斜線，或內容與 CRC 不符時丟出 Error。
import { crc32, inflateRawSync } from 'node:zlib'

const EOCD = 0x06054b50
const CENTRAL = 0x02014b50
const LOCAL = 0x04034b50
export const MAX_ENTRY = 64 * 1024 * 1024 // 單一檔案解壓縮後的上限

const safePath = name =>
  !name.startsWith('/') && !name.includes('\\') && !name.split('/').some(s => s === '' || s === '.' || s === '..')

/** zip 的內容 → { 路徑: Buffer }（不含資料夾項目） */
export function readZip(bytes) {
  const buf = Buffer.isBuffer(bytes) ? bytes : Buffer.from(bytes)
  let eocd = -1
  for (let i = buf.length - 22; i >= Math.max(0, buf.length - 22 - 0xffff); i--)
    if (buf.readUInt32LE(i) === EOCD) {
      eocd = i
      break
    }
  if (eocd < 0) throw new Error('不是正確的 zip')
  const count = buf.readUInt16LE(eocd + 10)
  let p = buf.readUInt32LE(eocd + 16)
  if (count === 0xffff || p === 0xffffffff) throw new Error('不支援 zip64')

  const files = {}
  for (let n = 0; n < count; n++) {
    if (p + 46 > buf.length || buf.readUInt32LE(p) !== CENTRAL) throw new Error('zip 的目錄損毀')
    const flags = buf.readUInt16LE(p + 8)
    const method = buf.readUInt16LE(p + 10)
    const crc = buf.readUInt32LE(p + 16)
    const compressed = buf.readUInt32LE(p + 20)
    const size = buf.readUInt32LE(p + 24)
    const nameLength = buf.readUInt16LE(p + 28)
    const extraLength = buf.readUInt16LE(p + 30)
    const commentLength = buf.readUInt16LE(p + 32)
    const local = buf.readUInt32LE(p + 42)
    const name = buf.toString('utf8', p + 46, p + 46 + nameLength)
    p += 46 + nameLength + extraLength + commentLength
    if (name.endsWith('/')) continue
    if (flags & 1) throw new Error(`${name} 有加密，不支援`)
    if (compressed === 0xffffffff || size === 0xffffffff || local === 0xffffffff) throw new Error('不支援 zip64')
    if (!safePath(name)) throw new Error(`zip 內的路徑不允許：${name}`)
    if (size > MAX_ENTRY) throw new Error(`${name} 解壓縮後超過 ${MAX_ENTRY / 1024 / 1024} MB`)
    if (local + 30 > buf.length || buf.readUInt32LE(local) !== LOCAL) throw new Error(`${name} 的檔頭損毀`)
    const start = local + 30 + buf.readUInt16LE(local + 26) + buf.readUInt16LE(local + 28)
    const raw = buf.subarray(start, start + compressed)
    let data
    if (method === 0) data = Buffer.from(raw)
    else if (method === 8) data = inflateRawSync(raw, { maxOutputLength: Math.max(size, 1) })
    else throw new Error(`${name} 的壓縮方式（${method}）不支援`)
    if (data.length !== size || crc32(data) !== crc) throw new Error(`${name} 的內容損毀（大小或 CRC 不符）`)
    if (files[name]) throw new Error(`zip 內有重複的檔案：${name}`)
    files[name] = data
  }
  return files
}
