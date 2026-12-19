// Scene 4: SORT IT OUT. Green halftone wall, checker floor, a three-drawer cabinet, hands that file the mail.
'use strict';
const SH4 = (k = 1, a = 1) => ({ solid: [24 * k, 22 * k, '#05725e'], hatch: [62 * k, 56 * k, '#05725e'], gap: 13, lw: 6, alpha: a });
const CAB174 = place(743, 587, 882, 565, .361, .385);
const CAMX4 = [[264, 0], [266, -10], [268, -25], [270, -52], [272, -92], [274, -153], [276, -246], [278, -388], [280, -601], [282, -1001], [284, -1624], [286, -2240], [288, -2600]];
function wall4(g, M) {
  const P = p => tp(M, p), S = 110.6, inv = scaleOf(M); // two-tone stripes
  fill(g, [[[0, 0], [W, 0], [W, H], [0, H]]], GR[5]); for (let i = -6; i < 20; i++) fill(g, [P(rectC(155 + i * S * 2, -700, S, 1500))], GR[6]);
  // dots shrink from a solid band at the top to nothing above the skirting board
  const pit = 26.3, row = 24.35, r = y => y < 30 ? 1.45 : kf([[30, 1.28], [80, 1.02], [150, .92], [300, .84], [430, .68], [560, .46], [650, .30], [740, .14], [775, .06]], y);
  g.fillStyle = '#07947a'; g.beginPath(); const tl = ap(M, [0, 0]);
  for (let j = -14; j < 32; j++) { const y = 20 + j * row, R = r(y) * pit / 2; if (R < 1) continue; for (let i = -16; i < 120; i++) { const x = i * pit + (j & 1 ? pit / 2 : 0) + 5, p = ap(M, [x, y]); if (p[0] < -30 || p[0] > W + 30 || p[1] < -30) continue; const q = R * inv; g.moveTo(p[0] + q, p[1]); g.arc(p[0], p[1], q, 0, 7); } }
  g.fill();
  g.fillStyle = lin(g, 0, 0, 0, 420, [[0, 'rgba(4,120,98,.35)'], [1, 'rgba(4,120,98,0)']]); g.fillRect(0, 0, W, 420); g.fillStyle = lin(g, 0, 0, W, 0, [[0, 'rgba(4,120,98,.22)'], [.12, 'rgba(4,120,98,0)'], [.88, 'rgba(4,120,98,0)'], [1, 'rgba(4,120,98,.22)']]); g.fillRect(0, 0, W, H);
}
function floor4(g, M, C) {
  const P = p => tp(M, p), col = y => .363 * (y - 487), rowY = j => 500 + 1 / (.002941 - .000247 * j); // rows measured at y 840, 864, 901, 945, 1000, 1070
  const ys = [840, 864, 901, 945, 1000, 1070, 1167, 1300, 1500, 1900];
  fill(g, [P([[-1500, 834], [5000, 834], [5000, 1900], [-1500, 1900]])], '#05725e');
  for (let j = 0; j < ys.length - 1; j++) for (let n = -26; n < 46; n++) if ((n + j) % 2 === 0) { const a = col(ys[j]), b = col(ys[j + 1]); fill(g, [P([[960 + n * a, ys[j]], [960 + (n + 1) * a, ys[j]], [960 + (n + 1) * b, ys[j + 1]], [960 + n * b, ys[j + 1]]])], GR[7]); }
  // the cabinet's shadow on the tiles
  fill(g, [tp(C || M, [[728, 1064], [768, 1030], [1080, 960], [1165, 846], [1180, 905], [1286, 935], [1375, 945], [1402, 945], [1480, 1002], [1342, 1002], [1400, 1110], [1150, 1120], [740, 1070]])], '#05725e');
}
const skirting4 = (g, M) => { const P = p => tp(M, p); fill(g, [P(rectC(-1500, 787, 6500, 53))], INK); fill(g, [P(rectC(-1500, 797, 6500, 34))], WH); };
// drawers: closed front panel, how far each one is pulled out per drawing
const DRAW4 = [
  { col: 2, q: [[757, 602], [1050, 614], [1050, 766], [763, 745]], o: [[660, 620], [981, 632], [981, 802], [668, 771]], at: [[216, 0], [218, .32], [220, .98], [222, 1.04], [224, 1.04], [226, .95], [228, .7], [230, .98], [232, 1], [234, .33], [236, .05], [238, 0]], lab: [[845, 639], [955, 644], [955, 678], [845, 677]], bar: [[854, 701], [947, 706], [947, 723], [854, 718]] },
  { col: 1, q: [[763, 752], [1050, 772], [1050, 917], [768, 893]], o: [[672, 786], [983, 820], [983, 975], [677, 931]], at: [[206, 0], [208, .45], [210, .92], [212, 1], [214, 1], [216, .97], [218, .95], [220, .62], [222, .3], [224, 0]], lab: [[849, 791], [958, 800], [958, 837], [849, 826]], bar: [[857, 853], [948, 861], [948, 878], [857, 869]] },
  { col: 0, q: [[768, 900], [1050, 925], [1050, 1070], [773, 1032]], o: [[688, 938], [990, 985], [990, 1140], [695, 1084]], at: [[194, 0], [196, .62], [198, .95], [200, 1.02], [202, 1], [208, 1], [210, .85], [212, .33], [214, 0]], lab: [[852, 943], [957, 955], [957, 986], [852, 975]], bar: [[860, 998], [949, 1010], [949, 1026], [860, 1014]] }];
