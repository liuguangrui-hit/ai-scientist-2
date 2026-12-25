// Cantus Engineering Track E3 Turbocharger — Pure-Frontend Natural Language Compiler
// Deterministic offline ZH + EN compiler emitting ControlSignal v1 grounded in live_state.

const clamp = (v, lo, hi) => Math.min(Math.max(v, lo), hi);

let seqCounter = 1;

function nextCommandId(intent) {
  const ts = Date.now().toString(36);
  const seq = String(seqCounter++).padStart(3, '0');
  return `cmd-${intent}-${ts}-${seq}`;
}

function parseNumber(matchStr) {
  if (!matchStr) return null;
  const n = Number.parseFloat(matchStr.replace(/,/g, ''));
  return Number.isFinite(n) ? n : null;
}

function extractRpm(text) {
  const mWan = text.match(/(\d+(?:\.\d+)?)\s*万\s*(?:转|rpm|RPM)?/i);
  if (mWan) return Math.round(parseNumber(mWan[1]) * 10000);
  const mK = text.match(/(\d+(?:\.\d+)?)\s*k\s*(?:rpm|转)/i);
  if (mK) return Math.round(parseNumber(mK[1]) * 1000);
  const mRaw = text.match(/(\d[\d,]{2,6})\s*(?:rpm|转)/i);
  if (mRaw) return Math.round(parseNumber(mRaw[1]));
  return null;
}

function extractTempC(text) {
  const m = text.match(/(\d{2,4}(?:\.\d+)?)\s*(?:°C|℃|度|c\b)/i);
  return m ? parseNumber(m[1]) : null;
}

function extractPercent(text) {
  const m = text.match(/(\d+(?:\.\d+)?)\s*%/);
  return m ? clamp(parseNumber(m[1]) / 100, 0, 1) : null;
}

function extractMm(text) {
  const m = text.match(/(\d+(?:\.\d+)?)\s*mm/i);
  return m ? parseNumber(m[1]) : null;
}

