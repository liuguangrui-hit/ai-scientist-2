// Cantus Engineering SK-9 Deathstalker v2.0 — Unified 5-Zone Engineering & Simulation Workbench
// Offline-only Three.js ESM (zero external CDN, 100% pure relative paths).

import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import {
  MODEL_TO_MM, MM_TO_MODEL, DEG, RAD,
  LEG_META, LEG_NAMES, LEG_FOOT_PITCH, JOINT_LIMITS,
  clamp, smoothstep, v3Dist,
  bodyLocalToWorld, worldToBodyLocal, threeToRep103Meters,
  solveLegIK, legCoxaToGlbRotY, computeLegFK,
  computePincerFK, solvePincerIK,
  tail6ToVisualAngles, computeTailFK, solveTailIK,
  createStandingJoints, createNeutralWholeBody,
  computeWholeBodyTelemetry, computeBalanceCompensation,
  evaluateGaitStep, carapaceTwoStageInterlock,
} from './sk9_kinematics.js?v=2.0.0';
import { compileNLCommand } from './nl_compiler.js?v=2.0.0';
import { ParametricPanelController } from './parametric_panel.js?v=2.0.0';
import { SimPanelController } from './sim_panel.js?v=2.0.0';
import { MfgPanelController } from './mfg_panel.js?v=2.0.0';

const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => Array.from(document.querySelectorAll(sel));

const canvas = $('#viewport-canvas');
const calloutLayer = $('#callout-layer');

// --- Renderer, Scene, Camera, Controls ---
const renderer = new THREE.WebGLRenderer({
  canvas,
  antialias: true,
  alpha: true,
  powerPreference: 'high-performance',
  preserveDrawingBuffer: true,
});
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
renderer.setSize(window.innerWidth, window.innerHeight, false);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.15;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.localClippingEnabled = true;

const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(38, window.innerWidth / window.innerHeight, 0.08, 120);
const controls = new OrbitControls(camera, canvas);
controls.enableDamping = true;
controls.dampingFactor = 0.12;
// VQA-03 strict camera envelope (never penetrates floor y=0)
controls.minDistance = 2.4;
controls.maxDistance = 20.0;
controls.minPolarAngle = 0.08;
controls.maxPolarAngle = Math.PI * 0.485;

function enforceCameraBounds() {
  if (controls.target.y < 0.25) controls.target.y = 0.25;
  if (camera.position.y < 0.22) camera.position.y = 0.22;
}
controls.addEventListener('change', enforceCameraBounds);

// Studio PMREM lighting
const pmrem = new THREE.PMREMGenerator(renderer);
const roomEnv = new RoomEnvironment();
scene.environment = pmrem.fromScene(roomEnv, 0.035).texture;
scene.environmentIntensity = 0.80;
roomEnv.dispose();
pmrem.dispose();

const sunLight = new THREE.DirectionalLight(0xf9fff4, 3.0);
sunLight.position.set(5.5, 11.5, 4.5);
sunLight.castShadow = true;
sunLight.shadow.mapSize.set(2048, 2048);
Object.assign(sunLight.shadow.camera, { top: 8, bottom: -8, left: -8, right: 8, near: 0.5, far: 35 });
sunLight.shadow.normalBias = 0.014;
sunLight.shadow.bias = -0.00025;
scene.add(sunLight);

const coolFill = new THREE.DirectionalLight(0xcfe4ff, 1.35);
coolFill.position.set(-6.5, 5.2, 6.0);
scene.add(coolFill);

const rimLight = new THREE.DirectionalLight(0xa8f5e5, 1.05);
rimLight.position.set(-5.0, 4.0, -7.5);
scene.add(rimLight);

scene.add(new THREE.HemisphereLight(0xeef5ff, 0x202733, 0.58));

// --- Engineering Calibration Stage Floor ---
const stageGroup = new THREE.Group();
scene.add(stageGroup);

const shadowFloor = new THREE.Mesh(
  new THREE.PlaneGeometry(80, 80),
  new THREE.ShadowMaterial({ opacity: 0.52 })
);
shadowFloor.rotation.x = -Math.PI / 2;
shadowFloor.position.y = -0.002;
shadowFloor.receiveShadow = true;
stageGroup.add(shadowFloor);

const ringMat = new THREE.LineBasicMaterial({ color: 0x73859c, transparent: true, opacity: 0.22, depthWrite: false });
const accentRingMat = new THREE.LineBasicMaterial({ color: 0x0fb59b, transparent: true, opacity: 0.30, depthWrite: false });
for (const [r, mat] of [[2.94, accentRingMat], [4.12, ringMat], [5.88, ringMat], [8.24, ringMat]]) {
  const pts = [];
  for (let i = 0; i <= 144; i++) {
    const a = (i / 144) * Math.PI * 2;
    pts.push(new THREE.Vector3(Math.cos(a) * r, 0.002, Math.sin(a) * r));
  }
  stageGroup.add(new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(pts), mat));
}
const gridGroup = new THREE.Group();
stageGroup.add(gridGroup);
{
  const gPts = [];
  const step = 1.17647; // 100 mm
  const span = 12;
  for (let i = -span; i <= span; i++) {
    gPts.push(new THREE.Vector3(i * step, 0.001, -span * step), new THREE.Vector3(i * step, 0.001, span * step));
    gPts.push(new THREE.Vector3(-span * step, 0.001, i * step), new THREE.Vector3(span * step, 0.001, i * step));
  }
  const gMat = new THREE.LineBasicMaterial({ color: 0x3b495c, transparent: true, opacity: 0.20, depthWrite: false });
  gridGroup.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(gPts), gMat));
}

const contactCanvas = document.createElement('canvas');
contactCanvas.width = contactCanvas.height = 128;
{
  const ctx = contactCanvas.getContext('2d');
  const grad = ctx.createRadialGradient(64, 64, 4, 64, 64, 64);
  grad.addColorStop(0, 'rgba(0,0,0,0.68)');
  grad.addColorStop(0.58, 'rgba(0,0,0,0.28)');
  grad.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 128, 128);
}
const contactShadow = new THREE.Mesh(
  new THREE.PlaneGeometry(6.0, 7.6),
  new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(contactCanvas), transparent: true, depthWrite: false })
);
contactShadow.rotation.x = -Math.PI / 2;
contactShadow.position.y = 0.003;
stageGroup.add(contactShadow);

// --- Application State ---
const state = {
  revision: 0,
  updated_by: 'system_init',
  active_tab: 'control', // 'control' | 'parametric' | 'simulation' | 'manufacturing'
  active_module: 'A',    // 'A' | 'P' | 'C' | 'D' (legacy alias synced with active_tab)
  drawer_open: window.innerWidth > 820,
  section_bar_open: false,
  scene_mode: 'robot',   // 'robot' | 'print_slice' | 'cnc_cam'
  clean_capture: false,
  interaction_mode: 'drag_part_ik',
  show_avatar_skeleton: false,
  show_telemetry_overlay: true,
  show_fea_overlay: false,
  exploded_ratio: 0,
  selected_part_id: null,
  clip: {
    axis: 'off', // 'off' | 'x' | 'y' | 'z'
    ratio: 0.5,  // 0..1
    flip: false,
  },
  joints: createStandingJoints(),
  wb: createNeutralWholeBody(),
  aux: {
    tail_base_yaw: 0,
    carapace_open: 0,
    ocular_yaw: 0,
    ventral_yaw: 0,
    grasping: false,
    tail_j1_vel: 0,
  },
  groundedFeetWorld: Object.fromEntries(LEG_META.map((lm) => [lm.id, [...lm.stand]])),
  gait_active: false,
  stinger_world_lock: false,
  stinger_lock_world_three: null,
  stinger_lock_err_mm: 0,
  bus_highlight: false,
  last_command_id: 'init_standing_ready',
  last_command_summary: '已初始化八足接地解析 IK 与反弯六节尾刺基准态。',
  fps: 60,
  telemetry: null,
};

let activeTransition = null;
let gaitPhase = 0;
let gaitTreadmillOffset = 0;
let prevTailJ1 = state.joints.tail_j1_pitch;

// --- Bound GLB Model Nodes ---
const rig = {
  loaded: false,
  sceneRoot: null,
  root: null,
  body: null,
  legs: {},
  pincers: { left: {}, right: {} },
  tail: { rings: [], telson: null, aculeus: null },
  shutters: [],
  reactor: { carriage: null, rotor: null, guides: [], elevators: [], spindle: null, spindleHomeY: 0 },
  optics: { ocular: null, ventral: null },
  parts: [],
  partByName: new Map(),
  meshToPart: new Map(),
  meshToLimb: new Map(),
  hullMaterials: [],
};

// --- Dynamic 3D Overlays ---
const selectionOutlineGroup = new THREE.Group();
scene.add(selectionOutlineGroup);
let selectedPartNode = null;

const busGroup = new THREE.Group();
const busLabels = [];

const avatarGroup = new THREE.Group();
avatarGroup.visible = false;
scene.add(avatarGroup);
const avatarRefs = { bones: [], joints: [], capsules: [] };

const telemetryGroup = new THREE.Group();
telemetryGroup.visible = true;
scene.add(telemetryGroup);
const telVis = {
  polyMesh: null,
  polyLine: null,
  comMarker: null,
  comPlumb: null,
  comTrailLine: null,
  comTrailPts: [],
  marginLine: null,
  lockReticle: null,
  dragGuideLine: null,
};

const handlesGroup = new THREE.Group();
scene.add(handlesGroup);
const dragHandles = new Map();

const feaGroup = new THREE.Group();
feaGroup.visible = false;
scene.add(feaGroup);

// --- Cross-Section Clipping Plane & Visual Guide Frame ---
const clipPlane = new THREE.Plane(new THREE.Vector3(-1, 0, 0), 0);
const clipGuideGroup = new THREE.Group();
clipGuideGroup.visible = false;
scene.add(clipGuideGroup);
const clipGuidePlaneMesh = new THREE.Mesh(
  new THREE.PlaneGeometry(7.2, 5.2),
  new THREE.MeshBasicMaterial({ color: 0x0fb59b, transparent: true, opacity: 0.08, side: THREE.DoubleSide, depthWrite: false })
);
const clipGuideBorder = new THREE.LineSegments(
  new THREE.EdgesGeometry(new THREE.PlaneGeometry(7.2, 5.2)),
  new THREE.LineBasicMaterial({ color: 0x0fb59b, transparent: true, opacity: 0.85, depthWrite: false })
);
clipGuideGroup.add(clipGuidePlaneMesh, clipGuideBorder);

const CLIP_BOUNDS = {
  x: [-2.85, 2.85],
  y: [0.05, 3.65],
  z: [-3.40, 3.85],
};

function createPointSpriteTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(32, 32, 2, 32, 32, 30);
  g.addColorStop(0, 'rgba(255,255,255,1)');
  g.addColorStop(0.55, 'rgba(255,255,255,0.85)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(c);
}
const pointSpriteTex = createPointSpriteTexture();

// --- Sub-Controllers for Tabs 2, 3, 4 ---
let paramCtrl = null;
let simCtrl = null;
let mfgCtrl = null;

// --- 1. Internal Mainboard, Rear 4S LiPo Battery & CAN-FD/RS485 Bus ---
function buildInternalBusVisualization(bodyNode) {
  busGroup.name = 'CANTUS_INTERNAL_BUS';

  const pcbMat = new THREE.MeshStandardMaterial({ color: 0x0d382c, metalness: 0.35, roughness: 0.45 });
  const mcuMat = new THREE.MeshStandardMaterial({ color: 0x263242, metalness: 0.85, roughness: 0.25 });
  const ledCyanMat = new THREE.MeshStandardMaterial({ color: 0x38e8ff, emissive: 0x38e8ff, emissiveIntensity: 2.2 });
  const battMat = new THREE.MeshStandardMaterial({ color: 0x2a2419, metalness: 0.45, roughness: 0.4 });
  const copperMat = new THREE.MeshStandardMaterial({ color: 0xd88b3a, metalness: 0.88, roughness: 0.22 });

  const pcb = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.06, 0.88), pcbMat);
  pcb.position.set(0, 0.96, 0.14);
  busGroup.add(pcb);

  const mcu = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.09, 0.42), mcuMat);
  mcu.position.set(0, 1.03, 0.14);
  busGroup.add(mcu);

  for (let i = -2; i <= 2; i++) {
    const led = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.03, 0.05), ledCyanMat);
    led.position.set(i * 0.14, 1.01, 0.48);
    busGroup.add(led);
  }

  // Rear 4S LiPo 4500mAh Counterweight Battery Pack (named for Parametric CAD live Z-rail slide)
  const batt = new THREE.Mesh(new THREE.BoxGeometry(0.96, 0.34, 0.66), battMat);
  batt.name = 'CANTUS_BATTERY_PACK';
  batt.position.set(0, 0.84, -125 * MM_TO_MODEL);
  busGroup.add(batt);
  for (const s of [-1, 1]) {
    const bar = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.05, 0.56), copperMat);
    bar.name = 'CANTUS_BATTERY_BUSBAR';
    bar.position.set(s * 0.34, 1.03, -125 * MM_TO_MODEL);
    busGroup.add(bar);
  }

  const canMat = new THREE.MeshStandardMaterial({
    color: 0x38e8ff, emissive: 0x18b8e0, emissiveIntensity: 1.4, metalness: 0.2, roughness: 0.3,
  });
  const rsMat = new THREE.MeshStandardMaterial({
    color: 0xffb020, emissive: 0xd98000, emissiveIntensity: 1.25, metalness: 0.2, roughness: 0.35,
  });
  busGroup.userData.canMat = canMat;
  busGroup.userData.rsMat = rsMat;

  const addHarness = (pts, mat, radius = 0.022) => {
    const curve = new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p)));
    const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, 24, radius, 8, false), mat);
    busGroup.add(tube);
  };

  addHarness([[0, 0.99, -0.25], [0.22, 1.04, -0.78], [0.16, 1.08, -1.45], [0, 1.04, -1.96]], canMat, 0.025);
  addHarness([[0, 0.99, -0.25], [-0.22, 1.04, -0.78], [-0.16, 1.08, -1.45], [0, 1.04, -1.96]], canMat, 0.020);
  addHarness([[0.22, 0.99, 0.50], [0.42, 0.92, 1.02], [0.48, 0.82, 1.50]], canMat, 0.022);
  addHarness([[-0.22, 0.99, 0.50], [-0.42, 0.92, 1.02], [-0.48, 0.82, 1.50]], canMat, 0.022);
  addHarness([[0, 1.02, 0.52], [0, 1.24, 1.02], [0, 1.46, 1.44]], canMat, 0.018);

  for (const s of [-1, 1]) {
    addHarness([
      [s * 0.34, 0.96, 0.38], [s * 0.62, 0.94, 0.52], [s * 0.64, 0.94, -0.14],
      [s * 0.64, 0.94, -0.83], [s * 0.62, 0.94, -1.48], [s * 0.36, 0.94, -1.38],
    ], rsMat, 0.022);
    for (const z of [0.56, -0.135, -0.83, -1.525]) {
      addHarness([[s * 0.62, 0.93, z], [s * 0.82, 0.91, z]], rsMat, 0.016);
    }
  }

  bodyNode.add(busGroup);

  busLabels.push(
    { text: 'MCU 主控核心板', local: new THREE.Vector3(0, 1.18, 0.16) },
    { text: 'CAN-FD 5Mbps 尾/钳总线', local: new THREE.Vector3(0.32, 1.12, -0.82) },
    { text: 'RS-485 八足伺服总线', local: new THREE.Vector3(-0.68, 1.04, 0.18) },
    { text: '4S LiPo 后置配重电池', local: new THREE.Vector3(0, 1.10, -1.36) }
  );
}

