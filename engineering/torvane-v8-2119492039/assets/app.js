// Torvane V8 4.0L DOHC 32-Valve — Cantus Engineering Unified Workbench v2.0
// Five-Zone Unified Shell + 7 Core Interactive Flows:
//   ① NL Console + Standard API (`window.CANTUS_ENG.execNaturalLanguage` & `getLiveState`)
//   ② Orbit / 6-DoF / Direct Crank-Piston Part Drag / Explode / Live 3D Section Clipping
//   ③ Live Kinematic Skeleton Avatar + BVH Collision Proxy Capsules
//   ④ Calibrated Deep-Slate Industrial Studio PBR Rendering (1440x900 & 390x844 Zero Overflow)
//   ⑤ Online Parametric 3D CAD Modeling (5 live geometry sliders rebuilding 3D & mechanics live)
//   ⑥ Real Multiphysics Workbench (`sim_bundle.json`, RPM/Load sweep, 3D FEA clouds, overload alarms)
//   ⑦ Interactive Manufacturing & Downloads (9-step 3D assembly, PrusaSlicer layers, CNC CAM, BOM & files)

import * as THREE from './vendor/three.module.js?v=2.0';
import { OrbitControls } from './vendor/OrbitControls.js?v=2.0';
import {
  PI,
  DEG2RAD,
  RAD2DEG,
  ENGINE_PARAMS,
  DEFAULT_PARAMETRIC_DIMS,
  STROKES,
  CLIPPING_RANGES,
  clippingRatioToMm,
  clippingMmToRatio,
  wrapDeg,
  computeParametricMetrics,
  computeEngineTelemetry,
} from './params.js?v=2.0';
import { createMaterialLibrary, createLightingStudio } from './lighting.js?v=2.0';
import { buildTorvaneV8Model } from './v8_model.js?v=2.0';
import { SIGNATURE_PROMPTS, parseNaturalLanguage } from './nl_controller.js?v=2.0';
import { createTelemetryWorkbench } from './telemetry.js?v=2.0';
import { createMfgCenter } from './mfg_center.js?v=2.0';

const $ = id => document.getElementById(id);

const canvas = $('viewport-canvas');
const calloutSvg = $('callout-svg');
const calloutHtml = $('callout-labels');
const drawerEl = $('ce-drawer');

// ═══════════════════════════════════════════════════════════════════════════
// 1. RENDERER, SCENE, CAMERA, DARK-SLATE STUDIO LIGHTING & V8 MODEL
// ═══════════════════════════════════════════════════════════════════════════
const renderer = new THREE.WebGLRenderer({
  canvas,
  antialias: true,
  alpha: true,
  powerPreference: 'high-performance',
  preserveDrawingBuffer: true,
});
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.25));

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(32, window.innerWidth / Math.max(1, window.innerHeight), 15, 16000);

const materials = createMaterialLibrary();
const studio = createLightingStudio(renderer, scene, materials);
const model = buildTorvaneV8Model(materials, studio);
scene.add(model.engineRoot);

const controls = new OrbitControls(camera, canvas);
controls.enableDamping = true;
controls.dampingFactor = 0.12;
controls.rotateSpeed = 0.78;
controls.zoomSpeed = 0.88;
controls.panSpeed = 0.72;
controls.minDistance = 420;
controls.maxDistance = 3200;
controls.minPolarAngle = 0.08;
controls.maxPolarAngle = Math.PI * 0.56;
controls.target.set(12, 82, 8);

// ═══════════════════════════════════════════════════════════════════════════
// 2. UNIFIED LIVE APPLICATION STATE
// ═══════════════════════════════════════════════════════════════════════════
const isMobileViewport = () => window.innerWidth <= 820;

const state = {
  revision: 1,
  updated_by: 'init',
  timestamp_iso: new Date().toISOString(),
  project_id: ENGINE_PARAMS.project_id,
  active_tab: 'control',       // 'control' | 'cad' | 'sim' | 'mfg'
  active_module: 'twin',       // backward-compatible alias
  interaction_mode: 'drag_part_ik', // 'orbit' | 'drag_whole' | 'drag_part_ik' | 'explode'
  playing: true,
  rpm: 1000,
  load_pct: 100,
  slow_motion_scale: 0.04,
  crank_angle_deg: 0.0,
  exploded_ratio: 0.0,
  explode_panel_open: false,
  clipping_axis: 'off',        // 'off' | 'z' | 'x' | 'y'
  clipping_ratio: 0.50,
  block_mode: 'glass',         // 'glass' | 'cutaway' | 'solid'
  focused_cylinder: 1,
  isolated_cylinder: null,
  selected_part: null,
  show_avatar_skeleton: false,
  show_bvh_proxies: false,
  fea_stress_overlay: false,
  fea_thermal_overlay: false,
  fea_design_rev: 'v2',
  highlighted_valves: null,
  lighting_mode: 'upgraded',
  camera_preset: 'hero',
  assembly_mode: false,
  assembly_step: 1,
  clean_capture: false,
  drawer_collapsed: isMobileViewport(),
  inspector_collapsed: isMobileViewport(),
  parametric_dims: { ...DEFAULT_PARAMETRIC_DIMS },
  whole_body_transform: {
    position: [0, 0, 0],
    rotation_deg: [0, 0, 0],
  },
  fea_source: 'calculix_calibrated_fallback',
  last_nl_command: null,
  last_control_signal: null,
};

let latestParamMetrics = computeParametricMetrics(state.parametric_dims);
let latestTelemetry = computeEngineTelemetry(state.crank_angle_deg, state.rpm, state.load_pct, state.parametric_dims);

// ═══════════════════════════════════════════════════════════════════════════
// 3. CAMERA PRESETS & RESPONSIVE FRAMING
// ═══════════════════════════════════════════════════════════════════════════
let cameraTween = null;
controls.addEventListener('start', () => { cameraTween = null; });

function bankWorldPoint(bankSign, localX, localY, zMm) {
  const a = -bankSign * 45 * DEG2RAD;
  return new THREE.Vector3(
    localX * Math.cos(a) - localY * Math.sin(a),
    localX * Math.sin(a) + localY * Math.cos(a),
    zMm
  );
}

function getCameraPresetSpec(name) {
  const mobile = isMobileViewport();
  const drawerOpen = !state.drawer_collapsed && !mobile && !state.clean_capture;
  const exp = state.exploded_ratio || 0;
  const distScale = (mobile ? 1.42 : 1.0) * (1 + exp * 0.34);
  const desktopShiftX = drawerOpen ? 50 : 0;

  const focusedCyl = ENGINE_PARAMS.cylinders[(state.focused_cylinder || 1) - 1];
  const deckH = latestParamMetrics.deck_height_mm || 216;
  const cylTarget = bankWorldPoint(focusedCyl.bank_sign, 0, 145 + exp * 52, focusedCyl.z_mm);

  const presets = {
    hero: {
      yaw: 40, pitch: 18, dist: 1200 * distScale,
      target: new THREE.Vector3(10 + desktopShiftX, 76 + exp * 12, 8),
    },
    front: {
      yaw: 4, pitch: 10, dist: 1160 * distScale,
      target: new THREE.Vector3(desktopShiftX * 0.7, 78 + exp * 10, 20),
    },
    side: {
      yaw: 90, pitch: 10, dist: 1180 * distScale,
      target: new THREE.Vector3(0, 78 + exp * 10, 8 - desktopShiftX * 0.5),
    },
    valley: {
      yaw: 28, pitch: 56, dist: 1240 * distScale,
      target: new THREE.Vector3(desktopShiftX * 0.6, 86, 10),
    },
    underbody: {
      yaw: 36, pitch: -8, dist: 1110 * distScale,
      target: new THREE.Vector3(desktopShiftX * 0.5, -26, -15),
    },
    cyl: {
      yaw: focusedCyl.bank_sign > 0 ? 52 : -52,
      pitch: 17,
      dist: (mobile ? 680 : 580) * (1 + exp * 0.25),
      target: cylTarget,
    },
    cyl1_valves: {
      yaw: 58,
      pitch: 22,
      dist: mobile ? 630 : 540,
      target: bankWorldPoint(1, 0, deckH + 16, -145),
    },
  };
  return presets[name] || presets.hero;
}

function setCameraPreset(name, instant = false) {
  state.camera_preset = name;
  const spec = getCameraPresetSpec(name);
  const yaw = spec.yaw * DEG2RAD;
  const pitch = spec.pitch * DEG2RAD;
  const offset = new THREE.Vector3(
    Math.sin(yaw) * Math.cos(pitch),
    Math.sin(pitch),
    Math.cos(yaw) * Math.cos(pitch)
  ).multiplyScalar(spec.dist);

  const destTarget = spec.target.clone().add(model.engineRoot.position);
  const destPos = destTarget.clone().add(offset);

  if (instant) {
    cameraTween = null;
    controls.target.copy(destTarget);
    camera.position.copy(destPos);
    camera.lookAt(destTarget);
    controls.update();
  } else {
    cameraTween = {
      startTime: performance.now(),
      duration: 500,
      fromPos: camera.position.clone(),
      fromTarget: controls.target.clone(),
      toPos: destPos,
      toTarget: destTarget,
    };
  }
  syncUiControls();
}

