/**
 * Cantus Engineering v1.1 Interactive Manufacturing & Assembly Center (Module D)
 * 4 Sub-tabs:
 *   1. 19-Step Assembly Animation (drives real 3D WebGL2 scene)
 *   2. 3D Print Slicer Layer Preview (interactive rotatable 2.5D/3D canvas)
 *   3. 3-Axis CNC CAM Toolpath Simulation (G0 rapid amber / G1 cut cyan + animated spindle)
 *   4. Multi-Level BOM Search (27 rows) & Direct Engineering Downloads (./downloads/)
 */

async function fetchJsonSafe(url) {
  try {
    const r = await fetch(url);
    return r.ok ? await r.json() : null;
  } catch {
    return null;
  }
}

async function fetchTextSafe(url) {
  try {
    const r = await fetch(url);
    return r.ok ? await r.text() : '';
  } catch {
    return '';
  }
}

function parseCsvLine(line) {
  const out = [];
  let cur = '';
  let inQ = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      if (inQ && line[i + 1] === '"') { cur += '"'; i++; }
      else inQ = !inQ;
    } else if (ch === ',' && !inQ) {
      out.push(cur);
      cur = '';
    } else {
      cur += ch;
    }
  }
  out.push(cur);
  return out;
}

function parseBomCsv(text) {
  const lines = String(text || '').replace(/^\uFEFF/, '').trim().split(/\r?\n/).filter(Boolean);
  if (lines.length < 2) return [];
  const hdr = parseCsvLine(lines[0]);
  return lines.slice(1).map((ln) => {
    const cols = parseCsvLine(ln);
    const obj = {};
    hdr.forEach((h, i) => { obj[h.trim()] = (cols[i] || '').trim(); });
    return obj;
  });
}

function buildFallbackPrintParts(dfmReport) {
  const parts = dfmReport?.printable_parts || [
    { part_id: 'fan_air_shroud_plenum', title: 'ASA 收敛式风道导风罩与冷排静压箱', material: 'ASA (HDT 100°C)', hdt_c: 100, bbox_mm: [228, 148, 34], est_filament_g: 41.0, est_print_time_min: 59.5, is_watertight: true },
    { part_id: 'gpu_anti_sag_bracket', title: 'PETG-CF 重卡 GPU 防下垂悬臂托架', material: 'PETG-CF (HDT 98°C)', hdt_c: 98, bbox_mm: [168, 38, 26], est_filament_g: 41.5, est_print_time_min: 60.2, is_watertight: true },
    { part_id: 'radiator_adapter_frame', title: 'ASA 冷排减震转接定位框', material: 'ASA (HDT 100°C)', hdt_c: 100, bbox_mm: [96, 74, 24], est_filament_g: 35.7, est_print_time_min: 51.7, is_watertight: true },
    { part_id: 'harness_cable_comb', title: 'PETG-CF 7路供电排线理线梳', material: 'PETG-CF (HDT 98°C)', hdt_c: 98, bbox_mm: [14, 28, 16], est_filament_g: 3.2, est_print_time_min: 18.0, is_watertight: true },
  ];

  return parts.map((p) => {
    const id = p.part_id || p.id;
    const [bx, by, bz] = p.bbox_mm || [100, 60, 24];
    const layerH = 0.20;
    const layerCount = Math.max(20, Math.round(bz / layerH));
    const sampleCount = Math.min(layerCount, 48);
    const layers = [];
    const hw = bx * 0.5, hd = by * 0.5;
    const wall = Math.min(8, Math.max(2.6, Math.min(bx, by) * 0.14));

    for (let i = 0; i < sampleCount; i++) {
      const frac = i / Math.max(1, sampleCount - 1);
      const z = +(0.2 + frac * (bz - 0.2)).toFixed(2);
      const paths = [];
      // Outer perimeter
      paths.push([[-hw, -hd], [hw, -hd], [hw, hd], [-hw, hd], [-hw, -hd]]);
      // Inner cavity or ribs depending on part type
      if (id.includes('shroud') || id.includes('frame')) {
        const taper = id.includes('shroud') ? (1 - 0.12 * frac) : 1;
        const iw = (hw - wall) * taper;
        const idp = (hd - wall) * taper;
        paths.push([[-iw, -idp], [iw, -idp], [iw, idp], [-iw, idp], [-iw, -idp]]);
        // Corner M3 insert rings
        for (const sx of [-1, 1]) {
          for (const sy of [-1, 1]) {
            const cx = sx * (hw - wall * 0.5), cy = sy * (hd - wall * 0.5), r = 2.4;
            const ring = [];
            for (let k = 0; k <= 10; k++) {
              const a = (k / 10) * Math.PI * 2;
              ring.push([+(cx + r * Math.cos(a)).toFixed(2), +(cy + r * Math.sin(a)).toFixed(2)]);
            }
            paths.push(ring);
          }
        }
      } else if (id.includes('bracket')) {
        // Vertical spine + 5 reinforcing gusset ribs
        paths.push([[-hw + 3, -hd + 3], [hw - 3, -hd + 3], [hw - 3, -hd + 9], [-hw + 3, -hd + 9], [-hw + 3, -hd + 3]]);
        for (let r = -2; r <= 2; r++) {
          const rx = r * (bx * 0.18);
          paths.push([[rx, -hd + 9], [rx, hd - 3]]);
        }
      } else {
        // 7-channel cable comb teeth
        for (let c = 0; c < 6; c++) {
          const cy = -hd + (c + 1) * (by / 7);
          paths.push([[-hw + 2, cy], [hw - 2, cy]]);
        }
      }
      // Alternating 45° / -45° gyroid/rectilinear infill hints
      const step = Math.max(8, Math.min(bx, by) * 0.22);
      const dir = i % 2 === 0 ? 1 : -1;
      for (let x = -hw + wall; x <= hw - wall; x += step) {
        paths.push([[x, -hd + wall], [Math.max(-hw + wall, Math.min(hw - wall, x + dir * 10)), hd - wall]]);
      }
      layers.push({ z, paths });
    }

    return {
      id,
      name: p.title || p.name || id,
      material: p.material || 'ASA',
      hdt_c: p.hdt_c || 100,
      layer_count: layerCount,
      layer_height_mm: layerH,
      filament_g: p.est_filament_g || 38,
      print_time_min: p.est_print_time_min || 55,
      bbox_mm: [bx, by, bz],
      watertight: p.is_watertight !== false,
      stl_file: `${id}.stl`,
      threemf_file: `${id}.3mf`,
      gcode_file: `${id}.gcode`,
      layers,
    };
  });
}

