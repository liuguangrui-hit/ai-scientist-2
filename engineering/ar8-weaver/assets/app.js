// AR-8 Weaver · Cantus Engineering & Multiphysics Simulation Platform (SOP v1.1)
// Unified 4-Module Pure-Static WebGL2 Platform on One Live Canvas

import * as THREE from './vendor/three.module.js';
import { GLTFLoader } from './vendor/GLTFLoader.js?v=1.1.0';
import { OrbitControls } from './vendor/OrbitControls.js?v=1.1.0';
import { RoomEnvironment } from './vendor/RoomEnvironment.js?v=1.1.0';
import { mergeGeometries } from './vendor/BufferGeometryUtils.js';
import {
  S_ENG, MM_PER_GLB, GLB_PER_MM, GEOM, LEG_CODES, SOCKET_AZ_DEG,
  DEG2RAD, RAD2DEG, clamp, minJerk,
  defaultBodyTransform, bodyTransformToEng, nominalFootInWorldGLB,
  computeLegFK, solveLegIK, computeNeutralStance,
  computeTelemetryMetrics, evaluateGaitPose,
} from './ik_engine.js?v=1.1.0';
import {
  QUICK_NL_PRESETS,
  EXTRA_PLATFORM_CHIPS,
  compileNaturalLanguage,
} from './nl_compiler.js?v=1.1.0';
import { createSimWorkbench } from './sim_panel.js?v=1.1.0';
import { createMfgWorkbench } from './mfg_panel.js?v=1.1.0';

// ============================================================================
// Constants & Camera Presets
// ============================================================================
const TAB_TITLES = Object.freeze({
  manip: 'A · 3D 实时操控与剖切',
  skeleton_nl: 'B · 24-DoF 骨架与指令台',
  sim: 'C · 多物理场仿真工作台',
  mfg: 'D · 制造、切片、刀路与装配',
});

const TAB_ALIASES = Object.freeze({
  A: 'manip', a: 'manip', manip: 'manip',
  B: 'skeleton_nl', b: 'skeleton_nl', skeleton_nl: 'skeleton_nl', skeleton: 'skeleton_nl', nl: 'skeleton_nl',
  C: 'sim', c: 'sim', sim: 'sim',
  D: 'mfg', d: 'mfg', mfg: 'mfg',
});

const CAMERA_PRESETS = Object.freeze({
  hero: { azDeg: 35, elDeg: 21, dist: 1.72, target: [0, 0.23, -0.07] },
  // Dedicated unobstructed chelicerae closeup squarely between L1 (-55°) and R1 (-125°)
  chelicerae: { azDeg: 0, elDeg: 8, dist: 0.56, target: [0, 0.20, 0.16] },
  top: { azDeg: 0, elDeg: 82, dist: 1.92, target: [0, 0.14, -0.09] },
  side: { azDeg: 90, elDeg: 11, dist: 1.76, target: [0, 0.23, -0.08] },
  abdomen: { azDeg: 146, elDeg: 43, dist: 0.88, target: [0, 0.30, -0.46] },
  fdm_plate: { azDeg: 34, elDeg: 38, dist: 1.68, target: [0, 0.08, 0] },
  cnc_stock: { azDeg: 38, elDeg: 34, dist: 1.48, target: [0, 0.12, 0] },
});

const MODE_HINTS = Object.freeze({
  orbit: '左键拖动旋转 · 滚轮缩放 · 右键平移 · 点击任意部位查看遥测',
  drag_whole: '拖拽机身平移位姿 · 拖拽顶部青色箭柄调高 · 按住 Alt 倾斜俯仰/横滚 · 空白处旋转',
  drag_part_ik: '拖拽任意青色足端球/步足或螯牙实时解算 3-DoF IK（32 mm 邻腿避碰）· 空白处旋转',
  explode: '拖动上方滑块 0–100% 连续拆解背甲、八足舵机、腹舱电池与主控 · 空白处旋转',
});

// Exact Google Turbo Colormap [0..1] -> [r, g, b]
function turboColorRGB(t) {
  const x = clamp(t, 0, 1);
  const r = clamp(0.13572138 + x * (4.61539260 + x * (-42.66032258 + x * (132.13108234 + x * (-152.94239396 + x * 59.28637943)))), 0, 1);
  const g = clamp(0.09140261 + x * (2.19418839 + x * (4.84296658 + x * (-14.18503333 + x * (4.27729857 + x * 2.82956604)))), 0, 1);
  const b = clamp(0.10667330 + x * (12.64194608 + x * (-60.58204836 + x * (110.36276771 + x * (-89.90310912 + x * 27.34824973)))), 0, 1);
  return [r, g, b];
}

// Mode-1 Buckling Displacement Amplitude Colormap [0..1] -> [r, g, b]
function buckleColorRGB(t) {
  const x = clamp(t, 0, 1);
  if (x < 0.35) {
    const u = x / 0.35;
    return [0.08 + 0.06 * u, 0.14 + 0.28 * u, 0.28 + 0.56 * u];
  }
  if (x < 0.70) {
    const u = (x - 0.35) / 0.35;
    return [0.14 + 0.78 * u, 0.42 + 0.34 * u, 0.84 - 0.58 * u];
  }
  const u = (x - 0.70) / 0.30;
  return [0.92 - 0.06 * u, 0.76 - 0.62 * u, 0.26 - 0.12 * u];
}

// ============================================================================
// DOM References
// ============================================================================
const $ = (id) => document.getElementById(id);
const canvas = $('gl-canvas');
const calloutSvg = $('callout-svg');
const loadingOverlay = $('loading-overlay');
const loadingStatus = $('loading-status');
const statePill = $('state-pill');
const modeHintEl = $('mode-hint');
const explodeBar = $('explode-bar');
const explodeSlider = $('explode-slider');
const explodeVal = $('explode-val');
const telemetryHud = $('telemetry-hud');
const controlPanel = $('control-panel');
const nlForm = $('nl-form');
const nlInput = $('nl-input');
const nlFeedback = $('nl-feedback');
const quickChipsEl = $('quick-chips');
const extraChipsEl = $('extra-chips');
const legMatrixEl = $('leg-matrix');
const bServoSummaryEl = $('b-servo-summary');
const feaCard = $('fea-card');
const jsonPreviewEl = $('json-preview');

// ============================================================================
// Three.js Scene, Renderer (localClippingEnabled = true), Studio Lighting
// ============================================================================
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(32, window.innerWidth / window.innerHeight, 0.02, 25);

const renderer = new THREE.WebGLRenderer({
  canvas,
  antialias: true,
  alpha: true,
  powerPreference: 'high-performance',
});
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
renderer.setSize(window.innerWidth, window.innerHeight, false);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.shadowMap.autoUpdate = false;
renderer.shadowMap.needsUpdate = true;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.04;
renderer.localClippingEnabled = true;

const pmrem = new THREE.PMREMGenerator(renderer);
const roomEnv = new RoomEnvironment();
scene.environment = pmrem.fromScene(roomEnv, 0.04).texture;
scene.environmentIntensity = 0.56;
roomEnv.dispose();
pmrem.dispose();

const keyLight = new THREE.DirectionalLight(0xfff7ec, 1.52);
keyLight.position.set(-1.65, 3.65, 1.85);
keyLight.castShadow = true;
keyLight.shadow['mapSize'].set(2048, 2048);
keyLight.shadow.camera.left = -1.35;
keyLight.shadow.camera.right = 1.35;
keyLight.shadow.camera.top = 1.35;
keyLight.shadow.camera.bottom = -1.35;
keyLight.shadow.camera.near = 0.4;
keyLight.shadow.camera.far = 9.0;
keyLight.shadow.bias = -0.00018;
keyLight.shadow.normalBias = 0.0018;
keyLight.shadow.radius = 2.6;
scene.add(keyLight);

const rimLight = new THREE.DirectionalLight(0xdbeaff, 0.66);
rimLight.position.set(1.6, 1.4, -2.8);
scene.add(rimLight);

const fillLight = new THREE.DirectionalLight(0xfff1e3, 0.35);
fillLight.position.set(2.2, 1.1, 1.6);
scene.add(fillLight);

scene.add(new THREE.HemisphereLight(0xfffcf6, 0xe7dfd2, 0.64));

// OrbitControls: strict floor clamp & distance bounds
const orbit = new OrbitControls(camera, renderer.domElement);
orbit.enableDamping = true;
orbit.dampingFactor = 0.085;
orbit.maxPolarAngle = Math.PI * 0.485;
orbit.minPolarAngle = 0.05;
orbit.minDistance = 0.35;
orbit.maxDistance = 4.5;
orbit.zoomSpeed = 1.1;
orbit.rotateSpeed = 0.85;
orbit.screenSpacePanning = false;

function clampOrbitTarget() {
  if (orbit.target.y < 0.05) orbit.target.y = 0.05;
  if (orbit.target.y > 1.2) orbit.target.y = 1.2;
}
orbit.addEventListener('change', clampOrbitTarget);

// ============================================================================
// Studio Floor, Shadow Catcher & Robot Stage Group (supports Slope Tilt!)
// ============================================================================
const floorShadow = new THREE.Mesh(
  new THREE.PlaneGeometry(14, 14),
  new THREE.ShadowMaterial({ color: 0x1e2433, opacity: 0.22, depthWrite: false })
);
floorShadow.rotation.x = -Math.PI / 2;
floorShadow.position.y = -0.0006;
floorShadow.receiveShadow = true;
scene.add(floorShadow);

const floorGridGroup = new THREE.Group();
floorGridGroup.position.y = 0.0006;
scene.add(floorGridGroup);

function buildDraftingFloor() {
  const pts = [];
  const half = 1.6, step = 0.2;
  for (let i = -8; i <= 8; i++) {
    const v = i * step;
    pts.push(v, 0, -half, v, 0, half);
    pts.push(-half, 0, v, half, 0, v);
  }
  const gridGeo = new THREE.BufferGeometry();
  gridGeo.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
  floorGridGroup.add(new THREE.LineSegments(
    gridGeo,
    new THREE.LineBasicMaterial({ color: 0x8d8677, transparent: true, opacity: 0.14, depthWrite: false })
  ));

  const rings = [
    { r: 0.28, op: 0.18, col: 0x7c7566 },
    { r: GEOM.SPAN, op: 0.30, col: 0x1b49b8 },
    { r: 0.85, op: 0.20, col: 0x7c7566 },
  ];
  for (const ring of rings) {
    const rPts = [];
    const segs = 128;
    for (let i = 0; i <= segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      rPts.push(new THREE.Vector3(Math.cos(a) * ring.r, 0, Math.sin(a) * ring.r));
    }
    floorGridGroup.add(new THREE.Line(
      new THREE.BufferGeometry().setFromPoints(rPts),
      new THREE.LineBasicMaterial({ color: ring.col, transparent: true, opacity: ring.op, depthWrite: false })
    ));
  }

  const tickPts = [];
  for (let i = 0; i < 72; i++) {
    const a = (i / 72) * Math.PI * 2;
    const len = (i % 6 === 0) ? 0.048 : (i % 3 === 0) ? 0.026 : 0.014;
    tickPts.push(
      Math.cos(a) * 0.85, 0, Math.sin(a) * 0.85,
      Math.cos(a) * (0.85 + len), 0, Math.sin(a) * (0.85 + len)
    );
  }
  const tickGeo = new THREE.BufferGeometry();
  tickGeo.setAttribute('position', new THREE.Float32BufferAttribute(tickPts, 3));
  floorGridGroup.add(new THREE.LineSegments(
    tickGeo,
    new THREE.LineBasicMaterial({ color: 0x6f685a, transparent: true, opacity: 0.26, depthWrite: false })
  ));
}
buildDraftingFloor();

// Robot Stage Group: holds robot + contact decals + overlays + slope/step terrain
const robotStageGroup = new THREE.Group();
robotStageGroup.name = 'Cantus_Robot_Stage';
scene.add(robotStageGroup);

// Dynamic 3D Slope Ramp Deck (visible when slope_deg > 0 in Module C)
const slopeDeckGroup = new THREE.Group();
slopeDeckGroup.visible = false;
{
  const deckGeo = new THREE.BoxGeometry(1.48, 0.036, 1.92);
  const deckMat = new THREE.MeshStandardMaterial({
    color: 0xe6e0d2,
    roughness: 0.72,
    metalness: 0.08,
  });
  const deckMesh = new THREE.Mesh(deckGeo, deckMat);
  deckMesh.position.set(0, -0.0185, 0);
  deckMesh.receiveShadow = true;

  const deckEdges = new THREE.LineSegments(
    new THREE.EdgesGeometry(deckGeo),
    new THREE.LineBasicMaterial({ color: 0x1b49b8, transparent: true, opacity: 0.55 })
  );
  deckEdges.position.copy(deckMesh.position);

  // Traction ribs across ramp surface
  const ribPts = [];
  for (let z = -0.88; z <= 0.88; z += 0.16) {
    ribPts.push(-0.72, 0.001, z, 0.72, 0.001, z);
  }
  const ribGeo = new THREE.BufferGeometry();
  ribGeo.setAttribute('position', new THREE.Float32BufferAttribute(ribPts, 3));
  const ribLines = new THREE.LineSegments(
    ribGeo,
    new THREE.LineBasicMaterial({ color: 0x0891b2, transparent: true, opacity: 0.36 })
  );
  slopeDeckGroup.add(deckMesh, deckEdges, ribLines);
}
robotStageGroup.add(slopeDeckGroup);

// Dynamic 3D 25 mm Stepped Staircase Terrain (visible for MC-03 25mm Steps)
const staircaseGroup = new THREE.Group();
staircaseGroup.visible = false;
{
  const stepH = 25 * GLB_PER_MM; // exact 25 mm physical step height
  const stepSpecs = [
    { z: 0.24, y: stepH * 0.5, h: stepH, d: 0.28 },
    { z: 0.52, y: stepH, h: stepH * 2, d: 0.28 },
    { z: 0.80, y: stepH * 1.5, h: stepH * 3, d: 0.28 },
  ];
  const stMat = new THREE.MeshPhysicalMaterial({
    color: 0x2563eb,
    transparent: true,
    opacity: 0.18,
    roughness: 0.28,
    metalness: 0.06,
    depthWrite: false,
  });
  const edgeMat = new THREE.LineBasicMaterial({ color: 0x1b49b8, transparent: true, opacity: 0.76 });
  for (const s of stepSpecs) {
    const g = new THREE.BoxGeometry(1.36, s.h, s.d);
    const m = new THREE.Mesh(g, stMat);
    m.position.set(0, s.y, s.z);
    const e = new THREE.LineSegments(new THREE.EdgesGeometry(g), edgeMat);
    e.position.copy(m.position);
    staircaseGroup.add(m, e);
  }
}
robotStageGroup.add(staircaseGroup);

// Single 25 mm Step Obstacle (for NL "抬高机身跨过前方障碍")
const obstacleGroup = new THREE.Group();
obstacleGroup.visible = false;
{
  const obsH = 25 * GLB_PER_MM;
  const obsGeo = new THREE.BoxGeometry(1.32, obsH, 0.14);
  const obsMesh = new THREE.Mesh(
    obsGeo,
    new THREE.MeshPhysicalMaterial({
      color: 0x2563eb, transparent: true, opacity: 0.20, roughness: 0.25, metalness: 0.05, depthWrite: false,
    })
  );
  obsMesh.position.set(0, obsH * 0.5, 0.16);
  const obsEdges = new THREE.LineSegments(
    new THREE.EdgesGeometry(obsGeo),
    new THREE.LineBasicMaterial({ color: 0x1b49b8, transparent: true, opacity: 0.72 })
  );
  obsEdges.position.copy(obsMesh.position);
  obstacleGroup.add(obsMesh, obsEdges);
}
robotStageGroup.add(obstacleGroup);

// Contact AO shadow decals
function makeContactShadowTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(64, 64, 2, 64, 64, 62);
  g.addColorStop(0, 'rgba(22, 26, 38, 0.82)');
  g.addColorStop(0.38, 'rgba(28, 32, 46, 0.34)');
  g.addColorStop(1, 'rgba(28, 32, 46, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  return new THREE.CanvasTexture(c);
}
const contactTex = makeContactShadowTexture();
const contactDecals = {};
for (const key of [...LEG_CODES, 'Thorax', 'Abdomen']) {
  const isFoot = LEG_CODES.includes(key);
  const mesh = new THREE.Mesh(
    new THREE.PlaneGeometry(1, 1),
    new THREE.MeshBasicMaterial({ map: contactTex, transparent: true, opacity: isFoot ? 0.32 : 0.20, depthWrite: false })
  );
  mesh.rotation.x = -Math.PI / 2;
  mesh.position.y = 0.0005;
  mesh.scale.setScalar(isFoot ? 0.088 : key === 'Thorax' ? 0.56 : 0.64);
  robotStageGroup.add(mesh);
  contactDecals[key] = mesh;
}

// ============================================================================
// Draggable Clipping Section Plane (THREE.Plane + Translucent Cyan Frame)
// ============================================================================
const sectionPlane = new THREE.Plane(new THREE.Vector3(-1, 0, 0), 0);
const sectionPlaneHelper = new THREE.Group();
sectionPlaneHelper.visible = false;
sectionPlaneHelper.renderOrder = 20;
const clipHandlePickables = [];

{
  const quadGeo = new THREE.PlaneGeometry(1.36, 0.88);
  const quadMesh = new THREE.Mesh(
    quadGeo,
    new THREE.MeshBasicMaterial({
      color: 0x06b6d4,
      transparent: true,
      opacity: 0.12,
      side: THREE.DoubleSide,
      depthWrite: false,
    })
  );
  const borderMesh = new THREE.LineSegments(
    new THREE.EdgesGeometry(quadGeo),
    new THREE.LineBasicMaterial({ color: 0x0891b2, transparent: true, opacity: 0.92 })
  );
  // Central draggable cyan grip ring
  const gripRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.055, 0.006, 12, 32),
    new THREE.MeshBasicMaterial({ color: 0x0891b2, transparent: true, opacity: 0.95, depthTest: false })
  );
  const gripCore = new THREE.Mesh(
    new THREE.SphereGeometry(0.022, 12, 12),
    new THREE.MeshBasicMaterial({ color: 0x1b49b8, transparent: true, opacity: 0.92, depthTest: false })
  );
  const gripHit = new THREE.Mesh(
    new THREE.SphereGeometry(0.075, 10, 10),
    new THREE.MeshBasicMaterial({ visible: false })
  );
  gripRing.userData.clipPlaneHandle = true;
  gripCore.userData.clipPlaneHandle = true;
  gripHit.userData.clipPlaneHandle = true;
  gripRing.renderOrder = 29;
  gripCore.renderOrder = 29;

  sectionPlaneHelper.add(quadMesh, borderMesh, gripRing, gripCore, gripHit);
  clipHandlePickables.push(gripHit);
}
robotStageGroup.add(sectionPlaneHelper);

