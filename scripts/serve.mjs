// 選用的本機預覽伺服器。直接開啟 index.html 也可使用。
import http from 'node:http';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { extname, resolve, sep } from 'node:path';
const base = fileURLToPath(new URL('../', import.meta.url));
const types = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.woff2': 'font/woff2',
  '.jpg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.mp3': 'audio/mpeg',
  '.pdf': 'application/pdf',
  '.txt': 'text/plain; charset=utf-8',
};
const port = Number(process.env.PORT || 5173);
const server = http.createServer(async (req, res) => {
  try {
    const pathname = decodeURIComponent(new URL(req.url, 'http://localhost/').pathname);
    let name = pathname === '/' ? 'index.html' : pathname.slice(1);
    const target = resolve(base, name),
      mime = types[extname(target)];
    if (
      !target.startsWith(resolve(base) + sep) ||
      !mime ||
      !/^(?:index\.html$|(?:assets|js|css|vendor|licenses)\/)/.test(name)
    )
      throw Error();
    const data = await readFile(target);
    res.writeHead(200, { 'Content-Type': mime, 'Cache-Control': 'no-store' });
    res.end(data);
  } catch {
    res.writeHead(404);
    res.end('Not found');
  }
});
server.on('error', (e) => {
  console.error(
    e.code === 'EADDRINUSE' ? '此連接埠已被使用。關閉原本的預覽或改用 PORT 環境變數。' : e.message,
  );
  process.exitCode = 1;
});
server.listen(port, '127.0.0.1', () => console.log('PAO ARCADE  http://127.0.0.1:' + port + '/'));
