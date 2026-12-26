import * as T from '../assets/vendor/three.module.js?v=20261226';

const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

function sampleColormap(t, stops) {
  t = clamp(t, 0, 1);
  for (let i = 0; i < stops.length - 1; i++) {
    const [a, ca] = stops[i];
    const [b, cb] = stops[i + 1];
    if (t <= b) {
      const f = (t - a) / Math.max(1e-6, b - a);
      return [
        Math.round(ca[0] + (cb[0] - ca[0]) * f),
        Math.round(ca[1] + (cb[1] - ca[1]) * f),
        Math.round(ca[2] + (cb[2] - ca[2]) * f),
      ];
    }
  }
  return stops[stops.length - 1][1];
}

const INFERNO_STOPS = [
  [0.00, [16, 12, 54]],
  [0.25, [96, 18, 118]],
  [0.50, [196, 56, 86]],
  [0.75, [249, 146, 22]],
  [1.00, [252, 250, 172]],
];

const TURBO_STOPS = [
  [0.00, [30, 58, 138]],
  [0.30, [6, 182, 212]],
  [0.58, [74, 222, 128]],
  [0.80, [250, 204, 21]],
  [1.00, [244, 63, 94]],
];

function sampleGrid2D(grid, xFrac, yFrac) {
  if (!Array.isArray(grid) || !grid.length || !Array.isArray(grid[0])) return 0;
  const rCount = grid.length;
  const cCount = grid[0].length;
  // Detect orientation: [25][18] (nx x ny) vs [18][25] (ny x nx)
  const isNxNy = rCount >= cCount;
  const u = isNxNy ? xFrac * (rCount - 1) : yFrac * (rCount - 1);
  const v = isNxNy ? yFrac * (cCount - 1) : xFrac * (cCount - 1);
  const i0 = Math.min(rCount - 2, Math.max(0, Math.floor(u)));
  const j0 = Math.min(cCount - 2, Math.max(0, Math.floor(v)));
  const tu = clamp(u - i0, 0, 1);
  const tv = clamp(v - j0, 0, 1);
  const v00 = Number(grid[i0][j0] ?? 0);
  const v10 = Number(grid[i0 + 1][j0] ?? v00);
  const v01 = Number(grid[i0][j0 + 1] ?? v00);
  const v11 = Number(grid[i0 + 1][j0 + 1] ?? v00);
  return (v00 * (1 - tu) + v10 * tu) * (1 - tv) + (v01 * (1 - tu) + v11 * tu) * tv;
}

/* ---------- 1. Power Tree Skeleton Overlay ---------- */
export function buildPowerTreeOverlay() {
  const group = new T.Group();
  group.name = 'OVERLAY_POWER_TREE';
  const routes = [
    { color: 0xff4d4f, pts: [[-1.45, 31.8, 3.0], [12.0, 31.8, 2.2], [28.0, 28.5, 2.2], [31.5, 25.5, 1.4]] },
    { color: 0xff922b, pts: [[31.5, 25.5, 1.4], [35.8, 25.5, 2.8], [35.8, 19.8, 3.6]] },
    { color: 0xfacc15, pts: [[35.8, 19.8, 3.2], [30.5, 20.2, 2.0]] },
    { color: 0x34d399, pts: [[30.5, 20.2, 2.0], [18.5, 15.5, 2.8], [8.0, 11.0, 2.8], [-0.45, 8.65, 2.4]] },
    { color: 0xfacc15, pts: [[35.8, 19.8, 2.8], [26.0, 4.0, 2.5], [14.0, -9.7, 2.5], [-1.0, -9.7, 2.4]] },
    { color: 0xc084fc, pts: [[-1.0, -9.7, 2.4], [-1.0, -16.2, 2.4]] },
  ];

  const pulses = [];
  for (const r of routes) {
    const curve = new T.CatmullRomCurve3(r.pts.map((p) => new T.Vector3(...p)));
    const tube = new T.Mesh(
      new T.TubeGeometry(curve, 32, 0.36, 8, false),
      new T.MeshBasicMaterial({ color: r.color, transparent: true, opacity: 0.80 })
    );
    group.add(tube);
    for (let k = 0; k < 2; k++) {
      const dot = new T.Mesh(new T.SphereGeometry(0.70, 10, 8), new T.MeshBasicMaterial({ color: 0xffffff }));
      const halo = new T.Mesh(
        new T.SphereGeometry(1.30, 10, 8),
        new T.MeshBasicMaterial({ color: r.color, transparent: true, opacity: 0.44, depthWrite: false })
      );
      dot.add(halo);
      group.add(dot);
      pulses.push({ curve, dot, phase: k * 0.5 });
    }
  }
  group.visible = false;
  group.userData.update = (t, stackupS = 0) => {
    if (!group.visible) return;
    group.position.z = 22.0 * stackupS;
    for (const p of pulses) {
      p.dot.position.copy(p.curve.getPointAt((t * 0.45 + p.phase) % 1.0));
    }
  };
  return group;
}

