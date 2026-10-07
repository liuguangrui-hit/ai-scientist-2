// The hypothesis panorama: every hypothesis in every project tree on one
// zoomable, draggable map, plus the hypotheses shared between projects.
import { html, useState, useEffect, useRef, Frag, Pill, STATUS, KIND, tone, useScreen, Loading, ErrBox, Page, PH, SH, Card, Stat, Empty } from './common.js';
import { HypDrawer } from './project.js';
import { go, qs } from '../app.js';

const FILL = { pass: '#E7F6F0', fail: '#FDEEEC', revise: '#FEF4E6', judging: '#FEF4E6', testing: '#EEF2FE', rewriting: '#F2EEFD', open: '#F2F4F7' };
const STROKE = { pass: '#0E7C5A', fail: '#C0362C', revise: '#B25E09', judging: '#B25E09', testing: '#3056D3', rewriting: '#6D4ED8', open: '#98A2B3' };
const PALETTE = ['#3056D3', '#0E7C5A', '#A21CAF', '#B25E09', '#0891B2', '#BE123C', '#6D4ED8', '#475467'];

export function Panorama({ q, onShell }) {
  const { data, err } = useScreen('panorama', {}, onShell);
  const [color, setColor] = useState('status');
  const [hidden, setHidden] = useState({});
  const [labels, setLabels] = useState(false);
  if (err) return html`<${ErrBox} msg=${err} />`;
  if (!data) return html`<${Loading} />`;
  const d = data.panorama;
  const pc = Object.fromEntries(d.projects.map((p, i) => [p.id, PALETTE[i % PALETTE.length]]));
  const sel = q.h ? d.nodes.find((n) => n.id === q.h) : null;
  return html`<${Page} wide>
    <${PH} title="静态假设森林" sub="全部课题树中的假设画在一张图上：每个课题聚成一簇，共享假设位于引用它的课题之间；虚线连接同一假设的前后版本"
      actions=${html`<div class="seg"><button class=${color === 'status' ? 'on' : ''} onClick=${() => setColor('status')}>按状态着色</button><button class=${color === 'project' ? 'on' : ''} onClick=${() => setColor('project')}>按课题着色</button></div>
        <button class=${'btn sm' + (labels ? ' acc' : '')} onClick=${() => setLabels(!labels)}>节点标签</button><a class="btn sm" href="/forest3d">动态假设森林 →</a>`} />
    ${d.nodes.length === 0 ? html`<div class="card"><${Empty}>还没有课题树<//></div>` : html`<div class="pano">
      <${Graph} d=${d} color=${color} pc=${pc} hidden=${hidden} labels=${labels} sel=${q.h} onPick=${(id) => go(qs({ h: id }))} />
      <div class="col gap16">
        <div class="stats" style="grid-template-columns:repeat(2,minmax(0,1fr));margin:0">
          <${Stat} k="假设" v=${d.counts.hyps} /><${Stat} k="课题" v=${d.counts.projects} /><${Stat} k="边" v=${d.counts.edges} /><${Stat} k="共享" v=${d.counts.shared} />
        </div>
        <${Card} title=${color === 'status' ? '状态' : '课题'} right=${color === 'status' && html`<span class="xs faint">点击隐藏该类</span>`}>
          ${color === 'status' ? Object.entries(d.byStatus).sort((a, b) => b[1] - a[1]).map(([s, n]) => html`<div class="row click-row" style=${{ opacity: hidden[s] ? 0.4 : 1 }} onClick=${() => setHidden({ ...hidden, [s]: !hidden[s] })}>
              <span class="swatch" style=${{ background: FILL[s], borderColor: STROKE[s] }}></span><span class="small grow">${STATUS[s]?.[0] || s}</span><span class="num small">${n}</span></div>`)
            : d.projects.map((p) => html`<a class="row click-row" href=${'/project?id=' + p.id} style="color:inherit"><span class="swatch" style=${{ background: pc[p.id], borderColor: pc[p.id] }}></span><span class="small grow ell">${p.title}</span><span class="tag">${KIND[p.kind]}</span></a>`)}
          <div class="xs faint" style="margin-top:10px">方块为课题根假设 · 粗边框为共享假设 · 实线为树中的父子关系 · 虚线为 replaces 版本关系</div>
        <//>
      </div>
    </div>`}

    <div class="sp24"></div>
    <${SH} title="共享假设" sub="同一条假设被多个课题树引用：它在每个课题里的位置不同，一次判定的后果也不同" />
    ${d.shared.length === 0 ? html`<div class="card"><${Empty}>目前没有被多个课题共享的假设<//></div>` : d.shared.map((s) => html`<div class="card pad" style="margin-bottom:14px">
      <div class="row wrap"><span class="mono small b">${s.id}</span><span class="grow"></span><a class="small" href=${qs({ h: s.id })}>在静态假设森林中定位</a></div>
      <div class="small ink2" style="margin:6px 0 4px">${s.claim}</div>
      <${SharedMap} star=${s} pc=${pc} /></div>`)}
    ${sel && html`<${HypDrawer} project=${sel.ideas[0]} id=${sel.id} onClose=${() => go(qs({ h: null }))} />`}
  <//>`;
}

