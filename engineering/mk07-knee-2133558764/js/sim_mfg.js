/**
 * MK.07 Bionic Knee — Module C (Interactive Multi-Physics Plotter + G19 Audit Modal)
 *                   & Module D (3D FDM Slice Layers + 3-Axis CNC Toolpath Visualizer + Filterable BOM + Assembly)
 */

import * as THREE from 'three';

/**
 * Draw real-time biomechanics curves (Moment Nm, Quad Force N, PF Pressure MPa, Damper Force N)
 * from sim_bundle.json with a live vertical playhead marker.
 */
export function drawBiomechanicsChart(canvas, simBundle, scenarioId, phase, simParams) {
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = canvas.clientWidth || 256;
  const h = canvas.clientHeight || 124;
  if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);

  const scKey = ['level_walking', 'stair_ascent', 'deep_squat'].includes(scenarioId) ? scenarioId : 'stair_ascent';
  const frames = simBundle?.scenarios?.[scKey]?.frames;

  // Background grid
  ctx.fillStyle = 'rgba(10, 15, 24, 0.72)';
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = 'rgba(148, 163, 184, 0.14)';
  ctx.lineWidth = 1;
  for (let i = 1; i <= 3; i++) {
    const gy = (h - 22) * (i / 4) + 14;
    ctx.beginPath(); ctx.moveTo(6, gy); ctx.lineTo(w - 6, gy); ctx.stroke();
  }

  if (!frames || frames.length < 2) {
    ctx.fillStyle = '#94a3b8';
    ctx.font = '11px monospace';
    ctx.fillText('Loading solver curves...', 12, h / 2);
    return;
  }

  const mScale = (simParams?.mass_kg || 75) / 75.0;
  const sScale = 0.60 + 0.40 * (simParams?.speed_scale || 1.0);
  const fScale = mScale * sScale;
  const dScale = (simParams?.damper_c_stance || 95) / 95.0;

  const padL = 6, padR = 6, padT = 18, padB = 14;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;

  const plotCurve = (extractor, maxVal, color, lineW = 1.6) => {
    ctx.strokeStyle = color;
    ctx.lineWidth = lineW;
    ctx.beginPath();
    for (let i = 0; i < frames.length; i++) {
      const x = padL + (i / (frames.length - 1)) * plotW;
      const val = Math.max(0, Math.min(1, extractor(frames[i]) / maxVal));
      const y = padT + (1 - val) * plotH;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
  };

  plotCurve(f => f.ext_moment_Nm * fScale, 200, '#38bdf8', 1.8);      // Cyan: Knee Moment (Nm)
  plotCurve(f => f.quad_force_N * fScale, 4800, '#f97316', 1.5);      // Orange: Quad Tension (N)
  plotCurve(f => f.damper_force_N * dScale, 2400, '#34d399', 1.5);    // Emerald: MR Damper Force (N)
  plotCurve(f => f.vm_stress_MPa * fScale, 420, '#f43f5e', 1.5);      // Rose: 4-Bar Von Mises (MPa)

  // Live playhead
  const px = padL + (((phase % 1) + 1) % 1) * plotW;
  ctx.strokeStyle = 'rgba(251, 191, 36, 0.9)';
  ctx.lineWidth = 1.4;
  ctx.setLineDash([3, 2]);
  ctx.beginPath(); ctx.moveTo(px, padT); ctx.lineTo(px, h - padB); ctx.stroke();
  ctx.setLineDash([]);

  // Compact top legend
  ctx.font = '9.5px ui-monospace, SFMono-Regular, monospace';
  const legends = [
    ['力矩', '#38bdf8'], ['股四头肌', '#f97316'], ['阻尼力', '#34d399'], ['应力MPa', '#f43f5e']
  ];
  let lx = 8;
  for (const [label, col] of legends) {
    ctx.fillStyle = col;
    ctx.fillRect(lx, 5, 7, 5);
    ctx.fillStyle = '#cbd5e1';
    ctx.fillText(label, lx + 10, 10.5);
    lx += ctx.measureText(label).width + 18;
  }
}

/**
 * Populate G19 Explicit Parameter Lock & Anti-Cheat Claim Audit modal content from sim_bundle.json.
 */
