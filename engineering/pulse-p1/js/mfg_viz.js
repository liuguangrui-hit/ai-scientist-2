import * as T from '../assets/vendor/three.module.js?v=20261226';

const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

/**
 * Module D · 3D Print PETG G-code Slice Layer Renderer.
 * Consumes slice_preview_web.json ({ enclosure_bottom, enclosure_top }) with real PrusaSlicer contours.
 */
export class SlicePreview3D {
  constructor(data) {
    this.group = new T.Group();
    this.group.name = 'MFG_SLICE_PREVIEW';
    this.group.visible = false;
    this.data = data;
    this.activePart = 'enclosure_bottom';
    this.layerIdx = 0;
    this.playing = false;
    this.playAccum = 0;
    this.cache = {};

    // Print bed grid outline (120 x 90 mm PEI build plate)
    const bed = new T.Mesh(
      new T.PlaneGeometry(126, 94),
      new T.MeshStandardMaterial({ color: 0x162238, roughness: 0.85, metalness: 0.15, side: T.DoubleSide })
    );
    bed.position.z = -0.15;
    const bedBorder = new T.LineSegments(
      new T.EdgesGeometry(new T.BoxGeometry(126, 94, 0.2)),
      new T.LineBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.5 })
    );
    bed.add(bedBorder);
    this.group.add(bed);

    this.doneLines = null;
    this.activeLines = null;

    // Animated brass 3D print hotend nozzle
    this.nozzle = new T.Group();
    const cone = new T.Mesh(
      new T.ConeGeometry(1.4, 3.6, 12).rotateX(-Math.PI / 2),
      new T.MeshStandardMaterial({ color: 0xf59e0b, metalness: 0.88, roughness: 0.25 })
    );
    cone.position.z = 1.8;
    const heater = new T.Mesh(
      new T.BoxGeometry(5.2, 5.2, 3.2),
      new T.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.82, roughness: 0.3 })
    );
    heater.position.z = 5.0;
    this.nozzle.add(cone, heater);
    this.group.add(this.nozzle);

    this.setPart('enclosure_bottom');
  }

  _compilePart(partKey) {
    if (this.cache[partKey]) return this.cache[partKey];
    const partObj = this.data?.[partKey] || { layers: [], stats: {} };
    const rawLayers = Array.isArray(partObj.layers) ? partObj.layers : [];

    // Compute XY centroid & min Z so bed-offset PrusaSlicer coordinates center cleanly on (0,0,0)
    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity, minZ = Infinity;
    for (const lay of rawLayers) {
      const z = Number(lay.z_mm ?? lay.z ?? 0);
      if (z < minZ) minZ = z;
      for (const path of (lay.paths || lay.polylines || [])) {
        for (const pt of path) {
          if (pt[0] < minX) minX = pt[0];
          if (pt[0] > maxX) maxX = pt[0];
          if (pt[1] < minY) minY = pt[1];
          if (pt[1] > maxY) maxY = pt[1];
        }
      }
    }
    const cx = Number.isFinite(minX) ? (minX + maxX) / 2 : 0;
    const cy = Number.isFinite(minY) ? (minY + maxY) / 2 : 0;
    const z0 = Number.isFinite(minZ) ? minZ : 0;

    // Flatten into segment vertex arrays with per-layer cumulative vertex offsets
    const segCoords = [];
    const layerRanges = [];
    let vertOffset = 0;

    for (const lay of rawLayers) {
      const zRaw = Number(lay.z_mm ?? lay.z ?? 0);
      const z = Math.max(0.1, zRaw - z0 + 0.2);
      const start = vertOffset;
      let samplePt = [0, 0, z];
      for (const path of (lay.paths || lay.polylines || [])) {
        for (let i = 0; i < path.length - 1; i++) {
          const a = path[i], b = path[i + 1];
          segCoords.push(a[0] - cx, a[1] - cy, z, b[0] - cx, b[1] - cy, z);
          vertOffset += 2;
          samplePt = [b[0] - cx, b[1] - cy, z];
        }
      }
      layerRanges.push({ start, end: vertOffset, zMm: zRaw, zLocal: z, samplePt });
    }

    const posArr = new Float32Array(segCoords);
    const compiled = { posArr, layerRanges, stats: partObj.stats || {}, count: rawLayers.length };
    this.cache[partKey] = compiled;
    return compiled;
  }

  setPart(partKey) {
    this.activePart = partKey === 'enclosure_top' ? 'enclosure_top' : 'enclosure_bottom';
    const comp = this._compilePart(this.activePart);

    if (this.doneLines) { this.group.remove(this.doneLines); this.doneLines.geometry.dispose(); }
    if (this.activeLines) { this.group.remove(this.activeLines); this.activeLines.geometry.dispose(); }

    const geo1 = new T.BufferGeometry();
    geo1.setAttribute('position', new T.BufferAttribute(comp.posArr, 3));
    this.doneLines = new T.LineSegments(
      geo1,
      new T.LineBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.48 })
    );

    const geo2 = new T.BufferGeometry();
    geo2.setAttribute('position', new T.BufferAttribute(comp.posArr, 3));
    this.activeLines = new T.LineSegments(
      geo2,
      new T.LineBasicMaterial({ color: 0xf59e0b, transparent: true, opacity: 0.98 })
    );

    this.group.add(this.doneLines, this.activeLines);
    this.setLayer(Math.max(1, comp.count));
    return this.getInfo();
  }

  setLayer(oneBasedIdx) {
    const comp = this._compilePart(this.activePart);
    if (!comp.count) return this.getInfo();
    const idx = clamp(Math.round(oneBasedIdx) - 1, 0, comp.count - 1);
    this.layerIdx = idx;
    const lr = comp.layerRanges[idx];
    this.doneLines.geometry.setDrawRange(0, lr.start);
    this.activeLines.geometry.setDrawRange(lr.start, Math.max(0, lr.end - lr.start));
    this.nozzle.position.set(lr.samplePt[0], lr.samplePt[1], lr.samplePt[2]);
    return this.getInfo();
  }

  getInfo() {
    const comp = this._compilePart(this.activePart);
    const lr = comp.layerRanges[this.layerIdx] || { zMm: 0 };
    return {
      part: this.activePart,
      layer: this.layerIdx + 1,
      totalLayers: comp.count,
      zMm: lr.zMm,
      stats: comp.stats,
    };
  }

  update(dt, t) {
    if (!this.group.visible) return false;
    const comp = this._compilePart(this.activePart);
    if (!comp.count) return false;

    // Animate nozzle tracing active layer smoothly
    const lr = comp.layerRanges[this.layerIdx];
    if (lr && lr.end > lr.start) {
      const segs = (lr.end - lr.start) / 2;
      const pick = lr.start + Math.floor(((t * 18) % Math.max(1, segs))) * 2;
      const arr = comp.posArr;
      this.nozzle.position.set(arr[pick * 3], arr[pick * 3 + 1], arr[pick * 3 + 2]);
    }

    if (this.playing) {
      this.playAccum += dt * 11.0;
      if (this.playAccum >= 1) {
        const step = Math.floor(this.playAccum);
        this.playAccum -= step;
        const next = ((this.layerIdx + step) % comp.count) + 1;
        this.setLayer(next);
        return true;
      }
    }
    return false;
  }
}

