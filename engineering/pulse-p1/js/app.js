import * as T from '../assets/vendor/three.module.js?v=20261225';
import { OrbitControls } from '../assets/vendor/OrbitControls.js?v=20261225';
import { GLTFLoader } from '../assets/vendor/GLTFLoader.js?v=20261225';
import { RoomEnvironment } from '../assets/vendor/RoomEnvironment.js?v=20261225';

import {
  loadGzippedGLB,
  loadAllEngineeringData,
  getThermalCase,
  getSiEmiState,
  getStructuralCase,
  getG19AndClaims,
} from './data_loader.js?v=20261225';

import {
  buildPcbStackup,
  buildUsbCAssembly,
  buildRfSubsystem,
  buildPowerStage,
  buildJumperCaps,
  buildEnclosurePair,
  buildAl6061HeatsinkBaseplate,
} from './procedural_parts.js?v=20261225';

import {
  buildPowerTreeOverlay,
  buildDiffSignalOverlay,
  buildAvatarSkeletonOverlay,
  buildCollisionProxyOverlay,
  buildThermalFieldOverlay,
  buildEmiFieldOverlay,
  buildStructuralFieldOverlay,
  buildClippingSectionHelper,
  applyClipPlaneToRoot,
  buildLaserScanner,
  SelectionHalo,
  drawThermalChart,
  drawSiEmiChart,
  drawStructuralChart,
} from './physics_viz.js?v=20261225';

import { SlicePreview3D, CncToolpath3D } from './mfg_viz.js?v=20261225';
import { compileNaturalLanguage } from './nl_compiler.js?v=20261225';

const el = (id) => document.getElementById(id);
const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

const POWER_STEPS = [2.5, 4.5, 6.5, 8.0];
const LOAD_STEPS = [5, 15, 25, 35, 45];

const JOINT_SPECS = {
  ENCLOSURE_TOP:             { label: '防尘百叶上壳 (+Z)', axis: new T.Vector3(0, 0, 1), min: 0,   max: 40,  def: 40,  detents: [0, 18, 40],   tol: 1.8 },
  ENCLOSURE_BOTTOM:          { label: '加强筋底壳 (-Z)',   axis: new T.Vector3(0, 0, 1), min: -35, max: 0,   def: -26, detents: [-26, -12, 0], tol: 1.8 },
  AL6061_HEATSINK_BASEPLATE: { label: '6061-T6 铝底座 (-Z)', axis: new T.Vector3(0, 0, 1), min: -50, max: 0, def: -38, detents: [-38, -20, 0], tol: 1.8 },
  USBC_CABLE_PLUG:           { label: 'Type-C 插头 (+Y)',  axis: new T.Vector3(0, 1, 0), min: 0,   max: 28,  def: 0,   detents: [0, 14, 28],   tol: 1.5 },
  RF_SHIELD_CAN:             { label: 'RF 屏蔽罩 (+Z)',    axis: new T.Vector3(0, 0, 1), min: 0,   max: 26,  def: 0,   detents: [0, 12, 26],   tol: 1.5 },
  JUMPER_CAP_1:              { label: '跳线帽 J3 (+Z)',    axis: new T.Vector3(0, 0, 1), min: 0,   max: 22,  def: 0,   detents: [0, 10, 22],   tol: 1.2 },
  JUMPER_CAP_2:              { label: '跳线帽 J2 (+Z)',    axis: new T.Vector3(0, 0, 1), min: 0,   max: 22,  def: 0,   detents: [0, 10, 22],   tol: 1.2 },
};

const CLICK_SWITCHES = new Set(['RUN', 'KEY_GP20', 'KEY_GP21', 'KEY_GP22', 'PICO_BOOT', 'SW_MUTE']);

const CAMERA_PRESETS = {
  whole:            { label: '整机视角',   pos: [-74, -156, 130], target: [0, -2, -2] },
  stackup:          { label: '四层叠层',   pos: [-112, -138, 62], target: [0, 2, 0] },
  thermal:          { label: '热力场俯视', pos: [16, -96, 146],   target: [6, 6, 2] },
  enclosure_cutout: { label: '外壳开孔',   pos: [-52, 122, 82],   target: [0, 16, 2] },
  rf_emi:           { label: 'RF/EMI区',  pos: [-36, -78, 58],   target: [-1, -11, 4] },
  usbc:             { label: 'Type-C口',  pos: [-36, 94, 54],    target: [-1, 32, 4] },
  power:            { label: 'DC-DC电源', pos: [76, -34, 62],    target: [32, 22, 3] },
  exploded:         { label: '爆炸总成',   pos: [-152, -214, 168], target: [0, 0, 18] },
  slice:            { label: '3D打印切片', pos: [-92, -126, 94],  target: [0, 0, 6] },
  cnc:              { label: 'CNC刀路俯视', pos: [-84, -122, 104], target: [0, 0, 4] },
};

const state = {
  ready: false,
  revision: 1,
  updated_by: 'init',
  active_module: 'A',
  interaction_mode: 'orbit',
  clean_hero: false,
  g19_modal_open: false,

  // Module A
  stackup_explode: 0.0,
  exploded_ratio: 0.0,
  enclosure_xray: true,
  wireframe: false,
  clip_axis: 'off',
  clip_norm_pos: 0.0,
  enclosure_state: 'open',
  clash_count: 0,
  active_pose_joints: {
    ENCLOSURE_TOP: 40.0,
    ENCLOSURE_BOTTOM: -26.0,
    AL6061_HEATSINK_BASEPLATE: -38.0,
    USBC_CABLE_PLUG: 0.0,
    RF_SHIELD_CAN: 0.0,
    JUMPER_CAP_1: 0.0,
    JUMPER_CAP_2: 0.0,
  },
  whole_body_transform: { position_mm: [0, 0, 0], quaternion: [0, 0, 0, 1] },
  scan_assembly_count: 39,
  flash_mb: 0.0,
  gpio_readback: 0,
  selected_part_id: null,
  sw_mute_on: false,

  // Module B
  avatar_display: {
    skeleton: false,
    proxies: false,
    power: false,
    signal: false,
  },

  // Module C
  sim_field: 'none', // 'thermal' | 'si_emi' | 'structural' | 'none'
  sim_playing: false,
  sim_warmup_frac: 1.0,
  sim_params: {
    cooling: 'louvered_vias_al6061',
    power_w: 6.5,
    t_amb_c: 35,
    trace_mode: 'fem_tuned',
    lift_mm: 0.0,
    freq_ghz: 2.45,
    support: 'al6061_petg_rib_supported',
    load_n: 25,
  },
  sim_verdict: { pass: true, overload_alarm: false, summary: 'PASS · 83.9 °C < 85.0 °C' },

  // Module D
  mfg_view: 'assembly', // 'assembly' | 'slice' | 'cnc' | 'bom'
  assembly_step: 60,
  assembly_playing: false,
  slice_part: 'enclosure_bottom',
  slice_layer: 59,
  cnc_op: 'ALL',
  cnc_progress: 1.0,
  bom_cat: 'all',
  bom_query: '',

  serial_log: [],
};

// Datasets loaded from ./data/*.json (or calibrated fallbacks)
let engData = null;

// Scene & Three.js handles
let renderer, scene, camera, ctl, halo;
let rootAssembly, boardHolder, glbBoard, stackupGroup, floorGrid, floorShadow;
let powerOverlay, signalOverlay, avatarSkeleton, collisionProxies;
let thermalOverlay, emiOverlay, structuralOverlay, clipHelper, laserScanner;
let sliceViz, cncViz;
let jointMeshes = {};
let encMats = { top: null, bottom: null };
let glbNodes = [];
let boardParts = [];
let scanItems = [];
let upgradedBoardParts = [];
let assemblySequenceList = []; // 60-step ordered references
let gpioLeds = [];
let rgbLedMat = null;
let vbusRingMat = null;
let switchAnim = {};

// Animations & interaction state
let activeTweens = [];
let cameraFlight = null;
let scanRun = { active: false, paused: false, t: 0, duration: 3.6, resolve: null };
let flashRun = { active: false, phase: 'idle', t: 0 };
let ledOverrideUntil = 0;
let ledFlashGpio = -1;
let scopeMode = 'idle';
let asmPlayAccum = 0;

const raycaster = new T.Raycaster();
const pointerNDC = new T.Vector2();
const dragState = {
  active: false, kind: null, jointName: null,
  plane: new T.Plane(), startHit: new T.Vector3(), startVal: 0,
  startPos: new T.Vector3(), axisWorld: new T.Vector3(),
  downXY: [0, 0], moved: false,
};

function logSerial(line) {
  const ts = new Date().toISOString().slice(11, 19);
  state.serial_log.push(`[${ts}] ${line}`);
  if (state.serial_log.length > 160) state.serial_log.shift();
  const box = el('serial-console');
  if (box) {
    box.textContent = state.serial_log.join('\n');
    box.scrollTop = box.scrollHeight;
  }
}

function bumpRevision(by = 'ui') {
  state.revision += 1;
  state.updated_by = by;
  const b = el('rev-badge');
  if (b) b.textContent = `rev ${state.revision}`;
  const bRev = el('b-rev');
  if (bRev) bRev.textContent = `rev ${state.revision}`;
  const srcPill = el('sync-source-pill');
  if (srcPill) srcPill.textContent = by;
}

function computeEnclosureState() {
  const top = state.active_pose_joints.ENCLOSURE_TOP;
  const bot = state.active_pose_joints.ENCLOSURE_BOTTOM;
  const al = state.active_pose_joints.AL6061_HEATSINK_BASEPLATE;
  if (top <= 0.6 && bot >= -0.6 && al >= -0.6) return 'closed';
  if (top >= 35.0 && bot <= -22.0) return 'open';
  return 'partial';
}

/* ---------- Core Simulation Evaluation & UI Rendering ---------- */

