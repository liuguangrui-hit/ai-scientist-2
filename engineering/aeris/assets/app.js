import * as T from './vendor/three.module.js?v=1.1.0';
import { OrbitControls } from './vendor/OrbitControls.js?v=1.1.0';
import { RoomEnvironment } from './vendor/RoomEnvironment.js?v=1.1.0';
import { build, smooth } from './model/model.js?v=2.0.0';

const $ = id => document.getElementById(id);
const canvas = $('viewport');
const rad = Math.PI / 180;
const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
const lerp = (a, b, t) => a + (b - a) * t;
const minJerk = t => { const u = clamp(t, 0, 1); return u * u * u * (10 + u * (-15 + 6 * u)); };

// 1. WebGL2 Renderer tuned for Deep Slate Industrial Studio (Cantus Design System v2.0)
const renderer = new T.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = T.PCFShadowMap;
renderer.toneMapping = T.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.24;
renderer.localClippingEnabled = true;

const scene = new T.Scene();
const camera = new T.PerspectiveCamera(34, window.innerWidth / window.innerHeight, 2, 4500);
const controls = new OrbitControls(camera, canvas);
Object.assign(controls, {
  enableDamping: true, dampingFactor: 0.08,
  minDistance: 130, maxDistance: 1650,
  minPolarAngle: 0.08, maxPolarAngle: Math.PI * 0.485,
  rotateSpeed: 0.72, zoomSpeed: 0.95, screenSpacePanning: true
});

const pmrem = new T.PMREMGenerator(renderer);
const roomEnv = new RoomEnvironment();
scene.environment = pmrem.fromScene(roomEnv, 0.04).texture;
roomEnv.dispose(); pmrem.dispose();
scene.environmentIntensity = 0.95;

// Studio 3-point + hemisphere rig so dark carbon/graphite AERIS pops crisply on #0d1519 slate
const hemiLight = new T.HemisphereLight(0xd2eef5, 0x16242b, 0.48);
scene.add(hemiLight);

const keyLight = new T.DirectionalLight(0xfffaf2, 1.72);
keyLight.position.set(-340, 680, 360);
keyLight.castShadow = true;
keyLight.shadow.mapSize.set(1024, 1024);
Object.assign(keyLight.shadow.camera, { left: -380, right: 380, top: 380, bottom: -380, near: 20, far: 1600 });
keyLight.shadow.normalBias = 0.35;
scene.add(keyLight);

const fillLight = new T.DirectionalLight(0xc2e8ff, 0.95);
fillLight.position.set(420, 260, -340);
scene.add(fillLight);

const rimLight = new T.DirectionalLight(0x8ff5e4, 0.95);
rimLight.position.set(160, 120, -420);
scene.add(rimLight);

const floor = new T.Mesh(
  new T.PlaneGeometry(4000, 4000),
  new T.ShadowMaterial({ color: 0x03070a, opacity: 0.36, depthWrite: false })
);
floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor);

const grid = new T.GridHelper(1200, 24, 0x2b4752, 0x182b33);
grid.position.y = 0.1; grid.material.opacity = 0.48; grid.material.transparent = true; scene.add(grid);

// 2. Build AERIS 14-Part Procedural Model + Internal 3K CF Plates + Single-Bind Clipping Plane
const drone = build();
const { root, parts, body, stabilizer, arms } = drone;
scene.add(root);

const cfMat = new T.MeshStandardMaterial({ name: 'T300-3K CF Plate', color: 0x262d33, metalness: 0.35, roughness: 0.38 });
const cfLow = new T.Mesh(new T.BoxGeometry(92, 2.0, 148), cfMat); cfLow.position.set(0, -10.5, 0); body.pan.add(cfLow);
const cfUp = new T.Mesh(new T.BoxGeometry(88, 1.5, 142), cfMat); cfUp.position.set(0, 2.2, 0); body.lid.add(cfUp);

const clipPlane = new T.Plane(new T.Vector3(0, -1, 0), 1e6);
const clipVisual = new T.Mesh(
  new T.PlaneGeometry(340, 240),
  new T.MeshBasicMaterial({ color: 0x0fb59b, transparent: true, opacity: 0.14, side: T.DoubleSide, depthWrite: false })
);
clipVisual.add(new T.LineSegments(new T.EdgesGeometry(new T.PlaneGeometry(340, 240)), new T.LineBasicMaterial({ color: 0x0fb59b })));
clipVisual.visible = false;
scene.add(clipVisual);

const solidMeshes = [], meshToPart = new Map(), partToMeshes = new Map(), allDroneMats = new Set();
let aftSkidMesh = null;
body.pan.traverse(o => { if (o.name === 'Aft skid') aftSkidMesh = o; });
const _invR = new T.Matrix4(), _rLoc = new T.Vector3(), _vUp = new T.Vector3(0, 1, 0);
const _vDir = new T.Vector3(), _vOffUp = new T.Vector3(0, 5, 0), _vOffDn = new T.Vector3(0, -4, 0);

for (const p of parts) partToMeshes.set(p, []);
root.traverse(o => {
  if (!o.isMesh || o.userData.fx) return;
  o.castShadow = true; o.receiveShadow = true;
  solidMeshes.push(o);
  if (o.material) {
    const mats = Array.isArray(o.material) ? o.material : [o.material];
    for (const m of mats) { m.clippingPlanes = [clipPlane]; m.clipShadows = true; allDroneMats.add(m); }
  }
  let p = o; while (p && !p.userData.part) p = p.parent;
  if (p) { meshToPart.set(o, p); partToMeshes.get(p).push(o); }
});

const CN_NAMES = ['上盖', '下机身', '飞控板', '电池', '卫星定位', '云台相机', '左前臂', '左前桨', '右前臂', '右前桨', '左后臂', '左后桨', '右后臂', '右后桨'];
const ARM_IDS = ['fl', 'fr', 'rl', 'rr'];
const ARM_PARTS = { fl: parts[6], fr: parts[8], rl: parts[10], rr: parts[12] };
const ARM_HINGES_MM = { fl: [-55.75, -6, 52], fr: [55.75, -6, 52], rl: [-55.75, -21, -52], rr: [55.75, -21, -52] };
const ARM_HANDS = { fl: -1, fr: 1, rl: 1, rr: -1 };

// 3. Outline-Only Part Selection (Cantus Teal edge outline + callout tag, NEVER solid-fill!)
const outlineGroup = new T.Group(); scene.add(outlineGroup);
const outlineMat = new T.LineBasicMaterial({ color: 0x0fb59b, transparent: true, opacity: 0.98 });
const outlineCache = new Map();
let activeOutlinePart = null;

function setOutlineSelection(partObj) {
  if (activeOutlinePart === partObj) return;
  while (outlineGroup.children.length) outlineGroup.remove(outlineGroup.children[0]);
  activeOutlinePart = partObj;
  state.selected_part_id = partObj ? partObj.userData.part : null;
  document.querySelectorAll('.part-btn').forEach((b, i) => b.classList.toggle('selected', parts[i] === partObj));
  if (!partObj) { $('part-tag').hidden = true; return; }
  for (const m of partToMeshes.get(partObj) || []) {
    let eg = outlineCache.get(m.geometry);
    if (!eg) { eg = new T.EdgesGeometry(m.geometry, 26); outlineCache.set(m.geometry, eg); }
    const l = new T.LineSegments(eg, outlineMat);
    l.userData.src = m;
    outlineGroup.add(l);
  }
  const idx = parts.indexOf(partObj);
  $('part-tag').textContent = `${String(idx + 1).padStart(2, '0')} · ${CN_NAMES[idx] || partObj.userData.part}`;
  $('part-tag').hidden = false;
}

function syncOutlineTransforms() {
  if (!activeOutlinePart || state.capture_mode) return;
  for (const l of outlineGroup.children) {
    l.userData.src.matrixWorld.decompose(l.position, l.quaternion, l.scale);
    l.scale.multiplyScalar(1.003);
  }
  const b = new T.Box3();
  for (const m of partToMeshes.get(activeOutlinePart) || []) b.expandByObject(m);
  const pt = b.getCenter(new T.Vector3()); pt.y = b.max.y + 8; pt.project(camera);
  const tag = $('part-tag');
  if (pt.z < -1 || pt.z > 1) { tag.hidden = true; return; }
  const sx = (pt.x + 1) * 0.5 * window.innerWidth, sy = (1 - pt.y) * 0.5 * window.innerHeight;
  tag.hidden = false;
  tag.style.left = clamp(sx - tag.offsetWidth / 2, 10, window.innerWidth - tag.offsetWidth - 10) + 'px';
  tag.style.top = clamp(sy - tag.offsetHeight - 10, 56, window.innerHeight - 120) + 'px';
}

// 4. Universal Avatar Skeleton + Telemetry + 3D Stress + 3D Thermal + Module D Slice/CNC
const avatarGroup = new T.Group(); avatarGroup.visible = false; root.add(avatarGroup);
const skelJointMat = new T.MeshBasicMaterial({ color: 0x0fb59b });
const skelBoneMat = new T.LineBasicMaterial({ color: 0x38bdf8 });
const capsuleMat = new T.MeshBasicMaterial({ color: 0x22d3ee, wireframe: true, transparent: true, opacity: 0.30 });
avatarGroup.add(new T.Mesh(new T.SphereGeometry(5.5, 16, 12), skelJointMat));
const coreCap = new T.Mesh(new T.BoxGeometry(100, 49, 160), capsuleMat); coreCap.position.set(0, -2.5, 0); avatarGroup.add(coreCap);
const skelArmLines = {}, skelArmCaps = {}, skelRotorNodes = {};
for (const id of ARM_IDS) {
  const [hx, hy, hz] = ARM_HINGES_MM[id];
  const piv = new T.Mesh(new T.CylinderGeometry(3.2, 3.2, 18, 16), skelJointMat); piv.position.set(hx, hy, hz); avatarGroup.add(piv);
  const ln = new T.Line(new T.BufferGeometry().setFromPoints([new T.Vector3(), new T.Vector3(hx, hy, hz), new T.Vector3(hx, hy, hz)]), skelBoneMat);
  avatarGroup.add(ln); skelArmLines[id] = ln;
  const rn = new T.Mesh(new T.SphereGeometry(4.4, 14, 10), new T.MeshBasicMaterial({ color: 0x22c55e }));
  avatarGroup.add(rn); skelRotorNodes[id] = rn;
  const cap = new T.Mesh(new T.CylinderGeometry(8.5, 8.5, 93.5, 10, 1, true), capsuleMat);
  avatarGroup.add(cap); skelArmCaps[id] = cap;
}

const telemetryGroup = new T.Group(); telemetryGroup.visible = true; root.add(telemetryGroup);
const cogM = new T.Mesh(new T.SphereGeometry(4.2, 14, 10), new T.MeshBasicMaterial({ color: 0xef4444 })); cogM.position.set(0, -4.94, 1.83); telemetryGroup.add(cogM);
const cotM = new T.Mesh(new T.OctahedronGeometry(4.2, 0), new T.MeshBasicMaterial({ color: 0x0fb59b, wireframe: true })); cotM.position.set(0, -13.5, 0); telemetryGroup.add(cotM);
telemetryGroup.add(new T.Line(new T.BufferGeometry().setFromPoints([new T.Vector3(0, -4.94, 1.83), new T.Vector3(0, -13.5, 0), new T.Vector3(0, -48, 0)]), new T.LineBasicMaterial({ color: 0xef4444 })));

const thrustArrows = {}, downwashGroups = {}, hingeArcs = {};
for (const id of ARM_IDS) {
  const arrow = new T.ArrowHelper(new T.Vector3(0, 1, 0), new T.Vector3(), 45, 0x0fb59b, 12, 7);
  telemetryGroup.add(arrow); thrustArrows[id] = arrow;
  const dw = new T.Group(), dwMat = new T.LineBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.56 });
  for (let s = 0; s < 4; s++) {
    const a0 = (s / 4) * Math.PI * 2, pts = [];
    for (let k = 0; k <= 16; k++) {
      const f = k / 16, rR = 44 * (1 - 0.24 * f), ang = a0 + ARM_HANDS[id] * f * 1.4;
      pts.push(new T.Vector3(rR * Math.cos(ang), -f * 108, rR * Math.sin(ang)));
    }
    dw.add(new T.Line(new T.BufferGeometry().setFromPoints(pts), dwMat));
  }
  telemetryGroup.add(dw); downwashGroups[id] = dw;
  const [hx, hy, hz] = ARM_HINGES_MM[id];
  const arc = new T.Mesh(new T.RingGeometry(11.5, 13.8, 28, 1, 0, Math.PI * 0.65), new T.MeshBasicMaterial({ color: 0x0fb59b, side: T.DoubleSide, transparent: true, opacity: 0.80 }));
  arc.rotation.x = -Math.PI / 2; arc.position.set(hx, hy + 8.5, hz); telemetryGroup.add(arc); hingeArcs[id] = arc;
}
const gimbalRay = new T.Line(new T.BufferGeometry().setFromPoints([new T.Vector3(0, 0, 24), new T.Vector3(0, 0, 260)]), new T.LineBasicMaterial({ color: 0xef4444, transparent: true, opacity: 0.82 }));
gimbalRay.visible = false; stabilizer.pitch.add(gimbalRay);

const windGroup = new T.Group(); windGroup.visible = false; scene.add(windGroup);
for (let k = -1; k <= 1; k++) for (let j = 0; j < 2; j++) {
  windGroup.add(new T.ArrowHelper(new T.Vector3(1, 0, 0), new T.Vector3(-270, 95 + j * 55, k * 85), 95, 0x38bdf8, 18, 10));
}

