// Usage: every module_usage report (artifacts/usage/<YYYY-MM>/*.md) — tokens, time and runs by
// day, lane, module, project and agent. Rows come raw; filters re-aggregate here.
import { html, useState, useRef, useEffect, useMemo, I, Frag, modName, big, secs, when, fileHref, LANE, useScreen, Loading, ErrBox, Page, PH, Card, Empty } from './common.js';
import { go, qs } from '../app.js';

// lanes keep one colour everywhere (validated categorical slots 1–4; "other" is neutral)
export const LANE_VAR = { literature: 'var(--s1)', research: 'var(--s2)', writing: 'var(--s3)', publishing: 'var(--s4)', learning: '#9b5de5', maintenance: '#7f8ea3', other: 'var(--s0)' };
const LANES = ['literature', 'research', 'writing', 'publishing', 'other'];
const LANE_NAME = { ...LANE, other: '其他' };
const METRIC = {
  tokens: { label: 'Token', of: (r) => r.tokens || 0, fmt: (v) => big(Math.round(v)) },
  time: { label: '耗时', of: (r) => r.secs || 0, fmt: (v) => (v >= 3600 ? (v / 3600).toFixed(v >= 36000 ? 0 : 1) + ' 小时' : secs(v)) },
  runs: { label: '次数', of: () => 1, fmt: (v) => String(v) },
};
const DAY = 86400000;
const dayKey = (t) => String(t).slice(0, 10);
const ok = (r) => r.status === '执行完成';

