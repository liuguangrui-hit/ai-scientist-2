import { open } from './gl.js';
import { load } from './pack.js';
import { dress, light, seated } from './dress.js';
import { Film } from './film.js';
import { Camera } from './camera.js';
import { layout } from './layout.js';
import { Stage } from './stage.js';
import { Code } from './code.js';
import { input } from './input.js';
import { MARKS, Names } from './marks.js';
import { RAIL } from './scene.js';
import * as Pick from './pick.js';
import * as Show from './show.js';

const $ = q => document.querySelector(q), Q = new URLSearchParams(location.search), body = document.body;
const canvas = $('#gl'), gl = open(canvas), stage = new Stage(), cam = new Camera(), tag = $('#tag'), names = new Names($('#names'));
const film = gl && new Film(gl), app = window.__app = { film, stage, cam, playing: false, ready: false, focus: 0, explode: 0, markMix: 0, trace: 0, seat: 0, quiet: 0, hold: null, dpr: 1 };
if (Q.has('bare')) for (const q of ['#dock', '#about']) $(q).hidden = true;

/* ---------- size ---------- */
const best = () => Q.has('dpr') ? +Q.get('dpr') : Math.min(devicePixelRatio || 1, 2);
function resize() {
  const W = innerWidth, H = innerHeight, D = $('#fail').hidden ? $('#dock') : $('#fail'), old = app.L, L = layout(W, H, D.hidden || body.classList.contains('plain') ? 0 : H - D.getBoundingClientRect().top + 8), p = $('#poster'); app.L = L;
  const size = l => l.s * (film && Math.abs(film.focus) > .5 ? l.F.z : 1); if (old && old.s > 0 && L.s > 0) cam.scale(size(L) / size(old));
  if (p) { p.style.left = L.x0 + 'px'; p.style.top = L.y0 + 184 * L.s + 'px'; p.style.width = 1080 * L.s + 'px'; p.style.height = 580 * L.s + 'px'; }
  stage.apply(L, film ? film.focus : 0); body.classList.add('laid');
  if (film) { const d = app.dpr = Math.min(app.cap || 9, best()); canvas.width = Math.round(W * d); canvas.height = Math.round(H * d); canvas.style.width = W + 'px'; canvas.style.height = H + 'px'; film.resize(L, d); }
  if (film && cam.free && L.s > 0) bound(); if (app.menu) app.menu(); app.dirty = true;
}

