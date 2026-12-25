// Odonata 07 — Pure-Static Interactive Engineering & Simulation Platform (SOP v1.1)
// Integrates 4 Modules (A Live Model | B Avatar & NL | C Multiphysics Sim | D Mfg & Assembly)
// with zero external CDN dependencies, 100% relative paths, VQA-01/02/03/04 compliance,
// draggable 3D cross-section clipping plane, and complete window.CANTUS_ENG API.

import { T, PI, TAU, V, v } from './model/kit.js';
import { OrbitControls } from './vendor/OrbitControls.js';
import { RoomEnvironment } from './vendor/RoomEnvironment.js';
import {
  createOdonataRig, WING_IDS, ABDOMEN_IDS, LIMITS, clamp, RAD2DEG
} from './mech_rig.js?v=20261225';
import { compileNaturalLanguage, BENCHMARK_PROMPTS } from './nl_compiler.js?v=20261225';
import { SimWorkbenchEngine } from './sim_engine.js?v=20261225';
import { MfgCenterEngine, ASSEMBLY_STAGES } from './mfg_viewer.js?v=20261225';

const $ = id => document.getElementById(id);
const deepClone = obj => JSON.parse(JSON.stringify(obj));
const lerp = (a, b, t) => a + (b - a) * t;
const minJerk = u => {
  const c = clamp(u, 0, 1);
  return c * c * c * (10 + c * (-15 + 6 * c));
};

// ---------------- 0. Clean Mode (?clean=1) ----------------
const urlParams = new URLSearchParams(window.location.search);
const isCleanMode = urlParams.get('clean') === '1';
if (isCleanMode) {
  document.body.classList.add('clean-mode');
}

// ---------------- 1. WebGL2 Renderer, Local Clipping, Studio Lighting & Floor ----------------
const stageEl = $('stage');
const renderer = new T.WebGLRenderer({
  alpha: true,
  antialias: true,
  preserveDrawingBuffer: false,
  powerPreference: 'high-performance'
});
renderer.setPixelRatio(1);
renderer.toneMapping = T.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.04;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = T.PCFSoftShadowMap;
renderer.shadowMap.autoUpdate = false;
renderer.shadowMap.needsUpdate = true;
// Enable draggable 3D cross-section clipping plane (Module A v1.1)
renderer.localClippingEnabled = true;
stageEl.appendChild(renderer.domElement);

const scene = new T.Scene();
const camera = new T.PerspectiveCamera(34, window.innerWidth / Math.max(1, window.innerHeight), 0.12, 165);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.10;
// VQA-03: Strict camera boundary limits
controls.minDistance = 1.6;
controls.maxDistance = 38.0;
controls.minPolarAngle = 0.06;
controls.maxPolarAngle = Math.PI * 0.482;
controls.zoomToCursor = true;

const pmrem = new T.PMREMGenerator(renderer);
const roomEnv = new RoomEnvironment();
scene.environment = pmrem.fromScene(roomEnv, 0.036).texture;
scene.environmentIntensity = 0.85;
roomEnv.dispose();
pmrem.dispose();

const keyLight = new T.DirectionalLight(0xfff6ea, 2.14);
keyLight.position.set(-5, 9, 6);
keyLight.castShadow = true;
keyLight.shadow.mapSize.set(2048, 2048);
Object.assign(keyLight.shadow.camera, { left: -7, right: 7, top: 7, bottom: -7, near: 0.2, far: 28 });
keyLight.shadow.camera.updateProjectionMatrix();
keyLight.shadow.normalBias = 0.009;
keyLight.shadow.bias = -0.0001;

const rimLight = new T.DirectionalLight(0xedfaff, 1.6);
rimLight.position.set(3, 4, -5);
const hemiLight = new T.HemisphereLight(0xfafffd, 0xe8efe9, 0.57);
scene.add(keyLight, rimLight, hemiLight);

const FLOOR_Y = -3.75;
function buildStudioFloor() {
  const floorGroup = new T.Group();
  floorGroup.name = 'Studio_Floor';

  const gCvs = document.createElement('canvas');
  gCvs.width = gCvs.height = 1024;
  const gctx = gCvs.getContext('2d');
  gctx.clearRect(0, 0, 1024, 1024);

  gctx.strokeStyle = 'rgba(24, 62, 47, 0.09)';
  gctx.lineWidth = 1.25;
  for (let i = 0; i <= 1024; i += 64) {
    gctx.beginPath(); gctx.moveTo(i, 0); gctx.lineTo(i, 1024); gctx.stroke();
    gctx.beginPath(); gctx.moveTo(0, i); gctx.lineTo(1024, i); gctx.stroke();
  }
  gctx.strokeStyle = 'rgba(10, 147, 89, 0.16)';
  gctx.lineWidth = 2;
  for (const r of [140, 280, 420]) {
    gctx.beginPath(); gctx.arc(512, 512, r, 0, TAU); gctx.stroke();
  }
  gctx.globalCompositeOperation = 'destination-in';
  const mask = gctx.createRadialGradient(512, 512, 60, 512, 512, 500);
  mask.addColorStop(0, 'rgba(255,255,255,1)');
  mask.addColorStop(0.62, 'rgba(255,255,255,0.62)');
  mask.addColorStop(1, 'rgba(255,255,255,0)');
  gctx.fillStyle = mask;
  gctx.fillRect(0, 0, 1024, 1024);

  const gridTex = new T.CanvasTexture(gCvs);
  gridTex.anisotropy = 4;
  const gridPlane = new T.Mesh(
    new T.PlaneGeometry(34, 34),
    new T.MeshBasicMaterial({ map: gridTex, transparent: true, depthWrite: false })
  );
  gridPlane.rotation.x = -PI / 2;
  gridPlane.position.y = FLOOR_Y;
  gridPlane.raycast = () => {};
  floorGroup.add(gridPlane);

  const sCvs = document.createElement('canvas');
  sCvs.width = sCvs.height = 128;
  const sctx = sCvs.getContext('2d');
  const sGrad = sctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  sGrad.addColorStop(0, 'rgba(16, 36, 28, 0.92)');
  sGrad.addColorStop(0.55, 'rgba(16, 36, 28, 0.34)');
  sGrad.addColorStop(1, 'rgba(16, 36, 28, 0)');
  sctx.fillStyle = sGrad;
  sctx.fillRect(0, 0, 128, 128);
  const sTex = new T.CanvasTexture(sCvs);

  const shadows = [];
  const addShadow = (x, z, w, l, opa) => {
    const m = new T.MeshBasicMaterial({ map: sTex, transparent: true, opacity: opa, depthWrite: false });
    const p = new T.Mesh(new T.PlaneGeometry(w, l), m);
    p.rotation.x = -PI / 2;
    p.position.set(x, FLOOR_Y + 0.02, z);
    p.userData.baseOpa = opa;
    p.raycast = () => {};
    floorGroup.add(p);
    shadows.push(p);
  };
  addShadow(0, -0.54, 5.1, 9.4, 0.145);
  addShadow(0, 1.61, 2.8, 3.1, 0.085);
  for (const s of [-1, 1]) {
    for (const z of [2.0, -1.44, -2.8]) addShadow(s * 1.15, z, 1.38, 1.04, 0.105);
  }
  scene.add(floorGroup);
  return { floorGroup, shadows };
}
const studioFloor = buildStudioFloor();

// ---------------- 2. Build Rig, Simulation Engine & Manufacturing Engine ----------------
const rig = createOdonataRig();
scene.add(rig.vehicleRoot, rig.worldHelpers);

const simEngine = new SimWorkbenchEngine();
const mfgEngine = new MfgCenterEngine(scene, FLOOR_Y);

// ---------------- 3. VQA-02 Edge-Only Wireframe Selection Outline (Zero Material Recoloring!) ----------------
const edgeGeoCache = new WeakMap();
const hoverEdgeMat = new T.LineBasicMaterial({ color: 0x00c27a, transparent: true, opacity: 0.72 });
const selectEdgeMat = new T.LineBasicMaterial({ color: 0x00e68a, transparent: true, opacity: 0.96 });
const asmEdgeMat = new T.LineBasicMaterial({ color: 0x00e68a, transparent: true, opacity: 0.85 });

let hoveredMesh = null;
let selectedMesh = null;
let hoverOutlineObj = null;
let selectOutlineObj = null;
let asmOutlineObjs = [];

function getCachedEdges(geometry) {
  let eg = edgeGeoCache.get(geometry);
  if (!eg) {
    const vCount = geometry.attributes?.position?.count || 0;
    const threshold = vCount > 5000 ? 40 : 24;
    eg = new T.EdgesGeometry(geometry, threshold);
    edgeGeoCache.set(geometry, eg);
  }
  return eg;
}

function detachOutline(obj) {
  if (obj && obj.parent) obj.parent.remove(obj);
}

function attachOutline(targetMesh, mat) {
  if (!targetMesh || !targetMesh.geometry) return null;
  const eg = getCachedEdges(targetMesh.geometry);
  const lines = new T.LineSegments(eg, mat);
  lines.name = '__CantusEdgeOutline';
  lines.scale.setScalar(1.003);
  lines.renderOrder = 22;
  lines.raycast = () => {};
  lines.userData.isOutlineHelper = true;
  targetMesh.add(lines);
  return lines;
}

function clearAsmOutlines() {
  for (const o of asmOutlineObjs) detachOutline(o);
  asmOutlineObjs = [];
}

function highlightAssemblyStage(stageInt) {
  clearAsmOutlines();
  if (!stageInt || stageInt < 1 || stageInt > 8) return;
  const list = rig.getAssemblyStageMeshes(stageInt);
  // Highlight up to 24 principal meshes in the entering stage for crisp 60fps edge callout
  const stride = Math.max(1, Math.floor(list.length / 24));
  for (let i = 0; i < list.length; i += stride) {
    const line = attachOutline(list[i], asmEdgeMat);
    if (line) asmOutlineObjs.push(line);
  }
}

function setHoverMesh(m) {
  if (m === hoveredMesh) return;
  detachOutline(hoverOutlineObj);
  hoverOutlineObj = null;
  hoveredMesh = m;
  if (hoveredMesh && hoveredMesh !== selectedMesh) {
    hoverOutlineObj = attachOutline(hoveredMesh, hoverEdgeMat);
  }
}

