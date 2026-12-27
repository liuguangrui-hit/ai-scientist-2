import * as T from './three.module.min.js'
import {RoundedBoxGeometry} from './RoundedBoxGeometry.js'
import {RoomEnvironment} from './RoomEnvironment.js'
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s))
const el=(tag,cls,label)=>{const t=document.createElement(tag);t.className=cls;t.textContent=label;return t}
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)), deg=T.MathUtils.degToRad, rad=T.MathUtils.radToDeg
const round=(v,n=1)=>Number.isFinite(v)?v.toFixed(n):'—', V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z)
const cover=new URLSearchParams(location.search).has('cover'),mobile=window.matchMedia('(max-width:820px)')
const modes=['orbit','body','part','explode','section','avatar'],modeText=['轨道视角','整机 6-DoF','零件拖拽','爆炸拆解','实时剖切','骨架 Avatar']
const tabs=['操控与骨架','参数化建模','多物理仿真','制造与下载']
const legs=['FL','FR','RL','RR'],names=['左前','右前','左后','右后']
const initial=()=>({mode:'orbit',tab:0,roll:0,pitch:0,yaw:0,x:0,y:0,z:0,avatar:false,proxies:false,axis:'X',section:0,explode:0,stance_mm:600,hip_mm:260,armor_mm:8,fin_mm:40,payload_kg:15,angle:0,terrain:'side',ambient:40,field:'off',playing:false,frame:0,active:0,selected:'',slice:0,cnc:false,auto:true,assembly:false,partOffsets:legs.map(()=>[0,0,0])})
const s=initial(),L={};let data,mfg,ready=false,stats,resizePending=true,dirty=true,feedback
const refresh=()=>{dirty=true}
const speak=t=>{const f=$('#feedback');f.hidden=false;f.textContent=t;clearTimeout(feedback);feedback=setTimeout(()=>{f.hidden=true},3600);return t}
const card=(title,tag,body)=>'<div class="ce-card"><div class="ce-card-title">'+title+'<small>'+tag+'</small></div>'+body+'</div>'
const ctl=(id,label,min,max,step,unit='',code=false)=>'<label><span class="split"><span>'+label+(code?' <code>'+id+'</code>':'')+'</span><output data-out="'+id+'" data-unit="'+unit+'"></output></span><input type="range" aria-label="'+label+'" min="'+min+'" max="'+max+'" step="'+step+'" data-key="'+id+'"></label>'
const btn=(id,label)=>'<button data-act="'+id+'">'+label+'</button>'
const row=(...items)=>'<div class="row">'+items.join('')+'</div>'
const hint=t=>'<p>'+t+'</p>'
const split=(title,id)=>'<div class="split">'+title+'<strong id="'+id+'"></strong></div>'
const section=i=>$$('.ce-drawer-body section')[i]
const chooser=(key,items)=>row(...Object.entries(items).map(([k,v])=>'<button data-group="'+key+'" data-value="'+k+'">'+v+'</button>'))
function layout(){
if(cover)document.body.classList.add('cover')
drawer(!mobile.matches&&!cover)
tabs.forEach((label,i)=>{let t=el('button','ce-tab',label);t.onclick=()=>tab(i);$('.ce-tabs').append(t)})
modes.forEach((item,i)=>{let b=el('button','ce-mode-btn',modeText[i]);b.dataset.mode=item;b.onclick=()=>setMode(item);$('.ce-mode-bar').append(b)})
section(0).innerHTML=card('姿态控制','BODY / 06',hint('拖动背景环视。切至零件拖拽后拉动足端解算三轴关节，拖机身可调平。')+row(btn('level','重心调平'),btn('wide','低宽站姿'),btn('normal','常规站姿'))+ctl('roll','横滚',-18,18,.5,'°')+ctl('pitch','俯仰',-18,18,.5,'°')+ctl('yaw','偏航',-180,180,1,'°')+row(btn('reset','整机重置'),btn('home','相机复位')))+
card('关节与支撑','KINEMATICS / 12',chooser('active',{0:'左前',1:'右前',2:'左后',3:'右后'})+ctl('dx','前后',-70,70,1,' mm')+ctl('dy','外展',-60,60,1,' mm')+ctl('dz','抬足',0,95,1,' mm')+split('髋展 / 髋屈 / 膝屈','angles')+row(btn('avatar','骨架与稳定锥'),btn('proxies','碰撞代理'))+split('腿间包围体','collision'))+
card('部件定位','SELECTION', '<input type="search" placeholder="检索装甲、密封圈或关节" id="part-search"><div id="parts"></div>')
section(1).innerHTML=card('结构尺寸','CAD / mm',ctl('stance_mm','足端跨距',440,640,2,' mm',true)+ctl('hip_mm','髋高',240,320,2,' mm',true)+ctl('armor_mm','护板厚度',6,12,.25,' mm',true)+ctl('fin_mm','翅片高度',30,50,1,' mm',true)+ctl('payload_kg','顶部载荷',0,20,.5,' kg',true)+row(btn('defaults','恢复设计尺寸')))+
card('设计响应','ESTIMATE','<div id="design" class="stat"></div>'+hint('临界角按足印与重心估算。护板安全系数按板弯曲应力的厚度平方律作局部外推。温度在求解样本间内插，变型需重新求解。'))
section(2).innerHTML=card('工况设置','SOLVER MATRIX',chooser('terrain',{side:'侧坡',climb:'纵坡',rock:'碎石'})+ctl('angle','坡度',0,40,1,'°')+ctl('payload_kg','载荷',0,20,.5,' kg')+ctl('ambient','环境温度',20,45,1,' °C')+row(btn('auto','坡度自适应'),btn('playing','回放实算步态'))+hint('变动坡度时自动展宽并降低髋高。回放选用最近的有时序样本。'))+
card('动力响应','MuJoCo','<div id="response" class="stat"></div><canvas id="chart" width="560" height="176"></canvas><p id="sample"></p><p id="warn"></p>')+
card('场分布','50 J / 140 W',chooser('field',{off:'关闭',impact:'护板',hip:'髋座',thermal:'温度'})+'<div id="scale"><div id="legend"></div><div class="split" id="extrema"></div></div><div id="physical" class="stat"></div>'+hint('护板显示跨中 100 mm 试件，非基准厚度按弯曲比例折算。热图在 12 组壁面温度场之间逐点插值，色标随工况调整。阈值只用于设计筛查。'))
section(3).innerHTML=card('装配与加工预览','PROCESS',row(btn('assembly','播放装配'),btn('cnc','刀路预览'))+ctl('explode','拆解进度',0,100,1,'%')+ctl('slice','1:2 护板切片',0,100,1,'%')+hint('切片显示半尺寸护板的逐层成形过程。刀位线为预览，实机操作前须复核。'))+
card('分级物料表','BOM','<input type="search" placeholder="按编号、名称、材料或总成检索" id="bom-search"><div id="bom"></div>'+split('筛选小计','subtotal'))+
card('交付文件','DOWNLOAD','<div id="downloads"></div>')
for(const d of mfg.downloads){
 const a=el('a','','');a.href=d.href;a.download=d.filename;a.title=d.description
 const box=el('div','','');box.append(el('b','',d.label),el('small','',d.badge));a.append(box,el('span','',d.size_human+' ↓'));$('#downloads').append(a)
}
$('#part-search').oninput=parts;$('#bom-search').oninput=bom;parts();bom()
$('#reset').onclick=reset;$('#toggle').onclick=()=>drawer(document.body.classList.contains('shut'))
$('.ce-nl-bar').onsubmit=e=>{e.preventDefault();const input=$('.ce-nl-bar input');if(input.value.trim()){natural(input.value);input.value='';input.blur()}}
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const a=b.dataset
 if(a.run)natural(a.run)
 else if(a.group)adjust(a.group,a.group==='active'?+a.value:a.value)
 else if(a.act)action(a.act)
})
document.addEventListener('input',e=>{if(e.target.dataset.key)adjust(e.target.dataset.key,+e.target.value)})
mobile.addEventListener('change',()=>drawer(!mobile.matches))
}
function parts(){
 const q=$('#part-search').value.trim().toLowerCase(),g=$('#parts');g.replaceChildren()
 for(const [key,v] of Object.entries(L)){if(!(v.label+key).toLowerCase().includes(q))continue;let b=el('button','',v.label);b.dataset.select=key;b.onclick=()=>{s.selected=key;refresh()};b.style.margin='2px';g.append(b)}
}
function bom(){
 const q=$('#bom-search').value.trim().toLowerCase(),box=$('#bom');box.replaceChildren();let total=0
 for(const x of mfg.bom||[])if([x.id,x.name,x.group,x.material].join(' ').toLowerCase().includes(q)){const r=el('div','split',''),d=el('div','','')
 d.append(el('div','',x.name+' ×'+x.qty),el('small','',x.group+' · '+x.material));r.append(d,el('strong','',round(+x.mass_kg,3)+' kg'));box.append(r);total+=+x.mass_kg}
 $('#subtotal').textContent=round(total,3)+' kg'
}
function drawer(open){document.body.classList.toggle('shut',!open);$('.ce-drawer').classList.toggle('collapsed',!open);$('#toggle').setAttribute('aria-expanded',open);resizePending=dirty=true}
function tab(i){s.tab=i;$$('.ce-tab').forEach((e,j)=>{e.classList.toggle('active',j===i);e.setAttribute('aria-selected',j===i);section(j).hidden=j!==i});$('.ce-drawer-body').scrollTop=0;refresh()}

