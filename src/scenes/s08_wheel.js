// Scene 8: the street rolls up into a turning wheel of shop fronts; a bar of light writes REPEATABLE SCRIPTS. Everything but the ball is an LED panel.
'use strict';
// per drawing: centre x, y, radius of the green roofs, inner radius, degrees per three shops, angle of the mail shop, depth scale, spin blur in degrees
const WHEEL8 = [[364, 1300, 2008, 1260, 800, 44, 30, 1.5, 3], [366, 1300, 1890, 1260, 800, 44, 46, 1.5, 4], [368, 1300, 1790, 1260, 800, 44, 62, 1.5, 6], [370, 1184, 1690, 1260, 800, 44, 52, 1.5, 9], [372, 1088, 1650, 1260, 790, 44, 36, 1.5, 8], [374, 990, 1640, 1250, 785, 44, 23, 1.5, 4], [376, 957, 1632, 1237, 776, 44.7, 10.3, 1.5, 1.5], [378, 958, 1596, 1200, 736, 46, 0, 1.45, 0], [380, 958, 1541, 1107, 671, 50, -8.3, 1.42, 0], [382, 958.6, 1455, 960, 542, 56.5, -16, 1.36, 0], [384, 959.5, 1360, 752, 374, 67, -25, 1.25, 0], [386, 959.6, 1316, 618, 262, 83, 43, 1.08, 0], [388, 960, 1312, 569, 230, 89, 40, 1, 0], [390, 960, 1312.5, 551, 220, 90, 33.8, 1, 0], [392, 960, 1312, 541.6, 215, 90, 26.8, 1, 0], [418, 960, 1312, 541.6, 215, 90, 25.2, 1, 0], [420, 960, 1312, 541.6, 215, 90, 15, 1, 0], [422, 960, 1316, 549, 215, 90, 0, 1, 4], [424, 960, 1322, 560, 220, 90, -25, 1, 9], [426, 958, 1370, 616, 240, 90, 31, 1.05, 20], [428, 960, 1489, 737, 300, 90, -25, 1.1, 34], [430, 960, 1945, 1185, 600, 90, 10, 1.5, 34]];
function wheelAt(f) { const w = WHEEL8.find(k => k[0] === f); if (w) return w.slice(1); const a = [960, 1312, 541.6, 215, 90, 26.8 - 3.5 * (f - 392), 1, 0]; return a; }
function drawWheel(g, w, turn) {
  const [cx, cy, R, Ri, P, m, k] = w, pt = (t, r) => { const a = rad(m + turn + t * P); return [cx + Math.sin(a) * (R + r * k), cy - Math.cos(a) * (R + r * k)]; };
  const arc = (t0, t1, r0, r1) => { const o = [], n = 14; for (let i = 0; i <= n; i++) o.push(pt(lerp(t0, t1, i / n), r1)); for (let i = n; i >= 0; i--) o.push(pt(lerp(t0, t1, i / n), r0)); return o; }, A = (t0, t1, r0, r1, c) => fill(g, [arc(t0, t1, r0, r1)], c), n = Math.ceil(180 / P);
  // body, hub
  fill(g, [ellC(cx, cy, R - 60 * k, R - 60 * k, 120)], '#141a66'); for (let j = 0; j < 6; j++) { const r = R - (120 + j * 34) * k; if (r < Ri) break; stroke(g, [ellC(cx, cy, r, r, 120)], '#0a0d3a', 9 * k); }
  for (let i = 0; i < 180; i++) { const a = i * 2 * Math.PI / 180 + rad(turn + m); line(g, [[cx + Math.sin(a) * Ri, cy - Math.cos(a) * Ri], [cx + Math.sin(a) * (R - 190 * k), cy - Math.cos(a) * (R - 190 * k)]], '#0a0d3a', 6); }
  fill(g, [ellC(cx, cy, Ri, Ri, 100)], '#04050d'); stroke(g, [ellC(cx, cy, Ri, Ri, 100)], '#3f8ae8', 9); for (let i = 0; i < 40; i++) { const r = Ri - 98, a = i / 40 * 6.283, b = a + .1; if (r > 60) line(g, [[cx + Math.sin(a) * r, cy - Math.cos(a) * r], [cx + Math.sin(b) * r, cy - Math.cos(b) * r]], '#2a62c8', 6); }
  for (let s = -n; s <= n; s++) {
    if (Math.abs(m + turn + s * P) > 130) continue; const B = (t0, t1, r0, r1, c) => A(s + t0, s + t1, r0, r1, c);
    // clock shop
    B(-.527, -.18, -115, 24, '#1c1450'); B(-.527, -.18, -112, -78, '#05040c'); for (let j = 0; j < 6; j++) B(-.5 + j * .052, -.5 + j * .052 + .04, -152, -118, OR[2]); B(-.5, -.19, -152, -126, OR[1]); for (let j = 0; j < 6; j++) B(-.5 + j * .052, -.5 + j * .052 + .036, -150, -118, '#f0640c');
    B(-.46, -.44, -66, -22, BL[4]); const [x, y] = pt(s - .344, -39); fill(g, [ellC(x, y, 41 * k, 41 * k, 28)], OR[2]); fill(g, [ellC(x, y, 33 * k, 33 * k, 28)], '#fdf2e8'); line(g, [[x, y - 22 * k], [x, y], [x - 8 * k, y + 14 * k]], '#8a6a70', 6);
    B(-.48, -.36, -236, -170, '#1d2f9c'); B(-.44, -.415, -236, -176, BL[4]); B(-.28, -.215, -205, -165, '#6fc4ee'); B(-.28, -.215, -240, -205, OR[3]);
    // files shop
    B(.18, .473, -180, 4, '#0a3a3c'); B(.18, .473, -8, 5, GR[6]); B(.18, .473, -112, -72, '#05080c'); B(.2, .46, -158, -120, '#0d6b5f'); for (let j = 0; j < 6; j++) B(.2 + j * .045, .2 + j * .045 + .028, -156, -120, GR[5]);
    for (let j = 0; j < 6; j++) B(.24 + (j % 3) * .07, .262 + (j % 3) * .07, -36 - (j / 3 | 0) * 22, -26 - (j / 3 | 0) * 22, [PU[5], BL[3], OR[3], BL[3], OR[3], PU[5]][j]); B(.25, .37, -240, -172, '#16308f'); B(.415, .455, -205, -165, '#9fb4f2'); B(.415, .455, -240, -205, PU[4]);
    // mail shop
    B(-.18, .18, -118, 53, '#1a2c9c'); B(-.18, .18, 42, 53, '#2f62e4'); [[-.12, BL[4]], [-.01, OR[3]], [.1, BL[4]]].forEach(([t, c]) => { B(t - .05, t + .05, -14, 30, '#1430b4'); fill(g, [[pt(s + t - .04, -8), pt(s + t - .015, -8), pt(s + t + .035, 24), pt(s + t + .01, 24)]], c); });
    B(-.17, .17, -150, -122, '#2436cc'); for (let j = 0; j < 7; j++) B(-.17 + j * .05, -.17 + j * .05 + .012, -150, -122, '#0d1458'); B(-.14, -.06, -206, -166, '#5fb8f0'); B(-.14, -.06, -220, -206, '#d8d5f6'); B(.02, .14, -226, -172, '#8f92b8'); for (let j = 0; j < 8; j++) B(.028 + (j % 4) * .028, .045 + (j % 4) * .028, -192 - (j / 4 | 0) * 18, -180 - (j / 4 | 0) * 18, j % 3 ? '#f4f4fa' : OR[3]);
    // curved sign
    const L = word(CONTENT.signB, SCR7, 5).map(l => l.cs.map(c => c.map(([X, Y]) => pt(s + (X - 926) / 1044 * .52, -86 - (Y - 150) * .42))));
    for (const c of L) stroke(g, c, '#10143c', 14); for (const c of L) fill(g, c, '#f4f4f8');
  }
}
function wheelWorld(g, f) {
  const w = wheelAt(f), b = w[7]; let c = mk(W, H), q = c.getContext('2d');
  if (!b) drawWheel(q, w, 0); else for (let i = 0; i < 12; i++) { const t = mk(W, H); drawWheel(t.getContext('2d'), w, b * (i / 11 - .5)); q.globalAlpha = 1 / (i + 1); q.drawImage(t, 0, 0); }
  const beam = { 370: [1444, 408, 1264, 968, 1], 372: [1448, 408, 1250, 960, 1], 374: [1450, 410, 1220, 1050, 1], 376: [1460, 410, 1180, 1090, 1], 378: [1464, 420, 1184, 1090, .9], 380: [1428, 460, 1176, 1090, .7], 382: [1378, 500, 1130, 1090, .5], 384: [1284, 590, 1088, 1090, .2] }[f];
  led(g, u => u.drawImage(c, 0, 0), { bg: null, solid: true, glow: .55 });
  if (beam) { led(g, u => { u.globalAlpha = beam[4]; const k = { 370: 2, 372: 7, 374: 2.2, 376: 1 }[f] || .5; if (f === 372) u.globalAlpha = .6; u.filter = `blur(${k * 1.4}px)`; line(u, [[beam[0], beam[1]], [beam[2], beam[3]]], '#3fa4e8', 84, 'round'); u.filter = `blur(${k}px)`; line(u, [[beam[0], beam[1]], [beam[2], beam[3]]], '#d4ecf6', 36, 'round'); }, { bg: null, glow: .7 }); }
}
const SHIFT8 = [[384, 0, -40, 0], [386, 0, -8, 0], [388, 0, -8, 0], [390, 0, -5, 0], [392, 0, 0, 0], [418, 0, 0, 0], [420, -14, 0, .02], [422, -34, 0, .05], [424, -86, 0, .12], [426, -221, 0, .22], [428, -586, 0, .38], [430, -1620, 0, .5]];
const WAVE8 = [[394, -1.5], [396, -.5], [398, .2], [400, .45], [402, 1.1], [404, 2.2], [406, 3.6], [408, 5.2], [410, 6.1], [412, 6.6], [414, 9]]; // which big letter the highlight is on
function title8(q, f) {
  const [dx, dy, sk] = kf(SHIFT8, f), p = f < 396 || f > 412 ? -9 : k1(WAVE8, f), second = { 414: 3.7, 416: 5.6 }[f], mv = cs => cs.map(c => c.map(([x, y]) => [x + dx + (440 - y) * sk, y + dy]));
  const sw = (l, n, big) => { const u = big ? l.i : l.i * 6 / 9, a = Math.max(0, 1 - Math.abs(u - p) / (big ? 1.1 : 1.3)), b = second === undefined ? 0 : Math.max(0, 1 - Math.abs(u - second) / 1.2) * .8, [cx, cy] = slotC((big ? SLOTS.signB : SLOTS.titleB)[l.i]), s = 1 + .16 * a; return { cs: mv(l.cs.map(c => c.map(([x, y]) => [cx + (x - cx) * s, cy + (y - cy) * s]))), t: Math.max(a, b), a }; };
  const B = word(CONTENT.signB, SLOTS.signB, 12).map(l => sw(l, 7, 1)).sort((a, b) => a.a - b.a), S = word(CONTENT.titleB, SLOTS.titleB, 6).map(l => sw(l, 10, 0)).sort((a, b) => a.a - b.a);
  q.save(); q.filter = 'blur(5px)'; for (const l of B) stroke(q, l.cs, '#1d1a86', 46); q.filter = 'none'; q.restore();
  for (const l of S) extrude(q, l.cs, [0, 12], '#0c5a52', { steps: 4, lw: 6 }); for (const l of S) fill(q, l.cs, mix('#22d6b2', '#b8f2e4', l.t));
  for (const l of B) extrude(q, l.cs, [6, 32], '#2f8ae4', { steps: 8 }); for (const l of B) { stroke(q, l.cs, mix('#b9d8f6', '#54bcf4', l.t), 4); fill(q, l.cs, mix('#f4f5f8', '#62c2ee', l.t)); }
}
const SABER8 = { 380: [-40, 560, 40], 382: [318, 560, 392], 384: [712, 555, 772], 386: [1084, 560, 1160], 388: [1424, 565, 1494], 390: [1684, 565, 1756] }; // bottom x, bottom y, x at the top edge
function speed8(u, f) { // streaks: rows pulled out of the title, then loose lines over the whole frame
  const r = rng(f), [dx] = kf(SHIFT8, f), n = { 422: 1, 424: 2, 426: 3, 428: 3, 430: 2 }[f] || 0;
  if (n && f < 430) for (let y = 72; y < 470; y += 16) { const small = y < 210, x1 = (small ? 700 : 620) + dx + r() * 60, L = (90 + r() * 260) * n; fill(u, [rectC(x1 - L, y, L, 8)], small ? '#12705f' : y % 48 ? '#3a5f86' : '#4f86ac'); }
  for (let i = 0; i < n * 16; i++) { const c = ['#8f93a8', '#2f7fc4', '#1f6a5c', '#5a7fa8'][r() * 4 | 0], w = 40 + r() * 190, x = r() * 2000 - 60, y = Math.round(r() * 134) * 8; if (y < 480 && x < 1500 && x + w > 400 && f < 428) continue; fill(u, [rectC(x, y, w, r() < .25 ? 16 : 8)], c); }
}
SCENES.push({
  id: 'S8', name: 'Wheel of scripts', from: 372, to: 431, draw(g, f) {
    g.fillStyle = '#03040b'; g.fillRect(0, 0, W, H); wheelWorld(g, f); const sb = SABER8[f], b = T.ball[f];
    if (f >= 384) led(g, u => { if (f >= 422) speed8(u, f); u.save(); if (sb) { u.beginPath(); u.moveTo(-10, -10); u.lineTo(sb[2], -10); u.lineTo(sb[0], sb[1]); u.lineTo(sb[0], H); u.lineTo(-10, H); u.clip(); } title8(u, f); u.restore(); }, { bg: null, solid: true, glow: .6 });
    if (sb) led(g, u => { u.filter = 'blur(6px)'; line(u, [[sb[2], -60], [sb[0], sb[1]]], '#2a6ea0', 130, 'round'); u.filter = 'blur(2px)'; line(u, [[sb[2], -60], [sb[0], sb[1]]], '#5cb4e4', 66, 'round'); u.filter = 'none'; line(u, [[sb[2], -60], [sb[0], sb[1] - 8]], '#f6fafc', 40, 'round'); }, { bg: null, glow: .7 });
    if (b && f >= 380) { const r = rng(f * 3); led(g, u => { for (let i = 0; i < 9; i++) { const d = 30 + r() * (f > 420 ? 230 : 110), s = r() < .4 ? 16 : 8; fill(u, [rectC(Math.round((b[0] - b[2] * .7 - d) / 8) * 8, Math.round((b[1] + b[2] * .35 + r() * b[2] * .6) / 8) * 8, s, s)], [GR[5], WH, BL[4]][r() * 3 | 0]); } }, { bg: null, glow: .4 }); }
    if (b) heroBall(g, b, T.eyes[f], { rim: f < 418 ? '#43206c' : '#1f3040' });
  }
});
