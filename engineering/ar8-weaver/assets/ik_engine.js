// AR-8 Weaver 24-DoF Analytical Kinematics, Parametric Geometry, Collision Avoidance & Gait Engine
// Coordinate convention: Three.js Y-up right-handed (+X Left, +Y Up, +Z Forward)
// Physical engineering scale: 1112 mm GLB display span -> 420 mm nominal physical span

export const S_ENG = 420 / 1112;                // GLB meters -> engineering meters (0.37769784)
export const MM_PER_GLB = S_ENG * 1000;         // 377.6978417 mm per GLB unit
export const GLB_PER_MM = 1 / MM_PER_GLB;       // 0.002647619 GLB units per eng mm

export const GEOM = Object.freeze({
  HEIGHT: 0.281,  // Thorax rest Y in GLB units (106.13 mm eng)
  HIP: 0.156,     // Socket -> Yaw radial offset in GLB units (58.9 mm eng)
  L1: 0.265,      // Nominal Femur length in GLB units (100.09 mm eng)
  L2: 0.365,      // Nominal Tibia length in GLB units (137.86 mm eng)
  FOOT: 0.100,    // Ankle -> Foot tip vertical offset in GLB units (37.77 mm eng)
  SPAN: 0.556,    // Nominal stance radius in GLB units (210.0 mm eng -> 420 mm span)
});

// Live parametric kinematics lengths (updated in real time by Tab 2 Parametric CAD panel)
export const ACTIVE_GEOM = {
  HEIGHT: GEOM.HEIGHT,
  HIP: GEOM.HIP,
  L1: GEOM.L1,
  L2: GEOM.L2,
  FOOT: GEOM.FOOT,
  SPAN: GEOM.SPAN,
};

export function setActiveGeomParams({ spanMm, femurMm, tibiaMm } = {}) {
  if (Number.isFinite(Number(spanMm))) {
    ACTIVE_GEOM.SPAN = clamp(Number(spanMm) * 0.5, 160, 260) * GLB_PER_MM;
  }
  if (Number.isFinite(Number(femurMm))) {
    ACTIVE_GEOM.L1 = clamp(Number(femurMm), 80, 125) * GLB_PER_MM;
  }
  if (Number.isFinite(Number(tibiaMm))) {
    ACTIVE_GEOM.L2 = clamp(Number(tibiaMm), 108, 170) * GLB_PER_MM;
  }
  return { ...ACTIVE_GEOM };
}

export function resetActiveGeomParams() {
  ACTIVE_GEOM.HEIGHT = GEOM.HEIGHT;
  ACTIVE_GEOM.HIP = GEOM.HIP;
  ACTIVE_GEOM.L1 = GEOM.L1;
  ACTIVE_GEOM.L2 = GEOM.L2;
  ACTIVE_GEOM.FOOT = GEOM.FOOT;
  ACTIVE_GEOM.SPAN = GEOM.SPAN;
  return { ...ACTIVE_GEOM };
}

export const LEG_CODES = Object.freeze(['L1', 'L2', 'L3', 'L4', 'R1', 'R2', 'R3', 'R4']);

// Socket Y-axis rotation in degrees (matches verified AR8.glb Socket.* quaternions)
export const SOCKET_AZ_DEG = Object.freeze({
  L1: -55,
  L2: -21,
  L3: 14,
  L4: 48,
  R1: -125,
  R2: -159,
  R3: 166,
  R4: 132,
});

// Mechanical hard joint limits (degrees)
export const JOINT_LIMITS = Object.freeze({
  coxa_yaw: [-28, 28],
  femur_pitch: [-25, 68],
  tibia_pitch: [-135, -28],
  ankle_pitch: [-45, 115],
  pedicel_pitch: [-12, 42],
  fang_pitch: [-70, 50],
  fang_splay: [-22, 22],
});

