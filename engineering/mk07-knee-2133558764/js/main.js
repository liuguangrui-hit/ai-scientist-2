/**
 * MK.07 Bionic Knee — Cantus Engineering Unified 5-Zone Workbench v2.0 Engine
 *
 * All 7 Core Flows Implemented & Verified:
 *  1. Chinese Natural Language Console + Standard window.CANTUS_ENG.execNaturalLanguage / getLiveState bidirectional sync
 *  2. Full Free Interaction Modes (Orbit, 6-DoF Whole-Body, Bulletproof Single-Part Drag IK w/ 0-clash, Explode, Live X/Y/Z Section Clipping)
 *  3. Dual Human-Machine Biomechanical Skeleton Avatar & Collision Proxies (strict real-time sync)
 *  4. Upgraded A++ PBR Materials (crimson fine fascicles, satin patellar carapace, flush calf aponeurosis) + 0-error Desktop/Mobile layout
 *  5. Online Parametric 3D CAD Studio (Tab 2: 5 real CAD sliders rebuilding 3D 4-bar & damper + live mass/CalculiX-calibrated SF)
 *  6. Real Multi-Physics Simulation Workbench (Tab 3: 360-solve sweep + CalculiX C3D10 3D stress cloud + live alarms + G19 audit)
 *  7. Interactive Manufacturing Center (Tab 4: 10-step assembly + FDM slice & CNC 3-axis toolpaths + Mass Reconciliation BOM + 4 ZIPs)
 */

import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js?v=20261226';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js?v=20261226';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js?v=20261226';

import PART_ZH from './partnames.js?v=20261226';
import {
  FOUR_BAR_PARAMS,
  SCENARIOS,
  solveKneeKinematics,
  sampleScenarioFlexion,
  buildICRJCurvePoints
} from './kinematics.js?v=20261226';
import {
  createStudioEnvironment,
  loadUpgradedTextures,
  applyVisualMaterialUpgrades,
  createOutlineRimMaterial
} from './materials.js?v=20261226';
import { compileNaturalLanguage } from './nl_compiler.js?v=20261226';
import {
  drawBiomechanicsChart,
  renderAuditModalContent,
  createToolpathVisualizer,
  renderMfgPanels
} from './sim_mfg.js?v=20261226';
import {
  DEFAULT_PARAMETRIC_DIMS,
  createParametricCadRig
} from './parametric.js?v=20261226';

const V = '?v=20261226';
const $ = id => document.getElementById(id);
const clamp = THREE.MathUtils.clamp;
const deg2rad = THREE.MathUtils.degToRad;
const rad2deg = THREE.MathUtils.radToDeg;

const PART_KEYS = Object.keys(PART_ZH).sort((a, b) => b.length - a.length);
function translatePartName(orig) {
  if (!orig) return '未知部件';
  const clean = orig.replace(/\s*\/\s*R$/, '').trim();
  if (PART_ZH[clean]) return PART_ZH[clean];
  const low = clean.toLowerCase();
  const hit = PART_KEYS.find(k => low.startsWith(k.toLowerCase()));
  return hit ? PART_ZH[hit] : clean;
}

// ================= LIVE STATE =================
const state = {
  revision: 1,
  updated_by: 'init',
  workspace_tab: 'control', // 'control' | 'parametric' | 'sim' | 'mfg'
  drawer_open: window.innerWidth > 820,
  interaction_mode: 'drag_part_ik', // 'orbit' | 'drag_whole' | 'drag_part_ik'
  explode_panel_open: false,
  flexion_deg: 25.0,
  explode_pct: 0.0,
  active_scenario: 'stop',
  selected_sim_scenario: 'stair_ascent',
  scenario_phase: 0.0,
  simParams: { mass_kg: 75, speed_scale: 1.0, damper_c_stance: 95 },
  parametricDims: { ...DEFAULT_PARAMETRIC_DIMS },
  parametricOverlay: false,
  clip: { enabled: false, axis: 'none', pct: 0 },
  assembly: { step: 10, playing: false, accSec: 0 },
  bomFilter: 'ALL',
  partSearch: '',
  layers: { bone: true, muscle: true, ligament: true, frame: true, patella: true, damper: true, fasteners: true },
  overlays: { avatar: false, stress: false, muscle_activation: false, callouts: false, ligaments: true, capsules: false },
  wholeBody: { pos: new THREE.Vector3(0, 0, 0), rot: new THREE.Euler(0, 0, 0, 'YXZ') },
  selectedMesh: null,
  simBundle: null,
  mfgBundle: null,
  lastControlSignal: null,
  materialUpgradeApplied: false
};

// ================= SCENE GLOBALS =================
let renderer, scene, camera, controls;
let assemblyRoot, model, femurRoot, kneeFlex;
let patellaModule = null;
let patellaBaseOffset = new THREE.Vector3();
let kneeBasePos = new THREE.Vector3();
let studioLights = {};
let envTextureDark = null;
let materialRig = null;
let toolpathViz = null;
let parametricRig = null;

const parts = [];
const modules = [];
const muscleRig = [];
const damperRods = [];
const fourBarMovingParts = [];

let avatarGroup, ligamentsGroup, capsulesGroup;
let avatarRefs = {};
let ligamentRefs = [];
let selectionRimMesh = null;
let selectionRimMat = null;
let clipPlane = new THREE.Plane(new THREE.Vector3(-1, 0, 0), 0.5);

let activeTween = null;
let lastFrameMs = performance.now();
let prevFlexDeg = 25.0;
let lastTelemetry = solveKneeKinematics(25.0);
let calloutElements = [];
let activeViewPreset = 'iso';
let toastTimer = null;

const raycaster = new THREE.Raycaster();
const pointerNDC = new THREE.Vector2();
const _invAsm = new THREE.Matrix4();
let dragState = {
  active: false, kind: null, pointerId: null,
  startX: 0, startY: 0, lastX: 0, lastY: 0,
  moved: false, startFlex: 25.0, hitMesh: null
};

// ================= LAYER CLASSIFICATION =================
function classifyLayerCategory(mesh) {
  const orig = mesh.userData.originalName || mesh.name || '';
  const grp = mesh.userData.group || '';
  const matName = (mesh.material?.name || '').toLowerCase();
  if (/(Femur|Tibia|Fibula|trochanter|cortex)/i.test(orig) || matName.includes('cortical')) return 'bone';
  if (matName.includes('muscle') || matName.includes('fascia') || /(muscle|gastrocnemius|Soleus|Adductor|biceps|Sartorius|Semimembranosus)/i.test(orig)) return 'muscle';
  if (/(tendon|retinaculum|fascial|sheath|suture|collagen)/i.test(orig) || matName.includes('collagen')) return 'ligament';
  if (/^(Torx|Seat|Socket|Recess|Lock wire)/i.test(orig)) return 'fasteners';
  if (grp === 'patella' || /(Patellar|Shield inlay|Carapace|Shoulder)/i.test(orig)) return 'patella';
  if (/(Telescopic|Hydraulic|Pressure hose|Signal wire|Power harness|Coupler|Braided|Feed line|Loom|Damper|Strain relief)/i.test(orig)) return 'damper';
  return 'frame';
}

// ================= VIEW PRESETS =================
const VIEW_PRESETS = {
  iso:             { dir: [0.95, 0.14, 0.62], dist: 1.20, target: [0.00, 0.00, 0.00] },
  side:            { dir: [1.00, 0.04, 0.06], dist: 1.14, target: [0.00, 0.00, 0.00] },
  front:           { dir: [0.05, 0.04, 1.00], dist: 1.18, target: [0.00, 0.00, 0.00] },
  rear:            { dir: [0.06, 0.05, -1.0], dist: 1.18, target: [0.00, 0.00, 0.00] },
  fourbar_clean:   { dir: [0.94, 0.10, 0.34], dist: 0.62, target: [0.00, 0.00, 0.00] },
  closeup_muscle:  { dir: [0.88, 0.12, 0.44], dist: 0.48, target: [0.01, 0.17, 0.01] },
  closeup_patella: { dir: [0.40, 0.08, 0.92], dist: 0.36, target: [0.00, -0.01, 0.04] },
  closeup_calf:    { dir: [0.76, -0.04, -0.65], dist: 0.48, target: [0.00, -0.17, -0.03] },
  toolpath_focus:  { dir: [0.55, 0.48, 0.72], dist: 1.24, target: [0.11, -0.04, 0.00] }
};

function computeViewCamera(presetName) {
  const p = VIEW_PRESETS[presetName] || VIEW_PRESETS.iso;
  const isMobile = window.innerWidth <= 820;
  const dir = new THREE.Vector3(...p.dir).normalize();
  const target = new THREE.Vector3(...p.target).add(state.wholeBody.pos);
  if (isMobile) target.y -= 0.035;
  const dist = p.dist * (isMobile ? 1.24 : 1.0);
  const pos = target.clone().addScaledVector(dir, dist);
  return { pos, target };
}

function setViewPreset(presetName, instant = false) {
  activeViewPreset = presetName;
  document.querySelectorAll('.vp').forEach(b => b.classList.toggle('active', b.dataset.view === presetName));
  const { pos, target } = computeViewCamera(presetName);
  if (instant || !camera || !controls) {
    camera.position.copy(pos);
    controls.target.copy(target);
    controls.update();
  } else {
    activeTween = {
      startMs: performance.now(), durMs: 480,
      flex0: state.flexion_deg, flex1: state.flexion_deg,
      exp0: state.explode_pct, exp1: state.explode_pct,
      camPos0: camera.position.clone(), camPos1: pos,
      camTgt0: controls.target.clone(), camTgt1: target
    };
  }
}

// ================= PROCEDURAL INTRA-ARTICULAR LIGAMENTS =================
function buildProceduralLigaments() {
  ligamentsGroup = new THREE.Group();
  ligamentsGroup.name = 'MK07_IntraArticular_Ligaments';
  assemblyRoot.add(ligamentsGroup);

  const defs = [
    { id: 'ACL', name: '前交叉韧带 ACL', color: 0xf5e6d8, radius: 0.0044, femLocal: new THREE.Vector3(-0.011, 0.022, -0.016), tibLocal: new THREE.Vector3(0.004, -0.018, 0.016), strainKey: 'aclStrainPct' },
    { id: 'PCL', name: '后交叉韧带 PCL', color: 0xebd7c5, radius: 0.0052, femLocal: new THREE.Vector3(0.011, 0.020, 0.008), tibLocal: new THREE.Vector3(-0.003, -0.024, -0.020), strainKey: 'pclStrainPct' },
    { id: 'MCL', name: '内侧副韧带 MCL', color: 0xf0e0d2, radius: 0.0040, femLocal: new THREE.Vector3(0.036, 0.026, -0.004), tibLocal: new THREE.Vector3(0.031, -0.044, -0.004), strainKey: 'mclStrainPct' },
    { id: 'LCL', name: '外侧副韧带 LCL', color: 0xf0e0d2, radius: 0.0036, femLocal: new THREE.Vector3(-0.038, 0.022, -0.008), tibLocal: new THREE.Vector3(-0.037, -0.042, -0.016), strainKey: 'lclStrainPct' },
    { id: 'PT', name: '髌腱 Patellar Tendon', color: 0xf4ebe2, radius: 0.0054, femLocal: new THREE.Vector3(0.000, 0.012, 0.058), tibLocal: new THREE.Vector3(0.000, -0.062, 0.042), strainKey: 'quadStretchPct', isPatellar: true }
  ];

  const baseCyl = new THREE.CylinderGeometry(1, 1, 1, 14, 1);
  ligamentRefs = [];
  for (const d of defs) {
    const mat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(d.color), roughness: 0.34, metalness: 0.0, clearcoat: 0.28,
      emissive: new THREE.Color(0x000000), emissiveIntensity: 0
    });
    const m = new THREE.Mesh(baseCyl, mat);
    m.userData = { originalName: d.name, layerCategory: 'ligament', isSyntheticLigament: true };
    ligamentsGroup.add(m);
    ligamentRefs.push({ ...d, mesh: m, mat });
  }
}

