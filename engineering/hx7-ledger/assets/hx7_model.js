// ============================================================================
// HX-7 Ledger 18-DoF Industrial Hexapod — Procedural WebGL2 PBR Model & Overlays
// Exact 1:2 industrial scale (1 rig unit = 0.500 m; real metric world coords).
// Preserves all signature HX-7 porcelain/vermilion/graphite/glass aesthetics +
// internal 6061-T6 aluminum structural deck plates, STM32H7/Jetson Orin PCB,
// 6S LiPo pack, volumetric laser scan fan, 18-DoF skeleton Avatar, FEA cloud,
// 3D print slice preview, and 6061-T6 CNC 3-axis toolpath preview.
// ============================================================================

import * as THREE from './vendor/three.module.js';
import { mergeVertices } from './vendor/BufferGeometryUtils.js';
import {
  LEG_DEFS,
  COXA_LENGTH_M,
  FOOT_RADIUS_M,
  DEFAULT_PARAMS,
  DEG2RAD,
  getLegGeometry,
  clamp,
} from './ik_engine.js';

const PI = Math.PI;

// Pure-math 3-axis beveled box geometry (zero external addon dependency)
function createRoundedBoxGeometry(width, height, depth, segments = 2, radius = 0.002) {
  const segs = Math.max(1, segments);
  const r = Math.min(radius, width * 0.45, height * 0.45, depth * 0.45);
  const geom = new THREE.BoxGeometry(1, 1, 1, segs * 2 + 1, segs * 2 + 1, segs * 2 + 1);
  const pos = geom.attributes.position;
  const nor = geom.attributes.normal;
  const hx = Math.max(0, width * 0.5 - r);
  const hy = Math.max(0, height * 0.5 - r);
  const hz = Math.max(0, depth * 0.5 - r);
  const v = new THREE.Vector3();
  const n = new THREE.Vector3();

  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    const sx = Math.sign(v.x);
    const sy = Math.sign(v.y);
    const sz = Math.sign(v.z);

    // Map box surface smoothly onto rounded-box superellipsoid corner shells
    const cx = Math.max(0, Math.abs(v.x) - 0.5 + 1e-6);
    const cy = Math.max(0, Math.abs(v.y) - 0.5 + 1e-6);
    const cz = Math.max(0, Math.abs(v.z) - 0.5 + 1e-6);

    // Smooth corner projection using inner box clamp
    const rawX = v.x * width;
    const rawY = v.y * height;
    const rawZ = v.z * depth;
    const ix = clamp(rawX, -hx, hx);
    const iy = clamp(rawY, -hy, hy);
    const iz = clamp(rawZ, -hz, hz);

    n.set(rawX - ix, rawY - iy, rawZ - iz);
    if (n.lengthSq() < 1e-12) {
      n.set(sx * (cx > 0 ? 1 : 0), sy * (cy > 0 ? 1 : 0), sz * (cz > 0 ? 1 : 0));
      if (n.lengthSq() < 1e-12) n.fromBufferAttribute(nor, i);
    }
    n.normalize();
    pos.setXYZ(i, ix + n.x * r, iy + n.y * r, iz + n.z * r);
    nor.setXYZ(i, n.x, n.y, n.z);
  }
  pos.needsUpdate = true;
  nor.needsUpdate = true;
  return geom;
}

function roundedHexShape(a, k, fillet) {
  const outline = [
    [a, 0],
    [a * 0.5, k],
    [-a * 0.5, k],
    [-a, 0],
    [-a * 0.5, -k],
    [a * 0.5, -k],
  ];
  const path = new THREE.Shape();
  for (let i = 0; i < outline.length; i++) {
    const v = new THREE.Vector2(...outline[i]);
    const toward = (j) =>
      new THREE.Vector2(...outline[(i + j + outline.length) % outline.length])
        .sub(v)
        .setLength(fillet)
        .add(v);
    const pA = toward(-1);
    const pB = toward(1);
    if (i === 0) path.moveTo(pA.x, pA.y);
    else path.lineTo(pA.x, pA.y);
    path.quadraticCurveTo(v.x, v.y, pB.x, pB.y);
  }
  path.closePath();
  return path;
}

function extrudeCentered(shape, thickness, bevel) {
  const b = Math.min(bevel, thickness * 0.42);
  const depth = Math.max(0.0005, thickness - 2 * b);
  const g = new THREE.ExtrudeGeometry(shape, {
    bevelEnabled: b > 0,
    bevelSize: b,
    bevelThickness: b,
    bevelSegments: 3,
    depth,
    curveSegments: 12,
  });
  g.translate(0, 0, -thickness * 0.5 + b);
  return mergeVertices(g, 1e-6);
}

function createHexSlabGeometry(outerHalfX, halfZ, thickness, bevel, fillet = 0.015) {
  const s = roundedHexShape(outerHalfX, halfZ, fillet);
  const g = extrudeCentered(s, thickness, bevel);
  g.rotateX(-PI / 2);
  return g;
}

// Internal 6061-T6 CNC structural deck plate with 6 mounting lugs + 6 weight-relief pockets
function createAluminumDeckPlateGeometry(rScale, thickness = 0.004) {
  const a = 0.212 * rScale;
  const k = 0.142 * rScale;
  const s = roundedHexShape(a, k, 0.012 * rScale);

  // Add 6 weight-relief oval/circular pockets punched out of the aluminum plate
  const pocketAngles = [0, 60, 120, 180, 240, 300];
  for (const deg of pocketAngles) {
    const rad = deg * DEG2RAD;
    const rx = 0.108 * rScale * Math.cos(rad);
    const ry = 0.080 * rScale * Math.sin(rad);
    const hole = new THREE.Path();
    hole.absellipse(rx, ry, 0.024 * rScale, 0.016 * rScale, 0, PI * 2, true, rad);
    s.holes.push(hole);
  }

  // Central cable routing pass-through
  const centerHole = new THREE.Path();
  centerHole.absarc(0, 0, 0.020 * rScale, 0, PI * 2, true);
  s.holes.push(centerHole);

  const g = extrudeCentered(s, thickness, 0.0006);
  g.rotateX(-PI / 2);
  return g;
}

function createForkGeometry(length, r1, r2, slotCenters, thickness) {
  const s = new THREE.Shape();
  s.moveTo(0, -r1);
  s.lineTo(length, -r2);
  s.absarc(length, 0, r2, -PI / 2, PI / 2, false);
  s.lineTo(0, r1);
  s.absarc(0, 0, r1, PI / 2, PI * 1.5, false);
  s.closePath();

  const slotR = Math.min(0.0058, r2 * 0.42);
  const slotHalf = Math.min(0.0125, length * 0.09);
  for (const center of slotCenters) {
    if (center - slotHalf - slotR < r1 * 0.8 || center + slotHalf + slotR > length - r2 * 0.8) continue;
    const u = new THREE.Path();
    const a = center - slotHalf;
    const b = center + slotHalf;
    u.moveTo(a, slotR);
    u.lineTo(b, slotR);
    u.absarc(b, 0, slotR, PI / 2, -PI / 2, true);
    u.lineTo(a, -slotR);
    u.absarc(a, 0, slotR, -PI / 2, -1.5 * PI, true);
    u.closePath();
    s.holes.push(u);
  }
  return extrudeCentered(s, thickness, Math.min(0.00125, thickness * 0.22));
}

function createShinGeometry(tibiaLen, wallThickness) {
  const startX = 0.015;
  const endX = Math.max(0.09, tibiaLen - 0.035);
  const rRoot = 0.015;
  const rTip = 0.008;
  const s = new THREE.Shape();
  s.moveTo(startX, -rRoot);
  s.lineTo(endX, -rTip);
  s.lineTo(endX, rTip);
  s.lineTo(startX, rRoot);
  s.absarc(startX, 0, rRoot, PI / 2, PI * 1.5, false);
  s.closePath();

  const depth = 0.016 + wallThickness * 1.15; // nominal at 7mm -> ~0.024 m (rig.js 0.048*0.5)
  return extrudeCentered(s, depth, 0.003);
}

// Engineering Von Mises stress colormap (0 -> blue, 0.3 -> cyan, 0.55 -> green, 0.8 -> amber, 1.0 -> red)
function stressColor(norm, outColor) {
  const t = clamp(norm, 0, 1);
  let r = 0, g = 0, b = 0;
  if (t < 0.28) {
    const u = t / 0.28;
    r = 0.11 * (1 - u) + 0.02 * u;
    g = 0.31 * (1 - u) + 0.71 * u;
    b = 0.85 * (1 - u) + 0.83 * u;
  } else if (t < 0.55) {
    const u = (t - 0.28) / 0.27;
    r = 0.02 * (1 - u) + 0.13 * u;
    g = 0.71 * (1 - u) + 0.77 * u;
    b = 0.83 * (1 - u) + 0.37 * u;
  } else if (t < 0.80) {
    const u = (t - 0.55) / 0.25;
    r = 0.13 * (1 - u) + 0.96 * u;
    g = 0.77 * (1 - u) + 0.62 * u;
    b = 0.37 * (1 - u) + 0.04 * u;
  } else {
    const u = (t - 0.80) / 0.20;
    r = 0.96 * (1 - u) + 0.94 * u;
    g = 0.62 * (1 - u) + 0.26 * u;
    b = 0.04 * (1 - u) + 0.26 * u;
  }
  outColor.setRGB(r, g, b);
  return outColor;
}

