// Cross-project views: the hand-off board and the event stream.
import { html, useState, Frag, I, Pill, STATUS, MS, KIND, modName, when, ago, day, fileHref, act, useScreen, Loading, ErrBox, Page, PH, SH, Card, Empty, BriefButton, paged, Pager, byMonth, MonthBar } from './common.js';
import { go, qs } from '../app.js';

// ---------------------------------------------------------------- board
// Every open research hand-off, by the module that picks it up next. The
// audit_tree column doubles as the verdict queue.
export function Board({ onShell }) {
  const { data, act: run, err } = useScreen('board', {}, onShell);
  const [proj, setProj] = useState('');
  const [allCols, setAllCols] = useState(false);
  if (err) return html`<${ErrBox} msg=${err} />`;
  if (!data) return html`<${Loading} />`;
  const b = data.board;
  const items = b.items.filter((x) => !proj || x.project === proj);
  const projects = [...new Set(b.items.map((x) => x.project))];
  return html`<${Page} wide>
    <${PH} title="待办看板" sub="各课题 queue.jsonl 中未完成的交接，按接手模块分列；“假设判定”一列即判定队列。写作、审稿与投稿按论文文件名接力，列在最右"
      actions=${projects.length > 1 && html`<select style="width:auto" value=${proj} onChange=${(e) => setProj(e.target.value)}><option value="">全部课题</option>${projects.map((p) => html`<option>${p}</option>`)}</select>`} />
    ${(() => { const empty = b.modules.filter((m) => !items.some((x) => x.to === m)); return empty.length > 0 && html`<div class="kempty-note"><span>没有待办：${empty.map(modName).join(' · ')}</span>
      <button class="btn ghost xs" onClick=${() => setAllCols(!allCols)}>${allCols ? '收起空列' : '显示空列'}</button></div>`; })()}
    <div class=${'kanban' + (allCols ? ' all' : '')}>
      ${b.modules.map((m) => {
        const col = items.filter((x) => x.to === m);
        return html`<div class=${'kcol' + (col.length ? '' : ' empty')} title=${col.length ? undefined : `${modName(m)}：没有待办`}>
          <div class="khd"><b class="ell">${modName(m)}</b><span class="mono xs faint ell kid">${m}</span><span class="grow"></span><span class="num small">${col.length}</span></div>
          ${col.map((x) => html`<div class=${'kcard st-' + x.state}>
            <div class="row"><${Pill} s=${x.state} /><span class="grow"></span><span class="xs faint">${ago(x.since)}</span></div>
            <a class="small b" style="display:block;margin-top:6px;color:var(--ink)" href=${S_HREF(x)}>${x.short}</a>
            ${x.claim && html`<div class="xs mut clamp2" style="margin-top:2px">${x.claim}</div>`}
            ${x.note && html`<div class="xs" style="margin-top:4px;color:var(--rew)">${x.note}</div>`}
            <div class="row xs faint" style="margin-top:6px"><span class="ell grow">${x.projectTitle}</span>${x.kind !== 'idea' && html`<span class="tag">${KIND[x.kind]}</span>`}</div>
            <div class="row" style="margin-top:8px;gap:4px"><${BriefButton} module=${x.to} project=${x.project} target=${x.target} queueId=${x.id} cls="btn xs" label="启动" />
              <button class="btn xs" onClick=${() => run('queue.advance', { project: x.project, id: x.id })}>${x.state === 'pending' ? '领取' : '标记完成'}</button></div>
          </div>`)}
        </div>`;
      })}
      <div class=${'kcol' + (b.papers.length + b.decisions.length ? '' : ' empty')}>
        <div class="khd"><b class="ell">写作与投稿</b><span class="grow"></span><span class="num small">${b.papers.length + b.decisions.length}</span></div>
        ${b.decisions.map((r) => html`<a class="kcard st-pending" href="/papers" style="display:block;color:inherit"><div class="row"><span class="pill s-wait">待人类判定</span></div>
          <div class="small b" style="margin-top:6px">${r.project} ${r.version}</div><div class="xs mut">${r.reason}</div></a>`)}
        ${b.papers.filter((p) => p.status !== 'human').map((p) => html`<a class="kcard" href=${`/project?id=${p.project}&tab=paper`} style="display:block;color:inherit">
          <div class="row"><span class=${'pill ' + (MS[p.status]?.[1] ? 's-' + MS[p.status][1] : '')}>${MS[p.status]?.[0] || p.status}</span></div>
          <div class="small b" style="margin-top:6px">${p.title} · ${p.v}</div><div class="xs mut">下一步：${modName(p.next)}</div></a>`)}
      </div>
    </div>
  <//>`;
}
const S_HREF = (x) => (x.target.endsWith('.md') ? `/project?id=${x.project}` : `/project?id=${x.project}&h=${x.target}`);

