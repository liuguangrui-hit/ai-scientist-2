// Meridian No. 7 — Precision Parametric 36-Part 3D Optical-Mechanical Assembly Builder
// Exact 1:1 part_id parity with ../parts.json (36 parts, 1200.0 g total mass)

import * as THREE from '../vendor/three.module.js';
import { mergeGeometries } from '../vendor/BufferGeometryUtils.js';
import {
  GLASS_ELEMENTS,
  IRIS_Z_LOCAL,
  PARTS_BY_ID,
  fNumberToApertureAngleDeg,
  fNumberToIrisRadiusMm,
  focusDistToAngleDeg,
  focusDistToHelicoidMm,
} from './parts_catalog.js';
import { createOpticalGlassMaterial, turboColor } from './materials.js';

export function sphereSag(R, r) {
  if (!isFinite(R) || Math.abs(R) > 50000) return 0;
  const rr = Math.min(r, Math.abs(R) - 0.1);
  return Math.sign(R) * (Math.abs(R) - Math.sqrt(R * R - rr * rr));
}

function buildLatheZ(rzPoints, segments = 72) {
  const pts2 = rzPoints.map(([r, z]) => new THREE.Vector2(Math.max(0.001, r), z));
  const geom = new THREE.LatheGeometry(pts2, segments);
  geom.rotateX(Math.PI / 2);
  geom.computeVertexNormals();
  return geom;
}

// Real 3D faceted pyramidal diamond knurling band around +Z
function buildDiamondKnurlGeometry(rBase, rPeak, zStart, zEnd, nCirc = 68, nRows = 6) {
  const positions = [];
  const uvs = [];
  const dz = (zEnd - zStart) / nRows;
  const dTheta = (Math.PI * 2) / nCirc;

  const pushTri = (a, b, c) => {
    positions.push(a[0], a[1], a[2], b[0], b[1], b[2], c[0], c[1], c[2]);
    uvs.push(0, 0, 1, 0, 0.5, 1);
  };

  for (let row = 0; row < nRows; row++) {
    const z0 = zStart + row * dz;
    const z1 = z0 + dz;
    const zm = 0.5 * (z0 + z1);
    const phase = (row % 2) * 0.5 * dTheta;

    for (let i = 0; i < nCirc; i++) {
      const t0 = i * dTheta + phase;
      const t1 = t0 + dTheta;
      const tm = 0.5 * (t0 + t1);

      const pTop = [Math.cos(tm) * rBase, Math.sin(tm) * rBase, z1];
      const pBot = [Math.cos(tm) * rBase, Math.sin(tm) * rBase, z0];
      const pL   = [Math.cos(t0) * rBase, Math.sin(t0) * rBase, zm];
      const pR   = [Math.cos(t1) * rBase, Math.sin(t1) * rBase, zm];
      const apex = [Math.cos(tm) * rPeak, Math.sin(tm) * rPeak, zm];

      pushTri(pBot, pR, apex);
      pushTri(pR, pTop, apex);
      pushTri(pTop, pL, apex);
      pushTri(pL, pBot, apex);
    }
  }

  const geom = new THREE.BufferGeometry();
  geom.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geom.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geom.computeVertexNormals();
  return geom;
}

// Real 3D Double-Start Trapezoidal Helicoid Thread (Tr54x12(P6))
function buildDoubleStartHelicoidThread(rRoot, rCrest, zStart, zEnd, leadMm = 12.0, turnsPerStart = 2.6, isInternal = false) {
  const parts = [];
  const segsPerTurn = 44;
  const totalSegs = Math.floor(turnsPerStart * segsPerTurn);
  const ridgeHalfW = 1.15;
  const tipHalfW = 0.62;
  const radialDir = isInternal ? -1 : 1;

  for (let start = 0; start < 2; start++) {
    const startAngle = start * Math.PI;
    const positions = [];
    const indices = [];

    for (let i = 0; i <= totalSegs; i++) {
      const frac = i / totalSegs;
      const theta = startAngle + frac * turnsPerStart * Math.PI * 2;
      const zCenter = zStart + 1.8 + frac * (zEnd - zStart - 3.6);
      const c = Math.cos(theta);
      const s = Math.sin(theta);

      const ring = [
        [c * rRoot,  s * rRoot,  zCenter - ridgeHalfW],
        [c * rCrest, s * rCrest, zCenter - tipHalfW],
        [c * rCrest, s * rCrest, zCenter + tipHalfW],
        [c * rRoot,  s * rRoot,  zCenter + ridgeHalfW],
      ];
      for (const p of ring) positions.push(p[0], p[1], p[2]);

      if (i < totalSegs) {
        const b0 = i * 4;
        const b1 = (i + 1) * 4;
        for (let k = 0; k < 3; k++) {
          if (radialDir > 0) {
            indices.push(b0 + k, b1 + k, b1 + k + 1, b0 + k, b1 + k + 1, b0 + k + 1);
          } else {
            indices.push(b0 + k, b1 + k + 1, b1 + k, b0 + k, b0 + k + 1, b1 + k + 1);
          }
        }
      }
    }

    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    g.setIndex(indices);
    g.computeVertexNormals();
    parts.push(g);
  }
  return mergeGeometries(parts, false);
}

