// Meridian No. 7 Brass Precision Camera Lens — Master 36-Part Catalog & Optical Prescription
// Aligned 1:1 with ../parts.json (36 exact part_ids, 1200.0 g total mass),
// ../live_state.json, and ../sim/cases.yaml.
// Coordinate convention (1 scene unit = 1 mm):
//   Optical axis = +Z (front = +Z, camera body/sensor = -Z)
//   Bayonet mount flange datum = z = 0.0 mm
//   35mm Full-Frame Sensor Plane = z = -44.0 mm (Flange Focal Distance = 44.0 mm)

export const F_STOPS = [1.4, 2.0, 2.8, 4.0, 5.6, 8.0, 11.0, 16.0];
export const FOCUS_MARKS_M = [0.45, 0.5, 0.6, 0.8, 1.0, 1.5, 2.0, 3.0, 5.0, 10.0, Infinity];
export const FOCAL_LENGTH_MM = 50.0;
export const SENSOR_Z_MM = -44.0;
export const SENSOR_WIDTH_MM = 36.0;
export const SENSOR_HEIGHT_MM = 24.0;
export const HELICOID_LEAD_MM = 12.0;      // Tr54x12(P6) double-start, 12 mm/rev
export const HELICOID_MAX_TRAVEL_MM = 7.5; // 225 deg = 0.625 rev * 12 mm = 7.50 mm
export const FOCUS_MAX_DEG = 225.0;
export const APERTURE_MAX_DEG = 72.0;
export const IRIS_Z_LOCAL = 45.5;
export const IRIS_MAX_RADIUS_MM = 15.6;    // ~31.2 mm clear aperture at f/1.4
export const IRIS_MIN_RADIUS_MM = 1.4;     // ~2.8 mm clear aperture at f/16

// Exact 7-Element, 5-Group Double-Gauss 50mm f/1.4 APO-Gauss Optical Prescription
// Surfaces ordered front (+Z) to rear (-Z) in optical-cell local coordinates (dz = 0 at infinity)
export const OPTICAL_SURFACES = [
  { id: 'S1',  elementId: 'lens_l1_front_meniscus',    zv: 74.0, R: 83.06,    nAfter: 1.691,   vd: 54.71, glass: 'N-LAK9',   semi: 22.0 },
  { id: 'S2',  elementId: 'lens_l1_front_meniscus',    zv: 67.5, R: 101.36,   nAfter: 1.000,   vd: 0,     glass: 'AIR',      semi: 22.0 },
  { id: 'S3',  elementId: 'lens_l2_front_doublet_pos', zv: 64.0, R: 44.22,    nAfter: 1.804,   vd: 46.5, glass: 'N-LASF44',   semi: 19.5 },
  { id: 'S4',  elementId: 'lens_l2_front_doublet_pos', zv: 58.2, R: 379.17,   nAfter: 1.80518, vd: 25.43, glass: 'N-SF6',    semi: 19.5, cementedWith: 'lens_l3_front_doublet_neg' },
  { id: 'S5',  elementId: 'lens_l3_front_doublet_neg', zv: 54.4, R: 28.04,    nAfter: 1.000,   vd: 0,     glass: 'AIR',      semi: 17.5 },
  { id: 'STOP', isStop: true, zv: IRIS_Z_LOCAL, semi: IRIS_MAX_RADIUS_MM },
  { id: 'S7',  elementId: 'lens_l4_rear_doublet_neg',  zv: 39.5, R: -33.46,   nAfter: 1.80518, vd: 25.43, glass: 'N-SF6',    semi: 16.5 },
  { id: 'S8',  elementId: 'lens_l4_rear_doublet_neg',  zv: 35.8, R: -29.85,   nAfter: 1.80420, vd: 46.50, glass: 'N-LASF44', semi: 17.5, cementedWith: 'lens_l5_rear_doublet_pos' },
  { id: 'S9',  elementId: 'lens_l5_rear_doublet_pos',  zv: 30.8, R: -49.32,   nAfter: 1.000,   vd: 0,     glass: 'AIR',      semi: 17.8 },
  { id: 'S10', elementId: 'lens_l6_rear_collector',    zv: 28.4, R: 100000.0, nAfter: 1.713,   vd: 53.87, glass: 'N-LAK8',   semi: 18.5 },
  { id: 'S11', elementId: 'lens_l6_rear_collector',    zv: 22.2, R: -50.34,   nAfter: 1.000,   vd: 0,     glass: 'AIR',      semi: 18.5 },
  { id: 'S12', elementId: 'lens_l7_rear_meniscus',     zv: 19.0, R: 105.06,   nAfter: 1.80420, vd: 46.50, glass: 'N-LASF44', semi: 18.5 },
  { id: 'S13', elementId: 'lens_l7_rear_meniscus',     zv: 13.4, R: -144.99,  nAfter: 1.000,   vd: 0,     glass: 'AIR',      semi: 18.5 },
];

