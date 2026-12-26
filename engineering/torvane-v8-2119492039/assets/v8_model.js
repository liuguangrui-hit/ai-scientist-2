// Procedural Parametric 3D Torvane V8 4.0L DOHC 32-Valve Cross-Plane Assembly
// Locked 100% to params.json geometry (Bore 88, Stroke 82.1, R 41.05, L 145, Deck 216,
// 90° V8 cross-plane 45/135/315/225, firing 1-8-4-3-6-5-7-2, 4 cams 48T / crank 24T, 32 valves).
// Includes:
//   - Live 4-stroke combustion flame/fluid volumes + spark flash
//   - Kinematic direction arrows (crank CW jade arrow + per-cylinder piston velocity arrows)
//   - Generic Crank-Valvetrain Kinematic Skeleton Avatar wireframe layer
//   - 3D FEA Conrod Stress (von Mises) & Piston/Head/Water-Jacket Thermal vertex-color clouds
//   - VQA-02 compliant edge/rim valve highlighting (zero flat solid material replacement!)
//   - Progressive component-by-component Exploded Teardown + Single-Cylinder Isolation

import * as THREE from './vendor/three.module.js?v=2.0';
import {
  PI,
  TAU,
  DEG2RAD,
  ENGINE_PARAMS,
  DEFAULT_FEA_OVERLAY,
  CLIPPING_RANGES,
  clippingRatioToMm,
  turboColor,
} from './params.js?v=2.0';

const G = ENGINE_PARAMS.geometry_mm;
const R = G.crank_radius;       // 41.05 mm
const L = G.conrod_length;      // 145.0 mm
const DECK = G.deck_height;     // 216.0 mm

function makeMesh(geo, mat, name, cast = true, recv = true) {
  const m = new THREE.Mesh(geo, mat);
  m.name = name;
  m.castShadow = cast;
  m.receiveShadow = recv;
  return m;
}

// Precision toothed sprocket / ring-gear geometry (ExtrudeGeometry along Z centered at z=0)
function createSprocketGeometry(teeth, pitchRadius, thickness, boreRadius = 0, toothDepth = 3.2) {
  const shape = new THREE.Shape();
  const rOuter = pitchRadius + toothDepth * 0.48;
  const rRoot = pitchRadius - toothDepth * 0.52;
  const step = TAU / teeth;
  for (let i = 0; i < teeth; i++) {
    const a0 = i * step;
    const a1 = a0 + step * 0.18;
    const a2 = a0 + step * 0.34;
    const a3 = a0 + step * 0.62;
    const a4 = a0 + step * 0.78;
    if (i === 0) shape.moveTo(Math.cos(a0) * rRoot, Math.sin(a0) * rRoot);
    else shape.lineTo(Math.cos(a0) * rRoot, Math.sin(a0) * rRoot);
    shape.lineTo(Math.cos(a1) * rRoot, Math.sin(a1) * rRoot);
    shape.lineTo(Math.cos(a2) * rOuter, Math.sin(a2) * rOuter);
    shape.lineTo(Math.cos(a3) * rOuter, Math.sin(a3) * rOuter);
    shape.lineTo(Math.cos(a4) * rRoot, Math.sin(a4) * rRoot);
  }
  shape.closePath();

  if (boreRadius > 0.5) {
    const hole = new THREE.Path();
    hole.absarc(0, 0, boreRadius, 0, TAU, true);
    shape.holes.push(hole);
  }
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: thickness,
    bevelEnabled: true,
    bevelSize: 0.65,
    bevelThickness: 0.65,
    bevelSegments: 1,
    curveSegments: 12,
  });
  geo.translate(0, 0, -thickness / 2);
  return geo;
}

// Sculpted cross-plane crankshaft counterweight web connecting main journal (0,0) to crankpin (0, R)
function createCounterweightGeometry(thickness, heavyEnd = false) {
  const cwRadius = heavyEnd ? 76.0 : 66.0;
  const cwHalfAngle = heavyEnd ? 1.14 : 0.96;
  const pinR = G.crankpin_dia / 2 + 7.5; // 32.5 mm cheek around crankpin
  const shape = new THREE.Shape();

  // Start at top cheek above crankpin (x=0, y=R)
  shape.absarc(0, R, pinR, 0.15, PI - 0.15, false);
  // Sweep down left waist into heavy fan counterweight opposite pin (-Y)
  const leftAngle = -PI / 2 - cwHalfAngle;
  const rightAngle = -PI / 2 + cwHalfAngle;
  shape.lineTo(Math.cos(leftAngle) * cwRadius, Math.sin(leftAngle) * cwRadius);
  shape.absarc(0, 0, cwRadius, leftAngle, rightAngle, false);
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: thickness,
    bevelEnabled: true,
    bevelSize: 2.0,
    bevelThickness: 1.8,
    bevelSegments: 2,
    curveSegments: 24,
  });
  geo.translate(0, 0, -thickness / 2);
  return geo;
}

// Egg-shaped precision cam lobe geometry (lobe nose points toward -Y so local angle 0 presses follower down!)
function createCamLobeGeometry(baseRadius = 13.0, maxLift = 10.2, width = 11.5) {
  const shape = new THREE.Shape();
  const steps = 48;
  for (let i = 0; i <= steps; i++) {
    const a = (i / steps) * TAU; // angle from -Y nose
    // Nose centered at a = 0 (duration ~110 deg cam = 220 deg crank)
    let lift = 0;
    const da = Math.atan2(Math.sin(a), Math.cos(a)); // [-PI, PI]
    const halfSpan = 0.92; // ~53 deg half cam angle
    if (Math.abs(da) < halfSpan) {
      const u = Math.cos((da / halfSpan) * (PI / 2));
      lift = maxLift * u * u;
    }
    const r = baseRadius + lift;
    // a = 0 -> (0, -r) pointing downward toward valve follower!
    const x = Math.sin(a) * r;
    const y = -Math.cos(a) * r;
    if (i === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  }
  shape.closePath();
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: width,
    bevelEnabled: true,
    bevelSize: 0.5,
    bevelThickness: 0.5,
    bevelSegments: 1,
  });
  geo.translate(0, 0, -width / 2);
  return geo;
}

// True 3D helical valve spring geometry (base at y=0, height = H)
function createHelicalSpringGeometry(radius = 12.2, height = 34.0, turns = 6.0, wireRadius = 1.85) {
  const pts = [];
  const segs = 72;
  for (let i = 0; i <= segs; i++) {
    const t = i / segs;
    const a = t * turns * TAU;
    pts.push(new THREE.Vector3(Math.cos(a) * radius, t * height, Math.sin(a) * radius));
  }
  const curve = new THREE.CatmullRomCurve3(pts);
  return new THREE.TubeGeometry(curve, 68, wireRadius, 6, false);
}

// Subdivided vertex-colored reinforced 4340 I-beam connecting rod geometry
// Big end center at (0, 0, 0), small end center at (0, L=145, 0).
// Stores normalized longitudinal coordinate `userData.stationS` per vertex for crisp live FEA coloring!
function createConrodShankGeometry(customDims = null) {
  const v2 = G.conrod_v2_reinforced;
  const Lcur = Number(customDims?.conrod_length_mm ?? L);
  const y0 = 30.5;   // just outside big-end outer radius
  const y1 = Math.max(80.0, Lcur - 16.0);  // just below small-end outer radius
  const segsY = 18;

  const positions = [];
  const normals = [];
  const colors = [];
  const stations = [];
  const indices = [];

  function addSegmentedBeam(xMin, xMax, zMin, zMax, taperBottom = 1.24, taperTop = 0.86) {
    const baseVertex = positions.length / 3;
    const faces = [
      { n: [1, 0, 0],  p0: [xMax, zMin], p1: [xMax, zMax] },
      { n: [-1, 0, 0], p0: [xMin, zMax], p1: [xMin, zMin] },
      { n: [0, 0, 1],  p0: [xMax, zMax], p1: [xMin, zMax] },
      { n: [0, 0, -1], p0: [xMin, zMin], p1: [xMax, zMin] },
    ];
    for (const f of faces) {
      const faceStart = positions.length / 3;
      for (let i = 0; i <= segsY; i++) {
        const u = i / segsY;
        const y = y0 + (y1 - y0) * u;
        const s = y / Lcur;
        const flare =
          taperBottom * Math.pow(1 - u, 3) * 0.35 +
          taperTop * Math.pow(u, 3) * 0.16 +
          (taperBottom * (1 - u) + taperTop * u) * 0.85;
        for (const pt of [f.p0, f.p1]) {
          positions.push(pt[0] * flare, y, pt[1]);
          normals.push(f.n[0], f.n[1], f.n[2]);
          colors.push(0.46, 0.52, 0.59);
          stations.push(s);
        }
      }
      for (let i = 0; i < segsY; i++) {
        const a = faceStart + i * 2;
        const b = a + 1;
        const c = a + 2;
        const d = a + 3;
        indices.push(a, c, b, b, c, d);
      }
    }
    return baseVertex;
  }

  const hHalf = Number(customDims?.section_height_mid_mm ?? v2.section_height_mid) / 2;
  const wHalf = Number(customDims?.flange_width_mm ?? v2.flange_width) / 2;
  const webHalf = Number(customDims?.web_thickness_mm ?? v2.web_thickness) / 2;
  const flgThick = Math.min(hHalf * 0.55, Number(customDims?.flange_thickness_mm ?? v2.flange_thickness));

  // Central recessed web
  addSegmentedBeam(-hHalf + flgThick, hHalf - flgThick, -webHalf, webHalf);
  // +X flange rib
  addSegmentedBeam(hHalf - flgThick, hHalf, -wHalf, wHalf);
  // -X flange rib
  addSegmentedBeam(-hHalf, -hHalf + flgThick, -wHalf, wHalf);

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  geo.setAttribute('stationS', new THREE.Float32BufferAttribute(stations, 1));
  geo.setIndex(indices);
  return geo;
}

// Hollow ring collar with vertex colors & stationS attribute (for conrod big-end & small-end eyes)
function createBearingEyeGeometry(innerR, outerR, width, stationCenter, segs = 32) {
  const shape = new THREE.Shape();
  shape.absarc(0, 0, outerR, 0, TAU, false);
  const hole = new THREE.Path();
  hole.absarc(0, 0, innerR, 0, TAU, true);
  shape.holes.push(hole);
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: width,
    bevelEnabled: true,
    bevelSize: 1.0,
    bevelThickness: 1.0,
    bevelSegments: 1,
    curveSegments: segs,
  });
  geo.translate(0, 0, -width / 2);

  const pos = geo.attributes.position;
  const colors = new Float32Array(pos.count * 3);
  const stations = new Float32Array(pos.count);
  for (let i = 0; i < pos.count; i++) {
    colors[i * 3] = 0.42;
    colors[i * 3 + 1] = 0.46;
    colors[i * 3 + 2] = 0.52;
    // Slight shift along Y so big-end neck fillet near +outerR gets peak fillet station ~0.12
    const yLocal = pos.getY(i);
    const s = Math.max(0, Math.min(1, stationCenter + (yLocal / L) * 0.65));
    stations[i] = s;
  }
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geo.setAttribute('stationS', new THREE.BufferAttribute(stations, 1));
  return geo;
}

// High-resolution piston crown + body geometry with vertex colors for smooth Thermal FEA cloud
function createPistonCrownGeometry() {
  const rOut = G.piston_od / 2; // 43.92 mm
  // Cylinder with radial & vertical subdivisions (wrist pin at y=0, crown top at y=+29.95)
  const geo = new THREE.CylinderGeometry(rOut, rOut, 16.5, 40, 6, false);
  geo.translate(0, G.piston_comp_height - 8.25, 0); // spans y = 13.45 .. 29.95
  const pos = geo.attributes.position;
  const colors = new Float32Array(pos.count * 3);
  const thermalNorm = new Float32Array(pos.count);
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
    const rNorm = Math.min(1, Math.hypot(x, z) / rOut);
    const yNorm = Math.max(0, Math.min(1, (y - 13.45) / 16.5));
    // Hotter at crown center (yNorm=1, rNorm=0), cooler down skirt & edge
    const tNorm = yNorm * (1 - 0.28 * rNorm * rNorm);
    thermalNorm[i] = tNorm;
    colors[i * 3] = 0.65;
    colors[i * 3 + 1] = 0.68;
    colors[i * 3 + 2] = 0.72;
  }
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geo.setAttribute('thermalNorm', new THREE.BufferAttribute(thermalNorm, 1));
  return geo;
}

// Subdivided cylinder head fire-deck plate per cylinder (vertex colors for Thermal FEA cloud)
function createFireDeckGeometry(bankSign) {
  const geo = new THREE.BoxGeometry(106, 16, 98, 8, 2, 8);
  const pos = geo.attributes.position;
  const colors = new Float32Array(pos.count * 3);
  const thermalNorm = new Float32Array(pos.count);
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
    // Exhaust bridge (+bankSign * X) is hottest (~244 C), intake side cooler (~192 C), top cooler
    const exBias = ((x * bankSign) / 53) * 0.24;
    const radial = 1 - Math.min(1, Math.hypot(x, z) / 68) * 0.42;
    const bottomHot = y < 0 ? 1.0 : 0.74;
    const tn = Math.max(0.18, Math.min(0.95, (radial + exBias) * bottomHot));
    thermalNorm[i] = tn;
    colors[i * 3] = 0.60;
    colors[i * 3 + 1] = 0.64;
    colors[i * 3 + 2] = 0.69;
  }
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geo.setAttribute('thermalNorm', new THREE.BufferAttribute(thermalNorm, 1));
  return geo;
}

