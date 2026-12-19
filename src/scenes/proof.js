// Proof scene, 168 frames (7 s). New subject, built only from the rules in MOTION_SYSTEM.md. Rule numbers are in the comments.
'use strict';
const PROOF_TEXT = { left: 'BAKE', right: 'BREAD', big: 'HOT', small: ['BY', 'SUNRISE'] };
const PT = { ding: 10, hero: 12, w1: 16, w2: 22, dive: 68, through: 86, land: 92, big: 98, s0: 106, s1: 110, row: 118, sun: [124, 146], end: 167 };
const POP_PIXEL = [1.38, .89, 1.08, 1], POP_PAPER = [.3, .8, 1.2, 1.12, 1.02, .97, .98, 1]; // tokens, one value per drawing
const popAt = (keys, f, f0) => f < f0 ? 0 : keys[Math.min(keys.length - 1, (f - f0) >> 1)];
function bez(x1, y1, x2, y2) { const B = (a, b, t) => 3 * a * t * (1 - t) ** 2 + 3 * b * t * t * (1 - t) + t ** 3; return u => { u = clamp(u); let a = 0, b = 1; for (let i = 0; i < 30; i++) { const m = (a + b) / 2; if (B(x1, x2, m) < u) a = m; else b = m; } return B(y1, y2, (a + b) / 2); }; }
const LEAVE = bez(.76, .06, .82, .67), GLIDE = bez(.45, .1, .55, 1.06), SH_BLUE = { solid: [40, 44, '#1211b6'], hatch: [56, 60, '#1211b6'], gap: 11, lw: 6 };

