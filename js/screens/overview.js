// Overview, module runs, modules & roles, raw files, the write journal.
import { html, useState, I, Pill, STAGE, STATUS, KIND, MS, modName, when, ago, day, secs, big, raw, fileHref, ROLE, LANE, useScreen, Loading, ErrBox, Page, PH, SH, Card, Stat, Empty, Md, FileLink, BriefButton, FormDrawer, Field, Drawer, Modal, MiniSteps, projectSteps } from './common.js';
import { NextDeadlines } from './deadlines.js';
import { go, qs } from '../app.js';

// running modules, counted: "文献采集 ×16、假设检验 ×2"
const runningSummary = (live) => {
  const n = new Map();
  for (const r of live) n.set(r.module, (n.get(r.module) || 0) + 1);
  return [...n].map(([m, k]) => modName(m) + (k > 1 ? ` ×${k}` : '')).join('、') || '当前无运行';
};

// ---------------------------------------------------------------- overview
const ATT = { queue: '研究交接', paper: '写作审计', download: '论文下载', month: '月度调研', writing: '论文写作', decision: '待人类判定', manuscript: '审稿与投稿' };
export function Home({ onShell }) {
  const { data, err } = useScreen('home', {}, onShell);
  if (err) return html`<${ErrBox} msg=${err} />`;
  if (!data) return html`<${Loading} />`;
  const h = data.home, s = h.stats;
  const passed = h.projects.filter((p) => ['passed', 'writing', 'manuscript'].includes(p.stage)).length;
  return html`<${Page}>
    <${PH} title="研究概览" sub=${`${s.projects} 个课题 · ${s.months} 个月的文献 · 森林中 ${s.hyps} 个假设、${s.evidence} 条证据、${s.verdicts} 次判定`} />
    <div class="stats">
      <${Stat} k="课题" v=${s.projects} s=${`${passed} 个研究已通过 · ${s.active} 个进行中`} href="/projects" />
      <${Stat} k="待人类判定的论文" v=${s.decisions} s=${s.decisions ? '在 paper_decisions.md 登记，待人类审稿或判定' : '没有待人类判定的论文'} href="/papers" />
      <${Stat} k="未完成的研究交接" v=${s.open} s=${s.open ? '在各课题 queue.jsonl 中' : '队列已清空'} href="/projects" />
      <${Stat} k="正在运行的模块" v=${s.running} s=${runningSummary(h.live)} href="/runs" />
    </div>

    <div class="grid2">
      <div class="col" style="gap:14px">
        <${SH} title="进行中的课题" sub="已结束的课题见全部课题" right=${html`<a class="small" href="/projects">全部 ${h.projects.length} 个 →</a>`} />
        ${h.projects.filter((p) => !['stopped', 'concluded', 'accepted'].includes(p.stage)).map((p) => html`<${ProjectCard} p=${p} />`)}
        ${h.projects.length === 0 && html`<div class="card"><${Empty}>还没有课题。发展 Idea 模块从月度 spark 立项后会出现在这里。<//></div>`}
      </div>
      <div class="col gap16">
        <${Card} title="需要处理" right=${html`<span class="tiny faint">${h.attention.length} 项</span>`} pad=${false}>
          ${h.attention.length === 0 ? html`<${Empty}>没有等待中的事项<//>` : html`<div class="list">${h.attention.map((a) => html`
            <a href=${a.href}><span class=${'dot ' + (a.kind === 'decision' ? 's-fail' : a.kind === 'queue' ? 's-wait' : a.kind === 'paper' || a.kind === 'manuscript' ? 's-rew' : a.kind === 'writing' ? 's-pass' : 's-run')} style="margin-top:7px"></span>
              <div class="grow" style="min-width:0"><div class="t small ell">${a.kind === 'queue' ? html`${modName(a.module)} <span class="mono tiny mut">← ${a.text}</span>` : a.kind === 'decision' ? html`<b>待人类判定</b> ${a.text}` : a.kind === 'manuscript' ? html`${modName(a.module)} <span class="tiny mut">· ${a.text}</span>` : a.text}</div>
                <div class="m">${ATT[a.kind]}${a.project ? ` · ${a.project}` : ''}${a.state ? ` · ${STATUS[a.state]?.[0]}` : ''}</div></div></a>`)}</div>`}
        <//>
        <${NextDeadlines} d=${h.deadlines} />
        <${Card} title="最近动态">
          <div class="tl">${h.recent.map((r) => html`<div>
            <span class=${'dot ' + (r.kind === 'verdict' ? (r.verdict === 'pass' ? 's-pass' : 's-fail') : r.kind === 'evidence' ? 's-run' : r.ok === false ? 's-wait' : '')}></span>
            <div style="min-width:0"><div class="small clamp2">${r.kind === 'verdict' ? html`<b>判定${r.raw}</b> <span class="mono tiny">${r.text}</span>${r.confidence != null ? html` <span class="tiny mut">· 置信度 ${r.confidence}%</span>` : ''}`
              : r.kind === 'evidence' ? html`<b>新证据</b> <span class="mut">${r.text}</span>` : html`<b>${modName(r.module)}</b> <span class="mut">${r.text && r.text !== '—' ? r.text : html`<span class="faint">未写摘要</span>`}</span>`}</div>
              <div class="xs faint">${ago(r.t)}${r.project ? ` · ${r.project}` : ''}</div></div></div>`)}</div>
        <//>
      </div>
    </div>

  <//>`;
}