// Curved Double-Gauss Spherical Glass Element + YZ Section-Cut Contour Lines
function buildCurvedLensElement(spec, glassMat, edgeMat, contourMat) {
  const rFrontMax = spec.semi;
  const rRearMax = spec.semiRear || spec.semi;
  const rRim = Math.max(rFrontMax, rRearMax);
  const steps = 28;
  const radialSegs = 72;

  const frontPts = [];
  for (let i = 0; i <= steps; i++) {
    const r = (i / steps) * rFrontMax;
    const z = spec.zFront - sphereSag(spec.rFront, r);
    frontPts.push(new THREE.Vector2(Math.max(0.001, r), z));
  }
  if (rFrontMax < rRim - 0.05) {
    frontPts.push(new THREE.Vector2(rRim, frontPts[frontPts.length - 1].y));
  }

  const rearPts = [];
  if (rRearMax < rRim - 0.05) {
    rearPts.push(new THREE.Vector2(rRim, spec.zRear - sphereSag(spec.rRear, rRearMax)));
  }
  for (let i = steps; i >= 0; i--) {
    const r = (i / steps) * rRearMax;
    const z = spec.zRear - sphereSag(spec.rRear, r);
    rearPts.push(new THREE.Vector2(Math.max(0.001, r), z));
  }

  const frontGeom = new THREE.LatheGeometry(frontPts, radialSegs);
  frontGeom.rotateX(Math.PI / 2);
  frontGeom.computeVertexNormals();

  const rearGeom = new THREE.LatheGeometry(rearPts, radialSegs);
  rearGeom.rotateX(Math.PI / 2);
  rearGeom.computeVertexNormals();

  const zFrontEdge = frontPts[frontPts.length - 1].y;
  const zRearEdge = rearPts[0].y;
  const rimGeom = new THREE.LatheGeometry([
    new THREE.Vector2(rRim, zRearEdge),
    new THREE.Vector2(rRim, zFrontEdge),
  ], radialSegs);
  rimGeom.rotateX(Math.PI / 2);
  rimGeom.computeVertexNormals();

  const group = new THREE.Group();
  const frontMesh = new THREE.Mesh(frontGeom, glassMat);
  const rearMesh = new THREE.Mesh(rearGeom, glassMat);
  const rimMesh = new THREE.Mesh(rimGeom, edgeMat);
  frontMesh.renderOrder = 3;
  rearMesh.renderOrder = 3;
  group.add(frontMesh, rearMesh, rimMesh);

  // Blueprint-sharp YZ cross-section profile visible during Section Cut
  const contourPts = [];
  for (const sgn of [1, -1]) {
    const loop = [];
    for (let i = 0; i <= steps; i++) {
      const r = (i / steps) * rFrontMax;
      loop.push(new THREE.Vector3(-0.08, sgn * r, spec.zFront - sphereSag(spec.rFront, r)));
    }
    if (rFrontMax < rRim - 0.05) {
      loop.push(new THREE.Vector3(-0.08, sgn * rRim, zFrontEdge));
    }
    loop.push(new THREE.Vector3(-0.08, sgn * rRim, zRearEdge));
    for (let i = steps; i >= 0; i--) {
      const r = (i / steps) * rRearMax;
      loop.push(new THREE.Vector3(-0.08, sgn * r, spec.zRear - sphereSag(spec.rRear, r)));
    }
    for (let i = 0; i < loop.length - 1; i++) {
      contourPts.push(loop[i], loop[i + 1]);
    }
  }
  const contourLines = new THREE.LineSegments(
    new THREE.BufferGeometry().setFromPoints(contourPts),
    contourMat
  );
  contourLines.visible = false;
  contourLines.userData.isSectionContour = true;
  group.add(contourLines);

  return { group, contourLines };
}

// Curved Crescent Blued-Steel Iris Blade (exact planar cam kinematics!)
export const IRIS_PIVOT_R = 20.6;
const IRIS_OUTER_R = 22.6;
const IRIS_INNER_R = 16.0;

