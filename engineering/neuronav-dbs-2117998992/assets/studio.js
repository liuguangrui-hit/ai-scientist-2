import {FEM, clamp} from './physics.js'
import {Studio} from './scene.js'
const $=sel=>document.querySelector(sel)
const $$=sel=>[...document.querySelectorAll(sel)]
const on=(sel,event,fn)=>$(sel).addEventListener(event,fn)
const show=(sel,text)=>{$(sel).textContent=text}
const pct=x=>x.toFixed(1)+'%'
const fmt=(x,d=2)=>x.toFixed(d)
const mobile=matchMedia('(max-width:820px)')
const cover=new URLSearchParams(location.search).has('cover')
let s,fem,mfg,studio,current,opposite,key='',drag=null,toastTimer,animation=null
const defaults=()=>({mode:'orbit',view:'atlas',yaw:39,pitch:14,roll:0,zoom:1,x:0,y:0,z:0,
 selected:'',tab:0,explode:0,axis:'X',orthogonal:false,section:0,avatar:false,proxy:false,opacity:70,
 layers:{cortex:true,fibers:true,roi:true,rod:true,field:true,frame:true},
 field:'vta',contact:'sector',...baseParams(),diameter:12.7,contact_h:15,pitchGap:20})
function baseParams(){
 const b=fem.data.baseline
 return {current:b.mA,width:b.us,hz:b.Hz,depth:b.depth,offset:b.offset,angle:b.angle}
}
const limits={
 yaw:['水平旋转',-180,180,1,'°'],pitch:['俯仰角',-90,90,1,'°'],roll:['滚转角',-180,180,1,'°'],
 zoom:['缩放',.5,2.5,.05,'×',2],x:['水平位移',-45,45,1,'%'],y:['纵向位移',-45,45,1,'%'],z:['纵深位移',-80,80,1,' u'],
 opacity:['皮层透明度',0,100,1,'%'],depth:['轴向滑移',-1,1,.05,' mm',2],angle:['触点方位',0,360,1,'°'],
 current:['电流幅值',.5,6,.1,' mA',1],width:['脉冲宽度',30,180,1,' μs'],hz:['脉冲频率',60,185,1,' Hz'],offset:['径向偏置',0,2,.05,' mm',2],
 diameter:['diameter',11.7,13.7,.1,' mm',1],contact_h:['contact_h',12,16,.1,' mm',1],pitchGap:['pitch',18,21,.1,' mm',1],
 explode:['',0,100,1,'%'],section:['',-100,100,1,'%']
}
const layers={cortex:['半球表面','8ebed2'],fibers:['示意纤维','36cbbf'],rod:['八触点棒','e0ba7f'],field:['VTA 包络','eba551'],roi:['合成核团','83cbc0'],frame:['弧形展架','a0adb4']}
const modes={orbit:'拖动旋转，滚轮或双指缩放。选择图层名称显示引线。',pose:'平拖改变位置，按住 Shift 拖动旋转，右键拖动滚转和纵深。六个自由度也可在姿态面板单独调整。',part:'上下拖动体模棒，左右拖动改变触点方位。显示值为体模位移，实物教具放大十倍。',explode:'拖动展开度，分离半球、纤维、合成核团与展示触点。',section:'滑动浏览群体模板切片。体模局部可查看同轴场截面，二者未配准。',avatar:'金色直线表示达到场阈值的合成采样线，薄荷色箭头按电位差分绘制。'}
function message(t){
 clearTimeout(toastTimer)
 show('#toast',t);$('#toast').hidden=false
 toastTimer=setTimeout(()=>$('#toast').hidden=true,3500)
}
function drawer(open){
 $('#drawer').classList.toggle('collapsed',!open)
 $('#drawer').inert=!open
 $('#toggle').setAttribute('aria-expanded',open)
 document.body.classList.toggle('expanded',!open)
 requestAnimationFrame(render)
}
function sliderTrack(el){
 el.style.setProperty('--progress',(100*(+el.value-el.min)/(el.max-el.min))+'%')
}
function controls(sel,keys,prefix=''){
 $(sel).innerHTML=keys.reduce((a,k)=>{
  const [label,lo,hi,inc]=limits[k]
  return a+'<label class="slider"><span>'+label+'</span><input type="range" min="'+lo+'" max="'+hi+'" step="'+inc+'" id="'+prefix+k+'" data-param="'+k+'"><output></output></label>'
 },'')
}
function setNumber(k,v){
 if(!limits[k]||!Number.isFinite(+v))return
 const [,lo,hi,inc,,dec=0]=limits[k]
 s[k]=+clamp(Math.round(v/inc)*inc,lo,hi).toFixed(dec)
}
function view(v){
 if(!['atlas','local','frame'].includes(v))return
 s.view=v;s.x=s.y=s.z=0;s.zoom=1;s.selected=''
 if(v==='frame'){s.yaw=22;s.pitch=16;s.layers.frame=true}
 if(v==='local'){s.yaw=42;s.pitch=22}
 if(v==='atlas'){s.yaw=39;s.pitch=14}
 s.roll=0
 if(s.mode==='section')orient()
}
function orient(){
 const axis=s.axis
 s.yaw=axis==='X'?90:0;s.pitch=axis==='Z'?90:0;s.roll=0
 if(s.orthogonal){s.yaw=44;s.pitch=13;return}
 if(s.view==='local'&&axis!=='Z')s.yaw+=s.angle
 if(s.yaw>180)s.yaw-=360
}
function mode(k){
 k=({drag:'part',explosion:'explode',slice:'section',skeleton:'avatar',transform:'pose','6dof':'pose'})[k]||k
 if(!(k in modes))return false
 if(s.mode==='section'&&k!=='section')viewAfterCut()
 s.avatar=k==='avatar';s.mode=k
 if(k!=='section'||s.view!=='atlas')s.orthogonal=false
 if(k!=='explode')s.explode=0
 if(k==='explode'&&!s.explode)s.explode=45
 if(k==='part'){
  if(s.view==='atlas')view('local')
  s.selected='rod';s.layers.rod=true
 }
 if(k==='section'){
  if(s.view==='frame')s.view='atlas'
  s.selected='';s.layers.cortex=true;orient()
 }
 if(k==='avatar'&&s.view==='atlas')view('local')
 return true
}
function viewAfterCut(){s.yaw=39;s.pitch=14;s.roll=0}
function tab(i,choose=true){
 s.tab=i
 $('.ce-drawer-body').scrollTop=0
 if(choose){
  stop()
  mode('orbit')
  view(['atlas','local','local','frame'][i])
  if(i===3)plan()
 }
}
function update(){
 const stateKey=[s.contact,s.current,s.width,s.hz,s.depth,s.angle,s.offset,s.field].join('/')
 if(stateKey!==key){
  current=fem.run(s)
  opposite=fem.run({...s,contact:s.contact==='ring'?'sector':'ring'})
  key=stateKey
  fem.plot($('#cross'),s)
  const ring=s.contact==='ring'?current:opposite,sector=s.contact==='sector'?current:opposite
  const rows=[['','全向','定向'],['VTA · mm³',fmt(ring.volume),fmt(sector.volume)],['STN 覆盖率',pct(ring.coverage),pct(sector.coverage)],['IC 溢出 · mm³',fmt(ring.leak,3),fmt(sector.leak,3)],['命中采样线',ring.fibers,sector.fibers]]
  $('#comparison').innerHTML=rows.reduce((html,row,i)=>{
   const type=i?'td':'th'
   return html+'<tr>'+row.reduce((a,v)=>a+'<'+type+'>'+v+'</'+type+'>','')+'</tr>'
  },'')
  const diff=100*(ring.leak-sector.leak)/ring.leak
  show('#diff',ring.leak?'定向相对全向，IC 溢出体积'+(diff>=0?'减少 ':'增加 ')+pct(Math.abs(diff))+'。':'全向溢出为零，无法计算相对降幅。')
  const m=current
  show('#topVol',fmt(m.volume,1));show('#topCover',pct(m.coverage));show('#topSpill',pct(m.spill))
  show('#coverage',pct(m.coverage));show('#spill',pct(m.spill))
  $('#covBar').value=m.coverage;$('#icBar').value=m.spill
  $('#spill').classList.toggle('warn',m.spill>0)
  show('#mapName',(s.contact==='ring'?'全向':'定向')+' · '+fmt(s.current,1)+' mA · '+s.angle+'°')
  show('#mapLabel',s.field==='potential'?'电位 0–2 V · 超出色阶饱和':'场强 0–0.8 V/mm · 白线 0.20 V/mm')
  const alert=[]
  const row=(title,value,flag=false)=>{
   if(flag)alert.push(title)
   return '<div class="row"><span>'+title+'</span><b class="'+(flag?'warn':'')+'">'+value+'</b></div>'
  }
  const stats=row('VTA 体积',fmt(m.volume)+' mm³')+row('采样线命中',m.fibers+' / 48')+
   row('电位采样峰值',fmt(m.voltage)+' V')+row('每相电荷',fmt(m.charge,3)+' μC')+
   row('电荷密度',fmt(m.density)+' / 30 μC/cm²',m.density>=30)+row('Shannon k',fmt(m.shannon)+' / 1.5',m.shannon>=1.5)+
   row('稳态温升',fmt(m.temp,3)+' / 1 °C',m.temp>=1)+
   '<p class="'+(alert.length?'warn':'')+'">'+(alert.length?alert.join('、')+' 达到教学筛线':'三项均低于教学筛线')+(m.spill>0?' · IC 存在交叠':'')+'</p>'
  for(const el of $$('.stats'))el.innerHTML=stats
 }
 const g=mfg.geometry,padMass=mfg.bom.reduce((a,b)=>a+(b.id.startsWith('pad')?b.mass_g:0),0)
 const mass=mfg.total_mass_g+padMass*((s.diameter**2-g.contact_id**2)/(g.diameter**2-g.contact_id**2)*s.contact_h/g.contact_h-1)
 const margin=(g.bore_d-s.diameter)/2
 show('#mass','教具尺寸预览 · 总质量 '+fmt(mass)+' g，名义径向余量 '+fmt(margin)+' mm。尺寸只更新展件，有限元场保持基线几何。桌面试杆欧拉载荷比 '+fmt(fem.data.mechanics.ratio)+'。')
 show('#clash','基线 BVH · '+mfg.clash.new_clashes+' 处新增干涉 · 最小余量 '+fmt(mfg.clash.min_clearance_mm,3)+' mm')
 show('#hint',modes[s.mode])
 for(const el of $$('[data-param]')){
  const k=el.dataset.param,par=limits[k]
  el.value=k==='opacity'?100-s[k]:s[k]
  el.nextElementSibling.textContent=(+el.value).toFixed(par[5]||0)+par[4]
  sliderTrack(el)
 }
 for(const sel of ['#explode','#sectionPos','#progress']){const el=$(sel);if(sel!=='#progress')el.value=sel==='#explode'?s.explode:s.section;sliderTrack(el)}
 $('#sectionAxis').value=s.orthogonal?'XY':s.axis;$('#field').value=s.field
 $('#sectionAxis option[value="XY"]').disabled=s.view!=='atlas'
 show('#exOut',s.explode+'%');show('#secOut',s.section+'%')
 const isEx=s.mode==='explode',isSec=s.mode==='section'
 $('#tool').hidden=!isEx&&!isSec;$('#exTool').hidden=!isEx;$('#sliceTool').hidden=!isSec
 for(const k of ['tab','mode','view','contact'])for(const el of $$('[data-'+k+']')){
  const ok=String(s[k])===el.dataset[k]
  el.classList.toggle('active',ok);el.setAttribute('aria-pressed',ok)
 }
 for(const el of $$('[data-page]'))el.hidden=+el.dataset.page!==s.tab
 $('#summary').hidden=s.tab===3
 for(const el of $$('[data-eye]')){
  const k=el.dataset.eye
  el.setAttribute('aria-pressed',s.layers[k])
  el.closest('.layer').classList.toggle('chosen',s.selected===k)
 }
 for(const k of ['proxy','avatar'])$('#'+k).classList.toggle('active',s[k])
 const legend=s.view==='atlas'?[['e5ae6b','SCC'],['4adcda','VIM'],['aba5ff','FX']]:s.view==='frame'?[['b2ccd1','桌面展示架'],['e4b469','分段棒']]:[['5bdbbd','STN'],['ef9879','IC'],['ffb265','VTA']]
 $('#legendList').innerHTML=legend.reduce((a,[c,v])=>a+'<span><i style="background:#'+c+'"></i>'+v+'</span>','')
 show('#legendHint',s.mode==='part'?'上下滑移 / 左右旋转':s.mode==='section'?'切片 · '+s.axis+' / '+s.section+'%':s.view==='atlas'?'群体模板 · 2,320 条示意纤维 · 体模独立放大':s.view==='frame'?'非功能展示样件 · 概念布局':'局部合成场 · 0.25 mm 采样 · 无影像配准')
 render()
}
function render(){if(current)studio.render(s,current,cover)}
function stop(){
 clearInterval(animation);animation=null
 show('#play','扫幅回放');show('#assemble','播放')
}
function reset(){
 stop();s=defaults();$('#progress').value=0;tab(0,false)
}
function speak(text){
 const str=String(text).trim(),m=(p)=>str.match(p)
 let ok=false,msg=''
 stop()
 if(/重置|恢复默认|复位/.test(str)){reset();ok=true;msg='已恢复基线'}
 else if(/对比|比较/.test(str)){
  tab(2);s.contact='sector';s.field='vta';s.layers.field=true
  if(mobile.matches)drawer(true)
  ok=true;msg='已生成同条件全向与定向对比'
 }else if(/弧形|框架|展架|锁帽|锁止|推进器/.test(str)){
  mode('orbit');view('frame');s.selected=/锁/.test(str)?'cap':'frame';ok=true;msg='展示架与锁帽 · 非功能教具'
 }else if(/剖切|切片|矢状|轴向面|冠状/.test(str)){
  s.view='atlas';s.orthogonal=/矢状/.test(str)&&/冠状/.test(str)||/xy|双切面/i.test(str)
  s.axis=s.orthogonal||/矢状|x/i.test(str)?'X':/冠状|y/i.test(str)?'Y':'Z'
  mode('section');setNumber('section',m(/(-?\d+)\s*%/)?.[1]||0)
  ok=true;msg='已切换 '+(s.orthogonal?'X + Y':s.axis)+' 面 · 模板不提供路径判断'
 }else if(/骨架|线架|avatar/i.test(str)){
  mode(/关闭|隐藏/.test(str)?'orbit':'avatar');ok=true;msg=s.avatar?'已显示合成采样线与电场向量':'已隐藏骨架'
 }else if(/爆炸|拆解/.test(str)){
  mode('explode');setNumber('explode',m(/(\d+)/)?.[1]||45);ok=true;msg='分层展开 '+s.explode+'%'
 }else if(/拖拽|推拉/.test(str)){mode('part');ok=true;msg='上下滑移，左右旋转'}
 else if(/连接组|整脑|全脑|总览/.test(str)){mode('orbit');view('atlas');ok=true;msg='已显示群体模板与示意纤维'}
 else{
  const values=[['current',/(\d+\.?\d*)\s*(?:ma|毫安)/i],['width',/(\d+\.?\d*)\s*(?:μs|µs|us|微秒)/i],['hz',/(\d+\.?\d*)\s*(?:hz|赫兹)/i],['offset',/偏[置移][^0-9]*(\d+\.?\d*)/],['depth',/(?:深度|滑移)[^\d-]*(-?\d+\.?\d*)/]]
  for(const [k,re] of values){
   const r=m(re)
   if(r){setNumber(k,(/增加|加上|再加/.test(str)?s[k]:/减小|减少/.test(str)?s[k]-2*r[1]:0)+Number(r[1]));ok=true}
  }
  if(/电位|电场|场强|激活|VTA|全向|定向|分段|环形|体模/i.test(str))ok=true
  if(ok){
   mode('orbit');view('local')
   if(/定向|分段/.test(str))s.contact='sector'
   if(/全向|环形/.test(str))s.contact='ring'
   s.field=/电位/.test(str)?'potential':/电场|场强/.test(str)?'electric':'vta'
   s.layers.field=true;tab(2,false);msg='体模 · '+fmt(s.current,1)+' mA / '+s.width+' μs / '+s.hz+' Hz'
  }
  const rot=m(/(-?\d+\.?\d*)\s*(?:°|度)/)
  if(rot){
   const k=/触点|方位|角度|扭转/.test(str)?'angle':'yaw'
   const delta=/再|向左|向右|增加|减少|减小|顺时针|逆时针|转动/.test(str)
   const value=(delta?s[k]:0)+(/向左|减少|减小|逆时针/.test(str)?-1:1)*Number(rot[1])
   setNumber(k,k==='angle'?((value%360)+360)%360:((value+540)%360)-180)
   ok=true;msg=(k==='angle'?'触点方位 ':'水平旋转 ')+s[k]+'°'
  }
 }
 if(ok)update()
 if(ok&&/告警|电荷|温升|拉高/.test(str))msg='D '+fmt(current.density)+' μC/cm² · k '+fmt(current.shannon)+' · ΔT '+fmt(current.temp,3)+' °C'
 if(!ok)msg='可试试“展示弧形框架”或“沿冠状面剖切”'
 message(msg)
 return {ok,message:msg}
}
function live(){
 const {lines,...metrics}=current
 return {...s,layers:{...s.layers},...metrics,metrics:{...metrics},drawer:!$('#drawer').inert}
}
function apply(cmd){
 if(typeof cmd==='string')return speak(cmd)
 if(!cmd)return false
 if(cmd.reset)reset()
 if(cmd.mode)mode(cmd.mode)
 if(cmd.view)view(cmd.view)
 if('avatar' in cmd)mode(cmd.avatar?'avatar':'orbit')
 if(cmd.axis&&['X','Y','Z','XY'].includes(cmd.axis)){s.orthogonal=cmd.axis==='XY'&&s.view==='atlas';s.axis=cmd.axis[0];if(s.mode==='section')orient()}
 if(['vta','electric','potential'].includes(cmd.field))s.field=cmd.field
 if(['ring','sector'].includes(cmd.contact))s.contact=cmd.contact
 for(const k in limits)if(k in cmd)setNumber(k,cmd[k])
 if(cmd.param)setNumber(cmd.param,cmd.value)
 if('tab' in cmd)tab(clamp(+cmd.tab,0,3),false)
 if('drawer' in cmd)drawer(!!cmd.drawer)
 update();return live()
}
function bom(){
 const q=$('#find').value.trim().toLowerCase()
 const visible=mfg.bom.filter(row=>Object.values(row).join(' ').toLowerCase().includes(q))
 $('#bom').innerHTML=visible.reduce((a,r)=>a+'<div class="item"><div><small>'+r.group+' / '+r.id+'</small>'+r.name+' · '+r.material+' × '+r.qty+'</div><b>'+fmt(r.mass_g)+' g</b></div>','')||'<p class="caption">没有匹配的部件。</p>'
 show('#total',visible.length+' 项 · '+fmt(visible.reduce((n,r)=>n+r.mass_g,0))+' g')
}
function plan(){
 const t=+$('#progress').value/100,kind=$('#preview').value,ctx=$('#plan').getContext('2d')
 const w=540,h=182
 ctx.fillStyle='#0b1518';ctx.fillRect(0,0,w,h)
 ctx.lineWidth=1;ctx.strokeStyle='#172b2d'
 for(let i=0;i<w;i+=24){ctx.beginPath();ctx.moveTo(i,0);ctx.lineTo(i,h);ctx.stroke()}
 for(let j=0;j<h;j+=24){ctx.beginPath();ctx.moveTo(0,j);ctx.lineTo(w,j);ctx.stroke()}
 ctx.lineWidth=3;ctx.strokeStyle='#55dabd';ctx.fillStyle='#ccffec'
 let caption=''
 if(kind==='cnc'){
  const path=mfg.toolpath,n=Math.floor(t*(path.length-1))
  const at=i=>[270+(path[i][0]-90)*2.25,177-(path[i][1]-10)*2.08]
  for(const last of [path.length-1,n]){
   ctx.strokeStyle=last===n?'#64dbbf':'#425c61';ctx.beginPath();ctx.moveTo(...at(0))
   for(let i=1;i<=last;i++)ctx.lineTo(...at(i))
   ctx.stroke()
  }
  ctx.beginPath();ctx.arc(...at(n),6,0,Math.PI*2);ctx.fill()
  caption='弧轨空运行轨迹 · '+(n+1)+' / '+path.length+' 点 · 非加工指令'
 }else if(kind==='print'){
  for(let i=0;i<40;i++){
   ctx.strokeStyle=i/40<t?'#68dfc4':'#365758'
   ctx.beginPath();ctx.ellipse(270,153-i*3.1,48,15,0,0,Math.PI*2);ctx.stroke()
  }
  caption='放大棒芯分层示意 · '+Math.round(t*40)+' / 40 层 · 非切片文件'
 }else{
  const stage=Math.min(mfg.assembly.length-1,Math.floor(t*mfg.assembly.length))
  for(let i=0;i<5;i++){
   const x=68+i*100
   ctx.strokeStyle=i<=stage?'#54d4bc':'#435758';ctx.lineWidth=3
   if(i!==4){ctx.beginPath();ctx.moveTo(x+16,91);ctx.lineTo(x+84,91);ctx.stroke()}
   ctx.beginPath();ctx.arc(x,91,16,0,Math.PI*2);ctx.stroke()
   ctx.font='19px Consolas';ctx.textAlign='center';ctx.fillText(i+1,x,97)
  }
  s.explode=Math.round(100-t*100)
  caption=(stage+1)+' / '+mfg.assembly.length+' · '+mfg.assembly[stage]
 }
 show('#step',caption);sliderTrack($('#progress'))
}
function init(){
 controls('#poseControls',['opacity','depth','angle'])
 controls('#dof',['yaw','pitch','roll','x','y','z','zoom'])
 controls('#params',['current','width','hz','angle','offset','depth'],'param-')
 controls('#geometry',['diameter','contact_h','pitchGap'])
 controls('#drive',['current','width','hz'],'sim-')
 $('#param-current').id='current'
 show('#gridInfo',fem.n+'³ · '+fem.h+' mm')
 const icon='<svg viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="1.7"><path d="M2 12Q12 -2 22 12 12 26 2 12Z"/><circle cx="12" cy="12" r="3.2"/></svg>'
 $('#layers').innerHTML=Object.entries(layers).reduce((a,[k,[name,c]])=>a+'<div class="layer"><button data-select="'+k+'"><i class="dot" style="background:#'+c+'"></i>'+name+'</button><button data-eye="'+k+'" aria-label="切换'+name+'">'+icon+'</button></div>','')
 $('#downloads').innerHTML=mfg.downloads.reduce((a,v)=>a+'<a id="'+v.id+'" href="'+v.href+'" download="'+v.filename+'"><b>'+v.format+'</b><span>'+v.label+'<small>'+v.description+'</small></span><em>'+v.size_human+' ↓</em></a>','')
 bom()
 on('#find','input',bom)
 for(const el of $$('[data-param]'))el.oninput=()=>{
  stop();const k=el.dataset.param;setNumber(k,k==='opacity'?100-el.value:el.value);update()
 }
 on('#toggle','click',()=>drawer($('#drawer').inert))
 on('#reset','click',()=>{reset();drawer(!mobile.matches);update()})
 on('#defaults','click',()=>{Object.assign(s,baseParams(),{diameter:12.7,contact_h:15,pitchGap:20});update()})
 on('#home','click',()=>{view(s.view);update()})
 on('#focus','click',()=>{mode('orbit');view('local');if(mobile.matches)drawer(false);update()})
 on('#avatar','click',()=>{mode(s.avatar?'orbit':'avatar');update()})
 on('#proxy','click',()=>{s.proxy=!s.proxy;if(s.proxy)view('frame');update()})
 on('#explode','input',e=>{setNumber('explode',e.target.value);update()})
 on('#sectionAxis','change',e=>{s.orthogonal=e.target.value==='XY';s.axis=e.target.value[0];orient();update()})
 on('#sectionPos','input',e=>{setNumber('section',e.target.value);update()})
 on('#field','change',e=>{s.field=e.target.value;s.layers.field=true;update()})
 on('#play','click',()=>{
  if(animation){stop();return}
  show('#play','暂停')
  animation=setInterval(()=>{s.current=s.current>=6?.5:Math.min(6,+(s.current+.25).toFixed(2));update()},390)
 })
 on('#preview','change',()=>{stop();s.explode=0;$('#progress').value=0;plan();update()})
 on('#progress','input',()=>{stop();plan();update()})
 on('#assemble','click',()=>{
  if(animation){stop();return}
  if(+$('#progress').value===100)$('#progress').value=0
  show('#assemble','暂停')
  animation=setInterval(()=>{$('#progress').value=+$('#progress').value+2;plan();update();if(+$('#progress').value===100)stop()},120)
 })
 on('.ce-nl-bar','submit',e=>{e.preventDefault();speak($('#nl').value);$('#nl').value=''})
 document.addEventListener('click',e=>{
  const target=e.target.closest('button')
  if(!target)return
  const d=target.dataset
  if(d.nl){speak(d.nl);return}
  if(d.mode){stop();mode(d.mode==='avatar'&&s.avatar?'orbit':d.mode);message(modes[s.mode])}
  else if(d.view){mode('orbit');view(d.view)}
  else if(d.select){
   const key=d.select
   if(key==='frame')view('frame')
   else if(key==='cortex'||key==='fibers'){if(s.view!=='atlas')view('atlas')}
   else if(key!=='rod')view('local')
   s.selected=s.selected===key?'':key;s.layers[key]=true
  }else if(d.eye){s.layers[d.eye]=!s.layers[d.eye];if(d.eye==='frame'&&s.layers.frame)view('frame')}
  else if(d.tab)tab(+d.tab)
  else if(d.contact)s.contact=d.contact
  else return
  update()
 })
 const canvas=$('#scene'),points=new Map()
 let pinch=0
 canvas.oncontextmenu=e=>e.preventDefault()
 const spacing=()=>{const [a,b]=points.values();return Math.hypot(a[0]-b[0],a[1]-b[1])}
 canvas.onpointerdown=e=>{
  if(mobile.matches&&!$('#drawer').inert){drawer(false);return}
  if(canvas.hasPointerCapture(e.pointerId)===false&&e.isTrusted)canvas.setPointerCapture(e.pointerId)
  points.set(e.pointerId,[e.clientX,e.clientY])
  if(points.size>1){pinch=spacing();return}
  drag={x:e.clientX,y:e.clientY,state:{...s},alt:e.button===2||e.altKey,shift:e.shiftKey}
 }
 canvas.onpointermove=e=>{
  if(!points.has(e.pointerId)||!drag)return
  points.set(e.pointerId,[e.clientX,e.clientY])
  if(points.size>1){setNumber('zoom',drag.state.zoom*spacing()/Math.max(pinch,5));render();return}
  const dx=e.clientX-drag.x,dy=e.clientY-drag.y,p=drag.state
  if(s.mode==='part'){
   setNumber('depth',p.depth-dy/80);setNumber('angle',(p.angle+dx*1.3+3600)%360)
  }else if(s.mode==='pose'&&drag.alt){setNumber('roll',p.roll+dx*.42);setNumber('z',p.z-dy*.4)}
  else if(s.mode==='pose'&&!drag.shift){setNumber('x',p.x+100*dx/canvas.clientWidth);setNumber('y',p.y+100*dy/canvas.clientHeight)}
  else{
   setNumber('yaw',((p.yaw-dx*.42+5400+180)%360)-180);setNumber('pitch',p.pitch+dy*.35)
  }
  update()
 }
 canvas.onpointercancel=canvas.onpointerup=canvas.onlostpointercapture=e=>{points.delete(e.pointerId);drag=null;update()}
 canvas.onwheel=e=>{e.preventDefault();setNumber('zoom',s.zoom-Math.sign(e.deltaY)*.1);update()}
 canvas.ondblclick=()=>{view(s.view);update()}
 window.addEventListener('resize',render)
 mobile.addEventListener('change',()=>drawer(!mobile.matches))
 window.addEventListener('keydown',e=>{if(e.key==='Escape')drawer(false)})
}
async function start(){
 if(cover)document.body.classList.add('cover')
 const [data,gear]=await Promise.all(['sim','mfg'].reduce((a,k)=>[...a,fetch('./data/'+k+'_bundle.json').then(r=>r.json())],[]))
 fem=new FEM(data);mfg=gear;s=defaults();studio=new Studio()
 await studio.init($('#scene'),$('#labels'),fem,mfg)
 init();drawer(!mobile.matches&&!cover);update()
 requestAnimationFrame(()=>document.body.classList.add('loaded'))
 $('#loading').hidden=true
 window.CANTUS_ENG={ready:true,getLiveState:live,execNaturalLanguage:speak,applyControlSignal:apply,setMode:k=>{stop();const ok=mode(k);update();return ok}}
}
start().catch(error=>{show('#loading',error.message);console.error(error)})