function setSelectedMesh(m) {
  if (m === selectedMesh) return;
  detachOutline(selectOutlineObj);
  selectOutlineObj = null;
  selectedMesh = m;
  if (selectedMesh) {
    if (selectedMesh === hoveredMesh) {
      detachOutline(hoverOutlineObj);
      hoverOutlineObj = null;
    }
    selectOutlineObj = attachOutline(selectedMesh, selectEdgeMat);
    live_state.selected_part_id = selectedMesh.name || selectedMesh.userData.wingId || selectedMesh.userData.abdomenSeg || 'part';
  } else {
    live_state.selected_part_id = null;
  }
  updateCalloutUI();
}

// ---------------- 4. Authoritative live_state & Min-Jerk Engine ----------------
function makeDefaultState() {
  return {
    revision: 1,
    updated_by: 'init',
    active_module: 'model', // 'model' | 'avatar' | 'sim' | 'mfg'
    interaction_mode: 'orbit',
    mfg_view: 'assembly',   // 'assembly' | 'slicer' | 'cnc' | 'bom'
    assembly_step: 8,
    assembly_playing: false,
    section_plane: { axis: 'off', pos: 0.05 },
    freq_hz: 0.0,
    phase_deg: 180,
    flying: false,
    stroke_amp_deg: 38,
    mean_aoa_deg: 16,
    sim_params: {
      freq_hz: 20.0,
      phase_deg: 180,
      v_fwd_ms: 0.0,
      load_factor: 1.0
    },
    sim_chart_tab: 'phase',
    wing_angles: {
      LF: { flap_deg: 14, pitch_deg: -10, sweep_deg: 0, live_flap_deg: 14, live_pitch_deg: -10 },
      RF: { flap_deg: 14, pitch_deg: -10, sweep_deg: 0, live_flap_deg: 14, live_pitch_deg: -10 },
      LR: { flap_deg: -6, pitch_deg: -6, sweep_deg: 0, live_flap_deg: -6, live_pitch_deg: -6 },
      RR: { flap_deg: -6, pitch_deg: -6, sweep_deg: 0, live_flap_deg: -6, live_pitch_deg: -6 }
    },
    abdomen_angles: {
      seg1: { pitch_deg: 0, yaw_deg: 0 },
      seg2: { pitch_deg: 0, yaw_deg: 0 },
      seg3: { pitch_deg: 0, yaw_deg: 0 }
    },
    whole_body_transform: {
      position: [0, 0, 0],
      rotation_deg: { pitch: 0, roll: 0, yaw: 0 }
    },
    exploded_ratio: 0,
    explode_scope: 'all',
    overlays: {
      show_avatar_skeleton: false,
      show_collision_proxy: false,
      show_aero_vectors: false,
      show_fea_stress: false,
      show_cp_pressure: false,
      show_stability_6dof: false,
      avatar: false,
      collision: false,
      aero: false,
      fea: false,
      cp: false,
      stability: false
    },
    telemetry: {
      inst_lift_N: 0,
      cycle_avg_lift_N: 1.038,
      lwr: 1.67,
      mass_g: 64.70,
      cg_trim_offset_mm: 0,
      cg_xyz_mm: [0, 1.4, -4.2],
      peak_stress_mpa: 168.2,
      safety_factor: 2.71,
      tip_deflection_mm: 17.2,
      first_modal_freq_hz: 100.0
    },
    selected_part_id: null
  };
}

let live_state = makeDefaultState();
let renderPose = deepClone(live_state);
let activeTransition = null;
let cameraAnim = null;
let simPhaseRad = 0;
let asmFloatProgress = 8.0;
let lastAsmStageHighlighted = 0;
let bomFilterCat = 'all';
let bomFilterQuery = '';
let lastSimEval = simEngine.evaluate(live_state.sim_params);

function syncOverlayAliases() {
  const ov = live_state.overlays;
  ov.avatar = ov.show_avatar_skeleton;
  ov.collision = ov.show_collision_proxy;
  ov.aero = ov.show_aero_vectors;
  ov.fea = ov.show_fea_stress;
  ov.cp = ov.show_cp_pressure;
  ov.stability = ov.show_stability_6dof;

  rig.setAvatarVisible(ov.show_avatar_skeleton);
  rig.setCollisionVisible(ov.show_collision_proxy);
  rig.setAeroVisible(ov.show_aero_vectors);
  rig.setFeaStressVisible(ov.show_fea_stress);
  rig.setCpOverlayVisible(ov.show_cp_pressure);
  rig.setStabilityVisible(ov.show_stability_6dof);

  const showLegend = ov.show_fea_stress && !(live_state.active_module === 'mfg' && (live_state.mfg_view === 'slicer' || live_state.mfg_view === 'cnc'));
  $('fea-legend').hidden = !showLegend;

  document.querySelectorAll('[data-overlay]').forEach(btn => {
    const k = btn.dataset.overlay;
    btn.classList.toggle('on', !!ov[k]);
  });
}

function startPoseTransition(fromSnapshot, toSnapshot, durationMs = 750) {
  if (durationMs <= 16) {
    renderPose = deepClone(toSnapshot);
    activeTransition = null;
    return;
  }
  activeTransition = {
    startMs: performance.now(),
    durationMs: Math.max(120, durationMs),
    from: deepClone(fromSnapshot),
    to: deepClone(toSnapshot)
  };
}

function interpolatePose(from, to, u) {
  const s = minJerk(u);
  renderPose.freq_hz = lerp(from.freq_hz, to.freq_hz, s);
  renderPose.phase_deg = lerp(from.phase_deg, to.phase_deg, s);
  renderPose.stroke_amp_deg = lerp(from.stroke_amp_deg, to.stroke_amp_deg, s);
  renderPose.mean_aoa_deg = lerp(from.mean_aoa_deg, to.mean_aoa_deg, s);
  renderPose.flying = to.flying;
  renderPose.exploded_ratio = lerp(from.exploded_ratio, to.exploded_ratio, s);
  renderPose.explode_scope = to.explode_scope;

  for (const id of WING_IDS) {
    renderPose.wing_angles[id].flap_deg = lerp(from.wing_angles[id].flap_deg, to.wing_angles[id].flap_deg, s);
    renderPose.wing_angles[id].pitch_deg = lerp(from.wing_angles[id].pitch_deg, to.wing_angles[id].pitch_deg, s);
    renderPose.wing_angles[id].sweep_deg = lerp(from.wing_angles[id].sweep_deg, to.wing_angles[id].sweep_deg, s);
  }
  for (const seg of ABDOMEN_IDS) {
    renderPose.abdomen_angles[seg].pitch_deg = lerp(from.abdomen_angles[seg].pitch_deg, to.abdomen_angles[seg].pitch_deg, s);
    renderPose.abdomen_angles[seg].yaw_deg = lerp(from.abdomen_angles[seg].yaw_deg, to.abdomen_angles[seg].yaw_deg, s);
  }
  for (let i = 0; i < 3; i++) {
    renderPose.whole_body_transform.position[i] = lerp(from.whole_body_transform.position[i], to.whole_body_transform.position[i], s);
  }
  renderPose.whole_body_transform.rotation_deg.pitch = lerp(from.whole_body_transform.rotation_deg.pitch, to.whole_body_transform.rotation_deg.pitch, s);
  renderPose.whole_body_transform.rotation_deg.roll = lerp(from.whole_body_transform.rotation_deg.roll, to.whole_body_transform.rotation_deg.roll, s);
  renderPose.whole_body_transform.rotation_deg.yaw = lerp(from.whole_body_transform.rotation_deg.yaw, to.whole_body_transform.rotation_deg.yaw, s);
}

function freezeVisualPoseForDrag() {
  if (activeTransition) {
    activeTransition = null;
    live_state.whole_body_transform = deepClone(renderPose.whole_body_transform);
    live_state.abdomen_angles = deepClone(renderPose.abdomen_angles);
    live_state.exploded_ratio = renderPose.exploded_ratio;
    for (const id of WING_IDS) {
      live_state.wing_angles[id].flap_deg = renderPose.wing_angles[id].flap_deg;
      live_state.wing_angles[id].pitch_deg = renderPose.wing_angles[id].pitch_deg;
      live_state.wing_angles[id].sweep_deg = renderPose.wing_angles[id].sweep_deg;
    }
  }
  if (live_state.flying) {
    for (const id of WING_IDS) {
      const lf = renderPose.wing_angles[id].live_flap_deg ?? live_state.wing_angles[id].flap_deg;
      const lp = renderPose.wing_angles[id].live_pitch_deg ?? live_state.wing_angles[id].pitch_deg;
      live_state.wing_angles[id].flap_deg = clamp(lf, ...LIMITS.flap_deg);
      live_state.wing_angles[id].pitch_deg = clamp(lp, ...LIMITS.pitch_deg);
      renderPose.wing_angles[id].flap_deg = live_state.wing_angles[id].flap_deg;
      renderPose.wing_angles[id].pitch_deg = live_state.wing_angles[id].pitch_deg;
    }
    live_state.flying = false;
    live_state.freq_hz = 0;
    renderPose.flying = false;
    renderPose.freq_hz = 0;
  }
}

function commitMutation(updatedBy = 'ui_control') {
  live_state.revision += 1;
  live_state.updated_by = updatedBy;
  syncControlsToUI();
}

// ---------------- 5. Camera Presets & Strict VQA-03 Bounds ----------------
const CAMERA_PRESETS = {
  hero:     { dir: [-13.0, 5.2, 10.6], target: [0, -0.35, -0.75], dist: 19.6 },
  thorax:   { dir: [-5.6, 3.8, 4.6],   target: [0, 0.14, -0.18],  dist: 4.8 },
  wing_top: { dir: [-2.0, 16.5, 5.2],  target: [0, 0.05, -0.45],  dist: 19.2 },
  tail:     { dir: [-8.5, 2.3, -3.2],  target: [0, -0.35, -2.55], dist: 6.8 },
  front:    { dir: [-3.4, 1.8, 9.2],   target: [0, 0.08, 2.02],   dist: 5.4 },
  slicer:   { dir: [-8.5, 11.2, 10.8], target: [0, -2.2, 0.0],    dist: 19.5 },
  cnc:      { dir: [-6.5, 9.4, 9.8],   target: [0, -2.6, 0.0],    dist: 15.8 }
};

function enforceCameraBounds() {
  controls.target.x = clamp(controls.target.x, -10, 10);
  controls.target.y = clamp(controls.target.y, -3.0, 4.5);
  controls.target.z = clamp(controls.target.z, -10, 10);
  if (camera.position.y < FLOOR_Y + 0.35) {
    camera.position.y = FLOOR_Y + 0.35;
  }
  const dist = camera.position.distanceTo(controls.target);
  if (dist < controls.minDistance || dist > controls.maxDistance) {
    const dir = camera.position.clone().sub(controls.target).normalize();
    camera.position.copy(controls.target).addScaledVector(dir, clamp(dist, controls.minDistance, controls.maxDistance));
  }
}

