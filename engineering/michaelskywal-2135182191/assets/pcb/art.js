// Board artwork, drawn once on the graphics card from the vector data.
// Every channel stores a ramp across the outline (0.5 = edge), so edges stay sharp when magnified
// and average correctly when reduced.   top: R copper, G mask opening, B silk, A holes
import { Program, texture, buffer, vao } from './gl.js';
import { mm, half, segments } from './pack.js';

const VS = `
layout(location=0) in vec2 q; layout(location=1) in vec4 ab; layout(location=2) in vec2 hr;
uniform vec2 size; uniform float ramp,grow; out vec2 p; flat out vec3 box;
void main(){
  vec2 d=ab.zw-ab.xy; float L=length(d); vec2 u=L>1e-5?d/L:vec2(1.,0.), v=vec2(-u.y,u.x);
  box=vec3(L*.5+hr.y,hr.x,hr.y); p=q*(box.xy+ramp*1.5+grow);
  vec2 c=.5*(ab.xy+ab.zw)+u*p.x+v*p.y; gl_Position=vec4(c/size*2.-1.,0.,1.);
}`;
const FS = `
in vec2 p; flat in vec3 box; uniform float ramp,sgn,grow; out vec4 o;
void main(){ vec2 a=abs(p)-box.xy+box.z; float d=length(max(a,0.))+min(max(a.x,a.y),0.)-box.z; o=vec4(clamp(.5-(d*sgn-grow)/(2.*ramp),0.,1.)); }`;
const VF = `layout(location=0) in vec2 q; uniform vec2 size; void main(){ gl_Position=vec4(size.x>0.?q/size*2.-1.:q,0.,1.); }`;
const FF = `out vec4 o; void main(){ o=vec4(1.); }`;

// solder leans away from its part, steeper towards the outer end; round pads slope away from their pin
const SV = `
layout(location=0) in vec2 q; layout(location=1) in vec4 ab; layout(location=2) in vec2 hr; layout(location=3) in vec3 sl;
uniform vec2 size; out vec2 p; flat out vec4 s;
void main(){
  vec2 d=ab.zw-ab.xy; float L=length(d); vec2 u=L>1e-5?d/L:vec2(1.,0.), v=vec2(-u.y,u.x), b=vec2(L*.5+hr.y,hr.x)+.12, c=.5*(ab.xy+ab.zw);
  p=u*q.x*b.x+v*q.y*b.y; s=vec4(sl,abs(dot(u,sl.xy))*b.x+abs(dot(v,sl.xy))*b.y-.12); gl_Position=vec4((c+p)/size*2.-1.,0.,1.);
}`;
const SF = `
in vec2 p; flat in vec4 s; out vec4 o;
void main(){ vec2 d=s.z>0.?s.xy*s.z*exp(min(dot(p,s.xy)-s.w,0.)/.3):p/max(length(p),.05)*.8; o=vec4(.5+.5*clamp(vec2(d.x,-d.y),-1.,1.),1.,1.); }`;

// silkscreen lettering: glyph outlines (512 units per em), centred on the anchor, baseline on the anchor
export function letters(meta, side) {
  const N = [], P = [];
  /*__cantus_pcb__*/const _ct=(meta.txt||[]).concat(meta.name==='astra'?[['CANTUS',40,93.2,0,3.2,'F'],['CANTUS',40,93.2,0,3.2,'B']]:meta.name==='opus'?[['CANTUS',35,6.8,0,3.2,'F'],['CANTUS',35,6.8,0,3.2,'B']]:[['CANTUS',40,94,0,3.0,'F'],['CANTUS',40,94,0,3.0,'B']]);/*__cantus_pcb_end__*/for (const [t, x, y, down, size, sd] of _ct) {
    if (sd !== side) continue;
    const k = size * 1.25 / 512, m = side === 'B' ? -1 : 1; let w = 0, u = 0; const at = [];
    for (let i = 0; i < t.length; i++) { if (i) u += meta.kern[t[i - 1] + t[i]] || 0; at.push(u); u += (meta.font[t[i]] || [0])[0]; } w = u;
    for (let i = 0; i < t.length; i++) for (const r of (meta.font[t[i]] || [0, []])[1]) {
      N.push(r.length / 2);
      for (let j = 0; j < r.length; j += 2) { const a = (at[i] + r[j] - w / 2) * k * m, b = r[j + 1] * k; if (down) P.push(x + b, y + a); else P.push(x + a, y - b); }
    }
  }
  return [N, new Float32Array(P)];
}

