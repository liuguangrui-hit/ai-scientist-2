// Cantus Engineering SK-9 Deathstalker — Unified 38-DoF Kinematics, IK, CoM & Torque Engine
// Pure ESM module (zero DOM dependency; runnable in browser and Node.js).
// Physical scale: 1 Three.js model_unit = 0.085 m (85 mm).
// Coordinate mapping: Three.js (+X left, +Y up, +Z forward) <-> REP-103 (+X forward, +Y left, +Z up).

export const MODEL_TO_M = 0.085;
export const M_TO_MODEL = 1 / MODEL_TO_M;
export const MODEL_TO_MM = 85.0;
export const MM_TO_MODEL = 1 / MODEL_TO_MM;
export const DEG = Math.PI / 180;
export const RAD = 180 / Math.PI;
export const GRAVITY = 9.81;

export const LEG_NAMES = ['l1', 'l2', 'l3', 'l4', 'r1', 'r2', 'r3', 'r4'];
export const LEG_META = [
  { id: 'l1', side: 1,  idx: 0, hip: [ 0.845, 0.91,  0.560], stand: [ 2.62, 0,  0.66] },
  { id: 'l2', side: 1,  idx: 1, hip: [ 0.845, 0.91, -0.135], stand: [ 2.73, 0, -0.19] },
  { id: 'l3', side: 1,  idx: 2, hip: [ 0.845, 0.91, -0.830], stand: [ 2.72, 0, -1.03] },
  { id: 'l4', side: 1,  idx: 3, hip: [ 0.845, 0.91, -1.525], stand: [ 2.54, 0, -1.91] },
  { id: 'r1', side: -1, idx: 0, hip: [-0.845, 0.91,  0.560], stand: [-2.62, 0,  0.66] },
  { id: 'r2', side: -1, idx: 1, hip: [-0.845, 0.91, -0.135], stand: [-2.73, 0, -0.19] },
  { id: 'r3', side: -1, idx: 2, hip: [-0.845, 0.91, -0.830], stand: [-2.72, 0, -1.03] },
  { id: 'r4', side: -1, idx: 3, hip: [-0.845, 0.91, -1.525], stand: [-2.54, 0, -1.91] },
];

export const LEG_COXA = 0.23;
export const LEG_A = 1.34;
export const LEG_B = 1.67;
export const LEG_C = 0.525;
export const LEG_FOOT_PITCH = -78 * DEG;

export const PINCER_META = {
  left:  { side: 1,  mount: [ 0.485, 0.785, 1.54], brachiumLen: 1.195, tipLocal: [1.90, 0.032, 0] },
  right: { side: -1, mount: [-0.485, 0.785, 1.54], brachiumLen: 1.195, tipLocal: [1.90, 0.032, 0] },
};

export const TAIL_MOUNT = [0, 1.02, -2.01];
export const TAIL_LENS = [0.528, 0.514, 0.478, 0.475, 0.472, 0.446, 0.434, 0.415, 0.390];
export const TAIL_TELSON_OFFSET = [0, 0.185, 0];
export const TAIL_ACULEUS_OFFSET = [0, 0.361, -0.044];
export const TAIL_TIP_LOCAL = [0, 0.583, -0.60];

export const TAIL_STANDING_DEG = [-44, 35, 27, 38, 44, -6];

// Verified collision-free joint limits (synced with BVH audit)
export const JOINT_LIMITS = {
  leg_coxa_yaw:    [-30 * DEG,  30 * DEG],
  leg_femur_pitch: [-18 * DEG,  78 * DEG],
  leg_tibia_pitch: [-142 * DEG, -42 * DEG],

  left_pedipalp_yaw:   [-80 * DEG, -18 * DEG],
  right_pedipalp_yaw:  [-162 * DEG, -100 * DEG],
  brachium_pitch:      [-16 * DEG,  38 * DEG],
  left_wrist_yaw:      [-46 * DEG,  46 * DEG],
  right_wrist_yaw:     [-46 * DEG,  46 * DEG],
  chela_grip:          [  0 * DEG,  28 * DEG],

  tail_j1_pitch: [-56 * DEG, -19 * DEG],
  tail_j2_pitch: [ -4 * DEG,  42 * DEG],
  tail_j3_pitch: [ -4 * DEG,  60 * DEG],
  tail_j4_pitch: [ -4 * DEG,  58 * DEG],
  tail_j5_pitch: [ -4 * DEG,  60 * DEG],
  tail_j6_pitch: [-30 * DEG,  30 * DEG],
  tail_base_yaw: [-24 * DEG,  24 * DEG],
};

// Component mass budget (kg) — 3.450 kg SSOT engineering build (Iter 1 optimized)
export const MASS_BUDGET = {
  chassis: 1.65,        // 1.02 kg chassis+electronics + 0.48 kg 4S LiPo (@X=-0.125m) + 0.15 kg 6061-T6 ballast (@X=-0.150m)
  chassisComLocal: [0, 0.88, -0.96],
  legEach: 0.125,       // 8 * 0.125 = 1.000 kg
  pincerEach: 0.22,     // 2 * 0.220 = 0.440 kg
  tailSegments: [0.105, 0.036, 0.036, 0.029, 0.029, 0.024, 0.024, 0.020, 0.020, 0.037], // 0.360 kg total
  tailJ1RatedTorqueNm: 6.8,
  maxPincerForceN: 5.0,
};

export function clamp(v, lo, hi) {
  return v < lo ? lo : v > hi ? hi : v;
}

