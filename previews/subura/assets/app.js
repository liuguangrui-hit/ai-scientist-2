var uf=Object.defineProperty;var df=(i,t)=>{for(var e in t)uf(i,e,{get:t[e],enumerable:!0})};var Vr={};df(Vr,{ACESFilmicToneMapping:()=>La,AdditiveBlending:()=>vo,BackSide:()=>en,Bone:()=>ns,Box3:()=>ri,BoxGeometry:()=>es,BufferAttribute:()=>Sn,BufferGeometry:()=>Hn,Color:()=>Ce,DataTexture:()=>Di,DepthTexture:()=>Us,DirectionalLight:()=>os,DoubleSide:()=>_n,Euler:()=>Vn,Float32BufferAttribute:()=>Je,FogExp2:()=>Ps,FrontSide:()=>si,Group:()=>Ti,HalfFloatType:()=>ls,HemisphereLight:()=>zs,LinearFilter:()=>gn,LinearMipmapLinearFilter:()=>Wn,MathUtils:()=>Ws,Matrix4:()=>Le,Mesh:()=>Qe,MeshBasicMaterial:()=>ui,MeshDepthMaterial:()=>is,MeshStandardMaterial:()=>Os,NormalBlending:()=>Ci,OrthographicCamera:()=>ks,PCFSoftShadowMap:()=>Ir,PerspectiveCamera:()=>cn,Plane:()=>An,PlaneGeometry:()=>Li,Quaternion:()=>Rn,RGBADepthPacking:()=>Nr,RedFormat:()=>hs,RepeatWrapping:()=>Ri,SRGBColorSpace:()=>Mn,Scene:()=>Is,ShaderMaterial:()=>wn,ShadowMaterial:()=>Fs,Skeleton:()=>Ls,SkinnedMesh:()=>Ds,SphereGeometry:()=>Ns,Uint16BufferAttribute:()=>Ii,Uint32BufferAttribute:()=>Rs,UnsignedByteType:()=>Xn,UnsignedIntType:()=>fi,Vector2:()=>be,Vector3:()=>ut,WebGLRenderTarget:()=>jn,WebGLRenderer:()=>zr});var as={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},cs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},su=0,Sl=1,ru=2;var wl=1,Ir=2,di=3,si=0,en=1,_n=2,Ui=0,Ci=1,vo=2,El=3,Tl=4,ou=5,Qi=100,au=101,cu=102,lu=103,hu=104,uu=200,du=201,fu=202,pu=203,oa=204,aa=205,mu=206,gu=207,_u=208,xu=209,yu=210,vu=211,bu=212,Mu=213,Su=214,Ta=0,Aa=1,Ca=2,Ts=3,Ra=4,Pa=5,Ia=6,Da=7,Al=0,wu=1,Eu=2,Ni=0,Tu=1,Au=2,Cu=3,La=4,Ru=5,Pu=6,Iu=7,pl="attached",Du="detached",Cl=300,Vs=301,Hs=302,Ua=303,Na=304,bo=306,Ri=1e3,ji=1001,ca=1002,Cn=1003,Lu=1004;var Mo=1005;var gn=1006,Fa=1007;var Wn=1008;var Xn=1009,Rl=1010,Pl=1011,Dr=1012,Oa=1013,fi=1014,oi=1015,ls=1016,Ba=1017,za=1018,Lr=1020,Il=35902,Dl=35899,Ll=1021,Ul=1022,qn=1023,wr=1026,Ur=1027,hs=1028,ka=1029,Nl=1030,Va=1031;var Ha=1033,So=33776,wo=33777,Eo=33778,To=33779,Ga=35840,Wa=35841,Xa=35842,qa=35843,Ya=36196,Za=37492,Ka=37496,Ja=37808,$a=37809,ja=37810,Qa=37811,tc=37812,ec=37813,nc=37814,ic=37815,sc=37816,rc=37817,oc=37818,ac=37819,cc=37820,lc=37821,hc=36492,uc=36494,dc=36495,fc=36283,pc=36284,mc=36285,gc=36286;var ao=2300,la=2301,ra=2302,ml=2400,gl=2401,_l=2402;var Uu=3200,Nr=3201;var Fl=0,Nu=1,Fi="",Mn="srgb",As="srgb-linear",co="linear",Ue="srgb";var Es=7680;var xl=519,Fu=512,Ou=513,Bu=514,Ol=515,zu=516,ku=517,Vu=518,Hu=519,yl=35044;var Bl="300 es",ii=2e3,lo=2001;var hi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Dh=1234567,ro=Math.PI/180,Er=180/Math.PI;function Gs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(pn[i&255]+pn[i>>8&255]+pn[i>>16&255]+pn[i>>24&255]+"-"+pn[t&255]+pn[t>>8&255]+"-"+pn[t>>16&15|64]+pn[t>>24&255]+"-"+pn[e&63|128]+pn[e>>8&255]+"-"+pn[e>>16&255]+pn[e>>24&255]+pn[n&255]+pn[n>>8&255]+pn[n>>16&255]+pn[n>>24&255]).toLowerCase()}function Re(i,t,e){return Math.max(t,Math.min(e,i))}function zl(i,t){return(i%t+t)%t}function ff(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function pf(i,t,e){return i!==t?(e-i)/(t-i):0}function oo(i,t,e){return(1-e)*i+e*t}function mf(i,t,e,n){return oo(i,t,1-Math.exp(-e*n))}function gf(i,t=1){return t-Math.abs(zl(i,t*2)-t)}function _f(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function xf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function yf(i,t){return i+Math.floor(Math.random()*(t-i+1))}function vf(i,t){return i+Math.random()*(t-i)}function bf(i){return i*(.5-Math.random())}function Mf(i){i!==void 0&&(Dh=i);let t=Dh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Sf(i){return i*ro}function wf(i){return i*Er}function Ef(i){return(i&i-1)===0&&i!==0}function Tf(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Af(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Cf(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),u=o((t+n)/2),f=r((t-n)/2),m=o((t-n)/2),p=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*u,l*f,l*m,a*c);break;case"YZY":i.set(l*m,a*u,l*f,a*c);break;case"ZXZ":i.set(l*f,l*m,a*u,a*c);break;case"XZX":i.set(a*u,l*g,l*p,a*c);break;case"YXY":i.set(l*p,a*u,l*g,a*c);break;case"ZYZ":i.set(l*g,l*p,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Mr(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function bn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Ws={DEG2RAD:ro,RAD2DEG:Er,generateUUID:Gs,clamp:Re,euclideanModulo:zl,mapLinear:ff,inverseLerp:pf,lerp:oo,damp:mf,pingpong:gf,smoothstep:_f,smootherstep:xf,randInt:yf,randFloat:vf,randFloatSpread:bf,seededRandom:Mf,degToRad:Sf,radToDeg:wf,isPowerOfTwo:Ef,ceilPowerOfTwo:Tf,floorPowerOfTwo:Af,setQuaternionFromProperEuler:Cf,normalize:bn,denormalize:Mr},be=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Re(this.x,t.x,e.x),this.y=Re(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Re(this.x,t,e),this.y=Re(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Rn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],f=n[s+3],m=r[o+0],p=r[o+1],g=r[o+2],_=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f;return}if(a===1){t[e+0]=m,t[e+1]=p,t[e+2]=g,t[e+3]=_;return}if(f!==_||l!==m||c!==p||u!==g){let d=1-a,h=l*m+c*p+u*g+f*_,v=h>=0?1:-1,x=1-h*h;if(x>Number.EPSILON){let E=Math.sqrt(x),T=Math.atan2(E,h*v);d=Math.sin(d*T)/E,a=Math.sin(a*T)/E}let y=a*v;if(l=l*d+m*y,c=c*d+p*y,u=u*d+g*y,f=f*d+_*y,d===1-a){let E=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=E,c*=E,u*=E,f*=E}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],f=r[o],m=r[o+1],p=r[o+2],g=r[o+3];return t[e]=a*g+u*f+l*p-c*m,t[e+1]=l*g+u*m+c*f-a*p,t[e+2]=c*g+u*p+a*m-l*f,t[e+3]=u*g-a*f-l*m-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),f=a(r/2),m=l(n/2),p=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=m*u*f+c*p*g,this._y=c*p*f-m*u*g,this._z=c*u*g+m*p*f,this._w=c*u*f-m*p*g;break;case"YXZ":this._x=m*u*f+c*p*g,this._y=c*p*f-m*u*g,this._z=c*u*g-m*p*f,this._w=c*u*f+m*p*g;break;case"ZXY":this._x=m*u*f-c*p*g,this._y=c*p*f+m*u*g,this._z=c*u*g+m*p*f,this._w=c*u*f-m*p*g;break;case"ZYX":this._x=m*u*f-c*p*g,this._y=c*p*f+m*u*g,this._z=c*u*g-m*p*f,this._w=c*u*f+m*p*g;break;case"YZX":this._x=m*u*f+c*p*g,this._y=c*p*f+m*u*g,this._z=c*u*g-m*p*f,this._w=c*u*f-m*p*g;break;case"XZY":this._x=m*u*f-c*p*g,this._y=c*p*f-m*u*g,this._z=c*u*g+m*p*f,this._w=c*u*f+m*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],f=e[10],m=n+a+f;if(m>0){let p=.5/Math.sqrt(m+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(n>a&&n>f){let p=2*Math.sqrt(1+n-a-f);this._w=(u-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>f){let p=2*Math.sqrt(1+a-n-f);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+f-n-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Re(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-e;return this._w=p*o+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),f=Math.sin((1-e)*u)/c,m=Math.sin(e*u)/c;return this._w=o*f+this._w*m,this._x=n*f+this._x*m,this._y=s*f+this._y*m,this._z=r*f+this._z*m,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ut=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Lh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Lh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),u=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+l*c+o*f-a*u,this.y=n+l*u+a*c-r*f,this.z=s+l*f+r*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Re(this.x,t.x,e.x),this.y=Re(this.y,t.y,e.y),this.z=Re(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Re(this.x,t,e),this.y=Re(this.y,t,e),this.z=Re(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Wc.copy(this).projectOnVector(t),this.sub(Wc)}reflect(t){return this.sub(Wc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Wc=new ut,Lh=new Rn,Ee=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],f=n[7],m=n[2],p=n[5],g=n[8],_=s[0],d=s[3],h=s[6],v=s[1],x=s[4],y=s[7],E=s[2],T=s[5],P=s[8];return r[0]=o*_+a*v+l*E,r[3]=o*d+a*x+l*T,r[6]=o*h+a*y+l*P,r[1]=c*_+u*v+f*E,r[4]=c*d+u*x+f*T,r[7]=c*h+u*y+f*P,r[2]=m*_+p*v+g*E,r[5]=m*d+p*x+g*T,r[8]=m*h+p*y+g*P,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],f=u*o-a*c,m=a*l-u*r,p=c*r-o*l,g=e*f+n*m+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=f*_,t[1]=(s*c-u*n)*_,t[2]=(a*n-s*o)*_,t[3]=m*_,t[4]=(u*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=p*_,t[7]=(n*l-c*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Xc.makeScale(t,e)),this}rotate(t){return this.premultiply(Xc.makeRotation(-t)),this}translate(t,e){return this.premultiply(Xc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Xc=new Ee;function kl(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function ho(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Gu(){let i=ho("canvas");return i.style.display="block",i}var Uh={};function Tr(i){i in Uh||(Uh[i]=!0,console.warn(i))}function Wu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Nh=new Ee().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Fh=new Ee().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Rf(){let i={enabled:!0,workingColorSpace:As,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ue&&(s.r=Ai(s.r),s.g=Ai(s.g),s.b=Ai(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ue&&(s.r=Sr(s.r),s.g=Sr(s.g),s.b=Sr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Fi?co:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Tr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Tr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[As]:{primaries:t,whitePoint:n,transfer:co,toXYZ:Nh,fromXYZ:Fh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Mn},outputColorSpaceConfig:{drawingBufferColorSpace:Mn}},[Mn]:{primaries:t,whitePoint:n,transfer:Ue,toXYZ:Nh,fromXYZ:Fh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Mn}}}),i}var Ie=Rf();function Ai(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Sr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var hr,ha=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{hr===void 0&&(hr=ho("canvas")),hr.width=t.width,hr.height=t.height;let s=hr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=hr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ho("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ai(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ai(e[n]/255)*255):e[n]=Ai(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Pf=0,Ar=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Pf++}),this.uuid=Gs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(qc(s[o].image)):r.push(qc(s[o]))}else r=qc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function qc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ha.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var If=0,Yc=new ut,Pn=class i extends hi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ji,s=ji,r=gn,o=Wn,a=qn,l=Xn,c=i.DEFAULT_ANISOTROPY,u=Fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:If++}),this.uuid=Gs(),this.name="",this.source=new Ar(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new be(0,0),this.repeat=new be(1,1),this.center=new be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ee,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Yc).x}get height(){return this.source.getSize(Yc).y}get depth(){return this.source.getSize(Yc).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Cl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ri:t.x=t.x-Math.floor(t.x);break;case ji:t.x=t.x<0?0:1;break;case ca:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ri:t.y=t.y-Math.floor(t.y);break;case ji:t.y=t.y<0?0:1;break;case ca:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Pn.DEFAULT_IMAGE=null;Pn.DEFAULT_MAPPING=Cl;Pn.DEFAULT_ANISOTROPY=1;var He=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],u=l[4],f=l[8],m=l[1],p=l[5],g=l[9],_=l[2],d=l[6],h=l[10];if(Math.abs(u-m)<.01&&Math.abs(f-_)<.01&&Math.abs(g-d)<.01){if(Math.abs(u+m)<.1&&Math.abs(f+_)<.1&&Math.abs(g+d)<.1&&Math.abs(c+p+h-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let x=(c+1)/2,y=(p+1)/2,E=(h+1)/2,T=(u+m)/4,P=(f+_)/4,z=(g+d)/4;return x>y&&x>E?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=T/n,r=P/n):y>E?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=T/s,r=z/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=P/r,s=z/r),this.set(n,s,r,e),this}let v=Math.sqrt((d-g)*(d-g)+(f-_)*(f-_)+(m-u)*(m-u));return Math.abs(v)<.001&&(v=1),this.x=(d-g)/v,this.y=(f-_)/v,this.z=(m-u)/v,this.w=Math.acos((c+p+h-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Re(this.x,t.x,e.x),this.y=Re(this.y,t.y,e.y),this.z=Re(this.z,t.z,e.z),this.w=Re(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Re(this.x,t,e),this.y=Re(this.y,t,e),this.z=Re(this.z,t,e),this.w=Re(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ua=class extends hi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new He(0,0,t,e),this.scissorTest=!1,this.viewport=new He(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new Pn(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:gn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ar(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},jn=class extends ua{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},uo=class extends Pn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Cn,this.minFilter=Cn,this.wrapR=ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var da=class extends Pn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Cn,this.minFilter=Cn,this.wrapR=ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ri=class{constructor(t=new ut(1/0,1/0,1/0),e=new ut(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ti.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ti.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ti.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ti):ti.fromBufferAttribute(r,o),ti.applyMatrix4(t.matrixWorld),this.expandByPoint(ti);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ko.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ko.copy(n.boundingBox)),ko.applyMatrix4(t.matrixWorld),this.union(ko)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ti),ti.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(eo),Vo.subVectors(this.max,eo),ur.subVectors(t.a,eo),dr.subVectors(t.b,eo),fr.subVectors(t.c,eo),Xi.subVectors(dr,ur),qi.subVectors(fr,dr),bs.subVectors(ur,fr);let e=[0,-Xi.z,Xi.y,0,-qi.z,qi.y,0,-bs.z,bs.y,Xi.z,0,-Xi.x,qi.z,0,-qi.x,bs.z,0,-bs.x,-Xi.y,Xi.x,0,-qi.y,qi.x,0,-bs.y,bs.x,0];return!Zc(e,ur,dr,fr,Vo)||(e=[1,0,0,0,1,0,0,0,1],!Zc(e,ur,dr,fr,Vo))?!1:(Ho.crossVectors(Xi,qi),e=[Ho.x,Ho.y,Ho.z],Zc(e,ur,dr,fr,Vo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ti).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ti).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(bi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),bi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),bi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),bi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),bi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),bi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),bi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),bi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(bi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},bi=[new ut,new ut,new ut,new ut,new ut,new ut,new ut,new ut],ti=new ut,ko=new ri,ur=new ut,dr=new ut,fr=new ut,Xi=new ut,qi=new ut,bs=new ut,eo=new ut,Vo=new ut,Ho=new ut,Ms=new ut;function Zc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ms.fromArray(i,r);let a=s.x*Math.abs(Ms.x)+s.y*Math.abs(Ms.y)+s.z*Math.abs(Ms.z),l=t.dot(Ms),c=e.dot(Ms),u=n.dot(Ms);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var Df=new ri,no=new ut,Kc=new ut,ts=class{constructor(t=new ut,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Df.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;no.subVectors(t,this.center);let e=no.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(no,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Kc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(no.copy(t.center).add(Kc)),this.expandByPoint(no.copy(t.center).sub(Kc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Mi=new ut,Jc=new ut,Go=new ut,Yi=new ut,$c=new ut,Wo=new ut,jc=new ut,Cs=class{constructor(t=new ut,e=new ut(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Mi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Mi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Mi.copy(this.origin).addScaledVector(this.direction,e),Mi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Jc.copy(t).add(e).multiplyScalar(.5),Go.copy(e).sub(t).normalize(),Yi.copy(this.origin).sub(Jc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Go),a=Yi.dot(this.direction),l=-Yi.dot(Go),c=Yi.lengthSq(),u=Math.abs(1-o*o),f,m,p,g;if(u>0)if(f=o*l-a,m=o*a-l,g=r*u,f>=0)if(m>=-g)if(m<=g){let _=1/u;f*=_,m*=_,p=f*(f+o*m+2*a)+m*(o*f+m+2*l)+c}else m=r,f=Math.max(0,-(o*m+a)),p=-f*f+m*(m+2*l)+c;else m=-r,f=Math.max(0,-(o*m+a)),p=-f*f+m*(m+2*l)+c;else m<=-g?(f=Math.max(0,-(-o*r+a)),m=f>0?-r:Math.min(Math.max(-r,-l),r),p=-f*f+m*(m+2*l)+c):m<=g?(f=0,m=Math.min(Math.max(-r,-l),r),p=m*(m+2*l)+c):(f=Math.max(0,-(o*r+a)),m=f>0?r:Math.min(Math.max(-r,-l),r),p=-f*f+m*(m+2*l)+c);else m=o>0?-r:r,f=Math.max(0,-(o*m+a)),p=-f*f+m*(m+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Jc).addScaledVector(Go,m),p}intersectSphere(t,e){Mi.subVectors(t.center,this.origin);let n=Mi.dot(this.direction),s=Mi.dot(Mi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,m=this.origin;return c>=0?(n=(t.min.x-m.x)*c,s=(t.max.x-m.x)*c):(n=(t.max.x-m.x)*c,s=(t.min.x-m.x)*c),u>=0?(r=(t.min.y-m.y)*u,o=(t.max.y-m.y)*u):(r=(t.max.y-m.y)*u,o=(t.min.y-m.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-m.z)*f,l=(t.max.z-m.z)*f):(a=(t.max.z-m.z)*f,l=(t.min.z-m.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Mi)!==null}intersectTriangle(t,e,n,s,r){$c.subVectors(e,t),Wo.subVectors(n,t),jc.crossVectors($c,Wo);let o=this.direction.dot(jc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Yi.subVectors(this.origin,t);let l=a*this.direction.dot(Wo.crossVectors(Yi,Wo));if(l<0)return null;let c=a*this.direction.dot($c.cross(Yi));if(c<0||l+c>o)return null;let u=-a*Yi.dot(jc);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Le=class i{constructor(t,e,n,s,r,o,a,l,c,u,f,m,p,g,_,d){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,u,f,m,p,g,_,d)}set(t,e,n,s,r,o,a,l,c,u,f,m,p,g,_,d){let h=this.elements;return h[0]=t,h[4]=e,h[8]=n,h[12]=s,h[1]=r,h[5]=o,h[9]=a,h[13]=l,h[2]=c,h[6]=u,h[10]=f,h[14]=m,h[3]=p,h[7]=g,h[11]=_,h[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/pr.setFromMatrixColumn(t,0).length(),r=1/pr.setFromMatrixColumn(t,1).length(),o=1/pr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let m=o*u,p=o*f,g=a*u,_=a*f;e[0]=l*u,e[4]=-l*f,e[8]=c,e[1]=p+g*c,e[5]=m-_*c,e[9]=-a*l,e[2]=_-m*c,e[6]=g+p*c,e[10]=o*l}else if(t.order==="YXZ"){let m=l*u,p=l*f,g=c*u,_=c*f;e[0]=m+_*a,e[4]=g*a-p,e[8]=o*c,e[1]=o*f,e[5]=o*u,e[9]=-a,e[2]=p*a-g,e[6]=_+m*a,e[10]=o*l}else if(t.order==="ZXY"){let m=l*u,p=l*f,g=c*u,_=c*f;e[0]=m-_*a,e[4]=-o*f,e[8]=g+p*a,e[1]=p+g*a,e[5]=o*u,e[9]=_-m*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let m=o*u,p=o*f,g=a*u,_=a*f;e[0]=l*u,e[4]=g*c-p,e[8]=m*c+_,e[1]=l*f,e[5]=_*c+m,e[9]=p*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let m=o*l,p=o*c,g=a*l,_=a*c;e[0]=l*u,e[4]=_-m*f,e[8]=g*f+p,e[1]=f,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=p*f+g,e[10]=m-_*f}else if(t.order==="XZY"){let m=o*l,p=o*c,g=a*l,_=a*c;e[0]=l*u,e[4]=-f,e[8]=c*u,e[1]=m*f+_,e[5]=o*u,e[9]=p*f-g,e[2]=g*f-p,e[6]=a*u,e[10]=_*f+m}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Lf,t,Uf)}lookAt(t,e,n){let s=this.elements;return zn.subVectors(t,e),zn.lengthSq()===0&&(zn.z=1),zn.normalize(),Zi.crossVectors(n,zn),Zi.lengthSq()===0&&(Math.abs(n.z)===1?zn.x+=1e-4:zn.z+=1e-4,zn.normalize(),Zi.crossVectors(n,zn)),Zi.normalize(),Xo.crossVectors(zn,Zi),s[0]=Zi.x,s[4]=Xo.x,s[8]=zn.x,s[1]=Zi.y,s[5]=Xo.y,s[9]=zn.y,s[2]=Zi.z,s[6]=Xo.z,s[10]=zn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],f=n[5],m=n[9],p=n[13],g=n[2],_=n[6],d=n[10],h=n[14],v=n[3],x=n[7],y=n[11],E=n[15],T=s[0],P=s[4],z=s[8],w=s[12],S=s[1],L=s[5],K=s[9],B=s[13],A=s[2],D=s[6],U=s[10],Y=s[14],I=s[3],F=s[7],G=s[11],Z=s[15];return r[0]=o*T+a*S+l*A+c*I,r[4]=o*P+a*L+l*D+c*F,r[8]=o*z+a*K+l*U+c*G,r[12]=o*w+a*B+l*Y+c*Z,r[1]=u*T+f*S+m*A+p*I,r[5]=u*P+f*L+m*D+p*F,r[9]=u*z+f*K+m*U+p*G,r[13]=u*w+f*B+m*Y+p*Z,r[2]=g*T+_*S+d*A+h*I,r[6]=g*P+_*L+d*D+h*F,r[10]=g*z+_*K+d*U+h*G,r[14]=g*w+_*B+d*Y+h*Z,r[3]=v*T+x*S+y*A+E*I,r[7]=v*P+x*L+y*D+E*F,r[11]=v*z+x*K+y*U+E*G,r[15]=v*w+x*B+y*Y+E*Z,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],f=t[6],m=t[10],p=t[14],g=t[3],_=t[7],d=t[11],h=t[15];return g*(+r*l*f-s*c*f-r*a*m+n*c*m+s*a*p-n*l*p)+_*(+e*l*p-e*c*m+r*o*m-s*o*p+s*c*u-r*l*u)+d*(+e*c*f-e*a*p-r*o*f+n*o*p+r*a*u-n*c*u)+h*(-s*a*u-e*l*f+e*a*m+s*o*f-n*o*m+n*l*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],f=t[9],m=t[10],p=t[11],g=t[12],_=t[13],d=t[14],h=t[15],v=f*d*c-_*m*c+_*l*p-a*d*p-f*l*h+a*m*h,x=g*m*c-u*d*c-g*l*p+o*d*p+u*l*h-o*m*h,y=u*_*c-g*f*c+g*a*p-o*_*p-u*a*h+o*f*h,E=g*f*l-u*_*l-g*a*m+o*_*m+u*a*d-o*f*d,T=e*v+n*x+s*y+r*E;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/T;return t[0]=v*P,t[1]=(_*m*r-f*d*r-_*s*p+n*d*p+f*s*h-n*m*h)*P,t[2]=(a*d*r-_*l*r+_*s*c-n*d*c-a*s*h+n*l*h)*P,t[3]=(f*l*r-a*m*r-f*s*c+n*m*c+a*s*p-n*l*p)*P,t[4]=x*P,t[5]=(u*d*r-g*m*r+g*s*p-e*d*p-u*s*h+e*m*h)*P,t[6]=(g*l*r-o*d*r-g*s*c+e*d*c+o*s*h-e*l*h)*P,t[7]=(o*m*r-u*l*r+u*s*c-e*m*c-o*s*p+e*l*p)*P,t[8]=y*P,t[9]=(g*f*r-u*_*r-g*n*p+e*_*p+u*n*h-e*f*h)*P,t[10]=(o*_*r-g*a*r+g*n*c-e*_*c-o*n*h+e*a*h)*P,t[11]=(u*a*r-o*f*r-u*n*c+e*f*c+o*n*p-e*a*p)*P,t[12]=E*P,t[13]=(u*_*s-g*f*s+g*n*m-e*_*m-u*n*d+e*f*d)*P,t[14]=(g*a*s-o*_*s-g*n*l+e*_*l+o*n*d-e*a*d)*P,t[15]=(o*f*s-u*a*s+u*n*l-e*f*l-o*n*m+e*a*m)*P,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,u=o+o,f=a+a,m=r*c,p=r*u,g=r*f,_=o*u,d=o*f,h=a*f,v=l*c,x=l*u,y=l*f,E=n.x,T=n.y,P=n.z;return s[0]=(1-(_+h))*E,s[1]=(p+y)*E,s[2]=(g-x)*E,s[3]=0,s[4]=(p-y)*T,s[5]=(1-(m+h))*T,s[6]=(d+v)*T,s[7]=0,s[8]=(g+x)*P,s[9]=(d-v)*P,s[10]=(1-(m+_))*P,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=pr.set(s[0],s[1],s[2]).length(),o=pr.set(s[4],s[5],s[6]).length(),a=pr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],ei.copy(this);let c=1/r,u=1/o,f=1/a;return ei.elements[0]*=c,ei.elements[1]*=c,ei.elements[2]*=c,ei.elements[4]*=u,ei.elements[5]*=u,ei.elements[6]*=u,ei.elements[8]*=f,ei.elements[9]*=f,ei.elements[10]*=f,e.setFromRotationMatrix(ei),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=ii,l=!1){let c=this.elements,u=2*r/(e-t),f=2*r/(n-s),m=(e+t)/(e-t),p=(n+s)/(n-s),g,_;if(l)g=r/(o-r),_=o*r/(o-r);else if(a===ii)g=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===lo)g=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=m,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=ii,l=!1){let c=this.elements,u=2/(e-t),f=2/(n-s),m=-(e+t)/(e-t),p=-(n+s)/(n-s),g,_;if(l)g=1/(o-r),_=o/(o-r);else if(a===ii)g=-2/(o-r),_=-(o+r)/(o-r);else if(a===lo)g=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=m,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},pr=new ut,ei=new Le,Lf=new ut(0,0,0),Uf=new ut(1,1,1),Zi=new ut,Xo=new ut,zn=new ut,Oh=new Le,Bh=new Rn,Vn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],f=s[2],m=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Re(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(m,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Re(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Re(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Re(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(m,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Re(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Re(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(m,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Oh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Oh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Bh.setFromEuler(this),this.setFromQuaternion(Bh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Vn.DEFAULT_ORDER="XYZ";var fo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Nf=0,zh=new ut,mr=new Rn,Si=new Le,qo=new ut,io=new ut,Ff=new ut,Of=new Rn,kh=new ut(1,0,0),Vh=new ut(0,1,0),Hh=new ut(0,0,1),Gh={type:"added"},Bf={type:"removed"},gr={type:"childadded",child:null},Qc={type:"childremoved",child:null},un=class i extends hi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Nf++}),this.uuid=Gs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new ut,e=new Vn,n=new Rn,s=new ut(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Le},normalMatrix:{value:new Ee}}),this.matrix=new Le,this.matrixWorld=new Le,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new fo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return mr.setFromAxisAngle(t,e),this.quaternion.multiply(mr),this}rotateOnWorldAxis(t,e){return mr.setFromAxisAngle(t,e),this.quaternion.premultiply(mr),this}rotateX(t){return this.rotateOnAxis(kh,t)}rotateY(t){return this.rotateOnAxis(Vh,t)}rotateZ(t){return this.rotateOnAxis(Hh,t)}translateOnAxis(t,e){return zh.copy(t).applyQuaternion(this.quaternion),this.position.add(zh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(kh,t)}translateY(t){return this.translateOnAxis(Vh,t)}translateZ(t){return this.translateOnAxis(Hh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Si.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?qo.copy(t):qo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),io.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Si.lookAt(io,qo,this.up):Si.lookAt(qo,io,this.up),this.quaternion.setFromRotationMatrix(Si),s&&(Si.extractRotation(s.matrixWorld),mr.setFromRotationMatrix(Si),this.quaternion.premultiply(mr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Gh),gr.child=t,this.dispatchEvent(gr),gr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Bf),Qc.child=t,this.dispatchEvent(Qc),Qc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Si.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Si.multiply(t.parent.matrixWorld)),t.applyMatrix4(Si),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Gh),gr.child=t,this.dispatchEvent(gr),gr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(io,t,Ff),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(io,Of,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),f=o(t.shapes),m=o(t.skeletons),p=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),m.length>0&&(n.skeletons=m),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};un.DEFAULT_UP=new ut(0,1,0);un.DEFAULT_MATRIX_AUTO_UPDATE=!0;un.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ni=new ut,wi=new ut,tl=new ut,Ei=new ut,_r=new ut,xr=new ut,Wh=new ut,el=new ut,nl=new ut,il=new ut,sl=new He,rl=new He,ol=new He,$i=class i{constructor(t=new ut,e=new ut,n=new ut){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ni.subVectors(t,e),s.cross(ni);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ni.subVectors(s,e),wi.subVectors(n,e),tl.subVectors(t,e);let o=ni.dot(ni),a=ni.dot(wi),l=ni.dot(tl),c=wi.dot(wi),u=wi.dot(tl),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let m=1/f,p=(c*l-a*u)*m,g=(o*u-a*l)*m;return r.set(1-p-g,g,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ei)===null?!1:Ei.x>=0&&Ei.y>=0&&Ei.x+Ei.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Ei)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ei.x),l.addScaledVector(o,Ei.y),l.addScaledVector(a,Ei.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return sl.setScalar(0),rl.setScalar(0),ol.setScalar(0),sl.fromBufferAttribute(t,e),rl.fromBufferAttribute(t,n),ol.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(sl,r.x),o.addScaledVector(rl,r.y),o.addScaledVector(ol,r.z),o}static isFrontFacing(t,e,n,s){return ni.subVectors(n,e),wi.subVectors(t,e),ni.cross(wi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ni.subVectors(this.c,this.b),wi.subVectors(this.a,this.b),ni.cross(wi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;_r.subVectors(s,n),xr.subVectors(r,n),el.subVectors(t,n);let l=_r.dot(el),c=xr.dot(el);if(l<=0&&c<=0)return e.copy(n);nl.subVectors(t,s);let u=_r.dot(nl),f=xr.dot(nl);if(u>=0&&f<=u)return e.copy(s);let m=l*f-u*c;if(m<=0&&l>=0&&u<=0)return o=l/(l-u),e.copy(n).addScaledVector(_r,o);il.subVectors(t,r);let p=_r.dot(il),g=xr.dot(il);if(g>=0&&p<=g)return e.copy(r);let _=p*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(xr,a);let d=u*g-p*f;if(d<=0&&f-u>=0&&p-g>=0)return Wh.subVectors(r,s),a=(f-u)/(f-u+(p-g)),e.copy(s).addScaledVector(Wh,a);let h=1/(d+_+m);return o=_*h,a=m*h,e.copy(n).addScaledVector(_r,o).addScaledVector(xr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Xu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ki={h:0,s:0,l:0},Yo={h:0,s:0,l:0};function al(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ce=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Mn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ie.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Ie.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ie.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Ie.workingColorSpace){if(t=zl(t,1),e=Re(e,0,1),n=Re(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=al(o,r,t+1/3),this.g=al(o,r,t),this.b=al(o,r,t-1/3)}return Ie.colorSpaceToWorking(this,s),this}setStyle(t,e=Mn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Mn){let n=Xu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ai(t.r),this.g=Ai(t.g),this.b=Ai(t.b),this}copyLinearToSRGB(t){return this.r=Sr(t.r),this.g=Sr(t.g),this.b=Sr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Mn){return Ie.workingToColorSpace(mn.copy(this),t),Math.round(Re(mn.r*255,0,255))*65536+Math.round(Re(mn.g*255,0,255))*256+Math.round(Re(mn.b*255,0,255))}getHexString(t=Mn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ie.workingColorSpace){Ie.workingToColorSpace(mn.copy(this),e);let n=mn.r,s=mn.g,r=mn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=u<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=Ie.workingColorSpace){return Ie.workingToColorSpace(mn.copy(this),e),t.r=mn.r,t.g=mn.g,t.b=mn.b,t}getStyle(t=Mn){Ie.workingToColorSpace(mn.copy(this),t);let e=mn.r,n=mn.g,s=mn.b;return t!==Mn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ki),this.setHSL(Ki.h+t,Ki.s+e,Ki.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ki),t.getHSL(Yo);let n=oo(Ki.h,Yo.h,e),s=oo(Ki.s,Yo.s,e),r=oo(Ki.l,Yo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},mn=new Ce;Ce.NAMES=Xu;var zf=0,Pi=class extends hi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:zf++}),this.uuid=Gs(),this.name="",this.type="Material",this.blending=Ci,this.side=si,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=oa,this.blendDst=aa,this.blendEquation=Qi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ce(0,0,0),this.blendAlpha=0,this.depthFunc=Ts,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Es,this.stencilZFail=Es,this.stencilZPass=Es,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ci&&(n.blending=this.blending),this.side!==si&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==oa&&(n.blendSrc=this.blendSrc),this.blendDst!==aa&&(n.blendDst=this.blendDst),this.blendEquation!==Qi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ts&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==xl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Es&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Es&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Es&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},ui=class extends Pi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.combine=Al,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var je=new ut,Zo=new be,kf=0,Sn=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:kf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=yl,this.updateRanges=[],this.gpuType=oi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Zo.fromBufferAttribute(this,e),Zo.applyMatrix3(t),this.setXY(e,Zo.x,Zo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyMatrix3(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyMatrix4(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyNormalMatrix(t),this.setXYZ(e,je.x,je.y,je.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.transformDirection(t),this.setXYZ(e,je.x,je.y,je.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Mr(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=bn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Mr(e,this.array)),e}setX(t,e){return this.normalized&&(e=bn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Mr(e,this.array)),e}setY(t,e){return this.normalized&&(e=bn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Mr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=bn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Mr(e,this.array)),e}setW(t,e){return this.normalized&&(e=bn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=bn(e,this.array),n=bn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=bn(e,this.array),n=bn(n,this.array),s=bn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=bn(e,this.array),n=bn(n,this.array),s=bn(s,this.array),r=bn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==yl&&(t.usage=this.usage),t}};var Ii=class extends Sn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Rs=class extends Sn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Je=class extends Sn{constructor(t,e,n){super(new Float32Array(t),e,n)}},Vf=0,$n=new Le,cl=new un,yr=new ut,kn=new ri,so=new ri,an=new ut,Hn=class i extends hi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Vf++}),this.uuid=Gs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(kl(t)?Rs:Ii)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ee().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return $n.makeRotationFromQuaternion(t),this.applyMatrix4($n),this}rotateX(t){return $n.makeRotationX(t),this.applyMatrix4($n),this}rotateY(t){return $n.makeRotationY(t),this.applyMatrix4($n),this}rotateZ(t){return $n.makeRotationZ(t),this.applyMatrix4($n),this}translate(t,e,n){return $n.makeTranslation(t,e,n),this.applyMatrix4($n),this}scale(t,e,n){return $n.makeScale(t,e,n),this.applyMatrix4($n),this}lookAt(t){return cl.lookAt(t),cl.updateMatrix(),this.applyMatrix4(cl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(yr).negate(),this.translate(yr.x,yr.y,yr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Je(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ri);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ut(-1/0,-1/0,-1/0),new ut(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];kn.setFromBufferAttribute(r),this.morphTargetsRelative?(an.addVectors(this.boundingBox.min,kn.min),this.boundingBox.expandByPoint(an),an.addVectors(this.boundingBox.max,kn.max),this.boundingBox.expandByPoint(an)):(this.boundingBox.expandByPoint(kn.min),this.boundingBox.expandByPoint(kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ts);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ut,1/0);return}if(t){let n=this.boundingSphere.center;if(kn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];so.setFromBufferAttribute(a),this.morphTargetsRelative?(an.addVectors(kn.min,so.min),kn.expandByPoint(an),an.addVectors(kn.max,so.max),kn.expandByPoint(an)):(kn.expandByPoint(so.min),kn.expandByPoint(so.max))}kn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)an.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(an));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)an.fromBufferAttribute(a,c),l&&(yr.fromBufferAttribute(t,c),an.add(yr)),s=Math.max(s,n.distanceToSquared(an))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Sn(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let z=0;z<n.count;z++)a[z]=new ut,l[z]=new ut;let c=new ut,u=new ut,f=new ut,m=new be,p=new be,g=new be,_=new ut,d=new ut;function h(z,w,S){c.fromBufferAttribute(n,z),u.fromBufferAttribute(n,w),f.fromBufferAttribute(n,S),m.fromBufferAttribute(r,z),p.fromBufferAttribute(r,w),g.fromBufferAttribute(r,S),u.sub(c),f.sub(c),p.sub(m),g.sub(m);let L=1/(p.x*g.y-g.x*p.y);isFinite(L)&&(_.copy(u).multiplyScalar(g.y).addScaledVector(f,-p.y).multiplyScalar(L),d.copy(f).multiplyScalar(p.x).addScaledVector(u,-g.x).multiplyScalar(L),a[z].add(_),a[w].add(_),a[S].add(_),l[z].add(d),l[w].add(d),l[S].add(d))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let z=0,w=v.length;z<w;++z){let S=v[z],L=S.start,K=S.count;for(let B=L,A=L+K;B<A;B+=3)h(t.getX(B+0),t.getX(B+1),t.getX(B+2))}let x=new ut,y=new ut,E=new ut,T=new ut;function P(z){E.fromBufferAttribute(s,z),T.copy(E);let w=a[z];x.copy(w),x.sub(E.multiplyScalar(E.dot(w))).normalize(),y.crossVectors(T,w);let L=y.dot(l[z])<0?-1:1;o.setXYZW(z,x.x,x.y,x.z,L)}for(let z=0,w=v.length;z<w;++z){let S=v[z],L=S.start,K=S.count;for(let B=L,A=L+K;B<A;B+=3)P(t.getX(B+0)),P(t.getX(B+1)),P(t.getX(B+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Sn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let m=0,p=n.count;m<p;m++)n.setXYZ(m,0,0,0);let s=new ut,r=new ut,o=new ut,a=new ut,l=new ut,c=new ut,u=new ut,f=new ut;if(t)for(let m=0,p=t.count;m<p;m+=3){let g=t.getX(m+0),_=t.getX(m+1),d=t.getX(m+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,d),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,d),a.add(u),l.add(u),c.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(d,c.x,c.y,c.z)}else for(let m=0,p=e.count;m<p;m+=3)s.fromBufferAttribute(e,m+0),r.fromBufferAttribute(e,m+1),o.fromBufferAttribute(e,m+2),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),n.setXYZ(m+0,u.x,u.y,u.z),n.setXYZ(m+1,u.x,u.y,u.z),n.setXYZ(m+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)an.fromBufferAttribute(t,e),an.normalize(),t.setXYZ(e,an.x,an.y,an.z)}toNonIndexed(){function t(a,l){let c=a.array,u=a.itemSize,f=a.normalized,m=new c.constructor(l.length*u),p=0,g=0;for(let _=0,d=l.length;_<d;_++){a.isInterleavedBufferAttribute?p=l[_]*a.data.stride+a.offset:p=l[_]*u;for(let h=0;h<u;h++)m[g++]=c[p++]}return new Sn(m,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,f=c.length;u<f;u++){let m=c[u],p=t(m,n);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,m=c.length;f<m;f++){let p=c[f];u.push(p.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],f=r[c];for(let m=0,p=f.length;m<p;m++)u.push(f[m].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,u=o.length;c<u;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xh=new Le,Ss=new Cs,Ko=new ts,qh=new ut,Jo=new ut,$o=new ut,jo=new ut,ll=new ut,Qo=new ut,Yh=new ut,ta=new ut,Qe=class extends un{constructor(t=new Hn,e=new ui){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Qo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],f=r[l];u!==0&&(ll.fromBufferAttribute(f,t),o?Qo.addScaledVector(ll,u):Qo.addScaledVector(ll.sub(e),u))}e.add(Qo)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ko.copy(n.boundingSphere),Ko.applyMatrix4(r),Ss.copy(t.ray).recast(t.near),!(Ko.containsPoint(Ss.origin)===!1&&(Ss.intersectSphere(Ko,qh)===null||Ss.origin.distanceToSquared(qh)>(t.far-t.near)**2))&&(Xh.copy(r).invert(),Ss.copy(t.ray).applyMatrix4(Xh),!(n.boundingBox!==null&&Ss.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ss)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,m=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=m.length;g<_;g++){let d=m[g],h=o[d.materialIndex],v=Math.max(d.start,p.start),x=Math.min(a.count,Math.min(d.start+d.count,p.start+p.count));for(let y=v,E=x;y<E;y+=3){let T=a.getX(y),P=a.getX(y+1),z=a.getX(y+2);s=ea(this,h,t,n,c,u,f,T,P,z),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),_=Math.min(a.count,p.start+p.count);for(let d=g,h=_;d<h;d+=3){let v=a.getX(d),x=a.getX(d+1),y=a.getX(d+2);s=ea(this,o,t,n,c,u,f,v,x,y),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=m.length;g<_;g++){let d=m[g],h=o[d.materialIndex],v=Math.max(d.start,p.start),x=Math.min(l.count,Math.min(d.start+d.count,p.start+p.count));for(let y=v,E=x;y<E;y+=3){let T=y,P=y+1,z=y+2;s=ea(this,h,t,n,c,u,f,T,P,z),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let d=g,h=_;d<h;d+=3){let v=d,x=d+1,y=d+2;s=ea(this,o,t,n,c,u,f,v,x,y),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}}};function Hf(i,t,e,n,s,r,o,a){let l;if(t.side===en?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===si,a),l===null)return null;ta.copy(a),ta.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(ta);return c<e.near||c>e.far?null:{distance:c,point:ta.clone(),object:i}}function ea(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,Jo),i.getVertexPosition(l,$o),i.getVertexPosition(c,jo);let u=Hf(i,t,e,n,Jo,$o,jo,Yh);if(u){let f=new ut;$i.getBarycoord(Yh,Jo,$o,jo,f),s&&(u.uv=$i.getInterpolatedAttribute(s,a,l,c,f,new be)),r&&(u.uv1=$i.getInterpolatedAttribute(r,a,l,c,f,new be)),o&&(u.normal=$i.getInterpolatedAttribute(o,a,l,c,f,new ut),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let m={a,b:l,c,normal:new ut,materialIndex:0};$i.getNormal(Jo,$o,jo,m.normal),u.face=m,u.barycoord=f}return u}var es=class i extends Hn{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],f=[],m=0,p=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Je(c,3)),this.setAttribute("normal",new Je(u,3)),this.setAttribute("uv",new Je(f,2));function g(_,d,h,v,x,y,E,T,P,z,w){let S=y/P,L=E/z,K=y/2,B=E/2,A=T/2,D=P+1,U=z+1,Y=0,I=0,F=new ut;for(let G=0;G<U;G++){let Z=G*L-B;for(let et=0;et<D;et++){let pt=et*S-K;F[_]=pt*v,F[d]=Z*x,F[h]=A,c.push(F.x,F.y,F.z),F[_]=0,F[d]=0,F[h]=T>0?1:-1,u.push(F.x,F.y,F.z),f.push(et/P),f.push(1-G/z),Y+=1}}for(let G=0;G<z;G++)for(let Z=0;Z<P;Z++){let et=m+Z+D*G,pt=m+Z+D*(G+1),$=m+(Z+1)+D*(G+1),nt=m+(Z+1)+D*G;l.push(et,pt,nt),l.push(pt,$,nt),I+=6}a.addGroup(p,I,w),p+=I,m+=Y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Xs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function xn(i){let t={};for(let e=0;e<i.length;e++){let n=Xs(i[e]);for(let s in n)t[s]=n[s]}return t}function Gf(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Vl(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ie.workingColorSpace}var qu={clone:Xs,merge:xn},Wf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Xf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,wn=class extends Pi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Wf,this.fragmentShader=Xf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Xs(t.uniforms),this.uniformsGroups=Gf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},po=class extends un{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Le,this.projectionMatrix=new Le,this.projectionMatrixInverse=new Le,this.coordinateSystem=ii,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ji=new ut,Zh=new be,Kh=new be,cn=class extends po{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Er*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ro*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Er*2*Math.atan(Math.tan(ro*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ji.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ji.x,Ji.y).multiplyScalar(-t/Ji.z),Ji.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ji.x,Ji.y).multiplyScalar(-t/Ji.z)}getViewSize(t,e){return this.getViewBounds(t,Zh,Kh),e.subVectors(Kh,Zh)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ro*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},vr=-90,br=1,fa=class extends un{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new cn(vr,br,t,e);s.layers=this.layers,this.add(s);let r=new cn(vr,br,t,e);r.layers=this.layers,this.add(r);let o=new cn(vr,br,t,e);o.layers=this.layers,this.add(o);let a=new cn(vr,br,t,e);a.layers=this.layers,this.add(a);let l=new cn(vr,br,t,e);l.layers=this.layers,this.add(l);let c=new cn(vr,br,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===ii)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===lo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,f=t.getRenderTarget(),m=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(f,m,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},mo=class extends Pn{constructor(t=[],e=Vs,n,s,r,o,a,l,c,u){super(t,e,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},pa=class extends jn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new mo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new es(5,5,5),r=new wn({name:"CubemapFromEquirect",uniforms:Xs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:en,blending:Ui});r.uniforms.tEquirect.value=e;let o=new Qe(s,r),a=e.minFilter;return e.minFilter===Wn&&(e.minFilter=gn),new fa(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Ti=class extends un{constructor(){super(),this.isGroup=!0,this.type="Group"}},qf={type:"move"},Cr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ti,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ti,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ut,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ut),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ti,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ut,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ut),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let d=e.getJointPose(_,n),h=this._getHandJoint(c,_);d!==null&&(h.matrix.fromArray(d.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=d.radius),h.visible=d!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],m=u.position.distanceTo(f.position),p=.02,g=.005;c.inputState.pinching&&m>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&m<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(qf)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ti;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Ps=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ce(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Is=class extends un{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Vn,this.environmentIntensity=1,this.environmentRotation=new Vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Jh=new ut,$h=new He,jh=new He,Yf=new ut,Qh=new Le,na=new ut,hl=new ts,tu=new Le,ul=new Cs,Ds=class extends Qe{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=pl,this.bindMatrix=new Le,this.bindMatrixInverse=new Le,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new ri),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,na),this.boundingBox.expandByPoint(na)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ts),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,na),this.boundingSphere.expandByPoint(na)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),hl.copy(this.boundingSphere),hl.applyMatrix4(s),t.ray.intersectsSphere(hl)!==!1&&(tu.copy(s).invert(),ul.copy(t.ray).applyMatrix4(tu),!(this.boundingBox!==null&&ul.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,ul)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new He,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===pl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Du?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;$h.fromBufferAttribute(s.attributes.skinIndex,t),jh.fromBufferAttribute(s.attributes.skinWeight,t),Jh.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let o=jh.getComponent(r);if(o!==0){let a=$h.getComponent(r);Qh.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(Yf.copy(Jh).applyMatrix4(Qh),o)}}return e.applyMatrix4(this.bindMatrixInverse)}},ns=class extends un{constructor(){super(),this.isBone=!0,this.type="Bone"}},Di=class extends Pn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Cn,u=Cn,f,m){super(null,o,a,l,c,u,s,r,f,m),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},eu=new Le,Zf=new Le,Ls=class i{constructor(t=[],e=[]){this.uuid=Gs(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Le)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Le;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:Zf;eu.multiplyMatrices(a,e[r]),eu.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new Di(e,t,t,qn,oi);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new ns),this.bones.push(o),this.boneInverses.push(new Le().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=n[s];t.boneInverses.push(a.toArray())}return t}};var dl=new ut,Kf=new ut,Jf=new Ee,An=class{constructor(t=new ut(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=dl.subVectors(n,e).cross(Kf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(dl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Jf.getNormalMatrix(t),s=this.coplanarPoint(dl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ws=new ts,$f=new be(.5,.5),ia=new ut,Rr=class{constructor(t=new An,e=new An,n=new An,s=new An,r=new An,o=new An){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ii,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],f=r[5],m=r[6],p=r[7],g=r[8],_=r[9],d=r[10],h=r[11],v=r[12],x=r[13],y=r[14],E=r[15];if(s[0].setComponents(c-o,p-u,h-g,E-v).normalize(),s[1].setComponents(c+o,p+u,h+g,E+v).normalize(),s[2].setComponents(c+a,p+f,h+_,E+x).normalize(),s[3].setComponents(c-a,p-f,h-_,E-x).normalize(),n)s[4].setComponents(l,m,d,y).normalize(),s[5].setComponents(c-l,p-m,h-d,E-y).normalize();else if(s[4].setComponents(c-l,p-m,h-d,E-y).normalize(),e===ii)s[5].setComponents(c+l,p+m,h+d,E+y).normalize();else if(e===lo)s[5].setComponents(l,m,d,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ws.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ws.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ws)}intersectsSprite(t){ws.center.set(0,0,0);let e=$f.distanceTo(t.center);return ws.radius=.7071067811865476+e,ws.applyMatrix4(t.matrixWorld),this.intersectsSphere(ws)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ia.x=s.normal.x>0?t.max.x:t.min.x,ia.y=s.normal.y>0?t.max.y:t.min.y,ia.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ia)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Us=class extends Pn{constructor(t,e,n=fi,s,r,o,a=Cn,l=Cn,c,u=wr,f=1){if(u!==wr&&u!==Ur)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let m={width:t,height:e,depth:f};super(m,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ar(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},go=class extends Pn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var Li=class i extends Hn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,f=t/a,m=e/l,p=[],g=[],_=[],d=[];for(let h=0;h<u;h++){let v=h*m-o;for(let x=0;x<c;x++){let y=x*f-r;g.push(y,-v,0),_.push(0,0,1),d.push(x/a),d.push(1-h/l)}}for(let h=0;h<l;h++)for(let v=0;v<a;v++){let x=v+c*h,y=v+c*(h+1),E=v+1+c*(h+1),T=v+1+c*h;p.push(x,y,T),p.push(y,E,T)}this.setIndex(p),this.setAttribute("position",new Je(g,3)),this.setAttribute("normal",new Je(_,3)),this.setAttribute("uv",new Je(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Ns=class i extends Hn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],f=new ut,m=new ut,p=[],g=[],_=[],d=[];for(let h=0;h<=n;h++){let v=[],x=h/n,y=0;h===0&&o===0?y=.5/e:h===n&&l===Math.PI&&(y=-.5/e);for(let E=0;E<=e;E++){let T=E/e;f.x=-t*Math.cos(s+T*r)*Math.sin(o+x*a),f.y=t*Math.cos(o+x*a),f.z=t*Math.sin(s+T*r)*Math.sin(o+x*a),g.push(f.x,f.y,f.z),m.copy(f).normalize(),_.push(m.x,m.y,m.z),d.push(T+y,1-x),v.push(c++)}u.push(v)}for(let h=0;h<n;h++)for(let v=0;v<e;v++){let x=u[h][v+1],y=u[h][v],E=u[h+1][v],T=u[h+1][v+1];(h!==0||o>0)&&p.push(x,y,T),(h!==n-1||l<Math.PI)&&p.push(y,E,T)}this.setIndex(p),this.setAttribute("position",new Je(g,3)),this.setAttribute("normal",new Je(_,3)),this.setAttribute("uv",new Je(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Fs=class extends Pi{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Ce(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};var Os=class extends Pi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ce(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fl,this.normalScale=new be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var is=class extends Pi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Uu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ma=class extends Pi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function sa(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function jf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Bs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ga=class extends Bs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ml,endingEnd:ml}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case gl:r=t,a=2*e-n;break;case _l:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case gl:o=t,l=2*n-e;break;case _l:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this._offsetPrev,f=this._offsetNext,m=this._weightPrev,p=this._weightNext,g=(n-e)/(s-e),_=g*g,d=_*g,h=-m*d+2*m*_-m*g,v=(1+m)*d+(-1.5-2*m)*_+(-.5+m)*g+1,x=(-1-p)*d+(1.5+p)*_+.5*g,y=p*d-p*_;for(let E=0;E!==a;++E)r[E]=h*o[u+E]+v*o[c+E]+x*o[l+E]+y*o[f+E];return r}},_a=class extends Bs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=(n-e)/(s-e),f=1-u;for(let m=0;m!==a;++m)r[m]=o[c+m]*f+o[l+m]*u;return r}},xa=class extends Bs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Gn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=sa(e,this.TimeBufferType),this.values=sa(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:sa(t.times,Array),values:sa(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new xa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new _a(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ga(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case ao:e=this.InterpolantFactoryMethodDiscrete;break;case la:e=this.InterpolantFactoryMethodLinear;break;case ra:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ao;case this.InterpolantFactoryMethodLinear:return la;case this.InterpolantFactoryMethodSmooth:return ra}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&jf(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ra,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],u=t[a+1];if(c!==u&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*n,m=f-n,p=f+n;for(let g=0;g!==n;++g){let _=e[f+g];if(_!==e[m+g]||_!==e[p+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*n,m=o*n;for(let p=0;p!==n;++p)e[m+p]=e[f+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Gn.prototype.ValueTypeName="";Gn.prototype.TimeBufferType=Float32Array;Gn.prototype.ValueBufferType=Float32Array;Gn.prototype.DefaultInterpolation=la;var ss=class extends Gn{constructor(t,e,n){super(t,e,n)}};ss.prototype.ValueTypeName="bool";ss.prototype.ValueBufferType=Array;ss.prototype.DefaultInterpolation=ao;ss.prototype.InterpolantFactoryMethodLinear=void 0;ss.prototype.InterpolantFactoryMethodSmooth=void 0;var ya=class extends Gn{constructor(t,e,n,s){super(t,e,n,s)}};ya.prototype.ValueTypeName="color";var va=class extends Gn{constructor(t,e,n,s){super(t,e,n,s)}};va.prototype.ValueTypeName="number";var ba=class extends Bs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let u=c+a;c!==u;c+=4)Rn.slerpFlat(r,0,o,c-a,o,c,l);return r}},_o=class extends Gn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new ba(this.times,this.values,this.getValueSize(),t)}};_o.prototype.ValueTypeName="quaternion";_o.prototype.InterpolantFactoryMethodSmooth=void 0;var rs=class extends Gn{constructor(t,e,n){super(t,e,n)}};rs.prototype.ValueTypeName="string";rs.prototype.ValueBufferType=Array;rs.prototype.DefaultInterpolation=ao;rs.prototype.InterpolantFactoryMethodLinear=void 0;rs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ma=class extends Gn{constructor(t,e,n,s){super(t,e,n,s)}};Ma.prototype.ValueTypeName="vector";var Sa=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,m=c.length;f<m;f+=2){let p=c[f],g=c[f+1];if(p.global&&(p.lastIndex=0),p.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Yu=new Sa,wa=class{constructor(t){this.manager=t!==void 0?t:Yu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};wa.DEFAULT_MATERIAL_NAME="__DEFAULT";var xo=class extends un{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ce(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},zs=class extends xo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ce(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},fl=new Le,nu=new ut,iu=new ut,vl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new be(512,512),this.mapType=Xn,this.map=null,this.mapPass=null,this.matrix=new Le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Rr,this._frameExtents=new be(1,1),this._viewportCount=1,this._viewports=[new He(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;nu.setFromMatrixPosition(t.matrixWorld),e.position.copy(nu),iu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(iu),e.updateMatrixWorld(),fl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(fl,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(fl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var ks=class extends po{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},bl=class extends vl{constructor(){super(new ks(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},os=class extends xo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.target=new un,this.shadow=new bl}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Ea=class extends cn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Hl="\\[\\]\\.:\\/",Qf=new RegExp("["+Hl+"]","g"),Gl="[^"+Hl+"]",tp="[^"+Hl.replace("\\.","")+"]",ep=/((?:WC+[\/:])*)/.source.replace("WC",Gl),np=/(WCOD+)?/.source.replace("WCOD",tp),ip=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Gl),sp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Gl),rp=new RegExp("^"+ep+np+ip+sp+"$"),op=["material","materials","bones","map"],Ml=class{constructor(t,e,n){let s=n||Xe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Xe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Qf,"")}static parseTrackName(t){let e=rp.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);op.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Xe.Composite=Ml;Xe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Xe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Xe.prototype.GetterByBindingType=[Xe.prototype._getValue_direct,Xe.prototype._getValue_array,Xe.prototype._getValue_arrayElement,Xe.prototype._getValue_toArray];Xe.prototype.SetterByBindingTypeAndVersioning=[[Xe.prototype._setValue_direct,Xe.prototype._setValue_direct_setNeedsUpdate,Xe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Xe.prototype._setValue_array,Xe.prototype._setValue_array_setNeedsUpdate,Xe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Xe.prototype._setValue_arrayElement,Xe.prototype._setValue_arrayElement_setNeedsUpdate,Xe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Xe.prototype._setValue_fromArray,Xe.prototype._setValue_fromArray_setNeedsUpdate,Xe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var R_=new Float32Array(1);var Pr=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Re(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Re(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var yo=class extends hi{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){if(t===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function Wl(i,t,e,n){let s=ap(n);switch(e){case Ll:return i*t;case hs:return i*t/s.components*s.byteLength;case ka:return i*t/s.components*s.byteLength;case Nl:return i*t*2/s.components*s.byteLength;case Va:return i*t*2/s.components*s.byteLength;case Ul:return i*t*3/s.components*s.byteLength;case qn:return i*t*4/s.components*s.byteLength;case Ha:return i*t*4/s.components*s.byteLength;case So:case wo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Eo:case To:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Wa:case qa:return Math.max(i,16)*Math.max(t,8)/4;case Ga:case Xa:return Math.max(i,8)*Math.max(t,8)/2;case Ya:case Za:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ka:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ja:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case $a:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ja:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Qa:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case tc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ec:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case nc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ic:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case sc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case rc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case oc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ac:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case cc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case lc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case hc:case uc:case dc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case fc:case pc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case mc:case gc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ap(i){switch(i){case Xn:case Rl:return{byteLength:1,components:1};case Dr:case Pl:case ls:return{byteLength:2,components:1};case Ba:case za:return{byteLength:2,components:4};case fi:case Oa:case oi:return{byteLength:4,components:1};case Il:case Dl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function _d(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function lp(i){let t=new WeakMap;function e(a,l){let c=a.array,u=a.usage,f=c.byteLength,m=i.createBuffer();i.bindBuffer(l,m),i.bufferData(l,c,u),a.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:m,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){let u=l.array,f=l.updateRanges;if(i.bindBuffer(c,a),f.length===0)i.bufferSubData(c,0,u);else{f.sort((p,g)=>p.start-g.start);let m=0;for(let p=1;p<f.length;p++){let g=f[m],_=f[p];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++m,f[m]=_)}f.length=m+1;for(let p=0,g=f.length;p<g;p++){let _=f[p];i.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var hp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,up=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,dp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,fp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,pp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,mp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,gp=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,_p=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,xp=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,yp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,vp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,bp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Mp=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Sp=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,wp=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Ep=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Tp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ap=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Cp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Rp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Pp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ip=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Dp=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Lp=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Up=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Np=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Fp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Op=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Bp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,zp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,kp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Vp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Hp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Gp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Wp=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Xp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,qp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Yp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Zp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Kp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Jp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$p=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,jp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Qp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,t0=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,e0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,n0=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,i0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,s0=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,r0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,o0=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,a0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,c0=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,l0=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,h0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,u0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,d0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,f0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,p0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,m0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,g0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,x0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,y0=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,v0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,b0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,M0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,S0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,w0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,E0=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,T0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,A0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,C0=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,R0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,P0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,I0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,D0=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,L0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,U0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,N0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,F0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,O0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,B0=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,z0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,k0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,V0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,H0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,G0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,W0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,X0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,q0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Y0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Z0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,K0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,J0=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,$0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,j0=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Q0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,tm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,em=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,nm=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,im=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,sm=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,rm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,om=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,am=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,cm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,lm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,hm=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,um=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dm=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,gm=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,_m=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,xm=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,ym=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,vm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bm=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Mm=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Sm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,wm=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Em=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Tm=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Am=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Cm=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Rm=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Pm=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Im=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Dm=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Lm=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Um=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Nm=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Fm=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Om=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Bm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,zm=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,km=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Vm=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Hm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ae={alphahash_fragment:hp,alphahash_pars_fragment:up,alphamap_fragment:dp,alphamap_pars_fragment:fp,alphatest_fragment:pp,alphatest_pars_fragment:mp,aomap_fragment:gp,aomap_pars_fragment:_p,batching_pars_vertex:xp,batching_vertex:yp,begin_vertex:vp,beginnormal_vertex:bp,bsdfs:Mp,iridescence_fragment:Sp,bumpmap_pars_fragment:wp,clipping_planes_fragment:Ep,clipping_planes_pars_fragment:Tp,clipping_planes_pars_vertex:Ap,clipping_planes_vertex:Cp,color_fragment:Rp,color_pars_fragment:Pp,color_pars_vertex:Ip,color_vertex:Dp,common:Lp,cube_uv_reflection_fragment:Up,defaultnormal_vertex:Np,displacementmap_pars_vertex:Fp,displacementmap_vertex:Op,emissivemap_fragment:Bp,emissivemap_pars_fragment:zp,colorspace_fragment:kp,colorspace_pars_fragment:Vp,envmap_fragment:Hp,envmap_common_pars_fragment:Gp,envmap_pars_fragment:Wp,envmap_pars_vertex:Xp,envmap_physical_pars_fragment:n0,envmap_vertex:qp,fog_vertex:Yp,fog_pars_vertex:Zp,fog_fragment:Kp,fog_pars_fragment:Jp,gradientmap_pars_fragment:$p,lightmap_pars_fragment:jp,lights_lambert_fragment:Qp,lights_lambert_pars_fragment:t0,lights_pars_begin:e0,lights_toon_fragment:i0,lights_toon_pars_fragment:s0,lights_phong_fragment:r0,lights_phong_pars_fragment:o0,lights_physical_fragment:a0,lights_physical_pars_fragment:c0,lights_fragment_begin:l0,lights_fragment_maps:h0,lights_fragment_end:u0,logdepthbuf_fragment:d0,logdepthbuf_pars_fragment:f0,logdepthbuf_pars_vertex:p0,logdepthbuf_vertex:m0,map_fragment:g0,map_pars_fragment:_0,map_particle_fragment:x0,map_particle_pars_fragment:y0,metalnessmap_fragment:v0,metalnessmap_pars_fragment:b0,morphinstance_vertex:M0,morphcolor_vertex:S0,morphnormal_vertex:w0,morphtarget_pars_vertex:E0,morphtarget_vertex:T0,normal_fragment_begin:A0,normal_fragment_maps:C0,normal_pars_fragment:R0,normal_pars_vertex:P0,normal_vertex:I0,normalmap_pars_fragment:D0,clearcoat_normal_fragment_begin:L0,clearcoat_normal_fragment_maps:U0,clearcoat_pars_fragment:N0,iridescence_pars_fragment:F0,opaque_fragment:O0,packing:B0,premultiplied_alpha_fragment:z0,project_vertex:k0,dithering_fragment:V0,dithering_pars_fragment:H0,roughnessmap_fragment:G0,roughnessmap_pars_fragment:W0,shadowmap_pars_fragment:X0,shadowmap_pars_vertex:q0,shadowmap_vertex:Y0,shadowmask_pars_fragment:Z0,skinbase_vertex:K0,skinning_pars_vertex:J0,skinning_vertex:$0,skinnormal_vertex:j0,specularmap_fragment:Q0,specularmap_pars_fragment:tm,tonemapping_fragment:em,tonemapping_pars_fragment:nm,transmission_fragment:im,transmission_pars_fragment:sm,uv_pars_fragment:rm,uv_pars_vertex:om,uv_vertex:am,worldpos_vertex:cm,background_vert:lm,background_frag:hm,backgroundCube_vert:um,backgroundCube_frag:dm,cube_vert:fm,cube_frag:pm,depth_vert:mm,depth_frag:gm,distanceRGBA_vert:_m,distanceRGBA_frag:xm,equirect_vert:ym,equirect_frag:vm,linedashed_vert:bm,linedashed_frag:Mm,meshbasic_vert:Sm,meshbasic_frag:wm,meshlambert_vert:Em,meshlambert_frag:Tm,meshmatcap_vert:Am,meshmatcap_frag:Cm,meshnormal_vert:Rm,meshnormal_frag:Pm,meshphong_vert:Im,meshphong_frag:Dm,meshphysical_vert:Lm,meshphysical_frag:Um,meshtoon_vert:Nm,meshtoon_frag:Fm,points_vert:Om,points_frag:Bm,shadow_vert:zm,shadow_frag:km,sprite_vert:Vm,sprite_frag:Hm},$t={common:{diffuse:{value:new Ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ee},alphaMap:{value:null},alphaMapTransform:{value:new Ee},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ee}},envmap:{envMap:{value:null},envMapRotation:{value:new Ee},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ee}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ee}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ee},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ee},normalScale:{value:new be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ee},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ee}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ee}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ee}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ce(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ee},alphaTest:{value:0},uvTransform:{value:new Ee}},sprite:{diffuse:{value:new Ce(16777215)},opacity:{value:1},center:{value:new be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ee},alphaMap:{value:null},alphaMapTransform:{value:new Ee},alphaTest:{value:0}}},pi={basic:{uniforms:xn([$t.common,$t.specularmap,$t.envmap,$t.aomap,$t.lightmap,$t.fog]),vertexShader:Ae.meshbasic_vert,fragmentShader:Ae.meshbasic_frag},lambert:{uniforms:xn([$t.common,$t.specularmap,$t.envmap,$t.aomap,$t.lightmap,$t.emissivemap,$t.bumpmap,$t.normalmap,$t.displacementmap,$t.fog,$t.lights,{emissive:{value:new Ce(0)}}]),vertexShader:Ae.meshlambert_vert,fragmentShader:Ae.meshlambert_frag},phong:{uniforms:xn([$t.common,$t.specularmap,$t.envmap,$t.aomap,$t.lightmap,$t.emissivemap,$t.bumpmap,$t.normalmap,$t.displacementmap,$t.fog,$t.lights,{emissive:{value:new Ce(0)},specular:{value:new Ce(1118481)},shininess:{value:30}}]),vertexShader:Ae.meshphong_vert,fragmentShader:Ae.meshphong_frag},standard:{uniforms:xn([$t.common,$t.envmap,$t.aomap,$t.lightmap,$t.emissivemap,$t.bumpmap,$t.normalmap,$t.displacementmap,$t.roughnessmap,$t.metalnessmap,$t.fog,$t.lights,{emissive:{value:new Ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ae.meshphysical_vert,fragmentShader:Ae.meshphysical_frag},toon:{uniforms:xn([$t.common,$t.aomap,$t.lightmap,$t.emissivemap,$t.bumpmap,$t.normalmap,$t.displacementmap,$t.gradientmap,$t.fog,$t.lights,{emissive:{value:new Ce(0)}}]),vertexShader:Ae.meshtoon_vert,fragmentShader:Ae.meshtoon_frag},matcap:{uniforms:xn([$t.common,$t.bumpmap,$t.normalmap,$t.displacementmap,$t.fog,{matcap:{value:null}}]),vertexShader:Ae.meshmatcap_vert,fragmentShader:Ae.meshmatcap_frag},points:{uniforms:xn([$t.points,$t.fog]),vertexShader:Ae.points_vert,fragmentShader:Ae.points_frag},dashed:{uniforms:xn([$t.common,$t.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ae.linedashed_vert,fragmentShader:Ae.linedashed_frag},depth:{uniforms:xn([$t.common,$t.displacementmap]),vertexShader:Ae.depth_vert,fragmentShader:Ae.depth_frag},normal:{uniforms:xn([$t.common,$t.bumpmap,$t.normalmap,$t.displacementmap,{opacity:{value:1}}]),vertexShader:Ae.meshnormal_vert,fragmentShader:Ae.meshnormal_frag},sprite:{uniforms:xn([$t.sprite,$t.fog]),vertexShader:Ae.sprite_vert,fragmentShader:Ae.sprite_frag},background:{uniforms:{uvTransform:{value:new Ee},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ae.background_vert,fragmentShader:Ae.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ee}},vertexShader:Ae.backgroundCube_vert,fragmentShader:Ae.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ae.cube_vert,fragmentShader:Ae.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ae.equirect_vert,fragmentShader:Ae.equirect_frag},distanceRGBA:{uniforms:xn([$t.common,$t.displacementmap,{referencePosition:{value:new ut},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ae.distanceRGBA_vert,fragmentShader:Ae.distanceRGBA_frag},shadow:{uniforms:xn([$t.lights,$t.fog,{color:{value:new Ce(0)},opacity:{value:1}}]),vertexShader:Ae.shadow_vert,fragmentShader:Ae.shadow_frag}};pi.physical={uniforms:xn([pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ee},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ee},clearcoatNormalScale:{value:new be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ee},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ee},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ee},sheen:{value:0},sheenColor:{value:new Ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ee},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ee},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ee},transmissionSamplerSize:{value:new be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ee},attenuationDistance:{value:0},attenuationColor:{value:new Ce(0)},specularColor:{value:new Ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ee},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ee},anisotropyVector:{value:new be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ee}}]),vertexShader:Ae.meshphysical_vert,fragmentShader:Ae.meshphysical_frag};var _c={r:0,b:0,g:0},qs=new Vn,Gm=new Le;function Wm(i,t,e,n,s,r,o){let a=new Ce(0),l=r===!0?0:1,c,u,f=null,m=0,p=null;function g(x){let y=x.isScene===!0?x.background:null;return y&&y.isTexture&&(y=(x.backgroundBlurriness>0?e:t).get(y)),y}function _(x){let y=!1,E=g(x);E===null?h(a,l):E&&E.isColor&&(h(E,1),y=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function d(x,y){let E=g(y);E&&(E.isCubeTexture||E.mapping===bo)?(u===void 0&&(u=new Qe(new es(1,1,1),new wn({name:"BackgroundCubeMaterial",uniforms:Xs(pi.backgroundCube.uniforms),vertexShader:pi.backgroundCube.vertexShader,fragmentShader:pi.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(T,P,z){this.matrixWorld.copyPosition(z.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),qs.copy(y.backgroundRotation),qs.x*=-1,qs.y*=-1,qs.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(qs.y*=-1,qs.z*=-1),u.material.uniforms.envMap.value=E,u.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Gm.makeRotationFromEuler(qs)),u.material.toneMapped=Ie.getTransfer(E.colorSpace)!==Ue,(f!==E||m!==E.version||p!==i.toneMapping)&&(u.material.needsUpdate=!0,f=E,m=E.version,p=i.toneMapping),u.layers.enableAll(),x.unshift(u,u.geometry,u.material,0,0,null)):E&&E.isTexture&&(c===void 0&&(c=new Qe(new Li(2,2),new wn({name:"BackgroundMaterial",uniforms:Xs(pi.background.uniforms),vertexShader:pi.background.vertexShader,fragmentShader:pi.background.fragmentShader,side:si,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=E,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=Ie.getTransfer(E.colorSpace)!==Ue,E.matrixAutoUpdate===!0&&E.updateMatrix(),c.material.uniforms.uvTransform.value.copy(E.matrix),(f!==E||m!==E.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,f=E,m=E.version,p=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function h(x,y){x.getRGB(_c,Vl(i)),n.buffers.color.setClear(_c.r,_c.g,_c.b,y,o)}function v(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,y=1){a.set(x),l=y,h(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,h(a,l)},render:_,addToRenderList:d,dispose:v}}function Xm(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=m(null),r=s,o=!1;function a(S,L,K,B,A){let D=!1,U=f(B,K,L);r!==U&&(r=U,c(r.object)),D=p(S,B,K,A),D&&g(S,B,K,A),A!==null&&t.update(A,i.ELEMENT_ARRAY_BUFFER),(D||o)&&(o=!1,y(S,L,K,B),A!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(A).buffer))}function l(){return i.createVertexArray()}function c(S){return i.bindVertexArray(S)}function u(S){return i.deleteVertexArray(S)}function f(S,L,K){let B=K.wireframe===!0,A=n[S.id];A===void 0&&(A={},n[S.id]=A);let D=A[L.id];D===void 0&&(D={},A[L.id]=D);let U=D[B];return U===void 0&&(U=m(l()),D[B]=U),U}function m(S){let L=[],K=[],B=[];for(let A=0;A<e;A++)L[A]=0,K[A]=0,B[A]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:K,attributeDivisors:B,object:S,attributes:{},index:null}}function p(S,L,K,B){let A=r.attributes,D=L.attributes,U=0,Y=K.getAttributes();for(let I in Y)if(Y[I].location>=0){let G=A[I],Z=D[I];if(Z===void 0&&(I==="instanceMatrix"&&S.instanceMatrix&&(Z=S.instanceMatrix),I==="instanceColor"&&S.instanceColor&&(Z=S.instanceColor)),G===void 0||G.attribute!==Z||Z&&G.data!==Z.data)return!0;U++}return r.attributesNum!==U||r.index!==B}function g(S,L,K,B){let A={},D=L.attributes,U=0,Y=K.getAttributes();for(let I in Y)if(Y[I].location>=0){let G=D[I];G===void 0&&(I==="instanceMatrix"&&S.instanceMatrix&&(G=S.instanceMatrix),I==="instanceColor"&&S.instanceColor&&(G=S.instanceColor));let Z={};Z.attribute=G,G&&G.data&&(Z.data=G.data),A[I]=Z,U++}r.attributes=A,r.attributesNum=U,r.index=B}function _(){let S=r.newAttributes;for(let L=0,K=S.length;L<K;L++)S[L]=0}function d(S){h(S,0)}function h(S,L){let K=r.newAttributes,B=r.enabledAttributes,A=r.attributeDivisors;K[S]=1,B[S]===0&&(i.enableVertexAttribArray(S),B[S]=1),A[S]!==L&&(i.vertexAttribDivisor(S,L),A[S]=L)}function v(){let S=r.newAttributes,L=r.enabledAttributes;for(let K=0,B=L.length;K<B;K++)L[K]!==S[K]&&(i.disableVertexAttribArray(K),L[K]=0)}function x(S,L,K,B,A,D,U){U===!0?i.vertexAttribIPointer(S,L,K,A,D):i.vertexAttribPointer(S,L,K,B,A,D)}function y(S,L,K,B){_();let A=B.attributes,D=K.getAttributes(),U=L.defaultAttributeValues;for(let Y in D){let I=D[Y];if(I.location>=0){let F=A[Y];if(F===void 0&&(Y==="instanceMatrix"&&S.instanceMatrix&&(F=S.instanceMatrix),Y==="instanceColor"&&S.instanceColor&&(F=S.instanceColor)),F!==void 0){let G=F.normalized,Z=F.itemSize,et=t.get(F);if(et===void 0)continue;let pt=et.buffer,$=et.type,nt=et.bytesPerElement,R=$===i.INT||$===i.UNSIGNED_INT||F.gpuType===Oa;if(F.isInterleavedBufferAttribute){let k=F.data,J=k.stride,j=F.offset;if(k.isInstancedInterleavedBuffer){for(let tt=0;tt<I.locationSize;tt++)h(I.location+tt,k.meshPerAttribute);S.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let tt=0;tt<I.locationSize;tt++)d(I.location+tt);i.bindBuffer(i.ARRAY_BUFFER,pt);for(let tt=0;tt<I.locationSize;tt++)x(I.location+tt,Z/I.locationSize,$,G,J*nt,(j+Z/I.locationSize*tt)*nt,R)}else{if(F.isInstancedBufferAttribute){for(let k=0;k<I.locationSize;k++)h(I.location+k,F.meshPerAttribute);S.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=F.meshPerAttribute*F.count)}else for(let k=0;k<I.locationSize;k++)d(I.location+k);i.bindBuffer(i.ARRAY_BUFFER,pt);for(let k=0;k<I.locationSize;k++)x(I.location+k,Z/I.locationSize,$,G,Z*nt,Z/I.locationSize*k*nt,R)}}else if(U!==void 0){let G=U[Y];if(G!==void 0)switch(G.length){case 2:i.vertexAttrib2fv(I.location,G);break;case 3:i.vertexAttrib3fv(I.location,G);break;case 4:i.vertexAttrib4fv(I.location,G);break;default:i.vertexAttrib1fv(I.location,G)}}}}v()}function E(){z();for(let S in n){let L=n[S];for(let K in L){let B=L[K];for(let A in B)u(B[A].object),delete B[A];delete L[K]}delete n[S]}}function T(S){if(n[S.id]===void 0)return;let L=n[S.id];for(let K in L){let B=L[K];for(let A in B)u(B[A].object),delete B[A];delete L[K]}delete n[S.id]}function P(S){for(let L in n){let K=n[L];if(K[S.id]===void 0)continue;let B=K[S.id];for(let A in B)u(B[A].object),delete B[A];delete K[S.id]}}function z(){w(),o=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:z,resetDefaultState:w,dispose:E,releaseStatesOfGeometry:T,releaseStatesOfProgram:P,initAttributes:_,enableAttribute:d,disableUnusedAttributes:v}}function qm(i,t,e){let n;function s(c){n=c}function r(c,u){i.drawArrays(n,c,u),e.update(u,n,1)}function o(c,u,f){f!==0&&(i.drawArraysInstanced(n,c,u,f),e.update(u,n,f))}function a(c,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,f);let p=0;for(let g=0;g<f;g++)p+=u[g];e.update(p,n,1)}function l(c,u,f,m){if(f===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)o(c[g],u[g],m[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,u,0,m,0,f);let g=0;for(let _=0;_<f;_++)g+=u[_]*m[_];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Ym(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let P=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(P){return!(P!==qn&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(P){let z=P===ls&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(P!==Xn&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==oi&&!z)}function l(P){if(P==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=e.logarithmicDepthBuffer===!0,m=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),d=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),h=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=g>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:m,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:d,maxAttributes:h,maxVertexUniforms:v,maxVaryings:x,maxFragmentUniforms:y,vertexTextures:E,maxSamples:T}}function Zm(i){let t=this,e=null,n=0,s=!1,r=!1,o=new An,a=new Ee,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,m){let p=f.length!==0||m||n!==0||s;return s=m,n=f.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,m){e=u(f,m,0)},this.setState=function(f,m,p){let g=f.clippingPlanes,_=f.clipIntersection,d=f.clipShadows,h=i.get(f);if(!s||g===null||g.length===0||r&&!d)r?u(null):c();else{let v=r?0:n,x=v*4,y=h.clippingState||null;l.value=y,y=u(g,m,x,p);for(let E=0;E!==x;++E)y[E]=e[E];h.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(f,m,p,g){let _=f!==null?f.length:0,d=null;if(_!==0){if(d=l.value,g!==!0||d===null){let h=p+_*4,v=m.matrixWorldInverse;a.getNormalMatrix(v),(d===null||d.length<h)&&(d=new Float32Array(h));for(let x=0,y=p;x!==_;++x,y+=4)o.copy(f[x]).applyMatrix4(v,a),o.normal.toArray(d,y),d[y+3]=o.constant}l.value=d,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,d}}function Km(i){let t=new WeakMap;function e(o,a){return a===Ua?o.mapping=Vs:a===Na&&(o.mapping=Hs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ua||a===Na)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new pa(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Or=4,Zu=[.125,.215,.35,.446,.526,.582],Ks=20,Xl=new ks,Ku=new Ce,ql=null,Yl=0,Zl=0,Kl=!1,Zs=(1+Math.sqrt(5))/2,Fr=1/Zs,Ju=[new ut(-Zs,Fr,0),new ut(Zs,Fr,0),new ut(-Fr,0,Zs),new ut(Fr,0,Zs),new ut(0,Zs,-Fr),new ut(0,Zs,Fr),new ut(-1,1,-1),new ut(1,1,-1),new ut(-1,1,1),new ut(1,1,1)],Jm=new ut,vc=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Jm}=r;ql=this._renderer.getRenderTarget(),Yl=this._renderer.getActiveCubeFace(),Zl=this._renderer.getActiveMipmapLevel(),Kl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Qu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ju(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ql,Yl,Zl),this._renderer.xr.enabled=Kl,t.scissorTest=!1,xc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Vs||t.mapping===Hs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ql=this._renderer.getRenderTarget(),Yl=this._renderer.getActiveCubeFace(),Zl=this._renderer.getActiveMipmapLevel(),Kl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:gn,minFilter:gn,generateMipmaps:!1,type:ls,format:qn,colorSpace:As,depthBuffer:!1},s=$u(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=$u(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=$m(r)),this._blurMaterial=jm(r,t,e)}return s}_compileMaterial(t){let e=new Qe(this._lodPlanes[0],t);this._renderer.compile(e,Xl)}_sceneToCubeUV(t,e,n,s,r){let l=new cn(90,1,e,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,m=f.autoClear,p=f.toneMapping;f.getClearColor(Ku),f.toneMapping=Ni,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null));let _=new ui({name:"PMREM.Background",side:en,depthWrite:!1,depthTest:!1}),d=new Qe(new es,_),h=!1,v=t.background;v?v.isColor&&(_.color.copy(v),t.background=null,h=!0):(_.color.copy(Ku),h=!0);for(let x=0;x<6;x++){let y=x%3;y===0?(l.up.set(0,c[x],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[x],r.y,r.z)):y===1?(l.up.set(0,0,c[x]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[x],r.z)):(l.up.set(0,c[x],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[x]));let E=this._cubeSize;xc(s,y*E,x>2?E:0,E,E),f.setRenderTarget(s),h&&f.render(d,l),f.render(t,l)}d.geometry.dispose(),d.material.dispose(),f.toneMapping=p,f.autoClear=m,t.background=v}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Vs||t.mapping===Hs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Qu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ju());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Qe(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;xc(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Xl)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Ju[(s-r-1)%Ju.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,f=new Qe(this._lodPlanes[s],c),m=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Ks-1),_=r/g,d=isFinite(r)?1+Math.floor(u*_):Ks;d>Ks&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${d} samples when the maximum is set to ${Ks}`);let h=[],v=0;for(let P=0;P<Ks;++P){let z=P/_,w=Math.exp(-z*z/2);h.push(w),P===0?v+=w:P<d&&(v+=2*w)}for(let P=0;P<h.length;P++)h[P]=h[P]/v;m.envMap.value=t.texture,m.samples.value=d,m.weights.value=h,m.latitudinal.value=o==="latitudinal",a&&(m.poleAxis.value=a);let{_lodMax:x}=this;m.dTheta.value=g,m.mipInt.value=x-n;let y=this._sizeLods[s],E=3*y*(s>x-Or?s-x+Or:0),T=4*(this._cubeSize-y);xc(e,E,T,3*y,2*y),l.setRenderTarget(e),l.render(f,Xl)}};function $m(i){let t=[],e=[],n=[],s=i,r=i-Or+1+Zu.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-Or?l=Zu[o-i+Or-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),u=-c,f=1+c,m=[u,u,f,u,f,f,u,u,f,f,u,f],p=6,g=6,_=3,d=2,h=1,v=new Float32Array(_*g*p),x=new Float32Array(d*g*p),y=new Float32Array(h*g*p);for(let T=0;T<p;T++){let P=T%3*2/3-1,z=T>2?0:-1,w=[P,z,0,P+2/3,z,0,P+2/3,z+1,0,P,z,0,P+2/3,z+1,0,P,z+1,0];v.set(w,_*g*T),x.set(m,d*g*T);let S=[T,T,T,T,T,T];y.set(S,h*g*T)}let E=new Hn;E.setAttribute("position",new Sn(v,_)),E.setAttribute("uv",new Sn(x,d)),E.setAttribute("faceIndex",new Sn(y,h)),t.push(E),s>Or&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function $u(i,t,e){let n=new jn(i,t,e);return n.texture.mapping=bo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function xc(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function jm(i,t,e){let n=new Float32Array(Ks),s=new ut(0,1,0);return new wn({name:"SphericalGaussianBlur",defines:{n:Ks,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:rh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Ui,depthTest:!1,depthWrite:!1})}function ju(){return new wn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:rh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Ui,depthTest:!1,depthWrite:!1})}function Qu(){return new wn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:rh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ui,depthTest:!1,depthWrite:!1})}function rh(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Qm(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Ua||l===Na,u=l===Vs||l===Hs;if(c||u){let f=t.get(a),m=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==m)return e===null&&(e=new vc(i)),f=c?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{let p=a.image;return c&&p&&p.height>0||u&&p&&s(p)?(e===null&&(e=new vc(i)),f=c?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function tg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Tr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function eg(i,t,e,n){let s={},r=new WeakMap;function o(f){let m=f.target;m.index!==null&&t.remove(m.index);for(let g in m.attributes)t.remove(m.attributes[g]);m.removeEventListener("dispose",o),delete s[m.id];let p=r.get(m);p&&(t.remove(p),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function a(f,m){return s[m.id]===!0||(m.addEventListener("dispose",o),s[m.id]=!0,e.memory.geometries++),m}function l(f){let m=f.attributes;for(let p in m)t.update(m[p],i.ARRAY_BUFFER)}function c(f){let m=[],p=f.index,g=f.attributes.position,_=0;if(p!==null){let v=p.array;_=p.version;for(let x=0,y=v.length;x<y;x+=3){let E=v[x+0],T=v[x+1],P=v[x+2];m.push(E,T,T,P,P,E)}}else if(g!==void 0){let v=g.array;_=g.version;for(let x=0,y=v.length/3-1;x<y;x+=3){let E=x+0,T=x+1,P=x+2;m.push(E,T,T,P,P,E)}}else return;let d=new(kl(m)?Rs:Ii)(m,1);d.version=_;let h=r.get(f);h&&t.remove(h),r.set(f,d)}function u(f){let m=r.get(f);if(m){let p=f.index;p!==null&&m.version<p.version&&c(f)}else c(f);return r.get(f)}return{get:a,update:l,getWireframeAttribute:u}}function ng(i,t,e){let n;function s(m){n=m}let r,o;function a(m){r=m.type,o=m.bytesPerElement}function l(m,p){i.drawElements(n,p,r,m*o),e.update(p,n,1)}function c(m,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,m*o,g),e.update(p,n,g))}function u(m,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,m,0,g);let d=0;for(let h=0;h<g;h++)d+=p[h];e.update(d,n,1)}function f(m,p,g,_){if(g===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let h=0;h<m.length;h++)c(m[h]/o,p[h],_[h]);else{d.multiDrawElementsInstancedWEBGL(n,p,0,r,m,0,_,0,g);let h=0;for(let v=0;v<g;v++)h+=p[v]*_[v];e.update(h,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function ig(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function sg(i,t,e){let n=new WeakMap,s=new He;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,m=n.get(a);if(m===void 0||m.count!==f){let w=function(){P.dispose(),n.delete(a),a.removeEventListener("dispose",w)};m!==void 0&&m.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],h=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],x=0;p===!0&&(x=1),g===!0&&(x=2),_===!0&&(x=3);let y=a.attributes.position.count*x,E=1;y>t.maxTextureSize&&(E=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let T=new Float32Array(y*E*4*f),P=new uo(T,y,E,f);P.type=oi,P.needsUpdate=!0;let z=x*4;for(let S=0;S<f;S++){let L=d[S],K=h[S],B=v[S],A=y*E*4*S;for(let D=0;D<L.count;D++){let U=D*z;p===!0&&(s.fromBufferAttribute(L,D),T[A+U+0]=s.x,T[A+U+1]=s.y,T[A+U+2]=s.z,T[A+U+3]=0),g===!0&&(s.fromBufferAttribute(K,D),T[A+U+4]=s.x,T[A+U+5]=s.y,T[A+U+6]=s.z,T[A+U+7]=0),_===!0&&(s.fromBufferAttribute(B,D),T[A+U+8]=s.x,T[A+U+9]=s.y,T[A+U+10]=s.z,T[A+U+11]=B.itemSize===4?s.w:1)}}m={count:f,texture:P,size:new be(y,E)},n.set(a,m),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let _=0;_<c.length;_++)p+=c[_];let g=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",m.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",m.size)}return{update:r}}function rg(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,u=l.geometry,f=t.get(l,u);if(s.get(f)!==c&&(t.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let m=l.skeleton;s.get(m)!==c&&(m.update(),s.set(m,c))}return f}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var xd=new Pn,td=new Us(1,1),yd=new uo,vd=new da,bd=new mo,ed=[],nd=[],id=new Float32Array(16),sd=new Float32Array(9),rd=new Float32Array(4);function kr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=ed[s];if(r===void 0&&(r=new Float32Array(s),ed[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function nn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function sn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function bc(i,t){let e=nd[t];e===void 0&&(e=new Int32Array(t),nd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function og(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function ag(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;i.uniform2fv(this.addr,t),sn(e,t)}}function cg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(nn(e,t))return;i.uniform3fv(this.addr,t),sn(e,t)}}function lg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;i.uniform4fv(this.addr,t),sn(e,t)}}function hg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(nn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,n))return;rd.set(n),i.uniformMatrix2fv(this.addr,!1,rd),sn(e,n)}}function ug(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(nn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,n))return;sd.set(n),i.uniformMatrix3fv(this.addr,!1,sd),sn(e,n)}}function dg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(nn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,n))return;id.set(n),i.uniformMatrix4fv(this.addr,!1,id),sn(e,n)}}function fg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function pg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;i.uniform2iv(this.addr,t),sn(e,t)}}function mg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(nn(e,t))return;i.uniform3iv(this.addr,t),sn(e,t)}}function gg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;i.uniform4iv(this.addr,t),sn(e,t)}}function _g(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function xg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;i.uniform2uiv(this.addr,t),sn(e,t)}}function yg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(nn(e,t))return;i.uniform3uiv(this.addr,t),sn(e,t)}}function vg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;i.uniform4uiv(this.addr,t),sn(e,t)}}function bg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(td.compareFunction=Ol,r=td):r=xd,e.setTexture2D(t||r,s)}function Mg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||vd,s)}function Sg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||bd,s)}function wg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||yd,s)}function Eg(i){switch(i){case 5126:return og;case 35664:return ag;case 35665:return cg;case 35666:return lg;case 35674:return hg;case 35675:return ug;case 35676:return dg;case 5124:case 35670:return fg;case 35667:case 35671:return pg;case 35668:case 35672:return mg;case 35669:case 35673:return gg;case 5125:return _g;case 36294:return xg;case 36295:return yg;case 36296:return vg;case 35678:case 36198:case 36298:case 36306:case 35682:return bg;case 35679:case 36299:case 36307:return Mg;case 35680:case 36300:case 36308:case 36293:return Sg;case 36289:case 36303:case 36311:case 36292:return wg}}function Tg(i,t){i.uniform1fv(this.addr,t)}function Ag(i,t){let e=kr(t,this.size,2);i.uniform2fv(this.addr,e)}function Cg(i,t){let e=kr(t,this.size,3);i.uniform3fv(this.addr,e)}function Rg(i,t){let e=kr(t,this.size,4);i.uniform4fv(this.addr,e)}function Pg(i,t){let e=kr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Ig(i,t){let e=kr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Dg(i,t){let e=kr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Lg(i,t){i.uniform1iv(this.addr,t)}function Ug(i,t){i.uniform2iv(this.addr,t)}function Ng(i,t){i.uniform3iv(this.addr,t)}function Fg(i,t){i.uniform4iv(this.addr,t)}function Og(i,t){i.uniform1uiv(this.addr,t)}function Bg(i,t){i.uniform2uiv(this.addr,t)}function zg(i,t){i.uniform3uiv(this.addr,t)}function kg(i,t){i.uniform4uiv(this.addr,t)}function Vg(i,t,e){let n=this.cache,s=t.length,r=bc(e,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||xd,r[o])}function Hg(i,t,e){let n=this.cache,s=t.length,r=bc(e,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||vd,r[o])}function Gg(i,t,e){let n=this.cache,s=t.length,r=bc(e,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||bd,r[o])}function Wg(i,t,e){let n=this.cache,s=t.length,r=bc(e,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||yd,r[o])}function Xg(i){switch(i){case 5126:return Tg;case 35664:return Ag;case 35665:return Cg;case 35666:return Rg;case 35674:return Pg;case 35675:return Ig;case 35676:return Dg;case 5124:case 35670:return Lg;case 35667:case 35671:return Ug;case 35668:case 35672:return Ng;case 35669:case 35673:return Fg;case 5125:return Og;case 36294:return Bg;case 36295:return zg;case 36296:return kg;case 35678:case 36198:case 36298:case 36306:case 35682:return Vg;case 35679:case 36299:case 36307:return Hg;case 35680:case 36300:case 36308:case 36293:return Gg;case 36289:case 36303:case 36311:case 36292:return Wg}}var $l=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Eg(e.type)}},jl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Xg(e.type)}},Ql=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Jl=/(\w+)(\])?(\[|\.)?/g;function od(i,t){i.seq.push(t),i.map[t.id]=t}function qg(i,t,e){let n=i.name,s=n.length;for(Jl.lastIndex=0;;){let r=Jl.exec(n),o=Jl.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){od(e,c===void 0?new $l(a,i,t):new jl(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new Ql(a),od(e,f)),e=f}}}var Br=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);qg(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function ad(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Yg=37297,Zg=0;function Kg(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var cd=new Ee;function Jg(i){Ie._getMatrix(cd,Ie.workingColorSpace,i);let t=`mat3( ${cd.elements.map(e=>e.toFixed(4))} )`;switch(Ie.getTransfer(i)){case co:return[t,"LinearTransferOETF"];case Ue:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function ld(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Kg(i.getShaderSource(t),a)}else return r}function $g(i,t){let e=Jg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function jg(i,t){let e;switch(t){case Tu:e="Linear";break;case Au:e="Reinhard";break;case Cu:e="Cineon";break;case La:e="ACESFilmic";break;case Pu:e="AgX";break;case Iu:e="Neutral";break;case Ru:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var yc=new ut;function Qg(){Ie.getLuminanceCoefficients(yc);let i=yc.x.toFixed(4),t=yc.y.toFixed(4),e=yc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function t1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ao).join(`
`)}function e1(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function n1(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Ao(i){return i!==""}function hd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ud(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var i1=/^[ \t]*#include +<([\w\d./]+)>/gm;function th(i){return i.replace(i1,r1)}var s1=new Map;function r1(i,t){let e=Ae[t];if(e===void 0){let n=s1.get(t);if(n!==void 0)e=Ae[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return th(e)}var o1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function dd(i){return i.replace(o1,a1)}function a1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function fd(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function c1(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===wl?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Ir?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===di&&(t="SHADOWMAP_TYPE_VSM"),t}function l1(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Vs:case Hs:t="ENVMAP_TYPE_CUBE";break;case bo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function h1(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Hs:t="ENVMAP_MODE_REFRACTION";break}return t}function u1(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Al:t="ENVMAP_BLENDING_MULTIPLY";break;case wu:t="ENVMAP_BLENDING_MIX";break;case Eu:t="ENVMAP_BLENDING_ADD";break}return t}function d1(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function f1(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=c1(e),c=l1(e),u=h1(e),f=u1(e),m=d1(e),p=t1(e),g=e1(r),_=s.createProgram(),d,h,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ao).join(`
`),d.length>0&&(d+=`
`),h=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ao).join(`
`),h.length>0&&(h+=`
`)):(d=[fd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ao).join(`
`),h=[fd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",m?"#define CUBEUV_TEXEL_WIDTH "+m.texelWidth:"",m?"#define CUBEUV_TEXEL_HEIGHT "+m.texelHeight:"",m?"#define CUBEUV_MAX_MIP "+m.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ni?"#define TONE_MAPPING":"",e.toneMapping!==Ni?Ae.tonemapping_pars_fragment:"",e.toneMapping!==Ni?jg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ae.colorspace_pars_fragment,$g("linearToOutputTexel",e.outputColorSpace),Qg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ao).join(`
`)),o=th(o),o=hd(o,e),o=ud(o,e),a=th(a),a=hd(a,e),a=ud(a,e),o=dd(o),a=dd(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,d=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,h=["#define varying in",e.glslVersion===Bl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Bl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);let x=v+d+o,y=v+h+a,E=ad(s,s.VERTEX_SHADER,x),T=ad(s,s.FRAGMENT_SHADER,y);s.attachShader(_,E),s.attachShader(_,T),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function P(L){if(i.debug.checkShaderErrors){let K=s.getProgramInfoLog(_)||"",B=s.getShaderInfoLog(E)||"",A=s.getShaderInfoLog(T)||"",D=K.trim(),U=B.trim(),Y=A.trim(),I=!0,F=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(I=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,E,T);else{let G=ld(s,E,"vertex"),Z=ld(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+D+`
`+G+`
`+Z)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(U===""||Y==="")&&(F=!1);F&&(L.diagnostics={runnable:I,programLog:D,vertexShader:{log:U,prefix:d},fragmentShader:{log:Y,prefix:h}})}s.deleteShader(E),s.deleteShader(T),z=new Br(s,_),w=n1(s,_)}let z;this.getUniforms=function(){return z===void 0&&P(this),z};let w;this.getAttributes=function(){return w===void 0&&P(this),w};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(_,Yg)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Zg++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=E,this.fragmentShader=T,this}var p1=0,eh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new nh(t),e.set(t,n)),n}},nh=class{constructor(t){this.id=p1++,this.code=t,this.usedTimes=0}};function m1(i,t,e,n,s,r,o){let a=new fo,l=new eh,c=new Set,u=[],f=s.logarithmicDepthBuffer,m=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(w){return c.add(w),w===0?"uv":`uv${w}`}function d(w,S,L,K,B){let A=K.fog,D=B.geometry,U=w.isMeshStandardMaterial?K.environment:null,Y=(w.isMeshStandardMaterial?e:t).get(w.envMap||U),I=Y&&Y.mapping===bo?Y.image.height:null,F=g[w.type];w.precision!==null&&(p=s.getMaxPrecision(w.precision),p!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",p,"instead."));let G=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,Z=G!==void 0?G.length:0,et=0;D.morphAttributes.position!==void 0&&(et=1),D.morphAttributes.normal!==void 0&&(et=2),D.morphAttributes.color!==void 0&&(et=3);let pt,$,nt,R;if(F){let V=pi[F];pt=V.vertexShader,$=V.fragmentShader}else pt=w.vertexShader,$=w.fragmentShader,l.update(w),nt=l.getVertexShaderID(w),R=l.getFragmentShaderID(w);let k=i.getRenderTarget(),J=i.state.buffers.depth.getReversed(),j=B.isInstancedMesh===!0,tt=B.isBatchedMesh===!0,lt=!!w.map,mt=!!w.matcap,C=!!Y,bt=!!w.aoMap,xt=!!w.lightMap,At=!!w.bumpMap,Lt=!!w.normalMap,he=!!w.displacementMap,It=!!w.emissiveMap,Jt=!!w.metalnessMap,Me=!!w.roughnessMap,_e=w.anisotropy>0,N=w.clearcoat>0,M=w.dispersion>0,at=w.iridescence>0,yt=w.sheen>0,St=w.transmission>0,gt=_e&&!!w.anisotropyMap,Zt=N&&!!w.clearcoatMap,Ut=N&&!!w.clearcoatNormalMap,ee=N&&!!w.clearcoatRoughnessMap,jt=at&&!!w.iridescenceMap,Dt=at&&!!w.iridescenceThicknessMap,kt=yt&&!!w.sheenColorMap,re=yt&&!!w.sheenRoughnessMap,te=!!w.specularMap,Ot=!!w.specularColorMap,ce=!!w.specularIntensityMap,X=St&&!!w.transmissionMap,Nt=St&&!!w.thicknessMap,Vt=!!w.gradientMap,Kt=!!w.alphaMap,Ft=w.alphaTest>0,wt=!!w.alphaHash,Qt=!!w.extensions,pe=Ni;w.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(pe=i.toneMapping);let q={shaderID:F,shaderType:w.type,shaderName:w.name,vertexShader:pt,fragmentShader:$,defines:w.defines,customVertexShaderID:nt,customFragmentShaderID:R,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:p,batching:tt,batchingColor:tt&&B._colorsTexture!==null,instancing:j,instancingColor:j&&B.instanceColor!==null,instancingMorph:j&&B.morphTexture!==null,supportsVertexTextures:m,outputColorSpace:k===null?i.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:As,alphaToCoverage:!!w.alphaToCoverage,map:lt,matcap:mt,envMap:C,envMapMode:C&&Y.mapping,envMapCubeUVHeight:I,aoMap:bt,lightMap:xt,bumpMap:At,normalMap:Lt,displacementMap:m&&he,emissiveMap:It,normalMapObjectSpace:Lt&&w.normalMapType===Nu,normalMapTangentSpace:Lt&&w.normalMapType===Fl,metalnessMap:Jt,roughnessMap:Me,anisotropy:_e,anisotropyMap:gt,clearcoat:N,clearcoatMap:Zt,clearcoatNormalMap:Ut,clearcoatRoughnessMap:ee,dispersion:M,iridescence:at,iridescenceMap:jt,iridescenceThicknessMap:Dt,sheen:yt,sheenColorMap:kt,sheenRoughnessMap:re,specularMap:te,specularColorMap:Ot,specularIntensityMap:ce,transmission:St,transmissionMap:X,thicknessMap:Nt,gradientMap:Vt,opaque:w.transparent===!1&&w.blending===Ci&&w.alphaToCoverage===!1,alphaMap:Kt,alphaTest:Ft,alphaHash:wt,combine:w.combine,mapUv:lt&&_(w.map.channel),aoMapUv:bt&&_(w.aoMap.channel),lightMapUv:xt&&_(w.lightMap.channel),bumpMapUv:At&&_(w.bumpMap.channel),normalMapUv:Lt&&_(w.normalMap.channel),displacementMapUv:he&&_(w.displacementMap.channel),emissiveMapUv:It&&_(w.emissiveMap.channel),metalnessMapUv:Jt&&_(w.metalnessMap.channel),roughnessMapUv:Me&&_(w.roughnessMap.channel),anisotropyMapUv:gt&&_(w.anisotropyMap.channel),clearcoatMapUv:Zt&&_(w.clearcoatMap.channel),clearcoatNormalMapUv:Ut&&_(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ee&&_(w.clearcoatRoughnessMap.channel),iridescenceMapUv:jt&&_(w.iridescenceMap.channel),iridescenceThicknessMapUv:Dt&&_(w.iridescenceThicknessMap.channel),sheenColorMapUv:kt&&_(w.sheenColorMap.channel),sheenRoughnessMapUv:re&&_(w.sheenRoughnessMap.channel),specularMapUv:te&&_(w.specularMap.channel),specularColorMapUv:Ot&&_(w.specularColorMap.channel),specularIntensityMapUv:ce&&_(w.specularIntensityMap.channel),transmissionMapUv:X&&_(w.transmissionMap.channel),thicknessMapUv:Nt&&_(w.thicknessMap.channel),alphaMapUv:Kt&&_(w.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(Lt||_e),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!D.attributes.uv&&(lt||Kt),fog:!!A,useFog:w.fog===!0,fogExp2:!!A&&A.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:J,skinning:B.isSkinnedMesh===!0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:et,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:pe,decodeVideoTexture:lt&&w.map.isVideoTexture===!0&&Ie.getTransfer(w.map.colorSpace)===Ue,decodeVideoTextureEmissive:It&&w.emissiveMap.isVideoTexture===!0&&Ie.getTransfer(w.emissiveMap.colorSpace)===Ue,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===_n,flipSided:w.side===en,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Qt&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qt&&w.extensions.multiDraw===!0||tt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return q.vertexUv1s=c.has(1),q.vertexUv2s=c.has(2),q.vertexUv3s=c.has(3),c.clear(),q}function h(w){let S=[];if(w.shaderID?S.push(w.shaderID):(S.push(w.customVertexShaderID),S.push(w.customFragmentShaderID)),w.defines!==void 0)for(let L in w.defines)S.push(L),S.push(w.defines[L]);return w.isRawShaderMaterial===!1&&(v(S,w),x(S,w),S.push(i.outputColorSpace)),S.push(w.customProgramCacheKey),S.join()}function v(w,S){w.push(S.precision),w.push(S.outputColorSpace),w.push(S.envMapMode),w.push(S.envMapCubeUVHeight),w.push(S.mapUv),w.push(S.alphaMapUv),w.push(S.lightMapUv),w.push(S.aoMapUv),w.push(S.bumpMapUv),w.push(S.normalMapUv),w.push(S.displacementMapUv),w.push(S.emissiveMapUv),w.push(S.metalnessMapUv),w.push(S.roughnessMapUv),w.push(S.anisotropyMapUv),w.push(S.clearcoatMapUv),w.push(S.clearcoatNormalMapUv),w.push(S.clearcoatRoughnessMapUv),w.push(S.iridescenceMapUv),w.push(S.iridescenceThicknessMapUv),w.push(S.sheenColorMapUv),w.push(S.sheenRoughnessMapUv),w.push(S.specularMapUv),w.push(S.specularColorMapUv),w.push(S.specularIntensityMapUv),w.push(S.transmissionMapUv),w.push(S.thicknessMapUv),w.push(S.combine),w.push(S.fogExp2),w.push(S.sizeAttenuation),w.push(S.morphTargetsCount),w.push(S.morphAttributeCount),w.push(S.numDirLights),w.push(S.numPointLights),w.push(S.numSpotLights),w.push(S.numSpotLightMaps),w.push(S.numHemiLights),w.push(S.numRectAreaLights),w.push(S.numDirLightShadows),w.push(S.numPointLightShadows),w.push(S.numSpotLightShadows),w.push(S.numSpotLightShadowsWithMaps),w.push(S.numLightProbes),w.push(S.shadowMapType),w.push(S.toneMapping),w.push(S.numClippingPlanes),w.push(S.numClipIntersection),w.push(S.depthPacking)}function x(w,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),w.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),w.push(a.mask)}function y(w){let S=g[w.type],L;if(S){let K=pi[S];L=qu.clone(K.uniforms)}else L=w.uniforms;return L}function E(w,S){let L;for(let K=0,B=u.length;K<B;K++){let A=u[K];if(A.cacheKey===S){L=A,++L.usedTimes;break}}return L===void 0&&(L=new f1(i,S,w,r),u.push(L)),L}function T(w){if(--w.usedTimes===0){let S=u.indexOf(w);u[S]=u[u.length-1],u.pop(),w.destroy()}}function P(w){l.remove(w)}function z(){l.dispose()}return{getParameters:d,getProgramCacheKey:h,getUniforms:y,acquireProgram:E,releaseProgram:T,releaseShaderCache:P,programs:u,dispose:z}}function g1(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function _1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function pd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function md(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f,m,p,g,_,d){let h=i[t];return h===void 0?(h={id:f.id,object:f,geometry:m,material:p,groupOrder:g,renderOrder:f.renderOrder,z:_,group:d},i[t]=h):(h.id=f.id,h.object=f,h.geometry=m,h.material=p,h.groupOrder=g,h.renderOrder=f.renderOrder,h.z=_,h.group=d),t++,h}function a(f,m,p,g,_,d){let h=o(f,m,p,g,_,d);p.transmission>0?n.push(h):p.transparent===!0?s.push(h):e.push(h)}function l(f,m,p,g,_,d){let h=o(f,m,p,g,_,d);p.transmission>0?n.unshift(h):p.transparent===!0?s.unshift(h):e.unshift(h)}function c(f,m){e.length>1&&e.sort(f||_1),n.length>1&&n.sort(m||pd),s.length>1&&s.sort(m||pd)}function u(){for(let f=t,m=i.length;f<m;f++){let p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:u,sort:c}}function x1(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new md,i.set(n,[o])):s>=r.length?(o=new md,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function y1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new ut,color:new Ce};break;case"SpotLight":e={position:new ut,direction:new ut,color:new Ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new ut,color:new Ce,distance:0,decay:0};break;case"HemisphereLight":e={direction:new ut,skyColor:new Ce,groundColor:new Ce};break;case"RectAreaLight":e={color:new Ce,position:new ut,halfWidth:new ut,halfHeight:new ut};break}return i[t.id]=e,e}}}function v1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var b1=0;function M1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function S1(i){let t=new y1,e=v1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new ut);let s=new ut,r=new Le,o=new Le;function a(c){let u=0,f=0,m=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let p=0,g=0,_=0,d=0,h=0,v=0,x=0,y=0,E=0,T=0,P=0;c.sort(M1);for(let w=0,S=c.length;w<S;w++){let L=c[w],K=L.color,B=L.intensity,A=L.distance,D=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)u+=K.r*B,f+=K.g*B,m+=K.b*B;else if(L.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(L.sh.coefficients[U],B);P++}else if(L.isDirectionalLight){let U=t.get(L);if(U.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let Y=L.shadow,I=e.get(L);I.shadowIntensity=Y.intensity,I.shadowBias=Y.bias,I.shadowNormalBias=Y.normalBias,I.shadowRadius=Y.radius,I.shadowMapSize=Y.mapSize,n.directionalShadow[p]=I,n.directionalShadowMap[p]=D,n.directionalShadowMatrix[p]=L.shadow.matrix,v++}n.directional[p]=U,p++}else if(L.isSpotLight){let U=t.get(L);U.position.setFromMatrixPosition(L.matrixWorld),U.color.copy(K).multiplyScalar(B),U.distance=A,U.coneCos=Math.cos(L.angle),U.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),U.decay=L.decay,n.spot[_]=U;let Y=L.shadow;if(L.map&&(n.spotLightMap[E]=L.map,E++,Y.updateMatrices(L),L.castShadow&&T++),n.spotLightMatrix[_]=Y.matrix,L.castShadow){let I=e.get(L);I.shadowIntensity=Y.intensity,I.shadowBias=Y.bias,I.shadowNormalBias=Y.normalBias,I.shadowRadius=Y.radius,I.shadowMapSize=Y.mapSize,n.spotShadow[_]=I,n.spotShadowMap[_]=D,y++}_++}else if(L.isRectAreaLight){let U=t.get(L);U.color.copy(K).multiplyScalar(B),U.halfWidth.set(L.width*.5,0,0),U.halfHeight.set(0,L.height*.5,0),n.rectArea[d]=U,d++}else if(L.isPointLight){let U=t.get(L);if(U.color.copy(L.color).multiplyScalar(L.intensity),U.distance=L.distance,U.decay=L.decay,L.castShadow){let Y=L.shadow,I=e.get(L);I.shadowIntensity=Y.intensity,I.shadowBias=Y.bias,I.shadowNormalBias=Y.normalBias,I.shadowRadius=Y.radius,I.shadowMapSize=Y.mapSize,I.shadowCameraNear=Y.camera.near,I.shadowCameraFar=Y.camera.far,n.pointShadow[g]=I,n.pointShadowMap[g]=D,n.pointShadowMatrix[g]=L.shadow.matrix,x++}n.point[g]=U,g++}else if(L.isHemisphereLight){let U=t.get(L);U.skyColor.copy(L.color).multiplyScalar(B),U.groundColor.copy(L.groundColor).multiplyScalar(B),n.hemi[h]=U,h++}}d>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=$t.LTC_FLOAT_1,n.rectAreaLTC2=$t.LTC_FLOAT_2):(n.rectAreaLTC1=$t.LTC_HALF_1,n.rectAreaLTC2=$t.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=m;let z=n.hash;(z.directionalLength!==p||z.pointLength!==g||z.spotLength!==_||z.rectAreaLength!==d||z.hemiLength!==h||z.numDirectionalShadows!==v||z.numPointShadows!==x||z.numSpotShadows!==y||z.numSpotMaps!==E||z.numLightProbes!==P)&&(n.directional.length=p,n.spot.length=_,n.rectArea.length=d,n.point.length=g,n.hemi.length=h,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=y+E-T,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=P,z.directionalLength=p,z.pointLength=g,z.spotLength=_,z.rectAreaLength=d,z.hemiLength=h,z.numDirectionalShadows=v,z.numPointShadows=x,z.numSpotShadows=y,z.numSpotMaps=E,z.numLightProbes=P,n.version=b1++)}function l(c,u){let f=0,m=0,p=0,g=0,_=0,d=u.matrixWorldInverse;for(let h=0,v=c.length;h<v;h++){let x=c[h];if(x.isDirectionalLight){let y=n.directional[f];y.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(d),f++}else if(x.isSpotLight){let y=n.spot[p];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(d),y.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(d),p++}else if(x.isRectAreaLight){let y=n.rectArea[g];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(d),o.identity(),r.copy(x.matrixWorld),r.premultiply(d),o.extractRotation(r),y.halfWidth.set(x.width*.5,0,0),y.halfHeight.set(0,x.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(x.isPointLight){let y=n.point[m];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(d),m++}else if(x.isHemisphereLight){let y=n.hemi[_];y.direction.setFromMatrixPosition(x.matrixWorld),y.direction.transformDirection(d),_++}}}return{setup:a,setupView:l,state:n}}function gd(i){let t=new S1(i),e=[],n=[];function s(u){c.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function l(u){t.setupView(e,u)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function w1(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new gd(i),t.set(s,[a])):r>=o.length?(a=new gd(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var E1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,T1=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function A1(i,t,e){let n=new Rr,s=new be,r=new be,o=new He,a=new is({depthPacking:Nr}),l=new ma,c={},u=e.maxTextureSize,f={[si]:en,[en]:si,[_n]:_n},m=new wn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new be},radius:{value:4}},vertexShader:E1,fragmentShader:T1}),p=m.clone();p.defines.HORIZONTAL_PASS=1;let g=new Hn;g.setAttribute("position",new Sn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Qe(g,m),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=wl;let h=this.type;this.render=function(T,P,z){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||T.length===0)return;let w=i.getRenderTarget(),S=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),K=i.state;K.setBlending(Ui),K.buffers.depth.getReversed()===!0?K.buffers.color.setClear(0,0,0,0):K.buffers.color.setClear(1,1,1,1),K.buffers.depth.setTest(!0),K.setScissorTest(!1);let B=h!==di&&this.type===di,A=h===di&&this.type!==di;for(let D=0,U=T.length;D<U;D++){let Y=T[D],I=Y.shadow;if(I===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(I.autoUpdate===!1&&I.needsUpdate===!1)continue;s.copy(I.mapSize);let F=I.getFrameExtents();if(s.multiply(F),r.copy(I.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/F.x),s.x=r.x*F.x,I.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/F.y),s.y=r.y*F.y,I.mapSize.y=r.y)),I.map===null||B===!0||A===!0){let Z=this.type!==di?{minFilter:Cn,magFilter:Cn}:{};I.map!==null&&I.map.dispose(),I.map=new jn(s.x,s.y,Z),I.map.texture.name=Y.name+".shadowMap",I.camera.updateProjectionMatrix()}i.setRenderTarget(I.map),i.clear();let G=I.getViewportCount();for(let Z=0;Z<G;Z++){let et=I.getViewport(Z);o.set(r.x*et.x,r.y*et.y,r.x*et.z,r.y*et.w),K.viewport(o),I.updateMatrices(Y,Z),n=I.getFrustum(),y(P,z,I.camera,Y,this.type)}I.isPointLightShadow!==!0&&this.type===di&&v(I,z),I.needsUpdate=!1}h=this.type,d.needsUpdate=!1,i.setRenderTarget(w,S,L)};function v(T,P){let z=t.update(_);m.defines.VSM_SAMPLES!==T.blurSamples&&(m.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,m.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new jn(s.x,s.y)),m.uniforms.shadow_pass.value=T.map.texture,m.uniforms.resolution.value=T.mapSize,m.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(P,null,z,m,_,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(P,null,z,p,_,null)}function x(T,P,z,w){let S=null,L=z.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(L!==void 0)S=L;else if(S=z.isPointLight===!0?l:a,i.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){let K=S.uuid,B=P.uuid,A=c[K];A===void 0&&(A={},c[K]=A);let D=A[B];D===void 0&&(D=S.clone(),A[B]=D,P.addEventListener("dispose",E)),S=D}if(S.visible=P.visible,S.wireframe=P.wireframe,w===di?S.side=P.shadowSide!==null?P.shadowSide:P.side:S.side=P.shadowSide!==null?P.shadowSide:f[P.side],S.alphaMap=P.alphaMap,S.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,S.map=P.map,S.clipShadows=P.clipShadows,S.clippingPlanes=P.clippingPlanes,S.clipIntersection=P.clipIntersection,S.displacementMap=P.displacementMap,S.displacementScale=P.displacementScale,S.displacementBias=P.displacementBias,S.wireframeLinewidth=P.wireframeLinewidth,S.linewidth=P.linewidth,z.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let K=i.properties.get(S);K.light=z}return S}function y(T,P,z,w,S){if(T.visible===!1)return;if(T.layers.test(P.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&S===di)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,T.matrixWorld);let B=t.update(T),A=T.material;if(Array.isArray(A)){let D=B.groups;for(let U=0,Y=D.length;U<Y;U++){let I=D[U],F=A[I.materialIndex];if(F&&F.visible){let G=x(T,F,w,S);T.onBeforeShadow(i,T,P,z,B,G,I),i.renderBufferDirect(z,null,B,G,T,I),T.onAfterShadow(i,T,P,z,B,G,I)}}}else if(A.visible){let D=x(T,A,w,S);T.onBeforeShadow(i,T,P,z,B,D,null),i.renderBufferDirect(z,null,B,D,T,null),T.onAfterShadow(i,T,P,z,B,D,null)}}let K=T.children;for(let B=0,A=K.length;B<A;B++)y(K[B],P,z,w,S)}function E(T){T.target.removeEventListener("dispose",E);for(let z in c){let w=c[z],S=T.target.uuid;S in w&&(w[S].dispose(),delete w[S])}}}var C1={[Ta]:Aa,[Ca]:Ia,[Ra]:Da,[Ts]:Pa,[Aa]:Ta,[Ia]:Ca,[Da]:Ra,[Pa]:Ts};function R1(i,t){function e(){let X=!1,Nt=new He,Vt=null,Kt=new He(0,0,0,0);return{setMask:function(Ft){Vt!==Ft&&!X&&(i.colorMask(Ft,Ft,Ft,Ft),Vt=Ft)},setLocked:function(Ft){X=Ft},setClear:function(Ft,wt,Qt,pe,q){q===!0&&(Ft*=pe,wt*=pe,Qt*=pe),Nt.set(Ft,wt,Qt,pe),Kt.equals(Nt)===!1&&(i.clearColor(Ft,wt,Qt,pe),Kt.copy(Nt))},reset:function(){X=!1,Vt=null,Kt.set(-1,0,0,0)}}}function n(){let X=!1,Nt=!1,Vt=null,Kt=null,Ft=null;return{setReversed:function(wt){if(Nt!==wt){let Qt=t.get("EXT_clip_control");wt?Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.ZERO_TO_ONE_EXT):Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.NEGATIVE_ONE_TO_ONE_EXT),Nt=wt;let pe=Ft;Ft=null,this.setClear(pe)}},getReversed:function(){return Nt},setTest:function(wt){wt?k(i.DEPTH_TEST):J(i.DEPTH_TEST)},setMask:function(wt){Vt!==wt&&!X&&(i.depthMask(wt),Vt=wt)},setFunc:function(wt){if(Nt&&(wt=C1[wt]),Kt!==wt){switch(wt){case Ta:i.depthFunc(i.NEVER);break;case Aa:i.depthFunc(i.ALWAYS);break;case Ca:i.depthFunc(i.LESS);break;case Ts:i.depthFunc(i.LEQUAL);break;case Ra:i.depthFunc(i.EQUAL);break;case Pa:i.depthFunc(i.GEQUAL);break;case Ia:i.depthFunc(i.GREATER);break;case Da:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Kt=wt}},setLocked:function(wt){X=wt},setClear:function(wt){Ft!==wt&&(Nt&&(wt=1-wt),i.clearDepth(wt),Ft=wt)},reset:function(){X=!1,Vt=null,Kt=null,Ft=null,Nt=!1}}}function s(){let X=!1,Nt=null,Vt=null,Kt=null,Ft=null,wt=null,Qt=null,pe=null,q=null;return{setTest:function(V){X||(V?k(i.STENCIL_TEST):J(i.STENCIL_TEST))},setMask:function(V){Nt!==V&&!X&&(i.stencilMask(V),Nt=V)},setFunc:function(V,ot,st){(Vt!==V||Kt!==ot||Ft!==st)&&(i.stencilFunc(V,ot,st),Vt=V,Kt=ot,Ft=st)},setOp:function(V,ot,st){(wt!==V||Qt!==ot||pe!==st)&&(i.stencilOp(V,ot,st),wt=V,Qt=ot,pe=st)},setLocked:function(V){X=V},setClear:function(V){q!==V&&(i.clearStencil(V),q=V)},reset:function(){X=!1,Nt=null,Vt=null,Kt=null,Ft=null,wt=null,Qt=null,pe=null,q=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,u={},f={},m=new WeakMap,p=[],g=null,_=!1,d=null,h=null,v=null,x=null,y=null,E=null,T=null,P=new Ce(0,0,0),z=0,w=!1,S=null,L=null,K=null,B=null,A=null,D=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,Y=0,I=i.getParameter(i.VERSION);I.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(I)[1]),U=Y>=1):I.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(I)[1]),U=Y>=2);let F=null,G={},Z=i.getParameter(i.SCISSOR_BOX),et=i.getParameter(i.VIEWPORT),pt=new He().fromArray(Z),$=new He().fromArray(et);function nt(X,Nt,Vt,Kt){let Ft=new Uint8Array(4),wt=i.createTexture();i.bindTexture(X,wt),i.texParameteri(X,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(X,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Qt=0;Qt<Vt;Qt++)X===i.TEXTURE_3D||X===i.TEXTURE_2D_ARRAY?i.texImage3D(Nt,0,i.RGBA,1,1,Kt,0,i.RGBA,i.UNSIGNED_BYTE,Ft):i.texImage2D(Nt+Qt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ft);return wt}let R={};R[i.TEXTURE_2D]=nt(i.TEXTURE_2D,i.TEXTURE_2D,1),R[i.TEXTURE_CUBE_MAP]=nt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),R[i.TEXTURE_2D_ARRAY]=nt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),R[i.TEXTURE_3D]=nt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),k(i.DEPTH_TEST),o.setFunc(Ts),At(!1),Lt(Sl),k(i.CULL_FACE),bt(Ui);function k(X){u[X]!==!0&&(i.enable(X),u[X]=!0)}function J(X){u[X]!==!1&&(i.disable(X),u[X]=!1)}function j(X,Nt){return f[X]!==Nt?(i.bindFramebuffer(X,Nt),f[X]=Nt,X===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=Nt),X===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=Nt),!0):!1}function tt(X,Nt){let Vt=p,Kt=!1;if(X){Vt=m.get(Nt),Vt===void 0&&(Vt=[],m.set(Nt,Vt));let Ft=X.textures;if(Vt.length!==Ft.length||Vt[0]!==i.COLOR_ATTACHMENT0){for(let wt=0,Qt=Ft.length;wt<Qt;wt++)Vt[wt]=i.COLOR_ATTACHMENT0+wt;Vt.length=Ft.length,Kt=!0}}else Vt[0]!==i.BACK&&(Vt[0]=i.BACK,Kt=!0);Kt&&i.drawBuffers(Vt)}function lt(X){return g!==X?(i.useProgram(X),g=X,!0):!1}let mt={[Qi]:i.FUNC_ADD,[au]:i.FUNC_SUBTRACT,[cu]:i.FUNC_REVERSE_SUBTRACT};mt[lu]=i.MIN,mt[hu]=i.MAX;let C={[uu]:i.ZERO,[du]:i.ONE,[fu]:i.SRC_COLOR,[oa]:i.SRC_ALPHA,[yu]:i.SRC_ALPHA_SATURATE,[_u]:i.DST_COLOR,[mu]:i.DST_ALPHA,[pu]:i.ONE_MINUS_SRC_COLOR,[aa]:i.ONE_MINUS_SRC_ALPHA,[xu]:i.ONE_MINUS_DST_COLOR,[gu]:i.ONE_MINUS_DST_ALPHA,[vu]:i.CONSTANT_COLOR,[bu]:i.ONE_MINUS_CONSTANT_COLOR,[Mu]:i.CONSTANT_ALPHA,[Su]:i.ONE_MINUS_CONSTANT_ALPHA};function bt(X,Nt,Vt,Kt,Ft,wt,Qt,pe,q,V){if(X===Ui){_===!0&&(J(i.BLEND),_=!1);return}if(_===!1&&(k(i.BLEND),_=!0),X!==ou){if(X!==d||V!==w){if((h!==Qi||y!==Qi)&&(i.blendEquation(i.FUNC_ADD),h=Qi,y=Qi),V)switch(X){case Ci:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case vo:i.blendFunc(i.ONE,i.ONE);break;case El:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Tl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}else switch(X){case Ci:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case vo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case El:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Tl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}v=null,x=null,E=null,T=null,P.set(0,0,0),z=0,d=X,w=V}return}Ft=Ft||Nt,wt=wt||Vt,Qt=Qt||Kt,(Nt!==h||Ft!==y)&&(i.blendEquationSeparate(mt[Nt],mt[Ft]),h=Nt,y=Ft),(Vt!==v||Kt!==x||wt!==E||Qt!==T)&&(i.blendFuncSeparate(C[Vt],C[Kt],C[wt],C[Qt]),v=Vt,x=Kt,E=wt,T=Qt),(pe.equals(P)===!1||q!==z)&&(i.blendColor(pe.r,pe.g,pe.b,q),P.copy(pe),z=q),d=X,w=!1}function xt(X,Nt){X.side===_n?J(i.CULL_FACE):k(i.CULL_FACE);let Vt=X.side===en;Nt&&(Vt=!Vt),At(Vt),X.blending===Ci&&X.transparent===!1?bt(Ui):bt(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),o.setFunc(X.depthFunc),o.setTest(X.depthTest),o.setMask(X.depthWrite),r.setMask(X.colorWrite);let Kt=X.stencilWrite;a.setTest(Kt),Kt&&(a.setMask(X.stencilWriteMask),a.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),a.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),It(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?k(i.SAMPLE_ALPHA_TO_COVERAGE):J(i.SAMPLE_ALPHA_TO_COVERAGE)}function At(X){S!==X&&(X?i.frontFace(i.CW):i.frontFace(i.CCW),S=X)}function Lt(X){X!==su?(k(i.CULL_FACE),X!==L&&(X===Sl?i.cullFace(i.BACK):X===ru?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):J(i.CULL_FACE),L=X}function he(X){X!==K&&(U&&i.lineWidth(X),K=X)}function It(X,Nt,Vt){X?(k(i.POLYGON_OFFSET_FILL),(B!==Nt||A!==Vt)&&(i.polygonOffset(Nt,Vt),B=Nt,A=Vt)):J(i.POLYGON_OFFSET_FILL)}function Jt(X){X?k(i.SCISSOR_TEST):J(i.SCISSOR_TEST)}function Me(X){X===void 0&&(X=i.TEXTURE0+D-1),F!==X&&(i.activeTexture(X),F=X)}function _e(X,Nt,Vt){Vt===void 0&&(F===null?Vt=i.TEXTURE0+D-1:Vt=F);let Kt=G[Vt];Kt===void 0&&(Kt={type:void 0,texture:void 0},G[Vt]=Kt),(Kt.type!==X||Kt.texture!==Nt)&&(F!==Vt&&(i.activeTexture(Vt),F=Vt),i.bindTexture(X,Nt||R[X]),Kt.type=X,Kt.texture=Nt)}function N(){let X=G[F];X!==void 0&&X.type!==void 0&&(i.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function M(){try{i.compressedTexImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function at(){try{i.compressedTexImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function yt(){try{i.texSubImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function St(){try{i.texSubImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function gt(){try{i.compressedTexSubImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Zt(){try{i.compressedTexSubImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ut(){try{i.texStorage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ee(){try{i.texStorage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function jt(){try{i.texImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Dt(){try{i.texImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function kt(X){pt.equals(X)===!1&&(i.scissor(X.x,X.y,X.z,X.w),pt.copy(X))}function re(X){$.equals(X)===!1&&(i.viewport(X.x,X.y,X.z,X.w),$.copy(X))}function te(X,Nt){let Vt=c.get(Nt);Vt===void 0&&(Vt=new WeakMap,c.set(Nt,Vt));let Kt=Vt.get(X);Kt===void 0&&(Kt=i.getUniformBlockIndex(Nt,X.name),Vt.set(X,Kt))}function Ot(X,Nt){let Kt=c.get(Nt).get(X);l.get(Nt)!==Kt&&(i.uniformBlockBinding(Nt,Kt,X.__bindingPointIndex),l.set(Nt,Kt))}function ce(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},F=null,G={},f={},m=new WeakMap,p=[],g=null,_=!1,d=null,h=null,v=null,x=null,y=null,E=null,T=null,P=new Ce(0,0,0),z=0,w=!1,S=null,L=null,K=null,B=null,A=null,pt.set(0,0,i.canvas.width,i.canvas.height),$.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:k,disable:J,bindFramebuffer:j,drawBuffers:tt,useProgram:lt,setBlending:bt,setMaterial:xt,setFlipSided:At,setCullFace:Lt,setLineWidth:he,setPolygonOffset:It,setScissorTest:Jt,activeTexture:Me,bindTexture:_e,unbindTexture:N,compressedTexImage2D:M,compressedTexImage3D:at,texImage2D:jt,texImage3D:Dt,updateUBOMapping:te,uniformBlockBinding:Ot,texStorage2D:Ut,texStorage3D:ee,texSubImage2D:yt,texSubImage3D:St,compressedTexSubImage2D:gt,compressedTexSubImage3D:Zt,scissor:kt,viewport:re,reset:ce}}function P1(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new be,u=new WeakMap,f,m=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(N,M){return p?new OffscreenCanvas(N,M):ho("canvas")}function _(N,M,at){let yt=1,St=_e(N);if((St.width>at||St.height>at)&&(yt=at/Math.max(St.width,St.height)),yt<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let gt=Math.floor(yt*St.width),Zt=Math.floor(yt*St.height);f===void 0&&(f=g(gt,Zt));let Ut=M?g(gt,Zt):f;return Ut.width=gt,Ut.height=Zt,Ut.getContext("2d").drawImage(N,0,0,gt,Zt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+St.width+"x"+St.height+") to ("+gt+"x"+Zt+")."),Ut}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+St.width+"x"+St.height+")."),N;return N}function d(N){return N.generateMipmaps}function h(N){i.generateMipmap(N)}function v(N){return N.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?i.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(N,M,at,yt,St=!1){if(N!==null){if(i[N]!==void 0)return i[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let gt=M;if(M===i.RED&&(at===i.FLOAT&&(gt=i.R32F),at===i.HALF_FLOAT&&(gt=i.R16F),at===i.UNSIGNED_BYTE&&(gt=i.R8)),M===i.RED_INTEGER&&(at===i.UNSIGNED_BYTE&&(gt=i.R8UI),at===i.UNSIGNED_SHORT&&(gt=i.R16UI),at===i.UNSIGNED_INT&&(gt=i.R32UI),at===i.BYTE&&(gt=i.R8I),at===i.SHORT&&(gt=i.R16I),at===i.INT&&(gt=i.R32I)),M===i.RG&&(at===i.FLOAT&&(gt=i.RG32F),at===i.HALF_FLOAT&&(gt=i.RG16F),at===i.UNSIGNED_BYTE&&(gt=i.RG8)),M===i.RG_INTEGER&&(at===i.UNSIGNED_BYTE&&(gt=i.RG8UI),at===i.UNSIGNED_SHORT&&(gt=i.RG16UI),at===i.UNSIGNED_INT&&(gt=i.RG32UI),at===i.BYTE&&(gt=i.RG8I),at===i.SHORT&&(gt=i.RG16I),at===i.INT&&(gt=i.RG32I)),M===i.RGB_INTEGER&&(at===i.UNSIGNED_BYTE&&(gt=i.RGB8UI),at===i.UNSIGNED_SHORT&&(gt=i.RGB16UI),at===i.UNSIGNED_INT&&(gt=i.RGB32UI),at===i.BYTE&&(gt=i.RGB8I),at===i.SHORT&&(gt=i.RGB16I),at===i.INT&&(gt=i.RGB32I)),M===i.RGBA_INTEGER&&(at===i.UNSIGNED_BYTE&&(gt=i.RGBA8UI),at===i.UNSIGNED_SHORT&&(gt=i.RGBA16UI),at===i.UNSIGNED_INT&&(gt=i.RGBA32UI),at===i.BYTE&&(gt=i.RGBA8I),at===i.SHORT&&(gt=i.RGBA16I),at===i.INT&&(gt=i.RGBA32I)),M===i.RGB&&(at===i.UNSIGNED_INT_5_9_9_9_REV&&(gt=i.RGB9_E5),at===i.UNSIGNED_INT_10F_11F_11F_REV&&(gt=i.R11F_G11F_B10F)),M===i.RGBA){let Zt=St?co:Ie.getTransfer(yt);at===i.FLOAT&&(gt=i.RGBA32F),at===i.HALF_FLOAT&&(gt=i.RGBA16F),at===i.UNSIGNED_BYTE&&(gt=Zt===Ue?i.SRGB8_ALPHA8:i.RGBA8),at===i.UNSIGNED_SHORT_4_4_4_4&&(gt=i.RGBA4),at===i.UNSIGNED_SHORT_5_5_5_1&&(gt=i.RGB5_A1)}return(gt===i.R16F||gt===i.R32F||gt===i.RG16F||gt===i.RG32F||gt===i.RGBA16F||gt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),gt}function y(N,M){let at;return N?M===null||M===fi||M===Lr?at=i.DEPTH24_STENCIL8:M===oi?at=i.DEPTH32F_STENCIL8:M===Dr&&(at=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===fi||M===Lr?at=i.DEPTH_COMPONENT24:M===oi?at=i.DEPTH_COMPONENT32F:M===Dr&&(at=i.DEPTH_COMPONENT16),at}function E(N,M){return d(N)===!0||N.isFramebufferTexture&&N.minFilter!==Cn&&N.minFilter!==gn?Math.log2(Math.max(M.width,M.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?M.mipmaps.length:1}function T(N){let M=N.target;M.removeEventListener("dispose",T),z(M),M.isVideoTexture&&u.delete(M)}function P(N){let M=N.target;M.removeEventListener("dispose",P),S(M)}function z(N){let M=n.get(N);if(M.__webglInit===void 0)return;let at=N.source,yt=m.get(at);if(yt){let St=yt[M.__cacheKey];St.usedTimes--,St.usedTimes===0&&w(N),Object.keys(yt).length===0&&m.delete(at)}n.remove(N)}function w(N){let M=n.get(N);i.deleteTexture(M.__webglTexture);let at=N.source,yt=m.get(at);delete yt[M.__cacheKey],o.memory.textures--}function S(N){let M=n.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),n.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let yt=0;yt<6;yt++){if(Array.isArray(M.__webglFramebuffer[yt]))for(let St=0;St<M.__webglFramebuffer[yt].length;St++)i.deleteFramebuffer(M.__webglFramebuffer[yt][St]);else i.deleteFramebuffer(M.__webglFramebuffer[yt]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[yt])}else{if(Array.isArray(M.__webglFramebuffer))for(let yt=0;yt<M.__webglFramebuffer.length;yt++)i.deleteFramebuffer(M.__webglFramebuffer[yt]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let yt=0;yt<M.__webglColorRenderbuffer.length;yt++)M.__webglColorRenderbuffer[yt]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[yt]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let at=N.textures;for(let yt=0,St=at.length;yt<St;yt++){let gt=n.get(at[yt]);gt.__webglTexture&&(i.deleteTexture(gt.__webglTexture),o.memory.textures--),n.remove(at[yt])}n.remove(N)}let L=0;function K(){L=0}function B(){let N=L;return N>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+s.maxTextures),L+=1,N}function A(N){let M=[];return M.push(N.wrapS),M.push(N.wrapT),M.push(N.wrapR||0),M.push(N.magFilter),M.push(N.minFilter),M.push(N.anisotropy),M.push(N.internalFormat),M.push(N.format),M.push(N.type),M.push(N.generateMipmaps),M.push(N.premultiplyAlpha),M.push(N.flipY),M.push(N.unpackAlignment),M.push(N.colorSpace),M.join()}function D(N,M){let at=n.get(N);if(N.isVideoTexture&&Jt(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&at.__version!==N.version){let yt=N.image;if(yt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(yt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{R(at,N,M);return}}else N.isExternalTexture&&(at.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,at.__webglTexture,i.TEXTURE0+M)}function U(N,M){let at=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&at.__version!==N.version){R(at,N,M);return}e.bindTexture(i.TEXTURE_2D_ARRAY,at.__webglTexture,i.TEXTURE0+M)}function Y(N,M){let at=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&at.__version!==N.version){R(at,N,M);return}e.bindTexture(i.TEXTURE_3D,at.__webglTexture,i.TEXTURE0+M)}function I(N,M){let at=n.get(N);if(N.version>0&&at.__version!==N.version){k(at,N,M);return}e.bindTexture(i.TEXTURE_CUBE_MAP,at.__webglTexture,i.TEXTURE0+M)}let F={[Ri]:i.REPEAT,[ji]:i.CLAMP_TO_EDGE,[ca]:i.MIRRORED_REPEAT},G={[Cn]:i.NEAREST,[Lu]:i.NEAREST_MIPMAP_NEAREST,[Mo]:i.NEAREST_MIPMAP_LINEAR,[gn]:i.LINEAR,[Fa]:i.LINEAR_MIPMAP_NEAREST,[Wn]:i.LINEAR_MIPMAP_LINEAR},Z={[Fu]:i.NEVER,[Hu]:i.ALWAYS,[Ou]:i.LESS,[Ol]:i.LEQUAL,[Bu]:i.EQUAL,[Vu]:i.GEQUAL,[zu]:i.GREATER,[ku]:i.NOTEQUAL};function et(N,M){if(M.type===oi&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===gn||M.magFilter===Fa||M.magFilter===Mo||M.magFilter===Wn||M.minFilter===gn||M.minFilter===Fa||M.minFilter===Mo||M.minFilter===Wn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(N,i.TEXTURE_WRAP_S,F[M.wrapS]),i.texParameteri(N,i.TEXTURE_WRAP_T,F[M.wrapT]),(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)&&i.texParameteri(N,i.TEXTURE_WRAP_R,F[M.wrapR]),i.texParameteri(N,i.TEXTURE_MAG_FILTER,G[M.magFilter]),i.texParameteri(N,i.TEXTURE_MIN_FILTER,G[M.minFilter]),M.compareFunction&&(i.texParameteri(N,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(N,i.TEXTURE_COMPARE_FUNC,Z[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Cn||M.minFilter!==Mo&&M.minFilter!==Wn||M.type===oi&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let at=t.get("EXT_texture_filter_anisotropic");i.texParameterf(N,at.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function pt(N,M){let at=!1;N.__webglInit===void 0&&(N.__webglInit=!0,M.addEventListener("dispose",T));let yt=M.source,St=m.get(yt);St===void 0&&(St={},m.set(yt,St));let gt=A(M);if(gt!==N.__cacheKey){St[gt]===void 0&&(St[gt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,at=!0),St[gt].usedTimes++;let Zt=St[N.__cacheKey];Zt!==void 0&&(St[N.__cacheKey].usedTimes--,Zt.usedTimes===0&&w(M)),N.__cacheKey=gt,N.__webglTexture=St[gt].texture}return at}function $(N,M,at){return Math.floor(Math.floor(N/at)/M)}function nt(N,M,at,yt){let gt=N.updateRanges;if(gt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,at,yt,M.data);else{gt.sort((Dt,kt)=>Dt.start-kt.start);let Zt=0;for(let Dt=1;Dt<gt.length;Dt++){let kt=gt[Zt],re=gt[Dt],te=kt.start+kt.count,Ot=$(re.start,M.width,4),ce=$(kt.start,M.width,4);re.start<=te+1&&Ot===ce&&$(re.start+re.count-1,M.width,4)===Ot?kt.count=Math.max(kt.count,re.start+re.count-kt.start):(++Zt,gt[Zt]=re)}gt.length=Zt+1;let Ut=i.getParameter(i.UNPACK_ROW_LENGTH),ee=i.getParameter(i.UNPACK_SKIP_PIXELS),jt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let Dt=0,kt=gt.length;Dt<kt;Dt++){let re=gt[Dt],te=Math.floor(re.start/4),Ot=Math.ceil(re.count/4),ce=te%M.width,X=Math.floor(te/M.width),Nt=Ot,Vt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,ce),i.pixelStorei(i.UNPACK_SKIP_ROWS,X),e.texSubImage2D(i.TEXTURE_2D,0,ce,X,Nt,Vt,at,yt,M.data)}N.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,Ut),i.pixelStorei(i.UNPACK_SKIP_PIXELS,ee),i.pixelStorei(i.UNPACK_SKIP_ROWS,jt)}}function R(N,M,at){let yt=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(yt=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(yt=i.TEXTURE_3D);let St=pt(N,M),gt=M.source;e.bindTexture(yt,N.__webglTexture,i.TEXTURE0+at);let Zt=n.get(gt);if(gt.version!==Zt.__version||St===!0){e.activeTexture(i.TEXTURE0+at);let Ut=Ie.getPrimaries(Ie.workingColorSpace),ee=M.colorSpace===Fi?null:Ie.getPrimaries(M.colorSpace),jt=M.colorSpace===Fi||Ut===ee?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,jt);let Dt=_(M.image,!1,s.maxTextureSize);Dt=Me(M,Dt);let kt=r.convert(M.format,M.colorSpace),re=r.convert(M.type),te=x(M.internalFormat,kt,re,M.colorSpace,M.isVideoTexture);et(yt,M);let Ot,ce=M.mipmaps,X=M.isVideoTexture!==!0,Nt=Zt.__version===void 0||St===!0,Vt=gt.dataReady,Kt=E(M,Dt);if(M.isDepthTexture)te=y(M.format===Ur,M.type),Nt&&(X?e.texStorage2D(i.TEXTURE_2D,1,te,Dt.width,Dt.height):e.texImage2D(i.TEXTURE_2D,0,te,Dt.width,Dt.height,0,kt,re,null));else if(M.isDataTexture)if(ce.length>0){X&&Nt&&e.texStorage2D(i.TEXTURE_2D,Kt,te,ce[0].width,ce[0].height);for(let Ft=0,wt=ce.length;Ft<wt;Ft++)Ot=ce[Ft],X?Vt&&e.texSubImage2D(i.TEXTURE_2D,Ft,0,0,Ot.width,Ot.height,kt,re,Ot.data):e.texImage2D(i.TEXTURE_2D,Ft,te,Ot.width,Ot.height,0,kt,re,Ot.data);M.generateMipmaps=!1}else X?(Nt&&e.texStorage2D(i.TEXTURE_2D,Kt,te,Dt.width,Dt.height),Vt&&nt(M,Dt,kt,re)):e.texImage2D(i.TEXTURE_2D,0,te,Dt.width,Dt.height,0,kt,re,Dt.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){X&&Nt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Kt,te,ce[0].width,ce[0].height,Dt.depth);for(let Ft=0,wt=ce.length;Ft<wt;Ft++)if(Ot=ce[Ft],M.format!==qn)if(kt!==null)if(X){if(Vt)if(M.layerUpdates.size>0){let Qt=Wl(Ot.width,Ot.height,M.format,M.type);for(let pe of M.layerUpdates){let q=Ot.data.subarray(pe*Qt/Ot.data.BYTES_PER_ELEMENT,(pe+1)*Qt/Ot.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ft,0,0,pe,Ot.width,Ot.height,1,kt,q)}M.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ft,0,0,0,Ot.width,Ot.height,Dt.depth,kt,Ot.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Ft,te,Ot.width,Ot.height,Dt.depth,0,Ot.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else X?Vt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Ft,0,0,0,Ot.width,Ot.height,Dt.depth,kt,re,Ot.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Ft,te,Ot.width,Ot.height,Dt.depth,0,kt,re,Ot.data)}else{X&&Nt&&e.texStorage2D(i.TEXTURE_2D,Kt,te,ce[0].width,ce[0].height);for(let Ft=0,wt=ce.length;Ft<wt;Ft++)Ot=ce[Ft],M.format!==qn?kt!==null?X?Vt&&e.compressedTexSubImage2D(i.TEXTURE_2D,Ft,0,0,Ot.width,Ot.height,kt,Ot.data):e.compressedTexImage2D(i.TEXTURE_2D,Ft,te,Ot.width,Ot.height,0,Ot.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):X?Vt&&e.texSubImage2D(i.TEXTURE_2D,Ft,0,0,Ot.width,Ot.height,kt,re,Ot.data):e.texImage2D(i.TEXTURE_2D,Ft,te,Ot.width,Ot.height,0,kt,re,Ot.data)}else if(M.isDataArrayTexture)if(X){if(Nt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Kt,te,Dt.width,Dt.height,Dt.depth),Vt)if(M.layerUpdates.size>0){let Ft=Wl(Dt.width,Dt.height,M.format,M.type);for(let wt of M.layerUpdates){let Qt=Dt.data.subarray(wt*Ft/Dt.data.BYTES_PER_ELEMENT,(wt+1)*Ft/Dt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,wt,Dt.width,Dt.height,1,kt,re,Qt)}M.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Dt.width,Dt.height,Dt.depth,kt,re,Dt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,te,Dt.width,Dt.height,Dt.depth,0,kt,re,Dt.data);else if(M.isData3DTexture)X?(Nt&&e.texStorage3D(i.TEXTURE_3D,Kt,te,Dt.width,Dt.height,Dt.depth),Vt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Dt.width,Dt.height,Dt.depth,kt,re,Dt.data)):e.texImage3D(i.TEXTURE_3D,0,te,Dt.width,Dt.height,Dt.depth,0,kt,re,Dt.data);else if(M.isFramebufferTexture){if(Nt)if(X)e.texStorage2D(i.TEXTURE_2D,Kt,te,Dt.width,Dt.height);else{let Ft=Dt.width,wt=Dt.height;for(let Qt=0;Qt<Kt;Qt++)e.texImage2D(i.TEXTURE_2D,Qt,te,Ft,wt,0,kt,re,null),Ft>>=1,wt>>=1}}else if(ce.length>0){if(X&&Nt){let Ft=_e(ce[0]);e.texStorage2D(i.TEXTURE_2D,Kt,te,Ft.width,Ft.height)}for(let Ft=0,wt=ce.length;Ft<wt;Ft++)Ot=ce[Ft],X?Vt&&e.texSubImage2D(i.TEXTURE_2D,Ft,0,0,kt,re,Ot):e.texImage2D(i.TEXTURE_2D,Ft,te,kt,re,Ot);M.generateMipmaps=!1}else if(X){if(Nt){let Ft=_e(Dt);e.texStorage2D(i.TEXTURE_2D,Kt,te,Ft.width,Ft.height)}Vt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,kt,re,Dt)}else e.texImage2D(i.TEXTURE_2D,0,te,kt,re,Dt);d(M)&&h(yt),Zt.__version=gt.version,M.onUpdate&&M.onUpdate(M)}N.__version=M.version}function k(N,M,at){if(M.image.length!==6)return;let yt=pt(N,M),St=M.source;e.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+at);let gt=n.get(St);if(St.version!==gt.__version||yt===!0){e.activeTexture(i.TEXTURE0+at);let Zt=Ie.getPrimaries(Ie.workingColorSpace),Ut=M.colorSpace===Fi?null:Ie.getPrimaries(M.colorSpace),ee=M.colorSpace===Fi||Zt===Ut?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let jt=M.isCompressedTexture||M.image[0].isCompressedTexture,Dt=M.image[0]&&M.image[0].isDataTexture,kt=[];for(let wt=0;wt<6;wt++)!jt&&!Dt?kt[wt]=_(M.image[wt],!0,s.maxCubemapSize):kt[wt]=Dt?M.image[wt].image:M.image[wt],kt[wt]=Me(M,kt[wt]);let re=kt[0],te=r.convert(M.format,M.colorSpace),Ot=r.convert(M.type),ce=x(M.internalFormat,te,Ot,M.colorSpace),X=M.isVideoTexture!==!0,Nt=gt.__version===void 0||yt===!0,Vt=St.dataReady,Kt=E(M,re);et(i.TEXTURE_CUBE_MAP,M);let Ft;if(jt){X&&Nt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Kt,ce,re.width,re.height);for(let wt=0;wt<6;wt++){Ft=kt[wt].mipmaps;for(let Qt=0;Qt<Ft.length;Qt++){let pe=Ft[Qt];M.format!==qn?te!==null?X?Vt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Qt,0,0,pe.width,pe.height,te,pe.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Qt,ce,pe.width,pe.height,0,pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):X?Vt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Qt,0,0,pe.width,pe.height,te,Ot,pe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Qt,ce,pe.width,pe.height,0,te,Ot,pe.data)}}}else{if(Ft=M.mipmaps,X&&Nt){Ft.length>0&&Kt++;let wt=_e(kt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Kt,ce,wt.width,wt.height)}for(let wt=0;wt<6;wt++)if(Dt){X?Vt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,kt[wt].width,kt[wt].height,te,Ot,kt[wt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,ce,kt[wt].width,kt[wt].height,0,te,Ot,kt[wt].data);for(let Qt=0;Qt<Ft.length;Qt++){let q=Ft[Qt].image[wt].image;X?Vt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Qt+1,0,0,q.width,q.height,te,Ot,q.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Qt+1,ce,q.width,q.height,0,te,Ot,q.data)}}else{X?Vt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,te,Ot,kt[wt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,ce,te,Ot,kt[wt]);for(let Qt=0;Qt<Ft.length;Qt++){let pe=Ft[Qt];X?Vt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Qt+1,0,0,te,Ot,pe.image[wt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Qt+1,ce,te,Ot,pe.image[wt])}}}d(M)&&h(i.TEXTURE_CUBE_MAP),gt.__version=St.version,M.onUpdate&&M.onUpdate(M)}N.__version=M.version}function J(N,M,at,yt,St,gt){let Zt=r.convert(at.format,at.colorSpace),Ut=r.convert(at.type),ee=x(at.internalFormat,Zt,Ut,at.colorSpace),jt=n.get(M),Dt=n.get(at);if(Dt.__renderTarget=M,!jt.__hasExternalTextures){let kt=Math.max(1,M.width>>gt),re=Math.max(1,M.height>>gt);St===i.TEXTURE_3D||St===i.TEXTURE_2D_ARRAY?e.texImage3D(St,gt,ee,kt,re,M.depth,0,Zt,Ut,null):e.texImage2D(St,gt,ee,kt,re,0,Zt,Ut,null)}e.bindFramebuffer(i.FRAMEBUFFER,N),It(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,yt,St,Dt.__webglTexture,0,he(M)):(St===i.TEXTURE_2D||St>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&St<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,yt,St,Dt.__webglTexture,gt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function j(N,M,at){if(i.bindRenderbuffer(i.RENDERBUFFER,N),M.depthBuffer){let yt=M.depthTexture,St=yt&&yt.isDepthTexture?yt.type:null,gt=y(M.stencilBuffer,St),Zt=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ut=he(M);It(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ut,gt,M.width,M.height):at?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ut,gt,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,gt,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Zt,i.RENDERBUFFER,N)}else{let yt=M.textures;for(let St=0;St<yt.length;St++){let gt=yt[St],Zt=r.convert(gt.format,gt.colorSpace),Ut=r.convert(gt.type),ee=x(gt.internalFormat,Zt,Ut,gt.colorSpace),jt=he(M);at&&It(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,jt,ee,M.width,M.height):It(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,jt,ee,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,ee,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function tt(N,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,N),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let yt=n.get(M.depthTexture);yt.__renderTarget=M,(!yt.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),D(M.depthTexture,0);let St=yt.__webglTexture,gt=he(M);if(M.depthTexture.format===wr)It(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,St,0,gt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,St,0);else if(M.depthTexture.format===Ur)It(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,St,0,gt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,St,0);else throw new Error("Unknown depthTexture format")}function lt(N){let M=n.get(N),at=N.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==N.depthTexture){let yt=N.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),yt){let St=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,yt.removeEventListener("dispose",St)};yt.addEventListener("dispose",St),M.__depthDisposeCallback=St}M.__boundDepthTexture=yt}if(N.depthTexture&&!M.__autoAllocateDepthBuffer){if(at)throw new Error("target.depthTexture not supported in Cube render targets");let yt=N.texture.mipmaps;yt&&yt.length>0?tt(M.__webglFramebuffer[0],N):tt(M.__webglFramebuffer,N)}else if(at){M.__webglDepthbuffer=[];for(let yt=0;yt<6;yt++)if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[yt]),M.__webglDepthbuffer[yt]===void 0)M.__webglDepthbuffer[yt]=i.createRenderbuffer(),j(M.__webglDepthbuffer[yt],N,!1);else{let St=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=M.__webglDepthbuffer[yt];i.bindRenderbuffer(i.RENDERBUFFER,gt),i.framebufferRenderbuffer(i.FRAMEBUFFER,St,i.RENDERBUFFER,gt)}}else{let yt=N.texture.mipmaps;if(yt&&yt.length>0?e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),j(M.__webglDepthbuffer,N,!1);else{let St=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,gt),i.framebufferRenderbuffer(i.FRAMEBUFFER,St,i.RENDERBUFFER,gt)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function mt(N,M,at){let yt=n.get(N);M!==void 0&&J(yt.__webglFramebuffer,N,N.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),at!==void 0&&lt(N)}function C(N){let M=N.texture,at=n.get(N),yt=n.get(M);N.addEventListener("dispose",P);let St=N.textures,gt=N.isWebGLCubeRenderTarget===!0,Zt=St.length>1;if(Zt||(yt.__webglTexture===void 0&&(yt.__webglTexture=i.createTexture()),yt.__version=M.version,o.memory.textures++),gt){at.__webglFramebuffer=[];for(let Ut=0;Ut<6;Ut++)if(M.mipmaps&&M.mipmaps.length>0){at.__webglFramebuffer[Ut]=[];for(let ee=0;ee<M.mipmaps.length;ee++)at.__webglFramebuffer[Ut][ee]=i.createFramebuffer()}else at.__webglFramebuffer[Ut]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){at.__webglFramebuffer=[];for(let Ut=0;Ut<M.mipmaps.length;Ut++)at.__webglFramebuffer[Ut]=i.createFramebuffer()}else at.__webglFramebuffer=i.createFramebuffer();if(Zt)for(let Ut=0,ee=St.length;Ut<ee;Ut++){let jt=n.get(St[Ut]);jt.__webglTexture===void 0&&(jt.__webglTexture=i.createTexture(),o.memory.textures++)}if(N.samples>0&&It(N)===!1){at.__webglMultisampledFramebuffer=i.createFramebuffer(),at.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,at.__webglMultisampledFramebuffer);for(let Ut=0;Ut<St.length;Ut++){let ee=St[Ut];at.__webglColorRenderbuffer[Ut]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,at.__webglColorRenderbuffer[Ut]);let jt=r.convert(ee.format,ee.colorSpace),Dt=r.convert(ee.type),kt=x(ee.internalFormat,jt,Dt,ee.colorSpace,N.isXRRenderTarget===!0),re=he(N);i.renderbufferStorageMultisample(i.RENDERBUFFER,re,kt,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ut,i.RENDERBUFFER,at.__webglColorRenderbuffer[Ut])}i.bindRenderbuffer(i.RENDERBUFFER,null),N.depthBuffer&&(at.__webglDepthRenderbuffer=i.createRenderbuffer(),j(at.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(gt){e.bindTexture(i.TEXTURE_CUBE_MAP,yt.__webglTexture),et(i.TEXTURE_CUBE_MAP,M);for(let Ut=0;Ut<6;Ut++)if(M.mipmaps&&M.mipmaps.length>0)for(let ee=0;ee<M.mipmaps.length;ee++)J(at.__webglFramebuffer[Ut][ee],N,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,ee);else J(at.__webglFramebuffer[Ut],N,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0);d(M)&&h(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Zt){for(let Ut=0,ee=St.length;Ut<ee;Ut++){let jt=St[Ut],Dt=n.get(jt),kt=i.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(kt=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(kt,Dt.__webglTexture),et(kt,jt),J(at.__webglFramebuffer,N,jt,i.COLOR_ATTACHMENT0+Ut,kt,0),d(jt)&&h(kt)}e.unbindTexture()}else{let Ut=i.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(Ut=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Ut,yt.__webglTexture),et(Ut,M),M.mipmaps&&M.mipmaps.length>0)for(let ee=0;ee<M.mipmaps.length;ee++)J(at.__webglFramebuffer[ee],N,M,i.COLOR_ATTACHMENT0,Ut,ee);else J(at.__webglFramebuffer,N,M,i.COLOR_ATTACHMENT0,Ut,0);d(M)&&h(Ut),e.unbindTexture()}N.depthBuffer&&lt(N)}function bt(N){let M=N.textures;for(let at=0,yt=M.length;at<yt;at++){let St=M[at];if(d(St)){let gt=v(N),Zt=n.get(St).__webglTexture;e.bindTexture(gt,Zt),h(gt),e.unbindTexture()}}}let xt=[],At=[];function Lt(N){if(N.samples>0){if(It(N)===!1){let M=N.textures,at=N.width,yt=N.height,St=i.COLOR_BUFFER_BIT,gt=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Zt=n.get(N),Ut=M.length>1;if(Ut)for(let jt=0;jt<M.length;jt++)e.bindFramebuffer(i.FRAMEBUFFER,Zt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+jt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Zt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+jt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Zt.__webglMultisampledFramebuffer);let ee=N.texture.mipmaps;ee&&ee.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Zt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Zt.__webglFramebuffer);for(let jt=0;jt<M.length;jt++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(St|=i.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(St|=i.STENCIL_BUFFER_BIT)),Ut){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Zt.__webglColorRenderbuffer[jt]);let Dt=n.get(M[jt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Dt,0)}i.blitFramebuffer(0,0,at,yt,0,0,at,yt,St,i.NEAREST),l===!0&&(xt.length=0,At.length=0,xt.push(i.COLOR_ATTACHMENT0+jt),N.depthBuffer&&N.resolveDepthBuffer===!1&&(xt.push(gt),At.push(gt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,At)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,xt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Ut)for(let jt=0;jt<M.length;jt++){e.bindFramebuffer(i.FRAMEBUFFER,Zt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+jt,i.RENDERBUFFER,Zt.__webglColorRenderbuffer[jt]);let Dt=n.get(M[jt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Zt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+jt,i.TEXTURE_2D,Dt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Zt.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&l){let M=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function he(N){return Math.min(s.maxSamples,N.samples)}function It(N){let M=n.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Jt(N){let M=o.render.frame;u.get(N)!==M&&(u.set(N,M),N.update())}function Me(N,M){let at=N.colorSpace,yt=N.format,St=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||at!==As&&at!==Fi&&(Ie.getTransfer(at)===Ue?(yt!==qn||St!==Xn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",at)),M}function _e(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=K,this.setTexture2D=D,this.setTexture2DArray=U,this.setTexture3D=Y,this.setTextureCube=I,this.rebindTextures=mt,this.setupRenderTarget=C,this.updateRenderTargetMipmap=bt,this.updateMultisampleRenderTarget=Lt,this.setupDepthRenderbuffer=lt,this.setupFrameBufferTexture=J,this.useMultisampledRTT=It}function I1(i,t){function e(n,s=Fi){let r,o=Ie.getTransfer(s);if(n===Xn)return i.UNSIGNED_BYTE;if(n===Ba)return i.UNSIGNED_SHORT_4_4_4_4;if(n===za)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Il)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Dl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Rl)return i.BYTE;if(n===Pl)return i.SHORT;if(n===Dr)return i.UNSIGNED_SHORT;if(n===Oa)return i.INT;if(n===fi)return i.UNSIGNED_INT;if(n===oi)return i.FLOAT;if(n===ls)return i.HALF_FLOAT;if(n===Ll)return i.ALPHA;if(n===Ul)return i.RGB;if(n===qn)return i.RGBA;if(n===wr)return i.DEPTH_COMPONENT;if(n===Ur)return i.DEPTH_STENCIL;if(n===hs)return i.RED;if(n===ka)return i.RED_INTEGER;if(n===Nl)return i.RG;if(n===Va)return i.RG_INTEGER;if(n===Ha)return i.RGBA_INTEGER;if(n===So||n===wo||n===Eo||n===To)if(o===Ue)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===So)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===To)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===So)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===wo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Eo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===To)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ga||n===Wa||n===Xa||n===qa)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ga)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Wa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Xa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===qa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ya||n===Za||n===Ka)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ya||n===Za)return o===Ue?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ka)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ja||n===$a||n===ja||n===Qa||n===tc||n===ec||n===nc||n===ic||n===sc||n===rc||n===oc||n===ac||n===cc||n===lc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ja)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===$a)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ja)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Qa)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===tc)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ec)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===nc)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ic)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===sc)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===rc)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===oc)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ac)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===cc)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===lc)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===hc||n===uc||n===dc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===hc)return o===Ue?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===uc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===dc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===fc||n===pc||n===mc||n===gc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===fc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===pc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===mc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===gc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Lr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var D1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,L1=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,ih=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new go(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new wn({vertexShader:D1,fragmentShader:L1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Qe(new Li(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},sh=class extends hi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,f=null,m=null,p=null,g=null,_=typeof XRWebGLBinding<"u",d=new ih,h={},v=e.getContextAttributes(),x=null,y=null,E=[],T=[],P=new be,z=null,w=new cn;w.viewport=new He;let S=new cn;S.viewport=new He;let L=[w,S],K=new Ea,B=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(R){let k=E[R];return k===void 0&&(k=new Cr,E[R]=k),k.getTargetRaySpace()},this.getControllerGrip=function(R){let k=E[R];return k===void 0&&(k=new Cr,E[R]=k),k.getGripSpace()},this.getHand=function(R){let k=E[R];return k===void 0&&(k=new Cr,E[R]=k),k.getHandSpace()};function D(R){let k=T.indexOf(R.inputSource);if(k===-1)return;let J=E[k];J!==void 0&&(J.update(R.inputSource,R.frame,c||o),J.dispatchEvent({type:R.type,data:R.inputSource}))}function U(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",Y);for(let R=0;R<E.length;R++){let k=T[R];k!==null&&(T[R]=null,E[R].disconnect(k))}B=null,A=null,d.reset();for(let R in h)delete h[R];t.setRenderTarget(x),p=null,m=null,f=null,s=null,y=null,nt.stop(),n.isPresenting=!1,t.setPixelRatio(z),t.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(R){r=R,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(R){a=R,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(R){c=R},this.getBaseLayer=function(){return m!==null?m:p},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(R){if(s=R,s!==null){if(x=t.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",U),s.addEventListener("inputsourceschange",Y),v.xrCompatible!==!0&&await e.makeXRCompatible(),z=t.getPixelRatio(),t.getSize(P),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let J=null,j=null,tt=null;v.depth&&(tt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,J=v.stencil?Ur:wr,j=v.stencil?Lr:fi);let lt={colorFormat:e.RGBA8,depthFormat:tt,scaleFactor:r};f=this.getBinding(),m=f.createProjectionLayer(lt),s.updateRenderState({layers:[m]}),t.setPixelRatio(1),t.setSize(m.textureWidth,m.textureHeight,!1),y=new jn(m.textureWidth,m.textureHeight,{format:qn,type:Xn,depthTexture:new Us(m.textureWidth,m.textureHeight,j,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}else{let J={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,J),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new jn(p.framebufferWidth,p.framebufferHeight,{format:qn,type:Xn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),nt.setContext(s),nt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function Y(R){for(let k=0;k<R.removed.length;k++){let J=R.removed[k],j=T.indexOf(J);j>=0&&(T[j]=null,E[j].disconnect(J))}for(let k=0;k<R.added.length;k++){let J=R.added[k],j=T.indexOf(J);if(j===-1){for(let lt=0;lt<E.length;lt++)if(lt>=T.length){T.push(J),j=lt;break}else if(T[lt]===null){T[lt]=J,j=lt;break}if(j===-1)break}let tt=E[j];tt&&tt.connect(J)}}let I=new ut,F=new ut;function G(R,k,J){I.setFromMatrixPosition(k.matrixWorld),F.setFromMatrixPosition(J.matrixWorld);let j=I.distanceTo(F),tt=k.projectionMatrix.elements,lt=J.projectionMatrix.elements,mt=tt[14]/(tt[10]-1),C=tt[14]/(tt[10]+1),bt=(tt[9]+1)/tt[5],xt=(tt[9]-1)/tt[5],At=(tt[8]-1)/tt[0],Lt=(lt[8]+1)/lt[0],he=mt*At,It=mt*Lt,Jt=j/(-At+Lt),Me=Jt*-At;if(k.matrixWorld.decompose(R.position,R.quaternion,R.scale),R.translateX(Me),R.translateZ(Jt),R.matrixWorld.compose(R.position,R.quaternion,R.scale),R.matrixWorldInverse.copy(R.matrixWorld).invert(),tt[10]===-1)R.projectionMatrix.copy(k.projectionMatrix),R.projectionMatrixInverse.copy(k.projectionMatrixInverse);else{let _e=mt+Jt,N=C+Jt,M=he-Me,at=It+(j-Me),yt=bt*C/N*_e,St=xt*C/N*_e;R.projectionMatrix.makePerspective(M,at,yt,St,_e,N),R.projectionMatrixInverse.copy(R.projectionMatrix).invert()}}function Z(R,k){k===null?R.matrixWorld.copy(R.matrix):R.matrixWorld.multiplyMatrices(k.matrixWorld,R.matrix),R.matrixWorldInverse.copy(R.matrixWorld).invert()}this.updateCamera=function(R){if(s===null)return;let k=R.near,J=R.far;d.texture!==null&&(d.depthNear>0&&(k=d.depthNear),d.depthFar>0&&(J=d.depthFar)),K.near=S.near=w.near=k,K.far=S.far=w.far=J,(B!==K.near||A!==K.far)&&(s.updateRenderState({depthNear:K.near,depthFar:K.far}),B=K.near,A=K.far),K.layers.mask=R.layers.mask|6,w.layers.mask=K.layers.mask&3,S.layers.mask=K.layers.mask&5;let j=R.parent,tt=K.cameras;Z(K,j);for(let lt=0;lt<tt.length;lt++)Z(tt[lt],j);tt.length===2?G(K,w,S):K.projectionMatrix.copy(w.projectionMatrix),et(R,K,j)};function et(R,k,J){J===null?R.matrix.copy(k.matrixWorld):(R.matrix.copy(J.matrixWorld),R.matrix.invert(),R.matrix.multiply(k.matrixWorld)),R.matrix.decompose(R.position,R.quaternion,R.scale),R.updateMatrixWorld(!0),R.projectionMatrix.copy(k.projectionMatrix),R.projectionMatrixInverse.copy(k.projectionMatrixInverse),R.isPerspectiveCamera&&(R.fov=Er*2*Math.atan(1/R.projectionMatrix.elements[5]),R.zoom=1)}this.getCamera=function(){return K},this.getFoveation=function(){if(!(m===null&&p===null))return l},this.setFoveation=function(R){l=R,m!==null&&(m.fixedFoveation=R),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=R)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(K)},this.getCameraTexture=function(R){return h[R]};let pt=null;function $(R,k){if(u=k.getViewerPose(c||o),g=k,u!==null){let J=u.views;p!==null&&(t.setRenderTargetFramebuffer(y,p.framebuffer),t.setRenderTarget(y));let j=!1;J.length!==K.cameras.length&&(K.cameras.length=0,j=!0);for(let C=0;C<J.length;C++){let bt=J[C],xt=null;if(p!==null)xt=p.getViewport(bt);else{let Lt=f.getViewSubImage(m,bt);xt=Lt.viewport,C===0&&(t.setRenderTargetTextures(y,Lt.colorTexture,Lt.depthStencilTexture),t.setRenderTarget(y))}let At=L[C];At===void 0&&(At=new cn,At.layers.enable(C),At.viewport=new He,L[C]=At),At.matrix.fromArray(bt.transform.matrix),At.matrix.decompose(At.position,At.quaternion,At.scale),At.projectionMatrix.fromArray(bt.projectionMatrix),At.projectionMatrixInverse.copy(At.projectionMatrix).invert(),At.viewport.set(xt.x,xt.y,xt.width,xt.height),C===0&&(K.matrix.copy(At.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale)),j===!0&&K.cameras.push(At)}let tt=s.enabledFeatures;if(tt&&tt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){f=n.getBinding();let C=f.getDepthInformation(J[0]);C&&C.isValid&&C.texture&&d.init(C,s.renderState)}if(tt&&tt.includes("camera-access")&&_){t.state.unbindTexture(),f=n.getBinding();for(let C=0;C<J.length;C++){let bt=J[C].camera;if(bt){let xt=h[bt];xt||(xt=new go,h[bt]=xt);let At=f.getCameraImage(bt);xt.sourceTexture=At}}}}for(let J=0;J<E.length;J++){let j=T[J],tt=E[J];j!==null&&tt!==void 0&&tt.update(j,k,c||o)}pt&&pt(R,k),k.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:k}),g=null}let nt=new _d;nt.setAnimationLoop($),this.setAnimationLoop=function(R){pt=R},this.dispose=function(){}}},Ys=new Vn,U1=new Le;function N1(i,t){function e(d,h){d.matrixAutoUpdate===!0&&d.updateMatrix(),h.value.copy(d.matrix)}function n(d,h){h.color.getRGB(d.fogColor.value,Vl(i)),h.isFog?(d.fogNear.value=h.near,d.fogFar.value=h.far):h.isFogExp2&&(d.fogDensity.value=h.density)}function s(d,h,v,x,y){h.isMeshBasicMaterial||h.isMeshLambertMaterial?r(d,h):h.isMeshToonMaterial?(r(d,h),f(d,h)):h.isMeshPhongMaterial?(r(d,h),u(d,h)):h.isMeshStandardMaterial?(r(d,h),m(d,h),h.isMeshPhysicalMaterial&&p(d,h,y)):h.isMeshMatcapMaterial?(r(d,h),g(d,h)):h.isMeshDepthMaterial?r(d,h):h.isMeshDistanceMaterial?(r(d,h),_(d,h)):h.isMeshNormalMaterial?r(d,h):h.isLineBasicMaterial?(o(d,h),h.isLineDashedMaterial&&a(d,h)):h.isPointsMaterial?l(d,h,v,x):h.isSpriteMaterial?c(d,h):h.isShadowMaterial?(d.color.value.copy(h.color),d.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function r(d,h){d.opacity.value=h.opacity,h.color&&d.diffuse.value.copy(h.color),h.emissive&&d.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(d.map.value=h.map,e(h.map,d.mapTransform)),h.alphaMap&&(d.alphaMap.value=h.alphaMap,e(h.alphaMap,d.alphaMapTransform)),h.bumpMap&&(d.bumpMap.value=h.bumpMap,e(h.bumpMap,d.bumpMapTransform),d.bumpScale.value=h.bumpScale,h.side===en&&(d.bumpScale.value*=-1)),h.normalMap&&(d.normalMap.value=h.normalMap,e(h.normalMap,d.normalMapTransform),d.normalScale.value.copy(h.normalScale),h.side===en&&d.normalScale.value.negate()),h.displacementMap&&(d.displacementMap.value=h.displacementMap,e(h.displacementMap,d.displacementMapTransform),d.displacementScale.value=h.displacementScale,d.displacementBias.value=h.displacementBias),h.emissiveMap&&(d.emissiveMap.value=h.emissiveMap,e(h.emissiveMap,d.emissiveMapTransform)),h.specularMap&&(d.specularMap.value=h.specularMap,e(h.specularMap,d.specularMapTransform)),h.alphaTest>0&&(d.alphaTest.value=h.alphaTest);let v=t.get(h),x=v.envMap,y=v.envMapRotation;x&&(d.envMap.value=x,Ys.copy(y),Ys.x*=-1,Ys.y*=-1,Ys.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Ys.y*=-1,Ys.z*=-1),d.envMapRotation.value.setFromMatrix4(U1.makeRotationFromEuler(Ys)),d.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,d.reflectivity.value=h.reflectivity,d.ior.value=h.ior,d.refractionRatio.value=h.refractionRatio),h.lightMap&&(d.lightMap.value=h.lightMap,d.lightMapIntensity.value=h.lightMapIntensity,e(h.lightMap,d.lightMapTransform)),h.aoMap&&(d.aoMap.value=h.aoMap,d.aoMapIntensity.value=h.aoMapIntensity,e(h.aoMap,d.aoMapTransform))}function o(d,h){d.diffuse.value.copy(h.color),d.opacity.value=h.opacity,h.map&&(d.map.value=h.map,e(h.map,d.mapTransform))}function a(d,h){d.dashSize.value=h.dashSize,d.totalSize.value=h.dashSize+h.gapSize,d.scale.value=h.scale}function l(d,h,v,x){d.diffuse.value.copy(h.color),d.opacity.value=h.opacity,d.size.value=h.size*v,d.scale.value=x*.5,h.map&&(d.map.value=h.map,e(h.map,d.uvTransform)),h.alphaMap&&(d.alphaMap.value=h.alphaMap,e(h.alphaMap,d.alphaMapTransform)),h.alphaTest>0&&(d.alphaTest.value=h.alphaTest)}function c(d,h){d.diffuse.value.copy(h.color),d.opacity.value=h.opacity,d.rotation.value=h.rotation,h.map&&(d.map.value=h.map,e(h.map,d.mapTransform)),h.alphaMap&&(d.alphaMap.value=h.alphaMap,e(h.alphaMap,d.alphaMapTransform)),h.alphaTest>0&&(d.alphaTest.value=h.alphaTest)}function u(d,h){d.specular.value.copy(h.specular),d.shininess.value=Math.max(h.shininess,1e-4)}function f(d,h){h.gradientMap&&(d.gradientMap.value=h.gradientMap)}function m(d,h){d.metalness.value=h.metalness,h.metalnessMap&&(d.metalnessMap.value=h.metalnessMap,e(h.metalnessMap,d.metalnessMapTransform)),d.roughness.value=h.roughness,h.roughnessMap&&(d.roughnessMap.value=h.roughnessMap,e(h.roughnessMap,d.roughnessMapTransform)),h.envMap&&(d.envMapIntensity.value=h.envMapIntensity)}function p(d,h,v){d.ior.value=h.ior,h.sheen>0&&(d.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),d.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(d.sheenColorMap.value=h.sheenColorMap,e(h.sheenColorMap,d.sheenColorMapTransform)),h.sheenRoughnessMap&&(d.sheenRoughnessMap.value=h.sheenRoughnessMap,e(h.sheenRoughnessMap,d.sheenRoughnessMapTransform))),h.clearcoat>0&&(d.clearcoat.value=h.clearcoat,d.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(d.clearcoatMap.value=h.clearcoatMap,e(h.clearcoatMap,d.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,e(h.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(d.clearcoatNormalMap.value=h.clearcoatNormalMap,e(h.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===en&&d.clearcoatNormalScale.value.negate())),h.dispersion>0&&(d.dispersion.value=h.dispersion),h.iridescence>0&&(d.iridescence.value=h.iridescence,d.iridescenceIOR.value=h.iridescenceIOR,d.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],d.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(d.iridescenceMap.value=h.iridescenceMap,e(h.iridescenceMap,d.iridescenceMapTransform)),h.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=h.iridescenceThicknessMap,e(h.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),h.transmission>0&&(d.transmission.value=h.transmission,d.transmissionSamplerMap.value=v.texture,d.transmissionSamplerSize.value.set(v.width,v.height),h.transmissionMap&&(d.transmissionMap.value=h.transmissionMap,e(h.transmissionMap,d.transmissionMapTransform)),d.thickness.value=h.thickness,h.thicknessMap&&(d.thicknessMap.value=h.thicknessMap,e(h.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=h.attenuationDistance,d.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(d.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(d.anisotropyMap.value=h.anisotropyMap,e(h.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=h.specularIntensity,d.specularColor.value.copy(h.specularColor),h.specularColorMap&&(d.specularColorMap.value=h.specularColorMap,e(h.specularColorMap,d.specularColorMapTransform)),h.specularIntensityMap&&(d.specularIntensityMap.value=h.specularIntensityMap,e(h.specularIntensityMap,d.specularIntensityMapTransform))}function g(d,h){h.matcap&&(d.matcap.value=h.matcap)}function _(d,h){let v=t.get(h).light;d.referencePosition.value.setFromMatrixPosition(v.matrixWorld),d.nearDistance.value=v.shadow.camera.near,d.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function F1(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,x){let y=x.program;n.uniformBlockBinding(v,y)}function c(v,x){let y=s[v.id];y===void 0&&(g(v),y=u(v),s[v.id]=y,v.addEventListener("dispose",d));let E=x.program;n.updateUBOMapping(v,E);let T=t.render.frame;r[v.id]!==T&&(m(v),r[v.id]=T)}function u(v){let x=f();v.__bindingPointIndex=x;let y=i.createBuffer(),E=v.__size,T=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,E,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,y),y}function f(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function m(v){let x=s[v.id],y=v.uniforms,E=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let T=0,P=y.length;T<P;T++){let z=Array.isArray(y[T])?y[T]:[y[T]];for(let w=0,S=z.length;w<S;w++){let L=z[w];if(p(L,T,w,E)===!0){let K=L.__offset,B=Array.isArray(L.value)?L.value:[L.value],A=0;for(let D=0;D<B.length;D++){let U=B[D],Y=_(U);typeof U=="number"||typeof U=="boolean"?(L.__data[0]=U,i.bufferSubData(i.UNIFORM_BUFFER,K+A,L.__data)):U.isMatrix3?(L.__data[0]=U.elements[0],L.__data[1]=U.elements[1],L.__data[2]=U.elements[2],L.__data[3]=0,L.__data[4]=U.elements[3],L.__data[5]=U.elements[4],L.__data[6]=U.elements[5],L.__data[7]=0,L.__data[8]=U.elements[6],L.__data[9]=U.elements[7],L.__data[10]=U.elements[8],L.__data[11]=0):(U.toArray(L.__data,A),A+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,K,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(v,x,y,E){let T=v.value,P=x+"_"+y;if(E[P]===void 0)return typeof T=="number"||typeof T=="boolean"?E[P]=T:E[P]=T.clone(),!0;{let z=E[P];if(typeof T=="number"||typeof T=="boolean"){if(z!==T)return E[P]=T,!0}else if(z.equals(T)===!1)return z.copy(T),!0}return!1}function g(v){let x=v.uniforms,y=0,E=16;for(let P=0,z=x.length;P<z;P++){let w=Array.isArray(x[P])?x[P]:[x[P]];for(let S=0,L=w.length;S<L;S++){let K=w[S],B=Array.isArray(K.value)?K.value:[K.value];for(let A=0,D=B.length;A<D;A++){let U=B[A],Y=_(U),I=y%E,F=I%Y.boundary,G=I+F;y+=F,G!==0&&E-G<Y.storage&&(y+=E-G),K.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),K.__offset=y,y+=Y.storage}}}let T=y%E;return T>0&&(y+=E-T),v.__size=y,v.__cache={},this}function _(v){let x={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(x.boundary=4,x.storage=4):v.isVector2?(x.boundary=8,x.storage=8):v.isVector3||v.isColor?(x.boundary=16,x.storage=12):v.isVector4?(x.boundary=16,x.storage=16):v.isMatrix3?(x.boundary=48,x.storage=48):v.isMatrix4?(x.boundary=64,x.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),x}function d(v){let x=v.target;x.removeEventListener("dispose",d);let y=o.indexOf(x.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function h(){for(let v in s)i.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:l,update:c,dispose:h}}var zr=class{constructor(t={}){let{canvas:e=Gu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:m=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let g=new Uint32Array(4),_=new Int32Array(4),d=null,h=null,v=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ni,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,E=!1;this._outputColorSpace=Mn;let T=0,P=0,z=null,w=-1,S=null,L=new He,K=new He,B=null,A=new Ce(0),D=0,U=e.width,Y=e.height,I=1,F=null,G=null,Z=new He(0,0,U,Y),et=new He(0,0,U,Y),pt=!1,$=new Rr,nt=!1,R=!1,k=new Le,J=new ut,j=new He,tt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},lt=!1;function mt(){return z===null?I:1}let C=n;function bt(b,H){return e.getContext(b,H)}try{let b={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",Vt,!1),e.addEventListener("webglcontextrestored",Kt,!1),e.addEventListener("webglcontextcreationerror",Ft,!1),C===null){let H="webgl2";if(C=bt(H,b),C===null)throw bt(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let xt,At,Lt,he,It,Jt,Me,_e,N,M,at,yt,St,gt,Zt,Ut,ee,jt,Dt,kt,re,te,Ot,ce;function X(){xt=new tg(C),xt.init(),te=new I1(C,xt),At=new Ym(C,xt,t,te),Lt=new R1(C,xt),At.reversedDepthBuffer&&m&&Lt.buffers.depth.setReversed(!0),he=new ig(C),It=new g1,Jt=new P1(C,xt,Lt,It,At,te,he),Me=new Km(y),_e=new Qm(y),N=new lp(C),Ot=new Xm(C,N),M=new eg(C,N,he,Ot),at=new rg(C,M,N,he),Dt=new sg(C,At,Jt),Ut=new Zm(It),yt=new m1(y,Me,_e,xt,At,Ot,Ut),St=new N1(y,It),gt=new x1,Zt=new w1(xt),jt=new Wm(y,Me,_e,Lt,at,p,l),ee=new A1(y,at,At),ce=new F1(C,he,At,Lt),kt=new qm(C,xt,he),re=new ng(C,xt,he),he.programs=yt.programs,y.capabilities=At,y.extensions=xt,y.properties=It,y.renderLists=gt,y.shadowMap=ee,y.state=Lt,y.info=he}X();let Nt=new sh(y,C);this.xr=Nt,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let b=xt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=xt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return I},this.setPixelRatio=function(b){b!==void 0&&(I=b,this.setSize(U,Y,!1))},this.getSize=function(b){return b.set(U,Y)},this.setSize=function(b,H,rt=!0){if(Nt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=b,Y=H,e.width=Math.floor(b*I),e.height=Math.floor(H*I),rt===!0&&(e.style.width=b+"px",e.style.height=H+"px"),this.setViewport(0,0,b,H)},this.getDrawingBufferSize=function(b){return b.set(U*I,Y*I).floor()},this.setDrawingBufferSize=function(b,H,rt){U=b,Y=H,I=rt,e.width=Math.floor(b*rt),e.height=Math.floor(H*rt),this.setViewport(0,0,b,H)},this.getCurrentViewport=function(b){return b.copy(L)},this.getViewport=function(b){return b.copy(Z)},this.setViewport=function(b,H,rt,it){b.isVector4?Z.set(b.x,b.y,b.z,b.w):Z.set(b,H,rt,it),Lt.viewport(L.copy(Z).multiplyScalar(I).round())},this.getScissor=function(b){return b.copy(et)},this.setScissor=function(b,H,rt,it){b.isVector4?et.set(b.x,b.y,b.z,b.w):et.set(b,H,rt,it),Lt.scissor(K.copy(et).multiplyScalar(I).round())},this.getScissorTest=function(){return pt},this.setScissorTest=function(b){Lt.setScissorTest(pt=b)},this.setOpaqueSort=function(b){F=b},this.setTransparentSort=function(b){G=b},this.getClearColor=function(b){return b.copy(jt.getClearColor())},this.setClearColor=function(){jt.setClearColor(...arguments)},this.getClearAlpha=function(){return jt.getClearAlpha()},this.setClearAlpha=function(){jt.setClearAlpha(...arguments)},this.clear=function(b=!0,H=!0,rt=!0){let it=0;if(b){let W=!1;if(z!==null){let vt=z.texture.format;W=vt===Ha||vt===Va||vt===ka}if(W){let vt=z.texture.type,Pt=vt===Xn||vt===fi||vt===Dr||vt===Lr||vt===Ba||vt===za,Xt=jt.getClearColor(),Wt=jt.getClearAlpha(),se=Xt.r,ie=Xt.g,ne=Xt.b;Pt?(g[0]=se,g[1]=ie,g[2]=ne,g[3]=Wt,C.clearBufferuiv(C.COLOR,0,g)):(_[0]=se,_[1]=ie,_[2]=ne,_[3]=Wt,C.clearBufferiv(C.COLOR,0,_))}else it|=C.COLOR_BUFFER_BIT}H&&(it|=C.DEPTH_BUFFER_BIT),rt&&(it|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(it)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Vt,!1),e.removeEventListener("webglcontextrestored",Kt,!1),e.removeEventListener("webglcontextcreationerror",Ft,!1),jt.dispose(),gt.dispose(),Zt.dispose(),It.dispose(),Me.dispose(),_e.dispose(),at.dispose(),Ot.dispose(),ce.dispose(),yt.dispose(),Nt.dispose(),Nt.removeEventListener("sessionstart",st),Nt.removeEventListener("sessionend",dt),ht.stop()};function Vt(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function Kt(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let b=he.autoReset,H=ee.enabled,rt=ee.autoUpdate,it=ee.needsUpdate,W=ee.type;X(),he.autoReset=b,ee.enabled=H,ee.autoUpdate=rt,ee.needsUpdate=it,ee.type=W}function Ft(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function wt(b){let H=b.target;H.removeEventListener("dispose",wt),Qt(H)}function Qt(b){pe(b),It.remove(b)}function pe(b){let H=It.get(b).programs;H!==void 0&&(H.forEach(function(rt){yt.releaseProgram(rt)}),b.isShaderMaterial&&yt.releaseShaderCache(b))}this.renderBufferDirect=function(b,H,rt,it,W,vt){H===null&&(H=tt);let Pt=W.isMesh&&W.matrixWorld.determinant()<0,Xt=Rt(b,H,rt,it,W);Lt.setMaterial(it,Pt);let Wt=rt.index,se=1;if(it.wireframe===!0){if(Wt=M.getWireframeAttribute(rt),Wt===void 0)return;se=2}let ie=rt.drawRange,ne=rt.attributes.position,ge=ie.start*se,xe=(ie.start+ie.count)*se;vt!==null&&(ge=Math.max(ge,vt.start*se),xe=Math.min(xe,(vt.start+vt.count)*se)),Wt!==null?(ge=Math.max(ge,0),xe=Math.min(xe,Wt.count)):ne!=null&&(ge=Math.max(ge,0),xe=Math.min(xe,ne.count));let We=xe-ge;if(We<0||We===1/0)return;Ot.setup(W,it,Xt,rt,Wt);let Oe,De=kt;if(Wt!==null&&(Oe=N.get(Wt),De=re,De.setIndex(Oe)),W.isMesh)it.wireframe===!0?(Lt.setLineWidth(it.wireframeLinewidth*mt()),De.setMode(C.LINES)):De.setMode(C.TRIANGLES);else if(W.isLine){let ue=it.linewidth;ue===void 0&&(ue=1),Lt.setLineWidth(ue*mt()),W.isLineSegments?De.setMode(C.LINES):W.isLineLoop?De.setMode(C.LINE_LOOP):De.setMode(C.LINE_STRIP)}else W.isPoints?De.setMode(C.POINTS):W.isSprite&&De.setMode(C.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)Tr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),De.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(xt.get("WEBGL_multi_draw"))De.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let ue=W._multiDrawStarts,Ve=W._multiDrawCounts,Pe=W._multiDrawCount,On=Wt?N.get(Wt).bytesPerElement:1,lr=It.get(it).currentProgram.getUniforms();for(let Bn=0;Bn<Pe;Bn++)lr.setValue(C,"_gl_DrawID",Bn),De.render(ue[Bn]/On,Ve[Bn])}else if(W.isInstancedMesh)De.renderInstances(ge,We,W.count);else if(rt.isInstancedBufferGeometry){let ue=rt._maxInstanceCount!==void 0?rt._maxInstanceCount:1/0,Ve=Math.min(rt.instanceCount,ue);De.renderInstances(ge,We,Ve)}else De.render(ge,We)};function q(b,H,rt){b.transparent===!0&&b.side===_n&&b.forceSinglePass===!1?(b.side=en,b.needsUpdate=!0,_t(b,H,rt),b.side=si,b.needsUpdate=!0,_t(b,H,rt),b.side=_n):_t(b,H,rt)}this.compile=function(b,H,rt=null){rt===null&&(rt=b),h=Zt.get(rt),h.init(H),x.push(h),rt.traverseVisible(function(W){W.isLight&&W.layers.test(H.layers)&&(h.pushLight(W),W.castShadow&&h.pushShadow(W))}),b!==rt&&b.traverseVisible(function(W){W.isLight&&W.layers.test(H.layers)&&(h.pushLight(W),W.castShadow&&h.pushShadow(W))}),h.setupLights();let it=new Set;return b.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let vt=W.material;if(vt)if(Array.isArray(vt))for(let Pt=0;Pt<vt.length;Pt++){let Xt=vt[Pt];q(Xt,rt,W),it.add(Xt)}else q(vt,rt,W),it.add(vt)}),h=x.pop(),it},this.compileAsync=function(b,H,rt=null){let it=this.compile(b,H,rt);return new Promise(W=>{function vt(){if(it.forEach(function(Pt){It.get(Pt).currentProgram.isReady()&&it.delete(Pt)}),it.size===0){W(b);return}setTimeout(vt,10)}xt.get("KHR_parallel_shader_compile")!==null?vt():setTimeout(vt,10)})};let V=null;function ot(b){V&&V(b)}function st(){ht.stop()}function dt(){ht.start()}let ht=new _d;ht.setAnimationLoop(ot),typeof self<"u"&&ht.setContext(self),this.setAnimationLoop=function(b){V=b,Nt.setAnimationLoop(b),b===null?ht.stop():ht.start()},Nt.addEventListener("sessionstart",st),Nt.addEventListener("sessionend",dt),this.render=function(b,H){/*__cantus3d__*/if(typeof window!=="undefined"&&window.__cantus3dMount)window.__cantus3dMount(b,H,this);if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),Nt.enabled===!0&&Nt.isPresenting===!0&&(Nt.cameraAutoUpdate===!0&&Nt.updateCamera(H),H=Nt.getCamera()),b.isScene===!0&&b.onBeforeRender(y,b,H,z),h=Zt.get(b,x.length),h.init(H),x.push(h),k.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),$.setFromProjectionMatrix(k,ii,H.reversedDepth),R=this.localClippingEnabled,nt=Ut.init(this.clippingPlanes,R),d=gt.get(b,v.length),d.init(),v.push(d),Nt.enabled===!0&&Nt.isPresenting===!0){let vt=y.xr.getDepthSensingMesh();vt!==null&&O(vt,H,-1/0,y.sortObjects)}O(b,H,0,y.sortObjects),d.finish(),y.sortObjects===!0&&d.sort(F,G),lt=Nt.enabled===!1||Nt.isPresenting===!1||Nt.hasDepthSensing()===!1,lt&&jt.addToRenderList(d,b),this.info.render.frame++,nt===!0&&Ut.beginShadows();let rt=h.state.shadowsArray;ee.render(rt,b,H),nt===!0&&Ut.endShadows(),this.info.autoReset===!0&&this.info.reset();let it=d.opaque,W=d.transmissive;if(h.setupLights(),H.isArrayCamera){let vt=H.cameras;if(W.length>0)for(let Pt=0,Xt=vt.length;Pt<Xt;Pt++){let Wt=vt[Pt];ft(it,W,b,Wt)}lt&&jt.render(b);for(let Pt=0,Xt=vt.length;Pt<Xt;Pt++){let Wt=vt[Pt];Q(d,b,Wt,Wt.viewport)}}else W.length>0&&ft(it,W,b,H),lt&&jt.render(b),Q(d,b,H);z!==null&&P===0&&(Jt.updateMultisampleRenderTarget(z),Jt.updateRenderTargetMipmap(z)),b.isScene===!0&&b.onAfterRender(y,b,H),Ot.resetDefaultState(),w=-1,S=null,x.pop(),x.length>0?(h=x[x.length-1],nt===!0&&Ut.setGlobalState(y.clippingPlanes,h.state.camera)):h=null,v.pop(),v.length>0?d=v[v.length-1]:d=null};function O(b,H,rt,it){if(b.visible===!1)return;if(b.layers.test(H.layers)){if(b.isGroup)rt=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(H);else if(b.isLight)h.pushLight(b),b.castShadow&&h.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||$.intersectsSprite(b)){it&&j.setFromMatrixPosition(b.matrixWorld).applyMatrix4(k);let Pt=at.update(b),Xt=b.material;Xt.visible&&d.push(b,Pt,Xt,rt,j.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||$.intersectsObject(b))){let Pt=at.update(b),Xt=b.material;if(it&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),j.copy(b.boundingSphere.center)):(Pt.boundingSphere===null&&Pt.computeBoundingSphere(),j.copy(Pt.boundingSphere.center)),j.applyMatrix4(b.matrixWorld).applyMatrix4(k)),Array.isArray(Xt)){let Wt=Pt.groups;for(let se=0,ie=Wt.length;se<ie;se++){let ne=Wt[se],ge=Xt[ne.materialIndex];ge&&ge.visible&&d.push(b,Pt,ge,rt,j.z,ne)}}else Xt.visible&&d.push(b,Pt,Xt,rt,j.z,null)}}let vt=b.children;for(let Pt=0,Xt=vt.length;Pt<Xt;Pt++)O(vt[Pt],H,rt,it)}function Q(b,H,rt,it){let W=b.opaque,vt=b.transmissive,Pt=b.transparent;h.setupLightsView(rt),nt===!0&&Ut.setGlobalState(y.clippingPlanes,rt),it&&Lt.viewport(L.copy(it)),W.length>0&&Mt(W,H,rt),vt.length>0&&Mt(vt,H,rt),Pt.length>0&&Mt(Pt,H,rt),Lt.buffers.depth.setTest(!0),Lt.buffers.depth.setMask(!0),Lt.buffers.color.setMask(!0),Lt.setPolygonOffset(!1)}function ft(b,H,rt,it){if((rt.isScene===!0?rt.overrideMaterial:null)!==null)return;h.state.transmissionRenderTarget[it.id]===void 0&&(h.state.transmissionRenderTarget[it.id]=new jn(1,1,{generateMipmaps:!0,type:xt.has("EXT_color_buffer_half_float")||xt.has("EXT_color_buffer_float")?ls:Xn,minFilter:Wn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ie.workingColorSpace}));let vt=h.state.transmissionRenderTarget[it.id],Pt=it.viewport||L;vt.setSize(Pt.z*y.transmissionResolutionScale,Pt.w*y.transmissionResolutionScale);let Xt=y.getRenderTarget(),Wt=y.getActiveCubeFace(),se=y.getActiveMipmapLevel();y.setRenderTarget(vt),y.getClearColor(A),D=y.getClearAlpha(),D<1&&y.setClearColor(16777215,.5),y.clear(),lt&&jt.render(rt);let ie=y.toneMapping;y.toneMapping=Ni;let ne=it.viewport;if(it.viewport!==void 0&&(it.viewport=void 0),h.setupLightsView(it),nt===!0&&Ut.setGlobalState(y.clippingPlanes,it),Mt(b,rt,it),Jt.updateMultisampleRenderTarget(vt),Jt.updateRenderTargetMipmap(vt),xt.has("WEBGL_multisampled_render_to_texture")===!1){let ge=!1;for(let xe=0,We=H.length;xe<We;xe++){let Oe=H[xe],De=Oe.object,ue=Oe.geometry,Ve=Oe.material,Pe=Oe.group;if(Ve.side===_n&&De.layers.test(it.layers)){let On=Ve.side;Ve.side=en,Ve.needsUpdate=!0,Et(De,rt,it,ue,Ve,Pe),Ve.side=On,Ve.needsUpdate=!0,ge=!0}}ge===!0&&(Jt.updateMultisampleRenderTarget(vt),Jt.updateRenderTargetMipmap(vt))}y.setRenderTarget(Xt,Wt,se),y.setClearColor(A,D),ne!==void 0&&(it.viewport=ne),y.toneMapping=ie}function Mt(b,H,rt){let it=H.isScene===!0?H.overrideMaterial:null;for(let W=0,vt=b.length;W<vt;W++){let Pt=b[W],Xt=Pt.object,Wt=Pt.geometry,se=Pt.group,ie=Pt.material;ie.allowOverride===!0&&it!==null&&(ie=it),Xt.layers.test(rt.layers)&&Et(Xt,H,rt,Wt,ie,se)}}function Et(b,H,rt,it,W,vt){b.onBeforeRender(y,H,rt,it,W,vt),b.modelViewMatrix.multiplyMatrices(rt.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),W.onBeforeRender(y,H,rt,it,b,vt),W.transparent===!0&&W.side===_n&&W.forceSinglePass===!1?(W.side=en,W.needsUpdate=!0,y.renderBufferDirect(rt,H,it,W,b,vt),W.side=si,W.needsUpdate=!0,y.renderBufferDirect(rt,H,it,W,b,vt),W.side=_n):y.renderBufferDirect(rt,H,it,W,b,vt),b.onAfterRender(y,H,rt,it,W,vt)}function _t(b,H,rt){H.isScene!==!0&&(H=tt);let it=It.get(b),W=h.state.lights,vt=h.state.shadowsArray,Pt=W.state.version,Xt=yt.getParameters(b,W.state,vt,H,rt),Wt=yt.getProgramCacheKey(Xt),se=it.programs;it.environment=b.isMeshStandardMaterial?H.environment:null,it.fog=H.fog,it.envMap=(b.isMeshStandardMaterial?_e:Me).get(b.envMap||it.environment),it.envMapRotation=it.environment!==null&&b.envMap===null?H.environmentRotation:b.envMapRotation,se===void 0&&(b.addEventListener("dispose",wt),se=new Map,it.programs=se);let ie=se.get(Wt);if(ie!==void 0){if(it.currentProgram===ie&&it.lightsStateVersion===Pt)return ct(b,Xt),ie}else Xt.uniforms=yt.getUniforms(b),b.onBeforeCompile(Xt,y),ie=yt.acquireProgram(Xt,Wt),se.set(Wt,ie),it.uniforms=Xt.uniforms;let ne=it.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(ne.clippingPlanes=Ut.uniform),ct(b,Xt),it.needsLights=oe(b),it.lightsStateVersion=Pt,it.needsLights&&(ne.ambientLightColor.value=W.state.ambient,ne.lightProbe.value=W.state.probe,ne.directionalLights.value=W.state.directional,ne.directionalLightShadows.value=W.state.directionalShadow,ne.spotLights.value=W.state.spot,ne.spotLightShadows.value=W.state.spotShadow,ne.rectAreaLights.value=W.state.rectArea,ne.ltc_1.value=W.state.rectAreaLTC1,ne.ltc_2.value=W.state.rectAreaLTC2,ne.pointLights.value=W.state.point,ne.pointLightShadows.value=W.state.pointShadow,ne.hemisphereLights.value=W.state.hemi,ne.directionalShadowMap.value=W.state.directionalShadowMap,ne.directionalShadowMatrix.value=W.state.directionalShadowMatrix,ne.spotShadowMap.value=W.state.spotShadowMap,ne.spotLightMatrix.value=W.state.spotLightMatrix,ne.spotLightMap.value=W.state.spotLightMap,ne.pointShadowMap.value=W.state.pointShadowMap,ne.pointShadowMatrix.value=W.state.pointShadowMatrix),it.currentProgram=ie,it.uniformsList=null,ie}function Ct(b){if(b.uniformsList===null){let H=b.currentProgram.getUniforms();b.uniformsList=Br.seqWithValue(H.seq,b.uniforms)}return b.uniformsList}function ct(b,H){let rt=It.get(b);rt.outputColorSpace=H.outputColorSpace,rt.batching=H.batching,rt.batchingColor=H.batchingColor,rt.instancing=H.instancing,rt.instancingColor=H.instancingColor,rt.instancingMorph=H.instancingMorph,rt.skinning=H.skinning,rt.morphTargets=H.morphTargets,rt.morphNormals=H.morphNormals,rt.morphColors=H.morphColors,rt.morphTargetsCount=H.morphTargetsCount,rt.numClippingPlanes=H.numClippingPlanes,rt.numIntersection=H.numClipIntersection,rt.vertexAlphas=H.vertexAlphas,rt.vertexTangents=H.vertexTangents,rt.toneMapping=H.toneMapping}function Rt(b,H,rt,it,W){H.isScene!==!0&&(H=tt),Jt.resetTextureUnits();let vt=H.fog,Pt=it.isMeshStandardMaterial?H.environment:null,Xt=z===null?y.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:As,Wt=(it.isMeshStandardMaterial?_e:Me).get(it.envMap||Pt),se=it.vertexColors===!0&&!!rt.attributes.color&&rt.attributes.color.itemSize===4,ie=!!rt.attributes.tangent&&(!!it.normalMap||it.anisotropy>0),ne=!!rt.morphAttributes.position,ge=!!rt.morphAttributes.normal,xe=!!rt.morphAttributes.color,We=Ni;it.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(We=y.toneMapping);let Oe=rt.morphAttributes.position||rt.morphAttributes.normal||rt.morphAttributes.color,De=Oe!==void 0?Oe.length:0,ue=It.get(it),Ve=h.state.lights;if(nt===!0&&(R===!0||b!==S)){let vn=b===S&&it.id===w;Ut.setState(it,b,vn)}let Pe=!1;it.version===ue.__version?(ue.needsLights&&ue.lightsStateVersion!==Ve.state.version||ue.outputColorSpace!==Xt||W.isBatchedMesh&&ue.batching===!1||!W.isBatchedMesh&&ue.batching===!0||W.isBatchedMesh&&ue.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&ue.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&ue.instancing===!1||!W.isInstancedMesh&&ue.instancing===!0||W.isSkinnedMesh&&ue.skinning===!1||!W.isSkinnedMesh&&ue.skinning===!0||W.isInstancedMesh&&ue.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&ue.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&ue.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&ue.instancingMorph===!1&&W.morphTexture!==null||ue.envMap!==Wt||it.fog===!0&&ue.fog!==vt||ue.numClippingPlanes!==void 0&&(ue.numClippingPlanes!==Ut.numPlanes||ue.numIntersection!==Ut.numIntersection)||ue.vertexAlphas!==se||ue.vertexTangents!==ie||ue.morphTargets!==ne||ue.morphNormals!==ge||ue.morphColors!==xe||ue.toneMapping!==We||ue.morphTargetsCount!==De)&&(Pe=!0):(Pe=!0,ue.__version=it.version);let On=ue.currentProgram;Pe===!0&&(On=_t(it,H,W));let lr=!1,Bn=!1,to=!1,Ke=On.getUniforms(),Kn=ue.uniforms;if(Lt.useProgram(On.program)&&(lr=!0,Bn=!0,to=!0),it.id!==w&&(w=it.id,Bn=!0),lr||S!==b){Lt.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),Ke.setValue(C,"projectionMatrix",b.projectionMatrix),Ke.setValue(C,"viewMatrix",b.matrixWorldInverse);let Tn=Ke.map.cameraPosition;Tn!==void 0&&Tn.setValue(C,J.setFromMatrixPosition(b.matrixWorld)),At.logarithmicDepthBuffer&&Ke.setValue(C,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(it.isMeshPhongMaterial||it.isMeshToonMaterial||it.isMeshLambertMaterial||it.isMeshBasicMaterial||it.isMeshStandardMaterial||it.isShaderMaterial)&&Ke.setValue(C,"isOrthographic",b.isOrthographicCamera===!0),S!==b&&(S=b,Bn=!0,to=!0)}if(W.isSkinnedMesh){Ke.setOptional(C,W,"bindMatrix"),Ke.setOptional(C,W,"bindMatrixInverse");let vn=W.skeleton;vn&&(vn.boneTexture===null&&vn.computeBoneTexture(),Ke.setValue(C,"boneTexture",vn.boneTexture,Jt))}W.isBatchedMesh&&(Ke.setOptional(C,W,"batchingTexture"),Ke.setValue(C,"batchingTexture",W._matricesTexture,Jt),Ke.setOptional(C,W,"batchingIdTexture"),Ke.setValue(C,"batchingIdTexture",W._indirectTexture,Jt),Ke.setOptional(C,W,"batchingColorTexture"),W._colorsTexture!==null&&Ke.setValue(C,"batchingColorTexture",W._colorsTexture,Jt));let Jn=rt.morphAttributes;if((Jn.position!==void 0||Jn.normal!==void 0||Jn.color!==void 0)&&Dt.update(W,rt,On),(Bn||ue.receiveShadow!==W.receiveShadow)&&(ue.receiveShadow=W.receiveShadow,Ke.setValue(C,"receiveShadow",W.receiveShadow)),it.isMeshGouraudMaterial&&it.envMap!==null&&(Kn.envMap.value=Wt,Kn.flipEnvMap.value=Wt.isCubeTexture&&Wt.isRenderTargetTexture===!1?-1:1),it.isMeshStandardMaterial&&it.envMap===null&&H.environment!==null&&(Kn.envMapIntensity.value=H.environmentIntensity),Bn&&(Ke.setValue(C,"toneMappingExposure",y.toneMappingExposure),ue.needsLights&&Ht(Kn,to),vt&&it.fog===!0&&St.refreshFogUniforms(Kn,vt),St.refreshMaterialUniforms(Kn,it,I,Y,h.state.transmissionRenderTarget[b.id]),Br.upload(C,Ct(ue),Kn,Jt)),it.isShaderMaterial&&it.uniformsNeedUpdate===!0&&(Br.upload(C,Ct(ue),Kn,Jt),it.uniformsNeedUpdate=!1),it.isSpriteMaterial&&Ke.setValue(C,"center",W.center),Ke.setValue(C,"modelViewMatrix",W.modelViewMatrix),Ke.setValue(C,"normalMatrix",W.normalMatrix),Ke.setValue(C,"modelMatrix",W.matrixWorld),it.isShaderMaterial||it.isRawShaderMaterial){let vn=it.uniformsGroups;for(let Tn=0,Gc=vn.length;Tn<Gc;Tn++){let vs=vn[Tn];ce.update(vs,On),ce.bind(vs,On)}}return On}function Ht(b,H){b.ambientLightColor.needsUpdate=H,b.lightProbe.needsUpdate=H,b.directionalLights.needsUpdate=H,b.directionalLightShadows.needsUpdate=H,b.pointLights.needsUpdate=H,b.pointLightShadows.needsUpdate=H,b.spotLights.needsUpdate=H,b.spotLightShadows.needsUpdate=H,b.rectAreaLights.needsUpdate=H,b.hemisphereLights.needsUpdate=H}function oe(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(b,H,rt){let it=It.get(b);it.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,it.__autoAllocateDepthBuffer===!1&&(it.__useRenderToTexture=!1),It.get(b.texture).__webglTexture=H,It.get(b.depthTexture).__webglTexture=it.__autoAllocateDepthBuffer?void 0:rt,it.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,H){let rt=It.get(b);rt.__webglFramebuffer=H,rt.__useDefaultFramebuffer=H===void 0};let le=C.createFramebuffer();this.setRenderTarget=function(b,H=0,rt=0){z=b,T=H,P=rt;let it=!0,W=null,vt=!1,Pt=!1;if(b){let Wt=It.get(b);if(Wt.__useDefaultFramebuffer!==void 0)Lt.bindFramebuffer(C.FRAMEBUFFER,null),it=!1;else if(Wt.__webglFramebuffer===void 0)Jt.setupRenderTarget(b);else if(Wt.__hasExternalTextures)Jt.rebindTextures(b,It.get(b.texture).__webglTexture,It.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let ne=b.depthTexture;if(Wt.__boundDepthTexture!==ne){if(ne!==null&&It.has(ne)&&(b.width!==ne.image.width||b.height!==ne.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Jt.setupDepthRenderbuffer(b)}}let se=b.texture;(se.isData3DTexture||se.isDataArrayTexture||se.isCompressedArrayTexture)&&(Pt=!0);let ie=It.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(ie[H])?W=ie[H][rt]:W=ie[H],vt=!0):b.samples>0&&Jt.useMultisampledRTT(b)===!1?W=It.get(b).__webglMultisampledFramebuffer:Array.isArray(ie)?W=ie[rt]:W=ie,L.copy(b.viewport),K.copy(b.scissor),B=b.scissorTest}else L.copy(Z).multiplyScalar(I).floor(),K.copy(et).multiplyScalar(I).floor(),B=pt;if(rt!==0&&(W=le),Lt.bindFramebuffer(C.FRAMEBUFFER,W)&&it&&Lt.drawBuffers(b,W),Lt.viewport(L),Lt.scissor(K),Lt.setScissorTest(B),vt){let Wt=It.get(b.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+H,Wt.__webglTexture,rt)}else if(Pt){let Wt=H;for(let se=0;se<b.textures.length;se++){let ie=It.get(b.textures[se]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+se,ie.__webglTexture,rt,Wt)}}else if(b!==null&&rt!==0){let Wt=It.get(b.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Wt.__webglTexture,rt)}w=-1},this.readRenderTargetPixels=function(b,H,rt,it,W,vt,Pt,Xt=0){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Wt=It.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Pt!==void 0&&(Wt=Wt[Pt]),Wt){Lt.bindFramebuffer(C.FRAMEBUFFER,Wt);try{let se=b.textures[Xt],ie=se.format,ne=se.type;if(!At.textureFormatReadable(ie)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!At.textureTypeReadable(ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=b.width-it&&rt>=0&&rt<=b.height-W&&(b.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Xt),C.readPixels(H,rt,it,W,te.convert(ie),te.convert(ne),vt))}finally{let se=z!==null?It.get(z).__webglFramebuffer:null;Lt.bindFramebuffer(C.FRAMEBUFFER,se)}}},this.readRenderTargetPixelsAsync=async function(b,H,rt,it,W,vt,Pt,Xt=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Wt=It.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Pt!==void 0&&(Wt=Wt[Pt]),Wt)if(H>=0&&H<=b.width-it&&rt>=0&&rt<=b.height-W){Lt.bindFramebuffer(C.FRAMEBUFFER,Wt);let se=b.textures[Xt],ie=se.format,ne=se.type;if(!At.textureFormatReadable(ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!At.textureTypeReadable(ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ge=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,ge),C.bufferData(C.PIXEL_PACK_BUFFER,vt.byteLength,C.STREAM_READ),b.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Xt),C.readPixels(H,rt,it,W,te.convert(ie),te.convert(ne),0);let xe=z!==null?It.get(z).__webglFramebuffer:null;Lt.bindFramebuffer(C.FRAMEBUFFER,xe);let We=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await Wu(C,We,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,ge),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,vt),C.deleteBuffer(ge),C.deleteSync(We),vt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,H=null,rt=0){let it=Math.pow(2,-rt),W=Math.floor(b.image.width*it),vt=Math.floor(b.image.height*it),Pt=H!==null?H.x:0,Xt=H!==null?H.y:0;Jt.setTexture2D(b,0),C.copyTexSubImage2D(C.TEXTURE_2D,rt,0,0,Pt,Xt,W,vt),Lt.unbindTexture()};let Se=C.createFramebuffer(),Yt=C.createFramebuffer();this.copyTextureToTexture=function(b,H,rt=null,it=null,W=0,vt=null){vt===null&&(W!==0?(Tr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),vt=W,W=0):vt=0);let Pt,Xt,Wt,se,ie,ne,ge,xe,We,Oe=b.isCompressedTexture?b.mipmaps[vt]:b.image;if(rt!==null)Pt=rt.max.x-rt.min.x,Xt=rt.max.y-rt.min.y,Wt=rt.isBox3?rt.max.z-rt.min.z:1,se=rt.min.x,ie=rt.min.y,ne=rt.isBox3?rt.min.z:0;else{let Jn=Math.pow(2,-W);Pt=Math.floor(Oe.width*Jn),Xt=Math.floor(Oe.height*Jn),b.isDataArrayTexture?Wt=Oe.depth:b.isData3DTexture?Wt=Math.floor(Oe.depth*Jn):Wt=1,se=0,ie=0,ne=0}it!==null?(ge=it.x,xe=it.y,We=it.z):(ge=0,xe=0,We=0);let De=te.convert(H.format),ue=te.convert(H.type),Ve;H.isData3DTexture?(Jt.setTexture3D(H,0),Ve=C.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(Jt.setTexture2DArray(H,0),Ve=C.TEXTURE_2D_ARRAY):(Jt.setTexture2D(H,0),Ve=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,H.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,H.unpackAlignment);let Pe=C.getParameter(C.UNPACK_ROW_LENGTH),On=C.getParameter(C.UNPACK_IMAGE_HEIGHT),lr=C.getParameter(C.UNPACK_SKIP_PIXELS),Bn=C.getParameter(C.UNPACK_SKIP_ROWS),to=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,Oe.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Oe.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,se),C.pixelStorei(C.UNPACK_SKIP_ROWS,ie),C.pixelStorei(C.UNPACK_SKIP_IMAGES,ne);let Ke=b.isDataArrayTexture||b.isData3DTexture,Kn=H.isDataArrayTexture||H.isData3DTexture;if(b.isDepthTexture){let Jn=It.get(b),vn=It.get(H),Tn=It.get(Jn.__renderTarget),Gc=It.get(vn.__renderTarget);Lt.bindFramebuffer(C.READ_FRAMEBUFFER,Tn.__webglFramebuffer),Lt.bindFramebuffer(C.DRAW_FRAMEBUFFER,Gc.__webglFramebuffer);for(let vs=0;vs<Wt;vs++)Ke&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,It.get(b).__webglTexture,W,ne+vs),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,It.get(H).__webglTexture,vt,We+vs)),C.blitFramebuffer(se,ie,Pt,Xt,ge,xe,Pt,Xt,C.DEPTH_BUFFER_BIT,C.NEAREST);Lt.bindFramebuffer(C.READ_FRAMEBUFFER,null),Lt.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(W!==0||b.isRenderTargetTexture||It.has(b)){let Jn=It.get(b),vn=It.get(H);Lt.bindFramebuffer(C.READ_FRAMEBUFFER,Se),Lt.bindFramebuffer(C.DRAW_FRAMEBUFFER,Yt);for(let Tn=0;Tn<Wt;Tn++)Ke?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Jn.__webglTexture,W,ne+Tn):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Jn.__webglTexture,W),Kn?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,vn.__webglTexture,vt,We+Tn):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,vn.__webglTexture,vt),W!==0?C.blitFramebuffer(se,ie,Pt,Xt,ge,xe,Pt,Xt,C.COLOR_BUFFER_BIT,C.NEAREST):Kn?C.copyTexSubImage3D(Ve,vt,ge,xe,We+Tn,se,ie,Pt,Xt):C.copyTexSubImage2D(Ve,vt,ge,xe,se,ie,Pt,Xt);Lt.bindFramebuffer(C.READ_FRAMEBUFFER,null),Lt.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else Kn?b.isDataTexture||b.isData3DTexture?C.texSubImage3D(Ve,vt,ge,xe,We,Pt,Xt,Wt,De,ue,Oe.data):H.isCompressedArrayTexture?C.compressedTexSubImage3D(Ve,vt,ge,xe,We,Pt,Xt,Wt,De,Oe.data):C.texSubImage3D(Ve,vt,ge,xe,We,Pt,Xt,Wt,De,ue,Oe):b.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,vt,ge,xe,Pt,Xt,De,ue,Oe.data):b.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,vt,ge,xe,Oe.width,Oe.height,De,Oe.data):C.texSubImage2D(C.TEXTURE_2D,vt,ge,xe,Pt,Xt,De,ue,Oe);C.pixelStorei(C.UNPACK_ROW_LENGTH,Pe),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,On),C.pixelStorei(C.UNPACK_SKIP_PIXELS,lr),C.pixelStorei(C.UNPACK_SKIP_ROWS,Bn),C.pixelStorei(C.UNPACK_SKIP_IMAGES,to),vt===0&&H.generateMipmaps&&C.generateMipmap(Ve),Lt.unbindTexture()},this.initRenderTarget=function(b){It.get(b).__webglFramebuffer===void 0&&Jt.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Jt.setTextureCube(b,0):b.isData3DTexture?Jt.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Jt.setTexture2DArray(b,0):Jt.setTexture2D(b,0),Lt.unbindTexture()},this.resetState=function(){T=0,P=0,z=null,Lt.reset(),Ot.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ie._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ie._getUnpackColorSpace()}};var Md={type:"change"},ah={type:"start"},wd={type:"end"},Mc=new Cs,Sd=new An,O1=Math.cos(70*Ws.DEG2RAD),rn=new ut,In=2*Math.PI,Be={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},oh=1e-6,Sc=class extends yo{constructor(t,e=null){super(t,e),this.state=Be.NONE,this.target=new ut,this.cursor=new ut,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:as.ROTATE,MIDDLE:as.DOLLY,RIGHT:as.PAN},this.touches={ONE:cs.ROTATE,TWO:cs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new ut,this._lastQuaternion=new Rn,this._lastTargetPosition=new ut,this._quat=new Rn().setFromUnitVectors(t.up,new ut(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Pr,this._sphericalDelta=new Pr,this._scale=1,this._panOffset=new ut,this._rotateStart=new be,this._rotateEnd=new be,this._rotateDelta=new be,this._panStart=new be,this._panEnd=new be,this._panDelta=new be,this._dollyStart=new be,this._dollyEnd=new be,this._dollyDelta=new be,this._dollyDirection=new ut,this._mouse=new be,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=z1.bind(this),this._onPointerDown=B1.bind(this),this._onPointerUp=k1.bind(this),this._onContextMenu=Y1.bind(this),this._onMouseWheel=G1.bind(this),this._onKeyDown=W1.bind(this),this._onTouchStart=X1.bind(this),this._onTouchMove=q1.bind(this),this._onMouseDown=V1.bind(this),this._onMouseMove=H1.bind(this),this._interceptControlDown=Z1.bind(this),this._interceptControlUp=K1.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Md),this.update(),this.state=Be.NONE}update(t=null){let e=this.object.position;rn.copy(e).sub(this.target),rn.applyQuaternion(this._quat),this._spherical.setFromVector3(rn),this.autoRotate&&this.state===Be.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=In:n>Math.PI&&(n-=In),s<-Math.PI?s+=In:s>Math.PI&&(s-=In),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(rn.setFromSpherical(this._spherical),rn.applyQuaternion(this._quatInverse),e.copy(this.target).add(rn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=rn.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new ut(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new ut(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=rn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Mc.origin.copy(this.object.position),Mc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Mc.direction))<O1?this.object.lookAt(this.target):(Sd.setFromNormalAndCoplanarPoint(this.object.up,this.target),Mc.intersectPlane(Sd,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>oh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>oh||this._lastTargetPosition.distanceToSquared(this.target)>oh?(this.dispatchEvent(Md),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?In/60*this.autoRotateSpeed*t:In/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){rn.setFromMatrixColumn(e,0),rn.multiplyScalar(-t),this._panOffset.add(rn)}_panUp(t,e){this.screenSpacePanning===!0?rn.setFromMatrixColumn(e,1):(rn.setFromMatrixColumn(e,0),rn.crossVectors(this.object.up,rn)),rn.multiplyScalar(t),this._panOffset.add(rn)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;rn.copy(s).sub(this.target);let r=rn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(In*this._rotateDelta.x/e.clientHeight),this._rotateUp(In*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(In*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-In*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(In*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-In*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(In*this._rotateDelta.x/e.clientHeight),this._rotateUp(In*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new be,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function B1(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function z1(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function k1(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(wd),this.state=Be.NONE;break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function V1(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case as.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Be.DOLLY;break;case as.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Be.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Be.ROTATE}break;case as.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Be.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Be.PAN}break;default:this.state=Be.NONE}this.state!==Be.NONE&&this.dispatchEvent(ah)}function H1(i){switch(this.state){case Be.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Be.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Be.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function G1(i){this.enabled===!1||this.enableZoom===!1||this.state!==Be.NONE||(i.preventDefault(),this.dispatchEvent(ah),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(wd))}function W1(i){this.enabled!==!1&&this._handleKeyDown(i)}function X1(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case cs.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=Be.TOUCH_ROTATE;break;case cs.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=Be.TOUCH_PAN;break;default:this.state=Be.NONE}break;case 2:switch(this.touches.TWO){case cs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Be.TOUCH_DOLLY_PAN;break;case cs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Be.TOUCH_DOLLY_ROTATE;break;default:this.state=Be.NONE}break;default:this.state=Be.NONE}this.state!==Be.NONE&&this.dispatchEvent(ah)}function q1(i){switch(this._trackPointer(i),this.state){case Be.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Be.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Be.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Be.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Be.NONE}}function Y1(i){this.enabled!==!1&&i.preventDefault()}function Z1(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function K1(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Js=(i,t)=>Array.from({length:t-i+1},(e,n)=>i+n),ch=[["斗兽场","Colosseum","竞技建筑","",Js(0,13),[.53,-1,.59],[]],["塞普提佐狄乌姆","Septizodium","街头水景","",Js(1,11),[-.48,-1,.37],[]],["阿庇亚古道","Via Appia","道路与纪念物","",Js(2,6),[-.54,-1,.49],[]],["大竞技场","Circus Maximus","战车竞技","",Js(9,17),[.61,-1,.36],[]],["万神殿","Pantheon","穹顶建筑","",Js(0,15),[.66,-1,.6],[]],["图拉真广场","Forum Traiani","公共广场","",[11,12,13],[.52,-1,.4],[]],["古罗马广场","Forum Romanum","城市街道","",Js(1,11),[1,-.54,.74],[]],["凯利安山","Caelius","山坡宅邸","",[1,4,5,6,7,8],[.26,-1,.54],[]],["苏布拉街区","Subura","街市与民居","点「街景」，跟着端面包的小贩穿过苏布拉。木阳台下，食铺的布篷已撑开。",[1,2,3,4,6,7,8,9,10,11,12,13,14,15],[.49,-1,.82],[["街边民居",[1,2,3,4,6,7,8,9],[-5,9,8],"一层是敞向街边的食铺，楼上伸出木阳台。窗台下剥落的灰泥里露出一片片红砖。"],["商铺与摊位",[10,11,12],[2,6,2],"旧布篷下摆着热面包和陶罐。点「看顾客」，可以绕看摊前妇人的长裙和披肩。"],["面包小贩",[13,14],[.96,8.6,1.22],"编织篮里摞着面包。点「看篮子」近看小贩托住篮底的双手，再拖动查看侧面。"]]],["弗拉维宫","Domus Flavia","宫殿庭院","",Js(0,15),[.56,-1,.94],[]]];var{PI:fn,sin:Tt,cos:Bt,abs:tn,exp:J1,sqrt:$1,min:mi,max:dn}=Math,ye=2*fn,ai=(i,t,e)=>i+(t-i)*e,ci=i=>mi(1,dn(0,i));function qt(i,t,e){return e=ci((e-i)/(t-i)),e*e*(3-2*e)}var j1=i=>i*i,Gt=(i,t,e)=>J1(-j1((i-t)/e));var $s=([i,t,e])=>{let n=1/($1(i*i+t*t+e*e)||1);return[i*n,t*n,e*n]},Hr=([i,t,e],[n,s,r])=>[t*r-e*s,e*n-i*r,i*s-t*n],Ed=(i,t)=>[i[0]-t[0],i[1]-t[1],i[2]-t[2]];function ln(i,t){let e=Math.floor(t),n=t-e;if(e>=i.length-1)return i[i.length-1];let s=i[dn(0,e-1)],r=i[e],o=i[e+1],a=i[mi(i.length-1,e+2)];return r.map((l,c)=>l+.5*n*(o[c]-s[c]+n*(2*s[c]-5*l+4*o[c]-a[c]+n*(3*(l-o[c])+a[c]-s[c]))))}function wc(i,t,e){let s=[],r=[],o=[],a=[],l=[],c=[],u=[],f=[],m=new Map,p=3917+e*56093,g=2,_=0;function d(){return p=Math.imul(p,1664525)+1013904223>>>0,p/4294967296}function h(B,A,D,U,Y){let I=new i.Bone;return I.name=B,I.rest=new i.Vector3(A,D,U),I.position.copy(I.rest),Y&&(I.position.sub(Y.rest),Y.add(I)),I.home=I.position.clone(),I.idInSkin=f.length,f.push(I),I}let v=new i.Group;v.name=t;function x(B,A=0){g=B,_=A}function y(B,A,D,U=1,Y=g,I=_){s.push(B[0],B[1],B[2]);let F;if(typeof A=="number"?(F=m.get(A),F||(F=new i.Color(A),m.set(A,F))):F=A,o.push(Math.min(1,F.r*U),Math.min(1,F.g*U),Math.min(1,F.b*U)),c.push(Y),u.push(I),D.idInSkin!==void 0)a.push(D.idInSkin,0,0,0),l.push(1,0,0,0);else for(let G=0;G<8;G+=2)a.push(D[G]?.idInSkin||0),l.push(D[G+1]||0)}function E(B,A,D,U){let Y=s.length/3,I=D?B:B+1;for(let F=0;F<=A;++F)for(let G=0;G<I;++G){if(U(G/B,F/A,G,F),F===A||G===B)continue;let Z=Y+F*I+G,et=Z+(G+1===I?1-I:1);r.push(Z,et,et+I,Z,et+I,Z+I)}}function T([B,A,D],[U,Y,I],F,G,Z=10,et=7,pt=0,$=1,nt=g){let R=Bt(pt),k=Tt(pt);E(Z,et,!0,(J,j)=>{let tt=ye*J,lt=fn*(j-.5),mt=dn(.002,Bt(lt)),C=U*mt*Tt(tt),bt=Y*Tt(lt);y([B+R*C-k*bt,A+k*C+R*bt,D+I*mt*Bt(tt)],F,G,$*(.9+.1*j),nt,0)})}function P(B,A,D,U=7,Y=2,I=1,F=1,G=[0,0,1],Z=g){let et=(B.length-1)*Y,pt=Y===1?B:Array.from({length:et+1},(k,J)=>ln(B,J/Y)),$=G,nt,R;E(U,et,!0,(k,J,j,tt)=>{let lt=pt[tt];if(!j){let Lt=$s(Ed(pt[mi(et,tt+1)],pt[dn(0,tt-1)]));nt=$s(Hr(Lt,$)),!nt[0]&&!nt[1]&&!nt[2]&&(nt=$s(Hr(Lt,[1,0,0]))),R=$=Hr(nt,Lt)}let mt=ye*k,C=dn(5e-5,lt[3]),bt=C*Tt(mt),xt=C*Bt(mt)*F,At=[lt[0]+nt[0]*bt+R[0]*xt,lt[1]+nt[1]*bt+R[1]*xt,lt[2]+nt[2]*bt+R[2]*xt];y(At,A,typeof D=="function"?D(J,At):D,typeof I=="function"?I(k,J,At):I,Z,0)})}function z(B,A,D,U=1,Y=.44,I=1,F=null){if(!F){P(B,A,D,6,1,U,Y,[0,1,0],I);return}let G=B.length-1,Z,et;E(6,G,!0,(pt,$,nt,R)=>{let k=B[R];if(!nt){let C=$s(Ed(B[mi(G,R+1)],B[dn(0,R-1)])),bt=$s([k[0]-F[0],k[1]-F[1],k[2]-F[2]]);Z=$s(Hr(C,bt)),!Z[0]&&!Z[1]&&!Z[2]&&(Z=$s(Hr(C,[1,0,0]))),et=Hr(Z,C)}let J=ye*pt,j=dn(5e-5,k[3]),tt=j*Tt(J),lt=j*Bt(J)*Y,mt=[k[0]+Z[0]*tt+et[0]*lt,k[1]+Z[1]*tt+et[1]*lt,k[2]+Z[2]*tt+et[2]*lt];y(mt,A,typeof D=="function"?D($,mt):D,typeof U=="function"?U(pt,$,mt):U,I,0)})}function w(){let B=new i.BufferGeometry;B.setAttribute("position",new i.Float32BufferAttribute(s,3)),B.setAttribute("color",new i.Float32BufferAttribute(o,3)),B.setAttribute("aSurf",new i.Float32BufferAttribute(c,1)),B.setAttribute("aSway",new i.Float32BufferAttribute(u,1)),B.setAttribute("skinIndex",new i.Uint16BufferAttribute(a,4)),B.setAttribute("skinWeight",new i.Float32BufferAttribute(l,4)),B.setIndex(r),B.computeVertexNormals();let A=new i.MeshStandardMaterial({vertexColors:!0,roughness:.82,metalness:0,side:i.DoubleSide}),D=new i.SkinnedMesh(B,A);A.userData.kind=t,A.name=t,D.name=v.name+" • articulated textile and figure";for(let U of f)U.parent||D.add(U);return D.updateMatrixWorld(!0),D.bind(new i.Skeleton(f)),D.frustumCulled=!1,D.castShadow=!0,D.receiveShadow=!0,v.add(D),v}return{T:i,type:e,elder:!1,skin:10779487,shade:7821124,lip:8278855,rnd:d,bone:h,surf:x,vertex:y,grid:E,ell:T,sweep:P,ribbon:z,finish:w,bindId:()=>s.length/3,bones:f}}var Q1=.96,lh=1.2;var gi=[-1,1],hn=(i,t,e=0)=>Tt(i*ye*t/60+e);function Ec(i,t,e,n,s,r=Q1){let o=i/t+e,a=o-Math.floor(o),l=ci((a-n)/(1-n)),c=Tt(fn*l),u=l*l*(3-2*l);return{f:a,theta:ye*a,swing:l,mid:c,height:s*c*c*(1.15-.3*l),z:r*t*(n*.5-a+u)}}function js(i,t,e,n,s,r,o,a=0,l=0,c=1){let u=s-t.position.x,f=t.position.y-r,m=o-t.position.z,p=Math.atan2(u,f),g=Math.hypot(f,u),_=-e.home.y,d=-n.home.y,h=Math.hypot(g,m),v=c*Math.acos(mi(1,dn(-1,(h*h-_*_-d*d)/(2*_*d)))),x=-Math.atan2(m,g)-Math.atan2(d*Tt(v),_+d*Bt(v));return t.rotation.set(x,0,p,"ZXY"),e.rotation.x=v,n.quaternion.copy(t.quaternion).multiply(e.quaternion).invert().multiply(new i.Quaternion().setFromEuler(new i.Euler(a,l,0,"YXZ"))),h/(_+d)}function Tc(i,t){i.sub(t.rest);for(let e=t;e?.isBone;e=e.parent)i.multiply(e.scale).applyQuaternion(e.quaternion).add(e.position);return i}var{sin:hh,cos:uh,PI:dh,tan:Td,atan:t_,hypot:e_,max:us,min:Ad}=Math,Gr=dh/180,Oi=(i,t=0,e=1)=>us(t,Ad(e,i));function Cd(i,t,e,n,s,r,o){let a=e*t/2,l=a-dh*n,c=((l-(r-o)+i*t)%(2*a)+2*a)%(2*a),u=c>=a?-1:1,f=c%a,m=us(0,(f-l)/n);return{x:s-u*n*uh(m),z:(u>0?r-l:r)+u*(Ad(l,f)+n*hh(m)),theta:(u<0?dh:0)+m}}var Ac=i=>Cd(i,.96,60,.185,1.055,1.05,-4.95),Cc=i=>Cd(i,.3,10,.172,1.778,-5.68,-5.487);function Rd(i,t=0,e=0,n=1,s=0,r=!1,o=0){let a=Oi((1.56-i)/.91),l,c,u;if(r){let f=Oi(n*1.78,1.38,2.1),m=Oi(t,-46,78)*Gr-.375,p=Oi(1.265+e*.48,.88,1.82);l=[2.295-f*uh(m),p,-4.98+f*hh(m)],c=[2.36,.95,-4.98],u=Oi((58+a*10)*(.8+.2*n),48,74)}else{let f=Oi(s/7.7),m=Oi(t,-16,16)*Gr,p=.157+m*.46+.021*f+.013*a,g=.055+e*.142+.017*f;l=[Oi(m*.88-.073*f,-1.55,1.55),Oi(1.31+e*.46,.92,1.88),-f*.316],c=[l[0]+10*hh(p),l[1]+10*Td(g),l[2]-10*uh(p)],u=2*t_(Td(18.095*Gr)*us(1,1.288/i)*(.36+.64*n)*(1-.037*f))/Gr}return{eye:l,target:c,pose:[Math.atan2(c[1]-l[1],e_(l[0]-c[0],l[2]-c[2]))/Gr,Math.atan2(c[0]-l[0],l[2]-c[2])/Gr,u]}}function Pd(i,t,e,n){let s=us(1,1.69/n);if(i===2)return{aim:e?[-.37,1.23,.25]:[.12,.901,0],ray:e?[.15,.035,1]:[-.17,.146,1],distance:(e?2.25:3.88)*us(1,1.52/n),lo:e?1.58:1.72,hi:6.5*s,phi:[.32,1.665],fov:31};if(i===1)return{aim:[2.99,1.57,-5.455],ray:[-1,.036,.389],distance:5.33*us(1,1.22/n),lo:3.05,hi:6.56,phi:[1.106,1.703],theta:[-2.14,-.935],fov:41};if(i===0)return{aim:[3.075,5.08,-5.83],ray:[-1,.125,.255],distance:12.85*us(1,1.3/n),lo:6.45,hi:17.6,phi:[.51,1.734],theta:[-2.23,-.63],fov:48};let r=(52.2+9.6*t)*us(1,1.259/n);return{aim:[0,4.13+1.7*t,-14.88],ray:[-.21,1.09,.939],distance:r,lo:31+8*t,hi:r*1.32,phi:[.151,1.008],fov:39}}var{sin:Co,cos:Rc,PI:n_,atan2:i_}=Math;function Id(i,t,e,n){let{x:s,z:r,theta:o}=n(i);return[s+t*Rc(o)+e*Co(o),r+e*Rc(o)-t*Co(o),o]}function Dd(i,t,e,n,s){function r(o,a){let{mid:l,height:c,f:u,swing:f}=o.st,m=a||o.s,p=a?n:s,g=a?Ac:Cc,_=a?m*.083:o.x,d=a?0:o.z,h=a?1.2:1,v=a?.562:.634,x=f*f*(3-2*f),y=e+(v*.5-u)*h,E=Id(y,_,d,g),T=Id(y+h,_,d,g),P=E[0]+x*(T[0]-E[0])-p.x,z=E[1]+x*(T[1]-E[1])-p.z,w=E[2]-p.theta+i_(Co(T[2]-E[2]),Rc(T[2]-E[2]))*x,S=Rc(p.theta),L=Co(p.theta),K=S*P-L*z+m*(a?.014:.007)*l*l,B=L*P+S*z,A=a?o.thigh:o.arm,D=-(a?o.leg:o.shin).home.y-(a?o.foot:o.hoof).home.y,U=(A.position.x-K)**2+(A.position.z-B)**2,I=(a?.091:.026)+c+Math.sqrt(Math.max(1e-5,D*D*.99955-U));A.position.y=Math.min(A.position.y,I),o.ratio=a?js(i,o.thigh,o.leg,o.foot,K,.091+c,B,.284*Co(2*n_*f)*l,m*.076+w):js(i,o.arm,o.shin,o.hoof,K,.026+c,B,(o.fore?.273:.221)*l*l,m*.036+w,o.fore?-1:1)}for(let o of[-1,1])r(t.human.J[o],o);for(let o of t.animal.J.legs)r(o,0)}function Ld(i){let{sin:t,cos:e,max:n,min:s,exp:r,sqrt:o,ceil:a,abs:l,pow:c,PI:u,hypot:f,floor:m}=Math,p=2*u,g=21904735,_=()=>((g=Math.imul(1664525,g)+1013904223>>>0)>>>8)/16777216,d=q=>(2*_()-1)*q,h=q=>q[m(q.length*_())],v=(q,V,ot)=>q+(V-q)*ot,x=(q,V=0,ot=1)=>s(ot,n(q,V));function y(q,V){let ot=new i.Group;return ot.name=q,V&&V.add(ot),ot}let E=y("Insulae • Vicus"),T=y("Taberna • bakery and linen canopy",E),P=y("Taberna • chambers above the bakehouse",E),z=y("West • tenements",E),w=y("East • tenements",E),S=y("High street • bend, Colosseum and south alley",E),L=new Map,K=new Map;function B(q){if(typeof q!="number")return q;if(!L.has(q)){let V=new i.Color(q);L.set(q,[V.r,V.g,V.b])}return L.get(q)}let A=P,D,U,Y;function I(q="stucco"){let V=A.name+":"+q;K.has(V)||K.set(V,{name:V,kind:q,part:A,pts:[],cols:[],idx:[]}),{pts:D,cols:U,idx:Y}=K.get(V)}function F(q){let V=q?new Set(q):null;for(let[ot,st]of K.entries()){if(V&&!V.has(st.part))continue;if(!st.idx.length){K.delete(ot);continue}let{name:dt,kind:ht,part:O,pts:Q,cols:ft,idx:Mt}=st,Et={stucco:.86,linen:.95,ceramic:.62,wood:.76,bread:.88,colosseum:.82,basalt:.42}[ht]??.84,_t=new i.MeshStandardMaterial({vertexColors:!0,side:i.DoubleSide,roughness:Et,metalness:ht==="basalt"?.04:0});ht==="colosseum"&&(_t.fog=!1),_t.name=dt,_t.userData.kind=ht;let Ct=new i.BufferGeometry;Ct.setAttribute("position",new i.Float32BufferAttribute(Q,3)),Ct.setAttribute("color",new i.Float32BufferAttribute(ft,3)),Ct.setIndex(Mt),Ct.computeVertexNormals(),Ct.computeBoundingBox(),Ct.computeBoundingSphere();let ct=new i.Mesh(Ct,_t);ct.name=dt,ct.castShadow=ht!=="colosseum"&&ht!=="basalt",ct.receiveShadow=ht!=="colosseum",O.add(ct),K.delete(ot)}}let G=(q,V,ot)=>[q,V,ot],Z=G;function et(q,V,ot,st=0){let dt=Z,ht=e(st),O=t(st);return Z=(Q,ft,Mt)=>dt(q+Q*ht+Mt*O,V+ft,ot-Q*O+Mt*ht),()=>Z=dt}function pt(q,V,ot=1){let st=B(V);D.push(...Z(...q)),U.push(s(1,st[0]*ot),s(1,st[1]*ot),s(1,st[2]*ot))}function $(q,V,ot,st,dt,ht=1,O=ht){let Q=D.length/3;pt(q,dt,ht),pt(V,dt,ht),pt(ot,dt,O),pt(st,dt,O),Y.push(Q,Q+1,Q+2,Q+2,Q+3,Q)}function nt(q,V,ot,st,dt=1){let ht=D.length/3;pt(q,st,dt),pt(V,st,dt),pt(ot,st,dt),Y.push(ht,ht+1,ht+2)}function R(q,V,ot,st,dt,ht,O,Q=1,ft=Q,Mt=G){let Et=(Yt,b,H)=>Mt(q+Yt*st/2,V+b*dt/2,ot+H*ht/2),_t=Et(-1,-1,-1),Ct=Et(1,-1,-1),ct=Et(1,-1,1),Rt=Et(-1,-1,1),Ht=Et(-1,1,-1),oe=Et(1,1,-1),le=Et(1,1,1),Se=Et(-1,1,1);$(Ct,_t,Ht,oe,O,Q,ft),$(ct,Ct,oe,le,O,Q,ft),$(Rt,ct,le,Se,O,Q,ft),$(_t,Rt,Se,Ht,O,Q,ft),$(Se,le,oe,Ht,O,ft),$(_t,Ct,ct,Rt,O,Q)}function k(q,V,ot,st,dt=1,ht=!1){let O=D.length/3,Q=q+(ht?0:1),ft=typeof dt=="function",Mt=typeof st=="function";for(let Et=0;Et<=V;Et++)for(let _t=0;_t<Q;_t++){let Ct=_t/q,ct=Et/V,Rt=ot(Ct,ct);if(pt(Rt,Mt?st(Ct,ct,Rt):st,ft?dt(Ct,ct,Rt):dt),Et<V&&_t<q){let Ht=O+Et*Q+_t,oe=_t===Q-1?Ht+1-Q:Ht+1;Y.push(Ht,oe,Ht+Q,oe,oe+Q,Ht+Q)}}}function J(q,V,ot,st,dt=6,ht=1){let O,Q,ft,Mt,Et,_t,Ct,ct;k(dt,V,(Rt,Ht)=>{if(!Rt){let Se=q(Ht-15e-5),Yt=q(Ht+15e-5);O=q(Ht),Q=typeof ot=="function"?ot(Ht):ot;let b=Yt[0]-Se[0],H=Yt[1]-Se[1],rt=Yt[2]-Se[2],it=1/f(b,H,rt);b*=it,H*=it,rt*=it,l(H)>.93?(_t=H,Ct=-b,ct=0):(_t=rt,Ct=0,ct=-b),it=1/(f(_t,Ct,ct)||1),_t*=it,Ct*=it,ct*=it,ft=H*ct-rt*Ct,Mt=rt*_t-b*ct,Et=b*Ct-H*_t}let oe=Q*e(Rt*p),le=Q*t(Rt*p);return[O[0]+oe*_t+le*ft,O[1]+oe*Ct+le*Mt,O[2]+oe*ct+le*Et]},st,(Rt,Ht)=>ht*(.96+.04*t(9*Rt+4*Ht)),!0)}let j=(q,V,ot,st,dt=6,ht=1)=>J(O=>[v(q[0],V[0],O),v(q[1],V[1],O),v(q[2],V[2],O)],1,ot,st,dt,ht);function tt(q,V,ot,st,dt,ht,O=1){let Q=st.length-1;k(dt,Q,(ft,Mt)=>{let[Et,_t]=st[Math.round(Mt*Q)];return[q+_t*e(ft*p),Et+V,ot-_t*t(ft*p)]},ht,(ft,Mt)=>O*(st[Math.round(Mt*Q)][2]??1),!0)}let lt=13876647,mt=11902856,C=[10644566,10910824,11500647,11437934,9725786,9592655,11040358],bt=[8610378,7624513,7757905,8743508,6641224,8285017],xt=7558720,At=(q,V)=>.45*t(1.774*q+1.339*V+1.1*t(4.2*V+2.709*q))+.29*t(5.7*q-7.2*V+t(12.486*V))+.17*t(15.84*q+11.56*V)+.12*e(21.55*q-26.497*V),Lt=(q,V,ot)=>{let st=B(q),dt=B(V);return st.map((ht,O)=>v(ht,dt[O],ot))},he,It,Jt,Me,_e;function N(q,V){return q+=It,At(q,V)+.47*At(2.59*q,1.68*V)+.215*At(6*q,5.3*V)+.236*r(-V*.87)}function M(q,V){let ot=.48+.52*s(1,V*1.15),st=.8+.3*x((V-2.4)*.72);if(Me>0){let dt=r(-c((q+5.49)/1.92,6))*r(-c((V-1.75)/1.42,4)),ht=r(-c((q+9.11)/2.08,6))*r(-c((V-2.38)/1.08,2));st*=1-.54*dt-.48*ht}return ot*st}function at(q,V,ot,st,dt=Jt){if(V-q<.001||st-ot<.001)return;let ht=he&&ot<5&&l(q)>3.4?.175:l(q)<21?.44:1.05,O=a((V-q)/ht),Q=a((st-ot)/ht);k(O,Q,(ft,Mt)=>{let Et=v(q,V,ft),_t=v(ot,st,Mt);return[Et,_t,ft===1||Mt===1||ft===0||Mt===0?0:.006*At(Et*3,_t*3)+d(.003)]},(ft,Mt,Et)=>{let[_t,Ct]=Et,ct=N(_t,Ct),Rt=x(.56-ct*.689,0,.76),Ht=Lt(dt,_e,Rt*.86);return Lt(Ht,9991782,x((ct-.536)*3.24))},(ft,Mt,Et)=>{let[_t,Ct]=Et;return M(_t,Ct)*(.98+d(.06)+.183*At(1.17*_t+It*.24,Ct*1.66)+.08*At(4*_t+It,Ct*6.32)+.063*t(_t*8+3*At(_t,Ct*.2)))})}function yt(q,V,ot,st){for(let dt=a(ot/.079);dt<st/.079;dt++){let ht=dt*.079;if(ht<ot+.04||ht>st-.039)continue;let O=q+d(.07);for(let Q=O;Q<V-.053;){let ft=Q+.241+d(.069),Mt=n(q,Q+.005),Et=s(V,ft-.005),_t=(Mt+Et)*.5;if(Q=ft,Et-Mt<.055)continue;let Ct=N(_t,ht)+d(.088);if(Me>0&&_t>-5.21&&_t<-3.52&&ht>2.79&&ht<3.71&&(Ct+=.82),Me<0&&_t>9.19&&_t<10.8&&ht<2.94&&(Ct+=.59),Ct<.694)continue;let ct=h(C),Rt=.018+d(.005),Ht=ht+d(.004),oe=M(_t,ht)*(.978+d(.17)),le=[Mt,Ht-.028,Rt],Se=[Et-.007,ht-.032,Rt+.003],Yt=[Et,Ht+.032,Rt+.002],b=[Mt+.007,ht+.031,Rt];$(le,Se,Yt,b,ct,.89*oe,oe),$([Mt,ht+.039,-.006],b,Yt,[Et,ht+.039,-.006],ct,oe*.94),$(le,b,[Mt-.006,ht+.03,-.006],[Mt-.002,ht-.03,-.006],ct,oe*.68),$(Se,[Et+.004,ht-.03,-.006],[Et+.005,ht+.03,-.006],Yt,ct,oe*.68)}}}function St(q,V,ot,st){at(q,V,ot,st),he&&ot<=5.4&&l(q)>2.6&&yt(q,V,ot,st)}function gt(q,V,ot,st,dt){let ht=q,O=V;for(let Q=0;Q<10;Q++){let ft=ot*_(),Mt=st*(.605+_()*.65)/10;$([ht-dt,O,.013],[ht+dt,O,.013],[ht+ft+dt*.69,O-Mt,.013],[ht+ft-dt*.69,O-Mt,.013],6574916,.769),O-=Mt,ht+=ft,ot*=_()<.327?1:-1,dt*=.92}}function Zt(q,V,ot,st,dt,ht){let O=a((ot+st)*20);for(let Q=0;Q<O;Q++){let ft=(Se,Yt,b)=>[q+(ot+Yt)*e(u*Se),V+(st+Yt)*t(u*Se),b],Mt=(Q+.071)/O,Et=(Q+.948)/O,_t=.044+d(.011),Ct=dt+d(.016),ct=h(C),Rt=ft(Mt,0,_t),Ht=ft(Et,0,_t),oe=ft(Et,Ct,_t),le=ft(Mt,Ct,_t);$(Ht,Rt,le,oe,ct,ht*.825,ht*1.15),$(Rt,Ht,ft(Et,0,-.008),ft(Mt,0,-.008),ct,ht*.52),$(le,ft(Mt,Ct,-.008),ft(Et,Ct,-.008),oe,ct,ht*.96)}}function Ut(q,V,ot,st,dt,ht,O,Q=1,ft=1){if(R(q,V,ot,st,dt,ht,O,Q*.67,Q*.87),!ft)return;let Mt=.1+_()*.8,Et=_()*p,_t=ot+ht*.5+.0018,Ct=ft>1?7:3,ct=ft>1?10:4;if(k(Ct,ct,(Rt,Ht)=>[q+(Rt-.5)*st,V+(Ht-.5)*dt,_t+d(66e-5)],O,(Rt,Ht)=>{let oe=r(-c((Ht-Mt)*dt*16,2)-c((Rt-.48)*2,2));return Q*(.88+.13*t(Rt*22+Ht*2+2.3*oe+Et)+d(.076)-.363*oe)*(.79+.21*s(1,Ht*9))}),ft>1)for(let Rt=0;Rt<5;Rt++){let Ht=.052+_()*.897,oe=.015+_()*.601,le=.11+_()*.25,Se=43e-5+_()*.00151,Yt=(b,H)=>[q+(Ht-.5)*st+Se*H+st*.03*t(b*4+oe*11),V+(oe-.5+b*le)*dt,_t+.0014];$(Yt(0,0),Yt(.28,1),Yt(1,0),Yt(.61,-1),Rt%2?5060909:10256487,Q)}}function ee(q,V,ot,st,dt){I("wood");let ht=he&&l(q)>4,O=st==="oven",Q=st==="deep";R(q,ot*.5,O?-2.1:Q?-1.24:-.614,V+.031,ot+.013,.074,O?9069638:8084294,.264,.473);for(let Mt of[-1,1]){let Et=q+Mt*(V*.5-.024);R(Et,ot*.5,-.106,.13,ot+.033,.274,5916213,dt*.79,dt*.87);let _t=q+Mt*(V*.5+.009),Ct=O?2.1:Q?1.24:.606;if(R(_t,ot*.5,-(Ct+.077)*.5,.074,ot,Ct-.072,8544585,.46,.641),ht){let ct=O?.213:Q?Mt===1?1.367:1.233:st==="single"?.156:.045,Rt=O?.225:Q?V*.367:(V-.185)*.5,Ht=et(q+Mt*(V*.5-.09),.053,-.035,-Mt*ct),oe=a(Rt/.125);for(let le=0;le<oe;le++){let Se=-Mt*Rt*(le+.5)/oe;Ut(Se,ot*.483,-.041,Rt/oe-.0034,ot-.092,.043,h(bt),dt*(.74+d(.149)),2)}for(let le of[.21,.57,.892]){R(-Mt*Rt*.5,ot*le,-.014,Rt-.014,.063,.045,xt,dt*.86);for(let Se of[.141,.865])R(-Mt*Rt*Se,ot*le,.013,.029,.022,.022,5390387,dt)}if(!O&&(Mt===1||V>1.52)){let le=-Mt*Rt*.849,Se=1.138;R(le,Se,-.002,.08,.08,.044,6968378,dt),J(Yt=>[le+.053*e(Yt*p),Se-.05+.062*t(Yt*p),.028],16,.009,10783066,5,dt)}Ht()}}if(R(q,ot-.019,-.019,V+.08,.15,.244,6574143,dt),!ht){let Mt=a(V/.168);for(let Et=0;Et<Mt;Et++)Ut(q+V*((Et+.5)/Mt-.5),ot*.5,-.174,V/Mt-.009,ot-.113,.056,h(bt),dt*.736,0);for(let Et of[.23,.82])R(q,ot*Et,-.105,V-.149,.092,.064,xt,dt*.606)}if(Q||O){let Mt=O?2:1.128,Et=Me===1?-1:1,_t=et(q+Et*(V*.5-.053),.042,-Mt*.5-.025,-Et*u/2);for(let ct=0;ct<12;ct++){let Rt=Mt*((ct+.5)/12-.5);Ut(Rt,ot*.48,-.002,Mt/12-.003,ot-.086,.037,h(bt),.61+d(.126),1)}for(let ct of[.456,1.173,1.87])R(0,ct,.029,Mt-.046,.068,.058,9267791,.709);if(O)for(let ct of[1.061,1.573]){let Rt=Mt*.632;R(-.188,ct,.165,Rt,.065,.269,xt,.774);for(let Ht of[-1,1])R(-.188+Rt*.373*Ht,ct-.113,.087,.072,.211,.108,xt,.72);I("ceramic");for(let Ht=0;Ht<5;Ht++)_()<.73&&Ot(-.188+(Ht-2)*.239,ct+.033,.167,.23+_()*.124,h([13341278,11894366,13873288]),.756,!1);I("wood")}_t();let Ct=O?1.92:1.049;for(let ct of[.63,1.27,1.87]){R(q,ct,-Ct,V-.129,.063,.337,8741956,.69);for(let Rt of[-.32,.23])R(q+Rt*V,ct-.061,-Ct-.072,.064,.13,.15,xt,.7)}R(q,ot*.494,-Ct-.148,.116,ot,.194,xt,.68),I("ceramic");for(let ct of[.662,1.302,1.902]){let Rt=m((V-.09)/.235);for(let Ht=0;Ht<Rt;Ht++)_()<.69&&Ot(q+(Ht-(Rt-1)*.5)*.231,ct,-Ct,.212+_()*.189,h([13078627,11104583,10446419,13343090,9003084]),.512,!1)}}I();let ft=O?2.138:Q?1.26:.64;R(q,.021,-ft*.5,V,.056,ft+.114,mt,.69),R(q,ot+.031,-ft*.5,V,.054,ft+.018,mt,.561),R(q,.036,.091,V+.162,.111,.289,12956573,dt*.72,dt)}function jt(q,V,ot,st,dt,ht){I("wood");let O=h([7033665,5719607,8678488,7754309]);R(q,V+st*.5,-.354,ot+.014,st+.086,.053,4667700,.64,.476);for(let ft of[-1,1])R(q+ft*ot*.5,V+st*.5,-.154,.059,st+.009,.315,O,ht*.76,ht),R(q,V+(ft+1)*st*.5,-.154,ot+.058,.057,.318,O,ht*.62);let Q=he&&V<4.07;if(dt===0||dt===3){for(let ft=0;ft<6;ft++)Ut(q+ot*(ft-2.5)/6,V+st*.49,-.087,ot*.158,st-.04,.053,h(bt),(.81+d(.158))*ht,Q?1:0);for(let ft of[.18,.78])R(q,V+st*ft,-.053,ot-.026,.067,.043,O,ht)}else if(dt===1){for(let ft=-2;ft<3;ft++)R(q+ft*ot*.19,V+st*.49,-.147,.021,st-.023,.021,O,ht);R(q,V+st*.45,-.136,ot,.035,.041,O,ht)}else if(dt===2)for(let ft of[-1,1]){let Mt=et(q+ft*(ot*.5+.011),V,.068,-ft*(.253+_()*.78)),Et=ot*.439;for(let _t=0;_t<3;_t++)Ut(ft*Et*(_t+.5)/3,st*.5,0,Et*.32,st+.048,.052,h(bt),ht,Q?1:0);for(let _t of[.175,.792])R(ft*Et*.5,st*_t,.029,Et,.062,.039,O,ht);Mt()}if(I(),R(q,V+st+.046,.014,ot+.266,.108,.156,10977377,ht*.77),R(q,V-.03,.024,ot+.148,.079,.174,12822158,ht*.91,ht),dt===4||Q&&dt===1){let ft=a(ot/.087);for(let Mt=0;Mt<ft;Mt++)R(q+ot*((Mt+.5)/ft-.5),V-.096,.017,ot/ft-.009,.148+d(.043),.093,h(C),ht)}}function Dt(q,V,ot,st){let ht=ot+2.153;I();for(let ft of[-1,1]){let Mt=q+ft*V*.386;R(Mt,ot-.245,.405,.284,.25,.914,mt,.54,.72),R(Mt,ot-.405,.303,.266,.198,.679,9864303,.66),R(Mt,ot-.526,.188,.241,.081,.433,mt,.71)}I("wood"),R(q,ot-.045,.55,V,.144,1.115,7822153,.679);for(let ft=0;ft<8;ft++)R(q+V*(ft-3.5)*.132,ot-.136,.586,.127,.172,1.276,h(bt),.73);let O=(ft,Mt,Et)=>{let _t=a(ft/.149);for(let Ct=0;Ct<_t;Ct++)Ut(ft*((Ct+.5)/_t-.5),.485,.015,ft/_t-.007,.865+d(.026),.044,h(bt),.811+d(.23),Et);for(let Ct of[.064,.887])R(0,Ct,.061,ft+.035,.097,.11,h(bt),.84);if(st){R(0,Mt-.028,.011,ft+.064,.167,.176,7165512);let Ct=a(ft/1.374);for(let ct=0;ct<=Ct;ct++)R((ft-.058)*(ct/Ct-.5),Mt*.515,.004,.126,Mt+.02,.123,h(bt),.87)}},Q=et(q,ot,1.115);O(V,2.138,he?2:1),Q();for(let ft of[-1,1]){let Mt=et(q+ft*(V*.5-.042),ot,.535,ft*u/2);O(1.052,2.138,he?2:1),Mt()}if(st){R(q,ht+.048,.679,V+.295,.132,1.472,6835e3);let ft=a(V/.185);for(let Mt=0;Mt<=ft;Mt++){let Et=q+(V+.23)*(Mt/ft-.5);j([Et,ht+.352,-.004],[Et,ht+.156,1.43],.068,h(C),6)}R(q,ht+.242,.705,V+.262,.061,1.49,10118477,.74,.892,(Mt,Et,_t)=>[Mt,Et+.094-_t*.143,_t])}I()}function kt(q,V,ot,st){I("linen");let dt=h([12095872,9992050,10915968,11637368]),ht=(O,Q)=>[q+(O-.5)*ot+.026*t(5*Q+O*2),V-st*(1-Q)+.034*t(O*6.4)+.024*e(23*O),.181+.029*t(34*O+Q*2)+.024*e(11*O+Q*.5)+.044*e(Q*u*.5)];k(44,12,ht,(O,Q)=>{let ft=O*4.1%1;return ft<.21||l(ft-.34)<.034?dt:13877676},(O,Q)=>.82+.181*t(34*O+Q*2)+.107*At(O*4,Q*3.4));for(let O of[.039,.948])J(Q=>ht(Q,O),36,.008,dt);I()}function re(q,V,ot,st){I("ceramic");let dt=st*.5,ht=(q+V)*.5,O=V-q,Q=-dt,ft=.816+d(.195);R(ht,ot-.034,Q,O+.191,.158,st+.436,xt);for(let Mt of[-1,1]){let Et=(Ct,ct)=>[ht+(O+.134)*(Ct-.5),ot+.051+ft*ct,Q+Mt*(dt+.306)*(1-ct)];$(Et(0,0),Et(1,0),Et(1,1),Et(0,1),h(C));let _t=a(O/.24);for(let Ct=0;Ct<=_t;Ct++)j(Et(Ct/_t,-.011),Et(Ct/_t,1),.062,h(C),5,.889+d(.196))}j([q-.15,ot+.906+ft-.836,Q],[V+.15,ot+.906+ft-.836,Q],.093,11626823,7);for(let Mt of[-1,1]){let Et=ht+O*.5*Mt;nt([Et,ot,.028],[Et,ot,-st],[Et,ot+.067+ft,Q],Jt)}for(let Mt=q+.125;Mt<V-.118;Mt+=.42)R(Mt,ot-.143,.151,.093,.144,.422,xt,.86);R(ht,ot-.269,.001,O+.054,.107,.192,mt,.711),I()}function te(q,V,ot,st,dt,ht,O,Q,ft,Mt=[],Et=[],_t=0,Ct=!1){Me=ot,It=_t*3+ot*8,Jt=Q,_e=h([14864059,12957869,15191733,13150865]),he=!Ct&&q<16.6&&V>-16.7;let ct=et(st*ot,0,0,-ot*u*.5),Rt=V-q,Ht=3.63+d(.29),oe=3.123+dt*ht,le=(q+V)*.5;I(),R(le,oe*.5-.074,-(Ht+2.24)*.5,Rt,oe+.148,Ht-2.24,Q,.641,1.04),R(le,(oe+3.16)*.5,-1.339,Rt,oe-3.16,1.797,Q,.86),R(le,-.059,-1.11,Rt,.116,2.27,mt,.61);for(let Yt of[-1,1])R(le+Yt*(Rt*.5-.071),oe*.496,-1.156,.142,oe,2.314,Q,.734,1.06);let Se=q;for(let[Yt,b,H,rt,it]of ft){let W=Yt-b*.5,vt=Yt+b*.5,Pt=M(Yt,H-.38);if(St(Se,W,-.026,3.151),St(W,vt,H,3.151),ee(Yt,b,H,rt,Pt),it&&Zt(Yt,H+.024,b*.505,it,.19+d(.044),Pt),he&&l(Yt)>3.56)for(let Xt of[-1,1]){let Wt=Yt+Xt*(b*.5+.067);for(let se=0;se<H/.083;se++)if(_()<(rt==="single"?.527:.831)){let ie=.126+d(.031);R(Wt,se*.083+.04,.014,ie,.069+d(.007),.039,h(C),(.96+d(.086))*M(Yt,se*.083))}_()<.71&&gt(Wt+Xt*.245,H+.35,.066,.712,.0097)}W-Se>.349&&R((Se+W)*.5,.103,.049,W-Se-.053,.236,.118,11375231,.461,.738),Se=vt}St(Se,V,-.026,3.151);for(let Yt=0;Yt<dt;Yt++){let b=3.151+Yt*ht,H=s(b+ht,oe);for(let rt=0;rt<O;rt++){let it=v(q,V,rt/O),W=v(q,V,(rt+1)/O),vt=(it+W)*.5+d(.107),Pt=s((W-it)*.628,.836+d(.138)),Xt=1.09+d(.219),Wt=b+.697+d(.068),se=Wt+Xt,ie=(rt*7+Yt*3+_t)%5;Mt.some(xe=>l(vt-xe[0])<xe[1]*.51)&&Yt===0&&(Wt=b+.053,se=b+1.929,ie=4);let ne=vt-Pt*.5,ge=vt+Pt*.5;St(it,ne,b,H),St(ne,ge,b,Wt),St(ne,ge,se,H),St(ge,W,b,H),jt(vt,Wt,Pt,se-Wt,ie,M(vt,Wt)),Yt&&(rt+_t)%4===1&&Zt(vt,se+.098,Pt*.51,.163,.125,.78),he&&Yt<2&&rt%2===0&&gt(ne-.111,se+.238,.097,.961,.009)}}for(let Yt of Mt)Dt(...Yt);for(let Yt of Et)kt(...Yt);if(!Ct){for(let H of[-1,1]){let rt=et(le+H*Rt*.5,0,-Ht*.5,H*u*.5);for(let it=0;it<dt;it++){let W=3.666+it*ht;for(let vt of[-.83,.822]){R(vt,W+.52,.008,.805,1.026,.079,5325363,.636);for(let Pt=0;Pt<6;Pt++)R(vt+.123*(Pt-2.5),W+.546,.051,.113,.996,.033,h(bt),.663);R(vt,W,.023,.943,.115,.201,mt),R(vt,W+1.081,.023,.953,.138,.184,xt)}}rt()}let Yt=g;for(let H of[-1,1])if(q<0&&H===1&&V>0||q<0&&H===1&&V<0&&l(V)<1||H<0&&q<=0&&q>-.9){let rt=et(le+H*Rt*.5,0,-Ht*.5,H*u/2);I("wood"),R(0,1.127,.026,1.545,2.28,.067,5126961,.72);for(let it=0;it<9;it++)R((it-4)*.153,1.11,.073,.142,2.24,.059,h(bt),.896,.97);for(let it of[.24,1.02,1.832])R(0,it,.117,1.416,.092,.058,7427911);for(let it of[-1,1])R(.367*it,1.149,.135,.061,.097,.043,4994858);R(0,2.281,.057,1.764,.157,.242,6310455,.738),I(),R(0,.052,.091,1.734,.133,.35,mt,.618),Zt(0,2.389,.74,.331,.182,.727),rt()}let b=et(le,0,-Ht,u);for(let H=0;H<=dt;H++)for(let rt=0;rt<O;rt++){let it=Rt*((rt+.5)/O-.5),W=(H?3.928+(H-1)*ht:.987)+d(.083),vt=.756+d(.09);if(R(it,W+.44,.038,vt,.978,.084,5259574,.536),R(it,W-.037,.078,vt+.143,.095,.178,mt,.81),R(it,W+.941,.051,vt+.201,.123,.149,xt,.81),(H+_t+rt)%3!==2){I("wood");for(let Pt=0;Pt<5;Pt++)R(it+vt*.191*(Pt-2),W+.444,.087,vt*.176,.854,.053,h(bt),.719,.948);R(it,W+.673,.122,vt,.043,.039,xt,.702),I()}}R(0,.219,.034,Rt-.009,.448,.118,10585968,.739),b(),g=Yt}re(q,V,oe,Ht),ct()}function Ot(q,V,ot,st,dt,ht=1,O=!0){let Q=st*(.268+d(.028)),ft=O?14:8,Mt=[[.006,.402,.41],[.041,.448,.52],[.091,.43,.65],[.176,.659,.816],[.345,.914,.87],[.456,1,.94],[.592,.984,1],[.726,.72,.98],[.805,.426,.875],[.901,.396,.88],[.937,.52,1.1],[.976,.549,.97],[1,.493,1.03],[.995,.38,.754],[.916,.296,.31],[.811,.314,.23],[.464,.752,.117],[.297,.007,.085]];if(O||(Mt=Mt.filter((Et,_t)=>[0,3,5,7,8,10,12,13,15,17].includes(_t))),tt(q,V,ot,Mt.map(([Et,_t,Ct])=>[Et*st,_t*Q,Ct]),ft,dt,ht),O){for(let Et of[-1,1])J(_t=>[q+Et*Q*(.377+.605*_t+.346*t(u*_t)),V+st*(.898-.317*_t+.052*t(u*_t)),ot],10,st*.032,dt,5,ht);for(let[Et,_t]of[[.425,.978],[.457,1.003],[.605,.97]])tt(q,V,ot,[[st*Et,Q*(_t+.014)],[st*(Et+.017),Q*(_t+.013)]],14,14793616,ht*.944)}}function ce(q,V,ot,st,dt,ht,O,Q,ft){let Mt=et(q,V,ot,O),Et=(_t,Ct)=>{let ct=Math.max(6e-4,1-_t*_t-Ct*Ct)**.536,Rt=Math.min(l(Ct-_t*.288+.354),l(Ct-_t*.268-.274)),Ht=r(-c(Rt*18,2))*x(1.3-l(_t)*1.6);return[ht*(.19+.81*ct-.135*Ht),Ht]};k(24,10,(_t,Ct)=>{let ct=(1-Ct*.993)*e(_t*p),Rt=(1-Ct*.993)*t(_t*p);return[st*ct,Et(ct,Rt)[0],-dt*Rt]},(_t,Ct,ct)=>{let[Rt,Ht]=Et(ct[0]/st,-ct[2]/dt),oe=x((Rt/ht-.414)*.935+.321*At(28*ct[0],22*ct[2])+.136*_()+Ht*.329);return Lt(Q,16047034,oe)},(_t,Ct)=>ft*(.643+s(1,Ct*4)*.436+d(.122)),!0),k(22,1,(_t,Ct)=>[st*e(_t*p)*(.001+.727*Ct),0,-dt*t(_t*p)*(.001+.727*Ct)],Q,ft*.445,!0),k(22,3,(_t,Ct)=>[st*e(_t*p)*(.726+.278*Ct**.369),ht*(Ct*.196),-dt*t(_t*p)*(.726+.278*Ct**.369)],Q,(_t,Ct)=>ft*(.41+.316*Ct),!0);for(let _t of[-1,1]){let Ct=(ct,Rt)=>{let Ht=(ct-.5)*1.424,oe=_t*.312+Ht*.277+Rt;return[st*Ht,Et(Ht,oe)[0]+.0021,-dt*oe]};k(15,3,(ct,Rt)=>Ct(ct,(Rt-.5)*.109*(.057+t(u*ct))),16043156,(ct,Rt)=>ft*(.833+Rt*.198))}Mt()}function X(q,V,ot,st,dt){let ht=O=>st*(.829+.173*O+.023*t(u*O));tt(q,V,ot,[[0,st*.81,.55],[dt*.5,st*.92,.7],[dt,st,.893],[dt-.012,st-.021,.619],[dt*.728,st*.87,.292],[dt*.713,.001,.252]],18,9004615,.77);for(let O=0;O<12;O++){let Q=O/12;J(ft=>[q+(ht(Q)+.003*t(36*u*ft+O*u))*e(ft*p),V+Q*dt+.0018*t(ft*51),ot+(ht(Q)+.003*t(36*u*ft+O*u))*t(ft*p)],36,.0093,h([9925709,11899234,11109204]),5,.844)}for(let O=0;O<16;O++){let Q=O/16*p;j([q+ht(0)*e(Q),V,ot+ht(0)*t(Q)],[q+ht(1)*e(Q),V+dt,ot+ht(1)*t(Q)],.0084,10585184)}J(O=>[q+st*e(O*p),V+dt,ot+st*t(O*p)],30,.015,9926482,6)}function Nt(){I("wood");let q=O=>[-7.015+3.866*O,2.408+.083*O+.033*t(4*O),1.124-.559*O],V=(O,Q)=>{let[ft,Mt,Et]=q(O);return[ft+(O?-.363:.268)*(1-Q)+.014*t(Q*7),.036+(Mt+.104)*Q,Et*Q+.269*(1-Q)+.028*e(Q*4)]};for(let O of[0,1]){let[Q,ft,Mt]=q(O),Et=[Q,2.92,.035];J(Rt=>V(O,Rt),15,Rt=>.037+.007*(1-Rt)+.003*t(Rt*11)+.004*e(Rt*24),6769716,7,1.037),j([Q,1.271,.017],V(O,.931),.0215,8675398,7),j(V(O,.953),Et,.019,7032374),j([Q,.975,.087],[Q,2.75,.084],.054,xt,7);let[_t,Ct,ct]=V(O,0);R(_t,.265,ct,.181,.584,.152,6705475,.707,.909);for(let Rt of[.176,.471])R(_t,Rt,ct,.202,.054,.178,4338987,.88);for(let Rt of[.391,.662,.875,.935]){let[Ht,oe,le]=V(O,Rt);j([Ht,oe,le],[Ht+.056,oe+.049,le+.037],Se=>.018-.009*Se,6769727)}for(let Rt=-3;Rt<=3;Rt++)J(Ht=>[Q+.064*e(Ht*p),ft+.063*t(Ht*p)+Rt*.009,Mt+.068*e(Ht*p)-.036*t(Ht*p)],14,.0058,9597009,5);J(Rt=>[Q+.047*e(18*Rt),ft-.219*Rt,Mt+.028*t(Rt*7)],12,.005,11305813,5)}J(O=>q(O*1.116-.058),18,.029,6769982,8),j([-7.176,2.918,.053],[-3.031,2.918,.053],.048,7755324,7),I("linen");let ot=14470320;function st(O,Q){let[ft,Mt,Et]=q(O),_t=.335*t(O*32+Q*2)+.167*t(O*47-Q*4)+.163*e(64*O+Q*Q)+.25*t(O*19),Ct=(.213-.061*_t)*t(Q*u),ct=r(-c((O-.04)*9,2))+r(-c((O-.77)*10,2));return[ft+.013*t(Q*7+O*7),v(Mt+.053,2.96,Q)-Ct+.044*_t+.039*ct*t(Q*u)+.052*t(O*3.4+Q),v(Et+.042,.031,Q)+_t*.018]}let dt=(O,Q)=>{let Mt=l(O-.228)<.052?9863799:O<.18?13547931:O>.671&&O<.76?10720130:ot,Et=x(.333+.35*At(O*8.38,Q*3.2)+.303*At(O*4,Q*2.9)-.069,.039,.576);return Lt(Mt,7490614,Et)};k(112,24,st,dt,(O,Q)=>.877+.09*t(57*O+4*Q)+.078*e(37*O-7*Q)+.039*At(41*O,16*Q)+d(.061));let ht=(O,Q)=>{let[ft,Mt,Et]=st(O,0),_t=.192+.043*e(15*O-.37)+.089*t(u*O)+.028*t(8.6*O+1.9)+.035*t(18*O+.13)+.006*e(124*O);return[ft+.016*t(42*O+2.1*Q)*Q,Mt-Q*_t,Et+.057*c(n(0,Q),.24)+.017*t(33*O+Q*3)+Q*.026*t(O*16)]};k(112,10,ht,dt,(O,Q)=>.918+.11*t(23*O+2*Q)+.14*t(58*O+4*Q)+.076*At(16*O,Q*1.79)-Q*Q*.089+d(.064));for(let O of[.017,.177,.278,.406,.677,.756,.972])J(Q=>st(O,Q),24,.0057,1289e4,5),J(Q=>ht(O,Q),8,.0056,11442553,4);for(let O=0;O<2;O++)k(20,8,(Q,ft)=>{let[Mt,Et,_t]=st(O,Q);return[Mt+.009*t(20*Q+ft),Et-ft*.212*t(u*Q),_t-ft*.05]},12494211,(Q,ft)=>.746+.146*t(Q*26+ft*3));for(let O=0;O<140;O++){let Q=_(),ft=ht(Q,1);j(ft,[ft[0]+d(.014),ft[1]-.006-_()*.027,ft[2]+d(.009)],.00158,12428683,4)}}function Vt(){A=T;let q=et(3.32,0,0,-u/2);I(),R(-5.381,.437,.129,2.88,.899,.675,9863019,.547,.881),R(-5.373,.868,.143,3.005,.128,.793,14272683,.717,1.06),R(-5.366,.124,.154,2.942,.216,.709,10192752,.542,.848),k(64,15,(st,dt)=>[-6.819+2.876*st,.213+.597*dt,.471+d(.0024)],(st,dt)=>Lt(12099465,9074536,x(.493+At(st*6.4,dt*1.68))),(st,dt)=>.733+.128*At(st*9,dt*2.1)+d(.117)-.098*t(u*9*st));for(let st=0;st<64;st++){let dt=-6.8+_()*2.86,ht=.841+d(.048),O=.003+_()*.039;nt([dt,ht,.541],[dt+O,ht+.008,.541],[dt+O*.421,ht+.009,.541],10453351,.916)}I("wood"),R(-4.73,.954,.143,.787,.037,.548,9663063,.913);for(let st of[-1,1])R(-4.73+st*.382,.989,.143,.028,.064,.557,8413256);R(-6.159,.941,.146,.654,.016,.465,11966325,.915);for(let st=0;st<8;st++)Ut(-6.873+st*.06,.51,-.029,.058,1.026,.054,xt,.784,1);R(-6.696,1.038,-.022,.485,.074,.194,lt,.85),I("ceramic"),Ot(-6.669,.934,.148,.449,13142617,.916),Ot(-6.74,.934,.36,.237,14795680,.85),Ot(-4.117,.934,.185,.527,9851189,.936),Ot(-4.201,.934,.366,.213,12154695,.943),Ot(-3.668,.004,.486,.582,11888452,.858),Ot(-3.304,.004,.539,.485,13998185,.93),Ot(-3.205,.004,.258,.396,12420712,.82),X(-7.32,.009,.424,.247,.451),I("bread");let V=[12154178,12944972,12681555,12220748];for(let st of[-4.922,-4.574])for(let dt of[.028,.281])ce(st,.972,dt,.176,.128,.133,d(.23),h(V),.938);ce(-4.79,1.091,.167,.195,.142,.147,-.19,12087357,1.037);for(let st=0;st<2;st++)ce(-6.31+st*.308,.949,.168,.164,.161,.142,d(.236),h(V),.91);ce(-5.742,.934,.238,.142,.121,.123,.347,h(V),.678);for(let st=0;st<5;st++){let dt=p*st/5;ce(-7.327+.127*e(dt),.401,.421+.121*t(dt),.082,.081,.128,dt,h(V),.863)}ce(-7.322,.474,.417,.104,.12,.102,1.923,12486993,.782);let ot=g;k(30,10,(st,dt)=>{let ht=.005+.995*(1-dt),O=st*p;return[-5.34+.158*ht*e(O),.933+.065*(1-ht*ht)**.72+d(.001),.04-.118*ht*t(O)]},14927511,(st,dt)=>.744+.205*dt+d(.065),!0);for(let st=0;st<45;st++){let dt=_()*p,ht=.19+_()*.041,O=-5.34+ht*e(dt),Q=.04+.76*ht*t(dt);nt([O,.933,Q],[O+.004,.934,Q-.001],[O,.933,Q-.006],15521981,.937)}g=ot,Nt(),q()}function Kt(q,V,ot){A=q===1?P:z,I();let st=et(q*V,0,0,-q*u*.5);for(let[dt,ht,O,Q]of ot)for(let ft=0;ft<72;ft++){let Mt=ft*2.399,Et=(ft/72)**.58,_t=.105-.066*Et,Ct=dt+O*Et*e(Mt),ct=ht+Q*Et*t(Mt),Rt=_t*(.447+_()*.592),Ht=h([11966852,11639941,12692112,12361866,13086618]),oe=.716+d(.081),le=.021+d(.008),Se=[];for(let Yt=0;Yt<8;Yt++){let b=p*Yt/8,H=Rt*(.38+_()*.857);Se.push([Ct+.89*H*e(b),ct+H*t(b)*1.38,le+d(.0056)])}for(let Yt=0;Yt<8;Yt++)nt(Se[Yt],Se[(Yt+1)%8],[Ct,ct,le+.004],Ht,oe)}st()}function Ft(){A=S,I("colosseum");let q=14075826,V=12562588,ot=8812649,st=4537139,dt=-14,ht=-92,O=36,Q=9.4,ft=22,Mt=-.18,_t=(1.15-Mt)/ft,Ct=[3.15,3.15,3.15,3.25],ct=(Ht,oe,le)=>[dt+oe*t(Ht),le,ht+oe*e(Ht)],Rt=Q;for(let Ht=0;Ht<4;Ht++){let oe=Ct[Ht],le=Rt+oe,Se=Ht===3;for(let Yt=0;Yt<ft;Yt++){let b=Mt+Yt*_t,H=b+_t,rt=O-2.35;$(ct(b,rt,Rt),ct(H,rt,Rt),ct(H,rt,le),ct(b,rt,le),st,.84,.92)}for(let[Yt,b,H]of[[Rt,.34,.42],[le-.38,.38,.58],[le-.12,.15,.86]])for(let rt=0;rt<ft;rt++){let it=Mt+rt*_t,W=it+_t,vt=O+H;$(ct(it,vt,Yt),ct(W,vt,Yt),ct(W,vt,Yt+b),ct(it,vt,Yt+b),q,.96,1.06),$(ct(it,O,Yt),ct(W,O,Yt),ct(W,vt,Yt),ct(it,vt,Yt),ot,.72,.78),$(ct(it,vt,Yt+b),ct(W,vt,Yt+b),ct(W,O,Yt+b),ct(it,O,Yt+b),q,1.04,1)}for(let Yt=0;Yt<ft;Yt++){let b=Mt+Yt*_t,H=b+_t,rt=(b+H)*.5,it=_t*.18,W=b+it,vt=H-it,Pt=Rt+.34,Xt=le-.38;for(let[ie,ne]of[[b,W],[vt,H]])$(ct(ie,O,Pt),ct(ne,O,Pt),ct(ne,O,Xt),ct(ie,O,Xt),V,.92,1.02);let Wt=_t*.072,se=O+.36;if($(ct(b-Wt,se,Pt),ct(b+Wt,se,Pt),ct(b+Wt,se,Xt),ct(b-Wt,se,Xt),q,.96,1.08),$(ct(b+Wt,O,Pt),ct(b+Wt,se,Pt),ct(b+Wt,se,Xt),ct(b+Wt,O,Xt),ot,.78,.85),Se){let ie=v(b,H,.3),ne=v(b,H,.7),ge=v(Pt,Xt,.26),xe=v(Pt,Xt,.74);Yt%2===0?($(ct(W,O,Pt),ct(vt,O,Pt),ct(vt,O,ge),ct(W,O,ge),V,.94,1),$(ct(W,O,xe),ct(vt,O,xe),ct(vt,O,Xt),ct(W,O,Xt),V,.96,1.04),$(ct(W,O,ge),ct(ie,O,ge),ct(ie,O,xe),ct(W,O,xe),V,.94,1),$(ct(ne,O,ge),ct(vt,O,ge),ct(vt,O,xe),ct(ne,O,xe),V,.94,1),$(ct(ie,O,xe),ct(ne,O,xe),ct(ne,O-1.4,xe),ct(ie,O-1.4,xe),st,.7,.65)):($(ct(W,O,Pt),ct(vt,O,Pt),ct(vt,O,Xt),ct(W,O,Xt),V,.95,1.03),$(ct(ie,O+.22,ge+.25),ct(ne,O+.22,ge+.25),ct(ne,O+.22,xe-.25),ct(ie,O+.22,xe-.25),q,.98,1.06))}else{let ie=Pt+(Xt-Pt)*.52,ne=(Xt-ie)*.88,ge=7;for(let xe=0;xe<ge;xe++){let We=xe/ge,Oe=(xe+1)/ge,De=v(W,vt,We),ue=v(W,vt,Oe),Ve=ie+ne*t(u*We),Pe=ie+ne*t(u*Oe);$(ct(De,O,Ve),ct(ue,O,Pe),ct(ue,O,Xt),ct(De,O,Xt),V,.94,1.02),$(ct(De,O,Ve),ct(ue,O,Pe),ct(ue,O-1.9,Pe),ct(De,O-1.9,Ve),st,.76,.66)}$(ct(W,O,Pt),ct(W,O-1.9,Pt),ct(W,O-1.9,ie),ct(W,O,ie),ot,.74,.82),$(ct(vt,O-1.9,Pt),ct(vt,O,Pt),ct(vt,O,ie),ct(vt,O-1.9,ie),ot,.8,.86)}}Rt=le}}function wt(){A=S;let q=te;q(.82,10.2,1,3.31,3,2.38,4,12887176,[[2.8,1.45,2.2,"single",.34],[6.8,1.65,2.24,"closed",.42]],[],[],11,!0),q(10.22,19.6,1,3.38,3,2.48,4,12097664,[[12.6,1.5,2.18,"closed",.3],[16.8,1.72,2.22,"single",.4]],[],[],12,!0),q(-10.4,-.82,-1,3.29,3,2.34,4,12493708,[[-8.2,1.55,2.22,"closed",.38],[-3.8,1.48,2.18,"single",.32]],[],[],13,!0),q(-19.6,-10.42,-1,3.34,3,2.44,4,13283478,[[-17.2,1.62,2.2,"single",.44],[-13.1,1.5,2.16,"closed",0]],[],[],14,!0),I();let V=et(-.4,0,22.8,u+.38),ot=(dt,ht,O,Q,ft,Mt)=>{I();let Et=Q/(ft+1),_t=a(O/1.95);R(dt,Q*.5-.06,ht-1.25,O,Q+.12,2.5,Mt,.58,1.12),R(dt,Q-.22,ht+.07,O+.17,.14,.27,12823960,.84);for(let ct=0;ct<ft+1;ct++){let Rt=(ct+.46)*Et,Ht=ct===0?2.28:1.2;for(let oe=0;oe<_t;oe++){let le=dt+O*((oe+.5)/_t-.5),Se=.82+d(.14);R(le,Rt,ht+.04,Se,Ht,.12,5654589,.62,.74),R(le,Rt-Ht*.5-.02,ht+.09,Se+.16,.11,.25,11968134,.84),R(le,Rt+Ht*.5+.03,ht+.08,Se+.17,.08,.16,11177330,.74)}}let Ct=et(0,0,ht);re(dt-O*.5,dt+O*.5,Q,2.5),Ct()};ot(-5.2,-1.2,5.8,11.4,3,12032900),ot(.2,-.3,5.6,10.6,3,13085585),ot(5.5,-.8,5.8,12.2,3,11441794),V(),I("basalt"),R(0,-.12,12.9,7.6,.22,23.2,4537656,.85,.9);let st=[5788496,5130828,4867656,5393742];for(let dt=0;dt<40;dt++)for(let ht=0;ht<12;ht++){let O=(ht+.5-6+.38*(dt%2))*.56,Q=1.66+dt*.55;R(O,-.018+d(.003),Q,.52,.05,.51,h(st),.68,.88+d(.09))}I(),I("ceramic"),Ot(2.75,.01,2.95,.58,12087369,.86,!1),Ot(2.6,.01,3.38,.44,13274722,.84,!1),Ot(-2.72,.01,4.25,.54,11035718,.82,!1),I("wood"),R(-2.75,.3,3.25,.64,.58,.88,xt,.72,.88)}let Qt=te,pe={house(){A=P,Qt(-11.664,.815,1,3.32,3,2.294,6,13082495,[[-10.543,1.032,2.198,"single",.257],[-8.397,1.384,2.184,"deep",0],[-5.356,2.659,2.557,"oven",.404],[-2.639,.968,2.108,"single",0],[-.583,1.144,2.167,"closed",.402]],[[-9.192,3.341,3.195,!0]],[[-6.966,3.904,.772,1.036]],1),Kt(1,3.32,[[-7.332,1.761,.147,.487],[-4.881,3.331,.213,.278],[-4.128,2.991,.213,.309],[-5.626,3.452,.471,.156],[-8.141,2.568,.245,.204],[-9.584,1.112,.263,.763]]),F([P])},shop(){Vt(),F([T])},east1(){A=w,Qt(-17.573,-11.668,1,3.224,3,2.48,3,13416610,[[-16.268,1.323,2.131,"deep",.599],[-14.394,1.432,2.089,"closed",.323],[-12.629,1.07,2.091,"closed",0]],[],[[-13.37,4.136,1.065,1.342]],4);let q=et(3.365,0,-19.123,-u/2);I("wood");for(let V of[-1.244,1.244])j([V,1.917,0],[V,2.316,1.064],.045,xt),j([V,2.316,1.064],[V,2.522,.017],.039,xt);j([-1.402,2.314,1.066],[1.416,2.314,1.066],.045,xt),I("linen"),k(26,7,(V,ot)=>[2.773*(V-.5),2.367+ot*.223-.119*t(ot*u)+.046*t(V*23.6+ot*2),1.104*(1-ot)],10721664,(V,ot)=>.844+d(.139)),k(26,4,(V,ot)=>[2.773*(V-.5),2.367-ot*.165+.046*t(V*23.6),1.104+.027*t(ot*4+V*9)],9340024,(V,ot)=>.91+d(.136)),q()},east2(){A=w,Qt(-24.932,-17.578,1,3.372,2,2.402,4,11767159,[[-23.932,1.16,2.141,"single",.487],[-21.799,1.761,2.3,"closed",0],[-19.094,1.898,2.145,"deep",.435]],[[-22.367,3.578,3.18,!1]],[],5),Qt(-31.29,-24.936,1,3.298,3,2.64,3,13480596,[[-29.97,1.47,2.17,"closed",0],[-27.338,1.836,2.107,"single",.284]],[],[],7),F([w])},east(){pe.east1(),pe.east2()},west1(){A=z,Qt(-.81,7.728,-1,3.323,2,2.38,4,12692632,[[.432,1.168,2.238,"closed",.347],[2.75,1.429,2.114,"single",0],[5.42,1.655,2.241,"deep",.482]],[],[],1),Qt(7.732,16.694,-1,3.276,3,2.211,4,12097153,[[8.459,1.051,2.316,"single",.36],[11.16,2.018,2.579,"deep",.451],[14.493,1.528,2.184,"single",.718]],[],[],3)},west2(){A=z,Qt(16.702,24.783,-1,3.369,2,2.564,4,11834493,[[17.77,1.473,2.276,"closed",.403],[20.413,1.598,2.243,"single",0],[23.254,1.427,2.144,"deep",.352]],[[21.754,3.422,3.183,!0]],[],1),Qt(24.79,30.464,-1,3.194,3,2.343,3,12692372,[[26.119,1.31,2.114,"deep",.333],[28.764,1.697,2.144,"single",0]],[],[],6),Kt(-1,3.276,[[9.567,1.761,.211,.457],[9.762,2.651,.264,.355],[11.112,3.488,.526,.196],[13.234,1.009,.236,.584],[13.037,3.146,.323,.465]]),F([z])},west(){pe.west1(),pe.west2()},farNorth(){A=S,Qt(-39.705,-31.293,1,3.34,3,2.27,4,13480087,[[-37.235,1.568,2.468,"single",0],[-32.77,1.071,2.108,"closed",.335]],[],[],9,!0),Qt(30.468,38.97,-1,3.091,3,2.644,5,15454125,[[32.453,1.607,2.245,"closed",.516],[35.983,1.757,2.202,"single",0]],[],[],7,!0),I();let q=g,V=et(.38,0,-42.914,-.428),ot=(st,dt,ht,O,Q,ft)=>{I();let Mt=O/(Q+1),Et=a(ht/1.917);R(st,O*.5-.062,dt-1.247,ht,O+.123,2.495,ft,.549,1.15),R(st,O-.219,dt+.07,ht+.173,.143,.273,12823960,.841),R(st,O-.487,dt+.05,ht+.106,.077,.116,12560015,.789);for(let Ct=0;Ct<Q+1;Ct++){let ct=(Ct+.456)*Mt,Rt=Ct===0?2.324:1.229;for(let Ht=0;Ht<Et;Ht++){let oe=st+ht*((Ht+.5)/Et-.5),le=.828+d(.163);if(R(oe,ct,dt+.041,le,Rt,.128,5654589,.619,.735),R(oe,ct-Rt*.5-.018,dt+.094,le+.16,.112,.262,11968134,.843),R(oe,ct+Rt*.5+.031,dt+.085,le+.176,.078,.168,11177330,.742),Ct===0||Ct===Q){let Se=et(0,0,dt+.073);Zt(oe,ct+Rt*.5+.019,le*.517,.183,.123,.858),Se()}}Ct===0&&R(st,ct+.933,dt+.058,ht+.122,.069,.172,12034703,.81)}let _t=et(0,0,dt);re(st-ht*.5,st+ht*.5,O,2.552),_t()};ot(-5.837,-1.661,5.916,11.4,3,11507847),ot(-1.799,-.567,3.644,7.6,2,12033669),ot(3.202,.071,6.389,9.2,3,11507843),ot(.519,-3.443,6.813,10.6,3,14269601),ot(7.213,-3.132,6.264,13.8,4,13284767),V(),I(),R(0,-.132,-39.527,14.98,.146,14.072,5327945,.531);for(let st=0;st<20;st++)for(let dt=0;dt<14;dt++){let ht=(dt+.5-7+.42*(st%2))*.53,O=-32.921-st*.62;R(ht,-.046+d(.002),O,.5,.07,.55,h([6182482,5393483,6116949,6445652]),.65,.86+d(.1))}g=q,Ft()},farRear(){wt(),F([S])},far(){pe.farNorth(),pe.farRear()}};return{root:E,shop:T,house:P,west:z,east:w,far:S,steps:pe}}var Pc=30,Ro=16,s_=i=>{let t=.5+.5*Tt(i);return Math.pow(t,1.5)*2-1};function Ic(i,t,e=0){let n=Tt(i),s=Bt(i),r=t+.14*t*(1-t),o=.243+.072*r+e,a=.148+.065*r+e;return[o*n-.012-.016*t,.854+.268*t+.003*Tt(5*i+1.35*t)+.003*Bt(3*i-2*t),.329+a*s+.007*t]}function Ud(i,t){let{grid:e,vertex:n,sweep:s,ell:r,rnd:o}=i,a=t.chest;e(56,8,!0,(f,m)=>n(Ic(f*ye,m,-.0045),6045226,a,.56-.24*m,3,0)),r([-.012,.855,.329],[.25,.012,.153],6900278,a,36,6,0,.9,3);for(let f=0;f<Pc;f++){let m=f/Pc*ye,p=Array.from({length:Ro+1},(g,_)=>{let d=_/Ro,h=m+.011*Tt(7*d+m*4)+.005*Bt(11*d+m);return[...Ic(h,d,.002),.0054+5e-4*Bt(2*h+7*d)]});s(p,f%2?9267015:9857860,a,5,1,(g,_)=>.96-.26*tn(_-.45)*2,1,[0,0,1],3)}let l=[9791558,8674109,9990225,10383698,9332811,8280641,9726798];for(let f=0;f<Ro;f++){let m=Pc*3,p=Array.from({length:m+1},(g,_)=>{let d=ye*_/m,h=(f+.5)/Ro+.0022*Tt(d*7+f*13)+.006*Tt(6*d+4*f/Ro);return[...Ic(d,h,.0035+.0073*Bt(d*Pc*.5+f*fn)+.0024*Bt(6*d+1.13*f)),.0073+8e-4*Bt(17*d+f)]});s(p,l[(f*11+1)%l.length],a,5,1,(g,_)=>.78+.12*Bt(g*ye)+.11*o()-.2*Gt(f,1,3)-.14*Gt(f,14,2.8),.97,[0,1,0],3)}for(let f of[0,1])for(let m=0;m<3;m++){let p=Array.from({length:180},(g,_)=>{let d=_*ye/179,h=d*26+m*ye/3,v=Ic(d,f,.004+.007*Bt(h));return[v[0],v[1]+.007*Tt(h),v[2],.0084]});s(p,[10712656,9594177,8805182][m],a,5,1,(g,_)=>.92+.1*Bt(g*ye)+.14*o(),1,[0,1,0],3)}e(36,15,!1,(f,m)=>{let p=f*2-1,g=1.025+.146*m+.023*Bt(4*p+m);n([p*.229-.057,g,.316+.041*Tt(9*f+m)-.079*m+.012*Tt(38*f+7*m)],7562072,a,.64+.12*Tt(f*35+3*m)+.035*o(),2,0)});let c=0;function u(f,m,p,g,_,d,h,v,x){let y=c++,E=Array.from({length:x},(T,P)=>(P-(x-1)*.5)*.57+.098*Tt(y+P));e(42,22,!0,(T,P)=>{let z=fn*(P-.5),w=T*ye,S=Bt(z),L=Tt(z),K=S*Tt(w),B=S*Bt(w),A=K-.2*B+.056*B*B+.026*Tt(B*6+y)+.021*Tt(w*13+7*z),D=E.reduce((nt,R)=>dn(nt,Gt(A,R,.087)),0)*qt(.28,.62,L),U=E.reduce((nt,R)=>dn(nt,Gt(A,R-.105,.09)),0)*qt(.35,.86,L),I=1+((Tt(3*w+5*z+y*7)+.44*Bt(9*w-7*z)+.35*Tt(7*w-4*z))*.024+.011*(o()-.5))-.122*D+.068*U,F=g*K*I,G=_*L*I*(L>0?1:.66),Z=d*B*I,et=F*Bt(h)+Z*Tt(h),pt=.56+.28*Bt(w*3+z*4+y)+.14*Tt(14*w+z*11)+.16*o(),$=D>.52?13802596:U>.56?15520426:L>.46&&pt>.46?14468262:L>.04?11827536:9722419;n([f+et*Bt(v)-G*Tt(v),m+et*Tt(v)+G*Bt(v),p+Z*Bt(h)-F*Tt(h)],$,a,(.88+.11*o()-.2*D+.065*U)*(.58+.4*qt(-.58,.63,L)),3,0)})}u(-.189,1.11,.347,.098,.087,.102,.5,-.17,2),u(-.1,1.095,.399,.101,.095,.088,1,-.17,2),u(.021,1.089,.427,.095,.083,.071,.2,.21,1),u(.124,1.104,.376,.102,.091,.101,.5,.136,2),u(-.17,1.169,.294,.15,.064,.086,-.235,-.2,3),u(.081,1.158,.284,.119,.065,.081,.075,.13,2)}function Nd(i,t){let{grid:e,vertex:n,sweep:s,ell:r,rnd:o,skin:a}=i,l=t.chest;for(let c of[-1,1]){let u=c<0?1:0,f=c<0?.369:.31,m=[c*f,1.168,.264],p=[c*(u?.297:.243),.924,.414],g=u?-.249:.205,_=[[c*.252,1.31,.098,.046],[c*.266,1.289,.13,.051],[c*(u?.305:.292),1.247,.18,.054],[c*(f-.026),1.211,.222,.048],[...m,.043],[c*(f+.01),1.137,.29,.052],[c*(f+.006),1.091,.328,.053],[c*(f-.014),1.029,.37,.043],[c*(f-.043),.976,.399,.034],[...p,.029],[g+c*.023,.9,.424,.034],[g,.88,.431,.035],[g-c*.015,.868,.429,.021]];s(_,a,l,24,4,(x,y)=>{let E=.085*Bt(ye*2*x-.5)*Gt(y,.52,.22)+.045*Tt(ye*4*x+y*3),T=-.22*Gt(y,.34,.09)-.24*Gt(y,.09,.09),P=-.09*Gt(y,.77,.025);return .87+E+T+P+.04*o()},.94,[0,0,1],0),r([g+c*.018,.902,.427],[.034,.036,.028],a,l,14,10,0,.86,0);let d=[[c*.061,1.382,.001,.041],[c*.118,1.382,.002,.062],[c*.16,1.375,.012,.075],[c*.198,1.362,.036,.083],[c*.236,1.337,.073,.088],[c*.263,1.296,.118,.085],[c*(u?.297:.286),1.26,.159,.088]],h=(x,y,E=0)=>{let T=y*6,[P,z,w,S]=ln(d,T),L=ln(d,dn(0,T-.28)),K=ln(d,mi(6,T+.28)),B=new i.T.Vector3(K[0]-L[0],K[1]-L[1],K[2]-L[2]).normalize(),A=new i.T.Vector3(-B.x*B.y,1-B.y*B.y,-B.z*B.y).normalize(),D=new i.T.Vector3().crossVectors(A,B),U=ye*x,Y=.65*s_(4*U+2*y)+.35*Tt(8*U-4*y),I=S+.01*Y+.004*Tt(2*U+y*6)-.004*Gt(y,.92,.026)+E,F=new i.T.Vector3(P,z,w).addScaledVector(A,Bt(U)*I).addScaledVector(D,-Tt(U)*I);return F.addScaledVector(B,y*.005*Bt(U*5+y)),[F.toArray(),Y]};e(48,24,!0,(x,y,E,T)=>{let[P,z]=h(x,y),w=Tt(16*x-5*y)*Tt(18*y+13*x),L=Bt(ye*x)>.955&&y>.18&&y<.82?9264980:T>=22?11903372:13812654;n(P,L,l,.78+.15*z+.06*o()-.14*Gt(y,.92,.05)+.09*w,2,.24*y)}),e(48,5,!0,(x,y)=>{let[E,T]=h(x,1-.138*y,-.049*y);n(E,9335907,l,.74-.45*y+.09*T,2,0)}),s(Array.from({length:49},(x,y)=>[...h(y/48,1)[0],.0032]),12298384,l,6,1,.89,1,[0,0,1],2);for(let x=0;x<4;x++){let y=.786+.127*x,E=.0103-49e-5*x,T=(S,L,K,B)=>{let A=y+S;return[-.012+c*(.248+K)*Tt(A),L,.329+(.161+K)*Bt(A),B]},P=[T(-.01,.899,.017,E*1.29),T(0,.878,.017,E*1.14),T(-.016,.856,.018,E),T(-.041,.838,.014,E),T(-.048,.831,-.009,E*.93),T(-.048,.835,-.029+.004*x,E*.75),T(-.048,.84,-.034+.004*x,E*.22)];P[0][0]=g+c*.025+c*(x-1.5)*.012,P[0][2]=.423-(x-1.5)*.013,s(P,a,l,10,3,(S,L)=>.84+.08*Bt(ye*3*L)-.16*L-.1*Gt(L,.49,.03)+.04*o(),1,[0,0,1],0);let z=P[1];r([z[0]+c*.003,z[1]+.002,z[2]+.003],[E,E*1.12,E],a,l,9,6,0,.86,0);let w=P[4];r([w[0]+c*.0045,w[1]-.0078,w[2]+.0034],[.0048,.0026,.0055],12092781,l,8,4,c*.31,.78,0)}let v=[[p[0]+c*.002,.928,.421,.021],[g+c*.024,.915,.449,.018],[g-c*.008,.925,.47,.014],[g-c*.047,.933,.483,.012],[g-c*.056,.938,.481,.006]];s(v,a,l,12,4,(x,y)=>.85+.07*Tt(12*x+y)-.15*Gt(y,.68,.055),1,[0,0,1],0),r([p[0],.927,.415],[.025,.027,.021],a,l,12,8,0,.88,0),r([g-c*.043,.937,.494],[.009,.006,.0025],13212290,l,9,5,c*.22,.86,0)}}function Fd(i,t){let{grid:e,vertex:n,ell:s,sweep:r,ribbon:o,rnd:a,skin:l,shade:c,lip:u,surf:f}=i,m=t.head,p=3483166,g=5060909,_=2365715,d=6244409,h=3483166,v=.91,x=.92,y=.92,E=1.535,T=(F,G,Z)=>[F*v,E+(G-E)*x,Z*y],P=([F,G,Z])=>[F*v,G*x,Z*y],z=F=>F.map(G=>[...T(G[0],G[1],G[2]),G[3]*v]),w=T(0,1.652,-.004);f(0,0);let S=[[1.355,.13,.094],[1.392,.1,.08],[1.432,.073,.068],[1.472,.06,.06],[1.512,.057,.057],[1.55,.055,.055],[1.584,.048,.048]];e(32,16,!0,(F,G)=>{let Z=F*ye,et=Tt(Z),pt=Bt(Z),[$,nt,R]=ln(S,G*(S.length-1)),k=Gt(tn(tn(et)-(.22+.48*G)),0,.24)*qt(-.1,.55,pt)*Gt(G,.48,.36),J=Gt(et,0,.22)*qt(.5,.95,pt)*Gt(G,.16,.18),j=Gt(G,.13,.12)*Gt(tn(et),.55,.32)*qt(.2,.85,pt),tt=nt+.0038*k+.0045*j,lt=R+.0032*k-.006*J+.0045*j,mt=tt*et,C=-.007+lt*pt+.005*G,bt=qt(.12,.86,G),xt=.78+.2*qt(0,.5,G)-.14*J+.05*k-.1*qt(.76,1,G)*qt(.2,.9,pt);n([mt,$,C],l,[m,bt,t.chest,1-bt],xt,0,0)});let L=[[1.522,.014,.078,.024],[1.53,.036,.096,-.004],[1.546,.054,.103,-.044],[1.57,.066,.105,-.062],[1.594,.071,.102,-.077],[1.618,.075,.101,-.089],[1.64,.076,.099,-.092],[1.662,.076,.103,-.09],[1.696,.073,.099,-.082],[1.734,.058,.068,-.067],[1.754,.031,.042,-.028],[1.762,.003,.01,.004]],K=new i.T.Color(l),B=new i.T.Color(10187876),A=new i.T.Color(u),D=new i.T.Color(h),U=new i.T.Color(c),Y=new i.T.Color;e(92,62,!0,(F,G)=>{let Z=F*ye,et=Bt(Z),pt=Tt(Z),[$,nt,R,k]=ln(L,G*(L.length-1)),J=nt*pt,j=tn(J),tt=Gt($,1.615,.022)*Gt(j,.046,.026)*qt(.05,.65,et),lt=Gt($,1.564,.024)*Gt(j,.055,.019)*qt(-.3,.45,et),mt=Gt($,1.584,.019)*Gt(j,.046,.018)*qt(.15,.75,et);J*=1+.022*tt+.026*lt-.012*mt;let C=ai(k,R,.5+.5*et),bt=.98,xt=0,At=0;if(et>-.05){let ee=C,jt=qt(.02,.52,et),Dt=Gt(j,.031,.0185)*Gt($,1.635,.0125),kt=Gt($,1.653,.0095)*Gt(j,.025,.032),re=Gt(j,0,.0095)*Gt($,1.622,.024)*.016,te=Gt(j,0,.0105)*Gt($,1.601,.0105)*.0205,Ot=Gt(j,.0135,.0058)*Gt($,1.598,.0062)*.0085,ce=Gt(j,.0085,.0038)*Gt($,1.593,.0032),X=Gt(j,0,.0048)*Gt($,1.585,.006)*.0022,Nt=qt(.027,.01,j),Vt=Gt($,1.5775-.0014*Bt(j*110),.0042)*Nt,Kt=Gt($,1.5725,.0018)*qt(.025,.005,j),Ft=Gt($,1.5685,.0048)*qt(.023,.006,j),wt=Gt($,1.559,.0055)*Gt(j,0,.022),Qt=Gt($,1.546,.012)*Gt(j,0,.022),pe=Gt(j,.018+.4*dn(0,1.602-$),.0045)*Gt($,1.586,.018),q=Gt($,1.624-.003*Bt((j-.031)*95),.0032)*Gt(j,.031,.017),V=Gt($,1.641+.0025*Bt((j-.031)*95),.0032)*Gt(j,.031,.018);C+=.0036*tt-.0016*mt+.0048*kt,C-=.0048*Dt,C+=re+te+Ot-.0036*ce,C-=X,C+=.0055*Vt-.0034*Kt+.006*Ft-.0028*wt+.0064*Qt,C+=.002*q+.0024*V-.0014*pe,C=ai(ee,C,jt),bt-=Dt*.15+ce*.34+Kt*.34+pe*.08+wt*.08,bt-=.08*Gt($,1.616,.018)*Gt(j,.012,.006),xt=ci(.18*tt+.2*Gt(j,0,.013)*Gt($,1.602,.012)),At=ci((Vt*.78+Ft*.72)*jt)}let Lt=Tt(320*J+68*$)*Bt(290*$-42*J),he=Tt(610*J-110*$)*Bt(540*$+85*J),It=.5+.3*Lt+.2*he,Jt=1.604+.036*qt(.022,.068,j)+.008*Tt(75*J+12*$)+.005*Lt,Me=qt(Jt+.026,Jt-.034,$)*qt(-.022,.036,C),_e=1-.86*Gt($,1.573,.0095)*Gt(j,0,.021),N=qt(1.572,1.538,$)*qt(.048,.006,j)*.3,M=Gt($,1.584,.0065)*Gt(j,.013,.017)*qt(.4,.84,et),at=Gt(j,.069,.012)*qt(.64,.18,et)*qt(-.26,.04,et)*Gt($,1.618,.042),yt=Gt(j,.031,.021)*Gt($,1.653-.0022*Bt((j-.01)*90),.0045)*qt(.48,.76,et),St=ci((Me*_e+N)*(.56+.44*It)+M*.8+at*.58);C+=.0028*St*qt(-.01,.05,C);let gt=Y.copy(K).lerp(B,xt*.22).lerp(A,At*.7).lerp(D,ci(St*.84+yt*.56));bt<.86&&gt.lerp(U,(.86-bt)*.24);let Zt=.82+.18*qt(1.524,1.586,$),Ut=bt*Zt*(1+.015*Lt);n(T(J,$,C),gt,m,Ut,St>.64?1:0,0)});for(let F of[-1,1]){s(T(F*.075,1.614,.005),P([.0095,.026,.013]),l,m,9,6,-F*.14,.92,0),s(T(F*.079,1.616,.015),P([.0055,.015,.005]),c,m,7,5,-F*.15,.8,0),s(T(F*.0305,1.635,.0892),P([.0104,.0074,.0082]),11972260,m,12,8,0,.82,0),s(T(F*.0298,1.6348,.095),P([.0048,.0046,.0028]),4073756,m,10,7,0,.92,4),s(T(F*.0296,1.6348,.097),P([.0022,.0022,.0014]),1445901,m,7,5,0,.95,4),r(z([[F*.016,1.6345,.0976,.0014],[F*.024,1.6382,.1002,.003],[F*.034,1.6384,.0982,.003],[F*.044,1.6355,.0912,.0015]]),l,m,6,2,.88,.68,[0,0,1],0),r(z([[F*.0175,1.6342,.0974,8e-4],[F*.025,1.6368,.0995,.0011],[F*.035,1.637,.0976,.0011],[F*.043,1.6352,.0915,7e-4]]),3877923,m,5,1,.76,.75,[0,0,1],1),r(z([[F*.0175,1.633,.098,.0011],[F*.03,1.6312,.0978,.0019],[F*.0425,1.6345,.0912,.001]]),l,m,6,2,.9,.75,[0,0,1],0);for(let G=0;G<5;G++){let Z=G/4,et=F*ai(.012,.048,Z),pt=1.65+.004*Tt(Z*fn)-.002*Z,$=ai(.105,.09,Z*Z)+.0024*Tt(Z*fn);o(z([[et,pt-.002,$,.0012],[et+F*.004,pt+.0015,$-6e-4,.0023],[et+F*.008,pt+.002,$-.0024,8e-4]]),G%2?p:_,m,.88,.4,1,w)}}function I(F,G,Z=0){let et=.024*Tt(7*F+.4)+.016*Bt(13*F)+.012*Tt(19*F-.7),pt=G*(1.04+.68*(1-Bt(F))+et*qt(.55,1,G)),$=.088+Z,nt=.111+Z,R=.12+Z;return[$*Tt(pt)*Tt(F),1.652+R*Bt(pt),nt*Tt(pt)*Bt(F)-.004]}e(44,16,!0,(F,G)=>{let Z=F*ye,et=Tt(Z*19+4*G+Tt(5*Z))+.45*Bt(Z*31-6*G);n(T(...I(Z,.01+.98*G,.0024*et+.003*qt(.2,.8,G))),p,m,(.76+.18*et)*(1.14-.38*G),1,0)});for(let F=0;F<88;F++){let G=F*2.39996%ye,Z=.03+.44*a(),et=mi(1.1,Z+.4+.38*a()),pt=.0068+.0068*a(),$=F%7===0?d:F%3===0?g:F%3===1?p:_,nt=(a()-.5)*.42,R=.007+.011*a(),k=Array.from({length:6},(J,j)=>{let tt=j/5,lt=ai(Z,et,tt),mt=G+nt*tt+.12*Tt(5.6*tt+F),C=I(mt,lt,R*Tt(fn*Math.pow(tt,.72))+.003*tt);if(Bt(mt)>.35&&lt>.68){let bt=(lt-.68)/.42;C[1]-=(.016+.012*(F%3)*.5)*bt,C[2]+=(.008+.006*a())*bt}return[C[0],C[1],C[2],pt*(.24+.76*Tt(fn*Math.pow(tt,.78)))]});o(z(k),$,m,(J,j)=>1.02-.24*j+.14*Bt(J*ye),.46,1,w)}for(let F=0;F<22;F++){let G=ai(-1.25,1.25,(F+.6*a())/22),Z=.012+.016*a(),et=(a()-.5)*.014,pt=I(G,.58+.16*a(),.006+.005*a()),$=I(G+(a()-.5)*.22,.88+.1*a(),.011+.007*a()),nt=[$[0]+et,$[1]-Z,$[2]+.01+.006*a(),.0016],R=F%4===0?d:F%3===0?g:p;o(z([[...pt,.0045],[...$,.0078],nt]),R,m,(k,J)=>.98-.18*J,.42,1,w)}for(let F of[-1,1]){for(let G=0;G<16;G++){let Z=(G+.5*a())/16,et=Z*1.15,pt=.016+.014*a(),$=F*Tt(et)*.068,nt=1.546+.034*Z*Z,R=.026+.08*Bt(et),k=[[$,nt,R,.0018],[$+F*.002,nt-pt*.55,R+.0035,.0025],[$+F*.001,nt-pt,R-.002,7e-4]];o(z(k),[h,g,p][G%3],m,.9,.38,1,w)}for(let G=0;G<6;G++){let Z=G/5,et=F*ai(.004,.03,Z),pt=1.585-.008*Z*Z,$=ai(.11,.099,Z*Z);o(z([[et,pt+.001,$,.0015],[et+F*.003,pt-.003,$+.0015,.0024],[et+F*.005,pt-.009,$-.001,8e-4]]),G%2?h:g,m,.9,.38,1,w)}}}var fh=13878446,ph=11838091,Od=6050640,r_=9008735,o_=4928295,Dc=(i,t)=>Math.sign(i)*Math.pow(tn(i),t),Qs=i=>{let t=.5+.5*Tt(i);return Math.pow(t,1.55)*2-1};function a_(i,t){let{grid:e,vertex:n,sweep:s,bone:r,ell:o,surf:a}=i,l=t.chest,c=t.hips;a(2,0),o([0,1.042,.002],[.154,.101,.118],ph,c,20,10,0,.85,2);for(let _ of gi)o([_*.156,1.369,-.009],[.076,.061,.082],fh,l,16,10,.119*_,.86,2);let u=[[1.017,.152,.128],[1.045,.154,.124],[1.08,.178,.139],[1.135,.174,.141],[1.235,.184,.142],[1.33,.208,.136],[1.392,.212,.118],[1.426,.182,.1],[1.448,.102,.078],[1.444,.082,.068]],f=_=>[l,qt(1.013,1.3,_),c,1-qt(1.013,1.3,_)],m=(_,d)=>{let[h,v,x]=ln(u,d*(u.length-1)),y=Tt(_),E=Bt(_),T=4.2*(_+.65*d)+.85*Tt(2*_-3*d),P=.65*Qs(T)+.35*Qs(7*_-3.2*d+.7*Bt(3*_)),z=.32*Qs(11*_+2.4*d+.6*Tt(4*_))*qt(.65,.05,d),w=.16*Tt(19*_+5*d)*qt(.85,.15,d),S=(.0125*P+.0075*z+.003*w)*qt(0,.12,d)*qt(1,.82,d),L=qt(.78,.98,d),K=(.056*dn(0,E)+.018*tn(y))*L;return[(v+S)*y,h+.008*Tt(3*_+2*d)*qt(1,.65,d)-K,(.014+S+x)*E+.003+.015*L,P+.5*z]};e(96,38,!0,(_,d)=>{let h=ye*_,[v,x,y,E]=m(h,d),T=.82+.14*E-.22*Gt(d,.14,.07)-.1*Gt(d,.88,.09),P=.045*Tt(23*h+41*d)+.055*Bt(8*h+15*d),z=tn(v+.018*(x-1.3))-.088,S=tn(z)<.019&&d<.91?Od:d>.95?ph:fh,L=.18*(1-d)*qt(.2,.85,tn(Tt(h)));n([v,x,y],S,f(x),T+P,2,L)}),e(72,5,!0,(_,d)=>{let h=_*ye,[v,x,y]=m(h,.96);n([v*(1-.38*d),x-.015*d,y*(1-.38*d)],8151634,l,.76-.36*d,2,0)}),s(Array.from({length:68},(_,d)=>{let h=d*ye/67,[v,x,y]=m(h,.96);return[v+.002*Tt(h),x+.001,y+.002*Bt(h),.0038]}),10189157,l,6,1,.9,1,[0,1,0],2);for(let _=0;_<3;_++)s(Array.from({length:68},(d,h)=>{let v=h*ye/67,x=1.033+_*.009+.009*Bt(v+1)-.008*Bt(2*v);return[.177*Tt(v),x,.16*Bt(v),.0065]}),[4533538,6767920,5387298][_],c,7,1,.92,1,[0,1,0],5);o([-.052,1.038,.147],[.022,.017,.018],6834228,c,10,7,0,.9,5),t.folds=gi.map(_=>r("Hem "+_,0,.52,0)),t.foldFront=r("Front centre",0,.52,0),t.foldBack=r("Rear centre",0,.52,0);let p=(_,d)=>{let h=_*ye,v=Tt(h),x=Bt(h),y=Qs(5*h+.85*Tt(2*h+2.5*d)+.4*d),E=Qs(9*h-.65*Bt(3*h+3*d)+.9*Tt(h)),T=.42*Tt(15*h+2*d),P=.56*y+.34*E+.18*T,z=.018*P*(1-.52*d)+.012*Tt(3*h-1.8*d)*(1-d),w=.222-.06*d+.014*Tt(fn*d),S=.152-.015*d+.012*Tt(fn*d),L=Dc(v,.85)*(w+z),K=Dc(x,.68)*(S+z)-.003*(1-d),B=ai(.522+.015*Tt(4*h+.4)+.01*Bt(3*h)+.006*P,1.043+.011*Tt(2*h-.75),d),A=qt(1.023,.435,B),D=qt(0,.113,tn(L)),U=[t.folds[L>0?1:0],A*D,x>=0?t.foldFront:t.foldBack,A*(1-D),c,1-A],Y=.78*Math.pow(1-d,1.45);return{x:L,y:B,z:K,b:U,sw:Y,f:.76+.16*P-.24*Gt(d,.92,.08)-.14*Gt(v,0,.12)*(1-d)}};t.skirt=[i.bindId()],e(92,26,!0,(_,d,h,v)=>{let{x,y,z:E,b:T,f:P,sw:z}=p(_,d),w=tn(x)/(.228-.06*d),S=.07*Tt(_*47+d*21)+.05*Bt(73*_+d*19)+.04*i.rnd(),L=w>.46&&w<.59?Od:v===0?ph:fh,K=_*ye,B=Gt(d,.08,.15)*(.45+.55*Bt(17*K-5*d));n([x,y,E],L,T,P*(1+S-.2*B-.12*Gt(d,.06,.11)),2,z)}),t.skirt.push(i.bindId());for(let _ of[.003,.022])s(Array.from({length:88},(d,h)=>{let v=h/87,x=p(v,_);return[x.x+.0025*Tt(ye*v),x.y,x.z+.0025*Bt(ye*v),_<.01?.0034:.0012]}),_<.01?11245180:12759448,d=>p(d,_).b,6,1,.84,1,[0,1,0],2);for(let _=0;_<2;_++)s([[-.055,1.04,.153,.004],[-.05-.008*_,.996,.175,.006],[-.042-.028*_,.95,.18,.005],[-.071+.017*_,.91+.018*_,.184,.003]],8082228,c,7,2,.92,1,[0,0,1],5);let g=[[.035,1.128,.172],[.048,1.213,.19],[.104,1.293,.182],[.143,1.367,.154],[.146,1.466,.042],[.136,1.461,-.045],[.11,1.375,-.13],[.044,1.24,-.167],[.023,1.129,-.169],[-.02,1.045,-.16]];e(24,36,!1,(_,d)=>{let[h,v,x]=ln(g,d*(g.length-1)),y=Qs(8*_+4*d)+.35*Bt(19*_-3*d),E=.0055*y;n([h+(_-.5)*.086,v+E*Gt(d,.5,.22)-.015*Gt(d,.5,.13)*(_-.4),x+E*Bt(d*fn)],_<.07||_>.93?9798252:13154723,f(v),.9+.12*y-.2*tn(d-.5),2,0)})}function c_(i,t){let{bone:e,sweep:n,ell:s,skin:r,vertex:o,grid:a}=i;for(let l of gi){let c=t[l]={},u=l*.083;c.thigh=e("Thigh "+l,u,.969,0),c.leg=e("Knee "+l,u,.52,0,c.thigh),c.foot=e("Heel "+l,u,.091,0,c.leg);let f=i.bindId();n([[u,.094,-.002,.034],[u,.155,-.013,.037],[u,.206,-.011,.039],[u,.222,-.01,.041],[u,.232,-.01,.038]],r,c.leg,18,3,(p,g)=>.92-.28*g,1,[0,0,1],0),c.skin=[f,i.bindId()],c.linen=[i.bindId()],a(36,22,!0,(p,g)=>{let _=.184+.408*g,d=p*ye,h=qt(.39,.499,_),v=.06+.016*g+.005*Qs(5*d+4*g)+.0025*Bt(11*d-g);o([u+v*Tt(d),_+.006*Tt(4*d+3*g),-.009+1.091*v*Bt(d)],g<.07?7560009:r_,[c.thigh,h,c.leg,1-h],.87-.38*g+.06*Bt(5*d),2,.22*(1-g))}),c.linen.push(i.bindId());let m=[[.002,.134,.054,.06],[.01,.14,.055,.06],[.024,.14,.057,.06],[.029,.134,.056,.059],[.05,.111,.054,.043],[.064,.091,.049,.028],[.095,.06,.045,.003],[.112,.048,.043,-.002],[.14,.046,.046,-.006],[.159,.049,.048,-.008]];c.boot=[i.bindId()],a(26,16,!0,(p,g)=>{let _=p*ye,[d,h,v,x]=ln(m,9*g),y=qt(.5,.97,Bt(_));o([u+v*Dc(Tt(_),.79)*(1+.03*Tt(4*_)),d+.005*y+g*.004*Bt(_),x+h*Dc(Bt(_),.88)],g<.117?3547674:o_,d>.112?c.leg:c.foot,.86+.1*Tt(7*_+6*g),5,0)}),s([u,.008,.06],[.053,.008,.133],3416856,c.foot,20,6,0,.9,5),c.boot.push(i.bindId());for(let p=0;p<2;p++)n(Array.from({length:24},(g,_)=>{let d=_*ye/23;return[u+.0475*Tt(d),.108+.031*p+.017*Bt(d+fn*p),-.007+.049*Bt(d),.0056]}),4138781,c.leg,7,1,1,1,[0,1,0],5);for(let p=0;p<2;p++)n([[u-.049,.036,.082+p*.024,.008],[u-.036,.058,.076+p*.024,.008],[u,.075,.077+p*.024,.009],[u+.037,.061,.077+p*.024,.008],[u+.05,.035,.084+p*.024,.007]],4927006,c.foot,6,2,.9,1,[0,0,1],5)}}function Bd(i){let t=wc(i,"pistor",7),e={},n=t.bone;e.hips=n("Pelvis",0,.929,0),e.chest=n("Chest",0,1.064,0,e.hips),e.head=n("Head",0,1.525,.003,e.chest);let s=null,r=new i.Vector3;return{get model(){return s},J:e,move:a=>{let l=ye*(a/lh+.06),c=.016*Tt(l),u=.902-.013*Bt(2*l+.28);e.hips.position.set(-c,u,0),e.hips.rotation.set(.011,.058*Bt(l),-.017*Tt(l)),e.chest.rotation.set(.041+.009*Bt(2*l+.51),-.058*Bt(l)+.025*hn(a,9),-.172+.031*Tt(l+.08));let f=(a%60+60)%60,m=1-qt(.55,3.93,f)+qt(57.7,60,f);e.head.position.y=.419,e.head.rotation.set(.123+.022*Tt(2*l-.5)+.038*hn(a,13),.185+.047*Tt(l+.8)+.101*hn(a,8)+.798*m,.033+.024*Tt(l+1),"YXZ");for(let v of gi){let x=e[v],y=Ec(a,lh,.06+(v>0?.5:0),.562,.094),E=y.mid,T=v*.083;x.thigh.position.set(T-c,u-.004*v*Tt(l),-.005*v*Bt(l)),x.ratio=js(i,x.thigh,x.leg,x.foot,T+v*.014*E*E,.091+y.height,y.z,.284*Tt(ye*y.swing)*E,v*.076),x.st=y}let p=gi.map(v=>{let x=e[v],y=x.leg.position.clone().applyQuaternion(x.thigh.quaternion).add(x.thigh.position),E=e.folds[v<0?0:1];return E.position.set(y.x-v*.083,.516+(y.y-.454)*.65,y.z-.016),E.position}),g=p[0],_=p[1],d=(g.z+_.z)*.5,h=Math.hypot(g.z-_.z,.039)*.5;return e.foldFront.position.set(-c*.27,(g.y+_.y)*.5,d+h),e.foldBack.position.set(-c*.27,(g.y+_.y)*.5,d-h),Tc(r.set(-.028,1.122,.336),e.chest)},stepHead(){Fd(t,e),c_(t,e)},stepDress(){a_(t,e)},stepBasket(){Ud(t,e),Nd(t,e),s=t.finish()}}}var Wr=14470064,Xr=13216124,mh=11898206,Lc=10187079,Po=7294514,l_=2235418,zd=1446417;function Uc(i,t,e){return 1+.075*Bt(58*t-92*e+28*i)+.068*Tt(74*i+82*e+18*t)+.048*Tt(210*i+115*t-75*e)}function h_(i,t){let{grid:e,vertex:n,sweep:s,ribbon:r,rnd:o,T:a}=i,l=t.barrel,c=[[-.288,.412,.004,.012],[-.266,.392,.052,.062],[-.218,.38,.072,.084],[-.162,.384,.075,.082],[-.102,.394,.066,.068],[-.044,.386,.069,.078],[.022,.362,.078,.106],[.086,.348,.084,.118],[.142,.354,.082,.112],[.192,.36,.069,.094],[.226,.368,.054,.074],[.248,.364,.006,.01]],u=new a.Color(Wr),f=new a.Color(Xr),m=new a.Color(mh),p=new a.Color(Lc),g=new a.Color;e(64,48,!0,(x,y)=>{let[E,T,P,z]=ln(c,(c.length-1)*y),w=ye*x,S=Tt(w),L=Bt(w),K=qt(-.45,-1,L)*.007,B=Gt(E,.115,.048)*Gt(tn(S),.82,.25)*qt(.1,-.65,L)*.011,A=Gt(E,.01,.065)*qt(.45,-.25,L)*.0028*Tt(E*115),D=qt(.25,1,L)*Gt(E,-.095,.075)*.018,U=(P+B+A)*S*(1+L*.04),Y=T-L*z+K+D,I=.09*Tt(19*E+4*w)+.06*Bt(31*E-7*w),F=qt(-.05,.62,L+I),G=qt(-.15,-.88,L-I*.7)*qt(-.24,.16,E),Z=g.copy(f).lerp(m,qt(.35,-.45,L+I)).lerp(p,G*.68).lerp(u,F*.88),et=(.74+.26*qt(.72,-.4,L))*Uc(U,Y,E)+.05*o();n([U,Y,E],Z,l,et,1,0)});let _=[[.095,.385,.064,.076],[.138,.392,.074,.08],[.192,.378,.071,.076],[.244,.342,.064,.082],[.288,.295,.058,.082],[.326,.248,.053,.074],[.362,.206,.048,.064],[.394,.182,.042,.052],[.416,.17,.032,.036],[.426,.162,.008,.012]];e(40,30,!0,(x,y)=>{let[E,T,P,z]=ln(_,y*(_.length-1)),w=ye*x,S=Bt(w),L=P*Tt(w),K=T-S*z,B=qt(.12,.62,y),A=qt(.66,.92,y),D=qt(-.05,.68,S),U=g.copy(m).lerp(f,qt(-.4,.3,S)).lerp(u,D*.82),Y=(.86-.16*S)*Uc(L,K,E);n([L,K,E],U,[l,1-B,t.neck,B-A,t.poll,A],Y,1,0)}),s([[0,.404,-.215,.027],[0,.41,-.265,.023],[.01,.396,-.331,.018],[.018,.368,-.396,.015],[.034,.326,-.462,.012],[.052,.294,-.53,.009],[.072,.286,-.582,.0055],[.082,.295,-.601,.0015]],Xr,x=>[t.tail,1-qt(.23,.68,x),t.tip,qt(.23,.68,x)],14,4,(x,y)=>.82+.18*Tt(ye*x)+.06*y,1.15,[0,1,0],1);let v=[0,.364,.185];for(let x=0;x<32;x++){let y=ye*x/32,E=Bt(y),T=Tt(y),P=.364+.064*T,z=.204+.016*E,w=T<-.1?Wr:Xr;r([[.066*E,P,z,.0035],[.069*E,P-.012,z+.015,.0045],[.067*E,P-.022-o()*.005,z+.024,.001]],w,[l,.45,t.neck,.55],.88,.32,1,v)}}function u_(i,t){let{grid:e,ell:n,sweep:s,ribbon:r,vertex:o,bone:a,rnd:l,T:c}=i,u=t.poll,f=new c.Color(Wr),m=new c.Color(Xr),p=new c.Color(mh),g=new c.Color(Po),_=new c.Color,d=[[.046,.506,.006,.01],[.056,.492,.021,.042],[.072,.486,.031,.054],[.1,.458,.038,.068],[.128,.432,.05,.072],[.162,.416,.062,.064],[.202,.404,.064,.058],[.236,.389,.054,.054],[.256,.378,.035,.038],[.262,.365,.004,.008]];e(48,36,!0,(h,v)=>{let[x,y,E,T]=ln(d,(d.length-1)*v),P=ye*h,z=Bt(P),w=E*Tt(P),S=y+z*T,L=Gt(x,.154,.02)*Gt(tn(w),.04,.013)*qt(.1,.55,z),K=Gt(x,.134,.016)*Gt(w,0,.024)*qt(.4,1,z);S+=.008*Gt(w,0,.02)*Gt(x,.112,.028)-.005*L-.005*K;let B=qt(.145,.06,x)*qt(.35,-.35,z),A=qt(.135,.055,x)*qt(.15,.85,z)*Gt(w,0,.028),D=Gt(w,0,.012)*qt(.11,.21,x)*qt(.3,.9,z),U=_.copy(p).lerp(m,.45+.3*B).lerp(f,ci(B*.75+D*.45)).lerp(g,A*.58);o([w,x,S],U,u,(.9+.12*z-.3*L+.05*l())*Uc(w,x,S),1,0)}),n([0,.048,.524],[.021,.015,.018],l_,u,18,10,0,.92,4),n([0,.056,.51],[.025,.015,.015],Po,u,14,8,0,.86,1);for(let h of gi){n([.011*h,.047,.538],[.0058,.0044,.0038],zd,u,10,6,0,.9,4),n([.039*h,.157,.476],[.011,.0095,.0085],Po,u,14,8,h*.18,.85,1),n([h*.04,.155,.479],[.0082,.0082,.0075],6043935,u,12,8,0,.94,4),n([h*.04,.154,.483],[.0046,.0048,.004],zd,u,10,6,0,.95,4),s([[h*.027,.156,.484,.0018],[h*.038,.165,.481,.003],[h*.048,.166,.476,.0026],[h*.055,.163,.463,6e-4]],Lc,u,7,2,.88,1,[0,0,1],1),s([[h*.025,.06,.498,.001],[h*.034,.079,.48,.002],[h*.041,.102,.445,.0022],[h*.039,.131,.418,6e-4]],4534564,u,6,2,.82,1,[0,0,1],1);let v=t["ear"+h]=a("Folding ear "+h,h*.058,.216,.391,u),x=[[.102,.082,.418,.002,.004],[.114,.086,.406,.006,.016],[.138,.088,.382,.008,.027],[.168,.082,.376,.01,.032],[.192,.074,.377,.011,.039],[.22,.057,.388,.011,.033],[.229,.049,.391,.003,.008]];e(20,20,!0,(y,E)=>{let[T,P,z,w,S]=ln(x,(x.length-1)*E),L=y*ye,K=qt(.7,.976,E),B=Bt(L),A=E>.48?Lc:Po;o([h*P+w*Tt(L)+h*.006*B*B,T+.004*B,z+S*B],A,[u,K,v,1-K],.88+.06*Bt(E*18+L*2)+.08*l(),1,0)})}}function d_(i,t){let{grid:e,vertex:n,ell:s,ribbon:r,bone:o,rnd:a,T:l}=i,c=new l.Color(Wr),u=new l.Color(Xr),f=new l.Color(mh),m=new l.Color(Lc),p=new l.Color;t.legs=[];for(let g of gi)for(let _ of[!0,!1]){let d=g*(_?.054:.058),h=_?.151:-.19,v=_?.437:.439,x=_?.207:.166,y=o((_?"Foreleg ":"Haunch ")+g,d,v,h),E=o((_?"Radius ":"Hock ")+g,d,x,h,y),T=o((_?"Front paw ":"Hind paw ")+g,d,.026,h,E),P={s:g,fore:_,x:d,z:h,arm:y,shin:E,hoof:T};t.legs.push(P);let z=_?[[.023,.013,0],[.044,.017,-.004],[.072,.014,-.006],[.102,.015,-.004],[.16,.017,-.006],[.196,.021,-.004],[.216,.023,-.002],[.248,.029,-.009],[.275,.039,-.008],[.316,.048,.004],[.362,.049,.007],[.4,.037,.005],[.434,.006,0]]:[[.023,.012,0],[.052,.014,-.008],[.088,.014,-.016],[.122,.013,-.009],[.146,.017,-.018],[.168,.016,-.011],[.212,.026,.006],[.246,.039,.014],[.288,.048,.024],[.336,.051,.012],[.374,.044,.003],[.406,.03,.005],[.422,.008,0]];e(24,30,!0,(w,S)=>{let[L,K,B]=ln(z,S*(z.length-1)),A=ye*w,D=Bt(A),U=qt(x-.029,x+.041,L),Y=qt(.232,.406,L),I=qt(.07,.025,L),F=qt(.28,.12,L)+.35*qt(0,-.7,g*Tt(A)),G=p.copy(_?f:m).lerp(u,qt(.34,.18,L)).lerp(c,ci(F*.85));n([d+K*.83*Tt(A)-g*.02*Y*Y,L,h+B+K*D*(L>.22?_?1.18:1.48:1.04)],G,[t.barrel,Y,y,U-Y,E,1-U-I,T,I],(.79+.08*Bt(A*3+S*7)+.12*a())*Uc(d,L,h),1,0)});for(let w=0;w<4;w++){let S=.24+w*.036,L=h-(_?.028:.048);r([[d,S,L,.003],[d,S-.022,L-.014,.004],[d,S-.04,L-.02,8e-4]],Xr,[t.barrel,.3,y,.7],.85,.3,1)}P.sole=[i.bindId()],s([d,.021,h+.006],[.024,.02,.028],Wr,T,14,9,0,.82,1);for(let w=-1;w<=1;w++){let S=h+.032-.005*tn(w);s([d+w*.014,.012,S],[.009,.012,.018],Wr,T,10,8,0,.84,1),s([d+w*.014,.007,S+.016],[.003,.004,.005],Po,T,6,4,0,.92,5)}P.sole.push(i.bindId())}}function gh(i){let t=wc(i,"canis",4),e={},n=t.bone;e.barrel=n("Rib cage",0,.347,-.036),e.neck=n("Throat",0,.37,.163,e.barrel),e.poll=n("Skull",0,.201,.373,e.neck),e.tail=n("Tail base",0,.406,-.246,e.barrel),e.tip=n("Tail tip",.016,.363,-.396,e.tail),h_(t,e),u_(t,e),d_(t,e);let s=t.finish(),r=new i.Vector3;function o(a){let l=a*ye,c=.006*Tt(l-.68),u=.005*Bt(l*2+.18),f=.041*Bt(l+.8),m=.017*Tt(l*2+.09);e.barrel.position.set(c,.347+u,-.036),e.barrel.rotation.set(m,.035*Tt(l-.34),f);let p=.5+.5*hn(a,17,.62),g=qt(.65,.96,hn(a,7,-1.19));e.neck.rotation.set(-.015+.037*p+.009*Bt(l*3)-.345*g,.127*hn(a,14,.18)-.035*Tt(l),-.017*hn(a,11)),e.poll.rotation.set(.016+.033*Bt(4*l)+.027*Tt(3*l)-.493*g,.058*hn(a,20,.43)+.053*hn(a,6,.62),.097*hn(a,13,.21)),e.tail.rotation.set(.077+.21*hn(a,28,.64)+.23*g,.27*hn(a,69)+.23*hn(a,46,.71),.116*Tt(l)),e.tip.rotation.set(.168+.35*hn(a,25),.367*hn(a,69,-1.14),.132*Bt(l));for(let _ of gi)e["ear"+_].rotation.set(.071*Bt(l*2+.2*_)+.13*g,.02*Tt(l+_),_*(.03+.094*hn(a,47,_*.6)+.19*g));for(let _ of e.legs){let{s:d,fore:h,x:v,z:x,arm:y,shin:E,hoof:T}=_,P=Ec(a,1,.13+(d>0?.5:0)+(h?.79:0),.634,h?.036:.039,.3);y.position.set(v+c,(h?.419:.418)+u+f*v-m*x,x-.004*d*Tt(l)),_.ratio=js(i,y,E,T,v+d*.007*P.mid*P.mid,.026+P.height,x+P.z,(h?.273:.221)*P.mid*P.mid,d*.036,h?-1:1),_.st=P}return Tc(r.set(0,.05,.516),e.poll)}return{model:s,J:e,move:o}}var{PI:Ge,sin:zt,cos:de,abs:Qn,exp:f_,sqrt:Yr,min:Bi,max:$e}=Math,Ze=2*Ge,Ne=(i,t,e)=>i+(t-i)*e,_i=i=>Bi(1,$e(0,i));function ae(i,t,e){return e=_i((e-i)/(t-i)),e*e*(3-2*e)}var yn=i=>i*i,fe=(i,t,e)=>f_(-yn((i-t)/e));var tr=([i,t,e])=>{let n=1/(Yr(i*i+t*t+e*e)||1);return[i*n,t*n,e*n]},qr=([i,t,e],[n,s,r])=>[t*r-e*s,e*n-i*r,i*s-t*n],kd=(i,t)=>[i[0]-t[0],i[1]-t[1],i[2]-t[2]];function er(i,t){let e=Math.floor(t),n=t-e;if(e>=i.length-1)return i[i.length-1];let s=i[$e(0,e-1)],r=i[e],o=i[e+1],a=i[Bi(i.length-1,e+2)];return r.map((l,c)=>l+.5*n*(o[c]-s[c]+n*(2*s[c]-5*l+4*o[c]-a[c]+n*(3*(l-o[c])+a[c]-s[c]))))}function Vd(i,t,e){let n=t===3||t===7,s=[],r=[],o=[],a=[],l=[],c=[],u=[],f=[],m=new Map,p=3917+t*56093+e*32177,g=2,_=0;function d(){return p=Math.imul(p,1664525)+1013904223>>>0,p/4294967296}function h(B,A,D,U,Y){let I=new i.Bone;return I.name=B,I.rest=new i.Vector3(A,D,U),I.position.copy(I.rest),Y&&(I.position.sub(Y.rest),Y.add(I)),I.home=I.position.clone(),I.idInSkin=f.length,f.push(I),I}let v=new i.Group;v.name=["Clavi","Brown mantle","Woman with basket","Citizen","Ochre mantle","Veiled lady","Speaker","Elder","Witness"][t];function x(B,A=0){g=B,_=A}function y(B,A,D,U=1,Y=g,I=_){s.push(B[0],B[1],B[2]);let F;if(typeof A=="number"?(F=m.get(A),F||(F=new i.Color(A),m.set(A,F))):F=A,o.push(Math.min(1,F.r*U),Math.min(1,F.g*U),Math.min(1,F.b*U)),c.push(Y),u.push(I),D.idInSkin!==void 0)a.push(D.idInSkin,0,0,0),l.push(1,0,0,0);else for(let G=0;G<8;G+=2)a.push(D[G]?.idInSkin||0),l.push(D[G+1]||0)}function E(B,A,D,U){let Y=s.length/3,I=D?B:B+1;for(let F=0;F<=A;++F)for(let G=0;G<I;++G){if(U(G/B,F/A,G,F),F===A||G===B)continue;let Z=Y+F*I+G,et=Z+(G+1===I?1-I:1);r.push(Z,et,et+I,Z,et+I,Z+I)}}function T([B,A,D],[U,Y,I],F,G,Z=10,et=7,pt=0,$=1,nt=g){let R=de(pt),k=zt(pt);E(Z,et,!0,(J,j)=>{let tt=Ze*J,lt=Ge*(j-.5),mt=$e(.002,de(lt)),C=U*mt*zt(tt),bt=Y*zt(lt);y([B+R*C-k*bt,A+k*C+R*bt,D+I*mt*de(tt)],F,G,$*(.9+.1*j),nt,0)})}function P(B,A,D,U=7,Y=2,I=1,F=1,G=[0,0,1],Z=g){let et=(B.length-1)*Y,pt=Y===1?B:Array.from({length:et+1},(k,J)=>er(B,J/Y)),$=G,nt,R;E(U,et,!0,(k,J,j,tt)=>{let lt=pt[tt];if(!j){let Lt=tr(kd(pt[Bi(et,tt+1)],pt[$e(0,tt-1)]));nt=tr(qr(Lt,$)),!nt[0]&&!nt[1]&&!nt[2]&&(nt=tr(qr(Lt,[1,0,0]))),R=$=qr(nt,Lt)}let mt=Ze*k,C=$e(5e-5,lt[3]),bt=C*zt(mt),xt=C*de(mt)*F,At=[lt[0]+nt[0]*bt+R[0]*xt,lt[1]+nt[1]*bt+R[1]*xt,lt[2]+nt[2]*bt+R[2]*xt];y(At,A,typeof D=="function"?D(J,At):D,typeof I=="function"?I(k,J,At):I,Z,0)})}function z(B,A,D,U=1,Y=.44,I=1,F=null){if(!F){P(B,A,D,6,1,U,Y,[0,1,0],I);return}let G=B.length-1,Z,et;E(6,G,!0,(pt,$,nt,R)=>{let k=B[R];if(!nt){let C=tr(kd(B[Bi(G,R+1)],B[$e(0,R-1)])),bt=tr([k[0]-F[0],k[1]-F[1],k[2]-F[2]]);Z=tr(qr(C,bt)),!Z[0]&&!Z[1]&&!Z[2]&&(Z=tr(qr(C,[1,0,0]))),et=qr(Z,C)}let J=Ze*pt,j=$e(5e-5,k[3]),tt=j*zt(J),lt=j*de(J)*Y,mt=[k[0]+Z[0]*tt+et[0]*lt,k[1]+Z[1]*tt+et[1]*lt,k[2]+Z[2]*tt+et[2]*lt];y(mt,A,typeof D=="function"?D($,mt):D,typeof U=="function"?U(pt,$,mt):U,I,0)})}function w(){let B=new i.BufferGeometry;B.setAttribute("position",new i.Float32BufferAttribute(s,3)),B.setAttribute("color",new i.Float32BufferAttribute(o,3)),B.setAttribute("aSurf",new i.Float32BufferAttribute(c,1)),B.setAttribute("aSway",new i.Float32BufferAttribute(u,1)),B.setAttribute("skinIndex",new i.Uint16BufferAttribute(a,4)),B.setAttribute("skinWeight",new i.Float32BufferAttribute(l,4)),B.setIndex(r),B.computeVertexNormals();let A=new i.MeshStandardMaterial({vertexColors:!0,roughness:.82,metalness:0,side:i.DoubleSide}),D=new i.SkinnedMesh(B,A);A.userData.kind="citizen",A.name="Wool and linen · residents",D.name=v.name+" • articulated textile and figure";for(let U of f)U.parent||D.add(U);return D.updateMatrixWorld(!0),D.bind(new i.Skeleton(f)),D.frustumCulled=!1,D.castShadow=!0,D.receiveShadow=!0,v.add(D),v}let S=[10845537,10450522,9990487,11832435,10648158,11108967,10187609,10582623,10977380][e%9];return{T:i,type:t,index:e,elder:n,skin:S,shade:n?7689539:8084039,lip:n?7884870:8936014,rnd:d,bone:h,surf:x,vertex:y,grid:E,ell:T,sweep:P,ribbon:z,finish:w}}function Hd(i,t){let{type:e,index:n,grid:s,vertex:r,ell:o,sweep:a,ribbon:l,rnd:c,skin:u,shade:f,lip:m}=i,p=t.head,g=e===2||e===5,_=!g&&(e===3||e===6||e===0||e===7),d=[3548959,4075558,4008481,4535595,5983297,3615009,3746595,7300188,3812131][e],h=d,v=d+1577486,x=d+2497814,y=$e(1905679,d-1182986),E=n===3,T=n===4,P=n===2,z=g?.89:.91,w=g?.91:.92,S=g?.9:.92,L=1.535,K=(nt,R,k)=>[nt*z,L+(R-L)*w,k*S],B=([nt,R,k])=>[nt*z,R*w,k*S],A=nt=>nt.map(R=>[...K(R[0],R[1],R[2]),R[3]*z]),D=K(0,1.65,-.004),U=g?[[1.358,.118,.086],[1.396,.092,.074],[1.438,.068,.062],[1.482,.055,.053],[1.522,.052,.051],[1.556,.051,.05],[1.584,.044,.044]]:[[1.355,.13,.094],[1.394,.1,.08],[1.434,.074,.068],[1.474,.061,.06],[1.514,.058,.057],[1.552,.056,.055],[1.584,.048,.048]];s(26,14,!0,(nt,R)=>{let k=nt*Ze,J=zt(k),j=de(k),[tt,lt,mt]=er(U,R*(U.length-1)),C=fe(Qn(Qn(J)-(.22+.46*R)),0,.25)*ae(-.1,.55,j)*fe(R,.46,.35),bt=fe(J,0,.22)*ae(.5,.95,j)*fe(R,.16,.18),xt=fe(R,.13,.12)*fe(Qn(J),.55,.32)*ae(.2,.85,j),At=(lt+(g?.0016:.0036)*C+.0035*xt)*J,Lt=-.007+(mt+(g?.0014:.003)*C-.0045*bt+.0035*xt)*j+.005*R,he=ae(.12,.86,R),It=.8+.18*ae(0,.48,R)-.1*bt+.04*xt-.08*ae(.76,1,R)*ae(.2,.9,j);r([At,tt,Lt],u,[p,he,t.chest,1-he],It,0,0)});let Y=[[1.522,.013,.078,.026],[1.531,g?.034:.037,.096,-.002],[1.548,g?.05:.055,.103,-.044],[1.572,g?.062:.066,.105,-.062],[1.595,g?.068:.071,.102,-.077],[1.618,.074,.101,-.089],[1.64,.075,.099,-.091],[1.66,.075,.103,-.088],[1.696,.073,.099,-.081],[1.734,.058,.068,-.065],[1.754,.03,.042,-.026],[1.762,.003,.01,.004]],I=new i.T.Color(u),F=new i.T.Color(g?10845808:10187876),G=new i.T.Color(m),Z=new i.T.Color(T?4996919:h),et=new i.T.Color(f),pt=new i.T.Color;s(70,48,!0,(nt,R)=>{let k=nt*Ze,J=de(k),j=zt(k),[tt,lt,mt,C]=er(Y,R*(Y.length-1)),bt=lt*j*(g?.98:1),xt=Qn(bt),At=fe(tt,1.614,.024)*fe(xt,.045,.026)*ae(.05,.65,J),Lt=fe(tt,1.564,.022)*fe(xt,.054,.019)*ae(-.3,.45,J),he=g?0:fe(tt,1.584,.019)*fe(xt,.045,.018)*ae(.15,.75,J);bt*=1+(g?.012:.02)*At+(g?-.01:.024)*Lt-.01*he;let It=Ne(C,mt,.5+.5*J),Jt=.98,Me=0,_e=0,N=0;if(J>-.04){let yt=It,St=ae(.02,.52,J),gt=fe(xt,.031,.018)*fe(tt,1.635,.012),Zt=fe(tt,1.653,.0095)*fe(xt,.025,.031),Ut=fe(xt,0,g?.008:.0095)*fe(tt,1.622,.024)*(g?.0135:.016),ee=fe(xt,0,g?.009:.0105)*fe(tt,1.601,.0102)*(g?.0165:.02),jt=fe(xt,.0125,.0055)*fe(tt,1.598,.006)*(g?.0068:.0085),Dt=fe(xt,.008,.0036)*fe(tt,1.593,.003),kt=ae(g?.024:.027,.008,xt),re=fe(tt,1.577-.0013*de(xt*115),.0042)*kt,te=fe(tt,1.5725,.0017)*ae(.023,.004,xt),Ot=fe(tt,1.568,.0048)*ae(.021,.005,xt),ce=fe(tt,1.559,.0052)*fe(xt,0,.02),X=fe(tt,1.546,.0115)*fe(xt,0,.02),Nt=fe(xt,.018+.38*$e(0,1.602-tt),.0045)*fe(tt,1.586,.017);It+=(g?.0022:.0034)*At-.0015*he+(g?.002:.0046)*Zt,It-=(g?.003:.0046)*gt,It+=Ut+ee+jt-.0032*Dt,It+=.0052*re-.003*te+.0058*Ot-.0024*ce+(g?.0045:.0062)*X,It-=(g?4e-4:.0014)*Nt,It=Ne(yt,It,St),Jt-=gt*(g?.1:.14)+Dt*.3+te*.32+Nt*(g?.03:.08)+ce*.06,Jt-=.07*fe(tt,1.615,.017)*fe(xt,.011,.006),Me=_i((g?.22:.16)*At+.16*fe(xt,0,.012)*fe(tt,1.601,.011)),_e=_i((re*.8+Ot*.74)*St)}if(_){let yt=zt(310*bt+64*tt)*de(280*tt-38*bt),St=zt(590*bt-102*tt)*de(510*tt+78*bt),gt=.5+.3*yt+.2*St,Zt=(T?1.608:P?1.602:1.598)+.036*ae(.022,.068,xt)+.008*zt(75*bt+12*tt)+.005*yt,Ut=ae(Zt+.026,Zt-.034,tt)*ae(-.022,.036,It),ee=1-.86*fe(tt,1.573,.0095)*fe(xt,0,.021),jt=ae(1.572,1.538,tt)*ae(.048,.006,xt)*(T?.36:.28),Dt=fe(tt,1.584,.0065)*fe(xt,.013,.017)*ae(.4,.84,J),kt=fe(xt,.069,.012)*ae(.64,.18,J)*ae(-.26,.04,J)*fe(tt,1.618,.042),re=T?.95:P?.86:.76;N=_i(((Ut*ee+jt)*(.56+.44*gt)+Dt*.8+kt*.56)*re),It+=(T?.0036:.0024)*N*ae(-.01,.05,It)}let M=fe(xt,.031,.02)*fe(tt,1.653-.0022*de((xt-.01)*90),g?.0034:.0044)*ae(.48,.76,J),at=pt.copy(I).lerp(F,Me*.2).lerp(G,_e*(g?.76:.68)).lerp(Z,_i(N*.84+M*(g?.48:.56)));Jt<.86&&at.lerp(et,(.86-Jt)*.22),r(K(bt,tt,It),at,p,Jt*(.82+.18*ae(1.524,1.586,tt)),N>.64?1:0,0)});for(let nt of[-1,1]){o(K(nt*.075,1.613,.006),B([.0095,.025,.013]),u,p,8,6,-nt*.14,.92,0),o(K(nt*.079,1.615,.015),B([.0055,.014,.005]),f,p,6,5,-nt*.15,.8,0);let R=E?1.634:1.6348,k=E?1.6374:1.6382;o(K(nt*.0305,1.6348,.0892),B([.0102,.0072,.008]),12038053,p,11,7,0,.82,0),o(K(nt*.0298,R,.0948),B([.0046,.0044,.0026]),g?4862242:4139549,p,9,6,0,.92,4),o(K(nt*.0296,R,.0966),B([.0021,.0021,.0013]),1445901,p,6,5,0,.95,4),a(A([[nt*.0165,1.6342,.0974,.0013],[nt*.024,k,.0998,.0029],[nt*.034,k+2e-4,.0978,.0029],[nt*.043,1.6352,.0912,.0013]]),u,p,6,2,.9,.68,[0,0,1],0),a(A([[nt*.018,1.6338,.0973,7e-4],[nt*.025,k-.0012,.0992,.001],[nt*.035,k-.001,.0972,.001],[nt*.042,1.635,.0914,7e-4]]),4075302,p,5,1,.76,.75,[0,0,1],1),a(A([[nt*.018,1.633,.0976,.001],[nt*.03,1.6312,.0974,.0018],[nt*.042,1.6345,.0912,9e-4]]),u,p,6,2,.92,.75,[0,0,1],0);for(let J=0;J<4;J++){let j=J/3,tt=nt*Ne(.013,.046,j),lt=1.65+.0038*zt(j*Ge)-.002*j,mt=Ne(.104,.09,j*j)+.0024*zt(j*Ge);l(A([[tt,lt-.0015,mt,.001],[tt+nt*.004,lt+.0012,mt-6e-4,g?.0016:.0022],[tt+nt*.008,lt+.0016,mt-.0024,7e-4]]),h,p,.88,.4,1,D)}}function $(nt,R,k=0){let J=.024*zt(7*nt+.4)+.016*de(13*nt)+.012*zt(19*nt-.7),j=R*(1.04+(g?.74:.67)*(1-de(nt))+J*ae(.55,1,R)),tt=(g?.09:T?.091:.088)+k,lt=(g?.113:T?.114:.111)+k,mt=(g?.119:T?.122:.119)+k;return[tt*zt(j)*zt(nt),1.65+mt*de(j),lt*zt(j)*de(nt)-.004]}if(s(38,15,!0,(nt,R)=>{let k=nt*Ze,J=zt(k*19+4*R+zt(5*k))+.42*de(k*31-5*R);r(K(...$(k,.01+.98*R,.0024*J+.003*ae(.2,.8,R))),h,p,(.76+.18*J)*(1.14-.38*R),1,0)}),g){for(let k of[-1,1]){for(let j=0;j<14;j++){let tt=j/13,lt=.04+.28*tt,mt=Array.from({length:10},(bt,xt)=>{let At=xt/9,Lt=k*(.06+Ne(1.28,3.02,At)*(.84+.22*tt)),he=Ne(lt,1.04-.05*tt,Math.pow(At,.82)),It=$(Lt,he,.005+.007*zt(At*Ge)+.004*zt(At*9+j));if(At>.15&&At<.88){let Jt=zt(Ge*(At-.15)/.73);It[0]+=k*(E?.012:.008)*Jt,It[1]-=(E?.024:.015)*Jt,It[2]+=(E?.01:.005)*Jt*(1-tt)}return[It[0],It[1],It[2],(.0088+.0042*zt(Ge*At))*(1-.38*At*At)]}),C=j%5===0?x:j%3===0?v:j%3===1?h:y;l(A(mt),C,p,(bt,xt)=>.98-.2*xt+.1*de(bt*Ze),.44,1,D)}let J=E?10:5;for(let j=0;j<J;j++){let tt=j/$e(1,J-1),lt=Array.from({length:8},(mt,C)=>{let bt=C/7;return[k*Ne(.018+tt*.026,.084+.013*zt(Ge*bt)-.016*bt*bt,Math.pow(bt,.62))+k*.005*zt(8*bt+j),Ne(1.712-tt*.018,1.515+tt*.044,bt)-.014*zt(Ge*bt),Ne(.096-.014*tt,-.086-.015*tt,bt)+.008*zt(7*bt+j),.0076*(.24+.76*zt(Ge*bt))]});l(A(lt),j%3===0?x:j%2?h:v,p,.92,.42,1,D)}}let nt=E?1.59:1.612,R=E?-.114:-.12;o(K(0,nt,R),B([E?.07:.076,E?.058:.064,.052]),y,p,14,10,0,.82,1);for(let k=0;k<5;k++){let J=k*Ze/5,j=Array.from({length:18},(tt,lt)=>{let mt=Ze*lt/17,C=(E?.052:.058)+.007*zt(J+mt*5);return[C*de(mt),nt+C*.76*zt(mt),R-.02+.012*de(J+mt*5),.01]});l(A(j),k%2?h:v,p,(tt,lt)=>.82+.18*zt(lt*16),.46,1,K(0,nt,R))}}else{let nt=T?92:76,R=T?.26:e===7?.48:.08;for(let J=0;J<nt;J++){let j=J*2.39996%Ze,tt=.03+.42*c(),lt=Bi(1.1,tt+(T?.48:.4)+.36*c()),mt=(T?.0082:.0068)+.006*c(),bt=c()<R?8747889:J%6===0?x:J%3===0?v:J%3===1?h:y,xt=(c()-.5)*.44,At=(T?.01:.007)+.01*c(),Lt=Array.from({length:6},(he,It)=>{let Jt=It/5,Me=Ne(tt,lt,Jt),_e=j+xt*Jt+.13*zt(5.6*Jt+J),N=$(_e,Me,At*zt(Ge*Math.pow(Jt,.72))+.0035*Jt);if(de(_e)>.35&&Me>.68){let M=(Me-.68)/.42;N[1]-=(T?.02:.016)*M,N[2]+=(T?.011:.009)*M}return[N[0],N[1],N[2],mt*(.24+.76*zt(Ge*Math.pow(Jt,.78)))]});l(A(Lt),bt,p,(he,It)=>1.02-.22*It+.14*de(he*Ze),T?.48:.44,1,D)}let k=T?20:16;for(let J=0;J<k;J++){let j=Ne(-1.25,1.25,(J+.6*c())/k),tt=$(j,.58+.15*c(),.006+.005*c()),lt=$(j+(c()-.5)*.24,.88+.1*c(),.012+.007*c()),mt=[lt[0]+(c()-.5)*.014,lt[1]-(.012+.016*c()),lt[2]+.011+.006*c(),.0016],C=T&&J%4===0?8747889:J%3===0?x:J%2?v:h;l(A([[...tt,.0048],[...lt,T?.0088:.0074],mt]),C,p,(bt,xt)=>.98-.18*xt,.44,1,D)}if(_){let J=T?18:13,j=T?.03:.018;for(let tt of[-1,1]){for(let lt=0;lt<J;lt++){let mt=(lt+.5*c())/J,C=mt*1.15,bt=j*(.68+.48*c())*(1-.28*mt),xt=tt*zt(C)*.068,At=1.546+.034*mt*mt,Lt=.026+.08*de(C),he=[[xt,At,Lt,.0018],[xt+tt*.002,At-bt*.55,Lt+.004,.0026+(T?8e-4:0)],[xt+tt*.001,At-bt,Lt-.002,7e-4]],It=T&&lt%4===0?8418667:[h,v,y][lt%3];l(A(he),It,p,.9,.4,1,D)}for(let lt=0;lt<5;lt++){let mt=lt/4,C=tt*Ne(.004,.03,mt),bt=1.584-.008*mt*mt,xt=Ne(.109,.098,mt*mt);l(A([[C,bt+.001,xt,.0015],[C+tt*.003,bt-.003,xt+.0015,.0024],[C+tt*.005,bt-.009,xt-.001,8e-4]]),lt%2?h:v,p,.9,.38,1,D)}}}}}var p_=9662803,nr=i=>{let t=.5+.5*zt(i);return Math.pow(t,1.55)*2-1};function Gd(i,t){let{type:e,skin:n,bone:s,vertex:r,grid:o,ell:a,sweep:l,rnd:c}=i,{woman:u,style:f,shade:m,index:p,high:g}=t,[_,d,h]=m,v={};v.hips=s("Pelvis",0,.929,0),v.chest=s("Spine",0,1.057,0,v.hips),v.head=s("Neck",0,1.529,.003,v.chest),v.head.position.y-=p===4?.019:p<5?.011:0,v.head.position.z+=.017;let x=p===0,y=p===1,E=p===2,T=p===3,P=p===4,z=u?g?.103:.131:p===4?.285:.377+.083*c(),w=u?.077:.085;for(let A of[-1,1]){let D=v[A]={},U=w*A;u&&(D.hem=s("Skirt hem "+A,A*.08,.158,0),D.kilt=s("Skirt knee "+A,A*.08,.546,0)),D.thigh=s("Hip "+A,U,.929,0),D.leg=s("Knee "+A,U,.502,0,D.thigh),D.foot=s("Ankle "+A,U,.085,0,D.leg);let Y=p%3===1?5388847:4468263;if(u?l([[U,.069,0,.041],[U,.158,-.007,.039],[U,.219,-.008,.044]],x?6373423:5585970,D.leg,8,1,.56,1,[0,0,1],2):(l([[U,.067,-.002,.043],[U,.167,-.008,.038],[U,.305,-.016,.059],[U,.37,-.009,.054],[U,.443,.002,.048],[U,.526,.001,.042]],n,D.leg,g?12:7,g?2:1,(mt,C)=>.8-.42*C,1,[0,0,1],0),(E||f===3)&&l([[U,.073,0,.049],[U,.144,-.008,.043],[U,.253,-.013,.056],[U,.266,-.015,.059],[U,.269,-.016,.052]],Y,D.leg,g?14:8,1,(mt,C)=>.58+.2*zt(10*C+4*mt)+.2*C,1,[0,0,1],5)),a([U,.017,.056],[.056,.017,.143],3811105,D.foot,g?12:7,g?5:4,0,.9,5),a([U,.046,.06],[.053,.035,.135],Y,D.foot,g?12:7,g?7:4,0,.9,5),a([U,.073,.004],[.052,.048,.082],Y,D.foot,g?10:7,g?6:4,0,.9,5),g)for(let mt=0;mt<3;mt++)l([[U-.048,.03,.123-.035*mt,.009],[U-.038,.067,.13-.037*mt,.01],[U,.078+.012*mt,.134-.034*mt,.009],[U+.043,.067,.126-.031*mt,.01],[U+.049,.031,.13-.03*mt,.008]],8215110,D.foot,6,2,.9,1,[0,0,1],5);D.arm=s("Humerus "+A,A*.19,1.386,.003,v.chest);let I=A*.234,F=1.099,G=.002,Z=A*.244,et=.828,pt=.049;D.fore=s("Elbow "+A,I,F,G,D.arm),D.hand=s("Wrist "+A,Z,et,pt,D.fore);let $=x||E&&A<0||f===1&&A===1||f===2&&A<0,nt=$?d:_,R=x?.925:$?1.059:1.119;o(g?32:12,g?20:8,!0,(mt,C)=>{let bt=Ze*mt,xt=zt(bt),At=de(bt),Lt=ae(.75,1,C),he=.65*nr((g?5:4)*bt+2.2*C+.7*zt(2*bt))+.35*zt((g?9:6)*bt-4*C),It=.008*zt(14*C+2*bt)*yn(1-C),Me=(($?.091:.081)+.0065*he+It-.01*C-.012*ae(.1,0,C))*Yr($e(.004,1-Lt*Lt)),_e=Ne(R,1.462,C)+(.028*zt(bt*3+.34)+.022*At)*(1-C)-.018*A*xt*(1-Lt),N=A*(.231-.054*C-.068*Lt)+Me*xt,M=Me*1.25*At+.025*yn(1-C),at=ae(.537,.941,C),yt=ae(1.145,.998,_e),St=.73+.14*he+.04*zt(17*C-3*bt)+.12*zt(Ge*C);r([N,_e,M],C<.031?h:nt,[D.arm,1-at-yt,v.chest,at,D.fore,yt],St,2,.25*(1-C))});let k=R+.044,J=et,j=mt=>Ne(J,k,mt),tt=(mt,C)=>[Ne(Z,I,mt),j(mt),Ne(pt,G,mt),C];l([tt(-.025,.027),tt(.12,.028),tt(.49,.038),tt(.71,.047),tt(.87,.045),tt(1,.036)],n,D.fore,g?16:8,g?3:1,(mt,C)=>.88-.34*C,1,[0,0,1],0),a([Z,et,pt],[.029,.039,.027],n,D.hand,g?10:6,g?6:4,0,.88,0);let lt=(mt,C,bt,xt)=>[Z+A*bt,et-mt,pt+C+.123*mt,xt];if(l([lt(-.007,0,0,.025),lt(.033,0,.001,.037),lt(.068,0,.001,.041),lt(.088,0,-.004,.031)],n,D.hand,g?12:7,g?3:1,.86,.65,[1,0,0],0),g)for(let mt=0;mt<4;mt++){let C=(1.5-mt)*.0175,bt=[.074,.082,.074,.066][mt],xt=.0096-mt*38e-5,At=x||T?.045+.004*mt:.023+.005*mt;l([lt(.066,C,0,xt),lt(.085,C,.002,xt),lt(.078+bt*.41,C*1.045,-.21*At,xt*.94),lt(.083+bt*.74,C*1.077,-.65*At,xt*.77),lt(.088+bt*.77,C,-At,xt*.48)],n,D.hand,7,2,.88,1,[0,0,1],0)}else a([Z-A*.013,et-.104,pt+.012],[.018,.043,.034],n,D.hand,7,4,-A*.352,.86,0);l([lt(.022,.017,-.005,.017),lt(.058,.044,-.015,.015),lt(.086,.052,-.027,.011),lt(.101,.041,-.024,.006)],n,D.hand,g?8:5,g?2:1,.9,1,[0,0,1],0)}let S=[[z,.248,u?.232:.208],[z+.076,.242,u?.228:.198],[.638,.22,.194],[.793,.198,.156],[.966,.184,.147],[1.039,.158,.128],[1.096,.17,.138],[1.209,.178,.139],[1.304,.2,.151],[1.377,.212,.141],[1.421,.202,.114],[1.457,.156,.088],[1.478,.096,.073],[1.473,.066,.062]],L=f!==0&&!y,K=f===1?1:-1;function B(A,D){let U=zt(A),Y=de(A),I=K*U,[F,G,Z]=er(S,13*D),et=ae(1,.43,F),pt=$e(0,-Y),$=ae(1.236,1.481,F),nt=x?F-(.186+.075*U+.081*de(2*A)+.192*yn($e(0,Y))):E?F-(.64+.2*U-.16*pt-.07*de(3*A)):P?F-(.26+.16*U+.06*zt(3*A)):F-(.306+.138*U+.05*zt(3*A)),R=x?1:E?ae(-.65,-.32,I+.18*zt(3*D)):ae(-.14,.06,I+.09*zt(5*D)+.08*pt),k=L?R*ae(-.038,.012,nt):0,J=.58*nr(5*A+.95*zt(2*A+2.4*D)+.55*de(3*A-1.8*D)),j=.34*nr((g?9:6)*A-.7*de(3*A+2.5*D)+.6*zt(2*A)),tt=.14*zt((g?15:9)*A+3*D),lt=J+j+tt,mt=F+(x?.32:.28)*U+.09*de(2*A+2*D)+.04*yn(U),C=(g?24:16)*mt+.95*zt(4*A+2*D),bt=.65*nr(C)+.35*nr(1.65*C+.7),xt=k*(x?.42+.4*$e(0,-U):.55+.22*Y)*fe(F,1.09,.38),At=Ne(lt,bt,xt)+.18*nr(26*F+3*U+1.4*zt(3*A+4*F))*fe(F,1.09,.24),Lt=k*((P||E?.028:.021)+.048*yn(U)+.018*et)*ae(1.47,1.3,F),he=(.014+.007*et+.006*k)*At*(1-.6*$)+.008*zt(4*A+6*F),It=(G*(u?.905:.968)+Lt+he)*U,Jt=(Z+.48*Lt+he+.015*et+.048*et*u)*Y-.027*et*pt-.025*pt*k,Me=F+.01*zt(3*A+5*D)+.012*zt(6*A+1.2)*et-.046*$*$e(0,Y)-.022*$*yn(U),_e=ae(-.175,.175,It),N=ae(1.014,1.372,F),M=ae(.98,.667,F),at=ae(.643,.233,F)*.82,yt=N>0?[v.chest,N,v.hips,1-N]:[v.hips,1-M,v[-1].thigh,(1-_e)*M,v[1].thigh,_e*M];if(at>0&&(yt=[v[-1].thigh,(1-_e)*(1-at),v[1].thigh,_e*(1-at),v[-1].leg,(1-_e)*at,v[1].leg,_e*at]),u&&F<.98){let jt=ae(.98,.581,F),Dt=ae(.58,.145,F),kt=ae(-.181,.181,It);yt=F>.58?[v.hips,1-jt,v[-1].kilt,(1-kt)*jt,v[1].kilt,kt*jt]:[v[-1].kilt,(1-kt)*(1-Dt),v[1].kilt,kt*(1-Dt),v[-1].hem,Dt*(1-kt),v[1].hem,Dt*kt]}let St=x?.56*U+.375*pt+.41*F-.582:Qn(U)-.46-.06*zt(4*D),gt=k>.43?d:_;x&&k>.42&&St<-.09&&(gt=7489855),(D<.022||k>.25&&Qn(nt)<.034||Qn(St)<.052&&(T||y||x))&&(gt=h),!k&&Qn(F-1.039)<.028&&(gt=6047028);let Zt=zt(2*A-6*D)*zt(15*A+9*D)*.035+.035*de(9*A+7*D),Ut=(.81+.2*At+Zt-.14*fe(nt,0,.054)*R-.11*fe(F,1.045,.036))*(.68+.32*ae(0,.34,F))*(1-.18*$),ee=(.75*Math.pow(1-D,1.45)+.25*k*et)*(x?.45:1);r([It,Me,Jt],gt,yt,Ut,2,ee)}if(o(g?x?96:76:24,g?x?62:48:16,!0,(A,D)=>B(Ze*A,D)),L&&g&&!u){let A=E?3488053:P?6770753:8144439;o(56,12,!0,(U,Y)=>{let I=Ne(-Ge,Ge,U),F=zt(I),G=de(I),Z=.068+.126*ae(.04,1,Y),et=.008*nr(8*Y+3*F)+.003*de(21*Y+5*G),pt=.065+(.102+.042*$e(0,G))*zt(1.64*Y)+et,$=E?.215:.155,nt=1.502-.057*Y-($-.047)*Y*yn($e(0,G))-.045*Y*yn(F)+et+.009*F;r([(Z+et)*F,nt,pt*G],A,v.chest,.8+12*et-.11*Y,2,.12*Y)});let D=x?1:K;a([D*.146,1.393,.107],[.018,.018,.009],p_,v.chest,12,7,0,.88,5),a([D*.146,1.393,.114],[.01,.01,.005],7030066,v.chest,9,5,0,.9,5)}if(g)Hd(i,v);else{let A=v.head,D=[4404009,5126701,6442303,3877924,7562329][p%5],U=.91,Y=1.535,I=(pt,$,nt)=>[pt*U,Y+($-Y)*U,nt*U],F=new i.T.Color(n),G=new i.T.Color(D),Z=new i.T.Color;l([[0,1.432,0,.072],[0,1.512,-.003,u?.054:.059],[0,1.588,.004,.048]],n,pt=>[A,pt,v.chest,1-pt],10,1,.82,1,[0,0,1],0);let et=[[1.529,.021,.077,.032],[1.554,.053,.099,-.037],[1.596,.07,.101,-.068],[1.632,.076,.099,-.078],[1.658,.075,.104,-.083],[1.706,.077,.095,-.081],[1.749,.051,.066,-.056],[1.77,.004,.013,.009]];o(16,11,!0,(pt,$)=>{let nt=pt*Ze,[R,k,J,j]=er(et,$*7),tt=k*zt(nt),lt=de(nt),mt=fe(Qn(tt),.031,.02)*fe(R,1.636,.013),C=Ne(j,J,.5+.5*lt)+$e(0,lt)*(.02*fe(tt,0,.014)*fe(R,1.611,.022)-.0035*mt+.0035*fe(Qn(tt),.037,.02)),bt=!u&&p%3!==0?ae(1.6,1.556,R)*ae(-.05,.35,lt)*.72:0,xt=bt>.01?Z.copy(F).lerp(G,bt):n;r(I(tt,R,C),xt,A,.92-.14*mt,bt>.5?1:0,0)});for(let pt of[-1,1])a(I(pt*.074,1.61,.01),[.01*U,.023*U,.013*U],n,A,6,4,0,.92,0),a(I(pt*.03,1.635,.093),[.0085*U,.0042*U,.0035*U],4534310,A,6,4,0,.88,4),l([[...I(pt*.012,1.65,.101),.0018],[...I(pt*.03,1.654,.104),.0032],[...I(pt*.05,1.649,.09),9e-4]],D,A,5,1,.88,1,[0,0,1],1);l([[...I(-.02,1.575,.102),.001],[...I(0,1.572,.108),.0032],[...I(.02,1.575,.102),.001]],8739920,A,5,1,.9,1,[0,0,1],0),o(16,9,!0,(pt,$)=>{let nt=pt*Ze,R=de(nt),k=.05*zt(nt*7)+.03*de(nt*13),J=(1-$*.997)*(1.06+.76*(1-R)+k),j=zt(J)*(.095+.004*de(nt*11+$*4));r(I(j*zt(nt),1.648+.129*de(J),j*1.24*R),D,A,.8+.16*zt(12*nt+3*$),1,0)}),u&&a(I(0,1.612,-.108),[.066*U,.054*U,.052*U],D,A,8,6,0,.84,1)}return v}var Wd=[[10118480,9325373,10445388],[13745828,9267025,8146752],[11840148,3883066,4934726],[14470328,7026747,8275527],[13615275,7756874,6573118],[12824213,7953741,7032900],[11050123,5853008,5785665],[8617838,4475989,5394769],[9598293,6765114,7945526],[11705468,7428942,7756614],[12299924,9340023,8148814],[8939335,3687762,4340278],[10783093,8869183,6767926],[10195066,7172706,8288617],[9532513,5589072,5784644],[12102034,7099208,8938580],[10525063,9067095,6438204],[11442819,5003349,6705984],[13153696,8549483,8606529],[10785133,4933713,5258552],[8608588,5457739,7097927],[9734264,6503990,7619382],[11574148,8549733,7100230],[10061937,7233876,6641476]],Nc=[{a:-.048,b:-2.34,c:-.756,d:-2.34,L:22.33,z:-.816},{a:-.765,b:-1.557,c:-1.283,d:-1.828,L:21.41,z:-1.428}];for(let i of Nc)i.r=(i.c-i.d)*.5,i.R=(i.a-i.b)*.5,i.mid=i.L+Ge*i.r,i.len=2*i.L+Ge*(i.r+i.R);function _h(i,t,e=0){let n=Nc[i.lane],s=i.shift+t;s-=Math.floor(s/n.len)*n.len;let r,o,a;if(s<n.L){o=n.z+s-n.L;let l=ae(-3.52,n.z,o);r=Ne(n.a,n.c,l),i.index===3&&(r-=.612*ae(-7.4,-5.12,o)*ae(-2.36,-4.18,o)),r+=i.wobble*yn(zt(3*Ge*s/n.L))*zt(.74*s+i.index)*ae(-3,-5,o);let c=_i((o+3.52)/(n.z+3.52));a=Math.atan((n.c-n.a)*6*c*(1-c)/(n.z+3.52))}else s<n.mid?(a=-(s-n.L)/n.r,r=n.c+n.r*(de(a)-1),o=n.z-n.r*zt(a)):s<n.mid+n.L?(o=n.z-(s-n.mid),a=-Ge,r=Ne(n.b,n.d,ae(-3.52,n.z,o)),r+=i.wobble*yn(zt(3*Ge*(s-n.mid)/n.L))*zt(.75*s+i.index)):(a=-Ge-(s-n.mid-n.L)/n.R,r=n.a+n.R*(de(a)-1),o=n.z-n.L-n.R*zt(a));return{x:r+e*de(a),z:o-e*zt(a),yaw:a}}var Zr=[];function En(i,t,e,n,s,r,o,a=!1,l=0,c=!1){Zr.push({title:i,type:t,style:e,scale:n,x:s,z:r,yaw:o,high:a,y:l,rear:c})}function qe(i,t,e,n,s,r,o=!1){let a=Nc[s],l=r<0?a.L+r-a.z:a.mid+r+a.z;Zr.push({title:i,type:t,style:e,scale:n,lane:s,shift:l,high:o,rear:!1})}En("Customer in madder",2,1,.936,2.32,-4.98,2.09,!0);En("Shopkeeper",0,0,.998,3.72,-5.45,-1.31,!0);qe("Charcoal greeter",6,3,1.028,0,-7.5,!0);qe("Linen dress",2,2,.969,1,-4.964,!0);qe("Umber mantle",3,1,1.029,1,-4.266,!0);En("On the balcony",5,1,.97,2.29,-8.82,-1.42,!0,3.22);qe("Courier",3,1,.979,0,5.47);qe("Indigo wool",0,2,1.02,1,8.712);qe("The twins I",5,2,.942,1,11.361);qe("The twins II",2,1,.957,0,10.78);qe("Miller",4,0,.998,1,-10.68);qe("Weaver",6,3,.982,0,-11.19);qe("Cordwainer",7,1,.995,0,15.44);qe("Ostia porter",3,0,1.012,1,-14.58);qe("Widow",2,2,.965,1,15.722);qe("In the shade",0,1,1.023,0,-17.14);qe("Fish vendor",5,2,.969,1,-19.27);qe("Early buyer",0,3,.984,0,21.35);qe("Parchment seller",8,0,1.041,1,20.727);qe("Prentice",1,1,.906,0,-21.3);En("Market client",3,1,.975,2.316,-8.17,-2.762);En("Visitor",5,2,.943,2.113,-9.22,.586);En("Potter",6,1,1.011,2.274,-12.641,-2.497);En("Trader",0,1,1.005,2.082,-13.568,.563);qe("Flax worker",7,3,.999,0,-9.26);qe("Fruit seller",2,1,.938,1,-8.48);qe("Argentarius",4,0,1.021,1,-12.653);qe("The dye house",6,2,.998,0,-13.374);qe("Olive grower",3,0,1.008,0,-14.71);qe("Potter assistant",0,1,.973,1,-16.12);qe("Carpenter",7,2,.957,0,-16.018);qe("Wool buyer",2,2,.933,1,9.764);En("Fruit stall I",4,1,.973,.879,-10.271,2.52);En("Fruit stall II",5,2,.962,1.568,-11.124,-.615);En("Hawker",1,1,1.045,1.144,-15.752,-3.51);En("Bystander",0,0,1.013,.67,-16.733,.59);En("Balcony neighbour",3,1,.95,2.36,-9.98,-1.78,!1,3.22);En("West balcony resident",2,2,.94,-2.38,-21.65,1.48,!1,3.22);En("Rear alley citizen I",4,1,.99,-1.05,5.4,.42,!1,0,!0);En("Rear alley citizen II",2,2,.95,.65,7.6,-2.55,!1,0,!0);function Io(i,t){let e=i<34?15:20,n=i<34?48:42;return ae(e,e+2,t)*ae(e+8,e+6,t)+ae(n,n+2,t)*ae(n+9,n+7,t)}function m_(i,t){let e={...Zr[t],index:t},{scale:n,type:s,style:r,high:o,lane:a}=e,l=a===void 0,c=s===2||s===5,u=1.736*t;Object.assign(e,{woman:c,shade:Wd[t]||Wd[6+t*17%18],wobble:t<5?.048:.092});let f=Vd(i,s,t),m=Gd(f,e),p=f.finish();p.name=e.title,p.children[0].name=e.title+" • articulated textile and figure",p.scale.setScalar(n),p.userData.balcony=e.y>1,p.userData.rear=!!e.rear;let g=new i.Quaternion,_=new i.Euler,d=.27,h=c?.077:.085,v=l?0:Nc[a].len/60,x=l?0:Math.round(60*v/((c?1.021:1.137)*n)),y=l?0:60*v/(x*n);function E(T){let P=(lt,mt=u)=>zt(Ze*lt*T/60+mt),z=.248*t+.083,w=T*x/60+z,S=Ze*w,L=l?0:1,K=T*v,B=l?e:_h(e,K),A=t>=32&&t<=35,D=A?(t%2?2.38:2.147)-e.x:0,U=A?D*Io(t,T):0,Y=A?Math.abs(Io(t,T-.15)-Io(t,T+.15))/.225:0;p.position.set(B.x+U,(e.y||0)+.003,B.z),p.rotation.y=B.yaw;let I=P(12)+.38*P(23),F=L*.016*zt(S)+(1-L)*.015*I,G=Ne(.914-.052*Y,.854-.019*de(2*S),L)+.0023*P(34)-.026*ae(-3.2,-1.2,B.z)*L;m.hips.position.set(F,G,0),m.hips.rotation.set(.006,.058*L*de(S)+.021*(1-L)*I,.018*L*de(S)+.008*P(21));let Z=t===1,et=t===0,pt=t===5||t===36||t===37,$=t===3||t===4,nt=P(9,t),R=P(34,.87),k=Z?.282+.065*R:et?.071+.019*nt:pt?.24+.035*P(8):.039,J=Z?.057*P(32):$?t===3?.093:-.119:pt?.12*P(7):.032*I;m.chest.rotation.set(k+.014*L*zt(2*S)+.013*P(19),-.123*L*de(S)+J,-.026*L*zt(S)+.01*P(31));let j=P(11)*.182+.098*P(7);$&&(j=(t===3?.285:-.528)+.148*P(17)),Z&&(j=.166*P(17)),et&&(j=-.101+.161*P(11)),pt&&(j=(t===5?.24:-.18)+.22*P(9));let tt=Z?.407+.064*P(28):et?.203+.076*P(9):pt?.38+.04*P(11):t===3?.19:t===4?.157:.068;m.head.rotation.set(tt+.027*P(23)+.015*L*de(2*S),j+.056*L*de(S)+.03*P(18),.028*P(18)+.024*L*zt(S),"YXZ");for(let lt of[-1,1]){let mt=m[lt],C=lt*h,bt=C+F,xt=G-.004*lt*zt(S)*L,At=-.006*lt*de(S)*L,Lt=w+(lt>0?.5:0),he=Math.floor(Lt),It=Lt-he,Jt=_i((It-d*2)/(1-d*2)),Me=L*zt(Ge*Jt),_e=lt*h,N=lt*.051,M=.085,at=0;if(A&&Y>0){let X=T*1.5+(lt>0?.5:0),Nt=X-Math.floor(X),Vt=ae(.5,1,Nt),Kt=T+(.25-Nt)/1.5,Ft=(Ne(Io(t,Kt),Io(t,Kt+1/1.5),Vt)*D-U)/n;_e+=de(B.yaw)*Ft,N+=zt(B.yaw)*Ft,M+=.073*yn(zt(Ge*_i((Nt-.5)*2)))*Y}if(L){let X=Jt*Jt*Jt*(10+Jt*(-15+6*Jt)),Nt=he+d-z-(lt>0?.5:0),Vt=_h(e,y*Nt*n,C*n),Kt=_h(e,y*(Nt+1)*n,C*n),Ft=(Ne(Vt.x,Kt.x,X)-B.x)/n,wt=(Ne(Vt.z,Kt.z,X)-B.z)/n;_e=Ft*de(B.yaw)-wt*zt(B.yaw)+.011*lt*Me*Me,N=Ft*zt(B.yaw)+wt*de(B.yaw),M+=.075*Me*Me+.021*Me,at=Vt.yaw+X*Math.atan2(zt(Kt.yaw-Vt.yaw),de(Kt.yaw-Vt.yaw))-B.yaw}mt.thigh.position.set(bt,xt,At),c&&(mt.hem.position.set(lt*.08+(_e-lt*.08)*.49,.158+.24*(M-.085),.76*N),mt.kilt.position.set(lt*.08+.3*(_e-lt*.08),.546+.06*(M-.085),.5*N+.031*L));let yt=xt-M,St=Math.atan2(_e-bt,yt),gt=.427,Zt=.417,Ut=Yr(yt*yt+yn(_e-bt)),ee=Bi(gt+Zt-1e-4,Yr(Ut*Ut+yn(N-At))),jt=Math.acos($e(-1,Bi(1,(ee*ee-gt*gt-Zt*Zt)/(2*gt*Zt)))),Dt=-Math.atan2(N-At,Ut)-Math.atan2(Zt*zt(jt),gt+Zt*de(jt));mt.thigh.rotation.set(Dt,0,St,"ZXY"),mt.leg.rotation.x=jt,g.setFromEuler(_.set(.274*Me*zt(Ze*Jt),lt*.068+at,0)),mt.foot.quaternion.copy(mt.thigh.quaternion).multiply(mt.leg.quaternion).invert().multiply(g);let kt=-.075+.236*L*de(It*Ze)+.025*P(25),re=-.153+.053*L*zt(It*Ze),te=-lt*.071,Ot=.062,ce=.031;if(l&&lt===1&&(kt=-.17-.07*P(32),re=-1.12+.275*P(26),Ot=.13,te=-.418),(t===3&&lt<0||t===4&&lt>0)&&(kt=-.24+.06*P(18),re=t===3?-1.829:-.524,te=-lt*.569,Ot=.075,ce=.13),Z){let X=P(34,.91+lt*.63);kt=-.542+.075*X,re=-1.181-.076*X,te=-lt*.491+.069*P(21),Ot=.066,ce=-.378}if(et){let X=P(11,.419);kt=-.454+.09*X,re=lt>0?-1.23+.227*X:-1.239+.09*P(28),te=-lt*.466,Ot=.113,ce=.024}pt&&(kt=-.46,re=-.96,te=-lt*.28,Ot=.08),mt.arm.rotation.set(kt,lt*.035+.02*P(19),lt*Ot+.012*L*zt(S)),mt.fore.rotation.set(re,te,lt*.012,"YXZ"),mt.hand.rotation.set(.051*L*zt(It*Ze)-.81*ce,lt*.109,lt*ce)}}return{actor:p,j:m,cfg:e,move:E,steps:x,speed:v}}function Xd(i){let t=new i.Group;t.name="Subura • residents";let e=[],n=[],s={root:t,actors:n,people:e,total:Zr.length,customer:null,merchant:null,balcony:null,balconyExtras:[],rearActors:[],addBatch(r,o){let a=Math.min(o,Zr.length);for(let l=r;l<a;l++){let c=m_(i,l);e.push(c),n.push(c.actor),t.add(c.actor),l===0&&(s.customer=c.actor),l===1&&(s.merchant=c.actor),l===5&&(s.balcony=c.actor),(l===36||l===37)&&s.balconyExtras.push(c.actor),c.actor.userData.rear&&s.rearActors.push(c.actor)}return a>=Zr.length},move(r){for(let o of e)o.move(r)}};return s}function qd(i){let{abs:t,min:e,max:n,cos:s,sin:r,hypot:o,PI:a}=Math,l=19283849,c=()=>(l=Math.imul(l,1664525)+1013904223>>>0)/4294967296,u=(A,D)=>A+(D-A)*c(),f=[],m=[],p=[],g=new i.Color,_=(A,D,U,Y)=>(f.push(A,D,U),m.push(e(1,g.r*Y),e(1,g.g*Y),e(1,g.b*Y)),f.length/3-1),d=(A,D)=>g.set(A).multiplyScalar(D),h=15,v=42,x=2.266,y=(A,D)=>-.002+r(D*2.06+A)*.0035+s(D*2.92+A*3.4)*.0025-.007*(A/x)**2,E=(A,D,U,Y,I=1)=>{let F=[];for(let et=0;et<Y.length;et++){let[pt,$]=Y[et],[nt,R]=Y[(et+1)%Y.length],k=e(.35,.031/o(pt-nt,$-R));F.push([pt+k*(nt-pt),$+k*(R-$)],[nt+k*(pt-nt),R+k*($-R)])}let G=_(A,U+.0085,D,1.04*I),Z=F.length;for(let[et,pt,$]of[[.68,.0035,1],[.89,-.0045,.91],[.972,-.018,.54],[.98,-.044,.34]]){let nt=f.length/3;for(let R=0;R<Z;R++){let k=F[R];_(A+(k[0]-A)*et,U+pt+u(-.0022,.0022),D+(k[1]-D)*et,$*u(.9,1.08)*I);let J=nt+R,j=nt+(R+1)%Z;nt===G+1?p.push(G,j,J):p.push(J-Z,j-Z,J,j-Z,j,J)}}},T=[6643547,5985879,5656915,5196621,6447205,6117465],P=1.43-v*.48,z=Array.from({length:v*h},(A,D)=>{let U=D%h,Y=D/h|0;return[(U+u(.19,.81)+.23*(Y%2-.5))*2*x/h-x,1.43-(Y+u(.21,.79))*.48]});for(let A=0;A<z.length;A++){let[D,U]=z[A],Y=A/h|0,I=A%h,F=[[-x,n(U-.9,P)],[x,n(U-.9,P)],[x,e(1.43,U+.9)],[-x,e(1.43,U+.9)]];for(let G=n(0,Y-2);G<=e(v-1,Y+2);G++)for(let Z=n(0,I-3);Z<=e(h-1,I+3);Z++){if(G*h+Z===A)continue;let[et,pt]=z[G*h+Z],$=et-D,nt=pt-U,R=J=>(J[0]-(D+et)*.5)*$+(J[1]-(U+pt)*.5)*nt,k=[];for(let J=0;J<F.length;J++){let j=F[J],tt=F[(J+1)%F.length],lt=R(j),mt=R(tt);lt<=0&&k.push(j),lt*mt<0&&k.push([j[0]+(tt[0]-j[0])*lt/(lt-mt),j[1]+(tt[1]-j[1])*lt/(lt-mt)])}F=k}d(T[c()*6|0],u(.78,1.16)),E(D,U,y(D,U)+u(-.0035,.0035),F)}for(let A=P;A>-32.62;){let D=n(A-u(.52,.68),-32.65);for(let U=0;U<11;U++){let Y=-x+U/11*2*x,I=-x+(U+1)/11*2*x,F=(Y+I)*.5,G=(A+D)*.5,Z=y(F,G)+u(-.003,.003);d(T[c()*6|0],u(.78,1.14));let et=_(Y+.012,Z+.004,D+.012,.95);_(I-.012,Z+.004,D+.012,.98),_(I-.012,Z+.004,A-.012,.92),_(Y+.012,Z+.004,A-.012,.96),p.push(et,et+2,et+1,et+2,et,et+3)}A=D}for(let A of[-1,1]){for(let[D,U,Y]of[[2.373,.205,.011],[2.764,.568,.009],[3.31,.506,.016]]){let I=1.43;for(;I>-32.62;){let F=n(I-u(.45,.98),-32.65);d(D<2.4?6116170:8088922,u(.66,1.18));let G=D*A-U/2,Z=G+U;E(D*A,(I+F)*.5,Y+u(-.005,.005),[[G,F],[Z,F],[Z,I],[G,I]]),I=F}}for(let D=0;D<560;D++){let U=A*(c()<.81?u(1.85,3.13):u(.21,2.2)),Y=u(-15.5,1.1),I=u(.004,.026)*(t(U)<2?.47:1),F=U*A>2.26?.01:y(U,Y);d([9074533,6572595,4404784,12560783][c()*4|0],u(.54,1.24));let G=_(U,F+I*.59,Y,1.06);for(let Z=0;Z<5;Z++)_(U+s(Z*a*.4)*I*u(.72,1.28),F-.001,Y+r(Z*a*.4)*I*.82,.6),p.push(G,G+(Z+1)%5+1,G+Z+1)}}let w=new i.BufferGeometry;w.setAttribute("position",new i.Float32BufferAttribute(f,3)),w.setAttribute("color",new i.Float32BufferAttribute(m,3)),w.setIndex(p),w.computeVertexNormals();let S=new i.MeshStandardMaterial({vertexColors:!0,roughness:.42,metalness:.04});S.userData.kind="basalt";let L=new i.Mesh(new i.BoxGeometry(7.13,.24,34.1),new i.MeshStandardMaterial({color:3419175,roughness:.88}));L.position.set(0,-.15,-15.61);let K=new i.Group,B=new i.Mesh(w,S);return B.name="Silica • worn basalt and drain stones",K.name="Clivus Suburanus",L.name="Bedding of crushed tufa",K.add(L,B),K}function Yd(i){let t=new i.Group;t.name="Subura • lite preview";let e=new i.Group,n=new i.Group,s=new i.Group,r=new i.Group,o=new i.Group,a=new i.Group;t.add(e,n,s,r,o,a);let l=new i.MeshStandardMaterial({vertexColors:!0,side:i.DoubleSide,roughness:.84,metalness:0});l.userData.kind="lite";function c(x,y){let E=[],T=[],P=[],z=new i.Color,w=(A,D,U,Y,I=1)=>{z.set(Y),E.push(A,D,U),T.push(Math.min(1,z.r*I),Math.min(1,z.g*I),Math.min(1,z.b*I))},S=(A,D,U,Y,I,F=1,G=F)=>{let Z=E.length/3;w(A[0],A[1],A[2],I,F),w(D[0],D[1],D[2],I,F),w(U[0],U[1],U[2],I,G),w(Y[0],Y[1],Y[2],I,G),P.push(Z,Z+1,Z+2,Z+2,Z+3,Z)},L=(A,D,U,Y,I,F,G,Z=.85,et=1)=>{let pt=A-Y/2,$=A+Y/2,nt=D-I/2,R=D+I/2,k=U-F/2,J=U+F/2;S([$,nt,k],[pt,nt,k],[pt,R,k],[$,R,k],G,Z,et),S([$,nt,J],[$,nt,k],[$,R,k],[$,R,J],G,Z,et),S([pt,nt,J],[$,nt,J],[$,R,J],[pt,R,J],G,Z,et),S([pt,nt,k],[pt,nt,J],[pt,R,J],[pt,R,k],G,Z,et),S([pt,R,J],[$,R,J],[$,R,k],[pt,R,k],G,et,et),S([pt,nt,k],[$,nt,k],[$,nt,J],[pt,nt,J],G,Z*.7,Z*.7)};return{box:L,quad:S,houseBlock:(A,D,U,Y,I,F,G)=>{let Z=D-A,et=(A+D)*.5,pt=3.63,$=3.123+I*F,nt=U*(Y+pt*.5);L(nt,$*.5,et,pt,$,Z,G,.76,.96);let R=$+.92,k=nt-(pt*.5+.28),J=nt+(pt*.5+.28),j=A-.08,tt=D+.08;S([k,$+.04,j],[k,$+.04,tt],[nt,R,tt],[nt,R,j],10906196,.9,1.02),S([J,$+.04,tt],[J,$+.04,j],[nt,R,j],[nt,R,tt],10248524,.86,.98);let lt=U*(Y-.03),mt=Math.max(3,Math.round(Z/2.2));for(let bt=0;bt<I;bt++){let xt=3.15+bt*F+1.15;for(let At=0;At<mt;At++){let Lt=A+Z*(At+.5)/mt;L(lt,xt,Lt,.08,1.05,.78,5719610,.78,.82)}}let C=Math.max(2,Math.round(Z/3.1));for(let bt=0;bt<C;bt++){let xt=A+Z*(bt+.5)/C;L(lt,1.1,xt,.1,2.15,1.35,6442044,.7,.76)}},finish:()=>{let A=new i.BufferGeometry;A.setAttribute("position",new i.Float32BufferAttribute(E,3)),A.setAttribute("color",new i.Float32BufferAttribute(T,3)),A.setIndex(P),A.computeVertexNormals(),A.computeBoundingSphere();let D=new i.Mesh(A,l);return D.name=y,D.castShadow=D.receiveShadow=!0,D.userData.color=l,x.add(D),D}}}let u=c(e,"Lite • house");u.houseBlock(-11.664,.815,1,3.32,3,2.294,13082495),u.box(2.76,3.65,-9.19,1.12,1,3.34,7624773,.8,.88),u.box(2.68,5.45,-9.19,1.38,.22,3.56,9724235,.84,.94),u.finish();let f=c(n,"Lite • shop");f.box(3.15,.48,-5.38,.72,.94,2.94,12560786,.78,.98),f.quad([2.2,2.42,-7],[2.75,2.48,-3.15],[3.29,2.95,-3.15],[3.29,2.95,-7],13219739,.88,.96),f.finish();let m=c(r,"Lite • east");m.houseBlock(-17.573,-11.668,1,3.224,3,2.48,13416610),m.houseBlock(-24.932,-17.578,1,3.372,2,2.402,11767159),m.houseBlock(-31.29,-24.936,1,3.298,3,2.64,13480596),m.finish();let p=c(s,"Lite • west");p.houseBlock(-7.728,.81,-1,3.323,2,2.38,12692632),p.houseBlock(-16.694,-7.732,-1,3.276,3,2.211,12097153),p.houseBlock(-24.783,-16.702,-1,3.369,2,2.564,11834493),p.houseBlock(-30.464,-24.79,-1,3.194,3,2.343,12692372),p.finish();let g=c(o,"Lite • road");g.box(0,-.12,-15.61,7.13,.24,34.1,5656911,.86,.92);for(let x=0;x<34;x++){let y=1-x*1,E=x%2?5393998:6051669;g.box(0,.005,y,4.5,.018,.96,E,.86,.95),g.box(-2.85,.012,y,1.15,.022,.96,7826009,.84,.92),g.box(2.85,.012,y,1.15,.022,.96,7826009,.84,.92)}g.finish();let _=c(a,"Lite • crowd"),d=[[.87,-4.95,13285020],[2.32,-4.98,9325631],[-.05,-7.5,4539462],[-1.1,-4.96,12164491],[-.6,-4.27,7888461],[-.3,-10.5,8088152],[-1.4,-12.8,6445652],[.9,-10.3,9073243],[1.55,-11.1,7297612],[-.5,-15.2,6050122],[.7,-16.7,9074015],[-1.2,-18.5,6773586],[.3,-21.2,7627347],[-.9,-23.5,6575435],[1.1,-14.8,8744279]];for(let[x,y,E]of d)_.box(x,.76,y,.38,1.46,.28,E,.78,.94),_.box(x,1.62,y,.2,.24,.2,11631971,.85,.95);_.finish();function h(x){s.position.x=-5.18*x,e.position.x=r.position.x=4.75*x,n.position.set(2.04*x,2.17*x,3.78*x),a.position.set(0,2.83*x,3.33*x)}function v(x){h(0);let y=x<0;s.visible=r.visible=o.visible=y,e.visible=y||x===0||x===1,n.visible=y||x===0||x===1,a.visible=y||x===2}return{root:t,house:e,shop:n,west:s,east:r,road:o,people:a,mat:l,pose:h,show:v}}function g_(i,t){let{figure:e}=t;function n(o){if(!t.fullReady)return[o,.87,-4.95,0,0,0,0,0,-7.5,1.78,-5.49];let a=Ac(o),l=Cc(o);t.crowd.move(o);let c=t.market.move(o);Dd(i,t.market,o,a,l),t.market.man.position.set(a.x,0,a.z),t.market.man.rotation.y=a.theta,t.market.dog.position.set(l.x,0,l.z),t.market.dog.rotation.y=l.theta;let u=t.crowd.actors[2].position;return[o,a.x,a.z,a.theta,c[6],c[7],c[1],c[4],u.z,l.x,l.z]}function s(o){if(!t.fullReady){t.lite.pose(o);return}let{house:a,shop:l,west:c,east:u}=t.block,{balcony:f,balconyExtras:m,merchant:p}=t.crowd;c.position.x=-5.18*o,a.position.x=u.position.x=4.75*o,l.position.set(2.04*o,2.17*o,3.78*o),t.market.root.position.set(0,2.83*o,3.33*o),f&&(f.position.x=2.29+4.75*o),m?.[0]&&(m[0].position.x=2.36+4.75*o),m?.[1]&&(m[1].position.x=-2.38-5.18*o),p&&(p.position.x=3.72+4.75*o)}function r(o,a,l=!1){if(t.curPart=o,t.curStreet=a,t.curPortrait=l,s(0),!t.fullReady){t.lite.show(o);return}let{house:c,shop:u,west:f,east:m,far:p}=t.block,{customer:g,merchant:_,balcony:d,balconyExtras:h=[],rearActors:v=[]}=t.crowd,x=o<0,y=o===1&&!l,E=o===1&&l;f.visible=m.visible=x,p.visible=a,c.visible=x||o===0||y,u.visible=x||y||o===0,t.road.visible=x;for(let T of t.crowd.actors)T.visible=x&&!T.userData.rear;for(let T of v)T.visible=a&&x;g&&(g.visible=x||E),_&&(_.visible=x||y||o===0),d&&(d.visible=x||o===0),h[0]&&(h[0].visible=x||o===0),h[1]&&(h[1].visible=x),t.market.root.visible=x||o===2,t.market.man.visible=!0,t.market.dog.visible=!0,n(o===2?2.75:0),o===2&&(t.market.man.position.set(-.37,0,.02),t.market.man.rotation.y=-.045,t.market.dog.position.set(.686,0,-.12),t.market.dog.rotation.y=.801)}return{figure:e,get block(){return t.block},get crowd(){return t.crowd},get market(){return t.market},get road(){return t.road},get people(){return t.people},get parts(){return t.fullReady?[t.block.house,t.block.shop,t.market.root]:[t.lite.house,t.lite.shop,t.lite.people]},get fullReady(){return t.fullReady},move:n,show:r,pose:s}}function Zd(i){let t=new i.Group;t.name="Subura • a market morning";let e=Yd(i);t.add(e.root);let n={figure:t,lite:e,fullReady:!1,block:null,road:null,crowd:null,market:null,people:[],curPart:-1,curStreet:!1,curPortrait:!1},s=g_(i,n),r=new i.Group;r.name="Subura • full staging";let o,a,l,c,u=Array.from({length:24},()=>new i.Vector3(0,-100,0)),f=[()=>{o=Ld(i),o.steps.house(),n.block=o,r.add(o.root)},()=>{o.steps.shop()},()=>{o.steps.west1()},()=>{o.steps.west2()},()=>{o.steps.east1()},()=>{o.steps.east2()},()=>{n.road=qd(i),r.add(n.road)},()=>{o.steps.farNorth()},()=>{o.steps.farRear()},()=>{l=Bd(i),l.stepHead()},()=>{l.stepDress()},()=>{l.stepBasket()},()=>{c=gh(i);let g=new i.Group;g.name="Subura • loaves at dawn",g.add(l.model,c.model),n.market={root:g,man:l.model,dog:c.model,human:l,animal:c,move(_){let d=l.move(_),h=c.move(_);return[d.x,d.y,d.z,h.x,h.y,h.z,l.J[-1].st.z,c.J.legs[0].st.z]}},n.market.move(0),r.add(g)},()=>{a=Xd(i),n.crowd=a,r.add(a.root),a.addBatch(0,1)},()=>{a.addBatch(1,2)},()=>{a.addBatch(2,3)},()=>{a.addBatch(3,4)},()=>{a.addBatch(4,5)},()=>{a.addBatch(5,6)},()=>{a.addBatch(6,13)},()=>{a.addBatch(13,20)},()=>{a.addBatch(20,27)},()=>{a.addBatch(27,34)},()=>{a.addBatch(34,a.total),a.move(0),n.people=[n.market.man,n.market.dog,...a.actors.filter(g=>!g.userData.balcony&&!g.userData.rear)]}];function m(){let g=n.people;for(let _=0;_<u.length;_++)g[_]&&u[_].copy(g[_].position)}function p(){n.fullReady||(m(),t.remove(e.root),e.root.traverse(g=>{g.isMesh&&g.geometry?.dispose()}),e.mat?.dispose(),t.add(n.block.root,n.road,n.crowd.root,n.market.root),n.fullReady=!0,s.show(n.curPart,n.curStreet,n.curPortrait))}return{rig:s,staging:r,buildQueue:f,peopleRefs:u,syncPeopleRefs:m,commitFull:p}}function Kd(i,t,e,n){let s=new i.Scene,r=new i.OrthographicCamera(-1,1,1,-1,0,2),o=new i.WebGLRenderTarget(1,1,{samples:2,depthTexture:new i.DepthTexture(1,1,i.UnsignedIntType),type:t.extensions.has("EXT_color_buffer_float")?i.HalfFloatType:i.UnsignedByteType}),a={cone:{value:new i.Vector2},nearShot:{value:0},mobile:{value:0},frame:{value:o.texture},distanceMap:{value:o.depthTexture},texel:{value:new i.Vector2},bounds:{value:new i.Vector2}},l=new i.ShaderMaterial({uniforms:a,depthWrite:!1,depthTest:!1,vertexShader:"varying vec2 q;void main(){q=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
    uniform sampler2D frame, distanceMap;
    uniform vec2 texel, bounds, cone;
    uniform float nearShot, mobile;
    varying vec2 q;

    vec3 pixel(vec2 at) {
      vec3 v = texture2D(frame, at).rgb;
      if (any(isinf(v)) || any(isnan(v))) return vec3(.22, .17, .13);
      return v;
    }
    vec3 unprojectPoint(vec2 st) {
      float d = texture2D(distanceMap, st).r;
      float height = bounds.x * bounds.y / (bounds.y - d * (bounds.y - bounds.x));
      return height * vec3((st - .5) * cone, -1.);
    }
    void main() {
      float z = texture2D(distanceMap, q).x;
      float depth = bounds.x * bounds.y / (bounds.y - z * (bounds.y - bounds.x));
      vec3 color = pixel(q);
      vec3 point = unprojectPoint(q);
      vec3 n = cross(dFdx(point), dFdy(point));
      n /= max(1.e-8, length(n));

      // Grounded corner, under-awning & fold SSAO (6 taps on mobile for extra FPS headroom, 8 on desktop!)
      if (depth < 20.) {
        float shadow = 0.;
        vec2 dir = vec2(.8746, .4848);
        float span = clamp(.155 / (depth * cone.y * texel.y), 3.5, 26.);
        for (int i = 0; i < 8; i++) {
          if (mobile > .5 && i >= 6) break;
          float r = span * (.11 + float(i) * (mobile > .5 ? .16 : .125));
          dir = mat2(-.73737, .67549, -.67549, -.73737) * dir;
          vec3 v = unprojectPoint(q + dir * r * texel) - point;
          float len = max(.00022, length(v));
          shadow += max(0., dot(n, v) / len - .105) * (1. - smoothstep(.038, .28, len));
        }
        float aoScale = mobile > .5 ? .305 : .23;
        color *= max(.40, 1. - aoScale * shadow * (1. - smoothstep(11., 20., depth)));
      }

      // Gentle optical DOF: very soft mid-alley haze while keeping distant Colosseum arches razor crisp!
      float farBlur = smoothstep(8., 28., depth) * (1. - smoothstep(38., 50., depth));
      float radius = nearShot > .5
        ? 1.55 * smoothstep(2.8, 9.5, depth)
        : max(1.05 * farBlur, 1.35 * (1. - smoothstep(.35, 1.25, depth)));
      if (radius > .28 && mobile < .5) {
        vec2 size = texel * radius;
        vec2 o = vec2(1., 0.);
        vec3 total = color * 2.;
        for (int i = 0; i < 8; i++) {
          o = mat2(-.73737, .67549, -.67549, -.73737) * o;
          total += pixel(q + size * o * sqrt(.125 * float(i + 1)));
        }
        color = mix(color, total / 10., .72);
      }

      // Warm sunlit alley aerial depth glow (peaks in mid-far alley, recedes cleanly before Colosseum so arches stay clear!)
      float alleyHaze = smoothstep(10., 40., depth) * (1. - smoothstep(45., 58., depth));
      vec3 hazeCol = mix(vec3(.78, .77, .76), vec3(.93, .89, .82), smoothstep(.2, .9, q.y));
      color = mix(color, hazeCol, alleyHaze * .24);

      // Filmic S-curve contrast with natural neutral-warm balance (prevents orange-red skin cast!)
      color = max(vec3(0.), color);
      color *= vec3(1.015, 1.002, .982);
      // Subtle filmic ACES-style curve (preserves deep stall shadows & bright wet cobble highlights)
      vec3 a = color * (2.25 * color + .04);
      vec3 b = color * (2.08 * color + .46) + .055;
      color = clamp(a / b, 0., 1.);

      // Subtle upper-left sunlit atmospheric veil pouring into the street canyon
      color += .022 * vec3(1., .91, .78) * smoothstep(.18, .98, q.y) * (1. - smoothstep(.05, .82, q.x));

      // Natural lens vignette framing the narrow alley
      vec2 d = (q - .5) * vec2(1.16, .92);
      color *= 1. - .27 * dot(d, d);

      gl_FragColor = vec4(color, 1.);
      #include <colorspace_fragment>
      float grain = fract(52.982 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715))));
      gl_FragColor.rgb += (grain - .5) * .013;
    }`}),c=new i.Mesh(new i.PlaneGeometry(2,2),l);return c.frustumCulled=!1,s.add(c),{mat:l,buffer:o,post:s,screen:r,draw(u,f=!1){a.nearShot.value=u?1:0,a.mobile.value=f?1:0;let{width:m,height:p}=t.domElement;(o.width!==m||o.height!==p)&&o.setSize(m,p);let g=2*Math.tan(n.fov*Math.PI/360);a.cone.value.set(n.aspect*g,g),a.texel.value.set(1/m,1/p),a.bounds.value.set(n.near,n.far),t.setRenderTarget(o),t.render(e,n),t.setRenderTarget(null),t.render(s,r)}}}function xh(i=256){let t=34165624,e=()=>((t=Math.imul(t,1664525)+1013904223|0)>>>0)/4294967296,n=new Float32Array(i*i);for(let o=4;o<=i;o*=2){let a=new Float32Array(o*o);for(let u=0;u<a.length;u++)a[u]=e();let l=(u,f)=>a[(f+o)%o*o+(u+o)%o],c=o===i?.394:o===4?.128:.21;for(let u=0;u<i;u++){let f=u*o/i,m=f|0,p=f-m,g=p*p*(3-2*p);for(let _=0;_<i;_++){let d=_*o/i,h=d|0,v=d-h,x=v*v*(3-2*v),y=l(h,m)+(l(h+1,m)-l(h,m))*x,E=l(h,m+1)+(l(h+1,m+1)-l(h,m+1))*x;n[u*i+_]+=(y+(E-y)*g-.5)*c}}}let s=new Uint8Array(i*i);for(let o=0;o<s.length;o++)s[o]=Math.min(255,Math.max(0,128+255*n[o]));let r=new Di(s,i,i,hs);return r.wrapS=r.wrapT=Ri,r.minFilter=Wn,r.magFilter=gn,r.generateMipmaps=!0,r.anisotropy=4,r.needsUpdate=!0,r}async function yh(i,t){let e=await fetch("./assets/"+i+".bin?v=subura7"),n=new Uint8Array(await e.arrayBuffer());if(!e.ok||n.length!==t*t)throw Error("texture "+i);let s=new Di(n,t,t,hs);return s.wrapS=s.wrapT=Ri,s.minFilter=Wn,s.magFilter=gn,s.generateMipmaps=!0,s.anisotropy=4,s.needsUpdate=!0,s}function vh(i){let t=new wn({depthWrite:!1,side:en,uniforms:{density:{value:i}},vertexShader:"varying vec3 p;void main(){p=position;gl_Position=(projectionMatrix*modelViewMatrix*vec4(position,1.)).xyww;}",fragmentShader:`uniform sampler2D density;varying vec3 p;
    void main(){
      vec3 n = normalize(p);
      float a = max(0., n.y);
      vec2 q = n.xz / max(.14, a + .12) * .11;
      // Bright misty warm-daylight horizon blending into pale dusty sky overhead
      vec3 horizon = vec3(.93, .92, .88);
      vec3 zenith  = vec3(.66, .74, .84);
      vec3 color = mix(horizon, zenith, smoothstep(.04, .78, a));
      float cloud = texture2D(density, q * .64).r;
      float detail = texture2D(density, q * .38 + cloud * .028).r;
      // Warm morning sun glow from upper-left-front behind the rooftops
      vec3 sunDir = normalize(vec3(-.46, .52, -.72));
      float sunCore = pow(max(dot(n, sunDir), 0.), 6.0);
      float sunHalo = pow(max(dot(n, sunDir), 0.), 1.8);
      color = mix(color, vec3(1.0, .975, .93), smoothstep(.26, .82, cloud) * .28);
      color += vec3(.22, .165, .105) * sunCore + vec3(.10, .085, .06) * sunHalo;
      color += vec3(.055, .052, .05) * (detail - .55);
      gl_FragColor = vec4(color, 1.);
      #include <colorspace_fragment>
    }`}),e=new Qe(new Ns(1,24,16),t);return e.renderOrder=-4,e.frustumCulled=!1,e}function bh(i,t){let e=new i.Group;e.name="Atmosphere • alley sunlight & hearth haze";let n=new i.ShaderMaterial({transparent:!0,depthWrite:!1,side:i.DoubleSide,blending:i.AdditiveBlending,uniforms:{noise:{value:t},time:{value:0},strength:{value:1}},vertexShader:`varying vec2 vUv; varying vec3 vWorld;
    void main(){
      vUv = uv;
      vec4 wp = modelMatrix * vec4(position, 1.);
      vWorld = wp.xyz;
      gl_Position = projectionMatrix * viewMatrix * wp;
    }`,fragmentShader:`uniform sampler2D noise; uniform float time, strength;
    varying vec2 vUv; varying vec3 vWorld;
    void main(){
      // Soft elliptical mask so plane edges never show
      float sx = sin(vUv.x * 3.14159265);
      float sy = sin(vUv.y * 3.14159265);
      float mask = pow(max(0., sx), 1.7) * pow(max(0., sy), 1.35);
      // Diagonal light bands slanting from upper-left to lower-right
      float diag = vUv.x * 1.35 + vUv.y * 0.72;
      float w1 = texture2D(noise, vec2(diag * 1.2 + time * .009, vUv.y * .45 - time * .014)).r;
      float w2 = texture2D(noise, vec2(diag * 2.6 - time * .006, vUv.y * .9 + time * .01)).r;
      float band = smoothstep(.26, .78, .62 * w1 + .38 * w2);
      // Fade when camera is very close so shafts never pop in face
      float camDist = length(cameraPosition - vWorld);
      float nearFade = smoothstep(2.2, 6.8, camDist);
      float alpha = mask * (.26 + .74 * band) * nearFade * .058 * strength;
      vec3 col = mix(vec3(.96, .89, .78), vec3(.86, .89, .95), smoothstep(-8., -34., vWorld.z));
      gl_FragColor = vec4(col * alpha, alpha);
    }`}),s=[{pos:[1.35,2.75,-6.2],rot:[0,.24,-.26],size:[4.6,5.2]},{pos:[.15,4.1,-13.4],rot:[0,.14,-.28],size:[6,7.6]},{pos:[-.35,4.1,-23.5],rot:[0,.08,-.2],size:[6.8,6.2]},{pos:[-.6,4.6,-34],rot:[0,.05,-.15],size:[8,6.6]}];for(let r of s){let o=new i.Mesh(new i.PlaneGeometry(r.size[0],r.size[1]),n);o.position.set(...r.pos),o.rotation.set(...r.rot),o.renderOrder=3,o.frustumCulled=!1,e.add(o)}return{group:e,mat:n}}function Jd(i,t,e){return{rock:{value:t},grit:{value:i},person:{value:e},uTime:{value:0},uStreet:{value:0}}}function $d(i,t,e=new Set){let n=t.person.value,s=[];return i.traverse(r=>{if(!r.isMesh)return;let o=r.material,a=o.userData.kind||"tunic";if(r.userData.color=o,r.castShadow=a!=="basalt"&&a!=="colosseum",r.receiveShadow=a!=="colosseum",e.has(o)||(e.add(o),a==="lite"))return;let l=a==="basalt",c=a==="stucco",u=a==="wood",f=a==="linen",m=a==="colosseum",p=c||u||f||a==="ceramic"||a==="bread",_=!l&&!p&&!m&&!!r.geometry?.attributes?.aSurf,d=c?0:u?1:f?2:3,h=c?.0075:u?.004:.0018,v="",x="",y="",E="";l?(v=`
      vec2 t = p.xz;
      float gravel = texture2D(grit, t * .72).r;
      float speck  = texture2D(rock, t * 1.18).r;
      float water  = texture2D(rock, t * .135).r;
      float mud    = texture2D(grit, t * .16).r;
      // Wetness peaks along damp road crown & puddles, drier near dusty shop curbs
      float roadCenter = exp(-pow(abs(t.x) / 1.95, 2.4));
      float puddle = smoothstep(.32, .68, water * .58 + mud * .34 + .12 * speck + .22 * roadCenter);
      float dampStone = smoothstep(.18, .72, .52 * water + .30 * mud + .28 * roadCenter);
      float wet = clamp(.55 * puddle + .45 * dampStone, 0., 1.);
      float alt = .42 * gravel + .30 * speck + .28 * water;
      // Darken wet stones naturally while preserving legible stone relief
      diffuseColor.rgb *= vec3(.94, .97, 1.04) * (.80 + .42 * (mud - .5) + .22 * water + .36 * (speck - .5) + .42 * (gravel - .5)) * (1.08 - .30 * wet);
      `,x=`
      // Real PBR roughness modulation: wet puddles & worn basalt crowns become slick (0.17..0.28), dry dust stays matte (0.80)
      roughnessFactor = mix(.80, .17, wet * (.65 + .35 * smoothstep(.26, .76, speck)));
      `,y=`
      vec3 ray = reflect(-V, N);
      float lx = p.x + 8.6 * ray.x / max(.08, ray.y);
      float skySlot = 1. - smoothstep(1.3, 5.2, abs(lx));
      float fres = pow(clamp(1. - max(0., dot(N, V)), 0., 1.), 2.2);
      float crest = smoothstep(.28, .78, .60 * speck + .40 * gravel);
      // Silvery-cool misty daylight sky gleaming softly off damp basalt tops & puddles (never clipping snowy white)
      vec3 skyRefl = mix(vec3(.42, .48, .56), vec3(.68, .66, .62), smoothstep(-.2, .7, ray.z));
      vec3 glint = skyRefl * skySlot * (.08 + .54 * wet) * (.22 + .78 * crest) * (.18 + .82 * fres) * (0.30 + 0.70 * uStreet);
      // Subtle warm sun bounce off sunlit east wall onto damp road edge
      glint += vec3(.15, .10, .06) * wet * smoothstep(-1.5, 2.2, p.x) * (.2 + .5 * fres) * uStreet;
      vec2 sight = normalize(V.xz + vec2(1e-6));
      float contact = 0., occlusion = 0.;
      for (int i = 0; i < ${n.length}; i++) {
        vec2 q = p.xz - person[i].xz;
        float dx = dot(q, sight);
        float dy = abs(dot(q, vec2(-sight.y, sight.x)));
        vec2 d = q * vec2(2.45, 2.05);
        contact += max(0., 1. - length(d) * .68);
        occlusion += smoothstep(-.038, .112, dx) * (1. - smoothstep(.57, 1.55, dx)) * (1. - smoothstep(.112, .32, dy));
      }
      outgoingLight += glint * (1. - .92 * min(1., occlusion));
      outgoingLight *= 1. - min(.76, .82 * contact);
      // Deepen alley-edge gutters slightly for cinematic framing
      outgoingLight *= .70 + .30 * (1. - smoothstep(1.45, 3.25, abs(p.x)));
      `,E=".013"):m?(v=`
      vec2 q = vec2(p.x * .42 + p.z * .25, p.y * .65);
      float raw = texture2D(grit, q * .85).r;
      float broad = texture2D(rock, q * .14).r;
      float alt = .5 * raw + .5 * broad;
      diffuseColor.rgb *= .92 + .24 * broad + .16 * (raw - .5);
      `,E=".003",y=`
      // Calibrated ~1 full stop darker than the bright misty sky (~0.78 sRGB warm travertine piers, ~0.55 sRGB deep arch vaults)
      // so all 3 curved Roman arcade tiers read boldly in the upper-left gap, matching ref 44.3s & 47.5s!
      float mist = smoothstep(10., 22., p.y);
      vec3 cBase = outgoingLight * vec3(.58, .55, .51);
      outgoingLight = mix(cBase, vec3(.60, .61, .60), .30 - .10 * mist);
      `):p?(v=`
      vec2 q = vec2(p.z + p.x * .618, p.y + .247 * p.x);
      float raw = texture2D(grit, q * .945).r;
      float gritA = texture2D(rock, q * .296).r;
      float broad = texture2D(rock, q * .051).r;
      float scar = texture2D(grit, q * vec2(.26, .067) + vec2(raw * .021)).r;
      float alt = .36 * raw + .39 * gritA + .25 * scar;
      diffuseColor.rgb *= .80 + .42 * broad + .44 * (gritA - .5) + .40 * (raw - .5);
      if (uHouseKind < .5) {
        float patina = smoothstep(.46, .69, .28 * broad + .37 * scar + .17 * raw + .18 * gritA);
        float damp = 1. - smoothstep(.005, .95, p.y + .47 * (scar - .5));
        diffuseColor.rgb *= vec3(1.00, .99, .97) * (1. - .44 * patina - .30 * damp - .18 * patina * damp);
        diffuseColor.rgb += vec3(.048, .039, .028) * smoothstep(.51, .85, raw * .39 + gritA * .45 + .16 * scar);
      } else if (uHouseKind < 1.5) {
        float bark = texture2D(grit, vec2(q.x * 2.15 + .13 * scar, q.y * .154)).r;
        float split = smoothstep(.64, .80, .7 * bark + .3 * scar);
        alt = alt * .4 + .6 * bark;
        diffuseColor.rgb = diffuseColor.rgb * vec3(.90, .93, 1.02) * (.74 + .64 * bark - .34 * split) + .016 * smoothstep(.43, .75, gritA);
      } else if (uHouseKind < 2.5) {
        float splotch = smoothstep(.48, .74, scar * .41 + gritA * .34 + .25 * broad);
        diffuseColor.rgb *= vec3(1.0, .99, .97) * (1. - .28 * splotch);
      } else {
        diffuseColor.rgb *= .90 + .24 * raw;
      }
      `,E="uBumpScale",y=`
      // Vertical canyon light gradient: warm sunlit upper stories, rich deep shadow near street corners & under stalls
      float uplight = smoothstep(1.2, 6.2, p.y);
      outgoingLight *= mix(vec3(.88, .86, .87), vec3(1.06, 1.01, .95), uplight * uStreet + (1. - uStreet) * .55);
      // Warm bounce light from sunlit ochre east wall onto shadowed surfaces
      outgoingLight += diffuseColor.rgb * vec3(.10, .08, .06) * max(0., N.y + .22);
      `):(v=`
      vec2 q = p.xy + vec2(.41, .63) * p.z;
      float fineT = texture2D(grit, q * 4.6).r;
      float medT  = texture2D(rock, q * 1.15).r;
      float wideT = texture2D(grit, q * .42).r;
      float surfId = ${_?"vSurf":"2.0"};
      float alt = .45 * fineT + .35 * medT + .20 * wideT;
      if (surfId < .5) {
        // 0: Natural matte Mediterranean brown skin — fine pore grain, zero glossy orange-red cast!
        float pore = texture2D(grit, q * 16.0).r;
        alt = .14 * pore + .08 * medT;
        diffuseColor.rgb *= vec3(.98, .98, .97) * (.94 + .09 * medT + .04 * (pore - .5));
      } else if (surfId < 1.5) {
        // 1: Hair / beard / dog fur — fine directional anisotropic strand breakup
        float strand = texture2D(grit, vec2(q.x * 11.5 + .18 * medT, q.y * 2.4)).r;
        alt = .65 * strand + .35 * fineT;
        diffuseColor.rgb *= (.78 + .42 * strand + .16 * (wideT - .5));
      } else if (surfId < 2.5) {
        // 2: Coarse woven Roman linen & wool — visible warp/weft grain & natural dust/wear
        float warp = sin(q.x * 290. + 2. * medT) * .5 + .5;
        float weft = sin(q.y * 270. + 2. * wideT) * .5 + .5;
        float weave = .55 * warp + .45 * weft;
        alt = .42 * weave + .38 * fineT + .20 * medT;
        diffuseColor.rgb *= vec3(.99, .97, .95) * (.80 + .22 * fineT + .18 * medT + .08 * (weave - .5) + .14 * (wideT - .5));
      } else if (surfId < 3.5) {
        // 3: Woven willow wicker & crusty flour-dusted bread
        alt = .55 * fineT + .45 * medT;
        diffuseColor.rgb *= (.84 + .26 * fineT + .18 * (medT - .5));
      } else if (surfId < 4.5) {
        // 4: Wet glossy cornea / dog nose
        alt = .04 * fineT;
      } else {
        // 5: Worn scuffed leather & aged bronze clasp
        alt = .35 * fineT + .45 * medT;
        diffuseColor.rgb *= (.84 + .28 * medT + .14 * (fineT - .5));
      }
      `,x=`
      float sIdR = ${_?"vSurf":"2.0"};
      if (sIdR < .5) {
        // Skin: genuinely matte human skin (0.78..0.89) — eliminates shiny/oily highlights on backlit faces & arms!
        roughnessFactor = mix(.78, .89, medT);
      } else if (sIdR < 1.5) {
        // Hair / dog fur: soft matte-silky organic strands
        roughnessFactor = .78;
      } else if (sIdR < 2.5) {
        // Coarse wool/linen: genuinely matte textile
        roughnessFactor = .94;
      } else if (sIdR < 3.5) {
        roughnessFactor = .85;
      } else if (sIdR < 4.5) {
        // Wet iris/cornea & canine nose: subtle lifelike catchlight
        roughnessFactor = .24;
      } else {
        roughnessFactor = .50;
      }
      `,E=".0024",y=`
      float sIdL = ${_?"vSurf":"2.0"};
      float ndv = clamp(abs(dot(N, V)), 0., 1.);
      float rimF = pow(1. - ndv, 2.7);
      vec3 sunL = normalize(vec3(-.52, .74, -.42));
      float ndl = dot(N, sunL);
      // Soft bounce fill ONLY for people/dog from sunlit east wall (+X,+Z) & wet cobblestone street (+Z,-Y)
      // calibrated so backlit oncoming faces reveal clear warm-brown 3D features (never pitch-black, never pale grey!)
      // while building wall lighting & stall shadows remain completely untouched!
      vec3 bounceWall = normalize(vec3(.62, .26, .74));
      vec3 bounceRoad = normalize(vec3(-.18, -.22, .96));
      float bWall = max(0., dot(N, bounceWall) * .72 + .28);
      float bRoad = max(0., dot(N, bounceRoad) * .62 + .38);
      vec3 fillBounce = diffuseColor.rgb * (vec3(.25, .21, .17) * bWall + vec3(.10, .10, .11) * bRoad) * uStreet;

      if (sIdL < .5) {
        // Soft natural face bounce fill + gentle muted warm wrap (natural Roman brown skin — no neon orange, no pale grey!)
        float wrap = clamp((ndl + .44) / 1.44, 0., 1.) - max(0., ndl);
        outgoingLight += fillBounce * .84;
        outgoingLight += diffuseColor.rgb * vec3(.12, .08, .06) * wrap * .48;
        outgoingLight += vec3(.04, .034, .028) * rimF * max(0., .35 + N.y);
        // Gentle shadow-only desaturation toward warm olive-brown (preserves natural brown skin in light & shadow!)
        float skinLum = dot(outgoingLight, vec3(.299, .587, .114));
        float desatAmt = mix(.04, .22, 1. - smoothstep(.04, .26, skinLum));
        outgoingLight = mix(outgoingLight, vec3(skinLum) * vec3(1.06, .96, .88), desatAmt);
      } else if (sIdL < 1.5) {
        // Hair / dog fur: subtle strand bounce & sky rim so hair reads as rich textured dark-brown locks
        vec3 Hvec = normalize(sunL + V);
        float aniso = pow(max(0., 1. - abs(dot(N, Hvec) - .18)), 7.) * max(0., ndl + .35);
        outgoingLight += fillBounce * .52;
        outgoingLight += diffuseColor.rgb * vec3(.34, .29, .24) * aniso * .46;
        outgoingLight += diffuseColor.rgb * vec3(.22, .20, .18) * rimF * max(0., .40 + N.y);
      } else if (sIdL < 2.5) {
        // Coarse linen/wool cloth: subtle street bounce + soft velvet Fresnel sheen
        outgoingLight += fillBounce * .42;
        float clothSheen = pow(1. - ndv, 3.2) * max(0., .38 + N.y);
        outgoingLight += mix(diffuseColor.rgb, vec3(.93, .89, .82), .35) * clothSheen * .18;
      } else if (sIdL > 3.5 && sIdL < 4.5) {
        // Subtle lifelike eye & wet nose bounce + pinpoint catchlight
        outgoingLight += fillBounce * .55;
        vec3 Hvec = normalize(bounceWall + V);
        outgoingLight += vec3(.75, .74, .72) * pow(max(0., dot(N, Hvec)), 56.) * .28;
      } else {
        outgoingLight += fillBounce * .42;
      }
      outgoingLight *= .88 + .20 * smoothstep(-.55, .88, N.y);
      `);let T=l?"basalt_6":m?"colos_6":p?"house_6":_?"actor_s6":"actor_6";o.onBeforeCompile=P=>{Object.assign(P.uniforms,t),p&&(P.uniforms.uHouseKind={value:d},P.uniforms.uBumpScale={value:h});let z=P.vertexShader,w=`varying vec3 pObject;
`+(_?`attribute float aSurf; attribute float aSway; varying float vSurf; uniform float uTime;
`:""),S=_?`pObject = position; vSurf = aSurf;
           if (aSway > .01) {
             float ph = uTime * 2.4 + position.y * 5.2 + position.x * 6.5;
             transformed.x += aSway * .0095 * sin(ph);
             transformed.z += aSway * .0115 * cos(ph * .85 + 1.1);
           }`:"pObject = position;";z=w+z.replace("#include <begin_vertex>",`#include <begin_vertex>
`+S),P.vertexShader=z;let K="uniform sampler2D rock, grit; uniform float uTime, uStreet; uniform vec3 person["+n.length+`]; varying vec3 pObject;
`+(p?`uniform float uHouseKind, uBumpScale;
`:"")+(_?`varying float vSurf;
`:"")+P.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
vec3 p = pObject;
`+v);x&&(K=K.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
`+x)),E&&(K=K.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>

          vec3 pu = dFdx(-vViewPosition), pv = dFdy(-vViewPosition);
          vec3 du = cross(pv, normal), dv = cross(normal, pu);
          float aDet = dot(pu, du);
          normal = normalize(max(.000000012, abs(aDet)) * normal - sign(aDet) * ${E} * (du * dFdx(alt) + dv * dFdy(alt)));
        `)),K=K.replace("#include <opaque_fragment>",`
        vec3 N = inverseTransformDirection(normal, viewMatrix);
        vec3 V = inverseTransformDirection(normalize(vViewPosition), viewMatrix);
        ${y}
        if (any(isnan(outgoingLight)) || any(isinf(outgoingLight))) outgoingLight = .7 * diffuseColor.rgb;
        #include <opaque_fragment>`),P.fragmentShader=K},o.customProgramCacheKey=()=>T,o.needsUpdate=!0,s.push(o)}),s}function jd(){document.getElementById("model").addEventListener("touchmove",o=>{o.cancelable&&o.preventDefault()},{passive:!1});let t="#controls button,#zoom button,#modes button,#steps button,#markers button,#door,#bust",e=null,n=0,s=null,r=o=>Math.hypot(o.clientX-e.x,o.clientY-e.y)>9;document.addEventListener("pointerdown",o=>{s=null;let a=o.target.closest(t);e=o.pointerType==="touch"&&o.isPrimary&&a&&!a.disabled?{b:a,x:o.clientX,y:o.clientY,id:o.pointerId,t:o.timeStamp}:null},!0),document.addEventListener("pointermove",o=>{e?.id===o.pointerId&&r(o)&&(e=null)},!0),document.addEventListener("pointercancel",()=>{e=null},!0),document.addEventListener("pointerup",o=>{if(o.pointerId!==e?.id)return;let a=e.b,l=o.timeStamp-e.t<520&&!r(o)&&a.contains(document.elementFromPoint(o.clientX,o.clientY));e=null,l&&(n=requestAnimationFrame(()=>{n=0,a.isConnected&&a.offsetWidth&&!a.disabled&&typeof a.onclick=="function"&&(s={b:a,at:performance.now()},a.onclick())}))},!0),document.addEventListener("click",o=>{o.pointerType==="touch"&&(n&&(cancelAnimationFrame(n),n=0),s&&performance.now()-s.at<600&&s.b.contains(o.target)&&(o.preventDefault(),o.stopImmediatePropagation()),s=null)},!0)}var me=i=>document.getElementById(i),gs=(i,t)=>Object.assign(document.createElement(i),t),Bc=i=>String(i).padStart(2,"0"),Gi=Number(document.body.dataset.work)-1,nf=ch[Gi],__=["colosseum","septizodium","via-appia","circus-maximus","pantheon","forum-of-trajan","roman-forum","caelian-hill","subura","domus-flavia"];function Uo(i){if((i+10)%10!==Gi){location.assign("../"+__[(i+10)%10]+"/");return}kc(),zo()}var Wi=me("model"),No=me("view"),ar=document.body,zi=ar.dataset,Fe=new Is,Te=new cn(31,1,.033,240),Ye=new Sc(Te,Wi);Object.assign(Ye,{enablePan:!1,minPolarAngle:.253,maxPolarAngle:1.405,minDistance:1.45,maxDistance:38,zoomSpeed:.91,rotateSpeed:.76});var ve=new zr({canvas:Wi,alpha:!0,antialias:!0,powerPreference:"high-performance"});ve.shadowMap.enabled=!0;ve.shadowMap.type=Ir;var zc=()=>Math.min(window.innerWidth,window.innerHeight)<520,x_=new Li(370,230).rotateX(-Math.PI/2),ys=new Qe(x_,new Fs({opacity:.13,color:3154713,transparent:!0}));ys.position.y=-.275;ys.receiveShadow=!0;var on=new os(16772570,2.85);on.castShadow=!0;on.shadow.mapSize.set(zc()?1024:2048,zc()?1024:2048);function y_(i){let t=i?13.5:24;Object.assign(on.shadow.camera,{left:-t,right:t,top:t,bottom:-t,near:.4,far:204}),on.shadow.camera.updateProjectionMatrix(),Object.assign(on.shadow,{normalBias:i?.015:.013,bias:i?-12e-5:-83e-6})}var ir=new zs(16118527,14862783,1.72),ds=new os(16774379,.72);ds.position.set(-.53,2.74,3.11);var sf=new Ps(13224392,.0152),v_=new Os({color:15064789,side:_n,roughness:.83}),rf=new ui({color:1777180,side:_n,polygonOffset:!0,polygonOffsetFactor:2,polygonOffsetUnits:2}),of=new ui({color:15322009,wireframe:!0,transparent:!0,opacity:.42,depthWrite:!1}),Jr=ut,$r=Ws.clamp,Yn,ke,Ln=null,Un=null,Dn=null,xi=null,Th=0,vi=!1,we=!1,yi=!1,Zn=0,ze=-1,li=!1,Vi=!1,fs=-1,Sh=0,ms=0,ps=0,Lo=0,jr=0,Fo=0,Oo=1,Hi=0,_s=0,wh=0,af=0,Nn=!1,ki=!1,Qd=!1,tf=!1,Fc=[0,1,2].map(i=>{let t=gs("button",{className:"tag",textContent:Bc(i+1),onclick:()=>Ih(i)});return me("markers").append(t),t}),b_=[new Jr(-3.37,8.09,-17.16),new Jr(2.63,3.6,-7.08),new Jr(.87,1.31,-3.8)],M_=me("story").textContent,rr=gs("button",{id:"door",textContent:"看摊前",hidden:!0});No.append(rr);rr.onclick=()=>{if(cr(),Nn=!Nn,jr=Fo=0,Oo=1,!Nn&&ke.fullReady)for(let i of ke.people)i.visible=!0;sr(rr,Nn),rr.textContent=Nn?"看街巷":"看摊前",Fn()};function kc(){me("menu").hidden=!0,me("pick").setAttribute("aria-expanded","false")}me("pick").onclick=()=>{me("menu").hidden=!me("menu").hidden,me("pick").setAttribute("aria-expanded",String(!me("menu").hidden))};document.addEventListener("pointerdown",i=>{i.target.closest("#menu,#pick")||kc()});var Kr=me("full");function Bo(i){ar.classList.toggle("expanded",i),Kr.setAttribute("aria-pressed",String(i)),Kr.title=i?"退出全屏":"全屏",Kr.setAttribute("aria-label",Kr.title),Kr.querySelector("use").setAttribute("href",i?"#i-x":"#i-open")}function cf(){document.fullscreenElement?document.exitFullscreen().catch(()=>Bo(!!document.fullscreenElement)):Bo(!1)}Kr.onclick=async()=>{if(kc(),document.fullscreenElement||ar.classList.contains("expanded")){cf();return}if(Bo(!0),document.fullscreenEnabled)try{await document.documentElement.requestFullscreen()}catch{}};Bo(!1);document.addEventListener("fullscreenchange",()=>Bo(!!document.fullscreenElement));me("help").onclick=()=>me("guide").showModal();me("close").onclick=()=>me("guide").close();me("guide").onclick=i=>{i.target===me("guide")&&(i.offsetX<0||i.offsetX>me("guide").clientWidth||i.offsetY<0||i.offsetY>me("guide").clientHeight)&&me("guide").close()};me("prev").onclick=()=>Uo(Gi-1);me("next").onclick=()=>Uo(Gi+1);window.addEventListener("keydown",i=>{if(!(me("guide").open||i.altKey||i.metaKey||i.ctrlKey))switch(i.key.toLowerCase()){case" ":i.target.closest("button,a")||(i.preventDefault(),Eh());break;case"arrowleft":Uo(Gi-1);break;case"arrowright":Uo(Gi+1);break;case"1":case"2":case"3":Ih(+i.key-1);break;case"e":me("explode").click();break;case"t":Eh();break;case"r":zo();break;case"escape":if(ar.classList.contains("expanded")){cf();break}kc(),zo();break}});for(let[i,t]of ch.entries()){let e=t[0];for(let n of["menu","rail"]){let s=gs("button",{onclick:()=>Uo(i),title:e});s.dataset.id=i+1;let r=gs("img",{alt:"",loading:"lazy",fetchPriority:"low",decoding:"async",src:"./assets/m"+Bc(i+1)+".jpg"+(i===8?"?v=subura7":"")}),o=gs("span");o.append(gs("small",{textContent:Bc(i+1)+" "}),e),s.append(r,o),me(n).append(s)}}nf[6].forEach(([i],t)=>{let e=gs("button",{onclick:()=>Ih(t)});e.innerHTML="<b>"+Bc(t+1)+"</b>"+i+'<svg><use href="#i-next"/></svg>',me("steps").append(e),Fc[t].setAttribute("aria-label",i),Fc[t].title=i;for(let n of[e,Fc[t]])n.onpointerenter=()=>Do(t),n.onpointerleave=()=>Do(-1),n.onfocus=()=>Do(t),n.onblur=()=>Do(-1)});for(let i of["rail","menu"])[...me(i).children].forEach((t,e)=>{t.classList.toggle("active",Gi===e),t.setAttribute("aria-current",Gi===e?"true":"false")});var Oc=me("rail"),Mh=Oc.children[Gi];Mh&&Oc.scrollTo({left:Mh.offsetLeft-Oc.offsetLeft-Oc.clientWidth/2+Mh.offsetWidth/2,behavior:"auto"});document.addEventListener("visibilitychange",()=>{ms=0});var xs=new Map,or=gs("button",{id:"bust",textContent:"看篮子",hidden:!0});No.append(or);or.onclick=()=>{cr(),ki=!ki,or.textContent=ze===1?ki?"回到食铺":"看顾客":ki?"看全身":"看篮子",or.setAttribute("aria-pressed",String(ki)),ke.show(ze,we,ki),Vc(),Fn()};function Fn(){vi&&!Sh&&(Sh=requestAnimationFrame(E_))}function Do(i){vi&&(ke.figure.traverse(t=>{t.isMesh&&t.userData.color?.emissive?.setHex(0)}),i>=0&&!we&&ze<0&&ke.parts[i]&&ke.parts[i].traverse(t=>{t.isMesh&&t.userData.color?.emissive?.setHex(5711898)}),Fn())}function sr(i,t){i.classList.toggle("active",t),i.setAttribute("aria-pressed",String(t))}function Ah(){sr(me("tour"),li),me("tour").lastElementChild.textContent=li?"暂停巡览":Vi?"继续巡览":"自动巡览",me("tour").querySelector("use").setAttribute("href",li?"#i-pause":"#i-play")}function S_(i){i?(on.color.setHex(16769462),on.intensity=4.05,ir.color.setHex(13163248),ir.groundColor.setHex(8149829),ir.intensity=.82,ds.color.setHex(15714462),ds.intensity=.48,ds.position.set(6.5,3.4,-3.2)):(on.color.setHex(16772570),on.intensity=2.85,ir.color.setHex(16118527),ir.groundColor.setHex(14862783),ir.intensity=1.72,ds.color.setHex(16774379),ds.intensity=.72,ds.position.set(-.53,2.74,3.11))}function Ch(){let i=Zn===2;ar.classList.toggle("wired",i);for(let t of me("modes").children)sr(t,Number(t.dataset.mode)===Zn);ke.figure.traverse(t=>{t.isMesh&&(t.material=Zn===1?v_:t.userData.color||t.material)}),ys.visible=!we&&!i,ys.position.y=ze<0?-.275:-.025,Ln&&(Ln.visible=we&&!i),Un&&(Un.group.visible=we&&Zn===0),Fe.fog=we&&!i?sf:null,ve.setClearColor(i?1777180:16777215,i?1:0),Fn()}function Vc(){let i=ze===1&&ki?{aim:[2.32,.916,-4.98],ray:[1,.09,.01],distance:3.72,lo:1.72,hi:5.7,phi:[.236,1.666],fov:31}:Pd(ze,Hi,ki,Te.aspect);Ye.target.fromArray(i.aim),Ye.minPolarAngle=i.phi[0],Ye.maxPolarAngle=i.phi[1],Ye.minAzimuthAngle=i.theta?.[0]??-1/0,Ye.maxAzimuthAngle=i.theta?.[1]??1/0,Ye.minDistance=i.lo,Ye.maxDistance=i.hi,Te.position.fromArray(i.ray).setLength(i.distance).add(Ye.target),Te.near=ze===2?.018:.1,Te.far=Math.max(210,i.hi+72),Te.fov=i.fov,Te.updateProjectionMatrix(),Ye.update()}function Rh(){xs.clear(),Do(-1),ki=!1,or.hidden=ze<1,or.textContent=ze===1?"看顾客":"看篮子",or.setAttribute("aria-pressed","false"),me("hint").style.visibility=ze>=1?"hidden":"",Nn=!1,rr.hidden=!we,rr.textContent="看摊前",sr(rr,!1),Ye.enabled=!we,ar.classList.toggle("street",we),ar.classList.toggle("portrait",ze>=1),me("story").textContent=we?"端着面包篮的小贩从右侧走过。狗在摊位前低头嗅探，点「看摊前」可凑近食铺。":ze<0?M_:nf[6][ze][3];for(let[i,t]of Array.from(me("steps").children).entries())sr(t,ze===i);if(sr(me("context"),we),sr(me("explode"),yi),Ah(),me("context").lastElementChild.textContent=we?"模型":"街景",me("explode").lastElementChild.textContent=yi?"合拢":"拆解",me("markers").hidden=we||yi||ze>=0,xi&&(xi.uStreet.value=we?1:0),S_(we),ke.show(ze,we),Ch(),y_(we),ke.fullReady)for(let i of[ke.crowd.root,ke.market.root])i.traverse(t=>{t.isMesh&&(t.castShadow=!we)});if(ve.shadowMap.autoUpdate=!1,ve.shadowMap.needsUpdate=!0,ze===2||ze===1){let i=ze===1?8:5;Object.assign(on.shadow.camera,{left:-i,right:i,top:i,bottom:-i}),on.shadow.camera.updateProjectionMatrix(),on.shadow.normalBias=.005,on.shadow.bias=-56e-6}we||(_s||(Hi=yi?1:0,Vc()),ke.pose(Hi)),ms=0,Fn()}function cr(){li=Vi=!1,fs=-1,Lo=0,Ah()}function Qr(i=-1){we=yi=!1,ze=i,_s=0,ps=0,Rh()}function Ph(){we=!0,yi=!1,ze=-1,_s=ps=jr=Fo=Hi=Th=0,Oo=1,Rh()}function Ih(i){vi&&(cr(),Qr(ze===i?-1:i))}function zo(){vi&&(cr(),Zn=0,Qr())}function Eh(){vi&&(li?(Vi=!0,li=!1):(li=!0,Vi||(fs=0,Lo=0,Ph()),Vi=!1,ms=0),Ah(),Fn())}function w_(i){Lo+=i,we&&(Th+=i),Lo>(fs===0?7.25:fs===1?4.25:4)&&(Lo=0,fs=(fs+1)%5,fs?Qr([-1,1,2,0,-1][fs]):Ph()),we||(Te.position.sub(Ye.target).applyAxisAngle(new Jr(0,1,0),(ze===2?.199:ze===1?-.122:ze===0?-.086:.196)*i).add(Ye.target),Ye.update())}me("context").onclick=()=>{vi&&(cr(),we?Qr():Ph())};me("tour").onclick=Eh;jd();me("reset").onclick=zo;Wi.ondblclick=zo;me("explode").onclick=()=>{vi&&(cr(),(we||ze>=0)&&Qr(),wh=Hi,yi=!yi,af=yi?1:0,_s=performance.now(),Rh())};for(let i of me("modes").children)i.onclick=()=>{vi&&(Zn=Number(i.dataset.mode),Ch())};function Hc(i){vi&&(we?Oo=$r(Oo*i,Nn?.74:.764,Nn?1.22:1.37):(Te.position.sub(Ye.target).multiplyScalar(i).add(Ye.target),Ye.update()),Fn())}me("plus").onclick=()=>Hc(.8);me("less").onclick=()=>Hc(1.25);Ye.addEventListener("change",Fn);function lf(){(li||Vi)&&cr()}Wi.addEventListener("wheel",i=>{lf(),we&&(i.preventDefault(),Hc(Math.exp($r(i.deltaY,-350,350)*.0013)))},{passive:!1});function ef(){let[i,t]=Array.from(xs.values());return Math.max(1,Math.hypot(i[0]-t[0],i[1]-t[1]))}Wi.addEventListener("pointerdown",i=>{lf(),we&&(xs.set(i.pointerId,[i.clientX,i.clientY]),Wi.setPointerCapture(i.pointerId))});Wi.addEventListener("pointermove",i=>{let t=i.pointerId;if(!we||!xs.has(t))return;let[e,n]=xs.get(t),s=xs.size,r=s===2?ef():0;xs.set(t,[i.clientX,i.clientY]),s===1?(jr=Nn?$r(jr-(i.clientX-e)*.36,-46,78):$r(jr-(i.clientX-e)*.071,-15.5,15.5),Fo=$r(Fo+(i.clientY-n)*.0028,-.78,.92),Fn()):s===2&&Hc(r/ef())});for(let i of["pointerup","pointercancel","lostpointercapture"])Wi.addEventListener(i,t=>xs.delete(t.pointerId));function hf(){let i=No.clientWidth,t=No.clientHeight;!i||!t||(ve.setPixelRatio(Math.min(window.devicePixelRatio||1,(i<650,1.5))),ve.setSize(i,t,!1),Te.aspect=i/t,we||Vc(),Te.updateProjectionMatrix(),Fn())}new ResizeObserver(hf).observe(No);function E_(i){if(Sh=0,ms&&i-ms<15&&(li||we&&!Vi)){Fn();return}let t=ms?Math.min(.16,Math.max(0,(i-ms)*.001)):0;if(ms=i,li&&w_(t),we){Vi||(ps+=ps===0?Math.min(.015,t):t),xi&&(xi.uTime.value=ps),Un&&(Un.mat.uniforms.time.value=ps);let e=Rd(Te.aspect,jr,Fo,Oo,Th,Nn,ps);if(Te.position.fromArray(e.eye),Te.lookAt(...e.target),Te.near=.033,Te.far=305,Te.fov=e.pose[2],Te.updateProjectionMatrix(),Ln&&Ln.position.copy(Te.position),zi.sceneTime=ke.move(ps).map(n=>n.toFixed(5)).join(","),ke.fullReady&&Yn.syncPeopleRefs(),zi.streetPose=e.pose.map(n=>n.toFixed(5)).join(","),zi.door=String(Nn),Nn&&ke.fullReady)for(let n of ke.people)n===ke.crowd.customer||n===ke.crowd.merchant||(n.visible=n.position.distanceToSquared(Te.position)>.8+Te.position.y**2);on.target.position.set(.4,2.2,-6.2)}else{if(_s){let e=$r((i-_s)/535,0,1);Hi=wh+(af-wh)*e*e*(3-2*e),ke.pose(Hi),Vc(),ve.shadowMap.needsUpdate=!0,e===1&&(_s=0)}if(ze<0){let e=Te.position.clone().sub(Ye.target),n=Math.hypot(e.x,e.z),s=Math.atan2(.241+.17*Hi,Math.abs(e.x)/(n||1));if(Math.atan2(n,e.y)>s+1e-5){let o=e.length();e.multiplyScalar(o*Math.sin(s)/n),e.y=o*Math.cos(s),Te.position.copy(Ye.target).add(e),Te.lookAt(Ye.target)}}delete zi.sceneTime,delete zi.streetPose,on.target.position.copy(Ye.target)}on.position.copy(on.target.position).add(we?new Jr(-15.5,22.5,-5.5):new Jr(-19,23,24)),zi.eye=Te.position.toArray().map(e=>e.toFixed(5)).join(","),Zn===2?(Fe.overrideMaterial=rf,ve.render(Fe,Te),Fe.overrideMaterial=of,ve.autoClear=!1,ve.render(Fe,Te),ve.autoClear=!0,Fe.overrideMaterial=null):we&&!Zn&&Dn?Dn.draw(Nn,zc()):ve.render(Fe,Te),!we&&!yi&&ze<0&&b_.forEach((e,n)=>{let s=e.clone().project(Te),r=Fc[n];r.style.visibility=Math.abs(s.x)>.954||Math.abs(s.y)>.94||s.z>1?"hidden":"",r.style.left=(s.x*.5+.5)*100+"%",r.style.top=(.5-s.y*.5)*100+"%"}),(li||we&&!Vi||_s)&&Fn()}function T_(){if(Qd)return;Qd=!0;let i=0,t=null,e=null,n=0,s=!1,r=!1,o=null,a=0,l=null,c=0,u=!1,f=!1,m=new Set,p=yh("full",512).then(d=>{xi&&(xi.rock.value=d,Ln&&(Ln.material.uniforms.density.value=d),Un&&(Un.mat.uniforms.noise.value=d),Fn())}).catch(()=>{});function g(d){let h=new Hn;h.setAttribute("position",new Je([0,0,0,.05,0,0,0,.05,0],3)),h.setAttribute("normal",new Je([0,0,1,0,0,1,0,0,1],3)),h.setAttribute("color",new Je([1,1,1,1,1,1,1,1,1],3)),d.hasSurf&&(h.setAttribute("aSurf",new Je([0,1,2],1)),h.setAttribute("aSway",new Je([0,0,0],1)));let v;if(d.skinned){h.setAttribute("skinIndex",new Ii([0,0,0,0,0,0,0,0,0,0,0,0],4)),h.setAttribute("skinWeight",new Je([1,0,0,0,1,0,0,0,1,0,0,0],4)),v=new Ds(h,d.mat);let x=Array.from({length:d.boneCount||1},()=>new ns);v.add(x[0]),v.updateMatrixWorld(!0),v.bind(new Ls(x))}else v=new Qe(h,d.mat);return v.frustumCulled=!1,v.castShadow=d.castShadow,v.receiveShadow=d.receiveShadow,{dummyMesh:v,dummyGeo:h}}function _(){if(!xi){let d=xh(256);xi=Jd(d,d,Yn.peopleRefs),xi.uStreet.value=we?1:0,Ln=vh(d),Ln.visible=we&&Zn!==2,Un=bh(Vr,d),Un.group.visible=we&&Zn===0,Dn=Kd(Vr,ve,Fe,Te),Fe.add(Ln,Un.group),requestAnimationFrame(_);return}if(i<Yn.buildQueue.length){Yn.buildQueue[i++](),requestAnimationFrame(_);return}if(!tf){tf=!0,$d(Yn.staging,xi,m);let d=new Map,h=new Map,v=[];Yn.staging.traverse(E=>{if(!E.isMesh)return;v.push(E);let T=E.userData.color||E.material,P=T.userData.kind||"",z=(T.customProgramCacheKey?T.customProgramCacheKey():T.type)+(E.isSkinnedMesh?":s":":r")+(E.receiveShadow?"1":"0"),w={mat:T,skinned:E.isSkinnedMesh,hasSurf:!!E.geometry?.attributes?.aSurf,castShadow:E.castShadow,receiveShadow:E.receiveShadow,boneCount:E.isSkinnedMesh?E.skeleton.bones.length:0};P!=="colosseum"&&!d.has(z)&&d.set(z,w),h.has(z)||h.set(z,w)}),t=Array.from(d.values()),e=Array.from(h.values()),o=[];let x=[],y=0;for(let E of v){if((E.userData.color||E.material)?.userData?.kind==="colosseum")continue;let T=E.geometry.index?E.geometry.index.count/3:E.geometry.attributes.position.count/3;x.length&&y+T>28e3&&(o.push(x),x=[],y=0),x.push(E),y+=T}x.length&&o.push(x),requestAnimationFrame(_);return}if(t&&n<t.length){if(s)return;s=!0;let d=t[n++],{dummyMesh:h,dummyGeo:v}=g(d);ve.setRenderTarget(we&&!Zn&&Dn?Dn.buffer:null);let x=()=>{v.dispose(),s=!1,requestAnimationFrame(_)};if(typeof ve.compileAsync=="function"){let y=ve.compileAsync(h,Te,Fe);ve.setRenderTarget(null),y.then(x,x)}else ve.compile(h,Te,Fe),ve.setRenderTarget(null),x();return}if(!r){r=!0;let d=t.find(h=>h.skinned);if(d){let h=new is({depthPacking:Nr,side:_n}),{dummyMesh:v,dummyGeo:x}=g({...d,mat:h}),y=()=>{x.dispose(),h.dispose(),requestAnimationFrame(_)};typeof ve.compileAsync=="function"?ve.compileAsync(v,Te,Fe).then(y,y):(ve.compile(v,Te,Fe),y());return}}if(o&&a<o.length){a===0&&(l=[],Yn.staging.traverse(T=>{T.isMesh&&(l.push([T,T.visible,T.frustumCulled]),T.visible=!1)}),Fe.add(Yn.staging));let d=o[a++],h=ke.figure.visible,v=ys.visible,x=Ln?.visible,y=Un?.group.visible;ke.figure.visible=!1,ys.visible=!1,Ln&&(Ln.visible=!1),Un&&(Un.group.visible=!1);for(let T of d)T.visible=!0,T.frustumCulled=!1;Yn.staging.updateMatrixWorld(!0);let E=ve.getContext();ve.shadowMap.needsUpdate=!1,ve.autoClear=!1,ve.setScissor(0,0,1,1),ve.setScissorTest(!0),E.colorMask(!1,!1,!1,!1),E.depthMask(!1),ve.setRenderTarget(null),ve.render(Fe,Te),E.colorMask(!0,!0,!0,!0),E.depthMask(!0),ve.setScissorTest(!1),ve.autoClear=!0;for(let T of d)T.visible=!1;if(ke.figure.visible=h,ys.visible=v,Ln&&(Ln.visible=x),Un&&(Un.group.visible=y),a===o.length){for(let[T,P,z]of l)T.visible=P,T.frustumCulled=z;Fe.remove(Yn.staging),l=null}Zn===2?(Fe.overrideMaterial=rf,ve.render(Fe,Te),Fe.overrideMaterial=of,ve.autoClear=!1,ve.render(Fe,Te),ve.autoClear=!0,Fe.overrideMaterial=null):we&&!Zn&&Dn?Dn.draw(Nn,zc()):ve.render(Fe,Te),requestAnimationFrame(_);return}if(!ke.fullReady){let d=Te.position.clone(),h=Ye.target.clone();Yn.commitFull();for(let v of[ke.crowd.root,ke.market.root])v.traverse(x=>{x.isMesh&&(x.castShadow=!we)});ke.pose(Hi),Ch(),we||(Te.position.copy(d),Ye.target.copy(h),Ye.update()),ve.shadowMap.needsUpdate=!0,zi.detail="full",Fn(),requestAnimationFrame(_);return}if(e&&c<e.length&&Dn){if(u)return;u=!0;let d=e[c++],{dummyMesh:h,dummyGeo:v}=g(d),x=Fe.fog;Fe.fog=sf,ve.setRenderTarget(Dn.buffer);let y=()=>{Fe.fog=x,ve.setRenderTarget(null),v.dispose(),u=!1,requestAnimationFrame(_)};if(typeof ve.compileAsync=="function"){let E=ve.compileAsync(h,Te,Fe);Fe.fog=x,ve.setRenderTarget(null),E.then(()=>{v.dispose(),u=!1,requestAnimationFrame(_)},y)}else ve.compile(h,Te,Fe),y();return}!f&&Dn&&(f=!0,ve.setRenderTarget(null),typeof ve.compileAsync=="function"?ve.compileAsync(Dn.post,Dn.screen).catch(()=>{}):ve.compile(Dn.post,Dn.screen))}requestAnimationFrame(_)}me("retry").onclick=()=>location.reload();async function A_(){me("meter").style.width="45%",Yn=Zd(Vr),ke=Yn.rig,Fe.add(ys,ke.figure,on,on.target,ir,ds),me("meter").style.width="92%",vi=!0,hf(),Qr(),await new Promise(i=>requestAnimationFrame(i)),Wi.style.opacity="1",me("loading").hidden=!0,zi.detail="lite",zi.ready="9",T_()}A_().catch(i=>{console.error(i),me("retry").hidden=!1,me("loading").firstElementChild.textContent="街巷未能载入"});
