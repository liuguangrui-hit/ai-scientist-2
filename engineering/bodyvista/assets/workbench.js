import {stage} from './stage.js'
import {solve} from '../data/physics.js'
const $=s=>document.querySelector(s),$$=s=>Array.from(document.querySelectorAll(s))
const round=Math.round,clamp=(x,l,h)=>Math.max(l,Math.min(h,x)),mobile=matchMedia('(max-width:820px)'),cover=new URLSearchParams(location.search).has('cover')
const defaults={angle:cover?46:35,knee:8,height:175.3,mass:77.3,load:20,reach:45,pose:'stoop',stiffness:2*123000*40*2.8**3/(12000*430),reference:'brace',brace:cover,cutaway:true,layers:['muscle','organ','bone'],spineOnly:false,mode:'orbit',avatar:false,vectors:false,proxies:true,explode:0,cut:0,axis:'Y',selected:null,field:null,offset:[0,0,0],rotation:[0,0,0],moveTool:'translate',assembly:100,cover}
const s=structuredClone(defaults),poseName={stoop:'直腿弯腰',squat:'屈膝深蹲',asym:'偏心提举',brace:'助力 430 mm',brace425:'助力 425 mm'},modes={orbit:'轨道视角',move:'整机 6-DoF',drag:'零件拖拽',explode:'爆炸拆解',section:'实时剖切',avatar:'骨架 Avatar'},layers={skin:'皮肤',muscle:'肌肉',organ:'脏器',bone:'骨骼'}
const fields={angle:['躯干前屈',0,85,'°'],knee:['髋膝屈曲',0,120,'°'],mass:['体重',50,110,' kg',.1],height:['身高',150,195,' cm',.1],reach:['载荷水平力臂',20,55,' cm'],load:['搬运载荷',0,35,' kg'],stiffness:['片簧刚度',25,52,' N·m/rad',.01],assembly:['装配与切片',0,100,'%'],explode:['拆解',0,100,'%'],cut:['截面偏移',-85,85,' cm']}
const fetchJSON=async path=>{let r=await fetch('./data/'+path+'_bundle.json');if(!r.ok)throw Error('缺少 '+path);return r.json()}
const [sim,mfg]=await Promise.all([fetchJSON('sim'),fetchJSON('mfg')])
let tab=0,view,timer,playing=false,elapsed=0,previous=0
const esc=v=>String(v).replace(/[&<>"']/g,x=>'&#'+x.charCodeAt(0)+';')
const row=x=>'<div class="row">'+x+'</div>',card=(h,x)=>'<section class="ce-card"><div class="ce-card-title">'+h+'</div>'+x+'</section>'
const btn=(label,act,k='')=>'<button data-'+act+'="'+esc(k)+'">'+label+'</button>'
const slider=(k,param=false)=>{let [n,a,b,unit,step]=fields[k];return '<label class="sl"><span>'+n+(param?'<code>'+k+'</code>':'')+'</span><output data-out="'+k+'"></output><input type="range" aria-label="'+n+'" data-key="'+k+'" min="'+a+'" max="'+b+'" step="'+(step||1)+'" value="'+s[k]+'"></label>'}
const presets=()=>row(['stoop','squat','asym'].map(k=>btn(poseName[k],'case',k)).join(''))
const readings=()=>'<div class="measures" id="metrics"></div>'
const assist=()=>row(btn('碳纤护腰','toggle','brace')+btn('重力矩臂','toggle','vectors'))+row(btn('自由长 430 mm','leaf','430')+btn('自由长 425 mm','leaf','425'))
const note=x=>'<p>'+x+'</p>',search=(id,label)=>row('<input type="search" id="'+id+'" placeholder="'+label+'">')
function panel(){
 $$('.ce-tab').forEach((b,i)=>b.classList.toggle('active',i===tab))
 let h=''
 if(tab===0)h=card('搬运姿态',presets()+slider('angle')+slider('knee')+slider('reach')+assist()+note('零件拖拽时，拖躯干调前屈，拖大腿调下蹲，拖手或箱体调力臂。滚轮缩放，双击还原视距。'))+
 card('解剖分层',row(Object.entries(layers).map(([k,v])=>btn(v,'layer',k)).join(''))+row(btn('全脊柱','action','spine')+btn('半透肌群','toggle','cutaway')+btn('全部显示','action','all'))+row(btn('骨架线架','action','avatar')+btn('碰撞代理','toggle','proxies')+btn('恢复默认','action','reset'))+'<div id="clash" class="desc"></div>')+
 card('解剖结构与载荷 · '+view.parts.length,search('partsFilter','查找部位、结构编号')+'<div id="parts" class="parts stack"></div>')
 if(tab===1)h=card('人体与支具参数', ['height','mass','load','angle','reach','stiffness'].map(k=>slider(k,true)).join('')+assist()+row(btn('恢复初始尺寸','action','reset'))+note('身高缩放骨架，体重近似修正体宽。片簧按等效厚度更新。代码名对应交互参数，制造文件为基准尺寸。'))+card('节段与助力估计',readings())
 if(tab===2)h=card('提举工况',presets()+slider('load')+slider('angle')+assist()+row(btn('播放 / 暂停','action','play')+btn('纤维应变','field','strain')+btn('等效应力','field','stress')))+card('L4–L5 · 提举行程','<div id="chart"></div>'+readings()+note('3 400 N、6 400 N 为历史压缩力参考线，1 000 N 为剪切参考值。低于参考线并不保证安全。'))+card('L4–L5 有限元参考场','<div id="ref"></div>'+note('云图仅切换离散求解工况。滑块驱动的力学读数独立重算，连续参数不触发新的有限元求解。'))
 if(tab===3)h=card('护腰支具 · '+(mfg.mass_g/1000).toFixed(3)+' kg',row(btn('装配回放','action','assemble')+btn('显示支具','toggle','brace')+btn('锚板特写','action','plate'))+slider('assembly')+'<div id="cnc"></div>')+card('制造物料',search('bomFilter','检索部件、材料')+'<div id="bom" class="stack"></div>')+card('下载 · 上机前须复核','<div class="stack">'+mfg.downloads.map(d=>'<a class="link" href="'+esc(d.href)+'" download title="'+esc(d.desc)+'"><i>'+esc(d.label)+'</i><small>'+esc(d.format)+' · '+esc(d.size_human)+'</small></a>').join('')+'</div>')
 $('.ce-drawer-body').innerHTML=h;$('.ce-drawer-body').scrollTop=0;filter();refresh()
}
function filter(){
 let q=$('#partsFilter')?.value.trim().toLowerCase()||''
 if($('#parts'))$('#parts').innerHTML=view.parts.filter(o=>(o.name+' '+o.id).toLowerCase().includes(q)).map(o=>btn('<i>'+esc(o.name)+'</i><small>'+(layers[o.layer]||'载荷')+'</small>','part',o.id)).join('')
 q=$('#bomFilter')?.value.trim().toLowerCase()||''
 if($('#bom'))$('#bom').innerHTML=mfg.bom.filter(o=>JSON.stringify(o).toLowerCase().includes(q)).map(o=>'<div>'+esc(o.name)+' × '+o.qty+' · '+Number(o.mass_g).toFixed(1)+' g<div class="desc">'+esc(o.group)+' / '+esc(o.material)+'</div></div>').join('')
}
function chart(){
 let c=sim.curves[s.pose],pts=c.map(({angle})=>solve({...s,angle})),max=Math.max(7200,...pts.map(x=>x.c4)),y=a=>136-118*a/max,x=i=>29+i*245/(pts.length-1)
 let bars=[[3400,'#f4bc49'],[6400,'#f17969'],[1000,'#6cbada']].map(([a,color])=>'<path stroke="'+color+'" stroke-dasharray="3 3" d="M29 '+y(a)+'H275"/><text x="0" y="'+(y(a)+3)+'" fill="'+color+'">'+a+'</text>').join('')
 let curves=[['c4','#4ce1c4'],['s4','#70bdff']].map(([k,col])=>'<polyline points="'+pts.map((p,i)=>x(i)+','+y(p[k])).join(' ')+'" stroke="'+col+'" stroke-width="2" fill="none"/>').join('')
 const now=29+245*(s.angle-c[0].angle)/(c.at(-1).angle-c[0].angle)
 const guide='<path stroke="#819e9b" stroke-dasharray="2 3" d="M'+now+' 17V136"/>'+['c4','s4'].map((k,j)=>'<circle cx="'+now+'" cy="'+y(s[k])+'" r="3.1" stroke-width="1" stroke="#102428" fill="'+(j?'#70bdff':s.c4>=3400?'#ff8176':'#4ce1c4')+'"/>').join('')
 let h='<svg viewBox="0 0 282 156" font-size="10" fill="#a7bfbb"><text x="1" y="11">N</text><text x="30" y="11" fill="#4ce1c4">压缩</text><text x="77" y="11" fill="#70bdff">剪切</text>'+bars+curves+guide+'<path fill="none" stroke="#647672" d="M29 17V136H275"/><text x="27" y="151">'+c[0].angle+'°</text><text x="131" y="151">前屈角</text><text x="250" y="151">'+c.at(-1).angle+'°</text></svg>'
 $('#chart').innerHTML=h
 let key=s.brace?s.reference:s.pose,F=sim.field[key]
 $('#ref').textContent=poseName[key]+' · 髓核压力 '+Number(F.pressure).toFixed(2)+' MPa'
 let pl=sim.summary?.[key];if(pl)$('#ref').textContent+=' · 后外侧纤维拉应变 '+(pl.plStrain*100).toFixed(2)+'% · 等效应力 '+Number(pl.plStress).toFixed(2)+' MPa'
}
function preview(){
 let path=mfg.cnc||[],u=s.assembly/100
 let xs=path.map(v=>v[0]),ys=path.map(v=>v[1]),lo=Math.min(...xs),hi=Math.min(...ys),w=Math.max(...xs)-lo,h=Math.max(...ys)-hi
 const pts=path.map(([x,y])=>(8+(x-lo)*260/(w||1))+','+(68+(y-hi)*32/(h||1)))
 $('#cnc').innerHTML='<svg viewBox="0 0 280 126" fill="#96b3ae" font-size="10"><text y="12">骨盆框 · 分层示意</text><rect x="8" y="20" width="260" height="30" fill="#253c3b"/>'+Array.from({length:Math.floor(12*u)},(_,i)=>'<path d="M8 '+(49-i*2.5)+'h260" stroke="#56ddc2" stroke-width="1.6"/>').join('')+'<polyline points="'+pts.join(' ')+'" stroke="#6c7878" fill="none"/><polyline points="'+pts.slice(0,Math.ceil(pts.length*u)).join(' ')+'" stroke="#efbd74" stroke-width="2" fill="none"/><text y="120">碳板 CNC · XY 轨迹</text></svg>'
}
function refresh(){
 const n=a=>round(a)+' N',danger=s.c4>=3400||s.c5>=3400
 for(let [id,v] of Object.entries({k4:s.c4,k5:s.c5,ks:s.s4})){$('#'+id).textContent=n(v);$('#'+id).style.color=v>=(id==='ks'?1000:3400)?'#ff8176':''}
 $('#pose').textContent=poseName[s.pose]+(s.brace?' · 助力':'')
 $('#gauge').innerHTML=n(s.c4)+' <small>L4–L5</small>'
 $('#status').textContent=(danger?'压缩超参考线':'压缩低于参考线')+(innerWidth<590?'\n前剪 ':' · 前剪 ')+n(s.s4)
 $('#status').style.color=danger?'#ff8176':'#7dd3c2'
 $$('[data-key]').forEach(el=>{let k=el.dataset.key;el.value=s[k];let out=$('[data-out="'+k+'"]');if(out)out.textContent=(k==="stiffness"?s[k].toFixed(2):s[k])+fields[k][3]})
 for(let [id,fn] of Object.entries({layer:k=>s.layers.includes(k),part:k=>k==s.selected,toggle:k=>s[k],case:k=>s.pose===k,mode:k=>s.mode===k,axis:k=>s.axis===k,field:k=>s.field===k,tool:k=>s.moveTool===k}))$$('[data-'+id+']').forEach(b=>b.classList.toggle(id==='mode'?'active':'on',!!fn(b.dataset[id])))
 if($('#metrics')){
  let base=solve({...s,brace:false}),red=(100*(1-s.c4/base.c4)).toFixed(1)
  $('#metrics').innerHTML=Object.entries({'L4–L5 压缩':n(s.c4),'L5–S1 压缩':n(s.c5),'L4–L5 前剪':n(s.s4),'L5–S1 前剪':n(s.s5),'竖脊肌拉力':n(s.muscle),'L4–L5 压缩 / 3400 N':(s.c4/3400).toFixed(2),'助力矩':s.torque.toFixed(1)+' N·m','压缩降幅':red+'%','片簧安全系数':s.sf?.toFixed(2)||'未加载'}).map(([k,v])=>'<span>'+k+'</span><b>'+v+'</b>').join('')
 }
 if($('#clash'))$('#clash').textContent='关节代理 · '+(s.proxies?'开启':'关闭')+'　'+(s.height!==175.3||s.mass!==77.3?'非基准体型':'BVH 离散审计角域内')+' · 代理不含软组织接触'
 if($('#chart'))chart();if($('#cnc'))preview()
}

function extra(){
 let h='',r=k=>'<input type="range" aria-label="'+fields[k][0]+'" data-key="'+k+'" min="'+fields[k][1]+'" max="'+fields[k][2]+'"><output data-out="'+k+'"></output>'
 if(s.mode==='section')h=['X','Y','Z'].map(k=>btn(k,'axis',k)).join('')+r('cut')
 if(s.mode==='explode')h='剥离'+r('explode')
 if(s.mode==='move')h=btn('平移 XY','tool','translate')+btn('旋转 XY','tool','rotate')+btn('深度 / 滚转','tool','depth')
 if(s.mode==='drag')h='拖躯干调前屈 · 腿调下蹲 · 箱体调力臂'
 $('#extra').innerHTML=h;$('#extra').hidden=!h
}
function send(patch={}){
 if(patch.mode){patch={avatar:patch.mode==='avatar',explode:patch.mode==='explode'?s.explode||43:0,...patch}}
 Object.assign(s,patch)
 for(let [k,[,a,b]] of Object.entries(fields))s[k]=clamp(Number(s[k]),a,b)
 s.reference=s.stiffness>2*123000*40*2.8**3/(12000*427.5)&&sim.field.brace425?'brace425':'brace'
 Object.assign(s,solve(s))
 if(patch.mode)extra()
 view?.update();refresh()
 return structuredClone(s)
}
const preset=k=>({pose:k,...(k==='squat'?{angle:20,knee:90,reach:25}:{angle:65,knee:0,reach:45})})
const mode=m=>send({mode:m==='avatar'&&s.avatar?'orbit':m})
function reset(){playing=false;view.home();return send(structuredClone(defaults))}
function say(txt){let b=$('#reply');b.hidden=false;b.textContent=txt;clearTimeout(timer);timer=setTimeout(()=>b.hidden=true,3600)}
const isolate=()=>({spineOnly:true,layers:['bone'],mode:'orbit',cutaway:false,selected:null,field:null,brace:false})
function execNaturalLanguage(raw){
 let t=raw.trim().replace(/\s/g,''),p={},old=s.c4,oldShear=s.s4
 if(/默认|重置|还原/.test(t)){reset();say('已恢复初始姿态');return true}
 if(/直腿|屈膝|深蹲|偏心/.test(t))Object.assign(p,preset(t.includes('偏心')?'asym':Math.max(t.lastIndexOf('屈膝'),t.lastIndexOf('深蹲'))>t.lastIndexOf('直腿')?'squat':'stoop'),{mode:'orbit',spineOnly:false,layers:['muscle','organ','bone']})
 if(/425|430/.test(t)&&/护腰|片簧|卡座|外骨骼|支具/.test(t))p.stiffness=2*123000*40*2.8**3/(12000*(t.includes('425')?425:430))
 if(/护腰|外骨骼|支具/.test(t))p.brace=!/脱|摘|解除|关闭|取消|不穿/.test(t)
 if(/剥离|全脊柱|隔离|脊柱骨架/.test(t))Object.assign(p,isolate())
 else if(/骨架|线架|Avatar/i.test(t))p.mode=/关闭|退出/.test(t)?'orbit':'avatar'
 if(/横断|剖|截面|切面/.test(t))Object.assign(p,{mode:'section',axis:/矢状|x/i.test(t)?'X':/冠状|z/i.test(t)?'Z':'Y',cut:0,spineOnly:/L4/i.test(t),field:'stress',layers:['bone','organ']})
 if(/应变|应力|云图|髓核/.test(t))p.field=/关闭|隐藏/.test(t)?null:t.includes('应变')?'strain':'stress'
 if(/爆炸|拆解/.test(t))Object.assign(p,{mode:'explode',explode:Number(t.match(/([0-9]+)%/)?.[1]||55),spineOnly:false,layers:Object.keys(layers)})
 if(/拖拽/.test(t))p.mode='drag'
 for(let m of t.matchAll(/(增加|加大|减少|减小|再加|再减|增|减|加|\+|-)?(\d+(?:\.\d+)?)(公斤|千克|kg|厘米|cm|度|°)/gi)){
  let k=/kg|公斤|千克/i.test(m[3])?(/体重/.test(t)?'mass':'load'):/cm|厘米/i.test(m[3])?(/身高/.test(t)?'height':'reach'):/膝角|屈膝角/.test(t)?'knee':'angle'
  p[k]=m[1]?s[k]+(/减|-/.test(m[1])?-1:1)*Number(m[2]):Number(m[2])
 }
 if(!Object.keys(p).length){say('试试「直腿弯腰 65 度搬起 20 公斤」');return false}
 send(p)
 let reply=poseName[s.pose]+' '+s.angle+'° · '+s.load+' kg · L4–L5 '+round(s.c4)+' N'
 if(p.pose==='squat')reply='屈膝模型 · L4 压缩 '+round(s.c4)+' N ('+((s.c4/old-1)*100).toFixed(1)+'%) · 剪切 '+round(s.s4)+' N ('+((s.s4/oldShear-1)*100).toFixed(1)+'%)'
 if(p.pose==='stoop')reply+=' · L5–S1 '+round(s.c5)+' N'+(s.c5>3400?' 超过 3400 N':'')
 if(p.brace){
  const base=solve({...s,brace:false}),drop=(x,y)=>((1-x/y)*100).toFixed(2)+'%'
  reply='同姿态模型 · 竖脊肌减力 '+drop(s.muscle,base.muscle)+' · L4 压缩降幅 '+drop(s.c4,base.c4)
  if(t.includes('28%')||t.includes('28％'))reply+=' · 峰压降低 28% 未经验证'
 }
 if(p.mode==='section')reply='L4–L5 参考场 · 髓核压力 '+Number(sim.field[s.brace?s.reference:s.pose].pressure).toFixed(2)+' MPa'
 s.lastReply=reply;say(reply);return true
}
function run(type){
 if(playing===type){playing=false;return}
 playing=type;elapsed=0;previous=0
 let M=sim.motion?.[s.pose],max=s.pose==='squat'?20:65
 const loop=t=>{
  if(playing!==type)return
  if(!previous)previous=t
  elapsed+=t-previous;previous=t
  let u=clamp(elapsed/(type==='play'?3000:4800),0,1),m=M?.[round((M.length-1)*u)]
  send(type==='play'?{angle:round(m?.angle??max*(1+Math.cos(u*Math.PI))/2),knee:round(m?.knee??s.knee)}:{brace:true,assembly:round(100*u)})
  if(u<1)requestAnimationFrame(loop);else playing=false
 }
 requestAnimationFrame(loop)
}
function drawer(open){$('.ce-drawer').classList.toggle('collapsed',!open);document.body.classList.toggle('solo',!open);$('#drawer').setAttribute('aria-expanded',String(open))}
drawer(!mobile.matches);document.body.classList.add('drawer-ready');mobile.addEventListener('change',()=>drawer(!mobile.matches))
document.body.classList.toggle('cover',cover)
$('#modes').innerHTML=Object.entries(modes).map(([k,v])=>'<button class="ce-mode-btn" data-mode="'+k+'">'+v+'</button>').join('')
$('#drawer').onclick=()=>drawer($('.ce-drawer').classList.contains('collapsed'));$('#reset').onclick=reset
$$('.ce-tab').forEach((b,i)=>b.onclick=()=>{tab=i;panel()})
document.addEventListener('click',e=>{
 let b=e.target.closest('button');if(!b)return
 let d=b.dataset
 if(d.mode)mode(d.mode)
 if(d.case)send({...preset(d.case),spineOnly:false})
 if(d.axis)send({axis:d.axis})
 if(d.tool)send({moveTool:d.tool})
 if(d.say)execNaturalLanguage(d.say)
 if(d.leaf)send({brace:true,stiffness:2*123000*40*2.8**3/(12000*Number(d.leaf))})
 if(d.field)send({field:s.field===d.field?null:d.field})
 if(d.toggle)send({[d.toggle]:!s[d.toggle]})
 if(d.layer)send({layers:s.layers.includes(d.layer)?s.layers.filter(k=>k!==d.layer):[...s.layers,d.layer],spineOnly:false,cutaway:false})
 if(d.part!==undefined){let obj=view.parts.find(o=>o.id==d.part);send({selected:obj.id,layers:[...new Set([...s.layers,obj.layer])],spineOnly:false,avatar:false})}
 if(d.action==='reset')reset()
 if(d.action==='plate'){
  playing=false;send({brace:true,mode:'orbit',assembly:100,spineOnly:false,selected:null,field:null})
  view.inspectPlate();if(mobile.matches)drawer(false)
 }
 if(d.action==='spine')send(isolate())
 if(d.action==='avatar')mode('avatar')
 if(d.action==='all')send({layers:Object.keys(layers),spineOnly:false,mode:'orbit',cutaway:true})
 if(d.action==='play'||d.action==='assemble')run(d.action)
})
document.addEventListener('input',e=>{let k=e.target.dataset.key;if(k)send({[k]:Number(e.target.value),...(k==='assembly'?{brace:true}:{})});if(e.target.type==='search')filter()})
$('form').onsubmit=e=>{e.preventDefault();execNaturalLanguage($('#nl').value);$('#nl').value=''}
view=await stage(s,sim,send)
Object.assign(s,solve(s));panel();send({});$('#boot').hidden=true
window.CANTUS_ENG={execNaturalLanguage,applyControlSignal:cmd=>typeof cmd==='string'?execNaturalLanguage(cmd):send(cmd),getLiveState:()=>({...structuredClone(s),grips:view.grips(),context:view.context}),setMode:m=>send({mode:m})}

window.__CANTUS_NATIVE_BRAND=true
