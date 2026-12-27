// Raw deflate decoder for browsers without DecompressionStream
export function inflate(src) {
  let pos = 0, bit = 0, nb = 0, out = new Uint8Array(Math.max(src.length * 5, 65536)), n = 0;
  const bits = c => { while (nb < c) { if (pos >= src.length) throw new Error('deflate'); bit |= src[pos++] << nb; nb += 8; } const v = bit & ((1 << c) - 1); bit >>>= c; nb -= c; return v; };
  const room = k => { if (n + k > out.length) { const o = new Uint8Array(Math.max(out.length * 2, n + k)); o.set(out); out = o; } };
  const tree = L => {
    const cnt = new Uint16Array(16), off = new Uint16Array(16), sym = new Uint16Array(L.length);
    for (const l of L) cnt[l]++;
    cnt[0] = 0;
    for (let i = 1; i < 16; i++) off[i] = off[i - 1] + cnt[i - 1];
    for (let i = 0; i < L.length; i++) if (L[i]) sym[off[L[i]]++] = i;
    return { cnt, sym };
  };
  const read = t => { let c = 0, f = 0, ix = 0; for (let l = 1; l < 16; l++) { c |= bits(1); const k = t.cnt[l]; if (c - k < f) return t.sym[ix + c - f]; ix += k; f = (f + k) << 1; c <<= 1; } throw new Error('deflate'); };
  const LB = [3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 15, 17, 19, 23, 27, 31, 35, 43, 51, 59, 67, 83, 99, 115, 131, 163, 195, 227, 258], LX = [0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0];
  const DB = [1, 2, 3, 4, 5, 7, 9, 13, 17, 25, 33, 49, 65, 97, 129, 193, 257, 385, 513, 769, 1025, 1537, 2049, 3073, 4097, 6145, 8193, 12289, 16385, 24577], DX = [0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13];
  let fix;
  for (let last = 0; !last;) {
    last = bits(1); const type = bits(2);
    if (type === 0) { bit = 0; nb = 0; const l = src[pos] | src[pos + 1] << 8; pos += 4; room(l); out.set(src.subarray(pos, pos + l), n); n += l; pos += l; continue; }
    let lt, dt;
    if (type === 1) {
      if (!fix) { const l = new Uint8Array(288).fill(8); l.fill(9, 144, 256); l.fill(7, 256, 280); fix = [tree(l), tree(new Uint8Array(30).fill(5))]; }
      [lt, dt] = fix;
    } else {
      const hl = bits(5) + 257, hd = bits(5) + 1, hc = bits(4) + 4, cl = new Uint8Array(19), O = [16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15];
      for (let i = 0; i < hc; i++) cl[O[i]] = bits(3);
      const ct = tree(cl), L = new Uint8Array(hl + hd);
      for (let i = 0; i < hl + hd;) { const s = read(ct); if (s < 16) L[i++] = s; else { const v = s === 16 ? L[i - 1] : 0; let r = s === 16 ? 3 + bits(2) : s === 17 ? 3 + bits(3) : 11 + bits(7); while (r--) L[i++] = v; } }
      lt = tree(L.subarray(0, hl)); dt = tree(L.subarray(hl));
    }
    for (;;) {
      const s = read(lt);
      if (s < 256) { room(1); out[n++] = s; } else if (s === 256) break; else {
        const l = LB[s - 257] + bits(LX[s - 257]), d = read(dt), q = DB[d] + bits(DX[d]);
        room(l); for (let i = 0; i < l; i++, n++) out[n] = out[n - q];
      }
    }
  }
  return out.subarray(0, n);
}