/* ---------- frame ---------- */
const ease = (v, to, dt, tau) => Math.abs(to - v) < .0015 ? to : v + (to - v) * (1 - Math.exp(-dt / tau));
function paint(i) {
  film.cam = cam.free ? cam.c : null; film.home = cam.free && cam.move && !cam.move.target ? Show.smooth(cam.move.t) : 0; film.draw(i);
  const z = cam.free ? cam.c.zoom : 1; app.quiet = Math.max(Show.smooth((z - 1.08) / .3), 0); const m = film.mark; stage.update(film.f, app.quiet, film.focus, m && film.markMix > .5);
  stage.marks(m && MARKS[m], film.markMix, 1 - app.quiet, film.focus); names.place(film, m === 'names' ? film.markMix : 0, Math.max(app.L.W < 600 ? 9.5 : 11, 19 * app.L.s * (1 + (app.L.F.z - 1) * Math.abs(film.focus) * .6)) * Math.min(1.5, Math.sqrt(z)));
  $('#split').style.opacity = Show.smooth((z - 1.08) / .3) * (1 - Math.min(1, Math.abs(film.focus) * 3));
}
let t0 = 0, count = 99;
function tick(t) {
  requestAnimationFrame(tick); const real = Math.min(400, t - t0), dt = Math.min(64, real); t0 = t; let busy = app.dirty; app.dirty = false;
  if (app.playing) {
    film.f += real * Show.FPS / 1000; if (app.hold != null && film.f >= app.hold) { film.f = app.hold; app.hold = null; play(false); } else if (film.f >= Show.LAST) film.f = 0; busy = true;
  }
  // the tracks start to appear here: wait for their file, after a while go on with the finished boards
  if (film.f < 235.9 || !Show.running(film.f)) app.want = 0;
  if (!app.history && film.f > 235.9 && Show.running(film.f)) { if (!app.playing) app.want = film.f; film.f = 235.9; busy = true; if (app.playing && (app.wait = (app.wait || 0) + real) > 8000) { app.wait = 0; film.f = Show.RUN1; } }
  if (app.cross) { const c = app.cross; c.t = Math.min(1, c.t + dt / c.ms); const e = Show.smooth(c.t), w = Show.weights(film.f); film.w = c.w.map((v, i) => v + (w[i] - v) * e); if (c.t === 1) { film.w = null; app.cross = null; } busy = true; }
  if (app.mark && Show.running(film.f)) mark(null);
  if (film.layers.includes(0) && (app.mark || !Show.running(film.f))) { film.layers = [1, 1, 1, 1]; legend(); busy = true; }      // no layer stays away without its switch
  if (cam.step(dt, film.f)) { busy = true; bound(); }
  if (film.mark && !app.mark && film.markMix === 0) film.mark = null; app.seat = cam.free || app.explode ? 1 : 0;
  for (const [k, tau] of [['focus', 130], ['explode', 170], ['markMix', 120], ['trace', 110], ['seat', 150]]) { const v = ease(film[k], app[k], dt, tau); if (v !== film[k]) { film[k] = v; busy = true; if (k === 'focus') stage.apply(app.L, v); } }
  if (busy) { if (app.playing || cam.free) pace(real); paint(-1); count = 0; mode(); state(); }
  else if (count < 12) paint(count++);
}
// a device that cannot keep up gets fewer points; where that does not help, as on a screen of 30 pictures a second, they come back for good
const rate = { slow: 0, mean: 16, was: 0, off: Q.has('dpr') };
function pace(dt) {
  const r = rate; if (r.off || dt > 200 || film.w || Math.max(...Show.weights(film.f)) < .999) return;
  if (r.was) { if (++r.n > 6) r.sum += dt; if (r.n < 36) return; if (r.sum / 30 > r.was * .85) { app.cap = r.cap; r.off = true; resize(); } r.was = r.slow = 0; return; }
  r.slow = dt > 27 ? r.slow + 1 : Math.max(0, r.slow - .5); r.mean += (dt - r.mean) * .1;
  if (r.slow > 24 && app.dpr > 1) { r.was = r.mean; r.cap = app.cap; r.n = r.sum = 0; app.cap = Math.max(1, app.dpr * .72); resize(); return; }
  if (app.cap && !r.again && (r.calm = r.slow ? 0 : (r.calm || 0) + dt) > 10000) { r.again = 1; app.cap = 0; resize(); }      // it may have been a passing hiccup: try once more
}

/* ---------- camera ---------- */
const board = x => film.focus < -.5 ? 0 : film.focus > .5 ? 1 : x < innerWidth / 2 ? 0 : 1;
function bound() { const L = app.L, z = Math.abs(film.focus) > .5 ? L.F.z : 1; cam.hold(300 * L.s * z, 330 * L.s * z); }
const take = () => { cam.take(film.f); still(); app.dirty = true; tip(null); };
// two pictures are mixed only while the film goes from one to the other: whoever stops it there gets the nearer one
function still() {
  const f = film.f, w = Show.weights(f), g = Math.min(f, Show.LAST - f); if (Show.running(f)) return; if (app.playing) play(false);
  if (!app.cross && Math.max(...w) < .999) { const to = w[2] < .5 ? 63 : 113; app.cross = { w: film.w || w, t: 0, ms: 350 }; film.f = f > g ? Show.LAST - to : to; }
}
input(canvas, {
  down: () => { app.hand = app.ready; cam.spin = [0, 0]; if (cam.move && cam.move.target) cam.move = null; if (!app.mark || !$('#credits').hidden) close(); },
  up: () => canvas.classList.remove('drag'),
  turn: (dx, dy) => { take(); canvas.classList.add('drag'); cam.turn(dx * .42, -dy * .42); },
  fling: (vx, vy) => { cam.spin = [vx * .42, -vy * .42].map(v => Math.max(-.5, Math.min(.5, v))); },
  twist: a => cam.turn(cam.c.tilt > 90 ? a : -a, 0),
  pan: (dx, dy) => { take(); cam.pan(dx, dy); bound(); },
  zoom: (q, x, y) => { take(); const c = film.centre(board(x)); cam.zoomAt(q, x - c[0], y - c[1]); bound(); },
  tap: (x, y, by) => { app.prev = app.net; pick(x, y, true); if (by !== 'mouse') app.fade = setTimeout(tip, app.playing && !Show.running(film.f) ? 1500 : 4000, null); }, hover: (x, y) => { if (x === null) tip(null); else pick(x, y, false); },
  twice: x => { const n = app.prev; if (!app.mark && app.net !== n) trace(...(n || [0, 0])); solo(app.focus ? 0 : x < innerWidth / 2 ? -1 : 1); }
});