// ---- paper look (f0-84): blue set, oven, loaves, two-part title ----
const loafC = (w, h) => { const o = []; for (let i = 0; i <= 20; i++) { const a = Math.PI + i / 20 * Math.PI; o.push([Math.cos(a) * w / 2, Math.sin(a) * h * .62 + h * .08]); } o.push([w * .47, h * .42], [w * .4, h * .5], [-w * .4, h * .5], [-w * .47, h * .42]); return o; };
function loafPaper(g, x, y, w, rot, s) { if (!s) return; const h = w * .62, M = place(0, 0, x, y, s, s, rot), c = [tp(M, loafC(w, h))], dir = x < 960 ? -1 : 1; withShadow(g, { solid: [26, 30, '#1211b6'], hatch: [38, 42, '#1211b6'], gap: 11, lw: 5 }, q => { extrude(q, c, [dir * w * .1 * s, w * .13 * s], INK, { steps: 10, lw: 8 }); stroke(q, c, INK, 9); fill(q, c, OR[2]); fill(q, [tp(M, rrectC(-w * .42, h * .3, w * .84, h * .16, 8))], OR[4]); for (const k of [-.24, 0, .24]) stroke(q, [tp(M, [[k * w - w * .05, -h * .3], [k * w + w * .05, h * .02]])], OR[5], 11 * s, false); }); }
function eggPaper(g, x, y, r, rot, s) { if (!s) return; const c = [ellC(x, y, r * s, r * 1.28 * s, 40, rot)]; withShadow(g, { solid: [22, 26, '#1211b6'], hatch: [32, 36, '#1211b6'], gap: 11, lw: 5 }, q => { extrude(q, c, [(x < 960 ? -1 : 1) * r * .24, r * .3], INK, { steps: 8, lw: 7 }); stroke(q, c, INK, 8); fill(q, c, WH); }); }
function setBlue(g) {
  g.fillStyle = BL[3]; g.fillRect(-900, -900, 3800, 2400); // ground, one hue family
  for (let i = -7; i <= 7; i++) if (i & 1) fill(g, [[[960 + i * 128 - 64, -900], [960 + i * 128 + 64, -900], [960 + i * 128 + 64, 760], [960 + i * 128 - 64, 760]]], '#1b90f5');
  halftone(g, [rectC(-400, -300, 2720, 1060)], BL[4], 27, (x, y) => clamp(.12 + .5 * Math.hypot((x - 960) / 960, (y - 560) / 620) ** 1.5, .1, .62)); // dots grow to the corners
  fill(g, [rectC(-900, 742, 3800, 22)], INK); fill(g, [rectC(-900, 748, 3800, 12)], WH);
  fill(g, [rectC(-900, 764, 3800, 900)], BL[2]); // floor, its lines meet behind the hero
  for (let j = 0; j < 6; j++) { const y0 = 764 + 36 * (2 ** (j * .62) - 1) * 1.55, y1 = 764 + 36 * (2 ** ((j + 1) * .62) - 1) * 1.55; for (let i = -14; i < 14; i++) if ((i + j) & 1) { const X = (k, y) => 960 + k * (y - 500) * .62; fill(g, [[[X(i, y0), y0], [X(i + 1, y0), y0], [X(i + 1, y1), y1], [X(i, y1), y1]]], BL[4]); } }
}
const OV = { x: 660, y: 606, w: 600, h: 470, win: [752, 728, 416, 234] };
function oven(g, f, pic) {
  const rock = f < PT.ding ? [2, -2, 2.6, -2.6, 3][(f >> 1) % 5] * .55 : [-2.4, 1.6, -.7, 0][Math.min(3, (f - PT.ding) >> 1)], grow = kf([[0, 1], [PT.ding, 1.02], [PT.ding + 2, 1.07], [PT.ding + 4, .97], [PT.ding + 8, 1]], f), R = place(960, 1076, 960, 1076, grow, grow, rock), k = 1 - GLIDE((f - PT.dive) / 14), X0 = OV.x, X1 = OV.x + OV.w, Y0 = OV.y, Y1 = OV.y + OV.h; // composition rule 9: turned until the dive
  const Q = quadM([[X0, Y0 - 4 * k], [X1 - 46 * k, Y0 + 30 * k], [X1 - 46 * k, Y1 - 34 * k], [X0, Y1 + 14 * k]]), M = R, t = p => tp(R, p.map(([x, y]) => ap(Q, [(x - X0) / OV.w, (y - Y0) / OV.h]))), body = [t(rrectC(OV.x, OV.y, OV.w, OV.h, 8))], vec = [lerp(60, 104, k), lerp(34, -44, k)];
  withShadow(g, SH_BLUE, q => {
    extrude(q, body, vec, INK, { steps: 22, lw: 12 }); if (k > .3) { const [a, b] = [t([[X0 + 8, Y0]])[0], t([[X1 - 8, Y0]])[0]], top = [a, b, [b[0] + vec[0] * .9, b[1] + vec[1] * .9], [a[0] + vec[0] * .9, a[1] + vec[1] * .9]]; fill(q, [top], BL[5]); stroke(q, [top], INK, 9); for (let i = 0; i < 4; i++) { const u = b[0] + vec[0] * (.35 + i * .16), y = b[1] + vec[1] * (.35 + i * .16); line(q, [[u, y + 250], [u, y + 360]], BL[4], 5); } } stroke(q, body, INK, 15); fill(q, body, WH);
    line(q, t([[OV.x, 706], [OV.x + OV.w, 706]]), INK, 8);
    for (let i = 0; i < 4; i++) { const x = 730 + i * 92; fill(q, [t(ellC(x, 657, 27, 27, 30))], INK); fill(q, [t(ellC(x - 2, 654, 20, 20, 30))], i === 3 ? OR[2] : BL[4]); line(q, t([[x - 2, 654], [x - 2 + (i - 1.5) * 8, 638]]), INK, 6); }
    fill(q, [t(rrectC(1080, 636, 130, 42, 6))], INK); for (let i = 0; i < 4; i++) fill(q, [t(rectC(1094 + i * 28, 646, 17, 22))], f < PT.ding ? GR[5] : OR[3]);
    const [wx, wy, ww, wh] = OV.win; fill(q, [t(rrectC(wx - 22, wy - 14, ww + 44, wh + 34, 38))], INK); line(q, t([[wx + 20, wy + wh + 46], [wx + ww - 20, wy + wh + 46]]), OR[2], 22, 'round');
    q.save(); trace(q, [t(rrectC(wx, wy, ww, wh, 30))]); q.clip(); const [a, b, d] = t([[wx, wy], [wx + ww, wy], [wx, wy + wh]]); q.transform((b[0] - a[0]) / W, (b[1] - a[1]) / W, (d[0] - a[0]) / H, (d[1] - a[1]) / H, a[0], a[1]); q.drawImage(pic, -4, -4, W + 8, H + 30); q.restore(); // the next scene is already in the window
  });
}
// rest boxes: heights vary 1.3 : 1, turned 3-8 degrees, baseline rises outwards; the gap for the hero is 27 % W
const TITLE_L = [[168, 262, 176, 286, -7], [342, 282, 178, 262, 4], [512, 290, 160, 244, -4], [654, 306, 132, 222, 5]], TITLE_R = [[1255, 306, 121, 222, -5], [1376, 292, 127, 240, 4], [1495, 290, 120, 232, -3], [1614, 276, 136, 262, 5], [1745, 258, 138, 288, 7]];
function paperTitle(g, f) {
  const list = []; for (const [str, R, f0] of [[PROOF_TEXT.left, TITLE_L, PT.w1], [PROOF_TEXT.right, TITLE_R, PT.w2]]) [...str].forEach((ch, i) => {
    const order = R === TITLE_L ? str.length - 1 - i : i, a = f0 + order * 2, s = popAt(POP_PAPER, f, a); if (!s || !R[i]) return; const k = [.35, .8, 1.02, 1][Math.min(3, (f - a) >> 1)], [x, y, w, h, r] = R[i], tw = [38, 18, 6, 0][Math.min(3, (f - a) >> 1)] * (i & 1 ? 1 : -1);
    const X = lerp(960, x, k), Y = lerp(640, y, k), c = Math.cos(rad(r + tw)), n = Math.sin(rad(r + tw)); list.push({ cs: glyphC(GLYPHS.x8[ch].c, [X, Y, w * s * c, -h * s * n, w * s * n, h * s * c]) });
  });
  if (list.length) letters3D(g, list, [960, 660], .15, { edge: 13, shadow: { solid: [34, 38, '#1211b6'], hatch: [50, 54, '#1211b6'], gap: 11, lw: 6 } });
}
const PROPS_A = [['loaf', 262, 830, 236, -14], ['egg', 520, 880, 46, 18], ['loaf', 452, 1010, 150, 12], ['egg', 98, 1006, 40, -25], ['loaf', 1650, 842, 220, 13], ['egg', 1420, 846, 42, -16], ['loaf', 1470, 1012, 158, -10], ['egg', 1846, 1010, 48, 24]];

