import { mergeGeometries } from './vendor/BufferGeometryUtils.js';
// Odonata 07 — Upgraded Self-Contained 3D Mechanical Rig (SOP v1.1)
// Imports authentic geometry strictly from local ./model/*.js (100% inside site/).
// Features:
//   1. 4-Channel Thorax Grashof Crank-Rocker & 2-Stage Micro-Brushless Spur Reduction Gearbox
//   2. Articulated 3-Joint Multi-Segment Trim Abdomen (seg1 -> seg2 -> seg3)
//   3. 4-Wing Independent Sweep + Flap (±48°) + AoA Pitch (±50°) + Wing-Vein Strata Explode
//   4. Draggable 3D Cross-Section Clipping Plane (X/Y/Z) + Emerald Guide Frame
//   5. Overlays: Avatar Skeleton, Collision Proxy Capsules, Aero LEV + Wake, FEA Stress, Wing Cp, 6-DoF Stability
//   6. 8-Stage Physical Assembly Sequence Animation (Module D)

import {
  T, M, PI, TAU, Z, V, v, mix, sum, polar,
  group, mesh, bar, ball, box, ring, washer, wire, screw, spur
} from './model/kit.js';
import { addHead } from './model/head.js';
import { addDrive, addTail } from './model/drive.js';
import { addLegs } from './model/legs.js';
import { makeWing } from './model/wing.js';

export const DEG2RAD = PI / 180;
export const RAD2DEG = 180 / PI;
export const WING_IDS = ['LF', 'RF', 'LR', 'RR'];
export const ABDOMEN_IDS = ['seg1', 'seg2', 'seg3'];

export const LIMITS = {
  flap_deg: [-48, 48],
  pitch_deg: [-50, 50],
  sweep_deg: [-15, 78],
  abdomen_pitch_deg: [-35, 35],
  abdomen_yaw_deg: [-28, 28],
  body_y: [-1.4, 3.8],
  body_xz: [-6.5, 6.5],
  body_rot_deg: [-45, 45],
  freq_hz: [0, 24]
};

export function clamp(x, lo, hi) {
  return Math.max(lo, Math.min(hi, x));
}

const minJerk = u => {
  const c = clamp(u, 0, 1);
  return c * c * c * (10 + c * (-15 + 6 * c));
};

// Scientific Turbo colormap (0..1 -> [r, g, b])
export function turboRGB(t) {
  const x = clamp(t, 0, 1);
  const r = clamp(0.13572138 + x * (4.61539260 + x * (-42.66032258 + x * (132.13108234 + x * (-152.94239396 + x * 59.28637943)))), 0, 1);
  const g = clamp(0.09140261 + x * (2.19418839 + x * (4.84296658 + x * (-14.18503333 + x * (4.27729857 + x * 2.82956604)))), 0, 1);
  const b = clamp(0.10667330 + x * (12.64194608 + x * (-60.58204836 + x * (110.36276771 + x * (-89.90310912 + x * 27.34824973)))), 0, 1);
  return [r, g, b];
}

// Diverging Cp suction pressure colormap (0 = low suction blue -> 0.5 = emerald -> 1.0 = peak LEV suction red-orange)
function cpColorRGB(t) {
  const x = clamp(t, 0, 1);
  if (x < 0.35) {
    const k = x / 0.35;
    return [0.09 + 0.02 * k, 0.28 + 0.48 * k, 0.78 + 0.12 * k];
  }
  if (x < 0.68) {
    const k = (x - 0.35) / 0.33;
    return [0.11 + 0.78 * k, 0.76 + 0.14 * k, 0.90 - 0.66 * k];
  }
  const k = (x - 0.68) / 0.32;
  return [0.89 + 0.09 * k, 0.90 - 0.66 * k, 0.24 - 0.16 * k];
}

// Engineering metallic finishes for internal 4-channel gearbox & crank-rocker
const ENG_MAT = {
  brass: new T.MeshStandardMaterial({ name: 'Brass gear alloy', color: '#c99742', metalness: 0.86, roughness: 0.24 }),
  copper: new T.MeshStandardMaterial({ name: 'Stator copper winding', color: '#c46431', metalness: 0.88, roughness: 0.28 }),
  steelGear: new T.MeshStandardMaterial({ name: 'Hardened spur steel', color: '#8f98a6', metalness: 0.88, roughness: 0.22 }),
  motorBell: new T.MeshStandardMaterial({ name: 'Anodized motor bell', color: '#1b2c27', metalness: 0.72, roughness: 0.26 }),
  crankArm: new T.MeshStandardMaterial({ name: '7075-T6 crank arm', color: '#d8dde3', metalness: 0.92, roughness: 0.18 }),
  couplerRod: new T.MeshStandardMaterial({ name: 'Carbon-Ti coupler', color: '#10b96e', metalness: 0.45, roughness: 0.24 }),
  rockerHorn: new T.MeshStandardMaterial({ name: 'Rocker horn titanium', color: '#aeb5bf', metalness: 0.88, roughness: 0.20 }),
  knuckle: new T.MeshStandardMaterial({ name: 'Abdomen gimbal ring', color: '#394048', metalness: 0.76, roughness: 0.26 }),
  carrier: new T.MeshStandardMaterial({ name: '6061-T6 gearbox plate', color: '#272c33', metalness: 0.65, roughness: 0.32 })
};

function solveCircleIntersection2D(o2x, o2y, L2, bx, by, L3, branchSign = 1) {
  const dx = bx - o2x;
  const dy = by - o2y;
  let d = Math.hypot(dx, dy);
  const minD = Math.abs(L3 - L2) + 1e-4;
  const maxD = (L2 + L3) - 1e-4;
  if (d < 1e-6) return { x: o2x, y: o2y + L2, valid: false };
  const clampedD = clamp(d, minD, maxD);
  const ux = dx / d;
  const uy = dy / d;
  const a = (L2 * L2 - L3 * L3 + clampedD * clampedD) / (2 * clampedD);
  const hSq = Math.max(0, L2 * L2 - a * a);
  const h = Math.sqrt(hSq);
  const px = o2x + a * ux;
  const py = o2y + a * uy;
  return {
    x: px + branchSign * h * (-uy),
    y: py + branchSign * h * ux,
    valid: true
  };
}

function orientLinkMesh(meshObj, ax, ay, bx, by, z) {
  const dx = bx - ax;
  const dy = by - ay;
  const len = Math.max(1e-4, Math.hypot(dx, dy));
  meshObj.position.set((ax + bx) * 0.5, (ay + by) * 0.5, z);
  meshObj.rotation.set(0, 0, Math.atan2(dy, dx) - PI * 0.5);
  meshObj.scale.set(1, len, 1);
}

// Build Articulated 3-Joint Abdomen by reparenting authentic addTail() sub-assemblies
function buildArticulatedAbdomen(root) {
  const temp = new T.Group();
  addTail(temp);
  const srcAbdomen = temp.getObjectByName('D05_Abdomen');

  const abdomenRoot = group(root, 'D05_Abdomen', [0, 0, 0], [0, 0, -0.55], 'tail');
  abdomenRoot.userData.subsystem = 'abdomen';

  const z1 = -1.42;
  const z2 = -2.20;
  const z3 = -3.28;

  const seg1 = group(abdomenRoot, 'abdomen_seg1', [0, 0, z1], [0, 0, -0.35], 'tail');
  seg1.userData.abdomenSeg = 'seg1';
  const seg2 = group(seg1, 'abdomen_seg2', [0, 0, z2 - z1], [0, 0, -0.65], 'tail');
  seg2.userData.abdomenSeg = 'seg2';
  const seg3 = group(seg2, 'abdomen_seg3', [0, 0, z3 - z2], [0, 0, -0.85], 'tail');
  seg3.userData.abdomenSeg = 'seg3';

  function addKnuckle(parentSeg, label, radius) {
    const k = group(parentSeg, `Knuckle_${label}`, [0, 0, 0]);
    washer(k, `${label} gimbal collar`, [0, 0, 0], radius, radius * 0.66, 0.11, ENG_MAT.knuckle);
    ring(k, `${label} seal`, [0, 0, 0.048], radius * 0.94, 0.022, M.green);
    ring(k, `${label} aft seal`, [0, 0, -0.048], radius * 0.90, 0.018, M.steel);
    for (const side of [-1, 1]) {
      bar(k, `${label} pitch pin ${side > 0 ? 'R' : 'L'}`, [side * (radius - 0.04), 0, 0], [side * (radius + 0.07), 0, 0], 0.036, M.silver, 0.036, 12);
    }
    return k;
  }

  addKnuckle(seg1, 'Abdomen_J1', 0.44);
  addKnuckle(seg2, 'Abdomen_J2', 0.39);
  addKnuckle(seg3, 'Abdomen_J3', 0.31);

  bar(seg1, 'Abdomen spine 1', [0, 0, 0.14], [0, 0, z2 - z1], 0.23, M.graphite, 0.28, 28);
  bar(seg2, 'Abdomen spine 2', [0, 0, 0.04], [0, 0, z3 - z2], 0.19, M.graphite, 0.23, 28);
  bar(seg3, 'Abdomen spine 3', [0, 0, 0.04], [0, 0, -0.22], 0.15, M.graphite, 0.19, 24);

  const moveChild = (childName, targetSeg, segOriginZ, customDelta = null) => {
    const obj = srcAbdomen.getObjectByName(childName);
    if (!obj) return;
    srcAbdomen.remove(obj);
    obj.position.z = obj.position.z - segOriginZ;
    if (customDelta) obj.userData.delta = customDelta;
    targetSeg.add(obj);
  };

  moveChild('Conical_fairing', seg1, z1, [0, 0, -0.30]);
  moveChild('Tail_clutch', seg1, z1, [0, 0, -0.68]);
  moveChild('Retainer_0', seg2, z2, [0, 0.62, -0.45]);
  moveChild('Retainer_1', seg2, z2, [0, 0.78, -0.70]);
  moveChild('Retainer_2', seg2, z2, [0, 0.94, -0.95]);
  moveChild('Accumulator', seg2, z2, [0, 0, -0.95]);
  moveChild('Stinger', seg3, z3, [0, 0, -1.25]);

  const tagSeg = (segObj, segId) => {
    segObj.traverse(o => {
      if (o.isMesh && !o.userData.abdomenSeg) {
        o.userData.abdomenSeg = segId;
        o.userData.subsystem = 'abdomen';
      }
    });
  };
  tagSeg(seg3, 'seg3');
  tagSeg(seg2, 'seg2');
  tagSeg(seg1, 'seg1');

  return { abdomenRoot, segments: { seg1, seg2, seg3 } };
}