function refreshSimulation(by = null) {
  if (!engData) return;
  const field = state.sim_field;
  const p = state.sim_params;

  thermalOverlay.visible = (field === 'thermal') && rootAssembly.visible;
  emiOverlay.visible = (field === 'si_emi') && rootAssembly.visible;
  structuralOverlay.visible = (field === 'structural') && rootAssembly.visible;

  const alarmBanner = el('sim-alarm-banner');
  const simPill = el('hud-sim-pill');
  const kpiGrid = el('sim-kpi-grid');
  const detailList = el('sim-detail-list');
  const chartCanvas = el('sim-chart-canvas');

  // Always compute baseline thermal/SI metrics for Inspector KPIs
  const tCase = getThermalCase(engData.simBundle, p.cooling, p.power_w, p.t_amb_c);
  const siState = getSiEmiState(engData.simBundle, p.trace_mode, p.lift_mm);
  const sCase = getStructuralCase(engData.simBundle, p.support, p.load_n);

  const curTj = tCase.t_amb_c + (tCase.t_j_max_c - tCase.t_amb_c) * state.sim_warmup_frac;
  el('kpi-tmax').textContent = `${curTj.toFixed(1)} °C`;
  el('kpi-tmax').className = curTj < 85.0 ? 'ok-txt' : 'danger-txt';
  el('kpi-zusb').textContent = `${siState.Z_diff_ohm.toFixed(2)} Ω`;
  el('kpi-zrf').textContent = `${siState.Z_0_ohm.toFixed(2)} Ω`;
  el('kpi-emi').textContent = `${siState.se_rms_db.toFixed(1)} dB`;
  el('kpi-emi').className = siState.emi_pass ? 'ok-txt' : 'danger-txt';

  if (field === 'thermal') {
    thermalOverlay.userData.applyCase(tCase, state.sim_warmup_frac);
    const livePass = curTj < 85.0;
    const overload = !livePass;
    const summary = overload
      ? `⚠ 过载告警 OVERLOAD · ${tCase.worst_ic} T_j = ${curTj.toFixed(1)} °C > 85.0 °C`
      : `PASS · ${tCase.worst_ic} T_j = ${curTj.toFixed(1)} °C < 85.0 °C (余量 +${(85 - curTj).toFixed(1)} °C)`;
    state.sim_verdict = { pass: livePass, overload_alarm: overload, summary };

    el('sim-field-pill').textContent = 'THERMAL';
    el('sim-th-badge').textContent = overload ? 'OVERLOAD' : 'PASS';
    el('sim-th-badge').className = overload ? 'pill danger' : 'pill ok';
    el('sim-kpi-title').textContent = '3D FVM 热场求解指标';
    el('sim-kpi-verdict').textContent = overload ? '⚠ OVERLOAD' : 'PASS';
    el('sim-kpi-verdict').className = overload ? 'pill danger' : 'pill ok';
    el('sim-chart-title').textContent = '瞬态升温曲线 T_j(t)';
    el('sim-chart-meta').textContent = `${p.power_w.toFixed(1)}W · ${p.t_amb_c}°C`;
    el('sim-detail-title').textContent = '6 器件热点结温明细';

    kpiGrid.innerHTML = `
      <div><span>最恶劣热点 IC</span><b>${tCase.worst_ic}</b></div>
      <div><span>稳态峰值结温 T_j</span><b class="${overload ? 'danger-txt' : 'ok-txt'}">${curTj.toFixed(2)} °C</b></div>
      <div><span>PCB L1 最高/最低</span><b>${tCase.t_board_max_c.toFixed(1)} / ${tCase.t_board_min_c.toFixed(1)} °C</b></div>
      <div><span>距 85°C 安全余量</span><b class="${overload ? 'danger-txt' : 'ok-txt'}">${(85 - curTj) >= 0 ? '+' : ''}${(85 - curTj).toFixed(2)} °C</b></div>
    `;
    detailList.innerHTML = (tCase.hotspots || []).map((h) => {
      const hT = tCase.t_amb_c + (h.t_j_c - tCase.t_amb_c) * state.sim_warmup_frac;
      const cls = hT >= h.limit_c ? 'danger-txt' : 'ok-txt';
      return `<div class="detail-row"><span>${h.id} (${h.power_w.toFixed(2)}W)</span><b class="${cls}">${hT.toFixed(1)} °C</b></div>`;
    }).join('');
    drawThermalChart(chartCanvas, tCase, state.sim_warmup_frac);

    simPill.classList.remove('hidden');
    simPill.className = overload ? 'hud-pill danger' : 'hud-pill ok';
    simPill.textContent = `THERMAL: ${curTj.toFixed(1)}°C (${p.power_w}W)`;
    alarmBanner.classList.remove('hidden');
    alarmBanner.className = overload ? 'alarm-banner overload' : 'alarm-banner pass';
    alarmBanner.textContent = summary;

  } else if (field === 'si_emi') {
    emiOverlay.userData.applyState(siState);
    const overload = siState.overload_alarm;
    const summary = overload
      ? `⚠ 告警 OVERLOAD · Z_USB=${siState.Z_diff_ohm.toFixed(1)}Ω, SE=${siState.se_rms_db.toFixed(1)} dB (<30 dB)`
      : `PASS · Z_USB=${siState.Z_diff_ohm.toFixed(2)}Ω, Z_RF=${siState.Z_0_ohm.toFixed(2)}Ω, SE=${siState.se_rms_db.toFixed(1)} dB`;
    state.sim_verdict = { pass: !overload, overload_alarm: overload, summary };

    el('sim-field-pill').textContent = 'SI / EMI';
    el('sim-emi-badge').textContent = overload ? 'OVERLOAD' : 'PASS';
    el('sim-emi-badge').className = overload ? 'pill danger' : 'pill ok';
    el('sim-kpi-title').textContent = '2D Q1-FEM 阻抗 & Helmholtz EMI';
    el('sim-kpi-verdict').textContent = overload ? '⚠ OVERLOAD' : 'PASS';
    el('sim-kpi-verdict').className = overload ? 'pill danger' : 'pill ok';
    el('sim-chart-title').textContent = 'S11 回波损耗曲线 (0.1–5 GHz)';
    el('sim-chart-meta').textContent = `${p.freq_ghz.toFixed(2)} GHz · Lift ${p.lift_mm.toFixed(1)}mm`;
    el('sim-detail-title').textContent = '屏蔽罩抬升 SE 扫描点';

    kpiGrid.innerHTML = `
      <div><span>USB 差分阻抗</span><b class="${(siState.Z_diff_ohm >= 81 && siState.Z_diff_ohm <= 99) ? 'ok-txt' : 'danger-txt'}">${siState.Z_diff_ohm.toFixed(2)} Ω</b></div>
      <div><span>2.45G RF 阻抗</span><b class="${(siState.Z_0_ohm >= 47.5 && siState.Z_0_ohm <= 52.5) ? 'ok-txt' : 'danger-txt'}">${siState.Z_0_ohm.toFixed(2)} Ω</b></div>
      <div><span>SE_rms / 最劣波瓣</span><b class="${siState.emi_pass ? 'ok-txt' : 'danger-txt'}">${siState.se_rms_db.toFixed(1)} / ${siState.se_worst_lobe_db.toFixed(1)} dB</b></div>
      <div><span>近场辐射峰值</span><b class="${siState.emi_pass ? 'ok-txt' : 'danger-txt'}">${siState.e_peak_dbuv_m.toFixed(1)} dBµV/m</b></div>
    `;
    detailList.innerHTML = (siState.sweep || []).map((pt) => {
      const ok = pt.se_rms_db >= 30;
      return `<div class="detail-row"><span>Lift ${pt.lift_mm} mm</span><b class="${ok ? 'ok-txt' : 'danger-txt'}">SE ${pt.se_rms_db.toFixed(1)} dB (${pt.e_peak_dbuv_m.toFixed(1)} dBµV/m)</b></div>`;
    }).join('');
    drawSiEmiChart(chartCanvas, siState, p.freq_ghz);

    simPill.classList.remove('hidden');
    simPill.className = overload ? 'hud-pill danger' : 'hud-pill ok';
    simPill.textContent = `EMI: SE ${siState.se_rms_db.toFixed(1)}dB (Lift ${p.lift_mm.toFixed(1)}mm)`;
    alarmBanner.classList.remove('hidden');
    alarmBanner.className = overload ? 'alarm-banner overload' : 'alarm-banner pass';
    alarmBanner.textContent = summary;

  } else if (field === 'structural') {
    structuralOverlay.userData.applyCase(sCase);
    const overload = sCase.overload_alarm;
    const summary = overload
      ? `⚠ 结构过载 OVERLOAD · 应变 ${sCase.smt_strain_ue.toFixed(0)} με > 500 με (SF_s=${sCase.sf_static_solder.toFixed(2)})`
      : `PASS · 应变 ${sCase.smt_strain_ue.toFixed(0)} με ≤ 500 με · SF_s=${sCase.sf_static_solder.toFixed(2)} · SF_f=${sCase.sf_fatigue_5000.toFixed(2)}`;
    state.sim_verdict = { pass: !overload, overload_alarm: overload, summary };

    el('sim-field-pill').textContent = 'STRUCTURAL';
    el('sim-str-badge').textContent = overload ? 'OVERLOAD' : 'PASS';
    el('sim-str-badge').className = overload ? 'pill danger' : 'pill ok';
    el('sim-kpi-title').textContent = 'Q4-FEA 弯折刚度 & SAC305 疲劳';
    el('sim-kpi-verdict').textContent = overload ? '⚠ OVERLOAD' : 'PASS';
    el('sim-kpi-verdict').className = overload ? 'pill danger' : 'pill ok';
    el('sim-chart-title').textContent = 'SMT 主应变 vs 偏心载荷 (5–45N)';
    el('sim-chart-meta').textContent = `${p.load_n} N · M=${sCase.bending_moment_nm.toFixed(3)} N·m`;
    el('sim-detail-title').textContent = '力学安全系数明细';

    kpiGrid.innerHTML = `
      <div><span>最大弯折挠度 |w|</span><b>${sCase.max_deflection_mm.toFixed(4)} mm</b></div>
      <div><span>FR-4 von Mises 应力</span><b>${sCase.max_pcb_vm_mpa.toFixed(2)} MPa</b></div>
      <div><span>SMT 引脚主应变</span><b class="${sCase.smt_strain_ue <= 500 ? 'ok-txt' : 'danger-txt'}">${sCase.smt_strain_ue.toFixed(1)} με</b></div>
      <div><span>焊点静/疲劳 SF</span><b class="${(!overload) ? 'ok-txt' : 'danger-txt'}">${sCase.sf_static_solder.toFixed(2)} / ${sCase.sf_fatigue_5000.toFixed(2)}</b></div>
    `;
    detailList.innerHTML = `
      <div class="detail-row"><span>偏心弯矩 M (@15mm)</span><b>${sCase.bending_moment_nm.toFixed(3)} N·m</b></div>
      <div class="detail-row"><span>Basquin-Goodman 寿命</span><b class="${sCase.fatigue_life_cycles >= 5000 ? 'ok-txt' : 'danger-txt'}">${sCase.fatigue_life_cycles.toExponential(2)} cyc</b></div>
      <div class="detail-row"><span>IPC-9704 应变门槛</span><b>≤ 500.0 με</b></div>
      <div class="detail-row"><span>静态/疲劳安全系数</span><b>SF_s ≥ 2.0 / SF_f ≥ 1.5</b></div>
    `;
    drawStructuralChart(chartCanvas, sCase);

    simPill.classList.remove('hidden');
    simPill.className = overload ? 'hud-pill danger' : 'hud-pill ok';
    simPill.textContent = `STRUCT: ${sCase.smt_strain_ue.toFixed(0)}με (${p.load_n}N)`;
    alarmBanner.classList.remove('hidden');
    alarmBanner.className = overload ? 'alarm-banner overload' : 'alarm-banner pass';
    alarmBanner.textContent = summary;

  } else {
    simPill.classList.add('hidden');
    alarmBanner.classList.add('hidden');
  }

  if (by) bumpRevision(by);
}

/* ---------- Core UI & Scene Sync ---------- */

function syncUI() {
  state.enclosure_state = computeEnclosureState();
  el('kpi-enc').textContent = state.enclosure_state.toUpperCase();
  el('kpi-enc').className = state.enclosure_state === 'closed' ? 'ok-txt' : '';
  const bEnc = el('b-enc');
  if (bEnc) bEnc.textContent = state.enclosure_state.toUpperCase();

  const vbusOk = state.active_pose_joints.USBC_CABLE_PLUG < 2.0;
  el('kpi-vbus').textContent = vbusOk ? '5.01 V (OK)' : '0.00 V (UNPLUG)';
  el('kpi-vbus').className = vbusOk ? 'ok-txt' : 'warn-txt';
  if (vbusRingMat) {
    vbusRingMat.emissiveIntensity = vbusOk ? 1.8 : 0.08;
    vbusRingMat.color.setHex(vbusOk ? 0x22d3ee : 0x475569);
  }

  // Clash pill
  const clashTxt = `CLASH: ${state.clash_count}`;
  el('hud-clash-badge').textContent = clashTxt;
  el('hud-clash-badge').className = state.clash_count === 0 ? 'hud-pill ok' : 'hud-pill danger';
  const acp = el('avatar-clash-pill');
  if (acp) { acp.textContent = clashTxt; acp.className = state.clash_count === 0 ? 'pill ok' : 'pill danger'; }

  el('hud-mode-badge').textContent = `MOD ${state.active_module} · ${state.interaction_mode.toUpperCase()}`;
  el('hud-parts-badge').textContent = state.active_module === 'D' && state.mfg_view === 'assembly'
    ? `STEP: ${state.assembly_step} / 60`
    : `PARTS: ${state.scan_assembly_count} / 39`;

  // Module tabs & panes
  document.querySelectorAll('.mod-tab').forEach((t) => {
    const on = t.dataset.mod === state.active_module;
    t.classList.toggle('active', on);
    t.setAttribute('aria-selected', String(on));
  });
  document.querySelectorAll('.mod-pane').forEach((p) => {
    p.classList.toggle('active', p.dataset.pane === state.active_module);
  });
  el('right-ab-wrap').classList.toggle('hidden', state.active_module === 'C' || state.active_module === 'D');
  el('right-c-wrap').classList.toggle('hidden', state.active_module !== 'C');
  el('right-d-wrap').classList.toggle('hidden', state.active_module !== 'D');

  // Module A controls
  document.querySelectorAll('.mode-btn').forEach((b) => b.classList.toggle('active', b.dataset.mode === state.interaction_mode));
  const slS = el('sl-stackup');
  if (slS && !slS.matches(':active')) slS.value = Math.round(state.stackup_explode * 100);
  el('val-stackup').textContent = `${Math.round(state.stackup_explode * 100)}%`;

  const slE = el('sl-explode');
  if (slE && !slE.matches(':active')) slE.value = Math.round(state.exploded_ratio * 100);
  el('val-explode').textContent = `${Math.round(state.exploded_ratio * 100)}%`;

  document.querySelectorAll('.clip-btn').forEach((b) => b.classList.toggle('active', b.dataset.axis === state.clip_axis));
  const slClip = el('sl-clip');
  if (slClip) {
    slClip.disabled = state.clip_axis === 'off';
    if (!slClip.matches(':active')) slClip.value = Math.round(state.clip_norm_pos * 100);
  }
  el('tog-enc-xray').checked = state.enclosure_xray;
  el('tog-wire').checked = state.wireframe;

  for (const [k, v] of Object.entries(state.active_pose_joints)) {
    const inp = el(`jsl-${k}`);
    const out = el(`jval-${k}`);
    if (inp && !inp.matches(':active')) inp.value = v.toFixed(1);
    if (out) out.textContent = `${v.toFixed(1)} mm`;
  }

  // Module B controls
  el('tog-skeleton').checked = state.avatar_display.skeleton;
  el('tog-proxies').checked = state.avatar_display.proxies;
  el('tog-power').checked = state.avatar_display.power;
  el('tog-signal').checked = state.avatar_display.signal;

  // Module C controls
  document.querySelectorAll('.sim-tab').forEach((b) => b.classList.toggle('active', b.dataset.field === state.sim_field));
  const activeSimPane = state.sim_field === 'none' ? 'thermal' : state.sim_field;
  document.querySelectorAll('.sim-ctrl-pane').forEach((p) => p.classList.toggle('active', p.dataset.simPane === activeSimPane));
  document.querySelectorAll('.th-cool-btn').forEach((b) => b.classList.toggle('active', b.dataset.cool === state.sim_params.cooling));
  document.querySelectorAll('.th-amb-btn').forEach((b) => b.classList.toggle('active', Number(b.dataset.amb) === state.sim_params.t_amb_c));
  document.querySelectorAll('.emi-trace-btn').forEach((b) => b.classList.toggle('active', b.dataset.trace === state.sim_params.trace_mode));
  document.querySelectorAll('.str-sup-btn').forEach((b) => b.classList.toggle('active', b.dataset.sup === state.sim_params.support));

  const pIdx = POWER_STEPS.indexOf(state.sim_params.power_w);
  if (pIdx >= 0 && !el('sl-power').matches(':active')) el('sl-power').value = pIdx;
  el('val-power').textContent = `${state.sim_params.power_w.toFixed(1)} W`;
  el('btn-sim-play').textContent = state.sim_playing ? '⏸ 暂停回放' : '▶ 瞬态升温回放';

  if (!el('sl-emi-lift').matches(':active')) el('sl-emi-lift').value = state.sim_params.lift_mm.toFixed(1);
  el('val-emi-lift').textContent = `${state.sim_params.lift_mm.toFixed(1)} mm`;
  if (!el('sl-emi-freq').matches(':active')) el('sl-emi-freq').value = state.sim_params.freq_ghz.toFixed(2);
  el('val-emi-freq').textContent = `${state.sim_params.freq_ghz.toFixed(2)} GHz`;

  const lIdx = LOAD_STEPS.indexOf(state.sim_params.load_n);
  if (lIdx >= 0 && !el('sl-str-load').matches(':active')) el('sl-str-load').value = lIdx;
  el('val-str-load').textContent = `${state.sim_params.load_n} N`;

  // Module D controls
  document.querySelectorAll('.mfg-tab').forEach((b) => b.classList.toggle('active', b.dataset.mfg === state.mfg_view));
  document.querySelectorAll('.mfg-ctrl-pane').forEach((p) => p.classList.toggle('active', p.dataset.mfgPane === state.mfg_view));
  el('mfg-view-pill').textContent = state.mfg_view.toUpperCase();
  if (!el('sl-asm').matches(':active')) el('sl-asm').value = state.assembly_step;
  el('val-asm').textContent = `Step ${state.assembly_step} / 60`;
  el('asm-step-pill').textContent = `${state.assembly_step} / 60`;
  el('btn-asm-play').textContent = state.assembly_playing ? '⏸ 暂停装配' : '▶ 播放装配';

  // Flash & GPIO UI
  el('val-flash-mb').textContent = `${state.flash_mb.toFixed(2)} / 2.00 MB`;
  el('flash-fill').style.width = `${(state.flash_mb / 2.0) * 100}%`;
  el('val-gpio-cnt').textContent = `${state.gpio_readback} / 26`;
  const dots = el('gpio-dots')?.children;
  if (dots) {
    for (let i = 0; i < dots.length; i++) {
      dots[i].classList.toggle('pass', i < state.gpio_readback);
      dots[i].classList.toggle('active', i === state.gpio_readback - 1 && flashRun.active);
    }
  }
}

