/**
 * Centarion CX-9 — Online Manufacturing Studio (Workflow 7)
 *
 * Provides 3 interactive 3D manufacturing previews directly in the WebGL2 viewport:
 *   1. 'assembly': 6-Step Engineering Sub-Assembly Animation (scrubber + Play/Pause)
 *   2. 'slice':    1:20 PrusaSlicer Layer-by-Layer Preview (256x256 mm bed + Layer 1..598 Z-clip + hotend)
 *   3. 'cnc':      3-Axis CNC Machining Toolpath Preview (42CrMo Main Shaft & Q345D Ø95 H7 Clevis Bores)
 *
 * Plus Multi-Level BOM Search & Category Filtering (loads ./data/bom_bundle.json with complete
 * 1:1 18,000.00 kg + 1:20 1,372.25 g reconciled fallback sourced directly from mfg/bom_full.csv).
 */

import * as THREE from '../lib/three.module.js';
import { clamp } from './ik_solver.js';

export const ASSEMBLY_STEPS = [
  { step: 1, title: 'Step 1 / 6 · 六节铰接机身与7节点动力脊柱', desc: '定位 S01–S06 Q345D 承力箱架，贯通安装 Core.01–07 融合动力脊柱母线' },
  { step: 2, title: 'Step 2 / 6 · 主减速箱与1.25:1排渣螺旋轴', desc: '吊装 Q345D 焊接箱体与 20CrMnTi 行星齿轮组，穿入 6.2 m Hardox 排渣螺旋' },
  { step: 3, title: 'Step 3 / 6 · 12支Q345D空心箱梁步足合拢', desc: '装配 12 套 260×220×22 mm 空心箱梁大臂、24 支 32 MPa 液压缸与 Hardox-500 锚固爪' },
  { step: 4, title: 'Step 4 / 6 · 42CrMo主轴与Ø2.4m 18叶刀盘', desc: '安装 Ø320/Ø90 空心调质主轴与 18 叶旋转刀盘（16 颗 M30 Gr.10.9 法兰螺栓紧固）' },
  { step: 5, title: 'Step 5 / 6 · 三段式头盔、颚爪与背甲舱盖', desc: '安装三级防落石装甲头盔、双侧岩土夹持颚爪与 6 节可掀背甲检修盖' },
  { step: 6, title: 'Step 6 / 6 · 尾舱320 kW动力站与BVH终检', desc: '对接尾舱 A4VG180 液压动力站与控制柜，完成 12,495 对 BVH 0 穿模出厂终检' },
];

