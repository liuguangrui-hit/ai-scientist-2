// Venue dates: track_deadlines keeps artifacts/deadlines/deadlines.yaml for the whitelist
// (conferences, journal issues, special issues). One row per dated entry, soonest first.
import { html, useState, useMemo, I, Frag, Drawer, useScreen, Loading, ErrBox, Page, PH, Card, Stat, Empty, BriefButton, FileLink, paged, Pager } from './common.js';
import { go, qs } from '../app.js';

export const DATE_TYPE = { abstract: '摘要截稿', submission: '全文截稿', rebuttal: 'Rebuttal', notification: '录用通知', camera_ready: '终稿', event_start: '会议开始', event_end: '会议结束' };
const KINDS = { conference: '会议', journal: '期刊分期', special_issue: '专刊' };
const DAY = 86400000;
export const daysLeft = (date, today) => Math.round((Date.parse(date) - Date.parse(today)) / DAY);
export const urgency = (n) => (n < 0 ? 'past' : n <= 14 ? 'hot' : n <= 45 ? 'near' : '');
const WEEK = ['日', '一', '二', '三', '四', '五', '六'];
// rounds are numbers ("第 2 轮") or names ("main track")
const round = (r) => (r == null ? '' : /^\d+$/.test(String(r)) ? ` · 第 ${r} 轮` : ` · ${r}`);

export function Deadlines({ q, onShell }) {
  const { data, err } = useScreen('deadlines', {}, onShell);
  const [venue, setVenue] = useState(null);
  const [text, setText] = useState(q.q || '');
  const d = data?.deadlines;
  const kind = q.kind || 'main';           // main = conferences and journal issues; special issues are many and opt-in
  const scope = q.scope || 'submit';       // submit = abstract / submission deadlines only
  const rows = useMemo(() => {
    if (!d) return [];
    const term = (q.q || '').toLowerCase();
    return d.rows.filter((r) => !r.past
      && (scope === 'all' || r.type === 'submission' || r.type === 'abstract')
      && (kind === 'all' || (kind === 'main' ? r.itemKind !== 'special_issue' : r.itemKind === kind))
      && (!q.rank || (q.rank === 'A' ? r.rank === 'CCF-A' : q.rank === 'B' ? r.rank === 'CCF-B' : q.rank === 'IF' ? r.rank.startsWith('IF') : true))
      && (!q.est || r.status !== 'estimated')
      && (!term || `${r.venue} ${r.venueName} ${r.item}`.toLowerCase().includes(term)));
  }, [d, q.q, kind, scope, q.rank, q.est]);
  if (err) return html`<${ErrBox} msg=${err} />`;
  if (!d) return html`<${Loading} />`;
  const pg = paged(rows, q, 40);
  const groups = [];
  for (const r of pg.rows) { const m = r.date.slice(0, 7); const g = groups.at(-1); if (g?.m === m) g.rows.push(r); else groups.push({ m, rows: [r] }); }
  const soon = d.rows.filter((r) => !r.past && (r.type === 'submission' || r.type === 'abstract'));
  const in30 = soon.filter((r) => daysLeft(r.date, d.today) <= 30);
  const v = venue && d.venues.find((x) => x.id === venue);
  const seg = (key, cur, opts) => html`<div class="seg">${opts.map(([k, l]) => html`<a class=${cur === k ? 'on' : ''} href=${qs({ [key]: k, p: null })}>${l}</a>`)}</div>`;
  return html`<${Page}>
    <${PH} title="刊会日期" sub=${html`白名单会议、期刊分期与专刊的截稿等日期，由 track_deadlines 按官方页面维护；官方未确认的标为推算。日期表更新于 <span class="num">${d.updated || '—'}</span>`}
      actions=${html`<${FileLink} path=${d.path} cls="btn sm">日期表<//><${BriefButton} module="track_deadlines" month=${d.today} label="启动核查" />`} />
    <div class="stats">
      <${Stat} k="30 天内截稿" v=${in30.length} s=${in30.filter((r) => r.itemKind !== 'special_issue').length + ' 个会议或期刊分期'} />
      <${Stat} k="待截稿条目" v=${soon.length} s=${`专刊 ${soon.filter((r) => r.itemKind === 'special_issue').length} 个`} />
      <${Stat} k="推算日期" v=${d.rows.filter((r) => !r.past && r.status === 'estimated').length} s="官方未确认，依往届或非官方来源" />
      <${Stat} k="刊会" v=${d.venues.length} s=${`${d.venues.filter((x) => x.items).length} 个有在征稿条目`} />
    </div>
    <div class="filters">
      ${seg('scope', scope, [['submit', '截稿'], ['all', '全部日期']])}
      ${seg('kind', kind, [['main', '会议与期刊分期'], ['special_issue', '专刊'], ['all', '全部']])}
      ${seg('rank', q.rank || '', [['', '全部'], ['A', 'CCF-A'], ['B', 'CCF-B'], ['IF', '期刊 IF']])}
      <a class=${'tag' + (q.est ? ' acc' : '')} href=${qs({ est: q.est ? null : '1', p: null })}>${q.est ? '只看已确认 ✕' : '只看已确认'}</a>
      <span class="grow"></span>
      <form class="search lib-search" onSubmit=${(e) => { e.preventDefault(); go(qs({ q: text, p: null })); }}>${I('search', { s: 15 })}<input type="search" placeholder="检索刊会或专刊" value=${text} onInput=${(e) => setText(e.target.value)} /></form>
    </div>
    ${rows.length === 0 && html`<div class="card"><${Empty}>没有符合条件的日期<//></div>`}
    ${groups.map((g) => html`<div style="margin-bottom:18px">
      <div class="day-cap">${g.m}<span class="num">${g.rows.length}</span></div>
      <div class="card"><div class="list dl-list">${g.rows.map((r) => { const n = daysLeft(r.date, d.today); return html`<div>
        <div class=${'dl-date ' + urgency(n)}><b class="num">${r.date.slice(5)}</b><span>${'周' + WEEK[new Date(r.date + 'T00:00:00').getDay()]}</span></div>
        <div class="grow" style="min-width:0">
          <div class="row wrap" style="gap:6px"><a class="mono small b" style="cursor:pointer" onClick=${() => setVenue(r.venue)} title=${r.venueName}>${r.venue}</a>${r.rank && html`<span class="tag">${r.rank}</span>`}
            <span class=${'pill plain ' + (r.type === 'submission' || r.type === 'abstract' ? 's-run' : '')}>${DATE_TYPE[r.type] || r.type}${round(r.round)}</span>
            ${r.status === 'estimated' && html`<span class="pill plain s-wait" title=${r.basis || ''}>推算</span>`}</div>
          <div class="small ink2 ell" style="margin-top:3px">${r.url ? html`<a href=${r.url} target="_blank" rel="noopener" style="color:inherit">${r.item}</a>` : r.item}${r.location ? html` <span class="faint">· ${r.location}</span>` : ''}</div>
          ${r.status === 'estimated' && r.basis && html`<div class="xs faint clamp2">${'依据：' + r.basis}</div>`}
        </div>
        <div class="dl-left"><b class="num">${n}</b><span>天后</span>${r.time && html`<span class="xs faint">${r.time}${r.tz ? ' ' + r.tz : ''}</span>`}</div>
      </div>`; })}</div></div></div>`)}
    <${Pager} pg=${pg} />
    ${v && html`<${VenueDrawer} v=${v} rows=${d.rows.filter((r) => r.venue === v.id)} today=${d.today} onClose=${() => setVenue(null)} />`}
  <//>`;
}

