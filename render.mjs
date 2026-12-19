// node render.mjs [--frames 0,10,100-120] [--out dir] [--proof] : draws frames with installed Chrome, no packages needed
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import os from 'node:os'; import { spawn } from 'node:child_process'; import { fileURLToPath } from 'node:url';
const here = path.dirname(fileURLToPath(import.meta.url)), arg = k => { const i = process.argv.indexOf('--' + k); return i < 0 ? null : process.argv[i + 1]; };
const out = path.resolve(arg('out') || path.join(here, 'out', 'frames')); fs.mkdirSync(out, { recursive: true });
const jobs = +(arg('jobs') || 1), proof = process.argv.includes('--proof'), chrome = [process.env.CHROME, 'C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', '/usr/bin/google-chrome', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'].find(p => p && fs.existsSync(p));
let list = []; const a = arg('frames'); if (a) for (const p of a.split(',')) { const [x, y, s] = p.split('-').map(Number); if (y === undefined) list.push(x); else for (let i = x; i <= y; i += s || 2) list.push(i); } else for (let i = 0; i < (proof ? 168 : 872); i += 2) list.push(i);
let done = 0, got = 0; const kids = [], tmp = [];
const srv = http.createServer((q, r) => {
  const u = decodeURIComponent(q.url.split('?')[0]);
  if (q.method === 'POST') { const b = []; q.on('data', d => b.push(d)).on('end', () => { const B = Buffer.concat(b); if (u.startsWith('/frame/')) { fs.writeFileSync(path.join(out, 'f' + u.slice(7).replace(/\D/g, '').padStart(4, '0') + '.png'), B); got++; } else if (u === '/log') console.log(B.toString().slice(0, 600)); else if (u === '/done' && ++done === n) finish(); r.end('ok'); }); return; }
  const f = path.join(here, u === '/' ? 'index.html' : u); if (!f.startsWith(here) || !fs.existsSync(f)) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', { '.html': 'text/html', '.js': 'text/javascript' }[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r);
}); let n = Math.min(jobs, list.length);
function finish() { console.log(`${got} drawings -> ${out}`); kids.forEach(k => k.kill()); srv.close(); setTimeout(() => { tmp.forEach(d => { try { fs.rmSync(d, { recursive: true, force: true }); } catch {} }); process.exit(0); }, 800); }
srv.listen(0, '127.0.0.1', () => { for (let i = 0; i < n; i++) { const d = fs.mkdtempSync(path.join(os.tmpdir(), 'rb-')); tmp.push(d); const part = list.filter((_, k) => k % n === i).join(','); kids.push(spawn(chrome, ['--headless=new', '--disable-gpu-vsync', '--no-first-run', '--user-data-dir=' + d, `http://127.0.0.1:${srv.address().port}/?render&frames=${part}${proof ? '&proof' : ''}`], { stdio: 'ignore' })); } });