// ---------------------------------------------------------------- the graph (zoom, pan, drag)
function Graph({ d, color, pc, hidden, labels, sel, onPick }) {
  const wrap = useRef(null);
  const box = d.bounds;
  const K = Math.max(1, box.w / 900); // keep marks legible however large the layout is
  const [vb, setVb] = useState({ x: box.x, y: box.y, w: box.w });
  const [size, setSize] = useState({ w: 900, h: 640 });
  const [pos, setPos] = useState({});
  const drag = useRef(null);
  useEffect(() => {
    const f = () => { const w = wrap.current?.clientWidth || 900; setSize({ w, h: Math.max(460, Math.min(780, innerHeight - 220)) }); };
    const ro = new ResizeObserver(() => requestAnimationFrame(f)); ro.observe(wrap.current); f();
    return () => ro.disconnect();
  }, []);
  const fit = () => {
    const aspect = size.h / Math.max(1, size.w);
    const width = Math.max(box.w, box.h / aspect);
    setVb({ x: box.x - (width - box.w) / 2, y: box.y - (width * aspect - box.h) / 2, w: width });
  };
  useEffect(fit, [size.w, size.h, box.w, box.h]);
  const vh = vb.w * (size.h / Math.max(1, size.w));
  const at = (n) => pos[n.id] || n;
  const nodes = d.nodes.filter((n) => !hidden[n.status]);
  const byId = Object.fromEntries(nodes.map((n) => [n.id, n]));
  const pt = (e) => { const r = wrap.current.getBoundingClientRect(); return { x: vb.x + ((e.clientX - r.left) / r.width) * vb.w, y: vb.y + ((e.clientY - r.top) / r.height) * vh }; };
  const onWheel = (e) => {
    e.preventDefault();
    const k = e.deltaY > 0 ? 1.12 : 1 / 1.12;
    const m = pt(e), nw = Math.min(box.w * 4, Math.max(160, vb.w * k));
    setVb({ w: nw, x: m.x - (m.x - vb.x) * (nw / vb.w), y: m.y - (m.y - vb.y) * (nw / vb.w) });
  };
  const down = (e, node) => {
    e.preventDefault();
    const p = pt(e);
    drag.current = node ? { node, sx: e.clientX, sy: e.clientY, dx: p.x - at(node).x, dy: p.y - at(node).y } : { pan: true, sx: e.clientX, sy: e.clientY, vb: { ...vb } };
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };
  const move = (e) => {
    const g = drag.current; if (!g) return;
    if (!g.moved && Math.hypot(e.clientX - g.sx, e.clientY - g.sy) < 5) return;
    g.moved = true;
    if (g.pan) { const r = wrap.current.getBoundingClientRect(); setVb({ ...g.vb, x: g.vb.x - ((e.clientX - g.sx) / r.width) * g.vb.w, y: g.vb.y - ((e.clientY - g.sy) / r.height) * g.vb.w * (size.h / size.w) }); }
    else { const p = pt(e); setPos((s) => ({ ...s, [g.node.id]: { x: p.x - g.dx, y: p.y - g.dy } })); }
  };
  const up = () => { const g = drag.current; drag.current = null; if (g?.node && !g.moved) onPick(g.node.id); };
  const zoom = (k) => setVb((v) => ({ w: v.w * k, x: v.x + (v.w * (1 - k)) / 2, y: v.y + (v.w * (size.h / size.w) * (1 - k)) / 2 }));
  // project clouds behind their nodes
  const clouds = d.projects.map((p) => {
    const mine = nodes.filter((n) => n.ideas.length === 1 && n.ideas[0] === p.id);
    if (!mine.length) return null;
    const cx = mine.reduce((s, n) => s + at(n).x, 0) / mine.length, cy = mine.reduce((s, n) => s + at(n).y, 0) / mine.length;
    const r = Math.max(70, ...mine.map((n) => Math.hypot(at(n).x - cx, at(n).y - cy))) + 36;
    return { p, cx, cy, r };
  }).filter(Boolean);
  return html`<div class="canvas pano-graph" ref=${wrap} style=${{ height: size.h + 'px' }} onWheel=${onWheel}>
    <svg viewBox=${`${vb.x} ${vb.y} ${vb.w} ${vh}`} width="100%" height=${size.h} onPointerDown=${(e) => down(e, null)} onPointerMove=${move} onPointerUp=${up} onPointerCancel=${() => { drag.current = null; }}>
      ${clouds.map(({ p, cx, cy, r }) => html`<g><circle cx=${cx} cy=${cy} r=${r} fill=${pc[p.id] + '0d'} stroke=${pc[p.id] + '33'} stroke-dasharray=${p.status === 'running' ? '' : '5 5'} />
        <text x=${cx} y=${cy + r - 12 * K} text-anchor="middle" font-size=${13 * K} font-weight="600" fill=${pc[p.id]} style="pointer-events:none">${p.title}</text></g>`)}
      ${d.edges.filter((e) => byId[e.a] && byId[e.b]).map((e) => { const a = at(byId[e.a]), b = at(byId[e.b]);
        return html`<line x1=${a.x} y1=${a.y} x2=${b.x} y2=${b.y} stroke=${e.kind === 'tree' ? '#C4CAD4' : e.kind === 'cross' ? '#6D4ED8' : '#98A2B3'} stroke-width=${(e.kind === 'tree' ? 1.4 : 1.1) * K} stroke-dasharray=${e.kind === 'tree' ? '' : '4 4'} />`; })}
      ${nodes.map((n) => {
        const p = at(n), shared = n.ideas.length > 1, r = (n.root ? 10 : shared ? 9 : 7) * K;
        const fill = color === 'project' ? pc[n.ideas[0]] : FILL[n.status], stroke = color === 'project' ? pc[n.ideas[0]] : STROKE[n.status];
        return html`<g class="gnode" transform=${`translate(${p.x},${p.y})`} onPointerDown=${(e) => { e.stopPropagation(); down(e, n); }} onPointerMove=${move} onPointerUp=${up}>
          ${sel === n.id && html`<circle r=${r + 7} fill="none" stroke="#3056D3" stroke-width="2" opacity=".6" />`}
          ${n.root ? html`<rect x=${-r} y=${-r} width=${r * 2} height=${r * 2} rx="3" fill=${fill} stroke=${stroke} stroke-width=${(shared ? 3.2 : 2) * K} />`
            : html`<circle r=${r} fill=${fill} stroke=${stroke} stroke-width=${(shared ? 3.2 : 2) * K} />`}
          ${n.status === 'testing' && html`<circle r=${r + 4} fill="none" stroke="#3056D3" stroke-width="1" class="pulse" />`}
          ${(labels || n.root || shared) && html`<text y=${r + 13 * K} text-anchor="middle" font-size=${10 * K} fill="#667085" style="pointer-events:none;user-select:none">${n.id.replace(n.ideas[0] + '-', '')}</text>`}
          <title>${n.id}\n${n.claim}</title></g>`;
      })}
    </svg>
    <div class="zoomer"><button class="btn xs" onClick=${() => zoom(1.25)}>−</button><button class="btn xs" onClick=${() => zoom(0.8)}>+</button><button class="btn xs" onClick=${fit}>适应窗口</button><button class="btn xs" onClick=${() => setPos({})}>还原布局</button></div>
    <div class="pano-hint xs faint">滚轮缩放 · 拖动空白平移 · 拖动节点调整位置 · 点击节点查看详情</div>
  </div>`;
}

