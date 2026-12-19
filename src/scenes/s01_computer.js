// Scenes 1 and 2: EVERY MORNING. A computer on a purple sunburst is clicked, everything bursts out, the camera dives into the screen.
'use strict';
const MESH_COL = { L: PU[6], K: INK, W: WH, S: INK, P: PU[5], C: INK, O: OR[2] };
const SH_PURPLE = (k = 1) => ({ solid: [22 * k, 22 * k, '#482091'], hatch: [48 * k, 48 * k, '#482091'], gap: 12, lw: 6 });
// project the 3D box model. pose: yaw, pitch, roll, x, y, scale
function projector(pose) { const [yw, pt, rl, x, y, s, q = 1] = pose, { D, px, py } = T.mesh, cy = Math.cos(yw), sy = Math.sin(yw), cp = Math.cos(pt), sp = Math.sin(pt), cr = Math.cos(rl), sr = Math.sin(rl); return p => { const a = p[0], b = p[1] - 1, c = p[2] - .6, X = cy * a + sy * c, Z = -sy * a + cy * c, Y = cp * b - sp * Z, z = sp * b + cp * Z, xx = cr * X - sr * Y, yy = sr * X + cr * Y, w = D / (D + z); return [(xx - px) * w * s + x, (yy - py) * w * s * q + y]; }; }
function computer(g, pose, o = {}) {
  const P = projector(pose), polys = T.mesh.polys.map(([c, p]) => [c, p.map(P)]); let scr = null;
  withShadow(g, o.shadow ?? SH_PURPLE(pose[5] / 190), q => { for (const [c, p] of polys) { fill(q, [p], MESH_COL[c]); q.strokeStyle = MESH_COL[c]; q.lineWidth = .8; q.stroke(); if (c === 'C') scr = p; } });
  if (o.screen && _pass !== 1) { g.save(); trace(g, [scr]); g.clip(); o.screen(g, scr, P); g.restore(); if (o.bezel) stroke(g, [scr], INK, o.bezel); }
  return scr;
}
function sunburst(g, [cx, cy, ph], c0, c1, dot) {
  g.fillStyle = c0; g.fillRect(0, 0, W, H); for (let i = 0; i < 15; i++) { const a = rad(ph + i * 24), b = rad(ph + i * 24 + 12); fill(g, [[[cx, cy], [cx + Math.cos(a) * 2600, cy + Math.sin(a) * 2600], [cx + Math.cos(b) * 2600, cy + Math.sin(b) * 2600]]], c1); }
  // halftone grows toward the frame edge, drawn darker on both ray colours
  halftone(g, null, dot || 'rgba(58,16,128,.5)', 27, (x, y) => .12 + clamp((Math.hypot(x - 960, (y - 540) * 1.1) - 420) / 800) * .62, { ox: 3.5, oy: 11.8, row: 27 });
}
// letters placed from their tracks, extruded toward a vanishing point in black
function letters3D(g, list, V, depth, o = {}) { // list: [{cs, tr}]
  const K = o.col || INK;
  withShadow(g, o.shadow, q => {
    for (const L of list) { const cs = L.cs, d = L.d ?? depth; extrude(q, cs, p => [(V[0] - p[0]) * d, (V[1] - p[1]) * d], K, { steps: 26, lw: o.edge || 12 }); }
    for (const L of list) { stroke(q, L.cs, K, o.edge || 14); fill(q, L.cs, o.fill || WH); }
  });
}
const at = (trk, f) => trk[f] || null;
function nearest(trk, f) { if (trk[f]) return trk[f]; const k = Object.keys(trk).map(Number).sort((a, b) => a - b); if (f <= k[0]) return trk[k[0]]; if (f >= k[k.length - 1]) return trk[k[k.length - 1]]; let a = k[0], b = k[0]; for (const v of k) { if (v < f) a = v; if (v > f) { b = v; break; } } const t = (f - a) / (b - a); return trk[a].map((v, i) => lerp(v, trk[b][i], t)); }
const pairOf = (g, e, o) => eyesAt(g, e, o);

