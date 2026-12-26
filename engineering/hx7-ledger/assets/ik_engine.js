// ============================================================================
// HX-7 Ledger 18-DoF Analytic Inverse Kinematics, Gait & Stability Engine
// Exact 1:2 industrial scale (1 rig unit = 0.500 m; all internal lengths in m)
// Pure ESM — zero external dependencies, deterministic, Node-verifiable.
// ============================================================================

export const DEG2RAD = Math.PI / 180;
export const RAD2DEG = 180 / Math.PI;
export const TAU = Math.PI * 2;

export const COXA_LENGTH_M = 0.055; // 55 mm
export const FOOT_RADIUS_M = 0.012; // 12 mm TPU 95A pad

export const DEFAULT_PARAMS = Object.freeze({
  chassis_radius_mm: 250,
  femur_length_mm: 150,
  tibia_length_mm: 215,
  leg_wall_mm: 7.0,
  stand_height_mm: 130,
});

export const PARAM_LIMITS = Object.freeze({
  chassis_radius_mm: [215, 285],
  femur_length_mm: [120, 185],
  tibia_length_mm: [175, 255],
  leg_wall_mm: [4.0, 10.0],
  stand_height_mm: [95, 170],
});

export const JOINT_LIMITS_DEG = Object.freeze({
  yaw: [-45, 45],
  lift: [-55, 75],
  knee: [-135, -25],
});

export const JOINT_LIMITS_RAD = Object.freeze({
  yaw: [-45 * DEG2RAD, 45 * DEG2RAD],
  lift: [-55 * DEG2RAD, 75 * DEG2RAD],
  knee: [-135 * DEG2RAD, -25 * DEG2RAD],
});

// Mount geometry matches original HX-7 rig.js scaled by 0.500 m/unit
export const LEG_DEFS = Object.freeze([
  { id: 'LF', index: 0, label: '左前腿 LF', side: -1, x0: 0.175, z0: -0.100, azDeg: 40 },
  { id: 'LM', index: 1, label: '左中腿 LM', side: -1, x0: 0.000, z0: -0.165, azDeg: 90 },
  { id: 'LR', index: 2, label: '左后腿 LR', side: -1, x0: -0.175, z0: -0.100, azDeg: 140 },
  { id: 'RF', index: 3, label: '右前腿 RF', side: 1, x0: 0.175, z0: 0.100, azDeg: -40 },
  { id: 'RM', index: 4, label: '右中腿 RM', side: 1, x0: 0.000, z0: 0.165, azDeg: -90 },
  { id: 'RR', index: 5, label: '右后腿 RR', side: 1, x0: -0.175, z0: 0.100, azDeg: -140 },
]);

export const GAIT_CONFIGS = Object.freeze({
  tripod: {
    id: 'tripod',
    label: '三角步态',
    period: 0.60,
    air: 0.26,
    high: 0.044,
    obstacleHigh: 0.082,
    speed: 0.24,
    offset: [0, 0.5, 0, 0.5, 0, 0.5],
    torqueFactor: 1.0,
    dutyFactor: 0.567,
  },
  wave: {
    id: 'wave',
    label: '波浪步态',
    period: 2.00,
    air: 0.34,
    high: 0.055,
    obstacleHigh: 0.086,
    speed: 0.075,
    offset: [2 / 6, 1 / 6, 0, 5 / 6, 4 / 6, 3 / 6],
    torqueFactor: 0.82,
    dutyFactor: 0.83,
  },
  ripple: {
    id: 'ripple',
    label: '涟漪步态',
    period: 0.72,
    air: 0.22,
    high: 0.042,
    obstacleHigh: 0.078,
    speed: 0.19,
    offset: [2 / 3, 1 / 3, 0, 1 / 6, 5 / 6, 0.5],
    torqueFactor: 0.92,
    dutyFactor: 0.694,
  },
  fault_5leg: {
    id: 'fault_5leg',
    label: '单腿容错',
    period: 1.40,
    air: 0.24,
    high: 0.048,
    obstacleHigh: 0.076,
    speed: 0.10,
    offset: [0.0, 0.4, 0.8, 0.2, 0.0, 0.6],
    faultLeg: 'RM',
    torqueFactor: 1.24,
    dutyFactor: 0.82,
  },
  lateral_push: {
    id: 'lateral_push',
    label: '侧向冲击',
    period: 0.80,
    air: 0.20,
    high: 0.036,
    obstacleHigh: 0.064,
    speed: 0.08,
    offset: [0, 0.5, 0, 0.5, 0, 0.5],
    torqueFactor: 1.54,
    dutyFactor: 0.75,
  },
});

