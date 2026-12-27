// Baked light of the two board faces: one grey picture with nine panels -> two textures (share of each lamp, light from other surfaces)
import { Program, texture, target } from './gl.js';
import { get } from './pack.js';

export async function picture(url) {
  const b = await get(url, r => r.blob());
  if (typeof createImageBitmap === 'function') try { return await createImageBitmap(b, { premultiplyAlpha: 'none', colorSpaceConversion: 'none' }); } catch (e) { /* older engines: next line */ }
  const im = new Image(), u = im.src = URL.createObjectURL(b); await im.decode(); URL.revokeObjectURL(u); return im;
}

const VS = 'layout(location=0) in vec2 q; out vec2 uv; void main(){ uv=q*.5+.5; gl_Position=vec4(q,0.,1.); }';
const FS = `in vec2 uv; uniform sampler2D src; uniform vec4 at[4]; out vec4 o;
float g(vec4 r){ return texture(src,(r.xy+clamp(uv*r.zw,vec2(.5),r.zw-.5))/vec2(2400.,1500.)).g; }
void main(){ o=vec4(g(at[0]),g(at[1]),g(at[2]),g(at[3])); }`;
const TOP = [0, 0, 800, 1000, 800, 0, 800, 1000, 1600, 0, 800, 1000, 0, 1000, 400, 500], BOTTOM = [400, 1000, 400, 500, 800, 1000, 400, 500, 1200, 1000, 400, 500, 1600, 1000, 400, 500];

export function faces(gl, im) {
  const p = gl.faces || (gl.faces = new Program(gl, VS, FS)), s = texture(gl, 1, 1); gl.bindTexture(gl.TEXTURE_2D, s.tex);
  gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, im); if (im.close) im.close();
  const cut = (at, w, h) => {
    const t = target(gl, w, h, { levels: 1 + Math.floor(Math.log2(Math.max(w, h))), min: gl.LINEAR_MIPMAP_LINEAR }); gl.bindFramebuffer(gl.FRAMEBUFFER, t.fb); gl.viewport(0, 0, w, h); gl.disable(gl.DEPTH_TEST); gl.disable(gl.BLEND); gl.disable(gl.SCISSOR_TEST);
    p.use({ src: s, at }); gl.bindVertexArray(gl.quadVAO); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.deleteFramebuffer(t.fb); gl.bindTexture(gl.TEXTURE_2D, t.tex); gl.generateMipmap(gl.TEXTURE_2D); return t;
  };
  const r = { top: cut(TOP, 800, 1000), bottom: cut(BOTTOM, 400, 500) }; gl.deleteTexture(s.tex); return r;
}

// lighter and darker places of mask and print, 128 = as computed
export const tones = (gl, t) => { const d = new Uint8Array(64 * 80 * 4); for (let i = 0; i < 5120; i++) { d[4 * i] = t[2 * i]; d[4 * i + 1] = t[2 * i + 1]; d[4 * i + 3] = 255; } return texture(gl, 64, 80, { data: d }); };
