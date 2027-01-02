# Arduino（arduino.avr）

O Bricks 網站的開發板套件：Arduino AVR 系列的開發板，以積木撰寫 C++（Arduino 語言）。

| 開發板 | id | 程式語言 |
|---|---|---|
| Arduino Uno R3（ATmega328P） | `arduino.uno` | C++ |

產生的程式與 Arduino IDE 的草稿碼（sketch）相同，可直接貼到 Arduino IDE 編譯、上傳。

「執行」「下載」以 Arduino 官方的 arduino-cli 將程式碼編譯為 Intel HEX：桌面版使用本套件的編譯工具包在電腦上編譯（支援 64 位元 Windows 與 Apple 晶片的 Mac；Mac 需要 Rosetta），網頁版送至編譯伺服器，伺服器使用本套件的 Linux 編譯工具包。之後透過 USB（桌面版，或電腦版 Chrome、Edge 的 Web Serial）以 Uno 的開機程式（Optiboot，STK500 第 1 版）寫入，寫入後隨即執行，並顯示序列埠的輸出（「輸出到主控台」）。編譯伺服器的網址由網站設定；未設定時「執行」會顯示沒有可以用的編譯器。開發板設定（`targets.cpp`）：

| 欄位 | 值 | 說明 |
|---|---|---|
| `protocol` | `arduino` | 平台的 Arduino 協定：序列埠輸出入、編譯後寫入 |
| `compilers` | `['arduino-cli', 'arduino-server']` | 依序使用：桌面版的本機編譯、編譯伺服器 |
| `fqbn` | `arduino:avr:uno` | Arduino 的開發板識別碼，編譯器據此選擇開發板 |
| `memory` | `2048` | SRAM 大小（bytes）；平台依此決定清單最多幾項（20 項） |
| `upload` | `{ protocol: 'stk500v1', baudRate: 115200, pageSize: 128, maxSize: 32256, signature: '1e950f' }` | 寫入方式與參數（`arduino:avr` 的 boards.txt 與 ATmega328P 規格） |

## 內容

- `toolchain/`：編譯工具包（arduino-cli 1.6.0、`arduino:avr` 1.8.8、Servo 1.3.0）。`libraries/` 為函式庫；各系統的工具放在 `linux-x64/`（編譯伺服器使用，必備）、`mac-arm64/`、`win-x64/`（桌面版使用）資料夾，不放進 git。工具包有自己的版本，內容變更時才提升
- `index.js`：開發板設定（`defineBoards`）：腳位（`ports`、`pins`）、序列埠速度 115200
- `blocks/`：Arduino 積木包（`arduino`）
  - `definitions.json`：積木定義
  - `toolbox.json`：積木清單（腳位、馬達、感測器、聲音四個分類，以及併入平台「外觀」「控制」「運算」分類的序列埠讀取、`millis()`、`map()`）
  - `generator/cpp.js`：C++ 的產生方式
  - `msg/`：積木文字（繁體中文、簡體中文、英文、日文）
- `samples/`：範例（基本範例與 Arduino IDE 內建範例的接線相同）
- `images/`：開發板的示意圖（`uno.svg`，依 Uno R3 的配置自行繪製；1.1.2 起取代原本的照片）

## 積木

| 分類 | 積木 | 產生的程式 |
|---|---|---|
| 腳位 | 內建 LED 亮／熄滅 | `digitalWrite(LED_BUILTIN, HIGH / LOW);`（板上標示 L 的 LED，即 D13；未以「腳位 設為」設定 D13 時，於 `setup()` 開頭加上 `pinMode(LED_BUILTIN, OUTPUT);`） |
| 腳位 | 腳位 設為 輸出／輸入／輸入（內建上拉電阻） | `pinMode(腳位, OUTPUT / INPUT / INPUT_PULLUP);` |
| 腳位 | 數位輸出 腳位 設為 高／低 | `digitalWrite(腳位, HIGH / LOW);`（未以「腳位 設為」設定的腳位，於 `setup()` 開頭加上 `pinMode(腳位, OUTPUT);`） |
| 腳位 | 讀取數位 腳位 | `digitalRead(腳位)` |
| 腳位 | 讀取類比 腳位 | `analogRead(A0～A5)` |
| 腳位 | PWM 輸出 腳位 數值 | `analogWrite(腳位, 數值);`（腳位 3、5、6、9、10、11） |
| 馬達 | 伺服馬達 腳位 轉到 度 | `servo_腳位.write(角度);`（`#include <Servo.h>`，`setup()` 開頭 `servo_腳位.attach(腳位);`） |
| 馬達 | 設定直流馬達 M1～M4 L298N（亦適用 L293D、TB6612）IN1 IN2 EN | 腳位常數 `const int M1_IN1 = 7;`… 與 `pinMode(M1_IN1, OUTPUT);`… |
| 馬達 | 設定直流馬達 M1～M4 L9110S（亦適用 DRV8833）A B | 腳位常數 `const int M1_A = 5;`… 與 `pinMode(M1_A, OUTPUT);`… |
| 馬達 | 直流馬達 速度（-255～255）／停止 | `driveMotor(M1_IN1, M1_IN2, M1_EN, 速度);` 或 `driveMotorPwm(M1_A, M1_B, 速度);`（輔助函式，停止為速度 0） |
| 感測器 | 超音波距離（公分）Trig Echo | `ultrasonicCm(trig, echo)`（輔助函式，`pulseIn` 逾時 30 毫秒；超出範圍或沒有接好時為 -1） |
| 感測器 | 按鈕 被按了一下／按著 | `buttonClicked(腳位)`／`buttonDown(腳位)`（輔助函式；`INPUT_PULLUP`，按下為 LOW，狀態穩定 20 毫秒才更新） |
| 聲音 | 腳位 發出 Hz 的聲音／停止發聲 | `tone(腳位, 頻率);`／`noTone(腳位);` |
| 外觀（併入） | 序列埠收到資料？ | `Serial.available() > 0` |
| 外觀（併入） | 序列埠讀取一行文字／數字 | `serialReadLine()`／`serialReadLine().toFloat()`（輔助函式：`Serial.readStringUntil('\n')` 後去掉前後空白） |
| 控制（併入） | 開機後經過的毫秒 | `millis()` |
| 運算（併入） | 把 … 從 … ～ … 換算到 … ～ … | `map(…)` |