controls.addEventListener('change', enforceCameraBounds);
controls.addEventListener('start', () => { cameraAnim = null; });

function setCameraPreset(name = 'hero', instant = false) {
  const preset = CAMERA_PRESETS[name] || CAMERA_PRESETS.hero;
  const aspect = camera.aspect || 1;
  const portraitScale = aspect < 0.9 ? clamp(1.22 / Math.max(0.45, aspect), 1.0, 1.85) : 1.0;
  const dist = clamp(preset.dist * portraitScale, controls.minDistance, controls.maxDistance);
  const target = v(preset.target);
  target.y = clamp(target.y, -3.0, 4.5);
  const pos = target.clone().addScaledVector(v(preset.dir).normalize(), dist);
  if (pos.y < FLOOR_Y + 0.45) pos.y = FLOOR_Y + 0.45;

  document.querySelectorAll('[data-cam]').forEach(b => b.classList.toggle('on', b.dataset.cam === name));

  if (instant) {
    cameraAnim = null;
    camera.position.copy(pos);
    controls.target.copy(target);
    controls.update();
    enforceCameraBounds();
  } else {
    cameraAnim = {
      startMs: performance.now(),
      durationMs: 680,
      fromPos: camera.position.clone(),
      toPos: pos,
      fromTarget: controls.target.clone(),
      toTarget: target
    };
  }
}

// ---------------- 6. Module, Section Plane, Sim & Mfg Controllers ----------------
function setSectionPlane(axis = 'off', pos = null) {
  const res = rig.setSectionPlane(axis, pos);
  live_state.section_plane = { ...res };
  commitMutation('ui_control');
  return res;
}

function setSimParams(patch = {}, opts = {}) {
  const sp = live_state.sim_params;
  if (typeof patch.freq_hz === 'number') sp.freq_hz = clamp(patch.freq_hz, 15, 24);
  if (typeof patch.phase_deg === 'number') sp.phase_deg = ((patch.phase_deg % 360) + 360) % 360;
  if (typeof patch.v_fwd_ms === 'number') sp.v_fwd_ms = clamp(patch.v_fwd_ms, 0, 4.5);
  if (typeof patch.load_factor === 'number') sp.load_factor = clamp(patch.load_factor, 0.5, 1.5);

  lastSimEval = simEngine.evaluate(sp);
  // Sync live dragonfly motion with simulation workbench parameters
  if (opts.syncRig !== false) {
    live_state.freq_hz = sp.freq_hz;
    live_state.phase_deg = sp.phase_deg;
    live_state.flying = true;
    live_state.whole_body_transform.rotation_deg.pitch = lastSimEval.body_pitch_deg;
    renderPose.freq_hz = sp.freq_hz;
    renderPose.phase_deg = sp.phase_deg;
    renderPose.flying = true;
    renderPose.whole_body_transform.rotation_deg.pitch = lastSimEval.body_pitch_deg;
  }

  live_state.telemetry.cycle_avg_lift_N = +lastSimEval.avg_lift_n.toFixed(3);
  live_state.telemetry.lwr = +lastSimEval.lwr.toFixed(2);
  live_state.telemetry.peak_stress_mpa = +lastSimEval.peak_stress_mpa.toFixed(1);
  live_state.telemetry.safety_factor = +lastSimEval.safety_factor.toFixed(2);
  live_state.telemetry.tip_deflection_mm = +lastSimEval.tip_deflection_mm.toFixed(2);
  live_state.telemetry.overload = Boolean(lastSimEval.overload);
  commitMutation(opts.updatedBy || 'sim_workbench');
  refreshSimUI();
  return deepClone(lastSimEval);
}

function refreshSimUI() {
  const sp = live_state.sim_params;
  const ev = lastSimEval;

  $('sl-sim-freq').value = sp.freq_hz;
  $('out-sim-freq').value = `${sp.freq_hz.toFixed(1)} Hz`;
  $('mob-sl-freq').value = sp.freq_hz;
  $('mob-out-freq').value = `${sp.freq_hz.toFixed(1)} Hz`;

  $('sl-sim-phase').value = Math.round(sp.phase_deg);
  $('out-sim-phase').value = `${Math.round(sp.phase_deg)}°`;
  $('mob-sl-phase').value = Math.round(sp.phase_deg);
  $('mob-out-phase').value = `${Math.round(sp.phase_deg)}°`;

  $('sl-sim-vfwd').value = sp.v_fwd_ms;
  $('out-sim-vfwd').value = `${sp.v_fwd_ms.toFixed(1)} m/s`;

  $('sl-sim-load').value = sp.load_factor;
  $('out-sim-load').value = `${sp.load_factor.toFixed(2)}×`;

  $('c-lift').textContent = `${ev.avg_lift_n.toFixed(3)}N · ${ev.lwr.toFixed(2)}×`;
  $('c-power').textContent = `${ev.net_thrust_n >= 0 ? '+' : ''}${ev.net_thrust_n.toFixed(2)}N · ${ev.aero_power_w.toFixed(1)}W`;
  $('c-stress').textContent = `${ev.peak_stress_mpa.toFixed(1)} MPa`;
  const sfEl = $('c-sf');
  sfEl.textContent = `${ev.safety_factor.toFixed(2)}×`;
  sfEl.classList.toggle('danger-txt', ev.safety_factor < 2.0);
  sfEl.classList.toggle('pass-txt', ev.safety_factor >= 2.0);

  const alertBox = $('sim-overload-alert');
  alertBox.hidden = !ev.overload;
  if (ev.overload) {
    $('sim-overload-reason').textContent = ev.overload_reasons.join(' · ');
  }

  $('btn-sim-play').textContent = live_state.flying ? '暂停' : '运行';
  $('btn-sim-play').classList.toggle('on', live_state.flying);

  if (live_state.active_module === 'sim') {
    simEngine.drawChart($('sim-chart-canvas'), live_state.sim_chart_tab, sp, ev);
  }
}

function setAssemblyStep(step, opts = {}) {
  const s = clamp(Math.round(Number(step) || 0), 0, 8);
  live_state.assembly_step = s;
  asmFloatProgress = s;
  if (!opts.keepPlaying) live_state.assembly_playing = false;

  if (live_state.active_module === 'mfg' && live_state.mfg_view === 'assembly') {
    rig.setAssemblyStage(s);
    highlightAssemblyStage(s);
    lastAsmStageHighlighted = s;
    const info = ASSEMBLY_STAGES[s] || ASSEMBLY_STAGES[8];
    if (opts.moveCamera && info.cam) setCameraPreset(info.cam);
  }
  renderAssemblyUI();
  return s;
}

function renderAssemblyUI() {
  const s = clamp(Math.round(live_state.assembly_step), 0, 8);
  const info = ASSEMBLY_STAGES[s] || ASSEMBLY_STAGES[8];
  $('sl-asm-step').value = s;
  $('out-asm-step').value = `${s} / 8`;
  $('asm-title').textContent = info.title;
  $('asm-sub').textContent = info.sub;
  $('asm-torque').textContent = info.torque;
  $('btn-asm-play').textContent = live_state.assembly_playing ? '暂停装配' : '播放装配';
  $('btn-asm-play').classList.toggle('on', live_state.assembly_playing);
  document.querySelectorAll('.asm-item').forEach(b => {
    b.classList.toggle('on', Number(b.dataset.step) === s);
  });
}

function setSlicerLayer(layer) {
  const actual = mfgEngine.setSlicerLayer(layer);
  const zMm = (actual * (mfgEngine.slicerMeta.layer_height_mm || 0.12)).toFixed(1);
  $('sl-slicer-layer').value = actual;
  $('out-slicer-layer').value = `${actual} / ${mfgEngine.slicerMeta.layer_count} 层`;
  $('out-slicer-z').textContent = `Z = ${zMm} mm`;
  return actual;
}

function setCncPart(partKey) {
  const actual = mfgEngine.setCncPart(partKey);
  const meta = mfgEngine.cncParts[actual];
  if (meta) {
    $('cnc-mat').textContent = meta.material;
    $('cnc-tool').textContent = meta.tool;
    $('cnc-rpm').textContent = `${meta.spindle_rpm}RPM · ${meta.feed_mm_min}`;
    $('cnc-time').textContent = meta.est_time;
  }
  document.querySelectorAll('.cnc-part-btn').forEach(b => b.classList.toggle('on', b.dataset.cnc === actual));
  return actual;
}

function renderBomTable() {
  const items = mfgEngine.filterBom(bomFilterCat, bomFilterQuery);
  const tbody = $('bom-tbody');
  tbody.innerHTML = '';
  for (const it of items) {
    const tr = document.createElement('tr');
    tr.innerHTML = `<td><b>${it.pn}</b><span class="bom-sub">${it.sub}</span></td><td>${it.desc}<span class="bom-sub">${it.mat} · ${it.proc}</span></td><td class="num">${it.qty}</td><td class="num"><b>${it.total_g.toFixed(2)}g</b></td>`;
    tbody.appendChild(tr);
  }
  $('bom-mass-txt').textContent = `${mfgEngine.bomData.reconciled_mass_g.toFixed(2)} g / ${mfgEngine.bomData.mass_limit_g.toFixed(1)} g`;
}

function setMfgView(view, opts = {}) {
  if (!['assembly', 'slicer', 'cnc', 'bom'].includes(view)) return live_state.mfg_view;
  live_state.mfg_view = view;

  document.querySelectorAll('.mfg-tab').forEach(b => b.classList.toggle('on', b.dataset.mfg === view));
  for (const vName of ['assembly', 'slicer', 'cnc', 'bom']) {
    const pane = $(`mfg-pane-${vName}`);
    if (pane) pane.hidden = vName !== view;
  }

  const isMfg = live_state.active_module === 'mfg';
  $('hud-left').classList.toggle('wide-bom', isMfg && view === 'bom');

  if (!isMfg) return view;

  mfgEngine.setActiveSubView(view);
  const isMachiningScene = (view === 'slicer' || view === 'cnc');
  rig.vehicleRoot.visible = !isMachiningScene;
  rig.worldHelpers.visible = !isMachiningScene;
  for (const sh of studioFloor.shadows) sh.visible = !isMachiningScene;

  if (view === 'assembly') {
    rig.setSectionPlane('off');
    rig.setAssemblyStage(asmFloatProgress);
    highlightAssemblyStage(Math.ceil(asmFloatProgress));
    renderAssemblyUI();
    if (!opts.keepCamera) setCameraPreset('hero');
  } else {
    clearAsmOutlines();
    rig.setAssemblyStage(null);
    if (view === 'slicer') {
      setSlicerLayer(mfgEngine.slicerCurrentLayer);
      if (!opts.keepCamera) setCameraPreset('slicer');
    } else if (view === 'cnc') {
      setCncPart(mfgEngine.cncActivePart);
      if (!opts.keepCamera) setCameraPreset('cnc');
    } else if (view === 'bom') {
      renderBomTable();
      if (!opts.keepCamera) setCameraPreset('hero');
    }
  }
  syncOverlayAliases();
  commitMutation(opts.updatedBy || 'ui_control');
  return view;
}

