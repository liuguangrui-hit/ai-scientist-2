/**
 * Cantus Engineering v1.1 Pure-Frontend Natural-Language -> ControlSignal JSON Compiler
 * Anchors relative commands onto liveState (never wipes hand-dragged poses), enforces
 * joint hard limits & BVH zero-clash extraction prerequisites, and covers all 4 modules.
 */

let cmdSeq = 1;

export function compileNaturalLanguage(rawText, liveState) {
  const text = String(rawText || '').trim();
  const lower = text.toLowerCase();

  const joints = { ...liveState.active_pose_joints };
  const actuators = { ...liveState.actuators };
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
  let active_module = null;
  let camera_preset = null;
  let selected_part_id = liveState.selected_part_id;
  let assembly_action = null;
  let mfg_action = null;
  let sim_transient_action = null;
  const actions = [];

  const isReset = /复位|还原|合上全部|关闭全部|装配零位|reset|restore/.test(lower);
  const isMore = /再|多|更|继续|进一步|加高|一点/.test(lower);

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
    interaction_mode = 'orbit';
    camera_preset = 'hero';
    assembly_action = { stop: true, showAll: true };
    actions.push('整机与全部导轨模块复位至装配零位，负载与风泵恢复 1000W 额定工况');
  } else {
    // 1. Assembly animation (Module D)
    const stepMatch = lower.match(/第\s*(\d{1,2})\s*步|step\s*(\d{1,2})/);
    if (/装配动画|分步装配|播放.*19.*步|assembly.*anim/.test(lower)) {
      active_module = 'mfg';
      const startStep = stepMatch ? Math.max(1, Math.min(19, Number(stepMatch[1] || stepMatch[2]))) : 1;
      assembly_action = { play: true, step: startStep };
      camera_preset = 'thermal_iso';
      actions.push(`切换至「D 制造与装配」，启动 19 步整机分步装配动画（起始第 ${startStep} 步）`);
    } else if (stepMatch && /装|步/.test(lower)) {
      active_module = 'mfg';
      const stepNum = Math.max(1, Math.min(19, Number(stepMatch[1] || stepMatch[2])));
      assembly_action = { play: false, step: stepNum };
      actions.push(`定位至分步装配第 ${stepNum} / 19 步`);
    }

    // 2. 3D print slice or CNC preview (Module D)
    if (/切片|层纹|打印预览|slice|gcode|3mf/.test(lower)) {
      active_module = 'mfg';
      const layerM = lower.match(/(\d{1,3})\s*层/);
      mfg_action = { tab: 'print', layer: layerM ? Number(layerM[1]) : null };
      actions.push('打开 3D 打印切片层纹实时预览');
    }
    if (/cnc|刀路|铣削|冷头加工|toolpath|\.nc/.test(lower)) {
      active_module = 'mfg';
      mfg_action = { tab: 'cnc', play: /播放|模拟|run/.test(lower) };
      actions.push('打开 3 轴 CNC CAM 刀路轨迹模拟工作台');
    }

    // 3. Hardware extraction rails (with BVH zero-clash prerequisite interlocks)
    if (/左.*蜂窝|左侧板|左端盖|left.*panel|left.*honeycomb/.test(lower)) {
      joints.j_sideplate_left = /插回|装回|合上|close/.test(lower)
        ? 0.0
        : Math.min(0.14, isMore ? Math.max(0.11, (joints.j_sideplate_left || 0) + 0.03) : 0.12);
      selected_part_id = 'inlet_sideplate_left';
      interaction_mode = 'drag_part';
      camera_preset = 'left_gpu';
      actions.push(`左侧蜂窝进风板沿导轨滑至 ${(joints.j_sideplate_left * 1000).toFixed(0)} mm`);
    }
    if (/右.*蜂窝|右侧板|右端盖|right.*panel|exhaust.*plate/.test(lower)) {
      joints.j_sideplate_right = /插回|装回|合上|close/.test(lower) ? 0.0 : 0.12;
      selected_part_id = 'exhaust_sideplate_right';
      interaction_mode = 'drag_part';
      actions.push(`右侧蜂窝出风板滑至 ${(joints.j_sideplate_right * 1000).toFixed(0)} mm`);
    }
    if (/gpu|显卡|计算模组|主板|compute.*sled/.test(lower) && !/应力|防下垂|托架|fea|下垂/.test(lower)) {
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
          isMore ? Math.max(0.09, (joints.j_gpu_compute_sled || 0) + 0.025) : 0.105
        );
      }
      selected_part_id = 'compute_motherboard_gpu';
      interaction_mode = 'drag_part';
      camera_preset = 'left_gpu';
      actions.push(`已自动让位顶盖/前窗/硬管并将 GPU 计算模组沿导轨拉出 ${(joints.j_gpu_compute_sled * 1000).toFixed(0)} mm`);
    }
    if (/顶盖|上盖|lid|deck/.test(lower)) {
      joints.j_upper_lid = /合上|装回|close/.test(lower)
        ? 0.0
        : Math.min(0.18, isMore ? (joints.j_upper_lid || 0) + 0.04 : 0.13);
      selected_part_id = 'upper_deck_lid';
      interaction_mode = 'drag_part';
      actions.push(`CNC 顶盖抬升至 ${(joints.j_upper_lid * 1000).toFixed(0)} mm`);
    }
    if (/前窗|观察窗|front.*window/.test(lower)) {
      joints.j_front_window = /合上|装回|close/.test(lower) ? 0.0 : 0.11;
      selected_part_id = 'service_window_front';
      interaction_mode = 'drag_part';
      actions.push(`前置光学视窗滑出 ${(joints.j_front_window * 1000).toFixed(0)} mm`);
    }
    if (/风扇架|取出风扇|拔出风扇|extract.*fan/.test(lower)) {
      joints.j_upper_lid = Math.max(joints.j_upper_lid || 0, 0.13);
      joints.j_fan_left = 0.14;
      joints.j_fan_right = 0.14;
      selected_part_id = 'axial_fan_right';
      interaction_mode = 'drag_part';
      actions.push('抬升顶盖并沿轴向拔出双 Ø128mm 风扇模组');
    }
    if (/冷排|散热器|radiator/.test(lower) && /拔出|拉出|拆|extract/.test(lower)) {
      joints.j_upper_lid = Math.max(joints.j_upper_lid || 0, 0.13);
      joints.j_coolant_pipes = Math.max(joints.j_coolant_pipes || 0, 0.11);
      joints.j_air_shroud = Math.max(joints.j_air_shroud || 0, 0.125);
      joints.j_radiator = 0.105;
      selected_part_id = 'finned_radiator_core';
      interaction_mode = 'drag_part';
      actions.push('沿垂直导轨拉出高密度铝翅片冷排 (105 mm)');
    }
    if (/电源|psu|配电/.test(lower) && /拔出|拉出|拆|extract/.test(lower)) {
      joints.j_front_window = Math.max(joints.j_front_window || 0, 0.105);
      joints.j_psu_module = 0.095;
      selected_part_id = 'psu_power_distribution';
      interaction_mode = 'drag_part';
      actions.push('滑出前窗并沿前向导轨拉出 1400W 电源模组 (95 mm)');
    }

    // 4. Thermal Load / Fan / Pump / N-1 Actuators
    const wattMatch = lower.match(/(\d{3,4})\s*w/);
    if (wattMatch) {
      actuators.compute_load_w = Math.max(600, Math.min(1200, Number(wattMatch[1])));
      actions.push(`热功耗 TDP 设定为 ${actuators.compute_load_w} W`);
    } else if (/满载|拷机|烤机|full.*load|burn/.test(lower)) {
      actuators.compute_load_w = 1000;
      actuators.n_minus_1 = false;
      actuators.fan_left_rpm = 2200;
      actuators.fan_right_rpm = 2200;
      actuators.pump_flow_lpm = 3.86;
      actions.push('锁定满载 1000W 额定拷机工况（双扇 2200 RPM · 水泵 3.86 L/min）');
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
      camera_preset = camera_preset || 'thermal_iso';
      actions.push('触发 N-1 单扇故障冗余工况：左扇停转 (0 RPM)，右扇满转 (3000 RPM)，水泵升频 5.15 L/min');
    } else if (/风扇.*拉满|风扇.*满转|进风.*拉满|最大风速|max.*fan|100%.*fan/.test(lower)) {
      actuators.n_minus_1 = false;
      actuators.fan_left_rpm = 3000;
      actuators.fan_right_rpm = 3000;
      overlays.show_thermal_cloud = true;
      actions.push('双 Ø128mm 工业扇拉满至 3000 RPM，实时更新结温与 P-Q 工作点');
    } else if (rpmMatch) {
      const rpm = Math.max(800, Math.min(3000, Number(rpmMatch[1])));
      actuators.n_minus_1 = false;
      actuators.fan_left_rpm = rpm;
      actuators.fan_right_rpm = rpm;
      actions.push(`双风扇转速设定为 ${rpm} RPM`);
    } else if (/静音|低转速|low.*rpm/.test(lower)) {
      actuators.n_minus_1 = false;
      actuators.fan_left_rpm = 1200;
      actuators.fan_right_rpm = 1200;
      actions.push('双风扇调至 1200 RPM 静音档');
    }

    const flowMatch = lower.match(/(\d(?:\.\d{1,2})?)\s*(l\/min|lpm|升)/);
    if (flowMatch) {
      actuators.pump_flow_lpm = Math.max(2.5, Math.min(5.2, Number(flowMatch[1])));
      actions.push(`水泵流量设定为 ${actuators.pump_flow_lpm.toFixed(2)} L/min`);
    } else if (/水泵.*拉满|最大流量|max.*pump/.test(lower)) {
      actuators.pump_flow_lpm = 5.15;
      actions.push('24V D5 水泵升频至 5.15 L/min 高流量档');
    }

    // 5. Structural Bracket Toggle (Braced vs Unbraced Red Overload)
    if (/拆.*托架|无托架|移除.*托架|取消.*托架|unbraced|no.*bracket/.test(lower)) {
      actuators.fea_braced = false;
      overlays.show_fea_overlay = true;
      overlays.show_thermal_cloud = false;
      camera_preset = 'gpu_bracket';
      actions.push('移除 PETG-CF 防下垂托架，触发 1.94 mm 下垂 / SF=1.10 悬臂过载告警与红色 FEA 云图');
    } else if (/装.*托架|加.*托架|braced|with.*bracket/.test(lower)) {
      actuators.fea_braced = true;
      overlays.show_fea_overlay = true;
      camera_preset = 'gpu_bracket';
      actions.push('安装 PETG-CF 防下垂托架，下垂降至 0.014 mm（3G SF=73.8 SAFE）');
    }

    // 6. Overlays (Thermal Cloud, Streamlines, Topology, Avatar Skeleton + BVH, FEA, Cutaway, Explode)
    if (/热力场|热场|温度云图|热云图|thermal.*view|heat.*map/.test(lower)) {
      overlays.show_thermal_cloud = !(/关闭|隐藏/.test(lower));
      if (overlays.show_thermal_cloud) overlays.show_fea_overlay = false;
      camera_preset = camera_preset || 'thermal_iso';
      actions.push(overlays.show_thermal_cloud ? '开启三维 Patankar FVM 温度云图与热点探针' : '隐藏 3D 温度云图');
    }
    if (/流线|液冷管路|风道流|rk4|streamline|coolant.*flow/.test(lower)) {
      overlays.show_streamlines = !(/关闭|隐藏/.test(lower));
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
      actions.push(turnOn ? '开启 3D 运动学骨架线架、关节球与 BVH 碰撞代理盒' : '隐藏 3D 骨架与 BVH 代理盒');
    }
    if (/应力|防下垂|托架|悬臂|fea|stress|sag/.test(lower) && !/拆.*托架|无托架|移除.*托架/.test(lower)) {
      overlays.show_fea_overlay = !(/关闭|隐藏/.test(lower));
      if (overlays.show_fea_overlay) overlays.show_thermal_cloud = false;
      selected_part_id = 'gpu_anti_sag_bracket';
      camera_preset = camera_preset || 'gpu_bracket';
      actions.push(overlays.show_fea_overlay ? '开启 3D Q8 结构有限元应力云图并高亮 PETG-CF 防下垂托架' : '隐藏结构应力云图');
    }
    if (/瞬态|升温曲线|transient/.test(lower)) {
      active_module = 'sim';
      sim_transient_action = /暂停|停|pause/.test(lower) ? 'pause' : 'play';
      overlays.show_thermal_cloud = true;
      actions.push(sim_transient_action === 'play' ? '播放 0→180 s 瞬态热响应曲线与 3D 温升动画' : '暂停瞬态仿真');
    }

    if (/剖面|剖切|透视|cutaway|section/.test(lower)) {
      overlays.cutaway_enabled = !(/关闭|取消/.test(lower));
      const axisM = lower.match(/\b([xyz])\s*轴|([xyz])\s*剖/);
      const posM = lower.match(/(-?\d{1,3})\s*mm/);
      overlays.cutaway_plane = {
        axis: axisM ? (axisM[1] || axisM[2]) : (overlays.cutaway_plane.axis || 'z'),
        position_mm: posM ? Math.max(-180, Math.min(180, Number(posM[1]))) : 52,
      };
      interaction_mode = 'explode_cutaway';
      actions.push(overlays.cutaway_enabled
        ? `开启 ${overlays.cutaway_plane.axis.toUpperCase()} 轴 ${overlays.cutaway_plane.position_mm} mm 实时截面剖视`
        : '关闭截面剖视');
    }

    const expPct = lower.match(/爆炸.*?(\d{1,3})\s*%|explode.*?(\d{1,3})/);
    if (/爆炸|全拆解|展开整机|explode/.test(lower)) {
      if (/收回|合拢|关闭/.test(lower)) exploded = 0;
      else if (expPct) exploded = Math.max(0, Math.min(1, Number(expPct[1] || expPct[2]) / 100));
      else exploded = 0.85;
      interaction_mode = 'explode_cutaway';
      camera_preset = 'exploded';
      actions.push(`整机多级爆炸系数设为 ${Math.round(exploded * 100)}%`);
    }
  }

  if (actions.length === 0) {
    actions.push(`已解析指令 "${text}"（保持当前双向状态，可尝试：拆开左侧蜂窝板并拉出 GPU 模组 / 切换到满载 1000W 拷机热力场视图 / 模拟 N-1 单扇故障冗余工况 / 开启骨架线架与防下垂 FEA 应力云图 / 播放 19 步整机分步装配动画）`);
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
      duration_sec: 0.72,
      interpolation: 'min_jerk',
      joint_targets: joints,
      actuator_targets: actuators,
      overlay_targets: overlays,
      exploded_ratio: exploded,
      interaction_mode,
      active_module,
      selected_part_id,
      camera_preset,
      assembly_action,
      mfg_action,
      sim_transient_action,
    },
    summary: actions.join('；'),
  };
}
