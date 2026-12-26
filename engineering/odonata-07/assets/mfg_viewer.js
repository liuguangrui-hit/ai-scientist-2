// Odonata 07 — Module D: Interactive Manufacturing & Assembly Center
// Sub-views:
//   1. assembly — 8-Stage physical 3D assembly animation with fastener/torque guide
//   2. slicer   — 220x220mm PEI build plate + 544-layer PA12-CF PrusaSlicer toolpath preview
//   3. cnc      — 3-Axis CNC machining toolpath simulation (G0 rapid / G1 cut / spinning endmill)
//   4. bom      — Searchable & filterable multi-level BOM (64.70g / 65.0g) + curated downloads

import * as T from './vendor/three.module.js';

const PI = Math.PI;
const TAU = PI * 2;
const clamp = (x, lo, hi) => Math.max(lo, Math.min(hi, x));

export const ASSEMBLY_STAGES = [
  { step: 0, title: '基准空位 Datum', sub: '装配坐标系初始化 · 准备 PA12-CF 胸部桁架', cam: 'hero', torque: '—' },
  { step: 1, title: '1/8 胸部桁架主骨架', sub: 'OD07-STR-001 PA12-CF 一体桁架与底龙骨就位', cam: 'thorax', torque: '基准件' },
  { step: 2, title: '2/8 四路无刷电机与二级齿轮箱', sub: '4× 0802-14000KV + 16× MR42ZZ 轴承 + 14.4:1 POM 齿轮组', cam: 'thorax', torque: 'M1.4 · 0.12 N·m' },
  { step: 3, title: '3/8 Grashof 四连杆曲柄摇杆', sub: 'Plane A/B/C 分层轴向避让 (+0.20mm PTFE 垫片) · ±46.5° 摆幅', cam: 'thorax', torque: 'Ø1.50 销轴压配' },
  { step: 4, title: '4/8 复眼视觉头舱与飞控航电', sub: 'STM32H743 AIO 飞控 + 微型光流复眼头罩 + 减振硅胶柱', cam: 'front', torque: 'M1.4 · 0.08 N·m' },
  { step: 5, title: '5/8 六足起落架总成', sub: '前中后三对仿生缓冲碳纤支腿装配至底龙骨铰座', cam: 'hero', torque: 'M1.4 · 0.10 N·m' },
  { step: 6, title: '6/8 五节联动配平腹尾', sub: '304 销轴铰接 + 0.3mm Dyneema 推拉配平拉线接双 1.5g 舵机', cam: 'tail', torque: '±35° 配平校零' },
  { step: 7, title: '7/8 四翼碳纤脉络与 Kapton 翼膜', sub: 'T800S 卷管盒梁 + 3K 碳板翼脉 + 12.5μm 翼膜压合锁紧', cam: 'wing_top', torque: 'M1.4 Ti × 8' },
  { step: 8, title: '8/8 背部流线外甲与整机配平', sub: '合拢上盖板与颊部整流罩 · 复核 AUW 64.70 g ≤ 65.0 g', cam: 'hero', torque: 'M1.4 Ti · 全检通过' }
];

// Real PrusaSlicer 2.7.2 plate placements (from slicer_report.json)
const FALLBACK_SLICER_META = {
  slicer_version: 'PrusaSlicer 2.7.2',
  material: 'PA12-CF (1.18 g/cm³)',
  layer_count: 544,
  layer_height_mm: 0.12,
  nozzle_mm: 0.25,
  filament_used_g: 16.09,
  estimated_print_time: '7h 10m 7s',
  bed_mm: [220, 220],
  bed_fit_pass: true,
  parts: [
    { id: 'thorax_frame',     label: '胸部桁架', x0: 18.0,  y0: 18.0,  w: 28.0, d: 38.0, h: 66.0, shape: 'truss' },
    { id: 'gearbox_housing',  label: '齿轮箱壳', x0: 58.0,  y0: 18.0,  w: 70.0, d: 21.0, h: 7.5,  shape: 'gearbox' },
    { id: 'wing_root_clamps', label: '翼根夹具', x0: 140.0, y0: 18.0,  w: 32.1, d: 22.3, h: 9.5,  shape: 'clamps' },
    { id: 'crank_rocker_kit', label: '曲柄连杆', x0: 18.0,  y0: 68.0,  w: 80.8, d: 30.6, h: 3.55, shape: 'links' },
    { id: 'abdomen_segments', label: '五节腹尾', x0: 110.8, y0: 68.0,  w: 83.7, d: 52.5, h: 17.5, shape: 'rings' }
  ]
};

// Calibrated 3-Axis CNC CAM part metadata & procedural authentic toolpaths (if ./data/cam_toolpaths.json absent)
const FALLBACK_CNC_PARTS = {
  crank_7075: {
    id: 'crank_7075',
    name: '7075-T6 曲柄摇杆套件',
    material: 'Al 7075-T6 (3.0 mm 板材)',
    stock_mm: [96, 46, 3.0],
    stock_color: 0xbac4cf,
    tool: 'Ø1.0 mm 3刃硬质合金平底立铣刀',
    spindle_rpm: 18000,
    feed_mm_min: 380,
    doc_mm: 0.40,
    est_time: '6m 42s',
    controller: 'LinuxCNC / UGS (GRBL 1.1)',
    nc_file: 'cnc_crank_rocker_7075.nc'
  },
  gearbox_6061: {
    id: 'gearbox_6061',
    name: '6061-T6 齿轮箱基板',
    material: 'Al 6061-T6 (4.0 mm 精磨板)',
    stock_mm: [82, 34, 4.0],
    stock_color: 0xc8d1db,
    tool: 'Ø1.5 mm 2刃铝用螺旋立铣刀',
    spindle_rpm: 16000,
    feed_mm_min: 450,
    doc_mm: 0.50,
    est_time: '8m 15s',
    controller: 'LinuxCNC / UGS (GRBL 1.1)',
    nc_file: 'cnc_gearbox_plate_6061.nc'
  },
  wing_fore_cf: {
    id: 'wing_fore_cf',
    name: '3K 碳板前翼脉 (R=164mm)',
    material: '3K 平纹碳纤维板 (0.5 mm)',
    stock_mm: [176, 56, 0.6],
    stock_color: 0x202724,
    tool: 'Ø0.8 mm 金刚石玉米铣刀 (水冷/吸尘)',
    spindle_rpm: 24000,
    feed_mm_min: 520,
    doc_mm: 0.50,
    est_time: '5m 18s',
    controller: 'LinuxCNC / UGS (GRBL 1.1)',
    nc_file: 'wing_fore_veins_cf.dxf'
  },
  wing_hind_cf: {
    id: 'wing_hind_cf',
    name: '3K 碳板后翼脉 (R=152mm)',
    material: '3K 平纹碳纤维板 (0.5 mm)',
    stock_mm: [164, 62, 0.6],
    stock_color: 0x202724,
    tool: 'Ø0.8 mm 金刚石玉米铣刀 (水冷/吸尘)',
    spindle_rpm: 24000,
    feed_mm_min: 520,
    doc_mm: 0.50,
    est_time: '5m 36s',
    controller: 'LinuxCNC / UGS (GRBL 1.1)',
    nc_file: 'wing_hind_veins_cf.dxf'
  }
};

