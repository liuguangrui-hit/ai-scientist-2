// Projects: one page per project, holding its research (tree, evidence, queue)
// and its paper. Details open in side panels so lists stay short.
import { html, useState, useEffect, Frag, I, Pill, Tag, STAGE, STATUS, KIND, MS, tone, modName, when, ago, secs, big, raw, fileHref, useScreen, useData, Loading, ErrBox, Page, PH, SH, Card, Empty, Md, FileLink, BriefButton, FormDrawer, Field, Drawer, Modal, Steps, projectSteps, useDoc, paged, Pager } from './common.js';
import { ProjectCard } from './overview.js';
import { ManuscriptLine } from './papers.js';
import { go, qs } from '../app.js';
import { RunControl } from './agents.js';

// ---------------------------------------------------------------- list
// Projects grow in number: a status filter (in progress by default), a domain filter,
// then the four kinds as sections. Candidate Ideas live on the idea board.
const P_STATUS = [['active', '进行中'], ['ended', '已完成'], ['paused', '暂缓与放弃'], ['all', '全部']];
const ACTIVE_STAGES = new Set(['developing', 'researching', 'writing', 'reviewing', 'decision', 'submitting', 'submitted', 'passed']);
const pStatus = (x) => (x.column === 'deferred' || x.column === 'abandoned' || x.stage === 'stopped' ? 'paused' : ACTIVE_STAGES.has(x.stage) ? 'active' : 'ended');
export function Projects({ q, onShell }) {
  const { data, err } = useScreen('projects', {}, onShell);
  if (err) return html`<${ErrBox} msg=${err} />`;
  if (!data) return html`<${Loading} />`;
  const p = data.projects;
  const kinds = Object.entries(KIND);
  const st = q.st || 'active';
  const real = p.list.filter((x) => x.column !== 'candidate');
  const cands = p.list.length - real.length;
  const list = real.filter((x) => (st === 'all' || pStatus(x) === st) && (!q.domain || x.domain === q.domain)).sort((a, b) => String(b.last || '').localeCompare(String(a.last || '')));
  return html`<${Page}>
    <${PH} title="课题" sub="四类课题经同样的建树、实验与判定：Idea 课题从选题立项；整合课题把具体假设整合为高层假设；改稿课题为审稿意见补证据；复现课题由 study_paper 热启动，检验一篇论文的原文主张"
      actions=${html`<a class="btn" href="/ideas">${'选题' + (cands ? `（${cands} 个候选）` : '')}</a><${BriefButton} module="consolidate_forest" label="发起整合" /><${BriefButton} module="study_paper" label="研读论文" />`} />
    <div class="filters">
      <div class="seg">${P_STATUS.map(([k, l]) => html`<a class=${st === k ? 'on' : ''} href=${qs({ st: k === 'active' ? null : k })}>${l} ${k === 'all' ? real.length : real.filter((x) => pStatus(x) === k).length}</a>`)}</div>
      <div class="period-m"><a class=${!q.domain ? 'on' : ''} href=${qs({ domain: null })}>全部领域</a>${(p.domains || []).map((d) => html`<a class=${q.domain === d.id ? 'on' : ''} href=${qs({ domain: d.id })}>${d.name}<span class="num">${real.filter((x) => x.domain === d.id && (st === 'all' || pStatus(x) === st)).length}</span></a>`)}</div>
    </div>
    ${kinds.map(([k, label]) => { const ls = list.filter((x) => x.kind === k); return ls.length > 0 && html`<div style="margin-bottom:24px"><${SH} title=${label} sub=${`${ls.length} 个`} /><div class="cards" style="grid-template-columns:repeat(auto-fill,minmax(min(420px,100%),1fr))">${ls.map((x) => html`<${ProjectCard} p=${x} />`)}</div></div>`; })}
    ${list.length === 0 && html`<div class="card"><${Empty}>没有符合条件的课题<//></div>`}
    ${st !== 'active' && p.archive.length > 0 && html`<${SH} title="旧流程记录" sub="projects/archive/" /><div class="card"><div class="list">${p.archive.map((a) => html`<a href=${fileHref(a.path)}><span class="small grow">${a.title || a.id}</span><span class="mono tiny faint">${a.id}</span></a>`)}</div></div>`}
  <//>`;
}

