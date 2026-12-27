// Thin WebGL2 helpers: programs with cached uniforms, textures, targets.
export function open(canvas) {
  const gl = canvas.getContext('webgl2', { alpha: false, antialias: false, depth: false, stencil: false, powerPreference: 'high-performance' });
  if (!gl) return null;
  gl.xFloat = gl.getExtension('EXT_color_buffer_float') || gl.getExtension('EXT_color_buffer_half_float');
  gl.xAniso = gl.getExtension('EXT_texture_filter_anisotropic');
  gl.getExtension('KHR_parallel_shader_compile');
  gl.maxTex = gl.getParameter(gl.MAX_TEXTURE_SIZE);
  gl.samples4 = Math.min(4, gl.getParameter(gl.MAX_SAMPLES));
  let n = 0; try { n = gl.xFloat ? gl.getInternalformatParameter(gl.RENDERBUFFER, gl.RGBA16F, gl.SAMPLES)[0] : 0; } catch (e) { n = gl.xFloat ? 4 : 0; }
  gl.wide = Math.min(4, n || 0);          // samples of a picture that keeps light brighter than white, 0 = not possible
  const q = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, q);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
  gl.quad = q;
  gl.quadVAO = vao(gl, [{ buf: q, loc: 0, n: 2 }]);
  // blended shapes are single triangles: at the inner edge of a pair some cards lose samples now and then
  gl.tri = buffer(gl, new Float32Array([-1, -1, 3, -1, -1, 3])); gl.triVAO = vao(gl, [{ buf: gl.tri, loc: 0, n: 2 }]);
  return gl;
}

const HEAD = '#version 300 es\nprecision highp float;precision highp int;precision highp sampler2D;\n';

export class Program {
  constructor(gl, vs, fs) {
    this.gl = gl;
    const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, HEAD + s); gl.compileShader(o); return o; };
    this.p = gl.createProgram();
    this.s = [sh(gl.VERTEX_SHADER, vs), sh(gl.FRAGMENT_SHADER, fs)];
    this.s.forEach(s => gl.attachShader(this.p, s));
    gl.linkProgram(this.p);
  }
  init() {
    const gl = this.gl, p = this.p;
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) {
      const log = this.s['map'](s => gl.getShaderInfoLog(s)).join('\n') + gl.getProgramInfoLog(p);
      throw new Error('shader: ' + log);
    }
    this.u = {};
    let unit = 0;
    for (let i = 0, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i < n; i++) {
      const a = gl.getActiveUniform(p, i), name = a.name.replace('[0]', ''), u = { l: gl.getUniformLocation(p, a.name), t: a.type, n: a.size };
      if (a.type === gl.SAMPLER_2D) u.unit = unit++;
      this.u[name] = u;
    }
  }
  use(vals) {
    const gl = this.gl;
    if (!this.u) this.init();
    gl.useProgram(this.p);
    return vals ? this.set(vals) : this;
  }
  set(vals) {
    const gl = this.gl;
    for (const k in vals) {
      const u = this.u[k], v = vals[k];
      if (!u || v == null) continue;
      switch (u.t) {
        case gl.FLOAT: u.n > 1 ? gl.uniform1fv(u.l, v) : gl.uniform1f(u.l, v); break;
        case gl.FLOAT_VEC2: gl.uniform2fv(u.l, v); break;
        case gl.FLOAT_VEC3: gl.uniform3fv(u.l, v); break;
        case gl.FLOAT_VEC4: gl.uniform4fv(u.l, v); break;
        case gl.INT: case gl.BOOL: gl.uniform1i(u.l, v); break;
        case gl.FLOAT_MAT3: gl.uniformMatrix3fv(u.l, false, v); break;
        case gl.SAMPLER_2D:
          gl.activeTexture(gl.TEXTURE0 + u.unit); gl.bindTexture(gl.TEXTURE_2D, v.tex || v); gl.uniform1i(u.l, u.unit); break;
      }
    }
    return this;
  }
}