export function ProjectCard({ p }) {
  return html`<a class="card link pad pcard" href=${'/project?id=' + p.id}>
    <div class="top"><div class="grow" style="min-width:0"><h3>${p.title}</h3><div class="id">${p.id}${p.kind !== 'idea' ? ` · ${KIND[p.kind]}` : ''}${p.parent ? ` · 改 ${p.parent}` : ''}</div></div>
      <div class="col" style="gap:4px;align-items:flex-end"><${Pill} s=${p.stage} map=${STAGE} />${p.manuscript && html`<span class="tiny faint">全文 ${p.manuscript.v} · ${MS[p.manuscript.status]?.[0] || p.manuscript.status}</span>`}</div></div>
    ${p.status && html`<div class="line"><b>当前</b><span class="clamp2">${p.status}</span></div>`}
    ${p.finding && html`<div class="line"><b>结论</b><span class="clamp2">${p.finding}</span></div>`}
    ${p.next && html`<div class="line"><b>下一步</b><span class="clamp2">${p.next}</span></div>`}
    <div class="foot">
      <${MiniSteps} steps=${projectSteps(p)} />
      <span class="tiny mut">${p.nodes} 个假设${Object.entries(p.count).map(([k, n]) => ` · ${n} ${STATUS[k]?.[0] || k}`).join('')}</span>
      <span class="grow"></span>
      ${p.open > 0 && html`<span class="pill s-wait">${p.open} 条待办</span>`}
    </div>
  </a>`;
}