// ---- props, drawn in the pose of f72 and moved by their own tracks ----
function clock3(g, M, o = {}) {
  const K = INK, t = p => tp(M, p), s = scaleOf(M), c = [1307.6, 805];
  withShadow(g, o.flat ? null : SH_PURPLE(s * .95), q => {
    const bells = [[[1227, 660], [1274, 649], [1301, 690], [1229, 711]], [[1357, 708], [1403, 675], [1435, 711], [1419, 752]]].map(t), legs = [[[1200, 906], [1240, 896], [1225, 914], [1204, 916]], [[1368, 922], [1386, 918], [1392, 946], [1377, 951]]].map(t);
    extrude(q, legs, [10 * s, 10 * s], K, { lw: 10 * s, steps: 8 }); extrude(q, bells, [16 * s, 14 * s], K, { lw: 17 * s, steps: 12 }); const R = ellC(...c, 110, 110, 60); extrude(q, [t(R)], [24 * s, 27 * s], K, { lw: 5 * s });
    fill(q, bells, WH); fill(q, [t(R)], OR[2]); fill(q, [t(ellC(...c, 90, 90, 60))], WH);
    for (let i = 0; i < 12; i++) { const a = rad(i * 30 + 10), L = i % 3 ? 5 : 8; line(q, t([[c[0] + Math.cos(a) * (72 - L), c[1] + Math.sin(a) * (72 - L)], [c[0] + Math.cos(a) * (72 + L), c[1] + Math.sin(a) * (72 + L)]]), K, 8 * s); }
    line(q, t([[c[0], c[1]], [1321, 738]]), K, 12 * s, 'round'); line(q, t([[1320, 742], [1325, 723]]), K, 6 * s); line(q, t([[c[0], c[1]], [1272, 843]]), K, 12 * s, 'round');
  });
}
const BOLT_S = [[538, 819], [559, 692], [589, 681], [583, 762], [622, 751], [589, 889], [580, 809]];
function bolt3(g, M) { const s = scaleOf(M); withShadow(g, SH_PURPLE(s * .9), q => { const c = [tp(M, BOLT_S)]; extrude(q, c, [25 * s, 7 * s], INK, { steps: 14, lw: 4 * s }); fill(q, c, OR[2]); }); }
const BOLT_W = [[1567, 815], [1589, 825], [1546, 867], [1570, 885], [1456, 950], [1515, 890], [1484, 876]];
function bolt4(g, M) { const s = scaleOf(M); withShadow(g, { solid: SH_PURPLE(s * .9).solid }, q => { const c = [tp(M, turnQ(BOLT_W, -2))]; extrude(q, c, [-20 * s, 9 * s], INK, { steps: 14, lw: 1 }); fill(q, c, WH); }); }
const ENV_L = [[316, 840], [447, 811], [470, 900], [337, 931]], turnQ = (q, d) => { const n = q.length, cx = q.reduce((a, p) => a + p[0], 0) / n, cy = q.reduce((a, p) => a + p[1], 0) / n, c = Math.cos(rad(d)), s = Math.sin(rad(d)); return q.map(([x, y]) => [cx + (x - cx) * c - (y - cy) * s, cy + (x - cx) * s + (y - cy) * c]); }, ENV_R = turnQ([[1636, 730], [1739, 765], [1716, 835], [1611, 798]], 3);
function env3(g, M, q4, d, mid, sh) { const s = scaleOf(M); envelope(g, 0, 0, Math.hypot(q4[1][0] - q4[0][0], q4[1][1] - q4[0][1]) * s, 80 * s, 0, { quad: tp(M, q4), depth: [d[0] * s, d[1] * s], edge: 5 * s, lw: 10 * s, mid, shadow: sh }); }
function cubeBit(g, x, y, r, rot, col) { withShadow(g, { solid: [26, 30, '#482091'] }, q => { const c = tp(place(0, 0, x, y, 1, 1, rot), rectC(-r, -r, 2 * r, 2 * r)); extrude(q, [c], [r * .45, r * .55], INK, { steps: 8, lw: 3 }); fill(q, [c], col); }); }