function handleResize() {
  const w = window.innerWidth;
  const h = Math.max(1, window.innerHeight);
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  camera.fov = camera.aspect < 0.85 ? 42 : camera.aspect < 1.2 ? 36 : 32;
  camera.updateProjectionMatrix();
}
window.addEventListener('resize', handleResize);
handleResize();

// ═══════════════════════════════════════════════════════════════════════════
// 4. DIRECT DRAG INTERACTIONS (ORBIT | 6-DoF | DIRECT CRANK/PISTON IK | EXPLODE)
// ═══════════════════════════════════════════════════════════════════════════
const raycaster = new THREE.Raycaster();
const ndc = new THREE.Vector2();
let activeDrag = null;
const dragBadge = $('drag-live-badge');

function showDragBadge(text) {
  if (!dragBadge || state.clean_capture) return;
  dragBadge.textContent = text;
  dragBadge.classList.add('visible');
}
function hideDragBadge() {
  if (dragBadge) dragBadge.classList.remove('visible');
}

function projectWorldToScreen(worldPos) {
  const v = worldPos.clone().project(camera);
  const rect = canvas.getBoundingClientRect();
  return {
    x: rect.left + (v.x * 0.5 + 0.5) * rect.width,
    y: rect.top + (-v.y * 0.5 + 0.5) * rect.height,
    visible: v.z >= -1 && v.z <= 1,
  };
}

function getScreenPoint(targetName) {
  const obj = model.anchors[targetName] || model.anchors.engine_center;
  const worldPos = new THREE.Vector3();
  if (obj) {
    obj.updateWorldMatrix(true, false);
    obj.getWorldPosition(worldPos);
  }
  const sp = projectWorldToScreen(worldPos);
  const arr = [Math.round(sp.x), Math.round(sp.y)];
  arr.x = arr[0];
  arr.y = arr[1];
  arr.visible = sp.visible;
  arr.world = [Number(worldPos.x.toFixed(1)), Number(worldPos.y.toFixed(1)), Number(worldPos.z.toFixed(1))];
  return arr;
}

function computeCrankScreenCenterAndSign(localZ) {
  const centerWorld = new THREE.Vector3(0, 0, localZ).applyMatrix4(model.engineRoot.matrixWorld);
  const cScreen = projectWorldToScreen(centerWorld);
  const camLocal = model.engineRoot.worldToLocal(camera.position.clone());
  return { cx: cScreen.x, cy: cScreen.y, cwSign: camLocal.z >= 0 ? 1 : -1 };
}

function computePistonDragAxisScreen(cylId) {
  const c = ENGINE_PARAMS.cylinders[(cylId || 1) - 1];
  const p0 = bankWorldPoint(c.bank_sign, 0, 145, c.z_mm).applyMatrix4(model.engineRoot.matrixWorld);
  const p1 = bankWorldPoint(c.bank_sign, 0, 216, c.z_mm).applyMatrix4(model.engineRoot.matrixWorld);
  const s0 = projectWorldToScreen(p0);
  const s1 = projectWorldToScreen(p1);
  const dx = s1.x - s0.x, dy = s1.y - s0.y;
  const len = Math.max(1, Math.hypot(dx, dy));
  return { ux: dx / len, uy: dy / len };
}

function onPointerDown(ev) {
  if (ev.button !== 0 && ev.button !== 2) return;
  const rect = canvas.getBoundingClientRect();
  ndc.x = ((ev.clientX - rect.left) / rect.width) * 2 - 1;
  ndc.y = -((ev.clientY - rect.top) / rect.height) * 2 + 1;

  if (state.interaction_mode === 'drag_whole') {
    cameraTween = null;
    controls.enabled = false;
    const isRotate = ev.shiftKey || ev.button === 2;
    const camRight = new THREE.Vector3().setFromMatrixColumn(camera.matrixWorld, 0).normalize();
    const camUp = new THREE.Vector3().setFromMatrixColumn(camera.matrixWorld, 1).normalize();
    const dist = camera.position.distanceTo(model.engineRoot.position);
    const worldPerPx = (2 * dist * Math.tan((camera.fov * DEG2RAD) / 2)) / Math.max(1, rect.height);

    activeDrag = {
      type: isRotate ? 'whole_rotate' : 'whole_translate',
      pointerId: ev.pointerId,
      startX: ev.clientX,
      startY: ev.clientY,
      startPos: model.engineRoot.position.clone(),
      startRot: model.engineRoot.rotation.clone(),
      camRight,
      camUp,
      worldPerPx,
    };
    canvas.setPointerCapture(ev.pointerId);
    canvas.classList.add('grabbing');
    showDragBadge(isRotate ? '6-DoF 整机旋转中…' : '6-DoF 整机平移中… (Shift+拖拽旋转)');
    return;
  }

  if (ev.button === 0 && (state.interaction_mode === 'drag_part_ik' || state.interaction_mode === 'explode')) {
    raycaster.setFromCamera(ndc, camera);
    const visibleDraggables = model.draggableTargets.filter(m => {
      let o = m;
      while (o) {
        if (!o.visible) return false;
        o = o.parent;
      }
      return true;
    });
    const hits = raycaster.intersectObjects(visibleDraggables, false);
    if (hits.length > 0) {
      const hit = hits[0];
      const kind = hit.object.userData.draggable;
      const cylId = hit.object.userData.cylinder || 1;
      const localHit = model.engineRoot.worldToLocal(hit.point.clone());

      cameraTween = null;
      controls.enabled = false;
      state.playing = false;

      const { cx, cy, cwSign } = computeCrankScreenCenterAndSign(localHit.z);
      const startAngle = Math.atan2(ev.clientY - cy, ev.clientX - cx);

      activeDrag = {
        type: kind === 'crank' ? 'crank_ik' : 'piston_ik',
        kind,
        cylId,
        pointerId: ev.pointerId,
        cx,
        cy,
        cwSign,
        prevAngle: startAngle,
        prevX: ev.clientX,
        prevY: ev.clientY,
        cumDeltaDeg: 0,
        boreAxis: kind !== 'crank' ? computePistonDragAxisScreen(cylId) : null,
      };
      canvas.setPointerCapture(ev.pointerId);
      canvas.classList.add('grabbing');
      if (kind !== 'crank') state.focused_cylinder = cylId;
      showDragBadge(
        kind === 'crank'
          ? `摇转曲轴 · ${wrapDeg(state.crank_angle_deg, 720).toFixed(1)}°`
          : `拖拽第 ${cylId} 缸联动曲轴 · ${wrapDeg(state.crank_angle_deg, 720).toFixed(1)}°`
      );
      syncUiControls();
    }
  }
}

