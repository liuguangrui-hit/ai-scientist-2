window.__ceErrors = window.__ceErrors || [];
window.addEventListener('error', (e) => window.__ceErrors.push(String(e.message || e.error)));
window.addEventListener('unhandledrejection', (e) => window.__ceErrors.push(String(e.reason)));

import * as T from '../vendor/three.module.js?v=1.1.0';
import { RoomEnvironment } from '../vendor/RoomEnvironment.js?v=1.1.0';
import { OrbitControls } from '../vendor/OrbitControls.js?v=1.1.0';
import { build, radian } from '../model/machine.js?v=1.1.0';
import {
  upgradeHoneycombOpticalDetails,
  buildEngineeredUpgrades,
  buildAvatarSkeletonOverlay,
  buildEngineeringOverlays,
} from './eng_parts.js?v=1.1.0';
import { compileNaturalLanguage } from './nl_compiler.js?v=2.0.0';
import { SimEngine } from './sim_engine.js?v=2.0.0';
import { MfgViewer } from './mfg_viewer.js?v=2.0.0';

const VERSION = '2.0.0';
const $ = (s) => document.querySelector(s);
const $$ = (s) => Array.from(document.querySelectorAll(s));

// ---------------------------------------------------------------------------
// 1. WebGL2 Dark-Slate Studio Stage, PBR Lighting & Anti-Floor-Clip Bounds
// ---------------------------------------------------------------------------
const canvas = $('#stage');
const renderer = new T.WebGLRenderer({
  canvas,
  antialias: true,
  alpha: true,
  powerPreference: 'high-performance',
  preserveDrawingBuffer: true,
});
renderer.shadowMap.enabled = true;
renderer.shadowMap.autoUpdate = false;
renderer.shadowMap.needsUpdate = true;
renderer.shadowMap.type = T.PCFSoftShadowMap;
renderer.localClippingEnabled = true;
renderer.toneMapping = T.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.12;

const scene = new T.Scene();
const camera = new T.PerspectiveCamera(20, window.innerWidth / window.innerHeight, 2, 16000);
const controls = new OrbitControls(camera, canvas);
controls.enableDamping = true;
controls.dampingFactor = 0.08;
controls.enablePan = true;
controls.rotateSpeed = 0.85;
controls.minDistance = 260;
controls.maxDistance = 3200;
controls.maxPolarAngle = Math.PI * 0.49;
controls.minPolarAngle = 0.08;

const pmrem = new T.PMREMGenerator(renderer);
const room = new RoomEnvironment();
scene.environment = pmrem.fromScene(room, 0.02).texture;
room.dispose();
pmrem.dispose();
scene.environmentIntensity = 0.88;

function buildStudioEnvMap() {
  const data = new Float32Array(512 * 256 * 4);
  for (let j = 0; j < 256; j++) {
    for (let i = 0; i < 512; i++) {
      const a = (i / 512 - 0.5) * Math.PI * 2;
      const b = (j / 256 - 0.5) * Math.PI;
      const x = Math.cos(a) * Math.cos(b);
      const y = Math.sin(b);
      const z = Math.sin(a) * Math.cos(b);
      let l = 0.025 + 0.032 * Math.max(0, y);
      if (y > 0.78 && y < 0.93) l = 1.35;
      if (y > 0.98) l = 5.4;
      if (z > 0.48 && y > 0.16 && y < 0.34) l = 2.15;
      if (z > 0.34 && y < -0.35 && y > -0.48) l = 1.5;
      if (Math.abs(x) > 0.78 && Math.abs(z) < 0.22) l = 4.0;
      if (y < -0.76) l = 0.45;
      if (z < -0.55 && y > -0.14 && y < 0.16) l = 3.6;
      if (z < -0.48 && y > 0.42 && y < 0.62) l = 1.65;
      data.set([l * 0.97, l, l * 1.03, 1], (j * 512 + i) * 4);
    }
  }
  const hdr = new T.DataTexture(data, 512, 256, T.RGBAFormat, T.FloatType);
  hdr.mapping = T.EquirectangularReflectionMapping;
  hdr.needsUpdate = true;
  const gen = new T.PMREMGenerator(renderer);
  const tex = gen.fromEquirectangular(hdr).texture;
  gen.dispose();
  hdr.dispose();
  return tex;
}

const keyLight = new T.DirectionalLight(0xf6fffd, 1.55);
keyLight.position.set(-340, 840, 380);
keyLight.castShadow = true;
keyLight.shadow.mapSize.set(1024, 1024);
Object.assign(keyLight.shadow.camera, { left: -420, right: 420, top: 420, bottom: -420, near: 60, far: 1800 });
keyLight.shadow.normalBias = 0.29;
keyLight.shadow.bias = -0.00012;
scene.add(keyLight);

const fillLight = new T.DirectionalLight(0xbbe9ff, 1.05);
fillLight.position.set(440, 420, -340);
scene.add(fillLight);

const rimLight = new T.DirectionalLight(0x88ffe8, 0.58);
rimLight.position.set(80, 220, 520);
scene.add(rimLight);

const hemiLight = new T.HemisphereLight(0xdff7f2, 0x0b151a, 0.42);
scene.add(hemiLight);

// Subtle dark-studio contact floor & Cantus teal accent reflection
const groundGroup = new T.Group();
const shadowFloor = new T.Mesh(
  new T.PlaneGeometry(2400, 2400),
  new T.ShadowMaterial({ opacity: 0.34 })
);
shadowFloor.rotation.x = -Math.PI / 2;
shadowFloor.position.y = -0.2;
shadowFloor.receiveShadow = true;
groundGroup.add(shadowFloor);

function makeFootprint(w, h, blurPx, x, z, alpha, col) {
  const c = document.createElement('canvas');
  c.width = 512; c.height = 384;
  const ctx = c.getContext('2d');
  ctx.filter = `blur(${blurPx}px)`;
  ctx.fillStyle = col;
  ctx.fillRect(68, 74, 376, 236);
  const tex = new T.CanvasTexture(c);
  tex.colorSpace = T.SRGBColorSpace;
  const pl = new T.Mesh(
    new T.PlaneGeometry((w * 512) / 376, (h * 384) / 236),
    new T.MeshBasicMaterial({ map: tex, transparent: true, opacity: alpha, depthWrite: false })
  );
  pl.rotation.x = -Math.PI / 2;
  pl.position.set(x, -0.08, z);
  groundGroup.add(pl);
  return pl;
}
makeFootprint(445, 190, 22, 0, 0, 0.48, '#020608');
makeFootprint(490, 215, 48, 0, -1, 0.24, '#05151a');
for (const s of [-1, 1]) makeFootprint(88, 26, 38, 146 * s, 90, 0.22, '#0fb59b');
scene.add(groundGroup);

// ---------------------------------------------------------------------------
// 2. Build 3D Machine + 66.5% Optical Honeycomb + 4 Engineered 3D-Printed Parts
// ---------------------------------------------------------------------------
const machineRig = new T.Group();
machineRig.name = 'WholeMachine6DoFRig';
scene.add(machineRig);

const { root, pose, parts: baseParts, rotors } = build();
pose(2.38);
const engParts = buildEngineeredUpgrades(root);
const parts = { ...baseParts, ...engParts };
upgradeHoneycombOpticalDetails(parts);

const studioEnv = buildStudioEnvMap();
root.traverse((o) => {
  if (!o.isMesh) return;
  const m = o.material;
  if (['Mirror chrome', 'Hose ferrule', 'Bright nickel', 'Nickel', 'Diamond cut'].includes(m.name)) {
    m.envMap = studioEnv;
    m.envMapIntensity = 0.92;
  }
  if (m.name === 'Mirror chrome') m.roughness = 0.095;
  if (/Graphite|carbon nylon|black satin|Carbon elastomer|shadow|Blind bore|Recess|Fin leading|Bead-blasted|seals/i.test(m.name)) {
    m.envMap = studioEnv;
    m.envMapIntensity = 0.56;
  }
});
machineRig.add(root);

const basePos = {};
const baseScale = {};
for (const [k, o] of Object.entries(parts)) {
  basePos[k] = o.position.clone();
  baseScale[k] = o.scale.clone();
  o.userData.key = k;
}

// ---------------------------------------------------------------------------
// 3. Hardware Extraction Rails & Multi-Stage Explode Tables (BVH 0-Clash)
// ---------------------------------------------------------------------------
const JOINT_TO_SCENE = {
  j_sideplate_left: 'left',
  j_sideplate_right: 'right',
  j_front_window: 'front',
  j_upper_lid: 'lid',
  j_fan_left: 'fanL',
  j_fan_right: 'fanR',
  j_air_shroud: 'shroud',
  j_radiator: 'rad',
  j_rad_frame: 'rad_frame',
  j_pump_reservoir: 'tank',
  j_coolant_pipes: 'pipes',
  j_gpu_compute_sled: 'board',
  j_cold_plate: 'chip',
  j_gpu_bracket: 'gpu_bracket',
  j_power_harness: 'cables',
  j_psu_module: 'panel',
  j_cable_comb: 'cable_comb',
};
const SCENE_TO_JOINT = Object.fromEntries(Object.entries(JOINT_TO_SCENE).map(([j, s]) => [s, j]));

