import {hand} from './scene.js'
const $=id=>document.getElementById(id),qa=q=>Array.from(document.querySelectorAll(q)),clip=(n,l,h)=>Math.min(h,Math.max(l,n)),deg=Math.PI/180
const [sim,rig,mfg]=await Promise.all(['sim_bundle','rig','mfg_bundle']['map'](async n=>{const r=await fetch('./data/'+n+'.json');if(!r.ok)throw Error(n);return r.json()}))
const P=sim.params,names=rig.rig['map'](d=>d.name),defaultState=()=>({mode:'orbit',pose:'fist',opposition:false,mix:null,flex:[.025,.14,.09,.16,.22],splay:[0,-4,0,3,7],rot:[.045,.13,.12],xyz:[0,0,0],zoom:1,diameter:P.diameter,load:450,mu:P.mu,width:P.width,thickness:P.thickness,arm:P.arm,exo:false,assist:0,avatar:false,axis:'X',cut:10,explosion:55,bones:true,tendon:true,skin:1,force:false,cloud:false,proxy:false,selected:-1,assembly:100,slice:100})
let s=defaultState(),timer=0,tab=0,playing=false
const active=()=>sim.cases.find(c=>c.id===s.pose)
const poseAngles=(k,r=s.flex[k])=>{
 const base=k?[0,0,0,0]:[-25,12,0,2,0]
 const target=s.opposition&&k===0?[58,46,23,38,18]:rig.poses[s.pose][k]
 return target['map']((x,j)=>{
  let z=base[j]+(x-base[j])*r
  if(k&&s.pose==='cylinder'&&j)z*=1+(P.diameter-s.diameter)*.006
  if(k&&j===0)z+=s.splay[k]
  return s.mix?s.mix.q[k][j]*(1-s.mix.alpha)+z*s.mix.alpha:z
 })
}
function metrics(){
 return active().fingers['map']((f,k)=>{
 const c=active(),factor=s.load/c.force,r=s.flex[k],t=k?poseAngles(k).slice(1):f.angles['map'](v=>v*r),m=(s.pose==='cylinder'?s.diameter/P.diameter:1)
 const contact=f.contact['map'](x=>x*factor),total=contact.reduce((a,b)=>a+b)
 const gain=k?f.fdp/(f.fdp+f.fds||1):1
 let torque=Math.max(0,f.moment*factor*m-(s.exo?s.arm*s.assist/5:0))
 let force=torque/((gain*(k?14:12)+(1-gain)*15)*(1-.08*Math.sin(t[0]*deg)))
 let a=k?c.wrap[0]*r*deg:0
 let a2=force*(1+Math.exp(-s.mu*a))*Math.sin(a/2)
 let stress=a2*sim.fea.a2.at(-1).peak*P.width*P.thickness/(s.width*s.thickness)
 let slide=[k?sim.levers.fdp:sim.levers.fpl,sim.levers.fds]['map']((L,i)=>!k&&i?0:L.reduce((sum,v,j)=>sum+v*(t[j]*deg+.08*(Math.cos(t[j]*deg)-1)),0))
 let distal=force*gain*Math.exp(-s.mu*(a+(k?c.wrap[1]*r*deg:0)));return {distal,total,contact,fdp:gain*force,fds:(1-gain)*force,stress,a2,sf:stress?P.A2limit/stress:null,slide}
 })
}
const view=hand($('scene'),s,rig,sim,metrics,poseAngles)
function button(host,text,click,attr,id){
 const b=document.createElement('button');b.innerText=text;if(attr)b.dataset[attr]=id;b.onclick=click;$(host).append(b);return b
}
function show(n){tab=Number(n);qa('.ce-drawer-body section').forEach((e,i)=>e.hidden=i!==tab);qa('.ce-tab').forEach((e,i)=>e.classList.toggle('active',i===tab));document.querySelector('.ce-drawer-body').scrollTop=0}
function drawer(open){$('drawer').classList.toggle('collapsed',!open);document.body.classList.toggle('off',!open)}
$('drawerToggle').onclick=()=>drawer(document.body.classList.contains('off'))
drawer(innerWidth>820)
;['操控与骨架','参数化建模','多物理仿真','制造与下载'].forEach((n,i)=>button('tabs',n,()=>show(i),'tab',i).className='ce-tab')
function mode(m){s.mode=m;s.avatar=m==='avatar';if(s.avatar)s.selected=-1;s.section=m==='section';if(m==='explode')s.skin=1;draw()}
Object.entries({orbit:'轨道视角',body:'整机 6-DoF',part:'零件拖拽',explode:'爆炸拆解',section:'实时剖切',avatar:'骨架 Avatar'}).forEach(([m,n])=>button('modes',n,()=>mode(m===s.mode?'orbit':m),'mode',m).className='ce-mode-btn')
let ranges=[]
function slider(id,key,label,min,max,step,host,cb){
 const wrap=document.createElement('div'),el=document.createElement('input'),out=document.createElement('output'),lab=document.createElement('label')
 lab.htmlFor=id;lab.innerText=label;lab.append(out);el.type='range';el.min=min;el.max=max;el.step=step;el.id=id
 el.oninput=()=>{stop();const x=+el.value;if(typeof key==='number')s.flex[key]=x*.01;else s[key]=x;cb?.(x);draw()}
 ranges.push(()=>{let v=typeof key==='number'?Math.round(s.flex[key]*100):s[key];el.value=v;out.value=v})
 wrap.append(lab,el);$(host).append(wrap)
}
names.forEach((n,i)=>slider('digit'+i,i,n+' · %',0,100,1,'angles'))
for(let [id,key,n,a,b,c] of [['load','load','目标接触力 · N',50,550,5],['diameter','diameter','圆柱直径 · diameter',20,75,1],['mu','mu','摩擦系数 · mu',.01,.2,.005],['width','width','A2 宽度 · width',10,20,.5],['thickness','thickness','A2 厚度 · thickness',.4,1.4,.05],['leadArm','arm','指环导线力臂 · arm',15,21,1]]){
 slider(id,key,n,a,b,c,'controls',x=>{if(key==='diameter'){s.pose='cylinder';s.opposition=false;s.splay.fill(0);s.flex.fill(1)}if(key==='arm'){s.exo=true;if(!s.assist)s.assist=15}})
}
slider('simLoad','load','规定握力 · N',50,550,5,'sliders')
slider('assist','assist','总绳力 · N，按五路等分',0,40,1,'sliders',v=>s.exo=v>0)
slider('assemblyRange','assembly','装配进度 · %',0,100,1,'assembly',()=>s.exo=true)
slider('sliceRange','slice','分层预览 · %',0,100,1,'slice',()=>s.exo=true)
for(const [key,title] of [['skin','皮肤'],['bones','骨骼'],['tendon','腱鞘']])button('layers',title,()=>{s[key]=key==='skin'?(s.skin+1)%4:!s[key];draw()},'layer',key)
$('pick').add(new Option('选择结构定位','-1'))
view.parts.forEach((n,i)=>$('pick').add(new Option(n,i)))
$('pick').onchange=e=>{s.selected=+e.target.value;draw()}
function stop(){cancelAnimationFrame(timer);s.mix=null;s.mix=null;playing=false;$('play').textContent='回放'}
function animate(ms,cb,loop=false){stop();let start=performance.now();function update(now){
 let a=clip((now-start)/ms,0,1);cb(a*a*(3-2*a));draw();if(a<1||loop){if(a===1)start=now;timer=requestAnimationFrame(update)}else stop()
 }timer=requestAnimationFrame(update)}