export function smoothstep(t) {
  const u = clamp(t, 0, 1);
  return u * u * (3 - 2 * u);
}

export function v3Add(a, b) { return [a[0] + b[0], a[1] + b[1], a[2] + b[2]]; }
export function v3Sub(a, b) { return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; }
export function v3Scale(a, s) { return [a[0] * s, a[1] * s, a[2] * s]; }
export function v3Dist(a, b) { return Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]); }

export function rotX(v, a) {
  const c = Math.cos(a), s = Math.sin(a);
  return [v[0], v[1] * c - v[2] * s, v[1] * s + v[2] * c];
}
export function rotY(v, a) {
  const c = Math.cos(a), s = Math.sin(a);
  return [v[0] * c + v[2] * s, v[1], -v[0] * s + v[2] * c];
}
export function rotZ(v, a) {
  const c = Math.cos(a), s = Math.sin(a);
  return [v[0] * c - v[1] * s, v[0] * s + v[1] * c, v[2]];
}

export function bodyLocalToWorld(pLocal, wb) {
  let v = rotX(pLocal, wb.pitch || 0);
  v = rotZ(v, wb.roll || 0);
  v = rotY(v, wb.yaw_local || 0);
  v = [v[0] + (wb.body_x || 0), v[1] + (wb.body_y || 0), v[2] + (wb.body_z || 0)];
  v = rotY(v, wb.root_yaw || 0);
  return [v[0] + (wb.root_x || 0), v[1] + (wb.root_y || 0), v[2] + (wb.root_z || 0)];
}

export function worldToBodyLocal(pWorld, wb) {
  let v = [pWorld[0] - (wb.root_x || 0), pWorld[1] - (wb.root_y || 0), pWorld[2] - (wb.root_z || 0)];
  v = rotY(v, -(wb.root_yaw || 0));
  v = [v[0] - (wb.body_x || 0), v[1] - (wb.body_y || 0), v[2] - (wb.body_z || 0)];
  v = rotY(v, -(wb.yaw_local || 0));
  v = rotZ(v, -(wb.roll || 0));
  v = rotX(v, -(wb.pitch || 0));
  return v;
}

export function threeToRep103Meters(pThree) {
  return [pThree[2] * MODEL_TO_M, pThree[0] * MODEL_TO_M, pThree[1] * MODEL_TO_M];
}

export function rep103MetersToThree(pRep) {
  return [pRep[1] * M_TO_MODEL, pRep[2] * M_TO_MODEL, pRep[0] * M_TO_MODEL];
}

// --- 1. Analytical 3-DoF Leg IK + Coupled Tarsus ---
export function solveLegIK(legMeta, targetBodyLocal) {
  const [hx, hy, hz] = legMeta.hip;
  const [tx, ty, tz] = targetBodyLocal;
  const dx = tx - hx;
  const dz = tz - hz;

  let relYaw;
  if (legMeta.side > 0) {
    relYaw = -Math.atan2(dz, Math.max(0.25, dx));
  } else {
    relYaw = Math.atan2(dz, Math.max(0.25, -dx));
  }
  relYaw = clamp(relYaw, JOINT_LIMITS.leg_coxa_yaw[0], JOINT_LIMITS.leg_coxa_yaw[1]);

  const horiz = Math.hypot(dx, dz);
  const h = Math.max(0.15, horiz - LEG_COXA - LEG_C * Math.cos(LEG_FOOT_PITCH));
  const v = ty - hy - LEG_C * Math.sin(LEG_FOOT_PITCH);
  const rMin = Math.abs(LEG_A - LEG_B) + 0.08;
  const rMax = LEG_A + LEG_B - 0.04;
  const r = clamp(Math.hypot(h, v), rMin, rMax);

  const cosAlpha = clamp((LEG_A * LEG_A + r * r - LEG_B * LEG_B) / (2 * LEG_A * r), -1, 1);
  const cosBeta = clamp((r * r - LEG_A * LEG_A - LEG_B * LEG_B) / (2 * LEG_A * LEG_B), -1, 1);

  let femur = Math.atan2(v, h) + Math.acos(cosAlpha);
  let tibia = -Math.acos(cosBeta);

  femur = clamp(femur, JOINT_LIMITS.leg_femur_pitch[0], JOINT_LIMITS.leg_femur_pitch[1]);
  tibia = clamp(tibia, JOINT_LIMITS.leg_tibia_pitch[0], JOINT_LIMITS.leg_tibia_pitch[1]);
  const tarsus = LEG_FOOT_PITCH - femur - tibia;

  return { coxa_yaw: relYaw, femur_pitch: femur, tibia_pitch: tibia, tarsus_pitch: tarsus };
}

export function legCoxaToGlbRotY(side, relYaw) {
  return side > 0 ? relYaw : Math.PI + relYaw;
}

export function computeLegFK(legMeta, coxaYaw, femurPitch, tibiaPitch) {
  const ry = legCoxaToGlbRotY(legMeta.side, coxaYaw);
  const tarsusPitch = LEG_FOOT_PITCH - femurPitch - tibiaPitch;
  const hip = legMeta.hip;

  const pFemurLocal = [LEG_COXA, 0, 0];
  const pTibiaLocal = [
    LEG_COXA + LEG_A * Math.cos(femurPitch),
    LEG_A * Math.sin(femurPitch),
    0,
  ];
  const a2 = femurPitch + tibiaPitch;
  const pTarsusLocal = [
    pTibiaLocal[0] + LEG_B * Math.cos(a2),
    pTibiaLocal[1] + LEG_B * Math.sin(a2),
    0,
  ];
  const a3 = a2 + tarsusPitch;
  const pTipLocal = [
    pTarsusLocal[0] + LEG_C * Math.cos(a3),
    pTarsusLocal[1] + LEG_C * Math.sin(a3),
    0,
  ];

  return {
    hip: [...hip],
    femur: v3Add(hip, rotY(pFemurLocal, ry)),
    tibia: v3Add(hip, rotY(pTibiaLocal, ry)),
    tarsus: v3Add(hip, rotY(pTarsusLocal, ry)),
    tip: v3Add(hip, rotY(pTipLocal, ry)),
  };
}

