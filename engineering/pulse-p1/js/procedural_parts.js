import * as T from '../assets/vendor/three.module.js?v=20261226';

function makeLabelTexture(w, h, bg, drawFn) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);
  drawFn(ctx, w, h);
  const tex = new T.CanvasTexture(c);
  tex.colorSpace = T.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

/** Map PCB mm (X in [-49.5,49.5], Y in [-34.75,34.75]) to canvas pixels */
function pcbToPx(x, y, w, h) {
  const u = (x + 49.5) / 99.0;
  const v = 1.0 - (y + 34.75) / 69.5;
  return [u * w, v * h];
}

/** Build 4-layer PCB internal stackup slices (L1 F.Cu, L2 GND, L3 Split PWR, L4 B.Cu + Vias) */
export function buildPcbStackup() {
  const group = new T.Group();
  group.name = 'PCB_4L_STACKUP';
  const W = 99.0, H = 69.5;
  const TW = 1024, TH = 720;

  const texL1 = makeLabelTexture(TW, TH, '#3c0b63', (ctx, w, h) => {
    ctx.strokeStyle = 'rgba(130, 62, 185, 0.35)';
    ctx.lineWidth = 2;
    for (let x = -46; x <= 46; x += 6) {
      const [px] = pcbToPx(x, 0, w, h);
      ctx.beginPath(); ctx.moveTo(px, 16); ctx.lineTo(px, h - 16); ctx.stroke();
    }
    ctx.strokeStyle = '#d4af37';
    ctx.lineWidth = 2.5;
    const [p0x, p0y] = pcbToPx(-12.4, 33.8, w, h);
    const [p1x, p1y] = pcbToPx(9.5, -17.1, w, h);
    ctx.strokeRect(p0x, p0y, p1x - p0x, p1y - p0y);

    // 90-ohm USB-C Differential Pair (W=0.235mm, S=0.150mm)
    ctx.strokeStyle = '#38f2ff';
    ctx.lineWidth = 4;
    for (const dx of [-0.3, 0.3]) {
      ctx.beginPath();
      const pts = [[-1.45 + dx, 31.8], [-1.45 + dx, 22.0], [-0.45 + dx, 15.5], [-0.45 + dx, 9.2]];
      pts.forEach(([x, y], i) => {
        const [px, py] = pcbToPx(x, y, w, h);
        i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
      });
      ctx.stroke();
    }
    // 50-ohm RF Microstrip feed (W=0.330mm)
    ctx.strokeStyle = '#f472b6';
    ctx.lineWidth = 5;
    ctx.beginPath();
    [[-1.0, -10.5], [-1.0, -16.2]].forEach(([x, y], i) => {
      const [px, py] = pcbToPx(x, y, w, h);
      i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
    });
    ctx.stroke();

    // DC-DC power traces
    ctx.strokeStyle = '#f5b041';
    ctx.lineWidth = 6;
    ctx.beginPath();
    [[-1.45, 31.8], [15, 31.8], [31.5, 25.5], [35.8, 25.5], [35.8, 19.8], [30.5, 20.2]].forEach(([x, y], i) => {
      const [px, py] = pcbToPx(x, y, w, h);
      i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
    });
    ctx.stroke();

    for (const [mx, my] of [[-47, -32.25], [-47, 32.25], [47, -32.25], [47, 32.25]]) {
      const [px, py] = pcbToPx(mx, my, w, h);
      ctx.fillStyle = '#0c101b';
      ctx.beginPath(); ctx.arc(px, py, 16, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#e6c25b'; ctx.lineWidth = 6; ctx.stroke();
    }
    ctx.fillStyle = '#f3e8ff';
    ctx.font = 'bold 22px Consolas, monospace';
    ctx.fillText('L1 · F.Cu TOP SIGNAL  |  90.1Ω USB-C DIFF  |  50.1Ω 2.4GHz RF', 48, h - 24);
  });

  const texL2 = makeLabelTexture(TW, TH, '#a85f2c', (ctx, w, h) => {
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, '#c6783e');
    grad.addColorStop(0.5, '#b26530');
    grad.addColorStop(1, '#985020');
    ctx.fillStyle = grad;
    ctx.fillRect(14, 14, w - 28, h - 28);
    ctx.strokeStyle = '#4e2912';
    ctx.lineWidth = 4;
    ctx.strokeRect(14, 14, w - 28, h - 28);

    const [kx0, ky0] = pcbToPx(-4.2, -14.8, w, h);
    const [kx1, ky1] = pcbToPx(2.2, -17.8, w, h);
    ctx.fillStyle = '#1b2c20';
    ctx.fillRect(kx0, ky0, kx1 - kx0, ky1 - ky0);
    ctx.strokeStyle = '#fcd34d';
    ctx.lineWidth = 2;
    ctx.strokeRect(kx0, ky0, kx1 - kx0, ky1 - ky0);

    ctx.strokeStyle = 'rgba(56, 242, 255, 0.72)';
    ctx.lineWidth = 10;
    ctx.setLineDash([10, 6]);
    ctx.beginPath();
    [[-1.45, 31.8], [-1.45, 22.0], [-0.45, 15.5], [-0.45, 8.65]].forEach(([x, y], i) => {
      const [px, py] = pcbToPx(x, y, w, h);
      i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
    });
    ctx.stroke();
    ctx.setLineDash([]);

    const viaClusters = [[-0.45, 8.65], [-1.0, -9.7], [31.5, 25.5], [30.5, 20.2]];
    for (const [cx, cy] of viaClusters) {
      for (let ix = -2; ix <= 2; ix++) {
        for (let iy = -2; iy <= 2; iy++) {
          const [px, py] = pcbToPx(cx + ix * 1.1, cy + iy * 1.1, w, h);
          ctx.fillStyle = '#fde68a';
          ctx.beginPath(); ctx.arc(px, py, 3.2, 0, Math.PI * 2); ctx.fill();
        }
      }
    }
    for (const [mx, my] of [[-47, -32.25], [-47, 32.25], [47, -32.25], [47, 32.25]]) {
      const [px, py] = pcbToPx(mx, my, w, h);
      ctx.fillStyle = '#0c101b';
      ctx.beginPath(); ctx.arc(px, py, 18, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#f5d08a'; ctx.lineWidth = 4; ctx.stroke();
    }
    ctx.fillStyle = '#fffbeb';
    ctx.font = 'bold 23px Consolas, monospace';
    ctx.fillText('L2 · SOLID GND REFERENCE PLANE (1oz Cu · Unbroken Return Path)', 46, h - 26);
  });

  const texL3 = makeLabelTexture(TW, TH, '#1c2b22', (ctx, w, h) => {
    const drawIsland = (x0, y0, x1, y1, fill, stroke, label) => {
      const [px0, py0] = pcbToPx(x0, y1, w, h);
      const [px1, py1] = pcbToPx(x1, y0, w, h);
      ctx.fillStyle = fill;
      ctx.fillRect(px0, py0, px1 - px0, py1 - py0);
      ctx.strokeStyle = stroke;
      ctx.lineWidth = 4;
      ctx.strokeRect(px0, py0, px1 - px0, py1 - py0);
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 20px Consolas, monospace';
      ctx.fillText(label, px0 + 12, py0 + 28);
    };
    drawIsland(-46, -31, 46, 17, 'rgba(217, 138, 43, 0.88)', '#fde047', '3V3_SYS MAIN PLANE (1.65A)');
    drawIsland(-12, 19, 44, 32.5, 'rgba(220, 68, 68, 0.86)', '#fca5a5', '5V_VBUS ISLAND (USB-C -> BUCK)');
    drawIsland(-8, 1, 33, 18, 'rgba(20, 168, 140, 0.86)', '#5eead4', '1V2_CORE QUIET ISLAND (LDO -> MCU)');

    for (const [mx, my] of [[-47, -32.25], [-47, 32.25], [47, -32.25], [47, 32.25]]) {
      const [px, py] = pcbToPx(mx, my, w, h);
      ctx.fillStyle = '#0c101b';
      ctx.beginPath(); ctx.arc(px, py, 18, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#f5d08a'; ctx.lineWidth = 4; ctx.stroke();
    }
    ctx.fillStyle = '#ecfeff';
    ctx.font = 'bold 23px Consolas, monospace';
    ctx.fillText('L3 · SPLIT POWER PLANE (5V_VBUS / 3V3_SYS / 1V2_CORE · 1oz Cu)', 46, h - 24);
  });

  const texL4 = makeLabelTexture(TW, TH, '#2e094d', (ctx, w, h) => {
    ctx.strokeStyle = '#a855f7';
    ctx.lineWidth = 3;
    for (let i = -36; i <= 36; i += 8) {
      const [x0, y0] = pcbToPx(i, -26, w, h);
      const [x1, y1] = pcbToPx(i * 0.6, 26, w, h);
      ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke();
    }
    // L4 Copper Thermal Spreader pads coupling via TIM to AL6061 baseplate
    for (const [cx, cy, r] of [[-0.45, 8.65, 11], [-1.0, -9.7, 8], [31.5, 23.0, 9]]) {
      const [px, py] = pcbToPx(cx, cy, w, h);
      ctx.fillStyle = 'rgba(234, 179, 8, 0.42)';
      ctx.beginPath(); ctx.arc(px, py, r * 6, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#fde047'; ctx.lineWidth = 3; ctx.stroke();
    }
    for (const [mx, my] of [[-47, -32.25], [-47, 32.25], [47, -32.25], [47, 32.25]]) {
      const [px, py] = pcbToPx(mx, my, w, h);
      ctx.fillStyle = '#0c101b';
      ctx.beginPath(); ctx.arc(px, py, 16, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#e6c25b'; ctx.lineWidth = 6; ctx.stroke();
    }
    ctx.fillStyle = '#e9d5ff';
    ctx.font = 'bold 22px Consolas, monospace';
    ctx.fillText('L4 · B.Cu BOTTOM SIGNAL & THERMAL TIM SPREADER PADS', 48, h - 24);
  });

  const makeLayerMesh = (name, tex, zRest, thick, metalness, roughness) => {
    const sideMat = new T.MeshStandardMaterial({ color: 0x304532, roughness: 0.72, metalness: 0.1 });
    const faceMat = new T.MeshStandardMaterial({ map: tex, metalness, roughness, envMapIntensity: 0.65 });
    const mesh = new T.Mesh(new T.BoxGeometry(W, H, thick), [sideMat, sideMat, sideMat, sideMat, faceMat, faceMat]);
    mesh.name = name;
    mesh.position.z = zRest;
    mesh.userData = { restZ: zRest, selectable: true, displayName: name };
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    return mesh;
  };

  const l1 = makeLayerMesh('PCB_L1_FCU', texL1, -0.04, 0.10, 0.25, 0.55);
  const l2 = makeLayerMesh('PCB_L2_GND', texL2, -0.26, 0.08, 0.82, 0.30);
  const l3 = makeLayerMesh('PCB_L3_PWR', texL3, -1.34, 0.08, 0.72, 0.34);
  const l4 = makeLayerMesh('PCB_L4_BCU', texL4, -1.56, 0.10, 0.25, 0.58);

  const coreMat = new T.MeshPhysicalMaterial({
    color: 0x3b6e4c, transparent: true, opacity: 0.22, roughness: 0.5, metalness: 0.05, depthWrite: false,
  });
  const coreMesh = new T.Mesh(new T.BoxGeometry(W - 0.6, H - 0.6, 0.90), coreMat);
  coreMesh.name = 'PCB_FR4_CORE';
  coreMesh.position.z = -0.80;

  const viaCoords = [
    [-47, -32.25], [-47, 32.25], [47, -32.25], [47, 32.25],
    [-0.45, 8.65], [-2.0, 7.2], [1.1, 7.2], [-2.0, 10.1], [1.1, 10.1],
    [-1.0, -9.7], [-2.5, -8.5], [0.5, -8.5], [-2.5, -10.9], [0.5, -10.9],
    [31.5, 25.5], [33.0, 25.5], [30.5, 20.2], [35.8, 19.8],
    [-17.0, 20.0], [-17.0, 8.0], [-17.0, -4.0], [14.1, 20.0], [14.1, 8.0], [14.1, -4.0],
  ];
  const viaGeo = new T.CylinderGeometry(0.32, 0.32, 1.0, 10);
  viaGeo.rotateX(Math.PI / 2);
  const viaMat = new T.MeshStandardMaterial({ color: 0xf0c250, metalness: 0.88, roughness: 0.22 });
  const vias = new T.InstancedMesh(viaGeo, viaMat, viaCoords.length);
  vias.name = 'PCB_THERMAL_VIAS';
  const dummy = new T.Object3D();
  viaCoords.forEach(([x, y], i) => {
    dummy.position.set(x, y, -0.8);
    dummy.scale.set(1, 1, 1.6);
    dummy.updateMatrix();
    vias.setMatrixAt(i, dummy.matrix);
  });

  group.add(l1, l2, l3, l4, coreMesh, vias);
  group.visible = false;

  group.userData.updatePeel = (s) => {
    group.visible = s > 0.005;
    l1.position.z = -0.04 + 22.0 * s;
    l2.position.z = -0.26 + 7.5 * s;
    l3.position.z = -1.34 - 7.5 * s;
    l4.position.z = -1.56 - 22.0 * s;
    coreMesh.position.z = -0.80;
    coreMesh.scale.z = 1.0 + 14.0 * s;
    const span = l1.position.z - l4.position.z;
    const midZ = 0.5 * (l1.position.z + l4.position.z);
    viaCoords.forEach(([x, y], i) => {
      dummy.position.set(x, y, midZ);
      dummy.scale.set(1, 1, Math.max(1.5, span));
      dummy.updateMatrix();
      vias.setMatrixAt(i, dummy.matrix);
    });
    vias.instanceMatrix.needsUpdate = true;
  };
  group.userData.setCopperOz = (cuOz = 1.0) => {
    const scale = Math.max(0.5, Math.min(2.4, Number(cuOz) || 1.0));
    l1.scale.z = scale;
    l2.scale.z = scale;
    l3.scale.z = scale;
    l4.scale.z = scale;
  };
  return group;
}

/** Build USB-C Receptacle + Draggable USB-C Plug with Braided Tail */
export function buildUsbCAssembly() {
  const metal = new T.MeshStandardMaterial({ color: 0xcbd5e1, metalness: 0.90, roughness: 0.24 });
  const darkMetal = new T.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.72, roughness: 0.34 });
  const tongueMat = new T.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.65, metalness: 0.1 });
  const goldMat = new T.MeshStandardMaterial({ color: 0xf5c542, metalness: 0.92, roughness: 0.2 });

  const rec = new T.Group();
  rec.name = 'USBC_RECEPTACLE';
  rec.position.set(-1.45, 31.80, 1.03);
  rec.userData = { restPos: rec.position.clone(), travel_mm: 12.0, selectable: true, displayName: 'USB Type-C 16-Pin 插座 (SAC305)' };

  const shellTop = new T.Mesh(new T.BoxGeometry(9.0, 7.5, 0.45), metal); shellTop.position.set(0, 0, 2.975);
  const shellBot = new T.Mesh(new T.BoxGeometry(9.0, 7.5, 0.45), metal); shellBot.position.set(0, 0, 0.225);
  const shellL = new T.Mesh(new T.BoxGeometry(0.55, 7.5, 3.20), metal); shellL.position.set(-4.225, 0, 1.60);
  const shellR = new T.Mesh(new T.BoxGeometry(0.55, 7.5, 3.20), metal); shellR.position.set(4.225, 0, 1.60);
  const shellBack = new T.Mesh(new T.BoxGeometry(8.2, 0.6, 2.6), darkMetal); shellBack.position.set(0, -3.45, 1.60);
  const tongue = new T.Mesh(new T.BoxGeometry(6.6, 5.2, 0.65), tongueMat); tongue.position.set(0, 0.4, 1.60);
  const pins = new T.Mesh(new T.BoxGeometry(5.8, 3.8, 0.72), goldMat); pins.position.set(0, 0.7, 1.60);
  rec.add(shellTop, shellBot, shellL, shellR, shellBack, tongue, pins);
  rec.traverse((m) => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } });

  const plug = new T.Group();
  plug.name = 'USBC_CABLE_PLUG';
  plug.position.set(-1.45, 34.80, 3.60);
  plug.userData = {
    restPos: plug.position.clone(),
    jointName: 'USBC_CABLE_PLUG',
    draggable: true,
    selectable: true,
    displayName: 'Type-C 电源/调试插头 (可沿 +Y 拔插)',
  };

  const tip = new T.Mesh(new T.BoxGeometry(7.7, 3.2, 2.1), metal); tip.position.set(0, -0.4, -0.97);
  const body = new T.Mesh(new T.BoxGeometry(10.0, 11.2, 6.0), darkMetal); body.position.set(0, 5.6, 0);
  const collar = new T.Mesh(new T.BoxGeometry(8.2, 2.8, 5.0), new T.MeshStandardMaterial({ color: 0x334155, roughness: 0.55, metalness: 0.25 }));
  collar.position.set(0, 12.6, 0);
  const vbusLedMat = new T.MeshStandardMaterial({ color: 0x22d3ee, emissive: 0x22d3ee, emissiveIntensity: 1.6, roughness: 0.2 });
  const vbusRing = new T.Mesh(new T.BoxGeometry(10.16, 0.9, 6.16), vbusLedMat);
  vbusRing.position.set(0, 2.2, 0);
  vbusRing.name = 'USBC_VBUS_RING';

  const braidTex = makeLabelTexture(128, 128, '#1a2234', (ctx) => {
    ctx.strokeStyle = '#3b4e6b';
    ctx.lineWidth = 6;
    for (let i = -128; i < 256; i += 16) {
      ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i + 128, 128); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(i + 128, 0); ctx.lineTo(i, 128); ctx.stroke();
    }
  });
  braidTex.wrapS = braidTex.wrapT = T.RepeatWrapping;
  braidTex.repeat.set(8, 2);
  const curve = new T.CatmullRomCurve3([
    new T.Vector3(0, 14.0, 0),
    new T.Vector3(0, 24.0, -0.4),
    new T.Vector3(-4.0, 36.0, -2.5),
    new T.Vector3(-12.0, 48.0, -6.0),
  ]);
  const cable = new T.Mesh(
    new T.TubeGeometry(curve, 24, 2.1, 10, false),
    new T.MeshStandardMaterial({ map: braidTex, roughness: 0.78, metalness: 0.1 })
  );
  plug.add(tip, body, collar, vbusRing, cable);
  plug.userData.vbusLedMat = vbusLedMat;
  plug.traverse((m) => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } });
  return { rec, plug };
}

