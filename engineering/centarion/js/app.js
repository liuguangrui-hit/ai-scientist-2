/**
 * Centarion CX-9 — Cantus Engineering Unified WebGL2 Workbench v2.0
 *
 * Full 7-Workflow Engineering Digital Twin:
 *   1. Natural Language Console + Bidirectional window.CANTUS_ENG API (execNaturalLanguage / getLiveState)
 *   2. 6-Mode 3D Interaction: Orbit | 6-DoF Whole Drag | 3-DOF Part IK Drag | Explode | Real-Time Section | Skeleton Avatar
 *   3. Universal 3D Skeleton Avatar + Ground Support Polygon + CoM Plumb Sync
 *   4. Sunlit Desert PBR WebGL2 Rendering + Desktop 1440x900 & Mobile 390x844 Zero-Overflow Shell
 *   5. Online Parametric 3D CAD Modeling (5 live geometry sliders rebuilding 3D meshes + mass/SF)
 *   6. Real Solver-Driven Multiphysics Console (C++20 DEM + MuJoCo + CalculiX FEA + Overload Alarms)
 *   7. Manufacturing Preview Studio (6-Step Assembly, 1:20 PrusaSlicer Layer Preview, 3-Axis CNC Toolpath, BOM & Zips)
 */

import * as THREE from '../lib/three.module.js';
import { OrbitControls } from '../lib/OrbitControls.js';
import { RoomEnvironment } from '../lib/RoomEnvironment.js';
import {
  RIG_SPEC,
  LEG_IDS,
  terrainHeight,
  computeRigKinematics,
  clamp,
  lerp,
} from './ik_solver.js';
import { buildCentarionWorld, PART_CATALOG } from './model_builder.js';
import {
  createSimOverlayManager,
  DEFAULT_PARAMETRIC,
  DEFAULT_SIM_INPUTS,
} from './sim_overlays.js';
import { compileNaturalLanguage } from './nl_compiler.js';
import { createMfgStudio, ASSEMBLY_STEPS } from './mfg_studio.js';

// ============================================================================
// 1. WebGL2 Renderer, Sunlit Desert Lighting & Camera Setup
// ============================================================================

const canvas = document.getElementById('viewport-canvas');
const renderer = new THREE.WebGLRenderer({
  canvas,
  antialias: true,
  powerPreference: 'high-performance',
  preserveDrawingBuffer: false,
});
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
renderer.setSize(window.innerWidth, window.innerHeight, false);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.06;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.localClippingEnabled = true;

const scene = new THREE.Scene();
scene.background = new THREE.Color(0xdccdb3);
scene.fog = new THREE.FogExp2(0xdfcfb4, 0.0145);

const pmrem = new THREE.PMREMGenerator(renderer);
const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
scene.environment = envTex;
scene.environmentIntensity = 0.72;

// Sunlit Desert Sky Dome Gradient
{
  const skyGeo = new THREE.SphereGeometry(140, 32, 20);
  const skyMat = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    uniforms: {
      uTopColor: { value: new THREE.Color(0x6e9bc2) },
      uMidColor: { value: new THREE.Color(0xd4dde3) },
      uHorizonColor: { value: new THREE.Color(0xe6d2b1) },
    },
    vertexShader: `
      varying vec3 vWorldPos;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: `
      uniform vec3 uTopColor;
      uniform vec3 uMidColor;
      uniform vec3 uHorizonColor;
      varying vec3 vWorldPos;
      void main() {
        float h = clamp(normalize(vWorldPos).y, 0.0, 1.0);
        vec3 col = mix(uHorizonColor, uMidColor, smoothstep(0.0, 0.24, h));
        col = mix(col, uTopColor, smoothstep(0.20, 0.85, h));
        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });
  const skyDome = new THREE.Mesh(skyGeo, skyMat);
  skyDome.raycast = () => {};
  scene.add(skyDome);
}

const hemiLight = new THREE.HemisphereLight(0xf3f7fc, 0xc9a878, 0.92);
scene.add(hemiLight);

const sunLight = new THREE.DirectionalLight(0xfff5e4, 2.35);
sunLight.position.set(-16, 24, 14);
sunLight.castShadow = true;
sunLight.shadow.mapSize.width = 2048;
sunLight.shadow.mapSize.height = 2048;
sunLight.shadow.camera.near = 4;
sunLight.shadow.camera.far = 65;
const dShadow = 14.5;
sunLight.shadow.camera.left = -dShadow;
sunLight.shadow.camera.right = dShadow;
sunLight.shadow.camera.top = dShadow;
sunLight.shadow.camera.bottom = -dShadow;
sunLight.shadow.bias = -0.0005;
sunLight.shadow.normalBias = 0.032;
scene.add(sunLight);

const fillLight = new THREE.DirectionalLight(0xbad2eb, 0.68);
fillLight.position.set(14, 10, -12);
scene.add(fillLight);

// Camera + Damped OrbitControls with Strict Ground & Clipping Bounds
const camera = new THREE.PerspectiveCamera(42, window.innerWidth / window.innerHeight, 0.12, 260);
const CAMERA_PRESETS = {
  hero:   { pos: [-11.2, 5.4, 12.2], target: [0.0, 1.35, 1.45] },
  front:  { pos: [-2.4, 2.7, 11.4],  target: [0.0, 1.50, 2.30] },
  cutter: { pos: [-4.2, 3.0, 9.4],   target: [0.0, 1.42, 4.10] },
  side:   { pos: [-12.6, 3.8, 0.8],  target: [0.0, 1.45, 0.40] },
  top:    { pos: [-0.8, 16.5, 4.2],  target: [0.0, 1.15, 0.35] },
  rear:   { pos: [8.0, 4.5, -10.5],  target: [0.0, 1.45, -0.60] },
  xray:   { pos: [-9.8, 4.3, 5.4],   target: [0.0, 1.55, 0.60] },
  burrow: { pos: [-9.6, 4.3, 7.6],   target: [0.0, 0.90, 1.75] },
  cnc:    { pos: [-3.4, 2.9, 6.8],   target: [0.0, 1.60, 4.15] },
};

camera.position.set(...CAMERA_PRESETS.hero.pos);

const controls = new OrbitControls(camera, canvas);
controls.enableDamping = true;
controls.dampingFactor = 0.075;
controls.target.set(...CAMERA_PRESETS.hero.target);
controls.minDistance = 3.2;
controls.maxDistance = 32.0;
controls.minPolarAngle = 0.12;
controls.maxPolarAngle = Math.PI * 0.485;
controls.panSpeed = 0.8;
controls.rotateSpeed = 0.85;
controls.zoomSpeed = 1.0;

let cameraTween = null;
function startCameraTween(presetName, duration = 0.60) {
  const p = CAMERA_PRESETS[presetName];
  if (!p) return;
  cameraTween = {
    elapsed: 0,
    duration,
    fromPos: camera.position.clone(),
    toPos: new THREE.Vector3(...p.pos),
    fromTarget: controls.target.clone(),
    toTarget: new THREE.Vector3(...p.target),
  };
}
controls.addEventListener('start', () => {
  cameraTween = null;
});

function enforceCameraBounds(scrollZ) {
  if (controls.target.y < 0.25) controls.target.y = 0.25;
  if (controls.target.y > 6.0) controls.target.y = 6.0;

  const offset = camera.position.clone().sub(controls.target);
  const dist = offset.length();
  if (dist < controls.minDistance) {
    offset.setLength(controls.minDistance);
    camera.position.copy(controls.target).add(offset);
  } else if (dist > controls.maxDistance) {
    offset.setLength(controls.maxDistance);
    camera.position.copy(controls.target).add(offset);
  }

  const minCamY = terrainHeight(camera.position.x, camera.position.z, scrollZ) + 0.65;
  if (camera.position.y < minCamY) {
    camera.position.y = minCamY;
  }
}

// ============================================================================
// 2. Build Centarion CX-9 Rig, Multiphysics Manager & Manufacturing Studio
// ============================================================================

const model = buildCentarionWorld(scene);
const simOverlays = createSimOverlayManager(model);
const mfgStudio = createMfgStudio(scene, model);

// ============================================================================
// 3. Authoritative Live Engineering State (Single Source of Truth)
// ============================================================================

const SECTION_LIMITS = {
  x: { min: -2.8, max: 2.8, def: 0.0 },
  y: { min: 0.1,  max: 3.2, def: 1.55 },
  z: { min: -5.2, max: 5.8, def: 1.2 },
};

function createInitialState() {
  return {
    activeMode: 'orbit',         // 'orbit' | 'drag_whole' | 'drag_part_ik' | 'explode' | 'section'
    activeTab: 'control',        // 'control' | 'cad' | 'sim' | 'mfg'
    drawerOpen: window.innerWidth > 820,
    action: 'excavate',          // 'idle' | 'excavate' | 'walk' | 'dive'
    paused: false,
    simTime: 0,
    walkCycle: 0,
    walkFreq: 0.42,
    terrainScrollZ: 0,
    diveProgress: 0,
    diveTarget: 0,
    explodeRatio: 0,
    explodeTarget: 0,
    section: {
      enabled: false,
      axis: 'x',
      offset: 0.0,
      flip: false,
    },
    parametric: { ...DEFAULT_PARAMETRIC },
    simInputs: { ...DEFAULT_SIM_INPUTS },
    dorsalOpen: 0,
    dorsalTarget: 0,
    helmetOpen: 0,
    helmetTarget: 0,
    xray: false,
    skeletonVisible: false,
    footMode: 'claw',
    cutterFeed: 0.16,
    cutterFeedTarget: 0.16,
    cutterAngle: 0,
    cutterRpm: 18.0,
    cutterThrustKn: DEFAULT_SIM_INPUTS.thrustKn,
    cutterTorqueKnm: DEFAULT_SIM_INPUTS.torqueKnm,
    chassisOffset: { x: 0, y: 0, z: 0 },
    legManualOffsets: {},
    selectedPart: null,
    mfgPreview: { mode: 'none', assemblyStep: 6, sliceLayer: 598 },
    lastNLCommand: null,
    revision: 1,
    updatedBy: 'init',
  };
}

const state = createInitialState();
function bumpRevision(source = 'ui') {
  state.revision++;
  state.updatedBy = source;
}

model.applyParametricGeometry(state.parametric);
let lastKinematics = computeRigKinematics(state);
let lastMetrics = simOverlays.computeMultiphysicsMetrics(state.simInputs, state.parametric, lastKinematics, state);

// ============================================================================
// 4. Direct Pointer Raycasting: 6-DoF Whole Drag, 3-DOF Leg IK, Cutter Feed
// ============================================================================

const raycaster = new THREE.Raycaster();
const pointerNdc = new THREE.Vector2();
const dragPlane = new THREE.Plane();
const dragHitPt = new THREE.Vector3();
const dragStartPt = new THREE.Vector3();

let pointerState = {
  down: false,
  pointerId: null,
  downX: 0,
  downY: 0,
  moved: false,
  dragType: null,
  partId: null,
  initialChassis: null,
  initialFeed: 0,
  initialExplode: 0,
  initialHatch: 0,
  cutterAxisWorld: new THREE.Vector3(0, 0, 1),
  cutterOriginWorld: new THREE.Vector3(),
};

function updatePointerNdc(clientX, clientY) {
  const rect = canvas.getBoundingClientRect();
  pointerNdc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
  pointerNdc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
}

