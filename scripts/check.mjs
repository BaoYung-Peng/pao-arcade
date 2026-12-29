import { readFileSync, existsSync } from 'node:fs';
import { Script } from 'node:vm';
import assert from 'node:assert/strict';
const base = new URL('../', import.meta.url);
const read = (name) => readFileSync(new URL(name, base), 'utf8');
let all = read('index.html');
for (const name of ['vendor/three.min.js', 'js/studio.js', 'js/dusk-motion.js', 'js/profile.js', 'js/game.js']) {
  const src = read(name);
  new Script(src, { filename: name });
  // 第一關的照片可自訂或留空，載入失敗時會顯示像素頭像。
  if (name.startsWith('js/'))
    all += '\n' + (name === 'js/profile.js' ? src.replace(/^\s*photo:\s*['"][^'"]*['"]/m, '') : src);
}
const paths = [
  'index.html',
  'css/game.css',
  'css/dusk.css',
  'css/dusk-edit.css',
  'assets/dusk/harbor.webp',
  'assets/dusk/harbor-tall.webp',
  'assets/dusk/OFL.txt',
  'assets/fonts/arcade.woff2',
  'assets/fonts/dot.woff2',
  'assets/resume.pdf',
  ...(all.match(/assets\/images\/[a-zA-Z0-9_.-]+\.(?:jpg|png|webp)/g) || []),
  ...(all.match(/assets\/audio\/[a-zA-Z0-9_.-]+\.mp3/g) || []),
];
const required = new Set(paths);
for (let p of required) assert(existsSync(new URL(p, base)), '缺少檔案 ' + p);
assert.equal(readFileSync(new URL('assets/resume.pdf', base)).subarray(0, 5).toString(), '%PDF-');
console.log('通過 JS 語法和本機資源檢查，共 ' + required.size + ' 個內容檔案。');