// --- 2. Real-Time 3D Cross-Section Clipping Plane ---
function setClipPlane(axis = 'off', ratio = state.clip.ratio, flip = state.clip.flip) {
  const ax = ['off', 'x', 'y', 'z'].includes(String(axis).toLowerCase()) ? String(axis).toLowerCase() : 'off';
  state.clip.axis = ax;
  if (typeof ratio === 'number' && !Number.isNaN(ratio)) {
    state.clip.ratio = clamp(ratio > 1 ? ratio / 100 : ratio, 0, 1);
  }
  if (typeof flip === 'boolean') state.clip.flip = flip;

  const active = ax !== 'off';
  if (active) state.section_bar_open = true;
  for (const btn of $$('[data-clip-axis]')) {
    btn.classList.toggle('active', btn.dataset.clipAxis === ax);
  }
  $('#dock-clip-bar')?.classList.toggle('hidden', !(active || state.section_bar_open));
  const slider = $('#slider-clip-pos');
  const flipBtn = $('#btn-clip-flip');
  if (slider) {
    slider.disabled = !active;
    slider.value = String(Math.round(state.clip.ratio * 100));
  }
  if (flipBtn) flipBtn.disabled = !active;

  if (!active) {
    clipGuideGroup.visible = false;
    for (const entry of rig.hullMaterials) {
      entry.mat.clippingPlanes = [];
      entry.mat.clipShadows = false;
      entry.mat.side = entry.origSide;
      entry.mat.needsUpdate = true;
    }
    if ($('#val-clip-pos')) $('#val-clip-pos').textContent = '关闭';
    syncDockButtons();
    state.revision += 1;
    return { ...state.clip };
  }

  const [lo, hi] = CLIP_BOUNDS[ax];
  const coord = lo + (hi - lo) * state.clip.ratio;
  const sign = state.clip.flip ? 1 : -1;

  if (ax === 'x') {
    clipPlane.normal.set(sign, 0, 0);
    clipPlane.constant = -sign * coord;
    clipGuideGroup.position.set(coord, 1.8, 0.1);
    clipGuideGroup.rotation.set(0, Math.PI / 2, 0);
  } else if (ax === 'y') {
    clipPlane.normal.set(0, sign, 0);
    clipPlane.constant = -sign * coord;
    clipGuideGroup.position.set(0, coord, 0.1);
    clipGuideGroup.rotation.set(Math.PI / 2, 0, 0);
  } else {
    clipPlane.normal.set(0, 0, sign);
    clipPlane.constant = -sign * coord;
    clipGuideGroup.position.set(0, 1.8, coord);
    clipGuideGroup.rotation.set(0, 0, 0);
  }

  clipGuideGroup.visible = state.scene_mode === 'robot' && !state.clean_capture;
  for (const entry of rig.hullMaterials) {
    entry.mat.clippingPlanes = [clipPlane];
    entry.mat.clipShadows = true;
    entry.mat.side = THREE.DoubleSide;
    entry.mat.needsUpdate = true;
  }

  const mm = Math.round(coord * MODEL_TO_MM);
  if ($('#val-clip-pos')) $('#val-clip-pos').textContent = `${mm} mm`;
  state.bus_highlight = true;
  syncDockButtons();
  state.revision += 1;
  return { ...state.clip, coord_mm: mm };
}

// --- 3. Telemetry 3D Overlay ---
function initTelemetryVisuals() {
  const polyMat = new THREE.MeshBasicMaterial({
    color: 0x22e58b, transparent: true, opacity: 0.14, side: THREE.DoubleSide, depthWrite: false,
  });
  telVis.polyMesh = new THREE.Mesh(new THREE.BufferGeometry(), polyMat);
  telVis.polyMesh.position.y = 0.012;
  telemetryGroup.add(telVis.polyMesh);

  const lineMat = new THREE.LineBasicMaterial({ color: 0x22e58b, transparent: true, opacity: 0.88, depthWrite: false });
  telVis.polyLine = new THREE.LineLoop(new THREE.BufferGeometry(), lineMat);
  telVis.polyLine.position.y = 0.016;
  telemetryGroup.add(telVis.polyLine);

  const comGrp = new THREE.Group();
  const ring1 = new THREE.Mesh(
    new THREE.RingGeometry(0.11, 0.16, 24),
    new THREE.MeshBasicMaterial({ color: 0x0fb59b, side: THREE.DoubleSide, transparent: true, opacity: 0.92, depthWrite: false })
  );
  ring1.rotation.x = -Math.PI / 2;
  const dot = new THREE.Mesh(
    new THREE.CircleGeometry(0.055, 16),
    new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide, depthWrite: false })
  );
  dot.rotation.x = -Math.PI / 2;
  const crossPts = [
    new THREE.Vector3(-0.24, 0, 0), new THREE.Vector3(0.24, 0, 0),
    new THREE.Vector3(0, 0, -0.24), new THREE.Vector3(0, 0, 0.24),
  ];
  const cross = new THREE.LineSegments(
    new THREE.BufferGeometry().setFromPoints(crossPts),
    new THREE.LineBasicMaterial({ color: 0x0fb59b, depthWrite: false })
  );
  comGrp.add(ring1, dot, cross);
  comGrp.position.y = 0.022;
  telVis.comMarker = comGrp;
  telemetryGroup.add(comGrp);

  telVis.comPlumb = new THREE.Line(
    new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3(0, 1, 0)]),
    new THREE.LineBasicMaterial({ color: 0x0fb59b, transparent: true, opacity: 0.55, depthWrite: false })
  );
  telemetryGroup.add(telVis.comPlumb);

  telVis.comTrailLine = new THREE.Line(
    new THREE.BufferGeometry(),
    new THREE.LineBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.78, depthWrite: false })
  );
  telVis.comTrailLine.frustumCulled = false;
  telemetryGroup.add(telVis.comTrailLine);

  telVis.marginLine = new THREE.Line(
    new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3()]),
    new THREE.LineBasicMaterial({ color: 0xf59e0b, transparent: true, opacity: 0.85, depthWrite: false })
  );
  telemetryGroup.add(telVis.marginLine);

  const lockGrp = new THREE.Group();
  const lRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.22, 0.018, 10, 32),
    new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.92 })
  );
  const lRing2 = new THREE.Mesh(
    new THREE.TorusGeometry(0.22, 0.014, 10, 32),
    new THREE.MeshBasicMaterial({ color: 0x0fb59b, transparent: true, opacity: 0.85 })
  );
  lRing2.rotation.y = Math.PI / 2;
  const lDot = new THREE.Mesh(new THREE.SphereGeometry(0.045, 12, 12), new THREE.MeshBasicMaterial({ color: 0xffffff }));
  lockGrp.add(lRing, lRing2, lDot);
  lockGrp.visible = false;
  telVis.lockReticle = lockGrp;
  telemetryGroup.add(lockGrp);

  telVis.dragGuideLine = new THREE.Line(
    new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3()]),
    new THREE.LineBasicMaterial({ color: 0x38e8ff, transparent: true, opacity: 0.9 })
  );
  telVis.dragGuideLine.visible = false;
  scene.add(telVis.dragGuideLine);
}

function updateTelemetryVisuals(tel) {
  const show = state.show_telemetry_overlay && state.scene_mode === 'robot' && !state.clean_capture;
  telemetryGroup.visible = show;
  if (!show || !tel) return;

  const hull = tel.support_hull_xz;
  const margin = tel.support_margin_mm;
  const colorHex = margin >= 35 ? 0x22e58b : margin >= 10 ? 0xffb020 : 0xff4d5e;

  telVis.polyMesh.material.color.setHex(colorHex);
  telVis.polyLine.material.color.setHex(colorHex);

  if (hull.length >= 3) {
    const verts = [];
    const linePts = [];
    for (let i = 0; i < hull.length; i++) {
      linePts.push(new THREE.Vector3(hull[i][0], 0, hull[i][1]));
      if (i >= 1 && i < hull.length - 1) {
        verts.push(hull[0][0], 0, hull[0][1], hull[i][0], 0, hull[i][1], hull[i + 1][0], 0, hull[i + 1][1]);
      }
    }
    telVis.polyMesh.geometry.dispose();
    const pg = new THREE.BufferGeometry();
    pg.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
    telVis.polyMesh.geometry = pg;

    telVis.polyLine.geometry.dispose();
    telVis.polyLine.geometry = new THREE.BufferGeometry().setFromPoints(linePts);
  }

  const [cx, cy, cz] = tel.com_world_three;
  telVis.comMarker.position.set(cx, 0.022, cz);

  const plumbArr = telVis.comPlumb.geometry.attributes.position.array;
  plumbArr[0] = cx; plumbArr[1] = 0.022; plumbArr[2] = cz;
  plumbArr[3] = cx; plumbArr[4] = cy; plumbArr[5] = cz;
  telVis.comPlumb.geometry.attributes.position.needsUpdate = true;

  const [nx, nz] = tel.nearest_hull_xz;
  const mArr = telVis.marginLine.geometry.attributes.position.array;
  mArr[0] = cx; mArr[1] = 0.025; mArr[2] = cz;
  mArr[3] = nx; mArr[4] = 0.025; mArr[5] = nz;
  telVis.marginLine.geometry.attributes.position.needsUpdate = true;

  const lastPt = telVis.comTrailPts[telVis.comTrailPts.length - 1];
  if (!lastPt || Math.hypot(cx - lastPt.x, cz - lastPt.z) > 0.012) {
    telVis.comTrailPts.push(new THREE.Vector3(cx, 0.024, cz));
    if (telVis.comTrailPts.length > 120) telVis.comTrailPts.shift();
    telVis.comTrailLine.geometry.dispose();
    telVis.comTrailLine.geometry = new THREE.BufferGeometry().setFromPoints(telVis.comTrailPts);
  }

  if (state.stinger_world_lock && state.stinger_lock_world_three) {
    telVis.lockReticle.visible = true;
    telVis.lockReticle.position.set(...state.stinger_lock_world_three);
    telVis.lockReticle.rotation.y += 0.02;
  } else {
    telVis.lockReticle.visible = false;
  }
}

// --- 4. Multi-Limb IK Drag Handles ---
function initDragHandles() {
  const specs = [
    { name: 'stinger_tip', color: 0x0fb59b, radius: 0.19, hitRadius: 0.42 },
    { name: 'left_pincer_tip', color: 0x38bdf8, radius: 0.17, hitRadius: 0.38 },
    { name: 'right_pincer_tip', color: 0x38bdf8, radius: 0.17, hitRadius: 0.38 },
    { name: 'left_jaw_handle', color: 0xf59e0b, radius: 0.11, hitRadius: 0.28 },
    { name: 'right_jaw_handle', color: 0xf59e0b, radius: 0.11, hitRadius: 0.28 },
    ...LEG_NAMES.map((id) => ({ name: `${id}_foot`, color: 0x22c55e, radius: 0.13, hitRadius: 0.30 })),
  ];

  for (const sp of specs) {
    const grp = new THREE.Group();
    grp.name = `HANDLE_${sp.name}`;
    const ringMat = new THREE.MeshBasicMaterial({
      color: sp.color, transparent: true, opacity: 0.88, side: THREE.DoubleSide, depthTest: false,
    });
    const ring = new THREE.Mesh(new THREE.RingGeometry(sp.radius * 0.68, sp.radius, 24), ringMat);
    ring.renderOrder = 20;

    const core = new THREE.Mesh(
      new THREE.OctahedronGeometry(sp.radius * 0.38, 0),
      new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.92, depthTest: false })
    );
    core.renderOrder = 21;

    const hitMesh = new THREE.Mesh(
      new THREE.SphereGeometry(sp.hitRadius, 10, 10),
      new THREE.MeshBasicMaterial({ visible: false })
    );
    hitMesh.userData.eeName = sp.name;

    grp.add(ring, core, hitMesh);
    handlesGroup.add(grp);
    dragHandles.set(sp.name, { group: grp, hitMesh, ringMesh: ring, coreMesh: core, eeName: sp.name, color: sp.color });
  }
}

function updateDragHandles(tel) {
  const show = state.interaction_mode === 'drag_part_ik' &&
    state.exploded_ratio < 0.05 &&
    state.scene_mode === 'robot' &&
    !state.clean_capture &&
    state.active_module !== 'D' &&
    rig.loaded;
  handlesGroup.visible = show;
  if (!show || !tel) return;

  const setPos = (name, p3) => {
    const h = dragHandles.get(name);
    if (!h) return;
    h.group.position.set(p3[0], p3[1], p3[2]);
    h.ringMesh.lookAt(camera.position);
  };

  setPos('stinger_tip', tel.stinger_world_three);
  setPos('left_pincer_tip', tel.left_pincer_world);
  setPos('right_pincer_tip', tel.right_pincer_world);

  for (const side of ['left', 'right']) {
    const pRig = rig.pincers[side];
    if (pRig.a_hinge && pRig.b_hinge) {
      const pa = new THREE.Vector3(0.85, 0.02, -0.05).applyMatrix4(pRig.a_hinge.matrixWorld);
      const pb = new THREE.Vector3(0.85, 0.02, 0.05).applyMatrix4(pRig.b_hinge.matrixWorld);
      const chosen = side === 'left' ? pb : pa;
      setPos(`${side}_jaw_handle`, [chosen.x, chosen.y, chosen.z]);
    }
  }

  for (const id of LEG_NAMES) {
    const fw = tel.feet_world[id];
    setPos(`${id}_foot`, [fw[0], Math.max(0.04, fw[1]), fw[2]]);
  }
}

