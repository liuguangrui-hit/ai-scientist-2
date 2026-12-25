/**
 * Centarion CX-9 — Natural Language Engineering Command Compiler
 *
 * Compiles Chinese / English natural language commands into deterministic structured
 * actions anchored STRICTLY to the current `liveState` (zero jump-back after manual IK
 * dragging or incremental adjustments!).
 */

import { LEG_IDS, RIG_SPEC, clamp } from './ik_solver.js';

function parseDistanceMeters(text, defaultMeters = 0.20) {
  // Match number + optional unit (厘米/cm, 毫米/mm, 米/m)
  const m = text.match(/(-?\d+(?:\.\d+)?)\s*(毫米|mm|厘米|公分|cm|米|m)?/i);
  if (!m) return defaultMeters;
  const val = parseFloat(m[1]);
  if (!Number.isFinite(val)) return defaultMeters;
  const unit = (m[2] || '').toLowerCase();
  if (unit === '毫米' || unit === 'mm') return val / 1000;
  if (unit === '厘米' || unit === '公分' || unit === 'cm') return val / 100;
  if (unit === '米' || unit === 'm') return val;
  // Heuristic when unit omitted: values >= 5 likely centimeters
  return Math.abs(val) >= 5 ? val / 100 : val;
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
    return { ok: false, intent: 'empty', summary: '请输入控制指令', patch: {} };
  }

  // 1) Reset whole rig
  if (/复位|重置|恢复默认|恢复初始|还原|\breset\b/.test(lower)) {
    return {
      ok: true,
      intent: 'reset_pose',
      summary: '已复位 Centarion CX-9 整机姿态、相机与叠加层',
      patch: { reset: true },
    };
  }

  // 2) Relative / Incremental Single-Leg IK Adjustment (strictly anchored to liveState!)
  const legId = parseLegId(text);
  if (legId && /抬|升|提|高|降|放|落|低|伸|收|移|推|拉|外|内|前|后|lift|raise|lower|move/.test(lower)) {
    const dist = Math.abs(parseDistanceMeters(text, 0.20));
    const currentLeg = liveState?.legs?.[legId];
    const basePos = currentLeg?.footWorld || { x: legId.startsWith('leg_R') ? 2.52 : -2.52, y: 0.0, z: 3.2 };
    const side = legId.startsWith('leg_R') ? 1 : -1;

    let dx = 0, dy = 0, dz = 0;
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

    return {
      ok: true,
      intent: 'relative_leg_ik',
      legId,
      delta: { dx, dy, dz },
      targetWorld: nextTarget,
      summary: `已基于当前实时姿态将 ${legId} ${dirZh} ${(dist * 100).toFixed(0)} cm (Y=${nextTarget.y.toFixed(2)} m)`,
      patch: {
        mode: 'drag_part_ik',
        selectedPart: legId,
        legManualTarget: { legId, ...nextTarget },
      },
    };
  }

  // 3) Relative / Absolute Cutterhead Axial Feed (strictly anchored to liveState.cutterFeed!)
  if (/刀盘/.test(text) && /推进|前推|伸出|收回|后退|退回|缩回|进给|feed|advance|retract/.test(lower) && !/全部步足|锚固|全扭矩/.test(text)) {
    const dist = Math.abs(parseDistanceMeters(text, 0.30));
    const curFeed = Number(liveState?.cutterFeed ?? 0);
    const isRetract = /收回|后退|退回|缩回|retract|back/.test(lower);
    const isAbsolute = /推进到|推到|设为|调到|set\s*to/.test(lower);

    let nextFeed;
    if (isAbsolute) {
      nextFeed = clamp(dist, RIG_SPEC.cutter.feedMin, RIG_SPEC.cutter.feedMax);
    } else {
      nextFeed = clamp(curFeed + (isRetract ? -dist : dist), RIG_SPEC.cutter.feedMin, RIG_SPEC.cutter.feedMax);
    }

    return {
      ok: true,
      intent: 'cutter_feed_adjust',
      deltaFeed: Number((nextFeed - curFeed).toFixed(4)),
      targetFeed: Number(nextFeed.toFixed(4)),
      summary: `刀盘已从 ${curFeed.toFixed(2)} m ${isRetract ? '收回' : '推进'}至 ${nextFeed.toFixed(2)} m (联动排渣螺旋)`,
      patch: {
        mode: 'drag_part_ik',
        selectedPart: 'cutterhead',
        cutterFeed: nextFeed,
        cutterRpm: Math.max(liveState?.cutterRpm || 0, 10),
      },
    };
  }

  // 4) Subterranean Burrowing Dive Mode
  if (/下潜|钻入地下|钻地|入沙|潜行|burrow|dive|subterranean/.test(lower)) {
    return {
      ok: true,
      intent: 'burrowing_dive',
      summary: '启动头部 -28° 下潜掘进：18叶刀盘全速破沙、机身逐节入地与实时地下剖面监控',
      patch: {
        action: 'dive',
        paused: false,
        clearManualLegs: true,
        explodeRatio: 0,
        cutterRpm: 18,
        cutterThrustKn: 180,
        cutterTorqueKnm: 95,
        cameraView: 'burrow',
      },
    };
  }

  // 5) Metachronal Sand Walking Gait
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
        cutterThrustKn: 32,
        cutterTorqueKnm: 18,
        cameraView: 'side',
      },
    };
  }

  // 6) Full-Torque Braced Excavation (all 12 legs anchor + 18 rpm cutterhead)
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
        cutterThrustKn: 180,
        cutterTorqueKnm: 95,
        cutterFeed: Math.max(liveState?.cutterFeed || 0, 0.36),
        cameraView: 'hero',
      },
    };
  }

  // 7) X-Ray Perspective Showing Continuous 7-Node Glowing Power Spine + Helical Auger
  if (/透视|脊柱|排渣螺旋|反应堆|内部|剖视|xray|x-ray|spine|auger/.test(lower)) {
    const turnOff = /关闭透视|退出透视|取消透视|实体/.test(lower);
    return {
      ok: true,
      intent: 'toggle_xray_spine',
      summary: turnOff
        ? '已恢复工业奶白实体装甲视图'
        : '已切换机身结构透视：完整呈现 7 节点无断点橙色动力脊柱与联动排渣螺旋',
      patch: {
        xray: !turnOff,
        dorsalOpen: turnOff ? 0 : 0.65,
        cutterRpm: turnOff ? liveState?.cutterRpm : Math.max(liveState?.cutterRpm || 0, 14),
        paused: false,
        cameraView: turnOff ? 'hero' : 'xray',
      },
    };
  }

  // 8) Multiphysics FEA Impact Stress + DEM Granular Particle Force Overlay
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
        : '已叠加 CalculiX 刀盘/大臂冲击应力云图与 DEM 岩土颗粒受力矢量场',
      patch: {
        overlays,
        cutterRpm: turnOff ? liveState?.cutterRpm : Math.max(liveState?.cutterRpm || 0, 15),
        cameraView: turnOff ? undefined : 'cutter',
      },
    };
  }

  // 9) Exploded View Assembly / Collapse
  if (/爆炸|拆解|分解|展开整机|explode/.test(lower)) {
    const pctMatch = text.match(/(\d{1,3})\s*%/);
    const ratio = pctMatch ? clamp(parseInt(pctMatch[1], 10) / 100, 0, 1) : 0.85;
    return {
      ok: true,
      intent: 'explode_view',
      summary: `已沿工程装配轴线多级爆炸拆解整机 (${Math.round(ratio * 100)}%)`,
      patch: {
        mode: 'explode',
        explodeRatio: ratio,
        diveProgress: 0,
        action: 'idle',
      },
    };
  }
  if (/合并|组装|收起拆解|collapse/.test(lower)) {
    return {
      ok: true,
      intent: 'collapse_explode',
      summary: '已合拢整机至标准装配状态',
      patch: { mode: 'orbit', explodeRatio: 0 },
    };
  }

  // 10) Foot End-Effector Toggle: Pointed Claws vs Tracked Pads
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
      summary: '已切换 12 支步足为多齿钨钢尖锐抓地锚固爪',
      patch: { footMode: 'claw' },
    };
  }

  // 11) Skeleton Avatar Toggle
  if (/骨架|avatar|支撑多边形|skeleton/.test(lower)) {
    const off = /关闭|隐藏|取消|off/.test(lower);
    return {
      ok: true,
      intent: 'toggle_skeleton',
      summary: off ? '已关闭三维工程骨架 Avatar' : '已开启三维工程骨架 Avatar、液压合力矢量与实时接地支撑多边形',
      patch: { skeleton: !off },
    };
  }

  // 12) Dorsal Hatches / Helmet Spread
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

  // 13) Whole Chassis Relative Translation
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

  // 14) Pause / Play / RPM adjustment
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
    summary: `未能解析指令「${text}」，请尝试如：展开全部步足抓地锚固并启动刀盘全扭矩掘进 / 沙地钻地 / 把左前步足再抬高20厘米`,
    patch: {},
  };
}