直流馬達沒有「設定直流馬達」積木時，腳位常數未定義，編譯時會指出缺少的常數（例如 `M1_IN1`）。
Uno 的 Servo 函式庫使用 Timer1，`tone()` 使用 Timer2：使用伺服馬達時 D9、D10 不能以 PWM 輸出，使用 `tone()` 時 D3、D11 的 PWM 會受影響。同一腳位的 PWM 被不同用途使用時（例如伺服馬達與直流馬達的 EN 接 D9），網站在相關積木上顯示警告。

共用積木（事件、控制、運算、變數、自製積木、輸出到主控台）的 C++ 寫法由平台提供：「當程式開始時」的內容放在 `setup()`，最後一個「重複執行」放在 `loop()`；「等待」為 `delay()`，「輸出到主控台」為 `Serial.println()`（自動加上 `Serial.begin(115200);`）。

## 範例

| 範例 | 接線 | 對應的 Arduino IDE 範例 |
|---|---|---|
| 閃爍 LED | 板上的 LED（D13） | Basics › Blink |
| 按鈕控制 LED | 按鈕接 D2 與 GND（內建上拉電阻） | Digital › Button |
| 讀取可變電阻 | 中間腳接 A0，兩側接 5V 與 GND | Basics › AnalogReadSerial |
| 呼吸燈 | LED 串接 220Ω 電阻接 D9 | Basics › Fade |
| 伺服馬達來回轉動 | 伺服馬達訊號線接 D9 | Servo › Sweep |
| 直流馬達正轉反轉 | L298N：IN1 D7、IN2 D8、ENA D5 | — |
| 超音波測距 | HC-SR04：Trig D12、Echo D11 | — |
| 用序列埠開關 LED | 不用接零件（板上的 LED D13） | — |
| 按一下切換 LED | 按鈕接 D2 與 GND（內建上拉電阻） | Digital › Debounce（以按鈕切換 LED） |
| 超音波避障車（進階） | L298N 兩個馬達（左 D7、D8、D5；右 D4、D2、D6）、HC-SR04（D12、D11） | — |

## 驗證

產生的程式以 Arduino 官方的 arduino-cli 1.6.0（`arduino:avr` 1.8.8，與 Arduino IDE 相同的編譯器；Servo 函式庫 1.3.0）編譯為 Uno 的程式驗證（2026-12-30）：10 個範例，以及每個積木、變數（數字、文字、真假值）、控制、運算、自製積木、多個伺服馬達、四個直流馬達、兩種驅動板、超音波、按鈕、序列埠讀取等 25 個程式，共 35 個全部編譯通過，且開啟全部警告時沒有警告。閃爍 LED 範例編譯後的大小與 Arduino IDE 的 Blink 範例相同。

另以 Arduino Uno（相容板，USB 連接，未接其他零件）上傳自我測試程式，透過序列埠逐項比對結果，全部符合：

| 項目 | 結果 |
|---|---|
| 除法 | `1 / 2` 為 0.50、`7 / 2` 為 3.50、變數 `10 / 4` 為 2.50（不會變成整數除法） |
| 換算 | `map(512, 0, 1023, 0, 255)` 為 127 |
| 文字比較 | 文字變數與文字相比的結果正確 |
| 直流馬達（L298N 型） | 速度 200、-200、停止時 IN1、IN2 的電位正確（EN 的 PWM 未量測） |
| 直流馬達（L9110S 型） | 速度 255、-255、停止時 A、B 的電位正確 |
| 超音波 | 沒有接感測器時逾時，回傳 -1 |
| 按鈕 | 沒有接按鈕時（內建上拉電阻）為沒有按著、沒有按一下 |
| 序列埠讀取 | 送出 `on`／`off` 會開關板上的 LED 並回覆；送出 `21.5` 讀成數字後乘 2 為 43.00；送出文字原樣讀回；以 `\r\n` 結尾的輸入也正確 |

伺服馬達、直流馬達、超音波感測器、按鈕的實際動作尚未接上零件測試；以上僅確認程式邏輯與腳位輸出。

網站寫入（2026-12-30，同一塊 Uno，以 Arduino 官方 arduino-cli 擔任編譯伺服器）：範例（用序列埠開關 LED、閃爍 LED）與自訂程式皆由網站編譯、透過 Web Serial 寫入並逐頁讀回比對；寫入後的輸出與序列埠輸入的回覆正確。同一個連線可連續寫入不同程式；編譯錯誤時顯示錯誤的行號，連線保持可用；「下載」按鈕與「執行」相同。程式 1～4 KB 時，編譯與寫入合計約 1.5～2.5 秒。

## 打包

在 O Bricks Board Kit 執行：

```
npm run check -- <此資料夾的路徑>
npm run pack -- <此資料夾的路徑>
npm run pack:tools -- <此資料夾的路徑>   # 工具包內容變更時才需要，須在 pack 之前執行
```

產生 `dist/arduino.avr-<版本>-toolbox.zip`，以及 `dist/arduino.avr-<系統>-arduino-cli-<工具包版本>.zip`。每次發布須遞增 `board.json` 的 `version`。開發板 id 記錄在使用者的專案檔中，發布後不得變更。
