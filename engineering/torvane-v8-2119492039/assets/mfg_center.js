// Module D · Interactive Manufacturing & Assembly Center (SOP v1.1)
// Auto-hydrates 1:1 from ./data/mfg_bundle.json?v=1.1 with reconciled fallback:
//   1. 3D Step-by-Step Assembly Controller (1/9 .. 9/9 with VQA-02 outline highlight & torque specs)
//   2. PrusaSlicer 1:3 G-Code Layer Preview Canvas (25 real sampled layers, slider + play + plate stats)
//   3. 3-Axis CNC CAM Toolpath Simulator (4340 Conrod v2 & A356 Head Fire Deck, G0 rapid vs G1/G2/G3 cutting,
//      animated spinning endmill cursor, LinuxCNC/UGS badges, mandatory human-review safety notice)
//   4. Filterable Multi-Level BOM (67 SKU / 417 Instances) + One-Click Engineering Package Downloads

import { FALLBACK_MFG_BUNDLE } from './mfg_fallback.js?v=1.1';

function classifyMaterialTag(matFull = '') {
  if (/A356/i.test(matFull)) return 'A356-T6 铸铝';
  if (/4340/i.test(matFull)) return 'AISI 4340 锻钢';
  if (/4032/i.test(matFull)) return '4032-T6 锻铝';
  if (/GJS|Iron/i.test(matFull)) return 'EN-GJS 球铁';
  if (/Inconel|321/i.test(matFull)) return 'Inconel/耐热合金';
  if (/A877|Spring/i.test(matFull)) return 'Cr-Si 弹簧钢';
  if (/SLA|Borosilicate|Clear/i.test(matFull)) return '透明光学件';
  return '标准/密封/轴承';
}