const clippableMaterials = new Set();

function registerClippableMaterials(root) {
  root.traverse((o) => {
    if (!o.isMesh) return;
    const mats = Array.isArray(o.material) ? o.material : [o.material];
    for (const m of mats) {
      if (m) clippableMaterials.add(m);
    }
  });
}

// ============================================================================
// Platform Unified State
// ============================================================================
const neutralInit = computeNeutralStance(defaultBodyTransform());

const state = {
  ready: false,
  revision: 0,
  updated_by: 'init',
  active_tab: 'manip',          // 'manip' | 'skeleton_nl' | 'sim' | 'mfg'
  interaction_mode: 'orbit',    // 'orbit' | 'drag_whole' | 'drag_part_ik' | 'explode'
  mfg_preview_mode: 'robot',    // 'robot' | 'fdm' | 'cnc'
  show_avatar_skeleton: false,
  show_telemetry_overlay: true,
  show_stress_overlay: false,
  stress_field_mode: 'von_mises', // 'von_mises' | 'buckling'
  active_camera_preset: 'hero',
  selected_part_id: null,
  selected_leg: null,

  clip_plane: {
    enabled: false,
    axis: 'x',      // 'x' | 'y' | 'z'
    value: 0,       // -100 .. +100
    invert: false,
  },

  // Active kinematics state
  body: defaultBodyTransform(),
  joints: structuredClone(neutralInit.joints),
  pedicel_pitch_deg: 5.0,
  abdomen_bay_open: 0.0,
  chelicerae_deploy: 0.0,
  optics_extend: 0.0,
  exploded_ratio: 0.0,
  tether_deploy: 0.0,
  show_obstacle: false,

  // Active simulation & gait parameters
  gait_mode: 'static',
  gait_time: 0,
  gait_hz: 1.07,
  sim_slope_deg: 0,
  sim_payload_g: 400,
  sim_terrain: 'flat', // 'flat' | 'slope' | 'steps'
  gait_base_body: defaultBodyTransform(),
  phase_state: null,

  transition: null,
  camAnim: null,

  last_command: null,
  is_resetting: false,
  last_guard_msg: 'NOMINAL · 32mm CLEAR',
  last_guard_warn: false,
  telemetry: computeTelemetryMetrics(neutralInit.joints, defaultBodyTransform(), 5.0, null, 0, 0),

  fea: {
    source: 'CalculiX ccx 2.21 (C3D20R)',
    fieldMode: 'von_mises',
    max_von_mises_mpa: 4.89,
    allowable_mpa: 34.0,
    yield_strength_mpa: 68.0,
    buckling_sf: 118.07,
    sf_stress: 13.91,
    governing_part: 'Femur',
    critical_x_mm: 16.3,
    hotspot: 'Femur x=16.3mm',
    femur_profile: [0.28, 0.84, 1.0, 0.68, 0.48, 0.34, 0.24, 0.18],
    tibia_profile: [0.22, 0.76, 0.92, 0.58, 0.40, 0.28, 0.19, 0.14],
    per_leg_ratio: { L1: 1.0, L2: 0.94, L3: 0.66, L4: 0.69, R1: 0.91, R2: 0.65, R3: 0.65, R4: 0.75 },
  },
};

function bumpRevision(source) {
  state.revision += 1;
  state.updated_by = source;
}

// ============================================================================
// GLB Model Rig, Interior Bay Electronics & Independent Overlay Groups
// ============================================================================
let modelRoot = null;
const nodeMap = {};
const restPose = new Map();
const socketAzRuntime = { ...SOCKET_AZ_DEG };
const bayElectronicsGroup = new THREE.Group();
bayElectronicsGroup.name = 'Cantus_Abdomen_Bay_Electronics';

const skeletonGroup = new THREE.Group();
skeletonGroup.visible = false;
robotStageGroup.add(skeletonGroup);

const telemetry3DGroup = new THREE.Group();
telemetry3DGroup.visible = true;
robotStageGroup.add(telemetry3DGroup);

const ikHandlesGroup = new THREE.Group();
ikHandlesGroup.visible = false;
robotStageGroup.add(ikHandlesGroup);

const selectionGroup = new THREE.Group();
selectionGroup.visible = false;
robotStageGroup.add(selectionGroup);

const bodyLiftHandleGroup = new THREE.Group();
bodyLiftHandleGroup.visible = false;
robotStageGroup.add(bodyLiftHandleGroup);

const stressMeshes = [];
let stressHotspotRing = null;

function makeLabelTexture(lines, bgHex, fgHex, accentHex) {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 256;
  const ctx = c.getContext('2d');
  ctx.fillStyle = bgHex;
  ctx.fillRect(0, 0, 512, 256);
  ctx.strokeStyle = accentHex;
  ctx.lineWidth = 8;
  ctx.strokeRect(10, 10, 492, 236);
  ctx.fillStyle = accentHex;
  ctx.fillRect(10, 10, 492, 34);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 20px Consolas, monospace';
  ctx.fillText(lines[0] || '', 26, 34);
  ctx.fillStyle = fgHex;
  ctx.font = 'bold 28px Consolas, monospace';
  ctx.fillText(lines[1] || '', 26, 104);
  ctx.font = '20px Consolas, monospace';
  ctx.globalAlpha = 0.85;
  ctx.fillText(lines[2] || '', 26, 152);
  ctx.fillText(lines[3] || '', 26, 196);
  ctx.globalAlpha = 1;
  const tex = new THREE.CanvasTexture(c);
  tex.anisotropy = 4;
  return tex;
}

function buildAbdomenBayElectronics(pedicelNode) {
  bayElectronicsGroup.clear();

  const batGroup = new THREE.Group();
  batGroup.name = 'BatteryPack_3S_LiPo';
  batGroup.position.set(0, -0.008, -0.168);

  const batLabelTex = makeLabelTexture(
    ['CANTUS POWER CELL · FORE BAY', '3S LiPo 11.1V 2200mAh', '24.4 Wh · 25C DISCHARGE', 'BMS + XT60 + NTC MONITOR'],
    '#1b2434', '#f1f5f9', '#2563eb'
  );
  const batBodyMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.38, metalness: 0.35 });
  const batTopMat = new THREE.MeshStandardMaterial({ map: batLabelTex, roughness: 0.35, metalness: 0.15 });
  const batMesh = new THREE.Mesh(
    new THREE.BoxGeometry(0.118, 0.052, 0.082),
    [batBodyMat, batBodyMat, batTopMat, batBodyMat, batBodyMat, batBodyMat]
  );
  batMesh.castShadow = true;
  batMesh.receiveShadow = true;
  batMesh.userData.partTag = 'BatteryPack';
  batGroup.add(batMesh);

  const strap = new THREE.Mesh(
    new THREE.BoxGeometry(0.123, 0.055, 0.016),
    new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.28, metalness: 0.78 })
  );
  strap.userData.partTag = 'BatteryPack';
  batGroup.add(strap);

  const xt60 = new THREE.Mesh(
    new THREE.BoxGeometry(0.016, 0.014, 0.022),
    new THREE.MeshStandardMaterial({ color: 0xeab308, roughness: 0.35, metalness: 0.1 })
  );
  xt60.position.set(0.036, 0.018, 0.048);
  xt60.userData.partTag = 'BatteryPack';
  batGroup.add(xt60);

  const wireRed = new THREE.Mesh(
    new THREE.CylinderGeometry(0.0032, 0.0032, 0.044, 10),
    new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.45 })
  );
  wireRed.rotation.x = Math.PI / 2;
  wireRed.position.set(0.040, 0.018, 0.072);
  const wireBlk = new THREE.Mesh(
    new THREE.CylinderGeometry(0.0032, 0.0032, 0.044, 10),
    new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.5 })
  );
  wireBlk.rotation.x = Math.PI / 2;
  wireBlk.position.set(0.031, 0.018, 0.072);
  batGroup.add(wireRed, wireBlk);
  bayElectronicsGroup.add(batGroup);

  const mcuGroup = new THREE.Group();
  mcuGroup.name = 'MCUBoard_STM32H7_ESP32S3';
  mcuGroup.position.set(0, 0.014, -0.448);

  const pcbTex = makeLabelTexture(
    ['CANTUS CORE · AFT BAY', 'STM32H743 + ESP32-S3', '24-DoF RS-485 SERVO BUS HUB', 'IMU 1kHz · CAN-FD · BLE/WIFI'],
    '#0b3b2e', '#d1fae5', '#0d8a5e'
  );
  const pcbSideMat = new THREE.MeshStandardMaterial({ color: 0x064e3b, roughness: 0.42, metalness: 0.2 });
  const pcbTopMat = new THREE.MeshStandardMaterial({ map: pcbTex, roughness: 0.36, metalness: 0.18 });
  const pcbMesh = new THREE.Mesh(
    new THREE.BoxGeometry(0.128, 0.010, 0.080),
    [pcbSideMat, pcbSideMat, pcbTopMat, pcbSideMat, pcbSideMat, pcbSideMat]
  );
  pcbMesh.castShadow = true;
  pcbMesh.receiveShadow = true;
  pcbMesh.userData.partTag = 'MCUBoard';
  mcuGroup.add(pcbMesh);

  const stmChip = new THREE.Mesh(
    new THREE.BoxGeometry(0.028, 0.007, 0.028),
    new THREE.MeshStandardMaterial({ color: 0x181c24, roughness: 0.35, metalness: 0.25 })
  );
  stmChip.position.set(-0.026, 0.008, -0.006);
  stmChip.userData.partTag = 'MCUBoard';
  mcuGroup.add(stmChip);

  const espCan = new THREE.Mesh(
    new THREE.BoxGeometry(0.026, 0.008, 0.032),
    new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.22, metalness: 0.88 })
  );
  espCan.position.set(0.028, 0.009, -0.006);
  espCan.userData.partTag = 'MCUBoard';
  mcuGroup.add(espCan);

  const hdrMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.4, metalness: 0.1 });
  for (let i = 0; i < 4; i++) {
    const hdr = new THREE.Mesh(new THREE.BoxGeometry(0.020, 0.012, 0.012), hdrMat);
    hdr.position.set(-0.042 + i * 0.028, 0.010, 0.029);
    hdr.userData.partTag = 'MCUBoard';
    mcuGroup.add(hdr);
  }

  const brassMat = new THREE.MeshStandardMaterial({ color: 0xd9a441, roughness: 0.28, metalness: 0.85 });
  for (const sx of [-0.056, 0.056]) {
    for (const sz of [-0.032, 0.032]) {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.0035, 0.0035, 0.030, 10), brassMat);
      post.position.set(sx, -0.018, sz);
      mcuGroup.add(post);
    }
  }

  const ledOk = new THREE.Mesh(new THREE.SphereGeometry(0.0036, 10, 10), new THREE.MeshBasicMaterial({ color: 0x10b981 }));
  ledOk.position.set(-0.050, 0.008, -0.028);
  const ledBus = new THREE.Mesh(new THREE.SphereGeometry(0.0036, 10, 10), new THREE.MeshBasicMaterial({ color: 0x06b6d4 }));
  ledBus.position.set(-0.038, 0.008, -0.028);
  ledBus.name = 'MCU_LED_BUS';
  mcuGroup.add(ledOk, ledBus);

  bayElectronicsGroup.add(mcuGroup);
  pedicelNode.add(bayElectronicsGroup);
  registerClippableMaterials(bayElectronicsGroup);
}

// ============================================================================
// FEA Von Mises Stress & Mode-1 Buckling Heatmap Sleeves
// ============================================================================
function buildStressSleeves() {
  for (const m of stressMeshes) m.removeFromParent();
  stressMeshes.length = 0;

  const isBuckle = state.stress_field_mode === 'buckling';
  const colorFn = isBuckle ? buckleColorRGB : turboColorRGB;

  const makeStrutSleeve = (length, width, height, startX, endX, profile) => {
    const segX = 36;
    const geo = new THREE.BoxGeometry(endX - startX, height, width, segX, 2, 2);
    geo.translate(0.5 * (startX + endX), 0, 0);
    const pos = geo.attributes.position;
    const colors = new Float32Array(pos.count * 3);
    for (let i = 0; i < pos.count; i++) {
      const vx = pos.getX(i);
      const vy = pos.getY(i);
      const u = clamp(vx / length, 0, 1);
      const idxF = u * (profile.length - 1);
      const i0 = Math.floor(idxF);
      const i1 = Math.min(profile.length - 1, i0 + 1);
      const f = idxF - i0;
      const baseVal = profile[i0] * (1 - f) + profile[i1] * f;
      const fiberBoost = isBuckle ? 1.0 : (0.88 + 0.16 * Math.abs(vy / (height * 0.5)));
      const norm = clamp(baseVal * fiberBoost, 0.08, 1.0);
      const [r, g, b] = colorFn(norm);
      colors[i * 3] = r;
      colors[i * 3 + 1] = g;
      colors[i * 3 + 2] = b;
    }
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    const mat = new THREE.MeshBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.84,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -2,
      polygonOffsetUnits: -2,
      clippingPlanes: state.clip_plane.enabled ? [sectionPlane] : [],
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.visible = state.show_stress_overlay;
    mesh.renderOrder = 8;
    return mesh;
  };

  for (const code of LEG_CODES) {
    const lr = clamp(state.fea.per_leg_ratio?.[code] ?? 1.0, 0.25, 1.25);
    const femProf = [];
    for (const v of state.fea.femur_profile) femProf.push(clamp(v * lr, 0, 1));
    const tibProf = [];
    for (const v of state.fea.tibia_profile) tibProf.push(clamp(v * lr, 0, 1));

    const femNode = nodeMap[`Femur.${code}`];
    if (femNode) {
      const s = makeStrutSleeve(GEOM.L1, 0.052, 0.049, 0.022, GEOM.L1 - 0.022, femProf);
      s.name = `FEA_Femur_${code}`;
      femNode.add(s);
      stressMeshes.push(s);
    }
    const tibNode = nodeMap[`Tibia.${code}`];
    if (tibNode) {
      const s = makeStrutSleeve(GEOM.L2, 0.045, 0.044, 0.026, GEOM.L2 - 0.016, tibProf);
      s.name = `FEA_Tibia_${code}`;
      tibNode.add(s);
      stressMeshes.push(s);
    }
  }

  if (stressHotspotRing) stressHotspotRing.removeFromParent();
  stressHotspotRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.038, 0.004, 12, 36),
    new THREE.MeshBasicMaterial({
      color: isBuckle ? 0xf59e0b : 0xdc2626,
      transparent: true,
      opacity: 0.92,
      depthTest: false,
    })
  );
  stressHotspotRing.visible = state.show_stress_overlay;
  stressHotspotRing.renderOrder = 25;
  scene.add(stressHotspotRing);
}

function updateFEACardDOM() {
  const maxMpa = state.fea.max_von_mises_mpa;
  const allowMpa = state.fea.allowable_mpa || 34.0;
  $('fea-source').textContent = state.stress_field_mode === 'buckling' ? 'MODE-1 BUCKLING' : 'CALCULIX C3D20R';
  $('fea-mid-tick').textContent = `${(maxMpa * 0.5).toFixed(2)} MPa`;
  $('fea-max-tick').textContent = `Peak ${maxMpa.toFixed(2)} MPa`;
  const noteEl = $('fea-scale-note');
  if (noteEl) {
    noteEl.textContent = state.stress_field_mode === 'buckling'
      ? `Mode-1 屈曲模态振幅 · SF = ${state.fea.buckling_sf.toFixed(1)} (门槛 ≥ 2.0)`
      : `0 MPa → Peak (${maxMpa.toFixed(2)} MPa) | Allowable ${allowMpa.toFixed(1)} MPa`;
  }
  $('fea-peak-val').textContent = `${maxMpa.toFixed(2)} MPa`;
  $('fea-sf-val').textContent = `SF ${state.fea.buckling_sf.toFixed(1)}`;
  $('fea-hotspot-val').textContent = state.fea.hotspot;
}

// ============================================================================
// 24-DoF Skeleton Avatar Wireframe & Collision Proxy Capsules
// ============================================================================
const skelBones = {};
const skelCapsules = {};
const skelJoints = {};

function buildSkeletonAvatar() {
  skeletonGroup.clear();
  const boneMat = new THREE.MeshBasicMaterial({ color: 0x0ea5e9, transparent: true, opacity: 0.90, depthTest: false });
  const spineMat = new THREE.MeshBasicMaterial({ color: 0x1b49b8, transparent: true, opacity: 0.92, depthTest: false });
  const jointMat = new THREE.MeshBasicMaterial({ color: 0x2563eb, transparent: true, opacity: 0.95, depthTest: false });
  const axisMat = new THREE.MeshBasicMaterial({ color: 0xf59e0b, transparent: true, opacity: 0.92, depthTest: false });
  const capMat = new THREE.MeshBasicMaterial({ color: 0x0891b2, wireframe: true, transparent: true, opacity: 0.24 });

  const makeCylinderSeg = (radius, mat) => {
    const m = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, 1, 8), mat);
    m.renderOrder = 21;
    skeletonGroup.add(m);
    return m;
  };
  const makeJointRing = (r) => {
    const g = new THREE.Group();
    const sphere = new THREE.Mesh(new THREE.SphereGeometry(r, 10, 10), jointMat);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(r * 1.7, r * 0.22, 8, 20), axisMat);
    sphere.renderOrder = 22;
    ring.renderOrder = 22;
    g.add(sphere, ring);
    skeletonGroup.add(g);
    return g;
  };
  const makeCapsule = (r, len) => {
    const m = new THREE.Mesh(new THREE.CapsuleGeometry(r, Math.max(0.01, len - 2 * r), 4, 10), capMat);
    m.renderOrder = 10;
    skeletonGroup.add(m);
    return m;
  };

  for (const code of LEG_CODES) {
    skelBones[code] = {
      coxa: makeCylinderSeg(0.007, spineMat),
      femur: makeCylinderSeg(0.0065, boneMat),
      tibia: makeCylinderSeg(0.0055, boneMat),
      foot: makeCylinderSeg(0.0045, boneMat),
    };
    skelJoints[code] = {
      hip: makeJointRing(0.013),
      knee: makeJointRing(0.013),
      ankle: makeJointRing(0.010),
      foot: makeJointRing(0.008),
    };
    skelCapsules[code] = {
      femur: makeCapsule(0.036, GEOM.L1),
      tibia: makeCapsule(0.030, GEOM.L2),
    };
  }
  skelBones.spine = makeCylinderSeg(0.010, spineMat);
  skelJoints.pedicel = makeJointRing(0.016);
  skelCapsules.thorax = makeCapsule(0.155, 0.22);
  skelCapsules.abdomen = makeCapsule(0.175, 0.44);
}

