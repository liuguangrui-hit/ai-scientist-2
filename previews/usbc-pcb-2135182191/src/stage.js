// Words around the boards. Units are those of the post (1080 wide); L.s converts them to CSS pixels.
import * as Show from './show.js';
const $ = q => document.querySelector(q);
const BASE = .812;                                             // baseline of the typeface inside a line of height 1em
const mix = (a, b, t) => a + (b - a) * t;

export class Stage {
  constructor() {
    this.root = $('#stage'); this.el = {}; this.root.querySelectorAll('[data-t]').forEach(e => { this.el[e.dataset.t] = e; });
    this.last = {}; this.note = null;
  }

  // focus: -1 left board alone, 0 both, 1 right board alone
  apply(L, focus = 0) {
    this.L = L; this.last = {}; const { s, wide } = L, F = L.F, t = Math.abs(focus), E = this.el, X = x => L.x0 + x * s, Y = y => L.y0 + y * s, side = (L.W - 984 * s) / 2;
    const put = (k, x, y, size, q = 1) => { const e = E[k], z = size * s * q; e.style.fontSize = z + 'px'; e.style.left = x + 'px'; e.style.top = y - BASE * z + 'px'; };
    const q = mix(1, F.q, t), low = (F.low - Y(764)) * t, up = (F.high - Y(184)) * t, big = wide ? 0 : low + 104 * s * (q - 1);
    put('title', X(540), Y(61) + up, Y(61) < 62 ? Math.min(56, (L.W / 2 - 52) / (s * 7.72)) : 56); put('sub', X(540), Y(108) + up, 38);
    [[-1, 280, 'l', 'p'], [1, 800, 'r', 'p']].forEach(([sg, x, c]) => {
      const on = focus * sg > 0 ? t : 0, away = focus * sg < 0 ? -sg * 0 : 0, cx = mix(X(x), L.W / 2, on) + away, a = mix(1, F.q, on), lo = Y(764) + low;
      put('h' + c, cx, Y(184) + up - 15 * s * a, 46, a); put('d' + c, cx, lo + 52 * s * a, 46, a); put('c' + c, cx, lo + 100.3 * s * a, 40, a);
      const e = E['p' + c]; e.style.left = cx + 'px'; e.style.fontSize = 38 * s * a + 'px'; e.style.lineHeight = 42 / 38; e.dataset.y1 = lo + (65 - 42 / 2 - 38 * (BASE - .5)) * s * a; e.dataset.y2 = lo + (44 - 42 / 2 - 38 * (BASE - .5)) * s * a;
    });
    E.nofill.classList.toggle('left', wide);
    if (wide) {
      const z = Math.min(1, (side / s - 80) / 452), g = Math.max(z, .74), ax = X(48) - side / 2 - 4 * s, bw = 290 * g * s, bx = X(1032) + (side - bw) / 2, cy = Y(474), gx = (1 - 1) * t;
      put('note', X(540), Y(912) + low, 38); put('clock', ax + gx, cy + 24 * s, 132 * z); put('speed', ax, cy + (24 + 66 * Math.max(z, .8)) * s, 38 * g);
      put('legend', bx + 36 * s * g, cy - 59 * s * g, 36 * g); this.root.style.setProperty('--g', 36 * s * g + 'px'); put('nofill', bx, cy + 97 * s * g, 36 * g);
      L.bar = [X(52), Math.min(L.avail - 14 * s, Y(912)), 976 * s, 8 * s];
    } else {
      put('note', X(540), Y(1037) + big, 38); put('clock', X(280), Y(1056) + big, 132); put('speed', X(280), Y(1121) + big, 38);
      put('legend', X(726.65), Y(978.3) + big, 36); this.root.style.setProperty('--g', 36 * s + 'px'); put('nofill', X(800), Y(1135) + big, 36);
      L.bar = [X(52), Y(1216) + big, 976 * s, 8 * s];
    }
    // numbers and key of a highlight view
    const D = wide ? [40, 72, 120, 152] : [56, 106, 178, 228], lo = Y(764) + low;
    [[-1, 280, 'l'], [1, 800, 'r']].forEach(([sg, x, c]) => { const on = focus * sg > 0 ? t : 0, a = mix(1, F.q, on), cx = mix(X(x), L.W / 2, on); put('n1' + c, cx, lo + D[0] * s * a, wide ? 42 : 46, a); put('n2' + c, cx, lo + D[2] * s * a, wide ? 42 : 46, a); });
    const a = mix(1, F.q, t), K = E.key; put('n1c', X(540), lo + D[1] * s * a, wide ? 34 : 38, wide ? 1 : Math.min(a, L.W * .94 / (690 * s))); put('n2c', X(540), lo + D[3] * s * a, wide ? 34 : 38, wide ? 1 : Math.min(a, L.W * .94 / (690 * s)));
    K.classList.toggle('col', wide); K.style.fontSize = 38 * s * (wide ? Math.max(.74, Math.min(1, (side / s - 40) / 452)) : Math.min(a, 1.25)) + 'px'; K.style.width = wide ? 'auto' : Math.min(L.W * .94, 670 * s * a) + 'px'; K.style.left = wide ? X(1032) + Math.max(14 * s, side * .16) + 'px' : X(540) + 'px'; this.keyY = [wide ? Y(474) : lo + 34 * s * a, wide ? Y(474) : lo + 262 * s * a]; K.style.top = this.keyY[1] + 'px';
    const b = E.bar.style; b.left = L.bar[0] + 'px'; b.top = L.bar[1] + 'px'; b.width = L.bar[2] + 'px'; b.height = L.bar[3] + 'px';
  }

