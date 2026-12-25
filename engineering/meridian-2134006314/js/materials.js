// High-Craftsmanship Procedural PBR Material Library for Meridian No. 7
// Zero network/CDN textures — all Voronoi leather, turned satin brass, AR optical glass,
// razor-sharp engraved decals, and FEA thermal/bending heatmaps generated procedurally.

import * as THREE from '../vendor/three.module.js';

const clamp = (x, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, x));
const toByte = (x) => Math.round(clamp(x) * 255);

function hash2(x, y, salt = 1) {
  let k = Math.imul(x, 116917829) ^ Math.imul(y, 39773119) ^ Math.imul(0x1938, salt);
  k = Math.imul(k ^ (k >>> 16), 0x45d9f3b);
  k = Math.imul(k ^ (k >>> 16), 0x45d9f3b);
  return ((k ^ (k >>> 16)) >>> 0) / 4294967296;
}

function tileNoise(u, v, freq, salt) {
  const x = u * freq;
  const y = v * freq;
  const x0 = Math.floor(x);
  const y0 = Math.floor(y);
  const a = ((x0 % freq) + freq) % freq;
  const b = ((y0 % freq) + freq) % freq;
  const c = (a + 1) % freq;
  const d = (b + 1) % freq;
  const fx = x - x0;
  const fy = y - y0;
  const sx = fx * fx * (3 - 2 * fx);
  const sy = fy * fy * (3 - 2 * fy);
  const n00 = hash2(a, b, salt);
  const n10 = hash2(c, b, salt);
  const n01 = hash2(a, d, salt);
  const n11 = hash2(c, d, salt);
  return ((1 - sx) * n00 + sx * n10) * (1 - sy) + ((1 - sx) * n01 + sx * n11) * sy;
}

function makeDataTex(bytes, N, maxAniso, isSRGB = false) {
  const tex = new THREE.DataTexture(bytes, N, N, THREE.RGBAFormat);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.generateMipmaps = true;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.anisotropy = Math.min(16, maxAniso || 8);
  tex.colorSpace = isSRGB ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  tex.needsUpdate = true;
  return tex;
}