/** Build RF Shield Can (hollow 5-sided removable), U2_RF_SOC, and RF_CERAMIC_ANT */
export function buildRfSubsystem() {
  const soc = new T.Group();
  soc.name = 'U2_RF_SOC';
  soc.position.set(-1.00, -9.70, 1.05);
  soc.userData = { restPos: soc.position.clone(), travel_mm: 14.0, selectable: true, displayName: 'U2 CYW43439 2.4GHz RF SoC (1.40W)' };

  const socTex = makeLabelTexture(256, 256, '#181c24', (ctx, w, h) => {
    ctx.strokeStyle = '#394150'; ctx.lineWidth = 6; ctx.strokeRect(8, 8, w - 16, h - 16);
    ctx.fillStyle = '#e5e7eb'; ctx.font = 'bold 34px Consolas, monospace'; ctx.fillText('CYW43', 56, 110);
    ctx.fillStyle = '#9ca3af'; ctx.font = '24px Consolas, monospace'; ctx.fillText('2.4G RF', 62, 152);
    ctx.fillStyle = '#facc15'; ctx.beginPath(); ctx.arc(38, 38, 10, 0, Math.PI * 2); ctx.fill();
  });
  const epoxySide = new T.MeshStandardMaterial({ color: 0x161920, roughness: 0.55, metalness: 0.1 });
  const socTop = new T.MeshStandardMaterial({ map: socTex, roughness: 0.45, metalness: 0.15 });
  const socMesh = new T.Mesh(new T.BoxGeometry(5.0, 5.0, 1.0), [epoxySide, epoxySide, epoxySide, epoxySide, socTop, epoxySide]);
  socMesh.position.z = 0.50;
  const leadMat = new T.MeshStandardMaterial({ color: 0xdbe4ee, metalness: 0.9, roughness: 0.22 });
  const leadRing = new T.Mesh(new T.BoxGeometry(5.26, 5.26, 0.25), leadMat); leadRing.position.z = 0.125;
  soc.add(socMesh, leadRing);

  const ant = new T.Group();
  ant.name = 'RF_CERAMIC_ANT';
  ant.position.set(-1.00, -16.20, 1.05);
  ant.userData = { restPos: ant.position.clone(), travel_mm: 14.5, selectable: true, displayName: '2.45GHz 陶瓷芯片天线 (50.14Ω)' };
  const cerMat = new T.MeshStandardMaterial({ color: 0xf4f1ea, roughness: 0.35, metalness: 0.08 });
  const antBody = new T.Mesh(new T.BoxGeometry(2.6, 1.6, 1.2), cerMat); antBody.position.z = 0.60;
  const capL = new T.Mesh(new T.BoxGeometry(0.35, 1.64, 1.22), leadMat); capL.position.set(-1.425, 0, 0.60);
  const capR = new T.Mesh(new T.BoxGeometry(0.35, 1.64, 1.22), leadMat); capR.position.set(1.425, 0, 0.60);
  const goldStrip = new T.Mesh(new T.BoxGeometry(0.35, 4.0, 0.06), new T.MeshStandardMaterial({ color: 0xeab308, metalness: 0.9, roughness: 0.22 }));
  goldStrip.position.set(0, 2.8, 0.03);
  ant.add(antBody, capL, capR, goldStrip);

  const shield = new T.Group();
  shield.name = 'RF_SHIELD_CAN';
  shield.position.set(-1.00, -9.70, 1.10);
  shield.userData = {
    restPos: shield.position.clone(),
    jointName: 'RF_SHIELD_CAN',
    draggable: true,
    selectable: true,
    displayName: 'C75210 镍银射频屏蔽罩 (47.0 dB · 可沿 +Z 拔下)',
  };

  const shieldTex = makeLabelTexture(512, 440, '#c8d1dc', (ctx, w, h) => {
    for (let y = 0; y < h; y += 2) {
      ctx.fillStyle = y % 4 === 0 ? 'rgba(255,255,255,0.08)' : 'rgba(15,23,42,0.05)';
      ctx.fillRect(0, y, w, 1);
    }
    ctx.strokeStyle = '#64748b'; ctx.lineWidth = 8; ctx.strokeRect(18, 18, w - 36, h - 36);
    ctx.fillStyle = '#1e293b'; ctx.font = 'bold 42px Consolas, monospace'; ctx.fillText('PULSE RF-SHIELD', 68, 165);
    ctx.font = 'bold 28px Consolas, monospace'; ctx.fillStyle = '#334155';
    ctx.fillText('2.45GHz · -47.0 dB', 102, 225);
    ctx.fillText('C75210 Ni-Ag CAN', 118, 275);
    ctx.strokeStyle = '#475569'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(w / 2, 340, 26, 0, Math.PI * 2); ctx.stroke();
  });
  const canMat = new T.MeshStandardMaterial({ color: 0xd1d8e0, metalness: 0.90, roughness: 0.28, envMapIntensity: 0.9 });
  const canTopMat = new T.MeshStandardMaterial({ map: shieldTex, metalness: 0.85, roughness: 0.30, envMapIntensity: 0.9 });
  const t = 0.35, cw = 13.0, cd = 11.0, ch = 3.40;
  const lid = new T.Mesh(new T.BoxGeometry(cw, cd, t), [canMat, canMat, canMat, canMat, canTopMat, canMat]);
  lid.position.z = ch - t / 2;
  const wallN = new T.Mesh(new T.BoxGeometry(cw, t, ch - t), canMat); wallN.position.set(0, cd / 2 - t / 2, (ch - t) / 2);
  const wallS = new T.Mesh(new T.BoxGeometry(cw, t, ch - t), canMat); wallS.position.set(0, -cd / 2 + t / 2, (ch - t) / 2);
  const wallW = new T.Mesh(new T.BoxGeometry(t, cd - 2 * t, ch - t), canMat); wallW.position.set(-cw / 2 + t / 2, 0, (ch - t) / 2);
  const wallE = new T.Mesh(new T.BoxGeometry(t, cd - 2 * t, ch - t), canMat); wallE.position.set(cw / 2 - t / 2, 0, (ch - t) / 2);
  for (const sx of [-4.2, 4.2]) {
    for (const sy of [-cd / 2 - 0.12, cd / 2 + 0.12]) {
      const clip = new T.Mesh(new T.BoxGeometry(1.6, 0.24, 0.6), canMat);
      clip.position.set(sx, sy, 0.3);
      shield.add(clip);
    }
  }
  shield.add(lid, wallN, wallS, wallW, wallE);
  [soc, ant, shield].forEach((g) => g.traverse((m) => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } }));
  return { soc, ant, shield };
}