const _vA = new THREE.Vector3();
const _vB = new THREE.Vector3();
const _vDir = new THREE.Vector3();
const _vMid = new THREE.Vector3();
const _upY = new THREE.Vector3(0, 1, 0);
const _quatTmp = new THREE.Quaternion();

function alignSegment(mesh, pA, pB, scaleLength = true) {
  _vA.set(pA[0], pA[1], pA[2]);
  _vB.set(pB[0], pB[1], pB[2]);
  _vDir.subVectors(_vB, _vA);
  const len = _vDir.length();
  if (len < 1e-5) return;
  _vMid.addVectors(_vA, _vB).multiplyScalar(0.5);
  mesh.position.copy(_vMid);
  _vDir.divideScalar(len);
  _quatTmp.setFromUnitVectors(_upY, _vDir);
  mesh.quaternion.copy(_quatTmp);
  if (scaleLength) mesh.scale.set(1, len, 1);
}

function updateSkeletonAvatar() {
  if (!state.show_avatar_skeleton || !state.ready) return;
  const tArr = [state.body.x_glb, state.body.y_glb, state.body.z_glb];

  for (const code of LEG_CODES) {
    const fk = state.telemetry.fks[code];
    alignSegment(skelBones[code].coxa, tArr, fk.hip, true);
    alignSegment(skelBones[code].femur, fk.hip, fk.knee, true);
    alignSegment(skelBones[code].tibia, fk.knee, fk.ankle, true);
    alignSegment(skelBones[code].foot, fk.ankle, fk.foot, true);

    skelJoints[code].hip.position.set(...fk.hip);
    skelJoints[code].knee.position.set(...fk.knee);
    skelJoints[code].ankle.position.set(...fk.ankle);
    skelJoints[code].foot.position.set(...fk.foot);

    alignSegment(skelCapsules[code].femur, fk.hip, fk.knee, false);
    alignSegment(skelCapsules[code].tibia, fk.knee, fk.ankle, false);
  }

  const pedWorld = new THREE.Vector3();
  const abdWorld = new THREE.Vector3(0, 0, -0.31);
  nodeMap['Pedicel'].getWorldPosition(pedWorld);
  nodeMap['Pedicel'].localToWorld(abdWorld);
  robotStageGroup.worldToLocal(pedWorld);
  robotStageGroup.worldToLocal(abdWorld);

  alignSegment(skelBones.spine, tArr, [abdWorld.x, abdWorld.y, abdWorld.z], true);
  skelJoints.pedicel.position.copy(pedWorld);
  skelCapsules.thorax.position.set(...tArr);
  skelCapsules.abdomen.position.copy(abdWorld);
  skelCapsules.abdomen.rotation.set(Math.PI / 2 + state.pedicel_pitch_deg * DEG2RAD, 0, 0);
}

// ============================================================================
// 3D Telemetry Overlay (Support Polygon + CoM Projection + Stability Margin)
// ============================================================================
let supportFillMesh = null;
let supportBorderLine = null;
let comPlumbLine = null;
let comMarginLine = null;
let comCrosshair = null;
let comSphere3D = null;
const footContactRings = {};

function buildTelemetry3DOverlay() {
  telemetry3DGroup.clear();

  supportFillMesh = new THREE.Mesh(
    new THREE.BufferGeometry(),
    new THREE.MeshBasicMaterial({ color: 0x10b981, transparent: true, opacity: 0.14, side: THREE.DoubleSide, depthWrite: false })
  );
  supportFillMesh.position.y = 0.0022;
  supportFillMesh.renderOrder = 4;
  telemetry3DGroup.add(supportFillMesh);

  supportBorderLine = new THREE.LineLoop(
    new THREE.BufferGeometry(),
    new THREE.LineBasicMaterial({ color: 0x059669, transparent: true, opacity: 0.88 })
  );
  supportBorderLine.position.y = 0.0028;
  supportBorderLine.renderOrder = 5;
  telemetry3DGroup.add(supportBorderLine);

  const fRingGeo = new THREE.RingGeometry(0.022, 0.032, 24);
  fRingGeo.rotateX(-Math.PI / 2);
  for (const code of LEG_CODES) {
    const r = new THREE.Mesh(
      fRingGeo,
      new THREE.MeshBasicMaterial({ color: 0x0d8a5e, transparent: true, opacity: 0.78, side: THREE.DoubleSide, depthWrite: false })
    );
    r.position.y = 0.003;
    r.renderOrder = 5;
    telemetry3DGroup.add(r);
    footContactRings[code] = r;
  }

  comSphere3D = new THREE.Mesh(
    new THREE.SphereGeometry(0.016, 14, 14),
    new THREE.MeshBasicMaterial({ color: 0x1b49b8, depthTest: false, transparent: true, opacity: 0.85 })
  );
  comSphere3D.renderOrder = 24;
  telemetry3DGroup.add(comSphere3D);

  comPlumbLine = new THREE.Line(
    new THREE.BufferGeometry(),
    new THREE.LineBasicMaterial({ color: 0x1b49b8, transparent: true, opacity: 0.78 })
  );
  comPlumbLine.renderOrder = 12;
  telemetry3DGroup.add(comPlumbLine);

  comMarginLine = new THREE.Line(
    new THREE.BufferGeometry(),
    new THREE.LineBasicMaterial({ color: 0xd97706, transparent: true, opacity: 0.90 })
  );
  comMarginLine.renderOrder = 12;
  telemetry3DGroup.add(comMarginLine);

  comCrosshair = new THREE.Group();
  const cRing = new THREE.Mesh(
    new THREE.RingGeometry(0.024, 0.032, 28),
    new THREE.MeshBasicMaterial({ color: 0x1b49b8, side: THREE.DoubleSide, transparent: true, opacity: 0.92, depthWrite: false })
  );
  cRing.rotation.x = -Math.PI / 2;
  const crossPts = new Float32Array([-0.045, 0, 0, 0.045, 0, 0, 0, 0, -0.045, 0, 0, 0.045]);
  const crossGeo = new THREE.BufferGeometry();
  crossGeo.setAttribute('position', new THREE.BufferAttribute(crossPts, 3));
  comCrosshair.add(cRing, new THREE.LineSegments(crossGeo, new THREE.LineBasicMaterial({ color: 0x1b49b8 })));
  comCrosshair.position.y = 0.004;
  comCrosshair.renderOrder = 14;
  telemetry3DGroup.add(comCrosshair);
}

function updateTelemetry3DOverlay() {
  telemetry3DGroup.visible = state.show_telemetry_overlay && state.mfg_preview_mode === 'robot';
  if (!telemetry3DGroup.visible) return;

  const tel = state.telemetry;
  const hull = tel.hull;
  const margin = tel.support_margin_mm;
  const colHex = margin >= 25 ? 0x0d8a5e : margin >= 5 ? 0xd97706 : 0xdc2626;
  const fillHex = margin >= 25 ? 0x10b981 : margin >= 5 ? 0xf59e0b : 0xef4444;

  supportFillMesh.material.color.setHex(fillHex);
  supportBorderLine.material.color.setHex(colHex);

  if (hull.length >= 3) {
    const triVerts = [];
    for (let i = 1; i < hull.length - 1; i++) {
      triVerts.push(hull[0].x, 0, hull[0].z, hull[i].x, 0, hull[i].z, hull[i + 1].x, 0, hull[i + 1].z);
    }
    supportFillMesh.geometry.dispose();
    supportFillMesh.geometry = new THREE.BufferGeometry();
    supportFillMesh.geometry.setAttribute('position', new THREE.Float32BufferAttribute(triVerts, 3));
    supportFillMesh.visible = true;

    const borderVerts = [];
    for (const p of hull) borderVerts.push(p.x, 0, p.z);
    supportBorderLine.geometry.dispose();
    supportBorderLine.geometry = new THREE.BufferGeometry();
    supportBorderLine.geometry.setAttribute('position', new THREE.Float32BufferAttribute(borderVerts, 3));
    supportBorderLine.visible = true;
  } else {
    supportFillMesh.visible = false;
    supportBorderLine.visible = false;
  }

  for (const code of LEG_CODES) {
    const r = footContactRings[code];
    const fk = tel.fks[code];
    r.visible = tel.grounded[code];
    if (r.visible) {
      r.position.set(fk.foot[0], 0.0032, fk.foot[2]);
      r.material.color.setHex(colHex);
    }
  }

  const com = tel.comWorldGLB;
  const projZ = tel.com_projection_mm[1] * GLB_PER_MM;
  comSphere3D.position.set(com[0], com[1], com[2]);
  comCrosshair.position.set(com[0], 0.004, projZ);

  comPlumbLine.geometry.dispose();
  comPlumbLine.geometry = new THREE.BufferGeometry().setFromPoints([
    new THREE.Vector3(com[0], com[1], com[2]),
    new THREE.Vector3(com[0], 0.004, projZ),
  ]);

  if (tel.nearestEdgeGLB) {
    comMarginLine.geometry.dispose();
    comMarginLine.geometry = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(com[0], 0.0045, projZ),
      new THREE.Vector3(tel.nearestEdgeGLB[0], 0.0045, tel.nearestEdgeGLB[1]),
    ]);
    comMarginLine.material.color.setHex(colHex);
    comMarginLine.visible = true;
  } else {
    comMarginLine.visible = false;
  }
}

// ============================================================================
// Non-Tinting Selection Reticle, IK Grab Handles & Body Lift Arrow
// ============================================================================
const ikHandleMeshes = {};
const ikPickables = [];

function buildInteractiveHandles() {
  ikHandlesGroup.clear();
  ikPickables.length = 0;

  const orbGeo = new THREE.SphereGeometry(0.020, 16, 16);
  const ringGeo = new THREE.TorusGeometry(0.032, 0.0032, 10, 28);

  for (const key of [...LEG_CODES, 'Mandible.L', 'Mandible.R']) {
    const isFang = key.startsWith('Mandible');
    const g = new THREE.Group();
    const orb = new THREE.Mesh(
      orbGeo,
      new THREE.MeshBasicMaterial({ color: isFang ? 0xf59e0b : 0x06b6d4, transparent: true, opacity: 0.55, depthTest: false })
    );
    const ring = new THREE.Mesh(
      ringGeo,
      new THREE.MeshBasicMaterial({ color: isFang ? 0xd97706 : 0x1b49b8, transparent: true, opacity: 0.92, depthTest: false })
    );
    ring.rotation.x = Math.PI / 2;
    orb.renderOrder = 26;
    ring.renderOrder = 26;
    orb.userData.ikHandle = key;
    ring.userData.ikHandle = key;

    const hitSphere = new THREE.Mesh(
      new THREE.SphereGeometry(0.044, 10, 10),
      new THREE.MeshBasicMaterial({ visible: false })
    );
    hitSphere.userData.ikHandle = key;
    g.add(orb, ring, hitSphere);
    ikHandlesGroup.add(g);
    ikHandleMeshes[key] = g;
    ikPickables.push(hitSphere);
  }

  selectionGroup.clear();
  const selInner = new THREE.Mesh(
    new THREE.TorusGeometry(0.042, 0.0032, 10, 36),
    new THREE.MeshBasicMaterial({ color: 0x1b49b8, transparent: true, opacity: 0.95, depthTest: false })
  );
  const selOuter = new THREE.Mesh(
    new THREE.TorusGeometry(0.058, 0.0022, 10, 36),
    new THREE.MeshBasicMaterial({ color: 0x06b6d4, transparent: true, opacity: 0.85, depthTest: false })
  );
  selInner.rotation.x = Math.PI / 2;
  selOuter.rotation.x = Math.PI / 2;
  selInner.renderOrder = 28;
  selOuter.renderOrder = 28;
  selectionGroup.add(selInner, selOuter);
  selectionGroup.userData.inner = selInner;
  selectionGroup.userData.outer = selOuter;

  bodyLiftHandleGroup.clear();
  const shaft = new THREE.Mesh(
    new THREE.CylinderGeometry(0.005, 0.005, 0.14, 12),
    new THREE.MeshBasicMaterial({ color: 0x06b6d4, transparent: true, opacity: 0.88, depthTest: false })
  );
  shaft.position.y = 0.07;
  const coneUp = new THREE.Mesh(
    new THREE.ConeGeometry(0.017, 0.042, 14),
    new THREE.MeshBasicMaterial({ color: 0x1b49b8, transparent: true, opacity: 0.92, depthTest: false })
  );
  coneUp.position.y = 0.15;
  const hitCyl = new THREE.Mesh(
    new THREE.CylinderGeometry(0.048, 0.048, 0.22, 10),
    new THREE.MeshBasicMaterial({ visible: false })
  );
  hitCyl.position.y = 0.09;
  hitCyl.userData.bodyLiftHandle = true;
  shaft.userData.bodyLiftHandle = true;
  coneUp.userData.bodyLiftHandle = true;
  shaft.renderOrder = 27;
  coneUp.renderOrder = 27;
  bodyLiftHandleGroup.add(shaft, coneUp, hitCyl);
}
buildInteractiveHandles();

// ============================================================================
// Clipping Section Plane Controller
// ============================================================================
const CLIP_RANGES = Object.freeze({
  x: [-0.65, 0.65],
  y: [0.02, 0.54],
  z: [-0.76, 0.52],
});

function syncClipPlane() {
  const cp = state.clip_plane;
  const [lo, hi] = CLIP_RANGES[cp.axis] || CLIP_RANGES.x;
  const u = (clamp(cp.value, -100, 100) + 100) / 200;
  const coord = lo + (hi - lo) * u;
  const sign = cp.invert ? 1 : -1;

  // Plane defined in robotStageGroup local space, then transformed to world space
  const localNormal = new THREE.Vector3(
    cp.axis === 'x' ? sign : 0,
    cp.axis === 'y' ? sign : 0,
    cp.axis === 'z' ? sign : 0
  );
  const localPoint = new THREE.Vector3(
    cp.axis === 'x' ? coord : 0,
    cp.axis === 'y' ? coord : 0.24,
    cp.axis === 'z' ? coord : -0.08
  );

  sectionPlaneHelper.visible = cp.enabled && state.mfg_preview_mode === 'robot';
  sectionPlaneHelper.position.copy(localPoint);
  if (cp.axis === 'x') sectionPlaneHelper.rotation.set(0, Math.PI / 2, 0);
  else if (cp.axis === 'y') sectionPlaneHelper.rotation.set(Math.PI / 2, 0, 0);
  else sectionPlaneHelper.rotation.set(0, 0, 0);

  // Transform plane to world space so Three.js local clipping honors slope tilt cleanly
  robotStageGroup.updateMatrixWorld(true);
  const worldPlane = new THREE.Plane().setFromNormalAndCoplanarPoint(localNormal, localPoint);
  worldPlane.applyMatrix4(robotStageGroup.matrixWorld);
  sectionPlane.copy(worldPlane);

  const planesArg = cp.enabled ? [sectionPlane] : [];
  for (const mat of clippableMaterials) {
    const changed = (mat.clippingPlanes?.length || 0) !== planesArg.length;
    mat.clippingPlanes = planesArg;
    mat.clipShadows = cp.enabled;
    if (changed) mat.needsUpdate = true;
  }
  for (const sm of stressMeshes) {
    if (sm.material) {
      const changed = (sm.material.clippingPlanes?.length || 0) !== planesArg.length;
      sm.material.clippingPlanes = planesArg;
      if (changed) sm.material.needsUpdate = true;
    }
  }

  // Sync Module A DOM controls
  const btn = $('btn-clip-toggle');
  if (btn) {
    btn.classList.toggle('active', cp.enabled);
    btn.setAttribute('aria-pressed', String(cp.enabled));
    btn.textContent = cp.enabled ? '已开启' : '关闭中';
  }
  document.querySelectorAll('[data-clip-axis]').forEach((b) => {
    b.classList.toggle('active', b.dataset.clipAxis === cp.axis);
  });
  const sl = $('clip-slider');
  const ro = $('clip-val-readout');
  if (sl) sl.value = String(Math.round(cp.value));
  if (ro) ro.textContent = `${cp.value >= 0 ? '+' : ''}${Math.round(cp.value)}%`;
}

function setClipPlane(opts = {}) {
  if (opts.enabled !== undefined) state.clip_plane.enabled = !!opts.enabled;
  if (opts.axis && ['x', 'y', 'z'].includes(String(opts.axis).toLowerCase())) {
    state.clip_plane.axis = String(opts.axis).toLowerCase();
  }
  if (Number.isFinite(Number(opts.value))) {
    state.clip_plane.value = clamp(Number(opts.value), -100, 100);
  }
  if (opts.invert !== undefined) state.clip_plane.invert = !!opts.invert;
  bumpRevision('clip_plane');
  syncClipPlane();
  updateControlUIState();
  return { ...state.clip_plane };
}

// ============================================================================
// Apply Kinematics + Auxiliary Actuators + Explode Offsets to GLB Nodes
// ============================================================================
function captureRestPose(root) {
  root.traverse((o) => {
    const name = o.userData?.name || o.name;
    if (name) nodeMap[name] = o;
    restPose.set(o, {
      pos: o.position.clone(),
      quat: o.quaternion.clone(),
      scale: o.scale.clone(),
    });
  });

  const eulerTmp = new THREE.Euler(0, 0, 0, 'YXZ');
  for (const code of LEG_CODES) {
    const sock = nodeMap[`Socket.${code}`];
    if (sock) {
      eulerTmp.setFromQuaternion(sock.quaternion, 'YXZ');
      socketAzRuntime[code] = +(eulerTmp.y * RAD2DEG).toFixed(2);
    }
  }
}

