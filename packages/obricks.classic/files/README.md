# O Bricks 開發板（obricks.classic）

O Bricks 網站的開發板套件：使用 O Bricks 韌體（調整過的 MicroPython）的 ATK 開發板。ATK 為暫定名稱。

| 開發板 | id | 程式語言 |
|---|---|---|
| ATK | `obricks.atk` | MicroPython、C++（開發中） |

2.0.0（2026-12-30）起只有 ATK 一塊開發板（`obricks.atk`），由原本的 RP2350 移入，沿用其設定。原本的 RP2040（`obricks.rp2040`）、RP2350（`obricks.rp2350`）改由 Raspberry Pi 的套件提供（`raspberrypi.rp2040`、`raspberrypi.rp2350`），ESP32（`obricks.esp32`）改由 Espressif 的套件提供（`espressif.esp32`），皆使用官方 MicroPython 韌體；以舊 id 建立的專案需在網站改選開發板。

## 內容

- `index.js`：開發板設定（`defineBoards`）
- `protocol.js`：O Bricks 協定（`obricks`），以平台的 `createMicroPython` 建立，加上控制服務（`control.js`）、藍牙配對（`pairing.js`）、USB 分流（`controlClient.js`）
- `blocks/`：開發板的積木（馬達、移動、螢幕、聲音、感測器），MicroPython 與 C++ 共用。多工（兩個以上「當程式開始時」）由平台的 MicroPython 多工實作（asyncio）組合；需要等待完成的指令（`Motor.turn`、`sound.tone`）加上 `generator.AWAIT`
- `blocks/icon-blocks.json`：圖示積木（移動速度、前進、後退、左轉、右轉、嗶一聲），每一塊由開發板的積木組成；車子的左右輪、速度、每一步的秒數寫在 `settings`。移動速度照 LEGO SPIKE 分 4 段（15%、40%、70%、100%，預設 40%），改變之後的移動積木使用的速度（`set`）；移動以秒數計算，速度越快，同樣的秒數走得越遠。圖示在 `blocks/icons/icon-blocks/`
- `samples/`：範例
- `docs/`：說明（Help）的快速參考
- `stubs/`：程式碼編輯器的智慧提示；`rp2350.json` 由網站專案的 `npm run build:stubs` 依 `firmware/rp2350.jsonl` 產生
- `images/`：開發板的示意圖（`atk.svg`，依 ATK-RC1 設計稿的配置自行繪製；2.0.1 起取代原本沿用的 RP2350 照片）

## 打包

在 O Bricks Board Kit 執行：

```
npm run check -- <此資料夾的路徑>
npm run pack -- <此資料夾的路徑>
```

產生 `dist/obricks.classic-<版本>.zip`，可在網站的「開發板管理」安裝。每次發布須遞增 `board.json` 的 `version`。

## 注意

- 開發板 id 記錄在使用者的專案檔中，發布後不得變更。ATK 為暫定的顯示名稱，更名時只改 `index.js` 的 `name`，id `obricks.atk` 維持不變。
- USB 序列埠速度使用網站的預設值（網站 `.env` 的 `VITE_SERIAL_BAUD_RATE`，預設 115200），與韌體設定相同。