// hero: x, y, half width, half height, look x, look y (volume kept)
const HERO_A = [[12, 960, 640, 96, 150, 0, -.2], [14, 960, 470, 104, 148, 0, -.25], [16, 960, 398, 118, 130, 0, -.1], [18, 960, 420, 122, 126, 0, .1], [20, 960, 520, 146, 98, 0, .2], [22, 960, 478, 118, 132, 0, 0], [24, 960, 490, 127, 122, -.25, 0], [26, 960, 486, 125, 124, -.35, 0], [30, 960, 478, 125, 124, -.35, 0], [32, 960, 476, 125, 124, .35, 0], [40, 960, 486, 125, 124, .35, 0], [46, 960, 476, 125, 124, 0, 0], [58, 960, 487, 125, 124, 0, .05], [62, 960, 494, 136, 112, 0, .2], [64, 960, 512, 152, 92, 0, .25], [66, 960, 430, 104, 150, 0, -.2], [70, 960, 322, 112, 136, 0, 0], [74, 960, 300, 112, 120, 0, .2], [78, 960, 344, 100, 108, 0, .25], [82, 960, 420, 88, 98, 0, .25], [84, 960, 452, 82, 92, 0, .25]];
const HERO_B = [[86, 1040, 486, 80, 94, .1, .25], [88, 1150, 570, 84, 110, .1, .25], [90, 1270, 720, 92, 130, 0, .25], [92, 1350, 944, 154, 84, 0, .2], [94, 1360, 862, 104, 138, 0, 0], [96, 1360, 896, 122, 116, -.15, -.2], [98, 1360, 900, 119, 119, -.25, -.3], [114, 1360, 888, 119, 119, -.25, -.3], [118, 1360, 896, 119, 119, -.42, 0], [132, 1360, 888, 119, 119, -.3, 0], [142, 1360, 898, 119, 119, .2, -.35], [154, 1360, 888, 119, 119, .2, -.35], [167, 1360, 896, 119, 119, .2, -.35]];
function hero(g, K, f, rim) { const [x, y, rx, ry, lx, ly] = kf(K, f), blink = f === 56 || f === 134, r = Math.min(rx, ry), e = r * .31, w = r * .31; if (blink) { heroBall(g, [x, y, rx, ry, 0], null, { rim, rimAngle: f < 86 ? 62 : 110 }); for (const s of [-1, 1]) fill(g, [rrectC(x + lx * rx + s * rx * .27 - w * .62, y + ly * ry - ry * .06 - 5, w * 1.24, 10, 5)], WH); return; } heroBall(g, [x, y, rx, ry, 0], [-1, 1].map(s => [x + lx * rx + s * rx * .27, y + ly * ry - ry * .06, blink ? e * .18 : e, w, 78]).map(v => v), { rim, rimAngle: f < 86 ? 62 : 110 }); }