const limits={roll:[-18,18],pitch:[-18,18],yaw:[-180,180],x:[-300,300],y:[-300,300],z:[0,200],stance_mm:[440,640],hip_mm:[240,320],armor_mm:[6,12],fin_mm:[30,50],payload_kg:[0,20],angle:[0,40],ambient:[20,45],explode:[0,100],section:[-330,330],dx:[-70,70],dy:[-60,60],dz:[0,95],slice:[0,100],active:[0,3]}
const bools=['avatar','proxies','auto','cnc','playing','assembly']
function setMode(value){
 let mode=typeof value==='number'?modes[value]:modes[modeText.indexOf(value)]||value
 if(!modes.includes(mode))return false
 if(mode==='avatar'){s.avatar=!s.avatar;s.mode=s.avatar?'avatar':'orbit'}else s.mode=mode
 if(mode!=='explode'){s.explode=0;s.assembly=false}else if(!s.explode)s.explode=55
 if(mode==='section')s.section=0
 s.cnc=false;s.slice=0;s.playing=false;s.frame=0
 const t=$('#tools');t.hidden=!['body','part','explode','section'].includes(mode)
 t.innerHTML=mode==='explode'?ctl('explode','展开',0,100,1,'%'):mode==='section'?['X','Y','Z'].map(k=>'<button data-group="axis" data-value="'+k+'">'+k+'</button>').join('')+ctl('section','位置',-330,330,1,' mm'):mode==='part'?'拖足端调三轴 · 拖机身调平 · Shift 调深度':mode==='body'?'拖移平面 · Shift 升降 · 右键旋转 · 滚轮偏航':''
 refresh();return true
}
function reset(){Object.assign(s,initial());setMode('orbit');tab(0);home();refresh()}
function posture(wide){s.stance_mm=wide?600:440;s.hip_mm=wide?260:320;s.partOffsets=initial().partOffsets;s.pitch=s.roll=0;s.auto=false;s.playing=false;s.frame=0}
function action(key){
 if(key==='reset')reset()
 else if(key==='home')home()
 else if(key==='level'){s.pitch=s.terrain==='climb'?-Math.min(18,s.angle):0;s.roll=s.terrain==='side'?-Math.min(18,s.angle):0;s.z=0}
 else if(key==='defaults'){const n=initial();for(const k of ['stance_mm','hip_mm','armor_mm','fin_mm','payload_kg','partOffsets'])s[k]=n[k]}
 else if(key==='normal'||key==='wide')posture(key==='wide')
 else if(bools.includes(key))adjust(key,!s[key])
 refresh()
}
function adjust(k,v){
 if(k==='mode')return setMode(v)
 if(k==='tab'){if(Number.isInteger(+v)&&v>=0&&v<4)tab(+v);return}
 if(k in limits){if(!Number.isFinite(+v))return;v=clamp(+v,...limits[k])}
 else if(!(bools.includes(k)||['axis','terrain','field'].includes(k)))return false
 if(k==='axis'&&!['X','Y','Z'].includes(v)||k==='terrain'&&!['side','climb','rock'].includes(v)||k==='field'&&!['off','thermal','hip','impact'].includes(v))return false
 if(['dx','dy','dz'].includes(k)){s.partOffsets[s.active][['dx','dy','dz'].indexOf(k)]=v;s.selected='foot'+s.active}
 else s[k]=k==='active'?Math.round(v):v
 if(['angle','payload_kg','terrain','hip_mm','stance_mm','dx','dy','dz','pitch','roll'].includes(k)){s.playing=false;s.frame=0}
 if(k==='hip_mm'||k==='stance_mm')s.auto=false
 if(s.terrain==='rock')s.angle=0
 if((k==='angle'||k==='auto'||k==='terrain')&&s.auto){const r=s.terrain==='rock'?1:clamp(s.angle/35,0,1);s.stance_mm=440+160*r;s.hip_mm=320-60*r}
 if(k==='assembly'&&v){s.explode=100;setMode('explode');s.assembly=true}
 if(k==='explode'&&s.mode!=='explode'){setMode('explode');s.explode=v}
 if(k==='explode')s.assembly=false
 if(k==='slice'&&v){s.cnc=false;s.playing=false;s.assembly=false}
 if(k==='cnc'&&v){s.slice=0;s.playing=false;s.assembly=false}
 if(k==='playing'&&v){s.explode=0;s.assembly=false;s.avatar=true}
 if(k==='field'&&v!=='off'){s.avatar=false;s.selected='';s.explode=0;s.assembly=false}
 refresh();return true
}
function signal(cmd){
 if(typeof cmd==='string')return natural(cmd)
 if(!cmd||typeof cmd!=='object')return false
 if(cmd.key)adjust(cmd.key,'delta'in cmd?current(cmd.key)+cmd.delta:cmd.value)
 else for(const [k,v] of Object.entries(cmd))adjust(k,v)
 return live()
}
const current=k=>['dx','dy','dz'].includes(k)?s.partOffsets[s.active][['dx','dy','dz'].indexOf(k)]:s[k]
function natural(t){
 t=String(t).trim();let answer='',n=Number(t.match(/[-+]?\d+(?:\.\d+)?/)?.[0]),a=+(t.match(/(\d+(?:\.\d+)?)\s*(?:度|°)/)?.[1]||0)
 let relative=/增加|加大|加高|再|减少|降低|减小|多|少|向上|向下/.test(t),sign=/减少|降低|减小|少|向下|再减|再降/.test(t)?-1:1
 if(/重置|恢复默认|复位/.test(t)){reset();answer='已恢复设计姿态'}
 else if(/侧坡|侧倾|抗侧翻/.test(t)){setMode('orbit');posture(true);s.terrain='side';adjust('angle',/度|°/.test(t)?a:35);s.avatar=true;s.field='off';tab(2);answer='低宽姿态 · '+s.angle+'° 侧坡 · 显示重心与稳定锥'}
 else if(/纵坡|爬升|爬坡|上坡|陡坡/.test(t)){setMode('orbit');posture(true);s.terrain='climb';adjust('payload_kg',+(t.match(/(\d+)\s*(?:公斤|kg)/i)?.[1]||15));adjust('angle',a||30);s.field='off';s.avatar=false;tab(2);answer=s.payload_kg+' kg · '+s.angle+'° 纵坡 · 峰值与 RMS 校核'}
 else if(/落石|撞击|应力|冲击/.test(t)){setMode('orbit');adjust('field',/髋/.test(t)?'hip':'impact');adjust('angle',0);tab(2);home();polar=.91;zoom=1.15;answer='50 J 顶板 / 三腿支撑 · 等效应力'}
 else if(/温度|热场|温升|满载工况|140\s*W/i.test(t)){setMode('orbit');adjust('field','thermal');if(a)adjust('ambient',a);tab(2);home();answer='密闭壳体 · 140 W · 环境 '+s.ambient+' °C'}
 else if(/爆炸|拆开|拆解|密封圈|O\s*形圈/.test(t)){s.field='off';s.avatar=false;setMode('explode');adjust('explode',/%/.test(t)?n:78);s.selected='seal';tab(0);home();answer='拆解 '+s.explode+'% · 双道密封与电池底舱'}
 else if(/剖切|剖面/.test(t)){setMode('section');s.axis=t.toUpperCase().match(/[XYZ]/)?.[0]||'X';if(Number.isFinite(n))adjust('section',n);answer=s.axis+' 轴剖面 · '+s.section+' mm'}
 else if(/骨架|稳定锥/.test(t)){s.avatar=!/关闭|隐藏/.test(t);answer=s.avatar?'已显示骨架与支撑锥':'已收起骨架'}
 else {
 const match=Object.entries({dx:/前伸|前移|后移|后退/,dy:/外展|内收/,dz:/抬足|抬高|抬起|放低|脚|足端/,pitch:/俯仰/,roll:/横滚/,yaw:/偏航/,payload_kg:/载荷|负载/,stance_mm:/足距|站宽|跨距/,hip_mm:/髋高|重心高度/,fin_mm:/翅片/,armor_mm:/板厚|壁厚/}).find(([,r])=>r.test(t))
 if(match&&Number.isFinite(n)){const k=match[0],i=names.findIndex(name=>t.includes(name));if(i>=0)s.active=i
 if(/后移|后退|内收|放低/.test(t))sign=-1
 adjust(k,(relative?current(k):0)+sign*n);answer=match[1].exec(t)[0]+' '+round(current(k))+(k==='payload_kg'?' kg':/pitch|roll|yaw/.test(k)?'°':' mm')}
 }
 refresh();return speak(answer||'请指定坡度、载荷、撞击、温度或拆解工况')
}
function sync(){
 for(const e of $$('[data-key]')){e.value=current(e.dataset.key);if(e.dataset.key==='angle')e.disabled=s.terrain==='rock'}
 for(const e of $$('[data-out]'))e.textContent=+round(current(e.dataset.out),2)+e.dataset.unit
 for(const e of $$('[data-mode]'))e.classList.toggle('active',e.dataset.mode==='avatar'?s.avatar:s.mode===e.dataset.mode)
 for(const e of $$('[data-group]'))e.classList.toggle('active',String(s[e.dataset.group])===e.dataset.value)
 for(const e of $$('[data-act]'))if(bools.includes(e.dataset.act)){e.setAttribute('aria-pressed',!!s[e.dataset.act]);if(e.dataset.act==='playing')e.textContent=s.playing?'暂停回放':'回放实算步态'}
 for(const e of $$('[data-select]'))e.classList.toggle('active',s.selected===e.dataset.select)
}

