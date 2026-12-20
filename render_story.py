"""python render_story.py [--frames 0,10,100-120] [--out dir] [--jobs 4] : draws the story ad's frames with Playwright's Chromium"""
import sys, os, base64, threading, http.server, socketserver, functools, argparse
from concurrent.futures import ThreadPoolExecutor
from playwright.sync_api import sync_playwright
ap = argparse.ArgumentParser(); ap.add_argument('--frames'); ap.add_argument('--out', default='out/story'); ap.add_argument('--jobs', type=int, default=4); a = ap.parse_args()
here = os.path.dirname(os.path.abspath(__file__)); os.makedirs(a.out, exist_ok=True)
fr = []
if a.frames:
    for p in a.frames.split(','):
        if '-' in p: x, y = map(int, p.split('-')); fr += list(range(x, y + 1, 2))
        else: fr.append(int(p))
else: fr = list(range(0, 1440, 2))
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *x): pass
srv = socketserver.ThreadingTCPServer(('127.0.0.1', 0), functools.partial(Q, directory=here)); threading.Thread(target=srv.serve_forever, daemon=True).start(); url = f'http://127.0.0.1:{srv.server_address[1]}/story.html'
def work(chunk):
    with sync_playwright() as pw:
        b = pw.chromium.launch(args=['--no-sandbox']); pg = b.new_page(viewport={'width': 1920, 'height': 1080}); errs = []; pg.on('pageerror', lambda e: errs.append(str(e))); pg.goto(url)
        for f in chunk:
            try:
                d = pg.evaluate(f"(()=>{{drawFrame({f});return cv.toDataURL('image/png')}})()")
                open(os.path.join(a.out, f'f{f:04d}.png'), 'wb').write(base64.b64decode(d.split(',')[1]))
            except Exception as e: print('frame', f, 'failed:', str(e)[:300]); break
        if errs: print(errs[:2])
        b.close()
n = a.jobs; chunks = [fr[i::n] for i in range(n)]
with ThreadPoolExecutor(n) as ex: list(ex.map(work, chunks))
print(len(os.listdir(a.out)), 'drawings ->', a.out)
