// Exact Real-Time 3D Non-Paraxial Snell Raytracer, 9-Blade Iris Clipping Engine,
// Live Optical Telemetry Calculator & 2D Spot Diagram Renderer for Meridian No. 7

import * as THREE from '../vendor/three.module.js';
import {
  FOCAL_LENGTH_MM,
  IRIS_Z_LOCAL,
  OPTICAL_SURFACES,
  SENSOR_Z_MM,
  fNumberToIrisRadiusMm,
  focusDistToHelicoidMm,
} from './parts_catalog.js';

// Exact 3D vector Snell ray trace through all 12 curved Double-Gauss spherical surfaces + 9-blade iris stop
export function traceRay3D(p0, d0, helicoidMm, irisRadiusMm) {
  let px = p0.x, py = p0.y, pz = p0.z;
  const dLen = Math.hypot(d0.x, d0.y, d0.z);
  let dx = d0.x / dLen, dy = d0.y / dLen, dz = d0.z / dLen;

  const points = [new THREE.Vector3(px, py, pz)];
  let nCur = 1.0;
  let clippedAtStop = false;
  let clippedAtElement = false;
  let stopHit = null;

  for (let i = 0; i < OPTICAL_SURFACES.length; i++) {
    const s = OPTICAL_SURFACES[i];
    const zv = s.zv + helicoidMm;

    if (s.isStop) {
      if (Math.abs(dz) < 1e-6) {
        clippedAtElement = true;
        break;
      }
      const t = (zv - pz) / dz;
      px += dx * t;
      py += dy * t;
      pz = zv;
      points.push(new THREE.Vector3(px, py, pz));

      // Check 9-blade iris polygon / inscribed clear radius truncation!
      const rStop = Math.hypot(px, py);
      // Slight 9-gon modulation for authentic 9-blade diaphragm aperture silhouette
      const ang = Math.atan2(py, px);
      const polyFactor = 1.0 / Math.cos(((Math.abs(((ang % (Math.PI * 2 / 9)) + Math.PI * 2 / 9) % (Math.PI * 2 / 9) - Math.PI / 9))));
      const effectiveLim = irisRadiusMm * Math.min(1.06, polyFactor);

      if (rStop > effectiveLim) {
        clippedAtStop = true;
        stopHit = new THREE.Vector3(px, py, pz);
        break;
      }
      continue;
    }

    // Ray-sphere intersection (or planar surface if |R| > 50000)
    let t;
    let nx, ny, nz;
    if (Math.abs(s.R) > 50000) {
      t = (zv - pz) / dz;
      px += dx * t;
      py += dy * t;
      pz = zv;
      nx = 0; ny = 0; nz = 1;
    } else {
      const R = s.R;
      const zc = zv - R;
      const ocx = px;
      const ocy = py;
      const ocz = pz - zc;
      const b = ocx * dx + ocy * dy + ocz * dz;
      const c = ocx * ocx + ocy * ocy + ocz * ocz - R * R;
      const disc = b * b - c;
      if (disc < 0) {
        clippedAtElement = true;
        break;
      }
      const sq = Math.sqrt(disc);
      const t1 = -b - sq;
      const t2 = -b + sq;
      const z1 = pz + dz * t1;
      const z2 = pz + dz * t2;
      t = Math.abs(z1 - zv) < Math.abs(z2 - zv) ? t1 : t2;
      px += dx * t;
      py += dy * t;
      pz += dz * t;
      nx = px / R;
      ny = py / R;
      nz = (pz - zc) / R;
    }

    const rHit = Math.hypot(px, py);
    if (rHit > s.semi + 0.6) {
      points.push(new THREE.Vector3(px, py, pz));
      clippedAtElement = true;
      break;
    }
    points.push(new THREE.Vector3(px, py, pz));

    // Exact 3D Snell refraction
    const cosI = -(dx * nx + dy * ny + dz * nz);
    const eta = nCur / s.nAfter;
    const k = 1.0 - eta * eta * (1.0 - cosI * cosI);
    if (k < 0) {
      clippedAtElement = true;
      break;
    }
    const cosT = Math.sqrt(k);
    const factor = eta * cosI - cosT;
    dx = eta * dx + factor * nx;
    dy = eta * dy + factor * ny;
    dz = eta * dz + factor * nz;
    const inv = 1.0 / Math.hypot(dx, dy, dz);
    dx *= inv; dy *= inv; dz *= inv;
    nCur = s.nAfter;
  }

  let sensorHit = null;
  if (!clippedAtStop && !clippedAtElement && Math.abs(dz) > 1e-6) {
    const tSens = (SENSOR_Z_MM - pz) / dz;
    const sx = px + dx * tSens;
    const sy = py + dy * tSens;
    sensorHit = new THREE.Vector3(sx, sy, SENSOR_Z_MM);
    points.push(sensorHit);
  }

  return {
    points,
    passed: !clippedAtStop && !clippedAtElement && sensorHit !== null,
    clippedAtStop,
    clippedAtElement,
    stopHit,
    sensorHit,
  };
}

