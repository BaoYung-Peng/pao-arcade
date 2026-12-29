document.querySelector('#opening h1').textContent = player.name;
document.querySelector('#opening .latin').textContent = player.english;
document.querySelector('#opening .role').textContent = player.role;
document.title = player.name + ' | ' + player.english + '・' + player.role;
// 每關依序記錄頁面代號、名稱和圖示。
const stages = [
  ['profile', '個人詳細資料', 'hero'],
  ['history', player.careerTitle, 'case'],
  ['works', escapeText(player.portfolioTitle?.trim() || '精選作品'), 'film'],
];
// 像素圖示逐列定義。句點是透明格，色票在 palette。
const icons = {
  pad: [
    '...aaaaaaaaaaaa...',
    '..awwwwwwwwwwwwa..',
    '.awwwwwwwwwwwwwwa.',
    '.awwddwwwwwwwppwa.',
    'awwwddwwwwwwwppwwa',
    'awddddddwwwbbwwwwa',
    'awddddddwwwbbwwwwa',
    'awwwddwwwwwwwwwwwa',
    'awwwddwvvvvwwwwwwa',
    'awwwwaaaaaaaawwwwa',
    'avvva........avvva',
    '.aaa..........aaa.',
  ],
  heart: [
    '.dd...dd.',
    'dppd.dppd',
    'dpwpppppd',
    'dpppppppd',
    'dprpppprd',
    '.dprpprd.',
    '..drrrd..',
    '...drd...',
    '....d....',
  ],
  star: [
    '.....d.....',
    '....dyd....',
    '....dyd....',
    '...dywyd...',
    'dddyyyyyddd',
    'dywyyyyyyod',
    '.dyyyyyyod.',
    '..dyyyyod..',
    '..dyoyyod..',
    '.dyoddoyod.',
    '.ddd...ddd.',
  ],
  home: [
    '.....w.....',
    '....www....',
    '...wwwww...',
    '..wwwwwww..',
    '.wwwwwwwww.',
    'wwwwwwwwwww',
    '..wwwwwww..',
    '..ww...ww..',
    '..ww...ww..',
    '..ww...ww..',
  ],
  mute: [
    '.....w........',
    '....ww........',
    '...www........',
    'wwwwww..w...w.',
    'wwwwww...w.w..',
    'wwwwww....w...',
    'wwwwww...w.w..',
    'wwwwww..w...w.',
    '...www........',
    '....ww........',
    '.....w........',
  ],
  sound: [
    '.....w.....w..',
    '....ww......w.',
    '...www..w....w',
    'wwwwww...w...w',
    'wwwwww....w..w',
    'wwwwww....w..w',
    'wwwwww....w..w',
    'wwwwww...w...w',
    '...www..w....w',
    '....ww......w.',
    '.....w.....w..',
  ],
  film: [
    '..dddddddddddddd..',
    '.dwwwddwwwddwwwd..',
    'dwwddwwwddwwwddwdd',
    'dppppppppppppppppd',
    'dddddddddddddddddd',
    'dvvbbbbbbbbbbbbvvd',
    'dvdvvvvwwvvvvvvdvd',
    'dvdbvvvwwwwvvvvdvd',
    'dvdbvvvwwwwwwvvdvd',
    'dvdbvvvwwwwvvvvdvd',
    'dvdvvvvwwvvvvvvdvd',
    'dvvbbbbbbbbbbbbvvd',
    'dddddddddddddddddd',
  ],
  case: [
    '......dddddd......',
    '.....dooooood.....',
    '.....dodd ddod.....'.replace(' ', ''),
    '.dddddddddddddddd.',
    'dyyyyyyyyyyyyyyyyd',
    'dywwwwwwwwwwwwwyyd',
    'dyyyyyyyyyyyyyyyyd',
    'dooooooooooooooood',
    'drrrdddddddddrrr rd'.replace(' ', ''),
    'dppppppdyydppppppd',
    'dprrrrrddddrrrrrpd',
    'dprrrrrrrrrrrrrrpd',
    'dprrrrrrrrrrrrrrpd',
    'drrrrrrrrrrrrrrrrd',
    '.dddddddddddddddd.',
  ],
  cup: [
    '...ddddddddddd...',
    'dddyyyyyyyyyyyddd',
    'dyddywyyyyyyoddyd',
    'dyd dywyyyyyyod dyd'.replaceAll(' ', ''),
    'dyd dywyyyyyyod dyd'.replaceAll(' ', ''),
    'doydywyyyyyyodyod',
    '.dodyyyyyyyyodod.',
    '..ddoyyyyyyoodd..',
    '....doyyyyood....',
    '.....doyyyod.....',
    '......dyyyd......',
    '......dyyod......',
    '.....ddyyodd.....',
    '....dyyyyyyyd....',
    '...drrrrrrrrrd...',
    '...ddddddddddd...',
  ],
};
const palette = {
  a: '#241736',
  d: '#1d1531',
  y: '#ffd16f',
  w: '#fff3ca',
  p: '#ff8492',
  r: '#d54968',
  o: '#ed9954',
  v: '#9262a8',
  b: '#8db4ef',
};
const $ = (s) => document.querySelector(s),
  all = (s) => Array.from(document.querySelectorAll(s));