function raycastRig(clientX, clientY) {
  updatePointerNdc(clientX, clientY);
  raycaster.setFromCamera(pointerNdc, camera);
  const hits = raycaster.intersectObjects(model.getInteractiveMeshes(), false);
  for (const h of hits) {
    if (h.object.visible && h.object.userData.partId) {
      return h;
    }
  }
  return null;
}

canvas.addEventListener('pointerdown', (e) => {
  if (e.button !== 0) return;
  pointerState.down = true;
  pointerState.pointerId = e.pointerId;
  pointerState.downX = e.clientX;
  pointerState.downY = e.clientY;
  pointerState.moved = false;
  pointerState.dragType = null;
  pointerState.partId = null;

  const hit = raycastRig(e.clientX, e.clientY);
  if (!hit) {
    controls.enabled = true;
    return;
  }

  const partId = hit.object.userData.partId;
  pointerState.partId = partId;

  if (state.activeMode === 'drag_whole') {
    controls.enabled = false;
    pointerState.dragType = 'whole';
    pointerState.initialChassis = { ...state.chassisOffset };
    const camDir = new THREE.Vector3();
    camera.getWorldDirection(camDir);
    dragPlane.setFromNormalAndCoplanarPoint(camDir.negate(), hit.point);
    dragStartPt.copy(hit.point);
    canvas.setPointerCapture(e.pointerId);
  } else if (state.activeMode === 'drag_part_ik') {
    if (LEG_IDS.includes(partId)) {
      controls.enabled = false;
      pointerState.dragType = 'leg_ik';
      selectPartAndUpdateUI(partId);
      const curFoot = lastKinematics.legs[partId].footWorld;
      const footVec = new THREE.Vector3(curFoot.x, curFoot.y, curFoot.z);
      const camDir = new THREE.Vector3();
      camera.getWorldDirection(camDir);
      dragPlane.setFromNormalAndCoplanarPoint(camDir.negate(), footVec);
      if (raycaster.ray.intersectPlane(dragPlane, dragStartPt)) {
        state.legManualOffsets[partId] = {
          active: true,
          x: curFoot.x,
          y: curFoot.y,
          z: curFoot.z,
          startX: curFoot.x,
          startY: curFoot.y,
          startZ: curFoot.z,
        };
      }
      canvas.setPointerCapture(e.pointerId);
    } else if (partId === 'cutterhead') {
      controls.enabled = false;
      pointerState.dragType = 'cutter_feed';
      selectPartAndUpdateUI('cutterhead');
      pointerState.initialFeed = state.cutterFeed;
      model.headGroup.updateMatrixWorld(true);
      pointerState.cutterAxisWorld.set(0, 0, 1).applyQuaternion(model.headGroup.quaternion).normalize();
      model.cutterRotorGroup.getWorldPosition(pointerState.cutterOriginWorld);
      const camDir = new THREE.Vector3();
      camera.getWorldDirection(camDir);
      dragPlane.setFromNormalAndCoplanarPoint(camDir.negate(), pointerState.cutterOriginWorld);
      raycaster.ray.intersectPlane(dragPlane, dragStartPt);
      canvas.setPointerCapture(e.pointerId);
    } else if (partId === 'head_helmet') {
      controls.enabled = false;
      pointerState.dragType = 'helmet';
      selectPartAndUpdateUI('head_helmet');
      pointerState.initialHatch = state.helmetOpen;
      canvas.setPointerCapture(e.pointerId);
    } else if (partId === 'dorsal_hatches') {
      controls.enabled = false;
      pointerState.dragType = 'dorsal';
      selectPartAndUpdateUI('dorsal_hatches');
      pointerState.initialHatch = state.dorsalOpen;
      canvas.setPointerCapture(e.pointerId);
    } else {
      controls.enabled = true;
    }
  } else if (state.activeMode === 'explode') {
    controls.enabled = false;
    pointerState.dragType = 'explode';
    pointerState.initialExplode = state.explodeTarget;
    canvas.setPointerCapture(e.pointerId);
  }
});

canvas.addEventListener('pointermove', (e) => {
  if (!pointerState.down) return;
  const dxPx = e.clientX - pointerState.downX;
  const dyPx = e.clientY - pointerState.downY;
  if (Math.hypot(dxPx, dyPx) > 5) pointerState.moved = true;

  if (!pointerState.dragType) return;
  updatePointerNdc(e.clientX, e.clientY);
  raycaster.setFromCamera(pointerNdc, camera);

  if (pointerState.dragType === 'whole') {
    if (raycaster.ray.intersectPlane(dragPlane, dragHitPt)) {
      const delta = dragHitPt.clone().sub(dragStartPt);
      state.chassisOffset.x = clamp(pointerState.initialChassis.x + delta.x, -4.5, 4.5);
      state.chassisOffset.y = clamp(pointerState.initialChassis.y + delta.y, -0.25, 2.2);
      state.chassisOffset.z = clamp(pointerState.initialChassis.z + delta.z, -5.0, 5.0);
      bumpRevision('drag_whole');
    }
  } else if (pointerState.dragType === 'leg_ik') {
    const legId = pointerState.partId;
    const manual = state.legManualOffsets[legId];
    if (manual && raycaster.ray.intersectPlane(dragPlane, dragHitPt)) {
      const delta = dragHitPt.clone().sub(dragStartPt);
      const legInfo = lastKinematics.legs[legId];
      const hip = legInfo.hipWorld;
      const side = legInfo.def.side;
      const rawX = manual.startX + delta.x;
      const rawY = manual.startY + delta.y;
      const rawZ = manual.startZ + delta.z;
      const minX = side > 0 ? hip.x + 0.55 : hip.x - 2.65;
      const maxX = side > 0 ? hip.x + 2.65 : hip.x - 0.55;
      manual.x = clamp(rawX, minX, maxX);
      manual.y = clamp(rawY, -0.15, hip.y + 1.25);
      manual.z = clamp(rawZ, hip.z - 1.45, hip.z + 1.45);
      if (state.action === 'walk') state.action = 'idle';
      bumpRevision('drag_leg_ik');
      syncControlSliders();
    }
  } else if (pointerState.dragType === 'cutter_feed') {
    if (raycaster.ray.intersectPlane(dragPlane, dragHitPt)) {
      const delta = dragHitPt.clone().sub(dragStartPt);
      const proj = delta.dot(pointerState.cutterAxisWorld);
      const nextFeed = clamp(pointerState.initialFeed + proj, RIG_SPEC.cutter.feedMin, RIG_SPEC.cutter.feedMax);
      const stepDiff = nextFeed - state.cutterFeed;
      state.cutterFeed = nextFeed;
      state.cutterFeedTarget = nextFeed;
      state.cutterAngle += stepDiff * 4.5;
      bumpRevision('drag_cutter_feed');
      syncControlSliders();
    }
  } else if (pointerState.dragType === 'helmet') {
    state.helmetTarget = clamp(pointerState.initialHatch - dyPx / 180, 0, 1);
    state.helmetOpen = state.helmetTarget;
    bumpRevision('drag_helmet');
  } else if (pointerState.dragType === 'dorsal') {
    state.dorsalTarget = clamp(pointerState.initialHatch - dyPx / 180, 0, 1);
    state.dorsalOpen = state.dorsalTarget;
    bumpRevision('drag_dorsal');
  } else if (pointerState.dragType === 'explode') {
    state.explodeTarget = clamp(pointerState.initialExplode - dyPx / 240, 0, 1);
    state.explodeRatio = state.explodeTarget;
    bumpRevision('drag_explode');
    syncExplodeAndSectionBars();
  }
});

function endPointerDrag(e) {
  if (!pointerState.down) return;
  const wasClick = !pointerState.moved;
  const clickedPart = pointerState.partId;
  const dragType = pointerState.dragType;

  pointerState.down = false;
  pointerState.dragType = null;
  controls.enabled = true;
  if (e && pointerState.pointerId !== null) {
    try { canvas.releasePointerCapture(pointerState.pointerId); } catch {}
  }

  if (wasClick) {
    if (clickedPart) {
      selectPartAndUpdateUI(clickedPart);
      if (state.activeMode === 'drag_part_ik' && clickedPart === 'head_helmet') {
        state.helmetTarget = state.helmetTarget > 0.5 ? 0 : 1;
      } else if (state.activeMode === 'drag_part_ik' && clickedPart === 'dorsal_hatches') {
        state.dorsalTarget = state.dorsalTarget > 0.5 ? 0 : 1;
      }
    } else if (dragType === null) {
      selectPartAndUpdateUI(null);
    }
  }
}

canvas.addEventListener('pointerup', endPointerDrag);
canvas.addEventListener('pointercancel', endPointerDrag);

// ============================================================================
// 5. DOM Element References (5-Zone Unified Shell + 4 Workbench Tabs)
// ============================================================================