export function Usage({ q, onShell }) {
  const { data, err } = useScreen('usage', {}, onShell);
  const metric = METRIC[q.metric] ? q.metric : 'tokens';
  const range = q.range || '30';
  const M = METRIC[metric];
  const all = data?.usage.rows || [];
  const last = all.length ? all.map((r) => dayKey(r.at)).sort().at(-1) : null;
  const rows = useMemo(() => all.filter((r) => {
    if (range !== 'all' && last && Date.parse(last) - Date.parse(dayKey(r.at)) >= Number(range) * DAY) return false;
    if (q.project && (r.project || '立项前') !== q.project) return false;
    if (q.agent && r.agent !== q.agent) return false;
    if (q.lane && r.lane !== q.lane) return false;
    return true;
  }), [all, range, q.project, q.agent, q.lane, last]);
  if (err) return html`<${ErrBox} msg=${err} />`;
  if (!data) return html`<${Loading} />`;
  const projects = [...new Set(all.map((r) => r.project || '立项前'))].sort();
  const agents = [...new Set(all.map((r) => r.agent).filter(Boolean))];
  const sum = (f, xs = rows) => xs.reduce((a, r) => a + (f(r) || 0), 0);
  const tok = sum((r) => r.tokens), time = sum((r) => r.secs), n = rows.length, good = rows.filter(ok).length;
  const input = sum((r) => r.input), cached = sum((r) => r.cached), output = sum((r) => r.output), sub = sum((r) => r.sub);
  const seg = (key, cur, opts) => html`<div class="seg">${opts.map(([k, l]) => html`<a class=${cur === k ? 'on' : ''} href=${qs({ [key]: k })}>${l}</a>`)}</div>`;
  return html`<${Page}>
    <${PH} title="用量" sub=${`每次模块运行由 module_usage 记录耗时、token 与调用；共 ${all.length} 份报告${data.usage.live ? `，另有 ${data.usage.live} 个正在运行` : ''}`}
      actions=${html`<a class="btn sm" href="/runs?tab=list">运行记录</a>`} />
    <div class="filters">
      ${seg('range', range, [['7', '7 天'], ['30', '30 天'], ['all', '全部']])}
      ${seg('metric', metric, [['tokens', 'Token'], ['time', '耗时'], ['runs', '次数']])}
      <span class="grow"></span>
      <select value=${q.project || ''} onChange=${(e) => go(qs({ project: e.target.value || null }))}><option value="">全部课题</option>${projects.map((p) => html`<option value=${p}>${p}</option>`)}</select>
      <select value=${q.agent || ''} onChange=${(e) => go(qs({ agent: e.target.value || null }))}><option value="">全部执行端</option>${agents.map((a) => html`<option value=${a}>${a}</option>`)}</select>
      ${q.lane && html`<a class="tag acc" href=${qs({ lane: null })}>${LANE_NAME[q.lane]} ✕</a>`}
    </div>
    ${n === 0 ? html`<div class="card"><${Empty}>这个范围内没有运行记录<//></div>` : html`<${Frag}>
    <div class="u-kpis">
      <div class="u-hero"><div class="k">Token 总量</div><div class="v">${big(tok)}</div>
        <div class="s">${`${n} 次运行 · 平均每次 ${big(Math.round(tok / Math.max(1, rows.filter((r) => r.tokens).length)))}`}</div></div>
      <div class="u-kpi"><div class="k">总耗时</div><div class="v">${METRIC.time.fmt(time)}</div><div class="s">${'中位数每次 ' + secs(median(rows.map((r) => r.secs).filter(Boolean)))}</div></div>
      <div class="u-kpi"><div class="k">成功率</div><div class="v">${Math.round((good / n) * 100)}%</div><div class="s">${n - good ? `${rows.filter((r) => r.status === '执行失败').length} 次失败 · ${rows.filter((r) => r.status === '已取消').length} 次取消` : '全部执行完成'}</div></div>
      <div class="u-kpi"><div class="k">缓存命中</div><div class="v">${input ? Math.round((cached / input) * 100) : 0}%</div><div class="s">输入中来自缓存的比例</div></div>
      <div class="u-kpi"><div class="k">Sub-agent</div><div class="v">${tok ? Math.round((sub / tok) * 100) : 0}%</div><div class="s">token 由 Sub-agent 消耗</div></div>
    </div>

    <${Card} title=${`每日${M.label}`} right=${html`<${Legend} keys=${LANES.filter((l) => rows.some((r) => r.lane === l))} />`}>
      <${DailyColumns} rows=${rows} M=${M} />
    <//>

    <div class="grid2" style="margin-top:20px">
      <${Card} title=${`按模块 · ${M.label}`} right=${html`<span class="xs faint">颜色为泳道，点击筛选泳道</span>`}>
        <${Bars} items=${group(rows, (r) => r.module, M).map((x) => ({ ...x, label: modName(x.key), sub: x.key, color: LANE_VAR[x.rows[0].lane], onClick: () => go(qs({ lane: x.rows[0].lane })) }))} M=${M} max=${14} />
      <//>
      <div class="col gap16">
        <${Card} title="Token 构成">
          <${Composition} parts=${[['缓存输入', cached, 'var(--s1)'], ['新输入', Math.max(0, input - cached), 'var(--s2)'], ['输出', output, 'var(--s3)']]} />
          <div class="xs faint" style="margin-top:10px;line-height:1.7">输入含缓存读写；不同执行端的计数来源不同（会话请求用量或会话计数差值），见各报告的“用量来源”。</div>
        <//>
        <${Card} title=${`按执行端 · ${M.label}`}>
          <${Bars} items=${group(rows, (r) => r.agent || '未记录', M).map((x) => ({ ...x, label: x.key, color: 'var(--s1)', onClick: x.key !== '未记录' ? () => go(qs({ agent: x.key })) : null }))} M=${M} />
        <//>
      </div>
    </div>

    <div class="grid2" style="margin-top:20px">
      <${Card} title=${`按课题 · ${M.label}`}>
        <${Bars} items=${group(rows, (r) => r.project || '立项前', M).map((x) => ({ ...x, label: x.key, color: 'var(--s1)', onClick: () => go(qs({ project: x.key })) }))} M=${M} max=${10} />
      <//>
      <${Card} title="运行节律" right=${html`<span class="xs faint">按星期与时段的运行次数</span>`}>
        <${Rhythm} rows=${rows} />
      <//>
    </div>

    <div class="grid2" style="margin-top:20px">
      <${Card} title="最耗 token 的运行" pad=${false}>
        <div class="list">${[...rows].filter((r) => r.tokens).sort((a, b) => b.tokens - a.tokens).slice(0, 8).map((r) => html`<a href=${fileHref(r.path)}>
          <span class="dot" style=${{ background: LANE_VAR[r.lane], marginTop: '7px' }}></span>
          <div class="grow" style="min-width:0"><div class="small"><b>${modName(r.module)}</b> <span class="faint">${r.project || '立项前'}</span></div><div class="xs mut ell">${r.result || '—'}</div></div>
          <div style="text-align:right;flex-shrink:0"><div class="num small b">${big(r.tokens)}</div><div class="xs faint">${secs(r.secs)} · ${when(r.at)}</div></div></a>`)}</div>
      <//>
      <${Card} title="实际调用">
        <${Calls} rows=${rows} />
      <//>
    </div>
    <//>`}
  <//>`;
}