function icon(id) {
  if (id === 'hero') return '<img src="assets/images/peng.png" alt="小鵬">';
  const empty = id === 'empty',
    map = icons[empty ? 'star' : id],
    n = Math.max(...map.map((s) => s.length));
  let d = '';
  map.forEach((s, y) =>
    [...s].forEach((k, x) => {
      if (palette[k])
        d +=
          '<rect x="' +
          x +
          '" y="' +
          y +
          '" width="1" height="1" fill="' +
          (empty ? (k === 'd' ? '#ab8bc9' : '#3b2d57') : palette[k]) +
          '"/>';
    }),
  );
  return (
    '<svg aria-hidden="true" viewBox="0 0 ' +
    n +
    ' ' +
    map.length +
    '" shape-rendering="crispEdges">' +
    d +
    '</svg>'
  );
}
function art(id) {
  return '<span data-icon="' + id + '">' + icon(id) + '</span>';
}
all('[data-icon]').forEach((el) => (el.innerHTML = icon(el.dataset.icon)));
for (let i = 0; i < 25; i++)
  $('#skyFX').insertAdjacentHTML(
    'beforeend',
    '<i style="left:' +
      (3 + ((i * 19) % 94)) +
      '%;top:' +
      (4 + ((i * 17) % 78)) +
      '%;animation-delay:-' +
      i * 0.473 +
      's"></i>',
  );
const body = document.body,
  view = $('#view'),
  game = $('#game'),
  scroller = $('#scroll'),
  starred = new Set();
let sound = false,
  busy = false,
  sel = 0,
  page = 'title',
  timer;

// 《小鵬的存檔點》B 版。增益為線性比例，時間單位皆為秒。
const bgm = {
  file: 'assets/audio/pao-arcade-b.mp3',
  gain: 0.20,
  duration: 77.2,
  // 約 24 小節，兩端都在鼓點前，讓起音完整落在循環內。
  loopStart: 10.344,
  loopEnd: 70.310,
  crossfade: 0.030, // 只混合接點前的殘響
  fade: 0.080, // 耳機開關淡入淡出
  introFadeDuration: 1.2, // 開場推鏡，只套用於背景音樂
};
// 偏好與目前播放狀態分開。每次載入都先靜音，只有耳機鍵能改寫偏好。
const muteKey = 'pao-arcade-audio-muted';
let mutedPreference = null;
try {
  const stored = localStorage.getItem(muteKey);
  if (stored === 'true' || stored === 'false') mutedPreference = stored === 'true';
} catch {} // 禁用儲存時沿用本頁的選擇。

let ac, master, musicGain, effectsGain, musicLoad, musicSource;
let audioRevision = 0, suspendTimer, resumeTimer;
let introPending = false;
const activeCues = new Set();