const ui = {
  drawer: document.getElementById('ce-drawer'),
  btnDrawer: document.getElementById('btn-drawer-toggle'),
  btnReset: document.getElementById('btn-reset'),
  btnResetDrawer: document.getElementById('btn-reset-drawer'),
  // Topbar KPIs
  kpiSlipSf: document.getElementById('kpi-slip-sf'),
  kpiLegSf: document.getElementById('kpi-leg-sf'),
  kpiBvh: document.getElementById('kpi-bvh'),
  kpiPillSlip: document.getElementById('kpi-pill-slip'),
  kpiPillLeg: document.getElementById('kpi-pill-leg'),
  // Tabs
  tabBtns: Array.from(document.querySelectorAll('[data-tab]')),
  tabPanels: Array.from(document.querySelectorAll('[data-tab-panel]')),
  // Bottom 6-mode bar & inline sub-bars
  modeBtns: Array.from(document.querySelectorAll('[data-mode-btn]')),
  btnSkeleton: document.getElementById('btn-skeleton'),
  btnSkeletonDrawer: document.getElementById('btn-skeleton-drawer'),
  explodeInlineBar: document.getElementById('explode-inline-bar'),
  explodeInlineSlider: document.getElementById('slider-explode-inline'),
  explodeInlineVal: document.getElementById('val-explode-inline'),
  btnExplodeCollapse: document.getElementById('btn-explode-collapse'),
  sectionInlineBar: document.getElementById('section-inline-bar'),
  secAxisBtns: Array.from(document.querySelectorAll('[data-sec-axis]')),
  sectionOffsetSlider: document.getElementById('slider-section-offset'),
  sectionOffsetVal: document.getElementById('val-section-offset'),
  btnSectionFlip: document.getElementById('btn-section-flip'),
  btnSectionClose: document.getElementById('btn-section-close'),
  // NL Bar & Toast
  nlForm: document.getElementById('nl-form'),
  nlInput: document.getElementById('nl-input'),
  nlRunBtn: document.getElementById('nl-run-btn'),
  nlFeedback: document.getElementById('nl-feedback'),
  nlFeedbackText: document.getElementById('nl-feedback-text'),
  btnToastClose: document.getElementById('btn-toast-close'),
  nlChips: Array.from(document.querySelectorAll('[data-nl-chip]')),
  // Part Inspector + 2D Leader Line
  partInspector: document.getElementById('part-inspector'),
  partNameZh: document.getElementById('part-name-zh'),
  partNameEn: document.getElementById('part-name-en'),
  partMaterial: document.getElementById('part-material'),
  partSpecs: document.getElementById('part-specs'),
  btnCloseInspector: document.getElementById('btn-close-inspector'),
  leaderLine: document.getElementById('leader-line'),
  leaderDot: document.getElementById('leader-dot'),
  // Tab 1: Control & Skeleton
  actionBtns: Array.from(document.querySelectorAll('[data-action-btn]')),
  camBtns: Array.from(document.querySelectorAll('[data-cam-btn]')),
  btnPause: document.getElementById('btn-pause'),
  btnFootMode: document.getElementById('btn-foot-mode'),
  btnXray: document.getElementById('btn-xray'),
  btnDorsal: document.getElementById('btn-dorsal'),
  btnHelmet: document.getElementById('btn-helmet'),
  feedSlider: document.getElementById('slider-feed'),
  feedVal: document.getElementById('val-feed'),
  rpmSlider: document.getElementById('slider-rpm'),
  rpmVal: document.getElementById('val-rpm-slider'),
  l1ElevSlider: document.getElementById('slider-l1-elev'),
  l1ElevVal: document.getElementById('val-l1-elev'),
  valGrounded: document.getElementById('val-grounded'),
  valBurialDepth: document.getElementById('val-burial-depth'),
  valBurialPct: document.getElementById('val-burial-pct'),
  valSpeed: document.getElementById('val-speed'),
  badgeSvgState: document.getElementById('svg-state-badge'),
  svgMachinePath: document.getElementById('svg-machine-path'),
  svgCutterDot: document.getElementById('svg-cutter-dot'),
  svgDepthLine: document.getElementById('svg-depth-line'),
  svgDepthText: document.getElementById('svg-depth-text'),
  svgGroundScroll: document.getElementById('svg-ground-scroll'),
  bvhIntegrityPill: document.getElementById('bvh-integrity-pill'),
  partSearch: document.getElementById('part-search'),
  partDirectoryList: document.getElementById('part-directory-list'),
  // Tab 2: Parametric CAD
  btnCadReset: document.getElementById('btn-cad-reset'),
  paramCutter: document.getElementById('param-cutter'),
  valParamCutter: document.getElementById('val-param-cutter'),
  paramShaft: document.getElementById('param-shaft'),
  valParamShaft: document.getElementById('val-param-shaft'),
  paramWall: document.getElementById('param-wall'),
  valParamWall: document.getElementById('val-param-wall'),
  paramSplay: document.getElementById('param-splay'),
  valParamSplay: document.getElementById('val-param-splay'),
  paramGrouser: document.getElementById('param-grouser'),
  valParamGrouser: document.getElementById('val-param-grouser'),
  cadStatusBadge: document.getElementById('cad-status-badge'),
  cadMassKg: document.getElementById('cad-mass-kg'),
  cadMassDelta: document.getElementById('cad-mass-delta'),
  cadShaftSf: document.getElementById('cad-shaft-sf'),
  cadShaftVm: document.getElementById('cad-shaft-vm'),
  cadLegSf: document.getElementById('cad-leg-sf'),
  cadLegVm: document.getElementById('cad-leg-vm'),
  cadSlipSf: document.getElementById('cad-slip-sf'),
  cadMuEff: document.getElementById('cad-mu-eff'),
  // Tab 3: Multiphysics Sim
  simOverloadBanner: document.getElementById('sim-overload-banner'),
  simOverloadDetail: document.getElementById('sim-overload-detail'),
  btnSimPlay: document.getElementById('btn-sim-play'),
  btnFea: document.getElementById('btn-fea'),
  btnDem: document.getElementById('btn-dem'),
  btnSupportPoly: document.getElementById('btn-support-poly'),
  tagFea: document.getElementById('tag-fea'),
  tagDem: document.getElementById('tag-dem'),
  tagPoly: document.getElementById('tag-poly'),
  overlayLegend: document.getElementById('overlay-legend'),
  legendFeaRow: document.getElementById('legend-fea-row'),
  legendDemRow: document.getElementById('legend-dem-row'),
  legendFeaMax: document.getElementById('legend-fea-max'),
  legendDemMax: document.getElementById('legend-dem-max'),
  legendSource: document.getElementById('legend-source'),
  btnSimRated: document.getElementById('btn-sim-rated'),
  btnSimImpact: document.getElementById('btn-sim-impact'),
  simThrust: document.getElementById('sim-thrust'),
  valSimThrust: document.getElementById('val-sim-thrust'),
  simTorque: document.getElementById('sim-torque'),
  valSimTorque: document.getElementById('val-sim-torque'),
  simAdvance: document.getElementById('sim-advance'),
  valSimAdvance: document.getElementById('val-sim-advance'),
  simPreload: document.getElementById('sim-preload'),
  valSimPreload: document.getElementById('val-sim-preload'),
  simDepth: document.getElementById('sim-depth'),
  valSimDepth: document.getElementById('val-sim-depth'),
  badgeSlip: document.getElementById('badge-slip'),
  cellSfSlip: document.getElementById('cell-sf-slip'),
  cellSfTip: document.getElementById('cell-sf-tip'),
  cellSfShaft: document.getElementById('cell-sf-shaft'),
  cellSfLeg: document.getElementById('cell-sf-leg'),
  simSfSlip: document.getElementById('sim-sf-slip'),
  simSfTip: document.getElementById('sim-sf-tip'),
  simSfShaft: document.getElementById('sim-sf-shaft'),
  simSfLeg: document.getElementById('sim-sf-leg'),
  valSpoil: document.getElementById('val-spoil'),
  valTotalFn: document.getElementById('val-total-fn'),
  legBarsGrid: document.getElementById('leg-bars-grid'),
  simAuditTbody: document.getElementById('sim-audit-tbody'),
  // Tab 4: Manufacturing & Downloads
  mfgModeBtns: Array.from(document.querySelectorAll('[data-mfg-mode]')),
  mfgAsmPanel: document.getElementById('mfg-assembly-panel'),
  mfgAsmStepLabel: document.getElementById('mfg-asm-step-label'),
  btnMfgAsmPlay: document.getElementById('btn-mfg-asm-play'),
  sliderMfgAsm: document.getElementById('slider-mfg-asm'),
  mfgAsmDesc: document.getElementById('mfg-asm-desc'),
  mfgSlicePanel: document.getElementById('mfg-slice-panel'),
  mfgSliceLayerLabel: document.getElementById('mfg-slice-layer-label'),
  btnMfgSlicePlay: document.getElementById('btn-mfg-slice-play'),
  sliderMfgSlice: document.getElementById('slider-mfg-slice'),
  mfgCncPanel: document.getElementById('mfg-cnc-panel'),
  btnMfgCncPlay: document.getElementById('btn-mfg-cnc-play'),
  bomFilterBtns: Array.from(document.querySelectorAll('[data-bom-cat]')),
  bomSearch: document.getElementById('bom-search'),
  bomList: document.getElementById('bom-list'),
  bomCountBadge: document.getElementById('bom-count-badge'),
};

// Build 12-Leg Anchor Force Mini-Bars
const legBarEls = {};
if (ui.legBarsGrid) {
  ui.legBarsGrid.innerHTML = '';
  for (const id of LEG_IDS) {
    const shortName = id.slice(4);
    const row = document.createElement('div');
    row.className = 'leg-bar-item';
    row.innerHTML = `
      <span class="leg-bar-label">${shortName}</span>
      <div class="leg-bar-track"><div class="leg-bar-fill" id="bar-fill-${id}"></div></div>
      <span class="leg-bar-val" id="bar-val-${id}">0</span>
    `;
    ui.legBarsGrid.appendChild(row);
    legBarEls[id] = {
      fill: row.querySelector(`#bar-fill-${id}`),
      val: row.querySelector(`#bar-val-${id}`),
    };
  }
}

// ============================================================================
// 6. Part Directory & Multi-Level BOM Renderers
// ============================================================================

const PART_LIST_ALL = Object.values(PART_CATALOG);

function renderPartDirectory(query = '') {
  if (!ui.partDirectoryList) return;
  const q = query.trim().toLowerCase();
  const filtered = PART_LIST_ALL.filter((p) =>
    !q || p.nameZh.toLowerCase().includes(q) || p.nameEn.toLowerCase().includes(q) || p.id.toLowerCase().includes(q)
  );
  ui.partDirectoryList.innerHTML = '';
  for (const p of filtered) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `ce-part-item${state.selectedPart === p.id ? ' active' : ''}`;
    btn.dataset.partSelect = p.id;
    btn.innerHTML = `<span>${p.nameZh}</span><span class="ce-part-code ce-num">${p.id}</span>`;
    btn.addEventListener('click', () => {
      selectPartAndUpdateUI(state.selectedPart === p.id ? null : p.id);
    });
    ui.partDirectoryList.appendChild(btn);
  }
}
renderPartDirectory();

let activeBomCat = 'all';
function renderBomList() {
  if (!ui.bomList) return;
  const q = (ui.bomSearch?.value || '').trim().toLowerCase();
  const allItems = mfgStudio.getBomItems();
  const filtered = allItems.filter((it) => {
    if (activeBomCat !== 'all' && it.cat !== activeBomCat) return false;
    if (!q) return true;
    return (
      it.pn.toLowerCase().includes(q) ||
      it.name.toLowerCase().includes(q) ||
      it.spec.toLowerCase().includes(q) ||
      it.note.toLowerCase().includes(q)
    );
  });
  if (ui.bomCountBadge) ui.bomCountBadge.textContent = `${filtered.length} 项`;
  ui.bomList.innerHTML = '';
  for (const it of filtered) {
    const div = document.createElement('div');
    div.className = 'ce-bom-row';
    div.innerHTML = `
      <div class="ce-bom-top">
        <span><code class="ce-code">${it.pn}</code> ${it.name}</span>
        <span class="ce-bom-mass ce-num">${it.mass}</span>
      </div>
      <div class="ce-bom-meta">${it.spec} · 数量 ${it.qty} · ${it.note}</div>
    `;
    ui.bomList.appendChild(div);
  }
}
renderBomList();

// ============================================================================
// 7. Drawer, Tab, Mode, Section, Parametric, Sim & Manufacturing Controllers
// ============================================================================

function setDrawerOpen(open) {
  state.drawerOpen = Boolean(open);
  document.body.dataset.drawer = state.drawerOpen ? 'open' : 'closed';
  if (ui.drawer) ui.drawer.classList.toggle('collapsed', !state.drawerOpen);
  if (ui.btnDrawer) ui.btnDrawer.setAttribute('aria-expanded', String(state.drawerOpen));
  return state.drawerOpen;
}

function applyResponsiveDrawerDefault() {
  setDrawerOpen(window.innerWidth > 820);
}
applyResponsiveDrawerDefault();

function setTab(tab) {
  const allowed = ['control', 'cad', 'sim', 'mfg'];
  if (!allowed.includes(tab)) return state.activeTab;
  state.activeTab = tab;
  ui.tabBtns.forEach((b) => {
    const act = b.dataset.tab === tab;
    b.classList.toggle('active', act);
    b.setAttribute('aria-selected', String(act));
  });
  ui.tabPanels.forEach((p) => p.classList.toggle('active', p.dataset.tabPanel === tab));
  bumpRevision('tab');
  return state.activeTab;
}

function selectPartAndUpdateUI(partId) {
  const active = model.selectPart(partId);
  state.selectedPart = active;
  if (ui.partInspector) {
    if (active && PART_CATALOG[active]) {
      const info = PART_CATALOG[active];
      ui.partNameZh.textContent = info.nameZh;
      ui.partNameEn.textContent = `${info.nameEn} (${info.id})`;
      ui.partMaterial.textContent = info.material;
      ui.partSpecs.textContent = info.specs;
      ui.partInspector.hidden = false;
    } else {
      ui.partInspector.hidden = true;
    }
  }
  renderPartDirectory(ui.partSearch?.value || '');
  updateLeaderLine();
  return active;
}