/** Build DC-DC Power Stage: U3_BUCK_5V_3V3, L1_BUCK_4R7, U4_LDO_1V2, C_BULK_470U */
export function buildPowerStage() {
  const leadMat = new T.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.90, roughness: 0.24 });
  const darkMat = new T.MeshStandardMaterial({ color: 0x1b1f28, roughness: 0.52, metalness: 0.12 });

  const u3 = new T.Group();
  u3.name = 'U3_BUCK_5V_3V3';
  u3.position.set(31.50, 25.50, 0.04);
  u3.userData = { restPos: u3.position.clone(), travel_mm: 54.0, selectable: true, displayName: 'U3 TPS62133 5V→3.3V 同步降压 (1.15W)' };
  const u3Tex = makeLabelTexture(192, 192, '#181c24', (ctx) => {
    ctx.fillStyle = '#e2e8f0'; ctx.font = 'bold 34px Consolas, monospace'; ctx.fillText('U3', 70, 78);
    ctx.font = 'bold 26px Consolas, monospace'; ctx.fillStyle = '#fbbf24'; ctx.fillText('5V>3V3', 44, 130);
  });
  const u3Body = new T.Mesh(new T.BoxGeometry(3.0, 3.0, 0.90), [darkMat, darkMat, darkMat, darkMat, new T.MeshStandardMaterial({ map: u3Tex, roughness: 0.45 }), darkMat]);
  u3Body.position.z = 0.45;
  const u3Legs = new T.Mesh(new T.BoxGeometry(3.4, 2.4, 0.24), leadMat); u3Legs.position.z = 0.12;
  u3.add(u3Body, u3Legs);

  const l1 = new T.Group();
  l1.name = 'L1_BUCK_4R7';
  l1.position.set(35.80, 25.50, 0.04);
  l1.userData = { restPos: l1.position.clone(), travel_mm: 56.0, selectable: true, displayName: 'L1 4.7µH 屏蔽功率电感 (0.35W)' };
  const l1Tex = makeLabelTexture(256, 256, '#272b34', (ctx, w, h) => {
    ctx.strokeStyle = '#3f4654'; ctx.lineWidth = 10; ctx.strokeRect(10, 10, w - 20, h - 20);
    ctx.fillStyle = '#f8fafc'; ctx.font = 'bold 92px Consolas, monospace'; ctx.fillText('4R7', 42, 162);
  });
  const l1Body = new T.Mesh(new T.BoxGeometry(4.0, 4.0, 3.00), [darkMat, darkMat, darkMat, darkMat, new T.MeshStandardMaterial({ map: l1Tex, roughness: 0.58, metalness: 0.18 }), darkMat]);
  l1Body.position.z = 1.50;
  const l1Pads = new T.Mesh(new T.BoxGeometry(4.3, 2.8, 0.35), leadMat); l1Pads.position.z = 0.18;
  l1.add(l1Body, l1Pads);

  const u4 = new T.Group();
  u4.name = 'U4_LDO_1V2';
  u4.position.set(30.50, 20.20, 0.04);
  u4.userData = { restPos: u4.position.clone(), travel_mm: 55.0, selectable: true, displayName: 'U4 AP2114HA 1.2V 低噪 LDO (0.55W)' };
  const u4Tex = makeLabelTexture(192, 192, '#181c24', (ctx) => {
    ctx.fillStyle = '#e2e8f0'; ctx.font = 'bold 34px Consolas, monospace'; ctx.fillText('U4', 70, 74);
    ctx.fillStyle = '#38d9a9'; ctx.font = 'bold 28px Consolas, monospace'; ctx.fillText('1V2 LDO', 34, 130);
  });
  const u4Body = new T.Mesh(new T.BoxGeometry(3.0, 3.0, 1.60), [darkMat, darkMat, darkMat, darkMat, new T.MeshStandardMaterial({ map: u4Tex, roughness: 0.45 }), darkMat]);
  u4Body.position.z = 0.80;
  const u4Tab = new T.Mesh(new T.BoxGeometry(1.8, 3.5, 0.30), leadMat); u4Tab.position.z = 0.15;
  u4.add(u4Body, u4Tab);

  const cbulk = new T.Group();
  cbulk.name = 'C_BULK_470U';
  cbulk.position.set(35.80, 19.80, 0.04);
  cbulk.userData = { restPos: cbulk.position.clone(), travel_mm: 58.0, selectable: true, displayName: 'C_BULK 470µF 10V 固态聚合物电容' };
  const cBase = new T.Mesh(new T.BoxGeometry(5.0, 5.0, 0.65), darkMat); cBase.position.z = 0.325;
  const cTex = makeLabelTexture(256, 256, '#d9e0e8', (ctx, w) => {
    ctx.fillStyle = '#1e1b4b'; ctx.fillRect(0, 0, w, 72);
    ctx.fillStyle = '#0f172a'; ctx.font = 'bold 46px Consolas, monospace'; ctx.fillText('470µF', 52, 152);
    ctx.font = 'bold 34px Consolas, monospace'; ctx.fillText('10V', 94, 206);
  });
  const canGeo = new T.CylinderGeometry(2.35, 2.35, 4.75, 28);
  canGeo.rotateX(Math.PI / 2);
  const canAl = new T.MeshStandardMaterial({ color: 0xd6dde6, metalness: 0.90, roughness: 0.24 });
  const canCap = new T.MeshStandardMaterial({ map: cTex, metalness: 0.82, roughness: 0.28 });
  const cCan = new T.Mesh(canGeo, [canAl, canCap, canAl]);
  cCan.position.z = 0.65 + 4.75 / 2;
  cbulk.add(cBase, cCan);

  [u3, l1, u4, cbulk].forEach((g) => g.traverse((m) => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } }));
  return { u3, l1, u4, cbulk };
}