function initAudio() {
  ac = new (window.AudioContext || window.webkitAudioContext)();
  master = ac.createGain();
  master.gain.value = 0;
  master.connect(ac.destination);
  musicGain = ac.createGain();
  musicGain.gain.value = introPending ? 0 : bgm.gain;
  musicGain.connect(master);
  effectsGain = ac.createGain();
  effectsGain.connect(master);
}

async function loadMusic() {
  try {
    const response = await fetch(bgm.file);
    if (!response.ok || !/^audio\//i.test(response.headers.get('Content-Type') || ''))
      throw Error('無法取得音訊 (HTTP ' + response.status + ')');
    const buffer = await ac.decodeAudioData(await response.arrayBuffer());
    const { loopStart, loopEnd, crossfade } = bgm;
    const frame = (seconds) => Math.round(seconds * buffer.sampleRate);
    const start = frame(loopStart), end = frame(loopEnd), count = frame(crossfade);
    if (
      Math.abs(buffer.duration - bgm.duration) > 0.25 ||
      start < count || end - start <= count || end > buffer.length
    ) throw Error('音檔長度或循環範圍不符');

    // 在解碼後的尾端混入起點「之前」的音訊，保留整段拍距，不修改 MP3。
    for (let channel = 0; channel < buffer.numberOfChannels; channel++) {
      const data = buffer.getChannelData(channel);
      for (let i = 0; i < count; i++) {
        const angle = (i / (count - 1)) * Math.PI / 2;
        data[end - count + i] = data[end - count + i] * Math.cos(angle)
          + data[start - count + i] * Math.sin(angle);
      }
    }
    return buffer;
  } catch (error) {
    console.warn('背景音樂無法播放，仍可使用音效：' + bgm.file, error);
    return null;
  }
}

function startMusic(buffer) {
  const source = ac.createBufferSource();
  source.buffer = buffer;
  source.loop = true;
  source.loopStart = Math.round(bgm.loopStart * buffer.sampleRate) / buffer.sampleRate;
  source.loopEnd = Math.round(bgm.loopEnd * buffer.sampleRate) / buffer.sampleRate;
  source.connect(musicGain);
  // 與音源共用起始時間，慢速下載或解碼不會吃掉淡入的前半段。
  const now = ac.currentTime;
  if (introPending) {
    const curve = Float32Array.from({ length: 65 }, (_, i) => {
      const t = i / 64;
      return bgm.gain * t * t * (3 - 2 * t);
    });
    musicGain.gain.cancelScheduledValues(0);
    musicGain.gain.setValueCurveAtTime(curve, now, bgm.introFadeDuration);
    introPending = false;
  }
  source.start(now);
  musicSource = source;
}

function cue(freq = 510, type = 'triangle', length = 0.12) {
  if (!sound || document.hidden || ac?.state !== 'running') return;
  try {
    const src = ac.createOscillator(),
      g = ac.createGain(),
      t = ac.currentTime;
    src.type = type;
    src.frequency.value = freq;
    src.frequency.exponentialRampToValueAtTime(freq * 1.65, t + length * 0.55);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.075, t + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, t + length);
    src.connect(g).connect(effectsGain);
    activeCues.add(src);
    src.onended = () => activeCues.delete(src);
    src.start(t);
    src.stop(t + length + 0.02);
  } catch {}
}
function updateSoundButtons() {
  const hint = $('#audioHint');
  hint.querySelector('span').hidden = mutedPreference === true;
  hint.setAttribute('aria-hidden', String(sound));
  if (sound) $('#start').removeAttribute('aria-describedby');
  else $('#start').setAttribute('aria-describedby', hint.id);
  ['#sound', '#vol'].forEach((k) => {
    const b = $(k);
    b.title = sound ? '關閉音樂與音效' : '開啟音樂與音效';
    b.setAttribute('aria-label', b.title);
    b.setAttribute('aria-pressed', String(sound));
    b.innerHTML = art(sound ? 'sound' : 'mute');
  });
}
function rampGain(gain, value, seconds) {
  const now = ac.currentTime;
  const level = gain.value;
  // 清除包含已開始的淡入曲線，從當前音量銜接下一次操作。
  gain.cancelScheduledValues(0);
  gain.setValueAtTime(seconds ? level : value, now);
  if (seconds) gain.linearRampToValueAtTime(value, now + seconds);
}

