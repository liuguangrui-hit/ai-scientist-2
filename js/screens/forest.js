// The shared hypothesis–evidence forest across projects.
import { html, useState, useEffect, I, Pill, Tag, STATUS, tone, LANG, onLang, onRepo, useScreen, Loading, ErrBox, Page, PH, SH, Stat, Empty, Drawer, paged, Pager } from './common.js';
import { go, qs } from '../app.js';
import { SNAPSHOT } from '../core.js';

export function Forest({ q, onShell }) {
  const { data, err } = useScreen('forest', { view: q.view, q: q.q }, onShell);
  const [text, setText] = useState(q.q || '');
  const tab = q.tab === 'ev' ? 'ev' : 'hyps';
  const [ev, setEv] = useState(null);
  useEffect(() => setText(q.q || ''), [q.q]);
  if (err) return html`<${ErrBox} msg=${err} />`;
  if (!data) return html`<${Loading} />`;
  const f = data.forest, s = f.stats;
  const projs = [...new Set(f.hyps.map((h) => h.project || '其他'))].map((pid) => ({ pid, n: f.hyps.filter((h) => (h.project || '其他') === pid).length }));
  const hyps = q.proj ? f.hyps.filter((h) => (h.project || '其他') === q.proj) : f.hyps;
  const pg = paged(tab === 'ev' ? f.evidence : hyps, q, 20);
  const groups = [];
  if (tab === 'hyps') for (const h of pg.rows) { const pid = h.project || '其他'; const g = groups.at(-1); if (g?.pid === pid) g.hs.push(h); else groups.push({ pid, hs: [h] }); }
  const e = f.evidence.find((x) => x.id === ev);
  return html`<${Page}>
    <${PH} title="假设-证据森林" sub="全局假设库与证据库，各课题共享、只追加；森林中的边由判定推出"
      actions=${html`<div class="seg"><button class=${f.view === 'full' ? 'on' : ''} onClick=${() => go(qs({ view: null }))}>全量</button><button class=${f.view === 'canonical' ? 'on' : ''} onClick=${() => go(qs({ view: 'canonical' }))} title="隐藏已被新版本替换的假设，以及已通过的整合课题所覆盖的假设">去冗余</button></div>`} />
    <div class="stats">
      <${Stat} k="假设" v=${s.hyps} s=${`${s.shared} 个被多个课题引用`} />
      <${Stat} k="证据" v=${s.evidence} s="从实验结果总结的结论" />
      <${Stat} k="判定" v=${s.verdicts} s="假设与证据的关联只记在这里" />
      <${Stat} k="整合课题" v=${s.consolidations} s=${f.view === 'canonical' ? `去冗余视图隐藏 ${f.hiddenCount} 个被覆盖的假设` : '把具体假设整合为高层假设'} />
    </div>
    <div class="row wrap" style="margin-bottom:16px;gap:12px">
      <div class="tabs" style="margin:0;border:none"><a class=${tab === 'hyps' ? 'on' : ''} href=${qs({ tab: null, p: null })}>假设 <span class="n">${f.hyps.length}</span></a><a class=${tab === 'ev' ? 'on' : ''} href=${qs({ tab: 'ev', p: null, proj: null })}>证据 <span class="n">${f.evidence.length}</span></a></div>
      <span class="grow"></span>
      <form class="search lib-search" onSubmit=${(ev_) => { ev_.preventDefault(); go(qs({ q: text, p: null })); }}>${I('search', { s: 15 })}<input type="search" placeholder="检索 ID 或主张" value=${text} onInput=${(x) => setText(x.target.value)} /></form>
    </div>
    ${tab === 'hyps' && projs.length > 1 && html`<div class="period-m" style="margin-bottom:16px"><a class=${!q.proj ? 'on' : ''} href=${qs({ proj: null, p: null })}>全部<span class="num">${f.hyps.length}</span></a>${projs.map((x) => html`<a class=${q.proj === x.pid ? 'on' : ''} href=${qs({ proj: x.pid, p: null })} title=${x.pid}><span class="ell" style="max-width:220px">${x.pid}</span><span class="num">${x.n}</span></a>`)}</div>`}
    ${tab === 'hyps' && (hyps.length === 0 ? html`<div class="card"><${Empty}>没有匹配的假设<//></div>` : groups.map(({ pid, hs }) => html`<div style="margin-bottom:22px">
      <${SH} title=${pid} sub=${`${projs.find((x) => x.pid === pid)?.n || hs.length} 个假设`} right=${pid !== '其他' && html`<a class="small" href=${'/project?id=' + pid}>打开课题 →</a>`} />
      <div class="card"><div class="list">${hs.map((h) => html`<a href=${h.in[0] ? `/project?id=${h.in[0].project}&h=${h.id}` : '#'} style=${h.superseded ? 'opacity:.62' : ''}>
        <span class=${'dot ' + tone(h.in[0]?.status || 'open')} style="margin-top:7px"></span>
        <div class="grow" style="min-width:0"><div class="small">${h.brief}</div>
          <div class="m row wrap" style="gap:6px"><span class="mono xs">${h.id.replace(pid + '-', '')}</span>
            ${h.superseded && html`<span class="tag">→ ${h.superseded.replace(pid + '-', '')}</span>`}${h.papers > 0 && html`<span class="tag">论文 ${h.papers}</span>`}
            ${h.covers.length > 0 && html`<span class="tag acc">覆盖 ${h.covers.length}</span>`}${h.coveredBy.length > 0 && html`<span class="tag acc">已被整合</span>`}
            ${h.in.length === 0 && html`<span class="tag">未在任何树中</span>`}</div></div>
        <div class="row wrap gap4" style="justify-content:flex-end;max-width:240px">${h.in.map((u) => html`<${Pill} s=${u.status} label=${h.in.length > 1 ? `${u.project.slice(0, 14)} · ${STATUS[u.status]?.[0]}` : undefined} />`)}</div></a>`)}</div></div></div>`))}
    ${tab === 'ev' && html`<div class="card"><div class="list">${f.evidence.length === 0 && html`<${Empty}>没有匹配的证据<//>`}
      ${pg.rows.map((x) => html`<div class="click" onClick=${() => setEv(x.id)} style=${x.replaced ? 'opacity:.62' : ''}>
        <span class=${'dot ' + (!x.cited.length ? '' : x.cited.at(-1).verdict === 'pass' ? 's-pass' : 's-fail')} style="margin-top:7px"></span>
        <div class="grow" style="min-width:0"><div class="small">${x.brief}</div><div class="m mono xs">${x.id}</div></div>
        <span class="tiny faint nowrap">${x.cited.length ? `被 ${x.cited.length} 次判定引用` : '未被引用'}</span></div>`)}</div></div>`}
    <${Pager} pg=${pg} />
    ${e && html`<${Drawer} title=${e.id} onClose=${() => setEv(null)}>
      <div style="font-size:14.5px;line-height:1.85">${e.brief}</div>
      <div class="dsec"><h4>实验</h4><div class="row wrap gap4">${e.experiments.map((y) => html`<span class="tag mono">${y}</span>`)}</div></div>
      <div class="dsec"><h4>被这些判定引用</h4>${e.cited.length === 0 ? html`<div class="small faint">尚未被判定引用</div>` : e.cited.map((c) => html`<div class="row small" style="padding:4px 0"><${Pill} s=${c.verdict === 'pass' ? 'pass' : 'fail'} /><a class="mono tiny" href=${`/project?id=${c.project}&h=${c.target}`}>${c.target}</a></div>`)}</div>
    <//>`}
  <//>`;
}