function bracket(rows,key,x){
 const xs=[...new Set(rows.map(r=>r[key]))].sort((a,b)=>a-b)
 const l=xs.filter(v=>v<=x).pop()??xs[0],h=xs.find(v=>v>=x)??xs.at(-1)
 return l===h?[[l,1]]:[[l,(h-x)/(h-l)],[h,(x-l)/(h-l)]]
}
function blend(rows,dims,keys){
 const out=Object.fromEntries(keys.map(k=>[k,0]))
 function sample(rs,i,f){
 if(i>=dims.length){for(const k of keys)out[k]+=f*rs[0][k];return}
 const [key,x]=dims[i]
 for(const [v,w] of bracket(rs,key,x))sample(rs.filter(r=>r[key]===v),i+1,f*w)
 }sample(rows,0,1);return out
}
const mass=()=>40+s.payload_kg+2.7e-6*(48*2*116*(s.fin_mm-40)+320*180*(s.armor_mm-8))
let lastThermal
function temperatureField(){
 const key=s.ambient+'|'+s.fin_mm
 if(lastThermal?.key===key)return lastThermal
 const refs=[]
 for(const [a,wa] of bracket(data.thermal,'ambient_C',s.ambient))
 for(const [h,wh] of bracket(data.thermal,'fin_mm',s.fin_mm)){
  const item=data.thermal.find(t=>t.ambient_C===a&&t.fin_mm===h)
  refs.push([item.field,wa*wh])
 }
 const field=refs[0][0].map(([x,y,z],i)=>[x,y,z,refs.reduce((t,[cells,w])=>t+cells[i][3]*w,0)])
 return lastThermal={key,field}
}
function calculate(){
 const wide=clamp(((s.stance_mm-440)/160+(320-s.hip_mm)/60)/2,0,1),terrain=data.cases.filter(r=>r.terrain===s.terrain)
 const samples=terrain.filter(r=>r.trace?.length),dist=r=>Math.abs(r.payload_kg-s.payload_kg)+Math.abs(r.angle_deg-s.angle)+Math.abs(+(r.posture==='wide')-wide)*20
 const closest=(rs,fn)=>rs.reduce((a,b)=>fn(a)<=fn(b)?a:b)
 const c=closest(samples.length?samples:data.cases.filter(r=>r.trace?.length),dist)
 const mech=blend(terrain.map(r=>({...r,w:+(r.posture==='wide')})),[['w',wide],['payload_kg',s.payload_kg],['angle_deg',s.angle]],['tip_deg','static_pct','zmp_pct','peak_Nm','rms_Nm','stable','demand_Nm','distance_m','lateral_m'])
 const therm=blend(data.thermal,[['ambient_C',s.ambient],['fin_mm',s.fin_mm]],['mos_C','cell_C','shell_C','shell_min_C'])
 const tc=s.field==='thermal'?temperatureField():null
 const f=(8/s.armor_mm)**2,profile=s.field==='thermal'?tc:data[s.field]
 return {...mech,...therm,sample:c,tc,profile,mass:mass(),sf:data.impact.sf/f,mpa:data.impact.mpa*f,factor:s.field==='impact'?f:1}
}
const show=(id,v,bad=false)=>{const t=$('#'+id);t.textContent=v;t.classList.toggle('bad',!!bad)}
const tile=(n,v,bad)=>'<div>'+n+'<strong'+(bad?' class="bad"':'')+'>'+v+'</strong></div>'
function metrics(){
 const r=stats,c=r.sample,limit=data.limits,z=s.playing?r.frame[1]:r.zmp_pct
 show('mass',round(r.mass,2)+' kg');show('tip',round(r.tip)+'°',r.tip<42);show('kzmp',round(z)+'%',z<20)
 $('#design').innerHTML=tile('总质量',round(r.mass,2)+' kg')+tile('临界侧坡',round(r.tip)+'°',r.tip<42)+tile('护板安全系数',round(r.sf,2),r.sf<2)+tile('最高结温升',round(r.mos_C-s.ambient)+' K')
 $('#response').innerHTML=tile('静态裕度',round(r.static_pct)+'%',r.static_pct<20)+tile('ZMP 裕度',round(z)+'%',z<20)+tile('关节峰值',round(r.peak_Nm)+' Nm',r.peak_Nm>limit.peak_Nm)+tile('关节 RMS',round(r.rms_Nm)+' Nm',r.rms_Nm>limit.rms_Nm)
 $('#physical').innerHTML=tile('护板应力',round(r.mpa)+' MPa',r.sf<2)+tile('髋座应力',round(data.hip.mpa)+' MPa',data.hip.sf<2)+tile('MOSFET 结温',round(r.mos_C)+' °C',r.mos_C>=85)+tile('电池温度',round(r.cell_C)+' °C',r.cell_C>=55)
 show('sample','峰值扭矩时序 · '+(c.posture==='wide'?'低宽':'常规')+' '+c.angle_deg+'° / '+c.payload_kg+' kg · '+round(r.frame[0],2)+' s')
 const alerts=[r.stable<.99999?'邻近样本发生翻倒':'',r.distance_m<=0?'没有正向进给':'',s.terrain==='rock'&&s.payload_kg!==15?'碎石步态仅实算 15 kg':'',s.payload_kg>15?'超过额定载荷':'',z<20?'ZMP 低于 20%':'',r.mos_C>=85?'结温超限':'',r.cell_C>=55?'电池超温':'',r.sf<2?'护板系数不足':'',r.demand_Nm>limit.peak_Nm||r.rms_Nm>limit.rms_Nm?'关节超限':''].filter(Boolean)
 if(s.terrain==='side'&&s.angle>0)alerts.push('净侧移 '+round(1000*r.lateral_m,1)+' mm（坡上为正）')
 if(s.terrain==='side'&&s.angle===35&&s.payload_kg===15&&s.stance_mm===600&&s.hip_mm===260&&mfg.traverse)alerts.push('另测补偿步态，净侧移 '+round(1000*mfg.traverse.lateral_m,1)+' mm，ZMP '+round(mfg.traverse.zmp_pct,2)+'%（同工况调参）')
 if(s.ambient===40&&s.fin_mm===40&&mfg.thermalSensitivity)alerts.push('对流减弱 10% 时电池达 '+round(mfg.thermalSensitivity.cell_C,2)+' °C')
 show('warn','18:1 关节峰值余量 '+round(limit.peak_Nm-r.peak_Nm)+' Nm · '+(alerts.join(' · ')||'响应为样本插值'),alerts.length)
 const g=$('#chart').getContext('2d'),ys=c.trace.map(t=>t[4]),max=Math.max(1,...ys)*1.14
 g.clearRect(0,0,560,176);g.strokeStyle='#28444a';g.lineWidth=1;g.beginPath()
 for(let i=0;i<=3;i++){g.moveTo(0,20+i*44);g.lineTo(560,20+i*44)}g.stroke()
 g.beginPath();ys.forEach((v,i)=>g.lineTo(i*552/(ys.length-1)+4,152-v/max*132));g.strokeStyle='#12c4a5';g.lineWidth=3;g.stroke()
 g.fillStyle='#c2d8d4';g.font='19px monospace';g.fillText(round(Math.max(...ys))+' Nm',4,18);g.fillText(round(c.trace.at(-1)[0],2)+' s',464,173)
 g.beginPath();g.arc(4+s.frame*552/(ys.length-1),152-ys[s.frame]/max*132,6,0,6.29);g.fill()
 $('#scale').hidden=s.field==='off'
 if(r.profile){let unit=s.field==='thermal'?' °C':' MPa';$('#extrema').innerHTML='<span>'+round(r.min)+unit+'</span><span>'+round(r.max)+unit+'</span>'}
 show('angles',r.angles[s.active].map(v=>round(rad(v),0)+'°').join(' / '));show('collision',r.collisions?r.collisions+' 处重叠':'无重叠',r.collisions)
}

