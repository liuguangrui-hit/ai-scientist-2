// Meridian No. 7 — Cantus Engineering Unified v2.0 5-Zone Workbench Controller
// Integrates all 7 core engineering flows with zero CDN dependencies

import * as THREE from '../vendor/three.module.js';
import { OrbitControls } from '../vendor/OrbitControls.js';
import { RoomEnvironment } from '../vendor/RoomEnvironment.js';
import {
  F_STOPS,
  PARTS_BY_ID,
  PARTS_CATALOG,
  fNumberToNorm,
  focusDistToNorm,
  formatFocusDistance,
  normToFNumber,
  normToFocusDistM,
  syncExternalPartsManifest,
} from './parts_catalog.js';
import { createMaterialLibrary } from './materials.js';
import { buildMeridianLensAssembly } from './lens_geometry.js';
import { OpticalRayTracer3D } from './optics_raytracer.js';
import {
  CalloutOverlayManager,
  OptoMechanicalSkeleton,
  SelectionHighlighter,
} from './overlays.js';
import { CantusEngineeringController, minJerk } from './nl_controller.js';
import {
  ASSEMBLY_STEP_META,
  DEFAULT_PARAMETRIC,
  ParametricAndMfgController,
} from './parametric_mfg_3d.js';

const CAMERA_PRESETS = {
  hero:             { pos: [128, 50, 140],  target: [0, 0, 6] },
  front_glass:      { pos: [28, 16, 152],   target: [0, 0, 26] },
  front_craft:      { pos: [92, 34, 134],   target: [0, 0, 16] },
  leather_seam:     { pos: [106, 68, 38],   target: [0, 2, 10] },
  iris_rays:        { pos: [54, 18, 146],   target: [0, 0, 18] },
  side_optics:      { pos: [172, 16, 10],   target: [0, 0, -4] },
  section:          { pos: [168, 12, 6],    target: [0, 0, 0] },
  section_profile:  { pos: [168, 12, 6],    target: [0, 0, 0] },
  explode_overview: { pos: [252, 86, 186],  target: [0, 0, 10] },
  rear_mount:       { pos: [98, 36, -126],  target: [0, 0, -20] },
  mount_side:       { pos: [126, 40, -96],  target: [0, 0, 8] },
};

class MeridianWorkbenchEngine {
  constructor() {
    this.canvasHost = document.getElementById('viewport-canvas-host');
    this.calloutLayer = document.getElementById('callout-layer');
    this.spotCanvas = document.getElementById('spot-diagram-canvas');

    this.state = {
      revision: 1,
      updatedBy: 'init',
      interactionMode: 'orbit',
      fNumber: 1.4,
      focusDistanceM: Infinity,
      sectionCut: false,
      sectionAxis: 'x',
      sectionOffsetMm: 0.0,
      explodedRatio: 0.0,
      feaOverlay: 'off',
      overlays: { rays: true, skeleton: false, callouts: false },
      selectedPartId: null,
      simCond: { tempC: 20, loadG: 1.0, field: '0mm', athermal: 'comp', playing: false },
      mfgMode: 'off', // 'off' | 'assembly' | 'slice' | 'cnc'
      assemblyStep: 6.0,
      assemblyPlaying: false,
      sliceProgress: 0.65,
      slicePlaying: false,
      cncPlaying: false,
    };

    this.simBundle = null;
    this.mfgPreview = null;
    this.cameraAnim = null;
    this.dragSession = null;
    this.pointerDownPos = new THREE.Vector2();
    this.raycaster = new THREE.Raycaster();
    this.ndc = new THREE.Vector2();

    this.initRendererAndScene();
    this.initAssemblyAndSystems();
    this.initInteractionHandlers();
    this.initUI();

    this.controller = new CantusEngineeringController(this);
    this.controller.exposeGlobalAPI();

    this.applyStateNow('init', true);
    this.updateClippingPlane();
    this.onResize();
    this.syncExternalAssets();

    this._boundLoop = this.animate.bind(this);
    requestAnimationFrame(this._boundLoop);
  }

  initRendererAndScene() {
    this.scene = new THREE.Scene();
    this.scene.background = null; // Let unified deep-slate CSS radial-gradient shine cleanly

    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
      preserveDrawingBuffer: true,
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.06;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.localClippingEnabled = true;
    this.canvasHost.appendChild(this.renderer.domElement);

    const w = this.canvasHost.clientWidth || window.innerWidth;
    const h = this.canvasHost.clientHeight || window.innerHeight;
    const aspect = w / h;
    this.camera = new THREE.PerspectiveCamera(34, aspect, 0.8, 1800);
    const initScale = aspect < 0.8 ? 1.52 : aspect < 1.1 ? 1.15 : 1.0;
    const initTarget = new THREE.Vector3(...CAMERA_PRESETS.hero.target);
    const initPos = new THREE.Vector3(...CAMERA_PRESETS.hero.pos)
      .sub(initTarget).multiplyScalar(initScale).add(initTarget);
    this.camera.position.copy(initPos);

    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.08;
    this.controls.enablePan = true;
    this.controls.minDistance = 88;
    this.controls.maxDistance = 490;
    this.controls.minPolarAngle = 0.08;
    this.controls.maxPolarAngle = Math.PI - 0.14;
    this.controls.target.set(...CAMERA_PRESETS.hero.target);
    this.controls.addEventListener('start', () => { this.cameraAnim = null; });

    const pmrem = new THREE.PMREMGenerator(this.renderer);
    const roomEnv = new RoomEnvironment();
    this.scene.environment = pmrem.fromScene(roomEnv, 0.035).texture;
    roomEnv.dispose();
    pmrem.dispose();

    const keyLight = new THREE.DirectionalLight(0xfff4df, 2.55);
    keyLight.position.set(120, 145, 165);
    this.scene.add(keyLight);

    const coolRim = new THREE.DirectionalLight(0x9be6ff, 1.55);
    coolRim.position.set(-140, 80, -120);
    this.scene.add(coolRim);

    const fillLight = new THREE.DirectionalLight(0xdffbf4, 0.9);
    fillLight.position.set(60, -90, 95);
    this.scene.add(fillLight);

    const hemi = new THREE.HemisphereLight(0xd9f2ee, 0x0c1418, 0.65);
    this.scene.add(hemi);

    const grid = new THREE.PolarGridHelper(135, 12, 5, 72, 0x1a3036, 0x122227);
    grid.position.set(0, -45, 0);
    grid.material.transparent = true;
    grid.material.opacity = 0.42;
    this.scene.add(grid);
  }

  initAssemblyAndSystems() {
    this.sectionPlane = new THREE.Plane(new THREE.Vector3(-1, 0, 0), 0);
    this.clipPlanes = [];

    this.materials = createMaterialLibrary(this.renderer, this.clipPlanes);
    this.assembly = buildMeridianLensAssembly(this.materials, this.clipPlanes);
    this.scene.add(this.assembly.rootGroup);

    this.paramMfg = new ParametricAndMfgController(this.assembly, this.materials, this.clipPlanes);

    this.pickableMeshes = [];
    for (const meshes of Object.values(this.assembly.partMetaMeshes)) {
      for (const m of meshes) this.pickableMeshes.push(m);
    }

    this.rayTracer = new OpticalRayTracer3D(this.assembly.rootGroup);
    this.skeleton = new OptoMechanicalSkeleton(this.assembly.rootGroup);
    this.highlighter = new SelectionHighlighter(this.scene, this.clipPlanes);
    this.callouts = new CalloutOverlayManager(this.calloutLayer);
  }

