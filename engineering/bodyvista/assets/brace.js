import * as T from './three.js'
const cache=new Map()
function rounded(Path,x,y,w,h,d){
 let p=new Path(),r=d,l=x-w/2,t=y+h/2,b=y-h/2,e=x+w/2
 p.moveTo(l+r,b);p.lineTo(e-r,b);p.absarc(e-r,b+r,r,-Math.PI/2,0,false)
 p.lineTo(e,t-r);p.absarc(e-r,t-r,r,0,Math.PI/2,false)
 p.lineTo(l+r,t);p.absarc(l+r,t-r,r,Math.PI/2,Math.PI,false)
 p.lineTo(l,b+r);p.absarc(l+r,b+r,r,Math.PI,1.5*Math.PI,false);p.closePath()
 return p
}
export function support(type,c=25){
 const id=type+c;if(cache.has(id))return cache.get(id)
 let cap=type==='cap',chest=type==='chest',w=cap?62:chest?140:180,h=cap?c:chest?58:64,d=cap?12:chest?8:9
 let outline=rounded(T.Shape,0,0,w,h,cap?3:chest?10:12)
 for(let i of [-1,1]){
  let hole=new T.Path();hole.absarc(25.5*i,0,2.2,0,Math.PI*2,true);outline.holes.push(hole)
  if(!cap){
   outline.holes.push(rounded(T.Path,i*41,0,12,24,5))
   outline.holes.push(rounded(T.Path,i*(w/2-14),0,6,27,2))
  }
 }
 // Cap bridges the 40.4 mm central groove with a 9.4 mm web. Two contact lands are separate.
 let depth=cap?9.4:d
 let g=new T.ExtrudeGeometry(outline,{depth,bevelEnabled:false,curveSegments:6})
 g.translate(0,0,-depth*.5);g.scale(.001,.001,.001);cache.set(id,g);return g
}

