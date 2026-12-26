// Cantus Engineering SK-9 v2.0 — Tab 4: Manufacturing & Assembly Digital Twin Center
// Bound 100% natively to ./data/mfg_bundle.json?v=2.0.0 (8 assembly_steps, PrusaSlicer centered
// print_slices polylines, 3-axis CNC operations rapids/cuts + G17 gate, 36-item 3,450 g BOM + mass recon, 9 downloads).

import * as THREE from 'three';
import { clamp, smoothstep } from './sk9_kinematics.js?v=2.0.0';

const FALLBACK_ASSEMBLY_STEPS = [
  { step: 1, title: '1. 分体底盘燕尾榫合拢', tools: '2.5 mm 扭矩起子', fasteners: 'M3×20 304SS ×4 + 热熔铜螺母', torque: '1.1 N·m', flyVec: [0, 0.9, 0] },
  { step: 2, title: '2. 后置 6061-T6 配重与 4S LiPo 电池仓', tools: '3.0 mm 扭矩起子 + Loctite 243', fasteners: 'M4×12 304SS ×4', torque: '2.4 N·m', flyVec: [0, 1.3, -1.2] },
  { step: 3, title: '3. 主控 MCU / CAN-FD 总线与双光学云台', tools: '2.0 mm 扭矩起子', fasteners: 'M2.5×6 防震柱 ×4', torque: '0.45 N·m', flyVec: [0, 1.75, 0.15] },
  { step: 4, title: '4. 右侧四足模块总成 (R1–R4)', tools: 'Ø6 H7 铰刀 + 2.5 mm 扭矩起子', fasteners: 'M3×12 法兰螺栓 ×16', torque: '1.1 N·m', flyVec: [-1.85, 0.25, 0] },
  { step: 5, title: '5. 左侧四足模块总成 (L1–L4)', tools: 'Ø6 H7 铰刀 + 2.5 mm 扭矩起子', fasteners: 'M3×12 法兰螺栓 ×16', torque: '1.1 N·m', flyVec: [1.85, 0.25, 0] },
  { step: 6, title: '6. 双侧 4-DoF 仿生螯钳与齿轮钳刃', tools: '1.5/2.0 mm 扭矩起子', fasteners: 'M2.5/M3 舵盘螺栓 + TPU-95A 夹垫', torque: '0.45 N·m', flyVec: [0, 0.45, 1.95] },
  { step: 7, title: '7. 6 节加强反弓蝎尾与 6061-T6 双耳支座', tools: '3.0 mm 扭矩起子 + Ø10 H7 铰刀', fasteners: 'M4×16 12.9 双耳螺栓 ×6', torque: '2.4 N·m', flyVec: [0, 1.35, -1.7] },
  { step: 8, title: '8. 快拆百叶背甲合盖与 38-DoF 上电自检', tools: '2.5 mm 扭矩起子 + 14.8V 限流电源', fasteners: 'M3×8 快拆螺栓 ×14', torque: '1.0 N·m', flyVec: [0, 1.65, 0.3] },
];

function classifyPartToAssemblyStep(name) {
  if (/Shutter/i.test(name)) return 8;
  if (/T0[1-9]_|Telson|Aculeus|Venom|Fang|Charge|Shield|Overband/i.test(name)) return 7;
  if (/Left_|Right_|Pedipalp|Brachium|Wrist|Chela|Blade|Tooth|Carbide|Propodus|Scute/i.test(name)) return 6;
  if (/_L[1-4]_/i.test(name)) return 5;
  if (/_R[1-4]_/i.test(name)) return 4;
  if (/Reactor|Rotor|Inductor|Armature|Ceramic|Guide|Piston|Elevator|Spindle|Sled|Ocular|Ventral|Objective|Ocelle|Rangefinder|Lens|Bezel/i.test(name)) return 3;
  if (/Stern|Baffle/i.test(name)) return 2;
  return 1;
}

export class MfgPanelController {
  constructor(ctx) {
    this.ctx = ctx;
    this.bundle = null;
    this.bundleLoaded = false;

    this.activeView = 'assembly'; // 'assembly' | 'print_slice' | 'cnc_cam' | 'bom'

    // D1 Assembly state
    this.assemblySteps = FALLBACK_ASSEMBLY_STEPS;
    this.assemblyStep = 8;
    this.assemblyPlaying = false;
    this.assemblyFloat = 8.0;
    this.partStepMap = new Map();

    // D2 Print slice state
    this.printPlates = [];
    this.plateIdx = 0;
    this.layerIdx = 0;
    this.slicePlaying = false;
    this.sliceAccum = 0;
    this.printSliceGroup = new THREE.Group();
    this.printSliceGroup.visible = false;
    this.ctx.scene.add(this.printSliceGroup);
    this._sliceLayerObjects = [];

    // D3 CNC CAM state
    this.cncJobs = [];
    this.cncJobIdx = 0;
    this.cncPlaying = false;
    this.cncProgress = 0;
    this.cncCamGroup = new THREE.Group();
    this.cncCamGroup.visible = false;
    this.ctx.scene.add(this.cncCamGroup);
    this._cncPathPoints = [];
    this._cncCutterMesh = null;

    // D4 BOM & Downloads
    this.bomItems = [];
    this.downloads = [];

    this._bindDOM();
    this._renderAssemblyUI();
  }