/** Build draggable hollow 2-pin 2.54 mm Jumper Caps */
export function buildJumperCaps() {
  const makeJumper = (name, x, y, colorHex, label) => {
    const g = new T.Group();
    g.name = name;
    g.position.set(x, y, 3.20);
    g.userData = { restPos: g.position.clone(), jointName: name, draggable: true, selectable: true, displayName: label };
    const mat = new T.MeshStandardMaterial({ color: colorHex, roughness: 0.42, metalness: 0.08 });
    const gold = new T.MeshStandardMaterial({ color: 0xf5c542, metalness: 0.92, roughness: 0.22 });
    const outerW = 2.54, outerD = 5.08, h = 5.2, wallX = 0.68, wallY = 0.72;
    const wL = new T.Mesh(new T.BoxGeometry(wallX, outerD, h), mat); wL.position.set(-(outerW - wallX) / 2, 0, h / 2);
    const wR = new T.Mesh(new T.BoxGeometry(wallX, outerD, h), mat); wR.position.set((outerW - wallX) / 2, 0, h / 2);
    const wN = new T.Mesh(new T.BoxGeometry(outerW, wallY, h), mat); wN.position.set(0, (outerD - wallY) / 2, h / 2);
    const wS = new T.Mesh(new T.BoxGeometry(outerW, wallY, h), mat); wS.position.set(0, -(outerD - wallY) / 2, h / 2);
    const topCap = new T.Mesh(new T.BoxGeometry(outerW, outerD, 0.8), mat); topCap.position.set(0, 0, h + 0.4);
    const pullTab = new T.Mesh(new T.BoxGeometry(1.1, 3.6, 1.4), mat); pullTab.position.set(0, 0, h + 1.1);
    const bridge = new T.Mesh(new T.BoxGeometry(0.9, 3.0, 0.5), gold); bridge.position.set(0, 0, h - 0.5);
    g.add(wL, wR, wN, wS, topCap, pullTab, bridge);
    g.traverse((m) => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } });
    return g;
  };
  return {
    j1: makeJumper('JUMPER_CAP_1', 0.00, -26.45, 0xf59e0b, 'SWD 调试跳线帽 JUMPER_CAP_1 (可沿 +Z 拔插)'),
    j2: makeJumper('JUMPER_CAP_2', 14.10, 26.13, 0x06b6d4, 'GPIO 跳线帽 JUMPER_CAP_2 (可沿 +Z 拔插)'),
  };
}