// --- 5. Avatar Skeleton & Capsule Collision Proxies ---
function initAvatarSkeleton() {
  const boneMat = new THREE.MeshBasicMaterial({ color: 0x0fb59b, depthTest: false, transparent: true, opacity: 0.94 });
  const jointMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8, depthTest: false, transparent: true, opacity: 0.96 });
  const capMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8, wireframe: true, transparent: true, opacity: 0.30 });

  const addBone = (r = 0.032) => {
    const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 1, 8), boneMat);
    m.renderOrder = 15;
    avatarGroup.add(m);
    avatarRefs.bones.push(m);
    return m;
  };
  const addJoint = (r = 0.075) => {
    const m = new THREE.Mesh(new THREE.SphereGeometry(r, 10, 10), jointMat);
    m.renderOrder = 16;
    avatarGroup.add(m);
    avatarRefs.joints.push(m);
    return m;
  };
  const addCapsule = (r, len) => {
    const m = new THREE.Mesh(new THREE.CapsuleGeometry(r, Math.max(0.05, len), 4, 10), capMat);
    avatarGroup.add(m);
    avatarRefs.capsules.push(m);
    return m;
  };

  addBone(0.055);
  addCapsule(0.82, 2.25);

  for (let i = 0; i < 8; i++) {
    for (let k = 0; k < 4; k++) addBone(0.026);
    for (let k = 0; k < 4; k++) addJoint(0.062);
    addCapsule(0.16, 1.05);
    addCapsule(0.13, 1.35);
  }
  for (let i = 0; i < 2; i++) {
    addBone(0.036); addBone(0.036);
    addJoint(0.085); addJoint(0.085); addJoint(0.07);
    addCapsule(0.22, 0.95);
    addCapsule(0.32, 1.30);
  }
  for (let i = 0; i < 11; i++) addBone(0.038 - i * 0.002);
  for (let i = 0; i < 12; i++) addJoint(0.08 - i * 0.003);
  for (let i = 0; i < 5; i++) addCapsule(0.31 - i * 0.03, 0.55);
}

const _upAxis = new THREE.Vector3(0, 1, 0);
const _va = new THREE.Vector3();
const _vb = new THREE.Vector3();
const _vd = new THREE.Vector3();

function placeSegmentMesh(mesh, aArr, bArr, scaleLen = true) {
  _va.set(aArr[0], aArr[1], aArr[2]);
  _vb.set(bArr[0], bArr[1], bArr[2]);
  _vd.subVectors(_vb, _va);
  const len = _vd.length();
  mesh.position.addVectors(_va, _vb).multiplyScalar(0.5);
  if (len > 1e-5) mesh.quaternion.setFromUnitVectors(_upAxis, _vd.normalize());
  if (scaleLen) mesh.scale.set(1, Math.max(0.001, len), 1);
}

function updateAvatarSkeleton() {
  const show = state.show_avatar_skeleton && state.scene_mode === 'robot';
  avatarGroup.visible = show;
  if (!show) return;

  let bi = 0, ji = 0, ci = 0;
  const sternW = bodyLocalToWorld([0, 0.92, -1.85], state.wb);
  const noseW = bodyLocalToWorld([0, 0.96, 1.85], state.wb);
  placeSegmentMesh(avatarRefs.bones[bi++], sternW, noseW, true);
  placeSegmentMesh(avatarRefs.capsules[ci++], bodyLocalToWorld([0, 0.94, -1.6], state.wb), bodyLocalToWorld([0, 0.94, 1.6], state.wb), false);

  for (const lm of LEG_META) {
    const fk = computeLegFK(lm, state.joints[`${lm.id}_coxa_yaw`], state.joints[`${lm.id}_femur_pitch`], state.joints[`${lm.id}_tibia_pitch`]);
    const pts = [fk.hip, fk.femur, fk.tibia, fk.tarsus, fk.tip].map((p) => bodyLocalToWorld(p, state.wb));
    for (let k = 0; k < 4; k++) {
      placeSegmentMesh(avatarRefs.bones[bi++], pts[k], pts[k + 1], true);
      avatarRefs.joints[ji++].position.set(...pts[k]);
    }
    placeSegmentMesh(avatarRefs.capsules[ci++], pts[1], pts[2], false);
    placeSegmentMesh(avatarRefs.capsules[ci++], pts[2], pts[3], false);
  }

  for (const side of ['left', 'right']) {
    const fk = computePincerFK(side, state.joints[`${side}_pedipalp_yaw`], state.joints[`${side}_brachium_pitch`], state.joints[`${side}_wrist_yaw`]);
    const sW = bodyLocalToWorld(fk.shoulder, state.wb);
    const wW = bodyLocalToWorld(fk.wrist, state.wb);
    const tW = bodyLocalToWorld(fk.tip, state.wb);
    placeSegmentMesh(avatarRefs.bones[bi++], sW, wW, true);
    placeSegmentMesh(avatarRefs.bones[bi++], wW, tW, true);
    avatarRefs.joints[ji++].position.set(...sW);
    avatarRefs.joints[ji++].position.set(...wW);
    avatarRefs.joints[ji++].position.set(...tW);
    placeSegmentMesh(avatarRefs.capsules[ci++], sW, wW, false);
    placeSegmentMesh(avatarRefs.capsules[ci++], wW, tW, false);
  }

  const tail6 = [1, 2, 3, 4, 5, 6].map((i) => state.joints[`tail_j${i}_pitch`]);
  const tfk = computeTailFK(tail6, state.aux.tail_base_yaw);
  const tPts = tfk.joints.map((p) => bodyLocalToWorld(p, state.wb));
  for (let k = 0; k < 11; k++) placeSegmentMesh(avatarRefs.bones[bi++], tPts[k], tPts[k + 1], true);
  for (let k = 0; k < 12; k++) avatarRefs.joints[ji++].position.set(...tPts[k]);
  for (let k = 0; k < 5; k++) placeSegmentMesh(avatarRefs.capsules[ci++], tPts[k * 2], tPts[Math.min(11, k * 2 + 2)], false);
}

function applyHullTransparency(transparentOn) {
  for (const entry of rig.hullMaterials) {
    if (transparentOn) {
      entry.mat.transparent = true;
      entry.mat.opacity = 0.34;
      entry.mat.depthWrite = false;
    } else {
      entry.mat.transparent = entry.origTransparent;
      entry.mat.opacity = entry.origOpacity;
      entry.mat.depthWrite = entry.origDepthWrite;
    }
    entry.mat.needsUpdate = true;
  }
}

// --- 6. VQA-02 Edge-Only Part Selection ---
const PART_MASS_MAP = {
  '01': ['碳纤增强尼龙 PA12-CF15', 18.5],
  '02': ['蓝黑钛合金 Ti-6Al-4V', 28.0],
  '03': ['锻造合金钢 42CrMo', 36.0],
  '04': ['PA12-CF15 装甲板', 24.0],
  '05': ['CNC 航空铝 6061-T6', 26.0],
  '06': ['淬硬合金切削刃钢', 14.0],
  '07': ['TPU-95A 防滑弹性体', 9.5],
  '08': ['磷光导光条', 3.2],
  '09': ['阳极氧化饰件', 6.5],
  '10': ['镀膜光学镜片', 8.0],
  '11': ['电磁铜绕组', 24.0],
  '12': ['核心发光环', 4.5],
};

function classifySubsystem(name) {
  if (/Shutter|Monocoque|Keel|Stern|Prosoma|Brow|Faceplate|Chin|Sill|Running|Antenna|Mandible|Baffle/i.test(name)) return '主体背甲与底盘';
  if (/Reactor|Rotor|Inductor|Armature|Ceramic|Guide|Piston|Elevator|Spindle|Sled/i.test(name)) return '核心主控/驱动舱';
  if (/Ocular|Ventral|Objective|Ocelle|Rangefinder|Lens|Bezel/i.test(name)) return '双目与测距光学云台';
  if (/(L|R)[1-4]_/i.test(name)) return '八足步态机构';
  if (/Left_|Right_|Pedipalp|Brachium|Wrist|Chela|Blade|Tooth|Carbide|Propodus|Scute/i.test(name)) return '前双机械螯钳';
  if (/T0[1-9]_|Telson|Aculeus|Venom|Fang|Charge/i.test(name)) return '六节反弯悬臂尾刺';
  return '机械总成';
}

function selectPartNode(partNode) {
  selectedPartNode = partNode || null;
  state.selected_part_id = partNode ? partNode.name : null;

  while (selectionOutlineGroup.children.length) {
    const ch = selectionOutlineGroup.children.pop();
    ch.geometry?.dispose();
    ch.material?.dispose();
  }

  if (!partNode) {
    $('#part-name').textContent = '单击模型选件 (边缘线框)';
    $('#part-sub').textContent = '--';
    $('#part-mat').textContent = '--';
    return;
  }

  // VQA-02: EdgesGeometry wireframe outline ONLY (never tint solid mesh faces!)
  const edgeMat = new THREE.LineBasicMaterial({ color: 0x0fb59b, transparent: true, opacity: 0.98, depthTest: true });
  partNode.traverse((obj) => {
    if (!obj.isMesh || !obj.geometry) return;
    const edgesGeo = new THREE.EdgesGeometry(obj.geometry, 24);
    const segs = new THREE.LineSegments(edgesGeo, edgeMat.clone());
    segs.userData.sourceMesh = obj;
    segs.matrixAutoUpdate = false;
    selectionOutlineGroup.add(segs);
  });

  let matCode = '02';
  partNode.traverse((obj) => {
    if (obj.isMesh && obj.material?.name) {
      const m = obj.material.name.match(/^(\d\d)/);
      if (m) matCode = m[1];
    }
  });
  const [matZh, massG] = PART_MASS_MAP[matCode] || ['PA12-CF15 / Al6061-T6', 22.0];
  if ($('#part-name')) $('#part-name').textContent = partNode.name;
  if ($('#part-sub')) $('#part-sub').textContent = `${classifySubsystem(partNode.name)} (${partNode.parent?.name || 'ROOT'})`;
  if ($('#part-mat')) $('#part-mat').textContent = `${matZh} · ~${massG.toFixed(1)} g`;
  for (const row of $$('.part-row-btn')) {
    row.classList.toggle('selected', row.dataset.partName === partNode.name);
  }
}

function populatePartCatalog(filterText = '') {
  const listEl = $('#part-list');
  if (!listEl) return;
  const q = String(filterText || '').trim().toLowerCase();
  const matches = rig.parts.filter((p) => {
    if (!q) return true;
    const hay = `${p.node.name} ${classifySubsystem(p.node.name)}`.toLowerCase();
    return hay.includes(q);
  });
  const shown = matches.slice(0, 48);
  listEl.innerHTML = shown.map((p) => `
    <button class="part-row-btn${selectedPartNode === p.node ? ' selected' : ''}" type="button" data-part-name="${p.node.name}">
      <span>${p.node.name}</span>
      <span class="part-row-sub">${classifySubsystem(p.node.name)}</span>
    </button>
  `).join('') || '<div style="padding:6px;font-size:11px;color:var(--ce-muted);">无匹配零件</div>';
  for (const btn of listEl.querySelectorAll('.part-row-btn')) {
    btn.addEventListener('click', () => {
      const node = rig.partByName.get(btn.dataset.partName);
      if (node) {
        selectPartNode(node);
        state.revision += 1;
        updateFloatingCallouts();
      }
    });
  }
}

function updateSelectionOutlines() {
  selectionOutlineGroup.visible = state.scene_mode === 'robot' && !state.clean_capture;
  if (!selectedPartNode || !selectionOutlineGroup.visible) return;
  for (const segs of selectionOutlineGroup.children) {
    const src = segs.userData.sourceMesh;
    if (src) {
      segs.matrix.copy(src.matrixWorld);
      segs.matrixWorldNeedsUpdate = true;
    }
  }
}

