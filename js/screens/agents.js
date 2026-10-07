// Agent console: start a module or a free-form instruction, follow what the
// agent does, talk to it, pause / resume / stop it. Runs recorded by
// module_usage (started outside the workbench) can be read here too.
// In this build every control action is simulated by the server's sandbox
// driver; reads (role files, module READMEs, real transcripts) are real.
import { html, useState, useEffect, useRef, I, Pill, Frag, Modal, Empty, modName, when, ago, act as rawAct, view, useData, Loading, ErrBox, Page, PH, Card, Md, toast } from './common.js';

const ST = {
  running: ['运行中', 'run'], paused: ['已暂停', 'wait'], idle: ['等待指令', 'pass'], stopped: ['已停止', 'fail'],
};
const ACCESS = { read: '只读', write: '可写（工作区）', full: '完全权限' };
export const navTo = (url) => { history.pushState({}, '', url); dispatchEvent(new PopStateEvent('popstate')); };
const SimBadge = () => html`<span class="sim-badge" title="控制操作在沙盒中模拟：没有启动或通知任何真实的执行端">沙盒模拟</span>`;

export function Agents({ q, onShell }) {
  const { data, err } = useData('agents', {}, { onShell });
  const [cmd, setCmd] = useState(false);
  if (err) return html`<${ErrBox} msg=${err} />`;
  if (!data) return html`<${Loading} />`;
  const a = data.agents;
  const sel = q.id ? { kind: 'sim', id: q.id } : q.path ? { kind: 'ext', path: q.path } : a.sessions[0] ? { kind: 'sim', id: a.sessions[0].id } : null;
  return html`<${Page} wide>
    <${PH} title="Agent 控制台" sub="启动模块或下达指令，跟踪执行端的每一步，随时暂停、继续或停止。"
      actions=${html`<${SimBadge} /><button class="btn acc" onClick=${() => setCmd(true)}>${I('send', { s: 14 })}新指令</button>`} />
    <div class="exec-row">${a.executors.map((x) => html`<div class="exec">
      <div class="row gap8"><b class="small">${x.name}</b><span class="grow"></span>
        <span class=${'xs ' + (x.found === false ? 'faint' : 'mut')}>${x.via === 'http' ? x.url : x.found ? '已安装' : x.found === false ? '未找到' : ''}</span></div>
      <div class="xs faint">${x.roles.join(' · ')}</div>
      <code class="xs mut ell" title=${x.start}>${x.start}</code>
    </div>`)}</div>
    <div class="console">
      <div class="con-list">
        <div class="con-cap">工作台会话 <span class="faint">${a.sessions.length}</span></div>
        ${a.sessions.length === 0 && html`<div class="xs faint" style="padding:6px 12px 12px">还没有会话。点“新指令”，或在任意模块、待办上点“启动”。</div>`}
        ${a.sessions.map((s) => html`<a class=${'con-item' + (sel?.id === s.id ? ' on' : '')} href=${'/agents?id=' + s.id}>
          <span class=${'dot s-' + ST[s.status][1]}></span>
          <div class="grow" style="min-width:0"><div class="small ell">${s.title}</div>
            <div class="xs faint ell">${s.agent}${s.module ? ' · ' + modName(s.module) : ''} · ${ago(s.createdAt)}</div></div></a>`)}
        <div class="con-cap" style="margin-top:8px">外部运行 <span class="faint" title="module_usage 登记的运行，含执行端会话记录">${a.external.length}</span></div>
        ${a.external.map((r) => html`<a class=${'con-item' + (sel?.path && sel.path === r.session ? ' on' : '') + (r.session ? '' : ' dim')} href=${r.session ? '/agents?path=' + encodeURIComponent(r.session) : undefined}
            title=${r.session ? '查看执行端会话（只读）' : '这次运行没有登记会话文件'}>
          <span class=${'dot ' + (r.status === 'running' ? 's-run' : '')}></span>
          <div class="grow" style="min-width:0"><div class="small ell">${modName(r.module)}${r.task ? ' · ' + r.task : ''}</div>
            <div class="xs faint ell">${r.agents.join('、') || '?'}${r.project ? ' · ' + r.project : ''} · ${ago(r.startedAt)}</div></div></a>`)}
      </div>
      <div class="con-main">${sel?.kind === 'sim' ? html`<${SimSession} id=${sel.id} key=${sel.id} />`
        : sel?.kind === 'ext' ? html`<${External} path=${sel.path} key=${sel.path} />`
        : html`<div class="con-empty">${I('chat', { s: 28 })}<div>选择左侧会话，或下达一条新指令</div></div>`}</div>
    </div>
    ${cmd && html`<${CommandBox} onClose=${() => setCmd(false)} />`}
  <//>`;
}

