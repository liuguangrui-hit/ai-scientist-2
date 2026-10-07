// Runs and compute: the GPU servers in tools/servers.md, the module-run timeline,
// and the list of module_usage reports.
import { html, useState, useEffect, Frag, I, Pill, modName, when, ago, day, secs, big, fileHref, LANE, act, useScreen, useData, Loading, ErrBox, Page, PH, SH, Card, Empty, Modal, paged, Pager, byMonth, MonthBar } from './common.js';
import { qs } from '../app.js';
import { RunControl } from './agents.js';

const LANE_OF = { conduct_survey: 'literature', audit_survey: 'literature', analyze_trends: 'literature', audit_trends: 'literature', download_papers: 'literature', study_paper: 'literature', score_idea: 'research', track_deadlines: 'publishing', develop_idea: 'research', grow_tree: 'research', test_hypothesis: 'research', audit_tree: 'research', consolidate_forest: 'research', reproduce_paper: 'research', plan_paper: 'writing', prepare_figures: 'writing', write_paper: 'writing', audit_paper: 'writing', review_paper: 'publishing', revise_paper: 'publishing', submit_paper: 'publishing' };
// the validated lane colours shared with the usage page (css --s1…--s4)
const LANE_COLOR = { literature: '#2a78d6', learning: '#9b5de5', research: '#eb6834', writing: '#1baf7a', publishing: '#eda100', maintenance: '#7f8ea3', other: '#B4B2AA' };

export function Runs({ q, onShell }) {
  const { data, err } = useScreen('runs', { module: q.module, project: q.project }, onShell);
  const tab = q.tab || 'gpu';
  if (err) return html`<${ErrBox} msg=${err} />`;
  if (!data) return html`<${Loading} />`;
  const r = data.runs;
  return html`<${Page}>
    <${PH} title="运行与算力" sub="GPU 服务器的实时占用、模块运行时间线与每次运行的用量报告" />
    <div class="tabs">${[['gpu', 'GPU 服务器'], ['timeline', '运行时间线'], ['list', '运行记录']].map(([k, l]) => html`<a class=${tab === k ? 'on' : ''} href=${qs({ tab: k === 'gpu' ? null : k })}>${l}${k === 'list' ? html`<span class="n">${r.total}</span>` : ''}</a>`)}</div>
    ${tab === 'gpu' && html`<${Gpu} live=${r.live} />`}
    ${tab === 'timeline' && html`<${Timeline} bars=${r.timeline} />`}
    ${tab === 'list' && html`<${RunList} r=${r} q=${q} />`}
  <//>`;
}