export const GLASS_ELEMENTS = [
  {
    id: 'lens_l1_front_meniscus', pulloutJoint: 'lens_l1_pullout', label: 'L1', glass: 'N-LAK9', nd: 1.691, vd: 54.71,
    zFront: 74.0, rFront: 83.06, zRear: 67.5, rRear: 101.36, semi: 22.0, od: 46.0,
    shape: 'Front Positive Meniscus (Group 1)', shapeZh: 'L1 前正弯月镜',
    tint: 0xdff7f2, massG: 31.8, explodeZ: 126,
  },
  {
    id: 'lens_l2_front_doublet_pos', pulloutJoint: 'lens_l2_pullout', label: 'L2', glass: 'N-LASF44', nd: 1.804, vd: 46.5,
    zFront: 64.0, rFront: 44.22, zRear: 58.2, rRear: 379.17, semi: 19.5, od: 40.0,
    shape: 'Front Doublet Positive (Group 2a)', shapeZh: 'L2 前胶合正冕牌',
    tint: 0xd8f5f0, massG: 29.6, explodeZ: 96,
  },
  {
    id: 'lens_l3_front_doublet_neg', pulloutJoint: 'lens_l3_pullout', label: 'L3', glass: 'N-SF6', nd: 1.80518, vd: 25.43,
    zFront: 58.15, rFront: 379.17, zRear: 54.4, rRear: 28.04, semi: 19.5, semiRear: 17.5, od: 40.0,
    shape: 'Front Doublet Dense Flint (Group 2b)', shapeZh: 'L3 前胶合重火石',
    tint: 0xd6e8ff, massG: 22.8, explodeZ: 74,
  },
  {
    id: 'lens_l4_rear_doublet_neg', pulloutJoint: 'lens_l4_pullout', label: 'L4', glass: 'N-SF6', nd: 1.80518, vd: 25.43,
    zFront: 39.5, rFront: -33.46, zRear: 35.8, rRear: -29.85, semi: 16.5, semiRear: 17.5, od: 36.0,
    shape: 'Rear Doublet Dense Flint (Group 3a)', shapeZh: 'L4 后胶合重火石',
    tint: 0xd6e8ff, massG: 18.6, explodeZ: -26,
  },
  {
    id: 'lens_l5_rear_doublet_pos', pulloutJoint: 'lens_l5_pullout', label: 'L5', glass: 'N-LASF44', nd: 1.80420, vd: 46.50,
    zFront: 35.75, rFront: -29.85, zRear: 30.8, rRear: -49.32, semi: 17.5, semiRear: 17.8, od: 36.0,
    shape: 'Rear Doublet Lanthanum Flint (Group 3b)', shapeZh: 'L5 后胶合镧系镜',
    tint: 0xd9f6ea, massG: 31.2, explodeZ: -52,
  },
  {
    id: 'lens_l6_rear_collector', pulloutJoint: 'lens_l6_pullout', label: 'L6', glass: 'N-LAK8', nd: 1.713, vd: 53.87,
    zFront: 28.4, rFront: 100000.0, zRear: 22.2, rRear: -50.34, semi: 18.5, od: 38.0,
    shape: 'Rear Positive Collector (Group 4)', shapeZh: 'L6 后平凸会聚镜',
    tint: 0xdcf7f3, massG: 26.4, explodeZ: -80,
  },
  {
    id: 'lens_l7_rear_meniscus', pulloutJoint: 'lens_l7_pullout', label: 'L7', glass: 'N-LASF44', nd: 1.80420, vd: 46.50,
    zFront: 19.0, rFront: 105.06, zRear: 13.4, rRear: -144.99, semi: 18.5, od: 38.0,
    shape: 'Rear Field Flattener Meniscus (Group 5)', shapeZh: 'L7 后场曲校正镜',
    tint: 0xd8f5ec, massG: 28.4, explodeZ: -108,
  },
];