/* ---------- 2. High-Speed Differential Signal Overlay ---------- */
export function buildDiffSignalOverlay() {
  const group = new T.Group();
  group.name = 'OVERLAY_DIFF_SIGNAL';

  const makePair = (pts, color, radius) => {
    const curve = new T.CatmullRomCurve3(pts.map((p) => new T.Vector3(...p)));
    const tube = new T.Mesh(
      new T.TubeGeometry(curve, 32, radius, 8, false),
      new T.MeshBasicMaterial({ color, transparent: true, opacity: 0.92 })
    );
    const pulse = new T.Mesh(new T.SphereGeometry(0.64, 10, 8), new T.MeshBasicMaterial({ color: 0xffffff }));
    group.add(tube, pulse);
    return { curve, tube, pulse };
  };

  const pairs = [
    makePair([[-1.12, 31.2, 2.35], [-1.12, 22.0, 2.35], [-0.12, 15.5, 2.35], [-0.12, 9.4, 2.35]], 0x0fb59b, 0.24),
    makePair([[-1.78, 31.2, 2.35], [-1.78, 22.0, 2.35], [-0.78, 15.5, 2.35], [-0.78, 9.4, 2.35]], 0x38bdf8, 0.24),
    makePair([[-1.00, -10.5, 2.35], [-1.00, -13.4, 2.35], [-1.00, -16.2, 2.35]], 0xf472b6, 0.30),
  ];

  group.visible = false;
  group.userData.update = (t, stackupS = 0) => {
    if (!group.visible) return;
    group.position.z = 22.0 * stackupS;
    pairs.forEach((p, idx) => {
      p.pulse.position.copy(p.curve.getPointAt((t * 0.85 + idx * 0.22) % 1.0));
    });
  };
  group.userData.setUsbWidthMm = (wMm = 0.235) => {
    const sc = clamp((Number(wMm) || 0.235) / 0.235, 0.65, 1.45);
    pairs[0].tube.scale.set(sc, 1, sc);
    pairs[1].tube.scale.set(sc, 1, sc);
  };
  return group;
}

/* ---------- 3. Module B Universal Avatar Kinematic Skeleton ---------- */
export function buildAvatarSkeletonOverlay() {
  const group = new T.Group();
  group.name = 'OVERLAY_AVATAR_SKELETON';

  const nodeDefs = [
    { id: 'ROOT',      color: 0xa5b4fc, r: 2.2, shape: 'oct' },
    { id: 'PICO',      color: 0x38bdf8, r: 1.6 },
    { id: 'USBC_REC',  color: 0x22d3ee, r: 1.3 },
    { id: 'USBC_PLUG', color: 0x4ade80, r: 1.5 },
    { id: 'RF_SOC',    color: 0xf472b6, r: 1.3 },
    { id: 'RF_SHIELD', color: 0xf59e0b, r: 1.5 },
    { id: 'BUCK_PWR',  color: 0xfb923c, r: 1.4 },
    { id: 'JMP_1',     color: 0xfacc15, r: 1.1 },
    { id: 'JMP_2',     color: 0x06b6d4, r: 1.1 },
    { id: 'ENC_TOP',   color: 0x60a5fa, r: 1.8 },
    { id: 'ENC_BOT',   color: 0x818cf8, r: 1.8 },
    { id: 'AL6061',    color: 0x94a3b8, r: 1.9 },
  ];

  const links = [
    ['ROOT', 'PICO'], ['PICO', 'USBC_REC'], ['USBC_REC', 'USBC_PLUG'],
    ['PICO', 'RF_SOC'], ['RF_SOC', 'RF_SHIELD'], ['ROOT', 'BUCK_PWR'],
    ['ROOT', 'JMP_1'], ['ROOT', 'JMP_2'],
    ['ROOT', 'ENC_TOP'], ['ROOT', 'ENC_BOT'], ['ENC_BOT', 'AL6061'],
  ];

  const nodes = {};
  for (const nd of nodeDefs) {
    const geo = nd.shape === 'oct' ? new T.OctahedronGeometry(nd.r, 0) : new T.SphereGeometry(nd.r, 12, 10);
    const mat = new T.MeshBasicMaterial({ color: nd.color, transparent: true, opacity: 0.94, depthTest: false });
    const mesh = new T.Mesh(geo, mat);
    mesh.renderOrder = 950;
    group.add(mesh);
    nodes[nd.id] = mesh;
  }

  const linePositions = new Float32Array(links.length * 2 * 3);
  const lineGeo = new T.BufferGeometry();
  lineGeo.setAttribute('position', new T.BufferAttribute(linePositions, 3));
  const boneLines = new T.LineSegments(
    lineGeo,
    new T.LineBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.88, depthTest: false })
  );
  boneLines.renderOrder = 940;
  group.add(boneLines);

  group.visible = false;
  group.userData.update = (joints, stackupS = 0, t = 0) => {
    if (!group.visible) return;
    const zTop = 22.0 * stackupS;
    const posMap = {
      ROOT:      [0, 0, -0.8],
      PICO:      [-0.45, 8.65, 3.0 + zTop],
      USBC_REC:  [-1.45, 31.8, 2.6 + zTop],
      USBC_PLUG: [-1.45, 40.4 + (joints.USBC_CABLE_PLUG ?? 0), 3.6 + zTop],
      RF_SOC:    [-1.00, -9.70, 2.0 + zTop],
      RF_SHIELD: [-1.00, -9.70, 4.5 + (joints.RF_SHIELD_CAN ?? 0) + zTop],
      BUCK_PWR:  [31.50, 25.50, 1.5 + zTop],
      JMP_1:     [0.00, -26.45, 8.5 + (joints.JUMPER_CAP_1 ?? 0) + zTop],
      JMP_2:     [14.10, 26.13, 8.5 + (joints.JUMPER_CAP_2 ?? 0) + zTop],
      ENC_TOP:   [0, 0, 13.0 + (joints.ENCLOSURE_TOP ?? 40)],
      ENC_BOT:   [0, 0, -9.0 + (joints.ENCLOSURE_BOTTOM ?? -26)],
      AL6061:    [0, 0, -13.2 + (joints.AL6061_HEATSINK_BASEPLATE ?? -38)],
    };

    const pulse = 1.0 + 0.10 * Math.sin(t * 4.0);
    for (const [id, coords] of Object.entries(posMap)) {
      nodes[id].position.set(coords[0], coords[1], coords[2]);
      if (id === 'ROOT') nodes[id].rotation.z = t * 0.8;
      else nodes[id].scale.setScalar(pulse);
    }
    const attr = boneLines.geometry.attributes.position;
    links.forEach(([a, b], i) => {
      const pa = posMap[a], pb = posMap[b];
      attr.setXYZ(i * 2, pa[0], pa[1], pa[2]);
      attr.setXYZ(i * 2 + 1, pb[0], pb[1], pb[2]);
    });
    attr.needsUpdate = true;
  };
  return group;
}