const view=$('#viewport'),canvas=$('#scene'),ann=$('#annotation'),ctx=ann.getContext('2d')
const scene=new T.Scene(),camera=new T.PerspectiveCamera(33,1,5,9000),renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:true,preserveDrawingBuffer:cover})
renderer.outputColorSpace=T.SRGBColorSpace;renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.17
renderer.localClippingEnabled=true;renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap
const env=new T.PMREMGenerator(renderer),room=new RoomEnvironment();scene.environment=env.fromScene(room,.04).texture;scene.environmentIntensity=.75;env.dispose();room.dispose?.()
const group=(parent,x=0,y=0,z=0)=>{const p=new T.Group();p.position.set(x,y,z);parent.add(p);return p}
const terrain=group(scene),body=group(terrain),boneLayer=group(terrain),legParts=[],pick=[],tools=group(body)
const plane=new T.Plane(V(1,0,0),0),clip=[plane],none=[]
const addLight=(pos,c,power,cast=false)=>{const a=new T.DirectionalLight(c,power);a.position.copy(pos);scene.add(a);if(cast){a.castShadow=true;a.shadow.mapSize.set(1536,1536);Object.assign(a.shadow.camera,{left:-770,right:770,top:770,bottom:-770,near:100,far:3400});a.shadow.normalBias=1.15;a.shadow.bias=-.00012;a.shadow.camera.updateProjectionMatrix()}}
addLight(V(800,-640,1460),0xffedd7,2.3,true);addLight(V(-610,940,670),0xc1efff,2.9);addLight(V(850,120,-40),0xd3e5f2,.38)
scene.add(new T.HemisphereLight(0xf5ffff,0x8e9699,.45))
const floor=new T.Mesh(new T.PlaneGeometry(5800,5800),new T.ShadowMaterial({opacity:.52}));floor.receiveShadow=true;terrain.add(floor)
const grid=new T.GridHelper(2200,22,0x506665,0x576b6b);grid.rotation.x=Math.PI/2;grid.position.z=.2;grid.material.transparent=true;grid.material.opacity=.13;terrain.add(grid)
const mat=(color,metalness=.5,roughness=.4)=>new T.MeshStandardMaterial({color,metalness,roughness,side:T.DoubleSide})
const graphite=mat(0x293537,.72,.34),black=mat(0x101819,.17,.62),steel=mat(0x96a1a2,.84,.34),light=mat(0xd7d6cc,.46,.36),dark=mat(0x425256,.71,.37),orange=mat(0xd69238,.6,.39),blue=mat(0x1f9c9b,.45,.38),seal=mat(0x077863,.13,.74)
const cube=new T.BoxGeometry(),cylGeo=new T.CylinderGeometry(1,1,1,32)
function mesh(parent,geometry,m,x=0,y=0,z=0){let o=new T.Mesh(geometry,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;parent.add(o);return o}
function box(parent,m,x,y,z,X,Y,Z,r=0){const a=mesh(parent,r?new RoundedBoxGeometry(X,Y,Z,2,Math.min(r,X/2,Y/2,Z/2)):cube,m,x,y,z);if(!r)a.scale.set(X,Y,Z);return a}
function cyl(p,m,x,y,z,R,h,axis='z'){const a=mesh(p,cylGeo,m,x,y,z);a.scale.set(R,h,R);if(axis==='z')a.rotation.x=Math.PI/2;else if(axis==='x')a.rotation.z=Math.PI/2;return a}
function part(key,label,parent=body,x=0,y=0,z=0){const a=group(parent,x,y,z);L[key]={obj:a,label};a.userData.key=key;return a}
function tagMeshes(){
 pick.length=0
 body.traverse(o=>{if(!o.isMesh)return;let n=o;while(n&&!n.userData.key)n=n.parent;if(n){o.userData.host=n.userData.key;pick.push(o);o.castShadow=o.receiveShadow=true;if(['rail','payload'].includes(n.userData.key))o.material=o.material.clone()}})
}
const fins=[],armorPlate=part('armor','缓冲护板'),lid=part('lid','密封盖板'),rail=part('rail','载荷法兰'),load=part('payload','巡检载荷'),tub=part('tub','封闭主舱'),battery=part('battery','8S 电池舱'),seals=part('seal','双道 O 形圈'),ribs=part('fin','外壁翅片'),bumper=part('bumper','双端保险杠'),driver=part('drive','驱动与主控')
function makeHull(){
 box(tub,graphite,0,0,-78,520,300,4,2)
 for(const sign of [-1,1]){
 box(tub,dark,sign*258,0,-2,4,300,152,2)
 box(tub,dark,0,sign*148,-2,512,4,152,2)
 for(let i=0;i<24;i++)fins.push([box(ribs,graphite,12*(i-11.5),sign*170,0,2,40,116),sign])
 for(let i=0;i<2;i++)box(tub,steel,0,sign*(139-7*i),66,498-14*i,6,8,1)
 for(let i=0;i<2;i++)box(tub,steel,sign*(249-7*i),0,66,6,278-14*i,8,1)
 for(const y of [-96,96]){
 box(bumper,black,sign*270,y,-35,44,101,62,12)
 box(bumper,graphite,sign*288,y,-34,20,92,41,8)
 for(let j=0;j<4;j++)box(bumper,black,sign*297,y+16*(j-1.5),-34,7,8,30,2)
 }
 for(let i=0;i<10;i++){
 const x=(i-4.5)*52
 cyl(lid,graphite,x,sign*138,80,5.4,3);cyl(lid,steel,x,sign*138,82,2.1,1)
 }
 }
 for(let i=0;i<42;i++)box(ribs,graphite,12*(i-20.5),0,-94,2,258,28)
 box(battery,black,0,0,-72,432,246,7,3)
 for(let i=0;i<8;i++){
 const x=51*(i-3.5)
 box(battery,blue,x,0,-42,49,224,55,5);box(battery,graphite,x,0,-12,48,226,7,2)
 for(const side of [-1,1])cyl(battery,(i%2?1:-1)===side?orange:steel,x,90*side,-6,9,6)
 }
 box(driver,graphite,0,0,8,420,236,12,5)
 for(let j=0;j<4;j++){
 const x=(j-1.5)*101
 box(driver,seal,x,0,16,94,208,4)
 for(let i=0;i<6;i++)box(driver,dark,x,32*(i-2.5),25,71,27,14,2)
 for(let i=0;i<6;i++)box(driver,steel,x+11*(i-2.5),0,37,3,185,12,1)
 }
 for(const k of [0,1]){
 const X=249-k*7,Y=139-k*7,r=16
 const p=new T.Path();p.moveTo(X-r,Y);p.lineTo(-X+r,Y);p.absarc(-X+r,Y-r,r,Math.PI/2,Math.PI);p.lineTo(-X,-Y+r);p.absarc(-X+r,-Y+r,r,Math.PI,1.5*Math.PI);p.lineTo(X-r,-Y);p.absarc(X-r,-Y+r,r,1.5*Math.PI,2*Math.PI);p.lineTo(X,Y-r);p.absarc(X-r,Y-r,r,0,Math.PI/2)
 const curve=new T.CurvePath();let prev;for(const q of p.getPoints(12)){let point=V(q.x,q.y,72);if(prev)curve.add(new T.LineCurve3(prev,point));prev=point}
 mesh(seals,new T.TubeGeometry(curve,500,1.31,8,true),k?seal:black)
 }
 box(lid,light,0,0,76,520,300,8,4)
 for(const x of [-150,-50,50,150])box(lid,black,x,0,92.5,20,180,25,4)
 box(armorPlate,light,0,0,0,320,180,8,3)
 for(const x of [-128,128])for(const y of [-64,64])cyl(armorPlate,graphite,x,y,4.2,5,2)
 box(rail,graphite,0,0,0,200,100,6,2)
 for(const y of [-38,38])for(const x of [-84,-28,28,84])cyl(rail,steel,x,y,3,3.3,1)
 box(load,dark,0,0,0,280,145,34,8)
 for(const y of [-66,66])box(load,black,0,y,0,270,14,34,5)
 for(const x of [-121,121])for(const y of [-60,60])cyl(load,steel,x,y,17,4,3)
 for(let i=0;i<20;i++)box(load,graphite,10*(i-9.5),0,18,4,100,4,2)
 for(const y of [-23,0,23]){cyl(load,black,140,y,1,10,6,'x');cyl(load,y?blue:orange,144,y,1,6,2,'x')}
}
function makeLegs(){
 for(let i=0;i<4;i++){
 const a=i<2?1:-1,b=i%2?-1:1
 const hub=part('joint'+i,names[i]+'髋座',body,a*210,b*180,0),ab=group(hub),upper=part('upper'+i,names[i]+'上臂',ab),lower=part('lower'+i,names[i]+'小腿',upper,0,0,-190),foot=part('foot'+i,names[i]+'足端',lower,0,0,-190)
 box(hub,steel,0,-b*23,0,60,50,24,4)
 cyl(hub,graphite,0,0,0,44,80,'x')
 for(const axis of [-1,1]){cyl(hub,steel,axis*40,0,0,41,6,'x');cyl(hub,black,axis*44,0,0,28,4,'x')}
 for(const [p,y,r] of [[upper,20,48],[lower,5,36]]){
 const Y=b*y
 cyl(p,graphite,0,Y,0,r,50,'y')
 for(let k=0;k<2;k++)cyl(p,black,0,Y+b*(25+k*5),0,r-4,4,'y')
 cyl(p,light,0,Y+b*34,0,r-3,8,'y')
 cyl(p,graphite,0,Y+b*39,0,r*.69,3,'y');cyl(p,steel,0,Y+b*42,0,r*.37,4,'y')
 for(let j=0;j<8;j++)cyl(p,black,r*.83*Math.cos(j*Math.PI/4),Y+b*39,r*.83*Math.sin(j*Math.PI/4),2.6,2,'y')
 }
 box(upper,black,0,0,-94,64,48,169,16)
 box(upper,light,0,b*21,-97,77,32,128,14)
 box(upper,dark,0,b*37,-91,39,5,74,2)
 for(let k=-3;k<=3;k++)box(upper,graphite,0,b*41,-91+k*9,34,3,5,1)
 for(let x of [-25,25])for(let z of [-53,-142])cyl(upper,graphite,x,b*37,z,3,3,'y')
 box(lower,dark,0,0,-95,42,42,162,10)
 box(lower,light,3,b*13,-91,48,26,116,10)
 for(let sign of [-1,1])cyl(lower,steel,sign*23,0,-86,5,132)
 box(lower,graphite,0,0,-159,49,48,42,9);box(lower,orange,0,0,-151,50,49,7,3)
 mesh(foot,new T.SphereGeometry(24,22,15),black)
 box(foot,black,7,0,0,70,57,41,16)
 for(let k=-1;k<=1;k++)box(foot,graphite,20,k*18,-7,59,16,31,7)
 legParts.push({a,b,hub,ab,upper,lower,foot})
 }
}

import {toolkit as originalToolkit} from './kit.js'
import {makeHead as sourceHead} from './head.js'
let cranium,headPanels=[]
function makeHead(){
 const neck=part('neck','颈部伺服',body,278,0,21),skull=part('head','原作传感头')
 cyl(neck,graphite,0,0,0,52,119,'y')
 for(let b of [-1,1]){cyl(neck,steel,0,61*b,0,43,9,'y');cyl(neck,black,0,68*b,0,22,6,'y')}
 box(neck,graphite,24,0,26,75,86,68,16)
 // The authored assembly faces -X with Y up. This proper rotation also preserves part handedness.
 const rig=group(skull)
 rig.quaternion.setFromAxisAngle(V(0,1,1).normalize(),Math.PI)
 const k=originalToolkit()
 cranium=sourceHead(k,rig)
 const bounds=new T.Box3().setFromObject(rig,true),span=bounds.getSize(V()),center=bounds.getCenter(V())
 if(!Number.isFinite(span.x)||span.x<=0)throw Error('Original sensor assembly bounds')
 const scale=Math.min(234/span.x,225/span.y,276/span.z)
 rig.scale.setScalar(scale)
 rig.position.set(276-bounds.min.x*scale,-center.y*scale,83-center.z*scale)
 rig.traverse(o=>{
   if(o!==rig)delete o.userData.key
   if(o.isMesh)for(const m of [o.material].flat()){m.side=T.DoubleSide}
 })
 for(const item of Array.isArray(cranium.plates)?cranium.plates:[]){
  const node=item?.isObject3D?item:item?.mesh||item?.obj
  if(!node?.isObject3D||!node.parent)continue
  const p=node.getWorldPosition(V()),relative=rig.worldToLocal(p).sub(rig.worldToLocal(cranium.head.getWorldPosition(V())))
  const d=relative.normalize().multiplyScalar(27/scale)
  headPanels.push({node,start:node.position.clone(),d})
 }
 let tail=part('tail','柔性尾节',body,-269,0,20)
 for(let i=0;i<6;i++){tail=group(tail,-14,0,13);tail.rotation.y=.08;box(tail,i%2?steel:graphite,0,0,0,27-i,37-i*3,25-i,7)}
}
function explodeHead(ratio){
 for(const {node,start,d} of headPanels)node.position.copy(start).addScaledVector(d,ratio)
}

const euler=new T.Euler(0,0,0,'ZYX'),markers=[]
function wire(parent,color,transparent=true){const l=new T.LineSegments(new T.BufferGeometry(),new T.LineBasicMaterial({color,depthTest:!transparent,transparent,opacity:transparent?.86:1}));l.frustumCulled=false;l.renderOrder=60;parent.add(l);return l}
function path(l,ps){l.geometry.dispose();l.geometry=new T.BufferGeometry().setFromPoints(ps);l.visible=ps.length>0}
const bones=wire(boneLayer,0x38ffe2),cone=wire(boneLayer,0xffcd63),hullWire=wire(boneLayer,0x54caff),selection=wire(scene,0x44ffe6)
const detailMat=new T.MeshBasicMaterial({color:0x83fff1,depthTest:false,transparent:true})
function marker(i,p){if(!markers[i]){markers[i]=mesh(boneLayer,new T.SphereGeometry(4,10,8),detailMat);markers[i].renderOrder=70;markers[i].castShadow=false}
 markers[i].position.copy(p);markers[i].visible=s.avatar
}
const edgeIndices=[0,1,1,3,3,2,2,0,4,5,5,7,7,6,6,4,0,4,1,5,2,6,3,7]
function edges(bounds){const p=Array.from({length:8},(_,j)=>V(j&1?bounds.max.x:bounds.min.x,j&2?bounds.max.y:bounds.min.y,j&4?bounds.max.z:bounds.min.z));return edgeIndices.map(i=>p[i])}
function inverse(x,y,z,a){
 const d=clamp(Math.hypot(x,y,z),102,379),k=a*2*Math.acos(d/380)
 return [clamp(Math.atan2(y,-z),-1.03,1.03),clamp(Math.atan2(-x,Math.hypot(y,z))-k/2,-1.9,1.9),clamp(k,-2.6,2.6)]
}
function baseFoot(i){const {a,b}=legParts[i],u=s.partOffsets[i];return V(210*a+u[0],b*(s.stance_mm/2+u[1]),24+u[2])}
function updateModel(){
 stats=calculate()
 const r=stats,trace=r.sample.trace
 s.frame=clamp(s.frame,0,trace.length-1);r.frame=trace[s.frame]
 const ratio=s.explode*.01,A=s.armor_mm
 explodeHead(ratio)
 terrain.rotation.set(s.terrain==='side'?deg(s.angle):0,s.terrain==='climb'?-deg(s.angle):0,0)
 body.position.set(s.x,s.y,s.hip_mm+s.z)
 body.quaternion.setFromEuler(euler.set(deg(s.roll),-deg(s.pitch),deg(s.yaw),'ZYX'))
 armorPlate.position.z=105+A*.5+ratio*155;armorPlate.scale.z=A/8;lid.position.z=ratio*94;rail.position.z=108+A+ratio*220
 load.position.z=105+A+17+ratio*296;load.scale.x=.4+.6*s.payload_kg/15;load.visible=s.payload_kg>0
 battery.position.z=-ratio*139;battery.position.y=-ratio*202;driver.position.z=ratio*28;seals.position.z=ratio*54
 for(const [o,b] of fins){o.scale.y=s.fin_mm;o.position.y=b*(150+s.fin_mm*.5)}
 const ps=[],bounds=[],feet=[],axis=[],angles=[]
 const moment=V(30*3.7853333333333343,0,-30*2.7702514857560874+s.payload_kg*(130+A-8)+2.7e-6*(A-8)*(320*180*(105+(A+8)/2)+6*(200*100-8*Math.PI*3.3**2))).applyQuaternion(body.quaternion)
 const replay=s.playing||s.frame>0
 for(const [i,{a,b,hub,ab,upper,lower,foot}] of legParts.entries()){
 hub.position.set(210*a,b*(180+ratio*100),0)
 const footGoal=baseFoot(i)
 if(s.terrain==='side')footGoal.y-=105*Math.sin(deg(s.angle))
 if(s.terrain==='climb')footGoal.x-=220*Math.sin(deg(s.angle))
 const t=footGoal.sub(V(0,0,s.hip_mm)).applyQuaternion(body.quaternion.clone().invert()).sub(V(210*a,b*180,0))
 let q=replay&&r.frame.length>=18?r.frame.slice(6+i*3,9+i*3):inverse(t.x,t.y,t.z,a)
 angles.push(q);ab.rotation.x=q[0];upper.rotation.y=q[1];lower.rotation.y=q[2]
 foot.quaternion.copy(ab.quaternion).multiply(upper.quaternion).multiply(lower.quaternion).invert().multiply(body.quaternion.clone().invert())
 }
 scene.updateMatrixWorld(true)
 let mi=0
 for(const [i,{a,b,hub,ab,upper,lower,foot}] of legParts.entries()){
 const p=[hub,lower,foot].map(o=>terrain.worldToLocal(o.getWorldPosition(V()))),[h,k,f]=p
 const weigh=(point,m)=>moment.addScaledVector(point.clone().sub(body.position),m)
 weigh(h,.6);weigh(h.clone().lerp(k,.5),1);weigh(k.clone().lerp(f,.5),.7);weigh(f,.2)
 ps.push(h,k,k,f);feet.push(f.clone().setZ(0));for(const v of p){marker(mi++,v);axis.push(v.clone().add(V(-13,0,0)),v.clone().add(V(13,0,0)),v.clone().add(V(0,-13,0)),v.clone().add(V(0,13,0)))}
 bounds.push(new T.Box3().setFromPoints(p).expandByScalar(37))
 }
 const com=body.position.clone().add(moment.divideScalar(r.mass)),pwr=V(0,0,-1).applyQuaternion(terrain.quaternion.clone().invert()),projection=com.clone().addScaledVector(pwr,-com.z/pwr.z)
 let wmin=Math.min(...feet.map(p=>p.y)),wmax=Math.max(...feet.map(p=>p.y))
 r.tip=rad(Math.atan2(Math.min(com.y-wmin,wmax-com.y),com.z))
 if(!replay&&!s.explode&&!s.roll&&!s.pitch&&!s.yaw&&!s.partOffsets.some(v=>v.some(Boolean))){
    const zBase=s.hip_mm+(-30*2.7702514857560874+s.payload_kg*(130+A-8)+2.7e-6*(A-8)*(320*180*(105+(A+8)/2)+6*(200*100-8*Math.PI*3.3**2))+4*(24-s.hip_mm)*(.25+.7*.75+.2))/r.mass
    r.tip=rad(Math.atan2(s.stance_mm/2,zBase))
 }
 r.contacts=feet;r.com=com;r.projection=projection;r.angles=angles;r.collisions=0
 for(let i=0;i<4;i++)for(let j=0;j<i;j++)if(bounds[i].intersectsBox(bounds[j]))r.collisions++
 marker(mi++,com);marker(mi,projection)
 const support=[com,projection]
 for(const i of [0,1,3,2])support.push(com,feet[i],feet[i],feet[({0:1,1:3,3:2,2:0})[i]])
 path(bones,s.avatar?[...ps,...axis]:[]);path(cone,s.avatar?support:[]);path(hullWire,s.proxies?bounds.flatMap(edges):[])
 const cuts=s.mode==='section'
 if(cuts){const v=V(+(s.axis==='X'),+(s.axis==='Y'),+(s.axis==='Z')).negate();plane.set(v,s.section).applyMatrix4(body.matrixWorld)}
 if(s.selected&&L[s.selected]){const box=new T.Box3().setFromObject(L[s.selected].obj);if(!box.isEmpty()){path(selection,edges(box));r.tag=box.getCenter(V())}else selection.visible=false}else selection.visible=false
 updateField(cuts);manufacture();sync();metrics()
}
const colors=['#2470db','#22cbbc','#f5da59','#f87536','#cf2141'].map(c=>new T.Color(c))
const overlays=new Map()
function updateField(cuts){
 const r=stats,sel=s.field,profile=r.profile,field=profile?.field
 if(!field?.length){for(const o of overlays.values())o.visible=false}
 if(field?.length){
 const coords=field.map(p=>p.at(-1)*r.factor);r.min=coords.reduce((a,b)=>Math.min(a,b));r.max=coords.reduce((a,b)=>Math.max(a,b))
 const key=sel
 if(key==='thermal'&&overlays.has(key)&&overlays.get(key).userData.caseKey!==profile.key){
 const old=overlays.get(key);old.removeFromParent();old.geometry.dispose();old.material.dispose();overlays.delete(key)
 }
 if(!overlays.has(key)){
 let points=field.map(p=>sel==='thermal'?V(...p.slice(0,3)):sel==='impact'?V(p[0],p[1],4.6):V(p[0],0,p[1]))
 const c=[];for(let v of coords){let f=clamp((v-r.min)/Math.max(.000001,r.max-r.min)*4,0,3.99999),lo=Math.floor(f),col=colors[lo].clone().lerp(colors[lo+1],f-lo);c.push(col.r,col.g,col.b)}
 const g=new T.BufferGeometry().setFromPoints(points);g.setAttribute('color',new T.Float32BufferAttribute(c,3))
 let p=new T.Points(g,new T.PointsMaterial({vertexColors:true,toneMapped:false,sizeAttenuation:true,size:sel==='thermal'?18:sel==='impact'?12:6,transparent:true,opacity:.99,depthWrite:true}))
 if(sel==='thermal'){p.userData.caseKey=profile.key;body.add(p)}
 if(sel==='impact')armorPlate.add(p)
 if(sel==='hip'){legParts.forEach(({hub,b},idx)=>{let h=idx?p.clone():p;hub.add(h);h.position.y=b*66;h.material.depthTest=false;h.renderOrder=56;overlays.set('hip'+idx,h)})}
 overlays.set(key,p)
 }
 
 for(const [k,o] of overlays){o.visible=k===key||key==='hip'&&k.startsWith('hip');o.material.clippingPlanes=cuts?clip:none}
 }
 for(const o of pick)for(const m of [o.material].flat()){
 if(!m)continue
 m.clippingPlanes=cuts?clip:none
 if(m.userData.opacity0===undefined){m.userData.opacity0=m.opacity;m.userData.trans0=m.transparent;m.userData.depth0=m.depthWrite}
 const transparent=sel==='impact'&&['rail','payload'].includes(o.userData.host)||sel==='thermal'||s.avatar
 const alpha=sel==='thermal'?.10:sel==='impact'?.12:.27
 if(m.transparent!==(transparent||m.userData.trans0))m.needsUpdate=true
 m.transparent=transparent||m.userData.trans0;m.opacity=transparent?alpha:m.userData.opacity0;m.depthWrite=transparent?false:m.userData.depth0
 }
}
let toolLine,preview
function manufacture(){
 if(!preview){
 preview=group(tools);box(preview,light.clone(),0,0,0,160,90,4,1)
 for(let i=0;i<20;i++)box(preview,graphite,0,-45,-2+i*.2,158,.4,.035)
 toolLine=wire(tools,0xffad53);let v=[]
 for(const [i,a] of (mfg.cnc_mm||[]).entries())for(const list of a.paths){
 for(let j=1;j<list.length;j++)for(const p of [list[j-1],list[j]])v.push(V(...p).add(V(-260,-150,205+i*35)))
 }
 path(toolLine,v)
 }
 toolLine.visible=s.cnc;preview.visible=s.slice>0;preview.position.z=215+s.slice*.02;preview.scale.z=s.slice/100
}

let azimuth=-.92,polar=.37,zoom=1,w,h,dpr,drag,last=0
function home(){azimuth=-.92;polar=.37;zoom=1;refresh()}
function resize(){w=view.clientWidth;h=view.clientHeight;dpr=Math.min(window.devicePixelRatio||1,2);renderer.setPixelRatio(dpr);renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();ann.width=Math.round(w*dpr);ann.height=Math.round(h*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);resizePending=false}
function frame(){
 const off=cover?0:mobile.matches&&document.body.classList.contains('shut')?56:mobile.matches?0:69
 const target=V(30,0,s.hip_mm-85+s.explode*.9).applyQuaternion(terrain.quaternion)
 const dist=Math.max((cover?1330:1480)+s.angle*9,1710/camera.aspect)*(1+s.explode*.005)/zoom
 camera.up.set(0,0,1)
 camera.position.copy(target).addScaledVector(V(Math.cos(azimuth)*Math.cos(polar),Math.sin(azimuth)*Math.cos(polar),Math.sin(polar)),dist)
 camera.lookAt(target);camera.setViewOffset(w,h,0,off,w,h);camera.updateMatrixWorld()
 renderer.render(scene,camera);labels()
}
function screen(v){const p=v.clone().project(camera);return [w*(1+p.x)/2,h*(1-p.y)/2]}
function labels(){
 ctx.clearRect(0,0,w,h);if(cover)return
 function label(x,y,t,clr='#6dffe4',d=1){
 ctx.font='12px "Microsoft YaHei",sans-serif';const box=ctx.measureText(t).width+20,endX=clamp(x+d*72,10+box*(d<0),w-10-box*(d>0)),endY=clamp(y-42,24,h-72)
 ctx.strokeStyle=clr;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo((x+endX)*.5,endY);ctx.lineTo(endX,endY);ctx.stroke();ctx.fillStyle='#0a191df0';ctx.fillRect(endX-(d<0?box:0),endY-13,box,26);ctx.fillStyle=clr;ctx.fillText(t,endX+10-(d<0?box:0),endY+4)
 }
 if(stats.tag){const [x,y]=screen(stats.tag);label(x,y,L[s.selected].label,'#75ffe8',x>w/2?-1:1)}
 if(s.avatar){label(...screen(terrain.localToWorld(stats.com.clone())),'重心 · '+round(stats.com.z,0)+' mm','#ffd581',-1);label(...screen(terrain.localToWorld(stats.projection.clone())),'投影 · '+round(stats.zmp_pct)+'%','#ffd581')}
 if(s.mode==='part')for(let i=0;i<4;i++){const [x,y]=footPixels(i);ctx.strokeStyle=s.active===i?'#64ffe9':'#c0fff4';ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(x,y,10,0,2*Math.PI);ctx.stroke()}
}
const footPixels=i=>screen(legParts[i].foot.getWorldPosition(V()))
function live(){return JSON.parse(JSON.stringify({...s,ready,feet:ready?legs.map((_,i)=>footPixels(i)):[],angles:stats?.angles,metrics:stats?{zmp_pct:stats.zmp_pct,tip_deg:stats.tip,mass:stats.mass,peak_Nm:stats.peak_Nm,mos_C:stats.mos_C,sf:stats.sf,temperatureProbe:stats.tc?.field[0][3],thermalCells:stats.tc?.field.length,fieldMin:stats.min,fieldMax:stats.max}:null}))}
const ray=new T.Raycaster()
canvas.oncontextmenu=e=>e.preventDefault()
canvas.onpointerdown=e=>{
 const x=e.offsetX,y=e.offsetY
 canvas.setPointerCapture(e.pointerId)
 ray.setFromCamera(new T.Vector2(2*x/w-1,1-2*y/h),camera)
 const hit=ray.intersectObjects(pick,false).find(r=>!r.object.parent||r.object.parent.visible),key=hit?.object.userData.host
 let kind='orbit'
 if(s.mode==='body')kind=e.button===2?'rotate':e.shiftKey?'lift':'translate'
 if(s.mode==='part'){
 const feet=legs.map((_,i)=>{const [u,v]=footPixels(i);return Math.hypot(u-x,v-y)})
 let i=feet.indexOf(Math.min(...feet))
 if(feet[i]<24||key?.startsWith('foot')){if(feet[i]>=24)i=+key.slice(-1);kind='foot';s.active=i;s.selected='foot'+i}
 else if(key){kind='rotate';s.selected=key}
 }
 drag={kind,id:e.pointerId,x,y,shift:e.shiftKey,key,moved:0,azimuth,polar,s:structuredClone(s)}
 s.playing=false;refresh()
}
canvas.onpointermove=e=>{
 if(!drag||drag.id!==e.pointerId)return
 let dx=e.offsetX-drag.x,dy=e.offsetY-drag.y,b=drag.s;drag.moved=Math.max(drag.moved,Math.hypot(dx,dy))
 const scale=2*camera.position.length()*Math.tan(deg(camera.fov/2))/h,du=scale*dx,dv=-scale*dy,side=legParts[s.active].b
 if(drag.kind==='orbit'){azimuth=drag.azimuth-dx*.008;polar=clamp(drag.polar+dy*.006,-1.2,1.42)}
 else if(drag.kind==='foot'){
 const p=b.partOffsets[s.active]
 if(drag.shift){adjust('dy',p[1]+side*du);adjust('dx',p[0]+dv)}
 else {adjust('dx',p[0]-du*Math.sin(azimuth));adjust('dy',p[1]+side*du*Math.cos(azimuth));adjust('dz',p[2]+dv)}
 }else if(drag.kind==='lift')adjust('z',b.z+dv)
 else if(drag.kind==='rotate'){adjust('roll',b.roll+dx*.18);adjust('pitch',b.pitch-dy*.18)}
 else {adjust('x',b.x-du*Math.sin(azimuth)-dv*Math.cos(azimuth));adjust('y',b.y+du*Math.cos(azimuth)-dv*Math.sin(azimuth))}
 refresh()
}
canvas.onpointerup=e=>{if(!drag)return;if(drag.moved<3&&drag.kind==='orbit')s.selected=drag.key||'';drag=null;refresh()}
canvas.onpointercancel=()=>{drag=null}
canvas.addEventListener('wheel',e=>{e.preventDefault();if(s.mode==='body')adjust('yaw',s.yaw-e.deltaY*.06);else zoom=clamp(zoom*Math.exp(-e.deltaY*.001),.45,3.3);refresh()},{passive:false})
canvas.ondblclick=home
new ResizeObserver(()=>{dirty=resizePending=true}).observe(view)
function loop(ts){
 if(resizePending)resize()
 if(s.assembly&&ts-last>=33){s.explode=Math.max(0,s.explode-1);if(!s.explode)s.assembly=false;last=ts;refresh()}
 if(s.playing&&stats&&ts-last>=Math.max(25,1000*((stats.sample.trace[1]?.[0]??.04)-stats.sample.trace[0][0]))){last=ts;s.frame=(s.frame+1)%stats.sample.trace.length;refresh()}
 if(dirty){dirty=false;updateModel();frame();ready=true}
 requestAnimationFrame(loop)
}
async function start(){
 const get=async url=>{let r=await fetch(url);if(!r.ok)throw Error(url+' '+r.status);return r.json()}
 ;[data,mfg]=await Promise.all([get('./data/sim_bundle.json'),get('./data/mfg_bundle.json')])
 makeHull();makeLegs();makeHead();tagMeshes();layout();reset()
 window.CANTUS_ENG={execNaturalLanguage:natural,applyControlSignal:signal,getLiveState:live,setMode};requestAnimationFrame(loop)
}
start()