  _bindDOM() {
    const $ = (s) => document.querySelector(s);
    const $$ = (s) => Array.from(document.querySelectorAll(s));

    for (const btn of $$('[data-mfg-view]')) {
      btn.addEventListener('click', () => this.setView(btn.dataset.mfgView));
    }

    $('#btn-asm-play')?.addEventListener('click', () => this.setAssemblyPlaying(!this.assemblyPlaying));
    $('#btn-asm-reset')?.addEventListener('click', () => {
      this.assemblyPlaying = false;
      this.setAssemblyStep(8);
    });
    $('#slider-asm-step')?.addEventListener('input', (e) => {
      this.assemblyPlaying = false;
      this.setAssemblyStep(Number(e.target.value));
    });

    $('#slider-slice-layer')?.addEventListener('input', (e) => {
      this.slicePlaying = false;
      this._updateSlicePlayBtn();
      this.setSliceLayer(this.plateIdx, Number(e.target.value));
    });
    $('#btn-slice-play')?.addEventListener('click', () => {
      this.slicePlaying = !this.slicePlaying;
      this._updateSlicePlayBtn();
    });
    $('#btn-slice-reset')?.addEventListener('click', () => {
      this.slicePlaying = false;
      this._updateSlicePlayBtn();
      this.setSliceLayer(this.plateIdx, 0);
    });

    $('#btn-cnc-play')?.addEventListener('click', () => this.setCncPlaying(!this.cncPlaying));
    $('#btn-cnc-reset')?.addEventListener('click', () => {
      this.cncPlaying = false;
      this.cncProgress = 0;
      this._updateCncPlayBtn();
      this._updateCncCutterPosition();
    });
    $('#slider-cnc-progress')?.addEventListener('input', (e) => {
      this.cncPlaying = false;
      this._updateCncPlayBtn();
      this.cncProgress = clamp(Number(e.target.value) / 1000, 0, 1);
      this._updateCncCutterPosition();
    });

    $('#bom-search')?.addEventListener('input', () => this._renderBomTable());
    $('#bom-sub-filter')?.addEventListener('change', () => this._renderBomTable());
    $('#bom-mat-filter')?.addEventListener('change', () => this._renderBomTable());
  }

  indexRigParts() {
    this.partStepMap.clear();
    for (const p of this.ctx.rig.parts) {
      this.partStepMap.set(p.node, classifyPartToAssemblyStep(p.node.name));
    }
  }

  async loadBundle() {
    const badge = document.querySelector('#mfg-data-badge');
    try {
      const resp = await fetch('./data/mfg_bundle.json?v=2.0.0', { cache: 'no-store' });
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
      const data = await resp.json();
      this.bundle = data;
      this.bundleLoaded = true;
      this._ingestBundle(data);
      if (badge) {
        badge.textContent = 'PrusaSlicer + STEP + CNC';
        badge.className = 'badge ok';
      }
      return true;
    } catch {
      if (badge) {
        badge.textContent = '待加载制造包';
        badge.className = 'badge cyan';
      }
      return false;
    }
  }