// Reconciled Multi-Level BOM (21 items from bom_full.csv + FEA Iter1 reinforced T800S box spar -> 64.70g / 65.0g)
const FALLBACK_BOM = {
  reconciled_mass_g: 64.70,
  baseline_mass_g: 63.20,
  fea_wing_reinforce_delta_g: 1.50,
  mass_limit_g: 65.0,
  total_cost_usd: 221.40,
  items: [
    { level: '1.1', pn: 'OD07-STR-001', sub: '机体结构', desc: '胸部一体桁架主骨架 (thorax_frame.stl)', qty: 1, unit_g: 6.73, total_g: 6.73, mat: 'PA12-CF', proc: 'FDM 0.25mm / SLA', cat: '3dprint', cost: 4.20 },
    { level: '1.2', pn: 'OD07-STR-002', sub: '传动结构', desc: '四路二级对开齿轮箱壳体 (gearbox_housing.stl)', qty: 1, unit_g: 2.58, total_g: 2.58, mat: 'PA12-CF', proc: 'FDM 0.25mm / SLA', cat: '3dprint', cost: 2.40 },
    { level: '1.3', pn: 'OD07-STR-003', sub: '传动结构', desc: '4× 曲柄摇杆四连杆套件 (12件, 含7075 CNC选项)', qty: 1, unit_g: 1.01, total_g: 1.01, mat: 'SLA Tough / 7075-T6', proc: 'SLA 50μm / 3轴CNC', cat: 'cnc_laser', cost: 4.80 },
    { level: '1.4', pn: 'OD07-STR-004', sub: '尾翼配平', desc: '五节互锁配平腹尾 + 尾刺 (abdomen_segments.stl)', qty: 1, unit_g: 2.86, total_g: 2.86, mat: 'SLA Tough 2000', proc: 'SLA 50μm / FDM', cat: '3dprint', cost: 2.60 },
    { level: '1.5', pn: 'OD07-STR-005', sub: '翼根夹具', desc: '4× 翼根夹座 (2.75×2.60 空心盒梁槽)', qty: 1, unit_g: 1.46, total_g: 1.46, mat: 'PA12-CF', proc: 'FDM 0.25mm / SLA', cat: '3dprint', cost: 1.50 },
    { level: '2.1', pn: 'OD07-WNG-001', sub: '复材翼脉', desc: '前翼 0.5mm 3K 碳纤翼脉网 (R=164mm, Iter1强化)', qty: 2, unit_g: 1.45, total_g: 2.90, mat: '3K 碳纤维板 0.5mm', proc: 'UV激光 / CNC精铣', cat: 'cnc_laser', cost: 7.80 },
    { level: '2.2', pn: 'OD07-WNG-002', sub: '复材翼脉', desc: '后翼 0.5mm 3K 碳纤翼脉网 (R=152mm, Iter1强化)', qty: 2, unit_g: 1.51, total_g: 3.02, mat: '3K 碳纤维板 0.5mm', proc: 'UV激光 / CNC精铣', cat: 'cnc_laser', cost: 7.80 },
    { level: '2.3', pn: 'OD07-WNG-003', sub: '主承力梁', desc: 'T800S [0/±45] 卷管变截面空心盒梁 (根2.75×2.6mm)', qty: 4, unit_g: 0.605, total_g: 2.42, mat: 'T800S 碳纤预浸料', proc: '卷管固化 + 精切', cat: 'cnc_laser', cost: 6.20 },
    { level: '2.4', pn: 'OD07-WNG-004', sub: '超薄翼膜', desc: '前翼 12.5μm Kapton HN 聚酰亚胺翼膜 (+1.2mm 折边)', qty: 2, unit_g: 0.072, total_g: 0.144, mat: 'Kapton HN 12.5μm', proc: 'CO2/UV 激光裁切', cat: 'cnc_laser', cost: 1.80 },
    { level: '2.5', pn: 'OD07-WNG-005', sub: '超薄翼膜', desc: '后翼 12.5μm Kapton HN 聚酰亚胺翼膜 (+1.2mm 折边)', qty: 2, unit_g: 0.076, total_g: 0.152, mat: 'Kapton HN 12.5μm', proc: 'CO2/UV 激光裁切', cat: 'cnc_laser', cost: 1.80 },
    { level: '3.1', pn: 'OD07-PRP-001', sub: '动力推进', desc: '0802-14000KV 微型无刷外转子电机 (1.85g 级)', qty: 4, unit_g: 1.85, total_g: 7.40, mat: 'Cu / NdFeB / 7075', proc: '外购标准机电', cat: 'cots_mechatronics', cost: 35.60 },
    { level: '3.2', pn: 'OD07-PRP-002', sub: '齿轮减速', desc: '0.3M POM 二级直齿轮组 (10T/48T + 12T/36T, 14.4:1)', qty: 4, unit_g: 0.85, total_g: 3.40, mat: 'Acetal POM', proc: '精密微注塑', cat: 'cots_mechatronics', cost: 8.80 },
    { level: '3.3', pn: 'OD07-PRP-003', sub: '微型轴承', desc: 'MR42ZZ 防尘微型滚珠轴承 (Ø4×Ø2×2mm, ABEC-7)', qty: 16, unit_g: 0.11, total_g: 1.76, mat: '52100 轴承钢', proc: '外购标准件', cat: 'fasteners', cost: 10.40 },
    { level: '3.4', pn: 'OD07-PRP-004', sub: '销轴传动', desc: '淬硬连杆销 (12× Ø1.5×10mm) 与传动轴 (4× Ø2.0mm)', qty: 16, unit_g: 0.18, total_g: 2.88, mat: '304 不锈钢', proc: '无心磨削', cat: 'fasteners', cost: 5.60 },
    { level: '3.5', pn: 'OD07-ACT-001', sub: '尾舵作动', desc: '1.5g 微型数字配平舵机 (腹尾俯仰/偏航)', qty: 2, unit_g: 1.50, total_g: 3.00, mat: '空心杯 / 尼龙齿', proc: '外购标准机电', cat: 'cots_mechatronics', cost: 13.00 },
    { level: '4.1', pn: 'OD07-AVN-001', sub: '飞控航电', desc: 'AIO 飞控 (STM32H743 + 4合1 12A ESC + ELRS + IMU)', qty: 1, unit_g: 4.80, total_g: 4.80, mat: 'FR4 / 硅基 SMD', proc: '外购 Whoop AIO', cat: 'cots_mechatronics', cost: 58.00 },
    { level: '4.2', pn: 'OD07-AVN-002', sub: '视觉传感', desc: '微型复眼光流传感模块 + 吸塑轻质头罩', qty: 1, unit_g: 2.50, total_g: 2.50, mat: 'CMOS / PETG', proc: '外购 + 热吸塑', cat: 'cots_mechatronics', cost: 18.50 },
    { level: '4.3', pn: 'OD07-PWR-001', sub: '动力电池', desc: '2S 7.4V 160mAh 45C 航模锂电池 (含 BT3.0 线)', qty: 1, unit_g: 10.20, total_g: 10.20, mat: 'LiPo 软包电芯', proc: '外购标准电芯', cat: 'cots_mechatronics', cost: 9.50 },
    { level: '5.1', pn: 'OD07-HDW-001', sub: '紧固五金', desc: 'M1.4 钛合金内六角螺钉与防松微螺母套装', qty: 24, unit_g: 0.045, total_g: 1.08, mat: 'Ti-6Al-4V Gr5', proc: 'CNC 滚丝', cat: 'fasteners', cost: 10.80 },
    { level: '5.2', pn: 'OD07-HDW-002', sub: '线束接插', desc: '28AWG 超柔硅胶线束 + Micro JST-SH 接插件', qty: 1, unit_g: 1.80, total_g: 1.80, mat: '镀锡铜 / 硅胶', proc: '手工压接', cat: 'cots_mechatronics', cost: 3.50 },
    { level: '5.3', pn: 'OD07-HDW-003', sub: '挠性件胶粘', desc: '0.2mm 弹簧钢俯仰挠片、Dyneema 线与 3M 9471LE 胶膜', qty: 1, unit_g: 2.60, total_g: 2.60, mat: '301SS / UHMWPE / 3M', proc: '蚀刻 + 夹具胶接', cat: 'fasteners', cost: 7.60 }
  ]
};