// --- 7. Apply 38-DoF State to SK9_opt.glb Scene Graph (Preserving Fixed .rotation.set Euler Logic!) ---
function applyStateToRig() {
  if (!rig.loaded) return;

  rig.root.position.set(state.wb.root_x, state.wb.root_y, state.wb.root_z);
  rig.root.rotation.set(0, state.wb.root_yaw, 0);

  rig.body.position.set(state.wb.body_x, state.wb.body_y, state.wb.body_z);
  rig.body.rotation.order = 'YZX';
  rig.body.rotation.set(state.wb.pitch, state.wb.yaw_local, state.wb.roll);

  // 8 Legs (verified .rotation.set(0, ..., 0) Euler fix for both Left & Right legs)
  for (const lm of LEG_META) {
    const L = rig.legs[lm.id];
    if (!L) continue;
    const coxaRel = state.joints[`${lm.id}_coxa_yaw`];
    const femur = state.joints[`${lm.id}_femur_pitch`];
    const tibia = state.joints[`${lm.id}_tibia_pitch`];
    const tarsus = LEG_FOOT_PITCH - femur - tibia;

    if (L.coxa) { L.coxa.rotation.order = 'XYZ'; L.coxa.rotation.set(0, legCoxaToGlbRotY(lm.side, coxaRel), 0); }
    if (L.femur) { L.femur.rotation.order = 'XYZ'; L.femur.rotation.set(0, 0, femur); }
    if (L.tibia) { L.tibia.rotation.order = 'XYZ'; L.tibia.rotation.set(0, 0, tibia); }
    if (L.tarsus) { L.tarsus.rotation.order = 'XYZ'; L.tarsus.rotation.set(0, 0, tarsus); }
  }

  // Left & Right Pincers (verified .rotation.set Euler fix for right pincer)
  for (const side of ['left', 'right']) {
    const P = rig.pincers[side];
    const pedYaw = state.joints[`${side}_pedipalp_yaw`];
    const braPitch = state.joints[`${side}_brachium_pitch`];
    const wristYaw = state.joints[`${side}_wrist_yaw`];
    const grip = state.joints[`${side}_chela_grip`];

    if (P.pedipalp) { P.pedipalp.rotation.order = 'XYZ'; P.pedipalp.rotation.set(0, pedYaw, 0); }
    if (P.brachium) { P.brachium.rotation.order = 'XYZ'; P.brachium.rotation.set(0, 0, braPitch); }
    if (P.wrist) { P.wrist.rotation.order = 'XYZ'; P.wrist.rotation.set(0, wristYaw, 0); }
    if (P.chela) { P.chela.rotation.order = 'XYZ'; P.chela.rotation.set(0, 0, 0); }
    if (P.a_hinge) { P.a_hinge.rotation.order = 'XYZ'; P.a_hinge.rotation.set(0, +grip, 0); }
    if (P.b_hinge) { P.b_hinge.rotation.order = 'XYZ'; P.b_hinge.rotation.set(0, -grip, 0); }
  }

  // 6-DoF Tail -> 9 Visual Rings + Telson + Aculeus
  const tail6 = [1, 2, 3, 4, 5, 6].map((i) => state.joints[`tail_j${i}_pitch`]);
  const vis = tail6ToVisualAngles(tail6);
  for (let i = 0; i < 9; i++) {
    const node = rig.tail.rings[i];
    if (!node) continue;
    if (i === 0) {
      node.rotation.order = 'YXZ';
      node.rotation.set(vis.rings[0], state.aux.tail_base_yaw || 0, 0);
    } else {
      node.rotation.set(vis.rings[i], 0, 0);
    }
  }
  if (rig.tail.telson) rig.tail.telson.rotation.set(vis.telson, 0, 0);
  if (rig.tail.aculeus) rig.tail.aculeus.rotation.set(vis.aculeus, 0, 0);

  // 14 Dorsal Shutters & Core Carriage (2-stage mechanical interlock)
  const open = clamp(state.aux.carapace_open || 0, 0, 1);
  const { shutterOpen, coreLift } = carapaceTwoStageInterlock(open);
  for (const sh of rig.shutters) {
    sh.node.rotation.order = 'XYZ';
    sh.node.rotation.set(0, 0, -sh.side * 69 * DEG * shutterOpen);
  }
  if (rig.reactor.carriage) rig.reactor.carriage.position.y = 0.657 + 1.281 * coreLift;
  if (rig.reactor.rotor) {
    rig.reactor.rotor.scale.y = 0.858;
    if (coreLift > 0.15) rig.reactor.rotor.rotation.y += 0.03 * coreLift;
  }
  if (rig.reactor.spindle) rig.reactor.spindle.position.y = rig.reactor.spindleHomeY - 0.396 * (1 - coreLift);
  for (const g of rig.reactor.guides) g.scale.y = 0.758 + 0.242 * coreLift;
  for (const el of rig.reactor.elevators) {
    el.position.y = 0.545 + (0.06 + 0.6405 * coreLift);
    el.scale.y = 1 + 12.81 * coreLift;
  }

  if (rig.optics.ocular) { rig.optics.ocular.rotation.order = 'XYZ'; rig.optics.ocular.rotation.set(0, state.aux.ocular_yaw || 0, 0); }
  if (rig.optics.ventral) { rig.optics.ventral.rotation.order = 'XYZ'; rig.optics.ventral.rotation.set(0, -(state.aux.ocular_yaw || 0) * 0.45, 0); }

  if (busGroup.userData.canMat) {
    const boost = open > 0.15 || state.bus_highlight || state.clip.axis !== 'off' ? 2.5 : 0.75;
    busGroup.userData.canMat.emissiveIntensity = boost;
    busGroup.userData.rsMat.emissiveIntensity = boost * 0.88;
  }

  // Apply live Parametric CAD 3D geometry transforms (tail root wall, 6061-T6 cheeks, tail arc length, battery Z-rail)
  if (paramCtrl) paramCtrl.applyToRig(rig, { reSolveLegs: false });

  // Restore home transforms before applying either Assembly Animation or Explode
  for (const p of rig.parts) {
    p.node.position.copy(p.homePos);
    p.node.quaternion.copy(p.homeQuat);
    p.node.visible = true;
  }
  rig.root.updateMatrixWorld(true);

  const inAssembly = mfgCtrl && mfgCtrl.applyAssemblyOffsetsToRig();

  const exp = inAssembly ? 0 : clamp(state.exploded_ratio, 0, 1);
  if (exp > 0.001) {
    const tmp = new THREE.Vector3();
    const pos = new THREE.Vector3();
    const q = new THREE.Quaternion();
    const scl = new THREE.Vector3();
    for (const p of rig.parts) {
      tmp.copy(p.explodeVec).multiplyScalar(exp);
      p.node.parent.matrixWorld.decompose(pos, q, scl);
      tmp.applyQuaternion(q.invert());
      p.node.position.add(tmp);
    }
    rig.root.updateMatrixWorld(true);
    for (const p of rig.parts) {
      const worldY = p.node.matrixWorld.elements[13];
      if (worldY < 0.08) {
        p.node.parent.matrixWorld.decompose(pos, q, scl);
        tmp.set(0, 0.08 - worldY, 0).applyQuaternion(q.invert());
        p.node.position.add(tmp);
      }
    }
    rig.root.updateMatrixWorld(true);
  }

  contactShadow.visible = state.scene_mode === 'robot';
  contactShadow.position.set(state.wb.root_x + state.wb.body_x, 0.003, state.wb.root_z + state.wb.body_z);
  contactShadow.rotation.z = -state.wb.root_yaw;

  // Align FEA stress cloud with body world transform
  feaGroup.visible = state.show_fea_overlay && state.scene_mode === 'robot';
  feaGroup.matrixAutoUpdate = false;
  feaGroup.matrix.copy(rig.body.matrixWorld);
  feaGroup.matrixWorldNeedsUpdate = true;

  state.telemetry = computeWholeBodyTelemetry(state.joints, state.wb, state.aux);
  if (state.stinger_world_lock && state.stinger_lock_world_three) {
    state.stinger_lock_err_mm = Number(
      (v3Dist(state.telemetry.stinger_world_three, state.stinger_lock_world_three) * MODEL_TO_MM).toFixed(2)
    );
  } else {
    state.stinger_lock_err_mm = 0;
  }

  updateTelemetryVisuals(state.telemetry);
  updateAvatarSkeleton();
  updateDragHandles(state.telemetry);
  updateSelectionOutlines();
  updateFloatingCallouts();
}

// --- 8. Floating Non-Occluding 2D Callouts ---
function updateFloatingCallouts() {
  calloutLayer.innerHTML = '';
  if (state.clean_capture || state.scene_mode !== 'robot') return;
  const w = window.innerWidth, h = window.innerHeight;
  const project = (worldVec) => {
    const p = worldVec.clone().project(camera);
    if (p.z > 1 || p.z < -1) return null;
    const x = (p.x * 0.5 + 0.5) * w;
    const y = (-p.y * 0.5 + 0.5) * h;
    if (x < 24 || x > w - 24 || y < 56 || y > h - 56) return null;
    return [x, y];
  };

  if (selectedPartNode) {
    const wp = new THREE.Vector3().setFromMatrixPosition(selectedPartNode.matrixWorld);
    const sc = project(wp);
    if (sc) {
      const el = document.createElement('div');
      el.className = 'callout-tag';
      el.style.left = `${sc[0]}px`;
      el.style.top = `${sc[1]}px`;
      el.textContent = selectedPartNode.name;
      calloutLayer.appendChild(el);
    }
  }

  if ((state.aux.carapace_open > 0.45 || state.clip.axis !== 'off') && rig.body) {
    for (const bl of busLabels) {
      const wp = bl.local.clone().applyMatrix4(rig.body.matrixWorld);
      const sc = project(wp);
      if (!sc) continue;
      const el = document.createElement('div');
      el.className = 'callout-tag bus';
      el.style.left = `${sc[0]}px`;
      el.style.top = `${sc[1]}px`;
      el.textContent = bl.text;
      calloutLayer.appendChild(el);
    }
  }
}

// --- 9. Load Optimized SK9_opt.glb ---
function computeSubsystemExplodeVec(partNode) {
  const n = partNode.name;
  const pWorld = new THREE.Vector3().setFromMatrixPosition(partNode.matrixWorld);
  if (/Shutter/.test(n)) {
    const s = /_L_/.test(n) ? 1 : -1;
    return new THREE.Vector3(s * 1.15, 1.45, (pWorld.z + 0.6) * 0.22);
  }
  if (/Reactor|Rotor|Inductor|Armature|Ceramic|Spindle|Guide|Piston|Sled/.test(n)) return new THREE.Vector3(0, 1.95, 0);
  if (/Ocular|Objective|Ocelle|Faceplate|Brow|Prosoma/.test(n)) return new THREE.Vector3(0, 0.75, 1.05);
  if (/Sill|Running_board|Antenna/.test(n)) return new THREE.Vector3((/_L_/.test(n) ? 1 : -1) * 1.25, 0.22, 0);
  if (/Monocoque|Keel|Chin|Stern|Baffle/.test(n)) return new THREE.Vector3(0, -0.25, pWorld.z * 0.28);
  if (/(L|R)([1-4])_/.test(n)) {
    const s = /_L[1-4]_/.test(n) ? 1 : -1;
    const isTibia = /Tibia|Distal|Tendon|Marker|Spike/.test(n);
    return new THREE.Vector3(s * (isTibia ? 1.45 : 0.85), isTibia ? 0.15 : 0.35, (pWorld.z + 0.5) * 0.25);
  }
  if (/Left_|Right_/.test(n)) {
    const s = /Left_/.test(n) ? 1 : -1;
    const isBlade = /Blade|Carbide|Tooth/.test(n);
    return new THREE.Vector3(s * (isBlade ? 0.95 : 0.55), 0.35, isBlade ? 1.45 : 0.85);
  }
  if (/T0([1-9])_|Telson|Venom|Fang|Charge|Shield|Overband/.test(n)) {
    const m = n.match(/T0([1-9])_/);
    const idx = m ? Number(m[1]) : 10;
    return new THREE.Vector3(0, 0.35 + idx * 0.12, -0.35 - (10 - idx) * 0.08);
  }
  return new THREE.Vector3(pWorld.x * 0.35, Math.max(0.2, (pWorld.y - 0.8) * 0.4), pWorld.z * 0.3);
}

function classifyLimbForMesh(node) {
  let cur = node;
  while (cur) {
    const nm = cur.name || '';
    if (/_T0[1-9]_Pitch$|_Telson$|_Aculeus$/.test(nm)) return 'stinger_tip';
    if (/_Left_(A|B)_Hinge$/.test(nm)) return 'left_jaw_handle';
    if (/_Right_(A|B)_Hinge$/.test(nm)) return 'right_jaw_handle';
    if (/_Left_(Pedipalp|Brachium|Wrist|Chela)$/.test(nm)) return 'left_pincer_tip';
    if (/_Right_(Pedipalp|Brachium|Wrist|Chela)$/.test(nm)) return 'right_pincer_tip';
    const lm = nm.match(/_(L|R)([1-4])_(Coxa|Femur|Tibia|Tarsus|Cleat)$/);
    if (lm) return `${lm[1].toLowerCase()}${lm[2]}_foot`;
    if (nm === 'MOTION_Stabilizer') return 'body';
    cur = cur.parent;
  }
  return 'body';
}

async function loadSK9Model() {
  const loader = new GLTFLoader();
  const gltf = await loader.loadAsync('./assets/SK9_opt.glb?v=2.0.0');
  const rootObj = gltf.scene.getObjectByName('SK9_Deathstalker') || gltf.scene;
  const bodyObj = rootObj.getObjectByName('MOTION_Stabilizer') || rootObj;

  rig.sceneRoot = gltf.scene;
  rig.root = rootObj;
  rig.body = bodyObj;
  scene.add(gltf.scene);

  for (const id of LEG_NAMES) rig.legs[id] = {};
  const seenMats = new Set();

  rootObj.traverse((node) => {
    const name = node.name || '';

    const legMatch = name.match(/_(L|R)([1-4])_(Coxa|Femur|Tibia|Tarsus|Cleat)$/);
    if (legMatch) rig.legs[`${legMatch[1].toLowerCase()}${legMatch[2]}`][legMatch[3].toLowerCase()] = node;

    const pinMatch = name.match(/_(Left|Right)_(Pedipalp|Brachium|Wrist|Chela|A_Hinge|B_Hinge)$/);
    if (pinMatch) rig.pincers[pinMatch[1].toLowerCase()][pinMatch[2].toLowerCase()] = node;

    const tMatch = name.match(/_T0([1-9])_Pitch$/);
    if (tMatch) rig.tail.rings[Number(tMatch[1]) - 1] = node;
    if (/_Telson$/.test(name)) rig.tail.telson = node;
    if (/_Aculeus$/.test(name)) rig.tail.aculeus = node;

    const shMatch = name.match(/_(L|R)_Shutter_([1-7])$/);
    if (shMatch) rig.shutters.push({ side: shMatch[1] === 'L' ? 1 : -1, idx: Number(shMatch[2]), node });

    if (/_Reactor_carriage$/.test(name)) rig.reactor.carriage = node;
    if (/_Rotor$/.test(name)) rig.reactor.rotor = node;
    if (/_Guide_([0-5])$/.test(name)) rig.reactor.guides.push(node);
    if (/_Elevator_([0-1])$/.test(name)) rig.reactor.elevators.push(node);
    if (/^P\d+_Spindle$/.test(name)) {
      rig.reactor.spindle = node;
      rig.reactor.spindleHomeY = node.position.y;
    }
    if (/_Ocular_gimbal$/.test(name)) rig.optics.ocular = node;
    if (/_Ventral_gimbal$/.test(name)) rig.optics.ventral = node;

    if (/^P\d+_/.test(name) && !node.isMesh) {
      rig.parts.push({
        node,
        homePos: node.position.clone(),
        homeQuat: node.quaternion.clone(),
        explodeVec: new THREE.Vector3(),
      });
      rig.partByName.set(name, node);
    }

    if (node.isMesh) {
      node.castShadow = true;
      node.receiveShadow = true;
      let owner = node.parent;
      while (owner && !/^P\d+_/.test(owner.name || '')) owner = owner.parent;
      if (owner) rig.meshToPart.set(node, owner);
      rig.meshToLimb.set(node, classifyLimbForMesh(node));

      const mats = Array.isArray(node.material) ? node.material : [node.material];
      for (const m of mats) {
        if (m && !seenMats.has(m)) {
          seenMats.add(m);
          rig.hullMaterials.push({
            mat: m,
            origTransparent: m.transparent,
            origOpacity: m.opacity,
            origDepthWrite: m.depthWrite,
            origSide: m.side,
          });
        }
      }
    }
  });

  rig.loaded = true;
  applyStateToRig();

  for (const p of rig.parts) p.explodeVec.copy(computeSubsystemExplodeVec(p.node));
  buildInternalBusVisualization(rig.body);
  if (paramCtrl) paramCtrl.attachToRig(rig, busGroup);
  if (mfgCtrl) mfgCtrl.indexRigParts();
  populatePartCatalog('');
  if ($('#part-count-badge')) $('#part-count-badge').textContent = `${rig.parts.length} 装配件`;
}