export class Art {
  constructor(gl) { this.gl = gl; this.box = new Program(gl, VS, FS); this.fan = new Program(gl, VF, FF); this.lean = new Program(gl, SV, SF); }

  // list of [ax,ay,bx,by,halfThickness,radius]
  shapes(f32) {
    const gl = this.gl, b = buffer(gl, f32), s = 24;
    return { n: f32.length / 6, b, v: vao(gl, [{ buf: gl.quad, loc: 0, n: 2 }, { buf: b, loc: 1, n: 4, stride: s, div: 1 }, { buf: b, loc: 2, n: 2, stride: s, off: 16, div: 1 }]) };
  }

  rings(N, P) { return this.ringsMM(N, Float32Array.from(P, mm)); }
  ringsMM(N, pts) {
    const gl = this.gl, n = pts.length / 2, idx = new Uint32Array(n + N.length), ed = new Float32Array(n * 6);
    let k = 0, s = 0;
    for (const c of N) {
      for (let i = 0; i < c; i++) {
        idx[k++] = s + i; const a = s + i, b = s + (i + 1) % c;
        ed[6 * a] = pts[2 * a]; ed[6 * a + 1] = pts[2 * a + 1]; ed[6 * a + 2] = pts[2 * b]; ed[6 * a + 3] = pts[2 * b + 1];
      }
      idx[k++] = 0xffffffff; s += c;
    }
    const pb = buffer(gl, pts), ib = buffer(gl, idx, gl.ELEMENT_ARRAY_BUFFER);
    return { count: idx.length, v: vao(gl, [{ buf: pb, loc: 0, n: 2 }], ib), edges: this.shapes(ed), b: [pb, ib] };
  }

