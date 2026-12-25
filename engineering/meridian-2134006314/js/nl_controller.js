// Bidirectional Natural Language Control Compiler, C2 Min-Jerk Trajectory Animator,
// and window.CANTUS_ENG Public API (1:1 compatible with ../live_state.json & ../control/commands/preset_commands.json)

import {
  F_STOPS,
  GLASS_ELEMENTS,
  PARTS_CATALOG,
  fNumberToApertureAngleDeg,
  fNumberToIrisRadiusMm,
  focusDistToAngleDeg,
  focusDistToHelicoidMm,
  focusDistToNorm,
  normToFNumber,
  normToFocusDistM,
} from './parts_catalog.js';
import { solveBladePhiForRadius } from './lens_geometry.js';

export function minJerk(t) {
  const u = Math.max(0, Math.min(1, t));
  return u * u * u * (10 + u * (-15 + 6 * u));
}

function nearestStopIndex(fNum) {
  let best = 0;
  let bestD = Infinity;
  for (let i = 0; i < F_STOPS.length; i++) {
    const d = Math.abs(Math.log(F_STOPS[i]) - Math.log(fNum));
    if (d < bestD) { bestD = d; best = i; }
  }
  return best;
}

const CN_NUM = { '零': 0, '一': 1, '两': 2, '二': 2, '三': 3, '四': 4, '五': 5, '六': 6, '七': 7 };

function parseChineseStops(text) {
  const m = text.match(/([一两二三四五六七\d]+)\s*(?:档|级|stop|stops)/i);
  if (!m) return 1;
  const tok = m[1];
  return CN_NUM[tok] !== undefined ? CN_NUM[tok] : (parseInt(tok, 10) || 1);
}

