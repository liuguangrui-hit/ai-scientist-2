// Cantus Engineering SK-9 v2.0 — Natural Language Command Compiler (Cross-Module ControlSignal Generator)
// Pure ESM module: compiles Chinese/English directives across all 4 workbench tabs including relative
// incremental commands based on live joint state with zero start/end jump (KQA-05).

import {
  DEG, MODEL_TO_MM, MM_TO_MODEL, JOINT_LIMITS, LEG_META,
  clamp, computeTailFK, solveTailIK, computePincerFK, solvePincerIK,
  solveLegIK, worldToBodyLocal, bodyLocalToWorld, getPresetPose,
  createNeutralWholeBody, computeBalanceCompensation,
} from './sk9_kinematics.js?v=2.0.0';

let _cmdSeq = 1;

function makeCmdId(tag) {
  const n = String(_cmdSeq++).padStart(3, '0');
  return `cmd_${n}_${tag}`;
}

function parseNumber(text, fallback) {
  const m = text.match(/(-?\d+(?:\.\d+)?)/);
  return m ? parseFloat(m[1]) : fallback;
}

function parseDistanceMm(text, defaultMm) {
  const m = text.match(/(-?\d+(?:\.\d+)?)\s*(毫米|mm|厘米|cm|米|m)?/i);
  if (!m) return defaultMm;
  let v = parseFloat(m[1]);
  const unit = (m[2] || 'mm').toLowerCase();
  if (unit === 'cm' || unit === '厘米') v *= 10;
  else if (unit === 'm' || unit === '米') v *= 1000;
  return v;
}

/**
 * Compile a natural language instruction against the current live robot state.
 * @param {string} nlText
 * @param {object} liveCtx { joints, wb, aux, exploded_ratio, show_avatar_skeleton, show_telemetry_overlay, show_fea_overlay }
 * @returns {object} ControlSignal
 */