export function clamp(v, lo, hi) {
  return v < lo ? lo : v > hi ? hi : v;
}

function wrapAngleRad(a) {
  let r = a;
  while (r > Math.PI) r -= TAU;
  while (r < -Math.PI) r += TAU;
  return r;
}

function smoothStep5(q) {
  const x = clamp(q, 0, 1);
  return x * x * x * (10 + x * (-15 + 6 * x));
}

export function getLegGeometry(legDef, params = DEFAULT_PARAMS) {
  const rScale = (params.chassis_radius_mm ?? 250) / 250;
  const C = COXA_LENGTH_M;
  const F = (params.femur_length_mm ?? 150) / 1000;
  const I = (params.tibia_length_mm ?? 215) / 1000;
  const L = I - 0.006; // knee-to-foot-pad-center effective span
  const az = legDef.azDeg * DEG2RAD;
  const mx = legDef.x0 * rScale;
  const mz = legDef.z0 * rScale;
  const reach = C + 0.493 * (F + I);
  const hx = mx + reach * Math.cos(az);
  const hz = mz - reach * Math.sin(az);
  return { C, F, I, L, az, mx, mz, reach, hx, hz, rScale };
}

// Rotate vector by Euler YZX (matches Three.js body.rotation.order = 'YZX')
function applyEulerYZX(vx, vy, vz, rx, ry, rz) {
  // Forward order for Three.js Euler 'YZX': M = Ry * Rz * Rx
  // 1. Rx
  const cx = Math.cos(rx), sx = Math.sin(rx);
  const y1 = cyMul(vy, cx, -vz, sx);
  const z1 = cyMul(vy, sx, vz, cx);
  const x1 = vx;
  // 2. Rz
  const cz = Math.cos(rz), sz = Math.sin(rz);
  const x2 = x1 * cz - y1 * sz;
  const y2 = x1 * sz + y1 * cz;
  const z2 = z1;
  // 3. Ry
  const cy = Math.cos(ry), sy = Math.sin(ry);
  const x3 = x2 * cy + z2 * sy;
  const y3 = y2;
  const z3 = -x2 * sy + z2 * cy;
  return { x: x3, y: y3, z: z3 };
}

function cyMul(a, b, c, d) {
  return a * b + c * d;
}

// Inverse Euler YZX: M^-1 = Rx^-1 * Rz^-1 * Ry^-1
function applyInvEulerYZX(vx, vy, vz, rx, ry, rz) {
  // 1. Ry(-ry)
  const cy = Math.cos(-ry), sy = Math.sin(-ry);
  const x1 = vx * cy + vz * sy;
  const y1 = vy;
  const z1 = -vx * sy + vz * cy;
  // 2. Rz(-rz)
  const cz = Math.cos(-rz), sz = Math.sin(-rz);
  const x2 = x1 * cz - y1 * sz;
  const y2 = x1 * sz + y1 * cz;
  const z2 = z1;
  // 3. Rx(-rx)
  const cx = Math.cos(-rx), sx = Math.sin(-rx);
  const x3 = x2;
  const y3 = y2 * cx - z2 * sx;
  const z3 = y2 * sx + z2 * cx;
  return { x: x3, y: y3, z: z3 };
}

