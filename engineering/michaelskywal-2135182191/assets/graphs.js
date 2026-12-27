const palette=['#4ee7c5','#79baff'];
function view(id){
 const c=document.getElementById(id); if(!c)return;
 const g=c.getContext('2d');g.setTransform(2,0,0,2,0,0);g.clearRect(0,0,c.width/2,c.height/2);
 g.font='10px Consolas, monospace';g.lineWidth=1;g.lineCap='round';g.lineJoin='round';
 return g;
}
function line(g,data,X,Y,c,w=1.2){
 g.strokeStyle=c;g.lineWidth=w;g.beginPath();
 data.forEach((q,i)=>{if(i===0)g.moveTo(X(i),Y(q));else g.lineTo(X(i),Y(q))});
 g.stroke();
}
export function graph(s,m){
 const g=view('freq'),h=view('eye'),j=view('cross');
 if(g){
  const si=s.plot==='xtalk'?['NEXT','FEXT']:['S21','S11'];
  const min=Math.min(-10,...s.results.flatMap(o=>si.flatMap(k=>Array.from(o[k]).filter(Number.isFinite))));
  const y0=Math.max(-120,Math.floor(min/10)*10),u=262/15,v=110/y0;
  g.strokeStyle='#bedad72d';g.fillStyle='#99b9b8';
  g.textAlign='right';for(let i=0;i<5;i++){const y=12+27.5*i;g.fillText((y0*i/4).toFixed(0),27,y+3);g.fillRect(32,y,262,.25)}
  g.textAlign='center';for(let x=0;x<=15;x+=3){g.fillText(x,32+x*u,137);g.fillRect(32+x*u,12,.21,110)}
  g.fillText('GHz',162,149);g.fillText('dB',10,10);
  for(const [i,o] of s.results.entries()){
   for(const key of si){
    g.setLineDash(key===si[1]?[4,3]:[]);
    line(g,o[key],i=>32+o.freq[i]*u,y=>12+Math.max(y0,y)*v,palette[i],1.45);
   }
  }
  g.setLineDash([1,3]);const x=32+s.results[0].nyquist*u;
  line(g,[12,122],()=>x,y=>y,'#ffcb82');g.setLineDash([]);
 }
 if(h){
  for(let i=0;i<2;i++){
   const o=s.results[i],x=i*153+5;
   h.fillStyle='#9abcb84d';for(let n=0;n<5;n++){h.fillRect(x+n*34.5,6,.6,90);h.fillRect(x,6+n*22.5,138,.5)}
   h.fillStyle=palette[i];h.textAlign='center';h.fillText('AB'[i]+'  ·  2 UI',x+69,110);
   const high=Math.max(1.1,...o.eye.flatMap(row=>Array.from(row,Math.abs)));
   for(const row of o.eye)line(h,row,j=>x+j*138/(row.length-1),y=>51-y*43/high,palette[i]+'53',.62);
  }
 }
 if(j){
  const cu=35*s.copper;
  j.fillStyle='#374c4a';j.fillRect(7,14,285,50);
  const bands=[[14,cu*.14],[28,.14*15.2],[48,.14*15.2],[64-.14*cu,cu*.14]];
  for(const [y,h] of bands){j.fillStyle='#d5a065';j.fillRect(7,y,285,h)}
  j.fillStyle='#092325';j.fillRect(7,8,285,6);
  j.fillStyle='#d8eeec';j.fillText('FR-4   Dk '+s.dk.toFixed(2)+'     Cu '+cu.toFixed(1)+' µm',14,42);
  j.fillStyle='#99b9b8';j.fillText('L1–L4  /  介质厚度示意',8,78);
  for(let i=0;i<2;i++){
   const x=76+i*145,sw=(m[i].w+s.dw)*160,gap=(m[i].g+s.dg)*160;
   j.fillStyle='#496259';j.fillRect(x-65,101,130,15);
   j.fillStyle=palette[i];j.fillRect(x-65,114,130,2);j.fillRect(x-gap/2-sw,101-cu*.1,sw,cu*.1);j.fillRect(x+gap/2,101-cu*.1,sw,cu*.1);
   j.textAlign='center';j.fillText('AB'[i]+'  '+(sw/160).toFixed(3)+' / '+(gap/160).toFixed(3),x,130);
  }
 }
}