// Create a crisp flat chain belt loop wrapping 2D circle centers [{x, y, r}, ...]
function createChainLoopGeometry(points2D, thickness = 6.5, width = 9.0) {
  // Build outer & inner offset polygon path from convex wrap points
  const outer = new THREE.Shape();
  const inner = new THREE.Path();
  const n = points2D.length;
  for (let i = 0; i < n; i++) {
    const p = points2D[i];
    if (i === 0) outer.moveTo(p.ox, p.oy);
    else outer.lineTo(p.ox, p.oy);
  }
  outer.closePath();
  for (let i = n - 1; i >= 0; i--) {
    const p = points2D[i];
    if (i === n - 1) inner.moveTo(p.ix, p.iy);
    else inner.lineTo(p.ix, p.iy);
  }
  inner.closePath();
  outer.holes.push(inner);

  const geo = new THREE.ExtrudeGeometry(outer, {
    depth: width,
    bevelEnabled: true,
    bevelSize: 0.4,
    bevelThickness: 0.4,
    bevelSegments: 1,
  });
  geo.translate(0, 0, -width / 2);
  return geo;
}

// Compute tangent-wrapped chain points around a list of pulleys [{x, y, r}] in CCW order
function sampleChainEnvelope(pulleys, thickness = 5.5) {
  // Sample points around each pulley arc smoothly
  const pts = [];
  const n = pulleys.length;
  for (let i = 0; i < n; i++) {
    const prev = pulleys[(i + n - 1) % n];
    const curr = pulleys[i];
    const next = pulleys[(i + 1) % n];
    const aIn = Math.atan2(curr.y - prev.y, curr.x - prev.x) - PI / 2;
    const aOut = Math.atan2(next.y - curr.y, next.x - curr.x) - PI / 2;
    let span = aOut - aIn;
    while (span < 0) span += TAU;
    if (span > PI * 1.55) span = PI * 0.45;
    const steps = 10;
    for (let s = 0; s <= steps; s++) {
      const a = aIn + (span * s) / steps;
      const ca = Math.cos(a), sa = Math.sin(a);
      pts.push({
        ox: curr.x + ca * (curr.r + thickness * 0.55),
        oy: curr.y + sa * (curr.r + thickness * 0.55),
        ix: curr.x + ca * (curr.r - thickness * 0.45),
        iy: curr.y + sa * (curr.r - thickness * 0.45),
        mx: curr.x + ca * curr.r,
        my: curr.y + sa * curr.r,
      });
    }
  }
  return pts;
}

// Interpolate von Mises MPa from FEA stations profile
function sampleConrodStressMpa(s, stations, scaleFactor = 1.0) {
  if (!stations || stations.length === 0) return 180 * scaleFactor;
  if (s <= stations[0].s) return stations[0].mpa * scaleFactor;
  for (let i = 1; i < stations.length; i++) {
    if (s <= stations[i].s) {
      const a = stations[i - 1], b = stations[i];
      const f = (s - a.s) / Math.max(1e-5, b.s - a.s);
      return (a.mpa + (b.mpa - a.mpa) * f) * scaleFactor;
    }
  }
  return stations[stations.length - 1].mpa * scaleFactor;
}

