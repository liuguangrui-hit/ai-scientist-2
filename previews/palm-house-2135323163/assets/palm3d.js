import * as THREE from './three.module.min.js';

// ================== 场景常量（同步自 layout.py，Three.js Y-up: x=X_kit, y=Z_kit, z=-Y_kit） ==================
const DECK_Y = 11.40;
const EYE_H = 1.66;
const STAIR_CX = 6.15, STAIR_CZ = 5.73;
const PLAT_CX = 11.67, PLAT_CZ = -0.20, PLAT_R = 2.66;
const LEAF_POS = new THREE.Vector3(-5.62, 0.47, -0.06);
const SPLASH_POS = new THREE.Vector3(-5.20, 0.02, -0.42);
const POND_POLY = [
  [-10.2, -0.9], [-10.35, -0.2], [-10.0, 0.5], [-9.6, 1.3], [-9.1, 2.0], [-8.6, 2.7], [-8.0, 3.3],
  [-7.2, 3.75], [-6.3, 3.85], [-5.4, 3.6], [-4.5, 3.35], [-3.5, 3.2], [-2.6, 3.25], [-1.7, 3.5],
  [-0.7, 3.95], [0.4, 4.45], [1.3, 4.45], [2.1, 4.2], [2.8, 3.75], [3.5, 3.3], [4.0, 2.8],
  [4.4, 1.6], [3.9, 0.3], [3.4, -0.6], [4.0, -1.6], [4.2, -2.8], [4.0, -4.0], [3.0, -4.6],
  [2.0, -5.0], [0.7, -5.2], [-0.5, -5.3], [-1.3, -5.0], [-2.5, -4.8], [-3.5, -4.5], [-4.4, -4.15],
  [-5.5, -3.7], [-6.5, -3.45], [-7.5, -3.35], [-8.2, -3.3], [-9.2, -2.8], [-9.9, -2.0],
];
const WALK_C = [
  [6.15, 4.93], [7.20, 4.93], [8.40, 4.93], [9.30, 4.60],
  [9.95, 3.90], [10.20, 3.10], [10.20, 2.38], [10.85, 1.25],
];

// 9 个可一键传送的自由漫游机位（对应原片 9 段镜头）
export const TELEPORTS = [
  { pos: [-40.5, 0.68, -6.2], yaw: 0.145, pitch: 0.06, zone: 'ground', stairS: 0 },
  { pos: [-22.4, 0.18, 0.0],  yaw: 0.0,  pitch: 0.01, zone: 'ground', stairS: 0 },
  { pos: [-8.8,  0.0,  1.8],  yaw: -0.34, pitch: -0.22, zone: 'ground', stairS: 0 },
  { pos: [-5.5,  0.0,  2.2],  yaw: -0.06, pitch: 0.06, zone: 'ground', stairS: 0 },
  { pos: [6.15,  3.8,  4.80], yaw: 0.0,  pitch: 0.12, zone: 'stair',  stairS: 0.333 },
  { pos: [7.08,  7.6,  5.73], yaw: -1.5, pitch: 0.08, zone: 'stair',  stairS: 0.667 },
  { pos: [7.40,  DECK_Y, 4.93], yaw: -0.28, pitch: 0.0, zone: 'deck', stairS: 1.0 },
  { pos: [10.2,  DECK_Y, 2.60], yaw: -1.8, pitch: 0.45, zone: 'deck', stairS: 1.0 },
  { pos: [11.67, DECK_Y, -0.20], yaw: Math.PI, pitch: -0.26, zone: 'deck', stairS: 1.0 },
];

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const smoothstep = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };

function filmDoorAngle(group, frame) {
  const [a, b, m] = group === 'inner' ? [182, 200, 86] : [129, 150, 88];
  const t = clamp((frame - a) / (b - a), 0, 1);
  return m * t * t * (3 - 2 * t);
}

function outdoorSnowY(x, z) {
  const r = Math.hypot(x, z);
  if (r < 18.2) return 0;
  if (x > -21.0 && x < -17.5 && Math.abs(z) < 2.1) return 0;
  const t = clamp((-21.2 - x) / 22.8, 0, 1);
  let y = 0.24 + t * 0.50;
  const blend = smoothstep(-22.2, -20.85, x) * (1 - smoothstep(1.2, 2.2, Math.abs(z)));
  y *= (1 - blend);
  return Math.max(0, y);
}

function pointInPoly(px, pz, poly) {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, zi] = poly[i], [xj, zj] = poly[j];
    if (((zi > pz) !== (zj > pz)) && (px < (xj - xi) * (pz - zi) / (zj - zi + 1e-9) + xi)) {
      inside = !inside;
    }
  }
  return inside;
}

function pushOutPond(pos) {
  if (!pointInPoly(pos.x, pos.z, POND_POLY)) return;
  let bestD = 1e9, bx = pos.x, bz = pos.z;
  for (let i = 0; i < POND_POLY.length; i++) {
    const [ax, az] = POND_POLY[i], [cx, cz] = POND_POLY[(i + 1) % POND_POLY.length];
    const dx = cx - ax, dz = cz - az, l2 = dx * dx + dz * dz + 1e-9;
    const t = clamp(((pos.x - ax) * dx + (pos.z - az) * dz) / l2, 0, 1);
    const qx = ax + t * dx, qz = az + t * dz;
    const d = Math.hypot(pos.x - qx, pos.z - qz);
    if (d < bestD) { bestD = d; bx = qx; bz = qz; }
  }
  const nx = pos.x - bx, nz = pos.z - bz, nl = Math.hypot(nx, nz) + 1e-6;
  // 向池外推开 0.42m
  const ox = bx - (nx / nl) * 0.42, oz = bz - (nz / nl) * 0.42;
  if (!pointInPoly(ox, oz, POND_POLY)) { pos.x = ox; pos.z = oz; }
  else { pos.x = bx + (nx / nl) * 0.42; pos.z = bz + (nz / nl) * 0.42; }
}

function distToPolyline(px, pz, pts) {
  let best = 1e9, bx = px, bz = pz;
  for (let i = 0; i < pts.length - 1; i++) {
    const [ax, az] = pts[i], [cx, cz] = pts[i + 1];
    const dx = cx - ax, dz = cz - az, l2 = dx * dx + dz * dz + 1e-9;
    const t = clamp(((px - ax) * dx + (pz - az) * dz) / l2, 0, 1);
    const qx = ax + t * dx, qz = az + t * dz;
    const d = Math.hypot(px - qx, pz - qz);
    if (d < best) { best = d; bx = qx; bz = qz; }
  }
  return { d: best, x: bx, z: bz };
}

function makeGlowTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const g = c.getContext('2d');
  const gr = g.createRadialGradient(64, 64, 2, 64, 64, 64);
  gr.addColorStop(0.0, 'rgba(255,220,145,0.95)');
  gr.addColorStop(0.28, 'rgba(255,168,78,0.45)');
  gr.addColorStop(0.65, 'rgba(255,130,45,0.10)');
  gr.addColorStop(1.0, 'rgba(255,120,40,0.0)');
  g.fillStyle = gr;
  g.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeEnvTexture(renderer) {
  // 纯程序生成「室外暮蓝雪夜 + 室内暖金漫反射」环境贴图，让铜扶手、玻璃与水面获得真实反射
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envScene = new THREE.Scene();
  const dome = new THREE.Mesh(
    new THREE.SphereGeometry(50, 24, 16),
    new THREE.ShaderMaterial({
      side: THREE.BackSide,
      vertexShader: `varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
      fragmentShader: `varying vec3 vDir; void main(){
        float h = clamp(vDir.y, -1.0, 1.0);
        vec3 sky = mix(vec3(0.18, 0.27, 0.44), vec3(0.08, 0.14, 0.28), pow(max(h, 0.0), 0.6));
        vec3 warm = vec3(0.68, 0.40, 0.18) * smoothstep(0.35, -0.35, h);
        vec3 col = mix(warm, sky, smoothstep(-0.18, 0.25, h));
        float lamp = pow(max(0.0, sin(atan(vDir.z, vDir.x) * 6.0)), 6.0) * smoothstep(0.5, -0.1, abs(h - 0.12));
        col += vec3(1.4, 0.85, 0.36) * lamp * 0.45;
        gl_FragColor = vec4(col, 1.0);
      }`,
    })
  );
  envScene.add(dome);
  const rt = pmrem.fromScene(envScene, 0.04);
  pmrem.dispose();
  return rt.texture;
}

export class PalmHouse3D {
  constructor(canvas, callbacks = {}) {
    this.canvas = canvas;
    this.cb = callbacks;
    this.clock = 0;
    this.cinemaMode = false;
    this.cinemaTime = 0;
    this.lastShot = -1;
    this.muted = true; // 浏览器默认静音，点击声音按钮或主动交互后开启
    this.running = true;

    // 物理玩家状态
    this.player = {
      pos: new THREE.Vector3(-40.5, 0.68, -6.2),
      yaw: 0.145,
      pitch: 0.06,
      zone: 'ground', // 'ground' | 'stair' | 'deck'
      stairS: 0,
      outerDoorDeg: 0,
      innerDoorDeg: 0,
      savedPos: new THREE.Vector3(),
      savedYaw: 0,
      savedPitch: 0,
      savedZone: 'ground',
      savedStairS: 0,
    };

    // 输入状态
    this.keys = new Set();
    this.drag = { active: false, x: 0, y: 0, id: -1 };
    this.joy = { x: 0, y: 0 };
    this.ring = new THREE.Vector4(SPLASH_POS.x, SPLASH_POS.z, -100, 0);
    this.nextAutoDrop = 4.0;

    // 动画实体引用
    this.doorGroups = [];
    this.koiObjs = [];
    this.dropMesh = null;
    this.campath = null;
    this.shaderUniforms = {
      uTime: { value: 0 },
      uCamPos: { value: new THREE.Vector3() },
      uRing: { value: this.ring },
    };

    this._initRenderer();
    this._initScene();
    this._initAudio();
    this._bindControls();
  }

  _initRenderer() {
    this.renderer = new THREE.WebGLRenderer({
      canvas: this.canvas,
      antialias: true,
      powerPreference: 'high-performance',
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.04;
    this.renderer.shadowMap.enabled = false;
  }

  _initScene() {
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x131e33);
    this.scene.fog = new THREE.FogExp2(0x172338, 0.0085);
    this.scene.environment = makeEnvTexture(this.renderer);

    this.camera = new THREE.PerspectiveCamera(52, 16 / 9, 0.12, 620);
    this._resize();

    // 天穹暮色球（M_Sky GLSL）
    const skyMat = new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      uniforms: { uTime: this.shaderUniforms.uTime },
      vertexShader: `varying vec3 vDir; void main(){ vDir = normalize(position); vec4 wp = modelMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * viewMatrix * wp; }`,
      fragmentShader: `
        uniform float uTime;
        varying vec3 vDir;
        float h2(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
        float n2(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f); return mix(mix(h2(i),h2(i+vec2(1,0)),f.x), mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x), f.y); }
        float fbm(vec2 p){ float v=0.0, a=0.5; for(int i=0;i<4;i++){ v+=a*n2(p); p*=2.05; a*=0.5; } return v; }
        void main(){
          float z = clamp(vDir.y, 0.0, 1.0);
          vec2 q = vDir.xz / (vDir.y + 0.24);
          float cl = fbm(q * 1.4 + vec2(uTime * 0.005, 0.0));
          vec3 horizon = vec3(0.25, 0.34, 0.50);
          vec3 zenith  = vec3(0.11, 0.18, 0.33);
          vec3 col = mix(horizon, zenith, pow(z, 0.58)) * (0.86 + 0.34 * cl);
          gl_FragColor = vec4(col, 1.0);
        }
      `,
    });
    this.skyDome = new THREE.Mesh(new THREE.SphereGeometry(420, 32, 18), skyMat);
    this.scene.add(this.skyDome);

    // 灯光系统：精简为 4 盏核心暖光 PointLight + 冷蓝雪夜天光，兼顾电影冷暖层次与 60fps 帧率
    const hemi = new THREE.HemisphereLight(0x7ba4e0, 0x302216, 0.80);
    this.scene.add(hemi);

    const moon = new THREE.DirectionalLight(0x7ea8f5, 1.05);
    moon.position.set(-45, 55, 32);
    this.scene.add(moon);

    const warmPoints = [
      // 门厅入口暖光
      [-18.8, 3.3, 0.0, 0xffaa50, 22, 19],
      // 圆厅中心与穹顶暖光
      [0.0, 9.2, 0.0, 0xffa64c, 58, 34],
      // 瀑布与荷池柔暖补光
      [1.8, 4.0, 1.2, 0xffb362, 34, 22],
      // 旋梯与木平台暖光
      [10.2, 12.6, 1.4, 0xffac52, 46, 26],
    ];
    for (const [x, y, z, col, int, dist] of warmPoints) {
      const pl = new THREE.PointLight(col, int, dist, 1.45);
      pl.position.set(x, y, z);
      this.scene.add(pl);
    }

    // 10,000 片 GPU 顶点着色器暴雪粒子（含完整建筑内外排除体，保证室内无雪！）
    this._buildSnowstorm();
  }

  _buildSnowstorm() {
    const N = 10000;
    const pos = new Float32Array(N * 3);
    const rnd = new Float32Array(N * 3);
    for (let i = 0; i < N; i++) {
      pos[i * 3]     = (Math.random() - 0.5) * 38;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 24;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 38;
      rnd[i * 3]     = Math.random();
      rnd[i * 3 + 1] = Math.random();
      rnd[i * 3 + 2] = Math.random();
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('aRnd', new THREE.BufferAttribute(rnd, 3));

    const mat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.NormalBlending,
      uniforms: {
        uTime: this.shaderUniforms.uTime,
        uCam: this.shaderUniforms.uCamPos,
        uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 2) },
      },
      vertexShader: `
        attribute vec3 aRnd;
        uniform float uTime;
        uniform vec3 uCam;
        uniform float uPixelRatio;
        varying float vAlpha;
        varying float vWarm;
        void main(){
          vec3 box = vec3(38.0, 24.0, 38.0);
          vec3 vel = vec3(0.85, -1.65, 1.15) * vec3(0.7 + 0.6*aRnd.y, 0.72 + 0.56*aRnd.x, 0.7 + 0.6*aRnd.z);
          float ph = aRnd.z * 6.28318;
          vec3 sway = vec3(sin(uTime * (1.0 + aRnd.y) + ph), 0.15 * sin(uTime * 1.8 + ph), cos(uTime * (0.9 + aRnd.x) + ph * 1.4)) * mix(0.08, 0.25, aRnd.x);
          vec3 p = position + vel * uTime + sway;
          vec3 rel = p - uCam;
          rel = (fract(rel / box + 0.5) - 0.5) * box;
          vec3 W = uCam + rel;

          // 建筑排除体（圆厅 + 两翼 + 门廊），室内绝不下雪
          float r = length(W.xz), y = W.y;
          float roof = y < 10.8 ? 18.85 : (y < 14.8 ? mix(18.85, 13.85, (y - 10.8) / 4.0) : (y < 18.5 ? 13.85 : 13.85 * sqrt(clamp(1.0 - pow((y - 18.5) / 5.8, 2.0), 0.0, 1.0))));
          float inRot = step(r, roof) * step(-0.5, y);
          float inWing = step(abs(W.x), 5.6) * step(16.5, abs(W.z)) * step(abs(W.z), 34.6) * step(y, 10.0 - 0.52 * abs(W.x));
          float inPorch = step(-22.2, W.x) * step(W.x, -17.5) * step(abs(W.z), 2.5) * step(y, 4.9);
          float keep = 1.0 - clamp(inRot + inWing + inPorch, 0.0, 1.0);
          keep *= step(0.15, y);

          vec4 mv = modelViewMatrix * vec4(W, 1.0);
          float dist = max(-mv.z, 0.5);
          float fade = keep * smoothstep(0.6, 1.8, dist) * smoothstep(22.0, 12.0, dist);
          vAlpha = fade * mix(0.55, 0.96, aRnd.y);
          vWarm = (1.0 - smoothstep(18.0, 26.0, r)) * (1.0 - smoothstep(12.0, 18.0, y));
          gl_PointSize = clamp((mix(16.0, 44.0, aRnd.x * aRnd.x) * uPixelRatio) / dist, 1.5, 18.0) * step(0.01, vAlpha);
          gl_Position = projectionMatrix * mv;
        }
      `,
      fragmentShader: `
        varying float vAlpha;
        varying float vWarm;
        void main(){
          float d = length(gl_PointCoord - 0.5) * 2.0;
          if (d > 1.0 || vAlpha < 0.01) discard;
          float soft = smoothstep(1.0, 0.15, d);
          vec3 col = mix(vec3(0.88, 0.94, 1.0), vec3(1.0, 0.92, 0.80), vWarm * 0.40);
          gl_FragColor = vec4(col, soft * vAlpha);
        }
      `,
    });
    const pts = new THREE.Points(geo, mat);
    pts.frustumCulled = false;
    this.scene.add(pts);
  }

  _makeMaterial(slot, info) {
    const base = new THREE.Color().setRGB(info.base[0], info.base[1], info.base[2], THREE.LinearSRGBColorSpace);
    const kind = info.kind;

    if (slot === 'glass') {
      return new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        side: THREE.DoubleSide,
        uniforms: {
          uCam: this.shaderUniforms.uCamPos,
          uTime: this.shaderUniforms.uTime,
        },
        vertexShader: `
          attribute vec4 color;
          varying vec3 vWorldPos;
          varying vec3 vWorldNrm;
          varying vec4 vCol;
          varying vec2 vUv;
          void main(){
            vCol = color;
            vUv = uv;
            #ifdef USE_INSTANCING
              vec4 wp = modelMatrix * instanceMatrix * vec4(position, 1.0);
              vWorldNrm = normalize(mat3(modelMatrix) * mat3(instanceMatrix) * normal);
            #else
              vec4 wp = modelMatrix * vec4(position, 1.0);
              vWorldNrm = normalize(mat3(modelMatrix) * normal);
            #endif
            vWorldPos = wp.xyz;
            gl_Position = projectionMatrix * viewMatrix * wp;
          }
        `,
        fragmentShader: `
          uniform vec3 uCam;
          uniform float uTime;
          varying vec3 vWorldPos;
          varying vec3 vWorldNrm;
          varying vec4 vCol;
          varying vec2 vUv;
          float h2(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
          float n2(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f); return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y); }
          void main(){
            vec3 V = normalize(uCam - vWorldPos);
            vec3 N = normalize(vWorldNrm);
            float fres = pow(1.0 - abs(dot(V, N)), 2.6);
            float camInRot = 1.0 - smoothstep(20.5, 23.5, length(uCam.xz));
            float camInPorch = step(-21.8, uCam.x) * (1.0 - smoothstep(1.9, 2.5, abs(uCam.z)));
            float outSide = clamp(1.0 - max(camInRot, camInPorch), 0.0, 1.0);

            float rim = clamp(vCol.r, 0.0, 1.0);
            float n = n2(vWorldPos.xz * 2.2 + vWorldPos.y * 1.7);
            float frost = smoothstep(0.28, 0.92, rim * 0.9 + (n - 0.42) * 0.55);
            float hGrad = mix(1.18, 0.78, clamp((vWorldPos.y - 2.0) / 20.0, 0.0, 1.0));

            vec3 inCol = mix(vec3(0.42, 0.56, 0.74), vec3(0.76, 0.86, 0.98), frost * 0.8 + fres * 0.45);
            vec3 outCol = mix(vec3(0.95, 0.58, 0.28), vec3(1.15, 0.78, 0.44), n * 0.5 + rim * 0.4) * hGrad;
            vec3 col = mix(inCol, outCol, outSide);
            float opaIn = clamp(0.14 + frost * 0.30 + fres * 0.28, 0.10, 0.62);
            float opaOut = clamp(0.24 + frost * 0.22 + fres * 0.24, 0.16, 0.58);
            gl_FragColor = vec4(col, mix(opaIn, opaOut, outSide));
          }
        `,
      });
    }

    if (slot === 'glass_door' || slot === 'water_drop') {
      return new THREE.MeshPhysicalMaterial({
        color: 0xdceeff, roughness: 0.08, metalness: 0.0, transparent: true,
        opacity: slot === 'water_drop' ? 0.82 : 0.18, side: THREE.DoubleSide, depthWrite: false,
      });
    }

    if (kind === 'water') {
      return new THREE.ShaderMaterial({
        transparent: true,
        uniforms: {
          uTime: this.shaderUniforms.uTime,
          uCam: this.shaderUniforms.uCamPos,
          uRing: this.shaderUniforms.uRing,
        },
        vertexShader: `
          varying vec3 vWP;
          void main(){
            #ifdef USE_INSTANCING
              vec4 wp = modelMatrix * instanceMatrix * vec4(position, 1.0);
            #else
              vec4 wp = modelMatrix * vec4(position, 1.0);
            #endif
            vWP = wp.xyz;
            gl_Position = projectionMatrix * viewMatrix * wp;
          }
        `,
        fragmentShader: `
          uniform float uTime;
          uniform vec3 uCam;
          uniform vec4 uRing;
          varying vec3 vWP;
          void main(){
            vec2 q = vWP.xz;
            vec2 fallAt = vec2(3.07, 1.78);
            float df = length(q - fallAt);
            float rough = exp(-max(df - 0.6, 0.0) * 0.55);
            vec2 g = vec2(0.0);
            for(int i=0;i<8;i++){
              float an = float(i) * 2.39996 + 0.4;
              vec2 d = vec2(cos(an), sin(an));
              float k = 6.0 + float(i) * 3.1;
              float w = 1.6 + float(i) * 0.65;
              g += d * (0.012 + 0.055 * rough) * cos(dot(d, q) * k - uTime * w);
            }
            // 同心水珠波纹（与 UE Ring0 一致）
            float age = uTime - uRing.z;
            if (age >= 0.0 && age < 9.0 && uRing.w > 0.0) {
              vec2 e = q - uRing.xy;
              float l = max(length(e), 0.01);
              float front = age * 0.46;
              float env = exp(-pow((l - front * 0.72) / (0.10 + 0.15 * age), 2.0)) * exp(-age * 0.36) * smoothstep(0.0, 0.04, l);
              g += (e / l) * uRing.w * 1.9 * env * sin((l - front) * 58.0);
            }
            vec3 N = normalize(vec3(-g.x, 1.0, -g.y));
            vec3 V = normalize(uCam - vWP);
            float fres = pow(1.0 - max(dot(N, V), 0.0), 3.2);
            vec3 deep = vec3(0.032, 0.145, 0.118);
            vec3 reflSky = mix(vec3(0.16, 0.28, 0.38), vec3(0.46, 0.38, 0.26), 0.35 + 0.35 * N.x);
            vec3 L = normalize(vec3(0.15, 0.92, -0.35));
            float spec = pow(max(dot(reflect(-L, N), V), 0.0), 64.0);
            vec3 col = mix(deep, reflSky, clamp(0.16 + fres * 0.72, 0.0, 0.88)) + vec3(0.95, 0.88, 0.75) * spec * 0.55;
            gl_FragColor = vec4(col, 0.90);
          }
        `,
      });
    }

    if (slot === 'fall' || slot === 'foam') {
      return new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        side: THREE.DoubleSide,
        uniforms: { uTime: this.shaderUniforms.uTime, uFoam: { value: slot === 'foam' ? 1.0 : 0.0 } },
        vertexShader: `
          attribute vec4 color;
          varying vec2 vUv; varying vec4 vCol; varying vec3 vWP;
          void main(){
            vUv = uv; vCol = color;
            #ifdef USE_INSTANCING
              vec4 wp = modelMatrix * instanceMatrix * vec4(position, 1.0);
            #else
              vec4 wp = modelMatrix * vec4(position, 1.0);
            #endif
            vWP = wp.xyz;
            gl_Position = projectionMatrix * viewMatrix * wp;
          }
        `,
        fragmentShader: `
          uniform float uTime; uniform float uFoam;
          varying vec2 vUv; varying vec4 vCol; varying vec3 vWP;
          float h2(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
          float n2(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f); return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y); }
          void main(){
            if (uFoam > 0.5) {
              float a = n2(vWP.xz * 7.0 + vec2(sin(uTime*0.7), uTime*0.9));
              float b = n2(vWP.xz * 18.0 - vec2(uTime*1.1, 0.0));
              float opa = clamp((vCol.r * 1.2 + (a - 0.5) * 0.9 + (b - 0.5) * 0.4) * 0.75, 0.0, 0.85);
              gl_FragColor = vec4(vec3(0.84, 0.90, 0.94), opa);
              return;
            }
            float s = vUv.y + uTime * 1.45;
            float turb = n2(vec2(vUv.x * 5.0, s * 2.8)) - 0.5;
            float x = vUv.x + turb * 0.42;
            float a1 = n2(vec2(x * 16.0, s * 3.2));
            float a2 = n2(vec2(x * 42.0, s * 7.5 + 3.0));
            float body = smoothstep(0.18, 0.76, a1 * 0.55 + a2 * 0.45);
            float opa = clamp(body * vCol.r * 0.95 + 0.18 * vCol.r, 0.0, 0.92);
            vec3 col = mix(vec3(0.70, 0.80, 0.84), vec3(0.95, 0.97, 0.99), a2);
            gl_FragColor = vec4(col, opa);
          }
        `,
      });
    }

    if (slot === 'spray') {
      return new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        uniforms: { uTime: this.shaderUniforms.uTime, uCam: this.shaderUniforms.uCamPos },
        vertexShader: `
          attribute vec4 color;
          varying vec3 vWP; varying vec3 vWN; varying vec4 vCol;
          void main(){
            vCol = color;
            vec4 wp = modelMatrix * vec4(position, 1.0);
            vWP = wp.xyz; vWN = normalize(mat3(modelMatrix) * normal);
            gl_Position = projectionMatrix * viewMatrix * wp;
          }
        `,
        fragmentShader: `
          uniform float uTime; uniform vec3 uCam;
          varying vec3 vWP; varying vec3 vWN; varying vec4 vCol;
          void main(){
            vec3 V = normalize(uCam - vWP);
            float edge = pow(abs(dot(V, normalize(vWN))), 2.2);
            float w = 0.55 + 0.45 * sin(vWP.x * 4.5 + vWP.y * 5.2 - uTime * 1.8 + vCol.b * 9.0);
            float opa = clamp(edge * w * vCol.r * 0.36 * smoothstep(0.02, 0.25, vWP.y), 0.0, 0.48);
            gl_FragColor = vec4(vec3(0.76, 0.84, 0.88), opa);
          }
        `,
      });
    }

    if (kind === 'emissive') {
      if (slot === 'mountain') {
        return new THREE.MeshBasicMaterial({ color: base, fog: true });
      }
      return new THREE.MeshBasicMaterial({
        color: base.clone().multiplyScalar(slot === 'lamp_glass' ? 1.45 : 2.2),
        transparent: info.alpha < 0.99,
        opacity: info.alpha,
        side: THREE.DoubleSide,
      });
    }

    if (kind === 'snow') {
      return new THREE.MeshStandardMaterial({
        color: new THREE.Color(0x90a9cb),
        roughness: info.rough,
        metalness: 0.0,
        emissive: new THREE.Color(0x162947),
        emissiveIntensity: 0.28,
        vertexColors: false,
      });
    }

    if (kind === 'koi') {
      return new THREE.MeshStandardMaterial({
        color: 0xffffff,
        roughness: 0.24,
        metalness: 0.05,
        vertexColors: true,
        side: THREE.DoubleSide,
      });
    }

    const isLeaf = kind === 'leaf';
    return new THREE.MeshStandardMaterial({
      color: base,
      roughness: info.rough,
      metalness: info.metal || 0,
      side: isLeaf ? THREE.DoubleSide : THREE.FrontSide,
      emissive: isLeaf && info.sss ? new THREE.Color().setRGB(info.sss[0], info.sss[1], info.sss[2], THREE.LinearSRGBColorSpace) : new THREE.Color(0x000000),
      emissiveIntensity: isLeaf ? 0.22 : 0.0,
    });
  }

  _buildGeometry(chunk, buf) {
    const { nv, nt, bmin, bmax, posOff, nrmOff, uvOff, colOff, idxOff, idx32, hasColor } = chunk;
    const posQ = new Uint16Array(buf, posOff, nv * 3);
    const pos = new Float32Array(nv * 3);
    const sx = (bmax[0] - bmin[0]) / 65535, sy = (bmax[1] - bmin[1]) / 65535, sz = (bmax[2] - bmin[2]) / 65535;
    for (let i = 0; i < nv; i++) {
      const k = i * 3;
      pos[k]     = bmin[0] + posQ[k] * sx;
      pos[k + 1] = bmin[1] + posQ[k + 1] * sy;
      pos[k + 2] = bmin[2] + posQ[k + 2] * sz;
    }
    const nrmQ = new Int8Array(buf, nrmOff, nv * 3);
    const nrm = new Float32Array(nv * 3);
    for (let i = 0; i < nv * 3; i++) nrm[i] = nrmQ[i] / 127;

    const uvQ = new Int16Array(buf, uvOff, nv * 2);
    const uv = new Float32Array(nv * 2);
    for (let i = 0; i < nv * 2; i++) uv[i] = uvQ[i] / 2048;

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('normal', new THREE.BufferAttribute(nrm, 3));
    geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
    if (hasColor && colOff >= 0) {
      const colRaw = new Uint8Array(buf, colOff, nv * 4);
      geo.setAttribute('color', new THREE.BufferAttribute(colRaw, 4, true));
    }
    const idx = idx32 ? new Uint32Array(buf, idxOff, nt * 3) : new Uint16Array(buf, idxOff, nt * 3);
    geo.setIndex(new THREE.BufferAttribute(idx, 1));
    geo.computeBoundingSphere();
    return geo;
  }

  async load(onProgress) {
    if (onProgress) onProgress(5, '正在加载三维场景数据');
    const [sceneResp, camResp] = await Promise.all([
      fetch('./assets/palmhouse.bin?v=2'),
      fetch('./assets/campath.bin?v=2'),
    ]);
    if (!sceneResp.ok) throw new Error('palmhouse.bin load failed');
    const sceneBuf = await sceneResp.arrayBuffer();
    if (onProgress) onProgress(65, '正在构建温室与植物网格');

    const dv = new DataView(sceneBuf);
    const mLen = dv.getUint32(4, true);
    const manifest = JSON.parse(new TextDecoder('utf-8').decode(new Uint8Array(sceneBuf, 8, mLen)));
    const payBase = 8 + mLen;
    const payBuf = sceneBuf.slice(payBase);

    const matCache = new Map();
    const getMat = slot => {
      if (!matCache.has(slot)) {
        const info = manifest.mats[slot] || { kind: 'solid', base: [0.3, 0.3, 0.3], rough: 0.6, metal: 0, emit: 0, alpha: 1 };
        matCache.set(slot, this._makeMaterial(slot, info));
      }
      return matCache.get(slot);
    };

    const geos = new Array(manifest.chunks.length);
    for (let i = 0; i < manifest.chunks.length; i++) {
      const ch = manifest.chunks[i];
      geos[i] = this._buildGeometry(ch, payBuf);
      if (ch.role === 'static' || ch.role === 'spray') {
        const mat = getMat(ch.slot);
        if (ch.instCount === 1) {
          const mesh = new THREE.Mesh(geos[i], mat);
          const m = new THREE.Matrix4().fromArray(new Float32Array(payBuf, ch.instOff, 16));
          mesh.applyMatrix4(m);
          if (ch.slot === 'glass' || ch.slot === 'fall' || ch.slot === 'spray') mesh.renderOrder = ch.slot === 'spray' ? 4 : 2;
          this.scene.add(mesh);
        } else if (ch.instCount > 1) {
          const im = new THREE.InstancedMesh(geos[i], mat, ch.instCount);
          im.instanceMatrix.array.set(new Float32Array(payBuf, ch.instOff, ch.instCount * 16));
          im.instanceMatrix.needsUpdate = true;
          im.frustumCulled = false;
          if (ch.slot === 'glass' || ch.slot === 'fall') im.renderOrder = 2;
          this.scene.add(im);
        }
      }
    }

    // 4 扇可动画双门（铰链原点）
    for (const d of manifest.doors) {
      const grp = new THREE.Group();
      const baseMat = new THREE.Matrix4().fromArray(d.mat);
      const pos = new THREE.Vector3(), quat = new THREE.Quaternion(), scl = new THREE.Vector3();
      baseMat.decompose(pos, quat, scl);
      grp.position.copy(pos);
      grp.quaternion.copy(quat);
      grp.scale.copy(scl);
      const baseQuat = quat.clone();
      for (const cid of d.chunks) {
        const ch = manifest.chunks[cid];
        const m = new THREE.Mesh(geos[cid], getMat(ch.slot));
        grp.add(m);
      }
      this.scene.add(grp);
      this.doorGroups.push({ grp, group: d.group, swing: d.swing, baseQuat });
    }

    // 锦鲤
    for (let i = 0; i < manifest.kois.length; i++) {
      const k = manifest.kois[i];
      const grp = new THREE.Group();
      const baseMat = new THREE.Matrix4().fromArray(k.mat);
      const pos = new THREE.Vector3(), quat = new THREE.Quaternion(), scl = new THREE.Vector3();
      baseMat.decompose(pos, quat, scl);
      grp.position.copy(pos);
      grp.quaternion.copy(quat);
      grp.scale.copy(scl);
      const euler = new THREE.Euler().setFromQuaternion(quat, 'YXZ');
      for (const cid of k.chunks) {
        grp.add(new THREE.Mesh(geos[cid], getMat(manifest.chunks[cid].slot)));
      }
      this.scene.add(grp);
      this.koiObjs.push({ grp, home: pos.clone(), homeYaw: euler.y, phase: i * 2.1, orbitPhase: i * 2.1 });
    }

    // 滚落水珠
    if (manifest.dropChunks && manifest.dropChunks.length) {
      const dg = new THREE.Group();
      for (const cid of manifest.dropChunks) {
        dg.add(new THREE.Mesh(geos[cid], getMat(manifest.chunks[cid].slot)));
      }
      dg.scale.setScalar(1.8);
      dg.visible = false;
      this.scene.add(dg);
      this.dropMesh = dg;
    }

    // 暖灯柔光光晕精灵（营造维多利亚雪夜暖光层次）
    const glowTex = makeGlowTexture();
    const glowMat = new THREE.SpriteMaterial({
      map: glowTex, color: 0xffc676, transparent: true, opacity: 0.72,
      blending: THREE.AdditiveBlending, depthWrite: false,
    });
    for (const ld of manifest.lights) {
      if (ld.power < 15) continue;
      const sp = new THREE.Sprite(glowMat);
      sp.position.set(ld.p[0], ld.p[1], ld.p[2]);
      const sz = ld.inHouse ? clamp(Math.sqrt(ld.power) * 0.14, 0.75, 2.2) : clamp(Math.sqrt(ld.power) * 0.11, 0.75, 1.5);
      sp.scale.set(sz, sz, 1);
      this.scene.add(sp);
    }

    // 1344 帧原片运镜轨迹
    if (camResp.ok) {
      const cb = await camResp.arrayBuffer();
      const cnt = new DataView(cb).getUint32(0, true);
      this.campath = new Float32Array(cb, 4, cnt * 9);
    }

    this._applyPlayerCamera();
    if (onProgress) onProgress(100, '就绪');
    this._startLoop();
  }

  _initAudio() {
    this.audioFilm = new Audio('./assets/soundtrack.mp3?v=2');
    this.audioFilm.loop = true;
    this.audioFilm.volume = 0.75;
    this.audioAmb = new Audio('./assets/ambience.mp3?v=2');
    this.audioAmb.loop = true;
    this.audioAmb.volume = 0.42;
  }

  setMuted(m) {
    this.muted = m;
    if (m) {
      this.audioFilm.pause();
      this.audioAmb.pause();
    } else if (this.cinemaMode) {
      this.audioAmb.pause();
      this.audioFilm.currentTime = this.cinemaTime % 56;
      this.audioFilm.play().catch(() => {});
    } else {
      this.audioFilm.pause();
      this.audioAmb.play().catch(() => {});
    }
  }

  setCinemaMode(enable) {
    if (!this.campath) return;
    if (this.cinemaMode === enable) return;
    this.cinemaMode = enable;
    if (enable) {
      this.player.savedPos.copy(this.player.pos);
      this.player.savedYaw = this.player.yaw;
      this.player.savedPitch = this.player.pitch;
      this.player.savedZone = this.player.zone;
      this.player.savedStairS = this.player.stairS;
      this.cinemaTime = 0;
      this.lastShot = -1;
      if (!this.muted) {
        this.audioAmb.pause();
        this.audioFilm.currentTime = 0;
        this.audioFilm.play().catch(() => {});
      }
    } else {
      this.player.pos.copy(this.player.savedPos);
      this.player.yaw = this.player.savedYaw;
      this.player.pitch = this.player.savedPitch;
      this.player.zone = this.player.savedZone;
      this.player.stairS = this.player.savedStairS;
      this.camera.fov = 52;
      this.camera.updateProjectionMatrix();
      this._applyPlayerCamera();
      if (!this.muted) {
        this.audioFilm.pause();
        this.audioAmb.play().catch(() => {});
      }
    }
    if (this.cb.onMode) this.cb.onMode(this.cinemaMode);
  }

  jumpToShot(idx) {
    const i = clamp(idx, 0, TELEPORTS.length - 1);
    if (this.cinemaMode) {
      const times = [0, 5.0, 17.0, 22.0, 28.0, 31.5, 35.0, 42.0, 48.0];
      this.cinemaTime = times[i] || 0;
      if (!this.muted) this.audioFilm.currentTime = this.cinemaTime;
      return;
    }
    const tp = TELEPORTS[i];
    this.player.pos.set(tp.pos[0], tp.pos[1], tp.pos[2]);
    this.player.yaw = tp.yaw;
    this.player.pitch = tp.pitch;
    this.player.zone = tp.zone;
    this.player.stairS = tp.stairS;
    this._applyPlayerCamera();
    if (i === 2) this.triggerWaterDrop();
  }

  reset() {
    if (this.cinemaMode) this.setCinemaMode(false);
    this.jumpToShot(0);
    this.player.outerDoorDeg = 0;
    this.player.innerDoorDeg = 0;
  }

  triggerWaterDrop() {
    this.nextAutoDrop = this.clock + 0.85;
  }

  setJoystick(x, y) {
    this.joy.x = clamp(x, -1, 1);
    this.joy.y = clamp(y, -1, 1);
  }

  _bindControls() {
    window.addEventListener('resize', () => this._resize());
    window.addEventListener('keydown', e => {
      if (['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName)) return;
      const k = e.code;
      if (['KeyW','KeyA','KeyS','KeyD','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','ShiftLeft','ShiftRight'].includes(k)) {
        this.keys.add(k);
        if (this.cinemaMode && k !== 'ShiftLeft' && k !== 'ShiftRight') this.setCinemaMode(false);
      } else if (k === 'KeyE') {
        this.triggerWaterDrop();
      } else if (k === 'KeyC') {
        this.setCinemaMode(!this.cinemaMode);
      } else if (k === 'KeyR') {
        this.reset();
      } else if (k.startsWith('Digit')) {
        const d = Number(k.slice(5)) - 1;
        if (d >= 0 && d < 9) this.jumpToShot(d);
      }
    });
    window.addEventListener('keyup', e => this.keys.delete(e.code));

    this.canvas.addEventListener('pointerdown', e => {
      this.drag = { active: true, x: e.clientX, y: e.clientY, id: e.pointerId };
      try { this.canvas.setPointerCapture(e.pointerId); } catch {}
    });
    this.canvas.addEventListener('pointermove', e => {
      if (!this.drag.active || e.pointerId !== this.drag.id) return;
      const dx = e.clientX - this.drag.x, dy = e.clientY - this.drag.y;
      this.drag.x = e.clientX; this.drag.y = e.clientY;
      if (this.cinemaMode && (Math.abs(dx) + Math.abs(dy) > 4)) this.setCinemaMode(false);
      this.player.yaw -= dx * 0.0042;
      this.player.pitch = clamp(this.player.pitch - dy * 0.0036, -1.25, 1.25);
    });
    const endDrag = e => { if (e.pointerId === this.drag.id) this.drag.active = false; };
    this.canvas.addEventListener('pointerup', endDrag);
    this.canvas.addEventListener('pointercancel', endDrag);

    this.canvas.addEventListener('wheel', e => {
      e.preventDefault();
      if (this.cinemaMode) this.setCinemaMode(false);
      this.camera.fov = clamp(this.camera.fov + e.deltaY * 0.025, 32, 78);
      this.camera.updateProjectionMatrix();
    }, { passive: false });
  }

  _resize() {
    const w = Math.max(2, this.canvas.clientWidth || 960);
    const h = Math.max(2, this.canvas.clientHeight || 540);
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
  }

  _applyPlayerCamera() {
    this.camera.position.set(this.player.pos.x, this.player.pos.y + EYE_H, this.player.pos.z);
    const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(this.player.pitch, this.player.yaw - Math.PI * 0.5, 0, 'YXZ'));
    this.camera.quaternion.copy(q);
  }

  _updateDoors(dt, filmFrame) {
    if (filmFrame !== null) {
      this.player.outerDoorDeg = filmDoorAngle('outer', filmFrame);
      this.player.innerDoorDeg = filmDoorAngle('inner', filmFrame);
    } else {
      const p = this.player.pos;
      const wantOuter = Math.hypot(p.x + 20.9, p.z) < 3.4 && p.y < 3.0;
      const wantInner = Math.hypot(p.x + 17.95, p.z) < 3.4 && p.y < 3.0;
      const k = 1 - Math.exp(-3.4 * dt);
      this.player.outerDoorDeg += ((wantOuter ? 88 : 0) - this.player.outerDoorDeg) * k;
      this.player.innerDoorDeg += ((wantInner ? 86 : 0) - this.player.innerDoorDeg) * k;
    }
    const yAxis = new THREE.Vector3(0, 1, 0);
    const qRot = new THREE.Quaternion();
    for (const d of this.doorGroups) {
      const deg = d.group === 'outer' ? this.player.outerDoorDeg : this.player.innerDoorDeg;
      qRot.setFromAxisAngle(yAxis, THREE.MathUtils.degToRad(d.swing * deg));
      d.grp.quaternion.copy(d.baseQuat).premultiply(qRot);
    }
  }

  _updateWaterDrop(tNow, dropAt) {
    if (this.dropMesh) {
      const tRoll = dropAt - 0.85, tLeave = dropAt - 0.30;
      const rim = LEAF_POS.clone().lerp(SPLASH_POS, 0.82);
      rim.y = LEAF_POS.y - 0.04;
      if (tNow < tRoll || tNow > dropAt + 0.04) {
        this.dropMesh.visible = false;
      } else if (tNow < tLeave) {
        const u = (tNow - tRoll) / (tLeave - tRoll);
        this.dropMesh.visible = true;
        this.dropMesh.position.lerpVectors(LEAF_POS, rim, u * u);
      } else {
        const u = clamp((tNow - tLeave) / (dropAt - tLeave), 0, 1);
        this.dropMesh.visible = true;
        this.dropMesh.position.lerpVectors(rim, SPLASH_POS, u);
        this.dropMesh.position.y = THREE.MathUtils.lerp(rim.y, SPLASH_POS.y, u * u);
      }
    }
    const age = tNow - dropAt;
    if (age >= 0 && age < 9.0) {
      this.ring.set(SPLASH_POS.x, SPLASH_POS.z, dropAt, 0.14);
    } else {
      this.ring.set(0, 0, -100, 0);
    }
  }

  _updateKois(dt, tFilm) {
    for (const k of this.koiObjs) {
      if (tFilm !== null) {
        const d = clamp(tFilm - 18.33, -4, 4) * 0.14;
        const fx = Math.cos(k.homeYaw), fz = -Math.sin(k.homeYaw);
        const sx = -fz, sz = fx;
        const sway = Math.sin(tFilm * 1.1 + k.phase) * 0.05;
        k.grp.position.set(k.home.x + fx * d + sx * sway, k.home.y, k.home.z + fz * d + sz * sway);
        k.grp.rotation.set(0, k.homeYaw + Math.cos(tFilm * 1.1 + k.phase) * 0.10, 0);
      } else {
        const distP = Math.hypot(this.player.pos.x - k.grp.position.x, this.player.pos.z - k.grp.position.z);
        const burst = distP < 2.6 ? 2.2 : 1.0;
        k.orbitPhase += dt * 0.24 * burst;
        const ox = Math.cos(k.orbitPhase) * 1.05, oz = Math.sin(k.orbitPhase * 1.35) * 0.68;
        const dx = -Math.sin(k.orbitPhase) * 1.05, dz = Math.cos(k.orbitPhase * 1.35) * 1.35 * 0.68;
        k.grp.position.set(k.home.x + ox, k.home.y + Math.sin(k.orbitPhase * 2.1) * 0.02, k.home.z + oz);
        k.grp.rotation.set(0, Math.atan2(-dz, dx), 0);
      }
    }
  }

  _stepPhysics(dt) {
    let fwd = 0, strafe = 0;
    if (this.keys.has('KeyW') || this.keys.has('ArrowUp')) fwd += 1;
    if (this.keys.has('KeyS') || this.keys.has('ArrowDown')) fwd -= 1;
    if (this.keys.has('KeyD') || this.keys.has('ArrowRight')) strafe += 1;
    if (this.keys.has('KeyA') || this.keys.has('ArrowLeft')) strafe -= 1;
    fwd += this.joy.y;
    strafe += this.joy.x;

    const len = Math.hypot(fwd, strafe);
    if (len > 0.01) {
      const sprint = (this.keys.has('ShiftLeft') || this.keys.has('ShiftRight')) ? 4.4 : 2.6;
      const scale = Math.min(1, len) * sprint * dt / len;
      const fx = Math.cos(this.player.yaw), fz = -Math.sin(this.player.yaw);
      const rx = -fz, rz = fx;
      const dx = (fx * fwd + rx * strafe) * scale;
      const dz = (fz * fwd + rz * strafe) * scale;
      const p = this.player.pos;

      if (this.player.zone === 'ground') {
        const nx = p.x + dx, nz = p.z + dz;
        const oldR = Math.hypot(p.x, p.z), newR = Math.hypot(nx, nz);
        const inDoorLane = Math.abs(nz) < 0.92 && nx < -14.5 && nx > -23.0;
        const inPorch = nx > -21.0 && nx < -17.5 && Math.abs(nz) < 1.38;
        // 建筑外墙阻挡（仅入口门洞连通）
        let accept = true;
        if ((oldR < 17.65 && newR >= 17.55 && !inDoorLane) || (oldR >= 18.2 && newR < 18.25 && !inDoorLane)) {
          accept = false;
        }
        if (inPorch && Math.abs(nz) > 1.32) accept = false;
        if (accept) {
          p.x = clamp(nx, -54, 24);
          p.z = clamp(nz, -30, 30);
        }
        pushOutPond(p);
        p.y = outdoorSnowY(p.x, p.z);

        // 走近旋梯起步口 (6.15, 4.78) 自动接入 84 级旋转铁梯
        const sr = Math.hypot(p.x - STAIR_CX, p.z - STAIR_CZ);
        if (sr > 0.45 && sr < 1.55 && p.x >= 5.5 && p.z < 5.35) {
          this.player.zone = 'stair';
          this.player.stairS = 0.01;
        }
      } else if (this.player.zone === 'stair') {
        const ox = p.x - STAIR_CX, oz = p.z - STAIR_CZ;
        const a0 = Math.atan2(-oz, ox);
        const nx = ox + dx, nz = oz + dz;
        const a1 = Math.atan2(-nz, nx);
        let da = a1 - a0;
        if (da > Math.PI) da -= Math.PI * 2;
        if (da < -Math.PI) da += Math.PI * 2;
        this.player.stairS = clamp(this.player.stairS - da / (3 * Math.PI * 2), 0, 1);
        const r = clamp(Math.hypot(nx, nz), 0.56, 1.32);
        const ang = Math.PI * 0.5 - 3 * Math.PI * 2 * this.player.stairS;
        p.x = STAIR_CX + r * Math.cos(ang);
        p.z = STAIR_CZ - r * Math.sin(ang);
        p.y = this.player.stairS * DECK_Y;
        if (this.player.stairS <= 0.002 && dx < 0) {
          this.player.zone = 'ground';
          p.x = 5.45; p.z = 4.80; p.y = 0;
        } else if (this.player.stairS >= 0.992 && dx > 0) {
          this.player.zone = 'deck';
          p.x = 6.50; p.z = 4.93; p.y = DECK_Y;
        }
      } else if (this.player.zone === 'deck') {
        const nx = p.x + dx, nz = p.z + dz;
        const dPlat = Math.hypot(nx - PLAT_CX, nz - PLAT_CZ);
        const dWalk = distToPolyline(nx, nz, WALK_C);
        if (dPlat <= PLAT_R || dWalk.d <= 0.68) {
          p.x = nx; p.z = nz; p.y = DECK_Y;
        } else if (dWalk.d < 1.35) {
          // 柔和沿栈桥护栏滑行
          p.x = dWalk.x + (nx - dWalk.x) * (0.68 / dWalk.d);
          p.z = dWalk.z + (nz - dWalk.z) * (0.68 / dWalk.d);
          p.y = DECK_Y;
        }
        // 走回旋梯顶 (x < 6.28, z near 4.93) 可顺着旋梯走回一楼
        if (p.x < 6.25 && Math.abs(p.z - 4.93) < 0.72 && dx < 0) {
          this.player.zone = 'stair';
          this.player.stairS = 0.985;
        }
      }
    }

    this._applyPlayerCamera();
  }

  _stepCinema(dt) {
    const n = this.campath.length / 9;
    this.cinemaTime += dt;
    const total = (n - 1) / 24;
    if (this.cinemaTime >= total) {
      this.cinemaTime = 0;
      this.lastShot = -1;
      if (!this.muted) this.audioFilm.currentTime = 0;
    }
    const f = this.cinemaTime * 24;
    const i0 = clamp(Math.floor(f), 0, n - 1);
    const i1 = Math.min(i0 + 1, n - 1);
    const s0 = this.campath[i0 * 9], s1 = this.campath[i1 * 9];
    const a = (s0 === s1) ? (f - i0) : 0;

    const p0 = new THREE.Vector3(this.campath[i0 * 9 + 1], this.campath[i0 * 9 + 2], this.campath[i0 * 9 + 3]);
    const p1 = new THREE.Vector3(this.campath[i1 * 9 + 1], this.campath[i1 * 9 + 2], this.campath[i1 * 9 + 3]);
    const q0 = new THREE.Quaternion(this.campath[i0 * 9 + 4], this.campath[i0 * 9 + 5], this.campath[i0 * 9 + 6], this.campath[i0 * 9 + 7]);
    const q1 = new THREE.Quaternion(this.campath[i1 * 9 + 4], this.campath[i1 * 9 + 5], this.campath[i1 * 9 + 6], this.campath[i1 * 9 + 7]);
    const hfov = THREE.MathUtils.lerp(this.campath[i0 * 9 + 8], this.campath[i1 * 9 + 8], a);

    // 真实手持呼吸微晃
    const t = this.cinemaTime;
    const pos = p0.lerp(p1, a);
    pos.y += Math.sin(t * 3.4) * 0.011 + Math.sin(t * 1.3 + 0.7) * 0.007;
    const q = q0.slerp(q1, a);
    const swayQ = new THREE.Quaternion().setFromEuler(new THREE.Euler(
      Math.sin(t * 2.1 + 0.3) * 0.0022,
      Math.cos(t * 1.7 + 1.1) * 0.0026,
      Math.sin(t * 1.5 + 2.0) * 0.0028,
      'YXZ'
    ));
    q.multiply(swayQ);

    this.camera.position.copy(pos);
    this.camera.quaternion.copy(q);
    // 水平 FOV -> 垂直 FOV
    const vfov = 2 * Math.atan(Math.tan(THREE.MathUtils.degToRad(hfov * 0.5)) / Math.max(0.5, this.camera.aspect));
    this.camera.fov = clamp(THREE.MathUtils.radToDeg(vfov), 28, 88);
    this.camera.updateProjectionMatrix();

    if (s0 !== this.lastShot) {
      this.lastShot = s0;
      if (this.cb.onShot) this.cb.onShot(clamp(Math.round(s0) - 1, 0, 8));
    }
    this._updateDoors(dt, f);
    this._updateKois(dt, this.cinemaTime);
    this._updateWaterDrop(this.cinemaTime, 17.55);
    this.shaderUniforms.uTime.value = this.cinemaTime;
  }

  _startLoop() {
    let last = performance.now();
    const tick = now => {
      if (!this.running) return;
      requestAnimationFrame(tick);
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      if (this.paused) return;

      if (this.cinemaMode && this.campath) {
        this._stepCinema(dt);
      } else {
        this.clock += dt;
        this._stepPhysics(dt);
        this._updateDoors(dt, null);
        this._updateKois(dt, null);
        if (this.clock > this.nextAutoDrop + 9.2) this.nextAutoDrop = this.clock + 3.2;
        this._updateWaterDrop(this.clock, this.nextAutoDrop);
        this.shaderUniforms.uTime.value = this.clock;
      }

      this.skyDome.position.copy(this.camera.position);
      this.shaderUniforms.uCamPos.value.copy(this.camera.position);
      this.renderer.render(this.scene, this.camera);

      if (this.cb.onHud) {
        this.cb.onHud({
          cinema: this.cinemaMode,
          time: this.cinemaMode ? this.cinemaTime : this.clock,
          zone: this.player.zone,
          y: this.player.pos.y,
        });
      }
    };
    requestAnimationFrame(tick);
  }

  setPaused(p) {
    this.paused = p;
    if (p) {
      this.audioFilm.pause();
      this.audioAmb.pause();
    } else if (!this.muted) {
      this.setMuted(false);
    }
  }
}