// ---------------------------------------------------------------- helpers
function median(xs) { if (!xs.length) return null; const s = [...xs].sort((a, b) => a - b); return s[Math.floor(s.length / 2)]; }
function group(rows, key, M) {
  const m = new Map();
  for (const r of rows) { const k = key(r); if (!m.has(k)) m.set(k, []); m.get(k).push(r); }
  return [...m].map(([k, rs]) => ({ key: k, rows: rs, value: rs.reduce((a, r) => a + M.of(r), 0), n: rs.length, fail: rs.filter((r) => r.status === '执行失败').length,
    tokens: rs.reduce((a, r) => a + (r.tokens || 0), 0), secs: rs.reduce((a, r) => a + (r.secs || 0), 0) })).sort((a, b) => b.value - a.value);
}
function useWidth() {
  const ref = useRef(null);
  const [w, setW] = useState(0);
  useEffect(() => { const el = ref.current; if (!el) return; const ro = new ResizeObserver(() => requestAnimationFrame(() => setW(el.clientWidth))); ro.observe(el); setW(el.clientWidth); return () => ro.disconnect(); }, []);
  return [ref, w];
}
const nice = (v) => { if (v <= 0) return 1; const p = 10 ** Math.floor(Math.log10(v)); const f = v / p; return (f <= 1 ? 1 : f <= 2 ? 2 : f <= 5 ? 5 : 10) * p; };
const Legend = ({ keys }) => html`<div class="u-legend">${keys.map((k) => html`<span><i style=${{ background: LANE_VAR[k] }}></i>${LANE_NAME[k]}</span>`)}</div>`;

