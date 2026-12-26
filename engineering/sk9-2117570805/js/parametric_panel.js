// Cantus Engineering SK-9 v2.0 — Online Parametric 3D CAD Modeling Controller
// Maps 1:1 to mfg/cad/parametric_sk9_cad.py PARAMS, updates 3D model geometry in real time,
// and recalculates mass, CoM stability margin, torque SF, structural SF, and tip droop.

import * as THREE from 'three';
import {
  LEG_META, MM_TO_MODEL, MODEL_TO_MM, clamp,
  solveLegIK, worldToBodyLocal, bodyLocalToWorld,
} from './sk9_kinematics.js?v=2.0.0';

export const PARAM_DEFAULTS = {
  root_pa12_wall_mm: 4.0,       // PARAMS.tail_6seg.root_pa12_wall_mm
  cheek_thickness_mm: 4.5,      // PARAMS.tail_root_clevis.cheek_thickness_mm
  tail_arc_length_mm: 430.0,    // sum(PARAMS.tail_6seg.segments[*].length_mm)
  leg_stance_scale: 1.00,       // PARAMS.leg_module.femur_length_mm / tibia_length_mm scale
  battery_center_x_mm: -125.0,  // PARAMS.chassis.battery_center_x_mm
};

export const PARAM_BOUNDS = {
  root_pa12_wall_mm: [2.2, 5.5],
  cheek_thickness_mm: [2.0, 6.5],
  tail_arc_length_mm: [365.0, 495.0],
  leg_stance_scale: [0.85, 1.18],
  battery_center_x_mm: [-160.0, -20.0],
};

// Exact CalculiX / MuJoCo Iter-1 locked baseline anchors
const BASELINE = {
  mass_g: 3450.0,
  reach_mm: 340.8,
  torque_nm: 1.878,
  torque_rated_nm: 6.8,
  al_stress_mpa: 12.46,
  al_yield_mpa: 276.0,
  pa12_stress_mpa: 2.17,
  pa12_yield_mpa: 82.0,
  droop_mm: 0.261,
  com_margin_mm: 71.5,
  leg_peak_torque_nm: 1.54,
};

export class ParametricPanelController {
  constructor(ctx) {
    this.ctx = ctx;
    this.params = { ...PARAM_DEFAULTS };
    this.metrics = this.computeMetrics();
    this.clevisGroup = new THREE.Group();
    this.clevisGroup.name = 'CANTUS_PARAM_CLEVIS_6061T6';
    this._cheekMeshes = [];
    this._shaftMesh = null;
    this._tailRingHomePos = [];
    this._batteryMeshRef = null;
    this._batteryBarsRef = [];
    this._mounted = false;

    this._bindDOM();
    this._syncUI();
  }

  _bindDOM() {
    const $ = (s) => document.querySelector(s);
    const bindSlider = (id, key) => {
      $(id)?.addEventListener('input', (e) => {
        this.setParams({ [key]: Number(e.target.value) });
      });
    };
    bindSlider('#param-tail-wall', 'root_pa12_wall_mm');
    bindSlider('#param-clevis-t', 'cheek_thickness_mm');
    bindSlider('#param-tail-len', 'tail_arc_length_mm');
    bindSlider('#param-leg-stance', 'leg_stance_scale');
    bindSlider('#param-batt-x', 'battery_center_x_mm');

    $('#btn-param-reset')?.addEventListener('click', () => this.reset());
    $('#btn-param-cam-root')?.addEventListener('click', () => this.ctx.setCameraPreset('rear'));
    $('#btn-param-cam-batt')?.addEventListener('click', () => {
      this.ctx.setClipPlane('x', 0.50, false);
      this.ctx.setCameraPreset('core');
    });
  }