/** Build pure-procedural 2-piece translucent PETG enclosure matching locked CAD geometry (supports live parametric rebuild) */
function buildProceduralEnclosure(isTop, material, wallMm = 2.2, partingGapMm = 0.25) {
  const g = new T.Group();
  const wall = Math.max(1.2, Math.min(3.8, Number(wallMm) || 2.2));
  const gap = Math.max(0.10, Math.min(0.60, Number(partingGapMm) || 0.25));
  const outerX = 102.6 + 2 * wall;
  const outerY = 73.1 + 2 * wall;
  const innerX = 102.6;
  const innerY = 73.1;

  const addSeg = (x0, x1, y0, y1, z0, z1) => {
    const sx = x1 - x0, sy = y1 - y0, sz = z1 - z0;
    if (sx <= 0.05 || sy <= 0.05 || sz <= 0.05) return;
    const m = new T.Mesh(new T.BoxGeometry(sx, sy, sz), material);
    m.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
    m.castShadow = true;
    m.receiveShadow = true;
    g.add(m);
  };

  if (!isTop) {
    // ENCLOSURE_BOTTOM: floor top fixed at -7.80 so board bosses stay seated; outer wall & floor grow with wall thickness
    const zFloorBot = -7.80 - wall;
    addSeg(-outerX / 2, outerX / 2, -outerY / 2, outerY / 2, zFloorBot, -7.8);
    addSeg(-outerX / 2, outerX / 2, innerY / 2, outerY / 2, -7.8, 1.8);
    addSeg(-outerX / 2, outerX / 2, -outerY / 2, -innerY / 2, -7.8, 1.8);
    addSeg(-outerX / 2, -innerX / 2, -innerY / 2, innerY / 2, -7.8, 1.8);
    addSeg(innerX / 2, outerX / 2, -innerY / 2, innerY / 2, -7.8, 1.8);
    // USB-C Iter-2 structural reinforcement rib beneath receptacle
    addSeg(-9.0, 6.2, 28.0, innerY / 2, -7.8, -1.7);
    const bossGeo = new T.CylinderGeometry(3.2, 3.6, 0.20, 20);
    bossGeo.rotateX(Math.PI / 2);
    for (const [bx, by] of [[-47, -32.25], [-47, 32.25], [47, -32.25], [47, 32.25]]) {
      const boss = new T.Mesh(bossGeo, material);
      boss.position.set(bx, by, -7.70);
      g.add(boss);
    }
  } else {
    // ENCLOSURE_TOP: parting rim starts at 1.80 + partingGapMm, roof inner fixed at 11.80, outer roof = 11.80 + wall
    const z0 = 1.80 + gap, zRoof0 = 11.80, zRoof1 = 11.80 + wall;
    addSeg(-outerX / 2, -7.2, innerY / 2, outerY / 2, z0, zRoof0);
    addSeg(4.3, outerX / 2, innerY / 2, outerY / 2, z0, zRoof0);
    addSeg(-7.2, 4.3, innerY / 2, outerY / 2, 7.6, zRoof0);

    addSeg(-outerX / 2, -45.5, -outerY / 2, -innerY / 2, z0, zRoof0);
    addSeg(-25.5, -24.2, -outerY / 2, -innerY / 2, z0, zRoof0);
    addSeg(-14.5, 7.0, -outerY / 2, -innerY / 2, z0, zRoof0);
    addSeg(17.8, outerX / 2, -outerY / 2, -innerY / 2, z0, zRoof0);
    addSeg(-45.5, 17.8, -outerY / 2, -innerY / 2, 7.2, zRoof0);

    for (const side of [-1, 1]) {
      const xa = side < 0 ? -outerX / 2 : innerX / 2;
      const xb = side < 0 ? -innerX / 2 : outerX / 2;
      addSeg(xa, xb, -innerY / 2, -9.6, z0, zRoof0);
      addSeg(xa, xb, 29.2, innerY / 2, z0, zRoof0);
      addSeg(xa, xb, -9.6, 29.2, 7.2, zRoof0);
    }
    addSeg(-outerX / 2, -19.2, -outerY / 2, outerY / 2, zRoof0, zRoof1);
    addSeg(-14.8, 11.9, 34.4, outerY / 2, zRoof0, zRoof1);
    addSeg(-14.8, 11.9, -outerY / 2, -29.8, zRoof0, zRoof1);
    addSeg(-14.8, -4.6, -29.8, -18.0, zRoof0, zRoof1);
    addSeg(4.6, 11.9, -29.8, -18.0, zRoof0, zRoof1);
    for (let y = -16.5; y <= 31.5; y += 6.0) {
      addSeg(-14.8, 11.9, y, y + 3.2, zRoof0, zRoof1);
    }
    addSeg(16.3, outerX / 2, -18.2, 16.0, zRoof0, zRoof1);
    addSeg(16.3, outerX / 2, 30.0, outerY / 2, zRoof0, zRoof1);
    for (let y = 17.5; y <= 28.0; y += 3.5) {
      addSeg(16.3, outerX / 2, y, y + 1.8, zRoof0, zRoof1);
    }
    addSeg(16.3, 18.5, -outerY / 2, -18.2, zRoof0, zRoof1);
    addSeg(45.2, outerX / 2, -outerY / 2, -18.2, zRoof0, zRoof1);
    addSeg(18.5, 45.2, -outerY / 2, -35.2, zRoof0, zRoof1);
  }
  return g;
}

