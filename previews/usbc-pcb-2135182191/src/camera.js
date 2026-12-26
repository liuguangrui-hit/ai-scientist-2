// Camera of the visitor. While nobody touches the boards it is the camera of the film.
import * as Show from './show.js';
const mix = (a, b, t) => a + (b - a) * t, clamp = (v, a, b) => v < a ? a : v > b ? b : v, near = (a, b) => a + ((b - a + 540) % 360 + 360) % 360 - 180;
export const ZMAX = 14, ZMIN = .7;

export class Camera {
  constructor() { this.free = false; this.c = { az: 0, tilt: 0, zoom: 1, x: 0, y: 0 }; this.spin = [0, 0]; this.move = null; }

  film(f) { const c = Show.camera(f); return { az: c.az, tilt: c.tilt, zoom: 1, x: 0, y: 0 }; }
  take(f) { if (!this.free) { this.c = this.film(f); this.free = true; } this.move = null; this.spin = [0, 0]; }

  // glide to a view; without a target back to the film
  to(target, f, ms = 700) {
    if (!this.free) { this.c = this.film(f); this.free = true; }
    this.spin = [0, 0]; this.move = { from: { ...this.c }, target, t: 0, ms };
  }
  home(f, ms = 700) { if (this.free) this.to(null, f, ms); }

  turn(dx, dy) { this.c.az += dx; this.c.tilt = clamp(this.c.tilt + dy, 0, 180); }
  zoomAt(q, px, py) {                                         // px, py: pointer relative to the resting centre of its board
    const c = this.c, z = clamp(c.zoom * q, ZMIN, ZMAX); q = z / c.zoom; c.zoom = z; c.x = px - (px - c.x) * q; c.y = py - (py - c.y) * q;
  }
  pan(dx, dy) { this.c.x += dx; this.c.y += dy; }
  scale(q) { const m = this.move; for (const c of [this.c, m && m.from, m && m.target]) if (c && c.x !== undefined) { c.x *= q; c.y *= q; } }      // the window has another size
  hold(hw, hh) { const c = this.c, z = Math.max(0, c.zoom - .98), X = hw * z, Y = hh * z; c.x = clamp(c.x, -X, X); c.y = clamp(c.y, -Y, Y); }

  // returns true while something moves
  step(dt, f) {
    if (!this.free) return false;
    const m = this.move, c = this.c;
    if (m) {
      m.t = Math.min(1, m.t + dt / m.ms); const e = Show.smooth(m.t), g = m.target || this.film(f), a = m.az = near(m.az ?? m.from.az, g.az);
      c.az = mix(m.from.az, a, e); for (const k of ['tilt', 'x', 'y']) c[k] = mix(m.from[k], g[k] ?? m.from[k], e);
      c.zoom = Math.exp(mix(Math.log(m.from.zoom), Math.log(g.zoom ?? m.from.zoom), e));
      if (m.t === 1) { this.move = null; if (!m.target) this.free = false; }
      return true;
    }
    const s = this.spin; if (Math.abs(s[0]) + Math.abs(s[1]) < .002) return false;
    this.turn(s[0] * dt, s[1] * dt); const d = Math.exp(-dt / 220); s[0] *= d; s[1] *= d; return true;
  }
}
