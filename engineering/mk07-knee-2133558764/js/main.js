/**
 * MK.07 Bionic Knee — Cantus Engineering SOP v1.1 Public Static Interactive Platform Engine
 * Modules A (Free Drag + Clip Plane), B (Avatar + NL Bidirectional Sync),
 *         C (Real Multi-Physics Sweep + CalculiX 3D Stress Cloud + Overload + G19 Audit),
 *         D (10-Step Assembly + FDM/CNC 3D Toolpaths + BOM + Real Downloads).
 */

import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js?v=20261225';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js?v=20261225';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js?v=20261225';

import PART_ZH from './partnames.js?v=20261225';
import {
  SCENARIOS,
  solveKneeKinematics,
  sampleScenarioFlexion,
  buildICRJCurvePoints
} from './kinematics.js?v=20261225';
import {
  createStudioEnvironment,
  loadUpgradedTextures,
  applyVisualMaterialUpgrades,
  createOutlineRimMaterial
} from './materials.js?v=20261225';
import { compileNaturalLanguage } from './nl_compiler.js?v=20261225';
import {
  drawBiomechanicsChart,
  renderAuditModalContent,
  createToolpathVisualizer,
  renderMfgPanels
} from './sim_mfg.js?v=20261225';

const V = '?v=20261225';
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
  workspace_tab: 'interact', // 'interact' | 'sim' | 'mfg'
  interaction_mode: 'drag_part_ik', // 'orbit' | 'drag_whole' | 'drag_part_ik' | 'explode'
  theme: 'dark',
  flexion_deg: 25.0,
  explode_pct: 0.0,
  active_scenario: 'stop', // 'stop' | 'level_walking' | 'stair_ascent' | 'deep_squat'
  selected_sim_scenario: 'stair_ascent',
  scenario_phase: 0.0,
  simParams: { mass_kg: 75, speed_scale: 1.0, damper_c_stance: 95 },
  clip: { axis: 'none', pct: 0 },
  assembly: { step: 10, playing: false, accSec: 0 },
  bomFilter: 'ALL',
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
let envTextures = { dark: null, light: null };
let materialRig = null;
let toolpathViz = null;

const parts = [];
const modules = []; // { obj, name, moduleKey, offsetVec, basePos }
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

const raycaster = new THREE.Raycaster();
const pointerNDC = new THREE.Vector2();
const _invAsm = new THREE.Matrix4();
let dragState = { active: false, kind: null, startX: 0, startY: 0, lastX: 0, lastY: 0, moved: false, startFlex: 25.0, hitMesh: null };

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

function isLowerInteractiveMesh(mesh) {
  let cur = mesh;
  while (cur) {
    if (cur === kneeFlex || cur.name === 'KNEE_FLEX') return true;
    cur = cur.parent;
  }
  return ['calf', 'shin', 'patella'].includes(mesh.userData?.group);
}

// ================= VIEW PRESETS =================
const VIEW_PRESETS = {
  iso:             { dir: [0.95, 0.14, 0.62], dist: 1.06, target: [0.00, 0.01, 0.00] },
  side:            { dir: [1.00, 0.04, 0.06], dist: 1.04, target: [0.00, 0.01, 0.00] },
  front:           { dir: [0.05, 0.04, 1.00], dist: 1.06, target: [0.00, 0.01, 0.00] },
  rear:            { dir: [0.06, 0.05, -1.0], dist: 1.06, target: [0.00, 0.01, 0.00] },
  fourbar_clean:   { dir: [0.94, 0.10, 0.34], dist: 0.62, target: [0.00, 0.00, 0.00] },
  closeup_muscle:  { dir: [0.88, 0.12, 0.44], dist: 0.48, target: [0.01, 0.17, 0.01] },
  closeup_patella: { dir: [0.40, 0.08, 0.92], dist: 0.36, target: [0.00, -0.01, 0.04] },
  closeup_calf:    { dir: [0.76, -0.04, -0.65], dist: 0.48, target: [0.00, -0.17, -0.03] },
  toolpath_focus:  { dir: [0.55, 0.48, 0.72], dist: 1.15, target: [0.11, -0.04, 0.00] }
};