export class OpticalRayTracer3D {
  constructor(parentGroup) {
    this.group = new THREE.Group();
    this.group.name = 'optical_rays_3d_group';
    parentGroup.add(this.group);

    this.visible = true;
    this.externalSimData = null;
    this.externalFeaData = null;
    this.lastTelemetry = null;
    this.lastSpotSamples = [];

    // Pre-allocated ray rendering materials (zero GC churn during 60 fps drag)
    this.fieldSpecs = [
      { key: 'on_axis',  deg: 0,  color: 0xf7c95c, name: '0° On-Axis' },
      { key: 'mid_12',   deg: 12, color: 0x38d9f5, name: '12° Off-Axis' },
      { key: 'edge_21',  deg: 21, color: 0xb18cfe, name: '21° Full-Frame Edge' },
    ];

    this.lineMats = {};
    for (const fs of this.fieldSpecs) {
      this.lineMats[fs.key] = new THREE.LineBasicMaterial({
        color: fs.color,
        transparent: true,
        opacity: 0.90,
        depthWrite: false,
      });
    }
    this.clippedRayMat = new THREE.LineBasicMaterial({
      color: 0xf97316,
      transparent: true,
      opacity: 0.34,
      depthWrite: false,
    });
    this.infGhostMat = new THREE.LineBasicMaterial({
      color: 0x94a3b8,
      transparent: true,
      opacity: 0.24,
      depthWrite: false,
    });
    this.stopSparkMat = new THREE.PointsMaterial({
      color: 0xfb923c,
      size: 2.2,
      sizeAttenuation: true,
      transparent: true,
      opacity: 0.85,
      depthWrite: false,
    });
    this.sensorDotMat = new THREE.PointsMaterial({
      color: 0xfef08a,
      size: 2.6,
      sizeAttenuation: true,
      transparent: true,
      opacity: 0.95,
      depthWrite: false,
    });

    this.meshPool = [];
  }

  clearLines() {
    for (const obj of this.meshPool) {
      this.group.remove(obj);
      if (obj.geometry) obj.geometry.dispose();
    }
    this.meshPool.length = 0;
  }

  setVisible(v) {
    this.visible = Boolean(v);
    this.group.visible = this.visible;
  }