// --- 10. Camera Presets & Framing ---
function setCameraPreset(presetName = 'default') {
  const isMobile = window.innerWidth <= 820;
  const drawerVisibleDesktop = !isMobile && state.drawer_open && !state.clean_capture;
  const distMul = isMobile ? 1.56 : (state.clean_capture ? 1.05 : 1.15);
  const tgtShiftX = drawerVisibleDesktop ? 0.78 : 0.0;

  const presets = {
    default: { eye: [-6.6 * distMul, 4.7 * distMul, 8.9 * distMul], target: [tgtShiftX, 1.45, 0.20] },
    iso:     { eye: [ 6.8 * distMul, 4.8 * distMul, 8.6 * distMul], target: [0, 1.55, 0.1] },
    front:   { eye: [ 0.0, 2.8 * distMul, 9.6 * distMul], target: [0, 1.55, 0.6] },
    side:    { eye: [-9.8 * distMul, 3.2 * distMul, 0.2], target: [0, 1.65, -0.15] },
    top:     { eye: [ 0.0, 12.2 * distMul, 0.8], target: [0, 0.6, -0.1] },
    rear:    { eye: [ 3.2 * distMul, 4.4 * distMul, -9.2 * distMul], target: [0, 1.65, -0.5] },
    stinger: { eye: [-4.6 * distMul, 4.2 * distMul, 3.8 * distMul], target: [0, 2.9, -0.1] },
    pincers: { eye: [-3.8 * distMul, 2.6 * distMul, 6.2 * distMul], target: [0, 1.05, 2.35] },
    core:    { eye: [-3.8 * distMul, 4.4 * distMul, 3.4 * distMul], target: [0, 1.45, -0.35] },
    slice:   { eye: [-6.4 * distMul, 5.4 * distMul, 6.8 * distMul], target: [tgtShiftX * 0.4, 1.8, 0] },
    cnc:     { eye: [-4.8 * distMul, 4.2 * distMul, 5.2 * distMul], target: [tgtShiftX * 0.3, 0.85, 0] },
  };
  const pr = presets[presetName] || presets.default;
  const rx = state.scene_mode === 'robot' ? (state.wb.root_x || 0) : 0;
  const rz = state.scene_mode === 'robot' ? (state.wb.root_z || 0) : 0;
  camera.position.set(pr.eye[0] + rx, Math.max(0.25, pr.eye[1]), pr.eye[2] + rz);
  controls.target.set(pr.target[0] + rx, Math.max(0.25, pr.target[1]), pr.target[2] + rz);
  enforceCameraBounds();
  controls.update();
}

// --- 11. Interactive Pointer Handling ---
const raycaster = new THREE.Raycaster();
const ndc = new THREE.Vector2();
let dragSession = null;
let pointerDownXY = null;
let hoveredHandle = null;

function setNDCFromEvent(ev) {
  const rect = canvas.getBoundingClientRect();
  ndc.x = ((ev.clientX - rect.left) / rect.width) * 2 - 1;
  ndc.y = -((ev.clientY - rect.top) / rect.height) * 2 + 1;
}

function getAllSK9Meshes() {
  return Array.from(rig.meshToPart.keys());
}

function solveEndEffectorDrag(eeName, worldPosArr, updatedBy = 'user_drag') {
  state.gait_active = false;
  state.stinger_world_lock = false;

  if (eeName === 'stinger_tip') {
    const tgtLocal = worldToBodyLocal(worldPosArr, state.wb);
    const tail6 = [1, 2, 3, 4, 5, 6].map((i) => state.joints[`tail_j${i}_pitch`]);
    const sol = solveTailIK(tgtLocal, tail6, state.aux.tail_base_yaw, { maxIter: 24, allowYaw: true });
    for (let k = 0; k < 6; k++) state.joints[`tail_j${k + 1}_pitch`] = sol.tail6[k];
    state.aux.tail_base_yaw = sol.baseYaw;

    const comp = computeBalanceCompensation(state.joints, state.wb, state.groundedFeetWorld, sol.baseYaw);
    state.wb = comp.wb;
    state.joints = comp.joints;
  } else if (eeName === 'left_pincer_tip' || eeName === 'right_pincer_tip') {
    const side = eeName.startsWith('left') ? 'left' : 'right';
    const tgtLocal = worldToBodyLocal(worldPosArr, state.wb);
    tgtLocal[1] = Math.max(0.22, tgtLocal[1]);
    const sol = solvePincerIK(side, tgtLocal, {
      pedipalp_yaw: state.joints[`${side}_pedipalp_yaw`],
      brachium_pitch: state.joints[`${side}_brachium_pitch`],
      wrist_yaw: state.joints[`${side}_wrist_yaw`],
    });
    state.joints[`${side}_pedipalp_yaw`] = sol.pedipalp_yaw;
    state.joints[`${side}_brachium_pitch`] = sol.brachium_pitch;
    state.joints[`${side}_wrist_yaw`] = sol.wrist_yaw;
  } else if (eeName === 'left_jaw_handle' || eeName === 'right_jaw_handle') {
    const side = eeName.startsWith('left') ? 'left' : 'right';
    const pRig = rig.pincers[side];
    if (pRig.chela) {
      const invChela = pRig.chela.matrixWorld.clone().invert();
      const localPt = new THREE.Vector3(...worldPosArr).applyMatrix4(invChela);
      const halfSpread = clamp(Math.abs(localPt.z), 0.01, 0.72);
      const grip = clamp(Math.asin(clamp(halfSpread / 1.45, 0, 0.95)), JOINT_LIMITS.chela_grip[0], JOINT_LIMITS.chela_grip[1]);
      state.joints[`${side}_chela_grip`] = grip;
      state.aux.grasping = grip < 6 * DEG;
    }
  } else if (/_foot$/.test(eeName)) {
    const id = eeName.replace('_foot', '');
    const lm = LEG_META.find((l) => l.id === id);
    if (lm) {
      const clampedW = [worldPosArr[0], Math.max(0, worldPosArr[1]), worldPosArr[2]];
      const tgtLocal = worldToBodyLocal(clampedW, state.wb);
      const sol = solveLegIK(lm, tgtLocal);
      state.joints[`${id}_coxa_yaw`] = sol.coxa_yaw;
      state.joints[`${id}_femur_pitch`] = sol.femur_pitch;
      state.joints[`${id}_tibia_pitch`] = sol.tibia_pitch;
      state.groundedFeetWorld[id] = [...clampedW];
    }
  }

  state.updated_by = updatedBy;
  state.revision += 1;
  applyStateToRig();
  syncSlidersFromState();
  renderTelemetryHud();
}

canvas.addEventListener('pointerdown', (ev) => {
  if (ev.button !== 0 || !rig.loaded || state.scene_mode !== 'robot') return;
  pointerDownXY = [ev.clientX, ev.clientY];
  setNDCFromEvent(ev);
  raycaster.setFromCamera(ndc, camera);

  if (state.interaction_mode === 'drag_part_ik' && state.exploded_ratio < 0.05 && handlesGroup.visible) {
    const hitMeshes = Array.from(dragHandles.values()).map((h) => h.hitMesh);
    let eeName = null;
    let startPoint = null;
    const hHits = raycaster.intersectObjects(hitMeshes, false);
    if (hHits.length) {
      eeName = hHits[0].object.userData.eeName;
      startPoint = dragHandles.get(eeName).group.position.clone();
    } else {
      const mHits = raycaster.intersectObjects(getAllSK9Meshes(), false);
      if (mHits.length) {
        const limb = rig.meshToLimb.get(mHits[0].object);
        if (limb && limb !== 'body' && dragHandles.has(limb)) {
          eeName = limb;
          startPoint = dragHandles.get(eeName).group.position.clone();
        }
      }
    }

    if (eeName && startPoint) {
      activeTransition = null;
      if (simCtrl) simCtrl.setPlaying(false);
      const camDir = new THREE.Vector3();
      camera.getWorldDirection(camDir);
      const dragPlane = new THREE.Plane().setFromNormalAndCoplanarPoint(camDir.negate(), startPoint);
      const planeHit = new THREE.Vector3();
      raycaster.ray.intersectPlane(dragPlane, planeHit);
      dragSession = { kind: 'ik', eeName, plane: dragPlane, offset: startPoint.clone().sub(planeHit) };
      controls.enabled = false;
      canvas.style.cursor = 'grabbing';
      canvas.setPointerCapture(ev.pointerId);
      return;
    }
  }

  if (state.interaction_mode === 'drag_whole' && state.exploded_ratio < 0.05) {
    const mHits = raycaster.intersectObjects(getAllSK9Meshes(), false);
    if (mHits.length) {
      activeTransition = null;
      if (simCtrl) simCtrl.setPlaying(false);
      state.gait_active = false;
      state.stinger_world_lock = false;
      const hitPt = mHits[0].point.clone();
      const camDir = new THREE.Vector3();
      camera.getWorldDirection(camDir);
      const dragPlane = new THREE.Plane().setFromNormalAndCoplanarPoint(
        ev.shiftKey ? camDir.negate() : new THREE.Vector3(0, 1, 0),
        hitPt
      );
      const planeHit = new THREE.Vector3();
      raycaster.ray.intersectPlane(dragPlane, planeHit);
      dragSession = {
        kind: 'whole_body',
        rotateMode: ev.shiftKey,
        plane: dragPlane,
        startHit: planeHit.clone(),
        startScreen: [ev.clientX, ev.clientY],
        startWb: { ...state.wb },
      };
      controls.enabled = false;
      canvas.style.cursor = 'grabbing';
      canvas.setPointerCapture(ev.pointerId);
      return;
    }
  }
});

canvas.addEventListener('pointermove', (ev) => {
  if (!rig.loaded || state.scene_mode !== 'robot') return;
  setNDCFromEvent(ev);
  raycaster.setFromCamera(ndc, camera);

  if (dragSession) {
    if (dragSession.kind === 'ik') {
      const target = new THREE.Vector3();
      if (raycaster.ray.intersectPlane(dragSession.plane, target)) {
        target.add(dragSession.offset);
        solveEndEffectorDrag(dragSession.eeName, [target.x, target.y, target.z], 'user_drag');
        const hPos = dragHandles.get(dragSession.eeName)?.group.position;
        if (hPos) {
          const arr = telVis.dragGuideLine.geometry.attributes.position.array;
          arr[0] = hPos.x; arr[1] = hPos.y; arr[2] = hPos.z;
          arr[3] = target.x; arr[4] = target.y; arr[5] = target.z;
          telVis.dragGuideLine.geometry.attributes.position.needsUpdate = true;
          telVis.dragGuideLine.visible = true;
        }
      }
      return;
    }

    if (dragSession.kind === 'whole_body') {
      const dxPx = ev.clientX - dragSession.startScreen[0];
      const dyPx = ev.clientY - dragSession.startScreen[1];
      const nextWb = { ...dragSession.startWb };

      if (dragSession.rotateMode || ev.shiftKey) {
        nextWb.pitch = clamp(dragSession.startWb.pitch + dyPx * 0.0035, -12 * DEG, 12 * DEG);
        nextWb.roll = clamp(dragSession.startWb.roll - dxPx * 0.0035, -10 * DEG, 10 * DEG);
      } else {
        const hit = new THREE.Vector3();
        if (raycaster.ray.intersectPlane(dragSession.plane, hit)) {
          const delta = hit.sub(dragSession.startHit);
          nextWb.body_x = clamp(dragSession.startWb.body_x + delta.x, -0.45, 0.45);
          nextWb.body_z = clamp(dragSession.startWb.body_z + delta.z, -0.45, 0.45);
        }
        if (ev.altKey || ev.ctrlKey) {
          nextWb.body_y = clamp(dragSession.startWb.body_y - dyPx * 0.003, -0.38, 0.42);
        }
      }
      state.wb = nextWb;
      for (const lm of LEG_META) {
        const footL = worldToBodyLocal(state.groundedFeetWorld[lm.id], state.wb);
        const sol = solveLegIK(lm, footL);
        state.joints[`${lm.id}_coxa_yaw`] = sol.coxa_yaw;
        state.joints[`${lm.id}_femur_pitch`] = sol.femur_pitch;
        state.joints[`${lm.id}_tibia_pitch`] = sol.tibia_pitch;
      }
      state.updated_by = 'user_drag';
      state.revision += 1;
      applyStateToRig();
      syncSlidersFromState();
      renderTelemetryHud();
      return;
    }
  }

  if (state.interaction_mode === 'drag_part_ik' && handlesGroup.visible) {
    const hitMeshes = Array.from(dragHandles.values()).map((h) => h.hitMesh);
    const hits = raycaster.intersectObjects(hitMeshes, false);
    const nextHover = hits.length ? hits[0].object.userData.eeName : null;
    if (nextHover !== hoveredHandle) {
      if (hoveredHandle && dragHandles.has(hoveredHandle)) dragHandles.get(hoveredHandle).group.scale.setScalar(1.0);
      hoveredHandle = nextHover;
      if (hoveredHandle && dragHandles.has(hoveredHandle)) {
        dragHandles.get(hoveredHandle).group.scale.setScalar(1.28);
        canvas.style.cursor = 'grab';
      } else {
        canvas.style.cursor = 'default';
      }
    }
  } else {
    canvas.style.cursor = 'default';
  }
});

function endDragSession(ev) {
  if (!dragSession) return;
  dragSession = null;
  controls.enabled = true;
  telVis.dragGuideLine.visible = false;
  canvas.style.cursor = 'default';
  try { if (ev?.pointerId != null) canvas.releasePointerCapture(ev.pointerId); } catch {}
}
canvas.addEventListener('pointerup', endDragSession);
canvas.addEventListener('pointercancel', endDragSession);

canvas.addEventListener('click', (ev) => {
  if (!rig.loaded || !pointerDownXY || state.scene_mode !== 'robot') return;
  if (Math.hypot(ev.clientX - pointerDownXY[0], ev.clientY - pointerDownXY[1]) > 5) return;
  setNDCFromEvent(ev);
  raycaster.setFromCamera(ndc, camera);
  const hits = raycaster.intersectObjects(getAllSK9Meshes(), false);
  if (hits.length) selectPartNode(rig.meshToPart.get(hits[0].object));
  else selectPartNode(null);
  state.revision += 1;
  updateFloatingCallouts();
});