// 暫停整個時鐘，保留同一條音樂的播放位置。
async function syncAudio(reason = 'visibility') {
  const revision = ++audioRevision;
  clearTimeout(suspendTimer);
  clearTimeout(resumeTimer);
  if (!sound || document.hidden) {
    if (!sound) introPending = false;
    if (!ac) return;
    // 切換分頁只暫停時鐘，手動靜音則同時取消尚未完成的開場淡入。
    if (!sound) rampGain(musicGain.gain, musicGain.gain.value, 0);
    const fade = document.hidden ? 0 : bgm.fade;
    rampGain(master.gain, 0, fade);
    const pause = () => {
      if (revision !== audioRevision) return;
      // 避免恢復時接著播放已過期的提示音。
      for (const src of activeCues) src.disconnect();
      activeCues.clear();
      ac.suspend().catch(() => {});
    };
    if (fade) suspendTimer = setTimeout(pause, fade * 1000);
    else pause();
    return;
  }

  const blocked = () => {
    if (revision !== audioRevision) return;
    sound = false;
    updateSoundButtons();
    syncAudio('blocked');
  };
  try {
    if (!ac) initAudio();
    // 在點擊當下呼叫 resume，包含上一次 suspend 尚未完成的情況。
    const ready = ac.resume();
    resumeTimer = setTimeout(blocked, 2000);
    await ready;
    if (revision !== audioRevision) return;
    clearTimeout(resumeTimer);
    if (ac.state !== 'running') return blocked();
    const opening = reason === 'start';
    rampGain(master.gain, 1, opening ? 0 : bgm.fade);
    if (opening) cue(300, 'sine');
    if (reason === 'button') {
      rampGain(musicGain.gain, bgm.gain, bgm.fade);
      cue();
    }
    musicLoad ??= loadMusic();
    if (!musicSource) {
      const buffer = await musicLoad;
      if (buffer && revision === audioRevision) startMusic(buffer);
    }
  } catch {
    blocked();
  }
}
function setSound() {
  sound = !sound;
  mutedPreference = !sound;
  updateSoundButtons();
  syncAudio('button');
  try {
    localStorage.setItem(muteKey, String(mutedPreference));
  } catch {} // 儲存失敗不影響本頁開關。
}
updateSoundButtons();
document.addEventListener('visibilitychange', () => syncAudio());

function announce(str) {
  const t = $('#toast');
  clearTimeout(timer);
  t.textContent = str;
  t.hidden = false;
  timer = setTimeout(() => (t.hidden = true), 1800);
}
const action = (label, dest, cls = 'link') =>
  '<button class="' + cls + '" data-page="' + dest + '">' + label + '</button>';
const external = (text, url, cls = '') =>
  '<a class="' +
  cls +
  '" href="' +
  url +
  '" target="_blank" rel="noopener noreferrer">' +
  text +
  '</a>';
const contacts = () =>
  '<div class="contactrow"><a href="mailto:' +
  player.mail +
  '">' +
  player.mail +
  '</a><button data-copy>複製信箱</button>' +
  external('Instagram', 'https://www.instagram.com/' + player.ig + '/') +
  external('Threads', 'https://www.threads.net/@' + player.ig) +
  '</div>';
const title = (s, t) => '<div class="eyebrow">' + s + '</div><h2 tabindex="-1">' + t + '</h2>';
const printButton =
  '<a href="assets/resume.pdf" download="PAO_YUAN_PENG_履歷與作品.pdf" class="link plain">下載履歷 PDF</a>';
function meter() {
  $('#stars').innerHTML = [0, 1, 2].map((n) => art(n < starred.size ? 'star' : 'empty')).join('');
  $('#count').textContent = starred.size + ' / 3';
  $('.meter').setAttribute('aria-label', '已完成 ' + starred.size + ' 關');
}
function escapeText(value) {
  return String(value ?? '').replaceAll('&', '&amp;').replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;').replaceAll('"', '&quot;');
}