/* ---------- parts and tracks under the pointer ---------- */
function tip(s, x, y) {
  clearTimeout(app.fade); tag.hidden = !s; canvas.classList.toggle('hit', !!s); if (!s) return; tag.children[0].textContent = s[0]; tag.children[1].textContent = s[1]; tag.children[1].hidden = !s[1];
  const w = tag.offsetWidth, h = tag.offsetHeight; tag.style.transform = `translate(${Math.max(6, Math.min(innerWidth - w - 6, x + 14))}px,${y - h - 14 < 6 ? y + 20 : y - h - 14}px)`;
}
function pick(x, y, tap) {
  if (!app.ready || app.playing && !tap && !Show.running(film.f)) return tip(null);
  const i = board(x), v = film.views()[i], b = v.board, d = film.dpr, w = Show.weights(film.f), p = b.p; if (!v.on || v.art < .5) return tip(null);
  if (w[2] < .5) {
    const hit = b.mesh ? Pick.part(v, b.mesh.box, x * d, y * d, q => b.partData[4 * q.f + 2]) : null; if (!hit) return tip(null);
    const f = p.meta.fps[hit.f]; return tip([f[0], [f[1], f[2]].filter((s, k, a) => s && a.indexOf(s) === k).join('  ')], x, y);
  }
  const e = film.explode, lift = [0, -30, -10, -20]; let n = 0;
  if (app.mark !== 'caps' && app.mark !== 'names') for (const l of e < .01 ? [-1] : v.V[2] < 0 ? [1, 3, 2, 0] : [0, 2, 3, 1]) { const m = Pick.ground(v, x * d, y * d, l < 0 ? 0 : lift[l] * e); if (!m) return tip(null); n = Pick.net(b, m[0], m[1], Math.max(.12, 5 * d / v.k), Show.running(film.f) ? film.f : 1e4, film.layers, app.mark ? b.flagData : null, l); if (n > 0) break; }
  const name = n > 0 ? p.meta.nets[n - 1] : '';
  const off = tap && !app.mark && app.net && app.net[0] === i && app.net[1] === n; if (tap) trace(i, n > 0 && !off ? n : 0); tip(name && !off ? [name.replace(/^\/+/, ''), ''] : null, x, y);
}
// follow one net through the whole board
function trace(i, n) {
  if (app.mark) return; app.net = n ? [i, n] : null; app.trace = n ? 1 : 0; app.dirty = true;
  if (n) film.scene.boards.forEach((b, k) => { b.flagData.fill(0); if (k === i) b.flagData[4 * n + 3] = 255; film.scene.flags(b); });
}

/* ---------- highlight views ---------- */
// go to another moment without a cut
function jump(f, ms = 450) { const w = film.w || Show.weights(film.f); if (!cam.free) cam.take(film.f); film.f = f; app.hold = null; app.cross = { w, t: 0, ms }; if (!app.explode) cam.home(f, 700); tip(null); }
function mark(k) {
  if (k === app.mark) k = null; app.mark = k; app.markMix = k ? 1 : 0; app.dirty = true; document.querySelectorAll('#menu button').forEach(b => b.setAttribute('aria-pressed', b.dataset.k === k)); $('#marks').setAttribute('aria-pressed', !!k); if (!k) return;
  app.net = null; app.trace = film.trace = 0; if (film.mark !== k) { film.mark = k; film.markMix = 0; }
  film.scene.boards.forEach(b => { const d = b.flagData, M = b.p.meta.marks; d.fill(0); if (k === 'fast') for (const n of M.fast) d[4 * n + 3] = 255; if (k === 'power') for (const [n, r] of M.rail) d.set([...RAIL[r], 255], 4 * n); film.scene.flags(b); });
  play(false); if (k !== 'names' ? Show.weights(film.f)[2] < 1 || Show.running(film.f) : Show.running(film.f)) jump(1500); else still();
  if ((k === 'caps' || k === 'names') && aim() > 80) cam.to({ az: 0, tilt: 0, zoom: 1, x: 0, y: 0 }, film.f);      // both are about the front
}

