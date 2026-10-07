// Pre-project, monthly: conduct_survey → audit_survey → analyze_trends → audit_trends (+ download_papers).
import { html, useState, useEffect, I, Pill, STATUS, fileHref, raw, big, day, useScreen, Loading, ErrBox, Page, PH, SH, Card, Empty, Md, BriefButton, Steps, useDoc, paged, Pager } from './common.js';
import { go, qs } from '../app.js';

const monthSteps = (st) => [
  { label: '采集', state: st.conduct === 'done' ? 'done' : st.conduct === 'active' ? 'cur' : '' },
  { label: '审核', state: st.audit === 'done' ? 'done' : st.audit === 'rework' ? 'bad' : st.audit === 'stale' ? 'warn' : st.audit === 'active' ? 'cur' : '' },
  { label: '趋势与 spark', state: st.trends === 'done' ? 'done' : st.trends === 'rework' ? 'bad' : st.trends === 'stale' ? 'warn' : st.trends === 'ready' ? 'cur' : '' },
  { label: '趋势审核', state: st.trendAudit === 'done' ? 'done' : st.trendAudit === 'rework' ? 'bad' : st.trendAudit === 'active' ? 'cur' : '' },
];
const dotOf = (v) => (v === 'done' ? 's-pass' : v === 'rework' ? 's-fail' : v === 'stale' ? 's-wait' : v === 'todo' || !v ? '' : 's-run');
const STEP_NAME = { conduct: '采集', audit: '采集审核', trends: '趋势分析', trendAudit: '趋势审核' };
// the next step for a month, as the module to start
function nextStep(st) {
  if (st.audit === 'todo' || st.audit === 'stale') return ['audit_survey', '启动审核'];
  if (st.audit === 'rework') return ['conduct_survey', '启动补采'];
  if (st.trends === 'ready' || st.trends === 'stale' || st.trendAudit === 'rework') return ['analyze_trends', st.trendAudit === 'rework' ? '启动趋势返工' : '启动趋势分析'];
  if (st.trendAudit === 'active') return ['audit_trends', '启动趋势审核'];
  return null;
}
const COMP = (c) => (!c ? '' : /高/.test(c) ? 's-fail' : /中/.test(c) ? 's-wait' : 's-pass');

// one tab per research domain; switching domain keeps the month when that domain has it
function DomainTabs({ domains, cur }) {
  if (!domains || domains.length < 2) return null;
  return html`<div class="seg" style="margin-bottom:12px">${domains.map((d) => html`<a class=${d.id === cur ? 'on' : ''} href=${qs({ domain: d.id, page: null, venue: null, topic: null })}>${d.name}${d.months ? '' : html` <span class="faint">（空）</span>`}</a>`)}</div>`;
}