function onPointerMove(ev) {
  if (!activeDrag || ev.pointerId !== activeDrag.pointerId) return;

  if (activeDrag.type === 'whole_translate') {
    const dx = ev.clientX - activeDrag.startX;
    const dy = ev.clientY - activeDrag.startY;
    model.engineRoot.position
      .copy(activeDrag.startPos)
      .addScaledVector(activeDrag.camRight, dx * activeDrag.worldPerPx)
      .addScaledVector(activeDrag.camUp, -dy * activeDrag.worldPerPx);
    state.whole_body_transform.position = [
      Number(model.engineRoot.position.x.toFixed(1)),
      Number(model.engineRoot.position.y.toFixed(1)),
      Number(model.engineRoot.position.z.toFixed(1)),
    ];
    bumpRevision('manual_drag_whole');
    showDragBadge(`整机平移 X:${state.whole_body_transform.position[0]} Y:${state.whole_body_transform.position[1]} Z:${state.whole_body_transform.position[2]} mm`);
    return;
  }

  if (activeDrag.type === 'whole_rotate') {
    const dx = ev.clientX - activeDrag.startX;
    const dy = ev.clientY - activeDrag.startY;
    model.engineRoot.rotation.set(
      activeDrag.startRot.x + dy * 0.0085,
      activeDrag.startRot.y + dx * 0.0085,
      activeDrag.startRot.z
    );
    state.whole_body_transform.rotation_deg = [
      Number((model.engineRoot.rotation.x * RAD2DEG).toFixed(1)),
      Number((model.engineRoot.rotation.y * RAD2DEG).toFixed(1)),
      Number((model.engineRoot.rotation.z * RAD2DEG).toFixed(1)),
    ];
    bumpRevision('manual_drag_whole');
    showDragBadge(`整机旋转 Pitch:${state.whole_body_transform.rotation_deg[0]}° Yaw:${state.whole_body_transform.rotation_deg[1]}°`);
    return;
  }

  if (activeDrag.type === 'crank_ik') {
    const dx = ev.clientX - activeDrag.prevX;
    const dy = ev.clientY - activeDrag.prevY;
    const curAngle = Math.atan2(ev.clientY - activeDrag.cy, ev.clientX - activeDrag.cx);
    const radiusPx = Math.hypot(ev.clientX - activeDrag.cx, ev.clientY - activeDrag.cy);
    let deltaDeg = 0;

    if (radiusPx > 14) {
      let dRad = curAngle - activeDrag.prevAngle;
      while (dRad > PI) dRad -= 2 * PI;
      while (dRad < -PI) dRad += 2 * PI;
      deltaDeg = dRad * RAD2DEG * activeDrag.cwSign;
    } else {
      deltaDeg = (dx - dy * 0.5) * 0.85 * activeDrag.cwSign;
    }

    activeDrag.prevAngle = curAngle;
    activeDrag.prevX = ev.clientX;
    activeDrag.prevY = ev.clientY;
    activeDrag.cumDeltaDeg += deltaDeg;

    state.crank_angle_deg = wrapDeg(state.crank_angle_deg + deltaDeg, 720);
    bumpRevision('manual_drag_crank');
    showDragBadge(`手动摇转曲轴 · ${state.crank_angle_deg.toFixed(1)}° (Δ ${activeDrag.cumDeltaDeg >= 0 ? '+' : ''}${activeDrag.cumDeltaDeg.toFixed(1)}°)`);
    return;
  }

  if (activeDrag.type === 'piston_ik') {
    const dx = ev.clientX - activeDrag.prevX;
    const dy = ev.clientY - activeDrag.prevY;
    activeDrag.prevX = ev.clientX;
    activeDrag.prevY = ev.clientY;

    const alongBorePx = dx * activeDrag.boreAxis.ux + dy * activeDrag.boreAxis.uy;
    const c = ENGINE_PARAMS.cylinders[activeDrag.cylId - 1];
    const psiRad = wrapDeg(state.crank_angle_deg - c.firing_tdc_deg, 720) * DEG2RAD;
    const sinP = Math.sin(psiRad);
    const dirSign = Math.abs(sinP) > 0.2 ? -Math.sign(sinP) : 1;
    const deltaDeg = alongBorePx * 1.15 * dirSign;

    activeDrag.cumDeltaDeg += deltaDeg;
    state.crank_angle_deg = wrapDeg(state.crank_angle_deg + deltaDeg, 720);
    bumpRevision('manual_drag_piston');
    showDragBadge(`第 ${activeDrag.cylId} 缸连杆反推曲轴 · ${state.crank_angle_deg.toFixed(1)}° (Δ ${activeDrag.cumDeltaDeg >= 0 ? '+' : ''}${activeDrag.cumDeltaDeg.toFixed(1)}°)`);
  }
}

function onPointerUp(ev) {
  if (!activeDrag || ev.pointerId !== activeDrag.pointerId) return;
  try { canvas.releasePointerCapture(ev.pointerId); } catch (_) {}
  activeDrag = null;
  canvas.classList.remove('grabbing');
  controls.enabled = state.interaction_mode !== 'drag_whole';
  setTimeout(() => { if (!activeDrag) hideDragBadge(); }, 1100);
  syncUiControls();
}

canvas.addEventListener('pointerdown', onPointerDown);
canvas.addEventListener('pointermove', onPointerMove);
canvas.addEventListener('pointerup', onPointerUp);
canvas.addEventListener('pointercancel', onPointerUp);
canvas.addEventListener('contextmenu', ev => { if (state.interaction_mode === 'drag_whole') ev.preventDefault(); });

canvas.addEventListener('pointermove', ev => {
  if (activeDrag || state.interaction_mode === 'orbit' || state.interaction_mode === 'drag_whole') return;
  const rect = canvas.getBoundingClientRect();
  ndc.x = ((ev.clientX - rect.left) / rect.width) * 2 - 1;
  ndc.y = -((ev.clientY - rect.top) / rect.height) * 2 + 1;
  raycaster.setFromCamera(ndc, camera);
  const hits = raycaster.intersectObjects(model.draggableTargets, false);
  canvas.classList.toggle('can-grab', hits.length > 0);
});

// ═══════════════════════════════════════════════════════════════════════════
// 5. 3D-PROJECTED SVG LEADER CALLOUTS (VQA-02 Edge-Outline + Callouts Only)
// ═══════════════════════════════════════════════════════════════════════════
const PART_CALLOUT_META = {
  flywheel:    { anchor: 'flywheel',    title: '120T 飞轮 (AISI 4340)', sub: 'Ø276 mm · 可直接按住摇转曲轴' },
  crankshaft:  { anchor: 'crank_pulley', title: '90° 十字曲轴总成', sub: '45/135/315/225° · 一二阶合力 0.00 N' },
  cyl1_conrod: { anchor: 'cyl1_conrod', title: 'C1 锻钢 4340 v2 连杆', sub: 'Goodman SF 2.01 · Johnson 屈曲 5.02' },
  cyl1_piston: { anchor: 'cyl1_piston', title: 'C1 4032-T6 锻铝活塞', sub: '内冷油道 278.9°C (≤340°C)' },
  sump_bottom: { anchor: 'sump_bottom', title: 'A356 散热油底壳', sub: '9 道纵向散热鳍片 · 双补光清晰通透' },
};

function updateCalloutOverlay() {
  if (!calloutSvg || !calloutHtml) return;
  const hl = state.highlighted_valves;
  const selPart = state.selected_part;
  if ((!hl || !hl.cylinder) && !selPart || state.clean_capture) {
    calloutSvg.innerHTML = '';
    calloutHtml.innerHTML = '';
    return;
  }

  const rect = canvas.getBoundingClientRect();
  calloutSvg.setAttribute('viewBox', `0 0 ${rect.width} ${rect.height}`);
  const items = [];

  if (hl && hl.cylinder) {
    const cid = hl.cylinder;
    const cs = latestTelemetry.cylinders[cid - 1];
    if (hl.intake) {
      const pt = getScreenPoint(`cyl${cid}_intake`);
      if (pt.visible) {
        items.push({
          ax: pt.x, ay: pt.y,
          lx: Math.max(12, pt.x - 165),
          ly: Math.max(66, pt.y - 54),
          color: '#38bdf8',
          title: `C${cid} 进气门 ×2`,
          sub: `Ø33.0 mm · 升程 ${cs.intakeLiftMm.toFixed(1)} mm`,
        });
      }
    }
    if (hl.exhaust) {
      const pt = getScreenPoint(`cyl${cid}_exhaust`);
      if (pt.visible) {
        items.push({
          ax: pt.x, ay: pt.y,
          lx: Math.min(rect.width - 200, pt.x + 68),
          ly: Math.max(66, pt.y - 36),
          color: '#f59e0b',
          title: `C${cid} 排气门 ×2`,
          sub: `Ø28.5 mm · 升程 ${cs.exhaustLiftMm.toFixed(1)} mm`,
        });
      }
    }
    const spPt = getScreenPoint(`cyl${cid}_spark`);
    if (spPt.visible) {
      items.push({
        ax: spPt.x, ay: spPt.y,
        lx: Math.max(12, Math.min(rect.width - 200, spPt.x - 50)),
        ly: Math.max(62, spPt.y - 98),
        color: '#0fb59b',
        title: `C${cid} 点火上止点 (${cs.psiDeg.toFixed(1)}°)`,
        sub: `${cs.strokeZh} · ${cs.pressureBar.toFixed(1)} bar`,
      });
    }
  } else if (selPart && PART_CALLOUT_META[selPart]) {
    const meta = PART_CALLOUT_META[selPart];
    const pt = getScreenPoint(meta.anchor);
    if (pt.visible) {
      items.push({
        ax: pt.x, ay: pt.y,
        lx: Math.max(14, Math.min(rect.width - 220, pt.x + 48)),
        ly: Math.max(64, Math.min(rect.height - 170, pt.y - 44)),
        color: '#0fb59b',
        title: meta.title,
        sub: meta.sub,
      });
    }
  }

  let svgMarkup = '';
  let htmlMarkup = '';
  for (const it of items) {
    svgMarkup += `
      <circle cx="${it.ax}" cy="${it.ay}" r="4.5" fill="${it.color}" stroke="#06211c" stroke-width="1.6" />
      <polyline points="${it.ax},${it.ay} ${(it.ax + it.lx + 60) * 0.5},${it.ly + 18} ${it.lx + 60},${it.ly + 18}"
        fill="none" stroke="${it.color}" stroke-width="1.6" stroke-dasharray="3 2" />
    `;
    htmlMarkup += `
      <div class="callout-pill" style="left:${Math.round(it.lx)}px;top:${Math.round(it.ly)}px;border-left-color:${it.color}">
        <div class="callout-title" style="color:${it.color}">${it.title}</div>
        <div class="callout-sub">${it.sub}</div>
      </div>
    `;
  }
  calloutSvg.innerHTML = svgMarkup;
  calloutHtml.innerHTML = htmlMarkup;
}