// Build crisp 220x220 mm heated PEI build plate canvas texture
function createBuildPlateTexture() {
  const cvs = document.createElement('canvas');
  cvs.width = cvs.height = 1024;
  const ctx = cvs.getContext('2d');
  ctx.fillStyle = '#19221e';
  ctx.fillRect(0, 0, 1024, 1024);

  // Subtle PEI micro texture
  const grad = ctx.createRadialGradient(512, 512, 80, 512, 512, 620);
  grad.addColorStop(0, 'rgba(20, 184, 114, 0.08)');
  grad.addColorStop(1, 'rgba(0, 0, 0, 0.25)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1024, 1024);

  const pxPerMm = 1024 / 220;
  // 10mm minor grid
  ctx.strokeStyle = 'rgba(130, 230, 185, 0.14)';
  ctx.lineWidth = 1;
  for (let mm = 0; mm <= 220; mm += 10) {
    const p = mm * pxPerMm;
    ctx.beginPath(); ctx.moveTo(p, 0); ctx.lineTo(p, 1024); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, p); ctx.lineTo(1024, p); ctx.stroke();
  }
  // 50mm major grid
  ctx.strokeStyle = 'rgba(0, 224, 140, 0.34)';
  ctx.lineWidth = 2;
  for (let mm = 0; mm <= 220; mm += 50) {
    const p = mm * pxPerMm;
    ctx.beginPath(); ctx.moveTo(p, 0); ctx.lineTo(p, 1024); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, p); ctx.lineTo(1024, p); ctx.stroke();
  }

  // Bed border & origin labels
  ctx.strokeStyle = '#10b96e';
  ctx.lineWidth = 6;
  ctx.strokeRect(4, 4, 1016, 1016);
  ctx.fillStyle = 'rgba(170, 245, 210, 0.82)';
  ctx.font = '700 22px Inter, sans-serif';
  ctx.fillText('ODONATA 07 · PA12-CF BUILD PLATE · 220 × 220 mm', 26, 40);
  ctx.font = '600 18px Inter, sans-serif';
  ctx.fillStyle = 'rgba(150, 225, 190, 0.65)';
  ctx.fillText('X: 0 → 220 mm', 26, 998);
  ctx.fillText('PrusaSlicer 2.7.2 · 0.12mm · 544 Layers', 630, 998);

  const tex = new T.CanvasTexture(cvs);
  tex.anisotropy = 4;
  return tex;
}