function buildFallbackCncParts() {
  // 1. C11000 Copper Cold Plate (72x72x11 mm): Face + Perimeter + 0.35mm micro-channel array + 2x G1/4 bores
  const cpSegs = [];
  // Op1: Face milling
  const facePts = [];
  for (let i = 0; i <= 5; i++) {
    const y = -30 + i * 12;
    facePts.push(i % 2 === 0 ? [-36, y, 10.5] : [36, y, 10.5]);
    facePts.push(i % 2 === 0 ? [36, y, 10.5] : [-36, y, 10.5]);
  }
  cpSegs.push({ op: 'OP10 端面精铣 (Face Mill)', type: 'G0', tool_d_mm: 20, rpm: 6000, feed: 1200, pts: [[-40, -35, 22], [-36, -30, 22], [-36, -30, 10.5]] });
  cpSegs.push({ op: 'OP10 端面精铣 (Face Mill)', type: 'G1', tool_d_mm: 20, rpm: 6000, feed: 950, pts: facePts });

  // Op2: Outer contour
  cpSegs.push({ op: 'OP20 外轮廓精铣 (Contour)', type: 'G0', tool_d_mm: 6, rpm: 10000, feed: 1500, pts: [[36, 30, 22], [-34, -34, 22], [-34, -34, 6]] });
  cpSegs.push({ op: 'OP20 外轮廓精铣 (Contour)', type: 'G1', tool_d_mm: 6, rpm: 10000, feed: 680, pts: [[-34, -34, 6], [34, -34, 6], [34, 34, 6], [-34, 34, 6], [-34, -34, 6], [-34, -34, 2], [34, -34, 2], [34, 34, 2], [-34, 34, 2], [-34, -34, 2]] });

  // Op3: Micro-channel array
  cpSegs.push({ op: 'OP30 微水道阵列加工 (Micro-Fin Slot)', type: 'G0', tool_d_mm: 0.35, rpm: 18000, feed: 1200, pts: [[-34, -34, 20], [-22, -22, 20], [-22, -22, 4.2]] });
  const slotPts = [];
  for (let i = 0; i < 16; i++) {
    const x = -22 + i * 2.9;
    slotPts.push([x, i % 2 === 0 ? -22 : 22, 4.2]);
    slotPts.push([x, i % 2 === 0 ? 22 : -22, 4.2]);
  }
  cpSegs.push({ op: 'OP30 微水道阵列加工 (Micro-Fin Slot)', type: 'G1', tool_d_mm: 0.35, rpm: 18000, feed: 320, pts: slotPts });

  // Op4: G1/4 Inlet / Outlet Helical Bores
  for (const [label, cx, cy] of [['OP40 G1/4 进液口螺旋铣孔', -24, 0], ['OP45 G1/4 出液口螺旋铣孔', 24, 0]]) {
    cpSegs.push({ op: label, type: 'G0', tool_d_mm: 6, rpm: 9000, feed: 1200, pts: [[cx, cy, 20], [cx + 5.9, cy, 10.5]] });
    const hel = [];
    for (let k = 0; k <= 24; k++) {
      const a = (k / 12) * Math.PI * 2;
      hel.push([+(cx + 5.9 * Math.cos(a)).toFixed(2), +(cy + 5.9 * Math.sin(a)).toFixed(2), +(10.5 - (k / 24) * 6.5).toFixed(2)]);
    }
    cpSegs.push({ op: label, type: 'G1', tool_d_mm: 6, rpm: 9000, feed: 420, pts: hel });
  }

  // 2. SECC 1.5mm Chassis Structural Frame (220x140x1.5 mm)
  const frSegs = [
    { op: 'OP10 基准定位孔钻削 (Ø4.2mm)', type: 'G0', tool_d_mm: 4.2, rpm: 4500, feed: 1500, pts: [[-100, -60, 18], [-98, -58, 18], [-98, -58, 2]] },
    { op: 'OP10 基准定位孔钻削 (Ø4.2mm)', type: 'G1', tool_d_mm: 4.2, rpm: 4500, feed: 280, pts: [[-98, -58, 2], [-98, -58, -1.8], [-98, -58, 4]] },
    { op: 'OP20 蜂窝通风格栅精切', type: 'G0', tool_d_mm: 3.0, rpm: 9000, feed: 1500, pts: [[-98, -58, 18], [-65, -32, 18], [-65, -32, 0.2]] },
  ];
  for (let row = -1; row <= 1; row++) {
    for (let col = -2; col <= 2; col++) {
      const cx = col * 32, cy = row * 28, r = 11;
      const hex = [];
      for (let k = 0; k <= 6; k++) {
        const a = (k / 6) * Math.PI * 2;
        hex.push([+(cx + r * Math.cos(a)).toFixed(2), +(cy + r * Math.sin(a)).toFixed(2), -0.5]);
      }
      frSegs.push({ op: 'OP20 蜂窝通风格栅精切', type: 'G1', tool_d_mm: 3.0, rpm: 9000, feed: 620, pts: hex });
    }
  }
  frSegs.push({ op: 'OP30 外周轮廓与折弯释压槽', type: 'G0', tool_d_mm: 6.0, rpm: 7500, feed: 1500, pts: [[64, 28, 18], [-110, -70, 18], [-110, -70, -0.5]] });
  frSegs.push({ op: 'OP30 外周轮廓与折弯释压槽', type: 'G1', tool_d_mm: 6.0, rpm: 7500, feed: 780, pts: [[-110, -70, -0.5], [110, -70, -0.5], [110, 70, -0.5], [-110, 70, -0.5], [-110, -70, -0.5]] });

  return [
    {
      id: 'cold_plate_c11000_cu',
      name: 'C11000 紫铜微通道冷头',
      material: 'C11000 无氧紫铜 (k=391 W/mK)',
      stock_mm: [76, 76, 12],
      compatibility: 'Universal G-Code Sender / LinuxCNC (GRBL/ISO G-Code)',
      safety_notice: '兼容 Universal G-Code Sender / LinuxCNC · 未获人工工艺复核与对刀校验严禁直接上真机',
      nc_file: 'cold_plate_c11000_cu_3axis.nc',
      cycle_time_min: 18.4,
      operations: ['OP10 端面精铣', 'OP20 外轮廓', 'OP30 微水道阵列', 'OP40/45 G1/4 螺旋铣孔'],
      segments: cpSegs,
    },
    {
      id: 'chassis_beam_secc',
      name: 'SECC 1.5mm 承重框架',
      material: 'SECC 1.5mm 电镀锌冷轧钢板',
      stock_mm: [230, 150, 2],
      compatibility: 'Universal G-Code Sender / LinuxCNC (ISO G-Code)',
      safety_notice: '兼容 Universal G-Code Sender / LinuxCNC · 未获人工工艺复核与对刀校验严禁直接上真机',
      nc_file: 'chassis_beam_secc_3axis.nc',
      cycle_time_min: 11.2,
      operations: ['OP10 定位孔钻削', 'OP20 蜂窝通风格栅', 'OP30 外周与释压槽'],
      segments: frSegs,
    },
  ];
}