// ═══════════════════════════════════════════════════════════════════════════
// 6. WORKBENCH MODULES (TAB 3 SIM + TAB 4 MFG)
// ═══════════════════════════════════════════════════════════════════════════
const telemetryWorkbench = createTelemetryWorkbench(
  {
    alarmBanner: $('sim-alarm-banner'),
    kpiTorque: $('kpi-torque'),
    kpiPower: $('kpi-power'),
    kpiPressure: $('kpi-pressure'),
    kpiGoodman: $('kpi-goodman'),
    kpiBuckling: $('kpi-buckling'),
    kpiPistonC: $('kpi-piston-c'),
    kpiDeckC: $('kpi-deck-c'),
    kpiJacketC: $('kpi-jacket-c'),
    cylMatrix: $('cyl-matrix'),
    pvCanvas: $('pv-canvas'),
    torqueCanvas: $('torque-canvas'),
    valveCanvas: $('valve-canvas'),
    balF1: $('bal-f1'),
    balF2: $('bal-f2'),
    balM1: $('bal-m1'),
    balM2: $('bal-m2'),
    auditModalBody: $('audit-modal-body'),
  },
  {
    onSelectCylinder: (cylId, isolate) => {
      state.focused_cylinder = cylId;
      if (isolate) {
        state.isolated_cylinder = state.isolated_cylinder === cylId ? null : cylId;
        setCameraPreset(state.isolated_cylinder ? 'cyl' : 'hero');
      }
      bumpRevision('ui_cylinder_click');
      syncUiControls();
    },
    onFeaHydrated: (feaObj, src) => {
      model.setFeaData(feaObj);
      state.fea_source = src;
      recomputeParametricPanel();
      updateFeaLegendText();
    },
  }
);

const mfgCenter = createMfgCenter(
  {
    asmStepBadge: $('asm-step-badge'),
    asmTitle: $('asm-cur-title'),
    asmMeta: $('asm-cur-meta'),
    asmTorque: $('asm-cur-torque'),
    asmSlider: $('slider-asm'),
    asmPlayBtn: $('btn-asm-play'),
    asmPrevBtn: $('btn-asm-prev'),
    asmNextBtn: $('btn-asm-next'),
    asmExitBtn: $('btn-asm-exit'),
    asmStepList: $('asm-step-list'),
    printPlateSelect: $('select-print-plate'),
    printCanvas: $('print-canvas'),
    printLayerSlider: $('slider-print-layer'),
    printLayerVal: $('val-print-layer'),
    printPlayBtn: $('btn-print-play'),
    printStats: $('print-stats'),
    cncJobBtns: $('cnc-job-btns'),
    cncCanvas: $('cnc-canvas'),
    cncProgressSlider: $('slider-cnc-progress'),
    cncProgressVal: $('val-cnc-progress'),
    cncPlayBtn: $('btn-cnc-play'),
    cncReadout: $('cnc-readout'),
    cncToolInfo: $('cnc-tool-info'),
    bomMassLedger: $('bom-mass-ledger'),
    bomSearchInput: $('bom-search'),
    bomAsmSelect: $('bom-asm-filter'),
    bomMatSelect: $('bom-mat-filter'),
    bomSummaryBar: $('bom-summary-bar'),
    bomList: $('bom-list'),
    downloadList: $('dl-list'),
  },
  {
    onAssemblyChange: (active, step) => {
      applyStatePatch({
        assembly_mode: Boolean(active),
        assembly_step: step,
        isolated_cylinder: null,
        exploded_ratio: 0,
      }, 'mfg_assembly');
    },
  }
);

// ═══════════════════════════════════════════════════════════════════════════
// 7. STATE DISPATCHER, PARAMETRIC CAD ENGINE & UI SYNC
// ═══════════════════════════════════════════════════════════════════════════
function bumpRevision(source = 'ui') {
  state.revision += 1;
  state.updated_by = source;
  state.timestamp_iso = new Date().toISOString();
  if ($('avatar-sync-rev')) {
    $('avatar-sync-rev').textContent = `rev #${state.revision} · ${source}`;
  }
}

function setDrawerCollapsed(collapsed) {
  state.drawer_collapsed = Boolean(collapsed);
  state.inspector_collapsed = state.drawer_collapsed;
  drawerEl?.classList.toggle('collapsed', state.drawer_collapsed);
  document.body.classList.toggle('drawer-collapsed', state.drawer_collapsed);
  const btn = $('btn-toggle-drawer');
  if (btn) {
    btn.setAttribute('aria-expanded', String(!state.drawer_collapsed));
    btn.textContent = state.drawer_collapsed ? '工作台 ◂' : '收起 ▸';
  }
}

const LEGACY_MODULE_TO_TAB = {
  twin: 'control',
  avatar: 'control',
  control: 'control',
  cad: 'cad',
  parametric: 'cad',
  sim: 'sim',
  mfg: 'mfg',
};

function setTab(tabName, openDrawer = false) {
  const valid = LEGACY_MODULE_TO_TAB[tabName] || 'control';
  const prev = state.active_tab;
  state.active_tab = valid;
  state.active_module = valid === 'control' ? 'twin' : valid;

  if (prev === 'mfg' && valid !== 'mfg') {
    mfgCenter.stopAnimations();
    state.assembly_mode = false;
  }
  if (valid === 'sim' && state.rpm < 1500) {
    state.rpm = 1500;
  }
  if (openDrawer && state.drawer_collapsed) {
    setDrawerCollapsed(false);
  }

  bumpRevision('set_tab');
  syncUiControls();
  if (valid === 'mfg') {
    mfgCenter.setSubTab(mfgCenter.getState().sub_tab);
  }
  return getLiveState();
}

function recomputeParametricPanel() {
  const feaV2 = telemetryWorkbench.getFeaBundle()?.v2;
  latestParamMetrics = computeParametricMetrics(state.parametric_dims, feaV2);
  if (model.applyParametricDims) {
    model.applyParametricDims(latestParamMetrics.dims);
  }

  const d = latestParamMetrics.dims;
  const setTxt = (id, v) => { if ($(id)) $(id).textContent = v; };
  setTxt('val-cad-bore', `${d.bore_mm.toFixed(1)} mm`);
  setTxt('val-cad-stroke', `${d.stroke_mm.toFixed(1)} mm`);
  setTxt('val-cad-conrod-l', `${d.conrod_length_mm.toFixed(1)} mm`);
  setTxt('val-cad-web-t', `${d.web_thickness_mm.toFixed(1)} mm`);
  setTxt('val-cad-h-mid', `${d.section_height_mid_mm.toFixed(1)} mm`);

  const setVal = (id, v) => { const el = $(id); if (el && document.activeElement !== el) el.value = String(v); };
  setVal('slider-cad-bore', d.bore_mm);
  setVal('slider-cad-stroke', d.stroke_mm);
  setVal('slider-cad-conrod-l', d.conrod_length_mm);
  setVal('slider-cad-web-t', d.web_thickness_mm);
  setVal('slider-cad-h-mid', d.section_height_mid_mm);

  setTxt('cad-status-tag', latestParamMetrics.is_default ? 'G19 默认基准' : '已实时参数化重建');
  setTxt('cad-kpi-disp', `${latestParamMetrics.displacement_cc.toFixed(1)} cc`);
  setTxt('cad-kpi-lambda', latestParamMetrics.lambda_r_over_l.toFixed(4));
  setTxt('cad-kpi-rod-mass', `${latestParamMetrics.conrod_mass_g.toFixed(1)} g`);
  setTxt('cad-kpi-dry-mass', `${latestParamMetrics.dry_mass_kg.toFixed(2)} kg`);
  setTxt('cad-kpi-fcomp', `${latestParamMetrics.f_comp_kn.toFixed(2)} kN`);
  setTxt('cad-kpi-ftens', `${latestParamMetrics.f_tens_kn.toFixed(2)} kN`);

  const sfEl = $('cad-kpi-sf');
  if (sfEl) {
    sfEl.textContent = `${latestParamMetrics.goodman_sf.toFixed(2)} (${latestParamMetrics.passes_fatigue ? '≥1.8' : '超限!'})`;
    sfEl.className = `kpi-v ${latestParamMetrics.passes_fatigue ? 'kpi-pass' : 'kpi-alarm'}`;
  }
  const bkEl = $('cad-kpi-buckle');
  if (bkEl) {
    bkEl.textContent = `${latestParamMetrics.johnson_buckling_sf.toFixed(2)} / ${latestParamMetrics.euler_3d_buckling_sf.toFixed(1)}`;
    bkEl.className = `kpi-v ${latestParamMetrics.passes_buckling ? 'kpi-pass' : 'kpi-alarm'}`;
  }
}