// Generate procedural authentic 3D layer segments for a part footprint at height zMm
function appendPartLayerSegments(outArr, part, zMm, layerIdx) {
  const { x0, y0, w, d, h, shape } = part;
  if (zMm > h) return;
  const fracZ = zMm / Math.max(0.1, h);
  const cx = x0 + w * 0.5;
  const cy = y0 + d * 0.5;

  const pushLoop = (pts) => {
    for (let i = 0; i < pts.length; i++) {
      const a = pts[i];
      const b = pts[(i + 1) % pts.length];
      outArr.push(a[0], a[1], zMm, b[0], b[1], zMm);
    }
  };

  if (shape === 'truss') {
    // Tapered hexagonal monocoque truss frame rising to 66mm
    const scale = 1.0 - 0.34 * Math.pow(fracZ, 1.3);
    const hw = w * 0.48 * scale;
    const hd = d * 0.48 * scale;
    const pts = [
      [cx - hw, cy - hd * 0.65], [cx - hw * 0.45, cy - hd], [cx + hw * 0.45, cy - hd],
      [cx + hw, cy - hd * 0.65], [cx + hw, cy + hd * 0.65], [cx + hw * 0.45, cy + hd],
      [cx - hw * 0.45, cy + hd], [cx - hw, cy + hd * 0.65]
    ];
    pushLoop(pts);
    // Inner shell wall + periodic gyroid infill rib
    const inner = pts.map(([px, py]) => [cx + (px - cx) * 0.72, cy + (py - cy) * 0.72]);
    pushLoop(inner);
    if (layerIdx % 2 === 0) {
      const phase = (layerIdx % 8) * 0.22 - 0.7;
      outArr.push(cx - hw * 0.68, cy + hd * phase * 0.5, zMm, cx + hw * 0.68, cy - hd * phase * 0.5, zMm);
    }
  } else if (shape === 'gearbox') {
    // Dual clamshell halves with 4 circular bearing pockets
    const hw = w * 0.48, hd = d * 0.46;
    pushLoop([[cx - hw, cy - hd], [cx + hw, cy - hd], [cx + hw, cy + hd], [cx - hw, cy + hd]]);
    pushLoop([[cx - hw + 2.2, cy - hd + 2.2], [cx + hw - 2.2, cy - hd + 2.2], [cx + hw - 2.2, cy + hd - 2.2], [cx - hw + 2.2, cy + hd - 2.2]]);
    for (let k = 0; k < 4; k++) {
      const bx = x0 + 10 + k * 16.5;
      const r = 3.2;
      const segs = 10;
      const ringPts = [];
      for (let i = 0; i < segs; i++) {
        const a = (i / segs) * TAU;
        ringPts.push([bx + Math.cos(a) * r, cy + Math.sin(a) * r]);
      }
      pushLoop(ringPts);
    }
  } else if (shape === 'clamps') {
    // 4x Wing root clamps in 2x2 grid
    for (let ix = 0; ix < 2; ix++) {
      for (let iy = 0; iy < 2; iy++) {
        const bx = x0 + 8 + ix * 16;
        const by = y0 + 5.5 + iy * 11;
        pushLoop([[bx - 6, by - 4], [bx + 6, by - 4], [bx + 6, by + 4], [bx - 6, by + 4]]);
      }
    }
  } else if (shape === 'links') {
    // 12x Crank-rocker linkages laid flat
    for (let row = 0; row < 3; row++) {
      for (let col = 0; col < 4; col++) {
        const lx = x0 + 10 + col * 20;
        const ly = y0 + 5.2 + row * 10;
        pushLoop([[lx - 7.5, ly - 2.4], [lx + 7.5, ly - 2.4], [lx + 7.5, ly + 2.4], [lx - 7.5, ly + 2.4]]);
      }
    }
  } else {
    // 5 interlocking tapered abdomen cylinders + stinger
    for (let k = 0; k < 5; k++) {
      const rx = 6.2 - k * 0.72;
      const maxH = 17.5 - k * 1.8;
      if (zMm > maxH) continue;
      const sx = x0 + 11 + k * 15.2;
      const sy = cy + (k % 2 === 0 ? -9 : 9);
      const pts = [];
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * TAU;
        pts.push([sx + Math.cos(a) * rx, sy + Math.sin(a) * rx]);
      }
      pushLoop(pts);
    }
  }
}

// Generate authentic 3-axis CNC G0/G1 segments (in mm centered on stock) for any of the 4 parts
function generateProceduralCncPath(partKey) {
  const part = FALLBACK_CNC_PARTS[partKey] || FALLBACK_CNC_PARTS.crank_7075;
  const [sx, sy, sz] = part.stock_mm;
  const zSafe = sz + 6.0;
  const segs = []; // { g0: bool, p0: [x,y,z], p1: [x,y,z] }

  let cur = [-sx * 0.45, -sy * 0.42, zSafe];
  const moveTo = (x, y, z, g0 = false) => {
    segs.push({ g0, p0: [...cur], p1: [x, y, z] });
    cur = [x, y, z];
  };

  if (partKey === 'crank_7075') {
    // 4 sets of crank + coupler + rocker contours + helical bore interpolation (2 depth passes)
    for (const zPass of [sz - 0.9, 0.15]) {
      for (let row = 0; row < 2; row++) {
        for (let col = 0; col < 4; col++) {
          const cx = -33 + col * 22;
          const cy = -10.5 + row * 21;
          const len = 7.6;
          const rad = 3.2;
          // Rapid over bore 1 & helical plunge
          moveTo(cx - len, cy, zSafe, true);
          moveTo(cx - len, cy, zPass, false);
          for (let a = 0; a <= 10; a++) {
            const th = (a / 10) * TAU;
            moveTo(cx - len + Math.cos(th) * 0.9, cy + Math.sin(th) * 0.9, zPass, false);
          }
          // Outer dogbone link contour
          moveTo(cx - len, cy + rad, zSafe, true);
          moveTo(cx - len, cy + rad, zPass, false);
          moveTo(cx + len, cy + rad * 0.85, zPass, false);
          for (let a = 0; a <= 8; a++) {
            const th = PI * 0.5 - (a / 8) * PI;
            moveTo(cx + len + Math.cos(th) * rad * 0.85, cy + Math.sin(th) * rad * 0.85, zPass, false);
          }
          moveTo(cx - len, cy - rad, zPass, false);
          for (let a = 0; a <= 8; a++) {
            const th = -PI * 0.5 - (a / 8) * PI;
            moveTo(cx - len + Math.cos(th) * rad, cy + Math.sin(th) * rad, zPass, false);
          }
          moveTo(cur[0], cur[1], zSafe, true);
        }
      }
    }
  } else if (partKey === 'gearbox_6061') {
    // 4x MR42ZZ Ø4mm bearing pockets + outer plate profile
    const centers = [[-26, -6], [-10, 6], [10, -6], [26, 6], [-26, 7], [26, -7]];
    for (const zPass of [sz - 1.4, 0.25]) {
      for (const [bx, by] of centers) {
        moveTo(bx, by, zSafe, true);
        moveTo(bx, by, zPass, false);
        for (const r of [1.1, 2.0]) {
          for (let k = 0; k <= 14; k++) {
            const th = (k / 14) * TAU;
            moveTo(bx + Math.cos(th) * r, by + Math.sin(th) * r, zPass, false);
          }
        }
        moveTo(bx, by, zSafe, true);
      }
      // Perimeter chamfered rectangle
      const hw = 36, hd = 13.5;
      moveTo(-hw, -hd, zSafe, true);
      moveTo(-hw, -hd, zPass, false);
      moveTo(hw, -hd, zPass, false);
      moveTo(hw, hd, zPass, false);
      moveTo(-hw, hd, zPass, false);
      moveTo(-hw, -hd, zPass, false);
      moveTo(-hw, -hd, zSafe, true);
    }
  } else {
    // 3K CF Forewing / Hindwing lattice pockets + outer airfoil planform cutout
    const isFore = partKey === 'wing_fore_cf';
    const span = isFore ? 162 : 150;
    const chordMax = isFore ? 38 : 44;
    const xStart = -span * 0.48;
    const zPass = 0.05;

    // 7 internal weight-relief vein pockets
    for (let i = 0; i < 7; i++) {
      const f0 = 0.08 + i * 0.122;
      const f1 = f0 + 0.095;
      const px0 = xStart + f0 * span;
      const px1 = xStart + f1 * span;
      const env0 = Math.sin(Math.pow(f0, 0.65) * PI) * chordMax * 0.42;
      const env1 = Math.sin(Math.pow(f1, 0.65) * PI) * chordMax * 0.42;
      moveTo(px0, -env0 * 0.6, zSafe, true);
      moveTo(px0, -env0 * 0.6, zPass, false);
      moveTo(px1, -env1 * 0.6, zPass, false);
      moveTo(px1, env1 * 0.72, zPass, false);
      moveTo(px0, env0 * 0.72, zPass, false);
      moveTo(px0, -env0 * 0.6, zPass, false);
      moveTo(px0, -env0 * 0.6, zSafe, true);
    }
    // Outer dragonfly wing perimeter pass
    const N = 36;
    const pts = [];
    for (let i = 0; i <= N; i++) {
      const f = i / N;
      const x = xStart + f * span;
      const yLead = chordMax * 0.44 * (0.35 + 0.65 * Math.sin(Math.pow(f, 0.55) * PI));
      pts.push([x, yLead]);
    }
    for (let i = N; i >= 0; i--) {
      const f = i / N;
      const x = xStart + f * span;
      const yTrail = -chordMax * 0.46 * Math.sin(Math.pow(f, 0.72) * PI);
      pts.push([x, yTrail]);
    }
    moveTo(pts[0][0], pts[0][1], zSafe, true);
    moveTo(pts[0][0], pts[0][1], zPass, false);
    for (let i = 1; i < pts.length; i++) {
      moveTo(pts[i][0], pts[i][1], zPass, false);
    }
    moveTo(pts[0][0], pts[0][1], zSafe, true);
  }
  return segs;
}