function applyRigToGLB(nowSec) {
  if (!state.ready) return;

  // Apply dynamic slope deck tilt when in slope simulation
  const slopeRad = clamp(state.sim_slope_deg, 0, 28) * DEG2RAD;
  const showSlope = state.sim_terrain === 'slope' || state.sim_slope_deg > 0.5;
  robotStageGroup.rotation.set(showSlope ? -slopeRad : 0, 0, 0);
  robotStageGroup.position.set(0, showSlope ? Math.sin(slopeRad) * 0.42 : 0, 0);
  slopeDeckGroup.visible = showSlope && state.mfg_preview_mode === 'robot';
  staircaseGroup.visible = state.sim_terrain === 'steps' && state.mfg_preview_mode === 'robot';
  floorGridGroup.visible = state.mfg_preview_mode === 'robot' && !showSlope;

  const e = clamp(state.exploded_ratio, 0, 1);
  const bay = clamp(state.abdomen_bay_open, 0, 1);
  const maw = state.chelicerae_deploy;
  const opt = clamp(state.optics_extend, 0, 1);

  const weaver = nodeMap['Weaver'];
  if (weaver) {
    weaver.position.set(0, 0, 0);
    weaver.rotation.set(0, 0, 0);
  }

  const thorax = nodeMap['Thorax'];
  if (thorax) {
    thorax.position.set(state.body.x_glb, state.body.y_glb, state.body.z_glb);
    thorax.rotation.order = 'YXZ';
    thorax.rotation.set(
      state.body.pitch_deg * DEG2RAD,
      state.body.yaw_deg * DEG2RAD,
      state.body.roll_deg * DEG2RAD
    );
  }

  const carapace = nodeMap['Carapace'];
  if (carapace) {
    const rp = restPose.get(carapace);
    carapace.position.set(rp.pos.x, rp.pos.y + 0.045 * e, rp.pos.z);
  }
  for (let i = 1; i <= 8; i++) {
    const gore = nodeMap[`Gore 0${i}`];
    if (!gore) continue;
    const rp = restPose.get(gore);
    const ang = ((i - 1) * 45) * DEG2RAD;
    gore.position.set(
      rp.pos.x + Math.cos(ang) * 0.055 * e,
      rp.pos.y + 0.035 * e,
      rp.pos.z - Math.sin(ang) * 0.055 * e
    );
  }
  const lidar = nodeMap['Lidar'];
  if (lidar) {
    const rp = restPose.get(lidar);
    lidar.position.set(rp.pos.x, rp.pos.y + 0.26 * e, rp.pos.z);
    lidar.rotation.set(0, nowSec * 1.4, 0);
  }

  const optics = nodeMap['Optics'];
  if (optics) {
    const rp = restPose.get(optics);
    optics.position.set(rp.pos.x, rp.pos.y + 0.010 * opt, rp.pos.z + 0.038 * opt + 0.095 * e);
    optics.rotation.set(0, opt > 0.05 ? Math.sin(nowSec * 2.4) * 0.035 * opt : 0, 0);
  }
  for (const eyeName of ['Eye.AME_L', 'Eye.AME_R', 'Eye.ALE_L', 'Eye.ALE_R', 'Eye.PME_L', 'Eye.PME_R', 'Eye.PLE_L', 'Eye.PLE_R']) {
    const en = nodeMap[eyeName];
    if (!en) continue;
    const rp = restPose.get(en);
    const runOut = eyeName.includes('AME') ? 0.028 : 0.019;
    en.position.set(rp.pos.x, rp.pos.y, rp.pos.z + runOut * Math.min(1, opt + e));
  }

  const mawPos = Math.max(0, maw);
  const mawTuck = Math.min(0, maw);
  for (const [sign, side] of [[1, 'L'], [-1, 'R']]) {
    const mand = nodeMap[`Mandible.${side}`];
    if (mand) {
      const rp = restPose.get(mand);
      mand.position.set(
        rp.pos.x + sign * (0.008 * mawPos + 0.030 * e),
        rp.pos.y - 0.020 * (mawPos + e) + 0.012 * (-mawTuck),
        rp.pos.z + 0.018 * mawPos + 0.048 * e
      );
    }
    const fang = nodeMap[`Fang.${side}`];
    if (fang) {
      const rp = restPose.get(fang);
      fang.position.set(rp.pos.x, rp.pos.y - 0.022 * e, rp.pos.z);
      const pitchDeg = -58 * Math.min(1, mawPos + 0.55 * e) + 46 * (-mawTuck);
      const splayDeg = sign * (18 * Math.min(1, mawPos + 0.6 * e));
      fang.rotation.order = 'XYZ';
      fang.rotation.set(pitchDeg * DEG2RAD, 0, splayDeg * DEG2RAD);
    }
    const palp = nodeMap[`Palp.${side}`];
    if (palp) {
      const rp = restPose.get(palp);
      palp.position.set(
        rp.pos.x + sign * (0.014 * mawPos + 0.036 * e),
        rp.pos.y + 0.012 * mawPos,
        rp.pos.z + 0.018 * mawPos + 0.040 * e
      );
    }
  }

  for (const code of LEG_CODES) {
    const j = state.joints[code];
    const yawNode = nodeMap[`Yaw.${code}`];
    const hipNode = nodeMap[`Hip.${code}`];
    const femNode = nodeMap[`Femur.${code}`];
    const kneeNode = nodeMap[`Knee.${code}`];
    const tibNode = nodeMap[`Tibia.${code}`];
    const ankNode = nodeMap[`Ankle.${code}`];

    const split = 0.13 * e;
    const alphaRad = j.femur_pitch * DEG2RAD * (1 - 0.45 * e);
    const betaRad = (j.femur_pitch + j.tibia_pitch) * DEG2RAD * (1 - 0.35 * e);
    const kneeRelRad = betaRad - alphaRad;
    const ankleRelRad = -betaRad;

    if (yawNode) {
      const rp = restPose.get(yawNode);
      yawNode.position.set(rp.pos.x + split * 0.55, rp.pos.y, rp.pos.z);
      yawNode.rotation.set(0, j.coxa_yaw * DEG2RAD, 0);
    }
    if (hipNode) hipNode.rotation.set(0, 0, alphaRad);
    if (femNode) {
      const rp = restPose.get(femNode);
      femNode.position.set(rp.pos.x + split * 0.16, rp.pos.y, rp.pos.z);
    }
    if (kneeNode) {
      const rp = restPose.get(kneeNode);
      kneeNode.position.set(
        rp.pos.x + split * 0.34 * Math.cos(alphaRad),
        rp.pos.y - split * 0.34 * Math.sin(alphaRad),
        rp.pos.z
      );
      kneeNode.rotation.set(0, 0, kneeRelRad);
    }
    if (tibNode) {
      const rp = restPose.get(tibNode);
      tibNode.position.set(rp.pos.x + split * 0.16, rp.pos.y, rp.pos.z);
    }
    if (ankNode) {
      const rp = restPose.get(ankNode);
      ankNode.position.set(
        rp.pos.x + split * 0.30 * Math.cos(betaRad),
        rp.pos.y - split * 0.30 * Math.sin(betaRad),
        rp.pos.z
      );
      ankNode.rotation.set(0, 0, ankleRelRad);
    }
  }

  const pedicel = nodeMap['Pedicel'];
  if (pedicel) {
    const rp = restPose.get(pedicel);
    pedicel.position.set(rp.pos.x, rp.pos.y, rp.pos.z - 0.065 * e);
    pedicel.rotation.set(state.pedicel_pitch_deg * DEG2RAD, 0, 0);
  }

  const doorAmt = Math.min(1, bay + e);
  const doorSpecs = [
    ['Petal LF • hinge 66',  1, -1],
    ['Petal LA • hinge 66',  1,  1],
    ['Petal RF • hinge 66', -1, -1],
    ['Petal RA • hinge 66', -1,  1],
  ];
  for (const [nm, side, end] of doorSpecs) {
    const dn = nodeMap[nm];
    if (!dn) continue;
    const rp = restPose.get(dn);
    dn.position.set(
      rp.pos.x + side * 0.044 * e,
      rp.pos.y + 0.026 * e,
      rp.pos.z - end * 0.026 * e
    );
    dn.rotation.set(0, 0, -side * 66 * DEG2RAD * doorAmt);
  }

  const winNode = nodeMap['Window • lift 80'];
  if (winNode) {
    const rp = restPose.get(winNode);
    winNode.position.set(rp.pos.x, rp.pos.y + 0.088 * bay + 0.145 * e, rp.pos.z);
  }

  bayElectronicsGroup.position.set(0, 0.055 * e, 0);
  const ledBus = bayElectronicsGroup.getObjectByName('MCU_LED_BUS');
  if (ledBus) ledBus.visible = Math.floor(nowSec * 4) % 2 === 0;

  const spool = nodeMap['Spool • 36T'];
  const pinion = nodeMap['Pinion • 12T'];
  const spinAngle = nowSec * (bay > 0.2 ? 0.85 : 0.35);
  if (spool) spool.rotation.set(spinAngle, 0, 0);
  if (pinion) pinion.rotation.set(-3 * spinAngle, 0, 0);

  const spinTail = nodeMap['ABD · spinnerets'];
  if (spinTail) {
    const rp = restPose.get(spinTail);
    spinTail.position.set(rp.pos.x, rp.pos.y, rp.pos.z - 0.075 * e);
    spinTail.rotation.set(0, 0, -180 * DEG2RAD * e);
  }
  for (let i = 1; i <= 6; i++) {
    const inj = nodeMap[`Injector 0${i} • radial slide`];
    if (!inj) continue;
    const rp = restPose.get(inj);
    const a = ((i - 1) * 60) * DEG2RAD;
    inj.position.set(rp.pos.x + Math.cos(a) * 0.022 * e, rp.pos.y + Math.sin(a) * 0.022 * e, rp.pos.z);
  }

  const tetherNode = nodeMap['Tether'];
  if (tetherNode) tetherNode.scale.set(1, 1, Math.max(0.001, state.tether_deploy));
  const dartNode = nodeMap['Dart'];
  if (dartNode) {
    const rp = restPose.get(dartNode);
    dartNode.position.set(rp.pos.x, rp.pos.y, rp.pos.z - 0.06 * e - 0.8 * state.tether_deploy);
  }

  robotStageGroup.updateMatrixWorld(true);
  if (state.clip_plane.enabled) syncClipPlane();
}

// ============================================================================
// Sync Visual Helpers, Shadows, IK Handles, Selection Beacon & Stress Hotspot
// ============================================================================
function updateVisualHelpers(nowSec) {
  if (!state.ready) return;

  const robotVisible = state.mfg_preview_mode === 'robot';
  robotStageGroup.visible = robotVisible;
  if (!robotVisible) {
    if (stressHotspotRing) stressHotspotRing.visible = false;
    calloutSvg.innerHTML = '';
    return;
  }

  let groundedHint = null;
  if (state.gait_mode !== 'static' && state.phase_state) {
    groundedHint = {};
    for (const c of LEG_CODES) groundedHint[c] = state.phase_state[c].isStance;
  }
  state.telemetry = computeTelemetryMetrics(
    state.joints, state.body, state.pedicel_pitch_deg, groundedHint,
    state.active_tab === 'sim' ? state.sim_payload_g : 0,
    state.sim_slope_deg
  );

  const tmpP = new THREE.Vector3();
  for (const code of LEG_CODES) {
    const fn = nodeMap[`Foot.${code}`];
    if (!fn) continue;
    fn.getWorldPosition(tmpP);
    robotStageGroup.worldToLocal(tmpP);
    const d = contactDecals[code];
    d.position.set(tmpP.x, 0.0005, tmpP.z);
    d.material.opacity = clamp(0.32 - tmpP.y * 2.1, 0.015, 0.34);
  }
  contactDecals.Thorax.position.set(state.body.x_glb, 0.0004, state.body.z_glb);
  contactDecals.Thorax.material.opacity = clamp(0.22 - (state.body.y_glb - 0.20) * 0.35, 0.08, 0.25);

  tmpP.set(0, 0, -0.31);
  nodeMap['Pedicel'].localToWorld(tmpP);
  robotStageGroup.worldToLocal(tmpP);
  contactDecals.Abdomen.position.set(tmpP.x, 0.0004, tmpP.z);
  contactDecals.Abdomen.material.opacity = clamp(0.20 - (tmpP.y - 0.22) * 0.3, 0.07, 0.23);

  ikHandlesGroup.visible = state.interaction_mode === 'drag_part_ik';
  if (ikHandlesGroup.visible) {
    for (const code of LEG_CODES) {
      const fn = nodeMap[`Foot.${code}`];
      if (fn) {
        fn.getWorldPosition(tmpP);
        robotStageGroup.worldToLocal(tmpP);
        ikHandleMeshes[code].position.copy(tmpP);
      }
    }
    for (const side of ['L', 'R']) {
      const fang = nodeMap[`Fang.${side}`];
      if (fang) {
        tmpP.set(0, -0.068, 0.006);
        fang.localToWorld(tmpP);
        robotStageGroup.worldToLocal(tmpP);
        ikHandleMeshes[`Mandible.${side}`].position.copy(tmpP);
      }
    }
  }

  bodyLiftHandleGroup.visible = state.interaction_mode === 'drag_whole';
  if (bodyLiftHandleGroup.visible && nodeMap['Lidar']) {
    nodeMap['Lidar'].getWorldPosition(tmpP);
    robotStageGroup.worldToLocal(tmpP);
    bodyLiftHandleGroup.position.set(tmpP.x, tmpP.y + 0.035, tmpP.z);
  }

  if (state.selected_part_id) {
    const selPos = resolvePartStagePosition(state.selected_part_id);
    if (selPos) {
      selectionGroup.visible = true;
      selectionGroup.position.copy(selPos);
      selectionGroup.userData.outer.scale.setScalar(1 + 0.08 * Math.sin(nowSec * 4.5));
      selectionGroup.userData.inner.rotation.z = nowSec * 1.2;
    } else {
      selectionGroup.visible = false;
    }
  } else {
    selectionGroup.visible = false;
  }

  obstacleGroup.visible = state.show_obstacle && state.sim_terrain !== 'steps';
  for (const m of stressMeshes) m.visible = state.show_stress_overlay;
  if (stressHotspotRing) {
    stressHotspotRing.visible = state.show_stress_overlay;
    if (state.show_stress_overlay) {
      let peakCode = 'L1', peakLoad = -1;
      for (const code of LEG_CODES) {
        const ld = state.telemetry.leg_loads[code].load_pct;
        if (ld > peakLoad) { peakLoad = ld; peakCode = code; }
      }
      const partPrefix = state.stress_field_mode === 'buckling' ? 'Tibia' : (state.fea.governing_part === 'Tibia' ? 'Tibia' : 'Femur');
      const maxLen = partPrefix === 'Tibia' ? GEOM.L2 - 0.02 : GEOM.L1 - 0.02;
      const critXGlb = state.stress_field_mode === 'buckling'
        ? GEOM.L2 * 0.56
        : clamp((state.fea.critical_x_mm || 16.3) * GLB_PER_MM, 0.028, maxLen);
      const govNode = nodeMap[`${partPrefix}.${peakCode}`] || nodeMap[`Femur.${peakCode}`];
      if (govNode) {
        tmpP.set(critXGlb, 0, 0);
        govNode.localToWorld(tmpP);
        stressHotspotRing.position.copy(tmpP);
        stressHotspotRing.lookAt(camera.position);
        stressHotspotRing.scale.setScalar(1 + 0.14 * Math.sin(nowSec * 5.2));
      }
    }
  }

  updateSkeletonAvatar();
  updateTelemetry3DOverlay();
  updateCalloutSVG();
}

function resolvePartStagePosition(partId) {
  if (!state.ready || !partId) return null;
  const v = new THREE.Vector3();
  let obj = null;
  if (LEG_CODES.includes(partId)) obj = nodeMap[`Foot.${partId}`];
  else if (partId === 'BatteryPack') obj = bayElectronicsGroup.getObjectByName('BatteryPack_3S_LiPo');
  else if (partId === 'MCUBoard') obj = bayElectronicsGroup.getObjectByName('MCUBoard_STM32H7_ESP32S3');
  else obj = nodeMap[partId];
  if (!obj) return null;
  obj.getWorldPosition(v);
  robotStageGroup.worldToLocal(v);
  return v;
}

// ============================================================================
// Non-Overlapping SVG Callout Cards (Chelicerae, Abdomen Bay, FEA Hotspot)
// ============================================================================
function projectToScreen(worldVec3) {
  const p = worldVec3.clone().project(camera);
  if (p.z < -1 || p.z > 1) return null;
  return [(p.x * 0.5 + 0.5) * window.innerWidth, (0.5 - p.y * 0.5) * window.innerHeight];
}