export function computeLegFK(legDef, anglesRad, bodyPose, params = DEFAULT_PARAMS) {
  const g = getLegGeometry(legDef, params);
  const totalYaw = g.az + anglesRad.yaw;
  const cosY = Math.cos(totalYaw);
  const sinY = Math.sin(totalYaw);

  const cLift = Math.cos(anglesRad.lift);
  const sLift = Math.sin(anglesRad.lift);
  const liftKnee = anglesRad.lift + anglesRad.knee;
  const cLK = Math.cos(liftKnee);
  const sLK = Math.sin(liftKnee);

  // Local positions in Chassis frame
  const pMount = { x: g.mx, y: 0, z: g.mz };
  const pLift = {
    x: g.mx + g.C * cosY,
    y: 0,
    z: g.mz - g.C * sinY,
  };
  const rKnee = g.C + g.F * cLift;
  const yKnee = g.F * sLift;
  const pKnee = {
    x: g.mx + rKnee * cosY,
    y: yKnee,
    z: g.mz - rKnee * sinY,
  };
  const rFoot = rKnee + g.L * cLK;
  const yFoot = yKnee + g.L * sLK;
  const pFoot = {
    x: g.mx + rFoot * cosY,
    y: yFoot,
    z: g.mz - rFoot * sinY,
  };

  const toWorld = (pt) => {
    const rot = applyEulerYZX(pt.x, pt.y, pt.z, bodyPose.rx, bodyPose.ry, bodyPose.rz);
    return {
      x: bodyPose.x + rot.x,
      y: bodyPose.y + rot.y,
      z: bodyPose.z + rot.z,
    };
  };

  return {
    mount: toWorld(pMount),
    liftJoint: toWorld(pLift),
    kneeJoint: toWorld(pKnee),
    footCenter: toWorld(pFoot),
  };
}

export function solveLegIK(legDef, targetWorld, bodyPose, params = DEFAULT_PARAMS) {
  const g = getLegGeometry(legDef, params);
  const rel = applyInvEulerYZX(
    targetWorld.x - bodyPose.x,
    targetWorld.y - bodyPose.y,
    targetWorld.z - bodyPose.z,
    bodyPose.rx,
    bodyPose.ry,
    bodyPose.rz
  );

  const vx = rel.x - g.mx;
  const vz = rel.z - g.mz;
  const dy = rel.y;

  const rawYaw = wrapAngleRad(Math.atan2(-vz, vx) - g.az);
  const yaw = clamp(rawYaw, JOINT_LIMITS_RAD.yaw[0], JOINT_LIMITS_RAD.yaw[1]);
  const yawClamped = Math.abs(rawYaw - yaw) > 1e-5;

  const effAz = g.az + yaw;
  const rProj = vx * Math.cos(effAz) - vz * Math.sin(effAz);
  const r = Math.max(0.025, rProj - g.C);

  const minSpan = Math.abs(g.F - g.L) + 0.008;
  const maxSpan = g.F + g.L - 0.004;
  const rawSpan = Math.hypot(r, dy);
  const span = clamp(rawSpan, minSpan, maxSpan);
  const spanClamped = Math.abs(rawSpan - span) > 1e-4;

  const cosKnee = clamp((span * span - g.F * g.F - g.L * g.L) / (2 * g.F * g.L), -1, 1);
  const rawKnee = -Math.acos(cosKnee);
  const knee = clamp(rawKnee, JOINT_LIMITS_RAD.knee[0], JOINT_LIMITS_RAD.knee[1]);
  const kneeClamped = Math.abs(rawKnee - knee) > 1e-5;

  const rawLift = Math.atan2(dy, r) - Math.atan2(g.L * Math.sin(knee), g.F + g.L * Math.cos(knee));
  const lift = clamp(rawLift, JOINT_LIMITS_RAD.lift[0], JOINT_LIMITS_RAD.lift[1]);
  const liftClamped = Math.abs(rawLift - lift) > 1e-5;

  const fk = computeLegFK(legDef, { yaw, lift, knee }, bodyPose, params);

  return {
    id: legDef.id,
    yaw,
    lift,
    knee,
    yawDeg: +(yaw * RAD2DEG).toFixed(2),
    liftDeg: +(lift * RAD2DEG).toFixed(2),
    kneeDeg: +(knee * RAD2DEG).toFixed(2),
    clamped: yawClamped || spanClamped || kneeClamped || liftClamped,
    fk,
  };
}

