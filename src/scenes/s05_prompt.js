// Scenes 5 and 6: a prompt is typed on a night lake, the button is clicked, the picture turns to code and a portal opens.
'use strict';
const PAL5 = ['#04050d', '#060c2c', BL[1], BL[2], '#2c2a9c', BL[3], BL[4], BL[5], OR[2], OR[3], OR[4], WH];
// bar placement: button centre x, y and scale per drawing (the bar is drawn in its f302 pose, button at 1738,565)
const BAR5 = [[280, 4100, 565, 1], [282, 3387, 565, 1], [284, 2875, 565, 1], [286, 2391, 561, 1], [288, 2091, 561, 1], [290, 1923, 565, 1], [292, 1839, 565, 1.004], [294, 1784, 565, 1], [296, 1758, 565, 1], [298, 1742, 565, 1], [300, 1738, 565, 1], [302, 1731, 565, .994], [304, 1726, 565, 1.005], [306, 1716, 564, 1.043], [308, 1682, 564, 1.107], [310, 1582, 566, 1.276], [312, 1355, 557, 1.525], [314, 1158, 554, 1.7], [316, 1092, 553, 1.77], [318, 1126, 650, 1.62], [320, 1100, 630, 1.6], [322, 1114, 616, 1.634], [324, 1094, 532, 1.713], [326, 1064, 548, 1.94], [328, 1040, 540, 2.4], [330, 1004, 540, 3.24], [332, 988, 540, 4.6]];
const BEND5 = [[288, 0], [290, 44], [292, 28], [294, -18], [296, 8], [298, -3], [300, 0]];
const MOON5 = [[280, 1440, 335, 143], [282, 1408, 334, 143], [284, 1372, 334, 143], [286, 1360, 334, 143], [288, 1346, 335, 143], [290, 1340, 336, 143], [308, 1330, 336, 146], [310, 1304, 330, 148], [312, 1272, 326, 152], [314, 1240, 318, 156], [316, 1228, 318, 158], [318, 1262, 300, 166], [320, 1262, 246, 176]];
const CLOUD5 = [[284, 120], [286, 64], [288, 32], [290, 14], [292, 0], [302, 0], [304, -8], [306, -45], [308, -98], [310, -264], [312, -480], [314, -640], [316, -900], [320, -900]];
const CLOUD5_SHAPE = [[-200, 292], [0, 292], [80, 285], [98, 250], [108, 215], [145, 150], [150, 90], [200, 50], [255, 25], [320, 25], [350, 55], [390, 70], [430, 110], [455, 170], [490, 230], [500, 290], [530, 345], [595, 352], [640, 375], [680, 415], [735, 470], [770, 560], [800, 640], [800, 750], [-200, 750]];
function lake5(g, f) {
  const [mx, my, mr] = kf(MOON5, f), one = (k, x) => { const v = kf(k, x); return Array.isArray(v) ? v[0] : v; };
  const cx = one(CLOUD5, f), cs = f < 304 ? 1 : one([[304, 1], [308, 1.05], [312, 1.2], [316, 1.4]], f), hz = one([[306, 750], [312, 812], [316, 836], [318, 846], [320, 880]], f);
  pixels(g, PAL5, q => {
    q.fillStyle = radg(q, mx, my + 60, 1350, [[0, '#1517c8'], [.18, '#1416b4'], [.42, '#0d1c85'], [.72, '#0b1a70'], [.9, '#081040'], [1, '#04050d']]); q.fillRect(0, 0, W, hz);
    q.fillStyle = lin(q, 0, hz, 0, H, [[0, '#0d1c85'], [.25, '#1416b0'], [.7, '#0c1866'], [1, '#081040']]); q.fillRect(0, hz, W, H - hz);
    // moon and its reflection
    fill(q, [ellC(mx, my, mr, mr, 60)], lin(q, 0, my - mr, 0, my + mr, [[0, '#fe994c'], [.3, '#f98a3c'], [1, '#f07020']]));
    q.save(); q.beginPath(); q.rect(0, hz, W, H); q.clip(); fill(q, [ellC(mx + 14, 1098 + (hz - 750), mr + 5, mr + 5, 50)], '#2f95f6'); q.restore();
    // far cloud bank and hills on the right
    const hx = one([[280, 560], [284, 330], [286, 200], [290, 120], [306, 90], [310, 420], [312, 1480], [316, 1500], [320, 1540]], f);
    if (f < 290 || f > 309) { cumulus(q, [[hx - 60, hz], [hx + 40, hz - 90], [hx + 130, hz - 140], [hx + 250, hz - 120], [hx + 330, hz - 160], [hx + 430, hz - 110], [hx + 520, hz - 130], [hx + 700, hz - 60], [hx + 900, hz]], 46, 4, 18, 42, [BL[2], BL[2], BL[3], BL[4], BL[4]]); fill(q, [[[hx - 100, hz], [hx + 60, hz - 60], [hx + 180, hz - 84], [hx + 330, hz - 50], [hx + 520, hz - 78], [hx + 760, hz - 20], [hx + 1000, hz]]], '#0f1a90'); }
    // tall cloud on the left with its reflection
    const oc = tp(place(0, 750, cx, hz, cs, cs, 0), CLOUD5_SHAPE), ref = oc.map(([x, y]) => [x + 40, hz + (hz - y) * .62]);
    q.save(); q.beginPath(); q.rect(0, hz, W, H); q.clip(); cumulus(q, ref, 70, 9, 40 * cs, 90 * cs, ['#0d1c85', '#1416b0', '#1840d0', '#1a62e2', '#1b78ee'], [.5, .5]); q.restore();
    cumulus(q, oc, 170, 6, 34 * cs, 74 * cs, [BL[2], '#1440d4', '#166ee8', BL[3], '#3aa4f5', BL[4], BL[5]], [.55, -.5]);
    fill(q, [rectC(0, hz - 2, W, 4)], '#54bcf4');
    // glints on the water
    const r = rng(31 + (f >> 1)); for (let i = 0; i < 26; i++) { const y = hz + 55 + r() * 270, w = 10 + r() * 44, x = mx + 10 + (r() - .4) * (70 + (y - hz) * .4); fill(q, [rectC(x, Math.round(y / 4) * 4, w, 4)], [OR[2], OR[2], OR[3], WH][r() * 4 | 0]); }
    for (let i = 0; i < 40; i++) { const x = r() * W, y = hz + 40 + r() * 290; fill(q, [rectC(x, Math.round(y / 4) * 4, 20 + r() * 70, 4)], '#1b60dc'); }
  });
  const s = rng(12); for (let i = 0; i < 46; i++) { const x = s() * W, y = s() * 420; g.fillStyle = 'rgba(200,215,255,.8)'; g.fillRect(x, y, 3, 3); }
}
function barMap(f) {
  const [bx, by, s] = kf(BAR5, f); let b = kf(BEND5, f); if (Array.isArray(b)) b = b[0];
  return p => {
    const X = s * (p[0] - 1738) + bx; let Y = s * (p[1] - 565) + by;
    if (f < 300) { const u = clamp((p[0] - 50) / 1500); Y += b * (1 - u) * (1 - u); } else if (f >= 318 && f <= 324) { const k = { 318: 44, 320: 62, 322: 26, 324: -10 }[f]; Y -= k * (1 - 1 / (1 + Math.exp((700 - X) / 160))); }
    return [X, Y];
  };
}
const PILL = (() => {
  const o = [], r = 133; for (let i = 0; i <= 16; i++) { const a = rad(90 + i * 180 / 16); o.push([50 + r + Math.cos(a) * r, 567 + Math.sin(a) * r]); }
  for (let x = 240; x < 1700; x += 40) o.push([x, 434]);
  for (let i = 0; i <= 16; i++) { const a = rad(-90 + i * 180 / 16); o.push([1872 - r + Math.cos(a) * r, 567 + Math.sin(a) * r]); }
  for (let x = 1700; x > 220; x -= 40) o.push([x, 700]); return o;
})();
const TYPED = [[292, 5], [296, 7], [298, 8], [300, 10], [304, 13], [306, 14], [308, 15]]; // letters shown from each drawing on
const LAST_WORD = CONTENT.prompt.lastIndexOf(' ') + 1;
const LAST5 = { 318: [[200, 632, -8], [350, 622, -5], [470, 612, 4], [586, 632, 4]], 320: [[164, 566, -13], [310, 552, -6], [450, 546, 7], [570, 562, -4]], 322: [[160, 566, -15], [304, 540, -8], [450, 540, 7], [570, 560, -4]] };
function bar5(g, f, dark) {
  const m = barMap(f), s = kf(BAR5, f)[2], P = p => p.map(m), K = dark ? '#030308' : INK, body = P(PILL), sh = (dx, dy) => body.map(p => [p[0] + dx * s, p[1] + dy * s]), n = 18;
  if (!dark) { withShadow(g, { hatch: [98 * s, 94 * s, '#04050d'], gap: 11, lw: 6 }, q => fill(q, [body], K)); fill(g, [sh(84, 82)], '#070a1c'); }
  for (let i = n; i >= 1; i--) stroke(g, [sh(42 * i / n, 56 * i / n)], K, 34 * s);
  for (let i = n; i >= 1; i--) fill(g, [sh(42 * i / n + 2, 56 * i / n + 9)], dark ? GR[5] : PU[5]);
  stroke(g, [body], K, 36 * s); fill(g, [body], dark ? '#07081e' : WH); if (dark) { const r = rng(61); for (let i = 0; i < 46; i++) { g.fillStyle = i % 4 ? 'rgba(90,110,220,.7)' : 'rgba(240,240,255,.85)'; g.fillRect(r() * W, r() * H, 3, 3); } return; }
  // avatar socket
  if (f > 308) { const a = P(ellC(189, 566, 109, 109, 48)); fill(g, [a], K); }
  // typed text; after the click the last word sits on wobbly letters
  const k = [...TYPED].reverse().find(t => f >= t[0]); let end = 330;
  if (k) {
    const t = textC(CONTENT.prompt.slice(0, k[1]), 'x6', 138, -.036); end = 351 + t.width;
    if (f < 318) fill(g, Object.assign(t.map(c => P(c.map(p => [p[0] + 347, p[1] + 619]))), { nz: true }), INK);
    else {
      const at = LAST5[f] || LAST5[322]; // centre x, y and rotation of each letter
      [...CONTENT.prompt.slice(LAST_WORD)].forEach((ch, i) => { const c = textC(ch, 'x6', 138), [x, y, r] = at[i] || [at[3][0] + (i - 3) * 120, 560, 0]; fill(g, Object.assign(c.map(q => tp(place(c.width / 2, -37, x, y, s * .96, s * .96, r), q)), { nz: true }), INK); });
    }
  }
  if (f < 316) fill(g, [P(rectC(f < 292 ? 332 : end + 2, 489, 11, 156))], PU[5]);
  // microphone and button
  fill(g, [P(rrectC(1530, 513, 34, 66, 17))], INK); line(g, P(curve([[1513, 556], [1516, 584], [1547, 602], [1578, 584], [1581, 556]], 6)), INK, 10 * s, 'round'); line(g, P([[1547, 602], [1547, 622]]), INK, 10 * s, 'round');
  if (f < 318) { const B = P(ellC(1738, 565, 90, 90, 48)); fill(g, [P(ellC(1746, 576, 99, 102, 48))], INK); stroke(g, [B], INK, 18 * s); fill(g, [B], OR[2]); line(g, P([[1738, 614], [1738, 520]]), WH, 15 * s, 'round'); line(g, P([[1699, 560], [1738, 520], [1777, 560]]), WH, 15 * s, 'round'); }
}
function greenButton(g, f) {
  const [x, y, rx, ry] = { 318: [1126, 682, 168, 114], 320: [1100, 648, 162, 114], 322: [1114, 616, 152, 144], 324: [1094, 530, 160, 160], 326: [1064, 548, 178, 178] }[f];
  if (f === 318) { const r = rng(5), c = []; for (let i = 0; i < 48; i++) { const a = i / 48 * 6.283, R = 1.12 + r() * .12; c.push([Math.round((x + Math.cos(a) * rx * R) / 12) * 12, Math.round((y + 6 + Math.sin(a) * ry * R * 1.12) / 12) * 12]); } fill(g, [c], '#05060f'); }
  fill(g, [ellC(x, y, rx, ry, 48)], GR[5]); if (f < 324) line(g, [[x - 72, y - 6], [x - 28, y + 34], [x + 70, y - 34]], '#05060f', f === 322 ? 20 : 30, 'round');
}
const WIPE6 = [[318, 0], [320, 465], [322, 880], [324, 1230], [326, 1700]]; // outer edge of the white ring
const PORT6 = { 322: [1116, 560, 84], 324: [1092, 532, 136], 326: [1064, 548, 210], 328: [1040, 540, 336], 330: [1004, 544, 512], 332: [988, 544, 800] };
const PTRAIN = { 322: [1116, 560, .1], 324: [1088, 532, .24], 326: [1066, 548, .34], 328: [1020, 540, .56], 330: [980, 532, .67], 332: [972, 532, .84] };
function codeWorld(g, f) {
  g.fillStyle = radg(g, 1500, 500, 1100, [[0, '#080920'], [1, '#060820']]); g.fillRect(0, 0, W, H);
  const s = rng(44); for (let i = 0; i < 120; i++) { g.fillStyle = i % 5 ? 'rgba(90,110,220,.7)' : 'rgba(240,240,255,.8)'; g.fillRect(s() * W, s() * H, 3, 3); }
  bar5(g, f, true);
  // the moon and the cloud are now made of code
  const [dx, dy] = kf([[322, 0, 0], [326, -10, -16], [328, -40, -24], [330, -90, -42], [332, -160, -60]], f), str = CONTENT.code, r = rng(17 + (f >> 2)); g.font = 'bold 31px Consolas, "JetBrains Mono", monospace'; g.textBaseline = 'middle';
  for (let j = 0; j < 22; j++) {
    const y = 170 + j * 35.6, off = (j * 13) % str.length; for (let i = 0; i < 54; i++) {
      const x = 1000 + i * 18, moon = Math.hypot(x - 1252, (y - 290) * 1.02) < 158, cl = y > 290 && x > 1360 + Math.max(0, y - 560) * .5 - (y < 420 ? 40 : 0) && x < 1480 + (y - 290) * 1.6 && y < 800;
      if (!moon && !cl) continue; const ch = str[(i + off) % str.length]; if (ch === ' ') continue; const n = r();
      g.fillStyle = moon ? (n < .12 ? OR[4] : n > .9 ? OR[1] : OR[3]) : y > 590 && y < 660 && n < .5 ? '#eef4ff' : n < .35 ? BL[4] : n < .75 ? BL[3] : '#2437c8'; g.fillText(ch, x + dx, y + dy);
    }
  }
}
function bits6(g, f) {
  const r = rng(77), [bx, by] = kf(BAR5, f), t = (f - 316) / 2;
  for (let i = 0; i < 54; i++) { const a = r() * 6.283, d = (46 + r() * 130) * Math.pow(t, .72) * 1.25, s = [6, 12, 12, 18, 18, 30][r() * 6 | 0], c = [WH, WH, GR[5], BL[4], OR[2]][r() * 5 | 0], x = bx + Math.cos(a) * d * 1.5, y = by + Math.sin(a) * d * .95; if (f > 328 && i % 2) continue; fill(g, [rectC(Math.round(x / 6) * 6, Math.round(y / 6) * 6, s * .8, s * .8)], c); }
}
const PX_LETTER = { m: ['11011', '11111', '10101', '10101', '10101', '10101'], o: ['01110', '11011', '10001', '10001', '11011', '01110'], d: ['00001', '00001', '01111', '10001', '10001', '10001', '10011', '01101'], e: ['01110', '10001', '11111', '10000', '10001', '01110'] };
// letter (or null = block cursor), centre x, y, pixel size (or cursor w), rotation (or cursor h)
const PX_WORD = { 320: [[null, 704, 696, 60, 164]], 322: [['d', 428, 520, 22, -4], ['e', 566, 530, 22, -28], [null, 686, 604, 108, 170]], 324: [['m', 88, 528, 22, 3], ['o', 214, 476, 22, 8], ['d', 360, 470, 22, -3], ['e', 506, 466, 22, -28], [null, 634, 536, 116, 182]], 326: [['o', 72, 460, 25, 10], ['d', 240, 460, 25, -3], ['e', 404, 460, 25, -18], [null, 554, 552, 132, 208]], 328: [['d', 40, 470, 31, -2], ['e', 218, 484, 31, -20], [null, 399, 545, 162, 254]], 330: [[null, 114, 538, 228, 347]], 332: [[null, -260, 530, 320, 470]] };
function pixelWord(g, f) {
  for (const [ch, x, y, u, r] of PX_WORD[f] || []) { if (!ch) { fill(g, [rectC(x - u / 2, y - r / 2, u, r)], GR[5]); continue; } const G0 = PX_LETTER[ch], M = place(2.5, G0.length / 2, x, y, u, u, r); G0.forEach((row, j) => [...row].forEach((v, i) => v === '1' && fill(g, [tp(M, rectC(i - .02, j - .02, 1.04, 1.04))], GR[5]))); }
}
function ringWipe(q, f) { // circular pixel wipe from the lake into the code world
  const [bx, by, s] = kf(BAR5, f), v0 = kf(WIPE6, f), R = Array.isArray(v0) ? v0[0] : v0, d = mk(W, H), u = d.getContext('2d'); codeWorld(u, f); pixelWord(u, f);
  if (f > 324) return void q.drawImage(d, 0, 0);
  const K = (x, y) => R - Math.hypot(x - bx, y - by + 20), w = mk(W, H), v = w.getContext('2d');
  if (f === 324) q.drawImage(d, 0, 0); else reveal(q, d, ditherMask((x, y) => clamp((K(x, y) - 40) / 60 + .5), 12));
  v.fillStyle = '#54bcf4'; v.fillRect(0, 0, W, H); reveal(q, w, ditherMask((x, y) => { const k = K(x, y); return k < 60 || k > 230 ? 0 : (1 - (k - 60) / 170) * .75; }, 12)); if (f === 324) { bar5(q, f, true); pixelWord(q, f); return; } // only the blue edge of the ring is left
  v.fillStyle = WH; v.fillRect(0, 0, W, H); reveal(q, w, ditherMask((x, y) => { const k = K(x, y); return k < -60 ? 0 : k < 0 ? (k + 60) / 75 : k < 92 ? 1.1 : k < 150 ? (150 - k) / 75 : 0; }, 12));
  // the bar lies over the ring and switches from paper to code along a stepped edge
  const cut = { 320: 716, 322: 336 }[f], inBar = PILL.map(barMap(f)), all = mk(W, H), a = all.getContext('2d'); const lit = mk(W, H), l = lit.getContext('2d'); lake5(l, f); bar5(l, f, false); a.save(); trace(a, [hull(inBar.concat(inBar.map(p => [p[0] + 60 * s, p[1] + 74 * s])))]); a.clip(); a.drawImage(d, 0, 0); a.restore();
  const st = rng(6); q.save(); trace(q, [hull(inBar.concat(inBar.map(p => [p[0] + 60 * s, p[1] + 74 * s])))]); q.clip(); q.beginPath(); q.rect(0, 0, cut, H); q.clip(); q.drawImage(lit, 0, 0); q.restore(); q.save(); q.beginPath(); for (let y = 0; y < H; y += 24) q.rect(cut + Math.round((st() - .5) * 4) * 12, y, W, 24); q.clip(); q.drawImage(all, 0, 0); q.restore();
}
function portal(q, f) {
  const [x, y, R] = PORT6[f], d = mk(W, H), D = (a, b) => Math.hypot(a - x, b - y), c = 12, w = mk(W, H), v = w.getContext('2d'), th = Math.min(64, R * .36), dq = d.getContext('2d'); dq.fillStyle = lin(dq, 0, y - R, 0, y + R, [[0, '#1c1665'], [.3, '#190d37'], [.8, HZ[0]], [1, HZ[0]]]); dq.fillRect(0, 0, W, H); trainScene(dq, f, { view: PTRAIN[f] });
  if (f >= 326) { v.fillStyle = GR[5]; v.fillRect(0, 0, W, H); reveal(q, w, ditherMask((a, b) => { const k = D(a, b) - R; return k < 0 || k > 70 ? 0 : (1 - k / 70) * .8; }, c)); }
  v.fillStyle = WH; v.fillRect(0, 0, W, H); reveal(q, d, ditherMask((a, b) => clamp((R - th * .5 - D(a, b)) / 8), c));
  reveal(q, w, ditherMask((a, b) => { const k = R - D(a, b); return k < -16 ? 0 : k < 0 ? .6 : k < th ? 1.1 : k < th + 34 ? .5 * (1 - (k - th) / 34) + .1 : 0; }, c));
}
function streaks5(q, f) {
  const r = rng(f), [bx, by] = kf(BAR5, f);
  for (let i = 0; i < 16; i++) { const a = r() * 6.283, d = 700 + r() * 700, L = 120 + r() * 320, x = Math.cos(a), y = Math.sin(a) * .7; q.globalAlpha = .35 + r() * .5; fill(q, [[[bx + x * d, by + y * d], [bx + x * (d + L) - y * 2.5, by + y * (d + L) + x * 2.5], [bx + x * (d + L) + y * 2.5, by + y * (d + L) - x * 2.5]]], '#dfe9ff'); } q.globalAlpha = 1;
}
SCENES.push({
  id: 'S5', name: 'Typed prompt and portal', from: 280, to: 333, draw(g, f) {
    const main = mk(W, H), q = main.getContext('2d'), b = T.ball[f], RIM = { rim: '#3a1a6e' };
    if (f < 324) {
      lake5(q, f); if (f >= 306 && f <= 316) streaks5(q, f); bar5(q, f, false);
      if (b && f < 310) { if (f < 292) heroBall(q, b, T.eyes[f], RIM); else { // from f292 the ball sits inside a black ring, 10 px thick
        fill(q, [ellC(b[0], b[1], b[2], b[3], 60)], INK); if (f < 296) { fill(q, [ellC(b[0], b[1], b[2] * .935, b[3] * .97, 60)], WH); } heroBall(q, [b[0], b[1], b[2] * (f < 296 ? .885 : .91), b[3] * (f < 296 ? .975 : .91), 0], T.eyes[f], RIM); } }
    }
    if (f >= 320) ringWipe(q, f);
    if (f >= 318 && f <= 326) greenButton(q, f);
    if (f >= 318) bits6(q, f);
    if (PORT6[f]) portal(q, f);
    if (b && f >= 322) heroBall(q, b, T.eyes[f], RIM);
    const h = { 318: [1142, 716, 21, -9], 320: [1106, 684, 20, -11] }[f] || HANDS.s5[f]; if (h) hand(q, h[0], h[1], h[2], h[3], { shadow: { solid: [20, 18, 'rgba(4,5,13,.55)'] } });
    if (f < 290) { const x0 = { 280: 1536, 282: 1008, 284: 480, 286: -20, 288: -300 }[f]; reveal(g, main, ditherMask((x, y) => clamp((x - x0) / 400), 12)); } else g.drawImage(main, 0, 0);
    grain(g, f, { n: 70, col: 'rgba(215,225,255,.7)' });
  }
});