function renderWork(work, featured) {
  const tags = (work.tags ?? []).map(tag => tag.trim()).filter(Boolean);
  const list = tags.length
    ? '<ul class="work-tags">' + tags.map(tag => '<li>' + escapeText(tag) + '</li>').join('') + '</ul>'
    : '';
  const link = /^https?:\/\//i.test(work.link)
    ? external(escapeText(work.action), escapeText(work.link), featured ? 'link' : 'link plain')
    : '';
  return `<article class="panel work${featured ? ' work--featured' : ''}">
    <img src="${escapeText(work.img)}" alt="${escapeText(work.alt)}">
    <div class="work-copy">
      ${featured ? '<span class="work-label">主打作品</span>' : ''}
      <div class="category">${escapeText(work.type)}</div>
      <h3>${escapeText(work.name)}</h3>
      <p>${escapeText(work.text)}</p>
      ${list}
      ${link}
    </div>
  </article>`;
}

function renderPortfolio() {
  if (!works.length) return '<p class="portfolio-empty">作品整理中，敬請期待。</p>';
  // 只調整顯示順序，剪輯挑戰仍使用第一筆作品的影片。
  const index = Math.max(0, works.findIndex(work => work.featured === true));
  const rest = works.filter((_, i) => i !== index);
  return '<div class="works">' + renderWork(works[index], true)
    + rest.map(work => renderWork(work, false)).join('') + '</div>';
}

