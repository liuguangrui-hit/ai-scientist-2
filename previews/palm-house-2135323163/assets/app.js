import { PalmHouse3D } from './palm3d.js?v=2';

const SHOTS = [
  { t: 0.0, tag: 'SHOT 01', desc: '暴雪夜外观：三层景深雪花、冰蓝雪坡与双头铸铁暖光路灯。可按 W 直接走近门廊自动开门。' },
  { t: 5.0, tag: 'SHOT 02', desc: '门廊推进：走近外门与内门时双扇木框玻璃门平滑向内开启，原片观影模式下同步 f0129–0200 曲线。' },
  { t: 17.0, tag: 'SHOT 03', desc: '荷花池近景：按 E 触发荷叶水珠滚落入水与实时水面同心波纹，红白与金色锦鲤靠近会加速游开。' },
  { t: 22.0, tag: 'SHOT 04', desc: '室内瀑布：三层紊流瀑布水幕、3D 翻滚水雾团与碧绿静水倒影。' },
  { t: 28.0, tag: 'SHOT 05', desc: '旋转铁梯：三整圈 84 级菱孔踏步与铜扶手，按 W 即可沿旋梯一路盘旋登高至 11.4 米。' },
  { t: 31.5, tag: 'SHOT 06', desc: '树冠与铁艺：金竹、高棕榈羽叶与黄铜立柱顶饰近景。' },
  { t: 35.0, tag: 'SHOT 07', desc: '高空栈桥：11.4 米高空曲线木栈桥、心形卷草铁艺护栏与暖光柱灯。' },
  { t: 42.0, tag: 'SHOT 08', desc: '穹顶天窗：霜雾玻璃天窗仰望室外漫天暴雪与悬垂吊篮蕨类。' },
  { t: 48.0, tag: 'SHOT 09', desc: '观景平台俯瞰：站上 11.4 米圆形木平台俯瞰全厅雨林、荷池与门廊入口。' },
];

const stage3D = document.getElementById('stage3D');
const canvas3d = document.getElementById('canvas3d');
const load3D = document.getElementById('load3D');
const loadText = document.getElementById('loadText');
const loadBar = document.getElementById('loadBar');
const hudZone = document.getElementById('hudZone');

const player = document.getElementById('player');
const videoSrc = document.getElementById('videoSrc');
const btn3D = document.getElementById('btn3D');
const btnFilm = document.getElementById('btnFilm');
const btnGame = document.getElementById('btnGame');
const shotsHead = document.getElementById('shotsHead');
const shotTag = document.getElementById('shotTag');
const shotDesc = document.getElementById('shotDesc');
const videoMeta = document.getElementById('videoMeta');
const shotBtns = [...document.querySelectorAll('#shots button')];

const actCinema = document.getElementById('actCinema');
const actDrop = document.getElementById('actDrop');
const actSound = document.getElementById('actSound');
const actReset = document.getElementById('actReset');
const actFull = document.getElementById('actFull');

let viewMode = '3d'; // '3d' | 'film' | 'game'
let app3d = null;

function setActiveShot(idx) {
  shotBtns.forEach((b, i) => b.classList.toggle('active', i === idx));
  shotTag.textContent = (viewMode === '3d' ? '3D · ' : '') + SHOTS[idx].tag;
  shotDesc.textContent = SHOTS[idx].desc;
}

const ZONE_NAME = { ground: '地面漫游', stair: '旋转铁梯', deck: '高空木平台' };

// 启动实时 3D 温室引擎
app3d = new PalmHouse3D(canvas3d, {
  onShot: idx => { if (viewMode === '3d') setActiveShot(idx); },
  onMode: isCinema => {
    actCinema.setAttribute('aria-pressed', String(isCinema));
    actCinema.textContent = isCinema ? '退出运镜' : '原片运镜';
  },
  onHud: s => {
    if (s.cinema) {
      hudZone.textContent = `原片自动运镜 · ${s.time.toFixed(1)} / 56.0 s`;
    } else {
      hudZone.textContent = `${ZONE_NAME[s.zone] || '自由探索'} · 高度 ${s.y.toFixed(1)} m`;
    }
  },
});

// 暴露只读检测接口供自动化验证与调试
window.__PALM3D__ = app3d;

app3d.load((pct, msg) => {
  loadBar.value = pct;
  loadText.textContent = msg;
  if (pct >= 100) {
    load3D.classList.add('done');
  }
}).catch(err => {
  loadText.textContent = 'WebGL2 初始化失败：' + err.message;
});