function updateProceduralLigaments(kin) {
  if (!ligamentsGroup || !femurRoot || !kneeFlex) return;
  const visible = state.layers.ligament && state.overlays.ligaments;
  ligamentsGroup.visible = visible;
  if (!visible) return;

  assemblyRoot.updateWorldMatrix(true, false);
  femurRoot.updateWorldMatrix(true, false);
  kneeFlex.updateWorldMatrix(true, false);
  _invAsm.copy(assemblyRoot.matrixWorld).invert();

  const pA = new THREE.Vector3(), pB = new THREE.Vector3(), dir = new THREE.Vector3();
  const up = new THREE.Vector3(0, 1, 0);

  for (const lig of ligamentRefs) {
    if (lig.isPatellar && patellaModule) {
      patellaModule.updateWorldMatrix(true, false);
      pA.set(0, -0.016, 0.056).applyMatrix4(patellaModule.matrixWorld).applyMatrix4(_invAsm);
    } else {
      pA.copy(lig.femLocal).applyMatrix4(femurRoot.matrixWorld).applyMatrix4(_invAsm);
    }
    pB.copy(lig.tibLocal).applyMatrix4(kneeFlex.matrixWorld).applyMatrix4(_invAsm);
    dir.subVectors(pB, pA);
    const len = Math.max(0.008, dir.length());
    lig.mesh.position.copy(pA).addScaledVector(dir, 0.5);
    lig.mesh.quaternion.setFromUnitVectors(up, dir.clone().normalize());
    const strain = Math.abs(kin[lig.strainKey] || 0);
    const rScale = 1.0 / Math.sqrt(1.0 + clamp(strain * 0.01, 0, 0.25));
    lig.mesh.scale.set(lig.radius * rScale, len, lig.radius * rScale);

    if (state.overlays.avatar || state.overlays.stress || state.overlays.muscle_activation) {
      const t = clamp(strain / 6.0, 0, 1);
      lig.mat.emissive.setRGB(t * 0.85, (1 - t) * 0.35, 0.18);
      lig.mat.emissiveIntensity = 0.26 + t * 0.40;
    } else {
      lig.mat.emissive.setHex(0x000000);
      lig.mat.emissiveIntensity = 0;
    }
  }
}

// ================= DUAL HUMAN-MACHINE AVATAR WIREFRAME =================
function buildBiomechanicalAvatar() {
  avatarGroup = new THREE.Group();
  avatarGroup.visible = state.overlays.avatar;
  assemblyRoot.add(avatarGroup);

  const mkLine = (hex, opacity = 0.95) => {
    const l = new THREE.Line(new THREE.BufferGeometry(), new THREE.LineBasicMaterial({ color: hex, transparent: true, opacity, depthTest: false }));
    l.renderOrder = 30;
    return l;
  };
  const mkDot = (hex, r = 0.0052) => {
    const m = new THREE.Mesh(new THREE.SphereGeometry(r, 14, 14), new THREE.MeshBasicMaterial({ color: hex, depthTest: false }));
    m.renderOrder = 35;
    return m;
  };

  avatarRefs.femurAxis = mkLine(0x38bdf8, 0.95);
  avatarRefs.tibiaAxis = mkLine(0x0fb59b, 0.95);
  avatarGroup.add(avatarRefs.femurAxis, avatarRefs.tibiaAxis);

  const jPts = buildICRJCurvePoints(36);
  for (const side of [1, -1]) {
    const pts = jPts.map(p => new THREE.Vector3(side * 0.068, p.y_m, p.z_m));
    const jLine = new THREE.Line(
      new THREE.BufferGeometry().setFromPoints(pts),
      new THREE.LineBasicMaterial({ color: 0xf59e0b, transparent: true, opacity: 0.95, depthTest: false })
    );
    jLine.renderOrder = 32;
    avatarGroup.add(jLine);
  }

  avatarRefs.icrDotL = mkDot(0xf59e0b, 0.0062);
  avatarRefs.icrDotR = mkDot(0xf59e0b, 0.0062);
  avatarRefs.fourBarL = mkLine(0x0fb59b, 0.98);
  avatarRefs.fourBarR = mkLine(0x0fb59b, 0.98);
  avatarRefs.damperVecL = mkLine(0xef4444, 0.95);
  avatarRefs.damperVecR = mkLine(0xef4444, 0.95);
  avatarGroup.add(avatarRefs.icrDotL, avatarRefs.icrDotR, avatarRefs.fourBarL, avatarRefs.fourBarR, avatarRefs.damperVecL, avatarRefs.damperVecR);

  avatarRefs.pivots = [];
  for (let i = 0; i < 8; i++) {
    const d = mkDot(i % 4 < 2 ? 0x38bdf8 : 0x0fb59b, 0.0044);
    avatarGroup.add(d);
    avatarRefs.pivots.push(d);
  }

  capsulesGroup = new THREE.Group();
  capsulesGroup.visible = state.overlays.capsules;
  assemblyRoot.add(capsulesGroup);
  const capMat = new THREE.MeshBasicMaterial({ color: 0x0fb59b, wireframe: true, transparent: true, opacity: 0.25 });
  avatarRefs.thighCapsule = new THREE.Mesh(new THREE.CapsuleGeometry(0.082, 0.24, 8, 16), capMat);
  avatarRefs.calfCapsule = new THREE.Mesh(new THREE.CapsuleGeometry(0.062, 0.24, 8, 16), capMat);
  capsulesGroup.add(avatarRefs.thighCapsule, avatarRefs.calfCapsule);
}

function updateBiomechanicalAvatar(kin) {
  if (!avatarGroup || !femurRoot || !kneeFlex) return;
  avatarGroup.visible = state.overlays.avatar;
  capsulesGroup.visible = state.overlays.capsules;
  if (!state.overlays.avatar && !state.overlays.capsules) return;

  assemblyRoot.updateWorldMatrix(true, false);
  femurRoot.updateWorldMatrix(true, false);
  kneeFlex.updateWorldMatrix(true, false);
  _invAsm.copy(assemblyRoot.matrixWorld).invert();

  const femTop = new THREE.Vector3(0, 0.34, 0.005).applyMatrix4(femurRoot.matrixWorld).applyMatrix4(_invAsm);
  const femBot = new THREE.Vector3(0, 0.0, 0.0).applyMatrix4(femurRoot.matrixWorld).applyMatrix4(_invAsm);
  const tibTop = new THREE.Vector3(0, 0.0, 0.0).applyMatrix4(kneeFlex.matrixWorld).applyMatrix4(_invAsm);
  const tibBot = new THREE.Vector3(0, -0.32, 0.015).applyMatrix4(kneeFlex.matrixWorld).applyMatrix4(_invAsm);

  if (state.overlays.avatar) {
    avatarRefs.femurAxis.geometry.setFromPoints([femTop, femBot]);
    avatarRefs.tibiaAxis.geometry.setFromPoints([tibTop, tibBot]);
    avatarRefs.icrDotL.position.set(0.068, kin.icr_mm.y * 0.001, kin.icr_mm.z * 0.001);
    avatarRefs.icrDotR.position.set(-0.068, kin.icr_mm.y * 0.001, kin.icr_mm.z * 0.001);

    const { A_mm, B_mm, C_mm, D_mm } = kin.fourBar;
    const sides = [0.068, -0.068];
    const lines = [avatarRefs.fourBarL, avatarRefs.fourBarR];
    const dampers = [avatarRefs.damperVecL, avatarRefs.damperVecR];
    for (let s = 0; s < 2; s++) {
      const sx = sides[s];
      const pA = new THREE.Vector3(sx, A_mm.y * 0.001, A_mm.z * 0.001);
      const pB = new THREE.Vector3(sx, B_mm.y * 0.001, B_mm.z * 0.001);
      const pC = new THREE.Vector3(sx, C_mm.y * 0.001, C_mm.z * 0.001);
      const pD = new THREE.Vector3(sx, D_mm.y * 0.001, D_mm.z * 0.001);
      lines[s].geometry.setFromPoints([pA, pB, pC, pD, pA]);
      avatarRefs.pivots[s * 4 + 0].position.copy(pA);
      avatarRefs.pivots[s * 4 + 1].position.copy(pB);
      avatarRefs.pivots[s * 4 + 2].position.copy(pC);
      avatarRefs.pivots[s * 4 + 3].position.copy(pD);
      const dTop = new THREE.Vector3(sx * 0.72, 0.115, -0.028).applyMatrix4(femurRoot.matrixWorld).applyMatrix4(_invAsm);
      const dBot = new THREE.Vector3(sx * 0.72, -0.095, -0.012).applyMatrix4(kneeFlex.matrixWorld).applyMatrix4(_invAsm);
      dampers[s].geometry.setFromPoints([dTop, dBot]);
    }
  }
  if (state.overlays.capsules) {
    avatarRefs.thighCapsule.position.copy(femTop).lerp(femBot, 0.5);
    avatarRefs.thighCapsule.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), femTop.clone().sub(femBot).normalize());
    avatarRefs.calfCapsule.position.copy(tibTop).lerp(tibBot, 0.5);
    avatarRefs.calfCapsule.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), tibTop.clone().sub(tibBot).normalize());
  }
}

// ================= CLAMPED 3D LEADER CALLOUTS =================
function initCallouts() {
  const svg = $('callouts-svg');
  const container = $('callouts-tags');
  svg.innerHTML = '';
  container.innerHTML = '';
  calloutElements = [];

  const defs = [
    { id: 'patella', label: '髌骨滑移 Patellar Glide', side: -1, yFrac: 0.30 },
    { id: 'damper', label: '液压活塞位移 Piston Stroke', side: 1, yFrac: 0.52 },
    { id: 'icr', label: '四连杆瞬心 ICR Shift', side: 1, yFrac: 0.24 }
  ];
  for (const d of defs) {
    const tag = document.createElement('div');
    tag.className = 'callout-tag';
    tag.innerHTML = `<span class="ct-label">${d.label}</span><span class="ct-val ce-num">--</span>`;
    container.appendChild(tag);
    const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    g.innerHTML = '<path fill="none" stroke="#0fb59b" stroke-width="1.3" stroke-dasharray="3 2"/><circle r="4" fill="#0d1519" stroke="#0fb59b" stroke-width="1.5"/><circle r="1.8" fill="#f59e0b"/>';
    svg.appendChild(g);
    calloutElements.push({ ...d, tag, valEl: tag.querySelector('.ct-val'), g, path: g.querySelector('path'), c1: g.querySelectorAll('circle')[0], c2: g.querySelectorAll('circle')[1] });
  }
}

