// board.js 的寫法掃描：列出審核時需要留意的寫法（網路連線、動態執行程式、瀏覽器儲存等）與用到的網址。
// 僅供審核參考，不影響檢查結果：開發板套件本來就會用到部分寫法（例如藍牙、序列埠）。
// 以文字比對：寫法略過同一行內以引號包住的字串；跨行的樣板字串（例如產生的 MicroPython 程式）仍可能被算進去。

export const PATTERNS = [
  { key: 'network', label: '網路連線', re: /\bfetch\s*\(|\bXMLHttpRequest\b|\bWebSocket\b|\bEventSource\b|\bsendBeacon\b/g },
  { key: 'dynamic', label: '動態執行程式', re: /\beval\s*\(|\bnew\s+Function\b|\bimport\s*\(|\bset(?:Timeout|Interval)\s*\(\s*['"`]/g },
  { key: 'storage', label: '瀏覽器儲存', re: /\blocalStorage\b|\bsessionStorage\b|\bindexedDB\b|\bdocument\.cookie\b|\bcaches\.open\b|\bnavigator\.storage\b/g },
  { key: 'dom', label: '直接改動網頁', re: /\.innerHTML\s*=|\.outerHTML\s*=|\binsertAdjacentHTML\b|\bdocument\.write\b|\bdocument\.createElement\s*\(\s*['"`]script/g },
  { key: 'navigate', label: '開新視窗、切換網址', re: /\bwindow\.open\s*\(|\blocation\.(?:href|assign|replace)\b/g },
  { key: 'messaging', label: '跨視窗訊息', re: /\bpostMessage\s*\(|\bBroadcastChannel\b/g },
  { key: 'hardware', label: '直接存取硬體（開發板通常會用到）', re: /\bnavigator\.(?:bluetooth|serial|usb|hid)\b/g },
]
const URL_RE = /\bhttps?:\/\/[^\s'"`)<>\\]+/g
const STRING = /"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'/g // 同一行內的字串（單、雙引號）
const MAX_LINES = 5 // 每一項最多列出幾個行號

/** 掃描 board.js：{ counts: { key: { count, lines } }, hosts: Set<網址的主機名稱> } */
export function scanBoardJs(text) {
  const counts = Object.fromEntries(PATTERNS.map(p => [p.key, { count: 0, lines: [] }]))
  const hosts = new Set()
  if (!text) return { counts, hosts }
  const lines = text.split('\n')
  for (const [i, line] of lines.entries()) {
    // data: 網址（內嵌的圖片等）不含程式，略過；寫法只比對字串以外的部分（字串內常有 Python 程式、型別檔等文字），網址則包含字串
    const plain = line.replace(/data:[a-z]+\/[\w.+-]+;base64,[A-Za-z0-9+/=]+/g, '')
    const code = plain.replace(STRING, '""')
    for (const p of PATTERNS) {
      const n = code.match(p.re)?.length ?? 0
      if (!n) continue
      counts[p.key].count += n
      if (counts[p.key].lines.length < MAX_LINES) counts[p.key].lines.push(i + 1)
    }
    for (const m of plain.matchAll(URL_RE)) {
      try {
        hosts.add(new URL(m[0]).hostname)
      } catch {
        /* 不是完整的網址 */
      }
    }
  }
  return { counts, hosts }
}
