// English for the workbench chrome. Research content (claims, records, reports)
// stays as written; only interface strings in DICT and PATTERNS are swapped.
import { LANG, onLang } from './core.js';
import { DICT, PATTERNS } from './i18n-dict.js';

const ATTRS = ['title', 'placeholder', 'aria-label'];
const orig = new WeakMap();
function word(k) {
  if (k == null || k === '') return null;
  if (DICT[k] != null) return DICT[k];
  // lists of names joined with 、 translate only when every name does
  if (k.includes('、')) { const parts = k.split('、').map((x) => word(x.trim())); if (parts.every((x) => x != null)) return parts.join(', '); }
  // labels built from parts joined with · ("7 实验中 · 2 尚无判定", "· 开始于")
  if (k.includes('·')) {
    const parts = k.split(/(\s*·\s*)/);
    let ok = true;
    const out = parts.map((x) => { if (/·/.test(x) || !/[一-鿿]/.test(x)) return x; const w = word(x.trim()); if (w == null) ok = false; return w == null ? x : x.replace(x.trim(), w); });
    if (ok && parts.length > 1) return out.join('');
  }
  // captured parts may themselves be translatable ("刚刚更新" → "updated just now")
  for (const [re, f] of PATTERNS) { const m = re.exec(k); if (m) { const out = f(...m.slice(1).map((g) => word(g) ?? g)); if (out !== k) return out; } }
  return null;
}
function tr(s) {
  const k = s.trim();
  if (!k || !/[一-鿿]/.test(k)) return null;
  const out = word(k);
  return out == null ? null : s.replace(k, out);
}
function walk(node) {
  if (node.nodeType === 3) {
    if (node.parentElement?.closest('[data-no-i18n],.md,pre,code,textarea')) return;
    // the renderer may have replaced the text since we translated it
    const rec = orig.get(node);
    const src = rec && node.data === rec.out ? rec.src : node.data;
    if (LANG === 'en') { const out = tr(src); if (out != null) { orig.set(node, { src, out }); if (node.data !== out) node.data = out; } else orig.delete(node); }
    else if (rec) { if (node.data === rec.out) node.data = rec.src; orig.delete(node); }
    return;
  }
  if (node.nodeType !== 1 || node.closest?.('[data-no-i18n],.md')) return;
  for (const a of ATTRS) {
    const key = 'i18n' + a.replace(/-(.)/g, (_, c) => c.toUpperCase());
    const v = node.getAttribute(a);
    if (v == null) continue;
    const kept = node.dataset[key] != null && v === node.dataset[key + 'Out'];
    const src = kept ? node.dataset[key] : v;
    if (LANG === 'en') { const out = tr(src); if (out != null) { node.dataset[key] = src; node.dataset[key + 'Out'] = out; if (v !== out) node.setAttribute(a, out); } }
    else if (kept) { node.setAttribute(a, node.dataset[key]); delete node.dataset[key]; delete node.dataset[key + 'Out']; }
  }
  for (const c of node.childNodes) walk(c);
}
export function startI18n(root) {
  const obs = new MutationObserver((rows) => {
    if (LANG !== 'en') return;
    obs.disconnect();
    for (const r of rows) { if (r.type === 'characterData') walk(r.target); else r.addedNodes.forEach(walk); if (r.type === 'attributes') walk(r.target); }
    observe();
  });
  const observe = () => obs.observe(root, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTRS });
  observe();
  onLang(() => { obs.disconnect(); try { walk(root); } finally { observe(); } });
  if (LANG === 'en') walk(root);
}