/* ---------- controls ---------- */
function play(on) { app.playing = on; say(); $('#play').classList.toggle('go', on); $('#play').setAttribute('aria-label', on ? '暂停' : '播放'); }
function solo(v) { if (v && app.net && app.net[0] !== (v > 0 ? 1 : 0)) trace(0, 0); app.focus = v; $('#boards').dataset.v = v; const g = cam.move ? cam.move.target : cam.c; if (cam.free && g && cam.c.zoom > 1) cam.to({ az: g.az, tilt: g.tilt, zoom: 1, x: 0, y: 0 }, film.f, 400); app.dirty = true; tip(null); }
function mode() { const m = Show.weights(film.f)[2] > .5 ? 'plan' : 'solid'; if (app.m === m) return; app.m = m; tip(null); document.querySelectorAll('#mode button').forEach(b => b.setAttribute('aria-checked', b.dataset.m === m)); if (m === 'solid') trace(0, 0); }
function spread(on) { app.explode = on ? 1 : 0; $('#layers').setAttribute('aria-pressed', on); if (on) { cam.to({ az: 24, tilt: 60, zoom: 1, x: 0, y: 0 }, film.f); still(); } else if (cam.free) home(); }
const home = () => cam.home(film.f), lit = {}, press = (k, v) => { if (lit[k] !== v) { lit[k] = v; $('#' + k).setAttribute('aria-pressed', v); } };
// these two follow what is on the screen, whoever changed it
function aim() { const m = cam.move; return !cam.free ? 0 : !m ? cam.c.tilt : m.target ? m.target.tilt : 0; }
function state() { press('flip', aim() > 90); press('boards', !!app.focus); const p = Show.running(film.f) ? Math.round((film.f - Show.RUN0) / (Show.RUN1 - Show.RUN0) * 100) : lit.bar; if (lit.bar !== p) { lit.bar = p; say(); } }
function close() { $('#menu').hidden = true; $('#marks').setAttribute('aria-expanded', false); $('#credits').hidden = true; $('#about').setAttribute('aria-expanded', false); }
$('#play').onclick = () => { if (!app.playing) { tip(null); close(); mark(null); if (!Show.running(film.f)) trace(0, 0); if (!app.explode) home(); } app.hold = null; play(!app.playing); if (!app.playing) still(); };
$('#mode').onclick = e => {
  const m = e.target.dataset.m, f = film.f, g = Show.LAST - f, fade = Math.max(...Show.weights(f)) < .999; if (!m || m === app.m && !fade) return; tip(null); close(); if (!cam.free && Show.camera(film.f).tilt > .5) cam.take(film.f);      // no cut: the boards turn there
  mark(null); trace(0, 0); if (m === 'plan') { film.f = fade ? Math.min(f, g) : 63; app.hold = null; } else { film.f = fade ? Math.max(f, g) : 1569; app.hold = Show.LAST; }
  if (!app.explode) home(); play(true);
};
$('#boards').onclick = () => solo({ 0: -1, '-1': 1, 1: 0 }[app.focus]);
$('#flip').onclick = () => { const b = aim() <= 90; cam.to(b ? { az: cam.free ? cam.c.az : 0, tilt: 180, zoom: 1, x: 0, y: 0 } : { az: 0, tilt: 0, zoom: 1, x: 0, y: 0 }, film.f, 900); still(); };
$('#layers').onclick = () => spread(!app.explode);
$('#reset').onclick = () => { close(); mark(null); spread(false); solo(0); film.layers = [1, 1, 1, 1]; legend(); trace(0, 0); home(); };
for (const k in MARKS) { const b = document.createElement('button'); b.textContent = MARKS[k].name; b.dataset.k = k; b.setAttribute('aria-pressed', false); b.onclick = () => mark(k); $('#menu').append(b); }
// the choices never cover the words: beside the controls, in a column at the free side of a low window, or above the controls
function menu() { const m = $('#menu'), d = $('#dock').getBoundingClientRect(); if (m.hidden) return; m.className = ''; m.style.left = ''; if (!app.L.wide) return; const x = d.right + 8; if (x + m.offsetWidth < innerWidth - 8) { m.className = 'beside'; m.style.left = x + 'px'; } else m.className = 'column'; }
$('#marks').onclick = () => { const o = $('#menu').hidden; close(); $('#menu').hidden = !o; $('#marks').setAttribute('aria-expanded', o); menu(); };
$('#about').onclick = () => { const o = $('#credits').hidden; close(); $('#credits').hidden = !o; $('#about').setAttribute('aria-expanded', o); };
for (const q of ['#dock', '#menu']) $(q).addEventListener('click', () => tip(null), true);
// full screen, and where the browser has none or refuses it the picture alone fills the page
const root = document.documentElement, big = () => document.fullscreenElement || document.webkitFullscreenElement, shown = () => press('full', !!big() || body.classList.contains('plain'));
function plain(on) { if (on === body.classList.contains('plain')) return; close(); body.classList.toggle('plain', on); resize(); shown(); }
$('#full').onclick = () => {
  if (body.classList.contains('plain')) return plain(false); if (big()) return (document.exitFullscreen || document.webkitExitFullscreen).call(document);
  const ask = root.requestFullscreen || root.webkitRequestFullscreen; if (!ask) return plain(true); const r = ask.call(root); if (r && r.catch) r.catch(() => plain(true));
};
for (const k of ['fullscreenchange', 'webkitfullscreenchange']) document.addEventListener(k, shown); for (const k of ['fullscreenerror', 'webkitfullscreenerror']) document.addEventListener(k, () => plain(true));
const legend = () => document.querySelectorAll('[data-l]').forEach(b => b.setAttribute('aria-pressed', !!film.layers[b.dataset.l]));
document.querySelectorAll('[data-l]').forEach(b => { b.onclick = () => { const l = +b.dataset.l, v = film.layers[l] ? 0 : 1; film.layers[l] = v; if (l === 2) film.layers[3] = v; legend(); app.dirty = true; }; });
[['hl', -1], ['hr', 1]].forEach(([k, v]) => { stage.el[k].onclick = () => solo(app.focus === v ? 0 : v); });
const bar = stage.el.bar, say = () => { bar.setAttribute('aria-valuenow', Math.round((Math.max(Show.RUN0, Math.min(Show.RUN1, film.f)) - Show.RUN0) / (Show.RUN1 - Show.RUN0) * 100)); bar.setAttribute('aria-valuetext', Show.clock(film.f)); };
const scrub = e => { const b = app.L.bar; film.f = Show.RUN0 + Math.max(0, Math.min(.99999, (e.clientX - b[0]) / b[2])) * (Show.RUN1 - Show.RUN0); if (!app.history) app.want = film.f; app.dirty = true; };
bar.onpointerdown = e => { if (e.button || app.bar !== undefined) return; app.bar = e.pointerId; app.hand = true; app.hold = null; bar.setPointerCapture(e.pointerId); app.was = app.playing; play(false); scrub(e); }; bar.onpointermove = e => { if (e.pointerId === app.bar) scrub(e); }; bar.onpointerup = bar.onpointercancel = e => { if (e.pointerId !== app.bar) return; app.bar = undefined; play(app.was); };
addEventListener('click', e => { const b = document.activeElement; if (e.detail && b && b.closest('button')) b.blur(); });      // after a click the space bar still means play
addEventListener('keydown', e => {
  if (!app.ready || e.metaKey || e.ctrlKey || e.altKey) return; app.hand = true; const k = e.key.length === 1 ? e.key.toLowerCase() : e.key, go = (a, b) => { take(); cam.to({ az: cam.c.az + a, tilt: Math.max(0, Math.min(180, cam.c.tilt + b)) }, film.f, 220); };
  if (e.target === bar && (k === 'ArrowLeft' || k === 'ArrowRight')) { film.f = Math.max(Show.RUN0, Math.min(Show.RUN1 - 1, film.f + (k === 'ArrowLeft' ? -30 : 30))); app.hold = null; say(); app.dirty = true; e.preventDefault(); return; }
  if (e.repeat && (k === ' ' || k === 'f')) { if (!(e.target.closest && e.target.closest('button'))) e.preventDefault(); return; }
  if (k === ' ') { if (e.target.closest && e.target.closest('button')) return; $('#play').click(); } else if (k === 'ArrowLeft') go(-12, 0); else if (k === 'ArrowRight') go(12, 0); else if (k === 'ArrowUp') go(0, 10); else if (k === 'ArrowDown') go(0, -10);
  else if (k === '+' || k === '=') { take(); cam.zoomAt(1.2, 0, 0); } else if (k === '-') { take(); cam.zoomAt(1 / 1.2, 0, 0); bound(); } else if (k === '0' || k === 'r') $('#reset').click(); else if (k === 'f') $('#full').click(); else if (k === 'Escape') { plain(false); close(); if (app.mark) mark(null); else if (app.focus) solo(0); trace(0, 0); } else return;
  e.preventDefault();
});