const RAIL_META = {
  left:        { label: '左蜂窝进风板', vec: [-120, 0, 0], maxM: 0.14 },
  right:       { label: '右蜂窝出风板', vec: [120, 0, 0], maxM: 0.14 },
  front:       { label: '前置光学视窗', vec: [0, 0, 110], maxM: 0.13 },
  lid:         { label: 'CNC 上盖总成', vec: [0, 170, 0], maxM: 0.18 },
  fanL:        { label: '左侧 128mm 风扇', vec: [0, 148, 0], maxM: 0.16 },
  fanR:        { label: '右侧 128mm 风扇', vec: [0, 148, 0], maxM: 0.16 },
  shroud:      { label: 'ASA 导风罩', vec: [0, 132, 0], maxM: 0.15 },
  rad:         { label: '高密铝冷排', vec: [0, 108, 0], maxM: 0.13 },
  rad_frame:   { label: '冷排转接框', vec: [0, 108, 0], maxM: 0.13 },
  tank:        { label: '水泵与储液罐', vec: [0, 115, 0], maxM: 0.13 },
  pipes:       { label: '镀铬液冷硬管', vec: [0, 120, 0], maxM: 0.14 },
  board:       { label: 'GPU 计算主板', vec: [0, 98, -7], maxM: 0.125 },
  chip:        { label: '紫铜微通道冷头', vec: [-4, 108, -42], maxM: 0.12 },
  gpu_bracket: { label: 'PETG-CF 防下垂托架', vec: [0, 0, 82], maxM: 0.10 },
  cables:      { label: '7路供电排线', vec: [-2, 108, -13], maxM: 0.12 },
  panel:       { label: '1400W 配电模组', vec: [0, 0, 95], maxM: 0.12 },
  cable_comb:  { label: '排线理线梳', vec: [0, 88, 30], maxM: 0.10 },
};

const EXPLODE_VEC = {
  base: [0, -48, 0],
  rear: [0, 0, -35],
  front: [0, 0, 102],
  left: [-96, 0, 0],
  right: [96, 0, 0],
  lid: [0, 185, 0],
  fanL: [-18, 225, 0],
  fanR: [18, 225, 0],
  shroud: [12, 160, 0],
  tank: [-24, 115, 10],
  pipes: [0, 135, 58],
  rad: [22, 105, -8],
  rad_frame: [22, 85, -8],
  board: [0, 92, -7],
  chip: [-4, 145, -30],
  gpu_bracket: [0, 38, 65],
  cables: [12, 118, 12],
  cable_comb: [12, 72, 35],
  panel: [36, -15, 52],
};

// ---------------------------------------------------------------------------
// 4. Unified Live State, Parametric CAD Engine & Edge-Only Selection Callout
// ---------------------------------------------------------------------------
const PARAM_DEFAULTS = {
  secc_wall_t: 1.5,
  honeycomb_open_pct: 66.5,
  cold_plate_base_mm: 4.26,
  rad_core_mm: 36.0,
  bracket_rib_mm: 4.5,
};

const clipPlane = new T.Plane(new T.Vector3(0, 0, -1), 120);
const clippableMats = new Set();
root.traverse((o) => { if (o.isMesh && o.material) clippableMats.add(o.material); });

const liveState = {
  revision: 1,
  updated_by: 'system_init',
  active_tab: 'control',
  interaction_mode: 'orbit',
  show_avatar_skeleton: false,
  show_bvh_proxies: false,
  show_thermal_topology: false,
  show_thermal_cloud: false,
  show_streamlines: false,
  show_fea_overlay: false,
  cutaway_enabled: false,
  cutaway_plane: { axis: 'z', position_mm: 52 },
  active_pose_joints: Object.fromEntries(Object.keys(JOINT_TO_SCENE).map((k) => [k, 0.0])),
  actuators: {
    compute_load_w: 1000,
    fan_left_rpm: 2200,
    fan_right_rpm: 2200,
    n_minus_1: false,
    pump_flow_lpm: 3.86,
    fea_mass_kg: 2.85,
    fea_shock_g: 3,
    fea_braced: true,
  },
  parametric: { ...PARAM_DEFAULTS },
  whole_body_transform: { position_mm: [0, 0, 0], quaternion: [0, 0, 0, 1] },
  exploded_ratio: 0.0,
  selected_part_id: null,
  selected_scene_key: null,
  clean_capture: false,
};

let partsCatalog = [];
const simEngine = new SimEngine();
let mfgViewer = null;
let avatarOverlay = null;
let physOverlays = null;
let toastTimer = null;

const transientState = { playing: false, timeS: 180, series: null };
const asmSceneState = { active: false, step: 19, steps: [], animStart: 0, animDur: 650, animKey: null, animOffset: [0, 0, 0] };

// Outline-only selection highlight in Cantus teal (#0fb59b) — NEVER tints meshes!
const outlineGroup = new T.Group();
outlineGroup.name = 'SelectionOutlineOnly';
const outlineBoxMat = new T.LineBasicMaterial({ color: 0x0fb59b, transparent: true, opacity: 0.96, depthTest: false });
const outlineEdgeMat = new T.LineBasicMaterial({ color: 0x5eead4, transparent: true, opacity: 0.5 });
scene.add(outlineGroup);
let selectedWorldCenter = null;

function updateSelectionOutline(sceneKey) {
  while (outlineGroup.children.length) {
    const c = outlineGroup.children.pop();
    c.geometry?.dispose?.();
  }
  selectedWorldCenter = null;
  if (!sceneKey || !parts[sceneKey] || !parts[sceneKey].visible) return;
  const target = parts[sceneKey];
  target.updateMatrixWorld(true);
  const b3 = new T.Box3().setFromObject(target);
  if (b3.isEmpty()) return;
  const sz = b3.getSize(new T.Vector3());
  const ctr = b3.getCenter(new T.Vector3());
  selectedWorldCenter = ctr.clone();

  const boxLines = new T.LineSegments(new T.EdgesGeometry(new T.BoxGeometry(sz.x + 2.4, sz.y + 2.4, sz.z + 2.4)), outlineBoxMat);
  boxLines.position.copy(ctr);
  boxLines.renderOrder = 999;
  outlineGroup.add(boxLines);

  let added = 0;
  target.traverse((o) => {
    if (!o.isMesh || added >= 8) return;
    if (o.geometry.attributes.position.count > 12000) return;
    const ls = new T.LineSegments(new T.EdgesGeometry(o.geometry, 32), outlineEdgeMat);
    ls.matrixAutoUpdate = false;
    ls.matrix.copy(o.matrixWorld);
    outlineGroup.add(ls);
    added++;
  });
}

function updateLeaderCallout() {
  const lineEl = $('#part-leader-line');
  const dotEl = $('#part-leader-dot');
  const tagEl = $('#part-leader-tag');
  if (!lineEl || !dotEl || !tagEl) return;
  if (!selectedWorldCenter || liveState.clean_capture || !liveState.selected_scene_key) {
    lineEl.setAttribute('visibility', 'hidden');
    dotEl.setAttribute('visibility', 'hidden');
    tagEl.classList.remove('show');
    return;
  }
  const p = selectedWorldCenter.clone().project(camera);
  if (p.z > 1) {
    lineEl.setAttribute('visibility', 'hidden');
    dotEl.setAttribute('visibility', 'hidden');
    tagEl.classList.remove('show');
    return;
  }
  const w = window.innerWidth, h = window.innerHeight;
  const sx = (p.x * 0.5 + 0.5) * w;
  const sy = (-p.y * 0.5 + 0.5) * h;
  const tx = Math.max(24, Math.min(w - 220, sx + (sx > w * 0.48 ? -140 : 62)));
  const ty = Math.max(62, Math.min(h - 140, sy - 46));

  dotEl.setAttribute('cx', sx.toFixed(1));
  dotEl.setAttribute('cy', sy.toFixed(1));
  dotEl.setAttribute('visibility', 'visible');
  lineEl.setAttribute('x1', sx.toFixed(1));
  lineEl.setAttribute('y1', sy.toFixed(1));
  lineEl.setAttribute('x2', (tx + 40).toFixed(1));
  lineEl.setAttribute('y2', (ty + 12).toFixed(1));
  lineEl.setAttribute('visibility', 'visible');

  const lbl = RAIL_META[liveState.selected_scene_key]?.label || liveState.selected_scene_key;
  $('#part-leader-text').textContent = lbl;
  tagEl.style.left = `${tx.toFixed(0)}px`;
  tagEl.style.top = `${ty.toFixed(0)}px`;
  tagEl.classList.add('show');
}

// Parametric 3D Geometry Rebuilder & Coupled Engineering Physics Estimator
function evaluateParametricDelta() {
  const p = liveState.parametric;
  const dWall = p.secc_wall_t - PARAM_DEFAULTS.secc_wall_t;
  const dHex = p.honeycomb_open_pct - PARAM_DEFAULTS.honeycomb_open_pct;
  const dCp = p.cold_plate_base_mm - PARAM_DEFAULTS.cold_plate_base_mm;
  const dRad = p.rad_core_mm - PARAM_DEFAULTS.rad_core_mm;
  const dRib = p.bracket_rib_mm - PARAM_DEFAULTS.bracket_rib_mm;

  // Mass coupling grounded at 14.46 kg locked baseline
  const dMass =
    dWall * (2.65 / 1.5) * 0.85 +
    -dHex * 0.0045 +
    dCp * 0.118 +
    dRad * 0.024 +
    dRib * 0.014;
  const estMass = +(14.46 + dMass).toFixed(2);

  // Thermal & airflow sensitivity grounded at Iter-3 FVM baseline
  const dDpPa = -(dHex * 0.62) + dRad * 0.42;
  const dTjC = -(dHex * 0.14) - dRad * 0.16 - dCp * 0.22;

  // Structural cantilever stiffness scaling (I ~ rib_t^2.2 + wall^1.4)
  const ribFactor = Math.pow(p.bracket_rib_mm / PARAM_DEFAULTS.bracket_rib_mm, 1.85);
  const wallFactor = Math.pow(p.secc_wall_t / PARAM_DEFAULTS.secc_wall_t, 0.55);
  const sfScale = ribFactor * wallFactor;

  return { estMass, dMass: +dMass.toFixed(2), dDpPa: +dDpPa.toFixed(1), dTjC: +dTjC.toFixed(2), sfScale: +sfScale.toFixed(3) };
}

