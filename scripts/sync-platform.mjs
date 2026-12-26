// 由 O Bricks 開發工具（obricks-kits）重新產生 tools/platform.json：平台版本、歷來版本、開發板套件可使用的平台路徑。
// 平台升版或開放新的平台路徑後執行，並將結果提交到 main：
//   node scripts/sync-platform.mjs [obricks-kits 的資料夾，預設為 ../obricks-kits]
import { writeFile } from 'node:fs/promises'
import { join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { ROOT } from './lib.mjs'

const KITS = resolve(process.argv[2] ?? join(ROOT, '../obricks-kits'))
const BOARD_KIT = join(KITS, 'board-kit')
const { PLATFORM_VERSION, PLATFORM_HISTORY } = await import(pathToFileURL(join(BOARD_KIT, 'platform/internal/version.js')).href)
const { ALLOWED } = await import(pathToFileURL(join(BOARD_KIT, 'lib/allowed.mjs')).href)

const platform = {
  description: '由 scripts/sync-platform.mjs 自 O Bricks 開發工具產生，請勿手動修改',
  version: PLATFORM_VERSION,
  history: PLATFORM_HISTORY,
  allowed: ALLOWED,
}
await writeFile(join(ROOT, 'tools/platform.json'), `${JSON.stringify(platform, null, 2)}\n`)
console.log(`✓ tools/platform.json：平台 ${PLATFORM_VERSION}，開放 ${ALLOWED.length} 個路徑`)
