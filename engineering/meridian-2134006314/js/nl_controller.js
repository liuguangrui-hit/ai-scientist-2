// Bidirectional Natural Language Control Compiler, C2 Min-Jerk Trajectory Animator,
// and Standard window.CANTUS_ENG Public API (R2 Unified 10-Intent Coverage)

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

const CN_NUM = { '零': 0, '一': 1, '两': 2, '二': 2, '三': 3, '四': 4, '五': 5, '六': 6, '七': 7, '八': 8, '九': 9, '十': 10 };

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
  let durationMs = 850;
  const notes = [];

  // 0. Reset / Default
  if (/(恢复默认|复位|重置|归位|复原|\breset\b|\bdefault\b)/i.test(text)) {
    return {
      command_id: `cmd_nl_${Date.now()}`,
      signal_id: `sig_${Date.now()}`,
      timestamp: new Date().toISOString(),
      source: 'user_chat',
      raw_text: text,
      natural_language: text,
      intent: 'reset',
      duration_ms: 950,
      easing: 'min_jerk',
      targets: {
        interaction_mode: 'orbit',
        f_number: 1.4,
        focus_distance_m: null,
        section_cut: false,
        section_axis: 'x',
        section_offset_mm: 0,
        exploded_ratio: 0.0,
        overlays: { rays: true, skeleton: false, callouts: false, fea_mode: 'off' },
        camera_preset: 'hero',
        clear_manual_offsets: true,
        reset_parametric: true,
        mfg_mode: 'off',
      },
      explanation_zh: '已恢复默认状态：f/1.4、无穷远对焦、闭合镜筒、纯 PBR 展台视图。',
    };
  }

  // 1. Aperture range / single / relative
  const rangeMatch = text.match(/从\s*f\/?\s*(\d+(?:\.\d+)?)\s*(?:缓慢|慢慢|逐渐|逐步)?(?:收缩|缩小|开大|调|变|到|至|-|~)+\s*(?:到|至)?\s*f\/?\s*(\d+(?:\.\d+)?)/i)
    || text.match(/from\s*f\/?\s*(\d+(?:\.\d+)?)\s*to\s*f\/?\s*(\d+(?:\.\d+)?)/i);

  if (rangeMatch) {
    const fFrom = Math.max(1.4, Math.min(16, parseFloat(rangeMatch[1])));
    const fTo = Math.max(1.4, Math.min(16, parseFloat(rangeMatch[2])));
    preStart = { f_number: fFrom };
    targets.f_number = fTo;
    durationMs = /缓慢|慢慢|slow/i.test(text) ? 1050 : 850;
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
      durationMs = 900;
      notes.push(`相对当前 f/${currentState.fNumber.toFixed(1)} 收小 ${delta} 档至 f/${targets.f_number}`);
    } else if (/(开大光圈|放大光圈|大一档|大两档|全开|open\s*up|wide\s*open)/i.test(text)) {
      const delta = /全开|wide\s*open/i.test(text) ? 99 : parseChineseStops(text);
      const idx = nearestStopIndex(currentState.fNumber);
      targets.f_number = F_STOPS[Math.max(0, idx - delta)];
      intent = 'relative_adjust';
      durationMs = 900;
      notes.push(`相对当前 f/${currentState.fNumber.toFixed(1)} 开大至 f/${targets.f_number}`);
    }
  }

  if (/(叶片|杂光|截断|vignett|iris|blade|diaphragm)/i.test(text) && !/(改|调整|换|片光圈)/.test(text)) {
    targets.overlays = { ...(targets.overlays || {}), rays: true };
    if (!/(纵剖|剖开|展开|爆炸)/.test(text)) targets.camera_preset = 'iris_rays';
    notes.push('开启 3D 实时光路并呈现 9 片蓝钢叶片联动与轴外杂光截断');
  }

  // 2. Focus distance / MFD / relative
  const distMatch = text.match(/(\d+(?:\.\d+)?)\s*(?:米|m\b)/i);
  if (distMatch && /(对焦|拧|调焦|前伸|最近|focus|mfd|距离)/i.test(text)) {
    const dVal = Math.max(0.45, Math.min(50, parseFloat(distMatch[1])));
    targets.focus_distance_m = dVal;
    targets.overlays = { ...(targets.overlays || {}), rays: true };
    intent = 'focus_helicoid';
    durationMs = 950;
    notes.push(`对焦环拧至 ${dVal.toFixed(2)} m（双头螺旋平推光学内筒）`);
  } else if (/(最近对焦|微距|mfd|拧近|再近|近一点|closer)/i.test(text)) {
    const curNorm = focusDistToNorm(currentState.focusDistanceM);
    const nextNorm = /(再近|近一点|拧近|closer)/i.test(text) ? Math.min(1, curNorm + 0.25) : 1.0;
    targets.focus_distance_m = normToFocusDistM(nextNorm);
    targets.overlays = { ...(targets.overlays || {}), rays: true };
    intent = /(再近|近一点|closer)/i.test(text) ? 'relative_adjust' : 'focus_helicoid';
    durationMs = 1100;
    notes.push(`对焦环调至 ${targets.focus_distance_m.toFixed(2)} m`);
  } else if (/(无穷远|无限远|infinity)/i.test(text)) {
    targets.focus_distance_m = null;
    intent = 'focus_helicoid';
    notes.push('对焦环回拧至无穷远 ∞');
  }

  // 3. Explode absolute % or relative %
  const pctMatch = text.match(/(\d+(?:\.\d+)?)\s*%/);
  if (/(再展开|多展开|再拆开|增加爆炸|explode\s*more)/i.test(text)) {
    const inc = pctMatch ? parseFloat(pctMatch[1]) / 100 : 0.25;
    targets.exploded_ratio = Math.min(1, +(currentState.explodedRatio + inc).toFixed(3));
    targets.interaction_mode = 'explode';
    targets.overlays = { ...(targets.overlays || {}), callouts: targets.exploded_ratio >= 0.25 };
    intent = 'relative_adjust';
    durationMs = 950;
    notes.push(`在当前基础上继续爆炸展开至 ${Math.round(targets.exploded_ratio * 100)}%`);
  } else if (/(收拢|合拢|闭合爆炸|减少爆炸|collapse|assemble)/i.test(text) && !/(装配动画)/.test(text)) {
    const dec = pctMatch ? parseFloat(pctMatch[1]) / 100 : 1.0;
    targets.exploded_ratio = Math.max(0, +(currentState.explodedRatio - dec).toFixed(3));
    targets.overlays = { ...(targets.overlays || {}), callouts: targets.exploded_ratio >= 0.25 };
    intent = 'explode';
    durationMs = 950;
    notes.push(`镜筒装配收拢至 ${Math.round(targets.exploded_ratio * 100)}%`);
  } else if (/(展开|爆炸|拆解|分解|explode)/i.test(text)) {
    const ratio = pctMatch ? Math.max(0.05, Math.min(1, parseFloat(pctMatch[1]) / 100)) : 1.0;
    targets.exploded_ratio = ratio;
    targets.interaction_mode = 'explode';
    targets.section_cut = false;
    targets.overlays = { ...(targets.overlays || {}), callouts: true };
    targets.camera_preset = 'explode_overview';
    intent = 'explode';
    durationMs = 950;
    notes.push(`轴向爆炸展开 ${Math.round(ratio * 100)}% 并标注 L1–L7 肖特玻璃折射率 nd`);
  }

  // 4. Real-Time Section Cut (X/Y/Z + offset)
  if (/(关闭剖切|取消剖切|退出剖面|close\s*section)/i.test(text)) {
    targets.section_cut = false;
    intent = 'section';
    notes.push('关闭实时剖切面');
  } else if (/(纵剖|剖切|剖开|剖面|切开|section|cutaway)/i.test(text)) {
    targets.section_cut = true;
    targets.section_axis = /(横剖|水平剖|y轴|y 轴)/i.test(text) ? 'y' : /(轴向剖|z轴|z 轴)/i.test(text) ? 'z' : 'x';
    const offM = text.match(/([-+]?\d+(?:\.\d+)?)\s*mm/i);
    if (offM) targets.section_offset_mm = parseFloat(offM[1]);
    targets.exploded_ratio = 0.0;
    targets.overlays = { ...(targets.overlays || {}), rays: true, callouts: false };
    targets.camera_preset = 'section';
    intent = 'section';
    notes.push(`开启实时 ${targets.section_axis.toUpperCase()} 轴剖切透视，展示 7 片双高斯镜片曲率、双头螺旋与 Invar-36 温补芯套`);
  }

  // 5. Avatar Skeleton
  if (/(隐藏骨架|关闭骨架|hide\s*skeleton)/i.test(text)) {
    targets.overlays = { ...(targets.overlays || {}), skeleton: false };
    intent = 'skeleton';
    notes.push('隐藏 24 节点光机骨架 Avatar');
  } else if (/(骨架|avatar|线架|骨骼|运动学树|skeleton)/i.test(text)) {
    targets.overlays = { ...(targets.overlays || {}), skeleton: true };
    intent = 'skeleton';
    notes.push('显示 24 节点通用光机骨架 Avatar（主平面 H/H\'、像面与 9 片光圈连杆矢量）');
  }

  // 6. Multiphysics Simulation & FEA Clouds (including generic "满载仿真" / "运行仿真")
  if (/(高温|热变形|热胀|50\s*度|50\s*°?c|thermal|热力)/i.test(text)) {
    targets.overlays = { ...(targets.overlays || {}), fea_mode: 'thermal_50c', callouts: false };
    targets.section_cut = true;
    targets.sim_temp_c = 50;
    targets.active_tab = 'simulation';
    targets.camera_preset = 'section';
    intent = 'fea_thermal';
    notes.push('切换至 +50°C CalculiX 热变形云图（Invar-36 补偿后净焦移 +1.53 μm vs 全黄铜 +30.34 μm）');
  } else if (/(低温|-10\s*度|寒冷|收缩)/i.test(text) && !/(光圈)/.test(text)) {
    targets.overlays = { ...(targets.overlays || {}), fea_mode: 'thermal_neg10c', callouts: false };
    targets.section_cut = true;
    targets.sim_temp_c = -10;
    targets.active_tab = 'simulation';
    intent = 'fea_thermal';
    notes.push('切换至 -10°C 低温收缩云图（Invar-36 补偿后 -1.54 μm）');
  } else if (/(弯曲|悬臂|应力|卡口|1\.2\s*kg|2\.5\s*g|满载仿真|运行仿真|仿真|fea|stress)/i.test(text)) {
    targets.overlays = { ...(targets.overlays || {}), fea_mode: 'bending_1_2kg', callouts: false };
    targets.sim_load_g = /2\.5|满载|冲击/.test(text) ? 2.5 : 1.0;
    targets.active_tab = 'simulation';
    targets.camera_preset = 'mount_side';
    intent = 'fea_bending';
    notes.push(`切换至 1.2 kg 卡口悬臂 CalculiX Von Mises 应力云图（${targets.sim_load_g}G 载荷，SF ${targets.sim_load_g >= 2.4 ? '62.1×' : '185.3×'}）`);
  }

  // 7. Parametric CAD via NL
  const bladeN = text.match(/(\d+)\s*片.*(?:光圈|叶片)/);
  if (bladeN) {
    const nVal = Math.max(5, Math.min(11, parseInt(bladeN[1], 10)));
    targets.parametric = { ...(targets.parametric || {}), iris_blade_count: nVal };
    targets.active_tab = 'parametric';
    intent = 'parametric';
    notes.push(`参数化重建 ${nVal} 片圆弧发蓝钢光圈叶片`);
  }
  if (/(去掉温补|无温补|全黄铜对照)/.test(text)) {
    targets.parametric = { ...(targets.parametric || {}), invar_core_length_mm: 0 };
    targets.active_tab = 'parametric';
    intent = 'parametric';
    notes.push('已将 Invar-36 温补芯套缩至 0 mm（触发全黄铜 +30.34 μm 超限告警）');
  }

  // 8. Manufacturing Previews via NL
  if (/(装配动画|分步装配|组装演示)/i.test(text)) {
    targets.mfg_mode = 'assembly';
    targets.active_tab = 'manufacturing';
    intent = 'manufacturing';
    notes.push('启动 6 步三维分步装配动画');
  } else if (/(切片|3d\s*打印|层纹|打印预览)/i.test(text)) {
    targets.mfg_mode = 'slice';
    targets.active_tab = 'manufacturing';
    intent = 'manufacturing';
    notes.push('开启 1:1 可拧样机 3D 打印切片层纹预览（PrusaSlicer 353 层）');
  } else if (/(cnc|刀路|车铣|加工轨迹)/i.test(text)) {
    targets.mfg_mode = 'cnc';
    targets.active_tab = 'manufacturing';
    intent = 'manufacturing';
    notes.push('叠加黄铜双螺旋 Tr54×12(P6) 与菱形滚花 CNC 车铣刀路');
  }

  // 9. Mode / Relative Rotation fallback (ensures even generic "再抬高 10 度 / 旋转 15 度 / 零件拖拽" changes state!)
  if (/(零件拖拽|手拧|机构拖拽)/i.test(text)) {
    targets.interaction_mode = 'drag_mechanism';
    notes.push('切换至零件自由拖拽模式（可直接拖转对焦环/光圈环或拉出镜片）');
  } else if (/(整机拖拽|6-?dof)/i.test(text)) {
    targets.interaction_mode = 'drag_whole';
    notes.push('切换至整机 6-DoF 拖拽模式');
  }

  const degMatch = text.match(/([-+]?\d+(?:\.\d+)?)\s*(?:度|deg)/i);
  if (Object.keys(targets).length === 0 && degMatch) {
    const deg = parseFloat(degMatch[1]);
    const curNorm = focusDistToNorm(currentState.focusDistanceM);
    targets.focus_distance_m = normToFocusDistM(Math.max(0, Math.min(1, curNorm + deg / 225.0)));
    intent = 'relative_adjust';
    notes.push(`对焦环相对转动 ${deg > 0 ? '+' : ''}${deg}°`);
  }

  if (Object.keys(targets).length === 0) {
    // Intelligent graceful fallback so any exploratory Chinese query shows optical rays & telemetry
    targets.overlays = { rays: true, skeleton: true };
    targets.f_number = currentState.fNumber < 4 ? 5.6 : 1.4;
    notes.push(`切换光圈至 f/${targets.f_number} 并开启 3D 折射光路与骨架`);
  }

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