canvas.addEventListener('dblclick', () => {
  if (!selectedPartNode || state.scene_mode !== 'robot') return;
  const wp = new THREE.Vector3().setFromMatrixPosition(selectedPartNode.matrixWorld);
  const dir = camera.position.clone().sub(controls.target).normalize();
  controls.target.copy(wp);
  controls.target.y = Math.max(0.25, controls.target.y);
  camera.position.copy(controls.target).addScaledVector(dir, 3.6);
  enforceCameraBounds();
  controls.update();
});

// --- 12. Unified 4-Tab Workbench, Drawer Collapse & Cross-Tab NL Execution ---
const TAB_TO_MODULE = {
  control: 'A',
  parametric: 'P',
  simulation: 'C',
  manufacturing: 'D',
};
const MODULE_TO_TAB = {
  A: 'control',
  B: 'control',
  P: 'parametric',
  C: 'simulation',
  D: 'manufacturing',
};

function toggleDrawer(openBool) {
  const next = typeof openBool === 'boolean' ? openBool : !state.drawer_open;
  state.drawer_open = next;
  const drawer = $('#side-drawer');
  if (drawer) drawer.classList.toggle('collapsed', !next);
  document.body.classList.toggle('drawer-collapsed', !next);
  const btn = $('#btn-drawer-toggle');
  if (btn) btn.setAttribute('aria-expanded', next ? 'true' : 'false');
  state.revision += 1;
  return state.drawer_open;
}

function setTab(tabKey, opts = {}) {
  const t = String(tabKey || 'control').toLowerCase();
  const resolved = TAB_TO_MODULE[t] ? t : (MODULE_TO_TAB[t.toUpperCase()] || 'control');
  state.active_tab = resolved;
  state.active_module = TAB_TO_MODULE[resolved];
  state.revision += 1;

  for (const tab of $$('.ce-tab')) {
    const on = tab.dataset.tab === resolved;
    tab.classList.toggle('active', on);
    tab.setAttribute('aria-selected', on ? 'true' : 'false');
  }
  for (const key of Object.keys(TAB_TO_MODULE)) {
    $(`#tab-${key}`)?.classList.toggle('hidden', key !== resolved);
  }

  if (resolved !== 'simulation' && simCtrl) simCtrl.setPlaying(false);
  if (mfgCtrl) mfgCtrl.applySceneVisibility();

  if (opts.openDrawer && !state.drawer_open) {
    toggleDrawer(true);
  }

  applyStateToRig();
  updateTopbarKPIs();
  return state.active_tab;
}

function setModule(modKey, opts = {}) {
  const m = String(modKey || 'A').toUpperCase();
  const tab = MODULE_TO_TAB[m] || (TAB_TO_MODULE[String(modKey).toLowerCase()] ? String(modKey).toLowerCase() : 'control');
  setTab(tab, { openDrawer: Boolean(opts.openMobileDrawer || opts.openDrawer) });
  return state.active_module;
}

let nlToastTimer = null;
function showNLToast(text) {
  const el = $('#nl-toast');
  const txt = $('#nl-toast-text');
  if (!el || !txt) return;
  txt.textContent = text;
  el.classList.remove('hidden');
  if (nlToastTimer) clearTimeout(nlToastTimer);
  nlToastTimer = setTimeout(() => el.classList.add('hidden'), 6500);
}

function updateTopbarKPIs() {
  const sm = simCtrl?.currentMetrics || null;
  const pm = paramCtrl?.metrics || null;
  const useParam = state.active_tab === 'parametric' && pm;
  const sfTorque = useParam ? pm.sf_torque : (sm ? sm.sf_torque : 3.62);
  const sfStruct = useParam ? pm.sf_struct : (sm ? sm.sf_struct : 22.15);

  const setPill = (valId, pillId, txt, val) => {
    const v = $(valId);
    const p = $(pillId);
    if (v) v.textContent = txt;
    if (p) {
      p.classList.remove('is-ok', 'is-warn', 'is-danger');
      p.classList.add(val < 2.0 ? 'is-danger' : val < 2.5 ? 'is-warn' : 'is-ok');
    }
  };
  setPill('#top-kpi-sf-torque', '#top-pill-sf-torque', `${sfTorque.toFixed(2)}×`, sfTorque);
  setPill('#top-kpi-sf-struct', '#top-pill-sf-struct', `${sfStruct.toFixed(2)}×`, sfStruct);
  if ($('#top-kpi-bvh')) $('#top-kpi-bvh').textContent = '0 穿模';
}

function setCleanCapture(bool) {
  state.clean_capture = !!bool;
  document.body.classList.toggle('clean-capture', state.clean_capture);
  if (state.clean_capture) {
    state.section_bar_open = false;
    setClipPlane('off');
    selectPartNode(null);
    setCameraPreset('default');
  }
  applyStateToRig();
  renderer.render(scene, camera);
  return state.clean_capture;
}

function startPoseTransition(signal, opts = {}) {
  return new Promise((resolve) => {
    const ui = signal.ui_updates || {};
    if (ui.tab) setTab(ui.tab);
    else if (ui.module) setModule(ui.module);
    if (ui.reset_parametric && paramCtrl) paramCtrl.reset();
    if (ui.parametric && paramCtrl) paramCtrl.setParams(ui.parametric);
    if (ui.interaction_mode) setMode(ui.interaction_mode);
    if (typeof ui.exploded_ratio === 'number') setExplode(ui.exploded_ratio);
    if (typeof ui.show_avatar_skeleton === 'boolean') toggleAvatar(ui.show_avatar_skeleton);
    if (ui.clip) {
      state.section_bar_open = ui.clip.axis !== 'off';
      setClipPlane(ui.clip.axis, ui.clip.ratio);
    }
    if (ui.sim_params && simCtrl) simCtrl.setParams(ui.sim_params);
    if (typeof ui.show_fea_overlay === 'boolean') {
      if (simCtrl && state.active_module === 'C') simCtrl.setOverlayMode(ui.show_fea_overlay ? 'fea' : 'com');
      else toggleFEA(ui.show_fea_overlay);
    }
    if (ui.mfg_view && mfgCtrl) mfgCtrl.setView(ui.mfg_view);
    if (ui.assembly_play && mfgCtrl) mfgCtrl.setAssemblyPlaying(true);
    if (ui.cnc_play && mfgCtrl) mfgCtrl.setCncPlaying(true);
    if (ui.camera_preset) setCameraPreset(ui.camera_preset);

    state.last_command_id = signal.command_id;
    state.last_command_summary = signal.summary_zh;
    state.bus_highlight = !!signal.bus_highlight;
    state.updated_by = 'nl_command';
    updateCommandLog(signal);
    showNLToast(signal.summary_zh);

    if (signal.gait_mode === 'crawl_stinger_lock') {
      activeTransition = null;
      state.exploded_ratio = 0;
      state.aux.carapace_open = 0;
      state.gait_active = true;
      state.stinger_world_lock = true;
      const curTel = computeWholeBodyTelemetry(state.joints, state.wb, state.aux);
      state.stinger_lock_world_three = [...curTel.stinger_world_three];
      state.stinger_lock_err_mm = 0;
      state.revision += 1;
      syncSlidersFromState();
      highlightPresetChip(signal.nl_text);
      setTimeout(() => resolve({ ok: true, command_id: signal.command_id, signal, state: getLiveState() }), opts.instant ? 50 : 850);
      return;
    }

    state.gait_active = false;
    state.stinger_world_lock = false;
    state.stinger_lock_world_three = null;

    const fromJoints = { ...state.joints };
    const fromWb = { ...state.wb };
    const fromAux = { ...state.aux };
    const toJoints = signal.target_joints ? { ...signal.target_joints } : fromJoints;
    const toWb = signal.target_wb ? { ...signal.target_wb } : fromWb;
    const toAux = signal.target_aux ? { ...signal.target_aux } : fromAux;

    const duration = opts.instant ? 0.001 : Math.max(0.15, signal.transition_s || 0.85);
    activeTransition = {
      startMs: performance.now(),
      durationMs: duration * 1000,
      fromJoints, toJoints, fromWb, toWb, fromAux, toAux,
      signal, resolve,
    };

    if (signal.intent === 'carapace_service_open') setCameraPreset('core');
    highlightPresetChip(signal.nl_text);
  });
}

function stepAnimations(dt) {
  prevTailJ1 = state.joints.tail_j1_pitch;

  if (activeTransition) {
    const elapsed = performance.now() - activeTransition.startMs;
    const u = smoothstep(elapsed / activeTransition.durationMs);
    const { fromJoints, toJoints, fromWb, toWb, fromAux, toAux } = activeTransition;

    for (const k of Object.keys(state.joints)) state.joints[k] = fromJoints[k] + (toJoints[k] - fromJoints[k]) * u;
    for (const k of Object.keys(state.wb)) state.wb[k] = fromWb[k] + (toWb[k] - fromWb[k]) * u;
    state.aux.tail_base_yaw = fromAux.tail_base_yaw + (toAux.tail_base_yaw - fromAux.tail_base_yaw) * u;
    state.aux.carapace_open = fromAux.carapace_open + (toAux.carapace_open - fromAux.carapace_open) * u;
    state.aux.grasping = toAux.grasping;

    if (elapsed >= activeTransition.durationMs) {
      const done = activeTransition;
      activeTransition = null;
      const tel = computeWholeBodyTelemetry(state.joints, state.wb, state.aux);
      for (const id of LEG_NAMES) state.groundedFeetWorld[id] = [...tel.feet_world[id]];
      state.revision += 1;
      syncSlidersFromState();
      done.resolve({ ok: true, command_id: done.signal.command_id, signal: done.signal, state: getLiveState() });
    }
  }

  if (state.gait_active) {
    const crawlSpeed = 0.44;
    const strideModel = 0.54;
    const cycleHz = crawlSpeed / (strideModel * 0.95);
    gaitPhase = (gaitPhase + dt * cycleHz) % 1;

    const waveHeave = 0.042 * Math.sin(gaitPhase * Math.PI * 4);
    const wavePitch = 1.2 * DEG * Math.cos(gaitPhase * Math.PI * 4);
    const waveRoll = 0.85 * DEG * Math.sin(gaitPhase * Math.PI * 2);

    const proposedWb = {
      ...state.wb,
      root_z: state.wb.root_z + crawlSpeed * dt,
      body_y: waveHeave,
      pitch: wavePitch,
      roll: waveRoll,
    };

    const tail6 = [1, 2, 3, 4, 5, 6].map((i) => state.joints[`tail_j${i}_pitch`]);
    if (state.stinger_world_lock && state.stinger_lock_world_three) {
      const tgtProp = worldToBodyLocal(state.stinger_lock_world_three, proposedWb);
      const solProp = solveTailIK(tgtProp, tail6, state.aux.tail_base_yaw, { maxIter: 18, allowYaw: true, nullGain: 0.005 });
      const actualPropW = bodyLocalToWorld(solProp.tip, proposedWb);
      const errPropMm = v3Dist(actualPropW, state.stinger_lock_world_three) * MODEL_TO_MM;

      let chosenWb, chosenSol;
      if (errPropMm < 0.85) {
        chosenWb = proposedWb;
        chosenSol = solProp;
      } else {
        gaitTreadmillOffset = (gaitTreadmillOffset + crawlSpeed * dt) % 1.17647;
        gridGroup.position.z = -gaitTreadmillOffset;
        chosenWb = { ...state.wb, body_y: waveHeave, pitch: wavePitch, roll: waveRoll };
        const tgtHold = worldToBodyLocal(state.stinger_lock_world_three, chosenWb);
        chosenSol = solveTailIK(tgtHold, tail6, state.aux.tail_base_yaw, { maxIter: 20, allowYaw: true, nullGain: 0.005 });
      }
      state.wb = chosenWb;
      for (let k = 0; k < 6; k++) state.joints[`tail_j${k + 1}_pitch`] = chosenSol.tail6[k];
      state.aux.tail_base_yaw = chosenSol.baseYaw;
    } else {
      state.wb = proposedWb;
    }

    const gaitRes = evaluateGaitStep(gaitPhase, strideModel, 0.22, state.wb);
    for (const [k, v] of Object.entries(gaitRes.joints)) state.joints[k] = v;
  } else {
    gridGroup.position.z = 0;
  }

  state.aux.ocular_yaw = 0.14 * Math.sin(performance.now() * 0.0012);
  state.aux.tail_j1_vel = dt > 1e-4 ? (state.joints.tail_j1_pitch - prevTailJ1) / dt : 0;

  if (simCtrl) simCtrl.step(dt);
  if (mfgCtrl) mfgCtrl.step(dt);
}

// --- 13. Unified 6-Mode Bottom Dock, Toggles, UI Sync & HUD Rendering ---
function syncDockButtons() {
  for (const btn of $$('[data-dock-mode]')) {
    const dm = btn.dataset.dockMode;
    let isOn = false;
    if (dm === 'section') isOn = state.clip.axis !== 'off';
    else if (dm === 'avatar') isOn = state.show_avatar_skeleton;
    else isOn = state.interaction_mode === dm;
    btn.classList.toggle('active', isOn);
    btn.setAttribute('aria-pressed', isOn ? 'true' : 'false');
  }
  $('#dock-explode-bar')?.classList.toggle('hidden', state.interaction_mode !== 'explode');
  $('#dock-clip-bar')?.classList.toggle('hidden', !(state.clip.axis !== 'off' || state.section_bar_open));
}

function setMode(mode) {
  if (mode === 'section') {
    if (state.clip.axis === 'off') {
      state.section_bar_open = true;
      setClipPlane('x', 0.50, false);
    } else {
      state.section_bar_open = false;
      setClipPlane('off');
    }
    applyStateToRig();
    return state.interaction_mode;
  }
  if (mode === 'avatar') {
    toggleAvatar();
    return state.interaction_mode;
  }
  if (!['orbit', 'drag_whole', 'drag_part_ik', 'explode'].includes(mode)) return state.interaction_mode;
  state.interaction_mode = mode;
  state.revision += 1;

  if (mode === 'explode' && state.exploded_ratio === 0) setExplode(0.55);
  else if (mode !== 'explode' && state.exploded_ratio > 0) setExplode(0);
  syncDockButtons();
  applyStateToRig();
  return state.interaction_mode;
}

function setExplode(ratio) {
  state.exploded_ratio = clamp(Number(ratio) || 0, 0, 1);
  if (state.exploded_ratio > 0) {
    state.gait_active = false;
    state.stinger_world_lock = false;
  }
  state.revision += 1;
  if ($('#slider-explode')) $('#slider-explode').value = String(Math.round(state.exploded_ratio * 100));
  if ($('#val-explode')) $('#val-explode').textContent = `${Math.round(state.exploded_ratio * 100)}%`;
  syncDockButtons();
  applyStateToRig();
}

