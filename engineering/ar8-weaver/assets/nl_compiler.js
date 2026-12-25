// AR-8 Weaver Natural Language -> ControlSignal JSON Compiler (SOP v1.1)
// Supports Chinese & English commands across all 4 Engineering Platform modules:
// - 6 canonical robot maneuvers + Chelicerae macro + relative hand-drag follow-ups
// - Module A: Explode, Draggable Clipping Section Plane
// - Module B: 24-DoF Skeleton Avatar & Telemetry
// - Module C: Multiphysics Sim scenarios (Flat / 20° Slope / 25mm Steps / FEA), Payload, Stress/Buckling overlays
// - Module D: Step-by-Step Assembly Player, FDM Slicer Layer Preview, 3-Axis CNC CAM Toolpath

const LEG_ALIASES = [
  ['L1', /(?:l1|左前脚|左前腿|左前步足|左1|front\s*left|left\s*front)/i],
  ['L2', /(?:l2|左中前脚|左中前腿|左二|左2|mid[\s-]*front\s*left|left\s*2)/i],
  ['L3', /(?:l3|左中后脚|左中后腿|左三|左3|mid[\s-]*rear\s*left|left\s*3)/i],
  ['L4', /(?:l4|左后脚|左后腿|左后步足|左四|左4|rear\s*left|left\s*rear)/i],
  ['R1', /(?:r1|右前脚|右前腿|右前步足|右1|front\s*right|right\s*front)/i],
  ['R2', /(?:r2|右中前脚|右中前腿|右二|右2|mid[\s-]*front\s*right|right\s*2)/i],
  ['R3', /(?:r3|右中后脚|右中后腿|右三|右3|mid[\s-]*rear\s*right|right\s*3)/i],
  ['R4', /(?:r4|右后脚|右后腿|右后步足|右四|右4|rear\s*right|right\s*rear)/i],
];

function parseDistanceMm(text, defaultMm = 20) {
  const m = text.match(/([+-]?\d+(?:\.\d+)?)\s*(厘米|公分|cm|毫米|mm|米|m\b)/i);
  if (!m) return defaultMm;
  const val = parseFloat(m[1]);
  const unit = m[2].toLowerCase();
  if (unit === '厘米' || unit === '公分' || unit === 'cm') return val * 10;
  if (unit === '毫米' || unit === 'mm') return val;
  if (unit === '米' || unit === 'm') return val * 1000;
  return defaultMm;
}

function parseAngleDeg(text, defaultDeg = 10) {
  const m = text.match(/([+-]?\d+(?:\.\d+)?)\s*(度|deg|°)/i);
  return m ? parseFloat(m[1]) : defaultDeg;
}

function detectLegCode(text) {
  for (const [code, rx] of LEG_ALIASES) {
    if (rx.test(text)) return code;
  }
  return null;
}

export const QUICK_NL_PRESETS = Object.freeze([
  { label: '交替四足爬行', text: '采用交替四足步态向前爬行', tag: 'GAIT' },
  { label: '紧凑防御团状', text: '收缩成紧凑防御团状', tag: 'POSE' },
  { label: '抬前足+螯牙警示', text: '抬起前两对步足并展开螯牙警示', tag: 'THREAT' },
  { label: '横向蟹行避障', text: '横向蟹行避障', tag: 'CRAB' },
  { label: '抬高跨过障碍', text: '抬高机身跨过前方障碍', tag: 'STEP' },
  { label: '拆背甲看电池主控', text: '拆开腹部背甲查看电池与主控', tag: 'BAY' },
  { label: '螯牙特写展开', text: '观察螯牙展开', tag: 'MACRO' },
  { label: '左前脚再抬高2cm', text: '再把左前脚抬高 2 厘米', tag: 'REL' },
]);

export const EXTRA_PLATFORM_CHIPS = Object.freeze([
  { label: '20°斜坡仿真', text: '切换到20度斜坡仿真', tag: 'SIM' },
  { label: '打开应力云图', text: '打开应力云图', tag: 'FEA' },
  { label: '播放装配动画', text: '播放装配动画', tag: 'ASM' },
  { label: '打开剖切面', text: '打开剖切面', tag: 'CLIP' },
]);

/**
 * Compile natural language command into a deterministic ControlSignal JSON.
 * @param {string} rawText
 * @param {object|null} currentLiveState - live_state snapshot for relative edits
 */
