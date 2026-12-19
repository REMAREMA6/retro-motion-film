// Scene 12: the ball runs down the field between coins and stones towards four companions on the crest.
'use strict';
const PAL12 = ['#03040b', '#060c1a', '#0a0820', PU[0], PU[1], PU[2], PU[3], PU[4], PU[5], PU[6], PU[7], '#1c1665', '#2c2a9c', '#1517c8', BL[3], BL[4], BL[5], HZ[0], HZ[1], HZ[2], HZ[3], OR[0], '#8a3005', OR[1], OR[2], OR[3], OR[4], OR[5], GR[0], '#06212a', GR[1], GR[2], GR[3], GR[4], GR[5], GR[7], WH];
const CAM12 = [[634, 55], [636, 35], [638, 20.7], [640, 15], [642, 12.5], [644, 11.2], [646, 10.65], [648, 10.36], [650, 10], [652, 9.37], [654, 8.24], [656, 5.3], [658, .5], [660, -9], [662, -24], [664, -40]]; // distance to the first row
const VP12 = [964, 460];
const ROWS12 = [[0, 2, [8]], [4.9, 3, [8.7]], [10.4, 4, [8, 13.1]], [19.4, 5, [6.5, 11.7]], [40, 5, [6.75, 12]], [61, 5, [6.4, 11.5]]]; // depth behind the first row, coins, stone offsets
const HAND12 = { // last drawings: rows read straight off the frame: [coin y, r, right-most x, spacing, n, [[stone x, width]...], foot y]
  658: [[576, 17, 832, 50, 5, [[1004, 40]], 596], [616, 25, 824, 68, 5, [[1076, 56], [1196, 56]], 646], [716, 48, 660, 138, 5, [[1228, 104], [1484, 104]], 770], [880, 90, 492, 250, 4, [[1620, 186]], 990]],
  660: [[620, 23, 760, 60, 5, [[976, 44], [1064, 50]], 644], [680, 33, 696, 92, 5, [[1072, 72], [1248, 72]], 716], [924, 92, 428, 256, 3, [[1456, 190], [1880, 190]], 1010]],
  662: [[688, 26, 680, 76, 5, [[968, 56], [1108, 60]], 716], [876, 74, 464, 200, 4, [[1264, 160], [1624, 170]], 964]],
  664: [[912, 80, 414, 206, 4, [[1216, 164], [1580, 176]], 990]]
};
const CREST12 = [[0, 517], [300, 511], [560, 505], [700, 484], [800, 463], [880, 455], [1000, 449], [1150, 452], [1270, 468], [1360, 490], [1440, 505], [1700, 518], [1920, 528]];
const CREST12E = [[0, 668], [200, 630], [400, 610], [600, 604], [800, 602], [1000, 603], [1200, 607], [1400, 624], [1600, 650], [1760, 678], [1920, 702]];
const MOON12 = [[654, 1667, 149, 66], [656, 1690, 140, 67], [658, 1716, 128, 68], [660, 1762, 108, 70], [662, 1806, 88, 73], [664, 1836, 78, 78]];
function sky12(q, crest) {
  const st = [[0, '#040710'], [90, '#080a18'], [165, '#150f3a'], [235, '#201c78'], [285, '#2822a0'], [306, '#1517c8'], [348, '#1517c8'], [380, BL[3]], [412, BL[3]], [438, BL[4]], [460, BL[5]], [474, PU[7]], [486, OR[5]], [500, OR[4]], [700, OR[4]]];
  for (let x = 0; x < W; x += 16) { const sh = (crest(x + 8) - 518) * .42, g = q.createLinearGradient(0, sh, 0, 700 + sh); for (const [y, c] of st) g.addColorStop(y / 700, c); q.fillStyle = g; q.fillRect(x, 0, 16.5, 760); }
  q.save(); q.translate(1005, 455); q.scale(1.45, 1); q.fillStyle = radg(q, 0, 0, 420, [[0, '#fbf6ff'], [.12, 'rgba(236,232,250,.95)'], [.28, 'rgba(183,178,237,.85)'], [.4, 'rgba(143,133,220,.6)'], [.56, 'rgba(112,92,180,.34)'], [1, 'rgba(60,40,120,0)']]); q.beginPath(); q.rect(-430, -430, 860, 900); q.fill(); for (const s of [-1, 1]) { q.fillStyle = radg(q, s * 150, -150, 104, [[0, 'rgba(138,67,244,.42)'], [1, 'rgba(91,45,181,0)']]); q.fillRect(s * 160 - 120, -270, 240, 240); } q.restore();
}
function coin12(q, x, y, r) { // back-lit: dark face, cream rim light on the lower right, lilac slot
  fill(q, [ellC(x + r * .045, y, r, r, 36)], OR[4]); fill(q, [ellC(x - r * .02, y - r * .01, r * .985, r * .985, 36)], '#8a3005'); fill(q, [ellC(x - r * .08, y, r * .92, r * .97, 36)], OR[1]); fill(q, [ellC(x - r * .08, y, r * .74, r * .78, 32)], '#e05705'); fill(q, [rectC(x - r * .2, y - r * .44, r * .28, r * .88)], HZ[2]); if (r < 60) { const a = ellC(x - r * .08, y, r * .98, r * .98, 36).slice(26, 36); line(q, a, OR[4], Math.max(3, r * .05)); }
}
function stone12(q, x, foot, w, rip) {
  const h = w * 1.08, arch = (a, b, t) => { const c = (a + b) / 2, r = (b - a) / 2, o = [[a, foot]]; for (let i = 0; i <= 14; i++) { const u = Math.PI + i * Math.PI / 14; o.push([c + Math.cos(u) * r, t + r * .82 + Math.sin(u) * r * .82]); } o.push([b, foot]); return o; };
  fill(q, [arch(x - w * .5, x + w * .44, foot - h)], OR[4]); fill(q, [arch(x - w * .47, x + w * .52, foot - h + w * .02)], '#2c2a9c'); fill(q, [arch(x - w * .47, x + w * .38, foot - h + w * .03)], PU[4]); fill(q, [arch(x - w * .4, x + w * .31, foot - h + w * .1)], w > 110 ? HZ[1] : '#5a3fae');
  stroke(q, [arch(x - w * .31, x + w * .22, foot - h + w * .19)], '#3a2fae', Math.max(3, w * .03), false); fill(q, [rectC(x - w * .2, foot - h * .36, w * .34, Math.max(3, w * .035))], '#3a2fae'); fill(q, [rectC(x - w * .58, foot - w * .05, w * 1.14, w * .07)], '#2c1c78'); if (rip) smallText(q, CONTENT.stone, 'x8', w * .34, x - w * .04, foot - h * .5, '#3a2a98');
}
function rows12(f) { // -> [coin y, r, right x, spacing, n, stones, foot]
  if (HAND12[f]) return HAND12[f]; const d = k1(CAM12, f), o = [];
  for (const [z, n, st] of ROWS12) { const r = 1000 / Math.max(.1, z + d); if (r > 320 || r < 3) continue; o.unshift([VP12[1] + 4.35 * r, r, VP12[0] - 4.64 * r, 2.78 * r, n, st.map(X => [VP12[0] + X * r, 2 * r]), VP12[1] + 5.33 * r]); }
  return o;
}
function field12(q, f, crest) {
  const e = clamp((f - 656) / 8), cp = []; for (let x = -40; x <= 1960; x += 40) cp.push([x, crest(x)]);
  fill(q, [[...cp, [1960, 1120], [-40, 1120]]], lin(q, 0, 450, 0, H, [[0, GR[3]], [.1, '#0c5f55'], [.3, GR[2]], [.62, '#0a4346'], [1, '#093a3f']])); q.save(); trace(q, [[...cp, [1960, 1120], [-40, 1120]]]); q.clip();
  q.fillStyle = radg(q, 1005, 470, 330, [[0, GR[5]], [.3, 'rgba(14,206,165,.85)'], [.6, 'rgba(13,145,124,.7)'], [1, 'rgba(13,107,95,0)']]); q.fillRect(600, 440, 820, 400);
  fill(q, [[[955, 470], [1060, 470], [1500, 1120], [520, 1120]]], lin(q, 0, 470, 0, 1080, [[0, 'rgba(14,206,165,.9)'], [.3, 'rgba(13,145,124,.8)'], [.6, 'rgba(13,107,95,.75)'], [1, 'rgba(12,72,72,.6)']]));
  // long shadows away from the light
  const Lx = 1005, Ly = 440 + 90 * e, cast = (x, y, w, c = f >= 656 ? '#0a3e41' : '#072630') => { const dx = x - Lx, dy = Math.max(20, y - Ly), k = 1 + 620 / dy, n = w * k * .9, X = Lx + dx * k, Y = Ly + dy * k; fill(q, [[[x - w, y], [x + w, y], [X + n, Y], [X - n, Y]]], c); };
  for (const [y, r, x, s, n, st, foot] of rows12(f)) { for (let i = 0; i < n; i++) cast(x - i * s, y + r * .95, r * .62); for (const [a, w] of st) cast(a, foot, w * .5); }
  if (f < 640) for (const [a, b] of [[0, 430], [1640, 1920]]) { q.fillStyle = 'rgba(7,45,50,.8)'; q.fillRect(a, 596, b - a, 92); }
  // grass blades, laid out in depth so they run towards the lens with the camera
  const R = rng(77), z0 = k1(CAM12, f); for (let i = 0; i < 6500; i++) { const X = (R() - .5) * 46, z = 6 + R() * 80, d = ((z + z0 * 1.0 + 400) % 80) + 6, r = 1000 / d, x = VP12[0] + 40 + X * r * .5, y = VP12[1] + 4.9 * r, u = R(), v = R(); if (y > 1090 || x < 0 || x > W || y < crest(x) + 6) continue; const near = Math.abs(x - 1005) / (60 + (y - 440) * .8), h = 6 + r * .2, c = near < .55 ? (u < .45 ? GR[5] : u < .8 ? GR[4] : GR[3]) : near < 1.1 ? (u < .3 ? GR[4] : u < .7 ? GR[3] : GR[2]) : (u < .16 ? GR[4] : u < .5 ? GR[3] : u < .75 ? '#072d32' : GR[2]); if (e > .6 && v < .75) continue; fill(q, [[[x - h * .28, y], [x + h * .28, y], [x + (v - .5) * h * .4, y - h]]], c); }
  if (f < 658) for (const x of [735, 880, 1152, 1275]) fill(q, [ellC(x, crest(x) + 6, 43, 27, 24)], '#0b4a48');
  const b = T.ball[f], sy = k1([[634, 840], [640, 830], [642, 872], [644, 835], [646, 765], [648, 742], [650, 748], [652, 730], [654, 640], [656, 590], [658, 572], [660, 590], [662, 600], [664, 610]], f), w0 = f < 654 ? 58 : k1([[654, 44], [658, 40], [664, 60]], f), w1 = f < 654 ? 96 : 175; if (b) fill(q, [[[b[0] - w0, sy], [b[0] + w0, sy], [b[0] + w1 * .9, 1090], [b[0] - w1 * 1.3, 1090]]], f < 656 ? '#08282f' : '#0a3c40');
  q.restore();
}
SCENES.push({
  id: 'S12', name: 'Run down the field', from: 634, to: 665, draw(g, f) {
    const t = k1([[656, 0], [658, .16], [660, .5], [662, .82], [664, 1]], f), A = curve(CREST12, 6), B = curve(CREST12E, 6), yat = (P, x) => { for (let i = 1; i < P.length; i++) if (x <= P[i][0]) return lerp(P[i - 1][1], P[i][1], clamp((x - P[i - 1][0]) / (P[i][0] - P[i - 1][0] || 1))); return P[P.length - 1][1]; }, crest = x => lerp(yat(A, clamp(x, 0, 1920)), yat(B, clamp(x, 0, 1920)), t);
    const bl = { 634: .16, 636: .09, 638: .04, 660: .03, 662: .06, 664: .1 }[f] || 0, pat = (c, n) => bl ? zoomBlur(c, 1000 / 4, 450 / 4, bl, n) : c;
    const back = pixels(null, null, q => { sky12(q, crest); field12(q, f, crest); }); pixels(g, PAL12, q => q.drawImage(pat(back, 12), 0, 0, W, H));
    // stars, moon
    const s = rng(31); for (let i = 0; i < 46; i++) { const x = Math.round(s() * 480) * 4, y = Math.round(s() * 74) * 4, u = s(), dx = x - 960, dy = y - 450, k = f > 658 ? 1 + (f - 658) * .02 : 1; if (Math.hypot(x - 1667, y - 149) < 80) continue; fill(g, [rectC(Math.round((960 + dx * k) / 4) * 4, Math.round((450 + dy * k) / 4) * 4, 4, 4)], u < .12 ? OR[4] : u < .5 ? HZ[3] : '#efeafc'); }
    const [mx, my, mr] = kf(MOON12, f); let m = pixels(null, PAL12, q => { fill(q, [ellC(mx, my, mr, mr, 40)], HZ[3]); q.save(); trace(q, [ellC(mx, my, mr, mr, 40)]); q.clip(); fill(q, [ellC(mx - mr * .38, my - mr * .12, mr * .92, mr * .95, 40)], '#d2cdf4'); q.restore(); }); if (f > 658) m = slideBlur(m, (f - 658) * 2.2, -(f - 658) * 1.2, 10); g.imageSmoothingEnabled = false; g.drawImage(m, 0, 0, W, H);
    // coins and stones, far to near
    let o = pixels(null, PAL12, q => { for (const [y, r, x, sp, n, st, foot] of rows12(f)) { for (let i = n - 1; i >= 0; i--) if (x - i * sp > -r) coin12(q, x - i * sp, y, r); for (const [a, w] of st) stone12(q, a, foot, w, w > 110); } }); if (bl) o = zoomBlur(o, 250, 112, bl, 12); g.drawImage(o, 0, 0, W, H); g.imageSmoothingEnabled = true;
    const b = T.ball[f], front = f >= 658; if (front) pals(g, f); else pals(g, f); heroBall(g, b, T.eyes[f], { rim: '#241a3c', rimAngle: 90 }); grain(g, f, { n: 24, col: 'rgba(230,224,255,.4)' });
  }
});
