// Scene 7: inside a train. Drawn once as pixel art (ROUTINES) and once as an LED panel (SCRIPTS); a light sweeps from one to the other.
'use strict';
const PAL7 = [PU[0], PU[1], PU[2], PU[3], PU[4], PU[5], PU[6], '#1c1665', '#301553', '#2c1a78', '#b0fced', '#2c2a9c', BL[2], BL[3], BL[4], HZ[0], HZ[1], HZ[2], HZ[3], ...OR, GR[1], GR[2], GR[3], GR[4], GR[5], GR[7], WH];
const k1 = (k, f) => { const v = kf(k, f); return Array.isArray(v) ? v[0] : v; };
const SCROLL7 = [[338, 0], [340, -52], [342, -164], [344, -300], [346, -475], [348, -630], [350, -795], [352, -935], [354, -968], [356, -975]];
// sky top, sky bottom, whitening of the street, light mode (0 night, 1 dawn, 2 haze, 3 day)
const DAY7 = { 338: ['#ba3f07', '#eb5c05', 0, 1], 340: ['#8a3005', '#ba3f07', 0, 0], 342: ['#140a34', '#2c2a78', .02, 0], 344: ['#140a34', '#2c2a78', 0, 0], 346: ['#3a2370', '#4a3a90', .04, 0], 348: ['#8a43f4', '#fe994c', .3, 2], 350: ['#1785f4', '#b7b2ed', .62, 3], 352: ['#1785f4', '#54bcf4', .8, 3], 354: ['#7b70ad', '#8f85dc', .4, 3], 356: ['#ba3f07', '#eb5c05', 0, 1] };
const PAN7 = [[362, 0], [364, -54], [366, -172], [368, -412], [370, -956], [372, -1900]], EDGE7 = 1892;
const SCR7 = [box4(404, 84, 522, 232), box4(500, 78, 700, 228), box4(700, 36, 872, 262), box4(862, 78, 925, 226), box4(925, 78, 1052, 232), box4(1044, 74, 1262, 224), box4(1262, 78, 1448, 230)];
const WIN7 = [[385, 285, 370, 370], [775, 285, 372, 370], [1162, 285, 378, 370]], DOORW7 = [[-60, 298, 155, 372], [140, 298, 122, 372], [1655, 298, 120, 372], [1825, 298, 160, 372]];
const RINGS7 = [[160, 376, 0], [497, 375, 1], [748, 373, 1], [843, 375, 1], [1138, 373, 1], [1235, 375, 1], [1468, 375, 1], [1800, 380, 0]];
const smallText = (g, str, font, size, x, y, col) => { const t = textC(str, font, size); fill(g, Object.assign(t.map(c => c.map(p => [p[0] + x - t.width / 2, p[1] + y])), { nz: true }), col); };
// the three shop fronts, reused on the wheel: kind, centre x; y as in the f338 window
function shopClock(g, x, L, w) {
  fill(g, [rectC(x - 160, 400, 310, 260)], L ? '#0b1450' : w('#2c1a78')); fill(g, [[[x - 124, 530], [x - 104, 500], [x - 78, 472], [x - 90, 500], [x - 112, 540]]], BL[4]); clockFace(g, x, 490, 55, { rim: OR[2], ink: '#1a0c37' });
  if (L) fill(g, [rectC(x - 150, 590, 290, 40)], '#05060f'); smallText(g, CONTENT.clock, 'x6', 50, x, 618, L ? '#c9c7d8' : WH); for (let j = 0; j < 5; j++) fill(g, [rectC(x - 148 + j * 59, 632, 34, 30)], OR[2]);
}
function shopMail(g, x, L, w) {
  fill(g, [rectC(x - 178, 352, 360, 310)], L ? '#0d1c85' : w('#2c2a9c')); fill(g, [rectC(x - 178, 460, 360, 210)], L ? '#0b1450' : w('#2c1a78')); fill(g, [rectC(x - 178, 352, 360, 10)], BL[3]);
  [BL[4], OR[3], BL[4]].forEach((cc, j) => { const a = x - 150 + j * 104; fill(g, [[[a, 456], [a + 4, 440], [a + 40, 408], [a + 62, 402], [a + 34, 440], [a + 14, 456]]], cc); });
  fill(g, [rectC(x - 58, 498, 118, 78)], L ? '#dcdbe6' : OR[5]); line(g, [[x - 56, 500], [x, 542], [x + 58, 500]], L ? '#584885' : '#381a7e', 8); for (let j = 0; j < 6; j++) fill(g, [rectC(x - 140 + j * 54, 615, 22, 40)], '#1b50d8');
}
function shopFiles(g, x, L, w, day) {
  fill(g, [rectC(x - 118, 430, 264, 230)], L ? '#072d32' : day > .3 ? GR[4] : '#3a3a66'); fill(g, [rectC(x - 130, 426, 264, 20)], GR[5]);
  for (let j = 0; j < 6; j++) { const a = x - 46 + (j % 3) * 68, b = 468 + (j / 3 | 0) * 46; stroke(g, [rectC(a, b, 42, 24)], GR[4], 5); fill(g, [rectC(a + 8, b + 8, 26, 9)], [PU[5], BL[3], OR[3], BL[3], OR[2], PU[5]][j]); }
  if (L) fill(g, [rectC(x - 110, 560, 240, 56)], '#05060f'); smallText(g, CONTENT.shop, 'x6', 64, x + 2, 612, L ? '#c9c7d8' : WH); for (let j = 0; j < 5; j++) fill(g, [rectC(x - 92 + j * 56, 626, 32, 34)], GR[5]);
}
function street7(g, off, o) {
  const L = o.led, w = c => o.w ? mix(c, '#e8e6fb', o.w) : c;
  for (let k = -1; k < 4; k++) for (const [i, c] of [[0, 600], [1, 945], [2, 1275]]) { const x = c + off + k * 975; if (x < -400 || x > W + 400) continue; if (i === 0) shopClock(g, x, L, w); else if (i === 1) shopMail(g, x, L, w); else { if (!L) fill(g, [ellC(x + 14, 440, 74, 58, 30)], OR[5]); shopFiles(g, x, L, w, o.w); } }
}
function trainInside(g, f, L, sign, fp = f) { // L: LED version
  const d = DAY7[f <= 338 ? 338 : f >= 356 ? 356 : f], K = L ? '#04050d' : PU[0], night = f >= 342 && f <= 346, wl = [0, .12, .25, .42][d[3]], wall = L ? '#0a1030' : mix('#4d3f78', '#9a91dc', wl);
  fill(g, [rectC(-400, 0, 2900, H)], wall);
  if (!L) {
    for (const [x, w] of [[-60, 90], [190, 60], [380, 170], [760, 120], [1120, 200], [1500, 60], [1700, 100], [1860, 80]]) { g.globalAlpha = .22 + wl * .6; fill(g, [[[x + 300, 660], [x + 300 + w, 660], [x + w - 60, 960], [x - 60, 960]]], mix(HZ[3], '#d8d5f6', wl)); } g.globalAlpha = 1;
    g.fillStyle = lin(g, 0, 640, 0, 960, [[0, 'rgba(14,7,45,0)'], [1, 'rgba(14,7,45,.45)']]); g.fillRect(-400, 640, 2900, 320);
  }
  // ceiling
  fill(g, [rectC(-400, 0, 2900, 64)], L ? '#05071c' : '#2c2a9c'); if (!L) { g.fillStyle = radg(g, 960, 40, 800, [[0, PU[5]], [.6, PU[4]], [1, '#2c2a9c']]); g.fillRect(150, 32, 1620, 26); }
  fill(g, [rectC(-400, L ? 6 : 0, 2900, L ? 22 : 30)], L ? '#d4d6e2' : '#b0fced'); if (!L) for (const x of [150, 1765]) fill(g, [rectC(x, 0, 12, 30)], GR[4]);
  for (const [x, w] of [[-60, 390], [1592, 400]]) {
    fill(g, [rectC(x, 68, w, 150)], L ? '#070c2a' : lin(g, x, 68, x + w, 218, [[0, GR[1]], [.5, GR[3]], [1, GR[2]]])); const c = x < 0 ? 30 : 1640; stroke(g, [rrectC(c, 160, 230, 34, 17)], L ? GR[5] : '#2c2a9c', 5);
    [[0, OR[0]], [92, '#1c1665'], [188, GR[2]]].forEach(([a, cc]) => { const X = (x < 0 ? 28 : 1700) + a; fill(g, [ellC(X, 160, 17, 17, 16)], K); fill(g, [ellC(X, 160, 11, 11, 16)], L ? OR[3] : cc); });
    line(g, [[x, 226], [x + w, 226]], K, 10); line(g, [[x, 240], [x + w, 240]], L ? BL[1] : HZ[2], 14);
  }
  // sign board
  fill(g, [rrectC(380, 60, 1170, 202, 20)], K); if (!L) { g.save(); trace(g, [rrectC(396, 64, 1130, 194, 24)]); g.clip(); g.filter = 'blur(7px)'; for (const c of sign) stroke(g, c.cs, OR[1], 90); for (const c of sign) stroke(g, c.cs, OR[2], 46); g.filter = 'none'; g.restore(); } else stroke(g, [rrectC(384, 64, 1162, 194, 14)], '#1a2aa0', 6);
  // pillars
  for (const x of [318, 1562]) { fill(g, [rectC(x, 60, 40, 910)], L ? '#080d30' : HZ[1]); line(g, [[x + 4, 60], [x + 4, 965]], L ? BL[3] : HZ[2], 6); line(g, [[x + 22, 60], [x + 22, 965]], L ? BL[4] : '#3fa6c0', 8); line(g, [[x + 38, 60], [x + 38, 965]], K, 8); }
  // windows
  const off = k1(SCROLL7, f), v = !L && f >= 340 && f <= 354 ? k1([[340, 46], [342, 150], [350, 170], [352, 60], [354, 14]], f) : 0, blurred = v && cached('street' + f, () => { const a = mk(W, H); street7(a.getContext('2d'), off, { w: d[2] }); return slideBlur(a, v, 0, 12); });
  const pane = ([x, y, w, h], r) => {
    const c = [rrectC(x, y, w, h, r)]; stroke(g, c, K, 38); stroke(g, c, L ? '#0a1030' : HZ[2], 26); g.save(); trace(g, c); g.clip(); g.fillStyle = L ? '#04050d' : lin(g, 0, 290, 0, 560, [[0, d[0]], [1, d[1]]]); g.fillRect(x, y, w, h);
    if (blurred) g.drawImage(blurred, 0, 0); else street7(g, off, { led: L, w: d[2] }); g.restore(); stroke(g, [rrectC(x + 5, y + 5, w - 10, h - 10, r - 4)], L ? BL[4] : [HZ[2], OR[4], '#c9c3f0', '#e6e4fb'][d[3]], L ? 7 : night ? 6 : 9);
  };
  WIN7.forEach(w => pane(w, 40)); DOORW7.forEach(w => pane(w, 36));
  // doors: seam, handles, kick plates
  for (const x of [118, 1800]) { line(g, [[x, 290], [x, 960]], K, 8); for (const a of [-22, 18]) line(g, [[x + a, 735], [x + a, 830]], L ? OR[3] : d[3] === 1 ? OR[2] : OR[0], 14); }
  for (const [x, w] of [[-40, 322], [1640, 320]]) fill(g, [rectC(x, 926, w, 30)], L ? OR[2] : d[3] === 1 ? OR[1] : OR[0]); line(g, [[300, 260], [300, 960]], K, 8); line(g, [[1622, 260], [1622, 960]], K, 8);
  // light on the ledge, seats, grille
  g.save(); push7(g, fp);
  if (!L && d[3]) for (const [a, b] of [[360, 672], [740, 820], [1120, 1440]]) fill(g, [[[a, 680], [b, 680], [b - 34, 712], [a - 4, 712]]], [0, OR[3], PU[6], '#d8d5f6'][d[3]]);
  fill(g, [rectC(352, 712, 1218, 196)], K);
  for (let i = 0; i < 7; i++) {
    const x = 364 + i * 172, w = 164; fill(g, [rrectC(x, 728, w, 176, 12)], L ? '#1c0f48' : i === 6 ? '#2c1a80' : f >= 340 && f <= 354 ? '#1e1666' : '#301553');
    if (L) { fill(g, [rectC(x, 728, w, 10)], '#6a38c0'); fill(g, [rectC(x, 846, w, 50)], '#6a35c8'); continue; }
    g.save(); trace(g, [rrectC(x, 728, w, 176, 12)]); g.clip(); g.fillStyle = lin(g, 0, 728, 0, 850, [[0, night ? '#2c2a9c' : d[3] > 1 ? PU[5] : PU[4]], [1, night ? '#221874' : PU[4]]]); g.fillRect(x, 728, w, 122); g.restore(); fill(g, [rectC(x + 14, 742, w - 28, 10)], [PU[5], OR[3], PU[6], PU[6]][d[3]]);
  }
  if (!L) { g.fillStyle = lin(g, 1040, 0, 1540, 0, [[0, 'rgba(14,7,60,0)'], [1, 'rgba(14,7,60,.5)']]); g.fillRect(1040, 728, 530, 176); }
  fill(g, [rectC(352, 908, 1218, 62)], L ? '#070a22' : HZ[0]); for (let i = 0; i < 22; i++) fill(g, [rectC(402 + i * 52.4, 920, 28, 32)], L ? '#03030a' : PU[0]); line(g, [[-400, 968], [2500, 968]], L ? BL[4] : K, 8);
  g.restore();
  // floor
  if (L) fill(g, [rectC(-400, 974, 2900, 120)], '#0a1254');
  else { const r = rng(9), s = y => 34 + (y - 972) * .62; for (let j = 0; j < 4; j++) { const y0 = [972, 990, 1016, 1050][j], y1 = [990, 1016, 1050, 1096][j]; for (let i = -40; i < 40; i++) { const t = r(), u = Math.abs(i) / 14, hot = t < .55 * Math.max(0, 1 - u * 1.4), c = hot ? (t < .14 ? BL[3] : t < .2 ? BL[4] : HZ[3]) : t > .94 && u < 1.7 ? GR[4] : (i + j) & 1 ? HZ[1] : HZ[2]; fill(g, [[[960 + i * s(y0), y0], [960 + (i + 1) * s(y0), y0], [960 + (i + 1) * s(y1), y1], [960 + i * s(y1), y1]]], c); } } }
  // rail, straps, rings
  line(g, [[-400, 268], [2500, 268]], L ? BL[3] : HZ[3], 8); if (!L) line(g, [[-400, 276], [2500, 276]], HZ[0], 5);
  const sw = L ? -55 : k1(SWING7, f);
  for (const [x0, y, c] of RINGS7) { const x = x0 + sw, px = L ? x + 8 : x0 - 24; fill(g, [[[px - 10, 262], [px + 12, 262], [x + 10, y - 30], [x - 12, y - 30]]], L ? OR[2] : OR[1]); const e = [ellC(x, y, 28, 28, 28)]; stroke(g, e, K, 22); stroke(g, e, L ? BL[4] : c ? [PU[6], OR[4], PU[6], '#efeefc'][d[3]] : HZ[3], 10); }
}
// glowing sign letters, drawn over the interior; each letter follows its own track
// A swell runs through the word: R is big at f342, U at f344, N at f346, S at f348. Left and right edge of each letter, then top and bottom where they differ from f338
const SWELL7 = {
  342: [[437, 680, 59, 254], [680, 820], [820, 933], [938, 1040], [1040, 1108], [1112, 1265], [1271, 1372], [1372, 1484]],
  344: [[434, 548], [551, 688], [692, 905, 52, 260], [913, 1056, 50, 234], [1061, 1127], [1131, 1279], [1283, 1387], [1387, 1489]],
  346: [[437, 545], [548, 649], [657, 765], [768, 871], [871, 937], [940, 1212, 20, 300], [1216, 1367, 48, 236], [1367, 1484]],
  348: [[434, 551], [559, 669], [675, 789], [793, 908], [908, 967], [972, 1135], [1143, 1271, 56, 220], [1268, 1481, 40, 250]],
  350: [[434, 576], [576, 703], [706, 832], [838, 957], [963, 1034], [1040, 1218], [1227, 1341], [1341, 1481]]
};
const signA7 = f => { const b = SWELL7[f >= 350 ? 350 : f]; return word(CONTENT.signA, SLOTS.signA, 5).map(l => { if (!b) return l; const [x0, y0, x1, y1] = bbox(l.cs), [a, c, t = y0, u = y1] = b[l.i]; return { ...l, cs: l.cs.map(k => k.map(([x, y]) => [a + (x - x0) / (x1 - x0) * (c - a), t + (y - y0) / (y1 - y0) * (u - t)])) }; }); };
const SWING7 = [[338, 0], [340, -38], [342, -57], [344, -74], [346, -74], [348, -54], [350, -52], [352, -12], [354, 10], [356, -8]];
const ZOOM7 = { 328: .03, 330: .05, 332: .1, 334: .14, 336: .05 };
// slow push, measured on the seats and grille (the windows and the sign board stay): scale about (1073, 436)
const PUSH7 = [[338, 1], [340, 1.017], [342, 1.025], [344, 1.0276], [346, 1.0285], [348, 1.0305], [364, 1.0305]];
const push7 = (q, f) => { const s = k1(PUSH7, f); q.translate(1073 * (1 - s), 436 * (1 - s)); q.scale(s, s); };
function trainScene(g, f, o = {}) { // pixel-art version; o.view = centre and scale inside the portal
  const sg = signA7(Math.max(f, 338)), v = o.view, z = ZOOM7[f], M = q => { if (v) { q.translate(v[0], v[1]); q.scale(v[2], v[2]); q.translate(-948, -532); } };
  let c = pixels(null, PAL7, q => { M(q); trainInside(q, f, false, sg); }), e = pixels(null, null, q => { M(q); for (const l of sg) extrude(q, l.cs, [0, 15], OR[3], { steps: 6, lw: 4 }); for (const l of sg) fill(q, l.cs, '#fdf0e2'); });
  if (z) { c = zoomBlur(c, 240, 133, z, 10); e = zoomBlur(e, 240, 133, z * .85, 10); }
  g.imageSmoothingEnabled = false; g.drawImage(c, 0, 0, W, H); g.save(); g.globalCompositeOperation = 'screen'; g.filter = 'blur(16px)'; g.globalAlpha = .6; g.drawImage(e, 0, 0, W, H); g.restore(); g.imageSmoothingEnabled = false; g.drawImage(e, 0, 0, W, H); g.imageSmoothingEnabled = true;
}
function trainLed(g, f, dx) {
  const sg = word(CONTENT.signB, SCR7, 5), bl = { 368: 60, 370: 150 }[f] || 0; let src = mk(W, H); const q = src.getContext('2d'); q.save(); q.beginPath(); q.rect(-10, 0, EDGE7 + dx + 10, H); q.clip(); q.translate(dx, 0); trainInside(q, 356, true, sg, f);
  q.save(); q.filter = 'blur(12px)'; for (const l of sg) stroke(q, l.cs, '#2a7ae8', 20); q.restore(); for (const l of sg) extrude(q, l.cs, [0, 12], '#2f86e8', { steps: 5 }); for (const l of sg) fill(q, l.cs, '#f2f3f8'); fill(q, [rectC(EDGE7 - 14, 0, 14, 980)], GR[4]); q.restore();
  if (bl) src = slideBlur(src, bl, 0, 12); if (f >= 364) { g.fillStyle = '#03040b'; g.fillRect(-10, 0, EDGE7 + dx + 10, H); } led(g, u => u.drawImage(src, 0, 0), { bg: f >= 364 ? null : '#03040b', solid: true, glow: .6 });
}
const WIPE7 = [[350, -200], [352, -10], [354, 150], [356, 480], [358, 1030], [360, 1580], [362, 1912]];
function lightLine(g, X) {
  const pts = []; for (let y = -10; y <= H + 10; y += 20) pts.push([X(y) - 40, y]); const G1 = mk(W, H), q = G1.getContext('2d'); q.filter = 'blur(22px)'; line(q, pts, '#2f9cf0', 90); g.globalCompositeOperation = 'screen'; g.drawImage(G1, 0, 0); g.globalCompositeOperation = 'source-over';
  const w = mk(W, H), v = w.getContext('2d'); v.fillStyle = '#070418'; v.fillRect(0, 0, W, H); reveal(g, w, ditherMask((x, y) => { const k = x - X(y); return k < 20 || k > 130 ? 0 : (1 - (k - 20) / 110) * .7; }, 8));
  v.fillStyle = '#f4f6fa'; v.fillRect(0, 0, W, H); reveal(g, w, ditherMask((x, y) => { const k = x - X(y); return k < -70 ? 0 : k < -20 ? (k + 70) / 50 : k < 26 ? 1.1 : k < 66 ? (66 - k) / 45 : 0; }, 8));
}
SCENES.push({
  id: 'S7', name: 'Train: routines into scripts', from: 334, to: 371, draw(g, f) {
    g.fillStyle = '#03040b'; g.fillRect(0, 0, W, H);
    if (f < 362) trainScene(g, f, { view: { 334: [960, 552, .93], 336: [960, 534, 1] }[f] });
    if (f >= 364) wheelWorld(g, f);
    if (f >= 352) {
      const x0 = k1(WIPE7, f), X = y => x0 + 26 * Math.sin(y / 150 + f * .35) + 8 * Math.sin(y / 47);
      if (f < 362) { const d = mk(W, H); trainLed(d.getContext('2d'), f, 0); g.save(); g.beginPath(); g.moveTo(-50, 0); for (let y = 0; y <= H; y += 16) g.lineTo(X(y), y); g.lineTo(-50, H); g.clip(); g.drawImage(d, 0, 0); g.restore(); } else trainLed(g, f, k1(PAN7, f));
      if (f <= 362) lightLine(g, X);
    }
    const b = T.ball[f]; if (b) { if (f >= 338 && f <= 364) fill(g, [ellC(b[0] + 4, k1([[338, 862], [340, 866], [364, 878]], f), b[2] * .78, 9, 30)], '#0a0618'); heroBall(g, b, T.eyes[f], { rim: '#3a1a52' }); }
    grain(g, f, { n: 40, amt: 7, col: 'rgba(235,225,255,.6)' });
  }
});