function applyParametricGeometry() {
  const p = liveState.parametric;
  const sRad = p.rad_core_mm / PARAM_DEFAULTS.rad_core_mm;
  const sCp = p.cold_plate_base_mm / PARAM_DEFAULTS.cold_plate_base_mm;
  const sRib = p.bracket_rib_mm / PARAM_DEFAULTS.bracket_rib_mm;
  const sWall = 1 + (p.secc_wall_t - PARAM_DEFAULTS.secc_wall_t) * 0.06;

  if (parts.rad) parts.rad.scale.set(baseScale.rad.x * sRad, baseScale.rad.y, baseScale.rad.z);
  if (parts.rad_frame) parts.rad_frame.scale.set(baseScale.rad_frame.x * sRad, baseScale.rad_frame.y, baseScale.rad_frame.z);
  if (parts.chip) parts.chip.scale.set(baseScale.chip.x, baseScale.chip.y * sCp, baseScale.chip.z);
  if (parts.gpu_bracket) parts.gpu_bracket.scale.set(baseScale.gpu_bracket.x, baseScale.gpu_bracket.y * sRib, baseScale.gpu_bracket.z * (0.85 + 0.15 * sRib));
  if (parts.rear) parts.rear.scale.set(baseScale.rear.x, baseScale.rear.y, baseScale.rear.z * sWall);
  if (parts.base) parts.base.scale.set(baseScale.base.x, baseScale.base.y * sWall, baseScale.base.z);

  // Update honeycomb optical baffle opacity proportional to open_area_pct (40% -> opaque 0.62, 78% -> crisp open 0.12)
  const hexOpacity = Math.max(0.10, Math.min(0.68, 0.72 - ((p.honeycomb_open_pct - 38) / 42) * 0.58));
  for (const sk of ['left', 'right']) {
    if (!parts[sk]) continue;
    parts[sk].scale.set(baseScale[sk].x * sWall, baseScale[sk].y, baseScale[sk].z);
    parts[sk].traverse((o) => {
      if (o.isMesh && o.material && /baffle|diffuser|screen/i.test(o.name || o.material.name || '')) {
        o.material.opacity = hexOpacity;
        o.material.needsUpdate = true;
      }
    });
  }
}

// ---------------------------------------------------------------------------
// 5. Camera Presets & Minimum-Jerk Animators
// ---------------------------------------------------------------------------
const CAM_PRESETS = {
  hero:        { yaw: 32, pitch: 20, dist: 1680, target: [0, 62, 0] },
  clean_hero:  { yaw: 30, pitch: 19, dist: 1480, target: [0, 64, 0] },
  left_gpu:    { yaw: -34, pitch: 26, dist: 1420, target: [-42, 82, 10] },
  thermal_iso: { yaw: 26, pitch: 24, dist: 1640, target: [8, 72, 10] },
  front_cut:   { yaw: 8, pitch: 18, dist: 1400, target: [0, 72, 12] },
  gpu_bracket: { yaw: 14, pitch: 14, dist: 1100, target: [-15, 48, 35] },
  exploded:    { yaw: 30, pitch: 25, dist: 2080, target: [0, 125, 0] },
};

let activeTransition = null;
let camAnim = null;

function minJerk(u) {
  const c = Math.max(0, Math.min(1, u));
  return c * c * c * (10 + c * (-15 + 6 * c));
}

function setCameraPreset(name, instant = false) {
  const p = CAM_PRESETS[name] || CAM_PRESETS.hero;
  const a = p.yaw * radian, b = p.pitch * radian;
  const tgt = new T.Vector3(...p.target);
  const pos = tgt.clone().addScaledVector(
    new T.Vector3(Math.sin(a) * Math.cos(b), Math.sin(b), Math.cos(a) * Math.cos(b)),
    p.dist
  );
  if (instant) {
    controls.target.copy(tgt);
    camera.position.copy(pos);
    controls.update();
    return;
  }
  camAnim = { t0: performance.now(), dur: 650, p0: camera.position.clone(), p1: pos, tgt0: controls.target.clone(), tgt1: tgt };
}

// ---------------------------------------------------------------------------
// 6. Apply 3D Transforms (Parametric, Rails, Explode, Assembly, Cutaway)
// ---------------------------------------------------------------------------
function applyTransformsFromState(nowMs = performance.now()) {
  renderer.shadowMap.needsUpdate = true;
  applyParametricGeometry();

  const e = asmSceneState.active ? 0 : liveState.exploded_ratio;
  const lift = e * 38;
  root.position.y = lift;

  const [wx, wy, wz] = liveState.whole_body_transform.position_mm;
  const [qx, qy, qz, qw] = liveState.whole_body_transform.quaternion;
  machineRig.position.set(wx, wy, wz);
  machineRig.quaternion.set(qx, qy, qz, qw);

  const stepOrderByKey = {};
  if (asmSceneState.active && asmSceneState.steps.length) {
    for (const s of asmSceneState.steps) stepOrderByKey[s.scene_key] = s.step;
  }

  for (const [k, obj] of Object.entries(parts)) {
    const bp = basePos[k];
    if (asmSceneState.active) {
      const ord = stepOrderByKey[k] || 1;
      obj.visible = ord <= asmSceneState.step;
      if (k === 'gpu_bracket' && !liveState.actuators.fea_braced) obj.visible = false;
      let ox = 0, oy = 0, oz = 0;
      if (ord === asmSceneState.step && asmSceneState.animKey === k) {
        const u = Math.min(1, (nowMs - asmSceneState.animStart) / asmSceneState.animDur);
        const rem = 1 - minJerk(u);
        ox = -asmSceneState.animOffset[0] * rem;
        oy = -asmSceneState.animOffset[1] * rem;
        oz = -asmSceneState.animOffset[2] * rem;
      }
      obj.position.set(bp.x + ox, bp.y + oy, bp.z + oz);
    } else {
      obj.visible = k === 'gpu_bracket' ? liveState.actuators.fea_braced : true;
      let dx = 0, dy = 0, dz = 0;
      const jid = SCENE_TO_JOINT[k];
      if (jid && RAIL_META[k]) {
        const u = Math.max(0, Math.min(1, (liveState.active_pose_joints[jid] || 0) / RAIL_META[k].maxM));
        dx += RAIL_META[k].vec[0] * u;
        dy += RAIL_META[k].vec[1] * u;
        dz += RAIL_META[k].vec[2] * u;
      }
      const ev = EXPLODE_VEC[k];
      if (ev && e > 0) {
        dx += ev[0] * e;
        dy += ev[1] * e;
        dz += ev[2] * e;
      }
      obj.position.set(bp.x + dx, bp.y + dy, bp.z + dz);
    }
  }

  // Real local clipping plane
  const { axis, position_mm } = liveState.cutaway_plane;
  if (axis === 'x') clipPlane.set(new T.Vector3(-1, 0, 0), position_mm);
  else if (axis === 'y') clipPlane.set(new T.Vector3(0, -1, 0), position_mm);
  else clipPlane.set(new T.Vector3(0, 0, -1), position_mm);
  const activePlanes = liveState.cutaway_enabled ? [clipPlane] : [];
  for (const m of clippableMats) {
    m.clippingPlanes = activePlanes;
    m.clipShadows = liveState.cutaway_enabled;
  }

  const overlayGroups = [];
  if (physOverlays) overlayGroups.push(physOverlays.topology, physOverlays.thermalCloud, physOverlays.streamlines, physOverlays.feaCloud);
  if (avatarOverlay) overlayGroups.push(avatarOverlay.container);
  for (const grp of overlayGroups) {
    grp.position.set(wx, wy + lift, wz);
    grp.quaternion.set(qx, qy, qz, qw);
  }
  if (avatarOverlay) avatarOverlay.update(liveState, RAIL_META, EXPLODE_VEC);

  root.updateMatrixWorld(true);
  updateSelectionOutline(liveState.selected_scene_key);
}

// ---------------------------------------------------------------------------
// 7. Synchronize Unified 5-Zone UI, KPIs, Parametric Panel & 3D Overlays
// ---------------------------------------------------------------------------
function showToast(msg) {
  const el = $('#nl-toast');
  const txt = $('#nl-toast-text');
  if (!el || !txt) return;
  txt.textContent = msg;
  el.classList.add('show');
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 7000);
}

