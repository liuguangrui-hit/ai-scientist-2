// Router + workbench shell.
import { html, render, useState, useEffect, useCallback, I, onToast, LINKED, onLink, Frag, STAGE, KIND, tone, LANG, setLang, onLang, act, L, Modal, SNAPSHOT, SNAPSHOT_AT } from './core.js';
import { SCREENS } from './screens/index.js';
import { Hero } from './hero.js';
import { Landing } from './landing.js';
import { startI18n } from './i18n.js';
import { CommandBox } from './screens/agents.js';

// ---------------------------------------------------------------- router
// Links are written from the site root ("/home"); a snapshot copy lives under a base
// path ("/ai-scientist-2/"), so its links and history entries carry that prefix.
const BASE = SNAPSHOT || '/';
const inBase = (p) => (BASE === '/' || p.startsWith(BASE) ? p : BASE + p.replace(/^\//, ''));
if (BASE !== '/') {
  const fix = (root) => root.querySelectorAll?.('a[href^="/"]').forEach((a) => { const h = a.getAttribute('href'); if (!h.startsWith(BASE) && !h.startsWith('//')) a.setAttribute('href', inBase(h)); });
  new MutationObserver((rows) => rows.forEach((r) => r.addedNodes.forEach((n) => { if (n.nodeType === 1) { if (n.matches?.('a[href^="/"]')) fix(n.parentNode); fix(n); } }))).observe(document.documentElement, { subtree: true, childList: true });
  new MutationObserver((rows) => rows.forEach((r) => { const a = r.target; const h = a.getAttribute('href'); if (h?.startsWith('/') && !h.startsWith(BASE) && !h.startsWith('//')) a.setAttribute('href', inBase(h)); })).observe(document.documentElement, { subtree: true, attributes: true, attributeFilter: ['href'] });
}
const subs = new Set();
export function go(to, replace = false) {
  const u = new URL(to, location.origin);
  u.pathname = inBase(u.pathname);
  if (u.pathname + u.search === location.pathname + location.search) return;
  history[replace ? 'replaceState' : 'pushState']({}, '', u);
  subs.forEach((f) => f());
  if (!u.hash) scrollTo(0, 0);
}
addEventListener('popstate', () => subs.forEach((f) => f()));
addEventListener('click', (e) => {
  const a = e.target.closest?.('a[href]');
  if (!a) return;
  const raw = a.getAttribute('href');
  if (raw[0] === '#') { e.preventDefault(); document.getElementById(decodeURIComponent(raw.slice(1)))?.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
  if (a.target === '_blank' || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
  const u = new URL(a.href);
  if (u.origin !== location.origin || u.pathname.startsWith('/api/')) return;
  e.preventDefault();
  go(u.pathname + u.search + u.hash);
});
function useRoute() {
  const [, bump] = useState(0);
  useEffect(() => { const f = () => bump((x) => x + 1); subs.add(f); return () => subs.delete(f); }, []);
  const p = (BASE !== '/' && location.pathname.startsWith(BASE) ? location.pathname.slice(BASE.length) : location.pathname).replace(/^\/|\/$/g, '');
  return { screen: p, q: Object.fromEntries(new URLSearchParams(location.search)) };
}
export const qs = (patch) => {
  const u = new URL(location.href);
  for (const [k, v] of Object.entries(patch)) v == null || v === '' ? u.searchParams.delete(k) : u.searchParams.set(k, v);
  return u.pathname + (u.search || '');
};

// ---------------------------------------------------------------- navigation
const NAV = [
  { k: 'home', icon: 'home', label: '概览' },
  { cap: '文献', id: 'lit' },
  { k: 'literature', icon: 'book', label: '月度调研', also: ['survey'] },
  { k: 'downloads', icon: 'down', label: '论文下载' },
  { cap: '学习', id: 'learn' },
  { k: 'litforest', icon: 'tree', label: '文献森林' },
  { k: 'playbook', icon: 'bulb', label: '经验榜' },
  { cap: '研究', id: 'research' },
  { k: 'ideas', icon: 'zap', label: '选题' },
  { k: 'board', icon: 'board', label: '待办看板' },
  { k: 'projects', icon: 'folder', label: '课题', projects: true },
  { cap: '森林', id: 'forest' },
  { k: 'panorama', icon: 'net', label: '静态假设森林' },
  { k: 'forest3d', icon: 'cube', label: '动态假设森林', also: ['forest2d'] },
  { k: 'forest', icon: 'fork', label: '假设与证据库' },
  { cap: '论文', id: 'paper' },
  { k: 'papers', icon: 'pen', label: '论文与投稿' },
  { k: 'deadlines', icon: 'calendar', label: '刊会日期' },
  { cap: '系统', id: 'sys' },
  { k: 'agents', icon: 'term', label: 'Agent 控制台' },
  { k: 'runs', icon: 'cpu', label: '运行与算力' },
  { k: 'usage', icon: 'chart', label: '用量' },
  { k: 'events', icon: 'clock', label: '事件流' },
  { k: 'system', icon: 'grid', label: '模块与角色' },
  { k: 'changes', icon: 'file', label: '写入记录' },
];
const TITLES = { file: '文件', project: '课题', forest2d: '动态假设森林 · 二维' };
for (const n of NAV) if (n.k) { TITLES[n.k] = n.label; for (const a of n.also || []) TITLES[a] = n.label; }

// Collapsed nav groups survive reloads; the group holding the current page always opens.
const NAV_KEY = 'ais.nav.closed';
const readClosed = () => { try { return new Set(JSON.parse(localStorage.getItem(NAV_KEY) || '[]')); } catch { return new Set(); } };
// projects worth a line in the sidebar: work in progress, by most recent activity
const ACTIVE = new Set(['developing', 'researching', 'writing', 'reviewing', 'decision', 'submitting', 'submitted', 'passed']);
export const activeProjects = (list) => list.filter((p) => ACTIVE.has(p.stage) && p.column !== 'deferred' && p.column !== 'abandoned' && p.column !== 'candidate')
  .sort((a, b) => String(b.last || '').localeCompare(String(a.last || '')));
const SIDE_MAX = 7;

function Side({ screen, q, shell, open, onClose }) {
  const [closed, setClosed] = useState(readClosed);
  const on = (n) => n.k === screen || n.also?.includes(screen);
  const open_ = Object.values(shell.inbox || {}).reduce((a, b) => a + b, 0);
  const src = shell.source || {};
  const all = shell.projects || [];
  const ideasWaiting = all.filter((p) => p.column === 'candidate').length;
  const active = activeProjects(all);
  const shown = active.slice(0, SIDE_MAX);
  const curP = screen === 'project' && all.find((p) => p.id === q.id);
  if (curP && !shown.some((p) => p.id === curP.id)) shown.push(curP);
  const toggle = (id) => setClosed((c) => { const n = new Set(c); n.has(id) ? n.delete(id) : n.add(id); try { localStorage.setItem(NAV_KEY, JSON.stringify([...n])); } catch {} return n; });
  // which group the current page sits in
  let group = null; const groupOf = {};
  for (const n of NAV) { if (n.cap) group = n.id; else groupOf[n.k] = group; for (const a of n.also || []) groupOf[a] = group; }
  groupOf.project = 'research';
  const here = groupOf[screen];
  let g = null;
  return html`<aside class=${'side' + (open ? ' open' : '')} onClick=${(e) => e.target.closest('a') && onClose()}>
    <a class="brand" href="/" title="首页"><span class="mark" style="color:#fff">${I('logo', { s: 16, w: 2 })}</span>
      <span><div class="t">AI Scientist 2</div><div class="s">研究工作台</div></span></a>
    <nav class="nav">
      ${NAV.map((n) => {
        if (n.cap) { g = n.id; const shut = closed.has(n.id) && here !== n.id;
          return html`<button class=${'cap' + (shut ? ' shut' : '')} onClick=${() => toggle(n.id)} aria-expanded=${!shut}>${n.cap}${I('chev', { s: 11 })}</button>`; }
        if (g && closed.has(g) && here !== g) return null;
        return html`<${Frag}>
        <a class=${on(n) ? 'on' : ''} href=${'/' + n.k}>${I(n.icon, { s: 16 })}<span>${n.label}</span>
          ${n.k === 'ideas' && ideasWaiting > 0 && html`<span class="n hot" title="候选 Idea">${ideasWaiting}</span>`}
          ${n.k === 'board' && open_ > 0 && html`<span class="n hot" title="未完成的研究交接">${open_}</span>`}
          ${n.k === 'projects' && html`<span class="n" title="全部课题">${all.length}</span>`}
          ${n.k === 'agents' && shell.sessions > 0 && html`<span class="n hot" title="进行中的会话">${shell.sessions}${L(' 进行中', '')}</span>`}
          ${n.k === 'runs' && shell.live > 0 && html`<span class="n hot" title="正在运行的模块">${shell.live}${L(' 运行中', '')}</span>`}
          ${n.k === 'papers' && shell.decisions > 0 && html`<span class="n hot" title="待人类审稿或判定">${shell.decisions}${L(' 待人类判定', '')}</span>`}
          ${n.k === 'changes' && src.changes > 0 && html`<span class="n">${src.changes}</span>`}</a>
        ${n.projects && html`<div class="side-projects">
          ${shown.map((p) => html`<a class=${'proj' + (screen === 'project' && q.id === p.id ? ' on' : '')} href=${'/project?id=' + p.id} title=${`${p.id} · ${KIND[p.kind]} · ${STAGE[p.stage]?.[0] || p.stage}`}>
            <span class=${'dot ' + tone(STAGE[p.stage] ? p.stage : '')}></span><span class="ell">${p.parent ? '↳ ' : ''}${p.title}</span>${p.kind === 'reproduction' && html`<span class="n">复现</span>`}</a>`)}
          <button class="proj more" onClick=${(e) => { e.stopPropagation(); openSwitcher(); }}>${I('search', { s: 12 })}<span class="ell">${active.length > shown.length ? `其余 ${all.length - shown.length} 个课题` : '查找课题'}</span><kbd>⌘P</kbd></button>
        </div>`}<//>`;
      })}
    </nav>
    <div class="foot">
      <details class="bind-wrap"><summary class="xs faint">角色 → 执行端</summary><${Bindings} bindings=${shell.bindings || {}} /></details>
      <${LiveDot} />
      <a class=${'mode' + (src.mode === 'live' ? ' live-w' : '')} href="/changes">${src.mode === 'live' ? '实写模式：操作直接写入仓库' : src.mode === 'off' ? '只读模式' : '沙盒模式：写入叠加在仓库之上，仓库本身不变'}</a>
    </div>
  </aside>`;
}

// ---------------------------------------------------------------- project switcher (⌘P)
let switcherSet = null;
export const openSwitcher = () => switcherSet?.(true);
const SW_GROUPS = [['active', '进行中'], ['candidate', '候选 Idea'], ['ended', '已完成'], ['paused', '暂缓与放弃']];
function swGroup(p) {
  if (p.column === 'candidate') return 'candidate';
  if (p.column === 'deferred' || p.column === 'abandoned' || p.stage === 'stopped') return 'paused';
  if (ACTIVE.has(p.stage)) return 'active';
  return 'ended';
}
function Switcher({ projects }) {
  const [open, setOpen] = useState(false);
  const [text, setText] = useState('');
  const [sel, setSel] = useState(0);
  switcherSet = setOpen;
  useEffect(() => { const k = (e) => { if (e.key === 'p' && (e.metaKey || e.ctrlKey)) { e.preventDefault(); setOpen(true); } }; addEventListener('keydown', k); return () => removeEventListener('keydown', k); }, []);
  useEffect(() => { if (open) { setText(''); setSel(0); } }, [open]);
  if (!open) return null;
  const t = text.trim().toLowerCase();
  const hits = projects.filter((p) => !t || `${p.id} ${p.title}`.toLowerCase().includes(t));
  const ordered = SW_GROUPS.flatMap(([k]) => hits.filter((p) => swGroup(p) === k).sort((a, b) => String(b.last || '').localeCompare(String(a.last || ''))));
  const goTo = (p) => { setOpen(false); go('/project?id=' + p.id); };
  const key = (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setSel((i) => Math.min(ordered.length - 1, i + 1)); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setSel((i) => Math.max(0, i - 1)); }
    else if (e.key === 'Enter' && ordered[sel]) goTo(ordered[sel]);
  };
  let i = -1;
  return html`<${Modal} title="查找课题" onClose=${() => setOpen(false)}>
    <div class="sw" style="min-width:min(560px,82vw)">
      <div class="search">${I('search', { s: 15 })}<input autoFocus type="search" placeholder="课题名或 ID" value=${text} onInput=${(e) => { setText(e.target.value); setSel(0); }} onKeyDown=${key} /></div>
      <div class="sw-list">${SW_GROUPS.map(([k, label]) => { const ls = ordered.filter((p) => swGroup(p) === k); return ls.length > 0 && html`<div class="sw-cap xs faint">${`${label} · ${ls.length}`}</div>
        ${ls.map((p) => { i++; const me = i; return html`<button class=${'sw-row' + (me === sel ? ' on' : '')} onMouseEnter=${() => setSel(me)} onClick=${() => goTo(p)}>
          <span class=${'dot ' + tone(STAGE[p.stage] ? p.stage : '')}></span><span class="grow ell small">${p.parent ? '↳ ' : ''}${p.title}</span>
          <span class="mono xs faint ell" style="max-width:40%">${p.id}</span></button>`; })}`; })}
        ${ordered.length === 0 && html`<div class="small faint" style="padding:12px">没有匹配的课题</div>`}</div>
      <div class="xs faint" style="margin-top:8px">↑↓ 选择 · Enter 打开 · Esc 关闭</div>
    </div>
  <//>`;
}

// role → agent, editable in place: agent_bindings.yaml is the only thing it rewrites
function Bindings({ bindings }) {
  const [edit, setEdit] = useState(null);
  const [val, setVal] = useState('');
  const save = async () => { if (val.trim() && val !== bindings[edit]) await act('binding.set', { role: edit, agent: val.trim() }); setEdit(null); };
  const agents = [...new Set(Object.values(bindings))];
  return html`<div class="bind">
    <div class="row"><span class="xs faint grow">角色 → 执行端</span><a class="xs" href="/system">说明</a></div>
    ${Object.entries(bindings).map(([r, a]) => edit === r ? html`<form class="row" onSubmit=${(e) => { e.preventDefault(); save(); }}>
        <span class="mono xs" style="width:68px">${r}</span><input class="bind-in" list="bind-agents" value=${val} onInput=${(e) => setVal(e.target.value)} onBlur=${save} autoFocus />
        <datalist id="bind-agents">${agents.map((x) => html`<option value=${x} />`)}</datalist></form>`
      : html`<button class="bind-row" title="点击改绑" onClick=${() => { setEdit(r); setVal(a); }}><span class="mono xs mut">${r}</span><span class="xs">${a}</span></button>`)}
  </div>`;
}

function LangSwitch() {
  const [l, setL] = useState(LANG);
  useEffect(() => onLang(setL), []);
  return html`<button class="btn ghost xs" onClick=${() => setLang(l === 'zh' ? 'en' : 'zh')} title="切换界面语言" data-no-i18n>${l === 'zh' ? 'EN' : '中文'}</button>`;
}

function LiveDot() {
  if (SNAPSHOT) return html`<span class="live off" title="静态演示版，数据为快照">${'演示快照 · ' + String(SNAPSHOT_AT || '').slice(0, 10)}</span>`;
  const [on, setOn] = useState(LINKED);
  useEffect(() => { setOn(LINKED); return onLink(setOn); }, []);
  return html`<span class=${'live' + (on ? '' : ' off')} title=${on ? '仓库文件变化会立即推送到页面' : '推送断开，暂时定时重读'}><i></i>${on ? '实时同步' : '重连中'}</span>`;
}

function Top({ screen, q, shell, onMenu }) {
  const proj = screen === 'project' && (shell.projects || []).find((p) => p.id === q.id);
  return html`<header class="topbar">
    <button class="btn ghost xs menub" onClick=${onMenu} aria-label="菜单" aria-expanded=${false}>${I('menu', { s: 18 })}</button>
    <div class="crumbs">
      ${screen === 'project' ? html`<a href="/projects">课题</a>${I('chev', { s: 12 })}<b class="ell">${proj?.title || q.id || ''}</b>`
        : screen === 'survey' ? html`<a href="/literature">月度调研</a>${I('chev', { s: 12 })}<b>论文浏览</b>`
        : html`<b>${TITLES[screen] || screen}</b>`}
    </div>
    <span class="grow"></span>
    ${shell.problems?.length > 0 && html`<span class="pill s-wait" title=${shell.problems.map((p) => p.file + '：' + p.msg).join('\n')}>${shell.problems.length} 条数据问题</span>`}
    <${CmdButton} />
    <a class="btn ghost xs" href="/about" title="系统介绍">${I('doc', { s: 14 })}<span class="hide-s">系统介绍</span></a>
    <a class="btn ghost xs" href="/" title="展示首页">${I('globe', { s: 14 })}<span class="hide-s">首页</span></a>
    <${LangSwitch} />
  </header>`;
}

// a natural-language instruction from anywhere in the workbench (⌘K)
function CmdButton() {
  const [open, setOpen] = useState(false);
  useEffect(() => { const k = (e) => { if (e.key === 'k' && (e.metaKey || e.ctrlKey)) { e.preventDefault(); setOpen(true); } }; addEventListener('keydown', k); return () => removeEventListener('keydown', k); }, []);
  return html`<${Frag}><button class="btn sm cmd-btn" onClick=${() => setOpen(true)} title="向执行端下达指令（⌘K）">${I('term', { s: 14 })}<span>指令</span><kbd>⌘K</kbd></button>
    ${open && html`<${CommandBox} onClose=${() => setOpen(false)} />`}<//>`;
}

function Toasts() {
  const [list, setList] = useState([]);
  useEffect(() => { onToast((x) => { setList((l) => [...l, x]); setTimeout(() => setList((l) => l.filter((y) => y.id !== x.id)), 5200); }); }, []);
  return html`<div class="toasts" role="status" aria-live="polite">${list.map((x) => html`<div key=${x.id} class=${'toast' + (x.bad ? ' bad' : '')}>${x.msg}</div>`)}</div>`;
}

const EMPTY = { inbox: {}, bindings: {}, source: {}, projects: [] };
function App() {
  const { screen, q } = useRoute();
  const [open, setOpen] = useState(false);
  const [shell, setShell] = useState(null);
  const onShell = useCallback((s) => { setShell(s); setSwitching(false); }, []);
  const [switching, setSwitching] = useState(false);
  useEffect(() => { setOpen(false); }, [screen]);
  const s = shell || EMPTY;
  useEffect(() => {
    const p = screen === 'project' && s.projects.find((x) => x.id === q.id);
    if (screen === '' || screen === 'about') return; // the public pages title themselves
    document.title = (p ? p.title : TITLES[screen] || screen) + ' · AI Scientist 2';
  }, [screen, q.id, s]);
  // a language switch remounts the page, so nothing rendered or cached in the old language survives
  // and the page stays dimmed until the first data in the new language has arrived, so it changes all at once
  const [lang, setLangState] = useState(LANG);
  useEffect(() => onLang((l) => { setLangState(l); setSwitching(true); }), []);
  useEffect(() => { if (!switching) return; const t = setTimeout(() => setSwitching(false), 6000); return () => clearTimeout(t); }, [switching]);
  // the public pages stand on their own, without the workbench chrome
  if (screen === '') return html`<${Frag} key=${lang}><${Hero} /><${Toasts} /><//>`;
  if (screen === 'about') return html`<${Frag} key=${lang}><${Landing} about /><${Toasts} /><//>`;
  const Screen = SCREENS[screen];
  return html`<${Frag}><div class=${'app' + (switching ? ' switching' : '')} key=${lang}>
    <${Side} screen=${screen} q=${q} shell=${s} open=${open} onClose=${() => setOpen(false)} />
    ${open && html`<button class="nav-backdrop" aria-label="关闭菜单" onClick=${() => setOpen(false)}></button>`}
    <div class="main">
      <${Top} screen=${screen} q=${q} shell=${s} onMenu=${() => setOpen((o) => !o)} />
      ${Screen ? html`<${Screen} q=${q} onShell=${onShell} />` : html`<div class="page"><div class="empty">页面不存在 · <a href="/home">回到概览</a></div></div>`}
    </div>
  </div><${Switcher} projects=${s.projects || []} /><${Toasts} /><//>`;
}

startI18n(document.getElementById('app'));
render(html`<${App} />`, document.getElementById('app'));
