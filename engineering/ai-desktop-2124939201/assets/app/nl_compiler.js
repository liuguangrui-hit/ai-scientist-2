/**
 * Cantus Engineering R2 Pure-Frontend Natural-Language -> ControlSignal JSON Compiler
 * Anchors relative incremental commands onto liveState (never wipes hand-dragged poses),
 * enforces joint hard limits & BVH zero-clash extraction prerequisites, and covers all
 * 7 core flows (Control/Avatar, Parametric CAD, Multi-Physics Sim, Manufacturing/Mfg).
 */

let cmdSeq = 1;

const SCENE_TO_JOINT_MAP = {
  left: 'j_sideplate_left',
  right: 'j_sideplate_right',
  front: 'j_front_window',
  lid: 'j_upper_lid',
  fanL: 'j_fan_left',
  fanR: 'j_fan_right',
  shroud: 'j_air_shroud',
  rad: 'j_radiator',
  rad_frame: 'j_rad_frame',
  tank: 'j_pump_reservoir',
  pipes: 'j_coolant_pipes',
  board: 'j_gpu_compute_sled',
  chip: 'j_cold_plate',
  gpu_bracket: 'j_gpu_bracket',
  cables: 'j_power_harness',
  panel: 'j_psu_module',
  cable_comb: 'j_cable_comb',
};

const JOINT_MAX_M = {
  j_sideplate_left: 0.14,
  j_sideplate_right: 0.14,
  j_front_window: 0.13,
  j_upper_lid: 0.18,
  j_fan_left: 0.16,
  j_fan_right: 0.16,
  j_air_shroud: 0.15,
  j_radiator: 0.13,
  j_rad_frame: 0.13,
  j_pump_reservoir: 0.13,
  j_coolant_pipes: 0.14,
  j_gpu_compute_sled: 0.125,
  j_cold_plate: 0.12,
  j_gpu_bracket: 0.10,
  j_power_harness: 0.12,
  j_psu_module: 0.12,
  j_cable_comb: 0.10,
};