// Minimum allowed physical clearance between adjacent legs (engineering mm)
export const MIN_ADJ_CLEARANCE_MM = 32.0;
export const MIN_ADJ_CLEARANCE_GLB = MIN_ADJ_CLEARANCE_MM * GLB_PER_MM;

// Adjacent leg pairs for collision avoidance
export const ADJACENT_PAIRS = Object.freeze({
  L1: ['L2', 'R1'],
  L2: ['L1', 'L3'],
  L3: ['L2', 'L4'],
  L4: ['L3', 'R4'],
  R1: ['R2', 'L1'],
  R2: ['R1', 'R3'],
  R3: ['R2', 'R4'],
  R4: ['R3', 'L4'],
});

// Alternating tetrapod gait groups (Group A: phase 0.0, Group B: phase 0.5)
export const GAIT_GROUP = Object.freeze({
  L1: 0, R2: 0, L3: 0, R4: 0,
  R1: 1, L2: 1, R3: 1, L4: 1,
});

export const DEG2RAD = Math.PI / 180;
export const RAD2DEG = 180 / Math.PI;

export function clamp(x, lo, hi) {
  return x < lo ? lo : x > hi ? hi : x;
}

export function minJerk(u) {
  const t = clamp(u, 0, 1);
  return t * t * t * (10 + t * (-15 + 6 * t));
}

export function smoothStep(u) {
  const t = clamp(u, 0, 1);
  return t * t * (3 - 2 * t);
}

// 3x3 rotation matrix helpers (YXZ Euler: yaw around Y, pitch around X, roll around Z)
function eulerToMat3(pitchRad, yawRad, rollRad) {
  const cx = Math.cos(pitchRad), sx = Math.sin(pitchRad);
  const cy = Math.cos(yawRad), sy = Math.sin(yawRad);
  const cz = Math.cos(rollRad), sz = Math.sin(rollRad);
  return [
    cy * cz + sy * sx * sz,  -cy * sz + sy * sx * cz,  sy * cx,
    cx * sz,                  cx * cz,                -sx,
    -sy * cz + cy * sx * sz,  sy * sz + cy * sx * cz,  cy * cx,
  ];
}

function mat3MulVec(m, v) {
  return [
    m[0] * v[0] + m[1] * v[1] + m[2] * v[2],
    m[3] * v[0] + m[4] * v[1] + m[5] * v[2],
    m[6] * v[0] + m[7] * v[1] + m[8] * v[2],
  ];
}

function mat3TmulVec(m, v) {
  return [
    m[0] * v[0] + m[3] * v[1] + m[6] * v[2],
    m[1] * v[0] + m[4] * v[1] + m[7] * v[2],
    m[2] * v[0] + m[5] * v[1] + m[8] * v[2],
  ];
}

// Body transform defaults (in GLB units & degrees)
export function defaultBodyTransform() {
  return {
    x_glb: 0,
    y_glb: ACTIVE_GEOM.HEIGHT,
    z_glb: 0,
    pitch_deg: 0,
    yaw_deg: 0,
    roll_deg: 0,
  };
}

export function bodyTransformToEng(bt) {
  return {
    position_mm: [
      +(bt.x_glb * MM_PER_GLB).toFixed(2),
      +(bt.y_glb * MM_PER_GLB).toFixed(2),
      +(bt.z_glb * MM_PER_GLB).toFixed(2),
    ],
    rotation_deg: [
      +bt.pitch_deg.toFixed(2),
      +bt.yaw_deg.toFixed(2),
      +bt.roll_deg.toFixed(2),
    ],
  };
}

// Nominal neutral foot target in body-local horizontal frame (GLB units)
export function nominalFootInWorldGLB(legCode, bodyTransform = defaultBodyTransform(), spanScale = 1.0) {
  const az = SOCKET_AZ_DEG[legCode] * DEG2RAD;
  const r = ACTIVE_GEOM.SPAN * spanScale;
  const lx = r * Math.cos(az);
  const lz = -r * Math.sin(az);
  const cy = Math.cos(bodyTransform.yaw_deg * DEG2RAD);
  const sy = Math.sin(bodyTransform.yaw_deg * DEG2RAD);
  return [
    bodyTransform.x_glb + cy * lx + sy * lz,
    0,
    bodyTransform.z_glb - sy * lx + cy * lz,
  ];
}