// Complete reconciled BOM derived directly from mfg/bom_full.csv (1:1 = 18,000.00 kg, 1:20 = 1,372.25 g)
export const EMBEDDED_BOM_ITEMS = [
  { pn: 'CX9-HD-0101', name: '42CrMo 刀盘主轴 (Ø320/Ø90 空心孔)', spec: '42CrMo 调质 HRC28-32, L=1680, R25圆角', cat: 'custom', qty: '1 件', mass: '1,134.89 kg', note: 'CNC 精车 + 双 45×25 键槽' },
  { pn: 'CX9-HD-0102', name: 'Ø2400 mm 18叶旋转掘进刀盘', spec: 'Q460C 轮毂 + Hardox 500 耐磨叶片', cat: 'custom', qty: '1 件', mass: '1,180.00 kg', note: '含 2 片安全橙标识叶片' },
  { pn: 'CX9-HD-0103', name: '硬质合金滚刀与钨钴刮渣截齿', spec: 'YG11C 钎焊硬质合金 + 42CrMo 刀座', cat: 'cots', qty: '54 件', mass: '313.20 kg', note: '矿山 TBM 级易损件' },
  { pn: 'CX9-HD-0104', name: '双侧液压岩土夹持颚爪 (L/R)', spec: 'Q460D 焊接框架 + NM400 齿板', cat: 'custom', qty: '2 件', mass: '336.00 kg', note: '破除大块围岩砾石' },
  { pn: 'CX9-HD-0105', name: '三段式可展重型装甲头盔', spec: 'Q345D 18 mm 成型防落石护盾', cat: 'custom', qty: '3 件', mass: '372.00 kg', note: '三级铰接展开护罩' },
  { pn: 'CX9-HD-0106', name: '机首框架与颚爪驱动油缸组', spec: 'Q345D 隔板 + 2×Ø100/56×280 油缸', cat: 'cots', qty: '1 套', mass: '143.91 kg', note: '32 MPa 额定工作压力' },
  { pn: 'CX9-GB-0201', name: '主减速箱焊接机壳 (PWHT)', spec: 'Q345D, 1420×1360×1180, Ø460 H7 轴承孔', cat: 'custom', qty: '1 件', mass: '3,410.21 kg', note: '焊后去应力退火 + 镗孔' },
  { pn: 'CX9-GB-0202', name: '两级重载行星齿轮与行星架', spec: '20CrMnTi 渗碳淬火 HRC58-62, 6级精度', cat: 'custom', qty: '1 套', mass: '645.00 kg', note: 'GB/T 10095.1-2008' },
  { pn: 'CX9-GB-0203', name: '主轴重型调心滚子轴承', spec: 'Ø320×Ø460 & Ø300×Ø460 (24064/24060)', cat: 'cots', qty: '2 件', mass: '296.00 kg', note: 'GB/T 288 / ISO 15' },
  { pn: 'CX9-GB-0204', name: '双联大扭矩柱塞液压驱动马达', spec: '250 cc/rev, 35 MPa (A2FM250 等效)', cat: 'cots', qty: '2 台', mass: '224.00 kg', note: '驱动主行星减速器' },
  { pn: 'CX9-GB-0205', name: '机械端面密封与油冷却器总成', spec: '碳化硅/氟橡胶旋转密封 + 换热器', cat: 'cots', qty: '1 套', mass: '144.79 kg', note: 'GB/T 6556 防沙尘密封' },
  { pn: 'CX9-HL-0301', name: '六节模块化装甲承力机身 (S01–S06)', spec: 'Q345D 16–22 mm 箱板焊接 + 髋部耳轴', cat: 'custom', qty: '6 节', mass: '2,070.00 kg', note: '每节 345 kg 空心框架' },
  { pn: 'CX9-HL-0302', name: '节间全向球铰与转向油缸组', spec: '42CrMo 万向铰链 + 12×Ø90/50 油缸', cat: 'cots', qty: '6 套', mass: '408.00 kg', note: '支持 -28° 下潜 Articulation' },
  { pn: 'CX9-HL-0303', name: '7节点贯通融合动力脊柱总成', spec: 'Q345D Ø440 护管 + 铜排 + 7×SiC 模块', cat: 'cots', qty: '1 套', mass: '520.00 kg', note: 'IP68 防护 · 2.4 MW 母线' },
  { pn: 'CX9-HL-0304', name: '1.25:1 内置排渣螺旋轴与料槽', spec: '16Mn 主轴 + Hardox 450 耐磨螺旋叶', cat: 'custom', qty: '1 套', mass: '387.00 kg', note: '额定 57.3 m³/h 排渣' },
  { pn: 'CX9-HL-0305', name: '可开启背甲检修装甲舱盖', spec: 'Q345D 10 mm 加强筋盖板 + 气弹簧', cat: 'custom', qty: '6 件', mass: '255.00 kg', note: '双开 0°–76° 检修脊柱' },
  { pn: 'CX9-LG-0301', name: '锚固腿空心箱梁大臂 (260×220×22)', spec: 'Q345D 22 mm 空心壁厚 + 3×16 mm 隔板', cat: 'custom', qty: '12 件', mass: '3,060.72 kg', note: 'Ø95 H7 铰孔 · UT-II 探伤' },
  { pn: 'CX9-LG-0302', name: '锚固腿下肢与 Hardox-500 锚固尖爪', spec: 'Q460D 焊接下腿 + 220 mm 深齿锚固爪', cat: 'custom', qty: '12 件', mass: '942.00 kg', note: '支持尖足 / 履带足互换' },
  { pn: 'CX9-LG-0303', name: '步足抬升与撑紧液压缸 (32 MPa)', spec: 'Ø125/Ø70 × 450 mm 行程 · 关节轴承', cat: 'cots', qty: '24 支', mass: '508.80 kg', note: 'ISO 6020-1 · 单腿 48 kN 撑紧' },
  { pn: 'CX9-LG-0304', name: 'Ø95/Ø70 淬硬铰链销轴与铜套', spec: '42CrMo 感应淬火 HRC52-56 + ZCuSn10Pb1', cat: 'custom', qty: '36 套', mass: '168.48 kg', note: 'GB/T 12613 自润滑轴套' },
  { pn: 'CX9-TL-0501', name: '尾部推进稳定锥壳与排风罩', spec: 'Q345D 锥形焊接壳 + 4 尾翼散热鳍', cat: 'custom', qty: '1 件', mass: '295.00 kg', note: '尾部热管理与重心平衡' },
  { pn: 'CX9-TL-0502', name: '320 kW 主液压动力站 (HPU)', spec: 'A4VG180 变量柱塞泵 + IP67 水冷电机', cat: 'cots', qty: '1 套', mass: '440.00 kg', note: 'IEC 60034 核心动力源' },
  { pn: 'CX9-TL-0503', name: '280 L 不锈钢油箱与比例阀块', spec: '304SS 油箱 + 35 MPa 四层钢丝软管', cat: 'cots', qty: '1 套', mass: '285.00 kg', note: 'ISO 4413 / SAE 100R13' },
  { pn: 'CX9-TL-0504', name: '步态控制 PLC / 双 IMU / 激光雷达', spec: 'S7-1500 + Ouster OS1 + IP68 铠装线束', cat: 'cots', qty: '1 套', mass: '200.00 kg', note: '闭环防滑与抗倾覆控制' },
  { pn: 'CX9-FS-0601', name: '刀盘法兰螺栓 M30×140 Gr.10.9', spec: '40Cr 达克罗防腐 (GB/T 5782)', cat: 'fastener', qty: '16 套', mass: '20.00 kg', note: 'PCD 560 主轴法兰连接' },
  { pn: 'CX9-FS-0602', name: '减速箱法兰螺栓 M24×100 Gr.10.9', spec: '40Cr + Nord-Lock 防松垫圈', cat: 'fastener', qty: '40 套', mass: '24.80 kg', note: '前 24 + 后 16 颗高强螺栓' },
  { pn: 'CX9-FS-0603', name: '机身与舱盖紧固螺栓 M20/M16', spec: '40Cr Gr.10.9 六角螺栓+锁紧螺母', cat: 'fastener', qty: '180 套', mass: '68.40 kg', note: 'GB/T 5783 / GB/T 97.1' },
  { pn: 'CX9-FS-0604', name: '主轴双平键 45×25×240 (A型)', spec: '45# 钢调质 HRC32-36 (GB/T 1096)', cat: 'fastener', qty: '2 件', mass: '4.20 kg', note: 'Ø280 行星驱动联轴段' },
  { pn: 'CX9-FS-0605', name: '旋转密封件与 ISO VG68 液压油', spec: 'FKM/PTFE 主轴油封 + 160 L 抗磨油', cat: 'fastener', qty: '1 批', mass: '142.60 kg', note: '1:1 整机汇总精确 18,000.00 kg' },
  // 1:20 Functional Movable 3D Print Kit (10 watertight STLs across 3 PrusaSlicer plates = 1,372.25 g)
  { pn: 'STL-P01', name: '1:20 18叶旋转刀盘 (Ø120 mm)', spec: 'Plate 1 · 石墨灰 PETG + 20% Gyroid', cat: 'print', qty: '1 件', mass: '85.82 g', note: 'Ø16.0 轴承孔 · 0.30 mm 活动间隙' },
  { pn: 'STL-P02', name: '1:20 刀盘主轴与手摇旋钮', spec: 'Plate 1 · 低摩擦 PETG · 114 mm 长', cat: 'print', qty: '1 件', mass: '21.15 g', note: 'Ø15.4 轴径 · 与 P01 顺滑转动' },
  { pn: 'STL-P03', name: '1:20 机首装甲舱与燕尾锁槽', spec: 'Plate 1 · 奶白哑光 PLA · 88×98×76', cat: 'print', qty: '1 件', mass: '248.0 g', note: '0.25 mm 定位销插拔间隙' },
  { pn: 'STL-P04', name: '1:20 双侧颚爪与三段头盔套组', spec: 'Plate 1 · PLA/PETG · 4.6 mm 铰孔', cat: 'print', qty: '1 套', mass: '17.4 g', note: '全部活动铰链 0.30 mm 间隙' },
  { pn: 'STL-P05-07', name: '1:20 六节模块化机身与尾舱 (3件)', spec: 'Plate 2 · 奶白 PLA · 498 层 / 61.36 h', cat: 'print', qty: '3 件', mass: '787.49 g', note: '含可拆背甲舱盖 · 256×256 满盘' },
  { pn: 'STL-P08', name: '1:20 7节点贯通动力脊柱与螺旋', spec: 'Plate 1 · 半透明安全橙 PETG · 195 mm', cat: 'print', qty: '1 件', mass: '53.9 g', note: '机内 2.5 mm 径向间隙' },
  { pn: 'STL-P09-10', name: '1:20 12支步足大臂、锚固爪与36销轴', spec: 'Plate 3 · 石墨灰 PETG · 94 层 / 16.19 h', cat: 'print', qty: '2×2 套', mass: '158.46 g', note: '3 盘合计 1,372.25 g / 112.80 h' },
];