export function compileNaturalLanguageToSignal(rawText, currentState) {
  const text = (rawText || '').trim();
  const targets = {};
  let preStart = null;
  let intent = 'composite';
  let durationMs = 1700;
  const notes = [];

  if (/(恢复默认|复位|重置|归位|复原|\breset\b|\bdefault\b)/i.test(text)) {
    return {
      command_id: `cmd_nl_${Date.now()}`,
      signal_id: `sig_${Date.now()}`,
      timestamp: new Date().toISOString(),
      source: 'user_chat',
      raw_text: text,
      natural_language: text,
      intent: 'reset',
      duration_ms: 1100,
      easing: 'min_jerk',
      targets: {
        interaction_mode: 'orbit',
        f_number: 1.4,
        focus_distance_m: null,
        section_cut: false,
        exploded_ratio: 0.0,
        overlays: { rays: true, skeleton: false, callouts: false, fea_mode: 'off' },
        camera_preset: 'hero',
        clear_manual_offsets: true,
      },
      explanation_zh: '已恢复默认状态：f/1.4、无穷远对焦、闭合镜筒、纯 PBR 展台视图。',
    };
  }

  // Aperture sweep or single value or relative stop adjustment
  const rangeMatch = text.match(/从\s*f\/?\s*(\d+(?:\.\d+)?)\s*(?:缓慢|慢慢|逐渐|逐步)?(?:收缩|缩小|开大|调|变|到|至|-|~)+\s*(?:到|至)?\s*f\/?\s*(\d+(?:\.\d+)?)/i)
    || text.match(/from\s*f\/?\s*(\d+(?:\.\d+)?)\s*to\s*f\/?\s*(\d+(?:\.\d+)?)/i);

  if (rangeMatch) {
    const fFrom = Math.max(1.4, Math.min(16, parseFloat(rangeMatch[1])));
    const fTo = Math.max(1.4, Math.min(16, parseFloat(rangeMatch[2])));
    preStart = { f_number: fFrom };
    targets.f_number = fTo;
    durationMs = /缓慢|慢慢|slow/i.test(text) ? 2600 : 1800;
    intent = 'aperture_sweep';
    notes.push(`光圈从 f/${fFrom} 平滑演进至 f/${fTo}`);
  } else {
    const singleF = text.match(/f\/\s*(\d+(?:\.\d+)?)/i)
      || text.match(/光圈(?:调到|设为|收缩到|开大到|到|至)?\s*(\d+(?:\.\d+)?)/);
    if (singleF) {
      const fVal = Math.max(1.4, Math.min(16, parseFloat(singleF[1])));
      targets.f_number = fVal;
      intent = 'aperture_sweep';
      notes.push(`光圈设为 f/${fVal}`);
    } else if (/(再收小|收小|缩小光圈|小一档|小两档|stop\s*down|narrower\s*aperture)/i.test(text)) {
      const delta = parseChineseStops(text);
      const idx = nearestStopIndex(currentState.fNumber);
      targets.f_number = F_STOPS[Math.min(F_STOPS.length - 1, idx + delta)];
      intent = 'relative_adjust';
      durationMs = 1200;
      notes.push(`相对当前 f/${currentState.fNumber.toFixed(1)} 收小 ${delta} 档至 f/${targets.f_number}`);
    } else if (/(开大光圈|放大光圈|大一档|大两档|全开|open\s*up|wide\s*open)/i.test(text)) {
      const delta = /全开|wide\s*open/i.test(text) ? 99 : parseChineseStops(text);
      const idx = nearestStopIndex(currentState.fNumber);
      targets.f_number = F_STOPS[Math.max(0, idx - delta)];
      intent = 'relative_adjust';
      durationMs = 1200;
      notes.push(`相对当前 f/${currentState.fNumber.toFixed(1)} 开大至 f/${targets.f_number}`);
    }
  }

  if (/(叶片|杂光|截断|vignett|iris|blade|diaphragm)/i.test(text)) {
    targets.overlays = { ...(targets.overlays || {}), rays: true };
    if (!/(纵剖|剖开|展开|爆炸)/i.test(text)) targets.camera_preset = 'iris_rays';
    notes.push('开启 3D 实时光路并呈现 9 片蓝钢叶片联动与轴外杂光截断');
  }

  // Focus distance / helicoid extension
  const distMatch = text.match(/(\d+(?:\.\d+)?)\s*(?:米|m\b)/i);
  if (distMatch) {
    const dM = Math.max(0.45, Math.min(50, parseFloat(distMatch[1])));
    targets.focus_distance_m = dM;
    intent = intent === 'composite' ? 'focus_close' : intent;
    durationMs = Math.max(durationMs, 1900);
    notes.push(`对焦环转至 ${dM} m（双头螺旋前伸 ${focusDistToHelicoidMm(dM).toFixed(2)} mm）`);
    if (/(光路|前伸|变化|最近对焦|focus)/i.test(text)) {
      targets.overlays = { ...(targets.overlays || {}), rays: true };
      if (!targets.camera_preset) targets.camera_preset = 'side_optics';
    }
  } else if (/(最近对焦|近摄|mfd|closest\s*focus)/i.test(text)) {
    targets.focus_distance_m = 0.45;
    targets.overlays = { ...(targets.overlays || {}), rays: true };
    targets.camera_preset = targets.camera_preset || 'side_optics';
    intent = 'focus_close';
    durationMs = 2000;
    notes.push('拧至 0.45 m 最近对焦，全组镜片沿双头螺旋前伸 +7.50 mm');
  } else if (/(无穷远|无限远|infinity)/i.test(text)) {
    targets.focus_distance_m = null;
    intent = 'relative_adjust';
    notes.push('对焦环归位无穷远 ∞（前伸 0.00 mm）');
  } else if (/(再拧近|更近|拉近对焦|拧近|focus\s*closer)/i.test(text)) {
    const curNorm = focusDistToNorm(currentState.focusDistanceM);
    const nextDist = normToFocusDistM(Math.min(1.0, curNorm + 0.25));
    targets.focus_distance_m = isFinite(nextDist) ? +nextDist.toFixed(2) : null;
    intent = 'relative_adjust';
    durationMs = 1200;
    notes.push(`对焦进一步拧近至 ${isFinite(nextDist) ? nextDist.toFixed(2) + ' m' : '∞'}`);
  } else if (/(再拧远|更远|拉远对焦|拧远|focus\s*farther)/i.test(text)) {
    const curNorm = focusDistToNorm(currentState.focusDistanceM);
    const nextDist = normToFocusDistM(Math.max(0.0, curNorm - 0.25));
    targets.focus_distance_m = isFinite(nextDist) ? +nextDist.toFixed(2) : null;
    intent = 'relative_adjust';
    durationMs = 1200;
    notes.push(`对焦拧远至 ${isFinite(nextDist) ? nextDist.toFixed(2) + ' m' : '∞'}`);
  }

  // Longitudinal Section Cut
  if (/(关闭剖面|取消剖面|恢复完整|close\s*section|hide\s*section)/i.test(text)) {
    targets.section_cut = false;
    notes.push('关闭纵剖透视');
  } else if (/(纵剖|剖开|剖面|切开|透视|section|cutaway|cross.?section)/i.test(text)) {
    targets.section_cut = true;
    targets.exploded_ratio = 0.0;
    targets.overlays = { ...(targets.overlays || {}), rays: true };
    targets.camera_preset = 'section_profile';
    intent = 'section_cut';
    durationMs = 1500;
    notes.push('沿光轴中心纵剖透视，清晰展示 7 片双高斯镜片曲率、双头螺旋导槽与因瓦隔环');
  }

  // Axial Exploded Assembly + Refractive Index Callouts
  if (/(合拢|收回展开|闭合|collapse|assemble)/i.test(text)) {
    targets.exploded_ratio = 0.0;
    targets.interaction_mode = 'orbit';
    targets.overlays = { ...(targets.overlays || {}), callouts: false };
    notes.push('合拢全部 36 个光学与机械零件');
  } else if (/(展开|爆炸|拆解|分解|explode)/i.test(text)) {
    targets.exploded_ratio = 1.0;
    targets.section_cut = false;
    targets.interaction_mode = 'explode';
    const wantCallouts = /(标注|折射率|玻璃|nd|vd|index|label|callout|全部)/i.test(text);
    targets.overlays = { ...(targets.overlays || {}), callouts: wantCallouts, rays: false };
    targets.camera_preset = 'explode_overview';
    intent = 'explode_annotated';
    durationMs = 2100;
    notes.push('沿光轴完全展开 36 个零件并标注 L1–L7 各片肖特光学玻璃折射率 nd / 阿贝数 Vd');
  }

  // FEA Thermal & Cantilever Bending Overlays
  if (/(关闭.*云图|关闭热变形|关闭应力|fea\s*off|hide\s*fea)/i.test(text)) {
    targets.overlays = { ...(targets.overlays || {}), fea_mode: 'off' };
    intent = 'fea_overlay';
    notes.push('关闭 FEA 云图，恢复纯 PBR 光学展台材质');
  } else if (/(-10|低温|冷缩|cold)/i.test(text)) {
    targets.overlays = { ...(targets.overlays || {}), fea_mode: 'thermal_neg10c' };
    intent = 'fea_overlay';
    notes.push('开启 -10°C 低温收缩热变形 FEA 云图');
  } else if (/(1\.2\s*kg|弯曲|应力|悬臂|von\s*mises|bending|stress)/i.test(text)) {
    targets.overlays = { ...(targets.overlays || {}), fea_mode: 'bending_1_2kg' };
    targets.camera_preset = targets.camera_preset || 'rear_mount';
    intent = 'fea_overlay';
    notes.push('开启 1.2 kg 悬臂安装 Von Mises 弯曲应力 FEA 云图');
  } else if (/(热变形|云图|温度|\+50|50°?c|thermal|fea)/i.test(text)) {
    targets.overlays = { ...(targets.overlays || {}), fea_mode: 'thermal_50c' };
    targets.section_cut = true;
    targets.camera_preset = targets.camera_preset || 'section_profile';
    intent = 'fea_overlay';
    notes.push('开启 +50°C 热变形 FEA 云图（对比黄铜膨胀与 Invar-36 隔环蓝区热补偿）');
  }

  if (/(显示骨架|开启骨架|骨架|skeleton|avatar)/i.test(text)) {
    const off = /(关闭|隐藏|hide|off)/i.test(text);
    targets.overlays = { ...(targets.overlays || {}), skeleton: !off };
    notes.push(off ? '隐藏光学机械骨架' : '开启光学机械骨架（主面 H/H\'、螺旋节距、九片连杆与全画幅靶面）');
  }
  if (/(关闭光路|隐藏光路|hide\s*rays)/i.test(text)) {
    targets.overlays = { ...(targets.overlays || {}), rays: false };
    notes.push('隐藏 3D 实时光路');
  } else if (/(显示光路|开启光路|光路|光线|ray)/i.test(text)) {
    targets.overlays = { ...(targets.overlays || {}), rays: true };
    notes.push('开启 3D 实时折射光路');
  }

  if (/(拖拽机构|机制拖拽|手拧|drag_mechanism)/i.test(text)) {
    targets.interaction_mode = 'drag_mechanism';
    notes.push('切换至机构自由拖拽模式');
  } else if (/(整体拖拽|自由移动|drag_whole)/i.test(text)) {
    targets.interaction_mode = 'drag_whole';
    notes.push('切换至整机 6-DoF 拖拽模式');
  }

  if (notes.length === 0) notes.push(`已解析指令 "${text}"`);

  return {
    command_id: `cmd_nl_${Date.now()}`,
    signal_id: `sig_${Date.now()}`,
    timestamp: new Date().toISOString(),
    source: 'user_chat',
    raw_text: text,
    natural_language: text,
    intent,
    duration_ms: durationMs,
    easing: 'min_jerk',
    pre_start: preStart,
    targets,
    explanation_zh: notes.join('；') + '。',
  };
}