/* ---------- 4. Module B Collision Proxy AABBs & Clearance Evaluator ---------- */
export function buildCollisionProxyOverlay() {
  const group = new T.Group();
  group.name = 'OVERLAY_COLLISION_PROXIES';

  const makeProxy = (id, sx, sy, sz, colorHex = 0x22d3ee) => {
    const g = new T.Group();
    g.name = `PROXY_${id}`;
    const boxGeo = new T.BoxGeometry(sx, sy, sz);
    const fillMat = new T.MeshBasicMaterial({
      color: colorHex, transparent: true, opacity: 0.08, depthWrite: false, side: T.DoubleSide,
    });
    const edgeMat = new T.LineBasicMaterial({ color: colorHex, transparent: true, opacity: 0.72 });
    const mesh = new T.Mesh(boxGeo, fillMat);
    const edges = new T.LineSegments(new T.EdgesGeometry(boxGeo), edgeMat);
    g.add(mesh, edges);
    g.userData = { fillMat, edgeMat, defaultColor: colorHex };
    group.add(g);
    return g;
  };

  const proxies = {
    pcb:     makeProxy('PCB',      99.4, 69.9,  2.0, 0x38bdf8),
    pico:    makeProxy('PICO',     22.6, 51.6,  5.0, 0x22d3ee),
    power:   makeProxy('POWER',    12.4, 12.4,  5.8, 0x22d3ee),
    plug:    makeProxy('USBC_PLUG', 10.6, 15.0, 6.6, 0x4ade80),
    shield:  makeProxy('RF_SHIELD', 13.6, 11.6, 3.8, 0xf59e0b),
    encTop:  makeProxy('ENC_TOP',  107.6, 78.1, 12.2, 0x60a5fa),
    encBot:  makeProxy('ENC_BOT',  107.6, 78.1, 12.0, 0x818cf8),
    al6061:  makeProxy('AL6061',   107.6, 78.1,  6.2, 0x94a3b8),
  };

  group.visible = false;
  group.userData.update = (joints, stackupS = 0) => {
    const zTop = 22.0 * stackupS;
    proxies.pcb.position.set(0, 0, -0.8);
    proxies.pico.position.set(-1.4, 8.3, 2.5 + zTop);
    proxies.power.position.set(33.2, 22.8, 2.9 + zTop);
    proxies.plug.position.set(-1.45, 42.0 + (joints.USBC_CABLE_PLUG ?? 0), 3.6 + zTop);
    proxies.shield.position.set(-1.0, -9.7, 2.9 + (joints.RF_SHIELD_CAN ?? 0) + zTop);
    proxies.encTop.position.set(0, 0, 8.0 + (joints.ENCLOSURE_TOP ?? 40));
    proxies.encBot.position.set(0, 0, -4.1 + (joints.ENCLOSURE_BOTTOM ?? -26));
    proxies.al6061.position.set(0, 0, -13.2 + (joints.AL6061_HEATSINK_BASEPLATE ?? -38));

    // Exact axial clearance check between enclosure_bottom floor (-10 + jBot) and al6061 top (-10.2 + jAl)
    const botFloorZ = -10.0 + (joints.ENCLOSURE_BOTTOM ?? -26);
    const alTopZ = -10.2 + (joints.AL6061_HEATSINK_BASEPLATE ?? -38);
    const clashAlBot = (alTopZ > botFloorZ + 0.05) && ((joints.AL6061_HEATSINK_BASEPLATE ?? -38) < (joints.ENCLOSURE_BOTTOM ?? -26) + 12.0);
    const clashCount = clashAlBot ? 1 : 0;

    proxies.al6061.userData.edgeMat.color.setHex(clashAlBot ? 0xf43f5e : proxies.al6061.userData.defaultColor);
    proxies.encBot.userData.edgeMat.color.setHex(clashAlBot ? 0xf43f5e : proxies.encBot.userData.defaultColor);
    return clashCount;
  };
  return group;
}

