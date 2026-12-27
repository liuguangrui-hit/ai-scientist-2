/**
 * Cantus Engineering v2.0 — Track E5
 * Human Eye Biophotonics & Glaucoma Biomechanics Digital Twin
 * Pure offline WebGL2 (Three.js r168 ES modules) — Zero external CDNs
 */

import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

/* ==========================================================================
 * 1. LOCKED G19 PARAMETERS & ANATOMICAL CATALOG
 * ========================================================================== */
const G19 = Object.freeze({
  axial_length_emmetropia_mm: 24.0,
  cornea_R1_mm: 7.72,
  cornea_k1: -0.26,
  cornea_R2_mm: 6.5,
  cornea_cct_intact_um: 550.0,
  cornea_cct_lasik_um: 430.0,
  acd_mm: 3.05,
  pupil_z_mm: 3.55,
  pupil_min_mm: 2.0,
  pupil_nom_mm: 3.5,
  pupil_max_mm: 8.0,
  lens_R3_mm: 10.2,
  lens_R4_mm: -6.0,
  lens_thick_mm: 3.6,
  n_cornea: 1.376,
  n_aqueous: 1.336,
  n_lens_core: 1.406,
  n_vitreous: 1.336,
  n_iol: 1.55,
  iol_nominal_D: 21.0,
  iol_elp_mm: 4.65,
  iop_normal: 15.0,
  iop_threshold: 21.0,
  iop_moderate: 30.0,
  iop_high: 38.0,
  sclera_E_mpa: 3.0,
  cornea_E_mpa: 0.45,
  lc_E_mpa: 0.3,
  // Local GLB reference coordinates (1 unit = 10 mm, optical axis = X)
  CORNEA_APEX_X: -1.247,
  IRIS_PLANE_X: -0.905,
  LENS_CENTER_X: -0.774,
  IOL_PLANE_X: -0.782, // -1.247 + 0.465 (ELP = 4.65 mm)
  FOVEA_X: 1.037,
  SCLERA_POST_X: 1.155,
  OPTIC_DISC_POS: new THREE.Vector3(0.995, -0.029, -0.286),
  IRIS_R_MIN_REST: 0.206,
  IRIS_R_MAX_REST: 0.566,
});

const LAYER_GROUPS = {
  cornea: [
    'Cornea_FrontUpper', 'Cornea_FrontLower', 'Cornea_Rear',
    'SchlemmCanal_Front', 'SchlemmCanal_Rear',
    'TrabecularMeshwork_Front', 'TrabecularMeshwork_Rear',
  ],
  iris: ['Iris_Front', 'Iris_Rear', 'Pupil_DarkBacking'],
  lens: ['CrystallineLens', 'Ciliary_Front', 'Ciliary_Rear', 'Zonules_Front', 'Zonules_Rear'],
  retina: [
    'Retina_FrontUpper', 'Retina_FrontLower', 'Retina_Rear',
    'RetinalVessels_Arteries', 'RetinalVessels_Veins', 'OpticDisc_Papilla',
  ],
  choroid: ['Choroid_FrontUpper', 'Choroid_FrontLower', 'Choroid_Rear'],
  sclera_nerve: [
    'Sclera_FrontUpper', 'Sclera_FrontLower', 'Sclera_Rear',
    'OpticNerve_Sheath', 'OpticNerve_Axons', 'OpticNerve_CentralVessel',
    'ExtraocularMuscles_Front', 'ExtraocularMuscles_Back',
  ],
};

const LAYER_EXPLODE_X = {
  cornea: -1.18,
  iris: -0.68,
  lens: -0.22,
  retina: 0.32,
  choroid: 0.74,
  sclera_nerve: 1.18,
};

const POSTERIOR_STRETCH_PREFIXES = [
  'Sclera_', 'Choroid_', 'Retina_', 'RetinalVessels_', 'ExtraocularMuscles_',
];
const POSTERIOR_RIGID_NAMES = new Set([
  'OpticDisc_Papilla', 'OpticNerve_Sheath', 'OpticNerve_Axons', 'OpticNerve_CentralVessel',
]);

const ANATOMY_CATALOG = [
  {
    id: 'cornea',
    zh: '角膜穹顶',
    en: 'Cornea',
    meshes: ['Cornea_FrontUpper', 'Cornea_FrontLower', 'Cornea_Rear'],
    meta: 'n = 1.376 · E = 0.45 MPa',
    extra: 'CCT 550 μm (LASIK 430 μm) · R₁ 7.72 mm · 间隙 0.00 mm',
    tag: 'n=1.376',
  },
  {
    id: 'trabecular',
    zh: '小梁网与施莱姆管',
    en: 'Trabecular Meshwork & Schlemm Canal',
    meshes: ['TrabecularMeshwork_Front', 'TrabecularMeshwork_Rear', 'SchlemmCanal_Front', 'SchlemmCanal_Rear'],
    meta: '房水外流主通路 · 前房角',
    extra: '调节 IOP 平衡 (10–21 mmHg 生理区间)',
    tag: '房水引流',
  },
  {
    id: 'iris',
    zh: '虹膜与瞳孔光阑',
    en: 'Iris Diaphragm',
    meshes: ['Iris_Front', 'Iris_Rear'],
    meta: '动态孔径 Ø2.0–8.0 mm',
    extra: '控制球差与景深 · 暗光球差升高 40×',
    tag: 'Ø2–8mm',
  },
  {
    id: 'lens',
    zh: '自然晶状体 (GRIN)',
    en: 'Crystalline Lens',
    meshes: ['CrystallineLens'],
    meta: 'n = 1.386–1.406 · 调节 0–10 D',
    extra: '厚 3.60 mm · 赤道径 9.10 mm · 无穿模干涉',
    tag: 'GRIN',
  },
  {
    id: 'ciliary',
    zh: '睫状体与悬韧带',
    en: 'Ciliary Body & Zonules',
    meshes: ['Ciliary_Front', 'Ciliary_Rear', 'Zonules_Front', 'Zonules_Rear'],
    meta: 'Helmholtz 调节执行机构',
    extra: '睫状肌收缩释放悬韧带张力触发晶状体变凸',
    tag: '0–10 D',
  },
  {
    id: 'retina',
    zh: '视网膜与黄斑中心凹',
    en: 'Retina & Macular Fovea',
    meshes: ['Retina_FrontUpper', 'Retina_FrontLower', 'Retina_Rear'],
    meta: '成像面 AL = 24.00 mm · 锥体节距 2.5 μm',
    extra: '20/20 分辨率对应空间频率 30 lp/mm',
    tag: '像面',
  },
  {
    id: 'vessels',
    zh: '视网膜动静脉血管网',
    en: 'Retinal Vasculature',
    meshes: ['RetinalVessels_Arteries', 'RetinalVessels_Veins'],
    meta: '中央动静脉分支 · 灌注压敏感',
    extra: '高眼压 >30 mmHg 时乳头灌注显著下降',
    tag: '微循环',
  },
  {
    id: 'optic_disc',
    zh: '视神经乳头与筛板',
    en: 'Optic Disc & Lamina Cribrosa',
    meshes: ['OpticDisc_Papilla'],
    meta: 'E = 0.30 MPa · Ø1.80 mm · 厚 300 μm',
    extra: '青光眼高眼压后凸变形与轴突压迫关键薄弱区',
    tag: '0.30MPa',
  },
  {
    id: 'choroid',
    zh: '脉络膜血管层',
    en: 'Choroid',
    meshes: ['Choroid_FrontUpper', 'Choroid_FrontLower', 'Choroid_Rear'],
    meta: 'E = 0.60 MPa · 光吸收与营养层',
    extra: '抑制眼内杂散光散射 · 紧贴视网膜外层',
    tag: '遮光层',
  },
  {
    id: 'sclera',
    zh: '巩膜纤维承压外壳',
    en: 'Sclera',
    meshes: ['Sclera_FrontUpper', 'Sclera_FrontLower', 'Sclera_Rear'],
    meta: 'E = 3.00 MPa · 胶原纤维增强壳',
    extra: '承受眼内压环向应力 · 轴性近视后极部延展',
    tag: '3.00MPa',
  },
  {
    id: 'optic_nerve',
    zh: '视神经鞘与轴突束',
    en: 'Optic Nerve Complex',
    meshes: ['OpticNerve_Sheath', 'OpticNerve_Axons', 'OpticNerve_CentralVessel'],
    meta: '约 120 万节细胞轴突通路',
    extra: '位于黄斑鼻侧 15° (Z = -2.86 mm)',
    tag: '神经束',
  },
  {
    id: 'muscles',
    zh: '六条眼外肌群',
    en: 'Extraocular Muscles (6-DOF)',
    meshes: ['ExtraocularMuscles_Front', 'ExtraocularMuscles_Back'],
    meta: 'MR/LR/SR/IR/SO/IO 六自由度拮抗驱动',
    extra: '支持水平 ±30° / 垂直 ±25° 扫视运动',
    tag: '6 肌群',
  },
];

const PARAM_SLIDERS = [
  { id: 'axial_length_mm', cad: 'AXIAL_LENGTH_MM', label: '眼轴长度 AL', min: 22.0, max: 27.5, step: 0.1, def: 24.0, unit: 'mm' },
  { id: 'accommodation_D', cad: 'ACCOMMODATION_D', label: '晶状体调节力', min: 0.0, max: 10.0, step: 0.25, def: 0.0, unit: 'D' },
  { id: 'pupil_diam_mm', cad: 'PUPIL_DIAM_MM', label: '瞳孔直径', min: 2.0, max: 7.5, step: 0.1, def: 3.5, unit: 'mm' },
  { id: 'iop_mmhg', cad: 'IOP_MMHG', label: '眼内压 IOP', min: 10.0, max: 45.0, step: 1.0, def: 15.0, unit: 'mmHg' },
  { id: 'iol_power_D', cad: 'IOL_POWER_D', label: '人工晶体屈光度 IOL', min: 15.0, max: 26.0, step: 0.5, def: 21.0, unit: 'D' },
];

const DEFAULT_ASSEMBLY_STEPS = [
  { step: 1, title: '第 1/6 步：后极巩膜壳与视神经座定位', desc: '安装 3:1 SLA 树脂巩膜后壳与 CNC 6061-T6 视神经乳头筛板应变测试座。' },
  { step: 2, title: '第 2/6 步：脉络膜吸光内衬贴合', desc: '嵌入哑光黑色硅胶脉络膜内衬，消除眼内杂散反射。' },
  { step: 3, title: '第 3/6 步：视网膜像面屏与血管网校准', desc: '装配曲率半径 33.6 mm (3:1) 视网膜微网格靶屏与视盘定位销。' },
  { step: 4, title: '第 4/6 步：睫状体卡槽与晶状体 / IOL 植入', desc: '装入可更换 PMMA 晶状体或 21 D 折叠式丙烯酸非球面人工晶体模块。' },
  { step: 5, title: '第 5/6 步：虹膜可变光阑与房角装配', desc: '锁紧 Ø6–24 mm (3:1) 机械虹膜叶片光阑并校准前房角定位槽。' },
  { step: 6, title: '第 6/6 步：角膜穹顶卡环锁紧与光轴合拢', desc: 'CNC 6061-T6 卡环固定抛光 PMMA 非球面角膜，完成 72.0 mm (3:1) 光轴准直。' },
];

const DEFAULT_BOM = [
  { name: '3:1 巩膜主壳体（前/后对开）', material: '医用级白色 SLA 树脂', process: 'SLA 50 μm 光固化', qty: 2, mass_g: 118.5 },
  { name: '非球面透明角膜穹顶 (R₁=23.16 mm)', material: '光学级 PMMA (n=1.49)', process: '五轴精车 + 钻石抛光', qty: 1, mass_g: 22.4 },
  { name: '光学角膜锁紧卡环 (Ø42 mm)', material: '6061-T6 铝合金阳极氧化', process: 'CNC 车铣复合 ±0.02 mm', qty: 1, mass_g: 34.2 },
  { name: '可调光阑虹膜组件', material: '301 弹簧钢片 + POM 拨环', process: '激光微切割 + 装配', qty: 1, mass_g: 28.6 },
  { name: '自然晶状体 / 21D IOL 双模插芯', material: '疏水丙烯酸 / 光学硅胶', process: '微注塑成型', qty: 2, mass_g: 16.8 },
  { name: '视网膜像面与筛板应变底座', material: 'TPU 85A + 铝基法兰', process: 'SLS 尼龙 + 硅胶灌注', qty: 1, mass_g: 44.5 },
  { name: '6 自由度眼外肌牵引支架与紧固件', material: '304 不锈钢 M3 + 编织线', process: '标准件装配', qty: 1, mass_g: 21.4 },
];

const DEFAULT_DOWNLOADS = [
  { label: '人眼 32 部件三维装配体 (.glb)', badge: 'GLB', desc: '高精 PBR 解剖网格与纹理原件', size_human: '2.35 MB', href: 'assets/eye_assembly.glb' },
  { label: '多物理仿真求解数据包 (.json)', badge: 'JSON', desc: 'Gullstrand 光追 MTF 与青光眼 FEA 数据', size_human: '数据同步中', href: 'data/sim_bundle.json' },
  { label: '制造工艺与 BOM 清单 (.json)', badge: 'JSON', desc: '3:1 教学仿体切片/CNC 刀路/BOM 元数据', size_human: '数据同步中', href: 'data/mfg_bundle.json' },
  { label: '完整学术与工程研究报告 (.html)', badge: 'HTML', desc: '五维生物光学与青光眼生物力学分析报告', size_human: '在线阅读', href: 'report.html' },
];

/* ==========================================================================
 * 2. APPLICATION STATE
 * ========================================================================== */
const DEFAULT_STATE = {
  axial_length_mm: 24.0,
  accommodation_D: 0.0,
  pupil_diam_mm: 3.5,
  iop_mmhg: 15.0,
  iol_mode: false,
  iol_power_D: 21.0,
  simState: 'emmetropia',
  gazeYaw: 0.0,
  gazePitch: 0.0,
  showRays: true,
  showCorrectiveLens: false,
  showGlaucomaHeatmap: false,
  cutawayWindow: true,
  avatarVisible: false,
  pupilCompareMode: false,
  mode: 'orbit',
  explode: 0.0,
  sectionEnabled: false,
  sectionAxis: 'y',
  sectionPos: 0.0,
  sectionFlip: false,
  assemblyStep: 6,
  sliceLayer: 120,
  selectedPartId: null,
  activeTab: 'control',
  sixDofPos: [0, 0, 0],
  sixDofRot: [0, 0, 0],
};

const state = { ...DEFAULT_STATE, sixDofPos: [0, 0, 0], sixDofRot: [0, 0, 0] };

let simBundleData = null;
let mfgBundleData = null;
let simPlayTimer = null;
let asmPlayTimer = null;
let cncAnimPhase = 0;

/* ==========================================================================
 * 3. REAL-TIME BIOPHOTONICS & GLAUCOMA BIOMECHANICS PHYSICS ENGINE
 * ========================================================================== */
function clamp(v, lo, hi) {
  return Math.max(lo, Math.min(hi, v));
}

