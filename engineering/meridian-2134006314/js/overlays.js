// Universal Opto-Mechanical Avatar Skeleton, 35mm Sensor Plane Reticle,
// VQA-02 Strict Edge/Rim Selection Highlighter, and Explode Refractive-Index Callouts

import * as THREE from '../vendor/three.module.js';
import {
  GLASS_ELEMENTS,
  IRIS_Z_LOCAL,
  PARTS_BY_ID,
  SENSOR_HEIGHT_MM,
  SENSOR_WIDTH_MM,
  SENSOR_Z_MM,
  focusDistToAngleDeg,
  focusDistToHelicoidMm,
} from './parts_catalog.js';

// =========================================================================
// 1. UNIVERSAL OPTO-MECHANICAL AVATAR SKELETON & 35mm FULL-FRAME SENSOR PLANE
// =========================================================================
export class OptoMechanicalSkeleton {
  constructor(lensRootGroup) {
    this.lensRoot = lensRootGroup;

    // 35mm Full-Frame Sensor Plane (visible whenever rays OR skeleton are enabled!)
    this.sensorGroup = new THREE.Group();
    this.sensorGroup.name = 'full_frame_sensor_plane';
    this.sensorGroup.position.set(0, 0, SENSOR_Z_MM);

    const w = SENSOR_WIDTH_MM;
    const h = SENSOR_HEIGHT_MM;

    // Translucent silicon sensor die surface
    const dieMat = new THREE.MeshBasicMaterial({
      color: 0x0ea5e9,
      transparent: true,
      opacity: 0.11,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const dieMesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), dieMat);
    dieMesh.renderOrder = 1;
    this.sensorGroup.add(dieMesh);

    // Crisp outer 36x24 mm reticle border + rule-of-thirds + crosshair
    const framePts = [
      // Outer 36x24 mm box
      new THREE.Vector3(-w / 2, -h / 2, 0), new THREE.Vector3(w / 2, -h / 2, 0),
      new THREE.Vector3(w / 2, -h / 2, 0),  new THREE.Vector3(w / 2, h / 2, 0),
      new THREE.Vector3(w / 2, h / 2, 0),   new THREE.Vector3(-w / 2, h / 2, 0),
      new THREE.Vector3(-w / 2, h / 2, 0),  new THREE.Vector3(-w / 2, -h / 2, 0),
      // Crosshair
      new THREE.Vector3(-w / 2 - 4, 0, 0),  new THREE.Vector3(w / 2 + 4, 0, 0),
      new THREE.Vector3(0, -h / 2 - 4, 0),  new THREE.Vector3(0, h / 2 + 4, 0),
    ];
    const frameGeom = new THREE.BufferGeometry().setFromPoints(framePts);
    const frameLine = new THREE.LineSegments(
      frameGeom,
      new THREE.LineBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.78 })
    );
    this.sensorGroup.add(frameLine);

    // 43.27 mm Full-Frame Image Circle ring
    const icPts = [];
    const rIC = 21.635;
    for (let i = 0; i <= 72; i++) {
      const a = (i / 72) * Math.PI * 2;
      icPts.push(new THREE.Vector3(Math.cos(a) * rIC, Math.sin(a) * rIC, 0));
    }
    const icLoop = new THREE.Line(
      new THREE.BufferGeometry().setFromPoints(icPts),
      new THREE.LineBasicMaterial({ color: 0xd4a957, transparent: true, opacity: 0.52 })
    );
    this.sensorGroup.add(icLoop);

    this.lensRoot.add(this.sensorGroup);

    // Full Opto-Mechanical Avatar Skeleton (toggled via Skeleton mode)
    this.skeletonGroup = new THREE.Group();
    this.skeletonGroup.name = 'opto_mechanical_skeleton';
    this.skeletonGroup.visible = false;
    this.lensRoot.add(this.skeletonGroup);

    // Optical axis centerline from z = -54 to +112 mm
    const axisGeom = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(0, 0, -54),
      new THREE.Vector3(0, 0, 112),
    ]);
    const axisLine = new THREE.Line(
      axisGeom,
      new THREE.LineDashedMaterial({ color: 0xf7c95c, dashSize: 3.5, gapSize: 2.2, transparent: true, opacity: 0.9 })
    );
    axisLine.computeLineDistances();
    this.skeletonGroup.add(axisLine);

    // Principal Planes H (front nodal/principal ~ z=+56) & H' (rear principal ~ z=+6, 50 mm ahead of sensor -44)
    this.hPlaneGroup = new THREE.Group();
    this.skeletonGroup.add(this.hPlaneGroup);
    const makePrincipalRing = (zPos, colorHex) => {
      const pts = [];
      for (let i = 0; i <= 64; i++) {
        const a = (i / 64) * Math.PI * 2;
        pts.push(new THREE.Vector3(Math.cos(a) * 38.5, Math.sin(a) * 38.5, zPos));
      }
      const line = new THREE.Line(
        new THREE.BufferGeometry().setFromPoints(pts),
        new THREE.LineBasicMaterial({ color: colorHex, transparent: true, opacity: 0.72 })
      );
      const disc = new THREE.Mesh(
        new THREE.RingGeometry(1.5, 38.5, 48),
        new THREE.MeshBasicMaterial({ color: colorHex, transparent: true, opacity: 0.055, side: THREE.DoubleSide, depthWrite: false })
      );
      disc.position.z = zPos;
      const g = new THREE.Group();
      g.add(line, disc);
      return g;
    };
    this.hPlaneGroup.add(makePrincipalRing(56.0, 0x38d9f5)); // H
    this.hPlaneGroup.add(makePrincipalRing(6.0, 0x34d399));  // H'

    // Dynamic Double-Start Helicoid Pitch Helix Indicator
    const helixPts = [];
    for (let i = 0; i <= 140; i++) {
      const t = i / 140;
      const a = t * Math.PI * 5.2;
      helixPts.push(new THREE.Vector3(Math.cos(a) * 28.2, Math.sin(a) * 28.2, 33.5 + t * 32.0));
    }
    this.helicoidHelix = new THREE.Line(
      new THREE.BufferGeometry().setFromPoints(helixPts),
      new THREE.LineBasicMaterial({ color: 0xf59e0b, transparent: true, opacity: 0.85 })
    );
    this.skeletonGroup.add(this.helicoidHelix);

    // Dynamic 9-Blade Iris Pivot & Cam Linkage Kinematic Vectors
    this.irisVectors = new THREE.LineSegments(
      new THREE.BufferGeometry(),
      new THREE.LineBasicMaterial({ color: 0x60a5fa, transparent: true, opacity: 0.92 })
    );
    this.skeletonGroup.add(this.irisVectors);
  }

  update(state, kin) {
    this.sensorGroup.visible = Boolean(state.overlays.rays || state.overlays.skeleton);
    this.skeletonGroup.visible = Boolean(state.overlays.skeleton);
    if (!this.skeletonGroup.visible) return;

    const heliMm = kin ? kin.heliMm : focusDistToHelicoidMm(state.focusDistanceM);
    const focusRad = (focusDistToAngleDeg(state.focusDistanceM) * Math.PI) / 180;
    const irisR = kin ? kin.irisRadiusMm : 15.0;
    const zStop = IRIS_Z_LOCAL + heliMm;

    this.hPlaneGroup.position.z = heliMm;
    this.helicoidHelix.rotation.z = -focusRad;

    // Rebuild 9-blade pivot-to-cam & pivot-to-aperture kinematic linkage vectors
    const pts = [];
    const rPivot = 20.6;
    for (let i = 0; i < 9; i++) {
      const a = (i * 40 * Math.PI) / 180;
      const px = Math.cos(a) * rPivot;
      const py = Math.sin(a) * rPivot;
      const aTip = a + 0.58 + (1.0 - irisR / 15.6) * 0.52;
      const tx = Math.cos(aTip) * irisR;
      const ty = Math.sin(aTip) * irisR;
      pts.push(new THREE.Vector3(px, py, zStop), new THREE.Vector3(tx, ty, zStop));
      // Pivot ring segment
      const aNext = ((i + 1) * 40 * Math.PI) / 180;
      pts.push(
        new THREE.Vector3(px, py, zStop),
        new THREE.Vector3(Math.cos(aNext) * rPivot, Math.sin(aNext) * rPivot, zStop)
      );
    }
    this.irisVectors.geometry.dispose();
    this.irisVectors.geometry = new THREE.BufferGeometry().setFromPoints(pts);
  }
}

