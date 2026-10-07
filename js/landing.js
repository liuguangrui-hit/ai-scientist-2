// /about: one long scrolling page that explains the system as it actually runs
// (AI-Scientist-2's modules, roles and forest), then hands over to the workbench.
import { html, useState, useEffect, useRef, LANG, setLang, t, L, I, view, reset } from './core.js';
import { SystemMap } from './system-map.js';

function useReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const show = (e) => e.classList.add('in');
    const all = () => ref.current?.querySelectorAll('.reveal:not(.in)') || [];
    if (!('IntersectionObserver' in window)) { all().forEach(show); return; }
    const io = new IntersectionObserver((rows) => rows.forEach((r) => r.isIntersecting && (show(r.target), io.unobserve(r.target))), { rootMargin: '-40px' });
    all().forEach((e) => io.observe(e));
    // A fast scroll can outrun the observer; sweep anything already on screen.
    const sweep = () => { for (const e of all()) { const r = e.getBoundingClientRect(); if (r.top < innerHeight && r.bottom > 0) show(e); } };
    addEventListener('scroll', sweep, { passive: true });
    const t = setTimeout(sweep, 300);
    return () => { io.disconnect(); removeEventListener('scroll', sweep); clearTimeout(t); };
  }, []);
  return ref;
}

const Section = ({ id, cls = '', children, style }) => html`<section id=${id} class=${'band ' + cls} style=${style}><div class="sec reveal">${children}</div></section>`;

// an icon, a short title and a chain of keywords: no sentences
const Tiles = ({ items }) => html`<div class="feat tiles">${items.map(([ic, title, chain, sep = '→']) => html`
  <div class="f tile">${I(ic, { s: 22, c: 'var(--acc)' })}<h3>${L(...title)}</h3>
    <div class="chain">${chain.map((k, i) => html`${i > 0 && html`<i>${sep}</i>`}<span>${L(...k)}</span>`)}</div></div>`)}</div>`;

