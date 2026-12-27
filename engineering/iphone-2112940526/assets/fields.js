import * as T from './three.module.js';
import {K} from './kit.js';
const {group,mesh,path,line}=K;
export const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),mix=(a,b,t)=>a+(b-a)*t;
const ramp=['#204794','#27bad2','#61d59e','#ffce5f','#ec5034'];
function color(t){t=clamp(t)*4;let i=Math.min(3,Math.floor(t));return new T.Color(ramp[i]).lerp(new T.Color(ramp[i+1]),t-i)}
function bracket(array,x,fn=x=>x){
 let l=array[0],h=array.at(-1);
 for(let item of array){if(fn(item)<=x)l=item;if(fn(item)>=x){h=item;break}}
 return [l,h,fn(l)===fn(h)?0:clamp((x-fn(l))/(fn(h)-fn(l)))]
}
function interp(array,x,f,v){let [l,h,u]=bracket(array,x,f);return mix(v(l),v(h),u)}
function design(data,s,key){
 let d=data.bend.design,values=Array.from(new Set(Array.from(d,e=>e.ti_wall))).sort((a,b)=>a-b);
 return interp(values,s.ti,x=>x,x=>interp(d.filter(e=>e.ti_wall===x).sort((a,b)=>a.al_rib-b.al_rib),s.al,e=>e.al_rib,e=>e[key]))
}
function thermal(data,s){
 let {times_s,runs,pulse,ambient_C:a}=data.thermal,
 family=s.pulse?pulse:runs,[l,h,t]=bracket(family,s.graphOn?s.graphite:0,v=>v.graphite_t),p=s.pulse?1:s.power/6;
 const scale=x=>a+(x-a)*p;
 const curve=Array.from(l.peak_C,(x,i)=>scale(mix(x,h.peak_C[i],t))),base=Array.from(family[0].peak_C,scale);
 let [i0,i1,u]=bracket(times_s,s.time),i=times_s.indexOf(i0),j=times_s.indexOf(i1);
 function cell(r,c){const at=k=>mix(l.grids[k][r][c],h.grids[k][r][c],t);return scale(mix(at(i),at(j),u))}
 function yz(k,j){return scale(mix(l.section_YZ_C[k][j],h.section_YZ_C[k][j],t))}
 return {a,curve,base,cell,yz,yzGrid:l.section_YZ_C,grid:l.grids[i],peak:mix(curve[i],curve[j],u),end:curve.at(-1),bare:base.at(-1),clock:times_s}
}
function rf(data,s){const {angles_deg:theta,scans}=data.rf,[a,b,u]=bracket(scans,s.angle,v=>v.deg);
 const steer=Math.sin(s.angle*Math.PI/180),scale=mix(a.scale,b.scale,u);
 const dbi=u===0?a.dbi:Array.from(theta,alpha=>{
 const y=Math.sin(alpha*Math.PI/180),phase=Math.PI*(y-steer);
 let re=0,im=0;for(let n=0;n<4;n++){re+=Math.cos(phase*n);im+=Math.sin(phase*n)}
 return 10*Math.log10(Math.max(1e-10,scale*(1-y*y)*(re*re+im*im)))});
 const gain=Math.max(...dbi);
 return {theta,dbi,gain,effective:theta[dbi.indexOf(gain)]}
}
export function solve(data,s){
 let heat=thermal(data,s),beam=rf(data,s),bend=data.bend,drop=data.drop,ratio=s.load/350,
 vm=design(data,s,'vm_MPa')*ratio,k=design(data,s,'stiffness_Nmm'),sf=design(data,s,'sf')/ratio;
 const area=d=>(70.6-d*2)*(146.6-d*2)-(4-Math.PI)*(11-d)**2;
 let dm=(area(.9)-area(s.ti))*6.25*.00443+
 (area(s.ti)-area(s.ti+s.al)-area(.9)+area(2))*6.25*.00270+
 (area(s.ti+s.al)-area(2))*.4*.00270+
 ((s.graphOn?s.graphite:0)-.1)*(59*49+21*41)*.002+
 (s.battery-4.6)*(38*73+23*22)*51/(4.6*(38*73+23*22));
 return {heat,beam,bend,drop,metrics:{mass:187+dm,vm,sf,k,shear:design(data,s,'shear_MPa')*ratio,glass:design(data,s,'glass_MPa')*ratio,peak:heat.peak,end:heat.end,rise:heat.end-heat.a,gain:beam.gain}}
}
export function surfaces(M){
 const solidSamples=group(M.L[1],'Element centers'),sliceSamples=group(M.L[1],'FVM centers');
 function cloud(parent,points,colors,size=1.5){
 for(let o of [...parent.children]){o.geometry.dispose();o.material.dispose();o.removeFromParent()}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(points,3));g.setAttribute('color',new T.Float32BufferAttribute(colors,3));
 const dots=new T.Points(g,new T.PointsMaterial({vertexColors:true,size,sizeAttenuation:false,transparent:true,depthTest:false,opacity:.93}));
 dots.renderOrder=6;parent.add(dots)
 }
 let lastXYZ='',lastYZ='';
 function volume(s,d,b){
 solidSamples.visible=['bend','drop'].includes(s.field)&&s.section;
 sliceSamples.visible=s.field==='heat'&&s.section&&s.time===600;
 if(solidSamples.visible&&lastXYZ!==s.field){
 const xyz=[],colors=[];
 for(let [x,y,z,v] of b.field_3d){xyz.push(x,y,z);colors.push(...color(v/b.vm_MPa).toArray())}
 cloud(solidSamples,xyz,colors,2.6);lastXYZ=s.field
 }
 if(sliceSamples.visible){
 const h=d.heat,key=[s.graphOn,s.graphite,s.power,s.pulse].join('/');
 if(key!==lastYZ){
 const xyz=[],colors=[],nz=h.yzGrid.length,ny=h.yzGrid[0].length,edges=[-73.3,-72.4,...Array.from({length:ny-3},(_,i)=>-71.3+142.6*i/(ny-4)),72.4,73.3],z=[-4.125,-3.425,-2.925,-2.525,-2.30,-1.65,.25,.9,2.30,2.65,2.65+(s.graphOn?s.graphite:.1),3.325,4.125];
 let top=h.end;for(let i=0;i<nz;i++)for(let j=0;j<ny;j++)top=Math.max(top,h.yz(i,j));
 sliceSamples.userData.limit=top;
 for(let i=0;i<nz;i++)for(let j=0;j<ny;j++){xyz.push(16.65,(edges[j]+edges[j+1])/2,(z[i]+z[i+1])/2);colors.push(...color((h.yz(i,j)-h.a)/(top-h.a)).toArray())}
 cloud(sliceSamples,xyz,colors,4);lastYZ=key
 }
 }
 }
 function surface(parent,z){
 let shape=path(70.6,146.6,11),g=new T.ShapeGeometry(shape,24),a=g.attributes.position;
 for(let i=0;i<a.count;i++)g.attributes.uv.setXY(i,a.getX(i)/70.6+.5,a.getY(i)/146.6+.5);
 const c=document.createElement('canvas'),tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;tex.generateMipmaps=false;tex.minFilter=T.LinearFilter;
 const m=new T.MeshBasicMaterial({map:tex,side:T.DoubleSide,transparent:true,opacity:.94,depthWrite:false});
 let o=mesh(parent,'Field',g,m,0,0,z);o.renderOrder=4;
 o.paint=(grid,cell,lo,hi)=>{
 const w=grid[0].length,h=grid.length;c.width=w;c.height=h;
 const ctx=c.getContext('2d'),im=ctx.createImageData(w,h);
 for(let j=0;j<h;j++)for(let i=0;i<w;i++){
 const v=cell(j,i),k=((h-1-j)*w+i)*4,rgb=color((v-lo)/Math.max(.001,hi-lo)).convertLinearToSRGB();
 im.data[k]=255*rgb.r;im.data[k+1]=255*rgb.g;im.data[k+2]=255*rgb.b;im.data[k+3]=v===null?0:250
 }
 ctx.putImageData(im,0,0);tex.needsUpdate=true
 };
 return o
 }
 const thermal=surface(M.L[8],6.65),stress=surface(M.L[1],3.39);
 let lastHeat='',lastStress='',lastAngle=null;
 const radiation=group(M.Vrf,'pattern');radiation.position.set(-35.45,-5,.3);
 function beamSurface(beam,angle){
 if(lastAngle===angle)return;lastAngle=angle;
 radiation.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.material)o.material.dispose()});radiation.clear();
 const vs=[],cs=[],tri=[],np=30;
 for(let i=0;i<beam.theta.length;i++){
 const th=beam.theta[i]*Math.PI/180;
 for(let j=0;j<=np;j++){
 const ph=(j/np-.5)*Math.PI,rel=Math.pow(10,(beam.dbi[i]-beam.gain)/10)*Math.cos(ph)**2;
 const r=98*Math.sqrt(rel),t=clamp(1+10*Math.log10(Math.max(1e-6,rel))/24);
 vs.push(-r*Math.cos(th)*Math.cos(ph),r*Math.sin(th),r*Math.cos(th)*Math.sin(ph));
 cs.push(...color(t).toArray());
 let n=i*(np+1)+j;if(i&&j)tri.push(n,n-1,n-np-2,n,n-np-2,n-np-1)
 }}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(vs,3));g.setAttribute('color',new T.Float32BufferAttribute(cs,3));g.setIndex(tri);g.computeVertexNormals();
 mesh(radiation,'28 GHz',g,new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide,transparent:true,opacity:.67,depthWrite:false}));
 mesh(radiation,'Contours',g,new T.MeshBasicMaterial({wireframe:true,color:'#fff',transparent:true,opacity:.09}));
 let a=angle*Math.PI/180;
 line(radiation,'Steering',[[0,0,0],[-107*Math.cos(a),107*Math.sin(a),0]],.24,new T.MeshBasicMaterial({color:'#fff2be'}));
 }
 return function update(s,d){
 const {heat,beam,metrics:m}=d,b=s.field==='drop'?d.drop:d.bend;
 volume(s,d,b);
 thermal.visible=s.field==='heat';stress.visible=['bend','drop'].includes(s.field);
 M.Vrf.visible=s.field==='rf'||s.avatar;M.Vcam.visible=s.field==='optics'||s.avatar;M.Vheat.visible=s.avatar&&s.graphOn;
 M.housing.visible=s.field!=='optics';M.ois.visible=s.field==='optics'||s.avatar;
 if(M.Vrf.visible)beamSurface(beam,s.angle);
 if(thermal.visible){
 let high=Math.max(44,sliceSamples.visible?sliceSamples.userData.limit:heat.end);let key=[s.time,s.graphOn,s.power,s.graphite,s.pulse,high].join('/');
 if(lastHeat!==key){thermal.paint(heat.grid,heat.cell,heat.a,high);lastHeat=key}
 return [sliceSamples.visible?'背面与芯片截面 · °C':'背面温度 · °C',heat.a,high]
 }
 if(stress.visible){
 let key=[s.field,s.ti,s.al,s.load].join('/'),max=s.field==='drop'?b.vm_MPa:m.vm;
 if(lastStress!==key){stress.paint(b.grid,(i,j)=>b.grid[i][j]*max/b.vm_MPa,0,max);lastStress=key}
 return ['von Mises · MPa',0,max]
 }
 if(s.field==='rf')return ['方向增益 · dBi',beam.gain-24,beam.gain];
 return null
 }
}