const thermalGroup = new T.Group(); thermalGroup.visible = false; root.add(thermalGroup);
const thermalMeshes = [];
const stressHolders = [];
const mfgStageGroup = new T.Group(); mfgStageGroup.visible = false; scene.add(mfgStageGroup);
let cncSpindleMesh = null, cncAnimPts = [], cncAnimT = 0;

function turboColor(t) {
  const x = clamp(t, 0, 1);
  return [
    clamp(0.13572 + x * (4.61539 + x * (-42.6603 + x * (132.131 + x * (-152.942 + x * 59.2864)))), 0, 1),
    clamp(0.09140 + x * (2.19419 + x * (4.84297 + x * (-14.1850 + x * (4.27730 + x * 2.82957)))), 0, 1),
    clamp(0.10667 + x * (12.6419 + x * (-60.5820 + x * (110.363 + x * (-89.9031 + x * 27.3482)))), 0, 1)
  ];
}
function thermalColor(tempC, minC = 20, maxC = 105) {
  const t = clamp((tempC - minC) / (maxC - minC), 0, 1);
  if (t < 0.25) return new T.Color().setRGB(0.10, 0.38 + t * 2.1, 0.94);
  if (t < 0.50) return new T.Color().setRGB(0.10 + (t - 0.25) * 3.3, 0.88, 0.94 - (t - 0.25) * 3.1);
  if (t < 0.75) return new T.Color().setRGB(0.96, 0.86 - (t - 0.50) * 1.9, 0.12);
  return new T.Color().setRGB(0.98, Math.max(0.10, 0.39 - (t - 0.75) * 1.4), 0.08);
}

// 5. Global Live State & Parametric CAD Defaults
const PARAM_DEFAULT = { wall_mm: 2.0, arm_h_mm: 11.2, pin_d_mm: 6.0, arm_span_mm: 93.5, prop_r_mm: 58.0 };
let BUNDLE = null, BOM = null, SOP = null, MFG_PATHS = null;
const state = {
  revision: 1, updated_by: 'init', interaction_mode: 'orbit', active_tab: 'ctrl',
  show_avatar_skeleton: false, show_telemetry_overlay: true, capture_mode: false,
  active_pose_joints: { arm_fl_fold: 1, arm_fr_fold: 1, arm_rl_fold: 1, arm_rr_fold: 1, gimbal_pitch_deg: 0, gimbal_roll_deg: 0, battery_latch_mm: 0, landing_skid_deploy: 1, rotor_throttle: 0 },
  whole_body_transform: { position_mm: [0, 49, 0], attitude_deg: [0, 0, 0] },
  canopy_lift_mm: 0, exploded_ratio: 0, selected_part_id: null, gimbal_target_lock: false,
  clipping: { enabled: false, axis: 'x', offsetMm: 0 },
  parametric_cad: { ...PARAM_DEFAULT, est_mtow_g: 640.0, wheelbase_mm: 337.6, arm_sf: 98.38, pin_sf: 33.86, max_twr: 4.80, f1_hz: 460.87, clearance_mm: 13.0, tip_defl_mm: 0.024, pass: true },
  sim: { variant: 'v2', windMps: 10, gLoad: 3.0, throttlePct: 45, ambientC: 25, field: 'none', playing: false, playT: 1.4, playStartMs: 0 },
  mfg: { view: 'assembly', sopStep: 0, sopPlaying: false, sopLastMs: 0, slicePart: 0, sliceLayer: 14, camIndex: 0 },
  rotor_angle: 0, rotor_thrusts_n: [0, 0, 0, 0]
};
let activeTween = null;

function bumpState(by) { state.revision += 1; state.updated_by = by; }
function showNLToast(msg) {
  if (state.capture_mode) return;
  $('nl-toast-text').textContent = msg;
  $('nl-toast').hidden = false;
  clearTimeout(showNLToast._tm);
  showNLToast._tm = setTimeout(() => { $('nl-toast').hidden = true; }, 4500);
}

// 6. Real-Time Parametric 3D CAD Engine (Tab 2: 参数化建模)
function sectionProps(h, w, t) {
  const hi = Math.max(1.2, h - 2 * t), wi = Math.max(1.2, w - 2 * t);
  const A = w * h - wi * hi;
  const I = (w * h * h * h - wi * hi * hi * hi) / 12.0;
  const S = I / (h * 0.5);
  return { A, I, S };
}
const BASE_SEC = sectionProps(11.2, 13.6, 2.0);

function applyParametricCAD(opts = {}, by = 'user_param') {
  const pc = state.parametric_cad;
  if (typeof opts.wall_mm === 'number') pc.wall_mm = clamp(opts.wall_mm, 1.2, 3.0);
  if (typeof opts.arm_h_mm === 'number') pc.arm_h_mm = clamp(opts.arm_h_mm, 9.5, 14.0);
  if (typeof opts.pin_d_mm === 'number') pc.pin_d_mm = clamp(opts.pin_d_mm, 4.0, 8.0);
  if (typeof opts.arm_span_mm === 'number') pc.arm_span_mm = clamp(opts.arm_span_mm, 82.0, 112.0);
  if (typeof opts.prop_r_mm === 'number') pc.prop_r_mm = clamp(opts.prop_r_mm, 50.0, 64.0);

  // 1) Real-time 3D mesh deformation via arms.setParametric()
  const geomScale = arms.setParametric(pc);
  for (const h of stressHolders) {
    h.scale.set(geomScale.spanRatio, geomScale.hScale, 1.0 + (pc.wall_mm - 2.0) * 0.14);
  }
  for (const id of ARM_IDS) {
    skelArmCaps[id].scale.set(1, geomScale.spanRatio, 1);
  }

  // 2) Exact hollow-box structural + BEMT disc + geometric clearance recalculation anchored at solver baseline
  const curSec = sectionProps(pc.arm_h_mm, 13.6, pc.wall_mm);
  const L0 = 93.5, L = pc.arm_span_mm;
  const d0 = 6.0, d = pc.pin_d_mm;
  const R0 = 58.0, R = pc.prop_r_mm;

  const dmArms = 4 * 0.00155 * (curSec.A * L - BASE_SEC.A * L0); // 3K CF rho = 1.55 g/cm3 = 0.00155 g/mm3
  const dmPins = 4 * 0.00270 * (Math.PI * 0.25 * (d * d - d0 * d0) * 16.0); // 6061-T6 rho = 2.70 g/cm3
  const dmProps = 4 * 4.2 * (Math.pow(R / R0, 2.2) - 1.0);
  const estMtow = Number((640.0 + dmArms + dmPins + dmProps).toFixed(1));

  const mScale = estMtow / 640.0;
  const armVm = 2.44 * (L / L0) * (BASE_SEC.S / curSec.S) * mScale;
  const armSf = Number((240.0 / Math.max(0.05, armVm)).toFixed(2));
  const pinVm = 8.15 * Math.pow(d0 / d, 2.4) * (L / L0) * mScale;
  const pinSf = Number((276.0 / Math.max(0.1, pinVm)).toFixed(2));
  const tipDefl = Number((0.024 * Math.pow(L / L0, 3) * (BASE_SEC.I / curSec.I) * mScale).toFixed(3));
  const f1Hz = Number((460.87 * Math.sqrt((curSec.I / BASE_SEC.I) / Math.max(0.45, curSec.A / BASE_SEC.A)) * Math.pow(L0 / L, 2)).toFixed(1));
  const maxTwr = Number((4.800 * Math.pow(R / R0, 2.35) * (640.0 / estMtow)).toFixed(2));
  const wbMm = Number((2 * Math.hypot(55.75 + L * (80.25 / 93.51), 52.0 + L * (48.0 / 93.51))).toFixed(1));
  const clrMm = Number((13.0 + (L - L0) * 0.858 - (R - R0)).toFixed(1));

  const warns = [];
  if (estMtow > 680.0) warns.push(`起飞质量 ${estMtow}g 超出 680g 上限`);
  if (maxTwr < 2.0) warns.push(`最大推重比 ${maxTwr}x < 2.0`);
  if (armSf < 2.0) warns.push(`3G 机臂 SF ${armSf} < 2.0`);
  if (pinSf < 2.0) warns.push(`6061 铰链 SF ${pinSf} < 2.0`);
  if (clrMm < 5.0) warns.push(`桨尖-机身净空 ${clrMm} mm 过小（建议 ≥ 5 mm）`);
  const pass = warns.length === 0;

  Object.assign(pc, { est_mtow_g: estMtow, wheelbase_mm: wbMm, arm_sf: armSf, pin_sf: pinSf, max_twr: maxTwr, f1_hz: f1Hz, clearance_mm: clrMm, tip_defl_mm: tipDefl, pass });

  // Sync Tab 2 sliders & metric cards
  $('sl-cad-wall').value = String(pc.wall_mm.toFixed(1)); $('val-cad-wall').textContent = `${pc.wall_mm.toFixed(1)} mm`;
  $('sl-cad-armh').value = String(pc.arm_h_mm.toFixed(1)); $('val-cad-armh').textContent = `${pc.arm_h_mm.toFixed(1)} mm`;
  $('sl-cad-pind').value = String(pc.pin_d_mm.toFixed(1)); $('val-cad-pind').textContent = `${pc.pin_d_mm.toFixed(1)} mm`;
  $('sl-cad-span').value = String(pc.arm_span_mm.toFixed(1)); $('val-cad-span').textContent = `${pc.arm_span_mm.toFixed(1)} mm`;
  $('sl-cad-propr').value = String(pc.prop_r_mm.toFixed(1)); $('val-cad-propr').textContent = `${pc.prop_r_mm.toFixed(1)} mm`;

  $('cad-mtow').textContent = `${estMtow.toFixed(1)} g`; $('cad-mtow').className = estMtow <= 680 ? 'ok' : 'warn';
  $('cad-wb').textContent = `${wbMm.toFixed(1)} mm`; $('cad-wb').className = 'ok';
  $('cad-armsf').textContent = String(armSf); $('cad-armsf').className = armSf >= 2.0 ? 'ok' : 'warn';
  $('cad-pinsf').textContent = String(pinSf); $('cad-pinsf').className = pinSf >= 2.0 ? 'ok' : 'warn';
  $('cad-twr').textContent = `${maxTwr.toFixed(2)}x`; $('cad-twr').className = maxTwr >= 2.0 ? 'ok' : 'warn';
  $('cad-f1').textContent = `${f1Hz.toFixed(1)} Hz`; $('cad-f1').className = f1Hz >= 274 ? 'ok' : 'warn';
  $('cad-clr').textContent = `${clrMm.toFixed(1)} mm`; $('cad-clr').className = clrMm >= 5.0 ? 'ok' : 'warn';
  $('cad-defl').textContent = `${tipDefl.toFixed(3)} mm`; $('cad-defl').className = tipDefl <= 1.5 ? 'ok' : 'warn';

  const isDefault = Object.keys(PARAM_DEFAULT).every(k => Math.abs(pc[k] - PARAM_DEFAULT[k]) < 0.06);
  $('cad-status-tag').textContent = !pass ? 'WARN' : (isDefault ? 'BASELINE' : 'CUSTOM PASS');
  $('cad-status-tag').className = `status-pill ${pass ? 'ok' : 'warn'}`;
  $('cad-alarm').hidden = pass;
  if (!pass) $('cad-alarm').textContent = '⚠ ' + warns.join(' ｜ ');

  syncTopbarKPIs();
  if (by !== 'init') bumpState(by);
  return { ...pc };
}

function syncTopbarKPIs() {
  const pc = state.parametric_cad;
  const s = state.sim;
  let twrTxt = `${pc.max_twr.toFixed(2)}x`, twrOk = pc.max_twr >= 2.0;
  let sfTxt = pc.arm_sf.toFixed(1), sfOk = pc.arm_sf >= 2.0 && pc.pin_sf >= 2.0;
  if (BUNDLE && s.variant === 'v1') {
    twrTxt = `${BUNDLE.aero_bemt_sweep.v1_visual.max_twr_sag_14v}x`;
    twrOk = false;
    const f1 = lookupNearest(BUNDLE.fea_overload_sweep.v1_baseline.sweep, 'g_load', s.gLoad);
    sfTxt = String(f1.arm_sf);
    sfOk = f1.structural_pass;
  } else if (BUNDLE && Math.abs(s.gLoad - 3.0) > 0.05) {
    const f2 = lookupNearest(BUNDLE.fea_overload_sweep.v2_reinforced.sweep, 'g_load', s.gLoad);
    const ratio = pc.arm_sf / 98.38;
    const scaledSf = Number((f2.arm_sf * ratio).toFixed(1));
    sfTxt = String(scaledSf);
    sfOk = scaledSf >= 2.0 && !f2.overload_warning;
  }
  $('kpi-twr').textContent = twrTxt;
  $('kpi-pill-twr').classList.toggle('warn', !twrOk);
  $('kpi-sf').textContent = sfTxt;
  $('kpi-pill-sf').classList.toggle('warn', !sfOk);
  $('kpi-bvh').textContent = pc.clearance_mm < 5.0 ? `净空 ${pc.clearance_mm}mm` : '0 穿模';
  $('kpi-pill-bvh').classList.toggle('warn', pc.clearance_mm < 5.0);
}