function updateCalloutSVG() {
  const W = window.innerWidth;
  const H = window.innerHeight;
  calloutSvg.setAttribute('viewBox', `0 0 ${W} ${H}`);

  if (W < 768 || state.mfg_preview_mode !== 'robot') {
    calloutSvg.innerHTML = '';
    return;
  }

  const items = [];
  const tmp = new THREE.Vector3();

  if (state.active_camera_preset === 'chelicerae' && state.ready) {
    const mL = nodeMap['Mandible.L'];
    const fR = nodeMap['Fang.R'];
    if (mL) {
      mL.getWorldPosition(tmp);
      items.push({
        world: tmp.clone(),
        anchorX: Math.max(305, W * 0.25),
        anchorY: Math.max(92, H * 0.16),
        title: 'CHELICERA · MANDIBLE.L',
        sub: `DEPLOY ${Math.round(Math.max(0, state.chelicerae_deploy) * 100)}% · DUAL VALVE`,
        color: '#1b49b8',
      });
    }
    if (fR) {
      tmp.set(0, -0.052, 0.008);
      fR.localToWorld(tmp);
      items.push({
        world: tmp.clone(),
        anchorX: Math.min(W - 420, W * 0.65),
        anchorY: Math.max(92, H * 0.16),
        title: 'FANG.R · HOLLOW INJECTOR',
        sub: `FLARE ${Math.round(Math.max(0, state.chelicerae_deploy) * 58)}° · CLEAR VIEW`,
        color: '#0891b2',
      });
    }
  } else if (state.abdomen_bay_open > 0.5 && state.ready) {
    const bat = bayElectronicsGroup.getObjectByName('BatteryPack_3S_LiPo');
    const spool = nodeMap['Spool • 36T'];
    const mcu = bayElectronicsGroup.getObjectByName('MCUBoard_STM32H7_ESP32S3');
    if (bat) {
      bat.getWorldPosition(tmp);
      items.push({ world: tmp.clone(), anchorX: Math.max(300, W * 0.24), anchorY: 88, title: '3S LiPo 电池组 (FORE BAY)', sub: '11.1V 2200mAh · 24.4Wh · XT60', color: '#1b49b8' });
    }
    if (spool) {
      spool.getWorldPosition(tmp);
      items.push({ world: tmp.clone(), anchorX: W * 0.45, anchorY: 82, title: '36T / 12T 芳纶线轴', sub: '3:1 减速传动 · 自动收放缆绳', color: '#0891b2' });
    }
    if (mcu) {
      mcu.getWorldPosition(tmp);
      items.push({ world: tmp.clone(), anchorX: Math.min(W - 430, W * 0.66), anchorY: 112, title: 'STM32H7 + ESP32-S3 主控', sub: '24-DoF RS-485 总线 · 1kHz IMU', color: '#0d8a5e' });
    }
  } else if (state.show_stress_overlay && stressHotspotRing && stressHotspotRing.visible) {
    const isBk = state.stress_field_mode === 'buckling';
    items.push({
      world: stressHotspotRing.position.clone(),
      anchorX: Math.max(300, W * 0.28),
      anchorY: 92,
      title: isBk ? `MODE-1 BUCKLING · SF ${state.fea.buckling_sf.toFixed(1)}` : `FEA PEAK · ${state.fea.max_von_mises_mpa.toFixed(2)} MPa`,
      sub: `${state.fea.hotspot} · ALLOW 34.0 MPa`,
      color: isBk ? '#d97706' : '#dc2626',
    });
  }

  if (items.length === 0) {
    calloutSvg.innerHTML = '';
    return;
  }

  let html = '';
  for (const it of items) {
    const pt = projectToScreen(it.world);
    if (!pt) continue;
    const [tx, ty] = pt;
    const bw = 188, bh = 42;
    const bx = clamp(it.anchorX - bw * 0.5, 16, W - bw - 16);
    const by = clamp(it.anchorY, 64, H - bh - 56);
    const cx = bx + bw * 0.5;
    const cy = by + bh;

    html += `
      <line x1="${cx.toFixed(1)}" y1="${cy.toFixed(1)}" x2="${tx.toFixed(1)}" y2="${ty.toFixed(1)}"
            stroke="${it.color}" stroke-width="1.25" stroke-dasharray="3 2" opacity="0.88" />
      <circle cx="${tx.toFixed(1)}" cy="${ty.toFixed(1)}" r="4.5" fill="#fbfaf4" stroke="${it.color}" stroke-width="1.6" />
      <circle cx="${tx.toFixed(1)}" cy="${ty.toFixed(1)}" r="2" fill="${it.color}" />
      <rect x="${bx.toFixed(1)}" y="${by.toFixed(1)}" width="${bw}" height="${bh}" rx="6"
            fill="rgba(252,251,246,0.94)" stroke="${it.color}" stroke-width="1.1" />
      <rect x="${bx.toFixed(1)}" y="${by.toFixed(1)}" width="4" height="${bh}" rx="2" fill="${it.color}" />
      <text x="${(bx + 11).toFixed(1)}" y="${(by + 17).toFixed(1)}" font-family="Consolas, monospace"
            font-size="10.5" font-weight="700" fill="#141822">${it.title}</text>
      <text x="${(bx + 11).toFixed(1)}" y="${(by + 33).toFixed(1)}" font-family="Consolas, monospace"
            font-size="9.5" fill="#525866">${it.sub}</text>
    `;
  }
  calloutSvg.innerHTML = html;
}

// ============================================================================
// Smooth Camera Presets & Portrait FOV Adaptation
// ============================================================================
function updateCameraFOVForAspect() {
  const aspect = window.innerWidth / Math.max(1, window.innerHeight);
  const targetFov = aspect < 0.85 ? clamp(32 / Math.pow(aspect / 0.85, 0.72), 38, 52) : 32;
  if (Math.abs(camera.fov - targetFov) > 0.1) {
    camera.fov = targetFov;
    camera.updateProjectionMatrix();
  }
}

function flyCameraTo(azDeg, elDeg, distBase, targetArr, instant = false) {
  updateCameraFOVForAspect();
  const aspect = window.innerWidth / Math.max(1, window.innerHeight);
  const isPortrait = aspect < 0.85;
  const az = azDeg * DEG2RAD;
  const el = elDeg * DEG2RAD;
  const distScale = isPortrait ? (state.active_camera_preset === 'chelicerae' ? 1.35 : 1.56) : 1.0;
  const dist = distBase * distScale;

  const targetYOffset = isPortrait ? (state.active_camera_preset === 'chelicerae' ? 0.015 : 0.025) : 0;
  const toTarget = new THREE.Vector3(targetArr[0], Math.max(0.05, targetArr[1] + targetYOffset), targetArr[2]);
  const toPos = toTarget.clone().add(new THREE.Vector3(
    Math.cos(el) * Math.sin(az) * dist,
    Math.sin(el) * dist,
    Math.cos(el) * Math.cos(az) * dist
  ));

  if (instant) {
    state.camAnim = null;
    orbit.target.copy(toTarget);
    camera.position.copy(toPos);
    orbit.update();
  } else {
    state.camAnim = {
      t0: performance.now() * 0.001,
      dur: 0.65,
      fromPos: camera.position.clone(),
      toPos,
      fromTarget: orbit.target.clone(),
      toTarget,
    };
  }
}

function setCameraPreset(name, instant = false) {
  const preset = CAMERA_PRESETS[name] || CAMERA_PRESETS.hero;
  state.active_camera_preset = name;
  flyCameraTo(preset.azDeg, preset.elDeg, preset.dist, preset.target, instant);

  document.querySelectorAll('.cam-btn').forEach((b) => {
    b.classList.toggle('active', b.dataset.cam === name);
  });
}

orbit.addEventListener('start', () => {
  state.camAnim = null;
  canvas.classList.add('grabbing');
});
orbit.addEventListener('end', () => {
  canvas.classList.remove('grabbing');
});

// ============================================================================
// Smooth Min-Jerk Pose Transition Engine & Canonical Pose Builders
// ============================================================================
function cloneRigSnapshot() {
  return {
    body: { ...state.body },
    joints: structuredClone(state.joints),
    pedicel_pitch_deg: state.pedicel_pitch_deg,
    abdomen_bay_open: state.abdomen_bay_open,
    chelicerae_deploy: state.chelicerae_deploy,
    optics_extend: state.optics_extend,
    exploded_ratio: state.exploded_ratio,
  };
}

function startTransition(targetPatch, durationS = 0.70, onDone = null) {
  const from = cloneRigSnapshot();
  const to = {
    body: { ...from.body, ...(targetPatch.body || {}) },
    joints: targetPatch.joints ? structuredClone(targetPatch.joints) : structuredClone(from.joints),
    pedicel_pitch_deg: targetPatch.pedicel_pitch_deg ?? from.pedicel_pitch_deg,
    abdomen_bay_open: targetPatch.abdomen_bay_open ?? from.abdomen_bay_open,
    chelicerae_deploy: targetPatch.chelicerae_deploy ?? from.chelicerae_deploy,
    optics_extend: targetPatch.optics_extend ?? from.optics_extend,
    exploded_ratio: targetPatch.exploded_ratio ?? from.exploded_ratio,
  };
  state.transition = {
    t0: performance.now() * 0.001,
    dur: Math.max(0.05, durationS),
    from,
    to,
    onDone,
  };
}

function lerpNum(a, b, u) { return a + (b - a) * u; }

function stepTransition(nowSec) {
  const tr = state.transition;
  if (!tr) return;
  const rawU = clamp((nowSec - tr.t0) / tr.dur, 0, 1);
  const u = minJerk(rawU);

  for (const k of Object.keys(tr.from.body)) {
    state.body[k] = lerpNum(tr.from.body[k], tr.to.body[k], u);
  }
  for (const code of LEG_CODES) {
    for (const ax of ['coxa_yaw', 'femur_pitch', 'tibia_pitch', 'ankle_pitch']) {
      state.joints[code][ax] = lerpNum(tr.from.joints[code][ax], tr.to.joints[code][ax], u);
    }
  }
  state.pedicel_pitch_deg = lerpNum(tr.from.pedicel_pitch_deg, tr.to.pedicel_pitch_deg, u);
  state.abdomen_bay_open = lerpNum(tr.from.abdomen_bay_open, tr.to.abdomen_bay_open, u);
  state.chelicerae_deploy = lerpNum(tr.from.chelicerae_deploy, tr.to.chelicerae_deploy, u);
  state.optics_extend = lerpNum(tr.from.optics_extend, tr.to.optics_extend, u);
  state.exploded_ratio = lerpNum(tr.from.exploded_ratio, tr.to.exploded_ratio, u);

  explodeSlider.value = String(Math.round(state.exploded_ratio * 100));
  explodeVal.textContent = `${Math.round(state.exploded_ratio * 100)}%`;

  if (rawU >= 1) {
    const doneCb = tr.onDone;
    state.transition = null;
    state.is_resetting = false;
    updateExplodeBarUI(false);
    updateControlUIState();
    if (doneCb) doneCb();
  }
}

function buildDefenseCurlPose() {
  const body = { x_glb: 0, y_glb: 62 * GLB_PER_MM, z_glb: 0, pitch_deg: 3.5, yaw_deg: 0, roll_deg: 0 };
  const joints = {};
  const tempFeet = {};
  for (const code of LEG_CODES) {
    const nom = nominalFootInWorldGLB(code, body, 0.58);
    const res = solveLegIK(code, nom, body, tempFeet, socketAzRuntime);
    joints[code] = res.joints;
    tempFeet[code] = res.fk.foot;
  }
  return {
    body, joints, pedicel_pitch_deg: -6, abdomen_bay_open: 0,
    chelicerae_deploy: -0.55, optics_extend: 0, exploded_ratio: 0,
  };
}

function buildThreatDisplayPose() {
  const body = { x_glb: 0, y_glb: 118 * GLB_PER_MM, z_glb: -12 * GLB_PER_MM, pitch_deg: -13, yaw_deg: 0, roll_deg: 0 };
  const joints = {};
  const tempFeet = {};
  const rearTargets = {
    L3: [ 198 * GLB_PER_MM, 0,   24 * GLB_PER_MM],
    R3: [-198 * GLB_PER_MM, 0,   24 * GLB_PER_MM],
    L4: [ 152 * GLB_PER_MM, 0, -172 * GLB_PER_MM],
    R4: [-152 * GLB_PER_MM, 0, -172 * GLB_PER_MM],
  };
  for (const code of ['L3', 'R3', 'L4', 'R4']) {
    const res = solveLegIK(code, rearTargets[code], body, tempFeet, socketAzRuntime);
    joints[code] = res.joints;
    tempFeet[code] = res.fk.foot;
  }
  joints.L1 = { coxa_yaw: 12,  femur_pitch: 64, tibia_pitch: -62, ankle_pitch: -2 };
  joints.R1 = { coxa_yaw: -12, femur_pitch: 64, tibia_pitch: -62, ankle_pitch: -2 };
  joints.L2 = { coxa_yaw: 10,  femur_pitch: 52, tibia_pitch: -74, ankle_pitch: 22 };
  joints.R2 = { coxa_yaw: -10, femur_pitch: 52, tibia_pitch: -74, ankle_pitch: 22 };
  return {
    body, joints, pedicel_pitch_deg: 16, abdomen_bay_open: 0,
    chelicerae_deploy: 1.0, optics_extend: 1.0, exploded_ratio: 0,
  };
}

// ============================================================================
// Mount Module C (Sim Workbench) & Module D (Mfg & Assembly Center)
// ============================================================================
let simController = null;
let mfgController = null;

simController = createSimWorkbench({
  container: $('sim-panel-root'),
  modalContainer: $('audit-modal-root'),
  callbacks: {
    onSimStateChange(simSnap) {
      state.sim_payload_g = simSnap.payload_g;
      state.sim_slope_deg = simSnap.slope_deg;
      state.gait_hz = simSnap.gait_hz;
      state.sim_terrain = simSnap.derived?.terrain || 'flat';

      // Sync FEA sleeve scaling & readout whenever sim parameters change
      if (simController) {
        const stressCfg = simController.getActiveStressConfig();
        state.fea = stressCfg;
        updateFEACardDOM();
        if (state.ready && state.show_stress_overlay) buildStressSleeves();
      }

      // Drive live spider gait when sim is playing (ensure robot preview mode is active)
      if (simSnap.playing) {
        if (mfgController && state.mfg_preview_mode !== 'robot') mfgController.setPreviewMode('robot');
        state.transition = null;
        state.abdomen_bay_open = 0;
        state.exploded_ratio = 0;
        state.gait_mode = simSnap.derived?.gaitMode || 'tetrapod_forward';
        state.gait_base_body = defaultBodyTransform();
        if (state.sim_terrain === 'slope' && state.active_camera_preset !== 'side') {
          setCameraPreset('side');
        }
      } else if (state.active_tab === 'sim') {
        state.gait_mode = 'static';
        state.phase_state = null;
      }
      if (simController && mfgController) updateControlUIState();
    },
    onToggleStress(enabled, fieldMode) {
      toggleStressOverlay(enabled, fieldMode);
    },
    onToggleTelemetry(enabled) {
      toggleTelemetry(enabled);
    },
  },
});

mfgController = createMfgWorkbench({
  container: $('mfg-panel-root'),
  scene,
  THREE,
  callbacks: {
    onPreviewModeChange(mode) {
      state.mfg_preview_mode = mode;
      if (mode === 'fdm') {
        simController.pause();
        state.gait_mode = 'static';
        setCameraPreset('fdm_plate');
      } else if (mode === 'cnc') {
        simController.pause();
        state.gait_mode = 'static';
        setCameraPreset('cnc_stock');
      } else {
        setCameraPreset('hero');
      }
      telemetryHud.classList.toggle('hidden-overlay', !state.show_telemetry_overlay || mode !== 'robot');
      updateControlUIState();
    },
    onAssemblyStepChange(stepObj, stepNum) {
      if (!stepObj || !state.ready) return;
      simController.pause();
      state.gait_mode = 'static';
      state.phase_state = null;
      state.sim_slope_deg = 0;
      state.sim_terrain = 'flat';

      // Map assembly step to meaningful live 3D explode / bay / chelicerae / optics pose
      const expEnd = clamp(Number(stepObj.explode_progress_end ?? 0), 0, 1);
      const bayOpen = (stepNum === 7) ? 1.0 : (stepNum === 8 ? 0.35 : 0.0);
      const chelDeploy = (stepNum === 5) ? 0.95 : 0.0;
      const optExt = (stepNum === 5) ? 0.9 : 0.0;
      const neutral = computeNeutralStance(defaultBodyTransform(), 1.0, socketAzRuntime);

      startTransition({
        body: defaultBodyTransform(),
        joints: neutral.joints,
        pedicel_pitch_deg: stepNum === 6 ? 18 : stepNum === 7 ? 10 : 5,
        abdomen_bay_open: bayOpen,
        chelicerae_deploy: chelDeploy,
        optics_extend: optExt,
        exploded_ratio: expEnd,
      }, 0.65);

      if (stepObj.focus_camera) {
        const fc = stepObj.focus_camera;
        flyCameraTo(fc.az_deg, fc.el_deg, fc.dist, fc.target, false);
      }
      if (stepNum === 10) {
        // Step 10 demonstrates 400 g payload walk verification
        setTimeout(() => {
          if (state.active_tab === 'mfg' && (mfgController ? mfgController.getState() : {}).assembly_step === 10) {
            state.gait_mode = 'tetrapod_forward';
            state.gait_base_body = defaultBodyTransform();
          }
        }, 720);
      }
      bumpRevision('assembly_step');
      updateControlUIState();
    },
  },
});

// ============================================================================
// Tab Switching (A / B / C / D) & Responsive Drawer Coordination
// ============================================================================
function setTab(tabInput, openDrawerOnMobile = true) {
  const tabId = TAB_ALIASES[tabInput] || 'manip';
  state.active_tab = tabId;

  // Restore robot view if leaving Module D while in FDM/CNC preview
  if (tabId !== 'mfg' && state.mfg_preview_mode !== 'robot') {
    mfgController.setPreviewMode('robot');
  }
  // Clear slope terrain when switching back to Module A/B manipulation; restore when entering Module C
  if ((tabId === 'manip' || tabId === 'skeleton_nl') && (state.sim_slope_deg > 0 || state.sim_terrain !== 'flat')) {
    simController.pause();
    state.sim_slope_deg = 0;
    state.sim_terrain = 'flat';
  } else if (tabId === 'sim') {
    const snap = (simController ? simController.getState() : {});
    state.sim_payload_g = snap.payload_g;
    state.sim_slope_deg = snap.slope_deg;
    state.gait_hz = snap.gait_hz;
    state.sim_terrain = snap.derived?.terrain || 'flat';
  }

  document.querySelectorAll('.tab-btn').forEach((b) => {
    const on = b.dataset.tab === tabId;
    b.classList.toggle('active', on);
    b.setAttribute('aria-selected', String(on));
  });
  document.querySelectorAll('.tab-pane').forEach((p) => {
    p.classList.toggle('active', p.id === `pane-${tabId}`);
  });
  $('drawer-title').textContent = TAB_TITLES[tabId] || TAB_TITLES.manip;

  if (window.innerWidth <= 768) {
    if (openDrawerOnMobile) {
      controlPanel.classList.remove('mobile-closed');
    }
    document.querySelectorAll('[data-mob-tab]').forEach((b) => {
      b.classList.toggle('active', !controlPanel.classList.contains('mobile-closed') && b.dataset.mobTab === tabId);
    });
  } else {
    controlPanel.classList.remove('collapsed');
    $('btn-collapse-ctrl').textContent = '−';
  }

  bumpRevision('ui_tab');
  updateControlUIState();
  return tabId;
}

