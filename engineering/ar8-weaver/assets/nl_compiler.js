// AR-8 Weaver Natural Language -> ControlSignal JSON Compiler (Cantus Engineering v2.0)
// Supports broad Chinese & English intent parsing across ALL 7 workbench capabilities:
//   - Canonical 6 maneuvers + chelicerae macro
//   - Relative joint/angle/mm follow-ups (both named legs L1..R4 AND generic "再把腿抬高 10 度" / "再展开 20%")
//   - Explode, Clipping Section Plane (X/Y/Z), Skeleton Avatar
//   - Online Parametric 3D CAD adjustments (wall thickness, rib thickness, span, femur/tibia length)
//   - Multiphysics Sim scenarios (full load / 20° slope / 25 mm steps / FEA / stress / buckling)
//   - Manufacturing (step-by-step assembly, FDM slicer layers, 3-axis CNC CAM)
//   - Reset / restore default stance

const LEG_ALIASES = [
  ['L1', /(?:l1|左前脚|左前腿|左前步足|左一|左1|front\s*left|left\s*front)/i],
  ['L2', /(?:l2|左中前脚|左中前腿|左二|左2|mid[\s-]*front\s*left|left\s*2)/i],
  ['L3', /(?:l3|左中后脚|左中后腿|左三|左3|mid[\s-]*rear\s*left|left\s*3)/i],
  ['L4', /(?:l4|左后脚|左后腿|左后步足|左四|左4|rear\s*left|left\s*rear)/i],
  ['R1', /(?:r1|右前脚|右前腿|右前步足|右一|右1|front\s*right|right\s*front)/i],
  ['R2', /(?:r2|右中前脚|右中前腿|右二|右2|mid[\s-]*front\s*right|right\s*2)/i],
  ['R3', /(?:r3|右中后脚|右中后腿|右三|右3|mid[\s-]*rear\s*right|right\s*3)/i],
  ['R4', /(?:r4|右后脚|右后腿|右后步足|右四|右4|rear\s*right|right\s*rear)/i],
];

function parseDistanceMm(text, defaultMm = 20) {
  const m = text.match(/([+-]?\d+(?:\.\d+)?)\s*(厘米|公分|cm|毫米|mm|米|m\b)/i);
  if (!m) return null;
  const val = parseFloat(m[1]);
  const unit = m[2].toLowerCase();
  if (unit === '厘米' || unit === '公分' || unit === 'cm') return val * 10;
  if (unit === '毫米' || unit === 'mm') return val;
  if (unit === '米' || unit === 'm') return val * 1000;
  return defaultMm;
}

function parseAngleDeg(text, defaultDeg = null) {
  const m = text.match(/([+-]?\d+(?:\.\d+)?)\s*(度|deg|°)/i);
  return m ? parseFloat(m[1]) : defaultDeg;
}

function parsePercent(text) {
  const m = text.match(/([+-]?\d+(?:\.\d+)?)\s*%/);
  return m ? parseFloat(m[1]) : null;
}

function detectLegCode(text) {
  for (const [code, rx] of LEG_ALIASES) {
    if (rx.test(text)) return code;
  }
  return null;
}

function detectLegGroup(text, currentLiveState) {
  const exact = detectLegCode(text);
  if (exact) return [exact];
  if (/(前两对|前四腿|前4腿|front\s*four)/i.test(text)) return ['L1', 'R1', 'L2', 'R2'];
  if (/(后两对|后四腿|后4腿|rear\s*four)/i.test(text)) return ['L3', 'R3', 'L4', 'R4'];
  if (/(前腿|前足|前脚|front\s*leg)/i.test(text)) return ['L1', 'R1'];
  if (/(后腿|后足|后脚|rear\s*leg)/i.test(text)) return ['L4', 'R4'];
  if (/(左侧|左边|left\s*leg)/i.test(text)) return ['L1', 'L2', 'L3', 'L4'];
  if (/(右侧|右边|right\s*leg)/i.test(text)) return ['R1', 'R2', 'R3', 'R4'];
  if (/(所有腿|全部腿|八足|八条腿|8条腿|all\s*legs)/i.test(text)) return ['L1', 'L2', 'L3', 'L4', 'R1', 'R2', 'R3', 'R4'];
  const sel = currentLiveState?.selected_part_id;
  if (sel && /^[LR][1-4]$/.test(sel)) return [sel];
  return ['L1', 'R1'];
}

