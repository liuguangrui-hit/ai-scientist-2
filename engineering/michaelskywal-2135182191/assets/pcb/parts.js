// Component meshes: one shared library, one table of placements per board, baked light per vertex.
import { buffer, vao } from './gl.js';

const octa = (x, y) => { x /= 127; y /= 127; let z = 1 - Math.abs(x) - Math.abs(y); if (z < 0) { const a = (1 - Math.abs(y)) * (x >= 0 ? 1 : -1), b = (1 - Math.abs(x)) * (y >= 0 ? 1 : -1); x = a; y = b; } const l = Math.hypot(x, y, z); return [x / l, y / l, z / l]; };

// lib = unpacked parts.bin, k = 'a' | 'o', light = Uint8Array with four values per vertex (visible share of each lamp, light from other surfaces) in placement order, gain = light of each part, 128 = 1
export function expand(lib, k, light, gain) {
  const { models } = lib.meta, M = lib[k + 'M'], F = lib[k + 'F'], X = lib[k + 'X'], A = lib[k + 'A'], S = lib[k + 'S'], Z = lib[k + 'Z'];
  let nv = 0, ni = 0; for (const m of M) { nv += models[m][2]; ni += models[m][4]; }
  const buf = new ArrayBuffer(nv * 24), f = new Float32Array(buf), b = new Uint8Array(buf), n8 = new Int8Array(buf), u = new Uint16Array(buf), idx = new Uint32Array(ni), box = [];
  const nr = new Float32Array(lib.vN.length / 2 * 3); for (let i = 0; i < nr.length / 3; i++) nr.set(octa(lib.vN[2 * i], lib.vN[2 * i + 1]), 3 * i);
  let v = 0, q = 0;
  for (let p = 0; p < M.length; p++) {
    const [, v0, c, i0, e] = models[M[p]], a = A[p] / 100 * Math.PI / 180, cs = Math.cos(a), sn = Math.sin(a), x = X[2 * p] / 512 - 8, y = X[2 * p + 1] / 512 - 8, back = S[p], g = back ? -1 : 1;
    const lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9];
    for (let i = 0; i < c; i++) {
      const s = 3 * (v0 + i), mx = lib.vP[s] / 512, my = lib.vP[s + 1] / 512, mz = lib.vP[s + 2] / 512, o = v + i, w = [g * (mx * cs - my * sn) + x, y - (mx * sn + my * cs), back ? -1.6 - mz : mz];
      f.set(w, 6 * o); for (let j = 0; j < 3; j++) { lo[j] = Math.min(lo[j], w[j]); hi[j] = Math.max(hi[j], w[j]); }
      const nx = nr[s], ny = nr[s + 1]; n8[24 * o + 12] = Math.round(g * (nx * cs - ny * sn) * 127); n8[24 * o + 13] = Math.round((nx * sn + ny * cs) * 127); n8[24 * o + 14] = Math.round(g * nr[s + 2] * 127);
      b[24 * o + 15] = lib.vM[v0 + i] + (back ? 32 : 0); for (let j = 0; j < 4; j++) b[24 * o + 16 + j] = light ? light[4 * o + j] : j < 3 ? 255 : 0; u[12 * o + 10] = F[p]; b[24 * o + 22] = gain ? gain[F[p]] : 128;
    }
    for (let i = 0; i < e; i += 3) { idx[q + i] = lib.vI[i0 + i] + v; idx[q + i + 1] = lib.vI[i0 + i + 1] + v; idx[q + i + 2] = lib.vI[i0 + i + 2] + v; }
    box.push({ f: F[p], lo, hi, back, z: Z[p] / 1000 * g });       // z: height at which the post shows the part above its board
    v += c; q += e;
  }
  return { buf, idx, nv, ni, box };
}

export function mesh(gl, m) {
  const vb = buffer(gl, m.buf), ib = buffer(gl, m.idx, gl.ELEMENT_ARRAY_BUFFER), st = 24;
  return { n: m.ni, box: m.box, v: vao(gl, [{ buf: vb, loc: 0, n: 3, stride: st }, { buf: vb, loc: 1, n: 3, type: gl.BYTE, norm: true, stride: st, off: 12 }, { buf: vb, loc: 2, n: 1, type: gl.UNSIGNED_BYTE, stride: st, off: 15 }, { buf: vb, loc: 3, n: 4, type: gl.UNSIGNED_BYTE, norm: true, stride: st, off: 16 }, { buf: vb, loc: 4, n: 1, type: gl.UNSIGNED_SHORT, stride: st, off: 20 }, { buf: vb, loc: 5, n: 1, type: gl.UNSIGNED_BYTE, norm: true, stride: st, off: 22 }], ib) };
}