/* ---------- 5. Module C Real-Time 3D Thermal Field Cloud ---------- */
export function buildThermalFieldOverlay() {
  const group = new T.Group();
  group.name = 'OVERLAY_THERMAL_MAP';

  const cw = 256, ch = 180;
  const canvas = document.createElement('canvas');
  canvas.width = cw;
  canvas.height = ch;
  const ctx = canvas.getContext('2d');
  const tex = new T.CanvasTexture(canvas);
  tex.colorSpace = T.SRGBColorSpace;

  const plane = new T.Mesh(
    new T.PlaneGeometry(99.0, 69.5),
    new T.MeshBasicMaterial({ map: tex, transparent: true, opacity: 0.84, depthWrite: false, side: T.DoubleSide })
  );
  plane.position.z = 0.14;
  group.add(plane);

  // Hotspot beacon ring over worst_ic
  const beacon = new T.Group();
  beacon.position.set(-0.45, 8.65, 2.2);
  const ring1Mat = new T.MeshBasicMaterial({ color: 0xfef08a, transparent: true, opacity: 0.96, side: T.DoubleSide });
  const ring2Mat = new T.MeshBasicMaterial({ color: 0xf43f5e, transparent: true, opacity: 0.82, side: T.DoubleSide });
  const ring1 = new T.Mesh(new T.RingGeometry(3.4, 4.3, 36), ring1Mat);
  const ring2 = new T.Mesh(new T.RingGeometry(5.0, 5.8, 36), ring2Mat);
  const stem = new T.Mesh(
    new T.CylinderGeometry(0.20, 0.20, 8.5, 8).rotateX(Math.PI / 2),
    new T.MeshBasicMaterial({ color: 0xfef08a, transparent: true, opacity: 0.85 })
  );
  stem.position.z = 4.25;
  beacon.add(ring1, ring2, stem);
  group.add(beacon);

  group.visible = false;
  group.userData = {
    applyCase: (tCase, warmupFrac = 1.0) => {
      if (!tCase) return;
      const img = ctx.createImageData(cw, ch);
      const tAmb = tCase.t_amb_c ?? 35.0;
      const tLo = Math.min(tAmb, tCase.t_board_min_c ?? 35.0);
      const tHi = Math.max(tLo + 12.0, tCase.overload_alarm ? Math.max(95.0, tCase.t_board_max_c) : Math.max(60.0, tCase.t_board_max_c));
      const g = tCase.grid_25x18;

      for (let py = 0; py < ch; py++) {
        const yFrac = 1.0 - py / (ch - 1);
        for (let px = 0; px < cw; px++) {
          const xFrac = px / (cw - 1);
          const steady = sampleGrid2D(g, xFrac, yFrac);
          const temp = tAmb + (steady - tAmb) * warmupFrac;
          const norm = clamp((temp - tLo) / Math.max(1.0, tHi - tLo), 0, 1);
          const [r, gr, b] = sampleColormap(norm, INFERNO_STOPS);
          const idx = (py * cw + px) * 4;
          img.data[idx] = r;
          img.data[idx + 1] = gr;
          img.data[idx + 2] = b;
          img.data[idx + 3] = Math.round(145 + 95 * norm);
        }
      }
      ctx.putImageData(img, 0, 0);
      tex.needsUpdate = true;

      const [hx, hy] = tCase.worst_xy_mm || [-0.45, 8.65];
      beacon.position.set(hx, hy, 2.2);
      ring1Mat.color.setHex(tCase.overload_alarm ? 0xff4d6d : 0xfef08a);
      ring2Mat.color.setHex(tCase.overload_alarm ? 0xf43f5e : 0x22d3ee);
    },
    update: (t, stackupS = 0) => {
      if (!group.visible) return;
      group.position.z = 22.0 * stackupS;
      const pulse = 1.0 + 0.18 * Math.sin(t * 5.2);
      ring2.scale.set(pulse, pulse, 1);
    },
  };
  return group;
}

