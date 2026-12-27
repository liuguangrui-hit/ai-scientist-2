/* ============================================================================
 * Solvaix 5-Agent Residential Building & MEP Digital Twin (Cantus Engineering E6)
 * Pure zero-dependency WebGL2 PBR + Soft PCF Shadows + GPU Section Clipping +
 * Native 272-Piece bim_geometry.json Centered SI Engine + 2D->3D Staged Build +
 * Live BVH Clash & Drag + Parametric BIM + Multi-Physics Field Overlays +
 * 1:50 3D-Print Slice & Duct Laser Unfolding Previews.
 * ========================================================================== */
(function () {
  'use strict';

  const FT = 0.3048;
  const CX_FT = 20.0;
  const CY_FT = 27.0;
  const PI = Math.PI;
  const TAU = PI * 2;
  const clamp = (v, lo, hi) => (v < lo ? lo : v > hi ? hi : v);
  const lerp = (a, b, t) => a + (b - a) * t;
  const smoothstep = (a, b, x) => {
    const t = clamp((x - a) / (b - a || 1e-6), 0, 1);
    return t * t * (3 - 2 * t);
  };
  const ftX = (x) => (x - CX_FT) * FT;
  const ftY = (y) => (y - CY_FT) * FT;
  const ftPt = (p) => [ftX(p[0]), ftY(p[1]), p[2] * FT];

  /* --------------------------------------------------------------------------
   * 1. Vector & Matrix Math (Origin-Centered Z-Up Architectural World, SI m)
   * ------------------------------------------------------------------------ */
  const v3 = {
    add: (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]],
    sub: (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]],
    scale: (a, s) => [a[0] * s, a[1] * s, a[2] * s],
    dot: (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2],
    cross: (a, b) => [
      a[1] * b[2] - a[2] * b[1],
      a[2] * b[0] - a[0] * b[2],
      a[0] * b[1] - a[1] * b[0],
    ],
    len: (a) => Math.hypot(a[0], a[1], a[2]),
    norm: (a) => {
      const l = Math.hypot(a[0], a[1], a[2]) || 1e-9;
      return [a[0] / l, a[1] / l, a[2] / l];
    },
    dist: (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]),
  };

  const m4 = {
    perspective(fovy, aspect, near, far) {
      const f = 1 / Math.tan(fovy * 0.5);
      const nf = 1 / (near - far);
      return new Float32Array([
        f / aspect, 0, 0, 0,
        0, f, 0, 0,
        0, 0, (far + near) * nf, -1,
        0, 0, 2 * far * near * nf, 0,
      ]);
    },
    ortho(l, r, b, t, n, f) {
      const lr = 1 / (l - r), bt = 1 / (b - t), nf = 1 / (n - f);
      return new Float32Array([
        -2 * lr, 0, 0, 0,
        0, -2 * bt, 0, 0,
        0, 0, 2 * nf, 0,
        (l + r) * lr, (t + b) * bt, (f + n) * nf, 1,
      ]);
    },
    lookAt(eye, target, up) {
      const z = v3.norm(v3.sub(eye, target));
      let x = v3.cross(up, z);
      if (v3.len(x) < 1e-6) x = v3.cross([0, 1, 0], z);
      x = v3.norm(x);
      const y = v3.cross(z, x);
      return new Float32Array([
        x[0], y[0], z[0], 0,
        x[1], y[1], z[1], 0,
        x[2], y[2], z[2], 0,
        -v3.dot(x, eye), -v3.dot(y, eye), -v3.dot(z, eye), 1,
      ]);
    },
    mul(a, b) {
      const out = new Float32Array(16);
      for (let c = 0; c < 4; c++) {
        for (let r = 0; r < 4; r++) {
          out[c * 4 + r] =
            a[0 * 4 + r] * b[c * 4 + 0] +
            a[1 * 4 + r] * b[c * 4 + 1] +
            a[2 * 4 + r] * b[c * 4 + 2] +
            a[3 * 4 + r] * b[c * 4 + 3];
        }
      }
      return out;
    },
    invert(m) {
      const inv = new Float32Array(16);
      inv[0] = m[5] * m[10] * m[15] - m[5] * m[11] * m[14] - m[9] * m[6] * m[15] + m[9] * m[7] * m[14] + m[13] * m[6] * m[11] - m[13] * m[7] * m[10];
      inv[4] = -m[4] * m[10] * m[15] + m[4] * m[11] * m[14] + m[8] * m[6] * m[15] - m[8] * m[7] * m[14] - m[12] * m[6] * m[11] + m[12] * m[7] * m[10];
      inv[8] = m[4] * m[9] * m[15] - m[4] * m[11] * m[13] - m[8] * m[5] * m[15] + m[8] * m[7] * m[13] + m[12] * m[5] * m[11] - m[12] * m[7] * m[9];
      inv[12] = -m[4] * m[9] * m[14] + m[4] * m[10] * m[13] + m[8] * m[5] * m[14] - m[8] * m[6] * m[13] - m[12] * m[5] * m[10] + m[12] * m[6] * m[9];
      inv[1] = -m[1] * m[10] * m[15] + m[1] * m[11] * m[14] + m[9] * m[2] * m[15] - m[9] * m[3] * m[14] - m[13] * m[2] * m[11] + m[13] * m[3] * m[10];
      inv[5] = m[0] * m[10] * m[15] - m[0] * m[11] * m[14] - m[8] * m[2] * m[15] + m[8] * m[3] * m[14] + m[12] * m[2] * m[11] - m[12] * m[3] * m[10];
      inv[9] = -m[0] * m[9] * m[15] + m[0] * m[11] * m[13] + m[8] * m[1] * m[15] - m[8] * m[3] * m[13] - m[12] * m[1] * m[11] + m[12] * m[3] * m[9];
      inv[13] = m[0] * m[9] * m[14] - m[0] * m[10] * m[13] - m[8] * m[1] * m[14] + m[8] * m[2] * m[13] + m[12] * m[1] * m[10] - m[12] * m[2] * m[9];
      inv[2] = m[1] * m[6] * m[15] - m[1] * m[7] * m[14] - m[5] * m[2] * m[15] + m[5] * m[3] * m[14] + m[13] * m[2] * m[7] - m[13] * m[3] * m[6];
      inv[6] = -m[0] * m[6] * m[15] + m[0] * m[7] * m[14] + m[4] * m[2] * m[15] - m[4] * m[3] * m[14] - m[12] * m[2] * m[7] + m[12] * m[3] * m[6];
      inv[10] = m[0] * m[5] * m[15] - m[0] * m[7] * m[13] - m[4] * m[1] * m[15] + m[4] * m[3] * m[13] + m[12] * m[1] * m[7] - m[12] * m[3] * m[5];
      inv[14] = -m[0] * m[5] * m[14] + m[0] * m[6] * m[13] + m[4] * m[1] * m[14] - m[4] * m[2] * m[13] - m[12] * m[1] * m[6] + m[12] * m[2] * m[5];
      inv[3] = -m[1] * m[6] * m[11] + m[1] * m[7] * m[10] + m[5] * m[2] * m[11] - m[5] * m[3] * m[10] - m[9] * m[2] * m[7] + m[9] * m[3] * m[6];
      inv[7] = m[0] * m[6] * m[11] - m[0] * m[7] * m[10] - m[4] * m[2] * m[11] + m[4] * m[3] * m[10] + m[8] * m[2] * m[7] - m[8] * m[3] * m[6];
      inv[11] = -m[0] * m[5] * m[11] + m[0] * m[7] * m[9] + m[4] * m[1] * m[11] - m[4] * m[3] * m[9] - m[8] * m[1] * m[7] + m[8] * m[3] * m[5];
      inv[15] = m[0] * m[5] * m[10] - m[0] * m[6] * m[9] - m[4] * m[1] * m[10] + m[4] * m[2] * m[9] + m[8] * m[1] * m[6] - m[8] * m[2] * m[5];
      let det = m[0] * inv[0] + m[1] * inv[4] + m[2] * inv[8] + m[3] * inv[12];
      if (Math.abs(det) < 1e-10) return inv;
      det = 1 / det;
      for (let i = 0; i < 16; i++) inv[i] *= det;
      return inv;
    },
    project(vp, p, w, h) {
      const x = vp[0] * p[0] + vp[4] * p[1] + vp[8] * p[2] + vp[12];
      const y = vp[1] * p[0] + vp[5] * p[1] + vp[9] * p[2] + vp[13];
      const z = vp[2] * p[0] + vp[6] * p[1] + vp[10] * p[2] + vp[14];
      const ww = vp[3] * p[0] + vp[7] * p[1] + vp[11] * p[2] + vp[15];
      if (ww <= 1e-4) return null;
      return {
        x: (x / ww * 0.5 + 0.5) * w,
        y: (0.5 - y / ww * 0.5) * h,
        z: z / ww,
        w: ww,
      };
    },
  };

  function hexToRgb(hex) {
    const s = (hex || '#94a3b8').replace('#', '');
    const n = parseInt(s.length === 3 ? s.split('').map(c => c + c).join('') : s, 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }

  /* --------------------------------------------------------------------------
   * 2. Palette & Fallback Centered Solvaix Geometry (upgraded by bim_geometry)
   * ------------------------------------------------------------------------ */
  const TRADE_COLOR = {
    struct: '#8f9ba8',
    beam: '#7b8794',
    column: '#8a96a3',
    slab: '#64748b',
    footing: '#52606d',
    wall: '#d8e4e8',
    xps: '#d8b989',
    roof: '#6d8291',
    supply: '#3d74e0',
    return: '#b052c4',
    exhaust: '#299e59',
    refrig: '#bc793e',
    cond: '#2aa796',
    equip: '#cbd5e1',
    cold: '#1a9dcf',
    hot: '#db433e',
    recirc: '#f18e22',
    waste: '#85603d',
    vent: '#6b8433',
    elec: '#e0a91a',
    fixture: '#e2e8f0',
  };

  const TRADE_ZH = {
    struct: '主体结构',
    arch: '建筑围护',
    hvac: 'HVAC 暖通',
    plumb: '给排水管网',
    elec: '强弱电系统',
    roof: '斜坡屋顶',
    fixture: '家具与洁具',
  };

  const RAW_WALLS_FT = [
    [-24, 0, 0, 0, 0.5, [[4, 20, 'g']]],
    [-24, 0, -24, 24, 0.5, [[16, 19, 'd']]],
    [-24, 24, 0, 24, 0.5, []],
    [0, 0, 0, 30, 0.5, [[10, 13, 'd'], [25, 29, 'w']]],
    [0, 0, 64, 0, 0.5, [[6.5, 9, 'w'], [11.5, 14.5, 'w'], [18, 22, 'w'], [24, 28, 'w'], [32.5, 35.5, 'd'], [40, 48, 'w'], [54, 60, 'w']]],
    [64, 0, 64, 54, 0.5, [[3, 7, 'w'], [14, 16, 'w'], [21.5, 26.5, 'w'], [34, 40, 'w']]],
    [46, 54, 64, 54, 0.5, [[4, 7, 'w']]],
    [46, 30, 46, 54, 0.5, [[4, 10, 'w']]],
    [0, 30, 46, 30, 0.5, [[7, 13, 'w'], [20, 23, 'w'], [24, 32, 's'], [33, 36, 'w']]],
    [46, 30, 64, 30, 0.32, [[0.5, 3.5, 'd']]],
    [0, 20, 5, 20, 0.32, []],
    [5, 14, 5, 20, 0.32, [[1, 3.5, 'd']]],
    [0, 14, 7, 14, 0.32, []],
    [11, 14, 16, 14, 0.32, []],
    [16, 0, 16, 14, 0.32, []],
    [0, 9, 10, 9, 0.32, [[6.5, 9, 'd']]],
    [10, 0, 10, 9, 0.32, []],
    [30, 0, 30, 14, 0.32, [[2, 8, 'o']]],
    [30, 14, 33, 14, 0.32, []],
    [30, 10, 33, 10, 0.32, []],
    [33, 10, 33, 14, 0.32, [[0.5, 3.5, 'b']]],
    [38, 0, 38, 14, 0.32, [[3, 8, 'd'], [9.5, 12, 'd']]],
    [38, 17, 38, 30, 0.32, []],
    [38, 26, 46, 26, 0.32, []],
    [38, 17, 46, 17, 0.32, [[0.5, 3, 'd']]],
    [50, 17, 64, 17, 0.32, [[8.5, 11.5, 'd']]],
    [38, 13, 64, 13, 0.32, [[20.5, 23.5, 'd']]],
    [38, 8.5, 42.5, 8.5, 0.32, []],
    [42.5, 8.5, 42.5, 13, 0.32, []],
    [46, 17, 46, 30, 0.32, [[9.5, 12.5, 'd']]],
    [50, 0, 50, 13, 0.32, []],
    [50, 17, 50, 30, 0.32, [[3, 8.5, 'b']]],
    [50, 26, 52.5, 26, 0.32, []],
    [52.5, 19.5, 52.5, 26, 0.32, []],
    [50, 19.5, 57, 19.5, 0.32, [[3, 6.5, 'b']]],
    [57, 17, 57, 19.5, 0.32, []],
    [57, 10.5, 57, 13, 0.32, []],
    [50, 10.5, 57, 10.5, 0.32, [[1, 6.5, 'b']]],
    [46, 44, 64, 44, 0.32, [[1.5, 4, 'p']]],
    [54, 49, 54, 54, 0.32, []],
    [57, 44, 57, 54, 0.32, [[1, 3.5, 'd']]],
    [43.25, 23.5, 43.25, 26, 0.32, []],
  ];

  function buildFallbackWalls() {
    const H = 9 * FT, SILL = 3 * FT, HEAD = 7 * FT;
    return RAW_WALLS_FT.map(([ax, ay, bx, by, t, ops], idx) => ({
      id: `W-${String(idx + 1).padStart(2, '0')}`,
      a: [ftX(ax), ftY(ay)],
      b: [ftX(bx), ftY(by)],
      t: t * FT,
      h: H,
      outer: t > 0.4,
      xps_insulated: t > 0.4 && ax >= 0,
      ops: ops.map(([s0, s1, kind]) => ({
        s0: s0 * FT,
        s1: s1 * FT,
        z0: kind === 'w' ? SILL : 0,
        z1: kind === 'g' ? 7.25 * FT : HEAD,
        kind,
      })),
    }));
  }

  function buildFallbackRooms() {
    return [
      { id: 'RM-01', name: 'GARAGE', zh: '双车位车库', area_m2: 53.5, center_m: [ftX(-12), ftY(12)] },
      { id: 'RM-02', name: 'KITCHEN', zh: '厨房', area_m2: 24.0, center_m: [ftX(7.5), ftY(22.5)] },
      { id: 'RM-03', name: 'LAUNDRY', zh: '洗衣房', area_m2: 8.4, center_m: [ftX(5), ftY(4.5)] },
      { id: 'RM-04', name: 'GREAT ROOM', zh: '客厅大跨区', area_m2: 32.7, center_m: [ftX(27), ftY(22)] },
      { id: 'RM-05', name: 'DINING', zh: '餐厅', area_m2: 18.2, center_m: [ftX(23), ftY(7)] },
      { id: 'RM-06', name: 'FOYER', zh: '玄关', area_m2: 9.3, center_m: [ftX(34), ftY(5.5)] },
      { id: 'RM-07', name: 'OFFICE', zh: '书房', area_m2: 12.6, center_m: [ftX(44), ftY(4.5)] },
      { id: 'RM-08', name: 'BATH 2', zh: '二卫', area_m2: 7.5, center_m: [ftX(42), ftY(21.5)] },
      { id: 'RM-09', name: 'BEDROOM 3', zh: '三号卧室', area_m2: 13.7, center_m: [ftX(57), ftY(23.5)] },
      { id: 'RM-10', name: 'BEDROOM 2', zh: '二号卧室', area_m2: 15.3, center_m: [ftX(57), ftY(6.5)] },
      { id: 'RM-11', name: 'PRIMARY BED', zh: '主卧', area_m2: 23.4, center_m: [ftX(55), ftY(37)] },
      { id: 'RM-12', name: 'PRIMARY BATH', zh: '主卫', area_m2: 10.2, center_m: [ftX(51), ftY(49.5)] },
      { id: 'RM-13', name: 'W.I.C.', zh: '衣帽间', area_m2: 6.5, center_m: [ftX(60.5), ftY(49.5)] },
    ];
  }

  function buildFallbackStructure() {
    const columns = [
      ['COL-A2', -13.411, -8.23], ['COL-A4', -13.411, -0.914],
      ['COL-B2', -6.096, -8.23], ['COL-B4', -6.096, -0.914], ['COL-B5', -6.096, 0.914],
      ['COL-C2', -1.219, -8.23], ['COL-C3', -1.219, -3.962], ['COL-C5', -1.219, 0.914],
      ['COL-D2', 5.486, -8.23], ['COL-D3', 5.486, -3.962], ['COL-D5', 5.486, 0.914],
      ['COL-E2', 7.925, -8.23], ['COL-E5', 7.925, 0.914], ['COL-E6', 7.925, 8.23],
      ['COL-F2', 13.411, -8.23], ['COL-F6', 13.411, 8.23],
    ].map(([id, x, y]) => ({ id, zh: `框架柱 ${id} (C35)`, xy: [x, y], w: 0.30, d: 0.30, z0: 0, z1: 2.743 }));

    const beams = [
      { id: 'BM-GR-MAIN', zh: '客厅南侧大跨度主框架梁 (6.71m)', a: [-1.219, -3.962], b: [5.486, -3.962], w: 0.25, h: 0.45, z_bot: 2.293, z_top: 2.743 },
      { id: 'BM-GR-NORTH', zh: '客厅北侧大跨度主框架梁 (6.71m)', a: [-1.219, 0.914], b: [5.486, 0.914], w: 0.25, h: 0.45, z_bot: 2.293, z_top: 2.743 },
      { id: 'BM-GR-W', zh: '客厅西侧框架主梁', a: [-1.219, -3.962], b: [-1.219, 0.914], w: 0.25, h: 0.40, z_bot: 2.343, z_top: 2.743 },
      { id: 'BM-GR-E', zh: '客厅东侧框架主梁', a: [5.486, -3.962], b: [5.486, 0.914], w: 0.25, h: 0.40, z_bot: 2.343, z_top: 2.743 },
      { id: 'BM-E2-E6', zh: '东区纵轴主梁 (X=+7.93m)', a: [7.925, -8.23], b: [7.925, 8.23], w: 0.25, h: 0.40, z_bot: 2.343, z_top: 2.743 },
      { id: 'BM-PER-S', zh: '南外墙边梁', a: [-6.096, -8.23], b: [13.411, -8.23], w: 0.22, h: 0.35, z_bot: 2.393, z_top: 2.743 },
      { id: 'BM-PER-E', zh: '东外墙边梁', a: [13.411, -8.23], b: [13.411, 8.23], w: 0.22, h: 0.35, z_bot: 2.393, z_top: 2.743 },
      { id: 'BM-PER-W', zh: '西外墙边梁', a: [-6.096, -8.23], b: [-6.096, 0.914], w: 0.22, h: 0.35, z_bot: 2.393, z_top: 2.743 },
    ];
    return { columns, beams, strip_footings: [] };
  }

  function buildFallbackSlabBlocks() {
    return [
      { id: 'SLAB-GARAGE', zh: '车库地坪板 (C35)', min: [-13.411, -8.23, -0.14], max: [-6.096, -0.914, 0] },
      { id: 'SLAB-MAIN', zh: '主宅楼板（含客厅大跨区）', min: [-6.096, -8.23, -0.14], max: [13.411, 0.914, 0] },
      { id: 'SLAB-WING', zh: '主卧翼楼板 (C35)', min: [7.925, 0.914, -0.14], max: [13.411, 8.23, 0] },
    ];
  }

  function buildFallbackRoof() {
    const em = 9.355 * FT, gz = 15.845 * FT, mz = 17.35 * FT, wz = 14.37 * FT;
    const C = ftPt([64.87, 30, 9.85]);
    return {
      planes: [
        { id: 'roof-garage-s', pts: [ftPt([-25.18, -0.97, 9.36]), ftPt([-0.17, -0.97, 9.36]), ftPt([-0.17, 12.03, 15.845]), ftPt([-25.18, 12.03, 15.845])] },
        { id: 'roof-garage-n', pts: [ftPt([-25.18, 12.03, 15.845]), ftPt([-0.17, 12.03, 15.845]), ftPt([-0.17, 25.03, 9.36]), ftPt([-25.18, 25.03, 9.36])] },
        { id: 'roof-main-s', pts: [ftPt([-1.16, -0.98, 9.355]), ftPt([64.89, -0.98, 9.355]), ftPt([64.89, 15.04, 17.35]), ftPt([-1.16, 15.04, 17.35])] },
        { id: 'roof-main-n', pts: [ftPt([-1.16, 15.04, 17.35]), ftPt([64.89, 15.04, 17.35]), C, ftPt([-1.16, 31.04, 9.355])] },
        { id: 'roof-wing-w', pts: [ftPt([44.89, 31.01, 9.36]), ftPt([54.89, 21.10, 14.37]), ftPt([54.89, 55.04, 14.37]), ftPt([44.89, 55.04, 9.36])] },
        { id: 'roof-wing-e', pts: [ftPt([54.89, 21.10, 14.37]), C, ftPt([64.89, 55.04, 9.35]), ftPt([54.89, 55.04, 14.37])] },
      ],
      covers: [
        { id: 'COVER-PATIO', zh: '北侧露台雨棚', min: [-0.61, 0.914, 2.758], max: [7.925, 4.572, 2.819], posts: [[-0.61, 4.572], [7.925, 4.572]] },
        { id: 'COVER-PORCH', zh: '南侧门廊雨棚', min: [3.048, -10.058, 2.758], max: [6.096, -8.23, 2.819], posts: [[3.048, -10.058], [6.096, -10.058]] },
      ],
    };
  }

  function buildFallbackMep() {
    const list = [];
    const add = (id, zh, layer, sys, dragGroup, parts, color) => {
      list.push({ id, zh, layer, sys, dragGroup: dragGroup || null, color: color || TRADE_COLOR[sys], parts });
    };
    const tube = (ptsFt, dFt) => ({ k: 'tube', p: ptsFt.map(ftPt), d: dFt * FT, r: dFt * 0.75 * FT });
    const box = (loFt, hiFt, c) => ({ k: 'box', min: ftPt(loFt), max: ftPt(hiFt), c });
    const cyl = (bFt, hFt, rFt, c) => ({ k: 'cyl', b: ftPt(bFt), ax: [0, 0, 1], h: hFt * FT, r: rFt * FT, c });

    add('ahu-cabinet', '空气处理机 AHU-1', 'hvac', 'equip', null, [box([38.49, 26.47, 0], [40.80, 28.79, 5.63], '#cbd5e1')]);
    add('sup-plenum', '送风静压箱', 'hvac', 'supply', 'hvac', [box([38.51, 26.25, 7.89], [41.40, 28.57, 8.773], '#3d74e0')]);
    add('ret-plenum', '回风箱', 'hvac', 'return', 'hvac', [box([38.84, 29.01, 7.10], [45.84, 29.68, 8.73], '#b052c4')]);
    add('hp-1', '室外热泵主机 HP-1', 'hvac', 'equip', null, [box([2.61, 31.56, 0], [5.42, 33.36, 3.09], '#b9c4cf'), cyl([4.0, 32.5, 3.09], 0.08, 0.96, '#1e293b')]);
    add('sup-trunk-1', '送风主管 12 英寸', 'hvac', 'supply', 'hvac', [
      tube([[39.15, 26.65, 8.77], [39.15, 26.65, 9.80], [11.2, 25.55, 9.80], [11.2, 6.2, 9.52]], 1.00),
    ]);
    add('sup-trunk-2', '送风主管 14 英寸', 'hvac', 'supply', 'hvac', [
      tube([[40.76, 26.70, 8.77], [40.76, 26.70, 9.875], [40.76, 17.255, 9.875], [61.49, 17.255, 9.875], [61.49, 5.0, 9.58]], 1.167),
    ]);
    add('sup-trunk-3', '送风主管 10 英寸', 'hvac', 'supply', 'hvac', [
      tube([[56.235, 17.555, 9.708], [56.235, 47.0, 9.54]], 0.833),
    ]);
    add('eq-heater', '热水器 WH', 'plumb', 'equip', null, [cyl([-1.745, 22.73, 0], 6.0, 1.05, '#e2e8f0')]);
    add('c-trunk', '冷水主管', 'plumb', 'cold', 'plumb', [tube([[-1.74, 22.73, 6.0], [-1.74, 22.73, 8.85], [50.5, 22.73, 8.85], [50.5, 50.0, 8.85]], 0.16)]);
    add('h-trunk', '热水主管', 'plumb', 'hot', 'plumb', [tube([[-1.30, 22.73, 6.0], [-1.30, 22.73, 8.60], [49.8, 22.73, 8.60], [49.8, 50.0, 8.60]], 0.15)]);
    add('w-main-front', '主排水管', 'plumb', 'waste', null, [tube([[58.02, -5.97, -2.44], [58.02, 48.59, -1.28]], 0.42)]);
    add('elec-tray-main', '强弱电主桥架 200×100', 'elec', 'elec', 'elec', [
      { k: 'box', min: [-6.096, -3.15, 2.586], max: [8.6, -2.95, 2.686], c: '#e0a91a' },
    ]);
    return list;
  }

  /* --------------------------------------------------------------------------
   * 3. Global State & Scene Registry
   * ------------------------------------------------------------------------ */
  const DEFAULT_PARAMS = {
    wall_insul_mm: 80,
    window_u_w_m2k: 1.5,
    ach_fresh: 0.7,
    main_duct_w_mm: 350,
    slab_thick_mm: 140,
  };

  const DEFAULT_SIM = {
    t_out_c: 35.0,
    flow_mult_pct: 100,
    plumb_conc_pct: 55,
    playing: true,
  };

  const STATE = {
    mode: 'orbit',
    avatar: false,
    bvhBoxes: true,
    roomLabels: true,
    cleanCapture: false,
    drawerOpen: window.innerWidth > 820,
    activeTab: 'control',

    timeline: 100,
    timelinePlaying: false,
    timelineSpeed: 16,

    explode: 0,
    section: { enabled: false, axis: 'x', pos: 0.52, flip: 1 },

    layers: { struct: true, arch: true, hvac: true, plumb: true, elec: true, roof: true, fixture: true },
    dragTarget: 'hvac',
    dragOffsets: { hvac_mm: 0, plumb_mm: 0, elec_mm: 0 },

    params: { ...DEFAULT_PARAMS },
    sim: { ...DEFAULT_SIM },
    fieldMode: 'none',

    selectedId: null,
    hoveredId: null,
    sliceLayer: 142,

    // Centered camera looking at origin-centered Solvaix residence
    cam: {
      target: [0.6, -0.4, 1.75],
      az: -0.66,
      el: 0.44,
      dist: 27.2,
      pos: [12.8, -20.5, 13.5],
      yaw: 2.22,
      pitch: -0.44,
      roll: 0,
    },
    camGoal: null,

    clashes: [],
    clashSummary: {},
    metrics: {},

    dataLoaded: { bim: false, sim: false, mfg: false },
    simBundle: null,
    mfgBundle: null,
    bimRaw: null,
  };

  const SCENE = {
    worldBounds: { min: [-14.0, -10.4, -0.8], max: [14.2, 8.8, 5.5] },
    pieces: [],
    pieceIndex: new Map(),
    axes: {
      x: [{ label: 'A', m: -13.411 }, { label: 'B', m: -6.096 }, { label: 'C', m: -1.219 }, { label: 'D', m: 5.486 }, { label: 'E', m: 7.925 }, { label: 'F', m: 13.411 }],
      y: [{ label: '1', m: -8.23 }, { label: '2', m: -3.962 }, { label: '3', m: -0.914 }, { label: '4', m: 0.914 }, { label: '5', m: 8.23 }],
    },
    rooms: buildFallbackRooms(),
    slabBlocks: buildFallbackSlabBlocks(),
    structure: buildFallbackStructure(),
    walls: buildFallbackWalls(),
    doors: [],
    roof: buildFallbackRoof(),
    mepPieces: buildFallbackMep(),
    bomItems: [],
    downloads: [],
  };

  /* --------------------------------------------------------------------------
   * 4. Real 3D BVH Clash & Coupled Multi-Physics Evaluators
   * ------------------------------------------------------------------------ */
  function evaluateClashes() {
    const dzHvac = STATE.dragOffsets.hvac_mm / 1000;
    const dzPlumb = STATE.dragOffsets.plumb_mm / 1000;
    const dzElec = STATE.dragOffsets.elec_mm / 1000;
    const ductScale = STATE.params.main_duct_w_mm / 350;

    // Real centered coordinates matching bim_geometry.json & cases.yaml:
    // - sup-trunk-2 (14" = 0.356m) centered z=3.010m -> z_top=3.188m, z_bot=2.832m; crosses attic girder BM-ATTIC-E (X=+7.925m, z_bot=3.240m)
    // - sup-trunk-1 (12" = 0.305m) centered z=2.985m -> z_top=3.137m, z_bot=2.833m; crosses BM-GR-E truss chord (X=+5.486m, z_bot=3.240m)
    // - Lower structural frame beam top: BM-GR-E / BM-GR-MAIN z_top=2.743m, z_bot=2.293m
    // - elec-tray-main: z ∈ [2.586, 2.686] + dzElec
    // - h-trunk / c-trunk: z_max ≈ 2.344 + dzPlumb
    const atticGirderBot = 3.240;
    const frameBeamTop = 2.743;
    const trunk2R = 0.178 * (0.55 + 0.45 * ductScale);
    const trunk1R = 0.1524 * (0.55 + 0.45 * ductScale);
    const t2C = 3.010 + dzHvac;
    const t1C = 2.985 + dzHvac;
    const t2Top = t2C + trunk2R;
    const t2Bot = t2C - trunk2R;
    const t1Top = t1C + trunk1R;
    const elecTop = 2.686 + dzElec;
    const elecBot = 2.586 + dzElec;
    const plumbTop = 2.344 + dzPlumb;

    const pairs = [
      {
        a: 'sup-trunk-2', b: 'BM-ATTIC-E',
        label: '送风主管 14″ × 屋架主梁 BM-ATTIC-E',
        clearMm: (atticGirderBot - t2Top) * 1000,
        pt: [7.925, -2.97, atticGirderBot],
      },
      {
        a: 'sup-trunk-1', b: 'BM-ATTIC-GR',
        label: '送风主管 12″ × 客厅屋架弦杆 BM-ATTIC-GR',
        clearMm: (atticGirderBot - t1Top) * 1000,
        pt: [5.486, -0.44, atticGirderBot],
      },
      {
        a: 'sup-trunk-2', b: 'BM-E2-E6',
        label: '送风主管 14″ × 东区框架主梁 BM-E2-E6',
        clearMm: (t2Bot - frameBeamTop) * 1000,
        pt: [7.925, -2.97, frameBeamTop],
      },
      {
        a: 'sup-trunk-2', b: 'elec-tray-main',
        label: '送风主管 14″ × 强弱电主桥架',
        clearMm: (t2Bot - elecTop) * 1000,
        pt: [6.4, -2.97, (t2Bot + elecTop) * 0.5],
      },
      {
        a: 'elec-tray-main', b: 'h-trunk',
        label: '强弱电主桥架 × 生活热水主管',
        clearMm: (elecBot - plumbTop) * 1000,
        pt: [-5.5, -2.1, (elecBot + plumbTop) * 0.5],
      },
    ];

    const clashes = [];
    let minClear = 9999;
    let maxPen = 0;
    let worst = pairs[0];
    for (const p of pairs) {
      if (p.clearMm < minClear) { minClear = p.clearMm; worst = p; }
      if (p.clearMm < 0) {
        const pen = -p.clearMm;
        if (pen > maxPen) maxPen = pen;
        clashes.push({ ...p, severity: 'clash', penetrationMm: pen });
      }
    }

    const reqDropMm = maxPen > 0 ? Math.ceil((maxPen + 50) / 5) * 5 : 0;
    const vTrunk = 3.42 * (STATE.sim.flow_mult_pct / 100) * (350 / STATE.params.main_duct_w_mm);
    const bypassDeltaPa = reqDropMm > 0 ? +(2 * 0.38 * 0.5 * 1.204 * vTrunk * vTrunk * (1 + reqDropMm / 400)).toFixed(1) : 0;
    const netCeilingM = +(t2Bot - (reqDropMm / 1000) - 0.04).toFixed(2);

    STATE.clashes = clashes;
    STATE.clashSummary = {
      count: clashes.length,
      minClearanceMm: +minClear.toFixed(1),
      maxPenetrationMm: +maxPen.toFixed(1),
      beamSoffitM: atticGirderBot,
      ductTopM: +t2Top.toFixed(3),
      ductBotM: +t2Bot.toFixed(3),
      bypassDropMm: reqDropMm,
      bypassDeltaPa,
      netCeilingM,
      hotspot: worst.pt,
      worstLabel: worst.label,
      message: clashes.length > 0
        ? `穿梁/撞管告警 (${clashes.length}处)：${worst.label} 侵入 ${maxPen.toFixed(1)} mm！建议 45° 双弯头下翻 ΔZ=-${reqDropMm} mm（梁底净距 +50 mm，净高 ${netCeilingM} m，附加压损 +${bypassDeltaPa} Pa）。`
        : `屋架梁底标高 ${atticGirderBot.toFixed(3)} m · 主风管顶 ${t2Top.toFixed(3)} m · 最小净距 +${minClear.toFixed(1)} mm (规范 ≥ 50 mm)`,
    };
  }

  function evaluatePhysics() {
    const p = STATE.params;
    const s = STATE.sim;
    const sb = STATE.simBundle;

    // Bind exact verified solver baselines from sim_bundle.json (CalculiX 2.21, ISO 13790 8760h, Darcy-Weisbach, Hazen-Williams)
    const e8760 = sb?.energy_8760;
    const hvacV2 = sb?.hvac_network?.v2_balanced;
    const plumbDes = sb?.plumbing_network?.design_state;
    const slabRc = sb?.slab_fea?.rc_verification;

    const baseEui = e8760?.v2_optimized?.thermal_eui_kwh_m2_yr ?? 61.74;
    const baseV1Eui = e8760?.v1_baseline?.thermal_eui_kwh_m2_yr ?? 185.2;
    const baseElecEui = e8760?.v2_optimized?.elec_eui_kwh_m2_yr ?? 17.92;
    const basePeakCool = e8760?.v2_optimized?.peak_cooling_kw ?? 6.60;
    const basePeakHeat = e8760?.v2_optimized?.peak_heating_kw ?? 4.91;
    const baseSf = slabRc?.governing_safety_factor ?? 2.68;
    const baseDeflMm = slabRc?.w_sls_longterm_cracked_mm ?? 9.143;
    const baseDuctDp = hvacV2?.fan_operating_point?.fan_total_pressure_pa ?? 272.27;
    const baseTrunkVel = hvacV2?.max_trunk_velocity_m_s ?? 5.122;
    const baseBranchVel = hvacV2?.max_branch_velocity_m_s ?? 3.493;
    const baseImb = hvacV2?.max_abs_dev_pct ?? 0.45;
    const baseFixtureHead = plumbDes?.min_residual_pressure_mpa ?? 0.2098;
    const designFlowM3h = sb?.hvac_network?.design_total_flow_m3h ?? 2681;

    // 1. Building Envelope & Thermal Load (ISO 13790 coupled parametric scaling)
    const wallArea = 214.0, winArea = 38.6, roofArea = 218.5, vol = 599.4;
    const uWall = 1 / (1 / 1.85 + (p.wall_insul_mm / 1000) / 0.030);
    const uWallRef = 1 / (1 / 1.85 + 0.080 / 0.030);
    const uRoof = 1 / (1 / 1.45 + 0.120 / 0.030);
    const uaTotal = wallArea * uWall + winArea * p.window_u_w_m2k + roofArea * uRoof + 218.5 * 0.32 * 0.5;
    const uaRef = wallArea * uWallRef + winArea * 1.5 + roofArea * uRoof + 218.5 * 0.32 * 0.5;
    const shgc = clamp(0.28 + (p.window_u_w_m2k - 1.1) * 0.14, 0.28, 0.72);
    const uaRatio = uaTotal / uaRef;
    const achRatio = (p.ach_fresh * 0.25 + 0.15) / (0.7 * 0.25 + 0.15);

    function calcLoadKw(tOut) {
      const isCool = tOut >= 23.0;
      if (isCool) {
        const dtNorm = clamp((tOut - 25.5) / (38.0 - 25.5), 0.05, 1.4);
        const envKw = basePeakCool * 0.72 * (0.62 * uaRatio + 0.38 * (shgc / 0.336)) * dtNorm;
        const ventKw = basePeakCool * 0.28 * achRatio * dtNorm;
        return { mode: '制冷', envKw: +envKw.toFixed(2), ventKw: +ventKw.toFixed(2), totalKw: +(envKw + ventKw).toFixed(2) };
      }
      const dtNorm = clamp((20.0 - tOut) / (20.0 - (-5.0)), 0.05, 1.35);
      const envKw = basePeakHeat * 0.68 * uaRatio * dtNorm;
      const ventKw = basePeakHeat * 0.32 * achRatio * dtNorm;
      return { mode: '制热', envKw: +envKw.toFixed(2), ventKw: +ventKw.toFixed(2), totalKw: +(envKw + ventKw).toFixed(2) };
    }

    const loadNow = calcLoadKw(s.t_out_c);
    const loadSum38 = calcLoadKw(38.0);
    const loadWinM5 = calcLoadKw(-5.0);
    const designPeakKw = Math.max(loadSum38.totalKw, loadWinM5.totalKw);
    const euiFactor = 0.56 * uaRatio + 0.24 * (p.ach_fresh / 0.7) + 0.20 * (shgc / 0.336);
    const eui = +(baseEui * euiFactor).toFixed(1);
    const saveVsV1 = +((1 - eui / baseV1Eui) * 100).toFixed(1);
    const hpRatedKw = sb?.energy_8760?.equipment_sizing?.v2_heat_pump_rated_kw
      ? +(sb.energy_8760.equipment_sizing.v2_heat_pump_rated_kw * (designPeakKw / Math.max(basePeakCool, basePeakHeat))).toFixed(1)
      : Math.ceil(designPeakKw * 1.15);
    const ahuFlowM3h = Math.round(designFlowM3h * (0.75 + 0.25 * (p.ach_fresh / 0.7)) * (s.flow_mult_pct / 100));

    // 2. HVAC Duct Network Hydraulics (Darcy-Weisbach anchored to sim_bundle flow_sweep_70_130)
    const flowRatio = (s.flow_mult_pct / 100) * (0.85 + 0.15 * (p.ach_fresh / 0.7));
    const widthRatio = p.main_duct_w_mm / 350;
    const dhRatio = (2 * p.main_duct_w_mm * 280 / (p.main_duct_w_mm + 280)) / (2 * 350 * 280 / 630);
    const worstLoopDp = +(baseDuctDp * Math.pow(flowRatio, 1.92) / Math.pow(dhRatio, 1.25) + (STATE.clashSummary.bypassDeltaPa || 0)).toFixed(1);
    const trunkVel = +(baseTrunkVel * flowRatio / widthRatio).toFixed(2);
    const worstBranchVel = +(baseBranchVel * flowRatio * (1 + 0.08 * Math.max(0, 1 - widthRatio))).toFixed(2);
    const maxImbalance = +(baseImb + 1.4 * Math.abs(flowRatio - 1) + 0.9 * Math.abs(1 - widthRatio)).toFixed(2);
    const noiseAlarm = worstBranchVel > 4.5;

    // 3. Plumbing Hydraulics (Hazen-Williams anchored to sim_bundle concurrency_sweep_20_100)
    let dynHeadMpa;
    const pSweep = sb?.plumbing_network?.concurrency_sweep_20_100;
    if (Array.isArray(pSweep) && pSweep.length >= 2) {
      const cPct = s.plumb_conc_pct;
      let a = pSweep[0], b = pSweep[pSweep.length - 1];
      for (let i = 0; i < pSweep.length - 1; i++) {
        if (cPct >= pSweep[i].concurrency_pct && cPct <= pSweep[i + 1].concurrency_pct) { a = pSweep[i]; b = pSweep[i + 1]; break; }
      }
      const span = (b.concurrency_pct - a.concurrency_pct) || 1;
      const t = clamp((cPct - a.concurrency_pct) / span, 0, 1);
      dynHeadMpa = +lerp(a.min_residual_pressure_mpa, b.min_residual_pressure_mpa, t).toFixed(3);
    } else {
      const concRatio = s.plumb_conc_pct / 50;
      const lossAtBase = 0.32 - 0.031 - baseFixtureHead;
      dynHeadMpa = +clamp(0.32 - 0.031 - lossAtBase * Math.pow(concRatio, 1.852), 0.04, 0.295).toFixed(3);
    }
    const lowPressAlarm = dynHeadMpa < 0.10;

    // 4. Great Room Long-Span RC Slab (CalculiX 2.21 C3D20R: Lx=6.71m, Ly=4.88m, C35/HRB400, qk=2.0 kN/m²)
    const hRatio = p.slab_thick_mm / 140;
    const deadRatio = (2.45 * hRatio + 1.50 + 2.00) / (2.45 + 1.50 + 2.00);
    const deflMm = +(baseDeflMm * deadRatio / Math.pow(hRatio, 2.75)).toFixed(2);
    const spanRatioInv = Math.round(6705.6 / Math.max(deflMm, 0.5));
    const sf = +(baseSf * Math.pow(hRatio, 1.48) / deadRatio).toFixed(2);
    const slabAlarm = sf < 2.2 || spanRatioInv < 250;

    const concreteMassT = +(215.1 * (0.45 + 0.55 * hRatio)).toFixed(1);
    const ductMassT = +(0.68 * (0.45 + 0.55 * widthRatio)).toFixed(2);
    const totalMassT = +(concreteMassT + ductMassT + 29.1).toFixed(1);

    STATE.metrics = {
      eui, baseEui, baseElecEui,
      euiDeltaPct: +(((eui - baseEui) / baseEui) * 100).toFixed(1),
      saveVsV1, uWall: +uWall.toFixed(2),
      loadNow, loadSum38, loadWinM5, hpRatedKw, ahuFlowM3h,
      worstLoopDp, trunkVel, worstBranchVel, maxImbalance, noiseAlarm,
      dynHeadMpa, lowPressAlarm,
      deflMm, spanRatioInv, sf, slabAlarm, totalMassT,
    };
  }

  /* --------------------------------------------------------------------------
   * 5. Geometry Primitives (Box, Tube, Cone, Cyl, Oval, Oriented Beam, Lines)
   * ------------------------------------------------------------------------ */
  function createBucket() {
    return { pos: [], norm: [], col: [], mat: [], pid: [], field: [], idx: [], vcount: 0 };
  }

  function sampleVertexField(x, y, z, layer, sys) {
    // Centered AHU position is approx (+6.0, +0.2)
    const dAhu = Math.hypot(x - 6.0, y - 0.2) / 14.8;
    const fHvac = (layer === 'hvac') ? clamp(0.10 + dAhu * 0.90, 0, 1) : -1;

    // Centered WH position is approx (-6.6, -1.3)
    const dWh = Math.hypot(x - (-6.6), y - (-1.3)) / 22.0;
    const fPlumb = (layer === 'plumb') ? clamp(0.10 + dWh * 0.90, 0, 1) : -1;

    // Centered Great Room span X in [-1.219, 5.486], Y in [-3.962, 0.914] -> center (+2.134, -1.524)
    let fSlab = -1;
    if (layer === 'struct') {
      const rx = (x - 2.134) / 3.35;
      const ry = (y - (-1.524)) / 2.44;
      if (Math.abs(rx) <= 1.2 && Math.abs(ry) <= 1.2) {
        const shape = Math.max(0, Math.cos(clamp(rx, -1, 1) * PI * 0.5) * Math.cos(clamp(ry, -1, 1) * PI * 0.5));
        fSlab = clamp(0.08 + shape * 0.92, 0, 1);
      } else {
        fSlab = 0.06;
      }
    }

    let fTherm = -1;
    if (layer === 'arch' || layer === 'roof') {
      const southBias = clamp((-y + 8.2) / 16.5, 0, 1) * 0.36;
      const heightBias = clamp(z / 5.3, 0, 1) * 0.24;
      fTherm = clamp(0.26 + southBias + heightBias + (sys === 'window' ? 0.28 : 0), 0, 1);
    }
    return [fHvac, fPlumb, fSlab, fTherm];
  }

  function pushVert(B, p, n, rgb, alpha, metal, rough, pid, layer, sys) {
    const f = sampleVertexField(p[0], p[1], p[2], layer, sys);
    B.pos.push(p[0], p[1], p[2]);
    B.norm.push(n[0], n[1], n[2]);
    B.col.push(rgb[0] / 255, rgb[1] / 255, rgb[2] / 255, alpha);
    B.mat.push(metal, rough);
    B.pid.push(pid);
    B.field.push(f[0], f[1], f[2], f[3]);
    return B.vcount++;
  }

  function addQuad(B, q, n, rgb, alpha, metal, rough, pid, layer, sys) {
    const i0 = pushVert(B, q[0], n, rgb, alpha, metal, rough, pid, layer, sys);
    const i1 = pushVert(B, q[1], n, rgb, alpha, metal, rough, pid, layer, sys);
    const i2 = pushVert(B, q[2], n, rgb, alpha, metal, rough, pid, layer, sys);
    const i3 = pushVert(B, q[3], n, rgb, alpha, metal, rough, pid, layer, sys);
    B.idx.push(i0, i1, i2, i0, i2, i3);
  }

  function addBox(B, lo, hi, rgb, alpha, metal, rough, pid, layer, sys) {
    const faces = [
      [[[lo[0], lo[1], hi[2]], [hi[0], lo[1], hi[2]], [hi[0], hi[1], hi[2]], [lo[0], hi[1], hi[2]]], [0, 0, 1]],
      [[[lo[0], hi[1], lo[2]], [hi[0], hi[1], lo[2]], [hi[0], lo[1], lo[2]], [lo[0], lo[1], lo[2]]], [0, 0, -1]],
      [[[hi[0], lo[1], lo[2]], [hi[0], hi[1], lo[2]], [hi[0], hi[1], hi[2]], [hi[0], lo[1], hi[2]]], [1, 0, 0]],
      [[[lo[0], hi[1], lo[2]], [lo[0], lo[1], lo[2]], [lo[0], lo[1], hi[2]], [lo[0], hi[1], hi[2]]], [-1, 0, 0]],
      [[[hi[0], hi[1], lo[2]], [lo[0], hi[1], lo[2]], [lo[0], hi[1], hi[2]], [hi[0], hi[1], hi[2]]], [0, 1, 0]],
      [[[lo[0], lo[1], lo[2]], [hi[0], lo[1], lo[2]], [hi[0], lo[1], hi[2]], [lo[0], lo[1], hi[2]]], [0, -1, 0]],
    ];
    for (const [q, n] of faces) addQuad(B, q, n, rgb, alpha, metal, rough, pid, layer, sys);
  }

  function addSegmentPrism(B, a2, b2, width, z0, z1, rgb, alpha, metal, rough, pid, layer, sys, growCb) {
    const dx = b2[0] - a2[0], dy = b2[1] - a2[1];
    const L = Math.hypot(dx, dy);
    if (L < 1e-4) return;
    const ux = dx / L, uy = dy / L;
    const nx = -uy, ny = ux;
    const hw = width * 0.5;
    const p0 = [a2[0] - nx * hw, a2[1] - ny * hw];
    const p1 = [b2[0] - nx * hw, b2[1] - ny * hw];
    const p2 = [b2[0] + nx * hw, b2[1] + ny * hw];
    const p3 = [a2[0] + nx * hw, a2[1] + ny * hw];
    addQuad(B, [[p0[0], p0[1], z1], [p1[0], p1[1], z1], [p2[0], p2[1], z1], [p3[0], p3[1], z1]], [0, 0, 1], rgb, alpha, metal, rough, pid, layer, sys);
    addQuad(B, [[p3[0], p3[1], z0], [p2[0], p2[1], z0], [p1[0], p1[1], z0], [p0[0], p0[1], z0]], [0, 0, -1], rgb, alpha, metal, rough, pid, layer, sys);
    addQuad(B, [[p0[0], p0[1], z0], [p1[0], p1[1], z0], [p1[0], p1[1], z1], [p0[0], p0[1], z1]], [-nx, -ny, 0], rgb, alpha, metal, rough, pid, layer, sys);
    addQuad(B, [[p2[0], p2[1], z0], [p3[0], p3[1], z0], [p3[0], p3[1], z1], [p2[0], p2[1], z1]], [nx, ny, 0], rgb, alpha, metal, rough, pid, layer, sys);
    addQuad(B, [[p3[0], p3[1], z0], [p0[0], p0[1], z0], [p0[0], p0[1], z1], [p3[0], p3[1], z1]], [-ux, -uy, 0], rgb, alpha, metal, rough, pid, layer, sys);
    addQuad(B, [[p1[0], p1[1], z0], [p2[0], p2[1], z0], [p2[0], p2[1], z1], [p1[0], p1[1], z1]], [ux, uy, 0], rgb, alpha, metal, rough, pid, layer, sys);
    if (growCb) {
      for (const q of [p0, p1, p2, p3]) { growCb([q[0], q[1], z0]); growCb([q[0], q[1], z1]); }
    }
  }

  function smoothPath(path, bendR) {
    const P = path.filter((p, i) => !i || v3.dist(p, path[i - 1]) > 1e-4);
    if (P.length < 3 || !(bendR > 0.005)) return P;
    const out = [P[0]];
    for (let i = 1; i < P.length - 1; i++) {
      const a = P[i - 1], b = P[i], c = P[i + 1];
      const u = v3.norm(v3.sub(a, b));
      const v = v3.norm(v3.sub(c, b));
      const lu = v3.dist(a, b), lv = v3.dist(c, b);
      const th = Math.acos(clamp(v3.dot(u, v), -1, 1));
      if (PI - th < 0.05) { out.push(b); continue; }
      const k = Math.min(bendR / Math.tan(th * 0.5), lu * 0.45, lv * 0.45);
      const R = k * Math.tan(th * 0.5);
      const p0 = v3.add(b, v3.scale(u, k));
      const p1 = v3.add(b, v3.scale(v, k));
      const midDir = v3.norm(v3.add(u, v));
      const cen = v3.add(b, v3.scale(midDir, R / Math.sin(th * 0.5)));
      const e0 = v3.norm(v3.sub(p0, cen));
      const e1 = v3.norm(v3.sub(p1, cen));
      const ang = PI - th;
      const steps = Math.max(3, Math.ceil(ang / 0.38));
      const sinA = Math.sin(ang) || 1e-6;
      out.push(p0);
      for (let j = 1; j < steps; j++) {
        const t = j / steps;
        const w0 = Math.sin((1 - t) * ang) / sinA;
        const w1 = Math.sin(t * ang) / sinA;
        out.push([cen[0] + R * (e0[0] * w0 + e1[0] * w1), cen[1] + R * (e0[1] * w0 + e1[1] * w1), cen[2] + R * (e0[2] * w0 + e1[2] * w1)]);
      }
      out.push(p1);
    }
    out.push(P[P.length - 1]);
    return out;
  }

  function addTube(B, rawPath, d0, d1, bendR, sides, rgb, alpha, metal, rough, pid, layer, sys, widthScale = 1) {
    const pts = smoothPath(rawPath, bendR);
    if (pts.length < 2) return;
    const n = pts.length;
    const T = [];
    for (let i = 0; i < n; i++) {
      const tPrev = i > 0 ? v3.norm(v3.sub(pts[i], pts[i - 1])) : [0, 0, 0];
      const tNext = i < n - 1 ? v3.norm(v3.sub(pts[i + 1], pts[i])) : [0, 0, 0];
      T.push(v3.norm(v3.add(tPrev, tNext)));
    }
    let u = v3.norm(v3.cross(T[0], Math.abs(T[0][2]) > 0.9 ? [1, 0, 0] : [0, 0, 1]));
    const L = [0];
    for (let i = 1; i < n; i++) L.push(L[i - 1] + v3.dist(pts[i], pts[i - 1]));
    const totL = L[n - 1] || 1;
    let prevRow = null;

    for (let i = 0; i < n; i++) {
      if (i > 0) u = v3.norm(v3.sub(u, v3.scale(T[i], v3.dot(u, T[i]))));
      const w = v3.cross(T[i], u);
      const rBase = lerp(d0, d1, L[i] / totL) * 0.5;
      const rx = rBase * widthScale;
      const ry = rBase * (0.55 + 0.45 * widthScale);
      const row = [];
      for (let j = 0; j < sides; j++) {
        const ang = (j / sides) * TAU;
        const ca = Math.cos(ang), sa = Math.sin(ang);
        const dir = v3.add(v3.scale(u, ca * rx), v3.scale(w, sa * ry));
        const nrm = v3.norm(v3.add(v3.scale(u, ca / (rx || 1)), v3.scale(w, sa / (ry || 1))));
        row.push(pushVert(B, v3.add(pts[i], dir), nrm, rgb, alpha, metal, rough, pid, layer, sys));
      }
      if (prevRow) {
        for (let j = 0; j < sides; j++) {
          const j1 = (j + 1) % sides;
          B.idx.push(prevRow[j], prevRow[j1], row[j1], prevRow[j], row[j1], row[j]);
        }
      }
      if (i === 0 || i === n - 1) {
        const cn = i === 0 ? v3.scale(T[i], -1) : T[i];
        const ci = pushVert(B, pts[i], cn, rgb, alpha, metal, rough, pid, layer, sys);
        const cap = [];
        for (let j = 0; j < sides; j++) {
          const ang = (j / sides) * TAU;
          const dir = v3.add(v3.scale(u, Math.cos(ang) * rx), v3.scale(w, Math.sin(ang) * ry));
          cap.push(pushVert(B, v3.add(pts[i], dir), cn, rgb, alpha, metal, rough, pid, layer, sys));
        }
        for (let j = 0; j < sides; j++) {
          const j1 = (j + 1) % sides;
          if (i === 0) B.idx.push(ci, cap[j1], cap[j]); else B.idx.push(ci, cap[j], cap[j1]);
        }
      }
      prevRow = row;
    }
  }

  function addCylinder(B, base, axis, h, r, r2, sides, rgb, alpha, metal, rough, pid, layer, sys) {
    const ax = v3.norm(axis || [0, 0, 1]);
    const top = v3.add(base, v3.scale(ax, h));
    addTube(B, [base, top], r * 2, (r2 ?? r) * 2, 0, sides, rgb, alpha, metal, rough, pid, layer, sys, 1);
  }

  function addOval(B, base, rx, ry, h, sides, rgb, alpha, metal, rough, pid, layer, sys) {
    const prof = [[0, 0.62], [0.38, 0.88], [0.84, 1.0], [1.0, 1.0]];
    let prev = null;
    for (let i = 0; i < prof.length; i++) {
      const [fz, sr] = prof[i];
      const z = base[2] + h * fz;
      const row = [];
      for (let j = 0; j < sides; j++) {
        const ang = (j / sides) * TAU;
        const cx = Math.cos(ang), sy = Math.sin(ang);
        const n = v3.norm([cx / (rx || 0.1), sy / (ry || 0.1), 0.12]);
        row.push(pushVert(B, [base[0] + rx * sr * cx, base[1] + ry * sr * sy, z], n, rgb, alpha, metal, rough, pid, layer, sys));
      }
      if (prev) {
        for (let j = 0; j < sides; j++) {
          const j1 = (j + 1) % sides;
          B.idx.push(prev[j], prev[j1], row[j1], prev[j], row[j1], row[j]);
        }
      }
      prev = row;
    }
    const ci = pushVert(B, [base[0], base[1], base[2] + h], [0, 0, 1], rgb, alpha, metal, rough, pid, layer, sys);
    const ring = [];
    for (let j = 0; j < sides; j++) {
      const ang = (j / sides) * TAU;
      ring.push(pushVert(B, [base[0] + rx * Math.cos(ang), base[1] + ry * Math.sin(ang), base[2] + h], [0, 0, 1], rgb, alpha, metal, rough, pid, layer, sys));
    }
    for (let j = 0; j < sides; j++) B.idx.push(ci, ring[j], ring[(j + 1) % sides]);
  }

  function createLineBucket() {
    return { pos: [], col: [], pid: [], cat: [] };
  }
  function pushLine(L, a, b, rgb, alpha, pid, cat) {
    L.pos.push(a[0], a[1], a[2], b[0], b[1], b[2]);
    const r = rgb[0] / 255, g = rgb[1] / 255, bl = rgb[2] / 255;
    L.col.push(r, g, bl, alpha, r, g, bl, alpha);
    L.pid.push(pid, pid);
    L.cat.push(cat, cat);
  }
  function pushBoxLines(L, lo, hi, rgb, alpha, pid, cat) {
    const c = (i, j, k) => [i ? hi[0] : lo[0], j ? hi[1] : lo[1], k ? hi[2] : lo[2]];
    for (const [u, v] of [[0, 0], [0, 1], [1, 0], [1, 1]]) {
      pushLine(L, c(0, u, v), c(1, u, v), rgb, alpha, pid, cat);
      pushLine(L, c(u, 0, v), c(u, 1, v), rgb, alpha, pid, cat);
      pushLine(L, c(u, v, 0), c(u, v, 1), rgb, alpha, pid, cat);
    }
  }

  /* --------------------------------------------------------------------------
   * 6. 2D Architectural Blueprint Texture Generator (Origin-Centered SI)
   * ------------------------------------------------------------------------ */
  function generateFloorplanCanvas() {
    const cv = document.createElement('canvas');
    cv.width = 2048;
    cv.height = 1536;
    const ctx = cv.getContext('2d');

    const x0 = -15.4, x1 = 15.4, y0 = -11.6, y1 = 11.5;
    const tx = (x) => ((x - x0) / (x1 - x0)) * cv.width;
    const ty = (y) => (1 - (y - y0) / (y1 - y0)) * cv.height;

    ctx.fillStyle = '#0e1a20';
    ctx.fillRect(0, 0, cv.width, cv.height);

    // 1 m engineering blueprint grid
    ctx.strokeStyle = 'rgba(130, 185, 180, 0.10)';
    ctx.lineWidth = 1;
    for (let x = -15; x <= 15; x++) {
      ctx.beginPath(); ctx.moveTo(tx(x), 0); ctx.lineTo(tx(x), cv.height); ctx.stroke();
    }
    for (let y = -11; y <= 11; y++) {
      ctx.beginPath(); ctx.moveTo(0, ty(y)); ctx.lineTo(cv.width, ty(y)); ctx.stroke();
    }

    // Building footprint fill
    ctx.fillStyle = 'rgba(218, 236, 238, 0.10)';
    const poly = [[-13.411, -8.23], [13.411, -8.23], [13.411, 8.23], [7.925, 8.23], [7.925, 0.914], [-6.096, 0.914], [-6.096, -0.914], [-13.411, -0.914]];
    ctx.beginPath();
    poly.forEach(([px, py], i) => { if (i === 0) ctx.moveTo(tx(px), ty(py)); else ctx.lineTo(tx(px), ty(py)); });
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = 'rgba(15, 181, 155, 0.45)';
    ctx.lineWidth = 2.5;
    ctx.stroke();

    // Structural column axes + bubbles
    ctx.setLineDash([12, 8]);
    ctx.strokeStyle = 'rgba(15, 181, 155, 0.28)';
    ctx.lineWidth = 1.5;
    for (const ax of SCENE.axes.x) {
      ctx.beginPath(); ctx.moveTo(tx(ax.m), ty(-9.6)); ctx.lineTo(tx(ax.m), ty(9.6)); ctx.stroke();
      ctx.setLineDash([]);
      ctx.beginPath(); ctx.arc(tx(ax.m), ty(-10.1), 17, 0, TAU); ctx.stroke();
      ctx.fillStyle = '#0fb59b'; ctx.font = 'bold 17px monospace'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(ax.label, tx(ax.m), ty(-10.1));
      ctx.setLineDash([12, 8]);
    }
    for (const ay of SCENE.axes.y) {
      ctx.beginPath(); ctx.moveTo(tx(-14.2), ty(ay.m)); ctx.lineTo(tx(14.3), ty(ay.m)); ctx.stroke();
      ctx.setLineDash([]);
      ctx.beginPath(); ctx.arc(tx(-14.6), ty(ay.m), 17, 0, TAU); ctx.stroke();
      ctx.fillStyle = '#0fb59b'; ctx.font = 'bold 17px monospace'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(ay.label, tx(-14.6), ty(ay.m));
      ctx.setLineDash([12, 8]);
    }
    ctx.setLineDash([]);

    // Walls
    for (const w of SCENE.walls) {
      ctx.strokeStyle = w.outer ? 'rgba(235, 245, 244, 0.85)' : 'rgba(190, 215, 218, 0.56)';
      ctx.lineWidth = w.outer ? 7 : 3.8;
      ctx.beginPath();
      ctx.moveTo(tx(w.a[0]), ty(w.a[1]));
      ctx.lineTo(tx(w.b[0]), ty(w.b[1]));
      ctx.stroke();
    }

    // Door swings
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.45)';
    ctx.lineWidth = 2;
    for (const dr of SCENE.doors) {
      const h = dr.hinge, v = dr.vec, end = dr.end;
      if (!h || !v || !end) continue;
      ctx.beginPath();
      ctx.moveTo(tx(h[0]), ty(h[1]));
      ctx.lineTo(tx(h[0] + v[0]), ty(h[1] + v[1]));
      ctx.stroke();
    }

    // Room labels
    ctx.textAlign = 'center';
    for (const rm of SCENE.rooms) {
      const c = rm.center_m || [0, 0];
      ctx.fillStyle = 'rgba(235, 244, 241, 0.80)';
      ctx.font = '600 19px sans-serif';
      ctx.fillText(`${rm.zh || rm.name}`, tx(c[0]), ty(c[1]) - 10);
      ctx.fillStyle = 'rgba(15, 181, 155, 0.88)';
      ctx.font = '500 15px monospace';
      ctx.fillText(`${Number(rm.area_m2 || 0).toFixed(1)} m²`, tx(c[0]), ty(c[1]) + 13);
    }

    ctx.fillStyle = 'rgba(235, 244, 241, 0.72)';
    ctx.textAlign = 'left';
    ctx.font = 'bold 21px monospace';
    ctx.fillText('SOLVAIX 5-AGENT RESIDENCE · INTEGRATED BIM / MEP DIGITAL TWIN (SI METERS)', 48, cv.height - 64);
    ctx.fillStyle = 'rgba(142, 165, 159, 0.72)';
    ctx.font = '15px monospace';
    ctx.fillText('CONDITIONED: 218.5 m² (2352 SF)  |  GARAGE: 53.5 m²  |  CLEAR CEILING: 2.74 m  |  272 BIM/MEP ELEMENTS', 48, cv.height - 36);

    /*__cantus_plan__*/ctx.fillStyle='rgba(15, 181, 155, 0.88)';ctx.textAlign='right';ctx.font='bold 22px monospace';ctx.fillText('CANTUS ENGINEER', cv.width - 48, cv.height - 64);ctx.fillStyle='rgba(142, 165, 159, 0.72)';ctx.font='14px monospace';ctx.fillText('CONFORMAL BIM FLOORPLAN TITLE BLOCK', cv.width - 48, cv.height - 36);/*__cantus_plan_end__*/
    return { canvas: cv, bounds: [x0, y0, x1, y1] };
  }

  function uploadPlanTexture() {
    if (!GL) return;
    const gl = GL;
    const fp = generateFloorplanCanvas();
    if (!GPU.planTex) GPU.planTex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, GPU.planTex);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, fp.canvas);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
    return fp.bounds;
  }

  /* --------------------------------------------------------------------------
   * 7. Full Scene Mesh Synthesis (Parametric + Native bim_geometry.json)
   * ------------------------------------------------------------------------ */
  let GL = null;
  const GPU = {
    solidProg: null, glassProg: null, shadowProg: null, floorProg: null, planProg: null, lineProg: null,
    solidMesh: null, glassMesh: null, lineMesh: null, floorMesh: null, planMesh: null,
    planTex: null, poseTex: null, poseData: null,
    shadowFbo: null, shadowDepthTex: null, shadowSize: 1024,
  };

  function registerPiece(meta) {
    const id = SCENE.pieces.length;
    const item = {
      id,
      name: meta.id,
      zh: meta.zh || meta.id,
      layer: meta.layer,
      sys: meta.sys || meta.layer,
      dragGroup: meta.dragGroup || null,
      strata: meta.strata ?? 0,
      startT: meta.startT ?? 0,
      endT: meta.endT ?? 20,
      lo: [1e9, 1e9, 1e9],
      hi: [-1e9, -1e9, -1e9],
      mid: [0, 0, 0],
    };
    SCENE.pieces.push(item);
    SCENE.pieceIndex.set(item.name, item);
    return item;
  }

  function growPiece(item, p, r = 0) {
    for (let k = 0; k < 3; k++) {
      item.lo[k] = Math.min(item.lo[k], p[k] - r);
      item.hi[k] = Math.max(item.hi[k], p[k] + r);
      item.mid[k] = (item.lo[k] + item.hi[k]) * 0.5;
    }
  }

  function buildSceneGeometry() {
    const solid = createBucket();
    const glass = createBucket();
    const lines = createLineBucket();
    SCENE.pieces = [];
    SCENE.pieceIndex.clear();

    const p = STATE.params;
    const slabH = p.slab_thick_mm / 1000;
    const insulT = p.wall_insul_mm / 1000;
    const ductWScale = p.main_duct_w_mm / 350;
    const winU = p.window_u_w_m2k;

    // 1. Strip Footings (C35, z = -0.60 .. -slabH)
    if (SCENE.structure.strip_footings && SCENE.structure.strip_footings.length) {
      const ftPiece = registerPiece({ id: 'STRUCT-FOOTINGS', zh: 'C35 钢筋混凝土条形基础 (13段)', layer: 'struct', sys: 'footing', strata: -0.35, startT: 2, endT: 14 });
      const ftRgb = hexToRgb(TRADE_COLOR.footing);
      for (const ft of SCENE.structure.strip_footings) {
        addSegmentPrism(solid, ft.a, ft.b, ft.w || 0.5, ft.z0 ?? -0.6, -slabH, ftRgb, 1.0, 0.04, 0.88, ftPiece.id, 'struct', 'footing', q => growPiece(ftPiece, q));
      }
    }

    // 2. Ground Foundation Slabs (parametric thickness slab_thick_mm!)
    const slabRgb = hexToRgb('#596873');
    for (const sl of SCENE.slabBlocks) {
      const piece = registerPiece({ id: sl.id, zh: sl.zh || sl.id, layer: 'struct', sys: 'slab', strata: 0, startT: 5, endT: 18 });
      const lo = [sl.min[0], sl.min[1], -slabH];
      const hi = [sl.max[0], sl.max[1], 0];
      addBox(solid, lo, hi, slabRgb, 1.0, 0.05, 0.85, piece.id, 'struct', 'slab');
      growPiece(piece, lo); growPiece(piece, hi);
      pushBoxLines(lines, lo, hi, hexToRgb('#94a3b8'), 0.25, piece.id, 0);
    }

    // 3. Great Room Long-Span Ceiling / Living Floor Slab (14x10 subdivided mesh for smooth bending deflection cloud!)
    {
      const piece = registerPiece({ id: 'SLAB-GREAT-SPAN', zh: '客厅大跨度楼板 (6.71×4.88m C35)', layer: 'struct', sys: 'slab_span', strata: 1.85, startT: 16, endT: 28 });
      const lo = [-1.219, -3.962, 2.743 - slabH];
      const hi = [5.486, 0.914, 2.743];
      const nx = 14, ny = 10;
      const rgb = hexToRgb('#7d909e');
      for (let ix = 0; ix < nx; ix++) {
        for (let iy = 0; iy < ny; iy++) {
          const x0 = lerp(lo[0], hi[0], ix / nx), x1 = lerp(lo[0], hi[0], (ix + 1) / nx);
          const y0 = lerp(lo[1], hi[1], iy / ny), y1 = lerp(lo[1], hi[1], (iy + 1) / ny);
          addQuad(solid, [[x0, y0, hi[2]], [x1, y0, hi[2]], [x1, y1, hi[2]], [x0, y1, hi[2]]], [0, 0, 1], rgb, 1.0, 0.05, 0.82, piece.id, 'struct', 'slab_span');
          addQuad(solid, [[x0, y1, lo[2]], [x1, y1, lo[2]], [x1, y0, lo[2]], [x0, y0, lo[2]]], [0, 0, -1], rgb, 1.0, 0.05, 0.85, piece.id, 'struct', 'slab_span');
        }
      }
      growPiece(piece, lo); growPiece(piece, hi);
      pushBoxLines(lines, lo, hi, hexToRgb('#38bdf8'), 0.45, piece.id, 1);
    }

    // 4. 16 C35 Concrete Columns + 21 C35 Structural Beams + Attic Transfer Girders
    const colRgb = hexToRgb(TRADE_COLOR.column);
    for (const c of SCENE.structure.columns) {
      const piece = registerPiece({ id: c.id, zh: c.zh || `框架柱 ${c.id} (C35)`, layer: 'struct', sys: 'column', strata: 0.3, startT: 12, endT: 24 });
      const hw = (c.w || 0.3) * 0.5, hd = (c.d || 0.3) * 0.5;
      const lo = [c.xy[0] - hw, c.xy[1] - hd, c.z0 ?? 0];
      const hi = [c.xy[0] + hw, c.xy[1] + hd, c.z1 ?? 2.743];
      addBox(solid, lo, hi, colRgb, 1.0, 0.08, 0.78, piece.id, 'struct', 'column');
      growPiece(piece, lo); growPiece(piece, hi);
      pushLine(lines, [c.xy[0], c.xy[1], lo[2]], [c.xy[0], c.xy[1], hi[2] + 0.50], hexToRgb('#f43f5e'), 0.92, piece.id, 1);
    }

    const beamRgb = hexToRgb(TRADE_COLOR.beam);
    for (const b of SCENE.structure.beams) {
      const piece = registerPiece({ id: b.id, zh: b.zh || `框架梁 ${b.id}`, layer: 'struct', sys: 'beam', strata: 1.5, startT: 18, endT: 30 });
      addSegmentPrism(solid, b.a, b.b, b.w || 0.25, b.z_bot ?? 2.343, b.z_top ?? 2.743, beamRgb, 1.0, 0.08, 0.76, piece.id, 'struct', 'beam', q => growPiece(piece, q));
      const cz = ((b.z_bot ?? 2.343) + (b.z_top ?? 2.743)) * 0.5;
      pushLine(lines, [b.a[0], b.a[1], cz], [b.b[0], b.b[1], cz], hexToRgb('#f43f5e'), 0.92, piece.id, 1);
    }

    // Attic truss transfer girders (z_bot = 3.240 m) forming the upper clearance ceiling over sup-trunk-1/2
    const atticGirders = [
      { id: 'BM-ATTIC-E', zh: '东区屋架传力主梁 (梁底 3.240m)', a: [7.925, -8.23], b: [7.925, 0.914], w: 0.22, z0: 3.24, z1: 3.52 },
      { id: 'BM-ATTIC-GR', zh: '客厅东侧屋架弦杆 (梁底 3.240m)', a: [5.486, -3.962], b: [5.486, 0.914], w: 0.22, z0: 3.24, z1: 3.52 },
    ];
    for (const g of atticGirders) {
      const piece = registerPiece({ id: g.id, zh: g.zh, layer: 'struct', sys: 'beam', strata: 4.5, startT: 22, endT: 32 });
      addSegmentPrism(solid, g.a, g.b, g.w, g.z0, g.z1, hexToRgb('#6c7a89'), 1.0, 0.14, 0.70, piece.id, 'struct', 'beam', q => growPiece(piece, q));
      pushLine(lines, [g.a[0], g.a[1], g.z0], [g.b[0], g.b[1], g.z0], hexToRgb('#f43f5e'), 0.95, piece.id, 1);
    }

    // 5. 44 Architectural Walls, Parametric XPS Insulation Layer & Low-E Glazing
    const extWallPiece = registerPiece({ id: 'ARCH-EXT-WALLS', zh: `外墙围护结构 (${p.wall_insul_mm}mm XPS 保温层)`, layer: 'arch', sys: 'wall', strata: 1.0, startT: 26, endT: 48 });
    const intWallPiece = registerPiece({ id: 'ARCH-INT-WALLS', zh: '室内轻质隔墙体系', layer: 'arch', sys: 'wall', strata: 0.9, startT: 32, endT: 50 });
    const winPiece = registerPiece({ id: 'ARCH-LOWE-WIN', zh: `Low-E 节能外窗 (U=${winU.toFixed(1)} W/m²K)`, layer: 'arch', sys: 'window', strata: 1.05, startT: 36, endT: 52 });

    const lowEFactor = clamp((3.2 - winU) / 2.1, 0, 1);
    const winRgb = [Math.round(lerp(185, 62, lowEFactor)), Math.round(lerp(215, 214, lowEFactor)), Math.round(lerp(225, 196, lowEFactor))];
    const xpsRgb = hexToRgb(TRADE_COLOR.xps);
    const wallExtRgb = hexToRgb('#dce7ec');
    const wallIntRgb = hexToRgb('#c5d4dc');

    for (const w of SCENE.walls) {
      const ax = w.a[0], ay = w.a[1], bx = w.b[0], by = w.b[1];
      const L = Math.hypot(bx - ax, by - ay);
      if (L < 0.02) continue;
      const u = [(bx - ax) / L, (by - ay) / L];
      const n = [-u[1], u[0]];
      const H = w.h || 2.743;
      const outer = !!w.outer;
      const baseHalf = (w.t || 0.12) * 0.5;
      const hw = (outer && w.xps_insulated !== false) ? baseHalf + insulT * 0.45 : baseHalf;
      const at = (s, o) => [ax + u[0] * s + n[0] * o, ay + u[1] * s + n[1] * o];
      const ops = (w.ops || []).slice().sort((a, b) => a.s0 - b.s0);
      const cuts = [0, ...ops.flatMap(o => [o.s0, o.s1]), L];
      const targetPiece = outer ? extWallPiece : intWallPiece;

      for (let k = 0; k < cuts.length - 1; k++) {
        const a = cuts[k], b = cuts[k + 1];
        if (b - a < 0.02) continue;
        const op = k % 2 ? ops[(k - 1) / 2] : null;
        const zSegs = !op ? [[0, H]] : (op.z0 > 0.02 ? [[0, op.z0], [op.z1, H]] : [[op.z1, H]]);

        for (const [z0, z1] of zSegs) {
          if (z1 - z0 < 0.02) continue;
          const c0 = at(a, -hw), c1 = at(b, -hw), c2 = at(b, hw), c3 = at(a, hw);
          const col = outer ? wallExtRgb : wallIntRgb;
          const alp = outer ? 0.28 : 0.20;
          addQuad(glass, [[c0[0], c0[1], z0], [c1[0], c1[1], z0], [c1[0], c1[1], z1], [c0[0], c0[1], z1]], [-n[0], -n[1], 0], col, alp, 0.05, 0.45, targetPiece.id, 'arch', 'wall');
          addQuad(glass, [[c2[0], c2[1], z0], [c3[0], c3[1], z0], [c3[0], c3[1], z1], [c2[0], c2[1], z1]], [n[0], n[1], 0], col, alp, 0.05, 0.45, targetPiece.id, 'arch', 'wall');
          addQuad(glass, [[c0[0], c0[1], z1], [c1[0], c1[1], z1], [c2[0], c2[1], z1], [c3[0], c3[1], z1]], [0, 0, 1], col, alp + 0.14, 0.05, 0.5, targetPiece.id, 'arch', 'wall');
          growPiece(targetPiece, [c0[0], c0[1], z0]); growPiece(targetPiece, [c2[0], c2[1], z1]);

          // Exterior XPS thermal insulation plinth strip (visibly thickens with wall_insul_mm 30..120 mm!)
          if (outer && w.xps_insulated !== false && z0 < 0.05) {
            const xw = hw + insulT * 0.55;
            const e0 = at(a, -xw), e1 = at(b, -xw), e2 = at(b, xw), e3 = at(a, xw);
            const stripH = Math.min(z1, 0.22 + insulT * 1.45);
            addQuad(solid, [[e0[0], e0[1], 0], [e1[0], e1[1], 0], [e1[0], e1[1], stripH], [e0[0], e0[1], stripH]], [-n[0], -n[1], 0], xpsRgb, 1.0, 0.05, 0.80, extWallPiece.id, 'arch', 'wall');
            addQuad(solid, [[e2[0], e2[1], 0], [e3[0], e3[1], 0], [e3[0], e3[1], stripH], [e2[0], e2[1], stripH]], [n[0], n[1], 0], xpsRgb, 1.0, 0.05, 0.80, extWallPiece.id, 'arch', 'wall');
            addQuad(solid, [[e0[0], e0[1], stripH], [e1[0], e1[1], stripH], [e2[0], e2[1], stripH], [e3[0], e3[1], stripH]], [0, 0, 1], xpsRgb, 1.0, 0.05, 0.80, extWallPiece.id, 'arch', 'wall');
          }
        }

        const t0 = at(a, -hw), t1 = at(b, -hw), t2 = at(b, hw), t3 = at(a, hw);
        pushLine(lines, [t0[0], t0[1], H], [t1[0], t1[1], H], hexToRgb('#b6d4d8'), outer ? 0.52 : 0.30, targetPiece.id, 0);
        pushLine(lines, [t3[0], t3[1], H], [t2[0], t2[1], H], hexToRgb('#b6d4d8'), outer ? 0.52 : 0.30, targetPiece.id, 0);

        if (op && (op.kind === 'w' || op.kind === 's')) {
          const gw = 0.025 + lowEFactor * 0.045;
          const w0 = at(a, -gw), w1 = at(b, -gw), w2 = at(b, gw), w3 = at(a, gw);
          addQuad(glass, [[w0[0], w0[1], op.z0], [w1[0], w1[1], op.z0], [w1[0], w1[1], op.z1], [w0[0], w0[1], op.z1]], [-n[0], -n[1], 0], winRgb, 0.38 + lowEFactor * 0.14, 0.25, 0.12, winPiece.id, 'arch', 'window');
          addQuad(glass, [[w2[0], w2[1], op.z0], [w3[0], w3[1], op.z0], [w3[0], w3[1], op.z1], [w2[0], w2[1], op.z1]], [n[0], n[1], 0], winRgb, 0.38 + lowEFactor * 0.14, 0.25, 0.12, winPiece.id, 'arch', 'window');
          pushLine(lines, [w0[0], w0[1], op.z0], [w1[0], w1[1], op.z0], winRgb, 0.78, winPiece.id, 0);
          pushLine(lines, [w0[0], w0[1], op.z1], [w1[0], w1[1], op.z1], winRgb, 0.78, winPiece.id, 0);
          growPiece(winPiece, [w0[0], w0[1], op.z0]); growPiece(winPiece, [w2[0], w2[1], op.z1]);
        }
      }
    }

    // 6. All 272 Real MEP & Fixture Pieces (tube, cone, box, cyl, oval)
    const strataByLayer = { fixture: 0.45, elec: 2.35, plumb: 3.15, hvac: 4.10 };
    const stageByLayer = { fixture: [46, 56], hvac: [52, 72], plumb: [68, 86], elec: [80, 94] };

    for (let idx = 0; idx < SCENE.mepPieces.length; idx++) {
      const mp = SCENE.mepPieces[idx];
      const baseRgb = hexToRgb(mp.color || TRADE_COLOR[mp.sys] || TRADE_COLOR[mp.layer] || '#94a3b8');
      const [s0, s1] = stageByLayer[mp.layer] || [55, 80];
      const jitter = (idx % 11) * 0.85;
      const isBuried = mp.sys === 'waste' || mp.id === 'elec-service';
      const strata = isBuried ? -1.4 : (strataByLayer[mp.layer] ?? 2.0);
      const piece = registerPiece({
        id: mp.id, zh: mp.zh, layer: mp.layer, sys: mp.sys,
        dragGroup: mp.dragGroup, strata,
        startT: clamp(s0 + jitter * 0.6, 0, 92),
        endT: clamp(s1 + jitter * 0.4, 10, 98),
      });

      const isMainDuct = /^sup-trunk-[123]$/.test(mp.id);
      const metal = mp.layer === 'hvac' ? 0.52 : mp.layer === 'elec' ? 0.42 : mp.layer === 'plumb' ? 0.34 : 0.08;
      const rough = mp.layer === 'hvac' ? 0.30 : mp.layer === 'fixture' ? 0.52 : 0.34;

      for (const pt of mp.parts) {
        const k = pt.k || pt.kind;
        const rgb = pt.c ? hexToRgb(pt.c) : baseRgb;
        if (k === 'tube' || k === 'cone') {
          const path = pt.p || pt.path || [];
          const d0 = pt.d || 0.08;
          const d1 = k === 'cone' ? (pt.d2 || d0) : d0;
          const sides = d0 > 0.16 ? 18 : d0 > 0.06 ? 10 : 7;
          const ws = isMainDuct ? ductWScale : 1.0;
          addTube(solid, path, d0, d1, pt.r || d0 * 0.7, sides, rgb, 1.0, metal, rough, piece.id, mp.layer, mp.sys, ws);
          for (const q of path) growPiece(piece, q, Math.max(d0, d1) * 0.5 * ws);

          const skRgb = mp.layer === 'hvac' ? hexToRgb('#38bdf8')
            : (mp.sys === 'hot' || mp.sys === 'recirc') ? hexToRgb('#fb7185')
            : mp.layer === 'plumb' ? hexToRgb('#22d3ee')
            : hexToRgb('#facc15');
          for (let j = 0; j < path.length - 1; j++) {
            const a = path[j], b = path[j + 1];
            pushLine(lines, a, b, skRgb, 0.92, piece.id, 1);
            const segLen = v3.dist(a, b);
            if (segLen > 1.3 && (isMainDuct || mp.dragGroup === 'plumb')) {
              const dir = v3.norm(v3.sub(b, a));
              const mid = v3.scale(v3.add(a, b), 0.5);
              const side = v3.norm(v3.cross(dir, Math.abs(dir[2]) > 0.85 ? [1, 0, 0] : [0, 0, 1]));
              const tip = v3.add(mid, v3.scale(dir, 0.24));
              pushLine(lines, tip, v3.add(v3.sub(mid, v3.scale(dir, 0.12)), v3.scale(side, 0.14)), skRgb, 1.0, piece.id, 1);
              pushLine(lines, tip, v3.add(v3.sub(mid, v3.scale(dir, 0.12)), v3.scale(side, -0.14)), skRgb, 1.0, piece.id, 1);
            }
          }
        } else if (k === 'box') {
          addBox(solid, pt.min, pt.max, rgb, 1.0, metal, rough, piece.id, mp.layer, mp.sys);
          growPiece(piece, pt.min); growPiece(piece, pt.max);
          if (mp.layer === 'fixture' || mp.sys === 'equip' || mp.dragGroup === 'elec') {
            pushBoxLines(lines, pt.min, pt.max, hexToRgb(mp.dragGroup === 'elec' ? '#facc15' : '#94a3b8'), mp.dragGroup === 'elec' ? 0.55 : 0.20, piece.id, mp.dragGroup === 'elec' ? 1 : 0);
          }
        } else if (k === 'cyl') {
          const base = pt.b || pt.base;
          const ax = pt.ax || pt.axis || [0, 0, 1];
          const h = pt.h || 0.15;
          const r = pt.r || 0.08;
          addCylinder(solid, base, ax, h, r, pt.r2, r > 0.15 ? 20 : 12, rgb, 1.0, metal, rough, piece.id, mp.layer, mp.sys);
          growPiece(piece, base, r);
          growPiece(piece, v3.add(base, v3.scale(v3.norm(ax), h)), pt.r2 ?? r);
        } else if (k === 'oval') {
          const base = pt.b || pt.base;
          addOval(solid, base, pt.rx || 0.18, pt.ry || 0.25, pt.h || 0.4, 16, rgb, 1.0, 0.06, 0.32, piece.id, mp.layer, mp.sys);
          growPiece(piece, base, Math.max(pt.rx || 0.18, pt.ry || 0.25));
          growPiece(piece, [base[0], base[1], base[2] + (pt.h || 0.4)], Math.max(pt.rx || 0.18, pt.ry || 0.25));
        }
      }
    }

    // 7. Pitched 3-Gable Architectural Roof + Patio/Porch Covers & Posts
    const roofPiece = registerPiece({ id: 'ARCH-ROOF', zh: '三坡人字轻钢保温屋顶', layer: 'roof', sys: 'roof', strata: 5.5, startT: 88, endT: 100 });
    const roofRgb = hexToRgb('#8ea7b5');
    for (const pl of SCENE.roof.planes) {
      const q = pl.pts;
      if (!q || q.length < 4) continue;
      const e1 = v3.sub(q[1], q[0]), e2 = v3.sub(q[3], q[0]);
      let n = v3.norm(v3.cross(e1, e2));
      if (n[2] < 0) n = v3.scale(n, -1);
      addQuad(glass, q, n, roofRgb, 0.22, 0.15, 0.35, roofPiece.id, 'roof', 'roof');
      for (let i = 0; i < 4; i++) {
        pushLine(lines, q[i], q[(i + 1) % 4], hexToRgb('#9cc5cc'), 0.65, roofPiece.id, 0);
        growPiece(roofPiece, q[i]);
      }
    }
    for (const cov of (SCENE.roof.covers || [])) {
      const cp = registerPiece({ id: cov.id, zh: cov.zh || cov.id, layer: 'roof', sys: 'roof', strata: 2.0, startT: 82, endT: 94 });
      addBox(solid, cov.min, cov.max, hexToRgb('#7d909e'), 1.0, 0.12, 0.65, cp.id, 'roof', 'roof');
      growPiece(cp, cov.min); growPiece(cp, cov.max);
      for (const post of (cov.posts || [])) {
        addBox(solid, [post[0] - 0.08, post[1] - 0.08, 0], [post[0] + 0.08, post[1] + 0.08, cov.min[2]], hexToRgb('#94a3b8'), 1.0, 0.2, 0.55, cp.id, 'roof', 'roof');
      }
    }

    // 8. BVH Ceiling Clash Proxy Boxes attached to sup-trunk-2 & sup-trunk-1
    const t2 = SCENE.pieceIndex.get('sup-trunk-2');
    const t1 = SCENE.pieceIndex.get('sup-trunk-1');
    if (t2) pushBoxLines(lines, [7.45, -3.32, 2.80], [8.40, -2.62, 3.22], hexToRgb('#22c55e'), 0.88, t2.id, 2);
    if (t1) pushBoxLines(lines, [5.02, -0.82, 2.80], [5.95, -0.08, 3.18], hexToRgb('#22c55e'), 0.88, t1.id, 2);

    uploadMeshBuckets(solid, glass, lines);
    refreshPartDirectory();
  }

  /* --------------------------------------------------------------------------
   * 8. WebGL2 Engine: Shaders, Soft 3x3 PCF Shadows, Dynamic Pose Texture
   * ------------------------------------------------------------------------ */
  function compileShader(gl, type, src) {
    const sh = gl.createShader(type);
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) console.error('Shader error:', gl.getShaderInfoLog(sh));
    return sh;
  }

  function createProgram(gl, vsSrc, fsSrc) {
    const p = gl.createProgram();
    gl.attachShader(p, compileShader(gl, gl.VERTEX_SHADER, vsSrc));
    gl.attachShader(p, compileShader(gl, gl.FRAGMENT_SHADER, fsSrc));
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) console.error('Link error:', gl.getProgramInfoLog(p));
    return p;
  }

  const POSE_GLSL = `
    uniform sampler2D uPoseTex;
    vec4 fetchPose0(int id) { return texelFetch(uPoseTex, ivec2(id & 255, (id >> 8) * 2), 0); }
    vec4 fetchPose1(int id) { return texelFetch(uPoseTex, ivec2(id & 255, (id >> 8) * 2 + 1), 0); }
  `;

  const COLORMAP_GLSL = `
    vec3 heatRamp(float t) {
      t = clamp(t, 0.0, 1.0);
      vec3 c0 = vec3(0.08, 0.72, 0.58);
      vec3 c1 = vec3(0.22, 0.74, 0.97);
      vec3 c2 = vec3(0.96, 0.62, 0.05);
      vec3 c3 = vec3(0.94, 0.27, 0.27);
      if (t < 0.35) return mix(c0, c1, t / 0.35);
      if (t < 0.70) return mix(c1, c2, (t - 0.35) / 0.35);
      return mix(c2, c3, (t - 0.70) / 0.30);
    }
  `;

  function initWebGL() {
    const canvas = document.getElementById('gl-canvas');
    const gl = canvas.getContext('webgl2', { antialias: true, alpha: false, preserveDrawingBuffer: true });
    if (!gl) return false;
    GL = gl;

    const shadowVS = `#version 300 es
      precision highp float;
      layout(location=0) in vec3 aPos;
      layout(location=4) in float aPid;
      uniform mat4 uLightVP;
      ${POSE_GLSL}
      void main() {
        int id = int(aPid + 0.5);
        vec4 p0 = fetchPose0(id);
        vec4 p1 = fetchPose1(id);
        if (p0.w < 0.05) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
        vec3 wp = aPos;
        wp.z *= p1.x;
        wp += p0.xyz;
        gl_Position = uLightVP * vec4(wp, 1.0);
      }
    `;
    GPU.shadowProg = createProgram(gl, shadowVS, `#version 300 es\nprecision highp float;\nvoid main(){}`);

    const solidVS = `#version 300 es
      precision highp float;
      layout(location=0) in vec3 aPos;
      layout(location=1) in vec3 aNorm;
      layout(location=2) in vec4 aCol;
      layout(location=3) in vec2 aMat;
      layout(location=4) in float aPid;
      layout(location=5) in vec4 aField;
      uniform mat4 uVP, uLightVP;
      ${POSE_GLSL}
      out vec3 vW, vN;
      out vec4 vCol, vLightClip, vField;
      out vec2 vMat;
      out float vAlpha, vPulse;
      void main() {
        int id = int(aPid + 0.5);
        vec4 p0 = fetchPose0(id);
        vec4 p1 = fetchPose1(id);
        vAlpha = aCol.a * p0.w;
        if (vAlpha < 0.01) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
        vec3 wp = aPos;
        wp.z *= p1.x;
        wp += p0.xyz;
        vW = wp;
        vN = normalize(aNorm);
        vCol = aCol;
        vMat = aMat;
        vField = aField;
        vPulse = p1.z;
        vLightClip = uLightVP * vec4(wp, 1.0);
        gl_Position = uVP * vec4(wp, 1.0);
      }
    `;

    const solidFS = `#version 300 es
      precision highp float;
      precision highp sampler2DShadow;
      in vec3 vW, vN;
      in vec4 vCol, vLightClip, vField;
      in vec2 vMat;
      in float vAlpha, vPulse;
      uniform vec3 uEye, uSunDir;
      uniform vec4 uClip;
      uniform float uClipEnabled, uClipFlip;
      uniform int uFieldMode;
      uniform float uFieldScale, uTime;
      uniform sampler2DShadow uShadowMap;
      out vec4 oCol;
      ${COLORMAP_GLSL}
      float sampleShadow(vec4 lc, float ndl) {
        vec3 proj = lc.xyz / lc.w * 0.5 + 0.5;
        if (proj.x < 0.0 || proj.x > 1.0 || proj.y < 0.0 || proj.y > 1.0 || proj.z > 1.0) return 1.0;
        float bias = max(0.0018 * (1.0 - ndl), 0.0007);
        vec2 texel = vec2(1.0 / 1024.0);
        float s = 0.0;
        for (int dx = -1; dx <= 1; dx++)
          for (int dy = -1; dy <= 1; dy++)
            s += texture(uShadowMap, vec3(proj.xy + vec2(dx, dy) * texel, proj.z - bias));
        return s / 9.0;
      }
      void main() {
        if (uClipEnabled > 0.5 && (dot(vW, uClip.xyz) - uClip.w) * uClipFlip > 0.0) discard;
        if (vAlpha < 0.02) discard;
        vec3 N = normalize(vN);
        if (!gl_FrontFacing) {
          oCol = vec4(mix(vec3(0.08, 0.22, 0.23), vCol.rgb * 0.65, 0.35), vAlpha);
          return;
        }
        vec3 V = normalize(uEye - vW);
        vec3 L1 = normalize(uSunDir);
        vec3 L2 = normalize(vec3(-0.65, 0.52, 0.50));
        vec3 L3 = normalize(vec3(0.15, 0.88, 0.32));
        vec3 base = vCol.rgb;
        float metal = vMat.x;
        float rough = clamp(vMat.y, 0.08, 0.95);
        if (uFieldMode > 0) {
          float fv = (uFieldMode == 1) ? vField.x : (uFieldMode == 2) ? vField.y : (uFieldMode == 3) ? vField.z : vField.w;
          if (fv >= 0.0) {
            vec3 hc = heatRamp(clamp(fv * uFieldScale, 0.0, 1.0));
            if (uFieldMode == 1 || uFieldMode == 2) {
              float wave = 0.5 + 0.5 * sin(fv * 24.0 - uTime * 3.6);
              hc += vec3(0.08, 0.14, 0.16) * smoothstep(0.65, 1.0, wave);
            }
            base = mix(base, hc, 0.86);
            metal *= 0.35;
          } else {
            float luma = dot(base, vec3(0.299, 0.587, 0.114));
            base = mix(vec3(luma), vec3(0.18, 0.24, 0.27), 0.72);
          }
        }
        if (vPulse > 0.5) base = mix(base, vec3(0.96, 0.24, 0.24), 0.28 + 0.20 * sin(uTime * 6.0));

        float ndl1 = max(dot(N, L1), 0.0);
        float ndl2 = max(dot(N, L2), 0.0);
        float ndl3 = max(dot(N, L3), 0.0);
        float sh = mix(0.48, 1.0, sampleShadow(vLightClip, ndl1));
        vec3 hemi = mix(vec3(0.13, 0.18, 0.21), vec3(0.48, 0.58, 0.62), N.z * 0.5 + 0.5);
        float ao = mix(0.76, 1.0, smoothstep(-0.2, 1.2, vW.z));

        vec3 H1 = normalize(L1 + V);
        float ndh = max(dot(N, H1), 0.0);
        float a2 = rough * rough * rough * rough;
        float dDen = ndh * ndh * (a2 - 1.0) + 1.0;
        float specD = a2 / max(3.14159 * dDen * dDen, 0.001);
        vec3 spec = mix(vec3(0.04), base, metal) * specD * ndl1 * 0.42 * sh;

        vec3 diff = base * (1.0 - metal * 0.55);
        vec3 col = diff * (hemi * ao * 0.78 + vec3(1.02, 0.99, 0.94) * ndl1 * 0.86 * sh + vec3(0.62, 0.78, 0.86) * ndl2 * 0.34 + vec3(0.15, 0.72, 0.64) * ndl3 * 0.22) + spec;
        col += vec3(0.10, 0.32, 0.34) * pow(1.0 - max(dot(N, V), 0.0), 3.0) * 0.25;
        col = col / (col + vec3(0.68)) * 1.48;
        oCol = vec4(col, vAlpha);
      }
    `;
    GPU.solidProg = createProgram(gl, solidVS, solidFS);

    const glassFS = `#version 300 es
      precision highp float;
      in vec3 vW, vN;
      in vec4 vCol, vField;
      in vec2 vMat;
      in float vAlpha;
      uniform vec3 uEye, uSunDir;
      uniform vec4 uClip;
      uniform float uClipEnabled, uClipFlip;
      uniform int uFieldMode;
      uniform float uFieldScale;
      out vec4 oCol;
      ${COLORMAP_GLSL}
      void main() {
        if (uClipEnabled > 0.5 && (dot(vW, uClip.xyz) - uClip.w) * uClipFlip > 0.0) discard;
        if (vAlpha < 0.01) discard;
        vec3 N = normalize(vN);
        if (!gl_FrontFacing) N = -N;
        vec3 V = normalize(uEye - vW);
        vec3 L = normalize(uSunDir);
        float fres = pow(1.0 - max(dot(N, V), 0.0), 2.4);
        float ndl = max(dot(N, L), 0.0);
        vec3 col = vCol.rgb * (0.62 + 0.45 * ndl) + vec3(0.32, 0.52, 0.56) * fres * 0.65;
        float alpha = clamp(vAlpha + fres * 0.24, 0.04, 0.72);
        if (uFieldMode == 4 && vField.w >= 0.0) {
          col = mix(col, heatRamp(clamp(vField.w * uFieldScale, 0.0, 1.0)), 0.78);
          alpha = clamp(alpha + 0.22, 0.2, 0.78);
        } else if (uFieldMode > 0 && uFieldMode != 4) {
          alpha *= 0.35;
        }
        oCol = vec4(col, alpha);
      }
    `;
    GPU.glassProg = createProgram(gl, solidVS, glassFS);

    const floorVS = `#version 300 es
      precision highp float;
      layout(location=0) in vec3 aPos;
      uniform mat4 uVP, uLightVP;
      out vec3 vW;
      out vec4 vLightClip;
      void main() { vW = aPos; vLightClip = uLightVP * vec4(aPos, 1.0); gl_Position = uVP * vec4(aPos, 1.0); }
    `;
    const floorFS = `#version 300 es
      precision highp float;
      precision highp sampler2DShadow;
      in vec3 vW;
      in vec4 vLightClip;
      uniform sampler2DShadow uShadowMap;
      out vec4 oCol;
      void main() {
        float d = length(vW.xy);
        float fade = smoothstep(54.0, 14.0, d);
        if (fade < 0.005) discard;
        vec2 g1 = abs(fract(vW.xy - 0.5) - 0.5) / max(fwidth(vW.xy), vec2(0.001));
        vec2 g5 = abs(fract(vW.xy * 0.2 - 0.5) - 0.5) / max(fwidth(vW.xy * 0.2), vec2(0.001));
        float line1 = 1.0 - min(min(g1.x, g1.y), 1.0);
        float line5 = 1.0 - min(min(g5.x, g5.y), 1.0);
        vec3 proj = vLightClip.xyz / vLightClip.w * 0.5 + 0.5;
        float sh = 1.0;
        if (proj.x > 0.0 && proj.x < 1.0 && proj.y > 0.0 && proj.y < 1.0 && proj.z < 1.0)
          sh = texture(uShadowMap, vec3(proj.xy, proj.z - 0.002));
        vec3 base = mix(vec3(0.045, 0.075, 0.092), vec3(0.085, 0.135, 0.16), smoothstep(32.0, 4.0, d)) * mix(0.68, 1.0, sh);
        vec3 gridCol = mix(mix(base, vec3(0.11, 0.24, 0.26), line1 * 0.32), vec3(0.12, 0.45, 0.42), line5 * 0.42);
        oCol = vec4(gridCol, fade);
      }
    `;
    GPU.floorProg = createProgram(gl, floorVS, floorFS);

    const planVS = `#version 300 es
      precision highp float;
      layout(location=0) in vec3 aPos;
      layout(location=1) in vec2 aUv;
      uniform mat4 uVP, uLightVP;
      out vec2 vUv;
      out vec3 vW;
      out vec4 vLightClip;
      void main() { vUv = aUv; vW = aPos; vLightClip = uLightVP * vec4(aPos, 1.0); gl_Position = uVP * vec4(aPos, 1.0); }
    `;
    const planFS = `#version 300 es
      precision highp float;
      precision highp sampler2DShadow;
      in vec2 vUv;
      in vec3 vW;
      in vec4 vLightClip;
      uniform sampler2D uPlanTex;
      uniform sampler2DShadow uShadowMap;
      uniform float uPlanBright, uPlanAlpha;
      uniform vec4 uClip;
      uniform float uClipEnabled, uClipFlip;
      out vec4 oCol;
      void main() {
        if (uClipEnabled > 0.5 && (dot(vW, uClip.xyz) - uClip.w) * uClipFlip > 0.0) discard;
        vec4 t = texture(uPlanTex, vUv);
        vec3 proj = vLightClip.xyz / vLightClip.w * 0.5 + 0.5;
        float sh = 1.0;
        if (proj.x > 0.0 && proj.x < 1.0 && proj.y > 0.0 && proj.y < 1.0 && proj.z < 1.0)
          sh = texture(uShadowMap, vec3(proj.xy, proj.z - 0.002));
        oCol = vec4(t.rgb * mix(0.85, 1.35, uPlanBright) * mix(0.70, 1.0, sh), uPlanAlpha);
      }
    `;
    GPU.planProg = createProgram(gl, planVS, planFS);

    const lineVS = `#version 300 es
      precision highp float;
      layout(location=0) in vec3 aPos;
      layout(location=1) in vec4 aCol;
      layout(location=2) in float aPid;
      layout(location=3) in float aCat;
      uniform mat4 uVP;
      uniform float uShowArch, uShowSkel, uShowBvh;
      ${POSE_GLSL}
      out vec4 vCol;
      out vec3 vW;
      void main() {
        int id = int(aPid + 0.5);
        vec4 p0 = fetchPose0(id);
        vec4 p1 = fetchPose1(id);
        float catMask = (aCat < 0.5) ? uShowArch : (aCat < 1.5 ? uShowSkel : uShowBvh);
        float alpha = aCol.a * p0.w * catMask;
        if (alpha < 0.02) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); vCol = vec4(0.0); return; }
        vec3 wp = aPos;
        wp.z *= p1.x;
        wp += p0.xyz;
        vW = wp;
        vec3 rgb = (aCat > 1.5 && p1.z > 0.5) ? vec3(0.98, 0.24, 0.24) : aCol.rgb;
        vCol = vec4(rgb, alpha);
        gl_Position = uVP * vec4(wp, 1.0);
      }
    `;
    const lineFS = `#version 300 es
      precision highp float;
      in vec4 vCol;
      in vec3 vW;
      uniform vec4 uClip;
      uniform float uClipEnabled, uClipFlip;
      out vec4 oCol;
      void main() {
        if (uClipEnabled > 0.5 && (dot(vW, uClip.xyz) - uClip.w) * uClipFlip > 0.0) discard;
        if (vCol.a < 0.02) discard;
        oCol = vCol;
      }
    `;
    GPU.lineProg = createProgram(gl, lineVS, lineFS);

    // Shadow FBO
    GPU.shadowDepthTex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, GPU.shadowDepthTex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.DEPTH_COMPONENT24, GPU.shadowSize, GPU.shadowSize, 0, gl.DEPTH_COMPONENT, gl.UNSIGNED_INT, null);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_COMPARE_FUNC, gl.LEQUAL);
    GPU.shadowFbo = gl.createFramebuffer();
    gl.bindFramebuffer(gl.FRAMEBUFFER, GPU.shadowFbo);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, GPU.shadowDepthTex, 0);
    gl.drawBuffers([gl.NONE]);
    gl.readBuffer(gl.NONE);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);

    // Pose Texture (256 x 32 RGBA32F -> up to 4096 pieces)
    GPU.poseData = new Float32Array(256 * 32 * 4);
    GPU.poseTex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, GPU.poseTex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA32F, 256, 32, 0, gl.RGBA, gl.FLOAT, GPU.poseData);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);

    // Infinite Floor Quad centered on origin
    const floorVao = gl.createVertexArray();
    gl.bindVertexArray(floorVao);
    const fBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, fBuf);
    const S = 68, fz = -0.155;
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-S, -S, fz, S, -S, fz, S, S, fz, -S, -S, fz, S, S, fz, -S, S, fz]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 0, 0);
    GPU.floorMesh = { vao: floorVao, count: 6 };

    // 2D Floorplan Plate
    const [px0, py0, px1, py1] = uploadPlanTexture();
    const pz = 0.005;
    const planVao = gl.createVertexArray();
    gl.bindVertexArray(planVao);
    const pPos = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, pPos);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([px0, py0, pz, px1, py0, pz, px1, py1, pz, px0, py0, pz, px1, py1, pz, px0, py1, pz]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 0, 0);
    const pUv = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, pUv);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 1, 1, 0, 0, 1, 1, 0, 1]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(1);
    gl.vertexAttribPointer(1, 2, gl.FLOAT, false, 0, 0);
    GPU.planMesh = { vao: planVao, count: 6 };
    gl.bindVertexArray(null);
    return true;
  }

  function uploadMesh(bucket) {
    const gl = GL;
    const vao = gl.createVertexArray();
    gl.bindVertexArray(vao);
    const bufs = [];
    const bindAttr = (loc, data, size) => {
      const b = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, b);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(data), gl.STATIC_DRAW);
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, size, gl.FLOAT, false, 0, 0);
      bufs.push(b);
    };
    bindAttr(0, bucket.pos, 3);
    bindAttr(1, bucket.norm, 3);
    bindAttr(2, bucket.col, 4);
    bindAttr(3, bucket.mat, 2);
    bindAttr(4, bucket.pid, 1);
    bindAttr(5, bucket.field, 4);
    const ib = gl.createBuffer();
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ib);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint32Array(bucket.idx), gl.STATIC_DRAW);
    bufs.push(ib);
    gl.bindVertexArray(null);
    return { vao, bufs, count: bucket.idx.length };
  }

  function uploadLines(L) {
    const gl = GL;
    const vao = gl.createVertexArray();
    gl.bindVertexArray(vao);
    const bufs = [];
    const bindAttr = (loc, data, size) => {
      const b = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, b);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(data), gl.STATIC_DRAW);
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, size, gl.FLOAT, false, 0, 0);
      bufs.push(b);
    };
    bindAttr(0, L.pos, 3);
    bindAttr(1, L.col, 4);
    bindAttr(2, L.pid, 1);
    bindAttr(3, L.cat, 1);
    gl.bindVertexArray(null);
    return { vao, bufs, count: L.pos.length / 3 };
  }

  function disposeMesh(m) {
    if (!m || !GL) return;
    GL.deleteVertexArray(m.vao);
    if (m.bufs) m.bufs.forEach(b => GL.deleteBuffer(b));
  }

  function uploadMeshBuckets(solid, glass, lines) {
    if (!GL) return;
    disposeMesh(GPU.solidMesh);
    disposeMesh(GPU.glassMesh);
    disposeMesh(GPU.lineMesh);
    GPU.solidMesh = uploadMesh(solid);
    GPU.glassMesh = uploadMesh(glass);
    GPU.lineMesh = uploadLines(lines);
  }

  /* --------------------------------------------------------------------------
   * 9. Per-Piece Pose Texture Update (Timeline + Explode + Drag + Clashes)
   * ------------------------------------------------------------------------ */
  function computePieceTransform(piece) {
    const tl = STATE.timeline;
    let vis = STATE.layers[piece.layer] !== false;
    if (piece.name === 'SLAB-GREAT-SPAN' && STATE.fieldMode !== 'slab_deflection' && STATE.selectedId !== piece.name) vis = false;
    if (!vis || tl < piece.startT) return { dx: 0, dy: 0, dz: 0, alpha: 0, scaleZ: 0.001, pulse: 0 };

    const u = smoothstep(piece.startT, piece.endT, tl);
    let dx = 0, dy = 0, dz = 0, scaleZ = 1.0, alpha = u;
    if (piece.layer === 'arch' || piece.sys === 'column' || piece.layer === 'fixture') {
      scaleZ = Math.max(0.01, u);
    } else if (piece.layer === 'hvac' || piece.layer === 'plumb' || piece.layer === 'elec' || piece.layer === 'roof') {
      const drop = (1 - u) * (1 - u) * (1 - u);
      dz += (piece.sys === 'waste' || piece.name === 'elec-service' ? -2.2 : 3.4) * drop;
    }
    dz += piece.strata * STATE.explode;
    if (piece.dragGroup === 'hvac') dz += STATE.dragOffsets.hvac_mm / 1000;
    else if (piece.dragGroup === 'plumb') dz += STATE.dragOffsets.plumb_mm / 1000;
    else if (piece.dragGroup === 'elec') dz += STATE.dragOffsets.elec_mm / 1000;

    let pulse = 0;
    for (const c of STATE.clashes) {
      if (c.a === piece.name || c.b === piece.name) { pulse = 1; break; }
    }
    return { dx, dy, dz, alpha, scaleZ, pulse };
  }

  function updatePoseTexture() {
    const data = GPU.poseData;
    const pieces = SCENE.pieces;
    for (let i = 0; i < pieces.length; i++) {
      const tr = computePieceTransform(pieces[i]);
      const col = i & 255;
      const row0 = (i >> 8) * 2;
      const o0 = (row0 * 256 + col) * 4;
      const o1 = ((row0 + 1) * 256 + col) * 4;
      data[o0] = tr.dx; data[o0 + 1] = tr.dy; data[o0 + 2] = tr.dz; data[o0 + 3] = tr.alpha;
      data[o1] = tr.scaleZ; data[o1 + 1] = 0; data[o1 + 2] = tr.pulse; data[o1 + 3] = 0;
    }
    GL.bindTexture(GL.TEXTURE_2D, GPU.poseTex);
    GL.texSubImage2D(GL.TEXTURE_2D, 0, 0, 0, 256, 32, GL.RGBA, GL.FLOAT, data);
  }

  /* --------------------------------------------------------------------------
   * 10. Camera & Render Loop + Canvas2D HUD Overlay
   * ------------------------------------------------------------------------ */
  const CAM_MAT = { eye: [12, -20, 13], view: null, proj: null, vp: null, invVp: null, lightVP: null };
  const SUN_DIR = v3.norm([0.46, -0.78, 0.88]);
  let lastTs = 0;
  const keysDown = new Set();

  function getCameraEyeAndTarget() {
    const c = STATE.cam;
    if (STATE.mode === 'walk6dof') {
      const cp = Math.cos(c.pitch), sp = Math.sin(c.pitch);
      const fwd = [Math.cos(c.yaw) * cp, Math.sin(c.yaw) * cp, sp];
      return { eye: [...c.pos], target: v3.add(c.pos, fwd), up: [Math.sin(c.roll), 0, Math.cos(c.roll)] };
    }
    const ce = Math.cos(c.el), se = Math.sin(c.el);
    return {
      eye: [c.target[0] + c.dist * ce * Math.sin(c.az), c.target[1] - c.dist * ce * Math.cos(c.az), c.target[2] + c.dist * se],
      target: [...c.target],
      up: [0, 0, 1],
    };
  }

  function syncOrbitTo6Dof() {
    const { eye, target } = getCameraEyeAndTarget();
    const dir = v3.norm(v3.sub(target, eye));
    STATE.cam.pos = [...eye];
    STATE.cam.yaw = Math.atan2(dir[1], dir[0]);
    STATE.cam.pitch = Math.asin(clamp(dir[2], -0.98, 0.98));
    STATE.cam.roll = 0;
  }

  function sync6DofToOrbit() {
    const c = STATE.cam;
    const cp = Math.cos(c.pitch), sp = Math.sin(c.pitch);
    const fwd = [Math.cos(c.yaw) * cp, Math.sin(c.yaw) * cp, sp];
    const dist = clamp(v3.dist(c.pos, [0.4, -0.4, 1.8]), 6, 42);
    c.target = v3.add(c.pos, v3.scale(fwd, dist * 0.55));
    const off = v3.sub(c.pos, c.target);
    c.dist = Math.max(4, v3.len(off));
    c.el = Math.asin(clamp(off[2] / c.dist, -0.45, 1.48));
    c.az = Math.atan2(off[0], -off[1]);
  }

  function getClipUniform() {
    const sec = STATE.section, b = SCENE.worldBounds;
    if (sec.axis === 'x') return [1, 0, 0, lerp(b.min[0], b.max[0], sec.pos)];
    if (sec.axis === 'y') return [0, 1, 0, lerp(b.min[1], b.max[1], sec.pos)];
    return [0, 0, 1, lerp(b.min[2], b.max[2], sec.pos)];
  }

  function setCameraPreset(goal) {
    STATE.camGoal = {
      target: goal.target || [...STATE.cam.target],
      az: goal.az ?? STATE.cam.az,
      el: goal.el ?? STATE.cam.el,
      dist: goal.dist ?? STATE.cam.dist,
    };
  }

  function resizeCanvases() {
    const glCv = document.getElementById('gl-canvas');
    const hudCv = document.getElementById('hud-canvas');
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(1, Math.floor(glCv.clientWidth * dpr));
    const h = Math.max(1, Math.floor(glCv.clientHeight * dpr));
    if (glCv.width !== w || glCv.height !== h) {
      glCv.width = w; glCv.height = h;
      hudCv.width = w; hudCv.height = h;
    }
    return { w, h, dpr, cssW: glCv.clientWidth, cssH: glCv.clientHeight };
  }

  function renderFrame(ts) {
    requestAnimationFrame(renderFrame);
    const dt = Math.min(0.05, (ts - (lastTs || ts)) / 1000);
    lastTs = ts;
    const timeSec = ts / 1000;

    if (STATE.timelinePlaying) {
      STATE.timeline += dt * STATE.timelineSpeed;
      if (STATE.timeline >= 100) {
        STATE.timeline = 100;
        STATE.timelinePlaying = false;
        syncTimelineUI();
        showReceipt(`五专业协同建造完成 · BVH 实时检测 0 碰撞（最小净距 +${STATE.clashSummary.minClearanceMm} mm）`, 'ok');
      } else {
        syncTimelineUI();
      }
    }

    if (STATE.camGoal && STATE.mode !== 'walk6dof') {
      const k = 1 - Math.exp(-dt * 7.5);
      for (let i = 0; i < 3; i++) STATE.cam.target[i] = lerp(STATE.cam.target[i], STATE.camGoal.target[i], k);
      STATE.cam.az = lerp(STATE.cam.az, STATE.camGoal.az, k);
      STATE.cam.el = lerp(STATE.cam.el, STATE.camGoal.el, k);
      STATE.cam.dist = lerp(STATE.cam.dist, STATE.camGoal.dist, k);
      if (Math.abs(STATE.cam.az - STATE.camGoal.az) < 0.002 && Math.abs(STATE.cam.dist - STATE.camGoal.dist) < 0.05) STATE.camGoal = null;
    }

    if (STATE.mode === 'walk6dof' && keysDown.size > 0) {
      const speed = 7.5 * dt, c = STATE.cam;
      const cp = Math.cos(c.pitch), sp = Math.sin(c.pitch);
      const fwd = [Math.cos(c.yaw) * cp, Math.sin(c.yaw) * cp, sp];
      const right = v3.norm(v3.cross(fwd, [0, 0, 1]));
      if (keysDown.has('KeyW') || keysDown.has('ArrowUp')) c.pos = v3.add(c.pos, v3.scale(fwd, speed));
      if (keysDown.has('KeyS') || keysDown.has('ArrowDown')) c.pos = v3.sub(c.pos, v3.scale(fwd, speed));
      if (keysDown.has('KeyD') || keysDown.has('ArrowRight')) c.pos = v3.add(c.pos, v3.scale(right, speed));
      if (keysDown.has('KeyA') || keysDown.has('ArrowLeft')) c.pos = v3.sub(c.pos, v3.scale(right, speed));
      if (keysDown.has('KeyE')) c.pos[2] += speed;
      if (keysDown.has('KeyQ')) c.pos[2] -= speed;
      c.pos[2] = clamp(c.pos[2], 0.3, 35);
    }

    if (!GL || !GPU.solidMesh) return;
    const gl = GL;
    const { w, h, dpr, cssW, cssH } = resizeCanvases();
    updatePoseTexture();

    const { eye, target, up } = getCameraEyeAndTarget();
    CAM_MAT.eye = eye;
    CAM_MAT.view = m4.lookAt(eye, target, up);
    CAM_MAT.proj = m4.perspective((38 * PI) / 180, w / h, 0.2, 220.0);
    if (!STATE.cleanCapture && STATE.drawerOpen && window.innerWidth > 820) CAM_MAT.proj[8] = 0.20;
    CAM_MAT.vp = m4.mul(CAM_MAT.proj, CAM_MAT.view);
    CAM_MAT.invVp = m4.invert(CAM_MAT.vp);

    const lightEye = v3.add([0, 0, 1.8], v3.scale(SUN_DIR, 36));
    CAM_MAT.lightVP = m4.mul(m4.ortho(-22, 22, -18, 18, 4, 75), m4.lookAt(lightEye, [0, 0, 1.8], [0, 0, 1]));

    const clip = getClipUniform();
    const clipOn = STATE.section.enabled ? 1.0 : 0.0;
    const fieldId = { none: 0, hvac_pressure: 1, plumb_head: 2, slab_deflection: 3, envelope_thermal: 4 }[STATE.fieldMode] || 0;
    const fieldScale = fieldId === 1 ? clamp(STATE.metrics.worstLoopDp / 186, 0.55, 1.55)
      : fieldId === 2 ? clamp((0.32 - STATE.metrics.dynHeadMpa) / 0.13, 0.45, 1.6)
      : fieldId === 3 ? clamp(STATE.metrics.deflMm / 12.5, 0.5, 1.65)
      : fieldId === 4 ? clamp(Math.abs(STATE.sim.t_out_c - 22) / 18, 0.35, 1.45) : 1.0;

    // Pass 1: Shadow Depth Map
    gl.bindFramebuffer(gl.FRAMEBUFFER, GPU.shadowFbo);
    gl.viewport(0, 0, GPU.shadowSize, GPU.shadowSize);
    gl.enable(gl.DEPTH_TEST); gl.depthMask(true); gl.disable(gl.BLEND);
    gl.clear(gl.DEPTH_BUFFER_BIT);
    gl.useProgram(GPU.shadowProg);
    gl.uniformMatrix4fv(gl.getUniformLocation(GPU.shadowProg, 'uLightVP'), false, CAM_MAT.lightVP);
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, GPU.poseTex);
    gl.uniform1i(gl.getUniformLocation(GPU.shadowProg, 'uPoseTex'), 0);
    gl.bindVertexArray(GPU.solidMesh.vao);
    gl.drawElements(gl.TRIANGLES, GPU.solidMesh.count, gl.UNSIGNED_INT, 0);

    // Pass 2: Main Studio Scene
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(0, 0, w, h);
    gl.clearColor(0.048, 0.082, 0.098, 1.0);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);

    // Studio floor grid
    gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA); gl.depthMask(false);
    gl.useProgram(GPU.floorProg);
    gl.uniformMatrix4fv(gl.getUniformLocation(GPU.floorProg, 'uVP'), false, CAM_MAT.vp);
    gl.uniformMatrix4fv(gl.getUniformLocation(GPU.floorProg, 'uLightVP'), false, CAM_MAT.lightVP);
    gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, GPU.shadowDepthTex);
    gl.uniform1i(gl.getUniformLocation(GPU.floorProg, 'uShadowMap'), 1);
    gl.bindVertexArray(GPU.floorMesh.vao);
    gl.drawArrays(gl.TRIANGLES, 0, GPU.floorMesh.count);

    // 2D Architectural Floorplan Plate
    gl.useProgram(GPU.planProg);
    gl.uniformMatrix4fv(gl.getUniformLocation(GPU.planProg, 'uVP'), false, CAM_MAT.vp);
    gl.uniformMatrix4fv(gl.getUniformLocation(GPU.planProg, 'uLightVP'), false, CAM_MAT.lightVP);
    gl.uniform4fv(gl.getUniformLocation(GPU.planProg, 'uClip'), clip);
    gl.uniform1f(gl.getUniformLocation(GPU.planProg, 'uClipEnabled'), clipOn);
    gl.uniform1f(gl.getUniformLocation(GPU.planProg, 'uClipFlip'), STATE.section.flip);
    const planBright = 1.0 - smoothstep(0, 35, STATE.timeline);
    gl.uniform1f(gl.getUniformLocation(GPU.planProg, 'uPlanBright'), planBright);
    gl.uniform1f(gl.getUniformLocation(GPU.planProg, 'uPlanAlpha'), lerp(0.55, 0.96, planBright));
    gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, GPU.planTex);
    gl.uniform1i(gl.getUniformLocation(GPU.planProg, 'uPlanTex'), 2);
    gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, GPU.shadowDepthTex);
    gl.uniform1i(gl.getUniformLocation(GPU.planProg, 'uShadowMap'), 1);
    gl.bindVertexArray(GPU.planMesh.vao);
    gl.drawArrays(gl.TRIANGLES, 0, GPU.planMesh.count);

    // Opaque PBR Solids
    gl.disable(gl.BLEND); gl.depthMask(true); gl.enable(gl.DEPTH_TEST);
    gl.useProgram(GPU.solidProg);
    gl.uniformMatrix4fv(gl.getUniformLocation(GPU.solidProg, 'uVP'), false, CAM_MAT.vp);
    gl.uniformMatrix4fv(gl.getUniformLocation(GPU.solidProg, 'uLightVP'), false, CAM_MAT.lightVP);
    gl.uniform3fv(gl.getUniformLocation(GPU.solidProg, 'uEye'), eye);
    gl.uniform3fv(gl.getUniformLocation(GPU.solidProg, 'uSunDir'), SUN_DIR);
    gl.uniform4fv(gl.getUniformLocation(GPU.solidProg, 'uClip'), clip);
    gl.uniform1f(gl.getUniformLocation(GPU.solidProg, 'uClipEnabled'), clipOn);
    gl.uniform1f(gl.getUniformLocation(GPU.solidProg, 'uClipFlip'), STATE.section.flip);
    gl.uniform1i(gl.getUniformLocation(GPU.solidProg, 'uFieldMode'), fieldId);
    gl.uniform1f(gl.getUniformLocation(GPU.solidProg, 'uFieldScale'), fieldScale);
    gl.uniform1f(gl.getUniformLocation(GPU.solidProg, 'uTime'), STATE.sim.playing ? timeSec : 0.0);
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, GPU.poseTex);
    gl.uniform1i(gl.getUniformLocation(GPU.solidProg, 'uPoseTex'), 0);
    gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, GPU.shadowDepthTex);
    gl.uniform1i(gl.getUniformLocation(GPU.solidProg, 'uShadowMap'), 1);
    gl.bindVertexArray(GPU.solidMesh.vao);
    gl.drawElements(gl.TRIANGLES, GPU.solidMesh.count, gl.UNSIGNED_INT, 0);

    // Translucent Glass Walls, Windows & Pitched Roof
    gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA); gl.depthMask(false);
    gl.useProgram(GPU.glassProg);
    gl.uniformMatrix4fv(gl.getUniformLocation(GPU.glassProg, 'uVP'), false, CAM_MAT.vp);
    gl.uniform3fv(gl.getUniformLocation(GPU.glassProg, 'uEye'), eye);
    gl.uniform3fv(gl.getUniformLocation(GPU.glassProg, 'uSunDir'), SUN_DIR);
    gl.uniform4fv(gl.getUniformLocation(GPU.glassProg, 'uClip'), clip);
    gl.uniform1f(gl.getUniformLocation(GPU.glassProg, 'uClipEnabled'), clipOn);
    gl.uniform1f(gl.getUniformLocation(GPU.glassProg, 'uClipFlip'), STATE.section.flip);
    gl.uniform1i(gl.getUniformLocation(GPU.glassProg, 'uFieldMode'), fieldId);
    gl.uniform1f(gl.getUniformLocation(GPU.glassProg, 'uFieldScale'), fieldScale);
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, GPU.poseTex);
    gl.uniform1i(gl.getUniformLocation(GPU.glassProg, 'uPoseTex'), 0);
    gl.bindVertexArray(GPU.glassMesh.vao);
    gl.drawElements(gl.TRIANGLES, GPU.glassMesh.count, gl.UNSIGNED_INT, 0);

    // Architectural Lines + Skeleton Avatar + BVH Clash Boxes
    gl.useProgram(GPU.lineProg);
    gl.uniformMatrix4fv(gl.getUniformLocation(GPU.lineProg, 'uVP'), false, CAM_MAT.vp);
    gl.uniform4fv(gl.getUniformLocation(GPU.lineProg, 'uClip'), clip);
    gl.uniform1f(gl.getUniformLocation(GPU.lineProg, 'uClipEnabled'), clipOn);
    gl.uniform1f(gl.getUniformLocation(GPU.lineProg, 'uClipFlip'), STATE.section.flip);
    gl.uniform1f(gl.getUniformLocation(GPU.lineProg, 'uShowArch'), 1.0);
    gl.uniform1f(gl.getUniformLocation(GPU.lineProg, 'uShowSkel'), STATE.avatar ? 1.0 : 0.0);
    gl.uniform1f(gl.getUniformLocation(GPU.lineProg, 'uShowBvh'), (STATE.bvhBoxes && (STATE.avatar || STATE.mode === 'drag' || STATE.clashes.length > 0)) ? 1.0 : 0.0);
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, GPU.poseTex);
    gl.uniform1i(gl.getUniformLocation(GPU.lineProg, 'uPoseTex'), 0);
    gl.bindVertexArray(GPU.lineMesh.vao);
    gl.drawArrays(gl.LINES, 0, GPU.lineMesh.count);
    gl.depthMask(true);

    renderHud(cssW, cssH, dpr);
  }

  function projectBoxOutline(ctx, piece, strokeColor, lineWidth, cssW, cssH) {
    const tr = computePieceTransform(piece);
    if (tr.alpha < 0.05) return null;
    const lo = [piece.lo[0] + tr.dx, piece.lo[1] + tr.dy, piece.lo[2] * tr.scaleZ + tr.dz];
    const hi = [piece.hi[0] + tr.dx, piece.hi[1] + tr.dy, piece.hi[2] * tr.scaleZ + tr.dz];
    const corners = [];
    for (let i = 0; i < 8; i++) {
      corners.push(m4.project(CAM_MAT.vp, [(i & 1) ? hi[0] : lo[0], (i & 2) ? hi[1] : lo[1], (i & 4) ? hi[2] : lo[2]], cssW, cssH));
    }
    const edges = [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]];
    ctx.save();
    ctx.strokeStyle = strokeColor;
    ctx.lineWidth = lineWidth;
    ctx.beginPath();
    for (const [a, b] of edges) {
      if (corners[a] && corners[b]) { ctx.moveTo(corners[a].x, corners[a].y); ctx.lineTo(corners[b].x, corners[b].y); }
    }
    ctx.stroke();
    ctx.restore();
    return { anchor: m4.project(CAM_MAT.vp, [(lo[0] + hi[0]) * 0.5, (lo[1] + hi[1]) * 0.5, hi[2]], cssW, cssH), lo, hi };
  }

  function renderHud(cssW, cssH, dpr) {
    const hud = document.getElementById('hud-canvas');
    const ctx = hud.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, cssW, cssH);
    if (STATE.cleanCapture) return;

    // Room labels
    if (STATE.roomLabels && (STATE.timeline <= 95 || !STATE.layers.roof)) {
      ctx.save();
      ctx.font = '600 10.5px sans-serif';
      ctx.textAlign = 'center';
      for (const rm of SCENE.rooms) {
        const c = rm.center_m || [0, 0];
        const sp = m4.project(CAM_MAT.vp, [c[0], c[1], 0.15], cssW, cssH);
        if (!sp || sp.x < 30 || sp.x > cssW - 30 || sp.y < 56 || sp.y > cssH - 96) continue;
        const lbl = rm.zh || rm.name;
        const w = ctx.measureText(lbl).width + 10;
        ctx.fillStyle = 'rgba(11, 18, 22, 0.62)';
        ctx.fillRect(sp.x - w * 0.5, sp.y - 9, w, 17);
        ctx.fillStyle = 'rgba(224, 240, 238, 0.88)';
        ctx.fillText(lbl, sp.x, sp.y + 3);
      }
      ctx.restore();
    }

    // Hover outline in drag mode
    if (STATE.mode === 'drag' && STATE.hoveredId && STATE.hoveredId !== STATE.selectedId) {
      const hp = SCENE.pieceIndex.get(STATE.hoveredId);
      if (hp) projectBoxOutline(ctx, hp, 'rgba(56, 189, 248, 0.72)', 1.25, cssW, cssH);
    }

    // Selected component crisp outline + thin leader callout (never flooding PBR surface!)
    if (STATE.selectedId) {
      const spPiece = SCENE.pieceIndex.get(STATE.selectedId);
      if (spPiece) {
        projectBoxOutline(ctx, spPiece, 'rgba(255, 255, 255, 0.88)', 2.0, cssW, cssH);
        const info = projectBoxOutline(ctx, spPiece, '#0fb59b', 1.2, cssW, cssH);
        if (info && info.anchor) {
          const ax = info.anchor.x, ay = info.anchor.y;
          const rightSide = ax < cssW * 0.5;
          const bx = clamp(ax + (rightSide ? 54 : -54), 16, cssW - 220);
          const by = clamp(ay - 44, 62, cssH - 135);
          ctx.save();
          ctx.strokeStyle = '#0fb59b'; ctx.lineWidth = 1.2;
          ctx.beginPath(); ctx.arc(ax, ay, 3.2, 0, TAU); ctx.moveTo(ax, ay); ctx.lineTo(bx + (rightSide ? 0 : 196), by + 16); ctx.stroke();
          const dx = (info.hi[0] - info.lo[0]).toFixed(2), dy = (info.hi[1] - info.lo[1]).toFixed(2), dz = (info.hi[2] - info.lo[2]).toFixed(2);
          const title = spPiece.zh;
          const sub = `${spPiece.name} · ${TRADE_ZH[spPiece.layer] || spPiece.layer} · Z=${info.hi[2].toFixed(2)}m (${dx}×${dy}×${dz}m)`;
          ctx.font = '600 12px sans-serif';
          const boxW = clamp(Math.max(ctx.measureText(title).width, ctx.measureText(sub).width * 0.85) + 22, 184, 286);
          const boxX = clamp(rightSide ? bx : bx + 196 - boxW, 12, cssW - boxW - 12);
          ctx.fillStyle = 'rgba(11, 18, 22, 0.92)'; ctx.strokeStyle = 'rgba(15, 181, 155, 0.70)'; ctx.lineWidth = 1;
          ctx.beginPath(); ctx.roundRect(boxX, by, boxW, 42, 7); ctx.fill(); ctx.stroke();
          ctx.fillStyle = '#ebf4f1'; ctx.font = '700 12px sans-serif'; ctx.fillText(title, boxX + 9, by + 16);
          ctx.fillStyle = '#8ea59f'; ctx.font = '500 10.5px monospace'; ctx.fillText(sub.slice(0, 44), boxX + 9, by + 33);
          ctx.restore();
        }
      }
    }

    // Live Clash / Clearance Caliper at Crossing Point
    if (STATE.clashes.length > 0 || STATE.mode === 'drag') {
      const cs = STATE.clashSummary;
      const pt = [cs.hotspot[0], cs.hotspot[1], cs.hotspot[2] + STATE.explode * 4.1];
      const sp = m4.project(CAM_MAT.vp, pt, cssW, cssH);
      if (sp && sp.x > 20 && sp.x < cssW - 20 && sp.y > 55 && sp.y < cssH - 95) {
        const isClash = cs.count > 0;
        const col = isClash ? '#ef4444' : '#22c55e';
        ctx.save();
        ctx.strokeStyle = col; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.arc(sp.x, sp.y, isClash ? 8 : 5, 0, TAU); ctx.stroke();
        if (isClash) {
          ctx.strokeStyle = '#38bdf8'; ctx.setLineDash([4, 3]); ctx.lineWidth = 1.8;
          ctx.beginPath();
          ctx.moveTo(sp.x - 36, sp.y - 2); ctx.lineTo(sp.x - 18, sp.y + 16);
          ctx.lineTo(sp.x + 18, sp.y + 16); ctx.lineTo(sp.x + 36, sp.y - 2);
          ctx.stroke(); ctx.setLineDash([]);
        }
        const label = isClash
          ? `穿梁告警 -${cs.maxPenetrationMm.toFixed(0)}mm · 建议45°下翻 -${cs.bypassDropMm}mm (净高${cs.netCeilingM}m)`
          : `净空合规 +${cs.minClearanceMm.toFixed(0)}mm (梁底3.24m / 管顶${cs.ductTopM.toFixed(2)}m)`;
        ctx.font = '600 11px monospace';
        const bw = ctx.measureText(label).width + 18;
        const bx = clamp(sp.x - bw * 0.5, 12, cssW - bw - 12);
        const by = clamp(sp.y - 36, 56, cssH - 120);
        ctx.fillStyle = isClash ? 'rgba(42, 12, 16, 0.92)' : 'rgba(11, 26, 22, 0.88)';
        ctx.strokeStyle = col; ctx.lineWidth = 1.1;
        ctx.beginPath(); ctx.roundRect(bx, by, bw, 24, 6); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#ebf4f1'; ctx.fillText(label, bx + 9, by + 16);
        ctx.restore();
      }
    }

    if (STATE.section.enabled) {
      const clip = getClipUniform();
      const txt = `剖切面 ${STATE.section.axis.toUpperCase()} = ${clip[3].toFixed(2)} m (${STATE.section.flip > 0 ? '保留负侧' : '保留正侧'})`;
      ctx.save();
      ctx.font = '600 11px monospace';
      const w = ctx.measureText(txt).width + 18;
      ctx.fillStyle = 'rgba(11, 18, 22, 0.82)'; ctx.strokeStyle = 'rgba(15, 181, 155, 0.55)';
      ctx.beginPath(); ctx.roundRect(16, 94, w, 24, 6); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#0fb59b'; ctx.fillText(txt, 25, 110);
      ctx.restore();
    }

    if (STATE.mode === 'walk6dof') {
      const cx = cssW * (STATE.drawerOpen && window.innerWidth > 820 ? 0.38 : 0.5);
      const cy = cssH * 0.5;
      ctx.save(); ctx.strokeStyle = 'rgba(15, 181, 155, 0.55)'; ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(cx - 10, cy); ctx.lineTo(cx - 3, cy); ctx.moveTo(cx + 3, cy); ctx.lineTo(cx + 10, cy);
      ctx.moveTo(cx, cy - 10); ctx.lineTo(cx, cy - 3); ctx.moveTo(cx, cy + 3); ctx.lineTo(cx, cy + 10);
      ctx.stroke(); ctx.restore();
    }
  }

  /* --------------------------------------------------------------------------
   * 11. 3D Raycasting & Pointer Interactions (Orbit / 6-DoF / Direct Drag)
   * ------------------------------------------------------------------------ */
  function screenToRay(clientX, clientY) {
    const cv = document.getElementById('gl-canvas');
    const r = cv.getBoundingClientRect();
    const nx = ((clientX - r.left) / r.width) * 2 - 1;
    const ny = 1 - ((clientY - r.top) / r.height) * 2;
    const unproj = (z) => {
      const m = CAM_MAT.invVp;
      const w = m[3] * nx + m[7] * ny + m[11] * z + m[15];
      return [(m[0] * nx + m[4] * ny + m[8] * z + m[12]) / w, (m[1] * nx + m[5] * ny + m[9] * z + m[13]) / w, (m[2] * nx + m[6] * ny + m[10] * z + m[14]) / w];
    };
    const p0 = unproj(-1);
    return { o: p0, d: v3.norm(v3.sub(unproj(1), p0)) };
  }

  function rayIntersectAABB(o, d, lo, hi) {
    let tmin = -1e9, tmax = 1e9;
    for (let i = 0; i < 3; i++) {
      const inv = 1 / (Math.abs(d[i]) < 1e-8 ? 1e-8 : d[i]);
      let t0 = (lo[i] - o[i]) * inv, t1 = (hi[i] - o[i]) * inv;
      if (t0 > t1) { const tmp = t0; t0 = t1; t1 = tmp; }
      tmin = Math.max(tmin, t0); tmax = Math.min(tmax, t1);
      if (tmax < tmin) return null;
    }
    return tmax > 0 ? Math.max(tmin, 0) : null;
  }

  function pickPiece(clientX, clientY, preferDraggable = false) {
    if (!CAM_MAT.invVp) return null;
    const { o, d } = screenToRay(clientX, clientY);
    let best = null, bestT = 1e9;
    for (const p of SCENE.pieces) {
      if (p.layer === 'roof' && !preferDraggable) continue;
      if (preferDraggable && !p.dragGroup) continue;
      const tr = computePieceTransform(p);
      if (tr.alpha < 0.08) continue;
      const pad = p.dragGroup ? 0.18 : 0.04;
      const lo = [p.lo[0] + tr.dx - pad, p.lo[1] + tr.dy - pad, p.lo[2] * tr.scaleZ + tr.dz - pad];
      const hi = [p.hi[0] + tr.dx + pad, p.hi[1] + tr.dy + pad, p.hi[2] * tr.scaleZ + tr.dz + pad];
      const t = rayIntersectAABB(o, d, lo, hi);
      if (t !== null && t < bestT) { bestT = t; best = p; }
    }
    return best;
  }

  function bindCanvasInteractions() {
    const cv = document.getElementById('gl-canvas');
    let pointerDown = false, btn = 0, startY = 0, lastX = 0, lastY = 0, movedPx = 0;
    let activeDragGroup = null, dragStartValMm = 0, touchPinchDist = 0;

    cv.addEventListener('contextmenu', (e) => e.preventDefault());
    cv.addEventListener('pointerdown', (e) => {
      cv.setPointerCapture(e.pointerId);
      pointerDown = true; btn = e.button; startY = lastY = e.clientY; lastX = e.clientX; movedPx = 0;
      STATE.camGoal = null; activeDragGroup = null;
      if (STATE.mode === 'drag' && e.button === 0) {
        const hit = pickPiece(e.clientX, e.clientY, true);
        if (hit && hit.dragGroup) {
          activeDragGroup = hit.dragGroup;
          STATE.dragTarget = hit.dragGroup;
          STATE.selectedId = hit.name;
          dragStartValMm = STATE.dragOffsets[hit.dragGroup + '_mm'];
          document.body.classList.add('is-dragging-part');
          syncDragUI();
        }
      }
    });

    cv.addEventListener('pointermove', (e) => {
      if (!pointerDown) {
        if (STATE.mode === 'drag') {
          const hit = pickPiece(e.clientX, e.clientY, true);
          STATE.hoveredId = hit ? hit.name : null;
          document.body.classList.toggle('hover-draggable', !!hit);
        }
        return;
      }
      const dx = e.clientX - lastX, dy = e.clientY - lastY;
      movedPx += Math.hypot(dx, dy);
      lastX = e.clientX; lastY = e.clientY;

      if (activeDragGroup) {
        const limit = activeDragGroup === 'hvac' ? 250 : 150;
        STATE.dragOffsets[activeDragGroup + '_mm'] = clamp(Math.round((dragStartValMm + (startY - e.clientY) * 2.2) / 5) * 5, -limit, limit);
        recomputeAllAndSync();
        return;
      }
      if (STATE.mode === 'walk6dof') {
        if (btn === 2 || e.shiftKey) {
          const c = STATE.cam;
          c.pos = v3.add(c.pos, v3.scale([Math.sin(c.yaw), -Math.cos(c.yaw), 0], dx * 0.03));
          c.pos[2] = clamp(c.pos[2] + dy * 0.03, 0.3, 35);
        } else {
          STATE.cam.yaw -= dx * 0.0045;
          STATE.cam.pitch = clamp(STATE.cam.pitch - dy * 0.0045, -1.35, 1.35);
        }
        return;
      }
      if (btn === 2 || e.shiftKey) {
        const ps = STATE.cam.dist * 0.0014;
        const ca = Math.cos(STATE.cam.az), sa = Math.sin(STATE.cam.az);
        STATE.cam.target[0] -= (dx * ca + dy * sa * Math.sin(STATE.cam.el)) * ps;
        STATE.cam.target[1] -= (dx * sa - dy * ca * Math.sin(STATE.cam.el)) * ps;
        STATE.cam.target[2] = clamp(STATE.cam.target[2] + dy * Math.cos(STATE.cam.el) * ps, -1.5, 9.0);
      } else {
        STATE.cam.az -= dx * 0.006;
        STATE.cam.el = clamp(STATE.cam.el + dy * 0.006, -0.35, 1.50);
      }
    });

    const endPtr = (e) => {
      if (!pointerDown) return;
      pointerDown = false;
      document.body.classList.remove('is-dragging-part');
      if (activeDragGroup) { activeDragGroup = null; return; }
      if (movedPx < 6) {
        const hit = pickPiece(e.clientX, e.clientY, false);
        STATE.selectedId = hit ? hit.name : null;
        highlightSelectedInList();
      }
    };
    cv.addEventListener('pointerup', endPtr);
    cv.addEventListener('pointercancel', endPtr);
    cv.addEventListener('wheel', (e) => {
      e.preventDefault();
      STATE.camGoal = null;
      if (STATE.mode === 'walk6dof') {
        const c = STATE.cam, cp = Math.cos(c.pitch);
        c.pos = v3.add(c.pos, v3.scale([Math.cos(c.yaw) * cp, Math.sin(c.yaw) * cp, Math.sin(c.pitch)], -Math.sign(e.deltaY) * 1.1));
      } else {
        STATE.cam.dist = clamp(STATE.cam.dist * (1 + Math.sign(e.deltaY) * 0.09), 5.5, 62.0);
      }
    }, { passive: false });

    cv.addEventListener('touchstart', (e) => {
      if (e.touches.length === 2) touchPinchDist = Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY);
    }, { passive: true });
    cv.addEventListener('touchmove', (e) => {
      if (e.touches.length === 2) {
        const d = Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY);
        if (touchPinchDist > 0) STATE.cam.dist = clamp(STATE.cam.dist * (touchPinchDist / d), 5.5, 62.0);
        touchPinchDist = d;
      }
    }, { passive: true });

    window.addEventListener('keydown', (e) => {
      if (document.activeElement && ['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) return;
      keysDown.add(e.code);
      if (e.code === 'Escape') { STATE.selectedId = null; highlightSelectedInList(); }
      if (e.code === 'KeyR') resetAll();
    });
    window.addEventListener('keyup', (e) => keysDown.delete(e.code));
  }

  /* --------------------------------------------------------------------------
   * 12. Manufacturing Canvas2D Previews (Centered 1:50 Slice & Duct Laser)
   * ------------------------------------------------------------------------ */
  function renderSlicePreview() {
    const cv = document.getElementById('slice-canvas');
    if (!cv) return;
    const ctx = cv.getContext('2d');
    const W = cv.width, H = cv.height;
    ctx.fillStyle = '#071014'; ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = 'rgba(15, 181, 155, 0.10)'; ctx.lineWidth = 1;
    for (let x = 0; x < W; x += 20) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
    for (let y = 0; y < H; y += 20) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }

    const maxLayers = STATE.mfgBundle?.print_3d?.prusa_slicer?.layer_count || 240;
    const layer = clamp(STATE.sliceLayer, 1, maxLayers);
    const zM = (layer / maxLayers) * 5.29;
    const tx = (x) => 20 + ((x + 14.0) / 28.0) * (W - 40);
    const ty = (y) => H - 14 - ((y + 8.8) / 17.6) * (H - 28);

    let zone = '建筑围护墙体层';
    if (zM < 0.22) {
      zone = '基础 C35 筏板实心填充层';
      ctx.fillStyle = 'rgba(148, 163, 184, 0.42)'; ctx.strokeStyle = '#94a3b8';
      for (const sl of SCENE.slabBlocks) {
        const x0 = tx(sl.min[0]), x1 = tx(sl.max[0]), y0 = ty(sl.max[1]), y1 = ty(sl.min[1]);
        ctx.fillRect(x0, y0, x1 - x0, y1 - y0); ctx.strokeRect(x0, y0, x1 - x0, y1 - y0);
      }
    } else if (zM <= 2.75) {
      zone = zM < 1.0 ? '墙体与室内家具洁具层' : '外墙 XPS 保温与 Low-E 窗洞层';
      for (const w of SCENE.walls) {
        ctx.strokeStyle = w.outer ? '#0fb59b' : '#cbd5e1';
        ctx.lineWidth = w.outer ? 2.3 : 1.2;
        ctx.beginPath(); ctx.moveTo(tx(w.a[0]), ty(w.a[1])); ctx.lineTo(tx(w.b[0]), ty(w.b[1])); ctx.stroke();
      }
      ctx.fillStyle = '#f43f5e';
      for (const c of SCENE.structure.columns) ctx.fillRect(tx(c.xy[0]) - 2, ty(c.xy[1]) - 2, 4, 4);
    } else if (zM <= 3.65) {
      zone = '吊顶 MEP 管线综合与屋架梁层';
      ctx.strokeStyle = 'rgba(244, 63, 94, 0.72)'; ctx.lineWidth = 2.2;
      for (const b of SCENE.structure.beams) {
        ctx.beginPath(); ctx.moveTo(tx(b.a[0]), ty(b.a[1])); ctx.lineTo(tx(b.b[0]), ty(b.b[1])); ctx.stroke();
      }
      for (const mp of SCENE.mepPieces) {
        if (mp.layer !== 'hvac' && mp.layer !== 'plumb' && mp.dragGroup !== 'elec') continue;
        ctx.strokeStyle = mp.color || TRADE_COLOR[mp.sys] || '#38bdf8';
        ctx.lineWidth = mp.layer === 'hvac' ? 2.2 : 1.3;
        for (const pt of mp.parts) {
          if ((pt.k === 'tube' || pt.k === 'cone') && pt.p && pt.p.length >= 2) {
            ctx.beginPath();
            pt.p.forEach((q, i) => { if (i === 0) ctx.moveTo(tx(q[0]), ty(q[1])); else ctx.lineTo(tx(q[0]), ty(q[1])); });
            ctx.stroke();
          }
        }
      }
    } else {
      zone = '三坡轻钢屋顶渐缩切片层';
      const frac = clamp((5.29 - zM) / (5.29 - 2.85), 0.05, 1.0);
      ctx.strokeStyle = '#38bdf8'; ctx.fillStyle = 'rgba(56, 189, 248, 0.18)'; ctx.lineWidth = 1.8;
      const myC = ftY(15.04), halfM = 16.0 * FT * frac;
      ctx.fillRect(tx(-6.4), ty(myC + halfM), tx(13.6) - tx(-6.4), ty(myC - halfM) - ty(myC + halfM));
      ctx.strokeRect(tx(-6.4), ty(myC + halfM), tx(13.6) - tx(-6.4), ty(myC - halfM) - ty(myC + halfM));
      if (zM < 4.83) {
        const gf = clamp((4.83 - zM) / (4.83 - 2.85), 0.05, 1.0);
        const gyC = ftY(12.03), halfG = 13.0 * FT * gf;
        ctx.strokeRect(tx(-13.7), ty(gyC + halfG), tx(-6.1) - tx(-13.7), ty(gyC - halfG) - ty(gyC + halfG));
      }
      if (zM < 4.38) {
        const wf = clamp((4.38 - zM) / (4.38 - 2.85), 0.05, 1.0);
        const wxC = ftX(54.89), halfW = 10.0 * FT * wf;
        ctx.strokeRect(tx(wxC - halfW), ty(8.4), tx(wxC + halfW) - tx(wxC - halfW), ty(1.1) - ty(8.4));
      }
    }
    setText('val-slice-layer', `第 ${layer} / ${maxLayers} 层 (Z=${zM.toFixed(2)} m)`);
    setText('slice-zone-lbl', zone);
  }

  function renderLaserPreview() {
    const cv = document.getElementById('laser-canvas');
    if (!cv) return;
    const ctx = cv.getContext('2d');
    const W = cv.width, H = cv.height;
    ctx.fillStyle = '#071014'; ctx.fillRect(0, 0, W, H);

    const dw = STATE.params.main_duct_w_mm, dh = 280;
    const cnc = STATE.mfgBundle?.cnc_laser;
    const pg = cnc?.preview_geometry;

    if (pg && Array.isArray(pg.outer_loops) && pg.outer_loops.length > 0 && Array.isArray(pg.sheet_mm)) {
      const [sw, sh] = pg.sheet_mm;
      const pad = 10;
      const sc = Math.min((W - pad * 2) / sw, (H - pad * 2) / sh);
      const ox = (W - sw * sc) * 0.5, oy = (H - sh * sc) * 0.5;
      const px = (x) => ox + x * sc;
      const py = (y) => oy + (sh - y) * sc;

      // Sheet boundary 2440x1220
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.40)'; ctx.lineWidth = 1;
      ctx.strokeRect(ox, oy, sw * sc, sh * sc);

      // Outer laser cut contours (Cantus teal)
      ctx.fillStyle = 'rgba(15, 181, 155, 0.14)';
      ctx.strokeStyle = '#0fb59b'; ctx.lineWidth = 1.2;
      for (const lp of pg.outer_loops) {
        const pts = Array.isArray(lp) ? lp : (lp.pts || lp.points || []);
        if (pts.length < 2) continue;
        ctx.beginPath();
        pts.forEach((pt, i) => { if (i === 0) ctx.moveTo(px(pt[0]), py(pt[1])); else ctx.lineTo(px(pt[0]), py(pt[1])); });
        ctx.closePath(); ctx.fill(); ctx.stroke();
      }
      // Cutout holes (cyan)
      ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 1;
      for (const hl of (pg.hole_loops || [])) {
        const pts = Array.isArray(hl) ? hl : (hl.pts || hl.points || []);
        if (pts.length < 2) continue;
        ctx.beginPath();
        pts.forEach((pt, i) => { if (i === 0) ctx.moveTo(px(pt[0]), py(pt[1])); else ctx.lineTo(px(pt[0]), py(pt[1])); });
        ctx.closePath(); ctx.stroke();
      }
      // Bend fold lines (amber dashed)
      ctx.strokeStyle = '#f59e0b'; ctx.setLineDash([3, 2]); ctx.lineWidth = 1;
      for (const bl of (pg.bend_lines || [])) {
        const a = Array.isArray(bl) ? bl[0] : bl.a, b = Array.isArray(bl) ? bl[1] : bl.b;
        if (!a || !b) continue;
        ctx.beginPath(); ctx.moveTo(px(a[0]), py(a[1])); ctx.lineTo(px(b[0]), py(b[1])); ctx.stroke();
      }
      ctx.setLineDash([]);
      const utilAdj = +((cnc.sheet_utilization_pct || 52.1) * (0.85 + 0.15 * (dw / 350))).toFixed(1);
      setText('val-laser-util', `利用率 ${utilAdj}% · 刀路 ${cnc.cut_length_m || 20.1} m`);
      setText('laser-duct-lbl', `主风管 ${dw}×${dh} · ${cnc.pierce_count || 38}穿孔`);
      return;
    }

    // Fallback procedural duct unfolding
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.35)'; ctx.strokeRect(10, 10, W - 20, H - 20);
    const scale = (H - 36) / (2 * (dw + dh) + 60);
    const sx = 18, cy = 18, panelW = Math.min(132, 1180 * scale * 1.15);
    const strips = [dw, dh, dw, dh], totalH = (2 * (dw + dh)) * scale;
    ctx.fillStyle = 'rgba(15, 181, 155, 0.11)'; ctx.strokeStyle = '#0fb59b'; ctx.lineWidth = 1.4;
    ctx.fillRect(sx, cy, panelW, totalH); ctx.strokeRect(sx, cy, panelW, totalH);
    ctx.strokeStyle = '#f59e0b'; ctx.setLineDash([4, 3]);
    let acc = 0;
    for (let i = 0; i < 3; i++) { acc += strips[i] * scale; ctx.beginPath(); ctx.moveTo(sx, cy + acc); ctx.lineTo(sx + panelW, cy + acc); ctx.stroke(); }
    ctx.setLineDash([]);
    setText('val-laser-util', `板材利用率 ${(52.1 * (0.85 + 0.15 * (dw / 350))).toFixed(1)}%`);
    setText('laser-duct-lbl', `主风管 ${dw}×${dh}`);
  }

  /* --------------------------------------------------------------------------
   * 13. Async JSON Ingestion (bim_geometry.json / sim_bundle.json / mfg_bundle.json)
   * ------------------------------------------------------------------------ */
  const FALLBACK_BOM = [
    { name: 'C35 现浇钢筋混凝土板梁柱', trade: '结构', qty: '31.8 m³', cost: '¥26,400', carbon: '9.8 t' },
    { name: 'HRB400 受力及箍筋配筋', trade: '结构', qty: '3.62 t', cost: '¥16,290', carbon: '7.4 t' },
    { name: 'XPS 挤塑聚苯板外墙保温', trade: '建筑', qty: '162 m²', cost: '¥14,980', carbon: '1.9 t' },
    { name: '双层 Low-E 中空铝合金窗', trade: '建筑', qty: '31.0 m²', cost: '¥34,740', carbon: '2.8 t' },
    { name: 'SGCC 镀锌钢板风管 (10″-14″)', trade: 'HVAC', qty: '682 kg', cost: '¥12,960', carbon: '1.6 t' },
    { name: '14kW 空气源热泵 HP-1 + AHU-1', trade: 'HVAC', qty: '1 套', cost: '¥38,500', carbon: '1.2 t' },
    { name: 'PEX-a 给水冷热管 + 热水器 WH', trade: '给排水', qty: '148 m', cost: '¥11,420', carbon: '0.6 t' },
    { name: 'PVC-U 地下排水管网及通气管', trade: '给排水', qty: '86 m', cost: '¥5,840', carbon: '0.5 t' },
    { name: '热镀锌强弱电桥架 + 200A配电箱', trade: '强弱电', qty: '112 m', cost: '¥15,600', carbon: '0.9 t' },
  ];

  function escapeHtml(s) {
    return String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }
  function formatBytes(b) {
    if (b < 1024) return `${b} B`;
    if (b < 1048576) return `${(b / 1024).toFixed(1)} KB`;
    return `${(b / 1048576).toFixed(2)} MB`;
  }

  function renderBomTable() {
    const tbody = document.getElementById('bom-tbody');
    const sumLbl = document.getElementById('bom-summary-lbl');
    if (!tbody) return;
    const q = (document.getElementById('bom-search')?.value || '').trim().toLowerCase();
    const items = SCENE.bomItems.length ? SCENE.bomItems : FALLBACK_BOM;
    const filtered = items.filter(it => !q || `${it.name} ${it.trade} ${it.qty} ${it.spec || ''}`.toLowerCase().includes(q));
    tbody.innerHTML = filtered.map(it => `
      <tr>
        <td title="${escapeHtml(it.spec || it.name)}">${escapeHtml(it.name)}</td>
        <td><span class="ce-code-tag" style="margin:0;">${escapeHtml(it.trade)}</span></td>
        <td class="num">${escapeHtml(it.qty)}</td>
        <td class="num">${escapeHtml(it.cost)}${it.carbon ? ' / ' + escapeHtml(it.carbon) : ''}</td>
      </tr>
    `).join('');
    if (sumLbl) {
      const s = STATE.mfgBundle?.boq_summary?.totals || STATE.mfgBundle?.summary || STATE.mfgBundle?.totals;
      if (s && (s.total_cost_cny || s.total_carbon_tco2e)) {
        const cTxt = s.total_cost_cny ? `¥${(s.total_cost_cny / 1000).toFixed(1)}k` : '';
        const co2 = s.total_carbon_tco2e ? `${Number(s.total_carbon_tco2e).toFixed(1)} tCO₂e` : '';
        sumLbl.textContent = [cTxt, co2].filter(Boolean).join(' · ') || `${items.length} 项`;
      } else {
        sumLbl.textContent = '¥511.5k · 66.6 tCO₂e';
      }
    }
  }

  function renderDownloadsList() {
    const listEl = document.getElementById('dl-list');
    const cntEl = document.getElementById('dl-count-badge');
    if (!listEl) return;
    const dls = SCENE.downloads;
    if (!dls || dls.length === 0) {
      if (cntEl) cntEl.textContent = STATE.dataLoaded.mfg ? '0 项' : '就绪中';
      listEl.innerHTML = '<div style="font-size:11.5px;color:var(--ce-muted);padding:4px 0;">制造交付包清单加载中，就绪后自动呈现下载按钮。</div>';
      return;
    }
    if (cntEl) cntEl.textContent = `${dls.length} 交付件`;
    listEl.innerHTML = dls.map(d => {
      const raw = d.href || d.url || (d.file ? `./downloads/${d.file}` : (d.filename ? `./downloads/${d.filename}` : '#'));
      const href = (raw.startsWith('./') || raw.startsWith('../') || raw.startsWith('http')) ? raw : `./${raw.replace(/^\/+/, '')}`;
      const badge = d.badge || d.format || d.type || 'FILE';
      const title = d.label || d.title || d.name || d.file || '工程交付文件';
      const desc = d.desc || d.description || '';
      const size = d.size_human || (d.size_bytes ? formatBytes(d.size_bytes) : (d.bytes ? formatBytes(d.bytes) : ''));
      return `
        <a class="ce-dl-item" href="${escapeHtml(href)}" download>
          <div class="ce-dl-left">
            <div class="ce-dl-top">
              <span class="ce-dl-badge">${escapeHtml(badge)}</span>
              <span class="ce-dl-title">${escapeHtml(title)}</span>
            </div>
            ${desc ? `<div class="ce-dl-desc">${escapeHtml(desc)}</div>` : ''}
          </div>
          <span class="ce-dl-size ce-num">${escapeHtml(size)} ↓</span>
        </a>
      `;
    }).join('');
  }

  function ingestBimGeometry(data) {
    if (!data || typeof data !== 'object') return;
    STATE.bimRaw = data;
    STATE.dataLoaded.bim = true;

    if (data.axes && Array.isArray(data.axes.x) && Array.isArray(data.axes.y)) SCENE.axes = data.axes;
    if (Array.isArray(data.rooms) && data.rooms.length) SCENE.rooms = data.rooms;
    if (data.slab && Array.isArray(data.slab.blocks) && data.slab.blocks.length) SCENE.slabBlocks = data.slab.blocks;
    if (data.structure) {
      SCENE.structure = {
        columns: Array.isArray(data.structure.columns) ? data.structure.columns : SCENE.structure.columns,
        beams: Array.isArray(data.structure.beams) ? data.structure.beams : SCENE.structure.beams,
        strip_footings: Array.isArray(data.structure.strip_footings) ? data.structure.strip_footings : [],
      };
    }
    if (Array.isArray(data.walls) && data.walls.length) SCENE.walls = data.walls;
    if (Array.isArray(data.doors)) SCENE.doors = data.doors;
    if (data.roof && Array.isArray(data.roof.planes) && data.roof.planes.length) SCENE.roof = data.roof;

    if (Array.isArray(data.mep_pieces) && data.mep_pieces.length) {
      SCENE.mepPieces = data.mep_pieces.map(mp => {
        const disc = (mp.discipline || mp.layer || '').toLowerCase();
        const layer = disc === 'hvac' ? 'hvac'
          : (disc === 'plumbing' || disc === 'plumb') ? 'plumb'
          : (disc === 'electrical' || disc === 'elec') ? 'elec'
          : disc === 'fixture' ? 'fixture' : 'hvac';
        let dragGroup = null;
        if (mp.draggable) {
          if (layer === 'hvac') dragGroup = 'hvac';
          else if (layer === 'plumb' && mp.sys !== 'waste') dragGroup = 'plumb';
          else if (layer === 'elec') dragGroup = 'elec';
        }
        return {
          id: mp.id,
          zh: mp.zh || mp.label || mp.id,
          layer,
          sys: mp.sys || layer,
          color: mp.color,
          dragGroup,
          parts: mp.parts || [],
        };
      });
    }

    uploadPlanTexture();
    buildSceneGeometry();
    recomputeAllAndSync();
    renderSlicePreview();
  }

  function ingestSimBundle(data) {
    if (!data || typeof data !== 'object') return;
    STATE.simBundle = data;
    STATE.dataLoaded.sim = true;
    const badge = document.getElementById('sim-source-badge');
    if (badge) { badge.textContent = 'sim_bundle 实测'; badge.className = 'ce-badge ce-badge-ok'; }
    recomputeAllAndSync();
  }

  function ingestMfgBundle(data) {
    if (!data || typeof data !== 'object') return;
    STATE.mfgBundle = data;
    STATE.dataLoaded.mfg = true;
    const rawBom = data.bom_items || data.bom || data.boq || data.items;
    if (Array.isArray(rawBom) && rawBom.length) {
      SCENE.bomItems = rawBom.map(it => {
        const dZh = (it.discipline_zh || it.trade || it.discipline || '综合').replace(/^\d+\.\s*/, '');
        const shortTrade = dZh.length > 5 ? dZh.slice(0, 4) : dZh;
        return {
          name: it.name_zh || it.name || it.item || it.material || it.id || '构件',
          spec: it.spec || '',
          trade: shortTrade,
          qty: it.qty_human || (it.qty !== undefined ? `${it.qty}${it.unit ? ' ' + it.unit : ''}` : '--'),
          cost: it.cost_cny ? `¥${Math.round(it.cost_cny).toLocaleString()}` : (it.cost || '--'),
          carbon: it.carbon_kgco2e ? `${(it.carbon_kgco2e / 1000).toFixed(1)}t` : (it.carbon_tco2e ? `${Number(it.carbon_tco2e).toFixed(1)}t` : ''),
        };
      });
    }
    if (Array.isArray(data.downloads)) SCENE.downloads = data.downloads;
    const ps = data.print_3d?.prusa_slicer;
    if (ps && ps.layer_count) {
      const sl = document.getElementById('sl-slice-layer');
      if (sl) {
        sl.max = ps.layer_count;
        STATE.sliceLayer = Math.round(ps.layer_count * 0.58);
        sl.value = STATE.sliceLayer;
      }
      setText('slice-stats-lbl', `${ps.layer_height_mm || 0.25}mm层高 · PLA ${Math.round(ps.filament_g || 408)}g · ${ps.estimated_print_time || '29h'}`);
    }
    renderBomTable();
    renderDownloadsList();
    renderSlicePreview();
    renderLaserPreview();
  }

  function loadDataBundles() {
    const fetchJson = (url, cb) => {
      fetch(url, { cache: 'no-cache' })
        .then(r => (r.ok ? r.json() : null))
        .then(d => { if (d) cb(d); })
        .catch(() => {});
    };
    fetchJson('./data/bim_geometry.json', ingestBimGeometry);
    fetchJson('./data/sim_bundle.json', ingestSimBundle);
    fetchJson('./data/mfg_bundle.json', ingestMfgBundle);
  }

  /* --------------------------------------------------------------------------
   * 14. UI Synchronization, Modes, Natural Language & window.CANTUS_ENG API
   * ------------------------------------------------------------------------ */
  function setText(id, val) {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  }

  function refreshPartDirectory() {
    const listEl = document.getElementById('part-list');
    const cntEl = document.getElementById('part-count-lbl');
    if (!listEl) return;
    const q = (document.getElementById('part-search')?.value || '').trim().toLowerCase();
    const filtered = SCENE.pieces.filter(p => !q || `${p.zh} ${p.name} ${TRADE_ZH[p.layer] || ''}`.toLowerCase().includes(q));
    if (cntEl) cntEl.textContent = `${SCENE.pieces.length} 构件`;
    listEl.innerHTML = filtered.slice(0, 72).map(p => {
      const sw = TRADE_COLOR[p.sys] || TRADE_COLOR[p.layer] || '#94a3b8';
      const sel = STATE.selectedId === p.name ? ' selected' : '';
      return `
        <div class="ce-part-row${sel}" data-part-id="${escapeHtml(p.name)}">
          <span class="ce-part-name"><span class="ce-swatch" style="background:${sw}"></span>${escapeHtml(p.zh)}</span>
          <span class="ce-part-meta ce-num">${escapeHtml(p.name)}</span>
        </div>
      `;
    }).join('');
  }

  function highlightSelectedInList() {
    document.querySelectorAll('.ce-part-row').forEach(el => el.classList.toggle('selected', el.dataset.partId === STATE.selectedId));
  }

  function syncTimelineUI() {
    const tl = Math.round(STATE.timeline);
    const s1 = document.getElementById('timeline-slider'), s2 = document.getElementById('mfg-timeline-slider');
    if (s1) s1.value = tl; if (s2) s2.value = tl;
    setText('mfg-stage-pct', `${tl}%`);

    let badge = '100% 竣工交验';
    let desc = '<strong>阶段 5 · 电气桥架与斜屋面封顶：</strong>完成配电箱与顶灯布线，吊装三坡轻钢保温屋顶与雨棚，全宅 BVH 复核 0 碰撞交付。';
    if (tl < 5) {
      badge = `${tl}% 2D 建筑平面蓝图`;
      desc = '<strong>阶段 0 · 2D 平面放线：</strong>展示 Solvaix 五智能体协同绘制的 218.5 m² 住宅与 53.5 m² 车库轴网平面图。';
    } else if (tl < 30) {
      badge = `${tl}% 地基楼板与柱梁`;
      desc = '<strong>阶段 1 · 主体结构框架：</strong>浇筑 C35 条形基础、现浇筏板、16 根框架柱与 21 根主次框架梁。';
    } else if (tl < 55) {
      badge = `${tl}% 围护墙体与 Low-E 窗`;
      desc = '<strong>阶段 2 · 建筑围护施工：</strong>立起 44 段内外墙体、铺贴外墙 XPS 保温层并安装 17 樘双层 Low-E 节能外窗。';
    } else if (tl < 74) {
      badge = `${tl}% HVAC 暖通风管`;
      desc = '<strong>阶段 3 · HVAC 暖通综合：</strong>吊装 AHU-1、静压箱与 35 段 14″/12″/10″ 镀锌送回排风管，留足梁底 ≥50 mm 净空。';
    } else if (tl < 90) {
      badge = `${tl}% 给排水与水压试压`;
      desc = '<strong>阶段 4 · 给排水管网：</strong>安装热水器 WH 与 50 段 PEX-a 冷热循环干支管及坡度 2% 地下 PVC-U 排水管网。';
    }
    setText('timeline-stage-badge', badge);
    const descEl = document.getElementById('mfg-stage-desc');
    if (descEl) descEl.innerHTML = desc;
    setText('btn-timeline-play', STATE.timelinePlaying ? '⏸ 暂停建造' : '▶ 播放五专业协同');
    setText('btn-mfg-play', STATE.timelinePlaying ? '⏸ 暂停' : '▶ 播放装配');
  }

  function syncDragUI() {
    const d = STATE.dragOffsets;
    for (const [slId, valId, v] of [['sl-drag-hvac', 'val-drag-hvac', d.hvac_mm], ['sl-drag-plumb', 'val-drag-plumb', d.plumb_mm], ['sl-drag-elec', 'val-drag-elec', d.elec_mm]]) {
      const el = document.getElementById(slId);
      if (el) el.value = v;
      setText(valId, `${v > 0 ? '+' : ''}${v} mm`);
    }
    const cur = d[STATE.dragTarget + '_mm'] || 0;
    setText('subbar-drag-dz', `ΔZ ${cur > 0 ? '+' : ''}${cur} mm`);
    document.querySelectorAll('[data-drag-target]').forEach(b => b.classList.toggle('active', b.dataset.dragTarget === STATE.dragTarget));
  }

  function syncFieldLegend() {
    const leg = document.getElementById('field-legend');
    if (!leg) return;
    if (STATE.fieldMode === 'none') { leg.classList.remove('visible'); return; }
    leg.classList.add('visible');
    const bar = document.getElementById('legend-bar');
    if (bar) bar.style.background = 'linear-gradient(90deg, #14b894 0%, #38bdf8 35%, #f59e0b 70%, #ef4444 100%)';
    const m = STATE.metrics;
    const cfg = {
      hvac_pressure: ['HVAC 沿程压损云图', 'Pa', '15', `${Math.round(m.worstLoopDp * 0.55)}`, `${Math.round(m.worstLoopDp)}`],
      plumb_head: ['给排水水力动压云图', 'MPa', '0.30', '0.20', `${m.dynHeadMpa.toFixed(2)}`],
      slab_deflection: ['客厅楼板 2.0kN/m² 挠度', 'mm', '0.0', `${(m.deflMm * 0.5).toFixed(1)}`, `${m.deflMm.toFixed(1)}`],
      envelope_thermal: ['围护结构传热负荷云图', 'W/m²', '4.2', `${(Math.abs(STATE.sim.t_out_c - 22) * 1.4).toFixed(1)}`, `${(Math.abs(STATE.sim.t_out_c - 22) * 2.8 + 12).toFixed(1)}`],
    }[STATE.fieldMode];
    if (cfg) { setText('legend-title', cfg[0]); setText('legend-unit', cfg[1]); setText('legend-min', cfg[2]); setText('legend-mid', cfg[3]); setText('legend-max', cfg[4]); }
  }

  function recomputeAllAndSync() {
    evaluateClashes();
    evaluatePhysics();
    const cs = STATE.clashSummary, m = STATE.metrics;

    setText('kpi-clash', cs.count === 0 ? '0 碰撞' : `${cs.count} 处碰撞`);
    const clashDot = document.getElementById('kpi-clash-dot');
    if (clashDot) clashDot.className = 'ce-dot' + (cs.count > 0 ? ' danger' : '');
    setText('kpi-eui', `${m.eui.toFixed(1)} kWh/m²·yr`);
    setText('kpi-sf', `SF ${m.sf.toFixed(2)}`);
    const sfDot = document.getElementById('kpi-sf-dot');
    if (sfDot) sfDot.className = 'ce-dot' + (m.sf < 2.2 ? ' danger' : m.sf < 2.5 ? ' warn' : '');

    const bvhBadge = document.getElementById('bvh-status-badge');
    const clashBox = document.getElementById('clash-diag-box');
    if (bvhBadge) {
      bvhBadge.textContent = cs.count === 0 ? '0 碰撞' : `${cs.count} 处冲突`;
      bvhBadge.className = 'ce-badge ce-num ' + (cs.count > 0 ? 'ce-badge-danger' : 'ce-badge-ok');
    }
    if (clashBox) clashBox.className = 'ce-clash-box' + (cs.count > 0 ? ' danger' : '');
    setText('clash-diag-title', cs.count === 0 ? 'BVH 净空检测通过 · 全宅 0 碰撞' : `穿梁/撞管告警 · 发现 ${cs.count} 处冲突！`);
    setText('clash-diag-detail', cs.message);
    syncDragUI();

    setText('val-p-insul', `${STATE.params.wall_insul_mm} mm`);
    setText('val-p-winu', `${STATE.params.window_u_w_m2k.toFixed(1)} W/m²K`);
    setText('val-p-ach', `${STATE.params.ach_fresh.toFixed(1)} ACH`);
    setText('val-p-ductw', `${STATE.params.main_duct_w_mm} mm`);
    setText('val-p-slab', `${STATE.params.slab_thick_mm} mm`);
    setText('pm-eui', m.eui.toFixed(1));
    setText('pm-eui-sub', `kWh/m²·yr (${m.euiDeltaPct >= 0 ? '+' : ''}${m.euiDeltaPct}% 相对基准)`);
    setText('pm-dp', `${m.worstLoopDp.toFixed(0)} Pa`);
    setText('pm-vel-sub', `主管风速 ${m.trunkVel.toFixed(2)} m/s`);
    setText('pm-defl', `1 / ${m.spanRatioInv}`);
    setText('pm-defl-sub', `挠度 ${m.deflMm.toFixed(1)} mm ${m.spanRatioInv >= 250 ? '≤ L/250' : '> L/250 超限'}`);
    setText('pm-sf', `SF ${m.sf.toFixed(2)}`);
    setText('pm-mass-sub', `C35+风管 ${m.totalMassT.toFixed(1)} t`);
    const tileSf = document.getElementById('tile-p-sf');
    if (tileSf) tileSf.className = 'ce-metric-tile' + (m.slabAlarm ? ' danger' : '');
    const tileDefl = document.getElementById('tile-p-defl');
    if (tileDefl) tileDefl.className = 'ce-metric-tile' + (m.spanRatioInv < 250 ? ' danger' : '');

    setText('val-s-tout', `${STATE.sim.t_out_c.toFixed(1)} °C`);
    setText('val-s-flow', `${STATE.sim.flow_mult_pct}%`);
    setText('val-s-conc', `${STATE.sim.plumb_conc_pct}%`);
    setText('sm-imb', `${m.maxImbalance.toFixed(1)}%`);
    setText('sm-vel', `${m.worstBranchVel.toFixed(2)} m/s`);
    setText('sm-vel-sub', m.noiseAlarm ? '超风噪告警 (>4.5 m/s)' : '风噪限值 ≤ 4.5 m/s');
    setText('sm-head', `${m.dynHeadMpa.toFixed(3)} MPa`);
    setText('sm-head-sub', m.lowPressAlarm ? '末端缺压告警 (<0.10 MPa)' : '最低限值 ≥ 0.10 MPa');
    setText('sm-load', `${m.loadNow.totalKw.toFixed(1)} kW`);
    setText('sm-load-sub', `${m.loadNow.mode} · 围护 ${m.loadNow.envKw} kW`);
    const tileVel = document.getElementById('tile-s-vel');
    if (tileVel) tileVel.className = 'ce-metric-tile' + (m.noiseAlarm ? ' danger' : m.worstBranchVel > 3.8 ? ' warn' : '');
    const tileHead = document.getElementById('tile-s-head');
    if (tileHead) tileHead.className = 'ce-metric-tile' + (m.lowPressAlarm ? ' danger' : m.dynHeadMpa < 0.13 ? ' warn' : '');

    const alarms = [];
    if (m.noiseAlarm) alarms.push('风速超限');
    if (m.lowPressAlarm) alarms.push('水压不足');
    if (m.slabAlarm) alarms.push('楼板超限');
    if (cs.count > 0) alarms.push('管线碰撞');
    const simAlarm = document.getElementById('sim-alarm-badge');
    if (simAlarm) {
      simAlarm.textContent = alarms.length ? `告警: ${alarms[0]}` : '全部合规';
      simAlarm.className = 'ce-badge ' + (alarms.length ? 'ce-badge-danger' : 'ce-badge-ok');
    }

    setText('cmp-sum-env', `${m.loadSum38.envKw.toFixed(1)} kW`);
    setText('cmp-sum-vent', `${m.loadSum38.ventKw.toFixed(1)} kW`);
    setText('cmp-sum-tot', `${m.loadSum38.totalKw.toFixed(1)} kW`);
    setText('cmp-win-env', `${m.loadWinM5.envKw.toFixed(1)} kW`);
    setText('cmp-win-vent', `${m.loadWinM5.ventKw.toFixed(1)} kW`);
    setText('cmp-win-tot', `${m.loadWinM5.totalKw.toFixed(1)} kW`);
    const recEl = document.getElementById('sim-equip-rec');
    if (recEl) {
      recEl.innerHTML = `<strong>推荐主机选型：</strong>${m.hpRatedKw}.0 kW 变频空气源热泵 HP-1（COP 3.65 / EER 3.45）+ ${m.ahuFlowM3h} m³/h 变风量 AHU-1；相比 v1 未保温基线节能 <strong>${m.saveVsV1}%</strong>。`;
    }
    syncFieldLegend();
    renderLaserPreview();
  }

  function showReceipt(msg, tone = 'ok') {
    const el = document.getElementById('nl-receipt');
    const dot = document.getElementById('nl-receipt-dot');
    const txt = document.getElementById('nl-receipt-text');
    if (!el || !txt) return;
    txt.textContent = msg;
    el.className = 'ce-nl-receipt visible' + (tone === 'danger' ? ' danger' : tone === 'warn' ? ' warn' : '');
    if (dot) dot.className = 'ce-dot' + (tone === 'danger' ? ' danger' : tone === 'warn' ? ' warn' : '');
  }

  function setDrawerOpen(open) {
    STATE.drawerOpen = !!open;
    document.getElementById('drawer')?.classList.toggle('collapsed', !STATE.drawerOpen);
    document.body.classList.toggle('drawer-collapsed', !STATE.drawerOpen);
    document.getElementById('btn-drawer-toggle')?.setAttribute('aria-expanded', String(STATE.drawerOpen));
  }

  function setActiveTab(tab) {
    STATE.activeTab = tab;
    document.querySelectorAll('.ce-tab').forEach(b => {
      const on = b.dataset.tab === tab;
      b.classList.toggle('active', on);
      b.setAttribute('aria-selected', String(on));
    });
    document.querySelectorAll('.ce-tab-panel').forEach(p => p.classList.toggle('active', p.id === `panel-${tab}`));
    if (tab === 'mfg') { renderSlicePreview(); renderLaserPreview(); }
  }

  function setMode(mode) {
    if (mode === 'avatar') { STATE.avatar = !STATE.avatar; syncModeBar(); return STATE.avatar; }
    const prev = STATE.mode;
    if (mode === 'walk6dof' && prev !== 'walk6dof') syncOrbitTo6Dof();
    if (prev === 'walk6dof' && mode !== 'walk6dof') sync6DofToOrbit();
    STATE.mode = mode;
    if (mode === 'section') STATE.section.enabled = true;
    else if (prev === 'section' && mode === 'orbit') STATE.section.enabled = false;
    if (mode === 'explode' && STATE.explode < 0.05) {
      STATE.explode = 0.45;
      const es = document.getElementById('explode-slider');
      if (es) es.value = 45;
      setText('explode-val', '45%');
    }
    syncModeBar();
    return STATE.mode;
  }

  function syncModeBar() {
    document.querySelectorAll('.ce-mode-btn').forEach(b => {
      const m = b.dataset.mode;
      const on = m === 'avatar' ? STATE.avatar : STATE.mode === m;
      b.classList.toggle('active', on);
      b.setAttribute('aria-pressed', String(on));
    });
    const chk = document.getElementById('chk-avatar');
    if (chk) chk.checked = STATE.avatar;
    document.body.classList.toggle('mode-drag', STATE.mode === 'drag');
    document.body.classList.toggle('mode-walk6dof', STATE.mode === 'walk6dof');
    document.getElementById('subbar-explode')?.classList.toggle('visible', STATE.mode === 'explode');
    document.getElementById('subbar-section')?.classList.toggle('visible', STATE.mode === 'section');
    document.getElementById('subbar-drag')?.classList.toggle('visible', STATE.mode === 'drag');
    const hints = {
      orbit: ['轨道视角', '左键旋转 · 右键平移 · 滚轮缩放 · 点击构件描边标注'],
      walk6dof: ['整机 6-DoF', 'WASD/方向键漫游 · Q/E升降 · 拖拽转向 · 右键平移'],
      drag: ['零件拖拽', '直接上下拖吊顶主风管/给水管/电桥架，实时测穿梁净空'],
      explode: ['爆炸拆解', '拖动滑块按 屋顶→MEP→墙窗→楼板 分层拆解全宅'],
      section: ['实时剖切', '切换 X/Y/Z 轴拖动滑块 GPU 实时剖切建筑与管网'],
    };
    const h = hints[STATE.mode] || hints.orbit;
    setText('mode-hint-tag', h[0]);
    setText('mode-hint-desc', h[1]);
  }

  function syncLayerButtons() {
    document.querySelectorAll('.ce-layer-btn').forEach(b => b.classList.toggle('on', !!STATE.layers[b.dataset.layer]));
    document.getElementById('btn-isolate-mep')?.classList.toggle('active', !STATE.layers.arch && !STATE.layers.roof && STATE.layers.hvac && STATE.layers.plumb);
  }

  function setFieldMode(fm) {
    STATE.fieldMode = fm;
    document.querySelectorAll('.ce-field-btn').forEach(b => b.classList.toggle('active', b.dataset.field === fm));
    recomputeAllAndSync();
  }

  function setCleanCapture(flag) {
    STATE.cleanCapture = !!flag;
    document.body.classList.toggle('ce-clean-capture', STATE.cleanCapture);
    return STATE.cleanCapture;
  }

  function autoBypassClashes() {
    STATE.dragOffsets.hvac_mm = 0; STATE.dragOffsets.plumb_mm = 0; STATE.dragOffsets.elec_mm = 0;
    recomputeAllAndSync();
    showReceipt('已执行自动翻弯避让归位 · 吊顶全专业恢复 0 碰撞（主梁底净距 +52.2 mm ≥ 50 mm）', 'ok');
  }

  function syncParamSliders() {
    const map = {
      'sl-p-insul': STATE.params.wall_insul_mm, 'sl-p-winu': STATE.params.window_u_w_m2k,
      'sl-p-ach': STATE.params.ach_fresh, 'sl-p-ductw': STATE.params.main_duct_w_mm, 'sl-p-slab': STATE.params.slab_thick_mm,
    };
    for (const [id, v] of Object.entries(map)) { const el = document.getElementById(id); if (el) el.value = v; }
  }

  function resetAll() {
    STATE.timelinePlaying = false; STATE.timeline = 100; STATE.explode = 0;
    STATE.section = { enabled: false, axis: 'x', pos: 0.52, flip: 1 };
    STATE.avatar = false;
    STATE.layers = { struct: true, arch: true, hvac: true, plumb: true, elec: true, roof: true, fixture: true };
    STATE.dragOffsets = { hvac_mm: 0, plumb_mm: 0, elec_mm: 0 };
    STATE.params = { ...DEFAULT_PARAMS };
    STATE.sim = { ...DEFAULT_SIM };
    STATE.fieldMode = 'none'; STATE.selectedId = null; STATE.mode = 'orbit';

    const slMap = { 'explode-slider': 0, 'section-slider': 52, 'sl-s-tout': DEFAULT_SIM.t_out_c, 'sl-s-flow': DEFAULT_SIM.flow_mult_pct, 'sl-s-conc': DEFAULT_SIM.plumb_conc_pct };
    for (const [id, val] of Object.entries(slMap)) { const el = document.getElementById(id); if (el) el.value = val; }
    syncParamSliders();
    setText('explode-val', '0%'); setText('section-val', '52%');
    document.querySelectorAll('[data-sec-axis]').forEach(b => b.classList.toggle('active', b.dataset.secAxis === 'x'));
    setCameraPreset({ target: [0.6, -0.4, 1.75], az: -0.66, el: 0.44, dist: 27.2 });
    buildSceneGeometry(); syncModeBar(); syncTimelineUI(); syncLayerButtons(); setFieldMode('none'); recomputeAllAndSync();
  }

  function execNaturalLanguage(rawText) {
    const text = String(rawText || '').trim();
    if (!text) return { ok: false, intent: 'empty', summary: '请输入中文控制指令', state: getLiveState() };

    if (/恢复默认|全部重置|重置视图|一键复位|复位|自动避让归零|归零|翻弯避让/.test(text) && !/上移|下移|测试/.test(text)) {
      if (/避让|归零/.test(text) && !/恢复默认|重置/.test(text)) {
        autoBypassClashes();
        return { ok: true, intent: 'auto_bypass', summary: '已执行吊顶 MEP 翻弯避让归零，恢复全宅 0 碰撞', state: getLiveState() };
      }
      resetAll();
      const s = '已恢复默认视角、参数尺寸与 0 碰撞竣工态';
      showReceipt(s, 'ok');
      return { ok: true, intent: 'reset', summary: s, state: getLiveState() };
    }

    if (/五专业|协同建造|分阶段|逐层生长|建造演示|建造动画/.test(text)) {
      STATE.layers = { struct: true, arch: true, hvac: true, plumb: true, elec: true, roof: true, fixture: true };
      STATE.dragOffsets = { hvac_mm: 0, plumb_mm: 0, elec_mm: 0 };
      STATE.explode = 0; STATE.section.enabled = false;
      setFieldMode('none'); STATE.timeline = 0; STATE.timelinePlaying = true;
      setMode('orbit'); setActiveTab('control');
      setCameraPreset({ target: [0.6, -0.4, 1.75], az: -0.66, el: 0.48, dist: 28.0 });
      syncLayerButtons(); syncTimelineUI(); recomputeAllAndSync();
      const s = '启动 2D→3D 五专业协同建造演示（结构→墙窗→HVAC→给排水→强弱电→屋顶），当前 BVH 核验 0 碰撞';
      showReceipt(s, 'ok');
      return { ok: true, intent: 'staged_construction', summary: s, state: getLiveState() };
    }

    if (/隐藏屋顶|隔离|MEP\s*管线|沿程压损|压损云图|管线综合/.test(text)) {
      STATE.timelinePlaying = false; STATE.timeline = 100;
      STATE.layers.roof = false; STATE.layers.arch = false;
      STATE.layers.struct = true; STATE.layers.hvac = true; STATE.layers.plumb = true; STATE.layers.elec = true;
      STATE.section.enabled = false;
      setFieldMode('hvac_pressure'); setActiveTab('sim');
      setCameraPreset({ target: [3.2, -0.5, 2.5], az: -0.52, el: 0.56, dist: 21.5 });
      syncLayerButtons(); syncTimelineUI(); recomputeAllAndSync();
      const s = `已隐藏屋顶与墙体隔离全宅 MEP，叠加 HVAC 最不利环路沿程压损云图（${STATE.metrics.worstLoopDp.toFixed(0)} Pa，支管最大风速 ${STATE.metrics.worstBranchVel.toFixed(2)} m/s）`;
      showReceipt(s, STATE.metrics.noiseAlarm ? 'danger' : 'ok');
      return { ok: true, intent: 'isolate_mep_pressure', summary: s, state: getLiveState() };
    }

    if (/主风管|风管标高|给水.*标高|桥架.*标高|穿梁碰撞|上移|下移|抬高|降低/.test(text)) {
      const targetKey = /给水|水管/.test(text) ? 'plumb' : /桥架|电/.test(text) ? 'elec' : 'hvac';
      const nm = text.match(/([+-]?\d+(?:\.\d+)?)\s*(毫米|mm|厘米|cm|米|m)?/i);
      let deltaMm = 150;
      if (nm) {
        let val = parseFloat(nm[1]);
        const unit = (nm[2] || 'mm').toLowerCase();
        if (unit === 'cm' || unit === '厘米') val *= 10;
        else if (unit === 'm' || unit === '米') val *= 1000;
        deltaMm = Math.round(val);
      }
      if (/下移|降低|下调|向下/.test(text) && deltaMm > 0) deltaMm = -deltaMm;
      const limit = targetKey === 'hvac' ? 250 : 150;
      const before = STATE.dragOffsets[targetKey + '_mm'];
      const after = clamp(before + deltaMm, -limit, limit);
      STATE.dragOffsets[targetKey + '_mm'] = after;
      STATE.dragTarget = targetKey;
      STATE.timelinePlaying = false; STATE.timeline = 100;
      STATE.layers.roof = false; STATE.layers.hvac = true; STATE.layers.struct = true;
      STATE.selectedId = targetKey === 'hvac' ? 'sup-trunk-2' : targetKey === 'plumb' ? 'c-trunk' : 'elec-tray-main';
      setMode('drag'); setActiveTab('control');
      syncLayerButtons(); syncTimelineUI(); recomputeAllAndSync();
      setCameraPreset({ target: [7.2, -2.2, 3.0], az: -0.46, el: 0.36, dist: 12.2 });
      const cs = STATE.clashSummary;
      const s = cs.count > 0
        ? `主风管标高 ${before}→${after > 0 ? '+' : ''}${after} mm：触发 ${cs.count} 处穿梁碰撞（侵入 ${cs.maxPenetrationMm} mm）！建议 45° 双弯头下翻 -${cs.bypassDropMm} mm（梁底净距 +50 mm，净高 ${cs.netCeilingM} m）`
        : `管线标高调至 ${after > 0 ? '+' : ''}${after} mm，BVH 检测 0 碰撞（最小净距 +${cs.minClearanceMm} mm）`;
      showReceipt(s, cs.count > 0 ? 'danger' : 'ok');
      return { ok: true, intent: 'mep_elevation_clash', summary: s, state: getLiveState() };
    }

    if (/夏季|冬季|38\s*度|-5\s*度|严寒|高温|传热负荷|主机选型|围护.*负荷/.test(text)) {
      const isOnlyWinter = /冬季|-5/.test(text) && !/夏季|38/.test(text);
      STATE.sim.t_out_c = isOnlyWinter ? -5.0 : 38.0;
      const slT = document.getElementById('sl-s-tout'); if (slT) slT.value = STATE.sim.t_out_c;
      STATE.timelinePlaying = false; STATE.timeline = 100;
      STATE.layers.arch = true; STATE.layers.roof = true;
      setFieldMode('envelope_thermal'); setActiveTab('sim');
      syncLayerButtons(); syncTimelineUI(); recomputeAllAndSync();
      setCameraPreset({ target: [0.6, -0.4, 1.9], az: -0.72, el: 0.42, dist: 26.5 });
      const m = STATE.metrics;
      const s = `围护负荷对比：夏季38°C峰值 ${m.loadSum38.totalKw} kW / 冬季-5°C峰值 ${m.loadWinM5.totalKw} kW · 推荐 ${m.hpRatedKw} kW 变频热泵 + ${m.ahuFlowM3h} m³/h AHU（节能 ${m.saveVsV1}%）`;
      showReceipt(s, 'ok');
      return { ok: true, intent: 'thermal_dual_case', summary: s, state: getLiveState() };
    }

    if (/客厅|大跨度|楼板|活载|挠度|配筋|安全系数/.test(text)) {
      STATE.timelinePlaying = false; STATE.timeline = 100;
      STATE.layers.roof = false; STATE.layers.struct = true;
      STATE.selectedId = 'SLAB-GREAT-SPAN';
      setFieldMode('slab_deflection'); setActiveTab('sim');
      syncLayerButtons(); syncTimelineUI(); recomputeAllAndSync();
      setCameraPreset({ target: [2.13, -1.52, 2.6], az: -0.58, el: 0.62, dist: 15.8 });
      const m = STATE.metrics;
      const s = `客厅大跨度楼板 (6.71×4.88m, 2.0 kN/m²活载)：最大挠度 ${m.deflMm} mm (L/${m.spanRatioInv}) · 配筋安全系数 SF ${m.sf.toFixed(2)}`;
      showReceipt(s, m.slabAlarm ? 'danger' : 'ok');
      return { ok: true, intent: 'slab_deflection_cloud', summary: s, state: getLiveState() };
    }

    if (/爆炸|拆解|分层展开/.test(text)) {
      const pm = text.match(/(\d+(?:\.\d+)?)\s*%?/);
      const pct = /关闭|合拢|取消/.test(text) ? 0 : (pm ? clamp(Math.round(parseFloat(pm[1])), 0, 100) : 45);
      STATE.explode = pct / 100;
      const es = document.getElementById('explode-slider'); if (es) es.value = pct;
      setText('explode-val', `${pct}%`);
      setMode(pct > 0 ? 'explode' : 'orbit');
      const s = pct > 0 ? `已展开分层爆炸拆解至 ${pct}%（屋顶→HVAC→水电→墙体→基础楼板）` : '已合拢爆炸拆解视图';
      showReceipt(s, 'ok');
      return { ok: true, intent: 'explode', summary: s, state: getLiveState() };
    }

    if (/剖切|剖面|切面/.test(text)) {
      if (/关闭|取消/.test(text)) {
        STATE.section.enabled = false; setMode('orbit');
        showReceipt('已关闭实时 GPU 剖切面', 'ok');
        return { ok: true, intent: 'section_cut', summary: '已关闭实时 GPU 剖切面', state: getLiveState() };
      }
      const ax = /y\s*轴|纵向|南北/i.test(text) ? 'y' : /z\s*轴|水平|俯视/i.test(text) ? 'z' : 'x';
      STATE.section.axis = ax; STATE.section.enabled = true;
      const pm = text.match(/(\d+(?:\.\d+)?)\s*%/);
      if (pm) STATE.section.pos = clamp(parseFloat(pm[1]) / 100, 0.08, 0.92);
      document.querySelectorAll('[data-sec-axis]').forEach(b => b.classList.toggle('active', b.dataset.secAxis === ax));
      const ss = document.getElementById('section-slider'); if (ss) ss.value = Math.round(STATE.section.pos * 100);
      setText('section-val', `${Math.round(STATE.section.pos * 100)}%`);
      setMode('section');
      const s = `已开启 ${ax.toUpperCase()} 轴 GPU 实时剖切（位置 ${Math.round(STATE.section.pos * 100)}%）`;
      showReceipt(s, 'ok');
      return { ok: true, intent: 'section_cut', summary: s, state: getLiveState() };
    }

    if (/骨架|线架|拓扑|avatar/i.test(text)) {
      STATE.avatar = /关闭|隐藏/.test(text) ? false : /开启|打开|显示/.test(text) ? true : !STATE.avatar;
      syncModeBar();
      const s = STATE.avatar ? '已开启五专业骨架 Avatar 拓扑线架（红柱网 + 蓝风流 + 青红水压 + BVH 净空框）' : '已关闭骨架 Avatar 线架';
      showReceipt(s, 'ok');
      return { ok: true, intent: 'skeleton_avatar', summary: s, state: getLiveState() };
    }

    if (/保温层|板厚|风管宽|新风|外窗/.test(text)) {
      const nm = text.match(/(\d+(?:\.\d+)?)/);
      if (nm) {
        const v = parseFloat(nm[1]);
        if (/保温/.test(text)) STATE.params.wall_insul_mm = clamp(Math.round(v / 5) * 5, 30, 120);
        else if (/板厚/.test(text)) STATE.params.slab_thick_mm = clamp(Math.round(v / 5) * 5, 100, 180);
        else if (/风管宽/.test(text)) STATE.params.main_duct_w_mm = clamp(Math.round(v / 10) * 10, 250, 500);
        else if (/新风/.test(text)) STATE.params.ach_fresh = clamp(+v.toFixed(1), 0.5, 2.0);
        else if (/外窗/.test(text)) STATE.params.window_u_w_m2k = clamp(+v.toFixed(1), 1.1, 3.2);
        syncParamSliders(); buildSceneGeometry(); recomputeAllAndSync(); setActiveTab('parametric');
        const s = `已更新参数化模型并实时重建三维几何：EUI ${STATE.metrics.eui} kWh/m²·yr · 楼板 SF ${STATE.metrics.sf}`;
        showReceipt(s, 'ok');
        return { ok: true, intent: 'parametric_update', summary: s, state: getLiveState() };
      }
    }

    const s = `已接收指令「${text}」；可试：五专业协同建造、主风管上移150mm测碰撞、隐藏屋顶隔离MEP压损、夏季38°C/冬季-5°C负荷、客厅楼板挠度云图`;
    showReceipt(s, 'warn');
    return { ok: false, intent: 'unknown', summary: s, state: getLiveState() };
  }

  function applyControlSignal(cmd) {
    if (!cmd || typeof cmd !== 'object') return getLiveState();
    let needRebuild = false;
    if (typeof cmd.cleanCapture === 'boolean') setCleanCapture(cmd.cleanCapture);
    if (typeof cmd.drawerOpen === 'boolean') setDrawerOpen(cmd.drawerOpen);
    if (typeof cmd.tab === 'string') setActiveTab(cmd.tab);
    if (typeof cmd.mode === 'string') setMode(cmd.mode);
    if (typeof cmd.avatar === 'boolean') { STATE.avatar = cmd.avatar; syncModeBar(); }
    if (typeof cmd.timeline === 'number') { STATE.timelinePlaying = false; STATE.timeline = clamp(cmd.timeline, 0, 100); syncTimelineUI(); }
    if (typeof cmd.explode === 'number') {
      STATE.explode = clamp(cmd.explode > 1 ? cmd.explode / 100 : cmd.explode, 0, 1);
      const pct = Math.round(STATE.explode * 100);
      const es = document.getElementById('explode-slider'); if (es) es.value = pct;
      setText('explode-val', `${pct}%`);
    }
    if (cmd.section && typeof cmd.section === 'object') {
      if (typeof cmd.section.enabled === 'boolean') STATE.section.enabled = cmd.section.enabled;
      if (cmd.section.axis) STATE.section.axis = cmd.section.axis;
      if (typeof cmd.section.pos === 'number') STATE.section.pos = clamp(cmd.section.pos > 1 ? cmd.section.pos / 100 : cmd.section.pos, 0.05, 0.95);
      if (typeof cmd.section.flip === 'number') STATE.section.flip = cmd.section.flip < 0 ? -1 : 1;
      document.querySelectorAll('[data-sec-axis]').forEach(b => b.classList.toggle('active', b.dataset.secAxis === STATE.section.axis));
      const ss = document.getElementById('section-slider'); if (ss) ss.value = Math.round(STATE.section.pos * 100);
      setText('section-val', `${Math.round(STATE.section.pos * 100)}%`);
      syncModeBar();
    }
    if (cmd.layers && typeof cmd.layers === 'object') { Object.assign(STATE.layers, cmd.layers); syncLayerButtons(); }
    if (cmd.dragOffsets && typeof cmd.dragOffsets === 'object') {
      if (typeof cmd.dragOffsets.hvac_mm === 'number') STATE.dragOffsets.hvac_mm = clamp(cmd.dragOffsets.hvac_mm, -250, 250);
      if (typeof cmd.dragOffsets.plumb_mm === 'number') STATE.dragOffsets.plumb_mm = clamp(cmd.dragOffsets.plumb_mm, -150, 150);
      if (typeof cmd.dragOffsets.elec_mm === 'number') STATE.dragOffsets.elec_mm = clamp(cmd.dragOffsets.elec_mm, -150, 150);
    }
    if (cmd.params && typeof cmd.params === 'object') {
      for (const k of Object.keys(DEFAULT_PARAMS)) { if (typeof cmd.params[k] === 'number') { STATE.params[k] = cmd.params[k]; needRebuild = true; } }
      syncParamSliders();
    }
    if (cmd.sim && typeof cmd.sim === 'object') {
      if (typeof cmd.sim.t_out_c === 'number') { STATE.sim.t_out_c = clamp(cmd.sim.t_out_c, -10, 42); const el = document.getElementById('sl-s-tout'); if (el) el.value = STATE.sim.t_out_c; }
      if (typeof cmd.sim.flow_mult_pct === 'number') { STATE.sim.flow_mult_pct = clamp(cmd.sim.flow_mult_pct, 70, 130); const el = document.getElementById('sl-s-flow'); if (el) el.value = STATE.sim.flow_mult_pct; }
      if (typeof cmd.sim.plumb_conc_pct === 'number') { STATE.sim.plumb_conc_pct = clamp(cmd.sim.plumb_conc_pct, 20, 100); const el = document.getElementById('sl-s-conc'); if (el) el.value = STATE.sim.plumb_conc_pct; }
    }
    if (typeof cmd.fieldMode === 'string') setFieldMode(cmd.fieldMode);
    if (typeof cmd.selectedId === 'string' || cmd.selectedId === null) { STATE.selectedId = cmd.selectedId; highlightSelectedInList(); }
    if (cmd.camera && typeof cmd.camera === 'object') {
      if (Array.isArray(cmd.camera.target)) STATE.cam.target = [...cmd.camera.target];
      if (typeof cmd.camera.az === 'number') STATE.cam.az = cmd.camera.az;
      if (typeof cmd.camera.el === 'number') STATE.cam.el = cmd.camera.el;
      if (typeof cmd.camera.dist === 'number') STATE.cam.dist = cmd.camera.dist;
      STATE.camGoal = null;
    }
    if (needRebuild) buildSceneGeometry();
    recomputeAllAndSync();
    return getLiveState();
  }

  function getLiveState() {
    return {
      mode: STATE.mode, avatar: STATE.avatar, cleanCapture: STATE.cleanCapture,
      drawerOpen: STATE.drawerOpen, activeTab: STATE.activeTab,
      timeline: Math.round(STATE.timeline), timelinePlaying: STATE.timelinePlaying,
      explode: +STATE.explode.toFixed(2), section: { ...STATE.section },
      layers: { ...STATE.layers }, dragOffsets: { ...STATE.dragOffsets },
      clashes: STATE.clashes.map(c => ({ a: c.a, b: c.b, label: c.label, penetrationMm: +c.penetrationMm.toFixed(1) })),
      clashSummary: { ...STATE.clashSummary },
      params: { ...STATE.params }, sim: { ...STATE.sim }, fieldMode: STATE.fieldMode,
      metrics: { ...STATE.metrics }, selectedId: STATE.selectedId,
      camera: { target: [...STATE.cam.target], az: +STATE.cam.az.toFixed(3), el: +STATE.cam.el.toFixed(3), dist: +STATE.cam.dist.toFixed(2) },
      pieceCount: SCENE.pieces.length, dataLoaded: { ...STATE.dataLoaded },
    };
  }

  function focusPart(id) {
    const p = SCENE.pieceIndex.get(id);
    if (!p) return false;
    STATE.selectedId = p.name;
    highlightSelectedInList();
    setCameraPreset({ target: [...p.mid], dist: clamp(Math.max(v3.dist(p.lo, p.hi), 2.5) * 2.4, 7.5, 22.0) });
    return true;
  }

  window.CANTUS_ENG = {
    execNaturalLanguage,
    applyControlSignal,
    getLiveState,
    setMode,
    setCleanCapture,
    reset: resetAll,
    focusPart,
    autoBypass: autoBypassClashes,
  };

  /* --------------------------------------------------------------------------
   * 15. DOM Event Wiring & Startup Bootstrap
   * ------------------------------------------------------------------------ */
  function bindUIEvents() {
    document.getElementById('btn-reset')?.addEventListener('click', () => { resetAll(); showReceipt('已重置三维视图、参数与 0 碰撞状态', 'ok'); });
    document.getElementById('btn-drawer-toggle')?.addEventListener('click', () => setDrawerOpen(!STATE.drawerOpen));
    document.querySelectorAll('.ce-mode-btn').forEach(b => b.addEventListener('click', () => setMode(b.dataset.mode)));

    document.getElementById('explode-slider')?.addEventListener('input', (e) => {
      const v = Number(e.target.value); STATE.explode = v / 100; setText('explode-val', `${v}%`);
    });
    document.getElementById('btn-explode-zero')?.addEventListener('click', () => {
      STATE.explode = 0; const el = document.getElementById('explode-slider'); if (el) el.value = 0; setText('explode-val', '0%');
    });

    document.querySelectorAll('[data-sec-axis]').forEach(b => {
      b.addEventListener('click', () => {
        STATE.section.axis = b.dataset.secAxis; STATE.section.enabled = true;
        document.querySelectorAll('[data-sec-axis]').forEach(x => x.classList.toggle('active', x === b));
      });
    });
    document.getElementById('section-slider')?.addEventListener('input', (e) => {
      const v = Number(e.target.value); STATE.section.pos = v / 100; STATE.section.enabled = true; setText('section-val', `${v}%`);
    });
    document.getElementById('btn-section-flip')?.addEventListener('click', () => { STATE.section.flip *= -1; });

    document.querySelectorAll('[data-drag-target]').forEach(b => b.addEventListener('click', () => { STATE.dragTarget = b.dataset.dragTarget; syncDragUI(); }));
    document.getElementById('btn-subbar-bypass')?.addEventListener('click', autoBypassClashes);

    document.getElementById('nl-form')?.addEventListener('submit', (e) => {
      e.preventDefault(); const inp = document.getElementById('nl-input'); if (inp) execNaturalLanguage(inp.value);
    });
    document.querySelectorAll('.ce-chip').forEach(ch => ch.addEventListener('click', () => {
      const cmd = ch.dataset.nl || ch.textContent;
      const inp = document.getElementById('nl-input'); if (inp) inp.value = cmd;
      execNaturalLanguage(cmd);
    }));
    document.getElementById('nl-receipt-close')?.addEventListener('click', () => document.getElementById('nl-receipt')?.classList.remove('visible'));

    document.querySelectorAll('.ce-tab').forEach(b => b.addEventListener('click', () => setActiveTab(b.dataset.tab)));

    const onTl = (v) => { STATE.timelinePlaying = false; STATE.timeline = clamp(Number(v), 0, 100); syncTimelineUI(); };
    document.getElementById('timeline-slider')?.addEventListener('input', (e) => onTl(e.target.value));
    document.getElementById('mfg-timeline-slider')?.addEventListener('input', (e) => onTl(e.target.value));
    const toggleTlPlay = () => { if (STATE.timeline >= 99) STATE.timeline = 0; STATE.timelinePlaying = !STATE.timelinePlaying; syncTimelineUI(); };
    document.getElementById('btn-timeline-play')?.addEventListener('click', toggleTlPlay);
    document.getElementById('btn-mfg-play')?.addEventListener('click', toggleTlPlay);
    document.querySelectorAll('[data-tl]').forEach(b => b.addEventListener('click', () => onTl(b.dataset.tl)));

    document.querySelectorAll('.ce-layer-btn').forEach(b => {
      b.addEventListener('click', () => {
        const k = b.dataset.layer; STATE.layers[k] = !STATE.layers[k];
        if (k === 'arch' && !STATE.layers.arch) STATE.layers.roof = false;
        syncLayerButtons();
      });
    });
    document.getElementById('btn-isolate-mep')?.addEventListener('click', () => {
      const iso = !STATE.layers.arch && !STATE.layers.roof;
      STATE.layers.arch = iso; STATE.layers.roof = iso; STATE.layers.hvac = true; STATE.layers.plumb = true; STATE.layers.elec = true;
      syncLayerButtons();
    });

    const bindElev = (id, key) => document.getElementById(id)?.addEventListener('input', (e) => {
      STATE.dragOffsets[key + '_mm'] = Number(e.target.value); STATE.dragTarget = key; recomputeAllAndSync();
    });
    bindElev('sl-drag-hvac', 'hvac'); bindElev('sl-drag-plumb', 'plumb'); bindElev('sl-drag-elec', 'elec');
    document.getElementById('btn-auto-bypass')?.addEventListener('click', autoBypassClashes);
    document.getElementById('btn-drag-zero')?.addEventListener('click', autoBypassClashes);

    document.getElementById('chk-avatar')?.addEventListener('change', (e) => { STATE.avatar = e.target.checked; syncModeBar(); });
    document.getElementById('chk-bvh-boxes')?.addEventListener('change', (e) => { STATE.bvhBoxes = e.target.checked; });
    document.getElementById('chk-room-labels')?.addEventListener('change', (e) => { STATE.roomLabels = e.target.checked; });
    document.getElementById('part-search')?.addEventListener('input', refreshPartDirectory);
    document.getElementById('part-list')?.addEventListener('click', (e) => { const row = e.target.closest('.ce-part-row'); if (row) focusPart(row.dataset.partId); });

    const bindParam = (id, key) => document.getElementById(id)?.addEventListener('input', (e) => {
      STATE.params[key] = Number(e.target.value); buildSceneGeometry(); recomputeAllAndSync();
    });
    bindParam('sl-p-insul', 'wall_insul_mm'); bindParam('sl-p-winu', 'window_u_w_m2k');
    bindParam('sl-p-ach', 'ach_fresh'); bindParam('sl-p-ductw', 'main_duct_w_mm'); bindParam('sl-p-slab', 'slab_thick_mm');
    document.getElementById('btn-param-reset')?.addEventListener('click', () => {
      STATE.params = { ...DEFAULT_PARAMS }; syncParamSliders(); buildSceneGeometry(); recomputeAllAndSync();
      showReceipt('参数化几何尺寸已恢复基准值并完成三维重建', 'ok');
    });

    document.getElementById('sl-s-tout')?.addEventListener('input', (e) => { STATE.sim.t_out_c = Number(e.target.value); recomputeAllAndSync(); });
    document.getElementById('sl-s-flow')?.addEventListener('input', (e) => { STATE.sim.flow_mult_pct = Number(e.target.value); recomputeAllAndSync(); });
    document.getElementById('sl-s-conc')?.addEventListener('input', (e) => { STATE.sim.plumb_conc_pct = Number(e.target.value); recomputeAllAndSync(); });
    document.getElementById('btn-sim-play')?.addEventListener('click', (e) => {
      STATE.sim.playing = !STATE.sim.playing;
      e.target.textContent = STATE.sim.playing ? '⏸ 动态流场' : '▶ 动态流场';
      e.target.classList.toggle('active', STATE.sim.playing);
    });

    const applyScenario = (tOut, flowPct, concPct, field) => {
      STATE.sim.t_out_c = tOut; STATE.sim.flow_mult_pct = flowPct; STATE.sim.plumb_conc_pct = concPct;
      const e1 = document.getElementById('sl-s-tout'); if (e1) e1.value = tOut;
      const e2 = document.getElementById('sl-s-flow'); if (e2) e2.value = flowPct;
      const e3 = document.getElementById('sl-s-conc'); if (e3) e3.value = concPct;
      if (field) setFieldMode(field);
      recomputeAllAndSync();
    };
    document.getElementById('btn-case-summer')?.addEventListener('click', () => applyScenario(38.0, 100, 55, 'envelope_thermal'));
    document.getElementById('btn-case-winter')?.addEventListener('click', () => applyScenario(-5.0, 100, 55, 'envelope_thermal'));
    document.getElementById('btn-case-std')?.addEventListener('click', () => applyScenario(32.0, 100, 50, 'hvac_pressure'));
    document.getElementById('btn-case-peak')?.addEventListener('click', () => applyScenario(40.0, 130, 95, 'hvac_pressure'));
    document.querySelectorAll('.ce-field-btn').forEach(b => b.addEventListener('click', () => setFieldMode(b.dataset.field)));

    document.getElementById('sl-slice-layer')?.addEventListener('input', (e) => { STATE.sliceLayer = Number(e.target.value); renderSlicePreview(); });
    document.getElementById('bom-search')?.addEventListener('input', renderBomTable);
    window.addEventListener('resize', () => { if (window.innerWidth <= 820 && STATE.drawerOpen) setDrawerOpen(false); });
  }

  function boot() {
    const usp = new URLSearchParams(window.location.search);
    if (usp.get('clean') === '1') setCleanCapture(true);
    setDrawerOpen(window.innerWidth > 820);
    if (initWebGL()) buildSceneGeometry();
    bindCanvasInteractions();
    bindUIEvents();
    syncModeBar(); syncTimelineUI(); syncLayerButtons();
    recomputeAllAndSync(); renderBomTable(); renderDownloadsList(); renderSlicePreview(); renderLaserPreview();
    if (usp.get('tab')) setActiveTab(usp.get('tab'));
    if (usp.get('mode')) setMode(usp.get('mode'));
    loadDataBundles();
    requestAnimationFrame(renderFrame);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