export function buildEnclosurePair() {
  const makeMat = (colorHex) => new T.MeshPhysicalMaterial({
    color: colorHex,
    roughness: 0.34,
    metalness: 0.08,
    transparent: true,
    opacity: 0.42,
    transmission: 0.12,
    side: T.DoubleSide,
    depthWrite: false,
  });

  const topMat = makeMat(0x52739e);
  const botMat = makeMat(0x283850);

  const buildShell = (name, isTop, mat) => {
    const group = new T.Group();
    group.name = name;
    const edgeMat = new T.LineBasicMaterial({ color: isTop ? 0x0fb59b : 0x64748b, transparent: true, opacity: 0.42 });

    const populate = (wallMm, gapMm) => {
      while (group.children.length) {
        const ch = group.children[0];
        ch.traverse((o) => { if (o.geometry) o.geometry.dispose(); });
        group.remove(ch);
      }
      const proc = buildProceduralEnclosure(isTop, mat, wallMm, gapMm);
      group.add(proc);
      proc.traverse((m) => {
        if (m.isMesh) {
          m.add(new T.LineSegments(new T.EdgesGeometry(m.geometry, 25), edgeMat));
        }
      });
    };
    populate(2.2, 0.25);

    group.userData = {
      restPos: new T.Vector3(0, 0, 0),
      jointName: name,
      draggable: true,
      selectable: true,
      source: 'procedural_locked_cad',
      materialRef: mat,
      rebuildParametric: populate,
      displayName: isTop ? '3D打印防尘百叶上壳 ENCLOSURE_TOP (PETG)' : '3D打印加强筋底壳 ENCLOSURE_BOTTOM (PETG)',
    };
    return group;
  };

  const top = buildShell('ENCLOSURE_TOP', true, topMat);
  const bottom = buildShell('ENCLOSURE_BOTTOM', false, botMat);
  return { top, bottom, topMat, botMat };
}