// 3D segment-to-segment minimum distance for BVH/capsule inter-leg clearance
function segSegDist(a0, a1, b0, b1) {
  const ux = a1.x - a0.x, uy = a1.y - a0.y, uz = a1.z - a0.z;
  const vx = b1.x - b0.x, vy = b1.y - b0.y, vz = b1.z - b0.z;
  const wx = a0.x - b0.x, wy = a0.y - b0.y, wz = a0.z - b0.z;
  const a = ux * ux + uy * uy + uz * uz;
  const b = ux * vx + uy * vy + uz * vz;
  const c = vx * vx + vy * vy + vz * vz;
  const d = ux * wx + uy * wy + uz * wz;
  const e = vx * wx + vy * wy + vz * wz;
  const D = a * c - b * b;
  let sN, sD = D;
  let tN, tD = D;
  if (D < 1e-9) {
    sN = 0; sD = 1; tN = e; tD = c;
  } else {
    sN = b * e - c * d;
    tN = a * e - b * d;
    if (sN < 0) { sN = 0; tN = e; tD = c; }
    else if (sN > sD) { sN = sD; tN = e + b; tD = c; }
  }
  if (tN < 0) {
    tN = 0;
    if (-d < 0) sN = 0;
    else if (-d > a) sN = sD;
    else { sN = -d; sD = a; }
  } else if (tN > tD) {
    tN = tD;
    if (-d + b < 0) sN = 0;
    else if (-d + b > a) sN = sD;
    else { sN = -d + b; sD = a; }
  }
  const sc = Math.abs(sN) < 1e-9 ? 0 : sN / sD;
  const tc = Math.abs(tN) < 1e-9 ? 0 : tN / tD;
  const dx = wx + sc * ux - tc * vx;
  const dy = wy + sc * uy - tc * vy;
  const dz = wz + sc * uz - tc * vz;
  return Math.hypot(dx, dy, dz);
}

const ADJACENT_PAIRS = [
  [0, 1], [1, 2], // LF-LM, LM-LR
  [3, 4], [4, 5], // RF-RM, RM-RR
  [0, 3], [2, 5], // LF-RF, LR-RR
];

const CAPSULE_RADIUS_SUM_M = 0.042; // 21 mm per link capsule radius
const SAFE_CENTERLINE_MIN_M = 0.054; // enforce >= 12 mm physical air gap

export function enforceInterLegClearance(legSolutions, bodyPose, params = DEFAULT_PARAMS) {
  let guarded = false;
  for (let iter = 0; iter < 4; iter++) {
    let anyClose = false;
    for (const [ia, ib] of ADJACENT_PAIRS) {
      const A = legSolutions[ia];
      const B = legSolutions[ib];
      const d1 = segSegDist(A.fk.liftJoint, A.fk.kneeJoint, B.fk.liftJoint, B.fk.kneeJoint);
      const d2 = segSegDist(A.fk.kneeJoint, A.fk.footCenter, B.fk.kneeJoint, B.fk.footCenter);
      const d3 = segSegDist(A.fk.liftJoint, A.fk.kneeJoint, B.fk.kneeJoint, B.fk.footCenter);
      const d4 = segSegDist(A.fk.kneeJoint, A.fk.footCenter, B.fk.liftJoint, B.fk.kneeJoint);
      const dMin = Math.min(d1, d2, d3, d4);
      if (dMin < SAFE_CENTERLINE_MIN_M) {
        anyClose = true;
        guarded = true;
        // Relax yaw toward neutral 0 for both legs proportionally
        A.yaw *= 0.72;
        B.yaw *= 0.72;
        A.yawDeg = +(A.yaw * RAD2DEG).toFixed(2);
        B.yawDeg = +(B.yaw * RAD2DEG).toFixed(2);
        A.fk = computeLegFK(LEG_DEFS[ia], A, bodyPose, params);
        B.fk = computeLegFK(LEG_DEFS[ib], B, bodyPose, params);
      }
    }
    if (!anyClose) break;
  }

  let minCenterDist = Infinity;
  for (const [ia, ib] of ADJACENT_PAIRS) {
    const A = legSolutions[ia];
    const B = legSolutions[ib];
    const dMin = Math.min(
      segSegDist(A.fk.liftJoint, A.fk.kneeJoint, B.fk.liftJoint, B.fk.kneeJoint),
      segSegDist(A.fk.kneeJoint, A.fk.footCenter, B.fk.kneeJoint, B.fk.footCenter),
      segSegDist(A.fk.liftJoint, A.fk.kneeJoint, B.fk.kneeJoint, B.fk.footCenter),
      segSegDist(A.fk.kneeJoint, A.fk.footCenter, B.fk.liftJoint, B.fk.kneeJoint)
    );
    if (dMin < minCenterDist) minCenterDist = dMin;
  }

  const clearanceMm = Math.max(0, (minCenterDist - CAPSULE_RADIUS_SUM_M) * 1000);
  const penetrations = minCenterDist < CAPSULE_RADIUS_SUM_M ? 1 : 0;
  return {
    guarded,
    minClearanceMm: +clearanceMm.toFixed(1),
    penetrations,
  };
}