// 1. High-Res 512x512 Voronoi Pebbled Calfskin Leather (albedo + normal + roughness with pores)
export function generatePebbledLeatherTextures(maxAniso = 8) {
  const N = 512;
  const len = N * N;
  const h = new Float32Array(len);
  const albedo = new Uint8Array(len * 4);
  const norm = new Uint8Array(len * 4);
  const rough = new Uint8Array(len * 4);

  const cells = 52;
  const jitter = new Float32Array(cells * cells * 3);
  for (let i = 0; i < cells * cells; i++) {
    jitter[3 * i] = hash2(i, 0, 19);
    jitter[3 * i + 1] = hash2(i, 1, 23);
    jitter[3 * i + 2] = hash2(i, 2, 31);
  }

  for (let y = 0; y < N; y++) {
    const v = y / N;
    for (let x = 0; x < N; x++) {
      const u = x / N;
      const idx = x + y * N;
      const j = idx * 4;

      const mottling = tileNoise(u, v, 8, 11) - 0.5;
      const midWave = tileNoise(u, v, 24, 17) - 0.5;
      const micro = tileNoise(u, v, 112, 9) - 0.5;
      const speck = hash2(x, y, 27) - 0.5;

      // Domain-warped Voronoi pebbles for organic natural calfskin grain
      const a = u * cells + 0.44 * (tileNoise(u, v, 18, 29) - 0.5) + 0.14 * micro;
      const b = v * cells + 0.46 * (tileNoise(u, v, 22, 13) - 0.5) + 0.16 * (tileNoise(u, v, 96, 7) - 0.5);
      const ix0 = Math.floor(a);
      const iy0 = Math.floor(b);

      let d1 = 10.0;
      let d2 = 10.0;
      let cellSeed = 0.5;
      for (let dy = -1; dy <= 1; dy++) {
        for (let dx = -1; dx <= 1; dx++) {
          const cx = ix0 + dx;
          const cy = iy0 + dy;
          const wx = ((cx % cells) + cells) % cells;
          const wy = ((cy % cells) + cells) % cells;
          const k = 3 * (wx + wy * cells);
          const px = a - cx - 0.10 - 0.80 * jitter[k];
          const py = b - cy - 0.10 - 0.80 * jitter[k + 1];
          const r2 = px * px + py * py;
          if (r2 < d1) {
            d2 = d1;
            d1 = r2;
            cellSeed = jitter[k + 2];
          } else if (r2 < d2) {
            d2 = r2;
          }
        }
      }

      const edgeDist = Math.sqrt(d2) - Math.sqrt(d1);
      const valley = Math.exp(-11.5 * edgeDist); // deep dark leather crease between pebbles
      const crown = clamp(1.0 - d1 * 1.45);
      const pore = (speck < -0.455 && crown > 0.35) ? 1.0 : 0.0;

      // Tactile pebble relief height
      const height = 0.68 - 0.36 * d1 - 0.34 * valley + 0.08 * midWave + 0.09 * micro - 0.15 * pore;
      h[idx] = height;

      // Deep luxury espresso-charcoal calfskin with warm mahogany undertone on pebble crowns
      const tone = clamp(0.76 + 0.24 * crown - 0.46 * valley + 0.14 * mottling + 0.12 * (cellSeed - 0.5) + 0.10 * micro - 0.18 * pore);
      albedo[j]     = toByte(tone * 0.23);
      albedo[j + 1] = toByte(tone * 0.135);
      albedo[j + 2] = toByte(tone * 0.098);
      albedo[j + 3] = 255;

      // Gloss contrast: burnished pebble tops catch grazing light (~0.36), valleys remain matte (~0.84)
      const rVal = clamp(0.36 + 0.44 * valley + 0.12 * (cellSeed - 0.5) - 0.10 * crown + 0.12 * pore + 0.06 * speck);
      rough[j] = rough[j + 1] = rough[j + 2] = toByte(rVal);
      rough[j + 3] = 255;
    }
  }

  // Sobel-like sharp normal generation
  const gain = 3.2;
  for (let y = 0; y < N; y++) {
    const ym = (y + N - 1) % N;
    const yp = (y + 1) % N;
    for (let x = 0; x < N; x++) {
      const xm = (x + N - 1) % N;
      const xp = (x + 1) % N;
      const dx = (h[y * N + xm] - h[y * N + xp]) * gain;
      const dy = (h[ym * N + x] - h[yp * N + x]) * gain;
      const inv = 0.5 / Math.sqrt(1 + dx * dx + dy * dy);
      const j = (y * N + x) * 4;
      norm[j]     = toByte(0.5 + dx * inv);
      norm[j + 1] = toByte(0.5 + dy * inv);
      norm[j + 2] = toByte(0.5 + inv);
      norm[j + 3] = 255;
    }
  }

  const maps = {
    map: makeDataTex(albedo, N, maxAniso, true),
    normalMap: makeDataTex(norm, N, maxAniso, false),
    roughnessMap: makeDataTex(rough, N, maxAniso, false),
  };
  maps.map.repeat.set(6, 2.2);
  maps.normalMap.repeat.set(6, 2.2);
  maps.roughnessMap.repeat.set(6, 2.2);
  return maps;
}