  _ingestBundle(data) {
    // 1. Assembly steps (exact 8 steps from mfg_bundle.json)
    if (Array.isArray(data.assembly_steps) && data.assembly_steps.length) {
      this.assemblySteps = data.assembly_steps.slice(0, 8).map((s, idx) => {
        const fb = FALLBACK_ASSEMBLY_STEPS[idx] || FALLBACK_ASSEMBLY_STEPS[7];
        const off = Array.isArray(s.explode_offset_three) && s.explode_offset_three.length === 3
          ? s.explode_offset_three : fb.flyVec;
        // Ensure visible non-zero fly-in vector even for step 1 base
        const mag = Math.hypot(off[0], off[1], off[2]);
        const flyVec = mag > 0.15 ? off : fb.flyVec;
        return {
          step: s.step || (idx + 1),
          title: `${s.step || idx + 1}. ${s.title}`,
          tools: Array.isArray(s.tools) ? s.tools.join(' · ') : (s.tools || fb.tools),
          fasteners: s.fasteners || fb.fasteners,
          torque: s.torque_nm !== undefined ? `${Number(s.torque_nm).toFixed(2)} N·m` : fb.torque,
          check_note: s.check_note || '',
          flyVec,
        };
      });
      this._renderAssemblyUI();
    }

    // 2. Print slices (exact mfg_bundle.print_slices dict: plate1_chassis, plate2_tail_6seg)
    if (data.print_slices && typeof data.print_slices === 'object') {
      const order = ['plate1_chassis', 'plate2_tail_6seg', ...Object.keys(data.print_slices)];
      const seen = new Set();
      const plates = [];
      for (const key of order) {
        if (seen.has(key) || !data.print_slices[key]) continue;
        seen.add(key);
        const p = data.print_slices[key];
        const prof = data.slicing_overview?.profiles?.[p.material] || { nozzle_c: 265, bed_c: 85 };
        const layers = (p.layers || []).map((ly, li) => ({
          idx: ly.layer_index ?? (li + 1),
          z: Number(ly.z_mm ?? 0.2),
          filament_g: Number(ly.filament_g ?? 0),
          print_time_str: ly.print_time_str || '',
          polylines: Array.isArray(ly.segments) ? ly.segments : [],
        }));
        plates.push({
          plate_id: p.plate_id || key,
          label: key === 'plate1_chassis' ? 'Plate 1 · 分体底盘 (PA-CF)' : key === 'plate2_tail_6seg' ? 'Plate 2 · 六节尾刺 (PA-CF)' : (p.title || key),
          title: p.title || key,
          material: p.material || 'PA-CF',
          nozzle_temp_c: prof.nozzle_c || 265,
          bed_temp_c: prof.bed_c || 85,
          filament_grams: Number(p.filament_g ?? 0),
          estimated_print_time: p.print_time_str || `${Number(p.print_time_hours || 0).toFixed(1)} h`,
          total_layers: p.total_layers || layers.length || 1,
          bed_mm: p.bed_mm || [250, 210, 220],
          centered: Boolean(p.centered_bounds_mm),
          layers,
        });
      }
      this.printPlates = plates;
      this.plateIdx = 0;
      this.layerIdx = Math.max(0, Math.floor((plates[0]?.layers.length || 1) * 0.65));
      this._renderPlateButtons();
      if (this.activeView === 'print_slice') this._rebuildPrintSlice3D();
    }

    // 3. CNC toolpaths (exact mfg_bundle.cnc_toolpaths dict: tail_root_clevis, rear_ballast)
    if (data.cnc_toolpaths && typeof data.cnc_toolpaths === 'object') {
      const order = ['tail_root_clevis', 'rear_ballast', ...Object.keys(data.cnc_toolpaths)];
      const seen = new Set();
      const jobs = [];
      for (const key of order) {
        if (seen.has(key) || !data.cnc_toolpaths[key]) continue;
        seen.add(key);
        const j = data.cnc_toolpaths[key];
        const ops = Array.isArray(j.operations) ? j.operations : [];
        const rapidPolys = [];
        const roughPolys = [];
        const finishPolys = [];
        const animSeq = [];

        for (const op of ops) {
          const isFinish = /finish|chamfer|drill|bore/i.test(`${op.op_type || ''} ${op.label || ''}`);
          for (const poly of (op.rapids || [])) {
            if (Array.isArray(poly) && poly.length >= 2) {
              rapidPolys.push(poly);
              for (const pt of poly) animSeq.push({ mode: 0, pt, opLabel: op.label, tool: `${op.tool} Ø${op.tool_dia_mm}mm · ${op.spindle_rpm} RPM` });
            }
          }
          for (const poly of (op.cuts || [])) {
            if (Array.isArray(poly) && poly.length >= 2) {
              if (isFinish) finishPolys.push(poly);
              else roughPolys.push(poly);
              for (const pt of poly) animSeq.push({ mode: isFinish ? 2 : 1, pt, opLabel: op.label, tool: `${op.tool} Ø${op.tool_dia_mm}mm · ${op.spindle_rpm} RPM` });
            }
          }
        }

        const toolsUsed = [...new Set(ops.map((o) => `${o.tool}(Ø${o.tool_dia_mm})`))].join(' / ');
        jobs.push({
          job_id: j.part_id || key,
          label: key === 'tail_root_clevis' ? '6061-T6 尾根双耳加强片' : key === 'rear_ballast' ? '6061-T6 后置配重架' : (j.title || key),
          title: j.title || key,
          material: j.material || 'Al 6061-T6',
          stock_mm: j.stock_mm || [58, 42, 6.5],
          cycle_time_str: `${Number(j.cycle_time_min || 5).toFixed(2)} min`,
          ops_count: ops.length,
          zero_gouge: Boolean(j.collision_and_gouge_audit?.zero_collision_zero_gouge_pass),
          tool_desc: toolsUsed || 'T1 Ø25 / T2 Ø6 / T3 Ø4.2',
          g17_warning: j.g17_safety_warning || data.cnc_overview?.g17_human_confirmation_gate?.warning_summary || '',
          rapidPolys,
          roughPolys,
          finishPolys,
          animSeq,
        });
      }
      this.cncJobs = jobs;
      this.cncJobIdx = 0;
      this.cncProgress = 0;
      this._renderCncJobButtons();
      if (this.activeView === 'cnc_cam') this._rebuildCnc3D();
    }

    // 4. BOM items (exact 36 items, 3,450.0 g)
    if (Array.isArray(data.bom_items) && data.bom_items.length) {
      this.bomItems = data.bom_items.map((it) => ({
        code: String(it.code || ''),
        sub: String(it.subsystem || it.category || '总成'),
        name: String(it.name || it.part_id || ''),
        mat: String(it.material || '--'),
        proc: String(it.process || ''),
        qty: Number(it.qty ?? 1),
        total_g: Number(it.ext_mass_g ?? 0),
      }));
      const sumBadge = document.querySelector('#bom-summary-badge');
      if (sumBadge && data.bom_summary) {
        sumBadge.textContent = `${data.bom_summary.total_mass_g.toFixed(1)} g · ${data.bom_summary.line_items} 项`;
      }
      this._populateBomFilters();
      this._renderBomTable();
    }

    // 4b. Mass Reconciliation Breakdown (17-STL Solid Proxy vs 3,450.0 g Actual Assembled)
    if (data.mass_reconciliation) {
      const noteEl = document.querySelector('#bom-mass-recon-note');
      const listEl = document.querySelector('#bom-mass-recon-list');
      if (noteEl && data.mass_reconciliation.explanation_zh) {
        noteEl.textContent = data.mass_reconciliation.explanation_zh;
      }
      if (listEl && Array.isArray(data.mass_reconciliation.breakdown_groups)) {
        listEl.innerHTML = data.mass_reconciliation.breakdown_groups.map((g) => `
          <div class="mass-recon-row">
            <span>${g.group}</span>
            <span>${Number(g.mass_g).toFixed(1)} g (${Number(g.share_pct).toFixed(1)}%)</span>
          </div>
        `).join('');
      }
    }

    // 5. Downloads (exact 9 files under ./downloads/...)
    if (Array.isArray(data.downloads) && data.downloads.length) {
      this.downloads = data.downloads.map((d) => {
        let href = String(d.path || d.filename || '');
        if (!href.startsWith('./') && !href.startsWith('../')) {
          href = href.startsWith('downloads/') ? `./${href}` : `./downloads/${href.replace(/^\/+/, '')}`;
        }
        const kb = d.size_kb !== undefined ? `${Number(d.size_kb).toFixed(1)} KB` : '';
        return {
          title: d.title || d.filename,
          filename: d.filename || href.split('/').pop(),
          href,
          meta: [d.format, kb].filter(Boolean).join(' · '),
        };
      });
      this._renderDownloads();
    }
  }