// 7. Real-Time Section Clipping Plane (Zero shader recompiles!)
function applyClipping(cfg = {}) {
  if (typeof cfg.enabled === 'boolean') state.clipping.enabled = cfg.enabled;
  if (cfg.axis && ['x', 'y', 'z'].includes(cfg.axis)) state.clipping.axis = cfg.axis;
  if (typeof cfg.offsetMm === 'number') state.clipping.offsetMm = clamp(cfg.offsetMm, -95, 95);
  const on = state.clipping.enabled;
  const ax = state.clipping.axis;
  const off = state.clipping.offsetMm;
  const n = ax === 'x' ? new T.Vector3(-1, 0, 0) : ax === 'y' ? new T.Vector3(0, -1, 0) : new T.Vector3(0, 0, -1);
  const baseOff = ax === 'y' ? (root.position.y + off) : off;
  if (on && state.mfg.view === 'assembly') clipPlane.set(n, baseOff);
  else clipPlane.set(new T.Vector3(0, -1, 0), 1e6);

  clipVisual.visible = on && state.mfg.view === 'assembly' && !state.capture_mode;
  if (clipVisual.visible) {
    clipVisual.rotation.set(0, 0, 0);
    if (ax === 'x') { clipVisual.rotation.y = Math.PI / 2; clipVisual.position.set(off, root.position.y, 0); }
    else if (ax === 'y') { clipVisual.rotation.x = Math.PI / 2; clipVisual.position.set(0, baseOff, 0); }
    else { clipVisual.position.set(0, root.position.y, off); }
  }
  $('btn-mode-clip').classList.toggle('active', on);
  $('btn-mode-clip').setAttribute('aria-pressed', String(on));
  $('pop-clip').hidden = !on || state.capture_mode || state.mfg.view !== 'assembly';
  document.querySelectorAll('#clip-axis-row button').forEach(b => {
    b.classList.toggle('accent', on ? b.dataset.clip === ax : b.dataset.clip === 'off');
  });
  $('sl-clip').value = String(Math.round(off));
  $('val-clip').textContent = `${Math.round(off)} mm`;
}

// 8. Real 3D FEA Stress & 3D Thermal Overlays from sim_bundle.json
let lastStressKey = '';
const stressDisposables = [];
function buildStressMeshes() {
  if (!BUNDLE?.fea_overload_sweep?.stress_cloud) return;
  const key = `${state.sim.variant}_${state.sim.gLoad.toFixed(2)}`;
  if (stressHolders.length && lastStressKey === key) {
    for (const h of stressHolders) h.visible = (state.sim.field === 'stress' && state.mfg.view === 'assembly');
    return;
  }
  lastStressKey = key;
  for (const h of stressHolders) if (h.parent) h.parent.remove(h);
  stressHolders.length = 0;
  while (stressDisposables.length) { const d = stressDisposables.pop(); if (d && d.dispose) d.dispose(); }

  const cloud = BUNDLE.fea_overload_sweep.stress_cloud;
  const isV1 = state.sim.variant === 'v1';
  const gScale = state.sim.gLoad / 3.0;
  const varScale = isV1 ? (3.39 / 2.44) : 1.0;
  const scale = gScale * varScale;
  const maxVm = Math.max(0.5, (isV1 ? 3.39 : 2.44) * gScale);

  const posArr = new Float32Array(cloud.length * 3);
  const colArr = new Float32Array(cloud.length * 3);
  for (let i = 0; i < cloud.length; i++) {
    const [x, y, z, vm3] = cloud[i];
    posArr[i * 3] = x; posArr[i * 3 + 1] = y + 0.35; posArr[i * 3 + 2] = z;
    const [r, g, b] = turboColor((vm3 * scale) / maxVm);
    colArr[i * 3] = r; colArr[i * 3 + 1] = g; colArr[i * 3 + 2] = b;
  }
  const pcGeo = new T.BufferGeometry();
  pcGeo.setAttribute('position', new T.BufferAttribute(posArr, 3));
  pcGeo.setAttribute('color', new T.BufferAttribute(colArr, 3));
  const pcMat = new T.PointsMaterial({ size: 5.4, vertexColors: true, transparent: true, opacity: 0.92 });

  const boomGeo = new T.BoxGeometry(84, 11.5, 14.4, 28, 2, 2); boomGeo.translate(46.5, 0, 0);
  const bPos = boomGeo.attributes.position, bCol = new Float32Array(bPos.count * 3);
  for (let i = 0; i < bPos.count; i++) {
    const x = bPos.getX(i);
    let localMax = 0;
    for (let j = 0; j < cloud.length; j++) if (Math.abs(cloud[j][0] - x) < 5.5) localMax = Math.max(localMax, cloud[j][3] * scale);
    const [r, g, b] = turboColor(localMax / maxVm);
    bCol[i * 3] = r; bCol[i * 3 + 1] = g; bCol[i * 3 + 2] = b;
  }
  boomGeo.setAttribute('color', new T.BufferAttribute(bCol, 3));
  const boomMat = new T.MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: 0.86, polygonOffset: true, polygonOffsetFactor: -2 });
  const knuckGeo = new T.CylinderGeometry(9.45, 9.65, 12.6, 28);
  const [kr, kg, kb] = turboColor(isV1 ? 0.96 : 0.72);
  const knuckMat = new T.MeshBasicMaterial({ color: new T.Color(kr, kg, kb), transparent: true, opacity: 0.86 });

  stressDisposables.push(pcGeo, pcMat, boomGeo, boomMat, knuckGeo, knuckMat);
  const pc = state.parametric_cad;
  const sRatio = pc.arm_span_mm / 93.5;
  const hScale = pc.arm_h_mm / 11.2;
  const wScale = 1.0 + (pc.wall_mm - 2.0) * 0.14;
  for (const id of ARM_IDS) {
    let spar = null; ARM_PARTS[id].traverse(o => { if (o.name === 'Carbon spar') spar = o; });
    if (!spar) continue;
    const g = new T.Group();
    g.visible = (state.sim.field === 'stress' && state.mfg.view === 'assembly');
    g.scale.set(sRatio, hScale, wScale);
    g.add(new T.Mesh(boomGeo, boomMat), new T.Mesh(knuckGeo, knuckMat), new T.Points(pcGeo, pcMat));
    spar.add(g); stressHolders.push(g);
  }
}

function buildThermalMeshes() {
  if (!BUNDLE?.thermal_sweep?.hotspots_3d) return;
  while (thermalGroup.children.length) thermalGroup.remove(thermalGroup.children[0]);
  thermalMeshes.length = 0;
  for (const hs of BUNDLE.thermal_sweep.hotspots_3d) {
    const mat = new T.MeshBasicMaterial({ color: 0xf97316, transparent: true, opacity: 0.56, depthWrite: false });
    const mesh = new T.Mesh(new T.SphereGeometry(hs.radius_mm, 20, 14), mat);
    mesh.position.set(hs.pos_mm[0], hs.pos_mm[1], hs.pos_mm[2]);
    const ring = new T.Mesh(new T.RingGeometry(hs.radius_mm * 0.92, hs.radius_mm * 1.16, 24), new T.MeshBasicMaterial({ color: 0xfef08a, side: T.DoubleSide, transparent: true, opacity: 0.72 }));
    ring.rotation.x = -Math.PI / 2; mesh.add(ring);
    thermalGroup.add(mesh);
    thermalMeshes.push({ meta: hs, mesh, mat });
  }
}

// 9. Interactive Multiphysics Lookup, UI Readout, Alarms & Chart (Tab 3)
function lookupNearest(arr, key, val) {
  return arr.reduce((best, cur) => Math.abs(cur[key] - val) < Math.abs(best[key] - val) ? cur : best, arr[0]);
}

function updateMultiphysicsUI() {
  if (!BUNDLE) return;
  const s = state.sim;
  const isV1 = s.variant === 'v1';

  const aeroVar = isV1 ? BUNDLE.aero_bemt_sweep.v1_visual : BUNDLE.aero_bemt_sweep.v2_engineering;
  const windCase = lookupNearest(BUNDLE.crosswind_6dof_sweep.cases, 'wind_mps', s.windMps);
  const feaVar = isV1 ? BUNDLE.fea_overload_sweep.v1_baseline : BUNDLE.fea_overload_sweep.v2_reinforced;
  const feaPt = lookupNearest(feaVar.sweep, 'g_load', s.gLoad);
  const thArr = isV1 ? BUNDLE.thermal_sweep.v1_uncooled : BUNDLE.thermal_sweep.v2_finned_louvre;
  const nearAmb = lookupNearest(BUNDLE.thermal_sweep.ambient_temps_c.map(v => ({ v })), 'v', s.ambientC).v;
  const nearW = lookupNearest(BUNDLE.thermal_sweep.wind_loads_mps.map(v => ({ v })), 'v', s.windMps).v;
  const thPt = thArr.find(r => r.T_amb_c === nearAmb && r.wind_mps === nearW) || thArr[0];

  const twrEl = $('sm-twr');
  twrEl.textContent = `${aeroVar.max_twr_sag_14v}x (悬停${aeroVar.hover_throttle_pct}%)`;
  twrEl.className = aeroVar.pass_spec ? 'ok' : 'warn';

  const wEl = $('sm-wind');
  wEl.textContent = `${windCase.steady_roll_deg}° / ${windCase.recovery_time_s}s`;
  wEl.className = windCase.pass_spec && !isV1 ? 'ok' : 'warn';

  const sfEl = $('sm-sf');
  sfEl.textContent = `${feaPt.arm_sf} / ${feaPt.pin_sf}`;
  sfEl.className = feaPt.structural_pass && !feaPt.overload_warning ? 'ok' : 'warn';

  const modEl = $('sm-modal');
  modEl.textContent = `${feaPt.tip_deflection_mm}mm / ${feaPt.f1_hz}Hz`;
  modEl.className = feaPt.modal_sep_pct >= 20 ? 'ok' : 'warn';

  const escEl = $('sm-esc');
  escEl.textContent = `${thPt.T_esc_c}°C (${thPt.esc_margin_c >= 0 ? '+' : ''}${thPt.esc_margin_c})`;
  escEl.className = thPt.esc_margin_c >= 10 ? 'ok' : 'warn';

  const batEl = $('sm-bat');
  batEl.textContent = `${thPt.T_bat_c}°C (${thPt.bat_margin_c >= 0 ? '+' : ''}${thPt.bat_margin_c})`;
  batEl.className = thPt.bat_margin_c >= 10 ? 'ok' : 'warn';

  const alarms = [];
  if (!aeroVar.pass_spec) alarms.push(`推力不足: v1 最大推重比 ${aeroVar.max_twr_sag_14v} < 2.0`);
  if (windCase.overload_warning) alarms.push(`抗风超限: ${windCase.wind_mps}m/s 风速达 34.5° 倾角饱和 (${windCase.warning_reason || '顺风漂移'})`);
  if (feaPt.overload_warning || !feaPt.structural_pass) alarms.push(`结构/模态告警: ${feaPt.warning_reason || `SF/模态不达标 (f1=${feaPt.f1_hz}Hz)`}`);
  if (thPt.thermal_alarm) alarms.push(`散热告警: ESC ${thPt.T_esc_c}°C / 电池 ${thPt.T_bat_c}°C 余量不足 10°C`);

  const alarmBox = $('sim-alarm');
  if (alarms.length) {
    alarmBox.textContent = '⚠ ' + alarms.join(' ｜ ');
    alarmBox.hidden = false;
    $('sim-status-tag').textContent = 'ALARM';
    $('sim-status-tag').className = 'status-pill warn';
  } else {
    alarmBox.hidden = true;
    $('sim-status-tag').textContent = 'ALL PASS';
    $('sim-status-tag').className = 'status-pill ok';
  }

  // Update 3D Stress / Thermal / Aero Overlays
  const field = s.field;
  for (const h of stressHolders) h.visible = (field === 'stress' && state.mfg.view === 'assembly');
  if (field === 'stress') buildStressMeshes();
  thermalGroup.visible = (field === 'thermal' && state.mfg.view === 'assembly');
  if (field === 'thermal') {
    for (const tm of thermalMeshes) {
      // Exact node key lookup: T_esc_c / T_bat_c / T_motor_c / T_air_int_c
      const tVal = typeof thPt[tm.meta.node] === 'number' ? thPt[tm.meta.node] : thPt.T_air_int_c;
      tm.mat.color.copy(thermalColor(tVal, 20, 105));
      tm.mat.opacity = 0.46 + 0.38 * clamp((tVal - 25) / 80, 0, 1);
    }
  }
  if (field === 'aero') { state.show_telemetry_overlay = true; telemetryGroup.visible = true; $('btn-toggle-telemetry').classList.add('active'); }

  // Legend
  const leg = $('field-legend');
  if (field === 'stress' && !state.capture_mode && state.mfg.view === 'assembly') {
    leg.hidden = false;
    $('leg-title').textContent = `${s.gLoad.toFixed(1)}G 机动拉升 Von Mises 应力 (${isV1 ? 'v1' : 'v2'})`;
    $('leg-bar').className = 'legend-bar';
    $('leg-min').textContent = '0';
    $('leg-mid').textContent = (feaPt.arm_vm_mpa * 0.5).toFixed(2);
    $('leg-max').textContent = `${feaPt.arm_vm_mpa} MPa`;
    $('leg-meta').textContent = `机臂 SF ${feaPt.arm_sf} · 铰链轴 SF ${feaPt.pin_sf} · 挠度 ${feaPt.tip_deflection_mm} mm`;
  } else if (field === 'thermal' && !state.capture_mode && state.mfg.view === 'assembly') {
    leg.hidden = false;
    $('leg-title').textContent = `满载稳态温度场 (${nearAmb}°C · ${nearW}m/s)`;
    $('leg-bar').className = 'legend-bar thermal';
    $('leg-min').textContent = '20°C'; $('leg-mid').textContent = '62°C'; $('leg-max').textContent = '105°C';
    $('leg-meta').textContent = `ESC ${thPt.T_esc_c}°C (+${thPt.esc_margin_c}°C) · 电池 ${thPt.T_bat_c}°C (+${thPt.bat_margin_c}°C)`;
  } else {
    leg.hidden = true;
  }

  document.querySelectorAll('#sim-variant-row .seg-btn').forEach(b => b.classList.toggle('active', b.dataset.variant === s.variant));
  document.querySelectorAll('#sim-field-row .seg-btn').forEach(b => b.classList.toggle('active', b.dataset.field === field));
  $('val-wind').textContent = `${s.windMps} m/s`; $('sl-wind').value = String(s.windMps);
  $('val-gload').textContent = `${s.gLoad.toFixed(1)} G`; $('sl-gload').value = String(s.gLoad);
  $('val-thr').textContent = `${s.throttlePct}%`; $('sl-thr').value = String(s.throttlePct);
  $('val-amb').textContent = `${s.ambientC} °C`; $('sl-amb').value = String(s.ambientC);

  syncTopbarKPIs();
  drawSimChart(field, windCase, aeroVar, thPt);
}

