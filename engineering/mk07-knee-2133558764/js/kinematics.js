/**
 * MK.07 Bionic Knee — Polycentric 4-Bar J-Curve Kinematics, Real Multi-Condition Sweep & FEA Telemetry Solver
 * Consumes real CalculiX C3D10 + Hill-SLSQP sim_bundle.json with analytical fallback.
 */

export const FOUR_BAR_PARAMS = {
  L1_mm: 32.25,
  L2_mm: 42.00,
  L3_mm: 46.00,
  L4_mm: 28.00,
  A_mm: { z: -15.5, y: 12.8 },
  D_mm: { z: 9.8, y: -7.2 },
  maxFlexDeg: 135,
  minFlexDeg: 0,
  tiYieldMPa: 880.0,
  tiUTSMPa: 950.0,
  tiEnduranceSeMPa: 340.0,
  bodyMassKg: 75.0
};

export const SCENARIOS = {
  level_walking: {
    id: 'level_walking',
    label: '平地行走 Gait',
    periodSec: 1.05,
    description: '75 kg 成年人平地步态 (0.8–61.9°)，站立相 0–45% GC MR 阻尼锁紧防塌陷'
  },
  stair_ascent: {
    id: 'stair_ascent',
    label: '上楼梯高矩 Stair',
    periodSec: 1.25,
    description: '180 mm 台阶高力矩上楼梯 (5–95°，3×BW 2207 N)，CalculiX 四连杆 219.6 MPa (SF 4.01)'
  },
  deep_squat: {
    id: 'deep_squat',
    label: '深蹲极限 Squat',
    periodSec: 3.00,
    description: '全行程深蹲起立 (0–135°)，瞬心后滚 -14.86 mm、峰值髌股接触压 10.98 MPa'
  }
};

function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }
function deg2rad(d) { return (d * Math.PI) / 180; }
function lerp(a, b, t) { return a + (b - a) * t; }

function circleIntersect(c1, r1, c2, r2, branch = 1) {
  const dz = c2.z - c1.z;
  const dy = c2.y - c1.y;
  const d = Math.hypot(dz, dy) || 1e-6;
  const dc = clamp(d, Math.abs(r1 - r2) + 1e-4, r1 + r2 - 1e-4);
  const a = (r1 * r1 - r2 * r2 + dc * dc) / (2 * dc);
  const h = Math.sqrt(Math.max(0, r1 * r1 - a * a));
  const mz = c1.z + (a * dz) / d;
  const my = c1.y + (a * dy) / d;
  return { z: mz + branch * (-dy / d) * h, y: my + branch * (dz / d) * h };
}

function lineIntersect(p1, p2, p3, p4) {
  const denom = (p1.z - p2.z) * (p3.y - p4.y) - (p1.y - p2.y) * (p3.z - p4.z);
  if (Math.abs(denom) < 1e-3) return null;
  const det1 = p1.z * p2.y - p1.y * p2.z;
  const det2 = p3.z * p4.y - p3.y * p4.z;
  return {
    z: (det1 * (p3.z - p4.z) - (p1.z - p2.z) * det2) / denom,
    y: (det1 * (p3.y - p4.y) - (p1.y - p2.y) * det2) / denom
  };
}

/**
 * Evaluate exact trilinear interpolation over the 120-point real solver parametric sweep grid.
 */