// Normalize either our concise targets format OR Stream 1 preset_commands.json ControlSignal schema
function normalizeControlSignal(cmd) {
  if (!cmd.payload) return cmd;
  const p = cmd.payload;
  const ops = p.scene_ops || {};
  const jt = p.joint_targets || {};
  const targets = {};

  if (ops.interaction_mode) targets.interaction_mode = ops.interaction_mode;
  if (typeof ops.exploded_ratio === 'number') targets.exploded_ratio = ops.exploded_ratio;
  if (ops.section_cut && typeof ops.section_cut.enabled === 'boolean') {
    targets.section_cut = ops.section_cut.enabled;
  } else if (typeof ops.section_cut === 'boolean') {
    targets.section_cut = ops.section_cut;
  }
  if (ops.selected_part_id !== undefined) targets.selected_part_id = ops.selected_part_id;

  // Optical state / joint targets
  if (ops.optical_state && typeof ops.optical_state.f_number === 'number') {
    targets.f_number = ops.optical_state.f_number;
  } else if (typeof jt.aperture_ring_rot === 'number') {
    const u = Math.max(0, Math.min(1, jt.aperture_ring_rot / ((72 * Math.PI) / 180)));
    targets.f_number = normToFNumber(u);
  }
  if (ops.optical_state && ops.optical_state.focus_distance_m !== undefined) {
    const d = ops.optical_state.focus_distance_m;
    targets.focus_distance_m = (d === 'infinity' || d === null) ? null : Number(d);
  } else if (typeof jt.focus_ring_rot === 'number') {
    const u = Math.max(0, Math.min(1, jt.focus_ring_rot / ((225 * Math.PI) / 180)));
    const dist = normToFocusDistM(u);
    targets.focus_distance_m = isFinite(dist) ? dist : null;
  }

  // Overlays mapping
  if (ops.overlays) {
    const ov = {};
    if (typeof ops.overlays.optical_rays === 'boolean') ov.rays = ops.overlays.optical_rays;
    if (typeof ops.overlays.avatar_skeleton === 'boolean') ov.skeleton = ops.overlays.avatar_skeleton;
    if (ops.overlays.thermal_field) {
      ov.fea_mode = (ops.ambient_temp_c !== undefined && ops.ambient_temp_c < 0) ? 'thermal_neg10c' : 'thermal_50c';
    } else if (ops.overlays.fea_von_mises) {
      ov.fea_mode = 'bending_1_2kg';
    } else if (ops.overlays.thermal_field === false && ops.overlays.fea_von_mises === false) {
      ov.fea_mode = 'off';
    }
    if (Object.keys(ov).length > 0) targets.overlays = ov;
  }

  return {
    ...cmd,
    signal_id: cmd.command_id || cmd.signal_id || `sig_${Date.now()}`,
    duration_ms: typeof p.duration_sec === 'number' ? p.duration_sec * 1000 : (cmd.duration_ms ?? 1400),
    targets,
  };
}