/* ---------- 6. Module C Real-Time 3D EMI Dome + Near-Field Planar Map ---------- */
export function buildEmiFieldOverlay() {
  const group = new T.Group();
  group.name = 'OVERLAY_EMI_FIELD';
  group.position.set(-1.0, -10.5, 2.4);

  // Near-field planar radiation map from real field_24x24
  const cw = 160, ch = 160;
  const canvas = document.createElement('canvas');
  canvas.width = cw;
  canvas.height = ch;
  const ctx = canvas.getContext('2d');
  const tex = new T.CanvasTexture(canvas);
  tex.colorSpace = T.SRGBColorSpace;

  const fieldPlane = new T.Mesh(
    new T.PlaneGeometry(46.0, 46.0),
    new T.MeshBasicMaterial({ map: tex, transparent: true, opacity: 0.78, depthWrite: false, side: T.DoubleSide })
  );
  fieldPlane.position.z = -1.9;
  group.add(fieldPlane);

  const shells = [];
  [7.5, 13.5, 20.5].forEach((r, idx) => {
    const geo = new T.SphereGeometry(r, 24, 16, 0, Math.PI * 2, 0, Math.PI * 0.54);
    geo.rotateX(Math.PI / 2);
    const mat = new T.MeshBasicMaterial({
      color: 0x22d3ee,
      transparent: true,
      opacity: 0.22 - idx * 0.05,
      wireframe: idx === 2,
      depthWrite: false,
      side: T.DoubleSide,
    });
    const m = new T.Mesh(geo, mat);
    group.add(m);
    shells.push({ mesh: m, mat, idx });
  });

  let curLeak = 0;
  group.visible = false;
  group.userData = {
    applyState: (siState) => {
      if (!siState) return;
      curLeak = clamp((siState.lift_mm ?? 0) / 14.0, 0, 1);
      const f24 = siState.field_24x24;
      if (!f24 || !f24.length) return;
      const img = ctx.createImageData(cw, ch);
      for (let py = 0; py < ch; py++) {
        const yf = 1.0 - py / (ch - 1);
        for (let px = 0; px < cw; px++) {
          const xf = px / (cw - 1);
          const val = sampleGrid2D(f24, xf, yf);
          const norm = clamp((val - 75.0) / 78.0, 0, 1);
          const [r, g, b] = sampleColormap(norm, TURBO_STOPS);
          const rad = Math.hypot(xf * 2 - 1, yf * 2 - 1);
          const alphaMask = clamp(1.0 - Math.max(0, (rad - 0.72) / 0.28), 0, 1);
          const idx = (py * cw + px) * 4;
          img.data[idx] = r;
          img.data[idx + 1] = g;
          img.data[idx + 2] = b;
          img.data[idx + 3] = Math.round((80 + 150 * norm) * alphaMask);
        }
      }
      ctx.putImageData(img, 0, 0);
      tex.needsUpdate = true;
    },
    update: (t, shieldLiftMm, stackupS = 0) => {
      curLeak = clamp(shieldLiftMm / 14.0, 0, 1);
      if (!group.visible) return;
      group.position.z = 2.4 + 22.0 * stackupS;
      const col = new T.Color(0x22c55e).lerp(new T.Color(0xf43f5e), curLeak);
      shells.forEach(({ mesh, mat, idx }) => {
        const s = 0.55 + 0.92 * curLeak + 0.07 * Math.sin(t * (3.5 + curLeak * 4.0) - idx * 0.8);
        mesh.scale.set(s, s * 1.1, s * 0.9);
        mat.color.copy(col);
        mat.opacity = (0.14 + 0.24 * curLeak) * (1 - idx * 0.22);
      });
    },
  };
  return group;
}

/* ---------- 7. Module C Real-Time 3D Structural Stress & Bending Deflection ---------- */
export function buildStructuralFieldOverlay() {
  const group = new T.Group();
  group.name = 'OVERLAY_STRUCTURAL_FIELD';

  const segX = 24, segY = 17;
  const geo = new T.PlaneGeometry(99.0, 69.5, segX, segY);
  const count = geo.attributes.position.count;
  const colors = new Float32Array(count * 3);
  geo.setAttribute('color', new T.BufferAttribute(colors, 3));

  const mesh = new T.Mesh(
    geo,
    new T.MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: 0.78, side: T.DoubleSide, depthWrite: false })
  );
  mesh.position.z = 0.35;
  const wire = new T.Mesh(
    geo,
    new T.MeshBasicMaterial({ color: 0xe2e8f0, wireframe: true, transparent: true, opacity: 0.20, depthWrite: false })
  );
  wire.position.z = 0.42;

  // Off-axis bending load arrow above USB-C connector
  const arrowGroup = new T.Group();
  arrowGroup.position.set(-1.45, 34.5, 16.0);
  const shaftMat = new T.MeshBasicMaterial({ color: 0xf43f5e });
  const shaft = new T.Mesh(new T.CylinderGeometry(0.55, 0.55, 10.0, 12).rotateX(Math.PI / 2), shaftMat);
  const tip = new T.Mesh(new T.ConeGeometry(1.75, 3.6, 16).rotateX(-Math.PI / 2), shaftMat);
  tip.position.z = -6.8;
  arrowGroup.add(shaft, tip);

  group.add(mesh, wire, arrowGroup);
  group.visible = false;

  let loadScale = 1.0;
  group.userData = {
    applyCase: (sCase) => {
      if (!sCase) return;
      const pos = geo.attributes.position;
      const col = geo.attributes.color;
      const sGrid = sCase.stress_25x18;
      const dGrid = sCase.deflection_25x18;
      const maxStress = Math.max(12.0, sCase.max_pcb_vm_mpa ?? 45.0);
      // Exaggerate bending deflection visibly so 0.43mm bare vs 0.0057mm rib-supported is unmistakable
      const exag = 18.0;
      loadScale = clamp((sCase.off_axis_load_n ?? 25) / 25.0, 0.4, 2.0);
      shaftMat.color.setHex(sCase.overload_alarm ? 0xf43f5e : 0xf59e0b);

      for (let iy = 0; iy <= segY; iy++) {
        const yFrac = 1.0 - iy / segY;
        for (let ix = 0; ix <= segX; ix++) {
          const xFrac = ix / segX;
          const vIdx = iy * (segX + 1) + ix;
          const stress = sampleGrid2D(sGrid, xFrac, yFrac);
          const defl = sampleGrid2D(dGrid, xFrac, yFrac);
          const zDisp = clamp(defl * exag, -12.0, 4.0);
          pos.setZ(vIdx, zDisp);
          const norm = clamp(stress / maxStress, 0, 1);
          const [r, g, b] = sampleColormap(norm, TURBO_STOPS);
          col.setXYZ(vIdx, r / 255, g / 255, b / 255);
        }
      }
      pos.needsUpdate = true;
      col.needsUpdate = true;
    },
    update: (t, stackupS = 0) => {
      if (!group.visible) return;
      group.position.z = 22.0 * stackupS;
      arrowGroup.position.z = 15.0 + 1.4 * Math.sin(t * 5.0);
      arrowGroup.scale.set(1, 1, 0.7 + 0.45 * loadScale);
    },
  };
  return group;
}