// ---------------------------------------------------------------- months
export function Literature({ q, onShell }) {
  const { data, err } = useScreen('literature', { domain: q.domain, month: q.month }, onShell);
  const [openDoc, doc] = useDoc();
  const [open, setOpen] = useState(null);
  if (err) return html`<${ErrBox} msg=${err} />`;
  if (!data) return html`<${Loading} />`;
  const L = data.literature;
  if (!L.month) return html`<${Page}><${PH} title="月度调研" /><${DomainTabs} domains=${L.domains} cur=${L.domain} /><div class="card"><${Empty}>${`artifacts/surveys/${L.domain || '<domain>'}/ 中还没有采集结果`}<//></div><//>`;
  const d = L.detail, st = d.stages, audit = d.latestAudit;
  return html`<${Page}>
    <${PH} title="月度调研" sub="按领域、按月采集白名单来源论文 → 独立审核 → 趋势分析与 Idea spark → 趋势审核；审核只对其读过的文件版本有效，趋势报告通过审核后 spark 才可用于立项" />
    <${DomainTabs} domains=${L.domains} cur=${L.domain} />
    <div class="grid-l">
      <div class="col gap12 month-col">
      ${(() => { const ys = [...new Set(L.months.map((m) => m.month.slice(0, 4)))]; return ys.length > 1 && html`<div class="seg">${ys.map((y) => html`<a class=${L.month.startsWith(y) ? 'on' : ''} href=${qs({ month: L.months.find((m) => m.month.startsWith(y)).month })}>${y}</a>`)}</div>`; })()}
      <div class="card"><div class="list">${L.months.filter((m) => m.month.slice(0, 4) === L.month.slice(0, 4)).map((m) => html`<a href=${qs({ month: m.month })} style=${m.month === L.month ? 'background:var(--accbg)' : ''}>
        <div class="grow"><div class="t num">${m.month}</div><div class="m">${big(m.papers)} 篇 · ${m.sparks} 个 spark</div></div>
        <span class="row gap4" style="padding-top:6px">${['conduct', 'audit', 'trends', 'trendAudit'].map((k) => html`<span class=${'dot ' + dotOf(m.stages[k])} title=${STEP_NAME[k]}></span>`)}</span></a>`)}</div></div>
      </div>

      <div class="col gap16" style="gap:20px">
        <div class="card pad">
          <div class="row wrap" style="gap:14px"><h2 style="margin:0;font-size:20px" class="num">${d.month}</h2><${Steps} steps=${monthSteps(st)} /><span class="grow"></span>
            ${(() => { const n = nextStep(st); return n && html`<${BriefButton} module=${n[0]} month=${d.month} domain=${L.domain} label=${n[1]} cls="btn sm acc" />`; })()}</div>
          <div class="stats" style="grid-template-columns:repeat(3,minmax(0,1fr));margin:18px 0 0">
            <a class="stat" href=${`/survey?domain=${L.domain}&month=${d.month}`}><div class="k">核心论文（正式发表）</div><div class="v">${big(d.papers)}</div><div class="s">浏览与检索 →</div></a>
            <a class="stat" href=${`/survey?domain=${L.domain}&month=${d.month}&file=arxiv`}><div class="k">arXiv 补充</div><div class="v">${big(d.arxiv)}</div><div class="s">只作辅助证据</div></a>
            <div class="stat"><div class="k">白名单来源</div><div class="v">${d.progress.status.completed || 0}<span class="faint" style="font-size:16px">/${d.progress.total}</span></div><div class="s">筛查 ${big(d.progress.screened)} 篇</div></div>
          </div>
        </div>

        <${Card} title="独立审核" pad=${false}>
          <div class="list">
            <${AuditRow} name="采集审核" audit=${audit} history=${d.audits} openDoc=${openDoc} month=${d.month}
              versionNote=${audit && (audit.matches === true ? html`<span class="tiny" style="color:var(--pass)">与当前采集文件版本一致</span>` : audit.matches === false ? html`<span class="tiny" style="color:var(--wait)">审核记录的 SHA-256 与当前文件不一致，需要重审</span>` : null)} />
            <${AuditRow} name="趋势审核" audit=${d.latestTrendAudit} history=${d.trendAudits} openDoc=${openDoc} month=${d.month}
              empty=${!d.trendPath ? '趋势报告完成后进行' : d.trend?.state === 'pending' ? '报告待审核：通过前 spark 不可用于立项' : '尚未审核'}
              versionNote=${d.trend && html`<span class="tiny faint">报告状态：${TREND_STATE[d.trend.state] || d.trend.state}${d.latestTrendAudit?.matches === false ? '；审核后报告有改动（如补下载链接）' : ''}</span>`} />
          </div>
        <//>

        ${d.trends.length > 0 && html`<${TrendCard} trends=${d.trends} path=${d.trendPath} />`}

        <div>
          <${SH} title="Idea spark" sub=${d.trendPath ? (d.trend?.state === 'passed' ? '待验证设想，是否立项由 lead 决定' : '报告未通过审核，spark 暂不可用于立项') : ''} right=${d.trendPath && html`<button class="btn sm" onClick=${() => openDoc(d.trendPath, `${d.month} 趋势分析`)}>阅读完整月报</button>`} />
          ${d.trend?.matches === false && html`<div class="note wait" style="margin-bottom:12px">月报引用的采集文件摘要与当前文件不一致：采集在分析之后有改动，趋势结论只适用于当时版本。</div>`}
          ${!d.trendPath ? html`<div class="card"><${Empty}>${st.audit === 'done' ? '审核已通过，可以开始趋势分析' : '趋势分析在审核通过后进行'}<//></div>`
            : d.sparks.length === 0 ? html`<div class="card"><${Empty}>本月报告没有 Idea spark 小节<//></div>`
            : html`<div class="col" style="gap:12px">${d.sparks.map((s) => html`<div class="card pad">
              <div class="row top"><span class="tag mono" style="margin-top:2px">${s.key}</span><div class="grow" style="min-width:0"><div class="b" style="font-size:15px;line-height:1.5">${s.title}</div>
                ${s.question && html`<div class="small mut clamp2" style="margin-top:6px">${s.question}</div>`}</div>
                <div class="col" style="gap:6px;align-items:flex-end">${s.projects.length ? s.projects.map((p) => html`<a class="pill s-pass" href=${'/project?id=' + p.id} title=${p.id}>已立项 · ${p.title.slice(0, 12)}</a>`) : html`<span class="pill">未立项</span>`}
                ${s.competition && html`<span class=${'pill ' + COMP(s.competition)} title=${s.competition}>竞争度 ${s.competition.slice(0, 6)}</span>`}</div></div>
              <div class="row" style="margin-top:12px"><button class="btn sm ghost" onClick=${() => setOpen(open === s.key ? null : s.key)}>${open === s.key ? '收起' : '展开依据'}</button><span class="grow"></span>
                ${!s.projects.length && (d.trend?.state === 'passed') && html`<${BriefButton} module="develop_idea" month=${d.month} domain=${L.domain} spark=${`${d.month} ${s.key}. ${s.title}（见 ${d.trendPath}）`} label="选定并立项" cls="btn sm acc" />`}</div>
              ${open === s.key && html`<div style="margin-top:12px;padding-top:12px;border-top:1px solid var(--line2)"><${Md} src=${s.body} from=${d.trendPath} /></div>`}</div>`)}</div>`}
        </div>

        ${d.download && html`<${Card} title="推荐精读下载" right=${html`<a class="small" href="/downloads">全部下载任务 →</a>`}><${DownloadRow} t=${d.download} /><//>`}
      </div>
    </div>
    ${doc}
  <//>`;
}

