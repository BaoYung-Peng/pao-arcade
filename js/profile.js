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
  city: "台灣台南",
  role: "遊戲 PV 剪輯 × 影音後期",
  slogan: "讓角色在鏡頭中活過來，讓情感在畫面之外延續。",
  careerTitle: "創作與職涯歷程",
  careerStatement: "從軟體工程走向影像創作，我開始思考，如何讓技術承載情感，讓畫面訴說故事。",
  portfolioTitle: "精選作品",
  portfolioStatement: "從一個鏡頭到一個世界，讓想像成為能被看見、被感受、被探索的體驗。",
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
    "2026 — 至今",
    "遊戲影像設計與動態演出｜個人創作",
    "專注於角色 PV、動畫演出與影音後期製作。負責《Claude world Story》的分鏡設計、AI 影像生成與節奏剪輯，透過鏡頭調度、角色表演與音樂節奏的配合，塑造角色情緒與故事氛圍。持續運用 After Effects 深入研究動態表現與視覺合成。",
  ],
  [
    "2025 — 2026",
    "Java Web 全端工程師｜企業團險系統",
    "負責企業團險平台的開發與維護，涵蓋前後端功能開發、REST API 串接及業務流程優化。重新設計批次退保操作流程，實現跨頁資料勾選與集中核對，簡化企業人資的申請作業。",
    {
      link: {
        label: "觀看這段時期的敘事短片：《RE:ORIGIN》",
        url: "https://youtu.be/M1-bGtjpsKw",
      },
    },
  ],
  [
    "學歷與專業培訓",
    "國立高雄科技大學｜資訊管理碩士",
    "具備資訊系統開發與邏輯分析背景。2026 年參與「AI 影音內容創作與媒體行銷班」，投入 AI 影像生成、分鏡設計與影音後製實作，進一步結合互動開發技術，探索遊戲影像與數位敘事的創作形式。",
  ],
];
const works = [
  {
    name: "Claude world Story",
    type: "角色 PV｜1 分 57 秒",
    featured: true,
    tags: ["Storyboarding", "Video Editing", "AI Animation"],
    img: "assets/images/claude.jpg",
    alt: "橘髮的 Claude 手捧書本，抬眼望向金色紙鶴",
    text: "以角色表演與音樂情緒為核心，負責分鏡設計、AI 影像生成及後期剪輯。將歌曲劃分為 12 段，依循人聲重音與樂句安排鏡頭切換，透過景別變化與動作銜接，呈現角色細膩的情感與生命力。",
    link: "https://www.youtube.com/watch?v=CNMIzVTd_k8",
    action: "觀看完整 PV",
  },
  {
    name: "中轉站公寓",
    type: "3D 算力大富翁｜遊戲設計與開發",
    featured: false,
    tags: ["Three.js", "Game Design", "Game Balancing"],
    img: "assets/images/board.jpg",
    alt: "中轉站公寓的四人 3D 棋盤對局",
    text: "運用 Three.js 開發四人回合制棋盤遊戲，設計七位角色的專屬技能與策略機制。透過技能調整前後各 35 萬局的模擬分析，將角色間最大勝率差距由 30.3 縮小至 13.4 個百分點。",
    link: "https://relay-station-monopoly.pages.dev/",
    action: "進入遊戲",
  },
  {
    name: "幻界迴響：霓虹傳說",
    type: "原創遊戲企劃｜世界觀與互動敘事",
    featured: false,
    tags: ["Worldbuilding", "Interactive Design", "Vue 3"],
    img: "assets/images/world.jpg",
    alt: "星刻市與阿爾卡迪亞的角色雙重形態",
    text: "以未來都市「星刻市」與奇幻世界「阿爾卡迪亞」為舞台，建構雙世界探索機制。結合 Vue 3 打造次元切換體驗，透過同一角色在不同世界中的形態轉變，呈現世界觀與視覺設計的差異。",
    link: "https://echoes-of-aetheria.vercel.app/",
    action: "探索世界觀",
  },
];