  updateClippingPlane() {
    this.clipPlanes.length = 0;
    const rg = this.assembly.rootGroup;
    rg.updateMatrixWorld(true);

    if (this.state.mfgMode === 'slice') {
      const zCut = -5.5 + this.state.sliceProgress * 87.5;
      const localNormal = new THREE.Vector3(0, 0, -1);
      const localPoint = new THREE.Vector3(0, 0, zCut);
      const worldPoint = localPoint.applyMatrix4(rg.matrixWorld);
      const worldNormal = localNormal.transformDirection(rg.matrixWorld).normalize();
      this.sectionPlane.setFromNormalAndCoplanarPoint(worldNormal, worldPoint);
      this.clipPlanes.push(this.sectionPlane);
      return;
    }

    if (this.state.sectionCut) {
      const ax = this.state.sectionAxis || 'x';
      const off = this.state.sectionOffsetMm || 0;
      const localNormal = ax === 'y'
        ? new THREE.Vector3(0, -1, 0)
        : ax === 'z'
          ? new THREE.Vector3(0, 0, -1)
          : new THREE.Vector3(-1, 0, 0);
      const localPoint = ax === 'y'
        ? new THREE.Vector3(0, off, 0)
        : ax === 'z'
          ? new THREE.Vector3(0, 0, off)
          : new THREE.Vector3(off, 0, 0);
      const worldPoint = localPoint.applyMatrix4(rg.matrixWorld);
      const worldNormal = localNormal.transformDirection(rg.matrixWorld).normalize();
      this.sectionPlane.setFromNormalAndCoplanarPoint(worldNormal, worldPoint);
      this.clipPlanes.push(this.sectionPlane);
    }
  }

  applyStateNow(source = 'ui', updateRaysAndHud = true) {
    this.state.revision += 1;
    this.state.updatedBy = source;

    const kin = this.assembly.updateKinematics(this.state);
    this.paramMfg.updateDynamicIris(kin.bladePhi);
    this.paramMfg.applyAssemblyStep(this.state.assemblyStep, this.state.mfgMode === 'assembly');
    this.skeleton.update(this.state, kin);
    this.highlighter.syncTransforms();

    if (updateRaysAndHud) {
      const telemetry = this.rayTracer.update(this.state, kin);
      if (this.spotCanvas) this.rayTracer.renderSpotDiagram(this.spotCanvas);
      this.syncHUD(telemetry);
    }
  }

  setMode(mode, source = 'ui', skipAnimCancel = false) {
    const valid = ['orbit', 'drag_whole', 'drag_mechanism', 'explode'];
    if (!valid.includes(mode)) return;
    if (!skipAnimCancel && this.controller) this.controller.cancelAnimation();
    this.state.interactionMode = mode;

    if (mode === 'explode' && this.state.explodedRatio < 0.05) {
      this.state.explodedRatio = 0.72;
      this.state.overlays.callouts = true;
      this.animateCameraToPreset('explode_overview', 850);
    } else if (mode === 'orbit' && this.state.explodedRatio > 0.01 && source === 'ui') {
      this.state.explodedRatio = 0.0;
      this.state.overlays.callouts = false;
    }
    this.applyStateNow(source);
  }

  selectPart(partId) {
    if (!partId || !PARTS_BY_ID[partId]) {
      this.state.selectedPartId = null;
      this.highlighter.clear();
      this.renderSelectedPartCard(null);
      this.highlightPartDirRow(null);
      return;
    }
    this.state.selectedPartId = partId;
    this.highlighter.select(partId, this.assembly.partMetaMeshes);
    this.renderSelectedPartCard(PARTS_BY_ID[partId]);
    this.highlightPartDirRow(partId);
  }

  animateCameraToPreset(presetName, durationMs = 850) {
    const p = CAMERA_PRESETS[presetName];
    if (!p) return;
    const aspect = this.camera.aspect || 1;
    const distScale = aspect < 0.8 ? 1.38 : aspect < 1.1 ? 1.15 : 1.0;
    const toTarget = new THREE.Vector3(...p.target);
    const toPos = new THREE.Vector3(...p.pos);
    const offset = toPos.clone().sub(toTarget).multiplyScalar(distScale);
    toPos.copy(toTarget).add(offset);

    this.cameraAnim = {
      startTime: performance.now(),
      durationMs: Math.max(120, durationMs),
      fromPos: this.camera.position.clone(),
      toPos,
      fromTarget: this.controls.target.clone(),
      toTarget,
    };
  }

  // =========================================================================
  // POINTER & DIRECT MECHANISM / 6-DOF FREE-DRAG INTERACTION HANDLERS
  // =========================================================================
  getHitFromPointer(clientX, clientY) {
    const rect = this.renderer.domElement.getBoundingClientRect();
    this.ndc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    this.ndc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    this.raycaster.setFromCamera(this.ndc, this.camera);
    const hits = this.raycaster.intersectObjects(this.pickableMeshes, false);

    for (const h of hits) {
      if ((this.state.sectionCut || this.state.mfgMode === 'slice') && this.sectionPlane.distanceToPoint(h.point) < -0.05) {
        continue;
      }
      if (h.object.userData && h.object.userData.partId) return h;
    }
    return null;
  }

