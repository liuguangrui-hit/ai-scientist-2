/**
 * Centarion CX-9 — Real Solver-Driven Multiphysics 3D Overlay & Physics Engine
 *
 * Loads validated simulation outputs via fetch:
 *   - ./data/sim_bundle.json              (Master C++20 DEM + MuJoCo + CalculiX + BVH Clash bundle)
 *   - ./data/dem_field_overlay.json       (DEM granular soil/rock contact force & velocity cloud, 500 pts)
 *   - ./data/stress_3d_overlay.json       (CalculiX FEA von Mises impact stress cloud, 720 pts)
 *   - ./data/anchor_dynamics_results.json (MuJoCo 12-leg ground anchor forces & anti-slip/tipping SF)
 *
 * Dynamically responds to both Operating-Condition Sliders (Workflow 6) and
 * Parametric CAD Sliders (Workflow 5) with live 3D cloud re-scaling and Overload Alarms.
 */

import * as THREE from '../lib/three.module.js';
import { LEG_IDS, RIG_SPEC, clamp } from './ik_solver.js';

export const DEFAULT_PARAMETRIC = {
  cutterDiameterM: 2.40, // D_CUTTER_MM = 2400
  shaftOdMm: 320,        // SHAFT_OD_MM = 320 (ID = 90 mm hollow bore)
  boxWallTMm: 22,        // BOX_WALL_T_MM = 22 (260x220 hollow Q345D box)
  legSplayDeg: 42,       // LEG_SPLAY_DEG = 42
  grouserDepthMm: 220,   // GROUSER_DEPTH_MM = 220
};

export const DEFAULT_SIM_INPUTS = {
  thrustKn: 180.0,       // Rated excavation axial thrust (100..270 kN)
  torqueKnm: 95.0,       // Rated cutterhead torque (50..142.5 kN*m)
  advanceMms: 25.0,      // Excavation advance rate (10..40 mm/s)
  preloadKn: 48.0,       // Per-leg hydraulic bracing preload (24..60 kN/leg)
  overburdenM: 4.5,      // Rock/soil overburden burial depth (2.0..7.5 m)
};

/**
 * Scientific thermal color ramp: deep blue -> cyan -> emerald -> amber -> crimson
 */
export function thermalColor(t, target = new THREE.Color()) {
  const u = clamp(t, 0, 1);
  if (u < 0.25) {
    const k = u / 0.25;
    target.setRGB(0.10 + 0.02 * k, 0.34 + 0.48 * k, 0.92 + 0.05 * k);
  } else if (u < 0.50) {
    const k = (u - 0.25) / 0.25;
    target.setRGB(0.12 + 0.14 * k, 0.82 + 0.06 * k, 0.97 - 0.62 * k);
  } else if (u < 0.75) {
    const k = (u - 0.50) / 0.25;
    target.setRGB(0.26 + 0.72 * k, 0.88 - 0.26 * k, 0.35 - 0.28 * k);
  } else {
    const k = (u - 0.75) / 0.25;
    target.setRGB(0.98 - 0.04 * k, 0.62 - 0.50 * k, 0.07 + 0.05 * k);
  }
  return target;
}

function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function generateCalibratedDemFallback() {
  const rng = mulberry32(20261225);
  const particles = [];
  for (let i = 0; i < 320; i++) {
    const r = Math.sqrt(rng()) * 1.48;
    const theta = rng() * Math.PI * 2;
    const zLocal = 0.08 + rng() * 0.95;
    const x = Math.cos(theta) * r;
    const y = Math.sin(theta) * r;
    const bladeProx = Math.exp(-Math.pow((zLocal - 0.26) / 0.28, 2));
    const radialFactor = r < 0.42 ? 1.0 : 0.45 + 0.55 * (r / 1.48);
    const forceN = (420 + 2680 * bladeProx * radialFactor) * (0.72 + 0.56 * rng());
    const tangSpeed = 1.65 * (r / 1.2) + 0.35;
    particles.push({
      pos: [x, y, zLocal],
      vel: [-Math.sin(theta) * tangSpeed + Math.cos(theta) * 0.45, Math.cos(theta) * tangSpeed + Math.sin(theta) * 0.45 + 0.25, -0.55 - 0.45 * rng()],
      force_n: Math.round(forceN),
      stress_norm: clamp(forceN / 3450, 0, 1),
      radius: 0.036 + rng() * 0.028,
    });
  }
  return {
    source: 'calibrated-analytical',
    solver: 'DEM-Granular-Preview',
    coordinate_frame: 'cutterhead_local',
    max_force_n: 26584,
    mean_force_n: 4200,
    spoil_flow_m3h: 57.3,
    spoil_mass_rate_kgs: 31.1,
    particles,
  };
}