// Master 36-Part Catalog matching ../parts.json part_id 1:1
const MECHANICAL_PARTS = [
  {
    id: 'front_brass_bezel', name: 'Front Brass Bezel & M58x0.75 Filter Thread Ring', nameZh: '前黄铜滤镜压圈 (M58×0.75)',
    group: 'front_bezel', material: 'Brass C36000 (Half-Hard H02)', alloyOrGlass: 'C36000 Brass · M58×0.75',
    massG: 108.4, zRange: [72.0, 82.0], odMm: 66.8, explodeOffset: { x: 0, y: 0, z: 162 },
    interactiveRole: 'retaining',
    description: 'Single-point lathe-turned C36000 satin brass front bezel housing internal blackened M58×0.75 filter threads, translating cleanly with the optical cell.',
  },
  {
    id: 'engraved_front_nameplate', name: 'Engraved Brass & Black Enamel Front Nameplate Ring', nameZh: '前铭牌刻字装饰环',
    group: 'front_bezel', material: 'Brass C36000 / Black Optical Enamel', alloyOrGlass: 'Engraved Brass · Gold Fill',
    massG: 21.2, zRange: [74.2, 75.8], odMm: 57.4, explodeOffset: { x: 0, y: 0, z: 180 },
    interactiveRole: 'retaining',
    description: 'Deep-engraved front optical nameplate reading "MERIDIAN No. 7 ★ 50mm 1:1.4 APO-GAUSS ★ Ø58" with tapered brass hairlines and twin five-point stars.',
  },
  {
    id: 'front_retaining_ring', pulloutJoint: 'front_retaining_ring_pullout',
    name: 'Front Optical Group Slotted Threaded Retaining Ring', nameZh: '前镜片槽口螺纹压圈',
    group: 'front_bezel', material: 'Chemically Blackened C36000 Brass', alloyOrGlass: 'C36000 Optical Black',
    massG: 11.4, zRange: [72.2, 74.6], odMm: 45.2, explodeOffset: { x: 0, y: 0, z: 144 },
    interactiveRole: 'retaining',
    description: 'Fine-pitch blackened brass retaining ring with twin spanner notches securing element L1 with stress-free tangential ring contact.',
  },
  {
    id: 'optical_spacer_g1_g2', name: 'G1-G2 Precision Ground Brass Optical Airspace Spacer', nameZh: 'G1-G2 精密光学定距隔环',
    group: 'optical_cell', material: 'Chemically Blackened C36000 Brass', alloyOrGlass: 'C36000 Precision Ground',
    massG: 7.4, zRange: [63.4, 67.2], odMm: 44.0, explodeOffset: { x: 0, y: 0, z: 110 },
    interactiveRole: 'retaining',
    description: 'Surface-ground blackened brass airspace spacer maintaining ±5 μm axial spacing and zero tilt between Group 1 (L1) and Group 2 (L2/L3 doublet).',
  },
  {
    id: 'iris_pivot_ring', name: 'Fixed Iris Pivot Ring (9 Precision Bores at R=21.5 mm)', nameZh: '九孔光圈固定枢轴盘',
    group: 'iris_diaphragm', material: 'AISI 1095 Blued Spring Steel', alloyOrGlass: 'AISI 1095 Blued Steel',
    massG: 16.8, zRange: [44.1, 44.7], odMm: 46.2, explodeOffset: { x: 0, y: 0, z: 16 },
    interactiveRole: 'aperture',
    description: 'Precision-lapped blued-steel stationary iris carrier holding 9 equispaced hardened pivot bores at R=20.6–21.5 mm.',
  },
  {
    id: 'iris_cam_plate', name: 'Rotatable Iris Cam-Slot Actuator Ring (9 Spiral Slots)', nameZh: '光圈螺旋凸轮驱动环',
    group: 'iris_diaphragm', material: 'AISI 1095 Blued Spring Steel', alloyOrGlass: 'AISI 1095 · 9 Spiral Slots',
    massG: 12.1, zRange: [46.4, 47.0], odMm: 46.2, explodeOffset: { x: 0, y: 0, z: 54 },
    interactiveRole: 'aperture',
    description: 'Slotted planar cam-actuator ring coupled to the exterior aperture ring via an axial transmission fork, swinging all 9 curved blades synchronously across 0°–72°.',
  },
  {
    id: 'iris_drive_pins', name: 'Precision Hardened Steel Iris Pivot & Cam Follower Pins', nameZh: '光圈淬硬钢枢轴与凸轮销组 (×9)',
    group: 'iris_diaphragm', material: 'Hardened Tool Steel AISI D2', alloyOrGlass: 'AISI D2 · 9 Dual-Pin Pairs',
    massG: 0.54, zRange: [44.2, 47.0], odMm: 43.0, explodeOffset: { x: 0, y: 0, z: 42 },
    interactiveRole: 'aperture',
    description: 'Matched set of 9 hardened steel stationary pivot pins and 9 sliding cam-slot follower pins guiding backlash-free 9-blade iris motion.',
  },
  {
    id: 'rear_retaining_ring', pulloutJoint: 'rear_retaining_ring_pullout',
    name: 'Rear Threaded Lens Retaining & G4-G5 Stepped Spacer Ring', nameZh: '后镜组螺纹压圈与定距隔环',
    group: 'optical_cell', material: 'Chemically Blackened C36000 Brass', alloyOrGlass: 'C36000 Optical Black',
    massG: 12.6, zRange: [11.0, 22.0], odMm: 40.2, explodeOffset: { x: 0, y: 0, z: -124 },
    interactiveRole: 'retaining',
    description: 'Stepped rear blackened brass retaining and spacing assembly locking L6 and L7 firmly against the inner optical cell datum.',
  },
  {
    id: 'focus_ring_knurled_brass', name: 'Diamond-Knurled C36000 Brass Focus Ring & Distance Scale', nameZh: '菱形滚花黄铜对焦环 (0.45m–∞)',
    group: 'focus_mech', material: 'Brass C36000 (Satin Turned)', alloyOrGlass: 'C36000 Brass · 225° Throw',
    massG: 139.7, zRange: [54.4, 72.0], odMm: 72.0, explodeOffset: { x: 0, y: 0, z: 48 },
    interactiveRole: 'focus',
    description: '3D diamond-knurled satin brass focusing ring with high-contrast engraved metric (0.45–∞ m) and vermilion feet scale spanning 225° throw. Drag in Mechanism Mode to focus.',
  },
  {
    id: 'helicoid_outer_sleeve', name: 'Double-Start Outer Helicoid Sleeve Tr54x12(P6)', nameZh: '外层双头精密黄铜螺旋筒',
    group: 'focus_mech', material: 'Brass C36000 Bearing Grade', alloyOrGlass: 'C36000 · Tr54×12(P6)',
    massG: 168.4, zRange: [34.0, 67.8], odMm: 61.4, explodeOffset: { x: 0, y: 0, z: 30 },
    interactiveRole: 'focus',
    description: 'Rotating double-start trapezoidal brass helicoid sleeve (12 mm lead/rev) coupled directly to the focus ring for silky damped focusing.',
  },
  {
    id: 'helicoid_inner_sleeve', name: 'Double-Start Inner Helicoid Sleeve Tr54x12(P6)', nameZh: '内层直动黄铜螺旋筒',
    group: 'focus_mech', material: 'Brass C36000 Bearing Grade', alloyOrGlass: 'C36000 · +7.50 mm Travel',
    massG: 144.6, zRange: [31.5, 65.5], odMm: 54.0, explodeOffset: { x: 0, y: 0, z: 14 },
    interactiveRole: 'focus',
    description: 'Axially translating inner helicoid sleeve converting 225° focus rotation into exactly +7.50 mm pure linear forward travel of the 7-element optical cell.',
  },
  {
    id: 'linear_guide_keys', name: 'Anti-Rotation Linear Guide Keys (180-deg Opposed Pair)', nameZh: '对称防转直线导键副 (180°)',
    group: 'focus_mech', material: 'Hardened Tool Steel AISI D2', alloyOrGlass: 'AISI D2 · Opposed Pair',
    massG: 7.2, zRange: [30.5, 62.5], odMm: 58.0, explodeOffset: { x: 0, y: 34, z: 16 },
    interactiveRole: 'static',
    description: '180°-opposed hardened steel guide keys eliminating helical torque tilt and locking the inner optical cell to pure axial translation.',
  },
  {
    id: 'aperture_ring_knurled_brass', name: 'Diamond-Knurled C36000 Brass Aperture Ring & Fork', nameZh: '菱形滚花光圈控制环 (f/1.4–f/16)',
    group: 'aperture_mech', material: 'Brass C36000 (Satin Turned)', alloyOrGlass: 'C36000 Brass · 0°–72°',
    massG: 94.8, zRange: [18.0, 30.0], odMm: 70.0, explodeOffset: { x: 0, y: 0, z: -64 },
    interactiveRole: 'aperture',
    description: '3D diamond-knurled satin brass aperture ring with engraved f/1.4–f/16 scale and internal transmission fork driving the 9-blade iris. Drag in Mechanism Mode.',
  },
  {
    id: 'pebbled_leather_grip', name: 'Pebbled Chestnut Calfskin Leather Grip Sleeve', nameZh: '荔枝纹栗棕小牛皮握套',
    group: 'mid_barrel', material: 'Full-Grain Pebbled Calfskin', alloyOrGlass: 'Calfskin Leather · 1.2mm',
    massG: 7.5, zRange: [30.9, 52.6], odMm: 68.8, explodeOffset: { x: 0, y: 28, z: -20 },
    interactiveRole: 'static',
    description: 'Hand-fitted full-grain pebbled calfskin grip with procedural Voronoi micro-pebbles, natural pores, burnished crown specular contrast, and butt seam.',
  },
  {
    id: 'wax_linen_saddle_stitching', name: 'Twin Wax-Linen Saddle Stitching Seam', nameZh: '双排蜡线手工马鞍缝线',
    group: 'mid_barrel', material: 'Waxed Linen Thread (0.45 mm)', alloyOrGlass: 'Dual-Row Wax-Linen',
    massG: 0.24, zRange: [31.5, 52.0], odMm: 69.2, explodeOffset: { x: 0, y: 42, z: -20 },
    interactiveRole: 'static',
    description: 'Hand-sewn dual-row waxed linen saddle stitching flanking the calfskin longitudinal seam with subtle slanted thread tension.',
  },
  {
    id: 'leather_crimp_bezels', name: 'Front & Rear Brass Leather Crimp Bezels & DoF Index Ring', nameZh: '前后黄铜皮革压边圈与景深标尺环',
    group: 'mid_barrel', material: 'Brass C36000 (Satin Turned)', alloyOrGlass: 'C36000 Brass · DoF Scale',
    massG: 18.2, zRange: [29.8, 54.5], odMm: 70.6, explodeOffset: { x: 0, y: 0, z: -40 },
    interactiveRole: 'static',
    description: 'Paired chamfered front/rear brass crimp bezels framing the calfskin grip together with the engraved depth-of-field bracket and vermilion diamond witness mark.',
  },
  {
    id: 'invar36_athermal_spacer', name: 'Invar-36 Re-Entrant Thermal Compensation Spacer & Barrel Core', nameZh: '因瓦合金热补偿隔环与主镜筒',
    group: 'rear_mount', material: 'Invar-36 (Fe-36Ni) + C36000 Rear Barrel', alloyOrGlass: 'Invar-36 (CTE 1.2 ppm/K)',
    massG: 106.4, zRange: [4.5, 54.0], odMm: 66.0, explodeOffset: { x: 0, y: 0, z: -98 },
    interactiveRole: 'static',
    description: 'Re-entrant Fe-36Ni Invar-36 thermal compensation sleeve nested inside the C36000 rear structural housing, cancelling brass thermal drift across -10°C to +50°C within ±4.2 μm.',
  },
  {
    id: 'optical_cell_baffle_tube', name: 'Matte Black Anodized Al 6061-T6 Anti-Glare Optical Cell', nameZh: '消光螺纹内镜室筒 (Al 6061-T6)',
    group: 'optical_cell', material: 'Matte Black Anodized Al 6061-T6', alloyOrGlass: 'Al 6061-T6 · V-Baffle',
    massG: 54.6, zRange: [11.2, 74.2], odMm: 49.0, explodeOffset: { x: 0, y: 0, z: -4 },
    interactiveRole: 'static',
    description: 'Precision-bored matte black anodized inner optical cell featuring internal sawtooth V-groove light-trap baffles and coaxial seating shoulders for L1–L7.',
  },
  {
    id: 'bayonet_mount_flange_316l', name: '316L Stainless Steel Bayonet Mount Flange (3-Lug)', nameZh: '316L 不锈钢三爪卡口法兰',
    group: 'rear_mount', material: 'AISI 316L Stainless Steel', alloyOrGlass: '316L SS · z=0.00 Datum',
    massG: 72.1, zRange: [-5.5, 4.5], odMm: 62.0, explodeOffset: { x: 0, y: 0, z: -146 },
    interactiveRole: 'static',
    description: 'Hard-wearing 316L stainless steel 3-lug bayonet mount establishing the z=0.00 mm flange focal datum (44.0 mm to 35mm sensor), with crimson mounting jewel.',
  },
  {
    id: 'fastener_kit_m16_m2', name: 'Precision M1.6 & M2.0 Stainless/Brass Fastener Kit', nameZh: '精密 M1.6 / M2.0 紧固螺钉套件 (×18)',
    group: 'rear_mount', material: 'A2-70 Stainless & C36000 Brass', alloyOrGlass: '6×M1.6 + 12×M2.0',
    massG: 4.5, zRange: [-1.8, 72.0], odMm: 62.0, explodeOffset: { x: 0, y: 0, z: -164 },
    interactiveRole: 'static',
    description: 'Precision machined instrument screw kit (6× M1.6×4 bayonet flange screws + 12× M2.0×6 internal barrel/helicoid retaining screws).',
  },
];