// ---------------------------------------------------------------- daily stacked columns
function DailyColumns({ rows, M }) {
  const [ref, W] = useWidth();
  const [hover, setHover] = useState(null);
  const [table, setTable] = useState(false);
  const days = useMemo(() => {
    const ks = rows.map((r) => dayKey(r.at)).sort();
    if (!ks.length) return [];
    const out = [];
    for (let t = Date.parse(ks[0]); t <= Date.parse(ks.at(-1)); t += DAY) {
      const k = new Date(t).toISOString().slice(0, 10);
      const rs = rows.filter((r) => dayKey(r.at) === k);
      out.push({ k, rs, by: Object.fromEntries(LANES.map((l) => [l, rs.filter((r) => r.lane === l).reduce((a, r) => a + M.of(r), 0)])), total: rs.reduce((a, r) => a + M.of(r), 0) });
    }
    return out;
  }, [rows, M]);
  const H = 220, PL = 52, PB = 24, PT = 8;
  const max = nice(Math.max(...days.map((d) => d.total), 1));
  const iw = Math.max(0, W - PL - 8), slot = days.length ? iw / days.length : 0, bw = Math.min(24, Math.max(3, slot * 0.62));
  const y = (v) => PT + (H - PT - PB) * (1 - v / max);
  const ticks = [0, max / 2, max];
  const every = Math.max(1, Math.ceil(days.length / Math.max(1, Math.floor(iw / 56))));
  const h = hover != null && days[hover];
  return html`<div class="u-chart" ref=${ref}>
    ${W > 0 && html`<svg width=${W} height=${H} role="img" aria-label=${`每日${M.label}，按泳道堆叠`} onMouseLeave=${() => setHover(null)}>
      ${ticks.map((t) => html`<g><line class="u-grid" x1=${PL} x2=${W - 8} y1=${y(t)} y2=${y(t)} /><text class="u-tick" x=${PL - 8} y=${y(t) + 4} text-anchor="end">${M.fmt(t)}</text></g>`)}
      ${days.map((d, i) => {
        let acc = 0;
        const x = PL + i * slot + (slot - bw) / 2;
        const segs = LANES.filter((l) => d.by[l] > 0);
        return html`<g class=${hover != null && hover !== i ? 'u-dim' : ''}>
          ${segs.map((l, j) => { const y0 = y(acc), y1 = y(acc + d.by[l]); acc += d.by[l]; const top = j === segs.length - 1; const hgt = Math.max(0, y0 - y1 - (j ? 2 : 0));
            return top ? html`<path d=${roundTop(x, y1, bw, hgt)} fill=${LANE_VAR[l]} />` : html`<rect x=${x} y=${y1 + (j ? 0 : 0)} width=${bw} height=${Math.max(0, y0 - y1 - 2)} fill=${LANE_VAR[l]} />`; })}
          <rect x=${PL + i * slot} y=${PT} width=${slot} height=${H - PT - PB} fill="transparent" onMouseEnter=${() => setHover(i)} />
          ${i % every === 0 && html`<text class="u-tick" x=${PL + i * slot + slot / 2} y=${H - 6} text-anchor="middle">${d.k.slice(5)}</text>`}
        </g>`;
      })}
      <line class="u-base" x1=${PL} x2=${W - 8} y1=${y(0)} y2=${y(0)} />
    </svg>`}
    ${h && html`<div class="u-tip" style=${{ left: Math.min(W - 190, Math.max(0, PL + hover * slot + slot / 2 - 90)) + 'px', top: '0px' }}>
      <div class="b small">${h.k} · ${M.fmt(h.total)}</div><div class="xs faint">${h.rs.length} 次运行</div>
      ${LANES.filter((l) => h.by[l] > 0).map((l) => html`<div class="u-tip-row"><i style=${{ background: LANE_VAR[l] }}></i><span class="grow">${LANE_NAME[l]}</span><b class="num">${M.fmt(h.by[l])}</b></div>`)}
    </div>`}
    <div class="row" style="justify-content:flex-end;margin-top:4px"><button class="btn ghost xs" onClick=${() => setTable(!table)}>${table ? '收起表格' : '表格'}</button></div>
    ${table && html`<div class="tscroll"><table class="u-table"><thead><tr><th>日期</th>${LANES.map((l) => html`<th>${LANE_NAME[l]}</th>`)}<th>合计</th></tr></thead>
      <tbody>${[...days].reverse().filter((d) => d.total).map((d) => html`<tr><td class="num">${d.k}</td>${LANES.map((l) => html`<td class="num">${d.by[l] ? M.fmt(d.by[l]) : ''}</td>`)}<td class="num b">${M.fmt(d.total)}</td></tr>`)}</tbody></table></div>`}
  </div>`;
}
// a column whose top corners are rounded (4px) and whose base stays square
function roundTop(x, y, w, h) {
  const r = Math.min(4, w / 2, h);
  return `M${x} ${y + h} V${y + r} Q${x} ${y} ${x + r} ${y} H${x + w - r} Q${x + w} ${y} ${x + w} ${y + r} V${y + h} Z`;
}

// ---------------------------------------------------------------- horizontal bars
function Bars({ items, M, max = 99 }) {
  const shown = items.slice(0, max), rest = items.slice(max);
  const list = rest.length ? [...shown, { key: '其他', label: `其他 ${rest.length} 项`, value: rest.reduce((a, x) => a + x.value, 0), n: rest.reduce((a, x) => a + x.n, 0), tokens: 0, secs: 0, fail: 0, color: 'var(--s0)' }] : shown;
  const top = Math.max(...list.map((x) => x.value), 1);
  return html`<div class="u-bars">${list.map((x) => html`<div class=${'u-bar' + (x.onClick ? ' click' : '')} onClick=${x.onClick} title=${`${x.label}\n${x.n} 次运行${x.fail ? ` · ${x.fail} 次失败` : ''}\nToken ${big(x.tokens)} · 耗时 ${METRIC.time.fmt(x.secs)}\n平均每次 ${M.fmt(x.value / Math.max(1, x.n))}`}>
    <div class="u-bar-l"><span class="small ell">${x.label}</span>${x.sub && x.sub !== x.label && html`<span class="mono xs faint ell">${x.sub}</span>`}</div>
    <div class="u-bar-t"><i style=${{ width: Math.max(0.8, (x.value / top) * 100) + '%', background: x.color }}></i></div>
    <div class="u-bar-v num small">${M.fmt(x.value)}<span class="xs faint"> · ${x.n}</span></div>
  </div>`)}</div>`;
}