// ---------------------------------------------------------------- modules & roles
export function System({ q, onShell }) {
  const { data, act, err } = useScreen('system', {}, onShell);
  const [edit, setEdit] = useState(null);
  const [agent, setAgent] = useState('');
  if (err) return html`<${ErrBox} msg=${err} />`;
  if (!data) return html`<${Loading} />`;
  const s = data.system;
  const sel = s.modules.find((m) => m.id === q.m);
  const lanes = Object.keys(LANE).map((l) => ({ l, ms: s.modules.filter((m) => m.lane === l) })).filter((x) => x.ms.length);
  return html`<${Page}>
    <${PH} title="模块与角色" sub="角色定义职责，模块定义任务与产物，agent_bindings.yaml 记录当前执行端；模块只引用角色" />
    ${lanes.map(({ l, ms }) => html`<div style="margin-bottom:24px"><${SH} title=${LANE[l]} sub=${`${ms.length} 个模块`} />
      <div class="cards">${ms.map((m) => html`<a class="card link pad" href=${qs({ m: m.id })}>
        <div class="row"><b>${modName(m.id)}</b><span class="mono tiny faint">${m.id}</span><span class="grow"></span>${m.queued && html`<span class="tag">研究队列</span>`}</div>
        <div class="small mut clamp2" style="margin-top:6px">${m.intro}</div>
        <div class="row tiny" style="margin-top:10px"><span class="tag mono">${m.role}</span><span class="mut">→ ${m.agent || '未绑定'}</span></div></a>`)}</div></div>`)}
    <${SH} title="角色与当前执行端" sub="agent_bindings.yaml" />
    <div class="card"><div class="list">${s.roles.map((r) => html`<div>
      <div style="width:120px;flex-shrink:0"><a class="mono small b" href=${fileHref(r.path)}>${r.id}</a><div class="tiny faint">${ROLE[r.id] || ''}</div></div>
      <div class="grow small mut clamp2">${r.duty}</div>
      <span class="small nowrap">${r.agent || '—'}</span><button class="btn xs" onClick=${() => { setEdit(r.id); setAgent(r.agent || ''); }}>改绑</button></div>`)}</div></div>
    <div class="sp24"></div>
    <${SH} title="工作流与工具" />
    <div class="card"><div class="list">
      ${s.workflows.map((w) => html`<a href=${fileHref(w.path)}><span class="tag">workflow</span><span class="grow small">${w.title || w.id}</span></a>`)}
      ${s.tools.map((w) => html`<a href=${fileHref(w.path)}><span class="tag">tool</span><span class="grow small">${w.title || w.id}</span></a>`)}
    </div></div>
    ${sel && html`<${Drawer} title=${modName(sel.id)} sub=${`${sel.id} · ${LANE[sel.lane]}`} onClose=${() => go(qs({ m: null }))}
      right=${html`<${BriefButton} module=${sel.id} label="启动" />`}>
      <div class="small mut">${sel.intro}</div>
      <div class="dsec"><h4>主责</h4><div class="row"><span class="tag mono">${sel.role}</span><span class="small">→ ${sel.agent || '未绑定'}</span></div></div>
      ${['接手', '前置依赖', '输入', '要求', '判定', '输出', '交接'].filter((k) => sel.fields[k]).map((k) => html`<div class="dsec"><h4>${k}</h4><div class="small ink2" style="line-height:1.75">${sel.fields[k]}</div></div>`)}
      <div class="dsec"><h4>文件</h4><div class="row wrap gap4">${sel.files.filter((f) => !/\/\._|DS_Store/.test(f)).map((f) => html`<a class="tag mono" href=${fileHref(f)}>${f.replace(`modules/${sel.id}/`, '')}</a>`)}</div></div>
    <//>`}
    ${edit && html`<${FormDrawer} title=${`改绑 ${edit}`} onClose=${() => setEdit(null)} note="改写 agent_bindings.yaml" onSubmit=${() => act('binding.set', { role: edit, agent })}>
      <${Field} label="执行端名称" hint="登记实际商用执行端原名，如 Codex、Claude Code"><input type="text" value=${agent} onInput=${(e) => setAgent(e.target.value)} list="agents" /><//>
      <datalist id="agents">${[...new Set([...Object.values(s.bindings), ...s.agentsSeen])].map((a) => html`<option value=${a} />`)}</datalist>
    <//>`}
  <//>`;
}

