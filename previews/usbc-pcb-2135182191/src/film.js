// The picture of one moment: which layers show, from where, in which light. Knows nothing about the page.
import { Scene, rotation } from './scene.js';
import * as Show from './show.js';

export const halton = (i, b) => { let f = 1, r = 0; while (i > 0) { f /= b; r += f * (i % b); i = Math.floor(i / b); } return r; };
const mix = (a, b, t) => a + (b - a) * t;

export class Film {
  constructor(gl) {
    this.gl = gl; this.scene = new Scene(gl); this.scene.artW = Math.min(2560, gl.maxTex);
    this.f = 0; this.cam = null; this.w = null; this.L = null; this.dpr = 1; this.focus = 0; this.explode = 0; this.seat = 0; this.home = 0;
    this.layers = [1, 1, 1, 1]; this.trace = 0; this.mark = null; this.markMix = 0; this.code = [null, null];
  }
  // materials, lamps and board colours come with the parts
  look(meta) { this.tint = ['astra', 'opus'].map(n => meta.look.boards[n]); this.scene.look(meta.mats, meta.look); this.scene.boards.forEach((b, i) => { b.look = this.tint[i]; }); }
  board(i, pack) { return this.scene.addBoard(pack, this.tint && this.tint[i]); }
  resize(L, dpr) { this.L = L; this.dpr = dpr; this.scene.size(Math.round(L.W * dpr), Math.round(L.H * dpr)); }
  camera() { return this.cam || Show.camera(this.f); }

  weights() { return Show.weights(this.f); }

  // resting centre of a board on the page, CSS pixels
  centre(i) { const L = this.L, t = Math.abs(this.focus), g = i ? 1 : -1, on = this.focus * g > 0 ? t : 0, off = this.focus * g < 0 ? t : 0; return [mix(L.cx[i], L.W / 2, on) + off * g * L.W * .62, mix(L.cy, L.F.cy, t)]; }
  // a board alone grows as far as the window allows while it is seen at an angle
  grow(c) { const r = this.L.F.room; return Math.max(1, Math.min(1.7, r[0], r[1] / Show.tall(c.az, c.tilt, 27 * this.explode))); }
  views() {
    const L = this.L, d = this.dpr, c = this.camera(), t = Math.abs(this.focus), { R, V } = rotation(c.az, c.tilt), k = Show.fit(c.az, c.tilt) * L.s * d * (c.zoom || 1) * mix(1, L.F.z * this.grow(c), t), split = (c.zoom || 1) > 1.01 && t < .999, w = this.w || this.weights();
    const mid = this.explode * mix(12, -15, w[2]) * Math.sin(c.tilt * Math.PI / 180) * k;      // layers taken apart stay in the middle
    return [0, 1].map(i => {
      const [x, y] = this.centre(i), a = Show.appear(i, this.f), b = this.scene.boards[i];
      return { on: !!b && (this.focus * (i ? 1 : -1) >= 0 || t < .999), board: b, R, V, k, ctr: [(x + (c.x || 0)) * d, (y + (c.y || 0)) * d + mid], art: a, page: a < 1 && this.code[i] ? this.code[i].page(this.f, k / 5.8) : null, pageAlpha: 1 - a,
        clip: split ? [Math.round((i ? mix(L.W / 2, 0, Math.max(0, this.focus)) : 0) * d), 0, Math.round((i ? L.W - mix(L.W / 2, 0, Math.max(0, this.focus)) : mix(L.W / 2, L.W, Math.max(0, -this.focus))) * d), Math.round(L.H * d)] : null };
    });
  }
  // soft shadow on the page, measured from the post: it fades while the camera turns to the view from above
  shadow(tilt) {
    const g = Math.min(this.f, Show.LAST - this.f), T = [[41, 1], [48, .78], [56, .55], [63, .28], [70, .16], [75, 0]], u = this.L.s * this.dpr; let a = g <= 41 ? 1 : 0;
    { for (let i = 1; i < T.length; i++) if (g > T[i - 1][0] && g <= T[i][0]) a = mix(T[i - 1][1], T[i][1], (g - T[i - 1][0]) / (T[i][0] - T[i - 1][0])); }
    if (this.cam) a = mix(.28 + .72 * Show.smooth(tilt / 13), a, this.home);      // on the way back to the film it changes over
    return { sigma: mix(3.3, 3.95, Math.min(1, 2 * a)) * u, dx: 0, dy: mix(4.6, 5.3, Show.smooth(tilt / 47)) * u, color: [56.5 * a, 54.2 * a, 50 * a] };
  }
  // i >= 0: one more sample of a still picture
  draw(i = -1) {
    const w = this.w || Show.weights(this.f), c = this.camera(), e = this.explode;
    const run = Show.running(this.f); this.scene.seat = this.seat;      // 0: parts float like in the post, 1: they stand on the board
    { const a = rotation(c.az, c.tilt).V, F = Show.camera(this.f), b = rotation(F.az, F.tilt).V, d = Math.acos(Math.max(-1, Math.min(1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2]))); this.scene.away = Show.smooth((d - .06) / .7); }      // how far the view has left the film
    this.scene.render(this.views(), w, run ? this.f : 1e4, {
      ui: this.L.s * this.dpr * mix(1, this.L.F.z, Math.abs(this.focus)), show: this.layers, explode: e, run, trace: this.trace, mark: this.mark, markMix: this.markMix, shadow: this.shadow(c.tilt),
      jitter: i < 0 ? null : [halton(i + 1, 2) - .5, halton(i + 1, 3) - .5], acc: i < 0 ? null : { i }
    });
  }
  still(n = 16) { for (let i = 0; i < n; i++) this.draw(i); }
}