// --- 2. Pincer 4-DoF FK & Damped Least Squares IK ---
export function computePincerFK(sideKey, pedYaw, braPitch, wristYaw) {
  const meta = PINCER_META[sideKey];
  const wristOffset = rotY(rotZ([meta.brachiumLen, 0, 0], braPitch), pedYaw);
  const wrist = v3Add(meta.mount, wristOffset);

  let tipOff = rotY(meta.tipLocal, wristYaw);
  tipOff = rotZ(tipOff, braPitch);
  tipOff = rotY(tipOff, pedYaw);
  const tip = v3Add(wrist, tipOff);

  let palmOff = rotY([0.385, 0.006, 0], wristYaw);
  palmOff = rotZ(palmOff, braPitch);
  palmOff = rotY(palmOff, pedYaw);
  const jawBase = v3Add(wrist, palmOff);

  return { shoulder: [...meta.mount], wrist, jawBase, tip };
}

export function solvePincerIK(sideKey, targetBodyLocal, initAngles) {
  const pedLimits = sideKey === 'left' ? JOINT_LIMITS.left_pedipalp_yaw : JOINT_LIMITS.right_pedipalp_yaw;
  const wristLimits = sideKey === 'left' ? JOINT_LIMITS.left_wrist_yaw : JOINT_LIMITS.right_wrist_yaw;
  const braLimits = JOINT_LIMITS.brachium_pitch;

  const q = [
    clamp(initAngles.pedipalp_yaw, pedLimits[0], pedLimits[1]),
    clamp(initAngles.brachium_pitch, braLimits[0], braLimits[1]),
    clamp(initAngles.wrist_yaw, wristLimits[0], wristLimits[1]),
  ];
  const limits = [pedLimits, braLimits, wristLimits];
  const eps = 1e-4;
  const lambda2 = 0.04;

  for (let iter = 0; iter < 18; iter++) {
    const cur = computePincerFK(sideKey, q[0], q[1], q[2]).tip;
    const err = v3Sub(targetBodyLocal, cur);
    const errNorm = Math.hypot(err[0], err[1], err[2]);
    if (errNorm < 1e-4) break;

    const J = [[0, 0, 0], [0, 0, 0], [0, 0, 0]];
    for (let j = 0; j < 3; j++) {
      const q2 = [...q];
      q2[j] += eps;
      const p2 = computePincerFK(sideKey, q2[0], q2[1], q2[2]).tip;
      J[0][j] = (p2[0] - cur[0]) / eps;
      J[1][j] = (p2[1] - cur[1]) / eps;
      J[2][j] = (p2[2] - cur[2]) / eps;
    }

    const A = [[0, 0, 0], [0, 0, 0], [0, 0, 0]];
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 3; c++) {
        A[r][c] = J[r][0] * J[c][0] + J[r][1] * J[c][1] + J[r][2] * J[c][2] + (r === c ? lambda2 : 0);
      }
    }
    const y = solve3x3(A, err);
    const stepScale = errNorm > 0.6 ? 0.6 / errNorm : 1.0;
    for (let j = 0; j < 3; j++) {
      const dq = (J[0][j] * y[0] + J[1][j] * y[1] + J[2][j] * y[2]) * stepScale;
      q[j] = clamp(q[j] + clamp(dq, -0.35, 0.35), limits[j][0], limits[j][1]);
    }
  }

  return { pedipalp_yaw: q[0], brachium_pitch: q[1], wrist_yaw: q[2] };
}

// --- 3. 6-DoF Cantilever Tail (9 visual rings + Telson + Aculeus) FK & DLS IK ---
export function tail6ToVisualAngles(j) {
  return {
    rings: [
      j[0],
      0.5 * j[1], 0.5 * j[1],
      0.5 * j[2], 0.5 * j[2],
      0.5 * j[3], 0.5 * j[3],
      0.5 * j[4], 0.5 * j[4],
    ],
    telson: 0.65 * j[5],
    aculeus: 0.35 * j[5],
  };
}

