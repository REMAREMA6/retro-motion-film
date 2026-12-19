// Scene 3: READ THE MAIL. Stippled blue sky, a mailbox with the ball inside, envelopes that turn into letters.
'use strict';
const SKY3 = () => stipple('sky3', W, 900, [[0, BL[2]], [.34, '#1c62ea'], [.4, '#2a7af0'], [.6, BL[4]], [1, '#5fc1f5']], { hard: 1.25, cell: 3 });
const HILLS3 = [
  ['#86cdf7', [[-60, 645], [250, 662], [520, 675], [760, 697], [960, 712], [1100, 690], [1300, 650], [1560, 660], [1980, 668]]],
  ['#54bcf4', [[-60, 710], [200, 708], [380, 722], [560, 748], [800, 715], [1100, 696], [1300, 683], [1560, 697], [1980, 716]]],
  ['#1b7ff1', [[-60, 800], [280, 794], [500, 752], [720, 733], [1050, 746], [1300, 757], [1600, 765], [1980, 806]]],
  ['#1a63e6', [[-60, 776], [200, 792], [600, 819], [1000, 830], [1300, 862], [1500, 870], [1700, 836], [1980, 806]]],
  ['#1213bb', [[-60, 884], [400, 892], [800, 912], [1000, 913], [1300, 895], [1600, 873], [1980, 862]]]];