// ---------------------------------------------------------------- shared hypothesis map
// One small tree per project that cites the hypothesis; a dashed thread joins
// the same hypothesis across them (the original overview's design, on real trees).
function SharedMap({ star, pc }) {
  const box = useRef(null);
  const [pts, setPts] = useState([]);
  const [cw, setCw] = useState(0);
  useEffect(() => {
    const el = box.current; if (!el) return;
    const measure = () => {
      const o = el.getBoundingClientRect();
      setCw(Math.round(el.querySelector('.shmap-card')?.getBoundingClientRect().width || 0));
      setPts([...el.querySelectorAll('[data-star]')].map((n) => { const r = n.getBoundingClientRect(); return [r.left + r.width / 2 - o.left, r.top + r.height / 2 - o.top]; }));
    };
    measure();
    const ro = new ResizeObserver(() => requestAnimationFrame(measure)); ro.observe(el);
    return () => ro.disconnect();
  }, [star.id, cw]);
  const d = pts.map(([x, y], i) => { if (!i) return `M${x} ${y}`; const [px, py] = pts[i - 1], dx = x - px; return `C${px + dx * 0.5} ${py} ${x - dx * 0.5} ${y} ${x} ${y}`; }).join(' ');
  const rows = Math.max(...star.places.map((p) => depthOf(p.mini))) + 1;
  const POS = { root: '根假设', mid: '中间节点', leaf: '叶子' };
  return html`<div class="shmap" ref=${box}>
    <div class="shmap-grid" style=${{ '--n': star.places.length }}>
      ${star.places.map((p) => html`<a class="shmap-card" href=${`/project?id=${p.project}&h=${star.id}`} style=${{ '--c': pc[p.project] || '#3056D3' }}>
        <${MiniTree} nodes=${p.mini} rows=${rows} color=${pc[p.project] || '#3056D3'} W=${cw || 220} />
        <div class="shmap-cap"><div class="row" style="gap:6px"><span class="dot" style=${{ background: pc[p.project] }}></span><span class="small b ell" style="color:var(--ink)">${p.title}</span><${Pill} s=${p.status} /></div>
          <div class="xs faint" style="margin-top:3px">${KIND[p.kind]} · ${POS[p.role.kind]}${p.role.kind !== 'root' ? ` · 第 ${p.role.depth} 层` : ''}</div></div>
      </a>`)}
    </div>
    <svg class="shmap-link" aria-hidden="true"><path d=${d} stroke="#3056D3" stroke-width="1.6" stroke-dasharray="5 4" fill="none" opacity=".8" />
      ${pts.map(([x, y]) => html`<circle cx=${x} cy=${y} r="8.5" fill="#fff" stroke="#3056D3" stroke-width="2.4" />`)}</svg>
  </div>`;
}
const depthOf = (nodes) => { const dep = {}; let m = 0; for (const n of nodes) { dep[n.k] = n.parent == null ? 0 : (dep[n.parent] ?? 0) + 1; m = Math.max(m, dep[n.k]); } return m; };
function MiniTree({ nodes, rows, color, W }) {
  const ROW = 38, PAD = 26, M = Math.min(34, W * 0.16), H = PAD * 2 + (rows - 1) * ROW;
  const kids = {}, pos = {};
  for (const n of nodes) (kids[n.parent ?? ''] ||= []).push(n);
  let leaf = 0;
  const place = (n, dep) => { const ch = kids[n.k] || []; ch.forEach((c) => place(c, dep + 1)); pos[n.k] = { y: PAD + dep * ROW, x: ch.length ? (pos[ch[0].k].x + pos[ch[ch.length - 1].k].x) / 2 : leaf++ }; };
  (kids[''] || []).forEach((r) => place(r, 0));
  const span = Math.max(1, leaf - 1), sx = (x) => (leaf < 2 ? W / 2 : M + (x / span) * (W - 2 * M));
  return html`<svg class="shmap-tree" viewBox=${`0 0 ${W} ${H}`} height=${H} aria-hidden="true">
    ${nodes.filter((n) => n.parent != null && pos[n.parent] && pos[n.k]).map((n) => html`<line x1=${sx(pos[n.parent].x)} y1=${pos[n.parent].y} x2=${sx(pos[n.k].x)} y2=${pos[n.k].y} stroke="#D5D9E0" stroke-width="1.3" />`)}
    ${nodes.filter((n) => pos[n.k]).map((n) => n.on ? html`<circle data-star cx=${sx(pos[n.k].x)} cy=${pos[n.k].y} r="8.5" fill="none" />` : html`<circle cx=${sx(pos[n.k].x)} cy=${pos[n.k].y} r=${n.parent == null ? 6.5 : 5.5} fill=${color} />`)}
  </svg>`;
}