function computeViewCamera(presetName) {
  const p = VIEW_PRESETS[presetName] || VIEW_PRESETS.iso;
  const isMobile = window.innerWidth <= 768;
  const dir = new THREE.Vector3(...p.dir).normalize();
  const target = new THREE.Vector3(...p.target).add(state.wholeBody.pos);
  // Shift camera target slightly down on mobile so knee + tibia sit unobstructed in upper viewport!
  if (isMobile) target.y -= 0.045;
  const dist = p.dist * (isMobile ? 1.26 : 1.0);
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
      startMs: performance.now(), durMs: 520,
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
      lig.mat.emissive.setRGB(t * 0.85, (1 - t) * 0.28, 0.08);
      lig.mat.emissiveIntensity = 0.28 + t * 0.42;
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
  avatarRefs.tibiaAxis = mkLine(0x34d399, 0.95);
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

  avatarRefs.icrDotL = mkDot(0xfbbf24, 0.0062);
  avatarRefs.icrDotR = mkDot(0xfbbf24, 0.0062);
  avatarRefs.fourBarL = mkLine(0x22d3ee, 0.98);
  avatarRefs.fourBarR = mkLine(0x22d3ee, 0.98);
  avatarRefs.damperVecL = mkLine(0xf43f5e, 0.95);
  avatarRefs.damperVecR = mkLine(0xf43f5e, 0.95);
  avatarGroup.add(avatarRefs.icrDotL, avatarRefs.icrDotR, avatarRefs.fourBarL, avatarRefs.fourBarR, avatarRefs.damperVecL, avatarRefs.damperVecR);

  avatarRefs.pivots = [];
  for (let i = 0; i < 8; i++) {
    const d = mkDot(i % 4 < 2 ? 0x38bdf8 : 0xf472b6, 0.0044);
    avatarGroup.add(d);
    avatarRefs.pivots.push(d);
  }

  capsulesGroup = new THREE.Group();
  capsulesGroup.visible = state.overlays.capsules;
  assemblyRoot.add(capsulesGroup);
  const capMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8, wireframe: true, transparent: true, opacity: 0.25 });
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
    { id: 'patella', label: '髌骨滑移 Patellar Glide', side: -1, yFrac: 0.34 },
    { id: 'damper', label: '液压活塞位移 Piston Stroke', side: 1, yFrac: 0.56 },
    { id: 'icr', label: '四连杆瞬心 ICR Shift', side: 1, yFrac: 0.26 }
  ];
  for (const d of defs) {
    const tag = document.createElement('div');
    tag.className = 'callout-tag';
    tag.innerHTML = `<span class="ct-label">${d.label}</span><span class="ct-val mono">--</span>`;
    container.appendChild(tag);
    const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    g.innerHTML = '<path fill="none" stroke="#38bdf8" stroke-width="1.3" stroke-dasharray="3 2"/><circle r="4" fill="#0f172a" stroke="#38bdf8" stroke-width="1.5"/><circle r="1.8" fill="#f59e0b"/>';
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
  const isMobile = window.innerWidth <= 768;
  // Strictly clamp inside unobstructed center stage (never clipping under left or right docks!)
  const safeMinX = isMobile ? 10 : 276;
  const safeMaxX = isMobile ? rect.width - 178 : rect.width - 298 - 196;

  assemblyRoot.updateWorldMatrix(true, false);
  kneeFlex.updateWorldMatrix(true, false);
  const wPat = patellaModule
    ? new THREE.Vector3(0, 0.0, 0.065).applyMatrix4(patellaModule.matrixWorld)
    : new THREE.Vector3(0, 0.0, 0.065).applyMatrix4(kneeFlex.matrixWorld);
  const wDamper = new THREE.Vector3(0.044, -0.052, -0.014).applyMatrix4(kneeFlex.matrixWorld);
  const wIcr = new THREE.Vector3(0.062, kin.icr_mm.y * 0.001, kin.icr_mm.z * 0.001).applyMatrix4(assemblyRoot.matrixWorld);

  const anchors = {
    patella: { pos: wPat, val: `${kin.patellarGlide_mm.toFixed(1)} mm (倾角 ${kin.patellarTiltDeg.toFixed(0)}°)` },
    damper: { pos: wDamper, val: `${kin.hydraulicStroke_mm.toFixed(1)} mm · ${kin.damperForce_N.toFixed(0)} N` },
    icr: { pos: wIcr, val: `Δz ${kin.icrDeltaZ_mm.toFixed(1)} / Δy ${kin.icrDeltaY_mm.toFixed(1)} mm` }
  };

  for (const item of calloutElements) {
    const a = anchors[item.id];
    const scr = projectWorldToScreen(a.pos);
    item.valEl.textContent = a.val;
    const rawX = item.side < 0 ? safeMinX : safeMaxX;
    const boxX = clamp(rawX, safeMinX, Math.max(safeMinX, safeMaxX));
    const boxY = clamp(rect.height * item.yFrac, 58, rect.height - 90);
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

// ================= CORE POSE, ASSEMBLY & TELEMETRY UPDATE =================
function applyPose(dtSec = 0.016) {
  if (!kneeFlex || !assemblyRoot) return;
  const angVel = dtSec > 1e-4 ? (state.flexion_deg - prevFlexDeg) / dtSec : 0;
  prevFlexDeg = state.flexion_deg;

  const kin = solveKneeKinematics(state.flexion_deg, {
    angularVelDegS: angVel,
    scenario: state.active_scenario === 'stop' ? state.selected_sim_scenario : state.active_scenario,
    phase: state.scenario_phase,
    simBundle: state.simBundle,
    simParams: state.simParams
  });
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

  // Explode offsets (or 10-step assembly weights when in Module D assembly steps < 10!)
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

  // Volume-preserving muscle deformation (scaleY * scaleXZ^2 === 1.0000)
  for (const mr of muscleRig) {
    const sy = mr.group === 'quad' ? kin.quadScaleY : (mr.group === 'ham' ? kin.hamScaleY : kin.calfScaleY);
    const sxz = mr.group === 'quad' ? kin.quadScaleXZ : (mr.group === 'ham' ? kin.hamScaleXZ : kin.calfScaleXZ);
    mr.mesh.scale.set(mr.baseScale.x * sxz, mr.baseScale.y * sy, mr.baseScale.z * sxz);
  }

  // Hydraulic damper rod stroke compression
  const strokeM = kin.hydraulicStroke_mm * 0.001;
  for (const dr of damperRods) {
    dr.mesh.position.copy(dr.basePos).addScaledVector(dr.axis, strokeM * dr.factor);
  }

  // 4-bar secondary linkages micro-articulation
  const barDelta = deg2rad(kin.thetaDeg * 0.14);
  for (const fb of fourBarMovingParts) {
    fb.mesh.rotation.x = fb.baseRotX + barDelta;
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
  $('t-phase').textContent = kin.phaseLabel;
  $('t-angle').textContent = `${kin.thetaDeg.toFixed(1)}°`;
  $('t-icr').textContent = `${kin.icrDeltaZ_mm.toFixed(1)}, ${kin.icrDeltaY_mm.toFixed(1)} mm`;
  $('t-patella').textContent = `${kin.patellarGlide_mm.toFixed(1)} mm`;
  $('t-damper').textContent = `${kin.hydraulicStroke_mm.toFixed(1)} mm · ${kin.damperForce_N.toFixed(0)} N`;
  $('t-quad').textContent = `${kin.quadStretchPct >= 0 ? '+' : ''}${kin.quadStretchPct.toFixed(1)}% · ${kin.quadForce_N.toFixed(0)} N`;
  $('t-lig').textContent = `${kin.aclStrainPct.toFixed(1)}% / ${kin.pclStrainPct.toFixed(1)}%`;
  $('t-moment').textContent = `${kin.extMoment_Nm.toFixed(1)} Nm · ${kin.pfPressure_MPa.toFixed(1)} MPa`;
  $('t-stress').textContent = `${kin.peakVonMises_MPa.toFixed(1)} MPa`;

  const sfEl = $('t-sf');
  sfEl.textContent = `${kin.safetyFactor.toFixed(2)} / ${kin.goodmanSF.toFixed(2)}`;
  sfEl.className = `mono ${kin.overload ? 'bad' : 'ok'}`;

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
    const mapZh = {
      overload_static: `静载最差 SF=${(kin.minSfStatic ?? kin.safetyFactor).toFixed(2)}<2.0`,
      overload_fatigue: `全工况疲劳 SF=${(kin.minSfGoodman ?? kin.goodmanSF).toFixed(2)}<2.0`,
      overload_buckling: `支撑相屈曲 ${kin.stanceYieldDeg.toFixed(1)}°>15°`,
      pf_high_pressure: `深蹲髌股压 ${(kin.worstPf_MPa ?? kin.pfPressure_MPa).toFixed(1)} MPa>12`
    };
    $('overload-text').textContent = `过载告警：${kin.alarms.map(a => mapZh[a] || a).join(' · ')}`;
    ovBanner.hidden = false;
  } else {
    ovBanner.hidden = true;
  }

  // Live 2D Biomechanics Curve Chart (Module C)
  if (state.workspace_tab === 'sim') {
    drawBiomechanicsChart($('bio-chart'), state.simBundle, state.selected_sim_scenario, state.scenario_phase, state.simParams);
  }
}

// ================= OUTLINE-ONLY SELECTION (VQA-02) =================
function clearSelection() {
  state.selectedMesh = null;
  if (selectionRimMesh && selectionRimMesh.parent) selectionRimMesh.parent.remove(selectionRimMesh);
  selectionRimMesh = null;
  $('selection-pill').hidden = true;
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
}

// ================= CONTROLS & STATE SETTERS =================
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
    applyPose(0.016);
  }
}