// ---------------------------------------------------------------- one project
const ALL_TABS = [['claims', '复现结论'], ['tree', '假设树'], ['matrix', '假设与证据对照'], ['evidence', '证据与实验'], ['paper', '论文'], ['queue', '交接'], ['runs', '运行']];
const tabsFor = (kind) => ALL_TABS.filter(([k]) => (k === 'claims' ? kind === 'reproduction' : k === 'paper' ? kind === 'idea' : true));
const BASIS_LABEL = { idea: '当前 Idea', consolidation: '高层假设', revision: '改稿依据', reproduction: '复现依据' };
export function Project({ q, onShell }) {
  const { data, act, err } = useScreen('project', { id: q.id }, onShell);
  const [openDoc, doc] = useDoc();
  const [form, setForm] = useState(null);
  if (err) return html`<${ErrBox} msg=${err} />`;
  if (!data) return html`<${Loading} />`;
  const d = data.project;
  if (!d.project) return html`<${Page}><div class="card"><${Empty}>没有课题<//></div><//>`;
  const p = d.project;
  const TABS = tabsFor(p.kind);
  const tab = TABS.some(([k]) => k === q.tab) ? q.tab : TABS[0][0];
  const counts = { matrix: d.matrix?.evidence.length, tree: p.nodes, evidence: d.evidence.length, queue: d.queue.filter((x) => x.state !== 'done' && !x.legacy).length, runs: d.runs.length };
  const ctx = { p, d, act, openDoc, setForm, q };
  return html`<${Page}>
    <div class="card pad" style="margin-bottom:22px">
      <div class="row top wrap" style="gap:14px">
        <div class="grow" style="min-width:0">
          <div class="row wrap" style="gap:8px"><span class="mono tiny faint">${p.id}</span><${Tag}>${KIND[p.kind]}<//><${Pill} s=${p.stage} map=${STAGE} />
            ${p.parent && html`<a class="tag acc" href=${'/project?id=' + p.parent}>改稿自 ${p.parent} →</a>`}</div>
          <h1 style="margin:6px 0 0;font-size:22px;line-height:1.35;font-weight:650">${p.title}</h1>
        </div>
        <div class="row wrap"><button class="btn sm" onClick=${() => openDoc(p.readmePath, '课题记录')}>课题记录</button>
          ${p.basis && html`<button class="btn sm" onClick=${() => openDoc(p.basisPath, BASIS_LABEL[p.kind])}>${p.basisPath.split('/').pop()}</button>`}</div>
      </div>
      <dl class="kv" style="margin:18px 0 0">
        ${p.status && html`<dt>当前</dt><dd>${p.status}</dd>`}
        ${p.finding && html`<dt>结论</dt><dd>${p.finding}</dd>`}
        ${p.next && html`<dt>下一步</dt><dd>${p.next}</dd>`}
      </dl>
      ${!p.authored && html`<div class="xs faint" style="margin-top:10px">以上三行截取自课题记录；课题提供 overview.json 后改用模块写的摘要</div>`}
      <div class="hr"></div>
      <${Steps} steps=${projectSteps(p)} />
      ${p.idea && (p.idea.status || p.idea.playbook) && html`<div class="row wrap idea-meta">
        ${p.idea.status && html`<span class="row gap4"><span class="tiny faint">苏格拉底诘问</span><${Pill} s=${p.idea.status} map=${Q_STATUS} title=${`${p.idea.rounds} 轮`} /></span>`}
        ${p.idea.playbook && html`<span class="row gap4" style="min-width:0"><span class="tiny faint">经验条目</span><a class="small ell" href="/playbook" title=${p.idea.playbook}>${p.idea.playbook}</a></span>`}
        ${p.idea.scored && html`<span class="pill plain s-pass">已评执行分</span>`}
        ${p.idea.scoreDue && html`<${BriefButton} module="score_idea" project=${p.id} label="启动评分" cls="btn xs acc" />`}
      </div>`}
      ${p.revisions.length > 0 && html`<div class="row wrap" style="margin-top:14px;gap:8px"><span class="tiny faint">改稿课题</span>${p.revisions.map((r) => html`<a class="tag" href=${'/project?id=' + r.id}><span class=${'dot ' + tone(r.stage)} style="margin-right:6px"></span>${r.id.replace(p.id + '-', '')} · ${STAGE[r.stage]?.[0] || r.stage}</a>`)}</div>`}
    </div>
    <div class="tabs">${TABS.map(([k, label]) => html`<a class=${tab === k ? 'on' : ''} href=${qs({ tab: k === TABS[0][0] ? null : k, h: null, p: null, xp: null, up: null })}>${label}${counts[k] ? html`<span class="n">${counts[k]}</span>` : ''}</a>`)}</div>
    ${tab === 'claims' && html`<${ClaimsTab} ...${ctx} />`}
    ${tab === 'tree' && html`<${TreeTab} ...${ctx} h=${q.h} />`}
    ${tab === 'matrix' && html`<${MatrixTab} ...${ctx} />`}
    ${tab === 'evidence' && html`<${EvidenceTab} ...${ctx} />`}
    ${tab === 'paper' && html`<${PaperTab} ...${ctx} />`}
    ${tab === 'queue' && html`<${QueueTab} ...${ctx} />`}
    ${tab === 'runs' && html`<${RunsTab} ...${ctx} />`}
    ${form && html`<${Forms} form=${form} p=${p} d=${d} act=${act} onClose=${() => setForm(null)} />`}
    ${doc}
  <//>`;
}

// ---------------------------------------------------------------- tree
const LEGEND = ['pass', 'fail', 'judging', 'testing', 'rewriting', 'open'];
function TreeTab({ p, d, h, setForm }) {
  if (!d.tree) return html`<div class="card"><${Empty}>还没有假设树。grow_tree 依 ${p.basisPath?.split('/').pop()} 建树后出现。<//></div>`;
  return html`<${Frag}>
    <div class="row wrap" style="gap:14px;margin-bottom:14px">${LEGEND.map((s) => html`<span class="row tiny mut gap4"><span class=${'dot ' + tone(s)}></span>${STATUS[s][0]}</span>`)}
      <span class="grow"></span><span class="tiny faint">点击假设查看判定、证据与可执行操作</span></div>
    <div class="card pad" style="padding:22px"><div class="tree"><ul><${Node} n=${d.tree} sel=${h} /></ul></div></div>
    ${h && html`<${HypDrawer} project=${p.id} id=${h} setForm=${setForm} onClose=${() => go(qs({ h: null }))} />`}
  <//>`;
}
function Node({ n, sel }) {
  const t = tone(n.status);
  return html`<li>
    <div class=${'hnode' + (n.root ? ' root' : '') + (sel === n.id ? ' on' : '')} onClick=${() => go(qs({ h: n.id }))} title=${n.claim}>
      <span class=${'bar-l ' + t} style=${{ background: `var(--${{ 's-pass': 'pass', 's-fail': 'fail', 's-wait': 'wait', 's-run': 'run', 's-rew': 'rew' }[t] || 'faint2'})` }}></span>
      <div class="row"><span class="id ell">${n.short}</span><span class="grow"></span>${n.root && html`<span class="tag">根</span>`}${n.lit && html`<span class="tag" title="有论文支撑">文献</span>`}</div>
      <div class="claim clamp3">${n.brief}</div>
      <div class="meta"><${Pill} s=${n.status} />${n.confidence != null && html`<span class="conf" style=${{ color: n.verdict === 'pass' ? 'var(--pass)' : 'var(--fail)' }}>${n.confidence}%</span>`}<span class="grow"></span>${n.lastAt && html`<span class="xs faint">${ago(n.lastAt)}</span>`}</div>
    </div>
    ${n.children.length > 0 && html`<ul class="kids">${n.children.map((c) => html`<${Node} n=${c} sel=${sel} />`)}</ul>`}
  </li>`;
}