  text(k, v) { if (this.last[k] === v) return; this.last[k] = v; const e = this.el[k]; e.textContent = ''; v.split('|').forEach((t, i) => { if (i) e.append(document.createElement('br')); e.append(t); }); }
  vis(k, a) { a = a < .004 ? 0 : a > .996 ? 1 : Math.round(a * 250) / 250; if (this.last['v' + k] === a) return; this.last['v' + k] = a; const s = this.el[k].style; s.opacity = a; s.visibility = a ? 'visible' : 'hidden'; }
  capt(side, key, f, a) { const e = this.el[key], t = Show.caption(side, f); this.text(key, t); this.vis(key, t ? a : 0); const y = t.includes('|') ? e.dataset.y2 : e.dataset.y1; if (this.last[key + 'y'] !== y) { this.last[key + 'y'] = y; e.style.top = y + 'px'; } }

  // rows of numbers, key of colours; a = strength
  marks(m, a, q, focus) {
    const rows = m && m.rows || [], l = q * (1 - Math.min(1, Math.max(0, focus) * 1.6)), r = q * (1 - Math.min(1, Math.max(0, -focus) * 1.6));
    [0, 1].forEach(i => { const w = rows[i], n = 'n' + (i + 1); if (w) { this.text(n + 'l', w[0]); this.text(n + 'r', w[1]); this.text(n + 'c', w[2]); } this.vis(n + 'l', w ? a * l : 0); this.vis(n + 'r', w ? a * r : 0); this.vis(n + 'c', w ? a * q : 0); });
    const k = m && m.key; if (k && this.last.key !== m.name) { this.last.key = m.name; const e = this.el.key; e.textContent = ''; k.forEach(([c, t]) => { const p = document.createElement('span'), d = document.createElement('i'); d.style.background = c; p.append(d, t); e.append(p); }); e.style.top = this.keyY[rows.length ? 1 : 0] + 'px'; } this.vis('key', k ? a * q : 0);
  }

  // quiet 0..1 fades the words while somebody looks closely; note replaces the result lines of a highlight
  update(f, quiet, focus, note) {
    f = Math.floor(f); const run = Show.running(f), q = 1 - quiet, t = Math.abs(focus), all = q * (1 - Math.min(1, t * 1.6)), l = q * (1 - Math.min(1, Math.max(0, focus) * 1.6)), r = q * (1 - Math.min(1, Math.max(0, -focus) * 1.6)), h = note ? 0 : 1;
    this.vis('title', all); this.vis('sub', all); this.vis('hl', l); this.vis('hr', r);
    this.vis('dl', h && (!run || f >= Show.DONE.left) ? l : 0); this.vis('dr', h && !run ? r : 0); this.vis('cl', h && !run ? l : 0); this.vis('cr', h && !run ? r : 0); this.vis('note', h && !run ? q : 0);
    this.capt('left', 'pl', run && h ? f : 0, l); this.capt('right', 'pr', run && h ? f : 0, r);
    for (const k of ['clock', 'speed', 'nofill']) this.vis(k, run && h ? q : 0); this.vis('legend', run && h ? q : 0); this.vis('bar', run && h ? 1 : 0);
    if (run) { this.text('clock', Show.clock(f)); const p = Math.min(1, (f - Show.RUN0) * 10 / 12626); if (this.last.p !== p) { this.last.p = p; this.el.fill.style.transform = `scaleX(${p})`; } }
  }
}
