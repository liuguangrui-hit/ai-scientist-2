// Torvane V8 Dark-Slate Industrial Studio PBR Lighting Rig + Real-Time 3D Section Clipping Plane
// - Aligned to Cantus Engineering Unified Design System v2.0 (#18262d -> #090f12 slate backdrop)
// - Calibrated lower metallic albedo + dual bottom under-fill + cool-teal opposing rim lights so
//   oil sump fins, timing sprockets & flywheel teeth achieve >= 3:1 edge separation (zero crush!)
// - ACESFilmicToneMapping + satin 4032-T6 aluminum keeps piston luminance crisp & < 215 (no blowout)
// - Enables renderer.localClippingEnabled with live X/Y/Z section plane across all engine materials

import * as THREE from './vendor/three.module.js?v=2.0';
import { RoomEnvironment } from './vendor/RoomEnvironment.js?v=2.0';

export function createMaterialLibrary() {
  const mats = {
    gunmetal: new THREE.MeshStandardMaterial({
      name: 'SatinGunmetal',
      color: new THREE.Color('#4c596b'),
      metalness: 0.62,
      roughness: 0.34,
      side: THREE.DoubleSide,
    }),
    darkHardware: new THREE.MeshStandardMaterial({
      name: 'DarkHardware',
      color: new THREE.Color('#3f4c5e'),
      metalness: 0.65,
      roughness: 0.36,
      side: THREE.DoubleSide,
    }),
    pistonAl: new THREE.MeshStandardMaterial({
      name: 'Forged4032Piston',
      color: new THREE.Color('#707c8e'),
      metalness: 0.56,
      roughness: 0.44,
      side: THREE.DoubleSide,
    }),
    pistonCrownFea: new THREE.MeshStandardMaterial({
      name: 'PistonCrownThermal',
      color: new THREE.Color('#ffffff'),
      vertexColors: true,
      metalness: 0.34,
      roughness: 0.40,
      side: THREE.DoubleSide,
    }),
    pistonGroove: new THREE.MeshStandardMaterial({
      name: 'PistonRingGroove',
      color: new THREE.Color('#535f70'),
      metalness: 0.58,
      roughness: 0.44,
      side: THREE.DoubleSide,
    }),
    pistonRing: new THREE.MeshStandardMaterial({
      name: 'CompressionRing',
      color: new THREE.Color('#d2dae5'),
      metalness: 0.82,
      roughness: 0.22,
    }),
    castAl: new THREE.MeshStandardMaterial({
      name: 'CastA356Block',
      color: new THREE.Color('#7f8c9c'),
      metalness: 0.52,
      roughness: 0.42,
      side: THREE.DoubleSide,
    }),
    headThermal: new THREE.MeshStandardMaterial({
      name: 'HeadThermalDeck',
      color: new THREE.Color('#ffffff'),
      vertexColors: true,
      metalness: 0.36,
      roughness: 0.42,
      side: THREE.DoubleSide,
    }),
    conrodSteel: new THREE.MeshStandardMaterial({
      name: 'Forged4340Conrod',
      color: new THREE.Color('#7c899c'),
      metalness: 0.72,
      roughness: 0.28,
      side: THREE.DoubleSide,
    }),
    conrodFea: new THREE.MeshStandardMaterial({
      name: 'ConrodStressFEA',
      color: new THREE.Color('#ffffff'),
      vertexColors: true,
      metalness: 0.32,
      roughness: 0.36,
      side: THREE.DoubleSide,
    }),
    crankSteel: new THREE.MeshStandardMaterial({
      name: 'Forged4340Crank',
      color: new THREE.Color('#748194'),
      metalness: 0.74,
      roughness: 0.28,
      side: THREE.DoubleSide,
    }),
    groundSteel: new THREE.MeshStandardMaterial({
      name: 'GroundJournalSteel',
      color: new THREE.Color('#c2ccd8'),
      metalness: 0.84,
      roughness: 0.18,
      side: THREE.DoubleSide,
    }),
    headerInconel: new THREE.MeshStandardMaterial({
      name: 'BrushedInconelHeader',
      color: new THREE.Color('#b6a796'),
      metalness: 0.74,
      roughness: 0.28,
      side: THREE.DoubleSide,
    }),
    intakeValve: new THREE.MeshStandardMaterial({
      name: 'IntakeValveSteel',
      color: new THREE.Color('#b2bdc9'),
      metalness: 0.80,
      roughness: 0.24,
      side: THREE.DoubleSide,
    }),
    exhaustValve: new THREE.MeshStandardMaterial({
      name: 'ExhaustValveInconel',
      color: new THREE.Color('#baa998'),
      metalness: 0.78,
      roughness: 0.26,
      side: THREE.DoubleSide,
    }),
    springSteel: new THREE.MeshStandardMaterial({
      name: 'CrSiValveSpring',
      color: new THREE.Color('#6a7789'),
      metalness: 0.76,
      roughness: 0.28,
    }),
    bronzeAccent: new THREE.MeshStandardMaterial({
      name: 'BronzeGuideAccent',
      color: new THREE.Color('#cfa061'),
      metalness: 0.58,
      roughness: 0.34,
      side: THREE.DoubleSide,
    }),
    ceramic: new THREE.MeshStandardMaterial({
      name: 'AluminaCeramic',
      color: new THREE.Color('#dce2ea'),
      metalness: 0.05,
      roughness: 0.26,
    }),
    glassLiner: new THREE.MeshPhysicalMaterial({
      name: 'GlassCylinderLiner',
      color: new THREE.Color('#bce0ec'),
      metalness: 0.05,
      roughness: 0.10,
      transmission: 0.0,
      transparent: true,
      opacity: 0.14,
      depthWrite: false,
      side: THREE.DoubleSide,
    }),
    ironLiner: new THREE.MeshStandardMaterial({
      name: 'DuctileIronLiner',
      color: new THREE.Color('#6e7988'),
      metalness: 0.68,
      roughness: 0.32,
      side: THREE.DoubleSide,
    }),
    glassBlock: new THREE.MeshStandardMaterial({
      name: 'GlassBlockShell',
      color: new THREE.Color('#9bc2d1'),
      metalness: 0.16,
      roughness: 0.24,
      transparent: true,
      opacity: 0.10,
      depthWrite: false,
      side: THREE.DoubleSide,
    }),
    intakePlenum: new THREE.MeshStandardMaterial({
      name: 'SatinIntakePlenum',
      color: new THREE.Color('#738194'),
      metalness: 0.52,
      roughness: 0.34,
      transparent: true,
      opacity: 0.84,
      side: THREE.DoubleSide,
    }),
    waterJacket: new THREE.MeshStandardMaterial({
      name: 'CoolantJacket',
      color: new THREE.Color('#19c6b0'),
      metalness: 0.14,
      roughness: 0.32,
      transparent: true,
      opacity: 0.24,
      depthWrite: false,
      side: THREE.DoubleSide,
    }),
    elastomer: new THREE.MeshStandardMaterial({
      name: 'DamperElastomer',
      color: new THREE.Color('#454f5e'),
      metalness: 0.10,
      roughness: 0.72,
    }),
    kinematicJade: new THREE.MeshStandardMaterial({
      name: 'KinematicJade',
      color: new THREE.Color('#0fb59b'),
      emissive: new THREE.Color('#096858'),
      emissiveIntensity: 0.45,
      metalness: 0.2,
      roughness: 0.32,
    }),
  };

  const upgradedSnapshot = {};
  for (const [k, m] of Object.entries(mats)) {
    upgradedSnapshot[k] = {
      color: m.color.clone(),
      metalness: m.metalness,
      roughness: m.roughness,
    };
  }
  mats._upgradedSnapshot = upgradedSnapshot;
  return mats;
}