export const QUICK_NL_PRESETS = Object.freeze([
  { label: '交替四足爬行', text: '采用交替四足步态向前爬行', tag: 'GAIT' },
  { label: '紧凑防御团状', text: '收缩成紧凑防御团状', tag: 'POSE' },
  { label: '前足+螯牙警示', text: '抬起前两对步足并展开螯牙警示', tag: 'THREAT' },
  { label: '横向蟹行避障', text: '横向蟹行避障', tag: 'CRAB' },
  { label: '抬高跨过障碍', text: '抬高机身跨过前方障碍', tag: 'STEP' },
  { label: '拆背甲看电控', text: '拆开腹部背甲查看电池与主控', tag: 'BAY' },
  { label: '螯牙无遮挡特写', text: '观察螯牙展开', tag: 'MACRO' },
  { label: '腿再抬高 10°', text: '在当前姿态基础上再把腿抬高 10 度', tag: 'REL' },
]);

export const DOCK_QUICK_CHIPS = Object.freeze([
  { label: '展开爆炸 40%', text: '展开爆炸 40%' },
  { label: '满载仿真', text: '满载仿真' },
  { label: '恢复默认', text: '恢复默认' },
]);

/**
 * Compile natural language command into a deterministic ControlSignal JSON.
 * @param {string} rawText
 * @param {object|null} currentLiveState
 */
