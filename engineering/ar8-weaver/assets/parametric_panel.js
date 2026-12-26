// AR-8 Weaver Tab 2 · Online Parametric 3D CAD Modeling Workbench (Cantus Engineering v2.0)
// Maps 5 core engineering geometry parameters directly to mfg/cad/build_cad_step.py (OpenCASCADE Rev 3.0)
// and sim/fea/run_calculix_fea.py (CalculiX C3D20R), updating 3D leg kinematics/cross-sections & live SF.

export const PARAM_DEFAULTS = Object.freeze({
  span_mm: 420.0,      // 2 * SPAN_R (build_cad_step.py: SPAN_R = 210.0)
  femur_mm: 100.1,     // L1_FEMUR (build_cad_step.py: L1_FEMUR = 100.1)
  tibia_mm: 137.9,     // L2_TIBIA (build_cad_step.py: L2_TIBIA = 137.9)
  wall_mm: 2.4,        // wall_mm  (build_cad_step.py & run_calculix_fea.py Rev1 = 2.4 mm)
  rib_mm: 2.0,         // rib_mm   (build_cad_step.py & run_calculix_fea.py Rev1 = 2.0 mm)
});

export const PARAM_SPECS = Object.freeze([
  {
    key: 'span_mm',
    label: '展开跨距 Span',
    cadVar: '2 × SPAN_R',
    unit: 'mm',
    min: 360,
    max: 480,
    step: 4,
    defaultVal: 420.0,
    desc: '决定八足支撑多边形包络与越障稳定性',
  },
  {
    key: 'femur_mm',
    label: '股节长度 Femur',
    cadVar: 'L1_FEMUR',
    unit: 'mm',
    min: 85,
    max: 115,
    step: 1,
    defaultVal: 100.1,
    desc: '影响髋关节峰值力臂与根部弯曲应力',
  },
  {
    key: 'tibia_mm',
    label: '胫节长度 Tibia',
    cadVar: 'L2_TIBIA',
    unit: 'mm',
    min: 115,
    max: 160,
    step: 1,
    defaultVal: 137.9,
    desc: '决定细长杆欧拉屈曲临界载荷 (∝ 1/L²)',
  },
  {
    key: 'wall_mm',
    label: '腿节箱梁壁厚 Wall',
    cadVar: 'wall_mm (PA12-CF)',
    unit: 'mm',
    min: 1.4,
    max: 3.2,
    step: 0.1,
    defaultVal: 2.4,
    desc: 'Rev0 1.4 mm 失效 → Rev1 2.4 mm 补强过检',
  },
  {
    key: 'rib_mm',
    label: '内部纵向屈曲筋 Rib',
    cadVar: 'rib_mm (I-Rib)',
    unit: 'mm',
    min: 0.0,
    max: 3.0,
    step: 0.2,
    defaultVal: 2.0,
    desc: '中心工字纵筋显著提升抗屈曲惯性矩 I',
  },
]);

function clampVal(x, lo, hi) {
  return x < lo ? lo : x > hi ? hi : x;
}

// Compute hollow box-spar + central longitudinal I-rib section properties (W=18mm, H=17mm femur; W=16mm, H=15.5mm tibia)
function sectionProps(W, H, wall, rib) {
  const t = clampVal(wall, 1.0, Math.min(W, H) * 0.42);
  const r = clampVal(rib, 0.0, W - 2 * t - 1.0);
  const innerW = Math.max(1.0, W - 2 * t);
  const innerH = Math.max(1.0, H - 2 * t);
  const area = W * H - innerW * innerH + r * innerH;
  const I_box = (W * Math.pow(H, 3) - innerW * Math.pow(innerH, 3)) / 12.0;
  const I_rib = (r * Math.pow(innerH, 3)) / 12.0;
  const I_total = I_box + I_rib;
  const S_section = I_total / (H * 0.5);
  return { area, I: I_total, S: S_section };
}

