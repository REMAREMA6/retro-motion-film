// 60 s story ad: "Someday". 1440 frames, 24 fps on twos. Needs ad.js (shared pieces).
'use strict';
const ST = { frames: 1440 };
const rr = (s, a, b) => a + (b - a) * rng(s)();
function bulb(g, x, y, s, lit, dim) { // paper light bulb. lit 0..1 glow
  g.save(); g.translate(x, y); g.scale(s, s);
  if (lit > 0) { g.fillStyle = radg(g, 0, 0, 330 * lit, [[0, 'rgba(255,230,160,.85)'], [1, 'rgba(255,200,90,0)']]); g.fillRect(-340, -340, 680, 680); }
  const b = [ellC(0, 0, 74, 74, 40)]; stroke(g, b, INK, 18); fill(g, b, dim ? '#a9a2b8' : OR[5]); halftone(g, b, dim ? '#8d86a0' : OR[4], 14, () => .5); stroke(g, b, INK, 10);
  fill(g, [rrectC(-34, 66, 68, 54, 10)], '#cfcfd8'); stroke(g, [rrectC(-34, 66, 68, 54, 10)], INK, 10);
  if (lit > 0) for (let i = 0; i < 7; i++) { const a = rad(-160 + i * 22); line(g, [[Math.cos(a) * 110, Math.sin(a) * 110], [Math.cos(a) * (110 + 40 * lit), Math.sin(a) * (110 + 40 * lit)]], INK, 12); }
  g.restore();
}
function web(g, x, y, s, flip) { g.save(); g.translate(x, y); g.scale(flip * s, s); g.strokeStyle = 'rgba(240,238,250,.8)'; g.lineWidth = 3; for (let i = 0; i < 5; i++) { const a = rad(i * 22); g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.cos(a) * 200, Math.sin(a) * 200); g.stroke(); } for (let k = 1; k < 5; k++) { g.beginPath(); for (let i = 0; i < 5; i++) { const a = rad(i * 22); (i ? g.lineTo : g.moveTo).call(g, Math.cos(a) * k * 45, Math.sin(a) * k * 45 + (i % 2) * 6); } g.stroke(); } g.restore(); }
function strike(g, x0, x1, y, f, f0) { const k = ilerp(f0, f0 + 6, f); if (k > 0) line(g, [[x0, y], [lerp(x0, x1, k), y - 12 * k]], INK, 22, 'round'); }
function flash(g, f, f0, col = WH) { if (f >= f0 && f < f0 + 4) { g.fillStyle = col; g.globalAlpha = f < f0 + 2 ? 1 : .5; g.fillRect(0, 0, W, H); g.globalAlpha = 1; } }
function dust(g, f, n, seed, col) { const r = rng(seed); for (let i = 0; i < n; i++) { const x = r() * W, sp = 2 + r() * 5, y = ((r() * H + f * sp) % (H + 40)) - 20, s = 3 + r() * 5; g.fillStyle = col; g.fillRect(x + Math.sin(f / 18 + i) * 14, y, s, s); } }