const TREND_STATE = { pending: '待审核', passed: '已通过', failed: '要求返工', unmarked: '尚未交审', conflict: '状态标记不唯一' };
// one independent audit: its latest conclusion, the version it applies to, and earlier rounds
function AuditRow({ name, audit, history, openDoc, month, versionNote, empty }) {
  return html`<div style="flex-direction:column;gap:8px">
    <div class="row wrap"><b class="small" style="min-width:64px">${name}</b>
      ${audit ? html`<${Pill} s=${audit.kind === 'pass' ? 'pass' : audit.kind === 'rework' ? 'rework' : 'insufficient'} label=${audit.conclusion || '见报告'} /><span class="tiny faint">${audit.at}</span>
        <span class="grow"></span><a class="small" style="cursor:pointer" onClick=${() => openDoc(audit.path, `${month} ${name}报告`)}>阅读报告 →</a>`
        : html`<span class="small mut">${empty || '尚未审核'}</span>`}</div>
    ${versionNote && html`<div>${versionNote}</div>`}
    ${history?.length > 1 && html`<div class="row wrap tiny mut" style="gap:6px">历史：${history.slice(1).map((a) => html`<a class="tag" onClick=${() => openDoc(a.path)} style="cursor:pointer">${a.at?.slice(5, 16)} · ${a.conclusion?.slice(0, 8) || '—'}</a>`)}</div>`}
  </div>`;
}

// the report's 趋势与空白 section, one row per finding, details on demand
function TrendCard({ trends, path }) {
  const [dom, setDom] = useState(0);
  const [open, setOpen] = useState(null);
  const D = trends[Math.min(dom, trends.length - 1)];
  return html`<div class="card">
    <div class="hd"><h3>趋势与空白</h3><span class="grow"></span><div class="seg">${trends.map((t, i) => html`<button class=${i === dom ? 'on' : ''} onClick=${() => { setDom(i); setOpen(null); }}>${t.title.replace(/^领域\d+[：:]\s*/, '')}</button>`)}</div></div>
    ${D.items.length === 0 ? html`<div class="bd"><${Md} src=${D.body} from=${path} /></div>` : html`<div class="list">${D.items.map((it) => html`<div class="click" onClick=${() => setOpen(open === it.key ? null : it.key)} style="flex-direction:column;gap:6px">
      <div class="row top"><span class="tag mono" style="margin-top:1px">${it.key}</span><span class="small b grow" style="line-height:1.55">${it.title}</span>${it.kind && html`<span class=${'pill plain ' + (/事实/.test(it.kind) ? 's-pass' : /推断/.test(it.kind) ? 's-run' : 's-rew')}>${it.kind}</span>`}</div>
      ${open === it.key && html`<div style="padding-left:36px" onClick=${(e) => e.stopPropagation()}><${Md} src=${it.body} from=${path} /></div>`}</div>`)}</div>`}
  </div>`;
}