// Forward Kinematics for a single leg -> returns world GLB positions of all joints
export function computeLegFK(legCode, legJointsDeg, bodyTransform = defaultBodyTransform(), socketAzMap = SOCKET_AZ_DEG) {
  const az = (socketAzMap[legCode] ?? SOCKET_AZ_DEG[legCode]) * DEG2RAD;
  const yaw = (legJointsDeg.coxa_yaw || 0) * DEG2RAD;
  const hip = (legJointsDeg.femur_pitch || 0) * DEG2RAD;
  const knee = (legJointsDeg.tibia_pitch || 0) * DEG2RAD;
  const ankle = (legJointsDeg.ankle_pitch !== undefined)
    ? legJointsDeg.ankle_pitch * DEG2RAD
    : -(hip + knee);

  const hipInSock = [ACTIVE_GEOM.HIP, 0, 0];
  const cy = Math.cos(yaw), sy = Math.sin(yaw);
  const radialX = cy, radialZ = -sy;

  const fR = ACTIVE_GEOM.L1 * Math.cos(hip);
  const fY = ACTIVE_GEOM.L1 * Math.sin(hip);
  const kneeInSock = [
    ACTIVE_GEOM.HIP + fR * radialX,
    fY,
    fR * radialZ,
  ];

  const beta = hip + knee;
  const tR = ACTIVE_GEOM.L2 * Math.cos(beta);
  const tY = ACTIVE_GEOM.L2 * Math.sin(beta);
  const ankleInSock = [
    kneeInSock[0] + tR * radialX,
    kneeInSock[1] + tY,
    kneeInSock[2] + tR * radialZ,
  ];

  const gamma = hip + knee + ankle;
  const footR = ACTIVE_GEOM.FOOT * Math.sin(gamma);
  const footY = -ACTIVE_GEOM.FOOT * Math.cos(gamma);
  const footInSock = [
    ankleInSock[0] + footR * radialX,
    ankleInSock[1] + footY,
    ankleInSock[2] + footR * radialZ,
  ];

  const ca = Math.cos(az), sa = Math.sin(az);
  const Rbody = eulerToMat3(
    bodyTransform.pitch_deg * DEG2RAD,
    bodyTransform.yaw_deg * DEG2RAD,
    bodyTransform.roll_deg * DEG2RAD
  );
  const toWorld = (ps) => {
    const pt = [
      ca * ps[0] + sa * ps[2],
      ps[1],
      -sa * ps[0] + ca * ps[2],
    ];
    const pw = mat3MulVec(Rbody, pt);
    return [
      pw[0] + bodyTransform.x_glb,
      pw[1] + bodyTransform.y_glb,
      pw[2] + bodyTransform.z_glb,
    ];
  };

  return {
    socket: toWorld([0, 0, 0]),
    hip: toWorld(hipInSock),
    knee: toWorld(kneeInSock),
    ankle: toWorld(ankleInSock),
    foot: toWorld(footInSock),
  };
}