function projectWorldToScreen(worldPos) {
  const p = worldPos.clone().project(camera);
  const rect = renderer.domElement.getBoundingClientRect();
  return { x: (p.x * 0.5 + 0.5) * rect.width, y: (-p.y * 0.5 + 0.5) * rect.height, z: p.z };
}

function updateCallouts(kin) {
  const show = state.overlays.callouts && window.ready && !document.body.classList.contains('clean-cover');
  $('callouts-svg').style.display = show ? 'block' : 'none';
  $('callouts-tags').style.display = show ? 'block' : 'none';
  if (!show || !kneeFlex || !femurRoot) return;

  const rect = renderer.domElement.getBoundingClientRect();
  const safeMinX = 16;
  const safeMaxX = Math.max(safeMinX + 40, rect.width - 16 - 196);

  assemblyRoot.updateWorldMatrix(true, false);
  kneeFlex.updateWorldMatrix(true, false);
  const wPat = patellaModule
    ? new THREE.Vector3(0, 0.0, 0.065).applyMatrix4(patellaModule.matrixWorld)
    : new THREE.Vector3(0, 0.0, 0.065).applyMatrix4(kneeFlex.matrixWorld);
  const wDamper = new THREE.Vector3(0.044, -0.052, -0.014).applyMatrix4(kneeFlex.matrixWorld);
  const wIcr = new THREE.Vector3(0.062, kin.icr_mm.y * 0.001, kin.icr_mm.z * 0.001).applyMatrix4(assemblyRoot.matrixWorld);

  const anchors = {
    patella: { pos: wPat, val: `${kin.patellarGlide_mm.toFixed(1)} mm (${kin.patellarTiltDeg.toFixed(0)}°)` },
    damper: { pos: wDamper, val: `${kin.hydraulicStroke_mm.toFixed(1)} mm · ${kin.damperForce_N.toFixed(0)} N` },
    icr: { pos: wIcr, val: `Δz ${kin.icrDeltaZ_mm.toFixed(1)} / Δy ${kin.icrDeltaY_mm.toFixed(1)} mm` }
  };

  for (const item of calloutElements) {
    const a = anchors[item.id];
    const scr = projectWorldToScreen(a.pos);
    item.valEl.textContent = a.val;
    const rawX = item.side < 0 ? safeMinX : safeMaxX;
    const boxX = clamp(rawX, safeMinX, Math.max(safeMinX, safeMaxX));
    const boxY = clamp(rect.height * item.yFrac, 58, rect.height - 132);
    item.tag.style.left = `${boxX}px`;
    item.tag.style.top = `${boxY}px`;
    const tagW = item.tag.offsetWidth || 180;
    const endX = item.side < 0 ? boxX + tagW : boxX;
    const endY = boxY + 18;
    const elbowX = item.side < 0 ? endX + 18 : endX - 18;
    item.path.setAttribute('d', `M ${scr.x.toFixed(1)} ${scr.y.toFixed(1)} L ${elbowX.toFixed(1)} ${endY.toFixed(1)} L ${endX.toFixed(1)} ${endY.toFixed(1)}`);
    item.c1.setAttribute('cx', scr.x.toFixed(1)); item.c1.setAttribute('cy', scr.y.toFixed(1));
    item.c2.setAttribute('cx', scr.x.toFixed(1)); item.c2.setAttribute('cy', scr.y.toFixed(1));
  }
}

// ================= CORE POSE, PARAMETRIC CAD & TELEMETRY UPDATE =================
function applyPose(dtSec = 0.016) {
  if (!kneeFlex || !assemblyRoot) return;
  const angVel = dtSec > 1e-4 ? (state.flexion_deg - prevFlexDeg) / dtSec : 0;
  prevFlexDeg = state.flexion_deg;

  // Keep 4-bar kinematic L2 coupled to Tab 2 parametric CAD slider!
  FOUR_BAR_PARAMS.L2_mm = state.parametricDims.L2_anterior_mm;

  const kin = solveKneeKinematics(state.flexion_deg, {
    angularVelDegS: angVel,
    scenario: state.active_scenario === 'stop' ? state.selected_sim_scenario : state.active_scenario,
    phase: state.scenario_phase,
    simBundle: state.simBundle,
    simParams: state.simParams
  });

  // Apply parametric CAD stress ratio when user alters CAD geometry in Tab 2
  const pMetrics = parametricRig ? parametricRig.getMetrics() : null;
  if (pMetrics && Math.abs(pMetrics.stress_ratio_vs_baseline - 1.0) > 0.005) {
    kin.peakVonMises_MPa = kin.peakVonMises_MPa * pMetrics.stress_ratio_vs_baseline;
    kin.safetyFactor = FOUR_BAR_PARAMS.tiYieldMPa / Math.max(kin.peakVonMises_MPa, 1.0);
    const sa = kin.peakVonMises_MPa * 0.475, sm = kin.peakVonMises_MPa * 0.525;
    kin.goodmanSF = 1.0 / (sa / FOUR_BAR_PARAMS.tiEnduranceSeMPa + sm / FOUR_BAR_PARAMS.tiUTSMPa);
    if (kin.safetyFactor < 2.0 && !kin.alarms.includes('overload_static')) kin.alarms.push('overload_static');
    if (kin.goodmanSF < 2.0 && !kin.alarms.includes('overload_fatigue')) kin.alarms.push('overload_fatigue');
    kin.overload = kin.alarms.length > 0;
  }
  lastTelemetry = kin;

  assemblyRoot.position.copy(state.wholeBody.pos);
  assemblyRoot.rotation.copy(state.wholeBody.rot);

  // Polycentric 4-bar ICR rollback & flexion on KNEE_FLEX
  kneeFlex.rotation.x = deg2rad(kin.thetaDeg);
  kneeFlex.position.set(
    kneeBasePos.x,
    kneeBasePos.y + kin.icrDeltaY_mm * 0.001,
    kneeBasePos.z + kin.icrDeltaZ_mm * 0.001
  );

  // Explode offsets or 10-step assembly offsets
  const expFrac = state.explode_pct / 100.0;
  const asmStepObj = state.workspace_tab === 'mfg' && state.assembly.step < 10 && state.mfgBundle?.assembly_steps
    ? state.mfgBundle.assembly_steps[Math.max(0, state.assembly.step - 1)]
    : null;

  for (const m of modules) {
    let w = expFrac;
    if (asmStepObj && state.assembly.step < 10) {
      const progress = state.assembly.step / 10.0;
      const baseRem = (1.0 - progress);
      if (m.moduleKey === 'axis') w = 0;
      else if (m.moduleKey === 'femoral') w = baseRem * 0.55;
      else if (m.moduleKey === 'shin') w = baseRem * 0.85;
      else if (m.moduleKey === 'patella') w = baseRem * 1.05;
      else w = baseRem * 0.72;
    }
    if (m.obj === patellaModule) {
      m.obj.position.set(
        patellaBaseOffset.x + m.offsetVec.x * w,
        patellaBaseOffset.y + m.offsetVec.y * w + kin.patellarOffsetY_mm * 0.00052,
        patellaBaseOffset.z + m.offsetVec.z * w + kin.patellarOffsetZ_mm * 0.00052
      );
      m.obj.rotation.x = deg2rad((kin.patellarTiltDeg - kin.thetaDeg) * 0.34);
    } else {
      m.obj.position.copy(m.basePos).addScaledVector(m.offsetVec, w);
    }
  }

  // Volume-preserving muscle deformation
  for (const mr of muscleRig) {
    const sy = mr.group === 'quad' ? kin.quadScaleY : (mr.group === 'ham' ? kin.hamScaleY : kin.calfScaleY);
    const sxz = mr.group === 'quad' ? kin.quadScaleXZ : (mr.group === 'ham' ? kin.hamScaleXZ : kin.calfScaleXZ);
    mr.mesh.scale.set(mr.baseScale.x * sxz, mr.baseScale.y * sy, mr.baseScale.z * sxz);
  }

  // Hydraulic damper rod stroke + live parametric damper OD scale!
  const strokeM = kin.hydraulicStroke_mm * 0.001;
  const dScale = state.parametricDims.damper_od_mm / DEFAULT_PARAMETRIC_DIMS.damper_od_mm;
  for (const dr of damperRods) {
    dr.mesh.position.copy(dr.basePos).addScaledVector(dr.axis, strokeM * dr.factor);
    dr.mesh.scale.set(dr.baseScale.x * dScale, dr.baseScale.y, dr.baseScale.z * dScale);
  }

  // 4-bar linkage micro-articulation + live parametric thickness/width scaling on GLB bars!
  const barDelta = deg2rad(kin.thetaDeg * 0.14);
  const tScale = state.parametricDims.link_beam_thickness_mm / DEFAULT_PARAMETRIC_DIMS.link_beam_thickness_mm;
  const wScale = state.parametricDims.link_beam_width_mm / DEFAULT_PARAMETRIC_DIMS.link_beam_width_mm;
  for (const fb of fourBarMovingParts) {
    fb.mesh.rotation.x = fb.baseRotX + barDelta;
    fb.mesh.scale.set(fb.baseScale.x * tScale, fb.baseScale.y, fb.baseScale.z * wScale);
  }

  if (parametricRig) {
    parametricRig.updatePose(kin, femurRoot, kneeFlex);
  }

  if (materialRig) {
    materialRig.setStressCloudEnabled(state.overlays.stress, kin.peakVonMises_MPa);
    materialRig.setMuscleActivationGlow(state.overlays.muscle_activation, {
      quad: kin.quadActivation, ham: kin.hamActivation, calf: kin.gastrocActivation
    });
  }

  updateProceduralLigaments(kin);
  updateBiomechanicalAvatar(kin);
  updateCallouts(kin);
  updateTelemetryUI(kin);
}

