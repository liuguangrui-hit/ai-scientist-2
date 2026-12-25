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
import { compileNaturalLanguage } from './nl_compiler.js?v=1.1.0';
import { SimEngine } from './sim_engine.js?v=1.1.0';
import { MfgViewer } from './mfg_viewer.js?v=1.1.0';

const VERSION = '1.1.0';
const $ = (s) => document.querySelector(s);
const $$ = (s) => Array.from(document.querySelectorAll(s));

// ---------------------------------------------------------------------------
// 1. WebGL2 Studio Stage, Lighting & Strict Anti-Floor-Clip Camera Bounds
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

const scene = new T.Scene();
const camera = new T.PerspectiveCamera(20, window.innerWidth / window.innerHeight, 2, 16000);
const controls = new OrbitControls(camera, canvas);
controls.enableDamping = true;
controls.dampingFactor = 0.08;
controls.enablePan = true;
controls.rotateSpeed = 0.82;
controls.minDistance = 260;
controls.maxDistance = 3200;
controls.maxPolarAngle = Math.PI * 0.49;
controls.minPolarAngle = 0.08;

const pmrem = new T.PMREMGenerator(renderer);
const room = new RoomEnvironment();
scene.environment = pmrem.fromScene(room, 0.017).texture;
room.dispose();
pmrem.dispose();
scene.environmentIntensity = 0.66;

