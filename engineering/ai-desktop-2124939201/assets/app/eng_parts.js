import * as T from '../vendor/three.module.js?v=1.1.0';

/**
 * 1. Upgrade honeycomb sideplates in-scene (without modifying original src/case.js)
 *    to authentic 66.5%-open backlit optical mesh with crisp satin hex glint.
 */
export function upgradeHoneycombOpticalDetails(parts) {
  for (const sideKey of ['left', 'right']) {
    const endGroup = parts[sideKey];
    if (!endGroup) continue;
    endGroup.traverse((o) => {
      if (!o.isMesh) return;
      if (o.name === 'Mesh • internal light baffle') {
        o.material = new T.MeshPhysicalMaterial({
          name: 'Optical baffle • 66.5% open mesh',
          color: 0x567a22,
          emissive: 0x62b814,
          emissiveIntensity: 0.24,
          metalness: 0.15,
          roughness: 0.42,
          transparent: true,
          opacity: 0.14,
          transmission: 0.72,
          ior: 1.38,
          depthWrite: false,
          side: T.DoubleSide,
        });
      } else if (o.name && o.name.startsWith('Perforated grille')) {
        o.material = o.material.clone();
        o.material.metalness = 0.64;
        o.material.roughness = 0.34;
        o.material.emissive = new T.Color(0x2d3527);
        o.material.emissiveIntensity = 0.22;
      } else if (o.name === 'Mesh • wire') {
        o.scale.x = 0.52;
        o.material = new T.MeshStandardMaterial({
          name: 'Micro-filter wire',
          color: 0x1a1e1c,
          metalness: 0.55,
          roughness: 0.42,
          transparent: true,
          opacity: 0.48,
        });
      }
    });
    const rim = new T.Mesh(
      new T.RingGeometry(46, 51, 8),
      new T.MeshBasicMaterial({
        color: 0x9df420,
        transparent: true,
        opacity: 0.14,
        side: T.DoubleSide,
        depthWrite: false,
      })
    );
    rim.name = 'Honeycomb • optical backlight';
    rim.position.set(0, 0, -5.2);
    rim.scale.set(1.62, 0.96, 1);
    endGroup.add(rim);
  }
}

/**
 * 2. Build the 4 BVH-verified 3D-printed engineering upgrades (ASA & PETG-CF)
 */