export function compileNaturalLanguage(rawText, currentLiveState = null) {
  const text = String(rawText || '').trim();
  if (!text) {
    return {
      ok: false,
      error: '空指令，请输入自然语言控制指令',
      command: null,
    };
  }

  const base = {
    schema: 'cantus.control_signal/v1',
    source_text: text,
    timestamp_iso: new Date().toISOString(),
    profile: 'min_jerk',
  };

  // --- Platform Cross-Module Commands (Sim / Clipping / Assembly / FDM / CNC) ---

  // Clipping Section Plane
  if (/(剖切面|剖视|截面|切面|clip\s*plane|section\s*plane|cross\s*section)/i.test(text)) {
    const off = /(关闭|隐藏|取消|close|off|hide)/i.test(text);
    let axis = 'x';
    if (/(y\s*轴|水平剖|纵切y|axis\s*y|\by\b)/i.test(text)) axis = 'y';
    else if (/(z\s*轴|前后剖|axis\s*z|\bz\b)/i.test(text)) axis = 'z';
    else if (/(x\s*轴|左右剖|axis\s*x|\bx\b)/i.test(text)) axis = 'x';
    const pctMatch = text.match(/([+-]?\d+)\s*%/);
    const value = pctMatch ? Math.max(-100, Math.min(100, parseInt(pctMatch[1], 10))) : 0;
    return {
      ok: true,
      command: {
        ...base,
        intent: 'set_clip_plane',
        enabled: !off,
        axis,
        value,
        summary: off
          ? '关闭三维剖切面，恢复完整实体显示'
          : `开启 ${axis.toUpperCase()} 轴三维实时剖切面（偏移 ${value}%），可拖拽或滑块扫掠内部结构`,
      },
    };
  }

  // Simulation Scenario / Slope / Payload commands
  if (/(斜坡仿真|爬坡仿真|平地仿真|阶梯仿真|台阶仿真|切换到.*仿真|多物理场|mc-?0[123]|slope\s*sim|stair\s*sim|step\s*sim)/i.test(text)) {
    let scenario = 'mc01_flat';
    let slopeDeg = 0;
    if (/(斜坡|爬坡|mc-?02|slope|ramp)/i.test(text)) {
      scenario = 'mc02_slope20';
      slopeDeg = parseAngleDeg(text, 20);
    } else if (/(阶梯|台阶|mc-?03|step|stair)/i.test(text)) {
      scenario = 'mc03_steps25';
    } else if (/(冲击|fea|应力|impact)/i.test(text)) {
      scenario = 'fea_impact';
    }
    const payloadMatch = text.match(/(\d+)\s*(?:g|克)/i);
    const payloadG = payloadMatch ? Math.max(0, Math.min(600, parseInt(payloadMatch[1], 10))) : undefined;
    return {
      ok: true,
      command: {
        ...base,
        intent: 'run_sim_scenario',
        scenario,
        slope_deg: slopeDeg,
        payload_g: payloadG,
        auto_play: true,
        summary: scenario === 'mc02_slope20'
          ? `切换至多物理场仿真 · MC-02 ${slopeDeg}° 斜坡攀爬工况并启动实时曲线回放`
          : scenario === 'mc03_steps25'
            ? '切换至多物理场仿真 · MC-03 25 mm 阶梯越障工况并启动回放'
            : scenario === 'fea_impact'
              ? '切换至多物理场仿真 · FEA 单腿 19.4 N 冲击应力工况'
              : '切换至多物理场仿真 · MC-01 平地四足步态工况并启动回放',
      },
    };
  }

  // Payload slider adjustment via NL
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
        summary: `设置背负有效载荷至 ${grams} g${grams > 400 ? '（超过 400 g 额定上限，将触发过载告警）' : '（额定安全包线内）'}`,
      },
    };
  }

  // Assembly Step-by-Step Animation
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
            ? `跳转至第 ${stepNum} / 10 步装配引导并定位对应视角`
            : '切换至制造与装配中心，启动 10 步 3D 装配动画演练',
      },
    };
  }

  // FDM Slicer / CNC CAM 3D Visualizers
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

  // --- Canonical 6 Robot Maneuvers + Macro Inspection ---

  // 1. Canonical Command 1: Alternating Tetrapod Forward Crawl
  if (/(交替四足|四足步态|向前爬行|前进步态|开始行走|tetrapod|crawl\s*forward|walk\s*forward)/i.test(text)) {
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
        camera_preset: null,
        summary: '启动交替四足步态向前爬行（占空比 60%，Group A/B 交替支撑）',
      },
    };
  }

  // 2. Canonical Command 2: Compact Defense Curl
  if (/(防御团状|紧凑防御|收缩成|团缩|防御姿态|defense\s*curl|compact\s*curl|tuck)/i.test(text)) {
    return {
      ok: true,
      command: {
        ...base,
        intent: 'pose_defense_curl',
        gait_mode: 'static',
        duration_s: 0.85,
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

  // 3. Canonical Command 3: Rear Front Two Leg Pairs + Flare Chelicerae Threat Display
  if (/(前两对步足|抬起前.*步足|螯牙警示|警示姿态|威胁姿态|threat\s*display|rear\s*up)/i.test(text)) {
    return {
      ok: true,
      command: {
        ...base,
        intent: 'pose_threat_display',
        gait_mode: 'static',
        duration_s: 0.90,
        body_target_mm: { x: 0, y: 118, z: -8 },
        body_rot_deg: { pitch: -14, yaw: 0, roll: 0 },
        reared_legs: ['L1', 'R1', 'L2', 'R2'],
        stance_legs: ['L3', 'R3', 'L4', 'R4'],
        pedicel_pitch_deg: 16,
        abdomen_bay_open: 0,
        chelicerae_deploy: 1.0,
        optics_extend: 1.0,
        summary: '抬起前两对步足 (L1/R1/L2/R2) 警戒并展开螯牙 58° 与光学阵列，后四足展宽稳姿',
      },
    };
  }

  // 4. Canonical Command 4: Lateral Crab Walk Obstacle Avoidance
  if (/(横向蟹行|蟹行避障|横移|侧向移动|crab\s*walk|lateral\s*walk|sidestep)/i.test(text)) {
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

  // 5. Canonical Command 5: Elevate Body & Step Over Front Obstacle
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

  // 6. Canonical Command 6: Open Abdomen Dorsal Armor Bay to Inspect Battery & MCU
  if (/(拆开腹部|打开腹部|腹部背甲|查看电池|电池与主控|主控板|abdomen\s*bay|open\s*abdomen|inspect\s*battery|mcu)/i.test(text)) {
    return {
      ok: true,
      command: {
        ...base,
        intent: 'inspect_abdomen_bay',
        gait_mode: 'static',
        duration_s: 0.95,
        abdomen_bay_open: 1.0,
        door_angle_deg: 66,
        window_lift_mm: 30.2,
        pedicel_pitch_deg: 10,
        camera_preset: 'abdomen',
        summary: '展开四片腹部背甲 66° 并升起观察窗，切换舱内视角查看 3S LiPo 电池、STM32H7/ESP32-S3 主控与 36T 线轴',
      },
    };
  }

  // 7. Dedicated Chelicerae Macro Inspection
  if (/(螯牙特写|观察螯牙|展开螯牙|检查螯牙|chelicerae|inspect\s*fangs|fang\s*closeup)/i.test(text)) {
    return {
      ok: true,
      command: {
        ...base,
        intent: 'inspect_chelicerae',
        gait_mode: 'static',
        duration_s: 0.75,
        chelicerae_deploy: 1.0,
        optics_extend: 0.85,
        abdomen_bay_open: 0,
        camera_preset: 'chelicerae',
        summary: '展开双螯牙与 8 眼阵列并切至 L1/R1 间隙无遮挡特写视角',
      },
    };
  }

  // 8. Relative Foot Move (Bidirectional Sync after user pointer drag!)
  const legCode = detectLegCode(text);
  if (legCode && /(抬高|抬起|上升|向上|降低|放下|向下|向前|前移|向后|后移|向外|外展|向内|内收|左移|右移|移|lift|raise|lower|move|up|down|forward|back)/i.test(text)) {
    const dist = parseDistanceMm(text, 20);
    let dx = 0, dy = 0, dz = 0;
    const isLeft = legCode.startsWith('L');
    if (/(抬高|抬起|上升|向上|up|raise|lift)/i.test(text)) dy += dist;
    if (/(降低|放下|向下|down|lower)/i.test(text)) dy -= dist;
    if (/(向前|前移|forward)/i.test(text)) dz += dist;
    if (/(向后|后移|back)/i.test(text)) dz -= dist;
    if (/(向外|外展|outward)/i.test(text)) dx += isLeft ? dist : -dist;
    if (/(向内|内收|inward)/i.test(text)) dx += isLeft ? -dist : dist;
    if (/(向左|左移|left\s*by)/i.test(text)) dx += dist;
    if (/(向右|右移|right\s*by)/i.test(text)) dx -= dist;
    if (dx === 0 && dy === 0 && dz === 0) dy = dist;

    const currentFoot = currentLiveState?.foot_positions_mm?.[legCode] || null;
    return {
      ok: true,
      command: {
        ...base,
        intent: 'relative_foot_delta',
        target_part: legCode,
        delta_mm: [+dx.toFixed(1), +dy.toFixed(1), +dz.toFixed(1)],
        origin_foot_mm: currentFoot ? currentFoot.slice() : null,
        duration_s: 0.60,
        summary: `基于当前状态将 ${legCode} 足端相对移动 Δ(${dx.toFixed(0)}, ${dy.toFixed(0)}, ${dz.toFixed(0)}) mm`,
      },
    };
  }

  // 9. Relative Body Elevation / Pitch / Shift
  if (/(机身|躯干|身体|body|chassis)/i.test(text) && /(抬高|升高|上升|降低|下降|前倾|后仰|左移|右移|前移|后移|lift|raise|lower|pitch|tilt)/i.test(text)) {
    const dist = parseDistanceMm(text, 20);
    const ang = parseAngleDeg(text, 8);
    let dx = 0, dy = 0, dz = 0, dpitch = 0, dyaw = 0, droll = 0;
    if (/(抬高|升高|上升|lift|raise|up)/i.test(text)) dy += dist;
    if (/(降低|下降|lower|down)/i.test(text)) dy -= dist;
    if (/(前移|向前|forward)/i.test(text)) dz += dist;
    if (/(后移|向后|back)/i.test(text)) dz -= dist;
    if (/(左移|向左)/i.test(text)) dx += dist;
    if (/(右移|向右)/i.test(text)) dx -= dist;
    if (/(前倾|俯)/i.test(text)) dpitch += ang;
    if (/(后仰|仰)/i.test(text)) dpitch -= ang;

    return {
      ok: true,
      command: {
        ...base,
        intent: 'relative_body_delta',
        delta_mm: [+dx.toFixed(1), +dy.toFixed(1), +dz.toFixed(1)],
        delta_rot_deg: [+dpitch.toFixed(1), +dyaw.toFixed(1), +droll.toFixed(1)],
        duration_s: 0.65,
        summary: `基于当前机身位姿相对调整 Δpos(${dx}, ${dy}, ${dz}) mm, Δrot(${dpitch}°, ${dyaw}°, ${droll}°)`,
      },
    };
  }

  // 10. Exploded View / Reassemble
  if (/(爆炸|完全拆解|全部分解|分解装配|explode)/i.test(text)) {
    const off = /(关闭|取消|合拢|复原|组装|reassemble|close|off|0)/i.test(text);
    const pctMatch = text.match(/(\d+)\s*%/);
    const ratio = off ? 0 : pctMatch ? Math.min(1, Math.max(0, parseInt(pctMatch[1], 10) / 100)) : 1.0;
    return {
      ok: true,
      command: {
        ...base,
        intent: 'set_explode',
        exploded_ratio: ratio,
        duration_s: 0.85,
        summary: ratio > 0 ? `切换至部件爆炸拆解视图 (${Math.round(ratio * 100)}%)` : '合拢所有部件恢复装配状态',
      },
    };
  }

  // 11. FEA Stress / Buckling Heatmap Overlay toggle
  if (/(屈曲模态|屈曲热图|buckling\s*mode)/i.test(text)) {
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
  if (/(应力云图|应力分布|有限元|fea|stress\s*map|von\s*mises)/i.test(text)) {
    const off = /(关闭|隐藏|取消|hide|off)/i.test(text);
    return {
      ok: true,
      command: {
        ...base,
        intent: 'toggle_stress_overlay',
        enabled: !off,
        field_mode: 'von_mises',
        summary: off ? '关闭腿杆 FEA 应力云图叠加层' : '开启腿杆 FEA Von Mises 应力云图与屈曲安全系数叠加层',
      },
    };
  }

  // 12. Skeleton Avatar toggle
  if (/(骨架|火柴人|线框|碰撞胶囊|skeleton|avatar)/i.test(text)) {
    const off = /(关闭|隐藏|取消|hide|off)/i.test(text);
    return {
      ok: true,
      command: {
        ...base,
        intent: 'toggle_skeleton',
        enabled: !off,
        summary: off ? '隐藏 24-DoF 八足骨架与碰撞胶囊' : '显示 24-DoF 八足骨架 Avatar 与碰撞代理胶囊',
      },
    };
  }

  // 13. Reset / Stand / Stop
  if (/(重置|复位|恢复站立|停止|回正|默认姿态|reset|stand|idle|stop)/i.test(text)) {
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
        duration_s: 0.70,
        summary: '复位至标准站立基准姿态（机身 106.1 mm，8 足全支撑）',
      },
    };
  }

  return {
    ok: false,
    error: `未识别的指令：“${text}”。支持 6 类标准动作、部位相对微调（如“再把左前脚抬高 2 厘米”）、剖切面、20度斜坡仿真、应力云图与装配动画。`,
    command: null,
  };
}