export function HypDrawer({ project, id, onClose, setForm }) {
  const { data } = useData('hypothesis', { project, h: id });
  const h = data?.hypothesis;
  const [full, setFull] = useState(null);
  if (!h) return html`<${Drawer} title=${id} onClose=${onClose}><div class="skeleton"></div><//>`;
  const openQ = h.queue.filter((x) => x.state !== 'done');
  return html`<${Drawer} title=${h.short} sub=${h.id} onClose=${onClose}
    right=${html`<${Pill} s=${h.status} />`}
    foot=${!setForm ? html`<a class="btn acc" href=${`/project?id=${project}&h=${id}`}>在课题中打开</a>` : html`<button class="btn acc" onClick=${() => setForm({ kind: 'verdict', h })}>判定</button>
      ${h.leaf && html`<button class="btn" onClick=${() => setForm({ kind: 'evidence', h })}>写出证据</button>`}
      ${h.projectKind !== 'reproduction' && html`<button class="btn" onClick=${() => setForm({ kind: 'revise', h })}>改写 / 拆分</button>`}
      <button class="btn" onClick=${() => setForm({ kind: 'add', h })}>添加子假设</button>
      <span class="grow"></span>${!h.root && html`<button class="btn danger sm" onClick=${() => setForm({ kind: 'prune', h })}>剪枝</button>`}`}>
    <div style="font-size:15px;line-height:1.8;color:var(--ink)">${h.claim}</div>
    <div class="row wrap" style="gap:6px;margin-top:12px">
      ${h.leaf ? html`<${Tag}>叶子<//>` : html`<${Tag}>非叶子<//>`}${h.lit ? html`<${Tag}>有论文支撑<//>` : html`<${Tag}>无论文支撑<//>`}
      ${h.rewrites > 0 && html`<${Tag}>已改写 ${h.rewrites} 次<//>`}${h.attempts > 0 && html`<${Tag}>本版本 ${h.attempts} 次未通过<//>`}
      ${h.superseded && html`<span class="tag acc">已被 ${h.superseded} 替换</span>`}${h.coveredBy.length > 0 && html`<span class="tag acc">被 ${h.coveredBy.join('、')} 覆盖</span>`}
    </div>
    ${openQ.length > 0 && html`<div class="note wait" style="margin-top:14px">${openQ.map((x) => html`<div class="row"><b>${modName(x.to)}</b><span>${STATUS[x.state][0]}</span><span class="mono xs">${x.id}</span><span class="grow"></span>
      <${BriefButton} module=${x.to} project=${project} target=${id} queueId=${x.id} cls="btn xs" label="启动" /></div>`)}</div>`}

    <div class="dsec"><h4>判定</h4>
      ${h.verdicts.length === 0 ? html`<div class="small faint">尚无判定</div>` : html`<div class="col" style="gap:10px">${h.verdicts.map((v, i) => html`<div class="card" style="padding:12px 14px;box-shadow:none">
        <div class="row"><${Pill} s=${v.verdict === 'pass' ? 'pass' : v.verdict === 'revise' ? 'revise' : 'fail'} label=${v.raw} />${v.confidence != null && html`<span class="conf">${v.confidence}%</span>`}
          <span class="mono xs faint">${v.short}</span>${v.project !== project && html`<span class="tag">${v.project}</span>`}<span class="grow"></span><span class="xs faint">${when(v.t)}</span></div>
        <div class="small ink2" style="margin-top:8px;line-height:1.7">${full === i ? v.basis : v.brief}</div>
        ${v.basis && v.basis.length > v.brief.length && html`<button class="btn ghost xs" style="margin-top:4px" onClick=${() => setFull(full === i ? null : i)}>${full === i ? '收起' : '完整依据'}</button>`}
        ${v.evidence.length > 0 && html`<div class="xs faint" style="margin-top:6px">所用证据 ${v.evidence.length} 条</div>`}</div>`)}</div>`}
    </div>

    <div class="dsec"><h4>判定所用证据 · ${h.evidence.length}</h4>
      ${h.evidence.length === 0 ? html`<div class="small faint">还没有被判定引用的证据</div>` : html`<div class="list bleed">${h.evidence.map((e) => html`<div style="padding:10px 22px">
        <span class=${'dot ' + (e.by.at(-1)?.verdict === 'pass' ? 's-pass' : 's-fail')} style="margin-top:7px"></span>
        <div class="grow" style="min-width:0"><div class="small" title=${e.claim}>${e.brief}</div><div class="xs faint mono" style="margin-top:2px">${e.short}${e.experiments.length ? ` · ${e.experiments.map((x) => x.split('/')[1]).join('、')}` : ''}</div></div></div>`)}</div>`}
    </div>

    ${h.chain.length > 1 && html`<div class="dsec"><h4>版本（replaces）</h4><div class="tl">${h.chain.map((c) => html`<div><span class="dot"></span><div><div class="mono tiny">${c.short}</div><div class="small mut clamp2">${c.claim}</div></div></div>`)}</div></div>`}
    ${h.papers.length > 0 && html`<div class="dsec"><h4>支撑论文</h4>${h.papers.map((u) => html`<div class="small"><a href=${u} target="_blank" rel="noopener">${u}</a></div>`)}</div>`}
    ${h.usedBy.length > 1 && html`<div class="dsec"><h4>被多个课题引用</h4><div class="row wrap gap4">${h.usedBy.map((u) => html`<a class="tag" href=${`/project?id=${u.project}&h=${id}`}>${u.project} · ${STATUS[u.status]?.[0]}</a>`)}</div></div>`}
    <div class="dsec"><h4>交给执行端</h4><div class="row wrap">
      ${h.leaf && html`<${BriefButton} module="test_hypothesis" project=${project} target=${id} label="启动检验" />`}
      <${BriefButton} module="audit_tree" project=${project} target=${id} label="启动判定" />
      <${BriefButton} module="grow_tree" project=${project} target=${id} label="启动改写" /></div></div>
  <//>`;
}

// ---------------------------------------------------------------- forms
function Forms({ form, p, d, act, onClose }) {
  const h = form.h;
  if (form.kind === 'verdict') return html`<${VerdictForm} h=${h} p=${p} act=${act} onClose=${onClose} />`;
  if (form.kind === 'evidence') return html`<${EvidenceForm} h=${h} p=${p} d=${d} act=${act} onClose=${onClose} />`;
  if (form.kind === 'revise') return html`<${ReviseForm} h=${h} p=${p} d=${d} act=${act} onClose=${onClose} />`;
  if (form.kind === 'add') return html`<${AddForm} h=${h} p=${p} act=${act} onClose=${onClose} />`;
  if (form.kind === 'prune') return html`<${Modal} title=${`从树中剪除 ${h.short}`} onClose=${onClose}
    foot=${html`<button class="btn" onClick=${onClose}>取消</button><button class="btn danger" onClick=${async () => { const r = await act('tree.prune', { project: p.id, hyp: h.id }); if (r.ok) { onClose(); go(qs({ h: null })); } }}>剪枝</button>`}>
    <p class="small" style="margin:0">${h.short} 及其子节点将从本课题的 tree.json 移除；假设与相关证据仍保留在全局库中。</p><//>`;
  if (form.kind === 'queue') return html`<${QueueForm} p=${p} d=${d} act=${act} onClose=${onClose} />`;
  return null;
}

