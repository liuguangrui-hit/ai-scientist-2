/**
 * Centarion CX-9 — Analytical 3-DOF Leg IK, Hydraulic Cylinder Kinematics,
 * Parametric Stance Splay Coupling, Sunlit Desert Terrain Heightfield,
 * Metachronal Sand Walking Gait & Subterranean Burrowing Dive Trajectory Solver.
 *
 * Coordinate convention (unified with CAD/FEA/DEM/MuJoCo):
 *   +Z forward (cutterhead at z ≈ +4.7..+5.9 m)
 *   +Y up (ground datum Y = 0, nominal hull centerline Y = 1.65 m)
 *   +X right (L legs at x = -1.05 m, R legs at x = +1.05 m)
 */

export const RIG_SPEC = {
  totalLength: 11.4,
  hullCenterY: 1.65,
  hipLocalY: -0.17, // 1.65 - 0.17 = 1.48 m nominal hip height
  hipHalfWidth: 1.05,
  bayZ: [3.2, 2.0, 0.8, -0.4, -1.6, -2.8],
  headPivotZ: 4.12,
  tailPivotZ: -3.45,
  // 7 physical reactor core stations along the continuous power spine
  coreStations: [
    { id: 'Core.01', label: '机首主反应堆', bay: 'head', localZ: 4.05 },
    { id: 'Core.02', label: 'S01 动力堆芯', bay: 0, localZ: 3.2 },
    { id: 'Core.03', label: 'S02 动力堆芯', bay: 1, localZ: 2.0 },
    { id: 'Core.04', label: 'S03 动力堆芯', bay: 2, localZ: 0.8 },
    { id: 'Core.05', label: 'S04 动力堆芯', bay: 3, localZ: -0.4 },
    { id: 'Core.06', label: 'S05 动力堆芯', bay: 4, localZ: -1.6 },
    { id: 'Core.07', label: 'S06/尾舱堆芯', bay: 5, localZ: -2.8 },
  ],
  leg: {
    L0: 0.22,       // hip turret outward offset
    L1: 1.35,       // upper Q345D box-beam boom
    L2: 1.45,       // lower telescoping heavy leg
    clawDrop: 0.24, // ankle pivot to claw tip penetration datum
    yawMin: -0.68,
    yawMax: 0.68,
    hipPitchMin: -0.62,
    hipPitchMax: 1.08,
    kneePitchMin: -2.35,
    kneePitchMax: -0.32,
    stanceOutX: 2.52, // nominal foot X distance from centerline (at 42 deg splay)
    braceOutX: 2.68,  // wider braced excavation stance (at 42 deg splay)
    defaultSplayDeg: 42,
  },
  cutter: {
    diameter: 2.40,
    radius: 1.20,
    bladeCount: 18,
    orangeBladeIndices: [0, 9],
    feedMin: 0.0,
    feedMax: 0.85,
    augerGearRatio: 1.25,
    nominalRpm: 18.0,
    nominalThrustKn: 180.0,
    nominalTorqueKnm: 95.0,
  },
};

export const LEG_IDS = [
  'leg_L1', 'leg_R1',
  'leg_L2', 'leg_R2',
  'leg_L3', 'leg_R3',
  'leg_L4', 'leg_R4',
  'leg_L5', 'leg_R5',
  'leg_L6', 'leg_R6',
];

export const LEG_DEFS = LEG_IDS.map((id) => {
  const isRight = id.startsWith('leg_R');
  const index = parseInt(id.slice(5), 10) - 1; // 0..5
  return {
    id,
    side: isRight ? 1 : -1,
    sideCode: isRight ? 'R' : 'L',
    bayIndex: index,
    z: RIG_SPEC.bayZ[index],
    hipX: (isRight ? 1 : -1) * RIG_SPEC.hipHalfWidth,
    hipY: RIG_SPEC.hullCenterY + RIG_SPEC.hipLocalY,
    labelZh: `${isRight ? '右' : '左'}${index + 1}号锚固步足`,
    labelEn: `${isRight ? 'Right' : 'Left'} Anchor Leg #${index + 1}`,
  };
});

export function clamp(v, lo, hi) {
  return v < lo ? lo : v > hi ? hi : v;
}

export function lerp(a, b, t) {
  return a + (b - a) * t;
}

