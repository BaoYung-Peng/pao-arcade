/* 先改這份檔案。所有圖片路徑都從 index.html 所在的目錄算起。
 * 修改下列變數可更新網站上的履歷，附件 assets/resume.pdf 要另外替換。
 * 只在本機修改受信任的文字，請避免貼入 HTML 標籤。 */
const player = {
  name: "鮑圓鵬",
  english: "PAO YUAN PENG",
  photo: "assets/images/profile.jpg",
  photoPosition: "50% 35%",
  mail: "baoyungpeng1999@gmail.com",
  ig: "victor.bao.127",
  city: "台灣高雄",
  role: "遊戲 PV 剪輯 × 影音後期",
  slogan: "讓角色在鏡頭中活過來，讓情感在畫面之外延續。",
  intro: `我熱愛遊戲影像創作，著迷於角色表演、鏡頭語言與音樂節奏交織的瞬間。希望透過細膩的角色演出與富有節奏的影像敘事，賦予角色生命力，讓觀眾與角色產生情感共鳴。

擁有軟體工程背景，結合 AI 影像生成、動畫合成與互動開發，探索影像創作的更多可能。`,
  skills: [
    ["分鏡與剪輯", "角色表演、鏡頭銜接、音樂節奏｜Premiere Pro、CapCut"],
    ["動畫與合成", "髮束分層、人物去背、色彩匹配｜After Effects、Krita"],
    ["互動開發", "遊戲鏡頭、網頁互動、API 串接｜Three.js、Vue 3、Java"],
  ],
};
const jobs = [
  [
    "2026",
    "角色 PV 與影音後製｜個人創作",
    "規劃《Claude world Story》的分鏡與剪輯，將歌曲拆成 12 段，對照角色設定逐鏡檢查手勢、髮色與道具。另以 After Effects 練習髮束擺動與人物合成。",
  ],
  [
    "2025 – 2026",
    "Java Web 全端工程師｜企業團險平台",
    "開發與維護企業團險網站，串接理賠進度查詢 API。將逐筆退保改為跨頁勾選、集中核對，讓企業人資一次送出多位員工的申請。",
  ],
  [
    "學歷與培訓",
    "國立高雄科技大學｜資訊管理碩士",
    "2026 年參與「AI 影音內容創作與媒體行銷班」，實作角色影像生成、分鏡與剪輯，結合 Vue 3 製作互動網站。",
  ],
];
const works = [
  {
    name: "Claude world Story",
    type: "角色 PV  /  1 分 57 秒",
    img: "assets/images/claude.jpg",
    alt: "橘髮的 Claude 在圖書館伸手指向窗邊",
    text: "負責分鏡、AI 影像生成與剪輯。配合人聲重音切換特寫與全身鏡頭，並逐鏡檢查服裝與持書姿勢，維持動作連貫。",
    link: "https://www.youtube.com/watch?v=CNMIzVTd_k8",
    action: "觀看 PV",
  },
  {
    name: "中轉站公寓",
    type: "3D 算力大富翁",
    img: "assets/images/board.jpg",
    alt: "中轉站公寓的四人棋盤對局",
    text: "以 Three.js 開發四人棋盤遊戲。調整技能前後各模擬 35 萬局，7 位角色的最高與最低勝率差距從 30.3 縮至 13.4 個百分點。",
    link: "https://relay-station-monopoly.pages.dev/",
    action: "線上試玩",
  },
  {
    name: "幻界迴響：霓虹傳說",
    type: "原創遊戲企劃",
    img: "assets/images/world.jpg",
    alt: "星刻市和阿爾卡迪亞的兩種角色形態",
    text: "以星刻市與阿爾卡迪亞為舞台，設計雙世界探索玩法。用 Vue 3 製作互動網站，讓玩家切換次元，對照同一角色的兩種形態。",
    link: "https://echoes-of-aetheria.vercel.app/",
    action: "探索企劃",
  },
];