// 2. High-Res 512x512 Lathe-Turned Satin C36000 Brass (circumferential micro-grooves + subtle patina)
export function generateTurnedBrassTextures(maxAniso = 8) {
  const N = 512;
  const len = N * N;
  const h = new Float32Array(len);
  const albedo = new Uint8Array(len * 4);
  const norm = new Uint8Array(len * 4);
  const rough = new Uint8Array(len * 4);

  for (let y = 0; y < N; y++) {
    const v = y / N;
    // Fine circumferential lathe feed lines (constant or slowly modulated along U)
    const latheGroove = (hash2(y, 13, 7) - 0.5) * 0.55 + Math.sin(v * Math.PI * 128) * 0.22;
    const scratchBand = hash2(y, 41, 19) > 0.91 ? 1.0 : 0.0;

    for (let x = 0; x < N; x++) {
      const u = x / N;
      const idx = x + y * N;
      const j = idx * 4;

      const patina = (tileNoise(u, v, 6, 3) - 0.5) * 0.52 + (tileNoise(u, v, 18, 5) - 0.5) * 0.34;
      const micro = tileNoise(u, v, 84, 15) - 0.5;
      const speck = hash2(x, y, 37) - 0.5;
      const scratch = scratchBand * clamp((tileNoise(u, v, 7, 29) - 0.34) * 3.1);

      h[idx] = 0.50 + 0.14 * latheGroove + 0.06 * patina + 0.04 * micro - 0.24 * scratch + 0.03 * speck;

      // Rich warm C36000 satin brass tone with delicate patina & burnished bright lines
      const lum = clamp(0.88 + 0.14 * patina + 0.06 * latheGroove + 0.04 * micro - 0.16 * scratch);
      albedo[j]     = toByte(lum * 0.94);
      albedo[j + 1] = toByte(lum * 0.775);
      albedo[j + 2] = toByte(lum * 0.455);
      albedo[j + 3] = 255;

      // Realistic satin metallic roughness (0.20..0.40) with brighter burnished scratches
      const rVal = clamp(0.28 - 0.10 * patina + 0.08 * latheGroove + 0.05 * micro - 0.09 * scratch + 0.04 * speck, 0.14, 0.48);
      rough[j] = rough[j + 1] = rough[j + 2] = toByte(rVal);
      rough[j + 3] = 255;
    }
  }

  const gain = 0.95;
  for (let y = 0; y < N; y++) {
    const ym = (y + N - 1) % N;
    const yp = (y + 1) % N;
    for (let x = 0; x < N; x++) {
      const xm = (x + N - 1) % N;
      const xp = (x + 1) % N;
      const dx = (h[y * N + xm] - h[y * N + xp]) * gain * 0.35;
      const dy = (h[ym * N + x] - h[yp * N + x]) * gain;
      const inv = 0.5 / Math.sqrt(1 + dx * dx + dy * dy);
      const j = (y * N + x) * 4;
      norm[j]     = toByte(0.5 + dx * inv);
      norm[j + 1] = toByte(0.5 + dy * inv);
      norm[j + 2] = toByte(0.5 + inv);
      norm[j + 3] = 255;
    }
  }

  const maps = {
    map: makeDataTex(albedo, N, maxAniso, true),
    normalMap: makeDataTex(norm, N, maxAniso, false),
    roughnessMap: makeDataTex(rough, N, maxAniso, false),
  };
  maps.map.repeat.set(3, 2);
  maps.normalMap.repeat.set(3, 2);
  maps.roughnessMap.repeat.set(3, 2);
  return maps;
}