function applyTransforms() {
  if (renderer && renderer.shadowMap) renderer.shadowMap.needsUpdate = true;
  const s = state.stackup_explode;
  const ex = state.exploded_ratio;
  const inAsmMode = state.active_module === 'D' && state.mfg_view === 'assembly' && state.assembly_step < 60;

  if (stackupGroup) stackupGroup.userData.updatePeel(s);
  const p1Board = glbNodes[0];
  if (p1Board && !inAsmMode) p1Board.visible = s < 0.08;

  const topStackOffset = 22.0 * s;
  const botStackOffset = -22.0 * s;

  if (!scanRun.active) {
    for (const n of boardParts) {
      if (n.name === 'PICO_USB') { n.visible = false; continue; }
      if (!inAsmMode) n.visible = true;
      const zTravel = n.userData.travel_mm || 0;
      const k = clamp(ex * 1.18 - 0.18 * (1 - Math.abs(zTravel) / 75), 0, 1);
      const smoothK = k * k * (3 - 2 * k);
      const isChildOfPico = n.parent && n.parent.name === 'A1_PICO';
      const stackShift = isChildOfPico ? 0 : (n.name.startsWith('STANDOFF_') ? botStackOffset : topStackOffset);
      let plungerMm = switchAnim[n.name]?.zOffsetMm || 0;
      n.position.y = n.userData.rest.y + (zTravel * smoothK + stackShift + plungerMm) * 0.001;
      if (n.name === 'SW_MUTE') n.position.x = n.userData.rest.x + (state.sw_mute_on ? 0.0024 : 0.0);
    }
  }

  const picoNode = glbNodes.find((n) => n.name === 'A1_PICO');
  const picoLiftMm = picoNode ? (picoNode.position.y - picoNode.userData.rest.y) * 1000.0 : topStackOffset;
  for (const part of upgradedBoardParts) {
    if (!scanRun.active && !inAsmMode) part.visible = true;
    const isOnPico = ['USBC_RECEPTACLE', 'U2_RF_SOC', 'RF_CERAMIC_ANT'].includes(part.name);
    const baseLift = isOnPico ? picoLiftMm : topStackOffset;
    const zTravel = part.userData.travel_mm || 0;
    const exShift = isOnPico ? zTravel * ex * 0.5 : zTravel * ex;
    if (!scanRun.active) part.position.z = part.userData.restPos.z + baseLift + exShift;
  }

  const jv = state.active_pose_joints;
  if (jointMeshes.ENCLOSURE_TOP) {
    if (!inAsmMode) jointMeshes.ENCLOSURE_TOP.visible = true;
    jointMeshes.ENCLOSURE_TOP.position.z = jv.ENCLOSURE_TOP;
  }
  if (jointMeshes.ENCLOSURE_BOTTOM) {
    if (!inAsmMode) jointMeshes.ENCLOSURE_BOTTOM.visible = true;
    jointMeshes.ENCLOSURE_BOTTOM.position.z = jv.ENCLOSURE_BOTTOM;
  }
  if (jointMeshes.AL6061_HEATSINK_BASEPLATE) {
    if (!inAsmMode) jointMeshes.AL6061_HEATSINK_BASEPLATE.visible = true;
    jointMeshes.AL6061_HEATSINK_BASEPLATE.position.z = jv.AL6061_HEATSINK_BASEPLATE;
  }
  if (jointMeshes.USBC_CABLE_PLUG) {
    if (!inAsmMode) jointMeshes.USBC_CABLE_PLUG.visible = true;
    jointMeshes.USBC_CABLE_PLUG.position.y = jointMeshes.USBC_CABLE_PLUG.userData.restPos.y + jv.USBC_CABLE_PLUG;
    jointMeshes.USBC_CABLE_PLUG.position.z = jointMeshes.USBC_CABLE_PLUG.userData.restPos.z + picoLiftMm;
  }
  if (jointMeshes.RF_SHIELD_CAN) {
    if (!inAsmMode) jointMeshes.RF_SHIELD_CAN.visible = true;
    jointMeshes.RF_SHIELD_CAN.position.z = jointMeshes.RF_SHIELD_CAN.userData.restPos.z + jv.RF_SHIELD_CAN + picoLiftMm;
  }
  if (jointMeshes.JUMPER_CAP_1) {
    if (!inAsmMode) jointMeshes.JUMPER_CAP_1.visible = true;
    const j3Node = glbNodes.find((n) => n.name === 'J3_DEBUG');
    const j3Lift = j3Node ? (j3Node.position.y - j3Node.userData.rest.y) * 1000 : topStackOffset;
    jointMeshes.JUMPER_CAP_1.position.z = jointMeshes.JUMPER_CAP_1.userData.restPos.z + jv.JUMPER_CAP_1 + j3Lift;
  }
  if (jointMeshes.JUMPER_CAP_2) {
    if (!inAsmMode) jointMeshes.JUMPER_CAP_2.visible = true;
    const j2Node = glbNodes.find((n) => n.name === 'J2_RIGHT');
    const j2Lift = j2Node ? (j2Node.position.y - j2Node.userData.rest.y) * 1000 : topStackOffset;
    jointMeshes.JUMPER_CAP_2.position.z = jointMeshes.JUMPER_CAP_2.userData.restPos.z + jv.JUMPER_CAP_2 + j2Lift;
  }

  // Apply 60-step sequential assembly visibility & seating lift when scrubbing Module D assembly
  if (inAsmMode && assemblySequenceList.length) {
    const step = state.assembly_step;
    assemblySequenceList.forEach((entry, idx) => {
      const orderNum = Math.round(((idx + 1) / assemblySequenceList.length) * 60);
      const vis = orderNum <= step;
      if (entry.obj) entry.obj.visible = vis;
      if (vis && orderNum === step && entry.obj && entry.kind === 'joint') {
        entry.obj.position.z += entry.liftSign * 6.0;
      }
    });
    const curIdx = clamp(Math.floor((step / 60) * assemblySequenceList.length) - 1, 0, assemblySequenceList.length - 1);
    const curLabel = step === 0 ? '待装配 (0 / 60)' : (assemblySequenceList[curIdx]?.label || 'COMPLETE');
    const asmLbl = el('asm-cur-part');
    if (asmLbl) asmLbl.textContent = `当前部件：${curLabel}`;
  } else {
    const asmLbl = el('asm-cur-part');
    if (asmLbl) asmLbl.textContent = '当前部件：全部 60 装配总成已就位';
  }

  // Enclosure material opacity
  if (encMats.top && encMats.bottom) {
    encMats.top.opacity = state.enclosure_xray ? 0.40 : 0.92;
    encMats.bottom.opacity = state.enclosure_xray ? 0.48 : 0.94;
    encMats.top.depthWrite = !state.enclosure_xray;
    encMats.bottom.depthWrite = !state.enclosure_xray;
  }

  // Studio floor always safely beneath lowest piece (no clipping!)
  const lowestZ = rootAssembly.visible
    ? Math.min(-18.0, -16.2 + jv.AL6061_HEATSINK_BASEPLATE - 2.5, -10.0 + jv.ENCLOSURE_BOTTOM - 2.5, -24.0 * s - 10.0)
    : -1.5;
  if (floorGrid) floorGrid.position.z = lowestZ;
  if (floorShadow) floorShadow.position.z = lowestZ + 0.08;

  // Module B avatar overlays
  if (avatarSkeleton) avatarSkeleton.visible = state.avatar_display.skeleton && rootAssembly.visible;
  if (collisionProxies) {
    collisionProxies.visible = state.avatar_display.proxies && rootAssembly.visible;
    state.clash_count = collisionProxies.userData.update(jv, s);
  }
  if (powerOverlay) powerOverlay.visible = state.avatar_display.power && rootAssembly.visible;
  if (signalOverlay) signalOverlay.visible = state.avatar_display.signal && rootAssembly.visible;
}

/* ---------- Tween & Camera Helpers ---------- */

function tweenValue(from, to, durationSec, onUpdate, key = null) {
  if (key) {
    for (let i = activeTweens.length - 1; i >= 0; i--) {
      if (activeTweens[i].key === key) {
        activeTweens[i].resolve();
        activeTweens.splice(i, 1);
      }
    }
  }
  return new Promise((resolve) => {
    if (durationSec <= 0.01 || Math.abs(to - from) < 1e-4) {
      onUpdate(to);
      resolve();
      return;
    }
    activeTweens.push({ key, from, to, t0: performance.now() / 1000, dur: durationSec, onUpdate, resolve });
  });
}

function setCameraPreset(name, duration = 0.68) {
  const pre = CAMERA_PRESETS[name];
  if (!pre) return;
  const lbl = el('cam-label');
  if (lbl) lbl.textContent = pre.label;
  document.querySelectorAll('#preset-grid .chip-btn').forEach((b) => {
    b.classList.toggle('active', b.dataset.preset === name);
  });
  const toPos = new T.Vector3(...pre.pos);
  const toTarget = new T.Vector3(...pre.target);
  if (duration <= 0.01) {
    camera.position.copy(toPos);
    ctl.target.copy(toTarget);
    cameraFlight = null;
    ctl.update();
    return;
  }
  cameraFlight = { fromPos: camera.position.clone(), toPos, fromTarget: ctl.target.clone(), toTarget, t0: performance.now() / 1000, dur: duration };
}

/* ---------- Public Workspace Controllers (wired to UI + window.CANTUS_ENG) ---------- */

function setModule(mod) {
  const m = String(mod || 'A').toUpperCase();
  if (!['A', 'B', 'C', 'D'].includes(m)) return;
  state.active_module = m;

  // Switching out of Module D restores main 3D assembly cleanly
  if (m !== 'D') {
    rootAssembly.visible = true;
    if (sliceViz) { sliceViz.group.visible = false; sliceViz.playing = false; }
    if (cncViz) { cncViz.group.visible = false; cncViz.playing = false; }
    state.assembly_playing = false;
  } else {
    setMfgView(state.mfg_view, { quiet: true });
  }

  // Entering Module C activates Thermal field if currently 'none'
  if (m === 'C' && state.sim_field === 'none') {
    state.sim_field = 'thermal';
  }

  applyTransforms();
  refreshSimulation();
  bumpRevision('module_switch');
  syncUI();
}

function setMode(mode) {
  if (!['orbit', 'drag_whole', 'drag_part', 'explode'].includes(mode)) return;
  state.interaction_mode = mode;
  bumpRevision('mode_switch');
  syncUI();
  const tips = {
    orbit: '轨道观察：左键旋转 · 滚轮缩放 · 右键平移 · 单击部件描边检视',
    drag_whole: '整机 6-DoF：按住主板拖动平移（Shift 升降 Z / Alt 旋转），空白处拖旋转视角',
    drag_part: '零件拖拽/按键：拖上/底壳、6061铝底座、Type-C插头、屏蔽罩、跳线帽；点击按键触发串口',
    explode: '叠层/剖切拆解：滑块展开 4 层 PCB 或启用 X/Y/Z 3D 实时剖切面',
  };
  el('hud-caption').textContent = tips[mode];
}

function setJoint(name, valueMm, opts = {}) {
  const spec = JOINT_SPECS[name];
  if (!spec) return Promise.resolve();
  const clamped = clamp(Number(valueMm), spec.min, spec.max);
  const dur = opts.duration ?? 0.6;
  const from = state.active_pose_joints[name];
  return tweenValue(from, clamped, dur, (v) => {
    state.active_pose_joints[name] = Number(v.toFixed(2));
    if (name === 'RF_SHIELD_CAN') {
      state.sim_params.lift_mm = state.active_pose_joints[name];
      refreshSimulation();
    }
    applyTransforms();
    syncUI();
  }, `joint:${name}`).then(() => {
    bumpRevision(opts.by || 'api');
    syncUI();
  });
}