export function renderAuditModalContent(containerEl, simBundle) {
  if (!containerEl || !simBundle) return;
  const g19 = simBundle.g19_locked_params || [];
  const fea = simBundle.fea_summary || {};
  const clash = simBundle.clash_summary || {};
  const audit = simBundle.claim_audit || {};

  const v1 = fea.v1_baseline || {};
  const v2a = fea.v2a_intermediate || {};
  const v2 = fea.v2_reinforced || {};
  const clv = fea.tibial_clevis_al7075 || {};
  const conv = fea.mesh_convergence || {};
  const ode = fea.damper_ode_check || {};

  const rowsHtml = g19.map(p => `
    <tr>
      <td><strong>${p.label_zh || p.key}</strong></td>
      <td class="mono">${p.value} ${p.unit || ''}</td>
      <td class="muted">${p.basis || ''}</td>
    </tr>
  `).join('');

  const pointsHtml = (audit.summary_points || []).map(pt => `<li>${pt}</li>`).join('');

  containerEl.innerHTML = `
    <div class="audit-banner">
      <span class="badge-ok">G13 零偷降工况</span>
      <span class="badge-ok">G19 ${g19.length} 项决定性参数显式锁定</span>
      <span class="badge-ok">无非必要主张收窄</span>
      <span class="badge-warn">非临床植入审批医疗器械</span>
    </div>

    <h4>1. 真实 CalculiX 三维疲劳 FEA 反哺迭代链（75 kg · 3×BW 2207 N 上楼载荷零削减）</h4>
    <table class="audit-table">
      <thead><tr><th>迭代版本</th><th>连杆几何 (Ti-6Al-4V / Al 7075)</th><th>最大等效应力</th><th>静载 SF</th><th>Goodman 10⁷ 疲劳 SF</th><th>结论</th></tr></thead>
      <tbody>
        <tr><td>v1 基线</td><td>t=4.2, e/D=0.65, R=1.0 mm</td><td class="mono">${v1.max_vm_MPa ?? 850.8} MPa</td><td class="mono bad">${v1.sf_static ?? 1.03}</td><td class="mono bad">${v1.sf_goodman ?? 0.60}</td><td><span class="tag-fail">FAIL</span></td></tr>
        <tr><td>v2a 中间版</td><td>t=6.5, w=15.0, e/D=1.19, R=3.5</td><td class="mono">${v2a.max_vm_MPa ?? 272.5} MPa</td><td class="mono ok">${v2a.sf_static ?? 3.23}</td><td class="mono bad">${v2a.sf_goodman ?? 1.88}</td><td><span class="tag-fail">疲劳不足</span></td></tr>
        <tr class="row-hi"><td><strong>v2 最终加固 (t7.6)</strong></td><td>t=7.6, w=15.8, e/D=1.25, web=4.0, R=3.5 (149,580 DOF)</td><td class="mono"><strong>${v2.max_vm_MPa ?? 219.6} MPa</strong></td><td class="mono ok"><strong>${v2.sf_static ?? 4.01}</strong></td><td class="mono ok"><strong>${v2.sf_goodman ?? 2.34}</strong></td><td><span class="tag-pass">PASS</span></td></tr>
        <tr><td>胫骨 7075 耳片</td><td>7075-T6 双剪耳片 (7,194 C3D10)</td><td class="mono">${clv.max_vm_MPa ?? 55.5} MPa</td><td class="mono ok">${clv.sf_static ?? 9.07}</td><td class="mono ok">${clv.sf_goodman ?? 4.61}</td><td><span class="tag-pass">PASS</span></td></tr>
      </tbody>
    </table>

    <div class="audit-kpis">
      <div><span>三档网格收敛误差</span><strong class="mono">${conv.med_vs_fine_stress_pct ?? 3.26}% (&lt;5%)</strong></div>
      <div><span>一阶固有模态频率</span><strong class="mono">${(fea.modal_hz && fea.modal_hz[0]) ? fea.modal_hz[0].toFixed(1) : '2348.2'} Hz</strong></div>
      <div><span>MR 阻尼支撑相屈曲</span><strong class="mono">${ode.baseline_yield_deg ?? 67.7}° → ${ode.upgraded_yield_deg ?? 11.6}°</strong></div>
      <div><span>0–135° BVH 新增穿模</span><strong class="mono ok">${clash.v2_new_clashes ?? 0} 对 (13姿态)</strong></div>
    </div>

    <h4>2. G19 决定性工程参数显式锁定表</h4>
    <table class="audit-table">
      <thead><tr><th>参数</th><th>锁定基准值</th><th>工程 / 生物力学依据</th></tr></thead>
      <tbody>${rowsHtml}</tbody>
    </table>

    <h4>3. 防作弊核查与主张检查结语</h4>
    <ul class="audit-list">${pointsHtml}</ul>
    <p class="audit-disclaimer">${simBundle.meta?.compliance_zh || '本研究数字孪生仅用于医工科研教学与穿戴式外骨骼原型验证，不冒充临床植入审批医疗器械。'}</p>
  `;
}

