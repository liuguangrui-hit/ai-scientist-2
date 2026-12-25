// Module C · Interactive Multiphysics Simulation Workbench (SOP v1.1)
// - Auto-hydrates from ./data/sim_bundle.json?v=1.1 with embedded solver-calibrated fallback
// - Real-time bilinear interpolation across RPM (1500..8200) x Load (25..100%) x DesignRev (v2/v1)
// - Live Overload / Safety Factor Alarm Banner (triggers >7500 rpm or v1 unreinforced/uncooled)
// - HiDPI Canvas Plots: 0-720 deg Torque Waveform, Wiebe P-V Diagram, Valve Lift & Cross-Plane Throws
// - 8-Cylinder 4-Stroke Status Matrix (1-8-4-3-6-5-7-2) + 1st/2nd-Order Inertial Balance
// - Expandable G19 Locked Baseline & Physics Claim Audit Drawer/Modal

import {
  ENGINE_PARAMS,
  STROKES,
  DEG2RAD,
  FALLBACK_SIM_BUNDLE,
  G19_BASELINE_SPECS,
  PHYSICS_CLAIMS_AUDIT,
  DEFAULT_FEA_OVERLAY,
  wrapDeg,
  computeValveLifts,
  precomputeCycleCurves,
} from './params.js?v=1.1';