function setClipPlane(axis = 'off', normPos = 0.0) {
  const a = String(axis || 'off').toLowerCase();
  state.clip_axis = ['x', 'y', 'z'].includes(a) ? a : 'off';
  state.clip_norm_pos = clamp(Number(normPos) || 0, -1, 1);

  const res = clipHelper.update(state.clip_axis, state.clip_norm_pos);
  renderer.localClippingEnabled = res.enabled;
  applyClipPlaneToRoot(rootAssembly, res.enabled ? clipHelper.plane : null);

  el('clip-badge').textContent = res.enabled ? `CLIP ${state.clip_axis.toUpperCase()}` : 'CLIP OFF';
  el('val-clip').textContent = res.enabled ? `${res.posMm.toFixed(1)} mm` : '0.0 mm';
  bumpRevision('clip_plane');
  syncUI();
  return { axis: state.clip_axis, norm_pos: state.clip_norm_pos, pos_mm: Number(res.posMm.toFixed(2)) };
}

function setAvatarDisplay(opts = {}) {
  if ('skeleton' in opts) state.avatar_display.skeleton = Boolean(opts.skeleton);
  if ('proxies' in opts) state.avatar_display.proxies = Boolean(opts.proxies);
  if ('power' in opts) state.avatar_display.power = Boolean(opts.power);
  if ('signal' in opts) state.avatar_display.signal = Boolean(opts.signal);
  applyTransforms();
  bumpRevision('avatar_display');
  syncUI();
  return { ...state.avatar_display };
}

function setSimField(field) {
  const f = ['thermal', 'si_emi', 'structural', 'none'].includes(field) ? field : 'none';
  state.sim_field = f;
  if (f !== 'none') {
    rootAssembly.visible = true;
    if (sliceViz) sliceViz.group.visible = false;
    if (cncViz) cncViz.group.visible = false;
  }
  refreshSimulation('sim_slider');
  applyTransforms();
  syncUI();
  return { field: state.sim_field, verdict: state.sim_verdict };
}

function setSimParams(params = {}) {
  if (!params || typeof params !== 'object') return state.sim_params;
  const p = state.sim_params;
  if (params.cooling && ['bare_pcb', 'sealed_enclosure', 'louvered_vias_al6061'].includes(params.cooling)) p.cooling = params.cooling;
  if (params.power_w !== undefined) p.power_w = Number(params.power_w);
  if (params.t_amb_c !== undefined) p.t_amb_c = Number(params.t_amb_c);
  if (params.trace_mode && ['untuned', 'fem_tuned'].includes(params.trace_mode)) p.trace_mode = params.trace_mode;
  if (params.lift_mm !== undefined) {
    p.lift_mm = clamp(Number(params.lift_mm), 0, 26);
    state.active_pose_joints.RF_SHIELD_CAN = p.lift_mm;
  }
  if (params.freq_ghz !== undefined) p.freq_ghz = clamp(Number(params.freq_ghz), 0.1, 5.0);
  if (params.support && ['bare_pcb_unsupported', 'al6061_petg_rib_supported'].includes(params.support)) p.support = params.support;
  if (params.load_n !== undefined) p.load_n = Number(params.load_n);

  applyTransforms();
  refreshSimulation('sim_slider');
  syncUI();
  return { ...state.sim_params, verdict: state.sim_verdict };
}

function toggleSimPlayback(play) {
  const next = play !== undefined ? Boolean(play) : !state.sim_playing;
  state.sim_playing = next;
  if (next && state.sim_warmup_frac >= 0.99) state.sim_warmup_frac = 0.0;
  syncUI();
  return state.sim_playing;
}

function resetSim() {
  state.sim_playing = false;
  state.sim_warmup_frac = 1.0;
  state.sim_params = {
    cooling: 'louvered_vias_al6061',
    power_w: 6.5,
    t_amb_c: 35,
    trace_mode: 'fem_tuned',
    lift_mm: 0.0,
    freq_ghz: 2.45,
    support: 'al6061_petg_rib_supported',
    load_n: 25,
  };
  state.active_pose_joints.RF_SHIELD_CAN = 0.0;
  applyTransforms();
  refreshSimulation('sim_reset');
  syncUI();
  logSerial('[SIM] Multi-physics parameters reset to locked G19 baseline (6.5W / 35°C / AL6061 / 25N).');
}

function openG19Modal(open) {
  const show = open !== undefined ? Boolean(open) : !state.g19_modal_open;
  state.g19_modal_open = show;
  el('g19-modal').classList.toggle('hidden', !show);
  if (show) renderG19ModalContent();
  return show;
}

function renderG19ModalContent() {
  if (!engData) return;
  const { parameters, claims, verdict } = getG19AndClaims(engData.simBundle);
  el('g19-verdict-line').textContent = verdict;
  el('g19-param-tbody').innerHTML = parameters.map((row) => `
    <tr>
      <td><b>${row.parameter || row.name || ''}</b></td>
      <td><code>${row.value ?? ''}</code></td>
      <td>${row.unit || ''}</td>
      <td>${row.tolerance_or_limit || row.limit || ''}</td>
      <td>${row.basis_standard || row.standard || ''}</td>
    </tr>
  `).join('');
  el('g19-claim-list').innerHTML = claims.map((c, idx) => `
    <div class="claim-card">
      <div class="claim-top">
        <span>${c.id || `C${idx + 1}`} · ${c.title || c.claim || ''}</span>
        <span class="pill ok">${c.status || c.verdict || 'PASS'}</span>
      </div>
      <div class="claim-detail">${c.evidence || c.detail || c.rationale || ''}</div>
    </div>
  `).join('');
}

/* ---------- Module D: Assembly, Slice, CNC & BOM ---------- */

function renderMfgRightPanel() {
  if (!engData) return;
  const body = el('mfg-right-body');
  const title = el('mfg-right-title');
  const pill = el('mfg-right-pill');

  if (state.mfg_view === 'slice') {
    const info = sliceViz.getInfo();
    const st = info.stats || {};
    title.textContent = 'PrusaSlicer PETG 切片统计';
    pill.textContent = `${info.layer} / ${info.totalLayers} 层`;
    body.innerHTML = `
      <div class="ins-kv">
        <div><span>当前部件</span><b>${info.part === 'enclosure_top' ? '上壳 TOP' : '底壳 BOTTOM'}</b></div>
        <div><span>当前层高 Z</span><b>${Number(info.zMm).toFixed(2)} mm</b></div>
        <div><span>耗材质量</span><b>${st.filament_g ?? 29.45} g PETG</b></div>
        <div><span>预计打印耗时</span><b>${st.print_time ?? '3h 04m'}</b></div>
      </div>
    `;
    el('slice-stats').innerHTML = `
      <div><span>总耗材(上下壳)</span><b>56.03 g PETG</b></div>
      <div><span>总耗时</span><b>5h 53m</b></div>
    `;
  } else if (state.mfg_view === 'cnc') {
    const st = engData.cncToolpath.stats || {};
    const tools = engData.cncToolpath.tool_table || [];
    title.textContent = '6061-T6 铝底座刀具表';
    pill.textContent = `${Math.round(state.cnc_progress * 100)}%`;
    body.innerHTML = `
      <div class="ins-kv">
        <div><span>毛坯材料</span><b>${st.material || 'AL6061-T6'}</b></div>
        <div><span>控制器兼容</span><b>${st.controller || 'LinuxCNC/UGS'}</b></div>
      </div>
      ${tools.map((t) => `<div class="detail-row"><span>${t.tool} · ${t.desc || t.name || ''}</span><b>${t.rpm || 12000} RPM</b></div>`).join('')}
    `;
  } else {
    title.textContent = '脉冲板 60 件装配工艺摘要';
    pill.textContent = `STEP ${state.assembly_step}/60`;
    body.innerHTML = `
      <div class="ins-kv">
        <div><span>4层 PCB 叠层</span><b>99×69.5×1.6mm</b></div>
        <div><span>贴片 / 直插 BOM</span><b>${engData.bomBundle.bom_lines.length} 类器件</b></div>
        <div><span>外壳制造</span><b>PETG 0.2mm FDM</b></div>
        <div><span>散热底座</span><b>6061-T6 3轴CNC</b></div>
      </div>
    `;
  }
}

function renderBomList() {
  if (!engData) return;
  const q = state.bom_query.trim().toLowerCase();
  const cat = state.bom_cat;
  const rows = [];

  if (cat === 'all' || cat === 'electronics') {
    for (const b of engData.bomBundle.bom_lines) {
      rows.push({
        title: `${b.designator} ×${b.qty}`,
        subL: `${b.comment} · ${b.mpn || b.lcsc || ''}`,
        subR: b.unit_price_usd ? `$${Number(b.unit_price_usd).toFixed(3)}` : (b.footprint || ''),
        search: `${b.designator} ${b.comment} ${b.mpn} ${b.lcsc} ${b.footprint}`.toLowerCase(),
      });
    }
  }
  if (cat === 'all' || cat === 'pcb' || cat === 'mechanical') {
    for (const a of engData.bomBundle.assemblies) {
      const aCat = a.category || (String(a.layer || '').includes('PCB') ? 'pcb' : 'mechanical');
      if (cat !== 'all' && aCat !== cat) continue;
      rows.push({
        title: `#${a.assembly_order ?? '-'} ${a.id || a.name}`,
        subL: `${a.layer || ''} · ${a.material || ''}`,
        subR: a.power_w ? `${a.power_w}W` : aCat.toUpperCase(),
        search: `${a.id || a.name} ${a.layer} ${a.material} ${aCat}`.toLowerCase(),
      });
    }
  }

  const filtered = q ? rows.filter((r) => r.search.includes(q)) : rows;
  el('bom-count-pill').textContent = `${filtered.length} 项`;
  el('bom-total-pill').textContent = `${filtered.length} / ${rows.length}`;
  el('bom-list').innerHTML = filtered.slice(0, 80).map((r) => `
    <div class="bom-item">
      <div class="bom-item-top"><span>${r.title}</span><span class="pill">${r.subR}</span></div>
      <div class="bom-item-sub"><span>${r.subL}</span></div>
    </div>
  `).join('') || '<div class="ins-meta">无匹配物料</div>';
}

function setMfgView(mode, opts = {}) {
  const m = ['assembly', 'slice', 'cnc', 'bom'].includes(mode) ? mode : 'assembly';
  state.mfg_view = m;
  if (!opts.quiet) state.active_module = 'D';

  const isSlice = m === 'slice';
  const isCnc = m === 'cnc';
  rootAssembly.visible = !isSlice && !isCnc;
  if (sliceViz) { sliceViz.group.visible = isSlice; if (!isSlice) sliceViz.playing = false; }
  if (cncViz) { cncViz.group.visible = isCnc; if (!isCnc) cncViz.playing = false; }

  if (isSlice) {
    setCameraPreset('slice', 0.55);
    const info = sliceViz.getInfo();
    el('sl-slice').max = Math.max(1, info.totalLayers);
    el('sl-slice').value = info.layer;
    el('val-slice').textContent = `${info.layer} / ${info.totalLayers}`;
    el('slice-z-pill').textContent = `Z=${Number(info.zMm).toFixed(1)}mm`;
  } else if (isCnc) {
    setCameraPreset('cnc', 0.55);
    cncViz.setProgress(state.cnc_progress);
  } else if (!opts.quiet) {
    setCameraPreset('whole', 0.55);
  }

  applyTransforms();
  refreshSimulation();
  renderMfgRightPanel();
  renderBomList();
  bumpRevision('mfg_view');
  syncUI();
  return m;
}

function setAssemblyStep(step) {
  state.assembly_step = clamp(Math.round(Number(step)), 0, 60);
  if (state.active_module === 'D' && state.mfg_view !== 'assembly') {
    setMfgView('assembly');
  }
  applyTransforms();
  renderMfgRightPanel();
  syncUI();
  return state.assembly_step;
}

function setSliceLayer(idx) {
  if (!sliceViz) return 0;
  const info = sliceViz.setLayer(idx);
  state.slice_layer = info.layer;
  el('sl-slice').max = Math.max(1, info.totalLayers);
  el('sl-slice').value = info.layer;
  el('val-slice').textContent = `${info.layer} / ${info.totalLayers}`;
  el('slice-z-pill').textContent = `Z=${Number(info.zMm).toFixed(1)}mm`;
  renderMfgRightPanel();
  return info;
}

function setCncProgress(frac) {
  if (!cncViz) return 0;
  state.cnc_progress = clamp(Number(frac), 0, 1);
  cncViz.setProgress(state.cnc_progress);
  const pct = Math.round(state.cnc_progress * 100);
  if (!el('sl-cnc').matches(':active')) el('sl-cnc').value = pct;
  el('val-cnc').textContent = `${pct}%`;
  el('cnc-pct-pill').textContent = `${pct}%`;
  renderMfgRightPanel();
  return state.cnc_progress;
}

function setCleanHeroMode(enabled) {
  state.clean_hero = Boolean(enabled);
  document.body.classList.toggle('clean-hero', state.clean_hero);
  window.dispatchEvent(new Event('resize'));
  return state.clean_hero;
}

/* ---------- Hardware Buttons, Scan Assembly (0->39) & Flash Readback (26 GPIO) ---------- */