  attachToRig(rig, busGroup) {
    this._tailRingHomePos = rig.tail.rings.map((r) => (r ? r.position.clone() : null));

    // Locate 3D battery pack & copper busbar meshes built inside busGroup
    this._batteryMeshRef = busGroup.getObjectByName('CANTUS_BATTERY_PACK') || null;
    this._batteryBarsRef = busGroup.children.filter((c) => c.name === 'CANTUS_BATTERY_BUSBAR');

    // Construct parametric 6061-T6 dual-ear clevis reinforcement cheeks + Ø10 H7 shaft at tail root
    if (rig.tail.rings[0] && !this._mounted) {
      const alMat = new THREE.MeshStandardMaterial({
        color: 0xb8cad8,
        metalness: 0.88,
        roughness: 0.24,
        emissive: 0x0fb59b,
        emissiveIntensity: 0.14,
      });
      const shaftMat = new THREE.MeshStandardMaterial({
        color: 0xdfe9f2,
        metalness: 0.92,
        roughness: 0.18,
      });

      // Twin 6061-T6 clevis cheeks (54mm x 38mm x cheek_thickness_mm) nested on ±X sides of Tail Ring 0
      const cheekGeo = new THREE.BoxGeometry(4.5 * MM_TO_MODEL, 54 * MM_TO_MODEL, 38 * MM_TO_MODEL);
      this._cheekMeshes = [];
      for (const side of [-1, 1]) {
        const mesh = new THREE.Mesh(cheekGeo, alMat);
        mesh.position.set(side * (31.5 * MM_TO_MODEL), 26 * MM_TO_MODEL, 0);
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        mesh.userData.side = side;
        this.clevisGroup.add(mesh);
        this._cheekMeshes.push(mesh);
      }
      // Ø10 H7 hollow pivot shaft spanning 68 mm
      const shaftGeo = new THREE.CylinderGeometry(5.0 * MM_TO_MODEL, 5.0 * MM_TO_MODEL, 68 * MM_TO_MODEL, 20);
      shaftGeo.rotateZ(Math.PI / 2);
      this._shaftMesh = new THREE.Mesh(shaftGeo, shaftMat);
      this._shaftMesh.position.set(0, 14 * MM_TO_MODEL, 0);
      this.clevisGroup.add(this._shaftMesh);

      rig.tail.rings[0].add(this.clevisGroup);
      this._mounted = true;
    }
    this.applyToRig(rig, { reSolveLegs: false });
  }

  getParams() {
    return { ...this.params };
  }

  setParams(partial = {}, opts = {}) {
    let stanceChanged = false;
    for (const [k, [lo, hi]] of Object.entries(PARAM_BOUNDS)) {
      if (typeof partial[k] === 'number' && !Number.isNaN(partial[k])) {
        const clamped = clamp(partial[k], lo, hi);
        if (k === 'leg_stance_scale' && Math.abs(clamped - this.params[k]) > 1e-4) stanceChanged = true;
        this.params[k] = Number(clamped.toFixed(3));
      }
    }
    this.metrics = this.computeMetrics();
    this._syncUI();
    if (this.ctx.onParametricChanged) {
      this.ctx.onParametricChanged(this.params, this.metrics, { stanceChanged, silent: !!opts.silent });
    }
    return { params: this.getParams(), metrics: { ...this.metrics } };
  }

  reset() {
    return this.setParams({ ...PARAM_DEFAULTS });
  }