// ---------------------------------------------------------------- 3D / 2D forest (real)
// The standalone forest renderers, fed with this repo's trees, verdicts and evidence.
export function ForestView({ dim, onShell }) {
  const { data } = useScreen('forest3d', {}, onShell);
  const [lang, setL] = useState(LANG);
  const [stamp, setStamp] = useState(0);
  const [stale, setStale] = useState(false);
  useEffect(() => onLang(setL), []);
  // a new verdict or tree change offers a reload instead of yanking the view mid-drag
  useEffect(() => onRepo((paths) => { if (paths.some((p) => /^(hypotheses|evidence|projects)\//.test(p))) setStale(true); }), []);
  const src = `forest/${dim}.html?mode=embed&src=real&lang=${lang}&v=${stamp}${SNAPSHOT ? '&snap=1' : ''}`;
  return html`<div class="forest-page">
    <div class="forest-bar">
      <div class="seg"><button class=${dim === '3d' ? 'on' : ''} onClick=${() => go('/forest3d')}>三维</button><button class=${dim === '2d' ? 'on' : ''} onClick=${() => go('/forest2d')}>二维</button></div>
      <span class="tiny mut">真实数据：每个课题一棵树，颜色表示假设状态；共享假设位于引用它的课题之间</span>
      <span class="grow"></span>
      ${stale && html`<button class="btn sm acc" onClick=${() => { setStamp(Date.now()); setStale(false); }}>森林有更新 · 重新载入</button>`}
      <a class="btn sm" href="/panorama">${I('net', { s: 13 })}静态假设森林</a>
      <a class="btn sm" href=${`forest/${dim}.html?src=real&lang=${lang}${SNAPSHOT ? '&snap=1' : ''}`} target="_blank" rel="noopener">${I('ext', { s: 13 })}全屏</a>
    </div>
    <div class="forest-wrap"><iframe key=${src} src=${src} title=${dim === '3d' ? '三维假设森林' : '二维假设森林'}></iframe></div>
  </div>`;
}
export const Forest3D = (p) => html`<${ForestView} dim="3d" ...${p} />`;
export const Forest2D = (p) => html`<${ForestView} dim="2d" ...${p} />`;
