// Ultra-lightweight procedural softbox studio PMREM environment (< 6ms on mobile).
// Produces consistent neutral-warm product photography reflections on frame 1 AND HD,
// eliminating the 1.9s RoomEnvironment stall and cold-start color jump.

export function buildStudioEnv(T, renderer) {
  const W = 64, H = 32;
  const data = new Uint8Array(W * H * 4);
  const clamp255 = v => Math.max(0, Math.min(255, Math.round(v * 255)));

  // Softbox lights in direction space (unit vectors)
  const boxes = [
    // Main overhead softbox
    { dir: [-0.25, 0.90, 0.35], size: 0.52, rgb: [1.35, 1.33, 1.28] },
    // Front-left studio key strip
    { dir: [-0.68, 0.42, 0.60], size: 0.40, rgb: [1.22, 1.18, 1.10] },
    // Back-right warm rim card
    { dir: [0.65, 0.50, -0.57], size: 0.44, rgb: [1.15, 1.08, 0.98] },
    // Cool crisp side fill panel (keeps titanium/chrome metallic separation)
    { dir: [-0.55, 0.18, -0.81], size: 0.48, rgb: [0.85, 0.90, 0.98] }
  ];
  for (const b of boxes) {
    const l = Math.hypot(...b.dir);
    b.dir = b.dir['map'](v => v / l);
  }

  for (let y = 0; y < H; y++) {
    const v = (y + 0.5) / H;
    const phi = (1 - v) * Math.PI; // 0 = +Y zenith, PI = -Y nadir
    const sinP = Math.sin(phi), cosP = Math.cos(phi);
    for (let x = 0; x < W; x++) {
      const u = (x + 0.5) / W;
      const theta = (u - 0.5) * Math.PI * 2;
      const dx = sinP * Math.cos(theta);
      const dy = cosP;
      const dz = sinP * Math.sin(theta);

      // Neutral studio dome gradient (bright warm-white cyclorama upper, soft warm paper floor)
      const sky = Math.max(0, dy);
      const gnd = Math.max(0, -dy);
      let r = 0.56 + 0.22 * sky - 0.14 * gnd;
      let g = 0.54 + 0.22 * sky - 0.15 * gnd;
      let b = 0.52 + 0.21 * sky - 0.16 * gnd;

      for (const box of boxes) {
        const dot = dx * box.dir[0] + dy * box.dir[1] + dz * box.dir[2];
        if (dot > 1 - box.size) {
          const t = (dot - (1 - box.size)) / box.size;
          const k = t * t * (3 - 2 * t);
          r += box.rgb[0] * k * 0.48;
          g += box.rgb[1] * k * 0.48;
          b += box.rgb[2] * k * 0.48;
        }
      }
      const o = (y * W + x) * 4;
      data[o] = clamp255(Math.min(1, r));
      data[o + 1] = clamp255(Math.min(1, g));
      data[o + 2] = clamp255(Math.min(1, b));
      data[o + 3] = 255;
    }
  }

  const tex = new T.DataTexture(data, W, H, T.RGBAFormat);
  tex['mapping'] = T.EquirectangularReflectionMapping;
  tex.colorSpace = T.SRGBColorSpace;
  tex.needsUpdate = true;

  const pmrem = new T.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();
  const rt = pmrem.fromEquirectangular(tex);
  tex.dispose();
  pmrem.dispose();
  return rt.texture;
}