export function computeTailFK(tail6, baseYaw = 0) {
  const vis = tail6ToVisualAngles(tail6);
  let cumPitch = 0;
  let py = 0, pz = 0;
  const joints = [];
  const segComs = [];

  const toBody = (yPlane, zPlane) => {
    const r = rotY([0, yPlane, zPlane], baseYaw);
    return [TAIL_MOUNT[0] + r[0], TAIL_MOUNT[1] + r[1], TAIL_MOUNT[2] + r[2]];
  };

  for (let i = 0; i < 9; i++) {
    joints.push(toBody(py, pz));
    cumPitch += vis.rings[i];
    const dy = TAIL_LENS[i] * Math.cos(cumPitch);
    const dz = TAIL_LENS[i] * Math.sin(cumPitch);
    segComs.push(toBody(py + 0.5 * dy, pz + 0.5 * dz));
    py += dy;
    pz += dz;
  }

  const telsonPos = toBody(py, pz);
  joints.push(telsonPos);
  cumPitch += vis.telson;
  const acOffY = TAIL_TELSON_OFFSET[1] + TAIL_ACULEUS_OFFSET[1];
  const acOffZ = TAIL_TELSON_OFFSET[2] + TAIL_ACULEUS_OFFSET[2];
  const acDy = acOffY * Math.cos(cumPitch) - acOffZ * Math.sin(cumPitch);
  const acDz = acOffY * Math.sin(cumPitch) + acOffZ * Math.cos(cumPitch);
  const aculeusPos = toBody(py + acDy, pz + acDz);
  joints.push(aculeusPos);

  const tipPitch = cumPitch + vis.aculeus;
  const tDy = TAIL_TIP_LOCAL[1] * Math.cos(tipPitch) - TAIL_TIP_LOCAL[2] * Math.sin(tipPitch);
  const tDz = TAIL_TIP_LOCAL[1] * Math.sin(tipPitch) + TAIL_TIP_LOCAL[2] * Math.cos(tipPitch);
  const tipPos = toBody(py + acDy + tDy, pz + acDz + tDz);
  joints.push(tipPos);

  segComs.push(toBody(py + 0.7 * acDy, pz + 0.7 * acDz));

  return { joints, segComs, tip: tipPos, telson: telsonPos, aculeus: aculeusPos, cumPitch: tipPitch };
}

export function solveTailIK(targetBodyLocal, initTail6, initBaseYaw = 0, opts = {}) {
  const maxIter = opts.maxIter ?? 20;
  const allowYaw = opts.allowYaw !== false;
  const preferPitch = opts.preferTail6 || TAIL_STANDING_DEG.map(d => d * DEG);
  const limits = [
    JOINT_LIMITS.tail_j1_pitch,
    JOINT_LIMITS.tail_j2_pitch,
    JOINT_LIMITS.tail_j3_pitch,
    JOINT_LIMITS.tail_j4_pitch,
    JOINT_LIMITS.tail_j5_pitch,
    JOINT_LIMITS.tail_j6_pitch,
  ];

  const tgt = [...targetBodyLocal];
  if (tgt[2] > -1.85 && tgt[2] < 1.95 && Math.abs(tgt[0]) < 1.05) {
    tgt[1] = Math.max(tgt[1], 1.82);
  }
  tgt[1] = Math.max(tgt[1], 0.35);

  const q = initTail6.map((v, i) => clamp(v, limits[i][0], limits[i][1]));
  let baseYaw = allowYaw ? clamp(initBaseYaw, JOINT_LIMITS.tail_base_yaw[0], JOINT_LIMITS.tail_base_yaw[1]) : 0;

  const nVars = allowYaw ? 7 : 6;
  const eps = 1e-4;
  const lambda2 = opts.damping ?? 0.035;
  const nullGain = opts.nullGain ?? 0.025;

  for (let iter = 0; iter < maxIter; iter++) {
    const fk = computeTailFK(q, baseYaw);
    const err = v3Sub(tgt, fk.tip);
    const errNorm = Math.hypot(err[0], err[1], err[2]);
    if (errNorm < 2e-4) break;

    const J = [[], [], []];
    for (let j = 0; j < nVars; j++) {
      let fk2;
      if (j < 6) {
        const q2 = [...q];
        q2[j] += eps;
        fk2 = computeTailFK(q2, baseYaw);
      } else {
        fk2 = computeTailFK(q, baseYaw + eps);
      }
      J[0][j] = (fk2.tip[0] - fk.tip[0]) / eps;
      J[1][j] = (fk2.tip[1] - fk.tip[1]) / eps;
      J[2][j] = (fk2.tip[2] - fk.tip[2]) / eps;
    }

    const A = [[0, 0, 0], [0, 0, 0], [0, 0, 0]];
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 3; c++) {
        let s = r === c ? lambda2 : 0;
        for (let j = 0; j < nVars; j++) s += J[r][j] * J[c][j];
        A[r][c] = s;
      }
    }
    const y = solve3x3(A, err);
    const stepScale = errNorm > 0.8 ? 0.8 / errNorm : 1.0;

    const dq = new Array(nVars);
    for (let j = 0; j < nVars; j++) {
      dq[j] = (J[0][j] * y[0] + J[1][j] * y[1] + J[2][j] * y[2]) * stepScale;
    }

    if (nullGain > 0 && iter < maxIter - 3) {
      const prefGrad = new Array(nVars).fill(0);
      for (let j = 0; j < 6; j++) prefGrad[j] = (preferPitch[j] - q[j]) * nullGain;
      if (nVars === 7) prefGrad[6] = -baseYaw * (nullGain * 0.4);
      const jp = [0, 0, 0];
      for (let r = 0; r < 3; r++) {
        for (let j = 0; j < nVars; j++) jp[r] += J[r][j] * prefGrad[j];
      }
      const yp = solve3x3(A, jp);
      for (let j = 0; j < nVars; j++) {
        const proj = J[0][j] * yp[0] + J[1][j] * yp[1] + J[2][j] * yp[2];
        dq[j] += prefGrad[j] - proj;
      }
    }

    for (let j = 0; j < 6; j++) {
      q[j] = clamp(q[j] + clamp(dq[j], -0.28, 0.28), limits[j][0], limits[j][1]);
    }
    if (allowYaw) {
      baseYaw = clamp(baseYaw + clamp(dq[6], -0.22, 0.22), JOINT_LIMITS.tail_base_yaw[0], JOINT_LIMITS.tail_base_yaw[1]);
    }
  }

  const finalFK = computeTailFK(q, baseYaw);
  return {
    tail6: q,
    baseYaw,
    tip: finalFK.tip,
    errorModel: v3Dist(tgt, finalFK.tip),
    errorMm: v3Dist(tgt, finalFK.tip) * MODEL_TO_MM,
  };
}

