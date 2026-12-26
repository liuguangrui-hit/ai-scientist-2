const SHOTS = [
  { t: 0.0, tag: 'SHOT 01', desc: '暴雪夜外观：三层景深 60,000 片雪花、冰蓝雪坡与双头铸铁暖光路灯。' },
  { t: 5.0, tag: 'SHOT 02', desc: '门廊推进：f0129–0150 外门与 f0182–0200 内门沿统一影片时钟平滑向内开启。' },
  { t: 17.0, tag: 'SHOT 03', desc: '荷花池近景：17.55 秒荷叶水珠滚落入水激起同心波纹，红白与金色锦鲤悠然游过。' },
  { t: 22.0, tag: 'SHOT 04', desc: '室内瀑布：三层紊流瀑布水幕、3D 翻滚水雾团与 Lumen 硬件光追倒影。' },
  { t: 28.0, tag: 'SHOT 05', desc: '旋转铁梯：三整圈 84 级菱孔踏步与铜扶手，实玩模式下可纯物理无缝攀登至 11.4 米。' },
  { t: 31.5, tag: 'SHOT 06', desc: '树冠与铁艺：金竹、高棕榈羽叶与黄铜立柱顶饰近景。' },
  { t: 35.0, tag: 'SHOT 07', desc: '高空栈桥：曲线木板栈桥、心形卷草铁艺护栏与暖光柱灯。' },
  { t: 42.0, tag: 'SHOT 08', desc: '穹顶天窗：霜雾融雪玻璃、室外暴雪飘落与悬垂吊篮蕨类。' },
  { t: 48.0, tag: 'SHOT 09', desc: '观景平台俯瞰：哑光天然橡木平台俯瞰全厅雨林、荷池与门廊入口。' },
];

const player = document.getElementById('player');
const videoSrc = document.getElementById('videoSrc');
const btnFilm = document.getElementById('btnFilm');
const btnGame = document.getElementById('btnGame');
const shotTag = document.getElementById('shotTag');
const shotDesc = document.getElementById('shotDesc');
const videoMeta = document.getElementById('videoMeta');
const shotBtns = [...document.querySelectorAll('#shots button')];

let mode = 'film';

function setActiveShot(idx) {
  shotBtns.forEach((b, i) => b.classList.toggle('active', i === idx));
  shotTag.textContent = SHOTS[idx].tag;
  shotDesc.textContent = SHOTS[idx].desc;
}

function switchMode(next) {
  if (mode === next) return;
  mode = next;
  const isFilm = mode === 'film';
  btnFilm.classList.toggle('active', isFilm);
  btnFilm.setAttribute('aria-selected', String(isFilm));
  btnGame.classList.toggle('active', !isFilm);
  btnGame.setAttribute('aria-selected', String(!isFilm));
  player.pause();
  videoSrc.src = isFilm ? './assets/demo.mp4?v=1' : './assets/gameplay.mp4?v=1';
  player.poster = isFilm ? './assets/hero-f0000.webp' : './assets/shipping-playtest.webp';
  player.load();
  if (isFilm) {
    setActiveShot(0);
    videoMeta.textContent = '1080p 网页流 · 24fps · 56.00s · 48kHz 原创立体声';
  } else {
    shotTag.textContent = 'SHIPPING 实玩';
    shotDesc.textContent = '独立打包 PalmHouse.exe 实机录制：室外雪径步行 → 双道自动门开启 → 池边按 E 触发水珠波纹 → 攀登 84 级旋梯 → 登上 11.4 米木平台。';
    videoMeta.textContent = '720p 实玩录屏 · 24fps · 24.13s · 独立 Shipping 成品';
  }
}

btnFilm.addEventListener('click', () => switchMode('film'));
btnGame.addEventListener('click', () => switchMode('game'));

shotBtns.forEach((btn, idx) => {
  btn.addEventListener('click', () => {
    if (mode !== 'film') switchMode('film');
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
  if (mode !== 'film') return;
  const t = player.currentTime;
  let cur = 0;
  for (let i = 0; i < SHOTS.length; i++) {
    if (t >= SHOTS[i].t - 0.15) cur = i;
  }
  setActiveShot(cur);
});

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