function computeOpticsAndBiomechanics(overrides = {}) {
  const al = overrides.axial_length_mm ?? state.axial_length_mm;
  const accom = overrides.accommodation_D ?? state.accommodation_D;
  const pupil = overrides.pupil_diam_mm ?? state.pupil_diam_mm;
  const iop = overrides.iop_mmhg ?? state.iop_mmhg;
  const iolMode = overrides.iol_mode ?? state.iol_mode;
  const iolPower = overrides.iol_power_D ?? state.iol_power_D;
  const corrOn = overrides.showCorrectiveLens ?? state.showCorrectiveLens;

  // Axial ametropia sensitivity: -2.7778 D per +1.0 mm axial elongation (-5.00 D at +1.80 mm)
  const dAL = al - G19.axial_length_emmetropia_mm;
  let uncorrectedRx = -2.7778 * dAL;
  if (iolMode) {
    // SRK/T power-to-refraction transfer: +1.0 D IOL shifts refraction by -0.70 D
    uncorrectedRx += -0.70 * (iolPower - G19.iol_nominal_D);
  }

  // External spectacle lens auto-prescribes exact corrective power when enabled (if |Rx| >= 0.25 D, else -5.0 D demo if forced)
  const spectaclePower = corrOn ? uncorrectedRx : 0.0;
  const residualDefocusD = uncorrectedRx - spectaclePower;

  // Zernike Z(4,0) Spherical Aberration (um) scales steeply with D^4
  // Natural eye: ~0.009 um at 2.5 mm, ~0.41 um at 6.5 mm; Aspheric IOL cancels ~78% corneal SA
  const saFactor = iolMode ? 0.22 : 1.0;
  const saUm = 0.295 * Math.pow(pupil / 6.0, 4) * saFactor;

  // Retinal geometric defocus blur radius (um) at 555 nm: r_blur ~ 0.5 * D_pupil * |defocus_D| * f_eff / n_v
  // Effective focal length in vitreous ~ 16.7 mm => ~12.8 um/mm/D scaling
  const defocusRmsUm = Math.abs(residualDefocusD) * pupil * 10.65;
  // Spherical aberration + chromatic + diffraction floor
  const diffFloorUm = 1.22 * 0.555 * (16.7 / pupil) * 0.62;
  const saRmsUm = saUm * 32.0;
  const chromRmsUm = (iolMode ? 0.85 : 1.0) * (1.8 + 0.48 * pupil);
  const rmsSpotUm = Math.hypot(diffFloorUm, defocusRmsUm, saRmsUm, chromRmsUm);

  // Diffraction-limited & aberrated MTF at spatial frequency f (lp/mm)
  const fCutoff = (pupil * 1000) / (0.555 * 16.7); // lp/mm
  const evalMtf = (freqLpMm) => {
    const nu = freqLpMm / Math.max(fCutoff, 1.0);
    if (nu >= 1.0) return 0.0;
    const mtfDiff = (2 / Math.PI) * (Math.acos(nu) - nu * Math.sqrt(Math.max(0, 1 - nu * nu)));
    // Wavefront RMS in waves (555 nm) from defocus + spherical aberration + LCA
    const wDefocus = (Math.abs(residualDefocusD) * pupil * pupil) / (16.0 * Math.sqrt(3) * 0.555);
    const wSA = saUm / 0.555;
    const wChrom = 0.045 * (pupil / 3.5);
    const wTotal = Math.hypot(wDefocus, wSA * 1.65, wChrom);
    const atten = Math.exp(-Math.pow(2 * Math.PI * wTotal * Math.min(1.0, nu * 2.15), 1.65));
    // Hopkins defocus ripple floor
    return clamp(mtfDiff * atten, 0.0, 1.0);
  };

  const mtf30 = evalMtf(30.0);

  // Nonlinear hyperelastic Lamina Cribrosa peak 1st principal strain (%) & posterior bowing (um)
  // Calibrated to G19 (E_LC=0.30 MPa, E_sclera=3.00 MPa, t_LC=300 um, D_LC=1.80 mm)
  const iopRatio = iop / 15.0;
  const lcStrainPct = 0.88 * Math.pow(iopRatio, 1.38) + 0.60 * iopRatio; // 15->1.48%, 21->2.24%, 30->3.68%, 38->5.24%, 45->6.78%
  const lcBowingUm = 10.5 * Math.pow(iopRatio, 1.65) + 5.5 * iopRatio; // 15->16 um, 38->89 um, 45->124 um

  // Post-LASIK corneal safety factor (residual CCT = 430 um, hoop stress sigma = P*R/(2t))
  // P in MPa = iop * 0.000133322; R = 7.72 mm, t = 0.430 mm -> sigma_15mmHg = 0.0179 MPa; physiological yield limit ~0.075 MPa
  const pMpa = iop * 0.000133322;
  const hoopMpa = (pMpa * G19.cornea_R1_mm) / (2 * (G19.cornea_cct_lasik_um / 1000));
  const lasikSf = clamp(0.075 / Math.max(hoopMpa, 0.001), 0.5, 9.9);

  // Predicted 3:1 desktop optical phantom mass (g)
  const baseKitMass = (mfgBundleData && Number(mfgBundleData.total_mass_g)) || 692.27;
  const phantomMassG = baseKitMass + dAL * 6.8 + (iolMode ? -1.4 : 0.0);

  // Effective optical focus X in local eye coordinates (1 unit = 10 mm)
  // Fovea lies at X_fovea = 1.037 + dAL * 0.1
  const dALu = dAL * 0.1;
  const foveaX = G19.FOVEA_X + dALu;
  // Uncorrected focus shifts anterior (-X) when myopic (dAL > 0) or higher IOL power
  const focusShiftU = (residualDefocusD / 2.7778) * 0.1; // negative Rx -> negative X shift (anterior to retina!)
  const focusX555 = foveaX + focusShiftU;
  const uncorrectedFocusX555 = foveaX + (uncorrectedRx / 2.7778) * 0.1;

  // Risk tier
  let iopLevel = 'ok';
  if (iop >= G19.iop_moderate) iopLevel = 'danger';
  else if (iop > G19.iop_threshold) iopLevel = 'warn';

  // Interpolate exact CalculiX FEA & 3D GRIN Optics values directly from live sim_bundle.json
  let usedBundle = false;
  let bLcStrain = lcStrainPct;
  let bLcBowing = lcBowingUm;
  let bLasikSf = lasikSf;
  let bRmsSpot = rmsSpotUm;
  let bMtf30 = mtf30;

  if (simBundleData && simBundleData.fea && Array.isArray(simBundleData.fea.iop_sweep_intact)) {
    const sw = simBundleData.fea.iop_sweep_intact;
    if (sw.length >= 2) {
      usedBundle = true;
      let i0 = 0;
      for (let i = 0; i < sw.length - 1; i++) {
        if (iop >= sw[i].iop_mmhg) i0 = i;
      }
      const a = sw[i0], b = sw[Math.min(i0 + 1, sw.length - 1)];
      const t = (b.iop_mmhg > a.iop_mmhg) ? Math.max(0, Math.min(1, (iop - a.iop_mmhg) / (b.iop_mmhg - a.iop_mmhg))) : 0;
      bLcStrain = a.lc_max_principal_strain_pct + t * (b.lc_max_principal_strain_pct - a.lc_max_principal_strain_pct);
      bLcBowing = a.lc_posterior_bowing_um + t * (b.lc_posterior_bowing_um - a.lc_posterior_bowing_um);
    }
    const lsw = simBundleData.fea.lasik_120um_comparison;
    if (Array.isArray(lsw) && lsw.length >= 2) {
      let i0 = 0;
      for (let i = 0; i < lsw.length - 1; i++) {
        if (iop >= lsw[i].iop_mmhg) i0 = i;
      }
      const a = lsw[i0], b = lsw[Math.min(i0 + 1, lsw.length - 1)];
      const t = (b.iop_mmhg > a.iop_mmhg) ? Math.max(0, Math.min(1, (iop - a.iop_mmhg) / (b.iop_mmhg - a.iop_mmhg))) : 0;
      bLasikSf = a.lasik_ectasia_sf + t * (b.lasik_ectasia_sf - a.lasik_ectasia_sf);
    }
  }
  if (simBundleData && simBundleData.optics) {
    usedBundle = true;
    const cs = simBundleData.optics.clinical_states || {};
    const psw = iolMode ? (simBundleData.optics.pupil_sweep && simBundleData.optics.pupil_sweep.iol_21d_aspheric)
                        : (simBundleData.optics.pupil_sweep && simBundleData.optics.pupil_sweep.natural_eye);
    if (Math.abs(residualDefocusD) < 0.28 && Array.isArray(psw) && psw.length >= 2) {
      let i0 = 0;
      for (let i = 0; i < psw.length - 1; i++) {
        if (pupil >= psw[i].pupil_diam_mm) i0 = i;
      }
      const a = psw[i0], b = psw[Math.min(i0 + 1, psw.length - 1)];
      const t = (b.pupil_diam_mm > a.pupil_diam_mm) ? Math.max(0, Math.min(1, (pupil - a.pupil_diam_mm) / (b.pupil_diam_mm - a.pupil_diam_mm))) : 0;
      bRmsSpot = (a.rms_spot_555_um ?? a.rms_spot_um ?? bRmsSpot) + t * ((b.rms_spot_555_um ?? b.rms_spot_um ?? bRmsSpot) - (a.rms_spot_555_um ?? a.rms_spot_um ?? bRmsSpot));
      bMtf30 = (a.mtf_at_30 ?? bMtf30) + t * ((b.mtf_at_30 ?? bMtf30) - (a.mtf_at_30 ?? bMtf30));
    } else if (state.simState === 'myopia_5d' && cs.myopia_5d) {
      const node = corrOn ? cs.myopia_5d.corrected : cs.myopia_5d.uncorrected;
      if (node && node.primary_555nm && Math.abs(al - 25.8) < 0.25 && Math.abs(pupil - 3.5) < 0.4) {
        bRmsSpot = node.primary_555nm.rms_spot_um;
        bMtf30 = node.primary_555nm.mtf_at_30;
      }
    } else if (state.simState === 'hyperopia_3d' && cs.hyperopia_3d) {
      const node = corrOn ? cs.hyperopia_3d.corrected : cs.hyperopia_3d.uncorrected;
      if (node && node.primary_555nm && Math.abs(al - 22.9) < 0.25 && Math.abs(pupil - 3.5) < 0.4) {
        bRmsSpot = node.primary_555nm.rms_spot_um;
        bMtf30 = node.primary_555nm.mtf_at_30;
      }
    }
  }

  return {
    al, accom, pupil, iop, iolMode, iolPower, corrOn,
    uncorrectedRx,
    spectaclePower,
    residualDefocusD,
    saUm,
    rmsSpotUm: bRmsSpot,
    mtf30: bMtf30,
    evalMtf,
    lcStrainPct: bLcStrain,
    lcBowingUm: bLcBowing,
    lasikSf: bLasikSf,
    phantomMassG,
    dALu,
    foveaX,
    focusX555,
    uncorrectedFocusX555,
    iopLevel,
    usedBundle,
  };
}

/* ==========================================================================
 * 4. THREE.JS WEBGL2 SCENE, STUDIO LIGHTING & PROCEDURAL ENVIRONMENT
 * ========================================================================== */
const canvas = document.getElementById('eye-canvas');
const renderer = new THREE.WebGLRenderer({
  canvas,
  antialias: true,
  alpha: true,
  powerPreference: 'high-performance',
  preserveDrawingBuffer: true,
});
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.12;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.localClippingEnabled = true;

const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(36, window.innerWidth / window.innerHeight, 0.05, 80);
const DEFAULT_CAM_POS = new THREE.Vector3(-2.65, 1.32, 3.45);
const DEFAULT_CAM_TARGET = new THREE.Vector3(0.05, 0.0, -0.04);
camera.position.copy(DEFAULT_CAM_POS);

const controls = new OrbitControls(camera, canvas);
controls.enableDamping = true;
controls.dampingFactor = 0.07;
controls.minDistance = 1.65;
controls.maxDistance = 12.0;
controls.target.copy(DEFAULT_CAM_TARGET);
controls.update();

// Smooth camera transition controller
let camAnim = null;
function smoothMoveCamera(pos, target, durationMs = 680) {
  camAnim = {
    startPos: camera.position.clone(),
    endPos: pos.clone(),
    startTarget: controls.target.clone(),
    endTarget: target.clone(),
    startTime: performance.now(),
    duration: durationMs,
  };
}

// Procedural Studio Softbox Environment (zero external HDR!)
function buildProceduralStudioEnv() {
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0x0b1419);

  const panelMat1 = new THREE.MeshBasicMaterial({ color: 0xe6f7ff });
  const panel1 = new THREE.Mesh(new THREE.PlaneGeometry(8, 5), panelMat1);
  panel1.position.set(-6, 5, 6);
  panel1.lookAt(0, 0, 0);
  envScene.add(panel1);

  const panelMat2 = new THREE.MeshBasicMaterial({ color: 0x2dd4bf });
  const panel2 = new THREE.Mesh(new THREE.PlaneGeometry(7, 4), panelMat2);
  panel2.position.set(7, 3, -5);
  panel2.lookAt(0, 0, 0);
  envScene.add(panel2);

  const panelMat3 = new THREE.MeshBasicMaterial({ color: 0xffe4c4 });
  const panel3 = new THREE.Mesh(new THREE.PlaneGeometry(6, 3), panelMat3);
  panel3.position.set(0, -6, 4);
  panel3.lookAt(0, 0, 0);
  envScene.add(panel3);

  const rt = pmrem.fromScene(envScene, 0.04);
  pmrem.dispose();
  return rt.texture;
}
scene.environment = buildProceduralStudioEnv();

// Studio 3-point surgical lighting
const hemiLight = new THREE.HemisphereLight(0xe4f7f2, 0x0f1d24, 0.85);
scene.add(hemiLight);

const keyLight = new THREE.DirectionalLight(0xfff9f2, 2.15);
keyLight.position.set(-4.8, 5.2, 5.4);
scene.add(keyLight);

const fillLight = new THREE.DirectionalLight(0x9bdbf8, 1.05);
fillLight.position.set(5.2, 2.2, 4.0);
scene.add(fillLight);

const rimLight = new THREE.DirectionalLight(0xfde68a, 0.85);
rimLight.position.set(3.4, -3.6, -5.0);
scene.add(rimLight);

// Scene hierarchy: sixDofGroup -> gazeGroup -> { eyeModelHolder, procedural overlays }
const sixDofGroup = new THREE.Group();
sixDofGroup.name = 'SixDofRoot';
scene.add(sixDofGroup);

const gazeGroup = new THREE.Group();
gazeGroup.name = 'EyeGazeRoot';
sixDofGroup.add(gazeGroup);

const eyeModelHolder = new THREE.Group();
eyeModelHolder.name = 'LoadedEyeGLB';
gazeGroup.add(eyeModelHolder);

// Active section clipping plane
const clipPlane = new THREE.Plane(new THREE.Vector3(0, -1, 0), 0);
const sectionGuideMat = new THREE.MeshBasicMaterial({
  color: 0x0fb59b,
  transparent: true,
  opacity: 0.09,
  side: THREE.DoubleSide,
  depthWrite: false,
});
const sectionGuideBorderMat = new THREE.LineBasicMaterial({
  color: 0x15cfa9,
  transparent: true,
  opacity: 0.55,
});
const sectionGuideGroup = new THREE.Group();
const sectionPlaneMesh = new THREE.Mesh(new THREE.PlaneGeometry(4.4, 3.2), sectionGuideMat);
const sectionPlaneEdges = new THREE.LineSegments(
  new THREE.EdgesGeometry(new THREE.PlaneGeometry(4.4, 3.2)),
  sectionGuideBorderMat
);
sectionGuideGroup.add(sectionPlaneMesh, sectionPlaneEdges);
sectionGuideGroup.visible = false;
sixDofGroup.add(sectionGuideGroup);

/* ==========================================================================
 * 5. LOAD 32-PART EYE GLB & CACHE REST GEOMETRY FOR LIVE MORPHING
 * ========================================================================== */
const meshByName = new Map();
const meshRestPos = new Map();
const meshRestOffset = new Map();
const allClippableMaterials = new Set();
let glbLoaded = false;

function getLayerOfMesh(name) {
  for (const [layer, list] of Object.entries(LAYER_GROUPS)) {
    if (list.includes(name)) return layer;
  }
  return 'sclera_nerve';
}

function getCatalogItemForMesh(meshName) {
  for (const item of ANATOMY_CATALOG) {
    if (item.meshes.includes(meshName)) return item;
  }
  return null;
}