function syncUI() {
  const baseThermal = simEngine.evaluateThermal(liveState.actuators);
  const baseFea = simEngine.evaluateStructural(liveState.actuators);
  const pDelta = evaluateParametricDelta();

  const thermal = {
    ...baseThermal,
    tj_c: +(baseThermal.tj_c + pDelta.dTjC).toFixed(1),
    dp_air_pa: +Math.max(5, baseThermal.dp_air_pa + pDelta.dDpPa).toFixed(1),
  };
  thermal.margin_to_92_c = +(92 - thermal.tj_c).toFixed(1);
  if (thermal.tj_c > 82) thermal.status = 'OVERLOAD';

  const fea = {
    ...baseFea,
    sf: baseFea.braced ? +(baseFea.sf * pDelta.sfScale).toFixed(1) : baseFea.sf,
    sag_1g_mm: baseFea.braced ? +(baseFea.sag_1g_mm / Math.max(0.3, pDelta.sfScale)).toFixed(4) : baseFea.sag_1g_mm,
  };
  if (fea.sf < 2.0 || fea.sag_1g_mm > 0.35) fea.status = 'OVERLOAD';

  transientState.series = simEngine.buildTransientSeries(thermal);
  const transSamp = simEngine.sampleTransient(transientState.series, transientState.timeS);

  const dispTj = transientState.timeS < 179.5 ? transSamp.tj_c : thermal.tj_c;
  const dispTwOut = transientState.timeS < 179.5 ? transSamp.tw_out_c : thermal.tw_out_c;

  const overallStatus = (thermal.status === 'OVERLOAD' || fea.status === 'OVERLOAD')
    ? 'OVERLOAD'
    : (thermal.status === 'WARN' || fea.status === 'WARN') ? 'WARN' : 'SAFE';

  const statusText = overallStatus === 'OVERLOAD'
    ? (!fea.braced ? 'OVERLOAD · 悬臂失稳' : 'OVERLOAD · 结温越限')
    : overallStatus === 'WARN' ? 'WARN · 裕度收紧'
    : thermal.n_minus_1 ? 'SAFE · N-1 冗余存活' : 'SAFE · 全项达标';
  const statusCls = overallStatus === 'OVERLOAD' ? 'overload' : overallStatus === 'WARN' ? 'warn' : '';

  // Zone [1] Topbar 3 Live KPIs
  $('#top-val-tj').textContent = `${dispTj}°C`;
  $('#top-kpi-tj').className = `ce-kpi-pill ${thermal.status === 'OVERLOAD' ? 'danger' : thermal.status === 'WARN' ? 'warn' : 'ok'}`;
  $('#top-val-sf').textContent = `${fea.sf}`;
  $('#top-kpi-sf').className = `ce-kpi-pill ${fea.status === 'OVERLOAD' ? 'danger' : 'ok'}`;
  $('#top-val-bvh').textContent = '0 穿模';

  // Zone [2] 6-Mode Bar active state & compact popovers
  $$('.ce-mode-btn').forEach((b) => {
    const m = b.dataset.mode;
    const isAct = m === 'avatar'
      ? (liveState.show_avatar_skeleton || liveState.show_bvh_proxies)
      : m === 'section'
        ? (liveState.interaction_mode === 'section' || liveState.cutaway_enabled)
        : m === 'explode'
          ? (liveState.interaction_mode === 'explode' || liveState.exploded_ratio > 0.01)
          : (liveState.interaction_mode === m);
    b.classList.toggle('active', isAct);
    b.setAttribute('aria-pressed', String(isAct));
  });
  $('#popover-explode').classList.toggle('show', liveState.interaction_mode === 'explode');
  $('#popover-section').classList.toggle('show', liveState.interaction_mode === 'section' || liveState.cutaway_enabled);

  $('#lbl-explode').textContent = `${Math.round(liveState.exploded_ratio * 100)}%`;
  $('#sl-explode').value = String(Math.round(liveState.exploded_ratio * 100));
  $('#lbl-cut').textContent = `${Math.round(liveState.cutaway_plane.position_mm)} mm`;
  $('#sl-cut').value = String(Math.round(liveState.cutaway_plane.position_mm));
  $$('.ce-axis-btn').forEach((b) => b.classList.toggle('active', b.dataset.axis === liveState.cutaway_plane.axis));

  // Zone [4] Right Workbench 4 Unified Tabs
  $$('.ce-tab').forEach((b) => {
    const act = b.dataset.tab === liveState.active_tab;
    b.classList.toggle('active', act);
    b.setAttribute('aria-selected', String(act));
  });
  $$('.ce-pane').forEach((p) => p.classList.toggle('active', p.dataset.pane === liveState.active_tab));

  // Tab 1: Control & Skeleton
  $('#btn-skel-toggle')?.classList.toggle('on', !!liveState.show_avatar_skeleton);
  $('#btn-bvh-toggle')?.classList.toggle('on', !!liveState.show_bvh_proxies);
  $('#sync-rev').textContent = `rev #${liveState.revision}`;

  const sk = liveState.selected_scene_key;
  if (sk && RAIL_META[sk]) {
    const jid = SCENE_TO_JOINT[sk];
    const frac = Math.round(((liveState.active_pose_joints[jid] || 0) / RAIL_META[sk].maxM) * 100);
    $('#selected-rail-wrap').style.display = 'block';
    $('#selected-rail-name').textContent = `${RAIL_META[sk].label} 导轨行程`;
    $('#selected-rail-val').textContent = `${frac}%`;
    $('#sl-selected-rail').value = String(frac);
  } else {
    $('#selected-rail-wrap').style.display = 'none';
  }
  $$('.part-chip[data-skey]').forEach((btn) => {
    const k = btn.dataset.skey;
    btn.classList.toggle('sel', k === sk);
    const jid = SCENE_TO_JOINT[k];
    btn.classList.toggle('pulled', !!(jid && (liveState.active_pose_joints[jid] || 0) > 0.005));
  });

  // Tab 2: Parametric 3D Modeling
  const prm = liveState.parametric;
  $('#lbl-p-wall').textContent = `${prm.secc_wall_t.toFixed(2)} mm`;
  $('#sl-p-wall').value = String(prm.secc_wall_t);
  $('#lbl-p-hex').textContent = `${prm.honeycomb_open_pct.toFixed(1)}%`;
  $('#sl-p-hex').value = String(prm.honeycomb_open_pct);
  $('#lbl-p-cp').textContent = `${prm.cold_plate_base_mm.toFixed(2)} mm`;
  $('#sl-p-cp').value = String(prm.cold_plate_base_mm);
  $('#lbl-p-rad').textContent = `${prm.rad_core_mm.toFixed(1)} mm`;
  $('#sl-p-rad').value = String(prm.rad_core_mm);
  $('#lbl-p-rib').textContent = `${prm.bracket_rib_mm.toFixed(1)} mm`;
  $('#sl-p-rib').value = String(prm.bracket_rib_mm);

  $('#param-val-mass').textContent = `${pDelta.estMass.toFixed(2)} kg`;
  $('#param-sub-mass').textContent = `Δ ${pDelta.dMass >= 0 ? '+' : ''}${pDelta.dMass.toFixed(2)} kg vs 14.46 kg`;
  $('#param-val-sf').textContent = `SF ${fea.sf}`;
  $('#param-sub-tj').textContent = `Tj ${thermal.tj_c}°C · ΔP ${thermal.dp_air_pa} Pa`;
  $('#param-kpi-sf').className = `ce-kpi ${fea.status === 'OVERLOAD' || thermal.status === 'OVERLOAD' ? 'overload' : 'safe'}`;

  // Tab 3: Multi-Physics Sim
  const simSt = $('#sim-status-pill');
  if (simSt) { simSt.className = `ce-badge ${statusCls}`; simSt.textContent = statusText; }
  const ob = $('#sim-overload-banner');
  if (ob) {
    const msgs = [];
    if (!fea.braced) msgs.push(`结构过载：拆除托架后 1G 下垂 ${fea.sag_1g_mm} mm (>0.35 mm)，${fea.shock_g}G 应力 ${fea.max_vm_mpa} MPa (SF=${fea.sf} < 2.0)！`);
    if (thermal.status === 'OVERLOAD') msgs.push(`热流越限：GPU 结温 ${thermal.tj_c}°C 超过 82°C 红线（${thermal.tdp_w} W / ${thermal.eff_rpm} RPM）！`);
    ob.textContent = msgs.join(' ');
    ob.classList.toggle('show', msgs.length > 0);
  }
  $('#kpi-tj').className = `ce-kpi ${thermal.status === 'OVERLOAD' ? 'overload' : thermal.status === 'WARN' ? 'warn' : 'safe'}`;
  $('#val-tj').textContent = `${dispTj}°C`;
  $('#sub-tj').textContent = `上限 82°C · 距92°C余 ${thermal.margin_to_92_c}°C`;
  $('#val-coolant').textContent = `${thermal.tw_in_c} / ${dispTwOut}°C`;
  $('#sub-coolant').textContent = `ΔT ${thermal.dt_coolant_c}°C · ${thermal.flow_lpm} L/min`;
  $('#val-air').textContent = `${thermal.dp_air_pa} Pa`;
  $('#sub-air').textContent = `${thermal.air_cfm} CFM · 旁通 ${thermal.bypass_pct}%`;
  $('#kpi-fea').className = `ce-kpi ${fea.status === 'OVERLOAD' ? 'overload' : 'safe'}`;
  $('#val-fea').textContent = `${fea.sag_1g_mm} mm`;
  $('#sub-fea').textContent = `${fea.shock_g}G SF ${fea.sf} · f1 ${fea.f1_hz} Hz`;

  $('#c-ov-topo')?.classList.toggle('on', !!liveState.show_thermal_topology);
  $('#c-ov-thermal')?.classList.toggle('on', !!liveState.show_thermal_cloud);
  $('#c-ov-stream')?.classList.toggle('on', !!liveState.show_streamlines);
  $('#c-ov-fea')?.classList.toggle('on', !!liveState.show_fea_overlay);

  $('#lbl-load').textContent = `${liveState.actuators.compute_load_w} W`;
  $('#sl-load').value = String(liveState.actuators.compute_load_w);
  const fanDisplay = liveState.actuators.n_minus_1 ? liveState.actuators.fan_right_rpm : Math.round((liveState.actuators.fan_left_rpm + liveState.actuators.fan_right_rpm) / 2);
  $('#lbl-fan').textContent = liveState.actuators.n_minus_1 ? `0 / ${liveState.actuators.fan_right_rpm} RPM` : `${fanDisplay} RPM`;
  $('#sl-fan').value = String(fanDisplay);
  $('#chk-n1').checked = !!liveState.actuators.n_minus_1;
  $('#lbl-pump').textContent = `${Number(liveState.actuators.pump_flow_lpm).toFixed(2)} L/min`;
  $('#sl-pump').value = String(liveState.actuators.pump_flow_lpm);
  $('#sel-fea-mass').value = String(liveState.actuators.fea_mass_kg);
  $('#sel-fea-shock').value = String(liveState.actuators.fea_shock_g);
  $('#chk-fea-braced').checked = liveState.actuators.fea_braced !== false;

  $('#lbl-trans-t').textContent = `${transientState.timeS.toFixed(0)} / 180 s`;
  $('#sl-trans-t').value = String(Math.round(transientState.timeS));
  $('#btn-trans-play').textContent = transientState.playing ? '暂停升温' : '运行升温';

  $('#pq-label').textContent = thermal.n_minus_1 ? `N-1 (${liveState.actuators.fan_right_rpm} RPM)` : `${thermal.eff_rpm} RPM`;
  simEngine.renderPQChartSvg($('#pq-svg'), thermal);
  simEngine.renderTransientSvg($('#trans-svg'), transientState.series, transientState.timeS);

  // Sync 3D overlays
  if (avatarOverlay) {
    avatarOverlay.bonesGroup.visible = !!liveState.show_avatar_skeleton;
    avatarOverlay.proxiesGroup.visible = !!liveState.show_bvh_proxies;
  }
  if (physOverlays) {
    physOverlays.topology.visible = !!liveState.show_thermal_topology;
    physOverlays.thermalCloud.visible = !!liveState.show_thermal_cloud;
    physOverlays.streamlines.visible = !!liveState.show_streamlines;
    physOverlays.feaCloud.visible = !!liveState.show_fea_overlay;
    physOverlays.setFeaBraced(fea.braced);
    physOverlays.recolorThermalCloud(thermal.tj_c - 58.93, transSamp.heatFactor);
  }

  $('#thermal-legend').classList.toggle('show', liveState.show_thermal_cloud || liveState.show_streamlines);
  $('#fea-legend').classList.toggle('show', liveState.show_fea_overlay);
  $('#fea-legend-max').textContent = fea.braced ? `${fea.max_vm_mpa} MPa (SAFE)` : `${fea.max_vm_mpa} MPa (OVERLOAD)`;
}

