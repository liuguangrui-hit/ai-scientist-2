/* 真实森林：?src=real 时，森林不由 data.js 生成，而从工作台读取 AI-Scientist-2 的
 * 课题树、假设库与判定（/api/view?screen=forestdata），结构与 Forest.build 相同。
 * 首页（不带 src）仍用生成的演示森林。 */
(function (global) {
  'use strict';
  const REAL = new URLSearchParams(location.search).get('src') === 'real';
  const F = global.Forest;
  F.wantReal = REAL;
  F.loadReal = async function () {
    // the workbench serves it live; a static snapshot keeps it as <base>data/zh/forestdata.json beside forest/
    const snap = new URLSearchParams(location.search).has('snap');
    const r = await fetch(snap ? location.pathname.replace(/forest\/[^/]*$/, '') + 'data/zh/forestdata.json' : '/api/view?screen=forestdata', { headers: { accept: 'application/json' } });
    const d = await r.json();
    d.hypById = new Map(d.hyps.map((h) => [h.id, h]));
    F.REAL = d;
    return d;
  };
  if (!REAL) return;
  // the controls that regenerate a synthetic forest have no meaning here
  addEventListener('DOMContentLoaded', () => {
    const en = new URLSearchParams(location.search).get('lang') === 'en';
    document.getElementById('bReseed')?.remove();
    document.getElementById('rScale')?.parentElement?.remove();
    const title = document.getElementById('title');
    const is3d = /3d\.html/.test(location.pathname);
    const other = (is3d ? '2d.html' : '3d.html') + location.search;
    if (title) title.innerHTML = (en ? 'AI-Scientist-2 · live forest · ' : 'AI-Scientist-2 · 真实森林 · ') + '<b>' + (is3d ? (en ? '3D' : '三维') : (en ? '2D' : '二维')) + '</b> · <a href="' + other + '">' + (is3d ? (en ? '2D view →' : '二维视图 →') : (en ? '3D view →' : '三维视图 →')) + '</a>';
    const sub = document.querySelector('#hud .sub');
    if (sub) sub.innerHTML = en ? 'Each project is one tree; earlier versions stay beside it, faded.<br>Shared hypotheses sit between the projects that cite them.' : '每个课题是一棵树，旧版本假设淡显在旁；<br>共享假设位于引用它的各课题之间。';
  });
})(window);