/* ---------- 8. Module A Draggable 3D Clipping Section Plane ---------- */
export function buildClippingSectionHelper() {
  const plane = new T.Plane(new T.Vector3(-1, 0, 0), 0);
  const visual = new T.Group();
  visual.name = 'OVERLAY_CLIP_SECTION';

  const frameGeo = new T.PlaneGeometry(132, 102);
  const fill = new T.Mesh(
    frameGeo,
    new T.MeshBasicMaterial({ color: 0x22d3ee, transparent: true, opacity: 0.08, side: T.DoubleSide, depthWrite: false })
  );
  const border = new T.LineSegments(
    new T.EdgesGeometry(frameGeo),
    new T.LineBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.88 })
  );
  visual.add(fill, border);
  visual.visible = false;

  const axisLimits = { x: 56.0, y: 44.0, z: 36.0 };

  function update(axis, normPos) {
    if (!axis || axis === 'off') {
      visual.visible = false;
      return { enabled: false, posMm: 0 };
    }
    const lim = axisLimits[axis] || 50.0;
    const posMm = clamp(normPos, -1, 1) * lim;
    visual.visible = true;
    visual.rotation.set(0, 0, 0);
    visual.position.set(0, 0, 0);

    if (axis === 'x') {
      plane.set(new T.Vector3(-1, 0, 0), posMm);
      visual.rotation.y = Math.PI / 2;
      visual.position.x = posMm;
    } else if (axis === 'y') {
      plane.set(new T.Vector3(0, -1, 0), posMm);
      visual.rotation.x = Math.PI / 2;
      visual.position.y = posMm;
    } else {
      plane.set(new T.Vector3(0, 0, -1), posMm);
      visual.position.z = posMm;
    }
    return { enabled: true, posMm };
  }

  return { plane, visual, update };
}

export function applyClipPlaneToRoot(rootObj, planeOrNull) {
  const arr = planeOrNull ? [planeOrNull] : [];
  rootObj.traverse((obj) => {
    if (!obj.isMesh) return;
    let p = obj;
    while (p) {
      if (p.name && (p.name.startsWith('OVERLAY_') || p.name === 'SMT_LASER_SCANNER' || p.name.startsWith('MFG_'))) return;
      p = p.parent;
    }
    const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
    mats.forEach((m) => {
      if (m) {
        m.clippingPlanes = arr;
        m.clipShadows = Boolean(planeOrNull);
      }
    });
  });
}

/* ---------- 9. Laser Scanner & VQA-02 Selection Halo ---------- */
export function buildLaserScanner() {
  const group = new T.Group();
  group.name = 'SMT_LASER_SCANNER';
  const curtain = new T.Mesh(
    new T.PlaneGeometry(78.0, 26.0),
    new T.MeshBasicMaterial({ color: 0x00f5a0, transparent: true, opacity: 0.22, side: T.DoubleSide, depthWrite: false })
  );
  curtain.rotation.y = Math.PI / 2;
  curtain.rotation.x = Math.PI / 2;
  curtain.position.z = 11.0;

  const beam = new T.Mesh(new T.BoxGeometry(0.65, 76.0, 0.65), new T.MeshBasicMaterial({ color: 0x5eead4 }));
  beam.position.z = 0.45;
  group.add(curtain, beam);
  group.visible = false;
  return group;
}