// ---------------------------------------------------------------------------
// 8. Pointer Raycasting & Free 3D Drag (Orbit / 6-DoF / Single-Part Rail)
// ---------------------------------------------------------------------------
const raycaster = new T.Raycaster();
const ptrNdc = new T.Vector2();
let dragSession = null;

function setNdcFromEvent(e) {
  const rect = canvas.getBoundingClientRect();
  ptrNdc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
  ptrNdc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
}

function hitSceneKey(e) {
  setNdcFromEvent(e);
  raycaster.setFromCamera(ptrNdc, camera);
  const hits = raycaster.intersectObject(root, true);
  for (const h of hits) {
    if (!h.object.visible) continue;
    if (h.object.material?.opacity !== undefined && h.object.material.opacity < 0.12) continue;
    let o = h.object;
    while (o && !o.userData.key) o = o.parent;
    if (o && o.userData.key && parts[o.userData.key]?.visible) return { key: o.userData.key, point: h.point };
  }
  return null;
}

function selectPartBySceneKey(skey) {
  liveState.selected_scene_key = skey;
  const spec = partsCatalog.find((p) => p.scene_key === skey);
  liveState.selected_part_id = spec ? spec.part_id : skey;
  updateSelectionOutline(skey);
  if (spec) {
    $('#spec-order').textContent = `装配序 #${spec.assembly_meta.assembly_order}`;
    $('#spec-grid').innerHTML = `
      <span class="sk">零件名称</span><span class="sv">${spec.name}</span>
      <span class="sk">工程材料</span><span class="sv">${spec.material.name}</span>
      <span class="sk">导热系数 k</span><span class="sv">${spec.material.thermal_conductivity_w_mk} W/(m·K)</span>
      <span class="sk">模量 / 屈服</span><span class="sv">${spec.material.youngs_modulus_gpa} GPa / ${spec.material.yield_strength_mpa} MPa</span>
      <span class="sk">单件质量</span><span class="sv">${spec.mass_kg} kg</span>
      <span class="sk">紧固规范</span><span class="sv">${spec.assembly_meta.fastener_spec}</span>
    `;
  }
  syncUI();
}

function selectPartById(partId) {
  const spec = partsCatalog.find((p) => p.part_id === partId || p.scene_key === partId);
  if (spec) selectPartBySceneKey(spec.scene_key);
}

canvas.addEventListener('pointerdown', (e) => {
  if (e.button !== 0) return;
  const hit = hitSceneKey(e);
  if (!hit) return; // Empty canvas drag ALWAYS orbits cleanly!

  if (liveState.interaction_mode === 'drag_whole') {
    controls.enabled = false;
    const plane = new T.Plane().setFromNormalAndCoplanarPoint(camera.getWorldDirection(new T.Vector3()).negate(), hit.point);
    dragSession = {
      kind: 'whole',
      shift: e.shiftKey,
      startX: e.clientX,
      startY: e.clientY,
      plane,
      startHit: hit.point.clone(),
      startPos: [...liveState.whole_body_transform.position_mm],
      startQuat: new T.Quaternion(...liveState.whole_body_transform.quaternion),
    };
    canvas.setPointerCapture(e.pointerId);
  } else if (liveState.interaction_mode === 'drag_part' && !asmSceneState.active) {
    // If user drags fixed base/rear, default smoothly to upper lid or front window so drag always responds meaningfully
    const dragKey = RAIL_META[hit.key] ? hit.key : (liveState.selected_scene_key && RAIL_META[liveState.selected_scene_key] ? liveState.selected_scene_key : 'lid');
    controls.enabled = false;
    selectPartBySceneKey(dragKey);
    const rv = new T.Vector3(...RAIL_META[dragKey].vec);
    const plane = new T.Plane().setFromNormalAndCoplanarPoint(camera.getWorldDirection(new T.Vector3()).negate(), hit.point);
    const jid = SCENE_TO_JOINT[dragKey];
    dragSession = {
      kind: 'part',
      sceneKey: dragKey,
      jointId: jid,
      railDir: rv.clone().normalize(),
      railLenMm: rv.length(),
      maxM: RAIL_META[dragKey].maxM,
      plane,
      startX: e.clientX,
      startY: e.clientY,
      startHit: hit.point.clone(),
      startValM: liveState.active_pose_joints[jid] || 0,
    };
    canvas.setPointerCapture(e.pointerId);
  } else {
    dragSession = { kind: 'click', startX: e.clientX, startY: e.clientY, hitKey: hit.key };
  }
});

canvas.addEventListener('pointermove', (e) => {
  if (!dragSession || dragSession.kind === 'click') return;
  activeTransition = null;
  if (dragSession.kind === 'whole') {
    if (dragSession.shift) {
      const dyaw = (e.clientX - dragSession.startX) * 0.008;
      const dpitch = (e.clientY - dragSession.startY) * 0.008;
      const q = new T.Quaternion().setFromEuler(new T.Euler(dpitch, dyaw, 0, 'YXZ')).multiply(dragSession.startQuat);
      liveState.whole_body_transform.quaternion = [q.x, q.y, q.z, q.w];
    } else {
      setNdcFromEvent(e);
      raycaster.setFromCamera(ptrNdc, camera);
      const cur = new T.Vector3();
      if (raycaster.ray.intersectPlane(dragSession.plane, cur)) {
        const delta = cur.sub(dragSession.startHit);
        liveState.whole_body_transform.position_mm = [
          Math.max(-220, Math.min(220, dragSession.startPos[0] + delta.x)),
          Math.max(0, Math.min(180, dragSession.startPos[1] + delta.y)),
          Math.max(-180, Math.min(180, dragSession.startPos[2] + delta.z)),
        ];
      }
    }
    liveState.revision++;
    liveState.updated_by = 'user_drag';
    applyTransformsFromState();
    syncUI();
  } else if (dragSession.kind === 'part') {
    setNdcFromEvent(e);
    raycaster.setFromCamera(ptrNdc, camera);
    const cur = new T.Vector3();
    let deltaMm = 0;
    if (raycaster.ray.intersectPlane(dragSession.plane, cur)) {
      deltaMm = cur.sub(dragSession.startHit).dot(dragSession.railDir);
    }
    // Screen-space projection fallback when rail aligns nearly with view axis
    if (Math.abs(deltaMm) < 1 && Math.hypot(e.clientX - dragSession.startX, e.clientY - dragSession.startY) > 6) {
      deltaMm = (-(e.clientY - dragSession.startY) + (e.clientX - dragSession.startX) * (dragSession.railDir.x >= 0 ? 1 : -1)) * 0.85;
    }
    const nextM = Math.max(0, Math.min(dragSession.maxM, dragSession.startValM + (deltaMm / dragSession.railLenMm) * dragSession.maxM));
    liveState.active_pose_joints[dragSession.jointId] = +nextM.toFixed(4);
    if (['fanL', 'fanR', 'shroud', 'rad', 'tank', 'pipes', 'board', 'chip'].includes(dragSession.sceneKey) && nextM > 0.015) {
      liveState.active_pose_joints.j_upper_lid = Math.max(liveState.active_pose_joints.j_upper_lid || 0, 0.125);
    }
    if (['board', 'panel'].includes(dragSession.sceneKey) && nextM > 0.015) {
      liveState.active_pose_joints.j_front_window = Math.max(liveState.active_pose_joints.j_front_window || 0, 0.105);
    }
    liveState.revision++;
    liveState.updated_by = 'user_drag';
    applyTransformsFromState();
    syncUI();
  }
});

canvas.addEventListener('pointerup', (e) => {
  if (!dragSession) return;
  if (dragSession.kind === 'click') {
    if (Math.hypot(e.clientX - dragSession.startX, e.clientY - dragSession.startY) <= 5) {
      selectPartBySceneKey(dragSession.hitKey);
    }
  } else {
    controls.enabled = true;
    try { canvas.releasePointerCapture(e.pointerId); } catch {}
  }
  dragSession = null;
});

// ---------------------------------------------------------------------------
// 9. Drawer, Tab, Mode, Parametric & ControlSignal Actions
// ---------------------------------------------------------------------------
function setDrawerCollapsed(collapsed) {
  const dr = $('#workbench-drawer');
  const btn = $('#btn-toggle-drawer');
  if (!dr) return;
  dr.classList.toggle('collapsed', collapsed);
  document.body.classList.toggle('drawer-collapsed', collapsed);
  if (btn) {
    btn.setAttribute('aria-expanded', String(!collapsed));
    btn.textContent = collapsed ? '工作台' : '收起';
  }
  updateCameraOffset();
}