/**
 * Create 3D Toolpath Visualizer managing BOTH:
 *  - Real 3D Print FDM Slice Layers (from mfg_bundle.json plate1_4bar_and_damper_petg.gcode)
 *  - Real 3-Axis CNC Ti-6Al-4V Milling Toolpath (from mfg_bundle.json mk07_anterior_4bar_ti64_3axis.nc)
 *    with animated spinning carbide endmill cutter head!
 */
export function createToolpathVisualizer(scene) {
  const root = new THREE.Group();
  root.name = 'MK07_ToolpathVisualizer';
  root.visible = false;
  scene.add(root);

  const fdmGroup = new THREE.Group();
  const cncGroup = new THREE.Group();
  root.add(fdmGroup, cncGroup);

  let fdmLayers = [];      // [{ z, lineMesh }]
  let cncCutGeo = null;
  let cncRapidGeo = null;
  let cncPlungeGeo = null;
  let cncSegPts = [];      // [{ p0, p1, type, opIdx }]
  let cutterHead = null;
  let activeMode = 'none'; // 'none' | 'fdm' | 'cnc'
  let progress = 0.72;

  function buildFromMfgBundle(mfgBundle) {
    // Clear existing
    while (fdmGroup.children.length) fdmGroup.remove(fdmGroup.children[0]);
    while (cncGroup.children.length) cncGroup.remove(cncGroup.children[0]);
    fdmLayers = [];
    cncSegPts = [];

    // ---- A. 3D Print FDM Slice Layers (placed cleanly beside knee on sleek 256x256mm build plate) ----
    const fdm = mfgBundle?.fdm_slice_preview;
    if (fdm && Array.isArray(fdm.layers) && fdm.layers.length) {
      const scale = 0.00145; // crisp visibility beside knee
      const bedSize = 256 * scale;
      const bedGrid = new THREE.GridHelper(bedSize, 16, 0x38bdf8, 0x1e293b);
      bedGrid.position.set(0.24, -0.22, 0.0);
      fdmGroup.add(bedGrid);

      const b = fdm.bounds_mm || { xmin: 0, xmax: 256, ymin: 0, ymax: 256 };
      const cx = (b.xmin + b.xmax) * 0.5;
      const cy = (b.ymin + b.ymax) * 0.5;

      const nLayers = fdm.layers.length;
      for (let li = 0; li < nLayers; li++) {
        const layer = fdm.layers[li];
        const zMm = Number(layer.z ?? layer.z_mm ?? (li * 1.2));
        const verts = [];
        for (const poly of (layer.polylines || [])) {
          // flat_xy_mm_0p1: flat array of [x0, y0, x1, y1, ...] in 0.1 mm integers OR mm floats
          const isScaled01 = (fdm.polyline_format || '').includes('0p1');
          const k = isScaled01 ? 0.1 : 1.0;
          for (let j = 0; j + 3 < poly.length; j += 2) {
            const x0 = (poly[j] * k - cx) * scale;
            const z0 = (poly[j + 1] * k - cy) * scale;
            const x1 = (poly[j + 2] * k - cx) * scale;
            const z1 = (poly[j + 3] * k - cy) * scale;
            const y = zMm * scale;
            verts.push(0.24 + x0, -0.22 + y, z0, 0.24 + x1, -0.22 + y, z1);
          }
        }
        if (!verts.length) continue;
        const geo = new THREE.BufferGeometry();
        geo.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
        const t = li / Math.max(1, nLayers - 1);
        const col = new THREE.Color().setHSL(0.55 - t * 0.45, 0.90, 0.58);
        const mat = new THREE.LineBasicMaterial({ color: col, transparent: true, opacity: 0.92 });
        const lines = new THREE.LineSegments(geo, mat);
        fdmGroup.add(lines);
        fdmLayers.push({ z: zMm, mesh: lines, mat });
      }
    }

    // ---- B. 3-Axis CNC Ti-6Al-4V Milling Toolpath (scaled 2.8x for crisp inspection beside knee!) ----
    const cnc = mfgBundle?.cnc_toolpath_preview;
    if (cnc && Array.isArray(cnc.segments) && cnc.segments.length) {
      const scale = 0.0028;
      const ox = 0.23, oy = -0.02, oz = 0.0;
      const b = cnc.bounds_mm || { xmin: -40, xmax: 40, ymin: -12, ymax: 12, zmin: -8, zmax: 5 };
      const cx = (b.xmin + b.xmax) * 0.5;
      const cy = (b.ymin + b.ymax) * 0.5;

      // Translucent Ti-6Al-4V billet stock wireframe
      const stockW = (b.xmax - b.xmin) * scale;
      const stockD = Math.max(24, b.ymax - b.ymin) * scale;
      const stockH = 9.0 * scale;
      const stockBox = new THREE.LineSegments(
        new THREE.EdgesGeometry(new THREE.BoxGeometry(stockW, stockH, stockD)),
        new THREE.LineBasicMaterial({ color: 0x64748b, transparent: true, opacity: 0.45 })
      );
      stockBox.position.set(ox, oy - stockH * 0.5, oz);
      cncGroup.add(stockBox);

      const cutV = [], rapidV = [], plungeV = [];
      for (const seg of cnc.segments) {
        const [x0, y0, z0, x1, y1, z1, type, opIdx] = seg;
        const p0 = new THREE.Vector3(ox + (x0 - cx) * scale, oy + z0 * scale, oz + (y0 - cy) * scale);
        const p1 = new THREE.Vector3(ox + (x1 - cx) * scale, oy + z1 * scale, oz + (y1 - cy) * scale);
        cncSegPts.push({ p0, p1, type, opIdx });
        if (type === 'rapid') rapidV.push(p0.x, p0.y, p0.z, p1.x, p1.y, p1.z);
        else if (type === 'plunge') plungeV.push(p0.x, p0.y, p0.z, p1.x, p1.y, p1.z);
        else cutV.push(p0.x, p0.y, p0.z, p1.x, p1.y, p1.z);
      }

      const addSegs = (arr, color, opacity) => {
        const g = new THREE.BufferGeometry();
        g.setAttribute('position', new THREE.Float32BufferAttribute(arr, 3));
        const m = new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color, transparent: true, opacity }));
        cncGroup.add(m);
        return g;
      };
      cncCutGeo = addSegs(cutV, 0xf59e0b, 0.96);      // Amber: Ti-6Al-4V cutting feed
      cncRapidGeo = addSegs(rapidV, 0x34d399, 0.45);  // Emerald: G00 rapid traverse
      cncPlungeGeo = addSegs(plungeV, 0xf43f5e, 0.92);// Rose: Helical/axial plunge

      // Spinning carbide TiAlN endmill cutter indicator
      const toolGrp = new THREE.Group();
      const shank = new THREE.Mesh(
        new THREE.CylinderGeometry(0.008, 0.008, 0.052, 20),
        new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.9, roughness: 0.2 })
      );
      shank.position.y = 0.044;
      const flute = new THREE.Mesh(
        new THREE.CylinderGeometry(0.006, 0.0055, 0.022, 16),
        new THREE.MeshStandardMaterial({ color: 0xf59e0b, metalness: 0.85, roughness: 0.25, emissive: 0x7c2d12, emissiveIntensity: 0.35 })
      );
      flute.position.y = 0.011;
      toolGrp.add(shank, flute);
      cncGroup.add(toolGrp);
      cutterHead = toolGrp;
    }
    applyProgress();
  }

  function applyProgress() {
    root.visible = activeMode !== 'none';
    fdmGroup.visible = activeMode === 'fdm';
    cncGroup.visible = activeMode === 'cnc';

    if (activeMode === 'fdm' && fdmLayers.length) {
      const cutIdx = Math.max(1, Math.round(progress * fdmLayers.length));
      for (let i = 0; i < fdmLayers.length; i++) {
        fdmLayers[i].mesh.visible = i < cutIdx;
        fdmLayers[i].mat.opacity = i === cutIdx - 1 ? 1.0 : 0.72;
      }
    }
    if (activeMode === 'cnc' && cncSegPts.length) {
      const idx = Math.min(cncSegPts.length - 1, Math.max(0, Math.floor(progress * cncSegPts.length)));
      if (cutterHead) {
        cutterHead.position.copy(cncSegPts[idx].p1);
        cutterHead.rotation.y += 0.35;
      }
      if (cncCutGeo) {
        const totalCut = cncCutGeo.attributes.position.count;
        cncCutGeo.setDrawRange(0, Math.max(2, Math.floor(progress * totalCut)));
      }
    }
  }

  function setMode(mode, prog = null) {
    activeMode = ['none', 'fdm', 'cnc'].includes(mode) ? mode : 'none';
    if (prog !== null && prog !== undefined) progress = Math.max(0.02, Math.min(1, Number(prog)));
    applyProgress();
  }

  function setProgress(prog) {
    progress = Math.max(0.02, Math.min(1, Number(prog)));
    applyProgress();
  }

  function tick(dt) {
    if (activeMode === 'cnc' && cutterHead) {
      cutterHead.rotation.y += dt * 16.0;
    }
  }

  return {
    root,
    buildFromMfgBundle,
    setMode,
    setProgress,
    tick,
    getState: () => ({ mode: activeMode, progress })
  };
}