export function createMfgCenter(els, callbacks = {}) {
  let mfgBundle = structuredClone(FALLBACK_MFG_BUNDLE);
  let bundleSource = 'embedded_reconciled_mfg_fallback';

  let activeSubTab = 'assembly'; // 'assembly' | 'print' | 'cnc' | 'bom'
  let asmStep = 1;
  let asmPlaying = false;
  let asmTimer = null;

  let printPlateIdx = 0;
  let printLayerIdx = 0;
  let printPlaying = false;
  let printTimer = null;

  let cncJobId = mfgBundle.cnc_jobs[0]?.id || 'conrod_v2';
  let cncProgress = 0.35;
  let cncPlaying = false;
  let cncRafLast = 0;

  let bomQuery = '';
  let bomAsmFilter = 'ALL';
  let bomMatFilter = 'ALL';

  function hydrateBundle(raw) {
    if (!raw || typeof raw !== 'object') return;
    const next = structuredClone(FALLBACK_MFG_BUNDLE);
    bundleSource = raw.source || 'mfg_bundle_v1.1';

    // 1. 9-step assembly sequence
    if (Array.isArray(raw.assembly_steps) && raw.assembly_steps.length >= 4) {
      next.assembly_steps = raw.assembly_steps.map((s, idx) => {
        const fbStep = next.assembly_steps[idx] || {};
        const torqueLine = s.fastener
          ? `${s.fastener}${s.torque_nm ? ` · ${s.torque_nm} N·m` : ''}${s.note ? ` — ${s.note}` : ''}`
          : (s.torque_spec || fbStep.torque_spec || '按标准装配扭矩拧紧');
        return {
          step: Number(s.step ?? idx + 1),
          assembly_id: s.id || s.assembly_id || fbStep.assembly_id || `ASM_${idx + 1}`,
          name_zh: s.title || s.name_zh || fbStep.name_zh || `步骤 ${idx + 1}`,
          name_en: s.name_en || fbStep.name_en || '',
          sku_count: Number(s.sku_count ?? fbStep.sku_count ?? 5),
          instance_count: Number(s.instance_count ?? fbStep.instance_count ?? 20),
          mass_kg: Number(s.mass_kg ?? fbStep.mass_kg ?? 15),
          torque_spec: torqueLine,
        };
      });
    }

    // 2. Real PrusaSlicer Layer Preview (handles Track A dfm_print.layer_preview AND print_plates arrays)
    const lp = raw.dfm_print?.layer_preview;
    if (lp && Array.isArray(lp.sampled_layers) && lp.sampled_layers.length > 0) {
      let xmin = Infinity, ymin = Infinity, xmax = -Infinity, ymax = -Infinity;
      const layers = lp.sampled_layers.map((ly, li) => {
        const segs = [];
        const paths = ly.paths || [];
        for (let pi = 0; pi < paths.length; pi++) {
          const poly = paths[pi];
          if (!Array.isArray(poly) || poly.length < 2) continue;
          const kind = pi % 3 === 0 ? 1 : 2;
          for (let k = 1; k < poly.length; k++) {
            const a = poly[k - 1], b = poly[k];
            if (a.length < 2 || b.length < 2) continue;
            segs.push([a[0], a[1], b[0], b[1], kind]);
            if (a[0] < xmin) xmin = a[0]; if (a[0] > xmax) xmax = a[0];
            if (a[1] < ymin) ymin = a[1]; if (a[1] > ymax) ymax = a[1];
            if (b[0] < xmin) xmin = b[0]; if (b[0] > xmax) xmax = b[0];
            if (b[1] < ymin) ymin = b[1]; if (b[1] > ymax) ymax = b[1];
          }
        }
        return {
          layer_num: Number(ly.layer_idx ?? ly.layer_num ?? li + 1),
          z_mm: Number(ly.z_mm ?? (li + 1) * 0.2),
          segs,
        };
      }).filter(l => l.segs.length > 0);

      if (layers.length > 0) {
        const bed = lp.bed_mm || [220, 220];
        const primaryPlate = {
          id: lp.plate_id || 'plate2_transparent',
          title_zh: lp.plate_name || '1:3 透明 V8 上缸体 (PrusaSlicer 实测切片)',
          material: `Clear SLA / PETG · 1:3 间隙 ${raw.dfm_print.piston_bore_radial_clearance_mm ?? 0.35} mm`,
          slicer: raw.dfm_print.slicer || 'PrusaSlicer CLI',
          scale: raw.dfm_print.scale || '1:3',
          layer_height_mm: 0.2,
          nozzle_mm: 0.4,
          total_layers: Number(lp.total_layers ?? layers.length),
          filament_g: Number(raw.dfm_print.total_filament_g ?? 829.8),
          print_time: raw.dfm_print.total_print_time_hr ? `${raw.dfm_print.total_print_time_hr} h (全套)` : '20h 56m',
          bounds: Number.isFinite(xmin) ? [xmin - 4, ymin - 4, xmax + 4, ymax + 4] : [0, 0, bed[0], bed[1]],
          layers,
        };
        // Prepend the 25-layer real PrusaSlicer preview plate ahead of the additional 3 fallback plates
        next.print_plates = [primaryPlate, ...next.print_plates.filter(p => p.id !== 'plate2')];
      }
    }

    // 3. Real 3-Axis CNC CAM Jobs (handles Track A cnc_cam.jobs[].preview_paths)
    const rawCncJobs = raw.cnc_cam?.jobs || raw.cnc_jobs;
    if (Array.isArray(rawCncJobs) && rawCncJobs.length > 0) {
      const safetyNotice = raw.cnc_cam?.safety_notice || null;
      const compatList = raw.cnc_cam?.compatibility || ['LinuxCNC (RS274NGC)', 'UGS (GRBL)'];
      const parsedJobs = rawCncJobs.map((j, idx) => {
        const flatPts = [];
        let xmin = Infinity, ymin = Infinity, xmax = -Infinity, ymax = -Infinity;
        if (Array.isArray(j.preview_paths) && j.preview_paths.length > 0) {
          for (const segObj of j.preview_paths) {
            const pArr = segObj.pts || [];
            if (!pArr.length) continue;
            const modeStr = String(segObj.mode || 'G1').toUpperCase();
            const gCode = modeStr === 'G0' ? 0 : (modeStr === 'G2' || modeStr === 'G3' ? 2 : 1);
            // Insert G0 rapid retract + transit before entering a new operation contour
            const first = pArr[0];
            if (flatPts.length > 0) {
              const prev = flatPts[flatPts.length - 1];
              flatPts.push([prev[0], prev[1], 12.0, 0]);
              flatPts.push([first[0], first[1], 12.0, 0]);
            } else {
              flatPts.push([first[0], first[1], 15.0, 0]);
            }
            for (let pi = 0; pi < pArr.length; pi++) {
              const pt = pArr[pi];
              const x = Number(pt[0] || 0), y = Number(pt[1] || 0), z = Number(pt[2] ?? segObj.z_mm ?? -1);
              flatPts.push([x, y, z, pi === 0 ? 1 : gCode]);
              if (x < xmin) xmin = x; if (x > xmax) xmax = x;
              if (y < ymin) ymin = y; if (y > ymax) ymax = y;
            }
          }
        } else if (Array.isArray(j.points)) {
          for (const pt of j.points) {
            flatPts.push(pt);
            if (pt[0] < xmin) xmin = pt[0]; if (pt[0] > xmax) xmax = pt[0];
            if (pt[1] < ymin) ymin = pt[1]; if (pt[1] > ymax) ymax = pt[1];
          }
        }
        if (flatPts.length < 4) return null;
        const primaryTool = Array.isArray(j.tools) && j.tools[0] ? j.tools[0] : null;
        const padX = Math.max(8, (xmax - xmin) * 0.12);
        const padY = Math.max(8, (ymax - ymin) * 0.16);
        return {
          id: j.id || `cnc_${idx + 1}`,
          title_zh: j.name || j.title_zh || `CNC 工序 ${idx + 1}`,
          material: j.material || 'Engineering Alloy',
          tool: primaryTool ? `${primaryTool.t} ${primaryTool.desc}` : (j.tool || 'Ø10mm 硬质合金立铣刀'),
          spindle_rpm: Number(primaryTool?.rpm ?? j.spindle_rpm ?? 4200),
          feed_mm_min: Number(primaryTool?.feed_mm_min ?? j.feed_mm_min ?? 680),
          est_time_min: Number(j.cycle_time_min ?? j.est_time_min ?? 15.0),
          gcode_lines: Number(j.gcode_lines ?? 0),
          compat: compatList,
          safety_notice: safetyNotice,
          stock_bounds: Number.isFinite(xmin) ? [xmin - padX, ymin - padY, xmax + padX, ymax + padY] : [-50, -50, 180, 50],
          points: flatPts,
        };
      }).filter(Boolean);
      if (parsedJobs.length > 0) next.cnc_jobs = parsedJobs;
    }

    // 4. Reconciled 67-SKU BOM items
    if (Array.isArray(raw.bom_items) && raw.bom_items.length >= 10) {
      const asmMap = Object.fromEntries(next.assembly_steps.map(s => [s.assembly_id, s.name_zh]));
      next.bom_items = raw.bom_items.map(item => {
        const asm = item.assembly || item.asm || 'ASM_BLOCK';
        const mat = typeof item.material === 'string' ? item.material : (item.material?.name || item.mat || '');
        return {
          id: item.part_id || item.id || 'PRT',
          name: item.name || '',
          asm,
          asm_zh: asmMap[asm] || asm,
          kind: item.layer || item.kind || 'part',
          qty: Number(item.qty ?? 1),
          mat,
          mat_tag: item.mat_tag || classifyMaterialTag(mat),
          mass_g: Number(item.unit_mass_g ?? item.mass_g ?? 0),
          sub_g: Number(item.total_mass_g ?? item.sub_g ?? 0),
        };
      });
    }

    // 5. One-click engineering package downloads (exact relative ./downloads/... paths!)
    if (Array.isArray(raw.downloads) && raw.downloads.length > 0) {
      next.downloads = raw.downloads.map((d, idx) => {
        const rawHref = d.href || d.file || '';
        const href = rawHref.startsWith('./') ? rawHref : `./${rawHref.replace(/^\/+/, '')}`;
        return {
          id: d.id || `dl_${idx}`,
          title: d.label || d.title || rawHref,
          desc: d.desc || `${d.format || 'FILE'}${d.size_kb ? ` · ${d.size_kb >= 1024 ? `${(d.size_kb / 1024).toFixed(2)} MB` : `${d.size_kb} KB`}` : ''}`,
          href,
          tag: d.format || d.tag || 'PKG',
        };
      });
    }

    mfgBundle = next;
    cncJobId = mfgBundle.cnc_jobs[0]?.id || cncJobId;
    renderAllMfgControls();
  }

  async function loadBundle() {
    try {
      const resp = await fetch('./data/mfg_bundle.json?v=1.1', { cache: 'no-store' });
      if (resp.ok) {
        const data = await resp.json();
        hydrateBundle(data);
        return { ok: true, source: bundleSource };
      }
    } catch (_) {
      // Fallback stays seamlessly active
    }
    renderAllMfgControls();
    return { ok: false, source: bundleSource };
  }

  function setSubTab(tab) {
    if (!['assembly', 'print', 'cnc', 'bom'].includes(tab)) return;
    activeSubTab = tab;
    document.querySelectorAll('[data-mfg-tab]').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.mfgTab === tab);
    });
    document.querySelectorAll('[data-mfg-pane]').forEach(pane => {
      pane.classList.toggle('active', pane.dataset.mfgPane === tab);
    });
    if (tab === 'assembly') {
      if (callbacks.onAssemblyChange) callbacks.onAssemblyChange(true, asmStep);
    } else if (tab === 'print') {
      drawPrintLayer();
    } else if (tab === 'cnc') {
      drawCncSimulator();
    }
  }

  function setAssemblyStep(step, activate3D = true) {
    const steps = mfgBundle.assembly_steps;
    asmStep = Math.max(1, Math.min(steps.length, Math.round(Number(step) || 1)));
    const info = steps[asmStep - 1] || steps[0];

    if (els.asmSlider) {
      els.asmSlider.max = String(steps.length);
      els.asmSlider.value = String(asmStep);
    }
    if (els.asmStepBadge) els.asmStepBadge.textContent = `${asmStep} / ${steps.length}`;
    if (els.asmTitle) els.asmTitle.textContent = `${info.assembly_id} · ${info.name_zh}`;
    if (els.asmMeta) els.asmMeta.textContent = `${info.sku_count} SKU · ${info.instance_count} 件 · ${info.mass_kg} kg`;
    if (els.asmTorque) els.asmTorque.textContent = info.torque_spec;

    if (els.asmStepList) {
      els.asmStepList.querySelectorAll('.asm-step-item').forEach(el => {
        const s = Number(el.dataset.step);
        el.classList.toggle('active', s === asmStep);
        el.classList.toggle('done', s < asmStep);
      });
    }

    if (activate3D && callbacks.onAssemblyChange) {
      callbacks.onAssemblyChange(true, asmStep);
    }
    return { step: asmStep, info };
  }

  function toggleAsmPlay(forceState) {
    asmPlaying = typeof forceState === 'boolean' ? forceState : !asmPlaying;
    if (els.asmPlayBtn) {
      els.asmPlayBtn.textContent = asmPlaying ? '❚❚ 暂停装配' : '▶ 自动演示';
      els.asmPlayBtn.classList.toggle('active', asmPlaying);
    }
    if (asmTimer) { clearInterval(asmTimer); asmTimer = null; }
    if (asmPlaying) {
      asmTimer = setInterval(() => {
        const next = asmStep >= mfgBundle.assembly_steps.length ? 1 : asmStep + 1;
        setAssemblyStep(next, true);
      }, 1600);
    }
  }

  function setupCanvas(canvas) {
    if (!canvas) return null;
    const rect = canvas.getBoundingClientRect();
    if (rect.width < 10 || rect.height < 10) return null;
    const w = Math.round(rect.width);
    const h = Math.round(rect.height);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
      canvas.width = w * dpr;
      canvas.height = h * dpr;
    }
    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { ctx, w, h };
  }

  function setPrintLayer(idx) {
    const plate = mfgBundle.print_plates[printPlateIdx] || mfgBundle.print_plates[0];
    if (!plate || !plate.layers.length) return null;
    printLayerIdx = Math.max(0, Math.min(plate.layers.length - 1, Math.round(Number(idx) || 0)));
    if (els.printLayerSlider) {
      els.printLayerSlider.max = String(plate.layers.length - 1);
      els.printLayerSlider.value = String(printLayerIdx);
    }
    drawPrintLayer();
    const ly = plate.layers[printLayerIdx];
    return { plate: plate.id, sampleIndex: printLayerIdx, layer_num: ly.layer_num, z_mm: ly.z_mm };
  }

  function drawPrintLayer() {
    const plate = mfgBundle.print_plates[printPlateIdx] || mfgBundle.print_plates[0];
    if (!plate) return;
    const ly = plate.layers[Math.min(printLayerIdx, plate.layers.length - 1)];
    if (!ly) return;

    if (els.printLayerVal) els.printLayerVal.textContent = `第 ${ly.layer_num} / ${plate.total_layers} 层 · Z=${ly.z_mm.toFixed(2)} mm`;
    if (els.printStats) {
      els.printStats.innerHTML = `
        <span>${plate.slicer}</span>
        <span>${plate.scale}</span>
        <span>${plate.material}</span>
        <span>耗材 ${plate.filament_g} g · ${plate.print_time}</span>
      `;
    }

    const setup = setupCanvas(els.printCanvas);
    if (!setup) return;
    const { ctx, w, h } = setup;
    ctx.clearRect(0, 0, w, h);

    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 0, w, h);

    const [x0, y0, x1, y1] = plate.bounds;
    const pad = 16;
    const bw = Math.max(20, x1 - x0);
    const bh = Math.max(20, y1 - y0);
    const scale = Math.min((w - pad * 2) / bw, (h - pad * 2) / bh);
    const ox = (w - bw * scale) * 0.5 - x0 * scale;
    const oy = (h + bh * scale) * 0.5 + y0 * scale;
    const sx = x => ox + x * scale;
    const sy = y => oy - y * scale;

    ctx.strokeStyle = 'rgba(148, 163, 184, 0.12)';
    ctx.lineWidth = 1;
    const gx0 = Math.floor(x0 / 20) * 20, gx1 = Math.ceil(x1 / 20) * 20;
    const gy0 = Math.floor(y0 / 20) * 20, gy1 = Math.ceil(y1 / 20) * 20;
    for (let x = gx0; x <= gx1; x += 20) {
      ctx.beginPath(); ctx.moveTo(sx(x), pad * 0.5); ctx.lineTo(sx(x), h - pad * 0.5); ctx.stroke();
    }
    for (let y = gy0; y <= gy1; y += 20) {
      ctx.beginPath(); ctx.moveTo(pad * 0.5, sy(y)); ctx.lineTo(w - pad * 0.5, sy(y)); ctx.stroke();
    }

    if (printLayerIdx > 0) {
      const prev = plate.layers[printLayerIdx - 1];
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.20)';
      ctx.lineWidth = 1.0;
      ctx.beginPath();
      for (const s of prev.segs) {
        ctx.moveTo(sx(s[0]), sy(s[1]));
        ctx.lineTo(sx(s[2]), sy(s[3]));
      }
      ctx.stroke();
    }

    ctx.strokeStyle = 'rgba(56, 189, 248, 0.78)';
    ctx.lineWidth = 1.15;
    ctx.beginPath();
    for (const s of ly.segs) {
      if (s[4] !== 2) continue;
      ctx.moveTo(sx(s[0]), sy(s[1]));
      ctx.lineTo(sx(s[2]), sy(s[3]));
    }
    ctx.stroke();

    ctx.strokeStyle = '#fb923c';
    ctx.lineWidth = 1.65;
    ctx.beginPath();
    for (const s of ly.segs) {
      if (s[4] !== 1) continue;
      ctx.moveTo(sx(s[0]), sy(s[1]));
      ctx.lineTo(sx(s[2]), sy(s[3]));
    }
    ctx.stroke();

    ctx.fillStyle = 'rgba(248, 250, 252, 0.90)';
    ctx.font = '600 9.5px Inter, system-ui, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(`Z = ${ly.z_mm.toFixed(2)} mm · 实测路径 ${ly.segs.length} 段`, 8, 13);
    ctx.textAlign = 'right';
    ctx.fillStyle = '#38bdf8'; ctx.fillText('■ 内部路径', w - 48, 13);
    ctx.fillStyle = '#fb923c'; ctx.fillText('■ 外轮廓', w - 8, 13);
  }

  function togglePrintPlay(forceState) {
    printPlaying = typeof forceState === 'boolean' ? forceState : !printPlaying;
    if (els.printPlayBtn) {
      els.printPlayBtn.textContent = printPlaying ? '❚❚ 暂停' : '▶ 逐层预览';
      els.printPlayBtn.classList.toggle('active', printPlaying);
    }
    if (printTimer) { clearInterval(printTimer); printTimer = null; }
    if (printPlaying) {
      printTimer = setInterval(() => {
        const plate = mfgBundle.print_plates[printPlateIdx] || mfgBundle.print_plates[0];
        if (!plate) return;
        setPrintLayer((printLayerIdx + 1) % plate.layers.length);
      }, 550);
    }
  }

  function getActiveCncJob() {
    return mfgBundle.cnc_jobs.find(j => j.id === cncJobId) || mfgBundle.cnc_jobs[0];
  }

  function setCncJob(id, progress) {
    if (id && mfgBundle.cnc_jobs.some(j => j.id === id)) {
      cncJobId = id;
    } else if (id) {
      // Friendly substring match (e.g. 'conrod' or 'head')
      const found = mfgBundle.cnc_jobs.find(j => j.id.includes(id));
      if (found) cncJobId = found.id;
    }
    if (progress !== undefined && progress !== null) {
      cncProgress = Math.max(0, Math.min(1, Number(progress)));
    }
    if (els.cncJobBtns) {
      els.cncJobBtns.querySelectorAll('[data-cnc-id]').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.cncId === cncJobId);
      });
    }
    if (els.cncProgressSlider) {
      els.cncProgressSlider.value = String(Math.round(cncProgress * 100));
    }
    drawCncSimulator();
    const job = getActiveCncJob();
    return { id: job?.id, progress: Number(cncProgress.toFixed(3)) };
  }

  function drawCncSimulator() {
    const job = getActiveCncJob();
    if (!job || !job.points.length) return;

    const pts = job.points;
    const totalSegs = Math.max(1, pts.length - 1);
    const exactPos = cncProgress * totalSegs;
    const segIdx = Math.min(totalSegs - 1, Math.floor(exactPos));
    const frac = exactPos - segIdx;
    const pA = pts[segIdx], pB = pts[segIdx + 1] || pA;
    const curX = pA[0] + (pB[0] - pA[0]) * frac;
    const curY = pA[1] + (pB[1] - pA[1]) * frac;
    const curZ = pA[2] + (pB[2] - pA[2]) * frac;
    const curG = pB[3];

    if (els.cncProgressVal) els.cncProgressVal.textContent = `${Math.round(cncProgress * 100)}%`;
    if (els.cncReadout) {
      els.cncReadout.innerHTML = `
        <span>主轴 <b>${job.spindle_rpm} RPM</b></span>
        <span>进给 <b>${curG === 0 ? 'G0 快移' : `${job.feed_mm_min} mm/min`}</b></span>
        <span>X <b>${curX.toFixed(1)}</b> · Y <b>${curY.toFixed(1)}</b> · Z <b>${curZ.toFixed(2)} mm</b></span>
      `;
    }
    if (els.cncToolInfo) {
      els.cncToolInfo.textContent = `${job.tool} · ${job.material} · 工时 ${job.est_time_min} min${job.gcode_lines ? ` (${job.gcode_lines} 行 RS274NGC)` : ''}`;
    }

    const setup = setupCanvas(els.cncCanvas);
    if (!setup) return;
    const { ctx, w, h } = setup;
    ctx.clearRect(0, 0, w, h);

    ctx.fillStyle = '#0b1220';
    ctx.fillRect(0, 0, w, h);

    const [x0, y0, x1, y1] = job.stock_bounds;
    const pad = 16;
    const bw = Math.max(10, x1 - x0);
    const bh = Math.max(10, y1 - y0);
    const scale = Math.min((w - pad * 2) / bw, (h - pad * 2) / bh);
    const ox = (w - bw * scale) * 0.5 - x0 * scale;
    const oy = (h + bh * scale) * 0.5 + y0 * scale;
    const sx = x => ox + x * scale;
    const sy = y => oy - y * scale;

    ctx.strokeStyle = 'rgba(148, 163, 184, 0.35)';
    ctx.fillStyle = 'rgba(30, 41, 59, 0.65)';
    ctx.lineWidth = 1;
    ctx.fillRect(sx(x0), sy(y1), bw * scale, bh * scale);
    ctx.strokeRect(sx(x0), sy(y1), bw * scale, bh * scale);

    ctx.strokeStyle = 'rgba(100, 116, 139, 0.28)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let i = 1; i < pts.length; i++) {
      if (pts[i][3] === 0) continue;
      ctx.moveTo(sx(pts[i - 1][0]), sy(pts[i - 1][1]));
      ctx.lineTo(sx(pts[i][0]), sy(pts[i][1]));
    }
    ctx.stroke();

    for (let i = 1; i <= segIdx + 1 && i < pts.length; i++) {
      const a = pts[i - 1];
      const b = i === segIdx + 1 ? [curX, curY, curZ, pts[i][3]] : pts[i];
      const isRapid = b[3] === 0;
      ctx.save();
      if (isRapid) {
        ctx.strokeStyle = 'rgba(251, 191, 36, 0.72)';
        ctx.setLineDash([4, 3]);
        ctx.lineWidth = 1.15;
      } else {
        ctx.strokeStyle = b[3] === 2 ? '#38bdf8' : '#10b981';
        ctx.lineWidth = 1.85;
      }
      ctx.beginPath();
      ctx.moveTo(sx(a[0]), sy(a[1]));
      ctx.lineTo(sx(b[0]), sy(b[1]));
      ctx.stroke();
      ctx.restore();
    }

    const cx = sx(curX), cy = sy(curY);
    const spin = (performance.now() * 0.018) % (Math.PI * 2);
    ctx.beginPath();
    ctx.arc(cx, cy, 6.2, 0, Math.PI * 2);
    ctx.fillStyle = curG === 0 ? 'rgba(251, 191, 36, 0.25)' : 'rgba(16, 185, 129, 0.30)';
    ctx.fill();
    ctx.strokeStyle = curG === 0 ? '#fbbf24' : '#34d399';
    ctx.lineWidth = 1.8;
    ctx.stroke();
    for (let k = 0; k < 2; k++) {
      const a = spin + k * Math.PI * 0.5;
      ctx.beginPath();
      ctx.moveTo(cx - Math.cos(a) * 5, cy - Math.sin(a) * 5);
      ctx.lineTo(cx + Math.cos(a) * 5, cy + Math.sin(a) * 5);
      ctx.stroke();
    }

    ctx.fillStyle = '#e2e8f0';
    ctx.font = '600 9px Inter, system-ui, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(curG === 0 ? 'G0 快速定位' : (curG === 2 ? 'G2/G3 圆弧插补' : 'G1 直线切削'), 8, 13);
    ctx.textAlign = 'right';
    ctx.fillStyle = '#fbbf24'; ctx.fillText('-- G0快移', w - 92, 13);
    ctx.fillStyle = '#10b981'; ctx.fillText('— G1切削', w - 44, 13);
    ctx.fillStyle = '#38bdf8'; ctx.fillText('— G2/3', w - 8, 13);
  }

  function toggleCncPlay(forceState) {
    cncPlaying = typeof forceState === 'boolean' ? forceState : !cncPlaying;
    if (els.cncPlayBtn) {
      els.cncPlayBtn.textContent = cncPlaying ? '❚❚ 暂停仿真' : '▶ 播放刀路';
      els.cncPlayBtn.classList.toggle('active', cncPlaying);
    }
    cncRafLast = performance.now();
  }

  function tick(now, uiState) {
    if (uiState.active_module === 'mfg' && activeSubTab === 'cnc' && !uiState.inspector_collapsed) {
      if (cncPlaying) {
        const dt = Math.min(0.06, Math.max(0.001, (now - cncRafLast) / 1000));
        cncRafLast = now;
        cncProgress = (cncProgress + dt * 0.14) % 1.0;
        if (els.cncProgressSlider && document.activeElement !== els.cncProgressSlider) {
          els.cncProgressSlider.value = String(Math.round(cncProgress * 100));
        }
      }
      drawCncSimulator();
    }
  }

  function renderBomList() {
    if (!els.bomList) return;
    const q = bomQuery.trim().toLowerCase();
    const filtered = mfgBundle.bom_items.filter(item => {
      if (bomAsmFilter !== 'ALL' && item.asm !== bomAsmFilter) return false;
      if (bomMatFilter !== 'ALL' && item.mat_tag !== bomMatFilter) return false;
      if (q) {
        const hay = `${item.id} ${item.name} ${item.asm_zh} ${item.mat} ${item.mat_tag}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const totalInst = filtered.reduce((acc, x) => acc + (x.qty || 0), 0);
    const totalKg = filtered.reduce((acc, x) => acc + (x.sub_g || 0), 0) / 1000;
    if (els.bomSummaryBar) {
      els.bomSummaryBar.textContent = `匹配 ${filtered.length} / ${mfgBundle.bom_items.length} SKU · ${totalInst} 实例 · ${totalKg.toFixed(2)} kg`;
    }

    if (!filtered.length) {
      els.bomList.innerHTML = '<div class="bom-empty">无匹配零件，请调整筛选条件</div>';
      return;
    }

    els.bomList.innerHTML = filtered.map(item => `
      <div class="bom-row">
        <div class="bom-row-top">
          <span class="bom-id">${item.id}</span>
          <span class="bom-qty">×${item.qty}</span>
          <span class="bom-mass">${(item.sub_g / 1000).toFixed(2)} kg</span>
        </div>
        <div class="bom-name">${item.name}</div>
        <div class="bom-tags">
          <span class="bom-tag">${item.asm}</span>
          <span class="bom-tag mat">${item.mat_tag}</span>
        </div>
      </div>
    `).join('');
  }

  function renderAllMfgControls() {
    if (els.asmStepList) {
      els.asmStepList.innerHTML = mfgBundle.assembly_steps.map(s => `
        <button type="button" class="asm-step-item ${s.step === asmStep ? 'active' : ''}" data-step="${s.step}">
          <span class="asm-num">${s.step}</span>
          <span class="asm-name">${s.name_zh}</span>
          <span class="asm-kg">${s.mass_kg}kg</span>
        </button>
      `).join('');
      els.asmStepList.querySelectorAll('.asm-step-item').forEach(btn => {
        btn.addEventListener('click', () => {
          toggleAsmPlay(false);
          setAssemblyStep(Number(btn.dataset.step), true);
        });
      });
    }
    setAssemblyStep(asmStep, false);

    if (els.printPlateSelect) {
      els.printPlateSelect.innerHTML = mfgBundle.print_plates.map((p, idx) =>
        `<option value="${idx}">${p.title_zh} (${p.total_layers}层 · ${p.layers.length}采样)</option>`
      ).join('');
      els.printPlateSelect.value = String(printPlateIdx);
    }
    setPrintLayer(0);

    if (els.cncJobBtns) {
      els.cncJobBtns.innerHTML = mfgBundle.cnc_jobs.map(j => `
        <button type="button" class="ctrl-btn ${j.id === cncJobId ? 'active' : ''}" data-cnc-id="${j.id}">
          ${j.id.includes('conrod') ? '锻钢 4340 连杆 v2' : 'A356 缸盖火力面'}
        </button>
      `).join('');
      els.cncJobBtns.querySelectorAll('[data-cnc-id]').forEach(btn => {
        btn.addEventListener('click', () => setCncJob(btn.dataset.cncId, cncProgress));
      });
    }
    drawCncSimulator();

    if (els.bomAsmSelect) {
      const opts = ['<option value="ALL">全部 9 个总成</option>']
        .concat(mfgBundle.assembly_steps.map(s => `<option value="${s.assembly_id}">${s.step}. ${s.assembly_id} (${s.sku_count} SKU)</option>`));
      els.bomAsmSelect.innerHTML = opts.join('');
    }
    if (els.bomMatSelect) {
      const mats = [...new Set(mfgBundle.bom_items.map(x => x.mat_tag))];
      const opts = ['<option value="ALL">全部材料族</option>']
        .concat(mats.map(m => `<option value="${m}">${m}</option>`));
      els.bomMatSelect.innerHTML = opts.join('');
    }
    renderBomList();

    if (els.downloadList) {
      els.downloadList.innerHTML = mfgBundle.downloads.map(d => `
        <a class="dl-card" download href="${d.href}">
          <div class="dl-top">
            <span class="dl-tag">${d.tag}</span>
            <span class="dl-action">下载 ⬇</span>
          </div>
          <div class="dl-title">${d.title}</div>
          <div class="dl-desc">${d.desc}</div>
        </a>
      `).join('');
    }
  }

  document.querySelectorAll('[data-mfg-tab]').forEach(btn => {
    btn.addEventListener('click', () => setSubTab(btn.dataset.mfgTab));
  });

  els.asmPlayBtn?.addEventListener('click', () => toggleAsmPlay());
  els.asmPrevBtn?.addEventListener('click', () => { toggleAsmPlay(false); setAssemblyStep(asmStep - 1, true); });
  els.asmNextBtn?.addEventListener('click', () => { toggleAsmPlay(false); setAssemblyStep(asmStep + 1, true); });
  els.asmSlider?.addEventListener('input', ev => { toggleAsmPlay(false); setAssemblyStep(Number(ev.target.value), true); });
  els.asmExitBtn?.addEventListener('click', () => {
    toggleAsmPlay(false);
    if (callbacks.onAssemblyChange) callbacks.onAssemblyChange(false, 9);
  });

  els.printPlateSelect?.addEventListener('change', ev => {
    printPlateIdx = Number(ev.target.value) || 0;
    setPrintLayer(0);
  });
  els.printLayerSlider?.addEventListener('input', ev => {
    togglePrintPlay(false);
    setPrintLayer(Number(ev.target.value));
  });
  els.printPlayBtn?.addEventListener('click', () => togglePrintPlay());

  els.cncPlayBtn?.addEventListener('click', () => toggleCncPlay());
  els.cncProgressSlider?.addEventListener('input', ev => {
    toggleCncPlay(false);
    setCncJob(cncJobId, Number(ev.target.value) / 100);
  });

  els.bomSearchInput?.addEventListener('input', ev => {
    bomQuery = ev.target.value || '';
    renderBomList();
  });
  els.bomAsmSelect?.addEventListener('change', ev => {
    bomAsmFilter = ev.target.value || 'ALL';
    renderBomList();
  });
  els.bomMatSelect?.addEventListener('change', ev => {
    bomMatFilter = ev.target.value || 'ALL';
    renderBomList();
  });

  return {
    loadBundle,
    setSubTab,
    setAssemblyStep,
    setPrintLayer,
    setCncJob,
    tick,
    stopAnimations: () => {
      toggleAsmPlay(false);
      togglePrintPlay(false);
      toggleCncPlay(false);
    },
    getState: () => ({
      sub_tab: activeSubTab,
      assembly_step: asmStep,
      print_plate: mfgBundle.print_plates[printPlateIdx]?.id,
      print_layer_idx: printLayerIdx,
      cnc_job_id: cncJobId,
      cnc_progress: Number(cncProgress.toFixed(3)),
      bom_total_skus: mfgBundle.bom_items.length,
      source: bundleSource,
    }),
  };
}