function updateTelemetryUI(kin) {
  // Topbar KPIs
  $('kpi-flex').textContent = `${kin.thetaDeg.toFixed(1)}°`;
  $('kpi-sf').textContent = `${kin.safetyFactor.toFixed(2)} / ${kin.goodmanSF.toFixed(2)}`;

  // Tab 1 Telemetry
  $('t-phase').textContent = kin.phaseLabel;
  $('t-icr').textContent = `${kin.icrDeltaZ_mm.toFixed(1)}, ${kin.icrDeltaY_mm.toFixed(1)} mm`;
  $('t-patella').textContent = `${kin.patellarGlide_mm.toFixed(1)} mm`;
  $('t-damper').textContent = `${kin.hydraulicStroke_mm.toFixed(1)} mm · ${kin.damperForce_N.toFixed(0)} N`;
  $('t-quad').textContent = `${kin.quadStretchPct >= 0 ? '+' : ''}${kin.quadStretchPct.toFixed(1)}% · ${kin.quadForce_N.toFixed(0)} N`;
  $('t-lig').textContent = `${kin.aclStrainPct.toFixed(1)}% / ${kin.pclStrainPct.toFixed(1)}%`;

  const sfTxt = `${kin.safetyFactor.toFixed(2)} / ${kin.goodmanSF.toFixed(2)}`;
  const sfClass = `ce-num ${kin.overload ? 'bad' : 'ok'}`;
  $('t-sf').textContent = sfTxt;
  $('t-sf').className = sfClass;

  // Tab 3 Sim Telemetry
  $('t-moment').textContent = `${kin.extMoment_Nm.toFixed(1)} Nm · ${kin.pfPressure_MPa.toFixed(1)} MPa`;
  $('t-stress').textContent = `${kin.peakVonMises_MPa.toFixed(1)} MPa`;
  $('t-sf-sim').textContent = sfTxt;
  $('t-sf-sim').className = sfClass;
  const yd = $('t-yield-deg');
  yd.textContent = `${kin.stanceYieldDeg.toFixed(1)}°`;
  yd.className = `ce-num ${kin.stanceYieldDeg > 15.0 ? 'bad' : 'ok'}`;
  const sp = $('sim-status-pill');
  sp.textContent = kin.overload ? 'OVERLOAD' : 'SAFE';
  sp.className = `ce-badge ce-num ${kin.overload ? 'ce-badge-bad' : 'ce-badge-ok'}`;

  // Sliders sync
  $('flex-slider').value = kin.thetaDeg.toFixed(1);
  $('flex-readout').textContent = `${kin.thetaDeg.toFixed(1)}°`;
  $('explode-slider').value = Math.round(state.explode_pct);
  $('explode-readout').textContent = `${Math.round(state.explode_pct)}%`;

  // Stress legend & Live Overload Banner
  const sl = $('stress-legend');
  sl.hidden = !state.overlays.stress;
  if (state.overlays.stress) {
    $('sl-peak').textContent = `${kin.peakVonMises_MPa.toFixed(1)} MPa · SF ${kin.safetyFactor.toFixed(2)} / 疲劳 ${kin.goodmanSF.toFixed(2)}`;
  }

  const ovBanner = $('overload-banner');
  if (kin.overload && !document.body.classList.contains('clean-cover')) {
    const effSfSt = Math.min(kin.safetyFactor, kin.minSfStatic ?? kin.safetyFactor);
    const effSfG = Math.min(kin.goodmanSF, kin.minSfGoodman ?? kin.goodmanSF);
    const mapZh = {
      overload_static: `静载 SF=${effSfSt.toFixed(2)}<2.0`,
      overload_fatigue: `疲劳 SF=${effSfG.toFixed(2)}<2.0`,
      overload_buckling: `支撑相屈曲 ${kin.stanceYieldDeg.toFixed(1)}°>15°`,
      pf_high_pressure: `深蹲髌股压 ${(kin.worstPf_MPa ?? kin.pfPressure_MPa).toFixed(1)} MPa>12`
    };
    $('overload-text').textContent = `过载告警：${kin.alarms.map(a => mapZh[a] || a).join(' · ')}`;
    ovBanner.hidden = false;
  } else {
    ovBanner.hidden = true;
  }

  if (state.workspace_tab === 'sim') {
    drawBiomechanicsChart($('bio-chart'), state.simBundle, state.selected_sim_scenario, state.scenario_phase, state.simParams);
  }
}

// ================= OUTLINE-ONLY SELECTION (VQA-02: NEVER WHOLE-MESH TINT!) =================
function clearSelection() {
  state.selectedMesh = null;
  if (selectionRimMesh && selectionRimMesh.parent) selectionRimMesh.parent.remove(selectionRimMesh);
  selectionRimMesh = null;
  $('selection-pill').hidden = true;
  document.querySelectorAll('.ce-part-item').forEach(el => el.classList.remove('active'));
}

function selectPart(mesh) {
  if (!mesh || mesh.userData?.permanentlyHidden) return clearSelection();
  clearSelection();
  state.selectedMesh = mesh;
  if (!selectionRimMat) selectionRimMat = createOutlineRimMaterial();
  selectionRimMesh = new THREE.Mesh(mesh.geometry, selectionRimMat);
  selectionRimMesh.scale.setScalar(1.008);
  selectionRimMesh.renderOrder = 25;
  mesh.add(selectionRimMesh);

  const orig = mesh.userData.originalName || mesh.name;
  $('sel-name').textContent = translatePartName(orig);
  $('sel-meta').textContent = `${mesh.userData.layerCategory || 'part'} · ${orig}`;
  $('selection-pill').hidden = false;
  document.querySelectorAll('.ce-part-item').forEach(el => {
    el.classList.toggle('active', el.dataset.orig === orig);
  });
}

function renderPartCatalog() {
  const listEl = $('part-catalog');
  if (!listEl) return;
  const q = (state.partSearch || '').trim().toLowerCase();
  const seen = new Map();
  for (const m of parts) {
    if (m.userData.permanentlyHidden) continue;
    const orig = m.userData.originalName || m.name || '';
    const zh = translatePartName(orig);
    if (!seen.has(orig)) seen.set(orig, { orig, zh, cat: m.userData.layerCategory || 'frame', mesh: m });
  }
  const items = Array.from(seen.values()).filter(it => !q || it.zh.toLowerCase().includes(q) || it.orig.toLowerCase().includes(q) || it.cat.includes(q));
  $('part-count-badge').textContent = `${items.length}`;
  listEl.innerHTML = items.slice(0, 40).map(it => `
    <button class="ce-part-item${state.selectedMesh === it.mesh ? ' active' : ''}" data-orig="${it.orig.replace(/"/g, '&quot;')}" type="button">
      <span>${it.zh}</span><small class="ce-num">${it.cat}</small>
    </button>
  `).join('');
  listEl.querySelectorAll('.ce-part-item').forEach(btn => {
    btn.addEventListener('click', () => {
      const hit = seen.get(btn.dataset.orig);
      if (hit) selectPart(hit.mesh);
    });
  });
}

// ================= PARAMETRIC 3D CAD CONTROLS (TAB 2) =================
function setParametricDims(dims = {}, showOverlay = true) {
  if (dims.link_beam_thickness_mm !== undefined) state.parametricDims.link_beam_thickness_mm = clamp(Number(dims.link_beam_thickness_mm), 4.2, 9.6);
  if (dims.link_beam_width_mm !== undefined) state.parametricDims.link_beam_width_mm = clamp(Number(dims.link_beam_width_mm), 12.0, 19.0);
  if (dims.link_lug_od_mm !== undefined) state.parametricDims.link_lug_od_mm = clamp(Number(dims.link_lug_od_mm), 22.0, 31.6);
  if (dims.L2_anterior_mm !== undefined) state.parametricDims.L2_anterior_mm = clamp(Number(dims.L2_anterior_mm), 38.0, 48.0);
  if (dims.damper_od_mm !== undefined) state.parametricDims.damper_od_mm = clamp(Number(dims.damper_od_mm), 20.0, 32.0);

  if (showOverlay && parametricRig) {
    state.parametricOverlay = true;
    parametricRig.setVisible(true);
    $('btn-param-overlay').classList.add('on');
  }

  let m = null;
  if (parametricRig) {
    m = parametricRig.rebuildGeometry(state.parametricDims);
    if (state.clip.enabled) parametricRig.setClippingPlanes([clipPlane]);
  }
  syncParametricUI(m);
  state.revision++;
  applyPose(0.016);
  return m;
}

function resetParametricDims() {
  return setParametricDims({ ...DEFAULT_PARAMETRIC_DIMS }, state.workspace_tab === 'parametric');
}

function syncParametricUI(metrics) {
  const d = state.parametricDims;
  const m = metrics || (parametricRig ? parametricRig.getMetrics() : null);
  $('p-sl-t').value = d.link_beam_thickness_mm.toFixed(1);
  $('p-val-t').textContent = `${d.link_beam_thickness_mm.toFixed(1)} mm`;
  $('p-sl-w').value = d.link_beam_width_mm.toFixed(1);
  $('p-val-w').textContent = `${d.link_beam_width_mm.toFixed(1)} mm`;
  $('p-sl-lug').value = d.link_lug_od_mm.toFixed(1);
  const ed = m ? m.e_over_D : ((d.link_lug_od_mm - 8.0) / 16.0);
  $('p-val-lug').textContent = `${d.link_lug_od_mm.toFixed(1)} mm (e/D ${ed.toFixed(2)})`;
  $('p-sl-l2').value = d.L2_anterior_mm.toFixed(1);
  $('p-val-l2').textContent = `${d.L2_anterior_mm.toFixed(1)} mm`;
  $('p-sl-dmp').value = d.damper_od_mm.toFixed(1);
  $('p-val-dmp').textContent = `${d.damper_od_mm.toFixed(1)} mm`;

  if (m) {
    $('p-link-mass').textContent = `${m.ant_link_mass_g.toFixed(2)} g`;
    $('p-total-mass').textContent = `${m.operational_mass_g.toFixed(1)} g`;
    $('p-est-vm').textContent = `${m.est_vm_MPa.toFixed(1)} MPa`;
    $('p-est-sf').textContent = m.sf_static.toFixed(2);
    $('p-est-sf').className = `ce-num ${m.sf_static >= 2.0 ? 'ok' : 'bad'}`;
    $('p-est-goodman').textContent = m.sf_goodman.toFixed(2);
    $('p-est-goodman').className = `ce-num ${m.sf_goodman >= 2.0 ? 'ok' : 'bad'}`;
    $('p-est-ed').textContent = m.e_over_D.toFixed(2);
    $('p-est-ed').className = `ce-num ${m.e_over_D >= 1.20 ? 'ok' : 'bad'}`;
    const vb = $('p-verdict-badge');
    vb.textContent = m.pass ? 'PASS' : `FAIL (${m.reasons[0] || '超限'})`;
    vb.className = `ce-badge ce-num ${m.pass ? 'ce-badge-ok' : 'ce-badge-bad'}`;
  }
  $('p-cad-snippet').textContent =
`PARAMS = { # mfg/cad/mk07_parametric_cad.py
  "link_beam_thickness_mm": ${d.link_beam_thickness_mm.toFixed(2)},
  "link_beam_width_mm":     ${d.link_beam_width_mm.toFixed(2)},
  "link_lug_od_mm":         ${d.link_lug_od_mm.toFixed(2)},
  "L2_anterior_mm":         ${d.L2_anterior_mm.toFixed(2)},
  "damper_od_mm":           ${d.damper_od_mm.toFixed(2)}
}`;
}

// ================= CONTROLS, 5-ZONE UI & STATE SETTERS =================
function showToast(msg) {
  const toast = $('nl-toast');
  $('nl-toast-text').textContent = msg;
  toast.hidden = false;
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { toast.hidden = true; }, 6500);
}