function setModule(mod, opts = {}) {
  if (!['model', 'avatar', 'sim', 'mfg'].includes(mod)) return live_state.active_module;
  const prev = live_state.active_module;
  live_state.active_module = mod;
  if (mod === 'mfg') {
    if (live_state.overlays.show_aero_vectors) setOverlay('aero', false);
    if (live_state.overlays.show_fea_stress) setOverlay('fea', false);
  }

  document.querySelectorAll('.mod-tab').forEach(b => {
    const on = b.dataset.module === mod;
    b.classList.toggle('on', on);
    b.setAttribute('aria-selected', on ? 'true' : 'false');
  });

  for (const m of ['model', 'avatar', 'sim', 'mfg']) {
    const pane = $(`pane-mod-${m}`);
    if (pane) pane.hidden = m !== mod;
  }

  // Cleanup Module D 3D overrides when leaving 'mfg'
  if (prev === 'mfg' && mod !== 'mfg') {
    live_state.assembly_playing = false;
    mfgEngine.slicerPlaying = false;
    mfgEngine.setActiveSubView('none');
    clearAsmOutlines();
    rig.setAssemblyStage(null);
    rig.vehicleRoot.visible = true;
    rig.worldHelpers.visible = true;
    for (const sh of studioFloor.shadows) sh.visible = true;
    $('hud-left').classList.remove('wide-bom');
  }

  if (mod === 'avatar') {
    if (!live_state.overlays.show_avatar_skeleton && !live_state.overlays.show_collision_proxy) {
      live_state.overlays.show_avatar_skeleton = true;
      syncOverlayAliases();
    }
  } else if (mod === 'sim') {
    lastSimEval = simEngine.evaluate(live_state.sim_params);
    if (!live_state.flying) {
      live_state.flying = true;
      live_state.freq_hz = live_state.sim_params.freq_hz;
      live_state.phase_deg = live_state.sim_params.phase_deg;
      renderPose.flying = true;
      renderPose.freq_hz = live_state.freq_hz;
      renderPose.phase_deg = live_state.phase_deg;
    }
    if (!live_state.overlays.show_aero_vectors && !live_state.overlays.show_fea_stress && !live_state.overlays.show_cp_pressure) {
      live_state.overlays.show_aero_vectors = true;
      syncOverlayAliases();
    }
    refreshSimUI();
  } else if (mod === 'mfg') {
    setMfgView(opts.mfg_view || live_state.mfg_view, { keepCamera: opts.keepCamera, updatedBy: opts.updatedBy });
    return mod;
  }

  commitMutation(opts.updatedBy || 'ui_control');
  return mod;
}

// ---------------- 7. ControlSignal Executor & NL Command Bridge ----------------
function applyControlSignal(cmd, opts = {}) {
  if (!cmd || typeof cmd !== 'object') {
    return { ok: false, error: '无效控制指令', live_state: deepClone(live_state) };
  }

  const fromSnap = deepClone(renderPose);

  if (cmd.module) {
    setModule(cmd.module, { mfg_view: cmd.mfg_view, keepCamera: !!cmd.camera_preset, updatedBy: opts.updatedBy || 'nl_command' });
  } else if (cmd.mfg_view && live_state.active_module === 'mfg') {
    setMfgView(cmd.mfg_view, { updatedBy: opts.updatedBy || 'nl_command' });
  }

  if (cmd.assembly_play) {
    live_state.assembly_step = cmd.assembly_step ?? 1;
    asmFloatProgress = Math.max(0.05, (cmd.assembly_step ?? 1) - 0.95);
    live_state.assembly_playing = true;
    renderAssemblyUI();
  }
  if (cmd.slicer_play) {
    mfgEngine.slicerPlaying = true;
    $('btn-slicer-play').textContent = '暂停逐层';
    $('btn-slicer-play').classList.add('on');
  }
  if (cmd.cnc_play) {
    mfgEngine.cncPlaying = true;
    $('btn-cnc-play').textContent = '暂停仿真';
    $('btn-cnc-play').classList.add('on');
  }

  if (cmd.mode && ['orbit', 'drag_whole', 'drag_part_ik', 'explode'].includes(cmd.mode)) {
    live_state.interaction_mode = cmd.mode;
  }

  if (cmd.section_plane) {
    rig.setSectionPlane(cmd.section_plane.axis, cmd.section_plane.pos);
    live_state.section_plane = rig.getSectionState();
  }

  if (cmd.sim_params) {
    Object.assign(live_state.sim_params, cmd.sim_params);
    lastSimEval = simEngine.evaluate(live_state.sim_params);
  }

  if (cmd.flight) {
    if (typeof cmd.flight.flying === 'boolean') {
      if (live_state.flying && !cmd.flight.flying) {
        for (const id of WING_IDS) {
          if (typeof renderPose.wing_angles[id].live_flap_deg === 'number') {
            live_state.wing_angles[id].flap_deg = clamp(renderPose.wing_angles[id].live_flap_deg, ...LIMITS.flap_deg);
          }
          if (typeof renderPose.wing_angles[id].live_pitch_deg === 'number') {
            live_state.wing_angles[id].pitch_deg = clamp(renderPose.wing_angles[id].live_pitch_deg, ...LIMITS.pitch_deg);
          }
        }
      }
      live_state.flying = cmd.flight.flying;
    }
    if (typeof cmd.flight.freq_hz === 'number') live_state.freq_hz = clamp(cmd.flight.freq_hz, ...LIMITS.freq_hz);
    if (typeof cmd.flight.phase_deg === 'number') live_state.phase_deg = ((cmd.flight.phase_deg % 360) + 360) % 360;
    if (typeof cmd.flight.stroke_amp_deg === 'number') live_state.stroke_amp_deg = clamp(cmd.flight.stroke_amp_deg, 0, 46);
    if (typeof cmd.flight.mean_aoa_deg === 'number') live_state.mean_aoa_deg = clamp(cmd.flight.mean_aoa_deg, -35, 45);
  }

  if (cmd.whole_body) {
    if (Array.isArray(cmd.whole_body.position) && cmd.whole_body.position.length === 3) {
      live_state.whole_body_transform.position = [
        clamp(cmd.whole_body.position[0], ...LIMITS.body_xz),
        clamp(cmd.whole_body.position[1], ...LIMITS.body_y),
        clamp(cmd.whole_body.position[2], ...LIMITS.body_xz)
      ];
    }
    if (cmd.whole_body.rotation_deg) {
      for (const k of ['pitch', 'roll', 'yaw']) {
        if (typeof cmd.whole_body.rotation_deg[k] === 'number') {
          live_state.whole_body_transform.rotation_deg[k] = clamp(cmd.whole_body.rotation_deg[k], ...LIMITS.body_rot_deg);
        }
      }
    }
  }

  if (cmd.wing_targets) {
    for (const id of WING_IDS) {
      const wt = cmd.wing_targets[id];
      if (!wt) continue;
      if (typeof wt.flap_deg === 'number') live_state.wing_angles[id].flap_deg = clamp(wt.flap_deg, ...LIMITS.flap_deg);
      if (typeof wt.pitch_deg === 'number') live_state.wing_angles[id].pitch_deg = clamp(wt.pitch_deg, ...LIMITS.pitch_deg);
      if (typeof wt.sweep_deg === 'number') live_state.wing_angles[id].sweep_deg = clamp(wt.sweep_deg, ...LIMITS.sweep_deg);
    }
  }

  if (cmd.wing_deltas) {
    for (const id of WING_IDS) {
      const wd = cmd.wing_deltas[id];
      if (!wd) continue;
      if (typeof wd.flap_deg === 'number') live_state.wing_angles[id].flap_deg = clamp(live_state.wing_angles[id].flap_deg + wd.flap_deg, ...LIMITS.flap_deg);
      if (typeof wd.pitch_deg === 'number') live_state.wing_angles[id].pitch_deg = clamp(live_state.wing_angles[id].pitch_deg + wd.pitch_deg, ...LIMITS.pitch_deg);
      if (typeof wd.sweep_deg === 'number') live_state.wing_angles[id].sweep_deg = clamp(live_state.wing_angles[id].sweep_deg + wd.sweep_deg, ...LIMITS.sweep_deg);
    }
  }

  if (cmd.abdomen_targets) {
    for (const seg of ABDOMEN_IDS) {
      const at = cmd.abdomen_targets[seg];
      if (!at) continue;
      if (typeof at.pitch_deg === 'number') live_state.abdomen_angles[seg].pitch_deg = clamp(at.pitch_deg, ...LIMITS.abdomen_pitch_deg);
      if (typeof at.yaw_deg === 'number') live_state.abdomen_angles[seg].yaw_deg = clamp(at.yaw_deg, ...LIMITS.abdomen_yaw_deg);
    }
  }

  if (cmd.abdomen_deltas) {
    for (const seg of ABDOMEN_IDS) {
      const ad = cmd.abdomen_deltas[seg];
      if (!ad) continue;
      if (typeof ad.pitch_deg === 'number') live_state.abdomen_angles[seg].pitch_deg = clamp(live_state.abdomen_angles[seg].pitch_deg + ad.pitch_deg, ...LIMITS.abdomen_pitch_deg);
      if (typeof ad.yaw_deg === 'number') live_state.abdomen_angles[seg].yaw_deg = clamp(live_state.abdomen_angles[seg].yaw_deg + ad.yaw_deg, ...LIMITS.abdomen_yaw_deg);
    }
  }

  if (cmd.explode) {
    if (typeof cmd.explode.ratio === 'number') live_state.exploded_ratio = clamp(cmd.explode.ratio, 0, 1);
    if (typeof cmd.explode.scope === 'string') live_state.explode_scope = cmd.explode.scope;
  }

  if (cmd.overlays) {
    const map = [
      ['avatar', 'show_avatar_skeleton'],
      ['collision', 'show_collision_proxy'],
      ['aero', 'show_aero_vectors'],
      ['fea', 'show_fea_stress'],
      ['cp', 'show_cp_pressure'],
      ['stability', 'show_stability_6dof']
    ];
    for (const [shortK, longK] of map) {
      if (typeof cmd.overlays[shortK] === 'boolean') live_state.overlays[longK] = cmd.overlays[shortK];
      if (typeof cmd.overlays[longK] === 'boolean') live_state.overlays[longK] = cmd.overlays[longK];
    }
    syncOverlayAliases();
  }

  if (cmd.camera_preset) {
    setCameraPreset(cmd.camera_preset, !!opts.instant);
  }

  commitMutation(opts.updatedBy || 'nl_command');
  const duration = opts.instant ? 0 : (cmd.transition_ms ?? 780);
  startPoseTransition(fromSnap, live_state, duration);

  const evalNow = simEngine.evaluate({
    ...live_state.sim_params,
    freq_hz: live_state.flying ? live_state.freq_hz : live_state.sim_params.freq_hz,
    phase_deg: live_state.phase_deg
  });
  const tel = rig.applyRigPose(live_state, simPhaseRad, performance.now() * 0.001, evalNow);
  live_state.telemetry = tel;
  if (!opts.instant && activeTransition) {
    rig.applyRigPose(renderPose, simPhaseRad, performance.now() * 0.001, evalNow);
  }
  refreshSimUI();

  return { ok: true, command: deepClone(cmd), live_state: deepClone(live_state) };
}

