// 20 s ad, 24 fps on twos. Looks: orange paper (idea), blue paper (build), purple pixels (launch, dawn), logo.
'use strict';
const AD = { frames: 480, hold: 2 };
const POP = [.3, .8, 1.2, 1.12, 1.02, .97, .98, 1];
const popAt = (f, f0, keys = POP) => f < f0 ? 0 : keys[Math.min(keys.length - 1, (f - f0) >> 1)];
const eo = t => 1 - (1 - clamp(t)) ** 3;
const PAL = [...PU, ...HZ, ...OR, ...GR.slice(1, 6), INK, WH];
const SH_O = { solid: [34, 38, OR[1]], hatch: [48, 52, OR[1]], gap: 11, lw: 6 }, SH_B = { solid: [40, 44, '#1211b6'], hatch: [56, 60, '#1211b6'], gap: 11, lw: 6 }, SH_P = { solid: [30, 34, PU[1]], hatch: [42, 46, PU[1]], gap: 11, lw: 6 };

// ---- shared pieces ----
function word(g, str, cx, cy, size, f, f0, o = {}) { // 3D block word that pops in on a token curve
  const k = popAt(f, f0, o.keys); if (!k) return; const cs = textC(str, 'x8', size, o.track ?? .03), [a, b, c, d] = bbox(o.full ? textC(o.full, 'x8', size, o.track ?? .03) : cs);
  const M = place((a + c) / 2, (b + d) / 2, cx, cy, k, k, o.rot || 0), P = cs.map(ct => tp(M, ct)); P.nz = true; const vec = [(o.dx ?? .05) * size * k, (o.dy ?? .07) * size * k];
  withShadow(g, o.shadow, q => { extrude(q, P, vec, o.side || INK, { steps: 12, lw: size * .03, edge: INK, edgeW: size * .05 }); stroke(q, P, INK, size * .045); fill(q, P, o.col || WH); });
}
function ball(g, x, y, r, o = {}) { // the hero. o.sq 0..1 squash, o.look [dx,dy], o.eye scale
  const sq = o.sq || 0, rx = r * (1 + .22 * sq), ry = r * (1 - .28 * sq), L = o.look || [0, 0], e = r * (o.eye ?? .27);
  if (o.shadow) { g.fillStyle = 'rgba(0,0,0,.28)'; g.beginPath(); g.ellipse(x + 20, o.shadow, rx * .95, r * .16, 0, 0, 7); g.fill(); }
  heroBall(g, [x, y, rx, ry, 0], [[x - r * .3 + L[0] * r, y - r * .1 + L[1] * r, e * .8, e, 0], [x + r * .3 + L[0] * r, y - r * .1 + L[1] * r, e * .8, e, 0]], { rim: '#2a1640' });
}
function bgPaper(g, f, base, dot, floor, y0 = 800) {
  g.fillStyle = base; g.fillRect(0, 0, W, H);
  for (let i = 0; i < 28; i += 2) { const a = i / 28 * 2 * Math.PI, b = (i + 1) / 28 * 2 * Math.PI; fill(g, [[[960, 520], [960 + 2800 * Math.cos(a), 520 + 2800 * Math.sin(a)], [960 + 2800 * Math.cos(b), 520 + 2800 * Math.sin(b)]]], mix(base, '#ffffff', .07)); }
  halftone(g, [rectC(0, 0, W, y0)], dot, 27, (x, y) => clamp(.1 + .55 * Math.hypot((x - 960) / 960, (y - 520) / 620) ** 1.5, .1, .62));
  fill(g, [rectC(0, y0, W, H - y0)], floor); fill(g, [rectC(0, y0 - 6, W, 14)], INK); fill(g, [rectC(0, y0 + 8, W, 8)], WH);
}
function swipe(g, f, f0, col) { // a colour panel crosses the frame left to right between f0 and f0+12
  const p = (f - f0) / 12; if (p < 0 || p > 1) return; const a = p < .5 ? 0 : (p - .5) * 2 * W, b = p < .5 ? p * 2 * W : W; fill(g, [[[a, 0], [b + 90, 0], [b, H], [a - 90, H]]], col); line(g, [[b + 90, 0], [b, H]], INK, 14);
}
function burst(g, x, y, k, cols) { if (k < 0 || k > 5) return; fill(g, [starC(x, y, 11, 130 + k * 70, 55 + k * 18, k * 9, 1, .25, 3 + k)], cols[0]); stroke(g, [starC(x, y, 11, 130 + k * 70, 55 + k * 18, k * 9, 1, .25, 3 + k)], INK, 9); fill(g, [starC(x, y, 11, 70 + k * 30, 30 + k * 8, k * 9, 1, .25, 9)], cols[1]); }