function switchView(next) {
  if (viewMode === next) return;
  viewMode = next;
  const is3D = next === '3d';
  const isFilm = next === 'film';
  const isGame = next === 'game';

  btn3D.classList.toggle('active', is3D); btn3D.setAttribute('aria-selected', String(is3D));
  btnFilm.classList.toggle('active', isFilm); btnFilm.setAttribute('aria-selected', String(isFilm));
  btnGame.classList.toggle('active', isGame); btnGame.setAttribute('aria-selected', String(isGame));

  stage3D.hidden = !is3D;
  player.hidden = is3D;

  if (is3D) {
    player.pause();
    app3d.setPaused(false);
    app3d._resize();
    shotsHead.textContent = '9 个快捷传送机位（按 1–9 或点击）';
    shotTag.textContent = '3D 实时探索';
    shotDesc.textContent = '直接用 WASD 与鼠标拖拽在浏览器中自由走入雪夜玻璃温室：靠近双门自动开启、按 E 触发荷叶水珠波纹、可走上 84 级旋转铁梯登顶 11.4 米木平台。';
    videoMeta.textContent = 'WebGL2 实时 3D · 196 网格 · 10000 暴雪粒子 · 原创音轨';
  } else {
    app3d.setPaused(true);
    player.pause();
    player.preload = 'metadata';
    const targetSrc = isFilm ? './assets/demo.mp4?v=1' : './assets/gameplay.mp4?v=1';
    const changed = !videoSrc.src.endsWith(targetSrc.replace('./', ''));
    if (changed) {
      videoSrc.src = targetSrc;
      player.poster = isFilm ? './assets/hero-f0000.webp' : './assets/shipping-playtest.webp';
    }
    if (changed || player.readyState < 1) {
      player.load();
    }
    if (isFilm) {
      shotsHead.textContent = '9 段原片运镜时间轴';
      setActiveShot(0);
      videoMeta.textContent = '1080p 网页流 · 24fps · 56.00s · 48kHz 原创立体声';
    } else {
      shotsHead.textContent = 'Windows Shipping 成品实机录屏';
      shotTag.textContent = 'SHIPPING 实玩';
      shotDesc.textContent = '独立打包 PalmHouse.exe 实机录制：室外雪径步行 → 双道自动门开启 → 池边按 E 触发水珠波纹 → 攀登 84 级旋梯 → 登上 11.4 米木平台。';
      videoMeta.textContent = '720p 实玩录屏 · 24fps · 24.13s · 独立 Shipping 成品';
    }
  }
}

btn3D.addEventListener('click', () => switchView('3d'));
btnFilm.addEventListener('click', () => switchView('film'));
btnGame.addEventListener('click', () => switchView('game'));

shotBtns.forEach((btn, idx) => {
  btn.addEventListener('click', () => {
    if (viewMode === '3d') {
      app3d.jumpToShot(idx);
      setActiveShot(idx);
      return;
    }
    if (viewMode !== 'film') switchView('film');
    const t = Number(btn.dataset.t || 0);
    const seekAndPlay = () => {
      player.currentTime = t;
      player.play().catch(() => {});
    };
    if (player.readyState >= 1) seekAndPlay();
    else player.addEventListener('loadedmetadata', seekAndPlay, { once: true });
    setActiveShot(idx);
  });
});

player.addEventListener('timeupdate', () => {
  if (viewMode !== 'film') return;
  const t = player.currentTime;
  let cur = 0;
  for (let i = 0; i < SHOTS.length; i++) {
    if (t >= SHOTS[i].t - 0.15) cur = i;
  }
  setActiveShot(cur);
});

// 3D HUD 按钮
actCinema.addEventListener('click', () => app3d.setCinemaMode(!app3d.cinemaMode));
actDrop.addEventListener('click', () => {
  if (app3d.player.pos.distanceTo({ x: -5.6, y: 0.4, z: 0 }) > 12 && !app3d.cinemaMode) {
    app3d.jumpToShot(2);
    setActiveShot(2);
  }
  app3d.triggerWaterDrop();
});
actSound.addEventListener('click', () => {
  const nextMuted = !app3d.muted;
  app3d.setMuted(nextMuted);
  actSound.setAttribute('aria-pressed', String(!nextMuted));
  actSound.textContent = nextMuted ? '声音 关' : '声音 开';
});
actReset.addEventListener('click', () => { app3d.reset(); setActiveShot(0); });
actFull.addEventListener('click', () => {
  const el = document.getElementById('viewportFrame');
  if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
  else el.requestFullscreen?.().catch(() => {});
});

// 移动端 & 鼠标方向键控制
const dirMap = { up: [0, 1], down: [0, -1], left: [-1, 0], right: [1, 0] };
document.querySelectorAll('#touchPad button').forEach(b => {
  const [jx, jy] = dirMap[b.dataset.dir] || [0, 0];
  const down = e => {
    e.preventDefault();
    b.classList.add('pressed');
    if (app3d.cinemaMode) app3d.setCinemaMode(false);
    app3d.setJoystick(jx, jy);
  };
  const up = () => { b.classList.remove('pressed'); app3d.setJoystick(0, 0); };
  b.addEventListener('pointerdown', down);
  b.addEventListener('pointerup', up);
  b.addEventListener('pointerleave', up);
  b.addEventListener('pointercancel', up);
});

// 图片灯箱
const lb = document.getElementById('lightbox');
const lbImg = document.getElementById('lbImg');
const lbCap = document.getElementById('lbCap');
document.querySelectorAll('.shot-card').forEach(el => {
  el.addEventListener('click', () => {
    lbImg.src = el.dataset.full;
    lbCap.textContent = el.dataset.cap || '';
    lb.showModal();
  });
});
lb.addEventListener('click', e => { if (e.target === lb) lb.close(); });
