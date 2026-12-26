/**
 * Pure-Frontend Semantic Intent + Numeric & Relative-Delta Parameter Parser -> Cantus ControlSignal.
 * Supports:
 *   - Unified Tab routing ('control' | 'parametric' | 'sim' | 'mfg')
 *   - Relative post-drag incremental commands ("把上壳再抬高 10 毫米", "再展开 20%", "把铝底座再降低 5 毫米")
 *   - Parametric CAD commands ("把散热翅片调高到 6 毫米", "把外壳壁厚调到 2.8 毫米")
 *   - Multi-physics thermal / SI-EMI / structural sweeps, clipping plane, Avatar skeleton, scan & flash.
 */
let cmdSeq = 0;

function nearestOf(val, choices) {
  let best = choices[0], bestD = Infinity;
  for (const c of choices) {
    const d = Math.abs(c - val);
    if (d < bestD) { bestD = d; best = c; }
  }
  return best;
}

const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

export function compileNaturalLanguage(rawText, currentState) {
  const text = String(rawText || '').trim();
  const low = text.toLowerCase();
  cmdSeq += 1;
  const commandId = `cmd_${String(cmdSeq).padStart(4, '0')}`;
  const joints = { ...(currentState?.active_pose_joints || {}) };
  const curExplode = Number(currentState?.exploded_ratio ?? 0);
  const curStackup = Number(currentState?.stackup_explode ?? 0);
  const curParam = { ...(currentState?.parametric_params || {}) };

  const signal = {
    command_id: commandId,
    source: 'agent_chat',
    natural_language: text,
    target_scope: 'whole_body',
    mode: 'pose',
    priority_constraints: {
      respect_joint_limits: true,
      avoid_self_collision: true,
    },
    payload: {
      duration_sec: 0.65,
      interpolation: 'min_jerk',
      tab: null,
      joint_targets: {},
      parametric_ops: null,
      scene_ops: {},
      clip_ops: null,
      avatar_ops: null,
      sim_ops: null,
      mfg_ops: null,
      sequence: [],
    },
  };

  // 0. Reset / Default
  if (
    ((text.includes('复位') && !text.includes('复位键')) ||
      text.includes('重置') || text.includes('恢复默认') ||
      low === 'reset' || low.includes('reset all'))
  ) {
    signal.mode = 'pose';
    signal.payload.sequence = ['reset_all'];
    return signal;
  }

  // 1. G19 & Claim Audit Modal
  if (low.includes('g19') || text.includes('基线参数') || text.includes('主张审计') || text.includes('防作弊')) {
    signal.mode = 'scene_transform';
    signal.payload.tab = 'sim';
    signal.payload.scene_ops = { open_g19_modal: true };
    return signal;
  }

  // 2. Scan Assembly + Flash Readback
  if (
    (text.includes('扫描') || text.includes('贴片') || low.includes('scan')) &&
    (text.includes('烧录') || text.includes('固件') || text.includes('串口') || low.includes('flash'))
  ) {
    signal.mode = 'trajectory';
    signal.payload.tab = 'control';
    signal.payload.duration_sec = 7.5;
    signal.payload.sequence = ['scan_assembly', 'flash_and_readback'];
    signal.payload.scene_ops = { camera_preset: 'whole' };
    signal.payload.sim_ops = { field: 'none' };
    return signal;
  }
  if (text.includes('扫描') || text.includes('贴片') || low.includes('scan_assembly')) {
    signal.mode = 'trajectory';
    signal.payload.tab = 'control';
    signal.payload.sequence = ['scan_assembly'];
    signal.payload.scene_ops = { camera_preset: 'whole' };
    return signal;
  }
  if (text.includes('烧录') || text.includes('回读') || low.includes('flash')) {
    signal.mode = 'trajectory';
    signal.payload.tab = 'control';
    signal.payload.sequence = ['flash_and_readback'];
    signal.payload.joint_targets = { USBC_CABLE_PLUG: 0.0 };
    return signal;
  }

  // 3. Clipping Section Plane ("沿 X 轴剖切一半", "沿 Z 轴剖切 30%", "关闭剖切")
  if (text.includes('剖切') || text.includes('截面') || low.includes('clip') || low.includes('section')) {
    signal.mode = 'scene_transform';
    if (text.includes('关') || text.includes('取消') || low.includes('off')) {
      signal.payload.clip_ops = { axis: 'off', norm_pos: 0 };
      return signal;
    }
    const axis = low.includes('x') ? 'x' : (low.includes('y') ? 'y' : (low.includes('z') ? 'z' : 'x'));
    let normPos = 0.0;
    const pctMatch = text.match(/([-+]?\d+(?:\.\d+)?)\s*%/);
    if (pctMatch) {
      normPos = clamp((parseFloat(pctMatch[1]) - 50) / 50, -1, 1);
    } else if (text.includes('一半') || text.includes('中') || low.includes('half')) {
      normPos = 0.0;
    }
    signal.payload.clip_ops = { axis, norm_pos: normPos };
    signal.payload.scene_ops = { camera_preset: 'whole' };
    return signal;
  }

  // 4. Parametric CAD Dimension Commands ("把散热翅片调高到 6 毫米", "把外壳壁厚调到 2.8 mm", "线宽调到 0.20 mm")
  if (
    text.includes('壁厚') || text.includes('翅片') || text.includes('散热鳍') ||
    text.includes('铜厚') || text.includes('线宽') || text.includes('卡扣间隙') ||
    low.includes('enc_wall') || low.includes('hs_fin_h') || low.includes('w_usb') || low.includes('cu_oz')
  ) {
    signal.mode = 'parametric';
    signal.payload.tab = 'parametric';
    const numMatch = text.match(/(\d+(?:\.\d+)?)/);
    const num = numMatch ? parseFloat(numMatch[1]) : null;
    const isRel = text.includes('再') || text.includes('加') || text.includes('增') || text.includes('减');
    const isDec = text.includes('减') || text.includes('降') || text.includes('薄') || text.includes('窄');
    const ops = {};
    if (text.includes('壁厚') || low.includes('enc_wall')) {
      const base = curParam.ENC_WALL ?? 2.2;
      ops.ENC_WALL = num !== null ? clamp(isRel ? base + (isDec ? -num : num) : num, 1.4, 3.4) : 2.8;
    }
    if (text.includes('翅片') || text.includes('散热鳍') || low.includes('hs_fin_h')) {
      const base = curParam.HS_FIN_H ?? 4.0;
      ops.HS_FIN_H = num !== null ? clamp(isRel ? base + (isDec ? -num : num) : num, 2.0, 8.0) : 6.0;
    }
    if (text.includes('卡扣间隙') || low.includes('snap')) {
      ops.SNAP_CLEARANCE = num !== null ? clamp(num, 0.15, 0.45) : 0.30;
    }
    if (text.includes('线宽') || low.includes('w_usb')) {
      ops.W_USB_MM = num !== null ? clamp(num, 0.16, 0.30) : 0.235;
    }
    if (text.includes('铜厚') || low.includes('cu_oz')) {
      ops.CU_OZ = num !== null ? nearestOf(num, [0.5, 1.0, 1.5, 2.0]) : 2.0;
    }
    signal.payload.parametric_ops = ops;
    return signal;
  }

  // 5. Avatar Kinematic Skeleton & Collision Proxies
  if (text.includes('骨架') || text.includes('火柴人') || text.includes('碰撞代理') || low.includes('avatar') || low.includes('skeleton') || low.includes('proxy')) {
    signal.mode = 'scene_transform';
    signal.payload.tab = 'control';
    const hide = text.includes('关闭') || text.includes('隐藏') || low.includes('hide') || low.includes('off');
    const ops = {};
    if (text.includes('电源')) ops.power = !hide;
    if (text.includes('差分') || text.includes('信号')) ops.signal = !hide;
    if (text.includes('碰撞') || text.includes('代理') || low.includes('proxy')) ops.proxies = !hide;
    if (text.includes('骨架') || text.includes('火柴人') || low.includes('avatar') || low.includes('skeleton')) ops.skeleton = !hide;
    if (Object.keys(ops).length === 0) { ops.skeleton = !hide; }
    signal.payload.avatar_ops = ops;
    return signal;
  }

  // 6. Thermal Simulation with numeric power / ambient / cooling
  const powerMatch = text.match(/(\d+(?:\.\d+)?)\s*(?:w|瓦)/i);
  const ambMatch = text.match(/(\d+(?:\.\d+)?)\s*(?:°c|℃|度)/i);
  if (
    text.includes('热') || text.includes('功耗') || text.includes('拷机') ||
    text.includes('结温') || text.includes('过热') || text.includes('密封外壳') ||
    low.includes('thermal') || (powerMatch && (text.includes('调') || text.includes('告警') || text.includes('看')))
  ) {
    signal.mode = 'scene_transform';
    signal.payload.tab = 'sim';
    const simOps = { field: 'thermal' };
    if (powerMatch) simOps.power_w = nearestOf(parseFloat(powerMatch[1]), [2.5, 4.5, 6.5, 8.0]);
    if (ambMatch) simOps.t_amb_c = nearestOf(parseFloat(ambMatch[1]), [25, 35, 45]);
    if (text.includes('密封') || text.includes('封闭')) simOps.cooling = 'sealed_enclosure';
    else if (text.includes('裸板')) simOps.cooling = 'bare_pcb';
    else if (text.includes('铝') || text.includes('百叶') || text.includes('过孔')) simOps.cooling = 'louvered_vias_al6061';
    if (text.includes('回放') || text.includes('瞬态') || text.includes('升温')) simOps.play = true;

    signal.payload.sim_ops = simOps;
    signal.payload.joint_targets = { ENCLOSURE_TOP: Math.max(joints.ENCLOSURE_TOP ?? 40, 38) };
    signal.payload.scene_ops = { stackup_explode: 0, exploded_ratio: 0, camera_preset: 'thermal' };
    return signal;
  }

  // 7. Structural Fatigue Simulation with numeric force
  const forceMatch = text.match(/(\d+(?:\.\d+)?)\s*(?:n|牛)/i);
  if (
    text.includes('弯折') || text.includes('载荷') || text.includes('疲劳') ||
    text.includes('应力') || text.includes('挠度') || text.includes('结构') ||
    low.includes('structural') || low.includes('fatigue') || forceMatch
  ) {
    signal.mode = 'scene_transform';
    signal.payload.tab = 'sim';
    const simOps = { field: 'structural' };
    if (forceMatch) simOps.load_n = nearestOf(parseFloat(forceMatch[1]), [5, 15, 25, 35, 45]);
    if (text.includes('悬空') || text.includes('裸板')) simOps.support = 'bare_pcb_unsupported';
    else if (text.includes('支撑') || text.includes('凸台') || text.includes('肋')) simOps.support = 'al6061_petg_rib_supported';
    signal.payload.sim_ops = simOps;
    signal.payload.joint_targets = { ENCLOSURE_TOP: Math.max(joints.ENCLOSURE_TOP ?? 40, 38), USBC_CABLE_PLUG: 0 };
    signal.payload.scene_ops = { stackup_explode: 0, exploded_ratio: 0, camera_preset: 'usbc' };
    return signal;
  }

  // 8. Manufacturing Views: CNC, Slice, Assembly, BOM
  if (low.includes('cnc') || text.includes('刀路') || text.includes('切削') || text.includes('铣削')) {
    signal.mode = 'scene_transform';
    signal.payload.tab = 'mfg';
    if (text.includes('切片') || low.includes('slice')) {
      signal.payload.sequence = ['demo_cnc_and_slice'];
    } else {
      signal.payload.mfg_ops = { view: 'cnc', play: true };
    }
    return signal;
  }
  if (text.includes('切片') || text.includes('打印') || text.includes('层纹') || low.includes('slice') || low.includes('gcode')) {
    signal.mode = 'scene_transform';
    signal.payload.tab = 'mfg';
    const part = text.includes('上壳') ? 'enclosure_top' : 'enclosure_bottom';
    signal.payload.mfg_ops = { view: 'slice', part, play: true };
    return signal;
  }
  if (text.includes('分步装配') || (text.includes('装配') && text.includes('动画'))) {
    signal.mode = 'trajectory';
    signal.payload.tab = 'mfg';
    signal.payload.mfg_ops = { view: 'assembly', play: true };
    return signal;
  }
  if (low.includes('bom') || text.includes('物料清单') || text.includes('质量拆分')) {
    signal.mode = 'scene_transform';
    signal.payload.tab = 'mfg';
    signal.payload.mfg_ops = { view: 'bom' };
    return signal;
  }

  // 9. 4-Layer PCB Stackup + Differential Pair (preserves user-dragged USB-C plug!)
  if (
    text.includes('叠层') || text.includes('四层') || text.includes('地平面') ||
    text.includes('差分') || low.includes('stackup')
  ) {
    signal.mode = 'explode';
    const pctMatch = text.match(/(\d+(?:\.\d+)?)\s*%/);
    const isRel = text.includes('再');
    const targetStack = pctMatch
      ? clamp(isRel ? curStackup + parseFloat(pctMatch[1]) / 100 : parseFloat(pctMatch[1]) / 100, 0, 1)
      : 1.0;
    signal.payload.joint_targets = {
      ENCLOSURE_TOP: 40.0,
      ENCLOSURE_BOTTOM: -32.0,
      AL6061_HEATSINK_BASEPLATE: -42.0,
    };
    signal.payload.avatar_ops = { signal: true, power: true };
    signal.payload.sim_ops = { field: 'none' };
    signal.payload.scene_ops = {
      stackup_explode: targetStack,
      exploded_ratio: 0.0,
      camera_preset: 'stackup',
      interaction_mode: 'explode',
    };
    return signal;
  }

  // 10. RF Shield & SI/EMI
  if (text.includes('屏蔽罩') || low.includes('emi') || low.includes('s11') || text.includes('阻抗') || low.includes('shield')) {
    signal.mode = 'pose';
    signal.payload.tab = 'sim';
    const mmMatch = text.match(/([-+]?\d+(?:\.\d+)?)\s*(?:mm|毫米)/i);
    const isRel = text.includes('再');
    const closeIt = text.includes('合上') || text.includes('盖上') || text.includes('装回') || text.includes('降') || low.includes('close');
    let liftVal;
    if (mmMatch) {
      const d = Math.abs(parseFloat(mmMatch[1]));
      liftVal = isRel
        ? clamp((joints.RF_SHIELD_CAN ?? 0) + (closeIt ? -d : d), 0, 26)
        : clamp(d, 0, 26);
    } else {
      liftVal = closeIt ? 0.0 : 26.0;
    }
    const trace = text.includes('未调优') ? 'untuned' : 'fem_tuned';
    signal.payload.joint_targets = {
      ENCLOSURE_TOP: Math.max(joints.ENCLOSURE_TOP ?? 40, 38),
      RF_SHIELD_CAN: liftVal,
    };
    signal.payload.sim_ops = { field: 'si_emi', lift_mm: liftVal, trace_mode: trace };
    signal.payload.scene_ops = { stackup_explode: 0, exploded_ratio: 0, camera_preset: 'rf_emi' };
    return signal;
  }

  // 11. Relative or Absolute Explode Percentage ("展开爆炸 40%", "再展开 20%", "收拢爆炸 15%")
  const explodePctMatch = text.match(/(\d+(?:\.\d+)?)\s*%/);
  if (
    text.includes('爆炸') || text.includes('拆解') || low.includes('explode') ||
    (explodePctMatch && (text.includes('展开') || text.includes('收拢') || text.includes('再')))
  ) {
    signal.mode = 'explode';
    const isRel = text.includes('再') || text.includes('增加') || text.includes('收拢') || text.includes('减少');
    const shrink = text.includes('收拢') || text.includes('减少') || text.includes('收回');
    let ratio = 1.0;
    if (explodePctMatch) {
      const p = parseFloat(explodePctMatch[1]) / 100;
      ratio = isRel ? clamp(curExplode + (shrink ? -p : p), 0, 1) : clamp(p, 0, 1);
    } else if (shrink) {
      ratio = 0.0;
    }
    signal.payload.scene_ops = {
      stackup_explode: 0.0,
      exploded_ratio: ratio,
      camera_preset: ratio >= 0.35 ? 'exploded' : 'whole',
      interaction_mode: 'explode',
    };
    if (ratio >= 0.85 && !isRel) {
      signal.payload.joint_targets = {
        ENCLOSURE_TOP: 40.0,
        ENCLOSURE_BOTTOM: -32.0,
        AL6061_HEATSINK_BASEPLATE: -46.0,
        USBC_CABLE_PLUG: 28.0,
        RF_SHIELD_CAN: 26.0,
        JUMPER_CAP_1: 22.0,
        JUMPER_CAP_2: 22.0,
      };
    }
    return signal;
  }

  // 12. Direct Numeric & Relative Joint Positioning ("把上壳再抬高 10 毫米", "把铝底座降下 15 mm", "拔出插头 14 mm")
  const mmMatch = text.match(/([-+]?\d+(?:\.\d+)?)\s*(?:mm|毫米)/i);
  if (mmMatch) {
    const rawVal = parseFloat(mmMatch[1]);
    const mag = Math.abs(rawVal);
    const isRel = text.includes('再') || text.includes('继续') || text.includes('增加') || text.includes('减少');
    const down = text.includes('降') || text.includes('下') || text.includes('收') || text.includes('插回') || text.includes('压');
    signal.mode = 'pose';
    if (text.includes('铝') || text.includes('底座') || text.includes('散热')) {
      const cur = joints.AL6061_HEATSINK_BASEPLATE ?? -38;
      const target = isRel ? cur + (down ? -mag : mag) : -mag;
      signal.payload.joint_targets.AL6061_HEATSINK_BASEPLATE = clamp(target, -50, 0);
    } else if (text.includes('底壳')) {
      const cur = joints.ENCLOSURE_BOTTOM ?? -26;
      const target = isRel ? cur + (down ? -mag : mag) : -mag;
      signal.payload.joint_targets.ENCLOSURE_BOTTOM = clamp(target, -35, 0);
    } else if (text.includes('插头') || low.includes('usb') || low.includes('type-c')) {
      const cur = joints.USBC_CABLE_PLUG ?? 0;
      const target = isRel ? cur + (down ? -mag : mag) : mag;
      signal.payload.joint_targets.USBC_CABLE_PLUG = clamp(target, 0, 28);
    } else if (text.includes('跳线')) {
      const cur1 = joints.JUMPER_CAP_1 ?? 0;
      const target = clamp(isRel ? cur1 + (down ? -mag : mag) : mag, 0, 22);
      signal.payload.joint_targets.JUMPER_CAP_1 = target;
      signal.payload.joint_targets.JUMPER_CAP_2 = target;
    } else {
      const cur = joints.ENCLOSURE_TOP ?? 40;
      const target = isRel ? cur + (down ? -mag : mag) : mag;
      signal.payload.joint_targets.ENCLOSURE_TOP = clamp(target, 0, 40);
    }
    return signal;
  }

  // 13. Close / Open Enclosure + Al6061 Baseplate
  if (
    (text.includes('扣上') || text.includes('扣合') || text.includes('合上') || text.includes('安装') || low.includes('close')) &&
    (text.includes('外壳') || text.includes('防尘') || text.includes('上壳') || text.includes('底座') || low.includes('enclosure'))
  ) {
    signal.mode = 'pose';
    signal.payload.joint_targets = {
      ENCLOSURE_TOP: 0.0,
      ENCLOSURE_BOTTOM: 0.0,
      AL6061_HEATSINK_BASEPLATE: 0.0,
      USBC_CABLE_PLUG: 0.0,
      RF_SHIELD_CAN: 0.0,
      JUMPER_CAP_1: 0.0,
      JUMPER_CAP_2: 0.0,
    };
    signal.payload.sim_ops = { field: 'none' };
    signal.payload.scene_ops = {
      stackup_explode: 0.0,
      exploded_ratio: 0.0,
      enclosure_xray: true,
      camera_preset: 'enclosure_cutout',
    };
    return signal;
  }

  if (
    (text.includes('打开') || text.includes('展开') || text.includes('掀开') || low.includes('open')) &&
    (text.includes('外壳') || text.includes('上壳') || low.includes('enclosure'))
  ) {
    signal.mode = 'pose';
    signal.payload.joint_targets = {
      ENCLOSURE_TOP: 40.0,
      ENCLOSURE_BOTTOM: -26.0,
      AL6061_HEATSINK_BASEPLATE: -38.0,
    };
    return signal;
  }

  // 14. USB-C Plug / Jumpers / Hardware Switches / Power Tree
  if (text.includes('type-c') || low.includes('usb') || text.includes('插头')) {
    const unplug = text.includes('拔') || low.includes('unplug') || low.includes('pull');
    signal.payload.joint_targets = { USBC_CABLE_PLUG: unplug ? 28.0 : 0.0 };
    signal.payload.scene_ops = { camera_preset: 'usbc' };
    return signal;
  }
  if (text.includes('跳线') || low.includes('jumper')) {
    const pull = text.includes('拔') || text.includes('抬') || low.includes('pull');
    signal.payload.joint_targets = { JUMPER_CAP_1: pull ? 22.0 : 0.0, JUMPER_CAP_2: pull ? 22.0 : 0.0 };
    return signal;
  }
  if (text.includes('复位键') || (text.includes('按') && low.includes('run'))) { signal.payload.sequence = ['press:RUN']; return signal; }
  if (low.includes('gp20')) { signal.payload.sequence = ['press:KEY_GP20']; return signal; }
  if (low.includes('gp21')) { signal.payload.sequence = ['press:KEY_GP21']; return signal; }
  if (low.includes('gp22')) { signal.payload.sequence = ['press:KEY_GP22']; return signal; }
  if (text.includes('静音') || low.includes('mute')) { signal.payload.sequence = ['press:SW_MUTE']; return signal; }

  if (text.includes('电源') || low.includes('power')) {
    signal.payload.tab = 'control';
    signal.payload.avatar_ops = { power: true };
    signal.payload.scene_ops = { camera_preset: 'power' };
    return signal;
  }

  signal.mode = 'scene_transform';
  signal.payload.scene_ops = { camera_preset: 'whole' };
  return signal;
}
