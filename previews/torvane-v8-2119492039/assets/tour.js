import {studio} from './model/studio.js';
import {state,order,wrap,rad,PI,cycle} from './model/engine.js';
const $=s=>document.getElementById(s);
const steps=[
 ['整机','为什么是 V 形？','左右各四个气缸，两列夹角为 90°，八根连杆共用一根曲轴。转动模型，找找两列气缸之间的夹角。','hero',[53,24,1925,0,66,7]],
 ['单缸','从一次做功开始','燃气推动活塞下行，连杆带着曲轴转动。点选四个冲程或拖动相位滑杆，看看活塞和气门怎样配合。','cyl'],
 ['曲轴','把往复运动变成旋转','每对连杆共用一个曲柄销。四个曲柄绕轴线错开，活塞沿缸轴上下移动，曲柄销却沿圆周运动。','side',[89,5,1820,0,45,15]],
 ['配气','让气门在正确时刻开启','两列气缸各有一根凸轮轴。曲轴每转两圈，凸轮轴转一圈，进气门和排气门各完成一次开启和关闭。','valley',[42,59,2110,0,83,16]],
 ['点火','八缸怎样接力？','曲轴每转过四分之一圈，就轮到下一缸做功。橙色依次标出点火的气缸，黑色外圈标出正在跟踪的气缸。','front',[4,14,1710,0,72,0]],
 ['拆装','从上到下认清各组零件','最上方是凸轮轴和气门机构，中间是活塞、连杆和曲轴，下方是油底壳。点击「合拢整机」观察它们如何归位。','hero',[51,22,1990,0,80,12]]
];
const names=['做功','排气','进气','压缩'];
const tints=['#ffc08a','#d7dbd7','#b6e0ff','#d7c9f6'];
const paint=['#ff863c','#bac4c1','#71bff9','#a88de3'];
const o={step:0,id:1,angle:12*rad,rpm:700,play:true,auto:false,explode:false,e:0,view:'hero',wall:'glass'};
let app,last=0,started=0,dirty=true,settle=1000,direction=1,delay=0;
const playIcon='<svg viewBox="0 0 20 20"><path d="M6 4v12l10-6Z"/></svg>';
const pauseIcon='<svg viewBox="0 0 20 20"><path d="M6 4h2v12H6zM12 4h2v12h-2z"/></svg>';
function invalidate(ms=900){dirty=true;settle=Math.max(settle,performance.now()+ms)}
function each(id,fn){[...$(id).children].forEach(fn)}
function press(el,v){el.setAttribute('aria-pressed',String(v))}
function btn(label,click,title){const b=document.createElement('button');b.textContent=label;b.onclick=click;if(title)b.setAttribute('aria-label',title);return b}
function controls(){
  press($('auto'),o.auto);press($('manual'),!o.auto);
  each('angles',b=>press(b,b.dataset.view===o.view));
  each('shell',b=>press(b,b.dataset.wall===o.wall));
  each('numbers',b=>press(b,+b.textContent===o.id));
  each('steps',(b,i)=>press(b,i===o.step));
  $('pause').innerHTML=o.play?pauseIcon:playIcon;$('pause').setAttribute('aria-label',o.play?'暂停':'继续');
  $('rpm').value=o.rpm;$('speed').textContent=o.rpm;$('rpm').style.setProperty('--pos',(o.rpm-200)/22+'%');
  $('digit').textContent='0'+o.id;
  $('topic').textContent=steps[o.step][1];$('explain').textContent=steps[o.step][2];
  $('count').textContent='0'+(o.step+1)+' / 06';
  $('explode').querySelector('span').textContent=o.explode?'合拢整机':'拆开整机';press($('explode'),o.explode);
  if(!o.auto)$('steps').style.setProperty('--progress','0%');
  document.querySelector('.dot').style.background=o.play?'#20a868':'#989b91';
  invalidate();
}
function manual(){if(o.auto){o.auto=false;controls()}}
function pose(immediate=false,usePreset=true){
  const preset=usePreset?steps[o.step][4]:null;
  app.frame(o.view,o.id,+o.explode,immediate,preset);invalidate(1300);
}
function go(i,instant=false){
  o.step=(i+6)%6;o.view=steps[o.step][3];o.explode=o.step===5;
  o.wall=o.step===2?'section':'glass';started=performance.now();
  if(o.auto){o.play=true;o.rpm=[700,400,600,450,1100,500][o.step]}
  pose(instant);controls();
}
function select(id){manual();o.id=id;if(o.view==='cyl')pose(false);controls()}
function reset(){manual();Object.assign(o,{id:1,rpm:700,play:true,angle:12*rad});go(0)}
function toggleAuto(){if(o.auto){manual();return}o.auto=true;o.id=1;go(0)}
function togglePlay(){manual();o.play=!o.play;controls()}
function explode(){manual();go(o.explode?0:5)}
function phase(degrees){manual();o.play=false;o.angle=wrap(rad*(degrees+90*order.indexOf(o.id)));controls()}
function zoom(factor){
  manual();const {camera,controls:c}=app;
  const diff=camera.position.clone().sub(c.target);
  camera.position.copy(c.target).add(diff.setLength(Math.min(c.maxDistance,Math.max(c.minDistance,diff.length*factor))));
  c.update();invalidate();
}
function drawPanel(){
  const phi=wrap(o.angle-order.indexOf(o.id)*PI/2),s=state(phi);
  const deg=Math.floor(phi/rad+.0001)%720;
  $('phase').textContent=names[s.k];$('degree').textContent=deg+'°';
  $('travel').textContent=s.s.toFixed(1)+' mm';
  $('scrub').value=deg;$('scrub').style.setProperty('--pos',deg/7.19+'%');
  $('stroke').style.setProperty('--tint',tints[s.k]);each('stroke',(b,i)=>press(b,i===s.k));
  const current=order[Math.floor(wrap(o.angle)*2/PI)%8];
  each('numbers',b=>b.classList.toggle('firing',+b.textContent===current));
  const y=26+s.s*52/89,x=130+Math.sin(phi)*26,jy=126-Math.cos(phi)*26;
  $('piston').setAttribute('transform','translate(0 '+y+')');
  $('charge').setAttribute('height',Math.max(.5,y-21));$('charge').setAttribute('y','11');
  $('charge').setAttribute('fill',paint[s.k]);$('charge').setAttribute('opacity',.5+.4*(1-s.s/89));
  $('pin').setAttribute('cx',x);$('pin').setAttribute('cy',jy);
  $('journal').setAttribute('d','M130 126L'+x+' '+jy);
  for(const p of ['rod','rod2'])$(p).setAttribute('d','M130 '+(y+5)+'L'+x+' '+jy);
  const tag=$('tag');
  if(o.step===4||o.step===1){
    const c=app.assembly.cylinders[o.id-1];
    const [u,v]=app.screen(c.root,0,235,0);
    tag.querySelector('b').textContent=o.id+' 号缸';
    const w=$('world').clientWidth,h=$('world').clientHeight;
    tag.style.display=u>35&&u<w-94&&v>75&&v<h-60?'flex':'none';
    tag.style.left=u+'px';tag.style.top=v+'px';
  }else tag.style.display='none';
}
function loop(t){
  const dt=last?Math.min(.15,(t-last)*.001):0;last=t;
  if(!document.hidden){
    if(o.auto){const frac=(t-started)/6800;
      $('steps').style.setProperty('--progress',Math.min(1,frac)*100+'%');
      if(frac>=1){if(o.step===5){manual();go(0)}else go(o.step+1)}
    }
    if(o.play)o.angle=wrap(o.angle+dt*o.rpm*6*rad/20);
    if(o.e!==+o.explode){
      o.e+=(+o.explode-o.e)*(1-Math.exp(-dt*5));
      if(Math.abs(o.e- +o.explode)<.001)o.e=+o.explode;
      dirty=true;
    }
    if(o.play||dirty||t<settle){
      app.draw(t,o.angle,{e:o.e,solo:o.view==='cyl'?o.id:0,section:o.wall,arrows:o.step===2||o.step===1,charge:true,refract:!matchMedia('(max-width:730px)').matches});
      drawPanel();dirty=false;
    }
  }
  requestAnimationFrame(loop);
}
function init(){
  app=studio($('gl'),select);
  const accent=app.assembly.M.accent;accent.color.setHex(0xff7735);
  app.controls.addEventListener('start',()=>{manual();invalidate()});
  app.controls.addEventListener('change',()=>invalidate(110));
  for(const [i,s] of steps.entries()){
    const b=btn('',()=>{manual();go(i)});b.innerHTML='<span>'+(i+1)+'</span>'+s[0];$('steps').append(b)
  }
  for(const n of order)$('numbers').append(btn(n,()=>select(n),'跟踪 '+n+' 号缸'));
  each('angles',b=>b.onclick=()=>{manual();if(o.step===1)o.step=0;o.view=b.dataset.view;pose(false,false);controls()});
  each('shell',b=>b.onclick=()=>{manual();o.wall=b.dataset.wall;controls()});
  each('stroke',(b,i)=>b.onclick=()=>phase(i*180+90));
  $('rpm').oninput=e=>{manual();o.rpm=+e.target.value;controls()};
  $('scrub').oninput=e=>phase(+e.target.value);
  $('auto').onclick=toggleAuto;$('manual').onclick=manual;
  $('prev').onclick=()=>{manual();go(o.step-1)};$('next').onclick=()=>{manual();go(o.step+1)};
  $('reset').onclick=reset;$('explode').onclick=explode;$('pause').onclick=togglePlay;
  $('plus').onclick=()=>zoom(.83);$('minus').onclick=()=>zoom(1/.83);
  $('gl').ondblclick=()=>{manual();pose(false,o.view===steps[o.step][3])};
  let tap=0;
  $('gl').addEventListener('pointerup',ev=>{if(ev.pointerType!=='touch')return;const t=performance.now();if(t-tap<280)pose(false,o.view===steps[o.step][3]);tap=t});
  function resize(){app.resize();invalidate(1000)}
  new ResizeObserver(resize).observe($('world'));
  $('fullscreen').onclick=async()=>{
    manual();const el=$('world');
    if(document.fullscreenElement)await document.exitFullscreen();
    else if(el.requestFullscreen&&!el.classList.contains('max')){try{await el.requestFullscreen()}catch{el.classList.add('max')}}
    else el.classList.toggle('max');
    resize()
  };
  addEventListener('keydown',e=>{
    if($('guide').open||e.altKey||e.ctrlKey||e.metaKey||e.target.tagName==='INPUT')return;
    const k=e.key.toLowerCase();if(k===' '&&e.target.tagName!=='BUTTON'){e.preventDefault();togglePlay()}
    if(k==='e')explode();if(k==='r')reset();if(k==='t')toggleAuto();
    if(k==='escape')$('world').classList.remove('max');
    if(k==='arrowleft'||k==='arrowright'){e.preventDefault();manual();go(o.step+(k==='arrowleft'?-1:1))}
    if(/^[1-6]$/.test(k)){manual();go(+k-1)}
  });
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)o.play=false;
  go(0,true);app.draw(0,o.angle,{e:0,solo:0,arrows:false,charge:true,refract:true,section:'glass'});
  $('placeholder').hidden=true;
  requestAnimationFrame(loop)
}
$('help').onclick=()=>{manual();$('guide').showModal()};$('close').onclick=()=>$('guide').close();
try{init()}catch(e){$('loading').textContent='三维视图未能载入，请开启 WebGL 2 或下载 GLB 查看';console.error(e)}