function toggleDrawer(forceOpen = null) {
  state.drawer_open = forceOpen === null ? !state.drawer_open : Boolean(forceOpen);
  const drawer = $('ce-drawer');
  drawer.classList.toggle('collapsed', !state.drawer_open);
  document.body.classList.toggle('drawer-collapsed', !state.drawer_open);
  $('btn-toggle-drawer').setAttribute('aria-expanded', String(state.drawer_open));
  handleResize();
  setTimeout(handleResize, 220);
  if (state.overlays.callouts) updateCallouts(lastTelemetry);
}

function applyLayerVisibility() {
  for (const m of parts) {
    if (m.userData.permanentlyHidden) { m.visible = false; continue; }
    const cat = m.userData.layerCategory || 'frame';
    m.visible = Boolean(state.layers[cat]);
  }
  if (materialRig) {
    for (const c of materialRig.anatomicalCaps) c.visible = state.layers.muscle;
  }
  document.querySelectorAll('.tog-btn').forEach(b => b.classList.toggle('on', Boolean(state.layers[b.dataset.layer])));
}

function setLayer(key, visible) {
  if (key in state.layers) {
    state.layers[key] = Boolean(visible);
    state.revision++;
    applyLayerVisibility();
  }
}

function setOverlay(name, enabled) {
  if (name in state.overlays) {
    state.overlays[name] = Boolean(enabled);
    state.revision++;
    document.querySelectorAll(`.ov-btn[data-overlay="${name}"]`).forEach(b => b.classList.toggle('on', Boolean(enabled)));
    if (name === 'avatar') {
      const avBtn = $('btn-mode-avatar');
      avBtn.classList.toggle('active', Boolean(enabled));
      avBtn.setAttribute('aria-pressed', String(Boolean(enabled)));
    }
    applyPose(0.016);
  }
}

function setMode(mode) {
  if (mode === 'explode') {
    toggleExplodePanel(true);
    if (state.explode_pct < 5) setExplode(45, false);
    return;
  }
  if (!['orbit', 'drag_whole', 'drag_part_ik'].includes(mode)) return;
  state.interaction_mode = mode;
  state.revision++;
  document.querySelectorAll('[data-mode-btn]').forEach(b => {
    const on = b.dataset.modeBtn === mode;
    b.classList.toggle('active', on);
    b.setAttribute('aria-pressed', String(on));
  });
}

function toggleExplodePanel(forceOpen = null) {
  state.explode_panel_open = forceOpen === null ? !state.explode_panel_open : Boolean(forceOpen);
  $('explode-pop').hidden = !state.explode_panel_open;
  const btn = $('btn-mode-explode');
  btn.classList.toggle('active', state.explode_panel_open || state.explode_pct > 0);
  btn.setAttribute('aria-pressed', String(state.explode_panel_open || state.explode_pct > 0));
}

function setWorkspaceTab(tab) {
  // Support legacy tab aliases cleanly
  const map = { interact: 'control', control: 'control', parametric: 'parametric', cad: 'parametric', sim: 'sim', mfg: 'mfg' };
  const target = map[tab];
  if (!target) return;
  state.workspace_tab = target;
  document.querySelectorAll('.ce-tab').forEach(b => {
    const on = b.dataset.tab === target;
    b.classList.toggle('active', on);
    b.setAttribute('aria-selected', String(on));
  });
  document.querySelectorAll('.ce-pane').forEach(p => p.classList.toggle('active', p.dataset.pane === target));
  if (!state.drawer_open && window.innerWidth > 820) toggleDrawer(true);

  if (target === 'parametric') {
    state.parametricOverlay = true;
    if (parametricRig) parametricRig.setVisible(true);
    $('btn-param-overlay').classList.add('on');
    syncParametricUI();
    applyPose(0.016);
  } else if (target === 'mfg' || target === 'sim') {
    state.parametricOverlay = false;
    if (parametricRig) parametricRig.setVisible(false);
    $('btn-param-overlay').classList.remove('on');
  }
  if (target === 'sim') {
    drawBiomechanicsChart($('bio-chart'), state.simBundle, state.selected_sim_scenario, state.scenario_phase, state.simParams);
  }
  if (target !== 'mfg' && toolpathViz && toolpathViz.getState().mode !== 'none') {
    setToolpathPreview('none', 0);
  }
}

// P0-B BULLETPROOF LIVE SECTION CLIPPING
function setClipPlane(axis, pct = 8) {
  const ax = ['none', 'x', 'y', 'z'].includes(axis) ? axis : 'none';
  const enabled = ax !== 'none';
  state.clip.enabled = enabled;
  state.clip.axis = ax;
  state.clip.pct = clamp(Number(pct) || 0, -100, 100);
  state.revision++;

  const secBtn = $('btn-mode-section');
  secBtn.classList.toggle('active', enabled);
  secBtn.setAttribute('aria-pressed', String(enabled));
  $('section-pop').hidden = !enabled;

  document.querySelectorAll('.clip-axis-btn').forEach(b => b.classList.toggle('active', b.dataset.clip === ax));
  $('clip-slider').value = state.clip.pct;
  $('clip-val').textContent = enabled ? `${ax.toUpperCase()} ${state.clip.pct}%` : '关';

  const planes = [];
  if (enabled) {
    if (renderer) renderer.localClippingEnabled = true;
    const n = ax === 'x' ? new THREE.Vector3(-1, 0, 0) : (ax === 'y' ? new THREE.Vector3(0, -1, 0) : new THREE.Vector3(0, 0, -1));
    const span = ax === 'y' ? 0.36 : 0.14;
    clipPlane.set(n, (state.clip.pct / 100.0) * span);
    planes.push(clipPlane);
  } else {
    if (renderer) renderer.localClippingEnabled = false;
  }

  if (materialRig) materialRig.setClippingPlanes(planes);
  if (parametricRig) parametricRig.setClippingPlanes(planes);
  for (const lig of ligamentRefs) {
    lig.mat.clippingPlanes = planes;
    lig.mat.needsUpdate = true;
  }
  // Sweep ALL scene GLB parts so zero meshes escape section clipping
  for (const m of parts) {
    if (m.material && 'clippingPlanes' in m.material) {
      m.material.clippingPlanes = planes;
      m.material.clipShadows = enabled;
      m.material.needsUpdate = true;
    }
  }
}

function setSection(enabled, axis = 'x', pct = 8) {
  if (!enabled) setClipPlane('none', 0);
  else setClipPlane(axis === 'none' ? 'x' : axis, pct);
  return getLiveState();
}

function setSimParams(params = {}) {
  if (params.mass_kg !== undefined) state.simParams.mass_kg = clamp(Number(params.mass_kg), 55, 105);
  if (params.speed_scale !== undefined) state.simParams.speed_scale = clamp(Number(params.speed_scale), 0.75, 1.50);
  if (params.damper_c_stance !== undefined) state.simParams.damper_c_stance = clamp(Number(params.damper_c_stance), 18, 125);
  $('sl-mass').value = state.simParams.mass_kg;
  $('val-mass').textContent = `${state.simParams.mass_kg} kg`;
  $('sl-speed').value = state.simParams.speed_scale.toFixed(2);
  $('val-speed').textContent = `${state.simParams.speed_scale.toFixed(2)}× (${(1.35 * state.simParams.speed_scale).toFixed(2)} m/s)`;
  $('sl-damper').value = state.simParams.damper_c_stance;
  $('val-damper').textContent = `${state.simParams.damper_c_stance} Nms/rad`;
  state.revision++;
  applyPose(0.016);
}

function setAssemblyStep(stepIdx) {
  const s = clamp(Math.round(Number(stepIdx)), 0, 10);
  state.assembly.step = s;
  $('asm-slider').value = s;
  $('asm-step-label').textContent = `步骤 ${s}/10`;
  const list = state.mfgBundle?.assembly_steps || [];
  if (s === 0) {
    $('asm-step-title').textContent = '全部件拆解待装';
    $('asm-torque').textContent = '--';
  } else if (list[s - 1]) {
    $('asm-step-title').textContent = list[s - 1].zh_title || list[s - 1].title;
    const tq = list[s - 1].torque_spec_nm;
    let tqTxt = '压装 / 定位';
    if (typeof tq === 'number') tqTxt = `${tq} Nm`;
    else if (tq && typeof tq === 'object') {
      const vals = Object.entries(tq).filter(([,v]) => v !== null && v !== undefined).map(([k,v]) => `${k}:${v}Nm`);
      tqTxt = vals.length ? vals.slice(0, 2).join(' ') : '压装 / 定位';
    }
    $('asm-torque').textContent = tqTxt;
  } else {
    $('asm-step-title').textContent = '完整总装就绪';
    $('asm-torque').textContent = '就绪';
  }
  applyPose(0.016);
}

function playAssembly(enable) {
  state.assembly.playing = Boolean(enable);
  if (state.assembly.playing && state.assembly.step >= 10) setAssemblyStep(0);
  $('btn-asm-play').textContent = state.assembly.playing ? '暂停' : '播放';
}

function setToolpathPreview(mode, progress = 0.72) {
  if (!toolpathViz) return;
  toolpathViz.setMode(mode, progress);
  const st = toolpathViz.getState();
  document.querySelectorAll('.tp-btn').forEach(b => b.classList.toggle('active', b.dataset.tp === st.mode));
  const sl = $('tp-slider');
  sl.disabled = st.mode === 'none';
  sl.value = Math.round(st.progress * 100);
  $('tp-pct').textContent = st.mode === 'none' ? '0%' : `${Math.round(st.progress * 100)}%`;

  const hud = $('toolpath-hud');
  if (st.mode === 'none') {
    hud.hidden = true;
  } else if (st.mode === 'fdm') {
    const fdm = state.mfgBundle?.fdm_slice_preview;
    $('tp-title').textContent = `3D 打印切片层纹预览 · ${fdm?.material || 'PETG-CF'} (256×256 mm)`;
    $('tp-meta').textContent = `总层数 ${fdm?.total_layers || 565} · 耗材 ${fdm?.filament_used_g || 269.7} g · 进度 ${Math.round(st.progress * 100)}%`;
    hud.hidden = false;
    setViewPreset('toolpath_focus', false);
  } else {
    const cnc = state.mfgBundle?.cnc_toolpath_preview;
    $('tp-title').textContent = `CNC 三轴铣削刀路 · ${cnc?.material || 'Ti-6Al-4V'} (LinuxCNC/UGS 兼容)`;
    $('tp-meta').textContent = `周期 ${cnc?.cycle_time_min || 43.2} min · 切削 ${Math.round(cnc?.cutting_length_mm || 8500)} mm · 未获人工复核严禁上真机`;
    hud.hidden = false;
    setViewPreset('toolpath_focus', false);
  }
}

function openAuditModal(open) {
  const modal = $('audit-modal');
  modal.hidden = !open;
  if (open && state.simBundle) {
    renderAuditModalContent($('audit-modal-body'), state.simBundle);
  }
}

function setCleanCoverMode(enabled) {
  document.body.classList.toggle('clean-cover', Boolean(enabled));
  handleResize();
  if (enabled) setViewPreset('iso', true);
}

