// Timeline. The whole film is drawn on twos: 24 fps, a new drawing every 2 frames.
'use strict';
const FILM = { fps: 24, frames: 872, hold: 2 };
const params = new URLSearchParams(location.search), cv = document.getElementById('c'), G = cv.getContext('2d');
function drawFrame(f, g = G) {
  _pass = 0; _ld = 0; f = Math.floor(f / FILM.hold) * FILM.hold; NOW.f = params.has('proof') ? -1 : f; g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.filter = 'none'; g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
  const list = params.has('proof') ? [PROOF] : SCENES; for (const s of list) if (f >= s.from && f <= s.to) { g.save(); s.draw(g, f); g.restore(); }
}
async function renderAll() { // used by render.mjs
  const a = params.get('frames'); let list = []; if (a) for (const p of a.split(',')) { const [x, y, st] = p.split('-').map(Number); if (y === undefined) list.push(x); else for (let i = x; i <= y; i += st || 2) list.push(i); } else for (let i = 0; i < FILM.frames; i += 2) list.push(i);
  for (const f of list) { try { drawFrame(f); } catch (e) { await fetch('/log', { method: 'POST', body: `f${f}: ${e.stack}` }); } const b = await new Promise(r => cv.toBlob(r, 'image/png')); await fetch('/frame/' + f, { method: 'POST', body: b }); }
  await fetch('/done', { method: 'POST' });
}
if (params.has('render')) renderAll(); else {
  const s = document.getElementById('s'), t = document.getElementById('t'), p = document.getElementById('p'), n = document.getElementById('n'); let on = false;
  if (params.has('proof')) { s.max = PROOF.to; }
  for (const k of params.has('proof') ? [PROOF] : SCENES) n.add(new Option(`${k.id} ${k.name} (${k.from}-${k.to})`, k.from));
  const show = () => { drawFrame(+s.value); t.textContent = `frame ${s.value}  ${(s.value / 24).toFixed(2)} s`; }; s.oninput = show; n.onchange = () => { s.value = n.value; show(); };
  p.onclick = () => { on = !on; p.textContent = on ? 'Pause' : 'Play'; if (on) (function go() { if (!on) return; s.value = +s.value >= +s.max ? 0 : +s.value + 2; show(); setTimeout(go, 83); })(); }; show();
}
