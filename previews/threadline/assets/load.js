import {world} from './engine.js'
import * as T from './three.module.js'
import { OrbitControls } from './OrbitControls.js'
export async function openModel($){
 const resp=await fetch('./assets/threadline.bin')
 if(!resp.ok)throw Error('资源未就绪')
 const parts=[],rd=resp.body.getReader(),size=+resp.headers.get('content-length')||7642834
 let loaded=0
 for(;;){
  const {value,done}=await rd.read();if(done)break;parts.push(value);loaded+=value.byteLength
  const pct=Math.min(93,Math.round(loaded/size*93));$('amount').textContent=pct+'%';$('bar').style.width=pct+'%'
 }
 $('msg').textContent='正在构建街区'
 const raw=await new Response(new Blob(parts).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()
 const dv=new DataView(raw);if(dv.getUint32(0,true)!==0x46546c67||dv.getUint32(8,true)!==raw.byteLength)throw Error('模型校验失败')
 const L=dv.getUint32(12,true),model=JSON.parse(new TextDecoder().decode(new Uint8Array(raw,20,L))),off=28+L
 for(const a of model.accessors){
  const b=model.bufferViews[a.bufferView],offset=off+b.byteOffset,src=new Uint8Array(raw,offset,b.byteLength),tmp=src.slice(),n=a.count,m=b.byteLength/n
  for(let c=0;c<m;c++)for(let j=0;j<n;j++)src[j*m+c]=tmp[c*n+j]
  if(a.componentType===5125){const ix=new Uint32Array(raw,offset,n);for(let i=1;i<n;i++)ix[i]+=ix[i-1]}
 }
 const get=i=>{const a=model.accessors[i],b=model.bufferViews[a.bufferView],typ={5125:Uint32Array,5123:Uint16Array,5126:Float32Array}[a.componentType];return new typ(raw,off+b.byteOffset,b.byteLength/typ.BYTES_PER_ELEMENT)}
 $('amount').textContent='97%';$('bar').style.width='97%'
 await new Promise(r=>requestAnimationFrame(r))
 return world(T,OrbitControls,id=>id==='stage'?$('canvas'):$(id),raw,model,get,matchMedia('(max-width:760px)').matches)
}

