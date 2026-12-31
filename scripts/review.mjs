// 審核 PR 的說明文字（Markdown）：套件資訊、開發板、更新內容、檢查結果、檔案變動、需要留意的寫法、審核方式。
import { kb, textOf } from './lib.mjs'
import { repoUrl } from './github.mjs'
import { PATTERNS, scanBoardJs } from './scan.mjs'

const MAX_FILES = 60 // 檔案變動最多列出幾個（PR 說明有長度上限）

const code = s => `\`${String(s).replace(/`/g, "'")}\``
const list = items => items.map(i => `- ${i}`).join('\n')

/**
 * next：{ entry（這一版的 versions.json 項目）, manifest, files, warnings, platformPaths }
 * prev：{ entry, manifest, files }（目前上架的版本；第一次上架時皆為 null／空物件）
 */
export function reviewBody({ pkg, release, next, prev, firstOfVendor }) {
  const { entry, manifest: m } = next
  const name = textOf(m.name)
  const out = []
  out.push(`## 上架審核：${name}（${code(m.id)}）${entry.version}`)
  if (firstOfVendor) out.push(`> 這是廠商 ${code(m.id.split('.')[0])} 第一個上架的套件。`)

  const source = [`[${pkg.repo}](${repoUrl(pkg.repo)}) 的 [Release ${entry.tag}](${release.url})`]
  if (entry.commit) source.push(`commit [${code(entry.commit.slice(0, 7))}](${repoUrl(pkg.repo)}/commit/${entry.commit})`)
  const diff =
    prev.entry?.tag && prev.entry.repo === pkg.repo
      ? `[${prev.entry.tag}…${entry.tag}](${repoUrl(pkg.repo)}/compare/${prev.entry.tag}...${entry.tag})`
      : `[瀏覽 ${entry.tag} 的原始碼](${repoUrl(pkg.repo)}/tree/${entry.tag})`
  out.push(
    [
      '| 項目 | 內容 |',
      '| --- | --- |',
      `| 套件 | ${name}（${code(m.id)}） |`,
      `| 作者 | ${m.author} |`,
      `| 版本 | ${prev.entry ? `${prev.entry.version} → ` : ''}**${entry.version}**${prev.entry ? '' : '（第一次上架）'} |`,
      `| 需要的平台 | ${code(entry.app)} |`,
      `| 來源 | ${source.join('，')} |`,
      `| 原始碼差異 | ${diff}（僅供參考：網站執行的是 zip 內的 board.js） |`,
      `| 檔案 | ${code(next.asset ?? `${m.id}-${entry.version}.zip`)}，${kb(entry.size)}，sha256 ${code(entry.sha256)} |`,
      `| 用到的平台功能 | ${(next.platformPaths ?? []).map(code).join('、') || '—'} |`,
    ].join('\n'),
  )

  // ── 開發板 ──
  const prevBoards = new Map((prev.manifest?.boards ?? []).map(b => [b.id, b]))
  const nextIds = new Set(m.boards.map(b => b.id))
  const rows = m.boards.map(b => {
    const change = !prev.manifest ? '' : prevBoards.has(b.id) ? '' : '**新增**'
    return `| ${textOf(b.name)} | ${code(b.id)} | ${(b.codeTypes ?? []).join('、') || '—'} | ${(b.transports ?? []).join('、') || '—'} | ${change} |`
  })
  for (const [id, b] of prevBoards) if (!nextIds.has(id)) rows.push(`| ${textOf(b.name)} | ${code(id)} | | | **移除**（已用這塊開發板的專案將無法開啟） |`)
  out.push(['### 開發板', '| 開發板 | id | 程式語言 | 連線方式 | 變動 |', '| --- | --- | --- | --- | --- |', ...rows].join('\n'))

  // ── 編譯工具包 ──
  if (next.tools?.length) {
    const before = prev.manifest?.toolchain?.version
    const libraries = [...new Set(next.tools.flatMap(t => t.libraries))]
    out.push(
      [
        `### 編譯工具包 ${before && before !== m.toolchain.version ? `${before} → ` : ''}${m.toolchain.version}`,
        '桌面版會在使用者的電腦上執行其中的程式。工具包留在廠商的 Release，已下載並比對 sha256。',
        '',
        '| 系統 | 檔案 | 大小 | sha256 | 核心 | 狀態 |',
        '| --- | --- | --- | --- | --- | --- |',
        ...next.tools.map(t => `| ${t.host} | [${t.url.split('/').pop()}](${t.url}) | ${kb(t.size)} | ${code(t.sha256)} | ${t.cores.map(code).join('、') || '—'} | ${t.reused ? '與目前上架的相同' : '**新的檔案**'} |`),
        ...(libraries.length ? ['', `函式庫：${libraries.map(code).join('、')}。網頁版要能使用，編譯伺服器須安裝相同的函式庫，請確認。`] : []),
      ].join('\n'),
    )
  } else if (prev.manifest?.toolchain) out.push('### 編譯工具包\n**移除**：這一版不再附編譯工具包，桌面版將刪除已安裝的工具。')

  // ── 更新內容 ──
  const notes = entry.notes
  if (Array.isArray(notes) && notes.length) out.push(`### 更新內容（Release 的說明）\n${list(notes)}`)
  else if (notes && typeof notes === 'object')
    out.push(`### 更新內容（Release 的說明）\n${Object.entries(notes).map(([lang, n]) => `**${lang}**\n${list(n)}`).join('\n\n')}`)

  // ── 檢查 ──
  out.push(`### 檢查\n✓ 檢查通過${next.warnings.length ? `\n\n提醒：\n${list(next.warnings)}` : ''}`)

  // ── 檔案變動 ──
  const paths = [...new Set([...Object.keys(prev.files ?? {}), ...Object.keys(next.files)])].sort()
  const changes = paths
    .map(p => {
      const a = prev.files?.[p]
      const b = next.files[p]
      const status = !a ? '新增' : !b ? '移除' : Buffer.compare(a, b) === 0 ? '' : '修改'
      return { p, a, b, status }
    })
    .filter(c => c.status || !prev.entry)
  const fileRows = changes
    .slice(0, MAX_FILES)
    .map(c => `| ${code(c.p)} | ${c.a ? kb(c.a.length) : '—'} | ${c.b ? kb(c.b.length) : '—'} | ${c.status} |`)
  if (changes.length > MAX_FILES) fileRows.push(`| …另有 ${changes.length - MAX_FILES} 個 | | | |`)
  out.push(
    changes.length
      ? ['### 檔案變動', '| 檔案 | 上一版 | 這一版 | 變動 |', '| --- | --- | --- | --- |', ...fileRows].join('\n')
      : '### 檔案變動\n與目前上架的版本完全相同（只有版本號不同）。',
  )

  // ── 需要留意的寫法 ──
  const before = scanBoardJs(prev.files?.['board.js']?.toString('utf8'))
  const after = scanBoardJs(next.files['board.js']?.toString('utf8'))
  const scanRows = PATTERNS.filter(p => before.counts[p.key].count || after.counts[p.key].count).map(p => {
    const a = before.counts[p.key].count
    const b = after.counts[p.key]
    const more = prev.entry && b.count > a ? `**${b.count}（增加）**` : String(b.count)
    const at = b.lines.length ? `第 ${b.lines.join('、')} 行${b.count > b.lines.length ? ' 等' : ''}` : ''
    return `| ${p.label} | ${prev.entry ? a : '—'} | ${more} | ${at} |`
  })
  const newHosts = [...after.hosts].filter(h => !before.hosts.has(h)).sort()
  const oldHosts = [...after.hosts].filter(h => before.hosts.has(h)).sort()
  const scan = ['### 需要留意的寫法（board.js）', '以文字比對找出，僅供審核參考：開發板套件本來就可能用到其中幾項（例如藍牙、序列埠）；同一行的字串不算，跨行的樣板字串（例如產生的 MicroPython 程式）仍可能被算進去。']
  scan.push(scanRows.length ? ['| 寫法 | 上一版 | 這一版 | 這一版的位置 |', '| --- | --- | --- | --- |', ...scanRows].join('\n') : '沒有找到。')
  if (after.hosts.size)
    scan.push(
      `程式中的網址：${[...newHosts.map(h => `${code(h)}${prev.entry ? '（新增）' : ''}`), ...oldHosts.map(code)].join('、')}`,
    )
  out.push(scan.join('\n\n'))

  // ── 審核方式 ──
  const branch = `release/${m.id}-${entry.version}`
  out.push(
    [
      '### 審核方式',
      `1. 在「Files changed」查看 ${code(`packages/${m.id}/files/`)}：這是 Release 的 zip 解開後的內容，與目前上架的版本比較。網站實際執行的是 ${code('board.js')}。`,
      `2. ${code('board.js')} 太大時 GitHub 不會直接顯示差異，可在本機查看：`,
      '   ```bash',
      `   git fetch origin ${branch}`,
      `   git diff origin/main FETCH_HEAD -- packages/${m.id}/files/board.js`,
      '   ```',
      '3. 沒有問題：按「Merge pull request」。合併後會自動更新開發板商店，網站幾分鐘內就會提供這一版。',
      '4. 不核准：在下方留言說明原因，再按「Close pull request」。這個版本之後不會再開 PR，廠商須修正後發布新的版本。',
    ].join('\n'),
  )
  out.push('<sub>此 PR 由登記處的流程（scripts/propose.mjs）自動建立。</sub>')
  return out.join('\n\n')
}