export function createMfgStudio(scene, model) {
  let mode = 'none'; // 'none' | 'assembly' | 'slice' | 'cnc'
  let assemblyStep = 6.0;
  let assemblyPlaying = false;
  let sliceLayer = 598;
  let slicePlaying = false;
  let cncPlaying = true;
  let prevXrayBeforeCnc = null;
  let cncPhase = 0;

  // ==========================================================================
  // A. 1:20 PrusaSlicer Virtual Build Plate + Active Layer Contour + Hotend
  // ==========================================================================
  const sliceGroup = new THREE.Group();
  sliceGroup.name = 'MFG_PrusaSlicerPreview';
  sliceGroup.visible = false;
  scene.add(sliceGroup);

  // Scaled 256x256 mm build plate framing the full-scale machine footprint cleanly in scene space
  const plateW = 8.4;
  const plateL = 13.6;
  const plateGeo = new THREE.PlaneGeometry(plateW, plateL);
  plateGeo.rotateX(-Math.PI / 2);
  const plateMat = new THREE.MeshBasicMaterial({
    color: 0x0b1a1d,
    transparent: true,
    opacity: 0.72,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const plateMesh = new THREE.Mesh(plateGeo, plateMat);
  plateMesh.position.set(0, 0.03, 0.4);
  sliceGroup.add(plateMesh);

  // Build plate grid lines (256x256 mm PEI sheet aesthetic with Cantus teal accent)
  const gridVerts = [];
  const xStep = plateW / 16;
  const zStep = plateL / 26;
  for (let i = 0; i <= 16; i++) {
    const x = -plateW * 0.5 + i * xStep;
    gridVerts.push(x, 0.04, 0.4 - plateL * 0.5, x, 0.04, 0.4 + plateL * 0.5);
  }
  for (let j = 0; j <= 26; j++) {
    const z = 0.4 - plateL * 0.5 + j * zStep;
    gridVerts.push(-plateW * 0.5, 0.04, z, plateW * 0.5, 0.04, z);
  }
  const gridGeo = new THREE.BufferGeometry();
  gridGeo.setAttribute('position', new THREE.Float32BufferAttribute(gridVerts, 3));
  const gridLines = new THREE.LineSegments(gridGeo, new THREE.LineBasicMaterial({
    color: 0x0fb59b,
    transparent: true,
    opacity: 0.34,
  }));
  sliceGroup.add(gridLines);

  // Glowing teal border around virtual PEI bed
  const bedEdges = new THREE.LineLoop(
    new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(-plateW * 0.5, 0.05, 0.4 - plateL * 0.5),
      new THREE.Vector3(plateW * 0.5, 0.05, 0.4 - plateL * 0.5),
      new THREE.Vector3(plateW * 0.5, 0.05, 0.4 + plateL * 0.5),
      new THREE.Vector3(-plateW * 0.5, 0.05, 0.4 + plateL * 0.5),
    ]),
    new THREE.LineBasicMaterial({ color: 0x15cfa9 })
  );
  sliceGroup.add(bedEdges);

  // Active Z-slice horizontal laser extrusion perimeter ring + hotend nozzle head
  const sliceRing = new THREE.LineLoop(
    new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(-3.0, 0, -5.2),
      new THREE.Vector3(3.0, 0, -5.2),
      new THREE.Vector3(3.0, 0, 6.2),
      new THREE.Vector3(-3.0, 0, 6.2),
    ]),
    new THREE.LineBasicMaterial({ color: 0x15cfa9 })
  );
  sliceGroup.add(sliceRing);

  // Glowing gyroid infill trace ring right at current slice height
  const gyroidPts = [];
  for (let k = 0; k <= 64; k++) {
    const t = k / 64;
    const z = -4.6 + t * 10.2;
    const x = Math.sin(t * Math.PI * 10) * 1.15;
    gyroidPts.push(new THREE.Vector3(x, 0, z));
  }
  const gyroidTrace = new THREE.Line(
    new THREE.BufferGeometry().setFromPoints(gyroidPts),
    new THREE.LineBasicMaterial({ color: 0xf59e0b, transparent: true, opacity: 0.78 })
  );
  sliceGroup.add(gyroidTrace);

  // Animated Extruder Hotend Nozzle Cone
  const nozzleGroup = new THREE.Group();
  const nozzleTip = new THREE.Mesh(
    new THREE.ConeGeometry(0.14, 0.36, 12),
    new THREE.MeshStandardMaterial({ color: 0xf59e0b, emissive: 0xff8c00, emissiveIntensity: 1.5, metalness: 0.7, roughness: 0.2 })
  );
  nozzleTip.rotation.x = Math.PI;
  nozzleTip.position.y = 0.18;
  const heaterBlock = new THREE.Mesh(
    new THREE.BoxGeometry(0.38, 0.24, 0.38),
    new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0ea5e9, emissiveIntensity: 0.5, metalness: 0.8, roughness: 0.25 })
  );
  heaterBlock.position.y = 0.44;
  nozzleGroup.add(nozzleTip, heaterBlock);
  sliceGroup.add(nozzleGroup);

  // ==========================================================================
  // B. 3-Axis CNC Machining Toolpath Overlay (Main Shaft + Leg Clevis Bores)
  // ==========================================================================
  const cncGroup = new THREE.Group();
  cncGroup.name = 'MFG_CNCToolpathPreview';
  cncGroup.visible = false;
  model.rigRoot.add(cncGroup);

  const g01Points = [];
  const g00Segments = [];

  // Toolpath Region 1: 42CrMo Main Drive Shaft helical finish turning + R25 fillet + 45x25 keyway slot
  // Mounted along rig centerline z = 3.55 .. 5.20 m, y = 1.61 m
  const shaftZ0 = 3.60;
  const shaftZ1 = 5.15;
  const shaftY = 1.61;
  const turns = 14;
  const steps = 220;
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const z = shaftZ0 + t * (shaftZ1 - shaftZ0);
    // Stepped shaft profile: Ø280 rear -> Ø320 mid -> Ø380 collar -> Ø320 front -> Ø680 flange
    let r = 0.20;
    if (t > 0.88) r = 0.38;
    else if (t > 0.55 && t < 0.70) r = 0.24;
    else if (t > 0.22) r = 0.21;
    const ang = t * turns * Math.PI * 2;
    g01Points.push(new THREE.Vector3(Math.cos(ang) * r, shaftY + Math.sin(ang) * r, z));
  }
  // Dual 45x25 mm keyway milling slot passes on top/bottom of rear shaft
  const keyStart = new THREE.Vector3(0, shaftY + 0.23, 3.62);
  const keyEnd = new THREE.Vector3(0, shaftY + 0.23, 3.92);
  g00Segments.push(g01Points[g01Points.length - 1].clone(), new THREE.Vector3(0, shaftY + 0.65, 5.15));
  g00Segments.push(new THREE.Vector3(0, shaftY + 0.65, 5.15), new THREE.Vector3(0, shaftY + 0.65, 3.62));
  g00Segments.push(new THREE.Vector3(0, shaftY + 0.65, 3.62), keyStart);
  for (let k = 0; k < 4; k++) {
    const offX = (k - 1.5) * 0.025;
    g01Points.push(new THREE.Vector3(offX, shaftY + 0.22, 3.62));
    g01Points.push(new THREE.Vector3(offX, shaftY + 0.22, 3.92));
  }

  // Toolpath Region 2: Q345D Front Anchor Leg L1 & R1 Clevis Bore Helical Interpolation (Ø95 H7)
  for (const s of [-1, 1]) {
    const cx = s * 1.18;
    const cy = 1.48;
    const cz = 3.20;
    g00Segments.push(keyEnd.clone(), new THREE.Vector3(cx, cy + 0.62, cz));
    g00Segments.push(new THREE.Vector3(cx, cy + 0.62, cz), new THREE.Vector3(cx, cy, cz + 0.14));
    for (let j = 0; j <= 48; j++) {
      const u = j / 48;
      const a = u * Math.PI * 6;
      const rad = 0.095 + 0.035 * Math.sin(u * Math.PI);
      g01Points.push(new THREE.Vector3(
        cx + Math.cos(a) * rad,
        cy + Math.sin(a) * rad,
        cz - 0.16 + u * 0.32
      ));
    }
  }

  // G01/G02 Feed Path (glowing Cantus teal #0fb59b)
  const g01Geo = new THREE.BufferGeometry().setFromPoints(g01Points);
  const g01Line = new THREE.Line(g01Geo, new THREE.LineBasicMaterial({ color: 0x0fb59b }));
  cncGroup.add(g01Line);

  // G00 Rapid Moves (crisp green #22c55e)
  const g00Geo = new THREE.BufferGeometry().setFromPoints(g00Segments);
  const g00Line = new THREE.LineSegments(g00Geo, new THREE.LineBasicMaterial({ color: 0x22c55e, transparent: true, opacity: 0.85 }));
  cncGroup.add(g00Line);

  // Animated CNC Carbide End-Mill / Boring Spindle Tip
  const spindleGroup = new THREE.Group();
  const millTip = new THREE.Mesh(
    new THREE.CylinderGeometry(0.032, 0.022, 0.26, 12),
    new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0fb59b, emissiveIntensity: 1.4, metalness: 0.85, roughness: 0.18 })
  );
  millTip.position.y = 0.13;
  const collet = new THREE.Mesh(
    new THREE.CylinderGeometry(0.085, 0.055, 0.22, 14),
    new THREE.MeshStandardMaterial({ color: 0xd9e2ec, metalness: 0.9, roughness: 0.2 })
  );
  collet.position.y = 0.36;
  spindleGroup.add(millTip, collet);
  cncGroup.add(spindleGroup);

  // ==========================================================================
  // Mode Switching & Per-Frame Update
  // ==========================================================================
  function applySlicePlane() {
    if (mode !== 'slice') {
      model.setMfgSlicePlane(false, 100);
      sliceGroup.visible = false;
      return;
    }
    sliceGroup.visible = true;
    const frac = clamp((sliceLayer - 1) / 597, 0.01, 1.0);
    // Map Layer 1..598 cleanly across full rig vertical envelope Y = 0.05..3.25 m
    const worldY = 0.08 + frac * 3.18;
    model.setMfgSlicePlane(true, worldY);
    sliceRing.position.y = worldY;
    gyroidTrace.position.y = worldY;
    const traceIdx = Math.floor(((sliceLayer * 3) % gyroidPts.length));
    const pt = gyroidPts[traceIdx] || gyroidPts[0];
    nozzleGroup.position.set(pt.x, worldY, pt.z);
  }

  function setMode(nextMode, { autoPlay = false, getCurrentXray, setXrayFn } = {}) {
    const allowed = ['none', 'assembly', 'slice', 'cnc'];
    const target = allowed.includes(nextMode) ? nextMode : 'none';

    // Restore X-ray if leaving CNC mode
    if (mode === 'cnc' && target !== 'cnc' && prevXrayBeforeCnc !== null && typeof setXrayFn === 'function') {
      setXrayFn(prevXrayBeforeCnc);
      prevXrayBeforeCnc = null;
    }

    mode = target;
    cncGroup.visible = mode === 'cnc';

    if (mode === 'assembly') {
      assemblyPlaying = Boolean(autoPlay);
      if (autoPlay && assemblyStep >= 5.95) assemblyStep = 1.0;
    } else {
      assemblyPlaying = false;
      assemblyStep = 6.0;
    }

    if (mode === 'slice') {
      slicePlaying = Boolean(autoPlay);
      if (autoPlay && sliceLayer >= 590) sliceLayer = 12;
      applySlicePlane();
    } else {
      slicePlaying = false;
      applySlicePlane();
    }

    if (mode === 'cnc') {
      cncPlaying = true;
      if (typeof getCurrentXray === 'function' && typeof setXrayFn === 'function') {
        prevXrayBeforeCnc = getCurrentXray();
        setXrayFn(true);
      }
    }

    return mode;
  }

  function setAssemblyStep(stepVal) {
    assemblyStep = clamp(Number(stepVal) || 6, 1, 6);
    if (mode !== 'assembly' && assemblyStep < 5.99) {
      mode = 'assembly';
    }
    return assemblyStep;
  }

  function setSliceLayer(layerVal) {
    sliceLayer = Math.round(clamp(Number(layerVal) || 598, 1, 598));
    if (mode === 'slice') applySlicePlane();
    return sliceLayer;
  }

  function update(dt, globalPaused) {
    if (mode === 'assembly' && assemblyPlaying && !globalPaused) {
      assemblyStep += dt * 0.72;
      if (assemblyStep > 6.0) {
        assemblyStep = 6.0;
        assemblyPlaying = false;
      }
    } else if (mode === 'slice' && slicePlaying && !globalPaused) {
      sliceLayer += dt * 78;
      if (sliceLayer >= 598) {
        sliceLayer = 598;
        slicePlaying = false;
      }
      applySlicePlane();
    } else if (mode === 'cnc' && cncPlaying && !globalPaused) {
      cncPhase = (cncPhase + dt * 0.16) % 1;
      const idxF = cncPhase * (g01Points.length - 1);
      const idx0 = Math.floor(idxF);
      const idx1 = Math.min(g01Points.length - 1, idx0 + 1);
      const frac = idxF - idx0;
      spindleGroup.position.lerpVectors(g01Points[idx0], g01Points[idx1], frac);
      millTip.rotation.y += dt * 24;
    }
  }

  // Optional fetch of ./data/bom_bundle.json if present (graceful fallback to EMBEDDED_BOM_ITEMS)
  let bomItems = EMBEDDED_BOM_ITEMS.slice();
  async function loadBomBundle() {
    try {
      const resp = await fetch('./data/bom_bundle.json', { cache: 'no-store' });
      if (!resp.ok) return bomItems;
      const raw = await resp.json();
      const arr = Array.isArray(raw) ? raw : (raw.items || raw.bom || null);
      if (Array.isArray(arr) && arr.length > 0) {
        bomItems = arr.map((r) => ({
          pn: r.part_number || r.pn || r.id || 'CX9',
          name: r.name_zh || r.part_name || r.name || '',
          spec: r.spec || r.specification_material || r.material || '',
          cat: r.category || r.cat || 'custom',
          qty: r.qty_str || `${r.qty ?? 1} ${r.unit || '件'}`,
          mass: r.mass_str || (r.total_mass_kg != null ? `${r.total_mass_kg} kg` : '—'),
          note: r.note || r.reference || '',
        }));
      }
    } catch {
      // Keep embedded reconciled BOM
    }
    return bomItems;
  }

  return {
    setMode,
    setAssemblyStep,
    setSliceLayer,
    setAssemblyPlaying: (v) => { assemblyPlaying = Boolean(v); return assemblyPlaying; },
    setSlicePlaying: (v) => { slicePlaying = Boolean(v); return slicePlaying; },
    setCncPlaying: (v) => { cncPlaying = Boolean(v); return cncPlaying; },
    update,
    loadBomBundle,
    getBomItems: () => bomItems,
    getState: () => ({
      mode,
      assemblyStep: Number(assemblyStep.toFixed(2)),
      assemblyPlaying,
      sliceLayer: Math.round(sliceLayer),
      sliceZMm: Number(((Math.round(sliceLayer) / 598) * 114.0).toFixed(1)),
      slicePlaying,
      cncPlaying,
    }),
  };
}
