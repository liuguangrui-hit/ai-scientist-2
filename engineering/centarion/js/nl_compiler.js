/**
 * Centarion CX-9 — Natural Language Engineering Command Compiler v2.0
 *
 * Compiles Chinese / English natural language commands into deterministic structured
 * actions anchored STRICTLY to the current `liveState` (ZERO jump-back after manual
 * IK dragging, relative degree/cm lifts, or incremental explode/feed adjustments!).
 */

import { RIG_SPEC, clamp } from './ik_solver.js';

function parseDistanceMeters(text, defaultMeters = 0.20) {
  const m = text.match(/(-?\d+(?:\.\d+)?)\s*(毫米|mm|厘米|公分|cm|米|m)?/i);
  if (!m) return defaultMeters;
  const val = parseFloat(m[1]);
  if (!Number.isFinite(val)) return defaultMeters;
  const unit = (m[2] || '').toLowerCase();
  if (unit === '毫米' || unit === 'mm') return val / 1000;
  if (unit === '厘米' || unit === '公分' || unit === 'cm') return val / 100;
  if (unit === '米' || unit === 'm') return val;
  return Math.abs(val) >= 5 ? val / 100 : val;
}

function parseAngleDegrees(text) {
  const m = text.match(/(-?\d+(?:\.\d+)?)\s*(度|deg|°)/i);
  if (!m) return null;
  const v = parseFloat(m[1]);
  return Number.isFinite(v) ? v : null;
}

function parseLegId(text) {
  const explicit = text.match(/\b(?:leg_)?([LR])([1-6])\b/i);
  if (explicit) {
    return `leg_${explicit[1].toUpperCase()}${explicit[2]}`;
  }

  const isLeft = /左/.test(text);
  const isRight = /右/.test(text);
  if (!isLeft && !isRight) return null;
  const side = isRight && !isLeft ? 'R' : 'L';

  if (/前|1|一|首/.test(text)) return `leg_${side}1`;
  if (/后|尾|6|六/.test(text)) return `leg_${side}6`;
  if (/2|二/.test(text)) return `leg_${side}2`;
  if (/3|三|中前/.test(text)) return `leg_${side}3`;
  if (/4|四|中后|中/.test(text)) return `leg_${side}4`;
  if (/5|五/.test(text)) return `leg_${side}5`;
  return `leg_${side}1`;
}

/**
 * Compile natural language prompt against liveState.
 * @param {string} rawText
 * @param {object} liveState
 * @returns {object} structured command plan
 */