function getPage(id) {
  let n = stages.findIndex((x) => x[0] === id);
  if (id === 'bonus') return challenge();
  if (id === 'process')
    return (
      title('BEHIND THE SCENES', '後製練習室') +
      '<div class="process"><article class="panel"><div class="samples"><figure><img src="assets/images/hair20.jpg" alt="透明背景上的獨立髮片"><figcaption>髮片分層</figcaption></figure><figure><img src="assets/images/hair2.jpg" alt="合併完成的髮束與角色"><figcaption>套回角色</figcaption></figure></div><h3>讓髮尾慢半拍</h3><p>直接旋轉整片頭髮時，髮根會跟著滑動。我用 After Effects 的 Puppet Pin 固定髮根，讓中段先彎、髮尾再跟上，最後用 Graph Editor 逐次減小回彈幅度。</p></article>' +
      '<article class="panel"><div class="samples"><figure><img src="assets/images/scene2.jpg" alt="暖光下的電台播音室"><figcaption>暖色電台</figcaption></figure><figure><img src="assets/images/scene13.jpg" alt="冷色新聞攝影棚"><figcaption>冷色攝影棚</figcaption></figure></div><h3>讓角色融入新場景</h3><p>同一名角色從電台切換到新聞攝影棚，原本的暖光就顯得突兀。我用 Object Matte 分離人物，再以 Curves 調整亮度和色溫，配合新場景的光源方向補輪廓光。</p></article></div>' +
      '<div class="next">' +
      action('返回' + player.careerTitle, 'history', 'link plain') +
      action('看作品集', 'works') +
      '</div>'
    );

  if (id === 'select')
    return (
      title('STAGE SELECT', '選擇關卡') +
      '<div class="options">' +
      stages
        .map(
          ([code, name, pic], i) =>
            '<button class="option ' +
            (sel === i ? 'isActive' : '') +
            '" data-page="' +
            code +
            '" data-option="' +
            i +
            '"><span class="num">STAGE 0' +
            (i + 1) +
            '</span><span class="art">' +
            art(pic) +
            '</span><strong>' +
            name +
            '</strong><span class="badge" aria-label="' +
            (starred.has(code) ? '已完成' : '未完成') +
            '">' +
            art(starred.has(code) ? 'star' : 'empty') +
            '</span></button>',
        )
        .join('') +
      '</div><div class="tools">' +
      (starred.size === 3 ? action('查看通關畫面', 'end') : '') +
      action('剪輯挑戰', 'bonus', 'link plain') +
      printButton +
      '</div><p class="hint">方向鍵選關　Enter 確認　Esc 返回</p>'
    );
  if (id === 'end')
    return (
      title('STAGE CLEAR', '全關卡完成') +
      '<div class="panel finish"><div class="cup">' +
      art('cup') +
      '</div><h3>謝謝你玩到最後！</h3><p>我是鮑圓鵬。如果你正在尋找遊戲 PV 剪輯或影音後期夥伴，歡迎來信和我聊聊。</p>' +
      contacts() +
      '</div><div class="next">' +
      action('剪輯挑戰', 'bonus') +
      printButton +
      action('重看作品', 'works', 'link plain') +
      '<button class="link plain" data-reset>重新挑戰</button></div>'
    );
  let html = title('STAGE 0' + (n + 1), stages[n][1]);
  if (id === 'profile')
    html +=
      '<div class="panel profile"><div class="portrait"><div class="portrait-frame">' +
      art('hero') +
      '</div><strong>' +
      player.name +
      '</strong><small>' +
      player.english +
      '</small></div><div class="profile-copy"><h3>' +
      player.role +
      '</h3>' +
      (player.slogan?.trim() ? '<p class="profile-slogan">' + player.slogan.trim() + '</p>' : '') +
      '<div class="profile-intro">' +
      player.intro
        .trim()
        .split(/\n\s*\n/)
        .map((paragraph) => '<p>' + paragraph + '</p>')
        .join('') +
      '</div><div class="skills">' +
      player.skills
        .map(([label, value]) => '<b>' + label + '</b><span>' + value + '</span>')
        .join('') +
      '<b>工作地點</b><span>' +
      player.city +
      '｜可跨區或遠端協作</span></div>' +
      contacts() +
      '</div></div>';
  if (id === 'history') {
    const statement = player.careerStatement?.trim();
    if (statement) html += '<p class="career-statement">' + statement + '</p>';
    html +=
      '<div class="panel journey">' +
      jobs
        .map((job) => {
          const [year, role, desc, extra] = Array.isArray(job)
            ? job
            : [job.year, job.role, job.desc ?? job.text, job];
          const link = extra?.link ?? (extra?.url ? extra : null);
          const label = link?.label?.trim(),
            url = link?.url?.trim();
          const linkHtml =
            label && /^https?:\/\//i.test(url)
              ? external(
                  '<span class="milestone-link__lead" aria-hidden="true">▸</span>' +
                    '<span class="milestone-link__text">' +
                    escapeText(label) +
                    '</span>' +
                    '<span class="milestone-link__arrow" aria-hidden="true">\uFEFF↗</span>',
                  escapeText(url),
                  'milestone-link',
                )
              : '';
          return (
            '<div class="milestone"><div class="year">' +
            year +
            '</div><div><h3>' +
            role.replace(/｜(.+)$/, '<span class="career-context"><span>｜</span>$1</span>') +
            '</h3><p>' +
            desc +
            '</p>' +
            linkHtml +
            '</div></div>'
          );
        })
        .join('') +
      '</div>';
  }
  if (id === 'works') {
    const statement = player.portfolioStatement?.trim();
    if (statement) html += '<p class="portfolio-statement">' + escapeText(statement) + '</p>';
    html += renderPortfolio();
  }
  const upcoming = [...stages.slice(n + 1), ...stages.slice(0, n)].find((x) => !starred.has(x[0]));
  return (
    html +
    '<div class="next">' +
    action('回到選關', 'select', 'link plain') +
    (id === 'history'
      ? action('後製練習室', 'process', 'link plain')
      : id === 'works'
        ? printButton
        : '') +
    action(upcoming ? '下一關・' + upcoming[1] : '查看通關畫面', upcoming ? upcoming[0] : 'end') +
    '</div>'
  );
}
function loadPortrait() {
  if (!player.photo) return;
  const frame = view.querySelector('.portrait-frame');
  const photo = new Image();
  photo.alt = player.name + '的履歷照';
  photo.style.objectPosition = player.photoPosition || '50% 50%';
  // 只在圖片載入成功後替換，缺檔或解碼失敗時保留原本的像素頭像。
  photo.onload = () => frame.replaceChildren(photo);
  photo.src = player.photo;
}
function select(i, focus = true) {
  sel = (i + 3) % 3;
  all('.option').forEach((el, j) => {
    el.classList.toggle('isActive', sel === j);
    if (focus && sel === j) el.focus({ preventScroll: true });
  });
}
// 每一關只有第一次進入才會加星。進度只保留到本次頁面關閉。
function show(id) {
  stopGame();
  let n = stages.findIndex((x) => x[0] === id);
  const earned = n !== -1 && !starred.has(id);
  if (n >= 0) {
    sel = n;
    starred.add(id);
  }
  page = id;
  body.dataset.page = id;
  body.classList.remove('busy');
  busy = false;
  game.hidden = id === 'title';
  $('#glass').inert = id !== 'title';
  $('#toast').hidden = true;
  if (id === 'title') {
    $('#start').focus({ preventScroll: true });
    return;
  }
  $('#backText').textContent =
    id === 'select' ? '回到開場' : id === 'process' ? player.careerTitle : '選關';
  if (id === 'process') $('#back').setAttribute('aria-label', '返回' + player.careerTitle);
  else $('#back').removeAttribute('aria-label');
  meter();
  view.innerHTML = getPage(id);
  if (id === 'profile') loadPortrait();
  view.classList.remove('in');
  void view.offsetHeight;
  view.classList.add('in');
  scroller.scrollTop = 0;
  if (id === 'select') {
    all('.option').forEach((b, i) => {
      b.onpointerenter = () => select(i, false);
      b.onfocus = () => select(i, false);
    });
  }
  view.querySelector('h2').focus({ preventScroll: true });
  if (earned) {
    cue(710, 'sine', 0.21);
    $('#stars').children[starred.size - 1].classList.add('award');
  }
  if (id === 'end') cue(610, 'triangle', 0.42);
}
// 開場與選單之間使用 Three.js 鏡頭動畫，其他頁面直接切換。
function go(id) {
  if (busy || id === page) return;
  if (page === 'title' && id === 'select' && !sound && mutedPreference !== true) {
    sound = true;
    introPending = !musicSource;
    updateSoundButtons();
    syncAudio('start');
  } else cue(300);
  busy = true;
  if (id === 'title' || page === 'title') {
    body.classList.add('busy');
    game.hidden = true;
    $('#opening').inert = true;
    window.enterStudio(
      id !== 'title',
      () => {
        show(id);
        $('#opening').inert = false;
      },
      page === 'title' && id !== 'select',
    );
  } else show(id);
}
function back() {
  if (page !== 'title') go(page === 'select' ? 'title' : page === 'process' ? 'history' : 'select');
}
$('#back').onclick = back;
$('#sound').onclick = $('#vol').onclick = setSound;
document.addEventListener('click', (e) => {
  const el = e.target.closest('button');
  if (!el || busy) return;
  if (el.hasAttribute('data-page')) go(el.dataset.page);
  if (el.hasAttribute('data-copy')) copyMail();
  if (el.hasAttribute('data-cut')) takeCut();
  if (el.hasAttribute('data-retry')) {
    show('bonus');
    takeCut();
  }
  if (el.hasAttribute('data-reset')) {
    starred.clear();
    sel = 0;
    go('title');
  }
});
document.addEventListener('keydown', (e) => {
  if (e.metaKey || e.ctrlKey || e.altKey || busy || e.repeat) return;
  if (
    page === 'bonus' &&
    e.code === 'Space' &&
    $('#cut') &&
    !e.target.closest('a,button:not(#cut)')
  ) {
    e.preventDefault();
    if ($('#cut')) takeCut();
    return;
  }
  if (e.key === 'Escape') {
    e.preventDefault();
    back();
    return;
  }
  if (page === 'select' && e.key.startsWith('Arrow')) {
    e.preventDefault();
    select(sel + (['ArrowDown', 'ArrowRight'].includes(e.key) ? 1 : -1));
    cue(365, 'sine', 0.07);
    return;
  }
  if (page === 'select' && ['1', '2', '3'].includes(e.key)) {
    go(stages[+e.key - 1][0]);
    return;
  }
  if (e.key === 'Enter' && !e.target.closest('button,a')) {
    if (page === 'title') {
      e.preventDefault();
      go('select');
    } else if (page === 'select') {
      e.preventDefault();
      go(stages[sel][0]);
    }
  }
});
// An optional timing game. It never blocks access to any résumé entry.
let cutState = null,
  cutFrame = 0;
