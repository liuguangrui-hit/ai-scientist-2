// Pure-Frontend Deterministic Natural Language Controller & ControlSignal Compiler (v2.0)
// Supports 5+ signature Chinese engineering commands, relative post-drag increments (KQA-05 zero-jump),
// parametric CAD dimension commands, and unified 4-tab routing.

import { ENGINE_PARAMS, DEFAULT_PARAMETRIC_DIMS, wrapDeg, clippingMmToRatio } from './params.js?v=2.0';

export const SIGNATURE_PROMPTS = [
  {
    id: 'tdc_valves',
    shortLabel: '1缸上止点+气门',
    text: '把曲轴精确摇到第 1 缸上止点点火瞬间并高亮进排气门',
  },
  {
    id: 'slowmo_cycle',
    shortLabel: '1000转四冲程',
    text: '以 1000 转慢动作透视展示八缸四冲程完整循环',
  },
  {
    id: 'redline_fea',
    shortLabel: '7500红线+云图',
    text: '拉高到 7500 转红线并叠加连杆峰值拉压应力与缸盖热力云图',
  },
  {
    id: 'isolate_cyl1',
    shortLabel: '隔离拆解1缸',
    text: '单独隔离拆解第 1 缸活塞连杆与曲轴颈',
  },
  {
    id: 'skeleton_bvh_clip3',
    shortLabel: '骨架+剖切3缸',
    text: '开启骨架线架与碰撞代理并剖切至第 3 缸中心',
  },
  {
    id: 'step_45',
    shortLabel: '再向前摇转45°',
    text: '再向前摇转 45 度',
  },
];

function extractNumber(text, regex) {
  const m = text.match(regex);
  if (!m) return null;
  const v = parseFloat(m[1]);
  return Number.isFinite(v) ? v : null;
}

function makeSignal(intent, patch) {
  return {
    schema_version: '2.0',
    source: 'nl_compiler_static',
    timestamp_iso: new Date().toISOString(),
    intent,
    patch,
  };
}

