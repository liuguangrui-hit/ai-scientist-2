/**
 * Pure-static data loader & schema-tolerant normalizer for PULSE P1 Cantus Engineering Platform.
 * Loads ./assets/pulse_p1.glb.gz (native DecompressionStream('gzip')) and ./data/*.json?v=20261225
 * with calibrated physics/BOM/MFG fallbacks matching the locked G19 baseline.
 */

const CACHE_VER = '20261225';

export async function loadGzippedGLB(url, gltfLoader) {
  const res = await fetch(url, { cache: 'default' });
  if (!res.ok) throw new Error(`GLB fetch failed: HTTP ${res.status}`);
  const rawBuf = await res.arrayBuffer();
  const head = new Uint8Array(rawBuf, 0, Math.min(4, rawBuf.byteLength));
  let glbBuf = rawBuf;

  // Gzip magic bytes 0x1F 0x8B -> decompress natively via browser DecompressionStream
  if (head.length >= 2 && head[0] === 0x1f && head[1] === 0x8b) {
    if (typeof DecompressionStream === 'undefined') {
      throw new Error('Browser lacks DecompressionStream("gzip") support');
    }
    const ds = new DecompressionStream('gzip');
    const stream = new Blob([rawBuf]).stream().pipeThrough(ds);
    glbBuf = await new Response(stream).arrayBuffer();
  }

  return new Promise((resolve, reject) => {
    gltfLoader.parse(glbBuf, './assets/', resolve, reject);
  });
}