export class MfgViewer {
  constructor({ onAssemblyChange }) {
    this.onAssemblyChange = onAssemblyChange;
    this.preview = null;
    this.assemblySteps = [];
    this.bomRows = [];
    this.dfmReport = null;

    // Assembly state
    this.asmStep = 19;
    this.asmActive = false;
    this.asmPlaying = false;
    this.asmTimer = 0;

    // Print slicer state
    this.printPartIdx = 0;
    this.printLayer = 1;
    this.printPlaying = false;
    this.printYaw = -0.58;
    this.printPitch = 0.56;
    this.printClock = 0;

    // CNC state
    this.cncPartIdx = 0;
    this.cncProgress = 0.55;
    this.cncPlaying = false;
    this.cncYaw = -0.62;
    this.cncPitch = 0.58;

    this.activeSubtab = 'assembly';
  }

  async load(version = '1.1.0') {
    const q = `?v=${version}`;
    const [mfgPrev, asmGuide, dfmRep, bomCsv] = await Promise.all([
      fetchJsonSafe(`./data/mfg_preview.json${q}`),
      fetchJsonSafe(`./data/assembly_guide.json${q}`),
      fetchJsonSafe(`./data/dfm_report.json${q}`),
      fetchTextSafe(`./data/bom_full.csv${q}`),
    ]);

    this.dfmReport = dfmRep;
    this.assemblySteps = asmGuide?.steps || [];
    this.bomRows = parseBomCsv(bomCsv);

    if (mfgPrev && (Array.isArray(mfgPrev.print_parts) || Array.isArray(mfgPrev.cnc_parts))) {
      this.preview = {
        cad_kernel: mfgPrev.cad_kernel || { name: 'CadQuery / OCCT B-Rep' },
        print_parts: mfgPrev.print_parts?.length ? mfgPrev.print_parts : buildFallbackPrintParts(dfmRep),
        cnc_parts: mfgPrev.cnc_parts?.length ? mfgPrev.cnc_parts : buildFallbackCncParts(),
        fromRealBundle: true,
      };
    } else {
      this.preview = {
        cad_kernel: { name: 'DFM Fallback Geometry' },
        print_parts: buildFallbackPrintParts(dfmRep),
        cnc_parts: buildFallbackCncParts(),
        fromRealBundle: false,
      };
    }

    const firstPart = this.preview.print_parts[0];
    this.printLayer = Math.max(1, Math.round((firstPart?.layer_count || 40) * 0.65));
    return this.preview;
  }