// ---------------------------------------------------------------- papers
// months by year: one row of years, then that year's months
function SurveyMonths({ months, cur }) {
  const years = [...new Set(months.map((m) => m.slice(0, 4)))].sort().reverse();
  const y = cur.slice(0, 4);
  const to = (m) => qs({ month: m, page: null, venue: null });
  return html`<div class="period">
    <div class="seg">${years.map((yy) => html`<a class=${yy === y ? 'on' : ''} href=${to(months.filter((m) => m.startsWith(yy)).sort().at(-1))}>${yy}</a>`)}</div>
    <div class="period-m">${months.filter((m) => m.startsWith(y)).sort().map((m) => html`<a class=${m === cur ? 'on' : ''} href=${to(m)}>${`${Number(m.slice(5))} 月`}</a>`)}</div>
  </div>`;
}
export function Survey({ q, onShell }) {
  const { data, err } = useScreen('survey', { domain: q.domain, month: q.month, file: q.file, venue: q.venue, topic: q.topic, q: q.q, page: q.page }, onShell, 30000);
  const [text, setText] = useState(q.q || '');
  const [openId, setOpenId] = useState(null);
  useEffect(() => setText(q.q || ''), [q.q]);
  if (err) return html`<${ErrBox} msg=${err} />`;
  if (!data) return html`<${Loading} />`;
  const s = data.survey;
  if (!s.month) return html`<${Page}><${DomainTabs} domains=${s.domains} cur=${s.domain} /><div class="card"><${Empty}>还没有采集结果<//></div><//>`;
  return html`<${Page}>
    <${PH} title=${`${s.month} 论文`} sub=${`${s.file === 'arxiv' ? 'arXiv 补充文件' : '核心文件（正式发表）'} · 共 ${s.total} 篇${s.matched !== s.total ? `，筛选后 ${s.matched} 篇` : ''}`}
      actions=${html`<div class="seg"><button class=${s.file === 'papers' ? 'on' : ''} onClick=${() => go(qs({ file: null, page: null, venue: null }))}>核心</button><button class=${s.file === 'arxiv' ? 'on' : ''} onClick=${() => go(qs({ file: 'arxiv', page: null, venue: null }))}>arXiv</button></div>`} />
    <${DomainTabs} domains=${s.domains} cur=${s.domain} />
    <${SurveyMonths} months=${s.months.map((m) => m.month)} cur=${s.month} />
    <div class="grid2">
      <div class="col gap12">
        <form class="search" onSubmit=${(e) => { e.preventDefault(); go(qs({ q: text, page: null })); }}>${I('search', { s: 15 })}<input type="search" placeholder="检索标题、摘要、作者" value=${text} onInput=${(e) => setText(e.target.value)} /></form>
        <div class="row wrap" style="gap:6px">${s.topics.filter((t) => t.count).map((t) => { const k = t.id || t.name; return html`<a class=${'tag' + (q.topic === k ? ' acc' : '')} href=${qs({ topic: q.topic === k ? null : k, page: null })}>${t.name} ${t.count}</a>`; })}
          ${q.venue && html`<a class="tag acc" href=${qs({ venue: null, page: null })}>${q.venue} ✕</a>`}${q.q && html`<a class="tag acc" href=${qs({ q: null, page: null })}>“${q.q}” ✕</a>`}</div>
        <div class="card"><div class="list">${s.rows.map((p) => html`<div class="click" onClick=${() => setOpenId(openId === p.id ? null : p.id)} style="flex-direction:column;gap:4px">
          <div class="row top"><span class="t grow" style="line-height:1.5">${p.title}</span>${p.url && html`<a href=${p.url} target="_blank" rel="noopener" class="faint" onClick=${(e) => e.stopPropagation()}>${I('ext', { s: 14 })}</a>`}</div>
          <div class="m row wrap" style="gap:8px"><span class="tag mono">${p.venue}</span><span>${p.date}</span>${p.topics.map((t) => html`<span>${t}</span>`)}<span class="ell">${p.authors.join(', ')}${p.more ? ` 等 ${p.more + p.authors.length} 人` : ''}</span></div>
          ${openId === p.id && html`<div class="small ink2" style="margin-top:6px;line-height:1.75">${p.abstract || html`<span class="faint">无摘要（来源未提供）</span>`}</div>`}</div>`)}
          ${s.rows.length === 0 && html`<${Empty}>没有匹配的论文<//>`}</div></div>
        ${s.pages > 1 && html`<div class="row" style="justify-content:center"><button class="btn sm" disabled=${s.page === 0} onClick=${() => go(qs({ page: s.page - 1 }))}>上一页</button><span class="num small mut">${s.page + 1} / ${s.pages}</span><button class="btn sm" disabled=${s.page >= s.pages - 1} onClick=${() => go(qs({ page: s.page + 1 }))}>下一页</button></div>`}
      </div>
      <${Card} title="来源" right=${html`<span class="tiny faint">按本月篇数</span>`} pad=${false}>
        <div class="list" style="max-height:720px;overflow:auto">${s.venues.map((v) => html`<a href=${qs({ venue: q.venue === v.id ? null : v.id, page: null })} style=${q.venue === v.id ? 'background:var(--accbg)' : ''} title=${v.notes || ''}>
          <div class="grow" style="min-width:0"><div class="row"><span class="mono small b">${v.id}</span><span class="tiny faint">${v.rank}</span></div><div class="m ell">${v.name}</div></div>
          <div style="text-align:right"><div class="num small">${v.count || ''}</div>${v.status && v.status !== 'completed' && html`<${Pill} s=${v.status} />`}</div></a>`)}</div>
      <//>
    </div>
  <//>`;
}