function setMode(mode) {
  if (!['orbit', 'drag_whole', 'drag_part_ik', 'explode'].includes(mode)) return;
  state.interaction_mode = mode;
  state.revision++;
  document.querySelectorAll('.mode-btn').forEach(b => b.classList.toggle('active', b.dataset.mode === mode));
  const labels = { orbit: 'ORBIT', drag_whole: '6-DoF', drag_part_ik: 'IK', explode: 'EXPLODE' };
  $('mode-badge').textContent = labels[mode];
}

function setWorkspaceTab(tab) {
  if (!['interact', 'sim', 'mfg'].includes(tab)) return;
  state.workspace_tab = tab;
  document.querySelectorAll('.ws-tab').forEach(b => b.classList.toggle('active', b.dataset.tab === tab));
  document.querySelectorAll('.tab-pane').forEach(p => p.classList.toggle('active', p.dataset.pane === tab));
  if (tab === 'sim') {
    drawBiomechanicsChart($('bio-chart'), state.simBundle, state.selected_sim_scenario, state.scenario_phase, state.simParams);
  }
  if (tab !== 'mfg' && toolpathViz && toolpathViz.getState().mode !== 'none') {
    setToolpathPreview('none', 0);
  }
}

function setClipPlane(axis, pct = 0) {
  state.clip.axis = ['none', 'x', 'y', 'z'].includes(axis) ? axis : 'none';
  state.clip.pct = clamp(Number(pct) || 0, -100, 100);
  document.querySelectorAll('.clip-btn').forEach(b => b.classList.toggle('active', b.dataset.clip === state.clip.axis));
  const slider = $('clip-slider');
  slider.disabled = state.clip.axis === 'none';
  slider.value = state.clip.pct;
  $('clip-val').textContent = state.clip.axis === 'none' ? '关' : `${state.clip.axis.toUpperCase()} ${state.clip.pct}%`;

  if (!materialRig) return;
  if (state.clip.axis === 'none') {
    if (renderer) renderer.localClippingEnabled = false;
    materialRig.setClippingPlanes([]);
  } else {
    if (renderer) renderer.localClippingEnabled = true;
    const n = state.clip.axis === 'x' ? new THREE.Vector3(-1, 0, 0) : (state.clip.axis === 'y' ? new THREE.Vector3(0, -1, 0) : new THREE.Vector3(0, 0, -1));
    const span = state.clip.axis === 'y' ? 0.36 : 0.14;
    clipPlane.set(n, (state.clip.pct / 100.0) * span);
    materialRig.setClippingPlanes([clipPlane]);
  }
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
      startMs: performance.now(), durMs: 650,
      flex0: state.flexion_deg, flex1: target,
      exp0: state.explode_pct, exp1: state.explode_pct
    };
  }
}