// 3. Razor-Sharp High-DPI Engraved CanvasTextures (Zero Z-Fighting, High Anisotropy)
export function createFrontNameplateTexture(maxAniso = 8) {
  const S = 2048;
  const canvas = document.createElement('canvas');
  canvas.width = S;
  canvas.height = S;
  const ctx = canvas.getContext('2d');
  const cx = S / 2;
  const cy = S / 2;

  // Deep satin optical black anodized face with subtle concentric machined micro-grooves
  ctx.fillStyle = '#0f1216';
  ctx.fillRect(0, 0, S, S);
  for (let r = 520; r < 1020; r += 5) {
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.strokeStyle = r % 10 === 0 ? 'rgba(255,255,255,0.032)' : 'rgba(0,0,0,0.16)';
    ctx.lineWidth = 1.6;
    ctx.stroke();
  }

  // Subtle brass accent hairline border circles
  const drawRing = (r, color, width) => {
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.stroke();
  };
  drawRing(990, 'rgba(218, 180, 102, 0.55)', 4);
  drawRing(828, 'rgba(218, 180, 102, 0.48)', 3.5);

  const textRadius = 908;
  const goldBright = '#ecd08c';
  const goldWarm = '#d4ad5c';

  // Helper to draw crisp curved typography along an arc
  function drawArcText(str, centerAngle, spanPerChar, flipBottom = false, fontSize = 86, color = goldBright) {
    ctx.save();
    ctx.font = `700 ${fontSize}px "DM Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`;
    ctx.fillStyle = color;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const totalSpan = (str.length - 1) * spanPerChar;
    for (let i = 0; i < str.length; i++) {
      const a = flipBottom
        ? centerAngle + totalSpan / 2 - i * spanPerChar
        : centerAngle - totalSpan / 2 + i * spanPerChar;
      ctx.save();
      ctx.translate(cx + Math.cos(a) * textRadius, cy + Math.sin(a) * textRadius);
      ctx.rotate(flipBottom ? a - Math.PI / 2 : a + Math.PI / 2);
      ctx.fillText(str[i], 0, 0);
      ctx.restore();
    }
    ctx.restore();
  }

  function drawStar(angle, rOuter = 30, rInner = 12) {
    ctx.save();
    ctx.translate(cx + Math.cos(angle) * textRadius, cy + Math.sin(angle) * textRadius);
    ctx.rotate(angle + Math.PI / 2);
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const r = i % 2 === 0 ? rOuter : rInner;
      const th = -Math.PI / 2 + (i * Math.PI) / 5;
      if (i === 0) ctx.moveTo(Math.cos(th) * r, Math.sin(th) * r);
      else ctx.lineTo(Math.cos(th) * r, Math.sin(th) * r);
    }
    ctx.closePath();
    ctx.fillStyle = goldBright;
    ctx.fill();
    ctx.restore();
  }

  // Top arc: MERIDIAN No. 7
  drawArcText('MERIDIAN  No. 7', -Math.PI / 2, 0.072, false, 64, goldBright);
  // Bottom arc: 50mm 1:1.4 APO-GAUSS · Ø58
  drawArcText('50mm 1:1.4 APO-GAUSS  Ø58', Math.PI / 2, 0.056, true, 54, goldWarm);

  // Twin five-point stars at left (PI) and right (0)
  drawStar(0, 24, 10);
  drawStar(Math.PI, 24, 10);

  // Tapered brass hairline arcs flanking the twin stars (eliminating broken-arc artifact)
  const drawTaperedArc = (aStart, aEnd) => {
    const steps = 48;
    for (let i = 0; i < steps; i++) {
      const t0 = i / steps;
      const t1 = (i + 1) / steps;
      const a0 = aStart + (aEnd - aStart) * t0;
      const a1 = aStart + (aEnd - aStart) * t1;
      ctx.beginPath();
      ctx.arc(cx, cy, textRadius, a0, a1, aEnd < aStart);
      ctx.strokeStyle = goldWarm;
      ctx.lineWidth = Math.max(2.5, 11 * (1 - t0 * 0.72));
      ctx.lineCap = 'round';
      ctx.stroke();
    }
  };
  drawTaperedArc(-0.10, -0.58);
  drawTaperedArc(0.10, 0.42);
  drawTaperedArc(Math.PI + 0.10, Math.PI + 0.58);
  drawTaperedArc(Math.PI - 0.10, Math.PI - 0.42);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = Math.min(16, maxAniso);
  tex.generateMipmaps = true;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.needsUpdate = true;
  return tex;
}