// Build 4-Wing Independent Hierarchy (wing_sweep -> wing_flap -> wing_pitch -> Blade)
function buildUpgradedWings(root) {
  const wings = {};
  const wingMeshes = [];

  for (const s of [-1, 1]) {
    for (const front of [true, false]) {
      const id = (s < 0 ? 'L' : 'R') + (front ? 'F' : 'R');
      const base = [s * 0.768, front ? 0.397 : -0.036, front ? 0.17 : -0.987];
      const hinge = group(root, `D06_Hinge_${id}`, base, [s * 1.48, front ? 0.85 : -0.28, front ? 0.96 : -1.35], 'wing');
      hinge.userData.wingId = id;
      hinge.userData.subsystem = 'wings';

      ball(hinge, `Hinge ball ${id}`, [0, 0, 0], 0.132, M.graphite);
      ring(hinge, `Drive bearing ${id}`, [0, 0, 0.096], 0.078, 0.023, M.green);
      bar(hinge, `Axle ${id}`, [0, 0, -0.159], [0, 0, 0.168], 0.045, M.steel);
      bar(hinge, `Wing saddle ${id}`, [0, 0, 0], [-s * 0.311, -0.032, 0], 0.10, M.frame, 0.12);

      const baseSweepRad = s * (front ? 0.105 : -0.29);
      const sweepNode = group(hinge, `wing_sweep_${id}`);
      sweepNode.rotation.y = baseSweepRad;

      const flapNode = group(sweepNode, `wing_flap_${id}`);
      flapNode.userData.flap = [s, front];

      bar(flapNode, `Wing stem ${id}`, [0, 0, 0], [s * 0.417, 0, 0], 0.058, M.frame, 0.054);
      bar(flapNode, `Torque socket ${id}`, [s * 0.137, 0, 0], [s * 0.32, 0, 0], 0.093, M.green, 0.089);
      bar(flapNode, `Locking collar ${id}`, [s * 0.315, 0, 0], [s * 0.366, 0, 0], 0.108, M.frame);

      const pitchNode = group(flapNode, `wing_pitch_${id}`);
      const blade = group(pitchNode, `Blade_${id}`, [0, 0, 0], [s * 0.84, 0, 0]);
      box(blade, `Spar clamp ${id}`, [s * 0.405, 0, 0], [0.127, 0.108, 0.162], M.graphite);

      makeWing(blade, s, front);

      const layerDeltas = {
        Membrane_: [0, 0.95, 0],
        EdgeFerrules_: [0, 0.54, 0],
        GreenGuard_: [s * 0.28, 0.34, 0],
        Spars_: [0, 0.18, 0],
        RadialVeins_: [0, -0.18, 0],
        CrossVeins_: [0, -0.48, 0],
        Junctions_: [0, -0.74, 0]
      };

      const strataMeshes = [];
      let membraneMesh = null;
      blade.traverse(o => {
        if (!o.isMesh) return;
        o.userData.wingId = id;
        o.userData.subsystem = 'wings';
        o.userData.origMaterial = o.material;
        for (const [prefix, delta] of Object.entries(layerDeltas)) {
          if (o.name.startsWith(prefix)) {
            o.userData.veinDelta = delta;
            o.userData.veinLayer = prefix.slice(0, -1);
            o.userData.originPos = o.position.clone();
            strataMeshes.push(o);
            break;
          }
        }
        if (o.geometry && o.geometry.attributes && o.geometry.attributes.position) {
          const count = o.geometry.attributes.position.count;
          const colors = new Float32Array(count * 3);
          o.geometry.setAttribute('color', new T.BufferAttribute(colors, 3));
          const isMembrane = o.name.startsWith('Membrane_');
          o.userData.feaMaterial = new T.MeshStandardMaterial({
            name: `FEA_${o.name}`,
            vertexColors: true,
            roughness: isMembrane ? 0.24 : 0.34,
            metalness: isMembrane ? 0.08 : 0.18,
            transparent: isMembrane,
            opacity: isMembrane ? 0.36 : 1.0,
            depthWrite: !isMembrane,
            side: isMembrane ? T.DoubleSide : T.FrontSide
          });
          if (isMembrane) {
            membraneMesh = o;
            o.userData.cpColors = new Float32Array(count * 3);
            o.userData.feaColors = colors;
            o.userData.cpMaterial = new T.MeshStandardMaterial({
              name: `CP_${o.name}`,
              vertexColors: true,
              roughness: 0.22,
              metalness: 0.05,
              transparent: true,
              opacity: 0.64,
              depthWrite: false,
              side: T.DoubleSide
            });
          }
        }
        wingMeshes.push(o);
      });

      hinge.traverse(o => {
        if (o.isMesh) {
          o.userData.wingId = id;
          if (!o.userData.subsystem) o.userData.subsystem = 'wings';
        }
      });

      const spanLen = front ? 7.55 : 6.95;
      let sparMesh = null;
      let clampMesh = null;
      let clampBaseScale = V(1, 1, 1);
      blade.traverse(o => {
        if (!o.isMesh) return;
        if (o.name.startsWith('Spars_')) sparMesh = o;
        else if (o.name.startsWith('Spar clamp')) {
          clampMesh = o;
          clampBaseScale = o.scale.clone();
        }
      });
      wings[id] = {
        id, side: s, front, spanLen, baseSpanLen: spanLen,
        base: V(...base), baseSweepRad,
        hinge, sweepNode, flapNode, pitchNode, blade,
        strataMeshes, membraneMesh, sparMesh, clampMesh, clampBaseScale
      };
    }
  }

  return { wings, wingMeshes };
}

// Build 4-Channel Thorax Crank-Rocker & 2-Stage Micro-Brushless Reduction Gearbox Assembly
function buildDriveTrain4Ch(root) {
  const dtGroup = group(root, 'D07_DriveTrain_4Ch', [0, 0, 0], null, 'drive');
  dtGroup.userData.subsystem = 'drive_gears';

  const channels = {};
  const m = 0.016;
  const Z1 = 10, Z2 = 22, Z3 = 12, Z4 = 26;
  const RATIO_MID = Z4 / Z3;
  const RATIO_MOT = (Z4 / Z3) * (Z2 / Z1);

  const rodGeo = new T.CylinderGeometry(0.024, 0.024, 1, 14);
  const crankWebGeo = new T.BoxGeometry(0.055, 1, 0.028);
  const rockerGeo = new T.BoxGeometry(0.052, 1, 0.032);

  for (const s of [-1, 1]) {
    for (const front of [true, false]) {
      const id = (s < 0 ? 'L' : 'R') + (front ? 'F' : 'R');
      const zCh = front ? 0.17 : -0.987;

      const o4x = s * 0.768;
      const o4y = front ? 0.397 : -0.036;
      const o2x = s * 0.36;
      const o2y = front ? 0.06 : -0.37;
      const midX = o2x - s * 0.02;
      const midY = o2y + 0.3033;
      const motX = front ? (midX - s * 0.18) : (midX + s * 0.04);
      const motY = front ? (midY + 0.182) : (midY + 0.2528);

      const L1 = Math.hypot(o4x - o2x, o4y - o2y);
      const L2 = 0.175;
      const L3 = 0.495;
      const L4 = 0.228;

      const cosMin = clamp((L1 * L1 + L4 * L4 - (L3 - L2) ** 2) / (2 * L1 * L4), -1, 1);
      const cosMax = clamp((L1 * L1 + L4 * L4 - (L3 + L2) ** 2) / (2 * L1 * L4), -1, 1);
      const betaMin = Math.acos(cosMin);
      const betaMax = Math.acos(cosMax);
      const betaMid = 0.5 * (betaMin + betaMax);
      const baseAngleO4toO2 = Math.atan2(o2y - o4y, o2x - o4x);

      const chGroup = group(dtGroup, `DriveChannel_${id}`, [0, 0, 0], [s * 0.72, front ? 0.55 : -0.32, front ? 0.35 : -0.45], 'drive');
      chGroup.userData.subsystem = 'drive_gears';
      chGroup.userData.wingId = id;

      const zDir = front ? 1 : -1;
      const zLink = zCh + 0.025;
      const zStage2 = zCh + zDir * 0.095;
      const zStage1 = zCh + zDir * 0.175;
      const zMotor = zCh + zDir * 0.285;

      const plate = group(chGroup, `GearCarrier_${id}`, [0, 0, zCh + zDir * 0.135], [0, 0, zDir * 0.18]);
      bar(plate, `Bridge O2-Mid ${id}`, [o2x, o2y, 0], [midX, midY, 0], 0.036, ENG_MAT.carrier, 0.036, 12);
      bar(plate, `Bridge Mid-Mot ${id}`, [midX, midY, 0], [motX, motY, 0], 0.034, ENG_MAT.carrier, 0.034, 12);
      bar(plate, `Bridge O2-O4 ${id}`, [o2x, o2y, 0.02], [o4x, o4y, 0.02], 0.028, M.frame, 0.028, 10);
      for (const [bx, by, tag] of [[o2x, o2y, 'Crank'], [midX, midY, 'Idler'], [motX, motY, 'Motor']]) {
        washer(plate, `${tag} bearing ${id}`, [bx, by, 0], 0.068, 0.032, 0.04, M.steel);
      }

      const motorAsm = group(chGroup, `MicroBrushless_${id}`, [motX, motY, zMotor], [s * 0.35, 0.25, -0.42]);
      bar(motorAsm, `Stator copper ${id}`, [0, 0, -0.075], [0, 0, 0.075], 0.096, ENG_MAT.copper, 0.096, 20);
      const rotorBell = group(motorAsm, `MotorRotor_${id}`, [0, 0, 0]);
      washer(rotorBell, `Rotor bell ${id}`, [0, 0, -0.02], 0.122, 0.098, 0.16, ENG_MAT.motorBell, [0, 0, 1], 0, TAU, 28);
      ring(rotorBell, `Rotor jade ring ${id}`, [0, 0, 0.055], 0.120, 0.015, M.green, [0, 0, 1], 24);
      for (let k = 0; k < 4; k++) {
        const a = k * PI * 0.5;
        box(rotorBell, `Rotor spoke ${id}_${k}`, [Math.cos(a) * 0.055, Math.sin(a) * 0.055, -0.098], [0.10, 0.022, 0.016], M.silver, [0, 0, a]);
      }
      bar(motorAsm, `Motor shaft ${id}`, [0, 0, -0.11], [0, 0, 0.17], 0.024, M.silver, 0.024, 12);

      const pinion1Group = group(chGroup, `Stage1_Pinion_${id}`, [motX, motY, zStage1], [s * 0.22, 0.18, -0.25]);
      spur(pinion1Group, `Pinion 10T ${id}`, [0, 0, 0], Z1, m, 0.048, ENG_MAT.brass);
      bar(pinion1Group, `Pinion hub ${id}`, [0, 0, -0.032], [0, 0, 0.032], 0.035, M.steel, 0.035, 12);

      const midShaftGroup = group(chGroup, `Stage12_Idler_${id}`, [midX, midY, zStage1], [s * 0.14, 0.10, -0.14]);
      const gear2 = spur(midShaftGroup, `Spur 22T ${id}`, [0, 0, 0], Z2, m, 0.046, ENG_MAT.steelGear);
      gear2.rotation.z = PI / Z2;
      spur(midShaftGroup, `Pinion 12T ${id}`, [0, 0, zStage2 - zStage1], Z3, m, 0.052, ENG_MAT.brass);
      bar(midShaftGroup, `Idler shaft ${id}`, [0, 0, -0.04], [0, 0, (zStage2 - zStage1) + 0.045], 0.026, M.silver, 0.026, 12);
      ring(midShaftGroup, `Idler clip ${id}`, [0, 0, (zStage2 - zStage1) + 0.034], 0.042, 0.009, M.green, [0, 0, 1], 18);

      const bullGroup = group(chGroup, `Stage2_BullGear_${id}`, [o2x, o2y, zStage2], [s * 0.18, -0.12, 0.12]);
      const gear4 = spur(bullGroup, `Bull gear 26T ${id}`, [0, 0, 0], Z4, m, 0.052, ENG_MAT.steelGear);
      gear4.rotation.z = PI / Z4;
      bar(bullGroup, `Crank shaft ${id}`, [0, 0, -0.05], [0, 0, (zLink - zStage2) + 0.04], 0.032, M.silver, 0.032, 14);
      washer(bullGroup, `Bull hub ${id}`, [0, 0, 0.032], 0.068, 0.032, 0.026, M.green);

      const linkageGroup = group(chGroup, `CrankRocker_${id}`, [0, 0, 0], [s * 0.28, 0.08, 0.34]);
      const crankMesh = mesh(linkageGroup, `Crank arm ${id}`, crankWebGeo, ENG_MAT.crankArm);
      const couplerMesh = mesh(linkageGroup, `Coupler rod ${id}`, rodGeo, ENG_MAT.couplerRod);
      const rockerMesh = mesh(linkageGroup, `Rocker horn ${id}`, rockerGeo, ENG_MAT.rockerHorn);

      const pinO2 = ball(linkageGroup, `Crank pivot ${id}`, [o2x, o2y, zLink], 0.042, M.steel, 14);
      const pinA = ball(linkageGroup, `Crank pin A ${id}`, [o2x, o2y + L2, zLink], 0.038, ENG_MAT.brass, 14);
      const pinB = ball(linkageGroup, `Rocker pin B ${id}`, [o4x, o4y - L4, zLink], 0.038, M.green, 14);
      const pinO4 = ball(linkageGroup, `Rocker pivot ${id}`, [o4x, o4y, zLink], 0.046, M.silver, 14);

      chGroup.traverse(o => {
        if (o.isMesh) {
          o.userData.subsystem = 'drive_gears';
          o.userData.wingId = id;
        }
      });

      channels[id] = {
        id, side: s, front, zCh, zLink,
        o2x, o2y, o4x, o4y, midX, midY, motX, motY,
        L1, L2, L3, L4, betaMin, betaMax, betaMid, baseAngleO4toO2,
        RATIO_MID, RATIO_MOT,
        rotorBell, pinion1Group, midShaftGroup, bullGroup,
        crankMesh, couplerMesh, rockerMesh,
        pinO2, pinA, pinB, pinO4,
        crankAngle: 0, lastWrappedCrank: null, branchSign: s > 0 ? 1 : -1,
        points: {
          O2: V(o2x, o2y, zLink),
          A: V(o2x, o2y + L2, zLink),
          B: V(o4x, o4y - L4, zLink),
          O4: V(o4x, o4y, zLink)
        }
      };
    }
  }

  return { dtGroup, channels };
}