function upgradeCorneaMaterial(mesh) {
  const phys = new THREE.MeshPhysicalMaterial({
    color: 0xeaf8ff,
    roughness: 0.03,
    metalness: 0.0,
    clearcoat: 1.0,
    clearcoatRoughness: 0.03,
    reflectivity: 0.96,
    transparent: true,
    opacity: 0.14,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  mesh.material = phys;
  mesh.renderOrder = 4;
}

const loader = new GLTFLoader();
loader.load(
  './assets/eye_assembly.glb',
  (gltf) => {
    const root = gltf.scene;
    // Root node has scale 0.01 (meters); restore to 1.0 so 1 world unit = 10 mm
    root.traverse((obj) => {
      if (obj.scale && Math.abs(obj.scale.x - 0.01) < 0.005) {
        obj.scale.set(1, 1, 1);
      }
    });

    root.traverse((obj) => {
      if (!obj.isMesh) return;
      const name = obj.name || obj.parent?.name || 'Unnamed';
      meshByName.set(name, obj);
      obj.userData.meshName = name;
      obj.userData.layer = getLayerOfMesh(name);

      // Clone material per mesh so section clipping & opacity stay independent and clean
      if (name.startsWith('Cornea_')) {
        upgradeCorneaMaterial(obj);
      } else if (obj.material) {
        obj.material = obj.material.clone();
        obj.material.side = THREE.DoubleSide;
        if (name === 'CrystallineLens') {
          obj.material.transparent = true;
          obj.material.opacity = 0.56;
          obj.material.roughness = 0.06;
          obj.material.depthWrite = false;
          obj.renderOrder = 3;
        } else if (name.startsWith('Zonules_')) {
          obj.material.transparent = true;
          obj.material.opacity = 0.55;
        }
      }

      if (obj.material) {
        allClippableMaterials.add(obj.material);
      }

      // Cache original vertex positions for zero-drift real-time morphing
      const posAttr = obj.geometry.attributes.position;
      if (posAttr) {
        meshRestPos.set(name, new Float32Array(posAttr.array));
      }
      meshRestOffset.set(name, obj.position.clone());
    });

    eyeModelHolder.add(root);
    glbLoaded = true;
    document.getElementById('loading-overlay')?.classList.add('hidden');
    applyAllVisualUpdates();
  },
  undefined,
  (err) => {
    console.error('Failed to load eye_assembly.glb:', err);
    const loadingText = document.querySelector('.ce-loading-text');
    if (loadingText) loadingText.textContent = '模型加载失败，请检查资源路径';
  }
);

/* ==========================================================================
 * 6. PROCEDURAL 3D EXTENSIONS (RAYS, IOL, SPECTACLE, GLAUCOMA, AVATAR)
 * ========================================================================== */

// --- 6A. 3-Wavelength Optical Ray Tracing Cone (486 / 555 / 656 nm) ---
const rayGroup = new THREE.Group();
rayGroup.name = 'OpticalRayCone';
gazeGroup.add(rayGroup);

const RAY_WAVELENGTHS = [
  { nm: 486.1, color: 0x38bdf8, lcaD: +0.78, label: '486nm 蓝' },
  { nm: 555.0, color: 0x22c55e, lcaD: 0.0, label: '555nm 绿' },
  { nm: 656.3, color: 0xf87171, lcaD: -0.54, label: '656nm 红' },
];
const RAYS_PER_WL = 15;
const SEGMENTS_PER_RAY = 4; // source -> spectacle -> cornea -> pupil/lens -> retina
const rayLines = [];

// Deterministic 15 ray normalized pupil coordinates (chief + inner ring 6 + outer ring 8)
const PUPIL_SAMPLES = [{ ry: 0, rz: 0 }];
for (let i = 0; i < 6; i++) {
  const a = (i / 6) * Math.PI * 2;
  PUPIL_SAMPLES.push({ ry: 0.52 * Math.cos(a), rz: 0.52 * Math.sin(a) });
}
for (let i = 0; i < 8; i++) {
  const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
  PUPIL_SAMPLES.push({ ry: 0.94 * Math.cos(a), rz: 0.94 * Math.sin(a) });
}

for (const wl of RAY_WAVELENGTHS) {
  const positions = new Float32Array(RAYS_PER_WL * SEGMENTS_PER_RAY * 2 * 3);
  const geom = new THREE.BufferGeometry();
  geom.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const mat = new THREE.LineBasicMaterial({
    color: wl.color,
    transparent: true,
    opacity: wl.nm === 555.0 ? 0.92 : 0.72,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  allClippableMaterials.add(mat);
  const lines = new THREE.LineSegments(geom, mat);
  lines.renderOrder = 6;
  rayGroup.add(lines);
  rayLines.push({ wl, lines, positions });
}

// Retinal Focal Spot Glow Ring + Uncorrected Anterior Focus Reference Ring
const foveaSpotMat = new THREE.MeshBasicMaterial({
  color: 0x22c55e,
  transparent: true,
  opacity: 0.85,
  side: THREE.DoubleSide,
  blending: THREE.AdditiveBlending,
  depthWrite: false,
});
allClippableMaterials.add(foveaSpotMat);
const foveaSpotRing = new THREE.Mesh(new THREE.RingGeometry(0.014, 0.048, 36), foveaSpotMat);
foveaSpotRing.rotation.y = Math.PI / 2;
foveaSpotRing.renderOrder = 7;
rayGroup.add(foveaSpotRing);

const foveaCoreMat = new THREE.MeshBasicMaterial({
  color: 0xecfdf5,
  transparent: true,
  opacity: 0.9,
  side: THREE.DoubleSide,
  blending: THREE.AdditiveBlending,
  depthWrite: false,
});
allClippableMaterials.add(foveaCoreMat);
const foveaCoreDisc = new THREE.Mesh(new THREE.CircleGeometry(0.018, 24), foveaCoreMat);
foveaCoreDisc.rotation.y = Math.PI / 2;
foveaCoreDisc.renderOrder = 7;
rayGroup.add(foveaCoreDisc);

// Anterior myopic focal marker ring (shown when uncorrected focus shifts notably off retina)
const anteFocusMat = new THREE.MeshBasicMaterial({
  color: 0xf59e0b,
  transparent: true,
  opacity: 0.72,
  side: THREE.DoubleSide,
  depthWrite: false,
});
allClippableMaterials.add(anteFocusMat);
const anteFocusRing = new THREE.Mesh(new THREE.RingGeometry(0.045, 0.062, 32), anteFocusMat);
anteFocusRing.rotation.y = Math.PI / 2;
anteFocusRing.visible = false;
rayGroup.add(anteFocusRing);

function updateOpticalRays(phys) {
  rayGroup.visible = state.showRays;
  if (!state.showRays) return;

  const rPupil = clamp(state.pupil_diam_mm * 0.05, 0.1, 0.4);
  const xSource = -3.15;
  const xSpec = -2.25;
  const xCorneaBase = G19.CORNEA_APEX_X + (state.explode * LAYER_EXPLODE_X.cornea * 0.45);
  const xLens = (state.iol_mode ? G19.IOL_PLANE_X : G19.LENS_CENTER_X) + (state.explode * LAYER_EXPLODE_X.lens * 0.45);
  const xRetinaBase = phys.foveaX + (state.explode * LAYER_EXPLODE_X.retina * 0.45);

  // Spherical aberration focal shift at marginal zone (larger for wide pupil & natural lens)
  const saShiftMax = (state.iol_mode ? 0.025 : 0.145) * Math.pow(state.pupil_diam_mm / 6.5, 2);
  // Spectacle pre-divergence slope (negative lens diverges incoming rays so cornea+lens converge further back)
  const specSlopeFactor = state.showCorrectiveLens ? (-phys.spectaclePower * 0.028) : 0.0;

  for (const entry of rayLines) {
    const { wl, lines, positions } = entry;
    // Longitudinal Chromatic Aberration shift in local units (~0.036 u per diopter)
    const lcaShiftU = -wl.lcaD * 0.036;
    const baseFocusX = phys.focusX555 + lcaShiftU + (state.explode * LAYER_EXPLODE_X.retina * 0.45);

    let ptr = 0;
    for (let i = 0; i < RAYS_PER_WL; i++) {
      const { ry, rz } = PUPIL_SAMPLES[i];
      const rNorm2 = ry * ry + rz * rz;

      // Height at pupil/lens plane
      const yLens = ry * rPupil;
      const zLens = rz * rPupil;

      // Height at cornea anterior surface (slightly wider because cornea converges toward pupil)
      const corneaScale = 1.15;
      const yCornea = yLens * corneaScale;
      const zCornea = zLens * corneaScale;
      const rCornea2 = yCornea * yCornea + zCornea * zCornea;
      const xCornea = xCorneaBase + rCornea2 / (2 * 0.772);

      // Height at spectacle plane and source plane
      const ySpec = yCornea / (1.0 + specSlopeFactor * 0.85);
      const zSpec = zCornea / (1.0 + specSlopeFactor * 0.85);
      const ySrc = ySpec;
      const zSrc = zSpec;

      // Focal point X for this ray (marginal rays pull anterior due to spherical aberration)
      const rayFocusX = baseFocusX - saShiftMax * rNorm2;
      const dxToFocus = Math.max(0.28, rayFocusX - xLens);

      // Project straight line from lens plane through (rayFocusX, 0, 0) onto curved inner retina
      const xRetinaTarget = xRetinaBase - 0.04;
      const tRet = (xRetinaTarget - xLens) / dxToFocus;
      const yRet = yLens * (1.0 - tRet);
      const zRet = zLens * (1.0 - tRet);
      const rRet2 = Math.min(0.65, yRet * yRet + zRet * zRet);
      const xRetActual = xRetinaBase - rRet2 / (2 * 1.12);
      const tFinal = (xRetActual - xLens) / dxToFocus;
      const yRetFinal = yLens * (1.0 - tFinal);
      const zRetFinal = zLens * (1.0 - tFinal);

      // Segment 1: Source -> Spectacle
      positions[ptr++] = xSource; positions[ptr++] = ySrc; positions[ptr++] = zSrc;
      positions[ptr++] = xSpec; positions[ptr++] = ySpec; positions[ptr++] = zSpec;
      // Segment 2: Spectacle -> Cornea
      positions[ptr++] = xSpec; positions[ptr++] = ySpec; positions[ptr++] = zSpec;
      positions[ptr++] = xCornea; positions[ptr++] = yCornea; positions[ptr++] = zCornea;
      // Segment 3: Cornea -> Lens/Pupil
      positions[ptr++] = xCornea; positions[ptr++] = yCornea; positions[ptr++] = zCornea;
      positions[ptr++] = xLens; positions[ptr++] = yLens; positions[ptr++] = zLens;
      // Segment 4: Lens -> Retina
      positions[ptr++] = xLens; positions[ptr++] = yLens; positions[ptr++] = zLens;
      positions[ptr++] = xRetActual; positions[ptr++] = yRetFinal; positions[ptr++] = zRetFinal;
    }
    lines.geometry.attributes.position.needsUpdate = true;
  }

  // Update 3D retinal focal spot ring size & color
  const blurScale = clamp(0.6 + phys.rmsSpotUm / 28.0, 0.55, 6.2);
  foveaSpotRing.position.set(xRetinaBase - 0.015, 0, 0);
  foveaSpotRing.scale.set(blurScale, blurScale, 1);
  foveaCoreDisc.position.set(xRetinaBase - 0.018, 0, 0);
  foveaCoreDisc.scale.set(Math.min(blurScale * 0.65, 2.2), Math.min(blurScale * 0.65, 2.2), 1);

  if (phys.rmsSpotUm < 12) {
    foveaSpotMat.color.setHex(0x22c55e);
  } else if (phys.rmsSpotUm < 45) {
    foveaSpotMat.color.setHex(0xf59e0b);
  } else {
    foveaSpotMat.color.setHex(0xef4444);
  }

  // Show anterior focus marker when ametropia >= 1.5 D (even when spectacle correction is active, as a reference!)
  const showAnteMarker = Math.abs(phys.uncorrectedRx) >= 1.25 && state.explode < 0.25;
  anteFocusRing.visible = showAnteMarker;
  if (showAnteMarker) {
    anteFocusRing.position.set(phys.uncorrectedFocusX555, 0, 0);
    anteFocusMat.color.setHex(state.showCorrectiveLens ? 0x38bdf8 : 0xf59e0b);
  }
}

// --- 6B. Foldable Aspheric IOL (21 D) 3D Mesh ---
const iolGroup = new THREE.Group();
iolGroup.name = 'FoldableAsphericIOL';
gazeGroup.add(iolGroup);

let iolOpticMesh = null;
function buildFoldableIOL() {
  // Biconvex optic profile (Ø6.0 mm => R = 0.30, center thickness 0.078)
  const pts = [];
  const R = 0.30;
  const halfT = 0.042;
  const steps = 16;
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const r = t * R;
    const x = halfT * (1 - t * t * 0.86);
    pts.push(new THREE.Vector2(r, x));
  }
  for (let i = steps; i >= 0; i--) {
    const t = i / steps;
    const r = t * R;
    const x = -halfT * (1 - t * t * 0.86);
    pts.push(new THREE.Vector2(r, x));
  }
  const opticGeom = new THREE.LatheGeometry(pts, 48);
  opticGeom.rotateZ(Math.PI / 2); // Align rotational symmetry along X optical axis

  const opticMat = new THREE.MeshPhysicalMaterial({
    color: 0xd9f7ff,
    roughness: 0.04,
    metalness: 0.0,
    clearcoat: 1.0,
    clearcoatRoughness: 0.03,
    reflectivity: 0.98,
    transparent: true,
    opacity: 0.66,
    side: THREE.DoubleSide,
  });
  allClippableMaterials.add(opticMat);
  iolOpticMesh = new THREE.Mesh(opticGeom, opticMat);
  iolOpticMesh.userData.meshName = 'FoldableAsphericIOL';
  iolGroup.add(iolOpticMesh);

  // Sharp square posterior optic edge ring (PCO-inhibiting design)
  const edgeMat = new THREE.MeshStandardMaterial({
    color: 0x7dd3fc,
    roughness: 0.15,
    metalness: 0.25,
    emissive: 0x0ea5e9,
    emissiveIntensity: 0.32,
  });
  allClippableMaterials.add(edgeMat);
  const edgeRing = new THREE.Mesh(new THREE.TorusGeometry(0.30, 0.0085, 12, 48), edgeMat);
  edgeRing.rotation.y = Math.PI / 2;
  iolGroup.add(edgeRing);

  // Twin curved C-loop Haptics (Ø13.0 mm total span => R = 0.65)
  const hapticMat = new THREE.MeshPhysicalMaterial({
    color: 0x38bdf8,
    roughness: 0.16,
    metalness: 0.08,
    clearcoat: 0.9,
    emissive: 0x0284c7,
    emissiveIntensity: 0.22,
  });
  allClippableMaterials.add(hapticMat);

  for (const sign of [1, -1]) {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.0, sign * 0.28, sign * 0.05),
      new THREE.Vector3(0.012, sign * 0.44, sign * 0.26),
      new THREE.Vector3(0.018, sign * 0.56, sign * 0.12),
      new THREE.Vector3(0.015, sign * 0.58, -sign * 0.18),
      new THREE.Vector3(0.008, sign * 0.44, -sign * 0.44),
      new THREE.Vector3(0.0, sign * 0.18, -sign * 0.56),
    ]);
    const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, 36, 0.014, 10, false), hapticMat);
    tube.userData.meshName = 'FoldableAsphericIOL';
    iolGroup.add(tube);
  }

  // Gossamer capsulorhexis reference ring (Ø5.2 mm)
  const capMat = new THREE.MeshBasicMaterial({
    color: 0xe2e8f0,
    transparent: true,
    opacity: 0.28,
  });
  allClippableMaterials.add(capMat);
  const capRing = new THREE.Mesh(new THREE.TorusGeometry(0.26, 0.004, 8, 40), capMat);
  capRing.rotation.y = Math.PI / 2;
  capRing.position.x = -0.046;
  iolGroup.add(capRing);

  iolGroup.position.set(G19.IOL_PLANE_X, 0, 0);
  iolGroup.visible = false;
}
buildFoldableIOL();

// --- 6C. External Corrective Spectacle Lens (Concave -5D / Convex +3D) ---
const spectacleGroup = new THREE.Group();
spectacleGroup.name = 'CorrectiveSpectacleLens';
gazeGroup.add(spectacleGroup);

let specLensMesh = null;
let specRimMesh = null;
let lastSpecSign = 0;