export function createApertureScaleTexture(maxAniso = 8) {
  const W = 2048;
  const H = 512;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, W, H);

  // Cylinder UV mapping: u in [0,1] wraps 360 deg around Z axis.
  // Align f/1.4 at u = 0.25 (top +Y when rotation=0). As ring turns clockwise/counterclockwise by 72 deg (0.20 of circle),
  // marks span u from 0.25 to 0.45 so rotating -72 deg brings f/16 right onto top witness diamond!
  const stops = ['1.4', '2', '2.8', '4', '5.6', '8', '11', '16'];
  const uStart = 0.25;
  const uSpan = 72 / 360; // exact 72 deg arc

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  // Subtle top/bottom brass lathe guide hairline
  ctx.strokeStyle = 'rgba(20, 16, 10, 0.42)';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(0, 56);
  ctx.lineTo(W, 56);
  ctx.moveTo(0, H - 56);
  ctx.lineTo(W, H - 56);
  ctx.stroke();

  stops.forEach((label, idx) => {
    const frac = idx / (stops.length - 1);
    const x = (uStart + frac * uSpan) * W;

    // Crisp engraved tick mark at front edge
    ctx.fillStyle = idx === 0 ? '#dc3a28' : '#12100d';
    ctx.fillRect(x - 5, 68, 10, 66);

    // Half-stop micro dot between stops
    if (idx < stops.length - 1) {
      const xMid = (uStart + (idx + 0.5) / (stops.length - 1) * uSpan) * W;
      ctx.beginPath();
      ctx.arc(xMid, 104, 8, 0, Math.PI * 2);
      ctx.fillStyle = '#181410';
      ctx.fill();
    }

    // Crisp filled engraved F-stop numeral
    ctx.font = '700 124px "DM Mono", "SFMono-Regular", Menlo, monospace';
    ctx.fillStyle = idx === 0 ? '#d93826' : '#11100e';
    ctx.fillText(label, x, 278);
  });

  // Opposite-side artisan engraving: "APO-GAUSS · 9 BLADES"
  const xOpp = 0.78 * W;
  ctx.font = '600 62px "DM Sans", sans-serif';
  ctx.fillStyle = 'rgba(18, 15, 11, 0.72)';
  ctx.fillText('APO-GAUSS  ·  9-BLADE IRIS', xOpp, 268);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.anisotropy = Math.min(16, maxAniso);
  tex.needsUpdate = true;
  return tex;
}

export function createFocusScaleTexture(maxAniso = 8) {
  const W = 2048;
  const H = 512;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, W, H);

  // Focus scale covers 225 deg (0.625 of full circumference).
  // Infinity at u = 0.25 (top +Y witness at focus=Inf), 0.45m at u = 0.25 + 0.625 = 0.875.
  const uInf = 0.25;
  const uSpan = 225 / 360;
  const maxInv = 1.0 / (450.0 - 50.0);

  const metricMarks = [
    { m: Infinity, txt: '∞', ft: '∞' },
    { m: 10.0, txt: '10', ft: '30' },
    { m: 5.0,  txt: '5',  ft: '15' },
    { m: 3.0,  txt: '3',  ft: '10' },
    { m: 2.0,  txt: '2',  ft: '7' },
    { m: 1.5,  txt: '1.5', ft: '5' },
    { m: 1.0,  txt: '1.0', ft: '3.5' },
    { m: 0.8,  txt: '0.8', ft: '2.5' },
    { m: 0.6,  txt: '0.6', ft: '2' },
    { m: 0.5,  txt: '0.5', ft: '1.75' },
    { m: 0.45, txt: '0.45', ft: '1.5' },
  ];

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  // Engraved scale rule line near rear edge (meeting DoF index collar)
  ctx.fillStyle = '#14120e';
  ctx.fillRect(uInf * W - 18, H - 64, uSpan * W + 36, 7);

  metricMarks.forEach((mk, idx) => {
    const norm = !isFinite(mk.m) ? 0 : (1.0 / (mk.m * 1000.0 - 50.0)) / maxInv;
    const u = (uInf + norm * uSpan) % 1.0;
    const x = u * W;

    // Major engraved tick extending down to the rear witness border
    ctx.fillStyle = '#11100d';
    ctx.fillRect(x - 4.5, H - 132, 9, 76);

    // Metric numeral (deep black enamel fill)
    ctx.font = mk.txt === '∞'
      ? '700 116px "DM Sans", sans-serif'
      : '700 84px "DM Mono", monospace';
    ctx.fillStyle = '#100e0b';
    ctx.fillText(mk.txt, x, 286);

    // Imperial feet numeral above in signature vermilion-orange lacquer
    ctx.font = '600 62px "DM Mono", monospace';
    ctx.fillStyle = '#c84723';
    ctx.fillText(mk.ft, x, 138);

    // Subtle subdivision ticks between spaced marks
    if (idx < metricMarks.length - 1) {
      const next = metricMarks[idx + 1];
      const nextNorm = (1.0 / (next.m * 1000.0 - 50.0)) / maxInv;
      if (nextNorm - norm > 0.06) {
        const xm = ((uInf + (norm + nextNorm) * 0.5 * uSpan) % 1.0) * W;
        ctx.fillStyle = 'rgba(18, 15, 11, 0.75)';
        ctx.fillRect(xm - 3, H - 102, 6, 44);
      }
    }
  });

  // Unit legends "m" and "ft"
  const xLegend = ((uInf + uSpan + 0.045) % 1.0) * W;
  ctx.font = '700 72px "DM Sans", sans-serif';
  ctx.fillStyle = '#11100d';
  ctx.fillText('m', xLegend, 286);
  ctx.fillStyle = '#c84723';
  ctx.fillText('ft', xLegend, 138);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.anisotropy = Math.min(16, maxAniso);
  tex.needsUpdate = true;
  return tex;
}

