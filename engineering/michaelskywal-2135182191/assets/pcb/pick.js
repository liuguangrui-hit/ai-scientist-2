// What is under the pointer: a component, or in the drawing a track. Works in board millimetres.
import { mm } from './pack.js';

// ray through a screen point: board coordinates at height z
export function ground(v, x, y, z) {
  const R = v.R, a = (x - v.ctr[0]) / v.k - R[6] * z, b = -(y - v.ctr[1]) / v.k - R[7] * z;
  // solve right·p = a, up·p = b for the two in-plane axes
  const c = R[0], s = R[3], p = R[1], q = R[4], d = c * q - s * p; if (Math.abs(d) < 1e-3) return null;
  return [(a * q - s * b) / d + 40, 50 - (c * b - a * p) / d];
}

export function part(v, boxes, x, y, rise) {
  let best = null, top = -1e9; const up = v.V[2] >= 0;
  for (const b of boxes) {
    if (b.back === (up ? 1 : 0)) continue; const h = rise(b), zt = up ? b.hi[2] + h : b.lo[2] + h, zb = up ? Math.max(0, b.lo[2] + h) : Math.min(-1.6, b.hi[2] + h), A = ground(v, x, y, zt), B = ground(v, x, y, zb); if (!A || !B) continue;
    // the ray enters the box at the top face or through a side
    let t0 = 0, t1 = 1; for (let i = 0; i < 2; i++) { const d = B[i] - A[i], m = .12; let u = (b.lo[i] - m - A[i]) / (d || 1e-9), w = (b.hi[i] + m - A[i]) / (d || 1e-9); if (Math.abs(d) < 1e-9) { if (A[i] < b.lo[i] - m || A[i] > b.hi[i] + m) { t0 = 2; break; } continue; } if (u > w) [u, w] = [w, u]; t0 = Math.max(t0, u); t1 = Math.min(t1, w); }
    if (t0 > t1) continue; const z = (zt + (zb - zt) * t0) * (up ? 1 : -1); if (z > top) { top = z; best = b; }
  }
  return best;
}

// nearest visible track or pad in the drawing; r = reach in mm
export function net(b, x, y, r, f, show, only, layer = -1) {
  const p = b.p, g = p.seg, h = b.hist, on = h && h.p[h.k + 'On']; let best = -1, d0 = r;
  for (let i = 0; i < p.segL.length; i++) {
    const L = p.segL[i]; if (!show[L] || (layer >= 0 && L !== layer) || (only && !only[4 * p.segN[i] + 3]) || (on && f < h.t[on[i]])) continue;
    const ax = g[5 * i], ay = g[5 * i + 1], bx = g[5 * i + 2] - ax, by = g[5 * i + 3] - ay, l = bx * bx + by * by, t = l ? Math.max(0, Math.min(1, ((x - ax) * bx + (y - ay) * by) / l)) : 0, d = Math.hypot(ax + bx * t - x, ay + by * t - y) - g[5 * i + 4] + (L ? .02 : 0);
    if (d < d0) { d0 = d; best = p.segN[i]; }
  }
  if (layer > 0) return best;
  for (let i = 0; i < p.padL.length; i++) {
    if (!(p.padL[i] & 1) || (only && !only[4 * p.padN[i] + 3])) continue; const ax = mm(p.padA[2 * i]), ay = mm(p.padA[2 * i + 1]), bx = mm(p.padB[2 * i]) - ax, by = mm(p.padB[2 * i + 1]) - ay, l = bx * bx + by * by, t = l ? Math.max(0, Math.min(1, ((x - ax) * bx + (y - ay) * by) / l)) : 0, d = Math.hypot(ax + bx * t - x, ay + by * t - y) - p.padH[2 * i] / 1024;
    if (d < d0 - .02) { d0 = d; best = p.padN[i]; }
  }
  return best;
}