// ---------------------------------------------------------------- part-to-whole in one bar
function Composition({ parts }) {
  const total = parts.reduce((a, p) => a + p[1], 0) || 1;
  return html`<div>
    <div class="u-comp">${parts.filter((p) => p[1] > 0).map((p) => html`<i style=${{ flexGrow: p[1], background: p[2] }} title=${`${p[0]} ${big(p[1])}`}></i>`)}</div>
    <div class="u-comp-legend">${parts.map((p) => html`<div><span class="row gap4"><i style=${{ background: p[2] }}></i><span class="small">${p[0]}</span></span><b class="num">${((p[1] / total) * 100).toFixed(p[1] / total < 0.01 ? 2 : 1)}%</b><span class="xs faint num">${big(p[1])}</span></div>`)}</div>
  </div>`;
}

// ---------------------------------------------------------------- weekday × hour heatmap (one hue, light → dark)
const RAMP = ['#cde2fb', '#9ec5f4', '#6da7ec', '#3987e5', '#256abf', '#184f95'];
const WD = ['一', '二', '三', '四', '五', '六', '日'];
function Rhythm({ rows }) {
  const [hover, setHover] = useState(null);
  const grid = Array.from({ length: 7 }, () => Array(24).fill(0));
  for (const r of rows) { const d = new Date(String(r.at).replace(' ', 'T')); if (!isNaN(d)) grid[(d.getDay() + 6) % 7][d.getHours()]++; }
  const max = Math.max(...grid.flat(), 1);
  const cell = (v) => (v ? RAMP[Math.min(RAMP.length - 1, Math.floor((v / max) * (RAMP.length - 0.01)))] : 'var(--u-empty)');
  return html`<div class="u-rhythm" onMouseLeave=${() => setHover(null)}>
    ${grid.map((row, d) => html`<div class="u-rh-row"><span class="xs faint">${'周' + WD[d]}</span>${row.map((v, h) => html`<i style=${{ background: cell(v) }} onMouseEnter=${() => setHover({ d, h, v })} title=${`周${WD[d]} ${h}:00–${h + 1}:00 · ${v} 次`}></i>`)}</div>`)}
    <div class="u-rh-row u-rh-axis"><span></span>${Array.from({ length: 24 }, (_, h) => html`<b class="xs faint">${h % 6 === 0 ? h : ''}</b>`)}</div>
    <div class="row xs faint" style="margin-top:10px;gap:8px">${hover ? `周${WD[hover.d]} ${hover.h}:00–${hover.h + 1}:00 · ${hover.v} 次运行` : '少'}
      ${!hover && html`<span class="u-ramp">${RAMP.map((c) => html`<i style=${{ background: c }}></i>`)}</span>`}${!hover && `多（最多 ${max} 次）`}</div>
  </div>`;
}

// ---------------------------------------------------------------- skills, tools, sub-agents
function Calls({ rows }) {
  const count = (key) => { const m = new Map(); for (const r of rows) for (const x of r[key]) if (x && x !== '—') m.set(x, (m.get(x) || 0) + 1); return [...m].sort((a, b) => b[1] - a[1]).slice(0, 8); };
  const block = (title, list) => html`<div class="u-calls"><div class="xs faint" style="margin-bottom:6px">${title}</div>
    ${list.length ? html`<div class="row wrap" style="gap:6px">${list.map(([k, v]) => html`<span class="tag"><span class="mono">${k}</span><b class="num" style="margin-left:6px">${v}</b></span>`)}</div>` : html`<div class="xs faint">无</div>`}</div>`;
  return html`<div class="col" style="gap:14px">${block('Skill', count('skills'))}${block('Tool', count('tools'))}${block('Workflow', count('workflows'))}${block('Sub-agent', count('subagents'))}</div>`;
}