function updateLeaderLine() {
  if (!ui.leaderLine || !ui.leaderDot) return;
  if (!state.selectedPart || !ui.partInspector || ui.partInspector.hidden || document.body.classList.contains('ce-ui-hidden')) {
    ui.leaderLine.setAttribute('visibility', 'hidden');
    ui.leaderDot.setAttribute('visibility', 'hidden');
    return;
  }
  const wPt = model.getPartWorldCenter(state.selectedPart);
  if (!wPt) {
    ui.leaderLine.setAttribute('visibility', 'hidden');
    ui.leaderDot.setAttribute('visibility', 'hidden');
    return;
  }
  const proj = projectToViewport(wPt);
  if (!proj.visible) {
    ui.leaderLine.setAttribute('visibility', 'hidden');
    ui.leaderDot.setAttribute('visibility', 'hidden');
    return;
  }
  const cardRect = ui.partInspector.getBoundingClientRect();
  const x1 = cardRect.right - 8;
  const y1 = cardRect.top + 14;
  ui.leaderLine.setAttribute('x1', String(Math.round(x1)));
  ui.leaderLine.setAttribute('y1', String(Math.round(y1)));
  ui.leaderLine.setAttribute('x2', String(proj.x));
  ui.leaderLine.setAttribute('y2', String(proj.y));
  ui.leaderLine.setAttribute('visibility', 'visible');
  ui.leaderDot.setAttribute('cx', String(proj.x));
  ui.leaderDot.setAttribute('cy', String(proj.y));
  ui.leaderDot.setAttribute('visibility', 'visible');
}

function showToast(msg, { isError = false, active = true } = {}) {
  if (!ui.nlFeedback || !ui.nlFeedbackText) return;
  ui.nlFeedback.hidden = false;
  ui.nlFeedbackText.textContent = msg;
  ui.nlFeedback.classList.toggle('is-error', isError);
  ui.nlFeedback.classList.toggle('is-active', active && !isError);
}

function syncExplodeAndSectionBars() {
  if (ui.explodeInlineBar) {
    ui.explodeInlineBar.hidden = state.activeMode !== 'explode';
  }
  if (ui.explodeInlineSlider && ui.explodeInlineVal) {
    const pct = Math.round(state.explodeTarget * 100);
    ui.explodeInlineSlider.value = String(pct);
    ui.explodeInlineVal.textContent = `${pct}%`;
  }
  if (ui.sectionInlineBar) {
    ui.sectionInlineBar.hidden = !(state.activeMode === 'section' || state.section.enabled);
  }
  if (ui.secAxisBtns) {
    ui.secAxisBtns.forEach((b) => b.classList.toggle('active', b.dataset.secAxis === state.section.axis));
  }
  if (ui.sectionOffsetSlider && ui.sectionOffsetVal) {
    const lim = SECTION_LIMITS[state.section.axis] || SECTION_LIMITS.x;
    ui.sectionOffsetSlider.min = String(lim.min);
    ui.sectionOffsetSlider.max = String(lim.max);
    ui.sectionOffsetSlider.value = state.section.offset.toFixed(2);
    ui.sectionOffsetVal.textContent = `${state.section.offset.toFixed(2)} m`;
  }
}

function syncControlSliders() {
  if (ui.feedSlider && ui.feedVal) {
    ui.feedSlider.value = state.cutterFeedTarget.toFixed(2);
    ui.feedVal.textContent = `${state.cutterFeedTarget.toFixed(2)} m`;
  }
  if (ui.rpmSlider && ui.rpmVal) {
    ui.rpmSlider.value = state.cutterRpm.toFixed(1);
    ui.rpmVal.textContent = `${state.cutterRpm.toFixed(1)} rpm`;
  }
  if (ui.l1ElevSlider && ui.l1ElevVal) {
    const l1Y = clamp(lastKinematics.legs.leg_L1?.footWorld?.y ?? 0, -0.10, 0.90);
    ui.l1ElevSlider.value = l1Y.toFixed(2);
    ui.l1ElevVal.textContent = `${l1Y >= 0 ? '+' : ''}${l1Y.toFixed(2)} m`;
  }
}

function syncParametricSliders() {
  const p = state.parametric;
  if (ui.paramCutter) ui.paramCutter.value = p.cutterDiameterM.toFixed(2);
  if (ui.valParamCutter) ui.valParamCutter.textContent = `${p.cutterDiameterM.toFixed(2)} m`;
  if (ui.paramShaft) ui.paramShaft.value = String(p.shaftOdMm);
  if (ui.valParamShaft) ui.valParamShaft.textContent = `${p.shaftOdMm} mm`;
  if (ui.paramWall) ui.paramWall.value = String(p.boxWallTMm);
  if (ui.valParamWall) ui.valParamWall.textContent = `${p.boxWallTMm} mm`;
  if (ui.paramSplay) ui.paramSplay.value = String(p.legSplayDeg);
  if (ui.valParamSplay) ui.valParamSplay.textContent = `${p.legSplayDeg}°`;
  if (ui.paramGrouser) ui.paramGrouser.value = String(p.grouserDepthMm);
  if (ui.valParamGrouser) ui.valParamGrouser.textContent = `${p.grouserDepthMm} mm`;
}

function syncSimSliders() {
  const s = state.simInputs;
  if (ui.simThrust) ui.simThrust.value = String(s.thrustKn);
  if (ui.valSimThrust) ui.valSimThrust.textContent = `${Math.round(s.thrustKn)} kN`;
  if (ui.simTorque) ui.simTorque.value = String(s.torqueKnm);
  if (ui.valSimTorque) ui.valSimTorque.textContent = `${s.torqueKnm.toFixed(1)} kN·m`;
  if (ui.simAdvance) ui.simAdvance.value = String(s.advanceMms);
  if (ui.valSimAdvance) ui.valSimAdvance.textContent = `${Math.round(s.advanceMms)} mm/s`;
  if (ui.simPreload) ui.simPreload.value = String(s.preloadKn);
  if (ui.valSimPreload) ui.valSimPreload.textContent = `${Math.round(s.preloadKn)} kN/腿`;
  if (ui.simDepth) ui.simDepth.value = s.overburdenM.toFixed(1);
  if (ui.valSimDepth) ui.valSimDepth.textContent = `${s.overburdenM.toFixed(1)} m`;
}

function syncMfgUI() {
  const ms = mfgStudio.getState();
  state.mfgPreview = ms;
  ui.mfgModeBtns.forEach((b) => b.classList.toggle('active', b.dataset.mfgMode === ms.mode));
  if (ui.mfgAsmPanel) ui.mfgAsmPanel.hidden = ms.mode !== 'assembly';
  if (ui.mfgSlicePanel) ui.mfgSlicePanel.hidden = ms.mode !== 'slice';
  if (ui.mfgCncPanel) ui.mfgCncPanel.hidden = ms.mode !== 'cnc';

  const stepIdx = clamp(Math.ceil(ms.assemblyStep), 1, 6);
  const stepMeta = ASSEMBLY_STEPS[stepIdx - 1] || ASSEMBLY_STEPS[5];
  if (ui.mfgAsmStepLabel) ui.mfgAsmStepLabel.textContent = `Step ${stepIdx} / 6`;
  if (ui.mfgAsmDesc) ui.mfgAsmDesc.textContent = stepMeta.desc;
  if (ui.sliderMfgAsm) ui.sliderMfgAsm.value = ms.assemblyStep.toFixed(2);
  if (ui.btnMfgAsmPlay) {
    ui.btnMfgAsmPlay.textContent = ms.assemblyPlaying ? '暂停播放' : '播放动画';
    ui.btnMfgAsmPlay.classList.toggle('active', ms.assemblyPlaying);
  }

  if (ui.mfgSliceLayerLabel) ui.mfgSliceLayerLabel.textContent = `Layer ${ms.sliceLayer} / 598 (Z = ${ms.sliceZMm.toFixed(1)} mm)`;
  if (ui.sliderMfgSlice) ui.sliderMfgSlice.value = String(ms.sliceLayer);
  if (ui.btnMfgSlicePlay) {
    ui.btnMfgSlicePlay.textContent = ms.slicePlaying ? '暂停逐层' : '逐层播放';
    ui.btnMfgSlicePlay.classList.toggle('active', ms.slicePlaying);
  }
  if (ui.btnMfgCncPlay) {
    ui.btnMfgCncPlay.textContent = ms.cncPlaying ? '仿真中' : '已暂停';
    ui.btnMfgCncPlay.classList.toggle('active', ms.cncPlaying);
  }
}

function syncButtonsToState() {
  document.body.dataset.mode = state.activeMode;
  ui.modeBtns.forEach((b) => b.classList.toggle('active', b.dataset.modeBtn === state.activeMode));
  ui.actionBtns.forEach((b) => b.classList.toggle('active', b.dataset.actionBtn === state.action));

  if (ui.btnSkeleton) {
    ui.btnSkeleton.classList.toggle('active', state.skeletonVisible);
    ui.btnSkeleton.setAttribute('aria-pressed', String(state.skeletonVisible));
  }
  if (ui.btnSkeletonDrawer) ui.btnSkeletonDrawer.classList.toggle('active', state.skeletonVisible);
  if (ui.btnSupportPoly) ui.btnSupportPoly.classList.toggle('active', state.skeletonVisible);
  if (ui.tagPoly) ui.tagPoly.textContent = state.skeletonVisible ? '开' : '关';

  if (ui.btnXray) ui.btnXray.classList.toggle('active', state.xray);
  if (ui.btnFootMode) {
    ui.btnFootMode.textContent = state.footMode === 'claw' ? '尖足 ✓ / 履带足' : '尖足 / 履带足 ✓';
    ui.btnFootMode.classList.toggle('active', state.footMode === 'track');
  }
  if (ui.btnPause) ui.btnPause.textContent = state.paused ? '继续' : '暂停';
  if (ui.btnSimPlay) {
    ui.btnSimPlay.textContent = state.paused ? '已暂停' : '仿真运行中';
    ui.btnSimPlay.classList.toggle('active', !state.paused);
  }
  if (ui.btnDorsal) ui.btnDorsal.classList.toggle('active', state.dorsalTarget > 0.3);
  if (ui.btnHelmet) ui.btnHelmet.classList.toggle('active', state.helmetTarget > 0.3);

  const ov = simOverlays.getCounts();
  if (ui.btnFea) ui.btnFea.classList.toggle('active', ov.feaVisible);
  if (ui.tagFea) ui.tagFea.textContent = ov.feaVisible ? '开' : '关';
  if (ui.btnDem) ui.btnDem.classList.toggle('active', ov.demVisible);
  if (ui.tagDem) ui.tagDem.textContent = ov.demVisible ? '开' : '关';

  if (ui.overlayLegend) {
    const anyOv = ov.feaVisible || ov.demVisible;
    ui.overlayLegend.hidden = !anyOv;
    if (anyOv) {
      const fea = simOverlays.getFeaData();
      const dem = simOverlays.getDemData();
      ui.legendFeaRow.hidden = !ov.feaVisible;
      ui.legendDemRow.hidden = !ov.demVisible;
      ui.legendFeaMax.textContent = `${lastMetrics.legVmMpa.toFixed(1)} MPa · SF ${lastMetrics.legSf.toFixed(2)}`;
      ui.legendDemMax.textContent = `${Math.round(dem.max_force_n)} N · ${dem.particles.length} 颗粒`;
      const srcs = simOverlays.getDataSources();
      const real = srcs.fea.startsWith('solver') || srcs.dem.startsWith('solver');
      ui.legendSource.textContent = real ? '真实求解器数据' : '物理标定场预览';
    }
  }

  syncExplodeAndSectionBars();
  syncControlSliders();
  syncParametricSliders();
  syncSimSliders();
  syncMfgUI();
}