function pressButton(name) {
  if (!CLICK_SWITCHES.has(name)) return;
  const btnEl = document.querySelector(`.hw-btn[data-act="${name}"]`);
  if (btnEl) { btnEl.classList.add('pressed'); setTimeout(() => btnEl.classList.remove('pressed'), 280); }
  if (name === 'SW_MUTE') {
    state.sw_mute_on = !state.sw_mute_on;
    applyTransforms();
    logSerial(`[HW-IO] SW_MUTE -> ${state.sw_mute_on ? 'MUTED (2.4mm)' : 'AUDIO ON (0.0mm)'}`);
    bumpRevision('user_click');
    syncUI();
    return;
  }
  switchAnim[name] = { t0: performance.now() / 1000, dur: 0.28, zOffsetMm: -0.6 };
  ledOverrideUntil = performance.now() / 1000 + 0.9;
  if (name === 'RUN') { ledFlashGpio = -2; logSerial('[HW-IO] RUN pressed (-0.6mm) -> RP2040 reset pulse 12ms, VBUS=5.01V OK'); }
  else if (name === 'PICO_BOOT') { ledFlashGpio = -3; logSerial('[HW-IO] PICO_BOOT pressed -> USB-C UF2 bootloader armed'); }
  else {
    const gp = parseInt(name.slice(-2), 10);
    ledFlashGpio = gp;
    logSerial(`[HW-IO] ${name} pressed (-0.6mm) -> GPIO_${gp} IRQ rising edge, LED_${gp} HIGH`);
  }
  bumpRevision('user_click');
  syncUI();
}

async function runScanAssembly(opts = {}) {
  const dur = opts.durationMs ? opts.durationMs / 1000 : 3.4;
  setModule('A');
  setSimField('none');
  state.stackup_explode = 0;
  state.exploded_ratio = 0;
  await Promise.all([
    setJoint('ENCLOSURE_TOP', 40.0, { duration: 0.3, by: 'scan' }),
    setJoint('ENCLOSURE_BOTTOM', -26.0, { duration: 0.3, by: 'scan' }),
    setJoint('AL6061_HEATSINK_BASEPLATE', -38.0, { duration: 0.3, by: 'scan' }),
  ]);
  setCameraPreset('whole', 0.45);
  el('scan-bar').classList.remove('hidden');
  el('btn-scan-pause').textContent = '暂停';
  logSerial('[SMT-SCAN] Laser-guided SMT placement started (0 -> 39 parts)...');

  return new Promise((resolve) => {
    scanRun = { active: true, paused: false, t: 0, duration: dur, resolve };
    laserScanner.visible = true;
    state.scan_assembly_count = 0;
    for (const item of scanItems) { item.node.visible = false; item.seated = false; }
    for (const up of upgradedBoardParts) up.visible = false;
    syncUI();
  });
}

function pauseScanAssembly() {
  if (!scanRun.active) return;
  scanRun.paused = !scanRun.paused;
  el('btn-scan-pause').textContent = scanRun.paused ? '继续' : '暂停';
  logSerial(`[SMT-SCAN] ${scanRun.paused ? 'Paused' : 'Resumed'} at ${state.scan_assembly_count} / 39.`);
}

async function runFlashReadback(opts = {}) {
  const fast = Boolean(opts.fast);
  const flashDur = fast ? 0.85 : 1.8;
  const gpioDur = fast ? 1.0 : 2.1;

  if (state.active_pose_joints.USBC_CABLE_PLUG > 0.5) {
    await setJoint('USBC_CABLE_PLUG', 0.0, { duration: 0.3, by: 'flash' });
  }
  state.flash_mb = 0;
  state.gpio_readback = 0;
  el('flash-status').textContent = 'FLASHING';
  el('scope-label').textContent = 'USB-C DP/DN · 90.13Ω';
  scopeMode = 'flash';
  logSerial('[PULSE-BOOT] USB-C 5V_VBUS=5.01V -> UF2 flash stream (2.00 MB)...');

  let lastQ = 0;
  flashRun = { active: true, phase: 'flash', t: 0 };
  await tweenValue(0, 2.0, flashDur, (mb) => {
    state.flash_mb = Number(mb.toFixed(2));
    const q = Math.floor(mb * 2);
    if (q > lastQ && q <= 4) { lastQ = q; logSerial(`[PULSE-BOOT] Sector write ${(q * 0.5).toFixed(2)} / 2.00 MB (${q * 25}%)`); }
    syncUI();
  });

  logSerial('[PULSE-BOOT] 2.00 MB CRC32=0x8A4F2C19 OK -> GPIO 0..25 sweep...');
  el('flash-status').textContent = 'GPIO TEST';
  el('scope-label').textContent = 'UART / PWM · 26-CH';
  scopeMode = 'gpio';
  flashRun.phase = 'gpio';

  await tweenValue(0, 26, gpioDur, (g) => {
    const cnt = Math.round(g);
    if (cnt !== state.gpio_readback) { state.gpio_readback = cnt; syncUI(); }
  });

  flashRun = { active: false, phase: 'pass', t: 0 };
  el('flash-status').textContent = 'PASS 26/26';
  el('scope-label').textContent = 'PWM · 3.30V OK';
  scopeMode = 'idle';
  logSerial('[PULSE-BOOT] PASS 26/26 GPIO · 5V=5.01V 3V3=3.30V 1V2=1.20V · Z_USB=90.13Ω Z_RF=50.14Ω');
  bumpRevision('flash_readback');
  syncUI();
  return { flash_mb: state.flash_mb, gpio_readback: state.gpio_readback };
}

async function resetAll() {
  scanRun.active = false;
  laserScanner.visible = false;
  el('scan-bar').classList.add('hidden');
  state.scan_assembly_count = 39;
  state.assembly_step = 60;
  state.assembly_playing = false;
  for (const n of boardParts) if (n.name !== 'PICO_USB') n.visible = true;
  for (const up of upgradedBoardParts) up.visible = true;

  rootAssembly.visible = true;
  rootAssembly.position.set(0, 0, 0);
  rootAssembly.quaternion.identity();
  state.whole_body_transform = { position_mm: [0, 0, 0], quaternion: [0, 0, 0, 1] };
  state.sw_mute_on = false;
  state.interaction_mode = 'orbit';
  state.selected_part_id = null;
  halo.setTarget(null);
  el('ins-name').textContent = 'PULSE P1 主板总成';
  el('ins-meta').textContent = '单击 3D 部件仅描边检视（保留原材质）';

  if (sliceViz) { sliceViz.group.visible = false; sliceViz.playing = false; }
  if (cncViz) { cncViz.group.visible = false; cncViz.playing = false; }
  setClipPlane('off', 0);
  setAvatarDisplay({ skeleton: false, proxies: false, power: false, signal: false });
  openG19Modal(false);
  resetSim();
  setSimField('none');
  state.enclosure_xray = true;
  state.wireframe = false;
  if (glbBoard) glbBoard.traverse((o) => { if (o.isMesh && o.material) o.material.wireframe = false; });

  const pStack = tweenValue(state.stackup_explode, 0, 0.5, (v) => { state.stackup_explode = v; applyTransforms(); syncUI(); });
  const pExp = tweenValue(state.exploded_ratio, 0, 0.5, (v) => { state.exploded_ratio = v; applyTransforms(); syncUI(); });
  const pJoints = Object.entries(JOINT_SPECS).map(([k, sp]) => setJoint(k, sp.def, { duration: 0.5, by: 'reset' }));
  setCameraPreset('whole', 0.6);
  await Promise.all([pStack, pExp, ...pJoints]);
  logSerial('[SYS] All poses, clipping plane, overlays, multi-physics & camera reset.');
}

async function execNL(text) {
  const signal = compileNaturalLanguage(text, getState());
  logSerial(`[NL->CTRL] ${signal.command_id} (${signal.mode}): "${signal.natural_language}"`);
  const pl = signal.payload || {};

  if (pl.module) setModule(pl.module);
  if (pl.scene_ops?.interaction_mode) setMode(pl.scene_ops.interaction_mode);
  if (pl.scene_ops?.open_g19_modal) openG19Modal(true);
  if ('enclosure_xray' in (pl.scene_ops || {})) state.enclosure_xray = Boolean(pl.scene_ops.enclosure_xray);
  if (pl.clip_ops) setClipPlane(pl.clip_ops.axis, pl.clip_ops.norm_pos);
  if (pl.avatar_ops) setAvatarDisplay(pl.avatar_ops);

  if (pl.sim_ops) {
    if (pl.sim_ops.field) setSimField(pl.sim_ops.field);
    setSimParams(pl.sim_ops);
    if (pl.sim_ops.play) toggleSimPlayback(true);
  }
  if (pl.mfg_ops) {
    setMfgView(pl.mfg_ops.view);
    if (pl.mfg_ops.part && sliceViz) { sliceViz.setPart(pl.mfg_ops.part); setSliceLayer(1); }
    if (pl.mfg_ops.view === 'cnc' && pl.mfg_ops.play && cncViz) { setCncProgress(0); cncViz.playing = true; }
    if (pl.mfg_ops.view === 'slice' && pl.mfg_ops.play && sliceViz) { setSliceLayer(1); sliceViz.playing = true; }
    if (pl.mfg_ops.view === 'assembly' && pl.mfg_ops.play) { setAssemblyStep(0); state.assembly_playing = true; }
  }

  const tasks = [];
  if ('stackup_explode' in (pl.scene_ops || {})) {
    tasks.push(tweenValue(state.stackup_explode, pl.scene_ops.stackup_explode, 0.7, (v) => { state.stackup_explode = v; applyTransforms(); syncUI(); }));
  }
  if ('exploded_ratio' in (pl.scene_ops || {})) {
    tasks.push(tweenValue(state.exploded_ratio, pl.scene_ops.exploded_ratio, 0.7, (v) => { state.exploded_ratio = v; applyTransforms(); syncUI(); }));
  }
  for (const [k, targetVal] of Object.entries(pl.joint_targets || {})) {
    tasks.push(setJoint(k, targetVal, { duration: 0.7, by: 'agent_chat' }));
  }
  if (pl.scene_ops?.camera_preset) setCameraPreset(pl.scene_ops.camera_preset, 0.7);
  await Promise.all(tasks);

  for (const step of (pl.sequence || [])) {
    if (step === 'scan_assembly') await runScanAssembly();
    else if (step === 'flash_and_readback') await runFlashReadback();
    else if (step === 'reset_all') await resetAll();
    else if (step === 'demo_cnc_and_slice') {
      setMfgView('cnc');
      setCncProgress(0.15);
      cncViz.playing = true;
      logSerial('[MFG] Playing 3-Axis 6061-T6 CNC toolpath (switch to 3D Print Slice tab anytime).');
    } else if (step.startsWith('press:')) pressButton(step.slice(6));
  }

  bumpRevision('agent_chat');
  syncUI();
  return { signal, state: getState() };
}

function getState() {
  return {
    ready: state.ready,
    revision: state.revision,
    updated_by: state.updated_by,
    active_module: state.active_module,
    interaction_mode: state.interaction_mode,
    clean_hero: state.clean_hero,
    g19_modal_open: state.g19_modal_open,
    clip_axis: state.clip_axis,
    clip_norm_pos: Number(state.clip_norm_pos.toFixed(2)),
    stackup_explode: Number(state.stackup_explode.toFixed(3)),
    exploded_ratio: Number(state.exploded_ratio.toFixed(3)),
    enclosure_state: state.enclosure_state,
    clash_count: state.clash_count,
    active_pose_joints: { ...state.active_pose_joints },
    avatar_display: { ...state.avatar_display },
    sim_field: state.sim_field,
    sim_playing: state.sim_playing,
    sim_params: { ...state.sim_params },
    sim_verdict: { ...state.sim_verdict },
    mfg_view: state.mfg_view,
    assembly_step: state.assembly_step,
    slice_part: state.slice_part,
    slice_layer: state.slice_layer,
    cnc_progress: Number(state.cnc_progress.toFixed(3)),
    scan_assembly_count: state.scan_assembly_count,
    flash_mb: Number(state.flash_mb.toFixed(2)),
    gpio_readback: state.gpio_readback,
    selected_part_id: state.selected_part_id,
    data_sources: engData?.loadedSources || {},
    camera_pos: camera ? [Number(camera.position.x.toFixed(1)), Number(camera.position.y.toFixed(1)), Number(camera.position.z.toFixed(1))] : [0, 0, 0],
  };
}

/* ---------- Selection & Pointer Dragging (VQA-01 / VQA-02) ---------- */

function selectObject(obj) {
  if (!obj) {
    state.selected_part_id = null;
    halo.setTarget(null);
    el('ins-name').textContent = 'PULSE P1 主板总成';
    el('ins-meta').textContent = '单击 3D 部件仅描边检视（保留原材质）';
    return;
  }
  state.selected_part_id = obj.name;
  halo.setTarget(obj);
  const box = new T.Box3().setFromObject(obj);
  const size = box.getSize(new T.Vector3());
  const cen = box.getCenter(new T.Vector3());
  el('ins-name').textContent = obj.userData.displayName || obj.name;
  el('ins-meta').textContent = `${obj.name} · 中心 (${cen.x.toFixed(1)}, ${cen.y.toFixed(1)}, ${cen.z.toFixed(1)}) mm · ${size.x.toFixed(1)}×${size.y.toFixed(1)}×${size.z.toFixed(1)} mm`;
  el('hud-caption').textContent = `SELECTED: ${obj.name} (Outline halo only — PBR preserved)`;
}

function findSelectableAncestor(obj) {
  let cur = obj;
  while (cur && cur !== rootAssembly && cur !== scene) {
    if (cur.userData && (cur.userData.draggable || cur.userData.selectable || cur.userData.travel_mm !== undefined)) return cur;
    cur = cur.parent;
  }
  return null;
}

function setRayFromEvent(ev) {
  const rect = renderer.domElement.getBoundingClientRect();
  pointerNDC.set(((ev.clientX - rect.left) / rect.width) * 2 - 1, -((ev.clientY - rect.top) / rect.height) * 2 + 1);
  raycaster.setFromCamera(pointerNDC, camera);
}

