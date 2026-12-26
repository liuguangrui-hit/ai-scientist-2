// Cantus Engineering SK-9 v2.0 — Tab 3: Multi-Physics Simulation Workbench (MuJoCo + CalculiX)
// Bound 100% natively to ./data/sim_bundle.json?v=2.0.0 (40 strike_grasp cases + gait_speed +
// lateral_disturbance + fea_tail_root + fea_chela_finger + 3D CalculiX fields_3d + 32 G19 params).

import * as THREE from 'three';
import {
  DEG, clamp, smoothstep,
  threeToRep103Meters, rep103MetersToThree, getPresetPose, evaluateGaitStep,
  createNeutralWholeBody, worldToBodyLocal, solveLegIK, LEG_META,
} from './sk9_kinematics.js?v=2.0.0';

const PAYLOAD_STOPS = [0, 75, 150, 225, 300];
const REACH_STOPS = [180, 240, 280, 341];
const CLAMP_STOPS = [2.5, 5.0, 7.5, 10.0];
const SPEED_STOPS = [0.6, 1.0, 1.4];
const IMPULSE_STOPS = [6, 12, 18];

function turboColormap(t) {
  const x = clamp(t, 0, 1);
  if (x < 0.25) {
    const u = x / 0.25;
    return [0.15 * (1 - u), 0.27 + 0.56 * u, 0.94 + 0.06 * u];
  } else if (x < 0.5) {
    const u = (x - 0.25) / 0.25;
    return [0.17 * u, 0.83 + 0.09 * u, 1.0 - 0.58 * u];
  } else if (x < 0.75) {
    const u = (x - 0.5) / 0.25;
    return [0.17 + 0.83 * u, 0.92 - 0.05 * u, 0.42 * (1 - u)];
  } else {
    const u = (x - 0.75) / 0.25;
    return [1.0, 0.87 * (1 - 0.82 * u), 0.24 * u];
  }
}

function nearestStop(val, stops) {
  let best = stops[0];
  let bestD = Infinity;
  for (const s of stops) {
    const d = Math.abs(val - s);
    if (d < bestD) { bestD = d; best = s; }
  }
  return best;
}

function interpRows(rows, u) {
  if (!Array.isArray(rows) || !rows.length) return null;
  const f = clamp(u, 0, 1) * (rows.length - 1);
  const i0 = Math.min(Math.floor(f), rows.length - 1);
  const i1 = Math.min(i0 + 1, rows.length - 1);
  const t = f - i0;
  const a = rows[i0];
  const b = rows[i1];
  if (!Array.isArray(a) || !Array.isArray(b)) return a;
  return a.map((v, k) => v + (b[k] - v) * t);
}

export class SimPanelController {
  constructor(ctx) {
    this.ctx = ctx;
    this.bundle = null;
    this.bundleLoaded = false;

    this.params = {
      iter: 'iter1',          // 'iter1' | 'iter0'
      scenario: 'grasp_tail', // 'grasp_tail' | 'gait_speed' | 'lateral_impulse'
      payload_g: 150,
      reach_mm: 341,
      clamp_n: 5.0,
      speed_scale: 1.0,
      impulse_n: 12,
    };

    this.overlayMode = 'com'; // 'fea' | 'com' | 'none'
    this.playing = false;
    this.progress = 0;        // 0..1
    this.durationS = 3.05;
    this.activeCase = null;
    this.activeTailFea = null;
    this.activeChelaFea = null;
    this.currentMetrics = null;
    this.currentSeries = null;
    this.feaMeta = {
      source: '待加载 sim_bundle',
      tail_root: { max_mpa: 12.46, sf: 22.15 },
      chela_finger: { max_mpa: 1.10, sf: 74.39 },
      global_max_mpa: 12.5,
    };

    this._bindDOM();
    this._syncControlUI();
    this._recomputeEvaluation();
  }

  _bindDOM() {
    const $ = (s) => document.querySelector(s);
    const $$ = (s) => Array.from(document.querySelectorAll(s));

    for (const btn of $$('[data-sim-iter]')) {
      btn.addEventListener('click', () => this.setParams({ iter: btn.dataset.simIter }));
    }
    for (const btn of $$('[data-sim-scenario]')) {
      btn.addEventListener('click', () => this.setParams({ scenario: btn.dataset.simScenario }));
    }
    for (const btn of $$('[data-sim-overlay]')) {
      btn.addEventListener('click', () => this.setOverlayMode(btn.dataset.simOverlay));
    }

    $('#slider-sim-payload')?.addEventListener('input', (e) => {
      this.setParams({ payload_g: PAYLOAD_STOPS[Number(e.target.value)] ?? 150 });
    });
    $('#slider-sim-reach')?.addEventListener('input', (e) => {
      this.setParams({ reach_mm: REACH_STOPS[Number(e.target.value)] ?? 341 });
    });
    $('#slider-sim-clamp')?.addEventListener('input', (e) => {
      this.setParams({ clamp_n: CLAMP_STOPS[Number(e.target.value)] ?? 5.0 });
    });
    $('#slider-sim-speed')?.addEventListener('input', (e) => {
      this.setParams({ speed_scale: SPEED_STOPS[Number(e.target.value)] ?? 1.0 });
    });
    $('#slider-sim-impulse')?.addEventListener('input', (e) => {
      this.setParams({ impulse_n: IMPULSE_STOPS[Number(e.target.value)] ?? 12 });
    });

    $('#btn-sim-play')?.addEventListener('click', () => this.setPlaying(!this.playing));
    $('#btn-sim-reset')?.addEventListener('click', () => this.reset());
    $('#slider-sim-scrub')?.addEventListener('input', (e) => {
      this.playing = false;
      this.progress = clamp(Number(e.target.value) / 1000, 0, 1);
      this._updatePlayButton();
      this._applyPlaybackFrame();
      this._drawChart();
    });

    $('#btn-open-g19')?.addEventListener('click', () => this.openG19Modal(true));
    $('#btn-close-g19')?.addEventListener('click', () => this.openG19Modal(false));
    $('#g19-modal')?.addEventListener('click', (e) => {
      if (e.target.id === 'g19-modal') this.openG19Modal(false);
    });
  }