function updateFeaLegendText() {
  const rev = state.fea_design_rev === 'v1' ? 'v1' : 'v2';
  const op = telemetryWorkbench.evaluateOperatingPoint(state.rpm, state.load_pct, rev);
  const stressCard = $('legend-stress');
  const thermalCard = $('legend-thermal');

  if (stressCard) {
    stressCard.classList.toggle('visible', Boolean(state.fea_stress_overlay));
    if ($('legend-stress-title')) {
      $('legend-stress-title').textContent = rev === 'v1'
        ? '4340 连杆应力云图 (v1 初版超限)'
        : '4340 强化连杆 von Mises 应力 (v2)';
    }
    if ($('legend-stress-meta')) {
      $('legend-stress-meta').textContent = `Peak ${op.conrod_peak_mpa.toFixed(1)} MPa · Goodman SF ${op.goodman_sf.toFixed(2)} · 3D 屈曲 ${op.buckling_sf.toFixed(1)}`;
    }
  }
  if (thermalCard) {
    thermalCard.classList.toggle('visible', Boolean(state.fea_thermal_overlay));
    if ($('legend-thermal-title')) {
      $('legend-thermal-title').textContent = rev === 'v1'
        ? '活塞/缸盖热力云图 (v1 初版超温)'
        : '4032-T6 活塞 / A356 缸盖热力云图 (v2)';
    }
    if ($('legend-thermal-meta')) {
      $('legend-thermal-meta').textContent = `Piston ${op.piston_max_c.toFixed(1)}°C · Deck ${op.head_deck_max_c.toFixed(1)}°C · H₂O ${op.water_jacket_max_c.toFixed(1)}°C`;
    }
  }
}

function updateTopbarKpis(op) {
  if (!op) return;
  const sfDisplay = latestParamMetrics.is_default ? op.goodman_sf : latestParamMetrics.goodman_sf;
  if ($('top-kpi-sf')) $('top-kpi-sf').textContent = sfDisplay.toFixed(2);
  if ($('top-kpi-sf-pill')) {
    $('top-kpi-sf-pill').className = `ce-kpi-pill ${sfDisplay < 1.8 ? 'status-alarm' : 'status-ok'}`;
  }
  if ($('top-kpi-temp')) $('top-kpi-temp').textContent = `${op.piston_max_c.toFixed(1)}°C`;
  if ($('top-kpi-temp-pill')) {
    $('top-kpi-temp-pill').className = `ce-kpi-pill ${op.piston_max_c > 340 ? 'status-alarm' : 'status-ok'}`;
  }
  if ($('top-kpi-bvh')) $('top-kpi-bvh').textContent = '0 穿模';
}

function applyStatePatch(patch, source = 'api') {
  if (!patch || typeof patch !== 'object') return getLiveState();
  let presetToApply = null;
  let dimsChanged = false;

  for (const [k, v] of Object.entries(patch)) {
    if (k === 'camera_preset') { presetToApply = v; continue; }
    if (k === 'active_tab' || k === 'active_module') {
      const mapped = LEGACY_MODULE_TO_TAB[v];
      if (mapped) {
        if (state.active_tab === 'mfg' && mapped !== 'mfg') {
          mfgCenter.stopAnimations();
          state.assembly_mode = false;
        }
        state.active_tab = mapped;
        state.active_module = mapped === 'control' ? 'twin' : mapped;
      }
      continue;
    }
    if (k === 'lighting_mode') { state.lighting_mode = studio.setMode(v); continue; }
    if (k === 'parametric_dims' && v && typeof v === 'object') {
      state.parametric_dims = { ...state.parametric_dims, ...v };
      dimsChanged = true;
      continue;
    }
    if (k === 'selected_part') {
      state.selected_part = v || null;
      if (v === 'cyl1_valves') {
        state.highlighted_valves = { cylinder: 1, intake: true, exhaust: true };
        model.setSelectedPart(null);
      } else {
        if (!('highlighted_valves' in patch)) state.highlighted_valves = null;
        model.setSelectedPart(state.selected_part);
      }
      continue;
    }
    if (k === 'whole_body_transform' && v) {
      const pos = v.position || [0, 0, 0];
      const rot = v.rotation_deg || [0, 0, 0];
      model.engineRoot.position.set(pos[0] || 0, pos[1] || 0, pos[2] || 0);
      model.engineRoot.rotation.set((rot[0] || 0) * DEG2RAD, (rot[1] || 0) * DEG2RAD, (rot[2] || 0) * DEG2RAD);
      state.whole_body_transform = { position: [...pos], rotation_deg: [...rot] };
      continue;
    }
    if (k === 'interaction_mode') {
      state.interaction_mode = v;
      controls.enabled = v !== 'drag_whole';
      if (v === 'explode') state.explode_panel_open = true;
      else if (v !== 'explode') state.explode_panel_open = false;
      continue;
    }
    if (k === 'crank_angle_deg') { state.crank_angle_deg = wrapDeg(Number(v) || 0, 720); continue; }
    if (k === 'rpm') { state.rpm = Math.max(400, Math.min(8200, Number(v) || 1000)); continue; }
    if (k === 'load_pct') { state.load_pct = Math.max(25, Math.min(100, Number(v) || 100)); continue; }
    if (k === 'exploded_ratio') {
      state.exploded_ratio = Math.max(0, Math.min(1, Number(v) || 0));
      continue;
    }
    if (k === 'clipping_axis') { state.clipping_axis = ['off', 'z', 'x', 'y'].includes(v) ? v : 'off'; continue; }
    if (k === 'clipping_ratio') { state.clipping_ratio = Math.max(0, Math.min(1, Number(v) || 0)); continue; }
    if (k === 'fea_design_rev') { state.fea_design_rev = v === 'v1' ? 'v1' : 'v2'; continue; }
    if (k === 'assembly_step') {
      state.assembly_step = Math.max(1, Math.min(9, Math.round(Number(v) || 1)));
      continue;
    }
    if (k in state) state[k] = v;
  }

  if (dimsChanged) recomputeParametricPanel();

  bumpRevision(source);
  latestTelemetry = computeEngineTelemetry(state.crank_angle_deg, state.rpm, state.load_pct, latestParamMetrics.dims);
  model.update(latestTelemetry, state);
  const op = telemetryWorkbench.evaluateOperatingPoint(state.rpm, state.load_pct, state.fea_design_rev);
  updateTopbarKpis(op);
  updateFeaLegendText();
  if (presetToApply) setCameraPreset(presetToApply, false);
  syncUiControls();
  return getLiveState();
}