function setExplode(pct, animate = false) {
  const target = clamp(Number(pct) || 0, 0, 100);
  if (!animate) {
    state.explode_pct = target;
    state.revision++;
    applyPose(0.016);
  } else {
    activeTween = {
      startMs: performance.now(), durMs: 550,
      flex0: state.flexion_deg, flex1: state.flexion_deg,
      exp0: state.explode_pct, exp1: target
    };
  }
}

function playScenario(scenarioId) {
  if (scenarioId === 'stop' || !SCENARIOS[scenarioId]) {
    state.active_scenario = 'stop';
    $('btn-gait-quick').textContent = '▶ 步态';
    $('btn-sim-play').textContent = '播放';
  } else {
    activeTween = null;
    state.active_scenario = scenarioId;
    state.selected_sim_scenario = scenarioId;
    state.scenario_phase = scenarioId === 'stair_ascent' ? 0.28 : 0.14;
    $('btn-gait-quick').textContent = '⏸ 暂停';
    $('btn-sim-play').textContent = '暂停';
    document.querySelectorAll('.sc-btn').forEach(b => b.classList.toggle('active', b.dataset.scenario === scenarioId));
    state.flexion_deg = sampleScenarioFlexion(scenarioId, state.scenario_phase, state.simBundle);
    applyPose(0.016);
  }
}