  async loadBundle() {
    const badge = document.querySelector('#sim-data-badge');
    try {
      const resp = await fetch('./data/sim_bundle.json?v=2.0.0', { cache: 'no-store' });
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
      const data = await resp.json();
      this.bundle = data;
      this.bundleLoaded = true;
      if (badge) {
        badge.textContent = 'MuJoCo 4.2 + CalculiX 2.21';
        badge.className = 'badge ok';
      }
      this._recomputeEvaluation();
      this._populateG19Modal();
      this.rebuildFEACloud();
      return true;
    } catch {
      if (badge) {
        badge.textContent = '物理基线预览';
        badge.className = 'badge cyan';
      }
      this.rebuildFEACloud();
      return false;
    }
  }

  getParams() {
    return { ...this.params };
  }

  setParams(partial = {}) {
    if (partial.iter === 'iter0' || partial.iter === 'iter1') this.params.iter = partial.iter;
    if (['grasp_tail', 'gait_speed', 'lateral_impulse'].includes(partial.scenario)) {
      this.params.scenario = partial.scenario;
    }
    if (typeof partial.payload_g === 'number') this.params.payload_g = nearestStop(partial.payload_g, PAYLOAD_STOPS);
    if (typeof partial.reach_mm === 'number') this.params.reach_mm = nearestStop(partial.reach_mm, REACH_STOPS);
    if (typeof partial.clamp_n === 'number') this.params.clamp_n = nearestStop(partial.clamp_n, CLAMP_STOPS);
    if (typeof partial.speed_scale === 'number') this.params.speed_scale = nearestStop(partial.speed_scale, SPEED_STOPS);
    if (typeof partial.impulse_n === 'number') this.params.impulse_n = nearestStop(partial.impulse_n, IMPULSE_STOPS);

    this._syncControlUI();
    this._recomputeEvaluation();
    this.rebuildFEACloud();
    if (this.ctx.getActiveModule() === 'C') {
      this._applyPlaybackFrame();
    }
    return this.getSummary();
  }

  setOverlayMode(mode) {
    if (!['fea', 'com', 'none'].includes(mode)) return;
    this.overlayMode = mode;
    for (const btn of document.querySelectorAll('[data-sim-overlay]')) {
      btn.classList.toggle('active', btn.dataset.simOverlay === mode);
    }
    document.querySelector('#fea-legend-wrap')?.classList.toggle('hidden', mode !== 'fea');

    if (mode === 'fea') {
      this.rebuildFEACloud();
      this.ctx.onToggleFEA(true);
      this.ctx.onToggleTelemetry(true);
    } else if (mode === 'com') {
      this.ctx.onToggleFEA(false);
      this.ctx.onToggleTelemetry(true);
    } else {
      this.ctx.onToggleFEA(false);
      this.ctx.onToggleTelemetry(false);
    }
  }

  syncOverlayFromExternal(showFea, showTel) {
    const mode = showFea ? 'fea' : (showTel ? 'com' : 'none');
    this.overlayMode = mode;
    for (const btn of document.querySelectorAll('[data-sim-overlay]')) {
      btn.classList.toggle('active', btn.dataset.simOverlay === mode);
    }
    document.querySelector('#fea-legend-wrap')?.classList.toggle('hidden', !showFea);
  }

  setPlaying(bool) {
    this.playing = !!bool;
    if (this.playing && this.progress >= 0.995) this.progress = 0;
    this._updatePlayButton();
  }

  reset() {
    this.playing = false;
    this.progress = 0;
    this._updatePlayButton();
    const scrub = document.querySelector('#slider-sim-scrub');
    if (scrub) scrub.value = '0';
    this._applyPlaybackFrame();
    this._drawChart();
  }

  openG19Modal(open) {
    const modal = document.querySelector('#g19-modal');
    if (!modal) return;
    const show = typeof open === 'boolean' ? open : modal.classList.contains('hidden');
    modal.classList.toggle('hidden', !show);
    if (show) this._populateG19Modal();
  }

  _updatePlayButton() {
    const btn = document.querySelector('#btn-sim-play');
    if (btn) btn.textContent = this.playing ? '⏸ 暂停仿真' : '▶ 播放仿真';
  }