// ============================================================================
// ControlSignal Execution & Bidirectional LiveState Sync
// ============================================================================
function applyControlSignal(cmd, source = 'nl_command') {
  if (!cmd || !cmd.intent) return { ok: false, error: 'Invalid ControlSignal JSON', liveState: getLiveState() };
  state.last_command = cmd;
  state.is_resetting = false;
  bumpRevision(source);

  const dur = Number(cmd.duration_s) || 0.72;

  switch (cmd.intent) {
    case 'set_clip_plane': {
      if (state.mfg_preview_mode !== 'robot') mfgController.setPreviewMode('robot');
      setTab('manip', false);
      setClipPlane({ enabled: cmd.enabled, axis: cmd.axis, value: cmd.value });
      break;
    }

    case 'run_sim_scenario': {
      if (state.mfg_preview_mode !== 'robot') mfgController.setPreviewMode('robot');
      setTab('sim', false);
      simController.setParams({
        scenario: cmd.scenario,
        slope_deg: cmd.slope_deg,
        payload_g: cmd.payload_g,
      });
      if (cmd.auto_play && cmd.scenario !== 'fea_impact') {
        simController.play();
      }
      if (cmd.scenario === 'fea_impact') {
        toggleStressOverlay(true, 'von_mises');
      }
      break;
    }

    case 'set_sim_payload': {
      setTab('sim', false);
      simController.setParams({ payload_g: cmd.payload_g });
      break;
    }

    case 'assembly_playback': {
      setTab('mfg', false);
      if (cmd.play) {
        mfgController.setAssemblyStep(cmd.step || 1);
        mfgController.playAssembly(true);
      } else {
        mfgController.playAssembly(false);
        if (cmd.step) mfgController.setAssemblyStep(cmd.step);
      }
      break;
    }

    case 'set_mfg_preview': {
      setTab('mfg', false);
      mfgController.setPreviewMode(cmd.mode || 'fdm');
      break;
    }

    case 'gait_tetrapod_forward':
    case 'gait_crab_lateral':
    case 'gait_step_over': {
      if (state.mfg_preview_mode !== 'robot') mfgController.setPreviewMode('robot');
      simController.pause();
      state.sim_slope_deg = 0;
      state.sim_terrain = 'flat';
      state.transition = null;
      state.abdomen_bay_open = 0;
      state.exploded_ratio = 0;
      state.chelicerae_deploy = cmd.chelicerae_deploy ?? 0;
      state.optics_extend = cmd.intent === 'gait_step_over' ? 0.45 : 0.25;
      state.show_obstacle = cmd.intent === 'gait_step_over';
      state.gait_mode = cmd.gait_mode || 'tetrapod_forward';
      state.gait_base_body = { ...defaultBodyTransform(), x_glb: state.body.x_glb, z_glb: state.body.z_glb, yaw_deg: state.body.yaw_deg };
      state.gait_time = 0;
      updateExplodeBarUI();
      if (cmd.intent === 'gait_step_over') setCameraPreset('side');
      break;
    }

    case 'pose_defense_curl': {
      if (state.mfg_preview_mode !== 'robot') mfgController.setPreviewMode('robot');
      simController.pause();
      state.gait_mode = 'static';
      state.phase_state = null;
      state.show_obstacle = false;
      startTransition(buildDefenseCurlPose(), dur);
      updateExplodeBarUI();
      break;
    }

    case 'pose_threat_display': {
      if (state.mfg_preview_mode !== 'robot') mfgController.setPreviewMode('robot');
      simController.pause();
      state.gait_mode = 'static';
      state.phase_state = null;
      state.show_obstacle = false;
      startTransition(buildThreatDisplayPose(), dur);
      updateExplodeBarUI();
      break;
    }

    case 'inspect_abdomen_bay': {
      if (state.mfg_preview_mode !== 'robot') mfgController.setPreviewMode('robot');
      simController.pause();
      state.gait_mode = 'static';
      state.phase_state = null;
      state.show_obstacle = false;
      const neutral = computeNeutralStance(defaultBodyTransform(), 1.0, socketAzRuntime);
      startTransition({
        body: defaultBodyTransform(),
        joints: neutral.joints,
        pedicel_pitch_deg: cmd.pedicel_pitch_deg ?? 10,
        abdomen_bay_open: 1.0,
        chelicerae_deploy: 0,
        optics_extend: 0,
        exploded_ratio: 0,
      }, dur);
      setCameraPreset(cmd.camera_preset || 'abdomen');
      updateExplodeBarUI();
      break;
    }

    case 'inspect_chelicerae': {
      if (state.mfg_preview_mode !== 'robot') mfgController.setPreviewMode('robot');
      simController.pause();
      state.gait_mode = 'static';
      state.phase_state = null;
      state.show_obstacle = false;
      const neutral = computeNeutralStance(defaultBodyTransform(), 1.0, socketAzRuntime);
      const joints = structuredClone(neutral.joints);
      joints.L1.coxa_yaw = 10;
      joints.R1.coxa_yaw = -10;
      startTransition({
        body: defaultBodyTransform(),
        joints,
        pedicel_pitch_deg: 5,
        abdomen_bay_open: 0,
        chelicerae_deploy: 1.0,
        optics_extend: 0.85,
        exploded_ratio: 0,
      }, dur);
      setCameraPreset('chelicerae');
      updateExplodeBarUI();
      break;
    }

    case 'relative_foot_delta': {
      const code = cmd.target_part;
      if (!LEG_CODES.includes(code)) {
        return { ok: false, error: `Unknown leg code: ${code}`, liveState: getLiveState() };
      }
      if (state.mfg_preview_mode !== 'robot') mfgController.setPreviewMode('robot');
      simController.pause();
      state.gait_mode = 'static';
      state.phase_state = null;
      state.transition = null;

      const curFeet = {};
      for (const c of LEG_CODES) {
        curFeet[c] = computeLegFK(c, state.joints[c], state.body, socketAzRuntime).foot;
      }
      const d = cmd.delta_mm || [0, 20, 0];
      const nextTargetGLB = [
        curFeet[code][0] + d[0] * GLB_PER_MM,
        Math.max(0, curFeet[code][1] + d[1] * GLB_PER_MM),
        curFeet[code][2] + d[2] * GLB_PER_MM,
      ];
      const sol = solveLegIK(code, nextTargetGLB, state.body, curFeet, socketAzRuntime);
      const targetJoints = structuredClone(state.joints);
      targetJoints[code] = sol.joints;
      state.selected_part_id = code;
      state.selected_leg = code;
      updateGuardStatus(sol);
      startTransition({ joints: targetJoints }, Math.min(dur, 0.55));
      break;
    }

    case 'relative_body_delta': {
      if (state.mfg_preview_mode !== 'robot') mfgController.setPreviewMode('robot');
      simController.pause();
      state.gait_mode = 'static';
      state.phase_state = null;
      const d = cmd.delta_mm || [0, 20, 0];
      const dr = cmd.delta_rot_deg || [0, 0, 0];
      const nextBody = {
        x_glb: clamp(state.body.x_glb + d[0] * GLB_PER_MM, -0.35, 0.35),
        y_glb: clamp(state.body.y_glb + d[1] * GLB_PER_MM, 52 * GLB_PER_MM, 172 * GLB_PER_MM),
        z_glb: clamp(state.body.z_glb + d[2] * GLB_PER_MM, -0.35, 0.35),
        pitch_deg: clamp(state.body.pitch_deg + dr[0], -22, 22),
        yaw_deg: clamp(state.body.yaw_deg + dr[1], -45, 45),
        roll_deg: clamp(state.body.roll_deg + dr[2], -20, 20),
      };
      const curFeet = {};
      for (const c of LEG_CODES) curFeet[c] = computeLegFK(c, state.joints[c], state.body, socketAzRuntime).foot;
      const targetJoints = {};
      const placed = {};
      for (const c of LEG_CODES) {
        const res = solveLegIK(c, curFeet[c], nextBody, placed, socketAzRuntime);
        targetJoints[c] = res.joints;
        placed[c] = res.fk.foot;
      }
      startTransition({ body: nextBody, joints: targetJoints }, dur);
      break;
    }

    case 'set_explode': {
      if (state.mfg_preview_mode !== 'robot') mfgController.setPreviewMode('robot');
      simController.pause();
      state.gait_mode = 'static';
      state.phase_state = null;
      const ratio = clamp(Number(cmd.exploded_ratio ?? 1), 0, 1);
      if (ratio > 0) setMode('explode', true);
      startTransition({ exploded_ratio: ratio }, dur);
      updateExplodeBarUI(ratio > 0);
      break;
    }

    case 'toggle_stress_overlay': {
      if (state.mfg_preview_mode !== 'robot') mfgController.setPreviewMode('robot');
      toggleStressOverlay(!!cmd.enabled, cmd.field_mode || 'von_mises');
      break;
    }

    case 'toggle_skeleton': {
      if (state.mfg_preview_mode !== 'robot') mfgController.setPreviewMode('robot');
      toggleSkeleton(!!cmd.enabled);
      break;
    }

    case 'reset_stance': {
      resetAll(false);
      break;
    }

    default:
      return { ok: false, error: `Unsupported intent: ${cmd.intent}`, liveState: getLiveState() };
  }

  updateControlUIState();
  return { ok: true, command: cmd, liveState: getLiveState() };
}

function execNaturalLanguage(text) {
  const compiled = compileNaturalLanguage(text, getLiveState());
  if (!compiled.ok) {
    nlFeedback.textContent = compiled.error;
    nlFeedback.classList.add('err');
    return { ok: false, error: compiled.error, command: null, liveState: getLiveState() };
  }
  nlFeedback.classList.remove('err');
  nlFeedback.textContent = `✓ ${compiled.command.summary}`;
  return applyControlSignal(compiled.command, 'nl_command');
}

// ============================================================================
// Deterministic Foot Drag Helper (Pointer Drag & Programmatic API)
// ============================================================================
function dragFootTo(legCode, xyzEngMm, source = 'user_drag') {
  if (!LEG_CODES.includes(legCode)) {
    return { ok: false, error: `Unknown legCode: ${legCode}` };
  }
  if (state.mfg_preview_mode !== 'robot') mfgController.setPreviewMode('robot');
  simController.pause();
  state.gait_mode = 'static';
  state.phase_state = null;
  state.transition = null;

  const targetGLB = [
    xyzEngMm[0] * GLB_PER_MM,
    Math.max(0, xyzEngMm[1] * GLB_PER_MM),
    xyzEngMm[2] * GLB_PER_MM,
  ];

  const otherFeet = {};
  for (const c of LEG_CODES) {
    if (c === legCode) continue;
    otherFeet[c] = computeLegFK(c, state.joints[c], state.body, socketAzRuntime).foot;
  }

  const sol = solveLegIK(legCode, targetGLB, state.body, otherFeet, socketAzRuntime);
  state.joints[legCode] = sol.joints;
  state.selected_part_id = legCode;
  state.selected_leg = legCode;
  updateGuardStatus(sol);
  bumpRevision(source);

  if (state.ready) {
    applyRigToGLB(performance.now() * 0.001);
    updateVisualHelpers(performance.now() * 0.001);
  }
  updateControlUIState();

  const footMm = [];
  for (const v of sol.fk.foot) footMm.push(+(v * MM_PER_GLB).toFixed(2));
  return {
    ok: true,
    legCode,
    joints: { ...sol.joints },
    foot_mm: footMm,
    clamped: sol.clamped,
    collisionRepelled: sol.collisionRepelled,
    liveState: getLiveState(),
  };
}

function updateGuardStatus(sol) {
  if (sol.collisionRepelled) {
    state.last_guard_msg = 'COLLISION GUARD · 32mm REPELLED';
    state.last_guard_warn = true;
  } else if (sol.clamped) {
    state.last_guard_msg = 'JOINT LIMIT CLAMPED (SAFE)';
    state.last_guard_warn = true;
  } else {
    state.last_guard_msg = 'NOMINAL · 32mm CLEAR';
    state.last_guard_warn = false;
  }
}

// ============================================================================
// Mode, Overlay & Reset Controllers
// ============================================================================
function setMode(mode, keepExplode = false) {
  if (!['orbit', 'drag_whole', 'drag_part_ik', 'explode'].includes(mode)) return;
  if (state.mfg_preview_mode !== 'robot') mfgController.setPreviewMode('robot');
  state.interaction_mode = mode;
  state.is_resetting = false;
  bumpRevision('ui_mode');

  document.querySelectorAll('#pane-manip .seg-btn').forEach((b) => {
    b.classList.toggle('active', b.dataset.mode === mode);
  });
  modeHintEl.textContent = MODE_HINTS[mode];

  if (mode === 'explode') {
    simController.pause();
    state.gait_mode = 'static';
    state.phase_state = null;
    if (!keepExplode && state.exploded_ratio < 0.05) {
      startTransition({ exploded_ratio: 0.85 }, 0.75);
    }
    updateExplodeBarUI(true);
  } else {
    updateExplodeBarUI(state.exploded_ratio > 0.01);
  }
  updateControlUIState();
}

function updateExplodeBarUI(forceShow = false) {
  const show = (forceShow || state.interaction_mode === 'explode' || state.exploded_ratio > 0.01) && state.mfg_preview_mode === 'robot';
  explodeBar.classList.toggle('hidden', !show);
  const pct = Math.round(state.exploded_ratio * 100);
  explodeSlider.value = String(pct);
  explodeVal.textContent = `${pct}%`;
}

function setExplode(ratio) {
  const r = clamp(Number(ratio) || 0, 0, 1);
  if (state.mfg_preview_mode !== 'robot') mfgController.setPreviewMode('robot');
  simController.pause();
  state.gait_mode = 'static';
  state.phase_state = null;
  state.transition = null;
  state.exploded_ratio = r;
  bumpRevision('explode_slider');
  updateExplodeBarUI(r > 0 || state.interaction_mode === 'explode');
  updateControlUIState();
}

function toggleSkeleton(flag) {
  state.show_avatar_skeleton = flag !== undefined ? !!flag : !state.show_avatar_skeleton;
  skeletonGroup.visible = state.show_avatar_skeleton;
  for (const id of ['btn-skeleton', 'btn-skeleton-b']) {
    const btn = $(id);
    if (btn) {
      btn.classList.toggle('active', state.show_avatar_skeleton);
      btn.setAttribute('aria-pressed', String(state.show_avatar_skeleton));
    }
  }
  bumpRevision('ui_overlay');
  updateControlUIState();
}

function toggleTelemetry(flag) {
  state.show_telemetry_overlay = flag !== undefined ? !!flag : !state.show_telemetry_overlay;
  telemetry3DGroup.visible = state.show_telemetry_overlay && state.mfg_preview_mode === 'robot';
  telemetryHud.classList.toggle('hidden-overlay', !state.show_telemetry_overlay || state.mfg_preview_mode !== 'robot');
  for (const id of ['btn-telemetry', 'btn-telemetry-b']) {
    const btn = $(id);
    if (btn) {
      btn.classList.toggle('active', state.show_telemetry_overlay);
      btn.setAttribute('aria-pressed', String(state.show_telemetry_overlay));
    }
  }
  simController.setTelemetryState(state.show_telemetry_overlay);
  bumpRevision('ui_overlay');
  updateControlUIState();
}

function toggleStressOverlay(flag, fieldMode) {
  state.show_stress_overlay = flag !== undefined ? !!flag : !state.show_stress_overlay;
  if (fieldMode === 'von_mises' || fieldMode === 'buckling') {
    state.stress_field_mode = fieldMode;
  }
  feaCard.classList.toggle('hidden', !state.show_stress_overlay);
  const btn = $('btn-stress');
  if (btn) {
    btn.classList.toggle('active', state.show_stress_overlay);
    btn.setAttribute('aria-pressed', String(state.show_stress_overlay));
  }
  simController.setFieldOverlayState(state.show_stress_overlay, state.stress_field_mode);
  state.fea = simController.getActiveStressConfig();
  updateFEACardDOM();
  if (state.ready) buildStressSleeves();
  bumpRevision('ui_overlay');
  updateControlUIState();
}

function syncResponsiveDrawers(forceCollapseMobile = false) {
  const isMobile = window.innerWidth <= 768;
  if (isMobile) {
    if (forceCollapseMobile) {
      controlPanel.classList.add('mobile-closed');
      document.querySelectorAll('[data-mob-tab]').forEach((b) => b.classList.remove('active'));
    }
  } else {
    controlPanel.classList.remove('mobile-closed');
  }
}

function resetAll(resetCamera = true) {
  simController.reset();
  mfgController.playAssembly(false);
  if (state.mfg_preview_mode !== 'robot') mfgController.setPreviewMode('robot');

  state.gait_mode = 'static';
  state.phase_state = null;
  state.show_obstacle = false;
  state.sim_slope_deg = 0;
  state.sim_terrain = 'flat';
  state.selected_part_id = null;
  state.selected_leg = null;
  state.last_guard_msg = 'NOMINAL · 32mm CLEAR';
  state.last_guard_warn = false;
  state.is_resetting = true;

  state.clip_plane.enabled = false;
  state.clip_plane.value = 0;
  syncClipPlane();

  state.interaction_mode = 'orbit';
  document.querySelectorAll('#pane-manip .seg-btn').forEach((b) => {
    b.classList.toggle('active', b.dataset.mode === 'orbit');
  });
  modeHintEl.textContent = MODE_HINTS.orbit;

  const neutral = computeNeutralStance(defaultBodyTransform(), 1.0, socketAzRuntime);
  startTransition({
    body: defaultBodyTransform(),
    joints: neutral.joints,
    pedicel_pitch_deg: 5.0,
    abdomen_bay_open: 0,
    chelicerae_deploy: 0,
    optics_extend: 0,
    exploded_ratio: 0,
  }, 0.50);

  if (resetCamera) setCameraPreset('hero');
  syncResponsiveDrawers(true);
  bumpRevision('reset');
  nlFeedback.classList.remove('err');
  nlFeedback.textContent = '已复位至标准站立基准姿态（24-DoF 归零，机身 106.1 mm）';

  explodeBar.classList.add('hidden');
  explodeSlider.value = '0';
  explodeVal.textContent = '0%';
  updateControlUIState();
}