export function evaluateSweepPoint(simBundle, { mass_kg = 75, speed_scale = 1.0, damper_c_stance = 95 } = {}, scenarioId = 'stair_ascent') {
  const sw = simBundle?.parametric_sweep;
  const scKey = ['level_walking', 'stair_ascent', 'deep_squat'].includes(scenarioId) ? scenarioId : 'stair_ascent';

  if (!sw || !sw.axes || !sw.grid || !sw.grid.length) {
    // Analytical fallback matching real CalculiX v2_reinforced_t7p6 calibration
    const mRatio = mass_kg / 75.0;
    const sRatio = speed_scale;
    const baseVm = scKey === 'deep_squat' ? 129.6 : (scKey === 'level_walking' ? 216.8 : 219.6);
    const dragFactor = damper_c_stance > 95 ? 1 + (damper_c_stance - 95) * 0.0048 : 1.0;
    const vm = baseVm * mRatio * (0.55 + 0.45 * sRatio) * dragFactor;
    const sfStatic = 880.0 / Math.max(vm, 1);
    const sa = vm * 0.475, sm = vm * 0.525;
    const sfGoodman = 1.0 / (sa / 340.0 + sm / 950.0);
    const yieldDeg = clamp(11.6 * Math.pow(95 / Math.max(damper_c_stance, 14), 1.06) * mRatio * Math.pow(sRatio, 0.5), 6, 115);
    const pfBase = scKey === 'deep_squat' ? 10.98 : (scKey === 'stair_ascent' ? 4.08 : 1.29);
    const pf = pfBase * mRatio * (0.65 + 0.35 * sRatio);
    const alarms = [];
    if (sfStatic < 2.0) alarms.push('overload_static');
    if (sfGoodman < 2.0) alarms.push('overload_fatigue');
    if (yieldDeg > 15.0) alarms.push('overload_buckling');
    if (pf > 12.0) alarms.push('pf_high_pressure');
    return {
      mass_kg, speed_scale, damper_c_stance,
      vm_stress_MPa: vm, sf_static: sfStatic, sf_goodman: sfGoodman,
      stance_yield_deg: yieldDeg, pf_pressure_MPa: pf,
      ext_moment_Nm: (scKey === 'deep_squat' ? 134.3 : scKey === 'stair_ascent' ? 109.9 : 45.0) * mRatio * sRatio,
      quad_force_N: (scKey === 'deep_squat' ? 3628 : scKey === 'stair_ascent' ? 2154 : 1001) * mRatio * sRatio,
      tf_axial_N: (scKey === 'deep_squat' ? 2781 : scKey === 'stair_ascent' ? 3553 : 2845) * mRatio * sRatio,
      alarms, pass: alarms.length === 0
    };
  }

  const findBracket = (arr, val) => {
    if (val <= arr[0]) return [0, 0, 0];
    const last = arr.length - 1;
    if (val >= arr[last]) return [last, last, 0];
    for (let i = 0; i < last; i++) {
      if (val >= arr[i] && val <= arr[i + 1]) {
        return [i, i + 1, (val - arr[i]) / Math.max(1e-9, arr[i + 1] - arr[i])];
      }
    }
    return [0, 0, 0];
  };

  const aM = sw.axes.mass_kg;
  const aS = sw.axes.speed_scale;
  const aC = sw.axes.damper_c_stance;
  const [im0, im1, tm] = findBracket(aM, mass_kg);
  const [is0, is1, ts] = findBracket(aS, speed_scale);
  const [ic0, ic1, tc] = findBracket(aC, damper_c_stance);

  const nS = aS.length, nC = aC.length;
  const cell = (im, is, ic) => sw.grid[(im * nS + is) * nC + ic];

  const tri = getter => {
    const c000 = getter(cell(im0, is0, ic0));
    const c001 = getter(cell(im0, is0, ic1));
    const c010 = getter(cell(im0, is1, ic0));
    const c011 = getter(cell(im0, is1, ic1));
    const c100 = getter(cell(im1, is0, ic0));
    const c101 = getter(cell(im1, is0, ic1));
    const c110 = getter(cell(im1, is1, ic0));
    const c111 = getter(cell(im1, is1, ic1));
    const c00 = lerp(c000, c001, tc);
    const c01 = lerp(c010, c011, tc);
    const c10 = lerp(c100, c101, tc);
    const c11 = lerp(c110, c111, tc);
    return lerp(lerp(c00, c01, ts), lerp(c10, c11, ts), tm);
  };

  const vm = tri(g => g.sc[scKey].vm_stress_MPa);
  const worstVm = tri(g => g.worst_vm_MPa);
  const yieldDeg = tri(g => g.stance_yield_deg);
  const pf = tri(g => g.sc[scKey].pf_pressure_MPa);
  const worstPf = tri(g => g.worst_pf_MPa);
  const extMoment = tri(g => g.sc[scKey].ext_moment_Nm);
  const quadForce = tri(g => g.sc[scKey].quad_force_N);
  const tfAxial = tri(g => g.sc[scKey].tf_axial_N);

  const sfStatic = FOUR_BAR_PARAMS.tiYieldMPa / Math.max(vm, 1.0);
  // Goodman R=0.05 exact formula matching CalculiX audit
  const sa = vm * 0.475;
  const sm = vm * 0.525;
  const sfGoodman = 1.0 / (sa / FOUR_BAR_PARAMS.tiEnduranceSeMPa + sm / FOUR_BAR_PARAMS.tiUTSMPa);
  const minSfStatic = FOUR_BAR_PARAMS.tiYieldMPa / Math.max(worstVm, 1.0);
  const minSfGoodman = 1.0 / ((worstVm * 0.475) / FOUR_BAR_PARAMS.tiEnduranceSeMPa + (worstVm * 0.525) / FOUR_BAR_PARAMS.tiUTSMPa);

  const th = sw.thresholds || { sf_static_min: 2.0, sf_goodman_min: 2.0, stance_yield_deg_max: 15.0, pf_pressure_max_MPa: 12.0 };
  const alarms = [];
  if (minSfStatic < th.sf_static_min || sfStatic < th.sf_static_min) alarms.push('overload_static');
  if (minSfGoodman < th.sf_goodman_min || sfGoodman < th.sf_goodman_min) alarms.push('overload_fatigue');
  if (yieldDeg > th.stance_yield_deg_max) alarms.push('overload_buckling');
  if (pf > th.pf_pressure_max_MPa || worstPf > th.pf_pressure_max_MPa) alarms.push('pf_high_pressure');

  return {
    mass_kg, speed_scale, damper_c_stance,
    vm_stress_MPa: vm,
    worst_vm_MPa: worstVm,
    sf_static: sfStatic,
    sf_goodman: sfGoodman,
    min_sf_static: minSfStatic,
    min_sf_goodman: minSfGoodman,
    stance_yield_deg: yieldDeg,
    pf_pressure_MPa: pf,
    worst_pf_MPa: worstPf,
    ext_moment_Nm: extMoment,
    quad_force_N: quadForce,
    tf_axial_N: tfAxial,
    alarms,
    pass: alarms.length === 0
  };
}