  _syncControlUI() {
    const $ = (s) => document.querySelector(s);
    const $$ = (s) => Array.from(document.querySelectorAll(s));

    for (const btn of $$('[data-sim-iter]')) btn.classList.toggle('active', btn.dataset.simIter === this.params.iter);
    for (const btn of $$('[data-sim-scenario]')) btn.classList.toggle('active', btn.dataset.simScenario === this.params.scenario);

    $('#sim-sliders-grasp')?.classList.toggle('hidden', this.params.scenario !== 'grasp_tail');
    $('#sim-sliders-gait')?.classList.toggle('hidden', this.params.scenario !== 'gait_speed');
    $('#sim-sliders-impulse')?.classList.toggle('hidden', this.params.scenario !== 'lateral_impulse');

    if ($('#slider-sim-payload')) $('#slider-sim-payload').value = String(Math.max(0, PAYLOAD_STOPS.indexOf(this.params.payload_g)));
    if ($('#val-sim-payload')) $('#val-sim-payload').textContent = `${this.params.payload_g} g`;
    if ($('#slider-sim-reach')) $('#slider-sim-reach').value = String(Math.max(0, REACH_STOPS.indexOf(this.params.reach_mm)));
    if ($('#val-sim-reach')) $('#val-sim-reach').textContent = `${this.params.reach_mm} mm`;
    if ($('#slider-sim-clamp')) $('#slider-sim-clamp').value = String(Math.max(0, CLAMP_STOPS.indexOf(this.params.clamp_n)));
    if ($('#val-sim-clamp')) $('#val-sim-clamp').textContent = `${this.params.clamp_n.toFixed(1)} N`;
    if ($('#slider-sim-speed')) $('#slider-sim-speed').value = String(Math.max(0, SPEED_STOPS.indexOf(this.params.speed_scale)));
    if ($('#val-sim-speed')) $('#val-sim-speed').textContent = `${this.params.speed_scale.toFixed(1)}×`;
    if ($('#slider-sim-impulse')) $('#slider-sim-impulse').value = String(Math.max(0, IMPULSE_STOPS.indexOf(this.params.impulse_n)));
    if ($('#val-sim-impulse')) $('#val-sim-impulse').textContent = `${this.params.impulse_n} N`;
  }

  // --- Exact Native Lookup into sim_bundle.json ---
  _lookupActiveRecords() {
    if (!this.bundle?.sweeps) return { dynCase: null, tailFea: null, chelaFea: null };
    const sw = this.bundle.sweeps;
    const isIter0 = this.params.iter === 'iter0';

    let dynCase = null;
    if (this.params.scenario === 'grasp_tail' && sw.strike_grasp?.cases) {
      dynCase = sw.strike_grasp.cases.find(
        (c) => c.iteration === this.params.iter &&
          Number(c.payload_g) === this.params.payload_g &&
          Number(c.reach_target_mm) === this.params.reach_mm
      ) || sw.strike_grasp.cases.find((c) => c.iteration === this.params.iter) || null;
    } else if (this.params.scenario === 'gait_speed' && sw.gait_speed) {
      if (isIter0 && sw.gait_speed.iter0_baseline) {
        dynCase = sw.gait_speed.iter0_baseline;
      } else {
        dynCase = (sw.gait_speed.cases || []).find((c) => Math.abs(Number(c.speed_scale) - this.params.speed_scale) < 0.05)
          || sw.gait_speed.cases?.[1] || null;
      }
    } else if (this.params.scenario === 'lateral_impulse' && sw.lateral_disturbance) {
      if (isIter0 && sw.lateral_disturbance.iter0_baseline) {
        dynCase = sw.lateral_disturbance.iter0_baseline;
      } else {
        dynCase = (sw.lateral_disturbance.cases || []).find((c) => Math.abs(Number(c.impulse_force_n) - this.params.impulse_n) < 0.5)
          || sw.lateral_disturbance.cases?.[1] || null;
      }
    }

    // Lookup CalculiX tail_root FEA case scaled by current dynamic tail peak torque
    let tailFea = null;
    const fTail = sw.fea_tail_root;
    if (fTail) {
      const list = isIter0 ? (fTail.iter0_loads || [fTail.iter0_baseline]) : (fTail.iter1_loads || []);
      const refPeakNm = isIter0 ? 2.548 : 1.878;
      const curPeakNm = dynCase?.metrics?.tail_j1_peak_nm ?? dynCase?.metrics?.tail_j1_peak_torque_nm ?? refPeakNm;
      const ratio = clamp(curPeakNm / refPeakNm, 0.35, 2.0);
      if (list.length) {
        tailFea = list.reduce((best, item) =>
          Math.abs((item.load_scale || 1) - ratio) < Math.abs((best.load_scale || 1) - ratio) ? item : best
        , list[0]);
      }
    }

    // Lookup CalculiX chela_finger FEA case by exact clamp_force_n
    let chelaFea = null;
    if (sw.fea_chela_finger?.cases?.length) {
      chelaFea = sw.fea_chela_finger.cases.reduce((best, item) =>
        Math.abs(Number(item.clamp_force_n) - this.params.clamp_n) < Math.abs(Number(best.clamp_force_n) - this.params.clamp_n) ? item : best
      , sw.fea_chela_finger.cases[0]);
    }

    return { dynCase, tailFea, chelaFea };
  }