/**
 * Build CNC-Machined Anodized 6061-T6 Aluminum Heatsink Baseplate with 12x Bar-Cohen Cooling Fins.
 * Mounted cleanly beneath ENCLOSURE_BOTTOM at Z in [-16.20, -10.20] (0.20 mm TIM interface gap).
 */
export function buildAl6061HeatsinkBaseplate() {
  const group = new T.Group();
  group.name = 'AL6061_HEATSINK_BASEPLATE';

  const W = 107.0, H = 77.5;
  const zTop = -10.20;
  const zDeckBot = -12.40;
  const zFinBot = -16.20;
  const deckH = zTop - zDeckBot;   // 2.20 mm
  const finH = zDeckBot - zFinBot; // 3.80 mm

  const deckTex = makeLabelTexture(512, 384, '#242d3b', (ctx, w, h) => {
    // Subtle CNC fly-cut circular toolmark sheen
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.12)';
    ctx.lineWidth = 2;
    for (let x = 32; x < w; x += 64) {
      for (let y = 32; y < h; y += 64) {
        ctx.beginPath(); ctx.arc(x, y, 42, 0, Math.PI * 2); ctx.stroke();
      }
    }
    ctx.strokeStyle = '#475569'; ctx.lineWidth = 5; ctx.strokeRect(10, 10, w - 20, h - 20);
    ctx.fillStyle = '#cbd5e1'; ctx.font = 'bold 20px Consolas, monospace';
    ctx.fillText('AL 6061-T6 · 12-FIN BAR-COHEN HEATSINK', 22, h - 22);
  });

  const alMat = new T.MeshStandardMaterial({
    color: 0x2a3342,
    metalness: 0.86,
    roughness: 0.30,
    envMapIntensity: 0.95,
  });
  const alTopMat = new T.MeshStandardMaterial({
    map: deckTex,
    metalness: 0.82,
    roughness: 0.28,
    envMapIntensity: 0.95,
  });
  const timMat = new T.MeshStandardMaterial({
    color: 0x38bdf8,
    roughness: 0.55,
    metalness: 0.05,
    transparent: true,
    opacity: 0.72,
  });
  const edgeMat = new T.LineBasicMaterial({ color: 0x64748b, transparent: true, opacity: 0.45 });

  // Main CNC milled base deck (Z: -12.40 .. -10.20)
  const deckGeo = new T.BoxGeometry(W, H, deckH);
  const deck = new T.Mesh(deckGeo, [alMat, alMat, alMat, alMat, alTopMat, alMat]);
  deck.position.set(0, 0, (zTop + zDeckBot) / 2);
  deck.castShadow = true;
  deck.receiveShadow = true;
  deck.add(new T.LineSegments(new T.EdgesGeometry(deckGeo, 28), edgeMat));
  group.add(deck);

  // 12x Bar-Cohen Optimal Natural-Convection Fins along Y (Z: -16.20 .. -12.40)
  const finCount = 12;
  const finThick = 2.0;
  const finLen = H - 3.0;
  const spanX = W - 8.0;
  const finGeo = new T.BoxGeometry(finThick, finLen, finH);
  const finMeshes = [];
  for (let i = 0; i < finCount; i++) {
    const fx = -spanX / 2 + (i / (finCount - 1)) * spanX;
    const fin = new T.Mesh(finGeo, alMat);
    fin.position.set(fx, 0, (zDeckBot + zFinBot) / 2);
    fin.castShadow = true;
    fin.receiveShadow = true;
    fin.add(new T.LineSegments(new T.EdgesGeometry(finGeo, 28), edgeMat));
    group.add(fin);
    finMeshes.push(fin);
  }

  // 3x Silicone TIM thermal interface pads on top surface under MCU, RF SoC, and Buck stage
  const timPads = [
    [-0.45, 8.65, 16, 16],
    [-1.00, -9.70, 12, 11],
    [32.5, 22.8, 14, 12],
  ];
  for (const [tx, ty, tw, th] of timPads) {
    const pad = new T.Mesh(new T.BoxGeometry(tw, th, 0.16), timMat);
    pad.position.set(tx, ty, zTop + 0.08);
    group.add(pad);
  }

  // 4x Machined M3 corner mounting collars
  const holeMat = new T.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.7, roughness: 0.4 });
  const holeGeo = new T.CylinderGeometry(1.7, 1.7, deckH + 0.12, 16);
  holeGeo.rotateX(Math.PI / 2);
  for (const [mx, my] of [[-47, -32.25], [-47, 32.25], [47, -32.25], [47, 32.25]]) {
    const h = new T.Mesh(holeGeo, holeMat);
    h.position.set(mx, my, (zTop + zDeckBot) / 2);
    group.add(h);
  }

  group.userData = {
    restPos: new T.Vector3(0, 0, 0),
    jointName: 'AL6061_HEATSINK_BASEPLATE',
    draggable: true,
    selectable: true,
    finHeightMm: 4.0,
    setFinHeight: (targetH = 4.0) => {
      const h = Math.max(2.0, Math.min(8.5, Number(targetH) || 4.0));
      const scaleZ = h / 4.0;
      const effH = finH * scaleZ;
      group.userData.finHeightMm = h;
      for (const fm of finMeshes) {
        fm.scale.z = scaleZ;
        fm.position.z = zDeckBot - effH * 0.5;
      }
    },
    displayName: 'CNC 6061-T6 阳极氧化铝 12 鳍散热底座 (Bar-Cohen)',
  };
  return group;
}