const CLOUD3 = { // x, y, w, h per drawing while the camera pushes in
  L: [[104, 238, 500, 339, 170], [106, 164, 504, 368, 188], [108, 116, 504, 384, 196], [110, 80, 508, 408, 200], [112, 60, 504, 420, 210], [114, 50, 504, 426, 214], [154, 50, 504, 426, 214], [160, 46, 520, 428, 206], [164, -40, 540, 450, 200], [170, -120, 640, 520, 250]],
  R: [[104, 1343, 460, 395, 198], [106, 1384, 460, 428, 216], [108, 1400, 452, 460, 236], [110, 1420, 452, 480, 244], [112, 1424, 448, 500, 258], [114, 1416, 448, 510, 262], [154, 1430, 448, 510, 262], [160, 1410, 430, 530, 280], [164, 1500, 420, 560, 300], [168, 1540, 440, 620, 330], [170, 1590, 520, 660, 380]],
  M: [[104, 940, 208, 198, 126], [106, 948, 192, 196, 124], [108, 948, 176, 204, 136], [110, 868, 168, 288, 144], [112, 864, 160, 292, 156], [120, 864, 158, 300, 158]]
};
// mailbox geometry in the pose of f144; hinge runs from (702,808) to (1096,868)
const HINGE = [[104, 848, 668, 1017, 693], [106, 796, 724, 1026, 760], [108, 760, 746, 1036, 792], [110, 736, 776, 1072, 828], [112, 712, 792, 1080, 850], [114, 712, 800, 1080, 858], [116, 702, 808, 1096, 868], [154, 700, 806, 1096, 866], [156, 694, 812, 1098, 874], [158, 680, 812, 1100, 878], [160, 670, 832, 1096, 900], [162, 654, 850, 1112, 922], [164, 624, 866, 1104, 946], [166, 592, 898, 1102, 980], [168, 524, 980, 1194, 1088], [170, 400, 1110, 1284, 1250], [172, 190, 1260, 1420, 1450]];
const LID3 = [[104, 1.07], [106, 1.1], [108, 1.27], [110, 1.05], [112, .62], [114, 1.2], [116, .8], [118, .96], [120, 1], [124, 1.04], [128, 1], [172, 1]];
function boxM(f) { const [x0, y0, x1, y1] = kf(HINGE, f), s = Math.hypot(x1 - x0, y1 - y0) / Math.hypot(394, 60), r = (Math.atan2(y1 - y0, x1 - x0) - Math.atan2(60, 394)) * 57.3; const e = f >= 158 && f <= 166 ? 1.014 : 1; return place(702, 808, x0 - 394 * s * (e - 1) / 2, y0, s * e, s * e, r); }
function mailbox(g, f, o = {}) {
  const M = boxM(f), s = scaleOf(M), t = p => tp(M, p), K = INK, lw = Math.max(3, 7 * s);
  const archO = curve([[702, 808], [703, 640], [712, 590], [740, 530], [775, 490], [825, 460], [875, 447], [925, 453], [985, 476], [1035, 515], [1070, 565], [1092, 625], [1098, 700], [1096, 868]], 5), archI = curve([[726, 812], [727, 630], [736, 585], [760, 538], [800, 498], [850, 479], [905, 479], [960, 500], [1012, 537], [1052, 583], [1070, 640], [1071, 749], [1067, 863]], 5);
  const body = [...curve([[850, 449], [940, 404], [1040, 366], [1128, 366], [1200, 384], [1250, 427], [1284, 498], [1293, 580], [1292, 690], [1262, 757]], 6), [1096, 868], [1060, 600], [980, 470]];
  const k = kf(LID3, f), lid = p => p.map(([x, y]) => { const u = (x - 702) / 394, hy = 808 + 60 * u; return [x, y > hy ? hy + (y - hy) * k : y]; });
  const lidO = lid(curve([[702, 808], [640, 876], [592, 930], [574, 968], [586, 1012], [634, 1056], [700, 1084], [790, 1097], [880, 1088], [948, 1066], [1004, 1024], [1034, 984], [1096, 868]], 5)), lidI = lid(curve([[728, 816], [670, 884], [637, 924], [627, 962], [640, 1000], [680, 1030], [740, 1052], [810, 1060], [880, 1050], [940, 1024], [985, 985], [1010, 946], [1060, 862]], 5));
  withShadow(g, o.mini ? null : { solid: [34 * s, 30 * s, '#0f0d8e'], hatch: [66 * s, 56 * s, '#0f0d8e'], gap: 13, lw: 6 }, q => {
    const pb = o.post ?? 1380; fill(q, [t([[926, 860], [1085, 860], [1085, pb], [926, pb]])], K); fill(q, [t([[926, 900], [1037, 900], [1037, pb], [926, pb]])], WH);
    stroke(q, [t(body)], K, lw); fill(q, [t(body)], K);
    fill(q, [t([...curve([[850, 449], [940, 404], [1040, 366], [1128, 366], [1200, 384], [1225, 402]], 6), [1020, 492], [980, 470]])], BL[4]); fill(q, [t([[1225, 402], [1250, 427], [1046, 524], [1018, 492]])], WH);
    for (const [a, b, c, d] of [[1141, 658, 1134, 827], [1186, 627, 1179, 789], [1226, 600, 1219, 757], [1264, 575, 1256, 725]]) line(q, t([[a, b], [c, d]]), BL[4], 5 * s);
    extrude(q, [t(lidO)], [10 * s, 22 * s], K, { steps: 8, lw }); fill(q, [t(lidO)], WH); fill(q, [t(lidI)], BL[4]); fill(q, [t(lid([[697, 1030], [784, 1047], [775, 1061], [691, 1046]]))], K);
    stroke(q, [t(archO)], K, lw); fill(q, [t(archO)], WH); fill(q, [t(archI)], BL[2]);
  });
  if (o.inside) { g.save(); trace(g, [t([...archI.slice(0, -2), [1108, 800], [1096, 866]])]); g.clip(); g.restore(); o.inside(g, t, s); }
  // flag: lies on the side, then swings up
  const up = kf([[104, 0], [114, 0], [116, .7], [118, 1.12], [120, .9], [122, 1], [172, 1]], f);
  if (up === 0) { fill(g, [t([[1136, 752], [1140, 730], [1228, 690], [1228, 710]])], OR[2]); fill(g, [t([[1222, 598], [1262, 584], [1262, 700], [1220, 720]])], OR[2]); }
  else { const a = (1 - up) * 58, R = place(1145, 745, 1145, 745, 1, 1, a); line(g, t(tp(R, [[1151, 490], [1144, 748]])), OR[2], 8 * s); const fl = t(tp(R, [[1112, 372], [1158, 350], [1154, 494], [1112, 518]])); stroke(g, [fl], K, 4 * s); fill(g, [fl], OR[2]); }
}
function mailWorld(g, f, o = {}) {
  g.save(); g.fillStyle = '#5fc1f5'; g.fillRect(0, 0, W, H); g.imageSmoothingEnabled = false; const sk = SKY3(); g.drawImage(sk, 0, 0, W, 900); g.restore();
  const P0 = T.m.s3_poles[104], inv = (() => { const s = P0[0]; return [1 / s, 0, -P0[2] / s, 0, 1 / s, -P0[5] / s, 0, 0, 1]; })(), sm = kf([[104, .70], [106, .82], [108, .885], [110, .94], [112, .97], [114, .98], [118, 1], [152, 1], [156, 1.01], [158, 1.02], [160, 1.04], [162, 1.07], [164, 1.11], [166, 1.17], [168, 1.26], [170, 1.42], [172, 1.7]], f), B = kf([[104, 301, 154], [106, 181, 88], [108, 120, 60], [110, 64, 33], [112, 35, 14], [114, 20, 8], [118, 4, 2], [152, -3, -1], [154, -7, -2], [156, -12, -8], [158, -24, -11], [160, -46, -22], [162, -80, -34], [164, -120, -52], [166, -180, -78], [168, -260, -110], [170, -390, -160], [172, -600, -240]], f), M = mul([sm, 0, B[0], 0, sm, B[1], 0, 0, 1], inv);
  const cl = (k) => { const [x, y, w, h] = kf(CLOUD3[k], f), c = cloudC(x, y, w, h); g.fillStyle = lin(g, 0, y + h * .35, 0, y + h, [[0, '#fbfcfe'], [.3, '#eef5fb'], [1, '#a8d6f7']]); for (const e of c) { trace(g, [e]); g.fill(); } };
  if (f < 150) cl('M'); cl('L'); cl('R');
  const tx = [stipple('h0', W, 500, [[0, '#6fc4f6'], [1, '#93d3f8']], { at: () => .5, hard: 1.2, seed: 8, cell: 3 }), stipple('h1', W, 500, [[0, '#4ab3f3'], [1, '#5fc3f6']], { at: () => .5, hard: 1, seed: 9, cell: 3 }), null, stipple('h3', W, 500, [[0, '#1650e0'], [1, '#1c70ec']], { at: () => .5, hard: 1.2, seed: 11, cell: 3 }), null];
  HILLS3.forEach(([c, p], i) => { const q = tp(M, ground(p)); fill(g, [q], c); if (tx[i]) { g.save(); trace(g, [q]); g.clip(); g.imageSmoothingEnabled = false; g.drawImage(tx[i], 0, 580, W, 500); g.imageSmoothingEnabled = true; g.restore(); } if (i === 1) powerLines(g, M); });
  const b = tp(M, [[0, 900]])[0][1]; if (b < H) { g.fillStyle = lin(g, 0, b, 0, H, [[0, 'rgba(18,17,182,0)'], [1, 'rgba(8,8,110,.45)']]); g.fillRect(0, b, W, H - b); }
  if (o.mini) mailbox(g, 104, { mini: true, post: 1380 });
}
function powerLines(g, M) {
  const P = [[1262, 606, 682, 10], [1354, 595, 685, 14], [1468, 578, 694, 20], [1610, 557, 702, 26]], s = scaleOf(M), K = INK;
  P.forEach(([x, y, b, w], i) => { const t = p => tp(M, p), lw = [3, 4, 6, 8][i] * s; line(g, t([[x, y], [x, b]]), K, lw); line(g, t([[x - w, y + w * .6], [x + w, y + w * .6]]), K, lw); for (const k of [-1, 1]) line(g, t([[x + k * w * .8, y + w * .2], [x + k * w * .8, y + w * .6]]), K, lw * .8); if (i) { const p = P[i - 1]; for (const k of [-.9, .9]) { const a = [p[0] + k * p[3], p[1] + p[3] * .6], c = [x + k * w, y + w * .6], m = [(a[0] + c[0]) / 2, (a[1] + c[1]) / 2 + 22]; line(g, t(curve([a, m, c], 8)), K, 1.8 * s); } } });
}
// envelopes: key -> [frame, centre x, centre y, width, height, rotation]
const ENV3 = {
  top: [[112, 841, 478, 222, 116, -18], [114, 655, 340, 470, 246, -10]],
  mid: [[120, 1030, 462, 200, 112, -14], [122, 1268, 330, 452, 244, -9.5]],
  A: [[116, 530, 664, 112, 92, 28], [118, 372, 690, 244, 138, -8], [120, 300, 722, 232, 140, 2]],
  B: [[116, 654, 728, 160, 116, 22], [118, 412, 876, 320, 170, 16], [120, 110, 960, 330, 250, 18]],
  C: [[118, 1220, 742, 130, 120, 38], [120, 1256, 782, 84, 74, 36], [122, 1376, 848, 152, 108, -8], [124, 1430, 892, 160, 108, 8], [126, 1432, 922, 136, 96, 8], [128, 1410, 958, 150, 96, 2], [144, 1402, 964, 128, 96, -10], [154, 1402, 966, 128, 96, -8], [160, 1456, 1012, 136, 100, -4], [162, 1500, 1034, 160, 110, -6], [164, 1550, 1064, 170, 120, -8]],
  F: [[120, 1490, 896, 320, 190, -12], [122, 1880, 952, 180, 260, 20]],
  H: [[116, 1254, 644, 36, 36, 20], [118, 1470, 664, 168, 106, -8], [120, 1608, 682, 246, 168, 14], [122, 1664, 718, 262, 170, 20], [124, 1642, 748, 222, 140, 17], [126, 1528, 696, 262, 172, 6], [128, 1450, 750, 272, 178, 1], [150, 1448, 742, 280, 178, 1], [152, 1472, 830, 296, 168, 9], [154, 1496, 856, 280, 166, 12], [156, 1504, 862, 284, 168, 10], [158, 1520, 868, 290, 172, 16], [160, 1530, 844, 316, 200, 6], [162, 1520, 840, 324, 210, 0], [164, 1512, 806, 344, 226, -9], [166, 1482, 748, 372, 250, -18]]
};
function env5(g, e, o) { const [x, y, w, h, r] = e; envelope(g, x, y, w, h, r, { lw: Math.max(5, w * .042), edge: Math.max(4, w * .02), depth: [w * .03, h * .14], shadow: { solid: [w * .12, h * .14, 'rgba(60,50,180,.75)'] }, ...o }); }
// block letters with halftone fill and orange sides
// from f156 the whole title is one rigid push-in: scale and offset against f144, read from the A of READ and the M of MAIL; last two drawings measured by hand
const PUSH3 = { 170: [2.113, -1071, -629], 172: [2.6, -1612, -986] };
const push3 = f => { if (PUSH3[f]) return PUSH3[f]; const L = T.let, A = L.MAIL_A, M = L.MAIL_M, z = (M[f][0] - A[f][0]) / (M[144][0] - A[144][0]); return [z, (A[f][0] + M[f][0] - z * (A[144][0] + M[144][0])) / 2, (A[f][1] + M[f][1] - z * (A[144][1] + M[144][1])) / 2]; };
// the pushed title also leans clockwise by about a degree, measured on READ and MAIL
const TILT3 = [[154, 0], [156, 0], [158, 1.1], [160, 1.45], [162, 1.6], [164, 1.5], [166, 1.2], [168, .5], [170, 0], [172, 0]];
function tilt3(x, y, f) { const a = rad(k1(TILT3, f)); return [824 + (x - 824) * Math.cos(a) - (y - 280) * Math.sin(a), 280 + (x - 824) * Math.sin(a) + (y - 280) * Math.cos(a)]; }
function mailTitle(g, f0) {
  const ph = f0 >= 156 ? push3(f0) : null, f = ph ? 144 : f0, zz = ph ? ph[0] : 1, ty = ph ? ph[2] : 0;
  const sets = [['READ', ['R', 'E', 'A', 'D'], 0], ['THE', ['T', 'H', 'E2'], 1], ['MAIL', ['M', 'A2', 'I', 'L'], 0]], z = f < 154 ? 1 : kf([[154, 1], [156, 1.03], [158, 1.06], [160, 1.12], [162, 1.19], [164, 1.32], [166, 1.54], [168, 1.86], [170, 2.15]], f) * zz, all = [];
  for (const [w, ks, warm] of sets) ks.forEach(k => {
    let tr = T.let['MAIL_' + k] && T.let['MAIL_' + k][f], cs = MAILC[k]; const [a, b, c, d] = bbox(cs), first = { READ: 118, THE: 124, MAIL: 126 }[w]; let lines = 0, slab = 0;
    if (f >= first && f < 170) { if (w === 'THE' && f < 168) tr = [(a + c) / 2 + (T.let.MAIL_T[f][0] - 894), (b + d) / 2 + (T.let.MAIL_D[f][1] - 252) + (f >= 154 || f < 130 ? 10 : f >= 150 ? 8 : 0), c - a, 0, 0, d - b]; lines = f <= first ? .45 : 0; }
    else if (w === 'READ' && f === 116) { const q = { R: [124, 98, 322, 478], E: [300, 98, 452, 470], A: [470, 110, 690, 470], D: [690, 112, 880, 470] }[k]; tr = [(q[0] + q[2]) / 2, (q[1] + q[3]) / 2, q[2] - q[0], 0, 0, q[3] - q[1]]; slab = 1; lines = 1; }
    else if (w === 'MAIL' && f === 124) { const q = { M: [1126, 90, 1382, 500], A2: [1376, 92, 1560, 506], I: [1556, 96, 1650, 500], L: [1650, 100, 1806, 530] }[k]; tr = [(q[0] + q[2]) / 2, (q[1] + q[3]) / 2, q[2] - q[0], 0, 0, q[3] - q[1]]; slab = 1; lines = 1; }
    else if (w === 'THE' && f === 120) { const i = ks.indexOf(k); tr = [918 + i * 46, 296 - i * 6, 46, -4, -10, 130]; }
    else if (w === 'THE' && f === 122) { const i = ks.indexOf(k); tr = [890 + i * 98, 192, 88, 0, 0, 236]; }
    else if (f === 170) { if (w === 'READ' || w === 'THE' || k === 'M' || k === 'A2') { const s = 2.15; tr = [(a + c) / 2 * s - 1180, (b + d) / 2 * s - 560, (c - a) * s, 60, -30, (d - b) * s]; } else return; } else if (f > 170) return;
    if (!tr) return; let sh = cs; if (slab) sh = [hull(cs[0])]; all.push({ cs: glyphC(sh, tr).map(p => roundC(ph ? p.map(([x, y]) => tilt3(x * zz + ph[1], y * zz + ph[2], f0)) : p, 11 * z)), warm, lines, w, tr });
  });
  if (!all.length) return;
  withShadow(g, { solid: [38 * z, 56 * z, '#0f0d8e'], hatch: [72 * z, 92 * z, '#0f0d8e'], gap: 14, lw: 6.5 }, q => {
    const V = [950, 0], dv = p => [(V[0] - p[0]) * .05, 40 * z];
    for (const L of all) extrude(q, L.cs, dv, INK, { lw: 8 * z, steps: 6 });
    for (const L of all) { extrude(q, L.cs, dv, OR[2], { steps: 20 }); }
    for (const L of all) { const b = bbox(L.cs); halftone(q, [b && L.cs[0].map(p => { const d = dv(p); return [p[0] + d[0], p[1] + d[1]]; })], '#a83a06', 13 * z, (x, y) => .55); }
    for (const L of all) {
      const b = bbox(L.cs), w = 8 * z; stroke(q, L.cs, INK, w); fill(q, L.cs, L.warm ? '#fdd6ae' : '#fbfcfe');
      const y0 = L.warm ? 60 : 215, y1 = L.warm ? 330 : 560; halftone(q, L.cs, L.warm ? OR[3] : '#63c0f4', 12 * z, (x, y) => clamp(((y - ty) / z - y0) / (y1 - y0) / (ph ? 1 + (zz - 1) * 1.6 : 1)) * (ph ? 1.2 - Math.min(.55, (zz - 1) * .9) : 1.2));
      if (L.lines) { q.save(); trace(q, L.cs); q.clip('evenodd'); q.globalAlpha = L.lines === 1 ? 1 : .3; const B = L.w === 'READ' ? [124, 98, 880, 470] : [1126, 84, 1800, 510], lx = (a, c) => [lerp(B[0], B[2], a), lerp(B[1], B[3], c)]; line(q, [lx(0, 0), lx(.5, .56), lx(1, .0)], INK, 10); for (let i = 0; i < 26; i++) { const u = i / 26; fill(q, [[lx(u + .012, .8), lx(u + .03, .8), lx(u + .018, .88), lx(u, .88)]], i % 2 ? BL[3] : OR[2]); } q.restore(); }
    }
  });
}
SCENES.push({
  id: 'S3', name: 'Read the mail', from: 104, to: 173, draw(g, f) {
    mailWorld(g, f); const b = T.ball[f], e = T.eyes[f], K = INK;
    const E = (k, o) => { const t = ENV3[k], fr = t[0][0], to = t[t.length - 1][0]; if (f >= fr && f <= to) env5(g, kf(t, f), o); };
    const behind = f >= 112 && f <= 168;
    if (!behind && f < 110) mailbox(g, f);
    mailTitle(g, f);
    if (f === 120) E('mid');
    if (f >= 110) mailbox(g, f, {
      inside: (q, t, s) => {
        if (f < 112) return; const c = t([[920, 815]])[0]; fill(q, [ellC(c[0], c[1], 130 * s, 22 * s, 40, 8)], '#100e8c');
        // the ball sits inside, cut by the right wall of the opening
        q.save(); if (f < 170) { const cl = t([[600, 200], [1096, 200], [1096, 700], [1073, 752], [1067, 900], [600, 1100]]); trace(q, [cl]); q.clip(); } heroBall(q, b, e, { rim: '#12243a' }); q.restore();
      }
    });
    if (f < 112) { withShadow(g, f > 104 ? { hatch: [60, 60, '#1517c8'], gap: 13, lw: 6 } : null, q => fill(q, [ellC(b[0], b[1], b[2] - 2, b[3] - 2, 60, b[4])], INK)); heroBall(g, b, e, { rim: '#241238' }); }
    if (f <= 114) E('top'); if (f === 122) E('mid');
    if (f >= 116 && f < 122) E('A'); E('B', { seal: OR[2] });
    const M = (n) => nearest(T.m[n], f), q4 = (m, q) => tp(m, q);
    if (f >= 122 && f <= 166) { const m = M('s3_envL'), s = scaleOf(m); envelope(g, 0, 0, 190 * s, 130 * s, 0, { quad: q4(m, [[215, 748], [401, 706], [427, 833], [241, 872]]), depth: [25 * s, 15 * s], edge: 5 * s, lw: 9 * s, shadow: { solid: [24 * s, 26 * s, 'rgba(50,50,190,.8)'] } }); }
    if (f >= 120 && f <= 164) { const m = f < 124 ? place(556, 975, { 120: 620, 122: 600 }[f], { 120: 836, 122: 872 }[f], 1.05, 1.05, 4) : M('s3_envS'), s = scaleOf(m); envelope(g, 0, 0, 127 * s, 85 * s, 0, { quad: q4(m, [[500, 926], [617, 940], [606, 1018], [491, 1005]]), depth: [12 * s, 12 * s], edge: 4 * s, lw: 7 * s, shadow: { solid: [20 * s, 22 * s, 'rgba(60,50,180,.75)'] } }); }
    E('C'); E('F');
    if (f < 168) { // sealed envelope with the letter that rises out of it
      const e5 = kf(ENV3.H, f); if (f >= 116) {
        let quad = null; if (f >= 130 && f <= 150) { const m = M('s3_envH'); quad = q4(m, [[1282, 699], [1560, 667], [1576, 853], [1302, 875]]); if (f === 150) quad = tp(place(1432, 785, 1448, 752, 1, 1, 5), [[1284, 702], [1559, 664], [1576, 849], [1305, 877]]); }
        const rise = kf([[128, 0], [130, .34], [132, .72], [134, 1], [136, 1], [144, .97], [146, .95], [148, .72], [150, .22], [152, 0]], f);
        if (rise > 0 && quad) { const Q = quadM(quad), u = (a, b) => ap(Q, [a, b]), top = .06 - .92 * rise, L = [u(.07, top), u(.86, top), u(.86, .2), u(.07, .2)]; extrude(g, [L], [-13, 12], K, { steps: 6, lw: 8 }); stroke(g, [L], K, 8); fill(g, [L], WH); for (const [k, w] of [[.12, .62], [.31, .52], [.5, .58], [.69, .42]]) if (k < rise * .95) fill(g, [[u(.15, top + k), u(.15 + w, top + k), u(.15 + w, top + k + .07), u(.15, top + k + .07)]], K); }
        env5(g, e5, { seal: PU[5], sealR: .125, flap: .5, depth: [-22, 24], quad }); }
    } else if (f === 168) env5(g, [1400, 660, 300, 200, 40], { quad: [[1208, 604], [1372, 492], [1588, 736], [1408, 840]], seal: PU[5], sealX: .6, depth: [-20, 10] });
    else { // the envelope's address side as it spins toward the lens
      const q = f === 170 ? [[936, 444], [1316, 544], [1264, 736], [896, 604]] : [[608, 384], [930, 160], [1300, 690], [940, 940]], Q = quadM(q), u = (a, b, w, h) => [ap(Q, [a, b]), ap(Q, [a + w, b]), ap(Q, [a + w, b + h]), ap(Q, [a, b + h])];
      withShadow(g, { solid: [50, 40, '#0f0d8e'] }, t => { extrude(t, [q], f === 170 ? [18, 22] : [86, -26], K, { steps: 14, lw: 10 }); stroke(t, [q], K, 8); fill(t, [q], WH); fill(t, [f === 170 ? u(.14, .12, .42, .16) : u(.1, .1, .42, .26)], PU[5]); for (const [a, h] of [[.3, .5], [.44, .42], [.58, .36]]) fill(t, [f === 170 ? u(a + .18, .86 - h * .9, .06, h * .7) : u(a + .16, .3, .06, h)], K); });
    }
    if (f === 120) { } const h = HANDS.s3[f]; if (h) hand(g, h[0], h[1], h[2], h[3], { shadow: { solid: [h[2] * 1.6, h[2] * 1.4, 'rgba(50,60,190,.8)'] } });
    grain(g, f, { n: 120 });
  }
});