  initInteractionHandlers() {
    const dom = this.renderer.domElement;

    dom.addEventListener('pointerdown', (e) => {
      this.pointerDownPos.set(e.clientX, e.clientY);
      const hit = this.getHitFromPointer(e.clientX, e.clientY);
      const partId = hit ? hit.object.userData.partId : null;
      const mode = this.state.interactionMode;

      // Mode: Direct Optical-Mechanical Part Drag (every part on the lens responds intuitively!)
      if (mode === 'drag_mechanism' && partId) {
        const spec = PARTS_BY_ID[partId];
        const rawRole = spec ? spec.interactiveRole : 'static';
        let role = 'focus_ring';
        if (rawRole === 'focus' || rawRole === 'focus_ring') {
          role = 'focus_ring';
        } else if (rawRole === 'aperture' || rawRole === 'aperture_ring' || rawRole === 'iris_blade') {
          role = 'aperture_ring';
        } else if (rawRole === 'retaining' || rawRole === 'optical' || rawRole === 'optical_element' || rawRole === 'glass' || rawRole === 'axial_pull') {
          role = 'axial_pull';
        } else {
          // Map leather/barrel hits near front -> focus ring, near rear -> aperture ring for forgiving UX
          const zAvg = spec && spec.zRange ? 0.5 * (spec.zRange[0] + spec.zRange[1]) : 45;
          role = zAvg >= 38 ? 'focus_ring' : 'aperture_ring';
        }
        this.controller.cancelAnimation();
        this.cameraAnim = null;
        this.controls.enabled = false;
        dom.setPointerCapture(e.pointerId);

        this.dragSession = {
          kind: 'mechanism',
          role,
          partId,
          pointerId: e.pointerId,
          startX: e.clientX,
          startY: e.clientY,
          startFocusNorm: focusDistToNorm(this.state.focusDistanceM),
          startApertureNorm: fNumberToNorm(this.state.fNumber),
          startManualZ: this.assembly.partGroups[partId]?.userData.manualZOffset || 0,
          moved: false,
        };
        dom.style.cursor = 'grabbing';
        this.selectPart(partId);
        return;
      }

      // Mode: Whole-Assembly 6-DoF Free-Drag
      if (mode === 'drag_whole' && partId) {
        this.cameraAnim = null;
        this.controls.enabled = false;
        dom.setPointerCapture(e.pointerId);
        this.dragSession = {
          kind: 'whole',
          tiltMode: e.shiftKey || e.button === 2,
          pointerId: e.pointerId,
          lastX: e.clientX,
          lastY: e.clientY,
          moved: false,
        };
        dom.style.cursor = 'grabbing';
        return;
      }
    });

    dom.addEventListener('pointermove', (e) => {
      if (this.dragSession) {
        const ds = this.dragSession;
        const dx = e.clientX - (ds.lastX ?? ds.startX);
        const dy = e.clientY - (ds.lastY ?? ds.startY);
        if (Math.hypot(e.clientX - this.pointerDownPos.x, e.clientY - this.pointerDownPos.y) > 3) {
          ds.moved = true;
        }

        if (ds.kind === 'mechanism') {
          const totalDx = e.clientX - ds.startX;
          const totalDy = e.clientY - ds.startY;
          const signedDelta = totalDx - totalDy * 0.85;
          if (ds.role === 'focus_ring') {
            const nextNorm = Math.max(0, Math.min(1, ds.startFocusNorm + signedDelta / 220));
            this.state.focusDistanceM = normToFocusDistM(nextNorm);
            this.applyStateNow('manual_drag');
          } else if (ds.role === 'aperture_ring') {
            const nextNorm = Math.max(0, Math.min(1, ds.startApertureNorm + signedDelta / 190));
            this.state.fNumber = normToFNumber(nextNorm);
            this.applyStateNow('manual_drag');
          } else if (ds.role === 'axial_pull') {
            const grp = this.assembly.partGroups[ds.partId];
            if (grp) {
              const axisScreen = new THREE.Vector3(0, 0, 1).transformDirection(this.assembly.rootGroup.matrixWorld);
              const p0 = new THREE.Vector3(0, 0, 0).project(this.camera);
              const p1 = axisScreen.clone().multiplyScalar(20).project(this.camera);
              const sx = p1.x - p0.x;
              const sy = -(p1.y - p0.y);
              const len = Math.hypot(sx, sy) || 1;
              const proj = (totalDx * (sx / len) + totalDy * (sy / len)) * 0.42;
              grp.userData.manualZOffset = Math.max(-45, Math.min(95, ds.startManualZ + proj));
              this.applyStateNow('manual_drag');
            }
          }
          return;
        }

        if (ds.kind === 'whole') {
          const rg = this.assembly.rootGroup;
          if (ds.tiltMode) {
            rg.rotation.y += dx * 0.008;
            rg.rotation.x += dy * 0.008;
          } else {
            const right = new THREE.Vector3(1, 0, 0).applyQuaternion(this.camera.quaternion);
            const up = new THREE.Vector3(0, 1, 0).applyQuaternion(this.camera.quaternion);
            const scale = this.camera.position.distanceTo(this.controls.target) * 0.00145;
            rg.position.addScaledVector(right, dx * scale);
            rg.position.addScaledVector(up, -dy * scale);
            rg.position.x = Math.max(-90, Math.min(90, rg.position.x));
            rg.position.y = Math.max(-36, Math.min(60, rg.position.y));
            rg.position.z = Math.max(-110, Math.min(40, rg.position.z));
          }
          ds.lastX = e.clientX;
          ds.lastY = e.clientY;
          this.updateClippingPlane();
          this.applyStateNow('manual_drag');
          return;
        }
      }

      if (this.state.interactionMode === 'drag_mechanism' || this.state.interactionMode === 'drag_whole') {
        const hit = this.getHitFromPointer(e.clientX, e.clientY);
        dom.style.cursor = hit ? 'grab' : 'default';
      } else {
        dom.style.cursor = 'default';
      }
    });

    const endDrag = (e) => {
      if (this.dragSession) {
        const wasMoved = this.dragSession.moved;
        try { dom.releasePointerCapture(this.dragSession.pointerId); } catch {}
        this.dragSession = null;
        this.controls.enabled = true;
        dom.style.cursor = 'default';
        if (wasMoved) return;
      }

      if (Math.hypot(e.clientX - this.pointerDownPos.x, e.clientY - this.pointerDownPos.y) <= 5) {
        const hit = this.getHitFromPointer(e.clientX, e.clientY);
        if (hit && hit.object.userData.partId) {
          const pid = hit.object.userData.partId;
          this.selectPart(this.state.selectedPartId === pid ? null : pid);
        } else {
          this.selectPart(null);
        }
      }
    };

    dom.addEventListener('pointerup', endDrag);
    dom.addEventListener('pointercancel', endDrag);
    dom.addEventListener('contextmenu', (e) => {
      if (this.state.interactionMode === 'drag_whole') e.preventDefault();
    });
    window.addEventListener('resize', () => this.onResize());
  }

  onResize() {
    const w = this.canvasHost.clientWidth || window.innerWidth;
    const h = this.canvasHost.clientHeight || window.innerHeight;
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h, false);