function VerdictForm({ h, p, act, onClose }) {
  const [conf, setConf] = useState(h.leaf ? (h.confidence ?? 50) : '');
  const [pass, setPass] = useState(true);
  const [basis, setBasis] = useState('');
  const [summary, setSummary] = useState('');
  const [ev, setEv] = useState(h.evidence.map((e) => e.id));
  const verdict = h.leaf ? (Number(conf) >= 80 ? 'pass' : 'fail') : pass ? 'pass' : 'fail';
  const { data } = useData('route', { project: p.id, h: h.id, verdict, confidence: h.leaf ? conf : '' });
  const r = data?.route;
  const [choice, setChoice] = useState(null);
  useEffect(() => setChoice(null), [verdict, r?.recommended?.kind]);
  const pick = choice || r?.recommended?.kind;
  const pool = [...new Map([...h.evidence.map((e) => [e.id, e]), ...h.projectEvidence.map((e) => [e.id, e])]).values()];
  return html`<${FormDrawer} title=${`判定 ${h.short}`} sub="audit_tree · auditor（独立上下文，不判定自己产生的证据）" onClose=${onClose} submit="写入判定" wide
    note="追加 hypotheses/verdicts.jsonl，关闭本假设的判定待办，并追加所选的下一步"
    onSubmit=${() => act('verdict.add', { project: p.id, target: h.id, verdict, confidence: h.leaf ? Number(conf) : null, evidence: ev, basis, summary, route: pick })}>
    <div class="small ink2" style="line-height:1.75">${h.claim}</div>
    ${h.leaf ? html`<${Field} label="置信度" hint="从多个角度综合估计假设在所述范围内成立的程度；达到 80% 即通过">
      <div class="range"><input type="range" min="0" max="100" step="1" value=${conf} onInput=${(e) => setConf(e.target.value)} /><span class="v" style=${{ color: verdict === 'pass' ? 'var(--pass)' : 'var(--fail)' }}>${conf}%</span><${Pill} s=${verdict} /></div><//>`
      : html`<${Field} label="结论" hint="非叶子依子假设判定：子假设全部通过且合起来足以支撑本假设则通过"><div class="seg"><button class=${pass ? 'on' : ''} onClick=${() => setPass(true)}>通过</button><button class=${!pass ? 'on' : ''} onClick=${() => setPass(false)}>未通过</button></div><//>`}
    ${h.impact?.length > 0 && html`<div class="note wait"><div class="small b" style="margin-bottom:6px">这条假设也在其他课题中</div>
      ${h.impact.map((x) => html`<div class="row top small" style="padding:3px 0"><a class="b nowrap" href=${`/project?id=${x.project}&h=${h.id}`}>${x.title}</a><span class="tag">${{ root: '根假设', mid: '中间节点', leaf: '叶子' }[x.position]}</span><${Pill} s=${x.status} /><span class="xs grow">${x.note}</span></div>`)}
      <div class="xs" style="margin-top:6px">判定只适用于本课题；其他课题会在各自的审计中独立判定，但会看到这次的判定与所用证据。</div></div>`}
    <${Field} label=${`所用证据（${ev.length}）`} hint="证据不绑定假设；判定时从证据库检索并记下所用证据">
      <div class="col" style="gap:6px;max-height:260px;overflow:auto">${pool.length === 0 && html`<div class="small faint">本课题还没有证据</div>`}
        ${pool.map((e) => html`<label class=${'check' + (ev.includes(e.id) ? ' on' : '')}><input type="checkbox" checked=${ev.includes(e.id)} onChange=${() => setEv(ev.includes(e.id) ? ev.filter((x) => x !== e.id) : [...ev, e.id])} />
          <div style="min-width:0"><div class="small">${e.brief}</div><div class="xs faint mono">${e.short}</div></div></label>`)}</div><//>
    <${Field} label="依据" hint="写明各角度的依据，区分证据不支持与实验缺陷"><textarea rows="5" value=${basis} onInput=${(e) => setBasis(e.target.value)}></textarea><//>
    <${Field} label="一句话摘要（可选）" hint="≤40 字，供列表展示；不填则截取依据首句"><input type="text" maxlength="80" value=${summary} onInput=${(e) => setSummary(e.target.value)} /><//>
    <${Field} label="下一步" hint="按判定规则推荐；审计者可改选">
      ${!r ? html`<div class="skeleton"></div>` : html`<div class="col" style="gap:6px">
        ${[r.recommended, ...r.options.filter((o) => o.kind !== r.recommended.kind)].map((o, i) => html`<label class=${'check' + (pick === o.kind ? ' on' : '')}>
          <input type="radio" name="route" checked=${pick === o.kind} onChange=${() => setChoice(o.kind)} />
          <div><div class="small">${o.label}${i === 0 ? html` <span class="tag acc">规则推荐</span>` : ''}</div>
            <div class="xs faint">${o.add.length ? o.add.map((x) => `${x.project ? x.project + ' · ' : ''}${modName(x.to)} ← ${x.target.replace(p.id + '-', '')}`).join('；') : '不追加待办'}</div></div></label>`)}</div>`}<//>
  <//>`;
}

function EvidenceForm({ h, p, d, act, onClose }) {
  const [id, setId] = useState(p.id + '-');
  const [claim, setClaim] = useState('');
  const [summary, setSummary] = useState('');
  const [exps, setExps] = useState([]);
  const q = d.queue.find((x) => x.to === 'test_hypothesis' && x.target === h.id && x.state !== 'done');
  return html`<${FormDrawer} title=${`为 ${h.short} 写出证据`} sub="test_hypothesis · engineer" onClose=${onClose} submit="写入证据"
    note=${`追加 evidence/evidence.jsonl${q ? `，完成待办 ${q.id}` : ''}，并把 ${h.short} 交 audit_tree`}
    onSubmit=${() => act('evidence.add', { project: p.id, id, claim, summary, experiments: exps, hyp: h.id, queueId: q?.id })}>
    <${Field} label="证据 ID" hint="以课题名开头，不重复"><input type="text" value=${id} onInput=${(e) => setId(e.target.value)} /><//>
    <${Field} label="结论" hint="写明具体条件（模型、数据集）与整体数值结论，只陈述一个结论"><textarea rows="5" value=${claim} onInput=${(e) => setClaim(e.target.value)}></textarea><//>
    <${Field} label="一句话摘要（可选）" hint="≤40 字，供列表展示"><input type="text" maxlength="80" value=${summary} onInput=${(e) => setSummary(e.target.value)} /><//>
    <${Field} label="依据的实验" hint="运行前须已在 artifacts/experiments/ 记录设计">
      <div class="col" style="gap:6px">${d.experiments.length === 0 && html`<div class="small faint">本课题还没有实验目录</div>`}
        ${d.experiments.map((x) => html`<label class=${'check' + (exps.includes(x.id) ? ' on' : '')}><input type="checkbox" checked=${exps.includes(x.id)} onChange=${() => setExps(exps.includes(x.id) ? exps.filter((y) => y !== x.id) : [...exps, x.id])} /><span class="small mono">${x.id}</span></label>`)}</div><//>
  <//>`;
}