function execNaturalLanguage(text, opts = {}) {
  const compiled = compileNaturalLanguage(text, live_state);
  if (!compiled.ok) {
    updateNLLog(compiled.error || '指令未识别', compiled.command || { ok: false, raw_text: text });
    return { ok: false, error: compiled.error, command: compiled.command, live_state: deepClone(live_state) };
  }
  const res = applyControlSignal(compiled.command, { ...opts, updatedBy: 'nl_command' });
  updateNLLog(compiled.command.summary || text, compiled.command);
  return res;
}

// ---------------- 8. Pointer Raycasting & 4-Mode Direct Manipulation ----------------
const raycaster = new T.Raycaster();
const pointerNDC = new T.Vector2();
let activeDrag = null;

function updatePointerNDC(ev) {
  const rect = renderer.domElement.getBoundingClientRect();
  pointerNDC.x = ((ev.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
  pointerNDC.y = -((ev.clientY - rect.top) / Math.max(1, rect.height)) * 2 + 1;
}

function pickDragonflyMesh(ev) {
  if (!rig.vehicleRoot.visible) return null;
  updatePointerNDC(ev);
  raycaster.setFromCamera(pointerNDC, camera);
  const hits = raycaster.intersectObjects(rig.meshes, false);
  for (const h of hits) {
    if (h.object.visible && !h.object.userData.isOutlineHelper) return h;
  }
  return null;
}

function onPointerDown(ev) {
  if (ev.button !== 0 && ev.button !== 2) return;
  const hit = pickDragonflyMesh(ev);
  const mode = live_state.interaction_mode;

  if (!hit) {
    controls.enabled = true;
    setSelectedMesh(null);
    return;
  }

  const m = hit.object;
  setSelectedMesh(m);

  if (mode === 'drag_whole' && ev.button === 0) {
    freezeVisualPoseForDrag();
    controls.enabled = false;
    cameraAnim = null;
    stageEl.classList.add('dragging');
    stageEl.setPointerCapture?.(ev.pointerId);
    const camRight = V(1, 0, 0).applyQuaternion(camera.quaternion).normalize();
    const camUp = V(0, 1, 0).applyQuaternion(camera.quaternion).normalize();
    const depth = camera.position.distanceTo(rig.vehicleRoot.position);
    const worldPerPx = (2 * depth * Math.tan(camera.fov * PI / 360)) / Math.max(1, renderer.domElement.clientHeight);
    activeDrag = {
      type: 'whole',
      pointerId: ev.pointerId,
      startX: ev.clientX,
      startY: ev.clientY,
      shiftKey: ev.shiftKey,
      altKey: ev.altKey,
      startPos: [...live_state.whole_body_transform.position],
      startRot: { ...live_state.whole_body_transform.rotation_deg },
      camRight, camUp, worldPerPx
    };
    return;
  }

  if (mode === 'drag_part_ik' && ev.button === 0) {
    const wingId = m.userData.wingId;
    const abdSeg = m.userData.abdomenSeg;
    if (wingId && rig.wings[wingId]) {
      freezeVisualPoseForDrag();
      controls.enabled = false;
      cameraAnim = null;
      stageEl.classList.add('dragging');
      stageEl.setPointerCapture?.(ev.pointerId);
      const camRight = V(1, 0, 0).applyQuaternion(camera.quaternion);
      activeDrag = {
        type: 'wing',
        pointerId: ev.pointerId,
        wingId,
        startX: ev.clientX,
        startY: ev.clientY,
        startFlap: live_state.wing_angles[wingId].flap_deg,
        startPitch: live_state.wing_angles[wingId].pitch_deg,
        pitchSign: camRight.z >= 0 ? 1 : -1
      };
      return;
    }
    if (abdSeg && rig.abdomenSegments[abdSeg]) {
      freezeVisualPoseForDrag();
      controls.enabled = false;
      cameraAnim = null;
      stageEl.classList.add('dragging');
      stageEl.setPointerCapture?.(ev.pointerId);
      activeDrag = {
        type: 'abdomen',
        pointerId: ev.pointerId,
        segId: abdSeg,
        startX: ev.clientX,
        startY: ev.clientY,
        startAngles: deepClone(live_state.abdomen_angles)
      };
      return;
    }
    controls.enabled = true;
    return;
  }

  controls.enabled = true;
}

function onPointerMove(ev) {
  if (activeDrag) {
    const dx = ev.clientX - activeDrag.startX;
    const dy = ev.clientY - activeDrag.startY;

    if (activeDrag.type === 'whole') {
      if (activeDrag.shiftKey || ev.shiftKey) {
        live_state.whole_body_transform.rotation_deg.yaw = clamp(activeDrag.startRot.yaw + dx * 0.35, ...LIMITS.body_rot_deg);
        live_state.whole_body_transform.rotation_deg.pitch = clamp(activeDrag.startRot.pitch - dy * 0.32, ...LIMITS.body_rot_deg);
      } else if (activeDrag.altKey || ev.altKey) {
        live_state.whole_body_transform.rotation_deg.roll = clamp(activeDrag.startRot.roll + dx * 0.35, ...LIMITS.body_rot_deg);
      } else {
        const delta = V()
          .addScaledVector(activeDrag.camRight, dx * activeDrag.worldPerPx)
          .addScaledVector(activeDrag.camUp, -dy * activeDrag.worldPerPx);
        live_state.whole_body_transform.position = [
          clamp(activeDrag.startPos[0] + delta.x, ...LIMITS.body_xz),
          clamp(activeDrag.startPos[1] + delta.y, ...LIMITS.body_y),
          clamp(activeDrag.startPos[2] + delta.z, ...LIMITS.body_xz)
        ];
      }
      renderPose.whole_body_transform = deepClone(live_state.whole_body_transform);
      commitMutation('user_drag');
      return;
    }

    if (activeDrag.type === 'wing') {
      const id = activeDrag.wingId;
      live_state.wing_angles[id].flap_deg = +clamp(activeDrag.startFlap - dy * 0.28, ...LIMITS.flap_deg).toFixed(1);
      live_state.wing_angles[id].pitch_deg = +clamp(activeDrag.startPitch + dx * 0.25 * activeDrag.pitchSign, ...LIMITS.pitch_deg).toFixed(1);
      renderPose.wing_angles[id].flap_deg = live_state.wing_angles[id].flap_deg;
      renderPose.wing_angles[id].pitch_deg = live_state.wing_angles[id].pitch_deg;
      commitMutation('user_drag');
      return;
    }

    if (activeDrag.type === 'abdomen') {
      const pitchDelta = -dy * 0.25;
      const yawDelta = dx * 0.22;
      const weights = activeDrag.segId === 'seg3'
        ? { seg1: 0.22, seg2: 0.36, seg3: 0.42 }
        : (activeDrag.segId === 'seg2'
          ? { seg1: 0.42, seg2: 0.58, seg3: 0.0 }
          : { seg1: 1.0, seg2: 0.0, seg3: 0.0 });
      for (const sId of ABDOMEN_IDS) {
        const w = weights[sId];
        const base = activeDrag.startAngles[sId];
        live_state.abdomen_angles[sId].pitch_deg = +clamp(base.pitch_deg + pitchDelta * w, ...LIMITS.abdomen_pitch_deg).toFixed(1);
        live_state.abdomen_angles[sId].yaw_deg = +clamp(base.yaw_deg + yawDelta * w, ...LIMITS.abdomen_yaw_deg).toFixed(1);
        renderPose.abdomen_angles[sId] = { ...live_state.abdomen_angles[sId] };
      }
      commitMutation('user_drag');
      return;
    }
    return;
  }

  if (ev.pointerType === 'mouse') {
    const hit = pickDragonflyMesh(ev);
    const m = hit?.object || null;
    setHoverMesh(m);
    const mode = live_state.interaction_mode;
    const isDraggable = !!m && (
      mode === 'drag_whole' ||
      (mode === 'drag_part_ik' && (m.userData.wingId || m.userData.abdomenSeg))
    );
    stageEl.classList.toggle('hover-drag', isDraggable);
  }
}

function onPointerUp(ev) {
  if (!activeDrag) return;
  stageEl.releasePointerCapture?.(activeDrag.pointerId);
  stageEl.classList.remove('dragging');
  activeDrag = null;
  controls.enabled = true;
}

renderer.domElement.addEventListener('pointerdown', onPointerDown);
window.addEventListener('pointermove', onPointerMove);
window.addEventListener('pointerup', onPointerUp);
window.addEventListener('pointercancel', onPointerUp);

// ---------------- 9. UI Synchronization & Event Bindings ----------------
function setMode(mode) {
  if (!['orbit', 'drag_whole', 'drag_part_ik', 'explode'].includes(mode)) return;
  live_state.interaction_mode = mode;
  activeDrag = null;
  controls.enabled = true;
  commitMutation('ui_control');
}

function setOverlay(name, enabled) {
  const keyMap = {
    avatar: 'show_avatar_skeleton',
    show_avatar_skeleton: 'show_avatar_skeleton',
    collision: 'show_collision_proxy',
    show_collision_proxy: 'show_collision_proxy',
    aero: 'show_aero_vectors',
    show_aero_vectors: 'show_aero_vectors',
    fea: 'show_fea_stress',
    show_fea_stress: 'show_fea_stress',
    cp: 'show_cp_pressure',
    show_cp_pressure: 'show_cp_pressure',
    stability: 'show_stability_6dof',
    show_stability_6dof: 'show_stability_6dof'
  };
  const canonical = keyMap[name];
  if (!canonical) return false;
  live_state.overlays[canonical] = typeof enabled === 'boolean' ? enabled : !live_state.overlays[canonical];
  syncOverlayAliases();
  commitMutation('ui_control');
  return live_state.overlays[canonical];
}

function updateNLLog(summary, cmdObj) {
  $('nl-summary').textContent = summary;
  $('mob-nl-summary').textContent = summary;
  const compact = deepClone(cmdObj);
  delete compact.raw_text;
  $('nl-json').textContent = JSON.stringify(compact, null, 2);
}

function updateCalloutUI() {
  const modeLabels = { orbit: 'ORBIT', drag_whole: '6-DOF BODY', drag_part_ik: 'WING/TAIL IK', explode: 'EXPLODE' };
  $('callout-mode').textContent = modeLabels[live_state.interaction_mode] || 'ORBIT';
  $('callout-rev').textContent = `rev #${live_state.revision} · ${live_state.updated_by}`;

  if (selectedMesh) {
    const wId = selectedMesh.userData.wingId;
    const aSeg = selectedMesh.userData.abdomenSeg;
    $('callout-part').textContent = selectedMesh.name || '已选中部件';
    if (wId && live_state.wing_angles[wId]) {
      const wa = live_state.wing_angles[wId];
      const ch = rig.driveChannels[wId];
      const crankDeg = ch ? ((ch.crankAngle * RAD2DEG) % 360).toFixed(0) : '0';
      $('callout-detail').textContent = `翼 ${wId} · 扑动 ${wa.live_flap_deg ?? wa.flap_deg}° · 攻角 ${wa.live_pitch_deg ?? wa.pitch_deg}° · 曲柄 ${crankDeg}°`;
    } else if (aSeg && live_state.abdomen_angles[aSeg]) {
      const aa = live_state.abdomen_angles[aSeg];
      $('callout-detail').textContent = `腹尾 ${aSeg} · 俯仰 ${aa.pitch_deg}° · 偏航 ${aa.yaw_deg}°`;
    } else {
      $('callout-detail').textContent = `子系统: ${selectedMesh.userData.subsystem || 'structure'} · 原厂 PBR 材质`;
    }
  } else {
    $('callout-part').textContent = '悬停或点选部件查看遥测';
    const hints = {
      orbit: '左键旋转 · 滚轮缩放 · 右键平移',
      drag_whole: '拖拽机身平移 · Shift+拖调姿态 · 空白处旋转',
      drag_part_ik: '拖拽四翼或三节腹尾 · 空白处旋转相机',
      explode: '调节拆解滑条或切换子系统透视内部'
    };
    $('callout-detail').textContent = hints[live_state.interaction_mode] || hints.orbit;
  }
}

function syncControlsToUI() {
  const m = live_state.interaction_mode;
  document.querySelectorAll('.mode-btn').forEach(b => b.classList.toggle('on', b.dataset.mode === m));
  $('ctx-explode').hidden = m !== 'explode';
  $('ctx-whole').hidden = m !== 'drag_whole';
  $('ctx-ik').hidden = m !== 'drag_part_ik';

  // Section plane UI
  const sec = live_state.section_plane;
  document.querySelectorAll('.sec-btn').forEach(b => b.classList.toggle('on', b.dataset.sec === sec.axis));
  $('sec-slider-wrap').hidden = sec.axis === 'off';
  $('sl-sec-pos').value = Math.round(sec.pos * 100);
  $('out-sec-pos').value = sec.axis === 'off' ? '关闭' : `${sec.axis.toUpperCase()} ${(sec.pos * 100).toFixed(0)}%`;

  // Flight buttons
  for (const id of ['btn-fly-toggle', 'btn-fly-toggle-b']) {
    const b = $(id);
    if (!b) continue;
    b.textContent = live_state.flying ? '暂停扑翼' : '启动扑翼';
    b.classList.toggle('on', live_state.flying);
  }
  $('mob-fly').classList.toggle('on', live_state.flying);

  // Explode sliders
  const expPct = Math.round(live_state.exploded_ratio * 100);
  $('sl-explode').value = expPct;
  $('out-explode').value = `${expPct}%`;
  $('mob-sl-explode').value = expPct;
  $('mob-out-explode').value = `${expPct}%`;
  document.querySelectorAll('[data-scope]').forEach(b => b.classList.toggle('on', b.dataset.scope === live_state.explode_scope));

  // 6-DoF Body Sliders
  const rot = live_state.whole_body_transform.rotation_deg;
  $('sl-bpitch').value = Math.round(rot.pitch); $('out-bpitch').value = `${Math.round(rot.pitch)}°`;
  $('sl-broll').value = Math.round(rot.roll); $('out-broll').value = `${Math.round(rot.roll)}°`;
  $('sl-byaw').value = Math.round(rot.yaw); $('out-byaw').value = `${Math.round(rot.yaw)}°`;

  updateCalloutUI();
}

function renderTelemetryHUD(tel) {
  $('m-lwr').textContent = `${tel.lwr.toFixed(2)}×`;
  $('m-mass').textContent = `${tel.mass_g.toFixed(1)}g`;
  $('m-stress').textContent = `${tel.peak_stress_mpa.toFixed(1)}MPa`;
  $('m-sf').textContent = `${tel.safety_factor.toFixed(2)}×`;

  // Module B Avatar Telemetry
  $('b-cog').textContent = `${tel.cg_xyz_mm[0].toFixed(1)} / ${tel.cg_xyz_mm[1].toFixed(1)} / ${tel.cg_xyz_mm[2].toFixed(1)}`;
  $('b-cg-off').textContent = `${tel.cg_trim_offset_mm.toFixed(1)} mm`;
  $('b-fp').textContent = `${renderPose.freq_hz.toFixed(1)}Hz · ${Math.round(renderPose.phase_deg)}°`;
  const lfCrank = ((rig.driveChannels.LF.crankAngle * RAD2DEG) % 360 + 360) % 360;
  $('b-crank').textContent = `${lfCrank.toFixed(0)}°`;

  // Mobile pill & drawer
  $('mob-f').textContent = `${renderPose.freq_hz.toFixed(0)}Hz`;
  $('mob-phi').textContent = `${Math.round(renderPose.phase_deg)}°`;
  $('mob-lwr').textContent = `${tel.lwr.toFixed(2)}×`;
  $('mob-m-lwr').textContent = `${tel.lwr.toFixed(2)}×`;
  $('mob-m-stress').textContent = `${tel.peak_stress_mpa.toFixed(0)}MPa · ${tel.safety_factor.toFixed(1)}×`;

  // FEA Colorbar Legend
  if (live_state.overlays.show_fea_stress) {
    const peak = tel.peak_stress_mpa;
    $('fea-source-tag').textContent = tel.fea_source;
    $('fea-mid-tick').textContent = `${(peak * 0.5).toFixed(1)} MPa`;
    $('fea-max-tick').textContent = `${peak.toFixed(1)} MPa`;
    $('fea-sf').textContent = `${tel.safety_factor.toFixed(2)}×`;
    $('fea-defl').textContent = `${tel.tip_deflection_mm.toFixed(1)} mm`;
    $('fea-modal').textContent = `${tel.first_modal_freq_hz.toFixed(1)} Hz`;
  }

  // IK Readout
  if (live_state.interaction_mode === 'drag_part_ik') {
    for (const id of WING_IDS) {
      const wa = renderPose.wing_angles[id];
      const f = wa.live_flap_deg ?? wa.flap_deg;
      const p = wa.live_pitch_deg ?? wa.pitch_deg;
      $(`ik-${id}`).textContent = `${f >= 0 ? '+' : ''}${Number(f).toFixed(0)}° / ${p >= 0 ? '+' : ''}${Number(p).toFixed(0)}°`;
    }
    const a = renderPose.abdomen_angles;
    $('ik-abd').textContent = `${a.seg1.pitch_deg.toFixed(0)}° / ${a.seg2.pitch_deg.toFixed(0)}° / ${a.seg3.pitch_deg.toFixed(0)}°`;
  }
}

// Populate 6 Benchmark NL Quick Chips (Desktop + Mobile)
function populateNLChips() {
  for (const containerId of ['nl-chips', 'mob-nl-chips']) {
    const container = $(containerId);
    container.innerHTML = '';
    for (const item of BENCHMARK_PROMPTS) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'nl-chip';
      b.textContent = item.label;
      b.title = item.text;
      b.addEventListener('click', () => {
        $('nl-input').value = item.text;
        $('mob-nl-input').value = item.text;
        execNaturalLanguage(item.text);
      });
      container.appendChild(b);
    }
  }
}
populateNLChips();

// Populate Module D 8-Stage Assembly Timeline Buttons
function populateAsmList() {
  const list = $('asm-list');
  list.innerHTML = '';
  for (const st of ASSEMBLY_STAGES.slice(1)) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'asm-item';
    b.dataset.step = String(st.step);
    b.textContent = st.title;
    b.addEventListener('click', () => setAssemblyStep(st.step, { moveCamera: true }));
    list.appendChild(b);
  }
}
populateAsmList();

