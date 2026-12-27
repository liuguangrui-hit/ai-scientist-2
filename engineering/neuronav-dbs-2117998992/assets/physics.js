// Synthetic field coordinates only. The atlas and the FEM frame never share a transform.
export const clamp=(x,a,b)=>Math.min(b,Math.max(a,x))
export const rad=x=>x*Math.PI/180
const {hypot,cos,sin,round}=Math
export class FEM {
  constructor(data){
    this.data=data
    this.n=data.grid.n
    this.h=data.grid.step_mm
    this.o=(this.n-1)/2
    this.modes=data.modes
    for (const m of Object.values(this.modes)){
      if(m.E.length!==this.n**3 || m.V.length!==this.n**3) throw Error('场数据维度不一致')
      m.maxE=m.E.reduce((a,b)=>Math.max(a,b),0)
      m.maxV=m.V.reduce((a,b)=>Math.max(a,b),0)
    }
    this.regions=data.regions
  }
  run(s){
    const k=this.n,h=this.h,o=this.o
    const mode=this.modes[s.contact]
    const m=s.current/3,E=mode.E
    const c=cos(rad(s.angle)),d=sin(rad(s.angle))
    const threshold=.2/m
    const q=s.current*s.width/1000,density=q/mode.area_cm2,shannon=Math.log10(q*density)
    const temp=mode.dT_C*m*m*s.width/60*s.hz/130
    const out={contact:s.contact,charge:q,density,shannon,temp}
    const {STN,IC}=this.regions
    const a=STN.center,b=IC.center,u=STN.radii,v=IC.radii
    let st=0,ic=0,hit=0,spill=0,active=0
    const lines=new Set()
    // Sample regions in the rotated synthetic domain. Coverage denominators
    // count only voxels represented by this finite cube.
    for(let y=0;y<k;y++)for(let x=0;x<k;x++){
      const X=((x-o)*c-(y-o)*d)*h-s.offset
      const Y=((x-o)*d+(y-o)*c)*h
      const tx=round(X),ty=round(Y)
      const test=(tx||ty)&&Math.abs(tx)<=3&&Math.abs(ty)<=3&&hypot(tx-X,ty-Y)<=.2
      const dst=((X-a[0])/u[0])**2+((Y-a[1])/u[1])**2
      const dic=((X-b[0])/v[0])**2+((Y-b[1])/v[1])**2
      for(let z=0,i=x+y*k;z<k;z++,i+=k*k){
        const Z=(z-o)*h+s.depth
        const on=E[i]>=threshold
        if(on){active++;if(test)lines.add(tx+','+ty)}
        if(dst+((Z-a[2])/u[2])**2<=1){st++;if(on)hit++}
        if(dic+((Z-b[2])/v[2])**2<=1){ic++;if(on)spill++}
      }
    }
    return {...out,coverage:100*hit/(st||1),spill:100*spill/(ic||1),leak:spill*h**3,
      volume:active*h**3,lines,fibers:lines.size,peak:mode.maxE*m,voltage:mode.maxV*m}
  }
  // Marching tetrahedra in field coordinates. Trilinear map at each edge zero;
  // the browser never synthesizes a radius from the current.
  envelope(s){
    const key=s.current+'-'+s.contact
    if(key===this.lastKey)return this.last
    const n=this.n,o=this.o,h=this.h,iso=.2*3/s.current,E=this.modes[s.contact].E
    const P=[],N=[]
    const offsets=[0,1,n,1+n,n*n,1+n*n,n+n*n,1+n+n*n]
    const tets=[[0,1,3,7],[0,3,2,7],[0,2,6,7],[0,6,4,7],[0,4,5,7],[0,5,1,7]]
    const grad=i=>[(E[i-1]||0)-(E[i+1]||0),(E[i-n]||0)-(E[i+n]||0),(E[i-n*n]||0)-(E[i+n*n]||0)]
    for(let z=0;z<n-1;z++)for(let y=0;y<n-1;y++)for(let x=0;x<n-1;x++){
      const base=x+n*(y+n*z)
      let count=0
      for(let i=0;i<8;i++)if(E[base+offsets[i]]>=iso)count++
      if(!count||count===8)continue
      const edge=(i,j)=>{
        const l=base+offsets[i],r=base+offsets[j]
        const t=(iso-E[l])/(E[r]-E[l])
        const g=grad(l),b=grad(r),dir=[]
        for(let k=0;k<3;k++){
          const a=i>>k&1,c=j>>k&1
          P.push((([x,y,z][k]-o)+a+t*(c-a))*h)
          dir.push(g[k]+t*(b[k]-g[k]))
        }
        const q=hypot(...dir)||1
        N.push(dir[0]/q,dir[1]/q,dir[2]/q)
      }
      for(const tet of tets){
        const inner=[],outer=[]
        for(const i of tet)(E[base+offsets[i]]>=iso?inner:outer).push(i)
        if(!inner.length||!outer.length)continue
        if(inner.length===1||outer.length===1){
          const [a,b]=inner.length===1?[inner,outer]:[outer,inner]
          for(const j of b)edge(a[0],j)
        }else{
          const [a,b]=inner,[c,d]=outer
          edge(a,c);edge(a,d);edge(b,d);edge(a,c);edge(b,c);edge(b,d)
        }
      }
    }
    this.lastKey=key
    this.last={P,N}
    return this.last
  }
  // Cross-section of the sampled FEM cube. Colour and contour respond to
  // source rotation; the markers are synthetic masks, never atlas landmarks.
  plot(canvas,s){
    const n=this.n,h=this.h,o=this.o,m=this.modes[s.contact]
    const c=cos(rad(s.angle)),d=sin(rad(s.angle))
    const ctx=canvas.getContext('2d')
    const pixels=ctx.createImageData(canvas.width,canvas.height),p=pixels.data
    const isV=s.field==='potential',arr=isV?m.V:m.E
    const w=canvas.width,t=canvas.height,span=11.2
    const uv=(x,y)=>[w*(x/span+.5),t/2-y*w/span]
    for(let j=0,q=0;j<t;j++)for(let i=0;i<w;i++,q+=4){
      const x=(i-w/2)*span/w+s.offset,y=(t/2-j)*span/w
      const u=(x*c+y*d)/h+o,v=(y*c-x*d)/h+o
      const a=Math.floor(u),b=Math.floor(v)
      let value=0
      if(a>=0&&b>=0&&a<n-1&&b<n-1){
        const k=a+n*(b+n*o),r=u-a,f=v-b
        value=((1-r)*((1-f)*arr[k]+f*arr[k+n])+r*((1-f)*arr[k+1]+f*arr[k+n+1]))*s.current/3
      }
      const k=clamp(Math.sqrt(Math.max(0,value)/(isV?2:.8)),0,1)
      const contour=!isV&&Math.abs(value-.2)<.005
      p[q]=contour?255:10+Math.max(0,k-.45)*444
      p[q+1]=contour?248:20+Math.min(.6,k)*237+32*k
      p[q+2]=contour?213:25+Math.sin(Math.PI*k)*110+28*k
      p[q+3]=255
    }
    ctx.putImageData(pixels,0,0)
    ctx.lineWidth=1
    for(let x=-5;x<=5;x++){
      ctx.strokeStyle='#b7fff225'
      ctx.beginPath();ctx.moveTo(...uv(x,-4));ctx.lineTo(...uv(x,4));ctx.stroke()
      ctx.beginPath();ctx.moveTo(...uv(-6,x));ctx.lineTo(...uv(6,x));ctx.stroke()
    }
    for(const label of ['STN','IC']){
      const {center:a,radii:b}=this.regions[label]
      const z=Math.sqrt(Math.max(0,1-((a[2]-s.depth)/b[2])**2))
      const color=label==='STN'?'#96fff1':'#ffab8c'
      const [x,y]=uv(a[0],a[1])
      ctx.strokeStyle=color;ctx.lineWidth=2;ctx.setLineDash([6,4]);ctx.beginPath()
      ctx.ellipse(x,y,b[0]*z*w/span,b[1]*z*w/span,0,0,Math.PI*2);ctx.stroke();ctx.setLineDash([])
      ctx.font='bold 18px Consolas';ctx.fillStyle=color;ctx.textAlign='center'
      ctx.fillText(label,x,Math.max(20,y-b[1]*z*w/span-7))
    }
    const [X,Y]=uv(-s.offset,0)
    ctx.beginPath();ctx.arc(X,Y,.635*w/span,0,2*Math.PI);ctx.fillStyle='#152429';ctx.fill()
    ctx.beginPath();const a=s.contact==='ring'?Math.PI:Math.PI/3
    ctx.arc(X,Y,.635*w/span,-rad(s.angle)-a,-rad(s.angle)+a);ctx.strokeStyle='#ffd48b';ctx.lineWidth=6;ctx.stroke()
  }
}
