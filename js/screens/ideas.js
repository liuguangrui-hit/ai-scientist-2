// Idea board (选题): every Idea project in one of four columns — candidate, adopted,
// deferred, abandoned. develop_idea produces Ideas in batches and review_idea reviews
// them; the lead's decision is a drag between columns, written (in the sandbox) the way
// develop_idea's hand-off rule says: 当前状态 in the record, and grow_tree queued on 立项.
import { html, useState, useMemo, I, Pill, Frag, Modal, Drawer, useScreen, useDoc, Loading, ErrBox, Page, PH, Empty, BriefButton, Md, modName, ago, STATUS, STAGE } from './common.js';
import { go, qs } from '../app.js';

export const COLUMNS = [
  { id: 'candidate', label: '候选', hint: '发展与审核中，等待 lead 决定' },
  { id: 'adopted', label: '已立项', hint: '进入建树与实验' },
  { id: 'deferred', label: '暂缓', hint: '日后以“指定课题”重新启动' },
  { id: 'abandoned', label: '放弃', hint: '诘问否决、审核废止或 lead 放弃' },
];
const STEP = { develop: ['发展中', 'run'], review: ['待审核', 'wait'], revise: ['待修改', 'rew'], decide: ['待人类判定', 'wait'], user: ['待用户确认', 'wait'] };
const Q = { GO: ['诘问 GO', 'pass'], RESCOPE: ['诘问 RESCOPE', 'wait'], KILL: ['诘问 KILL', 'fail'], UNRESOLVED: ['诘问未决', 'wait'] };
const R = { pass: ['审核通过', 'pass'], revise: ['审核：修改', 'rew'], void: ['审核：废止', 'fail'] };
const DOM_COLOR = ['var(--s1)', 'var(--s2)', 'var(--s3)', 'var(--s4)'];
const WRITES = {
  adopted: '课题记录“当前状态”写为已立项，并向课题队列追加发给 grow_tree 的待办（目标 idea.md）；未处理的 develop_idea 待办记为完成。',
  deferred: '课题记录“当前状态”写为暂缓及原因；未完成的 develop_idea 与 review_idea 待办记为完成。日后以“指定课题”启动 develop_idea 即可立项。',
  abandoned: '课题记录“当前状态”写为放弃及原因；未完成的 develop_idea 与 review_idea 待办记为完成。',
  candidate: '课题记录“当前状态”写回候选，不改队列。',
};

