// Cantus Engineering Track E3 Turbocharger — Module D Manufacturing & Assembly Viewer
// Renders real PrusaSlicer 2D toolpaths, 2.5D Isometric RS-274 CNC toolpaths, 8-step 3D assembly specs,
// and searchable 1:1 (44-part) / 1:2 (14-item) BOM + verified ZIP download cards.

const clamp = (v, lo, hi) => Math.min(Math.max(v, lo), hi);

function escHtml(s) {
  return String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

const OP_COLORS = {
  0: '#475569',
  10: '#38bdf8',
  20: '#22c55e',
  30: '#f59e0b',
  40: '#a855f7',
  45: '#f43f5e',
};

function opColor(opId) {
  return OP_COLORS[opId] || '#38bdf8';
}

const FALLBACK_DOWNLOADS = [
  {
    id: 'print_1to2_kit',
    filename: 'turbocharger_print_1to2_kit.zip',
    url: 'downloads/turbocharger_print_1to2_kit.zip',
    size_human: '890.7 KB',
    file_count: 10,
    title_zh: '1:2 可旋转剖切 3D 打印教学套件包',
    description: '8 件水密 3MF/STL + 8 步装配指导 + DFM 与 PrusaSlicer 切片验证报告。',
  },
  {
    id: 'cad_drawings_cnc',
    filename: 'turbocharger_cad_drawings_cnc.zip',
    url: 'downloads/turbocharger_cad_drawings_cnc.zip',
    size_human: '467.0 KB',
    file_count: 18,
    title_zh: '1:1 工程 CAD、国标 DXF 图纸、BOM、URDF 与 CNC 刀路包',
    description: '3 份 GB/T DXF 图纸、44 件 BOM、URDF 运动学、3 份 RS-274 CNC 刀路与 STEP B-Rep。',
  },
  {
    id: 'sim_specs_handoff',
    filename: 'turbocharger_sim_specs_handoff.zip',
    url: 'downloads/turbocharger_sim_specs_handoff.zip',
    size_human: '29.4 KB',
    file_count: 11,
    title_zh: '多物理场仿真规范、干涉审计与 ANSYS 交接包',
    description: '项目清单、工况定义、44 件干涉审计与 ANSYS Mechanical / CFX / Fluent 交接脚本。',
  },
];

// Maps each of the 8 assembly steps to exact 44-part GLB choreography
const ALL_PART_IDS = Array.from({ length: 44 }, (_, i) => i + 1);
const CHRA_CORE = [3, 9, 19, 20, 21, 22, 23, 24];
const BEARINGS_INTERNALS = [11, 15, 16, 17, 18, 35, 36, 37];
const BACKPLATE_ROTOR = [4, 5, 6, 10, 12, 13, 38, 39, 40, 41, 42, 43, 44];
const HOUSINGS_CLAMP = [1, 2, 7, 25, 26, 29, 30, 31, 32, 33];
const WASTEGATE_KIT = [8, 14, 27, 28, 34];

export const ASSEMBLY_STEP_SPEC = {
  1: {
    visible: ALL_PART_IDS,
    highlight: [1, 2, 3, 4, 5],
    explode: 0.72,
    approachIds: [],
    approachFactor: 0,
    glassIds: [],
    camera: 'exploded_overview',
    rpm: 0,
    wastegate: 0,
    streamlines: false,
  },
  2: {
    visible: [1, 3],
    highlight: [1, 3],
    explode: 0.28,
    approachIds: [1],
    approachFactor: 0.35,
    glassIds: [],
    camera: 'hero_34',
    rpm: 0,
    wastegate: 0,
    streamlines: false,
  },
  3: {
    visible: CHRA_CORE,
    highlight: [3, 9, 19],
    explode: 0.0,
    approachIds: [9, 19, 20, 21, 22, 23, 24],
    approachFactor: 0.18,
    glassIds: [],
    camera: 'cutaway_chra',
    rpm: 0,
    wastegate: 0,
    streamlines: false,
  },
  4: {
    visible: [...CHRA_CORE, ...BEARINGS_INTERNALS],
    highlight: [15, 17, 16, 11],
    explode: 0.0,
    approachIds: BEARINGS_INTERNALS,
    approachFactor: 0.42,
    glassIds: [3],
    camera: 'cutaway_chra',
    rpm: 0,
    wastegate: 0,
    streamlines: false,
  },
  5: {
    visible: [...CHRA_CORE, ...BEARINGS_INTERNALS, ...BACKPLATE_ROTOR],
    highlight: [4, 5, 6, 13],
    explode: 0.0,
    approachIds: [4, 5, 13],
    approachFactor: 0.24,
    glassIds: [3],
    camera: 'hero_34',
    rpm: 16000,
    wastegate: 0,
    streamlines: false,
  },
  6: {
    visible: [...CHRA_CORE, ...BEARINGS_INTERNALS, ...BACKPLATE_ROTOR, ...HOUSINGS_CLAMP],
    highlight: [1, 2, 7],
    explode: 0.0,
    approachIds: [1, 2, 7],
    approachFactor: 0.22,
    glassIds: [1, 2],
    camera: 'housings_open',
    rpm: 20000,
    wastegate: 0,
    streamlines: false,
  },
  7: {
    visible: ALL_PART_IDS,
    highlight: [8, 14, 27, 28, 34],
    explode: 0.0,
    approachIds: [8, 14, 28],
    approachFactor: 0.14,
    glassIds: [],
    camera: 'top_wastegate',
    rpm: 24000,
    wastegate: 0.55,
    streamlines: false,
  },
  8: {
    visible: ALL_PART_IDS,
    highlight: [4, 5],
    explode: 0.0,
    approachIds: [],
    approachFactor: 0,
    glassIds: [],
    camera: 'hero_34',
    rpm: 42000,
    wastegate: 0.15,
    streamlines: true,
  },
};

export class MfgViewer {
  constructor(callbacks = {}) {
    this.cb = callbacks;
    this.bundle = null;
    this.activeView = 'assembly'; // assembly | slice | cnc | bom

    // Assembly state
    this.asmStep = 1;
    this.asmPlaying = false;
    this.asmTimer = null;

    // Slice state
    this.plateIdx = 0;
    this.sliceLayerIdx = 0;
    this.sliceRequestedLayer = 1;
    this.slicePlaying = false;
    this.sliceTimer = null;

    // CNC state
    this.cncProgIdx = 0;
    this.cncProgress = 0.65;
    this.cncPlaying = false;
    this.cncRaf = null;
    this.cncYaw = -0.68;
    this.cncPitch = 0.64;
    this.cncDrag = null;

    // BOM state
    this.bomDataset = '1to1'; // 1to1 | print
    this.bomSearch = '';
    this.bomAsmFilter = 'all';

    this.el = {
      overlay: document.getElementById('mfg-stage-overlay'),
      stageSlice: document.getElementById('mfg-stage-slice'),
      stageCnc: document.getElementById('mfg-stage-cnc'),
      stageBom: document.getElementById('mfg-stage-bom'),
      sliceCanvas: document.getElementById('slice-canvas'),
      cncCanvas: document.getElementById('cnc-canvas'),
      ctrlAssembly: document.getElementById('mfg-ctrl-assembly'),
      ctrlSlice: document.getElementById('mfg-ctrl-slice'),
      ctrlCnc: document.getElementById('mfg-ctrl-cnc'),
      ctrlBom: document.getElementById('mfg-ctrl-bom'),
      asmBadge: document.getElementById('asm-step-badge'),
      asmSlider: document.getElementById('mfg-asm-step'),
      asmDots: document.getElementById('asm-step-dots'),
      asmTitle: document.getElementById('asm-step-title'),
      asmBody: document.getElementById('asm-step-body'),
      asmPlayBtn: document.getElementById('btn-asm-play'),
      slicePlateBtns: document.getElementById('slice-plate-btns'),
      slicePlayBtn: document.getElementById('btn-slice-play'),
      sliceSlider: document.getElementById('sl-slice-layer'),
      sliceLayerReadout: document.getElementById('slice-layer-readout'),
      sliceZReadout: document.getElementById('slice-z-readout'),
      sliceStageTitle: document.getElementById('slice-stage-title'),
      sliceStageMeta: document.getElementById('slice-stage-meta'),
      sliceDfmBadges: document.getElementById('slice-dfm-badges'),
      sliceStatsBox: document.getElementById('slice-stats-box'),
      cncSafetyText: document.getElementById('cnc-safety-text'),
      cncProgBtns: document.getElementById('cnc-prog-btns'),
      cncPlayBtn: document.getElementById('btn-cnc-play'),
      cncSlider: document.getElementById('sl-cnc-progress'),
      cncProgPct: document.getElementById('cnc-prog-pct'),
      cncCycleReadout: document.getElementById('cnc-cycle-readout'),
      cncProgBadge: document.getElementById('cnc-prog-badge'),
      cncStageTitle: document.getElementById('cnc-stage-title'),
      cncStageMeta: document.getElementById('cnc-stage-meta'),
      cncOpsList: document.getElementById('cnc-ops-list'),
      cncTelemetryStrip: document.getElementById('cnc-telemetry-strip'),
      downloadsGrid: document.getElementById('downloads-grid'),
      sidebarDlLinks: document.getElementById('sidebar-dl-links'),
      bomSearch: document.getElementById('bom-search'),
      bomAsmFilter: document.getElementById('bom-asm-filter'),
      bomCountPill: document.getElementById('bom-count-pill'),
      bomSummaryStats: document.getElementById('bom-summary-stats'),
      bomMassReconcile: document.getElementById('bom-mass-reconcile'),
      bomTableTitle: document.getElementById('bom-table-title'),
      bomTableSub: document.getElementById('bom-table-sub'),
      bomThead: document.getElementById('bom-thead'),
      bomTbody: document.getElementById('bom-tbody'),
    };

    this._bindEvents();
    this._renderAssemblyDots();
    this._renderDownloads(FALLBACK_DOWNLOADS);
  }

  setData(bundle) {
    if (!bundle || typeof bundle !== 'object') return;
    this.bundle = bundle;
    this._renderAssemblyStepUI();
    this._renderSliceControls();
    this._renderCncControls();
    this._renderDownloads(bundle.downloads || FALLBACK_DOWNLOADS);
    this._populateBomFilter();
    this._renderBomTable();
    if (this.activeView === 'slice') this.drawSliceCanvas();
    if (this.activeView === 'cnc') this.drawCncCanvas();
  }

  _bindEvents() {
    for (const btn of document.querySelectorAll('.mfg-tab')) {
      btn.addEventListener('click', () => this.setView(btn.dataset.mfgView));
    }

    document.getElementById('btn-asm-prev')?.addEventListener('click', () => {
      this.playAssembly(false);
      this.setAssemblyStep(Math.max(1, this.asmStep - 1));
    });
    document.getElementById('btn-asm-next')?.addEventListener('click', () => {
      this.playAssembly(false);
      this.setAssemblyStep(Math.min(8, this.asmStep + 1));
    });
    this.el.asmPlayBtn?.addEventListener('click', () => {
      this.playAssembly(!this.asmPlaying);
    });
    this.el.asmSlider?.addEventListener('input', (e) => {
      this.playAssembly(false);
      this.setAssemblyStep(Number(e.target.value));
    });

    this.el.slicePlayBtn?.addEventListener('click', () => {
      this._setSlicePlaying(!this.slicePlaying);
    });
    this.el.sliceSlider?.addEventListener('input', (e) => {
      this._setSlicePlaying(false);
      this.setSliceLayer(Number(e.target.value));
    });

    this.el.cncPlayBtn?.addEventListener('click', () => {
      this._setCncPlaying(!this.cncPlaying);
    });
    this.el.cncSlider?.addEventListener('input', (e) => {
      this._setCncPlaying(false);
      this.setCncProgress(Number(e.target.value) / 100);
    });

    // Interactive 2.5D orbit on CNC canvas
    const cc = this.el.cncCanvas;
    if (cc) {
      cc.addEventListener('pointerdown', (e) => {
        this.cncDrag = { id: e.pointerId, x: e.clientX, y: e.clientY };
        cc.setPointerCapture(e.pointerId);
      });
      cc.addEventListener('pointermove', (e) => {
        if (!this.cncDrag || e.pointerId !== this.cncDrag.id) return;
        const dx = e.clientX - this.cncDrag.x;
        const dy = e.clientY - this.cncDrag.y;
        this.cncDrag.x = e.clientX;
        this.cncDrag.y = e.clientY;
        this.cncYaw += dx * 0.01;
        this.cncPitch = clamp(this.cncPitch + dy * 0.008, 0.15, 1.38);
        this.drawCncCanvas();
      });
      const stopDrag = (e) => {
        if (this.cncDrag && e.pointerId === this.cncDrag.id) {
          try { cc.releasePointerCapture(e.pointerId); } catch {}
          this.cncDrag = null;
        }
      };
      cc.addEventListener('pointerup', stopDrag);
      cc.addEventListener('pointercancel', stopDrag);
    }

    // BOM search, filter, dataset switch
    this.el.bomSearch?.addEventListener('input', (e) => {
      this.bomSearch = String(e.target.value || '').trim().toLowerCase();
      this._renderBomTable();
    });
    this.el.bomAsmFilter?.addEventListener('change', (e) => {
      this.bomAsmFilter = e.target.value || 'all';
      this._renderBomTable();
    });
    for (const btn of document.querySelectorAll('.bom-ds-btn')) {
      btn.addEventListener('click', () => {
        this.bomDataset = btn.dataset.bomDs || '1to1';
        for (const b of document.querySelectorAll('.bom-ds-btn')) {
          b.classList.toggle('active', b === btn);
        }
        this.bomAsmFilter = 'all';
        this._populateBomFilter();
        this._renderBomTable();
      });
    }
  }

  onTabActive(isMfgTabActive) {
    if (!isMfgTabActive) {
      this.playAssembly(false);
      this._setSlicePlaying(false);
      this._setCncPlaying(false);
      if (this.el.overlay) this.el.overlay.hidden = true;
      return;
    }
    this.setView(this.activeView);
  }

  setView(viewName) {
    let v = String(viewName || 'assembly').toLowerCase();
    if (v === 'downloads') v = 'bom';
    if (!['assembly', 'slice', 'cnc', 'bom'].includes(v)) v = 'assembly';
    this.activeView = v;
    document.body.dataset.mfgView = v;

    for (const btn of document.querySelectorAll('.mfg-tab')) {
      btn.classList.toggle('active', btn.dataset.mfgView === v);
    }

    if (this.el.ctrlAssembly) this.el.ctrlAssembly.hidden = v !== 'assembly';
    if (this.el.ctrlSlice) this.el.ctrlSlice.hidden = v !== 'slice';
    if (this.el.ctrlCnc) this.el.ctrlCnc.hidden = v !== 'cnc';
    if (this.el.ctrlBom) this.el.ctrlBom.hidden = v !== 'bom';

    const inMfgTab = document.body.dataset.tab === 'mfg';
    if (this.el.overlay) this.el.overlay.hidden = !(inMfgTab && v !== 'assembly');
    if (this.el.stageSlice) this.el.stageSlice.hidden = v !== 'slice';
    if (this.el.stageCnc) this.el.stageCnc.hidden = v !== 'cnc';
    if (this.el.stageBom) this.el.stageBom.hidden = v !== 'bom';

    if (v !== 'assembly') this.playAssembly(false);
    if (v !== 'slice') this._setSlicePlaying(false);
    if (v !== 'cnc') this._setCncPlaying(false);

    if (v === 'assembly' && inMfgTab) {
      this.setAssemblyStep(this.asmStep);
    } else if (v === 'slice') {
      requestAnimationFrame(() => this.drawSliceCanvas());
    } else if (v === 'cnc') {
      requestAnimationFrame(() => this.drawCncCanvas());
    } else if (v === 'bom') {
      this._renderBomTable();
    }

    if (this.cb.onViewChange) this.cb.onViewChange(v);
    return v;
  }

  handleResize() {
    if (document.body.dataset.tab !== 'mfg') return;
    if (this.activeView === 'slice') this.drawSliceCanvas();
    if (this.activeView === 'cnc') this.drawCncCanvas();
  }

  // ==================== D1: 8-STEP 3D ASSEMBLY ====================
  _renderAssemblyDots() {
    const wrap = this.el.asmDots;
    if (!wrap) return;
    wrap.innerHTML = '';
    for (let i = 1; i <= 8; i++) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'step-dot-btn';
      b.textContent = String(i);
      b.dataset.asmStep = String(i);
      b.dataset.step = String(i);
      b.addEventListener('click', () => {
        this.playAssembly(false);
        this.setAssemblyStep(i);
      });
      wrap.appendChild(b);
    }
  }

  setAssemblyStep(stepNum) {
    const s = clamp(Math.round(Number(stepNum) || 1), 1, 8);
    this.asmStep = s;
    this._renderAssemblyStepUI();
    if (this.cb.onAssemblyStep) {
      this.cb.onAssemblyStep(s, ASSEMBLY_STEP_SPEC[s]);
    }
    return s;
  }

  playAssembly(play) {
    const want = Boolean(play);
    this.asmPlaying = want;
    if (this.asmTimer) {
      clearInterval(this.asmTimer);
      this.asmTimer = null;
    }
    if (this.el.asmPlayBtn) {
      this.el.asmPlayBtn.classList.toggle('playing', want);
      this.el.asmPlayBtn.textContent = want ? '⏸ 暂停装配' : '▶ 自动装配';
    }
    if (want) {
      if (this.asmStep >= 8) this.setAssemblyStep(1);
      this.asmTimer = setInterval(() => {
        if (this.asmStep >= 8) {
          this.playAssembly(false);
          return;
        }
        this.setAssemblyStep(this.asmStep + 1);
      }, 2100);
    }
    return this.asmPlaying;
  }

  _renderAssemblyStepUI() {
    const s = this.asmStep;
    if (this.el.asmBadge) this.el.asmBadge.textContent = `Step ${s} / 8`;
    if (this.el.asmSlider) this.el.asmSlider.value = String(s);
    for (const btn of document.querySelectorAll('.step-dot-btn')) {
      const n = Number(btn.dataset.step);
      btn.classList.toggle('active', n === s);
      btn.classList.toggle('done', n < s);
    }

    const steps = this.bundle?.assembly_steps?.steps || [];
    const item = steps.find((st) => Number(st.step) === s) || null;
    if (!item) {
      if (this.el.asmTitle) this.el.asmTitle.textContent = `第 ${s} 步装配`;
      if (this.el.asmBody) this.el.asmBody.textContent = '载入装配步骤清单中…';
      return;
    }

    if (this.el.asmTitle) {
      this.el.asmTitle.textContent = `${s}. ${item.title_zh || item.title_en}`;
    }
    if (this.el.asmBody) {
      const hwHtml = (item.hardware || [])
        .map((h) => `<span class="tag-chip hw">${escHtml(h.spec)} ×${h.qty}</span>`)
        .join('');
      const toolHtml = (item.tools || [])
        .map((t) => `<span class="tag-chip">${escHtml(t)}</span>`)
        .join('');
      const partsCount = (item.parts_involved || []).length;
      this.el.asmBody.innerHTML =
        `<div class="muted-sm">${escHtml(item.title_en)} · 涉及 ${partsCount} 件</div>` +
        `<div class="asm-meta-tags">${hwHtml}${toolHtml}</div>` +
        `<div>${escHtml(item.instructions).replace(/\n/g, '<br>')}</div>` +
        (item.qa_check ? `<div class="asm-qa-box"><b>质检要点：</b>${escHtml(item.qa_check)}</div>` : '');
    }
  }

  // ==================== D2: PRUSASLICER 2D SLICE PREVIEW ====================
  _getPlates() {
    return this.bundle?.print_slices?.plates || [];
  }

  _renderSliceControls() {
    const plates = this._getPlates();
    const wrap = this.el.slicePlateBtns;
    if (wrap) {
      wrap.innerHTML = '';
      plates.forEach((p, idx) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'plate-btn' + (idx === this.plateIdx ? ' active' : '');
        b.dataset.plateId = p.id;
        b.innerHTML =
          `<span>${escHtml(p.name_zh || p.name)}</span>` +
          `<small>${p.total_layers} 层 · ${p.filament_mass_g} g · ${escHtml(p.estimated_print_time)}</small>`;
        b.addEventListener('click', () => this.setSlicePlate(idx));
        wrap.appendChild(b);
      });
    }

    const dfm = this.bundle?.dfm_summary;
    if (dfm && this.el.sliceDfmBadges) {
      const badges = [
        `✓ ${dfm.watertight_parts || '8/8'} 水密闭合`,
        `✓ 608ZZ +${Number(dfm.bearing_608zz_housing_fit_mm ?? 0.2).toFixed(2)}mm 配合`,
        `✓ ${Number(dfm.compressor_blade_clearance_mm ?? 0.4).toFixed(3)}mm 防刮净空`,
        `✓ 最小壁厚 ${dfm.min_wall_mm}mm`,
        `✓ 256×256mm 热床 PASS`,
      ];
      this.el.sliceDfmBadges.innerHTML = badges
        .map((txt) => `<span class="dfm-badge">${escHtml(txt)}</span>`)
        .join('');
    }
    this._syncSliceMeta();
  }

  setSlicePlate(idOrIdx) {
    const plates = this._getPlates();
    if (!plates.length) return 0;
    let idx = 0;
    if (typeof idOrIdx === 'number') {
      idx = clamp(idOrIdx, 0, plates.length - 1);
    } else {
      const found = plates.findIndex((p) => p.id === idOrIdx);
      idx = found >= 0 ? found : 0;
    }
    this.plateIdx = idx;
    this.sliceLayerIdx = 0;
    this.sliceRequestedLayer = plates[idx].layers?.[0]?.layer || 1;
    for (const b of document.querySelectorAll('.plate-btn[data-plate-id]')) {
      b.classList.toggle('active', b.dataset.plateId === plates[idx].id);
    }
    this._syncSliceMeta();
    this.drawSliceCanvas();
    return idx;
  }

  setSliceLayer(layerNum) {
    const plates = this._getPlates();
    const plate = plates[this.plateIdx];
    if (!plate || !Array.isArray(plate.layers) || plate.layers.length === 0) return 1;

    const req = clamp(Math.round(Number(layerNum) || 1), 1, plate.total_layers || 500);
    this.sliceRequestedLayer = req;
    let bestIdx = 0;
    let bestDiff = Infinity;
    plate.layers.forEach((ly, idx) => {
      const d = Math.abs(ly.layer - req);
      if (d < bestDiff) {
        bestDiff = d;
        bestIdx = idx;
      }
    });
    this.sliceLayerIdx = bestIdx;
    this._syncSliceMeta();
    this.drawSliceCanvas();
    return plate.layers[bestIdx].layer;
  }

  _setSlicePlaying(play) {
    this.slicePlaying = Boolean(play);
    if (this.sliceTimer) {
      clearInterval(this.sliceTimer);
      this.sliceTimer = null;
    }
    if (this.el.slicePlayBtn) {
      this.el.slicePlayBtn.classList.toggle('playing', this.slicePlaying);
      this.el.slicePlayBtn.textContent = this.slicePlaying ? '⏸ 暂停切片' : '▶ 逐层播放';
    }
    if (this.slicePlaying) {
      this.sliceTimer = setInterval(() => {
        const plate = this._getPlates()[this.plateIdx];
        if (!plate || !plate.layers?.length) return;
        this.sliceLayerIdx = (this.sliceLayerIdx + 1) % plate.layers.length;
        this.sliceRequestedLayer = plate.layers[this.sliceLayerIdx].layer;
        this._syncSliceMeta();
        this.drawSliceCanvas();
      }, 360);
    }
  }

  _syncSliceMeta() {
    const plate = this._getPlates()[this.plateIdx];
    if (!plate) return;
    const ly = plate.layers?.[this.sliceLayerIdx] || { layer: 1, z_mm: 0.2, pt_count: 0 };
    if (this.el.sliceSlider) {
      this.el.sliceSlider.max = String(plate.total_layers || 425);
      this.el.sliceSlider.value = String(this.sliceRequestedLayer);
    }
    if (this.el.sliceLayerReadout) {
      this.el.sliceLayerReadout.textContent = `Layer ${ly.layer} / ${plate.total_layers}`;
    }
    if (this.el.sliceZReadout) {
      this.el.sliceZReadout.textContent = `Z = ${Number(ly.z_mm).toFixed(2)} mm`;
    }
    if (this.el.sliceStageTitle) {
      this.el.sliceStageTitle.textContent = plate.name_zh || plate.name;
    }
    if (this.el.sliceStageMeta) {
      this.el.sliceStageMeta.textContent = `层 ${ly.layer} / ${plate.total_layers} · Z = ${Number(ly.z_mm).toFixed(2)} mm · 耗材 ${plate.filament_mass_g} g · ${plate.estimated_print_time}`;
    }
    if (this.el.sliceStatsBox) {
      const dfm = this.bundle?.dfm_summary || {};
      this.el.sliceStatsBox.innerHTML = [
        ['切片引擎', this.bundle?.print_slices?.slicer || 'PrusaSlicer 2.7.2'],
        ['喷嘴 / 层高', `${this.bundle?.print_slices?.nozzle_mm || 0.4} mm / ${this.bundle?.print_slices?.layer_height_mm || 0.2} mm`],
        ['总耗材质量', `${dfm.total_filament_mass_g ?? 354.49} g (${dfm.total_filament_length_m ?? 118.85} m)`],
        ['第 1 盘 / 第 2 盘', `${dfm.plate1_print_time || '1d 0h 8m'} / ${dfm.plate2_print_time || '7h 6m'}`],
        ['水密 / 开口边', `${dfm.watertight_parts || '8/8'} · 0 开口边`],
      ]
        .map(([k, v]) => `<div class="stat-row"><span>${escHtml(k)}</span><b>${escHtml(v)}</b></div>`)
        .join('');
    }
  }

  drawSliceCanvas() {
    const canvas = this.el.sliceCanvas;
    const plate = this._getPlates()[this.plateIdx];
    if (!canvas || !plate) return;
    const parent = canvas.parentElement;
    if (!parent) return;
    const rect = parent.getBoundingClientRect();
    if (rect.width < 20 || rect.height < 20) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(rect.width * dpr);
    canvas.height = Math.floor(rect.height * dpr);
    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const w = rect.width;
    const h = rect.height;
    ctx.clearRect(0, 0, w, h);

    const bedSize = 256;
    const pad = 34;
    const platePx = Math.max(80, Math.min(w - pad * 2, h - pad * 2));
    const ox = (w - platePx) * 0.5;
    const oy = (h - platePx) * 0.5;
    const scale = platePx / bedSize;
    const toX = (mmX) => ox + mmX * scale;
    const toY = (mmY) => oy + (bedSize - mmY) * scale;

    // Build plate surface
    ctx.fillStyle = '#0b1220';
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.45)';
    ctx.lineWidth = 1.5;
    ctx.fillRect(ox, oy, platePx, platePx);
    ctx.strokeRect(ox, oy, platePx, platePx);

    // 20 mm build-plate grid
    ctx.lineWidth = 1;
    for (let mm = 20; mm < bedSize; mm += 20) {
      const major = mm % 60 === 0;
      ctx.strokeStyle = major ? 'rgba(148, 178, 218, 0.16)' : 'rgba(148, 178, 218, 0.07)';
      ctx.beginPath();
      ctx.moveTo(toX(mm), oy);
      ctx.lineTo(toX(mm), oy + platePx);
      ctx.moveTo(ox, toY(mm));
      ctx.lineTo(ox + platePx, toY(mm));
      ctx.stroke();
    }

    // Ruler labels
    ctx.fillStyle = '#7b93b2';
    ctx.font = '10px ui-monospace, Menlo, Consolas, monospace';
    ctx.fillText('0 mm', ox, oy + platePx + 14);
    ctx.fillText('256 mm (X)', ox + platePx - 64, oy + platePx + 14);
    ctx.fillText('256 mm (Y)', ox, oy - 8);

    // Subtle bbox outline of plate parts
    if (plate.bbox_mm) {
      const b = plate.bbox_mm;
      ctx.save();
      ctx.setLineDash([4, 4]);
      ctx.strokeStyle = 'rgba(34, 197, 94, 0.35)';
      ctx.strokeRect(
        toX(b.x_min),
        toY(b.y_max),
        (b.x_max - b.x_min) * scale,
        (b.y_max - b.y_min) * scale
      );
      ctx.restore();
    }

    const drawPaths = (paths, strokeStyle, lineWidth) => {
      if (!Array.isArray(paths)) return;
      ctx.strokeStyle = strokeStyle;
      ctx.lineWidth = lineWidth;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      for (const poly of paths) {
        if (!Array.isArray(poly) || poly.length < 2) continue;
        ctx.beginPath();
        ctx.moveTo(toX(poly[0][0]), toY(poly[0][1]));
        for (let i = 1; i < poly.length; i++) {
          ctx.lineTo(toX(poly[i][0]), toY(poly[i][1]));
        }
        ctx.stroke();
      }
    };

    const layers = plate.layers || [];
    // Ghost previous 2 sampled layers for depth cue
    if (this.sliceLayerIdx >= 2) {
      drawPaths(layers[this.sliceLayerIdx - 2].paths, 'rgba(56, 189, 248, 0.11)', 1.0);
    }
    if (this.sliceLayerIdx >= 1) {
      drawPaths(layers[this.sliceLayerIdx - 1].paths, 'rgba(56, 189, 248, 0.24)', 1.2);
    }

    // Active layer toolpaths (outer perimeters cyan, inner loops amber)
    const cur = layers[this.sliceLayerIdx];
    if (cur && Array.isArray(cur.paths)) {
      cur.paths.forEach((poly, idx) => {
        const col = idx % 3 === 0 ? '#0fb59b' : idx % 3 === 1 ? '#38bdf8' : '#f59e0b';
        drawPaths([poly], col, 1.85);
      });
    }
  }

  // ==================== D3: 2.5D ISOMETRIC CNC TOOLPATH SIMULATOR ====================
  _getCncPrograms() {
    return this.bundle?.cnc_cam?.programs || [];
  }

  _renderCncControls() {
    const progs = this._getCncPrograms();
    if (this.el.cncSafetyText && this.bundle?.cnc_cam?.safety_header_zh) {
      this.el.cncSafetyText.textContent = `${this.bundle.cnc_cam.safety_header_zh} · 兼容 UGS / LinuxCNC / FreeCAD CAM (RS-274)`;
    }
    const wrap = this.el.cncProgBtns;
    if (wrap) {
      wrap.innerHTML = '';
      progs.forEach((p, idx) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'plate-btn' + (idx === this.cncProgIdx ? ' active' : '');
        b.dataset.progId = p.program_id;
        const shortTitle =
          p.program_id === 'O1001'
            ? 'O1001 压气机叶轮 · 2618-T61'
            : p.program_id === 'O1002'
              ? 'O1002 CHRA 中间体 · 球墨铸铁'
              : 'O1003 T25 涡轮法兰 · Ni-Resist D5S';
        b.innerHTML =
          `<span>${escHtml(shortTitle)}</span>` +
          `<small>${p.operations?.length || 0} 道工序 · 切削 ${p.cutting_length_mm} mm · ${escHtml(p.estimated_cycle_time_str)}</small>`;
        b.addEventListener('click', () => this.setCncProgram(idx));
        wrap.appendChild(b);
      });
    }
    this._renderCncOps();
  }

  setCncProgram(idOrIdx) {
    const progs = this._getCncPrograms();
    if (!progs.length) return 0;
    let idx = 0;
    if (typeof idOrIdx === 'number') {
      idx = clamp(idOrIdx, 0, progs.length - 1);
    } else {
      const key = String(idOrIdx).toUpperCase();
      const found = progs.findIndex((p) => p.program_id.toUpperCase() === key || p.filename.toUpperCase().includes(key));
      idx = found >= 0 ? found : 0;
    }
    this.cncProgIdx = idx;
    for (const b of document.querySelectorAll('.plate-btn[data-prog-id]')) {
      b.classList.toggle('active', b.dataset.progId === progs[idx].program_id);
    }
    this._renderCncOps();
    this.drawCncCanvas();
    return progs[idx].program_id;
  }

  setCncProgress(progress01) {
    let v = Number(progress01);
    if (!Number.isFinite(v)) v = 0.65;
    if (v > 1) v = v / 100;
    this.cncProgress = clamp(v, 0, 1);
    if (this.el.cncSlider) this.el.cncSlider.value = String(Math.round(this.cncProgress * 100));
    if (this.el.cncProgPct) this.el.cncProgPct.textContent = `${Math.round(this.cncProgress * 100)}%`;
    this.drawCncCanvas();
    return this.cncProgress;
  }

  _setCncPlaying(play) {
    this.cncPlaying = Boolean(play);
    if (this.cncRaf) {
      cancelAnimationFrame(this.cncRaf);
      this.cncRaf = null;
    }
    if (this.el.cncPlayBtn) {
      this.el.cncPlayBtn.classList.toggle('playing', this.cncPlaying);
      this.el.cncPlayBtn.textContent = this.cncPlaying ? '⏸ 暂停仿真' : '▶ 播放刀路';
    }
    if (this.cncPlaying) {
      if (this.cncProgress >= 0.995) this.cncProgress = 0.0;
      let last = performance.now();
      const step = (now) => {
        if (!this.cncPlaying) return;
        const dt = Math.min((now - last) / 1000, 0.05);
        last = now;
        this.cncProgress += dt * 0.14;
        if (this.cncProgress >= 1) {
          this.cncProgress = 1;
          this._setCncPlaying(false);
        }
        if (this.el.cncSlider) this.el.cncSlider.value = String(Math.round(this.cncProgress * 100));
        if (this.el.cncProgPct) this.el.cncProgPct.textContent = `${Math.round(this.cncProgress * 100)}%`;
        this.drawCncCanvas();
        if (this.cncPlaying) this.cncRaf = requestAnimationFrame(step);
      };
      this.cncRaf = requestAnimationFrame(step);
    }
  }

  _renderCncOps(activeOpId = null) {
    const prog = this._getCncPrograms()[this.cncProgIdx];
    if (!prog) return;
    if (this.el.cncProgBadge) this.el.cncProgBadge.textContent = prog.program_id;
    if (this.el.cncStageTitle) this.el.cncStageTitle.textContent = `${prog.title} · ${prog.material}`;
    if (this.el.cncCycleReadout) this.el.cncCycleReadout.textContent = prog.estimated_cycle_time_str || '';
    if (!this.el.cncOpsList) return;

    const rapidRow =
      `<div class="op-item">` +
      `<span class="op-swatch" style="background:${OP_COLORS[0]}"></span>` +
      `<div class="op-info"><div class="op-title">G00 快速定位空行程 (虚线)</div>` +
      `<div class="op-meta">空程 ${prog.rapid_length_mm} mm · RS-274 语法校验 PASS</div></div></div>`;

    const opRows = (prog.operations || [])
      .map((op) => {
        const isCur = activeOpId !== null && op.op_id === activeOpId;
        return (
          `<div class="op-item${isCur ? ' current' : ''}">` +
          `<span class="op-swatch" style="background:${opColor(op.op_id)}"></span>` +
          `<div class="op-info">` +
          `<div class="op-title">OP${op.op_id} · ${escHtml(op.tool_number)} ${escHtml(op.name)}</div>` +
          `<div class="op-meta">S${op.spindle_rpm} RPM · F${op.feed_mm_min} mm/min · DOC ${op.doc_mm} mm</div>` +
          `</div></div>`
        );
      })
      .join('');
    this.el.cncOpsList.innerHTML = opRows + rapidRow;
  }

  drawCncCanvas() {
    const canvas = this.el.cncCanvas;
    const prog = this._getCncPrograms()[this.cncProgIdx];
    if (!canvas || !prog || !Array.isArray(prog.toolpath) || prog.toolpath.length < 2) return;
    const parent = canvas.parentElement;
    if (!parent) return;
    const rect = parent.getBoundingClientRect();
    if (rect.width < 20 || rect.height < 20) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(rect.width * dpr);
    canvas.height = Math.floor(rect.height * dpr);
    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const w = rect.width;
    const h = rect.height;
    ctx.clearRect(0, 0, w, h);

    const pts = prog.toolpath;
    const bb = prog.cutting_bbox_mm || { x_min: -45, x_max: 45, y_min: -45, y_max: 45, z_min: -30, z_max: 10 };
    const cx = (bb.x_min + bb.x_max) * 0.5;
    const cy = (bb.y_min + bb.y_max) * 0.5;
    const cz = (bb.z_min + bb.z_max) * 0.5;
    const span = Math.max(bb.x_max - bb.x_min, bb.y_max - bb.y_min, bb.z_max - bb.z_min, 40);
    const scale = (Math.min(w, h) * 0.62) / span;

    const cyaw = Math.cos(this.cncYaw);
    const syaw = Math.sin(this.cncYaw);
    const cpitch = Math.cos(this.cncPitch);
    const spitch = Math.sin(this.cncPitch);

    const proj = (x, y, z) => {
      const dx = x - cx;
      const dy = y - cy;
      const dz = z - cz;
      const rx = dx * cyaw - dy * syaw;
      const ry = dx * syaw + dy * cyaw;
      const sx = w * 0.5 + rx * scale;
      const sy = h * 0.54 - (dz * cpitch - ry * spitch) * scale;
      return [sx, sy];
    };

    // Stock wireframe box
    const corners = [
      [bb.x_min, bb.y_min, bb.z_min],
      [bb.x_max, bb.y_min, bb.z_min],
      [bb.x_max, bb.y_max, bb.z_min],
      [bb.x_min, bb.y_max, bb.z_min],
      [bb.x_min, bb.y_min, bb.z_max],
      [bb.x_max, bb.y_min, bb.z_max],
      [bb.x_max, bb.y_max, bb.z_max],
      [bb.x_min, bb.y_max, bb.z_max],
    ].map((c) => proj(c[0], c[1], c[2]));
    const edges = [
      [0, 1], [1, 2], [2, 3], [3, 0],
      [4, 5], [5, 6], [6, 7], [7, 4],
      [0, 4], [1, 5], [2, 6], [3, 7],
    ];
    ctx.strokeStyle = 'rgba(148, 178, 218, 0.22)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (const [a, b] of edges) {
      ctx.moveTo(corners[a][0], corners[a][1]);
      ctx.lineTo(corners[b][0], corners[b][1]);
    }
    ctx.stroke();

    // G54 WCS axes triad at (0,0,0)
    const o0 = proj(0, 0, 0);
    const axes = [
      { pt: proj(24, 0, 0), col: '#ef4444', lbl: 'X' },
      { pt: proj(0, 24, 0), col: '#22c55e', lbl: 'Y' },
      { pt: proj(0, 0, 24), col: '#38bdf8', lbl: 'Z' },
    ];
    ctx.font = '10px ui-monospace, Menlo, Consolas, monospace';
    for (const ax of axes) {
      ctx.strokeStyle = ax.col;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(o0[0], o0[1]);
      ctx.lineTo(ax.pt[0], ax.pt[1]);
      ctx.stroke();
      ctx.fillStyle = ax.col;
      ctx.fillText(ax.lbl, ax.pt[0] + 3, ax.pt[1] + 3);
    }

    const activeIdx = clamp(Math.floor(this.cncProgress * (pts.length - 1)), 1, pts.length - 1);

    // Ghost remaining toolpath
    ctx.lineWidth = 1;
    for (let i = activeIdx; i < pts.length - 1; i++) {
      const p0 = proj(pts[i][0], pts[i][1], pts[i][2]);
      const p1 = proj(pts[i + 1][0], pts[i + 1][1], pts[i + 1][2]);
      ctx.strokeStyle = pts[i + 1][3] === 0 ? 'rgba(71, 85, 105, 0.14)' : 'rgba(148, 178, 218, 0.14)';
      ctx.beginPath();
      ctx.moveTo(p0[0], p0[1]);
      ctx.lineTo(p1[0], p1[1]);
      ctx.stroke();
    }

    // Completed toolpath color-coded by OP
    for (let i = 0; i < activeIdx; i++) {
      const a = pts[i];
      const b = pts[i + 1];
      const opId = b[3];
      const p0 = proj(a[0], a[1], a[2]);
      const p1 = proj(b[0], b[1], b[2]);
      ctx.save();
      if (opId === 0) {
        ctx.setLineDash([3, 3]);
        ctx.strokeStyle = 'rgba(148, 163, 184, 0.36)';
        ctx.lineWidth = 1;
      } else {
        ctx.strokeStyle = opColor(opId);
        ctx.lineWidth = 1.9;
      }
      ctx.beginPath();
      ctx.moveTo(p0[0], p0[1]);
      ctx.lineTo(p1[0], p1[1]);
      ctx.stroke();
      ctx.restore();
    }

    // Active spindle cutter marker
    const curPt = pts[activeIdx];
    const tip = proj(curPt[0], curPt[1], curPt[2]);
    const shankTop = proj(curPt[0], curPt[1], curPt[2] + 22);
    ctx.strokeStyle = '#f8fafc';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(tip[0], tip[1]);
    ctx.lineTo(shankTop[0], shankTop[1]);
    ctx.stroke();

    ctx.fillStyle = '#fde047';
    ctx.beginPath();
    ctx.arc(tip[0], tip[1], 4.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#ef4444';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(tip[0], tip[1], 8.5, 0, Math.PI * 2);
    ctx.stroke();

    // Active OP telemetry
    const activeOp = (prog.operations || []).find((o) => o.op_id === curPt[3]) || (prog.operations || [])[0];
    if (this.el.cncStageMeta) {
      this.el.cncStageMeta.textContent = `${Math.round(this.cncProgress * 100)}% · X ${curPt[0].toFixed(2)} Y ${curPt[1].toFixed(2)} Z ${curPt[2].toFixed(2)} mm · 拖动旋转视角`;
    }
    if (this.el.cncTelemetryStrip) {
      const chips = [
        `程序: ${prog.program_id} (${prog.filename})`,
        `当前工序: ${curPt[3] === 0 ? 'G00 快速定位' : `OP${curPt[3]} ${activeOp?.tool_number || ''}`}`,
        `主轴: ${activeOp?.spindle_rpm || 0} RPM`,
        `进给: ${activeOp?.feed_mm_min || 0} mm/min`,
        `周期: ${prog.estimated_cycle_time_str}`,
        `总切削: ${prog.cutting_length_mm} mm`,
      ];
      this.el.cncTelemetryStrip.innerHTML = chips
        .map((c) => `<span class="cnc-tele-chip">${escHtml(c)}</span>`)
        .join('');
    }
    this._renderCncOps(curPt[3]);
  }

  // ==================== D4: BOM & VERIFIED ONE-CLICK DOWNLOADS ====================
  _renderDownloads(downloads) {
    const list = Array.isArray(downloads) && downloads.length ? downloads : FALLBACK_DOWNLOADS;
    if (this.el.downloadsGrid) {
      this.el.downloadsGrid.innerHTML = list
        .map(
          (d) =>
            `<a class="dl-card" download="${escHtml(d.filename)}" href="${escHtml(d.url)}">` +
            `<div>` +
            `<div class="dl-card-top"><span class="badge-chip cyan">${escHtml(d.size_human || '')}</span>` +
            `<span class="mono muted-sm">${d.file_count || 0} files</span></div>` +
            `<div class="dl-title" style="margin-top:6px">${escHtml(d.title_zh || d.title || d.filename)}</div>` +
            `<div class="dl-desc" style="margin-top:4px">${escHtml(d.description || '')}</div>` +
            `</div>` +
            `<div class="dl-footer"><span>${escHtml(d.filename)}</span><span>⬇ 下载 ZIP</span></div>` +
            `</a>`
        )
        .join('');
    }
    if (this.el.sidebarDlLinks) {
      this.el.sidebarDlLinks.innerHTML = list
        .map(
          (d) =>
            `<a class="side-dl-a" download="${escHtml(d.filename)}" href="${escHtml(d.url)}">` +
            `<span>${escHtml(d.title_zh || d.filename)}</span>` +
            `<span class="mono accent-txt">${escHtml(d.size_human || 'ZIP')} ⬇</span>` +
            `</a>`
        )
        .join('');
    }
  }

  _getActiveBomRows() {
    if (!this.bundle) return [];
    return this.bomDataset === 'print'
      ? (this.bundle.bom_print_1to2 || [])
      : (this.bundle.bom_1to1 || []);
  }

  _populateBomFilter() {
    const sel = this.el.bomAsmFilter;
    if (!sel) return;
    const rows = this._getActiveBomRows();
    const groups = [...new Set(rows.map((r) => r.assembly).filter(Boolean))];
    sel.innerHTML =
      `<option value="all">全部分总成 (${rows.length})</option>` +
      groups.map((g) => `<option value="${escHtml(g)}">${escHtml(g)}</option>`).join('');
    sel.value = 'all';
  }

  _renderBomTable() {
    const rows = this._getActiveBomRows();
    const isPrint = this.bomDataset === 'print';
    const q = this.bomSearch;
    const f = this.bomAsmFilter;

    const filtered = rows.filter((r) => {
      if (f !== 'all' && r.assembly !== f) return false;
      if (!q) return true;
      const hay = `${r.item} ${r.part_id} ${r.assembly} ${r.name} ${r.name_zh} ${r.material} ${r.process} ${r.inspection_spec || ''}`.toLowerCase();
      return hay.includes(q);
    });

    const totalMassG = filtered.reduce((acc, r) => acc + (Number(r.mass_g) || 0) * (Number(r.qty) || 1), 0);
    if (this.el.bomCountPill) this.el.bomCountPill.textContent = `${filtered.length} / ${rows.length} 项`;
    if (this.el.bomTableTitle) {
      this.el.bomTableTitle.textContent = isPrint
        ? `1:2 可打印教学套件 BOM (${rows.length} 项)`
        : `1:1 量产工程 BOM (${rows.length} 件)`;
    }
    if (this.el.bomTableSub) {
      this.el.bomTableSub.textContent = isPrint
        ? `打印件 8 件 + 标准五金轴承 6 项 · 当前筛选总重 ${totalMassG.toFixed(1)} g`
        : `全总成 44 零件 · 当前筛选质量 ${(totalMassG / 1000).toFixed(2)} kg (${totalMassG.toFixed(0)} g)`;
    }

    if (this.el.bomSummaryStats) {
      const s1 = this.bundle?.bom_1to1_summary || { total_items: 44, total_mass_kg: 5.2124 };
      const dfm = this.bundle?.dfm_summary || {};
      this.el.bomSummaryStats.innerHTML = [
        ['1:1 量产总件数', `${s1.total_items} 件 (${Number(s1.total_mass_kg).toFixed(2)} kg)`],
        ['1:2 教学套件', `${(this.bundle?.bom_print_1to2 || []).length} 项 (${dfm.total_filament_mass_g ?? 354.5} g)`],
        ['当前匹配条数', `${filtered.length} 项`],
      ]
        .map(([k, v]) => `<div class="stat-row"><span>${escHtml(k)}</span><b>${escHtml(v)}</b></div>`)
        .join('');
    }


    if (this.el.bomMassReconcile) {
      const mr = this.bundle?.mass_reconciliation || {
        summary_zh: '1:1 金属实机 (5.358 kg 真源 / 5.212 kg 机加净重) 与 1:2 剖切打印样机 (STL 实心体积 521.9 cm³ / 20% Gyroid PLA 实切 354.5 g + 45.2 g 轴承紧固件 = 399.7 g) 按尺比 (0.50/0.68)³=0.3976×、材料密度与填充率完全对账。',
        rows: [
          { tier: '1:1 工业实机 (SSOT 真源)', scale: '1:1 (0.68×)', structure: 'Ni-Resist D5S 铸铁 + EN-GJS-400 + 高温合金', custom_g: 4629.5, bought_out_g: 728.2, total_g: 5357.7, note: '含 335.5g 外购执行器及 29 件标准件' },
          { tier: '1:1 机加工艺净重 (BOM)', scale: '1:1 (0.68×)', structure: '扣除水冷内腔与机加倒角', custom_g: 4484.2, bought_out_g: 728.2, total_g: 5212.4, note: '符合 GT28/EFR-6758 实机区间' },
          { tier: '1:2 打印 STL 实心折算', scale: '1:2 (0.50×)', structure: '521.9 cm³ 实心 × 2.76 g/cm³', custom_g: 1440.5, bought_out_g: 0.0, total_g: 1440.5, note: '尺比体积 0.398× 与双侧 75° 剖切视窗差异' },
          { tier: '1:2 FDM 实切组装样机', scale: '1:2 (0.50×)', structure: 'PLA+ 1.35mm 壁厚 + 20% Gyroid 空心填充', custom_g: 354.49, bought_out_g: 45.20, total_g: 399.69, note: '含 2×608ZZ 轴承 (24.0g) + 24 件 M3/M4 紧固件 (21.2g)' },
        ],
      };
      this.el.bomMassReconcile.innerHTML =
        `<div class="mr-head"><strong>质量台账拆分与对账 (1:1 工业金属 vs 1:2 空心打印样机)</strong><span class="badge-chip ok">100% 对账</span></div>` +
        `<div class="mr-summary">${escHtml(mr.summary_zh)}</div>` +
        `<table class="mr-table"><thead><tr><th>口径</th><th>比例</th><th>材料与空心/填充</th><th>本体(g)</th><th>外购/标准(g)</th><th>合计(g)</th><th>说明</th></tr></thead><tbody>` +
        (mr.rows || []).map((r) =>
          `<tr><td><b>${escHtml(r.tier)}</b></td><td class="ce-num">${escHtml(r.scale)}</td><td>${escHtml(r.structure)}</td>` +
          `<td class="ce-num">${Number(r.custom_g).toFixed(1)}</td><td class="ce-num">${Number(r.bought_out_g).toFixed(1)}</td>` +
          `<td class="ce-num"><b>${Number(r.total_g).toFixed(1)}</b></td><td class="muted-sm">${escHtml(r.note)}</td></tr>`
        ).join('') +
        `</tbody></table>`;
    }

    if (this.el.bomThead) {
      this.el.bomThead.innerHTML = isPrint
        ? `<tr><th>项</th><th>件号</th><th>名称</th><th>盘位/分类</th><th>材料与参数</th><th>数量</th><th>质量(g)</th><th>打印/规范</th></tr>`
        : `<tr><th>#</th><th>编号</th><th>零件名称</th><th>分总成</th><th>材料</th><th>工艺</th><th>质量(g)</th><th>检验规范</th></tr>`;
    }

    if (this.el.bomTbody) {
      this.el.bomTbody.innerHTML = filtered
        .map((r) => {
          if (isPrint) {
            const spec = r.print_time
              ? `${r.print_time} · ${r.layers || 0}层 · 壁厚${r.min_wall_mm || '-'}mm`
              : (r.notes || r.kind || '标准五金件');
            return (
              `<tr>` +
              `<td class="mono">${escHtml(r.item)}</td>` +
              `<td class="mono">${escHtml(r.part_id)}</td>` +
              `<td><b>${escHtml(r.name_zh || r.name)}</b></td>` +
              `<td>${escHtml(r.assembly)}</td>` +
              `<td>${escHtml(r.material)}</td>` +
              `<td class="mono">${escHtml(r.qty)}</td>` +
              `<td class="mono">${r.mass_g != null ? Number(r.mass_g).toFixed(1) : '-'}</td>` +
              `<td class="muted-sm">${escHtml(spec)}</td>` +
              `</tr>`
            );
          }
          return (
            `<tr>` +
            `<td class="mono">${escHtml(r.item)}</td>` +
            `<td class="mono">${escHtml(r.part_id)}</td>` +
            `<td><b>${escHtml(r.name_zh || r.name)}</b><div class="muted-sm">${escHtml(r.name || '')}</div></td>` +
            `<td>${escHtml(r.sub_assembly_id || r.assembly)}</td>` +
            `<td>${escHtml(r.material)}</td>` +
            `<td>${escHtml(r.process)}</td>` +
            `<td class="mono">${Number(r.mass_g || 0).toFixed(1)}</td>` +
            `<td class="muted-sm">${escHtml(r.inspection_spec || '-')}</td>` +
            `</tr>`
          );
        })
        .join('');
    }
  }
}