  // --- View Switching ---
  setView(viewName) {
    if (!['assembly', 'print_slice', 'cnc_cam', 'bom'].includes(viewName)) return;
    this.activeView = viewName;

    for (const btn of document.querySelectorAll('[data-mfg-view]')) {
      btn.classList.toggle('active', btn.dataset.mfgView === viewName);
    }
    for (const v of ['assembly', 'print_slice', 'cnc_cam', 'bom']) {
      document.querySelector(`#mfg-view-${v}`)?.classList.toggle('hidden', v !== viewName);
    }

    this.applySceneVisibility();
    return this.getSummary();
  }

  applySceneVisibility() {
    const inModuleD = this.ctx.getActiveModule() === 'D';
    if (!inModuleD) {
      this.printSliceGroup.visible = false;
      this.cncCamGroup.visible = false;
      this.assemblyPlaying = false;
      this.slicePlaying = false;
      this.cncPlaying = false;
      this._restoreAllPartsVisible();
      this.ctx.onSceneModeChange('robot');
      return;
    }

    if (this.activeView === 'print_slice') {
      this.cncCamGroup.visible = false;
      this.printSliceGroup.visible = true;
      this._rebuildPrintSlice3D();
      this.ctx.onSceneModeChange('print_slice');
    } else if (this.activeView === 'cnc_cam') {
      this.printSliceGroup.visible = false;
      this.cncCamGroup.visible = true;
      this._rebuildCnc3D();
      this.ctx.onSceneModeChange('cnc_cam');
    } else {
      this.printSliceGroup.visible = false;
      this.cncCamGroup.visible = false;
      this.ctx.onSceneModeChange('robot');
      if (this.activeView === 'bom') this._restoreAllPartsVisible();
    }
  }

  _restoreAllPartsVisible() {
    for (const p of this.ctx.rig.parts) p.node.visible = true;
    if (this.ctx.busGroup) this.ctx.busGroup.visible = true;
  }

  // --- D1: 8-Step Assembly Animation ---
  setAssemblyStep(step) {
    const st = clamp(Math.round(Number(step) || 8), 1, 8);
    this.assemblyStep = st;
    this.assemblyFloat = st;
    this._renderAssemblyUI();
    return st;
  }

  setAssemblyPlaying(bool) {
    this.assemblyPlaying = !!bool;
    if (this.assemblyPlaying && this.assemblyFloat >= 7.95) {
      this.assemblyFloat = 0.05;
      this.assemblyStep = 1;
    }
    this._renderAssemblyUI();
  }