export class CantusEngineeringController {
  constructor(engine) {
    this.engine = engine;
    this.lastSignal = null;
    this.activeAnim = null;
  }

  cancelAnimation() {
    this.activeAnim = null;
  }

  getLiveState() {
    const s = this.engine.state;
    const tel = this.engine.rayTracer.lastTelemetry || {};
    const focusDeg = focusDistToAngleDeg(s.focusDistanceM);
    const focusRad = (focusDeg * Math.PI) / 180;
    const heliMm = focusDistToHelicoidMm(s.focusDistanceM);
    const apDeg = fNumberToApertureAngleDeg(s.fNumber);
    const apRad = (apDeg * Math.PI) / 180;
    const irisR = fNumberToIrisRadiusMm(s.fNumber);
    const bladePhi = solveBladePhiForRadius(irisR);

    const pg = this.engine.assembly.partGroups;
    const pullM = (id) => +((pg[id]?.userData.manualZOffset || 0) / 1000).toFixed(5);
    const rootPos = this.engine.assembly.rootGroup.position;
    const rootQuat = this.engine.assembly.rootGroup.quaternion;

    const activePoseJoints = {
      focus_ring_rot: +focusRad.toFixed(4),
      optical_cell_helicoid: +(heliMm / 1000).toFixed(5),
      aperture_ring_rot: +apRad.toFixed(4),
      iris_cam_plate: +(apRad * 0.45).toFixed(4),
      front_retaining_ring_pullout: pullM('front_retaining_ring'),
      lens_l1_pullout: pullM('lens_l1_front_meniscus'),
      lens_l2_pullout: pullM('lens_l2_front_doublet_pos'),
      lens_l3_pullout: pullM('lens_l3_front_doublet_neg'),
      lens_l4_pullout: pullM('lens_l4_rear_doublet_neg'),
      lens_l5_pullout: pullM('lens_l5_rear_doublet_pos'),
      lens_l6_pullout: pullM('lens_l6_rear_collector'),
      lens_l7_pullout: pullM('lens_l7_rear_meniscus'),
      rear_retaining_ring_pullout: pullM('rear_retaining_ring'),
    };
    for (let i = 0; i < 9; i++) {
      activePoseJoints[`iris_blade_${i}`] = +bladePhi.toFixed(4);
    }

    return {
      // Exact ../live_state.json schema fields
      schema_version: '1.0',
      project_slug: 'meridian-no7-50mm-f14',
      revision: s.revision,
      updated_by: s.updatedBy,
      interaction_mode: s.interactionMode,
      show_avatar_skeleton: Boolean(s.overlays.skeleton),
      show_telemetry_overlay: true,
      active_pose_joints: activePoseJoints,
      whole_body_transform: {
        position_m: [+((rootPos.x) / 1000).toFixed(4), +((rootPos.y) / 1000).toFixed(4), +((rootPos.z + 34.0) / 1000).toFixed(4)],
        quaternion_xyzw: [+rootQuat.x.toFixed(4), +rootQuat.y.toFixed(4), +rootQuat.z.toFixed(4), +rootQuat.w.toFixed(4)],
      },
      exploded_ratio: +s.explodedRatio.toFixed(3),
      selected_part_id: s.selectedPartId || null,
      optical_state: {
        f_number: +s.fNumber.toFixed(2),
        focus_distance_m: isFinite(s.focusDistanceM) ? +s.focusDistanceM.toFixed(3) : 'infinity',
        focus_ring_deg: +focusDeg.toFixed(2),
        aperture_ring_deg: +apDeg.toFixed(2),
        axial_extension_mm: +heliMm.toFixed(3),
        stop_diameter_mm: +(irisR * 2).toFixed(2),
        entrance_pupil_mm: +(50.0 / s.fNumber).toFixed(3),
        ambient_temp_c: s.feaOverlay === 'thermal_50c' ? 50.0 : s.feaOverlay === 'thermal_neg10c' ? -10.0 : 20.0,
        thermal_defocus_um: tel.thermalShiftUm ?? 0.0,
      },
      section_cut: {
        enabled: Boolean(s.sectionCut),
        plane: 'yz_meridional',
        offset_mm: 0.0,
      },
      overlays: {
        optical_rays: Boolean(s.overlays.rays),
        rays: Boolean(s.overlays.rays),
        principal_planes: Boolean(s.overlays.skeleton),
        avatar_skeleton: Boolean(s.overlays.skeleton),
        skeleton: Boolean(s.overlays.skeleton),
        callouts: Boolean(s.overlays.callouts),
        fea_von_mises: s.feaOverlay === 'bending_1_2kg',
        thermal_field: s.feaOverlay === 'thermal_50c' || s.feaOverlay === 'thermal_neg10c',
        fea_mode: s.feaOverlay,
        telemetry_hud: true,
      },
      // Convenience flat fields for direct assertions
      f_number: +s.fNumber.toFixed(2),
      focus_distance_m: isFinite(s.focusDistanceM) ? +s.focusDistanceM.toFixed(3) : null,
      helicoid_mm: +heliMm.toFixed(3),
      total_parts: PARTS_CATALOG.length,
      optical_telemetry: tel,
    };
  }

