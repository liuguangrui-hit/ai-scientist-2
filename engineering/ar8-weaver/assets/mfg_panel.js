// AR-8 Weaver Module D · Interactive Manufacturing, Slicer, CNC CAM & Assembly Center (SOP v1.1)
// Loads ./data/{assembly_guide,bom_summary,mfg_preview}.json and ./downloads/downloads_manifest.json

function clampVal(x, lo, hi) {
  return x < lo ? lo : x > hi ? hi : x;
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function createMfgWorkbench({ container, scene, THREE, callbacks = {} }) {
  const data = {
    assembly: null,
    bom: null,
    mfg: null,
    downloads: null,
    loadedFlags: { assembly: false, bom: false, mfg: false, downloads: false },
  };

  const mfgState = {
    subtab: 'assembly',      // 'assembly' | 'cam' | 'bom' | 'downloads'
    previewMode: 'robot',    // 'robot' | 'fdm' | 'cnc'
    assemblyStep: 1,         // 1..10
    assemblyPlaying: false,
    assemblyTimer: 0,
    slicerLayer: 14,         // 1..24 (1-based)
    slicerPlaying: false,
    slicerTimer: 0,
    slicerHeadU: 0,
    cncPartIndex: 0,         // 0 or 1
    cncPlaying: true,
    cncProgress: 0.35,       // 0..1
    bomCategory: 'ALL',
    bomSearch: '',
  };

  // ============================================================================
  // 3D WebGL2 FDM Build Plate + Real PrusaSlicer 24-Layer Contour Visualizer
  // ============================================================================
  const fdmGroup = new THREE.Group();
  fdmGroup.name = 'Cantus_FDM_Slicer_Scene';
  fdmGroup.visible = false;
  scene.add(fdmGroup);

  const fdmLayerMeshes = [];
  const fdmLayerSegments = []; // per layer: array of [x1,y,z1, x2,y,z2] in GLB scene coords
  let fdmNozzleGroup = null;

  // Map 256 mm build plate -> 1.16 GLB units centered at (0, 0, 0)
  const FDM_SCALE = 1.16 / 256.0;
  const FDM_BED_HALF = 128.0;

  function fdmMmToScene(xMm, yMm, zMm) {
    return [
      (xMm - FDM_BED_HALF) * FDM_SCALE,
      0.014 + zMm * FDM_SCALE,
      (yMm - FDM_BED_HALF) * FDM_SCALE,
    ];
  }

  function buildFdmSlicer3D() {
    fdmGroup.clear();
    fdmLayerMeshes.length = 0;
    fdmLayerSegments.length = 0;

    const bedSize = 256 * FDM_SCALE;

    // Matte PEI Textured Spring-Steel Build Plate (256 x 256 mm)
    const plateBase = new THREE.Mesh(
      new THREE.BoxGeometry(bedSize + 0.04, 0.014, bedSize + 0.04),
      new THREE.MeshStandardMaterial({ color: 0x1e2532, roughness: 0.62, metalness: 0.32 })
    );
    plateBase.position.y = 0.007;
    plateBase.receiveShadow = true;
    fdmGroup.add(plateBase);

    // Front PEI tab
    const tab = new THREE.Mesh(
      new THREE.BoxGeometry(0.18, 0.012, 0.048),
      new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.45, metalness: 0.45 })
    );
    tab.position.set(0, 0.006, bedSize * 0.5 + 0.042);
    fdmGroup.add(tab);

    // 16x16 mm build plate silkscreen grid
    const gPts = [];
    const half = bedSize * 0.5;
    const step = bedSize / 16;
    for (let i = 0; i <= 16; i++) {
      const p = -half + i * step;
      gPts.push(p, 0.0146, -half, p, 0.0146, half);
      gPts.push(-half, 0.0146, p, half, 0.0146, p);
    }
    const gGeo = new THREE.BufferGeometry();
    gGeo.setAttribute('position', new THREE.Float32BufferAttribute(gPts, 3));
    fdmGroup.add(new THREE.LineSegments(
      gGeo,
      new THREE.LineBasicMaterial({ color: 0x64748b, transparent: true, opacity: 0.42 })
    ));

    // Crisp outer perimeter border (256x256 mm safe printable envelope)
    const bPts = [
      new THREE.Vector3(-half, 0.0155, -half),
      new THREE.Vector3(half, 0.0155, -half),
      new THREE.Vector3(half, 0.0155, half),
      new THREE.Vector3(-half, 0.0155, half),
      new THREE.Vector3(-half, 0.0155, -half),
    ];
    fdmGroup.add(new THREE.Line(
      new THREE.BufferGeometry().setFromPoints(bPts),
      new THREE.LineBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.92 })
    ));

    // Extruder Hotend Nozzle indicator
    fdmNozzleGroup = new THREE.Group();
    const cone = new THREE.Mesh(
      new THREE.ConeGeometry(0.014, 0.036, 12),
      new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.25, metalness: 0.85 })
    );
    cone.rotation.x = Math.PI;
    cone.position.y = 0.018;
    const block = new THREE.Mesh(
      new THREE.BoxGeometry(0.042, 0.026, 0.034),
      new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.3, metalness: 0.8 })
    );
    block.position.y = 0.049;
    const glow = new THREE.Mesh(
      new THREE.SphereGeometry(0.009, 10, 10),
      new THREE.MeshBasicMaterial({ color: 0x38bdf8 })
    );
    glow.position.y = 0.002;
    fdmNozzleGroup.add(cone, block, glow);
    fdmGroup.add(fdmNozzleGroup);

    // Build LineSegments for all real PrusaSlicer sampled layers
    const layers = data.mfg?.slicer_preview?.sampled_layers || [];
    for (let li = 0; li < layers.length; li++) {
      const layer = layers[li];
      const zMm = Number(layer.z_mm || (li + 1) * 0.2);
      const segs = layer.segs || [];
      const verts = [];
      const segMeta = [];
      for (let si = 0; si < segs.length; si++) {
        const s = segs[si];
        if (!Array.isArray(s) || s.length < 4) continue;
        const p1 = fdmMmToScene(s[0], s[1], zMm);
        const p2 = fdmMmToScene(s[2], s[3], zMm);
        verts.push(p1[0], p1[1], p1[2], p2[0], p2[1], p2[2]);
        segMeta.push([p1[0], p1[1], p1[2], p2[0], p2[1], p2[2]]);
      }
      const lGeo = new THREE.BufferGeometry();
      lGeo.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
      const lMat = new THREE.LineBasicMaterial({
        color: 0x38bdf8,
        transparent: true,
        opacity: 0.72,
      });
      const lines = new THREE.LineSegments(lGeo, lMat);
      fdmGroup.add(lines);
      fdmLayerMeshes.push(lines);
      fdmLayerSegments.push(segMeta);
    }

    updateFdmLayerVisuals();
  }

  function updateFdmLayerVisuals() {
    const count = fdmLayerMeshes.length;
    if (count === 0) return;
    const activeIdx = clampVal(mfgState.slicerLayer - 1, 0, count - 1);

    for (let i = 0; i < count; i++) {
      const m = fdmLayerMeshes[i];
      if (i < activeIdx) {
        m.visible = true;
        // Depth-graded carbon/cobalt tone for completed PA12-CF15 extrusion layers
        const frac = i / Math.max(1, count - 1);
        m.material.color.setRGB(0.14 + 0.14 * frac, 0.34 + 0.24 * frac, 0.62 + 0.25 * frac);
        m.material.opacity = 0.56;
      } else if (i === activeIdx) {
        m.visible = true;
        m.material.color.setHex(0xf97316); // Vivid hot extrusion orange for active layer
        m.material.opacity = 1.0;
      } else {
        m.visible = false;
      }
    }

    positionFdmNozzle(activeIdx, mfgState.slicerHeadU);
  }

  function positionFdmNozzle(layerIdx, u) {
    if (!fdmNozzleGroup) return;
    const segs = fdmLayerSegments[layerIdx];
    if (!segs || segs.length === 0) {
      fdmNozzleGroup.visible = false;
      return;
    }
    fdmNozzleGroup.visible = true;
    const f = clampVal(u, 0, 0.9999) * segs.length;
    const idx = Math.floor(f);
    const localT = f - idx;
    const seg = segs[idx];
    fdmNozzleGroup.position.set(
      seg[0] + (seg[3] - seg[0]) * localT,
      seg[1],
      seg[2] + (seg[5] - seg[2]) * localT
    );
  }

  // ============================================================================
  // 3D WebGL2 3-Axis CNC CAM Al 6061-T6 Stock & Rapid/Cut Toolpath Visualizer
  // ============================================================================
  const cncGroup = new THREE.Group();
  cncGroup.name = 'Cantus_CNC_CAM_Scene';
  cncGroup.visible = false;
  scene.add(cncGroup);

  let cncSpindleGroup = null;
  let cncToolTipMesh = null;
  let cncWaypoints = []; // [{ x, y, z, type }] in scene coordinates
  let cncScale = 0.01;
  let cncStockBottomZ = -4.0;

  function cncMmToScene(xMm, yMm, zMm) {
    // Map CNC (X right, Y rear, Z up) -> Three.js (X right, Y up, Z front)
    const baseH = 0.055;
    return [
      xMm * cncScale,
      baseH + (zMm - cncStockBottomZ) * cncScale,
      -yMm * cncScale,
    ];
  }

  function buildCncCam3D() {
    cncGroup.clear();
    cncWaypoints = [];

    const parts = data.mfg?.cnc_cam_preview?.parts || [];
    const part = parts[mfgState.cncPartIndex] || parts[0];
    if (!part) return;

    const stock = part.stock_mm || [80, 68, 5];
    const finished = part.finished_mm || [74, 62, 4];
    const zRange = part.stock_z_range_mm || [-4, 1];
    const maxDim = Math.max(stock[0], stock[1], 40);
    cncScale = 0.92 / maxDim;
    cncStockBottomZ = Number(zRange[0]);

    const sx = stock[0] * cncScale;
    const sz = stock[1] * cncScale;
    const sy = stock[2] * cncScale;
    const baseH = 0.055;

    // Machinist fixture vise base
    const fixture = new THREE.Mesh(
      new THREE.BoxGeometry(sx + 0.16, baseH, sz + 0.16),
      new THREE.MeshStandardMaterial({ color: 0x262f3f, roughness: 0.55, metalness: 0.55 })
    );
    fixture.position.y = baseH * 0.5;
    fixture.receiveShadow = true;
    cncGroup.add(fixture);

    // Translucent Al 6061-T6 raw billet stock
    const stockGeo = new THREE.BoxGeometry(sx, sy, sz);
    const stockMesh = new THREE.Mesh(
      stockGeo,
      new THREE.MeshPhysicalMaterial({
        color: 0xcbd5e1,
        roughness: 0.28,
        metalness: 0.72,
        transparent: true,
        opacity: 0.42,
        depthWrite: false,
      })
    );
    stockMesh.position.y = baseH + sy * 0.5;
    cncGroup.add(stockMesh);

    const stockWire = new THREE.LineSegments(
      new THREE.EdgesGeometry(stockGeo),
      new THREE.LineBasicMaterial({ color: 0x64748b, transparent: true, opacity: 0.7 })
    );
    stockWire.position.copy(stockMesh.position);
    cncGroup.add(stockWire);

    // Finished machined part boundary outline (cobalt)
    const fx = finished[0] * cncScale;
    const fz = finished[1] * cncScale;
    const fy = finished[2] * cncScale;
    const finWire = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.BoxGeometry(fx, fy, fz)),
      new THREE.LineBasicMaterial({ color: 0x0fb59b, transparent: true, opacity: 0.95 })
    );
    finWire.position.y = baseH + fy * 0.5;
    cncGroup.add(finWire);

    // Build Real Rapid (dashed amber) and Cut (vivid cyan/emerald) 3D toolpaths
    const rapidPts = [];
    const cutPtsA = [];
    const cutPtsB = [];

    const moves = part.moves || [];
    for (let mi = 0; mi < moves.length; mi++) {
      const mv = moves[mi];
      const pts = mv.pts || [];
      if (pts.length < 2) continue;
      const isRapid = mv.type === 'rapid';
      const altOp = (mi % 2 === 1);
      for (let pi = 0; pi < pts.length; pi++) {
        const sp = cncMmToScene(pts[pi][0], pts[pi][1], pts[pi][2]);
        cncWaypoints.push({ x: sp[0], y: sp[1], z: sp[2], type: mv.type, op: mv.op || '' });
        if (pi > 0) {
          const prev = cncMmToScene(pts[pi - 1][0], pts[pi - 1][1], pts[pi - 1][2]);
          if (isRapid) {
            rapidPts.push(prev[0], prev[1], prev[2], sp[0], sp[1], sp[2]);
          } else if (altOp) {
            cutPtsB.push(prev[0], prev[1], prev[2], sp[0], sp[1], sp[2]);
          } else {
            cutPtsA.push(prev[0], prev[1], prev[2], sp[0], sp[1], sp[2]);
          }
        }
      }
    }

    if (rapidPts.length > 0) {
      const rGeo = new THREE.BufferGeometry();
      rGeo.setAttribute('position', new THREE.Float32BufferAttribute(rapidPts, 3));
      const rLine = new THREE.LineSegments(
        rGeo,
        new THREE.LineDashedMaterial({ color: 0xd97706, dashSize: 0.022, gapSize: 0.014, transparent: true, opacity: 0.88 })
      );
      rLine.computeLineDistances();
      cncGroup.add(rLine);
    }
    if (cutPtsA.length > 0) {
      const cGeoA = new THREE.BufferGeometry();
      cGeoA.setAttribute('position', new THREE.Float32BufferAttribute(cutPtsA, 3));
      cncGroup.add(new THREE.LineSegments(
        cGeoA,
        new THREE.LineBasicMaterial({ color: 0x0891b2, transparent: true, opacity: 0.96 })
      ));
    }
    if (cutPtsB.length > 0) {
      const cGeoB = new THREE.BufferGeometry();
      cGeoB.setAttribute('position', new THREE.Float32BufferAttribute(cutPtsB, 3));
      cncGroup.add(new THREE.LineSegments(
        cGeoB,
        new THREE.LineBasicMaterial({ color: 0x0d8a5e, transparent: true, opacity: 0.96 })
      ));
    }

    // Animated 3-Flute ZrN Carbide Endmill + Collet Spindle
    cncSpindleGroup = new THREE.Group();
    const flute = new THREE.Mesh(
      new THREE.CylinderGeometry(0.016, 0.016, 0.12, 12),
      new THREE.MeshStandardMaterial({ color: 0xeab308, roughness: 0.22, metalness: 0.88 })
    );
    flute.position.y = 0.06;
    const collet = new THREE.Mesh(
      new THREE.CylinderGeometry(0.036, 0.024, 0.08, 16),
      new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.35, metalness: 0.78 })
    );
    collet.position.y = 0.16;
    const housing = new THREE.Mesh(
      new THREE.CylinderGeometry(0.052, 0.052, 0.10, 18),
      new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.28, metalness: 0.82 })
    );
    housing.position.y = 0.25;
    cncToolTipMesh = new THREE.Mesh(
      new THREE.SphereGeometry(0.012, 10, 10),
      new THREE.MeshBasicMaterial({ color: 0x06b6d4 })
    );
    cncToolTipMesh.position.y = 0;
    cncSpindleGroup.add(flute, collet, housing, cncToolTipMesh);
    cncGroup.add(cncSpindleGroup);

    positionCncSpindle(mfgState.cncProgress, 0);
  }

  function positionCncSpindle(progress, spinRad) {
    if (!cncSpindleGroup || cncWaypoints.length < 2) return;
    const f = clampVal(progress, 0, 0.9999) * (cncWaypoints.length - 1);
    const i0 = Math.floor(f);
    const i1 = Math.min(cncWaypoints.length - 1, i0 + 1);
    const t = f - i0;
    const a = cncWaypoints[i0];
    const b = cncWaypoints[i1];
    cncSpindleGroup.position.set(
      a.x + (b.x - a.x) * t,
      a.y + (b.y - a.y) * t,
      a.z + (b.z - a.z) * t
    );
    cncSpindleGroup.rotation.y = spinRad;
    if (cncToolTipMesh) {
      cncToolTipMesh.material.color.setHex(b.type === 'rapid' ? 0xf59e0b : 0x06b6d4);
    }
  }

  // ============================================================================
  // UI Rendering (4 Clean Sub-Tabs inside Module D)
  // ============================================================================
  function renderShell() {
    container.innerHTML = `
      <div class="mfg-section">
        <div class="section-label">
          <span>3D 视口制造预览切换</span>
          <span class="mono-dim">LIVE WEBGL2</span>
        </div>
        <div class="mfg-preview-bar" role="group" aria-label="制造三维预览模式">
          <button type="button" class="seg-btn active" data-pmode="robot">实体机器人</button>
          <button type="button" class="seg-btn" data-pmode="fdm">FDM 切片层纹</button>
          <button type="button" class="seg-btn" data-pmode="cnc">3 轴 CNC 刀路</button>
        </div>

        <div class="mfg-subtabs" role="tablist" aria-label="制造与装配子模块">
          <button type="button" class="mfg-subtab active" data-sub="assembly">装配引导</button>
          <button type="button" class="mfg-subtab" data-sub="cam">切片与刀路</button>
          <button type="button" class="mfg-subtab" data-sub="bom">BOM 清单</button>
          <button type="button" class="mfg-subtab" data-sub="downloads">工程下载</button>
        </div>

        <div id="mfg-sub-body" class="mfg-sub-body"></div>
      </div>
    `;

    container.querySelectorAll('[data-pmode]').forEach((btn) => {
      btn.addEventListener('click', () => setPreviewMode(btn.dataset.pmode));
    });
    container.querySelectorAll('[data-sub]').forEach((btn) => {
      btn.addEventListener('click', () => {
        mfgState.subtab = btn.dataset.sub;
        renderSubBody();
      });
    });
  }

  function renderSubBody() {
    container.querySelectorAll('[data-pmode]').forEach((b) => {
      b.classList.toggle('active', b.dataset.pmode === mfgState.previewMode);
    });
    container.querySelectorAll('[data-sub]').forEach((b) => {
      b.classList.toggle('active', b.dataset.sub === mfgState.subtab);
    });

    const host = container.querySelector('#mfg-sub-body');
    if (!host) return;

    if (mfgState.subtab === 'assembly') renderAssemblyTab(host);
    else if (mfgState.subtab === 'cam') renderCamTab(host);
    else if (mfgState.subtab === 'bom') renderBomTab(host);
    else renderDownloadsTab(host);
  }

  function renderAssemblyTab(host) {
    const guide = data.assembly;
    if (!guide || !Array.isArray(guide.steps)) {
      host.innerHTML = `<div class="muted-note">正在加载装配工艺引导 (assembly_guide.json)…</div>`;
      return;
    }
    const total = guide.steps.length;
    const idx = clampVal(mfgState.assemblyStep - 1, 0, total - 1);
    const step = guide.steps[idx];

    let partsHtml = '';
    for (const pt of (step.parts_involved || [])) {
      partsHtml += `<span class="part-pill">${escapeHtml(pt)}</span>`;
    }
    let instHtml = '';
    for (const line of (step.instructions || [])) {
      instHtml += `<li>${escapeHtml(line)}</li>`;
    }
    let torqueRows = '';
    for (const row of (guide.fastener_torque_table || [])) {
      torqueRows += `
        <tr>
          <td class="mono-cell">${escapeHtml(row.fastener)}</td>
          <td class="mono-cell">${row.torque_nm != null ? row.torque_nm.toFixed(2) + ' N·m' : '热熔/压装'}</td>
          <td class="mono-cell">×${row.qty}</td>
        </tr>
      `;
    }

    host.innerHTML = `
      <div class="asm-mod-banner">
        <strong>100% 模块化对称步足</strong> · 4 个水密 STL 覆盖全部 8 足 32 件 · 预计整机装调 ${guide.estimated_build_time_hr} h
      </div>

      <div class="asm-player-bar">
        <button type="button" id="asm-prev" class="mini-btn">‹ 上一步</button>
        <button type="button" id="asm-play" class="primary-btn compact-btn">${mfgState.assemblyPlaying ? '⏸ 暂停' : '▶ 自动装配'}</button>
        <button type="button" id="asm-next" class="mini-btn">下一步 ›</button>
        <span class="mono-strong asm-counter">步骤 ${idx + 1} / ${total}</span>
      </div>
      <input id="asm-scrubber" type="range" min="1" max="${total}" step="1" value="${idx + 1}" aria-label="装配步骤滑块">

      <div class="asm-step-card">
        <div class="asm-step-meta">
          <span class="tbl-tag">STEP ${step.step_id} · ${escapeHtml(step.phase_zh || step.phase)}</span>
          <span class="mono-dim">≈ ${step.duration_min} min</span>
        </div>
        <div class="asm-step-title">${escapeHtml(step.title_zh || step.title)}</div>

        <div class="asm-spec-row">
          <div><span class="mono-dim">紧固件</span><strong>${escapeHtml(step.fasteners || '—')}</strong></div>
          <div><span class="mono-dim">锁紧力矩</span><strong class="cobalt-txt">${step.torque_nm != null ? step.torque_nm.toFixed(2) + ' N·m' : '压装 / 标定'}</strong></div>
        </div>

        <div class="part-pill-wrap">${partsHtml}</div>

        <ol class="asm-inst-list">${instHtml}</ol>

        <div class="asm-qa-box">
          <span class="pass-pill">QA 检验</span>
          <span>${escapeHtml(step.qa_check || '')}</span>
        </div>
      </div>

      <details class="json-details">
        <summary>标准紧固件与力矩规范表 (${(guide.fastener_torque_table || []).length} 项)</summary>
        <table class="eng-table compact-tbl">
          <thead><tr><th>紧固件</th><th>力矩</th><th>数量</th></tr></thead>
          <tbody>${torqueRows}</tbody>
        </table>
      </details>
    `;

    host.querySelector('#asm-prev').addEventListener('click', () => setAssemblyStep(mfgState.assemblyStep - 1));
    host.querySelector('#asm-next').addEventListener('click', () => setAssemblyStep(mfgState.assemblyStep + 1));
    host.querySelector('#asm-play').addEventListener('click', () => playAssembly(!mfgState.assemblyPlaying));
    host.querySelector('#asm-scrubber').addEventListener('input', (e) => setAssemblyStep(Number(e.target.value)));
  }

  function renderCamTab(host) {
    const mfg = data.mfg;
    if (!mfg) {
      host.innerHTML = `<div class="muted-note">正在加载切片与 CNC 刀路数据 (mfg_preview.json)…</div>`;
      return;
    }
    const sp = mfg.slicer_preview || {};
    const cp = mfg.cnc_cam_preview || {};
    const layers = sp.sampled_layers || [];
    const curLayer = layers[clampVal(mfgState.slicerLayer - 1, 0, Math.max(0, layers.length - 1))] || {};
    const totals = sp.totals || {};

    const parts = cp.parts || [];
    const curPart = parts[mfgState.cncPartIndex] || parts[0] || {};
    let partBtns = '';
    for (let i = 0; i < parts.length; i++) {
      partBtns += `<button type="button" class="mini-btn ${i === mfgState.cncPartIndex ? 'active-mini' : ''}" data-cnc-part="${i}">${i === 0 ? '背负载荷板' : '膝关节加强轭'}</button>`;
    }

    let opsHtml = '';
    for (const op of (curPart.operations || [])) {
      opsHtml += `
        <tr>
          <td class="mono-cell">${escapeHtml(op.op)}</td>
          <td>${escapeHtml(op.desc)}</td>
          <td class="mono-cell">${escapeHtml(op.tool)} · ${op.mrr_cm3_min}</td>
        </tr>
      `;
    }

    host.innerHTML = `
      <div class="cam-card">
        <div class="section-label">
          <span>FDM 切片层纹预览 · ${escapeHtml(sp.material || 'PA12-CF15')}</span>
          <button type="button" id="cam-jump-fdm" class="mini-btn">${mfgState.previewMode === 'fdm' ? '● 正在 3D 预览' : '在 3D 中查看'}</button>
        </div>
        <div class="cam-kpi-row">
          <span><strong>${totals.plates || 4}</strong> 盘 / <strong>${totals.total_printed_parts || 49}</strong> 件</span>
          <span>净重 <strong>${Number(totals.net_installed_printed_mass_g || 720.32).toFixed(1)} g</strong></span>
          <span>总耗时 <strong>${Number(totals.total_print_time_hr || 89.65).toFixed(1)} h</strong></span>
        </div>
        <div class="slider-row">
          <div class="slider-head">
            <span>切片采样层 Layer ${mfgState.slicerLayer} / ${layers.length || 24}</span>
            <strong class="mono-strong">第 ${(curLayer.layer_idx ?? 0) + 1} / ${sp.total_layers || 158} 层 · Z = ${Number(curLayer.z_mm || 0.2).toFixed(1)} mm</strong>
          </div>
          <input id="fdm-layer-scrub" type="range" min="1" max="${Math.max(1, layers.length)}" step="1" value="${mfgState.slicerLayer}" aria-label="FDM 切片层数">
        </div>
        <div class="asm-player-bar">
          <button type="button" id="fdm-play-btn" class="primary-btn compact-btn">${mfgState.slicerPlaying ? '⏸ 暂停逐层打印' : '▶ 逐层生长动画'}</button>
          <span class="mono-dim">${escapeHtml(sp.slicer || 'PrusaSlicer 2.7.2')} · 256×256mm · 0 越界</span>
        </div>
      </div>

      <div class="cam-card">
        <div class="section-label">
          <span>3 轴 CNC CAM 刀路 · ${escapeHtml(curPart.material || 'Al 6061-T6')}</span>
          <button type="button" id="cam-jump-cnc" class="mini-btn">${mfgState.previewMode === 'cnc' ? '● 正在 3D 预览' : '在 3D 中查看'}</button>
        </div>
        <div class="cnc-badge-row">
          <span class="fea-badge">UGS / LinuxCNC (RS274NGC)</span>
          <span class="mono-dim">工时 ${escapeHtml(curPart.cycle_time_fmt || '—')} · MRR ${curPart.peak_mrr_cm3_min || 0} cm³/min</span>
        </div>
        <div class="cnc-part-switch">${partBtns}</div>
        <div class="slider-row">
          <div class="slider-head">
            <span>主轴刀路回放 (<i class="dot-amber"></i>空移 Rapid / <i class="dot-cyan"></i>切削 Cut)</span>
            <strong id="cnc-prog-label" class="mono-strong">${Math.round(mfgState.cncProgress * 100)}%</strong>
          </div>
          <input id="cnc-prog-scrub" type="range" min="0" max="1000" step="1" value="${Math.round(mfgState.cncProgress * 1000)}" aria-label="CNC 刀路进度">
        </div>
        <div class="asm-player-bar">
          <button type="button" id="cnc-play-btn" class="primary-btn compact-btn">${mfgState.cncPlaying ? '⏸ 暂停主轴' : '▶ 主轴走刀'}</button>
          <span class="mono-dim">毛坯 ${(curPart.stock_mm || []).join('×')} mm</span>
        </div>
        <table class="eng-table compact-tbl">
          <thead><tr><th>工序</th><th>走刀工艺</th><th>刀具·MRR</th></tr></thead>
          <tbody>${opsHtml}</tbody>
        </table>
        <div class="g17-notice" role="note">
          <strong>⚠ 红线 G17 安全警示：</strong>${escapeHtml(cp.safety_disclaimer || 'SIMULATED OPEN-SOURCE CAM TOOLPATH - DO NOT EXECUTE ON PHYSICAL CNC WITHOUT HUMAN PROCESS & FIXTURE REVIEW - CANTUS REDLINE G17')}
        </div>
      </div>
    `;

    host.querySelector('#cam-jump-fdm').addEventListener('click', () => setPreviewMode('fdm'));
    host.querySelector('#cam-jump-cnc').addEventListener('click', () => setPreviewMode('cnc'));
    host.querySelector('#fdm-layer-scrub').addEventListener('input', (e) => {
      if (mfgState.previewMode !== 'fdm') setPreviewMode('fdm');
      setSlicerLayer(Number(e.target.value));
    });
    host.querySelector('#fdm-play-btn').addEventListener('click', () => {
      if (mfgState.previewMode !== 'fdm') setPreviewMode('fdm');
      mfgState.slicerPlaying = !mfgState.slicerPlaying;
      renderSubBody();
    });
    host.querySelectorAll('[data-cnc-part]').forEach((b) => {
      b.addEventListener('click', () => {
        mfgState.cncPartIndex = Number(b.dataset.cncPart);
        mfgState.cncProgress = 0;
        buildCncCam3D();
        if (mfgState.previewMode !== 'cnc') setPreviewMode('cnc');
        else renderSubBody();
      });
    });
    host.querySelector('#cnc-prog-scrub').addEventListener('input', (e) => {
      if (mfgState.previewMode !== 'cnc') setPreviewMode('cnc');
      mfgState.cncProgress = Number(e.target.value) / 1000;
      positionCncSpindle(mfgState.cncProgress, performance.now() * 0.02);
      const lbl = host.querySelector('#cnc-prog-label');
      if (lbl) lbl.textContent = `${Math.round(mfgState.cncProgress * 100)}%`;
    });
    host.querySelector('#cnc-play-btn').addEventListener('click', () => {
      if (mfgState.previewMode !== 'cnc') setPreviewMode('cnc');
      mfgState.cncPlaying = !mfgState.cncPlaying;
      renderSubBody();
    });
  }

  function renderBomTab(host) {
    const bom = data.bom;
    if (!bom || !Array.isArray(bom.items)) {
      host.innerHTML = `<div class="muted-note">正在加载多级物料清单 (bom_summary.json)…</div>`;
      return;
    }

    const s = bom.summary || {};
    const cats = [{ category: 'ALL', skus: s.total_skus || bom.items.length }, ...(bom.categories || [])];
    let catHtml = '';
    for (const c of cats) {
      const active = mfgState.bomCategory === c.category;
      catHtml += `<button type="button" class="cat-pill ${active ? 'active' : ''}" data-bcat="${escapeHtml(c.category)}">${c.category === 'ALL' ? '全部' : escapeHtml(c.category)}</button>`;
    }

    const q = mfgState.bomSearch.trim().toLowerCase();
    const filtered = [];
    let fQty = 0, fMass = 0, fUsd = 0, fCny = 0;
    for (const it of bom.items) {
      if (mfgState.bomCategory !== 'ALL' && it.category !== mfgState.bomCategory) continue;
      if (q) {
        const hay = `${it.item_id} ${it.sku} ${it.name} ${it.category} ${it.material} ${it.mfg_method}`.toLowerCase();
        if (!hay.includes(q)) continue;
      }
      filtered.push(it);
      fQty += Number(it.qty || 0);
      fMass += Number(it.total_mass_g || 0);
      fUsd += Number(it.total_cost_usd || 0);
      fCny += Number(it.total_cost_cny || 0);
    }

    let rowsHtml = '';
    for (const it of filtered) {
      rowsHtml += `
        <tr>
          <td>
            <div class="bom-name">${escapeHtml(it.name)}</div>
            <div class="bom-sub">${escapeHtml(it.sku)} · ${escapeHtml(it.category)}</div>
          </td>
          <td class="mono-cell">×${it.qty}</td>
          <td class="mono-cell">${Number(it.total_mass_g).toFixed(1)}g</td>
          <td class="mono-cell">$${Number(it.total_cost_usd).toFixed(2)}</td>
        </tr>
      `;
    }

    host.innerHTML = `
      <div class="bom-recon-note">
        <strong>实测质量核对：</strong>干重 ${Number(s.as_sliced_dry_mass_g || 1529.96).toFixed(1)} g (名义 ${s.nominal_dry_mass_g || 1430} g, +${Number(s.mass_delta_pct || 6.99).toFixed(1)}% 4壁安全余量) · 满载 (+400 g) ${Number(s.as_sliced_loaded_mass_g || 1929.96).toFixed(1)} g
      </div>
      <div class="bom-split-box">
        <div class="ce-card-title" style="margin:0">STL 空心打印件 vs 外购件/CNC 质量拆分 (P2 核对)</div>
        <div class="ce-muted-note">16 个唯一水密 STL（实心包络 271,106 mm³）经多件复用打印为 49 件空心结构件（4 壁 + 35% 陀螺填充），不含外购舵机与电池：</div>
        <div class="bom-split-grid">
          <div class="bom-split-cell"><span>FDM PA12-CF15 (39件)</span><strong>680.5 g (44.5%)</strong></div>
          <div class="bom-split-cell"><span>FDM TPU 95A (10件)</span><strong>39.9 g (2.6%)</strong></div>
          <div class="bom-split-cell"><span>28 路总线舵机 (外购)</span><strong>427.0 g (27.9%)</strong></div>
          <div class="bom-split-cell"><span>3S LiPo 电池 (外购)</span><strong>155.0 g (10.1%)</strong></div>
          <div class="bom-split-cell"><span>主控/雷达/8眼/线束</span><strong>129.0 g (8.4%)</strong></div>
          <div class="bom-split-cell"><span>CNC 铝轴/齿轮/轴承/紧固</span><strong>98.6 g (6.4%)</strong></div>
        </div>
      </div>
      <input id="bom-search-input" type="search" class="bom-search" placeholder="搜索物料编号、名称、材质或工艺 (如 PA12, STS3046, LiDAR)…" value="${escapeHtml(mfgState.bomSearch)}" aria-label="搜索 BOM">
      <div class="cat-pill-row">${catHtml}</div>
      <div class="bom-totals-bar">
        <span><strong>${filtered.length}</strong> SKU / <strong>${fQty}</strong> 件</span>
        <span><strong>${fMass.toFixed(1)} g</strong></span>
        <span><strong>$${fUsd.toFixed(2)}</strong> / ¥${fCny.toFixed(0)}</span>
      </div>
      <div class="bom-table-wrap">
        <table class="eng-table compact-tbl">
          <thead><tr><th>物料名称 / SKU</th><th>数量</th><th>小计质量</th><th>小计成本</th></tr></thead>
          <tbody>${rowsHtml || '<tr><td colspan="4" class="muted-note">无匹配物料</td></tr>'}</tbody>
        </table>
      </div>
    `;

    const sInput = host.querySelector('#bom-search-input');
    sInput.addEventListener('input', (e) => {
      mfgState.bomSearch = e.target.value;
      renderBomTab(host);
      const nextInput = host.querySelector('#bom-search-input');
      if (nextInput) {
        nextInput.focus();
        nextInput.setSelectionRange(nextInput.value.length, nextInput.value.length);
      }
    });
    host.querySelectorAll('[data-bcat]').forEach((b) => {
      b.addEventListener('click', () => {
        mfgState.bomCategory = b.dataset.bcat;
        renderBomTab(host);
      });
    });
  }

  function renderDownloadsTab(host) {
    const dl = data.downloads;
    if (!dl || !Array.isArray(dl.downloads)) {
      host.innerHTML = `<div class="muted-note">正在加载工程数据包索引 (downloads_manifest.json)…</div>`;
      return;
    }

    let cardsHtml = '';
    for (const item of dl.downloads) {
      const shaShort = String(item.sha256 || '').slice(0, 12);
      cardsHtml += `
        <a class="dl-card" href="./downloads/${encodeURIComponent(item.filename)}" download>
          <div class="dl-head">
            <span class="tbl-tag">${escapeHtml(item.category)}</span>
            <span class="mono-strong">${escapeHtml(item.size_human)} · ${item.file_count} 文件</span>
          </div>
          <div class="dl-title">${escapeHtml(item.label_zh || item.label_en)}</div>
          <div class="dl-desc">${escapeHtml(item.description_zh || item.description)}</div>
          <div class="dl-foot">
            <span class="mono-dim">${escapeHtml(item.filename)} · sha256:${shaShort}</span>
            <span class="dl-cta">下载 ↓</span>
          </div>
        </a>
      `;
    }

    host.innerHTML = `
      <div class="dl-summary">
        <strong>全套可复刻工程源文件</strong> · ${dl.total_bundles || dl.downloads.length} 个实测校验包 · 共 ${escapeHtml(dl.total_bundle_human || '1.49 MB')}
      </div>
      <div class="dl-grid">${cardsHtml}</div>
    `;
  }

  // ============================================================================
  // Public Controller API
  // ============================================================================
  async function loadAllData() {
    const loadJson = async (url, key) => {
      try {
        const resp = await fetch(url, { cache: 'no-store' });
        if (!resp.ok) return;
        data[key] = await resp.json();
        data.loadedFlags[key] = true;
      } catch {
        // Keep graceful empty state
      }
    };

    await Promise.all([
      loadJson('./data/assembly_guide.json?v=2.0.0', 'assembly'),
      loadJson('./data/bom_summary.json?v=2.0.0', 'bom'),
      loadJson('./data/mfg_preview.json?v=2.0.0', 'mfg'),
      loadJson('./downloads/downloads_manifest.json?v=2.0.0', 'downloads'),
    ]);

    if (data.mfg) {
      buildFdmSlicer3D();
      buildCncCam3D();
    }
    renderSubBody();
    return getBundleMeta();
  }

  function setPreviewMode(mode) {
    if (!['robot', 'fdm', 'cnc'].includes(mode)) return mfgState.previewMode;
    mfgState.previewMode = mode;
    fdmGroup.visible = mode === 'fdm';
    cncGroup.visible = mode === 'cnc';
    if (mode === 'fdm' || mode === 'cnc') {
      mfgState.assemblyPlaying = false;
      mfgState.subtab = 'cam';
    }
    renderSubBody();
    callbacks.onPreviewModeChange?.(mode);
    return mode;
  }

  function setAssemblyStep(stepNum, focusRobot = true) {
    const steps = data.assembly?.steps || [];
    const total = Math.max(1, steps.length || 10);
    mfgState.assemblyStep = clampVal(Math.round(Number(stepNum) || 1), 1, total);
    mfgState.subtab = 'assembly';
    if (focusRobot && mfgState.previewMode !== 'robot') {
      setPreviewMode('robot');
    } else {
      renderSubBody();
    }
    const stepObj = steps[mfgState.assemblyStep - 1] || null;
    callbacks.onAssemblyStepChange?.(stepObj, mfgState.assemblyStep, total);
    return mfgState.assemblyStep;
  }

  function playAssembly(flag = true) {
    mfgState.assemblyPlaying = !!flag;
    mfgState.assemblyTimer = 0;
    if (mfgState.assemblyPlaying) {
      mfgState.subtab = 'assembly';
      if (mfgState.previewMode !== 'robot') setPreviewMode('robot');
      setAssemblyStep(mfgState.assemblyStep, false);
    } else {
      renderSubBody();
    }
    return mfgState.assemblyPlaying;
  }

  function setSlicerLayer(layer1Based) {
    const count = Math.max(1, fdmLayerMeshes.length || 24);
    mfgState.slicerLayer = clampVal(Math.round(Number(layer1Based) || 1), 1, count);
    updateFdmLayerVisuals();
    if (mfgState.subtab === 'cam') renderSubBody();
    return mfgState.slicerLayer;
  }

  let cncTime = 0;
  function tick(dt) {
    if (mfgState.assemblyPlaying) {
      mfgState.assemblyTimer += dt;
      if (mfgState.assemblyTimer >= 2.2) {
        mfgState.assemblyTimer = 0;
        const total = data.assembly?.steps?.length || 10;
        const next = mfgState.assemblyStep >= total ? 1 : mfgState.assemblyStep + 1;
        setAssemblyStep(next, false);
      }
    }

    if (mfgState.previewMode === 'fdm' && fdmLayerMeshes.length > 0) {
      mfgState.slicerHeadU = (mfgState.slicerHeadU + dt * 0.42) % 1;
      const activeIdx = clampVal(mfgState.slicerLayer - 1, 0, fdmLayerMeshes.length - 1);
      positionFdmNozzle(activeIdx, mfgState.slicerHeadU);
      if (mfgState.slicerPlaying) {
        mfgState.slicerTimer += dt;
        if (mfgState.slicerTimer >= 0.42) {
          mfgState.slicerTimer = 0;
          const nextL = mfgState.slicerLayer >= fdmLayerMeshes.length ? 1 : mfgState.slicerLayer + 1;
          setSlicerLayer(nextL);
        }
      }
    }

    if (mfgState.previewMode === 'cnc' && cncWaypoints.length > 1) {
      cncTime += dt;
      if (mfgState.cncPlaying) {
        mfgState.cncProgress = (mfgState.cncProgress + dt * 0.085) % 1;
        const scrub = container.querySelector('#cnc-prog-scrub');
        const lbl = container.querySelector('#cnc-prog-label');
        if (scrub) scrub.value = String(Math.round(mfgState.cncProgress * 1000));
        if (lbl) lbl.textContent = `${Math.round(mfgState.cncProgress * 100)}%`;
      }
      positionCncSpindle(mfgState.cncProgress, cncTime * 18);
    }
  }

  function getState() {
    return {
      subtab: mfgState.subtab,
      preview_mode: mfgState.previewMode,
      assembly_step: mfgState.assemblyStep,
      assembly_playing: mfgState.assemblyPlaying,
      slicer_layer: mfgState.slicerLayer,
      slicer_total_layers: fdmLayerMeshes.length || 24,
      cnc_part_index: mfgState.cncPartIndex,
      cnc_progress: +mfgState.cncProgress.toFixed(3),
    };
  }

  function getBundleMeta() {
    return {
      loaded: { ...data.loadedFlags },
      assembly_steps: data.assembly?.steps?.length || 0,
      bom_skus: data.bom?.items?.length || 0,
      slicer_sampled_layers: data.mfg?.slicer_preview?.sampled_layers?.length || 0,
      cnc_parts: data.mfg?.cnc_cam_preview?.parts?.length || 0,
      download_bundles: data.downloads?.downloads?.length || 0,
    };
  }

  renderShell();
  renderSubBody();

  return {
    loadAllData,
    setPreviewMode,
    setAssemblyStep,
    playAssembly,
    setSlicerLayer,
    tick,
    getState,
    getBundleMeta,
  };
}