function setTheme(theme) {
  state.theme = theme === 'light' ? 'light' : 'dark';
  document.body.classList.toggle('theme-light', state.theme === 'light');
  document.body.classList.toggle('theme-dark', state.theme === 'dark');
  if (scene && renderer) {
    if (!envTextures[state.theme]) envTextures[state.theme] = createStudioEnvironment(renderer, state.theme);
    scene.environment = envTextures[state.theme];
    scene.environmentIntensity = state.theme === 'dark' ? 1.15 : 1.02;
  }
}

function resetPose() {
  state.active_scenario = 'stop';
  state.wholeBody.pos.set(0, 0, 0);
  state.wholeBody.rot.set(0, 0, 0);
  state.explode_pct = 0;
  state.flexion_deg = 25.0;
  state.assembly.step = 10;
  state.assembly.playing = false;
  setClipPlane('none', 0);
  setToolpathPreview('none', 0);
  Object.keys(state.layers).forEach(k => (state.layers[k] = true));
  applyLayerVisibility();
  setOverlay('stress', false);
  setOverlay('muscle_activation', false);
  setOverlay('callouts', false);
  setOverlay('avatar', false);
  clearSelection();
  playScenario('stop');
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
    else if (act.type === 'layers_all') { Object.keys(state.layers).forEach(k => (state.layers[k] = Boolean(act.visible))); applyLayerVisibility(); }
    else if (act.type === 'layer') setLayer(act.name, act.visible);
    else if (act.type === 'overlay') setOverlay(act.name, act.enabled);
    else if (act.type === 'clip') setClipPlane(act.axis, act.pct);
    else if (act.type === 'toolpath') setToolpathPreview(act.mode, act.progress);
    else if (act.type === 'assembly_play') playAssembly(act.enabled);
    else if (act.type === 'audit_modal') openAuditModal(act.enabled);
    else if (act.type === 'view') camPreset = act.preset;
  }

  if (flexChanged || expChanged || camPreset) {
    const camGoal = camPreset ? computeViewCamera(camPreset) : null;
    if (camPreset) {
      activeViewPreset = camPreset;
      document.querySelectorAll('.vp').forEach(b => b.classList.toggle('active', b.dataset.view === camPreset));
    }
    activeTween = {
      startMs: performance.now(), durMs: signal.duration_ms || 720,
      flex0: state.flexion_deg, flex1: flexChanged ? targetFlex : state.flexion_deg,
      exp0: state.explode_pct, exp1: expChanged ? targetExp : state.explode_pct,
      camPos0: camGoal ? camera.position.clone() : null, camPos1: camGoal ? camGoal.pos : null,
      camTgt0: camGoal ? controls.target.clone() : null, camTgt1: camGoal ? camGoal.target : null
    };
  }
  applyPose(0.016);
  return getLiveState();
}