// ---------------------------------------------------------------- GPU servers
function Gpu({ live }) {
  const [force, setForce] = useState(0);
  const [span, setSpan] = useState('24h');
  const { data } = useData('gpu', { refresh: force ? '1' : '', n: force, span }, { match: (p) => p === '(gpu)', poll: 60000 });
  const servers = data?.servers;
  if (!servers) return html`<div class="card pad"><div class="row small mut"><span class="spin"></span>正在通过 SSH 读取服务器状态…</div></div>`;
  if (!servers.length) return html`<div class="card"><${Empty}>tools/servers.md 中没有登记 GPU 服务器<//></div>`;
  return html`<${Frag}>
    <div class="note" style="margin-bottom:16px">${'经 SSH 读取 nvidia-smi：有人查看本页时每 5 分钟一次，否则每 10 分钟一次（连接超时 15 秒，只读、不传文件），占用记录保留 30 天；手动刷新至少间隔 1 分钟。'}${live.length ? ' ' + `当前有 ${live.length} 个模块在运行。` : ''}</div>
    ${data.occupancy && html`<${Occupancy} o=${data.occupancy} span=${span} setSpan=${setSpan} />`}
    ${servers.map((s) => html`<${Server} s=${s} onRefresh=${() => setForce(Date.now())} />`)}
  <//>`;
}
function Server({ s, onRefresh }) {
  const me = s.me || null;
  const busyGpus = (s.gpus || []).filter((g) => g.procs.length).length;
  return html`<div class="card" style="margin-bottom:18px">
    <div class="hd"><div style="min-width:0"><h3>${s.name}</h3><div class="xs faint mono">${s.host} · ${s.spec}</div></div><span class="grow"></span>
      ${s.ok === false ? html`<span class="pill s-fail" title=${s.error}>无法连接</span>` : s.ok ? html`<span class="pill s-pass">${busyGpus}/${s.gpus.length} 张卡有进程</span>` : null}
      <span class="xs faint">${s.busy ? '读取中…' : s.at ? `${ago(s.at)}更新` : '尚未读取'}</span>
      <button class="btn xs" disabled=${s.busy} onClick=${onRefresh}>刷新</button></div>
    ${s.ok === false && html`<div class="bd"><div class="note wait">${s.error}。不会立即重试；若持续失败，请检查 Tailscale 连接（tailscale status）。</div></div>`}
    ${s.ok && html`<div class="bd">
      <div class="row wrap tiny mut" style="gap:18px;margin-bottom:14px">
        ${s.load && html`<span>负载 <b class="num ink2">${s.load.join(' / ')}</b>${s.cpus ? ` · ${s.cpus} 核` : ''}</span>`}
        ${s.mem && html`<span>内存 <b class="num ink2">${s.mem.used}/${s.mem.total} GB</b></span>`}
        ${s.disk && html`<span>${s.dir} <b class="num ink2" style=${{ color: parseInt(s.disk.pct) >= 95 ? 'var(--fail)' : '' }}>${s.disk.used}/${s.disk.size}（${s.disk.pct}）</b> · 剩余 ${s.disk.avail}</span>`}
      </div>
      <div class="col" style="gap:12px">${s.gpus.map((g) => html`<${GpuRow} g=${g} host=${s.host} hist=${s.history.map((h) => ({ t: h.t, u: h.gpus.find((x) => x[0] === g.index)?.[1] }))} me=${me} />`)}</div>
    </div>`}
  </div>`;
}
const pctColor = (p) => (p >= 90 ? 'var(--fail)' : p >= 60 ? 'var(--wait)' : 'var(--pass)');
function GpuRow({ g, hist, me, host }) {
  const memPct = g.total ? (g.used / g.total) * 100 : 0;
  return html`<div class="gpu">
    <div class="gpu-head">
      <span class="gpu-id">GPU${g.index}</span>
      <div style="min-width:0"><div class="small b ell">${g.name.replace('NVIDIA ', '')}</div><div class="xs faint">${g.temp != null ? `${g.temp}°C` : ''}${g.power != null ? ` · ${Math.round(g.power)}/${Math.round(g.limit)} W` : ''}</div></div>
      <div class="gauge"><div class="xs faint">利用率</div><div class="bar"><i style=${{ width: (g.util || 0) + '%', background: pctColor(g.util || 0) }}></i></div><div class="num small">${g.util ?? '—'}%</div></div>
      <div class="gauge"><div class="xs faint">显存</div><div class="bar"><i style=${{ width: memPct + '%', background: pctColor(memPct) }}></i></div><div class="num small">${(g.used / 1024).toFixed(1)}/${(g.total / 1024).toFixed(0)} GB</div></div>
      <${Spark} pts=${hist} />
    </div>
    ${g.procs.length === 0 ? html`<div class="xs faint gpu-free">空闲：没有计算进程</div>` : html`<div class="gpu-procs">${g.procs.map((p) => { const st = procState(p); return html`<div class=${'gpu-proc' + (me && p.user === me ? ' mine' : '') + (st === 'stopped' ? ' gone' : '')}>
      <span class="mono xs b">${p.user || '?'}</span><span class="mono xs faint">${p.pid}</span><span class="xs">${st === 'paused' ? html`<span class="pill s-wait plain">已暂停${p.sim ? '·模拟' : ''}</span>` : st === 'stopped' ? html`<span class="pill s-fail plain">已终止·模拟</span>` : secs(p.secs)}</span><span class="num xs">${(p.mem / 1024).toFixed(1)} GB</span>
      <code class="xs ell" title=${p.cmd}>${p.cmd || ''}</code>
      ${me && p.user === me ? html`<${ProcControl} host=${host} p=${p} st=${st} />` : html`<span></span>`}</div>`; })}</div>`}
  </div>`;
}
// what the process looks like: the real state, with any sandbox-simulated control on top
const procState = (p) => p.sim?.state || (p.paused ? 'paused' : 'running');
// pause / resume / stop your own experiment process. In this build the action is
// simulated in the sandbox (no signal reaches the server); a live control driver
// would send SIGSTOP / SIGCONT / SIGTERM to the process group.
function ProcControl({ host, p, st }) {
  const [confirm, setConfirm] = useState(null);
  const [busy, setBusy] = useState(false);
  const run = async (op) => { setBusy(true); try { await act('ctl.proc', { host, pid: p.pid, op }); } finally { setBusy(false); setConfirm(null); } };
  if (st === 'stopped') return html`<span class="xs faint">沙盒中已终止</span>`;
  return html`<span class="row gap4 proc-ctl">
    ${st === 'paused' ? html`<button class="btn xs" disabled=${busy} onClick=${() => run('resume')}>继续</button>` : html`<button class="btn xs" disabled=${busy} onClick=${() => setConfirm('pause')}>暂停</button>`}
    <button class="btn xs danger" disabled=${busy} onClick=${() => setConfirm('stop')}>终止</button>
    ${confirm && html`<${Modal} title=${confirm === 'pause' ? `暂停进程 ${p.pid}？` : `终止进程 ${p.pid}？`} onClose=${() => setConfirm(null)}
      foot=${html`<button class="btn" onClick=${() => setConfirm(null)}>取消</button><button class=${'btn ' + (confirm === 'stop' ? 'danger' : 'acc')} disabled=${busy} onClick=${() => run(confirm)}>${confirm === 'pause' ? '暂停' : '终止'}</button>`}>
      <div class="small" style="line-height:1.7">${confirm === 'pause'
        ? '暂停该进程所在的进程组（SIGSTOP）。暂停期间仍占用显存，计算停止；之后可以点“继续”恢复。'
        : '终止该进程所在的进程组（SIGTERM），让程序自行退出。训练若没有保存检查点，进度会丢失。'}</div>
      <div class="sim-note">沙盒模拟：只在工作台里记录这次操作，不会向服务器发送信号。</div>
      <code class="xs mut" style="display:block;margin-top:10px;word-break:break-all">${p.cmd}</code>
    <//>`}
  </span>`;
}

// ---------------------------------------------------------------- occupancy lanes
// One lane per GPU, one bar per process. Your processes take a project colour when
// the command or working directory names a project (validated slots 1–4, then
// neutral); other users' processes are grey with a 45° texture and their name.
const OCC_SLOTS = ['var(--s1)', 'var(--s2)', 'var(--s3)', 'var(--s4)'];
function Occupancy({ o, span, setSpan }) {
  const [hover, setHover] = useState(null);
  const T = o.now - o.since;
  const pos = (t) => ((Math.max(t, o.since) - o.since) / T) * 100;
  const projects = [...new Set(o.segs.filter((x) => x.mine && x.project).map((x) => x.project))].sort();
  const colorOf = (x) => (!x.mine ? null : x.project ? OCC_SLOTS[projects.indexOf(x.project)] || 'var(--s0)' : 'var(--s1)');
  const hours = span === '7d' ? 24 : 4;
  const ticks = [];
  const first = new Date(o.since); first.setMinutes(0, 0, 0); first.setHours(Math.ceil(first.getHours() / hours) * hours);
  if (span === '7d') first.setHours(24, 0, 0, 0);
  for (let t = first.getTime(); t < o.now - T * 0.06; t += hours * 3600000) ticks.push(t);
  const label = (x) => (x.mine ? (x.project || '本人') : x.user) + ' · ' + shortCmd(x.cmd);
  const busy = (host, gpu) => o.segs.filter((x) => x.host === host && x.gpu === gpu);
  const mineHours = o.segs.filter((x) => x.mine).reduce((a, x) => a + (x.end - Math.max(x.start, o.since)), 0) / 3600000;
  return html`<${Card} title="GPU 占用" right=${html`<div class="seg"><button class=${span === '24h' ? 'on' : ''} onClick=${() => setSpan('24h')}>24 小时</button><button class=${span === '7d' ? 'on' : ''} onClick=${() => setSpan('7d')}>7 天</button></div>`} style="margin-bottom:20px">
    <div class="occ-legend">
      ${projects.map((p) => html`<span><i style=${{ background: colorOf({ mine: true, project: p }) }}></i>${p}</span>`)}
      ${o.segs.some((x) => x.mine && !x.project) && html`<span><i style=${{ background: 'var(--s1)' }}></i>本人（未对应课题）</span>`}
      <span><i class="occ-other"></i>其他用户</span>
      <span class="grow"></span><span class="xs faint">${`本人共占用 ${mineHours.toFixed(1)} 卡·小时`}</span>
    </div>
    <div class="occ" onMouseLeave=${() => setHover(null)}>
      ${o.servers.map((sv) => html`<div class="occ-server">
        <div class="occ-name small b">${sv.name}</div>
        ${sv.gpus.map((g) => html`<div class="occ-row">
          <span class="mono xs faint occ-g">GPU${g}</span>
          <div class="occ-track">
            ${busy(sv.host, g).map((x) => { const l = pos(x.start), w = Math.max(0.4, pos(x.end) - l), c = colorOf(x);
              return html`<div class=${'occ-bar' + (c ? '' : ' other') + (x.start < o.since ? ' clip' : '') + (x.live ? ' live' : '')} style=${{ left: l + '%', width: w + '%', background: c || undefined }}
                onMouseEnter=${(e) => setHover({ x, left: l + w / 2 })}><span>${label(x)}</span></div>`; })}
            ${busy(sv.host, g).length === 0 && html`<span class="occ-idle xs faint">空闲</span>`}
          </div></div>`)}
      </div>`)}
      <div class="occ-row occ-axis"><span></span><div class="occ-track">${ticks.map((t) => html`<span class="mono xs faint" style=${{ left: pos(t) + '%' }}>${span === '7d' ? new Date(t).toISOString().slice(5, 10) : String(new Date(t).getHours()).padStart(2, '0') + ':00'}</span>`)}<span class="mono xs faint" style="left:100%">现在</span></div></div>
      ${hover && html`<div class="occ-tip" style=${{ left: `calc(84px + (100% - 84px) * ${Math.min(0.78, Math.max(0, hover.left / 100 - 0.1))})` }}>
        <div class="small b">${hover.x.mine ? (hover.x.project || '本人进程') : hover.x.user} <span class="mono xs faint">pid ${hover.x.pid}</span></div>
        <div class="xs mut" style="margin-top:2px">${when(new Date(hover.x.start).toISOString())} → ${hover.x.live ? '运行中' : when(new Date(hover.x.end).toISOString())} · ${secs((hover.x.end - hover.x.start) / 1000)}</div>
        <div class="xs mut">显存峰值 ${(hover.x.mem / 1024).toFixed(1)} GB</div>
        <code class="xs" style="display:block;margin-top:4px;word-break:break-all">${hover.x.cmd}</code>
        ${hover.x.cwd && html`<div class="xs faint mono" style="word-break:break-all">${hover.x.cwd}</div>`}
      </div>`}
    </div>
  <//>`;
}
// "/mnt/…/python /mnt/…/scripts/train.py --x" → "train.py"
function shortCmd(cmd) {
  const parts = String(cmd || '').split(/\s+/);
  const script = parts.find((p) => /\.(py|sh|js)$/.test(p));
  return (script || parts[0] || '').split('/').pop().slice(0, 40);
}