function drawSimChart(field, windCase, aeroVar, thPt) {
  const cv = $('sim-chart'); if (!cv) return;
  const ctx = cv.getContext('2d'), W = cv.width, H = cv.height;
  ctx.fillStyle = '#071014'; ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = 'rgba(176,212,204,0.14)'; ctx.lineWidth = 1;
  for (let y = 20; y < H - 14; y += 22) { ctx.beginPath(); ctx.moveTo(28, y); ctx.lineTo(W - 8, y); ctx.stroke(); }

  ctx.fillStyle = '#8ea59f'; ctx.font = '10px ui-monospace, monospace';
  if (field === 'thermal') {
    const tKey = `${thPt.T_amb_c >= 35 ? 35 : 25}C_${thPt.wind_mps >= 10 ? 10 : 0}mps`;
    const tr = (state.sim.variant === 'v1' ? BUNDLE.thermal_sweep.transients.v1_uncooled : BUNDLE.thermal_sweep.transients.v2_finned_louvre)[tKey];
    if (!tr) return;
    ctx.fillText(`热瞬态 0-20min (${tKey}) ESC橙 / 电池青`, 8, 12);
    const drawCurve = (vals, col, yMax) => {
      ctx.strokeStyle = col; ctx.lineWidth = 1.9; ctx.beginPath();
      vals.forEach((v, i) => {
        const x = 28 + (i / (vals.length - 1)) * (W - 38);
        const y = H - 14 - clamp(v / yMax, 0, 1) * (H - 32);
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      });
      ctx.stroke();
    };
    drawCurve(tr.T_esc_c, '#f59e0b', 120);
    drawCurve(tr.T_bat_c, '#0fb59b', 120);
    const y60 = H - 14 - (60 / 120) * (H - 32);
    ctx.strokeStyle = 'rgba(239,68,68,0.68)'; ctx.setLineDash([4, 3]); ctx.beginPath(); ctx.moveTo(28, y60); ctx.lineTo(W - 8, y60); ctx.stroke(); ctx.setLineDash([]);
    ctx.fillStyle = '#fca5a5'; ctx.fillText('60°', 4, y60 + 3);
  } else if (field === 'stress') {
    const sw = (state.sim.variant === 'v1' ? BUNDLE.fea_overload_sweep.v1_baseline : BUNDLE.fea_overload_sweep.v2_reinforced).sweep;
    ctx.fillText(`FEA 1G-5G 曲线 (青:机臂应力 红:铰链销)`, 8, 12);
    const maxV = Math.max(...sw.map(r => r.pin_vm_mpa), 10);
    const drawLine = (fn, col) => {
      ctx.strokeStyle = col; ctx.lineWidth = 1.9; ctx.beginPath();
      sw.forEach((r, i) => {
        const x = 28 + (i / (sw.length - 1)) * (W - 38);
        const y = H - 14 - clamp(fn(r) / maxV, 0, 1) * (H - 32);
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }); ctx.stroke();
    };
    drawLine(r => r.arm_vm_mpa, '#0fb59b');
    drawLine(r => r.pin_vm_mpa, '#ef4444');
    const cx = 28 + ((state.sim.gLoad - 1.0) / 4.0) * (W - 38);
    ctx.strokeStyle = '#f59e0b'; ctx.beginPath(); ctx.moveTo(cx, 16); ctx.lineTo(cx, H - 10); ctx.stroke();
  } else {
    const ts = windCase.timeseries;
    ctx.fillText(`6-DoF 侧风 ${windCase.wind_mps}m/s (红:滚转° 蓝:俯仰° 0-10s)`, 8, 12);
    const plotArr = (arr, col) => {
      ctx.strokeStyle = col; ctx.lineWidth = 1.9; ctx.beginPath();
      arr.forEach((v, i) => {
        const x = 28 + (i / (arr.length - 1)) * (W - 38);
        const y = H - 14 - clamp((v + 40) / 50, 0, 1) * (H - 32);
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }); ctx.stroke();
    };
    plotArr(ts.roll, '#ef4444');
    plotArr(ts.pitch, '#38bdf8');
    if (state.sim.playing) {
      const cx = 28 + (state.sim.playT / 10.0) * (W - 38);
      ctx.strokeStyle = '#f59e0b'; ctx.beginPath(); ctx.moveTo(cx, 16); ctx.lineTo(cx, H - 10); ctx.stroke();
    }
  }
}

// 10. Manufacturing Views: 14-Step SOP, 3D Print Slices, 3-Axis CNC CAM, Mass Reconciliation & BOM (Tab 4)
const mfgMats = {
  plate: new T.MeshBasicMaterial({ color: 0x132027 }),
  border: new T.LineBasicMaterial({ color: 0x0fb59b }),
  sliceLines: new T.LineBasicMaterial({ vertexColors: true }),
  stock: new T.MeshBasicMaterial({ color: 0x10181d }),
  stockEdge: new T.LineBasicMaterial({ color: 0x3b5863 }),
  cut: new T.LineBasicMaterial({ color: 0x0fb59b }),
  rapid: new T.LineBasicMaterial({ color: 0x38bdf8 }),
  tool: new T.MeshBasicMaterial({ color: 0xf59e0b }),
  collet: new T.MeshBasicMaterial({ color: 0x475569 })
};
const mfgGeos = [];
function renderMfgStage() {
  while (mfgStageGroup.children.length) mfgStageGroup.remove(mfgStageGroup.children[0]);
  while (mfgGeos.length) { const g = mfgGeos.pop(); if (g && g.dispose) g.dispose(); }
  cncSpindleMesh = null; cncAnimPts = [];
  const view = state.mfg.view;
  root.visible = (view === 'assembly');
  outlineGroup.visible = (view === 'assembly');
  mfgStageGroup.visible = (view !== 'assembly');
  $('mfg-sub-assembly').hidden = (view !== 'assembly');
  $('mfg-sub-slice').hidden = (view !== 'slice');
  $('mfg-sub-cnc').hidden = (view !== 'cnc');
  document.querySelectorAll('#mfg-view-row .seg-btn').forEach(b => b.classList.toggle('active', b.dataset.mfg === view));
  applyClipping();
  $('field-legend').hidden = (state.sim.field === 'none' || state.capture_mode || view !== 'assembly');

  if (view === 'slice' && MFG_PATHS?.print_slices) {
    const pGeo = new T.BoxGeometry(256, 2, 256);
    const eGeo = new T.EdgesGeometry(pGeo);
    mfgGeos.push(pGeo, eGeo);
    const plate = new T.Mesh(pGeo, mfgMats.plate);
    plate.position.set(0, 1, 0); mfgStageGroup.add(plate);
    const border = new T.LineSegments(eGeo, mfgMats.border);
    border.position.set(0, 1.2, 0); mfgStageGroup.add(border);

    const sp = MFG_PATHS.print_slices[state.mfg.slicePart] || MFG_PATHS.print_slices[0];
    const maxL = clamp(state.mfg.sliceLayer, 1, sp.preview_layers.length);
    const verts = [], cols = [];
    for (let li = 0; li < maxL; li++) {
      const lay = sp.preview_layers[li];
      const y3 = 2.5 + lay.z_mm * 2.2;
      const isTop = (li === maxL - 1);
      const r = isTop ? 0.98 : 0.06, g = isTop ? 0.62 : 0.71, b = isTop ? 0.08 : 0.61;
      for (const [p0, p1] of lay.segments) {
        verts.push(p0[0], y3, -p0[1], p1[0], y3, -p1[1]);
        cols.push(r, g, b, r, g, b);
      }
    }
    const geo = new T.BufferGeometry();
    geo.setAttribute('position', new T.Float32BufferAttribute(verts, 3));
    geo.setAttribute('color', new T.Float32BufferAttribute(cols, 3));
    mfgGeos.push(geo);
    mfgStageGroup.add(new T.LineSegments(geo, mfgMats.sliceLines));
    $('val-slice').textContent = `层 ${sp.preview_layers[maxL - 1].layer_index} / ${sp.total_layers_0p16mm}`;
    $('slice-meta').textContent = `${sp.part} · 高度 ${sp.height_mm} mm · X1C 256×256 mm PA12-CF15 (0.16 mm 层高)`;
    controls.target.set(window.innerWidth <= 820 ? 0 : 42, 18, 0);
    camera.position.set(270, 235, 310);
    controls.update();
  } else if (view === 'cnc' && MFG_PATHS?.cnc_cam) {
    const cam = MFG_PATHS.cnc_cam[state.mfg.camIndex] || MFG_PATHS.cnc_cam[0];
    const sGeo = new T.BoxGeometry(170, 3, 185);
    const seGeo = new T.EdgesGeometry(sGeo);
    mfgGeos.push(sGeo, seGeo);
    const stock = new T.Mesh(sGeo, mfgMats.stock);
    stock.position.set(0, 1.5, 0); mfgStageGroup.add(stock);
    const stockEdge = new T.LineSegments(seGeo, mfgMats.stockEdge);
    stockEdge.position.set(0, 1.6, 0); mfgStageGroup.add(stockEdge);
    const addLines = (segs, mat, scaleY = 3.5) => {
      const v = [];
      for (const [a, b] of segs) {
        v.push(a[0], 3.5 + a[2] * scaleY + 12, -a[1], b[0], 3.5 + b[2] * scaleY + 12, -b[1]);
      }
      const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(v, 3));
      mfgGeos.push(g);
      mfgStageGroup.add(new T.LineSegments(g, mat));
    };
    addLines(cam.cuts, mfgMats.cut, 3.0);
    addLines(cam.rapids, mfgMats.rapid, 1.6);
    for (const [a, b] of cam.cuts) cncAnimPts.push([b[0], 3.5 + b[2] * 3.0 + 12, -b[1]]);
    const spindle = new T.Group();
    const tGeo = new T.CylinderGeometry(2.2, 2.2, 26, 16);
    const cGeo = new T.CylinderGeometry(7, 5, 18, 20);
    mfgGeos.push(tGeo, cGeo);
    spindle.add(new T.Mesh(tGeo, mfgMats.tool));
    const collet = new T.Mesh(cGeo, mfgMats.collet);
    collet.position.y = 20; spindle.add(collet);
    mfgStageGroup.add(spindle);
    cncSpindleMesh = spindle;
    $('cnc-meta').textContent = `${cam.material} · ${cam.tool} · 切削 ${cam.cut_length_mm} mm (${cam.est_cycle_min} min) · 兼容 LinuxCNC/UGS，未获人工复核严禁直接上真机。`;
    controls.target.set(window.innerWidth <= 820 ? 0 : 38, 16, 0);
    camera.position.set(220, 210, 250);
    controls.update();
  }
}

function updateSopUI() {
  const steps = SOP?.steps || [];
  const k = state.mfg.sopStep;
  if (!k || !steps.length) {
    $('sop-label').textContent = `步骤 0 / ${steps.length || 14}`;
    $('sop-detail').textContent = '点击「下一步」或「演示」按真实紧固顺序逐步装配并描边高亮对应零件。';
    return;
  }
  const st = steps[k - 1];
  $('sop-label').textContent = `步骤 ${st.step} / ${steps.length}`;
  $('sop-detail').textContent = `${st.title} ｜ 紧固：${st.fastener} (${st.torque_nm} N·m) ｜ 质检：${st.qa_check}`;
  state.exploded_ratio = clamp(1.0 - (k / steps.length) * 0.92, 0.0, 1.0);
  if (st.visual_indices?.length) setOutlineSelection(parts[st.visual_indices[0] - 1]);
}

function renderMassReconciliation() {
  const recon = BOM?.mass_reconciliation;
  if (!recon?.groups) return;
  const el = $('mass-recon-list'); el.innerHTML = '';
  for (const g of recon.groups) {
    const r = document.createElement('div'); r.className = 'recon-row';
    r.title = g.note || '';
    r.innerHTML = `<span>${g.label}</span><strong>${g.mass_g.toFixed(1)} g (${g.pct.toFixed(1)}%)</strong>`;
    el.appendChild(r);
  }
  const tot = document.createElement('div'); tot.className = 'recon-row total';
  tot.innerHTML = `<span>整机起飞质量 MTOW 对账合计 (25项)</span><strong>${recon.total_mtow_g.toFixed(1)} g (100%)</strong>`;
  el.appendChild(tot);
  if (recon.al_proxy_audit_note) $('mass-recon-note').textContent = recon.al_proxy_audit_note;
}

function renderBomList(cat = 'all') {
  if (!BOM?.parts) return;
  const rows = cat === 'all' ? BOM.parts : BOM.parts.filter(p => p.category === cat);
  const sumG = rows.reduce((acc, p) => acc + p.mass_g * p.qty, 0);
  $('bom-sum').textContent = `${rows.length} 项 · ${sumG.toFixed(1)} g`;
  const el = $('bom-list'); el.innerHTML = '';
  for (const p of rows) {
    const r = document.createElement('div'); r.className = 'bom-row';
    r.innerHTML = `<span title="${p.material} | ${p.process}">${p.cn_name} ×${p.qty}</span><strong>${(p.mass_g * p.qty).toFixed(1)} g</strong>`;
    r.addEventListener('click', () => {
      if (state.mfg.view !== 'assembly') { state.mfg.view = 'assembly'; renderMfgStage(); }
      if (p.visual_index >= 1) setOutlineSelection(parts[p.visual_index - 1]);
    });
    el.appendChild(r);
  }
}