export function parseNaturalLanguage(rawText, currentState = {}) {
  const text = String(rawText || '').trim();
  const lower = text.toLowerCase();
  const patch = {};
  const actions = [];

  if (!text) {
    return {
      ok: false,
      command_text: text,
      summary: '请输入自然语言控制指令',
      control_signal: makeSignal('empty', {}),
    };
  }

  // ── Signature 1: Cyl 1 Firing TDC + Highlight Intake/Exhaust Valves ──
  if (
    (/上止点|tdc|点火瞬间/.test(lower) && /(第\s*1\s*缸|1\s*缸|cyl\s*1)/.test(lower)) ||
    (/高亮.*气门|进排气门/.test(lower) && /上止点|点火|tdc/.test(lower))
  ) {
    Object.assign(patch, {
      playing: false,
      crank_angle_deg: 0,
      focused_cylinder: 1,
      isolated_cylinder: null,
      exploded_ratio: 0,
      clipping_axis: 'off',
      assembly_mode: false,
      block_mode: 'glass',
      interaction_mode: 'drag_part_ik',
      highlighted_valves: { cylinder: 1, intake: true, exhaust: true },
      fea_stress_overlay: false,
      fea_thermal_overlay: false,
      camera_preset: 'cyl1_valves',
    });
    return {
      ok: true,
      command_text: text,
      summary: '已锁定曲轴至第 1 缸点火上止点 (0.0°)，轮廓高亮第 1 缸进排气门',
      control_signal: makeSignal('signature_cyl1_tdc_valves', patch),
    };
  }

  // ── Signature 2: 1000 RPM Slow-Motion X-Ray 8-Cylinder 4-Stroke Cycle ──
  if (
    (/1000\s*(转|rpm)/.test(lower) && /(慢动作|透视|四冲程|完整循环|slow)/.test(lower)) ||
    (/(慢动作|透视).*(八缸|四冲程|循环)/.test(lower))
  ) {
    Object.assign(patch, {
      playing: true,
      rpm: 1000,
      load_pct: 100,
      slow_motion_scale: 0.04,
      block_mode: 'glass',
      isolated_cylinder: null,
      exploded_ratio: 0,
      clipping_axis: 'off',
      assembly_mode: false,
      highlighted_valves: null,
      fea_stress_overlay: false,
      fea_thermal_overlay: false,
      interaction_mode: 'drag_part_ik',
      camera_preset: 'hero',
    });
    return {
      ok: true,
      command_text: text,
      summary: '已切至 1000 RPM (1/25 慢动作) 透明缸体，按 1-8-4-3-6-5-7-2 演示八缸四冲程循环',
      control_signal: makeSignal('signature_slowmo_four_stroke', patch),
    };
  }

  // ── Signature 3: 7500 RPM Redline + Conrod Stress & Head Thermal FEA Clouds ──
  if (
    (/7500|红线|redline|满载仿真/.test(lower) && /(应力|热力|云图|stress|thermal|fea|仿真)/.test(lower)) ||
    (/(连杆.*应力|峰值拉压)/.test(lower) && /(热力|缸盖|云图)/.test(lower))
  ) {
    Object.assign(patch, {
      active_tab: 'sim',
      playing: true,
      rpm: 7500,
      load_pct: 100,
      slow_motion_scale: 0.012,
      block_mode: 'glass',
      isolated_cylinder: null,
      exploded_ratio: 0,
      clipping_axis: 'off',
      assembly_mode: false,
      highlighted_valves: null,
      fea_design_rev: 'v2',
      fea_stress_overlay: true,
      fea_thermal_overlay: true,
      interaction_mode: 'drag_part_ik',
      camera_preset: 'hero',
    });
    return {
      ok: true,
      command_text: text,
      summary: '已拉高至 7500 RPM 红线满载，叠加 4340 强化连杆应力云图与活塞/缸盖热力云图',
      control_signal: makeSignal('signature_redline_fea_clouds', patch),
    };
  }

  // ── Signature 4: Isolate & Disassemble Cyl 1 Piston, Conrod & Crankpin ──
  if (
    (/(隔离|单独|拆解)/.test(lower) && /(第\s*1\s*缸|1\s*缸|cyl\s*1)/.test(lower) && /(活塞|连杆|曲轴颈|拆解|隔离)/.test(lower))
  ) {
    Object.assign(patch, {
      playing: false,
      isolated_cylinder: 1,
      focused_cylinder: 1,
      exploded_ratio: 0.58,
      clipping_axis: 'off',
      assembly_mode: false,
      interaction_mode: 'explode',
      highlighted_valves: null,
      camera_preset: 'cyl',
    });
    return {
      ok: true,
      command_text: text,
      summary: '已单独隔离第 1 缸并展开 58% 拆解视图，聚焦活塞、活塞销、4340 连杆与 1 号曲柄销',
      control_signal: makeSignal('signature_isolate_cyl1_teardown', patch),
    };
  }

  // ── Signature 5: Skeleton Wireframe + BVH Collision Proxy + Section Clip ──
  if (
    (/(骨架|线架|skeleton|avatar)/.test(lower) && /(碰撞|代理|bvh|proxy)/.test(lower) && /(剖切|section|切)/.test(lower))
  ) {
    const targetCyl = extractNumber(lower, /(?:第\s*|cyl\s*|c)(\d)\s*缸?/) || 3;
    const cylMeta = ENGINE_PARAMS.cylinders[Math.max(0, Math.min(7, Math.round(targetCyl) - 1))];
    const ratio = Number(clippingMmToRatio('z', cylMeta.z_mm).toFixed(4));
    Object.assign(patch, {
      active_tab: 'control',
      show_avatar_skeleton: true,
      show_bvh_proxies: true,
      clipping_axis: 'z',
      clipping_ratio: ratio,
      focused_cylinder: cylMeta.id,
      isolated_cylinder: null,
      exploded_ratio: 0,
      assembly_mode: false,
      block_mode: 'glass',
      camera_preset: 'hero',
    });
    return {
      ok: true,
      command_text: text,
      summary: `已开启骨架线架与 BVH 碰撞代理（0 穿模），并沿 Z 轴剖切至第 ${cylMeta.id} 缸中心 (Z=${cylMeta.z_mm} mm)`,
      control_signal: makeSignal('signature_skeleton_bvh_clip', patch),
    };
  }

  // ── Reset All ──
  if (/^(重置|复位|恢复默认|reset)$/.test(lower) || /重置视角|恢复初始|全部复位|恢复默认尺寸/.test(lower)) {
    Object.assign(patch, {
      playing: true,
      rpm: 1000,
      load_pct: 100,
      slow_motion_scale: 0.04,
      exploded_ratio: 0,
      clipping_axis: 'off',
      clipping_ratio: 0.5,
      assembly_mode: false,
      isolated_cylinder: null,
      focused_cylinder: 1,
      selected_part: null,
      block_mode: 'glass',
      show_avatar_skeleton: false,
      show_bvh_proxies: false,
      fea_stress_overlay: false,
      fea_thermal_overlay: false,
      fea_design_rev: 'v2',
      highlighted_valves: null,
      lighting_mode: 'upgraded',
      interaction_mode: 'drag_part_ik',
      parametric_dims: { ...DEFAULT_PARAMETRIC_DIMS },
      whole_body_transform: { position: [0, 0, 0], rotation_deg: [0, 0, 0] },
      camera_preset: 'hero',
    });
    return {
      ok: true,
      command_text: text,
      summary: '已重置 Torvane V8 工程工作台至 G19 默认尺寸与 1000 RPM 运行状态',
      control_signal: makeSignal('reset_all', patch),
    };
  }

  // ── Online Parametric CAD Dimension Commands ──
  const paramPatch = {};
  const boreVal = extractNumber(lower, /(?:缸径|bore)[^\d]{0,8}(\d+(?:\.\d+)?)\s*(?:mm|毫米)?/);
  if (boreVal !== null) {
    paramPatch.bore_mm = Math.max(82.0, Math.min(94.0, boreVal));
    actions.push(`缸径 BORE_MM 调整为 ${paramPatch.bore_mm} mm`);
  }
  const strokeVal = extractNumber(lower, /(?:行程|stroke)[^\d]{0,8}(\d+(?:\.\d+)?)\s*(?:mm|毫米)?/);
  if (strokeVal !== null) {
    paramPatch.stroke_mm = Math.max(74.0, Math.min(90.0, strokeVal));
    actions.push(`行程 STROKE_MM 调整为 ${paramPatch.stroke_mm} mm`);
  }
  const conrodLVal = extractNumber(lower, /(?:连杆长度|中心距|conrod_l)[^\d]{0,8}(\d+(?:\.\d+)?)\s*(?:mm|毫米)?/);
  if (conrodLVal !== null) {
    paramPatch.conrod_length_mm = Math.max(135.0, Math.min(155.0, conrodLVal));
    actions.push(`连杆中心距 CONROD_L_MM 调整为 ${paramPatch.conrod_length_mm} mm`);
  }
  const webVal = extractNumber(lower, /(?:腹板|web)[^\d]{0,8}(\d+(?:\.\d+)?)\s*(?:mm|毫米)?/);
  if (webVal !== null) {
    paramPatch.web_thickness_mm = Math.max(3.2, Math.min(8.5, webVal));
    actions.push(`连杆腹板厚 CONROD_WEB_T 调整为 ${paramPatch.web_thickness_mm} mm`);
  }
  const hMidVal = extractNumber(lower, /(?:截面高|工字高|h_mid)[^\d]{0,8}(\d+(?:\.\d+)?)\s*(?:mm|毫米)?/);
  if (hMidVal !== null) {
    paramPatch.section_height_mid_mm = Math.max(18.5, Math.min(30.0, hMidVal));
    actions.push(`连杆截面高 CONROD_H_MID 调整为 ${paramPatch.section_height_mid_mm} mm`);
  }
  if (Object.keys(paramPatch).length > 0) {
    patch.active_tab = 'cad';
    patch.parametric_dims = { ...(currentState.parametric_dims || DEFAULT_PARAMETRIC_DIMS), ...paramPatch };
  }

  // ── Relative crank rotation ("再向前摇转 45 度", "再转 30 度", "往回转 30 度") ──
  if (/(再|继续|向前|往前|顺时针|往回|向后|逆时针|\+|-)[\s\S]{0,12}(\d+(?:\.\d+)?)\s*(度|°|deg)/.test(lower)) {
    const degVal = extractNumber(lower, /(\d+(?:\.\d+)?)\s*(?:度|°|deg)/);
    if (degVal !== null) {
      const isBack = /(往回|向后|逆时针|回转|减|-)/.test(lower);
      const delta = isBack ? -degVal : degVal;
      const baseAngle = Number(currentState.crank_angle_deg) || 0;
      const nextAngle = wrapDeg(baseAngle + delta, 720);
      patch.playing = false;
      patch.crank_angle_deg = Number(nextAngle.toFixed(2));
      actions.push(`曲轴基于当前角 ${baseAngle.toFixed(1)}° ${delta >= 0 ? '正向' : '反向'}增量旋转 ${Math.abs(delta)}° → ${patch.crank_angle_deg}°`);
    }
  } else if (/(曲轴|摇到|转到|相位|angle|crank)[\s\S]{0,12}(\d+(?:\.\d+)?)\s*(度|°|deg)/.test(lower)) {
    const degVal = extractNumber(lower, /(\d+(?:\.\d+)?)\s*(?:度|°|deg)/);
    if (degVal !== null) {
      patch.playing = false;
      patch.crank_angle_deg = Number(wrapDeg(degVal, 720).toFixed(2));
      actions.push(`曲轴定位至 ${patch.crank_angle_deg}°`);
    }
  }

  // ── Relative Explode Increment ("再展开 20%", "再收起 15%") ──
  if (/(再展开|再拆开|增加爆炸|再爆炸|再收起|缩小爆炸)[^\d]{0,8}(\d{1,3})\s*%?/.test(lower)) {
    const deltaPct = extractNumber(lower, /(\d{1,3})\s*%?/);
    if (deltaPct !== null) {
      const isShrink = /收起|缩小/.test(lower);
      const cur = Number(currentState.exploded_ratio || 0);
      const next = Math.max(0, Math.min(1, cur + (isShrink ? -deltaPct : deltaPct) / 100));
      patch.exploded_ratio = Number(next.toFixed(2));
      if (next > 0) patch.interaction_mode = 'explode';
      actions.push(`爆炸拆解比例基于当前 ${Math.round(cur * 100)}% ${isShrink ? '收起' : '增加'} ${deltaPct}% → ${Math.round(next * 100)}%`);
    }
  } else {
    const expPct = extractNumber(lower, /(?:爆炸|拆解|展开|explode)[^\d]{0,8}(\d{1,3})\s*%?/);
    if (expPct !== null) {
      patch.exploded_ratio = Math.max(0, Math.min(1, expPct / 100));
      if (patch.exploded_ratio > 0) patch.interaction_mode = 'explode';
      actions.push(`爆炸拆解比例设为 ${Math.round(patch.exploded_ratio * 100)}%`);
    } else if (/合拢|收起拆解|装配完成|assemble/.test(lower)) {
      patch.exploded_ratio = 0;
      actions.push('合拢整机装配');
    } else if (/爆炸|拆解|explode/.test(lower) && patch.exploded_ratio === undefined) {
      patch.exploded_ratio = 0.6;
      patch.interaction_mode = 'explode';
      actions.push('展开 60% 爆炸拆解视图');
    }
  }

  // Play / Pause
  if (/暂停|停止|pause|stop/.test(lower)) {
    patch.playing = false;
    actions.push('暂停曲轴运转');
  } else if (/播放|运行|启动|继续转|play|run|resume/.test(lower) && patch.playing === undefined) {
    patch.playing = true;
    actions.push('恢复运转');
  }

  // RPM & Load
  const rpmMatch = extractNumber(lower, /(\d{3,4})\s*(?:转|rpm)/);
  if (rpmMatch !== null) {
    patch.rpm = Math.max(400, Math.min(8200, Math.round(rpmMatch)));
    actions.push(`转速设为 ${patch.rpm} RPM`);
  } else if (/超速|过载|8200/.test(lower)) {
    patch.rpm = 8200;
    patch.active_tab = 'sim';
    actions.push('拉高至 8200 RPM 超速工况以检验告警');
  } else if (/怠速|idle/.test(lower)) {
    patch.rpm = 800;
    actions.push('切换至 800 RPM 怠速');
  } else if (/红线|redline|最高转速/.test(lower)) {
    patch.rpm = 7500;
    actions.push('拉高至 7500 RPM 红线');
  }

  const loadMatch = extractNumber(lower, /(?:负荷|油门|节气门|load|throttle)[^\d]{0,6}(\d{2,3})\s*%?/);
  if (loadMatch !== null) {
    patch.load_pct = Math.max(25, Math.min(100, Math.round(loadMatch)));
    actions.push(`负荷设为 ${patch.load_pct}%`);
  }

  // Real 3D Section Clipping Plane
  if (/关闭剖切|取消剖切|clip off/.test(lower)) {
    patch.clipping_axis = 'off';
    actions.push('关闭 3D 截面剖切');
  } else if (/剖切|剖面|section|clip/.test(lower)) {
    const cylClip = extractNumber(lower, /(?:第\s*|cyl\s*|c)(\d)\s*缸/);
    if (cylClip !== null && cylClip >= 1 && cylClip <= 8) {
      const meta = ENGINE_PARAMS.cylinders[Math.round(cylClip) - 1];
      patch.clipping_axis = 'z';
      patch.clipping_ratio = Number(clippingMmToRatio('z', meta.z_mm).toFixed(4));
      patch.focused_cylinder = meta.id;
      actions.push(`沿 Z 轴剖切至第 ${meta.id} 缸中心 (Z=${meta.z_mm} mm)`);
    } else if (/纵剖|x\s*轴|x剖/.test(lower)) {
      patch.clipping_axis = 'x';
      patch.clipping_ratio = 0.50;
      actions.push('开启 X 轴纵剖面');
    } else if (/横剖|y\s*轴|y剖/.test(lower)) {
      patch.clipping_axis = 'y';
      patch.clipping_ratio = 0.58;
      actions.push('开启 Y 轴横剖面');
    } else {
      const pct = extractNumber(lower, /(?:剖切|section|clip)[^\d]{0,8}(\d{1,3})\s*%?/);
      patch.clipping_axis = 'z';
      patch.clipping_ratio = pct !== null ? Math.max(0, Math.min(1, pct / 100)) : 0.45;
      actions.push(`开启 Z 轴向实时剖切 (${Math.round(patch.clipping_ratio * 100)}%)`);
    }
  }

  // Single cylinder focus or isolation
  const cylNum = extractNumber(lower, /(?:第\s*|cyl\s*|cylinder\s*|c)(\d)\s*缸?/);
  if (cylNum !== null && cylNum >= 1 && cylNum <= 8 && patch.clipping_axis === undefined) {
    patch.focused_cylinder = Math.round(cylNum);
    if (/隔离|单独|isolate/.test(lower)) {
      patch.isolated_cylinder = patch.focused_cylinder;
      patch.camera_preset = 'cyl';
      actions.push(`单独隔离第 ${patch.focused_cylinder} 缸`);
    } else if (/高亮.*气门|进排气门/.test(lower)) {
      patch.highlighted_valves = { cylinder: patch.focused_cylinder, intake: true, exhaust: true };
      actions.push(`高亮第 ${patch.focused_cylinder} 缸进排气门`);
    } else {
      actions.push(`聚焦第 ${patch.focused_cylinder} 缸`);
    }
  } else if (/取消隔离|显示全部|整机|all cylinders/.test(lower)) {
    patch.isolated_cylinder = null;
    actions.push('恢复显示全部 8 缸');
  }

  // Skeleton & BVH Collision Proxy layers
  if (/骨架|线架|skeleton|avatar/.test(lower)) {
    const off = /关闭|隐藏|取消|hide|off/.test(lower);
    patch.show_avatar_skeleton = !off;
    actions.push(off ? '隐藏运动骨架 Avatar' : '开启轻量化运动骨架 Avatar 线架');
  }
  if (/碰撞|代理|bvh|胶囊|proxy/.test(lower)) {
    const off = /关闭|隐藏|取消|hide|off/.test(lower);
    patch.show_bvh_proxies = !off;
    actions.push(off ? '隐藏 BVH 碰撞代理胶囊' : '开启 BVH 碰撞代理胶囊包络');
  }

  // Design rev & FEA overlays
  if (/v1|初版|未加固/.test(lower)) {
    patch.fea_design_rev = 'v1';
    patch.fea_stress_overlay = true;
    patch.active_tab = 'sim';
    actions.push('切换至 v1 未加固初版对比');
  } else if (/v2|加固版/.test(lower)) {
    patch.fea_design_rev = 'v2';
    actions.push('切换至 v2 加固通过版');
  }

  if (/关闭云图|清除云图|隐藏云图|clear fea/.test(lower)) {
    patch.fea_stress_overlay = false;
    patch.fea_thermal_overlay = false;
    actions.push('关闭 3D 应力与热力云图');
  } else {
    if (/应力|stress|von mises/.test(lower)) {
      const off = /关闭|隐藏|取消|hide|off/.test(lower);
      patch.fea_stress_overlay = !off;
      actions.push(off ? '关闭连杆应力云图' : '开启连杆 3D 应力云图');
    }
    if (/热力|温度|thermal|temp/.test(lower)) {
      const off = /关闭|隐藏|取消|hide|off/.test(lower);
      patch.fea_thermal_overlay = !off;
      actions.push(off ? '关闭缸盖/活塞热力云图' : '开启活塞与缸盖 3D 热力云图');
    }
  }

  // Block wall mode
  if (/玻璃|透明|透视|glass|xray/.test(lower)) {
    patch.block_mode = 'glass';
    actions.push('缸壁设为透明透视');
  } else if (/剖窗|cutaway/.test(lower)) {
    patch.block_mode = 'cutaway';
    actions.push('缸壁设为剖窗模式');
  } else if (/实体|不透明|solid/.test(lower)) {
    patch.block_mode = 'solid';
    actions.push('缸壁设为铸铝实体');
  }

  // Lighting mode toggle
  if (/旧灯光|老灯光|legacy|旧版对比/.test(lower)) {
    patch.lighting_mode = 'legacy_compare';
    actions.push('切换至旧版布光对比');
  } else if (/棚拍|升级灯光|新灯光|upgraded|studio/.test(lower)) {
    patch.lighting_mode = 'upgraded';
    actions.push('切换至棚拍修复布光');
  }

  // Interaction modes
  if (/整机拖拽|六自由度|6dof|drag whole/.test(lower)) {
    patch.interaction_mode = 'drag_whole';
    actions.push('切换至 6-DoF 整机拖拽');
  } else if (/轨道|orbit/.test(lower)) {
    patch.interaction_mode = 'orbit';
    actions.push('切换至轨道视角');
  } else if (/曲柄拖拽|连杆拖拽|零件拖拽|ik|手动摇/.test(lower)) {
    patch.interaction_mode = 'drag_part_ik';
    actions.push('切换至曲柄/活塞自由拖拽');
  }

  // Tab / Assembly step switching
  const stepNum = extractNumber(lower, /(?:装配|步骤|step)[^\d]{0,6}(\d)/);
  if (stepNum !== null && stepNum >= 1 && stepNum <= 9) {
    patch.active_tab = 'mfg';
    patch.assembly_mode = true;
    patch.assembly_step = Math.round(stepNum);
    actions.push(`切换至三维分步装配第 ${patch.assembly_step} / 9 步`);
  } else if (/参数化|建模|尺寸/.test(lower) && patch.active_tab === undefined) {
    patch.active_tab = 'cad';
    actions.push('进入参数化建模面板');
  } else if (/多物理|仿真工作台/.test(lower) && patch.active_tab === undefined) {
    patch.active_tab = 'sim';
    actions.push('进入多物理仿真面板');
  } else if (/制造|装配中心|bom|cnc|切片|下载/.test(lower) && patch.active_tab === undefined) {
    patch.active_tab = 'mfg';
    actions.push('进入制造与下载面板');
  }

  // Camera presets
  if (/正视|前面|正脸|front/.test(lower)) {
    patch.camera_preset = 'front';
    actions.push('镜头切至正时前视图');
  } else if (/侧视|侧面|side/.test(lower)) {
    patch.camera_preset = 'side';
    actions.push('镜头切至侧视图');
  } else if (/俯视|顶视|夹角|valley|top/.test(lower)) {
    patch.camera_preset = 'valley';
    actions.push('镜头切至 V 型夹角俯视图');
  } else if (/底盘|底部|油底壳|仰视|underbody|sump/.test(lower)) {
    patch.camera_preset = 'underbody';
    actions.push('镜头切至油底壳底部视角');
  } else if (/斜视|主视角|hero/.test(lower)) {
    patch.camera_preset = 'hero';
    actions.push('镜头切至主斜视角');
  }

  if (actions.length === 0) {
    return {
      ok: false,
      command_text: text,
      summary: `未识别控制意图："${text}"。试试输入 "再向前摇转 45 度"、"再展开 20%"、"把缸径调到 92 mm"、"剖切至第 3 缸中心"。`,
      control_signal: makeSignal('unrecognized', {}),
    };
  }

  return {
    ok: true,
    command_text: text,
    summary: actions.join('；'),
    control_signal: makeSignal('compound_control', patch),
  };
}