function setPincerGrip(side, openRatio) {
  const degVal = openRatio > 1 ? clamp(openRatio, 0, 28) : clamp(openRatio, 0, 1) * 28;
  const radVal = degVal * DEG;
  if (side === 'left' || side === 'both') state.joints.left_chela_grip = radVal;
  if (side === 'right' || side === 'both') state.joints.right_chela_grip = radVal;
  state.aux.grasping = degVal < 6;
  state.updated_by = 'user_ui';
  state.revision += 1;
  applyStateToRig();
  syncSlidersFromState();
  renderTelemetryHud();
}

function toggleAvatar(bool) {
  state.show_avatar_skeleton = typeof bool === 'boolean' ? bool : !state.show_avatar_skeleton;
  state.revision += 1;
  $('#btn-panel-avatar')?.classList.toggle('layer-on', state.show_avatar_skeleton);
  if ($('#avatar-state-badge')) {
    $('#avatar-state-badge').textContent = state.show_avatar_skeleton ? '骨架 + 胶囊激活' : '实体外观';
    $('#avatar-state-badge').className = state.show_avatar_skeleton ? 'badge ok' : 'badge teal';
  }
  syncDockButtons();
  applyHullTransparency(state.show_avatar_skeleton);
  updateAvatarSkeleton();
  return state.show_avatar_skeleton;
}

function toggleTelemetry(bool) {
  state.show_telemetry_overlay = typeof bool === 'boolean' ? bool : !state.show_telemetry_overlay;
  state.revision += 1;
  $('#btn-telemetry')?.classList.toggle('layer-on', state.show_telemetry_overlay);
  if (simCtrl) simCtrl.syncOverlayFromExternal(state.show_fea_overlay, state.show_telemetry_overlay);
  if (state.telemetry) updateTelemetryVisuals(state.telemetry);
  return state.show_telemetry_overlay;
}

async function toggleFEA(bool) {
  state.show_fea_overlay = typeof bool === 'boolean' ? bool : !state.show_fea_overlay;
  state.revision += 1;
  $('#btn-fea')?.classList.toggle('layer-on', state.show_fea_overlay);
  if (state.show_fea_overlay && simCtrl) {
    simCtrl.rebuildFEACloud();
  }
  if (simCtrl) simCtrl.syncOverlayFromExternal(state.show_fea_overlay, state.show_telemetry_overlay);
  feaGroup.visible = state.show_fea_overlay && state.scene_mode === 'robot';
  return state.show_fea_overlay;
}

function selectPart(partName) {
  if (!partName) { selectPartNode(null); return null; }
  let node = rig.partByName.get(partName);
  if (!node) {
    const q = String(partName).toLowerCase();
    for (const [k, v] of rig.partByName.entries()) {
      if (k.toLowerCase().includes(q)) { node = v; break; }
    }
  }
  selectPartNode(node || null);
  state.revision += 1;
  updateFloatingCallouts();
  return node ? node.name : null;
}

function resetPose() {
  activeTransition = null;
  if (paramCtrl) paramCtrl.reset();
  if (simCtrl) simCtrl.reset();
  if (mfgCtrl) {
    mfgCtrl.setAssemblyPlaying(false);
    mfgCtrl.setAssemblyStep(8);
    mfgCtrl.setCncPlaying(false);
    if (state.active_module === 'D' && mfgCtrl.activeView !== 'assembly') {
      mfgCtrl.setView('assembly');
    }
  }
  state.section_bar_open = false;
  setClipPlane('off', 0.5, false);
  state.gait_active = false;
  state.stinger_world_lock = false;
  state.stinger_lock_world_three = null;
  state.stinger_lock_err_mm = 0;
  state.bus_highlight = false;
  state.exploded_ratio = 0;
  state.interaction_mode = 'drag_part_ik';
  state.joints = createStandingJoints();
  state.wb = createNeutralWholeBody();
  state.aux = { tail_base_yaw: 0, carapace_open: 0, ocular_yaw: 0, ventral_yaw: 0, grasping: false, tail_j1_vel: 0 };
  state.groundedFeetWorld = Object.fromEntries(LEG_META.map((lm) => [lm.id, [...lm.stand]]));
  telVis.comTrailPts.length = 0;
  state.updated_by = 'user_reset';
  state.revision += 1;
  selectPartNode(null);
  highlightPresetChip('');
  syncDockButtons();
  applyStateToRig();
  syncSlidersFromState();
  renderTelemetryHud();
  updateTopbarKPIs();
  setCameraPreset('default');
}

function syncSlidersFromState() {
  const lPct = Math.round((state.joints.left_chela_grip / (28 * DEG)) * 100);
  const rPct = Math.round((state.joints.right_chela_grip / (28 * DEG)) * 100);
  if ($('#slider-left-grip')) $('#slider-left-grip').value = String(lPct);
  if ($('#slider-right-grip')) $('#slider-right-grip').value = String(rPct);
  if ($('#val-left-grip')) $('#val-left-grip').textContent = `${(2 * 1.515 * Math.sin(state.joints.left_chela_grip) * MODEL_TO_MM).toFixed(0)} mm`;
  if ($('#val-right-grip')) $('#val-right-grip').textContent = `${(2 * 1.515 * Math.sin(state.joints.right_chela_grip) * MODEL_TO_MM).toFixed(0)} mm`;

  const cPct = Math.round((state.aux.carapace_open || 0) * 100);
  if ($('#slider-carapace')) $('#slider-carapace').value = String(cPct);
  if ($('#val-carapace')) $('#val-carapace').textContent = `${cPct}%`;

  const yMm = Math.round(state.wb.body_y * MODEL_TO_MM);
  if ($('#slider-wb-y')) $('#slider-wb-y').value = String(yMm);
  if ($('#val-wb-y')) $('#val-wb-y').textContent = `${yMm} mm`;
  if ($('#slider-wb-pitch')) $('#slider-wb-pitch').value = (state.wb.pitch * RAD).toFixed(1);
  if ($('#val-wb-pitch')) $('#val-wb-pitch').textContent = `${(state.wb.pitch * RAD).toFixed(1)}°`;
  if ($('#slider-wb-roll')) $('#slider-wb-roll').value = (state.wb.roll * RAD).toFixed(1);
  if ($('#val-wb-roll')) $('#val-wb-roll').textContent = `${(state.wb.roll * RAD).toFixed(1)}°`;

  if ($('#slider-explode')) $('#slider-explode').value = String(Math.round(state.exploded_ratio * 100));
  if ($('#val-explode')) $('#val-explode').textContent = `${Math.round(state.exploded_ratio * 100)}%`;
}

function renderTelemetryHud() {
  const tel = state.telemetry;
  if (!tel) return;

  const mEl = $('#tel-margin');
  if (mEl) {
    mEl.textContent = `${tel.support_margin_mm.toFixed(1)} mm`;
    mEl.className = 'tel-v ' + (tel.support_margin_mm >= 35 ? 'green' : tel.support_margin_mm >= 10 ? 'amber' : 'red');
  }

  const stabBadge = $('#tel-stability-badge');
  if (stabBadge) {
    if (tel.support_margin_mm >= 35) { stabBadge.textContent = '稳定 · 0 穿模'; stabBadge.className = 'badge ok'; }
    else if (tel.support_margin_mm >= 10) { stabBadge.textContent = '预警 · 0 穿模'; stabBadge.className = 'badge warn'; }
    else { stabBadge.textContent = '倾覆风险'; stabBadge.className = 'badge err'; }
  }

  if ($('#tel-reach')) $('#tel-reach').textContent = `${tel.tail_reach_mm.toFixed(0)} mm`;
  if ($('#tel-torque')) $('#tel-torque').textContent = `${tel.tail_root_torque_nm.toFixed(2)} N·m (${tel.tail_root_load_pct.toFixed(0)}%)`;
  if ($('#tel-pincer')) $('#tel-pincer').textContent = `${tel.pincer_force_n.toFixed(1)} N / ${tel.left_jaw_open_mm.toFixed(0)}mm`;

  const lockBanner = $('#tel-lock-banner');
  if (lockBanner) lockBanner.classList.toggle('visible', state.stinger_world_lock && state.gait_active);
  if (state.stinger_world_lock && $('#tel-lock-err')) $('#tel-lock-err').textContent = state.stinger_lock_err_mm.toFixed(2);
  if ($('#hud-fps')) $('#hud-fps').textContent = `${Math.round(state.fps)} FPS · r${state.revision}`;

  // Tab 1 live sync readouts
  if ($('#b-tail-angles')) {
    $('#b-tail-angles').textContent = `${(state.joints.tail_j1_pitch * RAD).toFixed(1)}° / ${(state.joints.tail_j3_pitch * RAD).toFixed(1)}°`;
  }
  if ($('#b-pincer-open')) {
    $('#b-pincer-open').textContent = `左 ${tel.left_jaw_open_mm.toFixed(0)} mm / 右 ${tel.right_jaw_open_mm.toFixed(0)} mm`;
  }
  if ($('#b-stinger-pos')) {
    $('#b-stinger-pos').textContent = `[${tel.stinger_world_pos_m.map((v) => v.toFixed(3)).join(', ')}] m`;
  }
}

function updateCommandLog(signal) {
  if ($('#cmd-source-badge')) $('#cmd-source-badge').textContent = signal.is_incremental ? '相对增量' : '姿态编译';
  if ($('#cmd-log')) $('#cmd-log').innerHTML = `<div class="cmd-id">${signal.command_id} · ${signal.intent}</div><div>${signal.summary_zh}</div>`;
}

function highlightPresetChip(nlText) {
  for (const chip of $$('.preset-chip')) chip.classList.toggle('running', chip.dataset.nl === nlText);
}

async function execNaturalLanguage(nlText, opts = {}) {
  const signal = compileNLCommand(nlText, {
    joints: state.joints,
    wb: state.wb,
    aux: state.aux,
    exploded_ratio: state.exploded_ratio,
    show_avatar_skeleton: state.show_avatar_skeleton,
    show_telemetry_overlay: state.show_telemetry_overlay,
    show_fea_overlay: state.show_fea_overlay,
  });
  return startPoseTransition(signal, opts);
}
const runCommand = execNaturalLanguage;

// --- 14. Live State Snapshot (Canonical getLiveState + Legacy getState) ---
function getLiveState() {
  const tel = state.telemetry || computeWholeBodyTelemetry(state.joints, state.wb, state.aux);
  const roundedJoints = {};
  for (const [k, v] of Object.entries(state.joints)) roundedJoints[k] = Number(v.toFixed(5));
  return {
    schema_version: 'cantus.live_state/v2.0',
    slug: 'sk9-2117570805',
    robot_id: 'SK-9_Deathstalker',
    revision: state.revision,
    updated_at: new Date().toISOString(),
    updated_by: state.updated_by,
    active_tab: state.active_tab,
    active_module: state.active_module,
    drawer_open: state.drawer_open,
    scene_mode: state.scene_mode,
    clean_capture: state.clean_capture,
    interaction_mode: state.interaction_mode,
    clip: { ...state.clip },
    local_clipping_enabled: renderer.localClippingEnabled,
    show_avatar_skeleton: state.show_avatar_skeleton,
    show_telemetry_overlay: state.show_telemetry_overlay,
    show_fea_overlay: state.show_fea_overlay,
    exploded_ratio: Number(state.exploded_ratio.toFixed(3)),
    selected_part_id: state.selected_part_id,
    last_command_id: state.last_command_id,
    last_command_summary: state.last_command_summary,
    camera: {
      position: camera.position.toArray().map((v) => Number(v.toFixed(4))),
      target: controls.target.toArray().map((v) => Number(v.toFixed(4))),
    },
    active_pose_joints: roundedJoints,
    auxiliary_joints: {
      tail_base_yaw: Number((state.aux.tail_base_yaw || 0).toFixed(5)),
      carapace_open: Number((state.aux.carapace_open || 0).toFixed(3)),
    },
    whole_body_transform: {
      position_m: threeToRep103Meters([
        state.wb.root_x + state.wb.body_x,
        state.wb.root_y + state.wb.body_y,
        state.wb.root_z + state.wb.body_z,
      ]).map((v) => Number(v.toFixed(4))),
      position_three: [
        Number((state.wb.root_x + state.wb.body_x).toFixed(4)),
        Number((state.wb.root_y + state.wb.body_y).toFixed(4)),
        Number((state.wb.root_z + state.wb.body_z).toFixed(4)),
      ],
      rpy_rad: [
        Number(state.wb.roll.toFixed(5)),
        Number(state.wb.pitch.toFixed(5)),
        Number((state.wb.root_yaw + state.wb.yaw_local).toFixed(5)),
      ],
    },
    telemetry: {
      total_mass_kg: paramCtrl ? Number((paramCtrl.metrics.total_mass_g / 1000).toFixed(4)) : tel.total_mass_kg,
      com_xy_mm: tel.com_xy_mm,
      support_margin_mm: tel.support_margin_mm,
      tail_reach_mm: tel.tail_reach_mm,
      tail_root_torque_nm: tel.tail_root_torque_nm,
      tail_root_load_pct: tel.tail_root_load_pct,
      pincer_force_n: tel.pincer_force_n,
      stinger_world_pos_m: tel.stinger_world_pos_m,
      gait_active: state.gait_active,
      stinger_lock_err_mm: state.stinger_lock_err_mm,
      fps: Math.round(state.fps),
    },
    parametric: paramCtrl ? paramCtrl.getSummary() : null,
    sim: simCtrl ? simCtrl.getSummary() : null,
    mfg: mfgCtrl ? mfgCtrl.getSummary() : null,
  };
}
const getState = getLiveState;

// --- 15. Bind UI DOM Events & Shortcuts ---
for (const tab of $$('.ce-tab')) {
  tab.addEventListener('click', () => setTab(tab.dataset.tab, { openDrawer: true }));
}
for (const btn of $$('[data-dock-mode]')) {
  btn.addEventListener('click', () => setMode(btn.dataset.dockMode));
}

$('#btn-drawer-toggle')?.addEventListener('click', () => toggleDrawer());
$('#btn-panel-avatar')?.addEventListener('click', () => toggleAvatar());
$('#btn-panel-bus')?.addEventListener('click', () => execNaturalLanguage('展开背甲查看主控与总线布线'));
$('#btn-telemetry')?.addEventListener('click', () => toggleTelemetry());
$('#btn-fea')?.addEventListener('click', () => toggleFEA());
$('#btn-reset')?.addEventListener('click', () => resetPose());
$('#btn-nl-toast-close')?.addEventListener('click', () => $('#nl-toast')?.classList.add('hidden'));