export function smoothstep(edge0, edge1, x) {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

/**
 * Continuous procedural desert dune sand terrain heightfield.
 */
export function terrainHeight(x, z, scrollZ = 0) {
  const zs = z + scrollZ;
  const ripple =
    0.022 * Math.sin(zs * 0.55 + x * 0.22) +
    0.012 * Math.cos(zs * 1.15 - x * 0.48);

  const absX = Math.abs(x);
  const corridor = smoothstep(4.6, 15.0, absX);
  const farZ = smoothstep(11.0, 26.0, Math.abs(z));
  const duneMask = Math.max(corridor, farZ * 0.72);

  const dunePrimary =
    1.15 * Math.sin(x * 0.065 + zs * 0.042 + 0.6) +
    0.72 * Math.cos(x * 0.11 - zs * 0.075 + 1.2) +
    0.45 * Math.sin((x + zs) * 0.09);

  const duneElevation = duneMask * (0.68 + 0.58 * dunePrimary);
  return ripple + duneElevation;
}

/**
 * Exact analytical 3-DOF Inverse Kinematics for one heavy anchor leg.
 */
export function solveLegIK(targetLocal, side) {
  const { L0, L1, L2, clawDrop, yawMin, yawMax, hipPitchMin, hipPitchMax, kneePitchMin, kneePitchMax } = RIG_SPEC.leg;

  const rawOutX = side * targetLocal.dx;
  const outX = Math.max(0.32, rawOutX);
  const dz = targetLocal.dz;

  const rawYaw = Math.atan2(dz, outX);
  const yaw = clamp(rawYaw, yawMin, yawMax);

  const horizDist = Math.hypot(outX, dz);
  const r = Math.max(0.20, horizDist - L0);
  const v = targetLocal.dy + clawDrop;

  const rawD = Math.hypot(r, v);
  const dMin = Math.abs(L2 - L1) + 0.42;
  const dMax = (L1 + L2) * 0.988;
  const D = clamp(rawD, dMin, dMax);
  const reachable = rawD >= dMin && rawD <= dMax && Math.abs(rawYaw) <= yawMax + 0.05;

  const alpha = Math.atan2(v, r);
  const cosBeta = clamp((L1 * L1 + D * D - L2 * L2) / (2 * L1 * D), -1, 1);
  const beta = Math.acos(cosBeta);

  const cosGamma = clamp((L1 * L1 + L2 * L2 - D * D) / (2 * L1 * L2), -1, 1);
  const gamma = Math.acos(cosGamma);

  const hipPitch = clamp(alpha + beta, hipPitchMin, hipPitchMax);
  const kneePitch = clamp(-(Math.PI - gamma), kneePitchMin, kneePitchMax);
  const anklePitch = -(hipPitch + kneePitch);

  const fk = forwardLegKinematics(yaw, hipPitch, kneePitch, side);

  return {
    yaw,
    hipPitch,
    kneePitch,
    anklePitch,
    reachable,
    reachRatio: clamp(rawD / dMax, 0, 1.25),
    kneeLocal: fk.kneeLocal,
    ankleLocal: fk.ankleLocal,
    tipLocal: fk.tipLocal,
  };
}

/**
 * Exact 3-DOF Forward Kinematics verifying hip -> knee -> ankle -> claw tip.
 */
export function forwardLegKinematics(yaw, hipPitch, kneePitch, side) {
  const { L0, L1, L2, clawDrop } = RIG_SPEC.leg;
  const rKnee = L0 + L1 * Math.cos(hipPitch);
  const yKnee = L1 * Math.sin(hipPitch);

  const lowerAngle = hipPitch + kneePitch;
  const rAnkle = rKnee + L2 * Math.cos(lowerAngle);
  const yAnkle = yKnee + L2 * Math.sin(lowerAngle);

  const cy = Math.cos(yaw);
  const sy = Math.sin(yaw);

  return {
    kneeLocal: { x: side * rKnee * cy, y: yKnee, z: rKnee * sy },
    ankleLocal: { x: side * rAnkle * cy, y: yAnkle, z: rAnkle * sy },
    tipLocal: { x: side * rAnkle * cy, y: yAnkle - clawDrop, z: rAnkle * sy },
  };
}

/**
 * Sample articulated spine centerline during subterranean burrowing dive.
 */
export function sampleDiveSpine(sLocal, diveProgress) {
  const p = clamp(diveProgress, 0, 1);
  if (p <= 1e-4) {
    return {
      x: 0,
      y: RIG_SPEC.hullCenterY,
      z: sLocal,
      pitch: 0,
      submerged: 0,
    };
  }

  const diveAngle = (30.5 * Math.PI) / 180;
  const travel = p * 11.8;
  const sAlong = sLocal + travel;
  const zBend = 2.6;
  const blendLen = 3.8;

  const pitchAt = (s) => {
    const t = smoothstep(zBend - blendLen * 0.35, zBend + blendLen * 1.15, s);
    return diveAngle * t;
  };

  const steps = 18;
  const sStart = -5.8;
  const totalSpan = sAlong - sStart;
  const ds = totalSpan / steps;
  let z = sStart - travel;
  let y = RIG_SPEC.hullCenterY;

  for (let i = 0; i < steps; i++) {
    const sm = sStart + (i + 0.5) * ds;
    const th = pitchAt(sm);
    z += Math.cos(th) * ds;
    y -= Math.sin(th) * ds;
  }

  const initialDip = smoothstep(0.0, 0.18, p) * 0.32;
  y -= initialDip;
  z += travel * 0.42;

  const pitch = pitchAt(sAlong);
  const submerged = clamp((0.35 - y) / 1.4, 0, 1);

  return { x: 0, y, z, pitch, submerged };
}

/**
 * Compute full articulated body + 12-leg gait kinematics for the current frame.
 * Couples smoothly to live parametric leg splay angle (`state.parametric.legSplayDeg`).
 */
export function computeRigKinematics(state) {
  const {
    action,
    walkCycle,
    diveProgress,
    terrainScrollZ,
    chassisOffset,
    legManualOffsets,
    headPitchBias = 0,
    parametric,
  } = state;

  // Dynamic parametric radial stance width derived from LEG_SPLAY_DEG (28..48 deg, default 42 deg)
  const splayDeg = clamp(Number(parametric?.legSplayDeg ?? RIG_SPEC.leg.defaultSplayDeg), 28, 48);
  const splayDeltaRad = ((splayDeg - 42) * Math.PI) / 180;
  const splayOutDelta = Math.sin(splayDeltaRad) * 1.85; // ~ -0.45 m at 28 deg, +0.19 m at 48 deg
  const dynStanceOutX = clamp(RIG_SPEC.leg.stanceOutX + splayOutDelta, 1.98, 2.86);
  const dynBraceOutX = clamp(RIG_SPEC.leg.braceOutX + splayOutDelta, 2.08, 2.94);

  const isWalk = action === 'walk';
  const isDive = action === 'dive' || diveProgress > 0.002;
  const isExcavate = action === 'excavate';

  const walkHeave = isWalk ? Math.sin(walkCycle * Math.PI * 4) * 0.035 : 0;
  const walkRoll = isWalk ? Math.sin(walkCycle * Math.PI * 2) * 0.016 : 0;
  const excVibration = isExcavate || isDive ? Math.sin(state.simTime * 34.0) * 0.006 : 0;

  const bays = RIG_SPEC.bayZ.map((zNom, i) => {
    const sp = sampleDiveSpine(zNom, diveProgress);
    const waveYaw = isWalk ? Math.sin(walkCycle * Math.PI * 2 - i * 0.62) * 0.022 : 0;
    const waveX = isWalk ? Math.sin(walkCycle * Math.PI * 2 - i * 0.62) * 0.045 : 0;
    return {
      index: i,
      x: sp.x + chassisOffset.x + waveX,
      y: sp.y + chassisOffset.y + walkHeave + excVibration,
      z: sp.z + chassisOffset.z,
      pitch: sp.pitch,
      yaw: waveYaw,
      roll: walkRoll,
      submerged: sp.submerged,
    };
  });

  const headSp = sampleDiveSpine(RIG_SPEC.headPivotZ, diveProgress);
  const head = {
    x: headSp.x + chassisOffset.x,
    y: headSp.y + chassisOffset.y + walkHeave + excVibration,
    z: headSp.z + chassisOffset.z,
    pitch: headSp.pitch + headPitchBias + (isDive ? 0.06 * smoothstep(0, 0.25, diveProgress) : 0),
    yaw: isWalk ? Math.sin(walkCycle * Math.PI * 2 + 0.5) * 0.024 : 0,
    roll: walkRoll * 0.7,
    submerged: headSp.submerged,
  };

  const tailSp = sampleDiveSpine(RIG_SPEC.tailPivotZ, diveProgress);
  const tail = {
    x: tailSp.x + chassisOffset.x,
    y: tailSp.y + chassisOffset.y + walkHeave,
    z: tailSp.z + chassisOffset.z,
    pitch: tailSp.pitch,
    yaw: isWalk ? Math.sin(walkCycle * Math.PI * 2 - 4.0) * 0.025 : 0,
    roll: walkRoll,
    submerged: tailSp.submerged,
  };

  const legs = {};
  let groundedCount = 0;

  const dutyFactor = 0.68;
  const strideLen = 0.86;
  const stepLift = 0.34;
  const grouserDepthM = clamp(Number(parametric?.grouserDepthMm ?? 220) / 1000, 0.08, 0.26);
  const clawBiteExtra = (grouserDepthM - 0.22) * 0.16;

  for (const def of LEG_DEFS) {
    const bay = bays[def.bayIndex];
    const manual = legManualOffsets[def.id];

    const cp = Math.cos(bay.pitch);
    const sp = Math.sin(bay.pitch);
    const hipLocalY = RIG_SPEC.hipLocalY;
    const hipWorldX = bay.x + def.hipX;
    const hipWorldY = bay.y + hipLocalY * cp;
    const hipWorldZ = bay.z + hipLocalY * sp;

    let footX;
    let footY;
    let footZ;
    let inStance = true;
    let swingPhase = 0;
    let foldedRatio = 0;

    if (manual && manual.active) {
      footX = manual.x;
      footY = manual.y;
      footZ = manual.z;
      const gnd = terrainHeight(footX, footZ, terrainScrollZ);
      inStance = footY <= gnd + 0.08;
    } else if (isDive) {
      const buryFold = smoothstep(1.35, 0.25, bay.y);
      foldedRatio = buryFold;

      if (buryFold < 0.72) {
        const pushPhase = ((walkCycle * 1.15 - def.bayIndex * 0.18 + (def.side > 0 ? 0 : 0.5)) % 1 + 1) % 1;
        const pushDuty = 0.76;
        const pushStance = pushPhase < pushDuty;
        const outX = lerp(dynBraceOutX, 1.85, buryFold);
        footX = bay.x + def.side * outX;
        if (pushStance) {
          const u = pushPhase / pushDuty;
          footZ = bay.z + lerp(0.32, -0.36, u);
          footY = terrainHeight(footX, footZ, terrainScrollZ) - 0.05;
          inStance = true;
        } else {
          const u = (pushPhase - pushDuty) / (1 - pushDuty);
          footZ = bay.z + lerp(-0.36, 0.32, u);
          footY = terrainHeight(footX, footZ, terrainScrollZ) + Math.sin(u * Math.PI) * 0.22;
          inStance = false;
        }
      } else {
        footX = bay.x + def.side * 1.55;
        footZ = bay.z - 0.75;
        footY = bay.y - 0.55;
        inStance = true;
      }
    } else if (isWalk) {
      const phase = ((walkCycle - (5 - def.bayIndex) * 0.165 + (def.side > 0 ? 0.5 : 0.0)) % 1 + 1) % 1;
      const outSpread = dynStanceOutX + (def.bayIndex === 0 ? 0.08 : 0);
      footX = bay.x + def.side * outSpread;

      if (phase < dutyFactor) {
        const u = phase / dutyFactor;
        footZ = bay.z + (0.5 - u) * strideLen;
        const gnd = terrainHeight(footX, footZ, terrainScrollZ);
        footY = gnd - 0.025;
        inStance = true;
        swingPhase = 0;
      } else {
        const u = (phase - dutyFactor) / (1 - dutyFactor);
        const sCurve = 0.5 - 0.5 * Math.cos(u * Math.PI);
        footZ = bay.z + (-0.5 + sCurve) * strideLen;
        const gnd = terrainHeight(footX, footZ, terrainScrollZ);
        footY = gnd + Math.sin(u * Math.PI) * stepLift;
        inStance = false;
        swingPhase = u;
      }
    } else {
      const outSpread = isExcavate ? dynBraceOutX : dynStanceOutX;
      const zBias = def.bayIndex === 0 ? 0.22 : def.bayIndex === 5 ? -0.22 : 0.04;
      footX = bay.x + def.side * outSpread;
      footZ = bay.z + zBias;
      const gnd = terrainHeight(footX, footZ, terrainScrollZ);
      footY = gnd - (isExcavate ? 0.07 + clawBiteExtra : 0.02);
      const maxDropY = hipWorldY - 2.35;
      if (footY < maxDropY) {
        footY = maxDropY;
        inStance = false;
      } else {
        inStance = footY <= gnd + 0.06;
      }
    }

    if (inStance) groundedCount++;

    const wx = footX - hipWorldX;
    const wy = footY - hipWorldY;
    const wz = footZ - hipWorldZ;

    const dx = wx;
    const dy = wy * cp + wz * sp;
    const dz = -wy * sp + wz * cp;

    const ik = solveLegIK({ dx, dy, dz }, def.side);

    const solvedTipWorld = {
      x: hipWorldX + ik.tipLocal.x,
      y: hipWorldY + (ik.tipLocal.y * cp - ik.tipLocal.z * sp),
      z: hipWorldZ + (ik.tipLocal.y * sp + ik.tipLocal.z * cp),
    };
    const solvedKneeWorld = {
      x: hipWorldX + ik.kneeLocal.x,
      y: hipWorldY + (ik.kneeLocal.y * cp - ik.kneeLocal.z * sp),
      z: hipWorldZ + (ik.kneeLocal.y * sp + ik.kneeLocal.z * cp),
    };

    legs[def.id] = {
      id: def.id,
      def,
      hipWorld: { x: hipWorldX, y: hipWorldY, z: hipWorldZ },
      kneeWorld: solvedKneeWorld,
      footTarget: { x: footX, y: footY, z: footZ },
      footWorld: solvedTipWorld,
      ik,
      inStance,
      swingPhase,
      foldedRatio,
      manual: Boolean(manual && manual.active),
    };
  }

  const cutterScale = clamp(Number(parametric?.cutterDiameterM ?? RIG_SPEC.cutter.diameter) / RIG_SPEC.cutter.diameter, 0.8, 1.2);
  const cutterNoseOffset = 1.65 * cutterScale + state.cutterFeed;
  const noseY = head.y - Math.sin(head.pitch) * cutterNoseOffset;
  const noseZ = head.z + Math.cos(head.pitch) * cutterNoseOffset;
  const sandAtNose = terrainHeight(head.x, noseZ, terrainScrollZ);
  const burialDepth = Math.max(0, sandAtNose - noseY);

  const samplePoints = [head, ...bays, tail];
  let subSum = 0;
  for (const pt of samplePoints) {
    const sy = terrainHeight(pt.x, pt.z, terrainScrollZ);
    subSum += clamp((sy + 0.35 - pt.y) / 1.45, 0, 1);
  }
  const burialPct = clamp(Math.round((subSum / samplePoints.length) * 100), 0, 100);

  let entryZ = head.z + 1.2;
  let entryFound = false;
  for (let i = 0; i < samplePoints.length - 1; i++) {
    const a = samplePoints[i];
    const b = samplePoints[i + 1];
    if ((a.y <= 0.45 && b.y >= 0.45) || (a.y >= 0.45 && b.y <= 0.45)) {
      const t = clamp((0.45 - a.y) / (b.y - a.y || 1e-5), 0, 1);
      entryZ = lerp(a.z, b.z, t);
      entryFound = true;
      break;
    }
  }
  if (!entryFound && noseY < 0.65) {
    entryZ = lerp(head.z, noseZ, 0.5);
  }

  const strideSpeed = isWalk ? (strideLen / dutyFactor) * state.walkFreq : isDive ? 0.58 : 0.0;

  return {
    head,
    bays,
    tail,
    legs,
    groundedCount,
    burialDepth,
    burialPct,
    entryZ,
    noseY,
    noseZ,
    groundSpeed: strideSpeed,
    splayDeg,
  };
}