// 2D Convex Hull (XZ plane) + Signed Static Stability Margin
export function computeSupportPolygon(groundedPoints, comWorld, slopeDeg = 0) {
  const slopeRad = slopeDeg * DEG2RAD;
  // Horizontal gravity projection shifts backward along -X when climbing +X slope
  const comProj = {
    x: comWorld.x - comWorld.y * Math.tan(slopeRad),
    z: comWorld.z,
  };

  if (!groundedPoints || groundedPoints.length < 3) {
    return {
      hull: groundedPoints ? groundedPoints.slice() : [],
      comProj,
      nearestEdgePt: groundedPoints?.[0] ?? comProj,
      marginMm: -25.0,
      stable: false,
    };
  }

  const pts = groundedPoints
    .map((p) => ({ x: p.x, z: p.z }))
    .sort((a, b) => (a.x !== b.x ? a.x - b.x : a.z - b.z));

  const cross = (o, a, b) => (a.x - o.x) * (b.z - o.z) - (a.z - o.z) * (b.x - o.x);

  const lower = [];
  for (const p of pts) {
    while (lower.length >= 2 && cross(lower[lower.length - 2], lower[lower.length - 1], p) <= 0) {
      lower.pop();
    }
    lower.push(p);
  }
  const upper = [];
  for (let i = pts.length - 1; i >= 0; i--) {
    const p = pts[i];
    while (upper.length >= 2 && cross(upper[upper.length - 2], upper[upper.length - 1], p) <= 0) {
      upper.pop();
    }
    upper.push(p);
  }
  lower.pop();
  upper.pop();
  const hull = lower.concat(upper); // CCW in (x, z)

  if (hull.length < 3) {
    return { hull, comProj, nearestEdgePt: hull[0] ?? comProj, marginMm: -15.0, stable: false };
  }

  // Compute signed distance to every CCW edge: inside means left of every directed edge (cross >= 0)
  let minSigned = Infinity;
  let nearestEdgePt = hull[0];
  let allInside = true;

  for (let i = 0; i < hull.length; i++) {
    const a = hull[i];
    const b = hull[(i + 1) % hull.length];
    const ex = b.x - a.x;
    const ez = b.z - a.z;
    const len = Math.hypot(ex, ez) || 1e-9;
    // Left inward normal in (x, z) for CCW hull: (-ez/len, ex/len)
    const signed = ((comProj.x - a.x) * (-ez) + (comProj.z - a.z) * ex) / len;
    if (signed < 0) allInside = false;

    // Closest point on segment AB
    const t = clamp(((comProj.x - a.x) * ex + (comProj.z - a.z) * ez) / (len * len), 0, 1);
    const px = a.x + t * ex;
    const pz = a.z + t * ez;
    const dist = Math.hypot(comProj.x - px, comProj.z - pz);
    const signedDist = signed >= 0 ? dist : -dist;

    if (signedDist < minSigned) {
      minSigned = signedDist;
      nearestEdgePt = { x: px, z: pz };
    }
  }

  const marginMm = +(minSigned * 1000).toFixed(1);
  return {
    hull,
    comProj,
    nearestEdgePt,
    marginMm,
    stable: allInside && marginMm > 0,
  };
}