export function createLightingStudio(renderer, scene, materials) {
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.94;
  renderer.localClippingEnabled = true;

  const pmrem = new THREE.PMREMGenerator(renderer);
  const roomEnv = new RoomEnvironment();
  const envTex = pmrem.fromScene(roomEnv, 0.036).texture;
  roomEnv.dispose();
  pmrem.dispose();
  scene.environment = envTex;
  scene.environmentIntensity = 0.80;

  // 1. Key Light (warm studio softbox upper-left-front)
  const keyLight = new THREE.DirectionalLight(0xfff7ec, 1.42);
  keyLight.position.set(-520, 1120, 420);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(1024, 1024);
  keyLight.shadow.camera.left = -780;
  keyLight.shadow.camera.right = 780;
  keyLight.shadow.camera.top = 780;
  keyLight.shadow.camera.bottom = -780;
  keyLight.shadow.camera.near = 100;
  keyLight.shadow.camera.far = 2600;
  keyLight.shadow.normalBias = 0.45;
  keyLight.shadow.bias = -0.00015;
  keyLight.shadow.radius = 2.8;
  scene.add(keyLight);

  // 2. Cool Sky Fill Light
  const skyFill = new THREE.DirectionalLight(0xd4eeff, 0.62);
  skyFill.position.set(640, 520, -420);
  scene.add(skyFill);

  // 3. Front Timing Face Fill
  const frontFill = new THREE.DirectionalLight(0xeef8ff, 0.44);
  frontFill.position.set(80, 240, 820);
  scene.add(frontFill);

  // 4. Dual Bottom Under-Fill Lights (illuminates oil sump fins & crankcase cleanly against dark slate)
  const underFillFront = new THREE.DirectionalLight(0xdff5ff, 0.72);
  underFillFront.position.set(280, -560, 480);
  scene.add(underFillFront);

  const underFillRear = new THREE.DirectionalLight(0xd8f3ee, 0.62);
  underFillRear.position.set(-340, -560, -440);
  scene.add(underFillRear);

  // 5. Studio Cyclorama Bounce
  const hemiBounce = new THREE.HemisphereLight(0xe0f0f5, 0x62808e, 0.36);
  scene.add(hemiBounce);

  // 6. Dual Opposing Cool-Teal Rim Back-Edge Lights (crisp silhouette separation vs #18262d)
  const rimLeft = new THREE.DirectionalLight(0xa8efe3, 0.80);
  rimLeft.position.set(-760, 120, -680);
  scene.add(rimLeft);

  const rimRight = new THREE.DirectionalLight(0xc4e4ff, 0.72);
  rimRight.position.set(760, -160, -520);
  scene.add(rimRight);

  // Subtle dark studio floor shadow & teal-slate engineering polar grid
  const floorGeo = new THREE.PlaneGeometry(14000, 14000);
  const floorMat = new THREE.ShadowMaterial({
    color: 0x04090c,
    opacity: 0.34,
    depthWrite: false,
  });
  const floor = new THREE.Mesh(floorGeo, floorMat);
  floor.name = 'StudioShadowFloor';
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = -178;
  floor.receiveShadow = true;
  scene.add(floor);

  const gridHelper = new THREE.PolarGridHelper(540, 12, 4, 72, 0x2c5658, 0x1d3b3f);
  gridHelper.position.y = -177.5;
  gridHelper.material.transparent = true;
  gridHelper.material.opacity = 0.42;
  gridHelper.material.depthWrite = false;
  scene.add(gridHelper);

  // Real-time 3D section clipping plane manager
  const sectionPlane = new THREE.Plane(new THREE.Vector3(0, 0, -1), 10000);
  const clippableMaterials = [];
  for (const [k, m] of Object.entries(materials)) {
    if (k !== 'kinematicJade' && m && m.isMaterial) {
      clippableMaterials.push(m);
    }
  }
  let activeClipAxis = 'off';
  let activeClipMm = 0;

  function registerClippableMaterial(mat) {
    if (!mat || !mat.isMaterial) return;
    if (!clippableMaterials.includes(mat)) {
      clippableMaterials.push(mat);
      if (activeClipAxis !== 'off') {
        mat.clippingPlanes = [sectionPlane];
        mat.clipShadows = true;
      }
    }
  }

  function setClippingPlane(axis, offsetMm = 0) {
    const cleanAxis = (axis === 'z' || axis === 'x' || axis === 'y') ? axis : 'off';
    activeClipAxis = cleanAxis;
    activeClipMm = Number(offsetMm) || 0;

    if (cleanAxis === 'off') {
      for (const mat of clippableMaterials) {
        mat.clippingPlanes = [];
        mat.clipShadows = false;
      }
      return { axis: 'off', offsetMm: 0 };
    }

    if (cleanAxis === 'z') {
      sectionPlane.set(new THREE.Vector3(0, 0, -1), activeClipMm);
    } else if (cleanAxis === 'x') {
      sectionPlane.set(new THREE.Vector3(-1, 0, 0), activeClipMm);
    } else if (cleanAxis === 'y') {
      sectionPlane.set(new THREE.Vector3(0, -1, 0), activeClipMm);
    }

    for (const mat of clippableMaterials) {
      mat.clippingPlanes = [sectionPlane];
      mat.clipShadows = true;
    }
    return { axis: cleanAxis, offsetMm: activeClipMm };
  }

  let currentMode = 'upgraded';

  function setMode(mode) {
    const m = mode === 'legacy_compare' ? 'legacy_compare' : 'upgraded';
    currentMode = m;
    const snap = materials._upgradedSnapshot;

    if (m === 'upgraded') {
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 0.94;
      scene.environmentIntensity = 0.80;

      keyLight.intensity = 1.42;
      skyFill.intensity = 0.62;
      frontFill.intensity = 0.44;
      underFillFront.intensity = 0.72;
      underFillRear.intensity = 0.62;
      hemiBounce.intensity = 0.36;
      rimLeft.intensity = 0.80;
      rimRight.intensity = 0.72;
      floorMat.opacity = 0.34;
      gridHelper.visible = true;

      for (const [k, s] of Object.entries(snap)) {
        const mat = materials[k];
        if (!mat) continue;
        mat.color.copy(s.color);
        mat.metalness = s.metalness;
        mat.roughness = s.roughness;
        mat.needsUpdate = true;
      }
      if (typeof document !== 'undefined') {
        document.body.classList.remove('lighting-legacy');
      }
    } else {
      renderer.toneMapping = THREE.NoToneMapping;
      renderer.toneMappingExposure = 0.96;
      scene.environmentIntensity = 0.55;

      keyLight.intensity = 1.65;
      skyFill.intensity = 0.45;
      frontFill.intensity = 0.22;
      underFillFront.intensity = 0.0;
      underFillRear.intensity = 0.0;
      hemiBounce.intensity = 0.0;
      rimLeft.intensity = 0.0;
      rimRight.intensity = 0.0;
      floorMat.opacity = 0.45;
      gridHelper.visible = false;

      materials.gunmetal.color.set('#14171c');
      materials.gunmetal.metalness = 0.86;
      materials.gunmetal.roughness = 0.46;
      materials.darkHardware.color.set('#101318');
      materials.headerInconel.color.set('#262930');
      materials.pistonAl.color.set('#f4f7fb');
      materials.pistonAl.metalness = 0.18;
      materials.pistonAl.roughness = 0.16;
      materials.castAl.color.set('#cfd7e0');
      for (const mat of Object.values(materials)) {
        if (mat && mat.isMaterial) mat.needsUpdate = true;
      }
      if (typeof document !== 'undefined') {
        document.body.classList.add('lighting-legacy');
      }
    }
    return currentMode;
  }

  return {
    setMode,
    getMode: () => currentMode,
    setClippingPlane,
    registerClippableMaterial,
    sectionPlane,
    floor,
    gridHelper,
  };
}