function solve3x3(A, b) {
  const M = [
    [A[0][0], A[0][1], A[0][2], b[0]],
    [A[1][0], A[1][1], A[1][2], b[1]],
    [A[2][0], A[2][1], A[2][2], b[2]],
  ];
  for (let col = 0; col < 3; col++) {
    let piv = col;
    for (let r = col + 1; r < 3; r++) {
      if (Math.abs(M[r][col]) > Math.abs(M[piv][col])) piv = r;
    }
    if (piv !== col) [M[col], M[piv]] = [M[piv], M[col]];
    const diag = M[col][col];
    if (Math.abs(diag) < 1e-10) continue;
    for (let r = col + 1; r < 3; r++) {
      const f = M[r][col] / diag;
      for (let c = col; c < 4; c++) M[r][c] -= f * M[col][c];
    }
  }
  const x = [0, 0, 0];
  for (let r = 2; r >= 0; r--) {
    let s = M[r][3];
    for (let c = r + 1; c < 3; c++) s -= M[r][c] * x[c];
    x[r] = Math.abs(M[r][r]) > 1e-10 ? s / M[r][r] : 0;
  }
  return x;
}

// --- 4. Whole-Body 38-DoF State Factory & Standing Baseline ---
export function createStandingJoints() {
  const j = {};
  for (const lm of LEG_META) {
    const sol = solveLegIK(lm, lm.stand);
    j[`${lm.id}_coxa_yaw`] = sol.coxa_yaw;
    j[`${lm.id}_femur_pitch`] = sol.femur_pitch;
    j[`${lm.id}_tibia_pitch`] = sol.tibia_pitch;
  }
  j.left_pedipalp_yaw = -44 * DEG;
  j.left_brachium_pitch = 0.092;
  j.left_wrist_yaw = 32 * DEG;
  j.left_chela_grip = 4 * DEG;

  j.right_pedipalp_yaw = -136 * DEG;
  j.right_brachium_pitch = 0.092;
  j.right_wrist_yaw = -32 * DEG;
  j.right_chela_grip = 4 * DEG;

  for (let k = 0; k < 6; k++) {
    j[`tail_j${k + 1}_pitch`] = TAIL_STANDING_DEG[k] * DEG;
  }
  return j;
}

export function getJointNames38() {
  const names = [];
  for (const id of LEG_NAMES) {
    names.push(`${id}_coxa_yaw`, `${id}_femur_pitch`, `${id}_tibia_pitch`);
  }
  names.push(
    'left_pedipalp_yaw', 'left_brachium_pitch', 'left_wrist_yaw', 'left_chela_grip',
    'right_pedipalp_yaw', 'right_brachium_pitch', 'right_wrist_yaw', 'right_chela_grip',
    'tail_j1_pitch', 'tail_j2_pitch', 'tail_j3_pitch', 'tail_j4_pitch', 'tail_j5_pitch', 'tail_j6_pitch'
  );
  return names;
}

export function createNeutralWholeBody() {
  return {
    root_x: 0, root_y: 0, root_z: 0, root_yaw: 0,
    body_x: 0, body_y: 0, body_z: 0,
    pitch: 0, roll: 0, yaw_local: 0,
  };
}

// --- 5. Support Polygon Convex Hull, CoM, Margin & Tail Torque Telemetry ---
export function computeConvexHull2D(points) {
  if (points.length <= 2) return points.map(p => [...p]);
  const pts = points.map(p => [p[0], p[1]]).sort((a, b) => a[0] !== b[0] ? a[0] - b[0] : a[1] - b[1]);
  const cross = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const lower = [];
  for (const p of pts) {
    while (lower.length >= 2 && cross(lower[lower.length - 2], lower[lower.length - 1], p) <= 0) lower.pop();
    lower.push(p);
  }
  const upper = [];
  for (let i = pts.length - 1; i >= 0; i--) {
    const p = pts[i];
    while (upper.length >= 2 && cross(upper[upper.length - 2], upper[upper.length - 1], p) <= 0) upper.pop();
    upper.push(p);
  }
  lower.pop();
  upper.pop();
  return lower.concat(upper);
}

export function signedMarginToHull2D(pt, hull) {
  if (hull.length < 3) return { margin: -1, nearestPoint: hull[0] || [0, 0] };
  let inside = true;
  let minDist = Infinity;
  let bestPt = [hull[0][0], hull[0][1]];

  for (let i = 0; i < hull.length; i++) {
    const a = hull[i];
    const b = hull[(i + 1) % hull.length];
    const ex = b[0] - a[0];
    const ez = b[1] - a[1];
    const cr = ex * (pt[1] - a[1]) - ez * (pt[0] - a[0]);
    if (cr < 0) inside = false;
    const len2 = ex * ex + ez * ez;
    const t = len2 > 1e-12 ? clamp(((pt[0] - a[0]) * ex + (pt[1] - a[1]) * ez) / len2, 0, 1) : 0;
    const cx = a[0] + t * ex;
    const cz = a[1] + t * ez;
    const d = Math.hypot(pt[0] - cx, pt[1] - cz);
    if (d < minDist) {
      minDist = d;
      bestPt = [cx, cz];
    }
  }
  return { margin: inside ? minDist : -minDist, nearestPoint: bestPt };
}