// 1: the idea (0-156), night paper
function s1(g, f) {
  bgPaper(g, f, PU[3], PU[4], PU[1], 800);
  fill(g, [ellC(1560, 250, 100, 100, 40)], WH); halftone(g, [ellC(1560, 250, 100, 100, 40)], '#cfcfee', 12, (x, y) => clamp((x - 1460) / 220, .1, .8));
  const tk = (f >> 4) & 1; ball(g, 960, 705 + (f > 100 ? 0 : tk * 3), 95, { look: f < 100 ? [0, .15] : [0, -.35], shadow: 790 });
  if (f < 100) word(g, 'TUESDAY 11:47 PM', 960, 220, 110, f, 14, { shadow: SH_P, col: HZ[4] }); else word(g, 'A BIG ONE.', 960, 210, 190, f, 118, { shadow: SH_P, col: OR[5], rot: -2 });
  const k = popAt(f, 110); if (k) bulb(g, 960, 440, k, 1, false); burst(g, 960, 440, (f - 110) / 2, [WH, OR[5]]);
}
// 2: tomorrow / next week / someday (156-312), orange paper
function s2(g, f) {
  const t = f - 156; bgPaper(g, f, OR[2], OR[3], OR[1], 800);
  const r = rng(8); for (let i = 0; i < 9; i++) { const x = r() * W, d = r() * 40, y = ((t - d) * (14 + r() * 8)) % 1300 - 150, a = r() * 80 - 40 + t * 3 * (i % 2 ? 1 : -1); if (t > d) { const M = place(0, 0, x, y, 1, 1, a), c = [tp(M, rectC(-60, -75, 120, 150))]; fill(g, c, WH); stroke(g, c, INK, 6); fill(g, [tp(M, rectC(-60, -75, 120, 34))], OR[2]); } }
  word(g, 'TOMORROW', 940, 230, 200, f, 168, { shadow: SH_O, col: WH, rot: -3 }); strike(g, 440, 1440, 240, f, 200);
  word(g, 'NEXT WEEK', 980, 480, 180, f, 206, { shadow: SH_O, col: WH, rot: 2 }); strike(g, 520, 1440, 485, f, 250);
  word(g, 'SOMEDAY', 940, 740, 210, f, 254, { shadow: SH_O, col: OR[5], rot: -2 });
  ball(g, 1730, 705, 85, { look: [-.2, f > 260 ? .3 : 0], shadow: 790 });
}
// 3: meanwhile (312-442), blue paper, others launch
function s3(g, f) {
  const t = f - 312; bgPaper(g, f, BL[3], BL[4], BL[2], 800);
  const L = [[260, 0, .5], [520, 10, .7], [760, 4, .55], [1200, 14, .8], [1480, 2, .6], [1720, 20, .75], [980, 36, .5]];
  L.forEach(([x, d, s], i) => { if (t > d) { const y = 1150 - (t - d) * (16 + s * 10); rocketPx(g, x, y, s * 1.1, f + i * 2, true); } });
  ball(g, 330, 705, 85, { look: [.15, -.5], shadow: 790 });
  word(g, 'MEANWHILE...', 960, 190, 170, f, 316, { shadow: SH_B, col: WH, rot: -2 });
  if (f >= 372) { burst(g, 960, 520, (f - 372) / 2, [WH, OR[5]]); word(g, 'EVERYONE ELSE', 1080, 460, 120, f, 380, { shadow: SH_B, col: WH, rot: 2 }); word(g, 'SHIPPED.', 1080, 640, 270, f, 386, { shadow: SH_B, col: OR[5], rot: -3 }); }
  swipe(g, f, 436, '#4c4660');
}
// 3b: months later (442-528), dusty
function s3b(g, f) {
  const t = f - 442; bgPaper(g, f, '#59526f', '#6a6385', '#3b3550', 800);
  ball(g, 960, 718, 72, { look: [0, .5], shadow: 790 }); bulb(g, 960, 440, .8, 0, true); web(g, 120, 40, 1.3, 1); web(g, 1800, 40, 1.3, -1); dust(g, f, 40, 3, 'rgba(235,230,250,.7)');
  const M = ['MARCH', 'MAY', 'JULY', 'SEPT', 'NOV', 'JAN', 'APRIL'][(t >> 2) % 7]; if (t < 66) word(g, M, 330, 200, 90, f, 442, { shadow: SH_P, col: HZ[4], keys: [1] });
  word(g, 'MONTHS LATER.', 1180, 250, 135, f, 450, { shadow: SH_P, col: HZ[4], rot: 2 });
  g.globalCompositeOperation = 'saturation'; g.fillStyle = 'rgba(128,128,128,.7)'; g.fillRect(0, 0, W, H); g.globalCompositeOperation = 'source-over';
}
// 4: tired of someday (528-684)
function s4(g, f) {
  const t = f - 528; bgPaper(g, f, OR[2], OR[3], OR[1], 800);
  const up = kf([[0, 718], [30, 718], [34, 560], [38, 705], [96, 705]], t); ball(g, 960, up, 95, { look: [0, -.1], shadow: 790, sq: t === 38 ? 1 : 0 });
  word(g, 'TIRED OF', 960, 200, 150, f, 556, { shadow: SH_O, col: WH, rot: -2 }); word(g, 'SOMEDAY', 960, 380, 230, f, 566, { shadow: SH_O, col: WH, rot: 1 }); strike(g, 380, 1540, 385, f, 592);
  const lit = t > 60 ? ilerp(60, 72, t) : 0; if (t > 40) bulb(g, 960, 560 - lit * 0, .55 * clamp((t - 40) / 6, 0, 1), lit, t < 60);
  if (f >= 631) { const sh = f < 637 ? [-10, 8, -6][(f - 631) >> 1] : 0; g.save(); g.translate(sh, 0); fill(g, [rectC(0, 0, W, H)], OR[2]); halftone(g, null, OR[3], 27, (x, y) => clamp(.25 + .5 * Math.hypot((x - 960) / 960, (y - 520) / 620) ** 1.4, .1, .7)); word(g, 'TODAY.', 960, 540, 420, f, 631, { shadow: SH_O, col: WH, rot: -4 }); burst(g, 960, 540, (f - 631) / 2, [WH, OR[5]]); ball(g, 330, 705, 80, { look: [.2, 0], shadow: 790 }); g.restore(); }
  flash(g, f, 528);
}
// 5: build (684-924), blue paper
function s5(g, f) {
  const t = f - 684; bgPaper(g, f, BL[3], BL[4], BL[2], 800);
  const wy = kf([[0, 900], [20, 900], [28, -40], [32, 0]], t), X = 800, Y = 150 + wy, win = [rrectC(X, Y, 1000, 620, 18)];
  withShadow(g, SH_B, q => { extrude(q, win, [70, 50], INK, { steps: 18, lw: 12 }); stroke(q, win, INK, 16); fill(q, win, WH); fill(q, [rectC(X, Y, 1000, 70)], '#e8e8f2'); line(q, [[X, Y + 70], [X + 1000, Y + 70]], INK, 8); [OR[2], BL[4], GR[5]].forEach((c, i) => { fill(q, [ellC(X + 44 + i * 46, Y + 35, 14, 14, 20)], c); stroke(q, [ellC(X + 44 + i * 46, Y + 35, 14, 14, 20)], INK, 5); }); });
  if (wy < 20) { const blk = (t0, fn) => { const k = popAt(t, t0); if (k) fn(k); };
    blk(60, k => fill(g, [rrectC(X + 40, Y + 100, 420 * k, 46, 10)], INK)); blk(64, k => { const c = [rrectC(X + 40, Y + 170, 920, 230, 14)]; fill(g, c, OR[3]); halftone(g, c, WH, 16, (x, y) => clamp((x - X) / 900 * .8, .05, .8)); stroke(g, c, INK, 9); const s = [ellC(X + 790, Y + 285, 60 * k, 60 * k, 30)]; fill(g, s, OR[5]); stroke(g, s, INK, 9); });
    [[104, GR[5]], [110, OR[3]], [116, BL[5]]].forEach(([t0, col], i) => blk(t0, k => { const c = [rrectC(X + 40 + i * 310, Y + 410, 290, 110 * k, 12)]; fill(g, c, col); stroke(g, c, INK, 9); }));
    for (let i = 0; i < 3; i++) blk(122 + i * 6, k => fill(g, [rrectC(X + 60, Y + 118 + i * 0, 0, 0, 1)], INK));
    const on = t >= 180; blk(140, k => { const c = [rrectC(X + 660, Y + 546, 300, 62 * k, 31)]; fill(g, c, on ? GR[6] : OR[2]); stroke(g, c, INK, 9); }); if (on && t < 188) burst(g, X + 810, Y + 577, (t - 180) / 2, [WH, OR[5]]); }
  const hx = kf([[0, 1750], [150, 1750], [172, X + 800]], t), hy = kf([[0, 1000], [150, 1000], [172, Y + 600]], t); if (t >= 140) hand(g, hx, hy - (t >= 180 && t < 184 ? 8 : 0), 8, 20, { shadow: SH_B });
  ball(g, 400, 705, 95, { look: [.25, -.1], shadow: 790, sq: t === 180 ? 1 : 0 });
  word(g, 'LAUNCHLY', 400, 210, 120, f, 690, { shadow: SH_B, col: WH, rot: -3 });
  [['1  LAYOUT', 56], ['2  WORDS', 104], ['3  ONE CLICK', 150]].forEach(([s, t0], i) => word(g, s, 400, 380 + i * 110, 78, t, t0, { shadow: SH_B, col: i === 2 ? OR[5] : WH, rot: -3 }));
  swipe(g, f, 910, PU[4]);
}
// 6: launch (924-1200), pixel
function s6(g, f) {
  const t = f - 924, up = t >= 22, ry = up ? 760 - Math.pow(t - 22, 1.75) * 3.2 : 760 + (t < 22 ? [0, 3, -3, 2][t >> 1 & 3] : 0), dawn = ilerp(70, 100, t), shake = t >= 22 && t < 46 ? [-6, 6, -4, 4][t >> 1 & 3] : 0;
  g.save(); g.translate(shake, 0);
  pixels(g, PAL, q => {
    skyPx(q, f, dawn); if (dawn > 0) { const sy = lerp(980, 700, eo(ilerp(76, 118, t))); q.fillStyle = radg(q, 1560, sy, 220, [[0, OR[5]], [.5, OR[4]], [1, OR[2]]]); q.beginPath(); q.arc(1560, sy, 210, 0, 7); q.fill(); }
    hillsPx(q, dawn); rocketPx(q, 960, ry, 1.15, f, up);
    if (t >= 22 && t < 56) { const r = rng(4); for (let i = 0; i < 14; i++) { const d = (t - 22) * (4 + r() * 6), s = 14 + r() * 26 - (t - 22) * .4; if (s > 2) { q.fillStyle = [PU[7], HZ[4], OR[4]][i % 3]; q.fillRect(960 + (i & 1 ? 1 : -1) * (60 + d), 880 - r() * 60 - d * .15, s, s); } } }
    ball(q, 330, 790, 95, { look: [0, -.4 + (t > 60 ? .3 : 0)], shadow: 880 });
    [['3', 2], ['2', 8], ['1', 14]].forEach(([c, t0]) => { if (t >= t0 && t < t0 + 6) word(q, c, 1500, 400, 420, t, t0, { shadow: SH_P, col: OR[5] }); });
    if (t < 140) word(q, 'LIVE.', 1250, 330, 400, t, 74, { shadow: SH_P, col: WH, rot: -3 });
    const n1 = Math.round(100 * eo(ilerp(144, 186, t))), n2 = Math.round(10 * eo(ilerp(218, 250, t))) + 'K';
    if (t >= 144 && t < 214) { word(q, String(n1), 960, 400, 380, t, 144, { shadow: SH_P, col: WH, keys: [1], rot: -2 }); word(q, 'PEOPLE BY DINNER', 960, 640, 120, t, 150, { shadow: SH_P, col: OR[5], rot: -2 }); }
    if (t >= 218) { word(q, n2, 960, 400, 420, t, 218, { shadow: SH_P, col: WH, keys: [1], rot: -2 }); word(q, 'BY FRIDAY', 960, 650, 140, t, 224, { shadow: SH_P, col: OR[5], rot: -2 }); }
    if (t >= 256) { const r = rng(30 + (t >> 1)); for (let i = 0; i < 40; i++) { q.fillStyle = [WH, OR[5], HZ[4], GR[6]][i % 4]; const s = 8 + (r() * 3 | 0) * 4; q.fillRect(r() * W, ((r() * H) + t * 9 * (1 + i % 3)) % H, s, s); } }
  }); g.restore();
}
// 7: someday was just a day (1200-1440), then logo
function s7(g, f) {
  const t = f - 1200;
  if (t < 98) { pixels(g, PAL, q => { skyPx(q, f, 1); q.fillStyle = radg(q, 960, 640, 260, [[0, OR[5]], [.6, OR[4]], [1, OR[2]]]); q.beginPath(); q.arc(960, 640, 230, 0, 7); q.fill(); hillsPx(q, 1); ball(q, 700, 790, 95, { look: [.3, -.2], shadow: 880 }); bulb(q, 1120, 610 + Math.sin(t / 10) * 8, 1.05, 1, false);
    word(q, 'SOMEDAY WAS', 960, 190, 170, t, 14, { shadow: SH_P, col: WH, rot: -2 }); word(q, 'JUST A DAY.', 960, 400, 270, t, 38, { shadow: SH_P, col: OR[5], rot: 1 }); }); swipe(g, f, 1288, PU[2]); return; }
  const u = t - 98; g.fillStyle = PU[1]; g.fillRect(0, 0, W, H); halftone(g, null, PU[3], 27, (x, y) => clamp(.75 - Math.hypot((x - 960) / 960, (y - 520) / 540) * .7, .05, .7));
  pixels(g, PAL, q => { const y = kf([[0, -160], [10, 360], [12, 360], [18, 270], [24, 360], [200, 360]], u); ball(q, 960, y, 130, { look: [0, .2], sq: [10, 12, 24].includes(u) ? 1 : 0, shadow: 500 });
    word(q, 'LAUNCHLY', 960, 640, 250, u, 12, { shadow: SH_P, col: WH, track: .06 }); const n = Math.max(0, Math.min(14, u - 26)); if (n) word(q, 'SHIP IT TODAY.', 960, 850, 96, u, 26, { shadow: SH_P, col: OR[5], keys: [1], full: 'SHIP IT TODAY.' }); }); // typed below
  if (u >= 36) { const r = rng(21 + (u >> 2)); for (let i = 0; i < 16; i++) { g.fillStyle = [WH, OR[5], HZ[4]][i % 3]; const s = 6 + (r() * 3 | 0) * 4; g.fillRect(r() * W, r() * H, s, s); } }
  if (f >= 1424) { g.fillStyle = '#000'; g.globalAlpha = (f - 1424) / 16; g.fillRect(0, 0, W, H); g.globalAlpha = 1; }
}
const STORY = { id: 'STORY', name: 'Someday', from: 0, to: ST.frames - 1, draw(g, f) {
  if (f < 156) s1(g, f); else if (f < 312) s2(g, f); else if (f < 442) s3(g, f); else if (f < 528) s3b(g, f); else if (f < 684) s4(g, f); else if (f < 924) s5(g, f); else if (f < 1200) s6(g, f); else s7(g, f);
  grain(g, f, { n: 60 });
} };