export function vao(gl, attrs, index) {
  const o = gl.createVertexArray();
  gl.bindVertexArray(o);
  for (const a of attrs) {
    gl.bindBuffer(gl.ARRAY_BUFFER, a.buf);
    gl.enableVertexAttribArray(a.loc);
    if (a.int) gl.vertexAttribIPointer(a.loc, a.n, a.type, a.stride || 0, a.off || 0);
    else gl.vertexAttribPointer(a.loc, a.n, a.type || gl.FLOAT, !!a.norm, a.stride || 0, a.off || 0);
    if (a.div) gl.vertexAttribDivisor(a.loc, a.div);
  }
  if (index) gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, index);
  gl.bindVertexArray(null);
  return o;
}

export function buffer(gl, data, target = gl.ARRAY_BUFFER, usage = gl.STATIC_DRAW) {
  const b = gl.createBuffer();
  gl.bindVertexArray(null);
  gl.bindBuffer(target, b);
  gl.bufferData(target, data, usage);
  return b;
}

export function texture(gl, w, h, { internal = gl.RGBA8, format = gl.RGBA, type = gl.UNSIGNED_BYTE, data = null, min = gl.LINEAR, mag = gl.LINEAR, wrap = gl.CLAMP_TO_EDGE, levels = 1, aniso = 0 } = {}) {
  const t = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, t);
  if (levels > 1) gl.texStorage2D(gl.TEXTURE_2D, levels, internal, w, h);
  else gl.texImage2D(gl.TEXTURE_2D, 0, internal, w, h, 0, format, type, data);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, min);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, mag);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, wrap);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, wrap);
  if (aniso && gl.xAniso) gl.texParameterf(gl.TEXTURE_2D, gl.xAniso.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(aniso, gl.getParameter(gl.xAniso.MAX_TEXTURE_MAX_ANISOTROPY_EXT)));
  return { tex: t, w, h };
}

// Colour texture with a framebuffer
export function target(gl, w, h, opt = {}) {
  const t = texture(gl, w, h, opt);
  t.fb = gl.createFramebuffer();
  gl.bindFramebuffer(gl.FRAMEBUFFER, t.fb);
  gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t.tex, 0);
  gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  return t;
}

// Multisampled colour + depth, resolved into a texture target
export function multisample(gl, w, h, n, format = gl.RGBA8) {
  const c = gl.createRenderbuffer(), d = gl.createRenderbuffer(), fb = gl.createFramebuffer();
  gl.bindRenderbuffer(gl.RENDERBUFFER, c); gl.renderbufferStorageMultisample(gl.RENDERBUFFER, n, format, w, h);
  gl.bindRenderbuffer(gl.RENDERBUFFER, d); gl.renderbufferStorageMultisample(gl.RENDERBUFFER, n, gl.DEPTH24_STENCIL8, w, h);
  gl.bindFramebuffer(gl.FRAMEBUFFER, fb);
  gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.RENDERBUFFER, c);
  gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_STENCIL_ATTACHMENT, gl.RENDERBUFFER, d);
  gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  return {
    fb, w, h,
    resolve(t) {
      gl.bindFramebuffer(gl.READ_FRAMEBUFFER, fb); gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, t.fb);
      gl.blitFramebuffer(0, 0, w, h, 0, 0, w, h, gl.COLOR_BUFFER_BIT, gl.NEAREST);
      gl.bindFramebuffer(gl.READ_FRAMEBUFFER, fb); gl.invalidateFramebuffer(gl.READ_FRAMEBUFFER, [gl.COLOR_ATTACHMENT0, gl.DEPTH_STENCIL_ATTACHMENT]);
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    },
    free() { gl.deleteRenderbuffer(c); gl.deleteRenderbuffer(d); gl.deleteFramebuffer(fb); }
  };
}

export function freeTarget(gl, t) { if (t) { gl.deleteTexture(t.tex); if (t.fb) gl.deleteFramebuffer(t.fb); } }