export function compileNaturalLanguage(rawText, liveState) {
  const text = String(rawText || '').trim();
  const lower = text.toLowerCase();

  if (!text) {
    return { ok: false, intent: 'empty', summary: '请输入中文工程控制指令', patch: {} };
  }

  // 1) Reset whole rig
  if (/复位|重置|恢复默认|恢复初始|还原|\breset\b/.test(lower)) {
    return {
      ok: true,
      intent: 'reset_pose',
      summary: '已复位 Centarion CX-9 整机姿态、CAD 参数、剖切面与叠加层',
      patch: { reset: true },
    };
  }

  // 2) Real-Time Section Cut (X / Y / Z axis or close)
  if (/剖切|截面|切面|切开|section|clip/.test(lower)) {
    if (/关闭|取消|退出|隐藏|off|close|disable/.test(lower)) {
      return {
        ok: true,
        intent: 'section_off',
        summary: '已关闭实时剖切平面，恢复完整实体视图',
        patch: {
          mode: 'orbit',
          section: { enabled: false },
        },
      };
    }
    let axis = liveState?.section?.axis || 'x';
    if (/z轴|z\s*轴|\bz\b|纵剖|纵向/i.test(text)) axis = 'z';
    else if (/y轴|y\s*轴|\by\b|水平|横剖/i.test(text)) axis = 'y';
    else if (/x轴|x\s*轴|\bx\b|侧剖|中线/i.test(text)) axis = 'x';

    const distMatch = text.match(/(-?\d+(?:\.\d+)?)\s*(米|m|厘米|cm)/i);
    let offset = axis === 'y' ? 1.55 : axis === 'z' ? 1.2 : 0.0;
    if (distMatch) {
      offset = parseDistanceMeters(distMatch[0], offset);
    }
    return {
      ok: true,
      intent: 'section_on',
      summary: `已开启 ${axis.toUpperCase()} 轴实时剖切平面 (偏移 ${offset.toFixed(2)} m)，切开外甲、主轴与动力脊柱`,
      patch: {
        mode: 'section',
        section: { enabled: true, axis, offset },
      },
    };
  }

  // 3) Manufacturing Previews (Assembly / 1:20 Slice / CNC Toolpath)
  if (/分步装配|装配动画|播放装配|assembly/.test(lower)) {
    const off = /关闭|退出|停止|off/.test(lower);
    return {
      ok: true,
      intent: 'mfg_assembly',
      summary: off ? '已退出分步装配预演' : '已切换至「制造与下载」工作台并启动 6 步三维分步装配动画',
      patch: {
        tab: 'mfg',
        drawerOpen: true,
        mfgMode: off ? 'none' : 'assembly',
        mfgAutoPlay: !off,
      },
    };
  }
  if (/切片|层纹|打印预览|prusaslicer|slice/.test(lower)) {
    const off = /关闭|退出|停止|off/.test(lower);
    return {
      ok: true,
      intent: 'mfg_slice',
      summary: off ? '已退出 1:20 切片层纹预览' : '已开启 1:20 PrusaSlicer 切片层纹预览 (256×256 平台 · 598 层 · 20% Gyroid)',
      patch: {
        tab: 'mfg',
        drawerOpen: true,
        mfgMode: off ? 'none' : 'slice',
        mfgAutoPlay: !off,
      },
    };
  }
  if (/cnc|刀路|加工轨迹|数控|铣削/.test(lower)) {
    const off = /关闭|退出|停止|off/.test(lower);
    return {
      ok: true,
      intent: 'mfg_cnc',
      summary: off ? '已退出 CNC 刀路预览' : '已开启三轴 CNC 加工刀路预览 (42CrMo 主轴键槽 + Q345D 箱梁 Ø95 H7 铰孔)',
      patch: {
        tab: 'mfg',
        drawerOpen: true,
        mfgMode: off ? 'none' : 'cnc',
        mfgAutoPlay: !off,
      },
    };
  }

  // 4) Multiphysics Load Presets (1.5x Hard-Rock Impact / Rated Full-Load Simulation)
  if (/1\.5\s*倍|冲击仿真|硬岩冲击|满载冲击|过载仿真|impact/.test(lower)) {
    return {
      ok: true,
      intent: 'sim_impact_1p5x',
      summary: '已加载 1.5× 硬岩冲击仿真工况 (270 kN 推力 / 142.5 kN·m 扭矩)，联动刷新 FEA/DEM 云图与安全系数',
      patch: {
        tab: 'sim',
        drawerOpen: true,
        action: 'excavate',
        paused: false,
        simInputs: {
          thrustKn: 270,
          torqueKnm: 142.5,
          advanceMms: 32,
          preloadKn: 48,
          overburdenM: 5.5,
        },
        overlays: { fea: true, dem: true },
        cutterRpm: 18,
      },
    };
  }
  if (/满载仿真|额定仿真|全载仿真|仿真工况/.test(lower)) {
    return {
      ok: true,
      intent: 'sim_full_load',
      summary: '已切换额定满载多物理仿真工况 (180 kN 推力 / 95 kN·m 扭矩 / 25 mm/s)，同步叠加 FEA+DEM 物理云图',
      patch: {
        tab: 'sim',
        drawerOpen: true,
        action: 'excavate',
        paused: false,
        simInputs: {
          thrustKn: 180,
          torqueKnm: 95,
          advanceMms: 25,
          preloadKn: 48,
          overburdenM: 4.5,
        },
        overlays: { fea: true, dem: true },
        cutterRpm: 18,
      },
    };
  }

  // 5) Relative / Incremental Single-Leg IK Adjustment (cm/m OR degrees! Strictly anchored to liveState!)
  const explicitLegId = parseLegId(text);
  const activeSelectedLeg = liveState?.selectedPart && String(liveState.selectedPart).startsWith('leg_')
    ? liveState.selectedPart
    : null;
  const isRelativeLiftCmd = /再抬|再升|再降|再放|抬高|降低/.test(text);
  const legId = explicitLegId || (isRelativeLiftCmd && (activeSelectedLeg || /步足|支腿|足/.test(text)) ? (activeSelectedLeg || 'leg_L1') : null);

  if (legId && /抬|升|提|高|降|放|落|低|伸|收|移|推|拉|外|内|前|后|lift|raise|lower|move/.test(lower)) {
    const degVal = parseAngleDegrees(text);
    // Convert angular lift delta (e.g. "再抬高10度") on L1=1.35m upper boom into exact vertical foot rise
    const dist = degVal !== null
      ? Math.abs(Math.sin((degVal * Math.PI) / 180) * RIG_SPEC.leg.L1)
      : Math.abs(parseDistanceMeters(text, 0.20));

    const currentLeg = liveState?.legs?.[legId];
    const basePos = currentLeg?.footWorld || { x: legId.startsWith('leg_R') ? 2.52 : -2.52, y: 0.0, z: 3.2 };
    const side = legId.startsWith('leg_R') ? 1 : -1;

    let dx = 0;
    let dy = 0;
    let dz = 0;
    let dirZh = '抬高';
    if (/降|放低|向下|下移|压低|lower|down/.test(lower)) {
      dy = -dist; dirZh = '降低';
    } else if (/抬|升|向上|上移|提高|lift|raise|up/.test(lower)) {
      dy = +dist; dirZh = '抬高';
    } else if (/向外|外伸|外展|out/.test(lower)) {
      dx = side * dist; dirZh = '向外展开';
    } else if (/向内|内收|收回|in/.test(lower)) {
      dx = -side * dist; dirZh = '向内收回';
    } else if (/向前|前伸|前移|forward/.test(lower)) {
      dz = +dist; dirZh = '向前伸出';
    } else if (/向后|后退|后移|back/.test(lower)) {
      dz = -dist; dirZh = '向后回收';
    } else {
      dy = +dist; dirZh = '抬高';
    }

    const nextTarget = {
      x: Number((basePos.x + dx).toFixed(4)),
      y: Number(clamp(basePos.y + dy, -0.15, 2.35).toFixed(4)),
      z: Number((basePos.z + dz).toFixed(4)),
    };

    const unitDesc = degVal !== null
      ? `${Math.abs(degVal).toFixed(0)}° (ΔY=${(dist * 100).toFixed(1)} cm)`
      : `${(dist * 100).toFixed(0)} cm`;

    return {
      ok: true,
      intent: 'relative_leg_ik',
      legId,
      delta: { dx, dy, dz },
      targetWorld: nextTarget,
      summary: `已基于当前实时姿态将 ${legId} ${dirZh} ${unitDesc}，当前足端 Y=${nextTarget.y.toFixed(2)} m`,
      patch: {
        mode: 'drag_part_ik',
        selectedPart: legId,
        legManualTarget: { legId, ...nextTarget },
      },
    };
  }

  // 6) Relative / Absolute Cutterhead Axial Feed (strictly anchored to liveState.cutterFeed!)
  if (/刀盘/.test(text) && /推进|前推|伸出|收回|后退|退回|缩回|进给|feed|advance|retract/.test(lower) && !/全部步足|锚固|全扭矩/.test(text)) {
    const dist = Math.abs(parseDistanceMeters(text, 0.25));
    const curFeed = Number(liveState?.cutterFeed ?? 0);
    const isRetract = /收回|后退|退回|缩回|retract|back/.test(lower);
    const isAbsolute = /推进到|推到|设为|调到|set\s*to/.test(lower) && !/再/.test(text);

    const nextFeed = isAbsolute
      ? clamp(dist, RIG_SPEC.cutter.feedMin, RIG_SPEC.cutter.feedMax)
      : clamp(curFeed + (isRetract ? -dist : dist), RIG_SPEC.cutter.feedMin, RIG_SPEC.cutter.feedMax);

    return {
      ok: true,
      intent: 'cutter_feed_adjust',
      deltaFeed: Number((nextFeed - curFeed).toFixed(4)),
      targetFeed: Number(nextFeed.toFixed(4)),
      summary: `刀盘已基于当前位姿从 ${curFeed.toFixed(2)} m ${isRetract ? '收回' : '推进'}至 ${nextFeed.toFixed(2)} m (联动排渣螺旋)`,
      patch: {
        mode: 'drag_part_ik',
        selectedPart: 'cutterhead',
        cutterFeed: nextFeed,
        cutterRpm: Math.max(liveState?.cutterRpm || 0, 10),
      },
    };
  }

  // 7) Exploded View Assembly / Relative Increment / Collapse
  if (/爆炸|拆解|分解|展开整机|再展开|explode/.test(lower) && !/头盔|步足/.test(text)) {
    const pctMatch = text.match(/(\d{1,3})\s*%/);
    const isRelative = /再展开|增加|加|多拆|再拆/.test(text);
    const isReduce = /收拢|减少|收回/.test(text);
    const curExp = Number(liveState?.explodeRatio ?? 0);
    let ratio;
    if (isRelative && pctMatch) {
      ratio = clamp(curExp + parseInt(pctMatch[1], 10) / 100, 0, 1);
    } else if (isReduce && pctMatch) {
      ratio = clamp(curExp - parseInt(pctMatch[1], 10) / 100, 0, 1);
    } else if (pctMatch) {
      ratio = clamp(parseInt(pctMatch[1], 10) / 100, 0, 1);
    } else {
      ratio = isRelative ? clamp(curExp + 0.20, 0, 1) : 0.72;
    }
    return {
      ok: true,
      intent: isRelative ? 'explode_relative' : 'explode_view',
      summary: `已沿工程装配轴线${isRelative ? '增量' : ''}爆炸拆解整机至 ${Math.round(ratio * 100)}%`,
      patch: {
        mode: 'explode',
        explodeRatio: ratio,
        diveProgress: 0,
        action: 'idle',
      },
    };
  }
  if (/合并|组装|合拢|收起拆解|collapse/.test(lower)) {
    return {
      ok: true,
      intent: 'collapse_explode',
      summary: '已合拢整机至标准装配状态 (0%)',
      patch: { mode: 'orbit', explodeRatio: 0 },
    };
  }

  // 8) Subterranean Burrowing Dive Mode
  if (/下潜|钻入地下|钻地|入沙|潜行|burrow|dive|subterranean/.test(lower)) {
    return {
      ok: true,
      intent: 'burrowing_dive',
      summary: '启动头部 -28° 下潜钻地：18叶刀盘全速破沙、机身逐节入地与地下剖面实时联动',
      patch: {
        action: 'dive',
        paused: false,
        clearManualLegs: true,
        explodeRatio: 0,
        cutterRpm: 18,
        simInputs: { thrustKn: 180, torqueKnm: 95 },
        cameraView: 'burrow',
      },
    };
  }

  // 9) Metachronal Sand Walking Gait
  if (/沙地|步态|行走|行进|前进|步行|walk|gait|metachronal/.test(lower) && !/钻|下潜/.test(lower)) {
    return {
      ok: true,
      intent: 'sand_walking',
      summary: '启动 12 足沙地交替异相步态行进（足端抓沙零滑移 + 扬尘粒子同步）',
      patch: {
        action: 'walk',
        paused: false,
        clearManualLegs: true,
        diveProgress: 0,
        explodeRatio: 0,
        cutterRpm: 6,
        cameraView: 'side',
      },
    };
  }

  // 10) Full-Torque Braced Excavation
  if (/锚固|全扭矩|掘进|展开全部步足|启动刀盘|excavat|anchor|brace/.test(lower)) {
    return {
      ok: true,
      intent: 'anchor_excavate',
      summary: '12 支步足全部深扎沙地锚固，刀盘启动 18 rpm 全扭矩掘进 (180 kN / 95 kN·m)',
      patch: {
        action: 'excavate',
        paused: false,
        clearManualLegs: true,
        diveProgress: 0,
        explodeRatio: 0,
        cutterRpm: 18,
        simInputs: { thrustKn: 180, torqueKnm: 95 },
        cutterFeed: Math.max(liveState?.cutterFeed || 0, 0.36),
        cameraView: 'hero',
      },
    };
  }

  // 11) X-Ray Perspective Showing Continuous 7-Node Glowing Power Spine + Helical Auger
  if (/透视|脊柱|排渣螺旋|反应堆|内部|剖视|xray|x-ray|spine|auger/.test(lower)) {
    const turnOff = /关闭透视|退出透视|取消透视|实体/.test(lower);
    return {
      ok: true,
      intent: 'toggle_xray_spine',
      summary: turnOff
        ? '已恢复工业奶白实体装甲视图'
        : '已切换机身结构透视：完整呈现 7 节点无断点橙色动力脊柱与 1.25:1 排渣螺旋',
      patch: {
        xray: !turnOff,
        dorsalOpen: turnOff ? 0 : 0.65,
        cutterRpm: turnOff ? liveState?.cutterRpm : Math.max(liveState?.cutterRpm || 0, 14),
        paused: false,
        cameraView: turnOff ? 'hero' : 'xray',
      },
    };
  }

  // 12) Multiphysics FEA Impact Stress + DEM Granular Particle Force Overlay
  if (/应力|云图|颗粒|岩土|多物理场|fea|dem|stress|granular|calculix/.test(lower)) {
    const turnOff = /关闭|隐藏|取消|清除|hide|off/.test(lower);
    const onlyFea = (/应力|fea|stress/.test(lower)) && !(/颗粒|岩土|dem|granular|云图/.test(lower));
    const onlyDem = (/颗粒|岩土|dem|granular/.test(lower)) && !(/应力|fea|stress/.test(lower));

    const overlays = turnOff
      ? { fea: false, dem: false }
      : onlyFea
        ? { fea: true, dem: false }
        : onlyDem
          ? { fea: false, dem: true }
          : { fea: true, dem: true };

    return {
      ok: true,
      intent: 'multiphysics_overlays',
      summary: turnOff
        ? '已关闭 FEA 应力与 DEM 颗粒云图叠加层'
        : '已叠加 CalculiX FEA 应力云图 (720点) 与 Hertz-Mindlin DEM 颗粒场 (500颗)',
      patch: {
        tab: 'sim',
        overlays,
        cutterRpm: turnOff ? liveState?.cutterRpm : Math.max(liveState?.cutterRpm || 0, 15),
        cameraView: turnOff ? undefined : 'cutter',
      },
    };
  }

  // 13) Foot End-Effector Toggle
  if (/履带足|履带|track/.test(lower)) {
    return {
      ok: true,
      intent: 'set_foot_mode',
      summary: '已切换 12 支步足为重型铰接履带足垫',
      patch: { footMode: 'track' },
    };
  }
  if (/尖足|尖爪|抓地爪|锚固爪|claw/.test(lower)) {
    return {
      ok: true,
      intent: 'set_foot_mode',
      summary: '已切换 12 支步足为 Hardox-500 多齿尖锐抓地锚固爪',
      patch: { footMode: 'claw' },
    };
  }

  // 14) Skeleton Avatar Toggle
  if (/骨架|avatar|线架|支撑多边形|skeleton/.test(lower)) {
    const off = /关闭|隐藏|取消|off/.test(lower);
    return {
      ok: true,
      intent: 'toggle_skeleton',
      summary: off ? '已关闭三维工程骨架 Avatar' : '已开启三维工程骨架 Avatar、液压合力矢量与 12 足支撑多边形',
      patch: { skeleton: !off },
    };
  }

  // 15) Dorsal Hatches / Helmet Spread
  if (/背甲|检修舱|舱盖/.test(lower)) {
    const close = /关闭|合上|收起/.test(lower);
    return {
      ok: true,
      intent: 'dorsal_hatches',
      summary: close ? '已闭合全部背甲检修舱盖' : '已展开六节背甲检修舱盖以检视融合动力脊柱',
      patch: { dorsalOpen: close ? 0 : 1.0 },
    };
  }
  if (/头盔|护罩/.test(lower)) {
    const close = /关闭|合上|收起/.test(lower);
    return {
      ok: true,
      intent: 'helmet_cowls',
      summary: close ? '已闭合三段式装甲头盔' : '已分级展开三段式重型装甲头盔',
      patch: { helmetOpen: close ? 0 : 1.0 },
    };
  }

  // 16) Whole Chassis Relative Translation
  if (/机身|整机/.test(text) && /抬|升|降|前|后|左|右/.test(text)) {
    const dist = Math.abs(parseDistanceMeters(text, 0.30));
    const cur = liveState?.chassisOffset || { x: 0, y: 0, z: 0 };
    const next = { ...cur };
    if (/降|下/.test(text)) next.y = clamp(cur.y - dist, -0.3, 2.2);
    else if (/抬|升|上/.test(text)) next.y = clamp(cur.y + dist, -0.3, 2.2);
    else if (/前/.test(text)) next.z = clamp(cur.z + dist, -5.0, 5.0);
    else if (/后/.test(text)) next.z = clamp(cur.z - dist, -5.0, 5.0);
    return {
      ok: true,
      intent: 'chassis_offset',
      summary: `已基于当前位姿平移整机至偏移 (${next.x.toFixed(2)}, ${next.y.toFixed(2)}, ${next.z.toFixed(2)}) m`,
      patch: { mode: 'drag_whole', chassisOffset: next },
    };
  }

  // 17) Pause / Play / RPM adjustment
  if (/暂停|停止|pause|stop/.test(lower)) {
    return { ok: true, intent: 'pause', summary: '已暂停仿真与地下剖面动画', patch: { paused: true } };
  }
  if (/继续|播放|恢复运行|play|resume/.test(lower)) {
    return { ok: true, intent: 'resume', summary: '已恢复实时仿真运行', patch: { paused: false } };
  }
  const rpmMatch = text.match(/(\d+(?:\.\d+)?)\s*rpm/i);
  if (rpmMatch) {
    const rpm = clamp(parseFloat(rpmMatch[1]), 0, 24);
    return { ok: true, intent: 'set_rpm', summary: `已设定刀盘转速为 ${rpm.toFixed(1)} rpm`, patch: { cutterRpm: rpm } };
  }

  return {
    ok: false,
    intent: 'unrecognized',
    summary: `未能解析指令「${text}」，请尝试：把左前步足再抬高20厘米 / 展开爆炸40% / 开启X轴剖切 / 满载仿真`,
    patch: {},
  };
}