export function compileNaturalLanguage(rawText, liveState) {
  const text = String(rawText || '').trim();
  const lower = text.toLowerCase();

  const joints = { ...liveState.active_pose_joints };
  const actuators = { ...liveState.actuators };
  const parametric = { ...(liveState.parametric || {}) };
  const overlays = {
    show_avatar_skeleton: liveState.show_avatar_skeleton,
    show_bvh_proxies: liveState.show_bvh_proxies,
    show_thermal_topology: liveState.show_thermal_topology,
    show_thermal_cloud: liveState.show_thermal_cloud,
    show_streamlines: liveState.show_streamlines,
    show_fea_overlay: liveState.show_fea_overlay,
    cutaway_enabled: liveState.cutaway_enabled,
    cutaway_plane: { ...liveState.cutaway_plane },
  };
  let exploded = liveState.exploded_ratio;
  let interaction_mode = liveState.interaction_mode;
  let active_tab = null;
  let camera_preset = null;
  let selected_part_id = liveState.selected_part_id;
  let assembly_action = null;
  let mfg_action = null;
  let sim_transient_action = null;
  let parametric_changed = false;
  const actions = [];

  const isReset = /复位|还原|恢复默认|合上全部|关闭全部|装配零位|reset|restore|default/.test(lower);
  const isRelative = /再|多|更|继续|进一步|增加|提高|加大|抬高|降低|减小|收回一点|拉出一点/.test(lower);
  const isDecrease = /减少|降低|收回|缩回|减小|降|少/.test(lower);

  if (isReset) {
    Object.keys(joints).forEach((k) => { joints[k] = 0; });
    exploded = 0;
    overlays.cutaway_enabled = false;
    overlays.show_thermal_cloud = false;
    overlays.show_streamlines = false;
    overlays.show_fea_overlay = false;
    overlays.show_avatar_skeleton = false;
    overlays.show_bvh_proxies = false;
    overlays.show_thermal_topology = false;
    actuators.fan_left_rpm = 2200;
    actuators.fan_right_rpm = 2200;
    actuators.n_minus_1 = false;
    actuators.pump_flow_lpm = 3.86;
    actuators.compute_load_w = 1000;
    actuators.fea_mass_kg = 2.85;
    actuators.fea_shock_g = 3;
    actuators.fea_braced = true;
    parametric.secc_wall_t = 1.5;
    parametric.honeycomb_open_pct = 66.5;
    parametric.cold_plate_base_mm = 4.26;
    parametric.rad_core_mm = 36.0;
    parametric.bracket_rib_mm = 4.5;
    parametric_changed = true;
    interaction_mode = 'orbit';
    camera_preset = 'hero';
    assembly_action = { stop: true, showAll: true };
    actions.push('整机导轨、参数化尺寸与 1000W 额定热流工况已全部恢复默认');
  } else {
    // 1. Assembly animation (Tab 4: 制造与下载)
    const stepMatch = lower.match(/第\s*(\d{1,2})\s*步|step\s*(\d{1,2})/);
    if (/装配动画|分步装配|播放.*19.*步|assembly.*anim/.test(lower)) {
      active_tab = 'mfg';
      const startStep = stepMatch ? Math.max(1, Math.min(19, Number(stepMatch[1] || stepMatch[2]))) : 1;
      assembly_action = { play: true, step: startStep };
      camera_preset = 'thermal_iso';
      actions.push(`启动 19 步整机分步装配动画（起始第 ${startStep} 步）`);
    } else if (stepMatch && /装|步/.test(lower)) {
      active_tab = 'mfg';
      const stepNum = Math.max(1, Math.min(19, Number(stepMatch[1] || stepMatch[2])));
      assembly_action = { play: false, step: stepNum };
      actions.push(`定位至分步装配第 ${stepNum} / 19 步`);
    }

    // 2. Print Slice & CNC Preview
    if (/切片|层纹|打印预览|slice|gcode|3mf/.test(lower)) {
      active_tab = 'mfg';
      const layerM = lower.match(/(\d{1,3})\s*层/);
      mfg_action = { tab: 'print', layer: layerM ? Number(layerM[1]) : null };
      actions.push('打开 PrusaSlicer 3D 打印切片层纹预览');
    }
    if (/cnc|刀路|铣削|冷头加工|toolpath|\.nc/.test(lower)) {
      active_tab = 'mfg';
      mfg_action = { tab: 'cnc', play: /播放|模拟|run/.test(lower) };
      actions.push('打开 3 轴 CNC CAM 刀路轨迹模拟');
    }

    // 3. Parametric CAD Modeling Commands (Tab 2: 参数化建模)
    const mmMatch = lower.match(/(\d+(?:\.\d+)?)\s*mm/);
    const pctMatch = lower.match(/(\d+(?:\.\d+)?)\s*%/);
    if (/壁厚|钣金厚|secc/.test(lower) && mmMatch) {
      parametric.secc_wall_t = Math.max(1.0, Math.min(2.5, Number(mmMatch[1])));
      parametric_changed = true;
      active_tab = 'parametric';
      actions.push(`参数化建模：SECC 壁厚更新为 ${parametric.secc_wall_t.toFixed(1)} mm`);
    }
    if (/开孔率|蜂窝开孔/.test(lower) && pctMatch) {
      parametric.honeycomb_open_pct = Math.max(40, Math.min(78, Number(pctMatch[1])));
      parametric_changed = true;
      active_tab = 'parametric';
      actions.push(`参数化建模：蜂窝开孔率更新为 ${parametric.honeycomb_open_pct.toFixed(1)}%`);
    }
    if (/冷头.*厚|紫铜.*厚|cold.*plate/.test(lower) && mmMatch) {
      parametric.cold_plate_base_mm = Math.max(3.0, Math.min(8.0, Number(mmMatch[1])));
      parametric_changed = true;
      active_tab = 'parametric';
      actions.push(`参数化建模：紫铜冷头底厚更新为 ${parametric.cold_plate_base_mm.toFixed(2)} mm`);
    }
    if (/冷排.*厚|芯体.*厚|rad.*thick/.test(lower) && mmMatch) {
      parametric.rad_core_mm = Math.max(24, Math.min(54, Number(mmMatch[1])));
      parametric_changed = true;
      active_tab = 'parametric';
      actions.push(`参数化建模：Al-3003 冷排厚度更新为 ${parametric.rad_core_mm.toFixed(0)} mm`);
    }
    if (/托架.*筋|筋厚|rib/.test(lower) && mmMatch) {
      parametric.bracket_rib_mm = Math.max(2.5, Math.min(8.0, Number(mmMatch[1])));
      parametric_changed = true;
      active_tab = 'parametric';
      actions.push(`参数化建模：防下垂托架筋厚更新为 ${parametric.bracket_rib_mm.toFixed(1)} mm`);
    }

    // 4. Named Hardware Rail Extractions (with BVH zero-clash prerequisite interlocks)
    let namedJointMatched = false;
    if (/左.*蜂窝|左侧板|左端盖|left.*panel|left.*honeycomb/.test(lower)) {
      namedJointMatched = true;
      joints.j_sideplate_left = /插回|装回|合上|close/.test(lower)
        ? 0.0
        : Math.min(0.14, isRelative ? Math.max(0.08, (joints.j_sideplate_left || 0) + 0.028) : 0.12);
      selected_part_id = 'inlet_sideplate_left';
      interaction_mode = 'drag_part';
      camera_preset = 'left_gpu';
      actions.push(`左侧蜂窝进风板沿导轨滑至 ${(joints.j_sideplate_left * 1000).toFixed(0)} mm`);
    }
    if (/右.*蜂窝|右侧板|右端盖|right.*panel|exhaust.*plate/.test(lower)) {
      namedJointMatched = true;
      joints.j_sideplate_right = /插回|装回|合上|close/.test(lower) ? 0.0 : 0.12;
      selected_part_id = 'exhaust_sideplate_right';
      interaction_mode = 'drag_part';
      actions.push(`右侧蜂窝出风板滑至 ${(joints.j_sideplate_right * 1000).toFixed(0)} mm`);
    }
    if (/gpu|显卡|计算模组|主板|compute.*sled/.test(lower) && !/应力|防下垂|托架|fea|下垂/.test(lower)) {
      namedJointMatched = true;
      if (/插回|装回|close/.test(lower)) {
        joints.j_gpu_compute_sled = 0.0;
      } else {
        joints.j_upper_lid = Math.max(joints.j_upper_lid || 0, 0.125);
        joints.j_fan_left = Math.max(joints.j_fan_left || 0, 0.145);
        joints.j_fan_right = Math.max(joints.j_fan_right || 0, 0.145);
        joints.j_front_window = Math.max(joints.j_front_window || 0, 0.105);
        joints.j_coolant_pipes = Math.max(joints.j_coolant_pipes || 0, 0.115);
        joints.j_power_harness = Math.max(joints.j_power_harness || 0, 0.108);
        joints.j_gpu_compute_sled = Math.min(
          0.125,
          isRelative ? Math.max(0.08, (joints.j_gpu_compute_sled || 0) + 0.025) : 0.105
        );
      }
      selected_part_id = 'compute_motherboard_gpu';
      interaction_mode = 'drag_part';
      camera_preset = 'left_gpu';
      actions.push(`自动让位上盖/前窗/硬管并将 GPU 计算模组沿导轨拉出 ${(joints.j_gpu_compute_sled * 1000).toFixed(0)} mm`);
    }
    if (/顶盖|上盖|lid|deck/.test(lower)) {
      namedJointMatched = true;
      joints.j_upper_lid = /合上|装回|close/.test(lower)
        ? 0.0
        : Math.min(0.18, isRelative ? (joints.j_upper_lid || 0) + 0.036 : 0.13);
      selected_part_id = 'upper_deck_lid';
      interaction_mode = 'drag_part';
      actions.push(`CNC 顶盖抬升至 ${(joints.j_upper_lid * 1000).toFixed(0)} mm`);
    }
    if (/前窗|观察窗|front.*window/.test(lower)) {
      namedJointMatched = true;
      joints.j_front_window = /合上|装回|close/.test(lower) ? 0.0 : 0.11;
      selected_part_id = 'service_window_front';
      interaction_mode = 'drag_part';
      actions.push(`前置光学视窗滑出 ${(joints.j_front_window * 1000).toFixed(0)} mm`);
    }
    if (/风扇架|取出风扇|拔出风扇|extract.*fan/.test(lower)) {
      namedJointMatched = true;
      joints.j_upper_lid = Math.max(joints.j_upper_lid || 0, 0.13);
      joints.j_fan_left = 0.14;
      joints.j_fan_right = 0.14;
      selected_part_id = 'axial_fan_right';
      interaction_mode = 'drag_part';
      actions.push('抬升顶盖并沿轴向拔出双 Ø128mm 风扇模组');
    }
    if (/冷排|散热器|radiator/.test(lower) && /拔出|拉出|拆|extract/.test(lower)) {
      namedJointMatched = true;
      joints.j_upper_lid = Math.max(joints.j_upper_lid || 0, 0.13);
      joints.j_coolant_pipes = Math.max(joints.j_coolant_pipes || 0, 0.11);
      joints.j_air_shroud = Math.max(joints.j_air_shroud || 0, 0.125);
      joints.j_radiator = 0.105;
      selected_part_id = 'finned_radiator_core';
      interaction_mode = 'drag_part';
      actions.push('沿垂直导轨拉出高密度铝翅片冷排 (105 mm)');
    }
    if (/电源|psu|配电/.test(lower) && /拔出|拉出|拆|extract/.test(lower)) {
      namedJointMatched = true;
      joints.j_front_window = Math.max(joints.j_front_window || 0, 0.105);
      joints.j_psu_module = 0.095;
      selected_part_id = 'psu_power_distribution';
      interaction_mode = 'drag_part';
      actions.push('滑出前窗并拉出 1400W 电源配电模组 (95 mm)');
    }

    // 5. Thermal Load / Fan / Pump / N-1 Actuators (including relative increments)
    const wattMatch = lower.match(/(\d{2,4})\s*w/);
    if (wattMatch) {
      const wVal = Number(wattMatch[1]);
      if (isRelative && wVal <= 400) {
        actuators.compute_load_w = Math.max(600, Math.min(1200, actuators.compute_load_w + (isDecrease ? -wVal : wVal)));
        actions.push(`热功耗相对调整为 ${actuators.compute_load_w} W`);
      } else {
        actuators.compute_load_w = Math.max(600, Math.min(1200, wVal));
        actions.push(`热功耗 TDP 设定为 ${actuators.compute_load_w} W`);
      }
      active_tab = active_tab || 'sim';
    } else if (/满载|拷机|烤机|full.*load|burn|峰值/.test(lower)) {
      const isPeak = /峰值|1200/.test(lower);
      actuators.compute_load_w = isPeak ? 1200 : 1000;
      actuators.n_minus_1 = false;
      actuators.fan_left_rpm = isPeak ? 3000 : 2200;
      actuators.fan_right_rpm = isPeak ? 3000 : 2200;
      actuators.pump_flow_lpm = isPeak ? 5.15 : 3.86;
      overlays.show_thermal_cloud = true;
      active_tab = 'sim';
      actions.push(isPeak ? '切换 1200W 峰值冲击工况（3000 RPM · 5.15 L/min）' : '锁定 1000W 额定满载拷机工况（2200 RPM · 3.86 L/min）');
    }

    const rpmMatch = lower.match(/(\d{3,4})\s*(rpm|转)/);
    if (/n-1|单扇故障|单风扇故障|冗余工况|fan.*fail/.test(lower)) {
      actuators.compute_load_w = 1000;
      actuators.n_minus_1 = true;
      actuators.fan_left_rpm = 0;
      actuators.fan_right_rpm = 3000;
      actuators.pump_flow_lpm = 5.15;
      overlays.show_thermal_cloud = true;
      overlays.show_fea_overlay = false;
      active_tab = 'sim';
      camera_preset = camera_preset || 'thermal_iso';
      actions.push('触发 N-1 单扇故障冗余：左扇 0 RPM，右扇 3000 RPM，水泵 5.15 L/min');
    } else if (/风扇.*拉满|风扇.*满转|进风.*拉满|最大风速|max.*fan|100%.*fan/.test(lower)) {
      actuators.n_minus_1 = false;
      actuators.fan_left_rpm = 3000;
      actuators.fan_right_rpm = 3000;
      overlays.show_thermal_cloud = true;
      active_tab = 'sim';
      actions.push('双 Ø128mm 工业扇拉满至 3000 RPM，实时刷新结温与 P-Q 工作点');
    } else if (rpmMatch) {
      const rVal = Number(rpmMatch[1]);
      const baseRpm = Math.round((actuators.fan_left_rpm + actuators.fan_right_rpm) / 2);
      const nextRpm = (isRelative && rVal <= 1000)
        ? Math.max(500, Math.min(3000, baseRpm + (isDecrease ? -rVal : rVal)))
        : Math.max(500, Math.min(3000, rVal));
      actuators.n_minus_1 = false;
      actuators.fan_left_rpm = nextRpm;
      actuators.fan_right_rpm = nextRpm;
      active_tab = active_tab || 'sim';
      actions.push(`双风扇转速设定为 ${nextRpm} RPM`);
    } else if (/静音|低转速|low.*rpm/.test(lower)) {
      actuators.n_minus_1 = false;
      actuators.fan_left_rpm = 1200;
      actuators.fan_right_rpm = 1200;
      active_tab = active_tab || 'sim';
      actions.push('双风扇调至 1200 RPM 静音档');
    }

    const flowMatch = lower.match(/(\d(?:\.\d{1,2})?)\s*(l\/min|lpm|升)/);
    if (flowMatch) {
      actuators.pump_flow_lpm = Math.max(2.5, Math.min(5.2, Number(flowMatch[1])));
      active_tab = active_tab || 'sim';
      actions.push(`水泵流量设定为 ${actuators.pump_flow_lpm.toFixed(2)} L/min`);
    } else if (/水泵.*拉满|最大流量|max.*pump/.test(lower)) {
      actuators.pump_flow_lpm = 5.15;
      active_tab = active_tab || 'sim';
      actions.push('24V D5 水泵升频至 5.15 L/min 高流量档');
    }

    // 6. Structural Bracket Toggle
    if (/拆.*托架|无托架|移除.*托架|取消.*托架|unbraced|no.*bracket/.test(lower)) {
      actuators.fea_braced = false;
      overlays.show_fea_overlay = true;
      overlays.show_thermal_cloud = false;
      active_tab = 'sim';
      camera_preset = 'gpu_bracket';
      actions.push('移除 PETG-CF 防下垂托架，触发悬臂过载红灯告警 (1G 1.94mm / 3G SF 1.10)');
    } else if (/装.*托架|加.*托架|braced|with.*bracket/.test(lower)) {
      actuators.fea_braced = true;
      overlays.show_fea_overlay = true;
      active_tab = 'sim';
      camera_preset = 'gpu_bracket';
      actions.push('装回 PETG-CF 防下垂托架 (1G 下垂 0.014mm / 3G SF 73.8 SAFE)');
    }

    // 7. Overlays (Thermal Cloud, Streamlines, Topology, Avatar Skeleton + BVH, FEA, Cutaway, Explode)
    if (/热力场|热场|温度云图|热云图|thermal.*view|heat.*map/.test(lower)) {
      overlays.show_thermal_cloud = !(/关闭|隐藏/.test(lower));
      if (overlays.show_thermal_cloud) overlays.show_fea_overlay = false;
      active_tab = active_tab || 'sim';
      camera_preset = camera_preset || 'thermal_iso';
      actions.push(overlays.show_thermal_cloud ? '开启三维 FVM 温度云图与热点探针' : '隐藏 3D 温度云图');
    }
    if (/流线|液冷管路|风道流|rk4|streamline|coolant.*flow/.test(lower)) {
      overlays.show_streamlines = !(/关闭|隐藏/.test(lower));
      active_tab = active_tab || 'sim';
      camera_preset = camera_preset || 'front_cut';
      actions.push(overlays.show_streamlines ? '开启 RK4 液冷管路与风道三维流线' : '隐藏三维流线');
    }
    if (/热流拓扑|风道拓扑|topology/.test(lower)) {
      overlays.show_thermal_topology = !(/关闭|隐藏/.test(lower));
      actions.push(overlays.show_thermal_topology ? '开启热流与风道拓扑骨架' : '隐藏热流拓扑');
    }
    if (/骨架|线架|bvh|碰撞盒|skeleton|proxy|avatar/.test(lower)) {
      const turnOn = !(/关闭|隐藏/.test(lower));
      overlays.show_avatar_skeleton = turnOn;
      overlays.show_bvh_proxies = turnOn;
      actions.push(turnOn ? '开启通用骨架 Avatar 线架与 BVH 碰撞代理盒' : '隐藏骨架与 BVH 代理盒');
    }
    if (/应力|防下垂|托架|悬臂|fea|stress|sag/.test(lower) && !/拆.*托架|无托架|移除.*托架/.test(lower) && !parametric_changed) {
      overlays.show_fea_overlay = !(/关闭|隐藏/.test(lower));
      if (overlays.show_fea_overlay) overlays.show_thermal_cloud = false;
      selected_part_id = 'gpu_anti_sag_bracket';
      active_tab = active_tab || 'sim';
      camera_preset = camera_preset || 'gpu_bracket';
      actions.push(overlays.show_fea_overlay ? '开启 3D Q8 结构应力云图并描边定位防下垂托架' : '隐藏结构应力云图');
    }
    if (/瞬态|升温曲线|transient/.test(lower)) {
      active_tab = 'sim';
      sim_transient_action = /暂停|停|pause/.test(lower) ? 'pause' : 'play';
      overlays.show_thermal_cloud = true;
      actions.push(sim_transient_action === 'play' ? '播放 0→180 s 瞬态温升动画' : '暂停瞬态仿真');
    }

    if (/剖面|剖切|透视|cutaway|section/.test(lower)) {
      overlays.cutaway_enabled = !(/关闭|取消/.test(lower));
      const axisM = lower.match(/\b([xyz])\s*轴|([xyz])\s*剖/);
      const posM = lower.match(/(-?\d{1,3})\s*mm/);
      const curPos = overlays.cutaway_plane.position_mm ?? 52;
      const nextPos = posM
        ? (isRelative ? Math.max(-180, Math.min(180, curPos + (isDecrease ? -Number(posM[1]) : Number(posM[1])))) : Math.max(-180, Math.min(180, Number(posM[1]))))
        : (isRelative ? Math.max(-180, Math.min(180, curPos + (isDecrease ? -20 : 20))) : 52);
      overlays.cutaway_plane = {
        axis: axisM ? (axisM[1] || axisM[2]) : (overlays.cutaway_plane.axis || 'z'),
        position_mm: nextPos,
      };
      interaction_mode = overlays.cutaway_enabled ? 'section' : 'orbit';
      actions.push(overlays.cutaway_enabled
        ? `开启 ${overlays.cutaway_plane.axis.toUpperCase()} 轴 ${overlays.cutaway_plane.position_mm} mm 实时剖切`
        : '关闭实时剖切');
    }

    // 8. Explode (supports both absolute "展开爆炸 40%" and relative "再展开 20%")
    const expMatch = lower.match(/(?:爆炸|展开|拆解|explode)[^\d]*(\d{1,3})\s*%/);
    if (/爆炸|全拆解|展开|explode/.test(lower) && !/展开工作台/.test(lower)) {
      if (/收回|合拢|关闭/.test(lower)) {
        exploded = 0;
      } else if (isRelative) {
        const delta = expMatch ? Number(expMatch[1]) / 100 : (pctMatch ? Number(pctMatch[1]) / 100 : 0.2);
        exploded = Math.max(0, Math.min(1, +(exploded + (isDecrease ? -delta : delta)).toFixed(2)));
      } else if (expMatch || pctMatch) {
        exploded = Math.max(0, Math.min(1, Number((expMatch || pctMatch)[1]) / 100));
      } else {
        exploded = 0.65;
      }
      interaction_mode = 'explode';
      camera_preset = 'exploded';
      actions.push(`整机爆炸拆解比例更新为 ${Math.round(exploded * 100)}%`);
    }

    // 9. Relative incremental joint adjustment AFTER manual drag ("再拉出 20%" / "再拔出 30mm" / "再抬高 10 度")
    if (!namedJointMatched && actions.length === 0 && (isRelative || /拉出|拔出|抬高|滑出|推回/.test(lower))) {
      const selKey = liveState.selected_scene_key || 'lid';
      const targetJid = SCENE_TO_JOINT_MAP[selKey] || 'j_upper_lid';
      const maxM = JOINT_MAX_M[targetJid] || 0.14;
      const curM = joints[targetJid] || 0;
      const degM = lower.match(/(\d+(?:\.\d+)?)\s*(度|deg|°)/);
      let deltaM = maxM * 0.2;
      if (pctMatch) deltaM = maxM * (Number(pctMatch[1]) / 100);
      else if (mmMatch) deltaM = Number(mmMatch[1]) / 1000;
      else if (degM) deltaM = maxM * (Number(degM[1]) / 90);
      const signed = isDecrease || /推回|插回|合上/.test(lower) ? -deltaM : deltaM;
      const nextM = +Math.max(0, Math.min(maxM, curM + signed)).toFixed(4);
      joints[targetJid] = nextM;
      if (['fanL', 'fanR', 'shroud', 'rad', 'tank', 'pipes', 'board', 'chip'].includes(selKey) && nextM > 0.015) {
        joints.j_upper_lid = Math.max(joints.j_upper_lid || 0, 0.125);
      }
      interaction_mode = 'drag_part';
      actions.push(`基于当前姿态增量调节 ${targetJid}：${(curM * 1000).toFixed(0)} → ${(nextM * 1000).toFixed(0)} mm`);
    }
  }

  if (actions.length === 0) {
    actions.push(`已接收 "${text}"，可尝试：拆开左侧蜂窝板并拉出 GPU 模组 / 再拉出 20% / 再展开 20% / 切换到满载 1000W 拷机热力场视图 / 模拟 N-1 单扇故障冗余工况`);
  }

  return {
    command_id: `cmd_${String(cmdSeq++).padStart(4, '0')}`,
    source: 'user_chat',
    natural_language: text,
    target_scope: selected_part_id ? 'joint_group' : 'whole_body',
    mode: exploded > 0 ? 'explode' : assembly_action?.play ? 'assembly' : 'pose',
    priority_constraints: {
      respect_joint_limits: true,
      avoid_self_collision: true,
      keep_balance_support_polygon: true,
    },
    payload: {
      duration_sec: 0.65,
      interpolation: 'min_jerk',
      joint_targets: joints,
      actuator_targets: actuators,
      parametric_targets: parametric_changed ? parametric : null,
      overlay_targets: overlays,
      exploded_ratio: exploded,
      interaction_mode,
      active_tab,
      selected_part_id,
      camera_preset,
      assembly_action,
      mfg_action,
      sim_transient_action,
    },
    summary: actions.join('；'),
  };
}
