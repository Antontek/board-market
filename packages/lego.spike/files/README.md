# LEGO SPIKE（lego.spike）

LEGO Education SPIKE Prime 主機的積木與板子設定，由廠商提供。主機需安裝 Pybricks 韌體；程式碼類型（`pybricks`）、連線與下載（藍牙；韌體 4.1 以後亦可使用 USB）皆使用平台的 Pybricks 實作，本資料夾僅包含板子設定與積木包。

## 檔案

| 路徑 | 內容 |
|---|---|
| `index.js` | 板子設定：識別名稱 `lego.spike`、說明文字、連線方式、`ports`（馬達與感測器皆為埠 A～F）、Pybricks 程式碼類型的匯入與使用的積木包 |
| `blocks/index.js` | 以 `packFromFolder('lego-spike', …)` 建立積木包 |
| `blocks/definitions.json` | 積木定義；所有顯示文字以 `%{BKY_鍵}` 表示 |
| `blocks/toolbox.json` | 積木清單：馬達、底盤、感測器、主機四個分類，以及併入平台「控制」「運算」分類的計時器與進階運算 |
| `blocks/generator/python.js` | Python（Pybricks）的產生方式，並以 `provides`、`defaults` 提供設定積木的設定值 |
| `blocks/msg/` | 積木文字：`zh-hant.json`、`zh-hans.json`、`en.json`、`ja.json` |
| `blocks/icons/` | 積木圖示（SVG） |

## 積木

| 分類 | 積木 | 對應的 Pybricks API |
|---|---|---|
| 馬達 | 運轉、停止、依時間或角度轉動、轉至卡住、方向設定、讀取角度與速度、重置角度 | `pybricks.pupdevices.Motor` |
| 底盤 | 底盤設定、直行、轉向、持續移動、停止、重置、讀取距離與角度 | `pybricks.robotics.DriveBase` |
| 感測器 | 顏色感測器、力感測器（積木文字為「觸碰感測器」）、超音波感測器 | `ColorSensor`、`ForceSensor`、`UltrasonicSensor` |
| 主機 | 狀態燈、5×5 光點矩陣、喇叭、按鍵、陀螺儀、電池電壓 | `hub`（`PrimeHub`，由板子設定的 `imports` 建立） |
| 控制（併入） | 計時器 1～5 | `pybricks.tools.StopWatch` |
| 運算（併入） | 單一參數與兩個參數的數學函式、限制範圍、常數 | `umath` |

此外覆寫平台共用的「等待」積木，改以 Pybricks 的 `wait(毫秒)` 產生。

## 程式碼產生

產生器依平台的程式碼產生標準撰寫（規格見說明頁第 8 頁）：

- **匯入**：`generator.addImport(模組, 名稱)`，同一模組的名稱合併為一行 `from … import …`。
- **裝置物件**：`generator.add('globals', 變數名稱, 程式碼)` 建立 `block_motorA = Motor(Port.A)` 等物件，同一個裝置只建立一次。
- **設定積木**：「馬達方向」與「底盤設定」本身不產生程式碼，其設定值以 `provides` 提供，其他積木以 `generator.config(鍵)` 讀取；畫布上沒有設定積木時使用 `defaults`（左馬達 B、右馬達 C、輪徑 62.4 mm、輪距 168 mm、使用陀螺儀）。
- **埠佔用**：建立裝置時以 `generator.claim(埠, 裝置名稱, block)` 登記；同一個埠接了不同種類的裝置時，平台在相關積木上顯示警告。裝置名稱寫 `%{BKY_MYBOT_DEVICE_…}`，依目前語言顯示。
- **多工**：畫布上有多個入口積木時，平台將各入口組合為 `multitask()`；需要等待完成的指令（馬達與底盤動作、螢幕文字、蜂鳴器、等待）加上 `generator.AWAIT`。

## 翻譯

所有積木文字、下拉選單選項、積木清單的小標題、埠佔用警告的裝置名稱皆以 `%{BKY_鍵}` 引用 `blocks/msg/` 的文字，四種語言的鍵必須一致；新增或修改文字時請同時更新四個檔案。`npm run check:boards` 會列出缺少翻譯的鍵。

其他語言的用詞與平台的 Pybricks 積木一致（例如簡體中文「马达」「力传感器」，英文 "force sensor"，日文「フォースセンサー」「ドライブベース」）。

## 維護注意事項

- **不可變更的識別名稱**：板子 `id`（`lego.spike`）、積木 `type`（`mybot_` 開頭）、下拉選單的值（例如 `Color.RED`、`True`）與設定值的鍵皆記錄在使用者的專案檔中，變更後既有專案將無法正確開啟。顯示文字可隨時修改。
- **板子照片**：`images/spike.jpg`（Wikimedia Commons，Stilfehler，CC BY-SA 4.0，640×480，SPIKE Prime 主機裝在機器人上）。來源寫在 `index.js` 的 `imageCredit`，列在「關於軟體」頁；更換照片時須一併更新。
- **範例**：目前未提供。加入時建立 `samples/`（`.obk` 與清單 `index.js`），並在 `index.js` 的 `samples` 登記。

## 檢查與打包

在 O Bricks 開發套件的 `kit/` 執行：

```bash
npm run check -- <此資料夾的路徑>   # 開發板設定、積木、翻譯、程式碼產生
npm run pack -- <此資料夾的路徑>    # 產生 dist/lego.spike-<版本>.zip
```

產生的 zip 可在網站的「開發板管理」安裝。每次發布須遞增 `board.json` 的 `version`。