function updateAuditTableFromBundle() {
  const b = simOverlays.getSolverBaselines();
  if (ui.bvhIntegrityPill) {
    ui.bvhIntegrityPill.textContent = `${b.bvhPairs.toLocaleString()} 对 · ${b.bvhClashes} 新增穿模 · 最小间隙 ${b.bvhMinClearanceMm.toFixed(2)} mm`;
  }
  if (ui.kpiBvh) {
    ui.kpiBvh.textContent = `BVH ${b.bvhClashes} 穿模`;
  }
  if (ui.simAuditTbody) {
    ui.simAuditTbody.innerHTML = `
      <tr><td>MuJoCo 抗滑 SF</td><td class="c-bad">${b.dynR0SlipSf.toFixed(2)}</td><td class="c-ok">${b.dynR1SlipSf.toFixed(2)}</td></tr>
      <tr><td>MuJoCo 抗倾覆 SF</td><td class="c-bad">${b.dynR0TipSf.toFixed(2)}</td><td class="c-ok">${b.dynR1TipSf.toFixed(2)}</td></tr>
      <tr><td>CalculiX 主轴 SF</td><td class="c-bad">${b.shaftR0Sf.toFixed(2)}</td><td class="c-ok">${b.shaftR1Sf.toFixed(2)}</td></tr>
      <tr><td>CalculiX 箱梁 SF (${b.legMeshLabel})</td><td class="c-bad">${b.legR0Sf.toFixed(2)}</td><td class="c-ok">${b.legR1Sf.toFixed(2)}</td></tr>
      <tr><td>C++20 DEM 排渣</td><td>—</td><td class="c-ok">${b.demSpoilM3h.toFixed(1)} m³/h</td></tr>
    `;
  }
}

function setCellSeverity(el, val, minSafe, warnMargin = 0.25) {
  if (!el) return;
  el.classList.toggle('is-danger', val < minSafe);
  el.classList.toggle('is-warn', val >= minSafe && val < minSafe + warnMargin);
}

function updateTelemetryAndSvg(kinematics, metrics) {
  // 1) Topbar live KPIs
  if (ui.kpiSlipSf) ui.kpiSlipSf.textContent = `SF ${metrics.antiSlipSf.toFixed(2)}`;
  if (ui.kpiLegSf) ui.kpiLegSf.textContent = `SF ${metrics.legSf.toFixed(2)}`;
  setCellSeverity(ui.kpiPillSlip, metrics.antiSlipSf, 1.50, 0.35);
  setCellSeverity(ui.kpiPillLeg, metrics.legSf, 2.00, 0.30);

  // 2) Tab 1: Sand burial & Cross-section SVG
  if (ui.valGrounded) ui.valGrounded.textContent = `${kinematics.groundedCount} / 12`;
  if (ui.valBurialDepth) ui.valBurialDepth.textContent = `${kinematics.burialDepth.toFixed(2)}m`;
  if (ui.valBurialPct) ui.valBurialPct.textContent = `${kinematics.burialPct}%`;
  if (ui.valSpeed) ui.valSpeed.textContent = `${kinematics.groundSpeed.toFixed(2)} m/s`;

  if (ui.svgMachinePath) {
    if (ui.badgeSvgState) {
      ui.badgeSvgState.textContent = state.paused ? 'PAUSED' : 'LIVE';
      ui.badgeSvgState.classList.toggle('paused', state.paused);
    }
    const mapX = (z) => clamp(122 + z * 13.2, 8, 252);
    const mapY = (y) => clamp(42 - y * 11.2, 6, 92);
    const nodes = [kinematics.tail, ...kinematics.bays.slice().reverse(), kinematics.head];
    ui.svgMachinePath.setAttribute('points', nodes.map((n) => `${mapX(n.z).toFixed(1)},${mapY(n.y).toFixed(1)}`).join(' '));

    const nx = mapX(kinematics.noseZ);
    const ny = mapY(kinematics.noseY);
    ui.svgCutterDot.setAttribute('cx', nx.toFixed(1));
    ui.svgCutterDot.setAttribute('cy', ny.toFixed(1));

    if (kinematics.burialDepth > 0.05) {
      ui.svgDepthLine.setAttribute('x1', nx.toFixed(1));
      ui.svgDepthLine.setAttribute('y1', '42');
      ui.svgDepthLine.setAttribute('x2', nx.toFixed(1));
      ui.svgDepthLine.setAttribute('y2', ny.toFixed(1));
      ui.svgDepthLine.style.opacity = '1';
      ui.svgDepthText.setAttribute('x', Math.min(212, nx + 5).toFixed(1));
      ui.svgDepthText.setAttribute('y', Math.min(88, (42 + ny) * 0.5 + 3).toFixed(1));
      ui.svgDepthText.textContent = `-${kinematics.burialDepth.toFixed(2)}m`;
      ui.svgDepthText.style.opacity = '1';
    } else {
      ui.svgDepthLine.style.opacity = '0';
      ui.svgDepthText.style.opacity = '0';
    }
    if (ui.svgGroundScroll) {
      const shift = -((state.terrainScrollZ * 13.2) % 26);
      ui.svgGroundScroll.setAttribute('transform', `translate(${shift.toFixed(1)}, 0)`);
    }
  }

  // 3) Tab 2: Parametric CAD Summary Card
  if (ui.cadMassKg) ui.cadMassKg.textContent = `${metrics.totalMassKg.toLocaleString()} kg`;
  if (ui.cadMassDelta) ui.cadMassDelta.textContent = `基准 ${metrics.massDeltaKg >= 0 ? '+' : ''}${metrics.massDeltaKg} kg`;
  if (ui.cadShaftSf) ui.cadShaftSf.textContent = `SF ${metrics.shaftSf.toFixed(2)}`;
  if (ui.cadShaftVm) ui.cadShaftVm.textContent = `${metrics.shaftVmMpa.toFixed(1)} MPa (Sy 930)`;
  if (ui.cadLegSf) ui.cadLegSf.textContent = `SF ${metrics.legSf.toFixed(2)}`;
  if (ui.cadLegVm) ui.cadLegVm.textContent = `${metrics.legVmMpa.toFixed(1)} MPa (Sy 345)`;
  if (ui.cadSlipSf) ui.cadSlipSf.textContent = `SF ${metrics.antiSlipSf.toFixed(2)}`;
  if (ui.cadMuEff) ui.cadMuEff.textContent = `μ_eff = ${metrics.muEff.toFixed(2)}`;
  if (ui.cadStatusBadge) {
    if (metrics.anyOverload) {
      ui.cadStatusBadge.textContent = '安全系数不足';
      ui.cadStatusBadge.className = 'ce-pill-danger';
    } else if (metrics.legSf < 2.25 || metrics.antiSlipSf < 1.80) {
      ui.cadStatusBadge.textContent = '裕度偏紧';
      ui.cadStatusBadge.className = 'ce-pill-warn';
    } else {
      ui.cadStatusBadge.textContent = '全部达标';
      ui.cadStatusBadge.className = 'ce-pill-ok';
    }
  }

  // 4) Tab 3: Multiphysics Safety Cards + Red Overload Alarm Banner + 12-Leg Bars
  if (ui.simSfSlip) ui.simSfSlip.textContent = metrics.antiSlipSf.toFixed(2);
  if (ui.simSfTip) ui.simSfTip.textContent = metrics.antiTippingSf.toFixed(2);
  if (ui.simSfShaft) ui.simSfShaft.textContent = metrics.shaftSf.toFixed(2);
  if (ui.simSfLeg) ui.simSfLeg.textContent = metrics.legSf.toFixed(2);
  if (ui.valSpoil) ui.valSpoil.textContent = `${metrics.spoilM3h.toFixed(1)} m³/h (${metrics.spoilKgs.toFixed(1)} kg/s)`;
  if (ui.valTotalFn) ui.valTotalFn.textContent = `${metrics.totalNormalKn.toFixed(1)} kN`;

  setCellSeverity(ui.cellSfSlip, metrics.antiSlipSf, 1.50, 0.30);
  setCellSeverity(ui.cellSfTip, metrics.antiTippingSf, 1.50, 0.30);
  setCellSeverity(ui.cellSfShaft, metrics.shaftSf, 2.00, 0.50);
  setCellSeverity(ui.cellSfLeg, metrics.legSf, 2.00, 0.30);

  if (ui.simOverloadBanner && ui.simOverloadDetail) {
    ui.simOverloadBanner.hidden = !metrics.anyOverload;
    if (metrics.anyOverload) {
      ui.simOverloadDetail.textContent = `触发工程门限：${metrics.overloads.join(' · ')}。建议增大撑紧力、加厚箱梁或降低外载。`;
    }
  }

  if (ui.badgeSlip) {
    if (metrics.anyOverload) {
      ui.badgeSlip.textContent = '过载告警';
      ui.badgeSlip.className = 'ce-pill-danger';
    } else if (metrics.antiSlipSf < 1.80) {
      ui.badgeSlip.textContent = '临界锚固';
      ui.badgeSlip.className = 'ce-pill-warn';
    } else {
      ui.badgeSlip.textContent = '稳定锚固';
      ui.badgeSlip.className = 'ce-pill-ok';
    }
  }

  for (const id of LEG_IDS) {
    const el = legBarEls[id];
    if (!el) continue;
    const kn = metrics.perLegKn[id] || 0;
    const pct = clamp((kn / 65) * 100, 0, 100);
    el.fill.style.width = `${pct.toFixed(0)}%`;
    el.fill.classList.toggle('swing', kn < 0.5);
    el.val.textContent = `${kn.toFixed(0)}`;
  }

  // Update FEA legend text live if visible
  if (ui.legendFeaMax && simOverlays.getCounts().feaVisible) {
    ui.legendFeaMax.textContent = `${metrics.legVmMpa.toFixed(1)} MPa · SF ${metrics.legSf.toFixed(2)}`;
  }
}

// ============================================================================
// 8. State Mutators & Standard `window.CANTUS_ENG` Bidirectional API
// ============================================================================

function recomputeAndApplyImmediately() {
  lastKinematics = computeRigKinematics(state);
  lastMetrics = simOverlays.computeMultiphysicsMetrics(state.simInputs, state.parametric, lastKinematics, state);
  model.applyPose(lastKinematics, state);
  model.updateSkeletonAvatar(lastKinematics, state, lastMetrics.perLegKn);
  syncButtonsToState();
  updateTelemetryAndSvg(lastKinematics, lastMetrics);
}

function setMode(mode) {
  const allowed = ['orbit', 'drag_whole', 'drag_part_ik', 'explode', 'section'];
  if (!allowed.includes(mode)) return state.activeMode;
  state.activeMode = mode;
  if (mode === 'explode' && state.explodeTarget < 0.1) {
    state.explodeTarget = 0.65;
    state.action = 'idle';
    state.diveTarget = 0;
    state.diveProgress = 0;
  }
  if (mode === 'section' && !state.section.enabled) {
    setSection({ enabled: true, axis: state.section.axis || 'x', offset: state.section.offset });
  }
  bumpRevision('mode');
  syncButtonsToState();
  return state.activeMode;
}