export function computeWholeBodyTelemetry(joints, wb, aux = {}) {
  const tail6 = [
    joints.tail_j1_pitch, joints.tail_j2_pitch, joints.tail_j3_pitch,
    joints.tail_j4_pitch, joints.tail_j5_pitch, joints.tail_j6_pitch,
  ];
  const tailBaseYaw = aux.tail_base_yaw || 0;
  const tailFK = computeTailFK(tail6, tailBaseYaw);
  const leftPincer = computePincerFK('left', joints.left_pedipalp_yaw, joints.left_brachium_pitch, joints.left_wrist_yaw);
  const rightPincer = computePincerFK('right', joints.right_pedipalp_yaw, joints.right_brachium_pitch, joints.right_wrist_yaw);

  let totalMass = MASS_BUDGET.chassis;
  const chassisComW = bodyLocalToWorld(MASS_BUDGET.chassisComLocal, wb);
  let comW = v3Scale(chassisComW, MASS_BUDGET.chassis);

  const feetWorld = {};
  const groundedPts = [];
  for (const lm of LEG_META) {
    const fk = computeLegFK(lm, joints[`${lm.id}_coxa_yaw`], joints[`${lm.id}_femur_pitch`], joints[`${lm.id}_tibia_pitch`]);
    const tipW = bodyLocalToWorld(fk.tip, wb);
    feetWorld[lm.id] = tipW;
    if (tipW[1] <= 0.045) groundedPts.push([tipW[0], tipW[2]]);
    const legComL = [
      (fk.femur[0] + fk.tibia[0] + fk.tarsus[0]) / 3,
      (fk.femur[1] + fk.tibia[1] + fk.tarsus[1]) / 3,
      (fk.femur[2] + fk.tibia[2] + fk.tarsus[2]) / 3,
    ];
    const legComW = bodyLocalToWorld(legComL, wb);
    comW = v3Add(comW, v3Scale(legComW, MASS_BUDGET.legEach));
    totalMass += MASS_BUDGET.legEach;
  }

  for (const pf of [leftPincer, rightPincer]) {
    const pComL = [
      0.4 * pf.wrist[0] + 0.6 * pf.jawBase[0],
      0.4 * pf.wrist[1] + 0.6 * pf.jawBase[1],
      0.4 * pf.wrist[2] + 0.6 * pf.jawBase[2],
    ];
    comW = v3Add(comW, v3Scale(bodyLocalToWorld(pComL, wb), MASS_BUDGET.pincerEach));
    totalMass += MASS_BUDGET.pincerEach;
  }

  const t01W = bodyLocalToWorld(TAIL_MOUNT, wb);
  let tailGravityTorqueNm = 0;
  for (let i = 0; i < tailFK.segComs.length; i++) {
    const m = MASS_BUDGET.tailSegments[i];
    const segW = bodyLocalToWorld(tailFK.segComs[i], wb);
    comW = v3Add(comW, v3Scale(segW, m));
    totalMass += m;
    const totalYaw = (wb.root_yaw || 0) + (wb.yaw_local || 0) + tailBaseYaw;
    const fwdX = Math.sin(totalYaw), fwdZ = Math.cos(totalYaw);
    const leverM = ((segW[0] - t01W[0]) * fwdX + (segW[2] - t01W[2]) * fwdZ) * MODEL_TO_M;
    tailGravityTorqueNm += m * GRAVITY * leverM;
  }

  comW = v3Scale(comW, 1 / totalMass);

  const tailDynTorqueNm = Math.abs(aux.tail_j1_vel || 0) * 0.42;
  const tailRootTorqueNm = Math.abs(tailGravityTorqueNm) + tailDynTorqueNm;
  const tailRootLoadPct = clamp((tailRootTorqueNm / MASS_BUDGET.tailJ1RatedTorqueNm) * 100, 0, 150);

  const hull = computeConvexHull2D(groundedPts.length >= 3 ? groundedPts : LEG_META.map(l => [feetWorld[l.id][0], feetWorld[l.id][2]]));
  const { margin, nearestPoint } = signedMarginToHull2D([comW[0], comW[2]], hull);

  const standingTailTip = computeTailFK(TAIL_STANDING_DEG.map(d => d * DEG), 0).tip;
  const tailReachFromStandMm = (tailFK.tip[2] - standingTailTip[2]) * MODEL_TO_MM;
  const tailReachFromRootMm = (tailFK.tip[2] - TAIL_MOUNT[2]) * MODEL_TO_MM;

  const leftOpenMm = 2 * 1.515 * Math.sin(joints.left_chela_grip) * MODEL_TO_MM;
  const rightOpenMm = 2 * 1.515 * Math.sin(joints.right_chela_grip) * MODEL_TO_MM;
  const gripCloseness = (1 - clamp(Math.min(joints.left_chela_grip, joints.right_chela_grip) / (28 * DEG), 0, 1));
  const pincerForceN = aux.grasping ? clamp(2.0 + 3.0 * gripCloseness, 0, MASS_BUDGET.maxPincerForceN) : Number((gripCloseness * 4.8).toFixed(2));

  const stingerWorldThree = bodyLocalToWorld(tailFK.tip, wb);
  const stingerWorldRepM = threeToRep103Meters(stingerWorldThree);

  return {
    total_mass_kg: Number(totalMass.toFixed(3)),
    com_world_three: comW,
    com_xy_mm: [Number((comW[2] * MODEL_TO_MM).toFixed(1)), Number((comW[0] * MODEL_TO_MM).toFixed(1))],
    com_three_xz: [comW[0], comW[2]],
    support_hull_xz: hull,
    nearest_hull_xz: nearestPoint,
    support_margin_mm: Number((margin * MODEL_TO_MM).toFixed(1)),
    grounded_count: groundedPts.length,
    tail_reach_mm: Number(tailReachFromRootMm.toFixed(1)),
    tail_delta_stand_mm: Number(tailReachFromStandMm.toFixed(1)),
    tail_root_torque_nm: Number(tailRootTorqueNm.toFixed(2)),
    tail_root_load_pct: Number(tailRootLoadPct.toFixed(1)),
    left_jaw_open_mm: Number(leftOpenMm.toFixed(1)),
    right_jaw_open_mm: Number(rightOpenMm.toFixed(1)),
    pincer_force_n: Number(pincerForceN.toFixed(2)),
    stinger_world_three: stingerWorldThree,
    stinger_world_pos_m: stingerWorldRepM.map(v => Number(v.toFixed(4))),
    feet_world: feetWorld,
    left_pincer_world: bodyLocalToWorld(leftPincer.tip, wb),
    right_pincer_world: bodyLocalToWorld(rightPincer.tip, wb),
  };
}