// Populate G19 Baseline & 5-Point Claim Audit Modal
function populateG19Modal() {
  const audit = simEngine.getG19AuditData();
  const pList = $('g19-param-list');
  pList.innerHTML = '';
  for (const p of audit.params) {
    const row = document.createElement('div');
    row.className = 'audit-param';
    row.innerHTML = `<span>${p.key}</span><b>${p.value}</b>`;
    pList.appendChild(row);
  }
  const cList = $('g19-claim-list');
  cList.innerHTML = '';
  for (const c of audit.claims) {
    const card = document.createElement('div');
    card.className = 'audit-claim';
    const bCls = c.status === 'PASS' ? 'badge-pass' : 'badge-caution';
    card.innerHTML = `<div class="audit-claim-head"><span class="${bCls}">${c.id} ${c.status}</span><span>${c.title}</span></div><p>${c.detail}</p>`;
    cList.appendChild(card);
  }
}
populateG19Modal();

// Bind Topbar Module Tabs, HUD Hide/Show & Reset
document.querySelectorAll('.mod-tab').forEach(btn => {
  btn.addEventListener('click', () => setModule(btn.dataset.module));
});

function setHudHidden(hidden) {
  document.body.classList.toggle('hud-hidden', !!hidden);
  $('btn-hud-restore').hidden = !hidden;
}
$('btn-hud-toggle').addEventListener('click', () => setHudHidden(true));
$('btn-hud-restore').addEventListener('click', () => setHudHidden(false));
$('btn-reset').addEventListener('click', () => execNaturalLanguage('复位'));