// =========================================================================
// 2. VQA-02 STRICT SELECTION RIM/WIREFRAME HIGHLIGHTER (NEVER SOLID RECOLOR!)
// =========================================================================
export class SelectionHighlighter {
  constructor(scene, clipPlanes) {
    this.scene = scene;
    this.clipPlanes = clipPlanes;
    this.selectedId = null;
    this.outlineGroup = new THREE.Group();
    this.outlineGroup.name = 'vqa02_selection_outline';
    this.scene.add(this.outlineGroup);

    this.outlineMat = new THREE.LineBasicMaterial({
      color: 0xf4c45d,
      transparent: true,
      opacity: 0.92,
      depthTest: true,
      clippingPlanes: this.clipPlanes,
    });
    this.activePairs = []; // { sourceMesh, edgeLine }
  }

  clear() {
    for (const pair of this.activePairs) {
      this.outlineGroup.remove(pair.edgeLine);
      pair.edgeLine.geometry.dispose();
    }
    this.activePairs.length = 0;
    this.selectedId = null;
  }

  select(partId, partMetaMeshes) {
    this.clear();
    if (!partId || !partMetaMeshes[partId]) return;
    this.selectedId = partId;
    const meshes = partMetaMeshes[partId];

    for (const m of meshes) {
      if (!m.geometry) continue;
      // Skip thin flat decal cylinders so we only outline real solid geometry
      if (m.material && m.material.transparent && m.material.depthWrite === false) continue;
      const edges = new THREE.EdgesGeometry(m.geometry, 26);
      const line = new THREE.LineSegments(edges, this.outlineMat);
      line.renderOrder = 10;
      line.matrixAutoUpdate = false;
      this.outlineGroup.add(line);
      this.activePairs.push({ sourceMesh: m, edgeLine: line });
    }
    this.syncTransforms();
  }