function execNaturalLanguage(text) {
  const { signal, summary } = compileNaturalLanguage(text, getLiveState());
  $('nl-input').value = text;
  $('nl-feedback').textContent = summary;
  $('nl-json').textContent = JSON.stringify(signal, null, 2);
  applyControlSignal(signal);
  return { signal, summary, live_state: getLiveState() };
}

function getLiveState() {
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
    sim_params: { ...state.simParams },
    clip_plane: { ...state.clip },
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
    blank_screen: { x: Math.round(rect.left + rect.width * 0.29), y: Math.round(rect.top + rect.height * 0.25) },
    camera_pos: [Number(camera.position.x.toFixed(4)), Number(camera.position.y.toFixed(4)), Number(camera.position.z.toFixed(4))],
    camera_dist: Number(camera.position.distanceTo(controls.target).toFixed(4)),
    overflow_x: Math.max(0, document.documentElement.scrollWidth - window.innerWidth),
    mesh_count: parts.length,
    active_scenario: state.active_scenario,
    material_upgrade_applied: state.materialUpgradeApplied
  };
}

// ================= DIRECT POINTER INTERACTIONS (BLANK DRAG ALWAYS ORBITS!) =================
function raycastParts(ev) {
  const rect = renderer.domElement.getBoundingClientRect();
  pointerNDC.x = ((ev.clientX - rect.left) / rect.width) * 2 - 1;
  pointerNDC.y = -((ev.clientY - rect.top) / rect.height) * 2 + 1;
  raycaster.setFromCamera(pointerNDC, camera);
  const vis = parts.filter(m => m.visible && !m.userData.permanentlyHidden);
  const hits = raycaster.intersectObjects(vis, false);
  return hits.length ? hits[0] : null;
}

