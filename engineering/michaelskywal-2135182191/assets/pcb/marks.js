import { mm, half } from './pack.js';

// parts as plain blocks, their pads, and the capacitor lines; rows of [ab, hr, colour, 0, 0, 0]
export function simple(scene, b) {
  if (b.simple) return b.simple;
  const p = b.p, M = p.meta.marks, R = p.meta.fps['map'](() => [1e9, 1e9, -1e9, -1e9]), put = (f, x, y) => { const r = R[f]; r[0] = Math.min(r[0], x); r[1] = Math.min(r[1], y); r[2] = Math.max(r[2], x); r[3] = Math.max(r[3], y); };
  for (let i = 0; i < p.olF.length; i++) { put(p.olF[i], mm(p.olA[2 * i]), mm(p.olA[2 * i + 1])); put(p.olF[i], mm(p.olB[2 * i]), mm(p.olB[2 * i + 1])); }
  for (let i = 0; i < p.ocR.length; i++) { const r = half(p.ocR[i]), x = mm(p.ocP[2 * i]), y = mm(p.ocP[2 * i + 1]); put(p.ocF[i], x - r, y - r); put(p.ocF[i], x + r, y + r); }
  const big = [], small = [], pads = [], cap = [], lines = [], chips = new Set(M.chips);
  const box = (to, x0, y0, x1, y1, r, c) => { r = Math.min(r, (x1 - x0) / 2, (y1 - y0) / 2); const y = (y0 + y1) / 2; to.push(x0 + r, y, x1 - r, y, (y1 - y0) / 2, r, c, 0, 0, -1); };
  p.meta.fps.forEach((f, i) => {
    const [x0, y0, x1, y1] = R[i], A = (x1 - x0) * (y1 - y0), J = f[0][0] === 'J', dark = J || chips.has(i); if (f[6] || A <= 0 || !/^(J|U|L|C|R|D|Q|F|Y|X|LED|FB|SW)\d/.test(f[0])) return;
    const to = dark || A > 2.6 ? big : small, w = dark ? .19 : .15; box(to, x0, y0, x1, y1, .5, dark ? 0 : 3); box(to, x0 + w, y0 + w, x1 - w, y1 - w, .5 - w, J ? 1 : dark ? 2 : 4);
  });
  for (let i = 0; i < p.drH.length; i++) { const r = half(p.drH[i]), x = mm(p.drA[2 * i]), y = mm(p.drA[2 * i + 1]); if (r > 1.4) for (const [q, c] of [[r + .12, 0], [r - .07, 8]]) big.push(x, y, x, y, q, q, c, 0, 0, -1); }
  const pad = (to, i, c, turn) => { let ax = mm(p.padA[2 * i]), ay = mm(p.padA[2 * i + 1]), bx = mm(p.padB[2 * i]), by = mm(p.padB[2 * i + 1]); if (turn) { const cx = (ax + bx) / 2, cy = (ay + by) / 2, ux = (bx - ax) / 2, uy = (by - ay) / 2; ax = cx + uy; ay = cy - ux; bx = cx - uy; by = cy + ux; } const h = half(p.padH[2 * i]); to.push(ax, ay, bx, by, h, Math.max(half(p.padH[2 * i + 1]), Math.min(.14, h * .5)), c, 0, 0, -1); };
  for (let i = 0; i < p.padL.length; i++) if ((p.padL[i] & 1) && !(p.padL[i] & 4)) pad(pads, i, 5, p.padL[i] & 16);
  const mid = i => [(mm(p.padA[2 * i]) + mm(p.padB[2 * i])) / 2, (mm(p.padA[2 * i + 1]) + mm(p.padB[2 * i + 1])) / 2];
  for (let i = 0; i < M.caps.length; i += 3) { const [a, g, t] = M.caps.slice(i, i + 3); pad(cap, g, 5); pad(cap, a, 6); pad(cap, t, 5); lines.push(...mid(a), ...mid(t), .13, .13, 7, 0, 0, -1); }
  const q = r => scene.inst(new Float32Array(r), 10, [[1, 4, 0], [2, 2, 4], [3, 4, 6]]);
  return b.simple = { big: q(big), small: q(small), pads: q(pads), capPads: q(cap), lines: q(lines), caps: M.caps.length / 3 };
}