/** VQA-02 Compliant Selection Outline Halo (NEVER recolors or tints original PBR material!) */
export class SelectionHalo {
  constructor(scene) {
    this.group = new T.Group();
    this.group.name = 'SELECTION_HALO';
    this.boxMat = new T.LineBasicMaterial({ color: 0x0fb59b, transparent: true, opacity: 0.96, depthTest: false });
    this.helper = new T.Box3Helper(new T.Box3(), 0x0fb59b);
    this.helper.material = this.boxMat;
    this.helper.renderOrder = 999;
    this.group.add(this.helper);
    this.group.visible = false;
    this.target = null;
    scene.add(this.group);
  }
  setTarget(obj) {
    this.target = obj;
    this.group.visible = Boolean(obj);
    this.update();
  }
  update() {
    if (!this.target || !this.group.visible) return;
    const box = new T.Box3().setFromObject(this.target);
    if (box.isEmpty()) { this.group.visible = false; return; }
    box.expandByScalar(0.45);
    this.helper.box.copy(box);
    this.helper.updateMatrixWorld(true);
  }
}

/* ---------- 10. Module C 2D Engineering Chart Renderers ---------- */

function clearPlot(ctx, w, h) {
  ctx.fillStyle = '#070f13';
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = '#162930';
  ctx.lineWidth = 1;
  ctx.beginPath();
  for (let i = 1; i <= 4; i++) {
    const y = (h * i) / 5;
    ctx.moveTo(32, y); ctx.lineTo(w - 8, y);
  }
  for (let i = 1; i <= 4; i++) {
    const x = 32 + ((w - 40) * i) / 5;
    ctx.moveTo(x, 10); ctx.lineTo(x, h - 18);
  }
  ctx.stroke();
}

export function drawThermalChart(canvas, tCase, warmupFrac = 1.0) {
  if (!canvas || !tCase) return;
  const ctx = canvas.getContext('2d');
  const w = canvas.width, h = canvas.height;
  clearPlot(ctx, w, h);

  const curve = Array.isArray(tCase.warmup_curve) && tCase.warmup_curve.length ? tCase.warmup_curve : [];
  const yMin = 20, yMax = Math.max(100, Math.ceil((tCase.t_j_max_c + 12) / 10) * 10);
  const padL = 34, padR = 10, padT = 12, padB = 20;
  const pw = w - padL - padR, ph = h - padT - padB;
  const toY = (v) => padT + ph * (1 - clamp((v - yMin) / (yMax - yMin), 0, 1));
  const toX = (f) => padL + pw * clamp(f, 0, 1);

  // 85 C hard ceiling dashed line
  const y85 = toY(85.0);
  ctx.strokeStyle = '#f43f5e';
  ctx.setLineDash([4, 3]);
  ctx.beginPath(); ctx.moveTo(padL, y85); ctx.lineTo(w - padR, y85); ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = '#fda4af';
  ctx.font = '9px Consolas, monospace';
  ctx.fillText('85°C Limit', padL + 3, y85 - 3);

  if (curve.length > 1) {
    // Board curve
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    curve.forEach((pt, i) => {
      const x = toX(i / (curve.length - 1));
      const y = toY(pt.t_board_max_c ?? tCase.t_board_max_c);
      i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    });
    ctx.stroke();

    // Junction curve
    ctx.strokeStyle = tCase.overload_alarm ? '#fb7185' : '#facc15';
    ctx.lineWidth = 2.0;
    ctx.beginPath();
    curve.forEach((pt, i) => {
      const x = toX(i / (curve.length - 1));
      const y = toY(pt.t_j_max_c ?? tCase.t_j_max_c);
      i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    });
    ctx.stroke();

    // Active warm-up marker
    const curTemp = tCase.t_amb_c + (tCase.t_j_max_c - tCase.t_amb_c) * warmupFrac;
    const mx = toX(warmupFrac), my = toY(curTemp);
    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.arc(mx, my, 3.6, 0, Math.PI * 2); ctx.fill();
  }

  // Axis labels
  ctx.fillStyle = '#8ea5c7';
  ctx.font = '9px Consolas, monospace';
  ctx.fillText(`${yMax}°`, 3, padT + 6);
  ctx.fillText(`${yMin}°`, 3, h - padB);
  ctx.fillText('0s', padL, h - 5);
  ctx.fillText('T_j(t) Warmup', padL + pw * 0.34, h - 5);
  ctx.fillText('1800s', w - 34, h - 5);
}