// Compute complete hexapod pose for given gait time, overrides, body 6-DoF delta, slope, obstacle
export function solveHexapodState({
  time = 0,
  gait = 'tripod',
  playing = false,
  obstacleMode = false,
  slopeDeg = 0,
  params = DEFAULT_PARAMS,
  bodyOffset = { x: 0, y: 0, z: 0, rx: 0, ry: 0, rz: 0 },
  footOffsets = {},
  manualAngles = {},
}) {
  const cfg = GAIT_CONFIGS[gait] || GAIT_CONFIGS.tripod;
  const amount = playing ? 1 : 0;
  const cycle = time / cfg.period;
  const phase = cycle * TAU;
  const slopeRad = slopeDeg * DEG2RAD;

  const baseH = ((params.stand_height_mm ?? 130) / 1000) / Math.max(0.85, Math.cos(slopeRad));
  const bob = 0.0022 * amount * Math.cos(phase * 2);
  const lateralPushRoll = gait === 'lateral_push' ? 0.032 * amount * Math.sin(phase) : 0;
  const faultComShiftZ = gait === 'fault_5leg' ? -0.042 : 0;

  const bodyPose = {
    x: clamp(bodyOffset.x || 0, -0.09, 0.09),
    y: clamp(baseH + (bodyOffset.y || 0) + bob, 0.075, 0.215),
    z: clamp((bodyOffset.z || 0) + faultComShiftZ, -0.09, 0.09),
    rx: clamp((bodyOffset.rx || 0) + 0.008 * amount * Math.sin(phase) + lateralPushRoll, -0.26, 0.26),
    ry: clamp(bodyOffset.ry || 0, -0.45, 0.45),
    rz: clamp((bodyOffset.rz || 0) + 0.005 * amount * Math.sin(phase * 2) + slopeRad * 0.85, -0.35, 0.48),
  };

  const legSolutions = [];
  const groundedPts = [];

  for (const legDef of LEG_DEFS) {
    const g = getLegGeometry(legDef, params);
    const manual = manualAngles[legDef.id];
    const fOff = footOffsets[legDef.id] || { x: 0, y: 0, z: 0 };

    if (manual) {
      const yaw = clamp(manual.yaw, JOINT_LIMITS_RAD.yaw[0], JOINT_LIMITS_RAD.yaw[1]);
      const lift = clamp(manual.lift, JOINT_LIMITS_RAD.lift[0], JOINT_LIMITS_RAD.lift[1]);
      const knee = clamp(manual.knee, JOINT_LIMITS_RAD.knee[0], JOINT_LIMITS_RAD.knee[1]);
      const fk = computeLegFK(legDef, { yaw, lift, knee }, bodyPose, params);
      const groundY = fk.footCenter.x * Math.tan(slopeRad);
      const contact = (fk.footCenter.y - FOOT_RADIUS_M) <= groundY + 0.008;
      if (contact) groundedPts.push({ x: fk.footCenter.x, z: fk.footCenter.z, id: legDef.id });
      legSolutions.push({
        id: legDef.id,
        yaw,
        lift,
        knee,
        yawDeg: +(yaw * RAD2DEG).toFixed(2),
        liftDeg: +(lift * RAD2DEG).toFixed(2),
        kneeDeg: +(knee * RAD2DEG).toFixed(2),
        clamped: false,
        contact,
        target: fk.footCenter,
        fk,
      });
      continue;
    }

    const isFaultLeg = cfg.faultLeg === legDef.id;
    let dx = 0;
    let liftH = 0;
    if (isFaultLeg) {
      liftH = 0.088; // permanently lifted clear in 5-leg fault-tolerant mode
    } else if (amount > 0) {
      const p = ((cycle - cfg.offset[legDef.index]) % 1 + 1) % 1;
      const swing = cfg.air / cfg.period;
      const moving = p < swing;
      const q = moving ? p / swing : 1;
      dx = amount * cfg.speed * cfg.period * ((moving ? smoothStep5(q) : 1) - p - 0.5 * (1 - swing));
      const peakH = obstacleMode ? cfg.obstacleHigh : cfg.high;
      liftH = moving ? amount * peakH * 64 * Math.pow(q * (1 - q), 3) : 0;
    }

    const tx = g.hx + dx + (fOff.x || 0);
    const tz = g.hz + (fOff.z || 0);
    const groundY = tx * Math.tan(slopeRad);
    const ty = Math.max(groundY + FOOT_RADIUS_M, groundY + FOOT_RADIUS_M + liftH + (fOff.y || 0));

    const sol = solveLegIK(legDef, { x: tx, y: ty, z: tz }, bodyPose, params);
    const footBottomY = sol.fk.footCenter.y - FOOT_RADIUS_M;
    const contact = !isFaultLeg && liftH < 0.003 && (fOff.y || 0) < 0.006 && footBottomY <= groundY + 0.012;
    sol.contact = contact;
    sol.target = { x: tx, y: ty, z: tz };
    if (contact) groundedPts.push({ x: sol.fk.footCenter.x, z: sol.fk.footCenter.z, id: legDef.id });
    legSolutions.push(sol);
  }

  const clearance = enforceInterLegClearance(legSolutions, bodyPose, params);
  const support = computeSupportPolygon(groundedPts, bodyPose, slopeDeg);

  return {
    bodyPose,
    legs: legSolutions,
    groundedCount: groundedPts.length,
    clearance,
    support,
  };
}