function VenueDrawer({ v, rows, today, onClose }) {
  const items = [];
  for (const r of rows) { let it = items.find((x) => x.name === r.item); if (!it) items.push((it = { name: r.item, kind: r.itemKind, url: r.url, location: r.location, dates: [] })); it.dates.push(r); }
  return html`<${Drawer} title=${v.name} sub=${`${v.id}${v.rank ? ' · ' + v.rank : ''} · 核查于 ${v.checked || '—'}`} onClose=${onClose}>
    ${v.note && html`<div class="note" style="margin-bottom:16px">${v.note}</div>`}
    ${items.length === 0 && html`<div class="small faint">当前没有在征稿的届次或专刊</div>`}
    ${items.map((it) => html`<div class="dsec" style="margin-top:0;margin-bottom:18px">
      <h4 class="row wrap" style="gap:6px">${it.url ? html`<a href=${it.url} target="_blank" rel="noopener">${it.name}</a>` : it.name}<span class="tag">${KINDS[it.kind] || it.kind || ''}</span></h4>
      ${it.location && html`<div class="xs faint" style="margin-bottom:6px">${it.location}</div>`}
      ${it.dates.map((r) => { const n = daysLeft(r.date, today); return html`<div class=${'row small' + (r.past ? ' faint' : '')} style="padding:3px 0">
        <span class="num" style="width:92px">${r.date}</span><span class="grow">${DATE_TYPE[r.type] || r.type}${round(r.round)}${r.status === 'estimated' ? html` <span class="pill plain s-wait" title=${r.basis || ''}>推算</span>` : ''}</span>
        <span class="xs faint">${r.past ? '已过' : n + ' 天后'}</span></div>`; })}
    </div>`)}
  <//>`;
}

// the overview's short list
export function NextDeadlines({ d }) {
  if (!d?.rows?.length) return null;
  const today = new Date().toISOString().slice(0, 10);
  return html`<${Card} title="近期截稿" right=${html`<a class="small" href="/deadlines">全部 →</a>`} pad=${false}>
    <div class="list">${d.rows.map((r) => { const n = daysLeft(r.date, today); return html`<a href=${'/deadlines?q=' + encodeURIComponent(r.venue)}>
      <div class=${'dl-date sm ' + urgency(n)}><b class="num">${r.date.slice(5)}</b></div>
      <div class="grow" style="min-width:0"><div class="small b ell">${r.venue} <span class="faint" style="font-weight:400">${r.item}</span></div>
        <div class="xs mut">${DATE_TYPE[r.type] || r.type}${r.status === 'estimated' ? ' · 推算' : ''}${r.rank ? ' · ' + r.rank : ''}</div></div>
      <span class="xs faint num nowrap">${n + ' 天'}</span></a>`; })}</div>
  <//>`;
}