const LAB4 = [OR[2], PU[5], BL[3]];
function cabinet4(g, M, f, inDrawer) {
  const P = p => tp(M, p), s = scaleOf(M), K = INK;
  withShadow(g, SH4(Math.max(.5, s)), q => {
    const top = P([[743, 587], [805, 566], [1172, 567], [1082, 600]]), side = P([[1080, 599], [1172, 567], [1160, 967], [1078, 1080]]), front = P([[743, 587], [1082, 600], [1078, 1080], [760, 1035]]);
    for (const c of [top, side, front]) { stroke(q, [c], K, 7 * s); } fill(q, [side], K); fill(q, [top], '#dcf8f2'); fill(q, [front], WH); stroke(q, [top], K, 2.5 * s);
    line(q, P([[1104, 627], [1098, 1030]]), GR[3], 2 * s); line(q, P([[1157, 605], [1151, 965]]), GR[3], 2 * s);
    fill(q, [P([[1050, 606], [1064, 607], [1063, 1078], [1049, 1075]])], K); line(q, P([[757, 601], [1062, 612]]), K, 7 * s); line(q, P([[757, 609], [1052, 620]]), K, 2.5 * s); line(q, P([[757, 602], [772, 1034]]), K, 1.6 * s);
    for (const [a, b, c, d] of [[763, 748, 1060, 769], [768, 896, 1060, 921]]) { line(q, P([[a, b], [c, d]]), K, 10 * s); line(q, P([[a, b + 10], [c, d + 10]]), K, 3 * s); } line(q, P([[774, 1033], [1062, 1077]]), K, 4 * s);
  });
  if (_pass === 1) return;
  const box = (d, t) => { const m = p => p.map((v, i) => v), Q0 = quadM(d.q), q1 = d.q.map((p, i) => [lerp(p[0], d.o[i][0], t), lerp(p[1], d.o[i][1], t)]), Q1 = quadM(q1), iQ = p => { // bilinear inverse on the closed panel
      const [a, b, , e] = d.q, u = (p[0] - lerp(a[0], e[0], .5)) / (lerp(b[0], d.q[2][0], .5) - lerp(a[0], e[0], .5)), yt = lerp(a[1], b[1], u), yb = lerp(e[1], d.q[2][1], u); return [u, (p[1] - yt) / (yb - yt)]; };
    return { q: q1, map: p => ap(Q1, iQ(p)) }; };
  const label = (d, map) => { const L = P(d.lab.map(map)); stroke(g, [L], K, 14 * s, true, 'miter'); fill(g, [L], LAB4[2 - d.col]); fill(g, [P(d.bar.map(map))], K); };
  for (let i = 2; i >= 0; i--) { const d = DRAW4[i], t = kf(d.at, f); if (t < .02) { label(d, p => p); } }
  for (let i = 2; i >= 0; i--) {
    const d = DRAW4[i], t = kf(d.at, f); if (t < .02) continue; const b = box(d, t), [A, B, C, D] = d.q, [a, e, c, h] = b.q;
    // opening, side wall, paper inside, then the panel in front
    fill(g, [P([A, [1062, B[1] + 2], [1062, C[1]], C, D])], K); fill(g, [P([e, [1056, B[1] + 8], [1056, C[1] - 12], c])], GR[4]);
    fill(g, [P([A, B, [e[0], e[1] + 12], [a[0], a[1] + 12]])], K); fill(g, [P([[A[0] + 14, A[1] + 4], [B[0] - 18, B[1] + 2], [lerp(B[0], e[0], .96) - 4, lerp(B[1], e[1], .96) + 2], [lerp(A[0], a[0], .72) + 18, lerp(A[1], a[1], .72) + 2], [A[0] + 14, A[1] + 22]])], '#eefbf8');
    fill(g, [P([[A[0] + 14, A[1] + 4], [A[0] + 170, A[1] + 12], [A[0] + 168, A[1] + 20], [A[0] + 14, A[1] + 14]])], '#cdf1ea');
    if (inDrawer) inDrawer(i);
    extrude(g, [P([a, e, c, h])], [11 * s, 2 * s], K, { steps: 5, lw: 3 * s }); fill(g, [P([a, e, c, h])], WH); line(g, P([a, e]), K, 8 * s); label(d, b.map);
  }
}
// the words, one transform per letter per drawing; entrance poses of the crowded drawings were read by eye
const FIX4 = { SORT_O: { 192: [700, 355, 90, -10, 30, 165] }, SORT_R: { 192: null, 194: [636, 312, 108, 30, 22, 270] }, SORT_T: { 192: null, 194: [822, 355, 56, 30, -20, 130] }, ITOUT_I: { 200: [1268, 236, 36, 9, -4, 196] }, ITOUT_T: { 196: null }, ITOUT_O: { 196: null, 198: null, 200: [1222, 350, 74, -30, -20, 140] }, ITOUT_U: { 196: null, 198: null, 200: [1088, 412, 20, -22, 8, 60] }, ITOUT_T2: { 196: null, 198: null, 200: null, 202: [1345, 290, 96, -60, 24, 150] } };
function words4(f) {
  const out = []; const add = (w, keys) => [...w].forEach((ch, i) => { const k = keys[i], t = T.let[k]; if (!t) return; let tr = t[Math.min(f, 264)]; const dx = f > 264 ? kf(CAMX4, f) : 0, fx = FIX4[k]; if (fx && f in fx) tr = fx[f]; if (!tr) return; tr = tr.slice(); if (f > 206 && Math.abs(tr[2]) < 60) tr[2] = Math.abs(tr[2]); if (k === 'ITOUT_T2' && f > 206) { const r = t[240]; if (Math.abs(tr[0] - r[0]) > 90) tr = r.slice(); } tr[0] += dx; out.push({ cs: glyphC(GLYPHS.x8[ch].c, tr) }); });
  if (f >= 192) add(CONTENT.sortLeft, ['SORT_S', 'SORT_O', 'SORT_R', 'SORT_T']); if (f >= 196) add(CONTENT.sortRight, ['ITOUT_I', 'ITOUT_T', 'ITOUT_O', 'ITOUT_U', 'ITOUT_T2']);
  const lean = rad(-k1([[264, 0], [270, 1], [274, 1.7], [282, 1.7]], f)); if (lean) for (const o of out) { const X = o.cs[0][0][0] < 960 + kf(CAMX4, f) ? 400 : 1530, cx = X + kf(CAMX4, f), c = Math.cos(lean), s = Math.sin(lean); o.cs = Object.assign(o.cs.map(p => p.map(([x, y]) => [cx + (x - cx) * c - (y - 290) * s, 290 + (x - cx) * s + (y - 290) * c])), { nz: o.cs.nz }); } // each title leans back as the pan takes off
  return out;
}
function mail4(g, e, o = {}) {
  const [c, x, y, w, h, r, sx, sy] = e, dir = x < 960 ? 1 : -1, M = place(0, 0, x, y, 1, 1, r); if (x < -260) return;
  const d = [dir * w * .09, h * .13], lr = rad(r); envelope(g, x, y, w, h, r, { edge: w * .012, lw: w * .055, depth: d, flap: .5 + (sy || .03), mid: clamp(.5 + (sx || 0), .4, .6), seal: { O: OR[2], P: PU[5], B: BL[3] }[c], sealR: .128, shadow: { solid: [d[0] + 22, d[1] + 22, 'rgba(5,114,94,.5)'] }, ...o });
}
SCENES.push({
  id: 'S4', name: 'Sort it out', from: 174, to: 289, draw(g, f) {
    const dx = kf(CAMX4, f), bgM = f < 186 ? T.m.s4_bg[f] : place(0, 0, dx, 0), cab = f === 174 ? CAB174 : f > 264 ? (z => place(945, 800, 945 + dx - 3, 800, z, z))(k1([[264, 1], [270, 1.003], [278, 1.007], [288, 1.008]], f)) : T.m.s4_cab[f] || I3;
    wall4(g, bgM); skirting4(g, bgM); floor4(g, bgM, f < 182 ? cab : null);
    const V = [960 + dx, 640], b = T.ball[f], list = words4(f), env = MAIL4[f] || [], inD = env.filter(e => f >= 204 && f <= 232 && ((e[0] === 'O' && e[1] > 700 && e[1] < 1000) || (f === 206 && e[0] === 'B')));
    const back = env.filter(e => !inD.includes(e)), onTop = f >= 240 || f < 186;
    twoPass(g, g => {
      if (list.length) letters3D(g, list, V, f < 198 ? .2 : .17, { edge: 13, shadow: SH4(1) });
      cabinet4(g, cab, f, i => { if (_pass === 1) return; const c = DRAW4[i].col; inD.forEach(e => { if ((e[0] === 'O' && c === 2) || (e[0] === 'B' && c === 0)) mail4(g, e, { shadow: null }); }); });
      if (b && f < 276) { const gap = f < 186 ? 1 : clamp((565 - b[1] - b[3]) / 200); if (_pass !== 1) { const c = ap(cab, [962, 574]); fill(g, [ellC(c[0], c[1], lerp(97, 22, gap), lerp(13, 4, gap))], GR[4]); } }
      if (b) { const k = b[2] / 125; withShadow(g, { solid: [26 * k, 24 * k, '#05725e'], hatch: [64 * k, 52 * k, '#05725e'], gap: 13, lw: 6 }, q => fill(q, [ellC(b[0], b[1], b[2] - 1, b[3] - 1, 60, b[4])], INK)); }
    });
    if (b) heroBall(g, b, T.eyes[f], { rim: f < 276 ? '#0f3a33' : '#2a1640' });
    if (f === 174) { // the envelope seen edge-on as it spins in
      withShadow(g, { solid: [26, 18, 'rgba(5,114,94,.8)'] }, q => { const s = [[872, 342], [903, 331], [1052, 742], [1024, 752]]; fill(q, [[[858, 268], [884, 260], [904, 332], [1062, 745], [1024, 752], [872, 342]]], INK); fill(q, [s], WH); const Q = quadM(s), u = (a, b) => ap(Q, [a, b]); for (let i = 0; i < 12; i++) fill(q, [[u(i / 12, .035), u(i / 12 + .05, .035), u(i / 12 + .05, .13), u(i / 12, .13)]], i % 2 ? OR[2] : BL[3]); fill(q, [curve([[918, 424], [952, 494], [978, 590], [944, 514], [918, 424]], 6)], INK); fill(q, [curve([[924, 440], [950, 498], [972, 572], [946, 510], [924, 440]], 6)], PU[5]); line(q, [[978, 590], [1030, 735]], INK, 3); });
    }
    for (const e of back) { if (f === 176) envelope(g, 0, 0, 264, 315, 0, { quad: [[1194, 340], [1238, 650], [1008, 688], [962, 366]], edge: 3, lw: 14, depth: [-48, -24], flap: .52, seal: PU[5], sealR: .15, sealX: 1.25, shadow: { solid: [20, 26, 'rgba(5,114,94,.5)'] } }); else mail4(g, e); }
    for (const h of HANDS.s4) { const p = h.at[f]; if (p) hand(g, p[0], p[1], p[2], p[3], { flip: p[4], cuff: h.cuff, shadow: { solid: [22, 20, 'rgba(5,114,94,.5)'] } }); }
    grain(g, f, { n: 150, col: 'rgba(190,245,230,.8)' });
  }
});