export class MfgCenterEngine {
  constructor(scene, floorY = -3.75) {
    this.scene = scene;
    this.floorY = floorY;

    this.slicerMeta = JSON.parse(JSON.stringify(FALLBACK_SLICER_META));
    this.slicerExternalLayers = null;
    this.slicerCurrentLayer = 272;
    this.slicerPlaying = false;
    this.slicerAccum = 0;

    this.cncParts = JSON.parse(JSON.stringify(FALLBACK_CNC_PARTS));
    this.cncExternalPaths = {};
    this.cncActivePart = 'crank_7075';
    this.cncProgress = 0.62;
    this.cncPlaying = true;

    this.bomData = JSON.parse(JSON.stringify(FALLBACK_BOM));
    this.loadedFlags = { slicer: false, cnc: false, bom: false };

    this.slicerGroup = this._buildSlicerScene();
    this.cncGroup = this._buildCncScene();
    this.slicerGroup.visible = false;
    this.cncGroup.visible = false;
    this.scene.add(this.slicerGroup, this.cncGroup);

    this._rebuildSlicerGeometry();
    this._rebuildCncGeometry();
  }

  // Load real JSON previews from ./data/ when generated by Lane A
  async loadDataBundles() {
    const fetchJson = async (url) => {
      try {
        const res = await fetch(url, { cache: 'no-store' });
        return res.ok ? await res.json() : null;
      } catch (_) { return null; }
    };

    const [sl, cam, bom] = await Promise.all([
      fetchJson('./data/slicer_preview.json?v=20261226'),
      fetchJson('./data/cam_toolpaths.json?v=20261226'),
      fetchJson('./data/bom_table.json?v=20261226')
    ]);

    if (sl && typeof sl === 'object') {
      this.loadedFlags.slicer = true;
      const m = sl.metrics || sl;
      if (m.layer_count) this.slicerMeta.layer_count = Number(m.layer_count);
      if (m.filament_used_g) this.slicerMeta.filament_used_g = Number(m.filament_used_g);
      if (m.estimated_print_time || m.estimated_print_time_normal) {
        this.slicerMeta.estimated_print_time = m.estimated_print_time || m.estimated_print_time_normal;
      }
      if (Array.isArray(sl.layers) && sl.layers.length >= 10) {
        this.slicerExternalLayers = sl.layers;
        this._rebuildSlicerGeometry();
      }
    }

    if (cam && typeof cam === 'object') {
      this.loadedFlags.cnc = true;
      const aliasMap = {
        crank_7075: ['crank_7075', 'crank_rocker_7075'],
        gearbox_6061: ['gearbox_6061', 'gearbox_carrier_6061'],
        fore_cf: ['fore_cf', 'forewing_veins_cf'],
        hind_cf: ['hind_cf', 'hindwing_veins_cf']
      };
      const partsMap = cam.parts || cam.programs || cam;
      const partsArr = Array.isArray(partsMap) ? partsMap : Object.values(partsMap || {});
      for (const key of Object.keys(this.cncParts)) {
        const aliases = aliasMap[key] || [key];
        const ext = aliases.map(a => (!Array.isArray(partsMap) ? partsMap[a] : null)).find(Boolean)
          || partsArr.find(p => p && aliases.includes(p.id || p.part));
        if (ext && Array.isArray(ext.segments) && ext.segments.length >= 4) {
          if (Array.isArray(ext.stock_mm) && ext.stock_mm.length === 3) this.cncParts[key].stock_mm = ext.stock_mm;
          const [sx, sy, sz] = this.cncParts[key].stock_mm;
          this.cncExternalPaths[key] = ext.segments.map(seg => {
            if (Array.isArray(seg) && seg.length >= 7) {
              return {
                p0: [seg[0] - sx * 0.5, seg[1] - sy * 0.5, Math.max(0, seg[2] + sz)],
                p1: [seg[3] - sx * 0.5, seg[4] - sy * 0.5, Math.max(0, seg[5] + sz)],
                g0: seg[6] === 0
              };
            }
            return seg;
          });
          if (ext.rpm || ext.spindle_rpm) this.cncParts[key].spindle_rpm = ext.rpm || ext.spindle_rpm;
          if (ext.feed_mm_min) this.cncParts[key].feed_mm_min = ext.feed_mm_min;
          if (ext.est_time_min) this.cncParts[key].est_time = `${Math.floor(ext.est_time_min)}m ${Math.round((ext.est_time_min % 1) * 60)}s`;
        }
      }
      this._rebuildCncGeometry();
    }

    if (bom && typeof bom === 'object') {
      this.loadedFlags.bom = true;
      if (typeof bom.reconciled_mass_g === 'number') this.bomData.reconciled_mass_g = bom.reconciled_mass_g;
      if (Array.isArray(bom.items) && bom.items.length >= 5) {
        this.bomData.items = bom.items.map(it => ({
          level: it.level ?? it.Level ?? '',
          pn: it.pn ?? it.part_number ?? it.Part_Number ?? '',
          sub: it.sub ?? it.subsystem ?? it.Subsystem ?? '',
          desc: it.desc ?? it.description ?? it.Description ?? '',
          qty: Number(it.qty ?? it.Qty ?? 1),
          unit_g: Number(it.unit_g ?? it.unit_mass_g ?? it.Unit_Mass_g ?? 0),
          total_g: Number(it.total_g ?? it.total_mass_g ?? it.Total_Mass_g ?? 0),
          mat: it.mat ?? it.material ?? it.Material ?? '',
          proc: it.proc ?? it.process ?? it.Process ?? '',
          cat: it.cat ?? this._inferBomCat(it.proc ?? it.process ?? it.Process ?? ''),
          cost: Number(it.cost ?? it.ext_cost_usd ?? it.Ext_Cost_USD ?? 0)
        }));
      }
    }
    return this.loadedFlags;
  }