  bindUI(root) {
    this.els = {
      subtabs: Array.from(root.querySelectorAll('[data-mfg-tab]')),
      subpanes: Array.from(root.querySelectorAll('[data-mfg-pane]')),
      // Assembly
      asmPlay: root.querySelector('#btn-asm-play'),
      asmPrev: root.querySelector('#btn-asm-prev'),
      asmNext: root.querySelector('#btn-asm-next'),
      asmShowAll: root.querySelector('#btn-asm-all'),
      asmRange: root.querySelector('#sl-asm-step'),
      asmBadge: root.querySelector('#lbl-asm-step'),
      asmCard: root.querySelector('#asm-step-card'),
      // Print Slicer
      printSel: root.querySelector('#sel-print-part'),
      printCanvas: root.querySelector('#slicer-canvas'),
      printLayerRange: root.querySelector('#sl-slice-layer'),
      printLayerLbl: root.querySelector('#lbl-slice-layer'),
      printPlay: root.querySelector('#btn-slice-play'),
      printMeta: root.querySelector('#print-meta-grid'),
      printWatertight: root.querySelector('#badge-print-wt'),
      printLinks: root.querySelector('#print-dl-links'),
      // CNC
      cncSel: root.querySelector('#sel-cnc-part'),
      cncCanvas: root.querySelector('#cnc-canvas'),
      cncRange: root.querySelector('#sl-cnc-prog'),
      cncLbl: root.querySelector('#lbl-cnc-prog'),
      cncPlay: root.querySelector('#btn-cnc-play'),
      cncOp: root.querySelector('#cnc-op-readout'),
      cncSafety: root.querySelector('#cnc-safety-notice'),
      cncDl: root.querySelector('#cnc-dl-link'),
      // BOM & Downloads
      bomSearch: root.querySelector('#bom-search'),
      bomList: root.querySelector('#bom-list'),
      bomCount: root.querySelector('#lbl-bom-count'),
      dlList: root.querySelector('#dl-list'),
    };

    // Sub-tab switcher
    for (const btn of this.els.subtabs) {
      btn.addEventListener('click', () => this.setSubtab(btn.dataset.mfgTab));
    }

    // Assembly controls
    this.els.asmPlay?.addEventListener('click', () => {
      if (!this.asmActive && this.asmStep >= 19) this.asmStep = 1;
      this.asmActive = true;
      this.asmPlaying = !this.asmPlaying;
      this.asmTimer = 0;
      this._emitAssembly(true);
      this.syncUI();
    });
    this.els.asmPrev?.addEventListener('click', () => this.setAssemblyStep(Math.max(1, this.asmStep - 1), { play: false }));
    this.els.asmNext?.addEventListener('click', () => this.setAssemblyStep(Math.min(19, this.asmStep + 1), { play: false }));
    this.els.asmShowAll?.addEventListener('click', () => this.stopAssemblyShowAll());
    this.els.asmRange?.addEventListener('input', (e) => this.setAssemblyStep(Number(e.target.value), { play: false }));

    // Print slicer selector & controls
    if (this.els.printSel) {
      this.els.printSel.innerHTML = this.preview.print_parts.map((p, i) => `<option value="${i}">${p.name || p.id}</option>`).join('');
      this.els.printSel.addEventListener('change', (e) => {
        this.printPartIdx = Number(e.target.value) || 0;
        const p = this.currentPrintPart();
        this.printLayer = Math.max(1, Math.round((p?.layer_count || 30) * 0.65));
        this.syncUI();
        this.drawSlicerCanvas();
      });
    }
    this.els.printLayerRange?.addEventListener('input', (e) => {
      this.printLayer = Number(e.target.value) || 1;
      this.printPlaying = false;
      this.syncUI();
      this.drawSlicerCanvas();
    });
    this.els.printPlay?.addEventListener('click', () => {
      const p = this.currentPrintPart();
      if (this.printLayer >= (p?.layer_count || 40)) this.printLayer = 1;
      this.printPlaying = !this.printPlaying;
      this.syncUI();
    });
    this._bindDragOrbit(this.els.printCanvas, (dx, dy) => {
      this.printYaw += dx * 0.01;
      this.printPitch = Math.max(0.18, Math.min(1.42, this.printPitch + dy * 0.01));
      this.drawSlicerCanvas();
    });

    // CNC selector & controls
    if (this.els.cncSel) {
      this.els.cncSel.innerHTML = this.preview.cnc_parts.map((p, i) => `<option value="${i}">${p.name || p.id}</option>`).join('');
      this.els.cncSel.addEventListener('change', (e) => {
        this.cncPartIdx = Number(e.target.value) || 0;
        this.cncProgress = 0.55;
        this.syncUI();
        this.drawCncCanvas();
      });
    }
    this.els.cncRange?.addEventListener('input', (e) => {
      this.cncProgress = Math.max(0, Math.min(1, Number(e.target.value) / 100));
      this.cncPlaying = false;
      this.syncUI();
      this.drawCncCanvas();
    });
    this.els.cncPlay?.addEventListener('click', () => {
      if (this.cncProgress >= 0.99) this.cncProgress = 0;
      this.cncPlaying = !this.cncPlaying;
      this.syncUI();
    });
    this._bindDragOrbit(this.els.cncCanvas, (dx, dy) => {
      this.cncYaw += dx * 0.01;
      this.cncPitch = Math.max(0.15, Math.min(1.45, this.cncPitch + dy * 0.01));
      this.drawCncCanvas();
    });

    // BOM search & downloads
    this.els.bomSearch?.addEventListener('input', (e) => this.renderBomList(e.target.value));
    this.renderBomList('');
    this.renderDownloads();
    this.syncUI();
  }