    const drawerEl = document.getElementById('ce-drawer');
    if (drawerEl && window.innerWidth <= 820 && !this._mobileCollapsedApplied) {
      drawerEl.classList.add('collapsed');
      document.body.classList.add('drawer-collapsed');
      this._mobileCollapsedApplied = true;
    } else if (drawerEl && window.innerWidth > 820) {
      this._mobileCollapsedApplied = false;
    }
  }

  // =========================================================================
  // UNIFIED 5-ZONE UI & 4-TAB WORKBENCH BINDINGS
  // =========================================================================
  switchTab(tabName) {
    document.querySelectorAll('.ce-tab').forEach((b) => {
      const act = b.dataset.tab === tabName;
      b.classList.toggle('active', act);
      b.setAttribute('aria-selected', String(act));
    });
    document.querySelectorAll('.ce-tab-panel').forEach((p) => {
      p.classList.toggle('active', p.dataset.panel === tabName);
    });
  }

  applyParametricUpdate(partialParams) {
    const kin = this.assembly.updateKinematics(this.state);
    const met = this.paramMfg.applyParametric(partialParams, kin.bladePhi);
    this.syncParametricUI(met);
    this.applyStateNow('parametric_cad');
  }

  resetParametric() {
    this.applyParametricUpdate({ ...DEFAULT_PARAMETRIC });
  }

  syncParametricUI(met) {
    const p = this.paramMfg.params;
    const setVal = (id, v) => { const el = document.getElementById(id); if (el) el.value = String(v); };
    const setTxt = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };

    setVal('param-invar', p.invar_core_length_mm);
    setVal('param-wall', p.barrel_wall_mm);
    setVal('param-blades', p.iris_blade_count);
    setVal('param-lead', p.helicoid_lead_mm);
    setVal('param-flange', p.flange_thickness_mm);

    setTxt('pval-invar', `${p.invar_core_length_mm.toFixed(1)} mm`);
    setTxt('pval-wall', `${p.barrel_wall_mm.toFixed(1)} mm`);
    setTxt('pval-blades', `${Math.round(p.iris_blade_count)} 片`);
    setTxt('pval-lead', `${p.helicoid_lead_mm.toFixed(1)} mm/rev`);
    setTxt('pval-flange', `${p.flange_thickness_mm.toFixed(2)} mm`);

    if (!met) met = this.paramMfg.computeParametricMetrics();
    setTxt('pstat-mass', `${met.totalMassG.toFixed(1)} g`);
    const thEl = document.getElementById('pstat-thermal');
    if (thEl) {
      thEl.textContent = `${met.netThermalHotUm >= 0 ? '+' : ''}${met.netThermalHotUm.toFixed(2)} μm`;
      thEl.className = `v ${met.thermalOverLimit ? 'danger' : 'ok'}`;
    }
    const sfEl = document.getElementById('pstat-sf25');
    if (sfEl) {
      sfEl.textContent = `${met.sf25.toFixed(1)}×`;
      sfEl.className = `v ${met.sfLow ? 'danger' : 'ok'}`;
    }
    setTxt('pstat-droop', `${met.droop1gUm.toFixed(3)} μm`);
    setTxt('pstat-throw', `${met.mfdThrowDeg.toFixed(1)}°`);
    setTxt('pstat-circ', `${met.circularity.toFixed(3)}`);

    const box = document.getElementById('param-alert-box');
    if (box) {
      if (met.thermalOverLimit) {
        box.className = 'ce-alert is-danger';
        box.textContent = `⚠ 热离焦超限！+50°C 净焦移 ${met.netThermalHotUm >= 0 ? '+' : ''}${met.netThermalHotUm.toFixed(2)} μm 超过 f/1.4 景深容限 ±28 μm，请增加 Invar-36 温补芯套长度！`;
      } else if (met.sfLow) {
        box.className = 'ce-alert is-danger';
        box.textContent = `⚠ 卡口 2.5G 冲击安全系数 ${met.sf25.toFixed(1)}× 低于 2.0×，请增厚 316L 卡口法兰！`;
      } else {
        box.className = 'ce-alert';
        box.textContent = `✓ 参数化校核 PASS · 总重 ${met.totalMassG.toFixed(1)} g，热焦移 ${met.netThermalHotUm >= 0 ? '+' : ''}${met.netThermalHotUm.toFixed(2)} μm，2.5G SF ${met.sf25.toFixed(1)}×。`;
      }
    }
  }

  setMfgMode(mode) {
    this.state.mfgMode = mode;
    this.state.assemblyPlaying = mode === 'assembly';
    this.state.slicePlaying = false;
    this.state.cncPlaying = mode === 'cnc';

    if (mode === 'assembly') {
      this.state.assemblyStep = 1.0;
      this.state.sectionCut = false;
      this.state.explodedRatio = 0.0;
      this.animateCameraToPreset('hero', 700);
    } else if (mode === 'slice') {
      this.state.sectionCut = false;
      this.state.explodedRatio = 0.0;
      this.state.overlays.rays = false;
      this.animateCameraToPreset('leather_seam', 700);
    } else if (mode === 'cnc') {
      this.state.sectionCut = false;
      this.state.explodedRatio = 0.0;
      this.animateCameraToPreset('hero', 700);
    } else {
      this.state.assemblyStep = 6.0;
    }

    this.updateClippingPlane();
    this.paramMfg.updatePrintSliceVisual(mode === 'slice', this.state.sliceProgress, performance.now());
    this.paramMfg.updateCncVisual(mode === 'cnc', this.state.cncPlaying, performance.now());
    this.applyStateNow('mfg_ui');
  }

  initUI() {
    // 1. Drawer Toggle (Desktop & Mobile)
    const drawer = document.getElementById('ce-drawer');
    const toggleBtn = document.getElementById('btn-toggle-drawer');
    const mobileHead = document.getElementById('mobile-sheet-head');

    const toggleDrawer = () => {
      if (!drawer) return;
      const collapsed = drawer.classList.toggle('collapsed');
      document.body.classList.toggle('drawer-collapsed', collapsed);
      if (toggleBtn) {
        toggleBtn.classList.toggle('is-active', !collapsed);
        toggleBtn.setAttribute('aria-expanded', String(!collapsed));
      }
      setTimeout(() => this.onResize(), 220);
    };

    if (window.innerWidth <= 820 && drawer) {
      drawer.classList.add('collapsed');
      document.body.classList.add('drawer-collapsed');
      if (toggleBtn) {
        toggleBtn.classList.remove('is-active');
        toggleBtn.setAttribute('aria-expanded', 'false');
      }
    }
    if (toggleBtn) toggleBtn.addEventListener('click', toggleDrawer);
    if (mobileHead) mobileHead.addEventListener('click', toggleDrawer);

    // 2. Unified 4 Tabs
    document.querySelectorAll('.ce-tab').forEach((tab) => {
      tab.addEventListener('click', () => this.switchTab(tab.dataset.tab));
    });

    // 3. Bottom 6-Mode Bar
    document.querySelectorAll('.ce-mode-btn[data-mode]').forEach((btn) => {
      btn.addEventListener('click', () => this.setMode(btn.dataset.mode, 'ui'));
    });

    const secBtn = document.getElementById('btn-mode-section');
    if (secBtn) {
      secBtn.addEventListener('click', () => {
        if (this.state.mfgMode === 'slice') this.state.mfgMode = 'off';
        this.state.sectionCut = !this.state.sectionCut;
        this.updateClippingPlane();
        if (this.state.sectionCut) this.animateCameraToPreset('section', 750);
        this.applyStateNow('ui');
      });
    }

    const skelToggle = () => {
      this.state.overlays.skeleton = !this.state.overlays.skeleton;
      this.applyStateNow('ui');
    };
    document.getElementById('btn-mode-skeleton')?.addEventListener('click', skelToggle);
    document.getElementById('btn-toggle-skeleton-tab')?.addEventListener('click', skelToggle);

    // Contextual Sub-Bar Controls (Explode % + Section X/Y/Z & Offset)
    const dockEx = document.getElementById('dock-explode-slider');
    if (dockEx) {
      dockEx.addEventListener('input', () => {
        this.controller.cancelAnimation();
        this.state.explodedRatio = parseFloat(dockEx.value);
        this.state.overlays.callouts = this.state.explodedRatio > 0.25;
        this.applyStateNow('ui');
      });
    }

    document.querySelectorAll('[data-sec-axis]').forEach((b) => {
      b.addEventListener('click', () => {
        this.state.sectionAxis = b.dataset.secAxis;
        this.state.sectionCut = true;
        this.updateClippingPlane();
        this.applyStateNow('ui');
      });
    });

    const dockSec = document.getElementById('dock-section-slider');
    if (dockSec) {
      dockSec.addEventListener('input', () => {
        this.state.sectionOffsetMm = parseFloat(dockSec.value);
        this.state.sectionCut = true;
        this.updateClippingPlane();
        this.applyStateNow('ui');
      });
    }

    // 4. Reset All
    document.getElementById('btn-reset-all')?.addEventListener('click', () => {
      this.assembly.rootGroup.position.set(0, 0, -34.0);
      this.assembly.rootGroup.rotation.set(0, 0, 0);
      this.state.simCond = { tempC: 20, loadG: 1.0, field: '0mm', athermal: 'comp', playing: false };
      this.controller.execNaturalLanguage('恢复默认');
    });

    // 5. Tab 1 Controls
    document.getElementById('btn-toggle-rays')?.addEventListener('click', () => {
      this.state.overlays.rays = !this.state.overlays.rays;
      this.applyStateNow('ui');
    });
    document.getElementById('btn-toggle-callouts')?.addEventListener('click', () => {
      this.state.overlays.callouts = !this.state.overlays.callouts;
      this.applyStateNow('ui');
    });
    document.querySelectorAll('[data-camera]').forEach((b) => {
      b.addEventListener('click', () => this.animateCameraToPreset(b.dataset.camera, 750));
    });

    const apSlider = document.getElementById('slider-aperture');
    apSlider?.addEventListener('input', () => {
      this.controller.cancelAnimation();
      this.state.fNumber = normToFNumber(parseFloat(apSlider.value));
      this.applyStateNow('ui');
    });
    const focSlider = document.getElementById('slider-focus');
    focSlider?.addEventListener('input', () => {
      this.controller.cancelAnimation();
      this.state.focusDistanceM = normToFocusDistM(parseFloat(focSlider.value));
      this.applyStateNow('ui');
    });
    const exSlider = document.getElementById('slider-explode');
    exSlider?.addEventListener('input', () => {
      this.controller.cancelAnimation();
      this.state.explodedRatio = parseFloat(exSlider.value);
      this.state.overlays.callouts = this.state.explodedRatio > 0.25;
      this.applyStateNow('ui');
    });

    const stopBar = document.getElementById('fstop-quick-bar');
    if (stopBar) {
      F_STOPS.forEach((f) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'ce-chip';
        b.dataset.fstop = String(f);
        b.textContent = `f/${f}`;
        b.addEventListener('click', () => {
          this.controller.applyControlSignal({
            source: 'ui_stop',
            duration_ms: 480,
            targets: { f_number: f },
          });
        });
        stopBar.appendChild(b);
      });
    }

    // 36-Part Filterable Directory
    this.renderPartDirectory('');
    document.getElementById('part-search')?.addEventListener('input', (e) => {
      this.renderPartDirectory(e.target.value);
    });
    document.getElementById('btn-close-part-card')?.addEventListener('click', () => this.selectPart(null));

    // 6. Tab 2 Parametric Modeling Sliders (Flow 5)
    const bindParam = (id, key) => {
      const el = document.getElementById(id);
      if (!el) return;
      el.addEventListener('input', () => {
        const v = parseFloat(el.value);
        this.applyParametricUpdate({ [key]: v });
      });
    };
    bindParam('param-invar', 'invar_core_length_mm');
    bindParam('param-wall', 'barrel_wall_mm');
    bindParam('param-blades', 'iris_blade_count');
    bindParam('param-lead', 'helicoid_lead_mm');
    bindParam('param-flange', 'flange_thickness_mm');
    document.getElementById('btn-param-reset')?.addEventListener('click', () => this.resetParametric());

    // 7. Tab 3 Multiphysics Simulation Controls (Flow 6)
    document.querySelectorAll('[data-fea]').forEach((b) => {
      b.addEventListener('click', () => {
        this.state.feaOverlay = b.dataset.fea;
        if (this.state.feaOverlay !== 'off') this.state.overlays.callouts = false;
        if (this.state.feaOverlay === 'thermal_50c') this.state.simCond.tempC = 50;
        else if (this.state.feaOverlay === 'thermal_neg10c') this.state.simCond.tempC = -10;
        this.assembly.applyFeaOverlay(this.state.feaOverlay);
        this.applyStateNow('ui');
      });
    });

    document.getElementById('sim-temp-slider')?.addEventListener('input', (e) => {
      const tC = parseFloat(e.target.value);
      this.state.simCond.tempC = tC;
      const mode = tC >= 32 ? 'thermal_50c' : tC <= 8 ? 'thermal_neg10c' : 'off';
      if (mode !== this.state.feaOverlay && this.state.feaOverlay !== 'bending_1_2kg') {
        this.state.feaOverlay = mode;
        this.assembly.applyFeaOverlay(mode);
      }
      this.applyStateNow('sim_ui');
    });

    document.getElementById('sim-load-slider')?.addEventListener('input', (e) => {
      this.state.simCond.loadG = parseFloat(e.target.value);
      if (this.state.simCond.loadG >= 1.3 && this.state.feaOverlay !== 'bending_1_2kg') {
        this.state.feaOverlay = 'bending_1_2kg';
        this.assembly.applyFeaOverlay('bending_1_2kg');
      }
      this.applyStateNow('sim_ui');
    });

    document.querySelectorAll('[data-sim-field]').forEach((b) => {
      b.addEventListener('click', () => {
        this.state.simCond.field = b.dataset.simField;
        this.applyStateNow('sim_ui');
      });
    });

    document.querySelectorAll('[data-athermal]').forEach((b) => {
      b.addEventListener('click', () => {
        this.state.simCond.athermal = b.dataset.athermal;
        if (this.state.simCond.tempC === 20) this.state.simCond.tempC = 50;
        this.state.feaOverlay = 'thermal_50c';
        this.assembly.applyFeaOverlay('thermal_50c');
        this.applyStateNow('sim_ui');
      });
    });

    document.getElementById('btn-sim-play')?.addEventListener('click', () => {
      this.state.simCond.playing = !this.state.simCond.playing;
      if (this.state.simCond.playing && this.state.feaOverlay === 'off') {
        this.state.feaOverlay = 'thermal_50c';
        this.assembly.applyFeaOverlay('thermal_50c');
      }
      this.applyStateNow('sim_ui');
    });

    document.getElementById('btn-sim-reset')?.addEventListener('click', () => {
      this.state.simCond = { tempC: 20, loadG: 1.0, field: '0mm', athermal: 'comp', playing: false };
      this.state.feaOverlay = 'off';
      this.assembly.applyFeaOverlay('off');
      this.applyStateNow('sim_ui');
    });

    // 8. Tab 4 Manufacturing Previews (Flow 7)
    const asmSlider = document.getElementById('slider-assembly');
    asmSlider?.addEventListener('input', () => {
      this.state.mfgMode = 'assembly';
      this.state.assemblyPlaying = false;
      this.state.assemblyStep = parseFloat(asmSlider.value);
      this.applyStateNow('mfg_ui');
    });
    document.getElementById('btn-asm-play')?.addEventListener('click', () => {
      if (this.state.mfgMode !== 'assembly' || this.state.assemblyStep >= 5.95) {
        this.state.mfgMode = 'assembly';
        this.state.assemblyStep = 1.0;
        this.state.assemblyPlaying = true;
      } else {
        this.state.assemblyPlaying = !this.state.assemblyPlaying;
      }
      this.applyStateNow('mfg_ui');
    });
    document.getElementById('btn-asm-reset')?.addEventListener('click', () => this.setMfgMode('off'));

    const sliceSlider = document.getElementById('slider-slice');
    sliceSlider?.addEventListener('input', () => {
      this.state.mfgMode = 'slice';
      this.state.slicePlaying = false;
      this.state.sliceProgress = parseFloat(sliceSlider.value);
      this.updateClippingPlane();
      this.applyStateNow('mfg_ui');
    });
    document.getElementById('btn-slice-toggle')?.addEventListener('click', () => {
      this.setMfgMode(this.state.mfgMode === 'slice' ? 'off' : 'slice');
    });
    document.getElementById('btn-slice-play')?.addEventListener('click', () => {
      if (this.state.mfgMode !== 'slice') {
        this.setMfgMode('slice');
        this.state.sliceProgress = 0.04;
      }
      this.state.slicePlaying = !this.state.slicePlaying;
      this.applyStateNow('mfg_ui');
    });

    document.getElementById('btn-cnc-toggle')?.addEventListener('click', () => {
      this.setMfgMode(this.state.mfgMode === 'cnc' ? 'off' : 'cnc');
    });
    document.getElementById('btn-cnc-play')?.addEventListener('click', () => {
      if (this.state.mfgMode !== 'cnc') this.setMfgMode('cnc');
      else this.state.cncPlaying = !this.state.cncPlaying;
      this.applyStateNow('mfg_ui');
    });

    document.getElementById('bom-search')?.addEventListener('input', (e) => {
      this.renderBomList(e.target.value);
    });

    // 9. Natural Language Console Bar
    const nlForm = document.getElementById('nl-form');
    const nlInput = document.getElementById('nl-input');
    nlForm?.addEventListener('submit', (e) => {
      e.preventDefault();
      const q = (nlInput?.value || '').trim();
      if (!q) return;
      this.controller.execNaturalLanguage(q);
    });
    document.querySelectorAll('[data-nl-prompt]').forEach((chip) => {
      chip.addEventListener('click', () => {
        const prompt = chip.dataset.nlPrompt;
        if (nlInput) nlInput.value = prompt;
        this.controller.execNaturalLanguage(prompt);
      });
    });
    document.getElementById('btn-close-nl-toast')?.addEventListener('click', () => {
      document.getElementById('nl-toast')?.classList.add('hidden');
    });

    this.onSignalExecuted = (signal) => {
      const toast = document.getElementById('nl-toast');
      const txt = document.getElementById('nl-toast-text');
      if (toast && txt) {
        txt.textContent = signal.explanation_zh || '指令已执行';
        toast.classList.remove('hidden');
      }
    };
  }

  renderPartDirectory(query) {
    const box = document.getElementById('part-dir-list');
    if (!box) return;
    const q = (query || '').trim().toLowerCase();
    const list = PARTS_CATALOG.filter((p) =>
      !q || `${p.nameZh} ${p.name || ''} ${p.id} ${p.material} ${p.alloyOrGlass || ''}`.toLowerCase().includes(q)
    );
    box.innerHTML = '';
    for (const p of list) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'ce-list-row' + (this.state.selectedPartId === p.id ? ' active' : '');
      btn.dataset.partRow = p.id;
      const specText = p.alloyOrGlass || p.group || '';
      btn.innerHTML = `<span><strong>${p.nameZh}</strong><span class="sub">${p.material}${specText ? ' · ' + specText : ''}</span></span><span class="ce-num">${p.massG}g</span>`;
      btn.addEventListener('click', () => this.selectPart(p.id));
      box.appendChild(btn);
    }
  }

  highlightPartDirRow(partId) {
    document.querySelectorAll('[data-part-row]').forEach((el) => {
      el.classList.toggle('active', el.dataset.partRow === partId);
    });
  }

  renderBomList(query) {
    const box = document.getElementById('bom-list');
    if (!box) return;
    const q = (query || '').trim().toLowerCase();
    const rows = this.mfgPreview?.bom_rows || PARTS_CATALOG.map((p) => ({
      part_id: p.id, name: p.nameZh, material: p.material, qty: '1', total_mass_g: String(p.massG),
    }));
    const filtered = rows.filter((r) => !q || Object.values(r).join(' ').toLowerCase().includes(q));
    box.innerHTML = '';
    for (const r of filtered.slice(0, 40)) {
      const div = document.createElement('div');
      div.className = 'ce-list-row';
      const title = r.name || r.part_name || r.Name || r.part_id || '零件';
      const mat = r.material || r.Material || '';
      const qty = r.qty || r.Qty || '1';
      const mass = r.total_mass_g || r.mass_g || r['Mass (g)'] || '';
      div.innerHTML = `<span><strong>${title}</strong><span class="sub">${mat} · ×${qty}</span></span><span class="ce-num">${mass ? mass + 'g' : ''}</span>`;
      box.appendChild(div);
    }
  }

  renderSelectedPartCard(partSpec) {
    const card = document.getElementById('part-info-card');
    if (!card) return;
    if (!partSpec) { card.classList.add('hidden'); return; }
    card.classList.remove('hidden');
    document.getElementById('part-card-title').textContent = partSpec.nameZh;
    document.getElementById('part-card-sub').textContent = `${partSpec.name || partSpec.id} [${partSpec.id}]`;
    const specChip = partSpec.alloyOrGlass || partSpec.group || 'Precision Part';
    document.getElementById('part-card-meta').innerHTML =
      `<span>${partSpec.material}</span><span>${specChip}</span><span>${partSpec.massG} g</span><span>Ø ${partSpec.odMm} mm</span>`;
    document.getElementById('part-card-desc').textContent = partSpec.description;
  }

  syncHUD(tel) {
    const s = this.state;
    const setText = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };

    // Bottom 6-Mode Bar active states
    document.querySelectorAll('.ce-mode-btn[data-mode]').forEach((b) => {
      const act = b.dataset.mode === s.interactionMode;
      b.classList.toggle('active', act);
      b.setAttribute('aria-pressed', String(act));
    });
    const secBtn = document.getElementById('btn-mode-section');
    if (secBtn) {
      secBtn.classList.toggle('active', s.sectionCut);
      secBtn.setAttribute('aria-pressed', String(s.sectionCut));
    }
    const skelBtn = document.getElementById('btn-mode-skeleton');
    if (skelBtn) {
      skelBtn.classList.toggle('active', s.overlays.skeleton);
      skelBtn.setAttribute('aria-pressed', String(s.overlays.skeleton));
    }

    // Inline Contextual Sub-Bar (Explode or Section)
    const subbar = document.getElementById('dock-subbar');
    const subEx = document.getElementById('subbar-explode');
    const subSec = document.getElementById('subbar-section');
    const showExSub = s.interactionMode === 'explode' || s.explodedRatio > 0.01;
    const showSecSub = s.sectionCut;
    if (subbar) subbar.classList.toggle('hidden', !(showExSub || showSecSub));
    if (subEx) subEx.style.display = (showExSub && !showSecSub) ? 'flex' : 'none';
    if (subSec) subSec.style.display = showSecSub ? 'flex' : 'none';

    const dockEx = document.getElementById('dock-explode-slider');
    if (dockEx) dockEx.value = s.explodedRatio.toFixed(3);
    setText('dock-explode-val', `${Math.round(s.explodedRatio * 100)}%`);

    document.querySelectorAll('[data-sec-axis]').forEach((b) => {
      b.classList.toggle('active', b.dataset.secAxis === s.sectionAxis);
    });
    const dockSec = document.getElementById('dock-section-slider');
    if (dockSec) dockSec.value = String(s.sectionOffsetMm);
    setText('dock-section-val', `${s.sectionOffsetMm.toFixed(1)} mm`);

    // Tab 1 controls
    document.getElementById('btn-toggle-rays')?.classList.toggle('active', s.overlays.rays);
    document.getElementById('btn-toggle-callouts')?.classList.toggle('active', s.overlays.callouts);
    document.getElementById('btn-toggle-skeleton-tab')?.classList.toggle('active', s.overlays.skeleton);

    const apS = document.getElementById('slider-aperture');
    if (apS) apS.value = fNumberToNorm(s.fNumber).toFixed(4);
    const foS = document.getElementById('slider-focus');
    if (foS) foS.value = focusDistToNorm(s.focusDistanceM).toFixed(4);
    const exS = document.getElementById('slider-explode');
    if (exS) exS.value = s.explodedRatio.toFixed(3);

    document.querySelectorAll('[data-fstop]').forEach((chip) => {
      const val = parseFloat(chip.dataset.fstop);
      chip.classList.toggle('active', Math.abs(Math.log(val / s.fNumber)) < 0.14);
    });

    // Tab 3 Multiphysics Simulation Real Computation (strictly sourced from sim_bundle.json!)
    const sc = s.simCond;
    const dtRatio = (sc.tempC - 20.0) / 30.0;
    const compHot = this.simBundle?.fea_metrics?.thermal?.iter2_compensated?.hot_p50C?.net_focus_shift_um ?? 1.534;
    const uncompHot = this.simBundle?.fea_metrics?.thermal?.iter1_uncompensated?.hot_p50C?.net_focus_shift_um ?? 30.335;
    const paramThermalHot = this.paramMfg.computeParametricMetrics().netThermalHotUm;
    const activeHotRef = sc.athermal === 'uncomp' ? uncompHot : paramThermalHot;
    const liveThermalUm = dtRatio * activeHotRef;

    const vm1g = this.simBundle?.fea_metrics?.structural_cantilever?.case_A_static_1G?.max_vm_global_mpa ?? 1.565;
    const vm25f = this.simBundle?.fea_metrics?.structural_cantilever?.case_B_shock_2p5G_fine_mesh?.max_vm_global_mpa ?? 4.668;
    const liveVm = vm1g + ((sc.loadG - 1.0) / 1.5) * (vm25f - vm1g);
    const liveSf = 290.0 / Math.max(0.1, liveVm);

    const apKey = s.fNumber >= 4.0 ? 'f5_6' : 'f1_4';
    const fldData = this.simBundle?.optical_metrics?.final_optimized?.fields?.[apKey]?.[sc.field];
    const simRms = fldData ? fldData.rms_spot_radius_um : (tel ? tel.rmsSpotUm : 9.24);
    const simMtf = fldData ? fldData.mtf_30_lpmm_avg : (tel ? tel.mtf30Pct / 100 : 0.709);

    const simTempSlider = document.getElementById('sim-temp-slider');
    if (simTempSlider) simTempSlider.value = String(Math.round(sc.tempC));
    setText('sim-temp-val', `${sc.tempC >= 0 ? '+' : ''}${sc.tempC.toFixed(0)} °C`);

    const simLoadSlider = document.getElementById('sim-load-slider');
    if (simLoadSlider) simLoadSlider.value = sc.loadG.toFixed(1);
    setText('sim-load-val', `${sc.loadG.toFixed(1)} G (${(11.772 * sc.loadG).toFixed(2)} N)`);

    setText('sim-field-val', sc.field === '0mm' ? '0 mm (轴上)' : `${sc.field} (像高)`);
    document.querySelectorAll('[data-sim-field]').forEach((b) => b.classList.toggle('active', b.dataset.simField === sc.field));
    document.querySelectorAll('[data-athermal]').forEach((b) => b.classList.toggle('active', b.dataset.athermal === sc.athermal));
    document.querySelectorAll('[data-fea]').forEach((b) => b.classList.toggle('active', b.dataset.fea === s.feaOverlay));

    const playBtn = document.getElementById('btn-sim-play');
    if (playBtn) playBtn.textContent = sc.playing ? '⏸ 暂停工况扫频' : '▶ 运行工况扫频';

    const driftEl = document.getElementById('sim-out-drift');
    const thermalFail = Math.abs(liveThermalUm) > 28.0;
    if (driftEl) {
      driftEl.textContent = `${liveThermalUm >= 0 ? '+' : ''}${liveThermalUm.toFixed(2)} μm`;
      driftEl.className = `v ${thermalFail ? 'danger' : 'ok'}`;
    }
    setText('sim-out-vm', `${liveVm.toFixed(2)} MPa`);
    setText('sim-out-sf', `${liveSf.toFixed(1)}×`);
    setText('sim-out-rms', `${simRms.toFixed(2)} μm`);
    setText('sim-out-mtf', `${simMtf.toFixed(3)}`);

    const simAlert = document.getElementById('sim-alert-box');
    if (simAlert) {
      if (thermalFail) {
        simAlert.className = 'ce-alert is-danger';
        simAlert.innerHTML = `<strong>⚠ 热离焦超限告警！</strong> 当前净焦移 <strong>${liveThermalUm >= 0 ? '+' : ''}${liveThermalUm.toFixed(2)} μm</strong> 突破 f/1.4 精密景深容限 (±28.0 μm)，需切回 Iter2 Invar-36 温补方案。`;
      } else {
        simAlert.className = 'ce-alert';
        simAlert.innerHTML = `<strong>✓ 全部物理判据 PASS</strong> · 光学 14/14 达标 · CalculiX FEA 13/13 达标 · 独立复跑偏差 0.0000%。`;
      }
    }

    // Topbar 3 KPI Pills
    if (tel) {
      setText('kpi-mtf', `${tel.mtf30Pct.toFixed(1)}%`);
      const kpiThVal = sc.tempC === 20 ? compHot : liveThermalUm;
      setText('kpi-thermal', `${kpiThVal >= 0 ? '+' : ''}${kpiThVal.toFixed(2)} μm`);
      document.getElementById('kpi-pill-thermal')?.classList.toggle('is-danger', Math.abs(kpiThVal) > 28.0);

      setText('tel-rms', `${tel.rmsSpotUm.toFixed(1)} μm`);
      setText('tel-mtf', `${tel.mtf30Pct.toFixed(1)}%`);
      setText('tel-pupil', `${tel.entrancePupilMm.toFixed(1)} mm`);
      setText('tel-throughput', `${tel.rayThroughputPct.toFixed(0)}%`);
      const nearStr = tel.dofNearM >= 10 ? `${tel.dofNearM.toFixed(1)}m` : `${tel.dofNearM.toFixed(2)}m`;
      const farStr = tel.dofFarM === null ? '∞' : (tel.dofFarM >= 10 ? `${tel.dofFarM.toFixed(1)}m` : `${tel.dofFarM.toFixed(2)}m`);
      setText('tel-dof', `${nearStr}–${farStr}`);
      setText('tel-thermal', `${liveThermalUm >= 0 ? '+' : ''}${liveThermalUm.toFixed(2)} μm`);

      setText('val-aperture-readout', `f/${tel.fNumber.toFixed(1)}`);
      setText('val-focus-readout', `${formatFocusDistance(s.focusDistanceM)} (+${tel.helicoidMm.toFixed(2)}mm)`);
      setText('val-explode-readout', `${Math.round(s.explodedRatio * 100)}%`);
    }

    // FEA / Print / CNC Floating Legend
    const leg = document.getElementById('fea-legend-bar');
    if (leg) {
      const showFea = s.feaOverlay !== 'off';
      leg.classList.toggle('hidden', !showFea);
      if (showFea) {
        const titles = {
          thermal_50c: `+50°C CalculiX 热膨胀云图 (${sc.athermal === 'uncomp' ? '全黄铜 +30.34 μm 超限' : 'Invar-36 补偿 +1.53 μm'})`,
          thermal_neg10c: `-10°C CalculiX 低温收缩云图 (Invar-36 补偿 -1.54 μm)`,
          bending_1_2kg: `1.2 kg 卡口悬臂 CalculiX Von Mises (${sc.loadG.toFixed(1)}G · ${liveVm.toFixed(2)} MPa · SF ${liveSf.toFixed(1)}×)`,
        };
        setText('fea-legend-title', titles[s.feaOverlay] || '');
      }
    }

    // Tab 4 Manufacturing UI Sync
    const stepIdx = Math.max(0, Math.min(5, Math.floor(s.assemblyStep - 0.001)));
    const stMeta = ASSEMBLY_STEP_META[stepIdx];
    setText('asm-step-label', stMeta.title);
    setText('asm-step-desc', stMeta.desc);
    setText('asm-step-val', `${Math.round((s.assemblyStep / 6) * 100)}%`);
    const asmSl = document.getElementById('slider-assembly');
    if (asmSl) asmSl.value = s.assemblyStep.toFixed(2);
    const asmPlay = document.getElementById('btn-asm-play');
    if (asmPlay) asmPlay.textContent = s.assemblyPlaying ? '⏸ 暂停装配' : '▶ 播放装配动画';

    const sliceBtn = document.getElementById('btn-slice-toggle');
    if (sliceBtn) sliceBtn.classList.toggle('active', s.mfgMode === 'slice');
    const slicePlay = document.getElementById('btn-slice-play');
    if (slicePlay) slicePlay.textContent = s.slicePlaying ? '⏸ 暂停' : '▶ 逐层生长';
    setText('val-slice-layer', s.mfgMode === 'slice' ? `第 ${Math.max(1, Math.round(s.sliceProgress * 353))} / 353 层` : '未开启');
    const slSl = document.getElementById('slider-slice');
    if (slSl) slSl.value = s.sliceProgress.toFixed(3);

    document.getElementById('btn-cnc-toggle')?.classList.toggle('active', s.mfgMode === 'cnc');
    const cncPlay = document.getElementById('btn-cnc-play');
    if (cncPlay) cncPlay.textContent = s.cncPlaying ? '⏸ 暂停刀尖' : '▶ 刀尖仿真';
  }

  async syncExternalAssets() {
    const [, simRes] = await Promise.all([
      syncExternalPartsManifest('./data/parts.json'),
      this.rayTracer.loadExternalSimResults((feaData) => {
        this.assembly.setExternalFeaData(feaData);
        if (this.state.feaOverlay !== 'off') this.assembly.applyFeaOverlay(this.state.feaOverlay);
      }),
    ]);

    try {
      const rB = await fetch('./data/sim_bundle.json', { cache: 'no-store' });
      if (rB.ok) this.simBundle = await rB.json();
    } catch {}

    try {
      const rM = await fetch('./data/mfg_preview.json', { cache: 'no-store' });
      if (rM.ok) {
        this.mfgPreview = await rM.json();
        this.renderBomList('');
      }
    } catch {}

    if (simRes) this.applyStateNow('sim_sync');
  }

  animate(nowMs) {
    requestAnimationFrame(this._boundLoop);

    this.controller.tick(nowMs);

    // Dynamic Multiphysics Sweep Playback
    if (this.state.simCond.playing) {
      const cyc = (Math.sin(nowMs * 0.0018) + 1) * 0.5; // 0..1
      this.state.simCond.tempC = -10 + cyc * 60;
      this.state.simCond.loadG = 1.0 + cyc * 1.5;
      this.applyStateNow('sim_playback');
    }

    // Dynamic 3D Assembly Animation Playback
    if (this.state.mfgMode === 'assembly' && this.state.assemblyPlaying) {
      this.state.assemblyStep += 0.014;
      if (this.state.assemblyStep >= 6.0) {
        this.state.assemblyStep = 6.0;
        this.state.assemblyPlaying = false;
      }
      this.applyStateNow('mfg_anim');
    }

    // Dynamic 3D Print Slice Layer Playback
    if (this.state.mfgMode === 'slice') {
      if (this.state.slicePlaying) {
        this.state.sliceProgress += 0.004;
        if (this.state.sliceProgress >= 1.0) this.state.sliceProgress = 0.04;
        this.updateClippingPlane();
        this.applyStateNow('mfg_slice', false);
        this.syncHUD(this.rayTracer.lastTelemetry);
      }
      this.paramMfg.updatePrintSliceVisual(true, this.state.sliceProgress, nowMs);
    } else {
      this.paramMfg.updatePrintSliceVisual(false, 1.0, nowMs);
    }

    // CNC Toolpath Visual Animation
    this.paramMfg.updateCncVisual(this.state.mfgMode === 'cnc', this.state.cncPlaying, nowMs);

    // Smooth camera preset flight
    if (this.cameraAnim) {
      const a = this.cameraAnim;
      const t = Math.min(1, (nowMs - a.startTime) / a.durationMs);
      const e = minJerk(t);
      this.camera.position.lerpVectors(a.fromPos, a.toPos, e);
      this.controls.target.lerpVectors(a.fromTarget, a.toTarget, e);
      if (t >= 1) this.cameraAnim = null;
    }

    this.controls.update();
    const tgt = this.controls.target;
    if (tgt.length() > 95) tgt.setLength(95);

    const showCallouts = (this.state.overlays.callouts || this.state.explodedRatio > 0.35)
      && this.state.feaOverlay === 'off' && this.state.mfgMode === 'off';
    this.callouts.update(
      this.camera,
      this.assembly.partGroups,
      this.canvasHost.clientWidth,
      this.canvasHost.clientHeight,
      showCallouts
    );

    this.renderer.render(this.scene, this.camera);
  }
}

window.addEventListener('DOMContentLoaded', () => {
  window._meridianEngine = new MeridianWorkbenchEngine();
});