// 9 Individual Curved Blued-Steel Iris Blades (IDs: iris_blade_0 .. iris_blade_8 — exact 1:1 with parts.json!)
const IRIS_BLADE_PARTS = Array.from({ length: 9 }, (_, i) => {
  const angle = (i * 40 * Math.PI) / 180;
  return {
    id: `iris_blade_${i}`,
    name: `Curved Blued Spring-Steel Iris Blade #${i} (Azimuth ${i * 40}°)`,
    nameZh: `蓝钢弯曲光圈叶片 #${i} (${i * 40}°)`,
    group: 'iris_diaphragm',
    material: 'AISI 1095 Blued Spring Steel',
    alloyOrGlass: 'AISI 1095 (0.14 mm)',
    massG: 0.28,
    zRange: [IRIS_Z_LOCAL - 0.8 + i * 0.19, IRIS_Z_LOCAL - 0.65 + i * 0.19],
    odMm: 44.0,
    explodeOffset: {
      x: Math.cos(angle) * 18,
      y: Math.sin(angle) * 18,
      z: 30 + (i - 4) * 3.0,
    },
    bladeIndex: i,
    interactiveRole: 'aperture',
    description: `Micro-stepped (0.19 mm axial pitch) crescent-profile AISI 1095 blued-steel diaphragm leaf #${i}/8 forming a circular bokeh aperture from f/1.4 to f/16 with zero coplanar clash.`,
  };
});

