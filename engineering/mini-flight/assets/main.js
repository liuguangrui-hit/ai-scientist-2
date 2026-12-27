import {defaults,clamp,names,fold,sequence} from './mechanics.js'
import {studio} from './stage.js'
import {model} from './physics.js'
const $=q=>document.querySelector(q),all=q=>[...document.querySelectorAll(q)]
const f=(v,n=1)=>Number.isFinite(v)?v.toFixed(n):'—'
const esc=v=>String(v??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
const read=async name=>{const r=await fetch('./data/'+name+'_bundle.json');if(!r.ok)throw Error(name+' 数据不可用');return r.json()}
async function main(){
 const [sim,mfg]=await Promise.all([read('sim'),read('mfg')])
 const s={...defaults},calc=model(sim,mfg),mobile=matchMedia('(max-width:820px)')
 let ui,live,selected=null,tab=0,timeout,playing='',last='',broad=0
 function notify(msg){
  const o=$('#feedback');o.hidden=false;o.textContent=msg;clearTimeout(timeout);timeout=setTimeout(()=>o.hidden=true,4050)
 }

 function card(title,code,html){return '<div class="ce-card"><div class="heading">'+title+'<em>'+code+'</em></div>'+html+'</div>'}
 const btn=(id,text,type='action')=>'<button data-'+type+'="'+id+'">'+text+'</button>'
 const group=(items,type='action',cls='group')=>'<div class="'+cls+'">'+items.map(([id,n])=>btn(id,n,type)).join('')+'</div>'
 const params={
  front:['前臂平折',0,100,1,'%'],rear:['后臂斜折',0,100,1,'%'],battery:['电池锁扣与滑轨',0,100,1,'%'],
  yaw:['云台偏航',-25,25,1,'°'],roll:['横滚',-15,15,1,'°'],pitch:['俯仰',-15,65,1,'°'],
  wall:['机壳壁厚',.65,1.2,.01,' mm','WALL_MM'],rib:['内筋高度',0,3.6,.1,' mm','RIB_MM'],prop:['桨盘直径',4.2,5.2,.1,' in','PROP_IN'],capacity:['电芯容量',2000,2500,250,' mAh','CAPACITY_MAH'],offset:['云台横移',-4,4,.5,' mm','GIMBAL_OFFSET_MM'],
  alt:['海拔高度',0,4000,100,' m'],wind:['风速',0,12,.1,' m/s'],time:['仿真进度',0,100,1,'%'],explode:['拆解',0,100,1,'%'],layer:['层高进度',0,100,1,'%'],cut:['剖面',-80,80,1,' mm'],
  x:['X',-80,80,1,' mm'],y:['Y',-80,80,1,' mm'],z:['Z',-80,80,1,' mm'],rx:['绕 X',-180,180,1,'°'],ry:['绕 Y',-180,180,1,'°'],rz:['绕 Z',-180,180,1,'°']
 }
 function slider(k,label){
  const [n,min,max,step,u,p]=params[k]
  return '<label class="ctrl"><span class="row"><b>'+(label||n)+(p?'<small>'+p+'</small>':'')+'</b><output data-value="'+k+'"></output></span><input type="range" data-key="'+k+'" aria-label="'+(label||n)+'" min="'+min+'" max="'+max+'" step="'+step+'"></label>'
 }
 const sliders=keys=>keys.split(' ').map(k=>slider(k)).join('')
 const note=t=>'<div class="note">'+t+'</div>'
 const mass='<div class="mass"></div>'+'<div class="note bad">标称 CAD 结构组折算 48.429 g，替换 42.1 g 预算后整机 252.83 g，超出 3.83 g。尚未实称。</div>'
 const toggles=group([['fold','收拢'],['open','展开'],['remove','抽出电池']],'action','slot')
 const safety='<div class="safety"></div>'
 $('#controls').innerHTML=card('整机质量预算','TARGET · 249.0 g',mass)+
  card('关节行程','01 / 03',toggles+sliders('front rear battery')+note('先展前臂，再展后臂。行程末段打开双叶桨。'))+
  card('三轴云台','02 / 03',sliders('yaw pitch roll'))+
  card('运动骨架','03 / 03',group([['avatar','显示骨架'],['proxy','碰撞代理'],['flow','下洗矢量']])+'<div id="clearance" class="note"></div>')+
  card('零件目录','PICK','<input class="query" id="filter" placeholder="查找机壳、电池、云台…" aria-label="搜索零件"><div class="parts"></div>')+
  card('整机姿态','6-DoF',sliders('x y z rx ry rz'))
 $('#design').innerHTML=card('质量与分配','DESIGN',mass)+card('几何与配重','CAD',sliders('wall rib prop capacity offset')+group([['thin','试算 0.65 mm'],['base','恢复默认尺寸']])+note('壁厚与桨径直接改形，容量档按额定比能量估算芯重。以同密度外皮、等效杆体积与桨面积比折算，容量变化不代表实物可装入。'))+card('独立开窗展示件','STATIC','<div class="row">静态装配估算<strong>246.49 g</strong></div>'+note('仅用于静态展示。此变体未做强度与热验证，也未实物称量。上方参数仍以标称预算为基准。'))+card('结构筛查','3 g / 1.2 m',safety)
 $('#simulation').innerHTML=card('环境与构型','BEMT',sliders('wind alt wall')+group([['high','海拔 4000 m'],['wind','风速 10.7 m/s'],['sea','海平面']]))+
  card('续航包络','2S','<div id="aero"></div><div class="polar"></div>')+
  card('三维场与回放','FIELD',group([['none','关闭'],['flow','下洗'],['stress','跌落应力'],['thermal','温度']],'field','slot')+slider('time')+group([['play','播放'],['pause','暂停']])+note('应力按单角跌落载荷比例显示，热场按满载温升时序缩放。下洗箭头仅示意风向与量级。'))+
  card('承载与跌落','FEA',safety)+card('电池与电调','2.2 C / 6.5 W','<div id="thermal"></div>')
 $('#manufacture').innerHTML=card('装配与工艺预览','ASSEMBLY',slider('explode','分解进度')+group([['assemble','分步装配'],['pause','暂停'],['pcb','板件走线']])+slider('layer')+note('层高仅示意壳件构形。走线与支架用于装配教学，生产前需另行复核。'))+
  card('质量明细','BOM','<input class="query" id="bomfilter" aria-label="检索材料明细" placeholder="按名称或材料检索"><div class="bomlist"></div>'+note('整机预算按装配态计算。抽出电池与爆炸视图不改变总预算。'))+
  card('工程文件','DOWNLOADS',mfg.downloads.map(d=>'<a class="dl" href="'+esc(d.href)+'" download title="'+esc(d.description)+'"><span>'+esc(d.label)+'</span><small>'+esc(d.size_human)+' ↓</small></a>').join(''))
 const cardTabs=all('.ce-drawer-body section')
 function panel(open){document.body.classList.toggle('shut',!open);$('#drawer').classList.toggle('collapsed',!open);$('#drawer').inert=!open;$('#toggle').setAttribute('aria-expanded',open);ui?.resize()}
 function choose(i,open=false){
  tab=i;cardTabs.forEach((el,k)=>el.hidden=k!==i);all('.ce-tab').forEach((el,k)=>el.setAttribute('aria-selected',i===k));$('.ce-drawer-body').scrollTop=0
  if(open&&!mobile.matches)panel(true)
 }
 function setMode(id){
  const ids=['orbit','pose','part','explode','section','avatar']
  id=({drag:'part',whole:'pose','6dof':'pose',cut:'section',explosion:'explode',skeleton:'avatar'})[id]||id
  if(!ids.includes(id))return false
  if(s.pcb)ui.view('iso')
  s.mode=id;s.avatar=id==='avatar';s.layer=100;s.pcb=false;s.explode=id==='explode'?s.explode||64:0
  if(id==='section')s.field='none'
  selected=null;playing=''
  return true
 }
 function set(k,v){
  if(!params[k]||!Number.isFinite(+v))return
  const [,min,max,step]=params[k]
  v=+clamp(min+Math.round((+v-min)/step)*step,min,max).toFixed(3)
  if(['front','rear'].includes(k))fold(s,k,v)
  else s[k]=v
  if(k==='layer'){if(s.pcb)ui.view('iso');s.pcb=false;s.avatar=false;s.field='none';s.explode=0;s.mode='orbit'}
  if(k==='explode'){if(s.pcb)ui.view('iso');s.mode='explode';s.avatar=false;s.layer=100;s.pcb=false}
 }
 function pick(id){selected=id;render()}
 function drag(m,x,y){
  const {id,state:p,shift,alt}=m
  if(id==='pose'){
   if(alt){set('rz',p.rz+x*.7);set('z',p.z-y*.5)}
   else if(shift){set('x',p.x+x*.43);set('y',p.y-y*.43)}
   else {set('ry',p.ry+x*.7);set('rx',p.rx+y*.7)}
  }else if(id==='camera'){
   set(shift?'roll':'yaw',(shift?p.roll:p.yaw)+x*.32);set('pitch',p.pitch+y*.36)
  }else if(id==='battery'){
   const {x:u,y:v}=m.rail
   set('battery',p.battery+(Math.hypot(u,v)<15?y:100*(x*u+y*v)/(u*u+v*v)))
  }
  else if(/^(F|R)(L|R)$/.test(id)){
   const start=p.rear>80?p.rear+80:p.front<80?p.front:p.rear+80
   const amount=Math.sign(start<90?1:-1)*Math.hypot(x,y)*(id[0]==='F'?1.85:1.25)
   sequence(s,(start+amount)/180)
  }else{s.explode=clamp(p.explode-y*.57,0,100)}
  render()
 }
 ui=studio(sim,s,drag,pick,notify)
 const tones=['#659ca9','#80c5b1','#508384','#a4aeb9','#0fb59b','#bfad89']
 const stat=(k,v,u='',bad=false)=>'<span>'+k+'<strong class="'+(bad?'bad':'')+'">'+v+' <small>'+u+'</small></strong></span>'
 const row=(k,v,bad=false)=>'<div class="row data-row"><span>'+k+'</span><strong class="'+(bad?'bad':'')+'">'+v+'</strong></div>'
 const stats=t=>'<div class="stats">'+t+'</div>'
 function bom(){
  const key=$('#bomfilter').value.trim().toLowerCase()
  const opened=all('.bomlist details[open]').map(d=>d.dataset.g)
  $('.bomlist').innerHTML=Object.entries(live.groups).map(([group,g])=>{
   const rows=live.bom.filter(r=>r.group===group&&(group+r.name+r.material+r.id).toLowerCase().includes(key))
   return rows.length?'<details data-g="'+group+'" '+(key||opened.includes(group)?'open':'')+'><summary>'+group+'<span>'+f(g)+' g</span></summary>'+rows.map(r=>row(esc(r.name)+' ×'+r.qty,f(r.g)+' g')).join('')+'</details>':''
  }).join('')||'没有匹配项'
 }
 function parts(){
  const key=$('#filter').value.trim()
  $('.parts').innerHTML=Object.entries(names).filter(([id,n])=>(id+n).includes(key)).map(([id,n])=>btn(id,n,'part')).join('')||'没有匹配项'
 }
 function massHtml(){
  const v=live,entries=Object.entries(v.groups),max=Math.max(v.mass,mfg.limit_g)
  return '<div class="mass-row"><b>'+f(v.mass)+' <i>g</i></b><span class="'+(v.margin<0?'bad':'')+'">'+(v.margin<0?'超出 ':'余量 ')+f(Math.abs(v.margin))+' g</span></div>'+
   '<div class="swatches">'+entries.map(([k,m],i)=>'<span style="background:'+tones[i]+';width:'+100*m/max+'%" title="'+k+'"></span>').join('')+'</div>'+
   '<div class="breakdown">'+entries.map(([k,m],i)=>'<div class="row"><i style="background:'+tones[i]+'"></i>'+k+'<strong>'+f(m)+'</strong></div>').join('')+'</div>'+
   note('单位 g · 249.0 g 为项目上限，适用规则须按地区和用途核实。')
 }
 function polar(){
  const rows=live.curve,lo=Math.floor(Math.min(...rows.map(r=>r.powerW))-1),hi=Math.ceil(Math.max(...rows.map(r=>r.powerW))+1)
  const x=v=>26+v/rows.at(-1).speed*244,y=v=>82-(v-lo)/(hi-lo)*68
  const points=rows.map(r=>x(r.speed)+','+y(r.powerW)).join(' ')
  return '<svg viewBox="0 0 286 110" aria-label="标称构型功率曲线"><g font-size="10" fill="#8ea59f"><text x="0" y="16">'+hi+'</text><text x="0" y="85">'+lo+'</text><text x="0" y="48">W</text><text x="23" y="99">0</text><text x="257" y="99">16</text><text x="116" y="102">空速 m/s</text></g><path stroke="#3c5254" d="M26 14V82H270M26 48H270" fill="none"/><path stroke="#e8ae55" stroke-dasharray="3 2" d="M'+x(s.wind)+' 14V82"/><polyline stroke="#36d0b1" stroke-width="1.8" fill="none" points="'+points+'"/></svg>'+note('标称 246.5 g、4.7 in 的功率极曲线。橙线为风速，表格为当前构型。')
 }
 function render(){
  live=calc(s)
  const v=live,a=v.a,t=sim.thermal
  broad=ui.update(v,selected)
  const mode=s.mode
  if(last!==mode){
   last=mode
   const el=$('#micro')
   el.innerHTML=mode==='explode'?slider('explode'):mode==='section'?group([['X','X'],['Y','Y'],['Z','Z']],'axis','mini')+slider('cut'):''
   el.hidden=!el.innerHTML
  }
  const hints={orbit:'旋转观察 · 滚轮缩放',pose:'拖动旋转 · Shift 平移 · Alt 控制深度与横滚',part:'拖动机臂、上盖、电池或云台',explode:'滑动拆解 · 拖动旋转视角',section:'选择切面 · 滑动剖开机身',avatar:'运动骨架 · 质心与桨盘'}
  $('#modeHint').textContent=hints[mode];$('#massKpi').textContent=f(v.mass)+' g';$('#marginKpi').textContent=f(v.margin)+' g'
  $('#flightKpi').textContent=a.cruiseFeasible?f(v.cruise)+' min':'超出功率'
  for(const k of ['massKpi','marginKpi'])$('#'+k).classList.toggle('bad',v.margin<0)
  const warn=$('#warning');warn.hidden=v.margin>=0;warn.textContent='超出 249.0 g · +'+f(-v.margin)+' g'
  all('.mass').forEach(o=>o.innerHTML=massHtml())
  all('[data-key]').forEach(o=>{
   const k=o.dataset.key,[,min,max,step,u]=params[k]
   o.value=s[k];o.style.setProperty('--fill',100*(s[k]-min)/(max-min)+'%')
   o.closest('label').querySelector('output').textContent=f(s[k],step===.01?2:step<1?1:0)+u
  })
  all('[data-mode]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.mode===mode))
  for(const [key,value] of Object.entries({axis:s.axis,part:selected,field:s.field}))all('[data-'+key+']').forEach(b=>b.classList.toggle('active',b.dataset[key]===value))
  for(const k of ['avatar','proxy','pcb','flow'])all('[data-action="'+k+'"]').forEach(b=>b.classList.toggle('active',k==='flow'?s.field==='flow':s[k]))
  $('#clearance').textContent='BVH 粗筛 '+broad+' 对候选 · 质心 XYZ ('+v.center.map(x=>f(x)).join(', ')+') mm。仅装配态估算，候选重叠须以网格复核。'
  all('.safety').forEach(el=>el.innerHTML=stats(stat('屈曲筛查',f(v.buckling,2),'×',v.buckling<2.8)+stat('3 g 安全系数',f(v.sf3g,2),'',v.sf3g<1.8)+stat('1.2 m 跌落系数',f(v.sfDrop,2),'',v.sfDrop<1.8)+stat('前臂根部',f(v.armMPa),'MPa',v.armMPa>45))+
   note('相对 1.20 mm 无筋杆件减重 '+f(v.f.savingPct)+'%。框架与机臂峰值 '+f(v.dropMPa)+' MPa。'+(s.wall<.8?'薄壁敏感，需复核局部稳定性。':'')+(v.sfDrop<1.8?'跌落裕量不足，屈服后线弹性外推失效。':'')))
  $('#aero').innerHTML=stats(stat('定点悬停',a.hoverFeasible?f(v.hover):'不可行','min')+stat('经济巡航',a.cruiseFeasible?f(v.cruise):'不可行','min',v.cruise<30)+stat('推重比',f(v.thrust,2),'×',v.thrust<1.45)+stat('悬停输入',f(a.hoverW),'W'))+
   note('盘载 '+f(a.diskLoading)+' N/m² · Re '+f(a.Re,0)+(v.clipped?' · 质量超出网格，已限幅':''))
  $('.polar').innerHTML=polar()
  $('#thermal').innerHTML=stats(stat('电芯稳态',f(t.cellC,2),'°C',t.cellC>=52)+stat('电调稳态',f(t.escC,2),'°C'))+
   row('正常负载 · '+v.t.s+' s',f(v.t.cellC)+' °C')+row('异常热边界 · 相邻电芯',f(v.t.neighborC)+' °C')+
   row('隔热肋延迟至 80 °C',t.delayS===null?'未穿越阈值':t.delayS+' s')+note('热网络固定使用 2250 mAh 的边界。异常工况为阈值筛查，不预测真实热失控。')
  if(tab===3)bom()
 }
 function reset(){
  Object.assign(s,defaults);selected=null;playing='';ui.view('iso');choose(0)
  $('#filter').value='';$('#bomfilter').value='';parts();$('#feedback').hidden=true
 }
 function animate(type){
  if(playing)return
  playing=type
  let start=performance.now()
  if(type==='assemble'){setMode('explode');playing=type;s.explode=100}
  if(type==='play'&&s.field==='none')s.field='thermal'
  let previous=-1
  function step(now){
   if(playing!==type)return
   const v=Math.floor(clamp((now-start)/(type==='play'?11000:6500))*100)
   if(v!==previous){
    if(type==='play')s.time=v
    else s.explode=100-v
    render();previous=v
   }
   if(v===100)playing=''
   else requestAnimationFrame(step)
  }
  requestAnimationFrame(step)
 }
 function act(k){
  if(k!=='play'&&k!=='assemble')playing=''
  switch(k){
   case 'open': sequence(s,1);s.battery=0;break
   case 'fold': sequence(s,0);break
   case 'avatar':s.avatar=!s.avatar;s.mode=s.avatar?'avatar':'orbit';break
   case 'proxy':s.proxy=!s.proxy;break
   case 'flow':s.field=s.field==='flow'?'none':'flow';break
   case 'remove':s.battery=s.battery?0:100;ui.view('rear');break
   case 'thin':s.wall=.65;break
   case 'base':for(const k of ['wall','rib','prop','capacity','offset'])s[k]=defaults[k];break
   case 'high':s.alt=4000;break
   case 'wind':s.wind=10.7;s.field='flow';break
   case 'sea':s.wind=0;s.alt=0;break
   case 'pcb':s.layer=100;s.pcb=!s.pcb;s.field='none';s.mode='orbit';s.avatar=false;s.explode=0;ui.view(s.pcb?'pcb':'iso');break
   case 'assemble':case 'play':animate(k);break
  }
 }
 function runSignal(cmd){
  if(typeof cmd==='string')return natural(cmd)
  if(!cmd||typeof cmd!=='object')return false
  if(cmd.mode)setMode(cmd.mode)
  if(cmd.action)act(cmd.action)
  const data=cmd.key?{[cmd.key]:cmd.value}:cmd
  for(const [k,v] of Object.entries(data)){
   if(Object.hasOwn(params,k))set(k,cmd.delta?s[k]+Number(v):v)
   if(k==='field'&&['thermal','flow','stress','none'].includes(v))s.field=v
   if(k==='axis'&&['X','Y','Z'].includes(v))s.axis=v
   if(k==='avatar'||k==='proxy')s[k]=Boolean(v)
  }
  render();return true
 }
 function natural(text){
  const t=String(text).trim().replace(/[，、。！]/g,' ')
  const numbers=t.match(/[\d]+(?:\.\d+)?/g)?.map(Number)||[]
  const value=numbers.at(-1)
  let msg='',ok=true
  const measure=(pattern,fallback)=>{const m=t.match(pattern);return m?Number(m[1]):fallback}
  const adj=(k,v)=>{set(k,/增加|增大|再加|加大|调高|升高|再升|再转|减少|降低|再减|减小|调低/.test(t)?s[k]+(/减少|降低|再减|减小|调低/.test(t)?-v:v):v)}
  if(/重置|恢复默认|初始状态/.test(t)){reset();msg='已恢复标称装配状态'}
  else if(/爆炸|分解|拆解/.test(t)){setMode('explode');set('explode',value??65);msg='拆解 '+s.explode+'%'}
  else if(/剖切|剖开|切面|截面/.test(t)){setMode('section');s.axis=t.match(/[xyz]/i)?.[0].toUpperCase()||'X';set('cut',measure(/(-?\d+(\.\d+)?)\s*(?:mm|毫米)/,0));msg='沿 '+s.axis+' 轴剖切 '+s.cut+' mm'}
  else if(/骨架|Avatar/i.test(t)){setMode(/隐藏|关闭/.test(t)?'orbit':'avatar');msg=s.avatar?'已显示骨架、桨盘与装配质心':'已关闭骨架'}
  else if(/壁厚|减薄|加厚|薄壁.*屈曲/.test(t)&&!/跌落/.test(t)){
   const n=measure(/(?:至|到|设为|改为)\s*(\d+(?:\.\d+)?)/,value??.65)
   adj('wall',n);setMode('section');s.axis='Z';s.cut=0;choose(1,true)
   const v=calc(s);msg='壁厚 '+f(s.wall,2)+' mm · 屈曲筛查 '+f(v.buckling,2)+(v.buckling<2.8?' 不足':' 达标')+' · 跌落系数 '+f(v.sfDrop,2)
  }else if(/跌落|应力|拓扑/.test(t)){setMode('orbit');s.field='stress';s.time=100;choose(2,true);const v=calc(s);msg='1.2 m 单角跌落 · 前臂 '+f(v.armMPa)+' MPa · 杆件减重 '+f(v.f.savingPct)+'%'}
  else if(/电池|电芯|温升|隔热/.test(t)){
   setMode('orbit');s.battery=/插入|装入|装回/.test(t)?0:100;s.field=/温升|温度|隔热|热/.test(t)?'thermal':'none';s.time=100;ui.view('rear');choose(s.field==='thermal'?2:0,true)
   msg=(s.battery?'电池已抽出':'电池已归位')+' · 电芯稳态 '+f(sim.thermal.cellC,2)+' °C · 隔热延迟 '+(sim.thermal.delayS??'—')+' s'
  }else if(/风|悬停|海拔|下洗|巡航/.test(t)){
   setMode('orbit');s.field='flow';sequence(s,1);s.battery=0
   if(/风/.test(t))adj('wind',measure(/(\d+(?:\.\d+)?)\s*(?:m\/s|米每秒|米\/秒)/,numbers[0]??10.7))
   if(/海拔/.test(t))adj('alt',measure(/海拔\D*(\d+)/,value??4000))
   choose(2,true);const v=calc(s);msg='风速 '+f(s.wind)+' m/s · 悬停 '+f(v.hover)+' min · 巡航 '+f(v.cruise)+' min'
  }else if(/云台|偏航|俯仰|横滚/.test(t)){
   const k=/俯仰/.test(t)?'pitch':/横滚/.test(t)?'roll':'yaw'
   adj(k,(value??10)*(/左|向上/.test(t)?-1:1));msg=params[k][0]+' '+s[k]+'°'
  }else if(/收拢|收起|折叠|展开|重量|克重|余量|质量/.test(t)){
   setMode('orbit');s.field='none';act(/展开|质量|余量|克重/.test(t)?'open':'fold');choose(0,true);ui.view('iso')
   msg=(s.front?'已展开':'已收纳')+' · '+f(live.mass)+' g · 余量 '+f(live.margin)+' g'
  }else if(/拖拽|零件/.test(t)){setMode('part');msg='按住部件拖动'}
  else if(/轨道|观察/.test(t)){setMode('orbit');msg='轨道视角'}
  else{ok=false;msg='可尝试“展开机臂”“壁厚调至 0.65 mm”或“演示跌落”'}
  render();notify(msg);return ok
 }
 $('#toggle').onclick=()=>panel(document.body.classList.contains('shut'))
 $('#reset').onclick=()=>{reset();render();if(mobile.matches)panel(false)}
 $('.ce-nl-bar').onsubmit=e=>{e.preventDefault();if(natural($('#command').value))$('#command').value='';$('#command').blur()}
 $('#filter').oninput=parts;$('#bomfilter').oninput=bom
 all('.ce-tab').forEach((el,k)=>el.onclick=()=>{choose(k);if(k===3)bom()})
 document.addEventListener('input',e=>{
  const k=e.target.dataset.key;if(!k)return
  playing='';set(k,e.target.value);render()
 })
 document.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return
  const d=b.dataset
  if(d.mode){setMode(d.mode);if(mobile.matches)panel(false)}
  else if(d.field){s.field=d.field;s.layer=100;s.pcb=false;s.time=100}
  else if(d.action)act(d.action)
  else if(d.part){selected=selected===d.part?null:d.part;if(selected==='battery')ui.view('rear');if(selected==='camera')ui.view('iso')}
  else if(d.axis)s.axis=d.axis
  else if(d.view)ui.view(d.view)
  else if(d.cmd){natural(d.cmd);return}
  else return
  render()
 })
 mobile.addEventListener('change',()=>panel(!mobile.matches));panel(!mobile.matches);parts();choose(0);render();ui.draw()
 $('#loading').hidden=true
 const getLiveState=()=>({...s,selected,tab,webgl2:ui.webgl2,playing,broad,mass:live.mass,margin:live.margin,hover:live.hover,cruise:live.cruise,sfDrop:live.sfDrop,buckling:live.buckling})
 window.CANTUS_ENG={execNaturalLanguage:natural,applyControlSignal:runSignal,getLiveState,setMode(id){const ok=setMode(id);render();return ok},projectPart:ui.projectPart}
 document.body.dataset.ready='true'

 }
main().catch(error=>{
 $('#loading').textContent='工作台加载失败 · '+error.message
 console.error(error)
})