  computeMetrics() {
    const p = this.params;
    const wallRatio = p.root_pa12_wall_mm / PARAM_DEFAULTS.root_pa12_wall_mm;
    const cheekRatio = p.cheek_thickness_mm / PARAM_DEFAULTS.cheek_thickness_mm;
    const lenRatio = p.tail_arc_length_mm / PARAM_DEFAULTS.tail_arc_length_mm;
    const stanceRatio = p.leg_stance_scale;
    const battDeltaMm = p.battery_center_x_mm - PARAM_DEFAULTS.battery_center_x_mm; // negative = further aft

    // Mass recalculation (g) anchored at 3,450.0 g SSOT
    const dMassWall = (p.root_pa12_wall_mm - 4.0) * 11.8;         // PA12-CF15 tail root housing
    const dMassCheek = (p.cheek_thickness_mm - 4.5) * 7.56;       // Twin 6061-T6 cheeks (2x 54x38 mm)
    const dMassTailLen = (lenRatio - 1.0) * 142.0;                // Hollow tail segments & harness
    const dMassLeg = (stanceRatio - 1.0) * 185.0;                 // 8x femur/tibia spars
    const totalMassG = BASELINE.mass_g + dMassWall + dMassCheek + dMassTailLen + dMassLeg;

    // Cantilever reach & J1 braking torque (scales ~L^1.75 with inertia + lever arm)
    const reachMm = BASELINE.reach_mm * lenRatio;
    const tailMassScale = 1.0 + (dMassWall + dMassTailLen) / 360.0;
    const torqueNm = BASELINE.torque_nm * Math.pow(lenRatio, 1.72) * clamp(tailMassScale, 0.72, 1.45);
    const sfTorque = BASELINE.torque_rated_nm / Math.max(torqueNm, 0.05);

    // Dual-load-path tail-root stiffness sharing (6061-T6 twin cheeks + PA12-CF15 4.0 mm wall)
    const kAl = cheekRatio;
    const kPa = Math.pow(wallRatio, 1.45) * 0.22;
    const kTotNorm = (kAl + kPa) / (1.0 + 0.22);
    const momentScale = torqueNm / BASELINE.torque_nm;

    // 6061-T6 cheek bending/bearing stress scales with M / (cheekRatio * stiffness share)
    const alStressMpa = BASELINE.al_stress_mpa * momentScale * (1.0 / Math.max(0.35, Math.pow(cheekRatio, 0.88) * Math.pow(kTotNorm, 0.25)));
    const sfAl = BASELINE.al_yield_mpa / Math.max(alStressMpa, 0.1);

    // PA12-CF15 root housing stress scales sharply when wall thins or cheek weakens
    const pa12StressMpa = BASELINE.pa12_stress_mpa * momentScale * (1.0 / Math.max(0.25, Math.pow(wallRatio, 1.65) * Math.pow(cheekRatio, 0.65)));
    const sfPa12 = BASELINE.pa12_yield_mpa / Math.max(pa12StressMpa, 0.1);
    const sfStruct = Math.min(sfAl, sfPa12);

    // Equivalent 280mm+ tip droop scales ~ M * L^2 / EI_eff
    const droopMm = BASELINE.droop_mm * momentScale * Math.pow(lenRatio, 1.35) / Math.max(0.30, kTotNorm);

    // Whole-body CoM stability margin (mm)
    // Stance widens support polygon (+195 mm per +1.0 stance scale); aft battery shifts CoM backward (+0.138 mm margin per mm aft)
    const comShiftFromBatt = -battDeltaMm * 0.145;
    const comShiftFromTail = -(lenRatio - 1.0) * 28.5;
    const marginFromStance = (stanceRatio - 1.0) * 145.0;
    const comMarginMm = BASELINE.com_margin_mm + comShiftFromBatt + comShiftFromTail + marginFromStance;

    const warnings = [];
    if (sfTorque < 2.0) warnings.push(`尾根扭矩 SF=${sfTorque.toFixed(2)} < 2.0`);
    if (sfStruct < 2.0) warnings.push(`尾根结构 SF=${sfStruct.toFixed(2)} < 2.0`);
    if (reachMm < 280.0) warnings.push(`尾刺前探 ${reachMm.toFixed(1)} mm < 280 mm`);
    if (comMarginMm < 25.0) warnings.push(`CoM 裕度 ${comMarginMm.toFixed(1)} mm < 25 mm`);

    return {
      total_mass_g: Number(totalMassG.toFixed(1)),
      delta_mass_g: Number((totalMassG - BASELINE.mass_g).toFixed(1)),
      reach_mm: Number(reachMm.toFixed(1)),
      torque_nm: Number(torqueNm.toFixed(2)),
      sf_torque: Number(sfTorque.toFixed(2)),
      al_stress_mpa: Number(alStressMpa.toFixed(2)),
      pa12_stress_mpa: Number(pa12StressMpa.toFixed(2)),
      sf_al: Number(sfAl.toFixed(2)),
      sf_pa12: Number(sfPa12.toFixed(2)),
      sf_struct: Number(sfStruct.toFixed(2)),
      droop_mm: Number(droopMm.toFixed(3)),
      com_margin_mm: Number(comMarginMm.toFixed(1)),
      all_pass: warnings.length === 0,
      warnings,
    };
  }