  applyControlSignal(rawCmd) {
    if (!rawCmd || typeof rawCmd !== 'object') return this.getLiveState();
    const cmd = normalizeControlSignal(rawCmd);
    this.lastSignal = cmd;
    const t = cmd.targets || cmd;
    const s = this.engine.state;

    if (cmd.pre_start) {
      if (typeof cmd.pre_start.f_number === 'number') s.fNumber = cmd.pre_start.f_number;
      if (cmd.pre_start.focus_distance_m !== undefined) {
        s.focusDistanceM = cmd.pre_start.focus_distance_m === null ? Infinity : cmd.pre_start.focus_distance_m;
      }
      this.engine.applyStateNow('agent_chat');
    }

    if (t.clear_manual_offsets) this.engine.assembly.resetManualOffsets();
    if (t.interaction_mode) this.engine.setMode(t.interaction_mode, 'agent_chat', true);
    if (typeof t.section_cut === 'boolean') {
      s.sectionCut = t.section_cut;
      this.engine.updateClippingPlane();
    }
    if (t.selected_part_id !== undefined) {
      this.engine.selectPart(t.selected_part_id);
    }
    if (t.overlays) {
      if (typeof t.overlays.rays === 'boolean') s.overlays.rays = t.overlays.rays;
      if (typeof t.overlays.skeleton === 'boolean') s.overlays.skeleton = t.overlays.skeleton;
      if (typeof t.overlays.callouts === 'boolean') s.overlays.callouts = t.overlays.callouts;
      if (typeof t.overlays.fea_mode === 'string') {
        s.feaOverlay = t.overlays.fea_mode;
        this.engine.assembly.applyFeaOverlay(s.feaOverlay);
      }
    }
    if (t.camera_preset) {
      this.engine.animateCameraToPreset(t.camera_preset, Math.min(1300, cmd.duration_ms || 1200));
    }

    const fromF = s.fNumber;
    const toF = typeof t.f_number === 'number' ? Math.max(1.4, Math.min(16, t.f_number)) : fromF;

    const fromFocusNorm = focusDistToNorm(s.focusDistanceM);
    const hasFocusTarget = t.focus_distance_m !== undefined;
    const toFocusNorm = hasFocusTarget
      ? focusDistToNorm(t.focus_distance_m === null ? Infinity : t.focus_distance_m)
      : fromFocusNorm;

    const fromExplode = s.explodedRatio;
    const toExplode = typeof t.exploded_ratio === 'number' ? Math.max(0, Math.min(1, t.exploded_ratio)) : fromExplode;

    const dur = Math.max(0, cmd.duration_ms ?? 1400);
    const needsAnim = dur > 30 && (
      Math.abs(toF - fromF) > 0.01 ||
      Math.abs(toFocusNorm - fromFocusNorm) > 0.002 ||
      Math.abs(toExplode - fromExplode) > 0.002
    );

    if (needsAnim) {
      this.activeAnim = {
        startTime: performance.now(),
        durationMs: dur,
        fromLogF: Math.log(fromF),
        toLogF: Math.log(toF),
        fromFocusNorm,
        toFocusNorm,
        fromExplode,
        toExplode,
        hasF: typeof t.f_number === 'number',
        hasFocus: hasFocusTarget,
        hasExplode: typeof t.exploded_ratio === 'number',
      };
    } else {
      this.activeAnim = null;
      s.fNumber = toF;
      if (hasFocusTarget) s.focusDistanceM = t.focus_distance_m === null ? Infinity : t.focus_distance_m;
      s.explodedRatio = toExplode;
    }

    this.engine.applyStateNow('agent_chat');
    return this.getLiveState();
  }