  _inferBomCat(proc) {
    const p = String(proc).toLowerCase();
    if (/fdm|sla|print|3d/.test(p)) return '3dprint';
    if (/cnc|laser|pultrusion|route/.test(p)) return 'cnc_laser';
    if (/screw|pin|bearing|ground|thread|fasten|etch|bond/.test(p)) return 'fasteners';
    return 'cots_mechatronics';
  }

  // ---------------- 1. 3D Slicer Build Plate Scene (220x220mm) ----------------
  _buildSlicerScene() {
    const g = new T.Group();
    g.name = 'Mfg_Slicer_Scene';

    // 1 scene unit = 16 mm -> 220 mm bed = 13.75 units square
    this.mmToSlicer = 1 / 16.0;
    const bedSize = 220 * this.mmToSlicer;

    // Aluminum heated bed base + PEI top surface
    const plateBase = new T.Mesh(
      new T.BoxGeometry(bedSize + 0.45, 0.24, bedSize + 0.45),
      new T.MeshStandardMaterial({ color: 0x26312d, metalness: 0.72, roughness: 0.34 })
    );
    plateBase.position.set(0, this.floorY + 0.14, 0);
    g.add(plateBase);

    const peiTop = new T.Mesh(
      new T.PlaneGeometry(bedSize, bedSize),
      new T.MeshStandardMaterial({ map: createBuildPlateTexture(), roughness: 0.48, metalness: 0.18 })
    );
    peiTop.rotation.x = -PI / 2;
    peiTop.position.set(0, this.floorY + 0.27, 0);
    g.add(peiTop);

    // Subtle build volume wireframe cage (220 x 220 x 80 mm preview zone)
    const cageH = 72 * this.mmToSlicer;
    const cageGeo = new T.EdgesGeometry(new T.BoxGeometry(bedSize, cageH, bedSize));
    const cage = new T.LineSegments(cageGeo, new T.LineBasicMaterial({ color: 0x0a9359, transparent: true, opacity: 0.22 }));
    cage.position.set(0, this.floorY + 0.27 + cageH * 0.5, 0);
    g.add(cage);

    // Printed body toolpath lines (PA12-CF layers 1..N-1)
    this.slicerBodyGeo = new T.BufferGeometry();
    this.slicerBodyLines = new T.LineSegments(
      this.slicerBodyGeo,
      new T.LineBasicMaterial({ color: 0x3f5e52, transparent: true, opacity: 0.86 })
    );
    g.add(this.slicerBodyLines);

    // Active printing top layer highlight (bright extrusion orange-emerald)
    this.slicerTopGeo = new T.BufferGeometry();
    this.slicerTopLines = new T.LineSegments(
      this.slicerTopGeo,
      new T.LineBasicMaterial({ color: 0xff7b24, transparent: true, opacity: 0.98 })
    );
    g.add(this.slicerTopLines);

    // 3D Brass 0.25mm Hotend Nozzle & Extruder Carriage
    const nozzle = new T.Group();
    const tip = new T.Mesh(
      new T.ConeGeometry(0.14, 0.34, 14),
      new T.MeshStandardMaterial({ color: 0xd49c3d, metalness: 0.9, roughness: 0.22 })
    );
    tip.rotation.x = PI;
    tip.position.y = 0.17;
    const block = new T.Mesh(
      new T.BoxGeometry(0.55, 0.32, 0.45),
      new T.MeshStandardMaterial({ color: 0x8f9ba8, metalness: 0.85, roughness: 0.28 })
    );
    block.position.y = 0.48;
    const sink = new T.Mesh(
      new T.CylinderGeometry(0.22, 0.22, 0.65, 16),
      new T.MeshStandardMaterial({ color: 0x0a9359, metalness: 0.65, roughness: 0.3 })
    );
    sink.position.y = 0.95;
    nozzle.add(tip, block, sink);
    nozzle.position.set(0, this.floorY + 0.28, 0);
    g.add(nozzle);
    this.slicerNozzle = nozzle;

    return g;
  }