// 7 Real Curved Double-Gauss Glass Elements (exact 1:1 part_id with parts.json!)
const GLASS_PARTS = GLASS_ELEMENTS.map((g) => ({
  id: g.id,
  pulloutJoint: g.pulloutJoint,
  name: `${g.label} ${g.shape} (Schott ${g.glass})`,
  nameZh: `${g.shapeZh} (${g.glass})`,
  group: 'optical_glass',
  material: `Schott ${g.glass} Multi-Layer AR Glass`,
  alloyOrGlass: `${g.glass} · nd=${g.nd.toFixed(3)} · Vd=${g.vd.toFixed(1)}`,
  nd: g.nd,
  vd: g.vd,
  glassCode: g.glass,
  massG: g.massG,
  zRange: [g.zRear, g.zFront],
  odMm: g.od,
  explodeOffset: { x: 0, y: 0, z: g.explodeZ },
  interactiveRole: 'optical_element',
  callout: `${g.label} ${g.glass}  nd=${g.nd.toFixed(3)} / Vd=${g.vd.toFixed(1)}`,
  description: `${g.shape} optical element crafted from Schott ${g.glass} (nd=${g.nd.toFixed(5)}, Abbe Vd=${g.vd.toFixed(2)}, Ø${g.od.toFixed(0)} mm) with 7-layer MgF2/TiO2 emerald-cyan AR coating. Drag axially in Mechanism Mode to inspect.`,
}));