function ReviseForm({ h, p, d, act, onClose }) {
  const nextId = (() => { const m = /^(.*-v)(\d+)$/.exec(h.id); return m ? m[1] + (Number(m[2]) + 1) : h.id + '-v2'; })();
  const [id, setId] = useState(nextId);
  const [claim, setClaim] = useState(h.claim || '');
  const [split, setSplit] = useState([]);
  const q = d.queue.find((x) => x.to === 'grow_tree' && x.target === h.id && x.state !== 'done');
  const left = 2 - h.rewrites;
  return html`<${FormDrawer} title=${`改写 ${h.short}`} sub="grow_tree · lead" onClose=${onClose} submit="写入新版本" wide
    note=${`新建假设并以 replaces 指向旧版，树改引用新 ID${q ? `；完成待办 ${q.id}` : ''}`}
    onSubmit=${() => act('tree.revise', { project: p.id, hyp: h.id, id, claim, split, queueId: q?.id })}>
    <div class=${'note ' + (left <= 0 ? 'wait' : '')}>${left <= 0 ? '该假设线已用完 2 次改写，应改写或重新拆分父假设。' : `该假设线还可改写 ${left} 次（拆分也计一次）。证据已支持的部分可拆为子假设，其余部分改写后继续检验。假设陈述较抽象的断言，不写具体模型、数据集或数值门槛。`}</div>
    <${Field} label="新版本 ID"><input type="text" value=${id} onInput=${(e) => setId(e.target.value)} /><//>
    <${Field} label="改写后的陈述"><textarea rows="4" value=${claim} onInput=${(e) => setClaim(e.target.value)}></textarea><//>
    <div class="row"><span class="small b">拆出的子假设</span><span class="grow"></span><button class="btn xs" onClick=${() => setSplit([...split, { id: `${id.replace(/-v\d+$/, '')}-part${split.length + 1}-v1`, claim: '' }])}>${I('plus', { s: 12 })}添加</button></div>
    ${split.map((c, i) => html`<div class="card" style="padding:12px;box-shadow:none"><div class="col" style="gap:8px">
      <div class="row"><input type="text" value=${c.id} onInput=${(e) => setSplit(split.map((x, j) => (j === i ? { ...x, id: e.target.value } : x)))} /><button class="btn xs" onClick=${() => setSplit(split.filter((_, j) => j !== i))}>${I('x', { s: 12 })}</button></div>
      <textarea rows="2" placeholder="证据已支持的部分" value=${c.claim} onInput=${(e) => setSplit(split.map((x, j) => (j === i ? { ...x, claim: e.target.value } : x)))}></textarea></div></div>`)}
  <//>`;
}

function AddForm({ h, p, act, onClose }) {
  const [id, setId] = useState(p.id + '-');
  const [claim, setClaim] = useState('');
  return html`<${FormDrawer} title=${`在 ${h.short} 下添加条件`} sub="grow_tree · lead" onClose=${onClose} submit="写入"
    note="新假设写入假设库；填已有 ID 即引用共享假设。无判定、无待办的新叶子会交给假设检验"
    onSubmit=${() => act('tree.add', { project: p.id, parent: h.id, id, claim })}>
    <${Field} label="假设 ID" hint="以课题名开头；填已有 ID 则引用该假设"><input type="text" value=${id} onInput=${(e) => setId(e.target.value)} /><//>
    <${Field} label="陈述（新假设必填）" hint="子假设是父假设成立的条件；叶子须能由实验直接检验"><textarea rows="4" value=${claim} onInput=${(e) => setClaim(e.target.value)}></textarea><//>
  <//>`;
}

// ---------------------------------------------------------------- hypothesis × evidence
const CELL = { pass: ['通过', 'var(--pass)'], fail: ['未通过', 'var(--fail)'], revise: ['改进', 'var(--wait)'] };
function MatrixTab({ p, d, q }) {
  const m = d.matrix;
  const ug = paged(m?.unused || [], q, 15, 'up');
  const [sel, setSel] = useState(null);
  if (!m || !m.evidence.length) return html`<div class="card"><${Empty}>还没有判定引用过证据。证据与假设的关联只记在判定里，判定后这里会出现对照。<//></div>`;
  const cell = (h, e) => m.cells.find((c) => c.h === h && c.e === e);
  const ev = sel && m.evidence.find((x) => x.id === sel.e);
  return html`<${Frag}>
    <div class="row wrap" style="margin-bottom:14px;gap:14px"><span class="small mut">行是本课题树中的假设，列是判定时用过的证据；格子是该假设最近一次用到这条证据的判定结果</span><span class="grow"></span>
      ${Object.entries(CELL).map(([k, [l, c]]) => html`<span class="row xs mut gap4"><span class="mcell-dot" style=${{ background: c }}></span>${l}</span>`)}</div>
    <div class="card"><div class="tscroll"><table class="matrix">
      <thead><tr><th class="mh"></th>${m.evidence.map((e) => html`<th title=${e.brief}><div class="mx-col"><span>${e.short}</span></div></th>`)}</tr></thead>
      <tbody>${m.hyps.map((h) => html`<tr><th class="mh"><div class="row"><span class=${'dot ' + tone(h.status)}></span><a class="mono xs" href=${qs({ tab: null, h: h.id })}>${h.short}</a></div><div class="xs faint ell" style="max-width:240px" title=${h.brief}>${h.brief}</div></th>
        ${m.evidence.map((e) => { const c = cell(h.id, e.id); return html`<td class=${'mcell' + (c ? ' on' : '')} onClick=${() => c && setSel(c)} title=${c ? `${CELL[c.verdict]?.[0]}${c.confidence != null ? ` · ${c.confidence}%` : ''}\n${e.brief}` : ''}>
          ${c && html`<span class="mcell-dot" style=${{ background: CELL[c.verdict]?.[1] || 'var(--faint)' }}></span>`}</td>`; })}</tr>`)}</tbody>
    </table></div></div>
    ${m.unused.length > 0 && html`<div class="sp24"></div><${SH} title="尚未被判定引用的证据" sub=${`${m.unused.length} 条`} /><div class="card"><div class="list">${ug.rows.map((e) => html`<div class="unused-row"><span class="mono xs faint ell">${e.short}</span><span class="small grow">${e.brief}</span></div>`)}</div></div><${Pager} pg=${ug} />`}
    ${sel && ev && html`<${Drawer} title=${ev.short} sub=${`被 ${sel.target.replace(p.id + '-', '')} 的判定使用 · ${when(sel.t)}`} onClose=${() => setSel(null)} right=${html`<${Pill} s=${sel.verdict === 'pass' ? 'pass' : 'fail'} label=${CELL[sel.verdict]?.[0]} />`}>
      <div style="font-size:14.5px;line-height:1.85">${ev.brief}</div>
      <div class="dsec"><a class="btn sm" href=${qs({ tab: null, h: sel.target })}>查看这条判定</a></div><//>`}
  <//>`;
}