function setTab(tab) {
  const alias = { model: 'control', avatar: 'control', cad: 'parametric', control: 'control', parametric: 'parametric', sim: 'sim', mfg: 'mfg' };
  const norm = alias[tab] || 'control';
  liveState.active_tab = norm;
  if ($('#workbench-drawer')?.classList.contains('collapsed')) setDrawerCollapsed(false);
  if (norm === 'mfg') {
    setTimeout(() => {
      if (mfgViewer?.activeSubtab === 'print') mfgViewer.drawSlicerCanvas();
      if (mfgViewer?.activeSubtab === 'cnc') mfgViewer.drawCncCanvas();
    }, 30);
  }
  syncUI();
}

function setMode(mode) {
  if (mode === 'avatar') {
    const next = !(liveState.show_avatar_skeleton || liveState.show_bvh_proxies);
    liveState.show_avatar_skeleton = next;
    liveState.show_bvh_proxies = next;
  } else if (mode === 'section') {
    if (liveState.interaction_mode === 'section' && liveState.cutaway_enabled) {
      liveState.cutaway_enabled = false;
      liveState.interaction_mode = 'orbit';
    } else {
      liveState.interaction_mode = 'section';
      liveState.cutaway_enabled = true;
    }
  } else if (mode === 'explode') {
    liveState.interaction_mode = 'explode';
    if (liveState.exploded_ratio < 0.05) {
      liveState.exploded_ratio = 0.55;
      setCameraPreset('exploded');
    }
  } else if (['orbit', 'drag_whole', 'drag_part'].includes(mode)) {
    liveState.interaction_mode = mode;
    if (mode !== 'section') liveState.cutaway_enabled = false;
  }
  liveState.revision++;
  applyTransformsFromState();
  syncUI();
  return liveState.interaction_mode;
}

function setCleanCapture(flag) {
  liveState.clean_capture = !!flag;
  document.body.classList.toggle('clean-capture', liveState.clean_capture);
  if (liveState.clean_capture) setCameraPreset('clean_hero', true);
  updateCameraOffset();
}

function applyControlSignal(cmd, source = 'agent_chat', instant = false) {
  const pl = cmd.payload || {};
  if (pl.assembly_action) {
    if (pl.assembly_action.stop) mfgViewer?.stopAssemblyShowAll();
    else if (pl.assembly_action.step) {
      mfgViewer?.setSubtab('assembly');
      mfgViewer?.setAssemblyStep(pl.assembly_action.step, { play: !!pl.assembly_action.play, instant });
    }
  }
  if (pl.mfg_action) {
    if (pl.mfg_action.tab === 'print') mfgViewer?.setPrintSlice(null, pl.mfg_action.layer);
    if (pl.mfg_action.tab === 'cnc') mfgViewer?.setCncPreview(null, null, { play: !!pl.mfg_action.play });
  }
  if (pl.sim_transient_action === 'play') {
    if (transientState.timeS >= 179) transientState.timeS = 0;
    transientState.playing = true;
  } else if (pl.sim_transient_action === 'pause') {
    transientState.playing = false;
  }

  if (pl.parametric_targets) Object.assign(liveState.parametric, pl.parametric_targets);
  if (pl.overlay_targets) {
    Object.assign(liveState, {
      show_avatar_skeleton: pl.overlay_targets.show_avatar_skeleton ?? liveState.show_avatar_skeleton,
      show_bvh_proxies: pl.overlay_targets.show_bvh_proxies ?? liveState.show_bvh_proxies,
      show_thermal_topology: pl.overlay_targets.show_thermal_topology ?? liveState.show_thermal_topology,
      show_thermal_cloud: pl.overlay_targets.show_thermal_cloud ?? liveState.show_thermal_cloud,
      show_streamlines: pl.overlay_targets.show_streamlines ?? liveState.show_streamlines,
      show_fea_overlay: pl.overlay_targets.show_fea_overlay ?? liveState.show_fea_overlay,
      cutaway_enabled: pl.overlay_targets.cutaway_enabled ?? liveState.cutaway_enabled,
      cutaway_plane: pl.overlay_targets.cutaway_plane ? { ...pl.overlay_targets.cutaway_plane } : liveState.cutaway_plane,
    });
  }
  if (pl.interaction_mode) liveState.interaction_mode = pl.interaction_mode;
  if (pl.active_tab) liveState.active_tab = pl.active_tab;
  if (pl.selected_part_id) selectPartById(pl.selected_part_id);
  if (pl.camera_preset) setCameraPreset(pl.camera_preset, instant);

  if (pl.actuator_targets) {
    if (pl.actuator_targets.n_minus_1 !== undefined) liveState.actuators.n_minus_1 = !!pl.actuator_targets.n_minus_1;
    if (pl.actuator_targets.fea_braced !== undefined) liveState.actuators.fea_braced = !!pl.actuator_targets.fea_braced;
    if (pl.actuator_targets.fea_mass_kg !== undefined) liveState.actuators.fea_mass_kg = pl.actuator_targets.fea_mass_kg;
    if (pl.actuator_targets.fea_shock_g !== undefined) liveState.actuators.fea_shock_g = pl.actuator_targets.fea_shock_g;
  }

  if (instant) {
    Object.assign(liveState.active_pose_joints, pl.joint_targets || {});
    Object.assign(liveState.actuators, pl.actuator_targets || {});
    if (pl.exploded_ratio !== undefined) liveState.exploded_ratio = pl.exploded_ratio;
    activeTransition = null;
    applyTransformsFromState();
  } else {
    activeTransition = {
      t0: performance.now(),
      dur: (pl.duration_sec || 0.65) * 1000,
      fromJoints: { ...liveState.active_pose_joints },
      toJoints: { ...liveState.active_pose_joints, ...(pl.joint_targets || {}) },
      fromAct: { ...liveState.actuators },
      toAct: { ...liveState.actuators, ...(pl.actuator_targets || {}) },
      fromExp: liveState.exploded_ratio,
      toExp: pl.exploded_ratio !== undefined ? pl.exploded_ratio : liveState.exploded_ratio,
    };
  }

  liveState.revision++;
  liveState.updated_by = source;
  const jp = $('#nl-json-pre');
  if (jp) jp.textContent = JSON.stringify(cmd, null, 2);
  if (cmd.summary) showToast(cmd.summary);
  syncUI();
}

function executeNaturalLanguage(text, instant = false) {
  const cmd = compileNaturalLanguage(text, liveState);
  applyControlSignal(cmd, 'agent_chat', instant);
  const log = $('#nl-log');
  if (log) {
    const div = document.createElement('div');
    div.className = 'nl-entry';
    div.innerHTML = `<div class="q">▸ ${text} <span style="color:var(--ce-dim);font-weight:400">[${cmd.command_id}]</span></div><div class="a">${cmd.summary}</div>`;
    log.prepend(div);
  }
  return {
    command: cmd,
    liveState: structuredClone(liveState),
    telemetry: simEngine.evaluateThermal(liveState.actuators),
    structural: simEngine.evaluateStructural(liveState.actuators),
    parametric: evaluateParametricDelta(),
  };
}

function resetAll(instant = false) {
  Object.keys(liveState.active_pose_joints).forEach((k) => { liveState.active_pose_joints[k] = 0; });
  liveState.whole_body_transform = { position_mm: [0, 0, 0], quaternion: [0, 0, 0, 1] };
  liveState.exploded_ratio = 0;
  liveState.cutaway_enabled = false;
  liveState.cutaway_plane = { axis: 'z', position_mm: 52 };
  liveState.show_avatar_skeleton = false;
  liveState.show_bvh_proxies = false;
  liveState.show_thermal_topology = false;
  liveState.show_thermal_cloud = false;
  liveState.show_streamlines = false;
  liveState.show_fea_overlay = false;
  liveState.selected_scene_key = null;
  liveState.selected_part_id = null;
  liveState.interaction_mode = 'orbit';
  liveState.parametric = { ...PARAM_DEFAULTS };
  liveState.actuators = {
    compute_load_w: 1000,
    fan_left_rpm: 2200,
    fan_right_rpm: 2200,
    n_minus_1: false,
    pump_flow_lpm: 3.86,
    fea_mass_kg: 2.85,
    fea_shock_g: 3,
    fea_braced: true,
  };
  transientState.playing = false;
  transientState.timeS = 180;
  mfgViewer?.stopAssemblyShowAll();
  liveState.revision++;
  liveState.updated_by = 'reset';
  activeTransition = null;
  setCameraPreset(liveState.clean_capture ? 'clean_hero' : 'hero', instant);
  applyTransformsFromState();
  syncUI();
}