function syncUiControls() {
  // Right 4 fixed tabs
  document.querySelectorAll('[data-tab]').forEach(btn => {
    const active = btn.dataset.tab === state.active_tab;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-selected', String(active));
  });
  document.querySelectorAll('[data-tab-pane]').forEach(pane => {
    pane.classList.toggle('active', pane.dataset.tabPane === state.active_tab);
  });

  // Bottom unified 6-mode bar
  const modeStates = {
    orbit: state.interaction_mode === 'orbit',
    drag_whole: state.interaction_mode === 'drag_whole',
    drag_part_ik: state.interaction_mode === 'drag_part_ik',
    explode: state.interaction_mode === 'explode' || state.exploded_ratio > 0.01,
    section: state.clipping_axis !== 'off',
    avatar: Boolean(state.show_avatar_skeleton),
  };
  document.querySelectorAll('[data-dock-mode]').forEach(btn => {
    const on = Boolean(modeStates[btn.dataset.dockMode]);
    btn.classList.toggle('active', on);
    btn.setAttribute('aria-pressed', String(on));
  });

  // Pop-up compact Explode & Section sub-bars
  const showExplodeBar = (state.explode_panel_open || state.interaction_mode === 'explode' || state.exploded_ratio > 0.01) && state.clipping_axis === 'off';
  $('dock-explode-bar')?.classList.toggle('visible', showExplodeBar);
  $('dock-clip-bar')?.classList.toggle('visible', state.clipping_axis !== 'off');

  document.querySelectorAll('[data-clip-axis]').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.clipAxis === state.clipping_axis);
  });

  const clipSlider = $('slider-clip');
  if (clipSlider) {
    clipSlider.disabled = state.clipping_axis === 'off';
    if (document.activeElement !== clipSlider) {
      clipSlider.value = String(Math.round((state.clipping_ratio ?? 0.5) * 100));
    }
  }
  if ($('val-clip')) {
    if (state.clipping_axis === 'off') {
      $('val-clip').textContent = '关闭';
    } else {
      const mm = clippingRatioToMm(state.clipping_axis, state.clipping_ratio);
      $('val-clip').textContent = `${state.clipping_axis.toUpperCase()}=${mm.toFixed(0)}mm`;
    }
  }

  document.querySelectorAll('[data-preset]').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.preset === state.camera_preset);
  });
  document.querySelectorAll('[data-block]').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.block === state.block_mode);
  });
  document.querySelectorAll('[data-iso]').forEach(btn => {
    const val = Number(btn.dataset.iso);
    btn.classList.toggle('active', (val === 0 && state.isolated_cylinder === null) || val === state.isolated_cylinder);
  });
  document.querySelectorAll('[data-select-part]').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.selectPart === state.selected_part);
  });

  for (const id of ['btn-play', 'btn-sim-play']) {
    const b = $(id);
    if (b) {
      b.textContent = state.playing ? '❚❚ 暂停' : '▶ 运行';
      b.classList.toggle('active', state.playing);
    }
  }

  const crankSlider = $('slider-crank');
  if (crankSlider && document.activeElement !== crankSlider) {
    crankSlider.value = String(Math.round(wrapDeg(state.crank_angle_deg, 720)));
  }
  if ($('val-crank')) $('val-crank').textContent = `${wrapDeg(state.crank_angle_deg, 720).toFixed(1)}°`;

  const expSlider = $('slider-explode');
  if (expSlider && document.activeElement !== expSlider) {
    expSlider.value = String(Math.round((state.exploded_ratio || 0) * 100));
  }
  if ($('val-explode')) $('val-explode').textContent = `${Math.round((state.exploded_ratio || 0) * 100)}%`;

  const simRpm = $('slider-sim-rpm');
  if (simRpm && document.activeElement !== simRpm) simRpm.value = String(Math.max(1500, Math.min(8200, state.rpm)));
  if ($('val-sim-rpm')) $('val-sim-rpm').textContent = `${state.rpm} RPM`;

  const simLoad = $('slider-sim-load');
  if (simLoad && document.activeElement !== simLoad) simLoad.value = String(state.load_pct);
  if ($('val-sim-load')) $('val-sim-load').textContent = `${state.load_pct}%`;

  const stressMode = !state.fea_stress_overlay ? 'off' : state.fea_design_rev;
  const thermalMode = !state.fea_thermal_overlay ? 'off' : state.fea_design_rev;
  document.querySelectorAll('[data-stress-mode]').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.stressMode === stressMode);
  });
  document.querySelectorAll('[data-thermal-mode]').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.thermalMode === thermalMode);
  });

  $('btn-skeleton')?.classList.toggle('active', Boolean(state.show_avatar_skeleton));
  $('btn-bvh-proxy')?.classList.toggle('active', Boolean(state.show_bvh_proxies));
  $('btn-hl-valves')?.classList.toggle('active', Boolean(state.highlighted_valves));

  const lightBtn = $('btn-lighting');
  if (lightBtn) {
    const isUp = state.lighting_mode === 'upgraded';
    lightBtn.textContent = isUp ? '棚拍修复' : '旧版对比';
    lightBtn.classList.toggle('active', !isUp);
  }

  if ($('hud-rpm')) $('hud-rpm').textContent = `${state.rpm} RPM`;
  if ($('hud-crank')) $('hud-crank').textContent = `${wrapDeg(state.crank_angle_deg, 720).toFixed(1)}°`;
  if ($('hud-torque')) $('hud-torque').textContent = `${latestTelemetry.total_net_torque_nm.toFixed(0)} N·m`;
  const fc = latestTelemetry.cylinders[(state.focused_cylinder || 1) - 1];
  if ($('hud-stroke') && fc) {
    $('hud-stroke').textContent = `C${fc.id} ${fc.strokeZh}`;
    $('hud-stroke').style.color = STROKES[fc.strokeIndex].color;
  }

  updateFeaLegendText();
}

// ═══════════════════════════════════════════════════════════════════════════
// 8. WIRE ALL 5-ZONE DOM EVENTS & NATURAL LANGUAGE DOCK
// ═══════════════════════════════════════════════════════════════════════════
document.querySelectorAll('[data-tab]').forEach(btn => {
  btn.addEventListener('click', () => setTab(btn.dataset.tab, true));
});

$('btn-toggle-drawer')?.addEventListener('click', () => setDrawerCollapsed(!state.drawer_collapsed));
$('btn-reset-all')?.addEventListener('click', () => execNaturalLanguage('恢复默认'));

// Unified Bottom 6-Mode Bar
document.querySelectorAll('[data-dock-mode]').forEach(btn => {
  btn.addEventListener('click', () => {
    const m = btn.dataset.dockMode;
    if (m === 'orbit' || m === 'drag_whole' || m === 'drag_part_ik') {
      applyStatePatch({ interaction_mode: m, explode_panel_open: false }, 'dock_mode');
    } else if (m === 'explode') {
      const nextRatio = state.exploded_ratio > 0.05 ? state.exploded_ratio : 0.45;
      if (state.interaction_mode === 'explode' && state.exploded_ratio > 0.05) {
        applyStatePatch({ interaction_mode: 'drag_part_ik', exploded_ratio: 0, explode_panel_open: false }, 'dock_explode_off');
      } else {
        applyStatePatch({ interaction_mode: 'explode', exploded_ratio: nextRatio, explode_panel_open: true, clipping_axis: 'off' }, 'dock_explode_on');
      }
    } else if (m === 'section') {
      if (state.clipping_axis === 'off') {
        applyStatePatch({ clipping_axis: 'z', clipping_ratio: 0.45, explode_panel_open: false }, 'dock_section_on');
      } else {
        applyStatePatch({ clipping_axis: 'off' }, 'dock_section_off');
      }
    } else if (m === 'avatar') {
      applyStatePatch({ show_avatar_skeleton: !state.show_avatar_skeleton }, 'dock_avatar');
    }
  });
});

document.querySelectorAll('[data-clip-axis]').forEach(btn => {
  btn.addEventListener('click', () => {
    const axis = btn.dataset.clipAxis;
    const defRatio = CLIPPING_RANGES[axis]?.defaultRatio ?? 0.5;
    applyStatePatch({ clipping_axis: axis, clipping_ratio: defRatio }, 'ui_clip_axis');
  });
});

$('slider-explode')?.addEventListener('input', ev => {
  const ratio = Number(ev.target.value) / 100;
  applyStatePatch({ exploded_ratio: ratio, interaction_mode: ratio > 0 ? 'explode' : 'drag_part_ik', explode_panel_open: true }, 'ui_explode');
});
$('slider-clip')?.addEventListener('input', ev => {
  applyStatePatch({ clipping_ratio: Number(ev.target.value) / 100 }, 'ui_clip_slider');
});

// Tab 1: Control & Skeleton
document.querySelectorAll('[data-preset]').forEach(btn => {
  btn.addEventListener('click', () => setCameraPreset(btn.dataset.preset, false));
});
document.querySelectorAll('[data-block]').forEach(btn => {
  btn.addEventListener('click', () => applyStatePatch({ block_mode: btn.dataset.block }, 'ui_block'));
});
document.querySelectorAll('[data-iso]').forEach(btn => {
  btn.addEventListener('click', () => {
    const id = Number(btn.dataset.iso);
    applyStatePatch({
      isolated_cylinder: id === 0 ? null : id,
      focused_cylinder: id === 0 ? state.focused_cylinder : id,
      camera_preset: id === 0 ? 'hero' : 'cyl',
    }, 'ui_isolate');
  });
});
document.querySelectorAll('[data-select-part]').forEach(btn => {
  btn.addEventListener('click', () => {
    const key = btn.dataset.selectPart;
    const next = state.selected_part === key ? null : key;
    applyStatePatch({ selected_part: next }, 'ui_select_part');
  });
});

$('btn-lighting')?.addEventListener('click', () => {
  applyStatePatch({ lighting_mode: state.lighting_mode === 'upgraded' ? 'legacy_compare' : 'upgraded' }, 'ui_lighting');
});
$('btn-play')?.addEventListener('click', () => applyStatePatch({ playing: !state.playing }, 'ui_play'));
$('btn-sim-play')?.addEventListener('click', () => applyStatePatch({ playing: !state.playing }, 'ui_sim_play'));
$('btn-step-45')?.addEventListener('click', () => {
  applyStatePatch({ playing: false, crank_angle_deg: wrapDeg(state.crank_angle_deg + 45, 720) }, 'ui_step_45');
});
$('slider-crank')?.addEventListener('input', ev => {
  applyStatePatch({ playing: false, crank_angle_deg: Number(ev.target.value) }, 'ui_crank_slider');
});
$('btn-skeleton')?.addEventListener('click', () => applyStatePatch({ show_avatar_skeleton: !state.show_avatar_skeleton }, 'ui_skeleton'));
$('btn-bvh-proxy')?.addEventListener('click', () => applyStatePatch({ show_bvh_proxies: !state.show_bvh_proxies }, 'ui_bvh_proxy'));
$('btn-hl-valves')?.addEventListener('click', () => {
  const next = state.highlighted_valves ? null : { cylinder: 1, intake: true, exhaust: true };
  applyStatePatch({ highlighted_valves: next, selected_part: next ? 'cyl1_valves' : null, camera_preset: next ? 'cyl1_valves' : 'hero' }, 'ui_hl_valves');
});
$('btn-clip-c3')?.addEventListener('click', () => {
  const c3 = ENGINE_PARAMS.cylinders[2];
  applyStatePatch({
    show_avatar_skeleton: true,
    show_bvh_proxies: true,
    clipping_axis: 'z',
    clipping_ratio: Number(clippingMmToRatio('z', c3.z_mm).toFixed(4)),
    focused_cylinder: 3,
  }, 'ui_clip_c3');
});