  _rebuildSlicerGeometry() {
    const s = this.mmToSlicer;
    const bedY = this.floorY + 0.28;
    const totalLayers = this.slicerMeta.layer_count || 544;
    const layerH = this.slicerMeta.layer_height_mm || 0.12;

    // Sample up to 136 representative height slices (1 slice per 4 layers) for crisp 60fps rendering
    const step = Math.max(1, Math.round(totalLayers / 136));
    const verts = [];
    this.slicerLayerOffsets = []; // { layer, startVert, countVert, zWorld, lastPt }

    if (this.slicerExternalLayers && this.slicerExternalLayers.length > 0) {
      for (const lObj of this.slicerExternalLayers) {
        const startVert = verts.length / 3;
        const layerIdx = Number(lObj.layer ?? lObj.index ?? 1);
        const zMm = Number(lObj.z_mm ?? (layerIdx * layerH));
        const segs = lObj.segments || lObj.paths || [];
        let lastPt = [0, bedY + zMm * s, 0];
        const y = bedY + zMm * s;
        for (const seg of segs) {
          if (Array.isArray(seg) && seg.length >= 4 && typeof seg[0] === 'number') {
            const x0 = (seg[0] - 110) * s, z0 = (seg[1] - 110) * s;
            const x1 = (seg[2] - 110) * s, z1 = (seg[3] - 110) * s;
            verts.push(x0, y, z0, x1, y, z1);
            lastPt = [x1, y, z1];
          } else if (Array.isArray(seg) && seg.length >= 2 && Array.isArray(seg[0])) {
            for (let pi = 0; pi < seg.length - 1; pi++) {
              const p0 = seg[pi], p1 = seg[pi + 1];
              const x0 = (p0[0] - 110) * s, z0 = (p0[1] - 110) * s;
              const x1 = (p1[0] - 110) * s, z1 = (p1[1] - 110) * s;
              verts.push(x0, y, z0, x1, y, z1);
              lastPt = [x1, y, z1];
            }
          }
        }
        const countVert = (verts.length / 3) - startVert;
        if (countVert > 0) {
          this.slicerLayerOffsets.push({ layer: layerIdx, startVert, countVert, zWorld: y, lastPt });
        }
      }
    } else {
      for (let L = 1; L <= totalLayers; L += step) {
        const startVert = verts.length / 3;
        const zMm = L * layerH;
        const raw = [];
        for (const part of this.slicerMeta.parts) {
          appendPartLayerSegments(raw, part, zMm, L);
        }
        let lastPt = [0, bedY + zMm * s, 0];
        for (let i = 0; i < raw.length; i += 6) {
          const x0 = (raw[i] - 110) * s;
          const z0 = (raw[i + 1] - 110) * s;
          const y0 = bedY + raw[i + 2] * s;
          const x1 = (raw[i + 3] - 110) * s;
          const z1 = (raw[i + 4] - 110) * s;
          const y1 = bedY + raw[i + 5] * s;
          verts.push(x0, y0, z0, x1, y1, z1);
          lastPt = [x1, y1, z1];
        }
        const countVert = (verts.length / 3) - startVert;
        if (countVert > 0) {
          this.slicerLayerOffsets.push({ layer: L, startVert, countVert, zWorld: bedY + zMm * s, lastPt });
        }
      }
    }

    this.slicerVertsFloat = new Float32Array(verts);
    this.slicerBodyGeo.setAttribute('position', new T.BufferAttribute(this.slicerVertsFloat, 3));
    this.setSlicerLayer(this.slicerCurrentLayer);
  }

  setSlicerLayer(layerNum) {
    const maxL = this.slicerMeta.layer_count || 544;
    this.slicerCurrentLayer = clamp(Math.round(Number(layerNum) || 1), 1, maxL);

    let activeEntry = this.slicerLayerOffsets[0];
    let bodyVertCount = 0;
    for (const entry of this.slicerLayerOffsets) {
      if (entry.layer <= this.slicerCurrentLayer) {
        activeEntry = entry;
        bodyVertCount = entry.startVert;
      } else {
        break;
      }
    }
    this.slicerBodyGeo.setDrawRange(0, bodyVertCount);
    if (activeEntry && this.slicerVertsFloat) {
      const sub = this.slicerVertsFloat.subarray(activeEntry.startVert * 3, (activeEntry.startVert + activeEntry.countVert) * 3);
      this.slicerTopGeo.setAttribute('position', new T.BufferAttribute(new Float32Array(sub), 3));
      this.slicerNozzle.position.set(...activeEntry.lastPt);
    }
    return this.slicerCurrentLayer;
  }

  // ---------------- 2. 3-Axis CNC Toolpath Simulation Scene ----------------
  _buildCncScene() {
    const g = new T.Group();
    g.name = 'Mfg_CNC_Scene';

    // Machining fixture table
    const table = new T.Mesh(
      new T.BoxGeometry(15.2, 0.34, 9.6),
      new T.MeshStandardMaterial({ color: 0x262e2b, metalness: 0.78, roughness: 0.36 })
    );
    table.position.set(0, this.floorY + 0.19, 0);
    g.add(table);

    // T-slot rails
    const slotMat = new T.MeshStandardMaterial({ color: 0x131917, metalness: 0.6, roughness: 0.5 });
    for (const tz of [-3.4, -1.7, 0, 1.7, 3.4]) {
      const rail = new T.Mesh(new T.BoxGeometry(14.8, 0.04, 0.22), slotMat);
      rail.position.set(0, this.floorY + 0.37, tz);
      g.add(rail);
    }

    // Dynamic stock blank mesh
    this.cncStockMesh = new T.Mesh(
      new T.BoxGeometry(1, 1, 1),
      new T.MeshStandardMaterial({ color: 0xbac4cf, metalness: 0.82, roughness: 0.28 })
    );
    g.add(this.cncStockMesh);

    // 4 Corner aluminum fixture toe clamps
    const clampMat = new T.MeshStandardMaterial({ color: 0x0a9359, metalness: 0.55, roughness: 0.32 });
    this.cncClamps = [];
    for (let i = 0; i < 4; i++) {
      const c = new T.Mesh(new T.BoxGeometry(0.9, 0.26, 0.48), clampMat);
      g.add(c);
      this.cncClamps.push(c);
    }

    // G0 Rapid trajectory (dashed cyan)
    this.cncG0Geo = new T.BufferGeometry();
    this.cncG0Lines = new T.LineSegments(
      this.cncG0Geo,
      new T.LineDashedMaterial({ color: 0x18b8ff, dashSize: 0.18, gapSize: 0.12, transparent: true, opacity: 0.72 })
    );
    g.add(this.cncG0Lines);

    // G1 Remaining cut path (emerald)
    this.cncG1RemGeo = new T.BufferGeometry();
    this.cncG1RemLines = new T.LineSegments(
      this.cncG1RemGeo,
      new T.LineBasicMaterial({ color: 0x0fd488, transparent: true, opacity: 0.42 })
    );
    g.add(this.cncG1RemLines);

    // G1 Completed cut path (glowing orange)
    this.cncG1DoneGeo = new T.BufferGeometry();
    this.cncG1DoneLines = new T.LineSegments(
      this.cncG1DoneGeo,
      new T.LineBasicMaterial({ color: 0xff7b24, transparent: true, opacity: 0.98 })
    );
    g.add(this.cncG1DoneLines);

    // Animated spinning 3D Carbide Endmill + ER11 Spindle Collet
    const spindle = new T.Group();
    const flute = new T.Mesh(
      new T.CylinderGeometry(0.065, 0.065, 0.95, 12),
      new T.MeshStandardMaterial({ color: 0xe6c86e, metalness: 0.95, roughness: 0.16 })
    );
    flute.position.y = 0.475;
    // Spiral visual flutes
    const spiral = new T.Mesh(
      new T.BoxGeometry(0.15, 0.75, 0.04),
      new T.MeshStandardMaterial({ color: 0x353b40, metalness: 0.8, roughness: 0.3 })
    );
    spiral.position.y = 0.45;
    const collet = new T.Mesh(
      new T.CylinderGeometry(0.32, 0.18, 0.55, 16),
      new T.MeshStandardMaterial({ color: 0x3b444c, metalness: 0.85, roughness: 0.24 })
    );
    collet.position.y = 1.22;
    const body = new T.Mesh(
      new T.CylinderGeometry(0.48, 0.46, 1.35, 20),
      new T.MeshStandardMaterial({ color: 0xd9e1e6, metalness: 0.88, roughness: 0.2 })
    );
    body.position.y = 2.15;
    const jadeBand = new T.Mesh(
      new T.TorusGeometry(0.49, 0.04, 10, 24),
      new T.MeshBasicMaterial({ color: 0x00d98b })
    );
    jadeBand.rotation.x = PI / 2;
    jadeBand.position.y = 1.65;
    spindle.add(flute, spiral, collet, body, jadeBand);
    g.add(spindle);
    this.cncSpindle = spindle;
    this.cncFlute = spiral;

    return g;
  }

