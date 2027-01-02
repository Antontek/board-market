# TakuLab 開發板商店

TakuLab 網站「開發板管理」的登記處。廠商以 GitHub Release 發布開發板套件，每個新版本由維護者審核後才會上架。

| 分支 | 內容 | 由誰更新 |
|---|---|---|
| `main` | 登記清單 `registry.json`、已核准的套件內容 `packages/`、流程程式 `scripts/` | 維護者（合併審核 PR） |
| `index` | 網站讀取的清單 `index.json` 與每個版本的 zip | 自動產生，請勿手動修改 |
| `status` | 每個套件的檢查與審核紀錄 `logs/<套件 id>.txt` | 自動產生，請勿手動修改 |

## 流程

```
廠商發布 Release（附加 zip）
   │  每小時自動檢查（.github/workflows/propose.yml）
   ▼
檢查通過 → 開立審核 PR「上架 <名稱>（<套件 id>）<版本>」      檢查未通過 → 寫在 status 分支的紀錄
   │  維護者審核
   ├─ Merge：自動更新 index 分支（.github/workflows/build-index.yml），網站幾分鐘內提供這一版
   └─ Close：退回，這個版本不再開立 PR
```

---

## 給廠商

### 1. 準備

- 以 TakuLab Board Kit 撰寫開發板套件，`board.json` 的 `id` 寫成 `廠商.產品線`（例如 `acme.robot`），開發板 id 寫成 `廠商.開發板`（例如 `acme.robot-mini`）。
- 套件的原始碼放在自己的 GitHub repo（公開），一個 repo 放一個套件。

### 2. 第一次登記

開一個修改 `registry.json` 的 PR：

```json
{
  "vendors": {
    "acme": ["acme-github-account"]
  },
  "packages": [
    { "id": "acme.robot", "repo": "acme-github-account/obricks-board-robot" }
  ]
}
```

- `vendors`：廠商名稱（套件 id 的第一段）與可使用此名稱的 GitHub 帳號或組織。廠商名稱登記後只限所列帳號的 repo 使用。已登記的廠商新增套件時，只需在 `packages` 加一筆。
- `packages`：套件 id 與發布 Release 的 repo。
- 不可使用的廠商名稱：`example`（Board Kit 範例使用）；`obricks`、`antontek` 僅限官方。

PR 的「Checks」會檢查格式；repo 已有 Release 時，也會一併檢查最新版的 zip。登記由維護者確認後合併。

### 3. 發布新版本

1. 遞增 `board.json` 的 `version`（例如 `1.0.0` → `1.0.1`），在 Board Kit 執行：
   ```bash
   npm run pack -- <套件資料夾>
   ```
   產生 `dist/<套件 id>-<版本>.zip`；有編譯工具包的套件為 `dist/<套件 id>-<版本>-toolbox.zip`（打包前會先執行 `npm run check`）。
2. 在自己的 repo 建立 GitHub Release：
   - tag 寫成 `v<版本>`（例如 `v1.0.1`），須與 `board.json` 的 `version` 相同。
   - 附加上一步產生的 zip，**檔名不可修改**。
   - 編譯工具包有新版本時，一併附加（見下方「編譯工具包」）。
   - 說明欄寫這一版的更新內容，會顯示在網站的開發板管理（見下方「更新內容的寫法」）。
   - 不要勾選「Set as a pre-release」，也不要存成草稿（預先發布版與草稿不會上架）。
3. 一小時內會自動檢查。通過後開立審核 PR，可在本 repo 的 Pull requests 查看；合併後網站幾分鐘內提供新版本。

查看狀態：本 repo `status` 分支的 `logs/<套件 id>.txt`（未通過檢查的原因、審核 PR 的連結、是否被退回）。

### 更新內容的寫法

Release 說明中以 `- ` 開頭的每一行為一個項目：

```markdown
- 新增超音波感測器積木
- 修正藍牙重新連線
```

要提供多種語言時，以語言代號作為標題（`zh-hant`、`zh-hans`、`en`、`ja`）：

```markdown
## zh-hant
- 新增超音波感測器積木
## en
- Added ultrasonic sensor blocks
```

### 編譯工具包

C++ 開發板的套件須附編譯工具包，每種作業系統一個（Board Kit 的 `npm run pack:tools` 產生 `<套件 id>-<系統>-arduino-cli-<工具包版本>.zip`）：

- **Linux（`linux-x64`）必備**：網頁版由編譯伺服器編譯，伺服器使用這個工具包。沒有時不會開立審核 PR。
- Windows（`win-x64`）、Mac（`mac-arm64`）選用：附上後，桌面版可在使用者的電腦上編譯，不需網路。