  execNaturalLanguage(text) {
    const signal = compileNaturalLanguageToSignal(text, this.engine.state);
    this.applyControlSignal(signal);
    if (this.engine.onSignalExecuted) this.engine.onSignalExecuted(signal);
    return signal;
  }

  tick(nowMs) {
    if (!this.activeAnim) return false;
    const a = this.activeAnim;
    const rawT = Math.min(1, (nowMs - a.startTime) / a.durationMs);
    const eased = minJerk(rawT);
    const s = this.engine.state;

    if (a.hasF) s.fNumber = Math.exp(a.fromLogF + (a.toLogF - a.fromLogF) * eased);
    if (a.hasFocus) s.focusDistanceM = normToFocusDistM(a.fromFocusNorm + (a.toFocusNorm - a.fromFocusNorm) * eased);
    if (a.hasExplode) s.explodedRatio = a.fromExplode + (a.toExplode - a.fromExplode) * eased;

    this.engine.applyStateNow('agent_chat', true);
    if (rawT >= 1) this.activeAnim = null;
    return true;
  }

  exposeGlobalAPI() {
    const ctrl = this;
    const eng = this.engine;
    const api = {
      get lastSignal() { return ctrl.lastSignal; },
      partsCatalog: PARTS_CATALOG,
      glassElements: GLASS_ELEMENTS,
      execNaturalLanguage: (text) => ctrl.execNaturalLanguage(text),
      applyControlSignal: (cmd) => ctrl.applyControlSignal(cmd),
      getLiveState: () => ctrl.getLiveState(),
      setMode: (mode) => {
        ctrl.cancelAnimation();
        eng.setMode(mode, 'api');
        return ctrl.getLiveState();
      },
      setAperture: (fnum) => {
        ctrl.cancelAnimation();
        eng.state.fNumber = Math.max(1.4, Math.min(16, Number(fnum) || 1.4));
        eng.applyStateNow('api');
        return ctrl.getLiveState();
      },
      setFocus: (distM) => {
        ctrl.cancelAnimation();
        eng.state.focusDistanceM = (distM === null || distM === undefined || distM === 'infinity' || !isFinite(Number(distM)) || Number(distM) >= 45)
          ? Infinity
          : Math.max(0.45, Number(distM));
        eng.applyStateNow('api');
        return ctrl.getLiveState();
      },
      setSection: (enabled) => {
        eng.state.sectionCut = Boolean(enabled);
        eng.updateClippingPlane();
        eng.applyStateNow('api');
        return ctrl.getLiveState();
      },
      setExplode: (ratio) => {
        ctrl.cancelAnimation();
        eng.state.explodedRatio = Math.max(0, Math.min(1, Number(ratio) || 0));
        if (eng.state.explodedRatio > 0.25) eng.state.overlays.callouts = true;
        eng.applyStateNow('api');
        return ctrl.getLiveState();
      },
      setRays: (enabled) => {
        eng.state.overlays.rays = Boolean(enabled);
        eng.applyStateNow('api');
        return ctrl.getLiveState();
      },
      setSkeleton: (enabled) => {
        eng.state.overlays.skeleton = Boolean(enabled);
        eng.applyStateNow('api');
        return ctrl.getLiveState();
      },
      setCallouts: (enabled) => {
        eng.state.overlays.callouts = Boolean(enabled);
        eng.applyStateNow('api');
        return ctrl.getLiveState();
      },
      setFeaOverlay: (mode) => {
        const valid = ['off', 'thermal_50c', 'thermal_neg10c', 'bending_1_2kg'];
        eng.state.feaOverlay = valid.includes(mode) ? mode : 'off';
        eng.assembly.applyFeaOverlay(eng.state.feaOverlay);
        eng.applyStateNow('api');
        return ctrl.getLiveState();
      },
      setCameraPreset: (name) => {
        eng.animateCameraToPreset(name, 750);
        return ctrl.getLiveState();
      },
      selectPart: (partId) => {
        eng.selectPart(partId);
        return ctrl.getLiveState();
      },
      reset: () => ctrl.applyControlSignal(compileNaturalLanguageToSignal('恢复默认', eng.state)),
    };
    window.CANTUS_ENG = api;
    return api;
  }
}