// ---------------------------------------------------------------- a workbench session
function SimSession({ id }) {
  const { data, err } = useData('session', { id }, { match: (p) => p === `(agent:${id})`, poll: 1500 });
  const [busy, setBusy] = useState(false);
  if (err) return html`<div class="con-empty">读取失败：${err}</div>`;
  if (!data) return html`<div class="con-empty"><span class="spin"></span></div>`;
  const s = data.session;
  if (!s) return html`<div class="con-empty">会话不存在（沙盒清空后会话也会清空）</div>`;
  const ctl = async (op) => { setBusy(true); try { await rawAct('ctl.session', { id, op }); } finally { setBusy(false); } };
  const live = s.status === 'running' || s.status === 'paused';
  return html`<${Frag}>
    <div class="con-head">
      <div class="grow" style="min-width:0"><div class="b ell">${s.title}</div>
        <div class="xs faint">${s.agent} · ${ACCESS[s.access] || s.access}${s.module ? ' · ' + modName(s.module) : ''}${s.project ? ' · ' + s.project : ''} · ${when(s.createdAt)}</div></div>
      <${Pill} s=${s.status} map=${ST} />
      ${s.status === 'running' && html`<button class="btn sm" disabled=${busy} onClick=${() => ctl('pause')}>${I('pause', { s: 13 })}暂停</button>`}
      ${s.status === 'paused' && html`<button class="btn sm" disabled=${busy} onClick=${() => ctl('resume')}>${I('play', { s: 13 })}继续</button>`}
      ${live && html`<button class="btn sm danger" disabled=${busy} onClick=${() => ctl('stop')}>${I('stop', { s: 13 })}停止</button>`}
    </div>
    <${Stream} events=${s.events} running=${s.status === 'running'} />
    <${Composer} disabled=${live} hint=${live ? '会话运行中；等它结束或先停止' : `继续对 ${s.agent} 说…`} onSend=${(t) => rawAct('ctl.send', { id, prompt: t })} />
  <//>`;
}

// ---------------------------------------------------------------- a run started elsewhere (read-only)
function External({ path }) {
  const [d, setD] = useState(null);
  const load = async () => { try { setD(await view('transcript', { path })); } catch (e) { setD({ error: e.message }); } };
  useEffect(() => { load(); const t = setInterval(() => !document.hidden && load(), 8000); return () => clearInterval(t); }, [path]);
  if (!d) return html`<div class="con-empty"><span class="spin"></span></div>`;
  if (d.error) return html`<div class="con-empty">${d.error}</div>`;
  const adopt = async () => { const r = await rawAct('ctl.adopt', { path }); if (r.ok) navTo('/agents?id=' + r.id); };
  return html`<${Frag}>
    <div class="con-head">
      <div class="grow" style="min-width:0"><div class="b ell">${modName(d.run.module)}${d.run.task ? ' · ' + d.run.task : ''}</div>
        <div class="xs faint ell">${d.agent} · ${d.run.role || ''}${d.run.project ? ' · ' + d.run.project : ''} · 开始于 ${when(d.run.startedAt)} · 会话最后更新 ${ago(new Date(d.mtime).toISOString())}</div></div>
      <span class="tag" title=${path}>只读 · 真实记录</span>
      <button class="btn sm" onClick=${adopt} title="把这个会话接到工作台继续对话（沙盒模拟）">接管</button>
    </div>
    ${d.total > d.events.length && html`<div class="xs faint" style="padding:8px 20px 0">只显示最近 ${d.events.length} 条（共 ${d.total} 条）</div>`}
    <${Stream} events=${d.events} />
    <div class="con-foot xs faint">这是 module_usage 登记的执行端会话，内容取自会话文件；在这里只读。接管后在工作台会话里继续。</div>
  <//>`;
}