export const PART_CATALOG = [
  { id: 'Upper_shell', label: '陶瓷白上壳 Upper Shell (4片)', material: 'PA12-CF15 喷瓷清漆', massG: 340, stage: 6 },
  { id: 'Inset_deck', label: '顶部检修盖板 Service Cover', material: 'PA12-CF15 哑光面漆', massG: 165, stage: 7 },
  { id: 'Turret', label: '顶部 LiDAR 旋转扫描转台', material: '6061-T6 / PA12-CF15 / BK7', massG: 322, stage: 8 },
  { id: 'Internal_6061_Upper', label: '6061-T6 上层铝合金结构板', material: 'CNC Al 6061-T6 (5 mm)', massG: 465, stage: 2 },
  { id: 'Internal_6061_Lower', label: '6061-T6 下层铝合金结构板', material: 'CNC Al 6061-T6 (5 mm)', massG: 485, stage: 1 },
  { id: 'Main_Controller', label: 'STM32H7 + Jetson 主控 PCB', material: 'FR-4 6层板 / 电调 PDB', massG: 260, stage: 3 },
  { id: 'Battery', label: '6S 22.2V LiPo 动力电池包', material: '石墨阻燃铠甲壳', massG: 740, stage: 3 },
  { id: 'Lower_shell', label: '朱红底盘护裙 Lower Skirt', material: 'PA12-CF15 朱红清漆', massG: 145, stage: 1 },
  { id: 'Scanner', label: '侧向线激光扫描模组', material: 'BK7 光学玻璃 / 石墨筒', massG: 58, stage: 7 },
  { id: 'Mount_RF', label: '右前一号腿总成 (RF)', material: 'PA12-CF15 + 3×HB150舵机', massG: 605, stage: 5 },
  { id: 'Mount_RM', label: '右中二号腿总成 (RM)', material: 'PA12-CF15 + 3×HB150舵机', massG: 605, stage: 5 },
  { id: 'Mount_RR', label: '右后三号腿总成 (RR)', material: 'PA12-CF15 + 3×HB150舵机', massG: 605, stage: 5 },
  { id: 'Mount_LF', label: '左前四号腿总成 (LF)', material: 'PA12-CF15 + 3×HB150舵机', massG: 605, stage: 4 },
  { id: 'Mount_LM', label: '左中五号腿总成 (LM)', material: 'PA12-CF15 + 3×HB150舵机', massG: 605, stage: 4 },
  { id: 'Mount_LR', label: '左后六号腿总成 (LR)', material: 'PA12-CF15 + 3×HB150舵机', massG: 605, stage: 4 },
];

export const ASSEMBLY_STAGES = [
  { step: 0, title: '空工装基准台', desc: '阶段 0/8：装配台零位标定与防静电工装就绪。' },
  { step: 1, title: '朱红底壳与下层 6061 甲板', desc: '阶段 1/8：定位朱红底裙护板与 CNC 6061-T6 下层主承载结构板。' },
  { step: 2, title: '上层 6061 骨架与立柱', desc: '阶段 2/8：锁紧 6 颗 M4 镀镍六角立柱与上层 6061-T6 减重结构板。' },
  { step: 3, title: '6S 电池包与双核主控', desc: '阶段 3/8：安装 6S LiPo 电池、STM32H7/Jetson Orin 主控 PCB 与 CAN-FD 线束。' },
  { step: 4, title: '左侧三足模块 (LF/LM/LR)', desc: '阶段 4/8：挂载左侧 3 条 3-DoF 机械腿（9 颗总线舵机 + PA12-CF15 双桁架）。' },
  { step: 5, title: '右侧三足模块 (RF/RM/RR)', desc: '阶段 5/8：挂载右侧 3 条 3-DoF 机械腿并安装 12 mm TPU 95A 防滑足垫。' },
  { step: 6, title: '陶瓷白上壳与光学狭缝', desc: '阶段 6/8：扣合陶瓷白六边形主壳、中缝密封垫圈与双前视光学狭缝。' },
  { step: 7, title: '检修顶盖与侧向激光头', desc: '阶段 7/8：紧固 6 颗顶盖六角螺钉、4 颗状态 LED 与侧向线激光扫描头。' },
  { step: 8, title: '顶部 LiDAR 转台与总检', desc: '阶段 8/8：完整整机总装、18 舵机零点标定与顶部 LiDAR 激光联调。' },
];