export const PARTS_CATALOG = [
  ...MECHANICAL_PARTS,
  ...IRIS_BLADE_PARTS,
  ...GLASS_PARTS,
];

export const PARTS_BY_ID = Object.fromEntries(PARTS_CATALOG.map((p) => [p.id, p]));

// Kinematic mapping functions (exact physical coupling)
export function fNumberToNorm(fNum) {
  const clamped = Math.max(1.4, Math.min(16.0, fNum));
  return Math.log(clamped / 1.4) / Math.log(16.0 / 1.4);
}

export function normToFNumber(u) {
  const t = Math.max(0, Math.min(1, u));
  return 1.4 * Math.pow(16.0 / 1.4, t);
}

export function fNumberToApertureAngleDeg(fNum) {
  return fNumberToNorm(fNum) * APERTURE_MAX_DEG;
}

export function fNumberToIrisRadiusMm(fNum) {
  const clamped = Math.max(1.4, Math.min(16.0, fNum));
  const r = IRIS_MAX_RADIUS_MM * (1.4 / clamped);
  return Math.max(IRIS_MIN_RADIUS_MM, Math.min(IRIS_MAX_RADIUS_MM, r));
}

export function focusDistToNorm(distM) {
  if (!isFinite(distM) || distM >= 50) return 0;
  const dMm = Math.max(450.0, distM * 1000.0);
  const maxInv = 1.0 / (450.0 - FOCAL_LENGTH_MM);
  const curInv = 1.0 / (dMm - FOCAL_LENGTH_MM);
  return Math.max(0, Math.min(1, curInv / maxInv));
}