// utilisation over the last 24 hours, one point per poll
function Spark({ pts }) {
  const W = 150, H = 34, t1 = Date.now();
  const p = pts.filter((x) => x.u != null && x.t >= t1 - 24 * 3600 * 1000);
  // the axis spans what has been read so far (up to 24 hours), so a short history is not squeezed into one edge
  const t0 = p.length ? Math.min(p[0].t, t1 - 3600 * 1000) : t1;
  if (p.length < 3) return html`<div class="spark xs faint">${'曲线随读取积累'}</div>`;
  const xy = p.map((x) => [((x.t - t0) / (t1 - t0)) * W, H - (x.u / 100) * (H - 4) - 2]);
  return html`<svg class="spark" width=${W} height=${H} viewBox=${`0 0 ${W} ${H}`}><title>${`近 ${Math.max(1, Math.round((t1 - t0) / 3600000))} 小时利用率`}</title>
    <path d=${'M' + xy.map((q) => q.join(' ')).join(' L')} fill="none" stroke="#3056D3" stroke-width="1.4" />
    <path d=${'M' + xy[0][0] + ' ' + H + ' L' + xy.map((q) => q.join(' ')).join(' L') + ' L' + xy.at(-1)[0] + ' ' + H + ' Z'} fill="#3056D3" opacity=".08" /></svg>`;
}