export function compileNaturalLanguage(rawText, currentLiveState = null) {
  const text = String(rawText || '').trim();
  if (!text) {
    return {
      ok: false,
      error: '空指令，请输入中文或英文自然语言控制指令',
      command: null,
    };
  }

  const base = {
    schema: 'cantus.control_signal/v2',
    source_text: text,
    timestamp_iso: new Date().toISOString(),
    profile: 'min_jerk',
  };

  // --- 1. Explicit Reset / Restore Default (checked early unless qualified like "恢复默认尺寸") ---
  if (/(恢复默认尺寸|重置尺寸|参数重置|reset\s*param)/i.test(text)) {
    return {
      ok: true,
      command: {
        ...base,
        intent: 'reset_parametric_cad',
        summary: '已恢复 OpenCASCADE 参数化基准尺寸（跨距 420 mm，壁厚 2.4 mm，纵筋 2.0 mm）',
      },
    };
  }
  if (/^(?:请|帮我)?(?:恢复默认|恢复初始|回到默认|回到初始|恢复站立|重置|复位|归零|复原|停止|回正|默认姿态|reset|stand|idle|stop|restore\s*default)[!！。.\s]*$/i.test(text) ||
      /(恢复默认|回到默认|回到初始|恢复站立|全部重置|一键复位|全部复位|归零姿态)/i.test(text)) {
    return {
      ok: true,
      command: {
        ...base,
        intent: 'reset_stance',
        gait_mode: 'static',
        exploded_ratio: 0,
        abdomen_bay_open: 0,
        chelicerae_deploy: 0,
        optics_extend: 0,
        duration_s: 0.45,
        summary: '复位至标准站立基准姿态（24-DoF 归零，机身 106.1 mm，8 足全支撑）',
      },
    };
  }

  // --- 2. Online Parametric 3D CAD Dimensions via NL ---
  if (/(壁厚|纵筋|加强筋|跨距|展宽|股节长|胫节长|参数化|wall\s*thick|rib\s*thick|span\s*mm|femur\s*len|tibia\s*len)/i.test(text)) {
    const patch = {};
    const numMm = parseDistanceMm(text, null);
    const bareNum = text.match(/(\d+(?:\.\d+)?)/);
    const val = numMm != null ? numMm : (bareNum ? parseFloat(bareNum[1]) : null);

    if (/(壁厚|wall)/i.test(text)) {
      patch.wall_mm = val != null ? val : (/(加厚|增加|放大|提高)/i.test(text) ? 3.0 : 1.4);
    }
    if (/(纵筋|加强筋|rib)/i.test(text)) {
      patch.rib_mm = /(去掉|取消|无纵筋|移除|0)/i.test(text) ? 0.0 : (val != null ? val : 2.6);
    }
    if (/(跨距|展宽|span)/i.test(text)) {
      patch.span_mm = val != null ? val : (/(加宽|扩大|放大)/i.test(text) ? 460 : 380);
    }
    if (/(股节|femur)/i.test(text)) {
      patch.femur_mm = val != null ? val : 108;
    }
    if (/(胫节|tibia)/i.test(text)) {
      patch.tibia_mm = val != null ? val : 148;
    }
    if (Object.keys(patch).length > 0) {
      return {
        ok: true,
        command: {
          ...base,
          intent: 'set_parametric_cad',
          params: patch,
          summary: `在线更新参数化 3D 模型几何（${Object.entries(patch).map(([k, v]) => `${k}=${v}mm`).join('，')}），实时重算质量与安全系数`,
        },
      };
    }
  }

  // --- 3. Clipping Section Plane (broad match: 开启剖切 / 剖切 / 剖视 / 截面 / section) ---
  if (/(剖切|剖视|截面|切面|clip\s*plane|section\s*plane|cross\s*section)/i.test(text)) {
    const off = /(关闭|隐藏|取消|退出|close|off|hide)/i.test(text);
    let axis = currentLiveState?.clip_plane?.axis || 'x';
    if (/(y\s*轴|水平剖|纵切y|axis\s*y|\by\b)/i.test(text)) axis = 'y';
    else if (/(z\s*轴|前后剖|axis\s*z|\bz\b)/i.test(text)) axis = 'z';
    else if (/(x\s*轴|左右剖|axis\s*x|\bx\b)/i.test(text)) axis = 'x';
    const pct = parsePercent(text);
    const value = pct != null ? Math.max(-100, Math.min(100, Math.round(pct))) : (off ? 0 : 12);
    return {
      ok: true,
      command: {
        ...base,
        intent: 'set_clip_plane',
        enabled: !off,
        axis,
        value,
        summary: off
          ? '关闭三维实时剖切面，恢复完整实体显示'
          : `开启 ${axis.toUpperCase()} 轴三维实时剖切面（偏移 ${value >= 0 ? '+' : ''}${value}%），实时剖视内部壳体与电控舱`,
      },
    };
  }

  // --- 4. Explode View (supports BOTH relative "再展开 20%" AND absolute "展开爆炸 40%" / "爆炸拆解") ---
  if (/(爆炸|拆解|分解装配|再展开|再拆开|展开\s*\d+\s*%|合拢|explode|disassemble|reassemble)/i.test(text) &&
      !/(腹部|背甲|螯牙|电池|主控)/.test(text)) {
    const off = /(关闭|取消|合拢|复原|组装|收拢|reassemble|close|off)/i.test(text);
    const pct = parsePercent(text);
    const isRelative = /(再|增加|多|继续|further|more|\+)/i.test(text) && !off;
    const curRatio = Number(currentLiveState?.exploded_ratio ?? 0);
    let ratio;
    if (off) {
      ratio = 0;
    } else if (isRelative) {
      const delta = (pct != null ? pct : 20) / 100;
      ratio = Math.min(1, Math.max(0, +(curRatio + delta).toFixed(3)));
    } else {
      ratio = pct != null ? Math.min(1, Math.max(0, pct / 100)) : 0.75;
    }
    return {
      ok: true,
      command: {
        ...base,
        intent: 'set_explode',
        exploded_ratio: ratio,
        duration_s: 0.48,
        summary: ratio > 0
          ? `${isRelative ? '基于当前状态相对' : ''}调整部件爆炸拆解至 ${Math.round(ratio * 100)}%`
          : '合拢全部零部件恢复完整装配状态',
      },
    };
  }

  // --- 5. Multiphysics Simulation Scenarios & Payload (supports "满载仿真", "开始仿真", "20度斜坡仿真", "超载测试") ---
  if (/(仿真|工况|满载|超载|斜坡爬|爬坡|阶梯越障|多物理场|mc-?0[123]|slope\s*sim|stair\s*sim|step\s*sim|run\s*sim|full\s*load)/i.test(text)) {
    const pauseReq = /(暂停|停止|pause|stop)/i.test(text);
    if (pauseReq) {
      return {
        ok: true,
        command: {
          ...base,
          intent: 'pause_sim',
          summary: '暂停多物理场动态仿真回放',
        },
      };
    }
    let scenario = 'mc01_flat';
    let slopeDeg = 0;
    let payloadG = 400;
    if (/(斜坡|爬坡|mc-?02|slope|ramp)/i.test(text)) {
      scenario = 'mc02_slope20';
      slopeDeg = parseAngleDeg(text, 20);
    } else if (/(阶梯|台阶|mc-?03|step|stair)/i.test(text)) {
      scenario = 'mc03_steps25';
    } else if (/(冲击|fea|应力|屈曲|impact)/i.test(text)) {
      scenario = 'fea_impact';
    }
    const payloadMatch = text.match(/(\d+(?:\.\d+)?)\s*(g|克|kg|千克)/i);
    if (payloadMatch) {
      let gVal = parseFloat(payloadMatch[1]);
      if (/kg|千克/i.test(payloadMatch[2])) gVal *= 1000;
      payloadG = Math.max(0, Math.min(600, Math.round(gVal)));
    } else if (/(超载|overload|极限)/i.test(text)) {
      payloadG = 600;
    } else if (/(空载|零载|no\s*load)/i.test(text)) {
      payloadG = 0;
    }
    return {
      ok: true,
      command: {
        ...base,
        intent: 'run_sim_scenario',
        scenario,
        slope_deg: slopeDeg,
        payload_g: payloadG,
        auto_play: true,
        show_stress: /(满载|超载|应力|冲击|fea)/i.test(text),
        summary: scenario === 'mc02_slope20'
          ? `启动多物理场仿真 · MC-02 ${slopeDeg}° 斜坡攀爬（载荷 ${payloadG} g）`
          : scenario === 'mc03_steps25'
            ? `启动多物理场仿真 · MC-03 25 mm 连续阶梯越障（载荷 ${payloadG} g）`
            : scenario === 'fea_impact'
              ? `切换至 FEA 单腿冲击应力工况（载荷 ${payloadG} g）并叠加 Von Mises 应力云图`
              : `启动多物理场满载仿真（载荷 ${payloadG} g · MuJoCo 4.2 + CalculiX 应力云图）`,
      },
    };
  }

  // Payload-only adjustment via NL
  if (/(有效载荷|背负载荷|载荷|负载|payload)/i.test(text) && /(\d+)\s*(g|克|kg|千克)/i.test(text)) {
    const m = text.match(/(\d+(?:\.\d+)?)\s*(g|克|kg|千克)/i);
    let grams = parseFloat(m[1]);
    if (/kg|千克/i.test(m[2])) grams *= 1000;
    grams = Math.max(0, Math.min(600, Math.round(grams)));
    return {
      ok: true,
      command: {
        ...base,
        intent: 'set_sim_payload',
        payload_g: grams,
        summary: `设置背负有效载荷至 ${grams} g${grams > 400 ? '（超过 400 g 额定上限，触发过载告警）' : '（额定安全包线内）'}`,
      },
    };
  }

  // --- 6. FEA Stress / Buckling Heatmap Overlay toggle ---
  if (/(屈曲模态|屈曲热图|屈曲云图|buckling\s*mode)/i.test(text)) {
    const off = /(关闭|隐藏|取消|hide|off)/i.test(text);
    return {
      ok: true,
      command: {
        ...base,
        intent: 'toggle_stress_overlay',
        enabled: !off,
        field_mode: 'buckling',
        summary: off ? '关闭屈曲模态热图叠加层' : '开启腿杆 Mode-1 屈曲模态振幅热图叠加层',
      },
    };
  }
  if (/(应力云图|应力分布|云图|有限元|fea|stress\s*map|von\s*mises)/i.test(text)) {
    const off = /(关闭|隐藏|取消|hide|off)/i.test(text);
    return {
      ok: true,
      command: {
        ...base,
        intent: 'toggle_stress_overlay',
        enabled: !off,
        field_mode: 'von_mises',
        summary: off ? '关闭腿杆 FEA 应力云图叠加层' : '开启腿杆 CalculiX FEA Von Mises 应力云图叠加层',
      },
    };
  }

  // --- 7. Skeleton Avatar toggle ---
  if (/(骨架|火柴人|线框|碰撞胶囊|skeleton|avatar)/i.test(text)) {
    const off = /(关闭|隐藏|取消|hide|off)/i.test(text);
    return {
      ok: true,
      command: {
        ...base,
        intent: 'toggle_skeleton',
        enabled: !off,
        summary: off ? '隐藏 24-DoF 通用骨架 Avatar 与碰撞胶囊' : '显示 24-DoF 通用骨架 Avatar 线架与碰撞代理胶囊',
      },
    };
  }

  // --- 8. Manufacturing: Assembly Step-by-Step / FDM Slicer / CNC CAM ---
  if (/(装配动画|装配引导|播放装配|分步装配|装配步骤|第\s*\d+\s*步装配|assembly\s*anim|play\s*assembly)/i.test(text)) {
    const stepMatch = text.match(/(?:第|step\s*)(\d+)/i);
    const stepNum = stepMatch ? Math.max(1, Math.min(10, parseInt(stepMatch[1], 10))) : 1;
    const stop = /(暂停|停止|pause|stop)/i.test(text);
    return {
      ok: true,
      command: {
        ...base,
        intent: 'assembly_playback',
        step: stepNum,
        play: !stop && !stepMatch,
        summary: stop
          ? '暂停 3D 分步装配动画'
          : stepMatch
            ? `跳转至第 ${stepNum} / 10 步三维装配引导`
            : '切换至制造与下载工作台，启动 10 步 3D 装配动画',
      },
    };
  }
  if (/(切片层纹|fdm\s*切片|3d\s*打印切片|切片预览|slicer\s*preview|gcode\s*layer)/i.test(text)) {
    return {
      ok: true,
      command: {
        ...base,
        intent: 'set_mfg_preview',
        mode: 'fdm',
        summary: '切换至 PA12-CF15 PrusaSlicer 256×256 mm 3D 切片层纹预览',
      },
    };
  }
  if (/(cnc\s*刀路|三轴\s*cnc|3\s*轴\s*cnc|加工刀路|cam\s*toolpath|al\s*6061)/i.test(text)) {
    return {
      ok: true,
      command: {
        ...base,
        intent: 'set_mfg_preview',
        mode: 'cnc',
        summary: '切换至 Al 6061-T6 三轴 CNC CAM 真实刀路与主轴仿真视图',
      },
    };
  }

  // --- 9. Canonical 6 Robot Maneuvers + Macro Inspection ---
  if (/(交替四足|四足步态|向前爬行|前进步态|开始行走|开始爬行|步态演示|爬行|走路|tetrapod|crawl\s*forward|walk\s*forward)/i.test(text)) {
    return {
      ok: true,
      command: {
        ...base,
        intent: 'gait_tetrapod_forward',
        gait_mode: 'tetrapod_forward',
        duty_factor: 0.60,
        stride_mm: 58,
        step_lift_mm: 26,
        groups: { A: ['L1', 'R2', 'L3', 'R4'], B: ['R1', 'L2', 'R3', 'L4'] },
        abdomen_bay_open: 0,
        chelicerae_deploy: 0,
        summary: '启动交替四足步态向前爬行（占空比 60%，Group A/B 交替支撑）',
      },
    };
  }

  if (/(防御团状|紧凑防御|收缩成|团缩|防御姿态|收缩|蜷缩|defense\s*curl|compact\s*curl|tuck)/i.test(text)) {
    return {
      ok: true,
      command: {
        ...base,
        intent: 'pose_defense_curl',
        gait_mode: 'static',
        duration_s: 0.55,
        body_target_mm: { x: 0, y: 62, z: 0 },
        body_rot_deg: { pitch: 4, yaw: 0, roll: 0 },
        span_scale: 0.56,
        pedicel_pitch_deg: -6,
        abdomen_bay_open: 0,
        chelicerae_deploy: -0.6,
        optics_extend: 0,
        summary: '收缩至紧凑防御团状（低伏机身 62 mm，八足内收，零自碰撞约束）',
      },
    };
  }

  if (/(前两对步足|抬起前.*步足|螯牙警示|警示姿态|威胁姿态|警戒|threat\s*display|rear\s*up)/i.test(text)) {
    return {
      ok: true,
      command: {
        ...base,
        intent: 'pose_threat_display',
        gait_mode: 'static',
        duration_s: 0.58,
        body_target_mm: { x: 0, y: 118, z: -8 },
        body_rot_deg: { pitch: -14, yaw: 0, roll: 0 },
        reared_legs: ['L1', 'R1', 'L2', 'R2'],
        stance_legs: ['L3', 'R3', 'L4', 'R4'],
        pedicel_pitch_deg: 16,
        abdomen_bay_open: 0,
        chelicerae_deploy: 1.0,
        optics_extend: 1.0,
        summary: '抬起前两对步足 (L1/R1/L2/R2) 警戒并展开螯牙 58° 与 8 眼阵列，后四足展宽稳姿',
      },
    };
  }

  if (/(横向蟹行|蟹行避障|蟹行|横移|侧向移动|crab\s*walk|lateral\s*walk|sidestep)/i.test(text)) {
    return {
      ok: true,
      command: {
        ...base,
        intent: 'gait_crab_lateral',
        gait_mode: 'crab_lateral',
        duty_factor: 0.60,
        stride_mm: 46,
        step_lift_mm: 26,
        direction: 'lateral_x',
        abdomen_bay_open: 0,
        chelicerae_deploy: 0.15,
        summary: '启动横向蟹行避障步态（机身水平，八足沿 +X/-X 协同横移）',
      },
    };
  }

  if (/(抬高机身跨过|跨过.*障碍|越障|跨越障碍|step\s*over|obstacle\s*climb|high\s*clearance)/i.test(text)) {
    return {
      ok: true,
      command: {
        ...base,
        intent: 'gait_step_over',
        gait_mode: 'step_over_obstacle',
        body_elevation_delta_mm: 30,
        obstacle_height_mm: 25,
        step_lift_mm: 44,
        show_obstacle: true,
        abdomen_bay_open: 0,
        summary: '机身抬升 +30 mm（离地 136 mm），高抬腿 44 mm 跨越前方 25 mm 障碍台阶',
      },
    };
  }

  if (/(拆开腹部|打开腹部|打开腹舱|腹部背甲|查看电池|电池与主控|主控板|abdomen\s*bay|open\s*abdomen|inspect\s*battery|mcu)/i.test(text)) {
    return {
      ok: true,
      command: {
        ...base,
        intent: 'inspect_abdomen_bay',
        gait_mode: 'static',
        duration_s: 0.58,
        abdomen_bay_open: 1.0,
        door_angle_deg: 66,
        window_lift_mm: 30.2,
        pedicel_pitch_deg: 10,
        camera_preset: 'abdomen',
        summary: '展开四片腹部背甲 66° 并升起观察窗，定位至 3S LiPo 电池、STM32H7/ESP32-S3 主控与 36T 线轴',
      },
    };
  }

  if (/(螯牙特写|观察螯牙|展开螯牙|检查螯牙|chelicerae|inspect\s*fangs|fang\s*closeup)/i.test(text)) {
    return {
      ok: true,
      command: {
        ...base,
        intent: 'inspect_chelicerae',
        gait_mode: 'static',
        duration_s: 0.50,
        chelicerae_deploy: 1.0,
        optics_extend: 0.85,
        abdomen_bay_open: 0,
        camera_preset: 'chelicerae',
        summary: '展开双螯牙与 8 眼光学阵列并切至 L1/R1 间隙无遮挡特写视角',
      },
    };
  }

  // --- 10. Relative Body Elevation / Pitch / Shift ---
  if (/(机身|躯干|身体|底盘|body|chassis)/i.test(text) &&
      /(抬高|升高|上升|降低|下降|前倾|后仰|左移|右移|前移|后移|旋转|转动|lift|raise|lower|pitch|tilt|turn)/i.test(text)) {
    const dist = parseDistanceMm(text, 20) ?? 20;
    const ang = parseAngleDeg(text, 10) ?? 10;
    let dx = 0, dy = 0, dz = 0, dpitch = 0, dyaw = 0, droll = 0;
    if (/(抬高|升高|上升|lift|raise|up)/i.test(text)) dy += dist;
    if (/(降低|下降|lower|down)/i.test(text)) dy -= dist;
    if (/(前移|向前|forward)/i.test(text)) dz += dist;
    if (/(后移|向后|back)/i.test(text)) dz -= dist;
    if (/(左移|向左)/i.test(text)) dx += dist;
    if (/(右移|向右)/i.test(text)) dx -= dist;
    if (/(前倾|俯)/i.test(text)) dpitch += ang;
    if (/(后仰|仰)/i.test(text)) dpitch -= ang;
    if (/(左转|逆时针)/i.test(text)) dyaw += ang;
    if (/(右转|顺时针)/i.test(text)) dyaw -= ang;
    if (dx === 0 && dy === 0 && dz === 0 && dpitch === 0 && dyaw === 0 && droll === 0) dy = dist;

    return {
      ok: true,
      command: {
        ...base,
        intent: 'relative_body_delta',
        delta_mm: [+dx.toFixed(1), +dy.toFixed(1), +dz.toFixed(1)],
        delta_rot_deg: [+dpitch.toFixed(1), +dyaw.toFixed(1), +droll.toFixed(1)],
        duration_s: 0.45,
        summary: `基于当前机身位姿相对调整 Δpos(${dx}, ${dy}, ${dz}) mm, Δrot(${dpitch}°, ${dyaw}°, ${droll}°)`,
      },
    };
  }

  // --- 11. Relative Leg / Joint Angle OR Foot Distance Delta (works with OR without L1..R4!) ---
  const hasLegCue = detectLegCode(text) || /(腿|足|脚|步足|关节|股节|胫节|基节|leg|foot|joint|limb|当前姿态|再抬|再降|再转)/i.test(text);
  const hasMotionVerb = /(抬高|抬起|上升|向上|上抬|降低|放下|向下|下压|向前|前移|向后|后移|向外|外展|向内|内收|左移|右移|偏转|摆动|弯曲|伸直|旋转|转动|移|lift|raise|lower|move|up|down|forward|back|rotate|bend)/i.test(text);
  if (hasLegCue && hasMotionVerb) {
    const legCodes = detectLegGroup(text, currentLiveState);
    const angDeg = parseAngleDeg(text, null);
    const distMm = parseDistanceMm(text, null);

    // If degrees specified (e.g. "在当前姿态基础上再把腿抬高 10 度"), drive direct relative joint delta!
    if (angDeg != null && distMm == null) {
      let dCoxa = 0, dFemur = 0, dTibia = 0;
      if (/(抬高|抬起|上升|向上|上抬|lift|raise|up)/i.test(text)) dFemur += Math.abs(angDeg);
      else if (/(降低|放下|向下|下压|lower|down)/i.test(text)) dFemur -= Math.abs(angDeg);
      else if (/(向外|外展|伸直|伸展|extend)/i.test(text)) dTibia += Math.abs(angDeg);
      else if (/(向内|内收|弯曲|屈曲|bend)/i.test(text)) dTibia -= Math.abs(angDeg);
      else if (/(向前|前摆|左转|forward)/i.test(text)) dCoxa += Math.abs(angDeg);
      else if (/(向后|后摆|右转|back)/i.test(text)) dCoxa -= Math.abs(angDeg);
      else dFemur += angDeg;

      return {
        ok: true,
        command: {
          ...base,
          intent: 'relative_joint_delta',
          target_legs: legCodes,
          delta_deg: { coxa_yaw: +dCoxa.toFixed(1), femur_pitch: +dFemur.toFixed(1), tibia_pitch: +dTibia.toFixed(1) },
          duration_s: 0.42,
          summary: `基于当前姿态将 ${legCodes.join('/')} 关节相对调整 Δ(基节 ${dCoxa}°, 股节 ${dFemur >= 0 ? '+' : ''}${dFemur}°, 胫节 ${dTibia >= 0 ? '+' : ''}${dTibia}°)`,
        },
      };
    }

    // Distance-based foot IK delta (e.g. "再把左前脚抬高 2 厘米")
    const dist = distMm != null ? distMm : 20;
    const primaryLeg = legCodes[0];
    const isLeft = primaryLeg.startsWith('L');
    let dx = 0, dy = 0, dz = 0;
    if (/(抬高|抬起|上升|向上|上抬|up|raise|lift)/i.test(text)) dy += dist;
    if (/(降低|放下|向下|down|lower)/i.test(text)) dy -= dist;
    if (/(向前|前移|forward)/i.test(text)) dz += dist;
    if (/(向后|后移|back)/i.test(text)) dz -= dist;
    if (/(向外|外展|outward)/i.test(text)) dx += isLeft ? dist : -dist;
    if (/(向内|内收|inward)/i.test(text)) dx += isLeft ? -dist : dist;
    if (/(向左|左移|left\s*by)/i.test(text)) dx += dist;
    if (/(向右|右移|right\s*by)/i.test(text)) dx -= dist;
    if (dx === 0 && dy === 0 && dz === 0) dy = dist;

    const currentFoot = currentLiveState?.foot_positions_mm?.[primaryLeg] || null;
    return {
      ok: true,
      command: {
        ...base,
        intent: 'relative_foot_delta',
        target_part: primaryLeg,
        target_legs: legCodes,
        delta_mm: [+dx.toFixed(1), +dy.toFixed(1), +dz.toFixed(1)],
        origin_foot_mm: currentFoot ? currentFoot.slice() : null,
        duration_s: 0.42,
        summary: `基于当前状态将 ${legCodes.join('/')} 足端相对移动 Δ(${dx.toFixed(0)}, ${dy.toFixed(0)}, ${dz.toFixed(0)}) mm`,
      },
    };
  }

  // --- 12. Camera View Shortcuts via NL ---
  if (/(俯视|顶视|top\s*view)/i.test(text)) {
    return { ok: true, command: { ...base, intent: 'set_camera', preset: 'top', summary: '切换至俯视工程视图' } };
  }
  if (/(侧视|侧面|side\s*view)/i.test(text)) {
    return { ok: true, command: { ...base, intent: 'set_camera', preset: 'side', summary: '切换至侧视工程视图' } };
  }
  if (/(主视|正面|正视|hero\s*view)/i.test(text)) {
    return { ok: true, command: { ...base, intent: 'set_camera', preset: 'hero', summary: '切换至标准主视角度' } };
  }

  return {
    ok: false,
    error: `未识别的指令：“${text}”。支持步态/姿态、相对角度微调（如“再把腿抬高 10 度”）、爆炸拆解、实时剖切、骨架、参数化尺寸、满载/斜坡仿真与装配动画。`,
    command: null,
  };
}
