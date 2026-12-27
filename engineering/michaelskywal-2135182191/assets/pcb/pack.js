const V = '';
// Reader of the packed board files (see pipeline/packfmt.py)
import { inflate } from './inflate.js';

// a request that got lost is made again before the page gives up; V is the content mark set by build.mjs
export async function get(url, read, tries = 4) {
  for (let i = 1; ; i++) try { const r = await fetch(url + V, i > 1 ? { cache: 'reload' } : {}); if (!r.ok) throw new Error(url + ' ' + r.status); return await read(r); } catch (e) { if (i >= tries) throw e; await new Promise(r => setTimeout(r, 350 * 2.5 ** (i - 1))); }
}

async function unzip(z) {
  if (typeof DecompressionStream !== 'undefined') {
    try { return new Uint8Array(await new Response(new Blob([z]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer()); } catch (e) { /* older engines */ }
  }
  return inflate(z);
}

export const load = url => get(url, async r => unpack(new Uint8Array(await r.arrayBuffer()), url));

export async function unpack(z, url = '') {
  const b = await unzip(z), dv = new DataView(b.buffer, b.byteOffset);
  if (String.fromCharCode(b[0], b[1], b[2], b[3]) !== 'MWP1') throw new Error('bad pack ' + url);
  const n = dv.getUint32(4, true), head = JSON.parse(new TextDecoder().decode(b.subarray(8, 8 + n))), base = 8 + n, out = { meta: head.meta };
  for (const [name, t, count, comp, delta, pos] of head.arrays) {
    let p = base + pos;
    if (t === 'u1' || t === 'i1') {
      const o = t === 'u1' ? new Uint8Array(count * comp) : new Int8Array(count * comp);
      for (let c = 0; c < comp; c++) { let v = 0; for (let i = 0, k = c; i < count; i++, k += comp) { v = delta ? (v + b[p++]) & 255 : b[p++]; o[k] = v; } }
      out[name] = o;
    } else {
      const o = t === 'u2' ? new Uint16Array(count * comp) : new Int16Array(count * comp);
      for (let c = 0; c < comp; c++) {
        const lo = p, hi = p + count; p += 2 * count;
        let v = 0;
        for (let i = 0, k = c; i < count; i++, k += comp) {
          const x = b[lo + i] | b[hi + i] << 8;
          if (delta) { v = (v + ((x >>> 1) ^ -(x & 1))) & 65535; o[k] = v; } else o[k] = x;
        }
      }
      out[name] = o;
    }
  }
  return out;
}

export const mm = v => v / 512 - 8;      // packed coordinate to millimetres
export const half = v => v / 1024;       // packed half size to millimetres
export const unzz = x => (x >>> 1) ^ -(x & 1);

// Chained segments: a is relative to the previous end point, b relative to a
export function segments(p, name, w = p.meta.w) {
  const A = p[name + 'A'], B = p[name + 'B'], W = p[name + 'W'], n = W.length, o = new Float32Array(n * 5);
  let x = 0, y = 0;
  for (let i = 0; i < n; i++) {
    x = (x + unzz(A[2 * i])) & 65535; y = (y + unzz(A[2 * i + 1])) & 65535; o[5 * i] = mm(x); o[5 * i + 1] = mm(y);
    x = (x + unzz(B[2 * i])) & 65535; y = (y + unzz(B[2 * i + 1])) & 65535; o[5 * i + 2] = mm(x); o[5 * i + 3] = mm(y);
    o[5 * i + 4] = w[W[i]] / 2;
  }
  return o;
}