// Tab 2: Online Parametric 3D CAD Modeling
const cadSliderBindings = [
  ['slider-cad-bore', 'bore_mm'],
  ['slider-cad-stroke', 'stroke_mm'],
  ['slider-cad-conrod-l', 'conrod_length_mm'],
  ['slider-cad-web-t', 'web_thickness_mm'],
  ['slider-cad-h-mid', 'section_height_mid_mm'],
];
for (const [elId, key] of cadSliderBindings) {
  $(elId)?.addEventListener('input', ev => {
    applyStatePatch({ parametric_dims: { [key]: Number(ev.target.value) } }, `ui_cad_${key}`);
  });
}
$('btn-cad-reset')?.addEventListener('click', () => {
  applyStatePatch({ parametric_dims: { ...DEFAULT_PARAMETRIC_DIMS } }, 'ui_cad_reset');
});
$('btn-cad-preset-v1')?.addEventListener('click', () => {
  applyStatePatch({
    parametric_dims: { ...DEFAULT_PARAMETRIC_DIMS, web_thickness_mm: 3.2, section_height_mid_mm: 18.5 },
    fea_design_rev: 'v1',
    fea_stress_overlay: true,
  }, 'ui_cad_preset_v1');
});
$('btn-cad-preset-v2')?.addEventListener('click', () => {
  applyStatePatch({
    parametric_dims: { ...DEFAULT_PARAMETRIC_DIMS },
    fea_design_rev: 'v2',
    fea_stress_overlay: true,
  }, 'ui_cad_preset_v2');
});

// Tab 3: Multiphysics Simulation
$('slider-sim-rpm')?.addEventListener('input', ev => {
  const rpm = Number(ev.target.value);
  applyStatePatch({ rpm, slow_motion_scale: rpm > 4500 ? 0.012 : 0.032 }, 'ui_sim_rpm');
});
$('slider-sim-load')?.addEventListener('input', ev => {
  applyStatePatch({ load_pct: Number(ev.target.value) }, 'ui_sim_load');
});
$('btn-sim-redline')?.addEventListener('click', () => {
  applyStatePatch({ rpm: 7500, load_pct: 100, slow_motion_scale: 0.012, fea_design_rev: 'v2', fea_stress_overlay: true, fea_thermal_overlay: true }, 'ui_sim_redline');
});
$('btn-sim-overspeed')?.addEventListener('click', () => {
  applyStatePatch({ rpm: 8200, load_pct: 100, slow_motion_scale: 0.012, fea_stress_overlay: true, fea_thermal_overlay: true }, 'ui_sim_overspeed');
});
$('btn-sim-reset')?.addEventListener('click', () => {
  applyStatePatch({ rpm: 1500, load_pct: 100, slow_motion_scale: 0.035, fea_design_rev: 'v2', fea_stress_overlay: false, fea_thermal_overlay: false, playing: true }, 'ui_sim_reset');
});
document.querySelectorAll('[data-stress-mode]').forEach(btn => {
  btn.addEventListener('click', () => {
    const m = btn.dataset.stressMode;
    if (m === 'off') applyStatePatch({ fea_stress_overlay: false }, 'ui_stress_off');
    else applyStatePatch({ fea_stress_overlay: true, fea_design_rev: m }, 'ui_stress_rev');
  });
});
document.querySelectorAll('[data-thermal-mode]').forEach(btn => {
  btn.addEventListener('click', () => {
    const m = btn.dataset.thermalMode;
    if (m === 'off') applyStatePatch({ fea_thermal_overlay: false }, 'ui_thermal_off');
    else applyStatePatch({ fea_thermal_overlay: true, fea_design_rev: m }, 'ui_thermal_rev');
  });
});

// G19 Audit Modal
const auditModal = $('audit-modal');
$('btn-open-audit')?.addEventListener('click', () => {
  auditModal?.classList.add('open');
  auditModal?.setAttribute('aria-hidden', 'false');
});
$('btn-close-audit')?.addEventListener('click', () => {
  auditModal?.classList.remove('open');
  auditModal?.setAttribute('aria-hidden', 'true');
});
auditModal?.addEventListener('click', ev => {
  if (ev.target === auditModal) {
    auditModal.classList.remove('open');
    auditModal.setAttribute('aria-hidden', 'true');
  }
});

// Bottom Natural Language Command Bar & Quick Chips
const nlChipsEl = $('nl-chips');
const nlInput = $('nl-input');
const nlFeedback = $('nl-feedback');
const nlFeedbackText = $('nl-feedback-text');
let nlFeedbackTimer = null;

function showNlFeedback(msg, isError = false) {
  if (!nlFeedback || state.clean_capture) return;
  if (nlFeedbackText) nlFeedbackText.textContent = msg;
  nlFeedback.classList.toggle('error', isError);
  nlFeedback.classList.add('visible');
  if (nlFeedbackTimer) clearTimeout(nlFeedbackTimer);
  nlFeedbackTimer = setTimeout(() => nlFeedback.classList.remove('visible'), 5200);
}
$('btn-nl-close')?.addEventListener('click', () => nlFeedback?.classList.remove('visible'));

function execNaturalLanguage(commandText) {
  const result = parseNaturalLanguage(commandText, state);
  state.last_nl_command = {
    text: commandText,
    ok: result.ok,
    summary: result.summary,
    intent: result.control_signal.intent,
    timestamp_iso: new Date().toISOString(),
  };
  state.last_control_signal = result.control_signal;

  if ($('nl-signal-json')) {
    $('nl-signal-json').textContent = JSON.stringify(result.control_signal, null, 2);
  }

  if (result.ok) {
    applyStatePatch(result.control_signal.patch, 'nl_command');
    showNlFeedback(result.summary, false);
  } else {
    showNlFeedback(result.summary, true);
  }
  return { ...result, state: getLiveState() };
}

if (nlChipsEl) {
  nlChipsEl.innerHTML = '';
  for (const p of SIGNATURE_PROMPTS) {
    const chip = document.createElement('button');
    chip.type = 'button';
    chip.className = 'ce-nl-chip';
    chip.textContent = p.shortLabel;
    chip.title = p.text;
    chip.addEventListener('click', () => {
      if (nlInput) nlInput.value = p.text;
      execNaturalLanguage(p.text);
    });
    nlChipsEl.appendChild(chip);
  }
}

$('nl-form')?.addEventListener('submit', ev => {
  ev.preventDefault();
  const text = nlInput?.value || '';
  if (text.trim()) execNaturalLanguage(text);
});

// ═══════════════════════════════════════════════════════════════════════════
// 9. STANDARD PUBLIC API (`window.CANTUS_ENG`)
// ═══════════════════════════════════════════════════════════════════════════
let fpsEma = 60;
let lastFrameMs = performance.now();

function getLiveState() {
  const cyc = telemetryWorkbench.getCycleMetrics();
  const op = telemetryWorkbench.getLatestOperatingPoint() || telemetryWorkbench.evaluateOperatingPoint(state.rpm, state.load_pct, state.fea_design_rev);
  return {
    ...structuredClone(state),
    clipping_mm: state.clipping_axis === 'off' ? null : Number(clippingRatioToMm(state.clipping_axis, state.clipping_ratio).toFixed(1)),
    camera_position: [Number(camera.position.x.toFixed(1)), Number(camera.position.y.toFixed(1)), Number(camera.position.z.toFixed(1))],
    camera_target: [Number(controls.target.x.toFixed(1)), Number(controls.target.y.toFixed(1)), Number(controls.target.z.toFixed(1))],
    camera_view_matrix: Array.from(camera.matrixWorldInverse.elements, v => Number(v.toFixed(4))),
    parametric_metrics: latestParamMetrics,
    operating_point: op,
    mfg: mfgCenter.getState(),
    cylinders: latestTelemetry.cylinders.map(c => ({
      id: c.id,
      bank: c.bank,
      psi_deg: Number(c.psiDeg.toFixed(1)),
      stroke: c.strokeKey,
      stroke_zh: c.strokeZh,
      pressure_bar: Number(c.pressureBar.toFixed(2)),
      intake_lift_mm: Number(c.intakeLiftMm.toFixed(2)),
      exhaust_lift_mm: Number(c.exhaustLiftMm.toFixed(2)),
      piston_crown_y_mm: Number(c.kin.crownY.toFixed(2)),
    })),
    telemetry: {
      total_net_torque_nm: latestTelemetry.total_net_torque_nm,
      mean_torque_nm: cyc.meanTorqueNm,
      torque_ripple_pct: cyc.torqueRipplePct,
      rated_power_kw: latestTelemetry.rated_power_kw,
      min_p2v_clearance_mm: latestTelemetry.min_p2v_clearance_mm,
      balance: latestTelemetry.balance,
    },
  };
}