// ---------------------------------------------------------------- timeline
function Timeline({ bars }) {
  const [span, setSpan] = useState(7);
  const t1 = Date.now(), t0 = t1 - span * 86400000;
  const shown = bars.filter((b) => b.start + b.secs * 1000 > t0);
  const rows = [...new Set(shown.map((b) => b.project || '立项前'))];
  const x = (t) => Math.max(0, ((t - t0) / (t1 - t0)) * 100);
  const ticks = Array.from({ length: span <= 1 ? 7 : span + 1 }, (_, i) => t0 + (i * (t1 - t0)) / (span <= 1 ? 6 : span));
  return html`<${Frag}>
    <div class="row" style="margin-bottom:14px"><div class="seg">${[[1, '24 小时'], [7, '7 天'], [30, '30 天']].map(([d, l]) => html`<button class=${span === d ? 'on' : ''} onClick=${() => setSpan(d)}>${l}</button>`)}</div>
      <span class="grow"></span>${Object.entries(LANE_COLOR).filter(([k]) => k !== 'other').map(([k, c]) => html`<span class="row xs mut gap4"><span class="dot" style=${{ background: c }}></span>${LANE[k]}</span>`)}</div>
    <div class="card pad">
      ${rows.length === 0 ? html`<${Empty}>这段时间没有模块运行<//>` : html`
        <div class="tl2">${rows.map((row) => html`<div class="tl2-row"><div class="tl2-lab small ell" title=${row}>${row}</div><div class="tl2-track">
          ${shown.filter((b) => (b.project || '立项前') === row).map((b) => html`<a class=${'tl2-bar' + (b.live ? ' live' : '') + (b.ok === false ? ' bad' : '')} href=${b.path ? fileHref(b.path) : undefined}
            style=${{ left: x(b.start) + '%', width: Math.max(0.35, x(b.start + b.secs * 1000) - x(b.start)) + '%', background: LANE_COLOR[LANE_OF[b.module] || 'other'] }}
            title=${`${modName(b.module)} · ${when(new Date(b.start).toISOString())} · ${secs(b.secs)}${b.result ? '\n' + b.result : ''}`}></a>`)}</div></div>`)}
          <div class="tl2-row"><div class="tl2-lab"></div><div class="tl2-axis">${ticks.map((t) => html`<span style=${{ left: x(t) + '%' }}>${span <= 1 ? new Date(t).toTimeString().slice(0, 5) : day(new Date(t).toISOString()).slice(5)}</span>`)}</div></div>
        </div>`}
    </div>
  <//>`;
}