export function createDofCollarTexture(maxAniso = 8) {
  const W = 2048;
  const H = 256;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, W, H);

  const uCenter = 0.25; // Top +Y witness index
  const cx = uCenter * W;

  // Vermilion red diamond focus witness index
  ctx.save();
  ctx.translate(cx, H * 0.48);
  ctx.fillStyle = '#df3624';
  ctx.beginPath();
  ctx.moveTo(0, -64);
  ctx.lineTo(28, 0);
  ctx.lineTo(0, 64);
  ctx.lineTo(-28, 0);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // Symmetric Depth-of-Field bracket numerals (4 · 8 · 11 · 16)
  const dofPairs = [
    { label: '4',  du: 0.026 },
    { label: '8',  du: 0.052 },
    { label: '11', du: 0.078 },
    { label: '16', du: 0.106 },
  ];
  ctx.font = '700 72px "DM Mono", monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  for (const pair of dofPairs) {
    for (const sgn of [-1, 1]) {
      const x = (uCenter + sgn * pair.du) * W;
      ctx.fillStyle = '#12100c';
      ctx.fillRect(x - 3.5, 16, 7, 56);
      ctx.fillText(pair.label, x, 148);
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.anisotropy = Math.min(16, maxAniso);
  tex.needsUpdate = true;
  return tex;
}

// 4. Multi-Layer AR-Coated Optical Glass Material (MeshPhysicalMaterial + Emerald-Cyan/Violet Fresnel)
export function createOpticalGlassMaterial(glassSpec, clipPlanes) {
  const isFlint = glassSpec.glass === 'N-SF6';
  const mat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(isFlint ? 0x1b5a78 : 0x146c63),
    emissive: new THREE.Color(isFlint ? 0x09243e : 0x062d2a),
    emissiveIntensity: 0.48,
    metalness: 0.04,
    roughness: 0.022,
    transmission: 0.0,
    ior: glassSpec.nd,
    clearcoat: 1.0,
    clearcoatRoughness: 0.015,
    iridescence: 1.0,
    iridescenceIOR: 1.38,
    iridescenceThicknessRange: isFlint ? [260, 500] : [190, 430],
    reflectivity: 1.0,
    envMapIntensity: 2.8,
    transparent: true,
    opacity: 0.23,
    depthWrite: false,
    side: THREE.DoubleSide,
    clippingPlanes: clipPlanes,
    clipShadows: true,
  });

  // Subtle emerald-cyan & sapphire-violet thin-film studio AR glint inspired by meridian-1223
  mat.onBeforeCompile = (shader) => {
    shader.fragmentShader = shader.fragmentShader.replace(
      '#include <opaque_fragment>',
      `
      {
        vec3 arV = normalize(vViewPosition);
        vec3 arN = normalize(normal);
        float arNdotV = clamp(abs(dot(arV, arN)), 0.0, 1.0);
        float arFresnel = pow(1.0 - arNdotV, 3.2);
        vec3 arRefl = reflect(-arV, arN);
        float arBand = smoothstep(0.62, 0.96, dot(arRefl, normalize(vec3(0.42, 0.56, 0.71))));
        float arRim = smoothstep(0.55, 0.94, dot(arRefl, normalize(vec3(-0.52, -0.35, 0.78))));
        vec3 arCoating = mix(vec3(0.06, 0.72, 0.62), vec3(0.28, 0.44, 0.98), clamp(arNdotV * 1.4, 0.0, 1.0));
        outgoingLight += arCoating * (0.28 * arFresnel + 0.34 * arBand) + vec3(0.08, 0.42, 0.56) * (0.20 * arRim);
      }
      #include <opaque_fragment>
      `
    );
  };
  mat.customProgramCacheKey = () => `meridian-ar-glass-${glassSpec.glass}`;
  return mat;
}