// --- 6. Active CoM Anti-Tipping Compensation ---
export function computeBalanceCompensation(joints, wbBase, groundedFeetWorld, tailBaseYaw = 0) {
  const standingTip = computeTailFK(TAIL_STANDING_DEG.map(d => d * DEG), 0).tip;
  const tail6 = [
    joints.tail_j1_pitch, joints.tail_j2_pitch, joints.tail_j3_pitch,
    joints.tail_j4_pitch, joints.tail_j5_pitch, joints.tail_j6_pitch,
  ];
  const curFK = computeTailFK(tail6, tailBaseYaw);
  const dZ = curFK.tip[2] - standingTip[2];
  const dX = curFK.tip[0] - standingTip[0];

  const compZ = clamp(-dZ * 0.085, -0.26, 0.22);
  const compX = clamp(-dX * 0.075, -0.18, 0.18);
  const compPitch = clamp(-dZ * 0.018, -3.5 * DEG, 3.5 * DEG);
  const compRoll = clamp(dX * 0.015, -2.5 * DEG, 2.5 * DEG);

  const wbComp = {
    ...wbBase,
    body_x: compX,
    body_z: compZ,
    pitch: compPitch,
    roll: compRoll,
  };

  const outJoints = { ...joints };
  for (const lm of LEG_META) {
    const footW = groundedFeetWorld[lm.id] || bodyLocalToWorld(lm.stand, wbBase);
    const footL = worldToBodyLocal(footW, wbComp);
    const sol = solveLegIK(lm, footL);
    outJoints[`${lm.id}_coxa_yaw`] = sol.coxa_yaw;
    outJoints[`${lm.id}_femur_pitch`] = sol.femur_pitch;
    outJoints[`${lm.id}_tibia_pitch`] = sol.tibia_pitch;
  }

  return { wb: wbComp, joints: outJoints };
}