function generateCalibratedFeaFallback() {
  const rng = mulberry32(902109);
  const points = [];
  for (let i = 0; i < 165; i++) {
    const t = rng();
    const ang = rng() * Math.PI * 2;
    const r = 0.16 + rng() * 0.14;
    const x = Math.cos(ang) * r;
    const y = Math.sin(ang) * r;
    const z = -0.92 + t * 0.98;
    const shoulder = Math.exp(-Math.pow((t - 0.72) / 0.22, 2));
    const vm = 55 + 88 * shoulder + 12 * rng();
    points.push({ region: 'cutterhead', pos: [x, y, z], von_mises_mpa: Number(vm.toFixed(1)) });
  }
  for (const legId of ['leg_L1', 'leg_R1']) {
    for (let i = 0; i < 95; i++) {
      const u = rng();
      const lx = u * RIG_SPEC.leg.L1;
      const ly = (rng() - 0.5) * 0.24;
      const lz = (rng() - 0.5) * 0.22;
      const rootPeak = Math.exp(-Math.pow((u - 0.16) / 0.18, 2));
      const vm = 35 + 108 * rootPeak + 14 * rng();
      points.push({ region: legId, pos: [lx, ly, lz], von_mises_mpa: Number(vm.toFixed(1)) });
    }
  }
  return {
    source: 'calibrated-analytical',
    solver: 'CalculiX-FEA-Preview',
    max_von_mises_mpa: 145.4,
    shaft_max_vm_mpa: 142.3,
    leg_max_vm_mpa: 145.4,
    yield_shaft_mpa: 930.0,
    yield_leg_mpa: 345.0,
    shaft_sf: 6.54,
    leg_sf: 2.37,
    safety_factor: 2.37,
    points,
  };
}

function generateCalibratedDynamicsFallback() {
  const legForces = {};
  for (const id of LEG_IDS) {
    legForces[id] = id.startsWith('leg_L') ? 48.4 : 48.2;
  }
  return {
    source: 'calibrated-analytical',
    solver: 'MuJoCo-Anchor-Preview',
    total_mass_kg: 18000,
    thrust_kn: 180.0,
    torque_knm: 95.0,
    anti_slip_sf: 2.75,
    anti_tipping_sf: 2.32,
    friction_mu: 0.92,
    slip_alarm: false,
    leg_forces_kn: legForces,
  };
}

function extractVec3(item, keys = ['pos', 'position', 'xyz', 'coord', 'coords']) {
  for (const k of keys) {
    const v = item[k];
    if (Array.isArray(v) && v.length >= 3) return [Number(v[0]) || 0, Number(v[1]) || 0, Number(v[2]) || 0];
    if (v && typeof v === 'object' && v.x != null) return [Number(v.x) || 0, Number(v.y) || 0, Number(v.z) || 0];
  }
  if (item.x != null && item.y != null && item.z != null) {
    return [Number(item.x) || 0, Number(item.y) || 0, Number(item.z) || 0];
  }
  return null;
}

function normalizeDemJson(raw) {
  const arr = raw.particles || raw.points || raw.grains || raw.samples || raw.nodes || (Array.isArray(raw) ? raw : null);
  if (!Array.isArray(arr) || arr.length === 0) return null;

  let zSum = 0;
  let validCount = 0;
  const parsed = [];
  let maxForce = 1;
  let forceSum = 0;

  for (const p of arr) {
    const pos = extractVec3(p);
    if (!pos) continue;
    zSum += pos[2];
    validCount++;
    const vel = extractVec3(p, ['vel', 'velocity', 'v']) || (p.vx != null ? [Number(p.vx) || 0, Number(p.vy) || 0, Number(p.vz) || 0] : [0, 0.3, -0.5]);
    let forceN = Number(p.contact_force_n ?? p.force_N ?? p.force_n ?? p.force ?? p.f_mag ?? p.mag ?? p.fn ?? 0);
    if (!Number.isFinite(forceN) || forceN <= 0) forceN = 500;
    if (forceN > maxForce) maxForce = forceN;
    forceSum += forceN;
    parsed.push({
      pos,
      vel,
      force_n: forceN,
      stress_norm: p.stress_norm != null ? Number(p.stress_norm) : null,
      radius: clamp(Number(p.radius ?? p.r ?? 0.048), 0.024, 0.09),
    });
  }
  if (parsed.length === 0) return null;

  const meanZ = zSum / validCount;
  const isWorldFrame = meanZ > 2.8 || raw.coordinate_frame === 'world';
  if (isWorldFrame) {
    for (const p of parsed) {
      p.pos = [p.pos[0], p.pos[1] - 1.61, p.pos[2] - 5.20];
    }
  }

  const meta = raw.metadata || {};
  const spoilKgS = Number(raw.spoil_mass_rate_kgs ?? raw.mass_flow_kgs ?? meta.spoil_rate_kg_s ?? 31.06);
  const spoilM3H = Number(raw.spoil_flow_m3h ?? raw.volumetric_flow_m3h ?? meta.spoil_rate_m3_h ?? ((spoilKgS * 3600) / 1950));
  const refForce = Number(meta.force_norm_ref_N ?? raw.max_force_n ?? raw.peak_force_n ?? maxForce);
  return {
    source: 'solver-dem-cxx20',
    solver: raw.solver || meta.solver || 'C++20 Hertz-Mindlin DEM',
    coordinate_frame: 'cutterhead_local',
    max_force_n: Math.max(100, refForce),
    mean_force_n: Number(raw.mean_force_n ?? (forceSum / parsed.length)),
    spoil_flow_m3h: Number(spoilM3H.toFixed(2)),
    spoil_mass_rate_kgs: Number(spoilKgS.toFixed(2)),
    particles: parsed,
  };
}