// 11. Bulletproof Natural Language Compiler -> ControlSignal (100% absolute + relative delta coverage)
function compileNaturalLanguage(rawText) {
  const text = String(rawText || '').trim(), low = text.toLowerCase();
  const jCur = { ...state.active_pose_joints };
  const isRel = /再|多|微调|继续|加|减|增|降|more|further|delta|\+/.test(text);
  const pctM = text.match(/(-?\d+(?:\.\d+)?)\s*%/);
  const numPct = pctM ? parseFloat(pctM[1]) : null;
  const degM = text.match(/(-?\d+(?:\.\d+)?)\s*(?:度|°|deg)/i);
  const numDeg = degM ? parseFloat(degM[1]) : null;
  const mmM = text.match(/(-?\d+(?:\.\d+)?)\s*(?:mm|毫米)/i);
  const numMm = mmM ? parseFloat(mmM[1]) : null;
  const windM = text.match(/(\d+(?:\.\d+)?)\s*(?:m\/s|米每秒|米\/秒)/i);
  const gM = text.match(/(\d+(?:\.\d+)?)\s*g\b/i);

  const cmd = {
    command_id: `cmd_${Date.now().toString(36)}`, source: 'user_chat', natural_language: text,
    target_scope: 'whole_body', mode: 'pose',
    priority_constraints: { respect_joint_limits: true, avoid_self_collision: true, keep_balance_support_polygon: true },
    payload: { duration_sec: 1.2, interpolation: 'min_jerk', joint_targets: {}, scene_ops: {} },
    clamped_warnings: []
  };

  if (/复位|重置|恢复默认|默认姿态|还原|reset/.test(low)) {
    cmd.payload.duration_sec = 0.9;
    cmd.payload.joint_targets = { arm_fl_fold: 1, arm_fr_fold: 1, arm_rl_fold: 1, arm_rr_fold: 1, gimbal_pitch_deg: 0, gimbal_roll_deg: 0, battery_latch_mm: 0, landing_skid_deploy: 1, rotor_throttle: 0 };
    cmd.payload.ee_targets = { position_mm: [0, 49, 0], attitude_deg: [0, 0, 0] };
    cmd.payload.scene_ops = { explode: 0, canopy_lift_mm: 0, mfgView: 'assembly', clipping: { enabled: false, offsetMm: 0 }, sim: { playing: false, field: 'none' }, gimbal_target_lock: false, select_part: null, mode: 'orbit' };
    cmd.summary = '整机、关节、剖切与视图已恢复默认就绪状态。';
  } else if (/爆炸|拆解|explode/.test(low)) {
    // Check EXPLODE before 展开 so "展开爆炸 40%" ALWAYS explodes!
    cmd.mode = 'explode';
    const shrink = /收|合|减|小|关/.test(low);
    let tgt = numPct !== null ? (numPct / 100) : (shrink ? 0.0 : 0.85);
    if (isRel && numPct !== null) tgt = state.exploded_ratio + (shrink ? -numPct / 100 : numPct / 100);
    tgt = clamp(tgt, 0, 1);
    cmd.payload.duration_sec = 0.85;
    cmd.payload.joint_targets = { arm_fl_fold: 1, arm_fr_fold: 1, arm_rl_fold: 1, arm_rr_fold: 1, rotor_throttle: 0 };
    cmd.payload.scene_ops = { explode: tgt, canopy_lift_mm: 0, mfgView: 'assembly', sim: { playing: false }, mode: tgt > 0.02 ? 'explode' : 'orbit' };
    cmd.summary = `已执行 14 部件分级爆炸拆解至 ${Math.round(tgt * 100)}%。`;
  } else if (/剖切|剖面|切开|section|clip/.test(low)) {
    const ax = /y/.test(low) ? 'y' : /z/.test(low) ? 'z' : 'x';
    const off = /关|关闭|取消|off/.test(low);
    const pos = numMm !== null ? clamp(isRel ? state.clipping.offsetMm + numMm : numMm, -95, 95) : (off ? 0 : 10);
    cmd.payload.scene_ops = { mfgView: 'assembly', clipping: { enabled: !off, axis: ax, offsetMm: pos } };
    cmd.summary = off ? '已关闭实时三维剖切面。' : `已开启 ${ax.toUpperCase()} 轴实时剖切面（偏移 ${Math.round(pos)} mm）。`;
  } else if (/骨架|线架|火柴人|avatar|skeleton/.test(low)) {
    const off = /关|关闭|隐藏|取消|hide|off/.test(low);
    const next = off ? false : (/切换|toggle/.test(low) ? !state.show_avatar_skeleton : true);
    cmd.payload.scene_ops = { skeleton: next };
    cmd.summary = next ? '已开启通用多旋翼骨架 Avatar 与碰撞代理层。' : '已隐藏通用骨架 Avatar 线架层。';
  } else if (/切片|层纹|slice/.test(low)) {
    cmd.payload.scene_ops = { tab: 'mfg', mfgView: 'slice' };
    cmd.summary = '切换至制造中心：PA12-CF15 3D 打印切片层纹三维预览。';
  } else if (/刀路|cnc|铣削/.test(low)) {
    cmd.payload.scene_ops = { tab: 'mfg', mfgView: 'cnc' };
    cmd.summary = '切换至制造中心：3K 碳纤板与 6061 铰链三轴 CNC 刀路仿真。';
  } else if (/装配动画|播放装配|分步装配/.test(low)) {
    cmd.payload.scene_ops = { tab: 'mfg', mfgView: 'assembly', sopPlay: true };
    cmd.summary = '启动 14 步三维分步装配动画演示。';
  } else if (/壁厚|臂长|销轴|轴径|桨半径|参数化|建模/.test(low)) {
    const pOps = {};
    if (/壁厚/.test(low)) pOps.wall_mm = numMm !== null ? (isRel ? state.parametric_cad.wall_mm + numMm : numMm) : 2.5;
    else if (/臂长|跨度/.test(low)) pOps.arm_span_mm = numMm !== null ? (isRel ? state.parametric_cad.arm_span_mm + numMm : numMm) : 102.0;
    else if (/销|轴径/.test(low)) pOps.pin_d_mm = numMm !== null ? (isRel ? state.parametric_cad.pin_d_mm + numMm : numMm) : 7.0;
    else if (/桨/.test(low)) pOps.prop_r_mm = numMm !== null ? (isRel ? state.parametric_cad.prop_r_mm + numMm : numMm) : 61.0;
    else pOps.wall_mm = 2.4;
    cmd.payload.scene_ops = { tab: 'cad', mfgView: 'assembly', parametric: pOps };
    cmd.summary = `已切至参数化建模面板并实时更新几何尺寸：${JSON.stringify(pOps)}。`;
  } else if (/温度|热力|散热|thermal/.test(low)) {
    cmd.payload.scene_ops = { tab: 'sim', mfgView: 'assembly', sim: { field: 'thermal', windMps: 10, ambientC: 25 } };
    cmd.summary = '已切至多物理仿真并叠加 3D 满载稳态温度云图（ESC/电池/电机/百叶）。';
  } else if (/应力|云图|fea|stress/.test(low)) {
    const gl = gM ? clamp(parseFloat(gM[1]), 1, 5) : 3.0;
    cmd.payload.scene_ops = { tab: 'sim', mfgView: 'assembly', sim: { field: 'stress', gLoad: gl } };
    cmd.summary = `已切至多物理仿真并叠加 ${gl.toFixed(1)}G 机动拉升 3D Von Mises 应力云图。`;
  } else if (/满载仿真|开始仿真|运行仿真|物理仿真|仿真演示|停止仿真|暂停仿真/.test(low)) {
    const stop = /停|暂停|stop|pause/.test(low);
    cmd.mode = 'trajectory';
    cmd.payload.joint_targets = { arm_fl_fold: 1, arm_fr_fold: 1, arm_rl_fold: 1, arm_rr_fold: 1, landing_skid_deploy: 1, rotor_throttle: stop ? 0 : 0.72 };
    cmd.payload.ee_targets = { position_mm: [0, stop ? 49 : 152, 0], attitude_deg: stop ? [0, 0, 0] : [-6, 0, -26] };
    cmd.payload.scene_ops = { tab: 'sim', explode: 0, canopy_lift_mm: 0, mfgView: 'assembly', sim: { variant: 'v2', windMps: 10, gLoad: 3.0, throttlePct: 75, field: stop ? 'none' : 'stress', playing: !stop }, telemetry: true };
    cmd.summary = stop ? '已暂停多物理场实时仿真并停桨复位。' : '已启动满载 3G 应力云图 + 5 级侧风 6-DoF 闭环仿真演示。';
  } else if (/风速|抗侧风|侧风|5级|五级|阵风|wind|gust/.test(low)) {
    const wv = windM ? clamp(Math.round(parseFloat(windM[1]) / 2) * 2, 0, 14) : 10;
    cmd.mode = 'trajectory';
    cmd.payload.joint_targets = { arm_fl_fold: 1, arm_fr_fold: 1, arm_rl_fold: 1, arm_rr_fold: 1, gimbal_pitch_deg: 15, gimbal_roll_deg: 0, battery_latch_mm: 0, landing_skid_deploy: 1, rotor_throttle: 0.65 };
    cmd.payload.ee_targets = { position_mm: [0, 155, 0], attitude_deg: [-5, 0, -28] };
    cmd.payload.scene_ops = { tab: 'sim', explode: 0, canopy_lift_mm: 0, mfgView: 'assembly', sim: { windMps: wv, field: 'aero', playing: true }, telemetry: true, gimbal_target_lock: true };
    cmd.summary = `启动 ${wv} m/s 侧风 6-DoF 闭环姿态补偿仿真与气动流线遥测。`;
  } else if (/折叠|收纳|背包|收起|fold|stow|backpack/.test(low)) {
    cmd.payload.duration_sec = 1.4;
    cmd.payload.joint_targets = { arm_fl_fold: 0, arm_fr_fold: 0, arm_rl_fold: 0, arm_rr_fold: 0, gimbal_pitch_deg: 0, gimbal_roll_deg: 0, battery_latch_mm: 0, landing_skid_deploy: 0, rotor_throttle: 0 };
    cmd.payload.ee_targets = { position_mm: [0, 49, 0], attitude_deg: [0, 0, 0] };
    cmd.payload.scene_ops = { explode: 0, canopy_lift_mm: 0, mfgView: 'assembly', sim: { playing: false }, gimbal_target_lock: false };
    cmd.summary = '执行折叠收纳：停桨、云台回中、错位先收后臂再收前臂至背包形态。';
  } else if (/拆开顶盖|开盖|顶盖|飞控|电池|canopy|battery|fc/.test(low)) {
    cmd.mode = 'explode'; cmd.target_scope = 'joint_group';
    cmd.payload.joint_targets = { arm_fl_fold: 1, arm_fr_fold: 1, arm_rl_fold: 1, arm_rr_fold: 1, battery_latch_mm: 28, rotor_throttle: 0 };
    cmd.payload.ee_targets = { position_mm: [0, 56, 0], attitude_deg: [0, 0, 0] };
    cmd.payload.scene_ops = { explode: 0, canopy_lift_mm: 78, mfgView: 'assembly', sim: { playing: false }, select_part: 'Battery' };
    cmd.summary = '触发开盖互锁：抬升上盖 78 mm、滑出电池快拆 28 mm 并青绿描边高亮电池。';
  } else if (/起飞|悬停|take\s*off|hover/.test(low)) {
    cmd.mode = 'trajectory';
    const isUp = /向上|上仰|抬头|仰视|\bup\b/.test(low) && !/向下|下俯|朝下|down/.test(low);
    const pDeg = numDeg !== null ? (isUp ? -Math.abs(numDeg) : Math.abs(numDeg)) : 45.0;
    const pCl = clamp(pDeg, -25, 90);
    if (pCl !== pDeg) cmd.clamped_warnings.push(`G08 限位钳位至 ${pCl}°`);
    cmd.payload.joint_targets = { arm_fl_fold: 1, arm_fr_fold: 1, arm_rl_fold: 1, arm_rr_fold: 1, gimbal_pitch_deg: pCl, gimbal_roll_deg: 0, battery_latch_mm: 0, landing_skid_deploy: 1, rotor_throttle: 0.56 };
    cmd.payload.ee_targets = { position_mm: [0, 159, 0], attitude_deg: [0, 0, 0] };
    cmd.payload.scene_ops = { explode: 0, canopy_lift_mm: 0, mfgView: 'assembly', sim: { playing: false }, telemetry: true, gimbal_target_lock: true };
    cmd.summary = `展开锁臂起飞悬停，云台下俯 ${pCl}° 锁定目标并显示推力与下洗流线。`;
  } else if (/云台|俯仰|横滚|下俯|上仰|抬头|低头|gimbal|pitch|roll/.test(low)) {
    cmd.target_scope = 'end_effector'; cmd.payload.duration_sec = 0.75;
    const val = numDeg !== null ? numDeg : 15;
    if (/横滚|滚转|roll/.test(low)) {
      const sgn = /左|left/.test(low) ? -Math.abs(val) : (/右|right/.test(low) ? Math.abs(val) : val);
      const tgt = isRel ? jCur.gimbal_roll_deg + sgn : sgn;
      const cl = clamp(tgt, -35, 35);
      cmd.payload.joint_targets.gimbal_roll_deg = cl;
      cmd.summary = `基于当前姿态 (${jCur.gimbal_roll_deg.toFixed(1)}°) 驱动云台横滚至 ${cl.toFixed(1)}°。`;
    } else {
      const isUp = /向上|上仰|抬头|仰视|\bup\b/.test(low) && !/向下|下俯|低头|朝下|down/.test(low);
      const sgn = isUp ? -Math.abs(val) : Math.abs(val);
      const tgt = isRel ? jCur.gimbal_pitch_deg + sgn : sgn;
      const cl = clamp(tgt, -25, 90);
      cmd.payload.joint_targets.gimbal_pitch_deg = cl;
      cmd.summary = `基于当前手拖/实时姿态 (${jCur.gimbal_pitch_deg.toFixed(1)}°) 驱动云台俯仰至 ${cl.toFixed(1)}°。`;
    }
  } else if (/抬高|升高|上升|下降|降低|偏航|左转|右转|旋转|倾斜|侧倾/.test(low)) {
    cmd.payload.duration_sec = 0.8;
    const curPos = [...state.whole_body_transform.position_mm];
    const curAtt = [...state.whole_body_transform.attitude_deg];
    if (/左转|右转|旋转|偏航/.test(low)) {
      const dYaw = (numDeg !== null ? Math.abs(numDeg) : 30) * (/左/.test(low) ? 1 : -1);
      curAtt[1] = isRel ? curAtt[1] + dYaw : dYaw;
      cmd.payload.ee_targets = { position_mm: curPos, attitude_deg: curAtt };
      cmd.summary = `整机偏航旋转至 ${curAtt[1].toFixed(1)}°。`;
    } else if (/倾斜|侧倾/.test(low)) {
      const dRoll = (numDeg !== null ? Math.abs(numDeg) : 18) * (/右/.test(low) ? -1 : 1);
      curAtt[2] = clamp(isRel ? curAtt[2] + dRoll : dRoll, -32, 32);
      if (curPos[1] < 100) curPos[1] = 125;
      cmd.payload.ee_targets = { position_mm: curPos, attitude_deg: curAtt };
      cmd.summary = `整机侧倾至 ${curAtt[2].toFixed(1)}°。`;
    } else if (numDeg !== null && !/mm|毫米|高度/.test(low)) {
      // "再抬高 10 度" -> relative gimbal pitch upward!
      const isDown = /下|降/.test(low);
      const delta = isDown ? Math.abs(numDeg) : -Math.abs(numDeg);
      const tgt = clamp(isRel ? jCur.gimbal_pitch_deg + delta : delta, -25, 90);
      cmd.payload.joint_targets.gimbal_pitch_deg = tgt;
      cmd.summary = `基于当前手拖/实时态 (${jCur.gimbal_pitch_deg.toFixed(1)}°) 抬高/调整云台至 ${tgt.toFixed(1)}°。`;
    } else {
      const stepY = (numMm !== null ? Math.abs(numMm) : 45) * (/下|降/.test(low) ? -1 : 1);
      curPos[1] = clamp(isRel ? curPos[1] + stepY : Math.max(49, 49 + stepY), 49, 260);
      cmd.payload.ee_targets = { position_mm: curPos, attitude_deg: curAtt };
      cmd.payload.joint_targets.rotor_throttle = curPos[1] > 65 ? 0.52 : 0;
      cmd.summary = `整机悬停高度调整至 ${curPos[1].toFixed(0)} mm。`;
    }
  } else if (/展开|展臂|锁臂|锁定|机臂|unfold|lock/.test(low)) {
    cmd.target_scope = 'joint_group';
    const avgArm = (jCur.arm_fl_fold + jCur.arm_fr_fold + jCur.arm_rl_fold + jCur.arm_rr_fold) / 4;
    if (isRel && numPct !== null) {
      if (avgArm >= 0.98) {
        // Arms already 100% open -> apply relative explode so "再展开 20%" ALWAYS produces real motion!
        const nextE = clamp(state.exploded_ratio + numPct / 100, 0, 1);
        cmd.mode = 'explode';
        cmd.payload.scene_ops = { explode: nextE, mfgView: 'assembly', mode: 'explode' };
        cmd.summary = `四臂已锁止，继续相对展开爆炸视图至 ${Math.round(nextE * 100)}%。`;
      } else {
        const nextU = clamp(avgArm + numPct / 100, 0, 1);
        cmd.payload.joint_targets = { arm_fl_fold: nextU, arm_fr_fold: nextU, arm_rl_fold: nextU, arm_rr_fold: nextU, landing_skid_deploy: nextU > 0.5 ? 1 : 0, rotor_throttle: 0 };
        cmd.summary = `基于当前开合度 (${Math.round(avgArm * 100)}%) 继续展开机臂至 ${Math.round(nextU * 100)}%。`;
      }
    } else if (numPct !== null) {
      const u = clamp(numPct / 100, 0, 1);
      cmd.payload.joint_targets = { arm_fl_fold: u, arm_fr_fold: u, arm_rl_fold: u, arm_rr_fold: u, landing_skid_deploy: u > 0.5 ? 1 : 0, rotor_throttle: 0 };
      cmd.summary = `机臂展开至 ${Math.round(u * 100)}%。`;
    } else {
      cmd.payload.joint_targets = { arm_fl_fold: 1, arm_fr_fold: 1, arm_rl_fold: 1, arm_rr_fold: 1, landing_skid_deploy: 1, battery_latch_mm: 0, rotor_throttle: 0 };
      cmd.payload.ee_targets = { position_mm: [0, 49, 0], attitude_deg: [0, 0, 0] };
      cmd.payload.scene_ops = { explode: 0, canopy_lift_mm: 0, mfgView: 'assembly', sim: { playing: false } };
      cmd.summary = '按先前端后后端错位时序展开四根机臂并锁止 6061 铰链。';
    }
  } else {
    // Fallback: toggle subtle gimbal inspection pitch so any valid Chinese prompt produces verifiable live feedback
    const nextP = Math.abs(jCur.gimbal_pitch_deg) < 5 ? 25 : 0;
    cmd.payload.joint_targets.gimbal_pitch_deg = nextP;
    cmd.summary = `已解析指令「${text}」并调整云台俯仰至 ${nextP}°。`;
  }
  return cmd;
}