function paperScene(g, f, pic) {
  const flash = f === PT.ding; setBlue(g); if (flash) { g.globalAlpha = .55; g.fillStyle = WH; g.fillRect(-900, -900, 3800, 2400); g.globalAlpha = 1; }
  twoPass(g, g => {
    paperTitle(g, f);
    if (f >= PT.hero && f < 20) hero(g, HERO_A, f, '#10243f'); // comes up behind the oven
    oven(g, f, pic);
    PROPS_A.forEach(([k, x, y, w, r], i) => { const a = PT.hero + 2 + i * 2, s = popAt(POP_PIXEL, f, a), d = Math.max(0, f - a) * .28 * (i & 1 ? 1 : -1); (k === 'loaf' ? loafPaper : eggPaper)(g, x + d, y, w, r + d * .3, s); });
  });
  const b = f - PT.ding; if (b >= 0 && b < 6) { const R = [300, 172, 82][b >> 1]; withShadow(g, SH_BLUE, q => { fill(q, [starC(1215, 600, 13, R * 1.1, R * .62, 8)], INK); fill(q, [starC(1215, 600, 13, R, R * .55, 8)], WH); fill(q, [starC(1215, 600, 13, R * .55, R * .3, 20)], OR[2]); }); }
}

// ---- pixel look (f86-167): violet bakery counter before sunrise ----
const PAL_P = [...PU, ...HZ, ...OR, '#1c1665', '#2c2a9c', '#04050d', WH];
function loafPixel(q, x, y, w) { const h = w * .62, M = place(0, 0, x, y, 1, 1, 0), c = [tp(M, loafC(w, h))]; fill(q, [tp(place(0, 0, x + w * .05, y - w * .035, 1, 1, 0), loafC(w, h))], OR[5]); fill(q, [tp(place(0, 0, x - w * .04, y + w * .05, 1, 1, 0), loafC(w, h))], OR[0]); fill(q, c, OR[2]); q.save(); trace(q, c); q.clip(); fill(q, [rectC(x - w / 2, y + h * .08, w, h)], OR[1]); fill(q, [rectC(x - w / 2, y + h * .36, w, h)], OR[0]); q.restore(); for (const k of [-.24, 0, .24]) line(q, [[x + k * w - w * .05, y - h * .34], [x + k * w + w * .06, y]], OR[4], Math.max(4, w * .06)); }
function pixelScene(g, f) {
  const sx = 1560, sy = lerp(650, 440, GLIDE((f - PT.sun[0]) / (PT.sun[1] - PT.sun[0]))), hz = 600, hop = i => { const a = f - PT.row - i * 4; return a < 0 || a > 8 ? 0 : [26, 52, 30, 0, -4][a >> 1]; };
  pixels(g, PAL_P, q => {
    q.fillStyle = lin(q, 0, 0, 0, hz, [[0, PU[0]], [.28, PU[1]], [.46, PU[3]], [.64, PU[4]], [.8, OR[1]], [.92, OR[2]], [1, OR[3]]]); q.fillRect(0, 0, W, hz);
    q.fillStyle = radg(q, sx, sy, 620, [[0, 'rgba(255,230,201,.9)'], [.3, 'rgba(254,153,76,.75)'], [.7, 'rgba(235,92,5,.25)'], [1, 'rgba(235,92,5,0)']]); q.fillRect(900, 0, 1100, hz);
    fill(q, [ellC(sx, sy, 138, 138, 60)], OR[3]); fill(q, [ellC(sx - 12, sy - 12, 120, 118, 60)], OR[5]); fill(q, [ellC(sx, sy + 40, 104, 74, 60)], OR[4]);
    // roofs on the horizon, one depth cue
    const r = rng(5); for (let x = -40; x < W; ) { const w = 70 + r() * 110, h = 30 + r() * 90; { fill(q, [rectC(x, hz - h, w, h + 4)], PU[1]); fill(q, [rectC(x + w * .6, hz - h - 22, 16, 26)], PU[1]); for (let k = 0; k < 3; k++) if (r() < .5) fill(q, [rectC(x + 14 + k * 24, hz - h + 16, 12, 14)], OR[3]); } x += w + 6; }
    // counter in perspective, lines meet behind the hero
    fill(q, [rectC(0, hz, W, H - hz)], HZ[0]); for (let j = 0; j < 9; j++) { const y = k => hz + 8 * (1.62 ** k - 1) * 1.6, y0 = y(j), y1 = y(j + 1), X = (k, v) => 960 + k * (v - 560) * .62; for (let i = -24; i < 24; i++) fill(q, [[[X(i, y0), y0], [X(i + 1, y0), y0], [X(i + 1, y1), y1], [X(i, y1), y1]]], (i + j) & 1 ? PU[1] : Math.abs(i) < 3 ? HZ[2] : HZ[1]); }
    q.fillStyle = radg(q, sx - 60, hz + 40, 900, [[0, 'rgba(254,153,76,.75)'], [.25, 'rgba(183,178,237,.55)'], [.6, 'rgba(143,133,220,.25)'], [1, 'rgba(143,133,220,0)']]); q.fillRect(0, hz, W, H - hz); q.fillStyle = lin(q, 0, 820, 0, H, [[0, 'rgba(14,7,45,0)'], [1, 'rgba(14,7,45,.75)']]); q.fillRect(0, 820, W, 260); // light pool, dark near edge
    fill(q, [rectC(0, hz, W, 8)], OR[3]);
    const cast = (x, y, w, h) => { const dx = (x - sx) * .55, n = clamp((y - hz) / 300, .15, 1) * h * 1.5; fill(q, [[[x - w * .5, y], [x + w * .5, y], [x + w * .62 + dx * n / 300, y + n], [x - w * .62 + dx * n / 300, y + n]]], PU[0]); }; // composition rule 11
    // rows of loaves, far to near; the near row is the repeater
    for (const [y, w, gap, n] of [[640, 64, 92, 9], [704, 98, 146, 6]]) for (let i = 0; i < n; i++) for (const s of [-1, 1]) { const x = 960 + s * (190 * (w / 64) * .72 + i * gap); if (x < -80 || x > W + 80) continue; cast(x, y + w * .26, w, w * .8); loafPixel(q, x, y, w); }
    for (let i = 0; i < 6; i++) { const x = 60 + i * 196, y = 868 - hop(i); cast(x - hop(i) * .6, 908 + hop(i) * .3, 160, 100); loafPixel(q, x, y, 168); if (hop(i)) for (const k of [-40, 0, 40]) fill(q, [rectC(x + k, y - 120 - (f % 4) * 6, 12, 28)], PU[7]); }
    const b = kf(HERO_B, f), up = clamp((1010 - b[1]) / 500); cast(b[0], 1000, b[2] * 1.7 * (1 - up * .5), 110);
  });
  const s = rng(12); for (let i = 0; i < 46; i++) { const x = (s() * 480 | 0) * 4, y = (s() * 90 | 0) * 4; if (((f >> 1) + i) % 9) { g.fillStyle = i % 6 ? PU[7] : OR[4]; g.fillRect(x, y, 4, 4); } }
}
// a soft mask turned into 4 px cells with the dither matrix
function pixelGlow(g, lay, col) { const c = mk(W / 4, H / 4), q = c.getContext('2d', { willReadFrequently: true }); q.drawImage(lay, 0, 0, W / 4, H / 4); const d = q.getImageData(0, 0, c.width, c.height), [r, v, b] = hex(col), n = BAYER.length; for (let i = 0; i < d.data.length; i += 4) { const x = (i / 4) % c.width, y = i / 4 / c.width | 0, t = BAYER[y % n][x % n]; d.data[i + 3] = d.data[i + 3] / 255 > t ? 255 : 0; d.data[i] = r; d.data[i + 1] = v; d.data[i + 2] = b; } q.putImageData(d, 0, 0); g.imageSmoothingEnabled = false; g.drawImage(c, 0, 0, W, H); g.imageSmoothingEnabled = true; }
// block title: letters touch, one letter 1.35 x, sides in the colour of the set, no ink
function blockWord(g, str, f, f0, x0, x1, y0, y1, big, side, hot) {
  const n = str.length, wd = [...str].map(c => c === 'I' ? .55 : c === 'M' || c === 'W' ? 1.3 : 1), sum = wd.reduce((a, b) => a + b), L = []; let x = x0;
  [...str].forEach((ch, i) => { const w = (x1 - x0) * wd[i] / sum, b = i === big ? [.16, .16] : [0, 0], h = y1 - y0, sk = h * .05, up = [0, .05, -.02, .04, 0, .06, -.02][i % 7] * h, a = f0 + (i & 1) * 2, s = popAt(POP_PIXEL, f, a), q = [[x + sk + 3, y0 - b[0] * h + up], [x + w + sk - 3, y0 - b[0] * h - up * .6], [x + w - sk - 3, y1 + b[1] * h + up * .4], [x - sk + 3, y1 + b[1] * h]]; x += w; if (s) L.push(BLK[ch].map(c => { const M = quadM(q), cx = (q[0][0] + q[2][0]) / 2, cy = (q[0][1] + q[2][1]) / 2; return roundC(tp(M, c).map(([u, v]) => [cx + (u - cx) * s, cy + (v - cy) * s]), 5); })); });
  if (!L.length) return; const d = (y1 - y0) * .12 + 4, glow = hot ? PU[0] : PU[4];
  const lay = mk(W, H), q = lay.getContext('2d'); q.filter = 'blur(16px)'; for (const c of L) stroke(q, c, glow, hot ? 40 : 30); q.filter = 'none'; pixelGlow(g, lay, glow); // glow in cells of the set
  const cut = pixels(null, null, q => { for (const c of L) extrude(q, c, [-d * .55, d], side, { steps: 8, lw: 6 }); }); g.imageSmoothingEnabled = false; g.drawImage(cut, 0, 0, W, H); g.imageSmoothingEnabled = true;
  if (!hot) { for (const c of L) fill(g, c, WH); return; } const face = pixels(null, null, q => { q.fillStyle = lin(q, 0, y0, 0, y1, [[0, OR[4]], [.45, OR[3]], [1, OR[2]]]); q.fillRect(0, 0, W, H); }); dither(face, [OR[2], OR[3], OR[4]], x0 / 4 - 20 | 0, y0 / 4 - 12 | 0, (x1 - x0) / 4 + 40 | 0, (y1 - y0) / 4 + 24 | 0); for (const c of L) { g.save(); trace(g, c); g.clip('evenodd'); g.imageSmoothingEnabled = false; g.drawImage(face, 0, 0, W, H); g.restore(); }
}
const PROOF = {
  id: 'PROOF', name: 'Bread, built from the rules', from: 0, to: PT.end, draw(g, f) {
    if (f < PT.through) {
      const pic = mk(W, H); pixelScene(pic.getContext('2d'), PT.through); const u = LEAVE((f - PT.dive) / (PT.through - PT.dive)), zm = W / OV.win[2], z = Math.exp(Math.log(zm) * u), t = (z - 1) / (zm - 1), cy = OV.win[1] + OV.win[3] / 2; // leave, on the log of the scale
      const c = mk(W, H), q = c.getContext('2d'); q.save(); if (z > 1) { q.translate(960, lerp(cy, 540, t)); q.scale(z, z); q.translate(-960, -cy); } paperScene(q, f, pic); q.restore(); g.drawImage(c, 0, 0);
      if (f >= 20) hero(g, HERO_A, f, '#10243f');
    } else {
      const sh = f === PT.land || f === PT.big ? 8 : 0; g.save(); g.translate(0, sh); pixelScene(g, f); // one drawing of shake on a landing
      blockWord(g, PROOF_TEXT.small[1], f, PT.s1, 452, 1216, 366, 476, 3, OR[1], true); blockWord(g, PROOF_TEXT.big, f, PT.big, 452, 1010, 76, 300, 1, PU[5]); blockWord(g, PROOF_TEXT.small[0], f, PT.s0, 1046, 1206, 240, 312, 0, PU[5]);
      hero(g, HERO_B, f, '#27183b'); if (f >= PT.land && f < PT.land + 6) { const k = (f - PT.land) / 2; for (const s of [-1, 1]) for (let i = 0; i < 5; i++) { const n = 20 - k * 4 - i * 2, x = 1350 + s * (170 + i * 26 + k * 34), y = 1012 - i * (14 + k * 8); g.fillStyle = [PU[7], PU[6], OR[5]][i % 3]; g.fillRect(Math.round(x / 4) * 4, Math.round(y / 4) * 4, n, n); } } g.restore();
    }
    grain(g, f, { n: 60 });
  }
};