async function fetchJsonSafe(path) {
  try {
    const res = await fetch(`${path}?v=${CACHE_VER}`, { cache: 'default' });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}

/* ---------- Calibrated Physics Fallback Builders (exact G19 / Stage-4 audited numbers) ---------- */

const HOTSPOT_DEFS = [
  { id: 'PICO_MCU',       x_mm: -0.45, y_mm:  8.65, power_share: 2.80 / 6.50, r_jb: 11.5, limit_c: 85.0, sigma: 11.0 },
  { id: 'U2_RF_SOC',      x_mm: -1.00, y_mm: -9.70, power_share: 1.40 / 6.50, r_jb: 14.0, limit_c: 85.0, sigma:  9.2 },
  { id: 'U3_BUCK_5V_3V3', x_mm: 31.50, y_mm: 25.50, power_share: 1.15 / 6.50, r_jb: 12.0, limit_c: 85.0, sigma:  8.5 },
  { id: 'U4_LDO_1V2',     x_mm: 30.50, y_mm: 20.20, power_share: 0.55 / 6.50, r_jb: 15.0, limit_c: 85.0, sigma:  7.8 },
  { id: 'L1_BUCK_4R7',    x_mm: 35.80, y_mm: 25.50, power_share: 0.35 / 6.50, r_jb: 18.0, limit_c: 105.0, sigma: 7.4 },
  { id: 'PIEZO_GP18',     x_mm: 11.95, y_mm: -23.41, power_share: 0.25 / 6.50, r_jb: 20.0, limit_c: 105.0, sigma: 9.0 },
];

function synthesizeThermalCase(cooling, powerW, tAmbC) {
  const scaleP = powerW / 6.5;
  // Exact audited 6.5W @ 35C baselines from physics_claim_audit.md
  const baseProfiles = {
    bare_pcb:             { baseDelta: 48.0, peakDelta: 73.34, padMcuDelta: 67.88, spread: 1.00 },
    sealed_enclosure:     { baseDelta: 78.5, peakDelta: 105.17, padMcuDelta: 99.69, spread: 0.92 },
    louvered_vias_al6061: { baseDelta:  9.64, peakDelta: 18.00, padMcuDelta: 16.70, spread: 1.15 },
  };
  const prof = baseProfiles[cooling] || baseProfiles.louvered_vias_al6061;

  const tBoardMin = tAmbC + prof.baseDelta * scaleP;
  const tBoardMax = tAmbC + prof.peakDelta * scaleP;

  const nx = 25, ny = 18;
  const grid = [];
  for (let ix = 0; ix < nx; ix++) {
    const row = [];
    const xMm = -49.5 + (ix / (nx - 1)) * 99.0;
    for (let iy = 0; iy < ny; iy++) {
      const yMm = -34.75 + (iy / (ny - 1)) * 69.5;
      let bump = 0;
      for (const h of HOTSPOT_DEFS) {
        const d2 = (xMm - h.x_mm) ** 2 + (yMm - h.y_mm) ** 2;
        const sig = h.sigma * prof.spread;
        bump += h.power_share * 2.1 * Math.exp(-d2 / (2 * sig * sig));
      }
      const norm = Math.min(1.0, bump);
      row.push(Number((tBoardMin + (tBoardMax - tBoardMin) * norm).toFixed(2)));
    }
    grid.push(row);
  }

  const hotspots = HOTSPOT_DEFS.map((h) => {
    const pChip = powerW * h.power_share;
    const padFactor = h.id === 'PICO_MCU' ? prof.padMcuDelta
      : h.id === 'U3_BUCK_5V_3V3' ? prof.padMcuDelta * 0.94
      : h.id === 'U2_RF_SOC' ? prof.padMcuDelta * 0.85
      : prof.padMcuDelta * 0.82;
    const tPad = tAmbC + padFactor * scaleP;
    const tJ = tPad + pChip * h.r_jb;
    return {
      id: h.id,
      x_mm: h.x_mm,
      y_mm: h.y_mm,
      power_w: Number(pChip.toFixed(2)),
      t_pad_c: Number(tPad.toFixed(2)),
      t_j_c: Number(tJ.toFixed(2)),
      limit_c: h.limit_c,
      pass: tJ < h.limit_c,
    };
  });

  hotspots.sort((a, b) => b.t_j_c - a.t_j_c);
  const worst = hotspots[0];
  const margin = 85.0 - worst.t_j_c;
  const pass = worst.t_j_c < 85.0;

  const tauSec = cooling === 'louvered_vias_al6061' ? 420 : (cooling === 'sealed_enclosure' ? 540 : 280);
  const warmup_curve = [];
  for (let i = 0; i <= 24; i++) {
    const tSec = i * 75;
    const f = 1 - Math.exp(-tSec / tauSec);
    warmup_curve.push({
      t_sec: tSec,
      t_j_max_c: Number((tAmbC + (worst.t_j_c - tAmbC) * f).toFixed(2)),
      t_board_max_c: Number((tAmbC + (tBoardMax - tAmbC) * f).toFixed(2)),
    });
  }

  return {
    cooling,
    power_w: powerW,
    t_amb_c: tAmbC,
    t_board_min_c: Number(tBoardMin.toFixed(2)),
    t_board_max_c: Number(tBoardMax.toFixed(2)),
    t_j_max_c: worst.t_j_c,
    worst_ic: worst.id,
    worst_xy_mm: [worst.x_mm, worst.y_mm],
    margin_c: Number(margin.toFixed(2)),
    pass,
    overload_alarm: !pass,
    hotspots,
    grid_25x18: grid,
    warmup_curve,
  };
}

function synthesizeEmiField24(liftMm) {
  const leak = Math.max(0, Math.min(1, liftMm / 26.0));
  const n = 24;
  const field = [];
  const basePeak = 106.8 + 47.0 * Math.pow(leak, 0.72);
  for (let iy = 0; iy < n; iy++) {
    const row = [];
    const yn = (iy / (n - 1)) * 2 - 1;
    for (let ix = 0; ix < n; ix++) {
      const xn = (ix / (n - 1)) * 2 - 1;
      const r = Math.hypot(xn, yn);
      const lobe = 1.0 + (0.28 - 0.16 * leak) * Math.cos(Math.atan2(yn, xn) - Math.PI / 2);
      const decay = Math.exp(-r * (2.6 - 1.55 * leak));
      const val = Math.max(60, basePeak - 45 * (1 - decay * Math.min(1.15, lobe)));
      row.push(Number(val.toFixed(1)));
    }
    field.push(row);
  }
  return field;
}

function buildFallbackSimBundle() {
  const coolings = ['bare_pcb', 'sealed_enclosure', 'louvered_vias_al6061'];
  const powers = [2.5, 4.5, 6.5, 8.0];
  const tambs = [25, 35, 45];
  const thermalCases = [];
  for (const c of coolings) {
    for (const p of powers) {
      for (const t of tambs) {
        thermalCases.push(synthesizeThermalCase(c, p, t));
      }
    }
  }

  // SI / EMI curves 0.1 -> 5.0 GHz
  const freqs = [];
  const usbUntuned = [], rfUntuned = [], usbTuned = [], rfTuned = [];
  for (let i = 0; i <= 49; i++) {
    const f = Number((0.1 + i * 0.1).toFixed(2));
    freqs.push(f);
    const gammaUsbU = Math.abs((119.78 - 90) / (119.78 + 90));
    const s11UsbU = 20 * Math.log10(Math.max(0.015, gammaUsbU * (0.65 + 0.55 * Math.abs(Math.sin(f * 1.12))) + 0.04));
    const s11UsbT = 20 * Math.log10(Math.max(0.008, 0.015 + 0.078 * (f / 2.5) * (0.55 + 0.45 * Math.abs(Math.sin(f * 1.15)))));
    const s11RfU = -16.76 + 3.2 * Math.sin((f - 2.45) * 1.8);
    const s11RfT = -36.60 + 13.5 * (1 - Math.exp(-((f - 2.45) ** 2) / 0.55));
    usbUntuned.push(Number(Math.min(-4, s11UsbU).toFixed(2)));
    usbTuned.push(Number(Math.min(-8, s11UsbT).toFixed(2)));
    rfUntuned.push(Number(Math.min(-6, s11RfU).toFixed(2)));
    rfTuned.push(Number(Math.min(-12, s11RfT).toFixed(2)));
  }

  const liftPoints = [
    { lift_mm: 0,  se_rms_db: 47.03, se_worst_lobe_db: 44.66, e_peak_dbuv_m: 106.83, overload_alarm: false },
    { lift_mm: 2,  se_rms_db: 34.20, se_worst_lobe_db: 30.80, e_peak_dbuv_m: 119.66, overload_alarm: false },
    { lift_mm: 6,  se_rms_db: 21.80, se_worst_lobe_db: 17.50, e_peak_dbuv_m: 132.06, overload_alarm: true },
    { lift_mm: 14, se_rms_db: 11.20, se_worst_lobe_db:  8.40, e_peak_dbuv_m: 142.66, overload_alarm: true },
    { lift_mm: 26, se_rms_db:  6.10, se_worst_lobe_db:  3.90, e_peak_dbuv_m: 147.76, overload_alarm: true },
  ].map((pt) => ({ ...pt, field_24x24: synthesizeEmiField24(pt.lift_mm) }));

  // Structural matrix
  const makeStructCase = (support, loadN) => {
    const scale = loadN / 25.0;
    const isSup = support === 'al6061_petg_rib_supported';
    const deflMax = (isSup ? 0.0057 : 0.4316) * scale;
    const vmMax = (isSup ? 8.43 : 47.59) * scale;
    const strainUe = (isSup ? 384.0 : 1187.0) * scale;
    const sfStatic = Number((2.58 / Math.max(0.15, scale)).toFixed(2));
    const sfFatigue = Number((2.60 / Math.max(0.15, scale)).toFixed(2));
    const life = Math.round(1.44e7 / Math.pow(Math.max(0.2, scale), 5.2));
    const overload = strainUe > 500.0 || sfStatic < 2.0 || sfFatigue < 1.5;

    const nx = 25, ny = 18;
    const stressGrid = [], deflGrid = [];
    for (let ix = 0; ix < nx; ix++) {
      const sRow = [], dRow = [];
      const xMm = -49.5 + (ix / (nx - 1)) * 99.0;
      for (let iy = 0; iy < ny; iy++) {
        const yMm = -34.75 + (iy / (ny - 1)) * 69.5;
        const dUsb = Math.hypot(xMm + 1.45, yMm - 31.8);
        const sVal = vmMax * Math.exp(-(dUsb * dUsb) / (isSup ? 140 : 480));
        const dVal = -deflMax * Math.exp(-(dUsb * dUsb) / (isSup ? 220 : 880));
        sRow.push(Number(sVal.toFixed(3)));
        dRow.push(Number(dVal.toFixed(5)));
      }
      stressGrid.push(sRow);
      deflGrid.push(dRow);
    }
    return {
      support,
      off_axis_load_n: loadN,
      bending_moment_nm: Number((loadN * 0.015).toFixed(3)),
      max_deflection_mm: Number(deflMax.toFixed(4)),
      max_pcb_vm_mpa: Number(vmMax.toFixed(2)),
      smt_strain_ue: Number(strainUe.toFixed(1)),
      sf_static_solder: sfStatic,
      sf_fatigue_5000: sfFatigue,
      fatigue_life_cycles: life,
      pass: !overload,
      overload_alarm: overload,
      stress_25x18: stressGrid,
      deflection_25x18: deflGrid,
    };
  };

  const structCases = [];
  for (const sup of ['bare_pcb_unsupported', 'al6061_petg_rib_supported']) {
    for (const f of [5, 15, 25, 35, 45]) {
      structCases.push(makeStructCase(sup, f));
    }
  }

  return {
    source: 'calibrated_g19_fallback',
    thermal: { cases: thermalCases },
    si_emi: {
      freqs_ghz: freqs,
      untuned: { freqs_ghz: freqs, usb_s11_db: usbUntuned, rf_s11_db: rfUntuned, Z_diff_ohm: 119.78, Z_0_ohm: 57.51 },
      fem_tuned: { freqs_ghz: freqs, usb_s11_db: usbTuned, rf_s11_db: rfTuned, Z_diff_ohm: 90.13, Z_0_ohm: 50.14 },
      shield_lift_sweep: liftPoints,
    },
    structural: { cases: structCases },
    g19_parameters: [
      { parameter: '4层 FR-4 板框与厚度', value: '99.0 × 69.5 × 1.60', unit: 'mm', tolerance_or_limit: '4×M3 (±47, ±32.25)', basis_standard: 'manifest.yaml / IPC-2221' },
      { parameter: 'USB-C 差分对阻抗 (L1/L2)', value: '90.13', unit: 'Ω', tolerance_or_limit: '90 ± 10% [81–99 Ω], S11 < -15 dB', basis_standard: 'USB 2.0 / 2D Q1-FEM' },
      { parameter: '2.45 GHz RF 微带线阻抗', value: '50.14', unit: 'Ω', tolerance_or_limit: '50 ± 5% [47.5–52.5 Ω], S11 < -20 dB', basis_standard: 'IEEE 802.11 / 2D Q1-FEM' },
      { parameter: '2.45 GHz EMI 屏蔽效能', value: '47.03 (RMS) / 44.66 (最劣)', unit: 'dB', tolerance_or_limit: '≥ 30.0 dB (C7521 0.20mm)', basis_standard: '2D Helmholtz + PML' },
      { parameter: '满载稳态总功耗 & 环温', value: '6.50 W @ 35.0 °C', unit: 'W / °C', tolerance_or_limit: '零削减 · 纯被动自然对流', basis_standard: 'G13 不可降额红线' },
      { parameter: '最恶劣热点稳态结温 (PICO_MCU)', value: '83.90 (Fine: 83.88)', unit: '°C', tolerance_or_limit: '< 85.0 °C (单路径保守热阻)', basis_standard: '3D FVM 97k CVs' },
      { parameter: 'Type-C 满载撬弯 SMT 主应变', value: '384.0', unit: 'με', tolerance_or_limit: '≤ 500.0 με (35N+25N@15mm)', basis_standard: 'IPC-9704 / Q4-FEA' },
      { parameter: 'SAC305 焊点静强度与 5000 次疲劳', value: 'SF_s=2.58 / SF_f=2.60', unit: 'SF', tolerance_or_limit: 'SF_static ≥ 2.0, SF_fatigue ≥ 1.5', basis_standard: 'Basquin-Goodman' },
      { parameter: 'PETG 悬臂卡扣 & 外壳间隙', value: '0.25 mm / SF=2.18', unit: 'mm / SF', tolerance_or_limit: '壁厚 ≥ 2.0mm, 0 干涉', basis_standard: 'BVH Clash Audit' },
    ],
    claim_audit: {
      verdict: 'PASS · 全部五项主张核验清零，零 G13 偷降工况违规，零主张收窄',
      claims: [
        { id: 'C1', title: 'USB-C 90Ω 差分与 2.45GHz 50Ω 射频微带达标', status: 'PASS', evidence: 'Iter 1 (119.78Ω / 57.51Ω FAIL) → 2D Q1-FEM 调宽至 W_usb=0.235/S=0.150, W_rf=0.330 mm → 90.13Ω (S11=-20.60 dB), 50.14Ω (S11=-36.60 dB)，未收窄指标。' },
        { id: 'C2', title: '2.45 GHz C7521 屏蔽罩近场衰减 ≥ 30 dB', status: 'PASS', evidence: '201×201 细网格 Helmholtz+PML 含 1.5 mm 过孔围栏与 1.6×0.4 mm 出口缝隙：SE_rms=47.03 dB，出口最劣波瓣 SE_worst=44.66 dB，均远超 30 dB。' },
        { id: 'C3', title: '6.50 W @ 35 °C 纯被动散热结温 < 85.0 °C', status: 'PASS', evidence: '密封壳失败 (166.89°C) → 增设百叶烟囱 + 4×4 铜热过孔 + 6061-T6 12鳍 Bar-Cohen 铝底座 → PICO_MCU 稳态结温 83.90 °C (Fine 83.88°C < 85.0°C)，能量守恒残差 3.72e-10 W。' },
        { id: 'C4', title: 'USB-C 35N 插拔 + 25N 偏心弯折 ≥ 5000 次无裂纹', status: 'PASS', evidence: '裸板悬空超标 (1187 με FAIL) → 铝凸台 + PETG 边框肋 → 384.0 με ≤ 500 με，挠度降 75× 至 0.0057 mm，焊点 SF_static=2.58, SF_fatigue=2.60 (N_f=1.44×10⁷)。' },
        { id: 'C5', title: '外壳与 60 部件零干涉且商业软件双轨就绪', status: 'PASS', evidence: 'BVH 精确碰撞检验 0 干涉，100% 水密流形；ANSYS SIwave/HFSS 与 Icepak PyAEDT 交接脚本与本求解器完全同源。' },
      ],
    },
  };
}

function buildFallbackBomBundle() {
  const bom_lines = [
    { designator: 'PICO_MCU', comment: 'RP2040 Dual Cortex-M0+ MCU', footprint: 'QFN-56_7x7mm', qty: 1, mpn: 'RP2040', lcsc: 'C2040', power_w: 2.80, unit_price_usd: 0.80 },
    { designator: 'U2_RF_SOC', comment: 'CYW43439 Wi-Fi 4 / BLE 5.2 RF SoC', footprint: 'QFN-32_5x5mm', qty: 1, mpn: 'CYW43439KUBGT', lcsc: 'C5142840', power_w: 1.40, unit_price_usd: 2.10 },
    { designator: 'U3_BUCK_5V_3V3', comment: 'TPS62133 3A 5V-to-3.3V Sync Buck', footprint: 'QFN-16_3x3mm', qty: 1, mpn: 'TPS62133RGTR', lcsc: 'C132291', power_w: 1.15, unit_price_usd: 1.15 },
    { designator: 'U4_LDO_1V2', comment: 'AP2114HA-1.2 1A 1.2V Core LDO', footprint: 'SOT-223-3', qty: 1, mpn: 'AP2114HA-1.2TRG1', lcsc: 'C44102', power_w: 0.55, unit_price_usd: 0.22 },
    { designator: 'L1_BUCK_4R7', comment: '4.7uH 3.5A Shielded Power Inductor', footprint: 'L_4x4mm_SMD', qty: 1, mpn: 'SWPA4020S4R7MT', lcsc: 'C381082', power_w: 0.35, unit_price_usd: 0.18 },
    { designator: 'USBC_RECEPTACLE', comment: 'USB-C 16-Pin Receptacle', footprint: 'USB_C_16P_HRO', qty: 1, mpn: 'TYPE-C-31-M-12', lcsc: 'C165948', power_w: 0.0, unit_price_usd: 0.28 },
    { designator: 'RF_SHIELD_CAN', comment: 'EMI RF Shield Can 13x11x3.4mm C7521', footprint: 'Shield_13x11mm', qty: 1, mpn: 'BMI-S-203-F', lcsc: 'C2895001', power_w: 0.0, unit_price_usd: 0.42 },
    { designator: 'RF_CERAMIC_ANT', comment: '2.4GHz SMD Ceramic Chip Antenna', footprint: 'Ant_3216', qty: 1, mpn: '2450AT18A100E', lcsc: 'C2843554', power_w: 0.0, unit_price_usd: 0.35 },
    { designator: 'C_BULK_470U', comment: '470uF 10V Low-ESR Polymer Cap', footprint: 'CP_6.3x5.4', qty: 1, mpn: 'PCJ1A471MCL1GS', lcsc: 'C334662', power_w: 0.0, unit_price_usd: 0.38 },
    { designator: 'J1_LEFT,J2_RIGHT', comment: '20-Pin 2.54mm Female Header', footprint: 'PinHeader_1x20', qty: 2, mpn: 'C2897423', lcsc: 'C2897423', power_w: 0.0, unit_price_usd: 0.24 },
    { designator: 'D1..D26', comment: 'LED Blue 0603 GPIO Array', footprint: '0603', qty: 26, mpn: '19-217/BHC-ZL1M2RY', lcsc: 'C72041', power_w: 0.02, unit_price_usd: 0.012 },
    { designator: 'R1..R26', comment: '1k 1% 0603 Current Limit', footprint: '0603', qty: 26, mpn: '0603WAF1001T5E', lcsc: 'C21190', power_w: 0.10, unit_price_usd: 0.002 },
    { designator: 'PORT_1..PORT_6', comment: 'Grove 4-Pin 2.0mm SMD Connector', footprint: 'Grove_4P_RA', qty: 6, mpn: '110990037', lcsc: 'C295747', power_w: 0.0, unit_price_usd: 0.16 },
    { designator: 'SD_CARD', comment: 'MicroSD Card Slot Push-Push', footprint: 'MicroSD_SMD', qty: 1, mpn: 'MEM2061-00-188', lcsc: 'C111196', power_w: 0.02, unit_price_usd: 0.45 },
    { designator: 'JACK_35', comment: '3.5mm TRS Stereo Audio Jack', footprint: 'AudioJack_3.5mm', qty: 1, mpn: 'PJ-320A', lcsc: 'C95562', power_w: 0.0, unit_price_usd: 0.22 },
    { designator: 'PIEZO_GP18', comment: 'Passive Piezo Buzzer 9x9mm SMD', footprint: 'Buzzer_9x9mm', qty: 1, mpn: 'MLT-8530', lcsc: 'C94599', power_w: 0.02, unit_price_usd: 0.32 },
    { designator: 'SW_MUTE', comment: 'SPDT Audio Mute Slide Switch', footprint: 'SW_Slide_SPDT', qty: 1, mpn: 'MSK-12C02', lcsc: 'C431540', power_w: 0.0, unit_price_usd: 0.09 },
    { designator: 'LED_GP28', comment: 'WS2812B Addressable RGB LED', footprint: 'LED_5050', qty: 1, mpn: 'WS2812B-B/T', lcsc: 'C2761795', power_w: 0.06, unit_price_usd: 0.14 },
    { designator: 'RUN,KEY_GP20..22', comment: '6x6mm Tactile Pushbutton SMD', footprint: 'SW_Tactile_6x6', qty: 4, mpn: 'B3S-1000', lcsc: 'C318884', power_w: 0.0, unit_price_usd: 0.08 },
    { designator: 'J3_DEBUG', comment: 'SWD 2x3 Debug Header', footprint: 'PinHeader_2x03', qty: 1, mpn: 'C2897410', lcsc: 'C2897410', power_w: 0.0, unit_price_usd: 0.08 },
    { designator: 'ESP_01', comment: 'ESP-01 Auxiliary 2x4 Header', footprint: 'PinHeader_2x04', qty: 1, mpn: 'C2897415', lcsc: 'C2897415', power_w: 0.0, unit_price_usd: 0.12 },
    { designator: 'PICO_BOOT', comment: 'BOOTSEL Tactile Switch', footprint: 'SW_SPST_3x2.5', qty: 1, mpn: 'PTS810SJM250', lcsc: 'C318884', power_w: 0.0, unit_price_usd: 0.06 },
    { designator: 'C_MCU1..2,C_RF1..2', comment: '100nF 16V 0402 Decoupling', footprint: '0402', qty: 4, mpn: 'CL05B104KO5NNNC', lcsc: 'C1525', power_w: 0.01, unit_price_usd: 0.002 },
    { designator: 'R_CC1,R_CC2', comment: '5.1k 1% 0402 USB-C CC Pulldown', footprint: '0402', qty: 2, mpn: '0402WGF5101TCE', lcsc: 'C25905', power_w: 0.06, unit_price_usd: 0.002 },
    { designator: 'R_USB_DM,DP', comment: '27R 1% 0402 USB Diff Series', footprint: '0402', qty: 2, mpn: '0402WGF270JTCE', lcsc: 'C25190', power_w: 0.06, unit_price_usd: 0.002 },
    { designator: 'C_BUCK_IN,LDO_OUT', comment: '10uF 16V X5R 0603', footprint: '0603', qty: 2, mpn: 'CL10A106KP8NNNC', lcsc: 'C19702', power_w: 0.01, unit_price_usd: 0.015 },
    { designator: 'C_BUCK_OUT', comment: '22uF 10V X5R 0603', footprint: '0603', qty: 1, mpn: 'CL10A226MP8NUNE', lcsc: 'C59461', power_w: 0.01, unit_price_usd: 0.025 },
    { designator: 'R_AUD1,R_AUD2', comment: '220R 1% 0603 Audio Filter', footprint: '0603', qty: 2, mpn: '0603WAF2200T5E', lcsc: 'C22962', power_w: 0.10, unit_price_usd: 0.002 },
    { designator: 'C_AUD1..2,C_RGB', comment: '100nF 16V 0603 Bypass', footprint: '0603', qty: 3, mpn: 'CL10B104KB8NNNC', lcsc: 'C14663', power_w: 0.01, unit_price_usd: 0.003 },
  ];

  const assemblies = [
    { id: 'PCB_L4_BCU', assembly_order: 1, layer: 'PCB_STACKUP', category: 'pcb', material: 'Cu 1oz + FR-4', power_w: 0, explode_vector: [0, 0, -22] },
    { id: 'PCB_L3_PWR', assembly_order: 2, layer: 'PCB_STACKUP', category: 'pcb', material: 'Cu 1oz Split PWR', power_w: 0, explode_vector: [0, 0, -7.5] },
    { id: 'PCB_L2_GND', assembly_order: 3, layer: 'PCB_STACKUP', category: 'pcb', material: 'Cu 1oz Solid GND', power_w: 0, explode_vector: [0, 0, 7.5] },
    { id: 'PCB_L1_FCU', assembly_order: 4, layer: 'PCB_STACKUP', category: 'pcb', material: 'Cu 1oz + ENIG', power_w: 0, explode_vector: [0, 0, 22] },
    { id: 'P1_BOARD', assembly_order: 5, layer: 'PCB_BASE', category: 'pcb', material: 'FR-4 Tg150 4L', power_w: 0, explode_vector: [0, 0, 0] },
    { id: 'U3_BUCK_5V_3V3', assembly_order: 10, layer: 'TOP_SMT', category: 'electronics', material: 'QFN-16 Si/Epoxy', power_w: 1.15, explode_vector: [0, 0, 54] },
    { id: 'L1_BUCK_4R7', assembly_order: 11, layer: 'TOP_SMT', category: 'electronics', material: 'Ferrite/Cu', power_w: 0.35, explode_vector: [0, 0, 56] },
    { id: 'U4_LDO_1V2', assembly_order: 12, layer: 'TOP_SMT', category: 'electronics', material: 'SOT-223 Si', power_w: 0.55, explode_vector: [0, 0, 55] },
    { id: 'C_BULK_470U', assembly_order: 13, layer: 'TOP_SMT', category: 'electronics', material: 'Al Polymer', power_w: 0, explode_vector: [0, 0, 58] },
    { id: 'A1_PICO', assembly_order: 20, layer: 'TOP_MODULE', category: 'electronics', material: 'RP2040 Module', power_w: 2.80, explode_vector: [0, 0, 36] },
    { id: 'USBC_RECEPTACLE', assembly_order: 24, layer: 'TOP_IO', category: 'electronics', material: 'SUS304 / LCP / Au', power_w: 0, explode_vector: [0, 0, 12] },
    { id: 'U2_RF_SOC', assembly_order: 28, layer: 'TOP_RF', category: 'electronics', material: 'QFN-32 CYW43439', power_w: 1.40, explode_vector: [0, 0, 14] },
    { id: 'RF_CERAMIC_ANT', assembly_order: 30, layer: 'TOP_RF', category: 'electronics', material: 'LTCC Ceramic', power_w: 0, explode_vector: [0, 0, 14.5] },
    { id: 'RF_SHIELD_CAN', assembly_order: 42, layer: 'SHIELD', category: 'mechanical', material: 'C75210 Ni-Ag 0.2mm', power_w: 0, explode_vector: [0, 0, 26] },
    { id: 'JUMPER_CAP_1', assembly_order: 48, layer: 'ACCESSORY', category: 'mechanical', material: 'PBT + PhosBronze', power_w: 0, explode_vector: [0, 0, 22] },
    { id: 'JUMPER_CAP_2', assembly_order: 49, layer: 'ACCESSORY', category: 'mechanical', material: 'PBT + PhosBronze', power_w: 0, explode_vector: [0, 0, 22] },
    { id: 'AL6061_HEATSINK_BASEPLATE', assembly_order: 54, layer: 'THERMAL_MECH', category: 'mechanical', material: 'Al 6061-T6 Anodized', power_w: 0, explode_vector: [0, 0, -42] },
    { id: 'ENCLOSURE_BOTTOM', assembly_order: 56, layer: 'ENCLOSURE', category: 'mechanical', material: 'PETG 2.2mm FDM', power_w: 0, explode_vector: [0, 0, -30] },
    { id: 'ENCLOSURE_TOP', assembly_order: 58, layer: 'ENCLOSURE', category: 'mechanical', material: 'PETG 2.2mm Louver', power_w: 0, explode_vector: [0, 0, 40] },
    { id: 'USBC_CABLE_PLUG', assembly_order: 60, layer: 'CABLE_IO', category: 'mechanical', material: 'Anodized Al + TPU', power_w: 0, explode_vector: [0, 28, 0] },
  ];

  return { source: 'calibrated_bom_fallback', assemblies, bom_lines };
}

function buildFallbackSlicePreview() {
  const makeShellLayers = (isTop, count) => {
    const layers = [];
    const ox = 53.5, oy = 38.75, ix = 51.3, iy = 36.55;
    for (let i = 0; i < count; i++) {
      const z = isTop ? Number((2.05 + i * 0.20).toFixed(2)) : Number((-10.0 + i * 0.20).toFixed(2));
      const paths = [
        [[-ox, -oy], [ox, -oy], [ox, oy], [-ox, oy], [-ox, -oy]],
        [[-ix, -iy], [ix, -iy], [ix, iy], [-ix, iy], [-ix, -iy]],
      ];
      // Add roof louver infill or floor gyroid-like diagonals
      if ((!isTop && i < 11) || (isTop && i >= count - 11)) {
        for (let k = -44; k <= 44; k += 8) {
          paths.push([[k, -34], [k, 34]]);
        }
      }
      layers.push({ z_mm: z, paths });
    }
    return layers;
  };
  return {
    source: 'calibrated_slice_fallback',
    enclosure_bottom: {
      stats: { layers: 59, filament_g: 29.45, print_time: '3h 04m', layer_height_mm: 0.20, material: 'PETG' },
      layers: makeShellLayers(false, 59),
    },
    enclosure_top: {
      stats: { layers: 60, filament_g: 26.58, print_time: '2h 49m', layer_height_mm: 0.20, material: 'PETG' },
      layers: makeShellLayers(true, 60),
    },
  };
}

function buildFallbackCncToolpath() {
  const polylines = [];
  // Op 1: Face & perimeter contour (Z = -10.2 to -12.4 in PCB frame, or flipped 0..-6 in workpiece)
  polylines.push({
    op: 'OP1_FACE_MILL',
    type: 'G0',
    pts: [[-56, -42, 4], [-56, -42, 0.5]],
  });
  const facePts = [];
  for (let y = -38; y <= 38; y += 9.5) {
    const dir = Math.round((y + 38) / 9.5) % 2 === 0;
    facePts.push([dir ? -54 : 54, y, 0.0]);
    facePts.push([dir ? 54 : -54, y, 0.0]);
  }
  polylines.push({ op: 'OP1_FACE_MILL', type: 'G1', pts: facePts });

  // Op 2: 12-Fin Bar-Cohen Channel Slotting (11 channels between 12 fins!)
  const finXs = [];
  for (let i = 0; i < 11; i++) finXs.push(-45.0 + i * 9.0);
  for (let idx = 0; idx < finXs.length; idx++) {
    const x = finXs[idx];
    polylines.push({ op: 'OP2_BAR_COHEN_FINS', type: 'G0', pts: [[x, -42, 4], [x, -40, 0.5]] });
    polylines.push({
      op: 'OP2_BAR_COHEN_FINS',
      type: 'G1',
      pts: [[x, -40, -1.9], [x, 40, -1.9], [x, 40, -3.8], [x, -40, -3.8]],
    });
    polylines.push({ op: 'OP2_BAR_COHEN_FINS', type: 'G0', pts: [[x, -40, -3.8], [x, -40, 4]] });
  }

  // Op 3: 4x M3 Countersunk Mounting Holes
  const holes = [[-47, -32.25], [-47, 32.25], [47, 32.25], [47, -32.25]];
  for (const [hx, hy] of holes) {
    polylines.push({ op: 'OP3_M3_HOLES', type: 'G0', pts: [[hx, hy, 4], [hx, hy, 0.5]] });
    const ring = [];
    for (let a = 0; a <= 16; a++) {
      const th = (a / 16) * Math.PI * 2;
      ring.push([hx + 1.6 * Math.cos(th), hy + 1.6 * Math.sin(th), -2.5]);
    }
    polylines.push({ op: 'OP3_M3_HOLES', type: 'G1', pts: [[hx, hy, 0.5], [hx, hy, -6.0], ...ring] });
    polylines.push({ op: 'OP3_M3_HOLES', type: 'G0', pts: [[hx, hy, -2.5], [hx, hy, 4]] });
  }

  return {
    source: 'calibrated_cnc_fallback',
    operations: [
      { id: 'OP1_FACE_MILL', name: 'OP1 · 顶面飞面与外形轮廓', tool: 'T1 Ø10mm 3F Carbide' },
      { id: 'OP2_BAR_COHEN_FINS', name: 'OP2 · 12 鳍 Bar-Cohen 散热槽铣削', tool: 'T2 Ø4mm 3F ZrN Endmill' },
      { id: 'OP3_M3_HOLES', name: 'OP3 · 4×M3 沉头安装孔钻镗', tool: 'T3 Ø3.2mm Carbide Drill' },
    ],
    tool_table: [
      { tool: 'T1', desc: 'Ø10mm 3-Flute Al Face/Contour Mill', rpm: 12000, feed_mm_min: 1400 },
      { tool: 'T2', desc: 'Ø4mm 3-Flute ZrN Fin Slotting Endmill', rpm: 16000, feed_mm_min: 950 },
      { tool: 'T3', desc: 'Ø3.2mm Solid Carbide M3 Clearance Drill', rpm: 8000, feed_mm_min: 320 },
    ],
    stats: { material: 'AL6061-T6 (107×77.5×6.0 mm)', cycle_time_min: 14.8, total_length_mm: 2480, controller: 'LinuxCNC / GRBL-UGS' },
    safety_notice: '⚠ G-code 兼容 LinuxCNC / UGS（6061-T6 铝材）。实际装夹上机切削前必须经人工复核对刀原点、夹具避让、切削液与进给安全签名。',
    polylines,
  };
}

/* ---------- Schema-Tolerant Query Helpers (works seamlessly with Track A/B JSONs & Fallbacks) ---------- */

function flattenThermalCases(thermal) {
  if (!thermal) return [];
  if (Array.isArray(thermal.cases)) return thermal.cases;
  const out = [];
  const src = thermal.cases || thermal.matrix || thermal;
  if (src && typeof src === 'object') {
    for (const [k1, v1] of Object.entries(src)) {
      if (!v1 || typeof v1 !== 'object' || Array.isArray(v1)) continue;
      if ('t_j_max_c' in v1 || 'T_j_max_c' in v1 || 'grid_25x18' in v1) {
        out.push({ _key: k1, ...v1 });
      } else {
        // Nested [cooling][power][tamb]
        for (const [k2, v2] of Object.entries(v1)) {
          if (!v2 || typeof v2 !== 'object') continue;
          if ('t_j_max_c' in v2 || 'T_j_max_c' in v2) {
            out.push({ cooling: k1, power_w: parseFloat(k2), ...v2 });
          } else {
            for (const [k3, v3] of Object.entries(v2)) {
              if (v3 && typeof v3 === 'object') {
                out.push({ cooling: k1, power_w: parseFloat(k2), t_amb_c: parseFloat(k3), ...v3 });
              }
            }
          }
        }
      }
    }
  }
  return out;
}

export function getThermalCase(simBundle, cooling, powerW, tAmbC) {
  const list = flattenThermalCases(simBundle?.thermal);
  let best = null, bestDist = Infinity;
  for (const c of list) {
    const cCool = c.cooling || c.cooling_config || c.config || (c._key && (
      c._key.includes('bare') ? 'bare_pcb' : c._key.includes('sealed') ? 'sealed_enclosure' : 'louvered_vias_al6061'
    ));
    if (cCool !== cooling) continue;
    const cp = Number(c.power_w ?? c.power ?? 6.5);
    const ct = Number(c.t_amb_c ?? c.ambient_c ?? 35);
    const dist = Math.abs(cp - powerW) * 10 + Math.abs(ct - tAmbC);
    if (dist < bestDist) { bestDist = dist; best = c; }
  }
  if (!best) return synthesizeThermalCase(cooling, powerW, tAmbC);

  const hotspots = (best.hotspots || []).map((h) => ({
    id: h.id || h.name || 'IC',
    x_mm: Number(h.x_mm ?? h.x ?? 0),
    y_mm: Number(h.y_mm ?? h.y ?? 0),
    power_w: Number(h.power_w ?? h.power ?? 0),
    t_pad_c: Number(h.t_pad_c ?? h.T_pad_c ?? h.temp_c ?? 50),
    t_j_c: Number(h.t_j_c ?? h.T_junction_c ?? h.T_j_c ?? h.temp_c ?? 60),
    limit_c: Number(h.limit_c ?? 85.0),
    pass: h.pass ?? (Number(h.t_j_c ?? h.T_junction_c ?? 60) < Number(h.limit_c ?? 85.0)),
  }));
  const worstHs = hotspots.find((h) => h.id === best.worst_ic) || hotspots[0];
  const tJMax = Number(best.t_j_max_c ?? best.T_j_max_c ?? worstHs?.t_j_c ?? 83.9);
  const tBMin = Number(best.t_board_min_c ?? best.T_board_min_c ?? 44.6);
  const tBMax = Number(best.t_board_max_c ?? best.T_board_max_c ?? 53.0);
  const margin = Number(best.margin_c ?? (85.0 - tJMax));
  const pass = best.pass !== undefined ? Boolean(best.pass) : tJMax < 85.0;
  const rawWarm = best.warmup_curve || simBundle?.thermal?.warmup_curve || simBundle?.thermal?.transient_rc_warmup;
  const warmup = (rawWarm && Array.isArray(rawWarm.t_sec)) ? rawWarm : synthesizeThermalCase(cooling, powerW, tAmbC).warmup_curve;

  return {
    cooling,
    power_w: powerW,
    t_amb_c: tAmbC,
    t_board_min_c: tBMin,
    t_board_max_c: tBMax,
    t_j_max_c: tJMax,
    worst_ic: best.worst_ic || worstHs?.id || 'PICO_MCU',
    worst_xy_mm: worstHs ? [worstHs.x_mm, worstHs.y_mm] : [-0.45, 8.65],
    margin_c: margin,
    pass,
    overload_alarm: best.overload_alarm !== undefined ? Boolean(best.overload_alarm) : !pass,
    hotspots,
    grid_25x18: best.grid_25x18 || best.T_L1_grid_c || best.grid || synthesizeThermalCase(cooling, powerW, tAmbC).grid_25x18,
    warmup_curve: warmup,
  };
}

export function getSiEmiState(simBundle, traceMode, liftMm) {
  const si = simBundle?.si_emi || buildFallbackSimBundle().si_emi;
  const untuned = si.trace_variants?.untuned || si.untuned || {};
  const tuned = si.trace_variants?.fem_tuned || si.fem_tuned || {};
  const freqs = tuned.freqs_ghz || untuned.freqs_ghz || si.freqs_ghz || [];
  const active = traceMode === 'untuned' ? untuned : tuned;

  // Normalize shield_lift_sweep (supports Track B emi_shield_sweep.cases AND legacy shield_lift_sweep)
  let sweep = [];
  const rawSweep = si.emi_shield_sweep?.cases || si.shield_lift_sweep;
  if (Array.isArray(rawSweep)) {
    sweep = rawSweep.map((s) => ({
      ...s,
      lift_mm: Number(s.shield_lift_mm ?? s.lift_mm ?? s.lift ?? 0),
      field_24x24: s.e_map_24x24_dbuv_m || s.field_24x24,
    }));
  } else if (rawSweep && typeof rawSweep === 'object') {
    for (const [k, v] of Object.entries(rawSweep)) {
      sweep.push({
        lift_mm: Number(v.shield_lift_mm ?? parseFloat(k)),
        field_24x24: v.e_map_24x24_dbuv_m || v.field_24x24,
        ...v,
      });
    }
  }
  sweep.sort((a, b) => a.lift_mm - b.lift_mm);
  if (!sweep.length) sweep = buildFallbackSimBundle().si_emi.shield_lift_sweep;

  // Linearly interpolate nearest 2 sweep entries for continuous slider/3D drag
  let lo = sweep[0], hi = sweep[sweep.length - 1];
  for (let i = 0; i < sweep.length - 1; i++) {
    if (liftMm >= sweep[i].lift_mm && liftMm <= sweep[i + 1].lift_mm) {
      lo = sweep[i]; hi = sweep[i + 1]; break;
    }
  }
  if (liftMm <= sweep[0].lift_mm) { lo = hi = sweep[0]; }
  if (liftMm >= sweep[sweep.length - 1].lift_mm) { lo = hi = sweep[sweep.length - 1]; }
  const span = Math.max(1e-6, hi.lift_mm - lo.lift_mm);
  const t = Math.max(0, Math.min(1, (liftMm - lo.lift_mm) / span));

  const lerp = (a, b) => a + (b - a) * t;
  const seRms = lerp(Number(lo.se_rms_db ?? 47), Number(hi.se_rms_db ?? 6));
  const seWorst = lerp(Number(lo.se_worst_lobe_db ?? 44), Number(hi.se_worst_lobe_db ?? 4));
  const ePeak = lerp(Number(lo.e_peak_dbuv_m ?? 107), Number(hi.e_peak_dbuv_m ?? 148));
  const fieldLo = lo.field_24x24 || synthesizeEmiField24(lo.lift_mm);
  const fieldHi = hi.field_24x24 || synthesizeEmiField24(hi.lift_mm);
  const field24 = fieldLo.map((row, r) => row.map((v, c) => lerp(v, (fieldHi[r] && fieldHi[r][c] !== undefined) ? fieldHi[r][c] : v)));

  const zDiff = Number(active.Z_diff_ohm ?? (traceMode === 'untuned' ? 119.78 : 90.13));
  const z0 = Number(active.Z_0_ohm ?? (traceMode === 'untuned' ? 57.51 : 50.14));
  const impPass = (zDiff >= 81 && zDiff <= 99) && (z0 >= 47.5 && z0 <= 52.5);
  const emiPass = seRms >= 30.0 && seWorst >= 30.0;

  return {
    trace_mode: traceMode,
    freqs_ghz: freqs,
    untuned,
    fem_tuned: tuned,
    Z_diff_ohm: zDiff,
    Z_0_ohm: z0,
    lift_mm: liftMm,
    se_rms_db: Number(seRms.toFixed(2)),
    se_worst_lobe_db: Number(seWorst.toFixed(2)),
    e_peak_dbuv_m: Number(ePeak.toFixed(2)),
    field_24x24: field24,
    sweep,
    pass: impPass && emiPass,
    overload_alarm: !(impPass && emiPass),
    imp_pass: impPass,
    emi_pass: emiPass,
  };
}

function flattenStructCases(struct) {
  if (!struct) return [];
  if (Array.isArray(struct.cases)) return struct.cases;
  const out = [];
  const src = struct.cases || struct.matrix || struct;
  if (src && typeof src === 'object') {
    for (const [k1, v1] of Object.entries(src)) {
      if (!v1 || typeof v1 !== 'object') continue;
      if (Array.isArray(v1)) {
        v1.forEach((item) => out.push({ support: k1, ...item }));
      } else if ('smt_strain_ue' in v1 || 'max_deflection_mm' in v1) {
        out.push({ _key: k1, ...v1 });
      } else {
        for (const [k2, v2] of Object.entries(v1)) {
          if (v2 && typeof v2 === 'object') {
            out.push({ support: k1, off_axis_load_n: parseFloat(k2), ...v2 });
          }
        }
      }
    }
  }
  return out;
}

export function getStructuralCase(simBundle, supportMode, loadN) {
  const list = flattenStructCases(simBundle?.structural);
  const matching = [];
  let best = null, bestDist = Infinity;
  for (const c of list) {
    const sup = c.support || c.support_config || c.config || (c._key && (
      c._key.includes('bare') ? 'bare_pcb_unsupported' : 'al6061_petg_rib_supported'
    ));
    if (sup !== supportMode) continue;
    const f = Number(c.off_axis_load_n ?? c.load_n ?? 25);
    matching.push({ ...c, support: sup, off_axis_load_n: f });
    const d = Math.abs(f - loadN);
    if (d < bestDist) { bestDist = d; best = c; }
  }
  if (!best) {
    const fb = buildFallbackSimBundle();
    return getStructuralCase(fb, supportMode, loadN);
  }
  const strain = Number(best.smt_strain_ue ?? 384);
  const sfS = Number(best.sf_static_solder ?? 2.58);
  const sfF = Number(best.sf_fatigue_5000 ?? 2.60);
  const overload = best.overload_alarm !== undefined ? Boolean(best.overload_alarm) : (strain > 500 || sfS < 2.0 || sfF < 1.5);
  return {
    support: supportMode,
    off_axis_load_n: loadN,
    bending_moment_nm: Number(best.bending_moment_nm ?? (loadN * 0.015).toFixed(3)),
    max_deflection_mm: Number(best.max_deflection_mm ?? 0.0057),
    max_pcb_vm_mpa: Number(best.max_pcb_vm_mpa ?? 8.43),
    smt_strain_ue: strain,
    sf_static_solder: sfS,
    sf_fatigue_5000: sfF,
    fatigue_life_cycles: Number(best.fatigue_life_cycles ?? 1.44e7),
    pass: !overload,
    overload_alarm: overload,
    stress_25x18: best.vm_grid_25x18_mpa || best.stress_25x18 || buildFallbackSimBundle().structural.cases[0].stress_25x18,
    deflection_25x18: best.deflection_grid_25x18_mm || best.deflection_25x18 || buildFallbackSimBundle().structural.cases[0].deflection_25x18,
    all_loads_for_support: matching.sort((a, b) => a.off_axis_load_n - b.off_axis_load_n),
    all_cases: list,
  };
}

export function getG19AndClaims(simBundle) {
  const fb = buildFallbackSimBundle();
  const parameters = Array.isArray(simBundle?.g19_parameters) && simBundle.g19_parameters.length
    ? simBundle.g19_parameters
    : fb.g19_parameters;

  let claims = fb.claim_audit.claims;
  let verdict = fb.claim_audit.verdict;
  const rawAudit = simBundle?.claim_audit;
  if (Array.isArray(rawAudit) && rawAudit.length) {
    claims = rawAudit;
  } else if (rawAudit && typeof rawAudit === 'object') {
    if (Array.isArray(rawAudit.claims) && rawAudit.claims.length) claims = rawAudit.claims;
    if (rawAudit.verdict || rawAudit.summary) verdict = rawAudit.verdict || rawAudit.summary;
  }
  return { parameters, claims, verdict };
}

function normalizeBom(raw) {
  const fb = buildFallbackBomBundle();
  if (!raw) return fb;
  const assemblies = raw.assemblies_3d || raw.assemblies || raw.parts_3d || raw.parts || fb.assemblies;
  const bom_lines = raw.smt_tht_bom || raw.bom_lines || raw.electronics_bom || raw.smt_bom || raw.bom || fb.bom_lines;
  return { source: './data/bom_bundle.json', assemblies, bom_lines };
}

function normalizeSlice(raw) {
  const fb = buildFallbackSlicePreview();
  if (!raw) return fb;
  const top = raw.enclosure_top || raw.parts?.enclosure_top || raw.top || fb.enclosure_top;
  const bottom = raw.enclosure_bottom || raw.parts?.enclosure_bottom || raw.bottom || fb.enclosure_bottom;
  return { source: './data/slice_preview_web.json', enclosure_top: top, enclosure_bottom: bottom };
}

function normalizeCnc(raw) {
  const fb = buildFallbackCncToolpath();
  if (!raw) return fb;
  return {
    source: './data/cnc_toolpath_web.json',
    operations: raw.operations || fb.operations,
    tool_table: raw.tool_table || fb.tool_table,
    stats: raw.stats || fb.stats,
    safety_notice: raw.safety_notice || raw.notice || fb.safety_notice,
    polylines: raw.polylines || raw.paths || fb.polylines,
  };
}

export async function loadAllEngineeringData() {
  const [simRaw, bomRaw, sliceRaw, cncRaw] = await Promise.all([
    fetchJsonSafe('./data/sim_bundle.json'),
    fetchJsonSafe('./data/bom_bundle.json'),
    fetchJsonSafe('./data/slice_preview_web.json'),
    fetchJsonSafe('./data/cnc_toolpath_web.json'),
  ]);

  const simBundle = simRaw ? { source: './data/sim_bundle.json', ...simRaw } : buildFallbackSimBundle();
  return {
    simBundle,
    bomBundle: normalizeBom(bomRaw),
    slicePreview: normalizeSlice(sliceRaw),
    cncToolpath: normalizeCnc(cncRaw),
    loadedSources: {
      sim: simRaw ? 'live' : 'fallback',
      bom: bomRaw ? 'live' : 'fallback',
      slice: sliceRaw ? 'live' : 'fallback',
      cnc: cncRaw ? 'live' : 'fallback',
    },
  };
}