function setSection(patch = {}) {
  if (typeof patch.axis === 'string' && ['x', 'y', 'z'].includes(patch.axis.toLowerCase())) {
    const ax = patch.axis.toLowerCase();
    if (ax !== state.section.axis && patch.offset == null) {
      state.section.offset = SECTION_LIMITS[ax].def;
    }
    state.section.axis = ax;
  }
  if (typeof patch.offset === 'number' && Number.isFinite(patch.offset)) {
    const lim = SECTION_LIMITS[state.section.axis] || SECTION_LIMITS.x;
    state.section.offset = clamp(patch.offset, lim.min, lim.max);
  }
  if (typeof patch.flip === 'boolean') {
    state.section.flip = patch.flip;
  }
  if (typeof patch.enabled === 'boolean') {
    state.section.enabled = patch.enabled;
  }
  model.setSectionPlane(state.section);
  bumpRevision('section');
  syncButtonsToState();
  return { ...state.section };
}

function setParametric(patch = {}) {
  const p = state.parametric;
  if (patch.cutterDiameterM != null) p.cutterDiameterM = clamp(Number(patch.cutterDiameterM), 2.00, 2.80);
  if (patch.shaftOdMm != null) p.shaftOdMm = clamp(Number(patch.shaftOdMm), 240, 380);
  if (patch.boxWallTMm != null) p.boxWallTMm = clamp(Number(patch.boxWallTMm), 12, 30);
  if (patch.legSplayDeg != null) p.legSplayDeg = clamp(Number(patch.legSplayDeg), 28, 48);
  if (patch.grouserDepthMm != null) p.grouserDepthMm = clamp(Number(patch.grouserDepthMm), 80, 260);
  model.applyParametricGeometry(p);
  bumpRevision('parametric');
  recomputeAndApplyImmediately();
  return { ...p };
}

function resetParametric() {
  state.parametric = { ...DEFAULT_PARAMETRIC };
  model.applyParametricGeometry(state.parametric);
  bumpRevision('parametric_reset');
  recomputeAndApplyImmediately();
  return { ...state.parametric };
}

function setSimInputs(patch = {}) {
  const s = state.simInputs;
  if (patch.thrustKn != null) s.thrustKn = clamp(Number(patch.thrustKn), 100, 270);
  if (patch.torqueKnm != null) s.torqueKnm = clamp(Number(patch.torqueKnm), 50, 142.5);
  if (patch.advanceMms != null) s.advanceMms = clamp(Number(patch.advanceMms), 10, 40);
  if (patch.preloadKn != null) s.preloadKn = clamp(Number(patch.preloadKn), 24, 60);
  if (patch.overburdenM != null) s.overburdenM = clamp(Number(patch.overburdenM), 2.0, 7.5);
  state.cutterThrustKn = s.thrustKn;
  state.cutterTorqueKnm = s.torqueKnm;
  bumpRevision('sim_inputs');
  recomputeAndApplyImmediately();
  return { ...s };
}

function setSimRunning(running) {
  return !setPaused(!running);
}

function setMfgMode(mode, autoPlay = false) {
  const actual = mfgStudio.setMode(mode, {
    autoPlay,
    getCurrentXray: () => state.xray,
    setXrayFn: (v) => {
      state.xray = Boolean(v);
      model.setXray(state.xray);
    },
  });
  state.mfgPreview = mfgStudio.getState();
  if (actual === 'assembly' || actual === 'slice') {
    state.explodeTarget = 0;
    state.explodeRatio = 0;
    state.diveTarget = 0;
    state.diveProgress = 0;
    state.action = 'idle';
  }
  if (actual === 'cnc') {
    startCameraTween('cnc', 0.55);
  }
  bumpRevision('mfg_mode');
  recomputeAndApplyImmediately();
  return actual;
}

function setAssemblyStep(step) {
  const val = mfgStudio.setAssemblyStep(step);
  state.mfgPreview = mfgStudio.getState();
  bumpRevision('mfg_assembly');
  recomputeAndApplyImmediately();
  return val;
}

function setSliceLayer(layer) {
  const val = mfgStudio.setSliceLayer(layer);
  state.mfgPreview = mfgStudio.getState();
  bumpRevision('mfg_slice');
  syncMfgUI();
  return val;
}

function setExplode(ratio) {
  const v = clamp(Number(ratio) || 0, 0, 1);
  state.explodeTarget = v;
  state.explodeRatio = v;
  if (v > 0.05) {
    state.action = 'idle';
    state.diveTarget = 0;
    state.diveProgress = 0;
  }
  bumpRevision('explode');
  recomputeAndApplyImmediately();
  return v;
}

function setXray(enabled) {
  state.xray = Boolean(enabled);
  model.setXray(state.xray);
  bumpRevision('xray');
  syncButtonsToState();
  return state.xray;
}

function setSkeleton(enabled) {
  state.skeletonVisible = Boolean(enabled);
  model.setSkeletonVisible(state.skeletonVisible);
  model.updateSkeletonAvatar(lastKinematics, state, lastMetrics.perLegKn);
  bumpRevision('skeleton');
  syncButtonsToState();
  return state.skeletonVisible;
}

function setFootMode(mode) {
  state.footMode = mode === 'track' ? 'track' : 'claw';
  model.setFootMode(state.footMode);
  bumpRevision('foot_mode');
  recomputeAndApplyImmediately();
  return state.footMode;
}

function setOverlays(opts = {}) {
  simOverlays.setOverlays(opts);
  bumpRevision('overlays');
  syncButtonsToState();
  return simOverlays.getCounts();
}

function setCameraView(preset) {
  if (CAMERA_PRESETS[preset]) {
    startCameraTween(preset, 0.55);
    return true;
  }
  return false;
}

function setPaused(p) {
  state.paused = Boolean(p);
  bumpRevision('pause');
  syncButtonsToState();
  return state.paused;
}

function setAction(action) {
  const allowed = ['idle', 'excavate', 'walk', 'dive'];
  if (!allowed.includes(action)) return state.action;
  if (mfgStudio.getState().mode !== 'none') setMfgMode('none');
  state.action = action;
  state.paused = false;
  if (action === 'excavate') {
    state.legManualOffsets = {};
    state.diveTarget = 0;
    state.diveProgress = 0;
    state.explodeTarget = 0;
    state.cutterRpm = 18.0;
    state.simInputs.thrustKn = 180.0;
    state.simInputs.torqueKnm = 95.0;
    state.cutterThrustKn = 180.0;
    state.cutterTorqueKnm = 95.0;
    state.cutterFeedTarget = Math.max(state.cutterFeedTarget, 0.36);
  } else if (action === 'walk') {
    state.legManualOffsets = {};
    state.diveTarget = 0;
    state.diveProgress = 0;
    state.explodeTarget = 0;
    state.cutterRpm = 6.0;
  } else if (action === 'dive') {
    state.legManualOffsets = {};
    state.explodeTarget = 0;
    state.cutterRpm = 18.0;
    state.simInputs.thrustKn = 180.0;
    state.simInputs.torqueKnm = 95.0;
    state.cutterThrustKn = 180.0;
    state.cutterTorqueKnm = 95.0;
    state.diveProgress = Math.max(state.diveProgress, 0.08);
    state.diveTarget = 0.88;
  } else {
    state.cutterRpm = 4.0;
  }
  bumpRevision('action');
  recomputeAndApplyImmediately();
  return state.action;
}

function setUiVisible(visible) {
  document.body.classList.toggle('ce-ui-hidden', !visible);
  updateLeaderLine();
  return Boolean(visible);
}

function resetPose() {
  const keepTab = state.activeTab;
  const keepDrawer = state.drawerOpen;
  const fresh = createInitialState();
  Object.assign(state, fresh);
  state.activeTab = keepTab;
  state.drawerOpen = keepDrawer;
  mfgStudio.setMode('none');
  state.mfgPreview = mfgStudio.getState();
  model.setXray(false);
  model.setSkeletonVisible(false);
  model.setFootMode('claw');
  model.setSectionPlane({ enabled: false });
  model.applyParametricGeometry(state.parametric);
  simOverlays.setOverlays({ fea: false, dem: false });
  selectPartAndUpdateUI(null);
  startCameraTween('hero', 0.55);
  bumpRevision('reset');
  recomputeAndApplyImmediately();
  showToast('已复位 Centarion CX-9 整机姿态、参数、剖切面与视角');
  return getLiveState();
}

function getCameraViewMatrixArray() {
  camera.updateMatrixWorld(true);
  return Array.from(camera.matrixWorldInverse.elements, (n) => Number(n.toFixed(5)));
}

function getLiveState() {
  const ov = simOverlays.getCounts();
  const ms = mfgStudio.getState();
  return {
    activeMode: state.activeMode,
    activeTab: state.activeTab,
    drawerOpen: state.drawerOpen,
    cameraViewMatrix: getCameraViewMatrixArray(),
    section: { ...state.section },
    explodeRatio: Number(state.explodeRatio.toFixed(3)),
    skeletonVisible: state.skeletonVisible,
    parametric: { ...state.parametric },
    simInputs: { ...state.simInputs },
    simSafety: {
      antiSlipSf: lastMetrics.antiSlipSf,
      antiTippingSf: lastMetrics.antiTippingSf,
      shaftSf: lastMetrics.shaftSf,
      legSf: lastMetrics.legSf,
      shaftVmMpa: lastMetrics.shaftVmMpa,
      legVmMpa: lastMetrics.legVmMpa,
      totalMassKg: lastMetrics.totalMassKg,
      spoilM3h: lastMetrics.spoilM3h,
      anyOverload: lastMetrics.anyOverload,
      overloads: lastMetrics.overloads.slice(),
    },
    mfgPreview: { ...ms },
    action: state.action,
    paused: state.paused,
    simTime: Number(state.simTime.toFixed(3)),
    cutterFeed: Number(state.cutterFeed.toFixed(4)),
    cutterRpm: Number(state.cutterRpm.toFixed(2)),
    cutterThrustKn: Number(state.simInputs.thrustKn.toFixed(1)),
    cutterTorqueKnm: Number(state.simInputs.torqueKnm.toFixed(1)),
    dorsalOpen: Number(state.dorsalOpen.toFixed(3)),
    helmetOpen: Number(state.helmetOpen.toFixed(3)),
    diveProgress: Number(state.diveProgress.toFixed(3)),
    burialDepthM: Number(lastKinematics.burialDepth.toFixed(3)),
    burialPct: lastKinematics.burialPct,
    groundedLegs: lastKinematics.groundedCount,
    groundSpeedMs: Number(lastKinematics.groundSpeed.toFixed(3)),
    xray: state.xray,
    footMode: state.footMode,
    selectedPart: state.selectedPart,
    chassisOffset: { ...state.chassisOffset },
    overlays: { fea: ov.feaVisible, dem: ov.demVisible },
    antiSlipSf: lastMetrics.antiSlipSf,
    slipAlarm: lastMetrics.slipAlarm,
    revision: state.revision,
    updatedBy: state.updatedBy,
    legs: Object.fromEntries(
      LEG_IDS.map((id) => {
        const l = lastKinematics.legs[id];
        return [id, {
          footWorld: {
            x: Number(l.footWorld.x.toFixed(4)),
            y: Number(l.footWorld.y.toFixed(4)),
            z: Number(l.footWorld.z.toFixed(4)),
          },
          ik: {
            yaw: Number(l.ik.yaw.toFixed(4)),
            hipPitch: Number(l.ik.hipPitch.toFixed(4)),
            kneePitch: Number(l.ik.kneePitch.toFixed(4)),
          },
          inStance: l.inStance,
          manual: l.manual,
          reactionKn: lastMetrics.perLegKn[id] || 0,
        }];
      })
    ),
  };
}

