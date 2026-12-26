// ============================================================================
// HX-7 Ledger Natural Language Compiler (Chinese & English Engineering Intents)
// Supports both canonical multi-action commands and relative deltas synced
// with current live dragged foot / turret / explode / section state.
// ============================================================================

const LEG_ALIASES = [
  { id: 'RF', label: '右前一号腿 (RF)', patterns: [/右前/, /一号腿/, /1号腿/, /\brf\b/i, /右1/] },
  { id: 'RM', label: '右中二号腿 (RM)', patterns: [/右中/, /二号腿/, /2号腿/, /\brm\b/i, /右2/] },
  { id: 'RR', label: '右后三号腿 (RR)', patterns: [/右后/, /三号腿/, /3号腿/, /\brr\b/i, /右3/] },
  { id: 'LF', label: '左前四号腿 (LF)', patterns: [/左前/, /四号腿/, /4号腿/, /\blf\b/i, /左1/] },
  { id: 'LM', label: '左中五号腿 (LM)', patterns: [/左中/, /五号腿/, /5号腿/, /\blm\b/i, /左2/] },
  { id: 'LR', label: '左后六号腿 (LR)', patterns: [/左后/, /六号腿/, /6号腿/, /\blr\b/i, /左3/] },
];

function detectLeg(text) {
  for (const item of LEG_ALIASES) {
    if (item.patterns.some((re) => re.test(text))) return item;
  }
  return null;
}

function parseLengthMm(text, defaultMm = null) {
  const mCm = text.match(/([+-]?\d+(?:\.\d+)?)\s*(?:厘米|公分|cm)/i);
  if (mCm) return parseFloat(mCm[1]) * 10;
  const mMm = text.match(/([+-]?\d+(?:\.\d+)?)\s*(?:毫米|mm)/i);
  if (mMm) return parseFloat(mMm[1]);
  const mM = text.match(/([+-]?\d+(?:\.\d+)?)\s*(?:米|m)(?!m)/i);
  if (mM) return parseFloat(mM[1]) * 1000;
  return defaultMm;
}

function parseDegrees(text, defaultDeg = null) {
  const m = text.match(/([+-]?\d+(?:\.\d+)?)\s*(?:度|°|deg)/i);
  return m ? parseFloat(m[1]) : defaultDeg;
}

function parsePercent(text, defaultPct = null) {
  const m = text.match(/([+-]?\d+(?:\.\d+)?)\s*%/);
  if (m) return parseFloat(m[1]);
  const m2 = text.match(/(?:百分之|到|为)\s*(\d+(?:\.\d+)?)/);
  if (m2) return parseFloat(m2[1]);
  return defaultPct;
}