export function drawSiEmiChart(canvas, siState, freqGhz = 2.45) {
  if (!canvas || !siState) return;
  const ctx = canvas.getContext('2d');
  const w = canvas.width, h = canvas.height;
  clearPlot(ctx, w, h);

  const freqs = siState.freqs_ghz || [];
  const padL = 34, padR = 10, padT = 12, padB = 20;
  const pw = w - padL - padR, ph = h - padT - padB;
  const toX = (f) => padL + pw * clamp((f - 0.1) / 4.9, 0, 1);
  const toY = (db) => padT + ph * (1 - clamp((db + 42) / 42, 0, 1));

  // -15 dB and -20 dB pass lines
  for (const [val, col] of [[-15, '#f59e0b'], [-20, '#22c55e']]) {
    const yy = toY(val);
    ctx.strokeStyle = col;
    ctx.globalAlpha = 0.55;
    ctx.setLineDash([3, 3]);
    ctx.beginPath(); ctx.moveTo(padL, yy); ctx.lineTo(w - padR, yy); ctx.stroke();
    ctx.setLineDash([]);
    ctx.globalAlpha = 1;
  }

  const plotCurve = (arr, color, dashed = false) => {
    if (!Array.isArray(arr) || !arr.length) return;
    ctx.strokeStyle = color;
    ctx.lineWidth = dashed ? 1.2 : 2.0;
    if (dashed) ctx.setLineDash([4, 3]);
    ctx.beginPath();
    arr.forEach((db, i) => {
      const x = toX(freqs[i] ?? (0.1 + (i / Math.max(1, arr.length - 1)) * 4.9));
      const y = toY(db);
      i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    });
    ctx.stroke();
    ctx.setLineDash([]);
  };

  plotCurve(siState.untuned?.usb_s11_db, '#f59e0b', true);
  plotCurve(siState.fem_tuned?.usb_s11_db, '#22d3ee', false);
  plotCurve(siState.fem_tuned?.rf_s11_db, '#f472b6', false);

  // Frequency marker cursor
  const fx = toX(freqGhz);
  ctx.strokeStyle = '#ffffff';
  ctx.globalAlpha = 0.65;
  ctx.beginPath(); ctx.moveTo(fx, padT); ctx.lineTo(fx, h - padB); ctx.stroke();
  ctx.globalAlpha = 1;

  ctx.fillStyle = '#8ea5c7';
  ctx.font = '9px Consolas, monospace';
  ctx.fillText('0dB', 4, padT + 6);
  ctx.fillText('-42', 4, h - padB);
  ctx.fillText('0.1G', padL, h - 5);
  ctx.fillStyle = '#22d3ee'; ctx.fillText('USB', padL + 44, h - 5);
  ctx.fillStyle = '#f472b6'; ctx.fillText('RF', padL + 72, h - 5);
  ctx.fillStyle = '#f59e0b'; ctx.fillText('Untuned--', padL + 94, h - 5);
  ctx.fillStyle = '#8ea5c7'; ctx.fillText('5GHz', w - 30, h - 5);
}

export function drawStructuralChart(canvas, sCase) {
  if (!canvas || !sCase) return;
  const ctx = canvas.getContext('2d');
  const w = canvas.width, h = canvas.height;
  clearPlot(ctx, w, h);

  const padL = 36, padR = 10, padT = 12, padB = 20;
  const pw = w - padL - padR, ph = h - padT - padB;
  const yMax = 1400;
  const toX = (n) => padL + pw * clamp((n - 5) / 40, 0, 1);
  const toY = (ue) => padT + ph * (1 - clamp(ue / yMax, 0, 1));

  // IPC-9704 500 ue hard limit
  const y500 = toY(500);
  ctx.strokeStyle = '#f43f5e';
  ctx.setLineDash([4, 3]);
  ctx.beginPath(); ctx.moveTo(padL, y500); ctx.lineTo(w - padR, y500); ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = '#fda4af';
  ctx.font = '9px Consolas, monospace';
  ctx.fillText('IPC-9704 500με', padL + 3, y500 - 3);

  const loads = [5, 15, 25, 35, 45];
  const plotSeries = (supName, color, dashed) => {
    const pts = loads.map((f) => {
      const hit = (sCase.all_cases || []).find((c) => (c.support || c.support_config || '') === supName && Math.abs((c.off_axis_load_n ?? 0) - f) < 1);
      const ue = hit ? Number(hit.smt_strain_ue) : (supName === 'bare_pcb_unsupported' ? 1187 * (f / 25) : 384 * (f / 25));
      return [f, ue];
    });
    ctx.strokeStyle = color;
    ctx.lineWidth = dashed ? 1.4 : 2.1;
    if (dashed) ctx.setLineDash([4, 3]);
    ctx.beginPath();
    pts.forEach(([f, ue], i) => {
      const x = toX(f), y = toY(ue);
      i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    });
    ctx.stroke();
    ctx.setLineDash([]);
  };

  plotSeries('bare_pcb_unsupported', '#f59e0b', true);
  plotSeries('al6061_petg_rib_supported', '#4ade80', false);

  // Active point
  const ax = toX(sCase.off_axis_load_n ?? 25);
  const ay = toY(sCase.smt_strain_ue ?? 384);
  ctx.fillStyle = sCase.overload_alarm ? '#fb7185' : '#ffffff';
  ctx.beginPath(); ctx.arc(ax, ay, 4.0, 0, Math.PI * 2); ctx.fill();

  ctx.fillStyle = '#8ea5c7';
  ctx.font = '9px Consolas, monospace';
  ctx.fillText('1400', 2, padT + 6);
  ctx.fillText('0με', 6, h - padB);
  ctx.fillText('5N', padL, h - 5);
  ctx.fillText('25N', toX(25) - 9, h - 5);
  ctx.fillText('45N', w - 26, h - 5);
}