// Parametric coupled mass, torque, Von Mises & SF calculator
export function computeParametricMetrics(params = DEFAULT_PARAMS, simOpts = {}) {
  const R = params.chassis_radius_mm ?? 250;
  const F = params.femur_length_mm ?? 150;
  const I = params.tibia_length_mm ?? 215;
  const W = params.leg_wall_mm ?? 7.0;
  const H = params.stand_height_mm ?? 130;

  const slopeDeg = simOpts.slopeDeg ?? 0;
  const payloadKg = simOpts.payloadKg ?? 0;
  const gait = simOpts.gait ?? 'tripod';
  const cfg = GAIT_CONFIGS[gait] || GAIT_CONFIGS.tripod;

  // Mass breakdown (calibrated to dry_mass_kg = 7.00 kg at nominal parameters)
  // Fixed electronics + 18 servos + 6S battery + turret optics = 4.25 kg
  // Chassis shell + dual 6061-T6 deck plates = 1.65 kg * (R/250)^1.75
  // 6 PA12-CF15 leg structures = 1.10 kg * ((F+I)/365) * (W/7.0)^0.85
  const mChassis = 1.65 * Math.pow(R / 250, 1.75);
  const mLegs = 1.10 * ((F + I) / 365) * Math.pow(W / 7.0, 0.85);
  const dryMassKg = +(4.25 + mChassis + mLegs).toFixed(2);
  const totalMassKg = +(dryMassKg + payloadKg).toFixed(2);

  // Lever arm and joint load estimation
  const reachFactor = (55 + 0.493 * (F + I)) / 235;
  const heightLoadFactor = 1.0 + 0.0018 * (130 - H); // deeper crouch increases knee/femur horizontal moment slightly
  const slopeFactor = 1.0 + 0.026 * slopeDeg + 0.00055 * slopeDeg * slopeDeg;

  // Nominal flat tripod peak torque ~ 5.48 N*m (servo_cont=6.2, servo_peak=15.0, alert>12.0)
  const peakTorqueNm = +(
    5.48 *
    (totalMassKg / 7.0) *
    reachFactor *
    heightLoadFactor *
    slopeFactor *
    cfg.torqueFactor
  ).toFixed(2);

  // PA12-CF15 Femur bending stress (CalculiX 2.21 C3D10 Fine 2.5G impact anchor, yield = 82 MPa)
  // Exact CalculiX anchor at W=7.0 mm, F=150 mm, 8.5 kg rated loaded: 8.378 MPa (SF = 9.79); 7.0 kg dry: 6.90 MPa (SF = 11.88)
  const sectionModulusRatio = Math.pow(W / 7.0, 0.985);
  const momentArmRatio = (F / 150) * (totalMassKg / 8.5) * (1 + 0.019 * slopeDeg) * (0.88 + 0.12 * cfg.torqueFactor);
  const femurVmMpa = +(8.378 * momentArmRatio / sectionModulusRatio).toFixed(2);
  const femurSF = +(82.0 / Math.max(1.0, femurVmMpa)).toFixed(2);

  // Static stability margin estimate for nominal stance
  const stanceRadiusMm = R * 0.72 + (55 + 0.493 * (F + I)) * 0.56;
  const slopeShiftMm = H * Math.tan(slopeDeg * DEG2RAD);
  const gaitMarginScale = gait === 'wave' ? 1.14 : gait === 'ripple' ? 1.05 : gait === 'fault_5leg' ? 0.74 : 1.0;
  const estMarginMm = +(Math.max(-20, (stanceRadiusMm * 0.455 * gaitMarginScale) - slopeShiftMm)).toFixed(1);

  return {
    dryMassKg,
    totalMassKg,
    peakTorqueNm,
    femurVmMpa,
    femurSF,
    estMarginMm,
    overload: femurSF < 2.0 || peakTorqueNm > 12.0,
  };
}