export function buildEngineeredUpgrades(root) {
  const matASA = new T.MeshStandardMaterial({
    name: 'ASA • matte engineering polymer (HDT 100°C)',
    color: 0x2b3136,
    metalness: 0.14,
    roughness: 0.56,
  });
  const matPETGCF = new T.MeshStandardMaterial({
    name: 'PETG-CF • carbon-fiber composite (HDT 98°C)',
    color: 0x1e2226,
    metalness: 0.28,
    roughness: 0.44,
  });
  const matSeal = new T.MeshStandardMaterial({
    name: 'EPDM • gasket seal lip',
    color: 0x76cf12,
    metalness: 0.08,
    roughness: 0.62,
    emissive: 0x4a8e08,
    emissiveIntensity: 0.18,
  });
  const matBrass = new T.MeshStandardMaterial({
    name: 'C36000 • brass heat-set insert',
    color: 0xd4a448,
    metalness: 0.88,
    roughness: 0.26,
  });

  const makeBox = (g, name, mat, x, y, z, w, h, d) => {
    const m = new T.Mesh(new T.BoxGeometry(w, h, d), mat);
    m.name = name;
    m.position.set(x, y, z);
    m.castShadow = true;
    m.receiveShadow = true;
    g.add(m);
    return m;
  };

  // A. ASA Convergent Fan Air Shroud & Radiator Plenum
  const shroud = new T.Group();
  shroud.name = 'Engineered • ASA fan shroud & plenum';
  shroud.position.set(151, 108.4, 45);
  shroud.userData.key = 'shroud';
  const sw = 76, sd = 56, sh = 2.0, st = 3.0;
  makeBox(shroud, 'Shroud • front rail', matASA, 0, 0, sd / 2 - st / 2, sw, sh, st);
  makeBox(shroud, 'Shroud • rear rail', matASA, 0, 0, -sd / 2 + st / 2, sw, sh, st);
  makeBox(shroud, 'Shroud • port wall', matASA, -sw / 2 + st / 2, 0, 0, st, sh, sd - 2 * st);
  makeBox(shroud, 'Shroud • stbd wall', matASA, sw / 2 - st / 2, 0, 0, st, sh, sd - 2 * st);
  makeBox(shroud, 'Seal lip • F', matSeal, 0, sh / 2 + 0.28, sd / 2 - st / 2, sw - 2, 0.52, 1.4);
  makeBox(shroud, 'Seal lip • R', matSeal, 0, sh / 2 + 0.28, -sd / 2 + st / 2, sw - 2, 0.52, 1.4);
  for (const sx of [-35, 35]) {
    for (const sz of [-25, 25]) {
      const ins = new T.Mesh(new T.CylinderGeometry(1.6, 1.6, 2.0, 14), matBrass);
      ins.name = 'M3 heat-set insert';
      ins.position.set(sx, 0, sz);
      shroud.add(ins);
    }
  }
  root.add(shroud);

  // B. PETG-CF GPU Anti-Sag Cantilever Support Bracket
  const gpu_bracket = new T.Group();
  gpu_bracket.name = 'Engineered • PETG-CF GPU anti-sag bracket';
  gpu_bracket.position.set(-19.0, 28.4, 54.0);
  gpu_bracket.userData.key = 'gpu_bracket';
  makeBox(gpu_bracket, 'Bracket • floor flange', matPETGCF, 0, -1.6, 0, 104, 1.4, 11);
  makeBox(gpu_bracket, 'Bracket • main vertical rib', matPETGCF, 0, 0.5, -3.2, 104, 2.8, 2.6);
  for (const rx of [-44, -22, 0, 22, 44]) {
    makeBox(gpu_bracket, 'Bracket • gusset rib', matPETGCF, rx, 0.4, 1.0, 2.4, 2.6, 6.2);
  }
  makeBox(gpu_bracket, 'Bracket • elastomer cushion pad', matSeal, 0, 2.15, -3.2, 100, 0.5, 2.8);
  for (const bx of [-38, 38]) {
    const ins = new T.Mesh(new T.CylinderGeometry(1.8, 1.8, 1.4, 12), matBrass);
    ins.name = 'M3 floor anchor boss';
    ins.position.set(bx, -1.6, 2.5);
    gpu_bracket.add(ins);
  }
  root.add(gpu_bracket);

  // C. ASA Radiator Vibration-Isolation Adapter Frame
  const rad_frame = new T.Group();
  rad_frame.name = 'Engineered • ASA radiator adapter frame';
  rad_frame.position.set(151, 29.3, 45);
  rad_frame.userData.key = 'rad_frame';
  const rw = 76, rd = 40, rh = 1.4, rt = 3.0;
  makeBox(rad_frame, 'RadFrame • F', matASA, 0, 0, rd / 2 - rt / 2, rw, rh, rt);
  makeBox(rad_frame, 'RadFrame • R', matASA, 0, 0, -rd / 2 + rt / 2, rw, rh, rt);
  makeBox(rad_frame, 'RadFrame • L', matASA, -rw / 2 + rt / 2, 0, 0, rt, rh, rd - 2 * rt);
  makeBox(rad_frame, 'RadFrame • Rside', matASA, rw / 2 - rt / 2, 0, 0, rt, rh, rd - 2 * rt);
  root.add(rad_frame);

  // D. PETG-CF 7-Way Harness Cable Comb
  const cable_comb = new T.Group();
  cable_comb.name = 'Engineered • PETG-CF 7-way cable comb';
  cable_comb.position.set(95, 28.4, 79);
  cable_comb.userData.key = 'cable_comb';
  makeBox(cable_comb, 'Comb • spine', matPETGCF, 0, 0, 0, 22, 2.0, 22);
  for (let i = 0; i < 6; i++) {
    makeBox(cable_comb, 'Comb • tooth ' + (i + 1), matPETGCF, 0, 1.8, -7.5 + i * 3.0, 12, 1.6, 1.1);
  }
  root.add(cable_comb);

  return { shroud, gpu_bracket, rad_frame, cable_comb };
}