// ============================================================================
// Pointer Interaction: Clipping Plane Drag + IK Drag + Whole-Body Drag + Pick
// ============================================================================
const raycaster = new THREE.Raycaster();
const pointerNDC = new THREE.Vector2();
const dragPlane = new THREE.Plane();
const dragHitPt = new THREE.Vector3();
const dragOffset = new THREE.Vector3();

let activeDrag = null;

function setPointerFromEvent(e) {
  const rect = canvas.getBoundingClientRect();
  pointerNDC.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
  pointerNDC.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
}

function findPartTagFromObject(obj) {
  let cur = obj;
  while (cur && cur !== scene) {
    if (cur.userData?.ikHandle) return { kind: 'handle', id: cur.userData.ikHandle };
    if (cur.userData?.bodyLiftHandle) return { kind: 'body_lift', id: 'Thorax' };
    if (cur.userData?.partTag) return { kind: 'mesh', id: cur.userData.partTag };
    cur = cur.parent;
  }
  return null;
}

canvas.addEventListener('pointerdown', (e) => {
  if (e.button !== 0 || !state.ready || state.mfg_preview_mode !== 'robot') return;
  setPointerFromEvent(e);
  raycaster.setFromCamera(pointerNDC, camera);

  // 0. Check Draggable Clipping Section Plane handle first when enabled
  if (state.clip_plane.enabled) {
    const cHits = raycaster.intersectObjects(clipHandlePickables, false);
    if (cHits.length > 0) {
      orbit.enabled = false;
      state.camAnim = null;
      const handleWorld = new THREE.Vector3();
      sectionPlaneHelper.getWorldPosition(handleWorld);
      const camDir = new THREE.Vector3();
      camera.getWorldDirection(camDir);
      camDir.negate().normalize();
      dragPlane.setFromNormalAndCoplanarPoint(camDir, handleWorld);
      activeDrag = { kind: 'clip_plane' };
      canvas.setPointerCapture(e.pointerId);
      canvas.classList.add('grabbing');
      return;
    }
  }

  // 1. In drag_part_ik mode
  if (state.interaction_mode === 'drag_part_ik') {
    const hHits = raycaster.intersectObjects(ikPickables, false);
    let pickedId = hHits.length > 0 ? hHits[0].object.userData.ikHandle : null;

    if (!pickedId && modelRoot) {
      const mHits = raycaster.intersectObject(modelRoot, true);
      if (mHits.length > 0) {
        const tag = findPartTagFromObject(mHits[0].object);
        if (tag && (LEG_CODES.includes(tag.id) || tag.id.startsWith('Mandible') || tag.id.startsWith('Fang'))) {
          pickedId = tag.id.startsWith('Fang.') ? `Mandible.${tag.id.slice(-1)}` : tag.id;
        }
      }
    }

    if (pickedId) {
      orbit.enabled = false;
      state.camAnim = null;
      simController.pause();
      state.gait_mode = 'static';
      state.phase_state = null;
      state.transition = null;
      state.selected_part_id = pickedId;
      state.selected_leg = LEG_CODES.includes(pickedId) ? pickedId : null;

      if (LEG_CODES.includes(pickedId)) {
        const footPos = new THREE.Vector3();
        nodeMap[`Foot.${pickedId}`].getWorldPosition(footPos);
        const camDir = new THREE.Vector3();
        camera.getWorldDirection(camDir);
        camDir.negate().normalize();
        dragPlane.setFromNormalAndCoplanarPoint(camDir, footPos);
        raycaster.ray.intersectPlane(dragPlane, dragHitPt);
        dragOffset.subVectors(footPos, dragHitPt);
        activeDrag = { kind: 'foot', legCode: pickedId };
        canvas.setPointerCapture(e.pointerId);
        canvas.classList.add('grabbing');
        return;
      } else if (pickedId.startsWith('Mandible')) {
        activeDrag = { kind: 'fang', partId: pickedId, startY: e.clientY, startDeploy: state.chelicerae_deploy };
        canvas.setPointerCapture(e.pointerId);
        canvas.classList.add('grabbing');
        return;
      }
    }
    return;
  }

  // 2. In drag_whole mode
  if (state.interaction_mode === 'drag_whole') {
    const liftHits = raycaster.intersectObjects(bodyLiftHandleGroup.children, false);
    if (liftHits.length > 0) {
      orbit.enabled = false;
      state.camAnim = null;
      simController.pause();
      state.gait_mode = 'static';
      state.phase_state = null;
      state.transition = null;
      const curFeet = {};
      for (const c of LEG_CODES) curFeet[c] = computeLegFK(c, state.joints[c], state.body, socketAzRuntime).foot;
      activeDrag = { kind: 'body_y', startY: e.clientY, startBody: { ...state.body }, startFeet: curFeet };
      state.selected_part_id = 'Thorax';
      canvas.setPointerCapture(e.pointerId);
      canvas.classList.add('grabbing');
      return;
    }

    if (modelRoot) {
      const mHits = raycaster.intersectObject(modelRoot, true);
      if (mHits.length > 0) {
        orbit.enabled = false;
        state.camAnim = null;
        simController.pause();
        state.gait_mode = 'static';
        state.phase_state = null;
        state.transition = null;
        const curFeet = {};
        for (const c of LEG_CODES) curFeet[c] = computeLegFK(c, state.joints[c], state.body, socketAzRuntime).foot;

        if (e.altKey) {
          activeDrag = { kind: 'body_rot', startX: e.clientX, startY: e.clientY, startBody: { ...state.body }, startFeet: curFeet };
        } else if (e.shiftKey) {
          activeDrag = { kind: 'body_y', startY: e.clientY, startBody: { ...state.body }, startFeet: curFeet };
        } else {
          const hitPt = mHits[0].point.clone();
          dragPlane.setFromNormalAndCoplanarPoint(new THREE.Vector3(0, 1, 0), hitPt);
          raycaster.ray.intersectPlane(dragPlane, dragHitPt);
          activeDrag = { kind: 'body_xz', startHit: dragHitPt.clone(), startBody: { ...state.body }, startFeet: curFeet };
        }
        state.selected_part_id = 'Thorax';
        canvas.setPointerCapture(e.pointerId);
        canvas.classList.add('grabbing');
        return;
      }
    }
    return;
  }

  activeDrag = { kind: 'click_probe', startX: e.clientX, startY: e.clientY };
});

canvas.addEventListener('pointermove', (e) => {
  if (!state.ready || state.mfg_preview_mode !== 'robot') return;
  setPointerFromEvent(e);

  if (!activeDrag && state.interaction_mode === 'drag_part_ik') {
    raycaster.setFromCamera(pointerNDC, camera);
    const hits = raycaster.intersectObjects(ikPickables, false);
    const hovered = hits.length > 0 ? hits[0].object.userData.ikHandle : null;
    canvas.classList.toggle('ik-hover', !!hovered);
    for (const [k, grp] of Object.entries(ikHandleMeshes)) {
      grp.scale.setScalar(k === hovered ? 1.28 : 1.0);
    }
    return;
  }

  if (!activeDrag || activeDrag.kind === 'click_probe') return;

  raycaster.setFromCamera(pointerNDC, camera);

  if (activeDrag.kind === 'clip_plane') {
    if (raycaster.ray.intersectPlane(dragPlane, dragHitPt)) {
      const localPt = robotStageGroup.worldToLocal(dragHitPt.clone());
      const ax = state.clip_plane.axis;
      const [lo, hi] = CLIP_RANGES[ax];
      const val = ((localPt[ax] - lo) / (hi - lo)) * 200 - 100;
      setClipPlane({ value: clamp(val, -100, 100) });
    }
  } else if (activeDrag.kind === 'foot') {
    if (raycaster.ray.intersectPlane(dragPlane, dragHitPt)) {
      const targetWorld = dragHitPt.clone().add(dragOffset);
      const localPt = robotStageGroup.worldToLocal(targetWorld);
      dragFootTo(activeDrag.legCode, [
        localPt.x * MM_PER_GLB,
        Math.max(0, localPt.y * MM_PER_GLB),
        localPt.z * MM_PER_GLB,
      ], 'user_drag');
    }
  } else if (activeDrag.kind === 'fang') {
    const dy = (activeDrag.startY - e.clientY) / 140;
    state.chelicerae_deploy = clamp(activeDrag.startDeploy + dy, -0.55, 1.0);
    state.optics_extend = clamp(Math.max(0, state.chelicerae_deploy) * 0.85, 0, 1);
    bumpRevision('user_drag');
    updateControlUIState();
  } else if (activeDrag.kind === 'body_y') {
    const dyMm = (activeDrag.startY - e.clientY) * 0.55;
    state.body.y_glb = clamp(activeDrag.startBody.y_glb + dyMm * GLB_PER_MM, 52 * GLB_PER_MM, 172 * GLB_PER_MM);
    solveAllFeetForBody(activeDrag.startFeet);
    bumpRevision('user_drag');
    updateControlUIState();
  } else if (activeDrag.kind === 'body_rot') {
    state.body.pitch_deg = clamp(activeDrag.startBody.pitch_deg + (e.clientY - activeDrag.startY) * 0.16, -22, 22);
    state.body.roll_deg = clamp(activeDrag.startBody.roll_deg + (e.clientX - activeDrag.startX) * 0.16, -20, 20);
    solveAllFeetForBody(activeDrag.startFeet);
    bumpRevision('user_drag');
    updateControlUIState();
  } else if (activeDrag.kind === 'body_xz') {
    if (raycaster.ray.intersectPlane(dragPlane, dragHitPt)) {
      const dx = dragHitPt.x - activeDrag.startHit.x;
      const dz = dragHitPt.z - activeDrag.startHit.z;
      const nextX = clamp(activeDrag.startBody.x_glb + dx, -0.40, 0.40);
      const nextZ = clamp(activeDrag.startBody.z_glb + dz, -0.40, 0.40);
      const deltaX = nextX - activeDrag.startBody.x_glb;
      const deltaZ = nextZ - activeDrag.startBody.z_glb;
      state.body.x_glb = nextX;
      state.body.z_glb = nextZ;

      const shiftMm = Math.hypot(deltaX, deltaZ) * MM_PER_GLB;
      if (shiftMm < 52) {
        solveAllFeetForBody(activeDrag.startFeet);
      } else {
        const shiftedFeet = {};
        for (const c of LEG_CODES) {
          shiftedFeet[c] = [activeDrag.startFeet[c][0] + deltaX, activeDrag.startFeet[c][1], activeDrag.startFeet[c][2] + deltaZ];
        }
        solveAllFeetForBody(shiftedFeet);
      }
      bumpRevision('user_drag');
      updateControlUIState();
    }
  }
});

function solveAllFeetForBody(targetFeetMap) {
  const placed = {};
  let anyWarn = false;
  for (const c of LEG_CODES) {
    const res = solveLegIK(c, targetFeetMap[c], state.body, placed, socketAzRuntime);
    state.joints[c] = res.joints;
    placed[c] = res.fk.foot;
    if (res.clamped || res.collisionRepelled) anyWarn = true;
  }
  state.last_guard_msg = anyWarn ? 'WORKSPACE CLAMPED (SAFE)' : 'NOMINAL · 32mm CLEAR';
  state.last_guard_warn = anyWarn;
}

canvas.addEventListener('pointerup', (e) => {
  if (activeDrag && activeDrag.kind === 'click_probe') {
    const dist = Math.hypot(e.clientX - activeDrag.startX, e.clientY - activeDrag.startY);
    if (dist < 5 && modelRoot && state.mfg_preview_mode === 'robot') {
      setPointerFromEvent(e);
      raycaster.setFromCamera(pointerNDC, camera);
      const hits = raycaster.intersectObject(modelRoot, true);
      if (hits.length > 0) {
        const tag = findPartTagFromObject(hits[0].object);
        if (tag) {
          state.selected_part_id = tag.id;
          state.selected_leg = LEG_CODES.includes(tag.id) ? tag.id : null;
          updateControlUIState();
        }
      } else {
        state.selected_part_id = null;
        state.selected_leg = null;
        updateControlUIState();
      }
    }
  }
  activeDrag = null;
  orbit.enabled = true;
  canvas.classList.remove('grabbing');
  if (canvas.hasPointerCapture?.(e.pointerId)) canvas.releasePointerCapture(e.pointerId);
});

canvas.addEventListener('pointercancel', () => {
  activeDrag = null;
  orbit.enabled = true;
  canvas.classList.remove('grabbing');
});

// ============================================================================
// LiveState & BundleMeta Export
// ============================================================================
function getLiveState() {
  const activePoseJoints = {};
  for (const code of LEG_CODES) {
    const j = state.joints[code];
    activePoseJoints[code] = {
      coxa_yaw_deg: +j.coxa_yaw.toFixed(2),
      femur_pitch_deg: +j.femur_pitch.toFixed(2),
      tibia_pitch_deg: +j.tibia_pitch.toFixed(2),
      ankle_pitch_deg: +j.ankle_pitch.toFixed(2),
    };
  }
  activePoseJoints.pedicel_pitch_deg = +state.pedicel_pitch_deg.toFixed(2);
  activePoseJoints.abdomen_bay_open = +state.abdomen_bay_open.toFixed(3);
  activePoseJoints.chelicerae_deploy = +state.chelicerae_deploy.toFixed(3);
  activePoseJoints.optics_extend = +state.optics_extend.toFixed(3);

  return {
    schema: 'cantus.live_state/v1.1',
    revision: state.revision,
    updated_by: state.updated_by,
    active_tab: state.active_tab,
    interaction_mode: state.interaction_mode,
    mfg_preview_mode: state.mfg_preview_mode,
    gait_mode: state.gait_mode,
    active_camera_preset: state.active_camera_preset,
    clip_plane: { ...state.clip_plane },
    show_avatar_skeleton: state.show_avatar_skeleton,
    show_telemetry_overlay: state.show_telemetry_overlay,
    show_stress_overlay: state.show_stress_overlay,
    stress_field_mode: state.stress_field_mode,
    active_pose_joints: activePoseJoints,
    whole_body_transform: bodyTransformToEng(state.body),
    exploded_ratio: +state.exploded_ratio.toFixed(3),
    selected_part_id: state.selected_part_id,
    foot_positions_mm: structuredClone(state.telemetry.foot_positions_mm),
    com_projection_mm: state.telemetry.com_projection_mm.slice(),
    support_margin_mm: state.telemetry.support_margin_mm,
    min_servo_margin_pct: state.telemetry.min_servo_margin_pct,
    stance_count: state.telemetry.stance_count,
    sim: (simController ? simController.getState() : {}),
    mfg: (mfgController ? mfgController.getState() : {}),
  };
}

function getBundleMeta() {
  const gl = renderer.getContext();
  const dbg = gl.getExtension('WEBGL_debug_renderer_info');
  const gpu = dbg ? gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) : 'WebGL2';
  return {
    ready: state.ready,
    gpu,
    draw_calls: renderer.info.render.calls,
    triangles: renderer.info.render.triangles,
    sim_bundle: simController.getBundleMeta(),
    mfg_bundles: mfgController.getBundleMeta(),
  };
}

// ============================================================================
// HUD DOM Builders & 15 Hz Telemetry Refresh
// ============================================================================
const legRowRefs = {};

function initStaticHUD() {
  const mountChips = (host, list) => {
    if (!host) return;
    host.innerHTML = '';
    for (const preset of list) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'quick-chip';
      btn.innerHTML = `<span>${preset.label}</span><span class="quick-tag">${preset.tag}</span>`;
      btn.title = preset.text;
      btn.addEventListener('click', () => {
        nlInput.value = preset.text;
        execNaturalLanguage(preset.text);
      });
      host.appendChild(btn);
    }
  };
  mountChips(quickChipsEl, QUICK_NL_PRESETS);
  mountChips(extraChipsEl, EXTRA_PLATFORM_CHIPS);

  legMatrixEl.innerHTML = '';
  for (const code of LEG_CODES) {
    const row = document.createElement('div');
    row.className = 'leg-row';
    row.innerHTML = `
      <span class="leg-code">${code}</span>
      <span class="leg-state-dot"></span>
      <div class="leg-bar-track"><div class="leg-bar-fill" style="width:20%"></div></div>
      <span class="leg-angles">0° 32° -93°</span>
      <span class="leg-load">22%</span>
    `;
    row.addEventListener('click', () => {
      state.selected_part_id = code;
      state.selected_leg = code;
      updateControlUIState();
    });
    legMatrixEl.appendChild(row);
    legRowRefs[code] = {
      row,
      dot: row.querySelector('.leg-state-dot'),
      fill: row.querySelector('.leg-bar-fill'),
      angles: row.querySelector('.leg-angles'),
      load: row.querySelector('.leg-load'),
    };
  }

  // Mobile default: keep right drawer collapsed so first screen frames the full spider cleanly
  if (window.innerWidth <= 768) {
    controlPanel.classList.add('mobile-closed');
  }
}
initStaticHUD();