  _renderAssemblyUI() {
    const $ = (s) => document.querySelector(s);
    const info = this.assemblySteps[this.assemblyStep - 1] || FALLBACK_ASSEMBLY_STEPS[7];
    if ($('#asm-step-badge')) $('#asm-step-badge').textContent = `步骤 ${this.assemblyStep} / 8`;
    if ($('#slider-asm-step')) $('#slider-asm-step').value = String(this.assemblyStep);
    if ($('#btn-asm-play')) $('#btn-asm-play').textContent = this.assemblyPlaying ? '⏸ 暂停装配' : '▶ 播放装配';
    if ($('#asm-step-title')) $('#asm-step-title').textContent = info.title;
    if ($('#asm-step-tool')) $('#asm-step-tool').textContent = info.tools;
    if ($('#asm-step-bolt')) $('#asm-step-bolt').textContent = info.fasteners;
    if ($('#asm-step-torque')) $('#asm-step-torque').textContent = info.torque;

    const dots = $('#asm-dots-row');
    if (dots) {
      dots.innerHTML = '';
      for (let i = 1; i <= 8; i++) {
        const b = document.createElement('button');
        b.className = 'asm-dot-btn' + (i === this.assemblyStep ? ' current' : i < this.assemblyStep ? ' done' : '');
        b.textContent = String(i);
        b.title = (this.assemblySteps[i - 1] || FALLBACK_ASSEMBLY_STEPS[i - 1]).title;
        b.addEventListener('click', () => {
          this.assemblyPlaying = false;
          this.setAssemblyStep(i);
        });
        dots.appendChild(b);
      }
    }
  }

  applyAssemblyOffsetsToRig() {
    if (this.ctx.getActiveModule() !== 'D' || this.activeView !== 'assembly') return false;
    if (!this.partStepMap.size && this.ctx.rig.parts.length) this.indexRigParts();

    const cur = this.assemblyFloat;
    const tmp = new THREE.Vector3();
    const pos = new THREE.Vector3();
    const q = new THREE.Quaternion();
    const scl = new THREE.Vector3();

    this.ctx.rig.root.updateMatrixWorld(true);
    for (const p of this.ctx.rig.parts) {
      const pStep = this.partStepMap.get(p.node) || 1;
      if (pStep > Math.ceil(cur)) {
        p.node.visible = false;
      } else if (pStep <= Math.floor(cur)) {
        p.node.visible = true;
      } else {
        p.node.visible = true;
        const remain = 1 - smoothstep(cur - (pStep - 1));
        const fv = (this.assemblySteps[pStep - 1] || FALLBACK_ASSEMBLY_STEPS[0]).flyVec;
        tmp.set(fv[0] * remain, fv[1] * remain, fv[2] * remain);
        p.node.parent.matrixWorld.decompose(pos, q, scl);
        tmp.applyQuaternion(q.invert());
        p.node.position.add(tmp);
      }
    }
    if (this.ctx.busGroup) this.ctx.busGroup.visible = cur >= 2.0;
    this.ctx.rig.root.updateMatrixWorld(true);
    return true;
  }

  // --- D2: PrusaSlicer 3D Print Layer Preview (Centered Polylines on 250x210x220 Bed) ---
  _renderPlateButtons() {
    const wrap = document.querySelector('#slice-plate-btns');
    if (!wrap) return;
    wrap.innerHTML = '';
    this.printPlates.forEach((pl, idx) => {
      const btn = document.createElement('button');
      btn.className = 'mini-btn' + (idx === this.plateIdx ? ' active-sel' : '');
      btn.textContent = pl.label;
      btn.addEventListener('click', () => {
        this.slicePlaying = false;
        this._updateSlicePlayBtn();
        this.setSliceLayer(idx, Math.max(0, Math.floor(pl.layers.length * 0.65)));
      });
      wrap.appendChild(btn);
    });
  }

  _updateSlicePlayBtn() {
    const btn = document.querySelector('#btn-slice-play');
    if (btn) btn.textContent = this.slicePlaying ? '⏸ 暂停扫描' : '▶ 逐层扫描';
  }

  setSliceLayer(plateIdx, layerIdx) {
    if (!this.printPlates.length) return null;
    const pi = clamp(Number(plateIdx) || 0, 0, this.printPlates.length - 1);
    const plateChanged = pi !== this.plateIdx;
    this.plateIdx = pi;
    const plate = this.printPlates[this.plateIdx];
    const maxLi = Math.max(0, plate.layers.length - 1);
    this.layerIdx = clamp(Number(layerIdx) ?? maxLi, 0, maxLi);

    if (plateChanged || !this._sliceLayerObjects.length) {
      this._renderPlateButtons();
      this._rebuildPrintSlice3D();
    } else {
      this._updatePrintSliceHighlight();
    }
    this._updateSliceReadouts();
    return { plateIdx: this.plateIdx, layerIdx: this.layerIdx };
  }