export function Landing({ about }) {
  const ref = useReveal();
  useEffect(() => { document.title = L('系统介绍 · AI Scientist', 'About · AI Scientist'); }, [LANG]);
  return html`<div class="lp" ref=${ref}>
    <a class="sr" href="#main">${L('跳至正文', 'Skip to content')}</a>
    <nav class="lnav">
      <a class="brand" href="/" style="color:#fff">${I('logo', { s: 21, c: '#fff', w: 1.8 })}<span style="font-size:15px;font-weight:600;color:#fff">AI Scientist</span></a>
      <div class="grow"></div>
      <a href="#human" class="hide-s">${L('人类判定', 'Human decisions')}</a>
      <a href="#features" class="hide-s">${L('系统特色', 'Features')}</a>
      <a href="#pipeline" class="hide-s">${L('启动方式', 'Ways in')}</a>
      <a href="/panorama" class="hide-s">${L('静态假设森林', 'Static forest')}</a>
      <a href="/" class="hide-s">${L('首页', 'Home')}</a>
      <button class="btn xs" style="background:transparent;color:#98A2B3;border-color:rgba(255,255,255,.18)" onClick=${() => setLang(LANG === 'zh' ? 'en' : 'zh')}>${LANG === 'zh' ? 'EN' : '中文'}</button>
      <a class="cta" href="/home">${L('进入系统', 'Open the system')}</a>
    </nav>

    <section class="smap-band" id="main">
      <${SystemMap} />
    </section>

    <${Section} id="human" cls="">
      <div class="eyebrow">${L('人类判定', 'Human decisions')}</div>
      <${Tiles} items=${[
        ['check', ['立项', 'Adopt'], [['Idea', 'Idea'], ['课题', 'Project']]],
        ['pen', ['投稿', 'Submit'], [['全文', 'Manuscript'], ['刊会', 'Venue']]],
        ['tree', ['核验', 'Verify'], [['真实森林', 'Forest'], ['假设', 'Hypothesis']]],
        ['gavel', ['规则', 'Rules'], [['模块规则', 'Module rules'], ['角色绑定', 'Bindings']]],
      ]} />
    <//>

    <${Section} id="features" cls="alt">
      <div class="eyebrow">${L('系统特色', 'System features')}</div>
      <${Tiles} items=${[
        ['net', ['共享假设', 'Shared hypotheses'], [['课题', 'Projects'], ['假设库', 'Hypotheses'], ['证据库', 'Evidence']], '⇄'],
        ['fork', ['苏格拉底诘问', 'Socratic questioning'], [['≤ 3 轮', '≤ 3 rounds'], ['GO / RESCOPE / KILL', 'GO / RESCOPE / KILL']]],
        ['merge', ['整合森林', 'Consolidation'], [['具体假设', 'Specific'], ['高层假设', 'High-level']]],
        ['bulb', ['经验榜', 'Playbooks'], [['7 种行为', '7 behaviours'], ['≤ 20 条', '≤ 20 entries']]],
      ]} />
    <//>

    <${Section} id="pipeline" cls="">
      <div class="eyebrow">${L('启动方式', 'Ways in')}</div>
      <${Tiles} items=${[
        ['book', ['学习 · 冷启动', 'Learning · cold'], [['研读', 'Study'], ['整合', 'Consolidate'], ['预测', 'Predict'], ['判定', 'Judge'], ['经验榜', 'Playbooks']]],
        ['fork', ['学习 · 热启动', 'Learning · warm'], [['论文主张', 'Claim'], ['课题', 'Project'], ['实验', 'Test'], ['判定', 'Verdict']]],
        ['flask', ['研究模式', 'Research'], [['选题', 'Idea'], ['实验', 'Test'], ['判定', 'Verdict'], ['写作', 'Write'], ['投稿', 'Submit']]],
      ]} />
    <//>

    <${Section} cls="" style=${{ background: 'var(--dark)' }}>
      <div class="dark" style="text-align:center">
        <div class="eyebrow" style="color:#7DA2FF">${L('整体目标', 'Objective')}</div>
        <h2 style="color:#fff;margin-top:12px">${L('以最精简的假设，解释最多的实验证据', 'The fewest hypotheses that explain the most experimental evidence')}</h2>
        <div class="hbtns"><a class="hbtn" href="/home">${L('进入系统', 'Open the system')}</a>
          <a class="hbtn ghost" href="/forest3d">${L('查看假设森林', 'See the hypothesis forest')}</a></div>
      </div>
    <//>

    <footer class="foot">
      <div class="in">
        <div style="max-width:330px">
          <div class="row" style="color:#fff">${I('logo', { s: 20, c: '#fff', w: 1.8 })}<span style="font-weight:600">AI Scientist</span></div>
        </div>
        <div><div style="color:#98A2B3;font-weight:600;margin-bottom:6px">${L('工作流', 'Workflow')}</div>
          <div><a href="/literature">${L('月度调研', 'Literature')}</a></div><div><a href="/panorama">${L('静态假设森林', 'Static forest')}</a></div>
          <div><a href="/board">${L('待办看板', 'Hand-off board')}</a></div><div><a href="/projects">${L('课题', 'Projects')}</a></div><div><a href="/papers">${L('论文与投稿', 'Papers')}</a></div></div>
        <div><div style="color:#98A2B3;font-weight:600;margin-bottom:6px">${L('常用入口', 'Shortcuts')}</div>
          <div><a href="/home">${L('概览', 'Overview')}</a></div><div><a href="/forest3d">${L('动态假设森林', 'Dynamic forest')}</a></div>
          <div><a href="/runs">${L('运行与算力', 'Runs & compute')}</a></div><div><a href="/events">${L('事件流', 'Event stream')}</a></div><div><a href="/system">${L('模块与角色', 'Modules & roles')}</a></div></div>
        <div><div style="color:#98A2B3;font-weight:600;margin-bottom:6px">${L('关于', 'About')}</div>
          <div>${L('语言', 'Language')}: <a href="#" onClick=${(e) => { e.preventDefault(); setLang(LANG === 'zh' ? 'en' : 'zh'); }}>${LANG === 'zh' ? 'English' : '中文'}</a></div>
          <div><a href="/changes">${L('写入记录与沙盒', 'Writes & sandbox')}</a></div></div>
      </div>
    </footer>
  </div>`;
}