/* ---------- start ---------- */
async function boot() {
  stage.update(0, 0, 0); if (!film) return fail('这台设备打不开三维画面');
  const lights = light(), [a, o, lib] = await Promise.all(['astra', 'opus', 'parts'].map(n => load(`data/${n}.bin`)));
  film.look(lib.meta); [a, o].forEach((p, i) => { film.board(i, p); if (p.meta.code) film.code[i] = new Code(gl, p.meta.code); }); await dress(film, lib, lights);
  names.build(film.scene.boards); MARKS.caps.rows[0].splice(0, 2, ...film.scene.boards.map(b => b.p.meta.marks.caps.length / 3 + ' capacitors'));
  // the page also works in another typeface when this one does not come
  await Promise.race([document.fonts.load('900 46px SS3').catch(() => 0), new Promise(r => setTimeout(r, 3000))]); document.fonts.ready.then(() => { film.code.forEach(c => { if (c) c.key = ''; }); app.dirty = true; });
  resize(); cam.free = false; paint(-1); gl.finish && gl.flush();
  canvas.classList.add('on'); app.ready = true; $('#dock').removeAttribute('inert'); const p = $('#poster'); if (p) p.remove(); mode();
  later();
  requestAnimationFrame(t => { t0 = t; tick(t); if (!Q.has('hold') && !app.hand && !matchMedia('(prefers-reduced-motion:reduce)').matches) play(true); });
}
// when the tracks came and went and the light for boards in the hand: not needed for the first picture
async function later(pause = 3000) {
  try { if (!app.history) { film.scene.history(await load('data/history.bin')); app.history = true; if (app.want && film.f === 235.9) film.f = app.want; app.want = 0; app.dirty = true; } await seated(film); app.dirty = true; } catch (e) { setTimeout(later, pause, Math.min(60000, pause * 2)); }
}
// no picture possible: the words take the place of the controls
function fail(words, again) { const b = $('#fail'); $('#dock').hidden = true; close(); b.textContent = words; b.hidden = false; b.disabled = !again; b.onclick = () => location.reload(); }
app.seek = (f, n = 16) => { play(false); film.f = f; cam.free = false; for (let i = 0; i < n; i++) paint(i); count = 99; mode(); return f; };
app.menu = menu; app.follow = trace; app.solo = solo; app.show = mark; app.spread = spread; app.play = play;
addEventListener('resize', resize); resize();
// the picture came to be lost: the page starts again by itself, the second time within a minute it asks
canvas.addEventListener('webglcontextlost', e => {
  e.preventDefault(); const now = Date.now(); let last = performance.now() < 60000 ? now : 0; try { last = +sessionStorage.lost || 0; sessionStorage.lost = now; } catch (_) { /* no storage */ }
  if (now - last > 60000) return setTimeout(() => location.reload(), 800); canvas.classList.remove('on'); play(false); fail('重新载入', true);
});
boot().catch(e => { app.error = String(e) + '\n' + (e && e.stack || ''); console.error(e); !gl.isContextLost() && /shader|WebGL/i.test(app.error) ? fail('这台设备打不开三维画面') : fail('重新载入', true); });