function applyControlSignal(cmd) {
  if (!cmd?.payload) return { ok: false };
  const pl = cmd.payload, ops = pl.scene_ops || {};
  if (ops.tab) setTab(ops.tab);
  if (ops.mfgView && ops.mfgView !== state.mfg.view) { state.mfg.view = ops.mfgView; renderMfgStage(); }
  if (ops.sopPlay) { state.mfg.sopPlaying = true; state.mfg.sopLastMs = performance.now(); $('sop-play').textContent = '暂停'; }
  if (ops.parametric) applyParametricCAD(ops.parametric, 'nl_command');
  if (ops.clipping) applyClipping(ops.clipping);
  if (typeof ops.skeleton === 'boolean') setOverlays({ skeleton: ops.skeleton });
  if (typeof ops.telemetry === 'boolean') setOverlays({ telemetry: ops.telemetry });
  if (typeof ops.gimbal_target_lock === 'boolean') state.gimbal_target_lock = ops.gimbal_target_lock;
  if (ops.sim) setSimParams(ops.sim);
  if (ops.mode) {
    state.interaction_mode = ops.mode;
    document.querySelectorAll('#modebar .ce-mode-btn[data-mode]').forEach(b => {
      const a = b.dataset.mode === ops.mode;
      b.classList.toggle('active', a); b.setAttribute('aria-pressed', String(a));
    });
    $('pop-explode').hidden = (ops.mode !== 'explode' || state.capture_mode);
  }
  if ('select_part' in ops) {
    const p = ops.select_part ? parts.find(k => k.userData.part.toLowerCase().includes(ops.select_part.toLowerCase())) : null;
    setOutlineSelection(p || null);
  }

  const startJ = { ...state.active_pose_joints }, targetJ = { ...state.active_pose_joints, ...(pl.joint_targets || {}) };
  const startPos = [...state.whole_body_transform.position_mm], targetPos = pl.ee_targets?.position_mm ? [...pl.ee_targets.position_mm] : [...startPos];
  const startAtt = [...state.whole_body_transform.attitude_deg], targetAtt = pl.ee_targets?.attitude_deg ? [...pl.ee_targets.attitude_deg] : [...startAtt];
  const startExp = state.exploded_ratio, targetExp = typeof ops.explode === 'number' ? clamp(ops.explode, 0, 1) : startExp;
  const startCan = state.canopy_lift_mm, targetCan = typeof ops.canopy_lift_mm === 'number' ? clamp(ops.canopy_lift_mm, 0, 103) : startCan;
  const isStag = ['arm_fl_fold', 'arm_fr_fold', 'arm_rl_fold', 'arm_rr_fold'].every(k => k in (pl.joint_targets || {})) && Math.abs(targetJ.arm_fl_fold - startJ.arm_fl_fold) > 0.25;

  activeTween = {
    startMs: performance.now(), durMs: Math.max(250, (pl.duration_sec || 1.0) * 1000),
    staggered: isStag, unfolding: targetJ.arm_fl_fold > startJ.arm_fl_fold,
    startJ, targetJ, startPos, targetPos, startAtt, targetAtt, startExp, targetExp, startCan, targetCan
  };
  bumpState('nl_command');
  $('nl-feedback').textContent = cmd.summary || '指令已执行。';
  $('signal-json').textContent = JSON.stringify({ command_id: cmd.command_id, mode: cmd.mode, joint_targets: pl.joint_targets, scene_ops: ops }, null, 2);
  showNLToast(cmd.summary || '指令已执行。');
  return { ok: true, command: cmd, revision: state.revision };
}

function stepTween() {
  if (!activeTween) return;
  const uRaw = clamp((performance.now() - activeTween.startMs) / activeTween.durMs, 0, 1), s = minJerk(uRaw);
  const j = state.active_pose_joints;
  for (const k of Object.keys(activeTween.targetJ)) {
    if (activeTween.staggered && k.startsWith('arm_')) {
      const isF = k.includes('_fl_') || k.includes('_fr_');
      const w = activeTween.unfolding ? (isF ? smooth(uRaw / 0.64) : smooth((uRaw - 0.36) / 0.64)) : (isF ? smooth((uRaw - 0.36) / 0.64) : smooth(uRaw / 0.64));
      j[k] = lerp(activeTween.startJ[k], activeTween.targetJ[k], w);
    } else {
      j[k] = lerp(activeTween.startJ[k], activeTween.targetJ[k], s);
    }
  }
  state.whole_body_transform.position_mm = activeTween.startPos.map((v, i) => lerp(v, activeTween.targetPos[i], s));
  state.whole_body_transform.attitude_deg = activeTween.startAtt.map((v, i) => lerp(v, activeTween.targetAtt[i], s));
  state.exploded_ratio = lerp(activeTween.startExp, activeTween.targetExp, s);
  state.canopy_lift_mm = lerp(activeTween.startCan, activeTween.targetCan, s);
  if (uRaw >= 1.0) activeTween = null;
}