// Calibrated directly to CalculiX ccx 2.21 C3D20R Rev1 (wall=2.4, rib=2.0) & Rev0 (wall=1.4, rib=0.0) anchors!
export function evaluateParametricPhysics(params) {
  const p = {
    span_mm: clampVal(Number(params.span_mm ?? PARAM_DEFAULTS.span_mm), 360, 480),
    femur_mm: clampVal(Number(params.femur_mm ?? PARAM_DEFAULTS.femur_mm), 85, 115),
    tibia_mm: clampVal(Number(params.tibia_mm ?? PARAM_DEFAULTS.tibia_mm), 115, 160),
    wall_mm: clampVal(Number(params.wall_mm ?? PARAM_DEFAULTS.wall_mm), 1.4, 3.2),
    rib_mm: clampVal(Number(params.rib_mm ?? PARAM_DEFAULTS.rib_mm), 0.0, 3.0),
  };

  const refFem = sectionProps(18.0, 17.0, 2.4, 2.0);
  const curFem = sectionProps(18.0, 17.0, p.wall_mm, p.rib_mm);
  const refTib = sectionProps(16.0, 15.5, 2.4, 2.0);
  const curTib = sectionProps(16.0, 15.5, p.wall_mm, p.rib_mm);

  // Stress concentration factor: smoothly models open-clevis Rev0 penalty when wall < 2.0 & rib < 0.8
  // Anchored so Rev1 (2.4, 2.0) => k_c = 1.000; Rev0 (1.4, 0.0) => Femur 46.33 MPa (SF 1.47), Tibia 37.72 MPa (SF 1.80)
  const thinFactor = clampVal((2.2 - p.wall_mm) / 0.8, 0, 1);
  const noRibFactor = clampVal((1.2 - p.rib_mm) / 1.2, 0, 1);
  const kClevisStress = 1.0 + 5.20 * Math.pow(thinFactor * 0.65 + noRibFactor * 0.35, 1.55);
  const kClevisBuckle = 1.0 + 2.28 * Math.pow(thinFactor * 0.55 + noRibFactor * 0.45, 1.35);

  const femLenRatio = p.femur_mm / PARAM_DEFAULTS.femur_mm;
  const tibLenRatio = p.tibia_mm / PARAM_DEFAULTS.tibia_mm;
  const spanRatio = p.span_mm / PARAM_DEFAULTS.span_mm;

  // Calibrated peak Von Mises stress at locked 19.4 N single-leg impact envelope (Rev1: 4.889 / 4.576 MPa)
  const femurVmMpa = 4.889 * femLenRatio * (refFem.S / curFem.S) * kClevisStress * (0.85 + 0.15 * spanRatio);
  const tibiaVmMpa = 4.576 * tibLenRatio * (refTib.S / curTib.S) * (1.0 + 0.86 * (kClevisStress - 1.0));
  const peakVmMpa = Math.max(femurVmMpa, tibiaVmMpa);

  const sigmaY = 68.0; // PA12-CF15 locked yield strength
  const sfStress = sigmaY / Math.max(0.2, peakVmMpa);

  // Calibrated Tibia Mode-1 Buckling SF (Rev1 = 118.07, scales with I / L^2 / kClevisBuckle)
  const sfBuckleTibia = 118.07 * (curTib.I / refTib.I) / Math.pow(tibLenRatio, 2) / kClevisBuckle;
  const sfBuckleFemur = 321.29 * (curFem.I / refFem.I) / Math.pow(femLenRatio, 2) / kClevisBuckle;
  const sfBuckle = Math.min(sfBuckleTibia, sfBuckleFemur);

  // Mass delta across 8 Femur (168.16 g ref) + 8 Tibia (192.72 g ref) PA12-CF15 printed links
  const femMass8g = 168.16 * (curFem.area / refFem.area) * femLenRatio;
  const tibMass8g = 192.72 * (curTib.area / refTib.area) * tibLenRatio;
  const legDeltaG = (femMass8g - 168.16) + (tibMass8g - 192.72);

  const dryMassNominalG = 1430.0 + legDeltaG;
  const dryMassSlicedG = 1529.96 + legDeltaG;
  const loadedMassG = dryMassNominalG + 400.0;

  // Peak hip torque scaling with span & loaded mass (baseline MC-01 peak 0.813 N·m, MC-03 2.15 N·m)
  const torqueScale = (loadedMassG / 1830.0) * (0.4 + 0.6 * spanRatio);
  const flatPeakTauNm = 0.8131 * torqueScale;
  const flatRmsTauNm = 0.4195 * torqueScale;

  // Alert conditions (strictly honoring G13/G19 SF >= 2.0 & wall >= 1.2 mm)
  const alerts = [];
  if (sfStress < 2.0) alerts.push(`应力安全系数 SF ${sfStress.toFixed(2)} < 2.0（接近 Rev0 失效包线）`);
  if (sfBuckle < 2.0) alerts.push(`屈曲安全系数 SF ${sfBuckle.toFixed(2)} < 2.0（失稳风险）`);
  if (p.wall_mm < 1.8) alerts.push(`薄壁 ${p.wall_mm.toFixed(1)} mm 低于推荐结构壁厚 1.8 mm（Rev1 基准 2.4 mm）`);
  if (p.rib_mm < 0.6) alerts.push('缺少内部纵筋，根部抗弯与抗屈曲余量显著下降');
  if (flatRmsTauNm > 0.76) alerts.push(`宽跨距增大髋部力臂，连续 RMS 力矩 ${flatRmsTauNm.toFixed(2)} N·m 接近热额`);

  // 3D visual scale multipliers relative to GLB rest mesh
  const femurLenScale = p.femur_mm / PARAM_DEFAULTS.femur_mm;
  const tibiaLenScale = p.tibia_mm / PARAM_DEFAULTS.tibia_mm;
  const crossScale = clampVal(0.84 + 0.16 * (p.wall_mm / 2.4) + 0.06 * ((p.rib_mm - 2.0) / 2.0), 0.78, 1.24);

  return {
    params: p,
    femur_vm_mpa: +femurVmMpa.toFixed(2),
    tibia_vm_mpa: +tibiaVmMpa.toFixed(2),
    peak_vm_mpa: +peakVmMpa.toFixed(2),
    sf_stress: +sfStress.toFixed(2),
    sf_buckle: +sfBuckle.toFixed(1),
    leg_mass_delta_g: +legDeltaG.toFixed(1),
    dry_mass_nominal_g: +dryMassNominalG.toFixed(1),
    dry_mass_sliced_g: +dryMassSlicedG.toFixed(1),
    loaded_mass_g: +loadedMassG.toFixed(1),
    flat_peak_tau_nm: +flatPeakTauNm.toFixed(3),
    flat_rms_tau_nm: +flatRmsTauNm.toFixed(3),
    femur_len_scale: +femurLenScale.toFixed(4),
    tibia_len_scale: +tibiaLenScale.toFixed(4),
    cross_section_scale: +crossScale.toFixed(4),
    status: (sfStress < 2.0 || sfBuckle < 2.0) ? 'FAIL' : alerts.length > 0 ? 'WARN' : 'PASS',
    alerts,
  };
}