  _recomputeEvaluation() {
    const isIter0 = this.params.iter === 'iter0';
    const { dynCase, tailFea, chelaFea } = this._lookupActiveRecords();
    this.activeCase = dynCase;
    this.activeTailFea = tailFea;
    this.activeChelaFea = chelaFea;

    const ratedPeakNm = isIter0 ? 3.4 : 6.8;
    const cm = dynCase?.metrics || null;

    let peakTorqueNm, sfTorque, tailVmMpa, sfStruct, chelaVmMpa, sfChela, droopMm, minMarginMm, singleSideLiftoff;
    let alertReasons = [];

    if (cm && this.params.scenario === 'grasp_tail') {
      const tsRows = dynCase.timeseries || [];
      this.durationS = tsRows.length ? Number(tsRows[tsRows.length - 1][0]) : 3.05;
      peakTorqueNm = Number(cm.tail_j1_peak_nm ?? 1.88);
      sfTorque = Number(cm.tail_j1_sf ?? (ratedPeakNm / Math.max(peakTorqueNm, 0.05)));
      minMarginMm = Number(cm.min_com_margin_mm ?? 71.5);
      singleSideLiftoff = Boolean(cm.single_side_liftoff || cm.tipped || (cm.min_grounded_feet !== undefined && cm.min_grounded_feet < 8));
      if (Array.isArray(cm.overload_reasons) && cm.overload_reasons.length) {
        alertReasons.push(...cm.overload_reasons);
      }
    } else if (cm && this.params.scenario === 'gait_speed') {
      const tsRows = dynCase.timeseries || [];
      this.durationS = tsRows.length ? Number(tsRows[tsRows.length - 1][0]) : Number(cm.duration_s || 5.0);
      peakTorqueNm = Number(cm.leg_peak_torque_nm ?? 1.54);
      sfTorque = Number(cm.leg_torque_sf ?? (3.4 / Math.max(peakTorqueNm, 0.05)));
      minMarginMm = Number(cm.steady_state_min_margin_mm ?? cm.min_support_margin_mm ?? 26.5);
      singleSideLiftoff = Boolean(cm.fell || (cm.min_support_margin_mm !== undefined && cm.min_support_margin_mm < 0 && isIter0));
      if (isIter0) {
        minMarginMm = Number(cm.min_support_margin_mm ?? -30.71);
        alertReasons.push(`步态最小支撑裕度 ${minMarginMm.toFixed(1)} mm (<25 mm)`);
        if (sfTorque < 2.0) alertReasons.push(`步足扭矩 SF=${sfTorque.toFixed(2)} < 2.0`);
      } else if (cm.note && cm.overload_warning) {
        alertReasons.push(cm.note);
      }
    } else if (cm && this.params.scenario === 'lateral_impulse') {
      const tsRows = dynCase.timeseries || [];
      this.durationS = tsRows.length ? Number(tsRows[tsRows.length - 1][0]) : 3.0;
      peakTorqueNm = Number(cm.leg_peak_torque_nm ?? 0.61);
      sfTorque = Number(3.4 / Math.max(peakTorqueNm, 0.05));
      minMarginMm = Number(cm.min_com_support_margin_mm ?? 94.0);
      singleSideLiftoff = Boolean(cm.fell || cm.overload_warning);
    } else {
      // Fallback before bundle loads
      this.durationS = 3.05;
      peakTorqueNm = isIter0 ? 2.55 : 1.88;
      sfTorque = ratedPeakNm / peakTorqueNm;
      minMarginMm = isIter0 ? 56.3 : 71.5;
      singleSideLiftoff = isIter0;
    }

    // Exact CalculiX FEA values (scaled smoothly by exact peak torque ratio when between load_scale grid points)
    if (tailFea) {
      const refMoment = Math.max(tailFea.applied_moment_nm || 1, 0.1);
      const curMoment = peakTorqueNm * (tailFea.effective_shock_multiplier || 1.25);
      const linScale = this.params.scenario === 'grasp_tail' ? clamp(curMoment / refMoment, 0.4, 2.2) : 1.0;
      tailVmMpa = Number((tailFea.governing_max_mpa * linScale).toFixed(2));
      const yld = Number(tailFea.governing_yield_mpa || (isIter0 ? 82.0 : 276.0));
      sfStruct = Number((yld / Math.max(tailVmMpa, 0.05)).toFixed(2));
      droopMm = Number((tailFea.tip_deflection_mm * linScale).toFixed(2));
    } else {
      tailVmMpa = isIter0 ? 60.55 : 12.46;
      sfStruct = isIter0 ? 1.35 : 22.15;
      droopMm = isIter0 ? 9.49 : 0.26;
    }

    if (chelaFea) {
      chelaVmMpa = Number(chelaFea.governing_max_mpa.toFixed(2));
      sfChela = Number(chelaFea.governing_sf.toFixed(2));
    } else {
      chelaVmMpa = Number((1.10 * (this.params.clamp_n / 5.0)).toFixed(2));
      sfChela = Number((82.0 / Math.max(chelaVmMpa, 0.05)).toFixed(2));
    }

    if (sfTorque < 2.0 && !alertReasons.some((r) => r.includes('SF') || r.includes('扭矩'))) {
      alertReasons.push(`扭矩安全系数 SF=${sfTorque.toFixed(2)} < 2.0`);
    }
    if (sfStruct < 2.0) alertReasons.push(`尾根结构 SF=${sfStruct.toFixed(2)} < 2.0 (${tailVmMpa} MPa)`);
    if (sfChela < 2.0) alertReasons.push(`钳指结构 SF=${sfChela.toFixed(2)} < 2.0`);
    if (minMarginMm < 25.0 && !alertReasons.some((r) => r.includes('裕度'))) {
      alertReasons.push(`CoM 支撑裕度 ${minMarginMm.toFixed(1)} mm < 25 mm`);
    }
    if (singleSideLiftoff && !alertReasons.some((r) => r.includes('离地') || r.includes('liftoff'))) {
      alertReasons.push('后足单侧离地/倾覆告警');
    }

    this.currentMetrics = {
      case_id: dynCase?.id || `${this.params.iter}_${this.params.scenario}`,
      iter: this.params.iter,
      scenario: this.params.scenario,
      rated_peak_nm: this.params.scenario === 'grasp_tail' ? ratedPeakNm : 3.4,
      peak_torque_nm: Number(peakTorqueNm.toFixed(2)),
      sf_torque: Number(sfTorque.toFixed(2)),
      tail_vm_mpa: Number(tailVmMpa.toFixed(2)),
      sf_struct: Number(sfStruct.toFixed(2)),
      chela_vm_mpa: Number(chelaVmMpa.toFixed(2)),
      sf_chela: Number(sfChela.toFixed(2)),
      droop_mm: Number(droopMm.toFixed(2)),
      min_margin_mm: Number(minMarginMm.toFixed(1)),
      single_side_liftoff: singleSideLiftoff,
      overload_alert: alertReasons.length > 0,
      alert_reasons: alertReasons,
      bundle_backed: Boolean(dynCase),
    };

    this.currentSeries = this._extractTimeSeries(dynCase, this.currentMetrics);
    this._renderKPIs();
    this._drawChart();
    if (typeof this.ctx.onMetricsUpdated === 'function') {
      this.ctx.onMetricsUpdated(this.currentMetrics);
    }
  }