  _rebuildPrintSlice3D() {
    while (this.printSliceGroup.children.length) {
      const ch = this.printSliceGroup.children.pop();
      ch.geometry?.dispose();
      ch.material?.dispose();
    }
    this._sliceLayerObjects = [];

    const plate = this.printPlates[this.plateIdx];
    if (!plate) return;

    const S = 1 / 45.0; // 250mm -> 5.55 units
    const bedW = (plate.bed_mm?.[0] || 250) * S;
    const bedD = (plate.bed_mm?.[1] || 210) * S;
    const bedH = (plate.bed_mm?.[2] || 220) * S;

    const base = new THREE.Mesh(
      new THREE.PlaneGeometry(bedW, bedD),
      new THREE.MeshBasicMaterial({ color: 0x152030, transparent: true, opacity: 0.72, side: THREE.DoubleSide })
    );
    base.rotation.x = -Math.PI / 2;
    base.position.y = 0.01;
    this.printSliceGroup.add(base);

    const cage = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.BoxGeometry(bedW, bedH, bedD)),
      new THREE.LineBasicMaterial({ color: 0x38e8ff, transparent: true, opacity: 0.36 })
    );
    cage.position.y = bedH * 0.5 + 0.01;
    this.printSliceGroup.add(cage);

    const ox = plate.centered ? 0 : (plate.bed_mm?.[0] || 250) * 0.5;
    const oy = plate.centered ? 0 : (plate.bed_mm?.[1] || 210) * 0.5;

    for (let i = 0; i < plate.layers.length; i++) {
      const ly = plate.layers[i];
      const verts = [];
      const y3 = ly.z * S + 0.025;
      for (const poly of ly.polylines) {
        if (!Array.isArray(poly) || poly.length < 2) continue;
        for (let k = 0; k < poly.length - 1; k++) {
          const a = poly[k], b = poly[k + 1];
          if (!Array.isArray(a) || !Array.isArray(b)) continue;
          verts.push(
            (a[0] - ox) * S, y3, (a[1] - oy) * S,
            (b[0] - ox) * S, y3, (b[1] - oy) * S
          );
        }
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
      const mat = new THREE.LineBasicMaterial({ color: 0x38e8ff, transparent: true, opacity: 0.34, depthWrite: false });
      const lines = new THREE.LineSegments(geo, mat);
      this.printSliceGroup.add(lines);
      this._sliceLayerObjects.push(lines);
    }

    this._updatePrintSliceHighlight();
    this._updateSliceReadouts();
  }

  _updatePrintSliceHighlight() {
    for (let i = 0; i < this._sliceLayerObjects.length; i++) {
      const obj = this._sliceLayerObjects[i];
      if (i > this.layerIdx) {
        obj.visible = false;
      } else if (i === this.layerIdx) {
        obj.visible = true;
        obj.material.color.setHex(0x0fb59b);
        obj.material.opacity = 1.0;
      } else {
        obj.visible = true;
        obj.material.color.setHex(0x38bdf8);
        obj.material.opacity = 0.25;
      }
    }
  }

  _updateSliceReadouts() {
    const $ = (s) => document.querySelector(s);
    const pl = this.printPlates[this.plateIdx];
    if (!pl) return;
    const slider = $('#slider-slice-layer');
    if (slider) {
      slider.max = String(Math.max(0, pl.layers.length - 1));
      slider.value = String(this.layerIdx);
    }
    const ly = pl.layers[this.layerIdx] || { idx: 1, z: 0.2 };
    if ($('#val-slice-layer')) $('#val-slice-layer').textContent = `Layer ${ly.idx} / ${pl.total_layers} (Z=${ly.z.toFixed(1)} mm)`;
    if ($('#slice-mat')) $('#slice-mat').textContent = `${pl.material} (${pl.nozzle_temp_c}°C)`;
    if ($('#slice-mass')) $('#slice-mass').textContent = `${pl.filament_grams.toFixed(1)} g`;
    if ($('#slice-time')) $('#slice-time').textContent = pl.estimated_print_time;
    if ($('#slice-layers')) $('#slice-layers').textContent = `${pl.total_layers} 层`;
  }

  // --- D3: 3-Axis CNC CAM Toolpath Simulation (Centered Polylines + G0/G1/G2 + G17 Gate) ---
  _renderCncJobButtons() {
    const wrap = document.querySelector('#cnc-job-btns');
    if (!wrap) return;
    wrap.innerHTML = '';
    this.cncJobs.forEach((jb, idx) => {
      const btn = document.createElement('button');
      btn.className = 'mini-btn' + (idx === this.cncJobIdx ? ' active-sel' : '');
      btn.textContent = jb.label;
      btn.addEventListener('click', () => {
        this.cncJobIdx = idx;
        this.cncProgress = 0;
        this._renderCncJobButtons();
        this._rebuildCnc3D();
      });
      wrap.appendChild(btn);
    });
  }

  setCncPlaying(bool) {
    this.cncPlaying = !!bool;
    if (this.cncPlaying && this.cncProgress >= 0.995) this.cncProgress = 0;
    this._updateCncPlayBtn();
  }

  _updateCncPlayBtn() {
    const btn = document.querySelector('#btn-cnc-play');
    if (btn) btn.textContent = this.cncPlaying ? '⏸ 暂停刀路' : '▶ 播放刀路';
  }

  _rebuildCnc3D() {
    while (this.cncCamGroup.children.length) {
      const ch = this.cncCamGroup.children.pop();
      ch.traverse?.((o) => { o.geometry?.dispose?.(); o.material?.dispose?.(); });
      ch.geometry?.dispose?.();
      ch.material?.dispose?.();
    }
    this._cncPathPoints = [];
    this._cncCutterMesh = null;

    const job = this.cncJobs[this.cncJobIdx];
    if (!job) return;

    const stock = job.stock_mm || [58, 42, 6.5];
    const maxDim = Math.max(stock[0], stock[1], 40);
    const S = 4.5 / maxDim;
    const stockH = Math.max(stock[2], 4.5) * S;
    const zTopY = stockH + 0.35;

    // 6061-T6 translucent aluminum stock billet centered at (0, zTopY - stockH/2, 0)
    const billetGeo = new THREE.BoxGeometry(stock[0] * S, stockH, stock[1] * S);
    const billet = new THREE.Mesh(
      billetGeo,
      new THREE.MeshStandardMaterial({ color: 0x7b8ea3, metalness: 0.72, roughness: 0.34, transparent: true, opacity: 0.28, depthWrite: false })
    );
    billet.position.y = zTopY - stockH * 0.5;
    this.cncCamGroup.add(billet);

    const billetEdge = new THREE.LineSegments(
      new THREE.EdgesGeometry(billetGeo),
      new THREE.LineBasicMaterial({ color: 0xa4bdd8, transparent: true, opacity: 0.60 })
    );
    billetEdge.position.copy(billet.position);
    this.cncCamGroup.add(billetEdge);

    // CNC coordinates in mfg_bundle.json are centered around (0, 0), Z=0 at top datum face!
    const to3D = (pt) => new THREE.Vector3(pt[0] * S, zTopY + pt[2] * S, pt[1] * S);

    const addPolyGroup = (polys, mat, dashed = false) => {
      const verts = [];
      for (const poly of polys) {
        for (let i = 0; i < poly.length - 1; i++) {
          const a = to3D(poly[i]), b = to3D(poly[i + 1]);
          verts.push(a.x, a.y, a.z, b.x, b.y, b.z);
        }
      }
      if (!verts.length) return;
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
      const ls = new THREE.LineSegments(geo, mat);
      if (dashed) ls.computeLineDistances();
      this.cncCamGroup.add(ls);
    };

    addPolyGroup(job.rapidPolys, new THREE.LineDashedMaterial({ color: 0xf59e0b, dashSize: 0.14, gapSize: 0.09, transparent: true, opacity: 0.75 }), true);
    addPolyGroup(job.roughPolys, new THREE.LineBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.92 }));
    addPolyGroup(job.finishPolys, new THREE.LineBasicMaterial({ color: 0x0fb59b, transparent: true, opacity: 0.98 }));

    this._cncPathPoints = job.animSeq.map((item) => ({ mode: item.mode, p: to3D(item.pt), tool: item.tool, opLabel: item.opLabel }));

    // Spinning 3-flute carbide endmill cutter head
    const cutter = new THREE.Group();
    const flute = new THREE.Mesh(
      new THREE.CylinderGeometry(0.11, 0.11, 0.85, 12),
      new THREE.MeshStandardMaterial({ color: 0xffe066, metalness: 0.85, roughness: 0.2 })
    );
    flute.position.y = 0.425;
    const holder = new THREE.Mesh(
      new THREE.CylinderGeometry(0.28, 0.18, 0.75, 16),
      new THREE.MeshStandardMaterial({ color: 0x2a3545, metalness: 0.8, roughness: 0.3 })
    );
    holder.position.y = 1.2;
    const tipRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.16, 0.022, 8, 24),
      new THREE.MeshBasicMaterial({ color: 0x0fb59b })
    );
    tipRing.rotation.x = Math.PI / 2;
    cutter.add(flute, holder, tipRing);
    this.cncCamGroup.add(cutter);
    this._cncCutterMesh = cutter;

    this._updateCncCutterPosition();

    const $ = (s) => document.querySelector(s);
    if ($('#cnc-tool-info')) $('#cnc-tool-info').textContent = job.tool_desc;
    if ($('#cnc-stock-info')) $('#cnc-stock-info').textContent = `${stock[0]} × ${stock[1]} × ${stock[2]} mm (${job.material})`;
    if ($('#cnc-stat-info')) $('#cnc-stat-info').textContent = `${job.ops_count} 工序 · ${job.cycle_time_str} · ${job.zero_gouge ? '零过切 PASS' : ''}`;
  }

  _updateCncCutterPosition() {
    if (!this._cncCutterMesh || this._cncPathPoints.length < 2) return;
    const f = clamp(this.cncProgress, 0, 1) * (this._cncPathPoints.length - 1);
    const i0 = Math.min(Math.floor(f), this._cncPathPoints.length - 2);
    const t = f - i0;
    const a = this._cncPathPoints[i0];
    const b = this._cncPathPoints[i0 + 1];
    this._cncCutterMesh.position.lerpVectors(a.p, b.p, t);
    const scrub = document.querySelector('#slider-cnc-progress');
    if (scrub) scrub.value = String(Math.round(this.cncProgress * 1000));
    if (a.tool && document.querySelector('#cnc-tool-info')) {
      document.querySelector('#cnc-tool-info').textContent = `${a.tool}`;
    }
  }

  // --- D4: Filterable Multi-Level BOM & Direct Downloads ---
  _populateBomFilters() {
    const subSel = document.querySelector('#bom-sub-filter');
    const matSel = document.querySelector('#bom-mat-filter');
    if (!subSel || !matSel) return;
    const subs = [...new Set(this.bomItems.map((i) => i.sub))];
    const mats = [...new Set(this.bomItems.map((i) => i.mat))];
    subSel.innerHTML = '<option value="">全部分总成</option>' + subs.map((s) => `<option value="${s}">${s}</option>`).join('');
    matSel.innerHTML = '<option value="">全部材料</option>' + mats.map((m) => `<option value="${m}">${m}</option>`).join('');
  }

  _renderBomTable() {
    const q = (document.querySelector('#bom-search')?.value || '').trim().toLowerCase();
    const subF = document.querySelector('#bom-sub-filter')?.value || '';
    const matF = document.querySelector('#bom-mat-filter')?.value || '';

    const filtered = this.bomItems.filter((it) => {
      if (subF && it.sub !== subF) return false;
      if (matF && it.mat !== matF) return false;
      if (q) {
        const hay = `${it.code} ${it.sub} ${it.name} ${it.mat} ${it.proc}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const totalQty = filtered.reduce((acc, it) => acc + (Number(it.qty) || 0), 0);
    const totalMass = filtered.reduce((acc, it) => acc + (Number(it.total_g) || 0), 0);

    const bar = document.querySelector('#bom-totals-bar');
    if (bar) bar.textContent = `筛选 ${filtered.length} / ${this.bomItems.length} 项 · ${totalQty} 件 · 汇总 ${totalMass.toFixed(1)} g`;

    const tbody = document.querySelector('#bom-tbody');
    if (!tbody) return;
    tbody.innerHTML = filtered.map((it) => `
      <tr>
        <td style="font-family:var(--mono);color:var(--cyan);white-space:nowrap;">${it.code}</td>
        <td>${it.name}<span class="bom-sub-meta">${it.sub} · ${it.mat}${it.proc ? ` · ${it.proc}` : ''}</span></td>
        <td style="font-family:var(--mono);text-align:right;">${it.qty}</td>
        <td style="font-family:var(--mono);text-align:right;color:var(--accent);">${it.total_g.toFixed(1)}g</td>
      </tr>
    `).join('');
  }

  _renderDownloads() {
    const grid = document.querySelector('#downloads-grid');
    if (!grid) return;
    grid.innerHTML = this.downloads.map((d) => `
      <a class="dl-item" href="${d.href}" download="${d.filename}">
        <div class="dl-info">
          <div class="dl-title">${d.title}</div>
          <div class="dl-meta">${d.meta || d.filename}</div>
        </div>
        <span class="dl-cta">下载 ↓</span>
      </a>
    `).join('');
    const badge = document.querySelector('#dl-count-badge');
    if (badge) badge.textContent = `${this.downloads.length} 项制造件`;
  }

  step(dt) {
    if (this.ctx.getActiveModule() !== 'D') return;

    if (this.activeView === 'assembly' && this.assemblyPlaying) {
      this.assemblyFloat += dt * 0.78;
      if (this.assemblyFloat >= 8.0) {
        this.assemblyFloat = 8.0;
        this.assemblyStep = 8;
        this.assemblyPlaying = false;
        this._renderAssemblyUI();
      } else {
        const nextStep = clamp(Math.ceil(this.assemblyFloat), 1, 8);
        if (nextStep !== this.assemblyStep) {
          this.assemblyStep = nextStep;
          this._renderAssemblyUI();
        }
      }
    }

    if (this.activeView === 'print_slice' && this.slicePlaying && this.printPlates.length) {
      this.sliceAccum += dt;
      if (this.sliceAccum >= 0.18) {
        this.sliceAccum = 0;
        const maxLi = Math.max(0, (this.printPlates[this.plateIdx]?.layers.length || 1) - 1);
        const nextLi = this.layerIdx >= maxLi ? 0 : this.layerIdx + 1;
        this.setSliceLayer(this.plateIdx, nextLi);
      }
    }

    if (this.activeView === 'cnc_cam' && this.cncPlaying) {
      this.cncProgress += dt * 0.075;
      if (this.cncProgress >= 1.0) this.cncProgress = 0;
      this._updateCncCutterPosition();
      if (this._cncCutterMesh) this._cncCutterMesh.rotation.y += dt * 16.0;
    }
  }

  getSummary() {
    return {
      loaded: this.bundleLoaded,
      active_view: this.activeView,
      assembly_step: this.assemblyStep,
      assembly_playing: this.assemblyPlaying,
      plate_idx: this.plateIdx,
      layer_idx: this.layerIdx,
      cnc_job_idx: this.cncJobIdx,
      cnc_playing: this.cncPlaying,
      bom_count: this.bomItems.length,
      downloads_count: this.downloads.length,
    };
  }
}