// ---------------------------------------------------------------- evidence & experiments
function EvidenceTab({ p, d, openDoc, q }) {
  const [sel, setSel] = useState(null);
  const eg = paged(d.evidence, q, 20), xg = paged(d.experiments, q, 10, 'xp');
  const e = d.evidence.find((x) => x.id === sel);
  return html`<div class="grid2">
    <div class="col gap12">
      <${SH} title="证据" sub="从实验结果总结出的结论；与假设的关联只记在判定中" />
      <div class="card"><div class="list">${d.evidence.length === 0 && html`<${Empty}>本课题还没有证据<//>`}
        ${eg.rows.map((x) => html`<div class="click" onClick=${() => setSel(x.id)}>
          <span class=${'dot ' + (!x.cited.length ? '' : x.cited.at(-1).verdict === 'pass' ? 's-pass' : 's-fail')} style="margin-top:7px" title=${x.cited.length ? '已被判定引用' : '尚未被判定引用'}></span>
          <div class="grow" style="min-width:0"><div class="small">${x.brief}</div>
            <div class="m row wrap" style="gap:6px"><span class="mono xs">${x.short}</span>${x.experiments.map((y) => html`<span class="tag mono">${y.split('/')[1]}</span>`)}${x.replaced && html`<span class="tag">已被归纳</span>`}</div></div>
          <span class="tiny faint nowrap">${x.cited.length ? `${x.cited.length} 次引用` : '未引用'}</span></div>`)}</div></div>
      <${Pager} pg=${eg} />
    </div>
    <div class="col gap12">
      <${SH} title="实验" sub=${`artifacts/experiments/${p.id}/`} />
      ${d.experiments.length === 0 && html`<div class="card"><${Empty}>还没有实验目录<//></div>`}
      ${xg.rows.map((x) => html`<div class="card pad">
        <div class="row"><span class="mono small b grow">${x.id}</span><span class="tiny faint">${x.evidence} 条证据</span></div>
        <div class="row wrap" style="gap:6px;margin-top:10px">${x.design && html`<button class="btn xs" onClick=${() => openDoc(x.design, `${x.id} · 实验设计`)}>设计</button>`}
          ${x.results.map((r) => html`<button class="btn xs" onClick=${() => openDoc(r, `${x.id} · ${r.split('/').pop()}`)}>${r.split('/').pop().replace(/\.md$/, '')}</button>`)}
          <a class="btn xs ghost" href=${fileHref(`artifacts/experiments/${p.id}/${x.id}`)}>目录</a></div></div>`)}
      <${Pager} pg=${xg} />
    </div>
    ${e && html`<${Drawer} title=${e.short} sub=${e.id} onClose=${() => setSel(null)}>
      <div style="font-size:14.5px;line-height:1.85">${e.claim}</div>
      <div class="dsec"><h4>实验</h4><div class="row wrap gap4">${e.experiments.map((y) => html`<a class="tag mono" href=${fileHref('artifacts/experiments/' + y)}>${y}</a>`)}</div></div>
      <div class="dsec"><h4>被这些判定引用</h4>${e.cited.length === 0 ? html`<div class="small faint">尚未被判定引用</div>` : e.cited.map((c) => html`<div class="row small" style="padding:4px 0"><${Pill} s=${c.verdict === 'pass' ? 'pass' : 'fail'} label=${c.raw} /><a class="mono tiny" href=${`/project?id=${c.project}&h=${c.id}`}>${c.target}</a></div>`)}</div>
    <//>`}
  </div>`;
}

// ---------------------------------------------------------------- reproduction
const REPRO = { pass: ['已复现', 'pass'], fail: ['未复现', 'fail'] };
function ClaimsTab({ p, d, openDoc }) {
  const c = d.claims || [];
  const done = c.filter((x) => x.verdict).length;
  return html`<${Frag}>
    <div class="note" style="margin-bottom:14px">复现课题只陈述原文主张、不改写；每条主张由实验与判定给出结果，根得出最终判定后由 study_paper 汇总为复现、部分复现、未复现或无法判定，并按结论给引用该论文的经验记分。${p.basis ? html` <a style="cursor:pointer" onClick=${() => openDoc(p.basisPath, '复现依据')}>查看 reproduction.md</a>` : ''}</div>
    <div class="row" style="margin-bottom:10px"><span class="small b">${done}/${c.length} 条主张已有判定</span><span class="grow"></span><div class="bar" style="width:220px"><i style=${{ width: (done / Math.max(1, c.length)) * 100 + '%', background: 'var(--pass)' }}></i></div></div>
    <div class="card"><div class="list">${c.map((x, i) => html`<a href=${qs({ tab: 'tree', h: x.id })}>
      <span class="num small faint" style="width:24px;padding-top:1px">C${i + 1}</span>
      <div class="grow" style="min-width:0"><div class="small">${x.brief}</div><div class="m mono xs">${x.short}${x.tries ? ` · ${x.tries} 次判定` : ''}</div></div>
      ${x.verdict ? html`<span class=${'pill s-' + REPRO[x.verdict][1]}>${REPRO[x.verdict][0]}${x.confidence != null ? ` · ${x.confidence}%` : ''}</span>` : x.open.length ? html`<span class="pill s-run">${modName(x.open[0])}中</span>` : html`<span class="pill">尚无判定</span>`}</a>`)}</div></div>
  <//>`;
}

