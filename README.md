# PAO ARCADE｜港都入夜

**鮑圓鵬 PAO YUAN PENG**　·　遊戲 PV 剪輯與影音後期

[**觀看角色 PV《Claude world Story》**](https://www.youtube.com/watch?v=CNMIzVTd_k8)（1 分 57 秒）　·　[兩頁式履歷 PDF](assets/resume.pdf)　·　[聯絡我](mailto:baoyungpeng1999@gmail.com)　·　[本機預覽](#本機預覽)

我把剪輯桌做成了一份互動履歷，窗外是入夜的高雄港。按下「開始遊戲」，鏡頭推進螢幕，由你決定先看「個人詳細資料」、「創作與職涯歷程」或「作品集」。每進入一關，剪輯時間軸就亮起一格。

![港都入夜。窗外是高雄港與八五大樓，螢幕裡的 Claude 回望桌前的觀眾。](assets/dusk/harbor.webp)

## 角色 PV｜Claude world Story

> 讓角色在鏡頭中活過來，讓情感在畫面之外延續。

當 Claude 伸出手，鏡頭該在掌心的光上多停一拍，還是切回她的眼神？

這支 PV 由我負責分鏡、AI 影像生成與剪輯。我先把歌曲分成 12 段，聽人聲在哪裡加重、樂句在哪裡收尾，再安排特寫與全身鏡頭的切換。挑選素材時，我逐鏡比對髮色、服裝與持書姿勢，讓觀眾的視線能跟著動作走。

### 剪輯挑戰

在選關頁打開「剪輯挑戰」，就能親手試試這三個切點。播放頭逐鏡加快，金色區間也逐漸縮短。試著抓準時機，讓觀眾的視線從掌心移到步伐，最後回到 Claude 的眼神。

| 01 特寫 | 02 全身 | 03 近景 |
| :---: | :---: | :---: |
| <img src="assets/images/cut-gesture.jpg" width="320" alt="暖光落在伸出的掌心"> | <img src="assets/images/wide.jpg" width="320" alt="Claude 在圖書館中邁步"> | <img src="assets/images/starlake.jpg" width="320" alt="Claude 在星湖邊雙手取景，望向鏡頭"> |
| 掌心的光 | 步伐與裙襬 | 框中的眼神 |

### 後製練習室

從「創作與職涯歷程」進入，可以看到兩組 After Effects 練習的分層與合成畫面。

- **讓髮尾慢半拍**　我用 Puppet Pin 固定髮根，讓髮束中段先動、髮尾跟上，再用 Graph Editor 逐次減小回彈幅度。
- **讓人物融入新場景**　從暖色電台切到冷色攝影棚時，我用 Object Matte 分離人物，以 Curves 調整亮度與色溫，再依新光源的方向補上輪廓光。

## 互動作品

**[中轉站公寓](https://relay-station-monopoly.pages.dev/)　／　3D 四人棋盤遊戲**

我用 Three.js 開發四人棋盤遊戲，並透過模擬對局調整七位角色的技能。調整前後各模擬 35 萬局，角色間最高與最低勝率的差距從 30.3 縮小到 13.4 個百分點。

**[幻界迴響：霓虹傳說](https://echoes-of-aetheria.vercel.app/)　／　原創遊戲企劃**

我設計了星刻市與阿爾卡迪亞兩個世界，並用 Vue 3 製作互動網站。玩家可以切換次元，對照同一角色在兩個世界中的不同形態。

## 開場設計與技術實作

**推鏡與構圖**　桌機和手機各有一張場景插畫。Three.js 透視相機負責計算推鏡比例，插畫與 Canvas 2D 動畫層共用同一組位置和縮放值，讓睫毛、髮束與杯口熱氣在推鏡時保持對齊。

**角色與環境**　Claude 的眨眼間隔帶有隨機變化，偶爾會連眨兩次。髮根位置固定，擺動沿髮束傳到髮尾。窗燈與水面反光各自變化。系統開啟「減少動態效果」時，開場保留靜態插畫並略過推鏡。

**聲音**　用 Web Audio API 分別控制音樂與音效的音量，開場與關卡內的耳機鍵共用同一個開關。背景音樂《小鵬的存檔點》B 版先播放前奏，再循環播放指定段落。切換關卡時音樂持續播放，離開分頁時暫停。

## 本機預覽

專案使用原生 HTML、CSS 和 JavaScript，已附 Three.js 與字型。使用 Node.js 18 以上版本，在專案根目錄執行以下指令即可啟動，無需安裝套件或建置。

```sh
npm run dev
```

開啟 <http://127.0.0.1:5173/>，按 `Ctrl+C` 停止伺服器。直接開啟 `index.html` 時，瀏覽器可能限制音檔讀取。

首頁初次載入時保持安靜。按「開始遊戲」或 `Enter` 後，音樂會隨推鏡淡入。從首頁直接進入作品集會維持當前的聲音狀態。按耳機鍵靜音後，瀏覽器會記住選擇，直到再次按耳機鍵開啟聲音。若瀏覽器不允許本機儲存，選擇只在本次頁面有效。

<details>
<summary><strong>操作與通關方式</strong></summary>

| 畫面 | 操作 |
| --- | --- |
| 開場 | 按 `Enter` 開始，或點右上角的「作品集」直接瀏覽。 |
| 選關 | 用方向鍵移動、`Enter` 確認，或按 `1`、`2`、`3` 直接選關。 |
| 剪輯挑戰 | 點「開始挑戰」，播放頭進入金色區間時按空白鍵或點「切鏡」。 |
| 返回 | 按 `Esc` 返回上一層。 |

首次進入「個人詳細資料」、「創作與職涯歷程」及「作品集」各記一次進度。三關都開啟後即可查看通關畫面。剪輯挑戰可自由選玩，成績不影響通關。重新整理頁面會清除進度。

</details>

<details>
<summary><strong>內容維護與發布檢查</strong></summary>

| 修改項目 | 位置與注意事項 |
| --- | --- |
| 履歷與作品 | [js/profile.js](js/profile.js) 的 `player`、`jobs`、`works` 分別管理個人資料、經歷與作品。第一關的 `player.slogan` 與第二關的 `player.careerStatement` 可分別留空隱藏。第二關標題及導覽名稱由 `player.careerTitle` 設定。 |
| 下載版履歷 | [assets/resume.pdf](assets/resume.pdf) 是獨立檔案。更新網站資料後，需另行更新 PDF 並核對作品連結與 QR Code。 |
| 開場動畫 | [js/dusk-motion.js](js/dusk-motion.js) 的 `tune` 控制動態參數。更換 [橫幅](assets/dusk/harbor.webp) 或 [直幅](assets/dusk/harbor-tall.webp) 後，需同步校準 `wide` 或 `tall` 的座標。 |
| 作品封面與挑戰 | 作品封面使用 `claude.jpg`，挑戰第一鏡使用 `cut-gesture.jpg`。兩者可獨立替換。[js/game.js](js/game.js) 的 `cuts` 設定各鏡的圖片、切點、容許範圍與移動時間。 |
| 背景音樂 | 更換 `assets/audio/pao-arcade-b.mp3` 時，需同步更新 `js/game.js` 中 `bgm` 的音檔長度、循環起訖與交叉淡化設定。 |
| 版面與樣式 | [index.html](index.html) 依序載入 [基礎版面](css/game.css)、[港都主題](css/dusk.css) 和 [剪輯介面](css/dusk-edit.css)。資源路徑以首頁為基準。 |

```sh
npm run check
```

[檢查腳本](scripts/check.mjs) 會檢查 JavaScript 語法、本機資源與 PDF 檔頭。舊開場 `js/studio.js` 仍在檢查清單中，首頁實際載入 `js/dusk-motion.js`。

發布前請另外測試手機直橫切換、音樂循環接點、作品連結與 PDF 下載，並用手機掃描履歷上的 QR Code。

</details>

Three.js、Press Start 2P 與 DotGothic16 的授權文件收錄於 [licenses](licenses/)。開場姓名字型的授權見 [OFL.txt](assets/dusk/OFL.txt)。