// Build Universal Flapping Avatar Skeleton Overlay
function buildAvatarOverlay(parent) {
  const g = group(parent, 'Cantus_Avatar_Skeleton');
  g.visible = false;

  const boneMat = new T.LineBasicMaterial({ color: 0x00e58f, transparent: true, opacity: 0.95, depthTest: false });
  const linkMat = new T.LineBasicMaterial({ color: 0xffa629, transparent: true, opacity: 0.95, depthTest: false });
  const pitchMat = new T.LineBasicMaterial({ color: 0x18b8ff, transparent: true, opacity: 0.92, depthTest: false });
  const jointMat = new T.MeshBasicMaterial({ color: 0x00ff99, depthTest: false });
  const crankJointMat = new T.MeshBasicMaterial({ color: 0xffb338, depthTest: false });
  const cogMat = new T.MeshBasicMaterial({ color: 0xffcc00, depthTest: false });
  const colMat = new T.MeshBasicMaterial({ color: 0x00e0ff, depthTest: false });

  const makeLine = (count, mat, name) => {
    const geo = new T.BufferGeometry();
    geo.setAttribute('position', new T.BufferAttribute(new Float32Array(count * 3), 3));
    const l = new T.Line(geo, mat);
    l.name = name;
    l.renderOrder = 25;
    l.raycast = () => {};
    g.add(l);
    return l;
  };

  const makeNode = (r, mat, name) => {
    const o = new T.Mesh(new T.SphereGeometry(r, 14, 10), mat);
    o.name = name;
    o.renderOrder = 26;
    o.raycast = () => {};
    g.add(o);
    return o;
  };

  const spineLine = makeLine(6, boneMat, 'Avatar_Spine');
  const spineNodes = Array.from({ length: 6 }, (_, i) => makeNode(i === 1 ? 0.14 : 0.095, jointMat, `Avatar_SpineNode_${i}`));

  const wingLines = {};
  for (const id of WING_IDS) {
    wingLines[id] = {
      spanLine: makeLine(3, boneMat, `Avatar_WingSpan_${id}`),
      chordLine: makeLine(2, pitchMat, `Avatar_WingAoA_${id}`),
      crankLoop: makeLine(4, linkMat, `Avatar_CrankLoop_${id}`),
      hingeNode: makeNode(0.11, jointMat, `Avatar_Hinge_${id}`),
      tipNode: makeNode(0.11, pitchMat, `Avatar_Tip_${id}`),
      pinANode: makeNode(0.065, crankJointMat, `Avatar_PinA_${id}`),
      pinBNode: makeNode(0.065, crankJointMat, `Avatar_PinB_${id}`)
    };
  }

  const cogGroup = group(g, 'Avatar_CoG');
  cogGroup.add(makeNode(0.19, cogMat, 'Avatar_CoG_Sphere'));
  const cogRing = new T.Mesh(
    new T.TorusGeometry(0.32, 0.026, 8, 28),
    new T.MeshBasicMaterial({ color: 0x16241e, depthTest: false })
  );
  cogRing.renderOrder = 26;
  cogRing.raycast = () => {};
  cogGroup.add(cogRing);

  const colGroup = group(g, 'Avatar_CoL');
  const colCore = new T.Mesh(new T.OctahedronGeometry(0.17, 0), colMat);
  colCore.renderOrder = 26;
  colCore.raycast = () => {};
  colGroup.add(colCore);

  return { group: g, spineLine, spineNodes, wingLines, cogGroup, colGroup };
}

// Build Translucent Collision Proxy Capsules (URDF / Clash-Audit Envelopes)
function buildCollisionProxies(vehicleRoot, abdomenSegments, wings) {
  const proxyMeshes = [];
  const bodyProxyMat = new T.MeshBasicMaterial({
    color: 0x12c886, transparent: true, opacity: 0.16, depthWrite: false, wireframe: false
  });
  const bodyWireMat = new T.MeshBasicMaterial({
    color: 0x0a9359, transparent: true, opacity: 0.44, wireframe: true, depthWrite: false
  });
  const wingProxyMat = new T.MeshBasicMaterial({
    color: 0x1aa4ff, transparent: true, opacity: 0.12, depthWrite: false
  });
  const wingWireMat = new T.MeshBasicMaterial({
    color: 0x1388db, transparent: true, opacity: 0.36, wireframe: true, depthWrite: false
  });

  function addProxy(parent, geo, pos, rot, isWing = false) {
    const holder = new T.Group();
    holder.position.set(...pos);
    if (rot) holder.rotation.set(...rot);
    const fill = new T.Mesh(geo, isWing ? wingProxyMat : bodyProxyMat);
    const wireM = new T.Mesh(geo, isWing ? wingWireMat : bodyWireMat);
    fill.raycast = () => {};
    wireM.raycast = () => {};
    fill.renderOrder = 16;
    wireM.renderOrder = 17;
    holder.add(fill, wireM);
    holder.visible = false;
    holder.userData.isCollisionProxy = true;
    parent.add(holder);
    proxyMeshes.push(holder);
    return holder;
  }

  // Thorax & Head collision capsules
  addProxy(vehicleRoot, new T.CapsuleGeometry(0.86, 1.45, 8, 16), [0, 0.08, -0.35], [PI / 2, 0, 0]);
  addProxy(vehicleRoot, new T.SphereGeometry(0.82, 14, 12), [0, 0.06, 1.92], null);

  // 3 Articulated Abdomen segment capsules
  addProxy(abdomenSegments.seg1, new T.CapsuleGeometry(0.42, 0.56, 6, 12), [0, 0, -0.38], [PI / 2, 0, 0]);
  addProxy(abdomenSegments.seg2, new T.CapsuleGeometry(0.36, 0.80, 6, 12), [0, 0, -0.52], [PI / 2, 0, 0]);
  addProxy(abdomenSegments.seg3, new T.CapsuleGeometry(0.24, 0.92, 6, 12), [0, 0, -0.55], [PI / 2, 0, 0]);

  // 4 Wing swept collision capsules attached to each blade
  for (const id of WING_IDS) {
    const w = wings[id];
    const span = w.spanLen * 0.92;
    addProxy(
      w.blade,
      new T.CapsuleGeometry(0.56, span, 6, 12),
      [w.side * (0.45 + span * 0.5), 0, w.front ? 0.45 : -1.25],
      [0, w.front ? -w.side * 0.14 : w.side * 0.36, PI / 2],
      true
    );
  }

  return {
    proxyMeshes,
    setVisible(v) {
      for (const p of proxyMeshes) p.visible = !!v;
    }
  };
}

// Build Aerodynamic LEV Lift/Thrust Vectors + Downwash Wake Streamlines Overlay
function buildAeroOverlay(parent) {
  const g = group(parent, 'Cantus_Aero_LEV');
  g.visible = false;

  const STATIONS = [0.24, 0.40, 0.56, 0.72, 0.87];
  const shaftGeo = new T.CylinderGeometry(0.022, 0.028, 1, 10);
  shaftGeo.translate(0, 0.5, 0);
  const headGeo = new T.ConeGeometry(0.072, 0.22, 12);
  headGeo.translate(0, 0.11, 0);

  const liftMat = new T.MeshBasicMaterial({ color: 0x00c896, transparent: true, opacity: 0.90 });
  const liftHighMat = new T.MeshBasicMaterial({ color: 0xffb020, transparent: true, opacity: 0.94 });
  const thrustMat = new T.MeshBasicMaterial({ color: 0x1ca3ff, transparent: true, opacity: 0.88 });
  const levTubeMat = new T.MeshBasicMaterial({ color: 0x12e6d8, transparent: true, opacity: 0.38, depthWrite: false });
  const wakeMat = new T.LineBasicMaterial({ color: 0x16b8c4, transparent: true, opacity: 0.58 });
  const wakeArrowMat = new T.MeshBasicMaterial({ color: 0x16b8c4, transparent: true, opacity: 0.65 });

  function makeArrow(mat, name) {
    const ag = new T.Group();
    ag.name = name;
    const shaft = new T.Mesh(shaftGeo, mat);
    const head = new T.Mesh(headGeo, mat);
    shaft.raycast = () => {};
    head.raycast = () => {};
    ag.add(shaft, head);
    ag.userData = { shaft, head };
    return ag;
  }

  const wingAero = {};
  for (const id of WING_IDS) {
    const liftArrows = [];
    const thrustArrows = [];
    for (let i = 0; i < STATIONS.length; i++) {
      const la = makeArrow(liftMat, `LEV_Lift_${id}_${i}`);
      g.add(la);
      liftArrows.push(la);
      if (i % 2 === 1) {
        const ta = makeArrow(thrustMat, `LEV_Thrust_${id}_${i}`);
        g.add(ta);
        thrustArrows.push({ arrow: ta, stationIdx: i });
      }
    }
    const levCore = new T.Mesh(new T.CylinderGeometry(0.075, 0.025, 1, 12), levTubeMat.clone());
    levCore.raycast = () => {};
    levCore.renderOrder = 12;
    g.add(levCore);

    const wakeRibbons = [];
    for (let w = 0; w < 3; w++) {
      const pts = 18;
      const geo = new T.BufferGeometry();
      geo.setAttribute('position', new T.BufferAttribute(new Float32Array(pts * 3), 3));
      const line = new T.Line(geo, wakeMat);
      line.raycast = () => {};
      g.add(line);
      const wArrow = makeArrow(wakeArrowMat, `Wake_Downwash_${id}_${w}`);
      g.add(wArrow);
      wakeRibbons.push({ line, wArrow, frac: 0.34 + w * 0.24, pts });
    }
    wingAero[id] = { liftArrows, thrustArrows, levCore, wakeRibbons };
  }

  return { group: g, stations: STATIONS, wingAero, liftMat, liftHighMat };
}

// Build 6-DoF CoG/CoL Vectors & Hover Ripple Stability Overlay
function buildStabilityOverlay(parent) {
  const g = group(parent, 'Cantus_Stability_6DoF');
  g.visible = false;

  const shaftGeo = new T.CylinderGeometry(0.032, 0.032, 1, 12);
  shaftGeo.translate(0, 0.5, 0);
  const coneGeo = new T.ConeGeometry(0.095, 0.28, 14);
  coneGeo.translate(0, 0.14, 0);

  const makeVec = (color) => {
    const vg = new T.Group();
    const mat = new T.MeshBasicMaterial({ color, transparent: true, opacity: 0.92 });
    const sh = new T.Mesh(shaftGeo, mat);
    const hd = new T.Mesh(coneGeo, mat);
    sh.raycast = () => {};
    hd.raycast = () => {};
    vg.add(sh, hd);
    vg.userData = { sh, hd, mat };
    return vg;
  };

  // Weight arrow downward from CoG
  const weightArrow = makeVec(0xffa726);
  weightArrow.rotation.x = PI;
  g.add(weightArrow);

  // Lift arrow upward from CoL
  const liftArrow = makeVec(0x00d98b);
  g.add(liftArrow);

  // CoG & CoL crisp beacons
  const cogBall = new T.Mesh(new T.SphereGeometry(0.16, 16, 12), new T.MeshBasicMaterial({ color: 0xffb300 }));
  const colDiamond = new T.Mesh(new T.OctahedronGeometry(0.16, 0), new T.MeshBasicMaterial({ color: 0x00e5ff }));
  cogBall.raycast = () => {};
  colDiamond.raycast = () => {};
  g.add(cogBall, colDiamond);

  // Hover heave ripple ring around thorax
  const rippleRing = new T.Mesh(
    new T.TorusGeometry(1.55, 0.025, 10, 48),
    new T.MeshBasicMaterial({ color: 0x00d98b, transparent: true, opacity: 0.65 })
  );
  rippleRing.rotation.x = PI / 2;
  rippleRing.raycast = () => {};
  g.add(rippleRing);

  // Secondary vertical hover stability band
  const bandCyl = new T.Mesh(
    new T.CylinderGeometry(1.55, 1.55, 0.42, 48, 1, true),
    new T.MeshBasicMaterial({ color: 0x00d98b, transparent: true, opacity: 0.12, side: T.DoubleSide, depthWrite: false })
  );
  bandCyl.raycast = () => {};
  g.add(bandCyl);

  return { group: g, weightArrow, liftArrow, cogBall, colDiamond, rippleRing, bandCyl };
}