// ---- scene 1: idea (0-96), orange paper ----
function sceneIdea(g, f) {
  bgPaper(g, f, OR[2], OR[3], OR[1]);
  const R = 95, y = kf([[0, -150], [14, 705], [16, 705], [22, 520], [30, 705], [32, 705], [37, 610], [42, 705], [96, 705]], f), sq = [14, 16, 30, 32, 42].includes(f) ? 1 : 0;
  ball(g, 1500, y, R, { sq, look: f > 52 ? [0, -.3] : [0, .1], shadow: 790 });
  burst(g, 1500, 780, (f - 14) / 2, [WH, OR[5]]);
  word(g, AD_TEXT.idea[0], 780, 250, 170, f, 18, { shadow: SH_O, col: WH });
  word(g, AD_TEXT.idea[1], 800, 520, 360, f, 26, { shadow: SH_O, col: OR[5], rot: -3 });
  const k = popAt(f, 56); if (k) { g.save(); g.translate(1500, 330); g.scale(k, k); const bl = [ellC(0, 0, 74, 74, 40)]; stroke(g, bl, INK, 18); fill(g, bl, OR[5]); halftone(g, bl, OR[4], 14, (x, y) => .5); stroke(g, bl, INK, 10); fill(g, [rrectC(-34, 66, 68, 54, 10)], '#cfcfd8'); stroke(g, [rrectC(-34, 66, 68, 54, 10)], INK, 10); for (let i = 0; i < 7; i++) { const a = rad(-160 + i * 22); line(g, [[Math.cos(a) * 110, Math.sin(a) * 110], [Math.cos(a) * 150, Math.sin(a) * 150]], INK, 12); } g.restore(); }
  swipe(g, f, 88, BL[3]);
}

// ---- scene 2: build (96-192), blue paper ----
function sceneBuild(g, f) {
  const t = f - 96; bgPaper(g, f, BL[3], BL[4], BL[2]);
  const wy = kf([[0, 900], [8, -40], [12, 0]], t), X = 800, Y = 150 + wy, Ww = 1000, Hh = 620, win = [rrectC(X, Y, Ww, Hh, 18)];
  withShadow(g, SH_B, q => { extrude(q, win, [70, 50], INK, { steps: 18, lw: 12 }); stroke(q, win, INK, 16); fill(q, win, WH); fill(q, [rectC(X, Y, Ww, 70)], '#e8e8f2'); line(q, [[X, Y + 70], [X + Ww, Y + 70]], INK, 8); [OR[2], BL[4], GR[5]].forEach((c, i) => { fill(q, [ellC(X + 44 + i * 46, Y + 35, 14, 14, 20)], c); stroke(q, [ellC(X + 44 + i * 46, Y + 35, 14, 14, 20)], INK, 5); }); });
  if (wy < 20) { const blk = (t0, fn) => { const k = popAt(t, t0); if (k) { g.save(); g.translate(0, 0); fn(k); g.restore(); } };
    blk(16, k => { fill(g, [rrectC(X + 40, Y + 100, 420 * k, 46, 10)], INK); });
    blk(22, k => { const c = [rrectC(X + 40, Y + 170, 920, 230, 14)]; fill(g, c, OR[3]); halftone(g, c, WH, 16, (x, y) => clamp((x - X) / 900 * .8, .05, .8)); stroke(g, c, INK, 9); const s = [ellC(X + 790, Y + 285, 60 * k, 60 * k, 30)]; fill(g, s, OR[5]); stroke(g, s, INK, 9); });
    [[30, GR[5]], [36, OR[3]], [42, BL[5]]].forEach(([t0, col], i) => blk(t0, k => { const c = [rrectC(X + 40 + i * 310, Y + 410, 290, 110 * k, 12)]; fill(g, c, col); stroke(g, c, INK, 9); }));
    const on = t >= 58; blk(48, k => { const c = [rrectC(X + 660, Y + 546, 300, 62 * k, 31)]; fill(g, c, on ? GR[6] : OR[2]); stroke(g, c, INK, 9); });
    if (on && t < 66) burst(g, X + 810, Y + 577, (t - 58) / 2, [WH, OR[5]]); }
  const hx = kf([[0, 1750], [44, 1750], [56, X + 800]], t), hy = kf([[0, 1000], [44, 1000], [56, Y + 600]], t), cl = t >= 58 && t < 62 ? 8 : 0; if (t >= 40) hand(g, hx, hy - cl, 8, 20, { shadow: SH_B });
  ball(g, 400, kf([[0, 705], [58, 705], [60, 640], [64, 705], [70, 640], [74, 705], [96, 705]], t), 95, { look: [.25, -.1], shadow: 790, sq: [64, 74].includes(t) ? 1 : 0 });
  word(g, AD_TEXT.build[0], 400, 270, 190, f, 104, { shadow: SH_B, col: WH, rot: -4 }); word(g, AD_TEXT.build[1], 400, 440, 110, f, 112, { shadow: SH_B, col: OR[5], rot: -4 });
}

