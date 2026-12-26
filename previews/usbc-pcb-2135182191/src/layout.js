// Places the stage of the post (1080 units wide) in any window. s converts units to CSS pixels.
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
export function layout(W, H, dock = 0) {
  const avail = H - dock, sp = Math.min(W / 1080, avail / 1236), sl = Math.min(avail / 936, W / 1560), wide = sl > sp, s = wide ? sl : sp;
  const spare = Math.max(0, avail - (wide ? 936 : 1350) * s), L = { W, H, s, wide, avail, x0: W / 2 - 540 * s, y0: spare / 2 + (wide ? 0 : Math.min(spare / 4, 95 * s)) };      // on a tall screen a little lower: the post is empty at its foot
  L.cx = [280, 800].map(x => L.x0 + x * s); L.cy = L.y0 + 474 * s;
  // one board alone: as large as the window allows, with its heading above and its lines below
  const q = wide ? 1 : clamp(W / 1080 * 3.4, 1, 1.4), head = 62 * s * q, foot = (wide ? 176 : 470 + 104 * (q - 1)) * s, z = Math.max(1, Math.min(W * .93 / (464 * s), (avail - head - foot) / (580 * s))), h = 580 * s * z, top = head + Math.max(0, (avail - head - foot - h) / 2);
  L.F = { z, q, high: top, low: top + h, cy: top + h / 2, room: [W * .93 / (464 * s * z), (avail - head - foot) / (s * z)] };
  return L;
}
