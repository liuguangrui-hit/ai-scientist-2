import {f,chart} from './workbench-force.js'
const range=(id,name,min,max,step=1)=>'<div class="range"><label for="'+id+'">'+name+'<output id="'+id+'Out"></output></label><input type="range" id="'+id+'" min="'+min+'" max="'+max+'" step="'+step+'"></div>'
const btn=(id,name,classes='')=>'<button id="'+id+'" class="'+classes+'">'+name+'</button>'
const row=(...a)=>'<div class="row">'+a.join('')+'</div>'
const sub=v=>'<p class="sub">'+v+'</p>'
const kv=(n,id)=>'<div class="kv"><span>'+n+'</span><strong id="'+id+'">—</strong></div>'
const card=(n,k,v)=>'<section class="ce-card"><div class="hd"><h3>'+n+'</h3><span>'+k+'</span></div>'+v+'</section>'
const stats=(...a)=>'<div class="stats">'+a.map(([name,id])=>'<div><small>'+name+'</small><strong id="'+id+'">—</strong></div>').join('')+'</div>'
const select=(id,title,options)=>'<label>'+title+'<select id="'+id+'">'+options.map(([k,v])=>'<option value="'+k+'">'+v+'</option>').join('')+'</select></label>'
const el=id=>document.getElementById(id)
const text=(id,v)=>{const e=el(id);if(e&&e.textContent!==v)e.textContent=v}
const put=(id,label,value)=>{const e=el(id);if(e&&e.value!==String(value))e.value=value;text(id+'Out',label)}
const flag=(id,on)=>{const e=el(id);if(e){e.classList.toggle('on',!!on);e.setAttribute('aria-pressed',!!on)}}
const tone=(id,color)=>{const e=el(id);if(e)e.className=color}
const good=(id,ok)=>tone(id,ok?'ok':'warn')
const cmd=(label,q)=>'<button data-nl="'+q+'">'+label+'</button>'
export const listSteps=[['legs'],['head'],['RF','LF'],['RH','LH'],['T1'],['T2'],['T3'],['T4','T5']]
const names=['六足支架','复眼头舱','前翼一对','后翼一对','尾腹 01','尾腹 02','尾腹 03','尾腹 04 / 05']
const labels={orbit:'拖动旋转 · 滚轮缩放 · 点击识别模块',pose:'拖动平移 · Shift 旋转 · 滚轮调深度',drag:'顺轴插拔 · 横向拖动调翼角或尾摆',explode:'沿装配轴展开 · 滑块控制分解量',section:'拖动旋转切面 · 橙线标出截交轮廓',avatar:'青线为装配轴 · 金点为齿峰 · 线框为扣位代理'}
const titles={orbit:'全机装配',pose:'整机位姿',drag:'插拔与偏转',explode:'有序拆解',section:'实时剖切',avatar:'装配骨架'}
function parts(data,bom=false){
 return '<input type="search" id="filter" placeholder="检索模块名称或代号" aria-label="筛选模块"><div id="parts">'+data.parts.map(p=>'<button class="item" data-part="'+p.id+'"><span>'+p.id+'</span><span>'+p.name+'</span><small>'+f(p.mass_g,2)+' g</small>'+(bom?'<small>'+f(p.minutes,0)+' min</small>':'<i></i>')+'</button>').join('')+'</div>'
}
export function tools(s){
 const a=el('tools')
 a.hidden=false
 a.innerHTML=s.section?
 ['X','Y','Z'].map(i=>'<button data-axis="'+i+'">'+i+'</button>').join('')+'<input aria-label="剖切位置" type="range" min="-100" max="100" id="cut"><output id="cutOut"></output>':
 s.mode==='explode'?'拆解量<input aria-label="拆解量" type="range" min="0" max="100" id="explosion"><output id="explosionOut"></output>'+btn('playAssembly','快装'):
 s.mode==='drag'?'插拔力 <output id="liveForce"></output> <span>偏转</span><output id="liveDef"></output>'+btn('reseat','回装'):
 s.mode==='pose'?btn('move','平移')+btn('rot','旋转')+btn('depth','深度 / 滚转')+btn('zeroPose','归零'):''
 a.hidden=!a.innerHTML||s.plate
}
export function renderPanel(s,data,mfg){
 let h=''
 const reset='<div class="row small">'+btn('mobileReset','重置')+'<a class="btn" href="https://liuguangrui.top/ai-scientist-2/previews/anax-ax4-2119823322/">原版 3D</a></div>'
 const actions=row(btn('goDetail','放大扣位'),btn('goWhole','返回全机'))
 if(s.tab==='control'){
  h=card('展示姿态','01  /  MOTION',row(btn('beat','低频扑动','primary'),btn('showAvatar','骨架 Avatar'),btn('zero','回中'))+
   range('flap','四翼拍角',-6,6,.1)+range('tail','尾腹单节偏摆',-4,4,.1)+
   sub('翼根保留锁合，柔性段弯曲。台面展示限幅 ±6°。')+kv('基准装配审计','audit')+kv('运动代理','motionCheck'))
  h+=card('接口状态','02  /  SNAP',stats(['选中模块','selectedName'],['轴向拔出量','gap'],['当前作用力','readForce'],['弹臂偏转','readDef'])+
   range('pull','沿轴拔出',0,35,.1)+row(btn('goDrag','拖拽插拔'),btn('goDetail','扣位特写'),btn('reseatPanel','吸附回装'))+sub('实物先经解锁窗内收双臂，再握住翼座退出。勿拉翼尖。'))
  h+=card('模块目录','03  /  12 PARTS',parts(data))
  h+=card('整机坐标','04  /  6-DoF',['X 位移','Y 位移','Z 位移','绕 X 转角','绕 Y 转角','绕 Z 转角'].map((n,i)=>range('pose'+i,n,i<3?-110:-180,i<3?110:180)).join(''))
  h+=card('指令示例','05  /  COMMANDS',row(cmd('右前翼云图','放大剖切右前翼根部并叠加越扣峰值应变云图'),cmd('公差链','把公差调到±0.15 mm 检查RSS'))+row(cmd('对比锥度','对比等截面和变截面50次'),cmd('扑动验算','切换四翼低频扑动验证保持力')))
 }else if(s.tab==='model'){
  h=card('双臂卡扣几何','01  /  CAD',actions+
   range('L','臂长 L',8.5,11,.05)+range('y','净倒扣量 y',.42,.9,.01)+range('alpha','导入角 α · alpha',25,35,.5)+range('ratio','尖根厚比 · ratio',.5,1,.01)+range('c','单边间隙 c',.12,.4,.01)+
   row(btn('nominal','恢复尺寸'),btn('straight','等截面'),btn('taper','锥形臂'))+sub('CAD 源码 ax4.py。滑块修改预览，下载件保留基准尺寸。'))
  h+=card('力与应变','02  /  RESPONSE',stats(['插入力峰值','ins'],['保持力峰值','hold'],['表面应变','epsilon'],['应变安全系数','sf'])+
   kv('许用应变','allow')+kv('PA12 实体质量估计','weight')+sub('变参时按变截面梁柔度与楔面摩擦修正基准曲线。质量按两臂体积差估计，槽体变化未计入。'))
  h+=card('全链直装','03  /  RSS',range('tol','FDM 尺寸半公差 · 3σ',.05,.35,.01)+kv('单侧间隙 · 3σ','band')+kv('尾腹 5 节轴向和','chain')+kv('45 项全通过 · 解析','rate')+kv('基准 10,000 次抽样','mc')+sub('四翼及五节尾腹，每处检查五个独立间隙。未计入共同偏置，目标 ≥ 98.5%。'))
 }else if(s.tab==='sim'){
  h=card('插拔试验','01  /  CONTACT',row(select('material','材料',[['PA12','PA12'],['PETG','PETG'],['ABS','ABS']]),select('orientation','打印方向',[['XY','XY 平放'],['Z','Z 层间']]))+
    range('progress','插入 → 卡入 → 拔出',0,100)+row(btn('replay','回放','primary'),btn('cloud','应变云图'),btn('sectionButton','剖切'))+
    stats(['累计行程','distance'],['轴向力','readForce'],['当前应变','readStrain'],['峰值安全系数','sf'])+
    '<div id="currentStatus" class="sub"></div>'+kv('峰值 / 许用应变','limits')+kv('插入 / 保持峰值','peaks')+
    sub('横轴累计行程 mm，纵轴有符号力 N。负值包括回弹与拔出反力。')+'<div id="forceGraph"></div>'+actions)
  h+=card('50 次循环','02  /  RELAXATION',kv('第 50 次保持力','after')+kv('相对首圈保持率','retention')+
    '<div id="cycleGraph"></div>'+sub('横轴拆装次数，纵轴保持力 N。基准谱为情景假设，改参曲线按静态倍率缩放。')+'<hr>'+
    sub('同材料、同铺放，基准几何第 50 次的应变余量，单位为百分点。')+
    kv('等截面 · 比值 1.00','straightRoom')+kv('锥形臂 · 比值 0.55','taperRoom')+
    row(btn('swapStraight','等截面'),btn('swapTaper','锥形臂')))
  h+=card('翼根负载','03  /  DISPLAY',kv('支起工况','loadcase')+kv('翼根等效上界','flapLoad')+kv('保持力 / 载荷','margin')+
   row(btn('beat','桌面扑动'),btn('goAll','整机视图'))+sub('保持力取第 50 圈。支起校核与台面动画幅值不同，装配仅供教学展示。'))
  h+=card('读数口径','04  /  SCOPE',sub('基准来自 scikit-fem 梁接触解。云图将基准表面应变包络按当前行程峰值映射到双臂，未求解实体圆角热点。改参读数为梁模型近似，仿真不能替代打印验证。'))
 }else{
  h=card('八步免工具拼装','01  /  ASSEMBLY',row(btn('startAssembly','播放快装','primary'),btn('unpack','全部拆开'))+range('assembly','拼装进度',0,8,.01)+'<ol>'+names.map((name,i)=>'<li class="step">'+name+' <span id="step'+i+'"></span></li>').join('')+'</ol>'+
   sub('同组先后压入，插入力按每个接口列出。基准逆向峰值约 102 N，请勿拉住翼尖强拔。'))
  h+=card('制造文件','02  /  FILES',(mfg.downloads||[]).map(d=>'<a class="download" download href="'+d.href+'" data-file="'+d.id+'" title="'+d.desc+'"><span>↓ '+d.label+'</span><small>'+d.format+' · '+d.size_human+'</small></a>').join(''))
  h+=card('单盘层高预览','03  /  256 mm',row(btn('bed','查看铺盘'),btn('goWhole','返回全机'))+range('layer','成形高度',0,100)+sub('按打印位姿截取基准实体。橙色截线表示当前高度，非切片机生成的实际路径。'))
  h+=card('模块清单','04  /  BOM',kv('PA12 净质量','massTotal')+kv('估计总工时','timeTotal')+parts(data,true))
 }
 el('panel').innerHTML=h+reset;el('panel').scrollTop=0
 tools(s)
}
export function sync(s,F,sim,data,view){
 const {curve}=F,p=s.progress,row=F.atOffset(s.offsets[s.selected]||0,s.removing),g=s.params
 const selected=data.parts.find(e=>e.id===s.selected)
 const lock=Object.values(s.offsets).filter(v=>v===0).length
 text('kLock',lock+' / 11');text('kHold',f(F.hold,1)+' N');text('kSF',f(F.sf));good('kSF',F.sf>=2)
 text('sceneName',s.plate?'单盘 · 256 mm':s.detail?selected.name+' · 卡扣剖面':s.play==='assembly'?'装配 '+Math.min(8,Math.floor(s.assembly)+1)+' / 8':titles[s.mode])
 text('hint',s.plate?'拖动旋转 · 滑动成形高度查看截面':s.detail?'双臂等效接触 · '+s.material+' / '+s.orientation:labels[s.mode])
 el('return').hidden=!s.detail&&!s.plate;el('inspect').hidden=s.detail||s.plate
 el('legend').hidden=!s.cloud||s.plate;text('peak',f(F.strain,3))
 el('stage').classList.toggle('drag',s.mode==='drag')
 document.querySelectorAll('[data-mode]').forEach(b=>{const active=b.dataset.mode===s.mode||(b.dataset.mode==='avatar'&&s.avatar);b.classList.toggle('active',active);b.setAttribute('aria-pressed',active)})
 document.querySelectorAll('[data-axis]').forEach(b=>b.classList.toggle('on',b.dataset.axis===s.axis))
 document.querySelectorAll('[data-tab]').forEach(b=>{b.classList.toggle('active',b.dataset.tab===s.tab);b.setAttribute('aria-selected',b.dataset.tab===s.tab)})
 document.querySelectorAll('[data-part]').forEach(b=>{const id=b.dataset.part;b.classList.toggle('active',id===s.selected);b.querySelector('i')?.classList.toggle('open',s.offsets[id]>0)})
 put('explosion',f(s.explosion,0)+'%',s.explosion);put('cut',s.cut+'%',s.cut)
 put('flap',f(s.flap,1)+'°',s.flap);put('tail',f(s.tail,1)+'°',s.tail)
 s.pose.forEach((v,i)=>put('pose'+i,f(v,0)+(i<3?' mm':'°'),v))
 for(const name of ['move','rot','depth'])flag(name,s.poseMode===name)
 flag('showAvatar',s.avatar);flag('beat',s.play==='flap');text('beat',s.play==='flap'?'暂停扑动':'桌面扑动')
 text('selectedName',selected?.name||'待选择');text('gap',f(s.offsets[s.selected]||0,1)+' mm')
 text('readForce',f(row[1],1)+' N');text('readDef',f(row[2])+' mm')
 text('liveForce',f(row[1],1)+' N');text('liveDef',f(row[2])+' mm')
 text('audit',data.clash_label||'参见制造包');text('motionCheck','扣位包围盒重叠 '+view.contacts+' 对');good('motionCheck',view.contacts===0)
 put('pull',f(s.offsets[s.selected]||0,1)+' mm',s.offsets[s.selected]||0)
 for(const key of ['L','y','c','alpha','r'])put(key==='r'?'ratio':key,f(g[key],key==='alpha'?1:2)+(key==='alpha'?'°':key==='r'?'':' mm'),g[key])
 put('tol','±'+f(s.tol)+' mm',s.tol)
 text('ins',f(F.insert,1)+' N');text('hold',f(F.hold,1)+' N');text('epsilon',f(F.strain,3)+'%')
 text('sf',f(F.sf));good('sf',F.sf>=2);good('ins',F.insert>=12&&F.insert<=25);good('hold',F.hold>=45)
 text('allow',f(F.allow,3)+'%');text('weight',f(F.mass,2)+' g')
 text('band',f(g.c,2)+' ± '+f(F.sd*3,3)+' mm')
 text('chain',f(g.c*5,2)+' ± '+f(F.sd*3*Math.sqrt(5),3)+' mm')
 text('rate',f(F.pass,3)+'%');good('rate',F.pass>=98.5);text('mc',f(sim.rss.pass_pct,2)+'%')
 put('progress',p+'%',p);put('material','',s.material);put('orientation','',s.orientation)
 flag('cloud',s.cloud);flag('sectionButton',s.section);text('replay',s.play==='curve'?'暂停':'回放')
 text('distance',f(row[0])+' mm');text('readStrain',f(row[3],3)+'%')
 text('limits',f(F.strain,3)+' / '+f(F.allow,3)+'%');text('peaks',f(F.insert,1)+' / '+f(F.hold,1)+' N')
 text('currentStatus',(F.baseline?'基准解':'改参估计')+' · '+(F.sf<1?'超过许用应变，存在断裂风险':F.sf<2?'安全系数低于 2，需复核':'满足应变安全系数目标'))
 tone('currentStatus',F.sf<1?'sub fail':F.sf<2?'sub warn':'sub ok')
 text('after',f(F.hold50,1)+' N');text('retention',f(F.retention,2)+'%');good('retention',F.retention>=85)
 text('straightRoom',f(F.allow-F.straight.strain50_pct,3));text('taperRoom',f(F.allow-F.taper.strain50_pct,3))
 if(el('forceGraph')){
  el('forceGraph').innerHTML=chart(curve,p)
  if(el('cycleGraph').dataset.last!==String(F.hold50)){el('cycleGraph').dataset.last=F.hold50;el('cycleGraph').innerHTML=chart(F.cycles.map((x,i)=>[i+1,x]),49,true)}
 }
 const d=sim.flap
 if(d){text('loadcase','±'+d.deg+'° · '+d.hz+' Hz');text('flapLoad',f(d.peak_N,3)+' N');text('margin',f(F.hold50/d.peak_N,1)+' ×')}
 put('assembly',f(s.assembly,1)+' / 8',s.assembly)
 text('startAssembly',s.play==='assembly'?'暂停':'播放快装')
 document.querySelectorAll('.step').forEach((e,i)=>{e.classList.toggle('done',s.assembly>=i+1);text('step'+i,'· '+f(F.insert,1)+' N × '+listSteps[i].length)})
 flag('bed',s.plate);put('layer',f(view.maxLayer()*s.layer/100)+' mm',s.layer)
 text('massTotal',f(data.parts.reduce((a,p)=>a+p.mass_g,0))+' g')
 text('timeTotal',f(data.parts.reduce((a,p)=>a+p.minutes,0)/60,2)+' h')
}