/**
 * Module D · 3-Axis 6061-T6 Aluminum Baseplate CNC Toolpath Simulator.
 * Renders real G0 (cyan dashed rapids) and G1 (glowing amber/emerald cuts) + spinning endmill spindle.
 */
export class CncToolpath3D {
  constructor(data) {
    this.group = new T.Group();
    this.group.name = 'MFG_CNC_TOOLPATH';
    this.group.visible = false;
    this.data = data || {};
    this.activeOp = 'ALL';
    this.progress = 1.0;
    this.playing = false;

    // Translucent 6061-T6 aluminum billet stock reference (107 x 77.5 x 6.0 mm)
    const stockGeo = new T.BoxGeometry(107.0, 77.5, 6.0);
    this.stockMesh = new T.Mesh(
      stockGeo,
      new T.MeshStandardMaterial({ color: 0x334155, metalness: 0.75, roughness: 0.35, transparent: true, opacity: 0.34, depthWrite: false })
    );
    this.stockMesh.add(new T.LineSegments(
      new T.EdgesGeometry(stockGeo),
      new T.LineBasicMaterial({ color: 0x94a3b8, transparent: true, opacity: 0.55 })
    ));
    this.group.add(this.stockMesh);

    // Animated 3D Endmill Spindle Tool
    this.spindle = new T.Group();
    const flute = new T.Mesh(
      new T.CylinderGeometry(1.8, 1.8, 12.0, 12).rotateX(Math.PI / 2),
      new T.MeshStandardMaterial({ color: 0xfbbf24, metalness: 0.92, roughness: 0.2 })
    );
    flute.position.z = 6.0;
    const holder = new T.Mesh(
      new T.CylinderGeometry(4.6, 3.2, 10.0, 16).rotateX(Math.PI / 2),
      new T.MeshStandardMaterial({ color: 0x475569, metalness: 0.85, roughness: 0.3 })
    );
    holder.position.z = 17.0;
    this.spindle.add(flute, holder);
    this.group.add(this.spindle);

    this.g0Lines = null;
    this.g1Lines = null;
    this.timeline = [];
    this._computeCentering();
    this.setOperation('ALL');
  }