function rebuildSpectacleGeometry(powerD) {
  const sign = powerD <= -0.1 ? -1 : (powerD >= 0.1 ? 1 : -1);
  if (specLensMesh && sign === lastSpecSign) return;
  lastSpecSign = sign;

  if (specLensMesh) {
    spectacleGroup.remove(specLensMesh);
    specLensMesh.geometry.dispose();
  }
  if (!specRimMesh) {
    const rimMat = new THREE.MeshStandardMaterial({
      color: 0x94a3b8,
      roughness: 0.25,
      metalness: 0.85,
    });
    allClippableMaterials.add(rimMat);
    specRimMesh = new THREE.Mesh(new THREE.TorusGeometry(0.68, 0.016, 14, 56), rimMat);
    specRimMesh.rotation.y = Math.PI / 2;
    spectacleGroup.add(specRimMesh);
  }

  const pts = [];
  const R = 0.67;
  const steps = 16;
  const isConcave = sign < 0;
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const r = t * R;
    const halfT = isConcave ? (0.014 + 0.048 * t * t) : (0.062 - 0.044 * t * t);
    const meniscus = -0.045 * t * t;
    pts.push(new THREE.Vector2(r, meniscus + halfT));
  }
  for (let i = steps; i >= 0; i--) {
    const t = i / steps;
    const r = t * R;
    const halfT = isConcave ? (0.014 + 0.048 * t * t) : (0.062 - 0.044 * t * t);
    const meniscus = -0.045 * t * t;
    pts.push(new THREE.Vector2(r, meniscus - halfT));
  }
  const geom = new THREE.LatheGeometry(pts, 48);
  geom.rotateZ(Math.PI / 2);

  const mat = new THREE.MeshPhysicalMaterial({
    color: isConcave ? 0xbfe9ff : 0xfef3c7,
    roughness: 0.04,
    metalness: 0.0,
    clearcoat: 1.0,
    clearcoatRoughness: 0.03,
    transparent: true,
    opacity: 0.34,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  allClippableMaterials.add(mat);
  specLensMesh = new THREE.Mesh(geom, mat);
  specLensMesh.renderOrder = 5;
  spectacleGroup.add(specLensMesh);
}
rebuildSpectacleGeometry(-5.0);
spectacleGroup.position.set(-2.25, 0, 0);
spectacleGroup.visible = false;

// --- 6D. Glaucoma IOP Biomechanical Heatmap & Lamina Cribrosa Bowing ---
const glaucomaGroup = new THREE.Group();
glaucomaGroup.name = 'GlaucomaHeatmapOverlay';
gazeGroup.add(glaucomaGroup);

let strainShellMesh = null;
let strainShellRest = null;
let lcCupMesh = null;
let lcCupRest = null;
let lcArrowsGroup = null;

function sampleStrainColor(norm01, targetColor) {
  const t = clamp(norm01, 0, 1);
  // Scientific colormap: blue -> cyan -> green -> amber -> crimson
  const stops = [
    [0.00, 0x1d4ed8],
    [0.28, 0x06b6d4],
    [0.48, 0x22c55e],
    [0.72, 0xf59e0b],
    [1.00, 0xef4444],
  ];
  for (let i = 0; i < stops.length - 1; i++) {
    const [t0, c0] = stops[i];
    const [t1, c1] = stops[i + 1];
    if (t >= t0 && t <= t1) {
      const f = (t - t0) / (t1 - t0);
      const colA = new THREE.Color(c0);
      const colB = new THREE.Color(c1);
      targetColor.copy(colA).lerp(colB, f);
      return;
    }
  }
  targetColor.setHex(0xef4444);
}

function buildGlaucomaOverlay() {
  // Translucent posterior scleral + ONH strain contour shell
  const shellGeom = new THREE.SphereGeometry(1.168, 48, 36);
  const pos = shellGeom.attributes.position;
  const colors = new Float32Array(pos.count * 3);
  // Slightly trim anterior cornea region (x < -0.78) by clamping to limbus collar
  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i);
    let y = pos.getY(i);
    let z = pos.getZ(i);
    if (x < -0.72) {
      x = -0.72;
      const r = Math.hypot(y, z);
      const rLimbus = 0.88;
      if (r > rLimbus) {
        y *= rLimbus / r;
        z *= rLimbus / r;
      }
      pos.setXYZ(i, x, y, z);
    }
  }
  shellGeom.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  strainShellRest = new Float32Array(pos.array);

  const shellMat = new THREE.MeshBasicMaterial({
    vertexColors: true,
    transparent: true,
    opacity: 0.44,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  allClippableMaterials.add(shellMat);
  strainShellMesh = new THREE.Mesh(shellGeom, shellMat);
  strainShellMesh.renderOrder = 5;
  glaucomaGroup.add(strainShellMesh);

  // Lamina Cribrosa Posterior Bowing Dome right over OpticDisc_Papilla
  const capGeom = new THREE.SphereGeometry(0.16, 24, 16, 0, Math.PI * 2, 0, Math.PI * 0.52);
  capGeom.rotateZ(-Math.PI / 2); // Pole points toward +X (posterior bowing!)
  lcCupRest = new Float32Array(capGeom.attributes.position.array);
  const cupMat = new THREE.MeshBasicMaterial({
    color: 0xef4444,
    wireframe: true,
    transparent: true,
    opacity: 0.85,
  });
  allClippableMaterials.add(cupMat);
  lcCupMesh = new THREE.Mesh(capGeom, cupMat);
  lcCupMesh.position.copy(G19.OPTIC_DISC_POS);
  glaucomaGroup.add(lcCupMesh);

  // Posterior bowing vector arrows (6 crisp indicators showing +X cupping under high IOP)
  lcArrowsGroup = new THREE.Group();
  const arrowDir = new THREE.Vector3(1, 0, 0);
  const ringPts = [
    [0, 0], [0.06, 0], [-0.06, 0], [0, 0.06], [0, -0.06], [0.04, -0.04],
  ];
  for (const [dy, dz] of ringPts) {
    const ah = new THREE.ArrowHelper(
      arrowDir,
      new THREE.Vector3(0.02, dy, dz),
      0.16,
      0xef4444,
      0.048,
      0.026
    );
    lcArrowsGroup.add(ah);
  }
  lcArrowsGroup.position.copy(G19.OPTIC_DISC_POS);
  glaucomaGroup.add(lcArrowsGroup);

  glaucomaGroup.visible = false;
}
buildGlaucomaOverlay();

function updateGlaucomaOverlay(phys) {
  glaucomaGroup.visible = state.showGlaucomaHeatmap;
  const legend = document.getElementById('heatmap-legend');
  if (legend) legend.classList.toggle('hidden', !state.showGlaucomaHeatmap);

  if (!state.showGlaucomaHeatmap) return;

  const expSclera = state.explode * LAYER_EXPLODE_X.sclera_nerve;
  const onhX = G19.OPTIC_DISC_POS.x + phys.dALu + expSclera;
  const onhY = G19.OPTIC_DISC_POS.y;
  const onhZ = G19.OPTIC_DISC_POS.z;

  // Peak strain normalized 0..1 across 0.5%..6.5%
  const peakNorm = clamp((phys.lcStrainPct - 0.5) / 5.8, 0.04, 1.0);

  const pos = strainShellMesh.geometry.attributes.position;
  const col = strainShellMesh.geometry.attributes.color;
  const tmpCol = new THREE.Color();

  for (let i = 0; i < pos.count; i++) {
    const x0 = strainShellRest[i * 3];
    const y0 = strainShellRest[i * 3 + 1];
    const z0 = strainShellRest[i * 3 + 2];

    const u = x0 > -0.55 ? Math.min(1.08, (x0 + 0.55) / (1.037 + 0.55)) : 0;
    const x = x0 + phys.dALu * u + expSclera;
    pos.setXYZ(i, x, y0, z0);

    // Distance to Optic Nerve Head / Lamina Cribrosa
    const dOnh = Math.hypot(x - onhX, y0 - onhY, z0 - onhZ);
    // Concentrated stress halo around peripapillary sclera & LC + elevated posterior hoop stress
    const onhConc = Math.exp(-(dOnh * dOnh) / 0.24);
    const postGrad = clamp((x0 + 0.6) / 1.8, 0, 1);
    const localStrainNorm = clamp(peakNorm * (0.28 + 0.30 * postGrad + 0.62 * onhConc), 0.0, 1.0);

    sampleStrainColor(localStrainNorm, tmpCol);
    col.setXYZ(i, tmpCol.r, tmpCol.g, tmpCol.b);
  }
  pos.needsUpdate = true;
  col.needsUpdate = true;

  // Update Lamina Cribrosa posterior bowing dome & arrows
  const bowScaleX = 0.25 + clamp((phys.iop - 10) / 35, 0, 1) * 1.45;
  lcCupMesh.position.set(onhX + 0.02, onhY, onhZ);
  lcCupMesh.scale.set(bowScaleX, 1, 1);
  sampleStrainColor(peakNorm, lcCupMesh.material.color);

  lcArrowsGroup.position.set(onhX + 0.03, onhY, onhZ);
  lcArrowsGroup.visible = phys.iop > G19.iop_threshold;
  const arrowLen = 0.12 + clamp((phys.iop - 21) / 24, 0, 1) * 0.26;
  lcArrowsGroup.children.forEach((ah) => {
    ah.setLength(arrowLen, 0.055, 0.032);
    ah.setColor(phys.iop >= G19.iop_moderate ? 0xef4444 : 0xf59e0b);
  });

  const badge = document.getElementById('legend-iop-badge');
  const bowEl = document.getElementById('legend-bow');
  if (badge) {
    badge.textContent = `${phys.iop.toFixed(0)} mmHg`;
    badge.style.color = phys.iopLevel === 'danger' ? '#ef4444' : (phys.iopLevel === 'warn' ? '#f59e0b' : '#22c55e');
  }
  if (bowEl) bowEl.textContent = `${phys.lcBowingUm.toFixed(0)} μm`;
}

// --- 6E. Universal Skeleton Avatar & 6 Extraocular Muscle Force-Lines ---
const avatarGroup = new THREE.Group();
avatarGroup.name = 'UniversalAvatarLayer';
gazeGroup.add(avatarGroup);

const MUSCLE_DEFS = [
  { code: 'MR', zh: '内直肌', color: 0xf97316, css: '#f97316', ins: new THREE.Vector3(-0.62, 0.0, -1.16), mid: new THREE.Vector3(0.55, 0.0, -1.24), yawGain: -1, pitchGain: 0 },
  { code: 'LR', zh: '外直肌', color: 0x38bdf8, css: '#38bdf8', ins: new THREE.Vector3(-0.56, 0.0, 1.18), mid: new THREE.Vector3(0.58, 0.0, 1.26), yawGain: 1, pitchGain: 0 },
  { code: 'SR', zh: '上直肌', color: 0x22c55e, css: '#22c55e', ins: new THREE.Vector3(-0.54, 1.15, 0.0), mid: new THREE.Vector3(0.58, 1.24, -0.08), yawGain: 0, pitchGain: 1 },
  { code: 'IR', zh: '下直肌', color: 0xa855f7, css: '#a855f7', ins: new THREE.Vector3(-0.58, -1.15, 0.0), mid: new THREE.Vector3(0.56, -1.24, -0.08), yawGain: 0, pitchGain: -1 },
  { code: 'SO', zh: '上斜肌', color: 0xeab308, css: '#eab308', ins: new THREE.Vector3(0.28, 1.12, 0.36), mid: new THREE.Vector3(-0.52, 1.26, -0.78), yawGain: -0.4, pitchGain: -0.6 },
  { code: 'IO', zh: '下斜肌', color: 0xec4899, css: '#ec4899', ins: new THREE.Vector3(0.36, -1.04, 0.56), mid: new THREE.Vector3(-0.46, -1.24, -0.58), yawGain: 0.4, pitchGain: 0.6 },
];
const muscleMeshes = [];
const muscleLabelEls = [];

function buildAvatarLayer() {
  // Optical Axis Centerline
  const axisGeom = new THREE.BufferGeometry().setFromPoints([
    new THREE.Vector3(-2.75, 0, 0),
    new THREE.Vector3(2.35, 0, 0),
  ]);
  const axisMat = new THREE.LineDashedMaterial({
    color: 0x0fb59b,
    dashSize: 0.12,
    gapSize: 0.06,
    transparent: true,
    opacity: 0.9,
  });
  const axisLine = new THREE.Line(axisGeom, axisMat);
  axisLine.computeLineDistances();
  avatarGroup.add(axisLine);

  // Nodal & Principal Optical Plane Rings + Kinematic Iris/Ciliary Rings
  const ringSpecs = [
    { x: G19.CORNEA_APEX_X, r: 0.62, color: 0x38bdf8 },
    { x: G19.IRIS_PLANE_X, r: 0.58, color: 0x0fb59b },
    { x: G19.LENS_CENTER_X, r: 0.72, color: 0xf59e0b },
    { x: G19.FOVEA_X, r: 0.42, color: 0x22c55e },
  ];
  for (const rs of ringSpecs) {
    const rMat = new THREE.MeshBasicMaterial({
      color: rs.color,
      transparent: true,
      opacity: 0.42,
      wireframe: true,
    });
    const rMesh = new THREE.Mesh(new THREE.TorusGeometry(rs.r, 0.008, 6, 36), rMat);
    rMesh.rotation.y = Math.PI / 2;
    rMesh.position.x = rs.x;
    avatarGroup.add(rMesh);
  }

  // BVH Collision Proxy Wireframe Cage (outer globe + anterior cornea + lens)
  const cageMat = new THREE.MeshBasicMaterial({
    color: 0x14cca9,
    wireframe: true,
    transparent: true,
    opacity: 0.14,
  });
  const globeCage = new THREE.Mesh(new THREE.IcosahedronGeometry(1.22, 1), cageMat);
  globeCage.position.x = 0.05;
  avatarGroup.add(globeCage);

  // 6 Extraocular Muscle Force Lines from Orbital Apex (Annulus of Zinn)
  const apex = new THREE.Vector3(2.32, -0.04, -0.32);
  const labelContainer = document.getElementById('muscle-labels');

  for (const def of MUSCLE_DEFS) {
    const curve = new THREE.CatmullRomCurve3([apex, def.mid, def.ins]);
    const tubeGeom = new THREE.TubeGeometry(curve, 28, 0.022, 8, false);
    const tubeMat = new THREE.MeshStandardMaterial({
      color: def.color,
      emissive: def.color,
      emissiveIntensity: 0.35,
      roughness: 0.3,
      transparent: true,
      opacity: 0.9,
    });
    const mesh = new THREE.Mesh(tubeGeom, tubeMat);
    avatarGroup.add(mesh);

    // Scleral insertion anchor sphere
    const anchor = new THREE.Mesh(
      new THREE.SphereGeometry(0.044, 12, 12),
      new THREE.MeshBasicMaterial({ color: def.color })
    );
    anchor.position.copy(def.ins);
    avatarGroup.add(anchor);

    muscleMeshes.push({ def, mesh, anchor, labelAnchor: def.ins.clone() });

    if (labelContainer) {
      const tag = document.createElement('div');
      tag.className = 'ce-muscle-tag';
      tag.style.color = def.css;
      tag.textContent = `${def.code} ${def.zh}`;
      labelContainer.appendChild(tag);
      muscleLabelEls.push({ def, el: tag, worldPos: new THREE.Vector3() });
    }
  }

  avatarGroup.visible = false;
}
buildAvatarLayer();

function updateAvatarLayer() {
  avatarGroup.visible = state.avatarVisible;
  const labelContainer = document.getElementById('muscle-labels');
  if (labelContainer) labelContainer.classList.toggle('hidden', !state.avatarVisible);
  if (!state.avatarVisible) return;

  const yawN = state.gazeYaw / 30.0;
  const pitchN = state.gazePitch / 25.0;
  for (const item of muscleMeshes) {
    const load = clamp(0.35 + 0.45 * (item.def.yawGain * yawN + item.def.pitchGain * pitchN), 0.12, 1.0);
    item.mesh.material.emissiveIntensity = load * 1.15;
    item.anchor.scale.setScalar(0.85 + load * 0.55);
  }
}

/* ==========================================================================
 * 7. SELECTION WIREFRAME HALO & SVG LEADER-LINE CALLOUT (ZERO PBR TINTING!)
 * ========================================================================== */
const activeHaloLines = [];

function clearSelectionHighlight() {
  for (const item of activeHaloLines) {
    item.parent.remove(item.line);
    item.line.geometry.dispose();
    item.line.material.dispose();
  }
  activeHaloLines.length = 0;
  state.selectedPartId = null;

  document.getElementById('part-callout')?.classList.add('hidden');
  const svg = document.getElementById('callout-svg');
  if (svg) svg.innerHTML = '';
  document.querySelectorAll('.ce-part-item').forEach((btn) => btn.classList.remove('active'));
}

function selectAnatomyPart(partId) {
  clearSelectionHighlight();
  const item = ANATOMY_CATALOG.find((c) => c.id === partId);
  if (!item) return;

  state.selectedPartId = partId;
  for (const mName of item.meshes) {
    const mesh = meshByName.get(mName);
    if (!mesh || !mesh.visible) continue;
    const edgeGeom = new THREE.EdgesGeometry(mesh.geometry, 26);
    const edgeMat = new THREE.LineBasicMaterial({
      color: 0x22e6c3,
      transparent: true,
      opacity: 0.9,
      depthTest: true,
    });
    const line = new THREE.LineSegments(edgeGeom, edgeMat);
    line.renderOrder = 10;
    // Attach directly to mesh so outline follows explode, gaze, and transforms without ever tinting PBR material!
    mesh.add(line);
    activeHaloLines.push({ parent: mesh, line });
  }

  // Update Callout Card text
  const callout = document.getElementById('part-callout');
  document.getElementById('callout-name').textContent = `${item.zh} · ${item.en}`;
  document.getElementById('callout-meta').textContent = item.meta;
  document.getElementById('callout-extra').textContent = item.extra;
  callout?.classList.remove('hidden');

  document.querySelectorAll('.ce-part-item').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.partId === partId);
  });
}

function updateProjectedOverlays() {
  // 1. Update selected part SVG leader line & callout screen position
  const svg = document.getElementById('callout-svg');
  const callout = document.getElementById('part-callout');
  if (state.selectedPartId && callout && !callout.classList.contains('hidden') && svg) {
    const item = ANATOMY_CATALOG.find((c) => c.id === state.selectedPartId);
    if (item) {
      const box = new THREE.Box3();
      let hasAny = false;
      for (const mName of item.meshes) {
        const mesh = meshByName.get(mName);
        if (mesh && mesh.visible) {
          box.expandByObject(mesh);
          hasAny = true;
        }
      }
      if (hasAny) {
        const center = box.getCenter(new THREE.Vector3());
        center.project(camera);
        const sx = (center.x * 0.5 + 0.5) * window.innerWidth;
        const sy = (-center.y * 0.5 + 0.5) * window.innerHeight;
        const cardX = clamp(sx + 56, 16, window.innerWidth - (window.innerWidth > 820 ? 600 : 210));
        const cardY = clamp(sy - 68, 62, window.innerHeight - 190);
        callout.style.left = `${cardX}px`;
        callout.style.top = `${cardY}px`;
        svg.innerHTML = `
          <polyline points="${sx.toFixed(1)},${sy.toFixed(1)} ${(cardX - 10).toFixed(1)},${(cardY + 18).toFixed(1)} ${cardX.toFixed(1)},${(cardY + 18).toFixed(1)}"
            fill="none" stroke="#15cfa9" stroke-width="1.4" stroke-dasharray="3 2" opacity="0.9" />
          <circle cx="${sx.toFixed(1)}" cy="${sy.toFixed(1)}" r="3.8" fill="#15cfa9" stroke="#06211c" stroke-width="1.2" />
        `;
      }
    }
  } else if (svg) {
    svg.innerHTML = '';
  }

  // 2. Update 6 Extraocular Muscle projected tags when Avatar is ON
  if (state.avatarVisible) {
    for (let i = 0; i < muscleMeshes.length; i++) {
      const m = muscleMeshes[i];
      const lbl = muscleLabelEls[i];
      if (!lbl) continue;
      lbl.worldPos.copy(m.labelAnchor);
      gazeGroup.localToWorld(lbl.worldPos);
      lbl.worldPos.project(camera);
      const visible = lbl.worldPos.z < 1.0 && lbl.worldPos.z > -1.0;
      lbl.el.style.display = visible ? 'block' : 'none';
      if (visible) {
        const px = (lbl.worldPos.x * 0.5 + 0.5) * window.innerWidth;
        const py = (-lbl.worldPos.y * 0.5 + 0.5) * window.innerHeight;
        lbl.el.style.left = `${px.toFixed(1)}px`;
        lbl.el.style.top = `${py.toFixed(1)}px`;
      }
    }
  }
}

/* ==========================================================================
 * 8. MASTER 3D GEOMETRY, MORPH, CLIPPING, VISIBILITY & UI SYNCHRONIZATION
 * ========================================================================== */