// Build Translucent Emerald 3D Cross-Section Clipping Plane Frame Guide
function buildSectionGuide(worldHelpers) {
  const g = new T.Group();
  g.name = 'Cantus_SectionPlane_Guide';
  g.visible = false;

  const size = 6.4;
  const planeGeo = new T.PlaneGeometry(size, size);
  const fillMat = new T.MeshBasicMaterial({
    color: 0x00d68f,
    transparent: true,
    opacity: 0.09,
    side: T.DoubleSide,
    depthWrite: false
  });
  const fillMesh = new T.Mesh(planeGeo, fillMat);
  fillMesh.raycast = () => {};
  g.add(fillMesh);

  const edgeGeo = new T.EdgesGeometry(planeGeo);
  const edgeMat = new T.LineBasicMaterial({ color: 0x00c882, transparent: true, opacity: 0.88 });
  const border = new T.LineSegments(edgeGeo, edgeMat);
  border.raycast = () => {};
  g.add(border);

  // Subtle internal reticle cross
  const gridPts = [];
  const half = size * 0.5;
  for (let i = -2; i <= 2; i++) {
    const t = i * (half / 3);
    gridPts.push(-half, t, 0, half, t, 0, t, -half, 0, t, half, 0);
  }
  const gGeo = new T.BufferGeometry();
  gGeo.setAttribute('position', new T.Float32BufferAttribute(gridPts, 3));
  const gridLines = new T.LineSegments(gGeo, new T.LineBasicMaterial({ color: 0x00c882, transparent: true, opacity: 0.22 }));
  gridLines.raycast = () => {};
  g.add(gridLines);

  worldHelpers.add(g);
  return g;
}


// Merge static sibling meshes sharing the exact same parent Group & Material (cuts 1058 draw calls -> ~200 for 60fps!)
function mergeStaticSiblings(root) {
  const skipParentRe = /^(Wing_|Flap_|Pitch_|Blade_|CrankRocker_|DriveChannel_|MicroBrushless_|Stage1|Stage2|Gear_carrier_|GearCarrier_|Iris_|Pupil_|Reticle_|Optic_|Glass_)/;
  function visit(node) {
    for (const c of [...node.children]) {
      if (c.isGroup || c.type === 'Object3D') visit(c);
    }
    if (!node.isGroup || skipParentRe.test(node.name || '')) return;
    const byMat = new Map();
    for (const c of node.children) {
      if (!c.isMesh || c.children.length > 0) continue;
      if (c.name === 'Optical sensor' || c.userData.gear || c.userData.delta || c.userData.wingId || c.userData.isCollisionProxy) continue;
      if (Array.isArray(c.material) || !c.geometry) continue;
      const key = c.material.uuid;
      if (!byMat.has(key)) byMat.set(key, []);
      byMat.get(key).push(c);
    }
    for (const list of byMat.values()) {
      if (list.length < 2) continue;
      const baked = [];
      for (const m of list) {
        m.updateMatrix();
        let g = m.geometry.clone();
        if (g.index) g = g.toNonIndexed();
        g.applyMatrix4(m.matrix);
        // Normalize attributes to position + normal only for clean merge
        for (const attr of Object.keys(g.attributes)) {
          if (attr !== 'position' && attr !== 'normal') g.deleteAttribute(attr);
        }
        if (!g.attributes.normal) g.computeVertexNormals();
        baked.push(g);
      }
      const merged = mergeGeometries(baked, false);
      baked.forEach(g => g.dispose());
      if (!merged) continue;
      const rep = list[0];
      const combined = new T.Mesh(merged, rep.material);
      combined.name = `${node.name || 'Assembly'} · ${rep.name}`;
      combined.userData = { ...rep.userData, mergedCount: list.length };
      for (const m of list) node.remove(m);
      node.add(combined);
    }
  }
  // Second pass: collapse tiny multi-part static fastener/leg/retainer child groups that never articulate independently
  const collapseRe = /^(Flange_bolt_|Shim_|Locking_bolt_|Cell_bolt_|Index_|Axle_|Femur_|Knee_|Shin_|Ankle_|Grip_|Retainer_|Cell_|Mandible_|Optic_[LR]_Retainer_)/;
  function collapseFasteners(node) {
    for (const c of [...node.children]) {
      if (c.isGroup) collapseFasteners(c);
    }
    if (!node.isGroup || !collapseRe.test(node.name || '')) return;
    const byMat = new Map();
    const removable = [];
    for (const c of node.children) {
      if (!c.isMesh || c.children.length > 0 || Array.isArray(c.material) || !c.geometry) continue;
      const k = c.material.uuid;
      if (!byMat.has(k)) byMat.set(k, []);
      byMat.get(k).push(c);
    }
    for (const list of byMat.values()) {
      if (list.length < 2) continue;
      const baked = [];
      for (const m of list) {
        m.updateMatrix();
        let g = m.geometry.clone();
        if (g.index) g = g.toNonIndexed();
        g.applyMatrix4(m.matrix);
        for (const attr of Object.keys(g.attributes)) {
          if (attr !== 'position' && attr !== 'normal') g.deleteAttribute(attr);
        }
        if (!g.attributes.normal) g.computeVertexNormals();
        baked.push(g);
      }
      const merged = mergeGeometries(baked, false);
      baked.forEach(g => g.dispose());
      if (!merged) continue;
      const rep = list[0];
      const combined = new T.Mesh(merged, rep.material);
      combined.name = `${node.name} · ${rep.name}`;
      combined.userData = { ...rep.userData, mergedCount: list.length };
      for (const m of list) node.remove(m);
      node.add(combined);
    }
  }
  visit(root);
  collapseFasteners(root);
}