function bindPointerInteractions() {
  const dom = renderer.domElement;
  dom.addEventListener('pointerdown', ev => {
    if (ev.button !== 0 && ev.button !== 2) return;
    const hit = raycastParts(ev);
    dragState = { active: false, kind: null, startX: ev.clientX, startY: ev.clientY, lastX: ev.clientX, lastY: ev.clientY, moved: false, startFlex: state.flexion_deg, hitMesh: hit ? hit.object : null };

    if (state.interaction_mode === 'drag_part_ik' && ev.button === 0 && hit && isLowerInteractiveMesh(hit.object)) {
      activeTween = null;
      if (state.active_scenario !== 'stop') playScenario('stop');
      dragState.active = true;
      dragState.kind = 'ik';
      controls.enabled = false;
      dom.setPointerCapture(ev.pointerId);
    } else if (state.interaction_mode === 'drag_whole' && hit) {
      activeTween = null;
      dragState.active = true;
      dragState.kind = (ev.shiftKey || ev.button === 2) ? 'whole_rot' : 'whole_pan';
      controls.enabled = false;
      dom.setPointerCapture(ev.pointerId);
    } else if (hit && ev.button === 0) {
      dragState.kind = 'click_candidate';
    }
  });

  dom.addEventListener('pointermove', ev => {
    const dx = ev.clientX - dragState.lastX;
    const dy = ev.clientY - dragState.lastY;
    if (Math.hypot(ev.clientX - dragState.startX, ev.clientY - dragState.startY) > 4) dragState.moved = true;

    if (!dragState.active) return;
    dragState.lastX = ev.clientX;
    dragState.lastY = ev.clientY;

    if (dragState.kind === 'ik') {
      const totalDx = ev.clientX - dragState.startX;
      const totalDy = ev.clientY - dragState.startY;
      // Camera-aware intuitive tibia flexion projection (dragging backward/upward increases flexion smoothly!)
      const camRight = new THREE.Vector3().setFromMatrixColumn(camera.matrixWorld, 0);
      const posteriorScreenSign = camRight.z >= 0 ? -1 : 1;
      const deltaDeg = (totalDx * posteriorScreenSign * 0.42 - totalDy * 0.34);
      state.flexion_deg = clamp(dragState.startFlex + deltaDeg, 0, 135);
      state.updated_by = 'user_drag';
      state.revision++;
      applyPose(0.016);
    } else if (dragState.kind === 'whole_pan') {
      const dist = camera.position.distanceTo(controls.target);
      const scale = (dist * 0.00145);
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
  });

  const endDrag = ev => {
    if (dragState.active) {
      dragState.active = false;
      controls.enabled = true;
      try { dom.releasePointerCapture(ev.pointerId); } catch (_) {}
    }
    if (!dragState.moved && dragState.hitMesh && ev.button === 0) {
      selectPart(dragState.hitMesh);
    }
    dragState.kind = null;
  };
  dom.addEventListener('pointerup', endDrag);
  dom.addEventListener('pointercancel', endDrag);
}

// ================= UI BINDINGS =================
function bindUI() {
  document.querySelectorAll('.ws-tab').forEach(b => b.addEventListener('click', () => setWorkspaceTab(b.dataset.tab)));
  document.querySelectorAll('.vp, .vp-direct').forEach(b => b.addEventListener('click', () => setViewPreset(b.dataset.view)));
  document.querySelectorAll('.mode-btn').forEach(b => b.addEventListener('click', () => setMode(b.dataset.mode)));
  document.querySelectorAll('.tog-btn').forEach(b => b.addEventListener('click', () => setLayer(b.dataset.layer, !state.layers[b.dataset.layer])));
  document.querySelectorAll('.ov-btn').forEach(b => b.addEventListener('click', () => setOverlay(b.dataset.overlay, !state.overlays[b.dataset.overlay])));
  document.querySelectorAll('.clip-btn').forEach(b => b.addEventListener('click', () => setClipPlane(b.dataset.clip, b.dataset.clip === 'none' ? 0 : 8)));
  $('clip-slider').addEventListener('input', e => setClipPlane(state.clip.axis, e.target.value));

  $('btn-layers-all').addEventListener('click', () => { Object.keys(state.layers).forEach(k => (state.layers[k] = true)); applyLayerVisibility(); });
  $('btn-reset-pose').addEventListener('click', () => { resetPose(); setViewPreset('iso'); });
  $('btn-reset-whole').addEventListener('click', () => { state.wholeBody.pos.set(0, 0, 0); state.wholeBody.rot.set(0, 0, 0); applyPose(0.016); });
  $('btn-theme').addEventListener('click', () => setTheme(state.theme === 'dark' ? 'light' : 'dark'));
  $('btn-sel-clear').addEventListener('click', clearSelection);

  // Footer sliders
  $('flex-slider').addEventListener('input', e => {
    if (state.active_scenario !== 'stop') playScenario('stop');
    state.updated_by = 'user_drag';
    setFlexion(parseFloat(e.target.value), false);
  });
  $('explode-slider').addEventListener('input', e => setExplode(parseFloat(e.target.value), false));
  $('btn-gait-quick').addEventListener('click', () => playScenario(state.active_scenario === 'stop' ? state.selected_sim_scenario : 'stop'));

  // Module B NL
  $('nl-form').addEventListener('submit', e => { e.preventDefault(); execNaturalLanguage($('nl-input').value); });
  document.querySelectorAll('.nl-chip').forEach(b => b.addEventListener('click', () => execNaturalLanguage(b.dataset.nl)));

  // Module C Sim Controls
  document.querySelectorAll('.sc-btn').forEach(b => b.addEventListener('click', () => playScenario(b.dataset.scenario)));
  $('btn-sim-play').addEventListener('click', () => playScenario(state.active_scenario === 'stop' ? state.selected_sim_scenario : 'stop'));
  $('btn-sim-reset-params').addEventListener('click', () => setSimParams({ mass_kg: 75, speed_scale: 1.0, damper_c_stance: 95 }));
  $('sl-mass').addEventListener('input', e => setSimParams({ mass_kg: Number(e.target.value) }));
  $('sl-speed').addEventListener('input', e => setSimParams({ speed_scale: Number(e.target.value) }));
  $('sl-damper').addEventListener('input', e => setSimParams({ damper_c_stance: Number(e.target.value) }));
  $('btn-open-audit').addEventListener('click', () => openAuditModal(true));
  $('btn-close-audit').addEventListener('click', () => openAuditModal(false));

  // Module D Mfg Controls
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
    renderMfgPanels(state.mfgBundle, { bomListEl: $('bom-list'), bomFilter: state.bomFilter, downloadsEl: $('downloads-list'), dfmSummaryEl: $('dfm-summary') });
  }));

  // Mobile sheet switcher
  document.querySelectorAll('.mb-btn').forEach(b => b.addEventListener('click', () => {
    const t = b.dataset.mtab;
    document.querySelectorAll('.mb-btn').forEach(x => x.classList.toggle('active', x === b));
    document.body.classList.remove('mobile-sheet-nl', 'mobile-sheet-tools');
    if (t === 'nl') document.body.classList.add('mobile-sheet-nl');
    else if (t === 'tools') document.body.classList.add('mobile-sheet-tools');
  }));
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
    $('sim-badge').textContent = 'CALCULIX + SWEEP SYNCED';
  }
  if (mfgB) {
    if (toolpathViz) toolpathViz.buildFromMfgBundle(mfgB);
    renderMfgPanels(mfgB, { bomListEl: $('bom-list'), bomFilter: state.bomFilter, downloadsEl: $('downloads-list'), dfmSummaryEl: $('dfm-summary') });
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
    const s = rawT * rawT * rawT * (rawT * (rawT * 6 - 15) + 10); // min-jerk quintic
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
    if (state.assembly.accSec >= 0.9) {
      state.assembly.accSec = 0;
      const next = state.assembly.step >= 10 ? 0 : state.assembly.step + 1;
      setAssemblyStep(next);
    }
  }

  if (toolpathViz) toolpathViz.tick(dt);
  controls.update();
  // Strict camera floor/anti-clipping clamp (VQA-03)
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
  window.addEventListener('resize', handleResize);

  window.__bootStep = 'pmrem';
  envTextures.dark = createStudioEnvironment(renderer, 'dark');
  scene.environment = envTextures.dark;
  scene.environmentIntensity = 1.15;

  // Balanced clinical-engineering 3-point rim + soft fill lighting (brings out crimson muscle + satin black titanium!)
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
  // Apply A+ visual upgrades (crimson muscles, satin patellar carapace, flush calf fascia, tucked cross-section caps!)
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
      damperRods.push({ mesh: m, basePos: m.position.clone(), axis: new THREE.Vector3(0, -1, 0.22).normalize(), factor: 0.42 });
    }
    if (/^(Knee trailing link|Return brace|Bridge · cheek)/i.test(orig)) {
      fourBarMovingParts.push({ mesh: m, baseRotX: m.rotation.x });
    }
  }

  buildProceduralLigaments();
  buildBiomechanicalAvatar();
  initCallouts();
  bindPointerInteractions();
  bindUI();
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

// ================= EXPOSE GLOBAL CANTUS_ENG API =================
window.CANTUS_ENG = {
  execNaturalLanguage,
  applyControlSignal,
  getLiveState,
  setMode,
  setFlexion,
  setExplode,
  setLayer,
  setOverlay,
  playScenario,
  getTelemetry: () => lastTelemetry,
  setView: (preset, instant = false) => setViewPreset(preset, instant),
  setTheme,
  resetPose,
  setWorkspaceTab,
  setClipPlane,
  setSimParams,
  setAssemblyStep,
  playAssembly,
  setToolpathPreview,
  openAuditModal,
  setCleanCoverMode,
  loadSimData: loadPublicBundles,
  getSceneDiagnostics
};

init().catch(err => {
  console.error(err);
  window.__cantusErrors.push(err.message || String(err));
  $('load-status').textContent = `初始化失败：${err.message || err}`;
});