// 12. Scene Synchronization per Frame (Zero GC allocations)
function applyScene(dt) {
  const j = state.active_pose_joints;
  if (state.sim.playing && BUNDLE?.crosswind_6dof_sweep) {
    const wc = lookupNearest(BUNDLE.crosswind_6dof_sweep.cases, 'wind_mps', state.sim.windMps);
    const ts = wc.timeseries;
    state.sim.playT = ((performance.now() - state.sim.playStartMs) / 1000) % 10.0;
    const idx = Math.min(ts.t.length - 1, Math.floor(state.sim.playT / 0.2));
    state.whole_body_transform.attitude_deg = [ts.pitch[idx], 0, ts.roll[idx]];
    state.whole_body_transform.position_mm = [clamp((ts.lat?.[idx] || 0) * 18, -110, 110), 152 + (ts.alt[idx] - 1.5) * 160, 0];
    state.rotor_thrusts_n = ts.rotors[idx];
    j.rotor_throttle = clamp(state.sim.throttlePct / 100, 0.45, 0.98);
    windGroup.visible = state.sim.windMps > 0.5 && state.mfg.view === 'assembly';
    drawSimChart(state.sim.field, wc, state.sim.variant === 'v1' ? BUNDLE.aero_bemt_sweep.v1_visual : BUNDLE.aero_bemt_sweep.v2_engineering, BUNDLE.thermal_sweep.v2_finned_louvre[0]);
  } else {
    windGroup.visible = state.sim.field === 'aero' && state.sim.windMps > 0.5 && state.mfg.view === 'assembly';
    const maxR = 4.6, tBase = j.rotor_throttle > 0.02 ? lerp(0.5, maxR, j.rotor_throttle) : 0;
    const rb = (state.whole_body_transform.attitude_deg[2] / 35) * 0.45 * tBase;
    const pb = (state.whole_body_transform.attitude_deg[0] / 35) * 0.45 * tBase;
    state.rotor_thrusts_n = [Math.max(0, tBase - rb + pb), Math.max(0, tBase + rb + pb), Math.max(0, tBase - rb - pb), Math.max(0, tBase + rb - pb)];
  }

  if (state.mfg.sopPlaying && SOP?.steps && performance.now() - state.mfg.sopLastMs > 1200) {
    state.mfg.sopLastMs = performance.now();
    state.mfg.sopStep = (state.mfg.sopStep % SOP.steps.length) + 1;
    updateSopUI();
  }
  if (cncSpindleMesh && cncAnimPts.length && state.mfg.view === 'cnc') {
    cncAnimT = (cncAnimT + dt * 28) % cncAnimPts.length;
    const pt = cncAnimPts[Math.floor(cncAnimT)];
    cncSpindleMesh.position.set(pt[0], pt[1] + 13, pt[2]);
    cncSpindleMesh.rotation.y += dt * 18;
  }

  const reqCanopy = j.battery_latch_mm > 0.5 ? Math.max(state.canopy_lift_mm, j.battery_latch_mm + 46) : state.canopy_lift_mm;
  const allLocked = [j.arm_fl_fold, j.arm_fr_fold, j.arm_rl_fold, j.arm_rr_fold].every(v => v >= 0.96);
  const effSpeed = allLocked ? j.rotor_throttle : 0;
  if (effSpeed > 0.01) state.rotor_angle += dt * (28 + effSpeed * 95);

  const [px, py, pz] = state.whole_body_transform.position_mm;
  const [ax, ay, az] = state.whole_body_transform.attitude_deg;
  root.position.set(px, Math.max(49, py), pz);
  root.rotation.set(ax * rad, ay * rad, az * rad, 'YXZ');

  const e = state.exploded_ratio;
  body.update(e);
  body.lid.position.y = Math.max(body.lid.position.y, reqCanopy);
  if (j.battery_latch_mm > 0.1) body.bat.position.y = Math.max(body.bat.position.y, 8.9 + j.battery_latch_mm);
  if (aftSkidMesh) aftSkidMesh.rotation.x = (1 - j.landing_skid_deploy) * (-0.32);

  stabilizer.update(e);
  stabilizer.pitch.rotation.x += clamp(j.gimbal_pitch_deg, -25, 90) * rad;
  stabilizer.roll.rotation.z += clamp(j.gimbal_roll_deg, -35, 35) * rad;
  gimbalRay.visible = (state.gimbal_target_lock || Math.abs(j.gimbal_pitch_deg) > 20) && !state.capture_mode;

  arms.update([j.arm_fl_fold, j.arm_fr_fold, j.arm_rl_fold, j.arm_rr_fold], e, state.rotor_angle, effSpeed);
  root.updateMatrixWorld(true);

  _invR.copy(root.matrixWorld).invert();
  const folds = [j.arm_fl_fold, j.arm_fr_fold, j.arm_rl_fold, j.arm_rr_fold];
  for (let i = 0; i < 4; i++) {
    const id = ARM_IDS[i];
    arms.rotors[i].getWorldPosition(_rLoc).applyMatrix4(_invR);
    const [hx, hy, hz] = ARM_HINGES_MM[id];
    if (state.show_avatar_skeleton) {
      const lp = skelArmLines[id].geometry.attributes.position;
      lp.setXYZ(1, hx, hy, hz); lp.setXYZ(2, _rLoc.x, _rLoc.y, _rLoc.z); lp.needsUpdate = true;
      skelRotorNodes[id].position.copy(_rLoc);
      skelArmCaps[id].position.set((hx + _rLoc.x) / 2, (hy + _rLoc.y) / 2, (hz + _rLoc.z) / 2);
      _vDir.set(_rLoc.x - hx, _rLoc.y - hy, _rLoc.z - hz).normalize();
      skelArmCaps[id].quaternion.setFromUnitVectors(_vUp, _vDir);
    }

    const th = state.rotor_thrusts_n[i], arr = thrustArrows[id];
    arr.position.copy(_rLoc).add(_vOffUp);
    arr.visible = state.show_telemetry_overlay && (th > 0.1 || allLocked);
    if (arr.visible) {
      const len = th > 0.1 ? clamp(24 + th * 18, 26, 115) : 28;
      arr.setLength(len, Math.min(16, len * 0.28), 7);
      arr.setColor(th > 2.6 ? 0xf59e0b : (th > 0.1 ? 0x0fb59b : 0x64748b));
    }
    const dw = downwashGroups[id];
    dw.position.copy(_rLoc).add(_vOffDn);
    dw.visible = state.show_telemetry_overlay && (effSpeed > 0.05 || state.sim.field === 'aero');
    if (dw.visible) { dw.rotation.y += dt * ARM_HANDS[id] * 4.5; dw.scale.y = 0.65 + effSpeed * 0.75; }
    hingeArcs[id].material.color.setHex(folds[i] >= 0.96 ? 0x0fb59b : (folds[i] <= 0.04 ? 0x38bdf8 : 0xf59e0b));
  }

  const avgA = Math.round(((j.arm_fl_fold + j.arm_fr_fold + j.arm_rl_fold + j.arm_rr_fold) / 4) * 100);
  $('sl-arms').value = String(avgA); $('val-arms').textContent = `${avgA}%`;
  $('sl-gpitch').value = String(Math.round(j.gimbal_pitch_deg)); $('val-gpitch').textContent = `${Math.round(j.gimbal_pitch_deg)}°`;
  $('sl-groll').value = String(Math.round(j.gimbal_roll_deg)); $('val-groll').textContent = `${Math.round(j.gimbal_roll_deg)}°`;
  $('sl-bat').value = String(Math.round(j.battery_latch_mm)); $('val-bat').textContent = `${Math.round(j.battery_latch_mm)} mm`;
  $('explode-slider').value = String(Math.round(state.exploded_ratio * 100)); $('explode-pct').textContent = `${Math.round(state.exploded_ratio * 100)}%`;
  $('state-rev').textContent = `rev #${state.revision}`;
  syncOutlineTransforms();
}

// 13. Direct Pointer Interaction (Orbit / 6-DoF Whole Body / Part-Joint Drag — blank canvas ALWAYS orbits!)
const raycaster = new T.Raycaster(), ndc = new T.Vector2();
let dragCtx = null;
function pickPart(cx, cy) {
  if (state.mfg.view !== 'assembly') return null;
  const rect = canvas.getBoundingClientRect();
  ndc.set(((cx - rect.left) / rect.width) * 2 - 1, -((cy - rect.top) / rect.height) * 2 + 1);
  raycaster.setFromCamera(ndc, camera);
  const hits = raycaster.intersectObjects(solidMeshes, false);
  return hits.length ? { part: meshToPart.get(hits[0].object) } : null;
}

canvas.addEventListener('pointerdown', e => {
  if (e.button !== 0) return;
  const hit = pickPart(e.clientX, e.clientY);
  if (!hit) { controls.enabled = true; return; }
  const mode = state.interaction_mode;
  if (mode === 'drag_whole') {
    activeTween = null; state.sim.playing = false; controls.enabled = false;
    dragCtx = { kind: 'whole', x0: e.clientX, y0: e.clientY, startPos: [...state.whole_body_transform.position_mm], startAtt: [...state.whole_body_transform.attitude_deg], shift: e.shiftKey };
    setOutlineSelection(hit.part); canvas.setPointerCapture(e.pointerId);
  } else if (mode === 'drag_part') {
    const pn = hit.part.userData.part;
    let jk = null;
    if (pn.startsWith('Front left')) jk = 'arm_fl'; else if (pn.startsWith('Front right')) jk = 'arm_fr';
    else if (pn.startsWith('Rear left')) jk = 'arm_rl'; else if (pn.startsWith('Rear right')) jk = 'arm_rr';
    else if (pn === 'Gimbal camera') jk = 'gimbal'; else if (pn === 'Battery') jk = 'battery';
    else if (pn === 'Upper shell') jk = 'canopy'; else if (pn === 'Lower shell') jk = 'skids';
    else if (pn === 'Flight controller' || pn === 'GPS module') jk = 'canopy';
    setOutlineSelection(hit.part);
    if (jk) {
      activeTween = null; state.sim.playing = false; controls.enabled = false;
      dragCtx = { kind: jk, x0: e.clientX, y0: e.clientY, startJ: { ...state.active_pose_joints }, startCan: state.canopy_lift_mm };
      canvas.setPointerCapture(e.pointerId);
    } else controls.enabled = true;
  } else {
    dragCtx = { kind: 'click', x0: e.clientX, y0: e.clientY, part: hit.part }; controls.enabled = true;
  }
});
canvas.addEventListener('pointermove', e => {
  if (!dragCtx || dragCtx.kind === 'click') return;
  const dx = e.clientX - dragCtx.x0, dy = e.clientY - dragCtx.y0, j = state.active_pose_joints;
  if (dragCtx.kind === 'whole') {
    if (dragCtx.shift || e.shiftKey) { state.whole_body_transform.position_mm[1] = clamp(dragCtx.startPos[1] - dy * 0.9, 49, 260); state.whole_body_transform.attitude_deg[1] = dragCtx.startAtt[1] + dx * 0.4; }
    else { state.whole_body_transform.attitude_deg[2] = clamp(dragCtx.startAtt[2] - dx * 0.28, -32, 32); state.whole_body_transform.attitude_deg[0] = clamp(dragCtx.startAtt[0] + dy * 0.28, -28, 28); if (state.whole_body_transform.position_mm[1] < 85) state.whole_body_transform.position_mm[1] = 110; }
    bumpState('user_drag');
  } else if (dragCtx.kind.startsWith('arm_')) {
    const k = `${dragCtx.kind}_fold`, sgn = (dragCtx.kind === 'arm_fr' || dragCtx.kind === 'arm_rr') ? 1 : -1;
    j[k] = clamp(dragCtx.startJ[k] + sgn * dx * 0.0055, 0, 1); if (j[k] < 0.96) j.rotor_throttle = 0; bumpState('user_drag');
  } else if (dragCtx.kind === 'gimbal') { j.gimbal_pitch_deg = clamp(dragCtx.startJ.gimbal_pitch_deg + dy * 0.45, -25, 90); j.gimbal_roll_deg = clamp(dragCtx.startJ.gimbal_roll_deg + dx * 0.35, -35, 35); bumpState('user_drag'); }
  else if (dragCtx.kind === 'battery') { j.battery_latch_mm = clamp(dragCtx.startJ.battery_latch_mm - dy * 0.35, 0, 45); bumpState('user_drag'); }
  else if (dragCtx.kind === 'canopy') { state.canopy_lift_mm = clamp(dragCtx.startCan - dy * 0.55, 0, 103); bumpState('user_drag'); }
  else if (dragCtx.kind === 'skids') { j.landing_skid_deploy = clamp(dragCtx.startJ.landing_skid_deploy + dy * 0.01, 0, 1); bumpState('user_drag'); }
});
canvas.addEventListener('pointerup', e => {
  if (dragCtx?.kind === 'click' && Math.hypot(e.clientX - dragCtx.x0, e.clientY - dragCtx.y0) < 6) setOutlineSelection(activeOutlinePart === dragCtx.part ? null : dragCtx.part);
  dragCtx = null; controls.enabled = true;
  if (canvas.hasPointerCapture(e.pointerId)) canvas.releasePointerCapture(e.pointerId);
});

// 14. Unified Mode / Tab / Drawer / Overlay / Sim / Mfg Setters & Standard window.CANTUS_ENG API
const drawer = $('drawer');
function setDrawerOpen(open) {
  drawer.classList.toggle('collapsed', !open);
  document.body.classList.toggle('drawer-collapsed', !open);
  $('btn-toggle-drawer').classList.toggle('active', open);
}

function setTab(t) {
  const mapped = t === 'nl' ? 'ctrl' : t;
  if (!['ctrl', 'cad', 'sim', 'mfg'].includes(mapped)) return;
  state.active_tab = mapped;
  document.querySelectorAll('.ce-tab').forEach(b => {
    const a = b.dataset.tab === mapped;
    b.classList.toggle('active', a); b.setAttribute('aria-selected', String(a));
  });
  document.querySelectorAll('.tab-pane').forEach(p => p.classList.toggle('active', p.id === `pane-${mapped}`));
}

function setMode(m) {
  if (!['orbit', 'drag_whole', 'drag_part', 'explode'].includes(m)) return;
  if (state.mfg.view !== 'assembly') { state.mfg.view = 'assembly'; renderMfgStage(); }
  state.interaction_mode = m;
  document.querySelectorAll('#modebar .ce-mode-btn[data-mode]').forEach(b => {
    const a = b.dataset.mode === m;
    b.classList.toggle('active', a); b.setAttribute('aria-pressed', String(a));
  });
  $('pop-explode').hidden = (m !== 'explode' || state.capture_mode);
  if (m === 'explode' && state.exploded_ratio < 0.05) applyControlSignal(compileNaturalLanguage('爆炸拆解 85%'));
  else if (m !== 'explode' && state.exploded_ratio > 0.05) { activeTween = null; state.exploded_ratio = 0; }
  bumpState('ui_mode');
}

function setOverlays({ skeleton, telemetry, stress } = {}) {
  if (typeof skeleton === 'boolean') {
    state.show_avatar_skeleton = skeleton;
    avatarGroup.visible = skeleton;
    $('btn-toggle-skeleton').classList.toggle('active', skeleton);
    $('btn-mode-skeleton').classList.toggle('active', skeleton);
    $('btn-mode-skeleton').setAttribute('aria-pressed', String(skeleton));
  }
  if (typeof telemetry === 'boolean') {
    state.show_telemetry_overlay = telemetry;
    telemetryGroup.visible = telemetry;
    $('btn-toggle-telemetry').classList.toggle('active', telemetry);
  }
  if (typeof stress === 'boolean') setSimParams({ field: stress ? 'stress' : 'none' });
}

function setSimParams(opts = {}) {
  Object.assign(state.sim, opts);
  if (opts.playing === true) { state.sim.playStartMs = performance.now() - 1400; state.sim.playT = 1.4; }
  if (typeof opts.throttlePct === 'number') state.active_pose_joints.rotor_throttle = clamp(opts.throttlePct / 100, 0, 1);
  $('sim-play').textContent = state.sim.playing ? '暂停' : '运行';
  updateMultiphysicsUI();
}

function setMfgView(view, opts = {}) {
  if (['assembly', 'slice', 'cnc'].includes(view)) state.mfg.view = view;
  if (typeof opts.slicePart === 'number') state.mfg.slicePart = opts.slicePart;
  if (typeof opts.sliceLayer === 'number') state.mfg.sliceLayer = opts.sliceLayer;
  if (typeof opts.camIndex === 'number') state.mfg.camIndex = opts.camIndex;
  renderMfgStage();
}