export class CantusEngineeringController {
  constructor(engine) {
    this.engine = engine;
    this.activeAnim = null;
    this.lastSignal = null;
  }

  cancelAnimation() {
    this.activeAnim = null;
  }

  getLiveState() {
    const s = this.engine.state;
    const focusDeg = focusDistToAngleDeg(s.focusDistanceM);
    const heliMm = focusDistToHelicoidMm(s.focusDistanceM);
    const apDeg = fNumberToApertureAngleDeg(s.fNumber);
    const irisR = fNumberToIrisRadiusMm(s.fNumber);
    const bladePhiRad = solveBladePhiForRadius(irisR);

    const activeJoints = {
      focus_ring_rot_deg: +focusDeg.toFixed(2),
      optical_cell_helicoid_mm: +heliMm.toFixed(3),
      aperture_ring_rot_deg: +apDeg.toFixed(2),
      iris_cam_plate_rot_deg: +(apDeg * 0.45).toFixed(2),
      iris_blade_angle_deg: +((bladePhiRad * 180) / Math.PI).toFixed(2),
    };

    const rg = this.engine.assembly.rootGroup;
    return {
      revision: s.revision,
      updated_by: s.updatedBy,
      interaction_mode: s.interactionMode,
      show_avatar_skeleton: s.overlays.skeleton,
      show_telemetry_overlay: true,
      f_number: +s.fNumber.toFixed(2),
      focus_distance_m: isFinite(s.focusDistanceM) ? +s.focusDistanceM.toFixed(3) : null,
      helicoid_mm: +heliMm.toFixed(3),
      section_cut: {
        enabled: s.sectionCut,
        axis: s.sectionAxis,
        offset_mm: s.sectionOffsetMm,
      },
      exploded_ratio: +s.explodedRatio.toFixed(3),
      overlays: { ...s.overlays, fea_mode: s.feaOverlay },
      parametric: { ...this.engine.paramMfg.params },
      sim_condition: { ...s.simCond },
      mfg_mode: s.mfgMode,
      selected_part_id: s.selectedPartId,
      active_pose_joints: activeJoints,
      whole_body_transform: {
        position_mm: [+rg.position.x.toFixed(2), +rg.position.y.toFixed(2), +rg.position.z.toFixed(2)],
        rotation_rad: [+rg.rotation.x.toFixed(4), +rg.rotation.y.toFixed(4), +rg.rotation.z.toFixed(4)],
      },
      optical_telemetry: this.engine.rayTracer.lastTelemetry,
    };
  }