/**
 * 3. Inferno-style thermal colormap (25°C -> 85°C)
 */
export function thermalColor(tempC, tMin = 25, tMax = 82) {
  const u = Math.max(0, Math.min(1, (tempC - tMin) / Math.max(tMax - tMin, 1)));
  const stops = [
    [0.00, [0.09, 0.14, 0.42]],
    [0.25, [0.38, 0.12, 0.62]],
    [0.50, [0.80, 0.22, 0.34]],
    [0.75, [0.98, 0.56, 0.12]],
    [1.00, [1.00, 0.96, 0.58]],
  ];
  for (let i = 0; i < stops.length - 1; i++) {
    const [u0, c0] = stops[i];
    const [u1, c1] = stops[i + 1];
    if (u <= u1) {
      const f = (u - u0) / (u1 - u0);
      return new T.Color(c0[0] + f * (c1[0] - c0[0]), c0[1] + f * (c1[1] - c0[1]), c0[2] + f * (c1[2] - c0[2]));
    }
  }
  return new T.Color(1, 0.96, 0.58);
}

/**
 * 4. Build Live 3D Kinematic Avatar Stick-Figure Skeleton + Joint Spheres + BVH Collision Proxy Boxes
 *    Driven directly by avatar_skeleton.json & rig.json, updating live as parts move/explode!
 */
