// Papers across projects: the manuscript relay after the writing audit, and the
// one step that belongs to the user — reviewing or deciding a registered version.
import { html, useState, I, Pill, MS, STAGE, modName, when, ago, raw, fileHref, useScreen, Loading, ErrBox, Page, PH, SH, Card, Empty, Field, FormDrawer, BriefButton, useDoc } from './common.js';

const DECISIONS = [['投稿', '同意按当前版本投稿；review_paper 将状态标记改为 ready 交投稿'], ['修改', '需要修改；人类审稿意见原样存入 human_review/，开启新的审稿周期'], ['改投', '换刊会或届次；写入课题记录'], ['放弃', '不再投稿；写入课题记录']];

export function Papers({ onShell }) {
  const { data, act, err } = useScreen('papers', {}, onShell);
  const [openDoc, doc] = useDoc();
  const [form, setForm] = useState(null);
  if (err) return html`<${ErrBox} msg=${err} />`;
  if (!data) return html`<${Loading} />`;
  const d = data.papers;
  const pending = d.decisions.rows.filter((r) => !r.decision);
  const closed = d.decisions.rows.filter((r) => r.decision);
  return html`<${Page}>
    <${PH} title="论文与投稿" sub="全文通过写作审计后，内部审稿 → 改稿 → 人类审稿 → 投稿，按论文状态标记接力；需要人类判定的一步登记在 paper_decisions.md" />

    <${SH} title="待人类判定" sub=${pending.length ? `${pending.length} 篇` : ''} right=${html`<button class="btn sm ghost" onClick=${() => openDoc(d.decisions.path, '用户审稿与裁定表')}>查看登记表</button>`} />
    ${pending.length === 0 ? html`<div class="card"><${Empty}>没有待人类审稿或判定的论文<//></div>` : html`<div class="col">${pending.map((r) => html`<div class="card pad decision">
      <div class="row top wrap" style="gap:12px"><div class="grow" style="min-width:0">
        <div class="row wrap"><span class="pill s-wait">${r.reason}</span><span class="mono tiny faint">${r.project} · ${r.version} · 登记于 ${r.date}</span></div>
        <div class="b" style="margin-top:10px;font-size:15px">${r.venue || '目标刊会未定'}${r.deadline && r.deadline !== '未定' ? ` · 截止 ${r.deadline}` : ''}</div>
        <dl class="kv" style="margin-top:12px">
          <dt>内部审稿</dt><dd>${r.review || '—'}${r.reviewPath && html` <a class="tiny" style="cursor:pointer" onClick=${() => openDoc(r.reviewPath, '内部审稿')}>阅读</a>`}</dd>
          ${r.issues && html`<dt>主要问题</dt><dd>${r.issues}</dd>`}
          ${r.advice && html`<dt>建议</dt><dd>${r.advice}</dd>`}
        </dl></div>
        <div class="col" style="gap:8px;min-width:150px">
          ${r.file && html`<button class="btn" onClick=${() => openDoc(r.file, `${r.project} ${r.version}`)}>${I('file', { s: 14 })}阅读论文</button>`}
          <button class="btn acc" onClick=${() => setForm(r)}>填写决定</button></div></div>
    </div>`)}</div>`}

    <div class="sp24"></div>
    <${SH} title="论文接力" sub="每篇论文最新全文版本的状态标记，决定下一步由谁接手" />
    ${d.list.length === 0 ? html`<div class="card"><${Empty}>还没有课题进入写作<//></div>` : html`<div class="col">${d.list.map((p) => html`<${PaperRow} p=${p} openDoc=${openDoc} />`)}</div>`}

    ${closed.length > 0 && html`<div class="sp24"></div><${SH} title="已结案的决定" /><div class="card"><div class="list">${closed.map((r) => html`<div>
      <span class="mono tiny faint" style="width:84px;flex-shrink:0;padding-top:2px">${r.decidedAt || r.date}</span>
      <div class="grow" style="min-width:0"><div class="small"><b>${r.decision}</b> · ${r.project} ${r.version}</div><div class="m">${r.closed || '待 review_paper 处理'}</div></div></div>`)}</div></div>`}

    ${form && html`<${DecisionForm} r=${form} act=${act} onClose=${() => setForm(null)} />`}
    ${doc}
  <//>`;
}

function PaperRow({ p, openDoc }) {
  const latest = p.manuscript[0];
  const next = latest && MS[latest.status];
  return html`<div class="card pad">
    <div class="row wrap"><a class="b" href=${`/project?id=${p.id}&tab=paper`} style="color:var(--ink);font-size:15px">${p.title}</a><span class="mono tiny faint">${p.id}</span><span class="grow"></span>
      ${latest ? html`<span class=${'pill ' + (next ? 's-' + next[1] : '')}>全文 ${latest.v} · ${next?.[0] || latest.status}</span>` : html`<${Pill} s=${p.stage} map=${STAGE} />`}</div>
    <div class="row wrap tiny mut" style="gap:14px;margin-top:8px">${p.stages.map((s) => html`<span>${{ plan: '提纲', figures: '图组', manuscript: '全文' }[s.id]} ${s.latest ? `${s.latest.v} · ${s.count} 版` : '—'}</span>`)}
      ${p.submissions.length > 0 && html`<span>投稿 ${p.submissions.map((x) => x.id).join('、')}</span>`}</div>
    ${p.manuscript.length > 0 && html`<${ManuscriptLine} versions=${p.manuscript} />`}
  </div>`;
}

// manuscript versions oldest → newest, coloured by their file-name state
export function ManuscriptLine({ versions, sel, onPick }) {
  const tone = (s) => (MS[s]?.[1] ? 's-' + MS[s][1] : '');
  return html`<div class="ms-line" style="margin-top:14px">${versions.slice().reverse().map((v) => html`<div class=${'ms-v' + (sel === v.v ? ' on' : '')} onClick=${() => onPick?.(v.v)} title=${`${v.v} · ${MS[v.status]?.[0] || v.status}`}>
    <span class=${'c ' + tone(v.status)}></span><span class="lab">${v.v}</span></div>`)}</div>`;
}

function DecisionForm({ r, act, onClose }) {
  const [decision, setDecision] = useState('');
  const [comment, setComment] = useState('');
  return html`<${FormDrawer} title=${`${r.project} ${r.version} · 人类判定`} sub=${r.reason} onClose=${onClose} submit="登记决定"
    note="写入 paper_decisions.md 的“决定”和“决定日期”；有意见时原样存入该版本 human_review/review.md"
    onSubmit=${() => act('decision.set', { index: r.index, decision, comment })}>
    ${r.advice && html`<div class="note acc">内部审稿建议：${r.advice}</div>`}
    <${Field} label="决定"><div class="col" style="gap:6px">${DECISIONS.map(([k, hint]) => html`<label class=${'check' + (decision === k ? ' on' : '')}>
      <input type="radio" name="decision" checked=${decision === k} onChange=${() => setDecision(k)} /><div><div class="small b">${k}</div><div class="xs faint">${hint}</div></div></label>`)}</div><//>
    <${Field} label="审稿意见（可选）" hint="与刊会审稿意见同等处理：改稿会逐条回复"><textarea rows="6" value=${comment} onInput=${(e) => setComment(e.target.value)} placeholder="例如：图要更丰富美观……"></textarea><//>
  <//>`;
}