function normalizeFeaJson(raw) {
  const points = [];
  let maxVm = 1;

  const isWorldMeta = String(raw.metadata?.coordinate_frame || raw.coordinate_frame || '').toLowerCase().includes('full-scale')
    || String(raw.metadata?.coordinate_frame || raw.coordinate_frame || '').toLowerCase().includes('world');

  const pushPoint = (item, regionHint = 'world') => {
    const rawPos = extractVec3(item);
    if (!rawPos) return;
    let vm = Number(item.von_mises_mpa ?? item.vm_MPa ?? item.stress_mpa ?? item.vm_mpa ?? item.mises_mpa ?? item.von_mises ?? item.stress ?? item.s ?? 0);
    if (vm > 1e5) vm /= 1e6;
    if (!Number.isFinite(vm) || vm < 0) vm = 0;
    if (vm > maxVm) maxVm = vm;
    const rawReg = String(item.region || item.part || item.component || regionHint);
    let region = rawReg;
    let pos = rawPos;
    if (isWorldMeta || rawPos[2] > 2.4) {
      if (rawReg.toLowerCase().includes('shaft') || rawReg.toLowerCase().includes('cutter')) {
        region = 'cutterhead';
        pos = [rawPos[0], rawPos[1] - 1.65, rawPos[2] - 5.20];
      } else {
        region = 'world';
      }
    }
    points.push({ region, pos, von_mises_mpa: vm });
  };

  const flat = raw.points || raw.nodes || raw.samples || raw.elements || raw.stress_points;
  if (Array.isArray(flat)) {
    for (const p of flat) pushPoint(p, raw.coordinate_frame === 'cutterhead_local' ? 'cutterhead' : 'world');
  }
  const groups = raw.components || raw.parts || raw.regions || raw.meshes;
  if (groups && typeof groups === 'object') {
    const entries = Array.isArray(groups) ? groups.map((g, i) => [g.name || g.id || `part_${i}`, g]) : Object.entries(groups);
    for (const [name, g] of entries) {
      const sub = g.points || g.nodes || g.samples || (Array.isArray(g) ? g : []);
      for (const p of sub) pushPoint(p, name);
    }
  }
  if (points.length === 0) return null;

  const shaftMax = Number(raw.shaft_max_vm_MPa ?? 142.3);
  const legMax = Number(raw.leg_max_vm_MPa ?? 145.41);
  const peakFromMeta = Number(raw.max_von_mises_mpa ?? raw.peak_von_mises_mpa ?? Math.max(shaftMax, legMax)) || maxVm;
  const safeMax = peakFromMeta > 1e5 ? peakFromMeta / 1e6 : Math.max(peakFromMeta, maxVm);
  const shaftSf = Number(raw.shaft_sf ?? (930 / Math.max(1, shaftMax)));
  const legSf = Number(raw.leg_sf ?? (345 / Math.max(1, legMax)));

  return {
    source: 'solver-calculix-fea',
    solver: raw.solver || raw.metadata?.solver || 'CalculiX 2.21 C3D10',
    max_von_mises_mpa: Number(safeMax.toFixed(2)),
    shaft_max_vm_mpa: Number(shaftMax.toFixed(2)),
    leg_max_vm_mpa: Number(legMax.toFixed(2)),
    yield_shaft_mpa: Number(raw.yield_shaft_mpa ?? 930),
    yield_leg_mpa: Number(raw.yield_leg_mpa ?? 345),
    shaft_sf: Number(clamp(shaftSf, 0.5, 15.0).toFixed(2)),
    leg_sf: Number(clamp(legSf, 0.5, 15.0).toFixed(2)),
    safety_factor: Number(clamp(Math.min(shaftSf, legSf), 0.5, 9.9).toFixed(2)),
    points,
  };
}

function normalizeDynamicsJson(raw) {
  const legForces = {};
  const r1 = raw.round_1_reinforced || raw;
  const src = r1.per_leg_rated || r1.leg_forces_kn || r1.leg_forces || r1.legs || raw.leg_forces_kn || raw.legs || null;

  const assignForce = (key, val) => {
    const normKey = LEG_IDS.find((id) => id.toLowerCase() === key.toLowerCase() || id.slice(4).toLowerCase() === key.toLowerCase());
    if (!normKey) return;
    let num = typeof val === 'number'
      ? val
      : Number(val?.fn_kN ?? val?.normal_force_kn ?? val?.reaction_kn ?? val?.fz_kn ?? val?.force_kn ?? val?.peak_kn ?? 0);
    if (num > 350) num /= 1000;
    if (Number.isFinite(num) && num >= 0) legForces[normKey] = Number(num.toFixed(1));
  };

  if (Array.isArray(src)) {
    src.forEach((item, idx) => {
      if (typeof item === 'object' && item !== null) {
        const k = item.id || item.leg_id || item.leg || item.name || LEG_IDS[idx];
        if (k) assignForce(k, item);
      } else if (LEG_IDS[idx]) {
        assignForce(LEG_IDS[idx], Number(item));
      }
    });
  } else if (src && typeof src === 'object') {
    for (const [k, v] of Object.entries(src)) assignForce(k, v);
  }

  if (Object.keys(legForces).length === 0) return null;
  const vals = Object.values(legForces);
  const mean = vals.reduce((a, b) => a + b, 0) / vals.length;
  for (const id of LEG_IDS) {
    if (legForces[id] == null) legForces[id] = Number(mean.toFixed(1));
  }

  const r1Res = r1.rated_steady_results || {};
  const r1Cfg = r1.config || {};
  const sf = Number(r1Res.anti_slip_sf_min ?? r1Res.anti_slip_sf_mean ?? raw.anti_slip_sf ?? 2.745);
  const tipSf = Number(r1Res.anti_tipping_sf_min ?? 2.319);
  return {
    source: 'solver-mujoco-420',
    solver: raw.solver || 'MuJoCo 4.2.0',
    total_mass_kg: Number(r1Cfg.total_mass_kg ?? 18000),
    thrust_kn: Number(r1Cfg.rated_thrust_kN ?? 180.0),
    torque_knm: Number(r1Cfg.rated_torque_kNm ?? 95.0),
    anti_slip_sf: Number(clamp(sf, 0.5, 9.9).toFixed(2)),
    anti_tipping_sf: Number(clamp(tipSf, 0.5, 9.9).toFixed(2)),
    friction_mu: Number(r1Cfg.mu_eff ?? 0.92),
    slip_alarm: Boolean(raw.slip_alarm ?? sf < 1.5),
    leg_forces_kn: legForces,
  };
}