export function compileNaturalLanguage(rawText, liveState = {}) {
  const text = String(rawText || '').trim();
  if (!text) {
    return { ok: false, message: '请输入中文或英文工程控制指令', signal: null };
  }

  // 0. Reset / Default
  if (/^(恢复默认|重置|复位|全部复位|初始化|reset)$/i.test(text) || /(恢复默认|全部重置|完全复位)/.test(text)) {
    return {
      ok: true,
      message: '已恢复默认姿态、标准几何参数与轨道视角',
      signal: { type: 'reset' },
    };
  }

  // 1. Tripod obstacle stepping: 切换到三角步态向前越障行进
  if (/(三角|tripod)/i.test(text) && /(越障|障碍|向前|行进|步态)/.test(text)) {
    const obstacle = /(越障|障碍|跨障|台阶)/.test(text);
    const slope = parseDegrees(text, 0);
    return {
      ok: true,
      message: obstacle
        ? '已切换至三角步态（Tripod）并开启 45 mm 越障抬腿行进'
        : `已切换至三角步态（Tripod）${slope > 0 ? `并设置 ${slope}° 斜坡` : '行进'}`,
      signal: {
        type: 'gait_control',
        gait: 'tripod',
        playing: true,
        obstacleMode: obstacle,
        slopeDeg: slope,
        clearFootOffsets: true,
      },
    };
  }

  // 2. Wave high-stability gait + top laser scan: 切到波浪高稳定步态并开启顶部激光扫描
  if (/(波浪|wave)/i.test(text)) {
    const laser = /(激光|扫描|转台|lidar|雷达)/i.test(text) ? true : undefined;
    const slope = parseDegrees(text, null);
    return {
      ok: true,
      message: laser
        ? '已切至波浪高稳定步态（5足触地）并开启顶部 LiDAR 与侧向激光扫描'
        : '已切至波浪高稳定步态（Wave）行进',
      signal: {
        type: 'gait_control',
        gait: 'wave',
        playing: true,
        obstacleMode: false,
        laserScan: laser ?? true,
        turretSpin: laser ?? true,
        slopeDeg: slope !== null ? slope : undefined,
        clearFootOffsets: true,
      },
    };
  }

  // 3. Ripple gait + slope climbing: 切换到涟漪步态并爬升20度斜坡
  if (/(涟漪|ripple)/i.test(text)) {
    const slope = parseDegrees(text, /(斜坡|爬坡|爬升|坡度)/.test(text) ? 20 : 0);
    return {
      ok: true,
      message: slope > 0
        ? `已切至涟漪步态（Ripple）并进入 ${slope}° 斜坡爬升仿真`
        : '已切至涟漪步态（Ripple）行进',
      signal: {
        type: 'gait_control',
        gait: 'ripple',
        playing: true,
        obstacleMode: false,
        slopeDeg: slope,
        clearFootOffsets: true,
      },
    };
  }

  // 3b. 5-leg fault tolerant gait
  if (/(单腿容错|五腿|5腿|故障步态|容错步态|fault)/i.test(text)) {
    return {
      ok: true,
      message: '已切换至单腿容错步态（RM 右中腿安全收起，其余 5 足稳态行进）',
      signal: {
        type: 'gait_control',
        gait: 'fault_5leg',
        playing: true,
        obstacleMode: false,
        clearFootOffsets: true,
      },
    };
  }

  // 4. Lower CoM / crouch stealth stance: 降低机身重心进入贴地潜行姿态
  if (/(降低.*重心|贴地|潜行|趴低|蹲低|低姿|降高|crouch)/i.test(text)) {
    const targetH = parseLengthMm(text, 95);
    const clampedH = Math.max(95, Math.min(170, targetH));
    return {
      ok: true,
      message: `已将标称站立高度降至 ${clampedH} mm，进入低重心贴地潜行姿态`,
      signal: {
        type: 'set_stance_height',
        stand_height_mm: clampedH,
        playing: false,
      },
    };
  }

  // 4b. Raise chassis stance height
  if (/(抬高机身|升高机身|高姿|最高站立)/.test(text)) {
    const targetH = parseLengthMm(text, 162);
    const clampedH = Math.max(95, Math.min(170, targetH));
    return {
      ok: true,
      message: `已将标称站立高度升至 ${clampedH} mm 高通过性姿态`,
      signal: {
        type: 'set_stance_height',
        stand_height_mm: clampedH,
      },
    };
  }

  // 5. Open top cover & turret to inspect Battery & Main Controller
  if (/(展开顶盖|打开顶盖|查看内部|电池.*主控|主控.*电池|拆开顶盖|检修盖)/.test(text)) {
    const pct = parsePercent(text, 65);
    return {
      ok: true,
      message: `已展开顶盖与扫描转台（${pct}%），高亮标注 6S 电池包与 STM32H7/Jetson 主控 PCB`,
      signal: {
        type: 'service_hatch',
        explodePct: pct,
        selectPart: 'Main_Controller',
        highlightParts: ['Battery', 'Main_Controller', 'Internal_6061_Upper'],
      },
    };
  }

  // 6. Leg lifting / lowering / relative delta after manual drag!
  const leg = detectLeg(text);
  if (leg && /(抬|升|提|举|降|放|落|前伸|后收|外展|内收|检查|极限|行程|腿|lift|raise|lower)/i.test(text)) {
    const isCheckLimit = /(极限|行程|检查)/.test(text);
    const isRelativeExplicit = /(再|继续|增量|相对|\+)/.test(text);
    const isDown = /(降低|放下|下降|落下|下压|放低)/.test(text);
    const isForward = /(前伸|向前)/.test(text);
    const isBack = /(后收|向后)/.test(text);

    let magMm = parseLengthMm(text, null);
    if (magMm === null) {
      magMm = isCheckLimit ? 95 : 60;
    }

    const deltaMm = { x: 0, y: 0, z: 0 };
    if (isForward) {
      deltaMm.x = Math.abs(magMm);
    } else if (isBack) {
      deltaMm.x = -Math.abs(magMm);
    } else if (isDown) {
      deltaMm.y = -Math.abs(magMm);
    } else {
      deltaMm.y = Math.abs(magMm);
    }

    const curOff = liveState?.footOffsets?.[leg.id] || { x: 0, y: 0, z: 0 };
    const curYmm = Math.round((curOff.y || 0) * 1000);
    const nextYmm = Math.max(0, Math.min(165, curYmm + deltaMm.y));

    const dirLabel = isForward
      ? `前伸 ${Math.abs(deltaMm.x)} mm`
      : isBack
      ? `后收 ${Math.abs(deltaMm.x)} mm`
      : isDown
      ? `降低 ${Math.abs(deltaMm.y)} mm`
      : `${isRelativeExplicit ? '继续' : ''}抬高 ${Math.abs(deltaMm.y)} mm`;

    return {
      ok: true,
      message: `${leg.label}${dirLabel}（足端相对离地增量 ${nextYmm} mm），已描边锁定并暂停步态`,
      signal: {
        type: 'leg_foot_delta',
        legId: leg.id,
        deltaMm,
        pauseGait: true,
        selectPart: `Mount_${leg.id}`,
        checkLimit: isCheckLimit,
      },
    };
  }

  // 7. Turret rotation (supports relative & absolute)
  if (/(转台|云台|雷达|激光头|turret|lidar|puck)/i.test(text) && /(旋|转|偏航|角度|开|关|停|扫描|rotate|spin)/i.test(text)) {
    if (/(关闭|停止).*(激光|扫描)/.test(text)) {
      return {
        ok: true,
        message: '已关闭顶部 LiDAR 与侧向激光扫描束',
        signal: { type: 'laser_toggle', laserScan: false, turretSpin: false },
      };
    }
    if (/(开启|打开).*(激光|扫描)/.test(text) && parseDegrees(text, null) === null) {
      return {
        ok: true,
        message: '已开启顶部 LiDAR 旋转与激光扇面扫描',
        signal: { type: 'laser_toggle', laserScan: true, turretSpin: true },
      };
    }
    const deg = parseDegrees(text, 60);
    const isLeft = /(左转|逆时针)/.test(text);
    const isAbsolute = /(转到|设为|归零|回中)/.test(text);
    const signedDeg = /(归零|回中)/.test(text) ? 0 : (isLeft ? Math.abs(deg) : -Math.abs(deg));
    const curYaw = Math.round(liveState?.turretYawDeg || 0);
    const nextYaw = isAbsolute ? signedDeg : curYaw + signedDeg;
    return {
      ok: true,
      message: isAbsolute
        ? `扫描转台已定位至 ${signedDeg}°`
        : `扫描转台相对旋转 ${signedDeg > 0 ? '+' : ''}${signedDeg}°（当前 ${nextYaw}°）`,
      signal: {
        type: 'turret_yaw',
        relative: !isAbsolute,
        deltaDeg: signedDeg,
        targetDeg: nextYaw,
        selectPart: 'Turret',
      },
    };
  }

  // 8. Explode commands
  if (/(爆炸|拆解|展开|explode)/i.test(text)) {
    if (/(收起|关闭|还原|合拢|复原)/.test(text)) {
      return {
        ok: true,
        message: '已收起爆炸拆解视图（0%）',
        signal: { type: 'explode', pct: 0 },
      };
    }
    const pct = Math.max(0, Math.min(100, parsePercent(text, 45)));
    return {
      ok: true,
      message: `已展开整机爆炸拆解至 ${pct}%`,
      signal: { type: 'explode', pct },
    };
  }

  // 9. Section clipping commands
  if (/(剖切|剖面|切开|截面|section|clip)/i.test(text)) {
    if (/(关闭|取消|退出|恢复)/.test(text)) {
      return {
        ok: true,
        message: '已关闭实时剖切面',
        signal: { type: 'section', enabled: false },
      };
    }
    let axis = 'x';
    if (/y|纵|水平|顶/i.test(text)) axis = 'y';
    else if (/z|侧|横/i.test(text)) axis = 'z';
    const pos = parsePercent(text, 0);
    const inv = /(反向|翻转)/.test(text);
    return {
      ok: true,
      message: `已开启 ${axis.toUpperCase()} 轴实时剖切（位置 ${pos}%）`,
      signal: { type: 'section', enabled: true, axis, pos, inv },
    };
  }

  // 10. Skeleton Avatar / Support polygon
  if (/(骨架|线架|骨骼|支撑多边形|重心投影|avatar|skeleton)/i.test(text)) {
    const off = /(关闭|隐藏|取消)/.test(text);
    return {
      ok: true,
      message: off ? '已关闭 18-DoF 骨架线架与支撑多边形' : '已开启 18-DoF 骨架 Avatar、碰撞胶囊与实时静平衡支撑多边形',
      signal: { type: 'avatar', on: !off },
    };
  }

  // 11. Stress cloud / Multiphysics simulation / Slope / Payload
  if (/(应力|云图|von\s*mises|载荷|负载|斜坡|爬坡|满载|仿真)/i.test(text)) {
    const slope = parseDegrees(text, null);
    const mKg = text.match(/([+-]?\d+(?:\.\d+)?)\s*(?:kg|公斤|千克)/i);
    const payload = mKg ? parseFloat(mKg[1]) : (/(满载|超载)/.test(text) ? 2.5 : null);
    const cloudOff = /(关闭|隐藏).*云图/.test(text);
    const cloudOn = /(应力|云图|von\s*mises)/i.test(text) && !cloudOff;
    return {
      ok: true,
      message: `已更新多物理仿真工况${slope !== null ? `（斜坡 ${slope}°）` : ''}${payload !== null ? `（负载 ${payload} kg）` : ''}${cloudOn ? '并叠加 Von Mises 应力云图' : ''}`,
      signal: {
        type: 'sim_update',
        slopeDeg: slope !== null ? slope : undefined,
        payloadKg: payload !== null ? payload : undefined,
        cloud: cloudOff ? 'off' : (cloudOn ? 'vonmises' : undefined),
      },
    };
  }

  // 12. Play / Pause gait
  if (/(暂停|停止行进|停下|站立|stop|pause)/i.test(text)) {
    return {
      ok: true,
      message: '已暂停步态运动，保持当前静平衡姿态',
      signal: { type: 'gait_play', playing: false },
    };
  }
  if (/(开始行进|继续行进|行走|走起来|play|walk)/i.test(text)) {
    return {
      ok: true,
      message: '已启动步态连续行进',
      signal: { type: 'gait_play', playing: true },
    };
  }

  // 13. Print slice / CNC preview
  if (/(切片|3d打印|打印预览)/i.test(text)) {
    return {
      ok: true,
      message: '已切换至 PA12-CF15 3D 打印分层切片预览',
      signal: { type: 'mfg_view', view: 'print' },
    };
  }
  if (/(cnc|刀路|铣削|6061)/i.test(text)) {
    return {
      ok: true,
      message: '已切换至 6061-T6 铝合金结构板三轴 CNC 刀路预览',
      signal: { type: 'mfg_view', view: 'cnc' },
    };
  }

  return {
    ok: false,
    message: `未识别指令「${text}」，可尝试：三角越障、波浪激光扫描、降低重心、抬起右前腿3厘米、展开顶盖`,
    signal: null,
  };
}