// picture on the screen: the mailbox scene from scene 3, drawn to fit the glass
function screenPicture(g, scr, f, P) {
  const [x0, y0, x1, y1] = bbox([scr]), c = mk(W, H), q = c.getContext('2d'); mailWorld(q, 104, { mini: true });
  // the picture plane is the glass: map the 16:9 picture by its on-screen centre and width
  const A = P([-.78, .24, 0]), B = P([.74, .24, 0]), C = P([.74, 1.34, 0]), Dq = P([-.78, 1.34, 0]), open = kf([[74, 0], [76, .55], [78, 1]], f);
  g.fillStyle = INK; g.fillRect(x0 - 5, y0 - 5, x1 - x0 + 10, y1 - y0 + 10);
  // picture centre on the mailbox, scaled with the glass (cover)
  const w = Math.hypot(B[0] - A[0], B[1] - A[1]), h = Math.hypot(Dq[0] - A[0], Dq[1] - A[1]), s = h / H * kf([[78, 1.02], [98, 1.02], [102, 1.0]], f), mx = (A[0] + C[0]) / 2, my = (A[1] + C[1]) / 2, ang = Math.atan2(B[1] - A[1], B[0] - A[0]) * kf([[90, 1], [102, .6]], f);
  if (open < 1) { g.beginPath(); const e = ellC(mx, my, w * .56, h * .5 * open, 40, ang * 57.3); trace(g, [e]); g.clip(); }
  g.save(); g.translate(mx, my); g.transform(Math.cos(ang), Math.sin(ang), (Dq[0] - A[0]) / h * .6, (Dq[1] - A[1]) / h, 0, 0); g.scale(s, s); g.drawImage(c, -960 + kf([[78, 0], [102, 0]], f), -540); g.restore();
}

SCENES.push({
  id: 'S1', name: 'Computer, hand, click', from: 0, to: 45, draw(g, f) {
    const flash = f === 40; sunburst(g, T.rays[f], flash ? PU[5] : PU[4], flash ? '#fbfafd' : PU[5], flash ? 'rgba(150,130,235,.42)' : null);
    // speed lines from the frame edge during the push-in
    if (f >= 24 && f <= 38) { const n = f === 24 ? 5 : 26, r = rng(f + 3), k = kf([[24, .3], [28, 1], [36, .9], [38, .5]], f); for (let i = 0; i < n; i++) { const a = r() * 6.283, R0 = lerp(1010, 830, k * r()), w = 3 + r() * 9, c = [960, 500], x = Math.cos(a), y = Math.sin(a) * .62; fill(g, [[[c[0] + x * R0, c[1] + y * R0], [c[0] + x * 1500 - y * w * 5, c[1] + y * 1500 + x * w * 2], [c[0] + x * 1500 + y * w * 5, c[1] + y * 1500 - x * w * 2]]], i % 3 ? '#f4f1fc' : PU[6]); } }
    const pose = f <= 38 ? T.comp[f] : kf([[40, .375, .318, .014, 997, 779, 204, .74], [42, .375, .318, .014, 947, 727, 180, .82], [44, .375, .318, .014, 958, 751, 168, .9]], f);
    computer(g, pose, { screen: f <= 38 ? (q, scr) => { if (_pass !== 1) pairOf(q, T.eyes[f]); } : null });
    // crescent smear behind the fast hand
    if (f === 38) { fill(g, [[[1251, 396], [1330, 407], [1400, 372], [1423, 290], [1400, 390], [1345, 470], [1300, 515]]], PU[6]); fill(g, [[[1256, 399], [1340, 400], [1395, 365], [1422, 292], [1390, 400], [1340, 465], [1290, 500]]], '#fbfafe'); }
    if (f === 40) { fill(g, [[[1170, 590], [1225, 560], [1270, 520], [1318, 440], [1290, 530], [1250, 600], [1190, 640]]], PU[6]); }
    if (f >= 40) { // click burst: white star with ink outline, orange star inside
      const [x, y, R, r0, oR, e, rt] = { 40: [1000, 700, 335, 205, 150, 14, -8], 42: [880, 650, 190, 112, 70, 8, -14], 44: [930, 658, 92, 52, 42, 4, -16] }[f]; const st = starC(x, y, 13, R, r0, rt, .9, .14, 5);
      stroke(g, [st], INK, e * 2, true, 'miter'); fill(g, [st], WH); fill(g, [starC(x - R * .03, y, 13, oR, oR * .62, rt + 8, .95, .2, 9)], OR[2]);
    }
    const h = HANDS.s1[f]; if (h) hand(g, h[0], h[1], h[2], h[3], { shadow: { solid: SH_PURPLE(h[2] / 15).solid } });
    grain(g, f);
  }
});