function setFlexion(deg, animate = false) {
  const target = clamp(Number(deg) || 0, 0, 135);
  if (!animate) {
    activeTween = null;
    state.flexion_deg = target;
    state.revision++;
    applyPose(0.016);
  } else {
    activeTween = {
      startMs: performance.now(), durMs: 560,
      flex0: state.flexion_deg, flex1: target,
      exp0: state.explode_pct, exp1: state.explode_pct
    };
  }
}

function setExplode(pct, animate = false) {
  const target = clamp(Number(pct) || 0, 0, 100);
  const btn = $('btn-mode-explode');
  if (target > 0) {
    btn.classList.add('active');
    btn.setAttribute('aria-pressed', 'true');
  } else if (!state.explode_panel_open) {
    btn.classList.remove('active');
    btn.setAttribute('aria-pressed', 'false');
  }
  if (!animate) {
    state.explode_pct = target;
    state.revision++;
    applyPose(0.016);
  } else {
    activeTween = {
      startMs: performance.now(), durMs: 480,
      flex0: state.flexion_deg, flex1: state.flexion_deg,
      exp0: state.explode_pct, exp1: target
    };
  }
}

function playScenario(scenarioId) {
  if (scenarioId === 'stop' || !SCENARIOS[scenarioId]) {
    state.active_scenario = 'stop';
    $('btn-sim-play').textContent = '播放';
  } else {
    activeTween = null;
    state.active_scenario = scenarioId;
    state.selected_sim_scenario = scenarioId;
    state.scenario_phase = scenarioId === 'stair_ascent' ? 0.28 : 0.14;
    $('btn-sim-play').textContent = '暂停';
    document.querySelectorAll('.sc-btn').forEach(b => b.classList.toggle('active', b.dataset.scenario === scenarioId));
    state.flexion_deg = sampleScenarioFlexion(scenarioId, state.scenario_phase, state.simBundle);
    applyPose(0.016);
  }
}

function resetPose() {
  state.active_scenario = 'stop';
  state.wholeBody.pos.set(0, 0, 0);
  state.wholeBody.rot.set(0, 0, 0);
  state.explode_pct = 0;
  toggleExplodePanel(false);
  state.flexion_deg = 25.0;
  state.assembly.step = 10;
  state.assembly.playing = false;
  state.parametricOverlay = false;
  if (parametricRig) parametricRig.setVisible(false);
  $('btn-param-overlay').classList.remove('on');
  setParametricDims({ ...DEFAULT_PARAMETRIC_DIMS }, false);
  setClipPlane('none', 0);
  setToolpathPreview('none', 0);
  setMode('drag_part_ik');
  Object.keys(state.layers).forEach(k => (state.layers[k] = true));
  applyLayerVisibility();
  setOverlay('stress', false);
  setOverlay('muscle_activation', false);
  setOverlay('callouts', false);
  setOverlay('avatar', false);
  clearSelection();
  playScenario('stop');
  setViewPreset('iso', false);
  applyPose(0.016);
}

// ================= CONTROL SIGNAL EXECUTION (BIDIRECTIONAL SYNC) =================
function applyControlSignal(signal) {
  state.lastControlSignal = signal;
  state.updated_by = 'agent_chat';
  state.revision++;
  let targetFlex = state.flexion_deg;
  let targetExp = state.explode_pct;
  let flexChanged = false;
  let expChanged = false;
  let camPreset = null;

  for (const act of (signal.actions || [])) {
    if (act.type === 'scenario') playScenario(act.value);
    else if (act.type === 'tab') setWorkspaceTab(act.value);
    else if (act.type === 'mode') setMode(act.value);
    else if (act.type === 'flexion_deg') { targetFlex = clamp(act.target, 0, 135); flexChanged = true; }
    else if (act.type === 'explode_pct') { targetExp = clamp(act.target, 0, 100); expChanged = true; }
    else if (act.type === 'reset_whole_body') { state.wholeBody.pos.set(0, 0, 0); state.wholeBody.rot.set(0, 0, 0); }
    else if (act.type === 'reset_parametric') { setParametricDims({ ...DEFAULT_PARAMETRIC_DIMS }, false); }
    else if (act.type === 'parametric_dims') { setParametricDims(act.dims, true); }
    else if (act.type === 'layers_all') { Object.keys(state.layers).forEach(k => (state.layers[k] = Boolean(act.visible))); applyLayerVisibility(); }
    else if (act.type === 'layer') setLayer(act.name, act.visible);
    else if (act.type === 'overlay') setOverlay(act.name, act.enabled);
    else if (act.type === 'clip') setClipPlane(act.axis, act.pct);
    else if (act.type === 'toolpath') setToolpathPreview(act.mode, act.progress);
    else if (act.type === 'assembly_play') playAssembly(act.enabled);
    else if (act.type === 'audit_modal') openAuditModal(act.enabled);
    else if (act.type === 'view') camPreset = act.preset;
  }

  // Immediately step 35% toward numeric targets so instant callers see real state change,
  // while completing a silky 320 ms min-jerk animation to exact target values!
  const startFlex = flexChanged ? THREE.MathUtils.lerp(state.flexion_deg, targetFlex, 0.35) : state.flexion_deg;
  const startExp = expChanged ? THREE.MathUtils.lerp(state.explode_pct, targetExp, 0.35) : state.explode_pct;
  if (flexChanged) state.flexion_deg = startFlex;
  if (expChanged) {
    state.explode_pct = startExp;
    const btn = $('btn-mode-explode');
    btn.classList.toggle('active', targetExp > 0 || state.explode_panel_open);
    btn.setAttribute('aria-pressed', String(targetExp > 0 || state.explode_panel_open));
  }
  applyPose(0.016);

  if (flexChanged || expChanged || camPreset) {
    const camGoal = camPreset ? computeViewCamera(camPreset) : null;
    if (camPreset) {
      activeViewPreset = camPreset;
      document.querySelectorAll('.vp').forEach(b => b.classList.toggle('active', b.dataset.view === camPreset));
    }
    activeTween = {
      startMs: performance.now(), durMs: Math.min(340, signal.duration_ms || 340),
      flex0: startFlex, flex1: targetFlex,
      exp0: startExp, exp1: targetExp,
      camPos0: camGoal ? camera.position.clone() : null, camPos1: camGoal ? camGoal.pos : null,
      camTgt0: camGoal ? controls.target.clone() : null, camTgt1: camGoal ? camGoal.target : null
    };
  }
  return getLiveState();
}

function execNaturalLanguage(text) {
  const { signal, summary } = compileNaturalLanguage(text, getLiveState());
  $('nl-input').value = text;
  $('nl-last-signal').textContent = JSON.stringify(signal, null, 2);
  showToast(summary);
  applyControlSignal(signal);
  return { signal, summary, live_state: getLiveState() };
}

function getLiveState() {
  const pMetrics = parametricRig ? parametricRig.getMetrics() : null;
  return {
    revision: state.revision,
    updated_by: state.updated_by,
    workspace_tab: state.workspace_tab,
    interaction_mode: state.interaction_mode,
    active_scenario: state.active_scenario,
    active_pose_joints: {
      knee_flexion_deg: Number(state.flexion_deg.toFixed(2)),
      icr_rollback_z_mm: Number(lastTelemetry.icrDeltaZ_mm.toFixed(2)),
      icr_shift_y_mm: Number(lastTelemetry.icrDeltaY_mm.toFixed(2)),
      patellar_glide_mm: Number(lastTelemetry.patellarGlide_mm.toFixed(2)),
      hydraulic_stroke_mm: Number(lastTelemetry.hydraulicStroke_mm.toFixed(2))
    },
    whole_body_transform: {
      position: [Number(state.wholeBody.pos.x.toFixed(4)), Number(state.wholeBody.pos.y.toFixed(4)), Number(state.wholeBody.pos.z.toFixed(4))],
      rotation_deg: [Number(rad2deg(state.wholeBody.rot.x).toFixed(2)), Number(rad2deg(state.wholeBody.rot.y).toFixed(2)), Number(rad2deg(state.wholeBody.rot.z).toFixed(2))]
    },
    exploded_ratio: Number((state.explode_pct / 100).toFixed(3)),
    section_enabled: state.clip.enabled,
    local_clipping_enabled: Boolean(renderer?.localClippingEnabled),
    clip_plane: { ...state.clip },
    parametric_dims: { ...state.parametricDims },
    parametric_metrics: pMetrics ? {
      ant_link_mass_g: Number(pMetrics.ant_link_mass_g.toFixed(2)),
      operational_mass_g: Number(pMetrics.operational_mass_g.toFixed(1)),
      est_vm_MPa: Number(pMetrics.est_vm_MPa.toFixed(1)),
      sf_static: Number(pMetrics.sf_static.toFixed(2)),
      sf_goodman: Number(pMetrics.sf_goodman.toFixed(2)),
      pass: pMetrics.pass
    } : null,
    sim_params: { ...state.simParams },
    layers: { ...state.layers },
    overlays: { ...state.overlays },
    selected_part_id: state.selectedMesh ? (state.selectedMesh.userData.originalName || state.selectedMesh.name) : null
  };
}

function getSceneDiagnostics() {
  const rect = renderer.domElement.getBoundingClientRect();
  assemblyRoot.updateWorldMatrix(true, false);
  kneeFlex.updateWorldMatrix(true, false);
  const wBody = new THREE.Vector3(0, 0.02, 0).applyMatrix4(assemblyRoot.matrixWorld);
  const wShank = new THREE.Vector3(0.015, -0.155, 0.015).applyMatrix4(kneeFlex.matrixWorld);
  const wPat = new THREE.Vector3(0, 0.0, 0.065).applyMatrix4(kneeFlex.matrixWorld);
  const sBody = projectWorldToScreen(wBody);
  const sShank = projectWorldToScreen(wShank);
  const sPat = projectWorldToScreen(wPat);
  return {
    body_screen: { x: Math.round(rect.left + sBody.x), y: Math.round(rect.top + sBody.y) },
    shank_screen: { x: Math.round(rect.left + sShank.x), y: Math.round(rect.top + sShank.y) },
    patella_screen: { x: Math.round(rect.left + sPat.x), y: Math.round(rect.top + sPat.y) },
    blank_screen: { x: Math.round(rect.left + rect.width * 0.16), y: Math.round(rect.top + rect.height * 0.25) },
    camera_pos: [Number(camera.position.x.toFixed(4)), Number(camera.position.y.toFixed(4)), Number(camera.position.z.toFixed(4))],
    camera_dist: Number(camera.position.distanceTo(controls.target).toFixed(4)),
    view_matrix_0: Number(camera.matrixWorldInverse.elements[0].toFixed(5)),
    view_matrix_8: Number(camera.matrixWorldInverse.elements[8].toFixed(5)),
    local_clipping_enabled: Boolean(renderer?.localClippingEnabled),
    overflow_x: Math.max(0, document.documentElement.scrollWidth - window.innerWidth),
    mesh_count: parts.length,
    active_scenario: state.active_scenario,
    material_upgrade_applied: state.materialUpgradeApplied
  };
}

