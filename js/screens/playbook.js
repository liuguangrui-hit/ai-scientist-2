// Playbooks (经验榜): one board per forest-building behaviour and domain. The user sets
// each behaviour's goal (playbooks/README.md); manage_playbooks (coach) designs the rules
// (playbooks/rules/), ranks and scores; study_paper and the acting modules record.
import { html, I, useScreen, useDoc, Loading, ErrBox, Page, PH, Card, Empty, BriefButton, FileLink } from './common.js';
import { qs } from '../app.js';

export const BEHAVIOUR = {
  propose_idea: '提出 Idea', revise_idea: '修改 Idea', split_hypothesis: '拆分假设', revise_hypothesis: '改写假设',
  design_experiment: '设计实验', summarize_evidence: '总结证据', consolidate_hypotheses: '整合假设',
};

export function Playbook({ q, onShell }) {
  const { data, err } = useScreen('playbook', {}, onShell);
  const [openDoc, doc] = useDoc();
  if (err) return html`<${ErrBox} msg=${err} />`;
  if (!data) return html`<${Loading} />`;
  const P = data.playbook;
  const board = (b, d) => P.boards.find((x) => x.behaviour === b && x.domain === d);
  const first = P.boards.slice().sort((a, b) => b.entries.length - a.entries.length)[0];
  const cur = q.b && q.d ? board(q.b, q.d) : first;
  const beh = P.behaviours.find((b) => b.id === (cur?.behaviour || q.b));
  const total = P.boards.reduce((a, b) => a + b.entries.length, 0);
  return html`<${Page}>
    <${PH} title="经验榜" sub="构建森林的每种行为各有一张榜，按领域分开。目标由人类确定；规则、记分与排名由 coach 通过 manage_playbooks 设计；study_paper 从论文学，行动模块从自己的执行中学。"
      actions=${html`<${FileLink} path=${P.readme} cls="btn sm">目标与说明<//><${BriefButton} module="manage_playbooks" label="管理经验榜" />`} />
    <div class="card pb-matrix-wrap"><div class="tscroll">
      <table class="pb-matrix">
        <thead><tr><th>行为</th><th class="pb-goal-h">目标</th>${P.domains.map((d) => html`<th>${P.names[d] || d}</th>`)}<th>规则</th></tr></thead>
        <tbody>${P.behaviours.map((b) => html`<tr>
          <td><div class="small b">${BEHAVIOUR[b.id] || b.id}</div><div class="mono xs faint">${b.id}</div></td>
          <td class="pb-goal"><div class="xs mut">${b.goal}</div><div class="xs faint" style="margin-top:2px">${b.action}</div></td>
          ${P.domains.map((d) => { const x = board(b.id, d); const on = cur && x && cur === x;
            return html`<td>${x ? html`<a class=${'pb-cell' + (on ? ' on' : '')} href=${qs({ b: b.id, d })}><b class="num">${x.entries.length}</b><span class="xs faint">条</span></a>` : html`<span class="xs faint">未建</span>`}</td>`; })}
          <td>${P.rules[b.id] ? html`<a class="tag mono" style="cursor:pointer" onClick=${() => openDoc(P.rules[b.id].path, `${b.id} 规则`)}>${P.rules[b.id].version || '规则'}</a>` : html`<span class="xs faint">尚无</span>`}</td>
        </tr>`)}</tbody>
      </table></div>
      <div class="xs faint" style="padding:10px 16px 14px">${`共 ${total} 条经验。审核、实验前预测与 test_literature 不使用也不学习经验榜；榜或规则尚未建立时，行动模块照常执行。`}</div>
    </div>

    ${!cur ? html`<div class="card" style="margin-top:20px"><${Empty}>这个领域还没有这张榜<//></div>` : html`<div class="grid2" style="margin-top:20px">
      <div class="col gap12">
        <div class="row wrap" style="gap:10px;align-items:baseline"><h2 style="margin:0;font-size:17px">${`${BEHAVIOUR[cur.behaviour] || cur.behaviour} · ${P.names[cur.domain] || cur.domain}`}</h2>
          <span class="xs faint">${`${cur.entries.length} 条 · 规则 ${cur.rules || '—'} · 下一编号 ${cur.next || '—'}`}</span></div>
        ${cur.entries.length === 0 ? html`<div class="card"><${Empty}>榜上还没有条目<//></div>` : html`<div class="col" style="gap:8px">${cur.entries.map((e) => html`<div class="card pad pb-entry">
          <div class="row top" style="gap:12px"><span class="pb-rank num">${e.rank || '—'}</span>
            <div class="grow" style="min-width:0"><div class="mono xs faint">${e.id}</div><div class="small" style="line-height:1.75;margin-top:2px">${e.text}</div>
              ${e.cond && html`<div class="xs mut" style="margin-top:6px">${'适用：' + e.cond}</div>`}</div>
            <div class="pb-score"><span title="例证：又一篇论文总结为同一做法"><b class="num">${e.examples}</b>例证</span><span title="得分"><b class="num">${e.score}</b>得分</span></div></div>
          ${e.verdicts && (e.verdicts.match + e.verdicts.partial + e.verdicts.miss) > 0 && html`<div class="pb-verdict"><span class="xs faint">判定</span>
            <span class="u-comp" style="height:8px;flex:1;max-width:220px">${[['match', 'var(--pass)'], ['partial', 'var(--wait)'], ['miss', 'var(--fail)']].filter(([k]) => e.verdicts[k]).map(([k, c]) => html`<i style=${{ flexGrow: e.verdicts[k], background: c }}></i>`)}</span>
            <span class="xs mut num">${`符 ${e.verdicts.match} · 部 ${e.verdicts.partial} · 不 ${e.verdicts.miss}`}</span></div>`}
        </div>`)}</div>`}
      </div>
      <div class="col gap16">
        <${Card} title="这张榜">
          ${beh?.goal && html`<div class="small" style="line-height:1.75">${'目标：' + beh.goal}</div>`}
          <div class="pb-rules" style="margin-top:12px">
            <div><b>使用</b><span>${beh?.action || '—'}</span></div>
            <div><b>规则</b><span>${P.rules[cur.behaviour] ? html`<a style="cursor:pointer" onClick=${() => openDoc(P.rules[cur.behaviour].path, `${cur.behaviour} 规则`)}>${P.rules[cur.behaviour].path}</a>` : '—'}</span></div>
            <div><b>明细</b><span>${cur.logPath ? `${cur.logLines} 行${cur.lastLog ? `，最近 ${String(cur.lastLog).slice(0, 16).replace('T', ' ')}` : ''}` : '—'}</span></div>
            <div><b>计分</b><span>${cur.watermark || '尚未计分'}</span></div>
          </div>
          <div class="row wrap gap4" style="margin-top:12px"><button class="btn sm" onClick=${() => openDoc(cur.path, `${cur.domain}/${cur.behaviour}`)}>榜原文</button></div>
        <//>
        <${Card} title="有效性检验" pad=${false}>
          ${P.checks.length === 0 ? html`<div class="small faint" style="padding:14px 18px">还没有检验记录</div>`
            : html`<div class="list">${P.checks.map((c) => html`<a style="cursor:pointer" onClick=${() => openDoc(c, c.split('/').slice(-2).join('/'))}><span class="small grow">${c.replace('artifacts/playbook_checks/', '')}</span>${I('chev', { s: 12 })}</a>`)}</div>`}
          <div class="xs faint" style="padding:10px 18px 14px;line-height:1.7">${'coach 用外部结果检验榜是否有效，优先以执行模型训练截止之后发表的论文作留出检验。' + (P.archived.length ? `旧规则学成的榜存于 playbooks/archive/（${P.archived.join('、')}），只读、不作参考。` : '')}</div>
        <//>
      </div>
    </div>`}
    ${doc}
  <//>`;
}