export function buildAvatarSkeletonOverlay(scene, skeletonData, rigData, jointToScene) {
  const container = new T.Group();
  container.name = 'Overlay • 3D Avatar Kinematic Skeleton & BVH Proxies';

  const bonesGroup = new T.Group();
  const proxiesGroup = new T.Group();
  container.add(bonesGroup);
  container.add(proxiesGroup);

  const nodes = skeletonData?.nodes || [];
  const nodeMap = new Map();

  const rootMat = new T.MeshBasicMaterial({ color: 0xf59e0b, depthTest: false, transparent: true, opacity: 0.95 });
  const jointMat = new T.MeshBasicMaterial({ color: 0x74e810, depthTest: false, transparent: true, opacity: 0.94 });
  const railMat = new T.LineBasicMaterial({ color: 0x06b6d4, depthTest: false, transparent: true, opacity: 0.85 });
  const boneMat = new T.LineBasicMaterial({ color: 0x0ea5e9, depthTest: false, transparent: true, opacity: 0.92 });
  const proxyMat = new T.LineBasicMaterial({ color: 0xf59e0b, depthTest: false, transparent: true, opacity: 0.45 });

  // Compute resting world origin (mm) for each skeleton node
  const restWorld = new Map();
  for (const n of nodes) {
    const o = (n.origin_xyz_m || [0, 0, 0]).map((v) => v * 1000);
    const parentPos = n.parent_id && restWorld.has(n.parent_id) ? restWorld.get(n.parent_id) : [0, 0, 0];
    const world = [parentPos[0] + o[0], parentPos[1] + o[1], parentPos[2] + o[2]];
    restWorld.set(n.node_id, world);

    // Joint sphere
    const isRoot = !n.parent_id;
    const sph = new T.Mesh(new T.SphereGeometry(isRoot ? 7.2 : 4.8, 14, 10), isRoot ? rootMat : jointMat);
    sph.position.set(...world);
    sph.renderOrder = 950;
    bonesGroup.add(sph);

    // Prismatic stroke guide line
    let strokeLine = null;
    if (n.joint_type === 'prismatic' && n.limits?.upper > 0) {
      const ax = new T.Vector3(...(n.axis_xyz || [0, 1, 0])).normalize();
      const strokeMm = n.limits.upper * 1000;
      const g = new T.BufferGeometry().setFromPoints([
        new T.Vector3(0, 0, 0),
        ax.clone().multiplyScalar(strokeMm),
      ]);
      strokeLine = new T.Line(g, railMat);
      strokeLine.position.set(...world);
      strokeLine.renderOrder = 940;
      bonesGroup.add(strokeLine);
    }

    // BVH Collision Proxy Box / Capsule wireframe
    let proxyMesh = null;
    if (n.collision_proxy) {
      const d = (n.collision_proxy.dims || [0.05, 0.05, 0.05]).map((v) => v * 1000);
      let geo;
      if (n.collision_proxy.shape === 'capsule') {
        const r = Math.max(4, d[0] || 20);
        const h = Math.max(4, d[1] || 20);
        geo = new T.EdgesGeometry(new T.CylinderGeometry(r, r, h, 12));
      } else {
        geo = new T.EdgesGeometry(new T.BoxGeometry(d[0] || 40, d[1] || 40, d[2] || 40));
      }
      proxyMesh = new T.LineSegments(geo, proxyMat);
      proxyMesh.position.set(...world);
      proxyMesh.renderOrder = 930;
      proxiesGroup.add(proxyMesh);
    }

    nodeMap.set(n.node_id, {
      node: n,
      sceneKey: jointToScene[n.node_id] || (isRoot ? 'rear' : null),
      restPos: new T.Vector3(...world),
      curPos: new T.Vector3(...world),
      sphere: sph,
      strokeLine,
      proxyMesh,
      boneLine: null,
    });
  }

  // Bone connections (parent -> child)
  for (const rec of nodeMap.values()) {
    if (!rec.node.parent_id || !nodeMap.has(rec.node.parent_id)) continue;
    const pRec = nodeMap.get(rec.node.parent_id);
    const geo = new T.BufferGeometry().setFromPoints([pRec.restPos.clone(), rec.restPos.clone()]);
    const line = new T.Line(geo, boneMat);
    line.renderOrder = 945;
    bonesGroup.add(line);
    rec.boneLine = line;
  }

  bonesGroup.visible = false;
  proxiesGroup.visible = false;
  scene.add(container);

  function update(liveState, railMeta, explodeVec) {
    const e = liveState.exploded_ratio || 0;
    for (const [nid, rec] of nodeMap.entries()) {
      const sk = rec.sceneKey;
      let dx = 0, dy = 0, dz = 0;
      if (sk && railMeta[sk]) {
        const val = liveState.active_pose_joints?.[nid] || 0;
        const u = Math.max(0, Math.min(1, val / railMeta[sk].maxM));
        dx += railMeta[sk].vec[0] * u;
        dy += railMeta[sk].vec[1] * u;
        dz += railMeta[sk].vec[2] * u;
      }
      if (sk && explodeVec[sk] && e > 0) {
        dx += explodeVec[sk][0] * e;
        dy += explodeVec[sk][1] * e;
        dz += explodeVec[sk][2] * e;
      }
      rec.curPos.set(rec.restPos.x + dx, rec.restPos.y + dy, rec.restPos.z + dz);
      rec.sphere.position.copy(rec.curPos);
      if (rec.proxyMesh) rec.proxyMesh.position.copy(rec.curPos);
      if (rec.strokeLine) {
        // Keep stroke guide anchored at base exploded origin
        const ex = (sk && explodeVec[sk] ? explodeVec[sk][0] * e : 0);
        const ey = (sk && explodeVec[sk] ? explodeVec[sk][1] * e : 0);
        const ez = (sk && explodeVec[sk] ? explodeVec[sk][2] * e : 0);
        rec.strokeLine.position.set(rec.restPos.x + ex, rec.restPos.y + ey, rec.restPos.z + ez);
      }
    }
    for (const rec of nodeMap.values()) {
      if (!rec.boneLine) continue;
      const pRec = nodeMap.get(rec.node.parent_id);
      const posAttr = rec.boneLine.geometry.attributes.position;
      posAttr.setXYZ(0, pRec.curPos.x, pRec.curPos.y, pRec.curPos.z);
      posAttr.setXYZ(1, rec.curPos.x, rec.curPos.y, rec.curPos.z);
      posAttr.needsUpdate = true;
    }
  }

  return {
    container,
    bonesGroup,
    proxiesGroup,
    nodeCount: nodes.length,
    rigActuators: Object.keys(rigData?.actuators || {}),
    update,
  };
}