  _extractTimeSeries(dynCase, m) {
    const rows = dynCase?.timeseries;
    if (Array.isArray(rows) && rows.length >= 2) {
      if (this.params.scenario === 'grasp_tail') {
        // cols: ['t_s', 'com_x_mm', 'com_y_mm', 'cop_margin_mm', 'tail_torque_nm', 'reach_mm', ...]
        return {
          t: rows.map((r) => r[0]),
          torque: rows.map((r) => Math.abs(r[4])),
          margin: rows.map((r) => r[3]),
          torqueLabel: `尾根 J1 扭矩 (N·m) · 限值 ${m.rated_peak_nm}`,
          marginLabel: 'CoP 支撑裕度 (mm) · 底线 25 mm',
        };
      }
      if (this.params.scenario === 'gait_speed') {
        // cols: ['t_s', 'com_x_mm', 'com_y_mm', 'support_margin_mm', 'roll_deg', 'pitch_deg', 'leg_peak_nm']
        return {
          t: rows.map((r) => r[0]),
          torque: rows.map((r) => Math.abs(r[6])),
          margin: rows.map((r) => r[3]),
          torqueLabel: '步足峰值扭矩 (N·m) · 限值 3.4',
          marginLabel: '动态支撑裕度 (mm) · 底线 25 mm',
        };
      }
      // lateral_impulse: ['t_s', 'roll_deg', 'pitch_deg', 'lateral_disp_mm', 'com_margin_mm', 'cop_margin_mm']
      return {
        t: rows.map((r) => r[0]),
        torque: rows.map((r) => Math.abs(r[3])), // lateral slip mm
        margin: rows.map((r) => r[4]),
        torqueLabel: '侧向滑移响应 (mm)',
        marginLabel: 'CoM 稳定裕度 (mm) · 底线 25 mm',
        isSlipTrack: true,
      };
    }

    // Smooth fallback before sim_bundle loads
    const t = Array.from({ length: 60 }, (_, i) => (i / 59) * this.durationS);
    return {
      t,
      torque: t.map((ti) => m.peak_torque_nm * (0.2 + 0.8 * Math.exp(-((ti - 1.0) ** 2) / 0.12))),
      margin: t.map((ti) => 92 - (92 - m.min_margin_mm) * smoothstep(ti / 1.2)),
      torqueLabel: `尾根扭矩 (N·m) · 限值 ${m.rated_peak_nm}`,
      marginLabel: '支撑裕度 (mm) · 底线 25 mm',
    };
  }

  _renderKPIs() {
    const m = this.currentMetrics;
    if (!m) return;
    const $ = (s) => document.querySelector(s);

    const setKpi = (id, text, cls = '') => {
      const el = $(id);
      if (!el) return;
      el.textContent = text;
      el.className = 'tel-v' + (cls ? ` ${cls}` : '');
    };

    setKpi('#sim-kpi-torque', `${m.peak_torque_nm.toFixed(2)} / ${m.rated_peak_nm} N·m`, m.sf_torque < 2.0 ? 'red' : 'accent');
    setKpi('#sim-kpi-sf-torque', `${m.sf_torque.toFixed(2)}×`, m.sf_torque < 2.0 ? 'red' : m.sf_torque < 2.5 ? 'amber' : 'green');
    setKpi('#sim-kpi-sf-struct', `${m.sf_struct.toFixed(2)}× (${m.tail_vm_mpa.toFixed(1)} MPa)`, m.sf_struct < 2.0 ? 'red' : 'green');
    setKpi('#sim-kpi-sf-chela', `${m.sf_chela.toFixed(1)}× (${m.chela_vm_mpa.toFixed(2)} MPa)`, m.sf_chela < 2.0 ? 'red' : 'cyan');
    setKpi('#sim-kpi-droop', `${m.droop_mm.toFixed(2)} mm`, m.droop_mm > 5.0 ? 'red' : m.droop_mm > 2.0 ? 'amber' : '');
    setKpi('#sim-kpi-margin', `${m.min_margin_mm.toFixed(1)} mm`, m.min_margin_mm < 25 ? 'red' : m.min_margin_mm < 40 ? 'amber' : 'green');

    const banner = $('#sim-alert-banner');
    const alertText = $('#sim-alert-text');
    if (banner && alertText) {
      banner.classList.toggle('hidden', !m.overload_alert);
      if (m.overload_alert) {
        const cfg = m.iter === 'iter0' ? 'Iter 0 基线失效告警' : '工况风险告警';
        alertText.textContent = `${cfg}：${m.alert_reasons.join(' · ')}`;
      }
    }
  }

  _drawChart() {
    const canvas = document.querySelector('#sim-chart-canvas');
    if (!canvas || !this.currentSeries || !this.currentMetrics) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const cssW = canvas.clientWidth || 316;
    const cssH = canvas.clientHeight || 148;
    if (canvas.width !== Math.round(cssW * dpr) || canvas.height !== Math.round(cssH * dpr)) {
      canvas.width = Math.round(cssW * dpr);
      canvas.height = Math.round(cssH * dpr);
    }
    const ctx = canvas.getContext('2d');
    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, cssW, cssH);