function execNaturalLanguage(rawText) {
  const live = getLiveState();
  const plan = compileNaturalLanguage(rawText, live);
  state.lastNLCommand = { text: rawText, ...plan };

  showToast(plan.summary, { isError: !plan.ok, active: true });
  if (!plan.ok) {
    return { ok: false, command: plan, state: getLiveState() };
  }

  const p = plan.patch || {};
  if (p.reset) {
    resetPose();
    return { ok: true, command: plan, state: getLiveState() };
  }

  if (p.tab) setTab(p.tab);
  if (typeof p.drawerOpen === 'boolean') setDrawerOpen(p.drawerOpen);
  if (p.clearManualLegs) state.legManualOffsets = {};
  if (typeof p.paused === 'boolean') state.paused = p.paused;
  if (p.action) {
    if (mfgStudio.getState().mode !== 'none') mfgStudio.setMode('none');
    state.action = p.action;
    if (p.action === 'dive') {
      state.diveProgress = Math.max(state.diveProgress, 0.14);
      state.diveTarget = 0.88;
    }
  }
  if (typeof p.diveProgress === 'number') {
    state.diveProgress = p.diveProgress;
    state.diveTarget = p.diveProgress;
  }
  if (typeof p.explodeRatio === 'number') {
    state.explodeTarget = p.explodeRatio;
    state.explodeRatio = p.explodeRatio;
  }
  if (p.section) {
    setSection(p.section);
  }
  if (p.simInputs) {
    setSimInputs(p.simInputs);
  }
  if (typeof p.cutterRpm === 'number') state.cutterRpm = p.cutterRpm;
  if (typeof p.cutterFeed === 'number') {
    state.cutterFeedTarget = clamp(p.cutterFeed, RIG_SPEC.cutter.feedMin, RIG_SPEC.cutter.feedMax);
    state.cutterFeed = state.cutterFeedTarget;
  }
  if (typeof p.xray === 'boolean') {
    state.xray = p.xray;
    model.setXray(state.xray);
  }
  if (typeof p.skeleton === 'boolean') {
    state.skeletonVisible = p.skeleton;
    model.setSkeletonVisible(state.skeletonVisible);
  }
  if (p.footMode) {
    state.footMode = p.footMode;
    model.setFootMode(state.footMode);
  }
  if (typeof p.dorsalOpen === 'number') {
    state.dorsalTarget = p.dorsalOpen;
    state.dorsalOpen = p.dorsalOpen;
  }
  if (typeof p.helmetOpen === 'number') {
    state.helmetTarget = p.helmetOpen;
    state.helmetOpen = p.helmetOpen;
  }
  if (p.overlays) {
    simOverlays.setOverlays(p.overlays);
  }
  if (p.mfgMode) {
    setMfgMode(p.mfgMode, Boolean(p.mfgAutoPlay));
  }
  if (p.chassisOffset) {
    state.chassisOffset = { ...p.chassisOffset };
  }
  if (p.legManualTarget) {
    const t = p.legManualTarget;
    if (state.action === 'walk' || state.action === 'dive') state.action = 'idle';
    state.legManualOffsets[t.legId] = { active: true, x: t.x, y: t.y, z: t.z };
  }
  if (p.mode) state.activeMode = p.mode;
  if (p.selectedPart) selectPartAndUpdateUI(p.selectedPart);
  if (p.cameraView) startCameraTween(p.cameraView, 0.55);

  bumpRevision('nl');
  recomputeAndApplyImmediately();
  return { ok: true, command: plan, state: getLiveState() };
}

function projectToViewport(worldVec) {
  const v = worldVec.clone().project(camera);
  const rect = canvas.getBoundingClientRect();
  return {
    x: Math.round(rect.left + (v.x * 0.5 + 0.5) * rect.width),
    y: Math.round(rect.top + (-v.y * 0.5 + 0.5) * rect.height),
    visible: v.z >= -1 && v.z <= 1,
  };
}

let fpsSmoothed = 60;
let lastFrameTime = performance.now();

function getSceneDiagnostics() {
  const rect = canvas.getBoundingClientRect();
  const keyPts = model.getKeyWorldPositions();
  const ov = simOverlays.getCounts();
  const ms = mfgStudio.getState();
  return {
    webgl2: Boolean(renderer.capabilities.isWebGL2),
    fps: Math.round(fpsSmoothed),
    draw_calls: renderer.info.render.calls,
    camera_pos: [
      Number(camera.position.x.toFixed(3)),
      Number(camera.position.y.toFixed(3)),
      Number(camera.position.z.toFixed(3)),
    ],
    camera_dist: Number(camera.position.distanceTo(controls.target).toFixed(3)),
    camera_view_matrix: getCameraViewMatrixArray(),
    canvas_rect: {
      x: Math.round(rect.x),
      y: Math.round(rect.y),
      width: Math.round(rect.width),
      height: Math.round(rect.height),
    },
    overflow_x: Math.max(0, document.documentElement.scrollWidth - window.innerWidth),
    drawer_state: state.drawerOpen ? 'open' : 'closed',
    active_tab: state.activeTab,
    section_enabled: state.section.enabled,
    local_clipping_enabled: Boolean(renderer.localClippingEnabled),
    body_screen: projectToViewport(keyPts.bodyPos),
    cutter_screen: projectToViewport(keyPts.cutterPos),
    leg_L1_screen: projectToViewport(keyPts.legL1Pos),
    leg_R1_screen: projectToViewport(keyPts.legR1Pos),
    selected_part: state.selectedPart,
    selected_part_color_unchanged: model.verifySelectedPartColorUnchanged(),
    xray: state.xray,
    spine_continuous_nodes: model.reactorCores.length,
    overlay_fea_count: ov.feaCount,
    overlay_dem_count: ov.demCount,
    sim_data_sources: simOverlays.getDataSources(),
    parametric: { ...state.parametric },
    mfg_mode: ms.mode,
    burial_pct: lastKinematics.burialPct,
    burial_depth_m: Number(lastKinematics.burialDepth.toFixed(3)),
    grounded_legs: lastKinematics.groundedCount,
    foot_mode: state.footMode,
    active_mode: state.activeMode,
    action: state.action,
    paused: state.paused,
    explode_ratio: Number(state.explodeRatio.toFixed(3)),
    skeleton_visible: state.skeletonVisible,
    cutter_feed: Number(state.cutterFeed.toFixed(4)),
    cutter_rpm: Number(state.cutterRpm.toFixed(2)),
    errors_count: Array.isArray(window.__cantusErrors) ? window.__cantusErrors.length : 0,
  };
}

// ============================================================================
// 9. Wire Up All DOM Event Listeners
// ============================================================================

if (ui.btnDrawer) ui.btnDrawer.addEventListener('click', () => setDrawerOpen(!state.drawerOpen));
if (ui.btnReset) ui.btnReset.addEventListener('click', () => resetPose());
if (ui.btnResetDrawer) ui.btnResetDrawer.addEventListener('click', () => resetPose());

ui.tabBtns.forEach((b) => b.addEventListener('click', () => setTab(b.dataset.tab)));
ui.modeBtns.forEach((b) => b.addEventListener('click', () => setMode(b.dataset.modeBtn)));

if (ui.btnSkeleton) ui.btnSkeleton.addEventListener('click', () => setSkeleton(!state.skeletonVisible));
if (ui.btnSkeletonDrawer) ui.btnSkeletonDrawer.addEventListener('click', () => setSkeleton(!state.skeletonVisible));
if (ui.btnSupportPoly) ui.btnSupportPoly.addEventListener('click', () => setSkeleton(!state.skeletonVisible));

// Inline Explode Bar
if (ui.explodeInlineSlider) {
  ui.explodeInlineSlider.addEventListener('input', () => {
    setExplode(Number(ui.explodeInlineSlider.value) / 100);
  });
}
if (ui.btnExplodeCollapse) {
  ui.btnExplodeCollapse.addEventListener('click', () => {
    setExplode(0);
    setMode('orbit');
  });
}

// Inline Real-Time Section Cut Bar
ui.secAxisBtns.forEach((b) => {
  b.addEventListener('click', () => setSection({ enabled: true, axis: b.dataset.secAxis }));
});
if (ui.sectionOffsetSlider) {
  ui.sectionOffsetSlider.addEventListener('input', () => {
    setSection({ enabled: true, offset: Number(ui.sectionOffsetSlider.value) });
  });
}
if (ui.btnSectionFlip) {
  ui.btnSectionFlip.addEventListener('click', () => setSection({ enabled: true, flip: !state.section.flip }));
}
if (ui.btnSectionClose) {
  ui.btnSectionClose.addEventListener('click', () => {
    setSection({ enabled: false });
    if (state.activeMode === 'section') setMode('orbit');
  });
}

// NL Bar & Toast
if (ui.nlForm) {
  ui.nlForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const txt = ui.nlInput?.value.trim();
    if (txt) execNaturalLanguage(txt);
  });
}
ui.nlChips.forEach((chip) => {
  chip.addEventListener('click', () => {
    const cmd = chip.dataset.nlChip;
    if (ui.nlInput) ui.nlInput.value = cmd;
    execNaturalLanguage(cmd);
  });
});
if (ui.btnToastClose) {
  ui.btnToastClose.addEventListener('click', () => {
    if (ui.nlFeedback) ui.nlFeedback.hidden = true;
  });
}
if (ui.btnCloseInspector) ui.btnCloseInspector.addEventListener('click', () => selectPartAndUpdateUI(null));

// Tab 1: Control & Skeleton
ui.actionBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    const act = btn.dataset.actionBtn;
    setAction(act);
    if (act === 'dive') startCameraTween('burrow', 0.6);
    else if (act === 'walk') startCameraTween('side', 0.6);
  });
});
ui.camBtns.forEach((btn) => btn.addEventListener('click', () => setCameraView(btn.dataset.camBtn)));
if (ui.btnPause) ui.btnPause.addEventListener('click', () => setPaused(!state.paused));
if (ui.btnSimPlay) ui.btnSimPlay.addEventListener('click', () => setPaused(!state.paused));
if (ui.btnXray) ui.btnXray.addEventListener('click', () => setXray(!state.xray));
if (ui.btnFootMode) ui.btnFootMode.addEventListener('click', () => setFootMode(state.footMode === 'claw' ? 'track' : 'claw'));
if (ui.btnDorsal) {
  ui.btnDorsal.addEventListener('click', () => {
    state.dorsalTarget = state.dorsalTarget > 0.3 ? 0 : 1;
    syncButtonsToState();
  });
}
if (ui.btnHelmet) {
  ui.btnHelmet.addEventListener('click', () => {
    state.helmetTarget = state.helmetTarget > 0.3 ? 0 : 1;
    syncButtonsToState();
  });
}
if (ui.feedSlider) {
  ui.feedSlider.addEventListener('input', () => {
    const val = Number(ui.feedSlider.value);
    const diff = val - state.cutterFeed;
    state.cutterFeedTarget = val;
    state.cutterFeed = val;
    state.cutterAngle += diff * 4.2;
    bumpRevision('feed_slider');
    syncControlSliders();
  });
}
if (ui.rpmSlider) {
  ui.rpmSlider.addEventListener('input', () => {
    state.cutterRpm = Number(ui.rpmSlider.value);
    bumpRevision('rpm_slider');
    syncControlSliders();
  });
}
if (ui.l1ElevSlider) {
  ui.l1ElevSlider.addEventListener('input', () => {
    const targetY = Number(ui.l1ElevSlider.value);
    const cur = lastKinematics.legs.leg_L1.footWorld;
    if (state.action === 'walk' || state.action === 'dive') state.action = 'idle';
    state.legManualOffsets.leg_L1 = { active: true, x: cur.x, y: targetY, z: cur.z };
    bumpRevision('l1_slider');
    recomputeAndApplyImmediately();
  });
}
if (ui.partSearch) {
  ui.partSearch.addEventListener('input', () => renderPartDirectory(ui.partSearch.value));
}