export function Ideas({ q, onShell }) {
  const { data, act, err } = useScreen('ideas', {}, onShell);
  const [drag, setDrag] = useState(null);
  const [over, setOver] = useState(null);
  const [move, setMove] = useState(null);
  const [open, setOpen] = useState(null);
  const [text, setText] = useState(q.q || '');
  const [openDoc, doc] = useDoc();
  const D = data?.ideas;
  const list = useMemo(() => (D?.list || []).filter((x) => (!q.domain || x.domain === q.domain) && (!q.batch || x.batch === q.batch)
    && (!q.q || `${x.id} ${x.title} ${x.en || ''}`.toLowerCase().includes(q.q.toLowerCase()))), [D, q.domain, q.batch, q.q]);
  if (err) return html`<${ErrBox} msg=${err} />`;
  if (!D) return html`<${Loading} />`;
  const domColor = (id) => DOM_COLOR[D.domains.findIndex((d) => d.id === id)] || 'var(--s0)';
  const batches = [...new Set(D.list.map((x) => x.batch).filter(Boolean))];
  const drop = (col) => { setOver(null); const x = D.list.find((y) => y.id === drag); setDrag(null); if (x && x.column !== col) setMove({ x, to: col }); };
  const cur = open && D.list.find((x) => x.id === open);
  return html`<${Page} wide>
    <${PH} title="选题" sub="develop_idea 从 spark 批量发展 Idea，review_idea 独立审核；立项、暂缓与放弃由 lead 决定。把卡片拖到另一列即记录决定（沙盒中写入课题记录与队列）。"
      actions=${html`<${BriefButton} module="develop_idea" label="发展新 Idea" cls="btn sm acc" />`} />
    <div class="filters">
      <div class="period-m"><a class=${!q.domain ? 'on' : ''} href=${qs({ domain: null })}>全部领域<span class="num">${D.list.length}</span></a>
        ${D.domains.map((d) => html`<a class=${q.domain === d.id ? 'on' : ''} href=${qs({ domain: d.id })}><i class="dom-dot" style=${{ background: domColor(d.id) }}></i>${d.name}<span class="num">${D.list.filter((x) => x.domain === d.id).length}</span></a>`)}</div>
      <span class="grow"></span>
      ${batches.length > 0 && html`<select value=${q.batch || ''} onChange=${(e) => go(qs({ batch: e.target.value || null }))}><option value="">全部批次</option>${batches.map((b) => html`<option value=${b}>${b}</option>`)}</select>`}
      <form class="search lib-search" onSubmit=${(e) => { e.preventDefault(); go(qs({ q: text || null })); }}>${I('search', { s: 15 })}<input type="search" placeholder="检索标题或课题" value=${text} onInput=${(e) => setText(e.target.value)} /></form>
    </div>
    <div class="idea-board">
      ${COLUMNS.map((c) => { const cards = list.filter((x) => x.column === c.id); return html`<section class=${'idea-col' + (over === c.id ? ' over' : '') + (drag ? ' dropping' : '')}
          onDragOver=${(e) => { e.preventDefault(); if (over !== c.id) setOver(c.id); }} onDragLeave=${(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setOver(null); }} onDrop=${(e) => { e.preventDefault(); drop(c.id); }}>
        <header><b>${c.label}</b><span class="num">${cards.length}</span><span class="grow"></span><span class="xs faint">${c.hint}</span></header>
        ${c.id === 'candidate' && cards.length > 0 && html`<div class="idea-steps">${Object.entries(STEP).map(([k, [l, t]]) => { const n = cards.filter((x) => x.step === k).length; return n > 0 && html`<span class=${'pill plain s-' + t}>${l} ${n}</span>`; })}</div>`}
        <div class="idea-cards">
          ${cards.map((x) => html`<${Card} x=${x} color=${domColor(x.domain)} dragging=${drag === x.id} onOpen=${() => setOpen(x.id)}
            onDragStart=${(e) => { setDrag(x.id); e.dataTransfer.effectAllowed = 'move'; try { e.dataTransfer.setData('text/plain', x.id); } catch {} }} onDragEnd=${() => { setDrag(null); setOver(null); }}
            onMove=${(to) => setMove({ x, to })} />`)}
          ${cards.length === 0 && html`<div class="idea-empty xs faint">${drag ? '拖到这里' : '暂无'}</div>`}
        </div>
      </section>`; })}
    </div>
    ${move && html`<${MoveModal} m=${move} onClose=${() => setMove(null)} onDone=${async (reason) => { const r = await act('idea.decide', { project: move.x.id, to: move.to, reason }); if (r.ok) setMove(null); return r; }} />`}
    ${cur && html`<${IdeaDrawer} x=${cur} openDoc=${openDoc} onClose=${() => setOpen(null)} onMove=${(to) => { setOpen(null); setMove({ x: cur, to }); }} />`}
    ${doc}
  <//>`;
}

function Card({ x, color, dragging, onOpen, onDragStart, onDragEnd, onMove }) {
  const [menu, setMenu] = useState(false);
  const rv = x.reviews.at(-1);
  return html`<article class=${'idea-card' + (dragging ? ' dragging' : '')} draggable="true" onDragStart=${onDragStart} onDragEnd=${onDragEnd} onClick=${onOpen} tabindex="0" onKeyDown=${(e) => e.key === 'Enter' && onOpen()}>
    <div class="row" style="gap:6px"><i class="dom-dot" style=${{ background: color }}></i><span class="xs mut ell" title=${x.domainInferred ? '课题记录未写所属领域，按内容推断' : ''}>${x.domainName || '未标注领域'}</span><span class="grow"></span>
      ${x.version && html`<span class="mono xs faint">${x.version}</span>`}
      <button class="btn ghost xs idea-more" title="移到…" aria-label="移到…" onClick=${(e) => { e.stopPropagation(); setMenu(!menu); }}>⋯</button></div>
    <div class="idea-title">${x.title}</div>
    ${x.en && html`<div class="idea-en clamp2">${x.en}</div>`}
    <div class="row wrap" style="gap:4px;margin-top:8px">
      ${x.step && html`<${Pill} s=${x.step} map=${STEP} />`}
      ${x.column === 'adopted' && x.stage && html`<${Pill} s=${x.stage} map=${STAGE} />`}
      ${x.questioning && html`<${Pill} s=${x.questioning.status} map=${Q} />`}
      ${rv?.kind && html`<${Pill} s=${rv.kind} map=${R} />`}
    </div>
    ${x.column === 'adopted' && x.nodes > 0 && html`<div class="xs faint" style="margin-top:6px">${`${x.nodes} 个假设 · 已通过 ${x.count.pass || 0}${x.open ? ` · ${x.open} 条待办` : ''}`}</div>`}
    ${menu && html`<div class="idea-menu" onClick=${(e) => e.stopPropagation()}>${COLUMNS.filter((c) => c.id !== x.column).map((c) => html`<button class="btn ghost xs" onClick=${() => { setMenu(false); onMove(c.id); }}>移到${c.label}</button>`)}</div>`}
  </article>`;
}

