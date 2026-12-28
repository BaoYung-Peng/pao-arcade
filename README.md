# PAO ARCADE｜鮑圓鵬的遊戲履歷

這份專案使用原生 HTML、CSS、JavaScript 和 Three.js r160。網頁所需的字型、程式庫、圖片及履歷 PDF 都放在專案內。只有前往作品網站或社群時才需要網路。

## 在 VS Code 開始

1. 解壓縮 ZIP，在 VS Code 選「檔案 → 開啟資料夾」，選取 index.html 所在的資料夾。
2. 直接用 Chrome 或 Edge 開啟 index.html。修改檔案並存檔後，重新整理瀏覽器即可。
3. 若電腦已安裝 Node.js 18 以上，可在整合式終端機執行下方指令，或從「終端機 → 執行工作」選「啟動履歷預覽」。

```sh
npm run dev
```

本機預覽網址為 http://127.0.0.1:5173/ ，按 Ctrl+C 停止。這個預覽程式只用 Node.js 內建模組，不必執行 npm install 或建置。也可以用 VS Code Live Server 開啟 index.html。

## 要改哪裡

| 檔案 | 用途 |
| --- | --- |
| js/profile.js | 最先修改這份。player 是姓名、信箱、技能和個人介紹，jobs 是經歷，works 是三件作品的圖片、說明和連結。 |
| js/dusk-motion.js | 港都入夜開場。tune 調整眨眼、髮絲、熱氣和燈光，layout 切換構圖，enterStudio 控制推鏡。原版 js/studio.js 保留在磁碟上，頁面不再載入。 |
| js/game.js | stages 管理選關，getPage 產生內容，show 和 go 負責關卡狀態，cuts 控制剪輯挑戰的三個切點。 |
| index.html | 開場、工具列、選單外框和指令碼載入順序。 |
| css/game.css、css/dusk.css、css/dusk-edit.css | 依序載入基礎版面、港都主題、耳機與剪輯進度樣式。 |
| assets/dusk | 橫幅與直幅插畫、字型授權。更換構圖時需同步校準 js/dusk-motion.js 的 wide 和 tall 座標。 |
| assets/images | 作品封面、圖書館與星湖分鏡、髮束及場景合成練習截圖。保留檔名可直接替換圖片。 |
| assets/audio/pao-arcade-b.mp3 | 《小鵬的存檔點》B 版。背景音量與循環接點設定在 js/game.js 的 bgm。 |
| assets/resume.pdf | 供下載的一頁式履歷，含三個可點擊連結和 QR Code。這是固定檔案，更新網站資料後請另外替換 PDF。 |
| vendor 與 licenses | Three.js 0.160.1 程式庫、Press Start 2P 和 DotGothic16 字型的授權。 |
| scripts 與 .vscode | 可選用的本機預覽與檔案檢查。 |

站內的圖片路徑以 index.html 為起點。更改角色 PV 封面後，若也要更新剪輯挑戰，請同步調整 js/game.js 的 cuts 陣列。

## 控制方式

- 按 Enter 或「開始遊戲」進入。首頁右上角的「作品集」可直接略過開場。
- 方向鍵切換關卡，Enter 確認，Esc 返回。數字鍵 1、2、3 也能選關。
- 第一次開啟各關即完成一段剪輯片段。三段完成後可查看通關獎盃和聯絡方式。進度只保留在本次頁面。
- 在「個人與工作經歷」中可前往「後製練習室」。
- 選關頁的「剪輯挑戰」可自由跳過。游標進入金色範圍時，按空白鍵或點「切鏡」。
- 音樂與音效預設關閉。按開場或遊戲內的喇叭可一起開關，重新開啟會從暫停處續播。直接開啟 index.html 時，瀏覽器可能限制讀取音樂，請用 `npm run dev` 試聽。
- 開場使用 Canvas 2D 繪製動態，並以 Three.js 計算推鏡。系統設定減少動態時會保留靜態插畫並略過推鏡。

## 修改後檢查

```sh
npm run check
```

此指令檢查 JavaScript 語法及本機資源。發布前請手動確認作品權限、信箱、工作經歷和 PDF 內容，並以手機掃描 QR Code。此專案未設定自動發布。