export function normToFocusDistM(u) {
  const t = Math.max(0, Math.min(1, u));
  if (t <= 0.002) return Infinity;
  const maxInv = 1.0 / (450.0 - FOCAL_LENGTH_MM);
  const dMm = FOCAL_LENGTH_MM + 1.0 / (t * maxInv);
  return dMm > 50000 ? Infinity : dMm / 1000.0;
}

export function focusDistToHelicoidMm(distM) {
  return focusDistToNorm(distM) * HELICOID_MAX_TRAVEL_MM;
}

export function focusDistToAngleDeg(distM) {
  return focusDistToNorm(distM) * FOCUS_MAX_DEG;
}

export function formatFocusDistance(distM) {
  if (!isFinite(distM) || distM >= 45) return '∞';
  if (distM < 1.0) return `${distM.toFixed(2)} m`;
  if (distM < 10.0) return `${distM.toFixed(1)} m`;
  return `${Math.round(distM)} m`;
}

export async function syncExternalPartsManifest() {
  const candidates = ['./data/parts.json'];
  for (const url of candidates) {
    try {
      const resp = await fetch(url, { cache: 'no-store' });
      if (!resp.ok) continue;
      const data = await resp.json();
      const list = Array.isArray(data) ? data : (data.parts || []);
      let matched = 0;
      for (const item of list) {
        const key = item && (item.part_id || item.id);
        if (key && PARTS_BY_ID[key]) {
          matched++;
          if (typeof item.mass_g === 'number') PARTS_BY_ID[key].massG = item.mass_g;
          if (item.material && typeof item.material.name === 'string') {
            PARTS_BY_ID[key].material = item.material.name;
          }
        }
      }
      return { synced: matched > 0, url, count: list.length, matched };
    } catch {
      // Optional peer manifest not present; built-in 36-part catalog is complete.
    }
  }
  return { synced: false, count: PARTS_CATALOG.length, matched: 0 };
}