  syncTransforms() {
    if (this.activePairs.length === 0) return;
    for (const pair of this.activePairs) {
      pair.sourceMesh.updateWorldMatrix(true, false);
      pair.edgeLine.matrix.copy(pair.sourceMesh.matrixWorld);
      pair.edgeLine.matrixWorldNeedsUpdate = true;
    }
  }
}

// =========================================================================
// 3. COLLISION-FREE 3D -> 2D FLOATING REFRACTIVE-INDEX CALLOUTS (EXPLODE MODE)
// =========================================================================
export class CalloutOverlayManager {
  constructor(containerEl) {
    this.container = containerEl;
    this.badges = new Map();
    this.visible = false;
    this._tmpVec = new THREE.Vector3();

    // Key optical & precision callouts shown during Explode / Annotated view
    this.specs = [
      ...GLASS_ELEMENTS.map((g) => ({
        partId: g.id,
        title: `${g.label} · ${g.glass}`,
        sub: `nd=${g.nd.toFixed(3)} · Vd=${g.vd.toFixed(1)}`,
        accent: g.glass === 'N-SF6' ? 'flint' : 'crown',
        anchorZ: 0.5 * (g.zFront + g.zRear),
        anchorY: g.semi + 3.5,
      })),
      {
        partId: 'invar36_athermal_spacer',
        title: 'Invar-36',
        sub: 'CTE 1.2 ppm/K',
        accent: 'mech',
        anchorZ: 11.6,
        anchorY: 29.0,
      },
      {
        partId: 'iris_cam_plate',
        title: '9-Blade Iris',
        sub: 'AISI 1095 Blued',
        accent: 'mech',
        anchorZ: IRIS_Z_LOCAL,
        anchorY: 24.0,
      },
      {
        partId: 'helicoid_outer_sleeve',
        title: 'Tr54×12 Helicoid',
        sub: 'Double-Start · 12mm/rev',
        accent: 'mech',
        anchorZ: 51.0,
        anchorY: 31.5,
      },
    ];

    for (const sp of this.specs) {
      const el = document.createElement('div');
      el.className = `callout-badge callout-${sp.accent}`;
      el.innerHTML = `<span class="callout-title">${sp.title}</span><span class="callout-sub">${sp.sub}</span>`;
      el.style.display = 'none';
      this.container.appendChild(el);
      this.badges.set(sp.partId, { el, spec: sp });
    }
  }

  update(camera, partGroups, viewportW, viewportH, shouldShow) {
    this.visible = Boolean(shouldShow);
    if (!this.visible) {
      for (const { el } of this.badges.values()) el.style.display = 'none';
      return;
    }

    const projected = [];
    const padX = 74;
    const padY = 58;
    const isNarrow = viewportW < 640;

    for (const [partId, entry] of this.badges.entries()) {
      const grp = partGroups[partId];
      if (!grp) continue;
      // On narrow mobile screens, prioritize the 7 glass elements to prevent clutter
      if (isNarrow && !partId.startsWith('lens_l')) {
        entry.el.style.display = 'none';
        continue;
      }
      this._tmpVec.set(0, entry.spec.anchorY, entry.spec.anchorZ);
      grp.localToWorld(this._tmpVec);
      this._tmpVec.project(camera);

      if (this._tmpVec.z > 1.0 || this._tmpVec.z < -1.0) {
        entry.el.style.display = 'none';
        continue;
      }
      const sx = (this._tmpVec.x * 0.5 + 0.5) * viewportW;
      const sy = (-this._tmpVec.y * 0.5 + 0.5) * viewportH;
      if (sx < -40 || sx > viewportW + 40 || sy < -40 || sy > viewportH + 40) {
        entry.el.style.display = 'none';
        continue;
      }
      projected.push({
        entry,
        x: Math.max(padX, Math.min(viewportW - padX, sx)),
        y: Math.max(padY, Math.min(viewportH - padY, sy - 22)),
      });
    }

    // Simple vertical anti-collision relaxation so badges NEVER overlap
    projected.sort((a, b) => a.x - b.x);
    for (let i = 1; i < projected.length; i++) {
      for (let j = 0; j < i; j++) {
        const dx = Math.abs(projected[i].x - projected[j].x);
        const dy = projected[i].y - projected[j].y;
        if (dx < 118 && Math.abs(dy) < 34) {
          projected[i].y = projected[j].y + (dy >= 0 ? 36 : -36);
          projected[i].y = Math.max(padY, Math.min(viewportH - padY, projected[i].y));
        }
      }
    }

    for (const item of projected) {
      const { el } = item.entry;
      el.style.display = 'flex';
      el.style.transform = `translate3d(${Math.round(item.x)}px, ${Math.round(item.y)}px, 0) translate(-50%, -50%)`;
    }
  }
}
