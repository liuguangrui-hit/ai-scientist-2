// Odonata 07 — Pure-Frontend Bilingual (CN/EN) Natural Language -> ControlSignal JSON Compiler
// Supports all 6 benchmark quick actions, module switching, section plane control,
// multiphysics overlays, and zero-snap relative joint/abdomen/flight commands.

export const BENCHMARK_PROMPTS = [
  {
    id: 'hover_antiphase',
    label: '反相悬停',
    text: '前后翼反相 180 度高频悬停'
  },
  {
    id: 'sprint_inphase',
    label: '同相冲刺',
    text: '前后翼同相大攻角高速前飞冲刺'
  },
  {
    id: 'land_sleep',
    label: '收翼降落',
    text: '收拢四翼并弯曲腹尾降落休眠'
  },
  {
    id: 'inspect_thorax_gears',
    label: '拆甲观齿',
    text: '拆开胸部外甲展示四路曲柄减速齿轮'
  },
  {
    id: 'overlay_fea_stress',
    label: '翼脉应力',
    text: '叠加翼脉气动弯矩应力云图'
  },
  {
    id: 'mfg_assembly_cam',
    label: '装配切片刀路',
    text: '播放分步装配并预览切片与刀路'
  }
];

function extractNumber(text, fallback = null) {
  const m = text.match(/([+-]?\d+(?:\.\d+)?)/);
  return m ? parseFloat(m[1]) : fallback;
}

function detectTargetWings(t) {
  const wings = [];
  if (/(左前翼|左前翅|left\s*fore|lf\b)/i.test(t)) wings.push('LF');
  if (/(右前翼|右前翅|right\s*fore|rf\b)/i.test(t)) wings.push('RF');
  if (/(左后翼|左后翅|left\s*hind|lr\b)/i.test(t)) wings.push('LR');
  if (/(右后翼|右后翅|right\s*hind|rr\b)/i.test(t)) wings.push('RR');
  if (wings.length > 0) return [...new Set(wings)];
  if (/(前翼|前翅|forewing|fore\s*wing)/i.test(t) && !/(后翼|后翅|hind)/i.test(t)) return ['LF', 'RF'];
  if (/(后翼|后翅|hindwing|hind\s*wing)/i.test(t) && !/(前翼|前翅|fore)/i.test(t)) return ['LR', 'RR'];
  if (/(左翼|左侧翼|left\s*wing)/i.test(t) && !/(右翼|right)/i.test(t)) return ['LF', 'LR'];
  if (/(右翼|右侧翼|right\s*wing)/i.test(t) && !/(左翼|left)/i.test(t)) return ['RF', 'RR'];
  if (/(四翼|所有翼|全部翼|翅膀|all\s*wings|wings)/i.test(t)) return ['LF', 'RF', 'LR', 'RR'];
  return [];
}

function makeBaseSignal(rawText, intent) {
  return {
    schema: 'cantus.control.v1',
    intent,
    raw_text: rawText,
    relative: false,
    transition_ms: 820,
    summary: ''
  };
}

