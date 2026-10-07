// Literature forest (文献森林): built only from published papers, shaped like the real
// forest. study_paper (cold start) files papers, setups, results and claims;
// consolidate_literature lifts claims into high-level hypotheses at a month cut;
// test_literature predicts later papers from setups alone; audit_literature judges.
import { html, useState, I, Pill, Frag, useScreen, useDoc, Loading, ErrBox, Page, PH, SH, Card, Empty, BriefButton, FileLink, paged, Pager } from './common.js';
import { qs } from '../app.js';

const VERDICT = { match: ['符合', 'pass'], partial: ['部分符合', 'wait'], miss: ['不符', 'fail'], undecided: ['无法判定', ''] };
const VCOLOR = { match: 'var(--pass)', partial: 'var(--wait)', miss: 'var(--fail)', undecided: 'var(--s0)' };

export function LitForest({ q, onShell }) {
  const { data, err } = useScreen('litforest', { domain: q.domain }, onShell);
  const [open, setOpen] = useState(null);
  const [openDoc, doc] = useDoc();
  if (err) return html`<${ErrBox} msg=${err} />`;
  if (!data) return html`<${Loading} />`;
  const F = data.litforest, s = F.stats;
  const hit = s.judged ? Math.round((s.match / s.judged) * 100) : null;
  const near = s.judged ? Math.round(((s.match + s.partial) / s.judged) * 100) : null;
  const hg = paged(F.high, q, 8, 'hp'), pg = paged(F.predictions, q, 10, 'pp');
  const chain = [
    ['论文', s.papers, '已发表、按发表月份入库'], ['实验', s.experiments, '设置与结果分开登记'], ['论文主张', s.claims, '拆为假设，cut 取发表月份'],
    ['高层假设', s.high, `整合出的，另拆子假设 ${s.children} 条`], ['预测', s.predictions, '只看假设与晚于 cut 的实验设置'], ['已判定', s.judged, '与论文报告的结果比对'],
  ];
  return html`<${Page}>
    <${PH} title="文献森林" sub="只由已发表论文构建、与真实森林同构的假设-证据森林，用来不做实验也能学习构建森林的行为。论文可能有误，它的内容不进入真实森林作为证据。"
      actions=${html`<${FileLink} path=${F.readme} cls="btn sm">说明<//><${BriefButton} module="study_paper" label="研读论文" /><${BriefButton} module="consolidate_literature" label="整合" /><${BriefButton} module="test_literature" label="预测" cls="btn sm acc" />`} />
    <div class="period-m" style="margin-bottom:16px"><a class=${!F.domain ? 'on' : ''} href=${qs({ domain: null, hp: null, pp: null })}>全部领域<span class="num">${F.domains.reduce((a, d) => a + d.papers, 0)}</span></a>
      ${F.domains.map((d) => html`<a class=${F.domain === d.id ? 'on' : ''} href=${qs({ domain: d.id, hp: null, pp: null })}>${d.name}<span class="num">${d.papers}</span></a>`)}</div>
    <div class="lf-chain">${chain.map(([k, v, sub], i) => html`<${Frag}>${i > 0 && html`<span class="lf-arrow">${I('chev', { s: 14 })}</span>`}<div class="lf-step"><div class="k">${k}</div><div class="v num">${v}</div><div class="s">${sub}</div></div><//>`)}</div>

    <div class="grid2" style="margin-top:20px">
      <${Card} title="预测与论文结果的比对" right=${html`<span class="xs faint">预测由 test_literature 作出，判定由 audit_literature 给出</span>`}>
        ${s.judged === 0 ? html`<div class="small faint">还没有判定</div>` : html`<${Frag}>
          <div class="row" style="gap:28px;align-items:flex-end;flex-wrap:wrap">
            <div><div class="lf-hero num">${hit}%</div><div class="xs mut">完全符合</div></div>
            <div><div class="lf-hero2 num">${near}%</div><div class="xs mut">含部分符合</div></div>
            <div class="xs faint grow" style="min-width:160px;line-height:1.7">${`${s.judged} 条已判定。判定只比较预测与论文报告的结果，不判定假设本身是否成立。`}</div>
          </div>
          <div class="u-comp" style="margin-top:16px">${Object.keys(VERDICT).filter((k) => s[k]).map((k) => html`<i style=${{ flexGrow: s[k], background: VCOLOR[k] }} title=${`${VERDICT[k][0]} ${s[k]}`}></i>`)}</div>
          <div class="u-comp-legend" style="grid-template-columns:repeat(4,minmax(0,1fr))">${Object.entries(VERDICT).map(([k, [l]]) => html`<div><span class="row gap4"><i style=${{ background: VCOLOR[k] }}></i><span class="small">${l}</span></span><b class="num">${s[k]}</b></div>`)}</div>
        <//>`}
      <//>
      <${Card} title="入库论文 · 按发表月份" right=${s.toScreen ? html`<span class="pill plain s-wait">${`${s.toScreen} 条假设有新论文待筛查`}</span>` : html`<span class="xs faint">${s.latest ? '最新 ' + s.latest : ''}</span>`}>
        <${MonthBars} months=${F.months} />
      <//>
    </div>

    <div style="margin-top:24px">
      <${SH} title="高层假设" sub=${`${F.high.length} 条，由 consolidate_literature 在截止月份整合`} />
      ${F.high.length === 0 ? html`<div class="card"><${Empty}>还没有高层假设<//></div>` : html`<div class="card"><div class="list">${hg.rows.map((h) => html`<div>
        <span class="mono xs faint" style="width:110px;flex-shrink:0;padding-top:2px">${h.id}</span>
        <div class="grow" style="min-width:0"><div class="small" style="line-height:1.7">${h.claim}</div>
          <div class="row wrap xs mut" style="gap:10px;margin-top:4px"><span>${'截至 ' + h.cut}</span><span>${`整合 ${h.covers} 条`}</span>${h.children > 0 && html`<span>${`子假设 ${h.children} 条`}</span>`}</div></div></div>`)}</div></div>
        <${Pager} pg=${hg} />`}
    </div>

    <div style="margin-top:24px">
      <${SH} title="预测" sub="先只凭假设与实验设置写下预测，再与论文报告的结果比对" />
      ${F.predictions.length === 0 ? html`<div class="card"><${Empty}>还没有预测<//></div>` : html`<div class="col" style="gap:10px">${pg.rows.map((p) => html`<div class="card pad lf-pred">
        <div class="row top" style="gap:10px">${p.kind ? html`<${Pill} s=${p.kind} map=${VERDICT} />` : html`<span class="pill">待判定</span>`}
          <div class="grow" style="min-width:0"><div class="xs faint mono">${p.id} · ${p.hypothesis} → ${p.experiment}</div><div class="small b" style="margin-top:3px;line-height:1.6">${p.claim}</div></div></div>
        <div class="lf-cols">
          <div><div class="xs faint">实验设置</div><div class="small ink2">${p.setup || '—'}</div></div>
          <div><div class="xs faint">预测</div><div class="small">${p.prediction}</div></div>
        </div>
        ${p.basis && html`<button class="btn ghost xs" style="margin-top:8px" onClick=${() => setOpen(open === p.id ? null : p.id)}>${open === p.id ? '收起判定依据' : '判定依据'}</button>
          ${open === p.id && html`<div class="small mut" style="margin-top:6px;line-height:1.75">${p.basis}</div>`}`}
      </div>`)}</div><${Pager} pg=${pg} />`}
    </div>
    ${doc}
  <//>`;
}

// papers per publication month: one series, one colour, value on hover
function MonthBars({ months }) {
  const [hover, setHover] = useState(null);
  if (!months.length) return html`<div class="small faint">还没有论文入库</div>`;
  const max = Math.max(...months.map((m) => m.n), 1);
  return html`<div class="lf-bars" onMouseLeave=${() => setHover(null)}>
    <div class="lf-bars-plot">${months.map((m, i) => html`<div class="lf-bar" onMouseEnter=${() => setHover(i)} title=${`${m.m} · ${m.n} 篇`}><i style=${{ height: Math.max(3, (m.n / max) * 100) + '%' }}></i></div>`)}</div>
    <div class="row xs faint" style="justify-content:space-between;margin-top:6px"><span class="mono">${months[0].m}</span><span>${hover != null ? `${months[hover].m} · ${months[hover].n} 篇` : `最多 ${max} 篇/月`}</span><span class="mono">${months.at(-1).m}</span></div>
  </div>`;
}