export function createOdonataRig() {
  const vehicleRoot = group(null, 'ODONATA_07_VEHICLE');
  const worldHelpers = new T.Group();
  worldHelpers.name = 'ODONATA_07_WORLD_HELPERS';

  addDrive(vehicleRoot);
  addHead(vehicleRoot);
  addLegs(vehicleRoot);

  const { abdomenRoot, segments: abdomenSegments } = buildArticulatedAbdomen(vehicleRoot);
  const { wings, wingMeshes } = buildUpgradedWings(vehicleRoot);
  const { dtGroup, channels: driveChannels } = buildDriveTrain4Ch(vehicleRoot);
  mergeStaticSiblings(vehicleRoot);

  const avatar = buildAvatarOverlay(vehicleRoot);
  const collision = buildCollisionProxies(vehicleRoot, abdomenSegments, wings);
  const aero = buildAeroOverlay(vehicleRoot);
  const stability = buildStabilityOverlay(vehicleRoot);
  const sectionGuide = buildSectionGuide(worldHelpers);

  const meshes = [];
  const explodeItems = [];
  const centralGears = [];
  const centralRams = [];
  const assemblyItems = [];

  function classifyScope(o, inheritedZone) {
    const n = o.name || '';
    if (n.startsWith('Plate_deck') || n.startsWith('Plate_keel') || n.startsWith('Cheek_') || n.startsWith('Locking_bolt_')) {
      return 'thorax_cowl';
    }
    if (n.startsWith('Truss_')) return 'thorax_cowl';
    if (n.startsWith('DriveChannel_') || n.startsWith('Gear_carrier_') || n.startsWith('Piston_') || n.startsWith('Ram_') || n.startsWith('MicroBrushless_') || n.startsWith('Stage') || n.startsWith('CrankRocker_') || n.startsWith('GearCarrier_')) {
      return 'drive_gears';
    }
    if (n.startsWith('D06_Hinge_') || n.startsWith('Blade_')) return 'wings';
    if (n.startsWith('D05_Abdomen') || n.startsWith('abdomen_seg') || n.startsWith('Conical_fairing') || n.startsWith('Tail_clutch') || n.startsWith('Retainer_') || n.startsWith('Accumulator') || n.startsWith('Cell_') || n.startsWith('Stinger')) {
      return 'abdomen';
    }
    if (n.startsWith('D01_') || n.startsWith('D02_') || n.startsWith('Cranial_') || n.startsWith('Face_') || n.startsWith('Optic_') || n.startsWith('Iris_') || n.startsWith('Pupil_') || n.startsWith('Reticle_') || n.startsWith('Glass_') || n.startsWith('Mandible_') || n.startsWith('Antenna_') || n.startsWith('Aerial_')) {
      return 'head_optics';
    }
    if (n.startsWith('D03_') || n.startsWith('Femur_') || n.startsWith('Knee_') || n.startsWith('Shin_') || n.startsWith('Ankle_') || n.startsWith('Grip_') || n.startsWith('Axle_')) {
      return 'legs';
    }
    if (inheritedZone === 'head' || inheritedZone === 'eye') return 'head_optics';
    if (inheritedZone === 'leg') return 'legs';
    if (inheritedZone === 'tail') return 'abdomen';
    if (inheritedZone === 'wing') return 'wings';
    return 'drive_gears';
  }

  // Classify every mesh into one of 8 physical assembly stages for Module D
  function classifyAssemblyStage(o, scope) {
    const n = o.name || '';
    const pName = o.parent?.name || '';
    const gpName = o.parent?.parent?.name || '';
    const allN = `${n} ${pName} ${gpName}`;

    // Stage 8: Final dorsal cowls, cheek fairings & titanium fasteners
    if (/Plate_deck|Cheek_|Locking_bolt_/i.test(allN)) return { stage: 8, vec: [0, 1.85, 0.25] };
    // Stage 7: 4x Carbon Wing Blades & Membranes
    if (/Blade_|Membrane_|Spars_|RadialVeins_|CrossVeins_|EdgeFerrules_|GreenGuard_|Junctions_|Spar clamp/i.test(allN)) {
      const s = o.userData.wingId?.startsWith('L') ? -1 : 1;
      return { stage: 7, vec: [s * 2.8, 0.65, 0] };
    }
    // Stage 6: Articulated 5-Seg Trim Abdomen
    if (scope === 'abdomen' || o.userData.abdomenSeg) return { stage: 6, vec: [0, -0.25, -2.6] };
    // Stage 5: 6-Leg Landing Gear
    if (scope === 'legs') return { stage: 5, vec: [0, -1.9, 0.1] };
    // Stage 4: Compound-Eye Optical Head & Avionics
    if (scope === 'head_optics') return { stage: 4, vec: [0, 0.3, 2.3] };
    // Stage 3: Grashof 4-Bar Crank-Rocker Linkages & Wing Hinges
    if (/CrankRocker_|D06_Hinge_|wing_sweep_|wing_flap_|wing_pitch_|Hinge ball|Drive bearing|Wing saddle|Wing stem|Torque socket|Locking collar/i.test(allN)) {
      const s = o.userData.wingId?.startsWith('L') ? -1 : 1;
      return { stage: 3, vec: [s * 1.45, 0.4, 0.2] };
    }
    // Stage 2: 4-Ch Micro-Brushless Motors & 2-Stage Spur Gearboxes
    if (/DriveChannel_|MicroBrushless_|Stage1_|Stage12_|Stage2_|GearCarrier_|Gear_carrier_|Piston_|Ram_|Pinion|Spur|Bull|Idler|Stator|Rotor|Motor/i.test(allN)) {
      return { stage: 2, vec: [0, 1.3, 0.4] };
    }
    // Stage 1: Thorax Monocoque-Truss Chassis & Keel
    return { stage: 1, vec: [0, -1.2, 0] };
  }

  function collect(o, zone = 'all') {
    if (o === avatar.group || o === aero.group || o === stability.group || o.userData.isCollisionProxy) return;
    const d = o.userData;
    if (d.zone) zone = d.zone;
    const scope = classifyScope(o, zone);
    if (!d.subsystem) d.subsystem = scope;

    if (d.delta) {
      explodeItems.push({
        o,
        origin: o.position.clone(),
        offset: v(d.delta),
        scope,
        isCowl: o.name.startsWith('Plate_deck') || o.name.startsWith('Plate_keel') || o.name.startsWith('Cheek_') || o.name.startsWith('Locking_bolt_')
      });
    }
    if (d.gear) centralGears.push({ o, base: o.rotation.z });
    if (d.phase !== undefined) centralRams.push({ o, originZ: o.position.z, phase: d.phase });

    if (o.isMesh) {
      o.userData.section = zone;
      o.userData.subsystem = o.userData.subsystem || scope;
      o.castShadow = !o.material.transparent && !o.userData.wingId;
      o.receiveShadow = !o.material.transparent;
      const asm = classifyAssemblyStage(o, scope);
      o.userData.assemblyStage = asm.stage;
      assemblyItems.push({
        mesh: o,
        stage: asm.stage,
        originPos: o.position.clone(),
        vec: v(asm.vec)
      });
      meshes.push(o);
    }
    for (const c of o.children) collect(c, zone);
  }
  collect(vehicleRoot);

  // Collect unique rig materials for clean Cross-Section Clipping Plane control
  const rigMaterials = new Set();
  for (const m of meshes) {
    if (m.material) rigMaterials.add(m.material);
    if (m.userData.origMaterial) rigMaterials.add(m.userData.origMaterial);
    if (m.userData.feaMaterial) rigMaterials.add(m.userData.feaMaterial);
    if (m.userData.cpMaterial) rigMaterials.add(m.userData.cpMaterial);
  }

  // Optical diode glow sprites
  const haloCanvas = document.createElement('canvas');
  haloCanvas.width = haloCanvas.height = 128;
  const hctx = haloCanvas.getContext('2d');
  const falloff = hctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  falloff.addColorStop(0, 'rgba(39,255,169,.95)');
  falloff.addColorStop(0.26, 'rgba(6,244,158,.52)');
  falloff.addColorStop(0.55, 'rgba(3,197,138,.146)');
  falloff.addColorStop(1, 'rgba(0,188,103,0)');
  hctx.fillStyle = falloff;
  hctx.fillRect(0, 0, 128, 128);
  const glowMat = new T.SpriteMaterial({
    map: new T.CanvasTexture(haloCanvas),
    transparent: true, depthWrite: false, blending: T.AdditiveBlending, toneMapped: false
  });
  for (const o of meshes) {
    if (o.name === 'Optical sensor') {
      const glow = new T.Sprite(glowMat);
      glow.scale.set(0.258, 0.258, 1);
      glow.position.set(0, 0, 0.04);
      glow.renderOrder = 5;
      glow.raycast = () => {};
      o.parent.add(glow);
    }
  }

  // Cross-Section Clipping Plane state
  const clipPlane = new T.Plane(new T.Vector3(-1, 0, 0), 0);
  const sectionState = { axis: 'off', pos: 0.0 };

  function updateSectionPlaneTransform() {
    const ax = sectionState.axis;
    if (ax === 'off') {
      sectionGuide.visible = false;
      for (const mat of rigMaterials) {
        if (mat.clippingPlanes && mat.clippingPlanes.length) {
          mat.clippingPlanes = [];
          mat.needsUpdate = true;
        }
      }
      return;
    }

    const rPos = vehicleRoot.position;
    let coord = 0;
    if (ax === 'x') {
      coord = sectionState.pos * 2.2;
      clipPlane.normal.set(-1, 0, 0);
      clipPlane.constant = rPos.x + coord;
      sectionGuide.position.set(rPos.x + coord, rPos.y + 0.05, rPos.z - 0.45);
      sectionGuide.rotation.set(0, PI / 2, 0);
    } else if (ax === 'y') {
      coord = sectionState.pos * 1.45;
      clipPlane.normal.set(0, -1, 0);
      clipPlane.constant = rPos.y + coord;
      sectionGuide.position.set(rPos.x, rPos.y + coord, rPos.z - 0.45);
      sectionGuide.rotation.set(PI / 2, 0, 0);
    } else if (ax === 'z') {
      coord = sectionState.pos * 3.1 - 0.45;
      clipPlane.normal.set(0, 0, -1);
      clipPlane.constant = rPos.z + coord;
      sectionGuide.position.set(rPos.x, rPos.y + 0.05, rPos.z + coord);
      sectionGuide.rotation.set(0, 0, 0);
    }

    sectionGuide.visible = true;
    for (const mat of rigMaterials) {
      if (!mat.clippingPlanes || mat.clippingPlanes.length === 0) {
        mat.clippingPlanes = [clipPlane];
        mat.clipShadows = true;
        mat.needsUpdate = true;
      }
    }
  }

  function setSectionPlane(axis = 'off', pos = null) {
    const normAx = ['x', 'y', 'z', 'off'].includes(axis) ? axis : 'off';
    sectionState.axis = normAx;
    if (typeof pos === 'number' && !Number.isNaN(pos)) {
      sectionState.pos = clamp(pos, -1, 1);
    }
    updateSectionPlaneTransform();
    return { ...sectionState };
  }

  // Simulation data cache populated by sim_engine.js (100% inside site/)
  const simData = {
    bundleLoaded: false,
    feaBins: null,
    feaMeta: {
      source: 'CalculiX ccx 2.21 (C3D8I Fine 6,300 elem)',
      peak_von_mises_mpa: 168.19,
      yield_strength_mpa: 560.0,
      safety_factor: 2.705,
      tip_deflection_mm: 17.203,
      first_modal_freq_hz: 100.0
    }
  };

  function buildFeaProfileFromNodes(nodes) {
    if (!Array.isArray(nodes) || nodes.length < 4) return null;
    const NB = 24;
    const leMax = new Float32Array(NB);
    const teMax = new Float32Array(NB);
    const allMax = new Float32Array(NB);
    for (const nd of nodes) {
      const t = clamp(Number(nd.span_t ?? 0), 0, 1);
      const u = Number(nd.chord_u ?? 0);
      const vm = Math.max(0, Number(nd.von_mises_mpa ?? 0));
      const b = Math.min(NB - 1, Math.floor(t * NB));
      if (vm > allMax[b]) allMax[b] = vm;
      if (u >= 0) { if (vm > leMax[b]) leMax[b] = vm; }
      else { if (vm > teMax[b]) teMax[b] = vm; }
    }
    for (const arr of [allMax, leMax, teMax]) {
      for (let i = 0; i < NB; i++) {
        if (arr[i] <= 0) {
          let l = i - 1; while (l >= 0 && arr[l] <= 0) l--;
          let r = i + 1; while (r < NB && arr[r] <= 0) r++;
          if (l >= 0 && r < NB) arr[i] = arr[l] + (arr[r] - arr[l]) * ((i - l) / (r - l));
          else if (l >= 0) arr[i] = arr[l] * 0.85;
          else if (r < NB) arr[i] = arr[r];
        }
      }
    }
    return { NB, allMax, leMax, teMax };
  }

  let feaEnabled = false;
  let cpEnabled = false;
  let lastFeaLoadScale = -1;
  let lastCpSig = '';

  function syncWingMaterials() {
    for (const id of WING_IDS) {
      for (const m of wings[id].strataMeshes) {
        const isMembrane = m.name.startsWith('Membrane_');
        if (isMembrane && cpEnabled && m.userData.cpMaterial) {
          m.material = m.userData.cpMaterial;
          if (m.userData.cpColors) {
            m.geometry.attributes.color.array.set(m.userData.cpColors);
            m.geometry.attributes.color.needsUpdate = true;
          }
        } else if (feaEnabled && m.userData.feaMaterial) {
          m.material = m.userData.feaMaterial;
          if (isMembrane && m.userData.feaColors) {
            m.geometry.attributes.color.array.set(m.userData.feaColors);
            m.geometry.attributes.color.needsUpdate = true;
          }
        } else if (m.userData.origMaterial) {
          m.material = m.userData.origMaterial;
        }
      }
    }
  }

  function updateFeaVertexColors(loadScale = 1.0, force = false) {
    if (!force && Math.abs(loadScale - lastFeaLoadScale) < 0.02) return;
    lastFeaLoadScale = loadScale;

    const nodalBins = simData.feaBins || null;
    const peakBase = Math.max(1, simData.feaMeta.peak_von_mises_mpa);

    for (const id of WING_IDS) {
      const w = wings[id];
      const maxSpan = w.spanLen;
      for (const m of w.strataMeshes) {
        const pos = m.geometry.attributes.position;
        const col = m.geometry.attributes.color;
        if (!pos || !col) continue;
        const isSpar = m.name.startsWith('Spars_') || m.name.startsWith('EdgeFerrules_');
        const isRadial = m.name.startsWith('RadialVeins_');
        const isMembrane = m.name.startsWith('Membrane_');
        const layerWeight = isSpar ? 1.0 : (isRadial ? 0.80 : (isMembrane ? 0.42 : 0.58));

        for (let i = 0; i < pos.count; i++) {
          const px = Math.abs(pos.getX(i));
          const pz = pos.getZ(i);
          const spanFrac = clamp((px - 0.36) / Math.max(0.5, maxSpan - 0.36), 0, 1);

          let normStress;
          if (nodalBins) {
            const idxF = spanFrac * (nodalBins.NB - 1);
            const i0 = Math.floor(idxF);
            const i1 = Math.min(nodalBins.NB - 1, i0 + 1);
            const f = idxF - i0;
            const chordBias = clamp((w.front ? pz : pz + 1.2 * spanFrac) * 0.65, -1, 1);
            const arr = chordBias >= 0 ? nodalBins.leMax : nodalBins.teMax;
            const v0 = arr[i0] > 0 ? arr[i0] : nodalBins.allMax[i0];
            const v1 = arr[i1] > 0 ? arr[i1] : nodalBins.allMax[i1];
            normStress = Math.pow(clamp((v0 * (1 - f) + v1 * f) / peakBase, 0, 1), 0.78);
          } else {
            const cantilever = Math.pow(1 - spanFrac, 1.85);
            const rootFillet = 0.24 * Math.exp(-spanFrac * 11.0);
            const leadingBias = clamp(0.76 + 0.30 * Math.tanh((w.front ? pz : pz + 1.2 * spanFrac) * 1.1), 0.55, 1.08);
            normStress = (cantilever * 0.86 + rootFillet) * leadingBias;
          }

          const sVal = clamp(normStress * layerWeight * loadScale, 0, 1);
          const [r, g, b] = turboRGB(sVal);
          if (isMembrane && m.userData.feaColors) {
            m.userData.feaColors[i * 3] = r;
            m.userData.feaColors[i * 3 + 1] = g;
            m.userData.feaColors[i * 3 + 2] = b;
            if (!cpEnabled) col.setXYZ(i, r, g, b);
          } else {
            col.setXYZ(i, r, g, b);
          }
        }
        col.needsUpdate = true;
      }
    }
  }

  function updateCpVertexColors(freqHz, phaseDeg, vFwdMs, simPhaseRad) {
    if (!cpEnabled) return;
    const sig = `${freqHz.toFixed(1)}_${Math.round(phaseDeg)}_${vFwdMs.toFixed(1)}_${Math.round(simPhaseRad * 6)}`;
    if (sig === lastCpSig) return;
    lastCpSig = sig;

    const dynAmp = clamp(Math.pow(Math.max(8, freqHz) / 20.0, 1.4), 0.35, 1.35);
    const phaseRad = phaseDeg * DEG2RAD;
    for (const id of WING_IDS) {
      const w = wings[id];
      const m = w.membraneMesh;
      if (!m || !m.userData.cpColors) continue;
      const pos = m.geometry.attributes.position;
      const col = m.geometry.attributes.color;
      const dst = m.userData.cpColors;
      const phi = simPhaseRad + (w.front ? 0 : phaseRad);
      const strokeBoost = 0.72 + 0.28 * Math.abs(Math.cos(phi));
      const fwdShift = clamp(vFwdMs / 4.5, 0, 1) * 0.14;

      for (let i = 0; i < pos.count; i++) {
        const px = Math.abs(pos.getX(i));
        const pz = pos.getZ(i);
        const rFrac = clamp((px - 0.36) / Math.max(0.5, w.spanLen - 0.36), 0, 1);
        const zRef = w.front ? pz : (pz + 2.85 * rFrac);
        // Strong LEV suction core near leading edge around 55%-85% span
        const spanEnv = Math.pow(rFrac, 1.35) * Math.exp(-Math.pow((rFrac - 0.74) / 0.34, 2)) * 1.45;
        const leCore = clamp(0.52 + 0.48 * Math.tanh((zRef + 0.18) * 2.1), 0.08, 1.0);
        const cpNorm = clamp((0.16 + spanEnv * leCore * 0.78 + fwdShift) * dynAmp * strokeBoost, 0, 1);
        const [r, g, b] = cpColorRGB(cpNorm);
        dst[i * 3] = r;
        dst[i * 3 + 1] = g;
        dst[i * 3 + 2] = b;
        col.setXYZ(i, r, g, b);
      }
      col.needsUpdate = true;
    }
  }

  updateFeaVertexColors(1.0, true);

  function setFeaStressVisible(enabled) {
    feaEnabled = !!enabled;
    syncWingMaterials();
    if (feaEnabled) updateFeaVertexColors(lastFeaLoadScale > 0 ? lastFeaLoadScale : 1.0, true);
  }

  function setCpOverlayVisible(enabled) {
    cpEnabled = !!enabled;
    syncWingMaterials();
    if (cpEnabled) {
      lastCpSig = '';
      updateCpVertexColors(20, 180, 0, 0);
    }
  }

  function applySimBundleData(bundle, feaNodes = null) {
    if (!bundle) return;
    simData.bundleLoaded = true;
    if (bundle.fea) {
      simData.feaMeta = {
        source: bundle.fea.solver || 'CalculiX ccx 2.21',
        peak_von_mises_mpa: Number(bundle.fea.peak_spar_mpa ?? 168.19),
        yield_strength_mpa: Number(bundle.fea.allowable_spar_mpa ?? 560.0),
        safety_factor: Number(bundle.fea.governing_sf ?? 2.705),
        tip_deflection_mm: Number(bundle.fea.max_tip_deflection_mm ?? 17.203),
        first_modal_freq_hz: Number(bundle.fea.mode1_freq_hz ?? 100.0)
      };
    }
    if (Array.isArray(feaNodes) && feaNodes.length >= 10) {
      simData.feaBins = buildFeaProfileFromNodes(feaNodes);
    }
    updateFeaVertexColors(lastFeaLoadScale > 0 ? lastFeaLoadScale : 1.0, true);
  }

  // 8-Stage Assembly Animation controller
  let activeAssemblyStage = null;
  function setAssemblyStage(stageFloat) {
    activeAssemblyStage = (stageFloat === null || stageFloat === undefined) ? null : clamp(Number(stageFloat), 0, 8);
    if (activeAssemblyStage === null) {
      for (const item of assemblyItems) {
        item.mesh.visible = true;
        item.mesh.position.copy(item.originPos);
      }
      return;
    }
    const activeIdx = Math.ceil(activeAssemblyStage);
    const frac = activeAssemblyStage === 0 ? 0 : (activeAssemblyStage - Math.floor(activeAssemblyStage) || 1);
    const slideT = 1 - minJerk(frac);
    for (const item of assemblyItems) {
      if (item.stage < activeIdx) {
        item.mesh.visible = true;
        item.mesh.position.copy(item.originPos);
      } else if (item.stage === activeIdx && activeAssemblyStage > 0) {
        item.mesh.visible = true;
        item.mesh.position.copy(item.originPos).addScaledVector(item.vec, slideT);
      } else {
        item.mesh.visible = false;
        item.mesh.position.copy(item.originPos);
      }
    }
  }

  function getAssemblyStageMeshes(stageInt) {
    return assemblyItems.filter(it => it.stage === stageInt).map(it => it.mesh);
  }

  // Exact real-time Grashof Crank-Rocker & 2-Stage Spur Gear Kinematic Update per channel
  function updateDriveChannel(ch, flapRad, strokeVel = 0, isFlying = false) {
    const beta = ch.betaMid + flapRad;
    const rockerAngle = ch.baseAngleO4toO2 + (ch.side > 0 ? beta : -beta);
    const bx = ch.o4x + ch.L4 * Math.cos(rockerAngle);
    const by = ch.o4y + ch.L4 * Math.sin(rockerAngle);

    if (isFlying && Math.abs(strokeVel) > 0.02) {
      const desiredSign = (strokeVel > 0 ? 1 : -1) * (ch.side > 0 ? 1 : -1);
      const dToB = Math.hypot(bx - ch.o2x, by - ch.o2y);
      const nearExtreme = (dToB > (ch.L2 + ch.L3) - 0.045) || (dToB < Math.abs(ch.L3 - ch.L2) + 0.045);
      if (nearExtreme) ch.branchSign = desiredSign;
    }

    const ptA = solveCircleIntersection2D(ch.o2x, ch.o2y, ch.L2, bx, by, ch.L3, ch.branchSign);
    const wrappedCrank = Math.atan2(ptA.y - ch.o2y, ptA.x - ch.o2x);

    if (ch.lastWrappedCrank === null) {
      ch.crankAngle = wrappedCrank;
    } else {
      let delta = wrappedCrank - ch.lastWrappedCrank;
      while (delta > PI) delta -= TAU;
      while (delta < -PI) delta += TAU;
      ch.crankAngle += delta;
    }
    ch.lastWrappedCrank = wrappedCrank;

    orientLinkMesh(ch.crankMesh, ch.o2x, ch.o2y, ptA.x, ptA.y, ch.zLink);
    orientLinkMesh(ch.couplerMesh, ptA.x, ptA.y, bx, by, ch.zLink + 0.024);
    orientLinkMesh(ch.rockerMesh, ch.o4x, ch.o4y, bx, by, ch.zLink);
    ch.pinA.position.set(ptA.x, ptA.y, ch.zLink + 0.012);
    ch.pinB.position.set(bx, by, ch.zLink + 0.012);

    ch.points.O2.set(ch.o2x, ch.o2y, ch.zLink);
    ch.points.A.set(ptA.x, ptA.y, ch.zLink);
    ch.points.B.set(bx, by, ch.zLink);
    ch.points.O4.set(ch.o4x, ch.o4y, ch.zLink);

    ch.bullGroup.rotation.z = ch.crankAngle;
    ch.midShaftGroup.rotation.z = -ch.crankAngle * ch.RATIO_MID;
    ch.pinion1Group.rotation.z = ch.crankAngle * ch.RATIO_MOT;
    ch.rotorBell.rotation.z = ch.crankAngle * ch.RATIO_MOT;
  }

  const _p0 = V(), _p1 = V(), _p2 = V(), _up = V(0, 1, 0), _dir = V();
  const _invRoot = new T.Matrix4();

  function applyRigPose(poseState, simPhaseRad, elapsedSec, simEval = null) {
    // 1. Whole-body 6-DoF transform
    const pos = poseState.whole_body_transform.position;
    const rot = poseState.whole_body_transform.rotation_deg;
    const hoverBob = poseState.flying ? (0.065 * Math.sin(simPhaseRad * 2.0) * (poseState.freq_hz / 20)) : 0;
    vehicleRoot.position.set(pos[0], pos[1] + hoverBob, pos[2]);
    vehicleRoot.rotation.order = 'YXZ';
    vehicleRoot.rotation.set(
      -rot.pitch * DEG2RAD,
      rot.yaw * DEG2RAD,
      -rot.roll * DEG2RAD
    );

    if (sectionState.axis !== 'off') updateSectionPlaneTransform();

    // 2. Subsystem-scoped fine explosion (disabled during assembly stage mode)
    if (activeAssemblyStage === null) {
      const e = clamp(poseState.exploded_ratio, 0, 1);
      const scope = poseState.explode_scope || 'all';
      for (const item of explodeItems) {
        let amt = 0;
        if (scope === 'all') amt = e;
        else if (scope === item.scope) amt = e;

        const mult = (scope === 'thorax_cowl' && item.isCowl) ? 1.48 : 1.0;
        item.o.position.copy(item.origin).addScaledVector(item.offset, amt * mult);

        if (item.o.name.startsWith('Iris_')) {
          const idx = Number(item.o.name.split('_')[2]) || 0;
          item.o.rotation.z = idx * TAU / 10 + 0.43 * (scope === 'head_optics' ? e : 0);
        }
      }

      const veinAmt = (scope === 'wing_veins') ? e : (scope === 'all' ? e * 0.35 : 0);
      for (const id of WING_IDS) {
        for (const m of wings[id].strataMeshes) {
          const d = m.userData.veinDelta;
          const orig = m.userData.originPos;
          if (d && orig) {
            m.position.set(orig.x + d[0] * veinAmt, orig.y + d[1] * veinAmt, orig.z + d[2] * veinAmt);
          }
        }
      }
    }

    // 3. Articulated 3-Joint Abdomen
    for (const segId of ABDOMEN_IDS) {
      const a = poseState.abdomen_angles[segId];
      const seg = abdomenSegments[segId];
      seg.rotation.order = 'YXZ';
      seg.rotation.x = clamp(a.pitch_deg, ...LIMITS.abdomen_pitch_deg) * DEG2RAD;
      seg.rotation.y = clamp(a.yaw_deg, ...LIMITS.abdomen_yaw_deg) * DEG2RAD;
    }

    // 4. 4-Wing Independent Sweep + Flap + AoA Pitch + Crank-Rocker Sync
    const phaseOffsetRad = (poseState.phase_deg || 0) * DEG2RAD;
    const freqHz = clamp(poseState.freq_hz || 0, ...LIMITS.freq_hz);
    const omega = TAU * freqHz;
    const strokeAmp = clamp(poseState.stroke_amp_deg ?? 38, 0, 46);
    const meanAoA = clamp(poseState.mean_aoa_deg ?? 16, -35, 45);

    let avgCrankAngle = 0;
    const instWingKin = {};

    for (const id of WING_IDS) {
      const w = wings[id];
      const ch = driveChannels[id];
      const wa = poseState.wing_angles[id];

      let flapDeg = wa.flap_deg;
      let pitchDeg = wa.pitch_deg;
      const sweepDeg = clamp(wa.sweep_deg, ...LIMITS.sweep_deg);
      let strokeVel = 0;

      if (poseState.flying && freqHz > 0.05) {
        const phi = simPhaseRad + (w.front ? 0 : phaseOffsetRad);
        const flapOffset = w.front ? 4.0 : -2.0;
        flapDeg = clamp(flapOffset + strokeAmp * Math.sin(phi), ...LIMITS.flap_deg);
        strokeVel = strokeAmp * DEG2RAD * omega * Math.cos(phi);
        const featherAmp = 14 + Math.abs(meanAoA) * 0.45;
        pitchDeg = clamp(meanAoA * 0.45 - featherAmp * Math.cos(phi), ...LIMITS.pitch_deg);
        wa.live_flap_deg = +flapDeg.toFixed(1);
        wa.live_pitch_deg = +pitchDeg.toFixed(1);
      } else {
        flapDeg = clamp(flapDeg, ...LIMITS.flap_deg);
        pitchDeg = clamp(pitchDeg, ...LIMITS.pitch_deg);
        wa.live_flap_deg = +flapDeg.toFixed(1);
        wa.live_pitch_deg = +pitchDeg.toFixed(1);
      }

      const flapRad = flapDeg * DEG2RAD;
      const pitchRad = pitchDeg * DEG2RAD;
      const sweepRad = sweepDeg * DEG2RAD;

      w.sweepNode.rotation.y = w.baseSweepRad + w.side * sweepRad;
      w.flapNode.rotation.z = w.side * flapRad;
      w.pitchNode.rotation.x = -pitchRad;

      updateDriveChannel(ch, flapRad, strokeVel, poseState.flying && freqHz > 0.05);
      avgCrankAngle += ch.crankAngle * 0.25;
      instWingKin[id] = { flapDeg, pitchDeg, sweepDeg, strokeVel };
    }

    for (const g of centralGears) {
      g.o.rotation.z = g.base + (g.o.userData.gear === 24 ? 1 : -1) * avgCrankAngle * (24 / g.o.userData.gear);
    }
    for (const r of centralRams) {
      r.o.position.z = r.originZ + 0.068 * Math.sin(avgCrankAngle + r.phase);
    }

    vehicleRoot.updateMatrixWorld(true);

    // 5. Telemetry & Overlays synced with real SimWorkbenchEngine when provided
    const mass_g = simEval?.mass_g ?? 64.70;
    const weight_N = (mass_g / 1000) * 9.81;

    const s1p = poseState.abdomen_angles.seg1.pitch_deg * DEG2RAD;
    const s2p = poseState.abdomen_angles.seg2.pitch_deg * DEG2RAD;
    const s3p = poseState.abdomen_angles.seg3.pitch_deg * DEG2RAD;
    const s1y = poseState.abdomen_angles.seg1.yaw_deg * DEG2RAD;
    const s2y = poseState.abdomen_angles.seg2.yaw_deg * DEG2RAD;
    const avgSweep = 0.25 * (
      poseState.wing_angles.LF.sweep_deg + poseState.wing_angles.RF.sweep_deg +
      poseState.wing_angles.LR.sweep_deg + poseState.wing_angles.RR.sweep_deg
    );

    const cgX_mm = +(3.4 * Math.sin(s1y) + 2.8 * Math.sin(s1y + s2y)).toFixed(2);
    const cgY_mm = +(1.4 + 2.8 * Math.sin(s1p) + 2.4 * Math.sin(s1p + s2p) + 1.6 * Math.sin(s1p + s2p + s3p)).toFixed(2);
    const cgZ_mm = +(-4.2 + 2.1 * (1 - Math.cos(s1p + s2p)) - avgSweep * 0.14).toFixed(2);
    const cgTrimOffset_mm = Math.hypot(cgX_mm, cgZ_mm + 4.2);

    _invRoot.copy(vehicleRoot.matrixWorld).invert();
    let totalInstLift_N = 0;
    let colWeighted = V();
    let colWeightSum = 0;

    const liftScale = simEval && poseState.flying ? (simEval.avg_lift_n / 1.038) : (poseState.flying ? Math.pow(freqHz / 20.0, 2) : 0.0);
    const vFwd = simEval?.v_fwd_ms ?? poseState.sim_params?.v_fwd_ms ?? 0;

    for (const id of WING_IDS) {
      const w = wings[id];
      const kin = instWingKin[id];
      const effVel = poseState.flying ? Math.abs(kin.strokeVel) : 0.4;
      const aoaRad = (Math.abs(kin.pitchDeg) + 16) * DEG2RAD;
      const wingLift = poseState.flying
        ? Math.max(0.02, 0.26 * liftScale * (0.45 + 0.55 * Math.abs(Math.sin(simPhaseRad + (w.front ? 0 : phaseOffsetRad) + PI * 0.5))) * (0.65 + 0.35 * Math.sin(aoaRad)))
        : 0;
      totalInstLift_N += wingLift;

      // Update Aero LEV Lift/Thrust Arrows & Helical Wake Streamlines
      if (aero.group.visible) {
        const wa = aero.wingAero[id];
        const aeroScale = poseState.flying ? clamp(liftScale * 1.15, 0.4, 2.2) : 0.42;

        // LEV leading-edge suction vortex tube
        _p0.set(w.side * 0.58, 0.10, w.front ? 0.38 : -0.15).applyMatrix4(w.blade.matrixWorld).applyMatrix4(_invRoot);
        _p1.set(w.side * (w.spanLen * 0.92), 0.10, w.front ? 1.18 : -2.85).applyMatrix4(w.blade.matrixWorld).applyMatrix4(_invRoot);
        _dir.subVectors(_p1, _p0);
        const coreLen = Math.max(0.1, _dir.length());
        wa.levCore.position.copy(_p0).addScaledVector(_dir, 0.5);
        wa.levCore.quaternion.setFromUnitVectors(_up, _dir.clone().normalize());
        wa.levCore.scale.set(0.8 + 0.45 * aeroScale, coreLen, 0.8 + 0.45 * aeroScale);
        wa.levCore.material.opacity = clamp(0.18 + 0.28 * aeroScale, 0.18, 0.52);

        for (let i = 0; i < aero.stations.length; i++) {
          const frac = aero.stations[i];
          const lx = w.side * (0.42 + (w.spanLen - 0.42) * frac);
          const lz = (w.front ? 1.15 : -2.8) * frac;
          _p0.set(lx, 0.08, lz).applyMatrix4(w.blade.matrixWorld).applyMatrix4(_invRoot);

          const spanWeight = Math.pow(frac, 1.25) * (1.15 - 0.25 * frac);
          const arrowLen = clamp((0.38 + 1.35 * spanWeight * aeroScale * (0.65 + 0.35 * Math.sin(aoaRad))), 0.24, 2.45);
          const la = wa.liftArrows[i];
          la.position.copy(_p0);
          la.rotation.set(0, 0, 0);
          la.userData.shaft.scale.set(1, arrowLen, 1);
          la.userData.head.position.set(0, arrowLen, 0);
          const highMat = arrowLen > 1.35 ? aero.liftHighMat : aero.liftMat;
          la.userData.shaft.material = highMat;
          la.userData.head.material = highMat;

          colWeighted.addScaledVector(_p0, arrowLen);
          colWeightSum += arrowLen;
        }

        for (const tItem of wa.thrustArrows) {
          const frac = aero.stations[tItem.stationIdx];
          const lx = w.side * (0.42 + (w.spanLen - 0.42) * frac);
          const lz = (w.front ? 1.15 : -2.8) * frac;
          _p0.set(lx, 0.04, lz).applyMatrix4(w.blade.matrixWorld).applyMatrix4(_invRoot);
          const tLen = clamp(0.28 + 0.24 * vFwd + 0.32 * aeroScale, 0.22, 1.55);
          tItem.arrow.position.copy(_p0);
          tItem.arrow.rotation.set(PI / 2, 0, 0);
          tItem.arrow.userData.shaft.scale.set(1, tLen, 1);
          tItem.arrow.userData.head.position.set(0, tLen, 0);
        }

        // Helical downwash wake streamlines
        for (const wr of wa.wakeRibbons) {
          const lx = w.side * (0.45 + (w.spanLen - 0.45) * wr.frac);
          const lz = (w.front ? 1.15 : -2.8) * wr.frac - 0.45;
          _p0.set(lx, -0.05, lz).applyMatrix4(w.blade.matrixWorld).applyMatrix4(_invRoot);
          const attr = wr.line.geometry.attributes.position;
          const speed = poseState.flying ? (5.2 + vFwd * 1.4) : 1.6;
          for (let k = 0; k < wr.pts; k++) {
            const s = k / (wr.pts - 1);
            const swirl = elapsedSec * speed - s * 7.5 + (w.front ? 0 : phaseOffsetRad);
            const rSwirl = 0.09 + 0.22 * s * aeroScale;
            const wx = _p0.x + Math.cos(swirl) * rSwirl * w.side;
            const wy = _p0.y - s * (1.85 + 0.85 * aeroScale);
            const wz = _p0.z - s * (0.85 + 0.55 * vFwd) + Math.sin(swirl) * rSwirl * 0.65;
            attr.setXYZ(k, wx, wy, wz);
            if (k === Math.floor(wr.pts * 0.55)) {
              wr.wArrow.position.set(wx, wy, wz);
              wr.wArrow.rotation.set(PI - 0.35 - vFwd * 0.08, 0, 0);
              wr.wArrow.userData.shaft.scale.set(0.8, 0.36, 0.8);
              wr.wArrow.userData.head.position.set(0, 0.36, 0);
            }
          }
          attr.needsUpdate = true;
        }
      }
    }

    // Update FEA stress color scale dynamically if enabled
    if (feaEnabled && simEval) {
      updateFeaVertexColors(simEval.fea_load_scale, false);
    }
    if (cpEnabled) {
      updateCpVertexColors(freqHz || (simEval?.freq_hz ?? 20), poseState.phase_deg ?? 180, vFwd, simPhaseRad);
    }

    // Update Universal Avatar Skeleton
    if (avatar.group.visible) {
      const spinePts = [
        V(0, 0.045, 1.98),
        V(0, 0, 0),
        V(0, 0, 0).applyMatrix4(abdomenSegments.seg1.matrixWorld).applyMatrix4(_invRoot),
        V(0, 0, 0).applyMatrix4(abdomenSegments.seg2.matrixWorld).applyMatrix4(_invRoot),
        V(0, 0, 0).applyMatrix4(abdomenSegments.seg3.matrixWorld).applyMatrix4(_invRoot),
        V(0, 0, -0.82).applyMatrix4(abdomenSegments.seg3.matrixWorld).applyMatrix4(_invRoot)
      ];
      const spAttr = avatar.spineLine.geometry.attributes.position;
      for (let i = 0; i < spinePts.length; i++) {
        spAttr.setXYZ(i, spinePts[i].x, spinePts[i].y, spinePts[i].z);
        avatar.spineNodes[i].position.copy(spinePts[i]);
      }
      spAttr.needsUpdate = true;

      for (const id of WING_IDS) {
        const w = wings[id];
        const ch = driveChannels[id];
        const wl = avatar.wingLines[id];
        _p0.set(0, w.front ? 0.12 : -0.10, w.front ? 0.17 : -0.987);
        _p1.set(0, 0, 0).applyMatrix4(w.hinge.matrixWorld).applyMatrix4(_invRoot);
        _p2.set(w.side * w.spanLen, 0, w.front ? 1.25 : -3.25).applyMatrix4(w.blade.matrixWorld).applyMatrix4(_invRoot);

        const spanAttr = wl.spanLine.geometry.attributes.position;
        spanAttr.setXYZ(0, _p0.x, _p0.y, _p0.z);
        spanAttr.setXYZ(1, _p1.x, _p1.y, _p1.z);
        spanAttr.setXYZ(2, _p2.x, _p2.y, _p2.z);
        spanAttr.needsUpdate = true;
        wl.hingeNode.position.copy(_p1);
        wl.tipNode.position.copy(_p2);

        const cx = w.side * (0.38 + (w.spanLen - 0.38) * 0.60);
        const cz = (w.front ? 1.25 : -3.25) * 0.60;
        _p0.set(cx, 0, cz + 0.95).applyMatrix4(w.blade.matrixWorld).applyMatrix4(_invRoot);
        _p1.set(cx, 0, cz - 0.95).applyMatrix4(w.blade.matrixWorld).applyMatrix4(_invRoot);
        const chAttr = wl.chordLine.geometry.attributes.position;
        chAttr.setXYZ(0, _p0.x, _p0.y, _p0.z);
        chAttr.setXYZ(1, _p1.x, _p1.y, _p1.z);
        chAttr.needsUpdate = true;

        const lpAttr = wl.crankLoop.geometry.attributes.position;
        lpAttr.setXYZ(0, ch.points.O2.x, ch.points.O2.y, ch.points.O2.z);
        lpAttr.setXYZ(1, ch.points.A.x, ch.points.A.y, ch.points.A.z);
        lpAttr.setXYZ(2, ch.points.B.x, ch.points.B.y, ch.points.B.z);
        lpAttr.setXYZ(3, ch.points.O4.x, ch.points.O4.y, ch.points.O4.z);
        lpAttr.needsUpdate = true;
        wl.pinANode.position.copy(ch.points.A);
        wl.pinBNode.position.copy(ch.points.B);
      }

      avatar.cogGroup.position.set(cgX_mm / 15.6, cgY_mm / 15.6, cgZ_mm / 15.6);
      avatar.cogGroup.rotation.y = elapsedSec * 1.4;
      if (colWeightSum > 0) {
        colWeighted.multiplyScalar(1 / colWeightSum);
        avatar.colGroup.position.set(colWeighted.x, colWeighted.y + 0.45, colWeighted.z);
      } else {
        avatar.colGroup.position.set(0, 0.55, -0.35);
      }
    }

    // Update 6-DoF Stability & CoG/CoL Vectors
    if (stability.group.visible) {
      const cogPos = V(cgX_mm / 15.6, cgY_mm / 15.6, cgZ_mm / 15.6);
      const colPos = V(0, 0.35, -0.35 + (vFwd > 0.2 ? 0.14 : 0));
      stability.cogBall.position.copy(cogPos);
      stability.weightArrow.position.copy(cogPos);
      const wLen = 1.35;
      stability.weightArrow.userData.sh.scale.set(1, wLen, 1);
      stability.weightArrow.userData.hd.position.set(0, wLen, 0);

      stability.colDiamond.position.copy(colPos);
      stability.colDiamond.rotation.y = elapsedSec * 1.8;
      stability.liftArrow.position.copy(colPos);
      const curLwr = simEval ? simEval.lwr : (poseState.flying ? 1.67 : 0.65);
      const lLen = clamp(wLen * Math.max(0.35, curLwr), 0.45, 2.8);
      stability.liftArrow.userData.sh.scale.set(1, lLen, 1);
      stability.liftArrow.userData.hd.position.set(0, lLen, 0);

      const rms = simEval?.hover_z_rms_mm ?? 0.35;
      const heaveScale = clamp(rms / 0.35, 0.6, 4.5);
      stability.bandCyl.scale.set(1, 0.45 + 0.45 * heaveScale, 1);
      stability.bandCyl.position.set(0, 0, -0.38);
      stability.rippleRing.position.set(0, 0.08 * heaveScale * Math.sin(elapsedSec * 7.5), -0.38);
      const colHex = rms > 1.1 ? 0xff9800 : 0x00d98b;
      stability.rippleRing.material.color.setHex(colHex);
      stability.bandCyl.material.color.setHex(colHex);
    }

    const cycleAvgLift_N = simEval ? simEval.avg_lift_n : +(poseState.flying ? totalInstLift_N : 0).toFixed(3);
    const lwr = simEval ? simEval.lwr : +(cycleAvgLift_N / weight_N).toFixed(2);
    const displayPeakStress = simEval ? simEval.peak_stress_mpa : simData.feaMeta.peak_von_mises_mpa;
    const safetyFactor = simEval ? simEval.safety_factor : simData.feaMeta.safety_factor;

    return {
      inst_lift_N: +(poseState.flying ? Math.max(totalInstLift_N, cycleAvgLift_N * 0.75) : 0).toFixed(3),
      cycle_avg_lift_N: +cycleAvgLift_N.toFixed(3),
      lwr: +lwr.toFixed(2),
      mass_g: +mass_g.toFixed(2),
      cg_trim_offset_mm: +cgTrimOffset_mm.toFixed(1),
      cg_xyz_mm: [+cgX_mm.toFixed(1), +cgY_mm.toFixed(1), +cgZ_mm.toFixed(1)],
      peak_stress_mpa: +displayPeakStress.toFixed(1),
      safety_factor: +safetyFactor.toFixed(2),
      tip_deflection_mm: +(simEval?.tip_deflection_mm ?? simData.feaMeta.tip_deflection_mm).toFixed(2),
      first_modal_freq_hz: simData.feaMeta.first_modal_freq_hz,
      fea_source: simData.feaMeta.source
    };
  }

  // Parametric 3D CAD Geometry Rebuild & Analytical Physics Recalculation (Tab 2)
  // Directly coupled to mfg/cad/odonata_07_parametric_cad.py :: PARAMS & sim/cases.yaml
  const PARAM_DEFAULTS = {
    R_FW_mm: 164.0,
    chord_scale: 1.32,
    spar_root_h_mm: 2.60,
    spar_wall_mm: 0.35,
    crank_a_mm: 4.20
  };
  let currentParametric = { ...PARAM_DEFAULTS };

  function setParametricGeometry(nextParams = {}) {
    const p = {
      R_FW_mm: clamp(Number(nextParams.R_FW_mm ?? currentParametric.R_FW_mm), 140, 184),
      chord_scale: clamp(Number(nextParams.chord_scale ?? currentParametric.chord_scale), 1.0, 1.5),
      spar_root_h_mm: clamp(Number(nextParams.spar_root_h_mm ?? currentParametric.spar_root_h_mm), 1.8, 3.2),
      spar_wall_mm: clamp(Number(nextParams.spar_wall_mm ?? currentParametric.spar_wall_mm), 0.25, 0.50),
      crank_a_mm: clamp(Number(nextParams.crank_a_mm ?? currentParametric.crank_a_mm), 3.4, 5.0)
    };
    currentParametric = p;

    const spanRatio = p.R_FW_mm / PARAM_DEFAULTS.R_FW_mm;
    const chordRatio = p.chord_scale / PARAM_DEFAULTS.chord_scale;
    const sparHRatio = p.spar_root_h_mm / PARAM_DEFAULTS.spar_root_h_mm;
    const wallRatio = p.spar_wall_mm / PARAM_DEFAULTS.spar_wall_mm;
    const crankRatio = p.crank_a_mm / PARAM_DEFAULTS.crank_a_mm;

    // 1. Live 3D Geometry Deformation on all 4 Wings (Span, Chord, Box Spar Depth/Clamp)
    for (const id of WING_IDS) {
      const w = wings[id];
      w.spanLen = w.baseSpanLen * spanRatio;
      w.blade.scale.set(spanRatio, 1.0 + (sparHRatio - 1.0) * 0.45, chordRatio);
      if (w.sparMesh) {
        w.sparMesh.scale.set(1.0, sparHRatio * (0.85 + 0.15 * wallRatio), 0.90 + 0.10 * sparHRatio);
      }
      if (w.clampMesh && w.clampBaseScale) {
        w.clampMesh.scale.set(
          w.clampBaseScale.x,
          w.clampBaseScale.y * sparHRatio,
          w.clampBaseScale.z * (0.92 + 0.08 * sparHRatio)
        );
      }
    }

    // 2. Live 3D Grashof 4-Bar Crank Arm Length Update across all 4 Thorax Channels
    for (const id of WING_IDS) {
      const ch = driveChannels[id];
      ch.L2 = 0.175 * crankRatio;
      const L1 = ch.L1, L2 = ch.L2, L3 = ch.L3, L4 = ch.L4;
      const cosMin = clamp((L1 * L1 + L4 * L4 - (L3 - L2) ** 2) / (2 * L1 * L4), -1, 1);
      const cosMax = clamp((L1 * L1 + L4 * L4 - (L3 + L2) ** 2) / (2 * L1 * L4), -1, 1);
      ch.betaMin = Math.acos(cosMin);
      ch.betaMax = Math.acos(cosMax);
      ch.betaMid = 0.5 * (ch.betaMin + ch.betaMax);
    }

    // 3. Analytical Coupled Mass, Aero LWR & Structural Hollow-Box SF Recalculation
    // Hollow box section area A = b*h - (b-2t)*(h-2t) and second moment Iz = (b*h^3 - (b-2t)*(h-2t)^3)/12
    const boxProps = (wMm, hMm, tMm) => {
      const t = Math.min(tMm, 0.42 * Math.min(wMm, hMm));
      const wi = Math.max(0.1, wMm - 2 * t);
      const hi = Math.max(0.1, hMm - 2 * t);
      const A = wMm * hMm - wi * hi;
      const Iz = (wMm * hMm ** 3 - wi * hi ** 3) / 12.0;
      const Z = Iz / (0.5 * hMm);
      return { A, Iz, Z };
    };
    const wRootCur = 2.75 * (0.65 + 0.35 * sparHRatio);
    const baseBox = boxProps(2.75, 2.60, 0.35);
    const curBox = boxProps(wRootCur, p.spar_root_h_mm, p.spar_wall_mm);

    const baseSparMass4_g = 2.942;
    const baseVeinMemMass4_g = 5.694;
    const baseCrankMass4_g = 1.010;
    const fixedAirframeMass_g = 64.70 - baseSparMass4_g - baseVeinMemMass4_g - baseCrankMass4_g;

    const sparMass4_g = baseSparMass4_g * spanRatio * (curBox.A / baseBox.A);
    const veinMemMass4_g = baseVeinMemMass4_g * spanRatio * Math.pow(chordRatio, 0.82);
    const crankMass4_g = baseCrankMass4_g * (0.45 + 0.55 * crankRatio);
    const estMass_g = fixedAirframeMass_g + sparMass4_g + veinMemMass4_g + crankMass4_g;

    // Grashof condition: s + l < p + q (a=crank, b=13.5 coupler, c=5.7 rocker, d=13.2 ground)
    const links = [p.crank_a_mm, 13.5, 5.7, 13.2].sort((a, b) => a - b);
    const grashofMargin_mm = (links[1] + links[2]) - (links[0] + links[3]);
    const strokeFactor = clamp(0.4 + 0.6 * crankRatio, 0.72, 1.24);

    // 20 Hz 180° Hover LWR scales physically as R^3 * c * Phi^2 / W
    const estLwr20 = 1.636 * Math.pow(spanRatio, 3.0) * chordRatio * Math.pow(strokeFactor, 1.35) * (64.70 / estMass_g);

    // Root bending moment M scales as R^4 * c * Phi^2; spar stress scales as M / Z_box
    const momentRatio = Math.pow(spanRatio, 4.0) * chordRatio * Math.pow(strokeFactor, 1.25);
    const baseSparStress = simData.feaMeta.peak_von_mises_mpa || 168.18;
    const estSparStress_mpa = baseSparStress * momentRatio * (baseBox.Z / Math.max(0.05, curBox.Z));
    const estSparSf = 560.0 / Math.max(1.0, estSparStress_mpa);
    const baseGovSf = simData.feaMeta.safety_factor || 3.33;
    const estVeinSf = (baseGovSf < 3.32 ? baseGovSf : 3.55) / Math.max(0.3, Math.pow(spanRatio, 2.2) * Math.pow(chordRatio, 0.75) * strokeFactor);
    const estGovSf = Math.min(estSparSf, estVeinSf);

    return {
      params: { ...p },
      wingspan_mm: +(2 * p.R_FW_mm + 32.0).toFixed(1),
      est_mass_g: +estMass_g.toFixed(2),
      mass_pass: estMass_g <= 65.0,
      est_lwr_20hz: +estLwr20.toFixed(2),
      lwr_pass: estLwr20 >= 1.60,
      est_spar_stress_mpa: +estSparStress_mpa.toFixed(1),
      est_sf: +estGovSf.toFixed(2),
      sf_pass: estGovSf >= 2.0,
      grashof_margin_mm: +grashofMargin_mm.toFixed(2),
      grashof_pass: grashofMargin_mm > 0.2
    };
  }

  function getPartDirectory() {
    const groups = [
      { id: 'LF', label: '左前翼碳纤总成 (LF)', sub: 'wings', match: m => m.userData.wingId === 'LF' && m.name.startsWith('Spars_') },
      { id: 'RF', label: '右前翼碳纤总成 (RF)', sub: 'wings', match: m => m.userData.wingId === 'RF' && m.name.startsWith('Spars_') },
      { id: 'LR', label: '左后翼碳纤总成 (LR)', sub: 'wings', match: m => m.userData.wingId === 'LR' && m.name.startsWith('Spars_') },
      { id: 'RR', label: '右后翼碳纤总成 (RR)', sub: 'wings', match: m => m.userData.wingId === 'RR' && m.name.startsWith('Spars_') },
      { id: 'crank_LF', label: 'LF 四连杆曲柄摇杆', sub: 'drive_gears', match: m => /Crank arm LF|Coupler rod LF|Bull gear 26T LF/.test(m.name) },
      { id: 'crank_RF', label: 'RF 四连杆曲柄摇杆', sub: 'drive_gears', match: m => /Crank arm RF|Coupler rod RF|Bull gear 26T RF/.test(m.name) },
      { id: 'thorax', label: 'PA12-CF 胸部桁架与上甲', sub: 'thorax_cowl', match: m => /Plate_deck|Truss_/.test(m.name) },
      { id: 'head', label: '双目复眼光流头舱', sub: 'head_optics', match: m => m.userData.subsystem === 'head_optics' },
      { id: 'abdomen', label: '五节配平腹尾 (seg1-3)', sub: 'abdomen', match: m => m.userData.abdomenSeg === 'seg2' || m.userData.abdomenSeg === 'seg1' },
      { id: 'legs', label: '六足起落缓冲支腿', sub: 'legs', match: m => m.userData.subsystem === 'legs' }
    ];
    return groups.map(g => ({ ...g, mesh: meshes.find(g.match) || null })).filter(g => g.mesh);
  }

  return {
    vehicleRoot,
    worldHelpers,
    wings,
    wingMeshes,
    abdomenRoot,
    abdomenSegments,
    driveChannels,
    dtGroup,
    meshes,
    avatar,
    collision,
    aero,
    stability,
    simData,
    applyRigPose,
    setAvatarVisible(v) { avatar.group.visible = !!v; },
    setCollisionVisible(v) { collision.setVisible(v); },
    setAeroVisible(v) { aero.group.visible = !!v; },
    setFeaStressVisible,
    setCpOverlayVisible,
    setStabilityVisible(v) { stability.group.visible = !!v; },
    setSectionPlane,
    getSectionState() { return { ...sectionState }; },
    setAssemblyStage,
    getAssemblyStageMeshes,
    applySimBundleData,
    setParametricGeometry,
    getParametricDefaults() { return { ...PARAM_DEFAULTS }; },
    getPartDirectory
  };
}