function applyGeometryMorphs(phys) {
  if (!glbLoaded) return;

  const rPupil = clamp(state.pupil_diam_mm * 0.05, 0.1, 0.4);
  const accomFrac = state.accommodation_D / 10.0;
  const dALu = phys.dALu;
  const bowVisU = ((phys.lcBowingUm - 10) / 10000) * 6.5; // scaled cleanly for visual perception

  // Assembly step visibility mask (steps 1..6 sequentially show layers back-to-front)
  const stepVisibleLayers = new Set();
  if (state.assemblyStep >= 1) stepVisibleLayers.add('sclera_nerve');
  if (state.assemblyStep >= 2) stepVisibleLayers.add('choroid');
  if (state.assemblyStep >= 3) stepVisibleLayers.add('retina');
  if (state.assemblyStep >= 4) stepVisibleLayers.add('lens');
  if (state.assemblyStep >= 5) stepVisibleLayers.add('iris');
  if (state.assemblyStep >= 6) stepVisibleLayers.add('cornea');

  // Effective cutaway: off automatically while real section plane is active so cut hemisphere is full
  const useFrontUpperCutaway = state.cutawayWindow && !state.sectionEnabled;

  for (const [name, mesh] of meshByName.entries()) {
    const restPos = meshRestPos.get(name);
    const restOff = meshRestOffset.get(name);
    const layer = mesh.userData.layer;

    // Layer visibility (assembly steps + IOL swap + 1/4 optical window + Pupil backing)
    let vis = stepVisibleLayers.has(layer);
    if (name === 'CrystallineLens' && state.iol_mode) vis = false;
    if (name === 'Pupil_DarkBacking' && (state.showRays || state.iol_mode || useFrontUpperCutaway || state.sectionEnabled || state.explode > 0.05)) {
      vis = false;
    }
    if (useFrontUpperCutaway && (name === 'Sclera_FrontUpper' || name === 'Choroid_FrontUpper' || name === 'Retina_FrontUpper')) {
      vis = false;
    }
    mesh.visible = vis;

    // Layer axial explode + posterior rigid axial elongation
    const layerShiftX = state.explode * (LAYER_EXPLODE_X[layer] || 0);
    const rigidALShiftX = POSTERIOR_RIGID_NAMES.has(name) ? dALu : 0;
    mesh.position.set(restOff.x + layerShiftX + rigidALShiftX, restOff.y, restOff.z);

    if (!restPos) continue;
    const posAttr = mesh.geometry.attributes.position;
    const arr = posAttr.array;

    // 1. Dynamic Iris Aperture Morph (2.0–8.0 mm)
    if (name === 'Iris_Front' || name === 'Iris_Rear') {
      const rMin0 = G19.IRIS_R_MIN_REST;
      const rMax0 = G19.IRIS_R_MAX_REST;
      const span0 = rMax0 - rMin0;
      const span1 = rMax0 - rPupil;
      for (let i = 0; i < arr.length; i += 3) {
        const y0 = restPos[i + 1];
        const z0 = restPos[i + 2];
        const r0 = Math.hypot(y0, z0);
        arr[i] = restPos[i];
        if (r0 > 0.001) {
          const t = clamp((r0 - rMin0) / span0, 0, 1);
          const rNew = rPupil + t * span1;
          const s = rNew / r0;
          arr[i + 1] = y0 * s;
          arr[i + 2] = z0 * s;
        }
      }
      posAttr.needsUpdate = true;
    }
    // 2. Crystalline Lens Helmholtz Accommodation Bulging
    else if (name === 'CrystallineLens') {
      const xc = G19.LENS_CENTER_X;
      const scaleX = 1.0 + 0.24 * accomFrac;
      const scaleYZ = 1.0 - 0.065 * accomFrac;
      const shiftX = -0.025 * accomFrac;
      for (let i = 0; i < arr.length; i += 3) {
        arr[i] = xc + (restPos[i] - xc) * scaleX + shiftX;
        arr[i + 1] = restPos[i + 1] * scaleYZ;
        arr[i + 2] = restPos[i + 2] * scaleYZ;
      }
      posAttr.needsUpdate = true;
    }
    // 3. Optic Disc / Lamina Cribrosa Posterior Bowing
    else if (name === 'OpticDisc_Papilla') {
      const cx = G19.OPTIC_DISC_POS.x;
      const cy = G19.OPTIC_DISC_POS.y;
      const cz = G19.OPTIC_DISC_POS.z;
      for (let i = 0; i < arr.length; i += 3) {
        const x0 = restPos[i];
        const y0 = restPos[i + 1];
        const z0 = restPos[i + 2];
        const dist = Math.hypot(y0 - cy, z0 - cz);
        const w = clamp(1.0 - dist / 0.11, 0, 1);
        arr[i] = x0 + bowVisU * w * w;
        arr[i + 1] = y0;
        arr[i + 2] = z0;
      }
      posAttr.needsUpdate = true;
    }
    // 4. Posterior Globe Axial Elongation (22.0–27.5 mm)
    else if (POSTERIOR_STRETCH_PREFIXES.some((p) => name.startsWith(p))) {
      for (let i = 0; i < arr.length; i += 3) {
        const x0 = restPos[i];
        if (x0 > -0.55) {
          const u = Math.min(1.08, (x0 + 0.55) / (1.037 + 0.55));
          arr[i] = x0 + dALu * u;
        } else {
          arr[i] = x0;
        }
        arr[i + 1] = restPos[i + 1];
        arr[i + 2] = restPos[i + 2];
      }
      posAttr.needsUpdate = true;
    }
  }

  // Foldable Aspheric IOL visibility & thickness modulation
  iolGroup.visible = state.iol_mode && state.assemblyStep >= 4;
  if (iolGroup.visible) {
    iolGroup.position.set(G19.IOL_PLANE_X + state.explode * LAYER_EXPLODE_X.lens, 0, 0);
    if (iolOpticMesh) {
      const thickScale = clamp(0.82 + (state.iol_power_D - 15.0) * 0.032, 0.78, 1.35);
      iolOpticMesh.scale.set(thickScale, 1, 1);
    }
  }

  // External Corrective Spectacle Lens
  spectacleGroup.visible = state.showCorrectiveLens;
  if (state.showCorrectiveLens) {
    const pwr = Math.abs(phys.uncorrectedRx) >= 0.25 ? phys.uncorrectedRx : -5.0;
    rebuildSpectacleGeometry(pwr);
    spectacleGroup.position.set(-2.25 + state.explode * LAYER_EXPLODE_X.cornea * 0.5, 0, 0);
  }
}

function applyClippingPlane() {
  const s = state.sectionFlip ? 1 : -1;
  if (state.sectionAxis === 'x') clipPlane.normal.set(s, 0, 0);
  else if (state.sectionAxis === 'y') clipPlane.normal.set(0, s, 0);
  else clipPlane.normal.set(0, 0, s);

  clipPlane.constant = state.sectionFlip ? -state.sectionPos : state.sectionPos;
  const planes = state.sectionEnabled ? [clipPlane] : [];

  for (const mat of allClippableMaterials) {
    mat.clippingPlanes = planes;
  }

  sectionGuideGroup.visible = state.sectionEnabled;
  if (state.sectionEnabled) {
    sectionGuideGroup.rotation.set(0, 0, 0);
    sectionGuideGroup.position.set(0, 0, 0);
    if (state.sectionAxis === 'x') {
      sectionGuideGroup.rotation.y = Math.PI / 2;
      sectionGuideGroup.position.x = state.sectionPos;
    } else if (state.sectionAxis === 'y') {
      sectionGuideGroup.rotation.x = Math.PI / 2;
      sectionGuideGroup.position.y = state.sectionPos;
    } else {
      sectionGuideGroup.position.z = state.sectionPos;
    }
  }
}

function applyAllVisualUpdates() {
  const phys = computeOpticsAndBiomechanics();

  // Transforms
  sixDofGroup.position.set(...state.sixDofPos);
  sixDofGroup.rotation.set(
    THREE.MathUtils.degToRad(state.sixDofRot[0]),
    THREE.MathUtils.degToRad(state.sixDofRot[1]),
    THREE.MathUtils.degToRad(state.sixDofRot[2])
  );
  gazeGroup.rotation.set(
    0,
    THREE.MathUtils.degToRad(state.gazeYaw),
    THREE.MathUtils.degToRad(-state.gazePitch)
  );

  applyGeometryMorphs(phys);
  applyClippingPlane();
  updateOpticalRays(phys);
  updateGlaucomaOverlay(phys);
  updateAvatarLayer();
  syncAllUI(phys);
  drawMtfChart(phys);
  drawSpotChart(phys);
  drawSlicePreview(state.sliceLayer);
}

/* ==========================================================================
 * 9. LIVE SCIENTIFIC CANVAS CHARTS (MTF, SPOT DIAGRAM, SLA SLICE, CNC)
 * ========================================================================== */