// Bind Module A Modes, Cross-Section Plane, Explode & 6-DoF Sliders
document.querySelectorAll('.mode-btn').forEach(btn => {
  btn.addEventListener('click', () => setMode(btn.dataset.mode));
});
document.querySelectorAll('.sec-btn').forEach(btn => {
  btn.addEventListener('click', () => setSectionPlane(btn.dataset.sec, live_state.section_plane.pos));
});
$('sl-sec-pos').addEventListener('input', e => {
  const ax = live_state.section_plane.axis === 'off' ? 'x' : live_state.section_plane.axis;
  setSectionPlane(ax, (parseFloat(e.target.value) || 0) / 100);
});

function onExplodeInput(val) {
  const r = clamp((parseFloat(val) || 0) / 100, 0, 1);
  live_state.exploded_ratio = r;
  renderPose.exploded_ratio = r;
  if (r > 0.01 && live_state.interaction_mode !== 'explode') live_state.interaction_mode = 'explode';
  commitMutation('ui_control');
}
$('sl-explode').addEventListener('input', e => onExplodeInput(e.target.value));
$('mob-sl-explode').addEventListener('input', e => onExplodeInput(e.target.value));
document.querySelectorAll('[data-scope]').forEach(btn => {
  btn.addEventListener('click', () => {
    const fromSnap = deepClone(renderPose);
    live_state.explode_scope = btn.dataset.scope;
    if (live_state.exploded_ratio < 0.15) live_state.exploded_ratio = 0.85;
    live_state.interaction_mode = 'explode';
    commitMutation('ui_control');
    startPoseTransition(fromSnap, live_state, 620);
  });
});

for (const [elId, key] of [['sl-bpitch', 'pitch'], ['sl-broll', 'roll'], ['sl-byaw', 'yaw']]) {
  $(elId).addEventListener('input', e => {
    live_state.whole_body_transform.rotation_deg[key] = clamp(parseFloat(e.target.value) || 0, ...LIMITS.body_rot_deg);
    renderPose.whole_body_transform.rotation_deg[key] = live_state.whole_body_transform.rotation_deg[key];
    commitMutation('user_drag');
  });
}
$('btn-zero-body').addEventListener('click', () => {
  const fromSnap = deepClone(renderPose);
  live_state.whole_body_transform = { position: [0, 0, 0], rotation_deg: { pitch: 0, roll: 0, yaw: 0 } };
  commitMutation('ui_control');
  startPoseTransition(fromSnap, live_state, 500);
});

// Bind Module B quick buttons & all Overlays
document.querySelectorAll('[data-overlay]').forEach(btn => {
  btn.addEventListener('click', () => setOverlay(btn.dataset.overlay));
});
$('btn-b-drag-ik').addEventListener('click', () => { setMode('drag_part_ik'); setModule('model'); });
$('btn-b-rel-lift').addEventListener('click', () => execNaturalLanguage('把左前翼再抬高 15 度'));
$('btn-b-rel-tail').addEventListener('click', () => execNaturalLanguage('腹尾再下弯 10 度'));

function toggleFlying() {
  const fromSnap = deepClone(renderPose);
  live_state.flying = !live_state.flying;
  if (live_state.flying && live_state.freq_hz < 1.0) live_state.freq_hz = live_state.sim_params.freq_hz || 20.0;
  if (!live_state.flying) live_state.freq_hz = 0;
  commitMutation('ui_control');
  startPoseTransition(fromSnap, live_state, 350);
  refreshSimUI();
}
$('btn-fly-toggle').addEventListener('click', toggleFlying);
$('btn-fly-toggle-b').addEventListener('click', toggleFlying);
$('mob-fly').addEventListener('click', toggleFlying);

// Bind Module C Simulation Workbench controls
$('btn-sim-play').addEventListener('click', toggleFlying);
$('btn-sim-reset').addEventListener('click', () => {
  setSimParams({ freq_hz: 20.0, phase_deg: 180, v_fwd_ms: 0.0, load_factor: 1.0 });
});
$('sl-sim-freq').addEventListener('input', e => setSimParams({ freq_hz: parseFloat(e.target.value) }));
$('mob-sl-freq').addEventListener('input', e => setSimParams({ freq_hz: parseFloat(e.target.value) }));
$('sl-sim-phase').addEventListener('input', e => setSimParams({ phase_deg: parseFloat(e.target.value) }));
$('mob-sl-phase').addEventListener('input', e => setSimParams({ phase_deg: parseFloat(e.target.value) }));
$('sl-sim-vfwd').addEventListener('input', e => setSimParams({ v_fwd_ms: parseFloat(e.target.value) }));
$('sl-sim-load').addEventListener('input', e => setSimParams({ load_factor: parseFloat(e.target.value) }));

document.querySelectorAll('.chart-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    live_state.sim_chart_tab = tab.dataset.ctab;
    document.querySelectorAll('.chart-tab').forEach(t => t.classList.toggle('on', t === tab));
    simEngine.drawChart($('sim-chart-canvas'), live_state.sim_chart_tab, live_state.sim_params, lastSimEval);
  });
});

// G19 Audit Modal
const g19Modal = $('g19-modal');
$('btn-g19-modal').addEventListener('click', () => { g19Modal.hidden = false; });
$('g19-modal-close').addEventListener('click', () => { g19Modal.hidden = true; });
g19Modal.addEventListener('click', ev => { if (ev.target === g19Modal) g19Modal.hidden = true; });

// Bind Module D Manufacturing & Assembly Center controls
document.querySelectorAll('.mfg-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    if (live_state.active_module !== 'mfg') setModule('mfg', { mfg_view: tab.dataset.mfg });
    else setMfgView(tab.dataset.mfg);
  });
});

$('btn-asm-play').addEventListener('click', () => {
  live_state.assembly_playing = !live_state.assembly_playing;
  if (live_state.assembly_playing && asmFloatProgress >= 7.95) asmFloatProgress = 0.05;
  renderAssemblyUI();
});
$('btn-asm-prev').addEventListener('click', () => setAssemblyStep(live_state.assembly_step - 1, { moveCamera: true }));
$('btn-asm-next').addEventListener('click', () => setAssemblyStep(live_state.assembly_step + 1, { moveCamera: true }));
$('sl-asm-step').addEventListener('input', e => setAssemblyStep(parseInt(e.target.value, 10)));

$('btn-slicer-play').addEventListener('click', () => {
  mfgEngine.slicerPlaying = !mfgEngine.slicerPlaying;
  $('btn-slicer-play').textContent = mfgEngine.slicerPlaying ? '暂停逐层' : '播放逐层';
  $('btn-slicer-play').classList.toggle('on', mfgEngine.slicerPlaying);
});
$('sl-slicer-layer').addEventListener('input', e => {
  mfgEngine.slicerPlaying = false;
  $('btn-slicer-play').textContent = '播放逐层';
  $('btn-slicer-play').classList.remove('on');
  setSlicerLayer(parseInt(e.target.value, 10));
});

document.querySelectorAll('.cnc-part-btn').forEach(btn => {
  btn.addEventListener('click', () => setCncPart(btn.dataset.cnc));
});
$('btn-cnc-play').addEventListener('click', () => {
  mfgEngine.cncPlaying = !mfgEngine.cncPlaying;
  $('btn-cnc-play').textContent = mfgEngine.cncPlaying ? '暂停仿真' : '播放仿真';
  $('btn-cnc-play').classList.toggle('on', mfgEngine.cncPlaying);
});
$('sl-cnc-prog').addEventListener('input', e => {
  mfgEngine.cncPlaying = false;
  $('btn-cnc-play').textContent = '播放仿真';
  $('btn-cnc-play').classList.remove('on');
  const p = clamp((parseFloat(e.target.value) || 0) / 100, 0, 1);
  mfgEngine.setCncProgress(p);
  $('out-cnc-prog').value = `${Math.round(p * 100)}%`;
});

$('bom-search').addEventListener('input', e => {
  bomFilterQuery = e.target.value || '';
  renderBomTable();
});
document.querySelectorAll('.bom-cat-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    bomFilterCat = btn.dataset.bcat;
    document.querySelectorAll('.bom-cat-btn').forEach(b => b.classList.toggle('on', b === btn));
    renderBomTable();
  });
});

// Bind Camera Presets, NL Forms & Mobile Drawer
document.querySelectorAll('[data-cam]').forEach(btn => {
  btn.addEventListener('click', () => setCameraPreset(btn.dataset.cam));
});
$('nl-form').addEventListener('submit', ev => {
  ev.preventDefault();
  const txt = $('nl-input').value.trim();
  if (txt) execNaturalLanguage(txt);
});
$('mob-nl-form').addEventListener('submit', ev => {
  ev.preventDefault();
  const txt = $('mob-nl-input').value.trim();
  if (txt) execNaturalLanguage(txt);
});

const mobDrawer = $('mobile-drawer');
$('mob-drawer-toggle').addEventListener('click', () => { mobDrawer.hidden = !mobDrawer.hidden; });
$('mob-drawer-close').addEventListener('click', () => { mobDrawer.hidden = true; });
document.querySelectorAll('.dtab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.dtab').forEach(t => t.classList.toggle('on', t === tab));
    document.querySelectorAll('.dtab-pane').forEach(p => p.classList.toggle('on', p.id === `dpane-${tab.dataset.dtab}`));
  });
});

window.addEventListener('keydown', ev => {
  if (ev.target && (ev.target.tagName === 'INPUT' || ev.target.tagName === 'TEXTAREA')) return;
  const k = ev.key.toLowerCase();
  if (k === '1') setMode('orbit');
  else if (k === '2') setMode('drag_whole');
  else if (k === '3') setMode('drag_part_ik');
  else if (k === '4') setMode('explode');
  else if (k === 'a') setOverlay('avatar');
  else if (k === 'v') setOverlay('aero');
  else if (k === 'f') setOverlay('fea');
  else if (k === 'h') setHudHidden(!document.body.classList.contains('hud-hidden'));
  else if (k === 'r') execNaturalLanguage('复位');
  else if (k === 'escape') { g19Modal.hidden = true; mobDrawer.hidden = true; }
  else if (k === ' ') { ev.preventDefault(); toggleFlying(); }
});