  applyControlSignal(cmd) {
    if (!cmd || !cmd.targets) return this.getLiveState();
    this.lastSignal = cmd;
    const s = this.engine.state;
    const t = cmd.targets;

    if (t.clear_manual_offsets) this.engine.assembly.resetManualOffsets();
    if (t.reset_parametric) this.engine.resetParametric();
    if (t.interaction_mode) this.engine.setMode(t.interaction_mode, 'agent_chat', true);

    if (typeof t.section_cut === 'boolean') {
      s.sectionCut = t.section_cut;
      if (t.section_axis) s.sectionAxis = t.section_axis;
      if (typeof t.section_offset_mm === 'number') s.sectionOffsetMm = t.section_offset_mm;
      this.engine.updateClippingPlane();
    }

    if (t.overlays) {
      if (typeof t.overlays.rays === 'boolean') s.overlays.rays = t.overlays.rays;
      if (typeof t.overlays.skeleton === 'boolean') s.overlays.skeleton = t.overlays.skeleton;
      if (typeof t.overlays.callouts === 'boolean') s.overlays.callouts = t.overlays.callouts;
      if (typeof t.overlays.fea_mode === 'string') {
        s.feaOverlay = t.overlays.fea_mode;
        if (s.feaOverlay !== 'off') s.overlays.callouts = false;
        this.engine.assembly.applyFeaOverlay(s.feaOverlay);
      }
    }

    if (typeof t.sim_temp_c === 'number') s.simCond.tempC = t.sim_temp_c;
    if (typeof t.sim_load_g === 'number') s.simCond.loadG = t.sim_load_g;
    if (t.parametric) this.engine.applyParametricUpdate(t.parametric);
    if (t.mfg_mode) this.engine.setMfgMode(t.mfg_mode);
    if (t.active_tab) this.engine.switchTab(t.active_tab);
    if (t.camera_preset) this.engine.animateCameraToPreset(t.camera_preset, 850);

    if (cmd.pre_start && typeof cmd.pre_start.f_number === 'number') {
      s.fNumber = cmd.pre_start.f_number;
    }

    const fromF = s.fNumber;
    const toF = typeof t.f_number === 'number' ? Math.max(1.4, Math.min(16, t.f_number)) : fromF;
    const hasFocusTarget = Object.prototype.hasOwnProperty.call(t, 'focus_distance_m');
    const fromFocusNorm = focusDistToNorm(s.focusDistanceM);
    const toFocusNorm = hasFocusTarget
      ? (t.focus_distance_m === null ? 0.0 : focusDistToNorm(t.focus_distance_m))
      : fromFocusNorm;
    const fromExplode = s.explodedRatio;
    const toExplode = typeof t.exploded_ratio === 'number' ? Math.max(0, Math.min(1, t.exploded_ratio)) : fromExplode;

    const dur = Math.max(0, cmd.duration_ms ?? 1100);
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
      // Standard Cantus Engineering API names (mandatory!)
      execNaturalLanguage: (text) => ctrl.execNaturalLanguage(text),
      getLiveState: () => ctrl.getLiveState(),
      applyControlSignal: (cmd) => ctrl.applyControlSignal(cmd),
      // Compatibility aliases
      execNL: (text) => ctrl.execNaturalLanguage(text),
      executeNL: (text) => ctrl.execNaturalLanguage(text),
      getState: () => ctrl.getLiveState(),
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
      setSection: (enabled, axis, offsetMm) => {
        eng.state.sectionCut = Boolean(enabled);
        if (axis) eng.state.sectionAxis = axis;
        if (typeof offsetMm === 'number') eng.state.sectionOffsetMm = offsetMm;
        eng.updateClippingPlane();
        eng.applyStateNow('api');
        return ctrl.getLiveState();
      },
      setExplode: (ratio) => {
        ctrl.cancelAnimation();
        eng.state.explodedRatio = Math.max(0, Math.min(1, Number(ratio) || 0));
        eng.state.overlays.callouts = eng.state.explodedRatio > 0.25;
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
        if (eng.state.feaOverlay !== 'off') eng.state.overlays.callouts = false;
        eng.assembly.applyFeaOverlay(eng.state.feaOverlay);
        eng.applyStateNow('api');
        return ctrl.getLiveState();
      },
      setParametric: (params) => {
        eng.applyParametricUpdate(params);
        return ctrl.getLiveState();
      },
      setMfgMode: (mode) => {
        eng.setMfgMode(mode);
        return ctrl.getLiveState();
      },
      switchTab: (tab) => {
        eng.switchTab(tab);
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