// ---------------------------------------------------------------- the event stream
function Stream({ events, running }) {
  const box = useRef(null);
  const stick = useRef(true);
  useEffect(() => { const el = box.current; if (el && stick.current) el.scrollTop = el.scrollHeight; }, [events.length]);
  const onScroll = (e) => { const el = e.currentTarget; stick.current = el.scrollHeight - el.scrollTop - el.clientHeight < 60; };
  // pair each tool call with the result that follows it
  const items = [];
  for (const e of events) {
    if (e.kind === 'tool_result' && items.at(-1)?.kind === 'tool' && items.at(-1).output == null) items.at(-1).output = e.output, items.at(-1).error = e.error;
    else items.push({ ...e });
  }
  return html`<div class="con-stream" ref=${box} onScroll=${onScroll}>
    ${items.map((e, i) => html`<${Ev} e=${e} key=${i} />`)}
    ${running && html`<div class="ev-typing"><i></i><i></i><i></i></div>`}
  </div>`;
}
function Ev({ e }) {
  const [open, setOpen] = useState(false);
  if (e.kind === 'user') return html`<div class="ev-user"><div class="ev-bubble">${e.text.length > 600 && !open
    ? html`<pre>${e.text.slice(0, 600)}…</pre><button class="btn ghost xs" onClick=${() => setOpen(true)}>展开全部</button>` : html`<pre>${e.text}</pre>`}</div></div>`;
  if (e.kind === 'status') return html`<div class="ev-status">${e.text}</div>`;
  if (e.kind === 'thinking') return html`<button class="ev-think" onClick=${() => setOpen(!open)}>${I('chev', { s: 11 })}<span class=${open ? '' : 'ell'}>${e.text}</span></button>`;
  if (e.kind === 'tool') return html`<div class=${'ev-tool' + (e.error ? ' bad' : '')}>
    <button class="ev-tool-h" onClick=${() => setOpen(!open)}><span class="ev-tname">${e.tool}</span><code class="ell">${String(e.input || '').split('\n')[0]}</code>${I('chev', { s: 12 })}</button>
    ${open && html`<div class="ev-tool-b"><pre>${e.input}</pre>${e.output != null && html`<pre class="out">${e.output}</pre>`}</div>`}</div>`;
  if (e.kind === 'result') return html`<div class="ev-result">${I('check', { s: 14 })}<span>${e.text}</span></div>`;
  return html`<div class="ev-text"><${Md} src=${e.text} /></div>`;
}

function Composer({ onSend, disabled, hint }) {
  const [t, setT] = useState('');
  const [busy, setBusy] = useState(false);
  const send = async () => { if (!t.trim()) return; setBusy(true); try { const r = await onSend(t.trim()); if (r?.ok) setT(''); } finally { setBusy(false); } };
  return html`<div class="con-compose">
    <textarea rows="2" value=${t} placeholder=${hint} disabled=${disabled} onInput=${(e) => setT(e.target.value)}
      onKeyDown=${(e) => { if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) send(); }}></textarea>
    <button class="btn acc" disabled=${disabled || busy || !t.trim()} onClick=${send} title="⌘↩ 发送">${I('send', { s: 14 })}</button>
  </div>`;
}