export function createHX7System(scene) {
  const clippingPlanes = [];

  function makeMat(name, opts) {
    const isPhys = opts.clearcoat !== undefined;
    const mat = isPhys
      ? new THREE.MeshPhysicalMaterial({
          color: opts.color,
          roughness: opts.roughness,
          metalness: opts.metalness ?? 0,
          clearcoat: opts.clearcoat,
          clearcoatRoughness: opts.clearcoatRoughness ?? 0.22,
          clippingPlanes,
          clipShadows: true,
        })
      : new THREE.MeshStandardMaterial({
          color: opts.color,
          roughness: opts.roughness,
          metalness: opts.metalness ?? 0,
          emissive: opts.emissive ?? 0x000000,
          emissiveIntensity: opts.emissiveIntensity ?? 0,
          clippingPlanes,
          clipShadows: true,
        });
    mat.name = name;
    return mat;
  }

  const materials = {
    porcelain: makeMat('01 Porcelain | F2F1ED', { color: 0xf2f1ed, roughness: 0.40, metalness: 0.0, clearcoat: 0.36, clearcoatRoughness: 0.22 }),
    matteDeck: makeMat('02 Matte Deck | E4E3DE', { color: 0xe4e3de, roughness: 0.54, metalness: 0.0 }),
    vermilion: makeMat('03 Signal Vermilion | E3412B', { color: 0xe3412b, roughness: 0.32, metalness: 0.0, clearcoat: 0.56, clearcoatRoughness: 0.20 }),
    aluminum6061: makeMat('04 Brushed 6061-T6 | BFC8D1', { color: 0xbfc8d1, roughness: 0.28, metalness: 0.85 }),
    graphite: makeMat('05 Graphite | 27292D', { color: 0x27292d, roughness: 0.45, metalness: 0.22 }),
    pcbGreen: makeMat('06 Main PCB | 0F4C3A', { color: 0x0f4c3a, roughness: 0.42, metalness: 0.16 }),
    copper: makeMat('07 Copper Trace | D48C46', { color: 0xd48c46, roughness: 0.28, metalness: 0.86 }),
    nickel: makeMat('08 Nickel | CFD3D8', { color: 0xcfd3d8, roughness: 0.25, metalness: 0.88 }),
    opticalGlass: makeMat('09 Optical Glass | 0D0F12', { color: 0x0d0f12, roughness: 0.10, metalness: 0.08, clearcoat: 1.0, clearcoatRoughness: 0.06 }),
    elastomer: makeMat('10 Elastomer TPU 95A | 1C1D20', { color: 0x1c1d20, roughness: 0.86, metalness: 0.0 }),
    statusLed: makeMat('11 Status LED | FF3016', { color: 0xd11d0c, roughness: 0.28, emissive: 0xff3016, emissiveIntensity: 1.65 }),
    pcbLed: makeMat('12 Controller Heartbeat | 0FB59B', { color: 0x0fb59b, roughness: 0.25, emissive: 0x0fb59b, emissiveIntensity: 1.75 }),
  };

  const robotMaterialList = Object.values(materials);

  // World stage wrapper tilted cleanly when climbing a slope
  const worldRoot = new THREE.Group();
  worldRoot.name = 'HX7_World_Root';
  scene.add(worldRoot);

  // Calibrated Studio Floor + Slope Ramp + Obstacle Bar + Foot Contact Shadows
  const terrainGroup = new THREE.Group();
  terrainGroup.name = 'Studio_Terrain';
  worldRoot.add(terrainGroup);

  const shadowFloor = new THREE.Mesh(
    new THREE.PlaneGeometry(6.0, 6.0),
    new THREE.ShadowMaterial({ color: 0x040709, opacity: 0.42, transparent: true, depthWrite: false })
  );
  shadowFloor.rotation.x = -PI / 2;
  shadowFloor.position.y = -0.0005;
  shadowFloor.receiveShadow = true;
  terrainGroup.add(shadowFloor);

  // Subtle calibrated industrial grid & circular measurement ring
  const gridHelper = new THREE.GridHelper(2.4, 24, 0x26444b, 0x16282e);
  gridHelper.position.y = 0.0002;
  gridHelper.material.transparent = true;
  gridHelper.material.opacity = 0.55;
  terrainGroup.add(gridHelper);

  const ringMesh = new THREE.Mesh(
    new THREE.RingGeometry(0.41, 0.416, 72),
    new THREE.MeshBasicMaterial({ color: 0x0fb59b, transparent: true, opacity: 0.24, side: THREE.DoubleSide, depthWrite: false })
  );
  ringMesh.rotation.x = -PI / 2;
  ringMesh.position.y = 0.0005;
  terrainGroup.add(ringMesh);

  // Soft contact shadow disc textures
  function makeContactTex(isRing) {
    const c = document.createElement('canvas');
    c.width = c.height = 128;
    const g = c.getContext('2d');
    const grad = g.createRadialGradient(64, 64, 0, 64, 64, 63);
    if (isRing) {
      grad.addColorStop(0, 'rgba(15,181,155,0)');
      grad.addColorStop(0.58, 'rgba(15,181,155,0)');
      grad.addColorStop(0.76, 'rgba(15,181,155,0.42)');
      grad.addColorStop(0.95, 'rgba(15,181,155,0)');
      grad.addColorStop(1, 'rgba(15,181,155,0)');
    } else {
      grad.addColorStop(0, 'rgba(3,7,10,0.68)');
      grad.addColorStop(0.45, 'rgba(3,7,10,0.28)');
      grad.addColorStop(1, 'rgba(3,7,10,0)');
    }
    g.fillStyle = grad;
    g.fillRect(0, 0, 128, 128);
    return new THREE.CanvasTexture(c);
  }
  const softShadowTex = makeContactTex(false);
  const footRingTex = makeContactTex(true);

  const bodyShadowDisc = new THREE.Mesh(
    new THREE.PlaneGeometry(0.76, 0.62),
    new THREE.MeshBasicMaterial({ map: softShadowTex, transparent: true, opacity: 0.34, depthWrite: false })
  );
  bodyShadowDisc.rotation.x = -PI / 2;
  bodyShadowDisc.position.y = 0.0006;
  terrainGroup.add(bodyShadowDisc);

  const footContactDots = LEG_DEFS.map(() => {
    const dot = new THREE.Mesh(
      new THREE.PlaneGeometry(0.068, 0.068),
      new THREE.MeshBasicMaterial({ map: softShadowTex, transparent: true, opacity: 0.55, depthWrite: false })
    );
    dot.rotation.x = -PI / 2;
    dot.position.y = 0.0008;
    const halo = new THREE.Mesh(
      new THREE.PlaneGeometry(0.10, 0.10),
      new THREE.MeshBasicMaterial({ map: footRingTex, transparent: true, opacity: 0.35, depthWrite: false })
    );
    halo.rotation.x = -PI / 2;
    halo.position.y = 0.0010;
    terrainGroup.add(dot, halo);
    return { dot, halo };
  });

  // Calibrated 45 mm industrial step/bar obstacle (shown when obstacleMode active)
  const obstacleMesh = new THREE.Group();
  obstacleMesh.name = 'Obstacle_Bar';
  const obsMain = new THREE.Mesh(
    createRoundedBoxGeometry(0.068, 0.044, 0.78, 2, 0.004),
    new THREE.MeshStandardMaterial({ color: 0x26353d, roughness: 0.52, metalness: 0.35 })
  );
  obsMain.position.set(0.11, 0.022, 0);
  obsMain.castShadow = true;
  obsMain.receiveShadow = true;
  const obsStripe = new THREE.Mesh(
    new THREE.BoxGeometry(0.070, 0.005, 0.782),
    new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.4, emissive: 0xf59e0b, emissiveIntensity: 0.25 })
  );
  obsStripe.position.set(0.11, 0.041, 0);
  obstacleMesh.add(obsMain, obsStripe);
  obstacleMesh.visible = false;
  terrainGroup.add(obstacleMesh);

  // Robot Assembly Root
  const root = new THREE.Group();
  root.name = 'HX7_Robot';
  worldRoot.add(root);

  const body = new THREE.Group();
  body.name = 'Chassis';
  body.rotation.order = 'YZX';
  root.add(body);

  // Sub-assembly registry & interactive handle lists
  let partGroups = {};
  let legs = [];
  let puckGroup = null;
  let turretLaserGroup = null;
  let sideLaserGroup = null;
  let sideLaserBeam = null;
  let dragHandles = [];
  let outlineGroup = new THREE.Group();
  outlineGroup.name = 'Selection_Outlines';
  scene.add(outlineGroup);

  const outlineMat = new THREE.LineBasicMaterial({
    color: 0x0fb59b,
    transparent: true,
    opacity: 0.96,
    depthTest: true,
  });

  let currentParams = { ...DEFAULT_PARAMS };
  let activeHighlightIds = [];
  let currentExplode = 0;
  let currentExplodeMode = 'full'; // 'full' | 'hatch'
  let currentAssemblyStep = 8;

  // Helpers to build meshes & tag part metadata cleanly
  function tagSubtree(obj, meta) {
    obj.userData = { ...obj.userData, ...meta };
    obj.traverse((child) => {
      if (child.isMesh) {
        child.userData = { ...child.userData, ...meta };
        child.castShadow = true;
        child.receiveShadow = true;
      }
    });
  }

  function addBox(parent, name, mat, x, y, z, w, h, d, r = 0.0015) {
    const m = new THREE.Mesh(createRoundedBoxGeometry(w, h, d, 2, r), mat);
    m.name = name;
    m.position.set(x, y, z);
    parent.add(m);
    return m;
  }

  function addShaft(parent, name, mat, x, y, z, rTop, h, axis = 'y', rBot = rTop, seg = 28) {
    const m = new THREE.Mesh(new THREE.CylinderGeometry(rTop, rBot, h, seg), mat);
    m.name = name;
    m.position.set(x, y, z);
    if (axis === 'z') m.rotation.x = PI / 2;
    if (axis === 'x') m.rotation.z = -PI / 2;
    parent.add(m);
    return m;
  }

  function addRing(parent, name, mat, x, y, z, r, tube, axis = 'y') {
    const m = new THREE.Mesh(new THREE.TorusGeometry(r, tube, 10, 48), mat);
    m.name = name;
    m.position.set(x, y, z);
    if (axis === 'y') m.rotation.x = PI / 2;
    if (axis === 'x') m.rotation.y = PI / 2;
    parent.add(m);
    return m;
  }

  function disposeGroup(grp) {
    grp.traverse((child) => {
      if (child.geometry && !child.userData?.sharedGeom) {
        child.geometry.dispose();
      }
    });
    grp.clear();
  }

  // ============================================================================
  // Parametric Rebuild of HX-7 Hexapod (called at startup & on slider change)
  // ============================================================================
  function buildRobot(params = DEFAULT_PARAMS) {
    currentParams = { ...DEFAULT_PARAMS, ...params };
    disposeGroup(body);
    partGroups = {};
    legs = [];
    dragHandles = [];

    const rScale = currentParams.chassis_radius_mm / 250;
    const F = currentParams.femur_length_mm / 1000;
    const I = currentParams.tibia_length_mm / 1000;
    const C = COXA_LENGTH_M;
    const wall = currentParams.leg_wall_mm / 1000; // nominal 0.007 m

    const aHex = 0.250 * rScale;
    const kHex = 0.165 * rScale;

    // 1. Upper Porcelain Ceramic Hull
    const upperShell = new THREE.Group();
    upperShell.name = 'Upper_shell';
    body.add(upperShell);

    const hullMesh = new THREE.Mesh(
      createHexSlabGeometry(aHex, kHex, 0.068, 0.009, 0.015 * rScale),
      materials.porcelain
    );
    hullMesh.name = 'Ceramic_hull';
    hullMesh.position.set(0, 0.004, 0);
    upperShell.add(hullMesh);

    // Front optical slits
    for (const k of [-1, 1]) {
      const slit = addBox(
        upperShell,
        'Optical_slit_' + (k > 0 ? 'R' : 'L'),
        materials.opticalGlass,
        0.1885 * rScale,
        0.008,
        k * 0.082 * rScale,
        0.0055,
        0.0085,
        0.118 * rScale,
        0.002
      );
      slit.rotation.y = -k * Math.atan2(0.33, 0.25);
    }

    // 6 nickel hex socket screws around top deck perimeter
    const screwCorners = [
      [0.165, 0],
      [0.0825, 0.1089],
      [-0.0825, 0.1089],
      [-0.165, 0],
      [-0.0825, -0.1089],
      [0.0825, -0.1089],
    ];
    screwCorners.forEach(([sx, sz], idx) => {
      addShaft(upperShell, 'Deck_screw_' + idx, materials.nickel, sx * rScale, 0.039, sz * rScale, 0.0045, 0.0028, 'y', 0.0045, 20);
      addShaft(upperShell, 'Hex_socket_' + idx, materials.graphite, sx * rScale, 0.0405, sz * rScale, 0.0018, 0.0005, 'y', 0.0018, 6);
    });

    // 4 glowing vermilion status LEDs
    for (let i = 0; i < 4; i++) {
      addBox(upperShell, 'Indicator_' + i, materials.statusLed, (-0.15 + i * 0.015) * rScale, 0.039, 0, 0.008, 0.0032, 0.008, 0.001);
    }
    tagSubtree(upperShell, { partId: 'Upper_shell', label: '陶瓷白上壳 Upper Shell', stage: 6 });
    partGroups.Upper_shell = upperShell;

    // 2. Inset Matte Service Cover
    const insetDeck = new THREE.Group();
    insetDeck.name = 'Inset_deck';
    body.add(insetDeck);
    const deckMesh = new THREE.Mesh(
      createHexSlabGeometry(aHex * 0.78, kHex * 0.78, 0.008, 0.002, 0.012 * rScale),
      materials.matteDeck
    );
    deckMesh.name = 'Service_cover';
    deckMesh.position.set(0, 0.041, 0);
    insetDeck.add(deckMesh);
    tagSubtree(insetDeck, { partId: 'Inset_deck', label: '顶部检修盖板 Service Cover', stage: 7 });
    partGroups.Inset_deck = insetDeck;

    // 3. Rotating Top Optical LiDAR Turret + Volumetric Laser Fan
    const turret = new THREE.Group();
    turret.name = 'Turret';
    turret.position.set(0.02 * rScale, 0.044, 0);
    body.add(turret);

    addShaft(turret, 'Turntable', materials.porcelain, 0, 0.004, 0, 0.037, 0.008, 'y', 0.037, 36);
    addShaft(turret, 'Turret_chamfer', materials.porcelain, 0, 0.0095, 0, 0.033, 0.003, 'y', 0.037, 36);
    addRing(turret, 'Signal_halo', materials.vermilion, 0, 0.020, 0, 0.0305, 0.0019, 'y');

    puckGroup = new THREE.Group();
    puckGroup.name = 'Puck';
    puckGroup.position.set(0, 0.011, 0);
    turret.add(puckGroup);

    addShaft(puckGroup, 'Lidar_window', materials.opticalGlass, 0, 0.008, 0, 0.029, 0.016, 'y', 0.029, 48);
    addShaft(puckGroup, 'Black_crown', materials.opticalGlass, 0, 0.017, 0, 0.027, 0.0022, 'y', 0.029, 48);
    addBox(puckGroup, 'Encoder_light', materials.statusLed, 0.029, 0.008, 0, 0.0038, 0.0055, 0.0105, 0.0012);

    // Volumetric rotating red laser scanning fan attached to LiDAR Puck
    turretLaserGroup = new THREE.Group();
    turretLaserGroup.name = 'Turret_Laser_Fan';
    puckGroup.add(turretLaserGroup);

    const fanShape = new THREE.Shape();
    fanShape.moveTo(0, 0);
    const fanRadius = 0.44;
    const fanHalfAngle = 18 * DEG2RAD;
    fanShape.lineTo(Math.cos(-fanHalfAngle) * fanRadius, Math.sin(-fanHalfAngle) * fanRadius);
    fanShape.absarc(0, 0, fanRadius, -fanHalfAngle, fanHalfAngle, false);
    fanShape.closePath();

    const fanGeo = new THREE.ShapeGeometry(fanShape, 18);
    fanGeo.rotateX(-PI / 2);
    const fanMat = new THREE.MeshBasicMaterial({
      color: 0xff2b1a,
      transparent: true,
      opacity: 0.16,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const fanMesh = new THREE.Mesh(fanGeo, fanMat);
    fanMesh.position.set(0.028, 0.008, 0);
    fanMesh.rotation.z = -0.22; // tilts gently downward toward floor/target
    turretLaserGroup.add(fanMesh);

    const rayLineGeo = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(0.028, 0.008, 0),
      new THREE.Vector3(0.45, -0.09, 0),
    ]);
    const rayLine = new THREE.Line(
      rayLineGeo,
      new THREE.LineBasicMaterial({ color: 0xff4636, transparent: true, opacity: 0.78 })
    );
    turretLaserGroup.add(rayLine);

    // Invisible drag handle proxy for easy turret rotation in partdrag mode
    const turretProxy = new THREE.Mesh(
      new THREE.CylinderGeometry(0.045, 0.045, 0.042, 16),
      new THREE.MeshBasicMaterial({ visible: false })
    );
    turretProxy.name = 'Turret_Drag_Proxy';
    turretProxy.position.set(0, 0.015, 0);
    turretProxy.userData = { dragKind: 'turret', partId: 'Turret', label: '顶部 LiDAR 旋转扫描转台' };
    turret.add(turretProxy);
    dragHandles.push(turretProxy);

    tagSubtree(turret, { partId: 'Turret', label: '顶部 LiDAR 旋转扫描转台', stage: 8 });
    turretProxy.castShadow = false;
    turretProxy.receiveShadow = false;
    fanMesh.castShadow = false;
    fanMesh.receiveShadow = false;
    partGroups.Turret = turret;

    // 4. INTERNAL Brushed Aluminum 6061-T6 Upper & Lower Structural Deck Plates
    const plateUpper = new THREE.Group();
    plateUpper.name = 'Internal_6061_Upper';
    body.add(plateUpper);

    const upperAluMesh = new THREE.Mesh(createAluminumDeckPlateGeometry(rScale, 0.0045), materials.aluminum6061);
    upperAluMesh.name = 'Alu6061_Upper_Plate';
    upperAluMesh.position.set(0, 0.016, 0);
    plateUpper.add(upperAluMesh);

    // 6 CNC radial mounting lugs on upper plate + 6 vertical hex standoffs
    for (const def of LEG_DEFS) {
      const g = getLegGeometry(def, currentParams);
      const lug = addBox(plateUpper, 'Upper_Lug_' + def.id, materials.aluminum6061, g.mx * 0.88, 0.016, g.mz * 0.88, 0.046, 0.0055, 0.032, 0.0012);
      lug.rotation.y = g.az;
      addShaft(plateUpper, 'Standoff_' + def.id, materials.nickel, g.mx * 0.72, -0.003, g.mz * 0.72, 0.0045, 0.036, 'y', 0.0045, 6);
    }
    tagSubtree(plateUpper, { partId: 'Internal_6061_Upper', label: '6061-T6 上层铝合金结构板', stage: 2 });
    partGroups.Internal_6061_Upper = plateUpper;

    const plateLower = new THREE.Group();
    plateLower.name = 'Internal_6061_Lower';
    body.add(plateLower);

    const lowerAluMesh = new THREE.Mesh(createAluminumDeckPlateGeometry(rScale, 0.005), materials.aluminum6061);
    lowerAluMesh.name = 'Alu6061_Lower_Plate';
    lowerAluMesh.position.set(0, -0.022, 0);
    plateLower.add(lowerAluMesh);

    for (const def of LEG_DEFS) {
      const g = getLegGeometry(def, currentParams);
      const lug = addBox(plateLower, 'Lower_Lug_' + def.id, materials.aluminum6061, g.mx * 0.88, -0.022, g.mz * 0.88, 0.046, 0.006, 0.032, 0.0012);
      lug.rotation.y = g.az;
    }
    tagSubtree(plateLower, { partId: 'Internal_6061_Lower', label: '6061-T6 下层铝合金结构板', stage: 1 });
    partGroups.Internal_6061_Lower = plateLower;

    // 5. INTERNAL STM32H7 + Jetson Orin Main Controller PCB (green PCB + copper traces + heatsink!)
    const controller = new THREE.Group();
    controller.name = 'Main_Controller';
    body.add(controller);

    addBox(controller, 'Controller_PCB', materials.pcbGreen, 0.015 * rScale, -0.006, 0, 0.145 * rScale, 0.0032, 0.110 * rScale, 0.0008);
    // Copper power bus bars & PCB traces
    for (let i = -2; i <= 2; i++) {
      addBox(controller, 'Copper_Trace_' + (i + 2), materials.copper, 0.015 * rScale, -0.0041, i * 0.018 * rScale, 0.125 * rScale, 0.0008, 0.0024, 0.0002);
    }
    // Jetson Orin SoM + finned dark graphite heatsink
    addBox(controller, 'Orin_SoM_Base', materials.graphite, 0.025 * rScale, 0.001, 0, 0.068 * rScale, 0.009, 0.056 * rScale, 0.0012);
    for (let f = -3; f <= 3; f++) {
      addBox(controller, 'Heatsink_Fin_' + (f + 3), materials.graphite, 0.025 * rScale, 0.0075, f * 0.0075 * rScale, 0.064 * rScale, 0.006, 0.0022, 0.0004);
    }
    // STM32H7 MCU + 6-channel bus servo CAN/TTL header strip + teal heartbeat LED
    addBox(controller, 'STM32H7_MCU', materials.graphite, -0.036 * rScale, -0.0025, 0.018 * rScale, 0.022, 0.004, 0.022, 0.0005);
    addBox(controller, 'Servo_Bus_Header', materials.copper, -0.042 * rScale, -0.001, -0.024 * rScale, 0.012, 0.007, 0.046 * rScale, 0.0006);
    addBox(controller, 'Controller_LED', materials.pcbLed, -0.022 * rScale, -0.0025, -0.036 * rScale, 0.006, 0.003, 0.006, 0.0008);
    tagSubtree(controller, { partId: 'Main_Controller', label: 'STM32H7 + Jetson 主控 PCB', stage: 3 });
    partGroups.Main_Controller = controller;

    // 6. 6S LiPo Battery Pack (lower belly bay)
    const battery = new THREE.Group();
    battery.name = 'Battery';
    body.add(battery);
    addBox(battery, 'Power_module', materials.graphite, -0.01 * rScale, -0.046, 0, 0.180 * rScale, 0.025, 0.120 * rScale, 0.006);
    for (const sgn of [-1, 1]) {
      addBox(battery, 'Battery_Strap_' + (sgn > 0 ? 'A' : 'B'), materials.vermilion, (-0.01 + sgn * 0.046) * rScale, -0.046, 0, 0.012, 0.027, 0.123 * rScale, 0.0015);
    }
    addBox(battery, 'XT60_Plug', materials.copper, 0.082 * rScale, -0.044, 0.024 * rScale, 0.014, 0.011, 0.018, 0.0015);
    tagSubtree(battery, { partId: 'Battery', label: '6S 22.2V LiPo 动力电池包', stage: 3 });
    partGroups.Battery = battery;

    // 7. Vermilion Lower Skirt & Equator Gasket
    const lowerShell = new THREE.Group();
    lowerShell.name = 'Lower_shell';
    body.add(lowerShell);
    const skirtMesh = new THREE.Mesh(
      createHexSlabGeometry(aHex * 0.88, kHex * 0.88, 0.016, 0.003, 0.013 * rScale),
      materials.vermilion
    );
    skirtMesh.name = 'Vermilion_skirt';
    skirtMesh.position.set(0, -0.035, 0);
    lowerShell.add(skirtMesh);

    const gasketMesh = new THREE.Mesh(
      createHexSlabGeometry(aHex * 1.006, kHex * 1.006, 0.003, 0.0004, 0.015 * rScale),
      materials.graphite
    );
    gasketMesh.name = 'Equator_gasket';
    gasketMesh.position.set(0, -0.0005, 0);
    lowerShell.add(gasketMesh);
    tagSubtree(lowerShell, { partId: 'Lower_shell', label: '朱红底盘护裙 Lower Skirt', stage: 1 });
    partGroups.Lower_shell = lowerShell;

    // 8. Side Line-Laser Scanner Module + Volumetric Fan
    const scanner = new THREE.Group();
    scanner.name = 'Scanner';
    scanner.position.set(0.075 * rScale, 0.006, 0.167 * rScale);
    body.add(scanner);
    addShaft(scanner, 'Laser_barrel', materials.graphite, 0, 0, 0.006, 0.015, 0.015, 'z', 0.017, 28);
    addShaft(scanner, 'Lens', materials.opticalGlass, 0, 0, 0.0145, 0.010, 0.003, 'z', 0.010, 28);
    addRing(scanner, 'Lens_seal', materials.vermilion, 0, 0, 0.0135, 0.013, 0.002, 'z');

    sideLaserGroup = new THREE.Group();
    sideLaserGroup.name = 'Side_Laser_Fan';
    sideLaserGroup.position.set(0, 0, 0.017);
    scanner.add(sideLaserGroup);

    const sideFanGeo = new THREE.BufferGeometry();
    const sVerts = new Float32Array([
      0, 0, 0,
      -0.14, -0.11, 0.28,
      0.14, -0.11, 0.28,
    ]);
    sideFanGeo.setAttribute('position', new THREE.BufferAttribute(sVerts, 3));
    sideFanGeo.computeVertexNormals();
    sideLaserBeam = new THREE.Mesh(
      sideFanGeo,
      new THREE.MeshBasicMaterial({
        color: 0xff2b1a,
        transparent: true,
        opacity: 0.14,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    sideLaserGroup.add(sideLaserBeam);

    const scanStripe = new THREE.Line(
      new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(-0.14, -0.11, 0.28),
        new THREE.Vector3(0.14, -0.11, 0.28),
      ]),
      new THREE.LineBasicMaterial({ color: 0xff4636, transparent: true, opacity: 0.85 })
    );
    sideLaserGroup.add(scanStripe);

    tagSubtree(scanner, { partId: 'Scanner', label: '侧向线激光扫描模组', stage: 7 });
    sideLaserBeam.castShadow = false;
    sideLaserBeam.receiveShadow = false;
    partGroups.Scanner = scanner;

    // 9. Six Articulated 3-DoF Legs (shared parametric geometries per rebuild)
    const coxaGeo = createForkGeometry(C, 0.015, 0.015, [], wall);
    const femurGeo = createForkGeometry(F, 0.017, 0.015, [F * 0.34, F * 0.67], wall);
    const shinGeo = createShinGeometry(I, wall);
    const footPadGeo = new THREE.SphereGeometry(FOOT_RADIUS_M, 24, 16);

    for (const def of LEG_DEFS) {
      const g = getLegGeometry(def, currentParams);
      const id = def.id;
      const mount = new THREE.Group();
      mount.name = 'Mount_' + id;
      mount.position.set(g.mx, 0, g.mz);
      mount.rotation.y = g.az;
      body.add(mount);

      const yaw = new THREE.Group();
      yaw.name = 'Yaw_' + id;
      mount.add(yaw);

      const lift = new THREE.Group();
      lift.name = 'Lift_' + id;
      lift.position.set(C, 0, 0);
      yaw.add(lift);

      const knee = new THREE.Group();
      knee.name = 'Knee_' + id;
      knee.position.set(F, 0, 0);
      lift.add(knee);

      // Hip servo housing & swivel cap
      addBox(mount, id + '_Hip_motor', materials.vermilion, -0.003, -0.004, 0, 0.040, 0.050, 0.0425, 0.008);
      addShaft(yaw, id + '_Swivel', materials.porcelain, 0, 0.024, 0, 0.0155, 0.007, 'y', 0.017, 24);
      addShaft(yaw, id + '_Swivel_pin', materials.nickel, 0, 0.0278, 0, 0.004, 0.0012, 'y', 0.004, 16);
      addBox(yaw, id + '_Pitch_motor', materials.vermilion, C, 0, 0, 0.035, 0.036, 0.040, 0.008);
      addBox(lift, id + '_Knee_motor', materials.vermilion, F, 0, 0, 0.034, 0.035, 0.039, 0.008);

      // Dual Coxa Forks + Dual Lightened Femur Trusses + 4 Hinge Hubs
      for (const sign of [-1, 1]) {
        const sId = id + (sign === 1 ? '_A' : '_B');
        const cMesh = new THREE.Mesh(coxaGeo, materials.porcelain);
        cMesh.name = sId + '_Coxa';
        cMesh.position.set(0, sign * 0.015, 0);
        cMesh.rotation.x = PI / 2;
        cMesh.userData.sharedGeom = true;
        yaw.add(cMesh);

        const fMesh = new THREE.Mesh(femurGeo, materials.porcelain);
        fMesh.name = sId + '_Truss';
        fMesh.position.set(0, 0, sign * (0.020 + wall * 0.5));
        fMesh.userData.sharedGeom = true;
        lift.add(fMesh);

        for (const [hi, hxPos] of [0, F].entries()) {
          const hub = new THREE.Group();
          hub.name = sId + '_Hub_' + hi;
          hub.position.set(hxPos, 0, sign * (0.0225 + wall * 0.5));
          hub.rotation.x = -sign * PI / 2;
          lift.add(hub);
          addShaft(hub, sId + '_Drum_' + hi, materials.vermilion, 0, 0.003, 0, 0.0155, 0.006, 'y', 0.0155, 20);
          addShaft(hub, sId + '_Flange_' + hi, materials.vermilion, 0, 0.008, 0, 0.0127, 0.004, 'y', 0.0155, 20);
          addShaft(hub, sId + '_Pivot_' + hi, materials.nickel, 0, 0.011, 0, 0.0037, 0.002, 'y', 0.0037, 16);
          addShaft(hub, sId + '_Pin_' + hi, materials.nickel, 0, 0.0125, 0, 0.0027, 0.0015, 'y', 0.0037, 14);
        }
      }

      // Vermilion Femur Cross-Braces
      for (const frac of [0.34, 0.67]) {
        addBox(lift, id + '_Brace_' + Math.round(frac * 100), materials.vermilion, F * frac, 0, 0, 0.015, 0.015, 0.042 + wall * 0.4, 0.003);
      }

      // Tapered Porcelain Tibia Shin + Dual Vermilion Clamp Bands + Ferrule + Needle + 12 mm TPU Pad
      const shinMesh = new THREE.Mesh(shinGeo, materials.porcelain);
      shinMesh.name = id + '_Tapered_shin';
      shinMesh.userData.sharedGeom = true;
      knee.add(shinMesh);

      const bandDepth = 0.020 + wall * 0.9;
      for (const [frac, bw] of [[0.24, 0.013], [0.68, 0.020]]) {
        const bx = I * frac;
        const bh = 0.036 - 0.013 * frac;
        addBox(knee, id + '_Band_' + Math.round(frac * 100), materials.vermilion, bx, 0, 0, bw, bh, bandDepth, 0.003);
      }

      const ferruleX = Math.max(0.095, I - 0.032);
      const needleX = Math.max(0.11, I - 0.018);
      addShaft(knee, id + '_Ferrule', materials.vermilion, ferruleX, 0, 0, 0.012, 0.006, 'x', 0.012, 20);
      addShaft(knee, id + '_Needle', materials.vermilion, needleX, 0, 0, 0.0045, 0.023, 'x', 0.012, 20);

      const footPad = new THREE.Mesh(footPadGeo, materials.elastomer);
      footPad.name = id + '_Pad';
      footPad.position.set(I - 0.006, 0, 0);
      footPad.userData.sharedGeom = true;
      knee.add(footPad);

      // Generous invisible drag sphere at foot tip for effortless partdrag IK
      const footProxy = new THREE.Mesh(
        new THREE.SphereGeometry(0.036, 12, 10),
        new THREE.MeshBasicMaterial({ visible: false })
      );
      footProxy.name = id + '_Foot_Drag_Proxy';
      footProxy.position.set(I - 0.006, 0, 0);
      footProxy.userData = { dragKind: 'foot', legId: id, partId: 'Mount_' + id, label: def.label };
      knee.add(footProxy);
      dragHandles.push(footProxy);

      const legStage = def.side < 0 ? 4 : 5;
      tagSubtree(mount, { partId: 'Mount_' + id, legId: id, label: def.label, stage: legStage });
      footProxy.castShadow = false;
      footProxy.receiveShadow = false;

      partGroups['Mount_' + id] = mount;
      legs.push({
        id,
        def,
        geom: g,
        mount,
        yaw,
        lift,
        knee,
        footPad,
      });
    }

    // Re-apply active selection outlines & explode/assembly state after rebuild
    applyExplodeAndAssembly(currentExplode, currentExplodeMode, currentAssemblyStep);
    setHighlightedParts(activeHighlightIds);
    rebuildFeaCloud();
  }

  // ============================================================================
  // Explode & 8-Stage Assembly Positioning
  // ============================================================================
  function applyExplodeAndAssembly(explodePct = 0, explodeMode = 'full', assemblyStep = 8) {
    currentExplode = clamp(explodePct, 0, 100);
    currentExplodeMode = explodeMode;
    currentAssemblyStep = clamp(Math.round(assemblyStep), 0, 8);
    const e = currentExplode / 100;
    const rScale = currentParams.chassis_radius_mm / 250;
    const C = COXA_LENGTH_M;
    const F = currentParams.femur_length_mm / 1000;

    // Visibility by 0-8 assembly stage
    for (const [id, grp] of Object.entries(partGroups)) {
      const stage = grp.userData?.stage ?? 1;
      grp.visible = currentAssemblyStep >= stage;
    }

    // Smooth vertical/radial explode offsets
    const hatchOnly = explodeMode === 'hatch';
    if (partGroups.Upper_shell) {
      partGroups.Upper_shell.position.y = (hatchOnly ? 0.115 : 0.092) * e;
    }
    if (partGroups.Inset_deck) {
      partGroups.Inset_deck.position.y = (hatchOnly ? 0.175 : 0.142) * e;
    }
    if (partGroups.Turret) {
      partGroups.Turret.position.set(0.02 * rScale, 0.044 + (hatchOnly ? 0.215 : 0.188) * e, 0);
    }
    if (partGroups.Internal_6061_Upper) {
      partGroups.Internal_6061_Upper.position.y = (hatchOnly ? 0.032 : 0.036) * e;
    }
    if (partGroups.Main_Controller) {
      partGroups.Main_Controller.position.y = (hatchOnly ? 0.012 : 0.0) * e;
    }
    if (partGroups.Internal_6061_Lower) {
      partGroups.Internal_6061_Lower.position.y = (hatchOnly ? -0.010 : -0.032) * e;
    }
    if (partGroups.Battery) {
      partGroups.Battery.position.y = (hatchOnly ? -0.018 : -0.088) * e;
    }
    if (partGroups.Lower_shell) {
      partGroups.Lower_shell.position.y = (hatchOnly ? -0.028 : -0.125) * e;
    }
    if (partGroups.Scanner) {
      partGroups.Scanner.position.set(0.075 * rScale, 0.006 + (hatchOnly ? 0.05 : 0.02) * e, (0.167 + 0.065 * e) * rScale);
    }

    const legSpread = hatchOnly ? e * 0.18 : e;
    for (const l of legs) {
      const g = l.geom;
      l.mount.position.set(
        g.mx + legSpread * 0.088 * Math.cos(g.az),
        0,
        g.mz - legSpread * 0.088 * Math.sin(g.az)
      );
      l.lift.position.x = C + legSpread * 0.038;
      l.knee.position.x = F + legSpread * 0.046;
    }
  }

  // ============================================================================
  // Crisp Cyan #0fb59b EdgesGeometry Selection Outline (NEVER tints PBR!)
  // ============================================================================
  function setHighlightedParts(partIds) {
    activeHighlightIds = Array.isArray(partIds) ? partIds.filter(Boolean) : partIds ? [partIds] : [];
    // Dispose old line segments
    outlineGroup.traverse((c) => {
      if (c.geometry) c.geometry.dispose();
    });
    outlineGroup.clear();

    for (const pid of activeHighlightIds) {
      const target = partGroups[pid];
      if (!target || !target.visible) continue;
      target.traverse((child) => {
        if (!child.isMesh || !child.geometry || !child.visible) return;
        if (child.userData?.dragKind) return; // skip invisible proxy spheres
        if (child.name.includes('Laser') || child.name.includes('Fan')) return;
        const edges = new THREE.EdgesGeometry(child.geometry, 26);
        const line = new THREE.LineSegments(edges, outlineMat);
        line.userData.sourceMesh = child;
        line.matrixAutoUpdate = false;
        outlineGroup.add(line);
      });
    }
    syncHighlightMatrices();
  }

  function syncHighlightMatrices() {
    if (outlineGroup.children.length === 0) return;
    root.updateMatrixWorld(true);
    for (const line of outlineGroup.children) {
      const src = line.userData.sourceMesh;
      if (src) {
        line.visible = src.visible;
        line.matrix.copy(src.matrixWorld);
      }
    }
  }

  // ============================================================================
  // Real-Time Section Clipping Plane (renderer.localClippingEnabled)
  // ============================================================================
  const clipPlane = new THREE.Plane(new THREE.Vector3(-1, 0, 0), 0);
  const clipVisual = new THREE.Group();
  clipVisual.name = 'Section_Plane_Indicator';
  clipVisual.visible = false;
  const clipFrame = new THREE.LineLoop(
    new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(-0.46, -0.24, 0),
      new THREE.Vector3(0.46, -0.24, 0),
      new THREE.Vector3(0.46, 0.28, 0),
      new THREE.Vector3(-0.46, 0.28, 0),
    ]),
    new THREE.LineBasicMaterial({ color: 0x0fb59b, transparent: true, opacity: 0.72 })
  );
  clipVisual.add(clipFrame);
  worldRoot.add(clipVisual);

  function setSectionPlane(enabled, axis = 'x', posPct = 0, inverted = false) {
    clippingPlanes.length = 0;
    clipVisual.visible = !!enabled;
    const sideMode = enabled ? THREE.DoubleSide : THREE.FrontSide;
    for (const m of robotMaterialList) {
      m.side = sideMode;
      m.needsUpdate = true;
    }
    if (!enabled) return;

    const sign = inverted ? 1 : -1;
    const range = axis === 'y' ? 0.16 : 0.42;
    const centerY = axis === 'y' ? 0.13 : 0;
    const coord = centerY + (posPct / 100) * range;

    if (axis === 'x') {
      clipPlane.set(new THREE.Vector3(sign, 0, 0), -sign * coord);
      clipVisual.rotation.set(0, PI / 2, 0);
      clipVisual.position.set(coord, 0.13, 0);
    } else if (axis === 'y') {
      clipPlane.set(new THREE.Vector3(0, sign, 0), -sign * coord);
      clipVisual.rotation.set(PI / 2, 0, 0);
      clipVisual.position.set(0, coord, 0);
    } else {
      clipPlane.set(new THREE.Vector3(0, 0, sign), -sign * coord);
      clipVisual.rotation.set(0, 0, 0);
      clipVisual.position.set(0, 0.13, coord);
    }
    clippingPlanes.push(clipPlane);
  }

  // ============================================================================
  // 18-DoF Skeleton Avatar + Collision Proxy Capsules + Support Polygon + CoM
  // ============================================================================
  const avatarGroup = new THREE.Group();
  avatarGroup.name = 'Skeleton_Avatar_Overlay';
  avatarGroup.visible = false;
  worldRoot.add(avatarGroup);

  const supportGroup = new THREE.Group();
  supportGroup.name = 'Support_Polygon_Overlay';
  supportGroup.visible = false;
  worldRoot.add(supportGroup);

  const boneMat = new THREE.LineBasicMaterial({ color: 0x0fb59b, transparent: true, opacity: 0.95, depthTest: false });
  const jointMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8, depthTest: false });
  const axisMat = new THREE.LineBasicMaterial({ color: 0xf59e0b, transparent: true, opacity: 0.9, depthTest: false });
  const capsuleMat = new THREE.MeshBasicMaterial({ color: 0x0fb59b, wireframe: true, transparent: true, opacity: 0.22 });

  const boneGeo = new THREE.BufferGeometry();
  const boneLines = new THREE.LineSegments(boneGeo, boneMat);
  boneLines.renderOrder = 10;
  avatarGroup.add(boneLines);

  const axisGeo = new THREE.BufferGeometry();
  const axisLines = new THREE.LineSegments(axisGeo, axisMat);
  axisLines.renderOrder = 11;
  avatarGroup.add(axisLines);

  // 24 joint spheres (6 legs * 4 keypoints: mount, lift, knee, foot)
  const jointSpheres = [];
  const jSphereGeo = new THREE.SphereGeometry(0.0085, 12, 10);
  for (let i = 0; i < 24; i++) {
    const sp = new THREE.Mesh(jSphereGeo, jointMat);
    sp.renderOrder = 12;
    avatarGroup.add(sp);
    jointSpheres.push(sp);
  }

  // 12 collision proxy capsules (6 femurs + 6 tibias)
  const proxyCapsules = [];
  const capGeo = new THREE.CylinderGeometry(0.021, 0.021, 1.0, 10, 1, true);
  for (let i = 0; i < 12; i++) {
    const cap = new THREE.Mesh(capGeo, capsuleMat);
    avatarGroup.add(cap);
    proxyCapsules.push(cap);
  }

  // Support polygon fill + outline + CoM plumb line + margin vector
  const polyFillMat = new THREE.MeshBasicMaterial({
    color: 0x22c55e,
    transparent: true,
    opacity: 0.18,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const polyFillMesh = new THREE.Mesh(new THREE.BufferGeometry(), polyFillMat);
  polyFillMesh.position.y = 0.0022;
  supportGroup.add(polyFillMesh);

  const polyBorderMat = new THREE.LineBasicMaterial({ color: 0x22c55e, transparent: true, opacity: 0.92 });
  const polyBorderLine = new THREE.LineLoop(new THREE.BufferGeometry(), polyBorderMat);
  polyBorderLine.position.y = 0.0030;
  supportGroup.add(polyBorderLine);

  const comPlumbLine = new THREE.Line(
    new THREE.BufferGeometry(),
    new THREE.LineBasicMaterial({ color: 0xf59e0b, transparent: true, opacity: 0.9 })
  );
  supportGroup.add(comPlumbLine);

  const comSphere = new THREE.Mesh(
    new THREE.SphereGeometry(0.011, 14, 12),
    new THREE.MeshBasicMaterial({ color: 0xf59e0b })
  );
  const comGroundDisc = new THREE.Mesh(
    new THREE.RingGeometry(0.008, 0.015, 24),
    new THREE.MeshBasicMaterial({ color: 0xf59e0b, side: THREE.DoubleSide })
  );
  comGroundDisc.rotation.x = -PI / 2;
  const marginLine = new THREE.Line(
    new THREE.BufferGeometry(),
    new THREE.LineBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.95 })
  );
  supportGroup.add(comSphere, comGroundDisc, marginLine);

  const _upY = new THREE.Vector3(0, 1, 0);
  const _vA = new THREE.Vector3();
  const _vB = new THREE.Vector3();
  const _vDir = new THREE.Vector3();

  function updateAvatarAndSupport(ikState, showAvatar, showSupport, slopeDeg = 0) {
    avatarGroup.visible = !!showAvatar;
    supportGroup.visible = !!(showAvatar || showSupport);

    if (showAvatar && ikState) {
      const bonePts = [];
      const axisPts = [];
      const bp = ikState.bodyPose;
      const bodyCenter = [bp.x, bp.y, bp.z];

      let jIdx = 0;
      let cIdx = 0;
      for (const sol of ikState.legs) {
        const { mount, liftJoint, kneeJoint, footCenter } = sol.fk;
        // Chassis hub -> mount -> lift -> knee -> foot
        bonePts.push(
          bodyCenter[0], bodyCenter[1], bodyCenter[2], mount.x, mount.y, mount.z,
          mount.x, mount.y, mount.z, liftJoint.x, liftJoint.y, liftJoint.z,
          liftJoint.x, liftJoint.y, liftJoint.z, kneeJoint.x, kneeJoint.y, kneeJoint.z,
          kneeJoint.x, kneeJoint.y, kneeJoint.z, footCenter.x, footCenter.y, footCenter.z
        );

        // Local joint rotation axes
        axisPts.push(
          mount.x, mount.y - 0.025, mount.z, mount.x, mount.y + 0.025, mount.z,
          liftJoint.x, liftJoint.y - 0.02, liftJoint.z, liftJoint.x, liftJoint.y + 0.02, liftJoint.z,
          kneeJoint.x, kneeJoint.y - 0.02, kneeJoint.z, kneeJoint.x, kneeJoint.y + 0.02, kneeJoint.z
        );

        const pts = [mount, liftJoint, kneeJoint, footCenter];
        for (const p of pts) {
          jointSpheres[jIdx++].position.set(p.x, p.y, p.z);
        }

        // Orient collision proxy capsules along femur and tibia
        for (const [p0, p1] of [[liftJoint, kneeJoint], [kneeJoint, footCenter]]) {
          const cap = proxyCapsules[cIdx++];
          _vA.set(p0.x, p0.y, p0.z);
          _vB.set(p1.x, p1.y, p1.z);
          _vDir.subVectors(_vB, _vA);
          const len = Math.max(0.01, _vDir.length());
          cap.position.copy(_vA).add(_vB).multiplyScalar(0.5);
          cap.scale.set(1, len, 1);
          cap.quaternion.setFromUnitVectors(_upY, _vDir.normalize());
        }
      }
      boneGeo.setAttribute('position', new THREE.Float32BufferAttribute(bonePts, 3));
      boneGeo.computeBoundingSphere();
      axisGeo.setAttribute('position', new THREE.Float32BufferAttribute(axisPts, 3));
      axisGeo.computeBoundingSphere();
    }

    if (supportGroup.visible && ikState?.support) {
      const sup = ikState.support;
      const hull = sup.hull || [];
      const slopeTan = Math.tan(slopeDeg * DEG2RAD);
      const colHex = !sup.stable ? 0xef4444 : sup.marginMm < 45 ? 0xf59e0b : 0x22c55e;
      polyFillMat.color.setHex(colHex);
      polyBorderMat.color.setHex(colHex);

      if (hull.length >= 3) {
        const borderPts = [];
        const triPts = [];
        for (let i = 0; i < hull.length; i++) {
          const p = hull[i];
          borderPts.push(p.x, p.x * slopeTan + 0.002, p.z);
          if (i >= 1 && i < hull.length - 1) {
            const p0 = hull[0];
            const p1 = hull[i];
            const p2 = hull[i + 1];
            triPts.push(
              p0.x, p0.x * slopeTan + 0.002, p0.z,
              p1.x, p1.x * slopeTan + 0.002, p1.z,
              p2.x, p2.x * slopeTan + 0.002, p2.z
            );
          }
        }
        polyBorderLine.geometry.dispose();
        polyBorderLine.geometry = new THREE.BufferGeometry();
        polyBorderLine.geometry.setAttribute('position', new THREE.Float32BufferAttribute(borderPts, 3));

        polyFillMesh.geometry.dispose();
        polyFillMesh.geometry = new THREE.BufferGeometry();
        polyFillMesh.geometry.setAttribute('position', new THREE.Float32BufferAttribute(triPts, 3));
        polyFillMesh.geometry.computeVertexNormals();
        polyFillMesh.visible = true;
        polyBorderLine.visible = true;
      } else {
        polyFillMesh.visible = false;
        polyBorderLine.visible = false;
      }

      const bp = ikState.bodyPose;
      const cp = sup.comProj;
      const groundAtProj = cp.x * slopeTan + 0.004;
      comSphere.position.set(bp.x, bp.y, bp.z);
      comGroundDisc.position.set(cp.x, groundAtProj, cp.z);

      comPlumbLine.geometry.dispose();
      comPlumbLine.geometry = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(bp.x, bp.y, bp.z),
        new THREE.Vector3(cp.x, groundAtProj, cp.z),
      ]);

      const ne = sup.nearestEdgePt || cp;
      marginLine.geometry.dispose();
      marginLine.geometry = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(cp.x, groundAtProj + 0.002, cp.z),
        new THREE.Vector3(ne.x, ne.x * slopeTan + 0.006, ne.z),
      ]);
    }
  }

  // ============================================================================
  // 3D FEA Von Mises Stress Cloud Overlay (Femur Trusses + Chassis Lugs)
  // ============================================================================
  const feaCloudGroup = new THREE.Group();
  feaCloudGroup.name = 'FEA_VonMises_Cloud';
  feaCloudGroup.visible = false;
  worldRoot.add(feaCloudGroup);

  let feaStressNodes = []; // { legIndex, localPos, baseNorm, isChassis }
  let feaInstanced = null;
  let feaScaleFactor = 0.29; // nominal 24 MPa / 82 MPa
  let externalFeaPts = null;

  function rebuildFeaCloud(simFeaData = null) {
    if (simFeaData) externalFeaPts = simFeaData;
    if (feaInstanced) {
      feaCloudGroup.remove(feaInstanced);
      feaInstanced.geometry.dispose();
      feaInstanced.material.dispose();
      feaInstanced = null;
    }
    feaStressNodes = [];

    const F = currentParams.femur_length_mm / 1000;
    const rScale = currentParams.chassis_radius_mm / 250;

    // Sample high-resolution stress field across all 6 femurs (concentrated at hip root, slot fillets & knee root)
    for (let li = 0; li < legs.length; li++) {
      for (const sideZ of [-0.025, 0.025]) {
        for (let ix = 0; ix <= 10; ix++) {
          const u = ix / 10;
          const x = u * F;
          // Bending stress highest near hip root (u~0.1) & slot corners (u~0.34, 0.67)
          const rootPeak = Math.exp(-Math.pow((u - 0.12) / 0.18, 2));
          const slotPeak = 0.72 * Math.exp(-Math.pow((u - 0.34) / 0.12, 2)) + 0.55 * Math.exp(-Math.pow((u - 0.67) / 0.12, 2));
          const baseNorm = clamp(0.18 + 0.82 * Math.max(rootPeak, slotPeak), 0.12, 1.0);
          for (const dy of [-0.011, 0, 0.011]) {
            const edgeFactor = Math.abs(dy) > 0 ? 1.0 : 0.68;
            feaStressNodes.push({
              legIndex: li,
              localPos: new THREE.Vector3(x, dy, sideZ),
              baseNorm: baseNorm * edgeFactor,
              isChassis: false,
            });
          }
        }
      }
      // Chassis mounting lug stress concentration
      const g = legs[li].geom;
      for (let k = 0; k < 5; k++) {
        const ang = (k / 5) * PI * 2;
        feaStressNodes.push({
          legIndex: li,
          localPos: new THREE.Vector3(g.mx * 0.88 + Math.cos(ang) * 0.016 * rScale, 0.018, g.mz * 0.88 + Math.sin(ang) * 0.016 * rScale),
          baseNorm: 0.48 + 0.25 * Math.abs(Math.cos(ang)),
          isChassis: true,
        });
      }
    }

    // If real solver cloud points exist in sim_bundle.json, blend intensity calibration
    if (externalFeaPts?.femur_2p5g?.cloud_pts?.length) {
      let maxV = 0;
      for (const pt of externalFeaPts.femur_2p5g.cloud_pts) {
        if (pt[3] > maxV) maxV = pt[3];
      }
      if (maxV > 0.05) {
        feaStressNodes.forEach((n, idx) => {
          const ref = externalFeaPts.femur_2p5g.cloud_pts[idx % externalFeaPts.femur_2p5g.cloud_pts.length];
          n.baseNorm = clamp(0.55 * n.baseNorm + 0.45 * clamp(ref[3], 0, 1), 0.1, 1.0);
        });
      }
    }

    const sphereGeo = new THREE.SphereGeometry(0.0085, 8, 6);
    const mat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.72,
      depthWrite: false,
    });
    feaInstanced = new THREE.InstancedMesh(sphereGeo, mat, feaStressNodes.length);
    feaInstanced.renderOrder = 8;
    feaCloudGroup.add(feaInstanced);
    updateFeaCloudTransforms(feaScaleFactor);
  }

  const _m4 = new THREE.Matrix4();
  const _wPos = new THREE.Vector3();
  const _col = new THREE.Color();

  function updateFeaCloudTransforms(vmRatio) {
    feaScaleFactor = clamp(vmRatio, 0.05, 1.5);
    if (!feaInstanced || !feaCloudGroup.visible) return;
    root.updateMatrixWorld(true);
    for (let i = 0; i < feaStressNodes.length; i++) {
      const node = feaStressNodes[i];
      if (node.isChassis) {
        _wPos.copy(node.localPos).applyMatrix4(body.matrixWorld);
      } else {
        const leg = legs[node.legIndex];
        _wPos.copy(node.localPos).applyMatrix4(leg.lift.matrixWorld);
      }
      const intensity = clamp(node.baseNorm * feaScaleFactor * 1.15, 0.04, 1.0);
      const rScale = 0.72 + 0.58 * intensity;
      _m4.makeTranslation(_wPos.x, _wPos.y, _wPos.z);
      _m4.scale(new THREE.Vector3(rScale, rScale, rScale));
      feaInstanced.setMatrixAt(i, _m4);
      feaInstanced.setColorAt(i, stressColor(intensity, _col));
    }
    feaInstanced.instanceMatrix.needsUpdate = true;
    if (feaInstanced.instanceColor) feaInstanced.instanceColor.needsUpdate = true;
  }

  // ============================================================================
  // Manufacturing Viewport Overlay A: 3D Print Slice Layer-by-Layer Preview
  // ============================================================================
  const printGroup = new THREE.Group();
  printGroup.name = 'FDM_Print_Slice_Preview';
  printGroup.visible = false;
  scene.add(printGroup);

  const printLayers = [];
  let printNozzle = null;

  function buildPrintPreview() {
    printGroup.clear();
    printLayers.length = 0;
    const bedW = 0.52;
    const plate = new THREE.Mesh(
      createRoundedBoxGeometry(bedW, 0.012, bedW, 2, 0.004),
      new THREE.MeshStandardMaterial({ color: 0x1a242c, roughness: 0.65, metalness: 0.35 })
    );
    plate.position.y = 0.006;
    plate.receiveShadow = true;
    printGroup.add(plate);

    const bedGrid = new THREE.GridHelper(bedW - 0.02, 16, 0x0fb59b, 0x243840);
    bedGrid.position.y = 0.0128;
    bedGrid.material.transparent = true;
    bedGrid.material.opacity = 0.45;
    printGroup.add(bedGrid);

    // Build 32 sliced layers of 2 PA12-CF15 Femur Trusses + 1 Upper Shell Hex Quadrant
    const totalLayers = 32;
    for (let layer = 0; layer < totalLayers; layer++) {
      const y = 0.015 + layer * 0.0042;
      const gLayer = new THREE.Group();
      const isTop = layer === totalLayers - 1;
      const col = isTop ? 0x38bdf8 : layer % 2 === 0 ? 0x0fb59b : 0x129a85;
      const mat = new THREE.LineBasicMaterial({ color: col, transparent: true, opacity: 0.88 });

      // 2 parallel femur truss silhouettes with oval slot perimeters + zigzag infill
      for (const oz of [-0.10, 0.09]) {
        const pts = [];
        const x0 = -0.17, x1 = 0.17, halfW = 0.028;
        pts.push(
          new THREE.Vector3(x0, y, oz - halfW),
          new THREE.Vector3(x1, y, oz - halfW * 0.85),
          new THREE.Vector3(x1 + 0.018, y, oz),
          new THREE.Vector3(x1, y, oz + halfW * 0.85),
          new THREE.Vector3(x0, y, oz + halfW),
          new THREE.Vector3(x0 - 0.018, y, oz),
          new THREE.Vector3(x0, y, oz - halfW)
        );
        gLayer.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), mat));

        // Cross-hatched gyroid/rectilinear infill segments
        const infPts = [];
        const steps = 10;
        for (let s = 1; s < steps; s++) {
          const u = s / steps;
          const x = x0 + u * (x1 - x0);
          const dir = (layer % 2 === 0 ? 1 : -1) * 0.018;
          infPts.push(
            new THREE.Vector3(x - dir, y, oz - halfW * 0.72),
            new THREE.Vector3(x + dir, y, oz + halfW * 0.72)
          );
        }
        const infMat = new THREE.LineBasicMaterial({ color: 0xf59e0b, transparent: true, opacity: 0.36 });
        gLayer.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(infPts), infMat));
      }

      printGroup.add(gLayer);
      printLayers.push(gLayer);
    }

    // Hotend extruder nozzle head
    printNozzle = new THREE.Group();
    const nozzleTip = new THREE.Mesh(
      new THREE.ConeGeometry(0.008, 0.022, 16),
      new THREE.MeshStandardMaterial({ color: 0xd48c46, roughness: 0.3, metalness: 0.85 })
    );
    nozzleTip.rotation.x = PI;
    nozzleTip.position.y = 0.011;
    const heatBlock = new THREE.Mesh(
      createRoundedBoxGeometry(0.036, 0.024, 0.030, 2, 0.003),
      new THREE.MeshStandardMaterial({ color: 0xe3412b, roughness: 0.35, metalness: 0.4 })
    );
    heatBlock.position.y = 0.034;
    printNozzle.add(nozzleTip, heatBlock);
    printGroup.add(printNozzle);
  }
  buildPrintPreview();

  function updatePrintPreview(layerCount, animPhase = 0) {
    const active = clamp(Math.round(layerCount), 1, printLayers.length);
    for (let i = 0; i < printLayers.length; i++) {
      printLayers[i].visible = i < active;
    }
    if (printNozzle) {
      const y = 0.015 + (active - 1) * 0.0042;
      const nx = Math.sin(animPhase * 2.4) * 0.15;
      const nz = Math.cos(animPhase * 1.1) > 0 ? 0.09 : -0.10;
      printNozzle.position.set(nx, y, nz);
    }
  }

  // ============================================================================
  // Manufacturing Viewport Overlay B: 6061-T6 CNC 3-Axis Toolpath Preview
  // ============================================================================
  const cncGroup = new THREE.Group();
  cncGroup.name = 'CNC_6061_Toolpath_Preview';
  cncGroup.visible = false;
  scene.add(cncGroup);

  let cncToolpathPts = [];
  let cncCutLine = null;
  let cncSpindle = null;

  function buildCncPreview() {
    cncGroup.clear();
    cncToolpathPts = [];

    // CNC vise fixture table
    const vise = new THREE.Mesh(
      createRoundedBoxGeometry(0.56, 0.016, 0.42, 2, 0.004),
      new THREE.MeshStandardMaterial({ color: 0x1c252c, roughness: 0.58, metalness: 0.45 })
    );
    vise.position.y = 0.008;
    cncGroup.add(vise);

    // 6061-T6 machined hexagonal structural plate workpiece
    const plate = new THREE.Mesh(createAluminumDeckPlateGeometry(1.0, 0.010), materials.aluminum6061);
    plate.position.y = 0.022;
    cncGroup.add(plate);

    // Generate continuous multi-pass 3-axis toolpath: outer hex contour + 6 pocket spiral passes
    const yCut = 0.030;
    const hexPts = [
      [0.218, 0], [0.109, 0.146], [-0.109, 0.146],
      [-0.218, 0], [-0.109, -0.146], [0.109, -0.146], [0.218, 0],
    ];
    for (const [x, z] of hexPts) {
      cncToolpathPts.push(new THREE.Vector3(x, yCut, z));
    }
    for (const deg of [0, 60, 120, 180, 240, 300]) {
      const rad = deg * DEG2RAD;
      const cx = 0.108 * Math.cos(rad);
      const cz = 0.080 * Math.sin(rad);
      // Rapid lift + plunge
      cncToolpathPts.push(new THREE.Vector3(cx, yCut + 0.028, cz));
      for (let k = 0; k <= 14; k++) {
        const a = (k / 14) * PI * 2;
        const r = 0.018 * (0.4 + 0.6 * (k / 14));
        cncToolpathPts.push(new THREE.Vector3(cx + Math.cos(a) * r, yCut, cz + Math.sin(a) * r * 0.72));
      }
      cncToolpathPts.push(new THREE.Vector3(cx, yCut + 0.028, cz));
    }

    // Ghost full toolpath
    const fullLine = new THREE.Line(
      new THREE.BufferGeometry().setFromPoints(cncToolpathPts),
      new THREE.LineBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.28 })
    );
    cncGroup.add(fullLine);

    // Active completed cutting toolpath
    cncCutLine = new THREE.Line(
      new THREE.BufferGeometry().setFromPoints(cncToolpathPts.slice(0, 2)),
      new THREE.LineBasicMaterial({ color: 0x0fb59b, transparent: true, opacity: 0.95 })
    );
    cncGroup.add(cncCutLine);

    // Spinning Ø6 mm Carbide Endmill + ER20 Collet Spindle
    cncSpindle = new THREE.Group();
    const mill = new THREE.Mesh(
      new THREE.CylinderGeometry(0.0045, 0.0045, 0.046, 12),
      new THREE.MeshStandardMaterial({ color: 0xdfe6ed, roughness: 0.2, metalness: 0.92 })
    );
    mill.position.y = 0.023;
    const collet = new THREE.Mesh(
      new THREE.CylinderGeometry(0.016, 0.011, 0.036, 20),
      new THREE.MeshStandardMaterial({ color: 0x2a323a, roughness: 0.35, metalness: 0.75 })
    );
    collet.position.y = 0.062;
    const collar = new THREE.Mesh(
      new THREE.CylinderGeometry(0.022, 0.022, 0.018, 20),
      materials.vermilion
    );
    collar.position.y = 0.088;
    cncSpindle.add(mill, collet, collar);
    cncGroup.add(cncSpindle);
  }
  buildCncPreview();

  function updateCncPreview(progressPct, spinPhase = 0) {
    const p = clamp(progressPct / 100, 0, 1);
    const totalSegs = cncToolpathPts.length - 1;
    const fIdx = p * totalSegs;
    const i0 = Math.min(totalSegs - 1, Math.floor(fIdx));
    const frac = fIdx - i0;
    const curPt = cncToolpathPts[i0].clone().lerp(cncToolpathPts[i0 + 1], frac);

    const activePts = cncToolpathPts.slice(0, i0 + 1);
    activePts.push(curPt);
    cncCutLine.geometry.dispose();
    cncCutLine.geometry = new THREE.BufferGeometry().setFromPoints(activePts);

    if (cncSpindle) {
      cncSpindle.position.copy(curPt);
      cncSpindle.rotation.y = spinPhase * 18;
    }
  }

  // ============================================================================
  // Apply Solved 18-DoF IK Pose, Turret Yaw, Laser Scan, Slope & Obstacle
  // ============================================================================
  function applyPose({
    ikState,
    turretYawRad = 0,
    laserScan = true,
    slopeDeg = 0,
    obstacleMode = false,
    showAvatar = false,
    showSupport = false,
    showFeaCloud = false,
    feaVmRatio = 0.29,
    time = 0,
  }) {
    const bp = ikState.bodyPose;
    body.position.set(bp.x, bp.y, bp.z);
    body.rotation.set(bp.rx, bp.ry, bp.rz, 'YZX');

    for (let i = 0; i < legs.length; i++) {
      const l = legs[i];
      const sol = ikState.legs[i];
      l.yaw.rotation.y = sol.yaw;
      l.lift.rotation.z = sol.lift;
      l.knee.rotation.z = sol.knee;
    }

    if (puckGroup) {
      puckGroup.rotation.y = turretYawRad;
    }

    if (turretLaserGroup) {
      turretLaserGroup.visible = !!laserScan && currentAssemblyStep >= 8;
    }
    if (sideLaserGroup) {
      sideLaserGroup.visible = !!laserScan && currentAssemblyStep >= 7;
      if (sideLaserBeam) {
        sideLaserGroup.rotation.y = Math.sin(time * 3.2) * 0.24;
      }
    }

    // Slope tilt of calibrated ground + shadow floor (keeps robot aligned with real inclined plane)
    const slopeRad = slopeDeg * DEG2RAD;
    shadowFloor.rotation.set(-PI / 2, 0, slopeRad, 'ZXY');
    gridHelper.rotation.z = slopeRad;
    ringMesh.rotation.set(-PI / 2, 0, slopeRad, 'ZXY');
    obstacleMesh.visible = !!obstacleMode && slopeDeg < 1;

    // Update contact shadow pool and per-foot shadow rings
    bodyShadowDisc.position.set(bp.x, bp.x * Math.tan(slopeRad) + 0.0007, bp.z);
    bodyShadowDisc.rotation.set(-PI / 2, 0, slopeRad, 'ZXY');

    for (let i = 0; i < ikState.legs.length; i++) {
      const sol = ikState.legs[i];
      const fc = sol.fk.footCenter;
      const gY = fc.x * Math.tan(slopeRad);
      const liftAbove = Math.max(0, fc.y - FOOT_RADIUS_M - gY);
      const fd = footContactDots[i];
      fd.dot.position.set(fc.x, gY + 0.0009, fc.z);
      fd.dot.rotation.set(-PI / 2, 0, slopeRad, 'ZXY');
      fd.dot.material.opacity = 0.55 * Math.exp(-16 * liftAbove);
      fd.halo.position.set(fc.x, gY + 0.0012, fc.z);
      fd.halo.rotation.set(-PI / 2, 0, slopeRad, 'ZXY');
      fd.halo.material.opacity = sol.contact ? 0.42 : 0.06;
    }

    syncHighlightMatrices();
    updateAvatarAndSupport(ikState, showAvatar, showSupport, slopeDeg);

    feaCloudGroup.visible = !!showFeaCloud;
    if (showFeaCloud) {
      updateFeaCloudTransforms(feaVmRatio);
    }
  }

  function setViewportSceneMode(mode) {
    const isRobot = mode === 'assembly';
    worldRoot.visible = isRobot;
    outlineGroup.visible = isRobot;
    printGroup.visible = mode === 'print';
    cncGroup.visible = mode === 'cnc';
  }

  function getPartWorldAnchor(partId) {
    const grp = partGroups[partId];
    if (!grp) return new THREE.Vector3(0, 0.13, 0);
    root.updateMatrixWorld(true);
    const box = new THREE.Box3().setFromObject(grp);
    if (box.isEmpty()) {
      const p = new THREE.Vector3();
      grp.getWorldPosition(p);
      return p;
    }
    return box.getCenter(new THREE.Vector3());
  }

  // Initial build at default industrial parameters
  buildRobot(DEFAULT_PARAMS);

  return {
    worldRoot,
    root,
    body,
    get legs() { return legs; },
    get partGroups() { return partGroups; },
    get dragHandles() { return dragHandles; },
    materials,
    buildRobot,
    applyPose,
    applyExplodeAndAssembly,
    setHighlightedParts,
    setSectionPlane,
    rebuildFeaCloud,
    setViewportSceneMode,
    updatePrintPreview,
    updateCncPreview,
    getPartWorldAnchor,
  };
}