function getVisibleHits() {
  if (!rootAssembly.visible) return [];
  const hits = raycaster.intersectObject(rootAssembly, true);
  return hits.filter((h) => {
    let p = h.object;
    while (p) {
      if (!p.visible) return false;
      if (p.name && (p.name.startsWith('OVERLAY_') || p.name === 'SMT_LASER_SCANNER')) return false;
      p = p.parent;
    }
    return true;
  });
}

function setupPointerInteraction() {
  const dom = renderer.domElement;
  dom.addEventListener('pointerdown', (ev) => {
    if (ev.button !== 0) return;
    dragState.downXY = [ev.clientX, ev.clientY];
    dragState.moved = false;
    setRayFromEvent(ev);
    const hits = getVisibleHits();
    if (!hits.length) return; // Empty canvas -> OrbitControls handles camera!

    const target = findSelectableAncestor(hits[0].object);
    if (!target) return;

    if (state.interaction_mode === 'drag_part' && target.userData.draggable && target.userData.jointName) {
      const jn = target.userData.jointName;
      const spec = JOINT_SPECS[jn];
      dragState.active = true;
      dragState.kind = 'part';
      dragState.jointName = jn;
      dragState.startVal = state.active_pose_joints[jn];
      dragState.axisWorld.copy(spec.axis).transformDirection(rootAssembly.matrixWorld).normalize();
      const viewDir = camera.getWorldDirection(new T.Vector3());
      const planeNormal = new T.Vector3().crossVectors(dragState.axisWorld, viewDir).cross(dragState.axisWorld).normalize();
      if (planeNormal.lengthSq() < 1e-4) planeNormal.copy(viewDir).negate();
      dragState.plane.setFromNormalAndCoplanarPoint(planeNormal, hits[0].point);
      raycaster.ray.intersectPlane(dragState.plane, dragState.startHit);
      ctl.enabled = false;
      selectObject(target);
      dom.setPointerCapture(ev.pointerId);
      const pill = el('hud-drag-pill');
      pill.classList.remove('hidden');
      pill.className = 'hud-pill accent';
      pill.textContent = `DRAG ${jn}: ${dragState.startVal.toFixed(1)} mm`;
    } else if (state.interaction_mode === 'drag_whole') {
      dragState.active = true;
      dragState.kind = 'whole';
      dragState.startPos.copy(rootAssembly.position);
      const pn = ev.shiftKey ? camera.getWorldDirection(new T.Vector3()).setZ(0).normalize() : new T.Vector3(0, 0, 1);
      dragState.plane.setFromNormalAndCoplanarPoint(pn.lengthSq() > 0.01 ? pn : new T.Vector3(0, 1, 0), hits[0].point);
      raycaster.ray.intersectPlane(dragState.plane, dragState.startHit);
      ctl.enabled = false;
      dom.setPointerCapture(ev.pointerId);
    }
  });

  dom.addEventListener('pointermove', (ev) => {
    if (Math.hypot(ev.clientX - dragState.downXY[0], ev.clientY - dragState.downXY[1]) > 4) dragState.moved = true;
    if (!dragState.active) return;
    setRayFromEvent(ev);
    const curHit = new T.Vector3();
    if (!raycaster.ray.intersectPlane(dragState.plane, curHit)) return;
    const delta = curHit.sub(dragState.startHit);

    if (dragState.kind === 'part') {
      const jn = dragState.jointName;
      const spec = JOINT_SPECS[jn];
      const val = clamp(dragState.startVal + delta.dot(dragState.axisWorld), spec.min, spec.max);
      state.active_pose_joints[jn] = Number(val.toFixed(2));
      if (jn === 'RF_SHIELD_CAN') {
        state.sim_params.lift_mm = state.active_pose_joints[jn];
        refreshSimulation();
      }
      applyTransforms();
      syncUI();
      el('hud-drag-pill').textContent = `DRAG ${jn}: ${val.toFixed(1)} mm`;
    } else if (dragState.kind === 'whole') {
      if (ev.altKey || ev.ctrlKey) {
        const dxPx = ev.clientX - dragState.downXY[0];
        const dyPx = ev.clientY - dragState.downXY[1];
        rootAssembly.rotation.set(clamp(dyPx * 0.008, -1.2, 1.2), 0, clamp(dxPx * 0.01, -Math.PI, Math.PI));
        state.whole_body_transform.quaternion = rootAssembly.quaternion.toArray();
      } else {
        const nx = clamp(dragState.startPos.x + delta.x, -60, 60);
        const ny = clamp(dragState.startPos.y + delta.y, -45, 45);
        const nz = clamp(dragState.startPos.z + delta.z, -20, 45);
        rootAssembly.position.set(nx, ny, nz);
        state.whole_body_transform.position_mm = [nx, ny, nz];
      }
    }
  });

  const endDrag = (ev) => {
    if (!dragState.active) return;
    if (dragState.kind === 'part') {
      const jn = dragState.jointName;
      const spec = JOINT_SPECS[jn];
      let val = state.active_pose_joints[jn];
      for (const d of spec.detents) { if (Math.abs(val - d) <= spec.tol) { val = d; break; } }
      state.active_pose_joints[jn] = Number(val.toFixed(2));
      if (jn === 'RF_SHIELD_CAN') { state.sim_params.lift_mm = val; refreshSimulation(); }
      applyTransforms();
      bumpRevision('user_drag');
      syncUI();
      logSerial(`[USER-DRAG] ${jn} -> ${val.toFixed(1)} mm (rev ${state.revision})`);
      el('hud-drag-pill').classList.add('hidden');
    } else if (dragState.kind === 'whole') {
      bumpRevision('user_drag');
      syncUI();
      logSerial(`[USER-DRAG] 6-DoF root -> (${rootAssembly.position.x.toFixed(1)}, ${rootAssembly.position.y.toFixed(1)}, ${rootAssembly.position.z.toFixed(1)}) mm`);
    }
    dragState.active = false;
    dragState.kind = null;
    ctl.enabled = true;
    try { dom.releasePointerCapture(ev.pointerId); } catch {}
  };
  dom.addEventListener('pointerup', endDrag);
  dom.addEventListener('pointercancel', endDrag);

  dom.addEventListener('click', (ev) => {
    if (dragState.moved) return;
    setRayFromEvent(ev);
    const hits = getVisibleHits();
    if (!hits.length) { selectObject(null); return; }
    const target = findSelectableAncestor(hits[0].object);
    if (!target) { selectObject(null); return; }
    selectObject(target);
    if (state.interaction_mode === 'drag_part' && CLICK_SWITCHES.has(target.name)) pressButton(target.name);
  });

  dom.addEventListener('dblclick', (ev) => {
    setRayFromEvent(ev);
    const hits = getVisibleHits();
    if (!hits.length) return;
    const target = findSelectableAncestor(hits[0].object);
    if (!target) return;
    selectObject(target);
    const box = new T.Box3().setFromObject(target);
    const c = box.getCenter(new T.Vector3());
    const dist = clamp(box.getSize(new T.Vector3()).length() * 2.8, 48, 220);
    const dir = camera.position.clone().sub(ctl.target).normalize();
    cameraFlight = { fromPos: camera.position.clone(), toPos: c.clone().addScaledVector(dir, dist), fromTarget: ctl.target.clone(), toTarget: c, t0: performance.now() / 1000, dur: 0.52 };
  });
}

function drawOscilloscope(t) {
  const cvs = el('scope-canvas');
  if (!cvs || el('right-ab-wrap').classList.contains('hidden')) return;
  const ctx = cvs.getContext('2d');
  const w = cvs.width, h = cvs.height;
  ctx.fillStyle = '#070d19';
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = '#16243d';
  ctx.lineWidth = 1;
  ctx.beginPath();
  for (let x = 0; x <= w; x += 27.2) { ctx.moveTo(x, 0); ctx.lineTo(x, h); }
  for (let y = 0; y <= h; y += 23) { ctx.moveTo(0, y); ctx.lineTo(w, y); }
  ctx.stroke();

  const vbusOk = state.active_pose_joints.USBC_CABLE_PLUG < 2.0;
  ctx.strokeStyle = vbusOk ? '#22d3ee' : '#475569';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  for (let x = 0; x <= w; x++) {
    let y = h * 0.34;
    if (vbusOk) {
      if (scopeMode === 'flash') y += (Math.sin((x + t * 240) * 0.35) * Math.cos((x - t * 90) * 0.11) > 0) ? -14 : 14;
      else if (scopeMode === 'gpio') y += (((x + Math.round(t * 140)) % 24) < 12) ? -13 : 13;
      else y += (((x + Math.round(t * 50)) % 36) < 16) ? -11 : 11;
    }
    x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
  }
  ctx.stroke();

  ctx.strokeStyle = state.sw_mute_on ? '#64748b' : '#4ade80';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  for (let x = 0; x <= w; x++) {
    let y = h * 0.74;
    if (vbusOk && !state.sw_mute_on) y += Math.sin(x * 0.14 + t * 14) * (scopeMode === 'flash' ? 9 : 11);
    x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
  }
  ctx.stroke();
}