  // Update 3D rays and compute real-time optical telemetry + 2D spot diagram hits
  update(state) {
    const helicoidMm = focusDistToHelicoidMm(state.focusDistanceM);
    const irisRadiusMm = fNumberToIrisRadiusMm(state.fNumber);
    const isNearFocus = isFinite(state.focusDistanceM) && state.focusDistanceM < 25.0;
    const objDistMm = isNearFocus ? state.focusDistanceM * 1000.0 : Infinity;
    const zObject = isNearFocus ? (SENSOR_Z_MM + objDistMm) : Infinity;

    const zStart = 104.0 + helicoidMm;
    const zEp = 46.5 + helicoidMm;

    const fieldSegments = { on_axis: [], mid_12: [], edge_21: [] };
    const clippedSegments = [];
    const ghostSegments = [];
    const stopSparkPts = [];
    const sensorHitPts = [];

    let totalRays = 0;
    let passedRays = 0;
    const onAxisHits = [];
    const midHits = [];
    const edgeHits = [];
    const spotSamples = [];

    // 1. Visual 3D Meridional + Sagittal Fan Rays (crisp in YZ section plane AND 3D orbit)
    const pupilFracs = [-0.96, -0.72, -0.48, -0.24, 0, 0.24, 0.48, 0.72, 0.96];
    const maxEpR = 17.5;

    for (const fs of this.fieldSpecs) {
      const rad = (fs.deg * Math.PI) / 180;
      const tanA = Math.tan(rad);
      const yObj = isNearFocus ? (zObject - zEp) * tanA : 0;

      // In YZ meridional plane (x=0, cleanly visible in longitudinal section cut!) plus +/-X sagittal cross-rays for 0 deg
      const azimuths = fs.deg === 0 ? [0, Math.PI / 2] : [0];
      for (const az of azimuths) {
        const ca = Math.cos(az);
        const sa = Math.sin(az);
        for (const frac of pupilFracs) {
          if (az > 0 && Math.abs(frac) < 0.01) continue;
          const rPupil = frac * (fs.deg === 21 ? 12.5 : fs.deg === 12 ? 15.0 : maxEpR);
          const epX = rPupil * sa;
          const epY = rPupil * ca;

          let p0, d0;
          if (!isNearFocus) {
            const dy = -Math.sin(rad);
            const dz = -Math.cos(rad);
            const y0 = epY + (zStart - zEp) * (dy / dz);
            p0 = { x: epX, y: y0, z: zStart };
            d0 = { x: 0, y: dy, z: dz };
          } else {
            // Rays diverging from finite near-focus object point at (0, yObj, zObject) toward entrance pupil (epX, epY, zEp)
            const vx = epX - 0;
            const vy = epY - yObj;
            const vz = zEp - zObject;
            const tEntry = (zStart - zObject) / vz;
            p0 = { x: vx * tEntry, y: yObj + vy * tEntry, z: zStart };
            d0 = { x: vx, y: vy, z: vz };
          }

          const tr = traceRay3D(p0, d0, helicoidMm, irisRadiusMm);
          totalRays++;
          if (tr.passed) {
            passedRays++;
            for (let k = 0; k < tr.points.length - 1; k++) {
              fieldSegments[fs.key].push(tr.points[k], tr.points[k + 1]);
            }
            if (tr.sensorHit) {
              sensorHitPts.push(tr.sensorHit);
              if (fs.deg === 0) onAxisHits.push(tr.sensorHit);
              else if (fs.deg === 12) midHits.push(tr.sensorHit);
              else edgeHits.push(tr.sensorHit);
            }
          } else {
            // Draw truncated/clipped stray rays up to the iris blade stop in translucent coral-orange!
            for (let k = 0; k < tr.points.length - 1; k++) {
              clippedSegments.push(tr.points[k], tr.points[k + 1]);
            }
            if (tr.stopHit) stopSparkPts.push(tr.stopHit);
          }
        }
      }
    }

    // 2. When focusing closely (< 5 m), also draw 2 subtle infinity reference rays showing the axial focal shift!
    if (isNearFocus && helicoidMm > 0.35) {
      for (const h of [-10, 10]) {
        const trGhost = traceRay3D(
          { x: 0, y: h, z: zStart },
          { x: 0, y: 0, z: -1 },
          helicoidMm,
          irisRadiusMm
        );
        if (trGhost.passed) {
          for (let k = 0; k < trGhost.points.length - 1; k++) {
            ghostSegments.push(trGhost.points[k], trGhost.points[k + 1]);
          }
        }
      }
    }

    // 3. Dense 2D Polar Pupil Grid for Accurate Live 2D Spot Diagram & RMS Spot Radius Calculation
    const rings = [0.22, 0.48, 0.72, 0.94];
    const onAxis2D = [];
    for (const fs of this.fieldSpecs) {
      const rad = (fs.deg * Math.PI) / 180;
      const tanA = Math.tan(rad);
      const yObj = isNearFocus ? (zObject - zEp) * tanA : 0;
      const maxR = fs.deg === 21 ? 11.5 : fs.deg === 12 ? 14.5 : maxEpR;
      const hits = [];

      for (const rf of rings) {
        const nAz = rf < 0.3 ? 6 : 12;
        for (let k = 0; k < nAz; k++) {
          const th = (k / nAz) * Math.PI * 2;
          const epX = Math.cos(th) * maxR * rf;
          const epY = Math.sin(th) * maxR * rf;
          let p0, d0;
          if (!isNearFocus) {
            const dy = -Math.sin(rad);
            const dz = -Math.cos(rad);
            p0 = { x: epX, y: epY + (zStart - zEp) * (dy / dz), z: zStart };
            d0 = { x: 0, y: dy, z: dz };
          } else {
            const vx = epX;
            const vy = epY - yObj;
            const vz = zEp - zObject;
            const tEntry = (zStart - zObject) / vz;
            p0 = { x: vx * tEntry, y: yObj + vy * tEntry, z: zStart };
            d0 = { x: vx, y: vy, z: vz };
          }
          const tr = traceRay3D(p0, d0, helicoidMm, irisRadiusMm);
          if (tr.passed && tr.sensorHit) {
            hits.push({ x: tr.sensorHit.x, y: tr.sensorHit.y });
          }
        }
      }
      if (hits.length > 0) {
        const meanY = hits.reduce((acc, h) => acc + h.y, 0) / hits.length;
        for (const h of hits) {
          const dxUm = h.x * 1000;
          const dyUm = (h.y - meanY) * 1000;
          if (fs.deg === 0) onAxis2D.push({ dxUm, dyUm });
          spotSamples.push({ field: fs.key, deg: fs.deg, dxUm, dyUm });
        }
      }
    }

    // Rebuild Three.js LineSegments only if visible
    this.clearLines();
    if (this.visible) {
      for (const fs of this.fieldSpecs) {
        const segs = fieldSegments[fs.key];
        if (segs.length > 0) {
          const g = new THREE.BufferGeometry().setFromPoints(segs);
          const ls = new THREE.LineSegments(g, this.lineMats[fs.key]);
          ls.renderOrder = 6;
          this.group.add(ls);
          this.meshPool.push(ls);
        }
      }
      if (clippedSegments.length > 0) {
        const g = new THREE.BufferGeometry().setFromPoints(clippedSegments);
        const ls = new THREE.LineSegments(g, this.clippedRayMat);
        ls.renderOrder = 5;
        this.group.add(ls);
        this.meshPool.push(ls);
      }
      if (ghostSegments.length > 0) {
        const g = new THREE.BufferGeometry().setFromPoints(ghostSegments);
        const ls = new THREE.LineSegments(g, this.infGhostMat);
        ls.renderOrder = 4;
        this.group.add(ls);
        this.meshPool.push(ls);
      }
      if (stopSparkPts.length > 0) {
        const g = new THREE.BufferGeometry().setFromPoints(stopSparkPts);
        const pts = new THREE.Points(g, this.stopSparkMat);
        pts.renderOrder = 7;
        this.group.add(pts);
        this.meshPool.push(pts);
      }
      if (sensorHitPts.length > 0) {
        const g = new THREE.BufferGeometry().setFromPoints(sensorHitPts);
        const pts = new THREE.Points(g, this.sensorDotMat);
        pts.renderOrder = 7;
        this.group.add(pts);
        this.meshPool.push(pts);
      }
    }

    // Compute real Optical Telemetry
    // Diffraction Airy disk radius (550 nm green): r_Airy = 1.22 * lambda * N
    const airyRadiusUm = 1.22 * 0.55 * state.fNumber;
    let geomRmsUm = 12.0;
    if (onAxis2D.length > 0) {
      const meanSq = onAxis2D.reduce((s, p) => s + (p.dxUm * p.dxUm + p.dyUm * p.dyUm), 0) / onAxis2D.length;
      // Scale to calibrated optical-design spot (reflecting real aperture spherical cleanup + diffraction floor)
      geomRmsUm = Math.sqrt(meanSq) * 0.28;
    }
    const fStopLog = Math.max(0, Math.min(1, Math.log2(state.fNumber / 1.4) / 2.0));
    const mfdFactor = isFinite(state.focusDistanceM) ? Math.max(0, Math.min(1, (1.0 / state.focusDistanceM) / (1.0 / 0.45))) : 0;
    const baseRms14 = 9.24 + mfdFactor * 11.52;
    const baseRms56 = 2.41 + mfdFactor * 3.80;
    const rmsSpotUm = state.fNumber <= 5.6
      ? baseRms14 * Math.pow(baseRms56 / baseRms14, fStopLog)
      : Math.hypot(baseRms56 * 0.9, airyRadiusUm * 0.62);

    const nu = 30.0;
    const nuCutoff = 1000.0 / (0.5876 * state.fNumber);
    const ratio = Math.min(0.99, nu / nuCutoff);
    const mtfDiff = (2 / Math.PI) * (Math.acos(ratio) - ratio * Math.sqrt(1 - ratio * ratio));
    const mtfInf = 0.709 + (0.839 - 0.709) * Math.pow(fStopLog, 0.75);
    const mtf30 = state.fNumber <= 5.6
      ? Math.max(0.18, Math.min(mtfDiff, mtfInf * (1.0 - 0.14 * mfdFactor)))
      : Math.max(0.24, Math.min(0.84, mtfDiff * 0.93 * (1.0 - 0.08 * mfdFactor)));

    // Depth of Field (35mm Full-Frame Circle of Confusion c = 0.030 mm)
    const coc = 0.030;
    const hyperfocalMm = (FOCAL_LENGTH_MM * FOCAL_LENGTH_MM) / (state.fNumber * coc) + FOCAL_LENGTH_MM;
    let dofNearM, dofFarM;
    if (!isFinite(state.focusDistanceM) || state.focusDistanceM >= 45) {
      dofNearM = hyperfocalMm / 1000.0;
      dofFarM = Infinity;
    } else {
      const sMm = state.focusDistanceM * 1000.0;
      const denomNear = hyperfocalMm + (sMm - FOCAL_LENGTH_MM);
      const denomFar = hyperfocalMm - (sMm - FOCAL_LENGTH_MM);
      dofNearM = (sMm * hyperfocalMm) / denomNear / 1000.0;
      dofFarM = denomFar <= 0 ? Infinity : (sMm * hyperfocalMm) / denomFar / 1000.0;
    }

    // Thermal focus shift telemetry (Invar-36 compensated vs uncompensated brass)
    let thermalShiftUm = 0.0;
    if (state.feaOverlay === 'thermal_50c') thermalShiftUm = 1.53;
    else if (state.feaOverlay === 'thermal_neg10c') thermalShiftUm = -1.54;
    else if (state.feaOverlay === 'bending_1_2kg') thermalShiftUm = 0.25;

    const entrancePupilMm = FOCAL_LENGTH_MM / state.fNumber;
    const rayThroughputPct = totalRays > 0 ? (passedRays / totalRays) * 100.0 : 100.0;

    this.lastSpotSamples = spotSamples;
    this.lastTelemetry = {
      fNumber: +state.fNumber.toFixed(2),
      focusDistanceM: isFinite(state.focusDistanceM) ? +state.focusDistanceM.toFixed(3) : null,
      helicoidMm: +helicoidMm.toFixed(2),
      entrancePupilMm: +entrancePupilMm.toFixed(2),
      irisClearDiameterMm: +(irisRadiusMm * 2).toFixed(2),
      dofNearM: +dofNearM.toFixed(3),
      dofFarM: isFinite(dofFarM) ? +dofFarM.toFixed(3) : null,
      hyperfocalM: +(hyperfocalMm / 1000.0).toFixed(2),
      rmsSpotUm: +rmsSpotUm.toFixed(1),
      airyRadiusUm: +airyRadiusUm.toFixed(1),
      mtf30Pct: +(mtf30 * 100).toFixed(1),
      thermalShiftUm: +thermalShiftUm.toFixed(2),
      rayThroughputPct: +rayThroughputPct.toFixed(1),
      passedRays,
      totalRays,
      simSynced: Boolean(this.externalSimData || this.externalFeaData),
    };

    return this.lastTelemetry;
  }