function MoveModal({ m, onClose, onDone }) {
  const [reason, setReason] = useState('');
  const [busy, setBusy] = useState(false);
  const col = COLUMNS.find((c) => c.id === m.to);
  const need = m.to === 'deferred' || m.to === 'abandoned';
  return html`<${Modal} title=${`把“${m.x.title}”移到${col.label}`} onClose=${onClose}
    foot=${html`<span class="sim-badge">沙盒写入</span><span class="grow"></span><button class="btn" onClick=${onClose}>取消</button>
      <button class=${'btn ' + (m.to === 'abandoned' ? 'danger' : 'acc')} disabled=${busy || (need && !reason.trim())} onClick=${async () => { setBusy(true); try { await onDone(reason.trim()); } finally { setBusy(false); } }}>确认${col.label}</button>`}>
    <div class="small" style="line-height:1.8">${WRITES[m.to]}</div>
    ${m.to === 'adopted' && m.x.reviews.at(-1)?.kind !== 'pass' && html`<div class="note wait" style="margin-top:10px">这个 Idea 还没有通过 review_idea 审核；按流程，审核通过后才由 lead 决定立项。</div>`}
    <label class="field" style="margin-top:12px"><span>${need ? '原因（必填）' : '说明（可选）'}</span>
      <textarea rows="3" value=${reason} onInput=${(e) => setReason(e.target.value)} placeholder=${need ? '例如：本次定题只投一篇，算力与时间不足' : ''}></textarea></label>
  <//>`;
}

function IdeaDrawer({ x, openDoc, onClose, onMove }) {
  return html`<${Drawer} title=${x.title} sub=${`${x.id}${x.version ? ' · ' + x.version : ''}`} onClose=${onClose} wide
    right=${html`<a class="btn sm" href=${'/project?id=' + x.id}>打开课题</a>`}>
    ${x.en && html`<div class="b" style="font-size:15px;line-height:1.55">${x.en}</div>`}
    ${x.abstract && html`<div class="small ink2" style="margin-top:8px;line-height:1.8">${x.abstract}</div>`}
    <dl class="kv" style="margin-top:16px">
      <dt>当前状态</dt><dd>${x.status || '—'}</dd>
      <dt>领域</dt><dd>${x.domainName || '未标注'}${x.domainInferred ? html` <span class="xs faint">（课题记录未写所属领域，按内容推断）</span>` : ''}</dd>
      <dt>来源</dt><dd>${x.source || '—'}</dd>
      ${x.venue && html`<dt>投稿目标</dt><dd>${x.venue}</dd>`}
      ${x.questioning && html`<dt>苏格拉底诘问</dt><dd>${`${x.questioning.rounds || '?'} 轮 · ${x.questioning.status}`}</dd>`}
      ${x.playbook && html`<dt>所用经验条目</dt><dd>${x.playbook}</dd>`}
    </dl>
    <div class="dsec"><h4>审核</h4>${x.reviews.length === 0 ? html`<div class="small faint">还没有 review_idea 审核报告</div>`
      : x.reviews.map((r) => html`<div class="row small" style="padding:4px 0"><span class="mono xs" style="width:36px">${r.v}</span>${r.kind ? html`<${Pill} s=${r.kind} map=${R} />` : html`<span class="faint">${r.conclusion || '—'}</span>`}<span class="grow"></span><a style="cursor:pointer" onClick=${() => openDoc(r.path, `${x.id} ${r.v} 审核`)}>阅读 →</a></div>`)}</div>
    <div class="dsec"><h4>文件</h4><div class="row wrap gap4">${x.ideaPath && html`<button class="btn sm" onClick=${() => openDoc(x.ideaPath, 'idea.md')}>idea.md</button>`}<button class="btn sm" onClick=${() => openDoc(x.readmePath, '课题记录')}>课题记录</button></div></div>
    <div class="dsec"><h4>移到</h4><div class="row wrap gap4">${COLUMNS.filter((c) => c.id !== x.column).map((c) => html`<button class=${'btn sm' + (c.id === 'abandoned' ? ' danger' : '')} onClick=${() => onMove(c.id)}>${c.label}</button>`)}</div></div>
  <//>`;
}