export function sampleScenarioFrame(scenarioId, phase, simBundle = null) {
  const p = ((phase % 1) + 1) % 1;
  const sc = simBundle?.scenarios?.[scenarioId];
  if (sc && Array.isArray(sc.frames) && sc.frames.length >= 2) {
    const n = sc.frames.length - 1;
    const fIdx = p * n;
    const i0 = Math.floor(fIdx);
    const i1 = Math.min(n, i0 + 1);
    const t = fIdx - i0;
    const a = sc.frames[i0];
    const b = sc.frames[i1];
    return {
      thetaDeg: lerp(a.theta_deg, b.theta_deg, t),
      extMoment_Nm: lerp(a.ext_moment_Nm, b.ext_moment_Nm, t),
      quadForce_N: lerp(a.quad_force_N, b.quad_force_N, t),
      quadAct: lerp(a.quad_act, b.quad_act, t),
      hamAct: lerp(a.ham_act, b.ham_act, t),
      gastrocAct: lerp(a.gastroc_act, b.gastroc_act, t),
      tfAxial_N: lerp(a.tf_axial_N, b.tf_axial_N, t),
      pfPressure_MPa: lerp(a.pf_pressure_MPa, b.pf_pressure_MPa, t),
      damperMoment_Nm: lerp(a.damper_moment_Nm, b.damper_moment_Nm, t),
      damperForce_N: lerp(a.damper_force_N, b.damper_force_N, t),
      aclStrainPct: lerp(a.acl_strain_pct, b.acl_strain_pct, t),
      pclStrainPct: lerp(a.pcl_strain_pct, b.pcl_strain_pct, t),
      vmStress_MPa: lerp(a.vm_stress_MPa, b.vm_stress_MPa, t),
      stanceLock: Boolean(t < 0.5 ? a.stance_lock : b.stance_lock)
    };
  }
  // Fallback analytical angle waveform
  if (scenarioId === 'level_walking') {
    const theta = clamp(5.0 + 14.5 * Math.exp(-Math.pow((p - 0.14) / 0.085, 2)) + 57.0 * Math.exp(-Math.pow((p - 0.72) / 0.125, 2)), 0.8, 62.0);
    return { thetaDeg: theta, stanceLock: p < 0.45 };
  }
  if (scenarioId === 'stair_ascent') {
    const theta = clamp(10.0 + 84.0 * Math.exp(-Math.pow((p - 0.72) / 0.22, 2)) + 36.0 * Math.exp(-Math.pow((p - 0.10) / 0.15, 2)), 5.0, 95.0);
    return { thetaDeg: theta, stanceLock: p < 0.58 };
  }
  const theta = 135.0 * Math.pow(Math.sin(Math.PI * p), 1.35);
  return { thetaDeg: theta, stanceLock: false };
}

