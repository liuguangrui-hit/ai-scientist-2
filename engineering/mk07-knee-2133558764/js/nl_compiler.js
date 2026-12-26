/**
 * MK.07 Bionic Knee — Bilingual (ZH/EN) Natural Language -> ControlSignal JSON Compiler (R2 Unified v2.0)
 * Supports absolute poses, relative incremental deltas (+20 deg / +20% explode after manual drag),
 * biomechanics scenarios, live section clipping, dual Avatar, parametric CAD dimensions & manufacturing previews.
 */

export function compileNaturalLanguage(rawText, liveState = {}) {
  const text = (rawText || '').trim();
  const low = text.toLowerCase();
  const curDeg = liveState?.active_pose_joints?.knee_flexion_deg ?? 25.0;
  const curExp = Math.round((liveState?.exploded_ratio ?? 0) * 100);

  const signal = {
    schema: 'cantus.control_signal.v1',
    timestamp: new Date().toISOString(),
    raw_input: text,
    base_state_deg: Number(curDeg.toFixed(2)),
    intent: 'composite',
    interpolation: 'min_jerk',
    duration_ms: 680,
    actions: []
  };

  if (!text) return { signal, summary: '请输入中文或英文控制指令' };

  // 1. Full Reset
  if (/^(复位|重置|归零|恢复默认|reset|home)$/i.test(text) || /(复位姿态|全部恢复|恢复默认尺寸|reset all)/.test(low)) {
    signal.intent = 'reset_all';
    signal.actions = [
      { type: 'scenario', value: 'stop' },
      { type: 'clip', axis: 'none', pct: 0 },
      { type: 'toolpath', mode: 'none', progress: 0 },
      { type: 'mode', value: 'drag_part_ik' },
      { type: 'explode_pct', target: 0 },
      { type: 'flexion_deg', target: 25.0, relative: false },
      { type: 'reset_whole_body' },
      { type: 'reset_parametric' },
      { type: 'layers_all', visible: true },
      { type: 'overlay', name: 'stress', enabled: false },
      { type: 'overlay', name: 'muscle_activation', enabled: false },
      { type: 'overlay', name: 'callouts', enabled: false },
      { type: 'overlay', name: 'avatar', enabled: false },
      { type: 'view', preset: 'iso' }
    ];
    return { signal, summary: '已恢复默认姿态、参数化尺寸、剖切面、图层与标准视角' };
  }

  // 2. Parametric CAD Dimension Adjustments (Tab 2)
  const thickMatch = text.match(/(?:连杆厚度|截面厚|加厚|减薄|link_beam_thickness|thickness)\D{0,6}(\d+(?:\.\d+)?)\s*(?:mm|毫米)?/i);
  const widthMatch = text.match(/(?:连杆宽度|梁宽|link_beam_width|width)\D{0,6}(\d+(?:\.\d+)?)\s*(?:mm|毫米)?/i);
  const l2Match = text.match(/(?:前连杆|中心距|l2)\D{0,6}(\d+(?:\.\d+)?)\s*(?:mm|毫米)?/i);
  if (thickMatch || widthMatch || l2Match) {
    const dims = {};
    const desc = [];
    if (thickMatch) { dims.link_beam_thickness_mm = parseFloat(thickMatch[1]); desc.push(`厚度=${dims.link_beam_thickness_mm}mm`); }
    if (widthMatch) { dims.link_beam_width_mm = parseFloat(widthMatch[1]); desc.push(`梁宽=${dims.link_beam_width_mm}mm`); }
    if (l2Match) { dims.L2_anterior_mm = parseFloat(l2Match[1]); desc.push(`L2=${dims.L2_anterior_mm}mm`); }
    signal.intent = 'parametric_cad_update';
    signal.actions = [
      { type: 'tab', value: 'parametric' },
      { type: 'parametric_dims', dims },
      { type: 'view', preset: 'fourbar_clean' }
    ];
    return { signal, summary: `已实时重建参数化 3D 四连杆 (${desc.join(' · ')}) 并重算质量与安全系数` };
  }

  // 3. Full-Load / Stair Ascent High-Torque + Stress Cloud
  if (/(上楼|爬楼|楼梯|满载|高载|stair|full\s*load)/.test(low)) {
    signal.intent = 'scenario_stair_ascent';
    signal.actions = [
      { type: 'tab', value: 'sim' },
      { type: 'toolpath', mode: 'none', progress: 0 },
      { type: 'explode_pct', target: 0 },
      { type: 'layers_all', visible: true },
      { type: 'scenario', value: 'stair_ascent' },
      { type: 'overlay', name: 'stress', enabled: true },
      { type: 'overlay', name: 'muscle_activation', enabled: true },
      { type: 'overlay', name: 'avatar', enabled: false },
      { type: 'overlay', name: 'callouts', enabled: false },
      { type: 'view', preset: 'iso' }
    ];
    return { signal, summary: '已启动上楼梯 3×BW (2207 N) 满载工况，叠加股四头肌发力热图与 CalculiX 3D 应力云图' };
  }

  // 4. Level Walking Gait Cycle
  if (/(平地行走|步行|步态|走路|gait|walk)/.test(low)) {
    signal.intent = 'scenario_level_walking';
    signal.actions = [
      { type: 'tab', value: 'sim' },
      { type: 'toolpath', mode: 'none', progress: 0 },
      { type: 'explode_pct', target: 0 },
      { type: 'layers_all', visible: true },
      { type: 'scenario', value: 'level_walking' },
      { type: 'overlay', name: 'callouts', enabled: true },
      { type: 'overlay', name: 'stress', enabled: false },
      { type: 'overlay', name: 'muscle_activation', enabled: true },
      { type: 'view', preset: 'side' }
    ];
    return { signal, summary: '已启动 75 kg 平地步态周期 (0.8–61.9°)，显示站立相 MR 阻尼锁紧与液压活塞行程' };
  }

  // 5. Deep Squat 0-135°
  if (/(深蹲|极限屈膝|squat)/.test(low)) {
    const wantsStatic = /(135|静止|停在|摆到)/.test(low) && !/(演示|循环|播放|cycle|demo)/.test(low);
    signal.intent = wantsStatic ? 'pose_deep_squat' : 'scenario_deep_squat';
    signal.actions = [
      { type: 'tab', value: 'sim' },
      { type: 'explode_pct', target: 0 },
      { type: 'layers_all', visible: true },
      wantsStatic
        ? { type: 'flexion_deg', target: 135, relative: false }
        : { type: 'scenario', value: 'deep_squat' },
      { type: 'overlay', name: 'avatar', enabled: true },
      { type: 'overlay', name: 'muscle_activation', enabled: true },
      { type: 'view', preset: 'side' }
    ];
    return { signal, summary: wantsStatic ? '屈膝至 135° 深蹲极限并显示 J 轨迹瞬心与韧带应变' : '已启动 0–135° 深蹲起立生物力学周期' };
  }

  // 6. Hide muscles & inspect bionic 4-bar linkage
  if (/(隐藏.*肌|藏.*肌|去掉.*肌|只看.*四连杆|单独检查.*四连杆|hide\s*muscle)/.test(low)) {
    signal.intent = 'inspect_4bar_mechanism';
    signal.actions = [
      { type: 'scenario', value: 'stop' },
      { type: 'toolpath', mode: 'none', progress: 0 },
      { type: 'overlay', name: 'stress', enabled: false },
      { type: 'overlay', name: 'muscle_activation', enabled: false },
      { type: 'overlay', name: 'callouts', enabled: false },
      { type: 'layer', name: 'muscle', visible: false },
      { type: 'layer', name: 'frame', visible: true },
      { type: 'layer', name: 'damper', visible: true },
      { type: 'layer', name: 'patella', visible: true },
      { type: 'layer', name: 'bone', visible: true },
      { type: 'layer', name: 'ligament', visible: true },
      { type: 'overlay', name: 'avatar', enabled: true },
      { type: 'view', preset: 'fourbar_clean' }
    ];
    return { signal, summary: '已隐藏人体肌肉层并聚焦仿生多中心四连杆机构与双骨架瞬心线架' };
  }

  // 7. Show muscles back
  if (/(显示.*肌|恢复.*肌|show\s*muscle)/.test(low)) {
    signal.intent = 'show_muscle';
    signal.actions = [{ type: 'layer', name: 'muscle', visible: true }];
    return { signal, summary: '已恢复显示人体肌肉层' };
  }

  // 8. Manufacturing / Clip / Audit
  if (/(cnc|刀路|铣削|机加工|toolpath)/.test(low)) {
    signal.intent = 'mfg_cnc_preview';
    signal.actions = [
      { type: 'scenario', value: 'stop' },
      { type: 'tab', value: 'mfg' },
      { type: 'toolpath', mode: 'cnc', progress: 0.72 },
      { type: 'view', preset: 'toolpath_focus' }
    ];
    return { signal, summary: '已切换制造中心并叠加 Ti-6Al-4V 四连杆三轴 CNC 铣削刀路' };
  }
  if (/(切片|层纹|打印|fdm|slice|3d\s*print)/.test(low)) {
    signal.intent = 'mfg_fdm_preview';
    signal.actions = [
      { type: 'scenario', value: 'stop' },
      { type: 'tab', value: 'mfg' },
      { type: 'toolpath', mode: 'fdm', progress: 0.75 },
      { type: 'view', preset: 'toolpath_focus' }
    ];
    return { signal, summary: '已切换制造中心并加载 PETG-CF 3D 打印切片层纹预览' };
  }
  if (/(装配动画|分步装配|assembly)/.test(low)) {
    signal.intent = 'mfg_assembly_play';
    signal.actions = [
      { type: 'scenario', value: 'stop' },
      { type: 'tab', value: 'mfg' },
      { type: 'assembly_play', enabled: true },
      { type: 'view', preset: 'iso' }
    ];
    return { signal, summary: '已启动 10 步外骨骼膝关节三维分步装配动画' };
  }
  if (/(剖切|剖面|切开|clip|section)/.test(low)) {
    const off = /(关闭|取消|关|off)/.test(low);
    const axis = off ? 'none' : (/(横断|水平|y)/.test(low) ? 'y' : (/(冠状|前后|z)/.test(low) ? 'z' : 'x'));
    signal.intent = 'clip_plane';
    signal.actions = [{ type: 'clip', axis, pct: off ? 0 : 8 }];
    return { signal, summary: off ? '已关闭实时三维剖切面' : `已开启 ${axis.toUpperCase()} 轴实时交互剖切面` };
  }
  if (/(审计|基线|g19|主张|audit)/.test(low)) {
    signal.intent = 'open_audit';
    signal.actions = [{ type: 'audit_modal', enabled: true }];
    return { signal, summary: '已打开 G19 显式参数锁与 CalculiX FEA 防作弊主张核查面板' };
  }

  // 9. Relative Incremental Delta Commands (Seamless bidirectional sync after manual drag!)
  const relExpMore = text.match(/(?:再展开|多展开|再拆开|增加爆炸|explode\s*more)\D{0,4}(\d+(?:\.\d+)?)\s*%?/i);
  if (relExpMore) {
    const delta = parseFloat(relExpMore[1]);
    const target = Math.max(0, Math.min(100, curExp + delta));
    signal.intent = 'relative_explode_delta';
    signal.actions = [{ type: 'explode_pct', target, relative: true, delta, from_pct: curExp }];
    return { signal, summary: `基于当前爆炸 ${curExp}% 增量展开 +${delta}% → ${target.toFixed(0)}%` };
  }
  const relMore = text.match(/(?:再多屈|再屈|多屈|再弯|多弯|再抬高|增加屈膝|flex\s*more|bend\s*more|\+)\s*(\d+(?:\.\d+)?)\s*(?:度|°|deg)?/i);
  if (relMore) {
    const delta = parseFloat(relMore[1]);
    const target = Math.max(0, Math.min(135, curDeg + delta));
    signal.intent = 'relative_flex_delta';
    signal.actions = [
      { type: 'scenario', value: 'stop' },
      { type: 'flexion_deg', target, relative: true, delta, from_deg: curDeg }
    ];
    return { signal, summary: `基于手拖实时角度 ${curDeg.toFixed(1)}° 增量屈膝 +${delta.toFixed(1)}° → ${target.toFixed(1)}°` };
  }
  const relLess = text.match(/(?:再伸直|回伸|少屈|减少屈膝|伸展|降低|extend\s*more|straighten|-)\s*(\d+(?:\.\d+)?)\s*(?:度|°|deg)?/i);
  if (relLess) {
    const delta = parseFloat(relLess[1]);
    const target = Math.max(0, Math.min(135, curDeg - delta));
    signal.intent = 'relative_extend_delta';
    signal.actions = [
      { type: 'scenario', value: 'stop' },
      { type: 'flexion_deg', target, relative: true, delta: -delta, from_deg: curDeg }
    ];
    return { signal, summary: `基于手拖实时角度 ${curDeg.toFixed(1)}° 增量伸展 -${delta.toFixed(1)}° → ${target.toFixed(1)}°` };
  }

  // 10. Composite Absolute Angle / Explode / Overlays / Views
  const absAngle = text.match(/(?:屈膝|弯到|屈到|角度|坐姿|flex\s*to|knee\s*to|set\s*flexion)?\D{0,8}(\d+(?:\.\d+)?)\s*(?:度|°|deg)/i);
  const matched = [];
  const bits = [];
  if (absAngle) {
    const deg = Math.max(0, Math.min(135, parseFloat(absAngle[1])));
    signal.intent = 'set_flexion_pose';
    matched.push({ type: 'scenario', value: 'stop' }, { type: 'flexion_deg', target: deg, relative: false });
    bits.push(`屈膝至 ${deg.toFixed(0)}°`);
  }
  if (/(标出|标注|位移|髌骨|液压|活塞|callout|displacement|piston|patella)/.test(low)) {
    matched.push({ type: 'overlay', name: 'callouts', enabled: true }, { type: 'overlay', name: 'avatar', enabled: true });
    if (!/(front|rear|正视|后视)/.test(low)) matched.push({ type: 'view', preset: 'side' });
    bits.push('开启 3D 髌骨滑移与液压活塞位移标注');
  }
  if (/(应力|云图|von\s*mises|fea|stress)/.test(low)) {
    const off = /(关闭|隐藏|取消|hide|off)/.test(low);
    matched.push({ type: 'overlay', name: 'stress', enabled: !off });
    bits.push(off ? '关闭 3D 应力云图' : '叠加 CalculiX 四连杆 3D 应力云图');
  }
  if (/(肌肉发力|肌电|激活|热图|emg)/.test(low)) {
    const off = /(关闭|隐藏|取消|hide|off)/.test(low);
    matched.push({ type: 'overlay', name: 'muscle_activation', enabled: !off });
    bits.push(off ? '关闭肌肉发力热图' : '叠加肌肉发力热图');
  }
  if (/(爆炸|拆解|展开|explode|disassemble)/.test(low)) {
    const pm = text.match(/(\d+)\s*%/);
    const pct = /(合拢|关闭|收起|collapse)/.test(low) ? 0 : (pm ? Math.min(100, parseInt(pm[1], 10)) : 55);
    matched.push({ type: 'explode_pct', target: pct });
    bits.push(pct > 0 ? `逐层爆炸拆解 ${pct}%` : '合拢装配');
  }
  if (/(骨架|avatar|线架|瞬心|icr)/.test(low)) {
    const off = /(关闭|隐藏|hide|off)/.test(low);
    matched.push({ type: 'overlay', name: 'avatar', enabled: !off });
    bits.push(off ? '隐藏双骨架 Avatar' : '开启双骨架 Avatar 线架');
  }
  if (/(侧视|侧面|side)/.test(low)) matched.push({ type: 'view', preset: 'side' });
  else if (/(正视|前面|front)/.test(low)) matched.push({ type: 'view', preset: 'front' });
  else if (/(后视|背面|rear)/.test(low)) matched.push({ type: 'view', preset: 'rear' });
  else if (/(斜视|等轴|iso)/.test(low)) matched.push({ type: 'view', preset: 'iso' });

  if (matched.length > 0) {
    signal.actions = matched;
    return { signal, summary: bits.join(' · ') || '已执行自然语言控制信号' };
  }

  signal.intent = 'unrecognized';
  return { signal, summary: `未识别：“${text}”。支持屈膝角度、步态/上楼/深蹲、增量屈伸(+20°)、剖切面、爆炸、参数化尺寸、应力云图与 CNC 刀路` };
}