export function createParametricWorkbench({ container, callbacks = {} }) {
  let current = { ...PARAM_DEFAULTS };
  let evalRes = evaluateParametricPhysics(current);

  function renderShell() {
    let slidersHtml = '';
    for (const sp of PARAM_SPECS) {
      slidersHtml += `
        <div class="ce-param-row">
          <div class="ce-param-head">
            <span class="ce-param-label">${sp.label} <code class="ce-cad-var">${sp.cadVar}</code></span>
            <strong id="cad-val-${sp.key}" class="ce-num ce-param-val">${sp.defaultVal.toFixed(sp.step < 1 ? 1 : 0)} ${sp.unit}</strong>
          </div>
          <input id="cad-sl-${sp.key}" type="range" min="${sp.min}" max="${sp.max}" step="${sp.step}" value="${sp.defaultVal}" data-param-key="${sp.key}" aria-label="${sp.label}">
          <div class="ce-param-desc">${sp.desc}</div>
        </div>
      `;
    }

    container.innerHTML = `
      <div class="ce-card">
        <div class="ce-card-head-row">
          <div class="ce-card-title" style="margin:0">OpenCASCADE 参数化 3D 实时建模</div>
          <span id="cad-status-pill" class="ce-status-pill ok">PASS · Rev1</span>
        </div>
        <div class="ce-cad-source-line">
          源码映射：<code class="ce-cad-var">mfg/cad/build_cad_step.py</code> · 拖动实时更新 3D 骨架与截面
        </div>

        <div class="ce-preset-strip">
          <button type="button" class="ce-chip-sm active" data-cad-preset="rev1">Rev1 补强默认</button>
          <button type="button" class="ce-chip-sm" data-cad-preset="rev0">Rev0 薄壁对照</button>
          <button type="button" class="ce-chip-sm" data-cad-preset="wide">宽跨越障 468mm</button>
        </div>

        <div id="cad-alert-box" class="ce-alert-box hidden" role="alert"></div>

        <div class="ce-param-list">${slidersHtml}</div>

        <div class="ce-param-actions">
          <button type="button" id="cad-btn-reset" class="ce-btn-outline">↺ 恢复默认尺寸</button>
          <button type="button" id="cad-btn-stress" class="ce-btn-accent-soft">叠加应力云图检视</button>
        </div>
      </div>

      <div class="ce-card">
        <div class="ce-card-title">实时几何联动 · 质量与安全系数重算 (19.4 N 冲击包线)</div>
        <div class="ce-kpi-2x2">
          <div class="ce-mini-kpi">
            <span>估算整机干重 (名义)</span>
            <strong id="cad-kpi-mass" class="ce-num">1430.0 g</strong>
            <small id="cad-kpi-mass-delta" class="ce-num">Δ 0.0 g · 满载 1830 g</small>
          </div>
          <div class="ce-mini-kpi">
            <span>峰值 Von Mises 应力</span>
            <strong id="cad-kpi-vm" class="ce-num ok">4.89 MPa</strong>
            <small id="cad-kpi-sf-stress" class="ce-num">应力 SF 13.91 (≥ 2.0)</small>
          </div>
          <div class="ce-mini-kpi">
            <span>胫节屈曲安全系数</span>
            <strong id="cad-kpi-buckle" class="ce-num ok">SF 118.1</strong>
            <small class="ce-num">PA12-CF15 E=5500 MPa</small>
          </div>
          <div class="ce-mini-kpi">
            <span>平地髋关节峰值力矩</span>
            <strong id="cad-kpi-tau" class="ce-num">0.813 N·m</strong>
            <small id="cad-kpi-rms" class="ce-num">RMS 0.420 / 0.95 N·m</small>
          </div>
        </div>
      </div>
    `;

    container.querySelectorAll('[data-param-key]').forEach((sl) => {
      sl.addEventListener('input', (e) => {
        const key = e.target.dataset.paramKey;
        setParams({ [key]: Number(e.target.value) }, 'parametric_ui');
      });
    });

    container.querySelectorAll('[data-cad-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const pid = btn.dataset.cadPreset;
        if (pid === 'rev1') {
          reset('parametric_preset');
        } else if (pid === 'rev0') {
          setParams({ span_mm: 420.0, femur_mm: 100.1, tibia_mm: 137.9, wall_mm: 1.4, rib_mm: 0.0 }, 'parametric_preset');
        } else if (pid === 'wide') {
          setParams({ span_mm: 468.0, femur_mm: 112.0, tibia_mm: 152.0, wall_mm: 2.8, rib_mm: 2.4 }, 'parametric_preset');
        }
      });
    });

    container.querySelector('#cad-btn-reset')?.addEventListener('click', () => reset('parametric_reset'));
    container.querySelector('#cad-btn-stress')?.addEventListener('click', () => {
      callbacks.onRequestStressOverlay?.(true);
    });
  }

  function syncUI() {
    evalRes = evaluateParametricPhysics(current);
    const p = evalRes.params;

    for (const sp of PARAM_SPECS) {
      const sl = container.querySelector(`#cad-sl-${sp.key}`);
      const valEl = container.querySelector(`#cad-val-${sp.key}`);
      if (sl) sl.value = String(p[sp.key]);
      if (valEl) valEl.textContent = `${p[sp.key].toFixed(sp.step < 1 ? 1 : 0)} ${sp.unit}`;
    }

    const pill = container.querySelector('#cad-status-pill');
    if (pill) {
      pill.textContent = evalRes.status === 'FAIL' ? 'FAIL · 超限' : evalRes.status === 'WARN' ? 'WARN · 预警' : 'PASS · 安全';
      pill.className = 'ce-status-pill ' + (evalRes.status === 'FAIL' ? 'crit' : evalRes.status === 'WARN' ? 'warn' : 'ok');
    }

    const alertBox = container.querySelector('#cad-alert-box');
    if (alertBox) {
      alertBox.classList.toggle('hidden', evalRes.alerts.length === 0);
      alertBox.textContent = evalRes.alerts.join('；');
    }

    const isRev1 = Math.abs(p.span_mm - 420) < 0.5 && Math.abs(p.wall_mm - 2.4) < 0.05 && Math.abs(p.rib_mm - 2.0) < 0.05;
    const isRev0 = Math.abs(p.wall_mm - 1.4) < 0.05 && Math.abs(p.rib_mm) < 0.05;
    const isWide = p.span_mm >= 460;
    container.querySelectorAll('[data-cad-preset]').forEach((b) => {
      const k = b.dataset.cadPreset;
      b.classList.toggle('active', (k === 'rev1' && isRev1) || (k === 'rev0' && isRev0) || (k === 'wide' && isWide));
    });

    const sign = evalRes.leg_mass_delta_g >= 0 ? '+' : '';
    const elMass = container.querySelector('#cad-kpi-mass');
    const elDelta = container.querySelector('#cad-kpi-mass-delta');
    const elVm = container.querySelector('#cad-kpi-vm');
    const elSfS = container.querySelector('#cad-kpi-sf-stress');
    const elBk = container.querySelector('#cad-kpi-buckle');
    const elTau = container.querySelector('#cad-kpi-tau');
    const elRms = container.querySelector('#cad-kpi-rms');

    if (elMass) elMass.textContent = `${evalRes.dry_mass_nominal_g.toFixed(1)} g`;
    if (elDelta) elDelta.textContent = `Δ ${sign}${evalRes.leg_mass_delta_g.toFixed(1)} g · 满载 ${evalRes.loaded_mass_g.toFixed(0)} g`;
    if (elVm) {
      elVm.textContent = `${evalRes.peak_vm_mpa.toFixed(2)} MPa`;
      elVm.className = 'ce-num ' + (evalRes.sf_stress < 2 ? 'crit' : evalRes.peak_vm_mpa > 18 ? 'warn' : 'ok');
    }
    if (elSfS) elSfS.textContent = `应力 SF ${evalRes.sf_stress.toFixed(2)} (≥ 2.0)`;
    if (elBk) {
      elBk.textContent = `SF ${evalRes.sf_buckle.toFixed(1)}`;
      elBk.className = 'ce-num ' + (evalRes.sf_buckle < 2 ? 'crit' : evalRes.sf_buckle < 30 ? 'warn' : 'ok');
    }
    if (elTau) elTau.textContent = `${evalRes.flat_peak_tau_nm.toFixed(3)} N·m`;
    if (elRms) elRms.textContent = `RMS ${evalRes.flat_rms_tau_nm.toFixed(3)} / 0.95 N·m`;
  }

  function setParams(patch = {}, source = 'parametric_api') {
    const next = { ...current };
    for (const sp of PARAM_SPECS) {
      if (patch[sp.key] !== undefined && Number.isFinite(Number(patch[sp.key]))) {
        next[sp.key] = clampVal(Number(patch[sp.key]), sp.min, sp.max);
      }
    }
    current = next;
    syncUI();
    callbacks.onParametricChange?.(evalRes, source);
    return getState();
  }

  function reset(source = 'parametric_reset') {
    current = { ...PARAM_DEFAULTS };
    syncUI();
    callbacks.onParametricChange?.(evalRes, source);
    return getState();
  }

  function getState() {
    return {
      ...evalRes,
      params: { ...evalRes.params },
      cad_source: 'mfg/cad/build_cad_step.py',
    };
  }

  renderShell();
  syncUI();

  return {
    setParams,
    reset,
    getState,
  };
}
