// GitHub 的存取：讀取廠商 repo 的 Release、下載 Release 的 zip、登記處的審核 PR。
// 在 GitHub Actions 中以 GITHUB_TOKEN 呼叫 GitHub API（登記處為 GITHUB_REPOSITORY）。
//
// 本機測試：設定 BOARD_MARKET_FAKE_GITHUB=<資料夾>，改讀該資料夾，不連線 GitHub：
//   <資料夾>/repos/<帳號>/<repo>/releases.json   [{ tag, body, draft, prerelease, commit, assets: [檔名] }]
//   <資料夾>/repos/<帳號>/<repo>/<檔名>           Release 附加的檔案
//   <資料夾>/pulls.json                           審核 PR（由本程式建立與更新）
import { execFile } from 'node:child_process'
import { existsSync } from 'node:fs'
import { readFile, stat, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { promisify } from 'node:util'

const run = promisify(execFile)
const FAKE = process.env.BOARD_MARKET_FAKE_GITHUB || null
const API = 'https://api.github.com'
const REPO = process.env.GITHUB_REPOSITORY || 'Antontek/board-market' // 登記處
const TIMEOUT = 60_000

export const repoUrl = repo => `https://github.com/${repo}`

async function api(method, path, body) {
  const token = process.env.GITHUB_TOKEN
  const res = await fetch(`${API}${path}`, {
    method,
    headers: {
      Accept: 'application/vnd.github+json',
      'X-GitHub-Api-Version': '2022-11-28',
      'User-Agent': 'obricks-board-market',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(body ? { 'Content-Type': 'application/json' } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
    signal: AbortSignal.timeout(TIMEOUT),
  })
  if (!res.ok) throw new Error(`GitHub API ${method} ${path}：HTTP ${res.status} ${(await res.text()).slice(0, 200)}`)
  return res.status === 204 ? null : res.json()
}

// ── 廠商 repo 的 Release ──

/**
 * repo 的 Release（新的在前，最多 30 個）：
 * [{ tag, body, draft, prerelease, url, assets: [{ id, name, size, updatedAt, url }] }]
 */
export async function listReleases(repo) {
  if (FAKE) {
    const dir = join(FAKE, 'repos', repo)
    const list = JSON.parse(await readFile(join(dir, 'releases.json'), 'utf8'))
    return Promise.all(
      list.map(async (r, i) => ({
        tag: r.tag,
        body: r.body ?? '',
        draft: !!r.draft,
        prerelease: !!r.prerelease,
        url: `${repoUrl(repo)}/releases/tag/${r.tag}`,
        assets: await Promise.all(
          (r.assets ?? []).map(async (name, j) => {
            const path = join(dir, name)
            const info = await stat(path)
            return { id: i * 100 + j, name, size: info.size, updatedAt: info.mtime.toISOString(), url: pathToFileURL(path).href }
          }),
        ),
      })),
    )
  }
  const list = await api('GET', `/repos/${repo}/releases?per_page=30`)
  return list.map(r => ({
    tag: r.tag_name,
    body: r.body ?? '',
    draft: r.draft,
    prerelease: r.prerelease,
    url: r.html_url,
    assets: r.assets.map(a => ({ id: a.id, name: a.name, size: a.size, updatedAt: a.updated_at, url: a.browser_download_url })),
  }))
}

/** tag 所指的 commit（讀不到時回傳 null） */
export async function tagCommit(repo, tag) {
  try {
    if (FAKE) {
      const list = JSON.parse(await readFile(join(FAKE, 'repos', repo, 'releases.json'), 'utf8'))
      return list.find(r => r.tag === tag)?.commit ?? null
    }
    const { stdout } = await run('git', ['ls-remote', '--tags', `${repoUrl(repo)}.git`, `refs/tags/${tag}`, `refs/tags/${tag}^{}`], {
      env: { ...process.env, GIT_TERMINAL_PROMPT: '0' },
      timeout: TIMEOUT,
    })
    const lines = stdout.trim().split('\n').filter(Boolean).map(l => l.split('\t'))
    // 有註解的 tag：^{} 那一行才是 commit
    return (lines.find(([, ref]) => ref.endsWith('^{}')) ?? lines[0])?.[0] ?? null
  } catch {
    return null
  }
}

/** 下載 Release 的檔案（file: 網址為本機測試）→ Buffer */
export async function download(url, { maxBytes = 64 * 1024 * 1024, timeout = TIMEOUT * 2 } = {}) {
  if (FAKE && url.startsWith('https://github.com/')) {
    const [, repo, name] = /^https:\/\/github\.com\/([^/]+\/[^/]+)\/releases\/download\/[^/]+\/([^/]+)$/.exec(url)
    return readFile(join(FAKE, 'repos', repo, name))
  }
  if (url.startsWith('file:')) return readFile(fileURLToPath(url))
  const res = await fetch(url, { redirect: 'follow', signal: AbortSignal.timeout(timeout) })
  if (!res.ok) throw new Error(`下載失敗：HTTP ${res.status}`)
  const length = Number(res.headers.get('content-length') ?? 0)
  if (length > maxBytes) throw new Error(`檔案太大（${length} bytes）`)
  return Buffer.from(await res.arrayBuffer())
}

// ── 登記處的審核 PR ──

const pullsFile = () => join(FAKE, 'pulls.json')
const readFakePulls = async () => (existsSync(pullsFile()) ? JSON.parse(await readFile(pullsFile(), 'utf8')) : [])
const writeFakePulls = list => writeFile(pullsFile(), `${JSON.stringify(list, null, 2)}\n`)
const toPull = p => ({
  number: p.number,
  branch: p.head?.ref ?? p.branch,
  state: p.state,
  merged: !!(p.merged_at ?? p.merged),
  url: p.html_url ?? p.url,
})

/** 開啟中的審核 PR（分支為 release/…）：[{ number, branch, state, merged, url }] */
export async function openReviewPulls() {
  if (FAKE) return (await readFakePulls()).filter(p => p.state === 'open' && p.branch.startsWith('release/')).map(toPull)
  const list = await api('GET', `/repos/${REPO}/pulls?state=open&per_page=100`)
  return list.filter(p => p.head.ref.startsWith('release/') && p.head.repo?.full_name === REPO).map(toPull)
}

/** 某個分支的所有 PR（含已關閉、已合併） */
export async function pullsOf(branch) {
  if (FAKE) return (await readFakePulls()).filter(p => p.branch === branch).map(toPull)
  const owner = REPO.split('/')[0]
  const list = await api('GET', `/repos/${REPO}/pulls?state=all&per_page=20&head=${encodeURIComponent(`${owner}:${branch}`)}`)
  return list.map(toPull)
}

/** 開立 PR（合併到 main）：{ number, url } */
export async function createPull({ branch, title, body }) {
  if (FAKE) {
    const list = await readFakePulls()
    const number = list.length + 1
    const url = `${repoUrl(REPO)}/pull/${number}`
    list.push({ number, branch, title, body, state: 'open', merged: false, url, comments: [] })
    await writeFakePulls(list)
    return { number, url }
  }
  const pr = await api('POST', `/repos/${REPO}/pulls`, { title, head: branch, base: 'main', body, maintainer_can_modify: false })
  return { number: pr.number, url: pr.html_url }
}

/** 留言並關閉 PR */
export async function closePull(number, comment) {
  if (FAKE) {
    const list = await readFakePulls()
    const pr = list.find(p => p.number === number)
    if (pr) {
      pr.comments.push(comment)
      pr.state = 'closed'
    }
    return writeFakePulls(list)
  }
  await api('POST', `/repos/${REPO}/issues/${number}/comments`, { body: comment })
  await api('PATCH', `/repos/${REPO}/pulls/${number}`, { state: 'closed' })
}