// Analytical 3-DoF Leg IK + Coupled Leveling Ankle + Mechanical Hard Limits + Adjacent-Leg Collision Avoidance
export function solveLegIK(
  legCode,
  footTargetWorldGLB,
  bodyTransform = defaultBodyTransform(),
  neighborFeetWorldGLB = null,
  socketAzMap = SOCKET_AZ_DEG
) {
  let target = [footTargetWorldGLB[0], footTargetWorldGLB[1], footTargetWorldGLB[2]];
  let collisionRepelled = false;

  if (neighborFeetWorldGLB) {
    const neighbors = ADJACENT_PAIRS[legCode] || [];
    for (let iter = 0; iter < 3; iter++) {
      for (const nb of neighbors) {
        const nf = neighborFeetWorldGLB[nb];
        if (!nf) continue;
        const dx = target[0] - nf[0];
        const dy = target[1] - nf[1];
        const dz = target[2] - nf[2];
        if (Math.abs(dy) < 0.16) {
          const distXZ = Math.hypot(dx, dz);
          if (distXZ < MIN_ADJ_CLEARANCE_GLB) {
            collisionRepelled = true;
            const push = (MIN_ADJ_CLEARANCE_GLB - distXZ) + 0.004;
            if (distXZ > 1e-5) {
              target[0] += (dx / distXZ) * push;
              target[2] += (dz / distXZ) * push;
            } else {
              const az = (socketAzMap[legCode] ?? SOCKET_AZ_DEG[legCode]) * DEG2RAD;
              target[0] += Math.cos(az) * push;
              target[2] -= Math.sin(az) * push;
            }
          }
        }
      }
    }
  }

  const Rbody = eulerToMat3(
    bodyTransform.pitch_deg * DEG2RAD,
    bodyTransform.yaw_deg * DEG2RAD,
    bodyTransform.roll_deg * DEG2RAD
  );

  const ankleWorld = [target[0], target[1] + ACTIVE_GEOM.FOOT, target[2]];
  const relWorld = [
    ankleWorld[0] - bodyTransform.x_glb,
    ankleWorld[1] - bodyTransform.y_glb,
    ankleWorld[2] - bodyTransform.z_glb,
  ];
  const ankleThorax = mat3TmulVec(Rbody, relWorld);

  const az = (socketAzMap[legCode] ?? SOCKET_AZ_DEG[legCode]) * DEG2RAD;
  const ca = Math.cos(az), sa = Math.sin(az);
  const sx = ca * ankleThorax[0] - sa * ankleThorax[2];
  const sy = ankleThorax[1];
  const sz = sa * ankleThorax[0] + ca * ankleThorax[2];

  const dx = sx - ACTIVE_GEOM.HIP;
  const dz = sz;

  const rawYawRad = Math.atan2(-dz, Math.max(0.02, dx));
  const rawYawDeg = rawYawRad * RAD2DEG;
  let clamped = false;

  const [yawMin, yawMax] = JOINT_LIMITS.coxa_yaw;
  if (rawYawDeg < yawMin || rawYawDeg > yawMax) clamped = true;
  const coxa_yaw = clamp(rawYawDeg, yawMin, yawMax);

  const yawRad = coxa_yaw * DEG2RAD;
  const radial = Math.max(0.06, dx * Math.cos(yawRad) - dz * Math.sin(yawRad));
  const h = sy;

  const L1 = ACTIVE_GEOM.L1;
  const L2 = ACTIVE_GEOM.L2;
  const minReach = Math.abs(L2 - L1) + 0.015;
  const maxReach = (L1 + L2) - 0.008;
  let d = Math.hypot(radial, h);
  let rEff = radial, hEff = h;
  if (d > maxReach) {
    clamped = true;
    const sc = maxReach / d;
    rEff *= sc;
    hEff *= sc;
    d = maxReach;
  } else if (d < minReach) {
    clamped = true;
    const sc = minReach / Math.max(d, 1e-5);
    rEff *= sc;
    hEff *= sc;
    d = minReach;
  }

  const cosGamma = clamp((d * d + L1 * L1 - L2 * L2) / (2 * d * L1), -1, 1);
  const cosKnee = clamp((d * d - L1 * L1 - L2 * L2) / (2 * L1 * L2), -1, 1);

  const femurDeg = (Math.atan2(hEff, rEff) + Math.acos(cosGamma)) * RAD2DEG;
  const tibiaDeg = -Math.acos(cosKnee) * RAD2DEG;

  const [hipMin, hipMax] = JOINT_LIMITS.femur_pitch;
  const [kneeMin, kneeMax] = JOINT_LIMITS.tibia_pitch;
  if (femurDeg < hipMin || femurDeg > hipMax || tibiaDeg < kneeMin || tibiaDeg > kneeMax) {
    clamped = true;
  }
  const femur_pitch = clamp(femurDeg, hipMin, hipMax);
  const tibia_pitch = clamp(tibiaDeg, kneeMin, kneeMax);

  const [ankMin, ankMax] = JOINT_LIMITS.ankle_pitch;
  const ankle_pitch = clamp(-(femur_pitch + tibia_pitch), ankMin, ankMax);

  const joints = { coxa_yaw, femur_pitch, tibia_pitch, ankle_pitch };
  const fk = computeLegFK(legCode, joints, bodyTransform, socketAzMap);

  return {
    joints,
    fk,
    clamped,
    collisionRepelled,
    reachable: !clamped,
    error_mm: Math.hypot(
      fk.foot[0] - footTargetWorldGLB[0],
      fk.foot[1] - footTargetWorldGLB[1],
      fk.foot[2] - footTargetWorldGLB[2]
    ) * MM_PER_GLB,
  };
}