// 畫面、字幕、目標中心、容許半寬、單程毫秒數。
const cuts = [
  ['assets/images/cut-gesture.jpg', '手勢特寫', 0.38, 0.155, 1800],
  ['assets/images/wide.jpg', '拉遠到全身', 0.67, 0.12, 1480],
  ['assets/images/starlake.jpg', '星湖近景', 0.48, 0.095, 1250],
];
function stopGame() {
  cancelAnimationFrame(cutFrame);
  cutState = null;
}
function challenge() {
  cutState = { index: 0, points: 0, at: 0, running: false, pos: 0 };
  return (
    title('BONUS STAGE', '剪輯挑戰') +
    `<div class="panel mini"><div class="shot"><img id="shot" src="${cuts[0][0]}" alt="圖書館手勢分鏡"><span id="shotname">01 / 03　手勢特寫</span></div><div class="gauge"><div id="zone"></div><div id="cursor"></div></div>` +
    '<p id="score" role="status">游標進入金色區域時，按空白鍵或點「切鏡」。</p><div class="row"><button id="cut" class="pixel" data-cut>開始挑戰</button>' +
    action('回到選關', 'select', 'link plain') +
    '</div></div>'
  );
}
function movePlayhead(t) {
  if (!cutState || !cutState.running) return;
  const st = cutState,
    shot = cuts[st.index],
    q = (Math.max(0, t - st.at) / shot[4]) % 2;
  st.pos = q < 1 ? q : 2 - q;
  $('#cursor').style.left = st.pos * 100 + '%';
}
function drive(t) {
  if (cutState?.running) {
    movePlayhead(t);
    cutFrame = requestAnimationFrame(drive);
  }
}
function takeCut() {
  let st = cutState;
  if (!st) return;
  if (!st.running) {
    st.running = true;
    $('#cut').textContent = '切鏡';
    cutFrame = requestAnimationFrame(drive);
  } else {
    const [, , goal, spread] = cuts[st.index],
      ok = Math.abs(st.pos - goal) <= spread;
    if (ok) st.points++;
    cue(ok ? 740 : 130, ok ? 'triangle' : 'sine', 0.17);
    if (++st.index === cuts.length) {
      stopGame();
      $('#score').textContent =
        [
          '再試一次，等游標進入金色區域！',
          '抓到一個切點！',
          '節奏不錯！命中兩個切點。',
          '完美剪輯！三個切點全中。',
        ][st.points] +
        '　' +
        st.points +
        ' / 3';
      $('.gauge').innerHTML = [0, 1, 2].map((i) => art(st.points > i ? 'star' : 'empty')).join('');
      $('.gauge').classList.add('result');
      $('#cut').outerHTML = '<button class="pixel" data-retry>再玩一次</button>';
      $('.mini .row').insertAdjacentHTML(
        'beforeend',
        external('觀看完整 PV', works[0].link, 'link plain'),
      );
      return;
    }
    $('#score').textContent =
      (ok ? '命中！' : '錯過切點，再抓下一拍。') + '　命中 ' + st.points + ' / 3';
  }
  const [file, shot, goal, spread] = cuts[st.index];
  st.at = performance.now();
  st.pos = 0;
  $('#shot').src = file;
  $('#shot').alt = shot;
  $('#shotname').textContent = '0' + (st.index + 1) + ' / 03　' + shot;
  $('#zone').style.cssText = 'left:' + (goal - spread) * 100 + '%;width:' + spread * 200 + '%';
  $('#cursor').style.left = '0%';
}

async function copyMail() {
  try {
    await navigator.clipboard.writeText(player.mail);
    announce('已複製信箱');
  } catch {
    window.prompt('請複製電子信箱', player.mail);
  }
}