// ================= P0-A BULLETPROOF DIRECT POINTER INTERACTIONS =================
function raycastParts(ev) {
  const rect = renderer.domElement.getBoundingClientRect();
  pointerNDC.x = ((ev.clientX - rect.left) / rect.width) * 2 - 1;
  pointerNDC.y = -((ev.clientY - rect.top) / rect.height) * 2 + 1;
  raycaster.setFromCamera(pointerNDC, camera);
  const candidates = parts.filter(m => m.visible && !m.userData.permanentlyHidden);
  if (parametricRig && parametricRig.root.visible) {
    candidates.push(...parametricRig.getMeshes());
  }
  const hits = raycaster.intersectObjects(candidates, false);
  return hits.length ? hits[0] : null;
}

function bindPointerInteractions() {
  const dom = renderer.domElement;

  const onDown = ev => {
    if (ev.button !== 0 && ev.button !== 2) return;
    const hit = raycastParts(ev);
    dragState = {
      active: false, kind: null, pointerId: ev.pointerId ?? null,
      startX: ev.clientX, startY: ev.clientY, lastX: ev.clientX, lastY: ev.clientY,
      moved: false, startFlex: state.flexion_deg, hitMesh: hit ? hit.object : null
    };

    // P0-A FIX: In 零件拖拽 (drag_part_ik) mode, hitting ANY visible part on the knee
    // immediately engages smooth 0-135° polycentric 4-bar IK flexion drag (blank canvas STILL orbits!)
    if (state.interaction_mode === 'drag_part_ik' && ev.button === 0 && hit) {
      activeTween = null;
      if (state.active_scenario !== 'stop') playScenario('stop');
      dragState.active = true;
      dragState.kind = 'ik';
      controls.enabled = false;
      selectPart(hit.object); // outline-only highlight of dragged part (VQA-02)
      if (ev.pointerId !== undefined) {
        try { dom.setPointerCapture(ev.pointerId); } catch (_) {}
      }
    } else if (state.interaction_mode === 'drag_whole' && hit) {
      activeTween = null;
      dragState.active = true;
      dragState.kind = (ev.shiftKey || ev.button === 2) ? 'whole_rot' : 'whole_pan';
      controls.enabled = false;
      if (ev.pointerId !== undefined) {
        try { dom.setPointerCapture(ev.pointerId); } catch (_) {}
      }
    } else if (hit && ev.button === 0) {
      dragState.kind = 'click_candidate';
    }
  };

  const onMove = ev => {
    const dx = ev.clientX - dragState.lastX;
    const dy = ev.clientY - dragState.lastY;
    if (Math.hypot(ev.clientX - dragState.startX, ev.clientY - dragState.startY) > 3) dragState.moved = true;

    if (!dragState.active) return;
    dragState.lastX = ev.clientX;
    dragState.lastY = ev.clientY;

    if (dragState.kind === 'ik') {
      const totalDx = ev.clientX - dragState.startX;
      const totalDy = ev.clientY - dragState.startY;
      const camRight = new THREE.Vector3().setFromMatrixColumn(camera.matrixWorld, 0);
      const posteriorScreenSign = camRight.z >= 0 ? -1 : 1;
      const deltaDeg = (totalDx * posteriorScreenSign * 0.44 - totalDy * 0.42);
      state.flexion_deg = clamp(dragState.startFlex + deltaDeg, 0, 135);
      state.updated_by = 'user_drag';
      state.revision++;
      applyPose(0.016);
    } else if (dragState.kind === 'whole_pan') {
      const dist = camera.position.distanceTo(controls.target);
      const scale = dist * 0.00145;
      const right = new THREE.Vector3().setFromMatrixColumn(camera.matrixWorld, 0);
      const up = new THREE.Vector3().setFromMatrixColumn(camera.matrixWorld, 1);
      state.wholeBody.pos.addScaledVector(right, dx * scale).addScaledVector(up, -dy * scale);
      state.wholeBody.pos.y = clamp(state.wholeBody.pos.y, -0.35, 0.35);
      state.updated_by = 'user_drag';
      state.revision++;
      applyPose(0.016);
    } else if (dragState.kind === 'whole_rot') {
      state.wholeBody.rot.y += dx * 0.008;
      state.wholeBody.rot.x = clamp(state.wholeBody.rot.x + dy * 0.006, -0.9, 0.9);
      state.updated_by = 'user_drag';
      state.revision++;
      applyPose(0.016);
    }
  };

  const onUp = ev => {
    if (dragState.active) {
      dragState.active = false;
      controls.enabled = true;
      if (dragState.pointerId !== null) {
        try { dom.releasePointerCapture(dragState.pointerId); } catch (_) {}
      }
    }
    if (!dragState.moved && dragState.hitMesh && ev.button === 0) {
      selectPart(dragState.hitMesh);
    }
    dragState.kind = null;
  };

  dom.addEventListener('pointerdown', onDown);
  window.addEventListener('pointermove', onMove);
  window.addEventListener('pointerup', onUp);
  window.addEventListener('pointercancel', onUp);
}

// ================= UI BINDINGS =================
function bindUI() {
  // Topbar
  $('btn-reset-all').addEventListener('click', () => { resetPose(); showToast('已重置姿态、剖切面与参数化尺寸'); });
  $('btn-toggle-drawer').addEventListener('click', () => toggleDrawer());
  $('btn-sel-clear').addEventListener('click', clearSelection);
  $('btn-toast-close').addEventListener('click', () => { $('nl-toast').hidden = true; });

  // Zone [2]: Unified 6-Mode Bar
  document.querySelectorAll('[data-mode-btn]').forEach(b => {
    b.addEventListener('click', () => setMode(b.dataset.modeBtn));
  });
  $('btn-mode-explode').addEventListener('click', () => {
    const opening = !state.explode_panel_open;
    toggleExplodePanel(opening);
    if (opening && state.explode_pct < 5) setExplode(45, false);
    else if (!opening && state.explode_pct > 0) setExplode(0, false);
  });
  $('explode-slider').addEventListener('input', e => setExplode(parseFloat(e.target.value), false));
  $('btn-explode-zero').addEventListener('click', () => { setExplode(0, false); toggleExplodePanel(false); });

  $('btn-mode-section').addEventListener('click', () => {
    if (state.clip.enabled) setClipPlane('none', 0);
    else setClipPlane('x', 8);
  });
  document.querySelectorAll('.clip-axis-btn').forEach(b => {
    b.addEventListener('click', () => setClipPlane(b.dataset.clip, Number($('clip-slider').value)));
  });
  $('clip-slider').addEventListener('input', e => {
    setClipPlane(state.clip.axis === 'none' ? 'x' : state.clip.axis, Number(e.target.value));
  });
  $('btn-section-off').addEventListener('click', () => setClipPlane('none', 0));

  $('btn-mode-avatar').addEventListener('click', () => setOverlay('avatar', !state.overlays.avatar));

  // Zone [3]: NL Form & Quick Chips
  $('nl-form').addEventListener('submit', e => { e.preventDefault(); execNaturalLanguage($('nl-input').value); });
  document.querySelectorAll('.nl-chip').forEach(b => b.addEventListener('click', () => execNaturalLanguage(b.dataset.nl)));

  // Zone [4]: 4 Unified Workbench Tabs
  document.querySelectorAll('.ce-tab').forEach(b => b.addEventListener('click', () => setWorkspaceTab(b.dataset.tab)));

  // Tab 1: Control & Skeleton
  $('flex-slider').addEventListener('input', e => {
    if (state.active_scenario !== 'stop') playScenario('stop');
    state.updated_by = 'user_drag';
    setFlexion(parseFloat(e.target.value), false);
  });
  document.querySelectorAll('.vp, .vp-direct').forEach(b => b.addEventListener('click', () => setViewPreset(b.dataset.view)));
  $('btn-reset-whole').addEventListener('click', () => { state.wholeBody.pos.set(0, 0, 0); state.wholeBody.rot.set(0, 0, 0); applyPose(0.016); });
  document.querySelectorAll('.tog-btn').forEach(b => b.addEventListener('click', () => setLayer(b.dataset.layer, !state.layers[b.dataset.layer])));
  document.querySelectorAll('.ov-btn').forEach(b => b.addEventListener('click', () => setOverlay(b.dataset.overlay, !state.overlays[b.dataset.overlay])));
  $('btn-layers-all').addEventListener('click', () => { Object.keys(state.layers).forEach(k => (state.layers[k] = true)); applyLayerVisibility(); });
  $('part-search').addEventListener('input', e => { state.partSearch = e.target.value; renderPartCatalog(); });

  // Tab 2: Parametric 3D CAD Studio
  $('btn-param-reset').addEventListener('click', () => { resetParametricDims(); showToast('已恢复 v2_reinforced_t7p6 默认 CAD 尺寸'); });
  $('btn-param-overlay').addEventListener('click', () => {
    state.parametricOverlay = !state.parametricOverlay;
    if (parametricRig) parametricRig.setVisible(state.parametricOverlay);
    $('btn-param-overlay').classList.toggle('on', state.parametricOverlay);
    applyPose(0.016);
  });
  $('btn-param-isolate').addEventListener('click', () => {
    setLayer('muscle', false);
    state.parametricOverlay = true;
    if (parametricRig) parametricRig.setVisible(true);
    $('btn-param-overlay').classList.add('on');
    setViewPreset('fourbar_clean', false);
    applyPose(0.016);
  });
  $('p-sl-t').addEventListener('input', e => setParametricDims({ link_beam_thickness_mm: Number(e.target.value) }, true));
  $('p-sl-w').addEventListener('input', e => setParametricDims({ link_beam_width_mm: Number(e.target.value) }, true));
  $('p-sl-lug').addEventListener('input', e => setParametricDims({ link_lug_od_mm: Number(e.target.value) }, true));
  $('p-sl-l2').addEventListener('input', e => setParametricDims({ L2_anterior_mm: Number(e.target.value) }, true));
  $('p-sl-dmp').addEventListener('input', e => setParametricDims({ damper_od_mm: Number(e.target.value) }, true));

  // Tab 3: Multi-Physics Simulation
  document.querySelectorAll('.sc-btn').forEach(b => b.addEventListener('click', () => playScenario(b.dataset.scenario)));
  $('btn-sim-play').addEventListener('click', () => playScenario(state.active_scenario === 'stop' ? state.selected_sim_scenario : 'stop'));
  $('btn-sim-reset-params').addEventListener('click', () => setSimParams({ mass_kg: 75, speed_scale: 1.0, damper_c_stance: 95 }));
  $('sl-mass').addEventListener('input', e => setSimParams({ mass_kg: Number(e.target.value) }));
  $('sl-speed').addEventListener('input', e => setSimParams({ speed_scale: Number(e.target.value) }));
  $('sl-damper').addEventListener('input', e => setSimParams({ damper_c_stance: Number(e.target.value) }));
  $('btn-open-audit').addEventListener('click', () => openAuditModal(true));
  $('btn-close-audit').addEventListener('click', () => openAuditModal(false));

  // Tab 4: Manufacturing & Downloads
  $('asm-slider').addEventListener('input', e => { playAssembly(false); setAssemblyStep(Number(e.target.value)); });
  $('btn-asm-play').addEventListener('click', () => playAssembly(!state.assembly.playing));
  document.querySelectorAll('.tp-btn').forEach(b => b.addEventListener('click', () => setToolpathPreview(b.dataset.tp, Number($('tp-slider').value) / 100)));
  $('tp-slider').addEventListener('input', e => {
    if (toolpathViz) {
      toolpathViz.setProgress(Number(e.target.value) / 100);
      $('tp-pct').textContent = `${e.target.value}%`;
    }
  });
  document.querySelectorAll('.bom-flt').forEach(b => b.addEventListener('click', () => {
    state.bomFilter = b.dataset.flt;
    document.querySelectorAll('.bom-flt').forEach(x => x.classList.toggle('active', x === b));
    renderMfgPanels(state.mfgBundle, {
      bomListEl: $('bom-list'), bomFilter: state.bomFilter,
      downloadsEl: $('downloads-list'), dfmSummaryEl: $('dfm-summary'), massReconEl: $('mass-recon')
    });
  }));

  // Initial drawer state (collapsed on mobile <= 820px!)
  toggleDrawer(window.innerWidth > 820);
}