// ---------------------------------------------------------------- paper
const Q_STATUS = { GO: ['GO', 'pass'], RESCOPE: ['RESCOPE · 收窄', 'wait'], KILL: ['KILL · 否决', 'fail'], UNRESOLVED: ['UNRESOLVED', 'wait'] };
const PSTAGE = { plan: ['提纲', 'plan_paper'], figures: ['图组', 'prepare_figures'], manuscript: ['全文', 'write_paper'] };
const NEXT_MOD = { pending: 'audit_paper', failed: 'write_paper', passed: 'review_paper', revise: 'revise_paper', research: 'revise_paper', revised: 'review_paper', ready: 'submit_paper', submitted: 'submit_paper', accepted: 'submit_paper' };
function PaperTab({ p, d, openDoc }) {
  const paper = d.paper;
  const researchPassed = !['developing', 'researching', 'idle', 'stopped'].includes(p.stage);
  const msStage = paper?.stages.find((s) => s.id === 'manuscript');
  const [sel, setSel] = useState(msStage?.latest?.v || null);
  if (!paper) return html`<div class="card pad">
    <div class="b">${researchPassed ? '研究已通过，还没有开始写作' : '写作在根假设通过后开始'}</div>
    <div class="small mut" style="margin-top:6px">写作不进入研究队列：提纲、图组、全文按版本目录交付，以同目录的状态标记交接，经写作审计改为 passed 或 failed 后推进。</div>
    ${researchPassed && html`<div style="margin-top:14px"><${BriefButton} module="plan_paper" project=${p.id} label="启动提纲" cls="btn acc sm" /></div>`}</div>`;
  const figs = paper.stages.find((s) => s.id === 'figures')?.versions.find((v) => v.status === 'passed') || null;
  const V = msStage.versions.find((v) => v.v === sel) || msStage.latest;
  const isLatest = V && V.v === msStage.latest?.v;
  const docBtn = (path, label) => path && html`<button class="btn sm" onClick=${() => openDoc(path, `${V.v} · ${label}`)}>${label}</button>`;
  const decision = d.decisions.find((r) => r.version === V?.v);
  return html`<${Frag}>
    <div class="cards two">${paper.stages.filter((st) => st.id !== 'manuscript').map((st) => {
      const L = st.latest;
      return html`<div class="card">
        <div class="hd"><h3>${PSTAGE[st.id][0]}</h3><span class="tiny faint">${modName(PSTAGE[st.id][1])}</span><span class="grow"></span>${L ? html`<${Pill} s=${L.status} />` : html`<span class="tiny faint">未开始</span>`}</div>
        <div class="bd">
          ${L ? html`<div class="row"><span class="num" style="font-size:20px;font-weight:500">${L.v}</span><span class="tiny faint">${st.versions.length} 个版本 · ${ago(L.mtime)}</span><span class="grow"></span>
              ${L.file && html`<button class="btn sm" onClick=${() => openDoc(L.file, `${PSTAGE[st.id][0]} ${L.v}`)}>阅读</button>`}${L.audit && html`<button class="btn sm ghost" onClick=${() => openDoc(L.audit, `${PSTAGE[st.id][0]} ${L.v} 审计`)}>审计意见</button>`}</div>`
            : html`<div class="small faint">尚无版本</div>`}
          ${st.versions.length > 1 && html`<div class="mini-steps" style="margin-top:12px;flex-wrap:wrap" title="从旧到新">${st.versions.slice().reverse().map((v) => html`<i class=${v.status === 'passed' ? 'done' : v.status === 'failed' ? 'bad' : 'cur'} title=${`${v.v} ${STATUS[v.status]?.[0] || v.status}`}></i>`)}</div>`}
          ${(L?.status === 'pending' || !L || L.status === 'failed') && html`<div style="margin-top:12px">${L?.status === 'pending' ? html`<${BriefButton} module="audit_paper" project=${p.id} stage=${st.id} label="启动审计" cls="btn xs" />` : html`<${BriefButton} module=${PSTAGE[st.id][1]} project=${p.id} label=${L ? '启动修改' : '启动'} cls="btn xs" />`}</div>`}
        </div></div>`; })}</div>

    <div class="sp24"></div>
    <${SH} title="全文" sub="写作审计通过后，按最新版本的状态标记在内部审稿、改稿、人类审稿与投稿之间接力；旧版本保留最后的标记" />
    ${!V ? html`<div class="card"><${Empty}>还没有全文版本<//></div>` : html`<div class="card pad">
      <${ManuscriptLine} versions=${msStage.versions} sel=${V.v} onPick=${setSel} />
      <div class="row wrap" style="gap:10px;margin-top:6px">
        <span class="num" style="font-size:22px;font-weight:500">${V.v}</span><span class=${'pill ' + (MS[V.status]?.[1] ? 's-' + MS[V.status][1] : '')}>${MS[V.status]?.[0] || V.status}</span>
        <span class="tiny faint">${isLatest ? '最新版本' : '历史版本，不再扫描'} · ${ago(V.mtime)}</span><span class="grow"></span>
        ${isLatest && NEXT_MOD[V.status] && html`<span class="tiny mut">下一步：${modName(NEXT_MOD[V.status])}</span><${BriefButton} module=${NEXT_MOD[V.status]} project=${p.id} stage=${V.status === 'pending' ? 'manuscript' : undefined} cls="btn sm acc" label="启动" />`}
        ${isLatest && V.status === 'human' && html`<a class="btn sm acc" href="/papers">去填写决定</a>`}
      </div>
      <div class="row wrap" style="gap:6px;margin-top:14px">
        ${V.file && html`<button class="btn sm" onClick=${() => openDoc(V.file, `${V.v} 全文`)}>${I('file', { s: 13 })}PDF</button>`}
        ${docBtn(V.readme, '版本说明')}${docBtn(V.response, '逐条回复')}${docBtn(V.audit, '写作审计')}
        ${V.internal.map((x) => docBtn(x, x.endsWith('review.md') ? '内部审稿' : x.split('/').pop().replace('.md', '')))}
        ${V.human.map((x) => docBtn(x, '人类审稿意见'))}
        ${V.venue.map((x) => docBtn(x, '刊会意见 ' + x.split('/').pop()))}
      </div>
      ${V.response && html`<${ReviewPairs} project=${p.id} version=${V.v} openDoc=${openDoc} />`}
      ${decision && html`<div class="note" style="margin-top:14px"><b>${decision.reason}</b> · ${decision.decision ? `人类判定：${decision.decision}（${decision.decidedAt}）` : '待人类判定'}${decision.closed ? ` · ${decision.closed}` : ''}</div>`}
    </div>`}

    ${paper.submissions.length > 0 && html`<div class="sp24"></div><${SH} title="投稿记录" /><div class="card"><div class="list">${paper.submissions.map((x) => html`<div class="click" onClick=${() => openDoc(x.path, x.id)}><span class="small b">${x.venue}</span><span class="tiny mut">${x.edition} · ${x.rounds} 轮提交</span><span class="grow"></span>${I('chev', { s: 14 })}</div>`)}</div></div>`}
    ${figs?.images?.length > 0 && html`<div class="sp24"></div><${FigureGallery} dir=${figs.path} v=${figs.v} audit=${figs.audit} openDoc=${openDoc} />`}
    ${paper.notes.length > 0 && html`<div class="sp24"></div><${SH} title="写作过程记录" /><div class="card"><div class="list">${paper.notes.map((n) => html`<div class="click" onClick=${() => openDoc(n)}><span class="small grow">${n.split('/').pop()}</span>${I('chev', { s: 14 })}</div>`)}</div></div>`}
  <//>`;
}

// the passed figure set, each figure with its caption and what the audit said about it
function FigureGallery({ dir, v, audit, openDoc }) {
  const { data } = useData('gallery', { dir });
  const [big, setBig] = useState(null);
  const g = data?.gallery || [];
  return html`<${Frag}>
    <${SH} title=${`图组 ${v}（已通过写作审计）`} sub=${`${g.length} 张`} right=${audit && html`<button class="btn sm ghost" onClick=${() => openDoc(audit, `图组 ${v} 审计`)}>审计意见</button>`} />
    <div class="gallery">${g.map((f, i) => html`<div class="gcard" onClick=${() => setBig(i)}>
      <div class="gimg"><img src=${raw(f.path)} loading="lazy" alt=${f.name} /></div>
      <div class="gcap"><div class="mono xs faint">${f.name}</div>${f.caption && html`<div class="small clamp3" style="margin-top:4px">${f.caption}</div>`}
        ${f.notes.length > 0 && html`<div class="xs" style="margin-top:6px;color:var(--rew)">审计提到 ${f.notes.length} 处</div>`}</div></div>`)}</div>
    ${big != null && g[big] && html`<${Drawer} wide title=${g[big].name} sub=${`图组 ${v}`} onClose=${() => setBig(null)}
      right=${html`<button class="btn sm" disabled=${big === 0} onClick=${() => setBig(big - 1)}>←</button><button class="btn sm" disabled=${big === g.length - 1} onClick=${() => setBig(big + 1)}>→</button>`}>
      <img src=${raw(g[big].path)} style="width:100%;border:1px solid var(--line);border-radius:8px;background:#fff" />
      ${g[big].caption && html`<div class="dsec"><h4>图注</h4><div class="small ink2" style="line-height:1.8">${g[big].caption}</div></div>`}
      ${g[big].notes.length > 0 && html`<div class="dsec"><h4>审计意见中提到这张图</h4>${g[big].notes.map((n) => html`<div class="small mut" style="padding:4px 0;line-height:1.7">${n}</div>`)}</div>`}
    <//>`}
  <//>`;
}

