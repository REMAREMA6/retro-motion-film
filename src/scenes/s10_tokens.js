// Scenes 10 and 11: a coin lands on a meadow, ten coins line up, night falls, the ball knocks three out; "30% FEWER TOKENS ON COMPLEX TASKS".
'use strict';
const PAL10 = ['#03040b', '#0a0820', PU[0], PU[1], PU[2], PU[3], PU[4], PU[5], PU[6], PU[7], '#1c1665', '#2c2a9c', BL[3], BL[4], HZ[0], HZ[1], HZ[2], HZ[3], HZ[4], '#a33a02', ...OR, GR[0], GR[1], GR[2], GR[3], GR[4], GR[5], GR[6], WH];
const SHAKE10 = { 528: [0, 8], 532: [0, 8], 536: [8, -20], 538: [-8, 12], 540: [4, -4], 554: [0, 8], 556: [0, -4] };
const WORLD10 = [[510, .84, 574], [512, .897, 568], [514, .95, 564], [516, .976, 563], [518, .989, 561], [520, .995, 560], [522, 1, 560]]; // meadow: scale about x 1350, horizon y
const CLOUD_A = [[46, 215], [60, 195], [85, 188], [105, 170], [145, 170], [165, 150], [195, 138], [215, 125], [270, 120], [300, 106], [345, 105], [375, 125], [388, 155], [405, 172], [435, 180], [460, 205], [462, 225], [440, 238], [405, 228], [380, 238], [330, 232], [295, 245], [260, 240], [235, 252], [195, 252], [175, 240], [130, 244], [95, 232], [60, 240]];
const CLOUD_B = [[1056, 170], [1070, 152], [1095, 140], [1112, 105], [1145, 84], [1180, 84], [1205, 105], [1235, 104], [1258, 80], [1295, 82], [1318, 112], [1345, 132], [1375, 155], [1385, 172], [1375, 188], [1330, 180], [1300, 190], [1270, 185], [1240, 196], [1195, 196], [1160, 178], [1120, 188], [1075, 186]];
function meadowDay(q, f) {
  const [s, hy] = kf(WORLD10, Math.min(f, 522)), X = x => 1350 + (x - 1350) * s, Y = y => hy + (y - 560) * s;
  const st = [[-900, '#381a7e'], [40, '#381a7e'], [112, PU[4]], [194, PU[4]], [200, HZ[1]], [250, HZ[1]], [253, '#a33a02'], [330, '#b23d05'], [372, OR[1]], [400, OR[2]], [462, OR[2]], [486, OR[3]], [520, OR[3]], [540, OR[4]], [560, OR[4]]];
  for (let x = 0; x < W; x += 8) { const u = (x - X(331)) / 400, b = 95 * Math.exp(-u * u); const g = q.createLinearGradient(0, Y(-900), 0, Y(560)); for (const [y, c] of st) g.addColorStop(clamp((y + 900 - (y > 260 && y < 560 ? b : 0)) / 1460), c); q.fillStyle = g; q.fillRect(x, 0, 8.5, hy); }
  fill(q, [ellC(X(331), Y(515), 111 * s, 111 * s, 40)], '#fff0dc'); for (const c of [CLOUD_A, CLOUD_B]) { const p = c.map(([x, y]) => [X(x), Y(y)]); fill(q, [p.map(([x, y]) => [x + 10, y + 9])], HZ[2]); fill(q, [p], lin(q, 0, Y(80), 0, Y(280), [[0, '#fdb56e'], [1, '#fea55c']])); }
  q.fillStyle = lin(q, 0, hy, 0, H, [[0, GR[3]], [.25, GR[3]], [.62, GR[2]], [.85, GR[2]], [1, GR[1]]]); q.fillRect(0, hy, W, H); q.fillStyle = radg(q, X(331), hy - 20, 330, [[0, GR[5]], [.35, 'rgba(13,145,124,.8)'], [1, 'rgba(13,107,95,0)']]); q.fillRect(0, hy, 800, 160); fill(q, [rectC(0, hy, W, 6)], GR[4]); tufts10(q, hy);
}
function tufts10(q, hy) { const r = rng(21); for (let i = 0; i < 90; i++) { const x = r() * W, y = hy + 14 + r() * (H - hy), c = r() < .2 ? GR[5] : GR[4]; fill(q, [rectC(x, y, 4, 8), rectC(x + 8, y + 4, 4, 8)], c); } }
function meadowNight(q, f) {
  q.fillStyle = lin(q, 0, 0, 0, 560, [[0, '#03040b'], [.3, '#0a0820'], [.5, PU[0]], [.68, '#1c1665'], [.8, '#241a72'], [.95, '#381a7e'], [1, '#381a7e']]); q.fillRect(-900, -900, 3800, 1461);
  const halo = radg(q, 1595, 180, 330, [[0, HZ[1]], [.5, HZ[1]], [.6, HZ[0]], [.86, HZ[0]], [1, 'rgba(54,45,94,0)']]); q.fillStyle = halo; q.fillRect(1200, -200, 800, 616); q.fillStyle = radg(q, 1595, 180, 560, [[0, 'rgba(28,22,101,0)'], [.5, 'rgba(44,42,156,.5)'], [1, 'rgba(44,42,156,0)']]); q.fillRect(1100, 416, 800, 144);
  fill(q, [ellC(1595, 177, 92, 92, 44)], '#fff0da'); for (const [x, y, r] of [[1562, 150, 18], [1620, 195, 24], [1580, 214, 10]]) fill(q, [ellC(x, y, r, r, 20)], PU[7]);
  const dawn = k1([[612, 0], [618, .35], [626, .8], [632, 1.15]], f); if (dawn > 0) { q.fillStyle = lin(q, 0, 560 - 260 * dawn, 0, 560, [[0, 'rgba(123,112,173,0)'], [.5, 'rgba(123,112,173,.8)'], [.85, f > 628 ? '#e6dcf2' : PU[6]], [1, f > 628 ? OR[4] : PU[6]]]); q.fillRect(-900, 560 - 260 * dawn, 3800, 260 * dawn); }
  q.fillStyle = lin(q, 0, 560, 0, H, [[0, '#0e5450'], [.2, GR[2]], [.62, GR[2]], [1, GR[1]]]); q.fillRect(-900, 560, 3800, 1400); for (const [x, w, a] of [[1560, 430, .95], [60, 300, .5]]) { q.fillStyle = radg(q, x, 560, w, [[0, `rgba(15,122,106,${a})`], [.5, `rgba(13,107,95,${a})`], [1, 'rgba(12,72,72,0)']]); q.fillRect(x - w, 560, 2 * w, w); }
  q.fillStyle = radg(q, 1590, 566, 170, [[0, GR[4]], [.6, 'rgba(13,145,124,.6)'], [1, 'rgba(13,145,124,0)']]); q.fillRect(1400, 560, 400, 150);
  const mist = (x, y, w, h, a, c = '#7b70ad') => { if (a <= 0) return; q.globalAlpha = Math.min(1, a); const M = place(0, 0, x, y, w, h, 0); if (c === '#7b70ad') fill(q, [tp(M, ellC(0, 0, 1.22, 1.5, 30))], GR[3]); fill(q, [tp(M, ellC(0, 0, 1, 1, 30))], c); q.globalAlpha = 1; };
  if (f < 562) mist(lerp(290, -60, clamp((f - 534) / 26)) - 60, 595, 330, 26, 1); if (f >= 546) { const g = clamp((f - 546) / 12); mist(k1([[546, 1060], [556, 950], [586, 800], [608, 660], [616, 520]], f), 594, 60 + 240 * g, 10 + 20 * g, f < 608 ? 1 : (618 - f) / 10); } if (f >= 594) { const g = clamp((f - 594) / 26); mist(1690, 586, 90 + 240 * g, 8 + 22 * g, 1, '#2f95f6'); mist(1700, 582, 60 + 180 * g, 4 + 13 * g, 1, BL[4]); if (f > 602) mist(1850, 592, 90, 16, g * .9); }
  tufts10(q, 560); fill(q, [rectC(-900, 558, 3800, 5)], '#0f6f9c'); fill(q, [rectC(1380, 558, 460, 5)], BL[3]); if (f > 544) fill(q, [rectC(540, 558, 540, 5)], BL[3]);
}
function coin10(q, x, y, r, sx = 1, sy = 1, o = {}) { // pixel coin: edge to the lower right, rim, face, slot
  const e = r * .13 * (o.edge === undefined ? 1 : o.edge), d = o.left ? -1 : 1, rx = r * sx - Math.abs(e) / 2, ry = r * sy; fill(q, [ellC(x + e / 2 * d, y + 2, rx, ry, 40)], o.dark || OR[1]); fill(q, [ellC(x - e / 2 * d, y, rx, ry, 40)], OR[2]); fill(q, [ellC(x - e / 2 * d, y, rx * .8, ry * .8, 36)], o.face || OR[3]); const w = Math.max(r * .28 * sx, 3), h = r * .92 * sy; fill(q, [rectC(x - e / 2 * d - w / 2 - 2, y - h / 2, w + 4, h)], OR[5]); fill(q, [rectC(x - e / 2 * d - w / 2, y - h / 2, w, h)], WH);
}
const shadow10 = (q, x, y, r, c) => fill(q, [ellC(x, y, r * 1.18, r * .22, 30, -9).map(([a, b]) => [a - r * .85, b])], c);
function stone10(q, x, top, bot, w, front, h = 1) { // gravestone: body, lit left edge, violet depth on the right
  const T0 = bot - (bot - top) * h, arch = (x0, x1, t, b) => { const c = (x0 + x1) / 2, r = (x1 - x0) / 2, o = [[x0, b]]; for (let i = 0; i <= 14; i++) { const a = Math.PI + i * Math.PI / 14; o.push([c + Math.cos(a) * r, t + Math.min(r * .8, b - t) + Math.sin(a) * Math.min(r * .8, b - t)]); } o.push([x1, b]); return o; }, d = w * .14;
  fill(q, [arch(x - w / 2 + d, x + w / 2 + d * .6, T0, bot)], PU[5]); fill(q, [arch(x - w / 2, x + w / 2 - d * .5, T0, bot)], PU[6]); fill(q, [arch(x - w / 2 + 5, x + w / 2 - d * .5, T0 + 6, bot)], front > 2 ? HZ[3] : front > 0 ? HZ[3] : PU[5]); if (h < .6) return void fill(q, [rectC(x - w / 2, bot - 4, w + d * .6, 8)], '#2c2a9c');
  stroke(q, [arch(x - w * .34, x + w * .28, T0 + w * .16, bot)], PU[5], Math.max(4, w * .04), false); fill(q, [rectC(x - w * .16, T0 + (bot - T0) * .68, w * .28, Math.max(4, w * .05))], front ? PU[5] : PU[4]); fill(q, [rectC(x - w / 2, bot - 8, w + d * .6, 10)], '#2c2a9c');
  if (front === 3) smallText(q, CONTENT.stone, 'x8', 46, x - 4, T0 + (bot - T0) * .5 + 8, '#4a2ac0');
}
function burst10(q, x, y, seed, dome) { if (dome) { q.save(); q.beginPath(); q.rect(x - 80, y - 70, 170, 72); q.clip(); coin10(q, x, y, 66, 1, .85); q.restore(); } const r = rng(seed); for (let i = 0; i < 34; i++) { const a = Math.PI + r() * Math.PI, d = 30 + r() * 62, s = [4, 8, 8, 16][r() * 4 | 0]; fill(q, [rectC(Math.round((x + Math.cos(a) * d) / 4) * 4, Math.round((y - 18 + Math.sin(a) * d * .8) / 4) * 4, s, s)], [PU[2], '#2c2a9c', PU[6], WH, GR[4], PU[3]][r() * 6 | 0]); } }
const ROWX = i => 129 + 186 * i, LAND10 = [522, 520, 518, 516, 516, 516, 518, 520, 522, 524], HIGH10 = { 512: [[730, 278, 52], [1040, 278, 52]], 514: [[370, 241, 60], [1390, 241, 60]], 516: [[516, 226, 62], [1228, 226, 62]], 518: [[138, 220, 64], [1598, 220, 64]], 520: [[1790, 218, 64]] }, MID10 = { 514: [710, 1050], 516: [340, 1410], 518: [510, 1236], 520: [130, 1612], 522: [1796] };
const HIT10 = { 7: 528, 8: 532, 9: 536 };
function frontRow(q, f, night) {
  for (let k = 0; k < 10; k++) {
    const x = ROWX(k), t = f - LAND10[k], sc = night ? PU[2] : '#22093f'; if (t < 0) continue; const h = f - (HIT10[k] || 9999); if (h >= 6 && h < 8) { burst10(q, x, 908, k, true); continue; }
    if (h >= 8) { shadow10(q, x, 938, 66, '#1c1665'); if (h === 8) { stone10(q, x, 860, 912, 110, 2, 1); burst10(q, x, 906, k + 20); } else { stone10(q, x, h === 10 ? 748 : 766, 908, 132, 3); if (h === 10) burst10(q, x, 906, k + 30); } continue; }
    if (h < 0 || h >= 4) shadow10(q, x, 938, 66, sc);
    const hop = f >= 554 && f < 584 && (f / 2 + k * 4) % 9 < 2 ? -8 : 0, dk = night ? '#a33a02' : OR[1], o = { dark: dk };
    if (h === 0) coin10(q, x - 6, 884, 66, 1.38, .46, o); else if (h === 2) coin10(q, x, 776, 66, .34, 1.05, { ...o, edge: .6 }); else if (h === 4) coin10(q, x - 8, 812, 66, .74, 1.05, o);
    else if (t === 0) coin10(q, x, 853, 66, k === 4 ? 1.12 : 1.27, k === 4 ? .88 : .72, o); else if (t === 2) coin10(q, x, k === 4 ? 820 : 804, 69, 1, 1, o); else if (t === 4) coin10(q, x, 846, 70, 1.06, .93, o); else coin10(q, x, 846 + hop, 70, 1.02, .96, o);
  }
}
const BACK10 = [[542, 682, 61.8, 653, 22, [1115, 1180, 1243], 628, 680, 45], [546, 560, 89.5, 694, 32, [1185, 1278, 1367], 658, 727, 64], [550, 385, 128.5, 754, 46, [1285, 1410, 1538], 704, 800, 92]];
function backRows(q, f) {
  BACK10.forEach(([t0, x0, dx, y, r, st, top, bot, w], row) => {
    for (let k = 0; k < 10; k++) {
      const t = f - t0 - 2 * Math.ceil(k / 2); if (t < 0) continue;
      if (k < 7) { const x = x0 + dx * k, hop = t > 8 && (f / 2 + k * 3 + row * 2) % 11 < 2 && f < 584 ? -5 : 0; shadow10(q, x, y + r * 1.35, r, PU[2]); if (t === 0) coin10(q, x, y + r * .6, r, 1.6, .34); else if (t === 2) coin10(q, x, y - 4, r, .8, 1.15); else coin10(q, x, y + hop, r, 1.04, 1); }
      else { const x = st[k - 7]; shadow10(q, x, bot + 6, w * .5, '#1c1665'); if (t === 0) stone10(q, x, bot - (bot - top) * .35, bot, w, row ? 2 : 0); else stone10(q, x, t === 2 ? top - 8 : top, bot, w, row === 2 ? 3 - 1 : row ? 1 : 0); }
    }
  });
}
function ghosts10(q, f) { const r = rng(91); for (let i = 0; i < 7; i++) { const born = 556 + i * 4, a = f - born; if (a < 0) { r(); r(); r(); continue; } const x = 1320 + r() * 520 + Math.sin(f / 9 + i) * 18, y = 720 - r() * 60 - ((a * 2.2 + i * 37) % 130), s = 16 + r() * 18; q.globalAlpha = .7; fill(q, [ellC(x, y, s, s * .9, 14), ellC(x + s * .7, y - s * .6, s * .7, s * .6, 12)], HZ[2]); q.globalAlpha = 1; fill(q, [rectC(x - 6, y - 4, 6, 6)], OR[4]); fill(q, [rectC(x + 8, y - 12, 6, 6)], WH); } const s = rng(f); if (f > 554 && f < 620) for (let i = 0; i < 12; i++) fill(q, [rectC(1080 + s() * 760, 580 + s() * 130, 4, 4)], s() < .5 ? WH : OR[4]); }
function stat10(q, f, zoom) {
  const one = (key, i, sl, from, rnd, pop) => { if (f < from) return []; let L = wordAt(key, CONTENT.stat[i], sl, key === 'stat3' ? -1 : Math.min(f, 616), rnd, 130).map(l => l.cs); if (pop && f === from) { const [a, b, c, d] = bbox(word(CONTENT.stat[i], sl, rnd).flatMap(l => l.cs)), x = (a + c) / 2, y = (b + d) / 2; L = word(CONTENT.stat[i], sl, rnd).map(l => l.cs.map(k => k.map(([u, v]) => [pop[1] + (u - x) * pop[0], pop[2] + (v - y) * pop[0]]))); } return L; };
  const A = one('stat0', 0, SLOTS.stat0, 536, 4, [1.46, 984, 169]), B = one('stat1', 1, SLOTS.stat1, 546, 2), C = one('stat2', 2, SLOTS.stat2, 554, 5, [1.46, 970, 430]), S = SLOTS.stat3, part = (a, b) => S.map((s, i) => i >= a && i < b ? s : null), D = [...one('stat3', 3, part(0, 2), 566, 2, [1.6, 598, 512]), ...one('stat3', 3, part(3, 10), 572, 2, [1.6, 852, 514]), ...one('stat3', 3, part(11, 16), 580, 2, [1.5, 1198, 514])];
  q.globalAlpha = .6; for (const c of [...A, ...C]) stroke(q, c, PU[3], 44); q.globalAlpha = .9; for (const c of A) stroke(q, c, PU[4], 22); q.globalAlpha = 1;
  for (const c of A) extrude(q, c, [10, 24], PU[5], { steps: 7 }); for (const c of C) extrude(q, c, [8, 24], '#b23d05', { steps: 7 }); const bb = C.length && bbox(C.flat()); for (const c of C) fill(q, c, lin(q, 0, bb[1], 0, bb[3], [[0, OR[3]], [.5, OR[3]], [1, '#ef6a14']])); for (const c of B) extrude(q, c, [4, 9], '#b23d05', { steps: 4 }); for (const c of B) fill(q, c, OR[3]);
  for (const c of A) fill(q, c, WH); for (const c of D) extrude(q, c, [4, 7], PU[1], { steps: 3, lw: 4 }); for (const c of D) fill(q, c, WH);
  const sp = { 558: 22, 560: 46, 562: 40, 564: 16 }[f]; if (sp) for (const a of [0, 45, 90, 135]) { const L = a % 90 ? sp * .5 : sp, x = Math.cos(rad(a)) * L, y = Math.sin(rad(a)) * L; line(q, [[1170 - x, 244 - y], [1170 + x, 244 + y]], WH, a % 90 ? 4 : 7); }
}
const ZOOM11 = [[616, 1], [618, 1.012], [620, 1.02], [622, 1.055], [624, 1.11], [626, 1.21], [628, 1.43], [630, 1.95], [632, 3.3]];
SCENES.push({
  id: 'S10', name: 'Coins, night and the number', from: 510, to: 633, draw(g, f) {
    const b = T.ball[f], [sx, sy] = SHAKE10[f] || [0, 0], z = f > 616 ? k1(ZOOM11, f) : 1, bl = { 626: .03, 628: .06, 630: .12, 632: .22 }[f] || 0, at = q => { q.translate(sx, sy); if (z !== 1) { q.translate(1000, 560); q.scale(z, z); q.translate(-1000, -560); } };
    let c;
    if (f < 534) c = pixels(null, PAL10, q => { q.save(); at(q); meadowDay(q, f); q.restore(); });
    if (f >= 526) {
      const n = pixels(null, PAL10, q => { q.save(); q.fillStyle = '#03040b'; q.fillRect(0, 0, W, H); at(q); meadowNight(q, f); q.restore(); });
      if (c) { const x0 = { 526: 1690, 528: 1230, 530: 760, 532: 290 }[f], d = mk(W, H), e = mk(W, H), de = e.getContext('2d'); de.imageSmoothingEnabled = false; d.getContext('2d').imageSmoothingEnabled = false; de.drawImage(n, 0, 0, W, H); const q = d.getContext('2d'); q.drawImage(c, 0, 0, W, H); reveal(q, e, ditherMask((x, y) => y < 560 + sy ? clamp((x - x0) / 440) : 0, 16)); reveal(q, e, ditherMask((x, y) => y >= 560 + sy ? clamp((x - x0 + 250) / 900) : 0, 4)); g.drawImage(d, 0, 0); }
      else if (f === 534) { const d = pixels(null, PAL10, q => meadowDay(q, f)), e = mk(W, H), q = e.getContext('2d'); g.imageSmoothingEnabled = false; g.drawImage(n, 0, 0, W, H); q.imageSmoothingEnabled = false; q.drawImage(d, 0, 0, W, H); reveal(g, e, ditherMask((x, y) => y < 560 ? clamp((300 - x) / 440) : 0, 16)); g.imageSmoothingEnabled = true; }
      else { const m = bl ? zoomBlur(n, 250, 140, bl, 12) : n; pixels(g, PAL10, q => q.drawImage(m, 0, 0, W, H)); }
    } else { const m = f === 510 ? slideBlur(c, 22, 0, 12) : c; pixels(g, PAL10, q => q.drawImage(m, 0, 0, W, H)); }
    // stars
    if (f >= 530) { const s = rng(14); g.save(); g.beginPath(); g.rect(f < 536 ? { 530: 1200, 532: 730, 534: 300 }[f] : 0, 0, W, 520); g.clip(); at(g); for (let i = 0; i < 90; i++) { const x = s() * W, y = s() * 480; if (Math.hypot(x - 1595, y - 177) < 100) continue; g.fillStyle = s() < .3 ? '#8f85dc' : '#fbf3e4'; g.globalAlpha = f > 624 ? .5 : 1; g.fillRect(Math.round(x / 4) * 4, Math.round(y / 4) * 4, 4, 4); } g.restore(); }
    // halo behind coins, coins, stones
    const things = q => { q.save(); at(q); if (f >= 532) { for (let k = 0; k < 10; k++) if (f < (HIT10[k] || 9999)) { q.fillStyle = radg(q, ROWX(k), 840, 104, [[0, 'rgba(60,42,110,.95)'], [.72, 'rgba(54,45,94,.8)'], [1, 'rgba(54,45,94,0)']]); q.fillRect(ROWX(k) - 110, 730, 220, 220); } if (f >= 552) { q.globalAlpha = clamp((f - 550) / 10); fill(q, [[[600, 640], [1090, 640], [1200, 860], [330, 860]]], HZ[1]); q.globalAlpha = 1; } backRows(q, f); } if (f >= 514) frontRow(q, f, f >= 532); if (f >= 556) ghosts10(q, f); q.restore(); };
    let t = pixels(null, null, things); if (bl) t = zoomBlur(t, 250, 140, bl, 14); g.imageSmoothingEnabled = false; g.drawImage(t, 0, 0, W, H); g.imageSmoothingEnabled = true;
    (HIGH10[f] || []).forEach(([x, y, r]) => pixels(g, null, q => coin10(q, x, y, r, .9, 1.1))); (MID10[f] || []).forEach(x => pixels(g, null, q => coin10(q, x, 586, 62, .97, 1.12)));
    if (f === 510) { fill(g, [ellC(650, 1060, 500, 66, 50, -8)], '#1c0a38'); coinFace(g, 960, 540, 440, 1, { thick: 90, w: .186 }); }
    if (f === 512) pixels(g, null, q => { fill(q, [ellC(700, 1070, 340, 44, 40, -8)], '#1c0a38'); coinFace(q, 932, 744, 266, .5, { thick: 48, w: .2 }); });
    if (f === 514) pixels(g, null, q => { fill(q, [ellC(772, 974, 170, 30, 40, -12)], '#1c0a38'); coinFace(q, 890, 806, 125, .19, { thick: 22, dir: -1, w: .2 }); });
    if (f >= 536) { let m = pixels(null, PAL10, q => { q.save(); at(q); stat10(q, f); q.restore(); }); if (bl) m = zoomBlur(m, 250, 140, bl, 14); g.imageSmoothingEnabled = false; g.drawImage(m, 0, 0, W, H); g.imageSmoothingEnabled = true; }
    if (b) heroBall(g, b, T.eyes[f], { rim: '#0c3a33' }); if (f === 528 || f === 532 || f === 536) { const r = rng(f), x = ROWX((f - 528) / 4 + 7); for (let i = 0; i < 16; i++) { const d = (r() < .5 ? -1 : 1) * (70 + r() * 70); fill(g, [rectC(x + d, 812 + r() * 60, 6, 6)], [WH, BL[5], OR[4]][r() * 3 | 0]); } }
    grain(g, f, { n: 30, col: 'rgba(230,224,255,.5)' });
  }
});