  _rebuildCncGeometry() {
    const part = this.cncParts[this.cncActivePart] || this.cncParts.crank_7075;
    const [sx, sy, sz] = part.stock_mm;
    // Scale cleanly to ~11.5 scene units wide for dramatic readability
    const scale = 11.2 / Math.max(sx, sy * 1.6);
    const zScale = Math.max(scale, 0.14); // Keep thin 0.5mm CF sheet visually legible
    const baseY = this.floorY + 0.40;

    const wS = sx * scale;
    const dS = sy * scale;
    const hS = Math.max(0.18, sz * zScale);
    this.cncStockMesh.scale.set(wS, hS, dS);
    this.cncStockMesh.position.set(0, baseY + hS * 0.5, 0);
    this.cncStockMesh.material.color.setHex(part.stock_color ?? 0xbac4cf);
    this.cncStockMesh.material.metalness = part.stock_color === 0x202724 ? 0.35 : 0.82;

    const cOffsets = [
      [-wS * 0.46, -dS * 0.52], [wS * 0.46, -dS * 0.52],
      [-wS * 0.46,  dS * 0.52], [wS * 0.46,  dS * 0.52]
    ];
    this.cncClamps.forEach((c, i) => {
      c.position.set(cOffsets[i][0], baseY + hS + 0.12, cOffsets[i][1]);
    });

    const rawSegs = this.cncExternalPaths[this.cncActivePart] || generateProceduralCncPath(this.cncActivePart);
    const g0Verts = [];
    const g1Verts = [];
    this.cncTimeline = []; // All segments mapped to world coords

    for (const seg of rawSegs) {
      const p0 = [seg.p0[0] * scale, baseY + seg.p0[2] * zScale, -seg.p0[1] * scale];
      const p1 = [seg.p1[0] * scale, baseY + seg.p1[2] * zScale, -seg.p1[1] * scale];
      const isG0 = !!seg.g0;
      if (isG0) g0Verts.push(...p0, ...p1);
      else g1Verts.push(...p0, ...p1);
      this.cncTimeline.push({ g0: isG0, p0, p1, g1EndVert: g1Verts.length / 3 });
    }

    this.cncG0Geo.setAttribute('position', new T.Float32BufferAttribute(g0Verts, 3));
    this.cncG0Lines.computeLineDistances();

    const g1Float = new Float32Array(g1Verts);
    this.cncG1RemGeo.setAttribute('position', new T.BufferAttribute(g1Float, 3));
    this.cncG1DoneGeo.setAttribute('position', new T.BufferAttribute(new Float32Array(g1Float), 3));
    this.cncTotalG1Verts = g1Float.length / 3;
    this.setCncProgress(this.cncProgress);
  }

  setCncPart(partKey) {
    if (!this.cncParts[partKey]) return this.cncActivePart;
    this.cncActivePart = partKey;
    this.cncProgress = 0.74;
    this._rebuildCncGeometry();
    return this.cncActivePart;
  }

  setCncProgress(p) {
    this.cncProgress = clamp(Number(p) || 0, 0, 1);
    const tl = this.cncTimeline;
    if (!tl || tl.length === 0) return;

    const idxFloat = this.cncProgress * (tl.length - 1);
    const idx = Math.floor(idxFloat);
    const frac = idxFloat - idx;
    const seg = tl[idx];

    const tx = seg.p0[0] + (seg.p1[0] - seg.p0[0]) * frac;
    const ty = seg.p0[1] + (seg.p1[1] - seg.p0[1]) * frac;
    const tz = seg.p0[2] + (seg.p1[2] - seg.p0[2]) * frac;
    this.cncSpindle.position.set(tx, ty, tz);

    this.cncG1DoneGeo.setDrawRange(0, seg.g1EndVert);
  }

  setActiveSubView(mfgView) {
    this.slicerGroup.visible = mfgView === 'slicer';
    this.cncGroup.visible = mfgView === 'cnc';
  }

  // Called every render frame when Module D is active
  tick(dt, mfgView) {
    if (mfgView === 'slicer' && this.slicerPlaying) {
      this.slicerAccum += dt * 42; // ~42 layers/sec smooth build animation
      if (this.slicerAccum >= 1) {
        const step = Math.floor(this.slicerAccum);
        this.slicerAccum -= step;
        const maxL = this.slicerMeta.layer_count || 544;
        const nextL = this.slicerCurrentLayer + step;
        this.setSlicerLayer(nextL > maxL ? 1 : nextL);
        return { slicerLayerChanged: true, layer: this.slicerCurrentLayer };
      }
    }
    if (mfgView === 'cnc') {
      this.cncFlute.rotation.y += dt * (this.cncPlaying ? 36 : 4);
      if (this.cncPlaying) {
        let nextP = this.cncProgress + dt * 0.085;
        if (nextP > 1) nextP = 0;
        this.setCncProgress(nextP);
        return { cncProgressChanged: true, progress: this.cncProgress };
      }
    }
    return null;
  }

  filterBom(category = 'all', query = '') {
    const q = String(query || '').trim().toLowerCase();
    return this.bomData.items.filter(it => {
      if (category && category !== 'all' && it.cat !== category) return false;
      if (!q) return true;
      return `${it.pn} ${it.sub} ${it.desc} ${it.mat} ${it.proc}`.toLowerCase().includes(q);
    });
  }
}