export function buildCrescentIrisBladeGeometry() {
  const shape = new THREE.Shape();
  const outerSegs = 22;
  const innerSegs = 22;
  const aStart = -0.14;
  const aEnd = 1.48;

  for (let i = 0; i <= outerSegs; i++) {
    const a = aStart + (aEnd - aStart) * (i / outerSegs);
    const x = Math.cos(a) * IRIS_OUTER_R - IRIS_PIVOT_R;
    const y = Math.sin(a) * IRIS_OUTER_R;
    if (i === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  }
  const aTip = aEnd + 0.04;
  const rMidTip = 0.5 * (IRIS_OUTER_R + IRIS_INNER_R) - 0.4;
  shape.quadraticCurveTo(
    Math.cos(aTip) * rMidTip - IRIS_PIVOT_R,
    Math.sin(aTip) * rMidTip,
    Math.cos(aEnd - 0.03) * IRIS_INNER_R - IRIS_PIVOT_R,
    Math.sin(aEnd - 0.03) * IRIS_INNER_R
  );
  for (let i = innerSegs; i >= 0; i--) {
    const a = (aStart + 0.04) + (aEnd - 0.07 - aStart) * (i / innerSegs);
    const x = Math.cos(a) * IRIS_INNER_R - IRIS_PIVOT_R;
    const y = Math.sin(a) * IRIS_INNER_R;
    shape.lineTo(x, y);
  }
  shape.quadraticCurveTo(-1.8, -1.6, Math.cos(aStart) * IRIS_OUTER_R - IRIS_PIVOT_R, Math.sin(aStart) * IRIS_OUTER_R);
  shape.closePath();

  const extrude = new THREE.ExtrudeGeometry(shape, {
    depth: 0.14,
    bevelEnabled: true,
    bevelThickness: 0.02,
    bevelSize: 0.02,
    bevelSegments: 1,
    curveSegments: 16,
  });
  extrude.translate(0, 0, -0.07);
  extrude.computeVertexNormals();
  return extrude;
}

function bladeInnerRadiusAtPhi(phi) {
  const cPhi = Math.cos(phi);
  const sPhi = Math.sin(phi);
  let minR = Infinity;
  const aStart = -0.10;
  const aEnd = 1.44;
  for (let i = 0; i <= 24; i++) {
    const a = aStart + (aEnd - aStart) * (i / 24);
    const lx = Math.cos(a) * IRIS_INNER_R - IRIS_PIVOT_R;
    const ly = Math.sin(a) * IRIS_INNER_R;
    const wx = IRIS_PIVOT_R + lx * cPhi - ly * sPhi;
    const wy = lx * sPhi + ly * cPhi;
    const r = Math.hypot(wx, wy);
    if (r < minR) minR = r;
  }
  return minR;
}

export function solveBladePhiForRadius(targetRadiusMm) {
  let lo = 0.0;
  let hi = 0.88;
  for (let iter = 0; iter < 18; iter++) {
    const mid = 0.5 * (lo + hi);
    if (bladeInnerRadiusAtPhi(mid) > targetRadiusMm) lo = mid;
    else hi = mid;
  }
  return 0.5 * (lo + hi);
}

function buildAlignedCylinderDecal(radius, zStart, zEnd, material) {
  const height = zEnd - zStart;
  const geom = new THREE.CylinderGeometry(radius, radius, height, 96, 1, true);
  geom.rotateX(Math.PI / 2);
  geom.rotateZ(Math.PI / 2);
  geom.translate(0, 0, 0.5 * (zStart + zEnd));
  const mesh = new THREE.Mesh(geom, material);
  mesh.renderOrder = 2;
  return mesh;
}

export function buildMeridianLensAssembly(materials, clipPlanes) {
  const rootGroup = new THREE.Group();
  rootGroup.name = 'meridian_lens_root';
  rootGroup.position.set(0, 0, -34.0);

  const partGroups = {};
  const partMetaMeshes = {};
  const sectionContours = [];
  const irisBladePivots = [];

  const opticalCellMover = new THREE.Group();
  opticalCellMover.name = 'optical_cell_helicoid_mover';
  rootGroup.add(opticalCellMover);

  function registerPart(id, parentGroup, meshes, basePos = new THREE.Vector3()) {
    const grp = new THREE.Group();
    grp.name = id;
    grp.position.copy(basePos);
    grp.userData.partId = id;
    grp.userData.basePos = basePos.clone();
    grp.userData.manualZOffset = 0;

    const meshList = [];
    for (const obj of meshes) {
      grp.add(obj);
      obj.traverse((child) => {
        if (child.isMesh) {
          child.userData.partId = id;
          child.castShadow = !child.material?.transparent;
          child.receiveShadow = true;
          meshList.push(child);
        }
      });
    }
    parentGroup.add(grp);
    partGroups[id] = grp;
    partMetaMeshes[id] = meshList;
    return grp;
  }

  // 1. bayonet_mount_flange_316l (316L SS 3-lug mount + crimson mounting jewel)
  {
    const flangeMain = buildLatheZ([
      [21.0, -5.5], [27.5, -5.5], [27.5, -1.8], [31.0, -1.4],
      [31.0, 4.5],  [26.5, 4.5],  [26.5, 1.5],  [21.0, 1.5], [21.0, -5.5],
    ], 72);
    const meshes = [new THREE.Mesh(flangeMain, materials.stainless316L)];

    for (let i = 0; i < 3; i++) {
      const a0 = (i * 120 - 22) * (Math.PI / 180);
      const lugShape = new THREE.Shape();
      const span = 44 * (Math.PI / 180);
      lugShape.absarc(0, 0, 29.8, a0, a0 + span, false);
      lugShape.absarc(0, 0, 26.8, a0 + span, a0, true);
      lugShape.closePath();
      const lugG = new THREE.ExtrudeGeometry(lugShape, {
        depth: 1.9, bevelEnabled: true, bevelThickness: 0.18, bevelSize: 0.16, bevelSegments: 1, curveSegments: 14,
      });
      lugG.translate(0, 0, -5.4);
      meshes.push(new THREE.Mesh(lugG, materials.stainless316L));
    }

    const jewel = new THREE.Mesh(new THREE.SphereGeometry(1.15, 16, 12), materials.redMountJewel);
    jewel.position.set(0, 31.1, 1.8);
    jewel.scale.set(1, 0.55, 1);
    meshes.push(jewel);

    registerPart('bayonet_mount_flange_316l', rootGroup, meshes);
  }

  // 2. fastener_kit_m16_m2 (6x M1.6x4 flange screws + 12x M2.0x6 structural screws)
  {
    const screws = [];
    for (let i = 0; i < 6; i++) {
      const a = (i * 60 + 15) * (Math.PI / 180);
      const s = new THREE.CylinderGeometry(1.1, 1.1, 1.0, 12);
      s.rotateX(Math.PI / 2);
      s.translate(Math.cos(a) * 28.9, Math.sin(a) * 28.9, -1.45);
      screws.push(s);
    }
    for (let i = 0; i < 6; i++) {
      const a = (i * 60 + 30) * (Math.PI / 180);
      const s = new THREE.CylinderGeometry(0.95, 0.95, 1.8, 10);
      s.rotateZ(a - Math.PI / 2);
      s.translate(Math.cos(a) * 32.6, Math.sin(a) * 32.6, 11.2);
      screws.push(s);
    }
    for (let i = 0; i < 6; i++) {
      const a = (i * 60) * (Math.PI / 180);
      const s = new THREE.CylinderGeometry(0.85, 0.85, 1.4, 10);
      s.rotateZ(a - Math.PI / 2);
      s.translate(Math.cos(a) * 31.2, Math.sin(a) * 31.2, 53.6);
      screws.push(s);
    }
    registerPart('fastener_kit_m16_m2', rootGroup, [
      new THREE.Mesh(mergeGeometries(screws, false), materials.hardenedSteel),
    ]);
  }

  // 3. invar36_athermal_spacer (Rear Brass Housing + Re-entrant Invar-36 Compensation Sleeve + Mid Barrel Core)
  {
    const rearBrass = buildLatheZ([
      [28.5, 4.5],  [32.2, 4.5],  [33.0, 5.4], [33.0, 17.4],
      [32.2, 18.0], [28.8, 18.0], [28.8, 14.0], [28.5, 14.0], [28.5, 4.5],
    ], 72);
    const invarSleeve = buildLatheZ([
      [24.2, 5.5],  [28.35, 5.5], [28.35, 17.8], [26.8, 17.8],
      [26.8, 15.8], [24.2, 15.8], [24.2, 5.5],
    ], 72);
    const invarRib = buildLatheZ([
      [28.25, 9.8], [28.7, 10.1], [28.7, 13.0], [28.25, 13.3], [28.25, 9.8],
    ], 72);
    const midCore = buildLatheZ([
      [30.8, 29.6], [33.2, 29.6], [33.2, 53.8], [30.8, 53.8], [30.8, 29.6],
    ], 76);

    registerPart('invar36_athermal_spacer', rootGroup, [
      new THREE.Mesh(rearBrass, materials.satinBrass),
      new THREE.Mesh(invarSleeve, materials.invar36),
      new THREE.Mesh(invarRib, materials.invar36),
      new THREE.Mesh(midCore, materials.satinBrass),
    ]);
  }

  // 4. aperture_ring_knurled_brass (3D Diamond Knurling + Engraved f/1.4..f/16 + Internal Actuator Fork)
  {
    const body = buildLatheZ([
      [30.5, 18.0], [34.4, 18.0], [35.0, 18.6], [35.0, 29.4],
      [34.4, 30.0], [30.5, 30.0], [30.5, 18.0],
    ], 80);
    const knurl = buildDiamondKnurlGeometry(34.95, 35.72, 18.7, 23.3, 68, 4);
    const decal = buildAlignedCylinderDecal(35.20, 23.8, 29.6, materials.apertureScaleDecal);
    const forkGeom = new THREE.BoxGeometry(2.6, 4.2, 22.0);
    forkGeom.translate(0, 27.6, 33.5);

    registerPart('aperture_ring_knurled_brass', rootGroup, [
      new THREE.Mesh(body, materials.satinBrass),
      new THREE.Mesh(knurl, materials.knurledBrass),
      decal,
      new THREE.Mesh(forkGeom, materials.helicoidBrass),
    ]);
  }

  // 5. leather_crimp_bezels (Front & Rear Brass Crimp Bezels + Engraved DoF & Vermilion Witness Collar)
  {
    const rearCrimp = buildLatheZ([
      [33.2, 29.8], [34.85, 29.8], [34.95, 30.3], [34.95, 31.1], [34.42, 31.4], [33.2, 31.4], [33.2, 29.8],
    ], 80);
    const frontCrimpAndDof = buildLatheZ([
      [33.2, 51.4], [35.1, 51.7], [35.3, 52.1], [35.3, 54.4],
      [34.7, 54.6], [33.2, 54.6], [33.2, 51.4],
    ], 80);
    const dofDecal = buildAlignedCylinderDecal(35.50, 51.8, 54.4, materials.dofCollarDecal);
    const apWitness = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.55, 1.4), materials.redMountJewel);
    apWitness.position.set(0, 34.95, 30.5);

    registerPart('leather_crimp_bezels', rootGroup, [
      new THREE.Mesh(rearCrimp, materials.satinBrass),
      new THREE.Mesh(frontCrimpAndDof, materials.satinBrass),
      dofDecal,
      apWitness,
    ]);
  }

  // 6. pebbled_leather_grip (512x512 Voronoi Pebbled Calfskin + Physical Seam Groove)
  {
    const leatherGeom = buildLatheZ([
      [33.25, 30.9], [34.40, 31.15], [34.40, 51.75], [33.25, 52.0], [33.25, 30.9],
    ], 96);
    const seamAngle = (40 * Math.PI) / 180;
    const pos = leatherGeom.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const r = Math.hypot(x, y);
      if (r < 34.0) continue;
      let da = Math.atan2(y, x) - seamAngle;
      while (da > Math.PI) da -= Math.PI * 2;
      while (da < -Math.PI) da += Math.PI * 2;
      if (Math.abs(da) < 0.045) {
        const dip = 0.28 * Math.cos((da / 0.045) * (Math.PI / 2));
        const f = (r - dip) / r;
        pos.setXY(i, x * f, y * f);
      }
    }
    pos.needsUpdate = true;
    leatherGeom.computeVertexNormals();
    registerPart('pebbled_leather_grip', rootGroup, [new THREE.Mesh(leatherGeom, materials.calfskinLeather)]);
  }

  // 7. wax_linen_saddle_stitching (3D Dual-Row Wax-Linen Saddle Seam)
  {
    const seamAngle = (40 * Math.PI) / 180;
    const rowOffsets = [-0.042, 0.042];
    const stitches = [];
    const nStitches = 11;
    const z0 = 31.9;
    const z1 = 51.1;
    const dz = (z1 - z0) / nStitches;

    for (const dAng of rowOffsets) {
      const ang = seamAngle + dAng;
      const nx = Math.cos(ang);
      const ny = Math.sin(ang);
      const rStitch = 34.46;
      for (let i = 0; i < nStitches; i++) {
        const zc = z0 + (i + 0.5) * dz;
        const cap = new THREE.CapsuleGeometry(0.24, dz * 0.56, 4, 8);
        cap.rotateX(Math.PI / 2);
        cap.rotateY(dAng > 0 ? 0.14 : -0.14);
        cap.translate(nx * rStitch, ny * rStitch, zc);
        stitches.push(cap);
      }
    }
    registerPart('wax_linen_saddle_stitching', rootGroup, [
      new THREE.Mesh(mergeGeometries(stitches, false), materials.waxedLinenThread),
    ]);
  }

  // 8. focus_ring_knurled_brass (3D Diamond Knurling + Razor-Sharp Dual-Unit Scale)
  {
    const body = buildLatheZ([
      [31.2, 54.4], [35.3, 54.4], [36.0, 55.1], [36.0, 71.2],
      [35.2, 72.0], [32.4, 72.0], [32.4, 68.0], [31.2, 68.0], [31.2, 54.4],
    ], 88);
    const knurl = buildDiamondKnurlGeometry(35.95, 36.82, 62.6, 70.8, 76, 7);
    const focusDecal = buildAlignedCylinderDecal(36.22, 54.9, 62.1, materials.focusScaleDecal);

    registerPart('focus_ring_knurled_brass', rootGroup, [
      new THREE.Mesh(body, materials.satinBrass),
      new THREE.Mesh(knurl, materials.knurledBrass),
      focusDecal,
    ]);
  }

  // 9 & 10. helicoid_outer_sleeve & helicoid_inner_sleeve (Real 3D Double-Start Tr54x12(P6) Threads)
  {
    const outerSleeve = buildLatheZ([
      [27.8, 34.0], [30.7, 34.0], [30.7, 67.8], [27.8, 67.8], [27.8, 34.0],
    ], 72);
    const outerThreads = buildDoubleStartHelicoidThread(27.8, 26.85, 34.5, 67.0, 12.0, 2.7, true);
    registerPart('helicoid_outer_sleeve', rootGroup, [
      new THREE.Mesh(outerSleeve, materials.helicoidBrass),
      new THREE.Mesh(outerThreads, materials.helicoidBrass),
    ]);

    const innerSleeve = buildLatheZ([
      [24.6, 31.5], [26.6, 31.5], [26.6, 65.5], [24.6, 65.5], [24.6, 31.5],
    ], 72);
    const innerThreads = buildDoubleStartHelicoidThread(26.6, 27.65, 32.0, 64.5, 12.0, 2.7, false);
    registerPart('helicoid_inner_sleeve', opticalCellMover, [
      new THREE.Mesh(innerSleeve, materials.helicoidBrass),
      new THREE.Mesh(innerThreads, materials.helicoidBrass),
    ]);
  }

  // 11. linear_guide_keys (180-deg Opposed Hardened Steel Pair)
  {
    const k1 = new THREE.BoxGeometry(3.2, 2.8, 32.0);
    k1.translate(0, 27.8, 46.5);
    const k2 = new THREE.BoxGeometry(3.2, 2.8, 32.0);
    k2.translate(0, -27.8, 46.5);
    registerPart('linear_guide_keys', rootGroup, [
      new THREE.Mesh(mergeGeometries([k1, k2], false), materials.hardenedSteel),
    ]);
  }

  // 12. optical_cell_baffle_tube (Matte Black Anodized V-Groove Threaded Optical Cell)
  {
    const tube = buildLatheZ([
      [18.8, 12.4], [24.5, 12.4], [24.5, 74.2], [22.4, 74.2],
      [22.4, 66.2], [20.2, 65.4], [20.2, 54.0], [23.0, 52.8],
      [23.0, 40.5], [18.4, 39.2], [18.4, 30.2], [19.2, 29.2],
      [19.2, 12.4], [18.8, 12.4],
    ], 72);
    const baffles = [];
    for (let z = 14.5; z <= 27.5; z += 2.2) {
      baffles.push(buildLatheZ([[18.5, z], [19.2, z + 0.6], [19.2, z + 1.2], [18.5, z]], 64));
    }
    for (let z = 67.5; z <= 73.2; z += 1.6) {
      baffles.push(buildLatheZ([[22.1, z], [22.5, z + 0.5], [22.5, z + 1.0], [22.1, z]], 64));
    }
    registerPart('optical_cell_baffle_tube', opticalCellMover, [
      new THREE.Mesh(tube, materials.matteOpticalBlack),
      new THREE.Mesh(mergeGeometries(baffles, false), materials.matteOpticalBlack),
    ]);
  }

  // 13. optical_spacer_g1_g2 (Precision Ground Airspace Spacer between L1 & L2)
  {
    const spacer = buildLatheZ([
      [19.6, 62.6], [22.2, 62.6], [22.2, 66.4], [20.4, 66.4], [19.6, 65.4], [19.6, 62.6],
    ], 72);
    registerPart('optical_spacer_g1_g2', opticalCellMover, [
      new THREE.Mesh(spacer, materials.matteOpticalBlack),
    ]);
  }

  // 14. rear_retaining_ring (Rear Threaded Retaining Ring + G4-G5 Stepped Spacer)
  {
    const rearRet = buildLatheZ([
      [16.8, 11.0], [19.3, 11.0], [19.3, 13.4], [17.4, 13.4], [16.8, 12.4], [16.8, 11.0],
    ], 64);
    const rearSpacer = buildLatheZ([
      [18.2, 18.8], [19.1, 18.8], [19.1, 22.8], [18.2, 22.8], [18.2, 18.8],
    ], 64);
    registerPart('rear_retaining_ring', opticalCellMover, [
      new THREE.Mesh(rearRet, materials.matteOpticalBlack),
      new THREE.Mesh(rearSpacer, materials.matteOpticalBlack),
    ]);
  }

  // 15. front_brass_bezel (Satin Turned Brass + Internal Matte Black M58x0.75 Filter Threads)
  {
    const outerBezel = buildLatheZ([
      [28.5, 72.0], [32.8, 72.0], [33.4, 72.7], [33.4, 81.2],
      [32.5, 82.0], [29.5, 82.0], [29.0, 81.4], [29.0, 75.0],
      [28.5, 74.5], [28.5, 72.0],
    ], 80);
    const filterThreads = [];
    for (let z = 75.8; z <= 81.0; z += 0.85) {
      filterThreads.push(buildLatheZ([
        [28.45, z], [29.05, z + 0.3], [29.05, z + 0.65], [28.45, z],
      ], 72));
    }
    registerPart('front_brass_bezel', opticalCellMover, [
      new THREE.Mesh(outerBezel, materials.satinBrass),
      new THREE.Mesh(mergeGeometries(filterThreads, false), materials.matteOpticalBlack),
    ]);
  }

  // 16. engraved_front_nameplate (Zero-Z-Fighting High-DPI Annular Nameplate Ring)
  {
    const backing = buildLatheZ([
      [22.4, 74.2], [28.7, 74.2], [28.7, 75.5], [22.4, 75.5], [22.4, 74.2],
    ], 72);
    const faceGeom = new THREE.RingGeometry(22.5, 28.65, 96, 2);
    const pos = faceGeom.attributes.position;
    const uv = faceGeom.attributes.uv;
    for (let i = 0; i < pos.count; i++) {
      uv.setXY(i, 0.5 + pos.getX(i) / (28.65 * 2.02), 0.5 + pos.getY(i) / (28.65 * 2.02));
    }
    uv.needsUpdate = true;
    faceGeom.translate(0, 0, 75.74);

    registerPart('engraved_front_nameplate', opticalCellMover, [
      new THREE.Mesh(backing, materials.matteOpticalBlack),
      new THREE.Mesh(faceGeom, materials.frontNameplate),
    ]);
  }

  // 17. front_retaining_ring (Blackened Brass Threaded Retainer + Spanner Notches)
  {
    const retainer = buildLatheZ([
      [20.8, 72.2], [22.6, 72.2], [22.6, 74.6], [21.2, 74.6], [20.8, 73.6], [20.8, 72.2],
    ], 72);
    const notch1 = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.7, 0.6), materials.stainless316L);
    notch1.position.set(21.7, 0, 74.55);
    const notch2 = notch1.clone();
    notch2.position.set(-21.7, 0, 74.55);

    registerPart('front_retaining_ring', opticalCellMover, [
      new THREE.Mesh(retainer, materials.matteOpticalBlack),
      notch1,
      notch2,
    ]);
  }

  // 18, 19, 20. iris_pivot_ring, iris_cam_plate, iris_drive_pins
  {
    const pivotPlate = buildLatheZ([
      [16.8, IRIS_Z_LOCAL - 1.35], [23.1, IRIS_Z_LOCAL - 1.35],
      [23.1, IRIS_Z_LOCAL - 0.85], [16.8, IRIS_Z_LOCAL - 0.85], [16.8, IRIS_Z_LOCAL - 1.35],
    ], 72);
    registerPart('iris_pivot_ring', opticalCellMover, [new THREE.Mesh(pivotPlate, materials.bluedSteelIris)]);

    const camRing = buildLatheZ([
      [17.2, IRIS_Z_LOCAL + 0.95], [23.1, IRIS_Z_LOCAL + 0.95],
      [23.1, IRIS_Z_LOCAL + 1.55], [17.2, IRIS_Z_LOCAL + 1.55], [17.2, IRIS_Z_LOCAL + 0.95],
    ], 72);
    const camExtras = [new THREE.Mesh(camRing, materials.bluedSteelIris)];
    for (let i = 0; i < 9; i++) {
      const a = (i * 40 + 18) * (Math.PI / 180);
      const slot = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.9, 0.65), materials.helicoidBrass);
      slot.position.set(Math.cos(a) * 19.9, Math.sin(a) * 19.9, IRIS_Z_LOCAL + 1.30);
      slot.rotation.z = a + 0.42;
      camExtras.push(slot);
    }
    registerPart('iris_cam_plate', opticalCellMover, camExtras);

    const pins = [];
    for (let i = 0; i < 9; i++) {
      const a = (i * 40 * Math.PI) / 180;
      const p1 = new THREE.CylinderGeometry(0.55, 0.55, 2.2, 10);
      p1.rotateX(Math.PI / 2);
      p1.translate(Math.cos(a) * IRIS_PIVOT_R, Math.sin(a) * IRIS_PIVOT_R, IRIS_Z_LOCAL - 0.15);
      pins.push(p1);

      const a2 = a + 0.22;
      const p2 = new THREE.CylinderGeometry(0.45, 0.45, 1.4, 10);
      p2.rotateX(Math.PI / 2);
      p2.translate(Math.cos(a2) * 19.8, Math.sin(a2) * 19.8, IRIS_Z_LOCAL + 0.72);
      pins.push(p2);
    }
    registerPart('iris_drive_pins', opticalCellMover, [
      new THREE.Mesh(mergeGeometries(pins, false), materials.stainless316L),
    ]);
  }

  // 21..29. iris_blade_0 .. iris_blade_8 (9 Micro-Stepped Curved Blued-Steel Blades!)
  {
    const bladeGeom = buildCrescentIrisBladeGeometry();
    for (let i = 0; i < 9; i++) {
      const id = `iris_blade_${i}`;
      const angle = (i * 40 * Math.PI) / 180;
      const zPlane = IRIS_Z_LOCAL + (i - 4) * 0.19;

      const pivotNode = new THREE.Group();
      pivotNode.position.set(Math.cos(angle) * IRIS_PIVOT_R, Math.sin(angle) * IRIS_PIVOT_R, zPlane);
      pivotNode.rotation.z = angle;

      const bladeMesh = new THREE.Mesh(bladeGeom, materials.bluedSteelIris);
      pivotNode.add(bladeMesh);

      irisBladePivots.push({ pivotNode, baseAngle: angle, index: i });
      registerPart(id, opticalCellMover, [pivotNode]);
    }
  }

  // 30..36. Seven Real Curved Double-Gauss Glass Elements (L1..L7)
  {
    for (const gSpec of GLASS_ELEMENTS) {
      const glassMat = createOpticalGlassMaterial(gSpec, clipPlanes);
      const { group, contourLines } = buildCurvedLensElement(
        gSpec,
        glassMat,
        materials.groundGlassEdge,
        materials.sectionGlassContour
      );
      sectionContours.push(contourLines);
      registerPart(gSpec.id, opticalCellMover, [group]);
    }
  }

  // =========================================================================
  // FEA THERMAL & CANTILEVER BENDING OVERLAY SYSTEM
  // =========================================================================
  const originalMaterials = new Map();
  const feaMaterials = new Map();

  for (const meshes of Object.values(partMetaMeshes)) {
    for (const m of meshes) originalMaterials.set(m, m.material);
  }

  let externalFeaData = null;

  function computeFeaMetric(mode, partId, meshIndex = 0) {
    if (externalFeaData && externalFeaData.modes && externalFeaData.modes[mode]) {
      const mData = externalFeaData.modes[mode];
      if (mData.part_values && typeof mData.part_values[partId] === 'number') {
        return mData.part_values[partId];
      }
    }
    const p = PARTS_BY_ID[partId];
    if (!p) return 0.25;
    const zMid = 0.5 * (p.zRange[0] + p.zRange[1]);

    if (mode === 'thermal_50c') {
      // Distinct contrast inside invar36_athermal_spacer: Invar-36 sleeve meshes (idx 1,2) stay cool cobalt-blue (0.06)
      // while outer C36000 brass barrel meshes (idx 0,3) glow hot orange-amber (0.78..0.88)!
      if (partId === 'invar36_athermal_spacer') return (meshIndex === 1 || meshIndex === 2) ? 0.06 : 0.80;
      if (partId === 'bayonet_mount_flange_316l') return 0.42;
      if (p.group === 'optical_glass') return 0.28 + 0.08 * (zMid / 80);
      if (p.group === 'iris_diaphragm') return 0.44;
      if (partId === 'pebbled_leather_grip' || partId === 'wax_linen_saddle_stitching') return 0.56;
      return Math.min(0.98, 0.68 + 0.28 * (zMid / 82));
    }
    if (mode === 'thermal_neg10c') {
      if (partId === 'invar36_athermal_spacer') return (meshIndex === 1 || meshIndex === 2) ? 0.05 : 0.68;
      if (partId === 'bayonet_mount_flange_316l') return 0.36;
      if (p.group === 'optical_glass') return 0.24 + 0.06 * (zMid / 80);
      if (p.group === 'iris_diaphragm') return 0.38;
      return Math.min(0.90, 0.54 + 0.32 * (zMid / 82));
    }
    if (mode === 'bending_1_2kg') {
      if (partId === 'bayonet_mount_flange_316l') return 0.96;
      if (partId === 'fastener_kit_m16_m2') return 0.90;
      if (partId === 'invar36_athermal_spacer') return (meshIndex === 0) ? 0.84 : 0.62;
      if (partId === 'aperture_ring_knurled_brass') return 0.58;
      if (partId === 'helicoid_outer_sleeve' || partId === 'helicoid_inner_sleeve') return 0.44;
      if (partId === 'focus_ring_knurled_brass') return 0.26;
      if (p.group === 'optical_glass') return 0.12;
      return 0.18;
    }
    return 0.0;
  }

  function applyFeaOverlay(mode) {
    for (const [partId, meshes] of Object.entries(partMetaMeshes)) {
      const isGlass = PARTS_BY_ID[partId]?.group === 'optical_glass';
      meshes.forEach((m, idx) => {
        const orig = originalMaterials.get(m);
        if (mode === 'off') {
          m.material = orig;
          return;
        }
        if (orig === materials.apertureScaleDecal || orig === materials.focusScaleDecal || orig === materials.dofCollarDecal) {
          m.material = orig;
          return;
        }
        const key = `${mode}:${partId}:${idx}:${isGlass ? 'g' : 's'}`;
        let fMat = feaMaterials.get(key);
        if (!fMat) {
          const val = computeFeaMetric(mode, partId, idx);
          const col = turboColor(val);
          fMat = new THREE.MeshStandardMaterial({
            color: col,
            emissive: col.clone().multiplyScalar(0.46),
            roughness: isGlass ? 0.22 : 0.48,
            metalness: 0.04,
            envMapIntensity: 0.32,
            transparent: isGlass,
            opacity: isGlass ? 0.42 : 1.0,
            side: THREE.DoubleSide,
            clippingPlanes: clipPlanes,
          });
          feaMaterials.set(key, fMat);
        }
        m.material = fMat;
      });
    }
  }

  // Kinematic Pose Updater
  function updateKinematics(state) {
    const focusDeg = focusDistToAngleDeg(state.focusDistanceM);
    const focusRad = (focusDeg * Math.PI) / 180;
    const heliMm = focusDistToHelicoidMm(state.focusDistanceM);

    const apertureDeg = fNumberToApertureAngleDeg(state.fNumber);
    const apertureRad = (apertureDeg * Math.PI) / 180;
    const irisRadiusMm = fNumberToIrisRadiusMm(state.fNumber);
    const bladePhi = solveBladePhiForRadius(irisRadiusMm);

    const ex = state.explodedRatio || 0;

    partGroups.focus_ring_knurled_brass.rotation.z = -focusRad;
    partGroups.helicoid_outer_sleeve.rotation.z = -focusRad;
    opticalCellMover.position.z = heliMm;

    partGroups.aperture_ring_knurled_brass.rotation.z = -apertureRad;
    partGroups.iris_cam_plate.rotation.z = -apertureRad * 0.45;

    for (const bp of irisBladePivots) {
      bp.pivotNode.rotation.z = bp.baseAngle + bladePhi;
    }

    for (const [id, grp] of Object.entries(partGroups)) {
      const spec = PARTS_BY_ID[id];
      const base = grp.userData.basePos;
      const off = spec ? spec.explodeOffset : { x: 0, y: 0, z: 0 };
      const manualZ = grp.userData.manualZOffset || 0;
      grp.position.set(
        base.x + off.x * ex,
        base.y + off.y * ex,
        base.z + off.z * ex + manualZ
      );
    }

    for (const line of sectionContours) {
      line.visible = Boolean(state.sectionCut);
    }

    return { focusDeg, focusRad, heliMm, apertureDeg, apertureRad, irisRadiusMm, bladePhi };
  }

  function resetManualOffsets() {
    for (const grp of Object.values(partGroups)) {
      grp.userData.manualZOffset = 0;
    }
  }

  function setExternalFeaData(data) {
    externalFeaData = data;
    feaMaterials.clear();
  }

  return {
    rootGroup,
    opticalCellMover,
    partGroups,
    partMetaMeshes,
    irisBladePivots,
    updateKinematics,
    applyFeaOverlay,
    resetManualOffsets,
    setExternalFeaData,
  };
}