// ---------------- 10. Resize, Async Data Load & Main Render Loop ----------------
function resize() {
  const w = Math.max(1, window.innerWidth);
  const h = Math.max(1, window.innerHeight);
  renderer.setPixelRatio(1);
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
  if (live_state.active_module === 'sim') {
    simEngine.drawChart($('sim-chart-canvas'), live_state.sim_chart_tab, live_state.sim_params, lastSimEval);
  }
}
window.addEventListener('resize', () => { resize(); enforceCameraBounds(); });
resize();
setCameraPreset('hero', true);
syncOverlayAliases();
syncControlsToUI();
renderBomTable();
refreshSimUI();

async function hydrateDataBundles() {
  const [simRes, mfgRes] = await Promise.all([
    simEngine.loadBundle('./data/sim_bundle.json?v=20261225'),
    mfgEngine.loadDataBundles()
  ]);
  if (simRes.loaded) {
    rig.applySimBundleData(simRes.bundle, simRes.feaNodes);
    lastSimEval = simEngine.evaluate(live_state.sim_params);
    populateG19Modal();
    refreshSimUI();
    $('sim-status-badge').textContent = '实测求解包';
  }
  if (mfgRes.bom) renderBomTable();
  if (mfgRes.slicer) setSlicerLayer(mfgEngine.slicerCurrentLayer);
  if (mfgRes.cnc) setCncPart(mfgEngine.cncActivePart);
  return { simLoaded: simRes.loaded, mfg: mfgRes };
}
hydrateDataBundles();

let lastTimeMs = performance.now();
let fpsSmooth = 60;
let hudTick = 0;

function animate(nowMs) {
  requestAnimationFrame(animate);
  const dt = Math.min(0.05, Math.max(0.001, (nowMs - lastTimeMs) / 1000));
  lastTimeMs = nowMs;
  fpsSmooth = fpsSmooth * 0.92 + (1 / dt) * 0.08;

  if (activeTransition) {
    const u = (nowMs - activeTransition.startMs) / activeTransition.durationMs;
    if (u >= 1) {
      renderPose = deepClone(activeTransition.to);
      activeTransition = null;
    } else {
      interpolatePose(activeTransition.from, activeTransition.to, u);
    }
  }

  if (cameraAnim) {
    const u = (nowMs - cameraAnim.startMs) / cameraAnim.durationMs;
    const s = minJerk(u);
    camera.position.lerpVectors(cameraAnim.fromPos, cameraAnim.toPos, s);
    controls.target.lerpVectors(cameraAnim.fromTarget, cameraAnim.toTarget, s);
    if (u >= 1) cameraAnim = null;
  }

  // Advance flapping strobe
  if (renderPose.flying && renderPose.freq_hz > 0.05) {
    const visualHz = renderPose.freq_hz <= 4.0 ? renderPose.freq_hz : (3.2 + (renderPose.freq_hz - 4.0) * 0.24);
    simPhaseRad = (simPhaseRad + dt * TAU * visualHz) % (TAU * 1000);
  }

  // Module D ticks (Assembly / Slicer / CNC)
  if (live_state.active_module === 'mfg') {
    if (live_state.mfg_view === 'assembly' && live_state.assembly_playing) {
      asmFloatProgress += dt * 0.52;
      if (asmFloatProgress >= 8.0) {
        asmFloatProgress = 8.0;
        live_state.assembly_playing = false;
      }
      live_state.assembly_step = Math.ceil(asmFloatProgress);
      rig.setAssemblyStage(asmFloatProgress);
      if (live_state.assembly_step !== lastAsmStageHighlighted) {
        lastAsmStageHighlighted = live_state.assembly_step;
        highlightAssemblyStage(lastAsmStageHighlighted);
      }
      renderAssemblyUI();
    } else {
      const mfgEvt = mfgEngine.tick(dt, live_state.mfg_view);
      if (mfgEvt?.slicerLayerChanged) {
        const zMm = (mfgEvt.layer * (mfgEngine.slicerMeta.layer_height_mm || 0.12)).toFixed(1);
        $('sl-slicer-layer').value = mfgEvt.layer;
        $('out-slicer-layer').value = `${mfgEvt.layer} / ${mfgEngine.slicerMeta.layer_count} 层`;
        $('out-slicer-z').textContent = `Z = ${zMm} mm`;
      }
      if (mfgEvt?.cncProgressChanged) {
        const pct = Math.round(mfgEvt.progress * 100);
        $('sl-cnc-prog').value = pct;
        $('out-cnc-prog').value = `${pct}%`;
      }
    }
  }

  // Evaluate Dragonfly rig + telemetry when visible
  if (rig.vehicleRoot.visible) {
    const evalActive = live_state.active_module === 'sim'
      ? lastSimEval
      : simEngine.evaluate({
          freq_hz: renderPose.flying ? renderPose.freq_hz : live_state.sim_params.freq_hz,
          phase_deg: renderPose.phase_deg,
          v_fwd_ms: live_state.sim_params.v_fwd_ms,
          load_factor: live_state.sim_params.load_factor
        });
    const tel = rig.applyRigPose(renderPose, simPhaseRad, nowMs * 0.001, evalActive);
    live_state.telemetry = tel;

    const altFade = clamp(1 - Math.max(0, renderPose.whole_body_transform.position[1]) * 0.28, 0.22, 1.0);
    const expFade = 1 - 0.72 * renderPose.exploded_ratio;
    for (const sh of studioFloor.shadows) {
      sh.material.opacity = sh.userData.baseOpa * altFade * expFade;
    }

    hudTick += dt;
    if (hudTick >= 0.07) {
      hudTick = 0;
      renderTelemetryHUD(tel);
      if (selectedMesh && live_state.flying) updateCalloutUI();
    }
  }

  if (live_state.flying || activeTransition || live_state.active_module === 'mfg') {
    if ((hudTick & 7) === 0) renderer.shadowMap.needsUpdate = true;
  }
  controls.update();
  enforceCameraBounds();
  renderer.render(scene, camera);
}
requestAnimationFrame(animate);

// ---------------- 11. Complete Public window.CANTUS_ENG API Contract ----------------
window.CANTUS_ENG = {
  execNaturalLanguage(text, opts = {}) {
    return execNaturalLanguage(text, opts);
  },
  applyControlSignal(cmd, opts = {}) {
    return applyControlSignal(cmd, { ...opts, updatedBy: opts.updatedBy || 'api' });
  },
  getLiveState() {
    return deepClone(live_state);
  },
  setMode(m) {
    setMode(m);
    return live_state.interaction_mode;
  },
  setModule(mod) {
    return setModule(mod, { updatedBy: 'api' });
  },
  setOverlay(name, on) {
    return setOverlay(name, on);
  },
  setSectionPlane(axis, pos) {
    return setSectionPlane(axis, pos);
  },
  setSimParams(params) {
    return setSimParams(params || {}, { updatedBy: 'api' });
  },
  setMfgView(view) {
    if (live_state.active_module !== 'mfg') setModule('mfg', { mfg_view: view, updatedBy: 'api' });
    else setMfgView(view, { updatedBy: 'api' });
    return live_state.mfg_view;
  },
  setAssemblyStep(step) {
    if (live_state.active_module !== 'mfg' || live_state.mfg_view !== 'assembly') {
      setModule('mfg', { mfg_view: 'assembly', keepCamera: true, updatedBy: 'api' });
    }
    return setAssemblyStep(step);
  },
  setSlicerLayer(layer) {
    if (live_state.active_module !== 'mfg' || live_state.mfg_view !== 'slicer') {
      setModule('mfg', { mfg_view: 'slicer', keepCamera: true, updatedBy: 'api' });
    }
    return setSlicerLayer(layer);
  },
  setCncPart(part) {
    if (live_state.active_module !== 'mfg' || live_state.mfg_view !== 'cnc') {
      setModule('mfg', { mfg_view: 'cnc', keepCamera: true, updatedBy: 'api' });
    }
    return setCncPart(part);
  },
  setCameraPreset(name, instant = false) {
    setCameraPreset(name, instant);
    return name;
  },
  getDebugMetrics() {
    const rect = renderer.domElement.getBoundingClientRect();
    const crankAngles = {};
    for (const id of WING_IDS) {
      crankAngles[id] = +(rig.driveChannels[id].crankAngle * RAD2DEG).toFixed(2);
    }
    return {
      mesh_count: rig.meshes.length,
      fps: +fpsSmooth.toFixed(1),
      active_module: live_state.active_module,
      mfg_view: live_state.mfg_view,
      section_plane: rig.getSectionState(),
      sim_params: deepClone(live_state.sim_params),
      canvas_rect: {
        width: Math.round(rect.width),
        height: Math.round(rect.height),
        top: Math.round(rect.top),
        left: Math.round(rect.left)
      },
      viewport: {
        innerWidth: window.innerWidth,
        innerHeight: window.innerHeight,
        scrollWidth: document.documentElement.scrollWidth,
        scrollHeight: document.documentElement.scrollHeight,
        horizontal_overflow_px: Math.max(0, document.documentElement.scrollWidth - window.innerWidth)
      },
      camera: {
        position: camera.position.toArray().map(n => +n.toFixed(3)),
        target: controls.target.toArray().map(n => +n.toFixed(3)),
        distance: +camera.position.distanceTo(controls.target).toFixed(3),
        polarAngle: +controls.getPolarAngle().toFixed(4),
        maxPolarAngle: +controls.maxPolarAngle.toFixed(4),
        minDistance: controls.minDistance,
        maxDistance: controls.maxDistance
      },
      simDataLoaded: {
        simBundle: simEngine.loadedFromFile,
        aero: simEngine.loadedFromFile,
        fea: simEngine.loadedFromFile,
        slicer: mfgEngine.loadedFlags.slicer,
        cnc: mfgEngine.loadedFlags.cnc,
        bom: mfgEngine.loadedFlags.bom
      },
      crank_angles_deg: crankAngles,
      revision: live_state.revision,
      updated_by: live_state.updated_by
    };
  },
  _debug: { scene, camera, controls, renderer, rig, simEngine, mfgEngine }
};