function drawMtfChart(phys) {
  const cv = document.getElementById('chart-mtf');
  if (!cv) return;
  const ctx = cv.getContext('2d');
  const W = cv.width;
  const H = cv.height;
  ctx.clearRect(0, 0, W, H);

  const pad = { l: 34, r: 12, t: 16, b: 24 };
  const pw = W - pad.l - pad.r;
  const ph = H - pad.t - pad.b;

  // Grid
  ctx.strokeStyle = 'rgba(176,212,204,0.12)';
  ctx.lineWidth = 1;
  for (let i = 0; i <= 4; i++) {
    const y = pad.t + (ph * i) / 4;
    ctx.beginPath(); ctx.moveTo(pad.l, y); ctx.lineTo(W - pad.r, y); ctx.stroke();
  }
  for (let f = 0; f <= 60; f += 15) {
    const x = pad.l + (pw * f) / 60;
    ctx.beginPath(); ctx.moveTo(x, pad.t); ctx.lineTo(x, H - pad.b); ctx.stroke();
  }

  // 30 lp/mm 20/20 acuity reference line
  const x30 = pad.l + (pw * 30) / 60;
  ctx.save();
  ctx.setLineDash([3, 3]);
  ctx.strokeStyle = 'rgba(245,158,11,0.55)';
  ctx.beginPath(); ctx.moveTo(x30, pad.t); ctx.lineTo(x30, H - pad.b); ctx.stroke();
  ctx.restore();

  // Axes labels
  ctx.fillStyle = '#8ea59f';
  ctx.font = '10px ui-monospace, Menlo, monospace';
  ctx.textAlign = 'right';
  ctx.fillText('1.0', pad.l - 4, pad.t + 4);
  ctx.fillText('0.5', pad.l - 4, pad.t + ph * 0.5 + 3);
  ctx.fillText('0.0', pad.l - 4, H - pad.b + 3);
  ctx.textAlign = 'center';
  for (const f of [0, 15, 30, 45, 60]) {
    ctx.fillText(`${f}`, pad.l + (pw * f) / 60, H - 7);
  }

  const plotCurve = (fn, color, dashed = false, width = 2) => {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    if (dashed) ctx.setLineDash([4, 3]);
    ctx.beginPath();
    for (let s = 0; s <= 60; s += 1) {
      const x = pad.l + (pw * s) / 60;
      const y = pad.t + ph * (1 - clamp(fn(s), 0, 1));
      if (s === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
    ctx.restore();
  };

  // Diffraction limit curve for current pupil
  const fCut = (phys.pupil * 1000) / (0.555 * 16.7);
  plotCurve((f) => {
    const nu = f / Math.max(fCut, 1);
    if (nu >= 1) return 0;
    return (2 / Math.PI) * (Math.acos(nu) - nu * Math.sqrt(Math.max(0, 1 - nu * nu)));
  }, 'rgba(148,163,184,0.55)', true, 1.3);

  if (state.pupilCompareMode) {
    const p25 = computeOpticsAndBiomechanics({ pupil_diam_mm: 2.5 });
    const p65 = computeOpticsAndBiomechanics({ pupil_diam_mm: 6.5 });
    plotCurve(p25.evalMtf, '#38bdf8', false, 2.2);
    plotCurve(p65.evalMtf, '#f59e0b', false, 2.2);

    ctx.textAlign = 'left';
    ctx.fillStyle = '#38bdf8';
    ctx.fillText(`2.5mm 小瞳 MTF30=${p25.mtf30.toFixed(2)}`, pad.l + 6, pad.t + 11);
    ctx.fillStyle = '#f59e0b';
    ctx.fillText(`6.5mm 大瞳 MTF30=${p65.mtf30.toFixed(2)}`, pad.l + 6, pad.t + 23);
  } else {
    plotCurve(phys.evalMtf, '#0fb59b', false, 2.2);
    // Highlight MTF@30 dot
    const y30 = pad.t + ph * (1 - phys.mtf30);
    ctx.fillStyle = '#15cfa9';
    ctx.beginPath(); ctx.arc(x30, y30, 3.6, 0, Math.PI * 2); ctx.fill();

    ctx.textAlign = 'right';
    ctx.fillStyle = '#94a3b8';
    ctx.fillText('虚线: 衍射极限', W - pad.r - 2, pad.t + 10);
  }

  const cap = document.getElementById('mtf-caption');
  if (cap) cap.textContent = `MTF30 ${phys.mtf30.toFixed(2)}`;
}

function drawSpotChart(phys) {
  const cv = document.getElementById('chart-spot');
  if (!cv) return;
  const ctx = cv.getContext('2d');
  const W = cv.width;
  const H = cv.height;
  ctx.clearRect(0, 0, W, H);

  const cx = W * 0.5;
  const cy = H * 0.52;
  // Auto-scale chart radius cleanly between 25 um (focused) and 240 um (high myopia defocus)
  const scaleUm = phys.rmsSpotUm > 42 ? 220 : 35;
  const pxPerUm = (H * 0.38) / scaleUm;

  // Crosshair & reference rings
  ctx.strokeStyle = 'rgba(176,212,204,0.14)';
  ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(18, cy); ctx.lineTo(W - 18, cy); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(cx, 14); ctx.lineTo(cx, H - 14); ctx.stroke();

  const refR = (scaleUm * 0.5) * pxPerUm;
  ctx.beginPath(); ctx.arc(cx, cy, refR, 0, Math.PI * 2); ctx.stroke();

  // Airy disc radius (um)
  const airyUm = 1.22 * 0.555 * (16.7 / phys.pupil);
  ctx.save();
  ctx.setLineDash([3, 2]);
  ctx.strokeStyle = 'rgba(235,244,241,0.55)';
  ctx.beginPath(); ctx.arc(cx, cy, Math.max(2.5, airyUm * pxPerUm), 0, Math.PI * 2); ctx.stroke();
  ctx.restore();

  // Plot 3-wavelength ray hits
  const wlSpecs = [
    { color: '#38bdf8', lcaD: +0.78 },
    { color: '#22c55e', lcaD: 0.0 },
    { color: '#f87171', lcaD: -0.54 },
  ];
  for (const w of wlSpecs) {
    ctx.fillStyle = w.color;
    const effDefocus = phys.residualDefocusD + w.lcaD * 0.32;
    for (const s of PUPIL_SAMPLES) {
      const r2 = s.ry * s.ry + s.rz * s.rz;
      const radialFactor = effDefocus * phys.pupil * 11.2 + (phys.saUm * 46.0 * r2);
      const ux = s.rz * radialFactor;
      const uy = s.ry * radialFactor;
      const px = cx + ux * pxPerUm;
      const py = cy - uy * pxPerUm;
      if (px > 8 && px < W - 8 && py > 8 && py < H - 8) {
        ctx.beginPath();
        ctx.arc(px, py, 2.2, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  // Legend & scale
  ctx.font = '10px ui-monospace, Menlo, monospace';
  ctx.textAlign = 'left';
  ctx.fillStyle = '#38bdf8'; ctx.fillText('486nm', 8, 13);
  ctx.fillStyle = '#22c55e'; ctx.fillText('555nm', 46, 13);
  ctx.fillStyle = '#f87171'; ctx.fillText('656nm', 84, 13);
  ctx.textAlign = 'right';
  ctx.fillStyle = '#8ea59f';
  ctx.fillText(`±${scaleUm} μm · Airy ${airyUm.toFixed(1)} μm`, W - 8, 13);

  const cap = document.getElementById('spot-caption');
  if (cap) cap.textContent = `RMS ${phys.rmsSpotUm.toFixed(1)} μm`;
}

function drawSlicePreview(layer) {
  const cv = document.getElementById('canvas-slice');
  if (!cv) return;
  const ctx = cv.getContext('2d');
  const W = cv.width;
  const H = cv.height;
  ctx.clearRect(0, 0, W, H);

  const zFrac = clamp((layer - 1) / 239, 0, 1); // 0 = corneal pole, 1 = posterior optic nerve boss
  const cx = W * 0.5;
  const cy = H * 0.52;
  const maxR = H * 0.40;

  // Spherical shell radius profile along eye axis
  const u = (zFrac - 0.5) * 2;
  const outerR = Math.max(8, maxR * Math.sqrt(Math.max(0.04, 1 - u * u * 0.92)));
  const wall = zFrac < 0.14 ? 5.5 : 8.5;
  const innerR = Math.max(0, outerR - wall);

  // Build plate grid
  ctx.strokeStyle = 'rgba(176,212,204,0.08)';
  ctx.lineWidth = 1;
  for (let x = 16; x < W; x += 24) {
    ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke();
  }
  for (let y = 16; y < H; y += 24) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
  }

  // Gyroid infill inside wall ring
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, outerR, 0, Math.PI * 2);
  if (innerR > 2) ctx.arc(cx, cy, innerR, 0, Math.PI * 2, true);
  ctx.clip('evenodd');
  ctx.fillStyle = zFrac < 0.14 ? 'rgba(56,189,248,0.22)' : 'rgba(15,181,155,0.22)';
  ctx.fillRect(cx - outerR, cy - outerR, outerR * 2, outerR * 2);
  ctx.strokeStyle = zFrac < 0.14 ? 'rgba(56,189,248,0.55)' : 'rgba(15,181,155,0.55)';
  for (let d = -outerR * 2; d <= outerR * 2; d += 7) {
    ctx.beginPath();
    ctx.moveTo(cx + d - outerR, cy - outerR);
    ctx.lineTo(cx + d + outerR, cy + outerR);
    ctx.stroke();
  }
  ctx.restore();

  // Outer & inner perimeter laser contours
  ctx.strokeStyle = zFrac < 0.14 ? '#38bdf8' : '#15cfa9';
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(cx, cy, outerR, 0, Math.PI * 2); ctx.stroke();
  if (innerR > 2) {
    ctx.strokeStyle = '#ebf4f1';
    ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.arc(cx, cy, innerR, 0, Math.PI * 2); ctx.stroke();
  }

  // Optic nerve boss on posterior layers (layer > 195)
  if (layer > 195) {
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.arc(cx - 14, cy + 4, 11, 0, Math.PI * 2); ctx.stroke();
  }

  const zMm = (zFrac * 72.0).toFixed(1);
  const region = zFrac < 0.14 ? 'PMMA 透明角膜段' : (layer > 195 ? '视神经筛板座' : 'SLA 巩膜主壳');
  ctx.fillStyle = '#8ea59f';
  ctx.font = '10px ui-monospace, Menlo, monospace';
  ctx.textAlign = 'left';
  ctx.fillText(`Z = ${zMm} mm · ${region}`, 8, 13);
  ctx.textAlign = 'right';
  ctx.fillText(`层厚 50 μm`, W - 8, 13);

  const lbl = document.getElementById('val-slice-layer');
  if (lbl) lbl.textContent = `Layer ${layer} / 240`;
}

function drawCncToolpath(phase) {
  const cv = document.getElementById('canvas-cnc');
  if (!cv) return;
  const ctx = cv.getContext('2d');
  const W = cv.width;
  const H = cv.height;
  ctx.clearRect(0, 0, W, H);

  const cx = W * 0.5;
  const cy = H * 0.52;

  // Stock & finished retainer ring (OD 42 mm, ID 34 mm)
  const rOuter = 48;
  const rInner = 34;

  // Concentric roughing / finish toolpaths
  for (let r = rOuter + 6; r >= rInner; r -= 4.5) {
    ctx.strokeStyle = r > rOuter ? 'rgba(148,163,184,0.28)' : 'rgba(56,189,248,0.45)';
    ctx.lineWidth = 1;
    ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke();
  }

  // Final machined surfaces
  ctx.strokeStyle = '#0fb59b';
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(cx, cy, rOuter, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.arc(cx, cy, rInner, 0, Math.PI * 2); ctx.stroke();

  // 4x M3 mounting bolt holes & drill cycles
  const rBolt = (rOuter + rInner) * 0.5;
  for (let k = 0; k < 4; k++) {
    const a = (k * Math.PI) / 2 + Math.PI / 4;
    const bx = cx + rBolt * Math.cos(a);
    const by = cy + rBolt * Math.sin(a);
    ctx.fillStyle = '#f59e0b';
    ctx.beginPath(); ctx.arc(bx, by, 3.2, 0, Math.PI * 2); ctx.fill();
  }

  // Animated endmill cutter indicator
  const tx = cx + rOuter * Math.cos(phase);
  const ty = cy + rOuter * Math.sin(phase);
  ctx.fillStyle = '#ef4444';
  ctx.beginPath(); ctx.arc(tx, ty, 3.8, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = 'rgba(239,68,68,0.45)';
  ctx.beginPath(); ctx.arc(tx, ty, 7.5, 0, Math.PI * 2); ctx.stroke();

  ctx.fillStyle = '#8ea59f';
  ctx.font = '10px ui-monospace, Menlo, monospace';
  ctx.textAlign = 'left';
  ctx.fillText('G02/G03 精铣 · S8000 · F420', 8, 13);
  ctx.textAlign = 'right';
  ctx.fillText('4×M3 钻攻', W - 8, 13);
}

/* ==========================================================================
 * 10. UI DOM BINDING & TWO-WAY SYNCHRONIZATION
 * ========================================================================== */
function buildParamSlidersDOM() {
  const host = document.getElementById('param-sliders-container');
  if (!host) return;
  host.innerHTML = '';
  for (const p of PARAM_SLIDERS) {
    const wrap = document.createElement('div');
    wrap.className = 'ce-field';
    wrap.innerHTML = `
      <div class="ce-field-row">
        <label for="param-${p.id}">${p.label}</label>
        <strong id="val-param-${p.id}" class="ce-num">${p.def} ${p.unit}</strong>
      </div>
      <input id="param-${p.id}" type="range" min="${p.min}" max="${p.max}" step="${p.step}" value="${p.def}" />
      <span class="ce-cad-code">CAD: ${p.cad}</span>
    `;
    host.appendChild(wrap);

    const inp = wrap.querySelector('input');
    inp.addEventListener('input', () => {
      const val = parseFloat(inp.value);
      state[p.id] = val;
      if (p.id === 'iol_power_D') state.iol_mode = true;
      if (p.id === 'axial_length_mm') {
        if (Math.abs(val - 25.8) < 0.25) state.simState = 'myopia_5d';
        else if (Math.abs(val - 22.9) < 0.25) state.simState = 'hyperopia_3d';
        else if (!state.iol_mode) state.simState = 'emmetropia';
      }
      applyAllVisualUpdates();
    });
  }
}

function renderPartCatalog(filter = '') {
  const host = document.getElementById('part-list');
  if (!host) return;
  const q = filter.trim().toLowerCase();
  host.innerHTML = '';
  for (const item of ANATOMY_CATALOG) {
    const hay = `${item.zh} ${item.en} ${item.meta} ${item.tag}`.toLowerCase();
    if (q && !hay.includes(q)) continue;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'ce-part-item' + (state.selectedPartId === item.id ? ' active' : '');
    btn.dataset.partId = item.id;
    btn.innerHTML = `<span>${item.zh}</span><small>${item.tag}</small>`;
    btn.addEventListener('click', () => {
      if (state.selectedPartId === item.id) clearSelectionHighlight();
      else selectAnatomyPart(item.id);
    });
    host.appendChild(btn);
  }
}

function renderBomList(filter = '') {
  const host = document.getElementById('bom-list');
  if (!host) return;
  const rawList = (mfgBundleData && (
    Array.isArray(mfgBundleData.bom_items) ? mfgBundleData.bom_items :
    Array.isArray(mfgBundleData.bom && mfgBundleData.bom.items) ? mfgBundleData.bom.items :
    Array.isArray(mfgBundleData.bom) ? mfgBundleData.bom :
    Array.isArray(mfgBundleData.items) ? mfgBundleData.items : null
  )) || DEFAULT_BOM;
  const q = filter.trim().toLowerCase();
  host.innerHTML = '';
  let totalMass = 0;

  for (const row of rawList) {
    const name = row.name || row.part_name || row.title || '未命名件';
    const mat = row.material || row.mat || '工程树脂';
    const proc = row.process || row.mfg_process || '精密加工';
    const qty = row.qty ?? row.quantity ?? 1;
    const mass = Number(row.mass_g ?? row.mass ?? 0);
    totalMass += mass;

    const hay = `${name} ${mat} ${proc}`.toLowerCase();
    if (q && !hay.includes(q)) continue;

    const div = document.createElement('div');
    div.className = 'ce-bom-row';
    div.innerHTML = `
      <div class="ce-bom-top">
        <span>${name}</span>
        <span class="ce-num">×${qty} · ${mass > 0 ? mass.toFixed(1) + 'g' : '-'}</span>
      </div>
      <div class="ce-bom-sub">${mat} · ${proc}</div>
    `;
    host.appendChild(div);
  }
  const massEl = document.getElementById('bom-total-mass');
  if (massEl && totalMass > 0) massEl.textContent = `${totalMass.toFixed(1)} g`;
}

function normalizeRelHref(href) {
  if (!href) return '#';
  const clean = String(href).replace(/^\.?\//, '');
  return `./${clean}`;
}

function renderDownloadList() {
  const host = document.getElementById('download-list');
  if (!host) return;
  const list = (mfgBundleData && Array.isArray(mfgBundleData.downloads) && mfgBundleData.downloads.length > 0)
    ? mfgBundleData.downloads
    : DEFAULT_DOWNLOADS;

  host.innerHTML = '';
  for (const d of list) {
    const label = d.label || d.title || d.name || '工程文件';
    const badge = d.badge || d.type || 'FILE';
    const desc = d.desc || d.description || '';
    const sizeHuman = d.size_human || d.size || '';
    const href = normalizeRelHref(d.href || d.path || '');

    const a = document.createElement('a');
    a.className = 'ce-dl-item';
    a.href = href;
    if (!href.endsWith('.html')) a.setAttribute('download', '');
    a.innerHTML = `
      <div class="ce-dl-meta">
        <strong>${label}</strong>
        <small>${desc}</small>
      </div>
      <div class="ce-dl-right">
        <span class="ce-dl-badge">${badge}</span>
        <span class="ce-dl-size ce-num">${sizeHuman}</span>
      </div>
    `;
    host.appendChild(a);
  }
}

function syncAllUI(phys) {
  // Zone [1] KPIs
  const rxLabel = state.iol_mode
    ? `IOL ${state.iol_power_D.toFixed(1)}D`
    : (state.showCorrectiveLens
      ? `${phys.uncorrectedRx.toFixed(2)}D→0`
      : `${phys.uncorrectedRx >= 0 ? '+' : ''}${phys.uncorrectedRx.toFixed(2)} D`);
  document.getElementById('kpi-rx').textContent = rxLabel;
  document.getElementById('kpi-rms').textContent = `${phys.rmsSpotUm.toFixed(1)} μm`;
  document.getElementById('kpi-strain').textContent = `${phys.lcStrainPct.toFixed(2)}%`;

  const strainPill = document.getElementById('kpi-strain-pill');
  strainPill.classList.remove('warn', 'danger');
  if (phys.iopLevel === 'warn') strainPill.classList.add('warn');
  else if (phys.iopLevel === 'danger') strainPill.classList.add('danger');

  // Zone [2] Mode Buttons & Subbars
  document.querySelectorAll('.ce-mode-btn').forEach((btn) => {
    const m = btn.dataset.mode;
    const active = m === 'avatar' ? state.avatarVisible : state.mode === m;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-pressed', active ? 'true' : 'false');
  });

  document.getElementById('subbar-explode').classList.toggle('hidden', state.mode !== 'explode');
  document.getElementById('subbar-section').classList.toggle('hidden', state.mode !== 'section');

  const expPct = Math.round(state.explode * 100);
  document.getElementById('slider-explode').value = String(expPct);
  document.getElementById('val-explode').textContent = `${expPct}%`;

  document.getElementById('slider-section').value = String(state.sectionPos.toFixed(2));
  document.getElementById('val-section').textContent = `${(state.sectionPos * 10).toFixed(1)} mm`;
  document.querySelectorAll('.ce-axis-btn[data-axis]').forEach((b) => {
    b.classList.toggle('active', b.dataset.axis === state.sectionAxis);
  });
  document.getElementById('btn-section-flip').classList.toggle('active', state.sectionFlip);

  // Mode hint chip
  const hint = document.getElementById('mode-hint');
  if (state.mode === 'sixdof') {
    hint.textContent = '整机 6-DoF：左键拖拽平移 · 右键/Shift+拖拽自由旋转';
    hint.classList.remove('hidden');
  } else if (state.mode === 'part_drag') {
    hint.textContent = '零件拖拽：拖晶状体调焦 · 拖虹膜调瞳孔 · 拖角膜调眼轴 · 拖巩膜/眼外肌扫视';
    hint.classList.remove('hidden');
  } else {
    hint.classList.add('hidden');
  }

  // Tab 1 Controls
  document.getElementById('ctrl-accom').value = String(state.accommodation_D);
  document.getElementById('val-ctrl-accom').textContent = `${state.accommodation_D.toFixed(2)} D`;
  document.getElementById('ctrl-pupil').value = String(state.pupil_diam_mm);
  document.getElementById('val-ctrl-pupil').textContent = `${state.pupil_diam_mm.toFixed(1)} mm`;
  document.getElementById('ctrl-yaw').value = String(state.gazeYaw);
  document.getElementById('val-ctrl-yaw').textContent = `${Math.round(state.gazeYaw)}°`;
  document.getElementById('ctrl-pitch').value = String(state.gazePitch);
  document.getElementById('val-ctrl-pitch').textContent = `${Math.round(state.gazePitch)}°`;

  document.getElementById('chk-iol').checked = state.iol_mode;
  document.getElementById('chk-spectacle').checked = state.showCorrectiveLens;
  document.getElementById('chk-avatar').checked = state.avatarVisible;
  document.getElementById('chk-cutaway').checked = state.cutawayWindow;

  // Tab 2 Parametric Sliders & Readouts
  for (const p of PARAM_SLIDERS) {
    const inp = document.getElementById(`param-${p.id}`);
    const valEl = document.getElementById(`val-param-${p.id}`);
    const v = state[p.id];
    if (inp) inp.value = String(v);
    if (valEl) valEl.textContent = `${Number(v).toFixed(p.step < 1 ? (p.step === 0.25 ? 2 : 1) : 0)} ${p.unit}`;
  }
  document.getElementById('m-rx').textContent = `${phys.uncorrectedRx >= 0 ? '+' : ''}${phys.uncorrectedRx.toFixed(2)} D`;
  document.getElementById('m-rms').textContent = `${phys.rmsSpotUm.toFixed(1)} μm`;
  document.getElementById('m-mtf30').textContent = phys.mtf30.toFixed(2);
  document.getElementById('m-strain').textContent = `${phys.lcStrainPct.toFixed(2)}%`;
  document.getElementById('m-lasik-sf').textContent = phys.lasikSf.toFixed(2);
  document.getElementById('m-mass').textContent = `${phys.phantomMassG.toFixed(1)} g`;

  // Tab 3 Multiphysics Sim Controls & Alarm Banner
  document.querySelectorAll('.ce-state-pill').forEach((b) => {
    b.classList.toggle('active', b.dataset.state === state.simState);
  });
  document.getElementById('sim-pupil').value = String(clamp(state.pupil_diam_mm, 2.0, 7.5));
  document.getElementById('val-sim-pupil').textContent = `${state.pupil_diam_mm.toFixed(1)} mm`;
  document.getElementById('sim-iop').value = String(state.iop_mmhg);
  document.getElementById('val-sim-iop').textContent = `${Math.round(state.iop_mmhg)} mmHg`;

  document.getElementById('chk-rays').checked = state.showRays;
  document.getElementById('chk-heatmap').checked = state.showGlaucomaHeatmap;
  document.getElementById('chk-sim-spectacle').checked = state.showCorrectiveLens;
  document.getElementById('btn-pupil-cmp').classList.toggle('primary', state.pupilCompareMode);

  const banner = document.getElementById('iop-alarm-banner');
  const titleEl = document.getElementById('alarm-title');
  const descEl = document.getElementById('alarm-desc');
  banner.classList.remove('level-ok', 'level-warn', 'level-danger');
  if (phys.iopLevel === 'danger') {
    banner.classList.add('level-danger');
    titleEl.textContent = `青光眼高危告警 · 筛板过载 (${Math.round(phys.iop)} mmHg)`;
    descEl.textContent = `筛板峰值主应变 ${phys.lcStrainPct.toFixed(2)}% · 后凸 ${phys.lcBowingUm.toFixed(0)} μm · 视神经节细胞轴突受损高危`;
  } else if (phys.iopLevel === 'warn') {
    banner.classList.add('level-warn');
    titleEl.textContent = `临界高眼压预警 (${Math.round(phys.iop)} mmHg)`;
    descEl.textContent = `超过 21 mmHg 生理阈值 · 筛板主应变 ${phys.lcStrainPct.toFixed(2)}% · 后凸 ${phys.lcBowingUm.toFixed(0)} μm`;
  } else {
    banner.classList.add('level-ok');
    titleEl.textContent = `正常眼压 · 筛板安全 (${Math.round(phys.iop)} mmHg)`;
    descEl.textContent = `筛板主应变 ${phys.lcStrainPct.toFixed(2)}% · 后凸位移 ${phys.lcBowingUm.toFixed(0)} μm · 安全阈值 ≤21 mmHg`;
  }

  // Tab 4 Assembly Step
  const steps = (mfgBundleData && (mfgBundleData.assembly_steps || mfgBundleData.steps)) || DEFAULT_ASSEMBLY_STEPS;
  const curStepObj = steps[clamp(state.assemblyStep - 1, 0, steps.length - 1)] || DEFAULT_ASSEMBLY_STEPS[5];
  document.getElementById('slider-asm').value = String(state.assemblyStep);
  document.getElementById('val-asm-step').textContent = `${state.assemblyStep}/6`;
  document.getElementById('asm-step-label').textContent = curStepObj.title || `第 ${state.assemblyStep}/6 步`;
  document.getElementById('asm-step-desc').textContent = curStepObj.desc || curStepObj.description || '';
}

function switchTab(tabName) {
  state.activeTab = tabName;
  document.querySelectorAll('.ce-tab').forEach((t) => {
    const active = t.dataset.tab === tabName;
    t.classList.toggle('active', active);
    t.setAttribute('aria-selected', active ? 'true' : 'false');
  });
  document.querySelectorAll('.ce-tab-panel').forEach((p) => {
    p.classList.toggle('active', p.id === `panel-${tabName}`);
  });
}

function setDrawerOpen(open) {
  const drawer = document.getElementById('ce-drawer');
  const btn = document.getElementById('btn-drawer-toggle');
  if (!drawer) return;
  drawer.classList.toggle('collapsed', !open);
  document.body.classList.toggle('drawer-collapsed', !open);
  if (btn) btn.setAttribute('aria-expanded', open ? 'true' : 'false');
}

function applyClinicalState(preset) {
  state.simState = preset;
  state.pupilCompareMode = false;
  if (preset === 'emmetropia') {
    state.axial_length_mm = 24.0;
    state.iol_mode = false;
    state.showCorrectiveLens = false;
    state.accommodation_D = 0.0;
  } else if (preset === 'myopia_5d') {
    state.axial_length_mm = 25.8;
    state.iol_mode = false;
    state.showRays = true;
  } else if (preset === 'hyperopia_3d') {
    state.axial_length_mm = 22.9;
    state.iol_mode = false;
    state.showRays = true;
  } else if (preset === 'iol_21d') {
    state.axial_length_mm = 24.0;
    state.iol_mode = true;
    state.iol_power_D = 21.0;
    state.accommodation_D = 0.0;
    state.showCorrectiveLens = false;
    state.showRays = true;
  }
  applyAllVisualUpdates();
}

function setMode(mode) {
  if (mode === 'avatar') {
    state.avatarVisible = !state.avatarVisible;
    applyAllVisualUpdates();
    return;
  }
  state.mode = mode;
  if (mode === 'explode') {
    if (state.explode < 0.05) state.explode = 0.42;
  } else if (mode === 'section') {
    state.sectionEnabled = true;
  } else if (mode === 'orbit') {
    state.sectionEnabled = false;
  }
  controls.enabled = (mode !== 'sixdof');
  applyAllVisualUpdates();
}

function resetAll() {
  stopSimPlay();
  stopAsmPlay();
  clearSelectionHighlight();
  Object.assign(state, DEFAULT_STATE, {
    sixDofPos: [0, 0, 0],
    sixDofRot: [0, 0, 0],
    activeTab: state.activeTab,
  });
  controls.enabled = true;
  smoothMoveCamera(DEFAULT_CAM_POS, DEFAULT_CAM_TARGET);
  applyAllVisualUpdates();
  showToast('已重置至正视眼基准工况 (AL 24.0 mm · 瞳孔 3.5 mm · IOP 15 mmHg)');
}

/* ==========================================================================
 * 11. DIRECT 3D INTERACTION: CLICK SELECT, PART DRAG & WHOLE 6-DOF
 * ========================================================================== */
const raycaster = new THREE.Raycaster();
const pointerNDC = new THREE.Vector2();
let dragSession = null;
let pointerDownXY = null;

function getRaycastTargets() {
  const list = [];
  for (const mesh of meshByName.values()) {
    if (mesh.visible) list.push(mesh);
  }
  if (iolGroup.visible) {
    iolGroup.traverse((o) => { if (o.isMesh) list.push(o); });
  }
  return list;
}

function setPointerNDC(e) {
  const rect = canvas.getBoundingClientRect();
  pointerNDC.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
  pointerNDC.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
}

canvas.addEventListener('pointerdown', (e) => {
  camAnim = null;
  pointerDownXY = { x: e.clientX, y: e.clientY };

  if (state.mode === 'sixdof') {
    controls.enabled = false;
    dragSession = {
      kind: 'sixdof',
      rotate: e.button === 2 || e.shiftKey,
      startX: e.clientX,
      startY: e.clientY,
      basePos: [...state.sixDofPos],
      baseRot: [...state.sixDofRot],
    };
    canvas.setPointerCapture(e.pointerId);
    return;
  }

  if (state.mode === 'part_drag') {
    setPointerNDC(e);
    raycaster.setFromCamera(pointerNDC, camera);
    const hits = raycaster.intersectObjects(getRaycastTargets(), false);
    if (hits.length > 0) {
      const mName = hits[0].object.userData.meshName || hits[0].object.name || '';
      let targetParam = 'gaze';
      if (mName === 'CrystallineLens' || mName.startsWith('Ciliary_') || mName.startsWith('Zonules_') || mName === 'FoldableAsphericIOL') {
        targetParam = state.iol_mode ? 'iol_power' : 'accommodation';
      } else if (mName.startsWith('Iris_') || mName === 'Pupil_DarkBacking') {
        targetParam = 'pupil';
      } else if (mName.startsWith('Cornea_') || mName.startsWith('Schlemm') || mName.startsWith('Trabecular')) {
        targetParam = 'axial_length';
      }
      controls.enabled = false;
      dragSession = {
        kind: 'part_drag',
        param: targetParam,
        meshName: mName,
        startX: e.clientX,
        startY: e.clientY,
        baseAccom: state.accommodation_D,
        baseIol: state.iol_power_D,
        basePupil: state.pupil_diam_mm,
        baseAL: state.axial_length_mm,
        baseYaw: state.gazeYaw,
        basePitch: state.gazePitch,
      };
      canvas.setPointerCapture(e.pointerId);
    } else {
      controls.enabled = true;
    }
  }
});

canvas.addEventListener('pointermove', (e) => {
  if (!dragSession) return;
  const dx = e.clientX - dragSession.startX;
  const dy = e.clientY - dragSession.startY;

  if (dragSession.kind === 'sixdof') {
    if (dragSession.rotate) {
      state.sixDofRot[1] = dragSession.baseRot[1] + dx * 0.45;
      state.sixDofRot[0] = dragSession.baseRot[0] + dy * 0.45;
    } else {
      state.sixDofPos[0] = clamp(dragSession.basePos[0] + dx * 0.008, -2.5, 2.5);
      state.sixDofPos[1] = clamp(dragSession.basePos[1] - dy * 0.008, -1.8, 1.8);
    }
    applyAllVisualUpdates();
    return;
  }

  if (dragSession.kind === 'part_drag') {
    if (dragSession.param === 'accommodation') {
      state.accommodation_D = clamp(Math.round((dragSession.baseAccom + (dx - dy) * 0.03) * 4) / 4, 0, 10);
    } else if (dragSession.param === 'iol_power') {
      state.iol_power_D = clamp(Math.round((dragSession.baseIol + dx * 0.04) * 2) / 2, 15, 26);
    } else if (dragSession.param === 'pupil') {
      state.pupil_diam_mm = clamp(Number((dragSession.basePupil + dx * 0.025).toFixed(1)), 2.0, 8.0);
    } else if (dragSession.param === 'axial_length') {
      state.axial_length_mm = clamp(Number((dragSession.baseAL + dx * 0.015).toFixed(1)), 22.0, 27.5);
    } else {
      state.gazeYaw = clamp(Math.round(dragSession.baseYaw + dx * 0.25), -30, 30);
      state.gazePitch = clamp(Math.round(dragSession.basePitch - dy * 0.25), -25, 25);
    }
    applyAllVisualUpdates();
  }
});

canvas.addEventListener('pointerup', (e) => {
  if (dragSession) {
    try { canvas.releasePointerCapture(e.pointerId); } catch (_) { /* noop */ }
    const wasDrag = Math.hypot(e.clientX - dragSession.startX, e.clientY - dragSession.startY) > 5;
    dragSession = null;
    controls.enabled = (state.mode !== 'sixdof');
    if (wasDrag) return;
  }

  // Click selection (wireframe outline halo + SVG leader line, ZERO PBR tinting!)
  if (pointerDownXY && Math.hypot(e.clientX - pointerDownXY.x, e.clientY - pointerDownXY.y) <= 5) {
    setPointerNDC(e);
    raycaster.setFromCamera(pointerNDC, camera);
    const hits = raycaster.intersectObjects(getRaycastTargets(), false);
    if (hits.length > 0) {
      const mName = hits[0].object.userData.meshName || hits[0].object.name || '';
      const cat = getCatalogItemForMesh(mName);
      if (cat) selectAnatomyPart(cat.id);
    } else if (state.mode === 'orbit') {
      clearSelectionHighlight();
    }
  }
});

canvas.addEventListener('contextmenu', (e) => {
  if (state.mode === 'sixdof') e.preventDefault();
});

/* ==========================================================================
 * 12. CHINESE NATURAL LANGUAGE COMMAND PARSER & PUBLIC API
 * ========================================================================== */
function showToast(text, isError = false) {
  const toast = document.getElementById('nl-toast');
  const textEl = document.getElementById('nl-toast-text');
  if (!toast || !textEl) return;
  textEl.textContent = text;
  toast.classList.toggle('error', isError);
  toast.classList.remove('hidden');
}

function extractFirstNumber(str) {
  const m = str.match(/(-?\d+(?:\.\d+)?)/);
  return m ? parseFloat(m[1]) : null;
}

function execNaturalLanguage(rawText) {
  const text = String(rawText || '').trim();
  if (!text) {
    return { ok: false, summary: '请输入中文工程指令', state: getLiveState() };
  }

  const actions = [];

  // 0. Reset / Default
  if (/恢复默认|重置|复位|正视眼/.test(text) && !/近视|远视|青光眼|人工晶体|IOL|剖|爆炸/i.test(text)) {
    resetAll();
    return { ok: true, summary: '已恢复正视眼默认基准工况 (AL 24.0 mm, IOP 15 mmHg, 瞳孔 3.5 mm)', state: getLiveState() };
  }

  // 1. Prompt 5: Horizontal meridional section + layer explode + extraocular muscles
  if (/水平子午面|剖开眼球|逐层拆解|剖切/.test(text)) {
    state.sectionEnabled = true;
    state.sectionAxis = /冠状|X轴/i.test(text) ? 'x' : (/矢状|Z轴/i.test(text) ? 'z' : 'y');
    state.sectionPos = 0.0;
    state.sectionFlip = false;
    state.mode = 'section';
    if (/逐层拆解|拆解|爆炸/.test(text)) {
      const pctMatch = text.match(/(\d+(?:\.\d+)?)\s*%/);
      state.explode = pctMatch ? clamp(parseFloat(pctMatch[1]) / 100, 0, 1) : 0.45;
    }
    state.showGlaucomaHeatmap = false;
    state.showCorrectiveLens = false;
    state.pupilCompareMode = false;
    if (/眼外肌|附着点|骨架|Avatar/i.test(text)) {
      state.avatarVisible = true;
    }
    smoothMoveCamera(new THREE.Vector3(-2.15, 2.75, 3.05), new THREE.Vector3(0.05, -0.1, 0));
    actions.push(`已沿${state.sectionAxis.toUpperCase()}轴水平子午面剖切${state.explode > 0 ? `并展开 ${Math.round(state.explode * 100)}% 逐层拆解` : ''}${state.avatarVisible ? ' + 显示 6 眼外肌附着点' : ''}`);
  }

  // 2. Prompt 4: Foldable Aspheric IOL implant replacement
  if (/人工晶体|IOL|白内障/i.test(text)) {
    const dMatch = text.match(/(\d+(?:\.\d+)?)\s*D/i);
    const pwr = dMatch ? clamp(parseFloat(dMatch[1]), 15, 26) : 21.0;
    state.iol_mode = true;
    state.iol_power_D = pwr;
    state.axial_length_mm = 24.0;
    state.accommodation_D = 0.0;
    state.showCorrectiveLens = false;
    state.showRays = true;
    state.cutawayWindow = true;
    state.sectionEnabled = false;
    if (!/再/.test(text)) {
      state.explode = 0;
      state.showGlaucomaHeatmap = false;
      state.pupilCompareMode = false;
      state.mode = 'orbit';
    }
    state.explode = 0;
    state.showGlaucomaHeatmap = false;
    state.pupilCompareMode = false;
    state.mode = 'orbit';
    state.simState = 'iol_21d';
    switchTab('sim');
    smoothMoveCamera(new THREE.Vector3(-2.35, 1.05, 2.85), new THREE.Vector3(-0.35, 0, 0));
    actions.push(`已植入 ${pwr.toFixed(1)} D 折叠式非球面 IOL 替换自然晶状体并验证视网膜合焦`);
  }

  // 3. Prompt 3: Glaucoma IOP & Lamina Cribrosa strain colormap
  if (/眼内压|IOP|青光眼|筛板|云图/i.test(text)) {
    const relInc = text.match(/(?:再升高|升高|增加|提高)\s*(\d+(?:\.\d+)?)\s*(?:mmHg)?/i);
    const absIop = text.match(/(\d+(?:\.\d+)?)\s*mmHg/i);
    if (relInc && /再|加/.test(text)) {
      state.iop_mmhg = clamp(state.iop_mmhg + parseFloat(relInc[1]), 10, 45);
    } else if (absIop) {
      state.iop_mmhg = clamp(parseFloat(absIop[1]), 10, 45);
    } else if (/高危|青光眼/.test(text)) {
      state.iop_mmhg = 38.0;
    }
    if (/关闭云图|隐藏云图/.test(text)) {
      state.showGlaucomaHeatmap = false;
    } else {
      state.showGlaucomaHeatmap = true;
      if (!/再|加/.test(text)) {
        state.explode = 0;
        state.sectionEnabled = false;
        state.mode = 'orbit';
      }
    }
    switchTab('sim');
    if (state.showGlaucomaHeatmap) {
      smoothMoveCamera(new THREE.Vector3(2.45, 1.18, 2.95), new THREE.Vector3(0.45, -0.04, -0.18));
    }
    const pNow = computeOpticsAndBiomechanics();
    actions.push(`眼内压 ${Math.round(state.iop_mmhg)} mmHg（筛板主应变 ${pNow.lcStrainPct.toFixed(2)}% · 后凸 ${pNow.lcBowingUm.toFixed(0)} μm${state.iop_mmhg >= 30 ? ' · 高危告警' : ''}）`);
  }

  // 4. Prompt 1: Axial elongation / Myopia / Hyperopia & Negative spectacle correction
  if (/眼轴|近视|远视|离焦|负透镜|矫正/.test(text)) {
    const deltaMmMatch = text.match(/(?:拉长|延长|加长)\s*(\d+(?:\.\d+)?)\s*(?:毫米|mm)/i);
    const shortMmMatch = text.match(/(?:缩短|减小)\s*(\d+(?:\.\d+)?)\s*(?:毫米|mm)/i);
    const absAlMatch = text.match(/眼轴(?:设为|至|到|=)?\s*(2\d(?:\.\d+)?)\s*(?:毫米|mm)?/i);

    if (deltaMmMatch) {
      const d = parseFloat(deltaMmMatch[1]);
      state.axial_length_mm = clamp(
        Number(((/再/.test(text) ? state.axial_length_mm : G19.axial_length_emmetropia_mm) + d).toFixed(2)),
        22.0, 27.5
      );
    } else if (shortMmMatch) {
      const d = parseFloat(shortMmMatch[1]);
      state.axial_length_mm = clamp(
        Number(((/再/.test(text) ? state.axial_length_mm : G19.axial_length_emmetropia_mm) - d).toFixed(2)),
        22.0, 27.5
      );
    } else if (absAlMatch) {
      state.axial_length_mm = clamp(parseFloat(absAlMatch[1]), 22.0, 27.5);
    } else if (/500\s*度|5\.?0?\s*D.*近视|近视/.test(text)) {
      state.axial_length_mm = 25.8;
    } else if (/300\s*度|3\.?0?\s*D.*远视|远视/.test(text)) {
      state.axial_length_mm = 22.9;
    }

    if (!/人工晶体|IOL/i.test(text)) state.iol_mode = false;
    state.showRays = true;
    state.cutawayWindow = true;
    state.sectionEnabled = false;
    if (/负透镜|矫正|镜片/.test(text) && !/关闭矫正|去掉镜片|无矫正/.test(text)) {
      state.showCorrectiveLens = true;
    } else if (/关闭矫正|去掉镜片|无矫正/.test(text)) {
      state.showCorrectiveLens = false;
    }
    state.simState = state.axial_length_mm > 24.4 ? 'myopia_5d' : (state.axial_length_mm < 23.6 ? 'hyperopia_3d' : 'emmetropia');
    switchTab('sim');
    smoothMoveCamera(new THREE.Vector3(-2.75, 1.15, 3.65), new THREE.Vector3(-0.22, 0, 0));

    const pNow = computeOpticsAndBiomechanics();
    actions.push(`眼轴 ${state.axial_length_mm.toFixed(1)} mm（${pNow.uncorrectedRx.toFixed(2)} D${state.showCorrectiveLens ? `，已叠加 ${pNow.spectaclePower.toFixed(1)} D 负透镜矫正，RMS=${pNow.rmsSpotUm.toFixed(1)} μm` : `，焦点前移离焦 RMS=${pNow.rmsSpotUm.toFixed(1)} μm`}）`);
  }

  // 5. Prompt 2: Bright 2.5 mm vs Dark 6.5 mm Pupil Comparison & arbitrary pupil size
  if (/瞳孔|球差|MTF|明暗/i.test(text)) {
    const isCompare = /对比|2\.5.*6\.5|小瞳.*大瞳/.test(text);
    const relPupil = text.match(/瞳孔(?:放大|扩大|增加|缩小|减小)\s*(\d+(?:\.\d+)?)\s*(?:毫米|mm)?/i);
    const absPupil = text.match(/(\d+(?:\.\d+)?)\s*(?:毫米|mm)(?:大瞳|小瞳|瞳孔)?/i);

    if (isCompare) {
      state.axial_length_mm = 24.0;
      state.iol_mode = false;
      state.showCorrectiveLens = false;
      state.showGlaucomaHeatmap = false;
      state.explode = 0;
      state.sectionEnabled = false;
      state.mode = 'orbit';
      state.simState = 'emmetropia';
      state.pupil_diam_mm = 6.5;
      state.pupilCompareMode = true;
      state.showRays = true;
      switchTab('sim');
      const p25 = computeOpticsAndBiomechanics({ pupil_diam_mm: 2.5 });
      const p65 = computeOpticsAndBiomechanics({ pupil_diam_mm: 6.5 });
      actions.push(`瞳孔 2.5 vs 6.5 mm 对比：SA ${p25.saUm.toFixed(2)}→${p65.saUm.toFixed(2)} μm · MTF30 ${p25.mtf30.toFixed(2)}→${p65.mtf30.toFixed(2)}`);
    } else if (relPupil) {
      const d = parseFloat(relPupil[1]) * (/缩小|减小/.test(relPupil[0]) ? -1 : 1);
      state.pupil_diam_mm = clamp(Number((state.pupil_diam_mm + d).toFixed(1)), 2.0, 8.0);
      state.pupilCompareMode = false;
      actions.push(`瞳孔直径调整至 ${state.pupil_diam_mm.toFixed(1)} mm`);
    } else if (absPupil) {
      state.pupil_diam_mm = clamp(parseFloat(absPupil[1]), 2.0, 8.0);
      state.pupilCompareMode = false;
      actions.push(`瞳孔直径设为 ${state.pupil_diam_mm.toFixed(1)} mm`);
    }
  }

  // 6. Accommodation
  if (/调节|近点/.test(text)) {
    const val = extractFirstNumber(text);
    if (val !== null) {
      state.accommodation_D = /增加|再/.test(text)
        ? clamp(state.accommodation_D + val, 0, 10)
        : clamp(val, 0, 10);
    } else {
      state.accommodation_D = 4.0;
    }
    state.iol_mode = false;
    actions.push(`睫状肌调节力设为 ${state.accommodation_D.toFixed(2)} D`);
  }

  // 7. Gaze saccade
  if (/扫视|向右|向左|向上|向下|转眼/.test(text)) {
    const deg = extractFirstNumber(text) ?? 20;
    if (/向右/.test(text)) state.gazeYaw = clamp(deg, -30, 30);
    else if (/向左/.test(text)) state.gazeYaw = clamp(-deg, -30, 30);
    if (/向上/.test(text)) state.gazePitch = clamp(deg, -25, 25);
    else if (/向下/.test(text)) state.gazePitch = clamp(-deg, -25, 25);
    state.avatarVisible = true;
    actions.push(`眼球扫视至 Yaw ${Math.round(state.gazeYaw)}° / Pitch ${Math.round(state.gazePitch)}°`);
  }

  // 8. Standalone Explode / Avatar / Section close
  if (actions.length === 0) {
    if (/爆炸|拆解/.test(text)) {
      const pct = extractFirstNumber(text);
      if (/取消|合拢|关闭/.test(text)) {
        state.explode = 0;
        state.mode = 'orbit';
        actions.push('已合拢眼球 6 层解剖装配体');
      } else {
        state.explode = clamp((pct ?? 50) / 100, 0, 1);
        state.mode = 'explode';
        actions.push(`已展开 6 层轴向爆炸拆解 ${Math.round(state.explode * 100)}%`);
      }
    } else if (/骨架|Avatar|肌力线/i.test(text)) {
      state.avatarVisible = !/关闭|隐藏/.test(text);
      actions.push(state.avatarVisible ? '已开启骨架 Avatar 与 6 眼外肌力线' : '已关闭骨架 Avatar 图层');
    } else if (/关闭剖切|取消剖切/.test(text)) {
      state.sectionEnabled = false;
      state.mode = 'orbit';
      actions.push('已关闭实时剖切平面');
    }
  }

  if (actions.length === 0) {
    showToast(`未识别指令：“${text}”，可尝试“500度近视”、“38 mmHg 青光眼”或“21 D IOL”`, true);
    return { ok: false, summary: '未匹配已知工程指令', state: getLiveState() };
  }

  applyAllVisualUpdates();
  const summary = actions.join('；');
  showToast(summary, false);
  return { ok: true, summary, state: getLiveState() };
}

function applyControlSignal(cmd = {}) {
  if (!cmd || typeof cmd !== 'object') return { ok: false, state: getLiveState() };
  if (cmd.reset) {
    resetAll();
    return { ok: true, state: getLiveState() };
  }
  const numericKeys = [
    ['axial_length_mm', 22.0, 27.5],
    ['accommodation_D', 0.0, 10.0],
    ['pupil_diam_mm', 2.0, 8.0],
    ['iop_mmhg', 10.0, 45.0],
    ['iol_power_D', 15.0, 26.0],
    ['gazeYaw', -30, 30],
    ['gazePitch', -25, 25],
    ['explode', 0, 1],
    ['sectionPos', -1.3, 1.3],
    ['assemblyStep', 1, 6],
    ['sliceLayer', 1, 240],
  ];
  for (const [k, lo, hi] of numericKeys) {
    if (typeof cmd[k] === 'number' && !Number.isNaN(cmd[k])) {
      state[k] = clamp(cmd[k], lo, hi);
    }
  }
  const boolKeys = [
    'iol_mode', 'showRays', 'showCorrectiveLens', 'showGlaucomaHeatmap',
    'cutawayWindow', 'avatarVisible', 'pupilCompareMode', 'sectionEnabled', 'sectionFlip',
  ];
  for (const k of boolKeys) {
    if (typeof cmd[k] === 'boolean') state[k] = cmd[k];
  }
  if (cmd.sectionAxis && ['x', 'y', 'z'].includes(cmd.sectionAxis)) state.sectionAxis = cmd.sectionAxis;
  if (cmd.simState) applyClinicalState(cmd.simState);
  if (cmd.mode) setMode(cmd.mode);
  if (cmd.tab) switchTab(cmd.tab);
  if (Array.isArray(cmd.sixDofPos) && cmd.sixDofPos.length === 3) state.sixDofPos = [...cmd.sixDofPos];
  if (Array.isArray(cmd.sixDofRot) && cmd.sixDofRot.length === 3) state.sixDofRot = [...cmd.sixDofRot];

  applyAllVisualUpdates();
  return { ok: true, state: getLiveState() };
}

function getLiveState() {
  const phys = computeOpticsAndBiomechanics();
  return {
    axial_length_mm: state.axial_length_mm,
    accommodation_D: state.accommodation_D,
    pupil_diam_mm: state.pupil_diam_mm,
    iop_mmhg: state.iop_mmhg,
    iol_mode: state.iol_mode,
    iol_power_D: state.iol_power_D,
    simState: state.simState,
    gazeYaw: state.gazeYaw,
    gazePitch: state.gazePitch,
    showRays: state.showRays,
    showCorrectiveLens: state.showCorrectiveLens,
    showGlaucomaHeatmap: state.showGlaucomaHeatmap,
    cutawayWindow: state.cutawayWindow,
    avatarVisible: state.avatarVisible,
    pupilCompareMode: state.pupilCompareMode,
    mode: state.mode,
    explode: state.explode,
    sectionEnabled: state.sectionEnabled,
    sectionAxis: state.sectionAxis,
    sectionPos: state.sectionPos,
    selectedPartId: state.selectedPartId,
    activeTab: state.activeTab,
    sixDofOffset: { pos: [...state.sixDofPos], rotDeg: [...state.sixDofRot] },
    metrics: {
      refraction_D: Number(phys.uncorrectedRx.toFixed(2)),
      rms_spot_um: Number(phys.rmsSpotUm.toFixed(2)),
      mtf30: Number(phys.mtf30.toFixed(3)),
      spherical_aberration_um: Number(phys.saUm.toFixed(3)),
      lc_strain_pct: Number(phys.lcStrainPct.toFixed(2)),
      lc_bowing_um: Number(phys.lcBowingUm.toFixed(1)),
      lasik_sf: Number(phys.lasikSf.toFixed(2)),
      phantom_mass_g: Number(phys.phantomMassG.toFixed(1)),
      iop_level: phys.iopLevel,
    },
    glbLoaded,
  };
}

function setChromeVisible(visible) {
  document.body.classList.toggle('chrome-hidden', !visible);
  renderer.render(scene, camera);
}

window.CANTUS_ENG = {
  execNaturalLanguage,
  applyControlSignal,
  getLiveState,
  setMode,
  setChromeVisible,
};

/* ==========================================================================
 * 13. PLAYBACK TIMERS & EVENT WIRING
 * ========================================================================== */
function stopSimPlay() {
  if (simPlayTimer) {
    clearInterval(simPlayTimer);
    simPlayTimer = null;
    const btn = document.getElementById('btn-sim-play');
    if (btn) btn.textContent = '▶ 扫掠演示';
  }
}

function stopAsmPlay() {
  if (asmPlayTimer) {
    clearInterval(asmPlayTimer);
    asmPlayTimer = null;
    const btn = document.getElementById('btn-asm-play');
    if (btn) btn.textContent = '▶ 播放装配';
  }
}

function wireEvents() {
  // Topbar actions
  document.getElementById('btn-reset')?.addEventListener('click', resetAll);
  document.getElementById('btn-drawer-toggle')?.addEventListener('click', () => {
    const drawer = document.getElementById('ce-drawer');
    setDrawerOpen(drawer.classList.contains('collapsed'));
  });
  document.getElementById('callout-close')?.addEventListener('click', clearSelectionHighlight);
  document.getElementById('nl-toast-close')?.addEventListener('click', () => {
    document.getElementById('nl-toast')?.classList.add('hidden');
  });

  // 6 Mode Buttons
  document.querySelectorAll('.ce-mode-btn').forEach((btn) => {
    btn.addEventListener('click', () => setMode(btn.dataset.mode));
  });

  // Explode & Section inline subbars
  document.getElementById('slider-explode')?.addEventListener('input', (e) => {
    state.explode = parseFloat(e.target.value) / 100;
    applyAllVisualUpdates();
  });
  document.querySelectorAll('.ce-axis-btn[data-axis]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.sectionAxis = btn.dataset.axis;
      state.sectionEnabled = true;
      applyAllVisualUpdates();
    });
  });
  document.getElementById('slider-section')?.addEventListener('input', (e) => {
    state.sectionPos = parseFloat(e.target.value);
    state.sectionEnabled = true;
    applyAllVisualUpdates();
  });
  document.getElementById('btn-section-flip')?.addEventListener('click', () => {
    state.sectionFlip = !state.sectionFlip;
    applyAllVisualUpdates();
  });

  // NL Bar & Quick Chips
  document.getElementById('nl-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const inp = document.getElementById('nl-input');
    if (inp && inp.value.trim()) {
      execNaturalLanguage(inp.value);
    }
  });
  document.querySelectorAll('.ce-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      const cmd = chip.dataset.cmd || '';
      const inp = document.getElementById('nl-input');
      if (inp) inp.value = cmd;
      execNaturalLanguage(cmd);
    });
  });

  // 4 Tabs
  document.querySelectorAll('.ce-tab').forEach((tab) => {
    tab.addEventListener('click', () => switchTab(tab.dataset.tab));
  });

  // Tab 1 Controls
  document.getElementById('ctrl-accom')?.addEventListener('input', (e) => {
    state.accommodation_D = parseFloat(e.target.value);
    state.iol_mode = false;
    applyAllVisualUpdates();
  });
  document.getElementById('ctrl-pupil')?.addEventListener('input', (e) => {
    state.pupil_diam_mm = parseFloat(e.target.value);
    state.pupilCompareMode = false;
    applyAllVisualUpdates();
  });
  document.getElementById('ctrl-yaw')?.addEventListener('input', (e) => {
    state.gazeYaw = parseFloat(e.target.value);
    applyAllVisualUpdates();
  });
  document.getElementById('ctrl-pitch')?.addEventListener('input', (e) => {
    state.gazePitch = parseFloat(e.target.value);
    applyAllVisualUpdates();
  });
  document.getElementById('chk-iol')?.addEventListener('change', (e) => {
    state.iol_mode = e.target.checked;
    if (state.iol_mode) {
      state.simState = 'iol_21d';
      state.accommodation_D = 0;
    }
    applyAllVisualUpdates();
  });
  document.getElementById('chk-spectacle')?.addEventListener('change', (e) => {
    state.showCorrectiveLens = e.target.checked;
    applyAllVisualUpdates();
  });
  document.getElementById('chk-avatar')?.addEventListener('change', (e) => {
    state.avatarVisible = e.target.checked;
    applyAllVisualUpdates();
  });
  document.getElementById('chk-cutaway')?.addEventListener('change', (e) => {
    state.cutawayWindow = e.target.checked;
    applyAllVisualUpdates();
  });
  document.getElementById('part-search')?.addEventListener('input', (e) => {
    renderPartCatalog(e.target.value);
  });

  // Tab 2 Reset
  document.getElementById('btn-param-reset')?.addEventListener('click', () => {
    state.axial_length_mm = 24.0;
    state.accommodation_D = 0.0;
    state.pupil_diam_mm = 3.5;
    state.iop_mmhg = 15.0;
    state.iol_power_D = 21.0;
    state.iol_mode = false;
    state.simState = 'emmetropia';
    applyAllVisualUpdates();
    showToast('参数化几何尺寸已恢复 Gullstrand-Navarro 默认值');
  });

  // Tab 3 Sim
  document.querySelectorAll('.ce-state-pill').forEach((btn) => {
    btn.addEventListener('click', () => applyClinicalState(btn.dataset.state));
  });
  document.getElementById('sim-pupil')?.addEventListener('input', (e) => {
    state.pupil_diam_mm = parseFloat(e.target.value);
    state.pupilCompareMode = false;
    applyAllVisualUpdates();
  });
  document.getElementById('sim-iop')?.addEventListener('input', (e) => {
    state.iop_mmhg = parseFloat(e.target.value);
    if (state.iop_mmhg > 21 && !state.showGlaucomaHeatmap) {
      state.showGlaucomaHeatmap = true;
    }
    applyAllVisualUpdates();
  });
  document.getElementById('chk-rays')?.addEventListener('change', (e) => {
    state.showRays = e.target.checked;
    applyAllVisualUpdates();
  });
  document.getElementById('chk-heatmap')?.addEventListener('change', (e) => {
    state.showGlaucomaHeatmap = e.target.checked;
    applyAllVisualUpdates();
  });
  document.getElementById('chk-sim-spectacle')?.addEventListener('change', (e) => {
    state.showCorrectiveLens = e.target.checked;
    applyAllVisualUpdates();
  });
  document.getElementById('btn-pupil-cmp')?.addEventListener('click', () => {
    state.pupilCompareMode = !state.pupilCompareMode;
    if (state.pupilCompareMode) state.pupil_diam_mm = 6.5;
    applyAllVisualUpdates();
  });
  document.getElementById('btn-sim-play')?.addEventListener('click', () => {
    if (simPlayTimer) {
      stopSimPlay();
      return;
    }
    state.showGlaucomaHeatmap = true;
    const btn = document.getElementById('btn-sim-play');
    if (btn) btn.textContent = '⏸ 暂停扫掠';
    let dir = 1;
    simPlayTimer = setInterval(() => {
      state.iop_mmhg += dir * 1.5;
      if (state.iop_mmhg >= 45) { state.iop_mmhg = 45; dir = -1; }
      if (state.iop_mmhg <= 12) { state.iop_mmhg = 12; dir = 1; }
      applyAllVisualUpdates();
    }, 110);
  });

  // Tab 4 Mfg
  document.getElementById('slider-asm')?.addEventListener('input', (e) => {
    state.assemblyStep = parseInt(e.target.value, 10);
    state.explode = (6 - state.assemblyStep) * 0.14;
    applyAllVisualUpdates();
  });
  document.getElementById('btn-asm-play')?.addEventListener('click', () => {
    if (asmPlayTimer) {
      stopAsmPlay();
      return;
    }
    state.assemblyStep = 1;
    state.explode = 0.7;
    applyAllVisualUpdates();
    const btn = document.getElementById('btn-asm-play');
    if (btn) btn.textContent = '⏸ 暂停装配';
    asmPlayTimer = setInterval(() => {
      state.assemblyStep = state.assemblyStep >= 6 ? 1 : state.assemblyStep + 1;
      state.explode = (6 - state.assemblyStep) * 0.14;
      applyAllVisualUpdates();
    }, 950);
  });
  document.getElementById('slider-slice')?.addEventListener('input', (e) => {
    state.sliceLayer = parseInt(e.target.value, 10);
    drawSlicePreview(state.sliceLayer);
  });
  document.getElementById('bom-search')?.addEventListener('input', (e) => {
    renderBomList(e.target.value);
  });
}