$('#part-search')?.addEventListener('input', (e) => populatePartCatalog(e.target.value));

for (const chip of $$('.preset-chip, .inc-chip')) {
  chip.addEventListener('click', () => {
    const txt = chip.dataset.nl;
    if (!txt) return;
    if ($('#nl-input')) $('#nl-input').value = txt;
    execNaturalLanguage(txt);
  });
}

const submitNL = () => {
  const txt = ($('#nl-input')?.value || '').trim();
  if (!txt) return;
  execNaturalLanguage(txt);
};
$('#nl-send-btn')?.addEventListener('click', submitNL);
$('#nl-input')?.addEventListener('keydown', (ev) => {
  if (ev.key === 'Enter') { ev.preventDefault(); submitNL(); }
});

// Tab 1 Joint & Body Sliders + Bottom Dock Explode/Clipping Controls
$('#slider-left-grip')?.addEventListener('input', (e) => setPincerGrip('left', Number(e.target.value) / 100));
$('#slider-right-grip')?.addEventListener('input', (e) => setPincerGrip('right', Number(e.target.value) / 100));
$('#slider-carapace')?.addEventListener('input', (e) => {
  state.aux.carapace_open = Number(e.target.value) / 100;
  state.updated_by = 'user_ui';
  state.revision += 1;
  applyStateToRig();
  syncSlidersFromState();
});

const applyWholeSliders = () => {
  state.gait_active = false;
  state.stinger_world_lock = false;
  state.wb.body_y = Number($('#slider-wb-y').value) * MM_TO_MODEL;
  state.wb.pitch = Number($('#slider-wb-pitch').value) * DEG;
  state.wb.roll = Number($('#slider-wb-roll').value) * DEG;
  for (const lm of LEG_META) {
    const footL = worldToBodyLocal(state.groundedFeetWorld[lm.id], state.wb);
    const sol = solveLegIK(lm, footL);
    state.joints[`${lm.id}_coxa_yaw`] = sol.coxa_yaw;
    state.joints[`${lm.id}_femur_pitch`] = sol.femur_pitch;
    state.joints[`${lm.id}_tibia_pitch`] = sol.tibia_pitch;
  }
  state.updated_by = 'user_ui';
  state.revision += 1;
  applyStateToRig();
  syncSlidersFromState();
  renderTelemetryHud();
};
$('#slider-wb-y')?.addEventListener('input', applyWholeSliders);
$('#slider-wb-pitch')?.addEventListener('input', applyWholeSliders);
$('#slider-wb-roll')?.addEventListener('input', applyWholeSliders);

$('#slider-explode')?.addEventListener('input', (e) => setExplode(Number(e.target.value) / 100));
$('#btn-explode-restore')?.addEventListener('click', () => {
  setExplode(0);
  setMode('drag_part_ik');
});

for (const btn of $$('[data-clip-axis]')) {
  btn.addEventListener('click', () => {
    const ax = btn.dataset.clipAxis;
    if (ax === 'off') state.section_bar_open = false;
    setClipPlane(ax, state.clip.ratio, state.clip.flip);
  });
}
$('#slider-clip-pos')?.addEventListener('input', (e) => {
  setClipPlane(state.clip.axis, Number(e.target.value) / 100, state.clip.flip);
});
$('#btn-clip-flip')?.addEventListener('click', () => {
  setClipPlane(state.clip.axis, state.clip.ratio, !state.clip.flip);
});

for (const btn of $$('[data-cam]')) btn.addEventListener('click', () => setCameraPreset(btn.dataset.cam));

window.addEventListener('keydown', (ev) => {
  const active = document.activeElement;
  if (active === $('#nl-input') || active === $('#bom-search') || active === $('#part-search')) return;
  if (ev.key === '1') setMode('orbit');
  else if (ev.key === '2') setMode('drag_whole');
  else if (ev.key === '3') setMode('drag_part_ik');
  else if (ev.key === '4') setMode('explode');
  else if (ev.key === '5') setMode('section');
  else if (ev.key === '6') setMode('avatar');
  else if (ev.key === 'r' || ev.key === 'R') resetPose();
  else if (ev.key === 'Escape' && simCtrl) simCtrl.openG19Modal(false);
});

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(window.innerWidth, window.innerHeight, false);
});

// --- 16. Expose Complete Standardized window.CANTUS_ENG v2.0 API ---
let resolveReady;
const readyPromise = new Promise((res) => { resolveReady = res; });

window.CANTUS_ENG = {
  ready: readyPromise,

  // Canonical R2 Standard API Names (mandatory)
  execNaturalLanguage,
  getLiveState,

  // Full Legacy Compatibility Aliases
  runCommand: execNaturalLanguage,
  execNL: execNaturalLanguage,
  executeNL: execNaturalLanguage,
  getState: getLiveState,

  // Unified 5-Zone & 4-Tab Controls
  setTab,
  setModule,
  toggleDrawer,
  setMode,
  dragEndEffector(eeName, worldPosThreeJS) {
    const arr = Array.isArray(worldPosThreeJS)
      ? worldPosThreeJS
      : [worldPosThreeJS.x, worldPosThreeJS.y, worldPosThreeJS.z];
    solveEndEffectorDrag(eeName, arr, 'user_drag');
    renderer.render(scene, camera);
    return getLiveState();
  },
  setPincerGrip,
  setExplode,
  setClipPlane,
  toggleAvatar,
  toggleTelemetry,
  toggleFEA,
  selectPart,
  resetPose,
  setCameraPreset,

  // Tab 2: Online Parametric 3D CAD Modeling API
  setParametricParams(partial) {
    if (!paramCtrl) return null;
    const res = paramCtrl.setParams(partial);
    renderer.render(scene, camera);
    return res;
  },
  getParametricParams() {
    return paramCtrl ? paramCtrl.getSummary() : null;
  },
  resetParametricParams() {
    if (!paramCtrl) return null;
    const res = paramCtrl.reset();
    renderer.render(scene, camera);
    return res;
  },

  // Tab 3: Multi-Physics Simulation Workbench API
  setSimParams(params) {
    if (!simCtrl) return null;
    const res = simCtrl.setParams(params);
    applyStateToRig();
    renderer.render(scene, camera);
    return res;
  },
  simPlay(bool) {
    if (!simCtrl) return false;
    simCtrl.setPlaying(bool);
    return simCtrl.playing;
  },
  simReset() {
    if (!simCtrl) return null;
    simCtrl.reset();
    applyStateToRig();
    renderer.render(scene, camera);
    return simCtrl.getSummary();
  },
  openG19Modal(bool) {
    if (simCtrl) simCtrl.openG19Modal(bool);
    return !$('#g19-modal')?.classList.contains('hidden');
  },

  // Tab 4: Manufacturing & Downloads API
  setMfgView(viewName) {
    if (!mfgCtrl) return null;
    if (state.active_tab !== 'manufacturing') setTab('manufacturing');
    const res = mfgCtrl.setView(viewName);
    applyStateToRig();
    renderer.render(scene, camera);
    return res;
  },
  setAssemblyStep(step) {
    if (!mfgCtrl) return null;
    if (state.active_tab !== 'manufacturing') setTab('manufacturing');
    if (mfgCtrl.activeView !== 'assembly') mfgCtrl.setView('assembly');
    const s = mfgCtrl.setAssemblyStep(step);
    applyStateToRig();
    renderer.render(scene, camera);
    return s;
  },
  setSliceLayer(plateIdx, layerIdx) {
    if (!mfgCtrl) return null;
    if (state.active_tab !== 'manufacturing') setTab('manufacturing');
    if (mfgCtrl.activeView !== 'print_slice') mfgCtrl.setView('print_slice');
    const r = mfgCtrl.setSliceLayer(plateIdx, layerIdx);
    renderer.render(scene, camera);
    return r;
  },
  cncPlay(bool) {
    if (!mfgCtrl) return false;
    if (state.active_tab !== 'manufacturing') setTab('manufacturing');
    if (mfgCtrl.activeView !== 'cnc_cam') mfgCtrl.setView('cnc_cam');
    mfgCtrl.setCncPlaying(bool);
    return mfgCtrl.cncPlaying;
  },
  setCleanCapture,
  reloadBundles: async () => {
    const [simOk, mfgOk] = await Promise.all([
      simCtrl ? simCtrl.loadBundle() : false,
      mfgCtrl ? mfgCtrl.loadBundle() : false,
    ]);
    return { sim_bundle: simOk, mfg_bundle: mfgOk };
  },
  tickNow(steps = 1, dt = 0.04) {
    const n = Math.max(1, Math.min(120, Number(steps) || 1));
    const stepDt = Math.max(0.005, Math.min(0.1, Number(dt) || 0.04));
    for (let i = 0; i < n; i++) {
      if (rig.loaded) {
        stepAnimations(stepDt);
        applyStateToRig();
      }
      controls.update();
      enforceCameraBounds();
    }
    renderer.render(scene, camera);
    renderTelemetryHud();
    return getLiveState();
  },
  getCapabilities() {
    return {
      version: '2.0.0',
      slug: 'sk9-2117570805',
      title: 'SK-9 仿生机械蝎 · 38-DoF',
      design_system: 'cantus-eng-workbench-v2.0',
      tabs: ['control', 'parametric', 'simulation', 'manufacturing'],
      modules: ['A', 'P', 'C', 'D'],
      active_dof: 38,
      total_mass_kg: 3.45,
      features: [
        'unified_5zone_workbench_v2', 'multi_limb_ik_drag', 'whole_body_6dof',
        'exploded_view', 'realtime_clipping_plane', 'avatar_skeleton_capsules',
        'nl_console_execNaturalLanguage_getLiveState', 'online_parametric_3d_cad',
        'mujoco_calculix_multiphysics_workbench', 'g19_claim_audit_modal',
        'assembly_8step_3d', 'prusaslicer_layer_preview_3d', 'cnc_3axis_cam_3d_g17',
        'bom_mass_reconciliation_downloads', 'clean_capture_mode',
      ],
      sim_bundle_loaded: Boolean(simCtrl?.bundleLoaded),
      mfg_bundle_loaded: Boolean(mfgCtrl?.bundleLoaded),
    };
  },
};

// --- 17. Render Loop & Boot ---
let lastFrameMs = performance.now();
let hudTickAccum = 0;

function animate(now) {
  requestAnimationFrame(animate);
  const dt = clamp((now - lastFrameMs) * 0.001, 0.001, 0.06);
  lastFrameMs = now;
  state.fps = state.fps * 0.9 + (1 / dt) * 0.1;

  if (rig.loaded) {
    stepAnimations(dt);
    applyStateToRig();
  }

  controls.update();
  enforceCameraBounds();
  renderer.render(scene, camera);

  hudTickAccum += dt;
  if (hudTickAccum >= 0.08) {
    hudTickAccum = 0;
    renderTelemetryHud();
  }
}

async function boot() {
  initTelemetryVisuals();
  initDragHandles();
  initAvatarSkeleton();

  // Enforce Design System v2.0 Zone [5]: collapsed by default on mobile (<= 820px), open on desktop
  toggleDrawer(window.innerWidth > 820);
  syncDockButtons();

  paramCtrl = new ParametricPanelController({
    setCameraPreset,
    setClipPlane,
    onParametricChanged(_params, _metrics, info) {
      if (rig.loaded) {
        paramCtrl.applyToRig(rig, { reSolveLegs: Boolean(info?.stanceChanged), state });
        state.updated_by = 'parametric_cad';
        state.revision += 1;
        applyStateToRig();
        renderTelemetryHud();
        updateTopbarKPIs();
      }
    },
  });

  simCtrl = new SimPanelController({
    feaGroup,
    pointSpriteTex,
    onApplySimPose(joints, wb, aux) {
      state.joints = { ...state.joints, ...joints };
      state.wb = { ...state.wb, ...wb };
      state.aux = { ...state.aux, ...aux };
      state.updated_by = 'sim_playback';
      applyStateToRig();
    },
    onToggleFEA(bool) {
      state.show_fea_overlay = !!bool;
      $('#btn-fea')?.classList.toggle('layer-on', state.show_fea_overlay);
      feaGroup.visible = state.show_fea_overlay && state.scene_mode === 'robot';
    },
    onToggleTelemetry(bool) {
      state.show_telemetry_overlay = !!bool;
      $('#btn-telemetry')?.classList.toggle('layer-on', state.show_telemetry_overlay);
      if (state.telemetry) updateTelemetryVisuals(state.telemetry);
    },
    onMetricsUpdated() {
      updateTopbarKPIs();
    },
    getActiveModule: () => state.active_module,
  });

  mfgCtrl = new MfgPanelController({
    scene,
    rig,
    busGroup,
    onSceneModeChange(mode) {
      const changed = state.scene_mode !== mode;
      state.scene_mode = mode;
      if (rig.sceneRoot) rig.sceneRoot.visible = mode === 'robot';
      clipGuideGroup.visible = mode === 'robot' && state.clip.axis !== 'off' && !state.clean_capture;
      if (changed) {
        if (mode === 'print_slice') setCameraPreset('slice');
        else if (mode === 'cnc_cam') setCameraPreset('cnc');
        else setCameraPreset('default');
      }
    },
    getActiveModule: () => state.active_module,
  });

  const urlParams = new URLSearchParams(window.location.search);
  const startClean = urlParams.get('clean') === '1' || urlParams.get('clean') === 'true';
  if (startClean) {
    state.clean_capture = true;
    document.body.classList.add('clean-capture');
  }

  setCameraPreset('default');

  try {
    await loadSK9Model();
    syncSlidersFromState();
    renderTelemetryHud();
    updateTopbarKPIs();

    await Promise.all([simCtrl.loadBundle(), mfgCtrl.loadBundle()]);

    if (startClean) setCleanCapture(true);
    renderer.render(scene, camera);
    $('#boot-overlay')?.classList.add('hidden');
    resolveReady(getLiveState());
  } catch (err) {
    console.error('[SK-9 Platform] Boot failed:', err);
    if ($('#boot-status')) $('#boot-status').textContent = `加载失败: ${err.message}`;
  }
  requestAnimationFrame(animate);
  setInterval(() => {
    const now = performance.now();
    if (now - lastFrameMs < 160) return;
    const dt = clamp((now - lastFrameMs) * 0.001, 0.016, 0.08);
    lastFrameMs = now;
    if (rig.loaded) {
      stepAnimations(dt);
      applyStateToRig();
    }
    controls.update();
    enforceCameraBounds();
    renderer.render(scene, camera);
    renderTelemetryHud();
  }, 80);
}

boot();