- 工具包附加在登記的 repo 的 Release，網址須與 `toolchain.json` 的 `release` 相同。開立審核 PR 前會下載並比對 sha256；尚未上傳或檔案不符時，每小時重試。
- 工具包沒有變更時，新的 Release 不需再附加；內容有變更時須遞增工具包的版本。
- 工具包留在廠商的 Release，不會複製到開發板商店。**仍在使用的工具包所在的 Release 不可刪除**，否則新的使用者無法安裝。
- `board.json` 的 `app` 須為 `">=1.7.0"` 以上。

### 規則

- 版本只能遞增；同時有多個未上架的版本時，只審核最新且通過檢查的版本。
- 審核中又發布更新的版本時，舊的審核 PR 會關閉，改審新版本。
- 被退回（PR 關閉）的版本不會再審核：修正後請發布新的版本。
- **核准後不可替換 Release 的 zip**：上架時會比對 sha256，不符的版本不會上架。需要修正時請發布新的版本。
- 套件 id、開發板 id 記錄在使用者的專案檔中，發布後不得變更。
- 自動檢查只檢查套件的結構與資訊（zip 的內容、`board.json`、平台路徑）；積木與程式碼產生由 Board Kit 的 `npm run check` 檢查。發布前可自行檢查 zip：
  ```bash
  git clone https://github.com/Antontek/board-market.git
  node board-market/scripts/check-zip.mjs dist/acme.robot-1.0.1.zip --id acme.robot --version 1.0.1
  ```
  需要 Node.js 22 以上，不需安裝其他套件。

---

## 給維護者

### 第一次設定（建立 repo 後）

- Settings → Actions → General → Workflow permissions：選「Read and write permissions」，並勾選「Allow GitHub Actions to create and approve pull requests」（自動開立審核 PR 需要）。
- 第一次執行可在 Actions 頁手動執行「開立審核 PR」，不必等排程。

### 審核新版本

審核 PR 的說明列出：來源 Release 與原始碼差異的連結、需要的平台版本、開發板（新增、移除）、更新內容、檔案變動，以及 `board.js` 中需要留意的寫法（網路連線、動態執行程式、瀏覽器儲存等，並標出比上一版增加的項目與新出現的網址）。

- 「Files changed」的 `packages/<套件 id>/files/` 是 Release 的 zip 解開後的內容，網站實際執行的是其中的 `board.js`。檔案太大時 GitHub 不顯示差異，可在本機查看（指令寫在 PR 說明中）。
- 有編譯工具包時，說明列出每個系統的檔案、核心與函式庫。桌面版會在使用者的電腦上執行這些程式，編譯伺服器也會執行 Linux 的工具包，請確認來源。合併後，編譯伺服器於下一次檢查（預設每小時）自動下載並啟用，不需另外安裝。
- 核准：Merge。拒絕：留言說明原因後 Close。
- 請只合併由流程開立的審核 PR（分支 `release/<套件 id>-<版本>`）。

### 審核登記

修改 `registry.json` 的 PR 會由「檢查登記」檢查，Summary 列出新的廠商名稱與帳號。請確認廠商名稱合理、帳號確為該廠商後再合併。

### 下架

- 整個套件：在 `registry.json` 該筆加上 `"disabled": "原因"`。
- 單一版本：在 `packages/<套件 id>/versions.json` 該版本加上 `"withdrawn": "原因"`。

合併到 main 後自動更新 index 分支。已安裝的使用者不受影響，但無法再安裝這些版本。

### 平台升版後

平台版本或開放給套件的平台路徑改變後，以 TakuLab 開發工具重新產生 `tools/platform.json` 並提交：

```bash
node scripts/sync-platform.mjs <obricks-kits 資料夾>
```

### 檔案

| 路徑 | 內容 |
|---|---|
| `registry.json` | 登記清單（廠商名稱、套件與 repo） |
| `packages/<套件 id>/versions.json` | 已核准的版本：版本、需要的平台、tag、commit、Release、zip 網址、大小、sha256、更新內容 |
| `packages/<套件 id>/files/` | 最新核准版本的 zip 解開後的內容（審核時比較差異用） |
| `tools/platform.json` | 平台版本與開放的平台路徑（`scripts/sync-platform.mjs` 產生） |
| `scripts/propose.mjs` | 讀取 Release、檢查、開立審核 PR |
| `scripts/build-index.mjs` | 產生 index 分支 |
| `scripts/check-registry.mjs` | 檢查登記 PR |
| `scripts/check-zip.mjs` | 檢查套件的 zip（也可單獨執行） |
| `scripts/check-tools.mjs` | 檢查編譯工具包 |
| `scripts/review.mjs`、`scan.mjs` | 審核 PR 的說明、`board.js` 的寫法掃描 |
| `scripts/github.mjs` | GitHub API；設定 `BOARD_MARKET_FAKE_GITHUB=<資料夾>` 時改讀本機資料夾（測試用） |
| `scripts/zip.mjs`、`lib.mjs` | 讀取 zip、共用定義 |

`index.json` 的格式與 TakuLab 網站 `src/lib/boardPackages/remote.js` 的說明相同。