  applyToRig(rig, opts = {}) {
    if (!rig || !rig.loaded) return;
    const p = this.params;
    const wallRatio = p.root_pa12_wall_mm / PARAM_DEFAULTS.root_pa12_wall_mm;
    const cheekRatio = p.cheek_thickness_mm / PARAM_DEFAULTS.cheek_thickness_mm;
    const lenRatio = p.tail_arc_length_mm / PARAM_DEFAULTS.tail_arc_length_mm;

    // 1. Scale Tail Root Wall cross-section (rings 0 & 1) + Tail Arc Length along local Y chain
    const rootCrossScale = clamp(0.84 + 0.16 * wallRatio, 0.78, 1.24);
    for (let i = 0; i < rig.tail.rings.length; i++) {
      const ring = rig.tail.rings[i];
      if (!ring) continue;
      if (i === 0) {
        ring.scale.set(rootCrossScale, lenRatio, rootCrossScale);
      } else {
        // Compensate ring 0's inherited scale on ring 1 so distal rings scale cleanly in length only
        const invCross = i === 1 ? (1 / rootCrossScale) : 1.0;
        const lenLocal = i === 1 ? 1.0 : 1.0; // ring 0 Y-scale cascades cleanly through the whole 9-ring hierarchy!
        ring.scale.set(invCross, lenLocal, invCross);
      }
    }

    // 2. Scale visible 6061-T6 dual-ear clevis cheeks thickness & shaft span
    if (this._cheekMeshes.length === 2) {
      const invY = 1 / Math.max(0.5, lenRatio);
      const invX = 1 / Math.max(0.5, rootCrossScale);
      for (const m of this._cheekMeshes) {
        const s = m.userData.side || 1;
        m.scale.set(cheekRatio * invX, invY, invX);
        const halfInner = 27.5 * MM_TO_MODEL * rootCrossScale;
        const halfThick = 0.5 * p.cheek_thickness_mm * MM_TO_MODEL;
        m.position.x = s * (halfInner + halfThick) * invX;
      }
      if (this._shaftMesh) {
        const spanScale = (55 + 2 * p.cheek_thickness_mm + 4) / 68.0;
        this._shaftMesh.scale.set(spanScale * invX, invY, invX);
      }
    }

    // 3. Slide internal 3D 4S LiPo battery pack along longitudinal chassis rail (REP-103 X -> Three.js Z)
    if (this._batteryMeshRef) {
      const battZ = p.battery_center_x_mm * MM_TO_MODEL;
      this._batteryMeshRef.position.z = battZ;
      for (const bar of this._batteryBarsRef) bar.position.z = battZ;
    }

    // 4. Scale 8-leg stance width & re-solve 24-DoF grounded leg IK when stance parameter changes
    if (opts.reSolveLegs && opts.state) {
      const st = opts.state;
      const sc = p.leg_stance_scale;
      for (const lm of LEG_META) {
        const scaledStand = [lm.stand[0] * sc, 0, lm.stand[2] * (0.94 + 0.06 * sc)];
        const footW = bodyLocalToWorld(scaledStand, {
          ...st.wb, body_x: 0, body_y: 0, body_z: 0, pitch: 0, roll: 0, yaw_local: 0,
        });
        st.groundedFeetWorld[lm.id] = footW;
        const sol = solveLegIK(lm, worldToBodyLocal(footW, st.wb));
        st.joints[`${lm.id}_coxa_yaw`] = sol.coxa_yaw;
        st.joints[`${lm.id}_femur_pitch`] = sol.femur_pitch;
        st.joints[`${lm.id}_tibia_pitch`] = sol.tibia_pitch;
      }
    }
  }