  _bindDragOrbit(canvas, onDelta) {
    if (!canvas) return;
    let dragging = false, lx = 0, ly = 0;
    canvas.addEventListener('pointerdown', (e) => {
      dragging = true; lx = e.clientX; ly = e.clientY;
      canvas.setPointerCapture(e.pointerId);
    });
    canvas.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      const dx = e.clientX - lx, dy = e.clientY - ly;
      lx = e.clientX; ly = e.clientY;
      onDelta(dx, dy);
    });
    canvas.addEventListener('pointerup', (e) => {
      dragging = false;
      try { canvas.releasePointerCapture(e.pointerId); } catch {}
    });
  }

  setSubtab(tab) {
    this.activeSubtab = tab;
    for (const b of this.els?.subtabs || []) b.classList.toggle('active', b.dataset.mfgTab === tab);
    for (const p of this.els?.subpanes || []) p.classList.toggle('active', p.dataset.mfgPane === tab);
    if (tab === 'print') this.drawSlicerCanvas();
    if (tab === 'cnc') this.drawCncCanvas();
  }

  setAssemblyStep(stepNum, opts = {}) {
    const maxS = this.assemblySteps.length || 19;
    this.asmStep = Math.max(1, Math.min(maxS, Math.round(stepNum)));
    this.asmActive = true;
    this.asmPlaying = opts.play !== undefined ? !!opts.play : this.asmPlaying;
    this.asmTimer = 0;
    this._emitAssembly(!opts.instant);
    this.syncUI();
  }

  stopAssemblyShowAll() {
    this.asmActive = false;
    this.asmPlaying = false;
    this.asmStep = this.assemblySteps.length || 19;
    this.onAssemblyChange?.({ active: false, step: this.asmStep, guideStep: null, animate: false });
    this.syncUI();
  }

  _emitAssembly(animate) {
    const guideStep = this.assemblySteps[this.asmStep - 1] || null;
    this.onAssemblyChange?.({
      active: this.asmActive,
      step: this.asmStep,
      total: this.assemblySteps.length || 19,
      steps: this.assemblySteps,
      guideStep,
      animate,
    });
  }

  setPrintSlice(partId, layerNum, opts = {}) {
    const idx = this.preview.print_parts.findIndex((p) => p.id === partId || p.name === partId);
    if (idx >= 0) this.printPartIdx = idx;
    const p = this.currentPrintPart();
    if (layerNum != null) this.printLayer = Math.max(1, Math.min(p?.layer_count || 100, Math.round(layerNum)));
    if (opts.play !== undefined) this.printPlaying = !!opts.play;
    this.setSubtab('print');
    this.syncUI();
    this.drawSlicerCanvas();
  }

  setCncPreview(partId, progressPct, opts = {}) {
    const idx = this.preview.cnc_parts.findIndex((p) => p.id === partId || p.name === partId);
    if (idx >= 0) this.cncPartIdx = idx;
    if (progressPct != null) this.cncProgress = Math.max(0, Math.min(1, Number(progressPct) / 100));
    if (opts.play !== undefined) this.cncPlaying = !!opts.play;
    this.setSubtab('cnc');
    this.syncUI();
    this.drawCncCanvas();
  }

  currentPrintPart() {
    return this.preview?.print_parts?.[this.printPartIdx] || this.preview?.print_parts?.[0] || null;
  }

  currentCncPart() {
    return this.preview?.cnc_parts?.[this.cncPartIdx] || this.preview?.cnc_parts?.[0] || null;
  }

  tick(dt) {
    if (this.asmPlaying && this.asmActive) {
      this.asmTimer += dt;
      if (this.asmTimer >= 1.35) {
        this.asmTimer = 0;
        const total = this.assemblySteps.length || 19;
        if (this.asmStep < total) {
          this.asmStep++;
          this._emitAssembly(true);
          this.syncUI();
        } else {
          this.asmPlaying = false;
          this.syncUI();
        }
      }
    }
    if (this.printPlaying && this.activeSubtab === 'print') {
      this.printClock += dt;
      const p = this.currentPrintPart();
      const maxL = p?.layer_count || 40;
      if (this.printClock >= 0.08) {
        this.printClock = 0;
        this.printLayer = this.printLayer < maxL ? this.printLayer + 1 : 1;
        this.syncUI();
        this.drawSlicerCanvas();
      }
    }
    if (this.cncPlaying && this.activeSubtab === 'cnc') {
      this.cncProgress += dt * 0.14;
      if (this.cncProgress > 1) this.cncProgress = 0;
      this.syncUI();
      this.drawCncCanvas();
    }
  }

  syncUI() {
    if (!this.els) return;
    const total = this.assemblySteps.length || 19;
    const gs = this.assemblySteps[this.asmStep - 1];
    if (this.els.asmRange) { this.els.asmRange.max = total; this.els.asmRange.value = this.asmStep; }
    if (this.els.asmBadge) this.els.asmBadge.textContent = `第 ${this.asmStep} / ${total} 步`;
    if (this.els.asmPlay) this.els.asmPlay.textContent = this.asmPlaying ? '暂停' : '播放装配';
    if (gs && this.els.asmCard) {
      this.els.asmCard.innerHTML = `
        <span class="sk">当前工序</span><span class="sv">${gs.title || '-'}</span>
        <span class="sk">材料工艺</span><span class="sv">${gs.material || '-'}</span>
        <span class="sk">紧固扭矩</span><span class="sv">${gs.fastener_torque || '-'}</span>
        <span class="sk">质检要点</span><span class="sv">${gs.qa_check || '-'}</span>
      `;
    }

    // Print slicer UI
    const pp = this.currentPrintPart();
    if (pp) {
      const maxL = pp.layer_count || (pp.layers?.length || 40);
      const curL = Math.max(1, Math.min(maxL, this.printLayer));
      const zMm = +(curL * (pp.layer_height_mm || 0.2)).toFixed(2);
      if (this.els.printSel) this.els.printSel.value = String(this.printPartIdx);
      if (this.els.printLayerRange) { this.els.printLayerRange.max = maxL; this.els.printLayerRange.value = curL; }
      if (this.els.printLayerLbl) this.els.printLayerLbl.textContent = `L${curL} / ${maxL} (Z=${zMm} mm)`;
      if (this.els.printPlay) this.els.printPlay.textContent = this.printPlaying ? '暂停' : '逐层播放';
      if (this.els.printWatertight) {
        this.els.printWatertight.textContent = pp.watertight !== false ? '100% Watertight' : 'Check Mesh';
      }
      if (this.els.printMeta) {
        const bbox = (pp.bbox_mm || [0, 0, 0]).map((v) => Math.round(v)).join('×');
        this.els.printMeta.innerHTML = `
          <span class="sk">材料 / HDT</span><span class="sv">${pp.material} (${pp.hdt_c || 98}°C)</span>
          <span class="sk">耗材 / 耗时</span><span class="sv">${pp.filament_g} g · ${pp.print_time_min} min</span>
          <span class="sk">包络尺寸</span><span class="sv">${bbox} mm (256³ 满盘)</span>
        `;
      }
      if (this.els.printLinks) {
        const base = (f) => String(f || '').split('/').pop();
        const items = [
          pp.threemf_file ? { label: '.3MF 工程盘', file: base(pp.threemf_file) } : null,
          pp.stl_file ? { label: '.STL 水密网', file: base(pp.stl_file) } : null,
          pp.gcode_file ? { label: '.GCODE 切片', file: `${base(pp.gcode_file)}.zip` } : null,
        ].filter(Boolean);
        this.els.printLinks.innerHTML = items.map((it) =>
          `<a class="part-chip" style="text-decoration:none" href="./downloads/${it.file}" download>${it.label}</a>`
        ).join('');
      }
    }

    // CNC UI
    const cp = this.currentCncPart();
    if (cp) {
      if (this.els.cncSel) this.els.cncSel.value = String(this.cncPartIdx);
      if (this.els.cncRange) this.els.cncRange.value = String(Math.round(this.cncProgress * 100));
      if (this.els.cncLbl) this.els.cncLbl.textContent = `${Math.round(this.cncProgress * 100)}%`;
      if (this.els.cncPlay) this.els.cncPlay.textContent = this.cncPlaying ? '暂停' : '模拟走刀';
      if (this.els.cncSafety) {
        this.els.cncSafety.textContent = cp.safety_notice || '兼容 Universal G-Code Sender / LinuxCNC · 未获人工工艺复核与对刀校验严禁直接上真机';
      }
      if (this.els.cncDl && cp.nc_file) {
        const fname = String(cp.nc_file).split('/').pop();
        this.els.cncDl.href = `./downloads/${fname}`;
        this.els.cncDl.title = fname;
        this.els.cncDl.textContent = '下载 .nc 程序';
      }
    }
  }

  _project3D(x, y, z, yaw, pitch, scale, cx, cy) {
    const ca = Math.cos(yaw), sa = Math.sin(yaw);
    const cb = Math.cos(pitch), sb = Math.sin(pitch);
    const rx = x * ca - y * sa;
    const ry = x * sa + y * ca;
    const px = cx + rx * scale;
    const py = cy + (ry * sb - z * cb) * scale;
    return [px, py];
  }

  drawSlicerCanvas() {
    const canvas = this.els?.printCanvas;
    const part = this.currentPrintPart();
    if (!canvas || !part) return;
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const W = Math.max(260, Math.round((rect.width || 280) * dpr));
    const H = Math.max(195, Math.round((rect.height || 210) * dpr));
    if (canvas.width !== W || canvas.height !== H) { canvas.width = W; canvas.height = H; }
    const ctx = canvas.getContext('2d');
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.fillStyle = '#0c1317';
    ctx.fillRect(0, 0, W, H);

    const layers = part.layers || [];
    const maxL = part.layer_count || layers.length || 1;
    const activeFrac = Math.max(0, Math.min(1, (this.printLayer - 1) / Math.max(1, maxL - 1)));
    const activeIdx = Math.min(layers.length - 1, Math.floor(activeFrac * Math.max(0, layers.length - 1)));

    const [bx, by, bz] = part.bbox_mm || [120, 80, 24];
    const bedHalf = Math.max(128, Math.max(bx, by) * 0.62);
    const span = Math.max(bx, by, 72) * 1.38;
    const scale = Math.min(W, H) / span;
    const cx = W * 0.5, cy = H * 0.58;

    const proj = (x, y, z) => this._project3D(x, y, z, this.printYaw, this.printPitch, scale, cx, cy);

    // Draw 256x256 mm build plate grid
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.16)';
    ctx.lineWidth = 1;
    const gStep = 32;
    for (let v = -128; v <= 128; v += gStep) {
      const a = proj(v, -128, 0), b = proj(v, 128, 0);
      ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
      const c = proj(-128, v, 0), d = proj(128, v, 0);
      ctx.beginPath(); ctx.moveTo(c[0], c[1]); ctx.lineTo(d[0], d[1]); ctx.stroke();
    }
    // Plate border
    ctx.strokeStyle = 'rgba(15, 181, 155, 0.42)';
    ctx.lineWidth = 1.4;
    const platePts = [[-128, -128], [128, -128], [128, 128], [-128, 128], [-128, -128]].map(([x, y]) => proj(x, y, 0));
    ctx.beginPath();
    platePts.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
    ctx.stroke();

    // Draw lower layers in translucent slate
    ctx.lineWidth = Math.max(1, dpr * 0.85);
    const zBoost = Math.max(1, 32 / Math.max(10, bz)) * 0.9;
    const stride = layers.length > 36 ? 2 : 1;
    for (let li = 0; li < activeIdx; li += stride) {
      const lay = layers[li];
      const z = (lay.z ?? lay.z_mm ?? li * 0.2) * zBoost;
      ctx.strokeStyle = 'rgba(148, 175, 195, 0.28)';
      for (const poly of lay.paths || []) {
        if (!poly || poly.length < 2) continue;
        ctx.beginPath();
        for (let k = 0; k < poly.length; k++) {
          const [px, py] = proj(poly[k][0], poly[k][1], z);
          if (k === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.stroke();
      }
    }

    // Draw active layer in Cantus teal
    const curLay = layers[activeIdx];
    if (curLay) {
      const z = (curLay.z ?? curLay.z_mm ?? this.printLayer * 0.2) * zBoost;
      ctx.strokeStyle = '#12d4b6';
      ctx.lineWidth = Math.max(1.8, dpr * 1.45);
      let tipPt = null;
      for (const poly of curLay.paths || []) {
        if (!poly || poly.length < 2) continue;
        ctx.beginPath();
        for (let k = 0; k < poly.length; k++) {
          const [px, py] = proj(poly[k][0], poly[k][1], z);
          if (k === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
          tipPt = [px, py];
        }
        ctx.stroke();
      }
      // Hotend nozzle dot
      if (tipPt) {
        ctx.fillStyle = '#facc15';
        ctx.beginPath();
        ctx.arc(tipPt[0], tipPt[1], 4 * dpr, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    void bedHalf;
  }

  drawCncCanvas() {
    const canvas = this.els?.cncCanvas;
    const part = this.currentCncPart();
    if (!canvas || !part) return;
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const W = Math.max(260, Math.round((rect.width || 280) * dpr));
    const H = Math.max(195, Math.round((rect.height || 210) * dpr));
    if (canvas.width !== W || canvas.height !== H) { canvas.width = W; canvas.height = H; }
    const ctx = canvas.getContext('2d');
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.fillStyle = '#0c1317';
    ctx.fillRect(0, 0, W, H);

    const [sx, sy, sz] = part.stock_mm || [100, 100, 15];
    const span = Math.max(sx, sy, 80) * 1.38;
    const scale = Math.min(W, H) / span;
    const cx = W * 0.5, cy = H * 0.58;
    const proj = (x, y, z) => this._project3D(x, y, z, this.cncYaw, this.cncPitch, scale, cx, cy);

    // Draw raw stock bounding wireframe
    const hx = sx * 0.5, hy = sy * 0.5;
    const boxEdges = [
      [[-hx, -hy, 0], [hx, -hy, 0]], [[hx, -hy, 0], [hx, hy, 0]], [[hx, hy, 0], [-hx, hy, 0]], [[-hx, hy, 0], [-hx, -hy, 0]],
      [[-hx, -hy, sz], [hx, -hy, sz]], [[hx, -hy, sz], [hx, hy, sz]], [[hx, hy, sz], [-hx, hy, sz]], [[-hx, hy, sz], [-hx, -hy, sz]],
      [[-hx, -hy, 0], [-hx, -hy, sz]], [[hx, -hy, 0], [hx, -hy, sz]], [[hx, hy, 0], [hx, hy, sz]], [[-hx, hy, 0], [-hx, hy, sz]],
    ];
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.25)';
    ctx.lineWidth = 1;
    for (const [a, b] of boxEdges) {
      const pa = proj(a[0], a[1], a[2]), pb = proj(b[0], b[1], b[2]);
      ctx.beginPath(); ctx.moveTo(pa[0], pa[1]); ctx.lineTo(pb[0], pb[1]); ctx.stroke();
    }

    // Flatten segment polylines to step units for smooth 0-100% toolpath scrubbing
    const segs = part.segments || [];
    let totalSteps = 0;
    const flat = [];
    for (const seg of segs) {
      const pts = seg.pts || [];
      for (let i = 0; i < pts.length - 1; i++) {
        flat.push({ seg, a: pts[i], b: pts[i + 1] });
        totalSteps++;
      }
    }
    const cutoff = Math.max(1, Math.round(this.cncProgress * totalSteps));

    // Draw future paths faintly
    ctx.lineWidth = 1;
    for (let i = cutoff; i < flat.length; i++) {
      const f = flat[i];
      const pa = proj(f.a[0], f.a[1], f.a[2] ?? 0);
      const pb = proj(f.b[0], f.b[1], f.b[2] ?? 0);
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.14)';
      ctx.setLineDash([]);
      ctx.beginPath(); ctx.moveTo(pa[0], pa[1]); ctx.lineTo(pb[0], pb[1]); ctx.stroke();
    }

    // Draw executed toolpath: G0 amber dashed, G1 cyan/emerald solid
    let curSeg = segs[0] || null;
    let tip = [0, 0, sz + 8];
    for (let i = 0; i < Math.min(cutoff, flat.length); i++) {
      const f = flat[i];
      curSeg = f.seg;
      tip = f.b;
      const isRapid = /^g0|rapid/i.test(String(f.seg.type || 'G1'));
      const pa = proj(f.a[0], f.a[1], f.a[2] ?? 0);
      const pb = proj(f.b[0], f.b[1], f.b[2] ?? 0);
      ctx.strokeStyle = isRapid ? 'rgba(245, 158, 11, 0.85)' : '#0fb59b';
      ctx.lineWidth = isRapid ? 1.1 * dpr : 1.7 * dpr;
      ctx.setLineDash(isRapid ? [4 * dpr, 3 * dpr] : []);
      ctx.beginPath(); ctx.moveTo(pa[0], pa[1]); ctx.lineTo(pb[0], pb[1]); ctx.stroke();
    }
    ctx.setLineDash([]);

    // Draw animated 3-axis spindle tool head
    const pTip = proj(tip[0], tip[1], tip[2] ?? 0);
    const pTop = proj(tip[0], tip[1], (tip[2] ?? 0) + Math.max(18, sz * 1.4));
    ctx.strokeStyle = '#f8fafc';
    ctx.lineWidth = 3.2 * dpr;
    ctx.beginPath(); ctx.moveTo(pTip[0], pTip[1]); ctx.lineTo(pTop[0], pTop[1]); ctx.stroke();
    ctx.fillStyle = '#12d4b6';
    ctx.beginPath(); ctx.arc(pTip[0], pTip[1], 3.8 * dpr, 0, Math.PI * 2); ctx.fill();

    // Update live CNC operation telemetry readout
    if (this.els?.cncOp && curSeg) {
      const isRapid = /^g0|rapid/i.test(String(curSeg.type || 'G1'));
      this.els.cncOp.innerHTML = `
        <span class="sk">当前工序</span><span class="sv">${curSeg.op || '-'}</span>
        <span class="sk">指令 / 刀具</span><span class="sv">${isRapid ? 'G0 快移' : 'G1 切削'} · Ø${curSeg.tool_d_mm ?? '-'} mm</span>
        <span class="sk">主轴 / 进给</span><span class="sv">${curSeg.rpm ?? '-'} RPM · F${curSeg.feed ?? '-'} mm/min</span>
        <span class="sk">加工周期 / 毛坯</span><span class="sv">${part.cycle_time_min ?? '-'} min · ${sx}×${sy}×${sz} mm</span>
      `;
    }
  }

  renderBomList(query) {
    if (!this.els?.bomList) return;
    const q = String(query || '').trim().toLowerCase();
    const filtered = this.bomRows.filter((r) => {
      if (!q) return true;
      return `${r.item_no} ${r.part_id} ${r.name_zh} ${r.name_en} ${r.material} ${r.process} ${r.mass_group || ''}`.toLowerCase().includes(q);
    });
    if (this.els.bomCount) this.els.bomCount.textContent = `${filtered.length} / ${this.bomRows.length} 项`;
    this.els.bomList.innerHTML = filtered.map((r) => `
      <div class="bom-item">
        <div class="bom-item-top">
          <span>${r.item_no} · ${r.name_zh}</span>
          <span class="ce-num" style="color:var(--ce-accent);white-space:nowrap">×${r.qty} · ${r.total_mass_kg}kg</span>
        </div>
        <div class="bom-item-sub">${r.mass_group ? `[${r.mass_group.slice(2)}] ` : ''}${r.process} · ${r.material}</div>
      </div>
    `).join('') || '<div class="bom-item">无匹配 BOM 条目</div>';
  }

  renderDownloads() {
    if (!this.els?.dlList) return;
    const base = (f) => String(f || '').split('/').pop();
    const seen = new Set();
    const files = [];
    const add = (label, ext, file) => {
      const fn = base(file);
      if (!fn || seen.has(fn)) return;
      seen.add(fn);
      files.push({ label, ext, file: fn });
    };

    for (const p of this.preview?.print_parts || []) {
      const short = (p.name || p.id).slice(0, 12);
      if (p.threemf_file) add(`${short} (.3mf)`, '3D Print 3MF', p.threemf_file);
      if (p.stl_file) add(`${short} (.stl)`, 'Watertight STL', p.stl_file);
      if (p.gcode_file) add(`${short} (.gcode.zip)`, 'PrusaSlicer 2.7.2', `${base(p.gcode_file)}.zip`);
    }
    for (const c of this.preview?.cnc_parts || []) {
      const short = (c.name || c.id).slice(0, 12);
      if (c.nc_file) add(`${short} (.nc)`, '3-Axis CNC', c.nc_file);
    }

    add('整机装配 (.step.zip)', 'OCCT 7.9.3 AP242', 'ai_desktop_assembly_ap242.step.zip');
    add('紫铜冷头图纸 (.dxf)', 'CNC 2D DXF', 'cold_plate_c11000.dxf');
    add('CNC 工艺安全卡 (.md)', 'Setup Sheet', 'cnc_setup_sheet.md');
    add('参数化建模 (.py)', 'CadQuery B-Rep', 'parametric_ai_desktop.py');
    add('蜂窝侧板展开 (.dxf)', 'Sheet Metal', 'chassis_sideplate_flat.dxf');
    add('机箱骨架展开 (.dxf)', 'Sheet Metal', 'chassis_frame_flat.dxf');
    add('总装工程图 (.svg)', '2D Drawing', 'assembly_overview.svg');
    add('运动学骨架 (.urdf)', 'Kinematics', 'ai_desktop.urdf');
    add('完整 BOM 表 (.csv)', '27 Lines', 'bom_full.csv');

const DL_SIZES = {
      'ai_desktop_assembly_ap242.step.zip': '790 KB',
      'parametric_ai_desktop.py': '28 KB',
      'cold_plate_c11000.dxf': '33 KB',
      'chassis_sideplate_flat.dxf': '40 KB',
      'chassis_frame_flat.dxf': '5.6 KB',
      'assembly_overview.svg': '7.0 KB',
      'cold_plate_c11000_cu_3axis.nc': '5.8 KB',
      'chassis_beam_secc_3axis.nc': '4.9 KB',
      'cnc_setup_sheet.md': '1.7 KB',
      'fan_air_shroud_plenum.3mf': '1.3 KB',
      'fan_air_shroud_plenum.stl': '1.6 KB',
      'fan_air_shroud_plenum.gcode.zip': '248 KB',
      'gpu_anti_sag_bracket.3mf': '1.3 KB',
      'gpu_anti_sag_bracket.stl': '2.0 KB',
      'gpu_anti_sag_bracket.gcode.zip': '170 KB',
      'radiator_adapter_frame.3mf': '1.3 KB',
      'radiator_adapter_frame.stl': '1.6 KB',
      'radiator_adapter_frame.gcode.zip': '104 KB',
      'harness_cable_comb.3mf': '2.0 KB',
      'harness_cable_comb.stl': '6.1 KB',
      'harness_cable_comb.gcode.zip': '30 KB',
      'ai_desktop.urdf': '4.6 KB',
      'bom_full.csv': '11 KB',
    };
    this.els.dlList.innerHTML = files.map((f) => `
      <a class="dl-link" href="./downloads/${f.file}" download>
        <span>${f.label}</span>
        <span class="ext ce-num">${f.ext}${DL_SIZES[f.file] ? " · " + DL_SIZES[f.file] : ""}</span>
      </a>
    `).join('');
  }
}