// ---- pixel scenes ----
const STARS = (() => { const r = rng(11), o = []; for (let i = 0; i < 70; i++) o.push([r() * W, r() * 600, 4 + (r() > .8 ? 4 : 0)]); return o; })();
function skyPx(q, f, dawn) {
  q.imageSmoothingEnabled = false; q.drawImage(stipple('night', W, H, [[0, PU[0]], [.5, PU[2]], [1, PU[4]]], { cell: 3, seed: 5 }), 0, 0, W, H);
  if (dawn > 0) { q.globalAlpha = dawn; q.drawImage(stipple('dawn', W, H, [[0, PU[2]], [.4, PU[5]], [.78, OR[1]], [1, OR[3]]], { cell: 3, seed: 3 }), 0, 0, W, H); q.globalAlpha = 1; }
  q.fillStyle = WH; STARS.forEach(([x, y, s], i) => { if ((i + (f >> 2)) % 6 && dawn < .8) { q.globalAlpha = 1 - dawn; q.fillRect(x, y, s, s); q.globalAlpha = 1; } });
}
function hillsPx(q, dawn) {
  fill(q, [ground([[-50, 840], [500, 780], [1000, 850], [1500, 790], [1980, 830]])], GR[1]);
  fill(q, [ground([[-50, 900], [400, 860], [900, 910], [1500, 870], [1980, 905]])], dawn > .5 ? GR[3] : GR[2]);
  fill(q, [rectC(760, 880, 400, 200)], PU[2]);
}
function rocketPx(q, x, y, s, f, flame) {
  if (flame) { const L = (150 + ((f >> 1) & 1) * 40) * s; fill(q, [[[x - 38 * s, y + 40 * s], [x + 38 * s, y + 40 * s], [x, y + 40 * s + L]]], OR[3]); fill(q, [[[x - 20 * s, y + 40 * s], [x + 20 * s, y + 40 * s], [x, y + 40 * s + L * .6]]], OR[5]); }
  fill(q, [[[x - 55 * s, y - 40 * s], [x - 120 * s, y + 40 * s], [x - 45 * s, y + 20 * s]], [[x + 55 * s, y - 40 * s], [x + 120 * s, y + 40 * s], [x + 45 * s, y + 20 * s]]], OR[2]);
  q.fillStyle = radg(q, x - 20 * s, y - 120 * s, 150 * s, [[0, WH], [.6, HZ[4]], [1, HZ[2]]]); q.beginPath(); q.ellipse(x, y - 80 * s, 58 * s, 130 * s, 0, 0, 7); q.fill();
  fill(q, [roundC([[x, y - 225 * s], [x + 50 * s, y - 150 * s], [x - 50 * s, y - 150 * s]], 18 * s)], OR[2]);
  fill(q, [ellC(x, y - 100 * s, 32 * s, 32 * s, 24)], INK); fill(q, [ellC(x, y - 100 * s, 24 * s, 24 * s, 24)], BL[4]);
}
function scenePixelLive(g, f) { // 192-336
  const t = f - 192, up = t >= 26, ry = up ? 760 - Math.pow(t - 26, 1.75) * 3.2 : 760 + (t < 26 ? [0, 3, -3, 2][t >> 1 & 3] : 0), dawn = ilerp(70, 100, t);
  const shake = t >= 26 && t < 50 ? [-6, 6, -4, 4][t >> 1 & 3] : 0; g.save(); g.translate(shake, 0);
  pixels(g, PAL, q => {
    skyPx(q, f, dawn);
    if (dawn > 0) { const sy = lerp(980, 700, eo(ilerp(76, 118, t))); q.fillStyle = radg(q, 1500, sy, 220, [[0, OR[5]], [.5, OR[4]], [1, OR[2]]]); q.beginPath(); q.arc(1500, sy, 210, 0, 7); q.fill(); }
    hillsPx(q, dawn); rocketPx(q, 960, ry, 1.15, f, up);
    if (t >= 26 && t < 60) { const r = rng(4); for (let i = 0; i < 14; i++) { const d = (t - 26) * (4 + r() * 6), s = 14 + r() * 26 - (t - 26) * .4; if (s > 2) { q.fillStyle = [PU[7], HZ[4], OR[4]][i % 3]; q.fillRect(960 + (i & 1 ? 1 : -1) * (60 + d), 880 - r() * 60 - d * .15, s, s); } } }
    ball(q, 330, 790, 95, { look: [0, -.4 + (t > 60 ? .3 : 0)], shadow: 880 });
    [['3', 4], ['2', 10], ['1', 16]].forEach(([c, t0]) => { if (t >= t0 && t < t0 + 6) word(q, c, 1500, 400, 420, t, t0, { shadow: SH_P, col: OR[5] }); });
    word(q, AD_TEXT.live[0], 1250, 300, 380, t, 84, { shadow: SH_P, col: WH, rot: -3 }); word(q, AD_TEXT.live[1], 1250, 530, 120, t, 94, { shadow: SH_P, col: OR[5], rot: -3 });
  }); g.restore();
}
function scenePixelStat(g, f) { // 336-420
  const t = f - 336, hop = (t % 28) / 28, bx = lerp(180, 1740, t / 84), by = 770 - Math.sin(hop * Math.PI) * 220;
  pixels(g, PAL, q => {
    skyPx(q, f, 1); q.fillStyle = radg(q, 1500, 600, 230, [[0, OR[5]], [.6, OR[4]], [1, OR[2]]]); q.beginPath(); q.arc(1500, 600, 210, 0, 7); q.fill(); hillsPx(q, 1);
    ball(q, bx, by, 95, { look: [.3, -.1], sq: hop < .06 ? 1 : 0, shadow: 880 });
    word(q, AD_TEXT.stat[0], 720, 440, 560, t, 6, { shadow: SH_P, col: WH, rot: -3 }); word(q, AD_TEXT.stat[1], 840, 730, 210, t, 16, { shadow: SH_P, col: OR[5], rot: -3 }); word(q, AD_TEXT.statSmall, 640, 130, 90, t, 26, { shadow: SH_P, col: HZ[4] });
  });
}
function sceneLogo(g, f) { // 420-480
  const t = f - 420; g.fillStyle = PU[1]; g.fillRect(0, 0, W, H); halftone(g, null, PU[3], 27, (x, y) => clamp(.75 - Math.hypot((x - 960) / 960, (y - 520) / 540) * .7, .05, .7));
  pixels(g, PAL, q => {
    const y = kf([[0, -160], [10, 360], [12, 360], [18, 270], [24, 360], [60, 360]], t); ball(q, 960, y, 130, { look: [0, .2], sq: [10, 12, 24].includes(t) ? 1 : 0, shadow: 500 });
    word(q, AD_TEXT.brand, 960, 640, 250, t, 12, { shadow: SH_P, col: WH, track: .06 });
    const n = Math.max(0, Math.min(AD_TEXT.tag.length, t - 26)); if (n) word(q, AD_TEXT.tag.slice(0, n), 960, 850, 96, t, 26, { shadow: SH_P, col: OR[5], keys: [1], full: AD_TEXT.tag });
    if (t >= 36) { const r = rng(21 + (t >> 2)); for (let i = 0; i < 16; i++) { q.fillStyle = [WH, OR[5], HZ[4]][i % 3]; const s = 6 + (r() * 3 | 0) * 4; q.fillRect(r() * W, r() * H, s, s); } }
  });
}

const ADS = {
  id: 'AD', name: 'Launchly ad', from: 0, to: AD.frames - 1, draw(g, f) {
    if (f < 96) sceneIdea(g, f);
    else if (f < 192) sceneBuild(g, f);
    else if (f < 336) { if (f < 216) { sceneBuild(g, Math.min(f, 191)); const c = mk(W, H); scenePixelLive(c.getContext('2d'), f); const p = (f - 192) / 24; reveal(g, c, ditherMask((x, y) => clamp(p * 2.2 - (x / W * .8 + y / H * .2)))); } else scenePixelLive(g, f); }
    else if (f < 420) scenePixelStat(g, f); else sceneLogo(g, f);
    if (f >= 90 && f < 102 || f >= 334 && f < 346 || f >= 418 && f < 430) { /* cut flashes handled by swipes */ }
    swipe(g, f, 330, PU[4]); swipe(g, f, 414, OR[3]);
    grain(g, f, { n: 60 });
  }
};
