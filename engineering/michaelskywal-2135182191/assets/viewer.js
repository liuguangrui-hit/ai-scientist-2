import {open,texture} from './pcb/gl.js';
import {Scene,rotation} from './pcb/scene.js';
import {load,mm} from './pcb/pack.js';
import {dress,light,seated} from './pcb/dress.js';
import * as Pick from './pcb/pick.js';
import {mechanical} from './mechanism.js';

const $=id=>document.getElementById(id),clip=(x,l,h)=>Math.max(l,Math.min(h,x));
const color=[[38,48,123],[8,117,182],[34,189,166],[254,210,99],[222,64,34]];
const cfg={xtalk:['xtalkGrid','耦合长度','mm'],emi:['H','磁场代理','mA/m'],temp:['T','板温','°C'],drop:['V','正线压降','mV'],current:['J','电流密度','A/mm²'],vias:['vias','过孔','个/格']};
const chips=[['U6','U7','U12','U15','Q1','Q2','U5','U8','U4','J3','J5'],['U10','U20','U600','U700','U601','U701','U31','U50','U70','J30','J600']];
function fieldTexture(gl,b,data,key,min,max){
 const {nx,ny}=data,a=data[key],img=new Uint8Array(nx*ny*4);
 for(let n=0;n<a.length;n++){
  const x=clip((a[n]-min)/(max-min||1),0,1)*4,k=Math.min(3,Math.floor(x));
  for(let c=0;c<3;c++)img[n*4+c]=Math.round(color[k][c]+(color[k+1][c]-color[k][c])*(x-k));
  img[n*4+3]=(key==='V'&&a[n]<0||key==='J'&&a[n]<=0||key==='vias'&&a[n]<=0)?0:255;
 }
 if(!b.fieldTex)b.fieldTex=texture(gl,nx,ny);
 gl.bindTexture(gl.TEXTURE_2D,b.fieldTex.tex);gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,nx,ny,gl.RGBA,gl.UNSIGNED_BYTE,img);
}
function rot(s){
 const {R}=rotation(s.az,s.tilt),r=s.roll*Math.PI/180,c=Math.cos(r),t=Math.sin(r);
 for(let i=0;i<9;i+=3){const x=R[i],y=R[i+1];R[i]=x*c-y*t;R[i+1]=x*t+y*c}
 return {R,V:[R[2],R[5],R[8]]};
}
function project(v,[x,y,z]){
 const {R,k,ctr,d}=v;return [(ctr[0]+(R[0]*x+R[3]*y+R[6]*z)*k)/d,(ctr[1]-(R[1]*x+R[4]*y+R[7]*z)*k)/d];
}
const corners=({center,proxy})=>Array.from({length:8},(_,i)=>center['map']((p,k)=>p+(i&(1<<k)?.5:-.5)*proxy[k]));
function wire(ctx,v,box,c,thin=false){
 const pts=corners(box)['map'](q=>project(v,q));ctx.strokeStyle=c;ctx.lineWidth=thin?.8:1.6;ctx.beginPath();
 pts.forEach(([x,y],i)=>{for(const n of [1,2,4])if(!(i&n)){ctx.moveTo(x,y);ctx.lineTo(...pts[i+n])}});
 ctx.stroke();
}
function label(ctx,x,y,text,c='#9ef7e2',offset=25){
 const {width}=ctx.measureText(text),w=width+15,l=clip(x+offset,5,ctx.canvas.clientWidth-w-4),t=clip(y-offset-17,8,ctx.canvas.clientHeight-25);
 ctx.lineWidth=1;ctx.strokeStyle=c;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(l+6,t+12);ctx.stroke();
 ctx.fillStyle='#0b191fed';ctx.beginPath();ctx.roundRect(l,t,w,22,4);ctx.fill();ctx.fillStyle=c;ctx.fillText(text,l+7,t+15);
}
function chooseNets(v,s,sim){
 const p=v.board.p,md=p.meta,m=sim.boards['AB'[v.i]],selected=s.sel?.i===v.i?s.sel:null;
 let ns=new Set(),pair=md.marks.fast,rails=md.marks.rail['map'](k=>k[0]),power=0;
 const net=n=>md.nets.indexOf(n)+1;
 if(s.avatar){pair.forEach(n=>ns.add(n));rails.forEach(n=>ns.add(n))}
 if(s.field==='si')m.si.nets.forEach(n=>ns.add(net(n)));
 if(s.field==='power')m.piNets.forEach(n=>ns.add(net(n)));
 if(selected){
   const {ref,name}=selected;
   let ids=[];
   if(name)ids=[net(name)];
   else{
    const j=md.fps.findIndex(q=>q[0]===ref);
    p.padF.forEach((k,n)=>{if(k===j&&p.padN[n])ids.push(p.padN[n])});
    const high=ids.filter(n=>pair.includes(n));if(high.length)ids=high;
    else ids=ids.filter(n=>!/GND|unconnected/i.test(md.nets[n-1]));
   }
   for(const id of ids){
    const nm=md.nets[id-1];if(!nm)continue;ns.add(id);
    if(m.piNets.includes(nm))m.piNets.forEach(n=>ns.add(net(n)));
    if(m.si.nets.includes(nm))m.si.nets.forEach(n=>ns.add(net(n)));
    if(!pair.includes(id))continue;
    const family=nm.match(/^(?:A[12]|C[12]|H|SD|X|\/(?:HOST|CARD|LINK|PD[12]|USBA[12]))/);
    if(family){
     pair.forEach(n=>{if(md.nets[n-1].startsWith(family[0]))ns.add(n)});
    }else{
     const prefix=nm.replace(/([MN]|P)(\d*\))$/,'*$2');
     pair.forEach(n=>{if(md.nets[n-1].replace(/([MN]|P)(\d*\))$/,'*$2')===prefix)ns.add(n)});
    }
   }
 }
 ns.delete(0);
 // Extend the highlighted channel through both pads of its AC coupling capacitors.
 if(ns.size)for(let k=0;k<2;k++){
   const bridge=new Set();
   for(let n=0;n<p.padF.length;n++)if(pair.includes(p.padN[n])&&ns.has(p.padN[n])&&md.fps[p.padF[n]]?.[0].startsWith('C'))bridge.add(p.padF[n]);
   for(let n=0;n<p.padF.length;n++)if(bridge.has(p.padF[n])&&pair.includes(p.padN[n]))ns.add(p.padN[n]);
 }
 return {ns,rails};
}
function traces(ctx,v,s,sim,f){
 const b=v.board,p=b.p,g=p.seg,{ns,rails}=chooseNets(v,s,sim);
 if(!ns.size)return;
 const groups=[[],[],[]];
 for(let i=0;i<p.segL.length;i++){
   const n=p.segN[i];if(!ns.has(n))continue;
   if(s.view==='route'&&f<b.hist.t[b.hist.p[b.hist.k+'On'][i]])continue;
   const id=[0,3,1,2][p.segL[i]];if(s.view==='stack'&&!s.layers[id])continue;
   const z=s.view==='stack'?[0,-.26,-1.34,-1.6][id]-15*id*s.explode/100:0;
   const a=project(v,[g[5*i]-40,50-g[5*i+1],z]),c=project(v,[g[5*i+2]-40,50-g[5*i+3],z]);
   groups[rails.includes(n)?2:/_P$|DP\d?\)$/.test(p.meta.nets[n-1])?1:0].push([a,c]);
 }
 ctx.lineJoin=ctx.lineCap='round';
 groups.forEach((q,i)=>{
  if(!q.length)return;ctx.beginPath();for(const [a,c] of q){ctx.moveTo(...a);ctx.lineTo(...c)}
  const width=s.avatar?1.05:i===2?2.5:1.65;
  ctx.lineWidth=width+1.4;ctx.strokeStyle='#071719a0';ctx.stroke();
  ctx.lineWidth=width;ctx.strokeStyle=['#78c7ff','#6affe0','#ffba68'][i];ctx.stroke();
 });
}
function overlay(ctx,v,s,sim,f){
 const b=v.board;
 ctx.save();ctx.beginPath();ctx.rect(...v.zone);ctx.clip();ctx.font='12px Consolas, sans-serif';
 if(s.mode!=='section')traces(ctx,v,s,sim,f);
 if(s.avatar||s.proxy){
  wire(ctx,v,{center:[0,0,-.8],proxy:[80,100,1.6]},'#5adfc1aa',true);
  for(const q of b.mesh.box)if(s.proxy||chips[v.i].includes(b.p.meta.fps[q.f][0]))wire(ctx,v,{center:[(q.lo[0]+q.hi[0])/2-40,50-(q.lo[1]+q.hi[1])/2,(q.lo[2]+q.hi[2])/2+b.partData[q.f*4+2]],proxy:q.hi['map']((x,j)=>x-q.lo[j])},'#71dbc78a',true);
 }
 if(s.view==='stack'){
  ['L1 · F.Cu','L2 · '+(v.i?'In1':'GND'),'L3 · '+(v.i?'In2':'Rails'),'L4 · B.Cu'].forEach((k,j)=>{
    if(s.layers[j])label(ctx,...project(v,[-40,-50,[0,-.26,-1.34,-1.6][j]-15*j*s.explode/100]),k,['#ffbc79','#8bf5da','#fed08d','#87c6ff'][j],5);
  })
 }
 if(s.housing&&!s.ghost&&s.mode!=='section'&&s.results[v.i].skin!=null){
   label(ctx,...project(v,[0,0,15]),'壳温 '+s.results[v.i].skin.toFixed(1)+' °C');
 }
 if(s.field==='si'){
   label(ctx,...project(v,v.i?[-19,0,1]:[24,7,1]),v.i?'J30 → U31 → U10':'J3 → U5 → U6');
 }
 if(s.field==='power'){
   label(ctx,...project(v,v.i?[0,39,1]:[-11,40,1]),v.i?'U600 → R601 → U601 → J600':'U12 → R48 → Q1 / Q2 → R47 → J5','#ffd091');
 }
 if(s.field==='vias'){
   const r=s.results[v.i],a=r.vias,j=a.indexOf(Math.max(...a));
   label(ctx,...project(v,[(j%r.nx+.5)*80/r.nx-40,50-(Math.floor(j/r.nx)+.5)*100/r.ny,.5]),a[j]+' 孔 / 网格','#ffd084');
 }
 for(const h of v.handles||[]){
  if(s.proxy||s.avatar||s.picked===v.i+h.id)wire(ctx,v,h,'#61efd8',!s.picked);
  if(s.mode!=='part'&&!s.avatar)continue;
  const [x,y]=project(v,h.center),[dx,dy]=project(v,h.center['map']((p,k)=>p+8*h.axis[k]));
  const c=s.picked===v.i+h.id?'#ffe4a4':'#8df6e2';
  ctx.strokeStyle=c;ctx.lineWidth=1.6;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(dx,dy);ctx.stroke();
  ctx.fillStyle='#133839';ctx.beginPath();ctx.arc(x,y,5,0,Math.PI*2);ctx.fill();ctx.stroke();
  const name=({plug:'USB-C',hdmi:'HDMI · 对插座',lid:'铝盖',shield:'底屏蔽板'})[h.id];
  if(s.picked===v.i+h.id)label(ctx,x,y,name+'  '+Math.round(s[h.id][v.i])+'%',c);
 }
 if(s.sel?.i===v.i&&s.sel.ref){
   const q=b.mesh.box.find(q=>b.p.meta.fps[q.f][0]===s.sel.ref);
   if(q){const z=s.view==='solid'?b.partData[q.f*4+2]:0;
    const bound={center:[(q.lo[0]+q.hi[0])/2-40,50-(q.lo[1]+q.hi[1])/2,s.view==='solid'?(q.lo[2]+q.hi[2])/2+z:0],proxy:q.hi['map']((x,j)=>x-q.lo[j]+.28)};
    wire(ctx,v,bound,'#7cf9de');label(ctx,...project(v,bound.center),s.sel.ref+' · '+b.p.meta.fps[q.f][1]);
   }
 }
 ctx.restore();
}
export async function viewer(s,mfg,sim,rig,change){
 const canvas=$('gl'),ctx=$('overlay').getContext('2d'),gl=open(canvas);
 if(!gl)throw new Error('无法创建 WebGL2 场景');
 const scene=new Scene(gl),lights=light();
 const [a,o,lib,h]=await Promise.all(['astra','opus','parts','history']['map'](n=>load('data/'+n+'.bin')));
 scene.look(lib.meta.mats,lib.meta.look);scene.seat=1;scene.away=1;scene.artW=Math.min(1600,gl.maxTex);
 [a,o].forEach((p,i)=>scene.addBoard(p,lib.meta.look.boards[i?'opus':'astra']));
 const film={gl,scene};await dress(film,lib,lights);await seated(film);scene.history(h);mechanical(scene,mfg,rig,s);
 let views=[],W,H,d,f=1e4,code=null;
 function resize(){
   W=canvas.clientWidth;H=canvas.clientHeight;
   d=Math.min(2,Math.max(devicePixelRatio,1.2),1950/W,1650/H);
   canvas.width=ctx.canvas.width=Math.round(W*d);canvas.height=ctx.canvas.height=Math.round(H*d);
   scene.size(canvas.width,canvas.height);ctx.setTransform(d,0,0,d,0,0);
 }
 function paint(){
   if(!W||canvas.clientWidth!==W||canvas.clientHeight!==H)resize();
   const {R,V}=rot(s),compact=H<395,stacked=H>W*1.2&&s.focus===-1;
   const gutter=s.cover?0:compact?28:42,bot=s.cover||compact?0:110+(s.mode==='orbit'||s.mode==='avatar'?0:40);
   const count=s.focus===-1?2:1,cellW=W/(stacked?1:count),cellH=(H-gutter-bot)/(stacked?count:1);
   const h0=s.cover||compact?0:stacked?37:58;
   const loose=s.cable&&(s.view==='solid'),shell=s.housing&&s.view==='solid';
   const l=[shell?88:80,shell?108:100,shell?100:s.view==='stack'?45*s.explode/100+3:12+24*s.explode/100];
   const width=Math.abs(R[0])*l[0]+Math.abs(R[3])*l[1]+Math.abs(R[6])*l[2]+(loose?(s.hdmiBench?76:56):0);
   const height=Math.abs(R[1])*l[0]+Math.abs(R[4])*l[1]+Math.abs(R[7])*l[2]+(loose?(s.hdmiBench?45:20):0);
   const k=Math.min(cellW*(s.cover?.92:.89)/Math.max(60,width),(cellH-h0)*.92/Math.max(58,height))*s.zoom*250/(250-s.z);
   const step=clip(s.explode*.01,0,1);
   views=scene.boards['map']((board,i)=>{
    const x=stacked||count===1?0:cellW*i,y=gutter+(stacked?i*cellH:0),cx=x+cellW/2;
    const offsetY=(s.view==='stack'?-22*step:3+step*9)*R[7];
    const X=cx+s.x*k+(loose?(i?-1:1)*(s.hdmiBench?20:12)*k:0),Y=y+(cellH+h0)/2+(offsetY-s.y)*k;
    const zone=[x,y,cellW,cellH],bound=stacked?[0,y,cellW,cellH]:[x,0,cellW,H];
    const on=s.focus<0||s.focus===i;
    const btn=$('board'+i);btn.hidden=!on||compact||s.cover;btn.style.left=cx+'px';btn.style.top=(y+(stacked?3:12))+'px';
    return {board,R,V,k:k*d,art:1,on,ctr:[X*d,Y*d],i,d,zone,clip:[bound[0]*d,bound[1]*d,bound[2]*d,bound[3]*d]['map'](Math.round)};
   });
   const field=cfg[s.field],key=field?.[0],stamp=[s.field,s.power,s.pad,s.copper,...s.results['map'](r=>r.skin)].join('|');
   let legend='';
   if(field){
    const low=key==='T'?25:0,high=Math.max(...s.results['map'](o=>Math.max(...o[key])));
    if(stamp!==code)scene.boards.forEach((b,i)=>fieldTexture(gl,b,s.results[i],key,low,high));
    legend=field[1]+' '+low+' <i></i> '+high.toFixed(key==='vias'?0:1)+' '+field[2];
   }else if(s.avatar)legend='<i class="dot"></i> 差分网络 <i class="dot alt"></i> 电源网络';
   else if(s.field==='si')legend='上行 RX · '+s.rate+' Gb/s · 90 Ω';
   else if(s.field==='power')legend='PD1 · 正线供电路径';
   else if(s.view==='route')legend='F.Cu 橙  /  B.Cu 蓝 · '+s.route.toFixed(1)+'%';
   else if(s.mode==='section')legend=s.axis+' 轴剖切 · '+s.cut.toFixed(1)+'%';
   else legend='<i class="dot"></i> 80 × 100 mm · 四层板';
   $('legend').innerHTML=legend;
   code=stamp;
   for(const b of scene.boards){
    b.fieldMix=field?.83:0;
    if(s.view==='stack'||s.mode==='section')for(const face of ['top','inner','bottom'])scene.artwork(b,face,scene.artW);
   }
   scene.ceCut=s.mode!=='section'?[0,0,0,0]:s.axis==='X'?[-1,0,0,.8*(s.cut-50)]:s.axis==='Y'?[0,-1,0,s.cut-50]:[0,0,1,1.6-s.cut*.032];
   const plan=s.view==='route';f=plan&&s.route<100?157+12.63*s.route:1e4;
   const w=plan?[0,0,1]:s.view==='stack'?[0,1,0]:[1,0,0];
   scene.render(views,w,f,{ui:d*.71,show:[s.layers[0],s.layers[3],s.layers[1],s.layers[2]],explode:s.view==='stack'||plan?0:step,run:plan&&s.route<100,shadow:{dx:2*d,dy:12*d,sigma:16*d,color:[10,17,19]}});
   ctx.clearRect(0,0,W,H);s.handles=[];
   const rect=canvas.getBoundingClientRect();
   if(!s.cover)for(const v of views)if(v.on){
     overlay(ctx,v,s,sim,f);
     for(const h of v.handles||[]){
      const [x,y]=project(v,h.center),[X,Y]=project(v,h.center['map']((p,i)=>p+h.axis[i]*16));
      s.handles.push({x:x+rect.left,y:y+rect.top,dx:X-x,dy:Y-y,id:h.id,board:v.i});
     }
   }
 }

 let drag=null,lastTap=0;
 const active=new Map();
 function coord(e){
   const r=canvas.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;
   return {x,y,v:views.find(v=>v.on&&x>=v.zone[0]&&x<=v.zone[0]+v.zone[2]&&y>=v.zone[1]&&y<=v.zone[1]+v.zone[3])};
 }
 function pick(e){
   const {x,y,v}=coord(e);if(!v)return;
   const b=v.board,i=v.i;
   if(s.view==='solid'){
    const h=Pick.part(v,b.mesh.box,x*d,y*d,k=>b.partData[4*k.f+2]);
    if(h){change({sel:{i,ref:b.p.meta.fps[h.f][0]},picked:''},true);return}
   }
   for(const l of s.view==='stack'?[0,2,3,1]:[-1]){
    const z=l<0?0:[0,-1.6,-.26,-1.34][l]-15*[0,3,1,2][l]*s.explode/100;
    const m=Pick.ground(v,x*d,y*d,z);if(!m)continue;
    const n=Pick.net(b,...m,Math.max(.14,4*d/v.k),f,[s.layers[0],s.layers[3],s.layers[1],s.layers[2]],null,l);
    if(n>0){change({sel:{i,name:b.p.meta.nets[n-1]},picked:''},true);return}
   }
   change({sel:null,picked:''},true);
 }
 function partHit(e){
   const hits=s.handles['map'](h=>({...h,r:Math.hypot(e.clientX-h.x,e.clientY-h.y)})).sort((a,b)=>a.r-b.r);
   if(hits[0]?.r<18)return hits[0];
   const {x,y,v}=coord(e);
   if(!v)return;
   for(const h of v.handles||[]){
    const p=Pick.ground(v,x*d,y*d,h.center[2]);
    if(p&&Math.abs(p[0]-40-h.center[0])<h.proxy[0]/2&&Math.abs(50-p[1]-h.center[1])<h.proxy[1]/2)
      return hits.find(a=>a.board===v.i&&a.id===h.id);
   }
 }
 canvas.oncontextmenu=e=>e.preventDefault();
 const distance=()=>{const [a,b]=[...active.values()];return Math.hypot(a[0]-b[0],a[1]-b[1])};
 canvas.onpointerdown=e=>{
   if(!s.handles)return;
   e.preventDefault();if(canvas.hasPointerCapture&&e.isTrusted)canvas.setPointerCapture(e.pointerId);
   active.set(e.pointerId,[e.clientX,e.clientY]);
   if(active.size===2){drag={pinch:Math.max(1,distance()),zoom:s.zoom};return}
   const h=s.mode==='part'||s.avatar?partHit(e):null;
   drag={x:e.clientX,y:e.clientY,pose:{...s},part:h,secondary:e.button>0||e.shiftKey,ctrl:e.ctrlKey||e.altKey,moved:false};
   if(h)change({picked:h.board+h.id,sel:null},true);
 };
 canvas.onpointermove=e=>{
   if(!drag||!active.has(e.pointerId))return;
   active.set(e.pointerId,[e.clientX,e.clientY]);
   if(drag.pinch){if(active.size===2)change({zoom:clip(drag.zoom*distance()/drag.pinch,.5,10)});return}
   const dx=e.clientX-drag.x,dy=e.clientY-drag.y,o=drag.pose,h=drag.part;
   if(Math.hypot(dx,dy)<2&&!drag.moved)return;drag.moved=true;
   if(h){
    const len=h.dx*h.dx+h.dy*h.dy;
    const delta=len<2?-dy*.55:16*(dx*h.dx+dy*h.dy)/len;
    const a=[...o[h.id]];a[h.board]=clip(a[h.board]+100*delta/rig.boards['AB'[h.board]][h.id].travel,0,100);change({[h.id]:a});return;
   }
   if(s.mode==='body'&&drag.ctrl)change({roll:o.roll+dx*.4,z:clip(o.z-dy*.25,-100,100)});
   else if((s.mode==='body')!==drag.secondary)change({x:clip(o.x+dx*d/views[0].k,-120,120),y:clip(o.y-dy*d/views[0].k,-120,120)});
   else change({az:(o.az+dx*.42)%360,tilt:clip(o.tilt-dy*.4,0,180)});
 };
 canvas.onpointerup=canvas.onpointercancel=e=>{
   active.delete(e.pointerId);const a=drag;drag=null;
   if(!a||a.pinch||a.moved||a.part||e.type==='pointercancel')return;
   const t=performance.now();if(t-lastTap<280){$('fit').click();lastTap=0}else{pick(e);lastTap=t}
 };
 canvas.onwheel=e=>{
   e.preventDefault();const z=Math.exp(-clip(e.deltaY,-250,250)*.0015);
   if(s.mode==='body')change(e.shiftKey?{roll:s.roll-e.deltaY*.06}:{z:clip(s.z-e.deltaY*.09,-100,100)});
   else{
    const {x,y,v}=coord(e);if(!v)return;
    const zoom=clip(s.zoom*z,.5,10),k=(1-s.zoom/zoom)*d/v.k;
    change({zoom,x:clip(s.x-(x-v.ctr[0]/d)*k,-120,120),y:clip(s.y+(y-v.ctr[1]/d)*k,-120,120)});
   }
 };
 canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();$('loading').hidden=false;$('loading').textContent='图形上下文已释放，请重新载入工作台'});
 return {paint,scene,inspect:()=>({error:gl.getError(),meshes:scene.boards['map'](b=>b.mesh.box.length),segments:scene.boards['map'](b=>b.p.segL.length)})};
}