// Compute neutral standing 24-DoF pose (all 8 feet planted on floor y = 0 at active SPAN)
export function computeNeutralStance(bodyTransform = defaultBodyTransform(), spanScale = 1.0, socketAzMap = SOCKET_AZ_DEG) {
  const joints = {};
  const feet = {};
  for (const code of LEG_CODES) {
    const target = nominalFootInWorldGLB(code, bodyTransform, spanScale);
    const res = solveLegIK(code, target, bodyTransform, null, socketAzMap);
    joints[code] = res.joints;
    feet[code] = res.fk.foot;
  }
  return { joints, feet };
}

// 2D Convex Hull (Andrew's monotone chain) on points [{x, z, code}]
export function computeConvexHull2D(pts) {
  if (pts.length <= 2) return pts.slice();
  const sorted = pts.slice().sort((a, b) => (a.x !== b.x ? a.x - b.x : a.z - b.z));
  const cross = (o, a, b) => (a.x - o.x) * (b.z - o.z) - (a.z - o.z) * (b.x - o.x);

  const lower = [];
  for (const p of sorted) {
    while (lower.length >= 2 && cross(lower[lower.length - 2], lower[lower.length - 1], p) <= 0) {
      lower.pop();
    }
    lower.push(p);
  }
  const upper = [];
  for (let i = sorted.length - 1; i >= 0; i--) {
    const p = sorted[i];
    while (upper.length >= 2 && cross(upper[upper.length - 2], upper[upper.length - 1], p) <= 0) {
      upper.pop();
    }
    upper.push(p);
  }
  upper.pop();
  lower.pop();
  return lower.concat(upper);
}

// Signed distance from point (px, pz) to CCW convex polygon (positive inside, negative outside)
export function pointToConvexPolygonMargin(px, pz, hull) {
  if (hull.length < 3) {
    if (hull.length === 0) return { margin: -999, nearest: [px, pz] };
    let bestD = Infinity, bestPt = [hull[0].x, hull[0].z];
    for (const p of hull) {
      const d = Math.hypot(px - p.x, pz - p.z);
      if (d < bestD) { bestD = d; bestPt = [p.x, p.z]; }
    }
    return { margin: -bestD, nearest: bestPt };
  }

  let inside = true;
  let minDist = Infinity;
  let bestNearest = [hull[0].x, hull[0].z];

  for (let i = 0; i < hull.length; i++) {
    const a = hull[i];
    const b = hull[(i + 1) % hull.length];
    const ex = b.x - a.x;
    const ez = b.z - a.z;
    const lenSq = ex * ex + ez * ez;
    const c = ex * (pz - a.z) - ez * (px - a.x);
    if (c < -1e-9) inside = false;

    const t = lenSq > 1e-10 ? clamp(((px - a.x) * ex + (pz - a.z) * ez) / lenSq, 0, 1) : 0;
    const nx = a.x + t * ex;
    const nz = a.z + t * ez;
    const d = Math.hypot(px - nx, pz - nz);
    if (d < minDist) {
      minDist = d;
      bestNearest = [nx, nz];
    }
  }
  return {
    margin: inside ? minDist : -minDist,
    nearest: bestNearest,
  };
}