function pose(id,load,smooth=true){
 const q=names['map']((n,k)=>poseAngles(k)),v=s.flex.slice()
 stop();s.opposition=id==='oppose';s.pose=s.opposition?'pinch':id
 s.splay.fill(0);s.mode='orbit';s.section=s.avatar=false
 s.load=clip(load||active().force,50,550)
 s.selected=-1
 const target=s.opposition?[1,.24,.34,.52,.78]:[1,1,1,1,1]
 function fn(alpha){s.mix=alpha<1?{q,alpha}:null;s.flex=v['map']((x,k)=>x+(target[k]-x)*alpha)}
 if(smooth){animate(760,fn);fn(0)}else fn(1)
 draw()
}
for(let c of sim.cases){$('case').add(new Option(c.label,c.id));button('poses',c.label,()=>pose(c.id))}
$('case').onchange=e=>pose(e.target.value)
$('open').onclick=()=>{stop();s.flex.fill(0);s.mix=null;s.splay.fill(0);s.opposition=false;s.mode='part';s.avatar=false;draw()}
$('oppose').onclick=()=>{s.cloud=s.force=false;pose('oppose')}
$('assemble').onclick=()=>{s.exo=true;animate(4000,t=>s.assembly=Math.round(t*100))}
$('play').onclick=()=>{if(playing)return stop();animate(3600,t=>s.flex.fill(.5-.5*Math.cos(2*Math.PI*t)),true);playing=true;$('play').innerText='暂停'}
$('defaults').onclick=()=>{Object.assign(s,{load:450,arm:P.arm,width:P.width,thickness:P.thickness,diameter:P.diameter,mu:P.mu});draw()}
for(let [id,k] of [['equip','exo'],['cloud','cloud'],['proxy','proxy'],['force','force']])$(id).onclick=()=>{s[k]=!s[k];if(k==='cloud'&&s.cloud)s.skin=0;draw()}
for(let [id,key] of [['axis','axis'],['cut','cut'],['explode','explosion']])$(id).oninput=e=>{s[key]=key==='axis'?e.target.value:+e.target.value;draw()}
$('reset').onclick=()=>{stop();Object.assign(s,defaultState(),{section:false});show(0);draw()}
function curve(){
 let ctx=$('graph').getContext('2d');ctx.clearRect(0,0,580,264)
 ctx.font='19px sans-serif';ctx.fillStyle='#9cb2af'
 for(let j=0;j<=50;j+=10){ctx.fillText(j,5,228-j*4);ctx.strokeStyle='#2a3a3f';ctx.beginPath();ctx.moveTo(45,222-j*4);ctx.lineTo(570,222-j*4);ctx.stroke()}
 for(let [key,col] of [['fdp','#e78760'],['fds','#6ecdc1']]){
 ctx.strokeStyle=col;ctx.lineWidth=3;ctx.beginPath()
 sim.curves.forEach((c,i)=>ctx.lineTo(45+c.deg*5.2,222-c[key]*4));ctx.stroke()}
 ctx.fillText('0°                         PIP                     100°',40,255)
 ctx.fillStyle='white';ctx.fillRect(45+clip(poseAngles(1)[2],0,100)*5.2,20,2,200)
}
function draw(){
 const res=metrics(),st=Math.max(...res['map'](f=>f.stress)),sf=st?P.A2limit/st:Infinity
 s.sf=Number.isFinite(sf)?sf:null;s.section=s.mode==='section'
 let t=(s.exo?s.assist:0)*P.spoolRadius/(5*P.efficiency)
 $('net').textContent=s.load+' N';$('safety').textContent=sf===Infinity?'—':sf.toFixed(2);$('torque').textContent=t.toFixed(1)+' N·mm'
 $('safety').classList.toggle('warn',sf<2);$('alert').classList.toggle('warn',sf<2)
 $('alert').innerText=(sf<1?'越过强度参考值':sf<2?'低于 2.0 设计目标':'模型范围内')+' · SF '+$('safety').textContent
 $('maxStress').value=st.toFixed(2)+' MPa'
 $('forces').innerHTML=res['map']((r,i)=>'<tr><td>'+names[i]+'</td>'+[...r.contact,r.fdp,r.fds]['map'](x=>'<td>'+x.toFixed(1)+'</td>').join('')+'</tr>').join('')
 $('distal').textContent='食指 A4 远端 FDP · '+res[1].distal.toFixed(1)+' N'; $('geometry').innerText='单环 '+(mfg.armSweep.find(v=>v.arm===s.arm)?.mass_g||mfg.parts[0].unit_g).toFixed(2)+' g　单路卷筒 '+t.toFixed(1)+' N·mm\nA2 峰值 '+st.toFixed(2)+' MPa　SF '+$('safety').textContent+'　助力矩 '+((s.exo?s.assist:0)*s.arm/5).toFixed(1)+' N·mm'
 $('slide').textContent='食指深 / 浅　'+res[1].slide['map'](x=>x.toFixed(2)).join(' / ')+' mm'
 $('axisTools').hidden=!s.section;$('explodeTools').hidden=s.mode!=='explode';$('percent').value=s.explosion+'%'
 $('case').value=s.pose;$('pick').value=s.selected;$('axis').value=s.axis;$('cut').value=s.cut;$('explode').value=s.explosion
 $('poseName').textContent=s.opposition?'拇指对掌':s.flex.every(x=>x>.985)?active().label:s.flex.every(x=>x<.26)?'张掌 · '+active().label+'基准':'分指屈曲 · '+active().label+'基准'
 $('caption').textContent=s.mode==='avatar'?'运动链与作用力':s.mode==='section'?s.axis+' 轴剖切':s.mode==='explode'?'组织分层':s.exo?'绳驱外骨骼':s.cloud?'A2 滑轮应力':s.mode==='part'?'拖动指尖调节屈曲':'逐指拖动 · 滚轮缩放'
 $('heatRead').hidden=!s.cloud
 $('heatRead').textContent='A2　0 — '+st.toFixed(2)+' MPa'
 $('titlePose').textContent=s.opposition?'对掌姿态 · 载荷引用对捏基准':'手势预设'
 $('stage').innerText=s.assembly<50?'定位指环':s.assembly<60?'固定背座':s.assembly<80?'穿入拉绳':'接入驱动盒'
 qa('[data-mode]').forEach(e=>e.classList.toggle('active',e.dataset.mode===s.mode))
 qa('[data-layer]').forEach(e=>e.classList.toggle('on',!!s[e.dataset.layer]))
 for(let [id,k] of [['equip','exo'],['proxy','proxy'],['cloud','cloud'],['force','force']])$(id).classList.toggle('on',s[k])
 ranges.forEach(fn=>fn());curve();view.draw()
 let sep=Infinity
 s.tips.forEach(([x,y],i)=>s.tips.slice(i+1).forEach(([u,v])=>sep=Math.min(sep,Math.hypot(x-u,y-v))))
 $('clearance').textContent='屏幕最小指尖间距 '+sep.toFixed(1)+' px'
}
function bom(){
 $('bom').innerHTML=mfg.bom.printed.concat(mfg.bom.purchased_estimates).filter(p=>JSON.stringify(p).toLowerCase().includes($('search').value.toLowerCase()))['map'](p=>'<p>'+(p.role||p.id)+' × '+p.qty+'　'+p.mass_g.toFixed(2)+' g</p>').join('')+'<small>打印件合计 '+mfg.mass_g.toFixed(1)+' g，采购件为估算。</small>'
}
$('search').oninput=bom;bom()
for(let d of mfg.downloads){let a=document.createElement('a');a.href=d.href;a.download=d.filename;a.id=d.id;a.innerHTML=d.label+'<small>'+d.badge+'　'+d.size_human+'</small>';$('downloads').append(a)}
let drag
const canvas=$('model')
canvas.onpointerdown=e=>{
 stop();let ds=s.tips['map'](([x,y])=>Math.hypot(x-e.clientX,y-e.clientY)),i=ds.indexOf(Math.min(...ds))
 drag={x:e.clientX,y:e.clientY,i:s.mode==='body'?-1:ds[i]<(s.mode==='part'?68:36)?i:-1,dx:s.tips[i][0]-e.clientX,dy:s.tips[i][1]-e.clientY}
 canvas.setPointerCapture(e.pointerId)
}
canvas.onpointermove=e=>{
 if(!drag)return
 let dx=e.clientX-drag.x,dy=e.clientY-drag.y
 if(drag.i>=0){
 view.inverse(drag.i,e.clientX+drag.dx,e.clientY+drag.dy,dx)
 }else if(e.altKey)s.rot[2]+=dx*.012
 else if(s.mode==='body'&&!e.shiftKey){s.xyz[0]+=dx*.32;s.xyz[1]-=dy*.32}
 else{s.rot[0]+=dy*.01;s.rot[1]+=dx*.01}
 drag.x=e.clientX;drag.y=e.clientY;draw()
}
canvas.onlostpointercapture=canvas.onpointercancel=canvas.onpointerup=()=>drag=null
canvas.onwheel=e=>{e.preventDefault();if(s.mode==='body')s.xyz[2]=clip(s.xyz[2]-e.deltaY*.15,-140,140);else s.zoom=clip(s.zoom*Math.exp(e.deltaY*.001),.56,2);draw()}
let hide
function natural(str){
 const input=str.trim(),value=Number(input.match(/(\d+)\s*[nN牛]/)?.[1]),i=names.findIndex(name=>input.includes(name))
 stop();let ok=true
 if(/重置|恢复默认/.test(input))$('reset').click()
 else if(/助力|外骨骼/.test(input)){s.cloud=s.force=false;s.exo=true;s.assembly=s.slice=100;s.assist=clip(value||15,0,40);pose('cylinder')}
 else if(/扣抓|攀岩|crimp/i.test(input)){s.force=s.cloud=true;s.skin=0;pose('crimp',value)}
 else if(/捏|对掌|pinch/i.test(input)){s.cloud=false;s.force=!input.includes('对掌');pose(s.force?'pinch':'oppose',value)}
 else if(/透明|解剖|FDP|FDS/i.test(input)){s.tendon=s.bones=true;s.skin=3;s.cloud=s.force=s.avatar=false;s.pose='fist';s.opposition=false;s.splay.fill(0);mode('orbit');animate(1800,a=>s.flex.fill(.12+.65*a))}
 else if(/握拳|握紧|柱状|满载/.test(input)){s.cloud=/应力|云图/.test(input);if(s.cloud)s.skin=0;if(/张掌/.test(input))s.flex.fill(0);pose(/柱状/.test(input)?'cylinder':'fist',value)}
 else if(i>=0){let n=Number(input.match(/\d+/)?.[0]||15)/(/[度°]/.test(input)?(i?rig.poses[s.pose][i][2]:100):100);s.flex[i]=clip((/再|增加|减少|多/.test(input)?s.flex[i]:0)+(/伸|减少/.test(input)?-1:1)*n,0,1)}
 else if(/爆炸/.test(input)){s.explosion=clip(Number(input.match(/\d+/)?.[0]||60),0,100);mode('explode')}
 else if(/剖切/.test(input)){s.axis=input.toUpperCase().match(/[XYZ]/)?.[0]||'X';mode('section')}
 else if(/骨架/.test(input))mode('avatar')
 else if(/张掌/.test(input))$('open').click()
 else ok=false
 draw();$('reply').hidden=false;$('reply').textContent=ok?'已执行 · '+input.slice(0,38):'试试“食指再弯 10%”或“攀岩扣抓”'
 clearTimeout(hide);hide=setTimeout(()=>$('reply').hidden=true,2300);return ok
}
$('chat').onsubmit=e=>{e.preventDefault();natural($('nl').value)}
qa('.preset').forEach(b=>b.onclick=()=>natural(b.innerText))
window.CANTUS_ENG={execNaturalLanguage:natural,getLiveState:()=>structuredClone({...s,metrics:metrics()}),setMode:mode,applyControlSignal(o){
 stop();if(o.pose)pose(o.pose,o.load,false);if(o.mode)mode(o.mode)
 for(const key of Object.keys(defaultState()))if(key in o&&key!=='pose'&&key!=='mode')s[key]=structuredClone(o[key])
 draw();return structuredClone(s)
}}
if(location.search.includes('cover=1')){document.body.classList.add('cover');s.skin=1;s.rot=[.02,.08,.29];s.flex=[.01,.09,.045,.11,.16];s.splay=[0,-5,0,4,9];s.zoom=1.195}
new ResizeObserver(draw).observe($('scene'));show(0);draw()