// review items of the previous version side by side with this version's answers
function ReviewPairs({ project, version, openDoc }) {
  const { data } = useData('pairs', { project, version });
  const [open, setOpen] = useState(false);
  const r = data?.pairs;
  if (!r) return null;
  const done = r.pairs.filter((x) => x.answer).length;
  const SRC = { internal_review: '内部审稿', human_review: '人类审稿意见', venue_review: '刊会意见' };
  return html`<div class="pairs">
    <div class="row" style="margin-top:16px"><span class="small b">逐条意见与回复</span><span class="xs mut">${r.previous} 的审稿意见 → ${version} 的 response.md · ${done}/${r.pairs.length} 条有对应回复</span><span class="grow"></span>
      <button class="btn xs" onClick=${() => setOpen(!open)}>${open ? '收起' : '展开对照'}</button><button class="btn xs ghost" onClick=${() => openDoc(r.responsePath, `${version} 逐条回复`)}>原文</button></div>
    ${open && html`<div class="pair-list">${r.intro && html`<div class="small mut" style="padding:10px 0">${r.intro.split('\n').filter((l) => !l.startsWith('-')).join(' ').slice(0, 400)}</div>`}
      ${r.pairs.map((x) => html`<div class="pair">
        <div class="pair-q"><div class="row"><span class="tag mono">${x.id}</span><span class="xs faint">${SRC[x.source]}${x.where ? ` · ${x.where}` : ''}${x.by ? ` · ${x.by}` : ''}</span></div><div class="small" style="margin-top:6px;line-height:1.7;white-space:pre-wrap">${x.text}</div></div>
        <div class="pair-a">${x.answer ? html`<div class="xs faint">${x.answer.head}</div><div style="margin-top:4px"><${Md} src=${x.answer.body} /></div>` : html`<div class="xs" style="color:var(--wait)">回复中没有逐条对应的段落</div>`}</div></div>`)}
      ${r.extra.map((c) => html`<div class="pair"><div class="pair-q"><span class="xs faint">回复中的其他段落</span></div><div class="pair-a"><div class="xs faint">${c.head}</div><${Md} src=${c.body} /></div></div>`)}</div>`}
  </div>`;
}

// ---------------------------------------------------------------- queue
function QueueTab({ p, d, act, setForm, q }) {
  const [showDone, setShowDone] = useState(false);
  const all = d.queue.filter((x) => showDone || x.state !== 'done');
  const pg = paged(all, q, 30), list = pg.rows;
  return html`<${Frag}>
    <div class="row wrap" style="margin-bottom:14px;gap:10px"><span class="small mut grow" style="flex-basis:320px">projects/${p.id}/queue.jsonl · 只追加；pending → taken → done，同一 id 以最新一行为准</span>
      <label class="row small mut nowrap"><input type="checkbox" checked=${showDone} onChange=${(e) => setShowDone(e.target.checked)} />显示已完成</label>
      <button class="btn sm acc" onClick=${() => setForm({ kind: 'queue' })}>${I('plus', { s: 13 })}追加待办</button></div>
    <div class="card"><div class="list">${all.length === 0 && html`<${Empty}>没有未完成的交接<//>`}
      ${list.map((x) => html`<div>
        <span class=${'dot ' + tone(x.state)} style="margin-top:7px"></span>
        <div class="grow" style="min-width:0"><div class="row"><b class="small">${modName(x.to)}</b><span class="mono tiny mut ell">← ${x.short}</span>${x.legacy && html`<span class="tag" title="历史 write_paper 待办按新流程从 plan_paper 接入">旧流程</span>`}</div>
          <div class="m">${x.id} · ${x.history.map((h) => `${STATUS[h.state]?.[0] || h.state} ${when(h.t)}`).join(' → ')}</div></div>
        ${x.state !== 'done' && !x.legacy && html`<div class="row"><${BriefButton} module=${x.to} project=${p.id} target=${x.target} queueId=${x.id} cls="btn xs" label="启动" />
          <button class="btn xs" onClick=${() => act('queue.advance', { project: p.id, id: x.id })}>${x.state === 'pending' ? '领取' : '标记完成'}</button></div>`}
      </div>`)}</div></div>
    <${Pager} pg=${pg} />
  <//>`;
}
function QueueForm({ p, d, act, onClose }) {
  const [to, setTo] = useState('test_hypothesis');
  const [target, setTarget] = useState('');
  const nodes = [];
  const walk = (n) => { if (!n) return; nodes.push(n); n.children.forEach(walk); };
  walk(d.tree);
  return html`<${FormDrawer} title="追加待办" sub="研究队列" onClose=${onClose} submit="追加" note="向课题 queue.jsonl 追加一行 pending"
    onSubmit=${() => act('queue.add', { project: p.id, to, target })}>
    <${Field} label="接手模块"><select value=${to} onChange=${(e) => setTo(e.target.value)}>${['develop_idea', 'grow_tree', 'test_hypothesis', 'audit_tree', 'consolidate_forest', 'study_paper'].map((m) => html`<option value=${m}>${modName(m)} · ${m}</option>`)}</select><//>
    <${Field} label="目标" hint="本课题树中的假设，或 idea.md / consolidation.md"><select value=${target} onChange=${(e) => setTarget(e.target.value)}>
      <option value="">请选择</option><option value=${p.basisPath?.split('/').pop()}>${p.basisPath?.split('/').pop()}</option>
      ${nodes.map((n) => html`<option value=${n.id}>${n.short}</option>`)}</select><//>
  <//>`;
}

// ---------------------------------------------------------------- runs
function RunsTab({ d, q }) {
  const pg = paged(d.runs, q, 20);
  return html`<${Frag}>
    ${d.live.length > 0 && html`<${Card} title="正在运行" pad=${false} style="margin-bottom:16px"><div class="list">${d.live.map((r) => html`<div class="live-run"><span class="spin" style="margin-top:3px"></span>
      <div class="grow" style="min-width:0"><div class="t small">${modName(r.module)}</div><div class="m">${r.task || ''} · ${r.agents.join('、')} · 开始于 ${when(r.startedAt)}</div></div><${RunControl} r=${r} /></div>`)}</div><//>`}
    <div class="card"><div class="list">
      ${d.runs.length === 0 && d.live.length === 0 && html`<${Empty}>还没有运行记录<//>`}
      ${pg.rows.map((r) => html`<a href=${fileHref(r.path)}><span class="mono tiny faint run-at">${when(r.at)}</span>
        <div class="grow" style="min-width:0"><div class="t small">${modName(r.module)}</div><div class="m clamp2">${r.result || '—'}</div></div>
        <div class="tiny mut num" style="text-align:right;flex-shrink:0">${secs(r.secs)}<div class="faint">${big(r.tokens)} tok</div></div></a>`)}
    </div></div>
    <${Pager} pg=${pg} />
  <//>`;
}
