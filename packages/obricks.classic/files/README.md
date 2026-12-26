# O Bricks 經典開發板（obricks.classic）

O Bricks 網站的開發板套件：使用 O Bricks 韌體的 RP2040、RP2350、ESP32 開發板。

| 開發板 | id | 程式語言 |
|---|---|---|
| RP2040（Raspberry Pi Pico / Pico W） | `obricks.rp2040` | MicroPython |
| RP2350（Raspberry Pi Pico 2 / Pico 2 W） | `obricks.rp2350` | MicroPython、C++（開發中） |
| ESP32 | `obricks.esp32` | C++（開發中） |

## 內容

- `index.js`：開發板設定（`defineBoards`）
- `protocol.js`：O Bricks 協定（`obricks`），以平台的 `createMicroPython` 建立，加上控制服務（`control.js`）、藍牙配對（`pairing.js`）、USB 分流（`controlClient.js`）
- `blocks/`：O Bricks 積木（馬達、移動、螢幕、聲音、感測器），MicroPython 與 C++ 共用。多工（兩個以上「當程式開始時」）由平台的 MicroPython 多工實作（asyncio）組合；需要等待完成的指令（`Motor.turn`、`sound.tone`）加上 `generator.AWAIT`
- `blocks/icon-blocks.json`：圖示積木（移動速度、前進、後退、左轉、右轉、嗶一聲），每一塊由 O Bricks 積木組成；車子的左右輪、速度、每一步的秒數寫在 `settings`。移動速度照 LEGO SPIKE 分 4 段（15%、40%、70%、100%，預設 40%），改變之後的移動積木使用的速度（`set`）；移動以秒數計算，速度越快，同樣的秒數走得越遠。圖示在 `blocks/icons/icon-blocks/`
- `samples/`：範例
- `docs/`：說明（Help）的快速參考
- `stubs/`：程式碼編輯器的智慧提示；`rp2350.json` 由網站專案的 `npm run build:stubs` 依 `firmware/rp2350.jsonl` 產生
- `images/`：開發板照片

## 打包

在 O Bricks 開發套件的 `kit/` 執行：

```
npm run check -- <此資料夾的路徑>
npm run pack -- <此資料夾的路徑>
```

產生 `dist/obricks.classic-<版本>.zip`，可在網站的「開發板管理」安裝。每次發布須遞增 `board.json` 的 `version`。

## 注意

- 開發板 id 記錄在使用者的專案檔中，發布後不得變更。
- USB 序列埠速度使用網站的預設值（網站 `.env` 的 `VITE_SERIAL_BAUD_RATE`，預設 115200），與韌體設定相同。
