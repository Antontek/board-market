# Espressif ESP32（espressif.esp32）

O Bricks 網站的開發板套件：使用官方 MicroPython 韌體的 ESP32 系列開發板。

| 開發板 | id | 程式語言 |
|---|---|---|
| ESP32 | `espressif.esp32` | MicroPython |

2026-12-30 由 O Bricks 經典開發板套件（`obricks.classic`）移出；程式語言由 C++（開發中）改為 MicroPython，C++ 暫不提供。

## 內容

- `index.js`：開發板設定（`defineBoards`）。程式碼類型、協定（USB 的 raw REPL、上傳）、說明皆使用平台的 MicroPython，本套件沒有自己的積木包、協定與範例
- `images/`：開發板照片（Wikimedia Commons，作者與授權寫在 `index.js` 的 `imageCredit`）

## 使用方式

1. 依 MicroPython 官方說明，將 ESP32 的韌體燒錄到開發板。
2. 以 USB 連線（序列埠速度 115200）。積木為平台的共用積木，以及 MicroPython 自動附帶的儀表板、AI 攝影機積木；腳位可在程式碼中以 `machine` 模組控制。
3. 藍牙：開發板上須先執行 MicroPython 範例的藍牙 REPL（`ble_uart_repl.py`，裝置名稱 `mpy-repl`）。

ESP32 開發板的腳位依模組與板子而不同，本套件未提供埠（`ports`），以埠撰寫的擴充功能不會出現在 ESP32 的專案。

## 打包

在 O Bricks Board Kit 執行：

```
npm run check -- <此資料夾的路徑>
npm run pack -- <此資料夾的路徑>
```

產生 `dist/espressif.esp32-<版本>.zip`。每次發布須遞增 `board.json` 的 `version`。開發板 id 記錄在使用者的專案檔中，發布後不得變更。