// ---------------------------------------------------------------- list
function RunList({ r, q }) {
  const per = byMonth(r.list, q, (x) => x.at);
  const pg = paged(per.rows, q, 40);
  const groups = [];
  for (const x of pg.rows) { const d = day(x.at); const g = groups.at(-1); if (g?.d === d) g.items.push(x); else groups.push({ d, items: [x] }); }
  return html`<${Frag}>
    ${r.live.length > 0 && html`<${Card} title="正在运行" style="margin-bottom:20px" pad=${false}><div class="list">${r.live.map((x) => html`<div>
      <span class="spin" style="margin-top:3px"></span><div class="grow"><div class="t">${modName(x.module)} <span class="mono tiny mut">${x.task || ''}</span></div>
      <div class="m">${x.project || '立项前'} · ${x.role} · ${x.agents.join('、')} · 开始于 ${when(x.startedAt)}</div></div><${RunControl} r=${x} /></div>`)}</div><//>`}
    <div class="row wrap" style="gap:6px;margin-bottom:14px">
      <a class=${'tag' + (!r.module ? ' acc' : '')} href=${qs({ module: null, p: null })}>全部 ${r.byModule.reduce((a, b) => a + b.n, 0)}</a>
      ${r.byModule.map((m) => html`<a class=${'tag' + (r.module === m.module ? ' acc' : '')} href=${qs({ module: r.module === m.module ? null : m.module, p: null })} title=${`${secs(m.secs)} · ${big(m.tokens)} token`}>${m.known ? modName(m.module) : m.module} ${m.n}</a>`)}
    </div>
    <${MonthBar} per=${per} />
    ${groups.map((g) => html`<div style="margin-bottom:18px"><div class="day-cap">${g.d}<span class="num">${g.items.length}</span></div>
      <div class="card"><div class="list">${g.items.map((x) => html`<a href=${fileHref(x.path)}>
        <span class="mono tiny faint" style="width:42px;padding-top:2px">${when(x.at).slice(6)}</span>
        <div class="grow" style="min-width:0"><div class="row"><span class="t small">${x.known ? modName(x.module) : x.module}</span>${x.project && html`<span class="tag mono">${x.project}</span>`}
          ${x.status && x.status !== '执行完成' && html`<span class="pill s-wait plain">${x.status}</span>`}</div>
          <div class="m clamp2">${x.result || '—'}</div></div>
        <div class="tiny mut" style="text-align:right;flex-shrink:0"><div class="num">${secs(x.secs)}</div><div class="num faint">${big(x.tokens)} tok</div></div></a>`)}</div></div></div>`)}
    <${Pager} pg=${pg} />
  <//>`;
}