export function compileNaturalLanguage(rawInput, currentState = null) {
  const raw = String(rawInput ?? '').trim();
  if (!raw) {
    return { ok: false, error: '空指令', command: null };
  }
  const t = raw.toLowerCase();

  // 1. Reset / home
  if (/^(复位|重置|归位|恢复默认|恢复初始|reset|home)$/i.test(raw) || /(复位|重置|恢复默认|reset\s*all)/i.test(t)) {
    const cmd = makeBaseSignal(raw, 'reset');
    cmd.module = 'model';
    cmd.mode = 'orbit';
    cmd.flight = { flying: false, freq_hz: 0, phase_deg: 180, stroke_amp_deg: 38, mean_aoa_deg: 16 };
    cmd.sim_params = { freq_hz: 20.0, phase_deg: 180, v_fwd_ms: 0.0, load_factor: 1.0 };
    cmd.whole_body = { position: [0, 0, 0], rotation_deg: { pitch: 0, roll: 0, yaw: 0 } };
    cmd.wing_targets = {
      LF: { flap_deg: 14, pitch_deg: -10, sweep_deg: 0 },
      RF: { flap_deg: 14, pitch_deg: -10, sweep_deg: 0 },
      LR: { flap_deg: -6, pitch_deg: -6, sweep_deg: 0 },
      RR: { flap_deg: -6, pitch_deg: -6, sweep_deg: 0 }
    };
    cmd.abdomen_targets = {
      seg1: { pitch_deg: 0, yaw_deg: 0 },
      seg2: { pitch_deg: 0, yaw_deg: 0 },
      seg3: { pitch_deg: 0, yaw_deg: 0 }
    };
    cmd.explode = { ratio: 0, scope: 'all' };
    cmd.section_plane = { axis: 'off', pos: 0 };
    cmd.overlays = { avatar: false, collision: false, aero: false, fea: false, cp: false, stability: false };
    cmd.camera_preset = 'hero';
    cmd.summary = '整机、剖切面与视角复位至初始展台姿态';
    return { ok: true, command: cmd };
  }

  // 2. Benchmark #6: 播放分步装配并预览切片与刀路 (Module D transition)
  if (/(分步装配|装配动画|预览切片|切片与刀路|切片层纹|cnc\s*刀路|刀路仿真|制造中心|bom\s*下载|assembly\s*sequence|slicer|toolpath)/i.test(t)) {
    const cmd = makeBaseSignal(raw, 'mfg_assembly_cam');
    cmd.module = 'mfg';
    if (/(切片|层纹|slicer|gcode|3mf)/i.test(t) && !/(装配|assembly)/i.test(t)) {
      cmd.mfg_view = 'slicer';
      cmd.slicer_play = true;
      cmd.summary = '切换至 D 制造中心 · 3D 打印 PA12-CF 切片层纹预览 (544 层)';
    } else if (/(刀路|cnc|cam|铣削)/i.test(t) && !/(装配|assembly)/i.test(t)) {
      cmd.mfg_view = 'cnc';
      cmd.cnc_play = true;
      cmd.summary = '切换至 D 制造中心 · 三轴 CNC 刀路仿真 (7075-T6 曲柄摇杆)';
    } else if (/(bom|物料|清单|下载)/i.test(t) && !/(装配|assembly)/i.test(t)) {
      cmd.mfg_view = 'bom';
      cmd.summary = '切换至 D 制造中心 · 多级 BOM 与工程包下载';
    } else {
      cmd.mfg_view = 'assembly';
      cmd.assembly_play = true;
      cmd.assembly_step = 1;
      cmd.summary = '切换至 D 制造与装配中心 · 播放 8 阶段分步装配（支持一键切换切片/刀路/BOM）';
    }
    cmd.flight = { flying: false, freq_hz: 0 };
    cmd.explode = { ratio: 0, scope: 'all' };
    cmd.section_plane = { axis: 'off', pos: 0 };
    cmd.transition_ms = 650;
    return { ok: true, command: cmd };
  }

  // 3. Benchmark #1: 反相 180° 高频悬停
  if (/(反相|悬停|anti[- ]?phase|hover)/i.test(t) && !/(冲刺|前飞|sprint|降落|休眠|sleep|拆开|应力)/i.test(t)) {
    const numPhase = /180/.test(t) ? 180 : (/(相位|phase)/i.test(t) ? extractNumber(t, 180) : 180);
    const hzMatch = t.match(/(\d+(?:\.\d+)?)\s*hz/i);
    const freq = hzMatch ? Math.min(24, Math.max(0, parseFloat(hzMatch[1]))) : 20.0;
    const cmd = makeBaseSignal(raw, 'hover_antiphase');
    cmd.flight = {
      flying: true,
      freq_hz: freq,
      phase_deg: numPhase,
      stroke_amp_deg: 38,
      mean_aoa_deg: 16
    };
    cmd.sim_params = { freq_hz: Math.max(15, freq), phase_deg: numPhase, v_fwd_ms: 0.0, load_factor: 1.0 };
    cmd.whole_body = {
      position: [0, 0.42, 0],
      rotation_deg: { pitch: 0, roll: 0, yaw: 0 }
    };
    cmd.wing_targets = {
      LF: { sweep_deg: 0 },
      RF: { sweep_deg: 0 },
      LR: { sweep_deg: 0 },
      RR: { sweep_deg: 0 }
    };
    cmd.abdomen_targets = {
      seg1: { pitch_deg: 1, yaw_deg: 0 },
      seg2: { pitch_deg: 0, yaw_deg: 0 },
      seg3: { pitch_deg: -1, yaw_deg: 0 }
    };
    cmd.explode = { ratio: 0, scope: 'all' };
    cmd.overlays = { aero: true };
    cmd.camera_preset = 'hero';
    cmd.transition_ms = 850;
    cmd.summary = `前后翼反相 Δφ=${numPhase}° · f=${freq.toFixed(1)}Hz 高频悬停 + 开启气动 LEV 矢量`;
    return { ok: true, command: cmd };
  }

  // 4. Benchmark #2: 同相大攻角高速前飞冲刺
  if (/(同相|冲刺|前飞|sprint|forward\s*dash|in[- ]?phase)/i.test(t) && !/(降落|休眠|拆开|应力)/i.test(t)) {
    const hzMatch = t.match(/(\d+(?:\.\d+)?)\s*hz/i);
    const freq = hzMatch ? Math.min(24, Math.max(0, parseFloat(hzMatch[1]))) : 22.0;
    const cmd = makeBaseSignal(raw, 'sprint_inphase');
    cmd.flight = {
      flying: true,
      freq_hz: freq,
      phase_deg: 0,
      stroke_amp_deg: 44,
      mean_aoa_deg: 32
    };
    cmd.sim_params = { freq_hz: Math.max(15, freq), phase_deg: 0, v_fwd_ms: 3.5, load_factor: 1.0 };
    cmd.whole_body = {
      position: [0, 0.52, 0.25],
      rotation_deg: { pitch: -18, roll: 0, yaw: 0 }
    };
    cmd.wing_targets = {
      LF: { sweep_deg: 0 },
      RF: { sweep_deg: 0 },
      LR: { sweep_deg: 0 },
      RR: { sweep_deg: 0 }
    };
    cmd.abdomen_targets = {
      seg1: { pitch_deg: 5, yaw_deg: 0 },
      seg2: { pitch_deg: 4, yaw_deg: 0 },
      seg3: { pitch_deg: 3, yaw_deg: 0 }
    };
    cmd.explode = { ratio: 0, scope: 'all' };
    cmd.overlays = { aero: true };
    cmd.camera_preset = 'hero';
    cmd.transition_ms = 850;
    cmd.summary = `前后翼同相 Δφ=0° · f=${freq.toFixed(1)}Hz 高速前飞冲刺 (机身俯仰 -18°, 腹尾配平 +12°)`;
    return { ok: true, command: cmd };
  }

  // 5. Benchmark #3: 收拢四翼并弯曲腹尾降落休眠
  if (/(收拢|折叠|降落|休眠|着陆|fold|sleep|land)/i.test(t)) {
    const cmd = makeBaseSignal(raw, 'land_sleep');
    cmd.flight = {
      flying: false,
      freq_hz: 0,
      phase_deg: 180,
      stroke_amp_deg: 0,
      mean_aoa_deg: 0
    };
    cmd.whole_body = {
      position: [0, -0.42, 0],
      rotation_deg: { pitch: -4, roll: 0, yaw: 0 }
    };
    cmd.wing_targets = {
      LF: { flap_deg: 6, pitch_deg: -6, sweep_deg: 72 },
      RF: { flap_deg: 6, pitch_deg: -6, sweep_deg: 72 },
      LR: { flap_deg: -4, pitch_deg: -4, sweep_deg: 50 },
      RR: { flap_deg: -4, pitch_deg: -4, sweep_deg: 50 }
    };
    cmd.abdomen_targets = {
      seg1: { pitch_deg: -22, yaw_deg: 0 },
      seg2: { pitch_deg: -20, yaw_deg: 0 },
      seg3: { pitch_deg: -15, yaw_deg: 0 }
    };
    cmd.explode = { ratio: 0, scope: 'all' };
    cmd.overlays = { aero: false };
    cmd.camera_preset = 'hero';
    cmd.transition_ms = 1000;
    cmd.summary = '停机收翼向后折拢 + 腹尾三节下弯 (-22°/-20°/-15°) 降落休眠';
    return { ok: true, command: cmd };
  }

  // 6. Benchmark #4: 拆开胸部外甲展示四路曲柄减速齿轮
  if (/(外甲|胸部|胸腔|曲柄|齿轮|减速|thorax|cowl|gear|crank)/i.test(t) && /(拆|开|展|看|检|显|explode|open|show|inspect)/i.test(t)) {
    const cmd = makeBaseSignal(raw, 'inspect_thorax_gears');
    cmd.module = 'model';
    cmd.mode = 'explode';
    cmd.explode = { ratio: 0.92, scope: 'thorax_cowl' };
    cmd.flight = {
      flying: true,
      freq_hz: 1.5,
      phase_deg: currentState?.phase_deg ?? 180,
      stroke_amp_deg: 32,
      mean_aoa_deg: 10
    };
    cmd.wing_targets = {
      LF: { sweep_deg: 0 },
      RF: { sweep_deg: 0 },
      LR: { sweep_deg: 0 },
      RR: { sweep_deg: 0 }
    };
    cmd.whole_body = {
      position: [0, 0, 0],
      rotation_deg: { pitch: 0, roll: 0, yaw: 0 }
    };
    cmd.camera_preset = 'thorax';
    cmd.transition_ms = 920;
    cmd.summary = '切换精细拆解模式 · 分离胸部外甲 (92%) 聚焦四路曲柄摇杆与二级直齿减速箱';
    return { ok: true, command: cmd };
  }

  // 7. Benchmark #5: 叠加翼脉气动弯矩应力云图
  if (/(应力|云图|弯矩|有限元|calculix|fea|stress|von\s*mises)/i.test(t)) {
    const off = /(关闭|隐藏|取消|清除|off|hide|disable)/i.test(t);
    const cmd = makeBaseSignal(raw, 'overlay_fea_stress');
    cmd.overlays = { fea: !off };
    if (!off) {
      cmd.explode = { ratio: 0, scope: 'all' };
      cmd.wing_targets = {
        LF: { sweep_deg: 0 },
        RF: { sweep_deg: 0 },
        LR: { sweep_deg: 0 },
        RR: { sweep_deg: 0 }
      };
      cmd.camera_preset = 'wing_top';
      cmd.summary = '叠加翼脉 CalculiX von Mises 弯矩应力云图 + 切换翼面俯视视角';
    } else {
      cmd.summary = '关闭翼脉 CalculiX 应力云图，恢复原厂 PBR 材质';
    }
    return { ok: true, command: cmd };
  }

  // 8. Cross-Section Clipping Plane
  if (/(剖切|纵剖|横剖|水平剖|剖面|section|clip|slice\s*plane)/i.test(t)) {
    const off = /(关闭|取消|清除|隐藏|off|close|disable)/i.test(t);
    const cmd = makeBaseSignal(raw, 'section_plane');
    cmd.relative = true;
    let axis = 'x';
    if (off) axis = 'off';
    else if (/(水平|y\b|水平剖)/i.test(t)) axis = 'y';
    else if (/(横剖|z\b)/i.test(t)) axis = 'z';
    else axis = 'x';
    const rawPos = extractNumber(t, 0.08);
    const pos = Math.max(-1, Math.min(1, Math.abs(rawPos) > 1 ? rawPos / 100 : rawPos));
    cmd.section_plane = { axis, pos };
    if (!off) {
      cmd.module = 'model';
      cmd.camera_preset = 'thorax';
      cmd.summary = `开启 ${axis.toUpperCase()} 轴三维实时剖切面 (pos=${pos.toFixed(2)}) 透视胸腔内部`;
    } else {
      cmd.summary = '关闭三维剖切面';
    }
    return { ok: true, command: cmd };
  }

  // 9. Explode scopes
  if (/(拆开|拆解|爆炸|分离|展开翼膜|explode|disassemble|reassemble|重组|合拢外甲)/i.test(t)) {
    const close = /(重组|合拢|复原|还原|收起拆解|reassemble|collapse)/i.test(t);
    const cmd = makeBaseSignal(raw, 'set_explode');
    let scope = 'all';
    let cam = 'hero';
    if (/(翼脉|翼膜|膜|vein|membrane)/i.test(t)) { scope = 'wing_veins'; cam = 'wing_top'; }
    else if (/(外甲|胸甲|cowl|thorax)/i.test(t)) { scope = 'thorax_cowl'; cam = 'thorax'; }
    else if (/(齿轮|传动|曲柄|drive|gear)/i.test(t)) { scope = 'drive_gears'; cam = 'thorax'; }
    else if (/(腹|尾|abdomen|tail)/i.test(t)) { scope = 'abdomen'; cam = 'tail'; }
    else if (/(眼|头|光学|head|optic|eye)/i.test(t)) { scope = 'head_optics'; cam = 'front'; }
    else if (/(足|腿|leg)/i.test(t)) { scope = 'legs'; cam = 'hero'; }
    else if (/(翼|翅|wing)/i.test(t)) { scope = 'wings'; cam = 'wing_top'; }

    const pct = extractNumber(t, null);
    const isRelExp = /(再|继续|增加|加大|多|more|\+)/i.test(t) && !/(到|至|设为|为|set\s*to)/i.test(t);
    let ratio;
    if (close) {
      ratio = 0;
    } else if (isRelExp && pct !== null) {
      const d = pct > 1 ? pct / 100 : pct;
      ratio = Math.min(1, Math.max(0, (currentState?.exploded_ratio ?? 0) + d));
    } else {
      ratio = pct !== null ? Math.min(1, Math.max(0, pct > 1 ? pct / 100 : pct)) : 0.88;
    }
    cmd.mode = close ? 'orbit' : 'explode';
    cmd.explode = { ratio, scope };
    cmd.camera_preset = close ? 'hero' : cam;
    cmd.summary = close ? '重组整机装配结构' : `精细拆解 [${scope}] 至 ${Math.round(ratio * 100)}%`;
    return { ok: true, command: cmd };
  }

  // 9.5. Full-load / overload multiphysics simulation shortcut
  if (/(满载|满频|超载|极限工况|full\s*load|max\s*load|overload)/i.test(t)) {
    const cmd = makeBaseSignal(raw, 'sim_full_load');
    const isOver = /(超载|过载|24|overload)/i.test(t);
    const f = isOver ? 24.0 : 22.0;
    const lf = isOver ? 1.35 : 1.0;
    cmd.tab = 'sim';
    cmd.module = 'sim';
    cmd.flight = { flying: true, freq_hz: f, phase_deg: 180, stroke_amp_deg: 44, mean_aoa_deg: 20 };
    cmd.sim_params = { freq_hz: f, phase_deg: 180, v_fwd_ms: 0.0, load_factor: lf };
    cmd.overlays = { fea: true, aero: true };
    cmd.summary = isOver
      ? `切换至超载故障工况 f=${f}Hz · 载荷 ${lf}× 并触发安全告警 + 应力/LEV 云图`
      : `切换至 22 Hz 满载反相悬停仿真工况 + 叠加 CalculiX 应力与 LEV 升力云图`;
    return { ok: true, command: cmd };
  }

  // 9.6. Parametric CAD sizing commands (e.g. 翼展增大到 380 / 弦长调到 1.4 / 主梁加厚)
  if (/(参数化|翼展|展长|弦长|主梁|壁厚|曲柄臂|parametric|wingspan|chord|spar\s*wall)/i.test(t)) {
    const cmd = makeBaseSignal(raw, 'parametric_cad');
    cmd.tab = 'parametric';
    cmd.relative = true;
    const curP = currentState?.parametric || { R_FW_mm: 164, chord_scale: 1.32, spar_root_h_mm: 2.6, spar_wall_mm: 0.35, crank_a_mm: 4.2 };
    const nextP = { ...curP };
    const num = extractNumber(t, null);
    if (/(翼展|展长|wingspan)/i.test(t)) {
      if (num !== null && num > 260) nextP.R_FW_mm = Math.min(184, Math.max(140, (num - 32) / 2));
      else if (num !== null && num >= 140 && num <= 190) nextP.R_FW_mm = num;
      else nextP.R_FW_mm = Math.min(184, Math.max(140, curP.R_FW_mm + (/(缩|减|短|小)/i.test(t) ? -8 : 8)));
    } else if (/(弦长|chord)/i.test(t)) {
      nextP.chord_scale = num !== null && num >= 0.9 && num <= 1.6 ? num : Math.min(1.5, Math.max(1.0, +(curP.chord_scale + (/(缩|减|窄|小)/i.test(t) ? -0.1 : 0.1)).toFixed(2)));
    } else if (/(壁厚|wall)/i.test(t)) {
      nextP.spar_wall_mm = num !== null && num >= 0.2 && num <= 0.6 ? num : Math.min(0.5, Math.max(0.25, +(curP.spar_wall_mm + (/(减|薄)/i.test(t) ? -0.05 : 0.05)).toFixed(2)));
    } else if (/(主梁|spar)/i.test(t)) {
      nextP.spar_root_h_mm = num !== null && num >= 1.6 && num <= 3.5 ? num : Math.min(3.2, Math.max(1.8, +(curP.spar_root_h_mm + (/(减|降|矮)/i.test(t) ? -0.2 : 0.2)).toFixed(2)));
    } else if (/(曲柄|crank)/i.test(t)) {
      nextP.crank_a_mm = num !== null && num >= 3.2 && num <= 5.2 ? num : Math.min(5.0, Math.max(3.4, +(curP.crank_a_mm + (/(减|短)/i.test(t) ? -0.3 : 0.3)).toFixed(2)));
    }
    cmd.parametric = nextP;
    cmd.summary = `参数化建模更新: R_FW=${nextP.R_FW_mm.toFixed(1)}mm, chord=${nextP.chord_scale.toFixed(2)}×, spar_h=${nextP.spar_root_h_mm.toFixed(2)}mm, wall=${nextP.spar_wall_mm.toFixed(2)}mm`;
    return { ok: true, command: cmd };
  }

  // 10. Overlay toggles (Avatar / Collision Proxy / Aero LEV / Cp Pressure / 6-DoF Stability)
  if (/(碰撞代理|碰撞体|包络|collision|proxy)/i.test(t)) {
    const off = /(关闭|隐藏|取消|off|hide|disable)/i.test(t);
    const cmd = makeBaseSignal(raw, 'set_overlay');
    cmd.relative = true;
    cmd.overlays = { collision: !off };
    cmd.transition_ms = 260;
    cmd.summary = off ? '隐藏碰撞代理胶囊包络' : '开启半透明碰撞代理胶囊 (URDF 干涉包络)';
    return { ok: true, command: cmd };
  }
  if (/(压力分布|压差|cp\b|pressure)/i.test(t)) {
    const off = /(关闭|隐藏|取消|off|hide|disable)/i.test(t);
    const cmd = makeBaseSignal(raw, 'set_overlay');
    cmd.relative = true;
    cmd.overlays = { cp: !off };
    cmd.transition_ms = 260;
    cmd.summary = off ? '关闭翼面压力分布 Cp 着色' : '开启翼面气动压力分布 Cp 云图';
    return { ok: true, command: cmd };
  }
  if (/(稳态|重心|6-?dof|stability|cog|col)/i.test(t)) {
    const off = /(关闭|隐藏|取消|off|hide|disable)/i.test(t);
    const cmd = makeBaseSignal(raw, 'set_overlay');
    cmd.relative = true;
    cmd.overlays = { stability: !off };
    cmd.transition_ms = 260;
    cmd.summary = off ? '关闭 6-DoF 重心与支撑稳态叠加' : '开启 6-DoF 重心 CoG/升力中心 CoL 与悬停稳态包络';
    return { ok: true, command: cmd };
  }
  if (/(骨架|骨骼|avatar|skeleton)/i.test(t)) {
    const off = /(关闭|隐藏|取消|off|hide|disable)/i.test(t);
    const cmd = makeBaseSignal(raw, 'set_overlay');
    cmd.relative = true;
    cmd.overlays = { avatar: !off };
    cmd.transition_ms = 300;
    cmd.summary = off ? '隐藏通用扑翼骨架 Avatar' : '开启通用扑翼运动学骨架 Avatar';
    return { ok: true, command: cmd };
  }
  if (/(气动|升力|矢量|尾流|尾涡|涡|lev|aero|wake|vector)/i.test(t)) {
    const off = /(关闭|隐藏|取消|off|hide|disable)/i.test(t);
    const cmd = makeBaseSignal(raw, 'set_overlay');
    cmd.relative = true;
    cmd.overlays = { aero: !off };
    cmd.transition_ms = 300;
    cmd.summary = off ? '隐藏气动 LEV 升力矢量与尾涡' : '开启实时气动 LEV 升力矢量与下洗尾涡流线';
    return { ok: true, command: cmd };
  }

  // 11. Relative / parametric Wing Joint Control (ZERO-SNAP preservation of dragged joints!)
  let targetWings = detectTargetWings(t);
  const hasJointVerb = /(抬高|抬起|上抬|提高|升高|压低|降低|下压|放下|攻角|扭转|俯仰|倾角|后掠|旋转|转|展开|收拢|flap|raise|lift|lower|drop|aoa|pitch|twist|sweep|rotate|度|°)/i.test(t);
  // Generic relative posture delta fallback (e.g. "在当前姿态基础上再抬高或旋转 15 度") -> apply to active/selected wing or forewings LF/RF
  if (targetWings.length === 0 && hasJointVerb && !/(腹尾|腹部|尾巴|abdomen|tail|相位|频率|hz|剖切)/i.test(t)) {
    const sel = String(currentState?.selected_part_id || '');
    const mSel = sel.match(/\b(LF|RF|LR|RR)\b/);
    targetWings = mSel ? [mSel[1]] : ['LF', 'RF'];
  }
  if (targetWings.length > 0 && hasJointVerb) {
    const cmd = makeBaseSignal(raw, 'relative_joint_delta');
    const mag = Math.abs(extractNumber(t, 12));
    const isRelative = /(再|当前姿态|基础上|增加|提高|抬高|抬起|上抬|压低|降低|下压|减少|减小|加|减|旋转|more|raise|lift|lower|drop|increase|decrease|\+|-)/i.test(t)
      && !/(设到|设为|改为|调到|set\s*to)/i.test(t);
    const isAoA = /(攻角|扭转|迎角|俯仰|aoa|pitch|twist)/i.test(t);
    const isSweep = /(后掠|折拢|收拢|展开|sweep|fold)/i.test(t);
    const isNeg = /(压低|降低|下压|放下|减少|减小|向下|下俯|lower|drop|decrease|down)/i.test(t);
    const signedVal = isNeg ? -mag : mag;

    cmd.relative = isRelative;
    cmd.transition_ms = 580;
    cmd.flight = { flying: false };

    if (isRelative) {
      cmd.wing_deltas = {};
      for (const id of targetWings) {
        cmd.wing_deltas[id] = {};
        if (isAoA) cmd.wing_deltas[id].pitch_deg = signedVal;
        else if (isSweep) cmd.wing_deltas[id].sweep_deg = signedVal;
        else cmd.wing_deltas[id].flap_deg = signedVal;
      }
      const fieldCn = isAoA ? '攻角 AoA' : (isSweep ? '后掠角' : '扑动抬升角');
      cmd.summary = `相对调整 ${targetWings.join('/')} ${fieldCn} ${signedVal >= 0 ? '+' : ''}${signedVal}° (保留其余拖拽姿态)`;
    } else {
      cmd.wing_targets = {};
      const exactVal = extractNumber(t, 0);
      for (const id of targetWings) {
        cmd.wing_targets[id] = {};
        if (isAoA) cmd.wing_targets[id].pitch_deg = exactVal;
        else if (isSweep) cmd.wing_targets[id].sweep_deg = exactVal;
        else cmd.wing_targets[id].flap_deg = exactVal;
      }
      const fieldCn = isAoA ? '攻角 AoA' : (isSweep ? '后掠角' : '扑动角');
      cmd.summary = `设定 ${targetWings.join('/')} ${fieldCn} = ${exactVal}°`;
    }
    return { ok: true, command: cmd };
  }

  // 12. Relative / parametric Abdomen Control
  if (/(腹尾|腹部|尾巴|尾段|尾部|abdomen|tail)/i.test(t) && /(弯|抬|降|下|上|偏|左|右|摆|配平|pitch|yaw|bend|curve|up|down|left|right|度|°)/i.test(t)) {
    const cmd = makeBaseSignal(raw, 'relative_joint_delta');
    const mag = Math.abs(extractNumber(t, 10));
    const isYaw = /(左|右|偏航|摆|left|right|yaw)/i.test(t);
    const isNeg = isYaw ? /(右|right)/i.test(t) : /(下|降|低|垂|收|down|drop)/i.test(t);
    const isRelative = /(再|继续|增加|减少|弯|抬|降|偏|more|bend|curve|down|up|left|right)/i.test(t)
      && !/(设到|设为|改为|调到|set\s*to)/i.test(t);
    const signedTotal = isNeg ? -mag : mag;

    cmd.relative = isRelative;
    cmd.transition_ms = 600;
    const d1 = +(signedTotal * 0.35).toFixed(2);
    const d2 = +(signedTotal * 0.35).toFixed(2);
    const d3 = +(signedTotal - d1 - d2).toFixed(2);

    const key = isYaw ? 'yaw_deg' : 'pitch_deg';
    if (isRelative) {
      cmd.abdomen_deltas = {
        seg1: { [key]: d1 },
        seg2: { [key]: d2 },
        seg3: { [key]: d3 }
      };
      cmd.summary = `腹尾相对${isYaw ? '偏航' : '俯仰'} ${signedTotal >= 0 ? '+' : ''}${signedTotal}° (三节分配 ${d1}°/${d2}°/${d3}°)`;
    } else {
      cmd.abdomen_targets = {
        seg1: { [key]: d1 },
        seg2: { [key]: d2 },
        seg3: { [key]: d3 }
      };
      cmd.summary = `腹尾${isYaw ? '偏航' : '俯仰'}配平至 ${signedTotal}°`;
    }
    return { ok: true, command: cmd };
  }

  // 13. Flight Parameters: Phase offset / Frequency / Start / Stop flapping / Load factor
  if (/(相位|phase|频率|freq|hz|扑翼|起飞|停止扑翼|停机|flap|fly|stop|载荷|过载)/i.test(t)) {
    const cmd = makeBaseSignal(raw, 'set_flight_params');
    cmd.relative = true;
    cmd.flight = {};
    const parts = [];
    if (/(停止|暂停|停机|stop|pause)/i.test(t)) {
      cmd.flight.flying = false;
      cmd.flight.freq_hz = 0;
      parts.push('停止扑翼');
    } else {
      const phaseMatch = t.match(/(?:相位差?|phase)[^\d+-]*([+-]?\d+(?:\.\d+)?)/i);
      const hzMatch = t.match(/(?:频率|freq(?:uency)?)[^\d+-]*(\d+(?:\.\d+)?)|(\d+(?:\.\d+)?)\s*hz/i);
      if (phaseMatch) {
        const ph = ((parseFloat(phaseMatch[1]) % 360) + 360) % 360;
        cmd.flight.phase_deg = ph;
        parts.push(`相位差 Δφ=${ph}°`);
      }
      if (hzMatch) {
        const f = Math.min(24, Math.max(0, parseFloat(hzMatch[1] ?? hzMatch[2])));
        cmd.flight.freq_hz = f;
        cmd.flight.flying = f > 0.05;
        parts.push(`频率 f=${f}Hz`);
      }
      if (!phaseMatch && !hzMatch) {
        cmd.flight.flying = true;
        cmd.flight.freq_hz = (currentState?.freq_hz > 1 ? currentState.freq_hz : 18.0);
        parts.push(`启动扑翼 (${cmd.flight.freq_hz}Hz)`);
      }
    }
    cmd.transition_ms = 550;
    cmd.summary = parts.join(' · ');
    return { ok: true, command: cmd };
  }

  // 14. Interaction Mode Switching
  if (/(轨道|观察模式|orbit)/i.test(t)) {
    const cmd = makeBaseSignal(raw, 'set_mode');
    cmd.module = 'model';
    cmd.mode = 'orbit';
    cmd.summary = '切换至轨道观察模式 (orbit)';
    return { ok: true, command: cmd };
  }
  if (/(整机拖拽|自由移动|drag_whole)/i.test(t)) {
    const cmd = makeBaseSignal(raw, 'set_mode');
    cmd.module = 'model';
    cmd.mode = 'drag_whole';
    cmd.summary = '切换至 6-DoF 整机拖拽模式 (drag_whole)';
    return { ok: true, command: cmd };
  }
  if (/(翼尾拖拽|部件拖拽|自由拖拽|drag_part|ik)/i.test(t)) {
    const cmd = makeBaseSignal(raw, 'set_mode');
    cmd.module = 'model';
    cmd.mode = 'drag_part_ik';
    cmd.summary = '切换至翼尾自由拖拽模式 (drag_part_ik)';
    return { ok: true, command: cmd };
  }

  // 15. Camera Presets
  if (/(俯视|顶视|wing_top|top)/i.test(t)) {
    const cmd = makeBaseSignal(raw, 'camera_preset');
    cmd.camera_preset = 'wing_top';
    cmd.summary = '切换相机至翼面俯视视角';
    return { ok: true, command: cmd };
  }
  if (/(胸腔视角|齿轮视角|thorax)/i.test(t)) {
    const cmd = makeBaseSignal(raw, 'camera_preset');
    cmd.camera_preset = 'thorax';
    cmd.summary = '切换相机至胸腔齿轮特写视角';
    return { ok: true, command: cmd };
  }
  if (/(尾部视角|腹尾视角|tail)/i.test(t)) {
    const cmd = makeBaseSignal(raw, 'camera_preset');
    cmd.camera_preset = 'tail';
    cmd.summary = '切换相机至腹尾配平视角';
    return { ok: true, command: cmd };
  }
  if (/(正视|复眼视角|front)/i.test(t)) {
    const cmd = makeBaseSignal(raw, 'camera_preset');
    cmd.camera_preset = 'front';
    cmd.summary = '切换相机至双目复眼正视视角';
    return { ok: true, command: cmd };
  }

  const fallback = makeBaseSignal(raw, 'unrecognized');
  fallback.summary = '未匹配特定动作，请尝试“前后翼反相 180 度高频悬停”或“播放分步装配并预览切片与刀路”';
  return { ok: false, error: fallback.summary, command: fallback };
}