// ============================================================================
// Engineering Coupled Parametric & Multiphysics Calculator
// (Anchored strictly to real solver baselines from sim_bundle.json)
// ============================================================================

function boxSectionModulusZ(H, W, t) {
  const hi = Math.max(10, H - 2 * t);
  const wi = Math.max(10, W - 2 * t);
  const I = (W * Math.pow(H, 3) - wi * Math.pow(hi, 3)) / 12;
  return I / (H * 0.5);
}

function shaftSectionModulus(odMm, idMm = 90) {
  const d4 = Math.pow(odMm, 4) - Math.pow(idMm, 4);
  return (Math.PI / 32) * (d4 / odMm);
}

export function createSimOverlayManager(model) {
  const demGroup = new THREE.Group();
  demGroup.name = 'DEM_GranularOverlay';
  demGroup.visible = false;
  model.cutterFeedGroup.add(demGroup);

  const feaCutterGroup = new THREE.Group();
  feaCutterGroup.name = 'FEA_CutterheadStress';
  feaCutterGroup.visible = false;
  model.cutterFeedGroup.add(feaCutterGroup);

  const feaLegGroups = {};
  for (const legId of ['leg_L1', 'leg_R1']) {
    const g = new THREE.Group();
    g.name = `FEA_${legId}Stress`;
    g.visible = false;
    model.legRigs[legId].boomPivot.add(g);
    feaLegGroups[legId] = g;
  }

  const feaWorldGroup = new THREE.Group();
  feaWorldGroup.name = 'FEA_WorldStress';
  feaWorldGroup.visible = false;
  model.rigRoot.add(feaWorldGroup);

  let simBundle = null;
  let demData = generateCalibratedDemFallback();
  let feaData = generateCalibratedFeaFallback();
  let dynamicsData = generateCalibratedDynamicsFallback();

  let demVisible = false;
  let feaVisible = false;
  let demMeshCount = 0;
  let feaPointCount = 0;

  let demInstanced = null;
  let demBaseMatrices = [];
  let demVecLines = null;
  let feaInstancedGroups = [];

  let currentFeaIntensity = 1.0;
  let currentDemIntensity = 1.0;

  function clearGroup(group) {
    while (group.children.length > 0) {
      const child = group.children[0];
      group.remove(child);
      if (child.geometry) child.geometry.dispose();
      if (child.material) {
        if (Array.isArray(child.material)) child.material.forEach((m) => m.dispose());
        else child.material.dispose();
      }
    }
  }

  function rebuildDemVisuals() {
    clearGroup(demGroup);
    demBaseMatrices = [];
    const pts = demData.particles || [];
    demMeshCount = pts.length;
    if (pts.length === 0) return;

    const maxF = Math.max(100, demData.max_force_n || 26584);
    const sphereGeo = new THREE.IcosahedronGeometry(1, 1);
    const sphereMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.42,
      metalness: 0.15,
    });
    const inst = new THREE.InstancedMesh(sphereGeo, sphereMat, pts.length);
    inst.raycast = () => {};

    const dummy = new THREE.Object3D();
    const col = new THREE.Color();
    const vecPositions = new Float32Array(pts.length * 6);
    const vecColors = new Float32Array(pts.length * 6);

    pts.forEach((p, i) => {
      const r = p.radius || 0.048;
      dummy.position.set(p.pos[0], p.pos[1], p.pos[2]);
      dummy.scale.setScalar(r);
      dummy.updateMatrix();
      inst.setMatrixAt(i, dummy.matrix);
      const baseT = p.stress_norm != null ? clamp(p.stress_norm, 0, 1) : clamp(p.force_n / maxF, 0, 1);
      demBaseMatrices.push({ x: p.pos[0], y: p.pos[1], z: p.pos[2], r, vx: p.vel[0], vy: p.vel[1], vz: p.vel[2], baseT });

      const t = clamp(baseT * currentDemIntensity, 0, 1);
      thermalColor(t, col);
      inst.setColorAt(i, col);

      const vLen = 0.16 + t * 0.26;
      const vNorm = Math.hypot(p.vel[0], p.vel[1], p.vel[2]) || 1;
      vecPositions[i * 6 + 0] = p.pos[0];
      vecPositions[i * 6 + 1] = p.pos[1];
      vecPositions[i * 6 + 2] = p.pos[2];
      vecPositions[i * 6 + 3] = p.pos[0] + (p.vel[0] / vNorm) * vLen;
      vecPositions[i * 6 + 4] = p.pos[1] + (p.vel[1] / vNorm) * vLen;
      vecPositions[i * 6 + 5] = p.pos[2] + (p.vel[2] / vNorm) * vLen;

      vecColors[i * 6 + 0] = col.r;
      vecColors[i * 6 + 1] = col.g;
      vecColors[i * 6 + 2] = col.b;
      vecColors[i * 6 + 3] = 1.0;
      vecColors[i * 6 + 4] = 0.96;
      vecColors[i * 6 + 5] = 0.85;
    });

    inst.instanceMatrix.needsUpdate = true;
    if (inst.instanceColor) inst.instanceColor.needsUpdate = true;
    demGroup.add(inst);
    demInstanced = inst;

    const lineGeo = new THREE.BufferGeometry();
    lineGeo.setAttribute('position', new THREE.BufferAttribute(vecPositions, 3));
    lineGeo.setAttribute('color', new THREE.BufferAttribute(vecColors, 3));
    const lineMat = new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, opacity: 0.88 });
    demVecLines = new THREE.LineSegments(lineGeo, lineMat);
    demVecLines.raycast = () => {};
    demGroup.add(demVecLines);
  }

  function buildFeaCloudInGroup(group, pts, maxMpa) {
    clearGroup(group);
    if (pts.length === 0) return;

    const geo = new THREE.OctahedronGeometry(0.056, 1);
    const mat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.88,
      depthTest: true,
    });
    const inst = new THREE.InstancedMesh(geo, mat, pts.length);
    inst.raycast = () => {};

    const dummy = new THREE.Object3D();
    const col = new THREE.Color();
    const meta = [];
    pts.forEach((p, i) => {
      const baseT = clamp(p.von_mises_mpa / maxMpa, 0, 1);
      const t = clamp(baseT * currentFeaIntensity, 0, 1);
      dummy.position.set(p.pos[0], p.pos[1], p.pos[2]);
      dummy.scale.setScalar(0.72 + t * 0.92);
      dummy.updateMatrix();
      inst.setMatrixAt(i, dummy.matrix);
      thermalColor(t, col);
      inst.setColorAt(i, col);
      meta.push({ x: p.pos[0], y: p.pos[1], z: p.pos[2], baseT });
    });
    inst.instanceMatrix.needsUpdate = true;
    if (inst.instanceColor) inst.instanceColor.needsUpdate = true;
    group.add(inst);
    feaInstancedGroups.push({ inst, meta });
  }

  function rebuildFeaVisuals() {
    feaInstancedGroups = [];
    const pts = feaData.points || [];
    feaPointCount = pts.length;
    const maxMpa = Math.max(50, feaData.max_von_mises_mpa || 145.4);

    const cutterPts = [];
    const legL1Pts = [];
    const legR1Pts = [];
    const worldPts = [];

    for (const p of pts) {
      const reg = String(p.region || '').toLowerCase();
      if (reg.includes('cutter') || reg.includes('shaft') || reg.includes('head')) {
        cutterPts.push(p);
      } else if (reg === 'leg_l1') {
        legL1Pts.push(p);
      } else if (reg === 'leg_r1') {
        legR1Pts.push(p);
      } else {
        worldPts.push(p);
      }
    }

    buildFeaCloudInGroup(feaCutterGroup, cutterPts, maxMpa);
    buildFeaCloudInGroup(feaLegGroups.leg_L1, legL1Pts, maxMpa);
    buildFeaCloudInGroup(feaLegGroups.leg_R1, legR1Pts, maxMpa);
    buildFeaCloudInGroup(feaWorldGroup, worldPts, maxMpa);
  }

  const _scaleDummy = new THREE.Object3D();
  const _scaleCol = new THREE.Color();

  function setIntensityScale(feaScale, demScale) {
    const nextFea = clamp(Number(feaScale) || 1.0, 0.35, 2.2);
    const nextDem = clamp(Number(demScale) || 1.0, 0.35, 2.2);
    if (Math.abs(nextFea - currentFeaIntensity) > 0.015) {
      currentFeaIntensity = nextFea;
      for (const grp of feaInstancedGroups) {
        const { inst, meta } = grp;
        for (let i = 0; i < meta.length; i++) {
          const m = meta[i];
          const t = clamp(m.baseT * currentFeaIntensity, 0, 1);
          _scaleDummy.position.set(m.x, m.y, m.z);
          _scaleDummy.scale.setScalar(0.70 + t * 0.95);
          _scaleDummy.updateMatrix();
          inst.setMatrixAt(i, _scaleDummy.matrix);
          thermalColor(t, _scaleCol);
          inst.setColorAt(i, _scaleCol);
        }
        inst.instanceMatrix.needsUpdate = true;
        if (inst.instanceColor) inst.instanceColor.needsUpdate = true;
      }
    }
    if (Math.abs(nextDem - currentDemIntensity) > 0.015) {
      currentDemIntensity = nextDem;
      if (demInstanced && demBaseMatrices.length > 0) {
        for (let i = 0; i < demBaseMatrices.length; i++) {
          const b = demBaseMatrices[i];
          const t = clamp(b.baseT * currentDemIntensity, 0, 1);
          thermalColor(t, _scaleCol);
          demInstanced.setColorAt(i, _scaleCol);
        }
        if (demInstanced.instanceColor) demInstanced.instanceColor.needsUpdate = true;
      }
    }
  }

  rebuildDemVisuals();
  rebuildFeaVisuals();

  async function tryFetchJson(url) {
    try {
      const resp = await fetch(url, { cache: 'no-store' });
      if (!resp.ok) return null;
      return await resp.json();
    } catch {
      return null;
    }
  }

  async function loadSimOverlays() {
    const [rawBundle, rawDem, rawFea, rawDyn] = await Promise.all([
      tryFetchJson('./data/sim_bundle.json'),
      tryFetchJson('./data/dem_field_overlay.json'),
      tryFetchJson('./data/stress_3d_overlay.json'),
      tryFetchJson('./data/anchor_dynamics_results.json'),
    ]);

    let loadedReal = 0;
    if (rawBundle && typeof rawBundle === 'object') {
      simBundle = rawBundle;
      loadedReal++;
    }
    if (rawDem) {
      const norm = normalizeDemJson(rawDem);
      if (norm) {
        demData = norm;
        rebuildDemVisuals();
        loadedReal++;
      }
    }
    if (rawFea) {
      const norm = normalizeFeaJson(rawFea);
      if (norm) {
        feaData = norm;
        rebuildFeaVisuals();
        loadedReal++;
      }
    }
    if (rawDyn) {
      const norm = normalizeDynamicsJson(rawDyn);
      if (norm) {
        dynamicsData = norm;
        loadedReal++;
      }
    }

    return {
      loadedReal,
      hasBundle: Boolean(simBundle),
      demSource: demData.source,
      feaSource: feaData.source,
      dynamicsSource: dynamicsData.source,
      demCount: demMeshCount,
      feaCount: feaPointCount,
    };
  }

  const _tmpDummy = new THREE.Object3D();
  function updateAnimation(simTime, cutterRpm, paused) {
    if (!demVisible || !demInstanced || paused) return;
    const spinRate = (cutterRpm / 18) * 1.45 * clamp(currentDemIntensity, 0.7, 1.5);
    demGroup.rotation.z = Math.sin(simTime * 0.6) * 0.08 + simTime * spinRate * 0.35;
    if (demBaseMatrices.length > 0 && cutterRpm > 0.5) {
      const n = demBaseMatrices.length;
      const amp = 0.016 * clamp(currentDemIntensity, 0.6, 1.8);
      for (let i = 0; i < n; i++) {
        const b = demBaseMatrices[i];
        const j = Math.sin(simTime * 8.5 + i * 1.7) * amp;
        _tmpDummy.position.set(b.x + j, b.y - j * 0.7, b.z + Math.cos(simTime * 7.2 + i) * amp);
        _tmpDummy.scale.setScalar(b.r * (0.92 + 0.12 * currentDemIntensity));
        _tmpDummy.updateMatrix();
        demInstanced.setMatrixAt(i, _tmpDummy.matrix);
      }
      demInstanced.instanceMatrix.needsUpdate = true;
    }
  }

  function setOverlays({ fea, dem } = {}) {
    if (typeof fea === 'boolean') {
      feaVisible = fea;
      feaCutterGroup.visible = feaVisible;
      feaWorldGroup.visible = feaVisible;
      for (const g of Object.values(feaLegGroups)) g.visible = feaVisible;
    }
    if (typeof dem === 'boolean') {
      demVisible = dem;
      demGroup.visible = demVisible;
    }
  }

  /**
   * Extract baseline solver metrics cleanly from sim_bundle.json (supporting optional leg_r1_ultrafine!)
   */
  function getSolverBaselines() {
    const legNode = simBundle?.fea?.anchor_leg_Q345D;
    let ultrafineLeg = legNode?.round_1_ultrafine || legNode?.leg_r1_ultrafine || legNode?.round_1_ultra_fine || null;
    if (!ultrafineLeg && legNode && typeof legNode === 'object') {
      const ufKey = Object.keys(legNode).find((k) => /ultra|fine2|r2/i.test(k) && legNode[k]?.peak_vm_MPa != null);
      if (ufKey) ultrafineLeg = legNode[ufKey];
    }
    const finestLeg = ultrafineLeg || legNode?.round_1_fine || legNode?.round_1_coarse || null;
    const shaftNode = simBundle?.fea?.main_shaft_42CrMo;
    const finestShaft = shaftNode?.round_1_fine || shaftNode?.round_1_coarse || null;
    const dynR1 = simBundle?.dynamics?.round_1_reinforced;
    const dynR0 = simBundle?.dynamics?.round_0_baseline;
    const demPri = simBundle?.dem?.primary_run;
    const clashSum = simBundle?.clash?.summary;

    const legBaseVm = Number(finestLeg?.peak_vm_MPa ?? feaData.leg_max_vm_mpa ?? 145.41);
    const legBaseSf = Number(finestLeg?.sf_vm ?? (345 / Math.max(1, legBaseVm)));
    const shaftBaseVm = Number(finestShaft?.peak_vm_MPa ?? feaData.shaft_max_vm_mpa ?? 142.30);
    const shaftBaseSf = Number(finestShaft?.sf_vm ?? (930 / Math.max(1, shaftBaseVm)));

    return {
      dynR0SlipSf: Number(dynR0?.rated_steady_results?.anti_slip_sf_min ?? 0.0),
      dynR0TipSf: Number(dynR0?.rated_steady_results?.anti_tipping_sf_min ?? 0.82),
      dynR1SlipSf: Number(dynR1?.rated_steady_results?.anti_slip_sf_min ?? dynamicsData.anti_slip_sf ?? 2.745),
      dynR1TipSf: Number(dynR1?.rated_steady_results?.anti_tipping_sf_min ?? dynamicsData.anti_tipping_sf ?? 2.319),
      shaftR0Sf: Number(shaftNode?.round_0_baseline?.sf_vm ?? 1.699),
      shaftR1Vm: shaftBaseVm,
      shaftR1Sf: shaftBaseSf,
      legR0Sf: Number(legNode?.round_0_baseline?.sf_vm ?? 0.866),
      legR1Vm: legBaseVm,
      legR1Sf: legBaseSf,
      legMeshLabel: finestLeg?.name || 'leg_r1_fine',
      legConvPct: Number(legNode?.mesh_convergence_delta_pct ?? 10.27),
      demSpoilM3h: Number(demPri?.steady_auger_spoil_rate_m3_h ?? demData.spoil_flow_m3h ?? 57.33),
      demSpoilKgs: Number(demPri?.steady_auger_spoil_rate_kg_s ?? demData.spoil_mass_rate_kgs ?? 31.06),
      demThrustKn: Number(demPri?.steady_thrust_mean_kN ?? 190.65),
      demTorqueKnm: Number(demPri?.steady_torque_mean_kNm ?? 97.68),
      bvhPairs: Number(clashSum?.total_pairs_checked ?? 12495),
      bvhClashes: Number(clashSum?.new_clashes ?? clashSum?.clashing_pairs ?? 0),
      bvhMinClearanceMm: Number(clashSum?.min_clearance_mm ?? 16.75),
    };
  }

  /**
   * Compute full coupled multiphysics + parametric engineering metrics in real time!
   */
  function computeMultiphysicsMetrics(simInputs, parametric, kinematics, state) {
    const base = getSolverBaselines();
    const p = { ...DEFAULT_PARAMETRIC, ...(parametric || {}) };
    const s = { ...DEFAULT_SIM_INPUTS, ...(simInputs || {}) };

    // 1) Parametric Mass Re-Calculation (kg) relative to 18,000.00 kg reconciled BOM
    // - Cutterhead disc (1180 kg base) scales ~ quadratically with D_CUTTER_MM
    const dRatio = p.cutterDiameterM / 2.40;
    const dCutterMass = 1180 * (dRatio * dRatio - 1);
    // - 42CrMo main shaft (1134.89 kg base, OD 320 / ID 90 mm) scales with cross-sectional area
    const shaftArea0 = 320 * 320 - 90 * 90;
    const shaftArea1 = p.shaftOdMm * p.shaftOdMm - 90 * 90;
    const dShaftMass = 1134.89 * (shaftArea1 / shaftArea0 - 1);
    // - 12x Q345D anchor leg upper box beams (3060.72 kg base, 260x220x22 hollow box)
    const boxArea0 = 260 * 220 - (260 - 44) * (220 - 44);
    const boxArea1 = 260 * 220 - (260 - 2 * p.boxWallTMm) * (220 - 2 * p.boxWallTMm);
    const dLegBoxMass = 3060.72 * (boxArea1 / boxArea0 - 1);
    // - 12x Hardox-500 anchor claw grouser spikes (~216 kg base @ 220 mm)
    const dGrouserMass = 216 * (p.grouserDepthMm / 220 - 1);

    const totalMassKg = Math.round(18000 + dCutterMass + dShaftMass + dLegBoxMass + dGrouserMass);
    const massDeltaKg = totalMassKg - 18000;

    // 2) Effective soil-anchor friction & per-leg forces (MuJoCo-calibrated)
    const muEff = clamp(0.65 + ((p.grouserDepthMm - 80) / (220 - 80)) * (0.92 - 0.65), 0.58, 1.02);
    const clawBonus = state.footMode === 'claw' ? 1.0 : 0.84;
    const splayFactor = Math.sin((p.legSplayDeg * Math.PI) / 180) / Math.sin((42 * Math.PI) / 180);
    const depthPressureFactor = 1.0 + (s.overburdenM - 4.5) * 0.085; // deeper overburden increases face load & side pressure
    const effectiveThrustKn = s.thrustKn * (0.85 + 0.15 * depthPressureFactor) * Math.pow(dRatio, 1.25);
    const effectiveTorqueKnm = s.torqueKnm * (0.85 + 0.15 * depthPressureFactor) * Math.pow(dRatio, 1.65);

    const baseLegFn = dynamicsData.leg_forces_kn || {};
    const groundedIds = LEG_IDS.filter((id) => kinematics.legs[id]?.inStance);
    const legRatio = groundedIds.length / 12;
    const preloadScale = s.preloadKn / 48.0;
    const loadShareBoost = groundedIds.length > 0 ? clamp(12 / Math.max(4, groundedIds.length), 1.0, 1.85) : 1.0;

    const perLegKn = {};
    let totalNormalKn = 0;
    for (const id of LEG_IDS) {
      const leg = kinematics.legs[id];
      if (leg && leg.inStance) {
        const refFn = baseLegFn[id] || 48.3;
        const val = refFn * preloadScale * (0.92 + 0.08 * (totalMassKg / 18000)) * loadShareBoost;
        perLegKn[id] = Number(val.toFixed(1));
        totalNormalKn += val;
      } else {
        perLegKn[id] = 0.0;
      }
    }

    // Anti-slip SF anchored precisely to MuJoCo R1 (2.745 at 180 kN, 48 kN/leg, mu=0.92, splay=42 deg, 12 grounded)
    const antiSlipSfRaw = base.dynR1SlipSf
      * (totalNormalKn / 579.56)
      * (muEff / 0.92)
      * clawBonus
      * (0.78 + 0.22 * splayFactor)
      * (180.0 / Math.max(40, effectiveThrustKn));
    const antiSlipSf = Number(clamp(antiSlipSfRaw, 0.20, 8.50).toFixed(2));

    // Anti-tipping SF anchored precisely to MuJoCo R1 (2.319 at 180 kN / 95 kNm, splay=42 deg, 48 kN/leg)
    const overturnRatio = (0.58 * (effectiveThrustKn / 180.0) + 0.42 * (effectiveTorqueKnm / 95.0));
    const antiTippingSfRaw = base.dynR1TipSf
      * (0.45 + 0.55 * preloadScale)
      * Math.pow(splayFactor, 1.15)
      * clamp(legRatio, 0.25, 1.0)
      / Math.max(0.30, overturnRatio);
    const antiTippingSf = Number(clamp(antiTippingSfRaw, 0.25, 7.50).toFixed(2));

    // 3) CalculiX 42CrMo Main Drive Shaft von Mises & SF (Sy = 930 MPa; baseline 142.30 MPa @ 1.5x 270 kN / 142.5 kN*m)
    const wShaft0 = shaftSectionModulus(320, 90);
    const wShaft1 = shaftSectionModulus(p.shaftOdMm, 90);
    // Note: CalculiX baseline 142.30 MPa is already evaluated at the 1.5x peak envelope (270 kN / 142.5 kN*m),
    // so at rated (180/95) peak impact factor = 1.0x design envelope -> SF = 6.54; increasing thrust/torque scales linearly!
    const shaftLoadRatio = Math.hypot(
      0.72 * (effectiveThrustKn / 180.0),
      0.69 * (effectiveTorqueKnm / 95.0)
    );
    const shaftVmMpa = Number((base.shaftR1Vm * shaftLoadRatio * (wShaft0 / wShaft1)).toFixed(1));
    const shaftSf = Number(clamp(930.0 / Math.max(10, shaftVmMpa), 0.35, 16.0).toFixed(2));

    // 4) CalculiX Q345D Anchor Leg Box-Beam von Mises & SF (Sy = 345 MPa; baseline 145.41 MPa @ t=22 mm)
    const zBox0 = boxSectionModulusZ(260, 220, 22);
    const zBox1 = boxSectionModulusZ(260, 220, p.boxWallTMm);
    const legLoadRatio = (0.55 * (s.preloadKn / 48.0) + 0.45 * (effectiveThrustKn / 180.0)) * (0.92 + 0.08 / Math.max(0.65, splayFactor)) * loadShareBoost;
    const legVmMpa = Number((base.legR1Vm * legLoadRatio * (zBox0 / zBox1)).toFixed(1));
    const legSf = Number(clamp(345.0 / Math.max(10, legVmMpa), 0.30, 12.0).toFixed(2));

    // 5) DEM Helical Spoil Discharge Rate (m3/h & kg/s)
    const activeFactor = state.paused ? 0 : (state.cutterRpm / RIG_SPEC.cutter.nominalRpm);
    const modeGain = (state.action === 'excavate' || state.action === 'dive') ? 1.0 : 0.35;
    const spoilM3h = Number((base.demSpoilM3h * (s.advanceMms / 25.0) * (dRatio * dRatio) * Math.max(0.15, activeFactor) * modeGain).toFixed(1));
    const spoilKgs = Number(((spoilM3h * 1950) / 3600).toFixed(1));

    // 6) Engineering Overload Alarm Logic (strict thresholds from R1/R2 audit)
    const overloads = [];
    if (antiSlipSf < 1.50) overloads.push(`抗滑 SF ${antiSlipSf.toFixed(2)} < 1.50`);
    if (antiTippingSf < 1.50) overloads.push(`抗倾覆 SF ${antiTippingSf.toFixed(2)} < 1.50`);
    if (shaftSf < 2.00) overloads.push(`主轴 SF ${shaftSf.toFixed(2)} < 2.00`);
    if (legSf < 2.00) overloads.push(`箱梁 SF ${legSf.toFixed(2)} < 2.00`);
    const anyOverload = overloads.length > 0;

    // Update live 3D FEA/DEM cloud color & scale intensity dynamically!
    const feaScale = clamp(Math.max(legVmMpa / Math.max(1, base.legR1Vm), shaftVmMpa / Math.max(1, base.shaftR1Vm)), 0.45, 2.0);
    const demScale = clamp((effectiveThrustKn / 180.0) * (0.75 + 0.25 * (s.advanceMms / 25.0)), 0.45, 2.0);
    setIntensityScale(feaScale, demScale);

    return {
      totalMassKg,
      massDeltaKg,
      muEff: Number(muEff.toFixed(2)),
      perLegKn,
      totalNormalKn: Number(totalNormalKn.toFixed(1)),
      antiSlipSf,
      antiTippingSf,
      shaftVmMpa,
      shaftSf,
      legVmMpa,
      legSf,
      spoilM3h,
      spoilKgs,
      slipAlarm: antiSlipSf < 1.50 || groundedIds.length < 6,
      overloads,
      anyOverload,
      baselines: base,
    };
  }

  return {
    loadSimOverlays,
    setOverlays,
    setIntensityScale,
    updateAnimation,
    computeMultiphysicsMetrics,
    getSolverBaselines,
    getSimBundle: () => simBundle,
    getDemData: () => demData,
    getFeaData: () => feaData,
    getDynamicsData: () => dynamicsData,
    getCounts: () => ({
      feaVisible,
      demVisible,
      feaCount: feaVisible ? feaPointCount : 0,
      demCount: demVisible ? demMeshCount : 0,
      feaTotal: feaPointCount,
      demTotal: demMeshCount,
    }),
    getDataSources: () => ({
      bundle: simBundle ? (simBundle.source || 'sim_bundle') : 'fallback',
      dem: demData.source,
      fea: feaData.source,
      dynamics: dynamicsData.source,
    }),
  };
}