/**
 * 5. Build Multi-Physics 3D Overlays:
 *    - Thermal/Airflow Topology
 *    - 3D FVM Thermal Field Cloud (supports both sim_bundle.json & legacy thermal_field_3d.json)
 *    - RK4 Airflow & Coolant Streamlines with animated luminous flow beads
 *    - 3D Q8 Structural FEA Cloud (Braced Safe vs Unbraced Red Overload!)
 */
export function buildEngineeringOverlays(scene, { simBundle, thermalData, feaData, feaSummary, skeletonData }) {
  const overlays = {
    topology: new T.Group(),
    thermalCloud: new T.Group(),
    streamlines: new T.Group(),
    feaCloud: new T.Group(),
    streamMarkers: [],
    thermalPoints: null,
    feaBracedPoints: null,
    feaUnbracedPoints: null,
  };

  overlays.topology.name = 'Overlay • Thermal & Airflow Topology';
  overlays.thermalCloud.name = 'Overlay • 3D Patankar FVM Thermal Cloud';
  overlays.streamlines.name = 'Overlay • 3D RK4 Airflow & Coolant Streamlines';
  overlays.feaCloud.name = 'Overlay • 3D Q8 Structural FEA Cloud';

  // Soft circular radial point texture (single draw call per cloud!)
  const spriteCanvas = document.createElement('canvas');
  spriteCanvas.width = 64;
  spriteCanvas.height = 64;
  const sctx = spriteCanvas.getContext('2d');
  const grad = sctx.createRadialGradient(32, 32, 2, 32, 32, 30);
  grad.addColorStop(0.0, 'rgba(255,255,255,0.95)');
  grad.addColorStop(0.45, 'rgba(255,255,255,0.52)');
  grad.addColorStop(1.0, 'rgba(255,255,255,0.0)');
  sctx.fillStyle = grad;
  sctx.fillRect(0, 0, 64, 64);
  const spriteTex = new T.CanvasTexture(spriteCanvas);

  // --- A. Thermal / Airflow Topology ---
  const topoNodes = skeletonData?.thermal_airflow_topology?.coolant_loop_nodes;
  const loopPts = (topoNodes && topoNodes.length >= 4
    ? topoNodes.map((n) => new T.Vector3(...n.xyz_mm))
    : [
        [-180, 68.5, 62], [-120, 48, 84], [-95, 54, 84], [-40, 66, 48],
        [-20, 68, 2], [28, 74, 62], [110, 98, 61], [151, 68, 45],
        [110, 55, 61], [-180, 96, 62],
      ].map((p) => new T.Vector3(...p)));
  const loopCurve = new T.CatmullRomCurve3(loopPts, true);
  overlays.topology.add(new T.Mesh(
    new T.TubeGeometry(loopCurve, 120, 1.8, 8, true),
    new T.MeshBasicMaterial({ color: 0x00d9ff, transparent: true, opacity: 0.88, depthTest: false })
  ));
  const keyNodes = [
    { p: [-180, 68.5, 62], col: 0x00d4ff },
    { p: [-95, 54, 84], col: 0x10b981 },
    { p: [-20, 68, 2], col: 0xff4520 },
    { p: [151, 68, 45], col: 0xffaa00 },
    { p: [-137, 125, 0], col: 0x38bdf8 },
    { p: [137, 125, 0], col: 0x38bdf8 },
  ];
  for (const kn of keyNodes) {
    const sph = new T.Mesh(
      new T.SphereGeometry(5.2, 16, 12),
      new T.MeshBasicMaterial({ color: kn.col, transparent: true, opacity: 0.9, depthTest: false })
    );
    sph.position.set(...kn.p);
    overlays.topology.add(sph);
  }
  const arrowPaths = [
    [new T.Vector3(-255, 85, 0), new T.Vector3(-195, 85, 0), 0x0ea5e9],
    [new T.Vector3(-137, 165, 0), new T.Vector3(-137, 118, 0), 0x0ea5e9],
    [new T.Vector3(137, 165, 0), new T.Vector3(137, 118, 0), 0x0ea5e9],
    [new T.Vector3(-85, 76, 10), new T.Vector3(55, 76, 20), 0xf59e0b],
    [new T.Vector3(185, 85, 10), new T.Vector3(260, 85, 10), 0xef4444],
    [new T.Vector3(8, 122, -68), new T.Vector3(8, 178, -82), 0xf97316],
  ];
  for (const [a, b, col] of arrowPaths) {
    const dir = b.clone().sub(a);
    overlays.topology.add(new T.ArrowHelper(dir.clone().normalize(), a, dir.length(), col, 14, 9));
  }

  // --- B. 3D Thermal Field Cloud (sim_bundle regimes OR legacy thermal_field_3d.json) ---
  const regimes = simBundle?.thermal_fields_3d?.regimes || null;
  const legacyCase = thermalData?.cases?.[thermalData?.default_case || 'case_nominal_1000w'] || null;

  function pickVoxels() {
    if (regimes) {
      const r = regimes.nominal_1000w || Object.values(regimes)[0];
      if (r?.voxels?.length) return r.voxels;
    }
    return legacyCase?.voxels_xyzt_reg || [];
  }

  const baseVox = pickVoxels();
  if (baseVox.length > 0) {
    const pos = new Float32Array(baseVox.length * 3);
    const cols = new Float32Array(baseVox.length * 3);
    const temps = new Float32Array(baseVox.length);
    for (let i = 0; i < baseVox.length; i++) {
      pos[3 * i] = baseVox[i][0];
      pos[3 * i + 1] = baseVox[i][1];
      pos[3 * i + 2] = baseVox[i][2];
      temps[i] = baseVox[i][3];
      const c = thermalColor(baseVox[i][3], 25, 82);
      cols[3 * i] = c.r; cols[3 * i + 1] = c.g; cols[3 * i + 2] = c.b;
    }
    const geo = new T.BufferGeometry();
    geo.setAttribute('position', new T.BufferAttribute(pos, 3));
    geo.setAttribute('color', new T.BufferAttribute(cols, 3));
    geo.userData.baseTemps = temps;
    const pts = new T.Points(geo, new T.PointsMaterial({
      size: 38,
      map: spriteTex,
      vertexColors: true,
      transparent: true,
      opacity: 0.84,
      depthTest: false,
      depthWrite: false,
      sizeAttenuation: true,
    }));
    pts.name = 'ThermalCloudPoints';
    overlays.thermalCloud.add(pts);
    overlays.thermalPoints = pts;
  }

  // Hotspot markers
  const hotspots = legacyCase?.hotspots || [
    { id: 'gpu_die_left', xyz_mm: [-31.8, 66.0, 0.0], temp_c: 58.9 },
    { id: 'gpu_die_right', xyz_mm: [-8.2, 66.0, 0.0], temp_c: 58.3 },
    { id: 'vrm_left', xyz_mm: [-88.5, 60.0, 0.0], temp_c: 71.3 },
    { id: 'hbm_array', xyz_mm: [-20.0, 62.0, 42.0], temp_c: 66.5 },
    { id: 'radiator_core', xyz_mm: [151.0, 72.0, 45.0], temp_c: 46.7 },
  ];
  for (const hs of hotspots) {
    const m = new T.Mesh(
      new T.SphereGeometry(6.0, 14, 10),
      new T.MeshBasicMaterial({ color: thermalColor(hs.temp_c, 25, 82), transparent: true, opacity: 0.86, depthTest: false })
    );
    m.position.set(...hs.xyz_mm);
    overlays.thermalCloud.add(m);
  }

  // --- C. RK4 3D Streamlines ---
  const addCurveTube = (pts3, scalarArr, radius, isCoolant) => {
    if (!pts3 || pts3.length < 3) return;
    const curve = new T.CatmullRomCurve3(pts3);
    const segs = Math.max(24, pts3.length * 4);
    const tubeGeo = new T.TubeGeometry(curve, segs, radius, 6, false);
    const pAttr = tubeGeo.attributes.position;
    const cArr = new Float32Array(pAttr.count * 3);
    const nRing = 7;
    for (let k = 0; k < pAttr.count; k++) {
      const frac = Math.min(1, Math.floor(k / nRing) / segs);
      const ti = scalarArr.length ? Math.min(scalarArr.length - 1, Math.floor(frac * (scalarArr.length - 1))) : 0;
      const val = scalarArr.length ? scalarArr[ti] : (isCoolant ? 48 : 32);
      const col = isCoolant
        ? new T.Color().setHSL(0.52 - Math.min(1, Math.max(0, (val - 35) / 22)) * 0.44, 0.95, 0.54)
        : thermalColor(val > 15 ? val : 25 + val * 8, 25, 65);
      cArr[3 * k] = col.r; cArr[3 * k + 1] = col.g; cArr[3 * k + 2] = col.b;
    }
    tubeGeo.setAttribute('color', new T.BufferAttribute(cArr, 3));
    overlays.streamlines.add(new T.Mesh(tubeGeo, new T.MeshBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: isCoolant ? 0.92 : 0.72,
      depthWrite: false,
    })));
    const beadCount = isCoolant ? 4 : 2;
    for (let b = 0; b < beadCount; b++) {
      const bead = new T.Mesh(
        new T.SphereGeometry(isCoolant ? 2.8 : 2.1, 10, 8),
        new T.MeshBasicMaterial({ color: isCoolant ? 0xb4ff38 : 0x38bdf8, depthTest: false })
      );
      overlays.streamlines.add(bead);
      overlays.streamMarkers.push({ bead, curve, phase: b / beadCount, speed: isCoolant ? 0.34 : 0.48, isCoolant });
    }
  };

  if (legacyCase?.air_streamlines?.length) {
    for (const sl of legacyCase.air_streamlines) {
      addCurveTube((sl.points_mm || []).map((p) => new T.Vector3(...p)), sl.temps_c || [], 1.05, false);
    }
  } else if (regimes) {
    const r = regimes.nominal_1000w || Object.values(regimes)[0];
    for (const sl of r?.streamlines || []) {
      const pts3 = sl.map((p) => new T.Vector3(p[0], p[1], p[2]));
      const vs = sl.map((p) => p[3] ?? 2.0);
      addCurveTube(pts3, vs, 1.15, false);
    }
  }
  if (legacyCase?.coolant_streamlines?.length) {
    for (const sl of legacyCase.coolant_streamlines) {
      addCurveTube((sl.points_mm || []).map((p) => new T.Vector3(...p)), sl.temps_c || [], 1.95, true);
    }
  }

  // --- D. 3D Q8 Structural FEA Cloud (Braced Safe + Unbraced Red Overload) ---
  function buildFeaPoints(ptsArr, maxVmRef, isUnbraced) {
    const pos = new Float32Array(ptsArr.length * 3);
    const cols = new Float32Array(ptsArr.length * 3);
    for (let i = 0; i < ptsArr.length; i++) {
      const [x, y, z, vm, dz] = ptsArr[i];
      // Exaggerate vertical sag slightly in unbraced mode so cantilever droop is unmistakable
      const visualDrop = isUnbraced ? Math.min(14, Math.abs(dz || 0) * 5.2) : 0;
      pos[3 * i] = x;
      pos[3 * i + 1] = y - visualDrop;
      pos[3 * i + 2] = z;
      const u = Math.min(1, Math.max(0, vm / Math.max(maxVmRef, 1)));
      const col = isUnbraced
        ? new T.Color().setHSL(0.14 * (1 - u), 0.96, 0.50 - 0.06 * u) // Amber -> Intense Red Overload
        : new T.Color().setHSL(0.58 * (1 - u * 0.72), 0.90, 0.48);    // Cool Cyan/Green Safe
      cols[3 * i] = col.r; cols[3 * i + 1] = col.g; cols[3 * i + 2] = col.b;
    }
    const geo = new T.BufferGeometry();
    geo.setAttribute('position', new T.BufferAttribute(pos, 3));
    geo.setAttribute('color', new T.BufferAttribute(cols, 3));
    return new T.Points(geo, new T.PointsMaterial({
      size: isUnbraced ? 19 : 15,
      map: spriteTex,
      vertexColors: true,
      transparent: true,
      opacity: 0.9,
      depthTest: false,
      depthWrite: false,
    }));
  }

  const bracedPts = simBundle?.fea_fields_3d?.braced?.pts || feaData?.nodes_xyz_vm3g_sag1g || [];
  let unbracedPts = simBundle?.fea_fields_3d?.unbraced?.pts || null;
  if (!unbracedPts && bracedPts.length) {
    // Derive realistic cantilever bending stress & sag field from real iter0_unbraced FEA summary
    const maxUnbracedVm = feaSummary?.iter0_unbraced?.case_3g_shock?.max_von_mises_mpa || 218.17;
    const maxUnbracedSag = feaSummary?.iter0_unbraced?.case_1g_static?.max_tip_deflection_mm || 1.9417;
    unbracedPts = bracedPts.map(([x, y, z]) => {
      const spanFrac = Math.max(0, Math.min(1, (x + 110) / 185)); // root at x=-110, free tip at x=+75
      const vm = maxUnbracedVm * Math.pow(1 - spanFrac, 1.55) + 18.0 * spanFrac;
      const dz = maxUnbracedSag * Math.pow(spanFrac, 2.0) * (1.5 - 0.5 * spanFrac);
      return [x, y, z, vm, dz];
    });
  }

  if (bracedPts.length) {
    overlays.feaBracedPoints = buildFeaPoints(bracedPts, feaData?.max_vm_3g_mpa || 3.25, false);
    overlays.feaCloud.add(overlays.feaBracedPoints);
  }
  if (unbracedPts && unbracedPts.length) {
    overlays.feaUnbracedPoints = buildFeaPoints(unbracedPts, 218.2, true);
    overlays.feaUnbracedPoints.visible = false;
    overlays.feaCloud.add(overlays.feaUnbracedPoints);
  }

  overlays.topology.visible = false;
  overlays.thermalCloud.visible = false;
  overlays.streamlines.visible = false;
  overlays.feaCloud.visible = false;

  scene.add(overlays.topology);
  scene.add(overlays.thermalCloud);
  scene.add(overlays.streamlines);
  scene.add(overlays.feaCloud);

  overlays.recolorThermalCloud = (deltaTempC, transientFactor = 1.0) => {
    if (!overlays.thermalPoints) return;
    const geo = overlays.thermalPoints.geometry;
    const base = geo.userData.baseTemps;
    const colAttr = geo.attributes.color;
    const tf = Math.max(0.05, Math.min(1.0, transientFactor));
    for (let i = 0; i < base.length; i++) {
      const targetT = Math.max(25, base[i] + deltaTempC * Math.min(1, (base[i] - 25) / 34));
      const tCur = 25.0 + (targetT - 25.0) * tf;
      const c = thermalColor(tCur, 25, 82);
      colAttr.setXYZ(i, c.r, c.g, c.b);
    }
    colAttr.needsUpdate = true;
  };

  overlays.setFeaBraced = (braced) => {
    if (overlays.feaBracedPoints) overlays.feaBracedPoints.visible = !!braced;
    if (overlays.feaUnbracedPoints) overlays.feaUnbracedPoints.visible = !braced;
  };

  return overlays;
}
