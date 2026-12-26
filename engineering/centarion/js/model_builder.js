/**
 * Centarion CX-9 — High-Detail Procedural Industrial WebGL2 3D Model Builder,
 * Desert Sand Environment, Continuous 7-Node Glowing Power Spine, Helical Auger,
 * Sand Particle Plumes, and Engineering Skeleton Avatar.
 *
 * Strictly enforces all quality-review remediations:
 *   Fix 1: Sunlit desert sand terrain, scrolling ripples, burial collar berm, clipping occlusion
 *   Fix 2: 7 physical cores + unbroken dynamic TubeGeometry glowing orange spine + helical auger
 *   Fix 3: Zero full-part color tinting on selection (edge-wireframe highlight overlay ONLY)
 *   Fix 4: Clean noise-free dark gunmetal PBR materials (zero moire / speckle)
 *   Fix 5: Default pointed gripping anchor claws + on-demand tracked pad toggle
 */

import * as THREE from '../lib/three.module.js';
import { RIG_SPEC, LEG_DEFS, terrainHeight, clamp, lerp } from './ik_solver.js';

// ============================================================================
// Procedural Clean Canvas Textures (100% Offline, Noise-Free PBR)
// ============================================================================

function createSandTextures() {
  const size = 512;
  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = size;
  colorCanvas.height = size;
  const ctx = colorCanvas.getContext('2d');

  // Warm sunlit desert sand base
  const grad = ctx.createLinearGradient(0, 0, size, size);
  grad.addColorStop(0, '#dcc398');
  grad.addColorStop(0.5, '#d4b786');
  grad.addColorStop(1, '#dcbe8f');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  // Smooth wind-blown sand ripples (periodic seamless in both X and Y)
  const imgData = ctx.getImageData(0, 0, size, size);
  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bCtx = bumpCanvas.getContext('2d');
  const bData = bCtx.createImageData(size, size);

  for (let y = 0; y < size; y++) {
    const ny = (y / size) * Math.PI * 2;
    for (let x = 0; x < size; x++) {
      const nx = (x / size) * Math.PI * 2;
      const w1 = Math.sin(ny * 8 + Math.sin(nx * 2) * 0.7);
      const w2 = Math.sin(ny * 16 - nx * 2 + 1.1) * 0.35;
      const w3 = Math.cos(nx * 5 + ny * 3) * 0.18;
      // Subtle deterministic micro-grain (soft, no harsh salt-and-pepper)
      const hash = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453;
      const grain = ((hash - Math.floor(hash)) - 0.5) * 0.12;
      const h = clamp(0.5 + w1 * 0.22 + w2 * 0.12 + w3 * 0.08 + grain, 0, 1);

      const idx = (y * size + x) * 4;
      const shade = 0.92 + h * 0.16;
      imgData.data[idx] = clamp(Math.round(imgData.data[idx] * shade), 0, 255);
      imgData.data[idx + 1] = clamp(Math.round(imgData.data[idx + 1] * shade), 0, 255);
      imgData.data[idx + 2] = clamp(Math.round(imgData.data[idx + 2] * shade), 0, 255);

      const bv = Math.round(h * 255);
      bData.data[idx] = bv;
      bData.data[idx + 1] = bv;
      bData.data[idx + 2] = bv;
      bData.data[idx + 3] = 255;
    }
  }
  ctx.putImageData(imgData, 0, 0);
  bCtx.putImageData(bData, 0, 0);

  const map = new THREE.CanvasTexture(colorCanvas);
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(22, 22);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 8;

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.wrapS = THREE.RepeatWrapping;
  bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.repeat.set(22, 22);
  bumpMap.anisotropy = 8;

  return { map, bumpMap };
}