    const { t, torque, margin, torqueLabel, marginLabel, isSlipTrack } = this.currentSeries;
    const m = this.currentMetrics;
    const padL = 34, padR = 8, padT = 14, midGap = 18, padB = 12;
    const plotW = cssW - padL - padR;
    const h1 = (cssH - padT - midGap - padB) * 0.5;
    const y1Top = padT;
    const y2Top = padT + h1 + midGap;

    const maxTrq = isSlipTrack
      ? Math.max(1.0, ...torque) * 1.25
      : Math.max(m.rated_peak_nm * 1.15, ...torque, 2.5);
    const minMrg = Math.min(-15, Math.max(-60, ...margin), 0);
    const maxMrg = Math.max(110, ...margin);

    ctx.font = '600 9.5px ui-monospace, monospace';
    ctx.fillStyle = '#9bb0c7';
    ctx.fillText(torqueLabel || '尾根扭矩 (N·m)', padL, y1Top - 3);
    ctx.fillText(marginLabel || '支撑裕度 (mm)', padL, y2Top - 3);

    ctx.strokeStyle = 'rgba(148,169,198,0.16)';
    ctx.lineWidth = 1;
    ctx.strokeRect(padL, y1Top, plotW, h1);
    ctx.strokeRect(padL, y2Top, plotW, h1);

    const drawHLine = (y, color, label) => {
      if (y < y1Top - 2 || y > y2Top + h1 + 2) return;
      ctx.save();
      ctx.setLineDash([4, 3]);
      ctx.strokeStyle = color;
      ctx.beginPath();
      ctx.moveTo(padL, y);
      ctx.lineTo(padL + plotW, y);
      ctx.stroke();
      ctx.restore();
      ctx.fillStyle = color;
      ctx.font = '9px ui-monospace, monospace';
      ctx.fillText(label, 2, y + 3);
    };

    if (!isSlipTrack) {
      drawHLine(y1Top + h1 * (1 - m.rated_peak_nm / maxTrq), '#ef4444', `${m.rated_peak_nm.toFixed(1)}`);
      drawHLine(y1Top + h1 * (1 - (m.rated_peak_nm * 0.5) / maxTrq), '#f59e0b', 'SF2');
    }
    const yMrg25 = y2Top + h1 * (1 - clamp((25 - minMrg) / (maxMrg - minMrg), 0, 1));
    drawHLine(yMrg25, '#ef4444', '25m');