// ================= LOAD PUBLIC BUNDLES (PURE RELATIVE PATHS!) =================
async function loadPublicBundles() {
  const fetchJson = async url => {
    try {
      const r = await fetch(url, { cache: 'no-store' });
      return r.ok ? await r.json() : null;
    } catch (_) { return null; }
  };
  const [simB, mfgB] = await Promise.all([
    fetchJson(`./data/sim_bundle.json${V}`),
    fetchJson(`./data/mfg_bundle.json${V}`)
  ]);
  state.simBundle = simB;
  state.mfgBundle = mfgB;

  if (simB?.fea_stress_cloud_3d && materialRig && femurRoot) {
    materialRig.attachCalculixStressCloud(simB.fea_stress_cloud_3d, femurRoot);
  }
  if (simB) {
    renderAuditModalContent($('audit-modal-body'), simB);
    $('sim-badge').textContent = 'CALCULIX + SWEEP';
  }
  if (mfgB) {
    if (toolpathViz) toolpathViz.buildFromMfgBundle(mfgB);
    renderMfgPanels(mfgB, {
      bomListEl: $('bom-list'), bomFilter: state.bomFilter,
      downloadsEl: $('downloads-list'), dfmSummaryEl: $('dfm-summary'), massReconEl: $('mass-recon')
    });
  }
  applyPose(0.016);
}

// ================= RESIZE & RENDER LOOP =================
function handleResize() {
  if (!renderer || !camera) return;
  const stage = $('stage');
  const w = Math.max(1, stage.clientWidth);
  const h = Math.max(1, stage.clientHeight);
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
  renderer.setSize(w, h, false);
}

function animate(nowMs) {
  requestAnimationFrame(animate);
  const dt = Math.min(0.05, Math.max(0.001, (nowMs - lastFrameMs) / 1000));
  lastFrameMs = nowMs;

  if (activeTween) {
    const rawT = clamp((nowMs - activeTween.startMs) / activeTween.durMs, 0, 1);
    const s = rawT * rawT * rawT * (rawT * (rawT * 6 - 15) + 10);
    state.flexion_deg = THREE.MathUtils.lerp(activeTween.flex0, activeTween.flex1, s);
    state.explode_pct = THREE.MathUtils.lerp(activeTween.exp0, activeTween.exp1, s);
    if (activeTween.camPos0 && activeTween.camPos1) {
      camera.position.lerpVectors(activeTween.camPos0, activeTween.camPos1, s);
      controls.target.lerpVectors(activeTween.camTgt0, activeTween.camTgt1, s);
    }
    applyPose(dt);
    if (rawT >= 1) activeTween = null;
  } else if (state.active_scenario !== 'stop' && SCENARIOS[state.active_scenario]) {
    const period = SCENARIOS[state.active_scenario].periodSec / Math.max(0.5, state.simParams.speed_scale);
    state.scenario_phase = (state.scenario_phase + dt / period) % 1.0;
    state.flexion_deg = sampleScenarioFlexion(state.active_scenario, state.scenario_phase, state.simBundle);
    applyPose(dt);
  }

  if (state.assembly.playing) {
    state.assembly.accSec += dt;
    if (state.assembly.accSec >= 0.85) {
      state.assembly.accSec = 0;
      const next = state.assembly.step >= 10 ? 0 : state.assembly.step + 1;
      setAssemblyStep(next);
    }
  }

  if (toolpathViz) toolpathViz.tick(dt);
  controls.update();
  controls.target.y = clamp(controls.target.y, -0.36, 0.36);
  camera.position.y = Math.max(-0.55, camera.position.y);
  renderer.render(scene, camera);
  if (state.overlays.callouts) updateCallouts(lastTelemetry);
}

// ================= INIT =================
async function init() {
  window.__bootStep = 'webgl2';
  const canvas = $('webgl-canvas');
  const gl = canvas.getContext('webgl2', { antialias: true, alpha: true, preserveDrawingBuffer: true, powerPreference: 'high-performance' });
  if (!gl) throw new Error('WebGL 2 not available');

  renderer = new THREE.WebGLRenderer({ canvas, context: gl, antialias: true, alpha: true, preserveDrawingBuffer: true });
  renderer.setClearColor(0x000000, 0);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.localClippingEnabled = false;

  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(31, 1, 0.005, 18);

  controls = new OrbitControls(camera, canvas);
  controls.enableDamping = true;
  controls.dampingFactor = 0.08;
  controls.minDistance = 0.22;
  controls.maxDistance = 2.60;
  controls.minPolarAngle = 0.14;
  controls.maxPolarAngle = Math.PI - 0.14;
  controls.screenSpacePanning = true;

  handleResize();
  window.addEventListener('resize', () => {
    handleResize();
    if (window.innerWidth <= 820 && state.drawer_open) toggleDrawer(false);
  });

  window.__bootStep = 'pmrem';
  envTextureDark = createStudioEnvironment(renderer, 'dark');
  scene.environment = envTextureDark;
  scene.environmentIntensity = 1.15;

  studioLights.key = new THREE.DirectionalLight(0xfff4ea, 2.35);
  studioLights.key.position.set(2.8, 3.8, 3.4);
  studioLights.rim = new THREE.DirectionalLight(0xdcebff, 2.15);
  studioLights.rim.position.set(-3.0, 2.0, -3.5);
  studioLights.fill = new THREE.DirectionalLight(0xfff1e8, 0.92);
  studioLights.fill.position.set(-2.4, -0.8, 3.2);
  studioLights.hemi = new THREE.HemisphereLight(0xeef5ff, 0x1e2430, 0.55);
  scene.add(studioLights.key, studioLights.rim, studioLights.fill, studioLights.hemi);

  assemblyRoot = new THREE.Group();
  assemblyRoot.name = 'MK07_AssemblyRoot';
  scene.add(assemblyRoot);

  toolpathViz = createToolpathVisualizer(scene);

  $('load-fill').style.width = '30%';
  const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
  const [gltf, textures] = await Promise.all([
    loader.loadAsync(`./assets/knee-hd.glb${V}`, prog => {
      if (prog.total) $('load-fill').style.width = `${30 + Math.round((prog.loaded / prog.total) * 55)}%`;
    }),
    loadUpgradedTextures(renderer, './assets/tex/')
  ]);

  $('load-fill').style.width = '90%';
  model = gltf.scene;
  assemblyRoot.add(model);

  model.traverse(o => {
    if (o.name === 'KNEE_FLEX') {
      kneeFlex = o;
      kneeBasePos.copy(o.position);
    }
    if (o.userData?.module) {
      const mInfo = { obj: o, name: o.name, moduleKey: o.userData.module, offsetVec: new THREE.Vector3(...(o.userData.offset || [0, 0, 0])), basePos: o.position.clone() };
      modules.push(mInfo);
      if (o.userData.module === 'patella') {
        patellaModule = o;
        patellaBaseOffset.copy(o.position);
      }
      if (o.userData.module === 'femoral' && !femurRoot) femurRoot = o.parent || model;
    }
    if (o.isMesh) {
      if (!o.geometry.boundingBox) o.geometry.computeBoundingBox();
      parts.push(o);
    }
  });
  if (!femurRoot) femurRoot = model;

  window.__bootStep = 'materials';
  materialRig = applyVisualMaterialUpgrades(model, parts, textures);
  state.materialUpgradeApplied = true;
  window.__bootStep = 'rigging';

  for (const m of parts) {
    m.userData.layerCategory = classifyLayerCategory(m);
    if (m.userData.muscleGroup && !m.userData.permanentlyHidden) {
      muscleRig.push({ mesh: m, group: m.userData.muscleGroup, baseScale: m.scale.clone(), basePos: m.position.clone() });
    }
    const orig = m.userData.originalName || m.name || '';
    if (/^Telescopic · 0[0-5]/i.test(orig)) {
      damperRods.push({ mesh: m, basePos: m.position.clone(), baseScale: m.scale.clone(), axis: new THREE.Vector3(0, -1, 0.22).normalize(), factor: 0.42 });
    }
    if (/^(Knee trailing link|Return brace|Bridge · cheek)/i.test(orig)) {
      fourBarMovingParts.push({ mesh: m, baseRotX: m.rotation.x, baseScale: m.scale.clone() });
    }
  }

  parametricRig = createParametricCadRig(assemblyRoot);
  buildProceduralLigaments();
  buildBiomechanicalAvatar();
  initCallouts();
  bindPointerInteractions();
  bindUI();
  renderPartCatalog();
  syncParametricUI();
  applyLayerVisibility();
  setViewPreset('iso', true);
  applyPose(0.016);

  window.__bootStep = 'bundles';
  await loadPublicBundles();
  window.__bootStep = 'ready';

  $('load-fill').style.width = '100%';
  $('loading-overlay').hidden = true;
  window.ready = true;
  renderer.render(scene, camera);
  requestAnimationFrame(animate);
}

// ================= EXPOSE STANDARD window.CANTUS_ENG API =================
window.CANTUS_ENG = {
  // Standard required API names
  execNaturalLanguage,
  getLiveState,
  // Compatibility aliases
  execNL: execNaturalLanguage,
  executeNL: execNaturalLanguage,
  getState: getLiveState,
  setTab: setWorkspaceTab,
  setSection,
  // Full engineering control surface
  applyControlSignal,
  setMode,
  setFlexion,
  setExplode,
  setLayer,
  setOverlay,
  playScenario,
  getTelemetry: () => lastTelemetry,
  setView: (preset, instant = false) => setViewPreset(preset, instant),
  resetPose,
  setWorkspaceTab,
  setClipPlane,
  setParametricDims,
  getParametricDims: () => ({ ...state.parametricDims }),
  resetParametricDims,
  setSimParams,
  setAssemblyStep,
  playAssembly,
  setToolpathPreview,
  openAuditModal,
  setCleanCoverMode,
  toggleDrawer,
  loadSimData: loadPublicBundles,
  getSceneDiagnostics
};

init().catch(err => {
  console.error(err);
  window.__cantusErrors.push(err.message || String(err));
  $('load-status').textContent = `初始化失败：${err.message || err}`;
});