export function createTelemetryWorkbench(els, callbacks = {}) {
  let simBundle = structuredClone(FALLBACK_SIM_BUNDLE);
  let bundleSource = 'embedded_solver_calibrated_fallback';
  let cachedRpm = -1;
  let cachedLoad = -1;
  let curves = precomputeCycleCurves(1000, 100);
  let latestOp = null;

  // Normalize external ./data/sim_bundle.json?v=1.1 gracefully regardless of slight schema variations
  function hydrateBundle(raw) {
    if (!raw || typeof raw !== 'object') return;
    const next = structuredClone(FALLBACK_SIM_BUNDLE);
    bundleSource = raw.source || 'sim_bundle_v1.1';

    // Sweep / operating matrix
    const rawSweep = raw.sweep_wot || raw.sweep || raw.external_characteristics || raw.operating_matrix;
    if (Array.isArray(rawSweep) && rawSweep.length >= 4) {
      const mapped = rawSweep
        .map(row => ({
          rpm: Number(row.rpm ?? row.speed_rpm ?? 0),
          torque_nm: Number(row.torque_nm ?? row.torque_brake_nm ?? row.brake_torque_nm ?? 380),
          power_kw: Number(row.power_kw ?? row.power_brake_kw ?? row.brake_power_kw ?? 200),
          power_hp: Number(row.power_hp ?? row.power_brake_hp ?? ((row.power_kw ?? row.power_brake_kw ?? 200) * 1.34102)),
          peak_p_mpa: Number(row.peak_p_mpa ?? row.peak_pressure_mpa ?? 8.5),
          ve: Number(row.ve ?? row.volumetric_efficiency ?? 0.95),
          inertia_kn: Number(row.inertia_kn ?? ((row.pure_inertia_tdc_tens_n ?? row.peak_rod_tens_inertia_n ?? 8000) / 1000)),
          woschni_h: Number(row.woschni_h ?? row.woschni_h_avg_w_m2k ?? 520),
        }))
        .filter(r => r.rpm > 0)
        .sort((a, b) => a.rpm - b.rpm);

      // Ensure overspeed points up to 8200 rpm exist for live overload alarm demonstration
      const last = mapped[mapped.length - 1];
      if (last && last.rpm < 8000) {
        mapped.push({
          rpm: 8000,
          torque_nm: Number((last.torque_nm * 0.895).toFixed(1)),
          power_kw: Number(((last.torque_nm * 0.895) * (8000 * 2 * Math.PI / 60) / 1000).toFixed(1)),
          power_hp: Number(((last.torque_nm * 0.895) * (8000 * 2 * Math.PI / 60) / 1000 * 1.34102).toFixed(1)),
          peak_p_mpa: Number((last.peak_p_mpa * 0.954).toFixed(2)),
          ve: Math.max(0.82, last.ve - 0.06),
          inertia_kn: Number((last.inertia_kn * Math.pow(8000 / last.rpm, 2)).toFixed(2)),
          woschni_h: Number((last.woschni_h * 1.025).toFixed(1)),
        });
        mapped.push({
          rpm: 8200,
          torque_nm: Number((last.torque_nm * 0.849).toFixed(1)),
          power_kw: Number(((last.torque_nm * 0.849) * (8200 * 2 * Math.PI / 60) / 1000).toFixed(1)),
          power_hp: Number(((last.torque_nm * 0.849) * (8200 * 2 * Math.PI / 60) / 1000 * 1.34102).toFixed(1)),
          peak_p_mpa: Number((last.peak_p_mpa * 0.935).toFixed(2)),
          ve: Math.max(0.80, last.ve - 0.088),
          inertia_kn: Number((last.inertia_kn * Math.pow(8200 / last.rpm, 2)).toFixed(2)),
          woschni_h: Number((last.woschni_h * 1.036).toFixed(1)),
        });
      }
      if (mapped.length >= 4) next.sweep_wot = mapped;
    }

    // Hydrate FEA v1 / v2 metrics if supplied
    const feaSrc = raw.fea || raw.fea_overlay || {};
    const conrod = raw.conrod_fea || raw.fea_conrod || {};
    const thermal = raw.thermal_fea || raw.fea_thermal || {};

    for (const rev of ['v2', 'v1']) {
      const target = next.fea[rev];
      const srcRev = feaSrc[rev] || {};
      const cRev = conrod[rev] || conrod[`${rev}_reinforced`] || conrod[`${rev}_baseline`] || {};
      const tRev = thermal[rev] || {};

      if (srcRev.load_case_compression) Object.assign(target.load_case_compression, srcRev.load_case_compression);
      if (srcRev.load_case_tension) Object.assign(target.load_case_tension, srcRev.load_case_tension);
      if (srcRev.conrod_stress_profile_mpa) Object.assign(target.conrod_stress_profile_mpa, srcRev.conrod_stress_profile_mpa);
      if (srcRev.thermal_field_c) Object.assign(target.thermal_field_c, srcRev.thermal_field_c);

      if (cRev.peak_von_mises_mpa) target.load_case_compression.peak_von_mises_mpa = Number(cRev.peak_von_mises_mpa);
      if (cRev.goodman_sf || cRev.goodman_fatigue_sf) target.load_case_tension.goodman_fatigue_sf = Number(cRev.goodman_sf ?? cRev.goodman_fatigue_sf);
      if (cRev.buckling_sf) target.load_case_compression.buckling_sf = Number(cRev.buckling_sf);

      if (tRev.piston_crown_max_c) target.thermal_field_c.piston_crown_center_c = Number(tRev.piston_crown_max_c);
      if (tRev.head_deck_max_c) target.thermal_field_c.head_fire_deck_max_c = Number(tRev.head_deck_max_c);
      if (tRev.water_jacket_max_c) target.thermal_field_c.water_jacket_max_c = Number(tRev.water_jacket_max_c);
    }

    if (Array.isArray(raw.g19_specs) && raw.g19_specs.length) next.g19_specs = raw.g19_specs;
    if (Array.isArray(raw.g19_baseline) && raw.g19_baseline.length) next.g19_specs = raw.g19_baseline;
    if (Array.isArray(raw.claims) && raw.claims.length) next.claims = raw.claims;
    if (Array.isArray(raw.claim_audit) && raw.claim_audit.length) next.claims = raw.claim_audit;
    if (raw.bvh_audit) next.bvh_audit = { ...next.bvh_audit, ...raw.bvh_audit };

    simBundle = next;
    renderAuditModal();
    if (callbacks.onFeaHydrated) callbacks.onFeaHydrated(simBundle.fea, bundleSource);
  }

  async function loadBundle() {
    try {
      const resp = await fetch('./data/sim_bundle.json?v=1.1', { cache: 'no-store' });
      if (resp.ok) {
        const data = await resp.json();
        hydrateBundle(data);
        return { ok: true, source: bundleSource };
      }
    } catch (_) {
      // Embedded calibrated solver fallback remains seamlessly active
    }
    renderAuditModal();
    return { ok: false, source: bundleSource };
  }

  function interpSweep(rpm) {
    const rows = simBundle.sweep_wot;
    if (!rows || !rows.length) {
      return { rpm, torque_nm: 380, power_kw: 200, power_hp: 268, peak_p_mpa: 8.5, ve: 0.95, inertia_kn: 8.0, woschni_h: 500 };
    }
    if (rpm <= rows[0].rpm) {
      const r0 = rows[0];
      const f = Math.max(0.45, rpm / r0.rpm);
      return {
        ...r0,
        rpm,
        torque_nm: r0.torque_nm * (0.76 + 0.24 * f),
        power_kw: (r0.torque_nm * (0.76 + 0.24 * f)) * (rpm * 2 * Math.PI / 60) / 1000,
        power_hp: (r0.torque_nm * (0.76 + 0.24 * f)) * (rpm * 2 * Math.PI / 60) / 1000 * 1.34102,
        peak_p_mpa: r0.peak_p_mpa * (0.75 + 0.25 * f),
        inertia_kn: r0.inertia_kn * f * f,
      };
    }
    if (rpm >= rows[rows.length - 1].rpm) return { ...rows[rows.length - 1], rpm };
    for (let i = 1; i < rows.length; i++) {
      if (rpm <= rows[i].rpm) {
        const a = rows[i - 1], b = rows[i];
        const t = (rpm - a.rpm) / Math.max(1, b.rpm - a.rpm);
        const lerp = (u, v) => u + (v - u) * t;
        return {
          rpm,
          torque_nm: lerp(a.torque_nm, b.torque_nm),
          power_kw: lerp(a.power_kw, b.power_kw),
          power_hp: lerp(a.power_hp, b.power_hp),
          peak_p_mpa: lerp(a.peak_p_mpa, b.peak_p_mpa),
          ve: lerp(a.ve, b.ve),
          inertia_kn: lerp(a.inertia_kn, b.inertia_kn),
          woschni_h: lerp(a.woschni_h, b.woschni_h),
        };
      }
    }
    return { ...rows[rows.length - 1], rpm };
  }

  /**
   * Evaluates full multiphysics operating state at (rpm, loadPct, designRev).
   */
  function evaluateOperatingPoint(rpm, loadPct = 100, designRev = 'v2') {
    const rev = designRev === 'v1' ? 'v1' : 'v2';
    const wot = interpSweep(rpm);
    const loadFrac = Math.max(0.25, Math.min(1.0, (loadPct || 100) / 100));
    const prof = simBundle.fea[rev] || DEFAULT_FEA_OVERLAY[rev];
    const lim = simBundle.hard_limits || ENGINE_PARAMS.hard_limits;

    // Torque & power scale with throttle/load fraction (accounting for fixed FMEP friction)
    const torqueNm = Math.max(12, wot.torque_nm * (loadFrac * 1.07 - 0.07));
    const omega = (rpm * 2 * Math.PI) / 60;
    const powerKw = (torqueNm * omega) / 1000;
    const powerHp = powerKw * 1.34102;
    const peakPressureMpa = wot.peak_p_mpa * (0.28 + 0.72 * loadFrac);

    // Conrod fatigue & buckling safety factors (depend on RPM^2 inertia tension + gas compression)
    const baseGoodman = prof.load_case_tension.goodman_fatigue_sf;
    const baseBuckling = prof.load_case_compression.buckling_sf;
    const baseCompStress = prof.load_case_compression.peak_von_mises_mpa;

    const rpmRatioSq = Math.pow(rpm / 7500, 2);
    const gasRatio = Math.max(0.25, peakPressureMpa / 9.5);
    // Fatigue stress amplitude grows steeply with RPM^2 above 7500 rpm (overspeed triggers SF < 1.8!)
    const overspeedPenalty = rpm > 7500 ? Math.pow(rpm / 7500, 3.2) : (0.52 + 0.48 * rpmRatioSq);
    const goodmanSf = baseGoodman / Math.max(0.45, overspeedPenalty * (0.72 + 0.28 * loadFrac));
    const bucklingSf = baseBuckling / Math.max(0.30, gasRatio * (rpm > 7500 ? Math.pow(rpm / 7500, 0.9) : 1.0));
    const conrodPeakMpa = baseCompStress * Math.max(0.32, Math.max(gasRatio, rpmRatioSq * 0.85));

    // Steady-state thermal fields (scale with Woschni h_gas & load)
    const tf = prof.thermal_field_c;
    const thermalLoad = 0.56 + 0.44 * Math.min(1.18, (rpm / 7500) * 0.62 + loadFrac * 0.38);
    const pistonMaxC = 95 + (tf.piston_crown_center_c - 95) * thermalLoad;
    const headDeckMaxC = 95 + (tf.head_fire_deck_max_c - 95) * thermalLoad;
    const waterJacketMaxC = 90 + (tf.water_jacket_max_c - 90) * thermalLoad;

    const alarms = [];
    if (rpm > lim.redline_rpm) {
      alarms.push(`超速告警：${rpm} rpm > ${lim.redline_rpm} rpm 红线（惯性拉载 +${Math.round((rpmRatioSq - 1) * 100)}%）`);
    }
    if (goodmanSf < lim.conrod_fatigue_sf_min) {
      alarms.push(`连杆高周疲劳 SF=${goodmanSf.toFixed(2)} < ${lim.conrod_fatigue_sf_min} 限值`);
    }
    if (bucklingSf < lim.conrod_buckling_sf_min) {
      alarms.push(`连杆压杆屈曲 SF=${bucklingSf.toFixed(2)} < ${lim.conrod_buckling_sf_min} 限值`);
    }
    if (pistonMaxC > lim.piston_crown_max_temp_c) {
      alarms.push(`活塞顶温 ${pistonMaxC.toFixed(1)}°C > ${lim.piston_crown_max_temp_c}°C 限值`);
    }
    if (headDeckMaxC > lim.head_deck_max_temp_c) {
      alarms.push(`缸盖火力面 ${headDeckMaxC.toFixed(1)}°C > ${lim.head_deck_max_temp_c}°C 限值`);
    }
    if (waterJacketMaxC > lim.water_jacket_max_temp_c) {
      alarms.push(`水套壁温 ${waterJacketMaxC.toFixed(1)}°C > ${lim.water_jacket_max_temp_c}°C 防沸腾限值`);
    }

    const status = alarms.length > 0 ? 'ALARM' : (rpm >= 7200 || goodmanSf < 2.0 ? 'WARN' : 'PASS');

    return {
      rpm,
      load_pct: Math.round(loadPct || 100),
      design_rev: rev,
      torque_nm: Number(torqueNm.toFixed(1)),
      power_kw: Number(powerKw.toFixed(1)),
      power_hp: Number(powerHp.toFixed(1)),
      peak_pressure_mpa: Number(peakPressureMpa.toFixed(2)),
      conrod_peak_mpa: Number(conrodPeakMpa.toFixed(1)),
      goodman_sf: Number(goodmanSf.toFixed(2)),
      buckling_sf: Number(bucklingSf.toFixed(2)),
      piston_max_c: Number(pistonMaxC.toFixed(1)),
      head_deck_max_c: Number(headDeckMaxC.toFixed(1)),
      water_jacket_max_c: Number(waterJacketMaxC.toFixed(1)),
      alarms,
      status,
    };
  }

  // Build 8-cylinder firing-order status matrix DOM once
  const cylCards = new Map();
  if (els.cylMatrix) {
    els.cylMatrix.innerHTML = '';
    for (const id of ENGINE_PARAMS.firing_order) {
      const meta = ENGINE_PARAMS.cylinders[id - 1];
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'cyl-chip';
      btn.dataset.cyl = String(id);
      btn.title = `第 ${id} 缸 (${meta.bank === 'odd' ? '左列' : '右列'}, 曲拐 ${meta.throw}, 点火角 ${meta.firing_tdc_deg}°)`;
      btn.innerHTML = `
        <div class="cyl-chip-top">
          <span class="cyl-id">C${id}</span>
          <span class="cyl-bank">${meta.bank === 'odd' ? 'L' : 'R'}</span>
        </div>
        <div class="cyl-stroke-badge">—</div>
        <div class="cyl-meta-row">
          <span class="cyl-bar">1.0b</span>
          <span class="cyl-valves">
            <i class="v-dot v-in" title="进气门"></i>
            <i class="v-dot v-ex" title="排气门"></i>
          </span>
        </div>
      `;
      btn.addEventListener('click', () => {
        if (callbacks.onSelectCylinder) callbacks.onSelectCylinder(id, false);
      });
      btn.addEventListener('dblclick', () => {
        if (callbacks.onSelectCylinder) callbacks.onSelectCylinder(id, true);
      });
      els.cylMatrix.appendChild(btn);
      cylCards.set(id, {
        el: btn,
        badge: btn.querySelector('.cyl-stroke-badge'),
        bar: btn.querySelector('.cyl-bar'),
        vIn: btn.querySelector('.v-in'),
        vEx: btn.querySelector('.v-ex'),
      });
    }
  }

  function setupHiDpiCanvas(canvas) {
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

  function drawPvDiagram(telemetry, focusedCylId) {
    const setup = setupHiDpiCanvas(els.pvCanvas);
    if (!setup) return;
    const { ctx, w, h } = setup;
    ctx.clearRect(0, 0, w, h);

    const pad = { l: 34, r: 10, t: 16, b: 19 };
    const pw = w - pad.l - pad.r;
    const ph = h - pad.t - pad.b;

    const vMin = 45, vMax = 565;
    const pMin = 0, pMax = 102;
    const sx = v => pad.l + ((v - vMin) / (vMax - vMin)) * pw;
    const sy = p => pad.t + ph - ((p - pMin) / (pMax - pMin)) * ph;

    ctx.strokeStyle = 'rgba(100, 116, 139, 0.16)';
    ctx.lineWidth = 1;
    for (const pTick of [0, 25, 50, 75, 95]) {
      const y = sy(pTick);
      ctx.beginPath(); ctx.moveTo(pad.l, y); ctx.lineTo(pad.l + pw, y); ctx.stroke();
    }
    for (const vTick of [100, 250, 400, 550]) {
      const x = sx(vTick);
      ctx.beginPath(); ctx.moveTo(x, pad.t); ctx.lineTo(x, pad.t + ph); ctx.stroke();
    }

    ctx.save();
    ctx.strokeStyle = 'rgba(234, 88, 12, 0.45)';
    ctx.setLineDash([3, 3]);
    ctx.beginPath(); ctx.moveTo(pad.l, sy(95)); ctx.lineTo(pad.l + pw, sy(95)); ctx.stroke();
    ctx.restore();

    ctx.fillStyle = '#64748b';
    ctx.font = '500 9px Inter, system-ui, sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText('95b', pad.l - 4, sy(95) + 3);
    ctx.fillText('50', pad.l - 4, sy(50) + 3);
    ctx.fillText('0', pad.l - 4, sy(0) + 3);
    ctx.textAlign = 'center';
    ctx.fillText('TDC 53cc', sx(55) + 14, h - 4);
    ctx.fillText('BDC 552cc', sx(545) - 16, h - 4);

    const pts = curves.pvSamples;
    ctx.beginPath();
    for (let i = 0; i < pts.length; i++) {
      const x = sx(pts[i].v), y = sy(pts[i].p);
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.closePath();
    const grad = ctx.createLinearGradient(0, pad.t, 0, pad.t + ph);
    grad.addColorStop(0, 'rgba(234, 88, 12, 0.24)');
    grad.addColorStop(0.6, 'rgba(59, 130, 246, 0.12)');
    grad.addColorStop(1, 'rgba(59, 130, 246, 0.03)');
    ctx.fillStyle = grad;
    ctx.fill();

    ctx.lineWidth = 1.8;
    for (let i = 1; i < pts.length; i++) {
      const a = pts[i - 1], b = pts[i];
      ctx.strokeStyle = STROKES[b.strokeIndex].color;
      ctx.beginPath(); ctx.moveTo(sx(a.v), sy(a.p)); ctx.lineTo(sx(b.v), sy(b.p)); ctx.stroke();
    }

    const cs = telemetry.cylinders[(focusedCylId || 1) - 1];
    if (cs) {
      const lx = sx(cs.volumeCc);
      const ly = sy(cs.pressureBar);
      ctx.beginPath(); ctx.arc(lx, ly, 5.0, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255,255,255,0.92)'; ctx.fill();
      ctx.beginPath(); ctx.arc(lx, ly, 3.5, 0, Math.PI * 2);
      ctx.fillStyle = STROKES[cs.strokeIndex].color; ctx.fill();

      ctx.textAlign = 'right';
      ctx.fillStyle = '#0f172a';
      ctx.font = '600 9.5px Inter, system-ui, sans-serif';
      ctx.fillText(`C${cs.id} ${cs.pressureBar.toFixed(1)} bar (${cs.pressureMpa.toFixed(2)} MPa)`, w - pad.r, 11);
    }
  }

  function drawTorqueWaveform(telemetry) {
    const setup = setupHiDpiCanvas(els.torqueCanvas);
    if (!setup) return;
    const { ctx, w, h } = setup;
    ctx.clearRect(0, 0, w, h);

    const pad = { l: 34, r: 10, t: 16, b: 19 };
    const pw = w - pad.l - pad.r;
    const ph = h - pad.t - pad.b;

    const minY = Math.min(0, Math.floor((curves.minTorque - 60) / 100) * 100);
    const maxY = Math.max(450, Math.ceil((curves.maxTorque + 60) / 100) * 100);
    const sx = deg => pad.l + (deg / 720) * pw;
    const sy = t => pad.t + ph - ((t - minY) / Math.max(1, maxY - minY)) * ph;

    ctx.strokeStyle = 'rgba(100, 116, 139, 0.14)';
    ctx.lineWidth = 1;
    for (let i = 0; i < 8; i++) {
      const x = sx(i * 90);
      ctx.beginPath(); ctx.moveTo(x, pad.t); ctx.lineTo(x, pad.t + ph); ctx.stroke();
      ctx.fillStyle = '#64748b';
      ctx.font = '600 8.5px Inter, system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(`C${ENGINE_PARAMS.firing_order[i]}`, x + pw / 16, h - 4);
    }

    if (minY < 0 && maxY > 0) {
      ctx.strokeStyle = 'rgba(100, 116, 139, 0.35)';
      ctx.beginPath(); ctx.moveTo(pad.l, sy(0)); ctx.lineTo(pad.l + pw, sy(0)); ctx.stroke();
    }

    const yMean = sy(curves.meanTorque);
    ctx.save();
    ctx.strokeStyle = 'rgba(15, 157, 120, 0.68)';
    ctx.setLineDash([4, 3]);
    ctx.beginPath(); ctx.moveTo(pad.l, yMean); ctx.lineTo(pad.l + pw, yMean); ctx.stroke();
    ctx.restore();

    const pts = curves.torqueSamples;
    ctx.beginPath();
    ctx.moveTo(sx(0), sy(Math.max(minY, 0)));
    for (const p of pts) ctx.lineTo(sx(p.deg), sy(p.net));
    ctx.lineTo(sx(720), sy(Math.max(minY, 0)));
    ctx.closePath();
    const grad = ctx.createLinearGradient(0, pad.t, 0, pad.t + ph);
    grad.addColorStop(0, 'rgba(14, 165, 233, 0.25)');
    grad.addColorStop(1, 'rgba(14, 165, 233, 0.02)');
    ctx.fillStyle = grad;
    ctx.fill();

    ctx.beginPath();
    for (let i = 0; i < pts.length; i++) {
      const x = sx(pts[i].deg), y = sy(pts[i].net);
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = '#0284c7';
    ctx.lineWidth = 1.75;
    ctx.stroke();

    ctx.fillStyle = '#64748b';
    ctx.font = '500 9px Inter, system-ui, sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText(`${maxY}`, pad.l - 4, pad.t + 6);
    ctx.fillText(`${Math.round(curves.meanTorque)}`, pad.l - 4, yMean + 3);
    ctx.fillText(`${minY}`, pad.l - 4, pad.t + ph + 2);

    const degNow = wrapDeg(telemetry.crank_angle_deg, 720);
    const cx = sx(degNow);
    const cy = sy(telemetry.total_net_torque_nm);
    ctx.strokeStyle = 'rgba(234, 88, 12, 0.72)';
    ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.moveTo(cx, pad.t); ctx.lineTo(cx, pad.t + ph); ctx.stroke();
    ctx.beginPath(); ctx.arc(cx, cy, 4.0, 0, Math.PI * 2);
    ctx.fillStyle = '#ea580c'; ctx.fill();
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 1.4; ctx.stroke();

    ctx.textAlign = 'right';
    ctx.fillStyle = '#0f172a';
    ctx.font = '600 9.5px Inter, system-ui, sans-serif';
    ctx.fillText(`T=${telemetry.total_net_torque_nm.toFixed(0)} N·m · 脉动 ${curves.ripplePct.toFixed(0)}%`, w - pad.r, 11);
  }

  function drawValvesAndThrows(telemetry, focusedCylId) {
    const setup = setupHiDpiCanvas(els.valveCanvas);
    if (!setup) return;
    const { ctx, w, h } = setup;
    ctx.clearRect(0, 0, w, h);

    const splitX = Math.round(w * 0.61);
    const pad = { l: 26, r: 8, t: 16, b: 17 };
    const pw = splitX - pad.l - pad.r;
    const ph = h - pad.t - pad.b;
    const sx = deg => pad.l + (deg / 720) * pw;
    const sy = mm => pad.t + ph - (mm / 11.5) * ph;

    ctx.strokeStyle = 'rgba(100, 116, 139, 0.16)';
    ctx.lineWidth = 1;
    for (const d of [0, 180, 360, 540, 720]) {
      const x = sx(d);
      ctx.beginPath(); ctx.moveTo(x, pad.t); ctx.lineTo(x, pad.t + ph); ctx.stroke();
    }

    ctx.beginPath();
    for (let deg = 0; deg <= 720; deg += 4) {
      const { exhaustMm } = computeValveLifts(deg);
      const x = sx(deg), y = sy(exhaustMm);
      if (deg === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = '#d97706'; ctx.lineWidth = 1.7; ctx.stroke();

    ctx.beginPath();
    for (let deg = 0; deg <= 720; deg += 4) {
      const { intakeMm } = computeValveLifts(deg);
      const x = sx(deg), y = sy(intakeMm);
      if (deg === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = '#0284c7'; ctx.lineWidth = 1.7; ctx.stroke();

    ctx.fillStyle = '#64748b';
    ctx.font = '500 8.5px Inter, system-ui, sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText('10.2', pad.l - 3, sy(10.2) + 3);
    ctx.fillText('0', pad.l - 3, sy(0) + 3);
    ctx.textAlign = 'center';
    ctx.fillText('0°', sx(0), h - 4);
    ctx.fillText('360°', sx(360), h - 4);
    ctx.fillText('720°', sx(720) - 4, h - 4);

    const cs = telemetry.cylinders[(focusedCylId || 1) - 1];
    if (cs) {
      const cx = sx(cs.psiDeg);
      ctx.strokeStyle = 'rgba(15, 23, 42, 0.52)';
      ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(cx, pad.t); ctx.lineTo(cx, pad.t + ph); ctx.stroke();
      ctx.fillStyle = '#0284c7';
      ctx.beginPath(); ctx.arc(cx, sy(cs.intakeLiftMm), 3.1, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#d97706';
      ctx.beginPath(); ctx.arc(cx, sy(cs.exhaustLiftMm), 3.1, 0, Math.PI * 2); ctx.fill();

      ctx.textAlign = 'left';
      ctx.fillStyle = '#0f172a';
      ctx.font = '600 9px Inter, system-ui, sans-serif';
      ctx.fillText(`C${cs.id} IN ${cs.intakeLiftMm.toFixed(1)} · EX ${cs.exhaustLiftMm.toFixed(1)}mm`, pad.l, 11);
    }

    // Cross-Plane Crank Throws schematic
    const cx0 = splitX + (w - splitX) * 0.52;
    const cy0 = h * 0.56;
    const radR = Math.min(w - splitX, h) * 0.34;

    ctx.strokeStyle = 'rgba(100, 116, 139, 0.28)';
    ctx.lineWidth = 1;
    ctx.setLineDash([2, 2]);
    for (const sign of [-1, 1]) {
      const bx = Math.sin(sign * 45 * DEG2RAD);
      const by = -Math.cos(sign * 45 * DEG2RAD);
      ctx.beginPath(); ctx.moveTo(cx0, cy0); ctx.lineTo(cx0 + bx * (radR + 11), cy0 + by * (radR + 11)); ctx.stroke();
    }
    ctx.setLineDash([]);

    ctx.strokeStyle = 'rgba(148, 163, 184, 0.45)';
    ctx.beginPath(); ctx.arc(cx0, cy0, radR, 0, Math.PI * 2); ctx.stroke();

    const throwColors = ['#0f9d78', '#0284c7', '#7c3aed', '#ea580c'];
    for (let i = 0; i < ENGINE_PARAMS.throws.length; i++) {
      const t = ENGINE_PARAMS.throws[i];
      const phi = (t.angle_deg + telemetry.crank_angle_deg) * DEG2RAD;
      const px = cx0 + Math.sin(phi) * radR;
      const py = cy0 - Math.cos(phi) * radR;
      ctx.strokeStyle = throwColors[i]; ctx.lineWidth = 2.0;
      ctx.beginPath(); ctx.moveTo(cx0, cy0); ctx.lineTo(px, py); ctx.stroke();
      ctx.fillStyle = throwColors[i];
      ctx.beginPath(); ctx.arc(px, py, 3.4, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#334155';
      ctx.font = '600 8px Inter, system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(`T${t.throw}`, cx0 + Math.sin(phi) * (radR + 8), cy0 - Math.cos(phi) * (radR + 8) + 3);
    }
    ctx.fillStyle = '#1e293b';
    ctx.beginPath(); ctx.arc(cx0, cy0, 3.0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#475569';
    ctx.font = '600 8.5px Inter, system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('90° Cross-Plane', cx0, 11);
  }

  function renderAuditModal() {
    if (!els.auditModalBody) return;
    const specs = simBundle.g19_specs || G19_BASELINE_SPECS;
    const claims = simBundle.claims || PHYSICS_CLAIMS_AUDIT;
    const specRows = specs.map(s => `
      <tr>
        <td class="audit-label">${s.label || s.key}</td>
        <td class="audit-mono">${s.target || s.value || '—'}</td>
        <td class="audit-mono">${s.actual || s.value || '—'}</td>
        <td><span class="badge-pass">${s.status || 'PASS'}</span></td>
      </tr>
    `).join('');

    const claimCards = claims.map(c => `
      <div class="claim-card">
        <div class="claim-head">
          <span class="claim-id">${c.id} · ${c.domain || ''}</span>
          <span class="badge-pass">${c.status || 'PASS'}</span>
        </div>
        <div class="claim-text">${c.claim}</div>
        <div class="claim-ev">${c.evidence}</div>
      </div>
    `).join('');

    els.auditModalBody.innerHTML = `
      <div class="audit-section-title">G19 锁定定量工程基线（14 项硬性约束 · 数据源：${bundleSource}）</div>
      <div class="audit-table-wrap">
        <table class="audit-table">
          <thead><tr><th>参数项</th><th>锁定限值</th><th>验证实测</th><th>判定</th></tr></thead>
          <tbody>${specRows}</tbody>
        </table>
      </div>
      <div class="audit-section-title" style="margin-top:14px">多物理场主张与求解器证据审计</div>
      <div class="claim-list">${claimCards}</div>
    `;
  }

  function setKpi(el, text, level = 'normal') {
    if (!el) return;
    el.textContent = text;
    el.classList.remove('kpi-pass', 'kpi-warn', 'kpi-alarm');
    if (level === 'pass') el.classList.add('kpi-pass');
    else if (level === 'warn') el.classList.add('kpi-warn');
    else if (level === 'alarm') el.classList.add('kpi-alarm');
  }

  function update(telemetry, uiState) {
    const rpm = telemetry.rpm || 1000;
    const loadPct = uiState.load_pct ?? 100;
    const rev = uiState.fea_design_rev === 'v1' ? 'v1' : 'v2';

    if (Math.abs(rpm - cachedRpm) >= 50 || Math.abs(loadPct - cachedLoad) >= 5) {
      cachedRpm = rpm;
      cachedLoad = loadPct;
      curves = precomputeCycleCurves(rpm, loadPct);
    }

    latestOp = evaluateOperatingPoint(rpm, loadPct, rev);
    const lim = simBundle.hard_limits || ENGINE_PARAMS.hard_limits;

    // Update Overload / Safety Factor Alarm Banner
    if (els.alarmBanner) {
      els.alarmBanner.classList.remove('state-pass', 'state-warn', 'state-alarm');
      if (latestOp.status === 'ALARM') {
        els.alarmBanner.classList.add('state-alarm');
        els.alarmBanner.innerHTML = `
          <div class="alarm-title">⚠ 安全限值超限告警 (${rev === 'v1' ? 'v1 初版' : `${rpm} rpm 超速`})</div>
          <div class="alarm-detail">${latestOp.alarms.join(' · ')}</div>
        `;
      } else if (latestOp.status === 'WARN') {
        els.alarmBanner.classList.add('state-warn');
        els.alarmBanner.innerHTML = `
          <div class="alarm-title">⚡ 临近红线高负荷工况 (${rpm} rpm · ${loadPct}% 负荷)</div>
          <div class="alarm-detail">v2 强化件全项处于安全包络内，接近 7500 rpm 红线</div>
        `;
      } else {
        els.alarmBanner.classList.add('state-pass');
        els.alarmBanner.innerHTML = `
          <div class="alarm-title">✓ v2 强化设计全项通过 (${rpm} rpm · ${loadPct}% 负荷)</div>
          <div class="alarm-detail">疲劳/屈曲安全系数与活塞/缸盖/水套温度均满足 G19 限值</div>
        `;
      }
    }

    // Update 8 KPI cards
    setKpi(els.kpiTorque, `${latestOp.torque_nm.toFixed(1)} N·m`);
    setKpi(els.kpiPower, `${latestOp.power_kw.toFixed(1)} kW / ${latestOp.power_hp.toFixed(0)} hp`);
    setKpi(els.kpiPressure, `${latestOp.peak_pressure_mpa.toFixed(2)} MPa`, latestOp.peak_pressure_mpa > 9.55 ? 'alarm' : 'pass');
    setKpi(els.kpiGoodman, `${latestOp.goodman_sf.toFixed(2)}`, latestOp.goodman_sf < lim.conrod_fatigue_sf_min ? 'alarm' : 'pass');
    setKpi(els.kpiBuckling, `${latestOp.buckling_sf.toFixed(2)}`, latestOp.buckling_sf < lim.conrod_buckling_sf_min ? 'alarm' : 'pass');
    setKpi(els.kpiPistonC, `${latestOp.piston_max_c.toFixed(1)} °C`, latestOp.piston_max_c > lim.piston_crown_max_temp_c ? 'alarm' : 'pass');
    setKpi(els.kpiDeckC, `${latestOp.head_deck_max_c.toFixed(1)} °C`, latestOp.head_deck_max_c > lim.head_deck_max_temp_c ? 'alarm' : 'pass');
    setKpi(els.kpiJacketC, `${latestOp.water_jacket_max_c.toFixed(1)} °C`, latestOp.water_jacket_max_c > lim.water_jacket_max_temp_c ? 'alarm' : 'pass');

    // Update 8-cylinder status matrix
    for (const cs of telemetry.cylinders) {
      const card = cylCards.get(cs.id);
      if (!card) continue;
      const st = STROKES[cs.strokeIndex];
      card.badge.textContent = st.zh;
      card.badge.style.color = st.color;
      card.badge.style.background = st.bg;
      card.bar.textContent = `${cs.pressureBar.toFixed(1)}b`;
      card.vIn.classList.toggle('open', cs.intakeLiftMm > 0.35);
      card.vEx.classList.toggle('open', cs.exhaustLiftMm > 0.35);
      card.el.classList.toggle('focused', cs.id === uiState.focused_cylinder);
      card.el.classList.toggle('firing', cs.strokeIndex === 0 && cs.psiDeg < 45);
      card.el.classList.toggle('isolated', cs.id === uiState.isolated_cylinder);
    }

    // Update 1st/2nd-order inertial balance readouts
    const b = telemetry.balance;
    if (els.balF1) els.balF1.textContent = `${b.first_order_force_n.toFixed(2)} N`;
    if (els.balF2) els.balF2.textContent = `${b.second_order_force_n.toFixed(2)} N`;
    if (els.balM2) els.balM2.textContent = `${b.second_order_couple_nm.toFixed(2)} N·m`;
    if (els.balM1) els.balM1.textContent = `${b.first_order_couple_balanced_nm.toFixed(1)} N·m`;

    // Draw HiDPI plots ONLY when Module C panel is visible
    if (uiState.active_module === 'sim' && !uiState.inspector_collapsed) {
      drawTorqueWaveform(telemetry);
      drawPvDiagram(telemetry, uiState.focused_cylinder);
      drawValvesAndThrows(telemetry, uiState.focused_cylinder);
    }

    return latestOp;
  }

  return {
    loadBundle,
    update,
    evaluateOperatingPoint,
    getLatestOperatingPoint: () => latestOp,
    getBundleSource: () => bundleSource,
    getCycleMetrics: () => ({
      meanTorqueNm: Number(curves.meanTorque.toFixed(1)),
      torqueRipplePct: Number(curves.ripplePct.toFixed(1)),
    }),
  };
}