const L2 = { left: [['E', 'EVERY_E'], ['V', 'EVERY_V'], ['E', 'EVERY_E2'], ['R', 'EVERY_R'], ['Y', 'EVERY_Y']], right: [['M', 'MORN_M'], ['O', 'MORN_O'], ['R', 'MORN_R'], ['N', 'MORN_N'], ['I', 'MORN_I'], ['N', 'MORN_N2'], ['G', 'MORN_G']] };
// entrance poses that were read by eye: the letters fly out of the screen small and turn into place
const FIX2 = { EVERY_E: { 46: null, 48: [360, 398, 78, 80, -22, 318] }, EVERY_V: { 46: null, 48: [570, 455, 86, 60, -26, 212] }, EVERY_E2: { 46: null, 48: [740, 510, 48, 40, -8, 100] }, EVERY_R: { 46: null, 48: null, 50: [640, 412, 80, 62, -14, 232] }, EVERY_Y: { 46: null, 48: null, 50: [770, 456, 92, 50, -30, 130] } };
// from f92 each word is pushed at the lens as one piece: where the anchor letter (Y, M) sits, and its size against f88
const PUSH2 = { left: { 92: [596, 361, 1.143], 94: [554, 317, 1.335], 96: [494, 261, 1.494], 98: [374, 160, 1.844], 100: [100, 13, 2.58] }, right: { 92: [1386, 346, 1.143], 94: [1463, 306, 1.335], 96: [1579, 259, 1.497], 98: [1788, 176, 1.86], 100: [2160, 20, 2.58] } };
function word2(side, f) {
  if (f > 100) return [];
  if (f >= 92) { const [x, y, s] = PUSH2[side][f], a = T.let[side === 'left' ? 'EVERY_Y' : 'MORN_M'][88], P = ([u, v]) => [x + (u - a[0]) * s, y + (v - a[1]) * s]; return word2(side, 88).map(l => ({ ...l, cs: Object.assign(l.cs.map(c => c.map(P)), { nz: l.cs.nz }), tr: [...P(l.tr), ...l.tr.slice(2, 6).map(v => v * s)] })); }
  const str = side === 'left' ? CONTENT.everyLeft : CONTENT.everyRight, out = [];
  const O = T.let.MORN_O[f], Gm = T.let.MORN_G[f], O0 = T.let.MORN_O[72], G0 = T.let.MORN_G[72];
  L2[side].forEach(([, key], i) => { let tr = T.let[key] && T.let[key][f]; if (key === 'MORN_I' || key === 'MORN_N2') { const r = key === 'MORN_I' ? [1636, 423, 21, -2, 5, 193] : [1700, 420, 83, 3, 2, 203], u = (r[0] - O0[0]) / (G0[0] - O0[0]), mi = k => lerp(O[k] - O0[k], Gm[k] - G0[k], u); const k = Math.abs(Gm[0] - O[0]) / (G0[0] - O0[0]), kh = lerp(O[5] / O0[5], Gm[5] / G0[5], u); tr = [r[0] + mi(0), r[1] + mi(1), r[2] * k, r[3], r[4], r[5] * kh]; } const fx = FIX2[key]; if (fx && f in fx) tr = fx[f]; if (!tr || (f < 52 && !fx)) return; out.push({ cs: glyphC(GLYPHS.x8[str[i]].c, tr), i, tr }); }); return out;
}
SCENES.push({
  id: 'S2', name: 'Every morning', from: 46, to: 103, draw(g, f) {
    if (f >= 102) { // last drawing before the glass passes the lens
      g.fillStyle = PU[6]; g.fillRect(0, 0, W, H);
    } else sunburst(g, T.rays[f] || T.rays[100], PU[4], PU[5]);
    const pose = T.comp[f], z = f <= 82 ? 1 : pose[5] / 170.5, cam = p => [pose[3] + (p[0] - 984.3) * z, pose[4] + (p[1] - 764.6) * z];
    // lilac disc behind everything
    if (f >= 50) { const d = f <= 80 ? kf([[50, 963, 539, 463, 465], [52, 960, 539, 484, 485], [54, 955, 535, 470, 448], [56, 955, 531, 465, 411], [60, 955, 534, 465, 406], [64, 955, 531, 465, 412], [80, 955, 531, 465, 414]], f) : [...cam([955, 531]), ...[1, .92].map(k => k * kf([[82, 455], [86, 420], [88, 430], [90, 460], [92, 510], [94, 586], [96, 690], [98, 830], [100, 1180]], f))], r = rng(4); fill(g, [ellC(d[0], d[1], d[2], d[3], 260).map(([x, y]) => [x + (r() - .5) * 4, y + (r() - .5) * 4])], PU[6]); }
    if (f === 46 || f === 48) { const st = f === 46 ? [[376, 366], [660, 386], [556, 164], [788, 282], [854, 128], [960, 220], [1040, 230], [1120, 134], [1140, 320], [1410, 208], [1256, 374], [1478, 444], [1328, 550], [1624, 670], [1344, 742], [1476, 900], [1180, 850], [1100, 960], [950, 1036], [912, 1080], [880, 1000], [660, 980], [624, 1016], [610, 960], [474, 800], [590, 660], [376, 596], [572, 512]] : [[410, -10], [712, 96], [744, -60], [1000, -90], [1250, -60], [1256, 170], [1660, 6], [1456, 320], [1796, 354], [1564, 528], [1930, 700], [1492, 750], [1716, 1028], [1316, 920], [1370, 1110], [1080, 1030], [1010, 1110], [780, 1012], [540, 1100], [504, 910], [50, 996], [400, 696], [40, 596], [390, 486], [134, 256], [510, 270]]; stroke(g, [st], INK, 26, true, 'miter'); fill(g, [st], WH); }
    twoPass(g, g => { // shadows of everything first, then the objects
    // text sits behind the computer
    const left = word2('left', f), right = f >= 54 ? word2('right', f) : [], V = cam([960, 760]), sh = SH_PURPLE(z);
    if (f <= 100) { letters3D(g, left, V, f === 48 ? .22 : .165, { edge: 15 * Math.min(z, 1.6), shadow: sh }); letters3D(g, right, V, .165, { edge: 14 * Math.min(z, 1.6), shadow: sh }); }
    const on = f >= 74, b = T.ball[f];
    const inScreen = f >= 96;
    const sun = f >= 52 ? 1 : 0;
    if (f === 50 || f === 48) { const h = f === 50; if (h && _pass !== 1) { fill(g, [[[580, 592], [608, 584], [600, 664], [596, 730], [560, 738]], [[606, 750], [626, 752], [616, 806]]], OR[2]); } }
    computer(g, pose, {
      screen: (q, scr, P) => {
        if (f === 48) { clock3(q, place(1308, 805, 916, 626, .33, .33, 60), { flat: 1 }); }
        if (f === 74) line(q, [P([-.62, .86, 0]), P([.6, .86, 0])], WH, 6); else if (f >= 76) screenPicture(q, scr, f, P);
        if (inScreen) heroBall(q, b, T.eyes[f]);
      }, bezel: on && f >= 76 ? 10 * z : 0
    });
    // contact shadow on the monitor's top, then the ball
    if (b && !inScreen) {
      if (_pass !== 1) { const gap = clamp((505 - (b[1] + b[3])) / 220), P = projector(pose), c = P([0, .02, .75]); g.globalAlpha = .78; fill(g, [ellC(c[0] - 8, c[1] + 4, lerp(112, 34, gap) * z, lerp(17, 7, gap) * z, 40, 8)], '#482091'); g.globalAlpha = 1; }
      withShadow(g, { solid: [32 * b[2] / 137, 30 * b[2] / 137, '#482091'], hatch: [74 * b[2] / 137, 74 * b[2] / 137, '#482091'], gap: 12, lw: 6 }, q => { g.fillStyle = INK; fill(q, [ellC(b[0], b[1], b[2], b[3], 60, b[4])], INK); });
      if (_pass !== 1) heroBall(g, b, T.eyes[f], { rim: '#33174f' });
    }
    if (f === 48) bolt3(g, place(572, 785, 752, 632, .42, .42, -42));
    if (f === 50) { const M = place(392, 871, 620, 700, .62, .8, -44); env3(g, M, ENV_L, [20, 10], .55, SH_PURPLE(.8)); clock3(g, place(1308, 805, 1214, 690, .95, .95, -18)); }
    if (f >= 52) {
      const ex = n => { if (f === 52 && n === 's2_envR') return place(1675, 780, 1552, 670, .95, .95, 12); if (f <= 54 && n === 's2_bolt2') return place(1525, 880, f === 52 ? 1546 : 1560, f === 52 ? 800 : 826, .95, .95, f === 52 ? 10 : 16); const m = T.m[n][f]; if (m) return m; return nearest(T.m[n], f); };
      const cb = [[270, 718, 13, 20, WH], [681, 878, 17, 12, GR[5]], [1469, 702, 11, 20, GR[5]], [1744, 887, 13, -8, OR[2]]], late = kf([[52, 0], [54, .3], [58, .9], [60, 1]], f);
      if (f < 98) cb.forEach(([x, y, r, a, c], i) => { const from = [[430, 654], [698, 755], [1484, 700], [1544, 762]][i], p = cam([lerp(from[0], x, late) + (f > 60 ? Math.sin(f / 9 + i) * 4 : 0), lerp(from[1], y, late) + (f > 60 ? Math.cos(f / 8 + i) * 4 : 0)]); cubeBit(g, p[0], p[1], r * z, a + (72 - f) * 1.5, c); });
      const lost = f >= 96 && f <= 100 ? f : 0;
      if (f <= 94) { env3(g, ex('s2_envL'), ENV_L, [21, 11], .55, SH_PURPLE(z * .9)); const P6 = T.comp[86], envR = f >= 88 ? mul(place(P6[3], P6[4], pose[3], pose[4], pose[5] / P6[5], pose[5] / P6[5]), nearest(T.m.s2_envR, 86)) : ex('s2_envR'); env3(g, envR, ENV_R, [-18, 12], .38, SH_PURPLE(z * .8)); bolt4(g, ex('s2_bolt2')); }
      const sc = (n, x, y) => { const o = { 96: [-35, 25, 30], 98: [-88, 62, 75] }[f] || [0, 0, 0], p = cam([x, y]); p[0] += n === 'b' ? o[0] : o[1]; p[1] += o[2]; return place(x, y, p[0], p[1], z * 1.02, z * 1.02, 0); };
      if (f <= 98) { bolt3(g, f < 58 ? place(572, 785, { 52: 570, 54: 560, 56: 576 }[f], { 52: 728, 54: 746, 56: 778 }[f], 1.04, 1.04, { 52: 18, 54: 8, 56: 2 }[f]) : lost ? sc('b', 572, 785) : ex('s2_bolt')); clock3(g, lost > 96 ? sc('c', 1308, 805) : ex('s2_clock')); }
    }
    const h = HANDS.s1[f]; if (h) hand(g, h[0], h[1], h[2], h[3], { shadow: { solid: SH_PURPLE(h[2] / 15).solid } });
    });
    grain(g, f);
  }
});