// ---------------------------------------------------------------- events
const KINDS = { run: ['模块运行', ''], verdict: ['判定', 's-pass'], evidence: ['证据', 's-run'], queue: ['交接', 's-wait'], hypothesis: ['假设', 's-rew'], decision: ['人类判定', 's-fail'] };
export function Events({ q, onShell }) {
  const { data, err } = useScreen('events', { kind: q.kind, module: q.module, project: q.project }, onShell);
  if (err) return html`<${ErrBox} msg=${err} />`;
  if (!data) return html`<${Loading} />`;
  const e = data.events;
  const per = byMonth(e.rows, q);
  const pg = paged(per.rows, q, 30);
  const groups = [];
  for (const x of pg.rows) { const d = day(x.t); const g = groups.at(-1); if (g?.d === d) g.items.push(x); else groups.push({ d, items: [x] }); }
  return html`<${Page}>
    <${PH} title="事件流" sub=${`从只追加的记录汇总：模块运行、判定、证据、假设、交接与人类判定 · 共 ${e.total} 条`} />
    <div class="filters">
      <div class="row wrap" style="gap:6px">
        <a class=${'tag' + (!q.kind ? ' acc' : '')} href=${qs({ kind: null, p: null })}>全部</a>
        ${Object.entries(e.kinds).map(([k, n]) => html`<a class=${'tag' + (q.kind === k ? ' acc' : '')} href=${qs({ kind: q.kind === k ? null : k, p: null })}>${KINDS[k]?.[0] || k} ${n}</a>`)}
      </div>
      <span class="grow"></span>
      <select value=${q.project || ''} onChange=${(ev) => go(qs({ project: ev.target.value || null, p: null }))}><option value="">全部课题</option>${Object.keys(e.projects).map((p) => html`<option value=${p}>${p}</option>`)}</select>
      <select value=${q.module || ''} onChange=${(ev) => go(qs({ module: ev.target.value || null, p: null }))}><option value="">全部模块</option>${Object.keys(e.modules).map((m) => html`<option value=${m}>${modName(m)}</option>`)}</select>
    </div>
    <${MonthBar} per=${per} />
    ${groups.length === 0 && html`<div class="card"><${Empty}>没有符合条件的事件<//></div>`}
    ${groups.map((g) => html`<div style="margin-bottom:18px"><div class="day-cap">${g.d}<span class="num">${g.items.length}</span></div>
      <div class="card"><div class="list ev-list">${g.items.map((x) => html`<${x.path ? 'a' : 'div'} href=${x.path ? fileHref(x.path) : undefined}>
        <span class="mono xs faint ev-time">${String(x.t).slice(11, 16)}</span>
        <span class=${'pill plain ' + (x.kind === 'verdict' ? (x.verdict === 'pass' ? 's-pass' : 's-fail') : KINDS[x.kind]?.[1] || '')} style="flex-shrink:0">${KINDS[x.kind]?.[0]}</span>
        <div class="grow" style="min-width:0"><div class="small ev-text">${x.module && x.kind !== 'decision' ? html`<b>${modName(x.module)}</b> ` : ''}${x.text && x.text !== '—' ? x.text : html`<span class="faint">未写摘要</span>`}</div>
          ${x.sub && html`<div class="xs mut clamp2">${x.sub}</div>`}${x.note && html`<div class="xs" style="color:var(--rew)">${x.note}</div>`}</div>
        ${x.project && html`<span class="tag mono ev-proj">${x.project}</span>`}<//>`)}</div></div></div>`)}
    <${Pager} pg=${pg} />
  <//>`;
}
