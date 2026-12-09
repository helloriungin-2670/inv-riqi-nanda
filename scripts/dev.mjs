import http from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const port = Number(process.env.PORT || 5184);
const mime = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.mp4': 'video/mp4', '.webm': 'video/webm', '.mp3': 'audio/mpeg', '.woff2': 'font/woff2', '.ico': 'image/x-icon' };
http.createServer(async (req, res) => {
  try {
    const pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
    const base = pathname.startsWith('/assets/') || pathname === '/favicon.ico' || pathname === '/marco-gifts-anim-alpha.webp' ? path.join(root, 'public') : root;
    let file = path.resolve(base, '.' + (pathname === '/' ? '/index.html' : pathname));
    if (!file.startsWith(base + path.sep)) throw new Error('Invalid path');
    try { if (!(await stat(file)).isFile()) file = path.join(root, 'index.html'); }
    catch { if (path.extname(pathname)) throw new Error('Not found'); file = path.join(root, 'index.html'); }
    const content = await readFile(file);
    const type = mime[path.extname(file)] || 'application/octet-stream';
    const range = req.headers.range;
    if (range) {
      const m = /^bytes=(\d*)-(\d*)$/.exec(range.trim());
      if (m) {
        const total = content.length;
        let start = m[1] ? Number(m[1]) : Math.max(0, total - Number(m[2] || 0));
        let end = m[2] && m[1] ? Number(m[2]) : total - 1;
        if (start >= total || start > end) {
          res.writeHead(416, { 'Content-Range': `bytes */${total}` });
          res.end();
          return;
        }
        end = Math.min(end, total - 1);
        const chunk = content.subarray(start, end + 1);
        res.writeHead(206, {
          'Content-Type': type,
          'Content-Range': `bytes ${start}-${end}/${total}`,
          'Content-Length': chunk.length,
          'Accept-Ranges': 'bytes',
          'Cache-Control': 'no-cache',
        });
        res.end(chunk);
        return;
      }
    }
    res.writeHead(200, { 'Content-Type': type, 'Content-Length': content.length, 'Cache-Control': 'no-cache', 'Accept-Ranges': 'bytes' });
    res.end(content);
  } catch { res.writeHead(404); res.end('Not found'); }
}).listen(port, '127.0.0.1', () => console.log(`Wedding Hills ready at http://127.0.0.1:${port}`));