function createArmorPanelTexture() {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  // Industrial warm cream-grey ceramic/composite armor plate
  ctx.fillStyle = '#e7e0d2';
  ctx.fillRect(0, 0, size, size);

  // Subtle panel tone variation
  ctx.fillStyle = '#e2dac9';
  ctx.fillRect(12, 12, 232, 232);
  ctx.fillStyle = '#ebe4d7';
  ctx.fillRect(268, 268, 232, 232);

  // Clean dark machined panel seam lines
  ctx.strokeStyle = '#9c9484';
  ctx.lineWidth = 3;
  ctx.strokeRect(4, 4, size - 8, size - 8);
  ctx.beginPath();
  ctx.moveTo(256, 0); ctx.lineTo(256, size);
  ctx.moveTo(0, 256); ctx.lineTo(size, 256);
  ctx.stroke();

  // Recessed rivets along seams
  ctx.fillStyle = '#8b8374';
  const rivetPos = [24, 96, 168, 232, 280, 352, 424, 488];
  for (const p of rivetPos) {
    for (const r of [16, 240, 272, 496]) {
      ctx.beginPath();
      ctx.arc(p, r, 3.2, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Subtle industrial maintenance stencil marks
  ctx.fillStyle = 'rgba(72, 66, 56, 0.25)';
  ctx.fillRect(32, 210, 48, 6);
  ctx.fillRect(288, 466, 56, 6);

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

function createDustSpriteTexture() {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const g = ctx.createRadialGradient(size / 2, size / 2, 4, size / 2, size / 2, size / 2);
  g.addColorStop(0.0, 'rgba(232, 206, 165, 0.85)');
  g.addColorStop(0.38, 'rgba(216, 185, 138, 0.52)');
  g.addColorStop(0.72, 'rgba(196, 163, 114, 0.18)');
  g.addColorStop(1.0, 'rgba(186, 152, 102, 0.0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// ============================================================================
// Custom Helical Auger Screw Geometry Builder
// ============================================================================

function buildHelicalAugerGeometry({
  length = 6.2,
  shaftRadius = 0.13,
  outerRadius = 0.34,
  turns = 7.5,
  segments = 210,
  thickness = 0.036,
}) {
  const positions = [];
  const normals = [];
  const indices = [];

  // Create continuous helical flight blade ribbon (front face + back face + outer edge)
  const ringVerts = 4; // 0: inner-front, 1: outer-front, 2: outer-back, 3: inner-back
  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    const angle = t * turns * Math.PI * 2;
    const z = (0.5 - t) * length; // +Z (cutter intake) to -Z (tail discharge)
    const ca = Math.cos(angle);
    const sa = Math.sin(angle);

    // 4 vertices of blade cross section at station t
    const pts = [
      [ca * shaftRadius, sa * shaftRadius, z + thickness * 0.5],
      [ca * outerRadius, sa * outerRadius, z + thickness * 0.35],
      [ca * outerRadius, sa * outerRadius, z - thickness * 0.35],
      [ca * shaftRadius, sa * shaftRadius, z - thickness * 0.5],
    ];
    for (const p of pts) {
      positions.push(p[0], p[1], p[2]);
      normals.push(0, 0, 1);
    }

    if (i < segments) {
      const a = i * ringVerts;
      const b = (i + 1) * ringVerts;
      // Front face (0-1)
      indices.push(a + 0, a + 1, b + 1, a + 0, b + 1, b + 0);
      // Outer rim (1-2)
      indices.push(a + 1, a + 2, b + 2, a + 1, b + 2, b + 1);
      // Back face (2-3)
      indices.push(a + 2, a + 3, b + 3, a + 2, b + 3, b + 2);
      // Inner seam (3-0)
      indices.push(a + 3, a + 0, b + 0, a + 3, b + 0, b + 3);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

// ============================================================================
// Hydraulic Cylinder Aiming Utility (Live Piston-Barrel Alignment)
// ============================================================================

const _vA = new THREE.Vector3();
const _vB = new THREE.Vector3();
const _vDir = new THREE.Vector3();
const _vUp = new THREE.Vector3(0, 1, 0);
const _quat = new THREE.Quaternion();

export function aimHydraulicCylinder(barrelMesh, rodMesh, pAWorld, pBWorld, parentObj) {
  // Convert world points into parentObj local space so cylinder aims precisely
  _vA.copy(pAWorld);
  _vB.copy(pBWorld);
  if (parentObj) {
    parentObj.worldToLocal(_vA);
    parentObj.worldToLocal(_vB);
  }
  _vDir.subVectors(_vB, _vA);
  const dist = Math.max(0.08, _vDir.length());
  _vDir.divideScalar(dist);

  _quat.setFromUnitVectors(_vUp, _vDir);

  // Barrel anchored at pA extending ~56% toward pB
  const barrelLen = Math.min(dist * 0.62, 0.72);
  barrelMesh.position.copy(_vA).addScaledVector(_vDir, barrelLen * 0.5);
  barrelMesh.quaternion.copy(_quat);
  barrelMesh.scale.set(1, barrelLen, 1);

  // Chrome piston rod anchored at pB extending back inside barrel
  const rodLen = Math.max(0.12, dist - barrelLen * 0.35);
  rodMesh.position.copy(_vB).addScaledVector(_vDir, -rodLen * 0.5);
  rodMesh.quaternion.copy(_quat);
  rodMesh.scale.set(1, rodLen, 1);
}

// ============================================================================
// Part Metadata Catalog (for Selection Inspector & NL/Diag Reporting)
// ============================================================================

export const PART_CATALOG = {
  cutterhead: {
    id: 'cutterhead',
    nameZh: 'Ø2.4m 18叶旋转掘进刀盘',
    nameEn: '18-Blade Rotary Cutterhead',
    material: 'Hardox 500 耐磨钢 + 钨钴合金截齿 (2片安全橙标识叶片)',
    specs: '直径 2.40 m · 推进 0–0.85 m · 额定 18 rpm / 180 kN / 95 kN·m',
  },
  head_helmet: {
    id: 'head_helmet',
    nameZh: '三段式可展重型装甲头盔',
    nameEn: '3-Tier Deployable Armored Helmet Cowls',
    material: '复合陶瓷-奶白装甲板 (Q345D 骨架)',
    specs: '三级铰接展开护罩 · 抗落石冲击与沙尘密封',
  },
  head_mandibles: {
    id: 'head_mandibles',
    nameZh: '双侧液压岩土夹持颚爪',
    nameEn: 'Twin Articulated Clamping Mandibles',
    material: '42CrMo 锻钢 + 硬质合金齿',
    specs: '液压双油缸驱动 · 破碎大块岩砾与辅助稳孔',
  },
  auger_screw: {
    id: 'auger_screw',
    nameZh: '内置机械联动排渣螺旋轴',
    nameEn: 'Internal Helical Spoil-Extraction Auger',
    material: '高锰耐磨螺旋钢 (1.25:1 齿轮耦合)',
    specs: '全长 6.2 m · 额定排渣流量 42 m³/h (68 kg/s)',
  },
  power_spine: {
    id: 'power_spine',
    nameZh: '7节点贯通融合动力脊柱',
    nameEn: '7-Node Continuous Fusion Power Spine',
    material: '高温超导母线 + 双路高压液压主管 (Core.01–07)',
    specs: '机首至尾舱无断点连续柔性贯通 · 峰值输出 2.4 MW',
  },
  dorsal_hatches: {
    id: 'dorsal_hatches',
    nameZh: '可开启背甲检修舱盖',
    nameEn: 'Deployable Dorsal Maintenance Hatches',
    material: '工业奶白复合装甲板',
    specs: '液压双开 0°–78° · 检视内部动力脊柱与排渣螺旋',
  },
  hull_body: {
    id: 'hull_body',
    nameZh: '六节铰接重型承力机身 (S01–S06)',
    nameEn: '6-Bay Articulated Heavy Hull (S01–S06)',
    material: 'Q345D 箱梁承力架 + 奶白装甲蒙皮',
    specs: '6节全向球铰防尘波纹节 · 总长 11.4 m · 整备质量 18.0 t',
  },
  tail_cabin: {
    id: 'tail_cabin',
    nameZh: '尾部推进与发电稳定舱',
    nameEn: 'Tail Thruster & Power Generator Cabin',
    material: '防沙散热格栅 + 双尾推液压油缸',
    specs: '集成热管理散热器、主配电母排与尾锥稳姿器',
  },
};

for (const def of LEG_DEFS) {
  PART_CATALOG[def.id] = {
    id: def.id,
    nameZh: def.labelZh,
    nameEn: def.labelEn,
    material: 'Q345D 焊接箱梁大臂 + 镀铬液压缸 + 钨钢锚固爪',
    specs: '3-DOF 逆运动学 (L1=1.35m, L2=1.45m) · 支持尖足/履带足切换',
  };
}

// ============================================================================
// Main Builder: Build Complete Scene Assets & Centarion CX-9 Rig
// ============================================================================

export function buildCentarionWorld(scene) {
  // Global local clipping planes:
  //   [0] Subterranean sand burial clip plane (Fix 1)
  //   [1] Interactive Real-Time Section Cut plane (X / Y / Z axis)
  //   [2] 1:20 Manufacturing Layer-by-Layer Slicing clip plane
  const burialClipPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 100);
  const sectionClipPlane = new THREE.Plane(new THREE.Vector3(-1, 0, 0), 100);
  const mfgSlicePlane = new THREE.Plane(new THREE.Vector3(0, -1, 0), 100);
  const clipPlanes = [burialClipPlane, sectionClipPlane, mfgSlicePlane];

  // Subtle translucent Cantus teal section-plane indicator frame in 3D space
  const sectionHelperGroup = new THREE.Group();
  sectionHelperGroup.name = 'SectionPlaneVisualFrame';
  sectionHelperGroup.visible = false;
  scene.add(sectionHelperGroup);
  {
    const frameW = 13.5;
    const frameH = 5.4;
    const secFill = new THREE.Mesh(
      new THREE.PlaneGeometry(frameW, frameH),
      new THREE.MeshBasicMaterial({
        color: 0x0fb59b,
        transparent: true,
        opacity: 0.10,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    secFill.raycast = () => {};
    sectionHelperGroup.add(secFill);

    const secBorder = new THREE.LineLoop(
      new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(-frameW * 0.5, -frameH * 0.5, 0),
        new THREE.Vector3(frameW * 0.5, -frameH * 0.5, 0),
        new THREE.Vector3(frameW * 0.5, frameH * 0.5, 0),
        new THREE.Vector3(-frameW * 0.5, frameH * 0.5, 0),
      ]),
      new THREE.LineBasicMaterial({ color: 0x15cfa9, transparent: true, opacity: 0.88 })
    );
    secBorder.raycast = () => {};
    sectionHelperGroup.add(secBorder);
  }

  const armorTex = createArmorPanelTexture();
  const sandTex = createSandTextures();
  const dustTex = createDustSpriteTexture();

  // ---- Shared Clean Noise-Free PBR Materials (Fix 4) ----
  const materials = {
    // Cream-grey industrial armor plates (switches cleanly to glass in X-Ray mode)
    armorCream: new THREE.MeshStandardMaterial({
      color: 0xe6dfd1,
      map: armorTex,
      roughness: 0.44,
      metalness: 0.14,
      clippingPlanes: clipPlanes,
      clipShadows: true,
    }),
    armorTrim: new THREE.MeshStandardMaterial({
      color: 0xc2b9a7,
      roughness: 0.48,
      metalness: 0.22,
      clippingPlanes: clipPlanes,
      clipShadows: true,
    }),
    // Clean noise-free dark gunmetal/graphite (ZERO moire or high-frequency speckle)
    darkGunmetal: new THREE.MeshStandardMaterial({
      color: 0x262a31,
      roughness: 0.42,
      metalness: 0.78,
      clippingPlanes: clipPlanes,
      clipShadows: true,
    }),
    darkFrame: new THREE.MeshStandardMaterial({
      color: 0x1b1e24,
      roughness: 0.46,
      metalness: 0.72,
      clippingPlanes: clipPlanes,
      clipShadows: true,
    }),
    // Brushed chrome hydraulic rods
    chromeRod: new THREE.MeshStandardMaterial({
      color: 0xe2e7ec,
      roughness: 0.15,
      metalness: 0.95,
      clippingPlanes: clipPlanes,
      clipShadows: true,
    }),
    // Signature safety-orange (strictly 2 opposite cutterhead blades + subtle accents)
    safetyOrange: new THREE.MeshStandardMaterial({
      color: 0xe85a1c,
      roughness: 0.36,
      metalness: 0.24,
      clippingPlanes: clipPlanes,
      clipShadows: true,
    }),
    // Copper/bronze coupling collars
    copperRing: new THREE.MeshStandardMaterial({
      color: 0xb97c40,
      roughness: 0.32,
      metalness: 0.84,
      clippingPlanes: clipPlanes,
      clipShadows: true,
    }),
    // Tungsten-carbide cutter teeth & claw spikes
    carbideTooth: new THREE.MeshStandardMaterial({
      color: 0x3b4049,
      roughness: 0.28,
      metalness: 0.88,
      clippingPlanes: clipPlanes,
      clipShadows: true,
    }),
    // Sensor optical glass
    sensorGlass: new THREE.MeshStandardMaterial({
      color: 0x10222c,
      emissive: 0x0a3444,
      emissiveIntensity: 0.45,
      roughness: 0.08,
      metalness: 0.92,
      clippingPlanes: clipPlanes,
    }),
    // Continuous glowing amber-orange power spine & 7 physical reactor cores (Fix 2)
    spineCoreGlow: new THREE.MeshStandardMaterial({
      color: 0xff8b24,
      emissive: 0xff6200,
      emissiveIntensity: 2.35,
      roughness: 0.22,
      metalness: 0.18,
      clippingPlanes: clipPlanes,
    }),
    spineHalo: new THREE.MeshBasicMaterial({
      color: 0xff9a2e,
      transparent: true,
      opacity: 0.28,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      clippingPlanes: clipPlanes,
    }),
    hydraulicHose: new THREE.MeshStandardMaterial({
      color: 0x3a3028,
      roughness: 0.55,
      metalness: 0.35,
      clippingPlanes: clipPlanes,
    }),
    // Internal machined helical spoil auger
    augerSteel: new THREE.MeshStandardMaterial({
      color: 0xb8c4d0,
      emissive: 0x162430,
      emissiveIntensity: 0.22,
      roughness: 0.24,
      metalness: 0.84,
      side: THREE.DoubleSide,
      clippingPlanes: clipPlanes,
    }),
    // Translucent structural glass material for X-Ray mode (Fix 2)
    armorXrayGlass: new THREE.MeshPhysicalMaterial({
      color: 0xd9e4ec,
      roughness: 0.16,
      metalness: 0.08,
      transparent: true,
      opacity: 0.21,
      depthWrite: false,
      side: THREE.DoubleSide,
      clippingPlanes: clipPlanes,
    }),
    // Selection highlight crisp Cantus teal/cyan edge material (Fix 3: edge overlay ONLY, zero tint!)
    selectEdgeMat: new THREE.LineBasicMaterial({
      color: 0x14f1d9,
      transparent: true,
      opacity: 0.98,
      depthTest: true,
      clippingPlanes: clipPlanes,
    }),
    // Subtle structural wireframe shown in X-Ray mode
    xrayEdgeMat: new THREE.LineBasicMaterial({
      color: 0x8db2c9,
      transparent: true,
      opacity: 0.42,
      depthTest: true,
      clippingPlanes: clipPlanes,
    }),
  };

  // Registries for zero-tint selection, X-Ray toggling, and color verification
  const partMeshes = {};       // partId -> Mesh[]
  const partEdgeOverlays = {}; // partId -> LineSegments[]
  const armorShellMeshes = []; // meshes that become translucent glass in X-Ray mode
  const xrayWireLines = [];    // structural bevel wireframes visible in X-Ray mode
  const materialOriginalHex = new WeakMap();

  Object.values(materials).forEach((m) => {
    if (m.color) materialOriginalHex.set(m, m.color.getHex());
  });

  function registerMesh(mesh, partId, { isOuterArmor = false, addEdgeHighlight = true, castShadow = true, receiveShadow = true } = {}) {
    mesh.castShadow = castShadow;
    mesh.receiveShadow = receiveShadow;
    mesh.userData.partId = partId;
    mesh.userData.originalMaterial = mesh.material;
    mesh.userData.originalColorHex = mesh.material && mesh.material.color ? mesh.material.color.getHex() : null;

    if (!partMeshes[partId]) partMeshes[partId] = [];
    partMeshes[partId].push(mesh);

    if (addEdgeHighlight) {
      const edgesGeo = new THREE.EdgesGeometry(mesh.geometry, 26);
      const selLine = new THREE.LineSegments(edgesGeo, materials.selectEdgeMat);
      selLine.visible = false;
      selLine.raycast = () => {}; // never intercept raycast clicks
      selLine.renderOrder = 8;
      mesh.add(selLine);
      if (!partEdgeOverlays[partId]) partEdgeOverlays[partId] = [];
      partEdgeOverlays[partId].push(selLine);

      if (isOuterArmor) {
        const xrayLine = new THREE.LineSegments(edgesGeo, materials.xrayEdgeMat);
        xrayLine.visible = false;
        xrayLine.raycast = () => {};
        mesh.add(xrayLine);
        xrayWireLines.push(xrayLine);
      }
    }

    if (isOuterArmor) {
      armorShellMeshes.push(mesh);
    }
    return mesh;
  }

  // ============================================================================
  // 1. Sunlit Desert Dune Sand Terrain & Atmospheric Sky (Fix 1)
  // ============================================================================
  const envGroup = new THREE.Group();
  envGroup.name = 'DesertEnvironment';
  scene.add(envGroup);

  const terrainSize = 180;
  const terrainSegs = 96;
  const terrainGeo = new THREE.PlaneGeometry(terrainSize, terrainSize, terrainSegs, terrainSegs);
  terrainGeo.rotateX(-Math.PI / 2);

  const terrainMat = new THREE.MeshStandardMaterial({
    color: 0xe6cfa4,
    map: sandTex.map,
    bumpMap: sandTex.bumpMap,
    bumpScale: 0.08,
    roughness: 0.90,
    metalness: 0.0,
  });

  const terrainMesh = new THREE.Mesh(terrainGeo, terrainMat);
  terrainMesh.receiveShadow = true;
  terrainMesh.name = 'DesertSandTerrain';
  envGroup.add(terrainMesh);

  function updateTerrainSurface(scrollZ) {
    const pos = terrainGeo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const z = pos.getZ(i);
      pos.setY(i, terrainHeight(x, z, scrollZ));
    }
    pos.needsUpdate = true;
    terrainGeo.computeVertexNormals();
    // Scroll sand texture at exact physical meter ratio so planted feet NEVER slide!
    const metersPerTile = terrainSize / 22;
    sandTex.map.offset.y = -(scrollZ / metersPerTile);
    sandTex.bumpMap.offset.y = -(scrollZ / metersPerTile);
  }
  updateTerrainSurface(0);

  // Subtle scale reference tracks & desert rock outcrops outside working zone
  const rockMat = new THREE.MeshStandardMaterial({ color: 0x9b8668, roughness: 0.92, metalness: 0.04 });
  const rockPositions = [
    [-11.5, 8.2, 0.9], [12.8, 6.4, 1.2], [-13.2, -7.8, 1.3],
    [10.8, -9.5, 0.85], [-8.5, 14.5, 1.1], [15.0, -2.5, 1.5],
  ];
  const rockGeo = new THREE.DodecahedronGeometry(1, 1);
  for (const [rx, rz, rs] of rockPositions) {
    const rock = new THREE.Mesh(rockGeo, rockMat);
    rock.scale.set(rs * 1.4, rs * 0.55, rs * 1.1);
    rock.position.set(rx, terrainHeight(rx, rz, 0) + rs * 0.12, rz);
    rock.rotation.set(0.3, rx * 0.7, 0.2);
    rock.castShadow = true;
    rock.receiveShadow = true;
    envGroup.add(rock);
  }

  // Dynamic Excavation Sand-Collar Burial Berm (appears smoothly during burrowing dive!)
  const burialBermGroup = new THREE.Group();
  burialBermGroup.visible = false;
  envGroup.add(burialBermGroup);

  const bermOuterGeo = new THREE.TorusGeometry(1.72, 0.52, 16, 40);
  bermOuterGeo.rotateX(Math.PI / 2);
  // Sculpt irregular natural displaced soil berm
  const bPos = bermOuterGeo.attributes.position;
  for (let i = 0; i < bPos.count; i++) {
    const vx = bPos.getX(i);
    const vy = bPos.getY(i);
    const vz = bPos.getZ(i);
    const ang = Math.atan2(vz, vx);
    const bump = 1.0 + 0.16 * Math.sin(ang * 5) + 0.10 * Math.cos(ang * 9);
    bPos.setXYZ(i, vx * bump, Math.max(-0.15, vy * (0.72 + 0.25 * Math.sin(ang * 3))), vz * bump);
  }
  bermOuterGeo.computeVertexNormals();
  const bermMat = new THREE.MeshStandardMaterial({
    color: 0xc8aa78,
    map: sandTex.map,
    bumpMap: sandTex.bumpMap,
    bumpScale: 0.14,
    roughness: 0.94,
    metalness: 0.0,
  });
  const bermMesh = new THREE.Mesh(bermOuterGeo, bermMat);
  bermMesh.receiveShadow = true;
  bermMesh.castShadow = true;
  burialBermGroup.add(bermMesh);

  // Dark subterranean tunnel bore shadow disc inside the sand berm
  const boreHoleGeo = new THREE.CircleGeometry(1.48, 32);
  boreHoleGeo.rotateX(-Math.PI / 2);
  const boreHoleMat = new THREE.MeshBasicMaterial({ color: 0x1a150f });
  const boreHoleMesh = new THREE.Mesh(boreHoleGeo, boreHoleMat);
  boreHoleMesh.position.y = 0.04;
  burialBermGroup.add(boreHoleMesh);

  // ============================================================================
  // 2. Centarion CX-9 Root Assembly
  // ============================================================================
  const rigRoot = new THREE.Group();
  rigRoot.name = 'CentarionCX9_Rig';
  scene.add(rigRoot);

  // ---- Helper: Build 1 Physical Ribbed Cylindrical Reactor Core (Core.01..07) ----
  const reactorCores = [];
  function createReactorCore(stationIndex) {
    const g = new THREE.Group();
    g.name = RIG_SPEC.coreStations[stationIndex].id;

    // Central glowing plasma core drum
    const coreCyl = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.56, 20), materials.spineCoreGlow);
    coreCyl.rotation.x = Math.PI / 2;
    registerMesh(coreCyl, 'power_spine', { addEdgeHighlight: true, castShadow: false });
    g.add(coreCyl);

    // Outer translucent amber glow sheath
    const haloCyl = new THREE.Mesh(new THREE.CylinderGeometry(0.33, 0.33, 0.62, 16), materials.spineHalo);
    haloCyl.rotation.x = Math.PI / 2;
    haloCyl.raycast = () => {};
    g.add(haloCyl);

    // 4 ribbed dark containment rings + 2 copper end flanges
    for (const rz of [-0.24, -0.08, 0.08, 0.24]) {
      const rib = new THREE.Mesh(
        new THREE.TorusGeometry(0.28, 0.032, 10, 22),
        Math.abs(rz) > 0.2 ? materials.copperRing : materials.darkGunmetal
      );
      rib.position.z = rz;
      registerMesh(rib, 'power_spine', { addEdgeHighlight: false, castShadow: false });
      g.add(rib);
    }

    reactorCores.push(g);
    return g;
  }

  // ============================================================================
  // 3. Articulated Head + Ø2.4m 18-Blade Rotary Cutterhead + Mandibles + 3-Tier Helmet
  // ============================================================================
  const headGroup = new THREE.Group();
  headGroup.name = 'HeadAssembly';
  rigRoot.add(headGroup);

  // Head main dark gimbal frame & cylindrical gear housing
  const headGearHousing = new THREE.Mesh(new THREE.CylinderGeometry(0.86, 0.94, 1.05, 24), materials.darkGunmetal);
  headGearHousing.rotation.x = Math.PI / 2;
  headGearHousing.position.set(0, -0.04, 0.18);
  registerMesh(headGearHousing, 'hull_body', { isOuterArmor: false });
  headGroup.add(headGearHousing);

  // Head side armored cheek plates + optical LiDAR sensor pods (clean dark reflective lenses)
  for (const s of [-1, 1]) {
    const cheek = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.88, 1.08), materials.armorCream);
    cheek.position.set(s * 0.96, 0.04, 0.18);
    cheek.rotation.z = -s * 0.16;
    registerMesh(cheek, 'head_helmet', { isOuterArmor: true });
    headGroup.add(cheek);

    const sensorHousing = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.24, 0.34), materials.darkGunmetal);
    sensorHousing.position.set(s * 0.88, 0.44, 0.56);
    registerMesh(sensorHousing, 'head_helmet', { isOuterArmor: false });
    headGroup.add(sensorHousing);

    const lens = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.06, 16), materials.sensorGlass);
    lens.rotation.x = Math.PI / 2;
    lens.position.set(s * 0.88, 0.44, 0.74);
    registerMesh(lens, 'head_helmet', { addEdgeHighlight: false });
    headGroup.add(lens);
  }

  // Core.01 inside head gimbal
  const core01 = createReactorCore(0);
  core01.position.set(0, 0.18, -0.05);
  headGroup.add(core01);

  // 3-Tier Deployable Armored Helmet Cowls (Head.Helmet.1..3)
  const helmetTiers = [];
  const helmetConfigs = [
    { z: -0.18, r: 1.06, len: 0.62, y: 0.24, liftDir: [0, 0.65, -0.35] },
    { z: 0.32, r: 1.02, len: 0.58, y: 0.22, liftDir: [0, 0.85, 0.15] },
    { z: 0.78, r: 0.96, len: 0.50, y: 0.18, liftDir: [0, 1.05, 0.58] },
  ];
  helmetConfigs.forEach((cfg, idx) => {
    const tierGroup = new THREE.Group();
    tierGroup.name = `Head.Helmet.${idx + 1}`;
    tierGroup.position.set(0, cfg.y, cfg.z);
    tierGroup.userData.basePos = new THREE.Vector3(0, cfg.y, cfg.z);
    tierGroup.userData.explodeVec = new THREE.Vector3(...cfg.liftDir);

    // Crisp faceted armored hood with 3 angled industrial cream plates
    const topPlate = new THREE.Mesh(new THREE.BoxGeometry(1.38 - idx * 0.08, 0.16, cfg.len), materials.armorCream);
    topPlate.position.set(0, 0.66 - idx * 0.03, 0);
    registerMesh(topPlate, 'head_helmet', { isOuterArmor: true });
    tierGroup.add(topPlate);

    for (const s of [-1, 1]) {
      const flankPlate = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.14, cfg.len * 0.96), materials.armorCream);
      flankPlate.position.set(s * (0.86 - idx * 0.04), 0.40 - idx * 0.02, 0);
      flankPlate.rotation.z = -s * 0.72;
      registerMesh(flankPlate, 'head_helmet', { isOuterArmor: true });
      tierGroup.add(flankPlate);
    }

    // Dark recessed vent rib along dorsal spine
    const vent = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.08, cfg.len * 0.78), materials.darkGunmetal);
    vent.position.set(0, 0.76 - idx * 0.03, 0);
    registerMesh(vent, 'head_helmet', { isOuterArmor: false });
    tierGroup.add(vent);

    headGroup.add(tierGroup);
    helmetTiers.push(tierGroup);
  });

  // Twin Articulated Clamping Mandibles (Head.Mandible.L / R)
  const mandibles = [];
  for (const s of [-1, 1]) {
    const mGroup = new THREE.Group();
    mGroup.name = s < 0 ? 'Head.Mandible.L' : 'Head.Mandible.R';
    mGroup.position.set(s * 1.02, -0.22, 0.72);
    mGroup.userData.side = s;
    mGroup.userData.basePos = mGroup.position.clone();

    // Main curved forged jaw arm
    const jawBase = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.34, 0.95), materials.armorTrim);
    jawBase.position.set(s * 0.16, 0, 0.42);
    jawBase.rotation.y = -s * 0.18;
    registerMesh(jawBase, 'head_mandibles', { isOuterArmor: false });
    mGroup.add(jawBase);

    const jawTip = new THREE.Mesh(new THREE.BoxGeometry(0.20, 0.28, 0.64), materials.darkGunmetal);
    jawTip.position.set(s * 0.10, -0.02, 1.06);
    jawTip.rotation.y = s * 0.34;
    registerMesh(jawTip, 'head_mandibles', { isOuterArmor: false });
    mGroup.add(jawTip);

    // 3 tungsten-carbide crushing teeth on inner jaw edge
    for (let t = 0; t < 3; t++) {
      const tooth = new THREE.Mesh(new THREE.ConeGeometry(0.055, 0.18, 6), materials.carbideTooth);
      tooth.rotation.z = s * Math.PI * 0.5;
      tooth.position.set(s * 0.01, -0.02, 0.72 + t * 0.22);
      registerMesh(tooth, 'head_mandibles', { addEdgeHighlight: false });
      mGroup.add(tooth);
    }

    // Mini chrome hydraulic jaw actuator
    const actRod = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.55, 12), materials.chromeRod);
    actRod.rotation.x = Math.PI / 2;
    actRod.position.set(s * 0.32, 0.08, 0.24);
    registerMesh(actRod, 'head_mandibles', { addEdgeHighlight: false });
    mGroup.add(actRod);

    headGroup.add(mGroup);
    mandibles.push(mGroup);
  }

  // Twin Brushed-Chrome Axial Cutterhead Feed Cylinders (0.00..0.85 m stroke!)
  const feedCylinders = [];
  for (const s of [-1, 1]) {
    const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.95, 16), materials.darkGunmetal);
    barrel.rotation.x = Math.PI / 2;
    barrel.position.set(s * 0.58, -0.06, 0.45);
    registerMesh(barrel, 'cutterhead', { addEdgeHighlight: false });
    headGroup.add(barrel);

    const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 1.25, 16), materials.chromeRod);
    rod.rotation.x = Math.PI / 2;
    rod.position.set(s * 0.58, -0.06, 0.88);
    registerMesh(rod, 'cutterhead', { addEdgeHighlight: false });
    headGroup.add(rod);
    feedCylinders.push({ rod, side: s });
  }

  // Cutterhead Axial Feed Carriage + Ø2.40 m 18-Blade Rotary Cutterhead
  const cutterFeedGroup = new THREE.Group();
  cutterFeedGroup.name = 'CutterFeedCarriage';
  cutterFeedGroup.position.set(0, -0.04, 1.08); // world z = 4.12 + 1.08 = 5.20 m at feed=0
  headGroup.add(cutterFeedGroup);

  const cutterRotorGroup = new THREE.Group();
  cutterRotorGroup.name = 'RotaryCutterhead_18Blade';
  cutterFeedGroup.add(cutterRotorGroup);

  // Explicit 42CrMo Hollow Main Drive Shaft (Ø320 m6 / Ø380 collar / Ø90 hollow bore / Ø680 flange)
  // Scales radially in real time with Parametric CAD SHAFT_OD_MM slider & shows clearly under X-Ray/Section/CNC!
  const mainShaftGroup = new THREE.Group();
  mainShaftGroup.name = 'MainDriveShaft_42CrMo';
  cutterFeedGroup.add(mainShaftGroup);
  {
    const frontFlange = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.12, 24), materials.copperRing);
    frontFlange.rotation.x = Math.PI / 2;
    frontFlange.position.z = -0.22;
    registerMesh(frontFlange, 'cutterhead', { addEdgeHighlight: false });
    mainShaftGroup.add(frontFlange);

    const shaftMain = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 1.48, 24), materials.chromeRod);
    shaftMain.rotation.x = Math.PI / 2;
    shaftMain.position.z = -0.96;
    registerMesh(shaftMain, 'cutterhead', { isOuterArmor: false });
    mainShaftGroup.add(shaftMain);

    const thrustCollar = new THREE.Mesh(new THREE.CylinderGeometry(0.195, 0.195, 0.22, 24), materials.darkGunmetal);
    thrustCollar.rotation.x = Math.PI / 2;
    thrustCollar.position.z = -0.78;
    registerMesh(thrustCollar, 'cutterhead', { addEdgeHighlight: false });
    mainShaftGroup.add(thrustCollar);

    const hollowBore = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 1.54, 14), materials.darkFrame);
    hollowBore.rotation.x = Math.PI / 2;
    hollowBore.position.z = -0.96;
    registerMesh(hollowBore, 'cutterhead', { addEdgeHighlight: false, castShadow: false });
    mainShaftGroup.add(hollowBore);
  }

  // Heavy machined dark gunmetal rotor drum & deep slag intake backing (Fix 4: clean smooth PBR!)
  const rotorDrum = new THREE.Mesh(new THREE.CylinderGeometry(1.16, 1.12, 0.34, 36), materials.darkGunmetal);
  rotorDrum.rotation.x = Math.PI / 2;
  rotorDrum.position.z = -0.08;
  registerMesh(rotorDrum, 'cutterhead', { isOuterArmor: false });
  cutterRotorGroup.add(rotorDrum);

  // Recessed dark slag throat ring
  const throatRing = new THREE.Mesh(new THREE.TorusGeometry(0.84, 0.14, 14, 36), materials.darkFrame);
  throatRing.position.z = 0.02;
  registerMesh(throatRing, 'cutterhead', { addEdgeHighlight: false });
  cutterRotorGroup.add(throatRing);

  // Outer Hardox armored shroud rim
  const outerRim = new THREE.Mesh(new THREE.TorusGeometry(1.18, 0.075, 12, 36), materials.armorCream);
  outerRim.position.z = 0.06;
  registerMesh(outerRim, 'cutterhead', { isOuterArmor: false });
  cutterRotorGroup.add(outerRim);

  // 18 Heavy Angled Radial Cutter Blades (16 cream-grey Hardox + 2 opposite signature safety-orange!)
  const bladeCount = RIG_SPEC.cutter.bladeCount;
  const bladeGeo = new THREE.BoxGeometry(0.14, 0.84, 0.24);
  const pickGeo = new THREE.ConeGeometry(0.036, 0.14, 6);
  pickGeo.rotateX(Math.PI / 2);

  for (let i = 0; i < bladeCount; i++) {
    const angle = (i / bladeCount) * Math.PI * 2;
    const isOrangeAccent = RIG_SPEC.cutter.orangeBladeIndices.includes(i);

    const bladePivot = new THREE.Group();
    bladePivot.rotation.z = angle;

    const bladeMat = isOrangeAccent ? materials.safetyOrange : materials.armorCream;
    const blade = new THREE.Mesh(bladeGeo, bladeMat);
    blade.position.set(0.06, 0.74, 0.14);
    blade.rotation.y = 0.28; // aggressive cutting rake angle
    blade.rotation.z = -0.14;
    registerMesh(blade, 'cutterhead', { isOuterArmor: false });
    bladePivot.add(blade);

    // Dark recessed blade slot rib behind each blade
    const slotRib = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.78, 0.16), materials.darkFrame);
    slotRib.position.set(-0.07, 0.72, 0.06);
    registerMesh(slotRib, 'cutterhead', { addEdgeHighlight: false });
    bladePivot.add(slotRib);

    // 4 tungsten-carbide pick teeth per blade
    for (let k = 0; k < 4; k++) {
      const pick = new THREE.Mesh(pickGeo, materials.carbideTooth);
      pick.position.set(0.09, 0.44 + k * 0.21, 0.28);
      registerMesh(pick, 'cutterhead', { addEdgeHighlight: false });
      bladePivot.add(pick);
    }

    cutterRotorGroup.add(bladePivot);
  }

  // Central Conical Nose Auger Bit (z ≈ +5.20..+5.90 m)
  const noseCone = new THREE.Mesh(new THREE.ConeGeometry(0.38, 0.72, 18), materials.darkGunmetal);
  noseCone.rotation.x = Math.PI / 2;
  noseCone.position.z = 0.36;
  registerMesh(noseCone, 'cutterhead', { isOuterArmor: false });
  cutterRotorGroup.add(noseCone);

  const noseTipRing = new THREE.Mesh(new THREE.TorusGeometry(0.37, 0.045, 10, 24), materials.copperRing);
  noseTipRing.position.z = 0.08;
  registerMesh(noseTipRing, 'cutterhead', { addEdgeHighlight: false });
  cutterRotorGroup.add(noseTipRing);

  // Spiral cutting fluting ribs on nose cone
  for (let s = 0; s < 3; s++) {
    const a0 = (s / 3) * Math.PI * 2;
    const ribPts = [];
    for (let j = 0; j <= 10; j++) {
      const t = j / 10;
      const rad = lerp(0.38, 0.04, t);
      const ang = a0 + t * Math.PI * 1.4;
      ribPts.push(new THREE.Vector3(Math.cos(ang) * rad, Math.sin(ang) * rad, 0.05 + t * 0.64));
    }
    const ribCurve = new THREE.CatmullRomCurve3(ribPts);
    const ribMesh = new THREE.Mesh(new THREE.TubeGeometry(ribCurve, 14, 0.028, 6, false), materials.carbideTooth);
    registerMesh(ribMesh, 'cutterhead', { addEdgeHighlight: false });
    cutterRotorGroup.add(ribMesh);
  }

  // ============================================================================
  // 4. Articulated 6-Bay Heavy Body (S01..S06) + Hinged Dorsal Lids + 7-Node Cores
  // ============================================================================
  const bayGroups = [];
  const dorsalLids = []; // { mesh, side, bayIndex }

  for (let i = 0; i < 6; i++) {
    const bay = new THREE.Group();
    bay.name = `Hull_S0${i + 1}`;
    rigRoot.add(bay);

    // Twin lateral structural box rails leaving a real open central bore tunnel for the spinning auger & power spine!
    for (const s of [-1, 1]) {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.56, 0.98), materials.darkGunmetal);
      rail.position.set(s * 0.68, -0.26, 0);
      registerMesh(rail, 'hull_body', { isOuterArmor: true });
      bay.add(rail);
    }
    const troughFloor = new THREE.Mesh(new THREE.BoxGeometry(1.16, 0.12, 0.96), materials.darkFrame);
    troughFloor.position.set(0, -0.56, 0);
    registerMesh(troughFloor, 'hull_body', { isOuterArmor: true });
    bay.add(troughFloor);

    // Ventral skid belly plate
    const belly = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.14, 1.04), materials.armorTrim);
    belly.position.set(0, -0.68, 0);
    registerMesh(belly, 'hull_body', { isOuterArmor: true });
    bay.add(belly);

    // Left & right sloped cream-grey armored hull side walls (become glass in X-Ray!)
    for (const s of [-1, 1]) {
      const sideUpper = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.72, 1.04), materials.armorCream);
      sideUpper.position.set(s * 0.94, 0.24, 0);
      sideUpper.rotation.z = -s * 0.22;
      registerMesh(sideUpper, 'hull_body', { isOuterArmor: true });
      bay.add(sideUpper);

      const sideLower = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.56, 0.98), materials.armorTrim);
      sideLower.position.set(s * 0.90, -0.32, 0);
      sideLower.rotation.z = s * 0.18;
      registerMesh(sideLower, 'hull_body', { isOuterArmor: true });
      bay.add(sideLower);

      // Clean dark recessed side louver grille
      const louver = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.28, 0.56), materials.darkFrame);
      louver.position.set(s * 1.03, 0.22, 0);
      louver.rotation.z = -s * 0.22;
      registerMesh(louver, 'hull_body', { addEdgeHighlight: false });
      bay.add(louver);

      // Hip turret mounting boss collar (copper + gunmetal flange)
      const hipBoss = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.28, 0.16, 16), materials.copperRing);
      hipBoss.rotation.z = Math.PI / 2;
      hipBoss.position.set(s * 1.00, RIG_SPEC.hipLocalY, 0);
      registerMesh(hipBoss, 'hull_body', { addEdgeHighlight: false });
      bay.add(hipBoss);
    }

    // Inter-bay flexible accordion dust-seal bellows ring (connects to next bay)
    const bellows = new THREE.Mesh(new THREE.CylinderGeometry(0.84, 0.84, 0.26, 20), materials.darkFrame);
    bellows.rotation.x = Math.PI / 2;
    bellows.position.set(0, -0.02, 0.60);
    registerMesh(bellows, 'hull_body', { isOuterArmor: true, addEdgeHighlight: false });
    bay.add(bellows);

    // Copper structural divider rib ring
    const ribRing = new THREE.Mesh(new THREE.TorusGeometry(0.86, 0.032, 8, 24), materials.copperRing);
    ribRing.position.set(0, -0.02, 0.52);
    registerMesh(ribRing, 'hull_body', { addEdgeHighlight: false });
    bay.add(ribRing);

    // Hinged twin deployable dorsal maintenance lids (click/open or explode to expose spine!)
    for (const s of [-1, 1]) {
      const hinge = new THREE.Group();
      hinge.position.set(s * 0.84, 0.58, 0);
      bay.add(hinge);

      const lid = new THREE.Mesh(new THREE.BoxGeometry(0.80, 0.12, 0.98), materials.armorCream);
      lid.position.set(-s * 0.40, 0.08, 0);
      lid.rotation.z = s * 0.14;
      registerMesh(lid, 'dorsal_hatches', { isOuterArmor: true });
      hinge.add(lid);

      // Dorsal reinforcement handle bar
      const bar = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.05, 0.10), materials.darkGunmetal);
      bar.position.set(-s * 0.36, 0.16, 0.24);
      bar.rotation.z = s * 0.14;
      registerMesh(bar, 'dorsal_hatches', { addEdgeHighlight: false });
      hinge.add(bar);

      dorsalLids.push({ hinge, side: s, bayIndex: i, baseY: 0.58 });
    }

    // Physical Ribbed Cylindrical Reactor Core inside each bay (Core.02..07!)
    const core = createReactorCore(i + 1);
    core.position.set(0, 0.28, 0);
    bay.add(core);

    bayGroups.push(bay);
  }

  // ============================================================================
  // 5. Tail Thruster & Power Generator Cabin (z = -3.4..-5.5 m)
  // ============================================================================
  const tailGroup = new THREE.Group();
  tailGroup.name = 'TailPowerCabin';
  rigRoot.add(tailGroup);

  const tailMain = new THREE.Mesh(new THREE.BoxGeometry(1.74, 1.18, 1.32), materials.armorCream);
  tailMain.position.set(0, 0.04, -0.62);
  registerMesh(tailMain, 'tail_cabin', { isOuterArmor: true });
  tailGroup.add(tailMain);

  // Tapered rear stabilizer cone
  const tailCone = new THREE.Mesh(new THREE.ConeGeometry(0.82, 1.18, 8), materials.armorTrim);
  tailCone.rotation.x = -Math.PI / 2;
  tailCone.rotation.y = Math.PI / 8;
  tailCone.position.set(0, -0.02, -1.78);
  registerMesh(tailCone, 'tail_cabin', { isOuterArmor: true });
  tailGroup.add(tailCone);

  // Rear dark cooling exhaust louvers
  for (let l = 0; l < 4; l++) {
    const fin = new THREE.Mesh(new THREE.BoxGeometry(1.26, 0.08, 0.24), materials.darkGunmetal);
    fin.position.set(0, 0.64, -0.26 - l * 0.24);
    fin.rotation.x = -0.35;
    registerMesh(fin, 'tail_cabin', { addEdgeHighlight: false });
    tailGroup.add(fin);
  }

  // Twin rear hydraulic thruster / stabilizer cylinders + amber beacon pods
  for (const s of [-1, 1]) {
    const thrustCyl = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.16, 1.05, 16), materials.darkGunmetal);
    thrustCyl.rotation.x = Math.PI / 2;
    thrustCyl.position.set(s * 0.88, -0.18, -0.75);
    registerMesh(thrustCyl, 'tail_cabin', { isOuterArmor: false });
    tailGroup.add(thrustCyl);

    const thrustNozzle = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.14, 0.34, 16), materials.chromeRod);
    thrustNozzle.rotation.x = Math.PI / 2;
    thrustNozzle.position.set(s * 0.88, -0.18, -1.38);
    registerMesh(thrustNozzle, 'tail_cabin', { addEdgeHighlight: false });
    tailGroup.add(thrustNozzle);

    const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.08, 12, 12), materials.spineCoreGlow);
    beacon.position.set(s * 0.68, 0.68, -1.16);
    registerMesh(beacon, 'tail_cabin', { addEdgeHighlight: false });
    tailGroup.add(beacon);
  }

  // ============================================================================
  // 6. Continuous Unbroken Glowing Power Spine Conduit + Twin Hydraulic Hoses (Fix 2)
  // ============================================================================
  const spineDynamicGroup = new THREE.Group();
  spineDynamicGroup.name = 'ContinuousPowerSpine';
  rigRoot.add(spineDynamicGroup);

  const spineTubeMesh = new THREE.Mesh(new THREE.BufferGeometry(), materials.spineCoreGlow);
  spineTubeMesh.name = 'PowerSpineConduit';
  spineTubeMesh.castShadow = false;
  spineTubeMesh.userData.partId = 'power_spine';
  spineDynamicGroup.add(spineTubeMesh);

  const spineHaloMesh = new THREE.Mesh(new THREE.BufferGeometry(), materials.spineHalo);
  spineHaloMesh.name = 'PowerSpineGlowHalo';
  spineHaloMesh.raycast = () => {};
  spineDynamicGroup.add(spineHaloMesh);

  const manifoldHoseL = new THREE.Mesh(new THREE.BufferGeometry(), materials.hydraulicHose);
  const manifoldHoseR = new THREE.Mesh(new THREE.BufferGeometry(), materials.hydraulicHose);
  manifoldHoseL.userData.partId = 'power_spine';
  manifoldHoseR.userData.partId = 'power_spine';
  spineDynamicGroup.add(manifoldHoseL, manifoldHoseR);

  // Track last spine signature to avoid unnecessary GPU geometry churn when completely static
  let lastSpineKey = '';
  function updateContinuousPowerSpine(kinematics, explodeRatio) {
    const pts = [];
    const ptsL = [];
    const ptsR = [];

    // 9 continuous control points: Cutterhead Drive Manifold -> Core.01..07 -> Tail Turbine
    const head = kinematics.head;
    const hcp = Math.cos(head.pitch);
    const hsp = Math.sin(head.pitch);
    // Point 0: Cutterhead drive manifold
    pts.push(new THREE.Vector3(head.x, head.y + 0.14 * hcp - 0.68 * hsp, head.z + 0.14 * hsp + 0.68 * hcp));
    // Point 1: Core.01 (head)
    pts.push(new THREE.Vector3(head.x, head.y + 0.18 * hcp, head.z + 0.18 * hsp));
    // Points 2..7: Core.02..07 (bays S01..S06)
    for (const bay of kinematics.bays) {
      const cp = Math.cos(bay.pitch);
      const sp = Math.sin(bay.pitch);
      pts.push(new THREE.Vector3(bay.x, bay.y + 0.28 * cp, bay.z + 0.28 * sp));
    }
    // Point 8: Tail generator intake (pulls slightly back in explode mode while staying connected!)
    const tail = kinematics.tail;
    const tcp = Math.cos(tail.pitch);
    const tsp = Math.sin(tail.pitch);
    const tailExt = -0.82 - explodeRatio * 0.55;
    pts.push(new THREE.Vector3(tail.x, tail.y + 0.16 * tcp - tailExt * tsp, tail.z + 0.16 * tsp + tailExt * tcp));

    const key = pts.map((p) => `${p.x.toFixed(3)},${p.y.toFixed(3)},${p.z.toFixed(3)}`).join('|');
    if (key === lastSpineKey) return;
    lastSpineKey = key;

    for (const p of pts) {
      ptsL.push(new THREE.Vector3(p.x - 0.36, p.y - 0.08, p.z));
      ptsR.push(new THREE.Vector3(p.x + 0.36, p.y - 0.08, p.z));
    }

    const curve = new THREE.CatmullRomCurve3(pts);
    const curveL = new THREE.CatmullRomCurve3(ptsL);
    const curveR = new THREE.CatmullRomCurve3(ptsR);

    if (spineTubeMesh.geometry) spineTubeMesh.geometry.dispose();
    if (spineHaloMesh.geometry) spineHaloMesh.geometry.dispose();
    if (manifoldHoseL.geometry) manifoldHoseL.geometry.dispose();
    if (manifoldHoseR.geometry) manifoldHoseR.geometry.dispose();

    spineTubeMesh.geometry = new THREE.TubeGeometry(curve, 56, 0.105, 12, false);
    spineHaloMesh.geometry = new THREE.TubeGeometry(curve, 48, 0.185, 10, false);
    manifoldHoseL.geometry = new THREE.TubeGeometry(curveL, 40, 0.044, 8, false);
    manifoldHoseR.geometry = new THREE.TubeGeometry(curveR, 40, 0.044, 8, false);
  }

  // ============================================================================
  // 7. Internal Helical Spoil-Extraction Auger Screw (Mechanically Coupled 1.25:1)
  // ============================================================================
  const augerMountGroup = new THREE.Group();
  augerMountGroup.name = 'InternalAugerMount';
  rigRoot.add(augerMountGroup);

  const augerRotorGroup = new THREE.Group();
  augerRotorGroup.name = 'HelicalAugerRotor';
  augerMountGroup.add(augerRotorGroup);

  const augerShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.125, 0.125, 6.45, 16), materials.darkGunmetal);
  augerShaft.rotation.x = Math.PI / 2;
  registerMesh(augerShaft, 'auger_screw', { isOuterArmor: false, castShadow: false });
  augerRotorGroup.add(augerShaft);

  const augerFlightGeo = buildHelicalAugerGeometry({
    length: 6.1,
    shaftRadius: 0.125,
    outerRadius: 0.35,
    turns: 8.0,
    segments: 220,
    thickness: 0.036,
  });
  const augerFlightMesh = new THREE.Mesh(augerFlightGeo, materials.augerSteel);
  registerMesh(augerFlightMesh, 'auger_screw', { isOuterArmor: false, castShadow: false });
  augerRotorGroup.add(augerFlightMesh);

  // ============================================================================
  // 8. 12 Heavy Articulated Hydraulic Anchor Legs (leg_L1..L6, leg_R1..R6)
  // ============================================================================
  const legGrabProxyMat = new THREE.MeshBasicMaterial({ transparent: true, opacity: 0.0, depthWrite: false });
  const legGrabGeo = new THREE.CylinderGeometry(0.24, 0.28, 1.32, 8);
  const legRigs = {};
  const { L0, L1, L2 } = RIG_SPEC.leg;

  for (const def of LEG_DEFS) {
    const bay = bayGroups[def.bayIndex];

    // Mount uses rotation.y = Math.PI on left side (NEVER negative scale!)
    const mount = new THREE.Group();
    mount.name = `LegMount_${def.id}`;
    mount.position.set(def.hipX, RIG_SPEC.hipLocalY, 0);
    mount.rotation.y = def.side < 0 ? Math.PI : 0;
    bay.add(mount);

    // Hip Yaw Turret (local +X is outward, +Y is up)
    const turret = new THREE.Group();
    turret.name = `HipTurret_${def.id}`;
    mount.add(turret);

    const turretDrum = new THREE.Mesh(new THREE.CylinderGeometry(0.20, 0.22, 0.34, 16), materials.darkGunmetal);
    registerMesh(turretDrum, def.id, { isOuterArmor: false });
    turret.add(turretDrum);

    const turretClevis = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.24, 0.28), materials.armorTrim);
    turretClevis.position.set(L0 * 0.55, 0, 0);
    registerMesh(turretClevis, def.id, { isOuterArmor: false });
    turret.add(turretClevis);

    // Anchor pin for upper hydraulic pitch cylinder on hip turret (below boom pivot)
    const hipCylAnchor = new THREE.Object3D();
    hipCylAnchor.position.set(0.08, -0.26, 0);
    turret.add(hipCylAnchor);

    // Upper Q345D Welded Box-Beam Boom (length L1 = 1.35 m along local +X)
    const boomPivot = new THREE.Group();
    boomPivot.name = `UpperBoom_${def.id}`;
    boomPivot.position.set(L0, 0, 0);
    turret.add(boomPivot);

    // Main tapered Q345D box beam
    const boomMain = new THREE.Mesh(new THREE.BoxGeometry(L1, 0.22, 0.22), materials.armorCream);
    boomMain.position.set(L1 * 0.5, 0, 0);
    registerMesh(boomMain, def.id, { isOuterArmor: false });
    boomPivot.add(boomMain);

    // Upper & lower flange stiffener ribs
    const boomFlange = new THREE.Mesh(new THREE.BoxGeometry(L1 * 0.88, 0.26, 0.14), materials.darkGunmetal);
    boomFlange.position.set(L1 * 0.48, 0, 0);
    registerMesh(boomFlange, def.id, { addEdgeHighlight: false });
    boomPivot.add(boomFlange);

    // Knee armored knuckle pivot drum
    const kneeDrum = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.30, 16), materials.darkGunmetal);
    kneeDrum.rotation.x = Math.PI / 2;
    kneeDrum.position.set(L1, 0, 0);
    registerMesh(kneeDrum, def.id, { addEdgeHighlight: false });
    boomPivot.add(kneeDrum);

    const kneeCap = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.34, 14), materials.copperRing);
    kneeCap.rotation.x = Math.PI / 2;
    kneeCap.position.set(L1, 0, 0);
    registerMesh(kneeCap, def.id, { addEdgeHighlight: false });
    boomPivot.add(kneeCap);

    // Hydraulic lug points on upper boom
    const boomPitchLug = new THREE.Object3D();
    boomPitchLug.position.set(L1 * 0.52, -0.14, 0);
    boomPivot.add(boomPitchLug);

    const boomKneeCylAnchor = new THREE.Object3D();
    boomKneeCylAnchor.position.set(L1 * 0.34, 0.18, 0);
    boomPivot.add(boomKneeCylAnchor);

    // Lower Telescoping Heavy Leg (length L2 = 1.45 m along local +X)
    const lowerPivot = new THREE.Group();
    lowerPivot.name = `LowerLeg_${def.id}`;
    lowerPivot.position.set(L1, 0, 0);
    boomPivot.add(lowerPivot);

    // Upper armored shin casing
    const shinUpper = new THREE.Mesh(new THREE.BoxGeometry(L2 * 0.58, 0.19, 0.20), materials.armorCream);
    shinUpper.position.set(L2 * 0.30, 0, 0);
    registerMesh(shinUpper, def.id, { isOuterArmor: false });
    lowerPivot.add(shinUpper);

    // Lower telescoping chrome-gunmetal piston leg shaft
    const shinLower = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.065, L2 * 0.52, 14), materials.chromeRod);
    shinLower.rotation.z = Math.PI / 2;
    shinLower.position.set(L2 * 0.76, 0, 0);
    registerMesh(shinLower, def.id, { addEdgeHighlight: false });
    lowerPivot.add(shinLower);

    // Lower leg hydraulic knee lug
    const lowerKneeLug = new THREE.Object3D();
    lowerKneeLug.position.set(L2 * 0.28, 0.14, 0);
    lowerPivot.add(lowerKneeLug);

    // Live-Aimed Upper Pitch Hydraulic Cylinder + Knee Hydraulic Cylinder (mounted in turret space!)
    const pitchBarrel = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.068, 1, 12), materials.darkGunmetal);
    const pitchRod = new THREE.Mesh(new THREE.CylinderGeometry(0.040, 0.040, 1, 12), materials.chromeRod);
    registerMesh(pitchBarrel, def.id, { addEdgeHighlight: false });
    registerMesh(pitchRod, def.id, { addEdgeHighlight: false });
    turret.add(pitchBarrel, pitchRod);

    const kneeBarrel = new THREE.Mesh(new THREE.CylinderGeometry(0.056, 0.056, 1, 12), materials.darkGunmetal);
    const kneeRod = new THREE.Mesh(new THREE.CylinderGeometry(0.034, 0.034, 1, 12), materials.chromeRod);
    registerMesh(kneeBarrel, def.id, { addEdgeHighlight: false });
    registerMesh(kneeRod, def.id, { addEdgeHighlight: false });
    turret.add(kneeBarrel, kneeRod);

    // Ankle Assembly (kept upright relative to ground!)
    const ankleGroup = new THREE.Group();
    ankleGroup.name = `Ankle_${def.id}`;
    ankleGroup.position.set(L2, 0, 0);
    lowerPivot.add(ankleGroup);
    const grabProxy = new THREE.Mesh(legGrabGeo, legGrabProxyMat);
    grabProxy.rotation.z = Math.PI / 2;
    grabProxy.position.set(L2 * 0.65, 0, 0);
    grabProxy.userData.partId = def.id;
    grabProxy.userData.isGrabProxy = true;
    lowerPivot.add(grabProxy);
    registerMesh(grabProxy, def.id, { addEdgeHighlight: false, isOuterArmor: false });

    const ankleJoint = new THREE.Mesh(new THREE.SphereGeometry(0.11, 14, 12), materials.darkGunmetal);
    registerMesh(ankleJoint, def.id, { addEdgeHighlight: false });
    ankleGroup.add(ankleJoint);

    // ---- Mode A (DEFAULT): Heavy Pointed Multi-Tooth Gripping Anchor Claw (Fix 5) ----
    const clawGroup = new THREE.Group();
    clawGroup.name = `PointedAnchorClaw_${def.id}`;
    ankleGroup.add(clawGroup);

    // Armored ankle collar
    const clawCollar = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.17, 0.11, 12), materials.armorTrim);
    clawCollar.position.set(0, -0.05, 0);
    registerMesh(clawCollar, def.id, { isOuterArmor: false });
    clawGroup.add(clawCollar);

    // Central hardened vertical penetration spike (bites straight into sand!)
    const mainSpike = new THREE.Mesh(new THREE.ConeGeometry(0.082, 0.30, 8), materials.carbideTooth);
    mainSpike.rotation.x = Math.PI; // point straight DOWN (-Y)
    mainSpike.position.set(0, -0.21, 0);
    registerMesh(mainSpike, def.id, { isOuterArmor: false });
    clawGroup.add(mainSpike);

    // 3 aggressive splayed serrated gripping anchor prongs around the central spike
    for (let p = 0; p < 3; p++) {
      const a = (p / 3) * Math.PI * 2 + Math.PI / 6;
      const prongPivot = new THREE.Group();
      prongPivot.rotation.y = a;

      const prongUpper = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.16, 0.05), materials.darkGunmetal);
      prongUpper.position.set(0.12, -0.10, 0);
      prongUpper.rotation.z = 0.48;
      registerMesh(prongUpper, def.id, { addEdgeHighlight: false });
      prongPivot.add(prongUpper);

      const prongTip = new THREE.Mesh(new THREE.ConeGeometry(0.038, 0.22, 6), materials.carbideTooth);
      prongTip.rotation.z = Math.PI - 0.22;
      prongTip.position.set(0.18, -0.24, 0);
      registerMesh(prongTip, def.id, { addEdgeHighlight: false });
      prongPivot.add(prongTip);

      clawGroup.add(prongPivot);
    }

    // ---- Mode B (TOGGLEABLE): Heavy Articulated Tracked Pad Shoe (Fix 5) ----
    const trackGroup = new THREE.Group();
    trackGroup.name = `TrackedPadShoe_${def.id}`;
    trackGroup.visible = false;
    ankleGroup.add(trackGroup);

    const trackFrame = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.15, 0.72), materials.darkGunmetal);
    trackFrame.position.set(0, -0.16, 0);
    registerMesh(trackFrame, def.id, { isOuterArmor: false });
    trackGroup.add(trackFrame);

    const trackCap = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.08, 0.52), materials.armorCream);
    trackCap.position.set(0, -0.07, 0);
    registerMesh(trackCap, def.id, { isOuterArmor: false });
    trackGroup.add(trackCap);

    // Front & rear idler sprocket drums + grouser treads
    for (const tz of [-0.34, 0.34]) {
      const sprocket = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.40, 12), materials.copperRing);
      sprocket.rotation.z = Math.PI / 2;
      sprocket.position.set(0, -0.16, tz);
      registerMesh(sprocket, def.id, { addEdgeHighlight: false });
      trackGroup.add(sprocket);
    }
    const grouserMeshes = [];
    for (let g = -3; g <= 3; g++) {
      const grouser = new THREE.Mesh(new THREE.BoxGeometry(0.40, 0.03, 0.045), materials.carbideTooth);
      grouser.position.set(0, -0.245, g * 0.105);
      registerMesh(grouser, def.id, { addEdgeHighlight: false });
      trackGroup.add(grouser);
      grouserMeshes.push(grouser);
    }

    // Invisible slightly larger grab sphere around foot tip to make pointer IK dragging effortless!
    const footTipMarker = new THREE.Object3D();
    footTipMarker.position.set(0, -RIG_SPEC.leg.clawDrop, 0);
    ankleGroup.add(footTipMarker);

    legRigs[def.id] = {
      def,
      mount,
      turret,
      boomPivot,
      boomMain,
      boomFlange,
      lowerPivot,
      ankleGroup,
      clawGroup,
      trackGroup,
      grouserMeshes,
      footTipMarker,
      hipCylAnchor,
      boomPitchLug,
      boomKneeCylAnchor,
      lowerKneeLug,
      pitchBarrel,
      pitchRod,
      kneeBarrel,
      kneeRod,
    };
  }

  // ============================================================================
  // 9. Soft Desert Sand Dust & Excavation Plume Particle System (Fix 1)
  // ============================================================================
  const PARTICLE_COUNT = 240;
  const pPositions = new Float32Array(PARTICLE_COUNT * 3);
  const pSizes = new Float32Array(PARTICLE_COUNT);
  const pAlphas = new Float32Array(PARTICLE_COUNT);
  const particles = [];

  for (let i = 0; i < PARTICLE_COUNT; i++) {
    particles.push({
      active: false,
      x: 0, y: -10, z: 0,
      vx: 0, vy: 0, vz: 0,
      age: 0, life: 1,
      size0: 0.4, size1: 1.6,
    });
    pPositions[i * 3 + 1] = -100;
  }

  const particleGeo = new THREE.BufferGeometry();
  particleGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));
  particleGeo.setAttribute('aSize', new THREE.BufferAttribute(pSizes, 1));
  particleGeo.setAttribute('aAlpha', new THREE.BufferAttribute(pAlphas, 1));

  const particleMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: {
      uMap: { value: dustTex },
      uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 2) },
    },
    vertexShader: `
      attribute float aSize;
      attribute float aAlpha;
      varying float vAlpha;
      uniform float uPixelRatio;
      void main() {
        vAlpha = aAlpha;
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        gl_PointSize = clamp(aSize * uPixelRatio * (290.0 / max(1.5, -mvPosition.z)), 2.0, 92.0);
        gl_Position = projectionMatrix * mvPosition;
      }
    `,
    fragmentShader: `
      uniform sampler2D uMap;
      varying float vAlpha;
      void main() {
        vec4 tex = texture2D(uMap, gl_PointCoord);
        float alpha = tex.a * vAlpha;
        if (alpha < 0.01) discard;
        gl_FragColor = vec4(tex.rgb, alpha);
      }
    `,
  });

  const particlePoints = new THREE.Points(particleGeo, particleMat);
  particlePoints.frustumCulled = false;
  particlePoints.raycast = () => {};
  envGroup.add(particlePoints);

  let particleCursor = 0;
  function emitDust(x, y, z, vx, vy, vz, life = 1.2, size0 = 0.35, size1 = 1.45) {
    const p = particles[particleCursor];
    particleCursor = (particleCursor + 1) % PARTICLE_COUNT;
    p.active = true;
    p.x = x; p.y = y; p.z = z;
    p.vx = vx; p.vy = vy; p.vz = vz;
    p.age = 0;
    p.life = life;
    p.size0 = size0;
    p.size1 = size1;
  }

  function updateDustParticles(dt, state, kinematics) {
    // Emit cutterhead dust during excavation or subterranean burrowing dive
    if (!state.paused && (state.cutterRpm > 2 || state.action === 'dive' || state.action === 'excavate')) {
      const rate = state.action === 'dive' ? 5 : 3;
      const emitZ = state.diveProgress > 0.06 ? kinematics.entryZ : kinematics.noseZ - 0.15;
      const emitY = state.diveProgress > 0.06 ? terrainHeight(kinematics.head.x, emitZ, state.terrainScrollZ) + 0.18 : Math.max(0.25, kinematics.noseY);
      for (let k = 0; k < rate; k++) {
        const ang = Math.random() * Math.PI * 2;
        const rad = 0.65 + Math.random() * 0.85;
        emitDust(
          kinematics.head.x + Math.cos(ang) * rad,
          emitY + Math.random() * 0.45,
          emitZ + Math.sin(ang) * rad * 0.55,
          Math.cos(ang) * (0.9 + Math.random() * 1.1),
          0.95 + Math.random() * 1.45,
          -0.8 + Math.random() * 1.4,
          1.05 + Math.random() * 0.75,
          0.45,
          2.1
        );
      }
    }

    // Emit foot-kick sand plumes during walking gait
    if (!state.paused && state.action === 'walk') {
      for (const leg of Object.values(kinematics.legs)) {
        if (!leg.inStance && (leg.swingPhase < 0.16 || leg.swingPhase > 0.84) && Math.random() < 0.45) {
          emitDust(
            leg.footWorld.x + (Math.random() - 0.5) * 0.2,
            terrainHeight(leg.footWorld.x, leg.footWorld.z, state.terrainScrollZ) + 0.08,
            leg.footWorld.z - 0.15,
            leg.def.side * (0.25 + Math.random() * 0.45),
            0.45 + Math.random() * 0.55,
            -0.75 - Math.random() * 0.55,
            0.85 + Math.random() * 0.45,
            0.28,
            1.15
          );
        }
      }
    }

    // Step active particles
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const p = particles[i];
      if (!p.active) {
        pAlphas[i] = 0;
        continue;
      }
      if (!state.paused) {
        p.age += dt;
        if (p.age >= p.life) {
          p.active = false;
          pAlphas[i] = 0;
          pPositions[i * 3 + 1] = -100;
          continue;
        }
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.z += p.vz * dt;
        p.vy -= 1.25 * dt; // gentle gravity settle
        p.vx *= 0.985;
        p.vz *= 0.985;
      }
      const u = clamp(p.age / p.life, 0, 1);
      pPositions[i * 3 + 0] = p.x;
      pPositions[i * 3 + 1] = Math.max(0.05, p.y);
      pPositions[i * 3 + 2] = p.z;
      pSizes[i] = lerp(p.size0, p.size1, u);
      pAlphas[i] = Math.sin(u * Math.PI) * 0.62;
    }

    particleGeo.attributes.position.needsUpdate = true;
    particleGeo.attributes.aSize.needsUpdate = true;
    particleGeo.attributes.aAlpha.needsUpdate = true;
  }

  // ============================================================================
  // 10. Universal Heavy Engineering Skeleton Avatar & Ground Support Polygon
  // ============================================================================
  const skeletonGroup = new THREE.Group();
  skeletonGroup.name = 'EngineeringSkeletonAvatar';
  skeletonGroup.visible = false;
  scene.add(skeletonGroup);

  const boneMat = new THREE.LineBasicMaterial({ color: 0x00e5ff, linewidth: 2 });
  const spineBoneGeo = new THREE.BufferGeometry();
  const spineBoneLine = new THREE.Line(spineBoneGeo, new THREE.LineBasicMaterial({ color: 0xffaa22 }));
  skeletonGroup.add(spineBoneLine);

  const legBoneLines = {};
  const jointSpheres = [];
  const forceArrows = {};

  const jointGeo = new THREE.SphereGeometry(0.11, 10, 10);
  const jointCyanMat = new THREE.MeshBasicMaterial({ color: 0x00e5ff });
  const jointAmberMat = new THREE.MeshBasicMaterial({ color: 0xff9800 });

  // 8 spine nodes
  for (let i = 0; i < 8; i++) {
    const s = new THREE.Mesh(jointGeo, jointAmberMat);
    skeletonGroup.add(s);
    jointSpheres.push(s);
  }

  for (const def of LEG_DEFS) {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array(12), 3));
    const line = new THREE.Line(geo, boneMat);
    skeletonGroup.add(line);
    legBoneLines[def.id] = {
      line,
      hipNode: new THREE.Mesh(jointGeo, jointCyanMat),
      kneeNode: new THREE.Mesh(jointGeo, jointCyanMat),
      footNode: new THREE.Mesh(jointGeo, jointAmberMat),
    };
    skeletonGroup.add(legBoneLines[def.id].hipNode, legBoneLines[def.id].kneeNode, legBoneLines[def.id].footNode);

    const arrow = new THREE.ArrowHelper(new THREE.Vector3(0, 1, 0), new THREE.Vector3(), 0.9, 0x22c55e, 0.22, 0.12);
    skeletonGroup.add(arrow);
    forceArrows[def.id] = arrow;
  }

  // Cutterhead thrust vector arrow
  const thrustArrow = new THREE.ArrowHelper(new THREE.Vector3(0, 0, 1), new THREE.Vector3(), 2.2, 0xff5722, 0.38, 0.22);
  skeletonGroup.add(thrustArrow);

  // Ground support polygon (translucent glowing cyan convex hull on sand!)
  const supportPolyMat = new THREE.MeshBasicMaterial({
    color: 0x00e5ff,
    transparent: true,
    opacity: 0.20,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const supportPolyMesh = new THREE.Mesh(new THREE.BufferGeometry(), supportPolyMat);
  skeletonGroup.add(supportPolyMesh);

  const supportOutline = new THREE.LineLoop(new THREE.BufferGeometry(), new THREE.LineBasicMaterial({ color: 0x00f0ff }));
  skeletonGroup.add(supportOutline);

  // CoM 3D beacon + plumb line to ground projection dot
  const comDot = new THREE.Mesh(new THREE.SphereGeometry(0.17, 14, 14), new THREE.MeshBasicMaterial({ color: 0xffd600 }));
  const comGroundDot = new THREE.Mesh(new THREE.RingGeometry(0.14, 0.26, 20), new THREE.MeshBasicMaterial({ color: 0xffd600, side: THREE.DoubleSide }));
  comGroundDot.rotation.x = -Math.PI / 2;
  const comPlumbGeo = new THREE.BufferGeometry();
  comPlumbGeo.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array(6), 3));
  const comPlumbLine = new THREE.Line(comPlumbGeo, new THREE.LineBasicMaterial({ color: 0xffd600 }));
  skeletonGroup.add(comDot, comGroundDot, comPlumbLine);

  function computeConvexHull2D(points) {
    if (points.length < 3) return points;
    const pts = points.slice().sort((a, b) => (a.x !== b.x ? a.x - b.x : a.z - b.z));
    const cross = (o, a, b) => (a.x - o.x) * (b.z - o.z) - (a.z - o.z) * (b.x - o.x);
    const lower = [];
    for (const p of pts) {
      while (lower.length >= 2 && cross(lower[lower.length - 2], lower[lower.length - 1], p) <= 0) lower.pop();
      lower.push(p);
    }
    const upper = [];
    for (let i = pts.length - 1; i >= 0; i--) {
      const p = pts[i];
      while (upper.length >= 2 && cross(upper[upper.length - 2], upper[upper.length - 1], p) <= 0) upper.pop();
      upper.push(p);
    }
    upper.pop();
    lower.pop();
    return lower.concat(upper);
  }

  function updateSkeletonAvatar(kinematics, state, legForcesKn) {
    if (!skeletonGroup.visible) return;

    // Spine polyline & 8 joint nodes
    const spineNodes = [kinematics.head, ...kinematics.bays, kinematics.tail];
    const spinePts = [];
    let comX = 0, comY = 0, comZ = 0;
    spineNodes.forEach((n, idx) => {
      spinePts.push(new THREE.Vector3(n.x, n.y, n.z));
      jointSpheres[idx].position.set(n.x, n.y, n.z);
      comX += n.x; comY += n.y; comZ += n.z;
    });
    comX /= spineNodes.length;
    comY /= spineNodes.length;
    comZ /= spineNodes.length;
    spineBoneGeo.setFromPoints(spinePts);

    // CoM + vertical plumb projection onto sand
    const comGndY = terrainHeight(comX, comZ, state.terrainScrollZ) + 0.06;
    comDot.position.set(comX, comY, comZ);
    comGroundDot.position.set(comX, comGndY, comZ);
    const pArr = comPlumbGeo.attributes.position.array;
    pArr[0] = comX; pArr[1] = comY; pArr[2] = comZ;
    pArr[3] = comX; pArr[4] = comGndY; pArr[5] = comZ;
    comPlumbGeo.attributes.position.needsUpdate = true;

    // Cutterhead thrust arrow
    const h = kinematics.head;
    const thrustDir = new THREE.Vector3(0, -Math.sin(h.pitch), Math.cos(h.pitch)).normalize();
    thrustArrow.position.set(h.x, h.y, h.z + 1.15);
    thrustArrow.setDirection(thrustDir);
    thrustArrow.setLength(1.1 + (state.cutterThrustKn / 180) * 1.4, 0.36, 0.22);

    // Leg bone chains + reaction force arrows + grounded feet for convex hull
    const groundedPts = [];
    for (const def of LEG_DEFS) {
      const leg = kinematics.legs[def.id];
      const bay = kinematics.bays[def.bayIndex];
      const lb = legBoneLines[def.id];
      const arr = lb.line.geometry.attributes.position.array;
      arr[0] = bay.x; arr[1] = bay.y; arr[2] = bay.z;
      arr[3] = leg.hipWorld.x; arr[4] = leg.hipWorld.y; arr[5] = leg.hipWorld.z;
      arr[6] = leg.kneeWorld.x; arr[7] = leg.kneeWorld.y; arr[8] = leg.kneeWorld.z;
      arr[9] = leg.footWorld.x; arr[10] = leg.footWorld.y; arr[11] = leg.footWorld.z;
      lb.line.geometry.attributes.position.needsUpdate = true;

      lb.hipNode.position.set(leg.hipWorld.x, leg.hipWorld.y, leg.hipWorld.z);
      lb.kneeNode.position.set(leg.kneeWorld.x, leg.kneeWorld.y, leg.kneeWorld.z);
      lb.footNode.position.set(leg.footWorld.x, leg.footWorld.y, leg.footWorld.z);

      const arrow = forceArrows[def.id];
      const forceKn = legForcesKn[def.id] || 0;
      if (leg.inStance && forceKn > 1) {
        arrow.visible = true;
        arrow.position.set(leg.footWorld.x, Math.max(0.02, leg.footWorld.y), leg.footWorld.z);
        arrow.setLength(clamp(forceKn / 26, 0.35, 1.85), 0.20, 0.11);
        groundedPts.push({ x: leg.footWorld.x, z: leg.footWorld.z });
      } else {
        arrow.visible = false;
      }
    }

    // Update ground support polygon convex hull
    const hull = computeConvexHull2D(groundedPts);
    if (hull.length >= 3) {
      supportPolyMesh.visible = true;
      supportOutline.visible = true;
      const outlinePts = hull.map((p) => new THREE.Vector3(p.x, terrainHeight(p.x, p.z, state.terrainScrollZ) + 0.05, p.z));
      supportOutline.geometry.dispose();
      supportOutline.geometry = new THREE.BufferGeometry().setFromPoints(outlinePts);

      const triPos = [];
      for (let i = 1; i < outlinePts.length - 1; i++) {
        triPos.push(
          outlinePts[0].x, outlinePts[0].y, outlinePts[0].z,
          outlinePts[i].x, outlinePts[i].y, outlinePts[i].z,
          outlinePts[i + 1].x, outlinePts[i + 1].y, outlinePts[i + 1].z
        );
      }
      supportPolyMesh.geometry.dispose();
      supportPolyMesh.geometry = new THREE.BufferGeometry();
      supportPolyMesh.geometry.setAttribute('position', new THREE.Float32BufferAttribute(triPos, 3));
    } else {
      supportPolyMesh.visible = false;
      supportOutline.visible = false;
    }
  }

  // ============================================================================
  // 11. Pose Application, Exploded View, X-Ray Mode, Foot Mode & Selection Logic
  // ============================================================================
  const _wA = new THREE.Vector3();
  const _wB = new THREE.Vector3();

  function applyPose(kinematics, state) {
    const exp = clamp(state.explodeRatio, 0, 1);

    // Optional 6-step Manufacturing Assembly Animation offsets (when mfgMode === 'assembly')
    const asmActive = state.mfgPreview?.mode === 'assembly';
    const asmStep = asmActive ? clamp(Number(state.mfgPreview?.assemblyStep ?? 6), 1, 6) : 6.0;
    const subProg = (sIdx) => (!asmActive ? 1.0 : clamp(asmStep - (sIdx - 1), 0, 1));
    const pAuger = subProg(2);
    const pLegs = subProg(3);
    const pCutter = subProg(4);
    const pArmor = subProg(5);
    const pTail = subProg(6);

    augerMountGroup.visible = !asmActive || pAuger > 0.02;
    cutterFeedGroup.visible = !asmActive || pCutter > 0.02;
    tailGroup.visible = !asmActive || pTail > 0.02;
    for (const tier of helmetTiers) tier.visible = !asmActive || pArmor > 0.02;
    for (const m of mandibles) m.visible = !asmActive || pArmor > 0.02;
    for (const lid of dorsalLids) lid.hinge.visible = !asmActive || pArmor > 0.02;

    // 1) Update sand clipping plane & burial berm during subterranean dive (Fix 1)
    if (state.diveProgress > 0.015) {
      const entrySandY = terrainHeight(kinematics.head.x, kinematics.entryZ, state.terrainScrollZ);
      burialClipPlane.constant = -(entrySandY - 0.14);
      burialBermGroup.visible = true;
      burialBermGroup.position.set(kinematics.head.x, entrySandY + 0.02, kinematics.entryZ);
      const bermScale = clamp(0.45 + state.diveProgress * 0.95, 0.45, 1.25);
      burialBermGroup.scale.set(bermScale, bermScale * 0.85, bermScale);
    } else {
      burialClipPlane.constant = 100; // disable clipping cleanly above ground
      burialBermGroup.visible = false;
    }

    // 2) Position Head + Cutterhead + Mandibles + 3-Tier Helmet
    headGroup.position.set(kinematics.head.x, kinematics.head.y, kinematics.head.z + exp * 0.72);
    headGroup.rotation.set(kinematics.head.pitch, kinematics.head.yaw, kinematics.head.roll);

    // Axial cutterhead feed (0..0.85m) + explode offset + assembly slide-in + continuous rotation
    const effectiveFeed = clamp(state.cutterFeed, RIG_SPEC.cutter.feedMin, RIG_SPEC.cutter.feedMax);
    const asmCutterZ = (1 - pCutter) * 2.4;
    cutterFeedGroup.position.z = 1.08 + effectiveFeed + exp * 1.15 + asmCutterZ;
    cutterRotorGroup.rotation.z = state.cutterAngle;

    // Extend twin chrome feed rods accurately with feed stroke
    for (const fc of feedCylinders) {
      fc.rod.position.z = 0.78 + (effectiveFeed + exp * 0.65) * 0.5;
      fc.rod.scale.y = 1.0 + (effectiveFeed + exp * 0.65) * 0.75;
    }

    // 3-tier helmet cowls spread open via helmetOpen OR explodeRatio OR assembly step 5 drop-in
    const helmetSpread = Math.max(state.helmetOpen, exp, (1 - pArmor) * 1.4);
    helmetTiers.forEach((tier, idx) => {
      const bp = tier.userData.basePos;
      const ev = tier.userData.explodeVec;
      tier.position.set(
        bp.x,
        bp.y + ev.y * helmetSpread * 0.95,
        bp.z + ev.z * helmetSpread * 0.85
      );
      tier.rotation.x = -helmetSpread * (0.14 + idx * 0.09);
    });

    // Articulated clamping mandibles open during excavation or explode
    const mandibleOpen = (state.action === 'excavate' || state.action === 'dive' ? 0.16 : 0.0) + exp * 0.48;
    for (const m of mandibles) {
      const s = m.userData.side;
      m.position.set(
        m.userData.basePos.x + s * (exp * 0.65 + (1 - pArmor) * 1.2),
        m.userData.basePos.y,
        m.userData.basePos.z + exp * 0.55
      );
      m.rotation.y = s * mandibleOpen;
    }

    // 3) Position 6 Articulated Hull Bays (S01..S06) + Dorsal Maintenance Hatches
    const hatchAngle = Math.max(state.dorsalOpen, exp * 0.95) * 1.32; // up to ~76°
    kinematics.bays.forEach((bayPose, i) => {
      const bay = bayGroups[i];
      const expZ = (2.5 - i) * exp * 0.24;
      bay.position.set(bayPose.x, bayPose.y, bayPose.z + expZ);
      bay.rotation.set(bayPose.pitch, bayPose.yaw, bayPose.roll);
    });

    for (const lid of dorsalLids) {
      lid.hinge.rotation.z = -lid.side * hatchAngle;
      lid.hinge.position.y = lid.baseY + exp * 0.45 + (1 - pArmor) * 1.5;
    }

    // 4) Position Tail Power Cabin
    const asmTailZ = -(1 - pTail) * 2.6;
    tailGroup.position.set(kinematics.tail.x, kinematics.tail.y, kinematics.tail.z - exp * 1.18 + asmTailZ);
    tailGroup.rotation.set(kinematics.tail.pitch, kinematics.tail.yaw, kinematics.tail.roll);

    // 5) Position & Spin Mechanically Coupled Internal Helical Auger Screw (1.25:1!)
    const bFront = kinematics.bays[0];
    const bRear = kinematics.bays[4];
    const midX = (bFront.x + bRear.x) * 0.5;
    const midY = (bFront.y + bRear.y) * 0.5;
    const midZ = (bFront.z + bRear.z) * 0.5;
    const augPitch = Math.atan2(-(bFront.y - bRear.y), Math.max(0.5, bFront.z - bRear.z));
    augerMountGroup.position.set(
      midX,
      midY - 0.18 + exp * 0.76 + (1 - pAuger) * 1.9,
      midZ + 0.65 + effectiveFeed * 0.22 + exp * 0.25
    );
    augerMountGroup.rotation.set(augPitch, bFront.yaw * 0.5, bFront.roll);
    augerRotorGroup.rotation.z = -state.cutterAngle * RIG_SPEC.cutter.augerGearRatio;

    // 6) Apply 3-DOF Analytical IK + Live Hydraulic Cylinders to All 12 Anchor Legs
    for (const def of LEG_DEFS) {
      const rig = legRigs[def.id];
      const leg = kinematics.legs[def.id];

      rig.mount.visible = !asmActive || pLegs > 0.02;
      // Explode + assembly step 3 smoothly translate legs laterally outward along ±X
      rig.mount.position.x = def.hipX + def.side * (exp * 0.92 + (1 - pLegs) * 2.1);

      rig.turret.rotation.y = def.side > 0 ? -leg.ik.yaw : leg.ik.yaw;
      rig.boomPivot.rotation.z = leg.ik.hipPitch;
      rig.lowerPivot.rotation.z = leg.ik.kneePitch;
      rig.ankleGroup.rotation.z = leg.ik.anklePitch;
    }

    // Update world matrices once so live hydraulic cylinder anchors have exact world coords
    rigRoot.updateMatrixWorld(true);

    for (const def of LEG_DEFS) {
      const rig = legRigs[def.id];
      // Upper pitch hydraulic cylinder (hip turret anchor -> upper boom lug)
      rig.hipCylAnchor.getWorldPosition(_wA);
      rig.boomPitchLug.getWorldPosition(_wB);
      aimHydraulicCylinder(rig.pitchBarrel, rig.pitchRod, _wA, _wB, rig.turret);

      // Knee hydraulic cylinder (upper boom anchor -> lower leg lug)
      rig.boomKneeCylAnchor.getWorldPosition(_wA);
      rig.lowerKneeLug.getWorldPosition(_wB);
      aimHydraulicCylinder(rig.kneeBarrel, rig.kneeRod, _wA, _wB, rig.turret);
    }

    // 7) Update Continuous Unbroken Glowing 7-Node Power Spine Conduit (Fix 2)
    updateContinuousPowerSpine(kinematics, exp);

    // Subtle plasma pulse on glowing orange spine & 7 cores
    const pulse = 2.05 + 0.45 * Math.sin(state.simTime * 3.8) + (state.cutterRpm / 18) * 0.35;
    materials.spineCoreGlow.emissiveIntensity = pulse;
  }

  // ---- X-Ray / Perspective Toggle (Fix 2) ----
  let xrayActive = false;
  function setXray(enabled) {
    xrayActive = Boolean(enabled);
    for (const mesh of armorShellMeshes) {
      mesh.material = xrayActive ? materials.armorXrayGlass : mesh.userData.originalMaterial;
      mesh.castShadow = !xrayActive;
    }
    for (const line of xrayWireLines) {
      line.visible = xrayActive;
    }
    // Make spine halo & auger extra vivid in X-Ray mode
    materials.spineHalo.opacity = xrayActive ? 0.44 : 0.24;
  }

  // ---- Foot End-Effector Toggle: Pointed Anchor Claws (default) vs Tracked Pads (Fix 5) ----
  let footMode = 'claw';
  function setFootMode(mode) {
    footMode = mode === 'track' ? 'track' : 'claw';
    for (const rig of Object.values(legRigs)) {
      rig.clawGroup.visible = footMode === 'claw';
      rig.trackGroup.visible = footMode === 'track';
    }
  }

  // ---- Zero-Tint Edge-Only Part Selection (Fix 3 — VQA-02) ----
  let selectedPartId = null;
  function selectPart(partId) {
    // Clear previous edge highlights
    if (selectedPartId && partEdgeOverlays[selectedPartId]) {
      for (const line of partEdgeOverlays[selectedPartId]) line.visible = false;
    }
    selectedPartId = partId && PART_CATALOG[partId] ? partId : null;
    if (selectedPartId && partEdgeOverlays[selectedPartId]) {
      for (const line of partEdgeOverlays[selectedPartId]) line.visible = true;
    }
    return selectedPartId;
  }

  // Programmatic integrity check proving base albedo color was NEVER mutated on selection!
  function verifySelectedPartColorUnchanged() {
    if (!selectedPartId) return true;
    const meshes = partMeshes[selectedPartId] || [];
    for (const m of meshes) {
      const orig = m.userData.originalColorHex;
      if (orig === null) continue;
      // When in X-Ray mode, check the original material itself remains completely unmutated
      const matToCheck = m.userData.originalMaterial;
      if (matToCheck && matToCheck.color && matToCheck.color.getHex() !== orig) {
        return false;
      }
    }
    return true;
  }

  function setSkeletonVisible(visible) {
    skeletonGroup.visible = Boolean(visible);
  }

  function getInteractiveMeshes() {
    const list = [];
    for (const arr of Object.values(partMeshes)) {
      for (const m of arr) list.push(m);
    }
    list.push(spineTubeMesh);
    return list;
  }

  // Anchor points for screen-space projection in getSceneDiagnostics()
  function getKeyWorldPositions() {
    rigRoot.updateMatrixWorld(true);
    const bodyPos = new THREE.Vector3();
    bayGroups[2].getWorldPosition(bodyPos);

    const cutterPos = new THREE.Vector3();
    cutterRotorGroup.getWorldPosition(cutterPos);

    const legL1Pos = new THREE.Vector3();
    legRigs.leg_L1.footTipMarker.getWorldPosition(legL1Pos);
    legL1Pos.y += 0.42;

    const legR1Pos = new THREE.Vector3();
    legRigs.leg_R1.footTipMarker.getWorldPosition(legR1Pos);

    return { bodyPos, cutterPos, legL1Pos, legR1Pos };
  }

  // ---- Real-Time 3D Section Clipping Plane Control ----
  function setSectionPlane({ enabled = false, axis = 'x', offset = 0, flip = false } = {}) {
    if (!enabled) {
      sectionClipPlane.normal.set(-1, 0, 0);
      sectionClipPlane.constant = 100;
      sectionHelperGroup.visible = false;
      return;
    }
    const sign = flip ? 1 : -1;
    sectionHelperGroup.visible = true;
    if (axis === 'y') {
      sectionClipPlane.normal.set(0, sign, 0);
      sectionClipPlane.constant = -sign * offset;
      sectionHelperGroup.rotation.set(-Math.PI / 2, 0, 0);
      sectionHelperGroup.position.set(0, offset, 0.4);
      sectionHelperGroup.scale.set(0.65, 2.4, 1);
    } else if (axis === 'z') {
      sectionClipPlane.normal.set(0, 0, sign);
      sectionClipPlane.constant = -sign * offset;
      sectionHelperGroup.rotation.set(0, 0, 0);
      sectionHelperGroup.position.set(0, 1.8, offset);
      sectionHelperGroup.scale.set(0.56, 0.86, 1);
    } else {
      // Default X-axis longitudinal slice through centerline
      sectionClipPlane.normal.set(sign, 0, 0);
      sectionClipPlane.constant = -sign * offset;
      sectionHelperGroup.rotation.set(0, Math.PI / 2, 0);
      sectionHelperGroup.position.set(offset, 1.8, 0.4);
      sectionHelperGroup.scale.set(1.0, 0.86, 1);
    }
  }

  // ---- 1:20 Manufacturing Layer-by-Layer Slicing Plane ----
  function setMfgSlicePlane(enabled, worldY = 100) {
    if (!enabled) {
      mfgSlicePlane.normal.set(0, -1, 0);
      mfgSlicePlane.constant = 100;
    } else {
      mfgSlicePlane.normal.set(0, -1, 0);
      mfgSlicePlane.constant = worldY;
    }
  }

  // ---- Real-Time Online Parametric 3D Geometry Rebuild / Scaling (Workflow 5) ----
  function applyParametricGeometry(params = {}) {
    const dCutter = clamp(Number(params.cutterDiameterM ?? 2.40), 2.00, 2.80);
    const shaftOd = clamp(Number(params.shaftOdMm ?? 320), 240, 380);
    const boxWallT = clamp(Number(params.boxWallTMm ?? 22), 12, 30);
    const grouserDepth = clamp(Number(params.grouserDepthMm ?? 220), 80, 260);

    // 1) Cutterhead Diameter D_CUTTER_MM -> visibly scales 18-blade cutterhead & nose cone
    const cScale = dCutter / 2.40;
    cutterRotorGroup.scale.set(cScale, cScale, 0.88 + 0.12 * cScale);

    // 2) Main Shaft Outer Diameter SHAFT_OD_MM -> visibly scales 42CrMo drive shaft diameter
    const sScale = shaftOd / 320.0;
    mainShaftGroup.scale.set(sScale, sScale, 1.0);

    // 3) Box-Beam Wall Thickness BOX_WALL_T_MM -> visibly beefs up / slims all 12 Q345D upper booms
    const wScale = 0.64 + 0.36 * (boxWallT / 22.0);
    const fScale = 0.54 + 0.46 * (boxWallT / 22.0);

    // 4) Anchor Claw Grouser Depth GROUSER_DEPTH_MM -> visibly elongates / shortens all 12 Hardox claws
    const gScaleY = 0.56 + 0.44 * (grouserDepth / 220.0);
    const gScaleXZ = 0.84 + 0.16 * (grouserDepth / 220.0);

    for (const rig of Object.values(legRigs)) {
      rig.boomMain.scale.set(1.0, wScale, wScale);
      rig.boomFlange.scale.set(1.0, fScale, fScale);
      rig.clawGroup.scale.set(gScaleXZ, gScaleY, gScaleXZ);
      for (const gm of rig.grouserMeshes) {
        gm.scale.set(1.0, gScaleY, 1.0);
      }
    }
  }

  // ---- World Center of Selected Part for Crisp 2D Leader Line ----
  const _partBox = new THREE.Box3();
  const _partCenter = new THREE.Vector3();
  function getPartWorldCenter(partId) {
    if (!partId) return null;
    if (legRigs[partId]) {
      const p = new THREE.Vector3();
      legRigs[partId].boomPivot.getWorldPosition(p);
      return p;
    }
    const meshes = partMeshes[partId];
    if (!meshes || meshes.length === 0) return null;
    _partBox.makeEmpty();
    for (const m of meshes) {
      if (!m.visible) continue;
      _partBox.expandByObject(m);
    }
    if (_partBox.isEmpty()) return null;
    _partBox.getCenter(_partCenter);
    return _partCenter.clone();
  }

  return {
    rigRoot,
    envGroup,
    headGroup,
    cutterFeedGroup,
    cutterRotorGroup,
    mainShaftGroup,
    bayGroups,
    tailGroup,
    legRigs,
    reactorCores,
    skeletonGroup,
    materials,
    burialClipPlane,
    sectionClipPlane,
    mfgSlicePlane,
    applyPose,
    updateTerrainSurface,
    updateDustParticles,
    updateSkeletonAvatar,
    setXray,
    setFootMode,
    setSectionPlane,
    setMfgSlicePlane,
    applyParametricGeometry,
    selectPart,
    getPartWorldCenter,
    verifySelectedPartColorUnchanged,
    setSkeletonVisible,
    getInteractiveMeshes,
    getKeyWorldPositions,
    getSelectedPartId: () => selectedPartId,
    isXray: () => xrayActive,
    getFootMode: () => footMode,
  };
}