function buildStudioEnvMap() {
  const data = new Float32Array(512 * 256 * 4);
  for (let j = 0; j < 256; j++) {
    for (let i = 0; i < 512; i++) {
      const a = (i / 512 - 0.5) * Math.PI * 2;
      const b = (j / 256 - 0.5) * Math.PI;
      const x = Math.cos(a) * Math.cos(b);
      const y = Math.sin(b);
      const z = Math.sin(a) * Math.cos(b);
      let l = 0.016 + 0.024 * Math.max(0, y);
      if (y > 0.80 && y < 0.93) l = 1.08;
      if (y > 0.985) l = 5.0;
      if (z > 0.50 && y > 0.18 && y < 0.31) l = 1.85;
      if (z > 0.36 && y < -0.35 && y > -0.48) l = 1.52;
      if (Math.abs(x) > 0.8 && Math.abs(z) < 0.18) l = 3.6;
      if (y < -0.76) l = 0.48;
      if (z < -0.57 && y > -0.12 && y < 0.13) l = 3.2;
      if (z < -0.5 && y > 0.43 && y < 0.60) l = 1.3;
      data.set([l, l * 0.995, l * 0.975, 1], (j * 512 + i) * 4);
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

const keyLight = new T.DirectionalLight(0xfffdf9, 1.28);
keyLight.position.set(-340, 840, 360);
keyLight.castShadow = true;
keyLight.shadow.mapSize.set(1024, 1024);
Object.assign(keyLight.shadow.camera, { left: -420, right: 420, top: 420, bottom: -420, near: 60, far: 1800 });
keyLight.shadow.normalBias = 0.29;
keyLight.shadow.bias = -0.00012;
scene.add(keyLight);

const fillLight = new T.DirectionalLight(0xe5ecff, 0.82);
fillLight.position.set(420, 390, -360);
scene.add(fillLight);

const rimLight = new T.DirectionalLight(0xf6f7ff, 0.28);
rimLight.position.set(60, 200, 500);
scene.add(rimLight);

// Ground studio contact shadows
const groundGroup = new T.Group();
const shadowFloor = new T.Mesh(
  new T.PlaneGeometry(2400, 2000),
  new T.ShadowMaterial({ color: 0x21392c, opacity: 0.018, depthWrite: false })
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
makeFootprint(435, 182, 18, 0, 0, 0.34, '#364a3b');
makeFootprint(476, 205, 44, 0, -1, 0.18, '#17291a');
for (const s of [-1, 1]) makeFootprint(86, 24, 38, 146 * s, 90, 0.24, '#9df518');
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
    m.envMapIntensity = 0.72;
  }
  if (m.name === 'Mirror chrome') m.roughness = 0.098;
  if (/Graphite|carbon nylon|black satin|Carbon elastomer|shadow|Blind bore|Recess|Fin leading|Bead-blasted|seals/i.test(m.name)) {
    m.envMap = studioEnv;
    m.envMapIntensity = 0.34;
  }
});
machineRig.add(root);

const basePos = {};
for (const [k, o] of Object.entries(parts)) {
  basePos[k] = o.position.clone();
  o.userData.key = k;
}

// ---------------------------------------------------------------------------
// 3. Hardware Extraction Rails & Multi-Stage Explode Tables (BVH-verified)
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
// 4. Unified Live State, Clipping Plane & Edge-Only Selection Highlight
// ---------------------------------------------------------------------------
const clipPlane = new T.Plane(new T.Vector3(0, 0, -1), 120);
const clippableMats = new Set();
root.traverse((o) => { if (o.isMesh && o.material) clippableMats.add(o.material); });

const liveState = {
  revision: 1,
  updated_by: 'system_init',
  active_module: 'model',
  interaction_mode: 'orbit',
  show_avatar_skeleton: false,
  show_bvh_proxies: false,
  show_thermal_topology: false,
  show_thermal_cloud: false,
  show_streamlines: false,
  show_fea_overlay: false,
  cutaway_enabled: false,
  cutaway_plane: { axis: 'z', position_mm: 55 },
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
  whole_body_transform: { position_mm: [0, 0, 0], quaternion: [0, 0, 0, 1] },
  exploded_ratio: 0.0,
  selected_part_id: null,
  selected_scene_key: null,
  clean_capture: false,
};

let partsCatalog = [];
let simEngine = new SimEngine();
let mfgViewer = null;
let avatarOverlay = null;
let physOverlays = null;

// Transient thermal playback state (0 -> 180 s)
const transientState = {
  playing: false,
  timeS: 180,
  series: null,
};

// 19-Step Assembly 3D interpolation state
const asmSceneState = {
  active: false,
  step: 19,
  steps: [],
  animStart: 0,
  animDur: 650,
  animKey: null,
  animOffset: [0, 0, 0],
};

// Outline-only selection highlight (NEVER tints mesh surface!)
const outlineGroup = new T.Group();
outlineGroup.name = 'SelectionOutlineOnly';
const outlineBoxMat = new T.LineBasicMaterial({ color: 0x7ef218, transparent: true, opacity: 0.95, depthTest: false });
const outlineEdgeMat = new T.LineBasicMaterial({ color: 0x9eff2a, transparent: true, opacity: 0.45 });
scene.add(outlineGroup);

function updateSelectionOutline(sceneKey) {
  while (outlineGroup.children.length) {
    const c = outlineGroup.children.pop();
    c.geometry?.dispose?.();
  }
  if (!sceneKey || !parts[sceneKey] || !parts[sceneKey].visible) return;
  const target = parts[sceneKey];
  target.updateMatrixWorld(true);
  const b3 = new T.Box3().setFromObject(target);
  if (b3.isEmpty()) return;
  const sz = b3.getSize(new T.Vector3());
  const ctr = b3.getCenter(new T.Vector3());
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

// ---------------------------------------------------------------------------
// 5. Camera Presets & Minimum-Jerk Animators
// ---------------------------------------------------------------------------
const CAM_PRESETS = {
  hero:        { yaw: 32, pitch: 20, dist: 1760, target: [0, 62, 0] },
  clean_hero:  { yaw: 30, pitch: 19, dist: 1520, target: [0, 64, 0] },
  left_gpu:    { yaw: -34, pitch: 26, dist: 1460, target: [-42, 82, 10] },
  thermal_iso: { yaw: 26, pitch: 24, dist: 1680, target: [8, 72, 10] },
  front_cut:   { yaw: 8, pitch: 18, dist: 1440, target: [0, 72, 12] },
  gpu_bracket: { yaw: 14, pitch: 14, dist: 1120, target: [-15, 48, 35] },
  exploded:    { yaw: 30, pitch: 25, dist: 2150, target: [0, 125, 0] },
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
// 6. Apply 3D Transforms (Rails, Explode, Assembly Steps, Bracket, Cutaway)
// ---------------------------------------------------------------------------
function applyTransformsFromState(nowMs = performance.now()) {
  const e = asmSceneState.active ? 0 : liveState.exploded_ratio;
  const lift = e * 38;
  root.position.y = lift;

  const [wx, wy, wz] = liveState.whole_body_transform.position_mm;
  const [qx, qy, qz, qw] = liveState.whole_body_transform.quaternion;
  machineRig.position.set(wx, wy, wz);
  machineRig.quaternion.set(qx, qy, qz, qw);

  // Build assembly visibility map if 19-step assembly mode is active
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

  // Cutaway clipping plane
  const { axis, position_mm } = liveState.cutaway_plane;
  if (axis === 'x') clipPlane.set(new T.Vector3(-1, 0, 0), position_mm);
  else if (axis === 'y') clipPlane.set(new T.Vector3(0, -1, 0), position_mm);
  else clipPlane.set(new T.Vector3(0, 0, -1), position_mm);
  const activePlanes = liveState.cutaway_enabled ? [clipPlane] : [];
  for (const m of clippableMats) {
    m.clippingPlanes = activePlanes;
    m.clipShadows = liveState.cutaway_enabled;
  }

  // Sync overlay groups with whole-body transform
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
// 7. Synchronize All UI Controls, KPIs, SVGs & 3D Overlays
// ---------------------------------------------------------------------------
function syncUI() {
  const thermal = simEngine.evaluateThermal(liveState.actuators);
  const fea = simEngine.evaluateStructural(liveState.actuators);
  transientState.series = simEngine.buildTransientSeries(thermal);
  const transSamp = simEngine.sampleTransient(transientState.series, transientState.timeS);

  const dispTj = transientState.timeS < 179.5 ? transSamp.tj_c : thermal.tj_c;
  const dispTwOut = transientState.timeS < 179.5 ? transSamp.tw_out_c : thermal.tw_out_c;
  const dispVrm = transientState.timeS < 179.5 ? transSamp.vrm_c : thermal.vrm_c;

  const overallStatus = (thermal.status === 'OVERLOAD' || fea.status === 'OVERLOAD')
    ? 'OVERLOAD'
    : (thermal.status === 'WARN' || fea.status === 'WARN') ? 'WARN' : 'SAFE';

  const statusText = overallStatus === 'OVERLOAD'
    ? (!fea.braced ? 'OVERLOAD · 悬臂失稳' : 'OVERLOAD · 结温越限')
    : overallStatus === 'WARN' ? 'WARN · 裕度收紧'
    : thermal.n_minus_1 ? 'SAFE · N-1 冗余存活' : 'SAFE · 全项达标';
  const statusCls = overallStatus === 'OVERLOAD' ? 'overload' : overallStatus === 'WARN' ? 'warn' : '';

  // Left rail & Mobile header KPIs
  const badgeSt = $('#badge-status');
  if (badgeSt) { badgeSt.className = `status-pill ${statusCls}`; badgeSt.textContent = statusText; }
  const simSt = $('#sim-status-pill');
  if (simSt) { simSt.className = `status-pill ${statusCls}`; simSt.textContent = statusText; }

  const kpiTj = $('#kpi-tj');
  if (kpiTj) {
    kpiTj.className = `kpi ${thermal.status === 'OVERLOAD' ? 'overload' : thermal.status === 'WARN' ? 'warn' : 'safe'}`;
  }
  $('#val-tj').textContent = `${dispTj}°C`;
  $('#sub-tj').textContent = `上限 82°C · 距92°C余 ${thermal.margin_to_92_c}°C`;
  $('#val-coolant').textContent = `${thermal.tw_in_c} / ${dispTwOut}°C`;
  $('#sub-coolant').textContent = `ΔT ${thermal.dt_coolant_c}°C · ${thermal.flow_lpm} L/min`;
  $('#val-air').textContent = `${thermal.dp_air_pa} Pa`;
  $('#sub-air').textContent = `${thermal.air_cfm} CFM · 旁通 ${thermal.bypass_pct}%`;

  const kpiFea = $('#kpi-fea');
  if (kpiFea) {
    kpiFea.className = `kpi ${fea.status === 'OVERLOAD' ? 'overload' : fea.status === 'WARN' ? 'warn' : 'safe'}`;
  }
  $('#val-fea').textContent = `${fea.sag_1g_mm} mm`;
  $('#sub-fea').textContent = `${fea.shock_g}G SF ${fea.sf} · f1 ${fea.f1_hz} Hz`;

  // Mobile quick bar
  $('#mob-tj').textContent = `Tj ${dispTj}°C · 下垂 ${fea.sag_1g_mm}mm`;
  const mobSt = $('#mob-status');
  if (mobSt) { mobSt.className = `status-pill ${statusCls}`; mobSt.textContent = overallStatus; }

  // Overload warning banner inside Module C
  const ob = $('#sim-overload-banner');
  if (ob) {
    const msgs = [];
    if (!fea.braced) msgs.push(`未装防下垂托架：1G 下垂 ${fea.sag_1g_mm} mm (>0.35mm)，${fea.shock_g}G 应力 ${fea.max_vm_mpa} MPa (SF=${fea.sf} < 2.0)！`);
    if (thermal.status === 'OVERLOAD') msgs.push(`热流越限：GPU 结温 ${thermal.tj_c}°C 超过 82°C 红线（当前 ${thermal.tdp_w}W / ${thermal.eff_rpm} RPM）！`);
    ob.textContent = msgs.join(' ');
    ob.classList.toggle('show', msgs.length > 0);
  }

  // Module C KPI grid
  const simGrid = $('#sim-kpi-grid');
  if (simGrid) {
    simGrid.innerHTML = `
      <div class="kpi ${thermal.status === 'OVERLOAD' ? 'overload' : thermal.status === 'WARN' ? 'warn' : 'safe'}">
        <div class="kpi-lbl">GPU 结温 / VRM</div>
        <div class="kpi-val">${dispTj}°C</div>
        <div class="kpi-sub">VRM ${dispVrm}°C · HBM ${thermal.hbm_c}°C</div>
      </div>
      <div class="kpi ${fea.status === 'OVERLOAD' ? 'overload' : 'safe'}">
        <div class="kpi-lbl">悬臂下垂 / ${fea.shock_g}G SF</div>
        <div class="kpi-val">${fea.sag_1g_mm} mm</div>
        <div class="kpi-sub">${fea.max_vm_mpa} MPa · SF ${fea.sf}</div>
      </div>
    `;
  }

  // Dynamic SVGs
  $('#pq-label').textContent = thermal.n_minus_1 ? `N-1 (${liveState.actuators.fan_right_rpm} RPM)` : `${thermal.eff_rpm} RPM`;
  simEngine.renderPQChartSvg($('#pq-svg'), thermal);
  simEngine.renderTransientSvg($('#trans-svg'), transientState.series, transientState.timeS);

  // Module switcher pills & panes
  $$('.mod-pill').forEach((b) => b.classList.toggle('active', b.dataset.mod === liveState.active_module));
  $$('[data-mod-pane]').forEach((p) => p.classList.toggle('active', p.dataset.modPane === liveState.active_module));

  // Mode buttons (Module A)
  $$('.mode-btn').forEach((b) => b.classList.toggle('active', b.dataset.mode === liveState.interaction_mode));

  // Overlay toggle buttons (Left Rail + Module B + Module C)
  const syncToggle = (sel, val) => { const el = $(sel); if (el) el.classList.toggle('on', !!val); };
  syncToggle('#ov-topo', liveState.show_thermal_topology);
  syncToggle('#ov-thermal', liveState.show_thermal_cloud);
  syncToggle('#ov-stream', liveState.show_streamlines);
  syncToggle('#ov-fea', liveState.show_fea_overlay);
  syncToggle('#ov-skel', liveState.show_avatar_skeleton);
  syncToggle('#ov-bvh', liveState.show_bvh_proxies);
  syncToggle('#c-ov-topo', liveState.show_thermal_topology);
  syncToggle('#c-ov-thermal', liveState.show_thermal_cloud);
  syncToggle('#c-ov-stream', liveState.show_streamlines);
  syncToggle('#c-ov-fea', liveState.show_fea_overlay);
  syncToggle('#btn-skel-toggle', liveState.show_avatar_skeleton);
  syncToggle('#btn-bvh-toggle', liveState.show_bvh_proxies);
  syncToggle('#btn-topo-b', liveState.show_thermal_topology);

  // Sliders & inputs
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
  $('#btn-trans-play').textContent = transientState.playing ? '暂停升温' : '播放升温';

  $('#lbl-explode').textContent = `${Math.round(liveState.exploded_ratio * 100)}%`;
  $('#sl-explode').value = String(Math.round(liveState.exploded_ratio * 100));
  $('#lbl-cut').textContent = `${Math.round(liveState.cutaway_plane.position_mm)} mm`;
  $('#sl-cut').value = String(Math.round(liveState.cutaway_plane.position_mm));
  $('#sel-cut-axis').value = liveState.cutaway_plane.axis;
  $('#btn-cutaway').classList.toggle('active', liveState.cutaway_enabled);
  $('#btn-cutaway').textContent = liveState.cutaway_enabled ? '剖面透视：开启' : '开启剖面透视';
  $('#sync-rev').textContent = `rev #${liveState.revision}`;

  // Selected rail slider
  const sk = liveState.selected_scene_key;
  if (sk && RAIL_META[sk]) {
    const jid = SCENE_TO_JOINT[sk];
    const frac = Math.round(((liveState.active_pose_joints[jid] || 0) / RAIL_META[sk].maxM) * 100);
    $('#selected-rail-wrap').style.display = 'block';
    $('#selected-rail-name').textContent = `${RAIL_META[sk].label} 行程`;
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

  // Update 3D Overlays visibility & colors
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

  // Legends & Mode hint
  $('#thermal-legend').classList.toggle('show', liveState.show_thermal_cloud || liveState.show_streamlines);
  $('#fea-legend').classList.toggle('show', liveState.show_fea_overlay);
  $('#fea-legend-max').textContent = fea.braced ? `${fea.max_vm_mpa} MPa (SAFE)` : `${fea.max_vm_mpa} MPa (OVERLOAD)`;

  const hints = {
    orbit: '轨道视角：左键旋转 · 滚轮缩放 · 点击部件仅绿边高亮',
    drag_whole: '整机 6-DoF：按住主机平移 / Shift+拖旋转 · 空白处拖旋转视角',
    drag_part: '零件自由拆装：直接按住蜂窝侧板、顶盖、GPU、冷排或风扇沿导轨拔插',
    explode_cutaway: '爆炸与剖面：拖动爆炸滑块或 X/Y/Z 截面剖切透视液冷内腔',
  };
  $('#hint-pill').textContent = asmSceneState.active
    ? `分步装配模式：正在展示第 ${asmSceneState.step} / 19 步（点击「全部装回」恢复整机）`
    : (hints[liveState.interaction_mode] || hints.orbit);
}

// ---------------------------------------------------------------------------
// 8. Pointer Raycasting & 4-Mode Free 3D Interaction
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
  if (!hit) return; // Dragging empty background ALWAYS orbits cleanly!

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
  } else if (liveState.interaction_mode === 'drag_part' && RAIL_META[hit.key] && !asmSceneState.active) {
    controls.enabled = false;
    selectPartBySceneKey(hit.key);
    const rv = new T.Vector3(...RAIL_META[hit.key].vec);
    const plane = new T.Plane().setFromNormalAndCoplanarPoint(camera.getWorldDirection(new T.Vector3()).negate(), hit.point);
    const jid = SCENE_TO_JOINT[hit.key];
    dragSession = {
      kind: 'part',
      sceneKey: hit.key,
      jointId: jid,
      railDir: rv.clone().normalize(),
      railLenMm: rv.length(),
      maxM: RAIL_META[hit.key].maxM,
      plane,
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
    if (raycaster.ray.intersectPlane(dragSession.plane, cur)) {
      const deltaMm = cur.sub(dragSession.startHit).dot(dragSession.railDir);
      const nextM = Math.max(0, Math.min(dragSession.maxM, dragSession.startValM + (deltaMm / dragSession.railLenMm) * dragSession.maxM));
      liveState.active_pose_joints[dragSession.jointId] = +nextM.toFixed(4);
      // Automatic BVH zero-clash prerequisite interlocks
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
// 9. ControlSignal Application, Natural Language Execution & Module Switching
// ---------------------------------------------------------------------------
function setModule(mod) {
  if (!['model', 'avatar', 'sim', 'mfg'].includes(mod)) return;
  liveState.active_module = mod;
  if (mod === 'mfg') {
    setTimeout(() => {
      if (mfgViewer?.activeSubtab === 'print') mfgViewer.drawSlicerCanvas();
      if (mfgViewer?.activeSubtab === 'cnc') mfgViewer.drawCncCanvas();
    }, 30);
  }
  // Auto-expand mobile drawer when user taps a module pill
  const panel = $('#inspector-panel');
  if (panel && panel.classList.contains('mob-collapsed')) {
    panel.classList.remove('mob-collapsed');
    document.body.classList.remove('drawer-collapsed');
    $('#mob-drawer-toggle').textContent = '收起';
    updateCameraOffset();
  }
  syncUI();
}

function setCleanCapture(flag) {
  liveState.clean_capture = !!flag;
  document.body.classList.toggle('clean-capture', liveState.clean_capture);
  if (liveState.clean_capture) {
    setCameraPreset('clean_hero', true);
  }
  updateCameraOffset();
}

function applyControlSignal(cmd, source = 'agent_chat', instant = false) {
  const pl = cmd.payload || {};
  if (pl.assembly_action) {
    if (pl.assembly_action.stop) {
      mfgViewer?.stopAssemblyShowAll();
    } else if (pl.assembly_action.step) {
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
  if (pl.active_module) liveState.active_module = pl.active_module;
  if (pl.selected_part_id) selectPartById(pl.selected_part_id);
  if (pl.camera_preset) setCameraPreset(pl.camera_preset, instant);

  // Boolean actuator flags apply immediately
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
      dur: (pl.duration_sec || 0.72) * 1000,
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
  syncUI();
}

function executeNaturalLanguage(text, instant = false) {
  const cmd = compileNaturalLanguage(text, liveState);
  applyControlSignal(cmd, 'agent_chat', instant);
  const log = $('#nl-log');
  if (log) {
    const div = document.createElement('div');
    div.className = 'nl-entry';
    div.innerHTML = `<div class="q">▸ ${text} <span style="color:#6b7a74;font-weight:400">[${cmd.command_id}]</span></div><div class="a">${cmd.summary}</div>`;
    log.prepend(div);
  }
  return {
    command: cmd,
    liveState: structuredClone(liveState),
    telemetry: simEngine.evaluateThermal(liveState.actuators),
    structural: simEngine.evaluateStructural(liveState.actuators),
  };
}

function resetAll(instant = false) {
  Object.keys(liveState.active_pose_joints).forEach((k) => { liveState.active_pose_joints[k] = 0; });
  liveState.whole_body_transform = { position_mm: [0, 0, 0], quaternion: [0, 0, 0, 1] };
  liveState.exploded_ratio = 0;
  liveState.cutaway_enabled = false;
  liveState.show_avatar_skeleton = false;
  liveState.show_bvh_proxies = false;
  liveState.show_thermal_topology = false;
  liveState.show_thermal_cloud = false;
  liveState.show_streamlines = false;
  liveState.show_fea_overlay = false;
  liveState.selected_scene_key = null;
  liveState.selected_part_id = null;
  liveState.interaction_mode = 'orbit';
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
  // Top bar module switchers
  $$('.mod-pill').forEach((btn) => btn.addEventListener('click', () => setModule(btn.dataset.mod)));
  $('#btn-reset').addEventListener('click', () => resetAll(false));

  // Left rail collapse / restore
  $('#btn-rail-collapse')?.addEventListener('click', () => {
    $('#rail-left').classList.add('collapsed');
    $('#btn-rail-restore').classList.add('show');
  });
  $('#btn-rail-restore')?.addEventListener('click', () => {
    $('#rail-left').classList.remove('collapsed');
    $('#btn-rail-restore').classList.remove('show');
  });

  // Mobile drawer collapse / expand
  $('#mob-drawer-toggle')?.addEventListener('click', () => {
    const p = $('#inspector-panel');
    const col = p.classList.toggle('mob-collapsed');
    document.body.classList.toggle('drawer-collapsed', col);
    $('#mob-drawer-toggle').textContent = col ? '展开' : '收起';
    updateCameraOffset();
  });

  // Module A modes
  $$('.mode-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      liveState.interaction_mode = btn.dataset.mode;
      if (btn.dataset.mode === 'explode_cutaway' && liveState.exploded_ratio < 0.05 && !liveState.cutaway_enabled) {
        liveState.exploded_ratio = 0.55;
        setCameraPreset('exploded');
      }
      liveState.revision++;
      applyTransformsFromState();
      syncUI();
    });
  });

  // Overlay toggles (synced across rail, Module B, Module C)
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
  bindOv('#ov-topo', 'show_thermal_topology');
  bindOv('#ov-thermal', 'show_thermal_cloud');
  bindOv('#ov-stream', 'show_streamlines');
  bindOv('#ov-fea', 'show_fea_overlay');
  bindOv('#ov-skel', 'show_avatar_skeleton');
  bindOv('#ov-bvh', 'show_bvh_proxies');
  bindOv('#c-ov-topo', 'show_thermal_topology');
  bindOv('#c-ov-thermal', 'show_thermal_cloud');
  bindOv('#c-ov-stream', 'show_streamlines');
  bindOv('#c-ov-fea', 'show_fea_overlay');
  bindOv('#btn-skel-toggle', 'show_avatar_skeleton');
  bindOv('#btn-bvh-toggle', 'show_bvh_proxies');
  bindOv('#btn-topo-b', 'show_thermal_topology');

  // Module A explode & cutaway
  $('#sl-explode').addEventListener('input', (e) => {
    liveState.exploded_ratio = +e.target.value / 100;
    liveState.revision++;
    applyTransformsFromState();
    syncUI();
  });
  $('#btn-cutaway').addEventListener('click', () => {
    liveState.cutaway_enabled = !liveState.cutaway_enabled;
    liveState.revision++;
    applyTransformsFromState();
    syncUI();
  });
  $('#sel-cut-axis').addEventListener('change', (e) => {
    liveState.cutaway_plane.axis = e.target.value;
    applyTransformsFromState();
    syncUI();
  });
  $('#sl-cut').addEventListener('input', (e) => {
    liveState.cutaway_plane.position_mm = +e.target.value;
    liveState.cutaway_enabled = true;
    applyTransformsFromState();
    syncUI();
  });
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

  // Module B NL Console
  $$('.nl-chip').forEach((btn) => btn.addEventListener('click', () => executeNaturalLanguage(btn.dataset.nl)));
  $('#nl-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const v = $('#nl-input').value.trim();
    if (!v) return;
    executeNaturalLanguage(v);
    $('#nl-input').value = '';
  });

  // Module C Physics Controls
  $('#sl-load').addEventListener('input', (e) => {
    liveState.actuators.compute_load_w = +e.target.value;
    liveState.revision++;
    syncUI();
  });
  $('#sl-fan').addEventListener('input', (e) => {
    const rpm = +e.target.value;
    if (liveState.actuators.n_minus_1) {
      liveState.actuators.fan_left_rpm = 0;
      liveState.actuators.fan_right_rpm = rpm;
    } else {
      liveState.actuators.fan_left_rpm = rpm;
      liveState.actuators.fan_right_rpm = rpm;
    }
    liveState.revision++;
    syncUI();
  });
  $('#chk-n1').addEventListener('change', (e) => {
    const on = e.target.checked;
    liveState.actuators.n_minus_1 = on;
    if (on) {
      liveState.actuators.fan_left_rpm = 0;
      liveState.actuators.fan_right_rpm = 3000;
      liveState.actuators.pump_flow_lpm = 5.15;
    } else {
      liveState.actuators.fan_left_rpm = 2200;
      liveState.actuators.fan_right_rpm = 2200;
      liveState.actuators.pump_flow_lpm = 3.86;
    }
    liveState.revision++;
    syncUI();
  });
  $('#sl-pump').addEventListener('input', (e) => {
    liveState.actuators.pump_flow_lpm = +e.target.value;
    liveState.revision++;
    syncUI();
  });
  $('#sel-fea-mass').addEventListener('change', (e) => {
    liveState.actuators.fea_mass_kg = +e.target.value;
    liveState.revision++;
    syncUI();
  });
  $('#sel-fea-shock').addEventListener('change', (e) => {
    liveState.actuators.fea_shock_g = +e.target.value;
    liveState.revision++;
    syncUI();
  });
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
  $('#btn-trans-reset').addEventListener('click', () => {
    transientState.playing = false;
    transientState.timeS = 0;
    syncUI();
  });
  $('#sl-trans-t').addEventListener('input', (e) => {
    transientState.playing = false;
    transientState.timeS = +e.target.value;
    syncUI();
  });

  // G19 Audit Modal
  let activeAuditTab = 'g19';
  const openModal = (tab = 'g19') => {
    activeAuditTab = tab;
    $('#audit-modal').classList.add('open');
    $$('.audit-tab-btn').forEach((b) => b.classList.toggle('active', b.dataset.auditTab === activeAuditTab));
    simEngine.renderAuditTab($('#audit-modal-body'), activeAuditTab);
  };
  $('#btn-open-audit')?.addEventListener('click', () => openModal('g19'));
  $('#btn-sim-audit')?.addEventListener('click', () => openModal('g19'));
  $('#btn-close-audit')?.addEventListener('click', () => $('#audit-modal').classList.remove('open'));
  $('#audit-modal')?.addEventListener('click', (e) => { if (e.target === $('#audit-modal')) $('#audit-modal').classList.remove('open'); });
  $$('.audit-tab-btn').forEach((btn) => btn.addEventListener('click', () => openModal(btn.dataset.auditTab)));

  // Populate Module A hardware rail chips
  const keys = ['left', 'right', 'front', 'lid', 'fanL', 'fanR', 'shroud', 'board', 'chip', 'gpu_bracket', 'rad', 'tank', 'pipes', 'panel'];
  const listEl = $('#part-list');
  if (listEl) {
    listEl.innerHTML = '';
    for (const k of keys) {
      const b = document.createElement('button');
      b.className = 'part-chip';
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
// 11. Expose Mandatory Global API window.CANTUS_ENG
// ---------------------------------------------------------------------------
window.CANTUS_ENG = {
  execNaturalLanguage: (text, opts = {}) => executeNaturalLanguage(text, !!opts.instant),
  applyControlSignal: (cmd) => {
    applyControlSignal(cmd, cmd?.source || 'api', !!cmd?.instant);
    return {
      liveState: structuredClone(liveState),
      telemetry: simEngine.evaluateThermal(liveState.actuators),
      structural: simEngine.evaluateStructural(liveState.actuators),
    };
  },
  getLiveState: () => ({
    ...structuredClone(liveState),
    telemetry: simEngine.evaluateThermal(liveState.actuators),
    structural: simEngine.evaluateStructural(liveState.actuators),
  }),
  setModule: (mod) => { setModule(mod); return liveState.active_module; },
  setMode: (mode) => { liveState.interaction_mode = mode; liveState.revision++; syncUI(); return liveState.interaction_mode; },
  setActuators: (cfg = {}) => {
    Object.assign(liveState.actuators, cfg);
    if (cfg.n_minus_1 === true) liveState.actuators.fan_left_rpm = 0;
    liveState.revision++;
    liveState.updated_by = 'api';
    applyTransformsFromState();
    syncUI();
    return {
      thermal: simEngine.evaluateThermal(liveState.actuators),
      structural: simEngine.evaluateStructural(liveState.actuators),
    };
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
    setModule('mfg');
    mfgViewer?.setSubtab('assembly');
    mfgViewer?.setAssemblyStep(stepNum, opts);
    return mfgViewer?.asmStep;
  },
  setPrintSlice: (partId, layerNum, opts = {}) => {
    setModule('mfg');
    mfgViewer?.setPrintSlice(partId, layerNum, opts);
    return { part: mfgViewer?.currentPrintPart()?.id, layer: mfgViewer?.printLayer };
  },
  setCncPreview: (partId, progressPct, opts = {}) => {
    setModule('mfg');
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
  const mobile = w <= 960;
  const panel = $('#inspector-panel');
  const drawerOpen = mobile && !liveState.clean_capture && panel && !panel.classList.contains('mob-collapsed');
  if (drawerOpen) {
    // Center 3D model cleanly in upper ~56% unobstructed mobile stage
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
  const mobile = w <= 960;
  const adapt = Math.max(1, (mobile ? 1.15 : 1.48) / camera.aspect);
  camera.fov = (2 * Math.atan(Math.tan(9.6 * radian) * adapt)) / radian;
  updateCameraOffset();
  if (liveState.active_module === 'mfg') {
    if (mfgViewer?.activeSubtab === 'print') mfgViewer.drawSlicerCanvas();
    if (mfgViewer?.activeSubtab === 'cnc') mfgViewer.drawCncCanvas();
  }
}
window.addEventListener('resize', resize);

let lastTime = performance.now();
function animate(now) {
  const dt = Math.min(0.05, (now - lastTime) / 1000);
  lastTime = now;

  // Spin impellers proportional to RPM
  rotors[0].rotation.y -= (liveState.actuators.fan_left_rpm / 60) * 0.35 * Math.PI * 2 * dt;
  rotors[1].rotation.y -= (liveState.actuators.fan_right_rpm / 60) * 0.35 * Math.PI * 2 * dt;

  // Animate RK4 streamline beads
  if (physOverlays && physOverlays.streamlines.visible) {
    const fanSpd = Math.max(0.22, (liveState.actuators.fan_left_rpm + liveState.actuators.fan_right_rpm) / 4400);
    const pumpSpd = Math.max(0.3, liveState.actuators.pump_flow_lpm / 3.86);
    for (const m of physOverlays.streamMarkers) {
      const u = (m.phase + now * 0.0005 * m.speed * (m.isCoolant ? pumpSpd : fanSpd)) % 1.0;
      m.bead.position.copy(m.curve.getPointAt(u));
    }
  }

  // Transient thermal ramp playback (0 -> 180 s over ~9 seconds real time)
  if (transientState.playing) {
    transientState.timeS += dt * 20;
    if (transientState.timeS >= 180) {
      transientState.timeS = 180;
      transientState.playing = false;
    }
    syncUI();
  }

  // Assembly / Slicer / CNC animation ticks
  if (mfgViewer) mfgViewer.tick(dt);
  if (asmSceneState.active && asmSceneState.animKey && (now - asmSceneState.animStart) <= asmSceneState.animDur + 40) {
    applyTransformsFromState(now);
  }

  // Minimum-jerk ControlSignal transitions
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

  // Camera transitions
  if (camAnim) {
    const u = Math.min(1, (now - camAnim.t0) / camAnim.dur);
    const s = minJerk(u);
    camera.position.lerpVectors(camAnim.p0, camAnim.p1, s);
    controls.target.lerpVectors(camAnim.tgt0, camAnim.tgt1, s);
    if (u >= 1) camAnim = null;
  }

  if (controls.target.y < 10) controls.target.y = 10;
  controls.update();
  renderer.render(scene, camera);
  requestAnimationFrame(animate);
}

// ---------------------------------------------------------------------------
// 13. Bootstrap
// ---------------------------------------------------------------------------
async function init() {
  const params = new URLSearchParams(window.location.search);
  const cleanParam = params.get('clean') === '1';
  const modParam = params.get('mod');
  if (cleanParam) liveState.clean_capture = true;
  if (modParam && ['model', 'avatar', 'sim', 'mfg'].includes(modParam)) liveState.active_module = modParam;
  document.body.classList.toggle('clean-capture', liveState.clean_capture);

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
  if (skelMeta) skelMeta.textContent = `${avatarOverlay.nodeCount} 关节 · ${avatarOverlay.rigActuators.length} 执行器`;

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