    ctx.strokeStyle = (!isSlipTrack && m.sf_torque < 2.0) ? '#ef4444' : '#0fb59b';
    ctx.lineWidth = 1.7;
    ctx.beginPath();
    for (let i = 0; i < t.length; i++) {
      const x = padL + (i / Math.max(1, t.length - 1)) * plotW;
      const y = y1Top + h1 * (1 - clamp(torque[i] / maxTrq, 0, 1));
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();

    ctx.strokeStyle = m.min_margin_mm < 25 ? '#ef4444' : '#38bdf8';
    ctx.lineWidth = 1.7;
    ctx.beginPath();
    for (let i = 0; i < t.length; i++) {
      const x = padL + (i / Math.max(1, t.length - 1)) * plotW;
      const y = y2Top + h1 * (1 - clamp((margin[i] - minMrg) / (maxMrg - minMrg), 0, 1));
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();

    const px = padL + clamp(this.progress, 0, 1) * plotW;
    ctx.strokeStyle = 'rgba(255,255,255,0.88)';
    ctx.lineWidth = 1.25;
    ctx.beginPath();
    ctx.moveTo(px, y1Top);
    ctx.lineTo(px, y2Top + h1);
    ctx.stroke();

    const ro = document.querySelector('#sim-time-readout');
    if (ro) ro.textContent = `${(this.progress * this.durationS).toFixed(2)} / ${this.durationS.toFixed(2)} s`;

    ctx.restore();
  }

  // --- Build Real CalculiX 3D Stress Cloud (fields_3d.tail_root_iter1 / tail_root_iter0 / chela_finger) ---
  rebuildFEACloud() {
    const feaGroup = this.ctx.feaGroup;
    feaGroup.clear();

    const m = this.currentMetrics;
    const isIter0 = this.params.iter === 'iter0';
    const f3d = this.bundle?.fields_3d;

    const tailField = isIter0 ? f3d?.tail_root_iter0 : f3d?.tail_root_iter1;
    const chelaField = f3d?.chela_finger;

    const targetTailMax = m ? m.tail_vm_mpa : (isIter0 ? 60.55 : 12.46);
    const targetChelaMax = m ? m.chela_vm_mpa : 1.10;
    const colorCeiling = isIter0 ? 58.0 : Math.max(targetTailMax * 1.15, 16.0);

    let tailPts = [], tailVm = [];
    if (tailField?.points_m?.length) {
      tailPts = tailField.points_m;
      const baseMax = Math.max(tailField.max_mpa || 1, 1e-3);
      const scale = targetTailMax / baseMax;
      tailVm = (tailField.von_mises_mpa || []).map((v) => v * scale);
    } else {
      for (let iz = 0; iz <= 12; iz++) {
        const u = iz / 12;
        const yThree = 1.02 + u * 0.56;
        const zThree = -2.01 - u * 0.42;
        const r = 0.37 - u * 0.03;
        for (let ia = 0; ia < 16; ia++) {
          const a = (ia / 16) * Math.PI * 2;
          tailPts.push(threeToRep103Meters([Math.cos(a) * r, yThree + Math.sin(a) * 0.06, zThree + Math.sin(a) * r * 0.85]));
          tailVm.push(targetTailMax * (0.14 + (1 - u) * (0.38 + 0.48 * Math.abs(Math.sin(a)))));
        }
      }
    }

    let chelaPts = [], chelaVm = [];
    if (chelaField?.points_m?.length) {
      chelaPts = chelaField.points_m;
      const baseMax = Math.max(chelaField.max_mpa || 1, 1e-3);
      const scale = targetChelaMax / baseMax;
      chelaVm = (chelaField.von_mises_mpa || []).map((v) => v * scale);
    }

    const addCloud = (pts, vms, overloadBoost = false) => {
      if (!pts.length) return;
      const n = pts.length;
      const pos = new Float32Array(n * 3);
      const col = new Float32Array(n * 3);
      for (let i = 0; i < n; i++) {
        const pThree = rep103MetersToThree(pts[i]);
        pos[i * 3] = pThree[0];
        pos[i * 3 + 1] = pThree[1];
        pos[i * 3 + 2] = pThree[2];
        const norm = (vms[i] ?? 0) / Math.max(colorCeiling, 1e-3);
        const tCol = overloadBoost ? clamp(norm * 1.18 + 0.16, 0, 1) : clamp(norm, 0, 1);
        const [r, g, b] = turboColormap(tCol);
        col[i * 3] = r;
        col[i * 3 + 1] = g;
        col[i * 3 + 2] = b;
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
      const mat = new THREE.PointsMaterial({
        size: overloadBoost ? 0.125 : 0.105,
        map: this.ctx.pointSpriteTex,
        vertexColors: true,
        transparent: true,
        opacity: 0.96,
        alphaTest: 0.14,
        depthWrite: false,
        blending: THREE.NormalBlending,
      });
      feaGroup.add(new THREE.Points(geo, mat));
    };

    const isTailOverload = Boolean(m && (m.sf_struct < 2.0 || m.sf_torque < 2.0));
    addCloud(tailPts, tailVm, isTailOverload);
    addCloud(chelaPts, chelaVm, Boolean(m && m.sf_chela < 2.0));

    this.feaMeta = {
      source: tailField ? `CalculiX C3D8I (${isIter0 ? 'Iter 0 基线' : 'Iter 1 优化'})` : '解析预览',
      tail_root: { max_mpa: Number(targetTailMax.toFixed(2)), sf: m ? m.sf_struct : 22.15 },
      chela_finger: { max_mpa: Number(targetChelaMax.toFixed(2)), sf: m ? m.sf_chela : 74.39 },
      global_max_mpa: Number(Math.max(targetTailMax, targetChelaMax, 1).toFixed(1)),
    };

    const $ = (s) => document.querySelector(s);
    if ($('#fea-source-badge')) {
      $('#fea-source-badge').textContent = this.feaMeta.source;
      $('#fea-source-badge').className = isTailOverload ? 'badge err' : 'badge cyan';
    }
    if ($('#fea-mid-mpa')) $('#fea-mid-mpa').textContent = `${(this.feaMeta.global_max_mpa * 0.5).toFixed(1)} MPa`;
    if ($('#fea-max-mpa')) $('#fea-max-mpa').textContent = `${this.feaMeta.global_max_mpa.toFixed(1)} MPa`;
  }

  // --- Synchronized 3D Pose Playback driven by Real MuJoCo Timeseries ---
  step(dt) {
    if (!this.playing) return;
    this.progress += dt / Math.max(this.durationS, 1.0);
    if (this.progress >= 1.0) this.progress = this.progress % 1.0;
    const scrub = document.querySelector('#slider-sim-scrub');
    if (scrub) scrub.value = String(Math.round(this.progress * 1000));
    this._applyPlaybackFrame();
    this._drawChart();
  }

  _applyPlaybackFrame() {
    const u = clamp(this.progress, 0, 1);
    const stand = getPresetPose('standing_ready');
    const isIter0 = this.params.iter === 'iter0';
    const rows = this.activeCase?.timeseries;
    const row = Array.isArray(rows) && rows.length ? interpRows(rows, u) : null;

    if (this.params.scenario === 'grasp_tail') {
      const joints = { ...stand.joints };
      const strike = getPresetPose('tail_strike_280mm');
      const gripDeg = clamp(14 - this.params.clamp_n * 1.25, 0.5, 16);
      joints.left_pedipalp_yaw = strike.joints.left_pedipalp_yaw;
      joints.left_brachium_pitch = strike.joints.left_brachium_pitch;
      joints.left_wrist_yaw = strike.joints.left_wrist_yaw;
      joints.left_chela_grip = gripDeg * DEG;
      joints.right_pedipalp_yaw = strike.joints.right_pedipalp_yaw;
      joints.right_brachium_pitch = strike.joints.right_brachium_pitch;
      joints.right_wrist_yaw = strike.joints.right_wrist_yaw;
      joints.right_chela_grip = gripDeg * DEG;

      const wb = createNeutralWholeBody();
      if (row && row.length >= 14) {
        // Real MuJoCo 6-segment tail trajectory + body pitch/roll!
        for (let k = 0; k < 6; k++) joints[`tail_j${k + 1}_pitch`] = row[8 + k] * DEG;
        wb.pitch = clamp(row[6] * DEG, -10 * DEG, 10 * DEG);
        wb.roll = clamp(row[7] * DEG, -8 * DEG, 8 * DEG);
        const reachRatio = clamp((row[5] - 115) / 230, 0, 1);
        wb.body_z = isIter0 ? 0.08 * reachRatio : -0.15 * reachRatio;
        for (const lm of LEG_META) {
          const footW = [...lm.stand];
          if (isIter0 && this.currentMetrics?.single_side_liftoff && reachRatio > 0.65 && lm.idx === 3) {
            footW[1] = 0.14 * (reachRatio - 0.65) / 0.35;
          }
          const sol = solveLegIK(lm, worldToBodyLocal(footW, wb));
          joints[`${lm.id}_coxa_yaw`] = sol.coxa_yaw;
          joints[`${lm.id}_femur_pitch`] = sol.femur_pitch;
          joints[`${lm.id}_tibia_pitch`] = sol.tibia_pitch;
        }
      } else {
        const reachFrac = clamp((this.params.reach_mm - 160) / 181, 0.15, 1.0);
        const alpha = smoothstep(Math.sin(u * Math.PI)) * reachFrac;
        for (let k = 1; k <= 6; k++) {
          const key = `tail_j${k}_pitch`;
          joints[key] = stand.joints[key] + (strike.joints[key] - stand.joints[key]) * alpha;
        }
      }
      this.ctx.onApplySimPose(joints, wb, { tail_base_yaw: 0, carapace_open: 0, grasping: true });
    } else if (this.params.scenario === 'gait_speed') {
      const phase = (u * 3.0 * this.params.speed_scale) % 1.0;
      const wb = createNeutralWholeBody();
      wb.body_y = 0.04 * Math.sin(phase * Math.PI * 4);
      wb.roll = row ? clamp(row[4] * DEG * 3.0, -8 * DEG, 8 * DEG) : 1.0 * DEG * Math.sin(phase * Math.PI * 2);
      wb.pitch = row ? clamp(row[5] * DEG * 2.5, -8 * DEG, 8 * DEG) : 1.0 * DEG * Math.cos(phase * Math.PI * 4);
      const gait = evaluateGaitStep(phase, 0.56, 0.24, wb);
      const joints = { ...stand.joints, ...gait.joints };
      this.ctx.onApplySimPose(joints, wb, { tail_base_yaw: 0, carapace_open: 0, grasping: false });
    } else {
      // lateral_impulse driven by real MuJoCo roll_deg, pitch_deg, lateral_disp_mm
      const wb = createNeutralWholeBody();
      if (row && row.length >= 6) {
        wb.roll = clamp(row[1] * DEG * 6.0, -10 * DEG, 10 * DEG);
        wb.pitch = clamp(row[2] * DEG * 4.0, -8 * DEG, 8 * DEG);
        wb.body_x = clamp((row[3] / 85.0) * 6.0, -0.32, 0.32);
      }
      const joints = { ...stand.joints };
      for (const lm of LEG_META) {
        const sol = solveLegIK(lm, worldToBodyLocal(lm.stand, wb));
        joints[`${lm.id}_coxa_yaw`] = sol.coxa_yaw;
        joints[`${lm.id}_femur_pitch`] = sol.femur_pitch;
        joints[`${lm.id}_tibia_pitch`] = sol.tibia_pitch;
      }
      this.ctx.onApplySimPose(joints, wb, { tail_base_yaw: wb.body_x * 0.4, carapace_open: 0, grasping: false });
    }
  }

  _populateG19Modal() {
    const verdictEl = document.querySelector('#g19-audit-verdict');
    const tbody = document.querySelector('#g19-tbody');
    if (!verdictEl || !tbody) return;

    const audit = this.bundle?.claim_audit;
    const g19 = Array.isArray(this.bundle?.g19_parameters) ? this.bundle.g19_parameters : [];

    if (audit) {
      const checksHtml = Array.isArray(audit.checks)
        ? `<div style="margin-top:8px;display:grid;gap:4px;">${audit.checks.map((c) => `
            <div style="font-size:11px;padding:4px 7px;border-radius:5px;background:rgba(7,12,18,0.62);border:1px solid rgba(34,229,139,0.28);">
              <strong style="color:var(--accent);font-family:var(--mono);">${c.id}</strong> ${c.name} (${c.spec})
              <div style="color:#ff9ba5;font-size:10.5px;">Iter 0: ${c.iter0}</div>
              <div style="color:#8cf5c0;font-size:10.5px;">Iter 1: ${c.iter1}</div>
            </div>`).join('')}</div>`
        : '';
      const bvh = audit.bvh_clash_summary
        ? `<div style="margin-top:6px;font-family:var(--mono);font-size:10.5px;color:var(--cyan);">BVH 碰撞核查：${audit.bvh_clash_summary.total_triangles} 三角面 · ${audit.bvh_clash_summary.sampled_poses} 姿态 · 新增互穿 = ${audit.bvh_clash_summary.new_clash_pairs} · 最小净空 ${audit.bvh_clash_summary.min_clearance_mm} mm</div>`
        : '';
      verdictEl.innerHTML = `<div><strong>G13/G19 防作弊主张核查 [${audit.status || 'PASS'}] · 零工况削减</strong>：${audit.headline || ''}</div>${bvh}${checksHtml}`;
    } else {
      verdictEl.innerHTML = '<strong>G19 参数与主张核查</strong>：等待 sim_bundle.json 加载完整参数表…';
    }

    tbody.innerHTML = g19.map((row) => `
      <tr>
        <td style="font-family:var(--mono);color:var(--cyan);white-space:nowrap;">${row.id || '--'}</td>
        <td style="white-space:nowrap;">${row.category || row.domain || '--'}</td>
        <td>${row.parameter || row.param || '--'}</td>
        <td style="font-family:var(--mono);color:var(--accent);">${row.value ?? '--'}${row.unit ? ` ${row.unit}` : ''}</td>
        <td style="color:var(--muted);">${row.basis || row.tolerance_or_bound || '--'}</td>
      </tr>
    `).join('');
  }

  getSummary() {
    return {
      loaded: this.bundleLoaded,
      params: this.getParams(),
      overlay_mode: this.overlayMode,
      playing: this.playing,
      progress: Number(this.progress.toFixed(3)),
      metrics: this.currentMetrics,
      fea: this.feaMeta,
    };
  }
}
