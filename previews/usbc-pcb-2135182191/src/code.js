// The code panels of the time-lapse, drawn on a canvas and shown as the face of the board.
import { texture } from './gl.js';
const C = v => `rgb(${v})`, GREY = '74,86,98', NOTE = '97,109,119', BLUE = '18,86,166';

export class Code {
  constructor(gl, data) { this.gl = gl; this.d = data; this.cv = document.createElement('canvas'); this.g = this.cv.getContext('2d'); this.key = ''; this.tex = null; }

  // state at a frame: [first line, newest line, typed characters]
  at(f) { const F = this.d.frames; let a = 0, b = F.length - 1; while (a < b) { const m = (a + b + 1) >> 1; if (F[m][0] <= f) a = m; else b = m - 1; } return F[a]; }

  page(f, scale) {
    f = Math.floor(f); const st = this.at(f), s = Math.min(4, Math.max(.5, scale)), key = st + '|' + s.toFixed(2); if (key === this.key) return this.tex;
    this.key = key; const W = Math.round(466 * s), H = Math.round(582 * s), g = this.g, gl = this.gl; if (this.cv.width !== W || this.cv.height !== H) { this.cv.width = W; this.cv.height = H; }
    g.setTransform(s, 0, 0, s, s, s); g.fillStyle = C('240,246,251'); g.fillRect(-1, -1, 466, 582); g.fillStyle = C('194,209,222'); g.fillRect(-1, -1, 466, 2); g.fillRect(-1, 579, 466, 2); g.fillRect(-1, -1, 2, 582); g.fillRect(463, -1, 2, 582);
    g.font = '600 36px SS3'; g.textBaseline = 'alphabetic'; g.fontKerning = 'none';
    const [, first, last, typed] = st;
    for (let i = first; i <= last && i < first + 12; i++) {
      const [kind, ind, text] = this.d.lines[i], y = 60 + 45 * (i - first), t = i === last && typed >= 0 ? text.slice(0, typed) : text, x = (kind === 's' ? 56 : 18) + ind * 7.2, col = kind === 'f' ? BLUE : kind === 's' || t[0] === '#' ? NOTE : GREY;
      const wide = x + g.measureText(t).width > 446; let ink = C(col); if (wide) { const d = kind === 's' ? 1.2 : 0; ink = g.createLinearGradient(386 - d, 0, 446 - d, 0); ink.addColorStop(0, `rgba(${col},1)`); ink.addColorStop(1, `rgba(${col},0)`); }
      if (kind === 's') { g.strokeStyle = C(BLUE); g.lineCap = 'round'; g.lineWidth = 3.5; g.beginPath(); g.arc(29, y - 12.95, 8.41, 0, 7); g.stroke(); g.lineWidth = 4.1; g.beginPath(); g.moveTo(36.1, y - 5.9); g.lineTo(43, y + 1); g.stroke(); }
      g.save(); if (wide) { g.beginPath(); g.rect(0, y - 40, 446, 56); g.clip(); } g.fillStyle = ink; if (kind === 's') { g.transform(1, 0, -.18, 1, .18 * y, 0); } g.fillText(t, x, y); g.restore();
    }
    if (this.tex) gl.deleteTexture(this.tex.tex); this.tex = texture(gl, W, H, { }); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false); gl.bindTexture(gl.TEXTURE_2D, this.tex.tex); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, this.cv);
    return this.tex;
  }
}