  _syncUI() {
    const $ = (s) => document.querySelector(s);
    const p = this.params;
    const m = this.metrics;

    const setS = (id, v) => { const el = $(id); if (el) el.value = String(v); };
    const setT = (id, t, cls) => {
      const el = $(id);
      if (!el) return;
      el.textContent = t;
      if (cls !== undefined) el.className = 'tel-v' + (cls ? ` ${cls}` : '');
    };

    setS('#param-tail-wall', p.root_pa12_wall_mm);
    setS('#param-clevis-t', p.cheek_thickness_mm);
    setS('#param-tail-len', p.tail_arc_length_mm);
    setS('#param-leg-stance', p.leg_stance_scale);
    setS('#param-batt-x', p.battery_center_x_mm);

    if ($('#val-param-tail-wall')) $('#val-param-tail-wall').textContent = `${p.root_pa12_wall_mm.toFixed(1)} mm`;
    if ($('#val-param-clevis-t')) $('#val-param-clevis-t').textContent = `${p.cheek_thickness_mm.toFixed(1)} mm`;
    if ($('#val-param-tail-len')) $('#val-param-tail-len').textContent = `${p.tail_arc_length_mm.toFixed(0)} mm`;
    if ($('#val-param-leg-stance')) $('#val-param-leg-stance').textContent = `${p.leg_stance_scale.toFixed(2)}×`;
    if ($('#val-param-batt-x')) $('#val-param-batt-x').textContent = `${p.battery_center_x_mm.toFixed(0)} mm`;

    const dmSign = m.delta_mass_g >= 0 ? '+' : '';
    setT('#param-kpi-mass', `${m.total_mass_g.toFixed(1)} g (${dmSign}${m.delta_mass_g.toFixed(1)})`, Math.abs(m.delta_mass_g) > 120 ? 'amber' : 'accent');
    setT('#param-kpi-margin', `${m.com_margin_mm.toFixed(1)} mm`, m.com_margin_mm < 25 ? 'red' : m.com_margin_mm < 40 ? 'amber' : 'green');
    setT('#param-kpi-reach', `${m.reach_mm.toFixed(1)} mm`, m.reach_mm < 280 ? 'red' : 'cyan');
    setT('#param-kpi-sf-torque', `${m.sf_torque.toFixed(2)}× (${m.torque_nm} N·m)`, m.sf_torque < 2.0 ? 'red' : m.sf_torque < 2.5 ? 'amber' : 'green');
    setT('#param-kpi-sf-struct', `${m.sf_struct.toFixed(2)}× (${m.al_stress_mpa} MPa)`, m.sf_struct < 2.0 ? 'red' : 'green');
    setT('#param-kpi-droop', `${m.droop_mm.toFixed(3)} mm`, m.droop_mm > 2.0 ? 'amber' : '');

    const alertEl = $('#param-alert-box');
    if (alertEl) {
      alertEl.classList.toggle('hidden', m.all_pass);
      if (!m.all_pass) alertEl.textContent = `参数越界告警：${m.warnings.join(' · ')}`;
    }
    const badge = $('#param-status-badge');
    if (badge) {
      badge.textContent = m.all_pass ? '几何与力学全通过' : '安全边界预警';
      badge.className = m.all_pass ? 'badge ok' : 'badge err';
    }
  }

  getSummary() {
    return {
      source_script: 'mfg/cad/parametric_sk9_cad.py',
      params: this.getParams(),
      metrics: { ...this.metrics },
    };
  }
}