// --- 7. Canonical Named Poses ---
export function getPresetPose(presetName) {
  const base = createStandingJoints();
  const wb = createNeutralWholeBody();
  const aux = { tail_base_yaw: 0, carapace_open: 0, ocular_yaw: 0, ventral_yaw: 0, grasping: false };

  if (presetName === 'standing_ready') {
    return { joints: base, wb, aux };
  }

  if (presetName === 'pincer_grasp_tail_alert') {
    const j = { ...base };
    j.left_pedipalp_yaw = -68 * DEG;
    j.left_brachium_pitch = 12 * DEG;
    j.left_wrist_yaw = -14 * DEG;
    j.left_chela_grip = 16 * DEG;

    j.right_pedipalp_yaw = -112 * DEG;
    j.right_brachium_pitch = 12 * DEG;
    j.right_wrist_yaw = 14 * DEG;
    j.right_chela_grip = 16 * DEG;

    j.tail_j1_pitch = -22 * DEG;
    j.tail_j2_pitch = 34 * DEG;
    j.tail_j3_pitch = 42 * DEG;
    j.tail_j4_pitch = 36 * DEG;
    j.tail_j5_pitch = 34 * DEG;
    j.tail_j6_pitch = 12 * DEG;

    wb.body_y = 0.04;
    wb.body_z = -0.10;
    wb.pitch = -2 * DEG;
    for (const lm of LEG_META) {
      const footL = worldToBodyLocal(lm.stand, wb);
      const sol = solveLegIK(lm, footL);
      j[`${lm.id}_coxa_yaw`] = sol.coxa_yaw;
      j[`${lm.id}_femur_pitch`] = sol.femur_pitch;
      j[`${lm.id}_tibia_pitch`] = sol.tibia_pitch;
    }
    aux.grasping = true;
    return { joints: j, wb, aux };
  }

  if (presetName === 'tail_strike_280mm') {
    const j = { ...base };
    j.left_pedipalp_yaw = -66 * DEG;
    j.left_brachium_pitch = 10 * DEG;
    j.left_wrist_yaw = -16 * DEG;
    j.left_chela_grip = 2 * DEG;

    j.right_pedipalp_yaw = -114 * DEG;
    j.right_brachium_pitch = 10 * DEG;
    j.right_wrist_yaw = 16 * DEG;
    j.right_chela_grip = 2 * DEG;

    j.tail_j1_pitch = -20 * DEG;
    j.tail_j2_pitch = 32 * DEG;
    j.tail_j3_pitch = 56 * DEG;
    j.tail_j4_pitch = 30 * DEG;
    j.tail_j5_pitch = 12 * DEG;
    j.tail_j6_pitch = 20 * DEG;

    wb.body_z = -0.20;
    wb.body_y = -0.05;
    wb.pitch = -2.8 * DEG;
    for (const lm of LEG_META) {
      const footL = worldToBodyLocal(lm.stand, wb);
      const sol = solveLegIK(lm, footL);
      j[`${lm.id}_coxa_yaw`] = sol.coxa_yaw;
      j[`${lm.id}_femur_pitch`] = sol.femur_pitch;
      j[`${lm.id}_tibia_pitch`] = sol.tibia_pitch;
    }
    aux.grasping = true;
    return { joints: j, wb, aux };
  }

  if (presetName === 'pincer_grasp_closed') {
    const j = { ...base };
    j.left_pedipalp_yaw = -66 * DEG;
    j.left_brachium_pitch = 8 * DEG;
    j.left_wrist_yaw = -16 * DEG;
    j.left_chela_grip = 0.5 * DEG;

    j.right_pedipalp_yaw = -114 * DEG;
    j.right_brachium_pitch = 8 * DEG;
    j.right_wrist_yaw = 16 * DEG;
    j.right_chela_grip = 0.5 * DEG;
    aux.grasping = true;
    return { joints: j, wb, aux };
  }

  if (presetName === 'low_stealth_crouch') {
    const j = { ...base };
    wb.body_y = -0.34;
    wb.pitch = 1.5 * DEG;
    for (const lm of LEG_META) {
      const standLow = [lm.stand[0] * 1.04, 0, lm.stand[2]];
      const footL = worldToBodyLocal(standLow, wb);
      const sol = solveLegIK(lm, footL);
      j[`${lm.id}_coxa_yaw`] = sol.coxa_yaw;
      j[`${lm.id}_femur_pitch`] = sol.femur_pitch;
      j[`${lm.id}_tibia_pitch`] = sol.tibia_pitch;
    }
    j.left_pedipalp_yaw = -34 * DEG;
    j.left_brachium_pitch = -8 * DEG;
    j.left_wrist_yaw = 24 * DEG;
    j.left_chela_grip = 1 * DEG;

    j.right_pedipalp_yaw = -146 * DEG;
    j.right_brachium_pitch = -8 * DEG;
    j.right_wrist_yaw = -24 * DEG;
    j.right_chela_grip = 1 * DEG;

    j.tail_j1_pitch = -50 * DEG;
    j.tail_j2_pitch = 40 * DEG;
    j.tail_j3_pitch = 44 * DEG;
    j.tail_j4_pitch = 48 * DEG;
    j.tail_j5_pitch = 42 * DEG;
    j.tail_j6_pitch = -18 * DEG;
    return { joints: j, wb, aux };
  }

  if (presetName === 'carapace_service_open') {
    const j = { ...base };
    j.tail_j1_pitch = -52 * DEG;
    j.tail_j2_pitch = 26 * DEG;
    j.tail_j3_pitch = 22 * DEG;
    j.tail_j4_pitch = 30 * DEG;
    j.tail_j5_pitch = 34 * DEG;
    j.tail_j6_pitch = -10 * DEG;
    aux.carapace_open = 1.0;
    return { joints: j, wb, aux };
  }

  return { joints: base, wb, aux };
}

// --- 8. Alternating Tetrapod Wave Gait Generator (8 Legs) ---
export function evaluateGaitStep(phase01, strideModel = 0.56, liftModel = 0.24, wb = createNeutralWholeBody()) {
  const duty = 0.58;
  const joints = {};
  const footTargetsLocal = {};
  for (const lm of LEG_META) {
    const groupOffset = ((lm.idx + (lm.side > 0 ? 1 : 0)) % 2) * 0.5;
    const ph = ((phase01 + groupOffset + lm.idx * 0.015) % 1 + 1) % 1;
    let stepFrac, lift;
    if (ph <= duty) {
      stepFrac = 0.5 - ph / duty;
      lift = 0;
    } else {
      const u = (ph - duty) / (1 - duty);
      stepFrac = -0.5 + smoothstep(u);
      lift = Math.sin(Math.PI * u) ** 2 * liftModel;
    }
    const tx = lm.stand[0] + lm.side * 0.04 * (lift > 0 ? 1 : 0);
    const tz = lm.stand[2] + stepFrac * strideModel;
    const ty = lift;
    const wbLocalOnly = { ...wb, root_x: 0, root_y: 0, root_z: 0, root_yaw: 0 };
    const localTgt = worldToBodyLocal([tx, ty, tz], wbLocalOnly);
    footTargetsLocal[lm.id] = localTgt;
    const sol = solveLegIK(lm, localTgt);
    joints[`${lm.id}_coxa_yaw`] = sol.coxa_yaw;
    joints[`${lm.id}_femur_pitch`] = sol.femur_pitch;
    joints[`${lm.id}_tibia_pitch`] = sol.tibia_pitch;
  }
  return { joints, footTargetsLocal };
}

export function carapaceTwoStageInterlock(openRatio) {
  const u = clamp(openRatio || 0, 0, 1);
  const shutterOpen = smoothstep(clamp(u / 0.55, 0, 1));
  const coreLift = smoothstep(clamp((u - 0.55) / 0.45, 0, 1));
  return { shutterOpen, coreLift };
}
