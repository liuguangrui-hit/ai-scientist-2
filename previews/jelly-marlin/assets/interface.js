(()=>{
const $=id=>document.getElementById(id), small=()=>innerWidth<=800&&innerHeight>540;
const views=[
 ['全貌','果冻马林鱼','从针尖般的长吻到新月形尾鳍，看看柔软的鱼身如何传递一次摆动。'],
 ['甩尾','新月形尾鳍','尾柄先动，尾尖随后摆开。切换到抓取模式，拉住尾鳍再放手，观察回弹。'],
 ['收帆','可折叠的背帆','背帆向后弯折时，鱼身会稍稍变厚。再次点按，比较展开前后的高度。'],
 ['扫吻','剑一般的长吻','饵珠从上方落下，细长的吻部横扫而过。再次点按，换个角度看碰撞。'],
 ['发光','十五道侧斑','点状斑纹沿着两侧排开。旋转鱼身，看透过钴蓝外层的光怎样变化。'],
 ['网格','网格与形变','36 个部件共用一套形变控制。切换到抓取，拉动鱼身，观察三角面怎样弯曲。']
];
const colors=[['钴蓝','#224fc5'],['淡紫','#886cce'],['午夜蓝','#1c2c3f'],['日出橙','#db562e']];
let current=-1,palette=-1,manual=false,playing=false,timeout;
const emit=(action,value)=>window.dispatchEvent(new CustomEvent('control',{detail:{action,value}}));
const mode=v=>{manual=v;window.marlinGrab=v;for(const [id,k] of [['orbit',!v],['pull',v]]){$(id).classList.toggle('active',k);$(id).setAttribute('aria-pressed',k)}
 $('help').textContent=v?(small()?'拉住鱼身再松开 · 双指缩放':'拉动鱼身 · 滚动滚轮扭转 · 拖动空白处旋转'):(small()?'拖动旋转 · 双指缩放 · 双击复位':'拖动旋转 · 滚轮缩放 · 双击复位')};
function select(i){
 current=i;$('name').textContent=views[i][1];$('desc').textContent=views[i][2];
 [...$('numbers').children].forEach((b,j)=>b.setAttribute('aria-pressed',j===i))
}
function step(i){
 clearTimeout(timeout);
 select(i);if(i===0){emit('home');mode(false);return}
 emit('view',i);
 if(i===3){emit('bait');timeout=setTimeout(()=>emit('slash'),590)}
 else if(i===1)emit('swish');

}
views.forEach(([label],i)=>{let b=document.createElement('button');b.innerHTML='<span>0'+(i+1)+'</span>'+label;b.onclick=()=>step(i);$('numbers').append(b)});
colors.forEach(([label,col],i)=>{let b=document.createElement('button');b.title=label;b.setAttribute('aria-label',label);b.style.setProperty('--color',col);b.onclick=()=>emit('palette',i);$('swatches').append(b)});
const marks=[['尾鳍',1],['背帆',2],['长吻',3]].map(([label,i])=>{let b=document.createElement('button');b.className='tag';b.innerHTML='<span>0'+i+'</span>'+label+'<b></b>';b.onclick=()=>step(i);$('anchors').append(b);return b});
$('orbit').onclick=()=>mode(false);$('pull').onclick=()=>mode(true);
$('back').onclick=()=>step((current+5)%6);$('next').onclick=()=>step((current+1)%6);
$('reset').onclick=()=>{clearTimeout(timeout);select(0);mode(false);emit('reset')};
$('scale').onclick=()=>step(0);$('in').onclick=()=>emit('zoom',1.18);$('out').onclick=()=>emit('zoom',1/1.18);
$('stage').ondblclick=()=>step(0);
$('stage').addEventListener('pointerdown',()=>clearTimeout(timeout));
$('demo').addEventListener('click',()=>{clearTimeout(timeout);select(0);mode(false)});
$('fs').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{$('fs').hidden=true}};
if(!document.fullscreenEnabled)$('fs').style.display='none';
window.addEventListener('keydown',e=>{if(e.altKey||e.ctrlKey||e.metaKey||e.target.matches('input'))return;
 if(e.key==='ArrowRight')$('next').click();else if(e.key==='ArrowLeft')$('back').click();
 else if(e.key.toLowerCase()==='r')$('reset').click();else if(e.key==='+'||e.key==='=')$('in').click();else if(e.key==='-')$('out').click();
 else if(/^[1-6]$/.test(e.key))step(+e.key-1);else if(e.key===' '&&!e.target.matches('button,a')){e.preventDefault();$('demo').click()}});
window.addEventListener('resize',()=>mode(manual));
window.addEventListener('error',()=>{$('status').hidden=false;$('status').textContent='浏览器未能启动三维视图。请启用 WebGL2 或下载 GLB。'});
const knobs=['firm','damping','clarity'];
const togglePanel=flag=>{$('panel').hidden=!flag;$('tune').setAttribute('aria-expanded',flag)};
$('tune').onclick=()=>togglePanel($('panel').hidden);
$('closePanel').onclick=()=>togglePanel(false);
window.addEventListener('keydown',e=>{if(e.key==='Escape')togglePanel(false)});
for(const id of ['reset','demo','back','next','numbers','anchors'])$(id).addEventListener('click',()=>togglePanel(false));
for(const k of knobs)$(k).oninput=()=>emit(k,+$(k).value/100);
for(const k of ['pause','spin','split','slow','grid','labels','topview'])$(k).onclick=()=>{
 if(k==='split'){clearTimeout(timeout);select(0);mode(false)}
 emit(k)
};
let split=false;
window.ui={
 update(o){
  for(const k of ['spin','split','slow','grid','labels','topview'])if($(k).getAttribute('aria-pressed')!==String(o[k]))$(k).setAttribute('aria-pressed',o[k]);
  if($('pause').getAttribute('aria-pressed')!==String(o.paused)){
   $('pause').setAttribute('aria-pressed',o.paused);
   $('pause').querySelector('span').textContent=o.paused?'继续':'暂停';
   $('pause').title=o.paused?'继续模拟与演示':'暂停模拟与演示';
   $('pause').querySelector('path').setAttribute('d',o.paused?'M7 4l12 8-12 8z':'M8 5v14m8-14v14');
  }
  if(o.split!==split){
   split=o.split;$('split').querySelector('span').textContent=split?'复原':'分解';
   if(split){$('name').textContent='分解视图';$('desc').textContent='外层、珠白色内芯与鳍分开展示。拖动旋转，从侧面看清两排发光斑。'}
   else select(current)
  }
  for(const k of knobs){let v=Math.round(o[k]*100);if(+$(k).value!==v)$(k).value=v;
   if($(k).nextElementSibling.value!==v+'%')$(k).nextElementSibling.value=v+'%'}

  for(let key of ['length','sail','volume'])$(key).textContent=o[key].toFixed(1);
  if(palette!==o.palette){
   palette=o.palette;$('tone').textContent=colors[palette][0];document.documentElement.style.setProperty('--accent',colors[palette][1]);
   [...$('swatches').children].forEach((b,j)=>b.setAttribute('aria-pressed',j===palette))
  }
 },
 show(flag){playing=flag;$('demo').classList.toggle('run',flag);$('playtext').textContent=flag?'停止演示':'自动演示';if(flag){select(0);mode(false)}},
 plot(z,points){
  $('status').hidden=true;
  let v=Math.round(z*100)+'%';if($('scale').textContent!==v)$('scale').textContent=v;
  const off=!points||current!==0||manual||playing;
  $('anchors').classList.toggle('hidden',off);$('anchors').inert=off;
  if(off)return;
  const compact=small(),w=$('viewer').clientWidth,h=$('viewer').clientHeight;
  const offsets=compact?[[-31,-38],[14,-34],[-20,-62]]:[[-52,-61],[60,-48],[-6,-80]];
  points.forEach(([x,y],j)=>{
    const b=marks[j],[u,v]=offsets[j],right=u>0;
    const l=b.offsetWidth,t=b.offsetHeight;
    let left=Math.max(14,Math.min(w-l-15,x+u-(right?0:l))),top=Math.max(compact?142:22,y+v-t);
    const dx=x-left,dy=y-top-t,start=right?0:l;
    const css=b.style;css.transform='translate('+left+'px,'+top+'px)';
    css.setProperty('--dx',dx+'px');css.setProperty('--dy',dy+'px');css.setProperty('--l',Math.hypot(dx-start,dy)+'px');css.setProperty('--start',start+'px');css.setProperty('--a',Math.atan2(dy,dx-start)+'rad')
  })
 }
};
select(0);mode(false)
})();