export function compileNaturalLanguage(rawText, currentState = {}) {
  const text = String(rawText || '').trim();

  const cur = {
    rpm: Number.isFinite(currentState.rpm) ? currentState.rpm : 32000,
    tit_c: Number.isFinite(currentState.tit_c) ? currentState.tit_c : 850,
    coolant_c: Number.isFinite(currentState.coolant_c) ? currentState.coolant_c : 90,
    wastegate_open: Number.isFinite(currentState.wastegate_open)
      ? currentState.wastegate_open
      : (Number.isFinite(currentState.active_pose_joints?.wastegate_open)
        ? currentState.active_pose_joints.wastegate_open
        : 0.0),
    explode: Number.isFinite(currentState.explode) ? currentState.explode : 0.0,
    c_hsg_pull: Number.isFinite(currentState.c_hsg_pull) ? currentState.c_hsg_pull : 0.0,
    t_hsg_pull: Number.isFinite(currentState.t_hsg_pull) ? currentState.t_hsg_pull : 0.0,
    clip: Boolean(currentState.overlays?.clip),
    clip_axis: currentState.overlays?.clip_axis || 'x',
    clip_pos: Number.isFinite(currentState.overlays?.clip_pos) ? currentState.overlays.clip_pos : 0.0,
    thermal: Boolean(currentState.overlays?.thermal),
    stress: Boolean(currentState.overlays?.stress),
    streamlines: Boolean(currentState.overlays?.streamlines),
    avatar: Boolean(currentState.overlays?.avatar),
  };

  const targets = {};
  const overlays = {};
  let intent = 'custom';
  let camera_preset = null;
  let mode = null;
  let duration_ms = 620;
  let reset_body = false;
  const summaryParts = [];

  const isReset = /(复位|重置|还原|恢复初始|reset\b|home\b)/i.test(text);
  const isStress = /(离心应力|应力云图|应力|von\s*mises|fea|stress)/i.test(text);
  const isSection = /(半剖|剖切|剖开|切面|截面|油道|浮动轴承|叶轮间隙|cutaway|section|clip)/i.test(text);
  const isPullHousings = /(两侧蜗壳|拆装轴|蜗壳.*展开|展开.*蜗壳|拉出.*蜗壳|pull.*housing|open.*housing)/i.test(text);
  const isExplode = /(爆炸|全总成拆解|爆开|分解|explode)/i.test(text) && !isPullHousings;
  const isThermalCycle = /(完整.*升温|升温.*冷却.*循环|热循环|演进循环|0\s*[到至\-→]\s*480|thermal\s*cycle)/i.test(text);
  const isThermal = /(热力场|热场|升温|灼热|温度场|发红|thermal|heat)/i.test(text);
  const isWastegate = /(旁通|废气阀|泄压|wastegate|bypass|推杆|摇臂)/i.test(text);
  const isFullLoad = /(全负荷|满载|高负荷|增压|拉高|full\s*load|boost)/i.test(text);
  const isAvatar = /(骨架|线架|运动学|skeleton|avatar)/i.test(text);
  const isStreamlines = /(流线|气流|流场|油路|水套|streamline|flow)/i.test(text);
  const isGlass = /(透明|透视|玻璃|glass|xray)/i.test(text);
  const isCoolant = /(水冷|冷却液|coolant|water)/i.test(text);
  const isTit = /(涡前|废气温度|进气温度|tit\b)/i.test(text);
  const isRelative = /(再|继续|增加|提高|升高|加大|开大|多开|降低|减小|关小|少开|回缩|more|less|plus|minus|\+|相对)/i.test(text);
  const isCloseOrOff = /(关闭|隐藏|取消|停用|收起|合拢|合上|off\b|hide\b|disable\b|close\b)/i.test(text);

  // 1. Reset
  if (isReset && !isWastegate && !isStress && !isSection && !isExplode) {
    return {
      schema_version: 'cantus.engineering.control/v1',
      command_id: nextCommandId('reset'),
      timestamp: new Date().toISOString(),
      source_text: text,
      intent: 'reset',
      duration_ms: 560,
      trajectory: 'min_jerk',
      reset_body: true,
      mode: 'orbit',
      targets: {
        rpm: 32000,
        tit_c: 850,
        coolant_c: 90,
        wastegate_open: 0.0,
        explode: 0.0,
        c_hsg_pull: 0.0,
        t_hsg_pull: 0.0,
      },
      overlays: {
        avatar: false,
        streamlines: false,
        thermal: false,
        thermal_play: false,
        thermal_time_s: 0,
        stress: false,
        clip: false,
        clip_axis: 'x',
        clip_pos: 0.0,
        glass: false,
      },
      camera_preset: 'hero_34',
      summary_zh: '复位整机姿态、关闭叠加层并恢复 3/4 金属总览视图。',
    };
  }

  // 2. Centrifugal Stress Cloud
  if (isStress) {
    intent = 'centrifugal_stress_cloud';
    const rpmVal = extractRpm(text) || 120000;
    targets.rpm = clamp(rpmVal, 20000, 120000);
    targets.wastegate_open = 0.0;
    targets.explode = 0.0;
    targets.c_hsg_pull = 0.55;
    targets.t_hsg_pull = 0.88;
    overlays.stress = !isCloseOrOff;
    overlays.thermal = false;
    overlays.thermal_play = false;
    overlays.clip = false;
    overlays.streamlines = false;
    overlays.avatar = false;
    overlays.glass = false;
    camera_preset = 'turbine_stress';
    duration_ms = 640;
    summaryParts.push(
      overlays.stress
        ? `切换至 ${(targets.rpm / 10000).toFixed(1)} 万转满载工况，拉出蜗壳并展示 CalculiX 离心 Von Mises 应力云图`
        : '关闭离心应力云图'
    );
  }
  // 3. Axial Centerline Section Cutaway
  else if (isSection) {
    intent = 'axial_section_cutaway';
    if (isCloseOrOff && !/(剖开|打开|开启)/.test(text)) {
      overlays.clip = false;
      camera_preset = 'hero_34';
      summaryParts.push('关闭剖切面并恢复整机视图');
    } else {
      let axis = 'x';
      if (/(水平|y轴|y向)/i.test(text)) axis = 'y';
      else if (/(横截面|横剖|径向|z轴|z向)/i.test(text)) axis = 'z';
      targets.explode = 0.0;
      targets.c_hsg_pull = 0.0;
      targets.t_hsg_pull = 0.0;
      targets.rpm = Math.max(cur.rpm, 36000);
      overlays.clip = true;
      overlays.clip_axis = axis;
      overlays.clip_pos = 0.0;
      overlays.streamlines = true;
      overlays.thermal = false;
      overlays.thermal_play = false;
      overlays.stress = false;
      overlays.glass = false;
      mode = 'explode';
      camera_preset = 'cutaway_chra';
      duration_ms = 620;
      summaryParts.push(`开启 ${axis.toUpperCase()} 轴中心半剖切面，聚焦全浮动轴承油道与叶轮间隙`);
    }
  }
  // 4. Pull Both Housings Along Axial Disassembly Axis
  else if (isPullHousings) {
    intent = 'pull_housings';
    const pct = extractPercent(text);
    const pull = isCloseOrOff ? 0.0 : (pct !== null ? pct : 1.0);
    targets.c_hsg_pull = pull;
    targets.t_hsg_pull = pull;
    targets.explode = 0.0;
    targets.rpm = Math.max(cur.rpm, 48000);
    overlays.clip = false;
    overlays.glass = false;
    mode = 'drag_part';
    camera_preset = pull > 0.1 ? 'housings_open' : 'hero_34';
    duration_ms = 640;
    summaryParts.push(
      pull > 0.1
        ? `沿拆装轴展开压气机蜗壳 (-${Math.round(pull * 256)}mm) 与涡轮蜗壳 (+${Math.round(pull * 250)}mm)`
        : '沿拆装轴闭合两侧蜗壳'
    );
  }
  // 5. Full 480s Thermal Cycle Playback
  else if (isThermalCycle) {
    intent = 'thermal_cycle_playback';
    targets.explode = 0.0;
    targets.c_hsg_pull = 0.0;
    targets.t_hsg_pull = 0.0;
    overlays.thermal = true;
    overlays.thermal_time_s = 0;
    overlays.thermal_play = true;
    overlays.streamlines = true;
    overlays.stress = false;
    overlays.clip = false;
    camera_preset = 'hero_34';
    duration_ms = 520;
    summaryParts.push('启动 0→480s 完整升温—850°C 超限告警—水油冷却热力场演进');
  }
  // 6. Full Load Boost + Thermal Field
  else if ((isFullLoad && isThermal) || (isThermal && !isWastegate && !isCloseOrOff)) {
    intent = 'full_load_thermal';
    const rpmVal = extractRpm(text) || 120000;
    targets.rpm = clamp(rpmVal, 20000, 120000);
    targets.tit_c = 850;
    targets.wastegate_open = 0.0;
    targets.explode = 0.0;
    targets.c_hsg_pull = 0.0;
    targets.t_hsg_pull = 0.0;
    overlays.thermal = true;
    overlays.thermal_play = false;
    overlays.thermal_target_s = 315;
    overlays.streamlines = true;
    overlays.stress = false;
    overlays.clip = false;
    overlays.glass = false;
    camera_preset = 'hero_34';
    duration_ms = 660;
    summaryParts.push(
      `拉升至 ${(targets.rpm / 10000).toFixed(1)} 万转全负荷增压，推进至 850°C 满载热力场与冷热流线`
    );
  }
  // 7. Wastegate Relief (absolute OR relative to live_state!)
  else if (isWastegate) {
    const pct = extractPercent(text);
    const mm = extractMm(text);
    const isDecrease = /(关小|关闭|减小|缩小|回缩|闭合|close|shut|reduce|decrease)/i.test(text);
    const isIncrease = /(开大|增大|加大|多开|打开|开启|泄压|open|increase|more)/i.test(text);

    if (isRelative && (pct !== null || mm !== null)) {
      intent = 'relative_adjust';
      const delta = mm !== null ? mm / 14.0 : pct;
      const signedDelta = isDecrease ? -delta : delta;
      const nextWg = clamp(cur.wastegate_open + signedDelta, 0, 1);
      targets.wastegate_open = Number(nextWg.toFixed(3));
      if (nextWg > cur.wastegate_open && cur.rpm > 65000) {
        targets.rpm = Math.round(clamp(cur.rpm - (nextWg - cur.wastegate_open) * 32000, 45000, 120000));
      }
      if (cur.thermal) {
        overlays.thermal_target_s = Math.round(315 + nextWg * 95);
      }
      overlays.streamlines = true;
      mode = 'drag_part';
      duration_ms = 520;
      summaryParts.push(
        `基于当前开度 (${Math.round(cur.wastegate_open * 100)}%) ${signedDelta >= 0 ? '增大' : '减小'}旁通阀 ${Math.round(Math.abs(signedDelta) * 100)}% → ${Math.round(nextWg * 100)}% (${(nextWg * 14).toFixed(1)} mm)`
      );
    } else {
      intent = 'wastegate_relief';
      let nextWg = 0.85;
      if (isDecrease && !isIncrease) nextWg = pct !== null ? pct : 0.0;
      else if (pct !== null) nextWg = pct;
      else if (mm !== null) nextWg = clamp(mm / 14.0, 0, 1);

      targets.wastegate_open = Number(nextWg.toFixed(3));
      targets.rpm = nextWg > 0.3 ? Math.min(Math.max(cur.rpm, 68000), 78000) : Math.max(cur.rpm, 95000);
      overlays.streamlines = true;
      overlays.stress = false;
      if (cur.thermal || /(降温|冷却|泄压)/.test(text)) {
        overlays.thermal = true;
        overlays.thermal_play = false;
        overlays.thermal_target_s = nextWg > 0.3 ? 385 : 310;
      }
      mode = 'drag_part';
      camera_preset = 'top_wastegate';
      duration_ms = 620;
      summaryParts.push(
        nextWg > 0.1
          ? `驱动废气阀推杆伸出 ${(nextWg * 14).toFixed(1)} mm（开度 ${Math.round(nextWg * 100)}%），旁通泄压降温`
          : '闭合废气旁通阀以恢复全增压建压'
      );
    }
  }
  // 8. Full Assembly Explosion
  else if (isExplode) {
    intent = 'explode_assembly';
    const pct = extractPercent(text);
    const val = isCloseOrOff ? 0.0 : (pct !== null ? pct : 1.0);
    targets.explode = Number(val.toFixed(3));
    if (val === 0) {
      targets.c_hsg_pull = 0.0;
      targets.t_hsg_pull = 0.0;
    }
    overlays.clip = false;
    mode = 'explode';
    camera_preset = val > 0.2 ? 'exploded_overview' : 'hero_34';
    duration_ms = 640;
    summaryParts.push(val > 0 ? `执行 44 零件多级轴向爆炸拆解 (${Math.round(val * 100)}%)` : '收拢爆炸视图至完整装配');
  }

  // 9. Independent / Chained modifiers
  const explicitRpm = extractRpm(text);
  if (explicitRpm !== null && targets.rpm === undefined) {
    const isInc = /(提高|增加|升高|加|提升|加速|上调|\+)/.test(text) && isRelative;
    const isDec = /(降低|减少|降|减速|下调|\-)/.test(text) && isRelative && !/(降到|降至|调到|调至|设为|到|至)/.test(text);
    if (isInc) {
      targets.rpm = clamp(cur.rpm + explicitRpm, 20000, 120000);
      intent = intent === 'custom' ? 'relative_adjust' : intent;
      summaryParts.push(`转速上调 +${explicitRpm.toLocaleString()} → ${targets.rpm.toLocaleString()} RPM`);
    } else if (isDec) {
      targets.rpm = clamp(cur.rpm - explicitRpm, 20000, 120000);
      intent = intent === 'custom' ? 'relative_adjust' : intent;
      summaryParts.push(`转速下调 -${explicitRpm.toLocaleString()} → ${targets.rpm.toLocaleString()} RPM`);
    } else {
      targets.rpm = clamp(explicitRpm, 20000, 120000);
      intent = intent === 'custom' ? 'rpm_setpoint' : intent;
      summaryParts.push(`设定转子转速至 ${targets.rpm.toLocaleString()} RPM`);
    }
  }

  const tempVal = extractTempC(text);
  if (tempVal !== null) {
    if (isCoolant && tempVal >= 60 && tempVal <= 120) {
      targets.coolant_c = clamp(tempVal, 70, 105);
      summaryParts.push(`水冷液温度设定为 ${targets.coolant_c} °C`);
    } else if ((isTit || tempVal >= 450) && tempVal <= 950) {
      targets.tit_c = clamp(tempVal, 550, 850);
      summaryParts.push(`涡前废气温度 TIT 设定为 ${targets.tit_c} °C`);
    }
  }

  if (isAvatar) {
    overlays.avatar = !isCloseOrOff;
    if (intent === 'custom') intent = 'toggle_avatar';
    summaryParts.push(overlays.avatar ? '开启机构骨架 Avatar 线架层' : '关闭机构骨架 Avatar 线架层');
  }

  if (isStreamlines && overlays.streamlines === undefined) {
    overlays.streamlines = !isCloseOrOff;
    if (intent === 'custom') intent = 'toggle_streamlines';
    summaryParts.push(overlays.streamlines ? '开启冷热气流与油水流线层' : '关闭流线层');
  }

  if (isGlass) {
    overlays.glass = !isCloseOrOff;
    if (intent === 'custom') intent = 'toggle_glass';
    summaryParts.push(overlays.glass ? '切换外壳半透明工程透视' : '恢复全金属 PBR 外壳');
  }

  if (isThermal && isCloseOrOff && overlays.thermal === undefined) {
    overlays.thermal = false;
    overlays.thermal_play = false;
    summaryParts.push('关闭热力场叠加层');
  }

  if (summaryParts.length === 0) {
    targets.rpm = clamp(cur.rpm || 60000, 20000, 120000);
    summaryParts.push(`已解析指令「${text}」，同步更新当前工况状态`);
  }

  return {
    schema_version: 'cantus.engineering.control/v1',
    command_id: nextCommandId(intent),
    timestamp: new Date().toISOString(),
    source_text: text,
    intent,
    duration_ms,
    trajectory: 'min_jerk',
    reset_body,
    mode,
    targets,
    overlays,
    camera_preset,
    summary_zh: summaryParts.join('；') + '。',
  };
}

export class NLCompiler {
  constructor() {
    this.history = [];
  }

  compile(text, currentState) {
    const signal = compileNaturalLanguage(text, currentState);
    this.history.unshift(signal);
    if (this.history.length > 30) this.history.pop();
    return signal;
  }
}