  _computeCentering() {
    const polys = Array.isArray(this.data.polylines) ? this.data.polylines : [];
    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity, minZ = Infinity, maxZ = -Infinity;
    for (const pl of polys) {
      for (const p of (pl.pts || pl.points || [])) {
        if (p[0] < minX) minX = p[0];
        if (p[0] > maxX) maxX = p[0];
        if (p[1] < minY) minY = p[1];
        if (p[1] > maxY) maxY = p[1];
        if (p[2] < minZ) minZ = p[2];
        if (p[2] > maxZ) maxZ = p[2];
      }
    }
    this.cx = Number.isFinite(minX) ? (minX + maxX) / 2 : 0;
    this.cy = Number.isFinite(minY) ? (minY + maxY) / 2 : 0;
    // Place lowest cut nicely at Z = +1.0 mm above studio table so everything is super clear!
    this.zShift = Number.isFinite(minZ) ? (1.0 - minZ) : 7.0;
    this.stockMesh.position.set(0, 0, 4.0);
  }

  setOperation(opId) {
    this.activeOp = opId || 'ALL';
    if (this.g0Lines) { this.group.remove(this.g0Lines); this.g0Lines.geometry.dispose(); }
    if (this.g1Lines) { this.group.remove(this.g1Lines); this.g1Lines.geometry.dispose(); }

    const polys = (this.data.polylines || []).filter((pl) => this.activeOp === 'ALL' || pl.op === this.activeOp);
    const g0Coords = [], g1Coords = [];
    const timeline = [];
    let g0Verts = 0, g1Verts = 0;

    for (const pl of polys) {
      const pts = pl.pts || pl.points || [];
      const isG0 = String(pl.type || 'G1').toUpperCase() === 'G0';
      for (let i = 0; i < pts.length - 1; i++) {
        const a = pts[i], b = pts[i + 1];
        const ax = a[0] - this.cx, ay = a[1] - this.cy, az = a[2] + this.zShift;
        const bx = b[0] - this.cx, by = b[1] - this.cy, bz = b[2] + this.zShift;
        if (isG0) {
          g0Coords.push(ax, ay, az, bx, by, bz);
          g0Verts += 2;
        } else {
          g1Coords.push(ax, ay, az, bx, by, bz);
          g1Verts += 2;
        }
        timeline.push({ x: bx, y: by, z: bz, g0Count: g0Verts, g1Count: g1Verts, isG0, op: pl.op || '' });
      }
    }

    const g0Geo = new T.BufferGeometry();
    g0Geo.setAttribute('position', new T.BufferAttribute(new Float32Array(g0Coords), 3));
    this.g0Lines = new T.LineSegments(
      g0Geo,
      new T.LineDashedMaterial({ color: 0x22d3ee, dashSize: 2.0, gapSize: 1.5, transparent: true, opacity: 0.72 })
    );
    this.g0Lines.computeLineDistances();

    const g1Geo = new T.BufferGeometry();
    g1Geo.setAttribute('position', new T.BufferAttribute(new Float32Array(g1Coords), 3));
    this.g1Lines = new T.LineSegments(
      g1Geo,
      new T.LineBasicMaterial({ color: 0xf59e0b, transparent: true, opacity: 0.96 })
    );

    this.group.add(this.g0Lines, this.g1Lines);
    this.timeline = timeline;
    this.setProgress(this.progress);
  }

  setProgress(frac) {
    this.progress = clamp(Number(frac), 0, 1);
    if (!this.timeline.length) return;
    const idx = Math.min(this.timeline.length - 1, Math.max(0, Math.floor(this.progress * (this.timeline.length - 1))));
    const item = this.timeline[idx];
    this.g0Lines.geometry.setDrawRange(0, this.progress <= 0.001 ? 0 : item.g0Count);
    this.g1Lines.geometry.setDrawRange(0, this.progress <= 0.001 ? 0 : item.g1Count);
    this.spindle.position.set(item.x, item.y, item.z);
  }

  update(dt) {
    if (!this.group.visible) return false;
    this.spindle.rotation.z += dt * 18.0;
    if (this.playing) {
      let next = this.progress + dt * 0.16;
      if (next > 1.0) next = 0.0;
      this.setProgress(next);
      return true;
    }
    return false;
  }
}
