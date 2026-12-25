// Meridian No. 7 Brass Precision Camera Lens — Cantus Engineering WebGL2 Workbench
// Main Engine: Luxury Optical Studio Lighting, 4 Interaction Modes, Direct Mechanism Free-Drag,
// Real-Time 3D Snell Raytracing, WebGL2 Longitudinal Section Cut, FEA Overlays & NL Control.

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

const CAMERA_PRESETS = {
  hero:             { pos: [128, 52, 138],  target: [0, 0, 6] },
  front_glass:      { pos: [28, 16, 152],   target: [0, 0, 26] },
  front_craft:      { pos: [92, 34, 134],   target: [0, 0, 16] },
  leather_seam:     { pos: [106, 68, 38],   target: [0, 2, 10] },
  iris_rays:        { pos: [52, 18, 146],   target: [0, 0, 18] },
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
      interactionMode: 'orbit', // 'orbit' | 'drag_whole' | 'drag_mechanism' | 'explode'
      fNumber: 1.4,
      focusDistanceM: Infinity,
      sectionCut: false,
      explodedRatio: 0.0,
      feaOverlay: 'off', // 'off' | 'thermal_50c' | 'thermal_neg10c' | 'bending_1_2kg'
      overlays: {
        rays: true,
        skeleton: false,
        callouts: false,
      },
      selectedPartId: null,
    };

    this.cameraAnim = null;
    this.dragSession = null;
    this.hoverPartId = null;
    this.pointerDownPos = new THREE.Vector2();
    this.raycaster = new THREE.Raycaster();
    this.ndc = new THREE.Vector2();

    this.initRendererAndScene();
    this.initAssemblyAndSystems();
    this.initInteractionHandlers();
    this.initUI();

    this.controller = new CantusEngineeringController(this);
    this.controller.exposeGlobalAPI();

    // Initial kinematic & optical evaluation
    this.applyStateNow('init', true);
    this.updateClippingPlane();
    this.onResize();

    // Non-blocking external peer sync (Stream 1 parts.json + Stream 3 rays/FEA JSONs)
    this.syncExternalAssets();

    // Render loop
    this._boundLoop = this.animate.bind(this);
    requestAnimationFrame(this._boundLoop);
  }

  initRendererAndScene() {
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x0c0f14);

    // Subtle radial optical studio backdrop floor disc (purely atmospheric, below camera polar floor)
    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: false,
      powerPreference: 'high-performance',
      preserveDrawingBuffer: true, // Enables clean screenshot capture during verification
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.14;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.localClippingEnabled = true;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    this.canvasHost.appendChild(this.renderer.domElement);
    this.renderer.domElement.style.touchAction = 'none';

    // Studio IBL environment via RoomEnvironment (100% offline procedural PBR reflections!)
    const pmrem = new THREE.PMREMGenerator(this.renderer);
    this.envRT = pmrem.fromScene(new RoomEnvironment(), 0.04);
    this.scene.environment = this.envRT.texture;
    pmrem.dispose();

    // Perspective camera calibrated for mm scale (near=2, far=2600 -> ultra-crisp 24-bit depth buffer!)
    const w = this.canvasHost.clientWidth || window.innerWidth;
    const h = this.canvasHost.clientHeight || window.innerHeight;
    this.camera = new THREE.PerspectiveCamera(34, w / h, 2.0, 2600.0);
    this.camera.position.set(...CAMERA_PRESETS.hero.pos);

    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.target.set(...CAMERA_PRESETS.hero.target);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.08;
    this.controls.minDistance = 82.0;
    this.controls.maxDistance = 420.0;
    this.controls.minPolarAngle = 0.12;
    this.controls.maxPolarAngle = Math.PI - 0.12;
    this.controls.rotateSpeed = 0.78;
    this.controls.zoomSpeed = 0.92;
    this.controls.panSpeed = 0.72;
    this.controls.update();

    this.controls.addEventListener('start', () => {
      this.cameraAnim = null;
    });

    // Multi-Point Precision Optical Studio Lighting Rig
    const hemi = new THREE.HemisphereLight(0xdbe8f8, 0x1b140d, 0.52);
    this.scene.add(hemi);

    // Warm overhead softbox key light (reveals turned brass satin lines & diamond knurling)
    const keyLight = new THREE.DirectionalLight(0xfff1dc, 2.35);
    keyLight.position.set(120, 155, 130);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 20;
    keyLight.shadow.camera.far = 480;
    keyLight.shadow.camera.left = -120;
    keyLight.shadow.camera.right = 120;
    keyLight.shadow.camera.top = 120;
    keyLight.shadow.camera.bottom = -120;
    keyLight.shadow.bias = -0.0005;
    this.scene.add(keyLight);

    // Crisp cool cyan-white grazing rim light (illuminates calfskin pebble micro-relief & AR glass edges!)
    const rimLight = new THREE.DirectionalLight(0xb8e0ff, 1.45);
    rimLight.position.set(-140, 80, -90);
    this.scene.add(rimLight);

    // Warm low brass bounce fill light
    const fillLight = new THREE.DirectionalLight(0xe6ba78, 0.85);
    fillLight.position.set(70, -110, 90);
    this.scene.add(fillLight);

    // Subtle front optical specular accent light (makes curved AR meniscus glass & 9 iris blades shimmer!)
    const opticSpark = new THREE.PointLight(0x88e5ff, 0.65, 320, 1.5);
    opticSpark.position.set(22, 34, 135);
    this.scene.add(opticSpark);

    // Subtle studio stage reference ring under lens (dark brushed anodized aesthetic)
    const stageGrid = new THREE.PolarGridHelper(135, 12, 4, 72, 0x262f3d, 0x19202b);
    stageGrid.position.set(0, -48, 0);
    stageGrid.material.transparent = true;
    stageGrid.material.opacity = 0.34;
    this.scene.add(stageGrid);
  }

  initAssemblyAndSystems() {
    // Shared local clipping plane (modified dynamically to match rootGroup local YZ plane!)
    this.sectionPlane = new THREE.Plane(new THREE.Vector3(-1, 0, 0), 0);
    this.clipPlanes = []; // Empty when sectionCut === false; [this.sectionPlane] when true

    this.materials = createMaterialLibrary(this.renderer, this.clipPlanes);
    this.assembly = buildMeridianLensAssembly(this.materials, this.clipPlanes);
    this.scene.add(this.assembly.rootGroup);

    // All pickable meshes list for fast raycasting
    this.pickableMeshes = [];
    for (const meshes of Object.values(this.assembly.partMetaMeshes)) {
      for (const m of meshes) this.pickableMeshes.push(m);
    }

    // 3D Snell Raytracer, Opto-Mechanical Skeleton, VQA-02 Rim Highlighter & Explode Callouts
    this.rayTracer = new OpticalRayTracer3D(this.assembly.rootGroup);
    this.skeleton = new OptoMechanicalSkeleton(this.assembly.rootGroup);
    this.highlighter = new SelectionHighlighter(this.scene, this.clipPlanes);
    this.callouts = new CalloutOverlayManager(this.calloutLayer);
  }

  updateClippingPlane() {
    this.clipPlanes.length = 0;
    if (this.state.sectionCut) {
      this.assembly.rootGroup.updateWorldMatrix(true, false);
      // Transform local plane (-1, 0, 0) passing through local origin (0,0,0) into world space
      const worldOrigin = new THREE.Vector3(0, 0, 0).applyMatrix4(this.assembly.rootGroup.matrixWorld);
      const normalMat = new THREE.Matrix3().getNormalMatrix(this.assembly.rootGroup.matrixWorld);
      const worldNormal = new THREE.Vector3(-1, 0, 0).applyMatrix3(normalMat).normalize();
      this.sectionPlane.setFromNormalAndCoplanarPoint(worldNormal, worldOrigin);
      this.clipPlanes.push(this.sectionPlane);
    }
  }

  applyStateNow(source = 'ui', updateRaysAndHud = true) {
    this.state.revision += 1;
    this.state.updatedBy = source;

    const kin = this.assembly.updateKinematics(this.state);
    this.rayTracer.setVisible(this.state.overlays.rays);

    if (updateRaysAndHud) {
      const tel = this.rayTracer.update(this.state);
      this.rayTracer.renderSpotDiagram(this.spotCanvas);
      this.skeleton.update(this.state, kin);
      this.syncUIWithState(tel);
    } else {
      this.skeleton.update(this.state, kin);
    }
    this.highlighter.syncTransforms();
  }

  setMode(mode, source = 'ui', skipAnimCancel = false) {
    const valid = ['orbit', 'drag_whole', 'drag_mechanism', 'explode'];
    if (!valid.includes(mode)) return;
    if (!skipAnimCancel && this.controller) this.controller.cancelAnimation();
    this.state.interactionMode = mode;

    // Entering explode mode smoothly opens the lens if currently closed
    if (mode === 'explode' && this.state.explodedRatio < 0.05 && source === 'ui') {
      this.state.overlays.callouts = true;
      this.controller.applyControlSignal({
        source: 'ui_mode',
        duration_ms: 1400,
        targets: { exploded_ratio: 0.85, overlays: { callouts: true, rays: false }, camera_preset: 'explode_overview' },
      });
    } else if (mode !== 'explode' && this.state.explodedRatio > 0.01 && source === 'ui') {
      // Keep user's explode ratio unless they explicitly slide it back; just update badge/hint
    }

    this.updateModeHintBanner();
    this.applyStateNow(source);
  }

  selectPart(partId) {
    if (!partId || !PARTS_BY_ID[partId]) {
      this.state.selectedPartId = null;
      this.highlighter.clear();
      this.renderSelectedPartCard(null);
      return;
    }
    this.state.selectedPartId = partId;
    this.highlighter.select(partId, this.assembly.partMetaMeshes);
    this.renderSelectedPartCard(PARTS_BY_ID[partId]);
  }

  animateCameraToPreset(presetName, durationMs = 950) {
    const p = CAMERA_PRESETS[presetName];
    if (!p) return;
    // Scale distance modestly on narrow portrait mobile so the entire lens fits cleanly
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

    // Filter out triangles clipped away by the active section plane!
    for (const h of hits) {
      if (this.state.sectionCut && this.sectionPlane.distanceToPoint(h.point) < -0.05) {
        continue;
      }
      if (h.object.userData && h.object.userData.partId) {
        return h;
      }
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

      // Mode: Direct Optical-Mechanical Free-Drag
      if (mode === 'drag_mechanism' && partId) {
        const spec = PARTS_BY_ID[partId];
        if (spec && spec.interactiveRole !== 'static') {
          this.controller.cancelAnimation();
          this.cameraAnim = null;
          this.controls.enabled = false;
          dom.setPointerCapture(e.pointerId);

          this.dragSession = {
            kind: 'mechanism',
            role: spec.interactiveRole,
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
      }

      // Mode: Whole-Assembly 6-DoF Free-Drag (dragging empty space still orbits!)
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
          const delta = (totalDx - totalDy * 0.45) / 240.0;

          if (ds.role === 'focus') {
            const nextNorm = Math.max(0, Math.min(1, ds.startFocusNorm + delta));
            this.state.focusDistanceM = normToFocusDistM(nextNorm);
            this.applyStateNow('manual_drag');
          } else if (ds.role === 'aperture') {
            const nextNorm = Math.max(0, Math.min(1, ds.startApertureNorm + delta * 1.1));
            this.state.fNumber = normToFNumber(nextNorm);
            this.applyStateNow('manual_drag');
          } else if (ds.role === 'optical_element' || ds.role === 'retaining') {
            // Project screen drag onto the lens optical +Z axis in screen space!
            const zAxisWorld = new THREE.Vector3(0, 0, 1).applyQuaternion(this.assembly.rootGroup.quaternion);
            const p0 = this.assembly.rootGroup.position.clone().project(this.camera);
            const p1 = this.assembly.rootGroup.position.clone().add(zAxisWorld.multiplyScalar(25)).project(this.camera);
            const sx = (p1.x - p0.x) * (dom.clientWidth * 0.5);
            const sy = -(p1.y - p0.y) * (dom.clientHeight * 0.5);
            const sLen = Math.hypot(sx, sy) || 1;
            const projPx = (totalDx * sx + totalDy * sy) / sLen;
            const grp = this.assembly.partGroups[ds.partId];
            if (grp) {
              grp.userData.manualZOffset = Math.max(-42, Math.min(92, ds.startManualZ + projPx * 0.48));
              this.applyStateNow('manual_drag');
            }
          }
        } else if (ds.kind === 'whole') {
          ds.lastX = e.clientX;
          ds.lastY = e.clientY;
          if (ds.tiltMode) {
            this.assembly.rootGroup.rotation.y += dx * 0.008;
            this.assembly.rootGroup.rotation.x += dy * 0.008;
          } else {
            // Translate whole assembly in camera view plane, clamped safely inside studio bounds
            const right = new THREE.Vector3().setFromMatrixColumn(this.camera.matrixWorld, 0);
            const up = new THREE.Vector3().setFromMatrixColumn(this.camera.matrixWorld, 1);
            const dist = this.camera.position.distanceTo(this.controls.target);
            const scale = (dist * 0.0014);
            this.assembly.rootGroup.position.addScaledVector(right, dx * scale);
            this.assembly.rootGroup.position.addScaledVector(up, -dy * scale);
            this.assembly.rootGroup.position.x = Math.max(-75, Math.min(75, this.assembly.rootGroup.position.x));
            this.assembly.rootGroup.position.y = Math.max(-42, Math.min(58, this.assembly.rootGroup.position.y));
            this.assembly.rootGroup.position.z = Math.max(-95, Math.min(35, this.assembly.rootGroup.position.z));
          }
          this.updateClippingPlane();
          this.highlighter.syncTransforms();
          this.state.revision += 1;
          this.state.updatedBy = 'manual_drag';
        }
        return;
      }

      // Hover cursor affordance in Mechanism / Whole modes
      if (this.state.interactionMode === 'drag_mechanism' || this.state.interactionMode === 'drag_whole') {
        const hit = this.getHitFromPointer(e.clientX, e.clientY);
        const pid = hit ? hit.object.userData.partId : null;
        this.hoverPartId = pid;
        if (this.state.interactionMode === 'drag_whole') {
          dom.style.cursor = pid ? 'grab' : 'default';
        } else if (pid && PARTS_BY_ID[pid]?.interactiveRole !== 'static') {
          dom.style.cursor = 'grab';
        } else {
          dom.style.cursor = 'default';
        }
      } else {
        dom.style.cursor = 'default';
      }
    });

    const endDrag = (e) => {
      const movedDist = Math.hypot(e.clientX - this.pointerDownPos.x, e.clientY - this.pointerDownPos.y);
      if (this.dragSession) {
        try { dom.releasePointerCapture(this.dragSession.pointerId); } catch {}
        this.dragSession = null;
        this.controls.enabled = true;
        dom.style.cursor = 'default';
        if (movedDist > 5) return;
      }

      // Clean single-click selection (VQA-02: rim outline + part info card, NEVER solid paint!)
      if (movedDist <= 5) {
        const hit = this.getHitFromPointer(e.clientX, e.clientY);
        this.selectPart(hit ? hit.object.userData.partId : null);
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
    const drawerEl = document.getElementById('inspector-drawer');
    if (drawerEl && window.innerWidth < 860 && !this._mobileCollapsedApplied) {
      drawerEl.classList.add('is-collapsed');
      this._mobileCollapsedApplied = true;
    } else if (drawerEl && window.innerWidth >= 860) {
      this._mobileCollapsedApplied = false;
    }
  }

  // =========================================================================
  // UI BINDING & TELEMETRY HUD SYNCHRONIZATION
  // =========================================================================
  initUI() {
    // 4 Interaction Mode buttons
    document.querySelectorAll('[data-mode]').forEach((btn) => {
      btn.addEventListener('click', () => this.setMode(btn.dataset.mode, 'ui'));
    });

    // Quick Overlay Toggles
    const bindToggle = (id, fn) => {
      const el = document.getElementById(id);
      if (el) el.addEventListener('click', fn);
    };
    bindToggle('btn-toggle-section', () => {
      this.state.sectionCut = !this.state.sectionCut;
      this.updateClippingPlane();
      if (this.state.sectionCut) this.animateCameraToPreset('section_profile', 850);
      this.applyStateNow('ui');
    });
    bindToggle('btn-toggle-rays', () => {
      this.state.overlays.rays = !this.state.overlays.rays;
      this.applyStateNow('ui');
    });
    bindToggle('btn-toggle-skeleton', () => {
      this.state.overlays.skeleton = !this.state.overlays.skeleton;
      this.applyStateNow('ui');
    });
    bindToggle('btn-toggle-callouts', () => {
      this.state.overlays.callouts = !this.state.overlays.callouts;
      this.applyStateNow('ui');
    });
    bindToggle('btn-reset-all', () => {
      this.assembly.rootGroup.position.set(0, 0, -34.0);
      this.assembly.rootGroup.rotation.set(0, 0, 0);
      this.updateClippingPlane();
      this.controller.execNaturalLanguage('恢复默认');
    });

    // Camera Presets
    document.querySelectorAll('[data-camera]').forEach((btn) => {
      btn.addEventListener('click', () => this.animateCameraToPreset(btn.dataset.camera, 850));
    });

    // FEA Overlay Selector
    document.querySelectorAll('[data-fea]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.state.feaOverlay = btn.dataset.fea;
        this.assembly.applyFeaOverlay(this.state.feaOverlay);
        this.applyStateNow('ui');
      });
    });

    // Sliders: Aperture, Focus Distance, Axial Explode
    const apSlider = document.getElementById('slider-aperture');
    if (apSlider) {
      apSlider.addEventListener('input', () => {
        this.controller.cancelAnimation();
        this.state.fNumber = normToFNumber(parseFloat(apSlider.value));
        this.applyStateNow('ui');
      });
    }
    const focSlider = document.getElementById('slider-focus');
    if (focSlider) {
      focSlider.addEventListener('input', () => {
        this.controller.cancelAnimation();
        this.state.focusDistanceM = normToFocusDistM(parseFloat(focSlider.value));
        this.applyStateNow('ui');
      });
    }
    const exSlider = document.getElementById('slider-explode');
    if (exSlider) {
      exSlider.addEventListener('input', () => {
        this.controller.cancelAnimation();
        this.state.explodedRatio = parseFloat(exSlider.value);
        if (this.state.explodedRatio > 0.25) this.state.overlays.callouts = true;
        else if (this.state.explodedRatio < 0.05) this.state.overlays.callouts = false;
        this.applyStateNow('ui');
      });
    }

    // F-Stop Detent Quick Buttons
    const stopBar = document.getElementById('fstop-quick-bar');
    if (stopBar) {
      F_STOPS.forEach((f) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'fstop-chip';
        b.dataset.fstop = String(f);
        b.textContent = `f/${f}`;
        b.addEventListener('click', () => {
          this.controller.applyControlSignal({
            source: 'ui_stop',
            duration_ms: 650,
            targets: { f_number: f },
          });
        });
        stopBar.appendChild(b);
      });
    }

    // Natural Language Command Form + Quick Prompt Chips
    const nlForm = document.getElementById('nl-form');
    const nlInput = document.getElementById('nl-input');
    if (nlForm && nlInput) {
      nlForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const q = nlInput.value.trim();
        if (!q) return;
        this.controller.execNaturalLanguage(q);
      });
    }
    document.querySelectorAll('[data-nl-prompt]').forEach((chip) => {
      chip.addEventListener('click', () => {
        const prompt = chip.dataset.nlPrompt;
        if (nlInput) nlInput.value = prompt;
        this.controller.execNaturalLanguage(prompt);
      });
    });

    // Collapsible Right Drawer (Desktop + Mobile Sheet)
    const drawer = document.getElementById('inspector-drawer');
    const drawerToggle = document.getElementById('btn-toggle-drawer');
    const mobilePeekToggle = document.getElementById('btn-mobile-sheet-toggle');
    const isMobileInit = window.innerWidth < 860;
    if (drawer && isMobileInit) {
      drawer.classList.add('is-collapsed');
    }
    const toggleDrawer = () => {
      if (!drawer) return;
      drawer.classList.toggle('is-collapsed');
      setTimeout(() => this.onResize(), 260);
    };
    if (drawerToggle) drawerToggle.addEventListener('click', toggleDrawer);
    if (mobilePeekToggle) mobilePeekToggle.addEventListener('click', toggleDrawer);

    // Close Selected Part Card button
    const closePartBtn = document.getElementById('btn-close-part-card');
    if (closePartBtn) closePartBtn.addEventListener('click', () => this.selectPart(null));

    this.onSignalExecuted = (signal) => {
      const logEl = document.getElementById('nl-feedback');
      if (logEl) {
        logEl.textContent = signal.explanation_zh || `Executed: ${signal.intent}`;
        logEl.classList.add('active');
      }
    };

    this.updateModeHintBanner();
  }

  updateModeHintBanner() {
    const el = document.getElementById('mode-hint-banner');
    if (!el) return;
    const hints = {
      orbit: '轨道观察 · 左键旋转 · 滚轮缩放 · 点击任意 36 个零件查看材质与折射率',
      drag_whole: '整机 6-DoF 拖拽 · 拖动镜头自由平移（Shift/右键倾斜）· 空白处仍可旋转视角',
      drag_mechanism: '机构自由拖拽 · 直接拖转对焦环 / 光圈环，或沿光轴拉出任意镜片 L1–L7',
      explode: '36 零件轴向展开 · 滑动展开比例并查看 L1–L7 光学玻璃折射率标注',
    };
    el.textContent = hints[this.state.interactionMode] || '';
  }

  renderSelectedPartCard(part) {
    const card = document.getElementById('selected-part-card');
    if (!card) return;
    if (!part) {
      card.classList.add('hidden');
      return;
    }
    card.classList.remove('hidden');
    document.getElementById('part-card-title').textContent = `${part.nameZh}`;
    document.getElementById('part-card-en').textContent = `${part.name}  [${part.id}]`;
    document.getElementById('part-card-mat').textContent = part.alloyOrGlass;
    document.getElementById('part-card-mass').textContent = `${part.massG.toFixed(1)} g`;
    document.getElementById('part-card-od').textContent = `Ø ${part.odMm.toFixed(1)} mm`;
    document.getElementById('part-card-desc').textContent = part.description;
  }

  syncUIWithState(tel) {
    const s = this.state;
    // Mode active buttons
    document.querySelectorAll('[data-mode]').forEach((b) => {
      b.classList.toggle('is-active', b.dataset.mode === s.interactionMode);
    });
    // Overlay toggles
    const setActive = (id, flag) => {
      const el = document.getElementById(id);
      if (el) el.classList.toggle('is-active', Boolean(flag));
    };
    setActive('btn-toggle-section', s.sectionCut);
    setActive('btn-toggle-rays', s.overlays.rays);
    setActive('btn-toggle-skeleton', s.overlays.skeleton);
    setActive('btn-toggle-callouts', s.overlays.callouts);

    // FEA selector + legend visibility
    document.querySelectorAll('[data-fea]').forEach((b) => {
      b.classList.toggle('is-active', b.dataset.fea === s.feaOverlay);
    });
    const feaLegend = document.getElementById('fea-legend-bar');
    if (feaLegend) {
      feaLegend.classList.toggle('hidden', s.feaOverlay === 'off');
      const feaTitle = document.getElementById('fea-legend-title');
      if (feaTitle) {
        const titles = {
          thermal_50c: '+50°C CalculiX 热膨胀云图 (Invar-36 补偿 Δz=+1.53 μm vs 全黄铜 +30.34 μm)',
          thermal_neg10c: '-10°C CalculiX 低温收缩云图 (Invar-36 补偿 Δz=-1.54 μm)',
          bending_1_2kg: '1.2 kg 卡口悬臂 CalculiX Von Mises (1G 1.57 MPa SF 185× · 2.5G 4.67 MPa)',
        };
        feaTitle.textContent = titles[s.feaOverlay] || '';
      }
    }

    // Sliders
    const apSlider = document.getElementById('slider-aperture');
    if (apSlider) apSlider.value = fNumberToNorm(s.fNumber).toFixed(4);
    const focSlider = document.getElementById('slider-focus');
    if (focSlider) focSlider.value = focusDistToNorm(s.focusDistanceM).toFixed(4);
    const exSlider = document.getElementById('slider-explode');
    if (exSlider) exSlider.value = s.explodedRatio.toFixed(3);

    // F-stop chip highlight
    document.querySelectorAll('.fstop-chip').forEach((chip) => {
      const val = parseFloat(chip.dataset.fstop);
      chip.classList.toggle('is-active', Math.abs(Math.log(val / s.fNumber)) < 0.14);
    });

    // Live Telemetry Readouts
    if (tel) {
      const setText = (id, val) => {
        const el = document.getElementById(id);
        if (el) el.textContent = val;
      };
      setText('tel-fnumber', `f/${tel.fNumber.toFixed(1)}`);
      setText('tel-focus', formatFocusDistance(s.focusDistanceM));
      setText('tel-helicoid', `+${tel.helicoidMm.toFixed(2)} mm`);
      setText('tel-pupil', `Ø ${tel.entrancePupilMm.toFixed(1)} mm`);
      const nearStr = tel.dofNearM >= 10 ? `${tel.dofNearM.toFixed(1)}m` : `${tel.dofNearM.toFixed(2)}m`;
      const farStr = tel.dofFarM === null ? '∞' : (tel.dofFarM >= 10 ? `${tel.dofFarM.toFixed(1)}m` : `${tel.dofFarM.toFixed(2)}m`);
      setText('tel-dof', `${nearStr} – ${farStr}`);
      setText('tel-rms', `${tel.rmsSpotUm.toFixed(1)} μm`);
      setText('tel-mtf', `${tel.mtf30Pct.toFixed(1)}%`);
      setText('tel-thermal', `${tel.thermalShiftUm >= 0 ? '+' : ''}${tel.thermalShiftUm.toFixed(1)} μm`);
      setText('tel-throughput', `${tel.rayThroughputPct.toFixed(0)}%`);

      setText('val-aperture-readout', `f/${tel.fNumber.toFixed(1)}`);
      setText('val-focus-readout', `${formatFocusDistance(s.focusDistanceM)} (+${tel.helicoidMm.toFixed(2)}mm)`);
      setText('val-explode-readout', `${Math.round(s.explodedRatio * 100)}%`);
    }
  }

  async syncExternalAssets() {
    const [partsRes, simRes] = await Promise.all([
      syncExternalPartsManifest(),
      this.rayTracer.loadExternalSimResults((feaData) => {
        this.assembly.setExternalFeaData(feaData);
        if (this.state.feaOverlay !== 'off') this.assembly.applyFeaOverlay(this.state.feaOverlay);
      }),
    ]);
    const badge = document.getElementById('sim-sync-badge');
    if (badge && (partsRes.synced || simRes.raysLoaded || simRes.feaLoaded)) {
      badge.textContent = 'SIM SYNCED';
      badge.classList.add('synced');
    }
  }

  animate(nowMs) {
    requestAnimationFrame(this._boundLoop);

    // 1. Advance active C2 min-jerk NL / UI mechanism animation
    this.controller.tick(nowMs);

    // 2. Advance smooth camera preset flight
    if (this.cameraAnim) {
      const a = this.cameraAnim;
      const t = Math.min(1, (nowMs - a.startTime) / a.durationMs);
      const e = minJerk(t);
      this.camera.position.lerpVectors(a.fromPos, a.toPos, e);
      this.controls.target.lerpVectors(a.fromTarget, a.toTarget, e);
      if (t >= 1) this.cameraAnim = null;
    }

    // 3. Clamp OrbitControls pan target cleanly inside studio bounds
    this.controls.update();
    const tgt = this.controls.target;
    if (tgt.length() > 95) tgt.setLength(95);

    // 4. Update 3D -> 2D Refractive-Index Callout Badges
    const showCallouts = this.state.overlays.callouts || this.state.explodedRatio > 0.35;
    this.callouts.update(
      this.camera,
      this.assembly.partGroups,
      this.canvasHost.clientWidth,
      this.canvasHost.clientHeight,
      showCallouts
    );

    // 5. Render WebGL2 scene
    this.renderer.render(this.scene, this.camera);
  }
}

window.addEventListener('DOMContentLoaded', () => {
  window._meridianEngine = new MeridianWorkbenchEngine();
});