// 5. Turbo-like Scientific Colormap for FEA Thermal & Cantilever Bending Overlays
export function turboColor(t) {
  const x = clamp(t, 0, 1);
  // Smooth high-contrast engineering heatmap: deep cobalt -> cyan -> emerald -> amber -> crimson
  const stops = [
    [0.00, 0.14, 0.22, 0.62],
    [0.25, 0.08, 0.66, 0.86],
    [0.50, 0.20, 0.86, 0.48],
    [0.75, 0.98, 0.74, 0.16],
    [1.00, 0.92, 0.18, 0.14],
  ];
  for (let i = 0; i < stops.length - 1; i++) {
    const a = stops[i];
    const b = stops[i + 1];
    if (x >= a[0] && x <= b[0]) {
      const f = (x - a[0]) / (b[0] - a[0]);
      return new THREE.Color(
        a[1] + (b[1] - a[1]) * f,
        a[2] + (b[2] - a[2]) * f,
        a[3] + (b[3] - a[3]) * f
      );
    }
  }
  return new THREE.Color(0.92, 0.18, 0.14);
}

// Master Material Palette Factory
export function createMaterialLibrary(renderer, clipPlanes) {
  const maxAniso = renderer.capabilities.getMaxAnisotropy ? renderer.capabilities.getMaxAnisotropy() : 8;
  const leatherMaps = generatePebbledLeatherTextures(maxAniso);
  const brassMaps = generateTurnedBrassTextures(maxAniso);

  const frontNameplateTex = createFrontNameplateTexture(maxAniso);
  const apertureScaleTex = createApertureScaleTexture(maxAniso);
  const focusScaleTex = createFocusScaleTexture(maxAniso);
  const dofCollarTex = createDofCollarTexture(maxAniso);

  const baseProps = {
    clippingPlanes: clipPlanes,
    clipShadows: true,
    side: THREE.DoubleSide,
  };

  return {
    satinBrass: new THREE.MeshStandardMaterial({
      ...baseProps,
      color: new THREE.Color(0xf6dfaa),
      map: brassMaps.map,
      normalMap: brassMaps.normalMap,
      normalScale: new THREE.Vector2(0.58, 0.58),
      roughnessMap: brassMaps.roughnessMap,
      roughness: 0.96,
      metalness: 0.91,
      envMapIntensity: 1.28,
    }),

    knurledBrass: new THREE.MeshStandardMaterial({
      ...baseProps,
      color: new THREE.Color(0xf0d28d),
      map: brassMaps.map,
      normalMap: brassMaps.normalMap,
      normalScale: new THREE.Vector2(0.32, 0.32),
      roughnessMap: brassMaps.roughnessMap,
      roughness: 0.88,
      metalness: 0.93,
      envMapIntensity: 1.38,
    }),

    helicoidBrass: new THREE.MeshStandardMaterial({
      ...baseProps,
      color: new THREE.Color(0xe6be68),
      map: brassMaps.map,
      normalMap: brassMaps.normalMap,
      normalScale: new THREE.Vector2(0.45, 0.45),
      roughness: 0.32,
      metalness: 0.90,
      envMapIntensity: 1.15,
    }),

    stainless316L: new THREE.MeshStandardMaterial({
      ...baseProps,
      color: new THREE.Color(0xd9dfe6),
      normalMap: brassMaps.normalMap,
      normalScale: new THREE.Vector2(0.28, 0.28),
      roughness: 0.24,
      metalness: 0.94,
      envMapIntensity: 1.35,
    }),

    invar36: new THREE.MeshStandardMaterial({
      ...baseProps,
      color: new THREE.Color(0x8897aa),
      normalMap: brassMaps.normalMap,
      normalScale: new THREE.Vector2(0.35, 0.35),
      roughness: 0.36,
      metalness: 0.86,
      envMapIntensity: 1.15,
    }),

    hardenedSteel: new THREE.MeshStandardMaterial({
      ...baseProps,
      color: new THREE.Color(0x6b7480),
      roughness: 0.30,
      metalness: 0.92,
      envMapIntensity: 1.1,
    }),

    bluedSteelIris: new THREE.MeshPhysicalMaterial({
      ...baseProps,
      color: new THREE.Color(0x1b273a),
      metalness: 0.88,
      roughness: 0.26,
      iridescence: 0.48,
      iridescenceIOR: 1.65,
      iridescenceThicknessRange: [260, 420],
      envMapIntensity: 1.32,
    }),

    matteOpticalBlack: new THREE.MeshStandardMaterial({
      ...baseProps,
      color: new THREE.Color(0x14171c),
      roughness: 0.86,
      metalness: 0.14,
      envMapIntensity: 0.55,
    }),

    groundGlassEdge: new THREE.MeshStandardMaterial({
      ...baseProps,
      color: new THREE.Color(0x171b20),
      roughness: 0.78,
      metalness: 0.08,
      envMapIntensity: 0.4,
    }),

    calfskinLeather: new THREE.MeshStandardMaterial({
      ...baseProps,
      color: new THREE.Color(0xffffff),
      map: leatherMaps.map,
      normalMap: leatherMaps.normalMap,
      normalScale: new THREE.Vector2(1.18, 1.18),
      roughnessMap: leatherMaps.roughnessMap,
      roughness: 0.95,
      metalness: 0.03,
      envMapIntensity: 0.92,
    }),

    waxedLinenThread: new THREE.MeshStandardMaterial({
      ...baseProps,
      color: new THREE.Color(0xd2b788),
      roughness: 0.78,
      metalness: 0.02,
      envMapIntensity: 0.65,
    }),

    redMountJewel: new THREE.MeshPhysicalMaterial({
      ...baseProps,
      color: new THREE.Color(0xd9281e),
      roughness: 0.12,
      metalness: 0.08,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
    }),

    // Zero-Z-fighting high-DPI engraved decal materials
    frontNameplate: new THREE.MeshStandardMaterial({
      ...baseProps,
      map: frontNameplateTex,
      roughness: 0.42,
      metalness: 0.48,
      polygonOffset: true,
      polygonOffsetFactor: -1.5,
      polygonOffsetUnits: -4,
      envMapIntensity: 0.9,
    }),

    apertureScaleDecal: new THREE.MeshStandardMaterial({
      ...baseProps,
      map: apertureScaleTex,
      transparent: true,
      alphaTest: 0.06,
      roughness: 0.58,
      metalness: 0.12,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -2,
      polygonOffsetUnits: -4,
      side: THREE.FrontSide,
    }),

    focusScaleDecal: new THREE.MeshStandardMaterial({
      ...baseProps,
      map: focusScaleTex,
      transparent: true,
      alphaTest: 0.06,
      roughness: 0.58,
      metalness: 0.12,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -2,
      polygonOffsetUnits: -4,
      side: THREE.FrontSide,
    }),

    dofCollarDecal: new THREE.MeshStandardMaterial({
      ...baseProps,
      map: dofCollarTex,
      transparent: true,
      alphaTest: 0.06,
      roughness: 0.58,
      metalness: 0.12,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -2,
      polygonOffsetUnits: -4,
      side: THREE.FrontSide,
    }),

    sectionGlassContour: new THREE.LineBasicMaterial({
      color: 0x67e8f9,
      transparent: true,
      opacity: 0.88,
      depthTest: true,
    }),
  };
}