// ---------------------------------------------------------------- files
export function FileView({ q, onShell }) {
  const { data, err } = useScreen('file', { path: q.path }, onShell, 20000, (p) => !q.path || p === q.path || p.startsWith(String(q.path).replace(/\/$/, '') + '/'));
  if (err) return html`<${ErrBox} msg=${err} />`;
  if (!data) return html`<${Loading} />`;
  const f = data.file;
  const crumbs = f.path.split('/').filter(Boolean);
  let body;
  if (f.error) body = html`<div class="card"><${Empty}>${f.error === 'forbidden' ? '此路径不开放' : '文件不存在'}<//></div>`;
  else if (f.dir) body = html`<div class="card"><div class="list">${f.entries.map((e) => html`<a href=${fileHref(e.path)}><span class="faint">${I(e.dir ? 'folder' : 'file', { s: 15 })}</span><span class="small grow">${e.name}</span></a>`)}</div></div>`;
  else if (f.binary) {
    const ext = f.path.split('.').pop().toLowerCase();
    body = ext === 'pdf' ? html`<iframe class="pdf" src=${raw(f.path)} title=${f.path}></iframe>` : /^(png|jpe?g|gif|svg)$/.test(ext) ? html`<div class="card pad" style="text-align:center"><img src=${raw(f.path)} style="max-width:100%" /></div>` : html`<div class="card"><${Empty}>二进制文件 · ${big(f.size)} 字节<//></div>`;
  } else if (/\.md$/i.test(f.path)) body = html`<div class="card" style="padding:28px 36px;max-width:920px"><${Md} src=${f.text} from=${f.path} /></div>`;
  else if (/\.jsonl$/i.test(f.path)) body = html`<div class="card"><div class="jsonl">${f.text.split('\n').filter(Boolean).slice(-400).map((l, i) => html`<div class="row"><span class="mono xs faint" style="width:30px;flex-shrink:0;text-align:right">${i + 1}</span><code>${l}</code></div>`)}</div></div>`;
  else body = html`<div class="card"><pre class="code">${/\.json$/i.test(f.path) ? pretty(f.text) : f.text}</pre></div>`;
  return html`<${Page}>
    <div class="row wrap tiny" style="gap:4px;margin-bottom:14px"><a href="/file?path=">AI-Scientist-2</a>${crumbs.map((c, i) => html`<span class="faint">/</span><a href=${fileHref(crumbs.slice(0, i + 1).join('/'))} class=${i === crumbs.length - 1 ? 'b' : ''}>${c}</a>`)}
      <span class="grow"></span>${!f.dir && !f.error && html`<a class="btn sm" href=${raw(f.path)} target="_blank">${I('ext', { s: 13 })}原文件</a>`}</div>
    ${body}
  <//>`;
}
const pretty = (t) => { try { return JSON.stringify(JSON.parse(t), null, 2); } catch { return t; } };

// ---------------------------------------------------------------- write journal
export function Changes({ onShell }) {
  const { data, act, err } = useScreen('changes', {}, onShell);
  const [confirm, setConfirm] = useState(false);
  if (err) return html`<${ErrBox} msg=${err} />`;
  if (!data) return html`<${Loading} />`;
  const c = data.changes, mode = c.source.mode;
  return html`<${Page}>
    <${PH} title="写入记录" sub=${`仓库：${c.source.root}`} actions=${mode === 'sandbox' && html`<button class="btn danger" disabled=${!c.journal.length} onClick=${() => setConfirm(true)}>清空沙盒</button>`} />
    <div class=${'note ' + (mode === 'live' ? 'wait' : 'acc')} style="margin-bottom:18px">
      ${mode === 'sandbox' ? '沙盒模式：工作台的写入保存在 data/sandbox/，读取时叠加在真实文件之上，AI-Scientist-2/ 不会被修改。以 AIS_WRITE=live 启动后，同样的操作会经 tools/forest 写入仓库。'
        : mode === 'live' ? '实写模式：以下每一条都已写入 AI-Scientist-2/。' : '只读模式：不接受任何写入。'}
    </div>
    ${c.journal.length === 0 ? html`<div class="card"><${Empty}>还没有写入。在课题的假设树里做一次判定、改写或写出证据试试。<//></div>` : html`<div class="card"><div class="list">${c.journal.map((j) => html`<div>
      <span class="mono tiny faint" style="width:84px;flex-shrink:0;padding-top:2px">${when(j.t)}</span>
      <div class="grow" style="min-width:0"><div class="row"><${FileLink} path=${j.file} /><span class=${'pill plain ' + (j.kind === 'append' ? 's-run' : 's-wait')}>${j.kind === 'append' ? '追加一行' : '整文件替换'}</span></div>
        <code class="xs mut" style="display:block;margin-top:4px;white-space:pre-wrap;word-break:break-all">${j.text}</code></div></div>`)}</div></div>`}
    ${confirm && html`<${Modal} title="清空沙盒？" onClose=${() => setConfirm(false)} foot=${html`<button class="btn" onClick=${() => setConfirm(false)}>取消</button><button class="btn danger" onClick=${async () => { await act('sandbox.reset'); setConfirm(false); }}>清空</button>`}>
      <p class="small" style="margin:0">将丢弃沙盒中的 ${c.journal.length} 次写入，所有页面回到仓库的真实状态。仓库本身不受影响。</p><//>`}
  <//>`;
}
