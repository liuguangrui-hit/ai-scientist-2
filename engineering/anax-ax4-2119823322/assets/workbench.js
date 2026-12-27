import {View} from './workbench-view.js'
import {f,solve,clamp} from './workbench-force.js'
import {renderPanel,sync,tools,listSteps} from './workbench-panel.js'
const el=id=>document.getElementById(id)
const cover=new URLSearchParams(location.search).has('cover')
document.documentElement.classList.toggle('clean',cover)
const mobile=()=>innerWidth<=820
function drawer(open){
 document.body.classList.toggle('closed',!open)
 el('drawer').classList.toggle('collapsed',!open)
 el('drawer').inert=!open
 el('drawerToggle').setAttribute('aria-expanded',open)
}
drawer(!cover&&!mobile())
const load=async name=>{
 const response=await fetch('./data/'+name+'.json')
 if(!response.ok)throw new Error(name+' · HTTP '+response.status)
 return response.json()
}
let noteTimer
function note(t,ms=3700){
 el('receipt').hidden=false;el('receipt').textContent=t
 clearTimeout(noteTimer);noteTimer=setTimeout(()=>el('receipt').hidden=true,ms)
 return t
}
async function boot(){
 const [data,sim,mfg]=await Promise.all(['mesh','sim_bundle','mfg_bundle'].map(load))
 data.clash_label=mfg.clash_label
 const view=new View(data,sim,cover),part=view.entries
 const ids=Object.keys(part).filter(id=>id!=='body')
 const nominal=()=>({L:sim.geometry.L,r:sim.geometry.r,y:sim.geometry.y,alpha:sim.geometry.alpha,c:sim.geometry.c})
 const zero=()=>Object.fromEntries(ids.map(id=>[id,0]))
 const blank=()=>({mode:'orbit',tab:'control',avatar:false,section:false,axis:'Z',cut:0,selected:null,params:nominal(),
   material:'PA12',orientation:'XY',tol:.15,cloud:false,progress:50,assembly:8,explosion:0,
   pose:[0,0,0,0,0,0],poseMode:'move',offsets:zero(),flap:0,tail:0,play:'',detail:false,plate:false,layer:100,removing:false})
 let s=blank(),F,prev='',frame=0,start=0,updated=0,lastFrame=0
 const calc=()=>{
  const key=[JSON.stringify(s.params),s.material,s.orientation,s.tol].join('/')
  if(key!==prev){F=solve(s,sim,data.mass_g,data.density_gcm3/1000);prev=key}
 }
 calc()
 function applyTravel(){
  if(!ids.includes(s.selected))s.selected='RF'
  s.removing=s.progress>50
  s.offsets[s.selected]=Math.abs(F.curve[s.progress][0]-F.travel)
 }
 function select(id){
  if(!part[id])return
  s.selected=id
  if(id==='body'){s.detail=false;s.cloud=false}
  s.progress=F.nearest(s.offsets[id]||0,s.removing)
 }
 function pull(id,offset){
  if(!ids.includes(id))return
  s.selected=id;s.removing=offset>s.offsets[id]
  s.offsets[id]=clamp(offset,0,35);s.progress=F.nearest(s.offsets[id],s.removing)
 }
 function schedule(amount){
  s.assembly=clamp(amount,0,8);s.explosion=(8-s.assembly)*12.5
  let current='legs'
  listSteps.forEach((group,i)=>group.forEach((id,j)=>{
   const t=clamp((s.assembly-i)*group.length-j,0,1),u=t*t*(3-2*t)
   s.offsets[id]=(1-u)*(id.startsWith('T')?17:id==='legs'?34:30)
   if(s.assembly>=i+j/group.length)current=id
  }))
  s.removing=s.play!=='assembly';select(current)
 }
 function draw(force=false){
  calc();view.draw(s,F,force);sync(s,F,sim,data,view)
 }
 function tick(now){
  frame=0
  if(!s.play)return
  if(now-lastFrame<26){frame=requestAnimationFrame(tick);return}
  lastFrame=now
  const elapsed=Math.max(0,(now-start)/1000)
  if(s.play==='flap')s.flap=6*Math.sin(elapsed*2*Math.PI*(sim.flap?.hz||2))
  if(s.play==='curve'){
   s.progress=Math.min(100,Math.round(elapsed*12.5));applyTravel()
   if(s.progress>=100)s.play=''
  }else if(s.play==='assembly'){
   schedule(elapsed/1.25)
   if(s.assembly===8){s.play='';note('11 处卡入完成 · 单接口插入力峰值 '+f(F.insert,1)+' N')}
   else if(updated!==s.selected){updated=s.selected;note(part[s.selected].p.name+' · 插入峰值 '+f(F.insert,1)+' N',1500)}
  }else if(s.play==='seat'){
   pull(s.selected,Math.max(0,updated*(1-clamp(elapsed/.68,0,1))**2))
   if(!s.offsets[s.selected]){s.play='';note('咔哒 · '+part[s.selected].p.name+' 已吸附回装')}
  }
  draw(s.play==='assembly'||!s.play&&elapsed>=10)
  if(s.play)frame=requestAnimationFrame(tick)
 }
 function stop(){s.play='';cancelAnimationFrame(frame);frame=0}
 function play(type,offset=0){
  stop();s.play=type;start=performance.now()-offset*1000;frame=requestAnimationFrame(tick)
 }
 function setTab(tab,action=true){
  if(!['control','model','sim','mfg'].includes(tab))return
  s.tab=tab
  if(action){
   stop();s.plate=false;view.requestFit=true
   if(tab==='model'||tab==='sim'){
    detail()
    if(tab==='sim'){
     s.progress=20;s.cloud=true;applyTravel()
    }else{s.progress=50;applyTravel()}
   }else whole()
  }
  renderPanel(s,data,mfg)
 }
 function whole(){
  s.plate=false;s.detail=false;s.cloud=false;s.section=false;s.mode='orbit'
  view.home();tools(s)
 }
 function detail(clip=true){
  if(!ids.includes(s.selected))select('RF')
  s.detail=true;s.plate=false;s.axis='Z';s.cut=0;s.section=clip;s.mode=clip?'section':'orbit'
  view.home();view.az=-.32;view.elev=1.1;tools(s)
 }
 function setMode(mode,quiet=false){
  const modes={轨道视角:'orbit',整机:'pose',零件拖拽:'drag',爆炸拆解:'explode',实时剖切:'section',骨架:'avatar',part:'drag',assembly:'explode',cut:'section',skeleton:'avatar',free:'pose','6dof':'pose'}
  mode=modes[mode]||mode
  if(!['orbit','pose','drag','explode','section','avatar'].includes(mode))return false
  stop()
  if(s.plate)whole()
  if(mode==='avatar'){
   s.avatar=!s.avatar
   if(!s.avatar&&s.mode==='avatar')s.mode='orbit'
   else if(s.mode==='orbit'&&s.avatar)s.mode='avatar'
  }else{
   if((mode==='pose'||mode==='explode')&&s.detail)whole()
   s.section=mode==='section'&&!s.section
   s.mode=mode==='section'&&!s.section?'orbit':mode
   if(mode==='explode'){
    s.explosion=s.explosion||65;schedule(8-s.explosion*.08);view.requestFit=true
   }
  }
  tools(s)
  if(!quiet)draw()
  return true
 }
 function reset(){
  stop();s=blank();view.home();setTab('control',false);drawer(!mobile()&&!cover)
  el('receipt').hidden=true;draw(true)
 }
 function assemble(){
  if(s.play==='assembly'){stop();return}
  const resume=s.assembly<8&&s.assembly>0?s.assembly:0
  whole();s.pose=blank().pose;s.flap=s.tail=0;s.avatar=false
  setTab('mfg',false);schedule(resume);play('assembly',resume*1.25)
 }
 function flap(){
  if(s.play==='flap'){stop();return}
  whole();schedule(8);s.selected=null;s.flap=0;s.tail=0;s.progress=50
  play('flap')
 }
 function seat(){
  if(!ids.includes(s.selected)){note('先选择待回装的模块');return}
  updated=s.offsets[s.selected]
  if(updated)play('seat')
  else note('该接口已处于锁合位置')
 }
 function tabIfNeeded(name){
  if(name!==s.tab)setTab(name,false)
 }
 function parameter(id,v){
  if(id==='ratio')id='r'
  const limits={L:[8.5,11],y:[.42,.9],alpha:[25,35],r:[.5,1],c:[.12,.40]}
  if(limits[id])s.params[id]=clamp(v,...limits[id])
  if(id==='tol')s.tol=clamp(v,.05,.35)
  calc()
  if(s.detail)applyTravel()
 }
 function change(id,value){
  stop()
  const v=Number(value)
  if(['L','y','alpha','ratio','r','c','tol'].includes(id))parameter(id,v)
  else if(id==='flap'||id==='tail'){const lim=id==='flap'?6:4;s[id]=clamp(v,-lim,lim)}
  else if(id==='pull'){if(!ids.includes(s.selected))select('RF');pull(s.selected,v)}
  else if(/^pose[0-5]$/.test(id))s.pose[Number(id[4])]=v
  else if(id==='progress'){
   if(!s.detail)detail()
   s.progress=clamp(Math.round(v),0,100);applyTravel()
  }else if(id==='layer'){
   if(!s.plate){whole();s.plate=true;view.home(true);tools(s)}
   s.layer=clamp(v,0,100)
  }else if(id==='material'&&['PA12','PETG','ABS'].includes(value))s.material=value
  else if(id==='orientation'&&['XY','Z'].includes(value))s.orientation=value
  else if(id==='cut')s.cut=clamp(v,-100,100)
  else if(id==='assembly'||id==='explosion'){
   if(s.detail||s.plate)whole()
   schedule(id==='assembly'?v:8-v*.08);view.requestFit=true
  }
 }
 function natural(raw){
  const text=String(raw).replaceAll(' ','').trim(),num=Number(text.match(/\d+(?:\.\d+)?/)?.[0]??0)
  const down=/减少|降低|减小|回退|下降|向下|左偏|收回|减去|[-−]/.test(text)
  const rel=/再|增加|减少|降低|减小|回退|多|少|加上|减去|向上|向下|上调|下调|继续/.test(text)
  const value=(v,lim=Infinity)=>clamp((rel?v:0)+(down?-1:1)*num,-lim,lim)
  let message=''
  if(!text)return {ok:false,message:note('可输入「按8步顺序拼装」')}
  const match=(re)=>re.test(text)
  if(match(/恢复默认|重置|复位/)){reset();message='已恢复初始装配'}
  else if(match(/8步|八步|按顺序|快装|逐件|逐一|拼装/)){
   stop();s.assembly=8;assemble();message='8 步快装 · 每个接口峰值 '+f(F.insert,1)+' N'
  }else if(match(/对比|等截面|锥形|变截面|循环|50次/)){
   setTab('sim');s.params=nominal();calc();s.progress=62;s.cloud=true;applyTravel()
   if(!mobile())drawer(true)
   message='50 次应变余量 · 等截面 '+f(F.allow-F.straight.strain50_pct,3)+' / 锥形 '+f(F.allow-F.taper.strain50_pct,3)+' 个百分点'
   el('cycleGraph')?.scrollIntoView({block:'center'})
  }else if(match(/公差|RSS|直装|过盈/i)){
   setTab('model')
   const n=Number(text.match(/(?:±|至|为|到|成)?(0?\.\d+)/)?.[1]||.15)
   parameter('tol',n);if(!mobile())drawer(true)
   message='±'+f(s.tol)+' mm · 45 项间隙全通过率 '+f(F.pass,2)+'% · '+(F.pass>=98.5?'达到目标':'存在过盈风险')
  }else if(match(/扑动|拍动|扑翼|低频|防松脱/)){
   stop();tabIfNeeded('sim');flap()
   message='台面 ±6° · '+(sim.flap?.hz??2)+' Hz'+(sim.flap?' · 支起校核保持力比 '+f(F.hold50/sim.flap.peak_N,1)+'×':'')
  }else if(match(/剖切|扣位|应变云图|放大|特写/)){
   const id=match(/左前/)?'LF':match(/左后/)?'LH':match(/右后/)?'RH':match(/头/)?'head':match(/六足/)?'legs':match(/尾/)?'T1':'RF'
   select(id);setTab('sim')
   const axis=text.toUpperCase().match(/[XYZ]/)?.[0]
   if(axis)s.axis=axis
   s.progress=F.curve.reduce((max,r,i)=>r[3]>F.curve[max][3]?i:max,0);applyTravel()
   s.cloud=true;message=part[id].p.name+' · '+s.axis+' 剖切 · 峰值应变 '+f(F.strain,3)+'%'
  }else if(match(/骨架|avatar/i)){
   const on=!match(/隐藏|关闭|取消/);if(s.avatar!==on)setMode('avatar',true)
   message=on?'装配轴与扣位代理已显示':'骨架已收起'
  }else if(match(/爆炸|拆解/)){
   const a=clamp(num?value(s.explosion):100,0,100)
   setMode('explode',true);change('explosion',a);message='有序拆解 '+f(a,0)+'%'
  }else if(match(/尾|摆角|偏摆/)){
   stop();whole();change('tail',value(s.tail,4));message='尾腹偏摆 '+f(s.tail,1)+'° / 节'
  }else if(match(/翼角|拍角|上抬|抬起|下压/)){
   stop();whole();change('flap',value(s.flap,6));message='四翼拍角 '+f(s.flap,1)+'°'
  }else if(match(/停|暂停/)){stop();message='已暂停当前演示'}
  else if(match(/拔出|拉出|回装|插回/)){
   setMode('drag',true)
   const id=match(/左前/)?'LF':match(/左后/)?'LH':match(/右后/)?'RH':match(/头/)?'head':match(/六足/)?'legs':s.selected&&s.selected!=='body'?s.selected:'RF'
   if(match(/插回|回装/)){select(id);seat();message='回装 '+part[id].p.name}
   else{pull(id,num?value(s.offsets[id]):30);message=part[id].p.name+' · '+f(s.offsets[id],1)+' mm'}
  }else if(match(/整机|平移|绕|旋转/)){
   setMode('pose',true)
   const k='XYZ'.indexOf(text.toUpperCase().match(/[XYZ]/)?.[0]||'Z')+(match(/旋转|绕/)?3:0)
   change('pose'+k,value(s.pose[k],k<3?110:180));message='整机 '+['X','Y','Z'][k%3]+' '+f(s.pose[k],1)+(k<3?' mm':'°')
  }else return {ok:false,message:note('请试试「展开爆炸40%」「右前翼剖切」或「按8步快装」')}
  if(mobile())drawer(false)
  draw()
  return {ok:true,message:note(message),state:live()}
 }
 function live(){
  const snapshot=structuredClone(s)
  const row=F.atOffset(s.offsets[s.selected]||0,s.removing)
  return {...snapshot,insert_N:F.insert,hold_N:F.hold,strain_pct:F.strain,sf:F.sf,force_N:row[1],deflection_mm:row[2],pass_pct:F.pass,mass_g:F.mass,hold50_N:F.hold50,visibleParts:view.targets.filter(p=>p.visible).length,webgl2:view.r.capabilities.isWebGL2,drawer:!document.body.classList.contains('closed')}
 }
 function signal(q){
  if(typeof q==='string')return natural(q)
  if(!q||typeof q!=='object')return live()
  if(q.reset)reset()
  if(q.tab)setTab(q.tab)
  if(q.mode)setMode(q.mode,true)
  if(q.selected||q.part)select(q.selected||q.part)
  for(const [k,v] of Object.entries(q.params||{}))if(Number.isFinite(+v))parameter(k,+v)
  for(const k of ['material','orientation','progress','flap','tail','tol','assembly','explosion','cut','layer','pull'])if(q[k]!=null)change(k,q[k])
  for(const [k,v] of Object.entries(q.delta||{}))if(typeof s[k]==='number')change(k,s[k]+v)
  if(q.axis&&['X','Y','Z'].includes(q.axis))s.axis=q.axis
  if(q.section!=null)s.section=!!q.section
  if(q.avatar!=null)s.avatar=!!q.avatar
  if(q.cloud!=null){s.cloud=!!q.cloud;if(s.cloud&&!s.selected)select('RF')}
  if(Array.isArray(q.pose)&&q.pose.length===6&&q.pose.every(Number.isFinite))s.pose=q.pose.map((v,i)=>clamp(v,i<3?-110:-180,i<3?110:180))
  tools(s);draw();return live()
 }
 function action(b){
  const {mode,tab,part:id,nl,axis}=b.dataset
  if(nl){natural(nl);return}
  if(mode){setMode(mode);return}
  if(tab){setTab(tab);draw();return}
  if(axis)s.axis=axis
  if(id){stop();if(s.detail||s.plate)whole();select(id);if(mobile())drawer(false)}
  switch(b.id){
   case 'reset':case 'mobileReset':reset();return
   case 'drawerToggle':drawer(document.body.classList.contains('closed'));break
   case 'fit':view.home();break
   case 'dorsal':view.home(true);break
   case 'inspect':case 'goDetail':stop();detail();break
   case 'return':case 'goWhole':case 'goAll':stop();whole();break
   case 'goDrag':setMode('drag',true);if(mobile())drawer(false);break
   case 'reseat':case 'reseatPanel':seat();break
   case 'beat':flap();if(mobile())drawer(false);break
   case 'zero':stop();s.flap=s.tail=0;break
   case 'showAvatar':setMode('avatar',true);break
   case 'move':case 'rot':case 'depth':s.poseMode=b.id;break
   case 'zeroPose':s.pose=blank().pose;break
   case 'nominal':s.params=nominal();s.tol=.15;calc();if(s.detail)applyTravel();break
   case 'straight':case 'swapStraight':parameter('r',1);break
   case 'taper':case 'swapTaper':parameter('r',.55);break
   case 'replay':
    if(s.play==='curve')stop()
    else{if(!s.detail)detail();play('curve',s.progress===100||s.progress===20?0:s.progress/12.5)}
    break
   case 'cloud':s.cloud=!s.cloud;if(s.cloud&&!s.detail)detail();break
   case 'sectionButton':setMode('section',true);break
   case 'playAssembly':case 'startAssembly':assemble();if(mobile())drawer(false);break
   case 'unpack':stop();whole();schedule(0);view.requestFit=true;break
   case 'bed':stop();whole();s.plate=true;view.home(true);tools(s);break
  }
  draw()
 }
 document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.classList.contains('ce-nl-send'))return;action(b)})
 document.addEventListener('input',e=>{
  const t=e.target
  if(t.id==='filter'){
   for(const b of document.querySelectorAll('[data-part]'))b.hidden=!b.textContent.toLowerCase().includes(t.value.trim().toLowerCase())
  }else if(t.type==='range'||t.tagName==='SELECT'){change(t.id,t.value);draw()}
 })
 el('command').addEventListener('submit',e=>{e.preventDefault();const result=natural(el('nl').value);if(result.ok)el('nl').value=''})
 window.addEventListener('keydown',e=>{if(e.key==='Escape'){stop();whole();drawer(!mobile());draw()}})
 const canvas=view.canvas,pointers=new Map()
 let drag=null,pinch
 const dist=()=>{const [a,b]=pointers.values();return Math.hypot(a.x-b.x,a.y-b.y)}
 canvas.addEventListener('pointerdown',e=>{
  if(s.play!=='flap'||s.mode==='drag')stop()
  const x=e.clientX,y=e.clientY
  pointers.set(e.pointerId,{x,y});canvas.setPointerCapture(e.pointerId)
  if(pointers.size===2){pinch={distance:dist(),zoom:view.zoom};drag=null;return}
  const hit=view.hit(x,y),id=hit?.object.name,p=part[id],snap=s.mode==='drag'&&id&&id!=='body'
  const d={id,x,y,snap,moved:false,start:s.offsets[id]||0,pose:s.pose.slice(),flap:s.flap,tail:s.tail,az:view.az,elev:view.elev}
  if(snap){
   select(id);const v=p.axis.clone().transformDirection(p.object.matrixWorld)
   d.ax=v.dot(view.right)*view.ppm;d.ay=-v.dot(view.up)*view.ppm
   if(Math.hypot(d.ax,d.ay)<.2*view.ppm){d.ax=0;d.ay=-view.ppm}
   draw()
  }
  drag=d
 })
 canvas.addEventListener('pointermove',e=>{
  if(!pointers.has(e.pointerId))return
  pointers.set(e.pointerId,{x:e.clientX,y:e.clientY})
  if(pointers.size===2&&pinch){view.zoom=clamp(pinch.zoom*dist()/Math.max(1,pinch.distance),.3,6);draw();return}
  if(!drag)return
  const d=drag,dx=e.clientX-d.x,dy=e.clientY-d.y
  if(Math.hypot(dx,dy)<3&&!d.moved)return
  d.moved=true
  if(d.snap){
   const norm=d.ax*d.ax+d.ay*d.ay,along=(dx*d.ax+dy*d.ay)/norm,across=(-dx*d.ay+dy*d.ax)/norm
   if(!d.axis)d.axis=Math.abs(across)>Math.abs(along)*1.2&&!s.detail?(part[d.id].wing?'wing':part[d.id].tail?'tail':'pull'):'pull'
   if(d.axis==='wing')s.flap=clamp(d.flap-across*.72,-6,6)
   else if(d.axis==='tail')s.tail=clamp(d.tail+across*.28,-4,4)
   else pull(d.id,d.start+along)
  }else if(s.mode==='pose'||(s.mode==='drag'&&d.id==='body')){
   if(e.shiftKey||s.poseMode==='rot'){s.pose[3]=clamp(d.pose[3]+dy*.5,-180,180);s.pose[4]=clamp(d.pose[4]+dx*.5,-180,180)}
   else if(s.poseMode==='depth'){s.pose[2]=clamp(d.pose[2]-dy/view.ppm,-110,110);s.pose[5]=clamp(d.pose[5]+dx*.5,-180,180)}
   else{const move=view.right.clone().multiplyScalar(dx/view.ppm).addScaledVector(view.up,-dy/view.ppm);s.pose[0]=clamp(d.pose[0]+move.x,-110,110);s.pose[1]=clamp(d.pose[1]+move.y,-110,110)}
  }else{view.az=d.az+dx*.008;view.elev=clamp(d.elev+dy*.007,-1.566,1.568)}
  draw()
 })
 function release(e){
  pointers.delete(e.pointerId)
  if(!drag)return
  const d=drag;drag=null
  if(!d.moved&&d.id&&!s.detail&&!s.plate)select(d.id)
  if(d.snap&&d.moved&&d.axis==='pull'&&s.offsets[d.id]<1.8){
   pull(d.id,0);note('咔哒 · '+part[d.id].p.name+' 锁合')
  }
  draw()
 }
 canvas.addEventListener('pointerup',release);canvas.addEventListener('pointercancel',release)
 canvas.addEventListener('wheel',e=>{
  e.preventDefault()
  if(s.mode==='pose')s.pose[2]=clamp(s.pose[2]-e.deltaY*.04,-110,110)
  else view.zoom=clamp(view.zoom*Math.exp(-e.deltaY*.0011),.32,7.5)
  draw()
 },{passive:false})
 canvas.addEventListener('dblclick',e=>{
  const id=view.hit(e.clientX,e.clientY)?.object.name
  if(s.detail)whole()
  else if(id&&id!=='body'){select(id);detail()}
  else view.home()
  draw()
 })
 matchMedia('(max-width:820px)').addEventListener('change',()=>{drawer(!mobile()&&!cover);draw()})
 new ResizeObserver(()=>draw()).observe(el('stage'))
 if(!cover&&innerWidth<700)view.az=-1.28
 renderPanel(s,data,mfg)
 draw(true)
 el('load').hidden=true
 window.CANTUS_ENG={execNaturalLanguage:natural,applyControlSignal:signal,getLiveState:live,setMode:m=>setMode(m),getPickPoint:id=>view.pickPoint(id)}
 document.body.dataset.ready='1'
}
boot().catch(error=>{el('load').textContent='工作台载入失败 · '+error.message;console.error(error)})