export function compileNLCommand(nlText, liveCtx) {
  const raw = String(nlText || '').trim();
  const s = raw.toLowerCase();
  const ts = new Date().toISOString();

  const curJoints = { ...liveCtx.joints };
  const curWb = { ...liveCtx.wb };
  const curAux = { ...liveCtx.aux };

  const baseSignal = {
    schema_version: 'cantus.control_signal/v1.1',
    command_id: '',
    timestamp_utc: ts,
    nl_text: raw,
    intent: 'unknown',
    is_incremental: false,
    transition_s: 0.85,
    gait_mode: 'stop',
    stinger_world_lock: false,
    carapace_open: curAux.carapace_open ?? 0,
    bus_highlight: false,
    target_joints: null,
    target_wb: null,
    target_aux: null,
    ui_updates: {},
    summary_zh: '',
  };

  // --- Preset 5 / Simulation Tab: Baseline Overload or 225g / 300g / 满载仿真 ---
  if (
    s.includes('基线') || s.includes('iter0') || s.includes('iter 0') ||
    s.includes('225g') || s.includes('225 g') || s.includes('300g') || s.includes('300 g') ||
    s.includes('满载') || s.includes('过载') || s.includes('超载') || s.includes('仿真')
  ) {
    const isBaseline = s.includes('基线') || s.includes('iter0') || s.includes('iter 0');
    const payloadG = s.includes('300') ? 300 : s.includes('225') || s.includes('满载') ? 225 : (isBaseline ? 150 : 225);
    const reachMm = s.includes('180') ? 180 : s.includes('240') ? 240 : s.includes('280') ? 280 : 341;
    const preset = getPresetPose('tail_strike_280mm');
    return {
      ...baseSignal,
      command_id: makeCmdId(isBaseline ? 'sim_iter0_overload' : 'sim_225g_overload'),
      intent: isBaseline ? 'sim_baseline_overload' : 'sim_payload_overload',
      is_incremental: false,
      transition_s: 0.75,
      gait_mode: 'stop',
      carapace_open: 0,
      target_joints: preset.joints,
      target_wb: { ...curWb, ...preset.wb, root_x: curWb.root_x, root_z: curWb.root_z, root_yaw: curWb.root_yaw },
      target_aux: { ...curAux, ...preset.aux },
      ui_updates: {
        module: 'C',
        tab: 'simulation',
        sim_params: {
          iter: isBaseline ? 'iter0' : 'iter1',
          scenario: 'grasp_tail',
          payload_g: payloadG,
          reach_mm: reachMm,
          clamp_n: payloadG >= 225 ? 7.5 : 5.0,
        },
        show_fea_overlay: true,
        clip: { axis: 'off', ratio: 0.5 },
      },
      summary_zh: isBaseline
        ? `已切至多物理仿真 · Iter 0 基线构型（${payloadG}g + ${reachMm}mm 前探），开启 CalculiX 3D 应力云图并触发过载/离地告警`
        : `已切至多物理仿真 · 设定 ${payloadG} g 抓取载荷 + ${reachMm} mm 尾刺前探工况，同步开启 CalculiX 3D 应力云图`,
    };
  }

  // --- Parametric CAD Tab adjustments ---
  if (s.includes('参数化') || s.includes('壁厚') || s.includes('加强片') || s.includes('耳片') || s.includes('跨距') || (s.includes('电池') && (s.includes('后移') || s.includes('前移')))) {
    const paramPatch = {};
    const val = parseNumber(raw, null);
    if (s.includes('壁厚')) paramPatch.root_pa12_wall_mm = val ?? 4.8;
    else if (s.includes('加强片') || s.includes('耳片')) paramPatch.cheek_thickness_mm = val ?? 5.5;
    else if (s.includes('跨距')) paramPatch.leg_stance_scale = val ? (val > 2 ? val / 100 : val) : 1.12;
    else if (s.includes('电池')) paramPatch.battery_center_x_mm = s.includes('前移') ? -60 : -145;
    return {
      ...baseSignal,
      command_id: makeCmdId('parametric_cad'),
      intent: 'parametric_cad_update',
      is_incremental: true,
      transition_s: 0.35,
      target_joints: curJoints,
      target_wb: curWb,
      target_aux: curAux,
      ui_updates: {
        tab: 'parametric',
        parametric: paramPatch,
      },
      summary_zh: `已切至参数化建模并同步更新 3D 几何尺寸与力学联算`,
    };
  }

  // --- Preset 6 / Module A: Cross-Section Clipping Plane ---
  if (s.includes('剖切') || s.includes('切面') || s.includes('纵剖') || s.includes('横剖') || s.includes('水平剖') || s.includes('clip')) {
    const closeClip = s.includes('关闭') || s.includes('取消') || s.includes('off');
    let axis = 'x';
    if (closeClip) axis = 'off';
    else if (s.includes('水平') || s.includes('y轴') || s.includes('y 剖')) axis = 'y';
    else if (s.includes('横剖') || s.includes('z轴') || s.includes('z 剖')) axis = 'z';
    const pctMatch = raw.match(/(\d+(?:\.\d+)?)\s*%/);
    const ratio = pctMatch ? clamp(parseFloat(pctMatch[1]) / 100, 0.05, 0.95) : 0.50;
    return {
      ...baseSignal,
      command_id: makeCmdId(closeClip ? 'clip_off' : `clip_${axis}`),
      intent: closeClip ? 'clip_plane_off' : 'clip_plane_inspect',
      is_incremental: true,
      transition_s: 0.45,
      bus_highlight: !closeClip,
      target_joints: curJoints,
      target_wb: curWb,
      target_aux: curAux,
      ui_updates: {
        module: 'A',
        clip: { axis, ratio },
        camera_preset: closeClip ? null : 'core',
      },
      summary_zh: closeClip
        ? '已关闭三维实时剖切面，恢复完整实体壳体视图'
        : `开启 ${axis.toUpperCase()} 轴三维实时剖切面（${Math.round(ratio * 100)}%），高亮头胸内部主控板、4S LiPo 后置电池与 CAN-FD/RS485 总线`,
    };
  }

  // --- Module D: Assembly Animation / CNC CAM / Print Slice / BOM ---
  if (s.includes('装配') || s.includes('合装') || s.includes('assembly')) {
    return {
      ...baseSignal,
      command_id: makeCmdId('mfg_assembly'),
      intent: 'mfg_play_assembly',
      is_incremental: true,
      transition_s: 0.35,
      target_joints: curJoints,
      target_wb: curWb,
      target_aux: curAux,
      ui_updates: {
        module: 'D',
        mfg_view: 'assembly',
        assembly_play: true,
        clip: { axis: 'off', ratio: 0.5 },
      },
      summary_zh: '已切至模块 D · 启动 8 步三维分步装配动画（底盘→电池配重→主控总线→八足→双钳→六节尾刺→背甲）',
    };
  }

  if (s.includes('cnc') || s.includes('刀路') || s.includes('铣削') || s.includes('g代码')) {
    return {
      ...baseSignal,
      command_id: makeCmdId('mfg_cnc_cam'),
      intent: 'mfg_view_cnc',
      is_incremental: true,
      transition_s: 0.3,
      target_joints: curJoints,
      target_wb: curWb,
      target_aux: curAux,
      ui_updates: {
        module: 'D',
        mfg_view: 'cnc_cam',
        cnc_play: true,
      },
      summary_zh: '已切至模块 D · 3 轴 CNC 刀路三维仿真（6061-T6 尾根双耳加强片 / 后置配重架，含 G17 安全门提示）',
    };
  }

  if (s.includes('切片') || s.includes('层纹') || s.includes('3d打印') || s.includes('打印') || s.includes('slice')) {
    return {
      ...baseSignal,
      command_id: makeCmdId('mfg_print_slice'),
      intent: 'mfg_view_slice',
      is_incremental: true,
      transition_s: 0.3,
      target_joints: curJoints,
      target_wb: curWb,
      target_aux: curAux,
      ui_updates: {
        module: 'D',
        mfg_view: 'print_slice',
      },
      summary_zh: '已切至模块 D · PrusaSlicer 3D 打印切片层纹三维预览（PA12-CF15 / TPU-95A）',
    };
  }

  if (s.includes('bom') || s.includes('物料') || s.includes('清单') || s.includes('下载')) {
    return {
      ...baseSignal,
      command_id: makeCmdId('mfg_bom_downloads'),
      intent: 'mfg_view_bom',
      is_incremental: true,
      transition_s: 0.25,
      target_joints: curJoints,
      target_wb: curWb,
      target_aux: curAux,
      ui_updates: {
        module: 'D',
        mfg_view: 'bom',
      },
      summary_zh: '已切至模块 D · 多级对账 BOM（3,450.0 g）与工程文件一键下载区',
    };
  }

  // --- Preset 2: Crawl forward while locking stinger world position ---
  if (
    ((s.includes('爬行') || s.includes('行走') || s.includes('前进') || s.includes('步态') || s.includes('crawl') || s.includes('walk')) &&
     (s.includes('尾刺') || s.includes('不动') || s.includes('锁定') || s.includes('稳') || s.includes('lock') || s.includes('stinger')))
  ) {
    return {
      ...baseSignal,
      command_id: makeCmdId('crawl_stinger_lock'),
      intent: 'crawl_with_stinger_world_lock',
      is_incremental: true,
      transition_s: 0.4,
      gait_mode: 'crawl_stinger_lock',
      stinger_world_lock: true,
      target_joints: curJoints,
      target_wb: curWb,
      target_aux: { ...curAux, carapace_open: 0 },
      summary_zh: '启动八足交替波浪步态平稳前移，同时开启 6 节尾链实时世界坐标锁定（残差 < 2 mm）',
    };
  }

  // --- Preset 4: Open dorsal carapace shutters & inspect mainboard / CAN-FD + RS485 bus ---
  if (
    (s.includes('背甲') || s.includes('舱盖') || s.includes('百叶') || s.includes('主控') || s.includes('总线') || s.includes('布线') || s.includes('carapace') || s.includes('shutter')) &&
    !(s.includes('关闭') || s.includes('合上') || s.includes('close'))
  ) {
    const preset = getPresetPose('carapace_service_open');
    return {
      ...baseSignal,
      command_id: makeCmdId('carapace_inspect'),
      intent: 'carapace_service_open',
      is_incremental: false,
      transition_s: 0.95,
      gait_mode: 'stop',
      carapace_open: 1.0,
      bus_highlight: true,
      target_joints: preset.joints,
      target_wb: { ...curWb, body_x: 0, body_y: 0, body_z: 0, pitch: 0, roll: 0, yaw_local: 0 },
      target_aux: { ...curAux, ...preset.aux, carapace_open: 1.0 },
      summary_zh: '掀开 14 片背甲百叶并升起核心主控舱，高亮内部 CAN-FD / RS485 总线与 4S LiPo 后置电池包',
    };
  }

  // --- Preset 1: Expand pincers forward to grasp + arch 6-seg tail in alert hover ---
  if (
    ((s.includes('双机械钳') || s.includes('双钳') || s.includes('钳') || s.includes('pincer')) &&
     (s.includes('尾刺') || s.includes('弓起') || s.includes('警戒') || s.includes('抓取') || s.includes('alert') || s.includes('grasp'))) &&
    !(s.includes('再') || s.includes('收缩') || s.includes('低矮') || s.includes('crouch') || s.includes('毫米') || s.includes('mm') || s.includes('一点'))
  ) {
    const preset = getPresetPose('pincer_grasp_tail_alert');
    return {
      ...baseSignal,
      command_id: makeCmdId('pincer_grasp_alert'),
      intent: 'pincer_grasp_tail_alert',
      is_incremental: false,
      transition_s: 0.90,
      gait_mode: 'stop',
      carapace_open: 0,
      target_joints: preset.joints,
      target_wb: { ...curWb, ...preset.wb, root_x: curWb.root_x, root_z: curWb.root_z, root_yaw: curWb.root_yaw },
      target_aux: { ...curAux, ...preset.aux },
      summary_zh: '展开左右机械钳前探抓取位并同步弓起六节反弯尾刺进入悬停警戒',
    };
  }

  // --- Preset 3: Low stealth crouch ---
  if (
    s.includes('低矮') || s.includes('穿行') || s.includes('下蹲') || s.includes('潜行') ||
    s.includes('crouch') || s.includes('stealth') ||
    (s.includes('收缩') && (s.includes('尾刺') || s.includes('双钳')))
  ) {
    const preset = getPresetPose('low_stealth_crouch');
    return {
      ...baseSignal,
      command_id: makeCmdId('low_crouch'),
      intent: 'low_stealth_crouch',
      is_incremental: false,
      transition_s: 0.90,
      gait_mode: 'stop',
      carapace_open: 0,
      target_joints: preset.joints,
      target_wb: { ...curWb, ...preset.wb, root_x: curWb.root_x, root_z: curWb.root_z, root_yaw: curWb.root_yaw },
      target_aux: { ...curAux, ...preset.aux },
      summary_zh: '降低机身重心、收拢双钳并压低尾刺轮廓，进入低矮穿行姿态',
    };
  }

  // --- Full tail strike 280mm ---
  if ((s.includes('满弓') || s.includes('280') || s.includes('突刺') || s.includes('strike')) && (s.includes('尾') || s.includes('strike'))) {
    const preset = getPresetPose('tail_strike_280mm');
    return {
      ...baseSignal,
      command_id: makeCmdId('tail_strike_280mm'),
      intent: 'tail_strike_280mm',
      is_incremental: false,
      transition_s: 0.85,
      gait_mode: 'stop',
      carapace_open: 0,
      target_joints: preset.joints,
      target_wb: { ...curWb, ...preset.wb, root_x: curWb.root_x, root_z: curWb.root_z, root_yaw: curWb.root_yaw },
      target_aux: { ...curAux, ...preset.aux },
      summary_zh: '执行六节尾刺满弓前探 280 mm+ 突刺姿态，同时重心后移防倾覆补偿',
    };
  }

  // --- Reset / Standing / 恢复默认 ---
  if (s.includes('复位') || s.includes('复原') || s.includes('归位') || s.includes('恢复默认') || s.includes('默认') || s.includes('重置') || s.includes('站立') || s.includes('reset') || s.includes('stand')) {
    const preset = getPresetPose('standing_ready');
    return {
      ...baseSignal,
      command_id: makeCmdId('reset_standing'),
      intent: 'standing_ready',
      is_incremental: false,
      transition_s: 0.80,
      gait_mode: 'stop',
      carapace_open: 0,
      target_joints: preset.joints,
      target_wb: createNeutralWholeBody(),
      target_aux: { ...preset.aux },
      ui_updates: {
        interaction_mode: 'drag_part_ik',
        exploded_ratio: 0,
        clip: { axis: 'off', ratio: 0.5 },
        show_fea_overlay: false,
        reset_parametric: true,
        camera_preset: 'default',
      },
      summary_zh: '已恢复默认：38-DoF 站立基准态、闭合背甲与剖切、参数化尺寸归零',
    };
  }

  // --- Stop crawling ---
  if (s.includes('停止') || s.includes('暂停') || s.includes('stop')) {
    return {
      ...baseSignal,
      command_id: makeCmdId('stop_motion'),
      intent: 'stop_motion',
      is_incremental: true,
      transition_s: 0.3,
      gait_mode: 'stop',
      stinger_world_lock: false,
      target_joints: curJoints,
      target_wb: curWb,
      target_aux: curAux,
      summary_zh: '停止当前步态运动，保持当前实时姿态',
    };
  }

  // --- Explode / Incremental Explode / Avatar / FEA Toggles ---
  if (s.includes('拆解') || s.includes('爆炸') || s.includes('explode') || (s.includes('再展开') && s.includes('%'))) {
    const closeExp = s.includes('关闭') || s.includes('合拢');
    const isInc = !closeExp && (s.includes('再展开') || s.includes('增加') || s.includes('多展开'));
    const rawNum = parseNumber(raw, isInc ? 20 : 55);
    const stepFrac = rawNum > 1 ? rawNum / 100 : rawNum;
    const ratio = closeExp
      ? 0
      : isInc
        ? clamp((liveCtx.exploded_ratio || 0) + stepFrac, 0, 1)
        : clamp(stepFrac, 0, 1);
    return {
      ...baseSignal,
      command_id: makeCmdId('explode'),
      intent: 'set_explode',
      is_incremental: true,
      transition_s: 0.5,
      target_joints: curJoints,
      target_wb: curWb,
      target_aux: curAux,
      ui_updates: { interaction_mode: ratio > 0 ? 'explode' : 'drag_part_ik', exploded_ratio: ratio },
      summary_zh: isInc
        ? `在当前基础上叠加爆炸拆解 +${Math.round(stepFrac * 100)}%，总进度 ${Math.round(ratio * 100)}%`
        : `设置装甲与关节爆炸拆解进度为 ${Math.round(ratio * 100)}%`,
    };
  }

  if (s.includes('骨架') || s.includes('avatar') || s.includes('skeleton')) {
    const on = !(s.includes('关闭') || s.includes('隐藏') || s.includes('off') || s.includes('hide'));
    return {
      ...baseSignal,
      command_id: makeCmdId('toggle_avatar'),
      intent: 'toggle_avatar',
      is_incremental: true,
      transition_s: 0.2,
      target_joints: curJoints,
      target_wb: curWb,
      target_aux: curAux,
      ui_updates: { show_avatar_skeleton: on },
      summary_zh: on ? '开启全身 38-DoF 骨架 Avatar 与胶囊碰撞代理体透视' : '关闭骨架 Avatar 透视层',
    };
  }

  if (s.includes('应力') || s.includes('云图') || s.includes('fea') || s.includes('有限元')) {
    const on = !(s.includes('关闭') || s.includes('隐藏') || s.includes('off') || s.includes('hide'));
    return {
      ...baseSignal,
      command_id: makeCmdId('toggle_fea'),
      intent: 'toggle_fea',
      is_incremental: true,
      transition_s: 0.2,
      target_joints: curJoints,
      target_wb: curWb,
      target_aux: curAux,
      ui_updates: { show_fea_overlay: on },
      summary_zh: on ? '叠加 CalculiX FEA 3D von Mises 应力云图（尾根与钳指关键承载区）' : '隐藏 FEA 3D 应力云图',
    };
  }

  // --- Relative / Incremental Tail Displacement (including "再抬高 10 度" / "尾刺再向前探30毫米") ---
  if (s.includes('尾') || s.includes('刺') || s.includes('tail') || s.includes('stinger') || (s.includes('再') && (s.includes('抬') || s.includes('度') || s.includes('低')))) {
    const isDeg = s.includes('度') || s.includes('deg');
    const distMm = isDeg ? parseNumber(raw, 10) * 3.2 : parseDistanceMm(raw, 30);
    const distModel = distMm * MM_TO_MODEL;
    let dx = 0, dy = 0, dz = 0;
    if (s.includes('前') || s.includes('探') || s.includes('伸') || s.includes('forward')) dz += distModel;
    if (s.includes('后') || s.includes('收') || s.includes('退') || s.includes('back')) dz -= distModel;
    if (s.includes('上') || s.includes('抬') || s.includes('升') || s.includes('高') || s.includes('up')) dy += distModel;
    if (s.includes('下') || s.includes('低') || s.includes('压') || s.includes('降') || s.includes('down')) dy -= distModel;
    if (s.includes('左') || s.includes('left')) dx += distModel;
    if (s.includes('右') || s.includes('right')) dx -= distModel;
    if (dx === 0 && dy === 0 && dz === 0) dz = distModel;

    const tail6 = [
      curJoints.tail_j1_pitch, curJoints.tail_j2_pitch, curJoints.tail_j3_pitch,
      curJoints.tail_j4_pitch, curJoints.tail_j5_pitch, curJoints.tail_j6_pitch,
    ];
    const curYaw = curAux.tail_base_yaw || 0;
    const curTip = computeTailFK(tail6, curYaw).tip;
    const targetLocal = [curTip[0] + dx, curTip[1] + dy, curTip[2] + dz];
    const sol = solveTailIK(targetLocal, tail6, curYaw, { maxIter: 26, allowYaw: true });

    const nextJoints = { ...curJoints };
    for (let k = 0; k < 6; k++) nextJoints[`tail_j${k + 1}_pitch`] = sol.tail6[k];

    const groundedWorld = {};
    for (const lm of LEG_META) groundedWorld[lm.id] = bodyLocalToWorld(lm.stand, { ...curWb, body_x: 0, body_y: 0, body_z: 0, pitch: 0, roll: 0 });
    const comp = computeBalanceCompensation(nextJoints, curWb, groundedWorld, sol.baseYaw);

    return {
      ...baseSignal,
      command_id: makeCmdId('tail_delta'),
      intent: 'incremental_tail_ee',
      is_incremental: true,
      transition_s: 0.65,
      delta_ee_mm: { ee: 'stinger_tip', dx_mm: Number((dx * MODEL_TO_MM).toFixed(1)), dy_mm: Number((dy * MODEL_TO_MM).toFixed(1)), dz_mm: Number((dz * MODEL_TO_MM).toFixed(1)) },
      target_joints: comp.joints,
      target_wb: comp.wb,
      target_aux: { ...curAux, tail_base_yaw: sol.baseYaw },
      summary_zh: `基于当前姿态叠加尾刺增量偏移 (Δ前=${(dz * MODEL_TO_MM).toFixed(0)}mm, Δ高=${(dy * MODEL_TO_MM).toFixed(0)}mm, Δ左=${(dx * MODEL_TO_MM).toFixed(0)}mm) 并自动重心防倾覆补偿`,
    };
  }

  // --- Relative / Incremental Pincer Jaw Grip & Arm Reach ---
  if (s.includes('钳') || s.includes('爪') || s.includes('jaw') || s.includes('pincer') || s.includes('夹') || s.includes('合拢') || s.includes('张开')) {
    const doLeft = s.includes('左') || s.includes('双') || s.includes('两') || s.includes('left') || (!s.includes('右') && !s.includes('right'));
    const doRight = s.includes('右') || s.includes('双') || s.includes('两') || s.includes('right') || (!s.includes('左') && !s.includes('left'));
    const nextJoints = { ...curJoints };
    const nextAux = { ...curAux };

    if (s.includes('合') || s.includes('夹') || s.includes('闭') || s.includes('紧') || s.includes('close') || s.includes('grip') ||
        s.includes('张') || s.includes('开') || s.includes('松') || s.includes('open')) {
      const closing = s.includes('合') || s.includes('夹') || s.includes('闭') || s.includes('紧') || s.includes('close') || s.includes('grip');
      const incremental = s.includes('再') || s.includes('一点') || s.includes('微') || /\d/.test(s);
      const degStep = parseNumber(raw, 8) * DEG;

      if (doLeft) {
        nextJoints.left_chela_grip = incremental
          ? clamp(curJoints.left_chela_grip + (closing ? -degStep : degStep), JOINT_LIMITS.chela_grip[0], JOINT_LIMITS.chela_grip[1])
          : (closing ? 0.5 * DEG : 26 * DEG);
      }
      if (doRight) {
        nextJoints.right_chela_grip = incremental
          ? clamp(curJoints.right_chela_grip + (closing ? -degStep : degStep), JOINT_LIMITS.chela_grip[0], JOINT_LIMITS.chela_grip[1])
          : (closing ? 0.5 * DEG : 26 * DEG);
      }
      nextAux.grasping = closing;
      const sideLabel = doLeft && doRight ? '双钳' : doLeft ? '左钳' : '右钳';
      return {
        ...baseSignal,
        command_id: makeCmdId('pincer_grip'),
        intent: 'incremental_pincer_grip',
        is_incremental: true,
        transition_s: 0.45,
        target_joints: nextJoints,
        target_wb: curWb,
        target_aux: nextAux,
        summary_zh: `${sideLabel}${closing ? '合拢夹持' : '张开释放'}（当前开度 左 ${(2 * 1.515 * Math.sin(nextJoints.left_chela_grip) * MODEL_TO_MM).toFixed(0)}mm / 右 ${(2 * 1.515 * Math.sin(nextJoints.right_chela_grip) * MODEL_TO_MM).toFixed(0)}mm）`,
      };
    }

    const distMm = parseDistanceMm(raw, 35);
    const distModel = distMm * MM_TO_MODEL;
    let dx = 0, dy = 0, dz = 0;
    if (s.includes('前') || s.includes('伸') || s.includes('探')) dz += distModel;
    if (s.includes('后') || s.includes('收')) dz -= distModel;
    if (s.includes('上') || s.includes('抬') || s.includes('高')) dy += distModel;
    if (s.includes('下') || s.includes('降') || s.includes('低')) dy -= distModel;
    if (dx === 0 && dy === 0 && dz === 0) dz = distModel;

    for (const sideKey of ['left', 'right']) {
      if ((sideKey === 'left' && !doLeft) || (sideKey === 'right' && !doRight)) continue;
      const curTip = computePincerFK(sideKey, curJoints[`${sideKey}_pedipalp_yaw`], curJoints[`${sideKey}_brachium_pitch`], curJoints[`${sideKey}_wrist_yaw`]).tip;
      const sol = solvePincerIK(sideKey, [curTip[0] + dx, curTip[1] + dy, curTip[2] + dz], {
        pedipalp_yaw: curJoints[`${sideKey}_pedipalp_yaw`],
        brachium_pitch: curJoints[`${sideKey}_brachium_pitch`],
        wrist_yaw: curJoints[`${sideKey}_wrist_yaw`],
      });
      nextJoints[`${sideKey}_pedipalp_yaw`] = sol.pedipalp_yaw;
      nextJoints[`${sideKey}_brachium_pitch`] = sol.brachium_pitch;
      nextJoints[`${sideKey}_wrist_yaw`] = sol.wrist_yaw;
    }
    return {
      ...baseSignal,
      command_id: makeCmdId('pincer_delta'),
      intent: 'incremental_pincer_ee',
      is_incremental: true,
      transition_s: 0.60,
      target_joints: nextJoints,
      target_wb: curWb,
      target_aux: nextAux,
      summary_zh: `平滑调整机械钳末端位移（Δ前=${(dz * MODEL_TO_MM).toFixed(0)}mm, Δ高=${(dy * MODEL_TO_MM).toFixed(0)}mm）`,
    };
  }

  // --- Relative / Incremental Chassis / Whole-Body 6-DoF Displacement ---
  if (s.includes('机身') || s.includes('底盘') || s.includes('整机') || s.includes('升高') || s.includes('降低') || s.includes('body') || s.includes('chassis')) {
    const distMm = parseDistanceMm(raw, 20);
    const distModel = distMm * MM_TO_MODEL;
    const nextWb = { ...curWb };
    if (s.includes('升') || s.includes('高') || s.includes('抬') || s.includes('up')) nextWb.body_y = clamp(nextWb.body_y + distModel, -0.40, 0.42);
    if (s.includes('降') || s.includes('低') || s.includes('蹲') || s.includes('down')) nextWb.body_y = clamp(nextWb.body_y - distModel, -0.40, 0.42);
    if (s.includes('前') || s.includes('forward')) nextWb.body_z = clamp(nextWb.body_z + distModel, -0.35, 0.35);
    if (s.includes('后') || s.includes('back')) nextWb.body_z = clamp(nextWb.body_z - distModel, -0.35, 0.35);
    if (s.includes('左移')) nextWb.body_x = clamp(nextWb.body_x + distModel, -0.30, 0.30);
    if (s.includes('右移')) nextWb.body_x = clamp(nextWb.body_x - distModel, -0.30, 0.30);
    if (s.includes('左转')) nextWb.yaw_local = clamp(nextWb.yaw_local + parseNumber(raw, 12) * DEG, -20 * DEG, 20 * DEG);
    if (s.includes('右转')) nextWb.yaw_local = clamp(nextWb.yaw_local - parseNumber(raw, 12) * DEG, -20 * DEG, 20 * DEG);

    const nextJoints = { ...curJoints };
    for (const lm of LEG_META) {
      const footW = bodyLocalToWorld(lm.stand, { ...curWb, body_x: 0, body_y: 0, body_z: 0, pitch: 0, roll: 0, yaw_local: 0 });
      const footL = worldToBodyLocal(footW, nextWb);
      const sol = solveLegIK(lm, footL);
      nextJoints[`${lm.id}_coxa_yaw`] = sol.coxa_yaw;
      nextJoints[`${lm.id}_femur_pitch`] = sol.femur_pitch;
      nextJoints[`${lm.id}_tibia_pitch`] = sol.tibia_pitch;
    }

    return {
      ...baseSignal,
      command_id: makeCmdId('body_delta'),
      intent: 'incremental_whole_body',
      is_incremental: true,
      transition_s: 0.65,
      target_joints: nextJoints,
      target_wb: nextWb,
      target_aux: curAux,
      summary_zh: `整机 6-DoF 增量调节（机身高度偏移 ${(nextWb.body_y * MODEL_TO_MM).toFixed(1)}mm，八足自动重算接地 IK）`,
    };
  }

  // Fallback: gentle alert pose
  const fallback = getPresetPose('pincer_grasp_tail_alert');
  return {
    ...baseSignal,
    command_id: makeCmdId('nl_generic'),
    intent: 'pincer_grasp_tail_alert',
    is_incremental: false,
    transition_s: 0.85,
    target_joints: fallback.joints,
    target_wb: { ...curWb, ...fallback.wb, root_x: curWb.root_x, root_z: curWb.root_z, root_yaw: curWb.root_yaw },
    target_aux: { ...curAux, ...fallback.aux },
    summary_zh: `已解析指令「${raw}」并切换至警戒就绪姿态`,
  };
}