  begin(W, H, size) {
    const gl = this.gl;
    this.W = W; this.H = H; this.size = size; this.ramp = 1.25 * size[0] / W;
    const levels = 1 + Math.floor(Math.log2(Math.max(W, H)));
    const t = texture(gl, W, H, { internal: gl.RGBA8, levels, min: gl.LINEAR_MIPMAP_LINEAR, aniso: 8 });
    const fb = this.fb = gl.createFramebuffer(), rb = this.rb = gl.createRenderbuffer();
    gl.bindRenderbuffer(gl.RENDERBUFFER, rb); gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH24_STENCIL8, W, H);
    gl.bindFramebuffer(gl.FRAMEBUFFER, fb);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t.tex, 0);
    gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_STENCIL_ATTACHMENT, gl.RENDERBUFFER, rb);
    gl.viewport(0, 0, W, H); gl.disable(gl.SCISSOR_TEST); gl.disable(gl.DEPTH_TEST); gl.disable(gl.CULL_FACE);
    gl.colorMask(true, true, true, true); gl.clearColor(0, 0, 0, 0); gl.clearStencil(0); gl.stencilMask(255); gl.clear(gl.COLOR_BUFFER_BIT | gl.STENCIL_BUFFER_BIT);
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE); gl.blendEquation(gl.MAX);
    return this.out = t;
  }
  chan(c) { this.gl.colorMask(c === 0, c === 1, c === 2, c === 3); this.c = c; }
  draw(s, sgn = 1) {
    if (!s.n) return;
    const gl = this.gl;
    this.box.use({ size: this.size, ramp: this.ramp, sgn, grow: this.grow || 0 });
    gl.bindVertexArray(s.v); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, s.n);
  }
  cut(s) { const gl = this.gl; gl.blendEquation(gl.MIN); this.draw(s, -1); gl.blendEquation(gl.MAX); }   // carve holes
  area(r) {
    if (!r.count) return;
    const gl = this.gl;
    gl.clear(gl.STENCIL_BUFFER_BIT); gl.enable(gl.STENCIL_TEST);
    gl.colorMask(false, false, false, false); gl.stencilFunc(gl.ALWAYS, 0, 255); gl.stencilOp(gl.KEEP, gl.KEEP, gl.INVERT);
    this.fan.use({ size: this.size }); gl.bindVertexArray(r.v); gl.drawElements(gl.TRIANGLE_FAN, r.count, gl.UNSIGNED_INT, 0);
    gl.stencilOp(gl.KEEP, gl.KEEP, gl.KEEP); this.chan(this.c);
    gl.stencilFunc(gl.NOTEQUAL, 0, 255); this.fan.use({ size: [0, 0] }); gl.bindVertexArray(gl.quadVAO); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    gl.blendEquation(gl.MIN); this.draw(r.edges, -1);
    gl.blendEquation(gl.MAX); gl.stencilFunc(gl.EQUAL, 0, 255); this.draw(r.edges, 1);
    gl.disable(gl.STENCIL_TEST);
  }
  end() {
    const gl = this.gl;
    gl.colorMask(true, true, true, true); gl.disable(gl.BLEND); gl.blendEquation(gl.FUNC_ADD); gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.deleteFramebuffer(this.fb); gl.deleteRenderbuffer(this.rb);
    gl.bindTexture(gl.TEXTURE_2D, this.out.tex); gl.generateMipmap(gl.TEXTURE_2D);
    return this.out;
  }

  // slope of the solder as a picture: x, y (0.5 = level), present
  slope(p, bit, W, H) {
    const gl = this.gl, fps = p.meta.fps, box = fps['map'](() => [1e9, 1e9, -1e9, -1e9]), n = p.padF.length, o = [], at = i => [(mm(p.padA[2 * i]) + mm(p.padB[2 * i])) / 2, (mm(p.padA[2 * i + 1]) + mm(p.padB[2 * i + 1])) / 2];
    const own = i => { const f = p.padF[i], w = -fps[f][5] * Math.PI / 180, [x, y] = at(i); return [f, x * Math.cos(w) + y * Math.sin(w), -x * Math.sin(w) + y * Math.cos(w), w]; };       // in the frame of the part
    for (let i = 0; i < n; i++) if (fps[p.padF[i]]) { const [f, x, y] = own(i), b = box[f]; b[0] = Math.min(b[0], x); b[1] = Math.min(b[1], y); b[2] = Math.max(b[2], x); b[3] = Math.max(b[3], y); }
    for (let i = 0; i < n; i++) {
      const L = p.padL[i]; if (!(L & bit) || L & 4 || !fps[p.padF[i]]) continue;
      const a = [mm(p.padA[2 * i]), mm(p.padA[2 * i + 1]), mm(p.padB[2 * i]), mm(p.padB[2 * i + 1])], h = half(p.padH[2 * i]), r = half(p.padH[2 * i + 1]); let s = [0, 0, 0];
      if ((L & 3) !== 3) {
        const [f, x, y, w] = own(i), b = box[f], ex = (b[2] - b[0]) / 2, ey = (b[3] - b[1]) / 2, u = ex > .1 ? (x - (b[0] + b[2]) / 2) / ex : 0, v = ey > .1 ? (y - (b[1] + b[3]) / 2) / ey : 0;
        if (Math.max(Math.abs(u), Math.abs(v)) < .3) s = [1, 0, 1e-4]; else {
          const d = Math.abs(u) >= Math.abs(v) ? [Math.sign(u), 0] : [0, Math.sign(v)], g = [d[0] * Math.cos(w) - d[1] * Math.sin(w), d[0] * Math.sin(w) + d[1] * Math.cos(w)];
          s = [g[0], g[1], .8];
        }
      }
      o.push(...a, h, r, ...s);
    }
    const t = texture(gl, W, H, { internal: gl.RGBA8, levels: 1 + Math.floor(Math.log2(Math.max(W, H))), min: gl.LINEAR_MIPMAP_LINEAR }), fb = gl.createFramebuffer(), b = buffer(gl, new Float32Array(o)), k = (loc, n, off) => ({ buf: b, loc, n, stride: 36, off, div: 1 });
    gl.bindFramebuffer(gl.FRAMEBUFFER, fb); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t.tex, 0); gl.viewport(0, 0, W, H); gl.disable(gl.SCISSOR_TEST); gl.disable(gl.DEPTH_TEST); gl.disable(gl.BLEND); gl.clearColor(.5, .5, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
    const v = vao(gl, [{ buf: gl.quad, loc: 0, n: 2 }, k(1, 4, 0), k(2, 2, 16), k(3, 3, 24)]); this.lean.use({ size: p.size }); gl.bindVertexArray(v); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, o.length / 9);
    gl.bindVertexArray(null); gl.deleteVertexArray(v); gl.deleteBuffer(b); gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.deleteFramebuffer(fb); gl.bindTexture(gl.TEXTURE_2D, t.tex); gl.generateMipmap(gl.TEXTURE_2D);
    return t;
  }

  // which: 'top' | 'bottom' | 'inner'
  board(p, which, W, H) {
    const { size } = p, S = p.shapes || (p.shapes = {}), once = (k, f) => S[k] || (S[k] = f());
    const segs = l => once('seg' + l, () => {
      const g = p.seg, L = p.segL, o = [];
      for (let i = 0; i < L.length; i++) if (L[i] === l && (!p.segOff || p.segOff[i] === 65535)) o.push(g[5 * i], g[5 * i + 1], g[5 * i + 2], g[5 * i + 3], g[5 * i + 4], g[5 * i + 4]);
      return this.shapes(new Float32Array(o));
    });
    const pads = bit => once('pad' + bit, () => {
      const o = []; for (let i = 0; i < p.padL.length; i++) if ((p.padL[i] & bit) && !(p.padL[i] & 4)) o.push(mm(p.padA[2 * i]), mm(p.padA[2 * i + 1]), mm(p.padB[2 * i]), mm(p.padB[2 * i + 1]), half(p.padH[2 * i]), half(p.padH[2 * i + 1]));
      return this.shapes(new Float32Array(o));
    });
    const vias = inner => once('via' + inner, () => {
      const o = []; for (let i = 0; i < p.viaS.length; i++) { if (p.viaOff && p.viaOff[i] !== 65535) continue; const x = mm(p.viaP[2 * i]), y = mm(p.viaP[2 * i + 1]), r = p.meta.via[p.viaS[i]][inner] / 2; o.push(x, y, x, y, r, r); }
      return this.shapes(new Float32Array(o));
    });
    const drills = () => once('drill', () => {
      const o = []; for (let i = 0; i < p.drH.length; i++) o.push(mm(p.drA[2 * i]), mm(p.drA[2 * i + 1]), mm(p.drB[2 * i]), mm(p.drB[2 * i + 1]), half(p.drH[i]), half(p.drH[i]));
      return this.shapes(new Float32Array(o));
    });      // holes without copper: no solder around them
    const bare = () => once('bare', () => {
      const o = []; for (let i = 0; i < p.drH.length; i++) if (p.drK[i]) o.push(mm(p.drA[2 * i]), mm(p.drA[2 * i + 1]), mm(p.drB[2 * i]), mm(p.drB[2 * i + 1]), half(p.drH[i]) + .09, half(p.drH[i]) + .09);
      return this.shapes(new Float32Array(o));
    });
    const boxes = k => once(k, () => { const o = [], A = p[k + 'A'], B = p[k + 'B'], Hh = p[k + 'H']; for (let i = 0; i < A.length / 2; i++) o.push(mm(A[2 * i]), mm(A[2 * i + 1]), mm(B[2 * i]), mm(B[2 * i + 1]), half(Hh[2 * i]), half(Hh[2 * i + 1])); return this.shapes(new Float32Array(o)); });
    const silk = k => once(k, () => { const g = segments(p, k), o = new Float32Array(g.length / 5 * 6); for (let i = 0; i < g.length / 5; i++) { for (let j = 0; j < 5; j++) o[6 * i + j] = g[5 * i + j]; o[6 * i + 5] = g[5 * i + 4]; } return this.shapes(o); });
    const rings = k => once('r' + k, () => this.rings(p[k + 'N'], p[k + 'P']));
    this.begin(W, H, size);
    if (which === 'inner') {
      for (const l of [2, 3]) { this.chan(l - 2); this.area(rings('z' + l)); this.draw(segs(l)); this.draw(vias(0)); this.cut(vias(1)); this.cut(drills()); }
    } else {
      const l = which === 'top' ? 0 : 1, s = l ? 'B' : 'F';
      this.chan(0); this.area(rings('z' + l)); this.draw(segs(l)); this.draw(pads(l ? 2 : 1)); this.draw(vias(0));                                  // vias are tented: no hole under the mask
      this.chan(1); this.draw(boxes('m' + s)); this.area(rings('m' + s + 'R')); this.cut(bare());
      this.chan(2); this.grow = .04; this.draw(silk('s' + s)); this.grow = .02; this.area(rings('s' + s + 'R')); this.area(once('t' + s, () => this.ringsMM(...letters(p.meta, s)))); this.grow = 0;      // print runs a little wider than drawn
      this.chan(3); this.draw(drills());
    }
    return this.end();
  }
}