function bindUI() {
  // Module Tabs
  document.querySelectorAll('.mod-tab').forEach((b) => { b.onclick = () => setModule(b.dataset.mod); });

  // Camera Presets (exclude slice/cnc internal presets from Module A grid)
  const pg = el('preset-grid');
  pg.innerHTML = Object.entries(CAMERA_PRESETS)
    .filter(([k]) => !['slice', 'cnc'].includes(k))
    .map(([k, v]) => `<button class="chip-btn${k === 'whole' ? ' active' : ''}" data-preset="${k}">${v.label}</button>`)
    .join('');
  pg.querySelectorAll('.chip-btn').forEach((b) => { b.onclick = () => setCameraPreset(b.dataset.preset); });

  // 7 Joint Sliders
  el('joint-sliders').innerHTML = Object.entries(JOINT_SPECS).map(([k, sp]) => `
    <div class="slider-row">
      <div class="sl-head"><label for="jsl-${k}">${sp.label}</label><output id="jval-${k}">${sp.def.toFixed(1)} mm</output></div>
      <input id="jsl-${k}" type="range" min="${sp.min}" max="${sp.max}" step="0.5" value="${sp.def}" />
    </div>
  `).join('');
  Object.keys(JOINT_SPECS).forEach((k) => {
    el(`jsl-${k}`).addEventListener('input', (ev) => {
      state.active_pose_joints[k] = Number(ev.target.value);
      if (k === 'RF_SHIELD_CAN') { state.sim_params.lift_mm = state.active_pose_joints[k]; refreshSimulation(); }
      applyTransforms();
      bumpRevision('user_drag');
      syncUI();
    });
  });

  // 26 GPIO LED dots
  el('gpio-dots').innerHTML = Array.from({ length: 26 }, (_, i) => `<i class="gpio-dot" title="GPIO ${i}"></i>`).join('');

  // Module A Events
  document.querySelectorAll('.mode-btn').forEach((b) => { b.onclick = () => setMode(b.dataset.mode); });
  el('btn-scan').onclick = () => runScanAssembly();
  el('btn-flash').onclick = () => runFlashReadback();
  el('btn-reset').onclick = () => resetAll();
  el('btn-scan-pause').onclick = () => pauseScanAssembly();
  el('btn-scan-replay').onclick = () => runScanAssembly();
  el('btn-clear-log').onclick = () => { state.serial_log = []; el('serial-console').textContent = ''; };

  el('sl-stackup').oninput = (e) => {
    state.stackup_explode = Number(e.target.value) / 100;
    if (state.stackup_explode > 0.05) state.exploded_ratio = 0;
    applyTransforms(); bumpRevision('user_drag'); syncUI();
  };
  el('sl-explode').oninput = (e) => {
    state.exploded_ratio = Number(e.target.value) / 100;
    if (state.exploded_ratio > 0.05) state.stackup_explode = 0;
    applyTransforms(); bumpRevision('user_drag'); syncUI();
  };
  document.querySelectorAll('.clip-btn').forEach((b) => {
    b.onclick = () => setClipPlane(b.dataset.axis, state.clip_norm_pos);
  });
  el('sl-clip').oninput = (e) => setClipPlane(state.clip_axis, Number(e.target.value) / 100);
  el('tog-enc-xray').onchange = (e) => { state.enclosure_xray = e.target.checked; applyTransforms(); syncUI(); };
  el('tog-wire').onchange = (e) => {
    state.wireframe = e.target.checked;
    if (glbBoard) glbBoard.traverse((o) => { if (o.isMesh && o.material) o.material.wireframe = state.wireframe; });
    syncUI();
  };
  el('btn-enc-close').onclick = () => execNL('扣合定制防尘外壳与铝底座检查 Type-C 与排针开孔');
  el('btn-enc-open').onclick = () => execNL('展开外壳');
  document.querySelectorAll('.hw-btn').forEach((b) => { b.onclick = () => pressButton(b.dataset.act); });

  // Module B Events
  el('tog-skeleton').onchange = (e) => setAvatarDisplay({ skeleton: e.target.checked });
  el('tog-proxies').onchange = (e) => setAvatarDisplay({ proxies: e.target.checked });
  el('tog-power').onchange = (e) => setAvatarDisplay({ power: e.target.checked });
  el('tog-signal').onchange = (e) => setAvatarDisplay({ signal: e.target.checked });
  el('btn-avatar-all').onclick = () => setAvatarDisplay({ skeleton: true, proxies: true, power: true, signal: true });
  el('btn-avatar-none').onclick = () => setAvatarDisplay({ skeleton: false, proxies: false, power: false, signal: false });
  document.querySelectorAll('.nl-example').forEach((b) => { b.onclick = () => { el('nl-input').value = b.dataset.nl; execNL(b.dataset.nl); }; });

  // Module C Events
  document.querySelectorAll('.sim-tab').forEach((b) => { b.onclick = () => setSimField(b.dataset.field); });
  el('btn-sim-off').onclick = () => setSimField('none');
  el('btn-g19-open').onclick = () => openG19Modal(true);
  el('btn-g19-open-2').onclick = () => openG19Modal(true);
  el('btn-g19-close').onclick = () => openG19Modal(false);
  el('g19-modal').onclick = (e) => { if (e.target === el('g19-modal')) openG19Modal(false); };

  document.querySelectorAll('.th-cool-btn').forEach((b) => { b.onclick = () => setSimParams({ cooling: b.dataset.cool }); });
  document.querySelectorAll('.th-amb-btn').forEach((b) => { b.onclick = () => setSimParams({ t_amb_c: Number(b.dataset.amb) }); });
  el('sl-power').oninput = (e) => setSimParams({ power_w: POWER_STEPS[Number(e.target.value)] ?? 6.5 });
  el('btn-sim-play').onclick = () => toggleSimPlayback();
  el('btn-sim-reset').onclick = () => resetSim();

  document.querySelectorAll('.emi-trace-btn').forEach((b) => { b.onclick = () => setSimParams({ trace_mode: b.dataset.trace }); });
  el('sl-emi-lift').oninput = (e) => setSimParams({ lift_mm: Number(e.target.value) });
  el('sl-emi-freq').oninput = (e) => setSimParams({ freq_ghz: Number(e.target.value) });

  document.querySelectorAll('.str-sup-btn').forEach((b) => { b.onclick = () => setSimParams({ support: b.dataset.sup }); });
  el('sl-str-load').oninput = (e) => setSimParams({ load_n: LOAD_STEPS[Number(e.target.value)] ?? 25 });

  // Module D Events
  document.querySelectorAll('.mfg-tab').forEach((b) => { b.onclick = () => setMfgView(b.dataset.mfg); });
  el('sl-asm').oninput = (e) => { state.assembly_playing = false; setAssemblyStep(Number(e.target.value)); };
  el('btn-asm-play').onclick = () => {
    if (state.assembly_step >= 60) state.assembly_step = 0;
    state.assembly_playing = !state.assembly_playing;
    syncUI();
  };
  el('btn-asm-reset').onclick = () => { state.assembly_playing = false; setAssemblyStep(0); };

  document.querySelectorAll('.slice-part-btn').forEach((b) => {
    b.onclick = () => {
      document.querySelectorAll('.slice-part-btn').forEach((x) => x.classList.toggle('active', x === b));
      state.slice_part = b.dataset.part;
      const info = sliceViz.setPart(b.dataset.part);
      setSliceLayer(info.totalLayers);
    };
  });
  el('sl-slice').oninput = (e) => { sliceViz.playing = false; setSliceLayer(Number(e.target.value)); };
  el('btn-slice-play').onclick = () => {
    if (!sliceViz) return;
    if (sliceViz.layerIdx >= sliceViz.getInfo().totalLayers - 1) setSliceLayer(1);
    sliceViz.playing = !sliceViz.playing;
    el('btn-slice-play').textContent = sliceViz.playing ? '⏸ 暂停打印' : '▶ 逐层打印';
  };
  el('btn-slice-all').onclick = () => { sliceViz.playing = false; el('btn-slice-play').textContent = '▶ 逐层打印'; setSliceLayer(sliceViz.getInfo().totalLayers); };

  el('sel-cnc-op').onchange = (e) => { state.cnc_op = e.target.value; cncViz.setOperation(state.cnc_op); };
  el('sl-cnc').oninput = (e) => { cncViz.playing = false; setCncProgress(Number(e.target.value) / 100); };
  el('btn-cnc-play').onclick = () => {
    if (state.cnc_progress >= 0.99) setCncProgress(0);
    cncViz.playing = !cncViz.playing;
    el('btn-cnc-play').textContent = cncViz.playing ? '⏸ 暂停切削' : '▶ 播放切削';
  };
  el('btn-cnc-reset').onclick = () => { setCncProgress(0); cncViz.playing = true; el('btn-cnc-play').textContent = '⏸ 暂停切削'; };

  el('bom-search').oninput = (e) => { state.bom_query = e.target.value; renderBomList(); };
  document.querySelectorAll('.bom-cat-btn').forEach((b) => {
    b.onclick = () => {
      state.bom_cat = b.dataset.cat;
      document.querySelectorAll('.bom-cat-btn').forEach((x) => x.classList.toggle('active', x === b));
      renderBomList();
    };
  });

  // Persistent Bottom NL Bar
  document.querySelectorAll('.nl-chip').forEach((c) => {
    c.onclick = () => { el('nl-input').value = c.dataset.nl; execNL(c.dataset.nl); };
  });
  el('nl-form').onsubmit = (e) => {
    e.preventDefault();
    const txt = el('nl-input').value.trim();
    if (!txt) return;
    execNL(txt);
    el('nl-input').value = '';
  };

  // Mobile Drawers
  const toggleDrawer = (which) => {
    const L = el('left-panel'), R = el('right-panel');
    if (which === 'left') { R.classList.remove('drawer-open'); L.classList.toggle('drawer-open'); }
    else { L.classList.remove('drawer-open'); R.classList.toggle('drawer-open'); }
  };
  el('btn-toggle-left').onclick = () => toggleDrawer('left');
  el('btn-toggle-right').onclick = () => toggleDrawer('right');
}