// ---------------------------------------------------------------- a free-form instruction
export function CommandBox({ onClose, agents }) {
  const [list, setList] = useState(agents || null);
  const [agent, setAgent] = useState('');
  const [access, setAccess] = useState('write');
  const [text, setText] = useState('');
  const [busy, setBusy] = useState(false);
  useEffect(() => { if (!list) view('agents').then((d) => { const n = d.agents.executors.map((x) => x.name); setList(n); }).catch(() => setList([])); }, []);
  useEffect(() => { if (list && !agent) setAgent(list[0] || ''); }, [list]);
  const go = async () => {
    setBusy(true);
    try { const r = await rawAct('ctl.start', { agent, access, prompt: text }); if (r.ok) { onClose(); navTo('/agents?id=' + r.id); } } finally { setBusy(false); }
  };
  return html`<${Modal} title="下达指令" onClose=${onClose}
    foot=${html`<span class="xs faint grow">启动为沙盒模拟，不会真正调用执行端</span><button class="btn" onClick=${onClose}>取消</button>
      <button class="btn acc" disabled=${busy || !text.trim() || !agent} onClick=${go}>${I('play', { s: 13 })}启动</button>`}>
    <div class="col gap12" style="min-width:min(520px,80vw)">
      <div class="row gap8">
        <select value=${agent} onChange=${(e) => setAgent(e.target.value)} style="flex:1">${(list || []).map((x) => html`<option value=${x}>${x}</option>`)}</select>
        <select value=${access} onChange=${(e) => setAccess(e.target.value)} style="flex:1">${Object.entries(ACCESS).map(([k, v]) => html`<option value=${k}>${v}</option>`)}</select>
      </div>
      <textarea rows="7" autoFocus placeholder="用自然语言说明要做什么，例如：检查 IDEA-2026-08-001 的待办，把能领取的实验排进队列。" value=${text} onInput=${(e) => setText(e.target.value)}
        onKeyDown=${(e) => { if (e.key === 'Enter' && (e.metaKey || e.ctrlKey) && text.trim()) go(); }}></textarea>
    </div>
  <//>`;
}

// ---------------------------------------------------------------- run controls (experiments and other module runs)
export function RunControl({ r }) {
  const [confirm, setConfirm] = useState(null);
  const [busy, setBusy] = useState(false);
  const st = r.sim?.state || 'running';
  const run = async (op) => { setBusy(true); try { await rawAct('ctl.run', { id: r.id, op }); } finally { setBusy(false); setConfirm(null); } };
  if (st === 'stopped') return html`<span class="pill s-fail plain">已中止·模拟</span>`;
  return html`<span class="row gap4">
    ${st === 'paused' && html`<span class="pill s-wait plain">已暂停·模拟</span>`}
    ${r.session && html`<a class="btn xs" href=${'/agents?path=' + encodeURIComponent(r.session)}>会话</a>`}
    ${st === 'paused' ? html`<button class="btn xs" disabled=${busy} onClick=${() => run('resume')}>继续</button>` : html`<button class="btn xs" disabled=${busy} onClick=${() => setConfirm('pause')}>暂停</button>`}
    <button class="btn xs danger" disabled=${busy} onClick=${() => setConfirm('stop')}>中止</button>
    ${confirm && html`<${Modal} title=${confirm === 'pause' ? '暂停本次运行？' : '中止本次运行？'} onClose=${() => setConfirm(null)}
      foot=${html`<button class="btn" onClick=${() => setConfirm(null)}>取消</button><button class=${'btn ' + (confirm === 'stop' ? 'danger' : 'acc')} disabled=${busy} onClick=${() => run(confirm)}>${confirm === 'pause' ? '暂停' : '中止'}</button>`}>
      <div class="small" style="line-height:1.7">${modName(r.module)}${r.task ? ' · ' + r.task : ''}<br />${confirm === 'pause'
        ? '暂停执行端会话；若有实验进程在服务器上运行，一并暂停（进程仍占显存）。'
        : '停止执行端会话并终止它启动的实验进程；module_usage 记为中止。未保存的进度会丢失。'}</div>
      <div class="sim-note">沙盒模拟：只在工作台里记录这次操作，执行端和服务器都不会收到信号。</div>
    <//>`}
  </span>`;
}