// Right posterior pelvic shell, 180 × 64 mm. Ink is part of the PA12 shader.
// Keep the other face, slot walls, and the paired left shell unprinted.
export function pelvicFinish(base){
 const g=support('pelvis').clone(),{position:p,normal:n,uv}=g.attributes
 for(let k=0;k<p.count;k++){
  if(n.getZ(k)<-.999)uv.setXY(k,.5-p.getX(k)/.180,.5+p.getY(k)/.064)
  else uv.setXY(k,.01,.01)
 }
 const canvas=document.createElement('canvas')
 canvas.width=2160;canvas.height=768
 const ctx=canvas.getContext('2d')
 ctx.fillStyle='white';ctx.fillRect(0,0,canvas.width,canvas.height)
 ctx.scale(12,12);ctx.translate(90-44.5,32-22.5)
 ctx.fillStyle='#525d60'
 ((_c)=>{if(typeof Path2D==='undefined')return;const _s=(6.2)/836.7;_c.save();_c.translate(-12.9,0);_c.scale(_s,_s);_c.translate(-502.45,-490.85);const _pa=_c.globalAlpha;_c.fillStyle="#525d60";_c.globalAlpha=_pa*0.44;_c.fill(new Path2D('M915.1 474.5L914.1 456.9L912.7 442.8L908.5 414.9L905.7 401.1L901.5 384.0L893.3 357.0L887.2 340.4L881.8 327.4L874.4 311.4L868 298.8L861.1 286.4L852 271.4L836 248.1L825.2 234.2L814.1 221.0L752 254.0L762.1 264.7L769.8 273.6L779.1 285.1L786.1 294.6L799.1 314.3L805.1 324.4L812.1 337.4L818.5 350.7L823.2 361.5L828.5 375.3L832.4 386.4L835.8 397.7L839.6 412.0L844.3 435.1L846.7 452.6L848.3 470.3L848.9 487.9L848.7 502.7L847.6 520.4L845.6 537.9L843.3 552.5L839.6 569.8L835 586.9L829.5 603.7L823.2 620.3L817.2 633.8L809.3 649.6L800.6 665.0L791.1 679.9L781.1 694.0L833 733.0L842.2 720.5L852 705.8L861.1 690.7L869.6 675.3L877.4 659.5L884.5 643.3L890.9 626.9L896.6 610.2L901.5 593.2L905.7 576.1L909.2 558.8L911.8 541.4L913.8 523.8L914.8 509.8L915.3 492.1Z'));_c.globalAlpha=_pa;_c.fill(new Path2D('M637.4 189.2L735.1 138.4L719.3 128.9L700 118.4L680.2 108.9L659.9 100.5L639.2 93.1L618.1 86.9L596.8 81.7L575.1 77.7L553.4 74.9L531.5 73.1L509.5 72.5L487.5 73.1L465.6 74.8L443.8 77.7L422.2 81.7L400.8 86.8L379.8 93.0L355.6 101.7L335.4 110.3L312.4 121.6L290.2 134.3L271.7 146.3L251 161.4L234.1 175.4L217.9 190.2L200 208.6L183.2 228.0L169.8 245.4L155.4 266.6L144.1 285.4L133.8 304.8L123 328.1L115 348.6L109.1 365.9L103.9 383.5L98.8 404.8L94.8 426.4L91.9 448.2L90.4 466.5L89.6 488.4L89.8 506.8L91.2 528.7L93.2 546.9L96.6 568.6L101.1 590.1L106.8 611.3L112.4 628.8L120.1 649.4L128.8 669.5L136.9 685.9L147.6 705.2L157.2 720.7L169.6 738.9L183 756.3L197.3 773.0L209.8 786.4L222.9 799.1L239.4 813.7L256.6 827.4L271.4 838.1L289.9 850.1L308.9 861.1L325.2 869.5L345.2 878.6L362.2 885.4L379.5 891.4L397 896.7L414.7 901.2L436.3 905.6L454.4 908.4L457.6 908.8L477 909.2L489.6 908.4L502.3 906.4L515 903.4L528.2 899.1L540.5 894.1L552.2 888.1L563.4 881.2L574.4 873.2L582.9 865.9L590.7 858.1L597.6 849.9L603.9 840.9L608.9 832.2L613.1 822.9L616 813.5L617.7 804.7L618.2 798.1L618.1 791.7L616 777.4L616 547.0L617.2 542.8L618.4 541.3L622.4 539.7L625.3 539.4L629.3 540.4L635.2 542.9L643.1 547.2L654.6 554.0L662 559.0L671.3 566.6L682 578.0L692.2 591.1L698 601.0L701.7 610.9L706.4 631.1L708.5 643.4L709.1 652.3L708.7 664.2L707 679.0L704.8 690.0L700 709.0L713.4 689.3L721.5 674.9L725.4 666.6L728 660.0L732.1 645.8L734.2 635.9L735.7 626.1L737 606.6L736.5 587.6L735.4 579.3L733.3 569.6L728.6 553.6L723.3 538.9L718.4 527.6L710.2 511.8L705.7 505.1L694 490.0L639.6 423.1L625.6 404.5L620.4 395.8L617.4 386.3L616.3 380.0L616 372.0L576 372.0L576 717.8L575.6 721.0L574.6 723.9L572.7 726.8L570.2 729.1L567.2 730.8L563.9 731.6L560.3 731.7L551.1 730.0L541.9 729.0L525.5 728.8L516.5 729.5L506.6 731.0L497.4 732.9L487.6 735.5L477.8 738.8L468.3 742.7L459 747.1L449.4 752.4L441.4 757.5L433.3 763.4L415.8 778.6L412 781.1L408 783.1L400.5 785.5L392.6 786.4L384.8 785.8L377.2 783.5L363.6 777.0L348.9 769.1L336.5 761.6L322.7 752.3L311.1 743.6L298.3 733.0L287.5 723.2L275.8 711.5L266 700.7L255.2 687.7L245.3 674.3L237.3 662.2L228.7 648.0L221.8 635.2L214.7 620.2L209 606.7L203.4 591.2L199.1 577.3L194.9 561.2L191.9 546.9L189.3 530.6L187.8 516.1L186.7 499.2L186.6 482.6L187.2 468.0L188.6 451.4L190.6 437.1L193.6 420.7L196.9 406.6L201.5 390.6L206.2 376.9L212.3 361.4L218.2 348.1L225.9 333.1L234.2 318.7L242.1 306.4L252 292.6L262.3 279.6L271.9 268.7L283.5 256.7L294 246.8L306.9 235.8L320.1 225.6L332.1 217.3L346.5 208.4L361 200.3L374.1 193.9L389.3 187.2L402.9 182.1L419 176.9L435.1 172.6L449.3 169.5L466 166.7L482.5 164.8L497.1 163.8L513.7 163.6L528.2 164.0L545.1 165.3L561.6 167.5L575.9 170.1L592 173.8L606.1 177.8L621.8 183.1Z'));_c.restore();})(ctx)
 ctx.font='bold 6px Arial';ctx.textAlign='center';ctx.textBaseline='middle'
 ctx.fillText('CANTUS',3.4,.22,23.8)
 const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
 const finish=base.clone();finish.map=map;finish.roughness=.57;finish.metalness=.16
 return {g,finish}
}
