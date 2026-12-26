# LEGO MINDSTORMS NXT（lego.nxt）

O Bricks 網站的開發板套件：LEGO MINDSTORMS NXT（原廠韌體，NXC）。**尚未在實機上驗收**，新建專案時標示「開發中」。

| 開發板 | id | 程式語言 |
|---|---|---|
| LEGO MINDSTORMS NXT | `lego.nxt` | NXC（開發中） |

程式碼類型 `nxt-nxc`、NXC 產生器、編譯器 `nbc`（瀏覽器內的 NBC，`nbc.wasm` 6.5 MB）、協定 `nxt`（藍牙序列埠、USB）與輔助函式庫 `NXTPlusLib.h` 在網站的 `runtimes/nxc`（說明見該資料夾的 README.md）；本套件只包含開發板設定、積木、照片與範例。

## 內容

| 路徑 | 內容 |
|---|---|
| `index.js` | 開發板 `lego.nxt`（發布後不得變更）：埠 `ports`、連線方式與說明（`transports`、`serialKind`、`serialNote`、`webusbNote`）、`targets` 加入 NXT 積木包 |
| `blocks/` | NXT 積木包 `nxt`：定義、積木清單、NXC 寫法（`generator/nxc.js`，亦包含共用積木的 NXC 寫法）、四種語言的文字、圖示（`icons/`，自行繪製的 SVG） |
| `images/nxt.jpg` | 新建專案卡片上的照片（Wikimedia Commons，ChristianReitter，CC BY-SA 3.0，裁成 640×480；來源寫在 `index.js` 的 `imageCredit`，列在「關於軟體」頁） |
| `samples/` | 範例：走正方形 |

## 積木

- 馬達：啟動、轉幾圈／幾秒、轉幾度（角度轉盤）、停止（煞車／滑行）、角度歸零、讀角度
- 移動：設定左右馬達、往某個方向走（箭頭圖片選單）、轉向（滑桿）、左右輪各自的功率、停止
- 螢幕（併進「外觀」）：第幾行顯示、多行文字、10 × 8 的圖案（點陣圖）、清除
- 聲音：頻率、音符（格子選單）、停止
- 偵測：觸碰、光（反射／環境）、聲音、超音波、顏色（只能選感測器認得的六種）、NXT 按鈕、計時器

埠用板子的 `ports`（馬達 A、B、C，感測器 1～4），積木的埠選單照這裡列出。感測器在程式開始時設定一次，同一個埠只留最後一種。

「移動」積木和 obricks-kits/blockly/ 的 NXT 積木一樣，交給網站 `runtimes/nxc` 的輔助函式庫 `lib/NXTPlusLib.h`（`MoveTank`、`MoveTank_Time`、`MoveTank_Rot`、`SteeringPowers`）：

- 轉向照 `SteeringPowers` 算出左右輪的力道再各自驅動：-100 左轉、0 直走、100 右轉，±100 原地轉；「往左／往右」就是轉向 ±100（原地轉）。
  **不要用韌體的同步轉向**（`OnFwdSync`、`RotateMotorEx` 的轉向值）：正負號和積木相反，實機上左右顛倒（2026-10-30 使用者實機發現，kit 也修過同樣的問題）
- 兩顆馬達存成 `nxt_ports`（`OUT_AB`、`OUT_AC`、`OUT_BC`，函式庫把埠小的那顆當左輪）和 `nxt_swap`（「移動用的馬達」左輪選了埠大的那顆時左右力道對調）。
  NXC 的馬達函式是巨集，`OUT_BC` 放進 byte 變數只是不存在的第 5 個埠；函式庫裡用 switch 換回常數，所以停止也要用它的 `MoveBrake`
- 積木的數字可能是 float 變數，NXC 把 float 直接傳給整數參數會轉錯：產生的 `NxtSteer`、`NxtTank` 收 float，先存進整數變數再呼叫函式庫

## 打包

在 O Bricks 開發套件的 `kit/` 執行：

```
npm run check -- <此資料夾的路徑>
npm run pack -- <此資料夾的路徑>
```

產生 `dist/lego.nxt-<版本>.zip`，可在網站的「開發板管理」安裝。每次發布須遞增 `board.json` 的 `version`。

## 注意

- 開發板 id、積木 `type`、下拉選單的值記錄在使用者的專案檔中，發布後不得變更。
- NXT 積木產生的程式使用 `NXTPlusLib.h` 的函式（`MoveTank`、`SteeringPowers` 等）；修改積木的 NXC 寫法時，須與網站 `runtimes/nxc/lib/NXTPlusLib.h` 一致。
- 尚未提供：「移動變慢了嗎」這類用到背景監看（`MoveMonitor`、`move_interrupted`）的積木；加入時照 kit 在 `task main` 開頭 `start MoveMonitor;`、結尾 `move_monitor_run = false;`。