function getMetrics() {
  const info = renderer.info;
  const sw = document.documentElement.scrollWidth;
  const iw = window.innerWidth;
  return {
    fps: Number(fpsEma.toFixed(1)),
    drawCalls: info.render.calls,
    triangles: info.render.triangles,
    geometries: info.memory.geometries,
    textures: info.memory.textures,
    viewport: {
      innerWidth: iw,
      innerHeight: window.innerHeight,
      scrollWidth: sw,
      scrollHeight: document.documentElement.scrollHeight,
      horizontalOverflow: sw > iw + 1,
    },
    activeTab: state.active_tab,
    lightingMode: state.lighting_mode,
    interactionMode: state.interaction_mode,
    clippingAxis: state.clipping_axis,
    revision: state.revision,
    simSource: telemetryWorkbench.getBundleSource(),
    mfgSource: mfgCenter.getState().source,
  };
}

window.CANTUS_ENG = {
  // Mandatory R2 Standard API Methods
  execNaturalLanguage,
  getLiveState,
  // Backward-compatible Aliases
  executeNL: execNaturalLanguage,
  execNL: execNaturalLanguage,
  getState: getLiveState,
  // Core Engineering Workbench API
  getCameraState: () => ({
    position: [Number(camera.position.x.toFixed(1)), Number(camera.position.y.toFixed(1)), Number(camera.position.z.toFixed(1))],
    target: [Number(controls.target.x.toFixed(1)), Number(controls.target.y.toFixed(1)), Number(controls.target.z.toFixed(1))],
    viewMatrix: Array.from(camera.matrixWorldInverse.elements, v => Number(v.toFixed(4))),
  }),
  setState: patch => applyStatePatch(patch, 'api_setState'),
  setTab: tab => setTab(tab, false),
  setModule: mod => setTab(mod, false),
  setMode: mode => applyStatePatch({ interaction_mode: mode }, 'api_setMode'),
  setDrawerCollapsed: collapsed => { setDrawerCollapsed(collapsed); return getLiveState(); },
  selectPart: partKey => applyStatePatch({ selected_part: partKey }, 'api_selectPart'),
  setParametricDims: dims => applyStatePatch({ parametric_dims: dims }, 'api_setParametricDims'),
  resetParametricDims: () => applyStatePatch({ parametric_dims: { ...DEFAULT_PARAMETRIC_DIMS } }, 'api_resetParametricDims'),
  setCrankAngle: deg => applyStatePatch({ playing: false, crank_angle_deg: deg }, 'api_setCrankAngle'),
  dragCrankByDeg: deltaDeg => applyStatePatch(
    { playing: false, crank_angle_deg: wrapDeg(state.crank_angle_deg + Number(deltaDeg || 0), 720) },
    'api_dragCrankByDeg'
  ),
  setClipping: (axis, ratio = 0.5) => {
    const cleanAxis = ['off', 'z', 'x', 'y'].includes(axis) ? axis : 'off';
    let r = Number(ratio);
    if (!Number.isFinite(r)) r = CLIPPING_RANGES[cleanAxis]?.defaultRatio ?? 0.5;
    if (cleanAxis !== 'off' && (r < 0 || r > 1)) {
      r = clippingMmToRatio(cleanAxis, r);
    }
    return applyStatePatch({ clipping_axis: cleanAxis, clipping_ratio: r }, 'api_setClipping');
  },
  setSimCondition: ({ rpm, load_pct } = {}) => {
    const patch = {};
    if (rpm !== undefined) patch.rpm = Number(rpm);
    if (load_pct !== undefined) patch.load_pct = Number(load_pct);
    return applyStatePatch(patch, 'api_setSimCondition');
  },
  setFeaOverlay: ({ stress, thermal, designRev } = {}) => {
    const patch = {};
    if (stress !== undefined) patch.fea_stress_overlay = Boolean(stress);
    if (thermal !== undefined) patch.fea_thermal_overlay = Boolean(thermal);
    if (designRev !== undefined) patch.fea_design_rev = designRev === 'v1' ? 'v1' : 'v2';
    return applyStatePatch(patch, 'api_setFeaOverlay');
  },
  setLightingMode: mode => applyStatePatch({ lighting_mode: mode }, 'api_setLightingMode'),
  setCameraPreset: (name, instant = false) => { setCameraPreset(name, instant); return getLiveState(); },
  setAssemblyStep: step => {
    const n = Number(step);
    if (!n || n <= 0) {
      return applyStatePatch({ assembly_mode: false }, 'api_setAssemblyStep');
    }
    setTab('mfg', false);
    mfgCenter.setSubTab('assembly');
    mfgCenter.setAssemblyStep(n, true);
    return getLiveState();
  },
  setPrintLayer: idx => {
    setTab('mfg', false);
    mfgCenter.setSubTab('print');
    return mfgCenter.setPrintLayer(idx);
  },
  setCncJob: (id, progress) => {
    setTab('mfg', false);
    mfgCenter.setSubTab('cnc');
    return mfgCenter.setCncJob(id, progress);
  },
  getScreenPoint,
  setCleanCapture: enabled => {
    state.clean_capture = Boolean(enabled);
    document.body.classList.toggle('clean-capture', state.clean_capture);
    if (state.clean_capture) setCameraPreset(state.camera_preset, true);
    return getLiveState();
  },
  getMetrics,
};

// ═══════════════════════════════════════════════════════════════════════════
// 10. ANIMATION LOOP & BOOTSTRAP
// ═══════════════════════════════════════════════════════════════════════════
function tick(now) {
  requestAnimationFrame(tick);
  const dtSec = Math.min(0.05, Math.max(0.001, (now - lastFrameMs) / 1000));
  lastFrameMs = now;
  fpsEma = fpsEma * 0.9 + (1 / dtSec) * 0.1;

  if (state.playing && !activeDrag && !state.assembly_mode) {
    const degPerSec = state.rpm * 6.0 * (state.slow_motion_scale || 0.04);
    state.crank_angle_deg = wrapDeg(state.crank_angle_deg + degPerSec * dtSec, 720);
  }

  if (cameraTween) {
    const u = Math.min(1, (now - cameraTween.startTime) / cameraTween.duration);
    const ease = 1 - Math.pow(1 - u, 3);
    camera.position.lerpVectors(cameraTween.fromPos, cameraTween.toPos, ease);
    controls.target.lerpVectors(cameraTween.fromTarget, cameraTween.toTarget, ease);
    if (u >= 1) cameraTween = null;
  }

  controls.update();

  latestTelemetry = computeEngineTelemetry(state.crank_angle_deg, state.rpm, state.load_pct, latestParamMetrics.dims);
  model.update(latestTelemetry, state);
  if ((window.__shadowFrameCounter = (window.__shadowFrameCounter || 0) + 1) % 8 === 1) renderer.shadowMap.needsUpdate = true;
  renderer.render(scene, camera);

  const op = telemetryWorkbench.update(latestTelemetry, state);
  updateTopbarKpis(op);
  mfgCenter.tick(now, state);

  if ($('hud-crank')) $('hud-crank').textContent = `${state.crank_angle_deg.toFixed(1)}°`;
  if ($('hud-torque')) $('hud-torque').textContent = `${latestTelemetry.total_net_torque_nm.toFixed(0)} N·m`;
  const fc = latestTelemetry.cylinders[(state.focused_cylinder || 1) - 1];
  if ($('hud-stroke') && fc) {
    $('hud-stroke').textContent = `C${fc.id} ${fc.strokeZh}`;
    $('hud-stroke').style.color = STROKES[fc.strokeIndex].color;
  }
  if ($('avatar-live-clear')) {
    $('avatar-live-clear').textContent = `${latestTelemetry.min_p2v_clearance_mm.toFixed(2)} mm (≥2.0)`;
  }
  const crankSlider = $('slider-crank');
  if (crankSlider && document.activeElement !== crankSlider) {
    crankSlider.value = String(Math.round(state.crank_angle_deg));
  }
  if ($('val-crank')) $('val-crank').textContent = `${state.crank_angle_deg.toFixed(1)}°`;

  updateCalloutOverlay();
}

// Initial bootstrap
setDrawerCollapsed(isMobileViewport());
recomputeParametricPanel();
setCameraPreset('hero', true);
studio.setMode('upgraded');
telemetryWorkbench.loadBundle();
mfgCenter.loadBundle();
syncUiControls();

// Optional URL parameters
const urlParams = new URLSearchParams(window.location.search);
if (urlParams.has('tab') || urlParams.has('module')) setTab(urlParams.get('tab') || urlParams.get('module'), false);
if (urlParams.has('lighting')) applyStatePatch({ lighting_mode: urlParams.get('lighting') }, 'url_param');
if (urlParams.has('preset')) setCameraPreset(urlParams.get('preset'), true);
if (urlParams.has('nl')) execNaturalLanguage(urlParams.get('nl'));
if (urlParams.get('clean') === '1') window.CANTUS_ENG.setCleanCapture(true);

requestAnimationFrame(tick);