// Compute mass-weighted CoM, support polygon, stability margin & 24-servo torque/load margins
export function computeTelemetryMetrics(
  legJointsMap,
  bodyTransform,
  pedicelPitchDeg = 5,
  groundedOverride = null,
  payloadGrams = 0,
  slopeDeg = 0,
  legMassDeltaKg = 0
) {
  const fks = {};
  const grounded = {};
  const stancePts = [];

  const mPayload = Math.max(0, Number(payloadGrams) || 0) / 1000;
  const mThorax = 0.51 + mPayload;
  const mAbdomen = 0.46;
  const mLeg = Math.max(0.035, 0.070 + (Number(legMassDeltaKg) || 0) / 8);
  const totalMass = mThorax + mAbdomen + 8 * mLeg;

  const Rbody = eulerToMat3(
    bodyTransform.pitch_deg * DEG2RAD,
    bodyTransform.yaw_deg * DEG2RAD,
    bodyTransform.roll_deg * DEG2RAD
  );

  const comThorax = [bodyTransform.x_glb, bodyTransform.y_glb + 0.008 + mPayload * 0.05, bodyTransform.z_glb + 0.014];

  const pRad = pedicelPitchDeg * DEG2RAD;
  const abdInPed = [0, -0.01, -0.305];
  const abdRotY = abdInPed[1] * Math.cos(pRad) - abdInPed[2] * Math.sin(pRad);
  const abdRotZ = abdInPed[1] * Math.sin(pRad) + abdInPed[2] * Math.cos(pRad);
  const abdInThorax = [0, 0.017 + abdRotY, -0.164 + abdRotZ];
  const abdWorldDelta = mat3MulVec(Rbody, abdInThorax);
  const comAbdomen = [
    bodyTransform.x_glb + abdWorldDelta[0],
    bodyTransform.y_glb + abdWorldDelta[1],
    bodyTransform.z_glb + abdWorldDelta[2],
  ];

  let cx = mThorax * comThorax[0] + mAbdomen * comAbdomen[0];
  let cy = mThorax * comThorax[1] + mAbdomen * comAbdomen[1];
  let cz = mThorax * comThorax[2] + mAbdomen * comAbdomen[2];

  const footPositionsMm = {};
  for (const code of LEG_CODES) {
    const fk = computeLegFK(code, legJointsMap[code], bodyTransform);
    fks[code] = fk;
    footPositionsMm[code] = [
      +(fk.foot[0] * MM_PER_GLB).toFixed(2),
      +(fk.foot[1] * MM_PER_GLB).toFixed(2),
      +(fk.foot[2] * MM_PER_GLB).toFixed(2),
    ];

    const legCg = [
      0.45 * fk.hip[0] + 0.40 * fk.knee[0] + 0.15 * fk.ankle[0],
      0.45 * fk.hip[1] + 0.40 * fk.knee[1] + 0.15 * fk.ankle[1],
      0.45 * fk.hip[2] + 0.40 * fk.knee[2] + 0.15 * fk.ankle[2],
    ];
    cx += mLeg * legCg[0];
    cy += mLeg * legCg[1];
    cz += mLeg * legCg[2];

    const isGrounded = groundedOverride ? !!groundedOverride[code] : (fk.foot[1] <= 0.028);
    grounded[code] = isGrounded;
    if (isGrounded) {
      stancePts.push({ x: fk.foot[0], z: fk.foot[2], code });
    }
  }

  const comWorldGLB = [cx / totalMass, cy / totalMass, cz / totalMass];
  const slopeRad = clamp(Number(slopeDeg) || 0, 0, 35) * DEG2RAD;
  const projZ = comWorldGLB[2] - comWorldGLB[1] * Math.tan(slopeRad);

  const hull = computeConvexHull2D(stancePts);
  const marginInfo = pointToConvexPolygonMargin(comWorldGLB[0], projZ, hull);
  const supportMarginMm = +(marginInfo.margin * MM_PER_GLB).toFixed(1);

  const RATED_RMS_NM = 0.95;
  const g = 9.81;
  const slopeLoadBoost = 1 + 0.55 * Math.sin(slopeRad);
  const totalWeightN = totalMass * g * slopeLoadBoost;

  let weightSum = 0;
  const invDist = {};
  for (const code of LEG_CODES) {
    if (grounded[code]) {
      const d = Math.max(0.08, Math.hypot(fks[code].foot[0] - comWorldGLB[0], fks[code].foot[2] - projZ));
      invDist[code] = 1 / d;
      weightSum += invDist[code];
    } else {
      invDist[code] = 0;
    }
  }

  const legLoads = {};
  let peakLoadPct = 0;
  for (const code of LEG_CODES) {
    const fk = fks[code];
    let fzN = weightSum > 0 ? totalWeightN * (invDist[code] / weightSum) : 0;
    if (!grounded[code]) fzN = 0.72;

    const rHipFootM = Math.hypot(fk.foot[0] - fk.hip[0], fk.foot[2] - fk.hip[2]) * S_ENG;
    const rKneeFootM = Math.hypot(fk.foot[0] - fk.knee[0], fk.foot[2] - fk.knee[2]) * S_ENG;

    const tauHip = fzN * rHipFootM;
    const tauKnee = fzN * rKneeFootM;
    const tauCoxa = 0.24 * tauHip;
    const peakTau = Math.max(tauHip, tauKnee, tauCoxa);
    const loadPct = clamp((peakTau / RATED_RMS_NM) * 100, 0, 140);
    if (loadPct > peakLoadPct) peakLoadPct = loadPct;

    legLoads[code] = {
      grounded: grounded[code],
      grf_n: +fzN.toFixed(2),
      tau_hip_nm: +tauHip.toFixed(3),
      tau_knee_nm: +tauKnee.toFixed(3),
      tau_coxa_nm: +tauCoxa.toFixed(3),
      load_pct: +Math.min(100, loadPct).toFixed(1),
      raw_load_pct: +loadPct.toFixed(1),
      margin_pct: +Math.max(0, 100 - loadPct).toFixed(1),
    };
  }

  return {
    fks,
    grounded,
    hull,
    comWorldGLB,
    com_projection_mm: [
      +(comWorldGLB[0] * MM_PER_GLB).toFixed(1),
      +(projZ * MM_PER_GLB).toFixed(1),
    ],
    nearestEdgeGLB: marginInfo.nearest,
    support_margin_mm: supportMarginMm,
    foot_positions_mm: footPositionsMm,
    leg_loads: legLoads,
    peak_servo_load_pct: +Math.min(100, peakLoadPct).toFixed(1),
    min_servo_margin_pct: +Math.max(0, 100 - peakLoadPct).toFixed(1),
    stance_count: stancePts.length,
    total_mass_kg: +totalMass.toFixed(3),
  };
}