/* ==========================================================================
 * 14. ASYNC BUNDLE HYDRATION (sim_bundle.json & mfg_bundle.json)
 * ========================================================================== */
async function hydrateExternalBundles() {
  try {
    const res = await fetch('./data/sim_bundle.json', { cache: 'no-store' });
    if (res.ok) {
      simBundleData = await res.json();
      const tag = document.getElementById('sim-source-tag');
      if (tag) tag.textContent = 'sim_bundle 实测';
      applyAllVisualUpdates();
    }
  } catch (_) {
    // Graceful built-in Gullstrand/IOP solver remains active
  }

  try {
    const res = await fetch('./data/mfg_bundle.json', { cache: 'no-store' });
    if (res.ok) {
      mfgBundleData = await res.json();
      renderBomList();
      renderDownloadList();
      applyAllVisualUpdates();
    }
  } catch (_) {
    // Graceful built-in BOM/downloads remain active
  }
}

/* ==========================================================================
 * 15. RESIZE, MOBILE ADAPTATION & ANIMATION LOOP
 * ========================================================================== */
function handleResize() {
  const w = window.innerWidth;
  const h = window.innerHeight;
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
  renderer.setSize(w, h);
}
window.addEventListener('resize', handleResize);

function animate(now) {
  requestAnimationFrame(animate);

  if (camAnim) {
    const t = clamp((now - camAnim.startTime) / camAnim.duration, 0, 1);
    const ease = 1 - Math.pow(1 - t, 3);
    camera.position.lerpVectors(camAnim.startPos, camAnim.endPos, ease);
    controls.target.lerpVectors(camAnim.startTarget, camAnim.endTarget, ease);
    if (t >= 1) camAnim = null;
  }

  controls.update();
  renderer.render(scene, camera);
  updateProjectedOverlays();

  // Gentle CNC spindle animation only while Tab 4 is open
  if (state.activeTab === 'mfg') {
    cncAnimPhase = (cncAnimPhase + 0.035) % (Math.PI * 2);
    drawCncToolpath(cncAnimPhase);
  }
}

/* ==========================================================================
 * 16. BOOTSTRAP
 * ========================================================================== */
buildParamSlidersDOM();
renderPartCatalog();
renderBomList();
renderDownloadList();
wireEvents();
setDrawerOpen(window.innerWidth > 820);
applyAllVisualUpdates();
drawCncToolpath(0);
hydrateExternalBundles();
requestAnimationFrame(animate);