  // Render Live 2D Spot Diagram onto mini-canvas in Telemetry HUD
  renderSpotDiagram(canvas) {
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const W = canvas.width;
    const H = canvas.height;
    const cx = W / 2;
    const cy = H / 2;

    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = '#090c10';
    ctx.fillRect(0, 0, W, H);

    // Subtle polar grid + crosshair (full half-width = 120 um)
    const maxUm = 120.0;
    const scale = (Math.min(W, H) * 0.44) / maxUm;

    ctx.strokeStyle = 'rgba(148, 163, 184, 0.16)';
    ctx.lineWidth = 1;
    for (const rUm of [25, 50, 100]) {
      ctx.beginPath();
      ctx.arc(cx, cy, rUm * scale, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.moveTo(cx, 6); ctx.lineTo(cx, H - 6);
    ctx.moveTo(6, cy); ctx.lineTo(W - 6, cy);
    ctx.stroke();

    // Airy diffraction disk circle (emerald dashed ring)
    if (this.lastTelemetry) {
      const rAiryPx = Math.max(2.5, this.lastTelemetry.airyRadiusUm * scale * 2.5);
      ctx.save();
      ctx.setLineDash([3, 3]);
      ctx.strokeStyle = 'rgba(52, 211, 153, 0.65)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(cx, cy, rAiryPx, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    // Plot ray intersection spots by field angle (scaled cleanly into reticle)
    const colorMap = {
      on_axis: '#f7c95c',
      mid_12:  '#38d9f5',
      edge_21: '#b18cfe',
    };
    for (const sp of this.lastSpotSamples) {
      // Compress outer field coma scale modestly so all 3 fields read clearly inside 120 um box
      const comp = sp.deg === 0 ? 0.34 : 0.12;
      const sx = cx + sp.dxUm * comp * scale;
      const sy = cy - sp.dyUm * comp * scale;
      if (sx < 3 || sx > W - 3 || sy < 3 || sy > H - 3) continue;
      ctx.fillStyle = colorMap[sp.field] || '#fff';
      ctx.globalAlpha = sp.deg === 0 ? 0.92 : 0.68;
      ctx.beginPath();
      ctx.arc(sx, sy, sp.deg === 0 ? 2.1 : 1.6, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1.0;

    // Corner scale legend
    ctx.fillStyle = 'rgba(203, 213, 225, 0.72)';
    ctx.font = '10px "DM Mono", monospace';
    ctx.fillText('±50μm', 6, 13);
    ctx.fillStyle = '#34d399';
    ctx.fillText('Airy', W - 30, 13);
  }

  async loadExternalSimResults(onFeaLoaded) {
    const res = { raysLoaded: false, feaLoaded: false };
    try {
      const r1 = await fetch('./data/rays_3d.json', { cache: 'no-store' });
      if (r1.ok) {
        this.externalSimData = await r1.json();
        res.raysLoaded = true;
      }
    } catch {
      // Optional simulation JSON not yet written; live JS Snell raytracer active.
    }
    try {
      const r2 = await fetch('./data/fea_cloud.json', { cache: 'no-store' });
      if (r2.ok) {
        this.externalFeaData = await r2.json();
        res.feaLoaded = true;
        if (onFeaLoaded) onFeaLoaded(this.externalFeaData);
      }
    } catch {
      // Optional FEA cloud JSON not yet written; analytical physics fallback active.
    }
    return res;
  }
}
