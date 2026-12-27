import {viewer} from './viewer.js';
import {graph} from './graphs.js';
import {evaluate} from '../data/physics.js';
const $=id=>document.getElementById(id), $$=q=>Array.from(document.querySelectorAll(q));
const mobile=()=>innerWidth<=820, cover=new URLSearchParams(location.search).has('cover');
const clamp=(x,l,h)=>Math.min(h,Math.max(l,x)),fmt=(v,n=1)=>Number.isFinite(v)?v.toFixed(n):'—';
const esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const pose=()=>({az:cover?18:13,tilt:cover?39:31,roll:0,x:0,y:0,z:0,zoom:1,focus:-1});
const params={power:100,copper:1,pad:1,dw:0,dg:0,dk:4.4,rate:5,shell:true};
const initial=()=>({...pose(),...params,cover,open:!mobile()&&!cover,tab:0,mode:'orbit',avatar:false,proxy:false,field:'none',view:'solid',explode:0,cut:50,axis:'X',layers:[true,true,true,true],sel:null,route:100,assembly:100,jig:0,play:'',plug:[0,0],hdmi:[0,0],lid:[0,0],shield:[0,0],housing:false,cable:false,hdmiBench:false,ghost:false,picked:'',plot:'loss'});
const s=initial(),modes=['orbit','body','part','explode','section','avatar'];
let app,mfg,sim,boards,channels,rig,lastSolve='',lastTools='',timer,request=0;
const fetchJSON=async name=>{const r=await fetch('./data/'+name+'.json');if(!r.ok)throw Error(name+' '+r.status);return r.json()};
function solve(){
 const mounted=[0,1]['map'](i=>s.shell&&!s.jig&&(!s.housing||s.lid[i]===0&&s.shield[i]===0));
 const code=[s.power,s.pad,...mounted,s.copper,s.rate,s.dw,s.dg,s.dk].join('|');if(code===lastSolve)return;
 s.results=['A','B']['map']((k,i)=>evaluate(sim,k,{power:s.power,oz:s.copper,pad:s.pad,shell:mounted[i],rate:s.rate,dw:s.dw,dg:s.dg,dk:s.dk}));
 lastSolve=code;
 s.results.forEach((o,i)=>{
  const b=boards[i],f=b.copper_area_mm2[0],w=s.copper-1;
  const extra=(f+b.copper_area_mm2[3])*.035*w*.00896;
  const volume=b.posts.reduce((a,p)=>a+Math.PI*p.diameter*p.diameter/4,0)*(s.pad-1);
  o.mass=b.mass_g+extra+(mounted[i]?b.shell_g+b.tim_g*s.pad-.0027*volume:0);
  o.margin=88-o.temp;o.factor=63/(o.temp-25);o.error=o.z-90;
  o.delta=Math.abs(channels[i].p_mm-channels[i].n_mm);
  o.serialEye=o.serial20.height;
  o.magnetic=Math.max(...o.H);
  o.coupled=Math.max(...o.xtalkGrid);
  o.upgrade=sim.boards['AB'[i]].upgrade.find(q=>q.label==='rear_air25')?.temp;
 });
}
function active(q,t){q.classList.toggle('active',!!t);q.setAttribute('aria-pressed',String(!!t))}
function say(msg,ok=true){
 $('reply').textContent=msg;$('reply').hidden=false;clearTimeout(timer);timer=setTimeout(()=>$('reply').hidden=true,4400);return {ok,message:msg};
}
function controls(c){
 const keys={copper:['外层铜厚',1,2,.1,' oz','oz'],power:['PD1 输出功率',30,140,5,' W','power'],pad:['导热垫厚度',.5,1.5,.1,' mm','TIM_MM'],dw:['线宽改变量',-.04,.04,.005,' mm','dw'],dg:['净间距改变量',-.04,.04,.005,' mm','dg'],dk:['介电常数',3.8,4.8,.05,'','dk'],
 route:['自动布线',0,100,.1,'%'],az:['方位角',-360,360,1,'°'],tilt:['俯角',0,180,1,'°'],roll:['滚转',-360,360,1,'°'],z:['纵深',-100,100,1,' mm'],x:['水平',-120,120,1,' mm'],y:['垂直',-120,120,1,' mm'],cut:['保留面',0,100,.1,'%'],explode:['分离',0,100,1,'%'],assembly:['装配',0,100,1,'%'],jig:['打印层进度',0,100,1,'%']};
 return keys[c]||['行程',0,100,1,'%'];
}
function slider(k,mini=false,title=''){
 const [name,l,h,step,,src]=controls(k);
 return (mini?'':`<label class="range"><span>${title||name} ${src?`<small>${src}</small>`:''}</span>`)+
   `<output data-read="${k}"></output><input type="range" aria-label="${title||name}" data-key="${k}" min="${l}" max="${h}" step="${step}">`+(mini?'':'</label>');
}
const card=(title,content,sub='')=>`<section class="ce-card"><div class="ce-card-title">${title}<small>${sub}</small></div>${content}</section>`;
const btns=(items,key='do')=>`<div class="btns">${Object.entries(items)['map'](([id,v])=>`<button data-${key}="${id}">${v}</button>`).join('')}</div>`;
const table=rows=>`<table><thead><tr><th>对照量</th><th>A · Strait</th><th>B · Opus</th></tr></thead><tbody>${rows['map'](([label,k,n=1,src])=>`<tr><td>${label}</td>${[0,1]['map'](i=>src?`<td>${fmt(src[i][k],n)}</td>`:`<td data-value="${k}" data-i="${i}" data-d="${n}"></td>`).join('')}</tr>`).join('')}</tbody></table>`;
const power=()=>slider('power')+btns({45:'45 W',100:'100 W',140:'140 W',240:'240 W'},'power')+btns({on:'铝壳 + 导热垫',off:'裸板'},'shell');
const selectParts=()=>card('器件与网络',`<div id="detail"></div><input type="search" id="find" placeholder="搜索位号、封装、料号或网络名" aria-label="器件与网络检索"><div id="parts"></div>`,'626 件');
const layers=()=>btns({0:'L1 表层',1:'L2 内层',2:'L3 内层',3:'L4 底层'},'layer');
const routeControls=()=>slider('route')+btns({playRoute:'回放布线',vias:'过孔热点',stack:'分层查看',solid:'实物'});
const plot=(name,h)=>`<canvas id="${name}" class="graph" width="600" height="${2*h}"></canvas>`;
const sample=()=>`<p class="warn" id="warning"></p><p>原板以 24 V 圆口供电，USB-C 上行传输数据。两路 PD 各 45 W，USB5744 为 5 Gb/s。高功率及更高速率仅作数值压力测试，请勿据此上电。</p>`;
function content(){
 if(s.tab===0)return card('双板基准',table([['实装 / 件','count',0,boards],['过孔 / 个','vias',0,boards],['铜线段 / 条','segments',0,boards],['正线铜压降 / mV','ir',2],['关键结温 / °C','temp'],['差分阻抗 / Ω','z']])+`<p id="condition"></p>`+btns({temp:'温度',power:'电源路径',si:'高速差分',none:'实物'},'field'),'A / B')+
 card('布线与分层',routeControls()+layers()+`<p id="plane"></p>`,'4 LAYERS')+
 card('姿态与机构',`<p id="hint"></p>`+btns({part:'拆装线缆',housing:'铝壳',hdmi:'HDMI 对插座',proxy:'代理线框'})+`<div id="actuators"></div>`+slider('az')+slider('tilt')+(s.mode==='body'?['roll','x','y','z']['map'](k=>slider(k)).join(''):'')+`<p id="limit"></p>`,'mm / °')+selectParts()+card('边界与工况',sample());
 if(s.tab===1)return card('板级参数',slider('copper')+slider('power')+slider('dw')+slider('dg')+slider('pad')+slider('dk')+btns({defaults:'恢复默认尺寸',stack:'分层检查',housing:'预览外壳'})+`<p>线宽与间距相对两条上行基准线调整。240 W 为仿真页独立工况。导热垫联动热柱高度，机械源参数为 TIM_MM。</p>`,'SENSITIVITY')+
 card('截面与差分几何',plot('cross',138)+`<p>上图为四层示意，铜厚放大。下图按同一比例比较两板线宽 / 间距，单位为 mm。</p>`)+
 card('联动估算',table([['装配质量 / g','mass',2],['关键结温 / °C','temp'],['热裕度 / °C','margin'],['温升安全系数','factor',2],['正线铜压降 / mV','ir',2],['相对 90 Ω / Ω','error',2]])+`<p>温升安全系数按 (88 − 25) / (Tj − 25) 计算。质量按铜箔与接触栈重算，不计试验线缆与线路微调。云图和参数读数为求解矩阵插值估算。</p>`+sample());
 if(s.tab===2)return card('工况与云图',power()+btns({5:'5 Gb/s',10:'10 Gb/s',20:'20 Gb/s'},'rate')+btns({temp:'板温',drop:'压降',current:'电流密度',si:'差分',xtalk:'耦合长度',emi:'磁场代理',none:'关闭'},'field')+btns({playSim:'扫功率',housing:'查看铝壳'})+sample(),'PD1 / 25 °C')+
 card('电热结果',table([['电流 / A','amps',2],['铜箔压降 / mV','ir',2],['含器件 / mV','totalIr',2],['板上耗散 / W','watts',2],['MOS 结温 / °C','mos'],['Hub 结温 / °C','hub'],['变换器 / °C','reg'],['盖板温度 / °C','skin'],['关键结温 / °C','temp'],['温升安全系数','factor',2]])+`<p id="compare"></p><p>仅正线铜路，未含回流与外部线缆。两板采用同一色标，图示板面网格值，结温单列。回放按稳态工况切换。</p>`,'DC / FVM')+
 card('100 W 独立改型',table([['关键结温 / °C','upgrade',2]])+'<p>增加背面绝缘夹板并将外部换热系数提高至 25 W/(m²·K)，导热垫 1 mm。该筛查工况独立于滑块和已有 CAD，仍需检查绝缘及风量。</p>','固定工况')+
 card('上行差分通道',btns({loss:'S21 / S11',xtalk:'NEXT / FEXT'},'plot')+plot('freq',155)+`<p><span class="a">━ A</span>　<span class="b">━ B</span>　<span id="freqkey"></span></p>`+plot('eye',115)+`<p id="channel"></p>`+
 table([['线长 P / mm','p_mm',2,channels],['线长 N / mm','n_mm',2,channels],['长度差 / mm','delta',3],['过孔数','vias',0,channels],['偏斜 / ps','skew',2],['阻抗 / Ω','z',2],['插损 S21 / dB','s21',2],['回损 S11 / dB','s11',2],['NEXT / dB','next',2],['FEXT / dB','fext',2],['归一化眼高','eyeHeight',3]])+
 `<p>橙色虚线对应奈奎斯特频率。标称几何眼图随速率切换，为等效通道频域卷积，未包含接收均衡与合规掩模。点击板上芯片或铜线可追踪网络。</p>`,'0 – 15 GHz')+
 card('标称线型筛查',table([['单线 20 G 眼高','serialEye',3],['磁场峰值 / mA·m⁻¹','magnetic',2],['耦合峰值 / mm','coupled',3]])+'<p>单线 20 Gb/s 是独立的串行压力测试。磁场按板面上方 5 mm 处差模电流估算。耦合峰值为单元内的耦合系数加权平行长度。两项代理量均使用原始几何，不能代替 EMC 认证。</p>','参考值');
 return card('装配与打印预览',slider('assembly')+btns({playAssembly:'分步装配',housing:'铝壳剖视',solid:'裸板'})+slider('jig')+`<p>拆装前先松紧固件。打印治具以 0.2 mm 层高示意，替代屏蔽底板。数字模型简化圆角、螺纹及紧固件，制造以二维图和 STEP 为准。</p>`)+
 card('PCB 工艺预览',routeControls())+card('质量分解',table([['裸 PCB / g','bare_g',2,boards],['元件 / g','components_g',2,boards],['铝壳 / g','shell_g',2,boards],['导热垫 / g','tim_g',2,boards],['基准装配 / g','assembled_g',2,boards],['独立治具 / g','jig_g',2,boards]])+`<p>质量由几何与材料密度估计。治具、线缆、对插座均不计入装配质量。</p>`)+selectParts()+
 card('制造与下载',`<div class="files">${mfg.downloads['map'](d=>`<a href="${esc(d.href)}" download>${esc(d.label)}<small>${esc(d.badge)} · ${esc(d.size_human)}</small></a>`).join('')}</div><p>上机前须由工艺人员核实材料、夹具、刀具、原点和行程。</p>`);
}
function search(){
 if(!$('find'))return;
 const q=$('find').value.trim().toUpperCase(),out=[];
 boards.forEach((b,i)=>{
   let rows=b.parts.filter(p=>[p.ref,p.value,p.model,p.footprint,p.mpn,p.manufacturer,b.board+' '+p.ref].join(' ').toUpperCase().includes(q));
   if(!q)rows.sort((p,q)=>Number(!/^[UQJ]/.test(p.ref))-Number(!/^[UQJ]/.test(q.ref)));
   rows.forEach(p=>out.push(`<button data-part="${i}${p.ref}"><b class="${i?'b':'a'}">${b.board}</b><strong>${esc(p.ref)}</strong><span>${esc(p.value)}</span><small>${fmt(p.mass_g,3)} g</small></button>`));
   if(q)app.scene.boards[i].p.meta.nets.forEach((n,j)=>{if(n.toUpperCase().includes(q))out.push(`<button data-net="${i}${j}"><b>${b.board}</b><span>NET</span><span>${esc(n)}</span></button>`)});
 });
 $('parts').innerHTML=out.join('')||'没有匹配的器件或网络';
}
const jointLabels={plug:'USB-C',hdmi:'HDMI',lid:'铝盖',shield:'屏蔽板'};
function tabs(){
 const id=[s.tab,s.mode,s.housing,s.cable,s.hdmiBench].join('/');
 if(id===lastTools)return;lastTools=id;
 const pos=$('tools').scrollTop;
 $('tools').innerHTML=content()+`<footer>拖动旋转 · 滚轮缩放 · 双击复位<br><a href="./report.html">学术报告</a>　<a href="./assets/credits.txt" target="_blank" rel="noopener">模型来源与许可</a>　<button data-do="reset">重置工作台</button></footer>`;
 if($('actuators'))$('actuators').innerHTML=Object.entries(jointLabels).filter(([id])=>id==='plug'?s.cable:id==='hdmi'?s.cable&&s.hdmiBench:s.housing)['map'](([k,label])=>[0,1]['map'](i=>slider(k+i,false,'AB'[i]+' · '+label)).join('')).join('');
 if($('mini').dataset.mode!==s.mode){
  $('mini').dataset.mode=s.mode;
  $('mini').innerHTML=s.mode==='explode'?'叠层分离'+slider('explode',true):s.mode==='section'?['X','Y','Z']['map'](a=>`<button data-axis="${a}">${a}</button>`).join('')+slider('cut',true):s.mode==='part'?`<button data-do="cable">USB-C 插头</button><button data-do="housing">铝壳与屏蔽板</button><button data-do="hdmi">HDMI 对插座</button>`:'';
  $('mini').hidden=!$('mini').innerHTML;
 }
 search();$('tools').scrollTop=pos;
}
function UI(){
 document.body.classList.toggle('closed',!s.open);
 $('drawer').classList.toggle('collapsed',!s.open);$('drawer').inert=!s.open;
 $('drawerToggle').setAttribute('aria-expanded',s.open);$('drawerToggle').lastElementChild.textContent=s.open?'−':'+';
 tabs();
 const [a,b]=s.results,peak=Math.max(a.temp,b.temp);
 const txt=(id,value)=>{if($(id))$(id).textContent=value};
 txt('kPower',s.power+' W');txt('kTemp',fmt(peak)+' °C');txt('kRate',s.rate+' Gb/s');
 $('kTemp').style.color=peak>=88?'#ffc26e':'var(--mint)';
 const bound=s.results['map'](o=>o.skin==null?'裸板':'带壳');
 txt('condition',`${bound[0]===bound[1]?bound[0]:bound.join(' / ')} · ${s.power} W ${s.power>45?'压力测试':'工况'} · ${peak>=88?'超过 88 °C':'低于 88 °C'}`);
 if($('condition'))$('condition').className=peak>=88?'warn':'ok';
 const hints={orbit:'拖动旋转，Shift 拖动平移，点选器件追踪网络。',body:'拖动平移，Shift 拖动旋转，滚轮调纵深，Alt 拖动调滚转。',part:'沿青色轴拖动圆点。双板原件没有 HDMI，独立对插座仅演示机械行程。',explode:'沿 Z 轴分离四层铜箔，使用图层按钮检查内层平面。',section:'沿本地 X / Y / Z 切开实体，Z 轴可逐层检查铺铜和反焊盘。',avatar:'青蓝线为高速通道，琥珀线为供电轨。线框按器件包络和当前行程更新。'};
 txt('hint',hints[s.mode]);
 txt('plane',s.view==='stack'?'高速线邻层无铺铜累计 A 24.24 / B 21.15 mm，含反焊盘。局部空缺提示回流风险，需结合参考层复核。':s.view==='route'?'按原帖时序回放走线与改线，可点选任一网络。':'');
 txt('limit',s.housing||s.cable?'轴向限位 · USB-C 40 / 顶盖 45 / 底板 40 mm。松开紧固件后方可抽离。顶盖或底板离座时，对应板切换为裸板热边界。插头仅演示装配。':'');
 txt('warning',`${peak>=88?'结温超限':'结温低于 88 °C'} · ${s.power>45||s.rate>5?'超出原板能力':'原设计功率范围'}${Math.max(Math.abs(a.error),Math.abs(b.error))>9?' · 偏离 90 Ω 超过 10%':''}`);
 txt('compare',`A ${bound[0]} / B ${bound[1]} · ${a.temp>b.temp?'B':'A'} 板关键结温低 ${fmt(Math.abs(a.temp-b.temp))} °C。${s.shell?'盖板按等温近似，触感须实测。':''}`);
 txt('freqkey',s.plot==='loss'?'实线 S21 / 虚线 S11':'实线 NEXT / 虚线 FEXT');
 txt('channel',`${s.rate===20?'2 × 10 Gb/s 聚合，图示单通道':s.rate+' Gb/s 单通道'}，奈奎斯特 ${a.nyquist} GHz。`);
 if($('detail')){
  if(s.sel?.ref){const p=boards[s.sel.i].parts.find(q=>q.ref===s.sel.ref);txt('detail',p?`${p.board} · ${p.ref}  ${p.mpn||p.value}  ${p.footprint}  [${fmt(p.x,2)}, ${fmt(p.y,2)}] mm`:s.sel.ref)}
  else txt('detail',s.sel?.name?`${'AB'[s.sel.i]} · ${s.sel.name}`:'按板号、位号或关键词检索，点选后追踪相关网络。');
 }
 $$('[data-mode]').forEach(el=>active(el,el.dataset.mode===s.mode||el.dataset.mode==='avatar'&&s.avatar));
 $$('.ce-tab').forEach(el=>{const on=+el.dataset.tab===s.tab;active(el,on);el.setAttribute('aria-selected',on)});
 for(const key of ['axis','field','rate','power','focus','plot'])$$('[data-'+key+']').forEach(el=>active(el,el.dataset[key]===String(s[key])));
 $$('[data-do]').forEach(el=>{
  const a=el.dataset.do;
  const play={playRoute:['route','回放布线'],playAssembly:['assembly','分步装配'],playSim:['sim','扫功率']}[a];
  if(play){const on=s.play===play[0];el.textContent=on?'暂停':play[1];active(el,on)}
  else active(el,a==='proxy'?s.proxy:a==='stack'?s.view==='stack':a==='housing'?s.housing:a==='hdmi'?s.hdmiBench:a==='cable'?s.cable:a==='vias'?s.field==='vias':a===s.mode);
 });
 $$('[data-layer]').forEach(el=>active(el,s.layers[+el.dataset.layer]));
 $$('[data-shell]').forEach(el=>active(el,(el.dataset.shell==='on')===s.shell));
 $$('[data-part]').forEach(el=>el.classList.toggle('active',s.sel?.i+s.sel?.ref===el.dataset.part));
 $$('[data-key]').forEach(el=>{
   const k=el.dataset.key,v=/\d$/.test(k)?s[k.slice(0,-1)][+k.slice(-1)]:s[k];
   el.value=v;
   for(const out of $$('[data-read="'+k+'"]'))out.textContent=fmt(v,['dw','dg'].includes(k)?3:k==='dk'?2:['pad','copper','route','cut'].includes(k)?1:0)+controls(k)[4];
 });
 $$('[data-value]').forEach(el=>{
  const {i,value,d}=el.dataset,v=s.results[i][value];el.textContent=fmt(v,+d);
  el.className=value==='temp'&&v>=88||value==='margin'&&v<0||value==='factor'&&v<1||value==='error'&&Math.abs(v)>9?'warn':'';
 });
 graph(s,channels);
}
function sync(){
 if(!app)return;
 solve();UI();if(!request)request=requestAnimationFrame(()=>{request=0;app.paint()});
}
function change(q,detail=false){
 Object.assign(s,q);sync();
 if(detail&&s.sel)say('AB'[s.sel.i]+' · '+(s.sel.ref||s.sel.name)+'  已追踪网络');
}
const clean=()=>({view:'solid',avatar:false,field:'none',proxy:false,explode:0,housing:false,hdmiBench:false,cable:false,ghost:false,picked:'',jig:0,play:'',sel:null,mode:'orbit'});
function setMode(mode){
 const i=modes.indexOf(mode);if(i<0)return say('该模式不可用',false);
 if(mode==='avatar'){
   const on=!s.avatar;change({mode:on?'avatar':'orbit',avatar:on,view:'solid',field:'none',sel:null,play:'',explode:0,ghost:s.housing});return {ok:true};
 }
 const t={mode,play:'',avatar:false};
 if(s.view==='stack'||s.mode==='part'&&mode!=='body'&&mode!=='section')Object.assign(t,clean(),{mode});
 if(mode==='part')Object.assign(t,clean(),{mode,cable:true,zoom:1,x:0,y:0});
 if(mode==='explode')Object.assign(t,clean(),pose(),{mode,view:'stack',tilt:62,az:10,explode:72,layers:[true,true,true,true]});
 if(mode==='section')Object.assign(t,{view:'solid',field:'none',explode:0,ghost:false,sel:null,tilt:43,az:25,axis:'X',cut:50});
 change(t);return {ok:true};
}
function openTab(i){
 if(s.tab!==i)$('tools').scrollTop=0;
 const q={tab:i,open:true,play:''};
 if(s.tab!==i&&i===2&&s.field==='none')Object.assign(q,clean(),{field:'temp'});
 if(i===1&&s.view==='route')Object.assign(q,clean());
 change(q);
}
function field(k){
 change({...clean(),field:k,...(k==='si'?{tilt:9,az:0}:{}),...(k==='vias'?{tilt:0,az:0}:{})});
}
function stack(){
 if(s.view!=='stack')setMode('explode');else change({...clean(),...pose()});
}
function housing(on){
 change({...clean(),...pose(),mode:on?'part':'orbit',housing:on,ghost:on,tilt:on?48:31,lid:[0,0],shield:[0,0],shell:on,jig:0});
}
function assembly(p){
 const both=v=>[clamp(v,0,100),clamp(v,0,100)];
 change({assembly:p,view:'solid',mode:'orbit',cable:true,housing:true,ghost:true,jig:0,field:'none',explode:0,avatar:false,
   shield:both(100-p*3),lid:both(200-p*3),plug:both(300-p*3),hdmiBench:false});
}
function route(p){
 change({view:'route',mode:'orbit',route:p,explode:0,housing:false,cable:false,jig:0,field:s.field==='vias'?'vias':'none',avatar:false,sel:null,tilt:0,az:0,roll:0});
}
function run(kind){
 const on=s.play!==kind;if(!on){change({play:''});return}
 Object.assign(s,clean(),pose(),{play:kind});
 if(kind==='route')route(s.route>=99.9?0:s.route);
 else if(kind==='assembly')assembly(s.assembly>=99.9?0:s.assembly);
 else change({field:'temp',power:30});
 let t=performance.now(),prev=t;
 const step=now=>{
   if(s.play!==kind)return;
   const dt=Math.min(140,now-prev);prev=now;
   if(kind==='route')route(Math.min(100,s.route+dt/220));
   else if(kind==='assembly')assembly(Math.min(100,s.assembly+dt/80));
   else{const v=30+5*Math.floor((now-t)/350);if(v!==s.power)change({power:Math.min(100,v)})}
   if(kind==='sim'?s.power>=100:s[kind]>=100)change({play:''});else requestAnimationFrame(step);
 };
 requestAnimationFrame(step);
}
function input(k,x){
 s.play='';
 const [,l,h]=controls(k);let v=clamp(+x,l,h);
 if(/\d$/.test(k)){const id=k.slice(0,-1);s[id][+k.slice(-1)]=v;change({picked:k.slice(-1)+id});return}
 if(k==='route'){route(v);return}
 if(k==='assembly'){assembly(v);return}
 if(k==='jig'){change({...clean(),jig:v,tilt:60});return}
 if(k==='power'&&+x===240)v=240;
 change({[k]:v});
}
function reset(){Object.assign(s,initial());sync()}
function applyControlSignal(q){
 if(!q||typeof q!=='object')return say('需要控制指令',false);
 if(q.reset)reset();
 if(q.mode)setMode(q.mode);
 if('tab' in q)openTab(clamp(Math.round(+q.tab||0),0,3));
 if(q.field&&['none','power','si','drop','temp','current','vias','xtalk','emi'].includes(q.field))field(q.field);
 if('avatar' in q&&!!q.avatar!==s.avatar)setMode('avatar');
 if(['X','Y','Z'].includes(q.axis))s.axis=q.axis;
 for(const k of ['power','copper','pad','dw','dg','dk','route','explode','cut','az','tilt','roll','x','y','z','assembly','jig'])if(Number.isFinite(q[k]))input(k,q[k]);
 for(const k of ['shell','housing','open','ghost','proxy','hdmiBench','cable'])if(k in q)s[k]=!!q[k];
 if([5,10,20].includes(q.rate))s.rate=q.rate;
 if([-1,0,1].includes(q.focus))s.focus=q.focus;
 if(q.zoom>0)s.zoom=clamp(q.zoom,.5,10);
 for(const id of Object.keys(jointLabels))if(Array.isArray(q[id])&&q[id].length===2&&q[id].every(Number.isFinite))s[id]=q[id]['map'](v=>clamp(v,0,100));
 sync();return {ok:true};
}
function execNaturalLanguage(text){
 const t=String(text).trim(),num=+t.match(/[-+]?\d+(\.\d+)?/)?.[0],power=+t.match(/(\d+)\s*(?:W|瓦)/i)?.[1],speed=+t.match(/(20|10|5)\s*G/i)?.[1];
 let out='',newTab=null;
 const rel=(base,v)=>/再|增加|减少|继续|额外/.test(t)?base+v*(/减少/.test(t)?-1:1):v;
 if(!t)return say('请先输入一条中文指令',false);
 if(/重置|恢复默认|复位/.test(t)){reset();return say('已恢复基准姿态和工况')}
 if(/布线|回放|过孔密度/.test(t)){
  Object.assign(s,clean(),pose());
  if(/热点|密度/.test(t))s.field='vias';
  if(t.includes('%'))route(clamp(num,0,100));
  else{run('route');if(/热点|密度/.test(t))s.field='vias'}
  newTab=0;out='双板布线回放 · 按原帖改线时序';
 }else if(/叠层|四层|爆炸|回流|分层/.test(t)){
  const amt=Number.isFinite(num)&&t.includes('%')?rel(s.explode,num):80;
  setMode('explode');s.explode=clamp(amt,0,100);newTab=0;
  out='四层展开 '+fmt(s.explode,0)+'% · 邻层未覆盖 A 24.24 / B 21.15 mm';
 }else if(/剖切|切面|截面/.test(t)){
  const pos=Number.isFinite(num)?rel(s.cut,num):50;
  setMode('section');s.axis=t.toUpperCase().match(/[XYZ]/)?.[0]||'X';s.cut=clamp(pos,0,100);
  out=s.axis+' 轴剖切 '+fmt(s.cut,1)+'%';
 }else if(/骨架|Avatar/i.test(t)){
  if(!s.avatar!==/关闭|隐藏/.test(t))setMode('avatar');out=s.avatar?'电源与高速线骨架已展开':'骨架已关闭';
 }else if(/铝壳|铝合金|散热壳|盖板|触感/.test(t)){
  const on=!/打开|拆除|移除|取下|无壳/.test(t);housing(on);
  if(/满载/.test(t))s.power=100;if(power)input('power',power);
  s.ghost=false;s.shell=on;newTab=2;solve();
  out=on?`盖板温度 A ${fmt(s.results[0].skin)} / B ${fmt(s.results[1].skin)} °C · 触感须实测`:'已切换裸板工况';
 }else if(/阻抗|差分|SuperSpeed|眼图|串扰|Gb/i.test(t)){
  if(speed)s.rate=speed;field(/串扰/.test(t)?'xtalk':'si');newTab=2;s.plot=/串扰/.test(t)?'xtalk':'loss';solve();
  out=`${s.rate} Gb/s · A ${fmt(s.results[0].z)} / B ${fmt(s.results[1].z)} Ω · 长度差 ${fmt(s.results[0].delta,3)} / ${fmt(s.results[1].delta,3)} mm`;
 }else if(/热|温度|温差|满载|功率|电流|压降|IR|铜皮|功耗|仿真|PD|瓦|\d+\s*W/i.test(t)){
  if(power||/满载/.test(t))input('power',power||100);
  if(/裸板|无壳/.test(t))s.shell=false;
  field(/电流密度/.test(t)?'current':/压降|IR/i.test(t)?'drop':'temp');solve();newTab=2;
  const [a,b]=s.results;
  out=s.field==='temp'?`${s.power} W · 关键结温 A ${fmt(a.temp)} / B ${fmt(b.temp)} °C · 相差 ${fmt(Math.abs(a.temp-b.temp))} °C`:`压降 A ${fmt(a.ir,2)} / B ${fmt(b.ir,2)} mV`;
 }else if(/插头|拔出|插入|屏蔽|HDMI/i.test(t)){
  const id=/屏蔽/.test(t)?'shield':/HDMI/i.test(t)?'hdmi':'plug';
  if(id==='shield')housing(true);else setMode('part');
  if(id==='hdmi')s.hdmiBench=true;
  const v=clamp(t.includes('%')?num:/插入|装回/.test(t)?0:100,0,100);
  s[id]=s[id]['map']((x,i)=>/左|A板/i.test(t)&&i||/右|B板/i.test(t)&&!i?x:v);
  out=jointLabels[id]+' 行程 '+v+'%';
 }else if(/旋转|转动|左转|右转|俯角|滚转|倾斜/.test(t)){
  const k=/俯角|倾斜/.test(t)?'tilt':/滚转/.test(t)?'roll':'az';
  const v=(num||15)*(/右|顺时针/.test(t)&&!/逆时针/.test(t)?-1:1);
  input(k,/到|设为/.test(t)?v:s[k]+v);out='姿态角 '+fmt(s[k])+'°';
 }else if(/放大|缩小/.test(t)){s.zoom=clamp(s.zoom*(/放大/.test(t)?1.25:.8),.5,10);out='缩放 '+fmt(s.zoom,2)+'×'}
 else return say('试试「100 W 热力场」「20 Gbps 差分对」「沿 Z 轴剖切」',false);
 if(newTab!==null){s.tab=newTab;$('tools').scrollTop=0}
 sync();return say(out);
}
function getLiveState(){
 const {results,...out}=s;
 return structuredClone({...out,boards:results['map'](q=>Object.fromEntries(Object.entries(q).filter(([k,v])=>typeof v==='number'||v===null)))});
}
const commands={
 temp:()=>field('temp'),vias:()=>{Object.assign(s,clean(),pose());s.field='vias';route(100)},
 solid:()=>change({...clean(),...pose()}),reset,defaults:()=>change({...params}),
 playRoute:()=>run('route'),playSim:()=>run('sim'),playAssembly:()=>run('assembly'),
 stack,proxy:()=>change({proxy:!s.proxy}),part:()=>setMode('part'),
 housing:()=>housing(!s.housing),cable:()=>setMode('part'),hdmi:()=>{setMode('part');change({hdmiBench:true});say('HDMI 为独立尺寸对插座，原板无此端口')},
};
function bind(){
 $('form').onsubmit=e=>{e.preventDefault();execNaturalLanguage($('nl').value);$('nl').value=''};
 $('reply').onclick=()=>$('reply').hidden=true;
 $('reset').onclick=reset;$('drawerToggle').onclick=()=>change({open:!s.open});
 $('fit').onclick=()=>change({...pose(),focus:s.focus});$('top').onclick=()=>change({az:0,tilt:0,roll:0});
 $('back').onclick=()=>change({az:0,tilt:180,roll:0});
 document.addEventListener('click',e=>{
  const btn=e.target.closest('button');if(!btn)return;
  const d=btn.dataset;
  if(d.mode)setMode(d.mode);
  if(d.tab)openTab(+d.tab);
  if(d.focus)change({...pose(),focus:+d.focus});
  if(d.do)commands[d.do]?.();
  if(d.layer){
   const k=+d.layer;if(!['stack','route'].includes(s.view))setMode('explode');
   const a=[...s.layers];a[k]=!a[k];if(!a.some(Boolean))a.fill(true);change({layers:a});
  }
  if(d.axis)change({axis:d.axis,cut:d.axis==='Z'?35:50});
  if(d.nl)execNaturalLanguage(d.nl);
  if(d.power)input('power',+d.power);
  if(d.shell)change({shell:d.shell==='on',housing:false});
  if(d.rate)change({rate:+d.rate});
  if(d.plot)change({plot:d.plot});
  if(d.field)field(d.field);
  if(d.part||d.net){
    const name=d.part||d.net,i=+name[0],id=name.slice(1);
    const sel=d.part?{i,ref:id}:{i,name:app.scene.boards[i].p.meta.nets[+id]};
    const rear=sel.ref&&boards[i].parts.find(q=>q.ref===sel.ref)?.layer==='bottom';
    change({...clean(),...pose(),sel,focus:i,tilt:rear?153:27},true);
  }
 });
 document.addEventListener('input',e=>{
  if(e.target.id==='find')search();
  else if(e.target.dataset.key)input(e.target.dataset.key,+e.target.value);
 });
 let was=mobile();
 addEventListener('resize',()=>{const m=mobile();if(was!==m){was=m;s.open=!m&&!s.cover}sync()});
 addEventListener('keydown',e=>{
  if(e.target.matches('input'))return;
  if(e.key==='Escape')change({...clean(),...pose(),open:!mobile()});
  if(e.key==='ArrowLeft'||e.key==='ArrowRight')change({az:s.az+(e.key==='ArrowLeft'?-5:5)});
 });
}
async function boot(){
 document.body.classList.toggle('cover',cover);
 [mfg,sim,rig]=await Promise.all(['mfg_bundle','sim_bundle','rig']['map'](fetchJSON));
 boards=[mfg.boards.A,mfg.boards.B];channels=[sim.boards.A.si,sim.boards.B.si];
 $('labels').innerHTML=boards['map']((b,i)=>`<button id="board${i}" data-focus="${i}" class="board ${i?'b':''}"><b>${b.board}</b><span><em>${b.name} <small style="display:inline">/ ${i?'Opus 5.6':'Astra 6.3'}</small></em><small>${b.count} 元件　${b.vias} 过孔</small></span></button>`).join('');
 app=await viewer(s,mfg,sim,rig,change);solve();UI();app.paint();bind();
 $('loading').hidden=true;
 window.CANTUS_ENG={ready:true,setMode,applyControlSignal,execNaturalLanguage,getLiveState,inspect:app.inspect};
}
boot().catch(e=>{$('loading').textContent='无法载入工作台 · '+e.message;console.error(e)});