// ---------------------------------------------------------------------------
// 10. UI Event Wiring
// ---------------------------------------------------------------------------
function bindEvents() {
  // Topbar
  $('#btn-reset').addEventListener('click', () => resetAll(false));
  $('#btn-toggle-drawer').addEventListener('click', () => {
    const dr = $('#workbench-drawer');
    setDrawerCollapsed(!dr.classList.contains('collapsed'));
  });

  // Right 4 Unified Tabs
  $$('.ce-tab').forEach((btn) => btn.addEventListener('click', () => setTab(btn.dataset.tab)));

  // Bottom 6-Mode Bar
  $$('.ce-mode-btn').forEach((btn) => btn.addEventListener('click', () => setMode(btn.dataset.mode)));

  // Explode & Section popovers
  $('#sl-explode').addEventListener('input', (e) => {
    liveState.exploded_ratio = +e.target.value / 100;
    liveState.revision++;
    applyTransformsFromState();
    syncUI();
  });
  $$('.ce-axis-btn').forEach((b) => b.addEventListener('click', () => {
    liveState.cutaway_plane.axis = b.dataset.axis;
    liveState.cutaway_enabled = true;
    liveState.revision++;
    applyTransformsFromState();
    syncUI();
  }));
  $('#sl-cut').addEventListener('input', (e) => {
    liveState.cutaway_plane.position_mm = +e.target.value;
    liveState.cutaway_enabled = true;
    liveState.revision++;
    applyTransformsFromState();
    syncUI();
  });

  // NL bar + toast + presets
  $('#nl-toast-close')?.addEventListener('click', () => $('#nl-toast')?.classList.remove('show'));
  $$('.ce-nl-chip, .nl-preset').forEach((btn) => btn.addEventListener('click', () => executeNaturalLanguage(btn.dataset.nl)));
  $('#nl-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const v = $('#nl-input').value.trim();
    if (!v) return;
    executeNaturalLanguage(v);
    $('#nl-input').value = '';
  });

  // Tab 1: Skeleton & BVH & Rail slider
  const bindOv = (sel, key) => {
    const el = $(sel);
    if (!el) return;
    el.addEventListener('click', () => {
      liveState[key] = !liveState[key];
      liveState.revision++;
      applyTransformsFromState();
      syncUI();
    });
  };
  bindOv('#btn-skel-toggle', 'show_avatar_skeleton');
  bindOv('#btn-bvh-toggle', 'show_bvh_proxies');
  bindOv('#c-ov-topo', 'show_thermal_topology');
  bindOv('#c-ov-thermal', 'show_thermal_cloud');
  bindOv('#c-ov-stream', 'show_streamlines');
  bindOv('#c-ov-fea', 'show_fea_overlay');

  $('#sl-selected-rail').addEventListener('input', (e) => {
    const sk = liveState.selected_scene_key;
    if (!sk || !RAIL_META[sk]) return;
    const jid = SCENE_TO_JOINT[sk];
    liveState.active_pose_joints[jid] = +((+e.target.value / 100) * RAIL_META[sk].maxM).toFixed(4);
    liveState.revision++;
    liveState.updated_by = 'user_drag';
    applyTransformsFromState();
    syncUI();
  });

  // Tab 2: Parametric 3D Modeling sliders
  const bindParam = (sel, key, focusPart) => {
    const el = $(sel);
    if (!el) return;
    el.addEventListener('input', (e) => {
      liveState.parametric[key] = +e.target.value;
      if (focusPart) liveState.selected_scene_key = focusPart;
      liveState.revision++;
      liveState.updated_by = 'parametric_ui';
      applyTransformsFromState();
      syncUI();
    });
  };
  bindParam('#sl-p-wall', 'secc_wall_t', 'rear');
  bindParam('#sl-p-hex', 'honeycomb_open_pct', 'left');
  bindParam('#sl-p-cp', 'cold_plate_base_mm', 'chip');
  bindParam('#sl-p-rad', 'rad_core_mm', 'rad');
  bindParam('#sl-p-rib', 'bracket_rib_mm', 'gpu_bracket');
  $('#btn-param-reset')?.addEventListener('click', () => {
    liveState.parametric = { ...PARAM_DEFAULTS };
    liveState.revision++;
    applyTransformsFromState();
    syncUI();
    showToast('已恢复 5 项参数化 CAD 锁定默认尺寸');
  });

  // Tab 3: Multi-Physics Controls
  $('#sl-load').addEventListener('input', (e) => { liveState.actuators.compute_load_w = +e.target.value; liveState.revision++; syncUI(); });
  $('#sl-fan').addEventListener('input', (e) => {
    const rpm = +e.target.value;
    if (liveState.actuators.n_minus_1) { liveState.actuators.fan_left_rpm = 0; liveState.actuators.fan_right_rpm = rpm; }
    else { liveState.actuators.fan_left_rpm = rpm; liveState.actuators.fan_right_rpm = rpm; }
    liveState.revision++;
    syncUI();
  });
  $('#chk-n1').addEventListener('change', (e) => {
    const on = e.target.checked;
    liveState.actuators.n_minus_1 = on;
    if (on) { liveState.actuators.fan_left_rpm = 0; liveState.actuators.fan_right_rpm = 3000; liveState.actuators.pump_flow_lpm = 5.15; }
    else { liveState.actuators.fan_left_rpm = 2200; liveState.actuators.fan_right_rpm = 2200; liveState.actuators.pump_flow_lpm = 3.86; }
    liveState.revision++;
    syncUI();
  });
  $('#sl-pump').addEventListener('input', (e) => { liveState.actuators.pump_flow_lpm = +e.target.value; liveState.revision++; syncUI(); });
  $('#sel-fea-mass').addEventListener('change', (e) => { liveState.actuators.fea_mass_kg = +e.target.value; liveState.revision++; syncUI(); });
  $('#sel-fea-shock').addEventListener('change', (e) => { liveState.actuators.fea_shock_g = +e.target.value; liveState.revision++; syncUI(); });
  $('#chk-fea-braced').addEventListener('change', (e) => {
    liveState.actuators.fea_braced = e.target.checked;
    liveState.show_fea_overlay = true;
    liveState.show_thermal_cloud = false;
    liveState.revision++;
    applyTransformsFromState();
    syncUI();
  });

  // Transient playback
  $('#btn-trans-play').addEventListener('click', () => {
    if (transientState.timeS >= 179.5) transientState.timeS = 0;
    transientState.playing = !transientState.playing;
    if (transientState.playing) liveState.show_thermal_cloud = true;
    syncUI();
  });
  $('#btn-trans-reset').addEventListener('click', () => { transientState.playing = false; transientState.timeS = 0; syncUI(); });
  $('#sl-trans-t').addEventListener('input', (e) => { transientState.playing = false; transientState.timeS = +e.target.value; syncUI(); });

  // G19 Audit Modal
  let activeAuditTab = 'g19';
  const openModal = (tab = 'g19') => {
    activeAuditTab = tab;
    $('#audit-modal').classList.add('open');
    $$('.audit-tab-btn').forEach((b) => b.classList.toggle('active', b.dataset.auditTab === activeAuditTab));
    simEngine.renderAuditTab($('#audit-modal-body'), activeAuditTab);
  };
  $('#btn-sim-audit')?.addEventListener('click', () => openModal('g19'));
  $('#btn-close-audit')?.addEventListener('click', () => $('#audit-modal').classList.remove('open'));
  $('#audit-modal')?.addEventListener('click', (e) => { if (e.target === $('#audit-modal')) $('#audit-modal').classList.remove('open'); });
  $$('.audit-tab-btn').forEach((btn) => btn.addEventListener('click', () => openModal(btn.dataset.auditTab)));

  // Populate Tab 1 hardware rail chips
  const keys = ['left', 'right', 'front', 'lid', 'fanL', 'fanR', 'shroud', 'board', 'chip', 'gpu_bracket', 'rad', 'tank', 'pipes', 'panel'];
  const listEl = $('#part-list');
  if (listEl) {
    listEl.innerHTML = '';
    for (const k of keys) {
      const b = document.createElement('button');
      b.className = 'part-chip';
      b.type = 'button';
      b.dataset.skey = k;
      b.textContent = RAIL_META[k]?.label || k;
      b.addEventListener('click', () => {
        selectPartBySceneKey(k);
        if (liveState.interaction_mode !== 'drag_part') {
          liveState.interaction_mode = 'drag_part';
          syncUI();
        }
      });
      listEl.appendChild(b);
    }
  }
}

// ---------------------------------------------------------------------------
// 11. Expose Standard Global API window.CANTUS_ENG (+ Compatibility Aliases)
// ---------------------------------------------------------------------------
const getLiveStateSnapshot = () => {
  const pDelta = evaluateParametricDelta();
  const baseTh = simEngine.evaluateThermal(liveState.actuators);
  const baseFea = simEngine.evaluateStructural(liveState.actuators);
  return {
    ...structuredClone(liveState),
    telemetry: { ...baseTh, tj_c: +(baseTh.tj_c + pDelta.dTjC).toFixed(1), dp_air_pa: +Math.max(5, baseTh.dp_air_pa + pDelta.dDpPa).toFixed(1) },
    structural: { ...baseFea, sf: baseFea.braced ? +(baseFea.sf * pDelta.sfScale).toFixed(1) : baseFea.sf },
    parametric_metrics: pDelta,
    camera_view_matrix: Array.from(camera.matrixWorldInverse.elements),
    local_clipping_enabled: renderer.localClippingEnabled,
  };
};

