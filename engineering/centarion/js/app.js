/**
 * Centarion CX-9 — Cantus Engineering WebGL2 Interactive Workbench Application
 *
 * Features:
 *   - Immediate first-frame interactive WebGL2 rendering (VQA-01)
 *   - Strict camera ground/distance/polar bounds guard (VQA-03)
 *   - Zero-tint edge-wireframe part selection (VQA-02)
 *   - 4 interaction modes: orbit | drag_whole | drag_part_ik | explode
 *   - Sand walking gait, subterranean burrowing dive + live SVG underground cross-section
 *   - X-Ray structural glass exposing continuous 7-node glowing orange spine + helical auger
 *   - Pointed gripping anchor claws (default) + tracked pad toggle
 *   - Universal 3D Engineering Skeleton Avatar + ground support polygon + CoM projection
 *   - Real Track 3 Multiphysics overlays (CalculiX FEA + DEM granular force/vel + MuJoCo forces)
 *   - Natural Language Control Bar + bidirectional window.CANTUS_ENG sync API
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
import { createSimOverlayManager } from './sim_overlays.js';
import { compileNaturalLanguage } from './nl_compiler.js';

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
// Sunlit desert daylight atmosphere (warm golden horizon haze)
scene.background = new THREE.Color(0xdccdb3);
scene.fog = new THREE.FogExp2(0xdfcfb4, 0.0145);

// Realistic metallic reflections via offline PMREMGenerator + RoomEnvironment
const pmrem = new THREE.PMREMGenerator(renderer);
const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
scene.environment = envTex;
scene.environmentIntensity = 0.72;

// Sky Dome Gradient (warm desert blue zenith fading cleanly into bright sand horizon)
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

// Balanced 3-Point Sunlit Desert Lighting (crisp shadow bias eliminating dark metal moire — Fix 4)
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

// Camera + Damped OrbitControls with Strict Ground & Clipping Bounds (VQA-03)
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
function startCameraTween(presetName, duration = 0.65) {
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
  // Never clip target beneath sand floor
  if (controls.target.y < 0.25) controls.target.y = 0.25;
  if (controls.target.y > 6.0) controls.target.y = 6.0;

  // Enforce distance bounds strictly
  const offset = camera.position.clone().sub(controls.target);
  const dist = offset.length();
  if (dist < controls.minDistance) {
    offset.setLength(controls.minDistance);
    camera.position.copy(controls.target).add(offset);
  } else if (dist > controls.maxDistance) {
    offset.setLength(controls.maxDistance);
    camera.position.copy(controls.target).add(offset);
  }

  // Strictly prevent camera from dipping below desert sand surface!
  const minCamY = terrainHeight(camera.position.x, camera.position.z, scrollZ) + 0.65;
  if (camera.position.y < minCamY) {
    camera.position.y = minCamY;
  }
}

// ============================================================================
// 2. Build Centarion CX-9 3D Rig & Multiphysics Overlay Manager
// ============================================================================

const model = buildCentarionWorld(scene);
const simOverlays = createSimOverlayManager(model);

// ============================================================================
// 3. Authoritative Live Engineering State (Single Source of Truth)
// ============================================================================

function createInitialState() {
  return {
    activeMode: 'orbit',         // 'orbit' | 'drag_whole' | 'drag_part_ik' | 'explode'
    action: 'excavate',          // 'idle' | 'excavate' | 'walk' | 'dive'
    paused: false,
    simTime: 0,
    walkCycle: 0,
    walkFreq: 0.42,              // cycles/sec
    terrainScrollZ: 0,
    diveProgress: 0,             // 0..1 subterranean burrowing dive
    diveTarget: 0,
    divePhaseOsc: false,
    explodeRatio: 0,
    explodeTarget: 0,
    dorsalOpen: 0,
    dorsalTarget: 0,
    helmetOpen: 0,
    helmetTarget: 0,
    xray: false,
    skeletonVisible: false,
    footMode: 'claw',            // 'claw' (default pointed anchor claws) | 'track'
    cutterFeed: 0.16,            // 0.00..0.85 m axial feed
    cutterFeedTarget: 0.16,
    cutterAngle: 0,
    cutterRpm: 12.0,             // 0..24 rpm
    cutterThrustKn: 135.0,
    cutterTorqueKnm: 72.0,
    chassisOffset: { x: 0, y: 0, z: 0 },
    legManualOffsets: {},        // legId -> { active: true, x, y, z }
    selectedPart: null,
    lastNLCommand: null,
  };
}

const state = createInitialState();
let lastKinematics = computeRigKinematics(state);
let lastLegTelemetry = simOverlays.computeLiveLegTelemetry(lastKinematics, state);

// ============================================================================
// 4. Four Interactive Modes & Pointer Raycasting / Direct IK Drag Engine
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
  dragType: null, // 'whole' | 'leg_ik' | 'cutter_feed' | 'explode' | 'helmet' | 'dorsal'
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
  if (e.button !== 0) return; // left click/touch only
  pointerState.down = true;
  pointerState.pointerId = e.pointerId;
  pointerState.downX = e.clientX;
  pointerState.downY = e.clientY;
  pointerState.moved = false;
  pointerState.dragType = null;
  pointerState.partId = null;

  const hit = raycastRig(e.clientX, e.clientY);
  if (!hit) {
    // Empty canvas ALWAYS allows smooth camera orbiting in EVERY mode!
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
      // Anchor drag plane facing camera through the leg's CURRENT foot tip world position
      const curFoot = lastKinematics.legs[partId].footWorld;
      const footVec = new THREE.Vector3(curFoot.x, curFoot.y, curFoot.z);
      const camDir = new THREE.Vector3();
      camera.getWorldDirection(camDir);
      dragPlane.setFromNormalAndCoplanarPoint(camDir.negate(), footVec);
      if (raycaster.ray.intersectPlane(dragPlane, dragStartPt)) {
        // Initialize sticky manual offset right at current world foot coordinate (ZERO jump!)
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
      // Other non-IK parts in drag_part_ik still orbit smoothly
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
    }
  } else if (pointerState.dragType === 'leg_ik') {
    const legId = pointerState.partId;
    const manual = state.legManualOffsets[legId];
    if (manual && raycaster.ray.intersectPlane(dragPlane, dragHitPt)) {
      const delta = dragHitPt.clone().sub(dragStartPt);
      const legInfo = lastKinematics.legs[legId];
      const hip = legInfo.hipWorld;
      const side = legInfo.def.side;
      // Keep foot within ergonomic 3-DOF reach envelope around its hip
      const rawX = manual.startX + delta.x;
      const rawY = manual.startY + delta.y;
      const rawZ = manual.startZ + delta.z;
      const minX = side > 0 ? hip.x + 0.55 : hip.x - 2.65;
      const maxX = side > 0 ? hip.x + 2.65 : hip.x - 0.55;
      manual.x = clamp(rawX, minX, maxX);
      manual.y = clamp(rawY, -0.15, hip.y + 1.25);
      manual.z = clamp(rawZ, hip.z - 1.45, hip.z + 1.45);
      // Pause continuous walking so dragged leg holds steady for inspection
      if (state.action === 'walk') state.action = 'idle';
    }
  } else if (pointerState.dragType === 'cutter_feed') {
    if (raycaster.ray.intersectPlane(dragPlane, dragHitPt)) {
      const delta = dragHitPt.clone().sub(dragStartPt);
      const proj = delta.dot(pointerState.cutterAxisWorld);
      const nextFeed = clamp(pointerState.initialFeed + proj, RIG_SPEC.cutter.feedMin, RIG_SPEC.cutter.feedMax);
      const stepDiff = nextFeed - state.cutterFeed;
      state.cutterFeed = nextFeed;
      state.cutterFeedTarget = nextFeed;
      // Mechanically spin cutterhead & coupled internal auger while dragging feed!
      state.cutterAngle += stepDiff * 4.5;
      syncSlidersToState();
    }
  } else if (pointerState.dragType === 'helmet') {
    state.helmetTarget = clamp(pointerState.initialHatch - dyPx / 180, 0, 1);
    state.helmetOpen = state.helmetTarget;
  } else if (pointerState.dragType === 'dorsal') {
    state.dorsalTarget = clamp(pointerState.initialHatch - dyPx / 180, 0, 1);
    state.dorsalOpen = state.dorsalTarget;
  } else if (pointerState.dragType === 'explode') {
    state.explodeTarget = clamp(pointerState.initialExplode - dyPx / 240, 0, 1);
    state.explodeRatio = state.explodeTarget;
    syncSlidersToState();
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
      // Clicking helmet or dorsal hatches in IK mode also cleanly toggles them open/closed!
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
// 5. UI Binding, Telemetry Dashboard & Animated Subterranean Cross-Section SVG
// ============================================================================

const ui = {
  modeBtns: Array.from(document.querySelectorAll('[data-mode-btn]')),
  actionBtns: Array.from(document.querySelectorAll('[data-action-btn]')),
  camBtns: Array.from(document.querySelectorAll('[data-cam-btn]')),
  btnXray: document.getElementById('btn-xray'),
  btnSkeleton: document.getElementById('btn-skeleton'),
  btnFootMode: document.getElementById('btn-foot-mode'),
  btnFea: document.getElementById('btn-fea'),
  btnDem: document.getElementById('btn-dem'),
  btnPause: document.getElementById('btn-pause'),
  btnReset: document.getElementById('btn-reset'),
  btnDrawer: document.getElementById('btn-drawer-toggle'),
  btnDorsal: document.getElementById('btn-dorsal'),
  btnHelmet: document.getElementById('btn-helmet'),
  explodeSlider: document.getElementById('slider-explode'),
  explodeVal: document.getElementById('val-explode'),
  feedSlider: document.getElementById('slider-feed'),
  feedVal: document.getElementById('val-feed'),
  // Telemetry numbers
  valGrounded: document.getElementById('val-grounded'),
  valBurialDepth: document.getElementById('val-burial-depth'),
  valBurialPct: document.getElementById('val-burial-pct'),
  valSpeed: document.getElementById('val-speed'),
  valThrust: document.getElementById('val-thrust'),
  valTorque: document.getElementById('val-torque'),
  valRpm: document.getElementById('val-rpm'),
  valSpoil: document.getElementById('val-spoil'),
  valSf: document.getElementById('val-sf'),
  badgeSlip: document.getElementById('badge-slip'),
  badgeAction: document.getElementById('badge-action'),
  badgeSvgState: document.getElementById('svg-state-badge'),
  legBarsGrid: document.getElementById('leg-bars-grid'),
  // Cross-section SVG elements
  svgMachinePath: document.getElementById('svg-machine-path'),
  svgCutterDot: document.getElementById('svg-cutter-dot'),
  svgDepthLine: document.getElementById('svg-depth-line'),
  svgDepthText: document.getElementById('svg-depth-text'),
  svgGroundScroll: document.getElementById('svg-ground-scroll'),
  // Overlay legend
  overlayLegend: document.getElementById('overlay-legend'),
  legendFeaRow: document.getElementById('legend-fea-row'),
  legendDemRow: document.getElementById('legend-dem-row'),
  legendFeaMax: document.getElementById('legend-fea-max'),
  legendDemMax: document.getElementById('legend-dem-max'),
  legendSource: document.getElementById('legend-source'),
  // Part inspector
  partInspector: document.getElementById('part-inspector'),
  partNameZh: document.getElementById('part-name-zh'),
  partNameEn: document.getElementById('part-name-en'),
  partMaterial: document.getElementById('part-material'),
  partSpecs: document.getElementById('part-specs'),
  btnCloseInspector: document.getElementById('btn-close-inspector'),
  // Natural language bar
  nlInput: document.getElementById('nl-input'),
  nlRunBtn: document.getElementById('nl-run-btn'),
  nlFeedback: document.getElementById('nl-feedback'),
  nlChips: Array.from(document.querySelectorAll('[data-nl-chip]')),
};

// Build 12 compact per-leg anchor force mini-bars inside Telemetry HUD
const legBarEls = {};
if (ui.legBarsGrid) {
  ui.legBarsGrid.innerHTML = '';
  for (const id of LEG_IDS) {
    const shortName = id.slice(4); // L1..R6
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

// Responsive default drawer state: open on wide desktop >= 1080px, closed on mobile/tablet
function applyResponsiveDrawerDefault() {
  const isWide = window.innerWidth >= 1080;
  document.body.dataset.drawer = isWide ? 'open' : 'closed';
}
applyResponsiveDrawerDefault();

function selectPartAndUpdateUI(partId) {
  const active = model.selectPart(partId);
  state.selectedPart = active;
  if (!ui.partInspector) return;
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

function syncSlidersToState() {
  if (ui.explodeSlider) {
    ui.explodeSlider.value = String(Math.round(state.explodeTarget * 100));
    ui.explodeVal.textContent = `${Math.round(state.explodeTarget * 100)}%`;
  }
  if (ui.feedSlider) {
    ui.feedSlider.value = state.cutterFeedTarget.toFixed(2);
    ui.feedVal.textContent = `${state.cutterFeedTarget.toFixed(2)} m`;
  }
}

function syncButtonsToState() {
  document.body.dataset.mode = state.activeMode;
  ui.modeBtns.forEach((b) => b.classList.toggle('active', b.dataset.modeBtn === state.activeMode));
  ui.actionBtns.forEach((b) => b.classList.toggle('active', b.dataset.actionBtn === state.action));
  if (ui.btnXray) ui.btnXray.classList.toggle('active', state.xray);
  if (ui.btnSkeleton) ui.btnSkeleton.classList.toggle('active', state.skeletonVisible);
  if (ui.btnFootMode) {
    ui.btnFootMode.textContent = state.footMode === 'claw' ? '尖足 ✓ / 履带' : '尖足 / 履带 ✓';
    ui.btnFootMode.classList.toggle('active', state.footMode === 'track');
  }
  const ov = simOverlays.getCounts();
  if (ui.btnFea) ui.btnFea.classList.toggle('active', ov.feaVisible);
  if (ui.btnDem) ui.btnDem.classList.toggle('active', ov.demVisible);
  if (ui.btnPause) ui.btnPause.textContent = state.paused ? '▶ 继续' : '⏸ 暂停';
  if (ui.btnDorsal) ui.btnDorsal.classList.toggle('active', state.dorsalTarget > 0.3);
  if (ui.btnHelmet) ui.btnHelmet.classList.toggle('active', state.helmetTarget > 0.3);

  // Action badge label
  const actionLabels = {
    idle: '锚固待命',
    excavate: '全扭矩掘进',
    walk: '沙地交替步态',
    dive: '头部下潜钻地',
  };
  if (ui.badgeAction) ui.badgeAction.textContent = actionLabels[state.action] || state.action;

  // Overlay legend card visibility & numbers
  if (ui.overlayLegend) {
    const anyOv = ov.feaVisible || ov.demVisible;
    ui.overlayLegend.hidden = !anyOv;
    if (anyOv) {
      const fea = simOverlays.getFeaData();
      const dem = simOverlays.getDemData();
      ui.legendFeaRow.hidden = !ov.feaVisible;
      ui.legendDemRow.hidden = !ov.demVisible;
      ui.legendFeaMax.textContent = `${fea.max_von_mises_mpa.toFixed(1)} MPa · SF ${fea.safety_factor}`;
      ui.legendDemMax.textContent = `${Math.round(dem.max_force_n)} N · ${dem.particles.length} 颗粒`;
      const srcs = simOverlays.getDataSources();
      const real = srcs.fea.startsWith('track3') || srcs.dem.startsWith('track3');
      ui.legendSource.textContent = real ? '数据源: Track 3 真实求解器' : '数据源: 物理标定场预览';
    }
  }
  syncSlidersToState();
}

function updateTelemetryAndSvg(kinematics, legTel) {
  if (ui.valGrounded) ui.valGrounded.textContent = `${kinematics.groundedCount} / 12`;
  if (ui.valBurialDepth) ui.valBurialDepth.textContent = `${kinematics.burialDepth.toFixed(2)} m`;
  if (ui.valBurialPct) ui.valBurialPct.textContent = `${kinematics.burialPct}%`;
  if (ui.valSpeed) ui.valSpeed.textContent = `${kinematics.groundSpeed.toFixed(2)} m/s`;

  const activeFactor = state.paused ? 0 : (state.cutterRpm / RIG_SPEC.cutter.nominalRpm);
  const demMeta = simOverlays.getDemData();
  const baseM3h = Number(demMeta?.spoil_flow_m3h || 57.3);
  const baseKgs = Number(demMeta?.spoil_mass_rate_kgs || 31.1);
  const modeGain = (state.action === 'excavate' || state.action === 'dive') ? 1.0 : 0.32;
  const spoilM3h = (baseM3h * activeFactor * modeGain).toFixed(1);
  const spoilKgs = (baseKgs * activeFactor * modeGain).toFixed(1);

  if (ui.valThrust) ui.valThrust.textContent = `${Math.round(state.cutterThrustKn)} kN`;
  if (ui.valTorque) ui.valTorque.textContent = `${Math.round(state.cutterTorqueKnm)} kN·m`;
  if (ui.valRpm) ui.valRpm.textContent = `${state.cutterRpm.toFixed(1)} rpm`;
  if (ui.valSpoil) ui.valSpoil.textContent = `${spoilM3h} m³/h (${spoilKgs} kg/s)`;
  if (ui.valSf) ui.valSf.textContent = `SF ${legTel.antiSlipSf.toFixed(2)}`;

  if (ui.badgeSlip) {
    if (legTel.slipAlarm) {
      ui.badgeSlip.textContent = '滑移预警';
      ui.badgeSlip.className = 'pill-status danger';
    } else if (legTel.antiSlipSf < 1.5) {
      ui.badgeSlip.textContent = '临界锚固';
      ui.badgeSlip.className = 'pill-status warn';
    } else {
      ui.badgeSlip.textContent = '稳定锚固';
      ui.badgeSlip.className = 'pill-status ok';
    }
  }

  // Update 12-leg reaction force bars
  for (const id of LEG_IDS) {
    const el = legBarEls[id];
    if (!el) continue;
    const kn = legTel.perLegKn[id] || 0;
    const pct = clamp((kn / 45) * 100, 0, 100);
    el.fill.style.width = `${pct.toFixed(0)}%`;
    el.fill.classList.toggle('swing', kn < 0.5);
    el.val.textContent = `${kn.toFixed(0)}`;
  }

  // Update Live Underground Cross-Section Profile SVG (freezes cleanly when paused!)
  if (ui.svgMachinePath) {
    if (ui.badgeSvgState) {
      ui.badgeSvgState.textContent = state.paused ? 'PAUSED' : 'LIVE';
      ui.badgeSvgState.classList.toggle('paused', state.paused);
    }
    // Map world (z in [-7..+9], y in [-4.5..+3.5]) -> SVG viewBox (0..260, 0..104)
    // Sand surface Y = 0 maps to svgY = 44
    const mapX = (z) => clamp(122 + z * 13.2, 8, 252);
    const mapY = (y) => clamp(44 - y * 11.5, 6, 98);

    const nodes = [kinematics.tail, ...kinematics.bays.slice().reverse(), kinematics.head];
    const ptsStr = nodes.map((n) => `${mapX(n.z).toFixed(1)},${mapY(n.y).toFixed(1)}`).join(' ');
    ui.svgMachinePath.setAttribute('points', ptsStr);

    const nx = mapX(kinematics.noseZ);
    const ny = mapY(kinematics.noseY);
    ui.svgCutterDot.setAttribute('cx', nx.toFixed(1));
    ui.svgCutterDot.setAttribute('cy', ny.toFixed(1));

    // Burial depth vertical callout bar
    if (kinematics.burialDepth > 0.05) {
      ui.svgDepthLine.setAttribute('x1', nx.toFixed(1));
      ui.svgDepthLine.setAttribute('y1', '44');
      ui.svgDepthLine.setAttribute('x2', nx.toFixed(1));
      ui.svgDepthLine.setAttribute('y2', ny.toFixed(1));
      ui.svgDepthLine.style.opacity = '1';
      ui.svgDepthText.setAttribute('x', Math.min(212, nx + 5).toFixed(1));
      ui.svgDepthText.setAttribute('y', Math.min(94, (44 + ny) * 0.5 + 3).toFixed(1));
      ui.svgDepthText.textContent = `-${kinematics.burialDepth.toFixed(2)}m`;
      ui.svgDepthText.style.opacity = '1';
    } else {
      ui.svgDepthLine.style.opacity = '0';
      ui.svgDepthText.style.opacity = '0';
    }

    // Subtle moving sand tick pattern offset synced to terrainScrollZ (stops when paused!)
    if (ui.svgGroundScroll) {
      const shift = -((state.terrainScrollZ * 13.2) % 26);
      ui.svgGroundScroll.setAttribute('transform', `translate(${shift.toFixed(1)}, 0)`);
    }
  }
}

// ============================================================================
// 6. State Mutators & Bidirectional API (`window.CANTUS_ENG`)
// ============================================================================

function setMode(mode) {
  const allowed = ['orbit', 'drag_whole', 'drag_part_ik', 'explode'];
  if (!allowed.includes(mode)) return state.activeMode;
  state.activeMode = mode;
  if (mode === 'explode' && state.explodeTarget < 0.1) {
    state.explodeTarget = 0.84;
    state.action = 'idle';
    state.diveTarget = 0;
  }
  syncButtonsToState();
  return state.activeMode;
}

function setExplode(ratio) {
  const v = clamp(Number(ratio) || 0, 0, 1);
  state.explodeTarget = v;
  if (v > 0.05) {
    state.action = 'idle';
    state.diveTarget = 0;
    state.diveProgress = 0;
  }
  syncButtonsToState();
  return v;
}

function setXray(enabled) {
  state.xray = Boolean(enabled);
  model.setXray(state.xray);
  syncButtonsToState();
  return state.xray;
}

function setSkeleton(enabled) {
  state.skeletonVisible = Boolean(enabled);
  model.setSkeletonVisible(state.skeletonVisible);
  syncButtonsToState();
  return state.skeletonVisible;
}

function setFootMode(mode) {
  state.footMode = mode === 'track' ? 'track' : 'claw';
  model.setFootMode(state.footMode);
  syncButtonsToState();
  return state.footMode;
}

function setOverlays(opts = {}) {
  simOverlays.setOverlays(opts);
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
  syncButtonsToState();
  return state.paused;
}

function setAction(action) {
  const allowed = ['idle', 'excavate', 'walk', 'dive'];
  if (!allowed.includes(action)) return state.action;
  state.action = action;
  state.paused = false;
  if (action === 'excavate') {
    state.legManualOffsets = {};
    state.diveTarget = 0;
    state.diveProgress = 0;
    state.explodeTarget = 0;
    state.cutterRpm = 18.0;
    state.cutterThrustKn = 180.0;
    state.cutterTorqueKnm = 95.0;
    state.cutterFeedTarget = Math.max(state.cutterFeedTarget, 0.36);
  } else if (action === 'walk') {
    state.legManualOffsets = {};
    state.diveTarget = 0;
    state.diveProgress = 0;
    state.explodeTarget = 0;
    state.cutterRpm = 6.0;
    state.cutterThrustKn = 32.0;
    state.cutterTorqueKnm = 18.0;
  } else if (action === 'dive') {
    state.legManualOffsets = {};
    state.explodeTarget = 0;
    state.cutterRpm = 18.0;
    state.cutterThrustKn = 180.0;
    state.cutterTorqueKnm = 95.0;
    state.diveProgress = Math.max(state.diveProgress, 0.08);
    state.diveTarget = 0.88;
    state.divePhaseOsc = true;
  } else {
    state.cutterRpm = 4.0;
    state.cutterThrustKn = 18.0;
    state.cutterTorqueKnm = 12.0;
  }
  syncButtonsToState();
  return state.action;
}

function resetPose() {
  const fresh = createInitialState();
  Object.assign(state, fresh);
  model.setXray(false);
  model.setSkeletonVisible(false);
  model.setFootMode('claw');
  simOverlays.setOverlays({ fea: false, dem: false });
  selectPartAndUpdateUI(null);
  startCameraTween('hero', 0.55);
  syncButtonsToState();
  if (ui.nlFeedback) ui.nlFeedback.textContent = '已复位 Centarion CX-9 整机至默认沙地锚固姿态';
  return getLiveState();
}

function getLiveState() {
  const ov = simOverlays.getCounts();
  return {
    activeMode: state.activeMode,
    action: state.action,
    paused: state.paused,
    simTime: Number(state.simTime.toFixed(3)),
    cutterFeed: Number(state.cutterFeed.toFixed(4)),
    cutterRpm: Number(state.cutterRpm.toFixed(2)),
    cutterThrustKn: Number(state.cutterThrustKn.toFixed(1)),
    cutterTorqueKnm: Number(state.cutterTorqueKnm.toFixed(1)),
    explodeRatio: Number(state.explodeRatio.toFixed(3)),
    dorsalOpen: Number(state.dorsalOpen.toFixed(3)),
    helmetOpen: Number(state.helmetOpen.toFixed(3)),
    diveProgress: Number(state.diveProgress.toFixed(3)),
    burialDepthM: Number(lastKinematics.burialDepth.toFixed(3)),
    burialPct: lastKinematics.burialPct,
    groundedLegs: lastKinematics.groundedCount,
    groundSpeedMs: Number(lastKinematics.groundSpeed.toFixed(3)),
    xray: state.xray,
    skeletonVisible: state.skeletonVisible,
    footMode: state.footMode,
    selectedPart: state.selectedPart,
    chassisOffset: { ...state.chassisOffset },
    overlays: { fea: ov.feaVisible, dem: ov.demVisible },
    antiSlipSf: lastLegTelemetry.antiSlipSf,
    slipAlarm: lastLegTelemetry.slipAlarm,
    legs: Object.fromEntries(
      LEG_IDS.map((id) => {
        const l = lastKinematics.legs[id];
        return [id, {
          footWorld: {
            x: Number(l.footWorld.x.toFixed(4)),
            y: Number(l.footWorld.y.toFixed(4)),
            z: Number(l.footWorld.z.toFixed(4)),
          },
          inStance: l.inStance,
          manual: l.manual,
          reactionKn: lastLegTelemetry.perLegKn[id] || 0,
        }];
      })
    ),
  };
}

function executeNL(rawText) {
  const live = getLiveState();
  const plan = compileNaturalLanguage(rawText, live);
  state.lastNLCommand = { text: rawText, ...plan };

  if (ui.nlFeedback) {
    ui.nlFeedback.textContent = plan.summary;
    ui.nlFeedback.classList.toggle('error', !plan.ok);
  }
  if (!plan.ok) {
    return { ok: false, command: plan, state: getLiveState() };
  }

  const p = plan.patch || {};
  if (p.reset) {
    resetPose();
    return { ok: true, command: plan, state: getLiveState() };
  }

  if (p.clearManualLegs) state.legManualOffsets = {};
  if (typeof p.paused === 'boolean') state.paused = p.paused;
  if (p.action) {
    state.action = p.action;
    if (p.action === 'dive') {
      state.diveProgress = Math.max(state.diveProgress, 0.14);
      state.diveTarget = 0.88;
      state.divePhaseOsc = true;
    }
  }
  if (typeof p.diveProgress === 'number') {
    state.diveProgress = p.diveProgress;
    state.diveTarget = p.diveProgress;
    state.divePhaseOsc = false;
  }
  if (typeof p.explodeRatio === 'number') {
    state.explodeTarget = p.explodeRatio;
    // Apply immediately when triggered programmatically so immediate diagnostics reflect state
    state.explodeRatio = p.explodeRatio;
  }
  if (typeof p.cutterRpm === 'number') state.cutterRpm = p.cutterRpm;
  if (typeof p.cutterThrustKn === 'number') state.cutterThrustKn = p.cutterThrustKn;
  if (typeof p.cutterTorqueKnm === 'number') state.cutterTorqueKnm = p.cutterTorqueKnm;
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

  // Immediately evaluate kinematics & pose so synchronous callers read exact updated positions
  lastKinematics = computeRigKinematics(state);
  lastLegTelemetry = simOverlays.computeLiveLegTelemetry(lastKinematics, state);
  model.applyPose(lastKinematics, state);
  syncButtonsToState();
  updateTelemetryAndSvg(lastKinematics, lastLegTelemetry);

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

// FPS tracker
let fpsSmoothed = 60;
let lastFrameTime = performance.now();

function getSceneDiagnostics() {
  const rect = canvas.getBoundingClientRect();
  const keyPts = model.getKeyWorldPositions();
  const ov = simOverlays.getCounts();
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
    canvas_rect: {
      x: Math.round(rect.x),
      y: Math.round(rect.y),
      width: Math.round(rect.width),
      height: Math.round(rect.height),
    },
    overflow_x: Math.max(0, document.documentElement.scrollWidth - window.innerWidth),
    body_screen: projectToViewport(keyPts.bodyPos),
    cutter_screen: projectToViewport(keyPts.cutterPos),
    leg_L1_screen: projectToViewport(keyPts.legL1Pos),
    leg_R1_screen: projectToViewport(keyPts.legR1Pos),
    selected_part: state.selectedPart,
    selected_part_color_unchanged: model.verifySelectedPartColorUnchanged(),
    xray: state.xray,
    spine_continuous_nodes: model.reactorCores.length, // 7 physical cores joined by continuous TubeGeometry
    overlay_fea_count: ov.feaCount,
    overlay_dem_count: ov.demCount,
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
    sim_data_sources: simOverlays.getDataSources(),
    errors_count: Array.isArray(window.__cantusErrors) ? window.__cantusErrors.length : 0,
  };
}

// ============================================================================
// 7. Wire Up DOM Event Listeners
// ============================================================================

ui.modeBtns.forEach((btn) => {
  btn.addEventListener('click', () => setMode(btn.dataset.modeBtn));
});
ui.actionBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    const act = btn.dataset.actionBtn;
    setAction(act);
    if (act === 'dive') startCameraTween('burrow', 0.6);
    else if (act === 'walk') startCameraTween('side', 0.6);
  });
});
ui.camBtns.forEach((btn) => {
  btn.addEventListener('click', () => setCameraView(btn.dataset.camBtn));
});

if (ui.btnXray) ui.btnXray.addEventListener('click', () => setXray(!state.xray));
if (ui.btnSkeleton) ui.btnSkeleton.addEventListener('click', () => setSkeleton(!state.skeletonVisible));
if (ui.btnFootMode) ui.btnFootMode.addEventListener('click', () => setFootMode(state.footMode === 'claw' ? 'track' : 'claw'));
if (ui.btnFea) ui.btnFea.addEventListener('click', () => setOverlays({ fea: !simOverlays.getCounts().feaVisible }));
if (ui.btnDem) ui.btnDem.addEventListener('click', () => setOverlays({ dem: !simOverlays.getCounts().demVisible }));
if (ui.btnPause) ui.btnPause.addEventListener('click', () => setPaused(!state.paused));
if (ui.btnReset) ui.btnReset.addEventListener('click', () => resetPose());
if (ui.btnDorsal) ui.btnDorsal.addEventListener('click', () => {
  state.dorsalTarget = state.dorsalTarget > 0.3 ? 0 : 1;
  syncButtonsToState();
});
if (ui.btnHelmet) ui.btnHelmet.addEventListener('click', () => {
  state.helmetTarget = state.helmetTarget > 0.3 ? 0 : 1;
  syncButtonsToState();
});
if (ui.btnDrawer) ui.btnDrawer.addEventListener('click', () => {
  document.body.dataset.drawer = document.body.dataset.drawer === 'open' ? 'closed' : 'open';
});
if (ui.btnCloseInspector) ui.btnCloseInspector.addEventListener('click', () => selectPartAndUpdateUI(null));

if (ui.explodeSlider) {
  ui.explodeSlider.addEventListener('input', () => {
    const val = Number(ui.explodeSlider.value) / 100;
    state.explodeTarget = val;
    state.explodeRatio = val;
    if (val > 0.02) {
      state.activeMode = 'explode';
      state.action = 'idle';
      state.diveProgress = 0;
      state.diveTarget = 0;
    }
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
    syncSlidersToState();
  });
}

function submitNLFromInput() {
  if (!ui.nlInput) return;
  const txt = ui.nlInput.value.trim();
  if (!txt) return;
  executeNL(txt);
}
if (ui.nlRunBtn) ui.nlRunBtn.addEventListener('click', submitNLFromInput);
if (ui.nlInput) {
  ui.nlInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      submitNLFromInput();
    }
  });
}
ui.nlChips.forEach((chip) => {
  chip.addEventListener('click', () => {
    const cmd = chip.dataset.nlChip;
    if (ui.nlInput) ui.nlInput.value = cmd;
    executeNL(cmd);
  });
});

// Keyboard shortcuts (non-intrusive when typing in NL input)
window.addEventListener('keydown', (e) => {
  if (document.activeElement === ui.nlInput) return;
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
});

// Expose official Cantus Engineering API on window
window.CANTUS_ENG = {
  getLiveState,
  getSceneDiagnostics,
  setMode,
  executeNL,
  execNaturalLanguage: executeNL,
  resetPose,
  setExplode,
  setXray,
  setSkeleton,
  setFootMode,
  setOverlays,
  setCameraView,
  setPaused,
  setAction,
  selectPart: selectPartAndUpdateUI,
  loadSimOverlays: async () => {
    const res = await simOverlays.loadSimOverlays();
    syncButtonsToState();
    return res;
  },
};

// ============================================================================
// 8. Main 60 FPS Render Loop & Immediate First-Frame Ready
// ============================================================================

let uiThrottleTimer = 0;
let firstFrameDone = false;

// Attempt async load of real Track 3 simulation JSONs without blocking first-frame render
simOverlays.loadSimOverlays().then(() => {
  syncButtonsToState();
});

syncButtonsToState();

function animate(now) {
  requestAnimationFrame(animate);
  const dtRaw = (now - lastFrameTime) / 1000;
  lastFrameTime = now;
  const dt = clamp(dtRaw, 0.001, 0.05);
  fpsSmoothed = lerp(fpsSmoothed, 1 / Math.max(dtRaw, 0.004), 0.12);

  // Smooth parameter interpolation
  state.explodeRatio = lerp(state.explodeRatio, state.explodeTarget, 1 - Math.exp(-10 * dt));
  state.dorsalOpen = lerp(state.dorsalOpen, state.dorsalTarget, 1 - Math.exp(-9 * dt));
  state.helmetOpen = lerp(state.helmetOpen, state.helmetTarget, 1 - Math.exp(-9 * dt));
  state.cutterFeed = lerp(state.cutterFeed, state.cutterFeedTarget, 1 - Math.exp(-10 * dt));

  if (!state.paused) {
    state.simTime += dt;
    // Cutterhead rotation (rad/s = rpm * 2*PI / 60)
    state.cutterAngle += (state.cutterRpm * Math.PI * 2 / 60) * dt;

    if (state.action === 'walk') {
      state.walkCycle = (state.walkCycle + state.walkFreq * dt) % 1000;
      // Scroll sand terrain at exact stride speed (strideLen / dutyFactor * walkFreq) for ZERO foot sliding!
      const exactSpeed = (0.86 / 0.68) * state.walkFreq;
      state.terrainScrollZ += exactSpeed * dt;
      model.updateTerrainSurface(state.terrainScrollZ);
    } else if (state.action === 'dive') {
      state.walkCycle = (state.walkCycle + 0.36 * dt) % 1000;
      // Smooth continuous subterranean dive progression down to 92% burial (loops gently after brief hold)
      state.diveProgress += 0.145 * dt;
      if (state.diveProgress > 0.96) {
        state.diveProgress = 0.96;
      }
      state.terrainScrollZ += 0.32 * dt;
      model.updateTerrainSurface(state.terrainScrollZ);
    } else {
      state.diveProgress = lerp(state.diveProgress, state.diveTarget, 1 - Math.exp(-6 * dt));
    }
  }

  // Camera smooth preset tween
  if (cameraTween) {
    cameraTween.elapsed += dt;
    const t = clamp(cameraTween.elapsed / cameraTween.duration, 0, 1);
    const s = t * t * (3 - 2 * t);
    camera.position.lerpVectors(cameraTween.fromPos, cameraTween.toPos, s);
    controls.target.lerpVectors(cameraTween.fromTarget, cameraTween.toTarget, s);
    if (t >= 1) cameraTween = null;
  }

  // Solve articulated kinematics + 3-DOF IK for all 12 legs
  lastKinematics = computeRigKinematics(state);
  lastLegTelemetry = simOverlays.computeLiveLegTelemetry(lastKinematics, state);

  // Apply pose to 3D rig, update sand plumes, skeleton avatar & DEM animation
  model.applyPose(lastKinematics, state);
  model.updateDustParticles(dt, state, lastKinematics);
  model.updateSkeletonAvatar(lastKinematics, state, lastLegTelemetry.perLegKn);
  simOverlays.updateAnimation(state.simTime, state.cutterRpm, state.paused);

  controls.update();
  enforceCameraBounds(state.terrainScrollZ);

  renderer.render(scene, camera);

  // Throttled HUD & SVG update (~18 Hz for ultra-smooth 60 fps WebGL without DOM churn)
  uiThrottleTimer += dt;
  if (!firstFrameDone || uiThrottleTimer >= 0.055) {
    uiThrottleTimer = 0;
    updateTelemetryAndSvg(lastKinematics, lastLegTelemetry);
  }

  if (!firstFrameDone) {
    firstFrameDone = true;
    window.ready = true;
  }
}

requestAnimationFrame(animate);