// Tab 2: Parametric CAD Sliders
if (ui.paramCutter) ui.paramCutter.addEventListener('input', () => setParametric({ cutterDiameterM: Number(ui.paramCutter.value) }));
if (ui.paramShaft) ui.paramShaft.addEventListener('input', () => setParametric({ shaftOdMm: Number(ui.paramShaft.value) }));
if (ui.paramWall) ui.paramWall.addEventListener('input', () => setParametric({ boxWallTMm: Number(ui.paramWall.value) }));
if (ui.paramSplay) ui.paramSplay.addEventListener('input', () => setParametric({ legSplayDeg: Number(ui.paramSplay.value) }));
if (ui.paramGrouser) ui.paramGrouser.addEventListener('input', () => setParametric({ grouserDepthMm: Number(ui.paramGrouser.value) }));
if (ui.btnCadReset) ui.btnCadReset.addEventListener('click', () => resetParametric());

// Tab 3: Multiphysics Sim Controls
if (ui.btnFea) ui.btnFea.addEventListener('click', () => setOverlays({ fea: !simOverlays.getCounts().feaVisible }));
if (ui.btnDem) ui.btnDem.addEventListener('click', () => setOverlays({ dem: !simOverlays.getCounts().demVisible }));
if (ui.simThrust) ui.simThrust.addEventListener('input', () => setSimInputs({ thrustKn: Number(ui.simThrust.value) }));
if (ui.simTorque) ui.simTorque.addEventListener('input', () => setSimInputs({ torqueKnm: Number(ui.simTorque.value) }));
if (ui.simAdvance) ui.simAdvance.addEventListener('input', () => setSimInputs({ advanceMms: Number(ui.simAdvance.value) }));
if (ui.simPreload) ui.simPreload.addEventListener('input', () => setSimInputs({ preloadKn: Number(ui.simPreload.value) }));
if (ui.simDepth) ui.simDepth.addEventListener('input', () => setSimInputs({ overburdenM: Number(ui.simDepth.value) }));
if (ui.btnSimRated) {
  ui.btnSimRated.addEventListener('click', () => setSimInputs({ ...DEFAULT_SIM_INPUTS }));
}
if (ui.btnSimImpact) {
  ui.btnSimImpact.addEventListener('click', () => {
    setSimInputs({ thrustKn: 270, torqueKnm: 142.5, advanceMms: 32, preloadKn: 48, overburdenM: 5.5 });
  });
}

// Tab 4: Manufacturing Studio & BOM
ui.mfgModeBtns.forEach((b) => {
  b.addEventListener('click', () => {
    const m = b.dataset.mfgMode;
    setMfgMode(m, m === 'assembly' || m === 'slice');
  });
});
if (ui.sliderMfgAsm) {
  ui.sliderMfgAsm.addEventListener('input', () => {
    mfgStudio.setAssemblyPlaying(false);
    setAssemblyStep(Number(ui.sliderMfgAsm.value));
  });
}
if (ui.btnMfgAsmPlay) {
  ui.btnMfgAsmPlay.addEventListener('click', () => {
    const st = mfgStudio.getState();
    if (!st.assemblyPlaying && st.assemblyStep >= 5.95) mfgStudio.setAssemblyStep(1.0);
    mfgStudio.setAssemblyPlaying(!st.assemblyPlaying);
    syncMfgUI();
  });
}
if (ui.sliderMfgSlice) {
  ui.sliderMfgSlice.addEventListener('input', () => {
    mfgStudio.setSlicePlaying(false);
    setSliceLayer(Number(ui.sliderMfgSlice.value));
  });
}
if (ui.btnMfgSlicePlay) {
  ui.btnMfgSlicePlay.addEventListener('click', () => {
    const st = mfgStudio.getState();
    if (!st.slicePlaying && st.sliceLayer >= 590) mfgStudio.setSliceLayer(12);
    mfgStudio.setSlicePlaying(!st.slicePlaying);
    syncMfgUI();
  });
}
if (ui.btnMfgCncPlay) {
  ui.btnMfgCncPlay.addEventListener('click', () => {
    const st = mfgStudio.getState();
    mfgStudio.setCncPlaying(!st.cncPlaying);
    syncMfgUI();
  });
}
ui.bomFilterBtns.forEach((b) => {
  b.addEventListener('click', () => {
    activeBomCat = b.dataset.bomCat || 'all';
    ui.bomFilterBtns.forEach((x) => x.classList.toggle('active', x === b));
    renderBomList();
  });
});
if (ui.bomSearch) ui.bomSearch.addEventListener('input', () => renderBomList());

// Keyboard Shortcuts
window.addEventListener('keydown', (e) => {
  if (document.activeElement === ui.nlInput || document.activeElement === ui.partSearch || document.activeElement === ui.bomSearch) return;
  if (e.code === 'Space') { e.preventDefault(); setPaused(!state.paused); }
  else if (e.key === 'x' || e.key === 'X') setXray(!state.xray);
  else if (e.key === 'r' || e.key === 'R') resetPose();
  else if (e.key === 'e' || e.key === 'E') setMode(state.activeMode === 'explode' ? 'orbit' : 'explode');
});

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight, false);
  applyResponsiveDrawerDefault();
  updateLeaderLine();
});

// ============================================================================
// 10. Official `window.CANTUS_ENG` Standard API Contract
// ============================================================================

window.CANTUS_ENG = {
  // Mandatory primary standard names + legacy aliases
  execNaturalLanguage,
  executeNL: execNaturalLanguage,
  execNL: execNaturalLanguage,
  getLiveState,
  getState: getLiveState,
  getSceneDiagnostics,
  // Mode, Tab, Drawer & Section
  setMode,
  setTab,
  setDrawerOpen,
  setSection,
  // Parametric CAD (Workflow 5)
  setParametric,
  resetParametric,
  // Multiphysics Sim (Workflow 6)
  setSimInputs,
  setSimRunning,
  setOverlays,
  loadSimOverlays: async () => {
    const res = await simOverlays.loadSimOverlays();
    updateAuditTableFromBundle();
    recomputeAndApplyImmediately();
    return res;
  },
  // Manufacturing Studio (Workflow 7)
  setMfgMode,
  setAssemblyStep,
  setSliceLayer,
  // Core 3D & Rig controls
  setExplode,
  setXray,
  setSkeleton,
  setFootMode,
  selectPart: selectPartAndUpdateUI,
  setCameraView,
  setPaused,
  setAction,
  resetPose,
  // Clean pure-3D cover capture helper
  setUiVisible,
};

// ============================================================================
// 11. Main 60 FPS Render Loop & Immediate First-Frame Ready
// ============================================================================

let uiThrottleTimer = 0;
let firstFrameDone = false;

simOverlays.loadSimOverlays().then(() => {
  updateAuditTableFromBundle();
  recomputeAndApplyImmediately();
});
mfgStudio.loadBomBundle().then(() => renderBomList());

syncButtonsToState();
updateAuditTableFromBundle();

function animate(now) {
  requestAnimationFrame(animate);
  const dtRaw = (now - lastFrameTime) / 1000;
  lastFrameTime = now;
  const dt = clamp(dtRaw, 0.001, 0.05);
  fpsSmoothed = lerp(fpsSmoothed, 1 / Math.max(dtRaw, 0.004), 0.12);

  state.explodeRatio = lerp(state.explodeRatio, state.explodeTarget, 1 - Math.exp(-10 * dt));
  state.dorsalOpen = lerp(state.dorsalOpen, state.dorsalTarget, 1 - Math.exp(-9 * dt));
  state.helmetOpen = lerp(state.helmetOpen, state.helmetTarget, 1 - Math.exp(-9 * dt));
  state.cutterFeed = lerp(state.cutterFeed, state.cutterFeedTarget, 1 - Math.exp(-10 * dt));

  if (!state.paused) {
    state.simTime += dt;
    state.cutterAngle += ((state.cutterRpm * Math.PI * 2) / 60) * dt;

    if (state.action === 'walk') {
      state.walkCycle = (state.walkCycle + state.walkFreq * dt) % 1000;
      const exactSpeed = (0.86 / 0.68) * state.walkFreq;
      state.terrainScrollZ += exactSpeed * dt;
      model.updateTerrainSurface(state.terrainScrollZ);
    } else if (state.action === 'dive') {
      state.walkCycle = (state.walkCycle + 0.36 * dt) % 1000;
      state.diveProgress = Math.min(0.96, state.diveProgress + 0.145 * dt);
      state.terrainScrollZ += 0.32 * dt;
      model.updateTerrainSurface(state.terrainScrollZ);
    } else {
      state.diveProgress = lerp(state.diveProgress, state.diveTarget, 1 - Math.exp(-6 * dt));
    }
  }

  // Update Manufacturing Studio animations (6-step assembly, 1:20 layer slice, CNC spindle)
  mfgStudio.update(dt, state.paused);
  state.mfgPreview = mfgStudio.getState();

  // Camera smooth preset tween
  if (cameraTween) {
    cameraTween.elapsed += dt;
    const t = clamp(cameraTween.elapsed / cameraTween.duration, 0, 1);
    const s = t * t * (3 - 2 * t);
    camera.position.lerpVectors(cameraTween.fromPos, cameraTween.toPos, s);
    controls.target.lerpVectors(cameraTween.fromTarget, cameraTween.toTarget, s);
    if (t >= 1) cameraTween = null;
  }

  lastKinematics = computeRigKinematics(state);
  lastMetrics = simOverlays.computeMultiphysicsMetrics(state.simInputs, state.parametric, lastKinematics, state);

  model.applyPose(lastKinematics, state);
  model.updateDustParticles(dt, state, lastKinematics);
  model.updateSkeletonAvatar(lastKinematics, state, lastMetrics.perLegKn);
  simOverlays.updateAnimation(state.simTime, state.cutterRpm, state.paused);

  controls.update();
  enforceCameraBounds(state.terrainScrollZ);

  renderer.render(scene, camera);

  // Sync crisp 2D leader line to selected part
  updateLeaderLine();

  uiThrottleTimer += dt;
  if (!firstFrameDone || uiThrottleTimer >= 0.055) {
    uiThrottleTimer = 0;
    updateTelemetryAndSvg(lastKinematics, lastMetrics);
    if (state.mfgPreview.mode === 'assembly' || state.mfgPreview.mode === 'slice') {
      syncMfgUI();
    }
  }

  if (!firstFrameDone) {
    firstFrameDone = true;
    window.ready = true;
  }
}

requestAnimationFrame(animate);