function updateControlUIState() {
  let pillText = 'STANDBY';
  let pillClass = 'state-pill';
  const simSt = (simController ? simController.getState() : {});

  if (state.is_resetting) {
    pillText = 'STANDBY';
  } else if (state.mfg_preview_mode === 'fdm') {
    pillText = 'FDM SLICER';
    pillClass += ' active-gait';
  } else if (state.mfg_preview_mode === 'cnc') {
    pillText = 'CNC 3-AXIS CAM';
    pillClass += ' active-warn';
  } else if (state.active_tab === 'sim' && simSt.derived?.overload) {
    pillText = 'OVERLOAD ALERT';
    pillClass += ' active-crit';
  } else if (state.gait_mode === 'slope_climb') {
    pillText = `SLOPE ${Math.round(state.sim_slope_deg)}°`;
    pillClass += ' active-gait';
  } else if (state.gait_mode === 'tetrapod_forward') {
    pillText = 'TETRAPOD GAIT';
    pillClass += ' active-gait';
  } else if (state.gait_mode === 'crab_lateral') {
    pillText = 'CRAB WALK';
    pillClass += ' active-gait';
  } else if (state.gait_mode === 'step_over_obstacle') {
    pillText = 'STEP OVER 25mm';
    pillClass += ' active-gait';
  } else if (state.abdomen_bay_open > 0.4) {
    pillText = 'ABDOMEN BAY OPEN';
    pillClass += ' active-warn';
  } else if (state.exploded_ratio > 0.05) {
    pillText = `EXPLODE ${Math.round(state.exploded_ratio * 100)}%`;
    pillClass += ' active-warn';
  } else if (state.clip_plane.enabled) {
    pillText = `SECTION ${state.clip_plane.axis.toUpperCase()}`;
    pillClass += ' active-warn';
  } else if (state.interaction_mode === 'drag_part_ik') {
    pillText = 'IK DRAG ACTIVE';
    pillClass += ' active-gait';
  } else if (state.interaction_mode === 'drag_whole') {
    pillText = '6-DoF BODY DRAG';
    pillClass += ' active-warn';
  }
  statePill.textContent = pillText;
  statePill.className = pillClass;

  $('sync-badge').textContent = `rev ${state.revision} · ${state.updated_by}`;

  const sel = state.selected_part_id;
  $('sel-part-name').textContent = sel || 'AR-8 Chassis';
  if (sel && LEG_CODES.includes(sel)) {
    const fp = state.telemetry.foot_positions_mm[sel];
    $('sel-part-xyz').textContent = `${fp[0].toFixed(0)}, ${fp[1].toFixed(0)}, ${fp[2].toFixed(0)} mm`;
  } else {
    const bp = bodyTransformToEng(state.body).position_mm;
    $('sel-part-xyz').textContent = `H ${bp[1].toFixed(1)} mm (${bp[0].toFixed(0)}, ${bp[2].toFixed(0)})`;
  }
  const gEl = $('sel-part-guard');
  gEl.textContent = state.last_guard_msg;
  gEl.className = state.last_guard_warn ? 'guard-warn' : 'guard-ok';

  if (jsonPreviewEl.parentElement?.open) {
    jsonPreviewEl.textContent = JSON.stringify({
      last_command: state.last_command,
      live_state: getLiveState(),
    }, null, 2);
  }
}

let lastHudPaintMs = 0;
function paintTelemetryHUD(nowMs) {
  if (nowMs - lastHudPaintMs < 70) return;
  lastHudPaintMs = nowMs;

  const tel = state.telemetry;
  const hMm = state.body.y_glb * MM_PER_GLB;
  $('kpi-height').innerHTML = `${hMm.toFixed(1)} <small>mm</small>`;

  const mEl = $('kpi-margin');
  const mSign = tel.support_margin_mm >= 0 ? '+' : '';
  mEl.innerHTML = `${mSign}${tel.support_margin_mm.toFixed(1)} <small>mm</small>`;
  mEl.className = 'kpi-val ' + (tel.support_margin_mm >= 25 ? 'ok' : tel.support_margin_mm >= 5 ? 'warn' : 'crit');

  const sEl = $('kpi-servo');
  sEl.innerHTML = `${tel.min_servo_margin_pct.toFixed(1)} <small>%</small>`;
  sEl.className = 'kpi-val ' + (tel.min_servo_margin_pct >= 35 ? 'ok' : tel.min_servo_margin_pct >= 15 ? 'warn' : 'crit');

  $('kpi-optics').innerHTML = state.optics_extend > 0.35 ? '8/8 <small>SCAN</small>' : '8/8 <small>LOCK</small>';
  $('stance-badge').textContent = `${tel.stance_count}/8 STANCE`;
  $('b-stance-badge').textContent = `${tel.stance_count}/8 STANCE · MARGIN ${tel.min_servo_margin_pct.toFixed(0)}%`;
  $('kpi-com').textContent = `${tel.com_projection_mm[0].toFixed(1)}, ${tel.com_projection_mm[1].toFixed(1)} mm`;
  $('kpi-bay').textContent = state.abdomen_bay_open > 0.4
    ? 'OPEN 66° · 3S 11.8V'
    : state.exploded_ratio > 0.1
      ? `EXPLODE ${Math.round(state.exploded_ratio * 100)}%`
      : 'SEALED · 11.8V';

  let bHtml = '';
  for (const code of LEG_CODES) {
    const r = legRowRefs[code];
    const ld = tel.leg_loads[code];
    const j = state.joints[code];
    const ph = state.phase_state?.[code];

    r.row.classList.toggle('selected-leg', state.selected_part_id === code);
    r.dot.classList.toggle('swing', !ld.grounded);

    const barPct = ph ? Math.round(ph.u * 100) : Math.round(ld.load_pct);
    r.fill.style.width = `${clamp(barPct, 4, 100)}%`;
    r.fill.className = 'leg-bar-fill' + (!ld.grounded ? ' swing' : ld.load_pct > 65 ? ' high' : '');
    r.angles.textContent = `${Math.round(j.coxa_yaw)}° ${Math.round(j.femur_pitch)}° ${Math.round(j.tibia_pitch)}°`;
    r.load.textContent = `${Math.round(ld.load_pct)}%`;

    if (state.active_tab === 'skeleton_nl') {
      bHtml += `<div class="b-servo-pill"><strong>${code}</strong><span>${Math.round(j.coxa_yaw)}/${Math.round(j.femur_pitch)}/${Math.round(j.tibia_pitch)}°</span><span>${Math.round(ld.load_pct)}%</span></div>`;
    }
  }
  if (state.active_tab === 'skeleton_nl' && bServoSummaryEl) {
    bServoSummaryEl.innerHTML = bHtml;
  }
}

// ============================================================================
// Wire Up All UI & Responsive Events
// ============================================================================
document.querySelectorAll('.tab-btn').forEach((btn) => {
  btn.addEventListener('click', () => setTab(btn.dataset.tab));
});
document.querySelectorAll('#pane-manip .seg-btn').forEach((btn) => {
  btn.addEventListener('click', () => setMode(btn.dataset.mode));
});
document.querySelectorAll('.cam-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    if (state.mfg_preview_mode !== 'robot') mfgController.setPreviewMode('robot');
    setCameraPreset(btn.dataset.cam);
  });
});

$('btn-clip-toggle').addEventListener('click', () => setClipPlane({ enabled: !state.clip_plane.enabled }));
document.querySelectorAll('[data-clip-axis]').forEach((btn) => {
  btn.addEventListener('click', () => setClipPlane({ enabled: true, axis: btn.dataset.clipAxis }));
});
$('btn-clip-invert').addEventListener('click', () => setClipPlane({ enabled: true, invert: !state.clip_plane.invert }));
$('clip-slider').addEventListener('input', (e) => setClipPlane({ enabled: true, value: Number(e.target.value) }));

$('btn-skeleton').addEventListener('click', () => toggleSkeleton());
$('btn-skeleton-b').addEventListener('click', () => toggleSkeleton());
$('btn-telemetry').addEventListener('click', () => toggleTelemetry());
$('btn-telemetry-b').addEventListener('click', () => toggleTelemetry());
$('btn-stress').addEventListener('click', () => toggleStressOverlay());
$('btn-reset').addEventListener('click', () => resetAll(true));

explodeSlider.addEventListener('input', (e) => setExplode(Number(e.target.value) / 100));
$('btn-explode-full').addEventListener('click', () => startTransition({ exploded_ratio: 1.0 }, 0.75));
$('btn-explode-zero').addEventListener('click', () => startTransition({ exploded_ratio: 0.0 }, 0.65));

nlForm.addEventListener('submit', (e) => {
  e.preventDefault();
  execNaturalLanguage(nlInput.value);
});

$('btn-collapse-tel').addEventListener('click', () => {
  const col = telemetryHud.classList.toggle('collapsed');
  $('btn-collapse-tel').textContent = col ? '+' : '−';
});
$('btn-collapse-ctrl').addEventListener('click', () => {
  if (window.innerWidth <= 768) {
    controlPanel.classList.add('mobile-closed');
    document.querySelectorAll('[data-mob-tab]').forEach((b) => b.classList.remove('active'));
  } else {
    const col = controlPanel.classList.toggle('collapsed');
    $('btn-collapse-ctrl').textContent = col ? '+' : '−';
  }
});

// Mobile 5-button dock (A 操控 / B 指令 / C 仿真 / D 制造 / 复位)
document.querySelectorAll('[data-mob-tab]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const targetTab = btn.dataset.mobTab;
    const alreadyOpenSame = !controlPanel.classList.contains('mobile-closed') && state.active_tab === targetTab;
    if (alreadyOpenSame) {
      controlPanel.classList.add('mobile-closed');
      btn.classList.remove('active');
    } else {
      setTab(targetTab, true);
    }
  });
});
$('mob-btn-reset').addEventListener('click', () => resetAll(true));

jsonPreviewEl.parentElement?.addEventListener('toggle', () => updateControlUIState());

let lastViewportWasMobile = window.innerWidth <= 768;
let lastViewportWasPortrait = (window.innerWidth / Math.max(1, window.innerHeight)) < 0.85;

function handleResize() {
  const w = window.innerWidth;
  const h = Math.max(1, window.innerHeight);
  camera.aspect = w / h;
  updateCameraFOVForAspect();
  camera.updateProjectionMatrix();
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
  renderer.setSize(w, h, false);

  const isMobile = w <= 768;
  const isPortrait = (w / h) < 0.85;
  if (isMobile !== lastViewportWasMobile) {
    syncResponsiveDrawers(isMobile);
    lastViewportWasMobile = isMobile;
  }
  if (isPortrait !== lastViewportWasPortrait) {
    lastViewportWasPortrait = isPortrait;
    setCameraPreset(state.active_camera_preset, true);
  }
}
window.addEventListener('resize', handleResize);

// ============================================================================
// Complete Standard `window.CANTUS_ENG` Public API
// ============================================================================
window.CANTUS_ENG = {
  execNaturalLanguage,
  applyControlSignal: (cmd) => applyControlSignal(cmd, 'api_signal'),
  getLiveState,
  setMode,
  setTab,
  setCameraPreset,
  toggleSkeleton,
  toggleTelemetry,
  toggleStressOverlay,
  setClipPlane,
  setExplode,
  setSimParams: (opts) => simController.setParams(opts),
  playSim: () => simController.play(),
  pauseSim: () => simController.pause(),
  resetSim: () => simController.reset(),
  setAssemblyStep: (stepNum) => mfgController.setAssemblyStep(stepNum),
  playAssembly: (flag = true) => mfgController.playAssembly(flag),
  setMfgPreviewMode: (mode) => mfgController.setPreviewMode(mode === 'slicer' ? 'fdm' : mode),
  setSlicerLayer: (layer1Based) => mfgController.setSlicerLayer(layer1Based),
  dragFootTo: (legCode, xyzEngMm) => dragFootTo(legCode, xyzEngMm, 'user_drag'),
  reset: () => resetAll(true),
  isReady: () => state.ready,
  getBundleMeta,
};

// ============================================================================
// Bootstrap AR8.glb + All JSON Bundles & Run 60 FPS Render Loop
// ============================================================================

function batchStaticMeshes(root) {
  const KEEP_RE = /^(Weaver|Thorax|Carapace|Lidar|Optics|Palp\.|Mandible\.|Fang\.|Socket\.|Yaw\.|Hip\.|Femur\.|Knee\.|Tibia\.|Ankle\.|Foot\.|Pedicel|ABD ·|Petal |Window |Spool|Pinion|Injector |Tether|Dart)/;
  root.updateMatrixWorld(true);
  const batches = new Map();
  root.traverse((m) => {
    if (!m.isMesh || !m.geometry || !m.material) return;
    const nm = m.userData?.name || m.name || '';
    if (KEEP_RE.test(nm)) return;
    let a = m.parent;
    while (a && a !== root) {
      const an = a.userData?.name || a.name || '';
      if (KEEP_RE.test(an)) break;
      a = a.parent;
    }
    if (!a) a = root;
    const key = a.uuid + '::' + m.material.uuid;
    if (!batches.has(key)) batches.set(key, { a, mat: m.material, list: [] });
    batches.get(key).list.push(m);
  });
  for (const { a, mat, list } of batches.values()) {
    if (list.length < 2) continue;
    const inv = a.matrixWorld.clone().invert();
    const geos = [];
    let ok = true;
    for (const m of list) {
      let g = m.geometry.clone();
      if (g.index) g = g.toNonIndexed();
      g.applyMatrix4(new THREE.Matrix4().multiplyMatrices(inv, m.matrixWorld));
      // Normalize attributes so mergeGeometries never rejects mixed UV/normal sets
      if (!g.getAttribute('normal')) g.computeVertexNormals();
      for (const attr of Object.keys(g.attributes)) {
        if (attr !== 'position' && attr !== 'normal') g.deleteAttribute(attr);
      }
      geos.push(g);
    }
    try {
      const merged = mergeGeometries(geos, false);
      if (merged) {
        const mesh = new THREE.Mesh(merged, mat);
        mesh.name = 'Batched_' + (mat.name || 'mat');
        a.add(mesh);
        for (const m of list) m.removeFromParent();
      }
    } catch { ok = false; }
    for (const g of geos) g.dispose();
  }
}

function assignPartTags(root) {
  root.traverse((o) => {
    if (!o.isMesh) return;
    o.castShadow = !o.material.transparent;
    o.receiveShadow = true;
    if (o.material.name === 'glass') {
      o.material.transparent = true;
      o.material.opacity = 0.14;
      o.material.depthWrite = false;
    }

    let cur = o;
    let tag = 'Thorax';
    while (cur && cur !== root) {
      const nm = cur.userData?.name || cur.name || '';
      const legMatch = nm.match(/^(?:Foot|Ankle|Tibia|Knee|Femur|Hip|Yaw|Socket)\.([LR][1-4])$/);
      if (legMatch) { tag = legMatch[1]; break; }
      if (/^(Mandible|Fang|Palp)\.[LR]$/.test(nm)) { tag = nm; break; }
      if (nm === 'Optics' || nm === 'Lidar' || nm === 'Carapace' || nm === 'Pedicel') { tag = nm; break; }
      if (nm.startsWith('ABD ·')) { tag = nm; break; }
      cur = cur.parent;
    }
    o.userData.partTag = tag;
  });
}

async function bootstrap() {
  try {
    setCameraPreset('hero', true);
    buildSkeletonAvatar();
    buildTelemetry3DOverlay();

    // Load simulation & manufacturing JSON bundles in parallel with AR8.glb
    const dataPromise = Promise.all([
      simController.loadBundle(),
      mfgController.loadAllData(),
    ]);

    const loader = new GLTFLoader();
    const gltf = await loader.loadAsync('./assets/AR8.glb?v=1.1.0', (ev) => {
      if (ev.total > 0) {
        const pct = Math.min(100, Math.round((ev.loaded / ev.total) * 100));
        loadingStatus.textContent = `正在加载 24-DoF 机械装配模型 (AR8.glb · ${pct}%)…`;
      }
    });

    modelRoot = gltf.scene;
    robotStageGroup.add(modelRoot);
    batchStaticMeshes(modelRoot);
    captureRestPose(modelRoot);
    assignPartTags(modelRoot);
    registerClippableMaterials(modelRoot);

    if (nodeMap['Pedicel']) {
      buildAbdomenBayElectronics(nodeMap['Pedicel']);
    }

    const neutralExact = computeNeutralStance(defaultBodyTransform(), 1.0, socketAzRuntime);
    state.joints = neutralExact.joints;

    state.ready = true;
    state.fea = simController.getActiveStressConfig();
    buildStressSleeves();
    applyRigToGLB(0);
    updateVisualHelpers(0);
    updateControlUIState();

    loadingOverlay.classList.add('done');
    document.body.dataset.ready = 'true';

    // Re-hydrate FEA sleeves once sim_bundle.json resolves
    await dataPromise;
    state.fea = simController.getActiveStressConfig();
    updateFEACardDOM();
    if (state.show_stress_overlay) buildStressSleeves();
    updateControlUIState();
  } catch (err) {
    console.error('Failed to load AR8.glb:', err);
    loadingStatus.textContent = `加载 AR8.glb 失败：${err.message || err}`;
  }
}

let lastFrameMs = performance.now();
function animate(nowMs) {
  requestAnimationFrame(animate);
  const dt = Math.min(0.05, Math.max(0.001, (nowMs - lastFrameMs) * 0.001));
  lastFrameMs = nowMs;
  const nowSec = nowMs * 0.001;

  if (state.camAnim) {
    const ca = state.camAnim;
    const rawU = clamp((nowSec - ca.t0) / ca.dur, 0, 1);
    const u = minJerk(rawU);
    camera.position.lerpVectors(ca.fromPos, ca.toPos, u);
    orbit.target.lerpVectors(ca.fromTarget, ca.toTarget, u);
    if (rawU >= 1) state.camAnim = null;
  }

  simController.tick(dt);
  mfgController.tick(dt);

  if (state.ready) {
    if (state.gait_mode !== 'static' && state.mfg_preview_mode === 'robot') {
      state.gait_time += dt;
      const gPose = evaluateGaitPose(state.gait_mode, state.gait_time, state.gait_base_body, {
        gaitHz: state.gait_hz,
        slopeDeg: state.sim_slope_deg,
        socketAzMap: socketAzRuntime,
      });
      state.body = gPose.bodyTransform;
      state.joints = gPose.joints;
      state.pedicel_pitch_deg = gPose.pedicelPitchDeg;
      state.phase_state = gPose.phaseState;
    } else if (state.transition) {
      stepTransition(nowSec);
    }

    const rigMoving = (state.gait_mode !== 'static' && state.mfg_preview_mode === 'robot') || Boolean(state.transition) || Boolean(state.drag?.active) || (state._lastShadowRev !== state.revision);
    if (rigMoving) {
      applyRigToGLB(nowSec);
      updateVisualHelpers(nowSec);
      state._shadowFrame = (state._shadowFrame || 0) + 1;
      if (state._lastShadowRev !== state.revision || (state._shadowFrame % 3 === 0)) {
        renderer.shadowMap.needsUpdate = true;
        state._lastShadowRev = state.revision;
      }
    }
    paintTelemetryHUD(nowMs);
  }

  orbit.update();
  clampOrbitTarget();
  renderer.render(scene, camera);
}

bootstrap();
requestAnimationFrame(animate);