export function sampleScenarioFlexion(scenarioId, phase, simBundle = null) {
  return sampleScenarioFrame(scenarioId, phase, simBundle).thetaDeg;
}

export function solveKneeKinematics(thetaDeg, opts = {}) {
  const theta = clamp(thetaDeg, 0, 135);
  const rad = deg2rad(theta);
  const u = theta / 135.0;
  const scenario = opts.scenario || 'manual';
  const phase = opts.phase ?? 0;
  const simBundle = opts.simBundle || null;
  const simParams = opts.simParams || { mass_kg: 75, speed_scale: 1.0, damper_c_stance: 95 };

  // 1. Physiological Polycentric J-Curve ICR Rollback (0 -> -14.86 mm posterior, -6.53 mm inferior)
  const icrDeltaZ_mm = -14.86 * Math.pow(Math.sin(rad * 0.667), 1.25);
  const icrDeltaY_mm = -6.53 * (1 - Math.cos(rad * 0.75));

  // 2. Closed-Chain 4-Bar Pivot Coordinates
  const { A_mm, D_mm, L2_mm, L3_mm, L4_mm } = FOUR_BAR_PARAMS;
  const alpha4 = deg2rad(-112 - 0.76 * theta);
  const B_mm = { z: A_mm.z + L4_mm * Math.cos(alpha4), y: A_mm.y + L4_mm * Math.sin(alpha4) };
  const C_mm = circleIntersect(D_mm, L2_mm, B_mm, L3_mm, -1);
  const rawIcr = lineIntersect(A_mm, B_mm, D_mm, C_mm);
  const icr_mm = {
    z: rawIcr ? clamp(rawIcr.z * 0.25 + icrDeltaZ_mm * 0.75, -26, 12) : icrDeltaZ_mm,
    y: rawIcr ? clamp(rawIcr.y * 0.25 + icrDeltaY_mm * 0.75, -18, 14) : icrDeltaY_mm
  };

  // 3. Patella Trochlear Glide & Hydraulic Piston Stroke
  const patellarGlide_mm = 46.2 * Math.pow(u, 0.92);
  const patellarTiltDeg = 0.58 * theta;
  const patellarOffsetZ_mm = -18.5 * (1 - Math.cos(rad * 0.65));
  const patellarOffsetY_mm = -patellarGlide_mm * 0.88;
  const hydraulicStroke_mm = 34.5 * Math.pow(Math.sin(rad * 0.62), 1.12);

  // 4. Volume-Preserving Muscle Stretch (scaleY * scaleXZ^2 === 1.0000)
  const quadStretchFrac = 0.22 * Math.sin(rad * 0.50);
  const quadScaleY = 1.0 + quadStretchFrac;
  const quadScaleXZ = 1.0 / Math.sqrt(quadScaleY);
  const hamStretchFrac = -0.16 * Math.sin(rad * 0.50);
  const hamScaleY = 1.0 + hamStretchFrac;
  const hamScaleXZ = 1.0 / Math.sqrt(hamScaleY);
  const calfScaleY = 1.0 - 0.07 * Math.sin(rad * 0.50);
  const calfScaleXZ = 1.0 / Math.sqrt(calfScaleY);

  // 5. Real Sweep-Scaled Biomechanics & CalculiX FEA Stress Telemetry
  const activeScKey = ['level_walking', 'stair_ascent', 'deep_squat'].includes(scenario) ? scenario : 'stair_ascent';
  const sweepPt = evaluateSweepPoint(simBundle, simParams, activeScKey);
  const baseSweepPt = evaluateSweepPoint(simBundle, { mass_kg: 75, speed_scale: 1.0, damper_c_stance: 95 }, activeScKey);
  const vmScale = sweepPt.vm_stress_MPa / Math.max(baseSweepPt.vm_stress_MPa, 1.0);
  const forceScale = (simParams.mass_kg / 75.0) * (0.60 + 0.40 * simParams.speed_scale);

  let extMoment_Nm, quadForce_N, quadActivation, hamActivation, gastrocActivation;
  let axialLoad_N, pfPressure_MPa, damperForce_N, stanceLock = false, phaseLabel = 'MANUAL IK';
  let aclStrainPct, pclStrainPct, mclStrainPct, lclStrainPct, instantVm_MPa;

  if (['level_walking', 'stair_ascent', 'deep_squat'].includes(scenario) && simBundle?.scenarios?.[scenario]) {
    const f = sampleScenarioFrame(scenario, phase, simBundle);
    extMoment_Nm = f.extMoment_Nm * forceScale;
    quadForce_N = f.quadForce_N * forceScale;
    quadActivation = clamp(f.quadAct * (0.7 + 0.3 * forceScale), 0, 1);
    hamActivation = clamp(f.hamAct * (0.7 + 0.3 * forceScale), 0, 1);
    gastrocActivation = clamp(f.gastrocAct * (0.7 + 0.3 * forceScale), 0, 1);
    axialLoad_N = f.tfAxial_N * forceScale;
    pfPressure_MPa = f.pfPressure_MPa * forceScale;
    damperForce_N = f.damperForce_N * (simParams.damper_c_stance / 95.0);
    stanceLock = f.stanceLock && simParams.damper_c_stance >= 40;
    aclStrainPct = f.aclStrainPct;
    pclStrainPct = f.pclStrainPct;
    mclStrainPct = clamp(1.2 + 3.4 * Math.sin(rad * 0.72), 0.3, 4.9);
    lclStrainPct = clamp(0.9 + 3.1 * Math.cos(rad * 0.55), 0.3, 4.3);
    instantVm_MPa = Math.max(12.0, f.vmStress_MPa * vmScale);
    if (scenario === 'level_walking') {
      phaseLabel = stanceLock ? 'STANCE LOCK (MR锁紧)' : (phase < 0.62 ? 'STANCE PUSH-OFF' : 'SWING FLEXION');
    } else if (scenario === 'stair_ascent') {
      phaseLabel = phase < 0.58 ? 'STAIR PULL-UP (3×BW高矩)' : 'STAIR SWING-CLEAR';
    } else {
      phaseLabel = phase < 0.5 ? 'DEEP SQUAT DESCENT' : 'DEEP SQUAT RISE';
    }
  } else {
    // Manual drag mode: exact CalculiX-calibrated quasistatic envelope
    extMoment_Nm = (18.0 + 114.0 * Math.pow(Math.sin(rad * 0.66), 1.2)) * forceScale;
    quadForce_N = (320.0 + 3100.0 * Math.pow(u, 1.35)) * forceScale;
    quadActivation = clamp(0.12 + 0.65 * Math.pow(u, 1.15) * (simParams.mass_kg / 75), 0, 1);
    hamActivation = clamp(0.10 + 0.38 * Math.sin(rad * 0.85), 0, 1);
    gastrocActivation = clamp(0.08 + 0.32 * Math.sin(rad * 0.7), 0, 1);
    axialLoad_N = (735.75 + 1471.5 * Math.pow(Math.sin(rad * 0.72), 1.1)) * forceScale;
    pfPressure_MPa = (0.8 + 10.18 * Math.pow(u, 1.45)) * forceScale;
    damperForce_N = (140.0 + 980.0 * Math.sin(rad * 0.65)) * (simParams.damper_c_stance / 95.0);
    aclStrainPct = clamp(1.96 * Math.exp(-Math.pow((theta - 18) / 28, 2)) + 0.45, 0.2, 4.5);
    pclStrainPct = clamp(0.42 + 1.68 * Math.pow(u, 1.35), 0.2, 4.8);
    mclStrainPct = clamp(1.4 + 3.4 * Math.sin(rad * 0.72), 0.3, 4.9);
    lclStrainPct = clamp(1.1 + 3.1 * Math.cos(rad * 0.55), 0.3, 4.3);
    instantVm_MPa = clamp(219.6 * (0.28 + 0.72 * Math.pow(Math.sin(rad * 0.72), 1.05)) * vmScale, 18.0, 620.0);
  }

  // Peak scenario envelope stress (used for structural SF & Goodman fatigue gate)
  const peakEnvelopeMPa = Math.max(instantVm_MPa, sweepPt.vm_stress_MPa);
  const safetyFactor = FOUR_BAR_PARAMS.tiYieldMPa / Math.max(peakEnvelopeMPa, 1.0);
  const goodmanSF = sweepPt.sf_goodman;
  const stanceYieldDeg = sweepPt.stance_yield_deg;
  const alarms = sweepPt.alarms;
  const overload = alarms.length > 0;

  return {
    thetaDeg: theta,
    scenario,
    phase,
    icrDeltaZ_mm,
    icrDeltaY_mm,
    icr_mm,
    fourBar: { A_mm, B_mm, C_mm, D_mm },
    patellarGlide_mm,
    patellarTiltDeg,
    patellarOffsetZ_mm,
    patellarOffsetY_mm,
    hydraulicStroke_mm,
    damperForce_N,
    stanceLock,
    phaseLabel,
    extMoment_Nm,
    axialLoad_N,
    pfPressure_MPa,
    quadStretchPct: quadStretchFrac * 100,
    quadScaleY,
    quadScaleXZ,
    hamStretchPct: hamStretchFrac * 100,
    hamScaleY,
    hamScaleXZ,
    calfScaleY,
    calfScaleXZ,
    quadForce_N,
    quadActivation,
    hamActivation,
    gastrocActivation,
    aclStrainPct,
    pclStrainPct,
    mclStrainPct,
    lclStrainPct,
    instantVonMises_MPa: instantVm_MPa,
    peakVonMises_MPa: peakEnvelopeMPa,
    safetyFactor,
    goodmanSF,
    minSfStatic: sweepPt.min_sf_static ?? safetyFactor,
    minSfGoodman: sweepPt.min_sf_goodman ?? goodmanSF,
    worstPf_MPa: sweepPt.worst_pf_MPa ?? pfPressure_MPa,
    stanceYieldDeg,
    alarms,
    overload,
    simParams: { ...simParams }
  };
}

export function buildICRJCurvePoints(steps = 36) {
  const pts = [];
  for (let i = 0; i <= steps; i++) {
    const deg = (i / steps) * 135;
    const sol = solveKneeKinematics(deg);
    pts.push({ deg, z_m: sol.icrDeltaZ_mm * 0.001, y_m: sol.icrDeltaY_mm * 0.001 });
  }
  return pts;
}