// Evaluate continuous procedural gait frame at time tSec
export function evaluateGaitPose(mode, tSec, baseBodyTransform, opts = {}) {
  const defaultFreq = mode === 'step_over_obstacle' ? 0.72
    : mode === 'crab_lateral' ? 0.85
    : mode === 'slope_climb' ? 0.90
    : 1.07;
  const freq = Number.isFinite(opts.gaitHz) && opts.gaitHz > 0.2 ? opts.gaitHz : defaultFreq;
  const duty = mode === 'step_over_obstacle' ? 0.66 : mode === 'slope_climb' ? 0.64 : 0.60;
  const strideMM = mode === 'crab_lateral' ? 46 : mode === 'step_over_obstacle' ? 54 : mode === 'slope_climb' ? 52 : 58;
  const liftMM = mode === 'step_over_obstacle' ? 44 : mode === 'slope_climb' ? 30 : 26;
  const slopeDeg = Number.isFinite(opts.slopeDeg) ? opts.slopeDeg : 0;

  const strideGLB = strideMM * GLB_PER_MM;
  const liftGLB = liftMM * GLB_PER_MM;

  const bt = { ...baseBodyTransform };
  const phase = tSec * freq;

  if (mode === 'step_over_obstacle') {
    bt.y_glb = ACTIVE_GEOM.HEIGHT + 30 * GLB_PER_MM + 0.005 * Math.sin(phase * 4 * Math.PI);
    bt.pitch_deg = 2.0 * Math.sin(phase * 2 * Math.PI);
    bt.roll_deg = 1.5 * Math.cos(phase * 2 * Math.PI);
  } else if (mode === 'crab_lateral') {
    bt.y_glb = ACTIVE_GEOM.HEIGHT + 0.004 * Math.sin(phase * 4 * Math.PI);
    bt.roll_deg = 2.2 * Math.sin(phase * 2 * Math.PI);
    bt.pitch_deg = 0;
  } else if (mode === 'slope_climb') {
    bt.y_glb = ACTIVE_GEOM.HEIGHT - 4 * GLB_PER_MM + 0.005 * Math.sin(phase * 4 * Math.PI);
    bt.pitch_deg = clamp(slopeDeg * 0.28, 0, 8) + 1.2 * Math.sin(phase * 2 * Math.PI);
    bt.roll_deg = 1.1 * Math.cos(phase * 2 * Math.PI);
  } else {
    bt.y_glb = ACTIVE_GEOM.HEIGHT + 0.006 * Math.sin(phase * 4 * Math.PI);
    bt.pitch_deg = 1.4 * Math.sin(phase * 2 * Math.PI);
    bt.roll_deg = 1.2 * Math.cos(phase * 2 * Math.PI);
  }

  const joints = {};
  const phaseState = {};
  const grounded = {};
  const tempFeet = {};
  const socketAzMap = opts.socketAzMap || SOCKET_AZ_DEG;

  for (const code of LEG_CODES) {
    const grp = GAIT_GROUP[code];
    const pairIdx = Number(code[1]) - 1;
    const u = (phase + 0.5 * grp + 0.035 * pairIdx) % 1;
    const isStance = u < duty;
    let progress = 0;
    let dzLift = 0;

    if (isStance) {
      const s = u / duty;
      progress = 0.5 - s;
      dzLift = 0;
    } else {
      const v = (u - duty) / (1 - duty);
      progress = -0.5 + smoothStep(v);
      dzLift = liftGLB * Math.pow(Math.sin(Math.PI * v), 1.6);
    }

    const spanScale = mode === 'step_over_obstacle' ? 0.94 : mode === 'slope_climb' ? 0.97 : 1.0;
    const nom = nominalFootInWorldGLB(code, { ...bt, pitch_deg: 0, roll_deg: 0 }, spanScale);
    let tx = nom[0], ty = dzLift, tz = nom[2];

    if (mode === 'crab_lateral') {
      tx += progress * strideGLB;
    } else {
      tz += progress * strideGLB;
    }

    const res = solveLegIK(code, [tx, ty, tz], bt, tempFeet, socketAzMap);
    joints[code] = res.joints;
    tempFeet[code] = res.fk.foot;
    grounded[code] = isStance;
    phaseState[code] = { u, isStance, liftMm: +(dzLift * MM_PER_GLB).toFixed(1) };
  }

  return {
    bodyTransform: bt,
    joints,
    grounded,
    phaseState,
    pedicelPitchDeg: mode === 'step_over_obstacle'
      ? 11 + 2 * Math.sin(phase * 2 * Math.PI)
      : mode === 'slope_climb'
        ? 8 + 1.5 * Math.sin(phase * 2 * Math.PI)
        : 5 + 1.5 * Math.sin(phase * 2 * Math.PI),
  };
}
