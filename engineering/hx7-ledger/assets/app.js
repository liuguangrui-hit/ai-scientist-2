// ============================================================================
// HX-7 Ledger 18-DoF Industrial Hexapod — Unified Five-Zone Workbench App
// Orchestrates WebGL2 PBR studio, 6 interaction modes, 18-DoF IK/FK,
// NL compiler, parametric CAD rebuild, multiphysics sim & manufacturing tabs.
// ============================================================================

import * as THREE from './vendor/three.module.js';
import { OrbitControls } from './vendor/OrbitControls.js';
import { RoomEnvironment } from './vendor/RoomEnvironment.js';
import {
  DEFAULT_PARAMS,
  PARAM_LIMITS,
  LEG_DEFS,
  GAIT_CONFIGS,
  DEG2RAD,
  RAD2DEG,
  clamp,
  solveHexapodState,
  computeParametricMetrics,
} from './ik_engine.js';
import {
  createHX7System,
  PART_CATALOG,
  ASSEMBLY_STAGES,
} from './hx7_model.js';
import { compileNaturalLanguage } from './nl_compiler.js';

const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => Array.from(document.querySelectorAll(sel));

function escapeHtml(s) {
  return String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function formatBytes(bytes) {
  if (typeof bytes === 'string' && bytes.trim()) return bytes;
  const n = Number(bytes);
  if (!Number.isFinite(n) || n <= 0) return '—';
  if (n < 1024) return `${n} B`;
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(1)} KB`;
  return `${(n / (1024 * 1024)).toFixed(2)} MB`;
}

// ============================================================================
// Default Fallback Bundles (gracefully superseded when JSON bundles load)
// ============================================================================
function makeFallbackSeries(period, peakTau, baseMargin) {
  const n = 48;
  const t = [], tau_coxa = [], tau_femur = [], tau_tibia = [], margin_mm = [], com_z_mm = [], roll_deg = [], pitch_deg = [];
  for (let i = 0; i < n; i++) {
    const u = i / (n - 1);
    const ang = u * Math.PI * 2;
    t.push(+(u * period).toFixed(3));
    tau_coxa.push(+(peakTau * (0.28 + 0.14 * Math.abs(Math.sin(ang)))).toFixed(2));
    tau_femur.push(+(peakTau * (0.68 + 0.32 * Math.pow(Math.sin(ang), 2))).toFixed(2));
    tau_tibia.push(+(peakTau * (0.48 + 0.24 * Math.pow(Math.cos(ang), 2))).toFixed(2));
    margin_mm.push(+(baseMargin * (0.90 + 0.16 * Math.cos(ang * 2))).toFixed(1));
    com_z_mm.push(+(130.0 + 2.2 * Math.cos(ang * 2)).toFixed(1));
    roll_deg.push(+(0.9 * Math.sin(ang)).toFixed(2));
    pitch_deg.push(+(0.6 * Math.sin(ang * 2)).toFixed(2));
  }
  return { t, tau_coxa, tau_femur, tau_tibia, margin_mm, com_z_mm, roll_deg, pitch_deg };
}

function createFallbackSimBundle() {
  return {
    meta: { dry_mass_kg: 7.0, servo_peak_nm: 15.0, servo_cont_nm: 6.2, pa12_yield_mpa: 82.0, al6061_yield_mpa: 276.0 },
    gaits: {
      tripod: { label: '三角步态', period_s: 0.60, speed_mps: 0.24, peak_torque_nm: 5.48, rms_torque_nm: 3.92, rms_margin_pct: 58.2, min_stability_margin_mm: 124.0, com_z_ripple_mm: 2.2, cot: 0.72, max_roll_deg: 1.1, series: makeFallbackSeries(0.60, 5.48, 138.0) },
      wave: { label: '波浪步态', period_s: 2.00, speed_mps: 0.075, peak_torque_nm: 4.49, rms_torque_nm: 3.18, rms_margin_pct: 74.5, min_stability_margin_mm: 158.0, com_z_ripple_mm: 0.9, cot: 1.05, max_roll_deg: 0.4, series: makeFallbackSeries(2.00, 4.49, 166.0) },
      ripple: { label: '涟漪步态', period_s: 0.72, speed_mps: 0.19, peak_torque_nm: 5.04, rms_torque_nm: 3.55, rms_margin_pct: 66.0, min_stability_margin_mm: 141.0, com_z_ripple_mm: 1.4, cot: 0.81, max_roll_deg: 0.7, series: makeFallbackSeries(0.72, 5.04, 150.0) },
      fault_5leg: { label: '五腿容错', period_s: 1.40, speed_mps: 0.10, peak_torque_nm: 6.79, rms_torque_nm: 4.86, rms_margin_pct: 41.2, min_stability_margin_mm: 86.0, com_z_ripple_mm: 2.8, cot: 1.18, max_roll_deg: 1.9, series: makeFallbackSeries(1.40, 6.79, 98.0) },
      lateral_push: { label: '侧向冲击', period_s: 0.80, speed_mps: 0.08, peak_torque_nm: 8.44, rms_torque_nm: 5.72, rms_margin_pct: 36.8, min_stability_margin_mm: 72.0, com_z_ripple_mm: 3.4, cot: 1.32, max_roll_deg: 3.2, series: makeFallbackSeries(0.80, 8.44, 84.0) },
    },
    slope_sweep: [0, 5, 10, 15, 20, 25].flatMap((deg) =>
      ['tripod', 'wave', 'ripple', 'fault_5leg', 'lateral_push'].map((g) => {
        const gf = GAIT_CONFIGS[g]?.torqueFactor || 1.0;
        const sf = 1 + 0.026 * deg + 0.00055 * deg * deg;
        const pk = +(5.48 * gf * sf).toFixed(2);
        const mm = +(Math.max(15, 142 * (g === 'wave' ? 1.14 : g === 'fault_5leg' ? 0.72 : 1.0) - 2.35 * deg)).toFixed(1);
        return { slope_deg: deg, gait: g, peak_torque_nm: pk, rms_torque_nm: +(pk * 0.71).toFixed(2), min_margin_mm: mm, passed: pk <= 12.0 && mm > 25 };
      })
    ),
    payload_sweep: [0, 0.75, 1.5, 2.0, 2.5].map((kg) => {
      const m = 7.0 + kg;
      const pk = +(5.48 * (m / 7.0)).toFixed(2);
      const vm = +(24.0 * (m / 7.0)).toFixed(1);
      const sf = +(82.0 / vm).toFixed(2);
      return { payload_kg: kg, total_mass_kg: m, peak_torque_nm: pk, rms_torque_nm: +(pk * 0.71).toFixed(2), femur_vm_mpa: vm, femur_sf: sf, min_margin_mm: +(142 - kg * 4.5).toFixed(1), overload: sf < 2.0 || pk > 12.0 };
    }),
    fea: {
      femur_2p5g: { max_vm_mpa: 24.0, sf: 3.42, max_disp_mm: 0.42, cloud_pts: [] },
      chassis_ear_2p5g: { max_vm_mpa: 48.2, sf: 5.73, max_disp_mm: 0.14, cloud_pts: [] },
    },
    turret_modal: {
      modes_hz: [52.4, 78.9, 114.2],
      gait_freq_hz: 1.67,
      separation_ratio: 31.4,
      spot_drift_0p5m_mm: { tripod: 0.28, ripple: 0.19, wave: 0.11 },
      spot_drift_2p0m_mm: { tripod: 1.12, ripple: 0.76, wave: 0.44 },
    },
  };
}

function createFallbackMfgBundle() {
  return {
    total_mass_kg: 7.00,
    bom: [
      { id: 'HX7-CH-01', name: '陶瓷白六边形上壳 Upper Shell', material: 'PA12-CF15 SLS', qty: 1, mass_g: 620 },
      { id: 'HX7-CH-02', name: '上层结构甲板 Structural Deck', material: 'Al 6061-T6 CNC', qty: 1, mass_g: 340 },
      { id: 'HX7-CH-03', name: '下层主承载板 Base Deck', material: 'Al 6061-T6 CNC', qty: 1, mass_g: 360 },
      { id: 'HX7-CH-04', name: '朱红底盘护裙 Lower Skirt', material: 'PA12-CF15 FDM', qty: 1, mass_g: 290 },
      { id: 'HX7-CH-05', name: '顶部检修盖板 Service Cover', material: 'PA12 Matte', qty: 1, mass_g: 145 },
      { id: 'HX7-EL-01', name: 'STM32H7 + Jetson Orin 主控板', material: 'FR-4 / Cu / Al', qty: 1, mass_g: 265 },
      { id: 'HX7-EL-02', name: '6S 22.2V 5000mAh LiPo 电池包', material: 'LiPo + 石墨盒', qty: 1, mass_g: 790 },
      { id: 'HX7-OP-01', name: '顶部旋转 LiDAR 扫描转台', material: '光学玻璃 / 6061', qty: 1, mass_g: 410 },
      { id: 'HX7-OP-02', name: '侧向线激光扫描模组', material: '光学玻璃 / 石墨', qty: 1, mass_g: 160 },
      { id: 'HX7-LG-01', name: '15 N·m 工业总线舵机 (18-DoF)', material: '全钢齿轮 / 阳极壳', qty: 18, mass_g: 1890 },
      { id: 'HX7-LG-02', name: '双片镂空股节桁架 Femur Truss', material: 'PA12-CF15 FDM', qty: 12, mass_g: 780 },
      { id: 'HX7-LG-03', name: '锥形胫节小腿 Tibia Shin', material: 'PA12-CF15 FDM', qty: 6, mass_g: 570 },
      { id: 'HX7-LG-04', name: '12 mm 防滑减震半球足垫', material: 'TPU 95A', qty: 6, mass_g: 96 },
      { id: 'HX7-HW-01', name: '镀镍六角立柱、销轴与紧固件包', material: 'SUS304 / 镀镍钢', qty: 1, mass_g: 284 },
    ],
    downloads: [
      { badge: 'CAD', title: 'HX-7 参数化 STEP AP242 总装', description: '含 6061 结构板、壳体与六足全套参数化三维模型', format: 'ZIP', size_human: '准备中', href: './downloads/hx7_step_ap242_cad.zip' },
      { badge: 'PRINT', title: 'PA12-CF15 3D 打印 STL 套件', description: '双桁架股节、胫节与分块外壳打印件及切片配置', format: 'ZIP', size_human: '准备中', href: './downloads/hx7_print_kit_stl.zip' },
      { badge: 'CNC', title: '6061-T6 结构甲板三轴 CNC 刀路', description: '上下六边形承载板 DXF/STEP 与 G-Code 加工程序', format: 'ZIP', size_human: '准备中', href: './downloads/hx7_cnc_6061_cam.zip' },
      { badge: 'ROS2', title: 'ROS 2 Humble URDF / MoveIt 描述包', description: '18-DoF 关节树、惯量矩阵与步态控制接口', format: 'ZIP', size_human: '准备中', href: './downloads/hx7_ros2_urdf.zip' },
      { badge: 'BOM', title: '完整多级工程 BOM 物料清单', description: '含物料编码、工艺路线、单件质量与成本估算', format: 'CSV', size_human: '准备中', href: './downloads/hx7_bom_full.csv' },
    ],
  };
}

// ============================================================================
// Application Reactive State
// ============================================================================
const state = {
  mode: 'orbit',           // 'orbit' | 'body6dof' | 'partdrag' | 'explode' | 'section' | 'avatar'
  activeTab: 'control',    // 'control' | 'parametric' | 'sim' | 'mfg'
  gait: 'tripod',
  playing: false,
  gaitTime: 0,
  obstacleMode: false,
  laserScan: true,
  turretSpin: true,
  turretYawDeg: 0,
  params: { ...DEFAULT_PARAMS },
  bodyOffset: { x: 0, y: 0, z: 0, rx: 0, ry: 0, rz: 0 },
  footOffsets: {
    LF: { x: 0, y: 0, z: 0 },
    LM: { x: 0, y: 0, z: 0 },
    LR: { x: 0, y: 0, z: 0 },
    RF: { x: 0, y: 0, z: 0 },
    RM: { x: 0, y: 0, z: 0 },
    RR: { x: 0, y: 0, z: 0 },
  },
  manualAngles: {},        // optional per-leg override from Tab 1 joint sliders
  selectedLeg: 'RF',
  selectedPart: null,
  highlightParts: [],
  explodePct: 0,
  explodeMode: 'full',     // 'full' | 'hatch'
  section: { enabled: false, axis: 'x', pos: 0, inv: false },
  avatar: false,
  supportPoly: false,
  sim: {
    gait: 'tripod',
    slopeDeg: 0,
    payloadKg: 0,
    playing: true,
    cursorPhase: 0,
    cloud: 'off',          // 'off' | 'vonmises' | 'support'
  },
  mfg: {
    view: 'assembly',      // 'assembly' | 'print' | 'cnc'
    asmStep: 8,
    asmPlaying: false,
    asmAccum: 0,
    printLayer: 18,
    printPlaying: false,
    printAccum: 0,
    cncProg: 55,
    cncPlaying: true,
    bomSearch: '',
  },
  coverMode: false,
};

let simBundle = createFallbackSimBundle();
let simBundleLoaded = false;
let mfgBundle = createFallbackMfgBundle();
let lastIkState = null;
let lastSimEval = null;
let toastTimer = null;

// ============================================================================
// WebGL2 Renderer, Studio Lighting & OrbitControls
// ============================================================================
const canvas = $('#gl-canvas');
const renderer = new THREE.WebGLRenderer({
  canvas,
  antialias: true,
  alpha: true,
  powerPreference: 'high-performance',
  preserveDrawingBuffer: true,
});
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.localClippingEnabled = true;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.06;

const scene = new THREE.Scene();

// RoomEnvironment IBL
const pmrem = new THREE.PMREMGenerator(renderer);
const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
scene.environment = envTex;
scene.environmentIntensity = 0.70;
pmrem.dispose();

// Studio Key + Rim + Hemisphere Lighting
const keyLight = new THREE.DirectionalLight(0xfffaf2, 2.25);
keyLight.position.set(1.55, 2.75, 1.85);
keyLight.castShadow = true;
keyLight.shadow.mapSize.set(2048, 2048);
Object.assign(keyLight.shadow.camera, { left: -0.9, right: 0.9, top: 0.9, bottom: -0.9, near: 0.4, far: 8.5 });
keyLight.shadow.bias = -0.0002;
keyLight.shadow.normalBias = 0.0028;
keyLight.shadow.radius = 2.6;
scene.add(keyLight);

const rimLight = new THREE.DirectionalLight(0x9ed8f2, 1.05);
rimLight.position.set(-1.9, 1.45, -1.65);
scene.add(rimLight);

const hemiLight = new THREE.HemisphereLight(0xe4eff4, 0x132026, 0.56);
scene.add(hemiLight);

const camera = new THREE.PerspectiveCamera(34, window.innerWidth / window.innerHeight, 0.02, 25);
const DEFAULT_CAM_POS = new THREE.Vector3(0.78, 0.50, 0.90);
const DEFAULT_CAM_TGT = new THREE.Vector3(0.0, 0.110, 0.0);
function fitCameraForViewport() {
  const aspect = window.innerWidth / Math.max(1, window.innerHeight);
  const portraitScale = aspect < 0.85 ? Math.min(2.15, 1.05 / Math.max(0.45, aspect)) : 1.0;
  const dir = DEFAULT_CAM_POS.clone().sub(DEFAULT_CAM_TGT).multiplyScalar(portraitScale);
  camera.position.copy(DEFAULT_CAM_TGT).add(dir);
}
fitCameraForViewport();

const controls = new OrbitControls(camera, canvas);
controls.target.copy(DEFAULT_CAM_TGT);
controls.enableDamping = true;
controls.dampingFactor = 0.09;
controls.minPolarAngle = 0.06;
controls.maxPolarAngle = Math.PI * 0.485;
controls.minDistance = 0.35;
controls.maxDistance = 3.2;
controls.enablePan = true;
controls.panSpeed = 0.65;
controls.update();

// Instantiate Procedural PBR HX-7 Hexapod System
const hx7 = createHX7System(scene);

// ============================================================================
// Bilinear Multiphysics Simulation Evaluator (reads sim_bundle.json)
// ============================================================================
function interpArray(arr, xKey, xVal) {
  if (!arr || arr.length === 0) return null;
  const sorted = arr.slice().sort((a, b) => a[xKey] - b[xKey]);
  if (xVal <= sorted[0][xKey]) return sorted[0];
  if (xVal >= sorted[sorted.length - 1][xKey]) return sorted[sorted.length - 1];
  for (let i = 0; i < sorted.length - 1; i++) {
    const a = sorted[i];
    const b = sorted[i + 1];
    if (xVal >= a[xKey] && xVal <= b[xKey]) {
      const span = Math.max(1e-6, b[xKey] - a[xKey]);
      const t = (xVal - a[xKey]) / span;
      const out = {};
      for (const k of Object.keys(a)) {
        if (typeof a[k] === 'number' && typeof b[k] === 'number') {
          out[k] = a[k] + (b[k] - a[k]) * t;
        } else {
          out[k] = t < 0.5 ? a[k] : b[k];
        }
      }
      return out;
    }
  }
  return sorted[0];
}

function evaluateSimCondition() {
  const gaitKey = state.sim.gait;
  const slopeDeg = state.sim.slopeDeg;
  const payloadKg = state.sim.payloadKg;

  const baseGait = simBundle.gaits?.[gaitKey] || simBundle.gaits?.tripod || createFallbackSimBundle().gaits.tripod;
  const meta = simBundle.meta || { dry_mass_kg: 7.0, servo_peak_nm: 15.0, servo_cont_nm: 6.2, pa12_yield_mpa: 82.0 };

  // Slope interpolation from slope_sweep
  const slopeRows = (simBundle.slope_sweep || []).filter((r) => !r.gait || r.gait === gaitKey);
  const slopeAt0 = interpArray(slopeRows, 'slope_deg', 0);
  const slopeAtCur = interpArray(slopeRows, 'slope_deg', slopeDeg);
  const slopeTauRatio =
    slopeAt0 && slopeAtCur && slopeAt0.peak_torque_nm > 0.01
      ? slopeAtCur.peak_torque_nm / slopeAt0.peak_torque_nm
      : 1 + 0.026 * slopeDeg + 0.00055 * slopeDeg * slopeDeg;

  // Payload interpolation from payload_sweep
  const payRows = simBundle.payload_sweep || [];
  const payAt0 = interpArray(payRows, 'payload_kg', 0);
  const payAtCur = interpArray(payRows, 'payload_kg', payloadKg);
  const payTauRatio =
    payAt0 && payAtCur && payAt0.peak_torque_nm > 0.01
      ? payAtCur.peak_torque_nm / payAt0.peak_torque_nm
      : (meta.dry_mass_kg + payloadKg) / meta.dry_mass_kg;

  // Parametric geometry coupling (so Tab 2 sliders affect Tab 3 SF & Torque!)
  const paramBase = computeParametricMetrics(DEFAULT_PARAMS, { gait: 'tripod', slopeDeg: 0, payloadKg: 0 });
  const paramNow = computeParametricMetrics(state.params, { gait: 'tripod', slopeDeg: 0, payloadKg: 0 });
  const geoTauRatio = paramNow.peakTorqueNm / Math.max(0.1, paramBase.peakTorqueNm);
  const geoVmRatio = paramNow.femurVmMpa / Math.max(0.1, paramBase.femurVmMpa);

  const baseTau = Number(baseGait.peak_torque_nm) || 5.48;
  const peakTorqueNm = +(baseTau * slopeTauRatio * payTauRatio * geoTauRatio).toFixed(2);

  // Margin blending: prefer slope_sweep & payload_sweep shift applied to gait baseline
  const baseMinMargin = Number(baseGait.min_stability_margin_mm) || 135;
  const slopeMarginDelta =
    slopeAt0 && slopeAtCur ? slopeAtCur.min_margin_mm - slopeAt0.min_margin_mm : -2.35 * slopeDeg;
  const payMarginDelta =
    payAt0 && payAtCur ? payAtCur.min_margin_mm - payAt0.min_margin_mm : -4.5 * payloadKg;
  const rmsMarginMm = +(Math.max(-25, baseMinMargin + slopeMarginDelta + payMarginDelta + (state.params.chassis_radius_mm - 250) * 0.45)).toFixed(1);

  // Femur Von Mises & SF (anchored directly to CalculiX C3D10 2.5G rated 8.5 kg = 8.378 MPa / SF 9.79)
  const baseVm = Number(simBundle.fea?.femur_2p5g?.max_vm_mpa) || 8.378;
  const payAtRated = interpArray(payRows, 'payload_kg', 1.5);
  const vmPayRatio = payAtRated && payAtCur && payAtRated.femur_vm_mpa > 0.1
    ? payAtCur.femur_vm_mpa / payAtRated.femur_vm_mpa
    : (meta.dry_mass_kg + payloadKg) / (meta.dry_mass_kg + 1.5);
  const gaitVmRatio = gaitKey === 'wave' ? 0.90 : gaitKey === 'ripple' ? 0.95 : gaitKey === 'fault_5leg' ? 1.24 : 1.00;
  const femurVmMpa = +(baseVm * vmPayRatio * (1 + 0.018 * slopeDeg) * gaitVmRatio * geoVmRatio).toFixed(2);
  const yieldMpa = Number(meta.pa12_yield_mpa) || 82.0;
  const femurSF = +(yieldMpa / Math.max(1.0, femurVmMpa)).toFixed(2);

  // Turret optical spot drift
  const modal = simBundle.turret_modal || createFallbackSimBundle().turret_modal;
  const driftKey = gaitKey === 'wave' ? 'wave' : gaitKey === 'ripple' ? 'ripple' : 'tripod';
  const d05 = (modal.spot_drift_0p5m_mm?.[driftKey] ?? 0.28) * (1 + 0.015 * slopeDeg + 0.08 * payloadKg);
  const d20 = (modal.spot_drift_2p0m_mm?.[driftKey] ?? 1.12) * (1 + 0.015 * slopeDeg + 0.08 * payloadKg);
  const sepRatio = Number(modal.separation_ratio) || 31.4;

  const overload = femurSF < 2.0 || peakTorqueNm > 12.0;
  const overloadReason = [];
  if (peakTorqueNm > 12.0) overloadReason.push(`峰值力矩 ${peakTorqueNm} N·m > 12.0 N·m 限值`);
  if (femurSF < 2.0) overloadReason.push(`PA12-CF 股节安全系数 ${femurSF} < 2.00`);

  const scaleSeries = slopeTauRatio * payTauRatio * geoTauRatio;
  const rawSeries = baseGait.series || makeFallbackSeries(baseGait.period_s || 0.6, baseTau, baseMinMargin);

  return {
    gaitKey,
    peakTorqueNm,
    rmsMarginMm,
    femurVmMpa,
    femurSF,
    yieldMpa,
    vmRatio: femurVmMpa / yieldMpa,
    drift05: +d05.toFixed(2),
    drift20: +d20.toFixed(2),
    sepRatio: +sepRatio.toFixed(1),
    overload,
    overloadReason: overloadReason.join(' · '),
    series: rawSeries,
    scaleSeries,
    marginShift: slopeMarginDelta + payMarginDelta,
  };
}

// ============================================================================
// Live HTML5 Canvas Telemetry Chart Renderer (Tab 3)
// ============================================================================
function drawSimChart(evalData, cursorPhase) {
  const cvs = $('#sim-chart');
  if (!cvs) return;
  const ctx = cvs.getContext('2d');
  if (!ctx) return;
  const W = cvs.width;
  const H = cvs.height;
  ctx.clearRect(0, 0, W, H);

  const s = evalData.series;
  const n = Math.min(
    s.t?.length || 0,
    s.tau_femur?.length || 0,
    s.margin_mm?.length || 0
  );
  if (n < 2) return;

  const padL = 32, padR = 30, padT = 14, padB = 20;
  const cw = W - padL - padR;
  const ch = H - padT - padB;

  // Grid lines
  ctx.strokeStyle = 'rgba(176, 212, 204, 0.12)';
  ctx.lineWidth = 1;
  for (let i = 0; i <= 3; i++) {
    const y = padT + (ch * i) / 3;
    ctx.beginPath();
    ctx.moveTo(padL, y);
    ctx.lineTo(padL + cw, y);
    ctx.stroke();
  }

  // Torque alert threshold line at 12 N·m (scale 0..16 N·m)
  const tauMax = 16.0;
  const yAlert = padT + ch * (1 - 12.0 / tauMax);
  ctx.save();
  ctx.setLineDash([4, 3]);
  ctx.strokeStyle = 'rgba(239, 68, 68, 0.65)';
  ctx.beginPath();
  ctx.moveTo(padL, yAlert);
  ctx.lineTo(padL + cw, yAlert);
  ctx.stroke();
  ctx.restore();

  // Left & Right axis ticks
  ctx.fillStyle = '#8ea59f';
  ctx.font = '10px ui-monospace, SFMono-Regular, Menlo, monospace';
  ctx.fillText('16', 6, padT + 4);
  ctx.fillText('8', 11, padT + ch * 0.5 + 3);
  ctx.fillText('0', 11, padT + ch + 3);
  ctx.fillText('200', W - 26, padT + 4);
  ctx.fillText('0', W - 18, padT + ch + 3);

  const marMax = 200.0;

  // Stability margin curve (#0fb59b)
  ctx.beginPath();
  for (let i = 0; i < n; i++) {
    const x = padL + (i / (n - 1)) * cw;
    const mVal = clamp((s.margin_mm[i] || 0) + evalData.marginShift, 0, marMax);
    const y = padT + ch * (1 - mVal / marMax);
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.strokeStyle = '#0fb59b';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Torque envelope curve (max of coxa/femur/tibia * scale, #38bdf8 or red if >12)
  ctx.beginPath();
  for (let i = 0; i < n; i++) {
    const x = padL + (i / (n - 1)) * cw;
    const rawPeak = Math.max(s.tau_coxa?.[i] || 0, s.tau_femur?.[i] || 0, s.tau_tibia?.[i] || 0);
    const val = clamp(rawPeak * evalData.scaleSeries, 0, tauMax);
    const y = padT + ch * (1 - val / tauMax);
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.strokeStyle = evalData.peakTorqueNm > 12.0 ? '#ef4444' : '#38bdf8';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Animated replay playhead cursor
  const idx = Math.floor(((cursorPhase % 1) + 1) % 1 * (n - 1));
  const cx = padL + (idx / (n - 1)) * cw;
  ctx.strokeStyle = 'rgba(235, 244, 241, 0.35)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(cx, padT);
  ctx.lineTo(cx, padT + ch);
  ctx.stroke();

  const curTau = clamp(
    Math.max(s.tau_coxa?.[idx] || 0, s.tau_femur?.[idx] || 0, s.tau_tibia?.[idx] || 0) * evalData.scaleSeries,
    0,
    tauMax
  );
  const cyTau = padT + ch * (1 - curTau / tauMax);
  ctx.fillStyle = evalData.peakTorqueNm > 12.0 ? '#ef4444' : '#38bdf8';
  ctx.beginPath();
  ctx.arc(cx, cyTau, 3.6, 0, Math.PI * 2);
  ctx.fill();

  const curMar = clamp((s.margin_mm[idx] || 0) + evalData.marginShift, 0, marMax);
  const cyMar = padT + ch * (1 - curMar / marMax);
  ctx.fillStyle = '#0fb59b';
  ctx.beginPath();
  ctx.arc(cx, cyMar, 3.6, 0, Math.PI * 2);
  ctx.fill();
}

// ============================================================================
// UI Synchronization Helpers
// ============================================================================
function showToast(msg, isError = false) {
  const toast = $('#nl-toast');
  const text = $('#nl-feedback');
  if (!toast || !text) return;
  text.textContent = msg;
  toast.classList.toggle('err', !!isError);
  toast.classList.remove('hidden');
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.add('hidden'), 6500);
}

function updateModeGuide() {
  const pill = $('#mode-guide-pill');
  if (!pill) return;
  if (state.mode === 'body6dof') {
    pill.textContent = '整机 6-DoF：拖曳机身平移重心（按住 Shift 拖曳俯仰/横滚），六足实时逆解贴地';
    pill.classList.remove('hidden');
  } else if (state.mode === 'partdrag') {
    pill.textContent = '零件拖拽：拖曳任意 6 足足端实时 3-DoF 逆解，或拖曳顶部 LiDAR 转台自由偏航';
    pill.classList.remove('hidden');
  } else {
    pill.classList.add('hidden');
  }
}

function syncModeUI() {
  $$('#ce-mode-bar .ce-mode-btn').forEach((btn) => {
    const m = btn.dataset.mode;
    const isActive = m === 'avatar' ? state.avatar : state.mode === m;
    btn.classList.toggle('active', isActive);
    btn.setAttribute('aria-pressed', String(isActive));
  });

  $('#explode-bar')?.classList.toggle('hidden', state.mode !== 'explode' && state.explodePct <= 0);
  $('#section-bar')?.classList.toggle('hidden', state.mode !== 'section' && !state.section.enabled);
  updateModeGuide();
}

function syncTabUI() {
  $$('#ce-drawer .ce-tab').forEach((btn) => {
    const active = btn.dataset.tab === state.activeTab;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-selected', String(active));
  });
  $$('#ce-drawer .tab-pane').forEach((pane) => {
    pane.classList.toggle('active', pane.id === `pane-${state.activeTab}`);
  });
  // Restore robot assembly viewport when leaving Tab 4
  if (state.activeTab !== 'mfg' && state.mfg.view !== 'assembly') {
    setMfgView('assembly');
  }
}

function syncControlUI() {
  $$('#pane-control [data-gait]').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.gait === state.gait);
  });
  const playBtn = $('#btn-gait-play');
  if (playBtn) {
    playBtn.textContent = state.playing ? '暂停行进' : '开始行进';
    playBtn.classList.toggle('ce-btn-primary', !state.playing);
  }
  const laserBtn = $('#btn-laser-scan');
  if (laserBtn) {
    laserBtn.textContent = state.laserScan ? '激光扫描：开' : '激光扫描：关';
    laserBtn.setAttribute('aria-pressed', String(state.laserScan));
  }
  const obsBtn = $('#btn-obstacle-mode');
  if (obsBtn) {
    obsBtn.setAttribute('aria-pressed', String(state.obstacleMode));
    obsBtn.textContent = state.obstacleMode ? '越障模式：开' : '越障模式';
  }
  const chkAv = $('#chk-avatar');
  if (chkAv) chkAv.checked = state.avatar;
  const chkSup = $('#chk-support-poly');
  if (chkSup) chkSup.checked = state.supportPoly || state.avatar;

  $$('.ce-leg-btn').forEach((b) => b.classList.toggle('active', b.dataset.leg === state.selectedLeg));
  const legDef = LEG_DEFS.find((d) => d.id === state.selectedLeg) || LEG_DEFS[3];
  const tag = $('#active-leg-tag');
  if (tag) tag.textContent = legDef.label;

  const slTurret = $('#sl-turret-yaw');
  if (slTurret) slTurret.value = String(Math.round(state.turretYawDeg));
  const valTurret = $('#val-turret-yaw');
  if (valTurret) valTurret.textContent = `${Math.round(state.turretYawDeg)}°`;
}

function syncJointSlidersFromIK(ikState) {
  if (!ikState) return;
  const sol = ikState.legs.find((l) => l.id === state.selectedLeg);
  if (!sol) return;
  const sy = $('#sl-joint-yaw'), sl = $('#sl-joint-lift'), sk = $('#sl-joint-knee');
  if (sy && document.activeElement !== sy) sy.value = String(sol.yawDeg);
  if (sl && document.activeElement !== sl) sl.value = String(sol.liftDeg);
  if (sk && document.activeElement !== sk) sk.value = String(sol.kneeDeg);
  if ($('#val-joint-yaw')) $('#val-joint-yaw').textContent = `${sol.yawDeg.toFixed(1)}°`;
  if ($('#val-joint-lift')) $('#val-joint-lift').textContent = `${sol.liftDeg.toFixed(1)}°`;
  if ($('#val-joint-knee')) $('#val-joint-knee').textContent = `${sol.kneeDeg.toFixed(1)}°`;
}

function syncParametricUI() {
  const p = state.params;
  if ($('#psl-chassis')) $('#psl-chassis').value = String(p.chassis_radius_mm);
  if ($('#pval-chassis')) $('#pval-chassis').textContent = `${Math.round(p.chassis_radius_mm)} mm`;
  if ($('#psl-femur')) $('#psl-femur').value = String(p.femur_length_mm);
  if ($('#pval-femur')) $('#pval-femur').textContent = `${Math.round(p.femur_length_mm)} mm`;
  if ($('#psl-tibia')) $('#psl-tibia').value = String(p.tibia_length_mm);
  if ($('#pval-tibia')) $('#pval-tibia').textContent = `${Math.round(p.tibia_length_mm)} mm`;
  if ($('#psl-wall')) $('#psl-wall').value = String(p.leg_wall_mm);
  if ($('#pval-wall')) $('#pval-wall').textContent = `${Number(p.leg_wall_mm).toFixed(1)} mm`;
  if ($('#psl-height')) $('#psl-height').value = String(p.stand_height_mm);
  if ($('#pval-height')) $('#pval-height').textContent = `${Math.round(p.stand_height_mm)} mm`;

  const pm = computeParametricMetrics(p, {
    gait: state.sim.gait,
    slopeDeg: state.sim.slopeDeg,
    payloadKg: state.sim.payloadKg,
  });
  if ($('#pm-mass')) $('#pm-mass').textContent = `${pm.totalMassKg.toFixed(2)} kg`;
  const liveMargin = lastIkState?.support?.marginMm ?? pm.estMarginMm;
  const elM = $('#pm-margin');
  if (elM) {
    elM.textContent = `${liveMargin >= 0 ? '+' : ''}${liveMargin.toFixed(1)} mm`;
    elM.className = `ce-num ${liveMargin >= 45 ? 'ok' : liveMargin > 0 ? 'warn' : 'danger'}`;
  }
  const elT = $('#pm-torque');
  if (elT) {
    elT.textContent = `${pm.peakTorqueNm.toFixed(2)} N·m`;
    elT.className = `ce-num ${pm.peakTorqueNm > 12 ? 'danger' : pm.peakTorqueNm > 9 ? 'warn' : ''}`;
  }
  const elS = $('#pm-sf');
  if (elS) {
    elS.textContent = `${pm.femurSF.toFixed(2)}`;
    elS.className = `ce-num ${pm.femurSF >= 2.5 ? 'ok' : pm.femurSF >= 2.0 ? 'warn' : 'danger'}`;
  }
}

function syncSimUI() {
  $$('#sim-gait-group [data-sim-gait]').forEach((b) => {
    b.classList.toggle('active', b.dataset.simGait === state.sim.gait);
  });
  if ($('#sim-slope')) $('#sim-slope').value = String(state.sim.slopeDeg);
  if ($('#sim-slope-val')) $('#sim-slope-val').textContent = `${Math.round(state.sim.slopeDeg)}°`;
  if ($('#sim-payload')) $('#sim-payload').value = String(state.sim.payloadKg);
  if ($('#sim-payload-val')) $('#sim-payload-val').textContent = `${Number(state.sim.payloadKg).toFixed(2)} kg`;
  if ($('#sim-cloud-select')) $('#sim-cloud-select').value = state.sim.cloud;
  const btnPlay = $('#btn-sim-play');
  if (btnPlay) btnPlay.textContent = state.sim.playing ? '暂停回放' : '继续回放';
  const srcPill = $('#sim-source-pill');
  if (srcPill) srcPill.textContent = simBundleLoaded ? 'sim_bundle.json' : '耦合求解';

  lastSimEval = evaluateSimCondition();
  const ev = lastSimEval;

  const alertBox = $('#sim-overload-alert');
  const alertTxt = $('#sim-overload-text');
  if (alertBox && alertTxt) {
    alertBox.classList.toggle('hidden', !ev.overload);
    if (ev.overload) alertTxt.textContent = ev.overloadReason;
  }

  const elTau = $('#sm-peak-tau');
  if (elTau) {
    elTau.textContent = `${ev.peakTorqueNm.toFixed(2)} N·m`;
    elTau.className = `ce-num ${ev.peakTorqueNm > 12 ? 'danger' : ev.peakTorqueNm > 9 ? 'warn' : ''}`;
  }
  const elMar = $('#sm-rms-margin');
  if (elMar) {
    elMar.textContent = `${ev.rmsMarginMm.toFixed(1)} mm`;
    elMar.className = `ce-num ${ev.rmsMarginMm >= 50 ? 'ok' : ev.rmsMarginMm > 0 ? 'warn' : 'danger'}`;
  }
  const elVm = $('#sm-vm');
  if (elVm) elVm.textContent = `${ev.femurVmMpa.toFixed(1)} MPa`;
  const elSf = $('#sm-sf');
  if (elSf) {
    elSf.textContent = `${ev.femurSF.toFixed(2)}`;
    elSf.className = `ce-num ${ev.femurSF >= 2.5 ? 'ok' : ev.femurSF >= 2.0 ? 'warn' : 'danger'}`;
  }
  if ($('#sm-drift')) $('#sm-drift').textContent = `${ev.drift05.toFixed(2)} / ${ev.drift20.toFixed(2)} mm`;
  if ($('#sm-modal')) $('#sm-modal').textContent = `${ev.sepRatio.toFixed(1)}×`;

  // FEA Colorbar visibility
  const legend = $('#fea-legend');
  if (legend) {
    legend.classList.toggle('hidden', state.sim.cloud !== 'vonmises');
    const maxEl = $('#fea-legend-max');
    if (maxEl) maxEl.textContent = `${ev.femurVmMpa.toFixed(1)} MPa`;
  }
}

function syncTopKPIs(ikState) {
  const margin = ikState?.support?.marginMm ?? 142.0;
  const ev = lastSimEval || evaluateSimCondition();
  const bvhPen = ikState?.clearance?.penetrations ?? 0;
  const clearMm = ikState?.clearance?.minClearanceMm ?? 118.4;

  const kMar = $('#kpi-margin');
  if (kMar) {
    kMar.textContent = `${margin >= 0 ? '+' : ''}${Math.round(margin)} mm`;
    kMar.className = `ce-num ${margin >= 45 ? 'ok' : margin > 0 ? 'warn' : 'danger'}`;
  }
  const kSf = $('#kpi-sf');
  if (kSf) {
    kSf.textContent = ev.femurSF.toFixed(2);
    kSf.className = `ce-num ${ev.femurSF >= 2.5 ? 'ok' : ev.femurSF >= 2.0 ? 'warn' : 'danger'}`;
  }
  const kBvh = $('#kpi-bvh');
  if (kBvh) {
    kBvh.textContent = `${bvhPen} 穿模`;
    kBvh.className = `ce-num ${bvhPen === 0 ? 'ok' : 'danger'}`;
  }

  // Tab 1 telemetry strip
  if ($('#ctl-com-z') && ikState) $('#ctl-com-z').textContent = `${(ikState.bodyPose.y * 1000).toFixed(1)} mm`;
  const ctlM = $('#ctl-margin');
  if (ctlM) {
    ctlM.textContent = `${margin >= 0 ? '+' : ''}${margin.toFixed(1)} mm`;
    ctlM.className = `ce-num ${margin >= 45 ? 'ok' : margin > 0 ? 'warn' : 'danger'}`;
  }
  if ($('#ctl-clearance')) $('#ctl-clearance').textContent = `${clearMm.toFixed(1)} mm`;
  const gs = $('#gait-status-pill');
  if (gs && ikState) {
    gs.textContent = `${ikState.groundedCount}/6 触地`;
    gs.className = `ce-num ${ikState.groundedCount >= 3 ? 'ce-badge-ok' : 'ce-badge-ok ce-badge-warn'}`;
  }
  const bvhBadge = $('#ctl-bvh-badge');
  if (bvhBadge) {
    bvhBadge.textContent = `BVH ${bvhPen} 穿模`;
    bvhBadge.className = `ce-num ${bvhPen === 0 ? 'ce-badge-ok' : 'ce-badge-ok ce-badge-danger'}`;
  }
}

// ============================================================================
// Part Catalog & SVG Leader Callout Rendering
// ============================================================================
function renderPartCatalog(filter = '') {
  const list = $('#part-catalog-list');
  if (!list) return;
  const q = filter.trim().toLowerCase();
  const items = PART_CATALOG.filter(
    (p) => !q || p.label.toLowerCase().includes(q) || p.id.toLowerCase().includes(q) || p.material.toLowerCase().includes(q)
  );
  list.innerHTML = items
    .map(
      (p) => `
      <button type="button" class="ce-part-row ${state.selectedPart === p.id ? 'active' : ''}" data-part-id="${escapeHtml(p.id)}">
        <span>${escapeHtml(p.label)}</span>
        <span class="ce-part-meta ce-num">${p.massG} g</span>
      </button>`
    )
    .join('');

  list.querySelectorAll('.ce-part-row').forEach((btn) => {
    btn.addEventListener('click', () => {
      const pid = btn.dataset.partId;
      selectPart(state.selectedPart === pid ? null : pid);
    });
  });
}

function selectPart(partId, extraHighlights = []) {
  state.selectedPart = partId || null;
  const ids = partId ? [partId, ...extraHighlights.filter((x) => x !== partId)] : [];
  state.highlightParts = ids;
  hx7.setHighlightedParts(ids);

  if (partId && partId.startsWith('Mount_')) {
    state.selectedLeg = partId.replace('Mount_', '');
    syncControlUI();
  }

  const badge = $('#sel-part-badge');
  const meta = PART_CATALOG.find((p) => p.id === partId);
  if (badge) badge.textContent = meta ? meta.id : '未选中';
  renderPartCatalog($('#part-search')?.value || '');
}

function updateSvgCallout() {
  const svg = $('#callout-svg');
  if (!svg) return;
  if (!state.selectedPart || state.coverMode || state.mfg.view !== 'assembly') {
    svg.innerHTML = '';
    return;
  }
  const anchor = hx7.getPartWorldAnchor(state.selectedPart);
  const proj = anchor.clone().project(camera);
  const W = window.innerWidth;
  const H = window.innerHeight;
  if (proj.z > 1 || proj.z < -1) {
    svg.innerHTML = '';
    return;
  }
  const sx = (proj.x * 0.5 + 0.5) * W;
  const sy = (-proj.y * 0.5 + 0.5) * H;
  if (sx < 10 || sx > W - 10 || sy < 48 || sy > H - 90) {
    svg.innerHTML = '';
    return;
  }

  const meta = PART_CATALOG.find((p) => p.id === state.selectedPart);
  const title = meta ? meta.label : state.selectedPart;
  let sub = meta ? `${meta.material} · ${meta.massG} g` : 'HX-7 子装配件';
  if (state.selectedPart.startsWith('Mount_') && lastIkState) {
    const legId = state.selectedPart.replace('Mount_', '');
    const sol = lastIkState.legs.find((l) => l.id === legId);
    if (sol) {
      sub = `Yaw ${sol.yawDeg.toFixed(1)}° · Lift ${sol.liftDeg.toFixed(1)}° · Knee ${sol.kneeDeg.toFixed(1)}°`;
    }
  } else if (state.selectedPart === 'Turret') {
    sub = `偏航 ${Math.round(state.turretYawDeg)}° · ${state.laserScan ? 'LiDAR 激光扫描中' : '扫描待机'}`;
  }

  const drawerOpen = !$('#ce-drawer')?.classList.contains('collapsed') && W > 820;
  const maxRight = drawerOpen ? W - 368 : W - 18;
  const goRight = sx + 210 < maxRight;
  const dx = goRight ? 46 : -46;
  const dy = sy > 140 ? -38 : 34;
  const ex = sx + dx;
  const ey = sy + dy;
  const hx = ex + (goRight ? 18 : -18);

  const boxW = Math.min(258, Math.max(176, Math.max(title.length * 10, sub.length * 6.5) + 22));
  const boxH = 40;
  const bx = goRight ? hx : hx - boxW;
  const by = ey - boxH * 0.5;

  svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
  svg.innerHTML = `
    <polyline points="${sx.toFixed(1)},${sy.toFixed(1)} ${ex.toFixed(1)},${ey.toFixed(1)} ${hx.toFixed(1)},${ey.toFixed(1)}"
      fill="none" stroke="#0fb59b" stroke-width="1.5" stroke-linecap="round" />
    <circle cx="${sx.toFixed(1)}" cy="${sy.toFixed(1)}" r="4" fill="#0fb59b" stroke="#0b1216" stroke-width="1.6" />
    <rect x="${bx.toFixed(1)}" y="${by.toFixed(1)}" width="${boxW}" height="${boxH}" rx="8"
      fill="rgba(11,18,22,0.92)" stroke="rgba(15,181,155,0.62)" stroke-width="1" />
    <text x="${(bx + 10).toFixed(1)}" y="${(by + 16).toFixed(1)}" fill="#ebf4f1" font-size="11.5" font-weight="700"
      font-family="-apple-system,BlinkMacSystemFont,'PingFang SC',sans-serif">${escapeHtml(title)}</text>
    <text x="${(bx + 10).toFixed(1)}" y="${(by + 31).toFixed(1)}" fill="#8ea59f" font-size="10"
      font-family="ui-monospace,SFMono-Regular,Menlo,monospace">${escapeHtml(sub)}</text>
  `;
}

// ============================================================================
// Manufacturing Tab Rendering (BOM + Downloads + Assembly/Print/CNC Views)
// ============================================================================
function flattenBom(bundle) {
  const raw = bundle?.bom || bundle?.bom_items || bundle?.items || bundle?.parts || [];
  const out = [];
  function walk(arr) {
    if (!Array.isArray(arr)) return;
    for (const item of arr) {
      if (!item || typeof item !== 'object') continue;
      if (Array.isArray(item.children) && item.children.length > 0) {
        out.push(item);
        walk(item.children);
      } else {
        out.push(item);
      }
    }
  }
  walk(raw);
  return out;
}

function renderBomTable(query = '') {
  const tbody = $('#bom-tbody');
  if (!tbody) return;
  const rows = flattenBom(mfgBundle);
  const q = query.trim().toLowerCase();
  const filtered = rows.filter((r) => {
    const str = `${r.id || r.part_no || ''} ${r.name || r.title || ''} ${r.material || ''} ${r.process || ''}`.toLowerCase();
    return !q || str.includes(q);
  });

  tbody.innerHTML = filtered
    .map((r) => {
      const name = r.name || r.title || r.id || '部件';
      const mat = [r.material, r.process].filter(Boolean).join(' / ') || '—';
      const qty = r.qty ?? r.quantity ?? 1;
      const massG = r.mass_g ?? r.total_mass_g ?? (r.mass_kg ? Math.round(r.mass_kg * 1000) : null);
      const massText = massG !== null && massG !== undefined ? `${Math.round(massG)} g` : '—';
      return `<tr>
        <td>${escapeHtml(name)}</td>
        <td class="ce-muted-mono">${escapeHtml(mat)}</td>
        <td class="ce-num">${escapeHtml(qty)}</td>
        <td class="ce-num">${escapeHtml(massText)}</td>
      </tr>`;
    })
    .join('');

  const totMass = mfgBundle?.total_mass_kg ?? mfgBundle?.summary?.total_mass_kg ?? 7.00;
  if ($('#bom-total-mass')) $('#bom-total-mass').textContent = `${Number(totMass).toFixed(2)} kg`;
}

function renderDownloadsList() {
  const wrap = $('#mfg-downloads-list');
  if (!wrap) return;
  const list = Array.isArray(mfgBundle?.downloads) ? mfgBundle.downloads : [];
  if ($('#dl-count-badge')) $('#dl-count-badge').textContent = `${list.length} 项交付`;

  wrap.innerHTML = list
    .map((item) => {
      const badge = item.badge || item.category || item.format || 'FILE';
      const title = item.title || item.name || item.filename || '工程交付文件';
      const desc = item.description || item.desc || '';
      const fmt = item.format || (item.href ? item.href.split('.').pop().toUpperCase() : '');
      const sizeStr = item.size_human || item.size || formatBytes(item.size_bytes);
      const href = item.href || item.url || (item.filename ? `./downloads/${item.filename}` : '#');
      return `
        <div class="ce-dl-item">
          <div class="ce-dl-info">
            <div class="ce-dl-top">
              <span class="ce-dl-badge">${escapeHtml(badge)}</span>
              <span class="ce-dl-title" title="${escapeHtml(title)}">${escapeHtml(title)}</span>
            </div>
            <div class="ce-dl-desc" title="${escapeHtml(desc)}">${escapeHtml(desc)} · ${escapeHtml(fmt)} · ${escapeHtml(sizeStr)}</div>
          </div>
          <a class="ce-dl-btn" href="${escapeHtml(href)}" download>下载</a>
        </div>`;
    })
    .join('');
}

function setMfgView(view) {
  state.mfg.view = view;
  $$('#mfg-view-group [data-mfg-view]').forEach((b) => {
    b.classList.toggle('active', b.dataset.mfgView === view);
  });
  $('#mfg-sub-assembly')?.classList.toggle('hidden', view !== 'assembly');
  $('#mfg-sub-print')?.classList.toggle('hidden', view !== 'print');
  $('#mfg-sub-cnc')?.classList.toggle('hidden', view !== 'cnc');

  hx7.setViewportSceneMode(view);
  if (view === 'print') {
    hx7.updatePrintPreview(state.mfg.printLayer, 0);
  } else if (view === 'cnc') {
    hx7.updateCncPreview(state.mfg.cncProg, 0);
  }
}

function syncAssemblyStepUI() {
  const st = ASSEMBLY_STAGES[clamp(state.mfg.asmStep, 0, 8)] || ASSEMBLY_STAGES[8];
  if ($('#mfg-asm-step')) $('#mfg-asm-step').value = String(st.step);
  if ($('#mfg-asm-val')) $('#mfg-asm-val').textContent = `${st.step} / 8`;
  if ($('#mfg-asm-desc')) $('#mfg-asm-desc').textContent = st.desc;
  hx7.applyExplodeAndAssembly(state.explodePct, state.explodeMode, st.step);
}

// ============================================================================
// Core State Mutators & Global CANTUS_ENG API
// ============================================================================
function setMode(mode) {
  if (mode === 'avatar') {
    setAvatar(!state.avatar);
    return getLiveState();
  }
  const valid = ['orbit', 'body6dof', 'partdrag', 'explode', 'section'];
  if (!valid.includes(mode)) return getLiveState();
  state.mode = mode;

  if (mode === 'section' && !state.section.enabled) {
    setSection(state.section.axis, state.section.pos, state.section.inv, true);
  }
  if (mode === 'explode' && state.explodePct === 0) {
    setExplode(45);
  }
  syncModeUI();
  return getLiveState();
}

function setExplode(pct, modeType = 'full') {
  const v = clamp(Math.round(Number(pct) || 0), 0, 100);
  state.explodePct = v;
  state.explodeMode = modeType;
  if ($('#explode-slider')) $('#explode-slider').value = String(v);
  if ($('#explode-val')) $('#explode-val').textContent = `${v}%`;
  hx7.applyExplodeAndAssembly(v, modeType, state.mfg.asmStep);
  if (v > 0 && state.mode === 'orbit') {
    state.mode = 'explode';
  }
  syncModeUI();
  return getLiveState();
}

function setSection(axis = 'x', pos = 0, inv = false, enabled = true) {
  const ax = ['x', 'y', 'z'].includes(String(axis).toLowerCase()) ? String(axis).toLowerCase() : 'x';
  const p = clamp(Math.round(Number(pos) || 0), -100, 100);
  state.section = { enabled: !!enabled, axis: ax, pos: p, inv: !!inv };

  $$('#section-bar .ce-axis-btn').forEach((b) => b.classList.toggle('active', b.dataset.clipAxis === ax));
  if ($('#section-slider')) $('#section-slider').value = String(p);
  if ($('#section-val')) $('#section-val').textContent = `${p}%`;
  if ($('#btn-section-inv')) $('#btn-section-inv').setAttribute('aria-pressed', String(!!inv));

  hx7.setSectionPlane(state.section.enabled, ax, p, !!inv);
  if (!state.section.enabled && state.mode === 'section') {
    state.mode = 'orbit';
  }
  syncModeUI();
  return getLiveState();
}

function setAvatar(on) {
  state.avatar = !!on;
  if (state.avatar) state.supportPoly = true;
  syncModeUI();
  syncControlUI();
  return getLiveState();
}

function setParam(key, val) {
  const limits = PARAM_LIMITS[key];
  if (!limits) return getLiveState();
  const clamped = clamp(Number(val), limits[0], limits[1]);
  state.params[key] = clamped;
  hx7.buildRobot(state.params);
  syncParametricUI();
  syncSimUI();
  return getLiveState();
}

function setSim(opts = {}) {
  if (!opts || typeof opts !== 'object') return getLiveState();
  if (opts.gait && GAIT_CONFIGS[opts.gait]) {
    state.sim.gait = opts.gait;
    state.gait = opts.gait;
  }
  if (opts.slopeDeg !== undefined && opts.slopeDeg !== null) {
    state.sim.slopeDeg = clamp(Number(opts.slopeDeg), 0, 25);
  }
  if (opts.payloadKg !== undefined && opts.payloadKg !== null) {
    state.sim.payloadKg = clamp(Number(opts.payloadKg), 0, 2.5);
  }
  if (opts.cloud !== undefined && ['off', 'vonmises', 'support'].includes(opts.cloud)) {
    state.sim.cloud = opts.cloud;
    if (opts.cloud === 'support') state.supportPoly = true;
  }
  if (opts.playing !== undefined) {
    state.sim.playing = !!opts.playing;
  }
  syncControlUI();
  syncParametricUI();
  syncSimUI();
  return getLiveState();
}

function setCleanCoverMode(on) {
  state.coverMode = !!on;
  document.body.classList.toggle('cover-mode', state.coverMode);
  if (state.coverMode) {
    selectPart(null);
    updateSvgCallout();
  }
  return getLiveState();
}

function resetAll() {
  state.mode = 'orbit';
  state.gait = 'tripod';
  state.playing = false;
  state.gaitTime = 0;
  state.obstacleMode = false;
  state.laserScan = true;
  state.turretSpin = true;
  state.turretYawDeg = 0;
  state.params = { ...DEFAULT_PARAMS };
  state.bodyOffset = { x: 0, y: 0, z: 0, rx: 0, ry: 0, rz: 0 };
  for (const def of LEG_DEFS) state.footOffsets[def.id] = { x: 0, y: 0, z: 0 };
  state.manualAngles = {};
  state.selectedLeg = 'RF';
  state.explodePct = 0;
  state.explodeMode = 'full';
  state.section = { enabled: false, axis: 'x', pos: 0, inv: false };
  state.avatar = false;
  state.supportPoly = false;
  state.sim = { gait: 'tripod', slopeDeg: 0, payloadKg: 0, playing: true, cursorPhase: 0, cloud: 'off' };
  state.mfg.asmStep = 8;
  state.mfg.asmPlaying = false;

  setMfgView('assembly');
  hx7.buildRobot(state.params);
  hx7.setSectionPlane(false, 'x', 0, false);
  hx7.applyExplodeAndAssembly(0, 'full', 8);
  selectPart(null);

  camera.position.copy(DEFAULT_CAM_POS);
  controls.target.copy(DEFAULT_CAM_TGT);
  controls.update();

  syncModeUI();
  syncControlUI();
  syncParametricUI();
  syncSimUI();
  syncAssemblyStepUI();
  return getLiveState();
}

function applyControlSignal(cmd) {
  if (!cmd || typeof cmd !== 'object') return getLiveState();
  if (state.mfg.view !== 'assembly' && cmd.type !== 'mfg_view') {
    setMfgView('assembly');
  }

  switch (cmd.type) {
    case 'reset':
      resetAll();
      break;

    case 'gait_control':
      if (cmd.gait && GAIT_CONFIGS[cmd.gait]) {
        state.gait = cmd.gait;
        state.sim.gait = cmd.gait;
      }
      if (cmd.playing !== undefined) state.playing = !!cmd.playing;
      if (cmd.obstacleMode !== undefined) state.obstacleMode = !!cmd.obstacleMode;
      if (cmd.laserScan !== undefined) state.laserScan = !!cmd.laserScan;
      if (cmd.turretSpin !== undefined) state.turretSpin = !!cmd.turretSpin;
      if (cmd.slopeDeg !== undefined) state.sim.slopeDeg = clamp(Number(cmd.slopeDeg), 0, 25);
      if (cmd.clearFootOffsets) {
        for (const def of LEG_DEFS) state.footOffsets[def.id] = { x: 0, y: 0, z: 0 };
        state.manualAngles = {};
      }
      if (state.explodePct > 0) setExplode(0);
      syncControlUI();
      syncSimUI();
      break;

    case 'gait_play':
      state.playing = !!cmd.playing;
      syncControlUI();
      break;

    case 'set_stance_height':
      if (cmd.playing !== undefined) state.playing = !!cmd.playing;
      setParam('stand_height_mm', cmd.stand_height_mm ?? 95);
      syncControlUI();
      break;

    case 'service_hatch':
      state.playing = false;
      setExplode(cmd.explodePct ?? 65, 'hatch');
      selectPart(cmd.selectPart || 'Main_Controller', cmd.highlightParts || ['Battery', 'Main_Controller']);
      syncControlUI();
      break;

    case 'leg_foot_delta': {
      const lid = cmd.legId;
      if (lid && state.footOffsets[lid]) {
        if (cmd.pauseGait) state.playing = false;
        delete state.manualAngles[lid];
        const cur = state.footOffsets[lid];
        const dxM = (cmd.deltaMm?.x || 0) / 1000;
        const dyM = (cmd.deltaMm?.y || 0) / 1000;
        const dzM = (cmd.deltaMm?.z || 0) / 1000;
        cur.x = clamp(cur.x + dxM, -0.11, 0.11);
        cur.y = clamp(cur.y + dyM, 0, 0.165);
        cur.z = clamp(cur.z + dzM, -0.11, 0.11);
        state.selectedLeg = lid;
        if (cmd.selectPart) selectPart(cmd.selectPart);
        syncControlUI();
      }
      break;
    }

    case 'turret_yaw':
      state.turretSpin = false;
      if (cmd.relative) {
        state.turretYawDeg = ((state.turretYawDeg + (cmd.deltaDeg || 0) + 540) % 360) - 180;
      } else {
        state.turretYawDeg = clamp(cmd.targetDeg ?? 0, -180, 180);
      }
      if (cmd.selectPart) selectPart(cmd.selectPart);
      syncControlUI();
      break;

    case 'laser_toggle':
      state.laserScan = !!cmd.laserScan;
      state.turretSpin = !!cmd.turretSpin;
      syncControlUI();
      break;

    case 'explode':
      setExplode(cmd.pct ?? 0, 'full');
      break;

    case 'section':
      if (cmd.enabled === false) {
        setSection(state.section.axis, state.section.pos, state.section.inv, false);
      } else {
        state.mode = 'section';
        setSection(cmd.axis || 'x', cmd.pos ?? 0, !!cmd.inv, true);
      }
      break;

    case 'avatar':
      setAvatar(!!cmd.on);
      break;

    case 'sim_update':
      setSim(cmd);
      state.activeTab = 'sim';
      syncTabUI();
      break;

    case 'mfg_view':
      state.activeTab = 'mfg';
      syncTabUI();
      setMfgView(cmd.view || 'assembly');
      break;

    default:
      break;
  }

  stepKinematicsAndRender(0);
  return getLiveState();
}

function execNaturalLanguage(text) {
  const compiled = compileNaturalLanguage(text, getLiveState());
  showToast(compiled.message, !compiled.ok);
  if (compiled.ok && compiled.signal) {
    applyControlSignal(compiled.signal);
  }
  return {
    ok: compiled.ok,
    message: compiled.message,
    signal: compiled.signal,
    state: getLiveState(),
  };
}

function getLiveState() {
  const ev = lastSimEval || evaluateSimCondition();
  const footOffsetsCopy = {};
  for (const def of LEG_DEFS) {
    const o = state.footOffsets[def.id];
    footOffsetsCopy[def.id] = { x: +o.x.toFixed(4), y: +o.y.toFixed(4), z: +o.z.toFixed(4) };
  }
  const legsSummary = {};
  if (lastIkState) {
    for (const l of lastIkState.legs) {
      legsSummary[l.id] = {
        yawDeg: l.yawDeg,
        liftDeg: l.liftDeg,
        kneeDeg: l.kneeDeg,
        contact: l.contact,
        footYmm: +(l.fk.footCenter.y * 1000).toFixed(1),
      };
    }
  }
  return {
    model: 'hx7-ledger',
    mode: state.mode,
    activeTab: state.activeTab,
    gait: state.gait,
    playing: state.playing,
    obstacleMode: state.obstacleMode,
    laserScan: state.laserScan,
    turretSpin: state.turretSpin,
    turretYawDeg: +state.turretYawDeg.toFixed(1),
    explodePct: state.explodePct,
    section: { ...state.section },
    avatar: state.avatar,
    supportPoly: state.supportPoly,
    selectedPart: state.selectedPart,
    selectedLeg: state.selectedLeg,
    params: { ...state.params },
    bodyOffset: { ...state.bodyOffset },
    footOffsets: footOffsetsCopy,
    legs: legsSummary,
    sim: {
      gait: state.sim.gait,
      slopeDeg: state.sim.slopeDeg,
      payloadKg: state.sim.payloadKg,
      cloud: state.sim.cloud,
      peakTorqueNm: ev.peakTorqueNm,
      femurVmMpa: ev.femurVmMpa,
      femurSF: ev.femurSF,
      overload: ev.overload,
    },
    telemetry: {
      stabilityMarginMm: lastIkState?.support?.marginMm ?? ev.rmsMarginMm,
      groundedCount: lastIkState?.groundedCount ?? 6,
      bvhPenetrations: lastIkState?.clearance?.penetrations ?? 0,
      minClearanceMm: lastIkState?.clearance?.minClearanceMm ?? 118.4,
    },
  };
}

// Expose exact global API contract
window.CANTUS_ENG = {
  execNaturalLanguage,
  applyControlSignal,
  getLiveState,
  setMode,
  setExplode,
  setSection,
  setAvatar,
  setParam,
  setSim,
  setCleanCoverMode,
  reset: resetAll,
};

// ============================================================================
// Raycasting & Direct Manipulation (Orbit Click / 6-DoF Body / Foot & Turret IK)
// ============================================================================
const raycaster = new THREE.Raycaster();
const pointerNDC = new THREE.Vector2();
const dragPlane = new THREE.Plane();
const dragIntersect = new THREE.Vector3();

const dragCtx = {
  active: false,
  kind: null, // 'body' | 'foot' | 'turret'
  legId: null,
  startX: 0,
  startY: 0,
  moved: false,
  startBodyOffset: null,
  startFootOffset: null,
  startHitWorld: new THREE.Vector3(),
  startTurretDeg: 0,
};

function updateNDC(ev) {
  const rect = canvas.getBoundingClientRect();
  pointerNDC.x = ((ev.clientX - rect.left) / rect.width) * 2 - 1;
  pointerNDC.y = -((ev.clientY - rect.top) / rect.height) * 2 + 1;
}

function getRobotMeshes() {
  const list = [];
  hx7.root.traverse((obj) => {
    if (obj.isMesh && obj.visible && !obj.userData?.dragKind && !obj.name.includes('Laser') && !obj.name.includes('Fan')) {
      list.push(obj);
    }
  });
  return list;
}

canvas.addEventListener('pointerdown', (ev) => {
  if (ev.button !== 0 || state.mfg.view !== 'assembly') return;
  updateNDC(ev);
  raycaster.setFromCamera(pointerNDC, camera);
  dragCtx.startX = ev.clientX;
  dragCtx.startY = ev.clientY;
  dragCtx.moved = false;
  dragCtx.active = false;

  if (state.mode === 'partdrag') {
    const hHits = raycaster.intersectObjects(hx7.dragHandles, false);
    if (hHits.length > 0) {
      const hit = hHits[0];
      const meta = hit.object.userData;
      controls.enabled = false;
      canvas.classList.add('grabbing');
      dragCtx.active = true;
      dragCtx.kind = meta.dragKind;
      dragCtx.startHitWorld.copy(hit.point);

      const camDir = new THREE.Vector3();
      camera.getWorldDirection(camDir);
      dragPlane.setFromNormalAndCoplanarPoint(camDir.negate(), hit.point);

      if (meta.dragKind === 'foot') {
        dragCtx.legId = meta.legId;
        state.playing = false;
        delete state.manualAngles[meta.legId];
        dragCtx.startFootOffset = { ...state.footOffsets[meta.legId] };
        selectPart('Mount_' + meta.legId);
        syncControlUI();
      } else if (meta.dragKind === 'turret') {
        state.turretSpin = false;
        dragCtx.startTurretDeg = state.turretYawDeg;
        selectPart('Turret');
        syncControlUI();
      }
      return;
    }
  }

  if (state.mode === 'body6dof') {
    const rHits = raycaster.intersectObjects(getRobotMeshes(), false);
    if (rHits.length > 0) {
      controls.enabled = false;
      canvas.classList.add('grabbing');
      dragCtx.active = true;
      dragCtx.kind = 'body';
      dragCtx.startHitWorld.copy(rHits[0].point);
      dragCtx.startBodyOffset = { ...state.bodyOffset };
      const camDir = new THREE.Vector3();
      camera.getWorldDirection(camDir);
      dragPlane.setFromNormalAndCoplanarPoint(camDir.negate(), rHits[0].point);
      return;
    }
  }
});

canvas.addEventListener('pointermove', (ev) => {
  if (state.mfg.view !== 'assembly') return;
  updateNDC(ev);
  raycaster.setFromCamera(pointerNDC, camera);

  if (!dragCtx.active) {
    if (state.mode === 'partdrag') {
      const hits = raycaster.intersectObjects(hx7.dragHandles, false);
      canvas.classList.toggle('interactive-hover', hits.length > 0);
    } else if (state.mode === 'body6dof') {
      const hits = raycaster.intersectObjects(getRobotMeshes(), false);
      canvas.classList.toggle('interactive-hover', hits.length > 0);
    } else {
      canvas.classList.remove('interactive-hover');
    }
    return;
  }

  const dxPx = ev.clientX - dragCtx.startX;
  const dyPx = ev.clientY - dragCtx.startY;
  if (Math.hypot(dxPx, dyPx) > 3) dragCtx.moved = true;

  if (dragCtx.kind === 'turret') {
    state.turretYawDeg = ((dragCtx.startTurretDeg + dxPx * 0.65 + 540) % 360) - 180;
    syncControlUI();
    return;
  }

  if (dragCtx.kind === 'foot' && dragCtx.legId) {
    if (raycaster.ray.intersectPlane(dragPlane, dragIntersect)) {
      const delta = dragIntersect.clone().sub(dragCtx.startHitWorld);
      const base = dragCtx.startFootOffset;
      state.footOffsets[dragCtx.legId] = {
        x: clamp(base.x + delta.x, -0.11, 0.11),
        y: clamp(base.y + delta.y, 0.0, 0.165),
        z: clamp(base.z + delta.z, -0.11, 0.11),
      };
    }
    return;
  }

  if (dragCtx.kind === 'body') {
    const base = dragCtx.startBodyOffset;
    if (ev.shiftKey) {
      state.bodyOffset.rx = clamp(base.rx + dxPx * 0.003, -0.24, 0.24);
      state.bodyOffset.rz = clamp(base.rz - dyPx * 0.003, -0.24, 0.24);
    } else if (raycaster.ray.intersectPlane(dragPlane, dragIntersect)) {
      const delta = dragIntersect.clone().sub(dragCtx.startHitWorld);
      state.bodyOffset.x = clamp(base.x + delta.x * 0.75, -0.085, 0.085);
      state.bodyOffset.y = clamp(base.y + delta.y * 0.75, -0.048, 0.065);
      state.bodyOffset.z = clamp(base.z + delta.z * 0.75, -0.085, 0.085);
    }
  }
});

function finishDrag(ev) {
  const wasActive = dragCtx.active;
  const wasMoved = dragCtx.moved;
  if (dragCtx.active) {
    dragCtx.active = false;
    dragCtx.kind = null;
    controls.enabled = true;
    canvas.classList.remove('grabbing');
  }

  // Click-to-select any robot part (outline + SVG leader callout)
  if (!wasActive && !wasMoved && ev && ev.type === 'pointerup' && ev.button === 0 && state.mfg.view === 'assembly') {
    const dist = Math.hypot(ev.clientX - dragCtx.startX, ev.clientY - dragCtx.startY);
    if (dist < 5) {
      updateNDC(ev);
      raycaster.setFromCamera(pointerNDC, camera);
      const hits = raycaster.intersectObjects(getRobotMeshes(), false);
      if (hits.length > 0) {
        const pid = hits[0].object.userData?.partId;
        if (pid) selectPart(pid);
      } else {
        selectPart(null);
      }
    }
  }
}

canvas.addEventListener('pointerup', finishDrag);
window.addEventListener('pointercancel', () => finishDrag(null));

// ============================================================================
// Wire DOM Event Listeners (Zones 1-4)
// ============================================================================
function wireUI() {
  // Top bar reset & drawer toggle
  $('#btn-reset')?.addEventListener('click', () => {
    resetAll();
    showToast('已复位全部姿态、几何参数、剖切面与视角');
  });

  const drawer = $('#ce-drawer');
  const toggleBtn = $('#btn-toggle-drawer');
  function setDrawerCollapsed(collapsed) {
    drawer?.classList.toggle('collapsed', collapsed);
    document.body.classList.toggle('drawer-collapsed', collapsed);
    toggleBtn?.setAttribute('aria-expanded', String(!collapsed));
  }
  toggleBtn?.addEventListener('click', () => {
    setDrawerCollapsed(!drawer?.classList.contains('collapsed'));
  });
  // Zone [5]: Mobile 390x844 starts with drawer collapsed
  if (window.innerWidth <= 820) {
    setDrawerCollapsed(true);
  }

  // Zone [2]: 6-Mode Bar
  $$('#ce-mode-bar .ce-mode-btn').forEach((btn) => {
    btn.addEventListener('click', () => setMode(btn.dataset.mode));
  });

  // Inline Explode Popover
  $('#explode-slider')?.addEventListener('input', (e) => setExplode(e.target.value, 'full'));
  $('#btn-explode-65')?.addEventListener('click', () => {
    setExplode(65, 'hatch');
    selectPart('Main_Controller', ['Battery', 'Main_Controller']);
  });
  $('#btn-explode-100')?.addEventListener('click', () => setExplode(100, 'full'));
  $('#btn-explode-0')?.addEventListener('click', () => {
    setExplode(0, 'full');
    if (state.mode === 'explode') state.mode = 'orbit';
    syncModeUI();
  });

  // Inline Section Popover
  $$('#section-bar .ce-axis-btn').forEach((btn) => {
    btn.addEventListener('click', () => setSection(btn.dataset.clipAxis, state.section.pos, state.section.inv, true));
  });
  $('#section-slider')?.addEventListener('input', (e) => {
    setSection(state.section.axis, e.target.value, state.section.inv, true);
  });
  $('#btn-section-inv')?.addEventListener('click', () => {
    setSection(state.section.axis, state.section.pos, !state.section.inv, true);
  });
  $('#btn-section-off')?.addEventListener('click', () => {
    setSection(state.section.axis, state.section.pos, state.section.inv, false);
  });

  // Zone [3]: NL Bar + Quick Chips + Toast Close
  $('#nl-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const inp = $('#nl-input');
    if (!inp) return;
    const val = inp.value.trim();
    if (!val) return;
    execNaturalLanguage(val);
    inp.value = '';
  });
  $$('.ce-nl-chip').forEach((chip) => {
    chip.addEventListener('click', () => execNaturalLanguage(chip.dataset.nl));
  });
  $('#nl-toast-close')?.addEventListener('click', () => $('#nl-toast')?.classList.add('hidden'));

  // Zone [4]: Drawer 4 Tabs
  $$('#ce-drawer .ce-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      state.activeTab = tab.dataset.tab;
      syncTabUI();
    });
  });

  // Tab 1: Gait, Play, Laser, Obstacle, Joint Sliders, Skeleton, Part Catalog
  $$('#pane-control [data-gait]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.gait = btn.dataset.gait;
      state.sim.gait = btn.dataset.gait;
      state.playing = true;
      state.manualAngles = {};
      syncControlUI();
      syncSimUI();
    });
  });
  $('#btn-gait-play')?.addEventListener('click', () => {
    state.playing = !state.playing;
    if (state.playing) state.manualAngles = {};
    syncControlUI();
  });
  $('#btn-laser-scan')?.addEventListener('click', () => {
    state.laserScan = !state.laserScan;
    state.turretSpin = state.laserScan;
    syncControlUI();
  });
  $('#btn-obstacle-mode')?.addEventListener('click', () => {
    state.obstacleMode = !state.obstacleMode;
    if (state.obstacleMode) {
      state.sim.slopeDeg = 0;
      state.playing = true;
    }
    syncControlUI();
    syncSimUI();
  });

  $$('.ce-leg-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.selectedLeg = btn.dataset.leg;
      selectPart('Mount_' + state.selectedLeg);
      syncControlUI();
      syncJointSlidersFromIK(lastIkState);
    });
  });

  function onManualJointSlider() {
    state.playing = false;
    const yawDeg = parseFloat($('#sl-joint-yaw')?.value || '0');
    const liftDeg = parseFloat($('#sl-joint-lift')?.value || '34');
    const kneeDeg = parseFloat($('#sl-joint-knee')?.value || '-108');
    state.manualAngles[state.selectedLeg] = {
      yaw: yawDeg * DEG2RAD,
      lift: liftDeg * DEG2RAD,
      knee: kneeDeg * DEG2RAD,
    };
    syncControlUI();
  }
  $('#sl-joint-yaw')?.addEventListener('input', onManualJointSlider);
  $('#sl-joint-lift')?.addEventListener('input', onManualJointSlider);
  $('#sl-joint-knee')?.addEventListener('input', onManualJointSlider);

  $('#sl-turret-yaw')?.addEventListener('input', (e) => {
    state.turretSpin = false;
    state.turretYawDeg = parseFloat(e.target.value) || 0;
    syncControlUI();
  });

  $('#chk-avatar')?.addEventListener('change', (e) => setAvatar(e.target.checked));
  $('#chk-support-poly')?.addEventListener('change', (e) => {
    state.supportPoly = e.target.checked;
    if (!e.target.checked && state.avatar) setAvatar(false);
  });

  $('#part-search')?.addEventListener('input', (e) => renderPartCatalog(e.target.value));

  // Tab 2: Parametric Modeling Sliders
  $('#psl-chassis')?.addEventListener('input', (e) => setParam('chassis_radius_mm', e.target.value));
  $('#psl-femur')?.addEventListener('input', (e) => setParam('femur_length_mm', e.target.value));
  $('#psl-tibia')?.addEventListener('input', (e) => setParam('tibia_length_mm', e.target.value));
  $('#psl-wall')?.addEventListener('input', (e) => setParam('leg_wall_mm', e.target.value));
  $('#psl-height')?.addEventListener('input', (e) => setParam('stand_height_mm', e.target.value));
  $('#btn-param-reset')?.addEventListener('click', () => {
    state.params = { ...DEFAULT_PARAMS };
    hx7.buildRobot(state.params);
    syncParametricUI();
    syncSimUI();
    showToast('参数化尺寸已恢复标准出厂规格');
  });

  // Tab 3: Multiphysics Simulation Controls
  $$('#sim-gait-group [data-sim-gait]').forEach((btn) => {
    btn.addEventListener('click', () => setSim({ gait: btn.dataset.simGait }));
  });
  $('#sim-slope')?.addEventListener('input', (e) => setSim({ slopeDeg: parseFloat(e.target.value) }));
  $('#sim-payload')?.addEventListener('input', (e) => setSim({ payloadKg: parseFloat(e.target.value) }));
  $('#btn-sim-play')?.addEventListener('click', () => setSim({ playing: !state.sim.playing }));
  $('#sim-cloud-select')?.addEventListener('change', (e) => setSim({ cloud: e.target.value }));

  // Tab 4: Manufacturing & Downloads Controls
  $$('#mfg-view-group [data-mfg-view]').forEach((btn) => {
    btn.addEventListener('click', () => setMfgView(btn.dataset.mfgView));
  });
  $('#mfg-asm-step')?.addEventListener('input', (e) => {
    state.mfg.asmStep = parseInt(e.target.value, 10);
    state.mfg.asmPlaying = false;
    syncAssemblyStepUI();
  });
  $('#btn-asm-play')?.addEventListener('click', () => {
    if (state.mfg.asmStep >= 8) state.mfg.asmStep = 0;
    state.mfg.asmPlaying = !state.mfg.asmPlaying;
    const b = $('#btn-asm-play');
    if (b) b.textContent = state.mfg.asmPlaying ? '暂停装配' : '播放装配动画';
    syncAssemblyStepUI();
  });
  $('#btn-asm-reset')?.addEventListener('click', () => {
    state.mfg.asmPlaying = false;
    state.mfg.asmStep = 8;
    const b = $('#btn-asm-play');
    if (b) b.textContent = '播放装配动画';
    syncAssemblyStepUI();
  });

  $('#mfg-print-layer')?.addEventListener('input', (e) => {
    state.mfg.printLayer = parseInt(e.target.value, 10);
    if ($('#mfg-print-val')) $('#mfg-print-val').textContent = `${state.mfg.printLayer} / 32`;
    hx7.updatePrintPreview(state.mfg.printLayer, performance.now() * 0.001);
  });
  $('#btn-print-play')?.addEventListener('click', () => {
    state.mfg.printPlaying = !state.mfg.printPlaying;
    const b = $('#btn-print-play');
    if (b) b.textContent = state.mfg.printPlaying ? '暂停切片演示' : '动态切片演示';
  });

  $('#mfg-cnc-prog')?.addEventListener('input', (e) => {
    state.mfg.cncProg = parseInt(e.target.value, 10);
    if ($('#mfg-cnc-val')) $('#mfg-cnc-val').textContent = `${state.mfg.cncProg}%`;
    hx7.updateCncPreview(state.mfg.cncProg, performance.now() * 0.001);
  });
  $('#btn-cnc-play')?.addEventListener('click', () => {
    state.mfg.cncPlaying = !state.mfg.cncPlaying;
    const b = $('#btn-cnc-play');
    if (b) b.textContent = state.mfg.cncPlaying ? '暂停刀路模拟' : '继续刀路模拟';
  });

  $('#bom-search')?.addEventListener('input', (e) => renderBomTable(e.target.value));
}

// ============================================================================
// Load Dynamic Data Bundles (sim_bundle.json & mfg_bundle.json)
// ============================================================================
async function loadDataBundles() {
  try {
    const res = await fetch('./data/sim_bundle.json', { cache: 'no-cache' });
    if (res.ok) {
      const json = await res.json();
      if (json && typeof json === 'object') {
        simBundle = { ...createFallbackSimBundle(), ...json };
        simBundleLoaded = true;
        if (simBundle.fea) hx7.rebuildFeaCloud(simBundle.fea);
        syncSimUI();
      }
    }
  } catch {
    // Graceful fallback active
  }

  try {
    const res = await fetch('./data/mfg_bundle.json', { cache: 'no-cache' });
    if (res.ok) {
      const json = await res.json();
      if (json && typeof json === 'object') {
        mfgBundle = { ...createFallbackMfgBundle(), ...json };
        renderBomTable($('#bom-search')?.value || '');
        renderDownloadsList();
      }
    }
  } catch {
    // Graceful fallback active
  }
}

// ============================================================================
// Main Real-Time Simulation & Render Loop
// ============================================================================
let lastFrameMs = performance.now();
let uiThrottleAccum = 0;

function stepKinematicsAndRender(dt) {
  if (state.playing) {
    state.gaitTime += dt;
  }
  if (state.turretSpin && state.laserScan) {
    const spinRate = state.gait === 'wave' ? 95 : 58; // deg/s
    state.turretYawDeg = ((state.turretYawDeg + spinRate * dt + 540) % 360) - 180;
  }
  if (state.sim.playing) {
    state.sim.cursorPhase = (state.sim.cursorPhase + dt * 0.45) % 1;
  }

  // Tab 4 animated manufacturing overlays
  if (state.mfg.view === 'assembly' && state.mfg.asmPlaying) {
    state.mfg.asmAccum += dt;
    if (state.mfg.asmAccum > 0.85) {
      state.mfg.asmAccum = 0;
      state.mfg.asmStep += 1;
      if (state.mfg.asmStep > 8) {
        state.mfg.asmStep = 8;
        state.mfg.asmPlaying = false;
        const b = $('#btn-asm-play');
        if (b) b.textContent = '播放装配动画';
      }
      syncAssemblyStepUI();
    }
  } else if (state.mfg.view === 'print') {
    if (state.mfg.printPlaying) {
      state.mfg.printAccum += dt;
      if (state.mfg.printAccum > 0.16) {
        state.mfg.printAccum = 0;
        state.mfg.printLayer = state.mfg.printLayer >= 32 ? 1 : state.mfg.printLayer + 1;
        if ($('#mfg-print-layer')) $('#mfg-print-layer').value = String(state.mfg.printLayer);
        if ($('#mfg-print-val')) $('#mfg-print-val').textContent = `${state.mfg.printLayer} / 32`;
      }
    }
    hx7.updatePrintPreview(state.mfg.printLayer, performance.now() * 0.001);
  } else if (state.mfg.view === 'cnc') {
    if (state.mfg.cncPlaying) {
      state.mfg.cncProg = (state.mfg.cncProg + dt * 16) % 100;
      if ($('#mfg-cnc-prog')) $('#mfg-cnc-prog').value = String(Math.round(state.mfg.cncProg));
      if ($('#mfg-cnc-val')) $('#mfg-cnc-val').textContent = `${Math.round(state.mfg.cncProg)}%`;
    }
    hx7.updateCncPreview(state.mfg.cncProg, performance.now() * 0.001);
  }

  // Solve 18-DoF IK + Inter-Leg Clearance + Support Polygon
  lastIkState = solveHexapodState({
    time: state.gaitTime,
    gait: state.gait,
    playing: state.playing,
    obstacleMode: state.obstacleMode,
    slopeDeg: state.sim.slopeDeg,
    params: state.params,
    bodyOffset: state.bodyOffset,
    footOffsets: state.footOffsets,
    manualAngles: state.manualAngles,
  });

  const ev = lastSimEval || evaluateSimCondition();
  hx7.applyPose({
    ikState: lastIkState,
    turretYawRad: state.turretYawDeg * DEG2RAD,
    laserScan: state.laserScan,
    slopeDeg: state.sim.slopeDeg,
    obstacleMode: state.obstacleMode,
    showAvatar: state.avatar,
    showSupport: state.supportPoly || state.sim.cloud === 'support',
    showFeaCloud: state.sim.cloud === 'vonmises',
    feaVmRatio: ev.vmRatio,
    time: performance.now() * 0.001,
  });

  // Strict OrbitControls floor collision guard
  controls.update();
  if (camera.position.y < 0.04) camera.position.y = 0.04;
  controls.target.y = clamp(controls.target.y, 0.02, 0.36);

  renderer.render(scene, camera);
  updateSvgCallout();

  uiThrottleAccum += dt;
  if (uiThrottleAccum >= 0.08 || dt === 0) {
    uiThrottleAccum = 0;
    syncTopKPIs(lastIkState);
    syncJointSlidersFromIK(lastIkState);
    if (state.activeTab === 'sim') {
      drawSimChart(ev, state.sim.cursorPhase);
    }
    if (state.activeTab === 'parametric') {
      syncParametricUI();
    }
    if (state.turretSpin && state.laserScan && $('#sl-turret-yaw') && document.activeElement !== $('#sl-turret-yaw')) {
      $('#sl-turret-yaw').value = String(Math.round(state.turretYawDeg));
      if ($('#val-turret-yaw')) $('#val-turret-yaw').textContent = `${Math.round(state.turretYawDeg)}°`;
    }
  }
}

function animate(nowMs) {
  requestAnimationFrame(animate);
  const dt = Math.min(0.05, Math.max(0, (nowMs - lastFrameMs) * 0.001));
  lastFrameMs = nowMs;
  stepKinematicsAndRender(dt);
}

window.addEventListener('resize', () => {
  const w = window.innerWidth;
  const h = window.innerHeight;
  const prevPortrait = camera.aspect < 0.85;
  camera.aspect = w / Math.max(1, h);
  camera.updateProjectionMatrix();
  renderer.setSize(w, h);
  if ((camera.aspect < 0.85) !== prevPortrait) {
    fitCameraForViewport();
    controls.update();
  }
});

// ============================================================================
// Bootstrap
// ============================================================================
wireUI();
renderPartCatalog('');
renderBomTable('');
renderDownloadsList();
syncModeUI();
syncTabUI();
syncControlUI();
syncParametricUI();
syncSimUI();
syncAssemblyStepUI();

// Check ?cover=1 query param for spotless cover.webp capture
const urlParams = new URLSearchParams(window.location.search);
if (urlParams.get('cover') === '1') {
  setCleanCoverMode(true);
}

loadDataBundles();
stepKinematicsAndRender(0);
requestAnimationFrame(animate);