export function buildTorvaneV8Model(materials, studio = null) {
  const engineRoot = new THREE.Group();
  engineRoot.name = 'TorvaneV8_40L_DOHC_32V';

  const anchors = {}; // named Object3Ds for deterministic screen-space projection (`getScreenPoint`)
  const draggableTargets = []; // meshes raycasted in `drag_part_ik` mode

  function tagDraggable(obj, kind, cylId = null) {
    obj.traverse(child => {
      if (child.isMesh) {
        child.userData.draggable = kind;
        if (cylId !== null) child.userData.cylinder = cylId;
        draggableTargets.push(child);
      }
    });
  }

  // ═══════════════════════════════════════════════════════════════════════
  // 1. FORGED 4340 CROSS-PLANE CRANKSHAFT + FLYWHEEL + HARMONIC DAMPER
  // ═══════════════════════════════════════════════════════════════════════
  const crankRoot = new THREE.Group();
  crankRoot.name = 'CrankshaftAssembly';
  engineRoot.add(crankRoot);

  const crankSpin = new THREE.Group();
  crankSpin.name = 'CrankshaftRotating';
  crankRoot.add(crankSpin);

  // 5 Main Journals (Ø60 mm)
  const mainZ = [-208, -104, 0, 104, 208];
  const mainGeo = new THREE.CylinderGeometry(G.main_journal_dia / 2, G.main_journal_dia / 2, 28, 36).rotateX(PI / 2);
  const crankMainGroup = new THREE.Group();
  crankMainGroup.name = 'MainJournals';
  crankSpin.add(crankMainGroup);
  for (let i = 0; i < mainZ.length; i++) {
    const mj = makeMesh(mainGeo, materials.groundSteel, `MainJournal_${i + 1}`);
    mj.position.z = mainZ[i];
    crankMainGroup.add(mj);
  }
  // Rear flange & front snout extensions
  const rearShaft = makeMesh(new THREE.CylinderGeometry(28, 28, 42, 32).rotateX(PI / 2), materials.crankSteel, 'CrankRearFlange');
  rearShaft.position.z = -228;
  crankMainGroup.add(rearShaft);
  const frontSnout = makeMesh(new THREE.CylinderGeometry(22, 24, 72, 32).rotateX(PI / 2), materials.groundSteel, 'CrankFrontSnout');
  frontSnout.position.z = 248;
  crankMainGroup.add(frontSnout);

  // 4 Cross-Plane Crankpins (Ø50 mm, width 44 mm) + 8 Sculpted Counterweight Webs
  const pinGeo = new THREE.CylinderGeometry(G.crankpin_dia / 2, G.crankpin_dia / 2, G.crankpin_width, 32).rotateX(PI / 2);
  const webInnerGeo = createCounterweightGeometry(14.0, false);
  const webOuterGeo = createCounterweightGeometry(16.0, true);
  const throwGroups = [];

  for (const t of ENGINE_PARAMS.throws) {
    const tg = new THREE.Group();
    tg.name = `CrankThrow_${t.throw}`;
    // Rotate throw so local +Y aligns with (sin(angle), cos(angle)) -> rotation.z = -angleRad
    tg.rotation.z = -t.angle_deg * DEG2RAD;
    crankSpin.add(tg);

    const pin = makeMesh(pinGeo, materials.groundSteel, `Crankpin_T${t.throw}`);
    pin.position.set(0, R, t.z_center);
    tg.add(pin);

    // Oil gallery drilling detail dot on crankpin
    const oilHole = makeMesh(new THREE.CylinderGeometry(2.6, 2.6, 52, 12), materials.darkHardware, `OilHole_T${t.throw}`, false, false);
    oilHole.position.set(0, R, t.z_center);
    tg.add(oilHole);

    const isOuter = (t.throw === 1 || t.throw === 4);
    const wRear = makeMesh(isOuter ? webOuterGeo : webInnerGeo, materials.crankSteel, `WebRear_T${t.throw}`);
    wRear.position.z = t.z_center - 30;
    tg.add(wRear);

    const wFront = makeMesh(isOuter ? webOuterGeo : webInnerGeo, materials.crankSteel, `WebFront_T${t.throw}`);
    wFront.position.z = t.z_center + 30;
    tg.add(wFront);

    throwGroups.push({ throw: t.throw, group: tg, pin, oilHole, wRear, wFront });
  }

  // Rear Ø276 mm 120-Tooth Flywheel (z = -248, independently explodable along -Z!)
  const flywheelGroup = new THREE.Group();
  flywheelGroup.name = 'Flywheel_120T';
  flywheelGroup.position.z = -248;
  crankSpin.add(flywheelGroup);

  const fwRingGeo = createSprocketGeometry(120, G.flywheel_od / 2 - 2.0, 12.0, 118, 3.2);
  flywheelGroup.add(makeMesh(fwRingGeo, materials.gunmetal, 'FlywheelRingGear_120T'));

  const fwBody = makeMesh(new THREE.CylinderGeometry(124, 124, 18, 64).rotateX(PI / 2), materials.crankSteel, 'FlywheelBody');
  flywheelGroup.add(fwBody);

  const fwFriction = makeMesh(new THREE.CylinderGeometry(114, 114, 4, 64).rotateX(PI / 2), materials.groundSteel, 'FlywheelFrictionFace');
  fwFriction.position.z = -10.2;
  flywheelGroup.add(fwFriction);

  const fwHub = makeMesh(new THREE.CylinderGeometry(42, 44, 24, 36).rotateX(PI / 2), materials.gunmetal, 'FlywheelHub');
  flywheelGroup.add(fwHub);

  // 8 Flywheel bolts + 8 machined lightening pockets
  const hexBoltGeo = new THREE.CylinderGeometry(4.5, 4.5, 6, 6).rotateX(PI / 2);
  const pocketGeo = new THREE.CylinderGeometry(12.5, 12.5, 19.2, 20).rotateX(PI / 2);
  for (let k = 0; k < 8; k++) {
    const a = (k / 8) * TAU;
    const b = makeMesh(hexBoltGeo, materials.darkHardware, `FlywheelBolt_${k + 1}`);
    b.position.set(Math.cos(a) * 28, Math.sin(a) * 28, -12.5);
    flywheelGroup.add(b);
    const p = makeMesh(pocketGeo, materials.darkHardware, `FlywheelPocket_${k + 1}`, false, true);
    p.position.set(Math.cos(a + PI / 8) * 76, Math.sin(a + PI / 8) * 76, 0);
    flywheelGroup.add(p);
  }
  anchors.flywheel = flywheelGroup;

  // Front Crank 24T Timing Sprocket + Harmonic Damper (z = +244 / +274)
  const crankSprocketGroup = new THREE.Group();
  crankSprocketGroup.name = 'CrankSprocket_24T';
  crankSprocketGroup.position.z = 244;
  crankSpin.add(crankSprocketGroup);
  crankSprocketGroup.add(makeMesh(createSprocketGeometry(24, 36.0, 14.0, 18.0, 3.6), materials.gunmetal, 'CrankSprocketMesh_24T'));

  const damperGroup = new THREE.Group();
  damperGroup.name = 'HarmonicDamper';
  damperGroup.position.z = 274;
  crankSpin.add(damperGroup);
  damperGroup.add(makeMesh(new THREE.CylinderGeometry(72, 72, 22, 56).rotateX(PI / 2), materials.gunmetal, 'DamperOuterRing'));
  const damperElast = makeMesh(new THREE.CylinderGeometry(62, 62, 23.2, 48).rotateX(PI / 2), materials.elastomer, 'DamperElastomer');
  damperGroup.add(damperElast);
  const damperHub = makeMesh(new THREE.CylinderGeometry(52, 52, 24.5, 48).rotateX(PI / 2), materials.crankSteel, 'DamperInnerHub');
  damperGroup.add(damperHub);
  const damperNose = makeMesh(new THREE.CylinderGeometry(16, 16, 12, 6).rotateX(PI / 2), materials.groundSteel, 'CrankNoseHexBolt');
  damperNose.position.z = 16;
  damperGroup.add(damperNose);
  for (let k = 0; k < 6; k++) {
    const a = (k / 6) * TAU;
    const db = makeMesh(hexBoltGeo, materials.groundSteel, `DamperBolt_${k + 1}`);
    db.position.set(Math.cos(a) * 35, Math.sin(a) * 35, 13.5);
    damperGroup.add(db);
  }
  anchors.crank_pulley = damperGroup;
  anchors.crankshaft = crankSpin;

  tagDraggable(crankSpin, 'crank');

  // Curved Jade Crank CW Rotation Direction Arrow at front nose (+Z = 304)
  const crankArrowGroup = new THREE.Group();
  crankArrowGroup.name = 'CrankDirectionArrow';
  crankArrowGroup.position.z = 304;
  engineRoot.add(crankArrowGroup);
  {
    const arcPts = [];
    const arrowR = 86;
    // Clockwise viewed from +Z: angle goes from +125 deg down to +35 deg
    for (let i = 0; i <= 24; i++) {
      const a = (132 - i * 3.8) * DEG2RAD;
      arcPts.push(new THREE.Vector3(Math.cos(a) * arrowR, Math.sin(a) * arrowR, 0));
    }
    const arcCurve = new THREE.CatmullRomCurve3(arcPts);
    crankArrowGroup.add(makeMesh(new THREE.TubeGeometry(arcCurve, 28, 3.0, 8, false), materials.kinematicJade, 'CrankArrowArc', false, false));
    const tip = arcPts[arcPts.length - 1];
    const prev = arcPts[arcPts.length - 2];
    const dir = tip.clone().sub(prev).normalize();
    const cone = makeMesh(new THREE.ConeGeometry(8.0, 20.0, 14), materials.kinematicJade, 'CrankArrowHead', false, false);
    cone.position.copy(tip).addScaledVector(dir, 6);
    cone.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
    crankArrowGroup.add(cone);
  }

  // ═══════════════════════════════════════════════════════════════════════
  // 2. CAST A356-T6 V8 ENGINE BLOCK + WATER JACKETS + FINNED GUNMETAL SUMP
  // ═══════════════════════════════════════════════════════════════════════
  const blockGroup = new THREE.Group();
  blockGroup.name = 'EngineBlockAssembly';
  engineRoot.add(blockGroup);

  // 5 Main Bearing Web Bulkheads + Cross-Bolted Caps
  const webPlateShape = new THREE.Shape();
  webPlateShape.moveTo(-116, -78);
  webPlateShape.lineTo(116, -78);
  webPlateShape.lineTo(148, 38);
  webPlateShape.lineTo(74, 118);
  webPlateShape.lineTo(0, 56);
  webPlateShape.lineTo(-74, 118);
  webPlateShape.lineTo(-148, 38);
  webPlateShape.closePath();
  const mainHole = new THREE.Path();
  mainHole.absarc(0, 0, 32, 0, TAU, true);
  webPlateShape.holes.push(mainHole);
  const bulkheadGeo = new THREE.ExtrudeGeometry(webPlateShape, {
    depth: 18,
    bevelEnabled: true,
    bevelSize: 1.5,
    bevelThickness: 1.5,
    bevelSegments: 1,
  });
  bulkheadGeo.translate(0, 0, -9);

  for (let i = 0; i < mainZ.length; i++) {
    const bh = makeMesh(bulkheadGeo, materials.castAl, `MainBulkhead_${i + 1}`);
    bh.position.z = mainZ[i];
    blockGroup.add(bh);
    // Main bearing cap bolts
    for (const sx of [-48, 48]) {
      const capBolt = makeMesh(new THREE.CylinderGeometry(5, 5, 42, 6), materials.darkHardware, `MainCapBolt_${i}_${sx}`);
      capBolt.position.set(sx, -56, mainZ[i]);
      blockGroup.add(capBolt);
    }
  }

  // Crankcase outer lower rails
  for (const sx of [-114, 114]) {
    const rail = makeMesh(new THREE.BoxGeometry(16, 46, 444), materials.castAl, `CrankcaseRail_${sx > 0 ? 'L' : 'R'}`);
    rail.position.set(sx, -56, 0);
    blockGroup.add(rail);
  }

  // Outer translucent / solid bank water-jacket block shells (one per bank)
  const bankBlockShells = [];
  for (const sign of [1, -1]) {
    const bankShellGroup = new THREE.Group();
    bankShellGroup.name = `BlockBankShell_${sign > 0 ? 'Odd' : 'Even'}`;
    bankShellGroup.rotation.z = -sign * 45 * DEG2RAD;
    blockGroup.add(bankShellGroup);

    const zMid = sign > 0 ? 11 : -11;
    // Semi-transparent outer water-jacket wall (swaps material with block_mode!)
    const outerBox = makeMesh(new THREE.BoxGeometry(114, 126, 434), materials.glassBlock, `OuterBlockWall_${sign}`, false, true);
    outerBox.position.set(0, 154, zMid);
    bankShellGroup.add(outerBox);

    // Top deck plate with 4 machined bore holes
    const deckShape = new THREE.Shape();
    deckShape.moveTo(-58, -218);
    deckShape.lineTo(58, -218);
    deckShape.lineTo(58, 218);
    deckShape.lineTo(-58, 218);
    deckShape.closePath();
    for (const c of ENGINE_PARAMS.cylinders.filter(c => c.bank_sign === sign)) {
      const boreHole = new THREE.Path();
      boreHole.absarc(0, c.z_mm - zMid, G.bore_radius + 0.5, 0, TAU, true);
      deckShape.holes.push(boreHole);
    }
    const deckGeo = new THREE.ExtrudeGeometry(deckShape, {
      depth: 10,
      bevelEnabled: false,
      curveSegments: 28,
    });
    deckGeo.rotateX(PI / 2);
    const deckPlate = makeMesh(deckGeo, materials.castAl, `DeckPlate_${sign}`);
    deckPlate.position.set(0, DECK + 1, zMid);
    bankShellGroup.add(deckPlate);

    bankBlockShells.push({ sign, group: bankShellGroup, outerBox, deckPlate });
  }

  // Finned Satin-Gunmetal Oil Sump (y = -78 down to -168, clearly lit by bottom under-fill & rim lights!)
  const sumpGroup = new THREE.Group();
  sumpGroup.name = 'FinnedOilSump';
  engineRoot.add(sumpGroup);

  const sumpFlange = makeMesh(new THREE.BoxGeometry(246, 12, 456), materials.gunmetal, 'SumpFlange');
  sumpFlange.position.set(0, -84, 0);
  sumpGroup.add(sumpFlange);

  // Upper tapered pan body
  const sumpUpper = makeMesh(new THREE.BoxGeometry(212, 34, 424), materials.gunmetal, 'SumpUpperPan');
  sumpUpper.position.set(0, -106, 0);
  sumpGroup.add(sumpUpper);

  // Deep baffled rear sump reservoir
  const sumpDeep = makeMesh(new THREE.BoxGeometry(194, 42, 260), materials.gunmetal, 'SumpDeepReservoir');
  sumpDeep.position.set(0, -138, -74);
  sumpGroup.add(sumpDeep);

  // Sloped front sump clearance section
  const sumpFront = makeMesh(new THREE.BoxGeometry(194, 22, 160), materials.gunmetal, 'SumpFrontWell');
  sumpFront.position.set(0, -128, 126);
  sumpGroup.add(sumpFront);

  // 9 Crisp Machined Longitudinal Cooling Fins along the sump bottom!
  for (let i = -4; i <= 4; i++) {
    const fin = makeMesh(new THREE.BoxGeometry(5.0, 12.0, 248), materials.crankSteel, `SumpCoolingFin_${i + 5}`);
    fin.position.set(i * 21, -162, -74);
    sumpGroup.add(fin);
  }
  // Perimeter sump flange hex bolts
  for (let k = 0; k < 10; k++) {
    const z = -205 + k * 45.5;
    for (const sx of [-114, 114]) {
      const sb = makeMesh(new THREE.CylinderGeometry(3.8, 3.8, 10, 6), materials.groundSteel, `SumpBolt_${k}_${sx}`, false, false);
      sb.position.set(sx, -92, z);
      sumpGroup.add(sb);
    }
  }
  const drainPlug = makeMesh(new THREE.CylinderGeometry(8, 8, 10, 6).rotateX(PI / 2), materials.bronzeAccent, 'SumpDrainPlug');
  drainPlug.position.set(0, -148, -206);
  sumpGroup.add(drainPlug);
  anchors.sump_bottom = sumpDeep;

  // ═══════════════════════════════════════════════════════════════════════
  // 3. 8 CYLINDERS: LINERS, WATER JACKETS, PISTONS, 4340 CONRODS, COMBUSTION
  // ═══════════════════════════════════════════════════════════════════════
  const conrodShankGeo = createConrodShankGeometry();
  const conrodBigEyeGeo = createBearingEyeGeometry(G.crankpin_dia / 2, G.crankpin_dia / 2 + 9.5, G.conrod_v2_reinforced.big_end_width, 0.06, 32);
  const conrodSmallEyeGeo = createBearingEyeGeometry(G.wrist_pin_dia / 2, G.wrist_pin_dia / 2 + 6.5, G.conrod_v2_reinforced.small_end_width, 0.96, 24);
  const bronzeShellGeo = createBearingEyeGeometry(G.crankpin_dia / 2 - 1.2, G.crankpin_dia / 2 + 0.6, G.conrod_v2_reinforced.big_end_width - 2.0, 0.0, 28);
  const pistonCrownBaseGeo = createPistonCrownGeometry();
  const ringGrooveGeo = new THREE.CylinderGeometry(G.piston_od / 2 - 2.2, G.piston_od / 2 - 2.2, 2.2, 36);
  const compRingGeo = new THREE.TorusGeometry(G.piston_od / 2 - 0.35, 1.05, 8, 44).rotateX(PI / 2);
  const wristPinGeo = new THREE.CylinderGeometry(G.wrist_pin_dia / 2, G.wrist_pin_dia / 2, 68, 24).rotateX(PI / 2);
  const linerFullGeo = new THREE.CylinderGeometry(G.bore_radius + 3.5, G.bore_radius + 3.5, 114, 36, 1, true);
  const linerCutGeo = new THREE.CylinderGeometry(G.bore_radius + 3.5, G.bore_radius + 3.5, 114, 36, 1, true, PI * 0.45, PI * 1.1);
  const waterJacketGeo = new THREE.CylinderGeometry(G.bore_radius + 8.5, G.bore_radius + 8.5, 92, 32, 4, true);

  // Pre-build valve & spring geometries
  function makeValveGeometry(headDia, stemLen = 78) {
    const r = headDia / 2;
    const pts = [
      new THREE.Vector2(0.01, 0),
      new THREE.Vector2(r, 0),
      new THREE.Vector2(r, 2.2),
      new THREE.Vector2(r * 0.42, 7.5),
      new THREE.Vector2(3.2, 14.0),
      new THREE.Vector2(3.2, stemLen),
      new THREE.Vector2(0.01, stemLen),
    ];
    return new THREE.LatheGeometry(pts, 24);
  }
  const intakeValveGeo = makeValveGeometry(G.intake_valve_dia, 64);
  const exhaustValveGeo = makeValveGeometry(G.exhaust_valve_dia, 64);
  const intakeValveEdgesGeo = new THREE.EdgesGeometry(intakeValveGeo, 22);
  const exhaustValveEdgesGeo = new THREE.EdgesGeometry(exhaustValveGeo, 22);
  const valveSpringGeo = createHelicalSpringGeometry(11.4, 32.0, 5.5, 1.75);
  const retainerGeo = new THREE.CylinderGeometry(11.5, 9.0, 4.0, 20);
  const camLobeGeo = createCamLobeGeometry(12.6, G.valve_max_lift, 11.0);

  // VQA-02 compliant edge-outline highlight materials (NO solid paint replacement!)
  const intakeRimMat = new THREE.LineBasicMaterial({ color: 0x0284c7, transparent: true, opacity: 0.95 });
  const exhaustRimMat = new THREE.LineBasicMaterial({ color: 0xea580c, transparent: true, opacity: 0.95 });

  // Bank head groups (explodable outward along ±45° bank normal!)
  const bankHeadGroups = {
    1: new THREE.Group(),
    [-1]: new THREE.Group(),
  };
  for (const sign of [1, -1]) {
    bankHeadGroups[sign].name = `DOHC_HeadBank_${sign > 0 ? 'Odd' : 'Even'}`;
    bankHeadGroups[sign].rotation.z = -sign * 45 * DEG2RAD;
    engineRoot.add(bankHeadGroups[sign]);
  }

  // 4 Overhead Camshafts (2 per bank: intake at -s*34, exhaust at +s*34, y = 294)
  const camshafts = [];
  const camSprocketGeo = createSprocketGeometry(48, 49.0, 13.0, 16.0, 3.3);
  for (const sign of [1, -1]) {
    const bankCamHolder = new THREE.Group();
    bankCamHolder.name = `CamHolder_${sign > 0 ? 'Odd' : 'Even'}`;
    bankHeadGroups[sign].add(bankCamHolder);

    const zMid = sign > 0 ? 11 : -11;
    // Open-top cast DOHC cam carrier rail frame
    for (const sideX of [-56, 56]) {
      const rail = makeMesh(new THREE.BoxGeometry(10, 42, 434), materials.castAl, `CamCarrierWall_${sign}_${sideX}`);
      rail.position.set(sideX, 268, zMid);
      bankHeadGroups[sign].add(rail);
    }
    // 5 Cam bearing bridges per bank
    for (let k = 0; k < 5; k++) {
      const bz = zMid - 208 + k * 104;
      const bridge = makeMesh(new THREE.BoxGeometry(112, 12, 16), materials.castAl, `CamBridge_${sign}_${k}`);
      bridge.position.set(0, 306, bz);
      bankHeadGroups[sign].add(bridge);
    }

    for (const role of ['intake', 'exhaust']) {
      const xLocal = (role === 'intake' ? -sign : sign) * 31.0;
      const yLocal = 306.0;
      const camGroup = new THREE.Group();
      camGroup.name = `Camshaft_${sign > 0 ? 'Odd' : 'Even'}_${role}`;
      camGroup.position.set(xLocal, yLocal, 0);
      bankCamHolder.add(camGroup);

      // Hollow ground steel shaft
      const shaft = makeMesh(new THREE.CylinderGeometry(11.0, 11.0, 456, 24).rotateX(PI / 2), materials.groundSteel, `${camGroup.name}_Shaft`);
      shaft.position.z = 26;
      camGroup.add(shaft);

      // Front 48T Cam Timing Sprocket at z = +244
      const sprocket = makeMesh(camSprocketGeo, materials.gunmetal, `${camGroup.name}_Sprocket48T`);
      sprocket.position.z = 244;
      camGroup.add(sprocket);
      const camBolt = makeMesh(new THREE.CylinderGeometry(8.5, 8.5, 16, 6).rotateX(PI / 2), materials.groundSteel, `${camGroup.name}_Bolt`);
      camBolt.position.z = 248;
      camGroup.add(camBolt);

      // 8 Cam lobes (2 per cylinder on this bank), phased to exact peak lift angle!
      const bankCyls = ENGINE_PARAMS.cylinders.filter(c => c.bank_sign === sign);
      for (const c of bankCyls) {
        // Exhaust peaks at psi = 270 deg; Intake peaks at psi = 450 deg
        const peakCrankDeg = c.firing_tdc_deg + (role === 'exhaust' ? 270 : 450);
        const lobePhaseRad = 0.5 * peakCrankDeg * DEG2RAD;
        for (const dz of [-19, 19]) {
          const lobe = makeMesh(camLobeGeo, materials.groundSteel, `CamLobe_C${c.id}_${role}_${dz > 0 ? 'F' : 'R'}`);
          lobe.position.z = c.z_mm + dz;
          lobe.rotation.z = lobePhaseRad;
          camGroup.add(lobe);
        }
      }

      camshafts.push({
        bank_sign: sign,
        role,
        xLocal,
        yLocal,
        group: camGroup,
        holder: bankCamHolder,
        sprocket,
      });
    }
  }

  // Per-cylinder assemblies
  const cylEntries = [];
  const allConrodFeaMeshes = [];
  const allThermalCrownMeshes = [];
  const allThermalDeckMeshes = [];

  for (const c of ENGINE_PARAMS.cylinders) {
    const bankFrame = new THREE.Group();
    bankFrame.name = `CylinderFrame_C${c.id}`;
    bankFrame.rotation.z = -c.bank_sign * 45 * DEG2RAD;
    engineRoot.add(bankFrame);

    // --- Cylinder Liner & Water Jacket ---
    const linerGroup = new THREE.Group();
    linerGroup.name = `LinerGroup_C${c.id}`;
    linerGroup.position.set(0, 159, c.z_mm);
    bankFrame.add(linerGroup);

    const linerGlass = makeMesh(linerFullGeo, materials.glassLiner, `LinerGlass_C${c.id}`, false, false);
    const linerCutaway = makeMesh(linerCutGeo, materials.ironLiner, `LinerCutaway_C${c.id}`, true, true);
    const linerSolid = makeMesh(linerFullGeo, materials.ironLiner, `LinerSolid_C${c.id}`, true, true);
    linerCutaway.visible = false;
    linerSolid.visible = false;
    linerGroup.add(linerGlass, linerCutaway, linerSolid);

    const waterJacketMesh = makeMesh(waterJacketGeo, materials.waterJacket, `WaterJacket_C${c.id}`, false, false);
    waterJacketMesh.position.y = 6;
    linerGroup.add(waterJacketMesh);

    // --- Live 4-Stroke Combustion Gas & Flame Volume ---
    const gasMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.22,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    const gasMesh = new THREE.Mesh(new THREE.CylinderGeometry(G.bore_radius - 2.2, G.bore_radius - 2.2, 1.0, 28), gasMat);
    gasMesh.name = `CombustionGas_C${c.id}`;
    gasMesh.position.set(0, 180, c.z_mm);
    bankFrame.add(gasMesh);

    // Inner bright flame core during Power ignition
    const flameMat = new THREE.MeshBasicMaterial({
      color: 0xff9e2c,
      transparent: true,
      opacity: 0.0,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const flameCore = new THREE.Mesh(new THREE.SphereGeometry(28, 20, 14), flameMat);
    flameCore.name = `FlameCore_C${c.id}`;
    flameCore.position.set(0, DECK - 10, c.z_mm);
    bankFrame.add(flameCore);
    if (studio && studio.registerClippableMaterial) {
      studio.registerClippableMaterial(gasMat);
      studio.registerClippableMaterial(flameMat);
    }

    // --- Forged 4032-T6 Piston Assembly (wrist pin at local y=0, crown top at y=29.95) ---
    const pistonGroup = new THREE.Group();
    pistonGroup.name = `Piston_C${c.id}`;
    pistonGroup.position.set(0, 186.05, c.z_mm);
    bankFrame.add(pistonGroup);

    // Clone geometry per piston so thermal FEA vertex colors can be updated independently
    const crownGeo = pistonCrownBaseGeo.clone();
    const crownMesh = makeMesh(crownGeo, materials.pistonAl, `PistonCrown_C${c.id}`);
    pistonGroup.add(crownMesh);
    allThermalCrownMeshes.push({ cylId: c.id, mesh: crownMesh });

    // 4 machined valve relief pockets on top of piston crown (y = 29.85)
    const reliefInGeo = new THREE.CylinderGeometry(13.0, 13.0, 1.6, 20);
    const reliefExGeo = new THREE.CylinderGeometry(11.2, 11.2, 1.6, 20);
    for (const dz of [-18.5, 18.5]) {
      const rIn = makeMesh(reliefInGeo, materials.pistonGroove, `ValveReliefIn_C${c.id}_${dz}`, false, true);
      rIn.position.set(-c.bank_sign * 17.5, G.piston_comp_height - 0.4, dz);
      pistonGroup.add(rIn);
      const rEx = makeMesh(reliefExGeo, materials.pistonGroove, `ValveReliefEx_C${c.id}_${dz}`, false, true);
      rEx.position.set(c.bank_sign * 17.5, G.piston_comp_height - 0.4, dz);
      pistonGroup.add(rEx);
    }

    // 3 Machined Ring Grooves + 2 Compression Rings + 1 Oil Ring
    const grooveYs = [25.2, 20.6, 15.8];
    for (let r = 0; r < grooveYs.length; r++) {
      const gv = makeMesh(ringGrooveGeo, materials.pistonGroove, `RingGroove_${r + 1}_C${c.id}`, false, true);
      gv.position.y = grooveYs[r];
      pistonGroup.add(gv);
      const rg = makeMesh(compRingGeo, r < 2 ? materials.pistonRing : materials.bronzeAccent, `PistonRing_${r + 1}_C${c.id}`, false, true);
      rg.position.y = grooveYs[r];
      pistonGroup.add(rg);
    }

    // Sculpted Slipper Skirts (thrust & anti-thrust sides along ±X)
    for (const sx of [-1, 1]) {
      const skirtArc = new THREE.CylinderGeometry(G.piston_od / 2 - 0.4, G.piston_od / 2 - 0.4, 30, 18, 1, false, sx > 0 ? 0.35 : PI + 0.35, PI - 0.7);
      const skirt = makeMesh(skirtArc, materials.pistonAl, `PistonSkirt_${sx > 0 ? 'T' : 'AT'}_C${c.id}`);
      skirt.position.y = -2.0;
      pistonGroup.add(skirt);
    }
    // Wrist Pin Bosses + Hollow Ground Steel Wrist Pin (Ø21 mm)
    const wristPin = makeMesh(wristPinGeo, materials.groundSteel, `WristPin_C${c.id}`);
    pistonGroup.add(wristPin);
    for (const sz of [-20, 20]) {
      const boss = makeMesh(new THREE.CylinderGeometry(16, 16, 12, 20).rotateX(PI / 2), materials.pistonAl, `PinBoss_${sz}_C${c.id}`);
      boss.position.z = sz;
      pistonGroup.add(boss);
    }

    // Per-cylinder Piston Velocity Kinematic Arrow (flips at TDC/BDC!)
    const velArrowGroup = new THREE.Group();
    velArrowGroup.name = `PistonVelArrow_C${c.id}`;
    velArrowGroup.position.set(c.bank_sign * 52, 8, 0);
    pistonGroup.add(velArrowGroup);
    const velMat = new THREE.MeshStandardMaterial({
      color: 0x0f9d78,
      emissive: 0x0a5c46,
      emissiveIntensity: 0.3,
      roughness: 0.35,
      metalness: 0.15,
    });
    const velShaft = makeMesh(new THREE.CylinderGeometry(2.2, 2.2, 26, 10), velMat, `VelShaft_C${c.id}`, false, false);
    velShaft.position.y = 13;
    const velHead = makeMesh(new THREE.ConeGeometry(6.0, 13, 12), velMat, `VelHead_C${c.id}`, false, false);
    velHead.position.y = 31;
    velArrowGroup.add(velShaft, velHead);

    tagDraggable(pistonGroup, 'piston', c.id);
    anchors[`cyl${c.id}_piston`] = pistonGroup;

    // --- Forged 4340 Reinforced I-Beam Connecting Rod (big end at local 0,0,0 -> small end at 0,145,0) ---
    const conrodGroup = new THREE.Group();
    conrodGroup.name = `Conrod_4340_C${c.id}`;
    conrodGroup.position.set(0, R, c.z_mm);
    bankFrame.add(conrodGroup);

    const rodShank = makeMesh(conrodShankGeo.clone(), materials.conrodSteel, `ConrodShank_C${c.id}`);
    const rodBigEye = makeMesh(conrodBigEyeGeo.clone(), materials.conrodSteel, `ConrodBigEye_C${c.id}`);
    const rodSmallEye = makeMesh(conrodSmallEyeGeo.clone(), materials.conrodSteel, `ConrodSmallEye_C${c.id}`);
    rodSmallEye.position.y = L;
    const rodShell = makeMesh(bronzeShellGeo, materials.bronzeAccent, `ConrodBearingShell_C${c.id}`);
    conrodGroup.add(rodShank, rodBigEye, rodSmallEye, rodShell);

    // Split big-end cap ribs + 2 forged ARP-style cap bolts
    const capRib = makeMesh(new THREE.BoxGeometry(74, 10, 18), materials.conrodSteel, `ConrodCapFlange_C${c.id}`);
    capRib.position.y = -2;
    conrodGroup.add(capRib);
    for (const bx of [-33, 33]) {
      const bolt = makeMesh(new THREE.CylinderGeometry(4.2, 4.2, 44, 6), materials.darkHardware, `ConrodBolt_${bx}_C${c.id}`);
      bolt.position.set(bx, -6, 0);
      conrodGroup.add(bolt);
    }

    allConrodFeaMeshes.push({
      cylId: c.id,
      meshes: [rodShank, rodBigEye, rodSmallEye],
    });
    tagDraggable(conrodGroup, 'conrod', c.id);
    anchors[`cyl${c.id}_conrod`] = conrodGroup;

    // --- Per-Cylinder Head Deck, 4 Valves (2 Intake Ø33 + 2 Exhaust Ø28.5), Springs, Followers, Spark Plug ---
    const cylHeadGroup = new THREE.Group();
    cylHeadGroup.name = `CylHeadSection_C${c.id}`;
    cylHeadGroup.position.set(0, 0, c.z_mm);
    bankHeadGroups[c.bank_sign].add(cylHeadGroup);

    // Fire deck plate (supports 3D Thermal FEA cloud!)
    const deckMesh = makeMesh(createFireDeckGeometry(c.bank_sign), materials.castAl, `FireDeck_C${c.id}`);
    deckMesh.position.set(0, DECK + 18, 0);
    cylHeadGroup.add(deckMesh);
    allThermalDeckMeshes.push({ cylId: c.id, mesh: deckMesh });

    // Central Spark Plug (y = 226..298) + live spark flash sprite/sphere
    const sparkGroup = new THREE.Group();
    sparkGroup.name = `SparkPlug_C${c.id}`;
    sparkGroup.position.set(0, DECK + 12, 0);
    cylHeadGroup.add(sparkGroup);
    sparkGroup.add(makeMesh(new THREE.CylinderGeometry(5.5, 5.5, 22, 6), materials.gunmetal, `SparkHex_C${c.id}`));
    const insul = makeMesh(new THREE.CylinderGeometry(4.6, 5.2, 34, 16), materials.ceramic, `SparkInsulator_C${c.id}`);
    insul.position.y = 26;
    sparkGroup.add(insul);
    const boot = makeMesh(new THREE.CylinderGeometry(7.2, 6.2, 22, 16), materials.darkHardware, `SparkBoot_C${c.id}`);
    boot.position.y = 48;
    sparkGroup.add(boot);

    const sparkFlashMat = new THREE.MeshBasicMaterial({
      color: 0xe0f7ff,
      transparent: true,
      opacity: 0.0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const sparkFlash = new THREE.Mesh(new THREE.SphereGeometry(10, 14, 10), sparkFlashMat);
    sparkFlash.position.y = -5;
    sparkGroup.add(sparkFlash);
    anchors[`cyl${c.id}_spark`] = sparkFlash;

    // 4 Valves per Cylinder (tilted ±12° included angle 24°)
    const intakeValves = [];
    const exhaustValves = [];
    const valveHighlightLines = { intake: [], exhaust: [] };

    for (const role of ['intake', 'exhaust']) {
      const isIn = role === 'intake';
      const xSeat = (isIn ? -c.bank_sign : c.bank_sign) * 16.5;
      const tiltZ = (isIn ? c.bank_sign : -c.bank_sign) * 12.0 * DEG2RAD;
      const vGeo = isIn ? intakeValveGeo : exhaustValveGeo;
      const vEdgeGeo = isIn ? intakeValveEdgesGeo : exhaustValveEdgesGeo;
      const vMat = isIn ? materials.intakeValve : materials.exhaustValve;
      const rimMat = isIn ? intakeRimMat : exhaustRimMat;

      for (let vi = 0; vi < 2; vi++) {
        const dz = vi === 0 ? -19.0 : 19.0;
        const vSocket = new THREE.Group();
        vSocket.name = `ValveSocket_C${c.id}_${role}_${vi + 1}`;
        vSocket.position.set(xSeat, DECK + 11.5, dz);
        vSocket.rotation.z = tiltZ;
        cylHeadGroup.add(vSocket);

        // Moving valve stem + head + retainer
        const vMover = new THREE.Group();
        vMover.name = `ValveMover_C${c.id}_${role}_${vi + 1}`;
        vSocket.add(vMover);

        const vMesh = makeMesh(vGeo, vMat, `Valve_C${c.id}_${role}_${vi + 1}`);
        vMover.add(vMesh);

        // VQA-02 compliant wireframe/rim outline (never recolors valve body!)
        const rimLines = new THREE.LineSegments(vEdgeGeo, rimMat);
        rimLines.scale.setScalar(1.03);
        rimLines.visible = false;
        vMover.add(rimLines);
        valveHighlightLines[role].push(rimLines);

        // Thin bright halo ring around valve head circumference for VQA-02 crisp callout readability
        const haloRing = new THREE.Mesh(
          new THREE.TorusGeometry((isIn ? G.intake_valve_dia : G.exhaust_valve_dia) / 2 + 1.2, 0.85, 8, 28).rotateX(PI / 2),
          new THREE.MeshBasicMaterial({ color: isIn ? 0x0ea5e9 : 0xf97316 })
        );
        haloRing.position.y = 1.2;
        haloRing.visible = false;
        vMover.add(haloRing);
        valveHighlightLines[role].push(haloRing);

        const ret = makeMesh(retainerGeo, materials.gunmetal, `Retainer_C${c.id}_${role}_${vi + 1}`);
        ret.position.y = 58.0;
        vMover.add(ret);

        // Helical Coil Spring seated at y = 32 on cylinder head spring pocket, compresses downward with valve lift!
        const spring = makeMesh(valveSpringGeo, materials.springSteel, `Spring_C${c.id}_${role}_${vi + 1}`);
        spring.position.y = 26.0;
        vSocket.add(spring);

        // Roller Rocker Follower pivoted near center, riding under cam lobe
        const rockerPivot = new THREE.Group();
        rockerPivot.position.set(0, 62.5, 0);
        vSocket.add(rockerPivot);
        const rockerArm = makeMesh(new THREE.BoxGeometry(18, 5.5, 9.5), materials.crankSteel, `Rocker_C${c.id}_${role}_${vi + 1}`);
        rockerArm.position.x = (isIn ? -c.bank_sign : c.bank_sign) * 3;
        const roller = makeMesh(new THREE.CylinderGeometry(5.2, 5.2, 8.5, 16).rotateX(PI / 2), materials.groundSteel, `Roller_C${c.id}_${role}_${vi + 1}`);
        roller.position.set(0, 3.0, 0);
        rockerPivot.add(rockerArm, roller);

        const entry = { socket: vSocket, mover: vMover, spring, rockerPivot, tipAnchor: ret };
        if (isIn) intakeValves.push(entry);
        else exhaustValves.push(entry);
        if (vi === 0) {
          anchors[`cyl${c.id}_${role}`] = vSocket;
        }
      }
    }

    cylEntries.push({
      meta: c,
      bankFrame,
      linerGroup,
      linerGlass,
      linerCutaway,
      linerSolid,
      waterJacketMesh,
      gasMesh,
      gasMat,
      flameCore,
      flameMat,
      pistonGroup,
      crownMesh,
      wristPin,
      velArrowGroup,
      velMat,
      conrodGroup,
      rodShank,
      rodBigEye,
      rodSmallEye,
      cylHeadGroup,
      deckMesh,
      sparkGroup,
      sparkFlash,
      sparkFlashMat,
      intakeValves,
      exhaustValves,
      valveHighlightLines,
    });
  }

  // ═══════════════════════════════════════════════════════════════════════
  // 4. PRIMARY & SECONDARY 2:1 TIMING CHAINS, GUIDES & TENSIONERS (+Z = 244)
  // ═══════════════════════════════════════════════════════════════════════
  const timingGroup = new THREE.Group();
  timingGroup.name = 'TimingDriveAssembly';
  engineRoot.add(timingGroup);

  // Compute exact world XY centers of the 4 overhead cam sprockets (bank rotated by -s*45°)
  function bankToWorldXY(bankSign, xLocal, yLocal) {
    const a = -bankSign * 45 * DEG2RAD;
    return {
      x: xLocal * Math.cos(a) - yLocal * Math.sin(a),
      y: xLocal * Math.sin(a) + yLocal * Math.cos(a),
    };
  }

  const timingChainMarkers = [];
  for (const sign of [1, -1]) {
    const cIn = bankToWorldXY(sign, -sign * 31, 306);
    const cEx = bankToWorldXY(sign, sign * 31, 306);
    // Order pulleys CCW for clean outer tangent wrap around Crank(0,0) -> Outer/Inner Cams
    const pulleys = sign > 0
      ? [
          { x: 0, y: 0, r: 38.5 },
          { x: cEx.x, y: cEx.y, r: 51.0 },
          { x: cIn.x, y: cIn.y, r: 51.0 },
        ]
      : [
          { x: 0, y: 0, r: 38.5 },
          { x: cIn.x, y: cIn.y, r: 51.0 },
          { x: cEx.x, y: cEx.y, r: 51.0 },
        ];

    const chainPts = sampleChainEnvelope(pulleys, 6.2);
    const chainGeo = createChainLoopGeometry(chainPts, 6.2, 8.5);
    const chainMesh = makeMesh(chainGeo, materials.darkHardware, `TimingChain_${sign > 0 ? 'Odd' : 'Even'}`);
    chainMesh.position.z = 244 + (sign > 0 ? 4.5 : -4.5);
    timingGroup.add(chainMesh);

    // Animated roller link markers moving along the chain path!
    const pathPts3D = chainPts.map(p => new THREE.Vector3(p.mx, p.my, 0));
    const chainCurve = new THREE.CatmullRomCurve3(pathPts3D, true);
    const linkGeo = new THREE.BoxGeometry(5.2, 4.2, 10.2);
    const linkCount = 26;
    const links = [];
    for (let i = 0; i < linkCount; i++) {
      const lm = makeMesh(linkGeo, i % 4 === 0 ? materials.bronzeAccent : materials.groundSteel, `ChainLink_${sign}_${i}`, false, false);
      lm.position.z = chainMesh.position.z;
      timingGroup.add(lm);
      links.push(lm);
    }
    timingChainMarkers.push({ sign, curve: chainCurve, links, z: chainMesh.position.z });

    // Curved Bronze Hydraulic Tensioner & Fixed Guide Shoes flanking the chain spans
    const midGuideX = sign * 96;
    const midGuideY = 122;
    const guideRail = makeMesh(new THREE.BoxGeometry(10, 128, 12), materials.bronzeAccent, `TimingGuide_${sign > 0 ? 'Odd' : 'Even'}`);
    guideRail.position.set(midGuideX, midGuideY, 244);
    guideRail.rotation.z = -sign * 40 * DEG2RAD;
    timingGroup.add(guideRail);

    const tensionerBody = makeMesh(new THREE.CylinderGeometry(11, 11, 24, 18).rotateX(PI / 2), materials.gunmetal, `TensionerPivot_${sign}`);
    tensionerBody.position.set(sign * 78, 72, 236);
    timingGroup.add(tensionerBody);
  }
  anchors.timing_chain = timingGroup;

  // ═══════════════════════════════════════════════════════════════════════
  // 5. V-VALLEY INTAKE MANIFOLD + EQUAL-LENGTH 4-INTO-1 EXHAUST HEADERS
  // ═══════════════════════════════════════════════════════════════════════
  const intakeGroup = new THREE.Group();
  intakeGroup.name = 'IntakeManifoldAssembly';
  engineRoot.add(intakeGroup);

  // Central V-valley sculpted plenum
  const plenum = makeMesh(new THREE.CylinderGeometry(42, 46, 356, 28).rotateX(PI / 2), materials.intakePlenum, 'IntakePlenum');
  plenum.position.set(0, 294, 0);
  intakeGroup.add(plenum);

  // Front machined throttle body (z = +206)
  const throttleHousing = makeMesh(new THREE.CylinderGeometry(34, 38, 42, 32).rotateX(PI / 2), materials.castAl, 'ThrottleBody');
  throttleHousing.position.set(0, 294, 198);
  intakeGroup.add(throttleHousing);
  const butterflyPlate = makeMesh(new THREE.CylinderGeometry(30, 30, 3.0, 28).rotateX(PI / 2), materials.bronzeAccent, 'ThrottleButterfly');
  butterflyPlate.position.set(0, 294, 212);
  butterflyPlate.rotation.y = 0.55;
  intakeGroup.add(butterflyPlate);

  // 8 Curved intake runners + twin anodized fuel rails
  for (const sign of [1, -1]) {
    const fuelRail = makeMesh(new THREE.CylinderGeometry(6.5, 6.5, 360, 14).rotateX(PI / 2), materials.bronzeAccent, `FuelRail_${sign > 0 ? 'Odd' : 'Even'}`);
    const frPos = bankToWorldXY(sign, -sign * 52, 260);
    fuelRail.position.set(frPos.x, frPos.y, sign > 0 ? 11 : -11);
    intakeGroup.add(fuelRail);
  }
  for (const c of ENGINE_PARAMS.cylinders) {
    const portPos = bankToWorldXY(c.bank_sign, -c.bank_sign * 56, 246);
    const runnerCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(c.bank_sign * 22, 294, c.z_mm),
      new THREE.Vector3(c.bank_sign * 58, 282, c.z_mm),
      new THREE.Vector3(portPos.x, portPos.y, c.z_mm),
    ]);
    const runner = makeMesh(new THREE.TubeGeometry(runnerCurve, 18, 17.5, 14, false), materials.castAl, `IntakeRunner_C${c.id}`);
    intakeGroup.add(runner);
  }

  // Equal-Length 4-into-1 Exhaust Headers (等长排气芭蕉) on Left & Right outer banks
  const headerGroups = { 1: new THREE.Group(), [-1]: new THREE.Group() };
  for (const sign of [1, -1]) {
    const hg = headerGroups[sign];
    hg.name = `ExhaustHeader_4to1_${sign > 0 ? 'Odd' : 'Even'}`;
    engineRoot.add(hg);

    const collectorPos = new THREE.Vector3(sign * 276, 18, -120);
    const bankCyls = ENGINE_PARAMS.cylinders.filter(c => c.bank_sign === sign);

    for (let idx = 0; idx < bankCyls.length; idx++) {
      const c = bankCyls[idx];
      const port = bankToWorldXY(sign, sign * 58, 242);
      // Add subtle outward loop sweep for rear/inner runners so all 4 tubes achieve realistic equal length!
      const bulge = idx === 0 ? 78 : idx === 1 ? 66 : idx === 2 ? 42 : 24;
      const dropY = 82 - idx * 14;
      const curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(port.x, port.y, c.z_mm),
        new THREE.Vector3(port.x + sign * 48, port.y - 12, c.z_mm),
        new THREE.Vector3(port.x + sign * (72 + bulge), dropY, c.z_mm - 26),
        new THREE.Vector3(sign * (270 + (idx % 2 === 0 ? 12 : -12)), 26 + (idx < 2 ? 12 : -12), -65),
        new THREE.Vector3(collectorPos.x + (idx % 2 === 0 ? sign * 8 : -sign * 8), collectorPos.y + (idx < 2 ? 8 : -8), collectorPos.z),
      ]);
      const primary = makeMesh(new THREE.TubeGeometry(curve, 32, 16.5, 14, false), materials.headerInconel, `HeaderRunner_C${c.id}`);
      hg.add(primary);

      // Laser-cut head port flange
      const flange = makeMesh(new THREE.BoxGeometry(10, 44, 52), materials.gunmetal, `HeaderFlange_C${c.id}`);
      flange.position.set(port.x, port.y, c.z_mm);
      flange.rotation.z = -sign * 45 * DEG2RAD;
      hg.add(flange);
    }

    // 4-into-1 Merge Collector cone + tailpipe + 3-bolt exit flange
    const collectorCone = makeMesh(new THREE.CylinderGeometry(32, 24, 68, 24).rotateX(PI / 2), materials.headerInconel, `CollectorMerge_${sign}`);
    collectorCone.position.set(collectorPos.x, collectorPos.y, collectorPos.z - 32);
    hg.add(collectorCone);

    const exitFlange = makeMesh(new THREE.CylinderGeometry(36, 36, 10, 6).rotateX(PI / 2), materials.gunmetal, `CollectorFlange_${sign}`);
    exitFlange.position.set(collectorPos.x, collectorPos.y, collectorPos.z - 68);
    hg.add(exitFlange);
  }
  anchors.header_left = headerGroups[1];
  anchors.header_right = headerGroups[-1];
  anchors.engine_center = engineRoot;

  // ═══════════════════════════════════════════════════════════════════════
  // 6. GENERIC CRANK-VALVETRAIN KINEMATIC SKELETON AVATAR WIREFRAME LAYER
  // ═══════════════════════════════════════════════════════════════════════
  const skeletonGroup = new THREE.Group();
  skeletonGroup.name = 'KinematicSkeletonAvatar';
  skeletonGroup.visible = false;
  engineRoot.add(skeletonGroup);

  // Dynamic LineSegments for: crank axis (1) + 4 throws (4) + 8 conrods (8) + 4 cam axes (4) + 32 valves (32) = 49 segments
  const totalSkeletonSegs = 1 + 4 + 8 + 4 + 32;
  const skelPosArr = new Float32Array(totalSkeletonSegs * 2 * 3);
  const skelColArr = new Float32Array(totalSkeletonSegs * 2 * 3);
  const skelGeo = new THREE.BufferGeometry();
  skelGeo.setAttribute('position', new THREE.BufferAttribute(skelPosArr, 3));
  skelGeo.setAttribute('color', new THREE.BufferAttribute(skelColArr, 3));
  const skelMat = new THREE.LineBasicMaterial({
    vertexColors: true,
    depthTest: false,
    transparent: true,
    opacity: 0.94,
  });
  const skelLines = new THREE.LineSegments(skelGeo, skelMat);
  skelLines.renderOrder = 999;
  skeletonGroup.add(skelLines);

  // Glowing joint spheres at 4 crankpins + 8 wrist pins + 8 piston crowns
  const jointGeo = new THREE.SphereGeometry(6.2, 12, 10);
  const jointMatCrank = new THREE.MeshBasicMaterial({ color: 0x0f9d78, depthTest: false });
  const jointMatPin = new THREE.MeshBasicMaterial({ color: 0x0284c7, depthTest: false });
  const jointMatCrown = new THREE.MeshBasicMaterial({ color: 0xea580c, depthTest: false });
  const skelJoints = {
    throws: ENGINE_PARAMS.throws.map((_, i) => {
      const s = new THREE.Mesh(jointGeo, jointMatCrank);
      s.renderOrder = 1000;
      skeletonGroup.add(s);
      return s;
    }),
    wristPins: ENGINE_PARAMS.cylinders.map(() => {
      const s = new THREE.Mesh(jointGeo, jointMatPin);
      s.renderOrder = 1000;
      skeletonGroup.add(s);
      return s;
    }),
    crowns: ENGINE_PARAMS.cylinders.map(() => {
      const s = new THREE.Mesh(jointGeo, jointMatCrown);
      s.scale.setScalar(0.8);
      s.renderOrder = 1000;
      skeletonGroup.add(s);
      return s;
    }),
  };

  // ═══════════════════════════════════════════════════════════════════════
  // 6B. REAL 3D SECTION CLIPPING PLANE INDICATOR FRAME
  // ═══════════════════════════════════════════════════════════════════════
  const sectionPlaneHelper = new THREE.Group();
  sectionPlaneHelper.name = 'SectionClippingPlaneHelper';
  sectionPlaneHelper.visible = false;
  engineRoot.add(sectionPlaneHelper);
  {
    const frameW = 640, frameH = 520;
    const planeMat = new THREE.MeshBasicMaterial({
      color: 0x0f9d78,
      transparent: true,
      opacity: 0.055,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const planeMesh = new THREE.Mesh(new THREE.PlaneGeometry(frameW, frameH), planeMat);
    const borderGeo = new THREE.EdgesGeometry(new THREE.PlaneGeometry(frameW, frameH));
    const borderMat = new THREE.LineBasicMaterial({ color: 0x0f9d78, transparent: true, opacity: 0.78 });
    const borderLines = new THREE.LineSegments(borderGeo, borderMat);
    sectionPlaneHelper.add(planeMesh, borderLines);
  }

  // ═══════════════════════════════════════════════════════════════════════
  // 6C. BVH COLLISION PROXY CAPSULES (ZERO-CLASH CLEARANCE ENVELOPES)
  // ═══════════════════════════════════════════════════════════════════════
  const bvhProxyGroup = new THREE.Group();
  bvhProxyGroup.name = 'BVHCollisionProxyCapsules';
  bvhProxyGroup.visible = false;
  engineRoot.add(bvhProxyGroup);

  const bvhFillJade = new THREE.MeshBasicMaterial({
    color: 0x10b981,
    transparent: true,
    opacity: 0.14,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  const bvhWireJade = new THREE.MeshBasicMaterial({
    color: 0x059669,
    wireframe: true,
    transparent: true,
    opacity: 0.55,
    depthWrite: false,
  });
  const bvhFillCyan = new THREE.MeshBasicMaterial({
    color: 0x0ea5e9,
    transparent: true,
    opacity: 0.16,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  const bvhWireCyan = new THREE.MeshBasicMaterial({
    color: 0x0284c7,
    wireframe: true,
    transparent: true,
    opacity: 0.60,
    depthWrite: false,
  });
  const bvhWireAmber = new THREE.MeshBasicMaterial({
    color: 0xd97706,
    wireframe: true,
    transparent: true,
    opacity: 0.55,
    depthWrite: false,
  });

  const bvhPistonCapGeo = new THREE.CylinderGeometry(G.piston_od / 2 + 0.6, G.piston_od / 2 + 0.6, 52, 16, 1, false);
  const bvhConrodCapGeo = new THREE.CapsuleGeometry(16.5, L - 36, 4, 12);
  const bvhThrowCapGeo = new THREE.CylinderGeometry(74.5, 74.5, 68, 20, 1, false).rotateX(PI / 2);
  const bvhValveCapGeo = new THREE.CylinderGeometry(16.8, 16.8, 22, 12, 1, false);

  const bvhProxies = {
    throws: [],
    cyls: [],
  };

  for (const t of ENGINE_PARAMS.throws) {
    const g = new THREE.Group();
    g.position.set(0, 0, t.z_center);
    g.add(new THREE.Mesh(bvhThrowCapGeo, bvhWireAmber));
    bvhProxyGroup.add(g);
    bvhProxies.throws.push({ throw: t.throw, angle_deg: t.angle_deg, group: g });
  }

  for (const c of ENGINE_PARAMS.cylinders) {
    const bFrame = new THREE.Group();
    bFrame.rotation.z = -c.bank_sign * 45 * DEG2RAD;
    bvhProxyGroup.add(bFrame);

    const pCap = new THREE.Group();
    pCap.add(new THREE.Mesh(bvhPistonCapGeo, bvhFillJade), new THREE.Mesh(bvhPistonCapGeo, bvhWireJade));
    pCap.position.set(0, 186, c.z_mm);
    bFrame.add(pCap);

    const rCap = new THREE.Group();
    const rMesh1 = new THREE.Mesh(bvhConrodCapGeo, bvhFillCyan);
    const rMesh2 = new THREE.Mesh(bvhConrodCapGeo, bvhWireCyan);
    rMesh1.position.y = L * 0.5;
    rMesh2.position.y = L * 0.5;
    rCap.add(rMesh1, rMesh2);
    rCap.position.set(0, R, c.z_mm);
    bFrame.add(rCap);

    const vInCap = new THREE.Mesh(bvhValveCapGeo, bvhWireCyan);
    vInCap.position.set(-c.bank_sign * 16.5, DECK + 18, c.z_mm);
    const vExCap = new THREE.Mesh(bvhValveCapGeo, bvhWireAmber);
    vExCap.position.set(c.bank_sign * 16.5, DECK + 18, c.z_mm);
    bFrame.add(vInCap, vExCap);

    bvhProxies.cyls.push({ meta: c, frame: bFrame, pCap, rCap, vInCap, vExCap });
  }

  // ═══════════════════════════════════════════════════════════════════════
  // 6D. 9-STEP ASSEMBLY VQA-02 OUTLINE HIGHLIGHTER (EDGE WIREFRAME ONLY!)
  // ═══════════════════════════════════════════════════════════════════════
  const asmEdgeMat = new THREE.LineBasicMaterial({
    color: 0x0f9d78,
    transparent: true,
    opacity: 0.72,
  });
  const asmHighlightCache = new Map();
  let lastAsmStep = -1;
  let asmStepStartMs = 0;

  function ensureAsmHighlight(stepId, targetObjects) {
    if (asmHighlightCache.has(stepId)) return asmHighlightCache.get(stepId);
    const lines = [];
    for (const rootObj of targetObjects) {
      rootObj.traverse(child => {
        if (child.isMesh && child.geometry && !child.userData._isAsmEdge && child.geometry.attributes?.position?.count < 4000) {
          // Skip glass liners / gas volumes to keep outlines crisp
          if (child.name.startsWith('Combustion') || child.name.startsWith('Flame') || child.name.startsWith('WaterJacket') || child.name.startsWith('LinerGlass') || child.name.startsWith('OuterBlock')) {
            return;
          }
          const eg = new THREE.EdgesGeometry(child.geometry, 28);
          const ls = new THREE.LineSegments(eg, asmEdgeMat);
          ls.scale.setScalar(1.006);
          ls.visible = false;
          ls.userData._isAsmEdge = true;
          child.add(ls);
          lines.push(ls);
        }
      });
    }
    asmHighlightCache.set(stepId, lines);
    return lines;
  }

  function getAsmStepObjects(stepId) {
    switch (stepId) {
      case 1: return [blockGroup];
      case 2: return [crankSpin];
      case 3: return cylEntries.flatMap(e => [e.pistonGroup, e.conrodGroup]);
      case 4: return [bankHeadGroups[1]];
      case 5: return [bankHeadGroups[-1]];
      case 6: return [timingGroup];
      case 7: return [intakeGroup];
      case 8: return [headerGroups[1], headerGroups[-1]];
      case 9: return [sumpGroup];
      default: return [];
    }
  }

  // ═══════════════════════════════════════════════════════════════════════
  // 7. FEA STRESS & THERMAL VERTEX-COLOR UPDATER (v2 PASS vs v1 OVERLOAD)
  // ═══════════════════════════════════════════════════════════════════════
  let feaData = structuredClone(DEFAULT_FEA_OVERLAY);
  let lastStressActive = false;
  let lastThermalSig = '';

  function setFeaData(newData) {
    if (!newData || typeof newData !== 'object') return;
    feaData = {
      ...DEFAULT_FEA_OVERLAY,
      ...newData,
      v2: {
        ...DEFAULT_FEA_OVERLAY.v2,
        ...(newData.v2 || {}),
        load_case_compression: { ...DEFAULT_FEA_OVERLAY.v2.load_case_compression, ...(newData.v2?.load_case_compression || newData.load_case_compression || {}) },
        load_case_tension: { ...DEFAULT_FEA_OVERLAY.v2.load_case_tension, ...(newData.v2?.load_case_tension || newData.load_case_tension || {}) },
        conrod_stress_profile_mpa: { ...DEFAULT_FEA_OVERLAY.v2.conrod_stress_profile_mpa, ...(newData.v2?.conrod_stress_profile_mpa || newData.conrod_stress_profile_mpa || {}) },
        thermal_field_c: { ...DEFAULT_FEA_OVERLAY.v2.thermal_field_c, ...(newData.v2?.thermal_field_c || newData.thermal_field_c || {}) },
      },
      v1: {
        ...DEFAULT_FEA_OVERLAY.v1,
        ...(newData.v1 || {}),
        load_case_compression: { ...DEFAULT_FEA_OVERLAY.v1.load_case_compression, ...(newData.v1?.load_case_compression || {}) },
        load_case_tension: { ...DEFAULT_FEA_OVERLAY.v1.load_case_tension, ...(newData.v1?.load_case_tension || {}) },
        conrod_stress_profile_mpa: { ...DEFAULT_FEA_OVERLAY.v1.conrod_stress_profile_mpa, ...(newData.v1?.conrod_stress_profile_mpa || {}) },
        thermal_field_c: { ...DEFAULT_FEA_OVERLAY.v1.thermal_field_c, ...(newData.v1?.thermal_field_c || {}) },
      },
    };
    lastThermalSig = '';
  }

  function getActiveFeaProfile(rev) {
    return rev === 'v1' ? (feaData.v1 || DEFAULT_FEA_OVERLAY.v1) : (feaData.v2 || DEFAULT_FEA_OVERLAY.v2);
  }

  function applyThermalVertexColors(active, state) {
    const rev = state.fea_design_rev === 'v1' ? 'v1' : 'v2';
    const tf = getActiveFeaProfile(rev).thermal_field_c;
    const rpm = state.rpm || 1000;
    const loadPct = state.load_pct ?? 100;
    // Scale temperature realistically between idle/low-load and 7500+ rpm WOT
    const heatScale = 0.56 + 0.44 * Math.min(1.16, (rpm / 7500) * 0.65 + (loadPct / 100) * 0.35);
    const tMin = 90.0;
    const tMax = 345.0; // Fixed engineering colorbar scale so v1 (>340 C) blazes deep red!
    const span = tMax - tMin;

    const crownPeak = 95 + (tf.piston_crown_center_c - 95) * heatScale;
    const skirtTemp = 92 + (tf.piston_skirt_c - 92) * heatScale;
    const deckPeak = 95 + ((tf.exhaust_bridge_c ?? tf.head_fire_deck_max_c ?? 212) - 95) * heatScale;
    const jacketTemp = 90 + ((tf.water_jacket_max_c ?? 103.4) - 90) * heatScale;

    for (const item of allThermalCrownMeshes) {
      item.mesh.material = active ? materials.pistonCrownFea : materials.pistonAl;
      if (!active) continue;
      const geo = item.mesh.geometry;
      const col = geo.attributes.color;
      const tn = geo.attributes.thermalNorm;
      for (let i = 0; i < col.count; i++) {
        const tempC = skirtTemp + tn.getX(i) * (crownPeak - skirtTemp);
        const norm = (tempC - tMin) / span;
        const [r, g, b] = turboColor(norm);
        col.setXYZ(i, r, g, b);
      }
      col.needsUpdate = true;
    }

    for (const item of allThermalDeckMeshes) {
      item.mesh.material = active ? materials.headThermal : materials.castAl;
      if (!active) continue;
      const geo = item.mesh.geometry;
      const col = geo.attributes.color;
      const tn = geo.attributes.thermalNorm;
      for (let i = 0; i < col.count; i++) {
        const tempC = 108 + tn.getX(i) * (deckPeak - 108);
        const norm = (tempC - tMin) / span;
        const [r, g, b] = turboColor(norm);
        col.setXYZ(i, r, g, b);
      }
      col.needsUpdate = true;
    }

    if (active) {
      // Water jacket shows cool blue when <= 115 C, shifting amber/red if boiling limit exceeded (v1!)
      materials.waterJacket.color.set(jacketTemp > 115 ? '#dc2626' : '#1d4ed8');
      materials.waterJacket.opacity = jacketTemp > 115 ? 0.50 : 0.42;
    } else {
      materials.waterJacket.color.set('#22a6c9');
      materials.waterJacket.opacity = 0.26;
    }
  }

  function applyConrodStressVertexColors(active, telemetry, state) {
    const rev = state.fea_design_rev === 'v1' ? 'v1' : 'v2';
    const prof = getActiveFeaProfile(rev).conrod_stress_profile_mpa;
    const minMpa = 20;
    const maxScaleMpa = 360; // Fixed engineering scale so v1 (468 MPa) & overspeed blaze crimson!
    const stations = prof.stations;
    const rpm = telemetry.rpm || 1000;
    const loadFrac = Math.max(0.25, (state.load_pct ?? 100) / 100);
    const rpmSq = Math.pow(rpm / 7500, 2);

    for (const item of allConrodFeaMeshes) {
      const cs = telemetry.cylinders[item.cylId - 1];
      const axialLoadKn = Math.abs(cs ? cs.netPistonForceDownN : 30000) / 1000;
      const loadScale = Math.max(0.26, Math.min(1.38, 0.34 * rpmSq + (axialLoadKn / 57.8) * 0.78 * (0.45 + 0.55 * loadFrac)));

      for (const mesh of item.meshes) {
        mesh.material = active ? materials.conrodFea : materials.conrodSteel;
        if (!active) continue;
        const geo = mesh.geometry;
        const col = geo.attributes.color;
        const st = geo.attributes.stationS;
        for (let i = 0; i < col.count; i++) {
          const mpa = sampleConrodStressMpa(st.getX(i), stations, loadScale);
          const norm = Math.max(0, Math.min(1, (mpa - minMpa) / (maxScaleMpa - minMpa)));
          const [r, g, b] = turboColor(norm);
          col.setXYZ(i, r, g, b);
        }
        col.needsUpdate = true;
      }
    }
  }

  // ═══════════════════════════════════════════════════════════════════════
  // 7B. ONLINE PARAMETRIC 3D CAD GEOMETRY REBUILDER + PART OUTLINE HIGHLIGHT
  // ═══════════════════════════════════════════════════════════════════════
  let R_live = R;
  let L_live = L;
  let DECK_live = DECK;
  let deckDeltaLive = 0;
  let lastShankSig = `${L}|${G.conrod_v2_reinforced.web_thickness}|${G.conrod_v2_reinforced.section_height_mid}`;

  function applyParametricDims(dims = {}) {
    const bore = Number(dims.bore_mm ?? G.bore);
    const stroke = Number(dims.stroke_mm ?? G.stroke);
    const conrodL = Number(dims.conrod_length_mm ?? L);
    const webT = Number(dims.web_thickness_mm ?? G.conrod_v2_reinforced.web_thickness);
    const hMid = Number(dims.section_height_mid_mm ?? G.conrod_v2_reinforced.section_height_mid);

    R_live = stroke * 0.5;
    L_live = conrodL;
    DECK_live = R_live + L_live + G.piston_comp_height;
    deckDeltaLive = DECK_live - DECK;
    const boreScale = bore / G.bore;
    const strokeScale = R_live / R;
    const linerHeightScale = Math.max(0.86, Math.min(1.22, (114 + deckDeltaLive) / 114));

    // 1. Crankpins & counterweight radial adjustment
    for (const tg of throwGroups) {
      tg.pin.position.y = R_live;
      if (tg.oilHole) tg.oilHole.position.y = R_live;
      if (tg.wRear) tg.wRear.scale.set(1, strokeScale, 1);
      if (tg.wFront) tg.wFront.scale.set(1, strokeScale, 1);
    }

    // 2. Bank outer block shells & deck plates
    for (const bs of bankBlockShells) {
      if (bs.deckPlate) bs.deckPlate.position.y = DECK_live + 1;
      bs.outerBox.scale.set(boreScale, linerHeightScale, 1);
      bs.outerBox.position.y = 154 + deckDeltaLive * 0.5;
    }

    // 3. Rebuild I-beam conrod shanks if length / web thickness / section height changed
    const shankSig = `${conrodL.toFixed(1)}|${webT.toFixed(2)}|${hMid.toFixed(2)}`;
    const rebuildShanks = shankSig !== lastShankSig;
    let freshShankGeo = null;
    if (rebuildShanks) {
      freshShankGeo = createConrodShankGeometry(dims);
      lastShankSig = shankSig;
    }

    // 4. Update all 8 cylinders (liners, pistons, combustion volumes, conrods)
    for (const entry of cylEntries) {
      entry.linerGroup.scale.set(boreScale, linerHeightScale, boreScale);
      entry.linerGroup.position.y = 159 + deckDeltaLive * 0.5;
      entry.pistonGroup.scale.set(boreScale, 1, boreScale);
      entry.gasMesh.scale.x = boreScale;
      entry.gasMesh.scale.z = boreScale;
      entry.rodSmallEye.position.y = L_live;
      if (rebuildShanks && freshShankGeo) {
        entry.rodShank.geometry.dispose();
        entry.rodShank.geometry = freshShankGeo.clone();
      }
    }
    if (freshShankGeo) freshShankGeo.dispose();
  }

  // VQA-02 Compliant Part-Directory Edge-Outline Highlighter (NO flat solid recolor!)
  const selEdgeMat = new THREE.LineBasicMaterial({
    color: 0x0fb59b,
    transparent: true,
    opacity: 0.92,
  });
  const partHighlightCache = new Map();
  let activeSelectedPart = null;

  function getSelectablePartRoots(partKey) {
    switch (partKey) {
      case 'flywheel': return [flywheelGroup];
      case 'crankshaft': return [crankMainGroup, damperGroup];
      case 'cyl1_conrod': return cylEntries[0] ? [cylEntries[0].conrodGroup] : [];
      case 'cyl1_piston': return cylEntries[0] ? [cylEntries[0].pistonGroup] : [];
      case 'sump_bottom': return [sumpGroup];
      default: return [];
    }
  }

  function setSelectedPart(partKey) {
    activeSelectedPart = partKey || null;
    for (const [k, lines] of partHighlightCache.entries()) {
      const vis = k === activeSelectedPart;
      for (const ls of lines) ls.visible = vis;
    }
    if (!activeSelectedPart) return;
    if (!partHighlightCache.has(activeSelectedPart)) {
      const lines = [];
      for (const rootObj of getSelectablePartRoots(activeSelectedPart)) {
        rootObj.traverse(child => {
          if (child.isMesh && child.geometry && !child.userData._isAsmEdge && !child.userData._isSelEdge && child.geometry.attributes?.position?.count < 6000) {
            const eg = new THREE.EdgesGeometry(child.geometry, 26);
            const ls = new THREE.LineSegments(eg, selEdgeMat);
            ls.scale.setScalar(1.012);
            ls.userData._isSelEdge = true;
            child.add(ls);
            lines.push(ls);
          }
        });
      }
      partHighlightCache.set(activeSelectedPart, lines);
    }
    for (const ls of partHighlightCache.get(activeSelectedPart)) ls.visible = true;
  }

  // ═══════════════════════════════════════════════════════════════════════
  // 8. PER-FRAME SYNCHRONIZED UPDATE (KINEMATICS, EXPLODE, ISOLATION, FEA, SKELETON)
  // ═══════════════════════════════════════════════════════════════════════
  const tmpV1 = new THREE.Vector3();
  const tmpV2 = new THREE.Vector3();

  function update(telemetry, state) {
    const crankRad = (state.crank_angle_deg || 0) * DEG2RAD;
    const exp = Math.max(0, Math.min(1, state.exploded_ratio || 0));
    const isoCyl = state.isolated_cylinder || null;
    const blockMode = state.block_mode || 'glass';
    const hlValves = state.highlighted_valves || null;

    // 1. Crankshaft & Camshafts exact 2:1 rotation
    crankSpin.rotation.z = -crankRad;
    for (const cam of camshafts) {
      cam.group.rotation.z = -0.5 * crankRad;
    }

    // 2. Animate timing chain roller links smoothly with crank rotation
    const chainPhase = ((state.crank_angle_deg || 0) / 720) % 1;
    for (const tc of timingChainMarkers) {
      const n = tc.links.length;
      for (let i = 0; i < n; i++) {
        // CW motion along closed loop
        const u = ((i / n) - chainPhase + 2) % 1;
        tc.curve.getPointAt(u, tmpV1);
        tc.curve.getTangentAt(u, tmpV2);
        const lm = tc.links[i];
        lm.position.set(tmpV1.x, tmpV1.y, tc.z);
        lm.rotation.z = Math.atan2(tmpV2.y, tmpV2.x);
      }
    }

    // 3. Whole-engine progressive exploded teardown offsets + live parametric deck height offset
    sumpGroup.position.y = -exp * 138;
    intakeGroup.position.y = exp * 155 + deckDeltaLive * Math.SQRT1_2;
    flywheelGroup.position.z = -248 - exp * 115;
    damperGroup.position.z = 274 + exp * 95;
    crankSprocketGroup.position.z = 244 + exp * 45;
    timingGroup.position.z = exp * 68;
    crankArrowGroup.position.z = 304 + exp * 95;

    for (const sign of [1, -1]) {
      // Cylinder heads slide outward along ±45° bank normal (+ parametric deck shift)
      const headOffset = exp * 108 + deckDeltaLive;
      bankHeadGroups[sign].position.set(sign * headOffset * Math.SQRT1_2, headOffset * Math.SQRT1_2, 0);
      // Exhaust headers slide outward horizontally + slightly down
      headerGroups[sign].position.set(sign * (exp * 132 + deckDeltaLive * Math.SQRT1_2), -exp * 28 + deckDeltaLive * Math.SQRT1_2, 0);
      // Camshafts lift an additional step above heads during full teardown
      const camExtra = exp * 46;
      for (const cam of camshafts) {
        if (cam.bank_sign === sign) cam.holder.position.y = camExtra;
      }
    }

    // 4. Visibility for Single-Cylinder Isolation vs 9-Step Assembly Mode vs Full Assembly
    const asmActive = Boolean(state.assembly_mode) && isoCyl === null;
    const asmStep = Math.max(1, Math.min(9, Math.round(state.assembly_step || 9)));
    if (asmActive && asmStep !== lastAsmStep) {
      lastAsmStep = asmStep;
      asmStepStartMs = performance.now();
    } else if (!asmActive) {
      lastAsmStep = -1;
    }
    const asmEase = asmActive ? Math.max(0, 1 - (performance.now() - asmStepStartMs) / 420) : 0;
    const asmDrop = asmEase * asmEase * asmEase; // smooth cubic ease-out drop-in

    const fullVisible = isoCyl === null && !asmActive;
    const showStep = k => fullVisible || (asmActive && asmStep >= k);

    blockGroup.visible = showStep(1);
    crankMainGroup.visible = showStep(2);
    flywheelGroup.visible = showStep(2);
    damperGroup.visible = showStep(2);
    crankSprocketGroup.visible = showStep(2);
    crankArrowGroup.visible = showStep(2) && !asmActive;
    timingGroup.visible = showStep(6);
    intakeGroup.visible = showStep(7);
    headerGroups[1].visible = showStep(8);
    headerGroups[-1].visible = showStep(8);
    sumpGroup.visible = showStep(9);

    // Subtle animated drop-in offset on the active assembly step
    if (asmActive && asmDrop > 0.001) {
      if (asmStep === 2) crankRoot.position.y = -asmDrop * 55;
      else crankRoot.position.y = 0;
      if (asmStep === 4) bankHeadGroups[1].position.set(asmDrop * 68, asmDrop * 68, 0);
      if (asmStep === 5) bankHeadGroups[-1].position.set(-asmDrop * 68, asmDrop * 68, 0);
      if (asmStep === 6) timingGroup.position.z = asmDrop * 85;
      if (asmStep === 7) intakeGroup.position.y = asmDrop * 95;
      if (asmStep === 8) {
        headerGroups[1].position.set(asmDrop * 88, 0, 0);
        headerGroups[-1].position.set(-asmDrop * 88, 0, 0);
      }
      if (asmStep === 9) sumpGroup.position.y = -asmDrop * 90;
    } else {
      crankRoot.position.y = 0;
    }

    // VQA-02 outline highlight on active assembly subassembly (NEVER flat solid recoloring!)
    for (const [sid, lines] of asmHighlightCache.entries()) {
      const vis = asmActive && sid === asmStep;
      for (const ls of lines) ls.visible = vis;
    }
    if (asmActive) {
      const activeLines = ensureAsmHighlight(asmStep, getAsmStepObjects(asmStep));
      for (const ls of activeLines) ls.visible = true;
    }

    const isoMeta = isoCyl ? ENGINE_PARAMS.cylinders[isoCyl - 1] : null;
    for (const tg of throwGroups) {
      tg.group.visible = showStep(2) || (isoMeta && tg.throw === isoMeta.throw);
    }
    for (const sign of [1, -1]) {
      const stepForBank = sign > 0 ? 4 : 5;
      const bankOn = showStep(stepForBank) || (isoMeta && isoMeta.bank_sign === sign);
      bankHeadGroups[sign].visible = bankOn;
      for (const child of bankHeadGroups[sign].children) {
        if (!child.name.startsWith('CylHeadSection_')) {
          child.visible = showStep(stepForBank);
        }
      }
    }

    // Block wall mode (`glass` / `cutaway` / `solid`)
    for (const bs of bankBlockShells) {
      if (blockMode === 'glass') {
        bs.outerBox.visible = true;
        bs.outerBox.material = materials.glassBlock;
      } else if (blockMode === 'cutaway') {
        bs.outerBox.visible = false;
      } else {
        bs.outerBox.visible = true;
        bs.outerBox.material = materials.castAl;
      }
    }

    // 5. Update all 8 Cylinders (Pistons, Conrods, Valves, Springs, Combustion, Highlights, Isolation)
    for (const entry of cylEntries) {
      const id = entry.meta.id;
      const cs = telemetry.cylinders[id - 1];
      const isThisCyl = fullVisible || isoCyl === id || asmActive;
      const headStep = entry.meta.bank_sign > 0 ? 4 : 5;

      entry.bankFrame.visible = isThisCyl;
      entry.pistonGroup.visible = showStep(3) || isoCyl === id;
      entry.conrodGroup.visible = showStep(3) || isoCyl === id;
      entry.cylHeadGroup.visible = showStep(headStep) || (isoCyl === id && exp < 0.35);

      entry.linerGroup.visible = showStep(1);
      entry.linerGlass.visible = blockMode === 'glass';
      entry.linerCutaway.visible = blockMode === 'cutaway';
      entry.linerSolid.visible = blockMode === 'solid';
      entry.waterJacketMesh.visible = blockMode !== 'solid' || state.fea_thermal_overlay;

      // Exact slider-crank placement + clean axial separation during isolation/explode
      const pistonExplode = isoCyl === id ? exp * 112 : exp * 28;
      const conrodExplode = isoCyl === id ? exp * 46 : exp * 10;
      const wristPinExplode = isoCyl === id ? exp * 42 : 0;

      entry.pistonGroup.position.set(0, cs.kin.yPin + pistonExplode, entry.meta.z_mm);
      entry.wristPin.position.z = wristPinExplode; // visibly pulls wrist pin partway out in Cyl 1 isolation!
      entry.conrodGroup.position.set(
        cs.kin.pinLocalX,
        cs.kin.pinLocalY + conrodExplode,
        entry.meta.z_mm
      );
      entry.conrodGroup.rotation.z = cs.kin.conrodAngleRad;

      // Dynamic Piston Velocity Kinematic Arrow (flips at TDC/BDC!)
      const vNorm = Math.max(-1, Math.min(1, cs.kin.velocityMps / Math.max(2.5, (state.rpm / 1000) * 4.5)));
      const showArrow = Math.abs(vNorm) > 0.08 && fullVisible && exp < 0.25;
      entry.velArrowGroup.visible = showArrow;
      if (showArrow) {
        const up = vNorm >= 0;
        entry.velArrowGroup.scale.set(1, Math.max(0.28, Math.abs(vNorm)) * (up ? 1 : -1), 1);
        entry.velMat.color.set(up ? 0x0f9d78 : 0x0284c7);
        entry.velMat.emissive.set(up ? 0x085c45 : 0x035388);
      }

      // 4-Stroke Combustion Fluid & Spark Flash Visuals
      const chamberTop = DECK_live + 6;
      const chamberBot = cs.kin.crownY;
      const chamberH = Math.max(6, chamberTop - chamberBot);
      entry.gasMesh.visible = fullVisible && exp < 0.35;
      entry.gasMesh.scale.y = chamberH;
      entry.gasMesh.position.set(0, chamberBot + chamberH * 0.5, entry.meta.z_mm);

      if (cs.strokeIndex === 0) {
        // Power: incandescent orange-gold flame peaking right after TDC
        const f = cs.flameIntensity;
        entry.gasMat.color.setRGB(1.0, 0.38 + 0.35 * f, 0.08 + 0.12 * f);
        entry.gasMat.opacity = 0.16 + 0.42 * f;
        entry.flameCore.visible = fullVisible && exp < 0.35 && f > 0.08;
        entry.flameCore.position.y = chamberTop - Math.min(26, chamberH * 0.42);
        const sxy = 0.55 + 0.65 * f;
        entry.flameCore.scale.set(sxy, Math.max(0.35, chamberH / 55), sxy);
        entry.flameMat.opacity = 0.72 * f;
      } else if (cs.strokeIndex === 1) {
        // Exhaust: warm amber-slate plume
        entry.gasMat.color.setHex(0xd97736);
        entry.gasMat.opacity = 0.22;
        entry.flameCore.visible = false;
      } else if (cs.strokeIndex === 2) {
        // Intake: crisp sky-blue fresh air-fuel mist
        entry.gasMat.color.setHex(0x38bdf8);
        entry.gasMat.opacity = 0.24;
        entry.flameCore.visible = false;
      } else {
        // Compression: intensifying compressed azure-indigo charge
        const compFrac = Math.max(0, Math.min(1, (cs.psiDeg - 540) / 180));
        entry.gasMat.color.setHex(compFrac > 0.65 ? 0x6366f1 : 0x3b82f6);
        entry.gasMat.opacity = 0.18 + 0.26 * compFrac;
        entry.flameCore.visible = false;
      }

      // Spark Plug electric arc flash right near firing TDC (-12°..+10°)
      entry.sparkFlash.visible = cs.sparkActive && fullVisible && exp < 0.45;
      if (entry.sparkFlash.visible) {
        const distTdc = cs.psiDeg > 360 ? 720 - cs.psiDeg : cs.psiDeg;
        const glow = Math.max(0, 1 - distTdc / 12);
        entry.sparkFlashMat.opacity = 0.95 * glow;
        entry.sparkFlash.scale.setScalar(0.75 + 0.75 * glow);
      }

      // 32 Valves, Helical Springs & Roller Rocker Followers
      for (const v of entry.intakeValves) {
        v.mover.position.y = -cs.intakeLiftMm;
        v.spring.scale.y = Math.max(0.55, (32.0 - cs.intakeLiftMm) / 32.0);
        v.rockerPivot.rotation.z = entry.meta.bank_sign * (cs.intakeLiftMm / 10.2) * 0.22;
      }
      for (const v of entry.exhaustValves) {
        v.mover.position.y = -cs.exhaustLiftMm;
        v.spring.scale.y = Math.max(0.55, (32.0 - cs.exhaustLiftMm) / 32.0);
        v.rockerPivot.rotation.z = -entry.meta.bank_sign * (cs.exhaustLiftMm / 10.2) * 0.22;
      }

      // VQA-02 Compliant Valve Highlighting (rim outline + subtle halo ring only!)
      const hlThis = hlValves && hlValves.cylinder === id;
      for (const obj of entry.valveHighlightLines.intake) {
        obj.visible = Boolean(hlThis && hlValves.intake);
      }
      for (const obj of entry.valveHighlightLines.exhaust) {
        obj.visible = Boolean(hlThis && hlValves.exhaust);
      }
    }

    // 6. FEA 3D Stress & Thermal Vertex-Color Clouds (v2 Pass vs v1 Overload)
    const stressOn = Boolean(state.fea_stress_overlay);
    const thermalOn = Boolean(state.fea_thermal_overlay);
    const rev = state.fea_design_rev === 'v1' ? 'v1' : 'v2';
    if (stressOn || lastStressActive) {
      applyConrodStressVertexColors(stressOn, telemetry, state);
      lastStressActive = stressOn;
    }
    const thermalSig = `${thermalOn}|${rev}|${Math.round((state.rpm || 1000) / 250)}|${Math.round((state.load_pct ?? 100) / 10)}`;
    if (thermalSig !== lastThermalSig) {
      applyThermalVertexColors(thermalOn, state);
      lastThermalSig = thermalSig;
    }

    // 6B. Real 3D Section Clipping Plane Visual Frame
    const clipAxis = state.clipping_axis || 'off';
    const clipMm = clippingRatioToMm(clipAxis, state.clipping_ratio ?? 0.5);
    if (studio && studio.setClippingPlane) {
      studio.setClippingPlane(clipAxis, clipMm);
    }
    sectionPlaneHelper.visible = clipAxis !== 'off' && !state.clean_capture;
    if (sectionPlaneHelper.visible) {
      if (clipAxis === 'z') {
        sectionPlaneHelper.rotation.set(0, 0, 0);
        sectionPlaneHelper.position.set(0, 82, clipMm);
      } else if (clipAxis === 'x') {
        sectionPlaneHelper.rotation.set(0, PI / 2, 0);
        sectionPlaneHelper.position.set(clipMm, 82, 0);
      } else if (clipAxis === 'y') {
        sectionPlaneHelper.rotation.set(PI / 2, 0, 0);
        sectionPlaneHelper.position.set(0, clipMm, 0);
      }
    }

    // 6C. BVH Collision Proxy Capsules Live Kinematics Tracking
    const showBvh = Boolean(state.show_bvh_proxies);
    bvhProxyGroup.visible = showBvh;
    if (showBvh) {
      for (const tp of bvhProxies.throws) {
        tp.group.rotation.z = -(tp.angle_deg + (state.crank_angle_deg || 0)) * DEG2RAD;
      }
      for (let ci = 0; ci < bvhProxies.cyls.length; ci++) {
        const bp = bvhProxies.cyls[ci];
        const cs = telemetry.cylinders[ci];
        const id = bp.meta.id;
        bp.frame.visible = fullVisible || isoCyl === id || asmActive;
        const pistonExplode = isoCyl === id ? exp * 112 : exp * 28;
        const conrodExplode = isoCyl === id ? exp * 46 : exp * 10;
        bp.pCap.position.set(0, cs.kin.yPin + 5 + pistonExplode, bp.meta.z_mm);
        bp.rCap.position.set(cs.kin.pinLocalX, cs.kin.pinLocalY + conrodExplode, bp.meta.z_mm);
        bp.rCap.rotation.z = cs.kin.conrodAngleRad;
        bp.vInCap.position.y = DECK + 18 - cs.intakeLiftMm;
        bp.vExCap.position.y = DECK + 18 - cs.exhaustLiftMm;
      }
    }

    // 7. Generic Crank-Valvetrain Kinematic Skeleton Avatar Wireframe Layer
    const showSkel = Boolean(state.show_avatar_skeleton);
    skeletonGroup.visible = showSkel;
    if (showSkel) {
      let seg = 0;
      const writeSeg = (ax, ay, az, bx, by, bz, r, g, b) => {
        const i = seg * 6;
        skelPosArr[i] = ax;     skelPosArr[i + 1] = ay;     skelPosArr[i + 2] = az;
        skelPosArr[i + 3] = bx; skelPosArr[i + 4] = by;     skelPosArr[i + 5] = bz;
        skelColArr[i] = r;      skelColArr[i + 1] = g;      skelColArr[i + 2] = b;
        skelColArr[i + 3] = r;  skelColArr[i + 4] = g;      skelColArr[i + 5] = b;
        seg++;
      };

      // Crank centerline (jade green)
      writeSeg(0, 0, -250, 0, 0, 280, 0.06, 0.62, 0.47);

      // 4 Crank throws (emerald)
      for (let ti = 0; ti < ENGINE_PARAMS.throws.length; ti++) {
        const t = ENGINE_PARAMS.throws[ti];
        const phi = (t.angle_deg + (state.crank_angle_deg || 0)) * DEG2RAD;
        const px = R_live * Math.sin(phi);
        const py = R_live * Math.cos(phi);
        writeSeg(0, 0, t.z_center, px, py, t.z_center, 0.06, 0.72, 0.52);
        skelJoints.throws[ti].position.set(px, py, t.z_center);
      }

      // 8 Conrods & Piston vectors (cobalt blue -> orange crown)
      for (let ci = 0; ci < cylEntries.length; ci++) {
        const entry = cylEntries[ci];
        const cs = telemetry.cylinders[ci];
        const s = entry.meta.bank_sign;
        const pPin = bankToWorldXY(s, cs.kin.pinLocalX, cs.kin.pinLocalY);
        const pWrist = bankToWorldXY(s, 0, cs.kin.yPin);
        const pCrown = bankToWorldXY(s, 0, cs.kin.crownY);
        writeSeg(pPin.x, pPin.y, entry.meta.z_mm, pWrist.x, pWrist.y, entry.meta.z_mm, 0.02, 0.52, 0.78);
        skelJoints.wristPins[ci].position.set(pWrist.x, pWrist.y, entry.meta.z_mm);
        skelJoints.crowns[ci].position.set(pCrown.x, pCrown.y, entry.meta.z_mm);
      }

      // 4 Camshaft axis centerlines (violet)
      for (const cam of camshafts) {
        const wxy = bankToWorldXY(cam.bank_sign, cam.xLocal, cam.yLocal);
        writeSeg(wxy.x, wxy.y, -190, wxy.x, wxy.y, 245, 0.49, 0.23, 0.93);
      }

      // 32 Valve lift stems (sky blue intake / amber exhaust)
      for (const entry of cylEntries) {
        const cs = telemetry.cylinders[entry.meta.id - 1];
        const s = entry.meta.bank_sign;
        for (const dz of [-19, 19]) {
          // Intake stem
          const inTop = bankToWorldXY(s, -s * 24, DECK_live + 72 - cs.intakeLiftMm);
          const inHead = bankToWorldXY(s, -s * 16.5, DECK_live + 11.5 - cs.intakeLiftMm);
          writeSeg(inTop.x, inTop.y, entry.meta.z_mm + dz, inHead.x, inHead.y, entry.meta.z_mm + dz, 0.02, 0.58, 0.88);
          // Exhaust stem
          const exTop = bankToWorldXY(s, s * 24, DECK_live + 72 - cs.exhaustLiftMm);
          const exHead = bankToWorldXY(s, s * 16.5, DECK_live + 11.5 - cs.exhaustLiftMm);
          writeSeg(exTop.x, exTop.y, entry.meta.z_mm + dz, exHead.x, exHead.y, entry.meta.z_mm + dz, 0.92, 0.35, 0.05);
        }
      }

      skelGeo.attributes.position.needsUpdate = true;
      skelGeo.attributes.color.needsUpdate = true;
    }
  }

  return {
    engineRoot,
    crankSpin,
    cylEntries,
    anchors,
    draggableTargets,
    applyParametricDims,
    setSelectedPart,
    setFeaData,
    getFeaData: () => feaData,
    update,
  };
}