// ---------------------------------------------------------------- downloads
function DownloadRow({ t }) {
  const done = t.count.completed || 0, blocked = t.count.blocked || 0;
  return html`<div>
    <div class="row"><span class="small b grow">${t.title || t.event}</span><${Pill} s=${t.status} /></div>
    <div class="bar" style="margin:10px 0 6px"><i style=${{ width: (done / Math.max(1, t.total)) * 100 + '%', background: 'var(--pass)' }}></i><i style=${{ width: (blocked / Math.max(1, t.total)) * 100 + '%', background: 'var(--fail)' }}></i></div>
    <div class="tiny mut">${done}/${t.total} 已下载${blocked ? ` · ${blocked} 篇受阻` : ''} · ${t.publisher} · ${t.date}</div>
  </div>`;
}
export function Downloads({ q, onShell }) {
  const { data, err } = useScreen('downloads', {}, onShell);
  const [open, setOpen] = useState(null);
  if (err) return html`<${ErrBox} msg=${err} />`;
  if (!data) return html`<${Loading} />`;
  const all = data.downloads.list;
  const done = (t) => t.status !== 'pending';
  const counts = { open: all.filter((t) => !done(t)).length, done: all.filter(done).length };
  const f = q.f || (counts.open ? 'open' : 'all');
  const pg = paged(all.filter((t) => f === 'all' || (f === 'done') === done(t)), q, 12);
  const list = pg.rows;
  return html`<${Page}>
    <${PH} title="论文下载" sub="趋势分析与论文提纲发布的全文下载任务；每篇均取得可打开的 PDF 后，状态标记由 pending 改为 completed"
      actions=${html`<div class="seg"><a class=${f === 'open' ? 'on' : ''} href=${qs({ f: 'open', p: null })}>进行中 ${counts.open}</a><a class=${f === 'done' ? 'on' : ''} href=${qs({ f: 'done', p: null })}>已完成 ${counts.done}</a><a class=${f === 'all' ? 'on' : ''} href=${qs({ f: 'all', p: null })}>全部</a></div>`} />
    ${list.length === 0 && html`<div class="card"><${Empty}>${f === 'open' ? '没有进行中的下载任务' : '还没有下载任务'}<//></div>`}
    <div class="cards">${list.map((t) => html`<div class="card pad link" style="cursor:pointer" onClick=${() => setOpen(open === t.id ? null : t.id)}>
      <${DownloadRow} t=${t} />
      ${open === t.id && html`<div class="list" style="margin:12px -20px -18px;border-top:1px solid var(--line2)" onClick=${(e) => e.stopPropagation()}>${t.rows.map((r) => html`<div style="padding:8px 20px">
        <span class="mono tiny faint">${r.n}</span><div class="grow small" style="min-width:0">${r.pdf ? html`<a href=${raw(r.pdf)} target="_blank" class="ell" style="display:block">${r.pdf.split('/').pop()}</a>` : html`<span class="mut clamp2">${r.reason || '尚未下载'}</span>`}</div><${Pill} s=${r.status} /></div>`)}
        <div style="padding:10px 20px"><a class="tiny" href=${fileHref(t.path + '/request.md')}>request.md</a>${t.source && html` · <a class="tiny" href=${fileHref(t.source)}>来源记录</a>`}</div></div>`}
    </div>`)}</div>
    <${Pager} pg=${pg} />
  <//>`;
}