window.CANTUS_ENG = {
  execNaturalLanguage: (text, opts = {}) => executeNaturalLanguage(text, !!opts.instant),
  execNL: (text, opts = {}) => executeNaturalLanguage(text, !!opts.instant),
  executeNL: (text, opts = {}) => executeNaturalLanguage(text, !!opts.instant),
  getLiveState: getLiveStateSnapshot,
  getState: getLiveStateSnapshot,
  applyControlSignal: (cmd) => {
    applyControlSignal(cmd, cmd?.source || 'api', !!cmd?.instant);
    return getLiveStateSnapshot();
  },
  setTab: (tab) => { setTab(tab); return liveState.active_tab; },
  setModule: (mod) => { setTab(mod); return liveState.active_tab; },
  setMode: (mode) => setMode(mode),
  setExplode: (ratio0to1) => {
    liveState.exploded_ratio = Math.max(0, Math.min(1, Number(ratio0to1)));
    liveState.interaction_mode = 'explode';
    liveState.revision++;
    applyTransformsFromState();
    syncUI();
    return liveState.exploded_ratio;
  },
  setCutaway: (enabled, axis = 'z', posMm = 52) => {
    liveState.cutaway_enabled = !!enabled;
    liveState.cutaway_plane = { axis, position_mm: Number(posMm) };
    liveState.interaction_mode = enabled ? 'section' : 'orbit';
    liveState.revision++;
    applyTransformsFromState();
    syncUI();
    return { enabled: liveState.cutaway_enabled, plane: liveState.cutaway_plane };
  },
  setParametric: (cfg = {}) => {
    Object.assign(liveState.parametric, cfg);
    liveState.revision++;
    liveState.updated_by = 'parametric_api';
    applyTransformsFromState();
    syncUI();
    return { parametric: structuredClone(liveState.parametric), metrics: evaluateParametricDelta() };
  },
  resetParametric: () => {
    liveState.parametric = { ...PARAM_DEFAULTS };
    liveState.revision++;
    applyTransformsFromState();
    syncUI();
    return { parametric: structuredClone(liveState.parametric), metrics: evaluateParametricDelta() };
  },
  setActuators: (cfg = {}) => {
    Object.assign(liveState.actuators, cfg);
    if (cfg.n_minus_1 === true) liveState.actuators.fan_left_rpm = 0;
    liveState.revision++;
    liveState.updated_by = 'api';
    applyTransformsFromState();
    syncUI();
    return getLiveStateSnapshot();
  },
  setOverlays: (cfg = {}) => {
    Object.assign(liveState, cfg);
    liveState.revision++;
    applyTransformsFromState();
    syncUI();
    return liveState;
  },
  setRail: (sceneKey, norm0to1) => {
    const jid = SCENE_TO_JOINT[sceneKey];
    if (!jid || !RAIL_META[sceneKey]) return false;
    liveState.active_pose_joints[jid] = +(Math.max(0, Math.min(1, norm0to1)) * RAIL_META[sceneKey].maxM).toFixed(4);
    liveState.selected_scene_key = sceneKey;
    liveState.revision++;
    liveState.updated_by = 'api';
    applyTransformsFromState();
    syncUI();
    return true;
  },
  setAssemblyStep: (stepNum, opts = {}) => {
    setTab('mfg');
    mfgViewer?.setSubtab('assembly');
    mfgViewer?.setAssemblyStep(stepNum, opts);
    return mfgViewer?.asmStep;
  },
  setPrintSlice: (partId, layerNum, opts = {}) => {
    setTab('mfg');
    mfgViewer?.setPrintSlice(partId, layerNum, opts);
    return { part: mfgViewer?.currentPrintPart()?.id, layer: mfgViewer?.printLayer };
  },
  setCncPreview: (partId, progressPct, opts = {}) => {
    setTab('mfg');
    const pctNorm = (typeof progressPct === 'number' && progressPct > 0 && progressPct <= 1) ? Math.round(progressPct * 100) : progressPct;
    mfgViewer?.setCncPreview(partId, pctNorm, opts);
    return { part: mfgViewer?.currentCncPart()?.id, progress: mfgViewer?.cncProgress };
  },
  setCleanCapture: (flag) => { setCleanCapture(flag); return liveState.clean_capture; },
  resetAll: (instant = false) => resetAll(instant),
};

// ---------------------------------------------------------------------------
// 12. Responsive Viewport Framing & 60fps Main Render Loop
// ---------------------------------------------------------------------------
function updateCameraOffset() {
  const w = window.innerWidth, h = window.innerHeight;
  const mobile = w <= 820;
  const dr = $('#workbench-drawer');
  const open = !liveState.clean_capture && dr && !dr.classList.contains('collapsed');
  if (!mobile && open) {
    // Shift optical center slightly left so 3D workstation sits centered in open left 72%+ area
    camera.setViewOffset(w, h, 155, 18, w, h);
  } else if (mobile && open) {
    camera.setViewOffset(w, h, 0, Math.round(h * 0.16), w, h);
  } else {
    camera.clearViewOffset();
  }
  camera.updateProjectionMatrix();
}

function resize() {
  const w = window.innerWidth, h = window.innerHeight;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  const mobile = w <= 820;
  const adapt = Math.max(1, (mobile ? 1.15 : 1.44) / camera.aspect);
  camera.fov = (2 * Math.atan(Math.tan(9.6 * radian) * adapt)) / radian;
  updateCameraOffset();
  if (liveState.active_tab === 'mfg') {
    if (mfgViewer?.activeSubtab === 'print') mfgViewer.drawSlicerCanvas();
    if (mfgViewer?.activeSubtab === 'cnc') mfgViewer.drawCncCanvas();
  }
}
window.addEventListener('resize', resize);

let lastTime = performance.now();
function animate(now) {
  const dt = Math.min(0.05, (now - lastTime) / 1000);
  lastTime = now;

  rotors[0].rotation.y -= (liveState.actuators.fan_left_rpm / 60) * 0.35 * Math.PI * 2 * dt;
  rotors[1].rotation.y -= (liveState.actuators.fan_right_rpm / 60) * 0.35 * Math.PI * 2 * dt;

  if (physOverlays && physOverlays.streamlines.visible) {
    const fanSpd = Math.max(0.22, (liveState.actuators.fan_left_rpm + liveState.actuators.fan_right_rpm) / 4400);
    const pumpSpd = Math.max(0.3, liveState.actuators.pump_flow_lpm / 3.86);
    for (const m of physOverlays.streamMarkers) {
      const u = (m.phase + now * 0.0005 * m.speed * (m.isCoolant ? pumpSpd : fanSpd)) % 1.0;
      m.bead.position.copy(m.curve.getPointAt(u));
    }
  }

  if (transientState.playing) {
    transientState.timeS += dt * 20;
    if (transientState.timeS >= 180) { transientState.timeS = 180; transientState.playing = false; }
    syncUI();
  }

  if (mfgViewer) mfgViewer.tick(dt);
  if (asmSceneState.active && asmSceneState.animKey && (now - asmSceneState.animStart) <= asmSceneState.animDur + 40) {
    applyTransformsFromState(now);
  }

  if (activeTransition) {
    const u = Math.min(1, (now - activeTransition.t0) / Math.max(1, activeTransition.dur));
    const s = minJerk(u);
    for (const k of Object.keys(activeTransition.toJoints)) {
      const a = activeTransition.fromJoints[k] || 0;
      const b = activeTransition.toJoints[k] || 0;
      liveState.active_pose_joints[k] = a + (b - a) * s;
    }
    for (const k of ['compute_load_w', 'fan_left_rpm', 'fan_right_rpm', 'pump_flow_lpm']) {
      if (typeof activeTransition.fromAct[k] === 'number' && typeof activeTransition.toAct[k] === 'number') {
        liveState.actuators[k] = activeTransition.fromAct[k] + (activeTransition.toAct[k] - activeTransition.fromAct[k]) * s;
      }
    }
    liveState.exploded_ratio = activeTransition.fromExp + (activeTransition.toExp - activeTransition.fromExp) * s;
    applyTransformsFromState(now);
    syncUI();
    if (u >= 1) activeTransition = null;
  }

  if (camAnim) {
    const u = Math.min(1, (now - camAnim.t0) / camAnim.dur);
    const s = minJerk(u);
    camera.position.lerpVectors(camAnim.p0, camAnim.p1, s);
    controls.target.lerpVectors(camAnim.tgt0, camAnim.tgt1, s);
    if (u >= 1) camAnim = null;
  }

  if (controls.target.y < 10) controls.target.y = 10;
  controls.update();
  updateLeaderCallout();
  renderer.render(scene, camera);
  requestAnimationFrame(animate);
}

// ---------------------------------------------------------------------------
// 13. Bootstrap
// ---------------------------------------------------------------------------
async function init() {
  const params = new URLSearchParams(window.location.search);
  if (params.get('clean') === '1') liveState.clean_capture = true;
  document.body.classList.toggle('clean-capture', liveState.clean_capture);

  // Mobile (<= 820px) starts with drawer collapsed by default (>= 80% unobstructed 3D canvas!)
  if (window.innerWidth <= 820) {
    setDrawerCollapsed(true);
  } else {
    setDrawerCollapsed(false);
  }

  bindEvents();
  resize();
  setCameraPreset(liveState.clean_capture ? 'clean_hero' : 'hero', true);

  mfgViewer = new MfgViewer({
    onAssemblyChange: ({ active, step, steps, guideStep, animate: doAnim }) => {
      asmSceneState.active = active;
      asmSceneState.step = step;
      asmSceneState.steps = steps || [];
      if (active && guideStep) {
        asmSceneState.animKey = guideStep.scene_key;
        asmSceneState.animOffset = guideStep.insert_vector_mm || [0, -80, 0];
        asmSceneState.animStart = doAnim ? performance.now() : 0;
        selectPartBySceneKey(guideStep.scene_key);
      } else {
        asmSceneState.animKey = null;
      }
      applyTransformsFromState();
      syncUI();
    },
  });

  const q = `?v=${VERSION}`;
  const [partsRes, skelRes, rigRes] = await Promise.all([
    fetch(`./data/parts.json${q}`).then((r) => (r.ok ? r.json() : null)).catch(() => null),
    fetch(`./data/avatar_skeleton.json${q}`).then((r) => (r.ok ? r.json() : null)).catch(() => null),
    fetch(`./data/rig.json${q}`).then((r) => (r.ok ? r.json() : null)).catch(() => null),
    simEngine.load(VERSION),
    mfgViewer.load(VERSION),
  ]);

  partsCatalog = partsRes?.parts || [];
  avatarOverlay = buildAvatarSkeletonOverlay(scene, skelRes, rigRes, JOINT_TO_SCENE);
  const skelMeta = $('#lbl-skel-meta');
  if (skelMeta) skelMeta.textContent = `${avatarOverlay.nodeCount} 关节 · 0 穿模`;

  physOverlays = buildEngineeringOverlays(scene, {
    simBundle: simEngine.bundle,
    thermalData: simEngine.thermalData,
    feaData: simEngine.feaData,
    feaSummary: simEngine.feaSummary,
    skeletonData: skelRes,
  });

  mfgViewer.bindUI(document);
  applyTransformsFromState();
  syncUI();
  window.CANTUS_READY = true;
  requestAnimationFrame(animate);
}

init();
