// Torvane V8 Upgraded Bright Industrial Studio Lighting Rig + Real-Time 3D Section Clipping Plane
// - Eliminates dark lower-half crush via dual bottom under-fill lights + opposing rim back-edge lights
// - Eliminates piston highlight blowout via ACESFilmicToneMapping + satin 4032-T6 aluminum calibration
// - Enables renderer.localClippingEnabled with live Z/X/Y section plane across all engine materials
// - Includes legacy_compare mode for transparent before/after lighting verification

import * as THREE from './vendor/three.module.js?v=1.1';
import { RoomEnvironment } from './vendor/RoomEnvironment.js?v=1.1';

export function createMaterialLibrary() {
  const mats = {
    gunmetal: new THREE.MeshStandardMaterial({
      name: 'SatinGunmetal',
      color: new THREE.Color('#424b5a'),
      metalness: 0.62,
      roughness: 0.34,
      side: THREE.DoubleSide,
    }),
    darkHardware: new THREE.MeshStandardMaterial({
      name: 'DarkHardware',
      color: new THREE.Color('#38404d'),
      metalness: 0.66,
      roughness: 0.36,
      side: THREE.DoubleSide,
    }),
    pistonAl: new THREE.MeshStandardMaterial({
      name: 'Forged4032Piston',
      color: new THREE.Color('#798494'),
      metalness: 0.56,
      roughness: 0.43,
      side: THREE.DoubleSide,
    }),
    pistonCrownFea: new THREE.MeshStandardMaterial({
      name: 'PistonCrownThermal',
      color: new THREE.Color('#ffffff'),
      vertexColors: true,
      metalness: 0.42,
      roughness: 0.42,
      side: THREE.DoubleSide,
    }),
    pistonGroove: new THREE.MeshStandardMaterial({
      name: 'PistonRingGroove',
      color: new THREE.Color('#4b5563'),
      metalness: 0.58,
      roughness: 0.48,
      side: THREE.DoubleSide,
    }),
    pistonRing: new THREE.MeshStandardMaterial({
      name: 'CompressionRing',
      color: new THREE.Color('#c6ced9'),
      metalness: 0.84,
      roughness: 0.22,
    }),
    castAl: new THREE.MeshStandardMaterial({
      name: 'CastA356Block',
      color: new THREE.Color('#8e99a8'),
      metalness: 0.48,
      roughness: 0.44,
      side: THREE.DoubleSide,
    }),
    headThermal: new THREE.MeshStandardMaterial({
      name: 'HeadThermalDeck',
      color: new THREE.Color('#ffffff'),
      vertexColors: true,
      metalness: 0.44,
      roughness: 0.44,
      side: THREE.DoubleSide,
    }),
    conrodSteel: new THREE.MeshStandardMaterial({
      name: 'Forged4340Conrod',
      color: new THREE.Color('#646f80'),
      metalness: 0.74,
      roughness: 0.30,
      side: THREE.DoubleSide,
    }),
    conrodFea: new THREE.MeshStandardMaterial({
      name: 'ConrodStressFEA',
      color: new THREE.Color('#ffffff'),
      vertexColors: true,
      metalness: 0.38,
      roughness: 0.38,
      side: THREE.DoubleSide,
    }),
    crankSteel: new THREE.MeshStandardMaterial({
      name: 'Forged4340Crank',
      color: new THREE.Color('#5a6475'),
      metalness: 0.76,
      roughness: 0.30,
      side: THREE.DoubleSide,
    }),
    groundSteel: new THREE.MeshStandardMaterial({
      name: 'GroundJournalSteel',
      color: new THREE.Color('#aeb8c6'),
      metalness: 0.84,
      roughness: 0.18,
      side: THREE.DoubleSide,
    }),
    headerInconel: new THREE.MeshStandardMaterial({
      name: 'BrushedInconelHeader',
      color: new THREE.Color('#8e8378'),
      metalness: 0.76,
      roughness: 0.28,
      side: THREE.DoubleSide,
    }),
    intakeValve: new THREE.MeshStandardMaterial({
      name: 'IntakeValveSteel',
      color: new THREE.Color('#9ea9b8'),
      metalness: 0.82,
      roughness: 0.24,
      side: THREE.DoubleSide,
    }),
    exhaustValve: new THREE.MeshStandardMaterial({
      name: 'ExhaustValveInconel',
      color: new THREE.Color('#a49688'),
      metalness: 0.80,
      roughness: 0.26,
      side: THREE.DoubleSide,
    }),
    springSteel: new THREE.MeshStandardMaterial({
      name: 'CrSiValveSpring',
      color: new THREE.Color('#525d6d'),
      metalness: 0.78,
      roughness: 0.28,
    }),
    bronzeAccent: new THREE.MeshStandardMaterial({
      name: 'BronzeGuideAccent',
      color: new THREE.Color('#b0834a'),
      metalness: 0.56,
      roughness: 0.38,
      side: THREE.DoubleSide,
    }),
    ceramic: new THREE.MeshStandardMaterial({
      name: 'AluminaCeramic',
      color: new THREE.Color('#cfd6df'),
      metalness: 0.05,
      roughness: 0.28,
    }),
    glassLiner: new THREE.MeshPhysicalMaterial({
      name: 'GlassCylinderLiner',
      color: new THREE.Color('#d8e6f3'),
      metalness: 0.05,
      roughness: 0.08,
      transmission: 0.0,
      transparent: true,
      opacity: 0.20,
      depthWrite: false,
      side: THREE.DoubleSide,
    }),
    ironLiner: new THREE.MeshStandardMaterial({
      name: 'DuctileIronLiner',
      color: new THREE.Color('#6f7987'),
      metalness: 0.68,
      roughness: 0.34,
      side: THREE.DoubleSide,
    }),
    glassBlock: new THREE.MeshStandardMaterial({
      name: 'GlassBlockShell',
      color: new THREE.Color('#b8c8d8'),
      metalness: 0.18,
      roughness: 0.22,
      transparent: true,
      opacity: 0.16,
      depthWrite: false,
      side: THREE.DoubleSide,
    }),
    intakePlenum: new THREE.MeshStandardMaterial({
      name: 'SatinIntakePlenum',
      color: new THREE.Color('#5c6778'),
      metalness: 0.54,
      roughness: 0.36,
      transparent: true,
      opacity: 0.86,
      side: THREE.DoubleSide,
    }),
    waterJacket: new THREE.MeshStandardMaterial({
      name: 'CoolantJacket',
      color: new THREE.Color('#22a6c9'),
      metalness: 0.12,
      roughness: 0.34,
      transparent: true,
      opacity: 0.28,
      depthWrite: false,
      side: THREE.DoubleSide,
    }),
    elastomer: new THREE.MeshStandardMaterial({
      name: 'DamperElastomer',
      color: new THREE.Color('#303640'),
      metalness: 0.08,
      roughness: 0.78,
    }),
    kinematicJade: new THREE.MeshStandardMaterial({
      name: 'KinematicJade',
      color: new THREE.Color('#0f9d78'),
      emissive: new THREE.Color('#0a5c46'),
      emissiveIntensity: 0.35,
      metalness: 0.2,
      roughness: 0.35,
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
  renderer.toneMappingExposure = 1.08;
  renderer.localClippingEnabled = true;

  // High-clarity RoomEnvironment PMREM
  const pmrem = new THREE.PMREMGenerator(renderer);
  const roomEnv = new RoomEnvironment();
  const envTex = pmrem.fromScene(roomEnv, 0.036).texture;
  roomEnv.dispose();
  pmrem.dispose();
  scene.environment = envTex;
  scene.environmentIntensity = 1.05;

  // 1. Key Light (warm studio softbox upper-left-front)
  const keyLight = new THREE.DirectionalLight(0xfffaf2, 1.85);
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
  const skyFill = new THREE.DirectionalLight(0xdbeaff, 0.95);
  skyFill.position.set(640, 520, -420);
  scene.add(skyFill);

  // 3. Front Timing Face Fill
  const frontFill = new THREE.DirectionalLight(0xf6faff, 0.62);
  frontFill.position.set(80, 240, 820);
  scene.add(frontFill);

  // 4. Dedicated Bottom Under-Fill Lights (prevents dark lower-half crush)
  const underFillFront = new THREE.DirectionalLight(0xeaf4ff, 0.86);
  underFillFront.position.set(260, -600, 460);
  scene.add(underFillFront);

  const underFillRear = new THREE.DirectionalLight(0xf3f7fd, 0.76);
  underFillRear.position.set(-340, -600, -440);
  scene.add(underFillRear);

  // 5. Studio Cyclorama Floor Bounce
  const hemiBounce = new THREE.HemisphereLight(0xf5f9ff, 0xc9d6e4, 0.56);
  scene.add(hemiBounce);

  // 6. Dual Opposing Rim Back-Edge Lights
  const rimLeft = new THREE.DirectionalLight(0xd6eeff, 0.92);
  rimLeft.position.set(-760, 140, -680);
  scene.add(rimLeft);

  const rimRight = new THREE.DirectionalLight(0xe6f4ff, 0.84);
  rimRight.position.set(760, -140, -520);
  scene.add(rimRight);

  // Studio floor shadow receiver
  const floorGeo = new THREE.PlaneGeometry(14000, 14000);
  const floorMat = new THREE.ShadowMaterial({
    color: 0x24303e,
    opacity: 0.135,
    depthWrite: false,
  });
  const floor = new THREE.Mesh(floorGeo, floorMat);
  floor.name = 'StudioShadowFloor';
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = -176;
  floor.receiveShadow = true;
  scene.add(floor);

  const gridHelper = new THREE.PolarGridHelper(520, 12, 4, 72, 0xc3ceda, 0xd5dfe8);
  gridHelper.position.y = -175.5;
  gridHelper.material.transparent = true;
  gridHelper.material.opacity = 0.34;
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
      renderer.toneMappingExposure = 1.08;
      scene.environmentIntensity = 1.05;

      keyLight.intensity = 1.85;
      skyFill.intensity = 0.95;
      frontFill.intensity = 0.62;
      underFillFront.intensity = 0.86;
      underFillRear.intensity = 0.76;
      hemiBounce.intensity = 0.56;
      rimLeft.intensity = 0.92;
      rimRight.intensity = 0.84;
      floorMat.opacity = 0.135;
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
      renderer.toneMappingExposure = 1.0;
      scene.environmentIntensity = 0.72;

      keyLight.intensity = 1.72;
      skyFill.intensity = 0.55;
      frontFill.intensity = 0.28;
      underFillFront.intensity = 0.0;
      underFillRear.intensity = 0.0;
      hemiBounce.intensity = 0.0;
      rimLeft.intensity = 0.0;
      rimRight.intensity = 0.0;
      floorMat.opacity = 0.24;
      gridHelper.visible = false;

      materials.gunmetal.color.set('#14171c');
      materials.gunmetal.metalness = 0.85;
      materials.gunmetal.roughness = 0.45;
      materials.darkHardware.color.set('#111317');
      materials.headerInconel.color.set('#282b30');
      materials.pistonAl.color.set('#f4f7fb');
      materials.pistonAl.metalness = 0.20;
      materials.pistonAl.roughness = 0.18;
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