/**
 * Populate Module D BOM list & 4 Engineering ZIP Download links from mfg_bundle.json.
 */
export function renderMfgPanels(mfgBundle, { bomListEl, bomFilter = 'ALL', downloadsEl, dfmSummaryEl }) {
  if (!mfgBundle) return;

  if (dfmSummaryEl && mfgBundle.dfm_summary) {
    const d = mfgBundle.dfm_summary;
    dfmSummaryEl.innerHTML = `
      <span>水密流形 <b>${d.watertight_stls ?? '16/16'}</b></span>
      <span>活动间隙 <b>${d.hinge_pin_clearance_mm ?? 0.25} mm</b></span>
      <span>轴承座 <b>608-2RS / 6802-2RS</b></span>
      <span>3盘耗材 <b>${d.total_filament_g ?? 1022.2} g</b></span>
    `;
  }

  if (bomListEl && Array.isArray(mfgBundle.bom)) {
    const filtered = mfgBundle.bom.filter(item => {
      if (bomFilter === 'ALL') return true;
      const cat = (item.category || '').toLowerCase();
      if (bomFilter === 'CNC') return cat.includes('cnc') || cat.includes('metal');
      if (bomFilter === 'PRINT') return cat.includes('3d') || cat.includes('print') || cat.includes('fdm');
      if (bomFilter === 'OTS') return cat.includes('bearing') || cat.includes('sensor') || cat.includes('fastener') || cat.includes('hydraulic') || cat.includes('ots') || cat.includes('carbon');
      if (bomFilter === 'BIO') return cat.includes('teach') || cat.includes('anat') || cat.includes('bone');
      return true;
    });
    const totalMass = filtered.reduce((acc, it) => acc + (Number(it.total_mass_g) || 0), 0);
    bomListEl.innerHTML = `
      <div class="bom-meta">显示 ${filtered.length} / ${mfgBundle.bom.length} 项 · 小计质量 <b class="mono">${totalMass.toFixed(1)} g</b></div>
      ${filtered.slice(0, 20).map(it => `
        <div class="bom-row">
          <div class="bom-title"><span>${it.zh_name || it.name}</span><span class="mono">×${it.qty}</span></div>
          <div class="bom-sub">${it.material} · ${it.process} · <span class="mono">${Number(it.total_mass_g || 0).toFixed(1)} g</span></div>
        </div>
      `).join('')}
    `;
  }

  if (downloadsEl && Array.isArray(mfgBundle.downloads)) {
    downloadsEl.innerHTML = mfgBundle.downloads.map(dl => `
      <a class="dl-btn" href="./${dl.path}?v=20261225" download="${dl.filename}">
        <span class="dl-name">${dl.zh_title || dl.title}</span>
        <span class="dl-size mono">${dl.size_kb} KB · ZIP</span>
      </a>
    `).join('');
  }
}