async function init() {
  bindUI();

  const canvas = el('viewport');
  const wrap = el('viewport-wrap');

  renderer = new T.WebGLRenderer({ canvas, antialias: true, alpha: false, preserveDrawingBuffer: true });
  renderer.setPixelRatio(Math.min(1.25, window.devicePixelRatio || 1));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFSoftShadowMap;
  renderer.shadowMap.autoUpdate = false;
  renderer.shadowMap.needsUpdate = true;
  renderer.toneMapping = T.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  renderer.localClippingEnabled = false;

  scene = new T.Scene();
  scene.background = new T.Color(0x0c1322);

  camera = new T.PerspectiveCamera(32, 1, 0.5, 2200);
  camera.up.set(0, 0, 1);

  // VQA-01 & VQA-03: Immediate orbit + strict distance/polar bounds
  ctl = new OrbitControls(camera, canvas);
  ctl.enableDamping = true;
  ctl.dampingFactor = 0.12;
  ctl.minDistance = 42;
  ctl.maxDistance = 520;
  ctl.minPolarAngle = 0.08;
  ctl.maxPolarAngle = Math.PI * 0.48;
  ctl.zoomSpeed = 1.15;
  ctl.addEventListener('start', () => { cameraFlight = null; });

  const pmrem = new T.PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  scene.environment = pmrem.fromScene(room, 0.04).texture;
  scene.environmentIntensity = 0.60;
  room.dispose();
  pmrem.dispose();

  scene.add(new T.HemisphereLight(0xf8fbff, 0x26354d, 0.94));
  const key = new T.DirectionalLight(0xfffcf5, 1.88);
  key.position.set(85, -75, 165);
  key.castShadow = true;
  Object.assign(key.shadow.camera, { left: -95, right: 95, top: 95, bottom: -95, near: 10, far: 420 });
  key.shadow.mapSize.set(2048, 2048);
  key.shadow.bias = -0.0002;
  key.shadow.normalBias = 0.04;
  scene.add(key);

  const rim = new T.DirectionalLight(0x8ec5ff, 0.74);
  rim.position.set(-90, 120, 110);
  scene.add(rim);

  floorGrid = new T.GridHelper(320, 32, 0x334e78, 0x1a2842);
  floorGrid.rotation.x = Math.PI / 2;
  floorGrid.position.z = -56;
  scene.add(floorGrid);

  const floorDisc = new T.Mesh(
    new T.CircleGeometry(175, 48),
    new T.MeshStandardMaterial({ color: 0x0a1120, roughness: 0.92, metalness: 0.05 })
  );
  floorDisc.position.z = -0.15;
  floorDisc.receiveShadow = true;
  floorGrid.add(floorDisc);
  floorShadow = floorDisc;

  rootAssembly = new T.Group();
  rootAssembly.name = 'PULSE_P1_ROOT';
  scene.add(rootAssembly);
  halo = new SelectionHalo(scene);

  // Load gzipped 40-node PULSE-P1.glb + all 4 engineering JSON bundles in parallel
  const loader = new GLTFLoader();
  const [gltf, loadedData] = await Promise.all([
    loadGzippedGLB('./assets/pulse_p1.glb.gz?v=20261225', loader),
    loadAllEngineeringData(),
  ]);
  engData = loadedData;

  boardHolder = new T.Group();
  boardHolder.name = 'GLB_HOLDER';
  boardHolder.rotation.x = Math.PI / 2;
  boardHolder.scale.setScalar(1000);
  glbBoard = gltf.scene;
  boardHolder.add(glbBoard);
  rootAssembly.add(boardHolder);

  glbBoard.traverse((o) => {
    if (o.userData.travel_mm !== undefined) {
      o.userData.rest = o.position.clone();
      o.userData.selectable = true;
      glbNodes.push(o);
    }
    if (!o.isMesh) return;
    o.castShadow = true;
    o.receiveShadow = true;
    const m = o.material;
    if (m && !m.userData.tuned) {
      m.userData.tuned = true;
      if (m.metalness < 0.27) { m.envMapIntensity = 0.28; m.roughness = Math.max(0.60, m.roughness); }
      else m.envMapIntensity = 0.88;
      if (m.name.includes('mask | PULSE')) m.color.set(0x4e107c);
      if (m.name.includes('PA66') && !m.name.includes('carbon')) m.color.set(0xf5f4f1);
    }
    if (m && m.name.startsWith('GPIO_')) gpioLeds.push([parseInt(m.name.slice(5), 10), m]);
    if (m && m.name.includes('phosphor')) rgbLedMat = m;
  });

  glbNodes.sort((a, b) => (a.userData.index ?? 0) - (b.userData.index ?? 0));
  boardParts = glbNodes.filter((n) => (n.userData.index ?? 0) > 0);
  gpioLeds.sort((a, b) => a[0] - b[0]);

  // Procedural 4-layer stackup + upgraded components + PETG enclosure + 6061-T6 12-fin CNC heatsink baseplate
  stackupGroup = buildPcbStackup();
  const { rec: usbRec, plug: usbPlug } = buildUsbCAssembly();
  const { soc: rfSoc, ant: rfAnt, shield: rfShield } = buildRfSubsystem();
  const { u3, l1, u4, cbulk } = buildPowerStage();
  const { j1, j2 } = buildJumperCaps();
  const { top: encTop, bottom: encBot, topMat, botMat } = buildEnclosurePair();
  const alBaseplate = buildAl6061HeatsinkBaseplate();

  encMats = { top: topMat, bottom: botMat };
  vbusRingMat = usbPlug.userData.vbusLedMat;
  upgradedBoardParts = [usbRec, rfSoc, rfAnt, u3, l1, u4, cbulk];
  jointMeshes = {
    ENCLOSURE_TOP: encTop,
    ENCLOSURE_BOTTOM: encBot,
    AL6061_HEATSINK_BASEPLATE: alBaseplate,
    USBC_CABLE_PLUG: usbPlug,
    RF_SHIELD_CAN: rfShield,
    JUMPER_CAP_1: j1,
    JUMPER_CAP_2: j2,
  };

  rootAssembly.add(stackupGroup, usbRec, usbPlug, rfSoc, rfAnt, rfShield, u3, l1, u4, cbulk, j1, j2, encTop, encBot, alBaseplate);

  // Overlays: Module B (Avatar Skeleton, Proxies, Power, Signal), Module C (Thermal, EMI, Structural), Module A (Clip, Scanner)
  powerOverlay = buildPowerTreeOverlay();
  signalOverlay = buildDiffSignalOverlay();
  avatarSkeleton = buildAvatarSkeletonOverlay();
  collisionProxies = buildCollisionProxyOverlay();
  thermalOverlay = buildThermalFieldOverlay();
  emiOverlay = buildEmiFieldOverlay();
  structuralOverlay = buildStructuralFieldOverlay();
  clipHelper = buildClippingSectionHelper();
  laserScanner = buildLaserScanner();

  rootAssembly.add(
    powerOverlay, signalOverlay, avatarSkeleton, collisionProxies,
    thermalOverlay, emiOverlay, structuralOverlay, clipHelper.visual, laserScanner
  );

  // Module D: 3D Print Slice & 3-Axis CNC Toolpath visualizers
  sliceViz = new SlicePreview3D(engData.slicePreview);
  cncViz = new CncToolpath3D(engData.cncToolpath);
  scene.add(sliceViz.group, cncViz.group);

  // Populate CNC operation dropdown & safety notice
  const selOp = el('sel-cnc-op');
  (engData.cncToolpath.operations || []).forEach((op) => {
    const o = document.createElement('option');
    o.value = op.id || op.name;
    o.textContent = op.name || op.id;
    selOp.appendChild(o);
  });
  if (engData.cncToolpath.safety_notice) el('cnc-safety-box').textContent = engData.cncToolpath.safety_notice;

  // Build ordered 39-part scan list + ordered 60-step assembly sequence
  rootAssembly.updateMatrixWorld(true);
  scanItems = boardParts.map((node) => {
    const targetObj = node.name === 'PICO_USB' ? usbRec : node;
    const box = new T.Box3().setFromObject(targetObj);
    const center = box.getCenter(new T.Vector3());
    return { node, isUsbSlot: node.name === 'PICO_USB', cx: node.name === 'A1_PICO' ? (box.min.x - 1.0) : center.x, seated: true };
  });
  scanItems.sort((a, b) => a.cx - b.cx);

  assemblySequenceList = [
    { obj: glbNodes[0], label: 'P1_BOARD · 4L FR-4 主板', kind: 'board' },
    ...boardParts.filter((n) => n.name !== 'PICO_USB').map((n) => ({ obj: n, label: n.name, kind: 'glb' })),
    ...upgradedBoardParts.map((u) => ({ obj: u, label: u.userData.displayName || u.name, kind: 'up' })),
    { obj: rfShield, label: 'RF_SHIELD_CAN · C75210 屏蔽罩', kind: 'joint', liftSign: 1 },
    { obj: j1, label: 'JUMPER_CAP_1 · SWD 跳线帽', kind: 'joint', liftSign: 1 },
    { obj: j2, label: 'JUMPER_CAP_2 · GPIO 跳线帽', kind: 'joint', liftSign: 1 },
    { obj: alBaseplate, label: 'AL6061_HEATSINK_BASEPLATE · 12鳍铝底座', kind: 'joint', liftSign: -1 },
    { obj: encBot, label: 'ENCLOSURE_BOTTOM · PETG 加强底壳', kind: 'joint', liftSign: -1 },
    { obj: encTop, label: 'ENCLOSURE_TOP · PETG 百叶上壳', kind: 'joint', liftSign: 1 },
    { obj: usbPlug, label: 'USBC_CABLE_PLUG · Type-C 插头', kind: 'joint', liftSign: 0 },
  ];

  // Resize observer
  const resize = () => {
    const w = Math.max(1, wrap.clientWidth);
    const h = Math.max(1, wrap.clientHeight);
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  };
  new ResizeObserver(resize).observe(wrap);
  resize();

  setCameraPreset('whole', 0);
  applyTransforms();
  refreshSimulation();
  renderBomList();
  renderMfgRightPanel();
  setupPointerInteraction();

  window.addEventListener('keydown', (ev) => {
    if (document.activeElement === el('nl-input') || document.activeElement === el('bom-search')) return;
    if (ev.key === 'Escape') {
      if (state.g19_modal_open) openG19Modal(false);
      else resetAll();
    }
    if (ev.key === '1') setMode('orbit');
    if (ev.key === '2') setMode('drag_whole');
    if (ev.key === '3') setMode('drag_part');
    if (ev.key === '4') setMode('explode');
  });

  // Expose complete Public Debug & QA API (window.CANTUS_ENG)
  window.CANTUS_ENG = {
    getState,
    execNL,
    setModule,
    setMode,
    setJoint,
    pressButton,
    setClipPlane,
    setAvatarDisplay,
    setSimField,
    setSimParams,
    toggleSimPlayback,
    resetSim,
    openG19Modal,
    setMfgView,
    setAssemblyStep,
    setSliceLayer,
    setCncProgress,
    runScanAssembly,
    pauseScanAssembly,
    runFlashReadback,
    setCameraPreset,
    resetAll,
    setCleanHeroMode,
    setOverlay: (opts = {}) => {
      if ('show_power_tree' in opts) setAvatarDisplay({ power: opts.show_power_tree });
      if ('show_signal_tree' in opts) setAvatarDisplay({ signal: opts.show_signal_tree });
      if ('show_avatar_skeleton' in opts) setAvatarDisplay({ skeleton: opts.show_avatar_skeleton });
      if ('show_thermal_map' in opts && opts.show_thermal_map) setSimField('thermal');
      if ('show_emi_map' in opts && opts.show_emi_map) setSimField('si_emi');
      if ('enclosure_xray' in opts) { state.enclosure_xray = Boolean(opts.enclosure_xray); applyTransforms(); syncUI(); }
    },
    setWholeBodyTransform: (posMm = [0, 0, 0], rpyDeg = [0, 0, 0]) => {
      rootAssembly.position.set(clamp(posMm[0], -60, 60), clamp(posMm[1], -45, 45), clamp(posMm[2], -20, 45));
      rootAssembly.rotation.set(T.MathUtils.degToRad(rpyDeg[0] || 0), T.MathUtils.degToRad(rpyDeg[1] || 0), T.MathUtils.degToRad(rpyDeg[2] || 0));
      state.whole_body_transform = { position_mm: rootAssembly.position.toArray(), quaternion: rootAssembly.quaternion.toArray() };
      bumpRevision('user_drag');
      syncUI();
      return state.whole_body_transform;
    },
    getSceneStats: () => ({
      glb_nodes: glbNodes.length,
      draggable_joints: Object.keys(jointMeshes),
      data_sources: engData.loadedSources,
      assembly_steps: assemblySequenceList.length,
    }),
  };

  state.ready = true;
  el('loading-mask').classList.add('hidden');
  canvas.dataset.ready = 'true';
  syncUI();
  const srcSummary = Object.entries(engData.loadedSources).map(([k, v]) => `${k}:${v}`).join(' ');
  logSerial(`[CANTUS-ENG] PULSE P1 ready · 40 GLB nodes · 7 joints (+AL6061 12-fin) · data [${srcSummary}]`);

  let prevMs = performance.now();
  let lastScopeMs = 0;

  function tick(nowMs) {
    requestAnimationFrame(tick);
    const dt = Math.min(0.1, (nowMs - prevMs) / 1000);
    prevMs = nowMs;
    const t = nowMs / 1000;

    // 1. Tweens
    for (let i = activeTweens.length - 1; i >= 0; i--) {
      const tw = activeTweens[i];
      const u = clamp((t - tw.t0) / tw.dur, 0, 1);
      const ease = u * u * u * (u * (u * 6 - 15) + 10);
      tw.onUpdate(tw.from + (tw.to - tw.from) * ease);
      if (u >= 1) { activeTweens.splice(i, 1); tw.resolve(); }
    }

    // 2. Smooth camera flight
    if (cameraFlight) {
      const u = clamp((t - cameraFlight.t0) / cameraFlight.dur, 0, 1);
      const w = u * u * (3 - 2 * u);
      camera.position.lerpVectors(cameraFlight.fromPos, cameraFlight.toPos, w);
      ctl.target.lerpVectors(cameraFlight.fromTarget, cameraFlight.toTarget, w);
      if (u >= 1) cameraFlight = null;
    }

    // 3. VQA-03 camera target clamp
    ctl.target.x = clamp(ctl.target.x, -75, 75);
    ctl.target.y = clamp(ctl.target.y, -60, 60);
    ctl.target.z = clamp(ctl.target.z, -45, 55);
    ctl.update();

    // 4. Switch plunger animation
    let anySwitch = false;
    for (const [swName, sa] of Object.entries(switchAnim)) {
      const u = (t - sa.t0) / sa.dur;
      if (u >= 1) delete switchAnim[swName];
      else { sa.zOffsetMm = -0.6 * Math.sin(u * Math.PI); anySwitch = true; }
    }
    if (anySwitch) applyTransforms();

    // 5. Scan assembly laser progression (0 -> 39 exact 1:1 count)
    if (scanRun.active && !scanRun.paused) {
      scanRun.t += dt;
      const frac = clamp(scanRun.t / scanRun.duration, 0, 1);
      const laserX = -54.0 + frac * 118.0;
      laserScanner.position.x = laserX;

      let seatedCnt = 0;
      for (const item of scanItems) {
        const p = clamp((laserX - item.cx + 3.0) / 12.0, 0, 1);
        const smooth = 1 - (1 - p) * (1 - p);
        if (item.isUsbSlot) {
          usbRec.visible = p > 0.01;
          usbRec.position.z = usbRec.userData.restPos.z + (1 - smooth) * 16.0;
        } else {
          item.node.visible = p > 0.01;
          const drop = item.node.name.startsWith('STANDOFF_') ? -(1 - smooth) * 10.0 : (1 - smooth) * 16.0;
          item.node.position.y = item.node.userData.rest.y + drop * 0.001;
        }
        item.seated = p >= 0.99;
        if (item.seated) seatedCnt += 1;
      }
      for (const up of upgradedBoardParts) {
        if (up.name === 'USBC_RECEPTACLE') continue;
        const p = clamp((laserX - up.userData.restPos.x + 3.0) / 12.0, 0, 1);
        const smooth = 1 - (1 - p) * (1 - p);
        up.visible = p > 0.01;
        up.position.z = up.userData.restPos.z + (1 - smooth) * 16.0;
      }
      state.scan_assembly_count = seatedCnt;
      el('scan-counter').textContent = `${seatedCnt} / 39`;
      el('scan-fill').style.width = `${(seatedCnt / 39) * 100}%`;
      el('hud-parts-badge').textContent = `PARTS: ${seatedCnt} / 39`;

      if (frac >= 1 && seatedCnt >= scanItems.length) {
        scanRun.active = false;
        laserScanner.visible = false;
        el('scan-label').textContent = 'SMT 贴片组装完成 ✓';
        setTimeout(() => el('scan-bar').classList.add('hidden'), 1300);
        applyTransforms();
        bumpRevision('scan_assembly');
        syncUI();
        logSerial('[SMT-SCAN] Placement complete: 39 / 39 seated (0 skew).');
        if (scanRun.resolve) { const r = scanRun.resolve; scanRun.resolve = null; r(39); }
      }
    }

    // 6. Module C transient thermal warm-up playback
    if (state.sim_playing && state.sim_field === 'thermal') {
      state.sim_warmup_frac += dt * 0.24;
      if (state.sim_warmup_frac >= 1.0) { state.sim_warmup_frac = 1.0; state.sim_playing = false; syncUI(); }
      refreshSimulation();
    }

    // 7. Module D animations (Assembly 0->60, Slice layers, CNC toolpath)
    if (state.assembly_playing && state.active_module === 'D' && state.mfg_view === 'assembly') {
      asmPlayAccum += dt * 10.0;
      if (asmPlayAccum >= 1) {
        const inc = Math.floor(asmPlayAccum);
        asmPlayAccum -= inc;
        if (state.assembly_step + inc >= 60) { state.assembly_playing = false; setAssemblyStep(60); }
        else setAssemblyStep(state.assembly_step + inc);
      }
    }
    if (sliceViz && sliceViz.update(dt, t)) {
      const info = sliceViz.getInfo();
      state.slice_layer = info.layer;
      if (!el('sl-slice').matches(':active')) el('sl-slice').value = info.layer;
      el('val-slice').textContent = `${info.layer} / ${info.totalLayers}`;
      el('slice-z-pill').textContent = `Z=${Number(info.zMm).toFixed(1)}mm`;
      renderMfgRightPanel();
    }
    if (cncViz && cncViz.update(dt)) {
      state.cnc_progress = cncViz.progress;
      const pct = Math.round(state.cnc_progress * 100);
      if (!el('sl-cnc').matches(':active')) el('sl-cnc').value = pct;
      el('val-cnc').textContent = `${pct}%`;
      el('cnc-pct-pill').textContent = `${pct}%`;
    }

    // 8. Animate overlays & 26 GPIO LEDs
    powerOverlay.userData.update(t, state.stackup_explode);
    signalOverlay.userData.update(t, state.stackup_explode);
    avatarSkeleton.userData.update(state.active_pose_joints, state.stackup_explode, t);
    thermalOverlay.userData.update(t, state.stackup_explode);
    emiOverlay.userData.update(t, state.active_pose_joints.RF_SHIELD_CAN, state.stackup_explode);
    structuralOverlay.userData.update(t, state.stackup_explode);
    halo.update();

    const vbusOk = state.active_pose_joints.USBC_CABLE_PLUG < 2.0;
    if (nowMs - lastScopeMs > 55) {
      lastScopeMs = nowMs;
      if (rgbLedMat) {
        if (!vbusOk) rgbLedMat.emissiveIntensity = 0;
        else if (flashRun.active && flashRun.phase === 'flash') {
          rgbLedMat.emissive.setHex(0xf59e0b);
          rgbLedMat.emissiveIntensity = Math.sin(t * 28) > 0 ? 2.2 : 0.3;
        } else {
          rgbLedMat.emissive.setHSL((t * 0.16 + 0.55) % 1, 1, 0.5);
          rgbLedMat.emissiveIntensity = 1.05;
        }
      }
      gpioLeds.forEach(([gpioId, mat], idx) => {
        if (!vbusOk) { mat.emissiveIntensity = 0; return; }
        if (flashRun.active && flashRun.phase === 'gpio') {
          mat.emissive.setHex(idx === state.gpio_readback - 1 ? 0x4ade80 : 0x22d3ee);
          mat.emissiveIntensity = idx < state.gpio_readback ? 2.8 : 0.05;
        } else if (t < ledOverrideUntil) {
          if (ledFlashGpio === -2) { mat.emissive.setHex(0xf43f5e); mat.emissiveIntensity = Math.sin(t * 32) > 0 ? 3.0 : 0.2; }
          else if (ledFlashGpio === -3) { mat.emissive.setHex(0xf59e0b); mat.emissiveIntensity = idx % 2 === 0 ? 2.5 : 0.1; }
          else { mat.emissive.setHex(0x4ade80); mat.emissiveIntensity = gpioId === ledFlashGpio ? 3.6 : 0.1; }
        } else {
          const wave = (idx + 26 - (t * 4.5) % 13) % 13;
          mat.emissive.setHex(0x189bff);
          mat.emissiveIntensity = wave < 2.6 ? 2.7 : 0.08;
        }
      });
      drawOscilloscope(t);
    }

    renderer.render(scene, camera);
  }
  requestAnimationFrame(tick);
}

init().catch((err) => {
  console.error(err);
  const lt = el('loading-text');
  if (lt) lt.textContent = `加载失败: ${err.message}`;
});