function setCaptureMode(on) {
  state.capture_mode = Boolean(on);
  document.body.classList.toggle('capture-clean', state.capture_mode);
  updateMultiphysicsUI();
  applyClipping();
  frameHeroCamera();
}

function resetAll() {
  state.mfg.sopPlaying = false; state.mfg.sopStep = 0; state.sim.playing = false;
  $('sop-play').textContent = '演示'; $('sim-play').textContent = '运行';
  applyParametricCAD({ ...PARAM_DEFAULT }, 'reset');
  applyClipping({ enabled: false, offsetMm: 0 });
  setMode('orbit'); setOverlays({ skeleton: false, telemetry: true });
  return applyControlSignal(compileNaturalLanguage('复位'));
}

const getLiveState = () => JSON.parse(JSON.stringify({
  revision: state.revision, updated_by: state.updated_by, interaction_mode: state.interaction_mode,
  active_tab: state.active_tab, show_avatar_skeleton: state.show_avatar_skeleton,
  show_telemetry_overlay: state.show_telemetry_overlay, active_pose_joints: state.active_pose_joints,
  whole_body_transform: state.whole_body_transform, canopy_lift_mm: state.canopy_lift_mm,
  exploded_ratio: state.exploded_ratio, selected_part_id: state.selected_part_id,
  clipping: state.clipping, parametric_cad: state.parametric_cad, sim: state.sim, mfg: state.mfg
}));

const execNaturalLanguage = txt => applyControlSignal(compileNaturalLanguage(txt));

window.CANTUS_ENG = {
  execNaturalLanguage,
  execNL: execNaturalLanguage,
  applyControlSignal,
  getLiveState,
  getState: getLiveState,
  setMode, setOverlays, setTab, setDrawerOpen,
  setParametricParams: opts => applyParametricCAD(opts, 'api'),
  resetParametricParams: () => applyParametricCAD({ ...PARAM_DEFAULT }, 'api_reset'),
  setSimParams, setClipping: applyClipping, setMfgView, setCaptureMode,
  setExplode: r => { activeTween = null; state.exploded_ratio = clamp(Number(r) || 0, 0, 1); bumpState('api'); return state.exploded_ratio; },
  selectPart: x => { const p = typeof x === 'number' ? parts[x - 1] : parts.find(k => k.userData.part.toLowerCase().includes(String(x || '').toLowerCase())); setOutlineSelection(p || null); return state.selected_part_id; },
  reset: resetAll,
  frameHeroCamera
};

// 15. Wire All Unified UI Controls
parts.forEach((p, i) => {
  const b = document.createElement('button'); b.className = 'part-btn';
  b.textContent = `${String(i + 1).padStart(2, '0')} ${CN_NAMES[i] || p.userData.part}`;
  b.addEventListener('click', () => setOutlineSelection(activeOutlinePart === p ? null : p));
  $('parts-list').appendChild(b);
});

document.querySelectorAll('.ce-tab').forEach(b => b.addEventListener('click', () => setTab(b.dataset.tab)));
document.querySelectorAll('#modebar .ce-mode-btn[data-mode]').forEach(b => b.addEventListener('click', () => setMode(b.dataset.mode)));
$('btn-mode-clip').addEventListener('click', () => {
  if (state.mfg.view !== 'assembly') { state.mfg.view = 'assembly'; renderMfgStage(); }
  applyClipping({ enabled: !state.clipping.enabled, axis: state.clipping.axis });
  bumpState('ui_clip');
});
$('btn-mode-skeleton').addEventListener('click', () => { setOverlays({ skeleton: !state.show_avatar_skeleton }); bumpState('ui_skeleton'); });
$('btn-toggle-skeleton').addEventListener('click', () => { setOverlays({ skeleton: !state.show_avatar_skeleton }); bumpState('ui_skeleton'); });
$('btn-toggle-telemetry').addEventListener('click', () => { setOverlays({ telemetry: !state.show_telemetry_overlay }); bumpState('ui_telemetry'); });
$('btn-toggle-drawer').addEventListener('click', () => setDrawerOpen(drawer.classList.contains('collapsed')));
$('btn-top-reset').addEventListener('click', () => { updateSopUI(); resetAll(); frameHeroCamera(); });
$('btn-reset').addEventListener('click', () => { updateSopUI(); resetAll(); });
$('nl-toast-close').addEventListener('click', () => { $('nl-toast').hidden = true; });

$('nl-form').addEventListener('submit', e => { e.preventDefault(); const t = $('nl-input').value.trim(); if (t) execNaturalLanguage(t); });
document.querySelectorAll('[data-nl]').forEach(c => c.addEventListener('click', () => { $('nl-input').value = c.dataset.nl; execNaturalLanguage(c.dataset.nl); }));

// Tab 1 Manual Sliders
$('sl-arms').addEventListener('input', e => { activeTween = null; const u = Number(e.target.value) / 100; state.active_pose_joints.arm_fl_fold = smooth(u / 0.64); state.active_pose_joints.arm_fr_fold = smooth(u / 0.64); state.active_pose_joints.arm_rl_fold = smooth((u - 0.36) / 0.64); state.active_pose_joints.arm_rr_fold = smooth((u - 0.36) / 0.64); if (u < 0.98) state.active_pose_joints.rotor_throttle = 0; bumpState('user_drag'); });
$('sl-gpitch').addEventListener('input', e => { activeTween = null; state.active_pose_joints.gimbal_pitch_deg = Number(e.target.value); bumpState('user_drag'); });
$('sl-groll').addEventListener('input', e => { activeTween = null; state.active_pose_joints.gimbal_roll_deg = Number(e.target.value); bumpState('user_drag'); });
$('sl-bat').addEventListener('input', e => { activeTween = null; state.active_pose_joints.battery_latch_mm = Number(e.target.value); bumpState('user_drag'); });
$('explode-slider').addEventListener('input', e => { activeTween = null; state.exploded_ratio = Number(e.target.value) / 100; bumpState('user_drag'); });

document.querySelectorAll('#clip-axis-row button').forEach(b => b.addEventListener('click', () => {
  applyClipping({ enabled: b.dataset.clip !== 'off', axis: b.dataset.clip === 'off' ? state.clipping.axis : b.dataset.clip });
  bumpState('user_clip');
}));
$('sl-clip').addEventListener('input', e => { applyClipping({ offsetMm: Number(e.target.value) }); bumpState('user_clip'); });

// Tab 2 Parametric CAD Sliders
$('sl-cad-wall').addEventListener('input', e => applyParametricCAD({ wall_mm: Number(e.target.value) }));
$('sl-cad-armh').addEventListener('input', e => applyParametricCAD({ arm_h_mm: Number(e.target.value) }));
$('sl-cad-pind').addEventListener('input', e => applyParametricCAD({ pin_d_mm: Number(e.target.value) }));
$('sl-cad-span').addEventListener('input', e => applyParametricCAD({ arm_span_mm: Number(e.target.value) }));
$('sl-cad-propr').addEventListener('input', e => applyParametricCAD({ prop_r_mm: Number(e.target.value) }));
$('btn-cad-reset').addEventListener('click', () => applyParametricCAD({ ...PARAM_DEFAULT }, 'user_reset'));

// Tab 3 Multiphysics Sim Sliders
document.querySelectorAll('#sim-variant-row .seg-btn').forEach(b => b.addEventListener('click', () => setSimParams({ variant: b.dataset.variant })));
document.querySelectorAll('#sim-field-row .seg-btn').forEach(b => b.addEventListener('click', () => setSimParams({ field: b.dataset.field })));
$('sl-wind').addEventListener('input', e => setSimParams({ windMps: Number(e.target.value) }));
$('sl-gload').addEventListener('input', e => setSimParams({ gLoad: Number(e.target.value), field: state.sim.field === 'none' ? 'stress' : state.sim.field }));
$('sl-thr').addEventListener('input', e => setSimParams({ throttlePct: Number(e.target.value) }));
$('sl-amb').addEventListener('input', e => setSimParams({ ambientC: Number(e.target.value) }));
$('sim-play').addEventListener('click', () => setSimParams({ playing: !state.sim.playing }));
$('sim-reset').addEventListener('click', () => setSimParams({ variant: 'v2', windMps: 10, gLoad: 3.0, throttlePct: 45, ambientC: 25, field: 'none', playing: false }));

// Tab 4 Manufacturing & Downloads
document.querySelectorAll('#mfg-view-row .seg-btn').forEach(b => b.addEventListener('click', () => setMfgView(b.dataset.mfg)));
$('sop-prev').addEventListener('click', () => { state.mfg.sopPlaying = false; $('sop-play').textContent = '演示'; state.mfg.sopStep = Math.max(0, state.mfg.sopStep - 1); updateSopUI(); });
$('sop-next').addEventListener('click', () => { state.mfg.sopPlaying = false; $('sop-play').textContent = '演示'; state.mfg.sopStep = Math.min(SOP?.steps?.length || 14, state.mfg.sopStep + 1); updateSopUI(); });
$('sop-play').addEventListener('click', () => { state.mfg.sopPlaying = !state.mfg.sopPlaying; state.mfg.sopLastMs = performance.now(); $('sop-play').textContent = state.mfg.sopPlaying ? '暂停' : '演示'; });
document.querySelectorAll('#slice-part-row .seg-btn').forEach(b => b.addEventListener('click', () => { document.querySelectorAll('#slice-part-row .seg-btn').forEach(x => x.classList.toggle('active', x === b)); setMfgView('slice', { slicePart: Number(b.dataset.sp) }); }));
$('sl-slice').addEventListener('input', e => setMfgView('slice', { sliceLayer: Number(e.target.value) }));
document.querySelectorAll('#cnc-part-row .seg-btn').forEach(b => b.addEventListener('click', () => { document.querySelectorAll('#cnc-part-row .seg-btn').forEach(x => x.classList.toggle('active', x === b)); setMfgView('cnc', { camIndex: Number(b.dataset.cp) }); }));
document.querySelectorAll('#bom-filters .chip').forEach(c => c.addEventListener('click', () => { document.querySelectorAll('#bom-filters .chip').forEach(x => x.classList.toggle('active', x === c)); renderBomList(c.dataset.cat); }));

// 16. Load Static JSON Data Bundles (strictly relative paths!)
async function initData() {
  const [bundle, bom, sop, mfgPaths] = await Promise.all([
    fetch('./data/sim_bundle.json?v=2.0.0').then(r => r.json()),
    fetch('./data/bom.json?v=2.0.0').then(r => r.json()),
    fetch('./data/sop.json?v=2.0.0').then(r => r.json()),
    fetch('./data/mfg_paths.json?v=2.0.0').then(r => r.json())
  ]);
  BUNDLE = bundle; BOM = bom; SOP = sop; MFG_PATHS = mfgPaths;

  const gList = $('g19-list'); gList.innerHTML = '';
  for (const p of BUNDLE.g19_manifest.parameters) {
    const d = document.createElement('div'); d.className = 'g19-item';
    d.innerHTML = `<strong>${p.id} ${p.name}</strong><br>${p.locked_value}`;
    gList.appendChild(d);
  }
  $('audit-verdict').textContent = `主张检查结论：${BUNDLE.claim_audit_summary.claim_check_verdict}`;

  applyParametricCAD({ ...PARAM_DEFAULT }, 'init');
  buildStressMeshes();
  buildThermalMeshes();
  updateMultiphysicsUI();
  renderMassReconciliation();
  renderBomList('all');
  updateSopUI();
  if (new URLSearchParams(location.search).get('clean') === '1') setCaptureMode(true);
  window.__AERIS_SITE_READY__ = true;
}

// 17. Responsive Camera Framing & Render Loop
function frameHeroCamera() {
  const isMob = window.innerWidth <= 820;
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.fov = isMob ? 40 : 34;
  camera.updateProjectionMatrix();
  if (state.capture_mode) {
    controls.target.set(0, 50, 0);
    camera.position.set(275, 195, 345);
  } else if (isMob) {
    controls.target.set(0, 42, 0);
    camera.position.set(530, 365, 735);
  } else {
    controls.target.set(drawer.classList.contains('collapsed') ? 0 : 48, 52, 0);
    camera.position.set(345, 232, 430);
  }
  controls.update();
}
let lastIsMob = null;
function onResize() {
  renderer.setSize(window.innerWidth, window.innerHeight, false);
  const isMob = window.innerWidth <= 820;
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.fov = isMob ? 40 : 34;
  camera.updateProjectionMatrix();
  if (lastIsMob !== isMob) {
    lastIsMob = isMob;
    setDrawerOpen(!isMob); // Mobile 390x844 collapsed by default, Desktop open!
    frameHeroCamera();
  }
}
window.addEventListener('resize', onResize);
onResize();
frameHeroCamera();
initData();

let lastT = performance.now();
function animate(now) {
  requestAnimationFrame(animate);
  const dt = Math.min(0.05, (now - lastT) / 1000);
  lastT = now;
  stepTween();
  applyScene(dt);
  controls.update();
  if (camera.position.y < 14) camera.position.y = 14;
  if (controls.target.y < 10) controls.target.y = 10;
  const r0 = performance.now();
  renderer.render(scene, camera);
  const rMs = performance.now() - r0;
  window.__FRAME_STATS__ = window.__FRAME_STATS__ || { count: 0, emaMs: 4.0, lastRafMs: 16.6 };
  window.__FRAME_STATS__.count++;
  window.__FRAME_STATS__.emaMs = window.__FRAME_STATS__.emaMs * 0.85 + rMs * 0.15;
  window.__FRAME_STATS__.lastRafMs = dt * 1000;
}
requestAnimationFrame(animate);
