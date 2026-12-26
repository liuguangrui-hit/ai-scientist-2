(()=>{var Xi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},qi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Ih=0,jl=1,Lh=2;var Fr=1,co=2,Xs=3,ti=0,pn=1,Ot=2,mi=0,Yi=1,qs=2,Kl=3,Ql=4,Dh=5;var ls=100,Nh=101,Fh=102,Uh=103,Oh=104,Bh=200,zh=201,kh=202,Hh=203,ec=204,tc=205,Vh=206,Gh=207,Wh=208,Xh=209,qh=210,Yh=211,$h=212,Zh=213,Jh=214,Pa=0,Ia=1,La=2,Ls=3,Da=4,Na=5,Fa=6,Ua=7,ho=0,jh=1,Kh=2,ni=0,nc=1,ic=2,sc=3,Ur=4,rc=5,ac=6,oc=7;var lc=300,$i=301,cs=302,uo=303,fo=304,Or=306,Oa=1e3,ui=1001,Ba=1002,ln=1003,Qh=1004;var Br=1005;var fn=1006,po=1007;var Zi=1008;var Cn=1009,cc=1010,hc=1011,Ys=1012,mo=1013,ii=1014,Hn=1015,si=1016,go=1017,_o=1018,$s=1020,uc=35902,dc=35899,fc=1021,pc=1022,Vn=1023,di=1026,Ji=1027,xo=1028,yo=1029,ji=1030,vo=1031;var Mo=1033,zr=33776,kr=33777,Hr=33778,Vr=33779,bo=35840,So=35841,wo=35842,Eo=35843,To=36196,Ao=37492,Ro=37496,Co=37488,Po=37489,Gr=37490,Io=37491,Lo=37808,Do=37809,No=37810,Fo=37811,Uo=37812,Oo=37813,Bo=37814,zo=37815,ko=37816,Ho=37817,Vo=37818,Go=37819,Wo=37820,Xo=37821,qo=36492,Yo=36494,$o=36495,Zo=36283,Jo=36284,Wr=36285,jo=36286;var dr=2300,za=2301,Ra=2302,Vl=2303,Gl=2400,Wl=2401,Xl=2402;var eu=3200;var Xr=0,tu=1,Pi="",En="srgb",fr="srgb-linear",pr="linear",Rt="srgb";var Ca=7680;var nu=519,iu=512,su=513,ru=514,Ko=515,au=516,ou=517,Qo=518,lu=519,cu=35044;var mc="300 es",Zn=2e3,Ds=2001;function xd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function yd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function mr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function hu(){let i=mr("canvas");return i.style.display="block",i}var eh={},Ns=null;function gc(...i){let e="THREE."+i.shift();Ns?Ns("log",e,...i):console.log(e,...i)}function uu(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ze(...i){i=uu(i);let e="THREE."+i.shift();if(Ns)Ns("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ke(...i){i=uu(i);let e="THREE."+i.shift();if(Ns)Ns("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function rs(...i){let e=i.join(" ");e in eh||(eh[e]=!0,Ze(...i))}function du(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var fu={[Pa]:Ia,[La]:Fa,[Da]:Ua,[Ls]:Na,[Ia]:Pa,[Fa]:La,[Ua]:Da,[Na]:Ls},Jn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],th=1234567,Ps=Math.PI/180,Fs=180/Math.PI;function Zs(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(xn[i&255]+xn[i>>8&255]+xn[i>>16&255]+xn[i>>24&255]+"-"+xn[e&255]+xn[e>>8&255]+"-"+xn[e>>16&15|64]+xn[e>>24&255]+"-"+xn[t&63|128]+xn[t>>8&255]+"-"+xn[t>>16&255]+xn[t>>24&255]+xn[n&255]+xn[n>>8&255]+xn[n>>16&255]+xn[n>>24&255]).toLowerCase()}function ut(i,e,t){return Math.max(e,Math.min(t,i))}function _c(i,e){return(i%e+e)%e}function vd(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Md(i,e,t){return i!==e?(t-i)/(e-i):0}function ur(i,e,t){return(1-t)*i+t*e}function bd(i,e,t,n){return ur(i,e,1-Math.exp(-t*n))}function Sd(i,e=1){return e-Math.abs(_c(i,e*2)-e)}function wd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Ed(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Td(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Ad(i,e){return i+Math.random()*(e-i)}function Rd(i){return i*(.5-Math.random())}function Cd(i){i!==void 0&&(th=i);let e=th+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Pd(i){return i*Ps}function Id(i){return i*Fs}function Ld(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Dd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Nd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Fd(i,e,t,n,s){let r=Math.cos,a=Math.sin,l=r(t/2),c=a(t/2),o=r((e+n)/2),d=a((e+n)/2),u=r((e-n)/2),h=a((e-n)/2),g=r((n-e)/2),f=a((n-e)/2);switch(s){case"XYX":i.set(l*d,c*u,c*h,l*o);break;case"YZY":i.set(c*h,l*d,c*u,l*o);break;case"ZXZ":i.set(c*u,c*h,l*d,l*o);break;case"XZX":i.set(l*d,c*f,c*g,l*o);break;case"YXY":i.set(c*g,l*d,c*f,l*o);break;case"ZYZ":i.set(c*f,c*g,l*d,l*o);break;default:Ze("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Cs(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:case Uint8ClampedArray:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function wn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var xc={DEG2RAD:Ps,RAD2DEG:Fs,generateUUID:Zs,clamp:ut,euclideanModulo:_c,mapLinear:vd,inverseLerp:Md,lerp:ur,damp:bd,pingpong:Sd,smoothstep:wd,smootherstep:Ed,randInt:Td,randFloat:Ad,randFloatSpread:Rd,seededRandom:Cd,degToRad:Pd,radToDeg:Id,isPowerOfTwo:Ld,ceilPowerOfTwo:Dd,floorPowerOfTwo:Nd,setQuaternionFromProperEuler:Fd,normalize:wn,denormalize:Cs},Ye=class i{static{i.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},kt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,l){let c=n[s+0],o=n[s+1],d=n[s+2],u=n[s+3],h=r[a+0],g=r[a+1],f=r[a+2],v=r[a+3];if(u!==v||c!==h||o!==g||d!==f){let m=c*h+o*g+d*f+u*v;m<0&&(h=-h,g=-g,f=-f,v=-v,m=-m);let p=1-l;if(m<.9995){let b=Math.acos(m),C=Math.sin(b);p=Math.sin(p*b)/C,l=Math.sin(l*b)/C,c=c*p+h*l,o=o*p+g*l,d=d*p+f*l,u=u*p+v*l}else{c=c*p+h*l,o=o*p+g*l,d=d*p+f*l,u=u*p+v*l;let b=1/Math.sqrt(c*c+o*o+d*d+u*u);c*=b,o*=b,d*=b,u*=b}}e[t]=c,e[t+1]=o,e[t+2]=d,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let l=n[s],c=n[s+1],o=n[s+2],d=n[s+3],u=r[a],h=r[a+1],g=r[a+2],f=r[a+3];return e[t]=l*f+d*u+c*g-o*h,e[t+1]=c*f+d*h+o*u-l*g,e[t+2]=o*f+d*g+l*h-c*u,e[t+3]=d*f-l*u-c*h-o*g,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,l=Math.cos,c=Math.sin,o=l(n/2),d=l(s/2),u=l(r/2),h=c(n/2),g=c(s/2),f=c(r/2);switch(a){case"XYZ":this._x=h*d*u+o*g*f,this._y=o*g*u-h*d*f,this._z=o*d*f+h*g*u,this._w=o*d*u-h*g*f;break;case"YXZ":this._x=h*d*u+o*g*f,this._y=o*g*u-h*d*f,this._z=o*d*f-h*g*u,this._w=o*d*u+h*g*f;break;case"ZXY":this._x=h*d*u-o*g*f,this._y=o*g*u+h*d*f,this._z=o*d*f+h*g*u,this._w=o*d*u-h*g*f;break;case"ZYX":this._x=h*d*u-o*g*f,this._y=o*g*u+h*d*f,this._z=o*d*f-h*g*u,this._w=o*d*u+h*g*f;break;case"YZX":this._x=h*d*u+o*g*f,this._y=o*g*u+h*d*f,this._z=o*d*f-h*g*u,this._w=o*d*u-h*g*f;break;case"XZY":this._x=h*d*u-o*g*f,this._y=o*g*u-h*d*f,this._z=o*d*f+h*g*u,this._w=o*d*u+h*g*f;break;default:Ze("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],l=t[5],c=t[9],o=t[2],d=t[6],u=t[10],h=n+l+u;if(h>0){let g=.5/Math.sqrt(h+1);this._w=.25/g,this._x=(d-c)*g,this._y=(r-o)*g,this._z=(a-s)*g}else if(n>l&&n>u){let g=2*Math.sqrt(1+n-l-u);this._w=(d-c)/g,this._x=.25*g,this._y=(s+a)/g,this._z=(r+o)/g}else if(l>u){let g=2*Math.sqrt(1+l-n-u);this._w=(r-o)/g,this._x=(s+a)/g,this._y=.25*g,this._z=(c+d)/g}else{let g=2*Math.sqrt(1+u-n-l);this._w=(a-s)/g,this._x=(r+o)/g,this._y=(c+d)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ut(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,l=t._x,c=t._y,o=t._z,d=t._w;return this._x=n*d+a*l+s*o-r*c,this._y=s*d+a*c+r*l-n*o,this._z=r*d+a*o+n*c-s*l,this._w=a*d-n*l-s*c-r*o,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,l=this.dot(e);l<0&&(n=-n,s=-s,r=-r,a=-a,l=-l);let c=1-t;if(l<.9995){let o=Math.acos(l),d=Math.sin(o);c=Math.sin(c*o)/d,t=Math.sin(t*o)/d,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class i{static{i.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(nh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(nh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,l=e.z,c=e.w,o=2*(a*s-l*n),d=2*(l*t-r*s),u=2*(r*n-a*t);return this.x=t+c*o+a*u-l*d,this.y=n+c*d+l*o-r*u,this.z=s+c*u+r*d-a*o,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,l=t.y,c=t.z;return this.x=s*c-r*l,this.y=r*a-n*c,this.z=n*l-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return xl.copy(this).projectOnVector(e),this.sub(xl)}reflect(e){return this.sub(xl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},xl=new D,nh=new kt,Qe=class i{static{i.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,l,c,o){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,l,c,o)}set(e,t,n,s,r,a,l,c,o){let d=this.elements;return d[0]=e,d[1]=s,d[2]=l,d[3]=t,d[4]=r,d[5]=c,d[6]=n,d[7]=a,d[8]=o,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],l=n[3],c=n[6],o=n[1],d=n[4],u=n[7],h=n[2],g=n[5],f=n[8],v=s[0],m=s[3],p=s[6],b=s[1],C=s[4],M=s[7],E=s[2],S=s[5],P=s[8];return r[0]=a*v+l*b+c*E,r[3]=a*m+l*C+c*S,r[6]=a*p+l*M+c*P,r[1]=o*v+d*b+u*E,r[4]=o*m+d*C+u*S,r[7]=o*p+d*M+u*P,r[2]=h*v+g*b+f*E,r[5]=h*m+g*C+f*S,r[8]=h*p+g*M+f*P,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],l=e[5],c=e[6],o=e[7],d=e[8];return t*a*d-t*l*o-n*r*d+n*l*c+s*r*o-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],l=e[5],c=e[6],o=e[7],d=e[8],u=d*a-l*o,h=l*c-d*r,g=o*r-a*c,f=t*u+n*h+s*g;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/f;return e[0]=u*v,e[1]=(s*o-d*n)*v,e[2]=(l*n-s*a)*v,e[3]=h*v,e[4]=(d*t-s*c)*v,e[5]=(s*r-l*t)*v,e[6]=g*v,e[7]=(n*c-o*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,l){let c=Math.cos(r),o=Math.sin(r);return this.set(n*c,n*o,-n*(c*a+o*l)+a+e,-s*o,s*c,-s*(-o*a+c*l)+l+t,0,0,1),this}scale(e,t){return rs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(yl.makeScale(e,t)),this}rotate(e){return rs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(yl.makeRotation(-e)),this}translate(e,t){return rs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(yl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},yl=new Qe,ih=new Qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),sh=new Qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ud(){let i={enabled:!0,workingColorSpace:fr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Rt&&(s.r=Ei(s.r),s.g=Ei(s.g),s.b=Ei(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Rt&&(s.r=Is(s.r),s.g=Is(s.g),s.b=Is(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Pi?pr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return rs("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return rs("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[fr]:{primaries:e,whitePoint:n,transfer:pr,toXYZ:ih,fromXYZ:sh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:En},outputColorSpaceConfig:{drawingBufferColorSpace:En}},[En]:{primaries:e,whitePoint:n,transfer:Rt,toXYZ:ih,fromXYZ:sh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:En}}}),i}var yt=Ud();function Ei(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Is(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ms,ka=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ms===void 0&&(ms=mr("canvas")),ms.width=e.width,ms.height=e.height;let s=ms.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ms}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=mr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ei(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ei(t[n]/255)*255):t[n]=Ei(t[n]);return{data:t,width:e.width,height:e.height}}else return Ze("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Od=0,Us=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Od++}),this.uuid=Zs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,l=s.length;a<l;a++)s[a].isDataTexture?r.push(vl(s[a].image)):r.push(vl(s[a]))}else r=vl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function vl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ka.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ze("Texture: Unable to serialize Texture."),{})}var Bd=0,Ml=new D,An=class i extends Jn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ui,s=ui,r=fn,a=Zi,l=Vn,c=Cn,o=i.DEFAULT_ANISOTROPY,d=Pi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Bd++}),this.uuid=Zs(),this.name="",this.source=new Us(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=o,this.format=l,this.internalFormat=null,this.type=c,this.offset=new Ye(0,0),this.repeat=new Ye(1,1),this.center=new Ye(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Ml).x}get height(){return this.source.getSize(Ml).y}get depth(){return this.source.getSize(Ml).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ze(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ze(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==lc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Oa:e.x=e.x-Math.floor(e.x);break;case ui:e.x=e.x<0?0:1;break;case Ba:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Oa:e.y=e.y-Math.floor(e.y);break;case ui:e.y=e.y<0?0:1;break;case Ba:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};An.DEFAULT_IMAGE=null;An.DEFAULT_MAPPING=lc;An.DEFAULT_ANISOTROPY=1;var Ht=class i{static{i.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,o=c[0],d=c[4],u=c[8],h=c[1],g=c[5],f=c[9],v=c[2],m=c[6],p=c[10];if(Math.abs(d-h)<.01&&Math.abs(u-v)<.01&&Math.abs(f-m)<.01){if(Math.abs(d+h)<.1&&Math.abs(u+v)<.1&&Math.abs(f+m)<.1&&Math.abs(o+g+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let C=(o+1)/2,M=(g+1)/2,E=(p+1)/2,S=(d+h)/4,P=(u+v)/4,x=(f+m)/4;return C>M&&C>E?C<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(C),s=S/n,r=P/n):M>E?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=S/s,r=x/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=P/r,s=x/r),this.set(n,s,r,t),this}let b=Math.sqrt((m-f)*(m-f)+(u-v)*(u-v)+(h-d)*(h-d));return Math.abs(b)<.001&&(b=1),this.x=(m-f)/b,this.y=(u-v)/b,this.z=(h-d)/b,this.w=Math.acos((o+g+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this.w=ut(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this.w=ut(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ha=class extends Jn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:fn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ht(0,0,e,t),this.scissorTest=!1,this.viewport=new Ht(0,0,e,t),this.textures=[];let s={width:e,height:t,depth:n.depth},r=new An(s),a=n.count;for(let l=0;l<a;l++)this.textures[l]=r.clone(),this.textures[l].isRenderTargetTexture=!0,this.textures[l].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:fn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Us(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Rn=class extends Ha{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},gr=class extends An{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=ln,this.minFilter=ln,this.wrapR=ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Va=class extends An{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=ln,this.minFilter=ln,this.wrapR=ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var wt=class i{static{i.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,l,c,o,d,u,h,g,f,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,l,c,o,d,u,h,g,f,v,m)}set(e,t,n,s,r,a,l,c,o,d,u,h,g,f,v,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=l,p[13]=c,p[2]=o,p[6]=d,p[10]=u,p[14]=h,p[3]=g,p[7]=f,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/gs.setFromMatrixColumn(e,0).length(),r=1/gs.setFromMatrixColumn(e,1).length(),a=1/gs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),l=Math.sin(n),c=Math.cos(s),o=Math.sin(s),d=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let h=a*d,g=a*u,f=l*d,v=l*u;t[0]=c*d,t[4]=-c*u,t[8]=o,t[1]=g+f*o,t[5]=h-v*o,t[9]=-l*c,t[2]=v-h*o,t[6]=f+g*o,t[10]=a*c}else if(e.order==="YXZ"){let h=c*d,g=c*u,f=o*d,v=o*u;t[0]=h+v*l,t[4]=f*l-g,t[8]=a*o,t[1]=a*u,t[5]=a*d,t[9]=-l,t[2]=g*l-f,t[6]=v+h*l,t[10]=a*c}else if(e.order==="ZXY"){let h=c*d,g=c*u,f=o*d,v=o*u;t[0]=h-v*l,t[4]=-a*u,t[8]=f+g*l,t[1]=g+f*l,t[5]=a*d,t[9]=v-h*l,t[2]=-a*o,t[6]=l,t[10]=a*c}else if(e.order==="ZYX"){let h=a*d,g=a*u,f=l*d,v=l*u;t[0]=c*d,t[4]=f*o-g,t[8]=h*o+v,t[1]=c*u,t[5]=v*o+h,t[9]=g*o-f,t[2]=-o,t[6]=l*c,t[10]=a*c}else if(e.order==="YZX"){let h=a*c,g=a*o,f=l*c,v=l*o;t[0]=c*d,t[4]=v-h*u,t[8]=f*u+g,t[1]=u,t[5]=a*d,t[9]=-l*d,t[2]=-o*d,t[6]=g*u+f,t[10]=h-v*u}else if(e.order==="XZY"){let h=a*c,g=a*o,f=l*c,v=l*o;t[0]=c*d,t[4]=-u,t[8]=o*d,t[1]=h*u+v,t[5]=a*d,t[9]=g*u-f,t[2]=f*u-g,t[6]=l*d,t[10]=v*u+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(zd,e,kd)}lookAt(e,t,n){let s=this.elements;return In.subVectors(e,t),In.lengthSq()===0&&(In.z=1),In.normalize(),Ni.crossVectors(n,In),Ni.lengthSq()===0&&(Math.abs(n.z)===1?In.x+=1e-4:In.z+=1e-4,In.normalize(),Ni.crossVectors(n,In)),Ni.normalize(),na.crossVectors(In,Ni),s[0]=Ni.x,s[4]=na.x,s[8]=In.x,s[1]=Ni.y,s[5]=na.y,s[9]=In.y,s[2]=Ni.z,s[6]=na.z,s[10]=In.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],l=n[4],c=n[8],o=n[12],d=n[1],u=n[5],h=n[9],g=n[13],f=n[2],v=n[6],m=n[10],p=n[14],b=n[3],C=n[7],M=n[11],E=n[15],S=s[0],P=s[4],x=s[8],w=s[12],I=s[1],U=s[5],k=s[9],q=s[13],N=s[2],X=s[6],K=s[10],Z=s[14],he=s[3],Q=s[7],re=s[11],ce=s[15];return r[0]=a*S+l*I+c*N+o*he,r[4]=a*P+l*U+c*X+o*Q,r[8]=a*x+l*k+c*K+o*re,r[12]=a*w+l*q+c*Z+o*ce,r[1]=d*S+u*I+h*N+g*he,r[5]=d*P+u*U+h*X+g*Q,r[9]=d*x+u*k+h*K+g*re,r[13]=d*w+u*q+h*Z+g*ce,r[2]=f*S+v*I+m*N+p*he,r[6]=f*P+v*U+m*X+p*Q,r[10]=f*x+v*k+m*K+p*re,r[14]=f*w+v*q+m*Z+p*ce,r[3]=b*S+C*I+M*N+E*he,r[7]=b*P+C*U+M*X+E*Q,r[11]=b*x+C*k+M*K+E*re,r[15]=b*w+C*q+M*Z+E*ce,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],l=e[5],c=e[9],o=e[13],d=e[2],u=e[6],h=e[10],g=e[14],f=e[3],v=e[7],m=e[11],p=e[15],b=c*g-o*h,C=l*g-o*u,M=l*h-c*u,E=a*g-o*d,S=a*h-c*d,P=a*u-l*d;return t*(v*b-m*C+p*M)-n*(f*b-m*E+p*S)+s*(f*C-v*E+p*P)-r*(f*M-v*S+m*P)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],l=e[9],c=e[2],o=e[6],d=e[10];return t*(a*d-l*o)-n*(r*d-l*c)+s*(r*o-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],l=e[5],c=e[6],o=e[7],d=e[8],u=e[9],h=e[10],g=e[11],f=e[12],v=e[13],m=e[14],p=e[15],b=t*l-n*a,C=t*c-s*a,M=t*o-r*a,E=n*c-s*l,S=n*o-r*l,P=s*o-r*c,x=d*v-u*f,w=d*m-h*f,I=d*p-g*f,U=u*m-h*v,k=u*p-g*v,q=h*p-g*m,N=b*q-C*k+M*U+E*I-S*w+P*x;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let X=1/N;return e[0]=(l*q-c*k+o*U)*X,e[1]=(s*k-n*q-r*U)*X,e[2]=(v*P-m*S+p*E)*X,e[3]=(h*S-u*P-g*E)*X,e[4]=(c*I-a*q-o*w)*X,e[5]=(t*q-s*I+r*w)*X,e[6]=(m*M-f*P-p*C)*X,e[7]=(d*P-h*M+g*C)*X,e[8]=(a*k-l*I+o*x)*X,e[9]=(n*I-t*k-r*x)*X,e[10]=(f*S-v*M+p*b)*X,e[11]=(u*M-d*S-g*b)*X,e[12]=(l*w-a*U-c*x)*X,e[13]=(t*U-n*w+s*x)*X,e[14]=(v*C-f*E-m*b)*X,e[15]=(d*E-u*C+h*b)*X,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,l=e.y,c=e.z,o=r*a,d=r*l;return this.set(o*a+n,o*l-s*c,o*c+s*l,0,o*l+s*c,d*l+n,d*c-s*a,0,o*c-s*l,d*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,l=t._z,c=t._w,o=r+r,d=a+a,u=l+l,h=r*o,g=r*d,f=r*u,v=a*d,m=a*u,p=l*u,b=c*o,C=c*d,M=c*u,E=n.x,S=n.y,P=n.z;return s[0]=(1-(v+p))*E,s[1]=(g+M)*E,s[2]=(f-C)*E,s[3]=0,s[4]=(g-M)*S,s[5]=(1-(h+p))*S,s[6]=(m+b)*S,s[7]=0,s[8]=(f+C)*P,s[9]=(m-b)*P,s[10]=(1-(h+v))*P,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=gs.set(s[0],s[1],s[2]).length(),l=gs.set(s[4],s[5],s[6]).length(),c=gs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),qn.copy(this);let o=1/a,d=1/l,u=1/c;return qn.elements[0]*=o,qn.elements[1]*=o,qn.elements[2]*=o,qn.elements[4]*=d,qn.elements[5]*=d,qn.elements[6]*=d,qn.elements[8]*=u,qn.elements[9]*=u,qn.elements[10]*=u,t.setFromRotationMatrix(qn),n.x=a,n.y=l,n.z=c,this}makePerspective(e,t,n,s,r,a,l=Zn,c=!1){let o=this.elements,d=2*r/(t-e),u=2*r/(n-s),h=(t+e)/(t-e),g=(n+s)/(n-s),f,v;if(c)f=r/(a-r),v=a*r/(a-r);else if(l===Zn)f=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(l===Ds)f=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return o[0]=d,o[4]=0,o[8]=h,o[12]=0,o[1]=0,o[5]=u,o[9]=g,o[13]=0,o[2]=0,o[6]=0,o[10]=f,o[14]=v,o[3]=0,o[7]=0,o[11]=-1,o[15]=0,this}makeOrthographic(e,t,n,s,r,a,l=Zn,c=!1){let o=this.elements,d=2/(t-e),u=2/(n-s),h=-(t+e)/(t-e),g=-(n+s)/(n-s),f,v;if(c)f=1/(a-r),v=a/(a-r);else if(l===Zn)f=-2/(a-r),v=-(a+r)/(a-r);else if(l===Ds)f=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return o[0]=d,o[4]=0,o[8]=0,o[12]=h,o[1]=0,o[5]=u,o[9]=0,o[13]=g,o[2]=0,o[6]=0,o[10]=f,o[14]=v,o[3]=0,o[7]=0,o[11]=0,o[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},gs=new D,qn=new wt,zd=new D(0,0,0),kd=new D(1,1,1),Ni=new D,na=new D,In=new D,rh=new wt,ah=new kt,kn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],l=s[8],c=s[1],o=s[5],d=s[9],u=s[2],h=s[6],g=s[10];switch(t){case"XYZ":this._y=Math.asin(ut(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,g),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,o),this._z=0);break;case"YXZ":this._x=Math.asin(-ut(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(l,g),this._z=Math.atan2(c,o)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ut(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,g),this._z=Math.atan2(-a,o)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ut(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,g),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,o));break;case"YZX":this._z=Math.asin(ut(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,o),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(l,g));break;case"XZY":this._z=Math.asin(-ut(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,o),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-d,g),this._y=0);break;default:Ze("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return rh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(rh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ah.setFromEuler(this),this.setFromQuaternion(ah,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};kn.DEFAULT_ORDER="XYZ";var Os=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Hd=0,oh=new D,_s=new kt,yi=new wt,ia=new D,sr=new D,Vd=new D,Gd=new kt,lh=new D(1,0,0),ch=new D(0,1,0),hh=new D(0,0,1),uh={type:"added"},Wd={type:"removed"},xs={type:"childadded",child:null},bl={type:"childremoved",child:null},Kt=class i extends Jn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Hd++}),this.uuid=Zs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new D,t=new kn,n=new kt,s=new D(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new wt},normalMatrix:{value:new Qe}}),this.matrix=new wt,this.matrixWorld=new wt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Os,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return _s.setFromAxisAngle(e,t),this.quaternion.multiply(_s),this}rotateOnWorldAxis(e,t){return _s.setFromAxisAngle(e,t),this.quaternion.premultiply(_s),this}rotateX(e){return this.rotateOnAxis(lh,e)}rotateY(e){return this.rotateOnAxis(ch,e)}rotateZ(e){return this.rotateOnAxis(hh,e)}translateOnAxis(e,t){return oh.copy(e).applyQuaternion(this.quaternion),this.position.add(oh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(lh,e)}translateY(e){return this.translateOnAxis(ch,e)}translateZ(e){return this.translateOnAxis(hh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(yi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ia.copy(e):ia.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),sr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?yi.lookAt(sr,ia,this.up):yi.lookAt(ia,sr,this.up),this.quaternion.setFromRotationMatrix(yi),s&&(yi.extractRotation(s.matrixWorld),_s.setFromRotationMatrix(yi),this.quaternion.premultiply(_s.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ke("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(uh),xs.child=e,this.dispatchEvent(xs),xs.child=null):Ke("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Wd),bl.child=e,this.dispatchEvent(bl),bl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),yi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),yi.multiply(e.parent.matrixWorld)),e.applyMatrix4(yi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(uh),xs.child=e,this.dispatchEvent(xs),xs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sr,e,Vd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sr,Gd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,c){return l[c.uuid]===void 0&&(l[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let c=l.shapes;if(Array.isArray(c))for(let o=0,d=c.length;o<d;o++){let u=c[o];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let c=0,o=this.material.length;c<o;c++)l.push(r(e.materials,this.material[c]));s.material=l}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let c=this.animations[l];s.animations.push(r(e.animations,c))}}if(t){let l=a(e.geometries),c=a(e.materials),o=a(e.textures),d=a(e.images),u=a(e.shapes),h=a(e.skeletons),g=a(e.animations),f=a(e.nodes);l.length>0&&(n.geometries=l),c.length>0&&(n.materials=c),o.length>0&&(n.textures=o),d.length>0&&(n.images=d),u.length>0&&(n.shapes=u),h.length>0&&(n.skeletons=h),g.length>0&&(n.animations=g),f.length>0&&(n.nodes=f)}return n.object=s,n;function a(l){let c=[];for(let o in l){let d=l[o];delete d.metadata,c.push(d)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Kt.DEFAULT_UP=new D(0,1,0);Kt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Lt=class extends Kt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Xd={type:"move"},Bs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Lt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Lt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Lt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,l=this._targetRay,c=this._grip,o=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(o&&e.hand){a=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,n),p=this._getHandJoint(o,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let d=o.joints["index-finger-tip"],u=o.joints["thumb-tip"],h=d.position.distanceTo(u.position),g=.02,f=.005;o.inputState.pinching&&h>g+f?(o.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!o.inputState.pinching&&h<=g-f&&(o.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));l!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(Xd)))}return l!==null&&(l.visible=s!==null),c!==null&&(c.visible=r!==null),o!==null&&(o.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Lt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},pu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fi={h:0,s:0,l:0},sa={h:0,s:0,l:0};function Sl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var qe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=En){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,yt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=yt.workingColorSpace){return this.r=e,this.g=t,this.b=n,yt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=yt.workingColorSpace){if(e=_c(e,1),t=ut(t,0,1),n=ut(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Sl(a,r,e+1/3),this.g=Sl(a,r,e),this.b=Sl(a,r,e-1/3)}return yt.colorSpaceToWorking(this,s),this}setStyle(e,t=En){function n(r){r!==void 0&&parseFloat(r)<1&&Ze("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],l=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ze("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ze("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=En){let n=pu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ze("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ei(e.r),this.g=Ei(e.g),this.b=Ei(e.b),this}copyLinearToSRGB(e){return this.r=Is(e.r),this.g=Is(e.g),this.b=Is(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=En){return yt.workingToColorSpace(yn.copy(this),e),Math.round(ut(yn.r*255,0,255))*65536+Math.round(ut(yn.g*255,0,255))*256+Math.round(ut(yn.b*255,0,255))}getHexString(e=En){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=yt.workingColorSpace){yt.workingToColorSpace(yn.copy(this),t);let n=yn.r,s=yn.g,r=yn.b,a=Math.max(n,s,r),l=Math.min(n,s,r),c,o,d=(l+a)/2;if(l===a)c=0,o=0;else{let u=a-l;switch(o=d<=.5?u/(a+l):u/(2-a-l),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=o,e.l=d,e}getRGB(e,t=yt.workingColorSpace){return yt.workingToColorSpace(yn.copy(this),t),e.r=yn.r,e.g=yn.g,e.b=yn.b,e}getStyle(e=En){yt.workingToColorSpace(yn.copy(this),e);let t=yn.r,n=yn.g,s=yn.b;return e!==En?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Fi),this.setHSL(Fi.h+e,Fi.s+t,Fi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Fi),e.getHSL(sa);let n=ur(Fi.h,sa.h,t),s=ur(Fi.s,sa.s,t),r=ur(Fi.l,sa.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},yn=new qe;qe.NAMES=pu;var as=class extends Kt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new kn,this.environmentIntensity=1,this.environmentRotation=new kn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Yn=new D,vi=new D,wl=new D,Mi=new D,ys=new D,vs=new D,dh=new D,El=new D,Tl=new D,Al=new D,Rl=new Ht,Cl=new Ht,Pl=new Ht,wi=class i{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Yn.subVectors(e,t),s.cross(Yn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Yn.subVectors(s,t),vi.subVectors(n,t),wl.subVectors(e,t);let a=Yn.dot(Yn),l=Yn.dot(vi),c=Yn.dot(wl),o=vi.dot(vi),d=vi.dot(wl),u=a*o-l*l;if(u===0)return r.set(0,0,0),null;let h=1/u,g=(o*c-l*d)*h,f=(a*d-l*c)*h;return r.set(1-g-f,f,g)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Mi)===null?!1:Mi.x>=0&&Mi.y>=0&&Mi.x+Mi.y<=1}static getInterpolation(e,t,n,s,r,a,l,c){return this.getBarycoord(e,t,n,s,Mi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Mi.x),c.addScaledVector(a,Mi.y),c.addScaledVector(l,Mi.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return Rl.setScalar(0),Cl.setScalar(0),Pl.setScalar(0),Rl.fromBufferAttribute(e,t),Cl.fromBufferAttribute(e,n),Pl.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Rl,r.x),a.addScaledVector(Cl,r.y),a.addScaledVector(Pl,r.z),a}static isFrontFacing(e,t,n,s){return Yn.subVectors(n,t),vi.subVectors(e,t),Yn.cross(vi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Yn.subVectors(this.c,this.b),vi.subVectors(this.a,this.b),Yn.cross(vi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,l;ys.subVectors(s,n),vs.subVectors(r,n),El.subVectors(e,n);let c=ys.dot(El),o=vs.dot(El);if(c<=0&&o<=0)return t.copy(n);Tl.subVectors(e,s);let d=ys.dot(Tl),u=vs.dot(Tl);if(d>=0&&u<=d)return t.copy(s);let h=c*u-d*o;if(h<=0&&c>=0&&d<=0)return a=c/(c-d),t.copy(n).addScaledVector(ys,a);Al.subVectors(e,r);let g=ys.dot(Al),f=vs.dot(Al);if(f>=0&&g<=f)return t.copy(r);let v=g*o-c*f;if(v<=0&&o>=0&&f<=0)return l=o/(o-f),t.copy(n).addScaledVector(vs,l);let m=d*f-g*u;if(m<=0&&u-d>=0&&g-f>=0)return dh.subVectors(r,s),l=(u-d)/(u-d+(g-f)),t.copy(s).addScaledVector(dh,l);let p=1/(m+v+h);return a=v*p,l=h*p,t.copy(n).addScaledVector(ys,a).addScaledVector(vs,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Dn=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint($n.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint($n.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=$n.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,l=r.count;a<l;a++)e.isMesh===!0?e.getVertexPosition(a,$n):$n.fromBufferAttribute(r,a),$n.applyMatrix4(e.matrixWorld),this.expandByPoint($n);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ra.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ra.copy(n.boundingBox)),ra.applyMatrix4(e.matrixWorld),this.union(ra)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,$n),$n.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(rr),aa.subVectors(this.max,rr),Ms.subVectors(e.a,rr),bs.subVectors(e.b,rr),Ss.subVectors(e.c,rr),Ui.subVectors(bs,Ms),Oi.subVectors(Ss,bs),ts.subVectors(Ms,Ss);let t=[0,-Ui.z,Ui.y,0,-Oi.z,Oi.y,0,-ts.z,ts.y,Ui.z,0,-Ui.x,Oi.z,0,-Oi.x,ts.z,0,-ts.x,-Ui.y,Ui.x,0,-Oi.y,Oi.x,0,-ts.y,ts.x,0];return!Il(t,Ms,bs,Ss,aa)||(t=[1,0,0,0,1,0,0,0,1],!Il(t,Ms,bs,Ss,aa))?!1:(oa.crossVectors(Ui,Oi),t=[oa.x,oa.y,oa.z],Il(t,Ms,bs,Ss,aa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,$n).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize($n).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(bi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),bi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),bi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),bi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),bi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),bi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),bi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),bi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(bi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},bi=[new D,new D,new D,new D,new D,new D,new D,new D],$n=new D,ra=new Dn,Ms=new D,bs=new D,Ss=new D,Ui=new D,Oi=new D,ts=new D,rr=new D,aa=new D,oa=new D,ns=new D;function Il(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ns.fromArray(i,r);let l=s.x*Math.abs(ns.x)+s.y*Math.abs(ns.y)+s.z*Math.abs(ns.z),c=e.dot(ns),o=t.dot(ns),d=n.dot(ns);if(Math.max(-Math.max(c,o,d),Math.min(c,o,d))>l)return!1}return!0}var jt=new D,la=new Ye,qd=0,Ct=class extends Jn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:qd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=cu,this.updateRanges=[],this.gpuType=Hn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)la.fromBufferAttribute(this,t),la.applyMatrix3(e),this.setXY(t,la.x,la.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix3(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix4(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.applyNormalMatrix(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.transformDirection(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Cs(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=wn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Cs(t,this.array)),t}setX(e,t){return this.normalized&&(t=wn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Cs(t,this.array)),t}setY(e,t){return this.normalized&&(t=wn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Cs(t,this.array)),t}setZ(e,t){return this.normalized&&(t=wn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Cs(t,this.array)),t}setW(e,t){return this.normalized&&(t=wn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=wn(t,this.array),n=wn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=wn(t,this.array),n=wn(n,this.array),s=wn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=wn(t,this.array),n=wn(n,this.array),s=wn(s,this.array),r=wn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}};var _r=class extends Ct{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var xr=class extends Ct{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var At=class extends Ct{constructor(e,t,n){super(new Float32Array(e),t,n)}},Yd=new Dn,ar=new D,Ll=new D,jn=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Yd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ar.subVectors(e,this.center);let t=ar.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ar,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ll.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ar.copy(e.center).add(Ll)),this.expandByPoint(ar.copy(e.center).sub(Ll))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},$d=0,zn=new wt,Dl=new Kt,ws=new D,Ln=new Dn,or=new Dn,on=new D,Mt=class i extends Jn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$d++}),this.uuid=Zs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(xd(e)?xr:_r)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Qe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return zn.makeRotationFromQuaternion(e),this.applyMatrix4(zn),this}rotateX(e){return zn.makeRotationX(e),this.applyMatrix4(zn),this}rotateY(e){return zn.makeRotationY(e),this.applyMatrix4(zn),this}rotateZ(e){return zn.makeRotationZ(e),this.applyMatrix4(zn),this}translate(e,t,n){return zn.makeTranslation(e,t,n),this.applyMatrix4(zn),this}scale(e,t,n){return zn.makeScale(e,t,n),this.applyMatrix4(zn),this}lookAt(e){return Dl.lookAt(e),Dl.updateMatrix(),this.applyMatrix4(Dl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ws).negate(),this.translate(ws.x,ws.y,ws.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new At(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ze("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Dn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ke("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Ln.setFromBufferAttribute(r),this.morphTargetsRelative?(on.addVectors(this.boundingBox.min,Ln.min),this.boundingBox.expandByPoint(on),on.addVectors(this.boundingBox.max,Ln.max),this.boundingBox.expandByPoint(on)):(this.boundingBox.expandByPoint(Ln.min),this.boundingBox.expandByPoint(Ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ke('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new jn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ke("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let n=this.boundingSphere.center;if(Ln.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let l=t[r];or.setFromBufferAttribute(l),this.morphTargetsRelative?(on.addVectors(Ln.min,or.min),Ln.expandByPoint(on),on.addVectors(Ln.max,or.max),Ln.expandByPoint(on)):(Ln.expandByPoint(or.min),Ln.expandByPoint(or.max))}Ln.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)on.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(on));if(t)for(let r=0,a=t.length;r<a;r++){let l=t[r],c=this.morphTargetsRelative;for(let o=0,d=l.count;o<d;o++)on.fromBufferAttribute(l,o),c&&(ws.fromBufferAttribute(e,o),on.add(ws)),s=Math.max(s,n.distanceToSquared(on))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ke('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ke("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ct(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let l=[],c=[];for(let x=0;x<n.count;x++)l[x]=new D,c[x]=new D;let o=new D,d=new D,u=new D,h=new Ye,g=new Ye,f=new Ye,v=new D,m=new D;function p(x,w,I){o.fromBufferAttribute(n,x),d.fromBufferAttribute(n,w),u.fromBufferAttribute(n,I),h.fromBufferAttribute(r,x),g.fromBufferAttribute(r,w),f.fromBufferAttribute(r,I),d.sub(o),u.sub(o),g.sub(h),f.sub(h);let U=1/(g.x*f.y-f.x*g.y);isFinite(U)&&(v.copy(d).multiplyScalar(f.y).addScaledVector(u,-g.y).multiplyScalar(U),m.copy(u).multiplyScalar(g.x).addScaledVector(d,-f.x).multiplyScalar(U),l[x].add(v),l[w].add(v),l[I].add(v),c[x].add(m),c[w].add(m),c[I].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let x=0,w=b.length;x<w;++x){let I=b[x],U=I.start,k=I.count;for(let q=U,N=U+k;q<N;q+=3)p(e.getX(q+0),e.getX(q+1),e.getX(q+2))}let C=new D,M=new D,E=new D,S=new D;function P(x){E.fromBufferAttribute(s,x),S.copy(E);let w=l[x];C.copy(w),C.sub(E.multiplyScalar(E.dot(w))).normalize(),M.crossVectors(S,w);let U=M.dot(c[x])<0?-1:1;a.setXYZW(x,C.x,C.y,C.z,U)}for(let x=0,w=b.length;x<w;++x){let I=b[x],U=I.start,k=I.count;for(let q=U,N=U+k;q<N;q+=3)P(e.getX(q+0)),P(e.getX(q+1)),P(e.getX(q+2))}this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Ct(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,g=n.count;h<g;h++)n.setXYZ(h,0,0,0);let s=new D,r=new D,a=new D,l=new D,c=new D,o=new D,d=new D,u=new D;if(e)for(let h=0,g=e.count;h<g;h+=3){let f=e.getX(h+0),v=e.getX(h+1),m=e.getX(h+2);s.fromBufferAttribute(t,f),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,m),d.subVectors(a,r),u.subVectors(s,r),d.cross(u),l.fromBufferAttribute(n,f),c.fromBufferAttribute(n,v),o.fromBufferAttribute(n,m),l.add(d),c.add(d),o.add(d),n.setXYZ(f,l.x,l.y,l.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(m,o.x,o.y,o.z)}else for(let h=0,g=t.count;h<g;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),d.subVectors(a,r),u.subVectors(s,r),d.cross(u),n.setXYZ(h+0,d.x,d.y,d.z),n.setXYZ(h+1,d.x,d.y,d.z),n.setXYZ(h+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)on.fromBufferAttribute(e,t),on.normalize(),e.setXYZ(t,on.x,on.y,on.z)}toNonIndexed(){function e(l,c){let o=l.array,d=l.itemSize,u=l.normalized,h=new o.constructor(c.length*d),g=0,f=0;for(let v=0,m=c.length;v<m;v++){l.isInterleavedBufferAttribute?g=c[v]*l.data.stride+l.offset:g=c[v]*d;for(let p=0;p<d;p++)h[f++]=o[g++]}return new Ct(h,d,u)}if(this.index===null)return Ze("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let l in s){let c=s[l],o=e(c,n);t.setAttribute(l,o)}let r=this.morphAttributes;for(let l in r){let c=[],o=r[l];for(let d=0,u=o.length;d<u;d++){let h=o[d],g=e(h,n);c.push(g)}t.morphAttributes[l]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,c=a.length;l<c;l++){let o=a[l];t.addGroup(o.start,o.count,o.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let o in c)c[o]!==void 0&&(e[o]=c[o]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let o=n[c];e.data.attributes[c]=o.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let o=this.morphAttributes[c],d=[];for(let u=0,h=o.length;u<h;u++){let g=o[u];d.push(g.toJSON(e.data))}d.length>0&&(s[c]=d,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let o in s){let d=s[o];this.setAttribute(o,d.clone(t))}let r=e.morphAttributes;for(let o in r){let d=[],u=r[o];for(let h=0,g=u.length;h<g;h++)d.push(u[h].clone(t));this.morphAttributes[o]=d}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let o=0,d=a.length;o<d;o++){let u=a[o];this.addGroup(u.start,u.count,u.materialIndex)}let l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Nl=new D,Zd=new D,Jd=new Qe,Tn=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Nl.subVectors(n,t).cross(Zd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Nl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Jd.getNormalMatrix(e),s=this.coplanarPoint(Nl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},jd=0,Kn=class extends Jn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:jd++}),this.uuid=Zs(),this.name="",this.type="Material",this.blending=Yi,this.side=ti,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ec,this.blendDst=tc,this.blendEquation=ls,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qe(0,0,0),this.blendAlpha=0,this.depthFunc=Ls,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=nu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ca,this.stencilZFail=Ca,this.stencilZPass=Ca,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ze(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ze(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let l in r){let c=r[l];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new qe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Tn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ye().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ye().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Si=new D,Fl=new D,ca=new D,ha=new D,zi=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Si)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Si.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Si.copy(this.origin).addScaledVector(this.direction,t),Si.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Fl.copy(e).add(t).multiplyScalar(.5),ca.copy(t).sub(e).normalize(),ha.copy(this.origin).sub(Fl);let r=e.distanceTo(t)*.5,a=-this.direction.dot(ca),l=ha.dot(this.direction),c=-ha.dot(ca),o=ha.lengthSq(),d=Math.abs(1-a*a),u,h,g,f;if(d>0)if(u=a*c-l,h=a*l-c,f=r*d,u>=0)if(h>=-f)if(h<=f){let v=1/d;u*=v,h*=v,g=u*(u+a*h+2*l)+h*(a*u+h+2*c)+o}else h=r,u=Math.max(0,-(a*h+l)),g=-u*u+h*(h+2*c)+o;else h=-r,u=Math.max(0,-(a*h+l)),g=-u*u+h*(h+2*c)+o;else h<=-f?(u=Math.max(0,-(-a*r+l)),h=u>0?-r:Math.min(Math.max(-r,-c),r),g=-u*u+h*(h+2*c)+o):h<=f?(u=0,h=Math.min(Math.max(-r,-c),r),g=h*(h+2*c)+o):(u=Math.max(0,-(a*r+l)),h=u>0?r:Math.min(Math.max(-r,-c),r),g=-u*u+h*(h+2*c)+o);else h=a>0?-r:r,u=Math.max(0,-(a*h+l)),g=-u*u+h*(h+2*c)+o;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Fl).addScaledVector(ca,h),g}intersectSphere(e,t){if(e.radius<0)return null;Si.subVectors(e.center,this.origin);let n=Si.dot(this.direction),s=Si.dot(Si)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),l=n-a,c=n+a;return c<0?null:l<0?this.at(c,t):this.at(l,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,l,c,o=1/this.direction.x,d=1/this.direction.y,u=1/this.direction.z,h=this.origin;return o>=0?(n=(e.min.x-h.x)*o,s=(e.max.x-h.x)*o):(n=(e.max.x-h.x)*o,s=(e.min.x-h.x)*o),d>=0?(r=(e.min.y-h.y)*d,a=(e.max.y-h.y)*d):(r=(e.max.y-h.y)*d,a=(e.min.y-h.y)*d),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(l=(e.min.z-h.z)*u,c=(e.max.z-h.z)*u):(l=(e.max.z-h.z)*u,c=(e.min.z-h.z)*u),n>c||l>s)||((l>n||n!==n)&&(n=l),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Si)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,l=this.direction,c=l.x,o=l.y,d=l.z,u=e.x-a.x,h=e.y-a.y,g=e.z-a.z,f=t.x-a.x,v=t.y-a.y,m=t.z-a.z,p=n.x-a.x,b=n.y-a.y,C=n.z-a.z,M=Math.abs(c),E=Math.abs(o),S=Math.abs(d),P,x,w,I,U,k,q,N,X,K,Z,he;if(M>=E&&M>=S?(w=c,k=u,X=f,he=p,c>=0?(P=o,x=d,I=h,U=g,q=v,N=m,K=b,Z=C):(P=d,x=o,I=g,U=h,q=m,N=v,K=C,Z=b)):E>=S?(w=o,k=h,X=v,he=b,o>=0?(P=d,x=c,I=g,U=u,q=m,N=f,K=C,Z=p):(P=c,x=d,I=u,U=g,q=f,N=m,K=p,Z=C)):(w=d,k=g,X=m,he=C,d>=0?(P=c,x=o,I=u,U=h,q=f,N=v,K=p,Z=b):(P=o,x=c,I=h,U=u,q=v,N=f,K=b,Z=p)),w===0)return null;let Q=P/w,re=x/w,ce=1/w,Pe=I-Q*k,Ae=U-re*k,ot=q-Q*X,je=N-re*X,Ne=K-Q*he,$=Z-re*he,te=Ne*je-$*ot,Me=Pe*$-Ae*Ne,Ge=ot*Ae-je*Pe;if(s){if(te<0||Me<0||Ge<0)return null}else if((te<0||Me<0||Ge<0)&&(te>0||Me>0||Ge>0))return null;let ve=te+Me+Ge;if(ve===0)return null;let J=ce*(te*k+Me*X+Ge*he);return(ve>0?J<0:J>0)?null:this.at(J/ve,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Xt=class extends Kn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.combine=ho,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},fh=new wt,is=new zi,ua=new jn,ph=new D,da=new D,fa=new D,pa=new D,Ul=new D,ma=new D,mh=new D,ga=new D,at=class extends Kt{constructor(e=new Mt,t=new Xt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let l=this.morphTargetInfluences;if(r&&l){ma.set(0,0,0);for(let c=0,o=r.length;c<o;c++){let d=l[c],u=r[c];d!==0&&(Ul.fromBufferAttribute(u,e),a?ma.addScaledVector(Ul,d):ma.addScaledVector(Ul.sub(t),d))}t.add(ma)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ua.copy(n.boundingSphere),ua.applyMatrix4(r),is.copy(e.ray).recast(e.near),!(ua.containsPoint(is.origin)===!1&&(is.intersectSphere(ua,ph)===null||is.origin.distanceToSquared(ph)>(e.far-e.near)**2))&&(fh.copy(r).invert(),is.copy(e.ray).applyMatrix4(fh),!(n.boundingBox!==null&&is.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,is)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,l=r.index,c=r.attributes.position,o=r.attributes.uv,d=r.attributes.uv1,u=r.attributes.normal,h=r.groups,g=r.drawRange;if(l!==null)if(Array.isArray(a))for(let f=0,v=h.length;f<v;f++){let m=h[f],p=a[m.materialIndex],b=Math.max(m.start,g.start),C=Math.min(l.count,Math.min(m.start+m.count,g.start+g.count));for(let M=b,E=C;M<E;M+=3){let S=l.getX(M),P=l.getX(M+1),x=l.getX(M+2);s=_a(this,p,e,n,o,d,u,S,P,x),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let f=Math.max(0,g.start),v=Math.min(l.count,g.start+g.count);for(let m=f,p=v;m<p;m+=3){let b=l.getX(m),C=l.getX(m+1),M=l.getX(m+2);s=_a(this,a,e,n,o,d,u,b,C,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let f=0,v=h.length;f<v;f++){let m=h[f],p=a[m.materialIndex],b=Math.max(m.start,g.start),C=Math.min(c.count,Math.min(m.start+m.count,g.start+g.count));for(let M=b,E=C;M<E;M+=3){let S=M,P=M+1,x=M+2;s=_a(this,p,e,n,o,d,u,S,P,x),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let f=Math.max(0,g.start),v=Math.min(c.count,g.start+g.count);for(let m=f,p=v;m<p;m+=3){let b=m,C=m+1,M=m+2;s=_a(this,a,e,n,o,d,u,b,C,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Kd(i,e,t,n,s,r,a,l){let c;if(e.side===pn?c=n.intersectTriangle(a,r,s,!0,l):c=n.intersectTriangle(s,r,a,e.side===ti,l),c===null)return null;ga.copy(l),ga.applyMatrix4(i.matrixWorld);let o=t.ray.origin.distanceTo(ga);return o<t.near||o>t.far?null:{distance:o,point:ga.clone(),object:i}}function _a(i,e,t,n,s,r,a,l,c,o){i.getVertexPosition(l,da),i.getVertexPosition(c,fa),i.getVertexPosition(o,pa);let d=Kd(i,e,t,n,da,fa,pa,mh);if(d){let u=new D;wi.getBarycoord(mh,da,fa,pa,u),s&&(d.uv=wi.getInterpolatedAttribute(s,l,c,o,u,new Ye)),r&&(d.uv1=wi.getInterpolatedAttribute(r,l,c,o,u,new Ye)),a&&(d.normal=wi.getInterpolatedAttribute(a,l,c,o,u,new D),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));let h={a:l,b:c,c:o,normal:new D,materialIndex:0};wi.getNormal(da,fa,pa,h.normal),d.face=h,d.barycoord=u}return d}var yr=class extends An{constructor(e=null,t=1,n=1,s,r,a,l,c,o=ln,d=ln,u,h){super(null,a,l,c,o,d,s,r,u,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var vr=class extends Ct{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Es=new wt,gh=new wt,xa=[],_h=new Dn,Qd=new wt,lr=new at,cr=new jn,Mr=class extends at{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new vr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Qd)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Dn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Es),_h.copy(e.boundingBox).applyMatrix4(Es),this.boundingBox.union(_h)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new jn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Es),cr.copy(e.boundingSphere).applyMatrix4(Es),this.boundingSphere.union(cr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let l=0;l<n.length;l++)n[l]=s[a+l]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(lr.geometry=this.geometry,lr.material=this.material,lr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),cr.copy(this.boundingSphere),cr.applyMatrix4(n),e.ray.intersectsSphere(cr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Es),gh.multiplyMatrices(n,Es),lr.matrixWorld=gh,lr.raycast(e,xa);for(let a=0,l=xa.length;a<l;a++){let c=xa[a];c.instanceId=r,c.object=this,t.push(c)}xa.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new vr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new yr(new Float32Array(s*this.count),s,this.count,xo,Hn));let r=this.morphTexture.source.data.data,a=0;for(let o=0;o<n.length;o++)a+=n[o];let l=this.geometry.morphTargetsRelative?1:1-a,c=s*e;return r[c]=l,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ss=new jn,ef=new Ye(.5,.5),ya=new D,zs=class{constructor(e=new Tn,t=new Tn,n=new Tn,s=new Tn,r=new Tn,a=new Tn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Zn,n=!1){let s=this.planes,r=e.elements,a=r[0],l=r[1],c=r[2],o=r[3],d=r[4],u=r[5],h=r[6],g=r[7],f=r[8],v=r[9],m=r[10],p=r[11],b=r[12],C=r[13],M=r[14],E=r[15];if(s[0].setComponents(o-a,g-d,p-f,E-b).normalize(),s[1].setComponents(o+a,g+d,p+f,E+b).normalize(),s[2].setComponents(o+l,g+u,p+v,E+C).normalize(),s[3].setComponents(o-l,g-u,p-v,E-C).normalize(),n)s[4].setComponents(c,h,m,M).normalize(),s[5].setComponents(o-c,g-h,p-m,E-M).normalize();else if(s[4].setComponents(o-c,g-h,p-m,E-M).normalize(),t===Zn)s[5].setComponents(o+c,g+h,p+m,E+M).normalize();else if(t===Ds)s[5].setComponents(c,h,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ss.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ss.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ss)}intersectsSprite(e){ss.center.set(0,0,0);let t=ef.distanceTo(e.center);return ss.radius=.7071067811865476+t,ss.applyMatrix4(e.matrixWorld),this.intersectsSphere(ss)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ya.x=s.normal.x>0?e.max.x:e.min.x,ya.y=s.normal.y>0?e.max.y:e.min.y,ya.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ya)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Vt=class extends Kn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new qe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ga=new D,Wa=new D,xh=new wt,hr=new zi,va=new jn,Ol=new D,yh=new D,Nn=class extends Kt{constructor(e=new Mt,t=new Vt){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Ga.fromBufferAttribute(t,s-1),Wa.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Ga.distanceTo(Wa);e.setAttribute("lineDistance",new At(n,1))}else Ze("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),va.copy(n.boundingSphere),va.applyMatrix4(s),va.radius+=r,e.ray.intersectsSphere(va)===!1)return;xh.copy(s).invert(),hr.copy(e.ray).applyMatrix4(xh);let l=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=l*l,o=this.isLineSegments?2:1,d=n.index,h=n.attributes.position;if(d!==null){let g=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let v=g,m=f-1;v<m;v+=o){let p=d.getX(v),b=d.getX(v+1),C=Ma(this,e,hr,c,p,b,v);C&&t.push(C)}if(this.isLineLoop){let v=d.getX(f-1),m=d.getX(g),p=Ma(this,e,hr,c,v,m,f-1);p&&t.push(p)}}else{let g=Math.max(0,a.start),f=Math.min(h.count,a.start+a.count);for(let v=g,m=f-1;v<m;v+=o){let p=Ma(this,e,hr,c,v,v+1,v);p&&t.push(p)}if(this.isLineLoop){let v=Ma(this,e,hr,c,f-1,g,f-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function Ma(i,e,t,n,s,r,a){let l=i.geometry.attributes.position;if(Ga.fromBufferAttribute(l,s),Wa.fromBufferAttribute(l,r),t.distanceSqToSegment(Ga,Wa,Ol,yh)>n)return;Ol.applyMatrix4(i.matrixWorld);let o=e.ray.origin.distanceTo(Ol);if(!(o<e.near||o>e.far))return{distance:o,point:yh.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var vh=new D,Mh=new D,Qn=class extends Nn{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)vh.fromBufferAttribute(t,s),Mh.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+vh.distanceTo(Mh);e.setAttribute("lineDistance",new At(n,1))}else Ze("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ti=class extends Nn{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}};var br=class extends An{constructor(e=[],t=$i,n,s,r,a,l,c,o,d){super(e,t,n,s,r,a,l,c,o,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var ki=class extends An{constructor(e,t,n=ii,s,r,a,l=ln,c=ln,o,d=di,u=1){if(d!==di&&d!==Ji)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:u};super(h,s,r,a,l,c,d,n,o),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Us(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Xa=class extends ki{constructor(e,t=ii,n=$i,s,r,a=ln,l=ln,c,o=di){let d={width:e,height:e,depth:1},u=[d,d,d,d,d,d];super(e,e,t,n,s,r,a,l,c,o),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Sr=class extends An{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},fi=class i extends Mt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let l=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],o=[],d=[],u=[],h=0,g=0;f("z","y","x",-1,-1,n,t,e,a,r,0),f("z","y","x",1,-1,n,t,-e,a,r,1),f("x","z","y",1,1,e,n,t,s,a,2),f("x","z","y",1,-1,e,n,-t,s,a,3),f("x","y","z",1,-1,e,t,n,s,r,4),f("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new At(o,3)),this.setAttribute("normal",new At(d,3)),this.setAttribute("uv",new At(u,2));function f(v,m,p,b,C,M,E,S,P,x,w){let I=M/P,U=E/x,k=M/2,q=E/2,N=S/2,X=P+1,K=x+1,Z=0,he=0,Q=new D;for(let re=0;re<K;re++){let ce=re*U-q;for(let Pe=0;Pe<X;Pe++){let Ae=Pe*I-k;Q[v]=Ae*b,Q[m]=ce*C,Q[p]=N,o.push(Q.x,Q.y,Q.z),Q[v]=0,Q[m]=0,Q[p]=S>0?1:-1,d.push(Q.x,Q.y,Q.z),u.push(Pe/P),u.push(1-re/x),Z+=1}}for(let re=0;re<x;re++)for(let ce=0;ce<P;ce++){let Pe=h+ce+X*re,Ae=h+ce+X*(re+1),ot=h+(ce+1)+X*(re+1),je=h+(ce+1)+X*re;c.push(Pe,Ae,je),c.push(Ae,ot,je),he+=6}l.addGroup(g,he,w),g+=he,h+=Z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var wr=class i extends Mt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],l=[],c=[],o=new D,d=new Ye;a.push(0,0,0),l.push(0,0,1),c.push(.5,.5);for(let u=0,h=3;u<=t;u++,h+=3){let g=n+u/t*s;o.x=e*Math.cos(g),o.y=e*Math.sin(g),a.push(o.x,o.y,o.z),l.push(0,0,1),d.x=(a[h]/e+1)/2,d.y=(a[h+1]/e+1)/2,c.push(d.x,d.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new At(a,3)),this.setAttribute("normal",new At(l,3)),this.setAttribute("uv",new At(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},ks=class i extends Mt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,l=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:l,thetaLength:c};let o=this;s=Math.floor(s),r=Math.floor(r);let d=[],u=[],h=[],g=[],f=0,v=[],m=n/2,p=0;b(),a===!1&&(e>0&&C(!0),t>0&&C(!1)),this.setIndex(d),this.setAttribute("position",new At(u,3)),this.setAttribute("normal",new At(h,3)),this.setAttribute("uv",new At(g,2));function b(){let M=new D,E=new D,S=0,P=(t-e)/n;for(let x=0;x<=r;x++){let w=[],I=x/r,U=I*(t-e)+e;for(let k=0;k<=s;k++){let q=k/s,N=q*c+l,X=Math.sin(N),K=Math.cos(N);E.x=U*X,E.y=-I*n+m,E.z=U*K,u.push(E.x,E.y,E.z),M.set(X,P,K).normalize(),h.push(M.x,M.y,M.z),g.push(q,1-I),w.push(f++)}v.push(w)}for(let x=0;x<s;x++)for(let w=0;w<r;w++){let I=v[w][x],U=v[w+1][x],k=v[w+1][x+1],q=v[w][x+1];(e>0||w!==0)&&(d.push(I,U,q),S+=3),(t>0||w!==r-1)&&(d.push(U,k,q),S+=3)}o.addGroup(p,S,0),p+=S}function C(M){let E=f,S=new Ye,P=new D,x=0,w=M===!0?e:t,I=M===!0?1:-1;for(let k=1;k<=s;k++)u.push(0,m*I,0),h.push(0,I,0),g.push(.5,.5),f++;let U=f;for(let k=0;k<=s;k++){let N=k/s*c+l,X=Math.cos(N),K=Math.sin(N);P.x=w*K,P.y=m*I,P.z=w*X,u.push(P.x,P.y,P.z),h.push(0,I,0),S.x=X*.5+.5,S.y=K*.5*I+.5,g.push(S.x,S.y),f++}for(let k=0;k<s;k++){let q=E+k,N=U+k;M===!0?d.push(N,N+1,q):d.push(N+1,N,q),x+=3}o.addGroup(p,x,M===!0?1:2),p+=x}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},qa=class i extends ks{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,l=Math.PI*2){super(0,e,t,n,s,r,a,l),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:l}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ya=class i extends Mt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];l(s),o(n),d(),this.setAttribute("position",new At(r,3)),this.setAttribute("normal",new At(r.slice(),3)),this.setAttribute("uv",new At(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function l(b){let C=new D,M=new D,E=new D;for(let S=0;S<t.length;S+=3)g(t[S+0],C),g(t[S+1],M),g(t[S+2],E),c(C,M,E,b)}function c(b,C,M,E){let S=E+1,P=[];for(let x=0;x<=S;x++){P[x]=[];let w=b.clone().lerp(M,x/S),I=C.clone().lerp(M,x/S),U=S-x;for(let k=0;k<=U;k++)k===0&&x===S?P[x][k]=w:P[x][k]=w.clone().lerp(I,k/U)}for(let x=0;x<S;x++)for(let w=0;w<2*(S-x)-1;w++){let I=Math.floor(w/2);w%2===0?(h(P[x][I+1]),h(P[x+1][I]),h(P[x][I])):(h(P[x][I+1]),h(P[x+1][I+1]),h(P[x+1][I]))}}function o(b){let C=new D;for(let M=0;M<r.length;M+=3)C.x=r[M+0],C.y=r[M+1],C.z=r[M+2],C.normalize().multiplyScalar(b),r[M+0]=C.x,r[M+1]=C.y,r[M+2]=C.z}function d(){let b=new D;for(let C=0;C<r.length;C+=3){b.x=r[C+0],b.y=r[C+1],b.z=r[C+2];let M=m(b)/2/Math.PI+.5,E=p(b)/Math.PI+.5;a.push(M,1-E)}f(),u()}function u(){for(let b=0;b<a.length;b+=6){let C=a[b+0],M=a[b+2],E=a[b+4],S=Math.max(C,M,E),P=Math.min(C,M,E);S>.9&&P<.1&&(C<.2&&(a[b+0]+=1),M<.2&&(a[b+2]+=1),E<.2&&(a[b+4]+=1))}}function h(b){r.push(b.x,b.y,b.z)}function g(b,C){let M=b*3;C.x=e[M+0],C.y=e[M+1],C.z=e[M+2]}function f(){let b=new D,C=new D,M=new D,E=new D,S=new Ye,P=new Ye,x=new Ye;for(let w=0,I=0;w<r.length;w+=9,I+=6){b.set(r[w+0],r[w+1],r[w+2]),C.set(r[w+3],r[w+4],r[w+5]),M.set(r[w+6],r[w+7],r[w+8]),S.set(a[I+0],a[I+1]),P.set(a[I+2],a[I+3]),x.set(a[I+4],a[I+5]),E.copy(b).add(C).add(M).divideScalar(3);let U=m(E);v(S,I+0,b,U),v(P,I+2,C,U),v(x,I+4,M,U)}}function v(b,C,M,E){E<0&&b.x===1&&(a[C]=b.x-1),M.x===0&&M.z===0&&(a[C]=E/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function p(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var ba=new D,Sa=new D,Bl=new D,wa=new wi,Hi=class extends Mt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let s=Math.pow(10,4),r=Math.cos(Ps*t),a=e.getIndex(),l=e.getAttribute("position"),c=a?a.count:l.count,o=[0,0,0],d=["a","b","c"],u=new Array(3),h={},g=[];for(let f=0;f<c;f+=3){a?(o[0]=a.getX(f),o[1]=a.getX(f+1),o[2]=a.getX(f+2)):(o[0]=f,o[1]=f+1,o[2]=f+2);let{a:v,b:m,c:p}=wa;if(v.fromBufferAttribute(l,o[0]),m.fromBufferAttribute(l,o[1]),p.fromBufferAttribute(l,o[2]),wa.getNormal(Bl),u[0]=`${Math.round(v.x*s)},${Math.round(v.y*s)},${Math.round(v.z*s)}`,u[1]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,u[2]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let b=0;b<3;b++){let C=(b+1)%3,M=u[b],E=u[C],S=wa[d[b]],P=wa[d[C]],x=`${M}_${E}`,w=`${E}_${M}`;w in h&&h[w]?(Bl.dot(h[w].normal)<=r&&(g.push(S.x,S.y,S.z),g.push(P.x,P.y,P.z)),h[w]=null):x in h||(h[x]={index0:o[b],index1:o[C],normal:Bl.clone()})}}for(let f in h)if(h[f]){let{index0:v,index1:m}=h[f];ba.fromBufferAttribute(l,v),Sa.fromBufferAttribute(l,m),g.push(ba.x,ba.y,ba.z),g.push(Sa.x,Sa.y,Sa.z)}this.setAttribute("position",new At(g,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};var Er=class i extends Ya{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Ai=class i extends Mt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,l=Math.floor(n),c=Math.floor(s),o=l+1,d=c+1,u=e/l,h=t/c,g=[],f=[],v=[],m=[];for(let p=0;p<d;p++){let b=p*h-a;for(let C=0;C<o;C++){let M=C*u-r;f.push(M,-b,0),v.push(0,0,1),m.push(C/l),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let b=0;b<l;b++){let C=b+o*p,M=b+o*(p+1),E=b+1+o*(p+1),S=b+1+o*p;g.push(C,M,S),g.push(M,E,S)}this.setIndex(g),this.setAttribute("position",new At(f,3)),this.setAttribute("normal",new At(v,3)),this.setAttribute("uv",new At(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Ri=class i extends Mt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:l},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+l,Math.PI),o=0,d=[],u=new D,h=new D,g=[],f=[],v=[],m=[];for(let p=0;p<=n;p++){let b=[],C=p/n,M=a+C*l,E=e*Math.cos(M),S=Math.sqrt(e*e-E*E),P=0;p===0&&a===0?P=.5/t:p===n&&c===Math.PI&&(P=-.5/t);for(let x=0;x<=t;x++){let w=x/t,I=s+w*r;u.x=-S*Math.cos(I),u.y=E,u.z=S*Math.sin(I),f.push(u.x,u.y,u.z),h.copy(u).normalize(),v.push(h.x,h.y,h.z),m.push(w+P,1-C),b.push(o++)}d.push(b)}for(let p=0;p<n;p++)for(let b=0;b<t;b++){let C=d[p][b+1],M=d[p][b],E=d[p+1][b],S=d[p+1][b+1];(p!==0||a>0)&&g.push(C,M,S),(p!==n-1||c<Math.PI)&&g.push(M,E,S)}this.setIndex(g),this.setAttribute("position",new At(f,3)),this.setAttribute("normal",new At(v,3)),this.setAttribute("uv",new At(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Hs=class i extends Mt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:l},n=Math.floor(n),s=Math.floor(s);let c=[],o=[],d=[],u=[],h=new D,g=new D,f=new D;for(let v=0;v<=n;v++){let m=a+v/n*l;for(let p=0;p<=s;p++){let b=p/s*r;g.x=(e+t*Math.cos(m))*Math.cos(b),g.y=(e+t*Math.cos(m))*Math.sin(b),g.z=t*Math.sin(m),o.push(g.x,g.y,g.z),h.x=e*Math.cos(b),h.y=e*Math.sin(b),f.subVectors(g,h).normalize(),d.push(f.x,f.y,f.z),u.push(p/s),u.push(v/n)}}for(let v=1;v<=n;v++)for(let m=1;m<=s;m++){let p=(s+1)*v+m-1,b=(s+1)*(v-1)+m-1,C=(s+1)*(v-1)+m,M=(s+1)*v+m;c.push(p,b,M),c.push(b,C,M)}this.setIndex(c),this.setAttribute("position",new At(o,3)),this.setAttribute("normal",new At(d,3)),this.setAttribute("uv",new At(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var Tr=class extends Kn{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new qe(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};function hs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(bh(s))s.isRenderTargetTexture?(Ze("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(bh(s[0])){let r=[];for(let a=0,l=s.length;a<l;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function vn(i){let e={};for(let t=0;t<i.length;t++){let n=hs(i[t]);for(let s in n)e[s]=n[s]}return e}function bh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function tf(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function yc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:yt.workingColorSpace}var mu={clone:hs,merge:vn},nf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,sf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Fn=class extends Kn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=nf,this.fragmentShader=sf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=hs(e.uniforms),this.uniformsGroups=tf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new qe().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ye().fromArray(s.value);break;case"v3":this.uniforms[n].value=new D().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ht().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Qe().fromArray(s.value);break;case"m4":this.uniforms[n].value=new wt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},$a=class extends Fn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ei=class extends Kn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xr,this.normalScale=new Ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ar=class extends ei{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ye(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ut(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new qe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new qe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new qe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Rr=class extends Kn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xr,this.normalScale=new Ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.combine=ho,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Za=class extends Kn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=eu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ja=class extends Kn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ts(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function zl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Vi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let l=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let l=t[1];e<l&&(n=2,r=l);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let l=n+a>>>1;e<t[l]?a=l:n=l+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ja=class extends Vi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Gl,endingEnd:Gl}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,l=s[r],c=s[a];if(l===void 0)switch(this.getSettings_().endingStart){case Wl:r=e,l=2*t-n;break;case Xl:r=s.length-2,l=t+s[r]-s[r+1];break;default:r=e,l=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Wl:a=e,c=2*n-t;break;case Xl:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let o=(n-t)*.5,d=this.valueSize;this._weightPrev=o/(t-l),this._weightNext=o/(c-n),this._offsetPrev=r*d,this._offsetNext=a*d}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=e*l,o=c-l,d=this._offsetPrev,u=this._offsetNext,h=this._weightPrev,g=this._weightNext,f=(n-t)/(s-t),v=f*f,m=v*f,p=-h*m+2*h*v-h*f,b=(1+h)*m+(-1.5-2*h)*v+(-.5+h)*f+1,C=(-1-g)*m+(1.5+g)*v+.5*f,M=g*m-g*v;for(let E=0;E!==l;++E)r[E]=p*a[d+E]+b*a[o+E]+C*a[c+E]+M*a[u+E];return r}},Ka=class extends Vi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=e*l,o=c-l,d=(n-t)/(s-t),u=1-d;for(let h=0;h!==l;++h)r[h]=a[o+h]*u+a[c+h]*d;return r}},Qa=class extends Vi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},eo=class extends Vi{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=e*l,o=c-l,d=this.inTangents,u=this.outTangents;if(!d||!u){let f=(n-t)/(s-t),v=1-f;for(let m=0;m!==l;++m)r[m]=a[o+m]*v+a[c+m]*f;return r}let h=l*2,g=e-1;for(let f=0;f!==l;++f){let v=a[o+f],m=a[c+f],p=g*h+f*2,b=u[p],C=u[p+1],M=e*h+f*2,E=d[M],S=d[M+1],P=af(n,t,b,E,s);r[f]=gu(P,v,C,S,m)}return r}};function gu(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function rf(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function af(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let l=gu(r,e,t,n,s)-i;if(Math.abs(l)<1e-10)break;let c=rf(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-l/c))}return r}var Un=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ts(t,this.TimeBufferType),this.values=Ts(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ts(e.times,Array),values:Ts(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),zl(e.settings)&&(n.settings={inTangents:Ts(e.settings.inTangents,Array),outTangents:Ts(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Qa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ka(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ja(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new eo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case dr:t=this.InterpolantFactoryMethodDiscrete;break;case za:t=this.InterpolantFactoryMethodLinear;break;case Ra:t=this.InterpolantFactoryMethodSmooth;break;case Vl:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ze("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return dr;case this.InterpolantFactoryMethodLinear:return za;case this.InterpolantFactoryMethodSmooth:return Ra;case this.InterpolantFactoryMethodBezier:return Vl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;zl(this.settings)&&(Sh(this.settings.inTangents,e),Sh(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let l=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*l,a*l)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ke("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ke("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let l=0;l!==r;l++){let c=n[l];if(typeof c=="number"&&isNaN(c)){Ke("KeyframeTrack: Time is not a valid number.",this,l,c),e=!1;break}if(a!==null&&a>c){Ke("KeyframeTrack: Out of order keys.",this,l,c,a),e=!1;break}a=c}if(s!==void 0&&yd(s))for(let l=0,c=s.length;l!==c;++l){let o=s[l];if(isNaN(o)){Ke("KeyframeTrack: Value is not a valid number.",this,l,o),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ra,r=e.length-1,a=1;for(let l=1;l<r;++l){let c=!1,o=e[l],d=e[l+1];if(o!==d&&(l!==1||o!==e[0]))if(s)c=!0;else{let u=l*n,h=u-n,g=u+n;for(let f=0;f!==n;++f){let v=t[u+f];if(v!==t[h+f]||v!==t[g+f]){c=!0;break}}}if(c){if(l!==a){e[a]=e[l];let u=l*n,h=a*n;for(let g=0;g!==n;++g)t[h+g]=t[u+g]}++a}}if(r>0){e[a]=e[r];for(let l=r*n,c=a*n,o=0;o!==n;++o)t[c+o]=t[l+o];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,zl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Sh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Un.prototype.ValueTypeName="";Un.prototype.TimeBufferType=Float32Array;Un.prototype.ValueBufferType=Float32Array;Un.prototype.DefaultInterpolation=za;var Gi=class extends Un{constructor(e,t,n){super(e,t,n)}};Gi.prototype.ValueTypeName="bool";Gi.prototype.ValueBufferType=Array;Gi.prototype.DefaultInterpolation=dr;Gi.prototype.InterpolantFactoryMethodLinear=void 0;Gi.prototype.InterpolantFactoryMethodSmooth=void 0;var to=class extends Un{constructor(e,t,n,s){super(e,t,n,s)}};to.prototype.ValueTypeName="color";var no=class extends Un{constructor(e,t,n,s){super(e,t,n,s)}};no.prototype.ValueTypeName="number";var io=class extends Vi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=(n-t)/(s-t),o=e*l;for(let d=o+l;o!==d;o+=4)kt.slerpFlat(r,0,a,o-l,a,o,c);return r}},Cr=class extends Un{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new io(this.times,this.values,this.getValueSize(),e)}};Cr.prototype.ValueTypeName="quaternion";Cr.prototype.InterpolantFactoryMethodSmooth=void 0;var Wi=class extends Un{constructor(e,t,n){super(e,t,n)}};Wi.prototype.ValueTypeName="string";Wi.prototype.ValueBufferType=Array;Wi.prototype.DefaultInterpolation=dr;Wi.prototype.InterpolantFactoryMethodLinear=void 0;Wi.prototype.InterpolantFactoryMethodSmooth=void 0;var so=class extends Un{constructor(e,t,n,s){super(e,t,n,s)}};so.prototype.ValueTypeName="vector";var ro=class{constructor(e,t,n){let s=this,r=!1,a=0,l=0,c,o=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(d){l++,r===!1&&s.onStart!==void 0&&s.onStart(d,a,l),r=!0},this.itemEnd=function(d){a++,s.onProgress!==void 0&&s.onProgress(d,a,l),a===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),c?c(d):d},this.setURLModifier=function(d){return c=d,this},this.addHandler=function(d,u){return o.push(d,u),this},this.removeHandler=function(d){let u=o.indexOf(d);return u!==-1&&o.splice(u,2),this},this.getHandler=function(d){for(let u=0,h=o.length;u<h;u+=2){let g=o[u],f=o[u+1];if(g.global&&(g.lastIndex=0),g.test(d))return f}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},_u=new ro,ao=class{constructor(e){this.manager=e!==void 0?e:_u,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};ao.DEFAULT_MATERIAL_NAME="__DEFAULT";var Vs=class extends Kt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new qe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Pr=class extends Vs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Kt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},kl=new wt,wh=new D,Eh=new D,Ir=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ye(512,512),this.mapType=Cn,this.map=null,this.mapPass=null,this.matrix=new wt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new zs,this._frameExtents=new Ye(1,1),this._viewportCount=1,this._viewports=[new Ht(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;wh.setFromMatrixPosition(e.matrixWorld),t.position.copy(wh),Eh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Eh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){kl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(kl,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,l=s?s.w/r.y:1,c=s?s.x/r.x:0,o=s?s.y/r.y:0;e.coordinateSystem===Ds||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*l,0,.5*l+o,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*l,0,.5*l+o,0,0,.5,.5,0,0,0,1),t.multiply(kl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ea=new D,Ta=new kt,hi=new D,Lr=class extends Kt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new wt,this.projectionMatrix=new wt,this.projectionMatrixInverse=new wt,this.coordinateSystem=Zn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ea,Ta,hi),hi.x===1&&hi.y===1&&hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ea,Ta,hi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Ea,Ta,hi),hi.x===1&&hi.y===1&&hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ea,Ta,hi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Bi=new D,Th=new Ye,Ah=new Ye,dn=class extends Lr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Fs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ps*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Fs*2*Math.atan(Math.tan(Ps*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Bi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Bi.x,Bi.y).multiplyScalar(-e/Bi.z),Bi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Bi.x,Bi.y).multiplyScalar(-e/Bi.z)}getViewSize(e,t){return this.getViewBounds(e,Th,Ah),t.subVectors(Ah,Th)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ps*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,o=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/o,s*=a.width/c,n*=a.height/o}let l=this.filmOffset;l!==0&&(r+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var ql=class extends Ir{constructor(){super(new dn(90,1,.5,500)),this.isPointLightShadow=!0}},Ci=class extends Vs{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new ql}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Gs=class extends Lr{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,l=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let o=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=o*this.view.offsetX,a=r+o*this.view.width,l-=d*this.view.offsetY,c=l-d*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Yl=class extends Ir{constructor(){super(new Gs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},os=class extends Vs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Kt.DEFAULT_UP),this.updateMatrix(),this.target=new Kt,this.shadow=new Yl}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var As=-90,Rs=1,oo=class extends Kt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new dn(As,Rs,e,t);s.layers=this.layers,this.add(s);let r=new dn(As,Rs,e,t);r.layers=this.layers,this.add(r);let a=new dn(As,Rs,e,t);a.layers=this.layers,this.add(a);let l=new dn(As,Rs,e,t);l.layers=this.layers,this.add(l);let c=new dn(As,Rs,e,t);c.layers=this.layers,this.add(c);let o=new dn(As,Rs,e,t);o.layers=this.layers,this.add(o)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,l,c]=t;for(let o of t)this.remove(o);if(e===Zn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Ds)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let o of t)this.add(o),o.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,l,c,o,d]=this.children,u=e.getRenderTarget(),h=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(u,h,g),e.xr.enabled=f,n.texture.needsPMREMUpdate=!0}},lo=class extends dn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var vc="\\[\\]\\.:\\/",of=new RegExp("["+vc+"]","g"),Mc="[^"+vc+"]",lf="[^"+vc.replace("\\.","")+"]",cf=/((?:WC+[\/:])*)/.source.replace("WC",Mc),hf=/(WCOD+)?/.source.replace("WCOD",lf),uf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Mc),df=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Mc),ff=new RegExp("^"+cf+hf+uf+df+"$"),pf=["material","materials","bones","map"],$l=class{constructor(e,t,n){let s=n||Bt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Bt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(of,"")}static parseTrackName(e){let t=ff.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);pf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let l=r[a];if(l.name===t||l.uuid===t)return l;let c=n(l.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ze("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let o=t.objectIndex;switch(n){case"materials":if(!e.material){Ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ke("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ke("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let d=0;d<e.length;d++)if(e[d].name===o){o=d;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ke("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ke("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(o!==void 0){if(e[o]===void 0){Ke("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[o]}}let a=e[s];if(a===void 0){let o=t.nodeName;Ke("PropertyBinding: Trying to update property for track: "+o+"."+s+" but it wasn't found.",e);return}let l=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?l=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Bt.Composite=$l;Bt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Bt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Bt.prototype.GetterByBindingType=[Bt.prototype._getValue_direct,Bt.prototype._getValue_array,Bt.prototype._getValue_arrayElement,Bt.prototype._getValue_toArray];Bt.prototype.SetterByBindingTypeAndVersioning=[[Bt.prototype._setValue_direct,Bt.prototype._setValue_direct_setNeedsUpdate,Bt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_array,Bt.prototype._setValue_array_setNeedsUpdate,Bt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_arrayElement,Bt.prototype._setValue_arrayElement_setNeedsUpdate,Bt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_fromArray,Bt.prototype._setValue_fromArray_setNeedsUpdate,Bt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var W_=new Float32Array(1);var Rh=new wt,Dr=class{constructor(e,t,n=0,s=1/0){this.ray=new zi(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Os,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Ke("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Rh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Rh),this}intersectObject(e,t=!0,n=[]){return Zl(e,this,n,t),n.sort(Ch),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Zl(e[s],this,n,t);return n.sort(Ch),n}};function Ch(i,e){return i.distance-e.distance}function Zl(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,l=r.length;a<l;a++)Zl(r[a],e,t,!0)}}var Ws=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=ut(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(ut(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Jl=class i{static{i.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};var Ph=new D,Aa,Hl,pi=class extends Kt{constructor(e=new D(0,0,1),t=new D(0,0,0),n=1,s=16776960,r=n*.2,a=r*.2){super(),this.type="ArrowHelper",Aa===void 0&&(Aa=new Mt,Aa.setAttribute("position",new At([0,0,0,0,1,0],3)),Hl=new qa(.5,1,5,1),Hl.translate(0,-.5,0)),this.position.copy(t),this.line=new Nn(Aa,new Vt({color:s,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new at(Hl,new Xt({color:s,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(e),this.setLength(n,r,a)}setDirection(e){if(e.y>.99999)this.quaternion.set(0,0,0,1);else if(e.y<-.99999)this.quaternion.set(1,0,0,0);else{Ph.set(e.z,0,-e.x).normalize();let t=Math.acos(e.y);this.quaternion.setFromAxisAngle(Ph,t)}}setLength(e,t=e*.2,n=t*.2){this.line.scale.set(1,Math.max(1e-4,e-t),1),this.line.updateMatrix(),this.cone.scale.set(n,t,n),this.cone.position.y=e,this.cone.updateMatrix()}setColor(e){this.line.material.color.set(e),this.cone.material.color.set(e)}copy(e){return super.copy(e,!1),this.line.copy(e.line),this.cone.copy(e.cone),this}dispose(){super.dispose(),this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}};var Nr=class extends Jn{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function bc(i,e,t,n){let s=mf(n);switch(t){case fc:return i*e;case xo:return i*e/s.components*s.byteLength;case yo:return i*e/s.components*s.byteLength;case ji:return i*e*2/s.components*s.byteLength;case vo:return i*e*2/s.components*s.byteLength;case pc:return i*e*3/s.components*s.byteLength;case Vn:return i*e*4/s.components*s.byteLength;case Mo:return i*e*4/s.components*s.byteLength;case zr:case kr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Hr:case Vr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case So:case Eo:return Math.max(i,16)*Math.max(e,8)/4;case bo:case wo:return Math.max(i,8)*Math.max(e,8)/2;case To:case Ao:case Co:case Po:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ro:case Gr:case Io:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Lo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Do:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case No:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Fo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Uo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Oo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Bo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case zo:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ko:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ho:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Vo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Go:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Wo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Xo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case qo:case Yo:case $o:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Zo:case Jo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Wr:case jo:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function mf(i){switch(i){case Cn:case cc:return{byteLength:1,components:1};case Ys:case hc:case si:return{byteLength:2,components:1};case go:case _o:return{byteLength:2,components:4};case ii:case mo:case Hn:return{byteLength:4,components:1};case uc:case dc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?Ze("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");function zu(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function _f(i){let e=new WeakMap;function t(l,c){let o=l.array,d=l.usage,u=o.byteLength,h=i.createBuffer();i.bindBuffer(c,h),i.bufferData(c,o,d),l.onUploadCallback();let g;if(o instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&o instanceof Float16Array)g=i.HALF_FLOAT;else if(o instanceof Uint16Array)l.isFloat16BufferAttribute?g=i.HALF_FLOAT:g=i.UNSIGNED_SHORT;else if(o instanceof Int16Array)g=i.SHORT;else if(o instanceof Uint32Array)g=i.UNSIGNED_INT;else if(o instanceof Int32Array)g=i.INT;else if(o instanceof Int8Array)g=i.BYTE;else if(o instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(o instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);return{buffer:h,type:g,bytesPerElement:o.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,o){let d=c.array,u=c.updateRanges;if(i.bindBuffer(o,l),u.length===0)i.bufferSubData(o,0,d);else{u.sort((g,f)=>g.start-f.start);let h=0;for(let g=1;g<u.length;g++){let f=u[h],v=u[g];v.start<=f.start+f.count+1?f.count=Math.max(f.count,v.start+v.count-f.start):(++h,u[h]=v)}u.length=h+1;for(let g=0,f=u.length;g<f;g++){let v=u[g];i.bufferSubData(o,v.start*d.BYTES_PER_ELEMENT,d,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function r(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=e.get(l);(!d||d.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let o=e.get(l);if(o===void 0)e.set(l,t(l,c));else if(o.version<l.version){if(o.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(o.buffer,l,c),o.version=l.version}}return{get:s,remove:r,update:a}}var xf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,yf=`#ifdef USE_ALPHAHASH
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
#endif`,vf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Mf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,bf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Sf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,wf=`#ifdef USE_AOMAP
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
#endif`,Ef=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Tf=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Af=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Rf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Cf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Pf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,If=`#ifdef USE_IRIDESCENCE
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
#endif`,Lf=`#ifdef USE_BUMPMAP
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
#endif`,Df=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Nf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ff=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Uf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Of=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Bf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,zf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,kf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Hf=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,Vf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Gf=`vec3 transformedNormal = objectNormal;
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
#endif`,Wf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Xf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,qf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Yf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$f="gl_FragColor = linearToOutputTexel( gl_FragColor );",Zf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Jf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,jf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Kf=`#ifdef USE_ENVMAP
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
#endif`,Qf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ep=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,tp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,np=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ip=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,sp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,rp=`#ifdef USE_GRADIENTMAP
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
}`,ap=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,op=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,cp=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
#endif
#include <lightprobes_pars_fragment>`,hp=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureCubeUV( envMap, envMapRotation * retroVec, roughness );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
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
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_CUBE_UV
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,up=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,dp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,fp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,pp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,mp=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,gp=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
		return 0.5 / max( gv + gl, EPSILON );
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
	vec3 f0 = material.specularColorBlended;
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,_p=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,xp=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,yp=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,vp=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Mp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,bp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ep=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Tp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ap=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Rp=`#if defined( USE_POINTS_UV )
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
#endif`,Cp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Pp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ip=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Lp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Dp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Np=`#ifdef USE_MORPHTARGETS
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
#endif`,Fp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Up=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Op=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Bp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Hp=`#ifdef USE_NORMALMAP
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
#endif`,Vp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Gp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Wp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Xp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,qp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Yp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,$p=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Zp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Jp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,jp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Kp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Qp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,em=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,tm=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,nm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,im=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,sm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,rm=`#ifdef USE_SKINNING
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
#endif`,am=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,om=`#ifdef USE_SKINNING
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
#endif`,lm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,cm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,hm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,um=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,dm=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,fm=`#ifdef USE_TRANSMISSION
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
#endif`,pm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_m=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,xm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ym=`uniform sampler2D t2D;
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
}`,vm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mm=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wm=`#include <common>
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
}`,Em=`#if DEPTH_PACKING == 3200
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
}`,Tm=`#define DISTANCE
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
}`,Am=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Rm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Cm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pm=`uniform float scale;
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
}`,Im=`uniform vec3 diffuse;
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
}`,Lm=`#include <common>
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
}`,Dm=`uniform vec3 diffuse;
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
}`,Nm=`#define LAMBERT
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
}`,Fm=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,Um=`#define MATCAP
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
}`,Om=`#define MATCAP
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
}`,Bm=`#define NORMAL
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
}`,zm=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,km=`#define PHONG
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
}`,Hm=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,Vm=`#define STANDARD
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
}`,Gm=`#define STANDARD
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
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,Wm=`#define TOON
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
}`,Xm=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,qm=`uniform float size;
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
}`,Ym=`uniform vec3 diffuse;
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
}`,$m=`#include <common>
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
}`,Zm=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,Jm=`uniform float rotation;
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
}`,jm=`uniform vec3 diffuse;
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
}`,ht={alphahash_fragment:xf,alphahash_pars_fragment:yf,alphamap_fragment:vf,alphamap_pars_fragment:Mf,alphatest_fragment:bf,alphatest_pars_fragment:Sf,aomap_fragment:wf,aomap_pars_fragment:Ef,batching_pars_vertex:Tf,batching_vertex:Af,begin_vertex:Rf,beginnormal_vertex:Cf,bsdfs:Pf,iridescence_fragment:If,bumpmap_pars_fragment:Lf,clipping_planes_fragment:Df,clipping_planes_pars_fragment:Nf,clipping_planes_pars_vertex:Ff,clipping_planes_vertex:Uf,color_fragment:Of,color_pars_fragment:Bf,color_pars_vertex:zf,color_vertex:kf,common:Hf,cube_uv_reflection_fragment:Vf,defaultnormal_vertex:Gf,displacementmap_pars_vertex:Wf,displacementmap_vertex:Xf,emissivemap_fragment:qf,emissivemap_pars_fragment:Yf,colorspace_fragment:$f,colorspace_pars_fragment:Zf,envmap_fragment:Jf,envmap_common_pars_fragment:jf,envmap_pars_fragment:Kf,envmap_pars_vertex:Qf,envmap_physical_pars_fragment:hp,envmap_vertex:ep,fog_vertex:tp,fog_pars_vertex:np,fog_fragment:ip,fog_pars_fragment:sp,gradientmap_pars_fragment:rp,lightmap_pars_fragment:ap,lights_lambert_fragment:op,lights_lambert_pars_fragment:lp,lights_pars_begin:cp,lights_toon_fragment:up,lights_toon_pars_fragment:dp,lights_phong_fragment:fp,lights_phong_pars_fragment:pp,lights_physical_fragment:mp,lights_physical_pars_fragment:gp,lights_fragment_begin:_p,lights_fragment_maps:xp,lights_fragment_end:yp,lightprobes_pars_fragment:vp,logdepthbuf_fragment:Mp,logdepthbuf_pars_fragment:bp,logdepthbuf_pars_vertex:Sp,logdepthbuf_vertex:wp,map_fragment:Ep,map_pars_fragment:Tp,map_particle_fragment:Ap,map_particle_pars_fragment:Rp,metalnessmap_fragment:Cp,metalnessmap_pars_fragment:Pp,morphinstance_vertex:Ip,morphcolor_vertex:Lp,morphnormal_vertex:Dp,morphtarget_pars_vertex:Np,morphtarget_vertex:Fp,normal_fragment_begin:Up,normal_fragment_maps:Op,normal_pars_fragment:Bp,normal_pars_vertex:zp,normal_vertex:kp,normalmap_pars_fragment:Hp,clearcoat_normal_fragment_begin:Vp,clearcoat_normal_fragment_maps:Gp,clearcoat_pars_fragment:Wp,iridescence_pars_fragment:Xp,opaque_fragment:qp,packing:Yp,premultiplied_alpha_fragment:$p,project_vertex:Zp,dithering_fragment:Jp,dithering_pars_fragment:jp,roughnessmap_fragment:Kp,roughnessmap_pars_fragment:Qp,shadowmap_pars_fragment:em,shadowmap_pars_vertex:tm,shadowmap_vertex:nm,shadowmask_pars_fragment:im,skinbase_vertex:sm,skinning_pars_vertex:rm,skinning_vertex:am,skinnormal_vertex:om,specularmap_fragment:lm,specularmap_pars_fragment:cm,tonemapping_fragment:hm,tonemapping_pars_fragment:um,transmission_fragment:dm,transmission_pars_fragment:fm,uv_pars_fragment:pm,uv_pars_vertex:mm,uv_vertex:gm,worldpos_vertex:_m,background_vert:xm,background_frag:ym,backgroundCube_vert:vm,backgroundCube_frag:Mm,cube_vert:bm,cube_frag:Sm,depth_vert:wm,depth_frag:Em,distance_vert:Tm,distance_frag:Am,equirect_vert:Rm,equirect_frag:Cm,linedashed_vert:Pm,linedashed_frag:Im,meshbasic_vert:Lm,meshbasic_frag:Dm,meshlambert_vert:Nm,meshlambert_frag:Fm,meshmatcap_vert:Um,meshmatcap_frag:Om,meshnormal_vert:Bm,meshnormal_frag:zm,meshphong_vert:km,meshphong_frag:Hm,meshphysical_vert:Vm,meshphysical_frag:Gm,meshtoon_vert:Wm,meshtoon_frag:Xm,points_vert:qm,points_frag:Ym,shadow_vert:$m,shadow_frag:Zm,sprite_vert:Jm,sprite_frag:jm},Ce={common:{diffuse:{value:new qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qe}},envmap:{envMap:{value:null},envMapRotation:{value:new Qe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qe},normalScale:{value:new Ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new D},probesMax:{value:new D},probesResolution:{value:new D}},points:{diffuse:{value:new qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0},uvTransform:{value:new Qe}},sprite:{diffuse:{value:new qe(16777215)},opacity:{value:1},center:{value:new Ye(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}}},_i={basic:{uniforms:vn([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.fog]),vertexShader:ht.meshbasic_vert,fragmentShader:ht.meshbasic_frag},lambert:{uniforms:vn([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new qe(0)},envMapIntensity:{value:1}}]),vertexShader:ht.meshlambert_vert,fragmentShader:ht.meshlambert_frag},phong:{uniforms:vn([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new qe(0)},specular:{value:new qe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ht.meshphong_vert,fragmentShader:ht.meshphong_frag},standard:{uniforms:vn([Ce.common,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.roughnessmap,Ce.metalnessmap,Ce.fog,Ce.lights,{emissive:{value:new qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag},toon:{uniforms:vn([Ce.common,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.gradientmap,Ce.fog,Ce.lights,{emissive:{value:new qe(0)}}]),vertexShader:ht.meshtoon_vert,fragmentShader:ht.meshtoon_frag},matcap:{uniforms:vn([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,{matcap:{value:null}}]),vertexShader:ht.meshmatcap_vert,fragmentShader:ht.meshmatcap_frag},points:{uniforms:vn([Ce.points,Ce.fog]),vertexShader:ht.points_vert,fragmentShader:ht.points_frag},dashed:{uniforms:vn([Ce.common,Ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ht.linedashed_vert,fragmentShader:ht.linedashed_frag},depth:{uniforms:vn([Ce.common,Ce.displacementmap]),vertexShader:ht.depth_vert,fragmentShader:ht.depth_frag},normal:{uniforms:vn([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,{opacity:{value:1}}]),vertexShader:ht.meshnormal_vert,fragmentShader:ht.meshnormal_frag},sprite:{uniforms:vn([Ce.sprite,Ce.fog]),vertexShader:ht.sprite_vert,fragmentShader:ht.sprite_frag},background:{uniforms:{uvTransform:{value:new Qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ht.background_vert,fragmentShader:ht.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qe}},vertexShader:ht.backgroundCube_vert,fragmentShader:ht.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ht.cube_vert,fragmentShader:ht.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ht.equirect_vert,fragmentShader:ht.equirect_frag},distance:{uniforms:vn([Ce.common,Ce.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ht.distance_vert,fragmentShader:ht.distance_frag},shadow:{uniforms:vn([Ce.lights,Ce.fog,{color:{value:new qe(0)},opacity:{value:1}}]),vertexShader:ht.shadow_vert,fragmentShader:ht.shadow_frag}};_i.physical={uniforms:vn([_i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qe},clearcoatNormalScale:{value:new Ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qe},sheen:{value:0},sheenColor:{value:new qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qe},transmissionSamplerSize:{value:new Ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qe},attenuationDistance:{value:0},attenuationColor:{value:new qe(0)},specularColor:{value:new qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qe},anisotropyVector:{value:new Ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qe}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag};var el={r:0,b:0,g:0},Km=new wt,ku=new Qe;ku.set(-1,0,0,0,1,0,0,0,1);function Qm(i,e,t,n,s,r){let a=new qe(0),l=s===!0?0:1,c,o,d=null,u=0,h=null;function g(b){let C=b.isScene===!0?b.background:null;if(C&&C.isTexture){let M=b.backgroundBlurriness>0;C=e.get(C,M)}return C}function f(b){let C=!1,M=g(b);M===null?m(a,l):M&&M.isColor&&(m(M,1),C=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||C)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(b,C){let M=g(C);M&&(M.isCubeTexture||M.mapping===Or)?(o===void 0&&(o=new at(new fi(1,1,1),new Fn({name:"BackgroundCubeMaterial",uniforms:hs(_i.backgroundCube.uniforms),vertexShader:_i.backgroundCube.vertexShader,fragmentShader:_i.backgroundCube.fragmentShader,side:pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),o.geometry.deleteAttribute("uv"),o.onBeforeRender=function(E,S,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(o.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(o)),o.material.uniforms.envMap.value=M,o.material.uniforms.backgroundBlurriness.value=C.backgroundBlurriness,o.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,o.material.uniforms.backgroundRotation.value.setFromMatrix4(Km.makeRotationFromEuler(C.backgroundRotation)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&o.material.uniforms.backgroundRotation.value.premultiply(ku),o.material.toneMapped=yt.getTransfer(M.colorSpace)!==Rt,(d!==M||u!==M.version||h!==i.toneMapping)&&(o.material.needsUpdate=!0,d=M,u=M.version,h=i.toneMapping),o.layers.enableAll(),b.unshift(o,o.geometry,o.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new at(new Ai(2,2),new Fn({name:"BackgroundMaterial",uniforms:hs(_i.background.uniforms),vertexShader:_i.background.vertexShader,fragmentShader:_i.background.fragmentShader,side:ti,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,c.material.toneMapped=yt.getTransfer(M.colorSpace)!==Rt,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(d!==M||u!==M.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,d=M,u=M.version,h=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function m(b,C){b.getRGB(el,yc(i)),t.buffers.color.setClear(el.r,el.g,el.b,C,r)}function p(){o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,C=1){a.set(b),l=C,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,m(a,l)},render:f,addToRenderList:v,dispose:p}}function eg(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,a=!1;function l(U,k,q,N,X){let K=!1,Z=u(U,N,q,k);r!==Z&&(r=Z,o(r.object)),K=g(U,N,q,X),K&&f(U,N,q,X),X!==null&&e.update(X,i.ELEMENT_ARRAY_BUFFER),(K||a)&&(a=!1,M(U,k,q,N),X!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(X).buffer))}function c(){return i.createVertexArray()}function o(U){return i.bindVertexArray(U)}function d(U){return i.deleteVertexArray(U)}function u(U,k,q,N){let X=N.wireframe===!0,K=n[k.id];K===void 0&&(K={},n[k.id]=K);let Z=U.isInstancedMesh===!0?U.id:0,he=K[Z];he===void 0&&(he={},K[Z]=he);let Q=he[q.id];Q===void 0&&(Q={},he[q.id]=Q);let re=Q[X];return re===void 0&&(re=h(c()),Q[X]=re),re}function h(U){let k=[],q=[],N=[];for(let X=0;X<t;X++)k[X]=0,q[X]=0,N[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:q,attributeDivisors:N,object:U,attributes:{},index:null}}function g(U,k,q,N){let X=r.attributes,K=k.attributes,Z=0,he=q.getAttributes();for(let Q in he)if(he[Q].location>=0){let ce=X[Q],Pe=K[Q];if(Pe===void 0&&(Q==="instanceMatrix"&&U.instanceMatrix&&(Pe=U.instanceMatrix),Q==="instanceColor"&&U.instanceColor&&(Pe=U.instanceColor)),ce===void 0||ce.attribute!==Pe||Pe&&ce.data!==Pe.data)return!0;Z++}return r.attributesNum!==Z||r.index!==N}function f(U,k,q,N){let X={},K=k.attributes,Z=0,he=q.getAttributes();for(let Q in he)if(he[Q].location>=0){let ce=K[Q];ce===void 0&&(Q==="instanceMatrix"&&U.instanceMatrix&&(ce=U.instanceMatrix),Q==="instanceColor"&&U.instanceColor&&(ce=U.instanceColor));let Pe={};Pe.attribute=ce,ce&&ce.data&&(Pe.data=ce.data),X[Q]=Pe,Z++}r.attributes=X,r.attributesNum=Z,r.index=N}function v(){let U=r.newAttributes;for(let k=0,q=U.length;k<q;k++)U[k]=0}function m(U){p(U,0)}function p(U,k){let q=r.newAttributes,N=r.enabledAttributes,X=r.attributeDivisors;q[U]=1,N[U]===0&&(i.enableVertexAttribArray(U),N[U]=1),X[U]!==k&&(i.vertexAttribDivisor(U,k),X[U]=k)}function b(){let U=r.newAttributes,k=r.enabledAttributes;for(let q=0,N=k.length;q<N;q++)k[q]!==U[q]&&(i.disableVertexAttribArray(q),k[q]=0)}function C(U,k,q,N,X,K,Z){Z===!0?i.vertexAttribIPointer(U,k,q,X,K):i.vertexAttribPointer(U,k,q,N,X,K)}function M(U,k,q,N){v();let X=N.attributes,K=q.getAttributes(),Z=k.defaultAttributeValues;for(let he in K){let Q=K[he];if(Q.location>=0){let re=X[he];if(re===void 0&&(he==="instanceMatrix"&&U.instanceMatrix&&(re=U.instanceMatrix),he==="instanceColor"&&U.instanceColor&&(re=U.instanceColor)),re!==void 0){let ce=re.normalized,Pe=re.itemSize,Ae=e.get(re);if(Ae===void 0)continue;let ot=Ae.buffer,je=Ae.type,Ne=Ae.bytesPerElement,$=je===i.INT||je===i.UNSIGNED_INT||re.gpuType===mo;if(re.isInterleavedBufferAttribute){let te=re.data,Me=te.stride,Ge=re.offset;if(te.isInstancedInterleavedBuffer){for(let ve=0;ve<Q.locationSize;ve++)p(Q.location+ve,te.meshPerAttribute);U.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let ve=0;ve<Q.locationSize;ve++)m(Q.location+ve);i.bindBuffer(i.ARRAY_BUFFER,ot);for(let ve=0;ve<Q.locationSize;ve++)C(Q.location+ve,Pe/Q.locationSize,je,ce,Me*Ne,(Ge+Pe/Q.locationSize*ve)*Ne,$)}else{if(re.isInstancedBufferAttribute){for(let te=0;te<Q.locationSize;te++)p(Q.location+te,re.meshPerAttribute);U.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let te=0;te<Q.locationSize;te++)m(Q.location+te);i.bindBuffer(i.ARRAY_BUFFER,ot);for(let te=0;te<Q.locationSize;te++)C(Q.location+te,Pe/Q.locationSize,je,ce,Pe*Ne,Pe/Q.locationSize*te*Ne,$)}}else if(Z!==void 0){let ce=Z[he];if(ce!==void 0)switch(ce.length){case 2:i.vertexAttrib2fv(Q.location,ce);break;case 3:i.vertexAttrib3fv(Q.location,ce);break;case 4:i.vertexAttrib4fv(Q.location,ce);break;default:i.vertexAttrib1fv(Q.location,ce)}}}}b()}function E(){w();for(let U in n){let k=n[U];for(let q in k){let N=k[q];for(let X in N){let K=N[X];for(let Z in K)d(K[Z].object),delete K[Z];delete N[X]}}delete n[U]}}function S(U){if(n[U.id]===void 0)return;let k=n[U.id];for(let q in k){let N=k[q];for(let X in N){let K=N[X];for(let Z in K)d(K[Z].object),delete K[Z];delete N[X]}}delete n[U.id]}function P(U){for(let k in n){let q=n[k];for(let N in q){let X=q[N];if(X[U.id]===void 0)continue;let K=X[U.id];for(let Z in K)d(K[Z].object),delete K[Z];delete X[U.id]}}}function x(U){for(let k in n){let q=n[k],N=U.isInstancedMesh===!0?U.id:0,X=q[N];if(X!==void 0){for(let K in X){let Z=X[K];for(let he in Z)d(Z[he].object),delete Z[he];delete X[K]}delete q[N],Object.keys(q).length===0&&delete n[k]}}}function w(){I(),a=!0,r!==s&&(r=s,o(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:w,resetDefaultState:I,dispose:E,releaseStatesOfGeometry:S,releaseStatesOfObject:x,releaseStatesOfProgram:P,initAttributes:v,enableAttribute:m,disableUnusedAttributes:b}}function tg(i,e,t){let n;function s(c){n=c}function r(c,o){i.drawArrays(n,c,o),t.update(o,n,1)}function a(c,o,d){d!==0&&(i.drawArraysInstanced(n,c,o,d),t.update(o,n,d))}function l(c,o,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,o,0,d);let h=0;for(let g=0;g<d;g++)h+=o[g];t.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=l}function ng(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let P=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(P){return!(P!==Vn&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(P){let x=P===si&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(P!==Cn&&P!==Hn&&!x&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(P){if(P==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=t.precision!==void 0?t.precision:"highp",d=c(o);d!==o&&(Ze("WebGLRenderer:",o,"not supported, using",d,"instead."),o=d);let u=t.logarithmicDepthBuffer===!0,h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&h===!1&&Ze("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let g=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),C=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:l,precision:o,logarithmicDepthBuffer:u,reversedDepthBuffer:h,maxTextures:g,maxVertexTextures:f,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:b,maxVaryings:C,maxFragmentUniforms:M,maxSamples:E,samples:S}}function ig(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Tn,l=new Qe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){let g=u.length!==0||h||n!==0||s;return s=h,n=u.length,g},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,h){t=d(u,h,0)},this.setState=function(u,h,g){let f=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||f===null||f.length===0||r&&!m)r?d(null):o();else{let b=r?0:n,C=b*4,M=p.clippingState||null;c.value=M,M=d(f,h,C,g);for(let E=0;E!==C;++E)M[E]=t[E];p.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=b}};function o(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function d(u,h,g,f){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=c.value,f!==!0||m===null){let p=g+v*4,b=h.matrixWorldInverse;l.getNormalMatrix(b),(m===null||m.length<p)&&(m=new Float32Array(p));for(let C=0,M=g;C!==v;++C,M+=4)a.copy(u[C]).applyMatrix4(b,l),a.normal.toArray(m,M),m[M+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}var js=4,sg=6,rg=20,ag=256,qr=new Gs,xu=new qe,Sc=null,wc=0,Ec=0,Tc=!1,og=new D,us=new D,Qs=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:l=og}=r;Sc=this._renderer.getRenderTarget(),wc=this._renderer.getActiveCubeFace(),Ec=this._renderer.getActiveMipmapLevel(),Tc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,l),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Mu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Sc,wc,Ec),this._renderer.xr.enabled=Tc,e.scissorTest=!1,Js(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===$i||e.mapping===cs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Sc=this._renderer.getRenderTarget(),wc=this._renderer.getActiveCubeFace(),Ec=this._renderer.getActiveMipmapLevel(),Tc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:fn,minFilter:fn,generateMipmaps:!1,type:si,format:Vn,colorSpace:fr,depthBuffer:!1},s=yu(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=yu(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=lg(r)),this._blurMaterial=hg(r,e,t),this._ggxMaterial=cg(r,e,t)}return s}_compileMaterial(e){let t=new at(new Mt,e);this._renderer.compile(t,qr)}_sceneToCubeUV(e,t,n,s,r){let c=new dn(90,1,t,n),o=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,g=u.toneMapping;u.getClearColor(xu),u.toneMapping=ni,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new at(new fi,new Xt({name:"PMREM.Background",side:pn,depthWrite:!1,depthTest:!1})));let v=this._backgroundBox,m=v.material,p=!1,b=e.background;b?b.isColor&&(m.color.copy(b),e.background=null,p=!0):(m.color.copy(xu),p=!0);for(let C=0;C<6;C++){let M=C%3;M===0?(c.up.set(0,o[C],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+d[C],r.y,r.z)):M===1?(c.up.set(0,0,o[C]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+d[C],r.z)):(c.up.set(0,o[C],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+d[C]));let E=this._cubeSize;Js(s,M*E,C>2?E:0,E,E),u.setRenderTarget(s),p&&u.render(v,c),u.render(e,c)}u.toneMapping=g,u.autoClear=h,e.background=b}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===$i||e.mapping===cs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Mu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=vu());let r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;let l=r.uniforms;l.envMap.value=e;let c=this._cubeSize;Js(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,qr)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){let s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,l=this._lodMeshes[n];l.material=a;let c=a.uniforms,o=n/(this._lodMeshes.length-1),d=t/(this._lodMeshes.length-1),u=Math.sqrt(o*o-d*d),h=o*1.25,g=u*h,{_lodMax:f}=this,v=this._sizeLods[n],m=3*v*(n>f-js?n-f+js:0),p=4*(this._cubeSize-v);c.envMap.value=e.texture,c.roughness.value=g,c.mipInt.value=f-t,Js(r,m,p,3*v,2*v),s.setRenderTarget(r),s.render(l,qr),c.envMap.value=r.texture,c.roughness.value=0,c.mipInt.value=f-n,Js(e,m,p,3*v,2*v),s.setRenderTarget(e),s.render(l,qr)}_blur(e,t,n,s){let r=this._pingPongRenderTarget,a=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(e,r,t,n,a),this._blurPass(r,e,n,n,a)}_blurPass(e,t,n,s,r){let a=this._renderer,l=this._blurMaterial,c=this._lodMeshes[s];c.material=l;let o=l.uniforms;o.envMap.value=e.texture,o.sigma.value=r,o.mipInt.value=this._lodMax-n;let d=this._sizeLods[s],u=3*d*(s>this._lodMax-js?s-this._lodMax+js:0),h=4*(this._cubeSize-d);Js(t,u,h,3*d,2*d),a.setRenderTarget(t),a.render(c,qr)}};function lg(i){let e=[],t=[],n=i,s=i-js+1+sg;for(let r=0;r<s;r++){let a=Math.pow(2,n);e.push(a);let l=1/(a-2),c=-l,o=1+l,d=[c,c,o,c,o,o,c,c,o,o,c,o],u=6,h=6,g=3,f=new Float32Array(g*h*u),v=new Float32Array(g*h*u);for(let p=0;p<u;p++){let b=p%3*2/3-1,C=p>2?0:-1,M=[b,C,0,b+2/3,C,0,b+2/3,C+1,0,b,C,0,b+2/3,C+1,0,b,C+1,0];f.set(M,g*h*p);for(let E=0;E<h;E++){let S=d[E*2]*2-1,P=d[E*2+1]*2-1;p===0?us.set(1,P,S):p===1?us.set(-S,1,-P):p===2?us.set(-S,P,1):p===3?us.set(-1,P,-S):p===4?us.set(-S,-1,P):us.set(S,P,-1),us.toArray(v,(p*h+E)*g)}}let m=new Mt;m.setAttribute("position",new Ct(f,g)),m.setAttribute("outputDirection",new Ct(v,g)),t.push(new at(m,null)),n>js&&n--}return{lodMeshes:t,sizeLods:e}}function yu(i,e,t){let n=new Rn(i,e,t);return n.texture.mapping=Or,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Js(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function cg(i,e,t){return new Fn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:ag,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:sl(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// jcgt-2018-ggx-heitz
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:mi,depthTest:!1,depthWrite:!1})}function hg(i,e,t){return new Fn({name:"SphericalGaussianBlur",defines:{SAMPLES:rg,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:sl(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float sigma;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359
			#define GOLDEN_ANGLE 2.39996322973

			void main() {

				if ( sigma == 0.0 ) {

					gl_FragColor = vec4( bilinearCubeUV( envMap, vOutputDirection, mipInt ), 1.0 );
					return;

				}

				vec3 outputDirection = normalize( vOutputDirection );

				vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, outputDirection ) );
				vec3 bitangent = cross( outputDirection, tangent );

				// Truncate the kernel at three standard deviations or at the antipode.
				float thetaMax = min( 3.0 * sigma, PI );
				float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

				vec3 accumColor = vec3( 0.0 );
				float accumWeight = 0.0;

				for ( int i = 0; i < SAMPLES; i ++ ) {

					// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
					float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
					float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
					float phi = float( i ) * GOLDEN_ANGLE;

					vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
					vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

					// Correct the planar sample density to solid angle.
					float weight = sin( theta ) / theta;

					accumColor += weight * bilinearCubeUV( envMap, sampleDirection, mipInt );
					accumWeight += weight;

				}

				gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

			}
		`,blending:mi,depthTest:!1,depthWrite:!1})}function vu(){return new Fn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:sl(),fragmentShader:`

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
		`,blending:mi,depthTest:!1,depthWrite:!1})}function Mu(){return new Fn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:sl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:mi,depthTest:!1,depthWrite:!1})}function sl(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var nl=class extends Rn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new br(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new fi(5,5,5),r=new Fn({name:"CubemapFromEquirect",uniforms:hs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:pn,blending:mi});r.uniforms.tEquirect.value=t;let a=new at(s,r),l=t.minFilter;return t.minFilter===Zi&&(t.minFilter=fn),new oo(1,10,this).update(e,a),t.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}};function ug(i){let e=new WeakMap,t=new WeakMap,n=null;function s(h,g=!1){return h==null?null:g?a(h):r(h)}function r(h){if(h&&h.isTexture){let g=h.mapping;if(g===uo||g===fo)if(e.has(h)){let f=e.get(h).texture;return l(f,h.mapping)}else{let f=h.image;if(f&&f.height>0){let v=new nl(f.height);return v.fromEquirectangularTexture(i,h),e.set(h,v),h.addEventListener("dispose",o),l(v.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture){let g=h.mapping,f=g===uo||g===fo,v=g===$i||g===cs;if(f||v){let m=t.get(h),p=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==p)return n===null&&(n=new Qs(i)),m=f?n.fromEquirectangular(h,m):n.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),m.texture;if(m!==void 0)return m.texture;{let b=h.image;return f&&b&&b.height>0||v&&b&&c(b)?(n===null&&(n=new Qs(i)),m=f?n.fromEquirectangular(h):n.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),h.addEventListener("dispose",d),m.texture):null}}}return h}function l(h,g){return g===uo?h.mapping=$i:g===fo&&(h.mapping=cs),h}function c(h){let g=0,f=6;for(let v=0;v<f;v++)h[v]!==void 0&&g++;return g===f}function o(h){let g=h.target;g.removeEventListener("dispose",o);let f=e.get(g);f!==void 0&&(e.delete(g),f.dispose())}function d(h){let g=h.target;g.removeEventListener("dispose",d);let f=t.get(g);f!==void 0&&(t.delete(g),f.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function dg(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&rs("WebGLRenderer: "+n+" extension not supported."),s}}}function fg(i,e,t,n){let s={},r=new WeakMap;function a(u){let h=u.target;h.index!==null&&e.remove(h.index);for(let f in h.attributes)e.remove(h.attributes[f]);h.removeEventListener("dispose",a),delete s[h.id];let g=r.get(h);g&&(e.remove(g),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function l(u,h){return s[h.id]===!0||(h.addEventListener("dispose",a),s[h.id]=!0,t.memory.geometries++),h}function c(u){let h=u.attributes;for(let g in h)e.update(h[g],i.ARRAY_BUFFER)}function o(u){let h=[],g=u.index,f=u.attributes.position,v=0;if(f===void 0)return;if(g!==null){let b=g.array;v=g.version;for(let C=0,M=b.length;C<M;C+=3){let E=b[C+0],S=b[C+1],P=b[C+2];h.push(E,S,S,P,P,E)}}else{let b=f.array;v=f.version;for(let C=0,M=b.length/3-1;C<M;C+=3){let E=C+0,S=C+1,P=C+2;h.push(E,S,S,P,P,E)}}let m=new(f.count>=65535?xr:_r)(h,1);m.version=v;let p=r.get(u);p&&e.remove(p),r.set(u,m)}function d(u){let h=r.get(u);if(h){let g=u.index;g!==null&&h.version<g.version&&o(u)}else o(u);return r.get(u)}return{get:l,update:c,getWireframeAttribute:d}}function pg(i,e,t){let n;function s(u){n=u}let r,a;function l(u){r=u.type,a=u.bytesPerElement}function c(u,h){i.drawElements(n,h,r,u*a),t.update(h,n,1)}function o(u,h,g){g!==0&&(i.drawElementsInstanced(n,h,r,u*a,g),t.update(h,n,g))}function d(u,h,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,u,0,g);let v=0;for(let m=0;m<g;m++)v+=h[m];t.update(v,n,1)}this.setMode=s,this.setIndex=l,this.render=c,this.renderInstances=o,this.renderMultiDraw=d}function mg(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,l){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=l*(r/3);break;case i.LINES:t.lines+=l*(r/2);break;case i.LINE_STRIP:t.lines+=l*(r-1);break;case i.LINE_LOOP:t.lines+=l*r;break;case i.POINTS:t.points+=l*r;break;default:Ke("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function gg(i,e,t){let n=new WeakMap,s=new Ht;function r(a,l,c){let o=a.morphTargetInfluences,d=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,u=d!==void 0?d.length:0,h=n.get(l);if(h===void 0||h.count!==u){let w=function(){P.dispose(),n.delete(l),l.removeEventListener("dispose",w)};h!==void 0&&h.texture.dispose();let g=l.morphAttributes.position!==void 0,f=l.morphAttributes.normal!==void 0,v=l.morphAttributes.color!==void 0,m=l.morphAttributes.position||[],p=l.morphAttributes.normal||[],b=l.morphAttributes.color||[],C=0;g===!0&&(C=1),f===!0&&(C=2),v===!0&&(C=3);let M=l.attributes.position.count*C,E=1;M>e.maxTextureSize&&(E=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let S=new Float32Array(M*E*4*u),P=new gr(S,M,E,u);P.type=Hn,P.needsUpdate=!0;let x=C*4;for(let I=0;I<u;I++){let U=m[I],k=p[I],q=b[I],N=M*E*4*I;for(let X=0;X<U.count;X++){let K=X*x;g===!0&&(s.fromBufferAttribute(U,X),S[N+K+0]=s.x,S[N+K+1]=s.y,S[N+K+2]=s.z,S[N+K+3]=0),f===!0&&(s.fromBufferAttribute(k,X),S[N+K+4]=s.x,S[N+K+5]=s.y,S[N+K+6]=s.z,S[N+K+7]=0),v===!0&&(s.fromBufferAttribute(q,X),S[N+K+8]=s.x,S[N+K+9]=s.y,S[N+K+10]=s.z,S[N+K+11]=q.itemSize===4?s.w:1)}}h={count:u,texture:P,size:new Ye(M,E)},n.set(l,h),l.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let g=0;for(let v=0;v<o.length;v++)g+=o[v];let f=l.morphTargetsRelative?1:1-g;c.getUniforms().setValue(i,"morphTargetBaseInfluence",f),c.getUniforms().setValue(i,"morphTargetInfluences",o)}c.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function _g(i,e,t,n,s){let r=new WeakMap;function a(o){let d=s.render.frame,u=o.geometry,h=e.get(o,u);if(r.get(h)!==d&&(e.update(h),r.set(h,d)),o.isInstancedMesh&&(o.hasEventListener("dispose",c)===!1&&o.addEventListener("dispose",c),r.get(o)!==d&&(t.update(o.instanceMatrix,i.ARRAY_BUFFER),o.instanceColor!==null&&t.update(o.instanceColor,i.ARRAY_BUFFER),r.set(o,d))),o.isSkinnedMesh){let g=o.skeleton;r.get(g)!==d&&(g.update(),r.set(g,d))}return h}function l(){r=new WeakMap}function c(o){let d=o.target;d.removeEventListener("dispose",c),n.releaseStatesOfObject(d),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:a,dispose:l}}var xg={[nc]:"LINEAR_TONE_MAPPING",[ic]:"REINHARD_TONE_MAPPING",[sc]:"CINEON_TONE_MAPPING",[Ur]:"ACES_FILMIC_TONE_MAPPING",[ac]:"AGX_TONE_MAPPING",[oc]:"NEUTRAL_TONE_MAPPING",[rc]:"CUSTOM_TONE_MAPPING"};function yg(i,e,t,n,s,r){let a=new Rn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,c=null,o=new Mt;o.setAttribute("position",new At([-1,3,0,-1,-1,0,3,-1,0],3)),o.setAttribute("uv",new At([0,2,0,0,2,0],2));let d=new $a({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new at(o,d),h=new Gs(-1,1,1,-1,0,1),g=null,f=null,v=!1,m,p=null,b=[],C=!1;this.setSize=function(M,E){a.setSize(M,E),l!==null&&l.setSize(M,E),c!==null&&c.setSize(M,E);for(let S=0;S<b.length;S++){let P=b[S];P.setSize&&P.setSize(M,E)}},this.setEffects=function(M){b=M,C=b.length>0&&b[0].isRenderPass===!0;let E=a.width,S=a.height;b.length>0&&l===null&&(l=new Rn(E,S,{type:si,depthBuffer:!1,stencilBuffer:!1}),c=new Rn(E,S,{type:si,depthBuffer:!1,stencilBuffer:!1}));for(let P=0;P<b.length;P++){let x=b[P];x.setSize&&x.setSize(E,S)}},this.begin=function(M,E){if(v||M.toneMapping===ni&&b.length===0)return!1;if(p=E,E!==null){let S=E.width,P=E.height;(a.width!==S||a.height!==P)&&this.setSize(S,P)}return C===!1&&M.setRenderTarget(a),m=M.toneMapping,M.toneMapping=ni,!0},this.hasRenderPass=function(){return C},this.end=function(M,E){M.toneMapping=m,v=!0;let S=a,P=l;for(let x=0;x<b.length;x++){let w=b[x];w.enabled!==!1&&(w.render(M,P,S,E),w.needsSwap!==!1&&(S=P,P=P===l?c:l))}if(g!==M.outputColorSpace||f!==M.toneMapping){g=M.outputColorSpace,f=M.toneMapping,d.defines={},yt.getTransfer(g)===Rt&&(d.defines.SRGB_TRANSFER="");let x=xg[f];x&&(d.defines[x]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=S.texture,M.setRenderTarget(p),M.render(u,h),p=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),o.dispose(),d.dispose()}}var Hu=new An,Cc=new ki(1,1),Vu=new gr,Gu=new Va,Wu=new br,bu=[],Su=[],wu=new Float32Array(16),Eu=new Float32Array(9),Tu=new Float32Array(4);function er(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=bu[s];if(r===void 0&&(r=new Float32Array(s),bu[s]=r),e!==0){n.toArray(r,0);for(let a=1,l=0;a!==e;++a)l+=t,i[a].toArray(r,l)}return r}function tn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function nn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function rl(i,e){let t=Su[e];t===void 0&&(t=new Int32Array(e),Su[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function vg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Mg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;i.uniform2fv(this.addr,e),nn(t,e)}}function bg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(tn(t,e))return;i.uniform3fv(this.addr,e),nn(t,e)}}function Sg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;i.uniform4fv(this.addr,e),nn(t,e)}}function wg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(tn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,n))return;Tu.set(n),i.uniformMatrix2fv(this.addr,!1,Tu),nn(t,n)}}function Eg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(tn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,n))return;Eu.set(n),i.uniformMatrix3fv(this.addr,!1,Eu),nn(t,n)}}function Tg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(tn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,n))return;wu.set(n),i.uniformMatrix4fv(this.addr,!1,wu),nn(t,n)}}function Ag(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Rg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;i.uniform2iv(this.addr,e),nn(t,e)}}function Cg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(tn(t,e))return;i.uniform3iv(this.addr,e),nn(t,e)}}function Pg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;i.uniform4iv(this.addr,e),nn(t,e)}}function Ig(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Lg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;i.uniform2uiv(this.addr,e),nn(t,e)}}function Dg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(tn(t,e))return;i.uniform3uiv(this.addr,e),nn(t,e)}}function Ng(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;i.uniform4uiv(this.addr,e),nn(t,e)}}function Fg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Cc.compareFunction=t.isReversedDepthBuffer()?Qo:Ko,r=Cc):r=Hu,t.setTexture2D(e||r,s)}function Ug(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Gu,s)}function Og(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Wu,s)}function Bg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Vu,s)}function zg(i){switch(i){case 5126:return vg;case 35664:return Mg;case 35665:return bg;case 35666:return Sg;case 35674:return wg;case 35675:return Eg;case 35676:return Tg;case 5124:case 35670:return Ag;case 35667:case 35671:return Rg;case 35668:case 35672:return Cg;case 35669:case 35673:return Pg;case 5125:return Ig;case 36294:return Lg;case 36295:return Dg;case 36296:return Ng;case 35678:case 36198:case 36298:case 36306:case 35682:return Fg;case 35679:case 36299:case 36307:return Ug;case 35680:case 36300:case 36308:case 36293:return Og;case 36289:case 36303:case 36311:case 36292:return Bg}}function kg(i,e){i.uniform1fv(this.addr,e)}function Hg(i,e){let t=er(e,this.size,2);i.uniform2fv(this.addr,t)}function Vg(i,e){let t=er(e,this.size,3);i.uniform3fv(this.addr,t)}function Gg(i,e){let t=er(e,this.size,4);i.uniform4fv(this.addr,t)}function Wg(i,e){let t=er(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Xg(i,e){let t=er(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function qg(i,e){let t=er(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Yg(i,e){i.uniform1iv(this.addr,e)}function $g(i,e){i.uniform2iv(this.addr,e)}function Zg(i,e){i.uniform3iv(this.addr,e)}function Jg(i,e){i.uniform4iv(this.addr,e)}function jg(i,e){i.uniform1uiv(this.addr,e)}function Kg(i,e){i.uniform2uiv(this.addr,e)}function Qg(i,e){i.uniform3uiv(this.addr,e)}function e0(i,e){i.uniform4uiv(this.addr,e)}function t0(i,e,t){let n=this.cache,s=e.length,r=rl(t,s);tn(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Cc:a=Hu;for(let l=0;l!==s;++l)t.setTexture2D(e[l]||a,r[l])}function n0(i,e,t){let n=this.cache,s=e.length,r=rl(t,s);tn(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Gu,r[a])}function i0(i,e,t){let n=this.cache,s=e.length,r=rl(t,s);tn(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Wu,r[a])}function s0(i,e,t){let n=this.cache,s=e.length,r=rl(t,s);tn(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Vu,r[a])}function r0(i){switch(i){case 5126:return kg;case 35664:return Hg;case 35665:return Vg;case 35666:return Gg;case 35674:return Wg;case 35675:return Xg;case 35676:return qg;case 5124:case 35670:return Yg;case 35667:case 35671:return $g;case 35668:case 35672:return Zg;case 35669:case 35673:return Jg;case 5125:return jg;case 36294:return Kg;case 36295:return Qg;case 36296:return e0;case 35678:case 36198:case 36298:case 36306:case 35682:return t0;case 35679:case 36299:case 36307:return n0;case 35680:case 36300:case 36308:case 36293:return i0;case 36289:case 36303:case 36311:case 36292:return s0}}var Pc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=zg(t.type)}},Ic=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=r0(t.type)}},Lc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let l=s[r];l.setValue(e,t[l.id],n)}}},Ac=/(\w+)(\])?(\[|\.)?/g;function Au(i,e){i.seq.push(e),i.map[e.id]=e}function a0(i,e,t){let n=i.name,s=n.length;for(Ac.lastIndex=0;;){let r=Ac.exec(n),a=Ac.lastIndex,l=r[1],c=r[2]==="]",o=r[3];if(c&&(l=l|0),o===void 0||o==="["&&a+2===s){Au(t,o===void 0?new Pc(l,i,e):new Ic(l,i,e));break}else{let u=t.map[l];u===void 0&&(u=new Lc(l),Au(t,u)),t=u}}}var Ks=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let l=e.getActiveUniform(t,a),c=e.getUniformLocation(t,l.name);a0(l,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let l=t[r],c=n[l.id];c.needsUpdate!==!1&&l.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Ru(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var o0=37297,l0=0;function c0(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let l=a+1;n.push(`${l===e?">":" "} ${l}: ${t[a]}`)}return n.join(`
`)}var Cu=new Qe;function h0(i){yt._getMatrix(Cu,yt.workingColorSpace,i);let e=`mat3( ${Cu.elements.map(t=>t.toFixed(4))} )`;switch(yt.getTransfer(i)){case pr:return[e,"LinearTransferOETF"];case Rt:return[e,"sRGBTransferOETF"];default:return Ze("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Pu(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let l=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+c0(i.getShaderSource(e),l)}else return r}function u0(i,e){let t=h0(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}var d0={[nc]:"Linear",[ic]:"Reinhard",[sc]:"Cineon",[Ur]:"ACESFilmic",[ac]:"AgX",[oc]:"Neutral",[rc]:"Custom"};function f0(i,e){let t=d0[e];return t===void 0?(Ze("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var tl=new D;function p0(){yt.getLuminanceCoefficients(tl);let i=tl.x.toFixed(4),e=tl.y.toFixed(4),t=tl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function m0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter($r).join(`
`)}function g0(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function _0(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:l}}return t}function $r(i){return i!==""}function Iu(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Lu(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var x0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Dc(i){return i.replace(x0,v0)}var y0=new Map;function v0(i,e){let t=ht[e];if(t===void 0){let n=y0.get(e);if(n!==void 0)t=ht[n],Ze('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return Dc(t)}var M0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Du(i){return i.replace(M0,b0)}function b0(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Nu(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var S0={[Fr]:"SHADOWMAP_TYPE_PCF",[Xs]:"SHADOWMAP_TYPE_VSM"};function w0(i){return S0[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var E0={[$i]:"ENVMAP_TYPE_CUBE",[cs]:"ENVMAP_TYPE_CUBE",[Or]:"ENVMAP_TYPE_CUBE_UV"};function T0(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":E0[i.envMapMode]||"ENVMAP_TYPE_CUBE"}var A0={[cs]:"ENVMAP_MODE_REFRACTION"};function R0(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":A0[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var C0={[ho]:"ENVMAP_BLENDING_MULTIPLY",[jh]:"ENVMAP_BLENDING_MIX",[Kh]:"ENVMAP_BLENDING_ADD"};function P0(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":C0[i.combine]||"ENVMAP_BLENDING_NONE"}function I0(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function L0(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,l=t.fragmentShader,c=w0(t),o=T0(t),d=R0(t),u=P0(t),h=I0(t),g=m0(t),f=g0(r),v=s.createProgram(),m,p,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter($r).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter($r).join(`
`),p.length>0&&(p+=`
`)):(m=[Nu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter($r).join(`
`),p=[Nu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+o:"",t.envMap?"#define "+d:"",t.envMap?"#define "+u:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ni?"#define TONE_MAPPING":"",t.toneMapping!==ni?ht.tonemapping_pars_fragment:"",t.toneMapping!==ni?f0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ht.colorspace_pars_fragment,u0("linearToOutputTexel",t.outputColorSpace),p0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter($r).join(`
`)),a=Dc(a),a=Iu(a,t),a=Lu(a,t),l=Dc(l),l=Iu(l,t),l=Lu(l,t),a=Du(a),l=Du(l),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[g,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===mc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===mc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let C=b+m+a,M=b+p+l,E=Ru(s,s.VERTEX_SHADER,C),S=Ru(s,s.FRAGMENT_SHADER,M);s.attachShader(v,E),s.attachShader(v,S),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function P(U){if(i.debug.checkShaderErrors){let k=s.getProgramInfoLog(v)||"",q=s.getShaderInfoLog(E)||"",N=s.getShaderInfoLog(S)||"",X=k.trim(),K=q.trim(),Z=N.trim(),he=!0,Q=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(he=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,E,S);else{let re=Pu(s,E,"vertex"),ce=Pu(s,S,"fragment");Ke("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+X+`
`+re+`
`+ce)}else X!==""?Ze("WebGLProgram: Program Info Log:",X):(K===""||Z==="")&&(Q=!1);Q&&(U.diagnostics={runnable:he,programLog:X,vertexShader:{log:K,prefix:m},fragmentShader:{log:Z,prefix:p}})}s.deleteShader(E),s.deleteShader(S),x=new Ks(s,v),w=_0(s,v)}let x;this.getUniforms=function(){return x===void 0&&P(this),x};let w;this.getAttributes=function(){return w===void 0&&P(this),w};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(v,o0)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=l0++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=E,this.fragmentShader=S,this}var D0=0,Nc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Fc(e),t.set(e,n)),n}},Fc=class{constructor(e){this.id=D0++,this.code=e,this.usedTimes=0}};function N0(i){return i===ji||i===Gr||i===Wr}function F0(i,e,t,n,s,r){let a=new Os,l=new Nc,c=new Set,o=[],d=new Map,u=n.logarithmicDepthBuffer,h=n.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return c.add(x),x===0?"uv":`uv${x}`}function v(x,w,I,U,k,q){let N=U.fog,X=k.geometry,K=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?U.environment:null,Z=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,he=e.get(x.envMap||K,Z),Q=he&&he.mapping===Or?he.image.height:null,re=g[x.type];x.precision!==null&&(h=n.getMaxPrecision(x.precision),h!==x.precision&&Ze("WebGLProgram.getParameters:",x.precision,"not supported, using",h,"instead."));let ce=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Pe=ce!==void 0?ce.length:0,Ae=0;X.morphAttributes.position!==void 0&&(Ae=1),X.morphAttributes.normal!==void 0&&(Ae=2),X.morphAttributes.color!==void 0&&(Ae=3);let ot,je,Ne,$;if(re){let gt=_i[re];ot=gt.vertexShader,je=gt.fragmentShader}else{ot=x.vertexShader,je=x.fragmentShader;let gt=l.getVertexShaderStage(x),ct=l.getFragmentShaderStage(x);l.update(x,gt,ct),Ne=gt.id,$=ct.id}let te=i.getRenderTarget(),Me=i.state.buffers.depth.getReversed(),Ge=k.isInstancedMesh===!0,ve=k.isBatchedMesh===!0,J=!!x.map,oe=!!x.matcap,ue=!!he,Te=!!x.aoMap,Be=!!x.lightMap,_e=!!x.bumpMap&&x.wireframe===!1,nt=!!x.normalMap,it=!!x.displacementMap,rt=!!x.emissiveMap,lt=!!x.metalnessMap,We=!!x.roughnessMap,R=x.anisotropy>0,ke=x.clearcoat>0,we=x.dispersion>0,T=x.retroreflectivity>0,_=x.iridescence>0,G=x.sheen>0,W=x.transmission>0,ee=R&&!!x.anisotropyMap,de=ke&&!!x.clearcoatMap,me=ke&&!!x.clearcoatNormalMap,ne=ke&&!!x.clearcoatRoughnessMap,le=_&&!!x.iridescenceMap,Ee=_&&!!x.iridescenceThicknessMap,Ve=G&&!!x.sheenColorMap,be=G&&!!x.sheenRoughnessMap,Se=!!x.specularMap,Xe=!!x.specularColorMap,H=!!x.specularIntensityMap,Y=W&&!!x.transmissionMap,A=W&&!!x.thicknessMap,ae=!!x.gradientMap,j=!!x.alphaMap,fe=x.alphaTest>0,ge=!!x.alphaHash,se=!!x.extensions,Fe=ni;x.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(Fe=i.toneMapping);let De={shaderID:re,shaderType:x.type,shaderName:x.name,vertexShader:ot,fragmentShader:je,defines:x.defines,customVertexShaderID:Ne,customFragmentShaderID:$,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:h,batching:ve,batchingColor:ve&&k._colorsTexture!==null,instancing:Ge,instancingColor:Ge&&k.instanceColor!==null,instancingMorph:Ge&&k.morphTexture!==null,outputColorSpace:te===null?i.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:yt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:J,matcap:oe,envMap:ue,envMapMode:ue&&he.mapping,envMapCubeUVHeight:Q,aoMap:Te,lightMap:Be,bumpMap:_e,normalMap:nt,displacementMap:it,emissiveMap:rt,normalMapObjectSpace:nt&&x.normalMapType===tu,normalMapTangentSpace:nt&&x.normalMapType===Xr,packedNormalMap:nt&&x.normalMapType===Xr&&N0(x.normalMap.format),metalnessMap:lt,roughnessMap:We,anisotropy:R,anisotropyMap:ee,clearcoat:ke,clearcoatMap:de,clearcoatNormalMap:me,clearcoatRoughnessMap:ne,dispersion:we,retroreflection:T,iridescence:_,iridescenceMap:le,iridescenceThicknessMap:Ee,sheen:G,sheenColorMap:Ve,sheenRoughnessMap:be,specularMap:Se,specularColorMap:Xe,specularIntensityMap:H,transmission:W,transmissionMap:Y,thicknessMap:A,gradientMap:ae,opaque:x.transparent===!1&&x.blending===Yi&&x.alphaToCoverage===!1,alphaMap:j,alphaTest:fe,alphaHash:ge,combine:x.combine,mapUv:J&&f(x.map.channel),aoMapUv:Te&&f(x.aoMap.channel),lightMapUv:Be&&f(x.lightMap.channel),bumpMapUv:_e&&f(x.bumpMap.channel),normalMapUv:nt&&f(x.normalMap.channel),displacementMapUv:it&&f(x.displacementMap.channel),emissiveMapUv:rt&&f(x.emissiveMap.channel),metalnessMapUv:lt&&f(x.metalnessMap.channel),roughnessMapUv:We&&f(x.roughnessMap.channel),anisotropyMapUv:ee&&f(x.anisotropyMap.channel),clearcoatMapUv:de&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:me&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ne&&f(x.clearcoatRoughnessMap.channel),iridescenceMapUv:le&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:Ee&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:Ve&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:be&&f(x.sheenRoughnessMap.channel),specularMapUv:Se&&f(x.specularMap.channel),specularColorMapUv:Xe&&f(x.specularColorMap.channel),specularIntensityMapUv:H&&f(x.specularIntensityMap.channel),transmissionMapUv:Y&&f(x.transmissionMap.channel),thicknessMapUv:A&&f(x.thicknessMap.channel),alphaMapUv:j&&f(x.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(nt||R),vertexNormals:!!X.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!X.attributes.uv&&(J||j),fog:!!N,useFog:x.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||X.attributes.normal===void 0&&nt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Me,skinning:k.isSkinnedMesh===!0,hasPositionAttribute:X.attributes.position!==void 0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:Pe,morphTextureStride:Ae,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:q.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:Fe,decodeVideoTexture:J&&x.map.isVideoTexture===!0&&yt.getTransfer(x.map.colorSpace)===Rt,decodeVideoTextureEmissive:rt&&x.emissiveMap.isVideoTexture===!0&&yt.getTransfer(x.emissiveMap.colorSpace)===Rt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Ot,flipSided:x.side===pn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:se&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(se&&x.extensions.multiDraw===!0||ve)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return De.vertexUv1s=c.has(1),De.vertexUv2s=c.has(2),De.vertexUv3s=c.has(3),c.clear(),De}function m(x){let w=[];if(x.shaderID?w.push(x.shaderID):(w.push(x.customVertexShaderID),w.push(x.customFragmentShaderID)),x.defines!==void 0)for(let I in x.defines)w.push(I),w.push(x.defines[I]);return x.isRawShaderMaterial===!1&&(p(w,x),b(w,x),w.push(i.outputColorSpace)),w.push(x.customProgramCacheKey),w.join()}function p(x,w){x.push(w.precision),x.push(w.outputColorSpace),x.push(w.envMapMode),x.push(w.envMapCubeUVHeight),x.push(w.mapUv),x.push(w.alphaMapUv),x.push(w.lightMapUv),x.push(w.aoMapUv),x.push(w.bumpMapUv),x.push(w.normalMapUv),x.push(w.displacementMapUv),x.push(w.emissiveMapUv),x.push(w.metalnessMapUv),x.push(w.roughnessMapUv),x.push(w.anisotropyMapUv),x.push(w.clearcoatMapUv),x.push(w.clearcoatNormalMapUv),x.push(w.clearcoatRoughnessMapUv),x.push(w.iridescenceMapUv),x.push(w.iridescenceThicknessMapUv),x.push(w.sheenColorMapUv),x.push(w.sheenRoughnessMapUv),x.push(w.specularMapUv),x.push(w.specularColorMapUv),x.push(w.specularIntensityMapUv),x.push(w.transmissionMapUv),x.push(w.thicknessMapUv),x.push(w.combine),x.push(w.fogExp2),x.push(w.sizeAttenuation),x.push(w.morphTargetsCount),x.push(w.morphAttributeCount),x.push(w.numSunLights),x.push(w.numDirLights),x.push(w.numPointLights),x.push(w.numSpotLights),x.push(w.numSpotLightMaps),x.push(w.numHemiLights),x.push(w.numRectAreaLights),x.push(w.numSunLightShadows),x.push(w.numDirLightShadows),x.push(w.numPointLightShadows),x.push(w.numSpotLightShadows),x.push(w.numSpotLightShadowsWithMaps),x.push(w.numLightProbes),x.push(w.shadowMapType),x.push(w.toneMapping),x.push(w.numClippingPlanes),x.push(w.numClipIntersection),x.push(w.depthPacking)}function b(x,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function C(x){let w=g[x.type],I;if(w){let U=_i[w];I=mu.clone(U.uniforms)}else I=x.uniforms;return I}function M(x,w){let I=d.get(w);return I!==void 0?++I.usedTimes:(I=new L0(i,w,x,s),o.push(I),d.set(w,I)),I}function E(x){if(--x.usedTimes===0){let w=o.indexOf(x);o[w]=o[o.length-1],o.pop(),d.delete(x.cacheKey),x.destroy()}}function S(x){l.remove(x)}function P(){l.dispose()}return{getParameters:v,getProgramCacheKey:m,getUniforms:C,acquireProgram:M,releaseProgram:E,releaseShaderCache:S,programs:o,dispose:P}}function U0(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let l=i.get(a);return l===void 0&&(l={},i.set(a,l)),l}function n(a){i.delete(a)}function s(a,l,c){i.get(a)[l]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function O0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Fu(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Uu(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(h){let g=0;return h.isInstancedMesh&&(g+=2),h.isSkinnedMesh&&(g+=1),g}function l(h,g,f,v,m,p){let b=i[e];return b===void 0?(b={id:h.id,object:h,geometry:g,material:f,materialVariant:a(h),groupOrder:v,renderOrder:h.renderOrder,z:m,group:p},i[e]=b):(b.id=h.id,b.object=h,b.geometry=g,b.material=f,b.materialVariant=a(h),b.groupOrder=v,b.renderOrder=h.renderOrder,b.z=m,b.group=p),e++,b}function c(h,g,f,v,m,p,b){b.reversedDepth===!0&&(m=-m);let C=l(h,g,f,v,m,p);f.transmission>0?n.push(C):f.transparent===!0?s.push(C):t.push(C)}function o(h,g,f,v,m,p){let b=l(h,g,f,v,m,p);f.transmission>0?n.unshift(b):f.transparent===!0?s.unshift(b):t.unshift(b)}function d(h,g){t.length>1&&t.sort(h||O0),n.length>1&&n.sort(g||Fu),s.length>1&&s.sort(g||Fu)}function u(){for(let h=e,g=i.length;h<g;h++){let f=i[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:o,finish:u,sort:d}}function B0(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Uu,i.set(n,[a])):s>=r.length?(a=new Uu,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function z0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new D,color:new qe};break;case"SpotLight":t={position:new D,direction:new D,color:new qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new qe,groundColor:new qe};break;case"RectAreaLight":t={color:new qe,position:new D,halfWidth:new D,halfHeight:new D};break}return i[e.id]=t,t}}}function k0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var H0=0;function V0(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function G0(i){let e=new z0,t=k0(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)n.probe.push(new D);let s=new D,r=new wt,a=new wt;function l(o){let d=0,u=0,h=0;for(let k=0;k<9;k++)n.probe[k].set(0,0,0);let g=0,f=0,v=0,m=0,p=0,b=0,C=0,M=0,E=0,S=0,P=0,x=0,w=0,I=0;o.sort(V0);for(let k=0,q=o.length;k<q;k++){let N=o[k],X=N.color,K=N.intensity,Z=N.distance,he=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===ji?he=N.shadow.map.texture:he=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)d+=X.r*K,u+=X.g*K,h+=X.b*K;else if(N.isLightProbe){for(let Q=0;Q<9;Q++)n.probe[Q].addScaledVector(N.sh.coefficients[Q],K);I++}else if(N.isSunLight){let Q=e.get(N);if(Q.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let re=N.shadow,ce=t.get(N);ce.shadowIntensity=re.intensity,ce.shadowBias=re.bias,ce.shadowNormalBias=re.normalBias,ce.shadowRadius=re.radius,ce.shadowMapSize.copy(re.mapSize).multiply(re.getFrameExtents()),n.sunShadow[f]=ce,n.sunShadowMap[f]=he;let Pe=re.getViewportCount();for(let Ae=0;Ae<Pe;Ae++)n.sunShadowMatrix[v+Ae]=re.getMatrix(Ae),n.sunShadowCascade[v+Ae]=re._cascadeData[Ae];v+=Pe,f++}n.sun[g]=Q,g++}else if(N.isDirectionalLight){let Q=e.get(N);if(Q.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let re=N.shadow,ce=t.get(N);ce.shadowIntensity=re.intensity,ce.shadowBias=re.bias,ce.shadowNormalBias=re.normalBias,ce.shadowRadius=re.radius,ce.shadowMapSize=re.mapSize,n.directionalShadow[m]=ce,n.directionalShadowMap[m]=he,n.directionalShadowMatrix[m]=N.shadow.matrix,E++}n.directional[m]=Q,m++}else if(N.isSpotLight){let Q=e.get(N);Q.position.setFromMatrixPosition(N.matrixWorld),Q.color.copy(X).multiplyScalar(K),Q.distance=Z,Q.coneCos=Math.cos(N.angle),Q.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),Q.decay=N.decay,n.spot[b]=Q;let re=N.shadow;if(N.map&&(n.spotLightMap[x]=N.map,x++,re.updateMatrices(N),N.castShadow&&w++),n.spotLightMatrix[b]=re.matrix,N.castShadow){let ce=t.get(N);ce.shadowIntensity=re.intensity,ce.shadowBias=re.bias,ce.shadowNormalBias=re.normalBias,ce.shadowRadius=re.radius,ce.shadowMapSize=re.mapSize,n.spotShadow[b]=ce,n.spotShadowMap[b]=he,P++}b++}else if(N.isRectAreaLight){let Q=e.get(N);Q.color.copy(X).multiplyScalar(K),Q.halfWidth.set(N.width*.5,0,0),Q.halfHeight.set(0,N.height*.5,0),n.rectArea[C]=Q,C++}else if(N.isPointLight){let Q=e.get(N);if(Q.color.copy(N.color).multiplyScalar(N.intensity),Q.distance=N.distance,Q.decay=N.decay,N.castShadow){let re=N.shadow,ce=t.get(N);ce.shadowIntensity=re.intensity,ce.shadowBias=re.bias,ce.shadowNormalBias=re.normalBias,ce.shadowRadius=re.radius,ce.shadowMapSize=re.mapSize,ce.shadowCameraNear=re.camera.near,ce.shadowCameraFar=re.camera.far,n.pointShadow[p]=ce,n.pointShadowMap[p]=he,n.pointShadowMatrix[p]=N.shadow.matrix,S++}n.point[p]=Q,p++}else if(N.isHemisphereLight){let Q=e.get(N);Q.skyColor.copy(N.color).multiplyScalar(K),Q.groundColor.copy(N.groundColor).multiplyScalar(K),n.hemi[M]=Q,M++}}C>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ce.LTC_FLOAT_1,n.rectAreaLTC2=Ce.LTC_FLOAT_2):(n.rectAreaLTC1=Ce.LTC_HALF_1,n.rectAreaLTC2=Ce.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=u,n.ambient[2]=h;let U=n.hash;(U.sunLength!==g||U.directionalLength!==m||U.pointLength!==p||U.spotLength!==b||U.rectAreaLength!==C||U.hemiLength!==M||U.numSunShadows!==f||U.numDirectionalShadows!==E||U.numPointShadows!==S||U.numSpotShadows!==P||U.numSpotMaps!==x||U.numLightProbes!==I)&&(n.sun.length=g,n.directional.length=m,n.spot.length=b,n.rectArea.length=C,n.point.length=p,n.hemi.length=M,n.sunShadow.length=f,n.sunShadowMap.length=f,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=P,n.spotShadowMap.length=P,n.spotLightMatrix.length=P+x-w,n.spotLightMap.length=x,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=I,U.sunLength=g,U.directionalLength=m,U.pointLength=p,U.spotLength=b,U.rectAreaLength=C,U.hemiLength=M,U.numSunShadows=f,U.numDirectionalShadows=E,U.numPointShadows=S,U.numSpotShadows=P,U.numSpotMaps=x,U.numLightProbes=I,n.version=H0++)}function c(o,d){let u=0,h=0,g=0,f=0,v=0,m=0,p=d.matrixWorldInverse;for(let b=0,C=o.length;b<C;b++){let M=o[b];if(M.isSunLight){let E=n.sun[u];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(p),u++}else if(M.isDirectionalLight){let E=n.directional[h];E.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(p),h++}else if(M.isSpotLight){let E=n.spot[f];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(p),E.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(p),f++}else if(M.isRectAreaLight){let E=n.rectArea[v];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(p),a.identity(),r.copy(M.matrixWorld),r.premultiply(p),a.extractRotation(r),E.halfWidth.set(M.width*.5,0,0),E.halfHeight.set(0,M.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),v++}else if(M.isPointLight){let E=n.point[g];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(p),g++}else if(M.isHemisphereLight){let E=n.hemi[m];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(p),m++}}}return{setup:l,setupView:c,state:n}}function Ou(i){let e=new G0(i),t=[],n=[],s=[];function r(h){u.camera=h,t.length=0,n.length=0,s.length=0}function a(h){t.push(h)}function l(h){n.push(h)}function c(h){s.push(h)}function o(){e.setup(t)}function d(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:o,setupLightsView:d,pushLight:a,pushShadow:l,pushLightProbeGrid:c}}function W0(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),l;return a===void 0?(l=new Ou(i),e.set(s,[l])):r>=a.length?(l=new Ou(i),a.push(l)):l=a[r],l}function n(){e=new WeakMap}return{get:t,dispose:n}}var X0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,q0=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Y0=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],$0=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],Bu=new wt,Yr=new D,Rc=new D;function Z0(i,e,t){let n=new zs,s=new Ye,r=new Ye,a=new Ht,l=new Za,c=new Ja,o={},d=t.maxTextureSize,u={[ti]:pn,[pn]:ti,[Ot]:Ot},h=new Fn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ye},radius:{value:4}},vertexShader:X0,fragmentShader:q0}),g=h.clone();g.defines.HORIZONTAL_PASS=1;let f=new Mt;f.setAttribute("position",new Ct(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new at(f,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Fr;let p=this.type;this.render=function(S,P,x){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===co&&(Ze("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Fr);let w=i.getRenderTarget(),I=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),k=i.state;k.setBlending(mi),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let q=p!==this.type;q&&P.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(X=>X.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,X=S.length;N<X;N++){let K=S[N],Z=K.shadow;if(Z===void 0){Ze("WebGLShadowMap:",K,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;s.copy(Z.mapSize);let he=Z.getFrameExtents();s.multiply(he),r.copy(Z.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/he.x),s.x=r.x*he.x,Z.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/he.y),s.y=r.y*he.y,Z.mapSize.y=r.y));let Q=i.state.buffers.depth.getReversed();if(Z.camera._reversedDepth=Q,Z.map===null||q===!0){if(Z.map!==null&&(Z.map.depthTexture!==null&&(Z.map.depthTexture.dispose(),Z.map.depthTexture=null),Z.map.dispose()),this.type===Xs){if(K.isPointLight){Ze("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Z.map=new Rn(s.x,s.y,{format:ji,type:si,minFilter:fn,magFilter:fn,generateMipmaps:!1}),Z.map.texture.name=K.name+".shadowMap",Z.map.depthTexture=new ki(s.x,s.y,Hn),Z.map.depthTexture.name=K.name+".shadowMapDepth",Z.map.depthTexture.format=di,Z.map.depthTexture.compareFunction=null,Z.map.depthTexture.minFilter=ln,Z.map.depthTexture.magFilter=ln}else K.isPointLight?(Z.map=new nl(s.x),Z.map.depthTexture=new Xa(s.x,ii)):(Z.map=new Rn(s.x,s.y),Z.map.depthTexture=new ki(s.x,s.y,ii)),Z.map.depthTexture.name=K.name+".shadowMap",Z.map.depthTexture.format=di,this.type===Fr?(Z.map.depthTexture.compareFunction=Q?Qo:Ko,Z.map.depthTexture.minFilter=fn,Z.map.depthTexture.magFilter=fn):(Z.map.depthTexture.compareFunction=null,Z.map.depthTexture.minFilter=ln,Z.map.depthTexture.magFilter=ln);Z.camera.updateProjectionMatrix()}Z.map.isWebGLCubeRenderTarget!==!0&&(Z.map.width!==s.x||Z.map.height!==s.y)&&Z.map.setSize(s.x,s.y);let re=Z.map.isWebGLCubeRenderTarget?6:Z.getViewportCount();K.isPointLight!==!0&&Z.updateMatrices(K,x);for(let ce=0;ce<re;ce++){let Pe=Z.getCamera(ce);if(K.isPointLight){let Ae=Z.camera,ot=Z.matrix,je=K.distance||Ae.far;je!==Ae.far&&(Ae.far=je,Ae.updateProjectionMatrix()),Yr.setFromMatrixPosition(K.matrixWorld),Ae.position.copy(Yr),Rc.copy(Ae.position),Rc.add(Y0[ce]),Ae.up.copy($0[ce]),Ae.lookAt(Rc),Ae.updateMatrixWorld(),ot.makeTranslation(-Yr.x,-Yr.y,-Yr.z),Bu.multiplyMatrices(Ae.projectionMatrix,Ae.matrixWorldInverse),Z._frustum.setFromProjectionMatrix(Bu,Ae.coordinateSystem,Ae.reversedDepth)}if(Z.map.isWebGLCubeRenderTarget)i.setRenderTarget(Z.map,ce),i.clear();else{ce===0&&(i.setRenderTarget(Z.map),i.clear());let Ae=Z.getViewport(ce);a.set(r.x*Ae.x,r.y*Ae.y,r.x*Ae.z,r.y*Ae.w),k.viewport(a)}n=Z.getFrustum(ce),M(P,x,Pe,K,this.type)}Z.isPointLightShadow!==!0&&this.type===Xs&&b(Z,x),Z.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(w,I,U)};function b(S,P){let x=e.update(v);h.defines.VSM_SAMPLES!==S.blurSamples&&(h.defines.VSM_SAMPLES=S.blurSamples,g.defines.VSM_SAMPLES=S.blurSamples,h.needsUpdate=!0,g.needsUpdate=!0),S.mapPass===null?S.mapPass=new Rn(s.x,s.y,{format:ji,type:si}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),h.uniforms.shadow_pass.value=S.map.depthTexture,h.uniforms.resolution.value.set(S.map.width,S.map.height),h.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(P,null,x,h,v,null),g.uniforms.shadow_pass.value=S.mapPass.texture,g.uniforms.resolution.value.set(S.map.width,S.map.height),g.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(P,null,x,g,v,null)}function C(S,P,x,w){let I=null,U=x.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(U!==void 0)I=U;else if(I=x.isPointLight===!0?c:l,i.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){let k=I.uuid,q=P.uuid,N=o[k];N===void 0&&(N={},o[k]=N);let X=N[q];X===void 0&&(X=I.clone(),N[q]=X,P.addEventListener("dispose",E)),I=X}if(I.visible=P.visible,I.wireframe=P.wireframe,w===Xs?I.side=P.shadowSide!==null?P.shadowSide:P.side:I.side=P.shadowSide!==null?P.shadowSide:u[P.side],I.alphaMap=P.alphaMap,I.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,I.map=P.map,I.clipShadows=P.clipShadows,I.clippingPlanes=P.clippingPlanes,I.clipIntersection=P.clipIntersection,I.displacementMap=P.displacementMap,I.displacementScale=P.displacementScale,I.displacementBias=P.displacementBias,I.wireframeLinewidth=P.wireframeLinewidth,I.linewidth=P.linewidth,x.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let k=i.properties.get(I);k.light=x}return I}function M(S,P,x,w,I){if(S.visible===!1)return;if(S.layers.test(P.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&I===Xs)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,S.matrixWorld);let q=e.update(S),N=S.material;if(Array.isArray(N)){let X=q.groups;for(let K=0,Z=X.length;K<Z;K++){let he=X[K],Q=N[he.materialIndex];if(Q&&Q.visible){let re=C(S,Q,w,I);S.onBeforeShadow(i,S,P,x,q,re,he),i.renderBufferDirect(x,null,q,re,S,he),S.onAfterShadow(i,S,P,x,q,re,he)}}}else if(N.visible){let X=C(S,N,w,I);S.onBeforeShadow(i,S,P,x,q,X,null),i.renderBufferDirect(x,null,q,X,S,null),S.onAfterShadow(i,S,P,x,q,X,null)}}let k=S.children;for(let q=0,N=k.length;q<N;q++)M(k[q],P,x,w,I)}function E(S){S.target.removeEventListener("dispose",E);for(let x in o){let w=o[x],I=S.target.uuid;I in w&&(w[I].dispose(),delete w[I])}}}function J0(i,e){function t(){let A=!1,ae=new Ht,j=null,fe=new Ht(0,0,0,0);return{setMask:function(ge){j!==ge&&!A&&(i.colorMask(ge,ge,ge,ge),j=ge)},setLocked:function(ge){A=ge},setClear:function(ge,se,Fe,De,gt){gt===!0&&(ge*=De,se*=De,Fe*=De),ae.set(ge,se,Fe,De),fe.equals(ae)===!1&&(i.clearColor(ge,se,Fe,De),fe.copy(ae))},reset:function(){A=!1,j=null,fe.set(-1,0,0,0)}}}function n(){let A=!1,ae=!1,j=null,fe=null,ge=null;return{setReversed:function(se){if(ae!==se){let Fe=e.get("EXT_clip_control");se?Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.ZERO_TO_ONE_EXT):Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.NEGATIVE_ONE_TO_ONE_EXT),ae=se;let De=ge;ge=null,this.setClear(De)}},getReversed:function(){return ae},setTest:function(se){se?te(i.DEPTH_TEST):Me(i.DEPTH_TEST)},setMask:function(se){j!==se&&!A&&(i.depthMask(se),j=se)},setFunc:function(se){if(ae&&(se=fu[se]),fe!==se){switch(se){case Pa:i.depthFunc(i.NEVER);break;case Ia:i.depthFunc(i.ALWAYS);break;case La:i.depthFunc(i.LESS);break;case Ls:i.depthFunc(i.LEQUAL);break;case Da:i.depthFunc(i.EQUAL);break;case Na:i.depthFunc(i.GEQUAL);break;case Fa:i.depthFunc(i.GREATER);break;case Ua:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}fe=se}},setLocked:function(se){A=se},setClear:function(se){ge!==se&&(ge=se,ae&&(se=1-se),i.clearDepth(se))},reset:function(){A=!1,j=null,fe=null,ge=null,ae=!1}}}function s(){let A=!1,ae=null,j=null,fe=null,ge=null,se=null,Fe=null,De=null,gt=null;return{setTest:function(ct){A||(ct?te(i.STENCIL_TEST):Me(i.STENCIL_TEST))},setMask:function(ct){ae!==ct&&!A&&(i.stencilMask(ct),ae=ct)},setFunc:function(ct,Wt,zt){(j!==ct||fe!==Wt||ge!==zt)&&(i.stencilFunc(ct,Wt,zt),j=ct,fe=Wt,ge=zt)},setOp:function(ct,Wt,zt){(se!==ct||Fe!==Wt||De!==zt)&&(i.stencilOp(ct,Wt,zt),se=ct,Fe=Wt,De=zt)},setLocked:function(ct){A=ct},setClear:function(ct){gt!==ct&&(i.clearStencil(ct),gt=ct)},reset:function(){A=!1,ae=null,j=null,fe=null,ge=null,se=null,Fe=null,De=null,gt=null}}}let r=new t,a=new n,l=new s,c=new WeakMap,o=new WeakMap,d={},u={},h={},g=new WeakMap,f=[],v=null,m=!1,p=null,b=null,C=null,M=null,E=null,S=null,P=null,x=new qe(0,0,0),w=0,I=!1,U=null,k=null,q=null,N=null,X=null,K=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Z=!1,he=0,Q=i.getParameter(i.VERSION);Q.indexOf("WebGL")!==-1?(he=parseFloat(/^WebGL (\d)/.exec(Q)[1]),Z=he>=1):Q.indexOf("OpenGL ES")!==-1&&(he=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),Z=he>=2);let re=null,ce={},Pe=i.getParameter(i.SCISSOR_BOX),Ae=i.getParameter(i.VIEWPORT),ot=new Ht().fromArray(Pe),je=new Ht().fromArray(Ae);function Ne(A,ae,j,fe){let ge=new Uint8Array(4),se=i.createTexture();i.bindTexture(A,se),i.texParameteri(A,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(A,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Fe=0;Fe<j;Fe++)A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY?i.texImage3D(ae,0,i.RGBA,1,1,fe,0,i.RGBA,i.UNSIGNED_BYTE,ge):i.texImage2D(ae+Fe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ge);return se}let $={};$[i.TEXTURE_2D]=Ne(i.TEXTURE_2D,i.TEXTURE_2D,1),$[i.TEXTURE_CUBE_MAP]=Ne(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[i.TEXTURE_2D_ARRAY]=Ne(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),$[i.TEXTURE_3D]=Ne(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),te(i.DEPTH_TEST),a.setFunc(Ls),_e(!1),nt(jl),te(i.CULL_FACE),Te(mi);function te(A){d[A]!==!0&&(i.enable(A),d[A]=!0)}function Me(A){d[A]!==!1&&(i.disable(A),d[A]=!1)}function Ge(A,ae){return h[A]!==ae?(i.bindFramebuffer(A,ae),h[A]=ae,A===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=ae),A===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=ae),!0):!1}function ve(A,ae){let j=f,fe=!1;if(A){j=g.get(ae),j===void 0&&(j=[],g.set(ae,j));let ge=A.textures;if(j.length!==ge.length||j[0]!==i.COLOR_ATTACHMENT0){for(let se=0,Fe=ge.length;se<Fe;se++)j[se]=i.COLOR_ATTACHMENT0+se;j.length=ge.length,fe=!0}}else j[0]!==i.BACK&&(j[0]=i.BACK,fe=!0);fe&&i.drawBuffers(j)}function J(A){return v!==A?(i.useProgram(A),v=A,!0):!1}let oe={[ls]:i.FUNC_ADD,[Nh]:i.FUNC_SUBTRACT,[Fh]:i.FUNC_REVERSE_SUBTRACT};oe[Uh]=i.MIN,oe[Oh]=i.MAX;let ue={[Bh]:i.ZERO,[zh]:i.ONE,[kh]:i.SRC_COLOR,[ec]:i.SRC_ALPHA,[qh]:i.SRC_ALPHA_SATURATE,[Wh]:i.DST_COLOR,[Vh]:i.DST_ALPHA,[Hh]:i.ONE_MINUS_SRC_COLOR,[tc]:i.ONE_MINUS_SRC_ALPHA,[Xh]:i.ONE_MINUS_DST_COLOR,[Gh]:i.ONE_MINUS_DST_ALPHA,[Yh]:i.CONSTANT_COLOR,[$h]:i.ONE_MINUS_CONSTANT_COLOR,[Zh]:i.CONSTANT_ALPHA,[Jh]:i.ONE_MINUS_CONSTANT_ALPHA};function Te(A,ae,j,fe,ge,se,Fe,De,gt,ct){if(A===mi){m===!0&&(Me(i.BLEND),m=!1);return}if(m===!1&&(te(i.BLEND),m=!0),A!==Dh){if(A!==p||ct!==I){if((b!==ls||E!==ls)&&(i.blendEquation(i.FUNC_ADD),b=ls,E=ls),ct)switch(A){case Yi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case qs:i.blendFunc(i.ONE,i.ONE);break;case Kl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ql:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ke("WebGLState: Invalid blending: ",A);break}else switch(A){case Yi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case qs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Kl:Ke("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ql:Ke("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ke("WebGLState: Invalid blending: ",A);break}C=null,M=null,S=null,P=null,x.set(0,0,0),w=0,p=A,I=ct}return}ge=ge||ae,se=se||j,Fe=Fe||fe,(ae!==b||ge!==E)&&(i.blendEquationSeparate(oe[ae],oe[ge]),b=ae,E=ge),(j!==C||fe!==M||se!==S||Fe!==P)&&(i.blendFuncSeparate(ue[j],ue[fe],ue[se],ue[Fe]),C=j,M=fe,S=se,P=Fe),(De.equals(x)===!1||gt!==w)&&(i.blendColor(De.r,De.g,De.b,gt),x.copy(De),w=gt),p=A,I=!1}function Be(A,ae){A.side===Ot?Me(i.CULL_FACE):te(i.CULL_FACE);let j=A.side===pn;ae&&(j=!j),_e(j),A.blending===Yi&&A.transparent===!1?Te(mi):Te(A.blending,A.blendEquation,A.blendSrc,A.blendDst,A.blendEquationAlpha,A.blendSrcAlpha,A.blendDstAlpha,A.blendColor,A.blendAlpha,A.premultipliedAlpha),a.setFunc(A.depthFunc),a.setTest(A.depthTest),a.setMask(A.depthWrite),r.setMask(A.colorWrite);let fe=A.stencilWrite;l.setTest(fe),fe&&(l.setMask(A.stencilWriteMask),l.setFunc(A.stencilFunc,A.stencilRef,A.stencilFuncMask),l.setOp(A.stencilFail,A.stencilZFail,A.stencilZPass)),rt(A.polygonOffset,A.polygonOffsetFactor,A.polygonOffsetUnits),A.alphaToCoverage===!0?te(i.SAMPLE_ALPHA_TO_COVERAGE):Me(i.SAMPLE_ALPHA_TO_COVERAGE)}function _e(A){U!==A&&(A?i.frontFace(i.CW):i.frontFace(i.CCW),U=A)}function nt(A){A!==Ih?(te(i.CULL_FACE),A!==k&&(A===jl?i.cullFace(i.BACK):A===Lh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Me(i.CULL_FACE),k=A}function it(A){A!==q&&(Z&&i.lineWidth(A),q=A)}function rt(A,ae,j){A?(te(i.POLYGON_OFFSET_FILL),(N!==ae||X!==j)&&(N=ae,X=j,a.getReversed()&&(ae=-ae),i.polygonOffset(ae,j))):Me(i.POLYGON_OFFSET_FILL)}function lt(A){A?te(i.SCISSOR_TEST):Me(i.SCISSOR_TEST)}function We(A){A===void 0&&(A=i.TEXTURE0+K-1),re!==A&&(i.activeTexture(A),re=A)}function R(A,ae,j){j===void 0&&(re===null?j=i.TEXTURE0+K-1:j=re);let fe=ce[j];fe===void 0&&(fe={type:void 0,texture:void 0},ce[j]=fe),(fe.type!==A||fe.texture!==ae)&&(re!==j&&(i.activeTexture(j),re=j),i.bindTexture(A,ae||$[A]),fe.type=A,fe.texture=ae)}function ke(){let A=ce[re];A!==void 0&&A.type!==void 0&&(i.bindTexture(A.type,null),A.type=void 0,A.texture=void 0)}function we(){try{i.compressedTexImage2D(...arguments)}catch(A){Ke("WebGLState:",A)}}function T(){try{i.compressedTexImage3D(...arguments)}catch(A){Ke("WebGLState:",A)}}function _(){try{i.texSubImage2D(...arguments)}catch(A){Ke("WebGLState:",A)}}function G(){try{i.texSubImage3D(...arguments)}catch(A){Ke("WebGLState:",A)}}function W(){try{i.compressedTexSubImage2D(...arguments)}catch(A){Ke("WebGLState:",A)}}function ee(){try{i.compressedTexSubImage3D(...arguments)}catch(A){Ke("WebGLState:",A)}}function de(){try{i.texStorage2D(...arguments)}catch(A){Ke("WebGLState:",A)}}function me(){try{i.texStorage3D(...arguments)}catch(A){Ke("WebGLState:",A)}}function ne(){try{i.texImage2D(...arguments)}catch(A){Ke("WebGLState:",A)}}function le(){try{i.texImage3D(...arguments)}catch(A){Ke("WebGLState:",A)}}function Ee(A){return u[A]!==void 0?u[A]:i.getParameter(A)}function Ve(A,ae){u[A]!==ae&&(i.pixelStorei(A,ae),u[A]=ae)}function be(A){ot.equals(A)===!1&&(i.scissor(A.x,A.y,A.z,A.w),ot.copy(A))}function Se(A){je.equals(A)===!1&&(i.viewport(A.x,A.y,A.z,A.w),je.copy(A))}function Xe(A,ae){let j=o.get(ae);j===void 0&&(j=new WeakMap,o.set(ae,j));let fe=j.get(A);fe===void 0&&(fe=i.getUniformBlockIndex(ae,A.name),j.set(A,fe))}function H(A,ae){let fe=o.get(ae).get(A);c.get(ae)!==fe&&(i.uniformBlockBinding(ae,fe,A.__bindingPointIndex),c.set(ae,fe))}function Y(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),d={},u={},re=null,ce={},h={},g=new WeakMap,f=[],v=null,m=!1,p=null,b=null,C=null,M=null,E=null,S=null,P=null,x=new qe(0,0,0),w=0,I=!1,U=null,k=null,q=null,N=null,X=null,ot.set(0,0,i.canvas.width,i.canvas.height),je.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:te,disable:Me,bindFramebuffer:Ge,drawBuffers:ve,useProgram:J,setBlending:Te,setMaterial:Be,setFlipSided:_e,setCullFace:nt,setLineWidth:it,setPolygonOffset:rt,setScissorTest:lt,activeTexture:We,bindTexture:R,unbindTexture:ke,compressedTexImage2D:we,compressedTexImage3D:T,texImage2D:ne,texImage3D:le,pixelStorei:Ve,getParameter:Ee,updateUBOMapping:Xe,uniformBlockBinding:H,texStorage2D:de,texStorage3D:me,texSubImage2D:_,texSubImage3D:G,compressedTexSubImage2D:W,compressedTexSubImage3D:ee,scissor:be,viewport:Se,reset:Y}}function j0(i,e,t,n,s,r,a){let l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),o=new Ye,d=new WeakMap,u=new Set,h,g=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(T,_){return f?new OffscreenCanvas(T,_):mr("canvas")}function m(T,_,G){let W=1,ee=we(T);if((ee.width>G||ee.height>G)&&(W=G/Math.max(ee.width,ee.height)),W<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let de=Math.floor(W*ee.width),me=Math.floor(W*ee.height);h===void 0&&(h=v(de,me));let ne=_?v(de,me):h;return ne.width=de,ne.height=me,ne.getContext("2d").drawImage(T,0,0,de,me),Ze("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+de+"x"+me+")."),ne}else return"data"in T&&Ze("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),T;return T}function p(T){return T.generateMipmaps}function b(T){i.generateMipmap(T)}function C(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(T,_,G,W,ee,de=!1){if(T!==null){if(i[T]!==void 0)return i[T];Ze("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let me;W&&(me=e.get("EXT_texture_norm16"),me||Ze("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ne=_;if(_===i.RED&&(G===i.FLOAT&&(ne=i.R32F),G===i.HALF_FLOAT&&(ne=i.R16F),G===i.UNSIGNED_BYTE&&(ne=i.R8),G===i.UNSIGNED_SHORT&&me&&(ne=me.R16_EXT),G===i.SHORT&&me&&(ne=me.R16_SNORM_EXT)),_===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(ne=i.R8UI),G===i.UNSIGNED_SHORT&&(ne=i.R16UI),G===i.UNSIGNED_INT&&(ne=i.R32UI),G===i.BYTE&&(ne=i.R8I),G===i.SHORT&&(ne=i.R16I),G===i.INT&&(ne=i.R32I)),_===i.RG&&(G===i.FLOAT&&(ne=i.RG32F),G===i.HALF_FLOAT&&(ne=i.RG16F),G===i.UNSIGNED_BYTE&&(ne=i.RG8),G===i.UNSIGNED_SHORT&&me&&(ne=me.RG16_EXT),G===i.SHORT&&me&&(ne=me.RG16_SNORM_EXT)),_===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(ne=i.RG8UI),G===i.UNSIGNED_SHORT&&(ne=i.RG16UI),G===i.UNSIGNED_INT&&(ne=i.RG32UI),G===i.BYTE&&(ne=i.RG8I),G===i.SHORT&&(ne=i.RG16I),G===i.INT&&(ne=i.RG32I)),_===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(ne=i.RGB8UI),G===i.UNSIGNED_SHORT&&(ne=i.RGB16UI),G===i.UNSIGNED_INT&&(ne=i.RGB32UI),G===i.BYTE&&(ne=i.RGB8I),G===i.SHORT&&(ne=i.RGB16I),G===i.INT&&(ne=i.RGB32I)),_===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(ne=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(ne=i.RGBA16UI),G===i.UNSIGNED_INT&&(ne=i.RGBA32UI),G===i.BYTE&&(ne=i.RGBA8I),G===i.SHORT&&(ne=i.RGBA16I),G===i.INT&&(ne=i.RGBA32I)),_===i.RGB&&(G===i.UNSIGNED_SHORT&&me&&(ne=me.RGB16_EXT),G===i.SHORT&&me&&(ne=me.RGB16_SNORM_EXT),G===i.UNSIGNED_INT_5_9_9_9_REV&&(ne=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(ne=i.R11F_G11F_B10F)),_===i.RGBA){let le=de?pr:yt.getTransfer(ee);G===i.FLOAT&&(ne=i.RGBA32F),G===i.HALF_FLOAT&&(ne=i.RGBA16F),G===i.UNSIGNED_BYTE&&(ne=le===Rt?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT&&me&&(ne=me.RGBA16_EXT),G===i.SHORT&&me&&(ne=me.RGBA16_SNORM_EXT),G===i.UNSIGNED_SHORT_4_4_4_4&&(ne=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(ne=i.RGB5_A1)}return(ne===i.R16F||ne===i.R32F||ne===i.RG16F||ne===i.RG32F||ne===i.RGBA16F||ne===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function E(T,_){let G;return T?_===null||_===ii||_===$s?G=i.DEPTH24_STENCIL8:_===Hn?G=i.DEPTH32F_STENCIL8:_===Ys&&(G=i.DEPTH24_STENCIL8,Ze("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===ii||_===$s?G=i.DEPTH_COMPONENT24:_===Hn?G=i.DEPTH_COMPONENT32F:_===Ys&&(G=i.DEPTH_COMPONENT16),G}function S(T,_){return p(T)===!0||T.isFramebufferTexture&&T.minFilter!==ln&&T.minFilter!==fn?Math.log2(Math.max(_.width,_.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?_.mipmaps.length:1}function P(T){let _=T.target;_.removeEventListener("dispose",P),w(_),_.isVideoTexture&&d.delete(_),_.isHTMLTexture&&u.delete(_)}function x(T){let _=T.target;_.removeEventListener("dispose",x),U(_)}function w(T){let _=n.get(T);if(_.__webglInit===void 0)return;let G=T.source,W=g.get(G);if(W){let ee=W[_.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&I(T),Object.keys(W).length===0&&g.delete(G)}n.remove(T)}function I(T){let _=n.get(T);i.deleteTexture(_.__webglTexture);let G=T.source,W=g.get(G);delete W[_.__cacheKey],a.memory.textures--}function U(T){let _=n.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),n.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let W=0;W<6;W++){if(Array.isArray(_.__webglFramebuffer[W]))for(let ee=0;ee<_.__webglFramebuffer[W].length;ee++)i.deleteFramebuffer(_.__webglFramebuffer[W][ee]);else i.deleteFramebuffer(_.__webglFramebuffer[W]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[W])}else{if(Array.isArray(_.__webglFramebuffer))for(let W=0;W<_.__webglFramebuffer.length;W++)i.deleteFramebuffer(_.__webglFramebuffer[W]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let W=0;W<_.__webglColorRenderbuffer.length;W++)_.__webglColorRenderbuffer[W]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[W]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let G=T.textures;for(let W=0,ee=G.length;W<ee;W++){let de=n.get(G[W]);de.__webglTexture&&(i.deleteTexture(de.__webglTexture),a.memory.textures--),n.remove(G[W])}n.remove(T)}let k=0;function q(){k=0}function N(){return k}function X(T){k=T}function K(){let T=k;return T>=s.maxTextures&&Ze("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+s.maxTextures),k+=1,T}function Z(T){let _=[];return _.push(T.wrapS),_.push(T.wrapT),_.push(T.wrapR||0),_.push(T.magFilter),_.push(T.minFilter),_.push(T.anisotropy),_.push(T.internalFormat),_.push(T.format),_.push(T.type),_.push(T.generateMipmaps),_.push(T.premultiplyAlpha),_.push(T.flipY),_.push(T.unpackAlignment),_.push(T.colorSpace),_.join()}function he(T,_){let G=n.get(T);if(T.isVideoTexture&&R(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&G.__version!==T.version){let W=T.image;if(W===null)Ze("WebGLRenderer: Texture marked for update but no image data found.");else if(W.complete===!1)Ze("WebGLRenderer: Texture marked for update but image is incomplete");else{Me(G,T,_);return}}else T.isExternalTexture&&(G.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+_)}function Q(T,_){let G=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&G.__version!==T.version){Me(G,T,_);return}else T.isExternalTexture&&(G.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+_)}function re(T,_){let G=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&G.__version!==T.version){Me(G,T,_);return}t.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+_)}function ce(T,_){let G=n.get(T);if(T.isCubeDepthTexture!==!0&&T.version>0&&G.__version!==T.version){Ge(G,T,_);return}t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+_)}let Pe={[Oa]:i.REPEAT,[ui]:i.CLAMP_TO_EDGE,[Ba]:i.MIRRORED_REPEAT},Ae={[ln]:i.NEAREST,[Qh]:i.NEAREST_MIPMAP_NEAREST,[Br]:i.NEAREST_MIPMAP_LINEAR,[fn]:i.LINEAR,[po]:i.LINEAR_MIPMAP_NEAREST,[Zi]:i.LINEAR_MIPMAP_LINEAR},ot={[iu]:i.NEVER,[lu]:i.ALWAYS,[su]:i.LESS,[Ko]:i.LEQUAL,[ru]:i.EQUAL,[Qo]:i.GEQUAL,[au]:i.GREATER,[ou]:i.NOTEQUAL};function je(T,_){if(_.type===Hn&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===fn||_.magFilter===po||_.magFilter===Br||_.magFilter===Zi||_.minFilter===fn||_.minFilter===po||_.minFilter===Br||_.minFilter===Zi)&&Ze("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,Pe[_.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,Pe[_.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,Pe[_.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,Ae[_.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,Ae[_.minFilter]),_.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,ot[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===ln||_.minFilter!==Br&&_.minFilter!==Zi||_.type===Hn&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let G=e.get("EXT_texture_filter_anisotropic");i.texParameterf(T,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function Ne(T,_){let G=!1;T.__webglInit===void 0&&(T.__webglInit=!0,_.addEventListener("dispose",P));let W=_.source,ee=g.get(W);ee===void 0&&(ee={},g.set(W,ee));let de=Z(_);if(de!==T.__cacheKey){ee[de]===void 0&&(ee[de]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,G=!0),ee[de].usedTimes++;let me=ee[T.__cacheKey];me!==void 0&&(ee[T.__cacheKey].usedTimes--,me.usedTimes===0&&I(_)),T.__cacheKey=de,T.__webglTexture=ee[de].texture}return G}function $(T,_,G){return Math.floor(Math.floor(T/G)/_)}function te(T,_,G,W){let de=T.updateRanges;if(de.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,_.width,_.height,G,W,_.data);else{de.sort((Ve,be)=>Ve.start-be.start);let me=0;for(let Ve=1;Ve<de.length;Ve++){let be=de[me],Se=de[Ve],Xe=be.start+be.count,H=$(Se.start,_.width,4),Y=$(be.start,_.width,4);Se.start<=Xe+1&&H===Y&&$(Se.start+Se.count-1,_.width,4)===H?be.count=Math.max(be.count,Se.start+Se.count-be.start):(++me,de[me]=Se)}de.length=me+1;let ne=t.getParameter(i.UNPACK_ROW_LENGTH),le=t.getParameter(i.UNPACK_SKIP_PIXELS),Ee=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,_.width);for(let Ve=0,be=de.length;Ve<be;Ve++){let Se=de[Ve],Xe=Math.floor(Se.start/4),H=Math.ceil(Se.count/4),Y=Xe%_.width,A=Math.floor(Xe/_.width),ae=H,j=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Y),t.pixelStorei(i.UNPACK_SKIP_ROWS,A),t.texSubImage2D(i.TEXTURE_2D,0,Y,A,ae,j,G,W,_.data)}T.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ne),t.pixelStorei(i.UNPACK_SKIP_PIXELS,le),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ee)}}function Me(T,_,G){let W=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(W=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(W=i.TEXTURE_3D);let ee=Ne(T,_),de=_.source;t.bindTexture(W,T.__webglTexture,i.TEXTURE0+G);let me=n.get(de);if(de.version!==me.__version||ee===!0){if(t.activeTexture(i.TEXTURE0+G),(typeof ImageBitmap<"u"&&_.image instanceof ImageBitmap)===!1){let j=yt.getPrimaries(yt.workingColorSpace),fe=_.colorSpace===Pi?null:yt.getPrimaries(_.colorSpace),ge=_.colorSpace===Pi||j===fe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ge)}t.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment);let le=m(_.image,!1,s.maxTextureSize);le=ke(_,le);let Ee=r.convert(_.format,_.colorSpace),Ve=r.convert(_.type),be=M(_.internalFormat,Ee,Ve,_.normalized,_.colorSpace,_.isVideoTexture);je(W,_);let Se,Xe=_.mipmaps,H=_.isVideoTexture!==!0,Y=me.__version===void 0||ee===!0,A=de.dataReady,ae=S(_,le);if(_.isDepthTexture)be=E(_.format===Ji,_.type),Y&&(H?t.texStorage2D(i.TEXTURE_2D,1,be,le.width,le.height):t.texImage2D(i.TEXTURE_2D,0,be,le.width,le.height,0,Ee,Ve,null));else if(_.isDataTexture)if(Xe.length>0){H&&Y&&t.texStorage2D(i.TEXTURE_2D,ae,be,Xe[0].width,Xe[0].height);for(let j=0,fe=Xe.length;j<fe;j++)Se=Xe[j],H?A&&t.texSubImage2D(i.TEXTURE_2D,j,0,0,Se.width,Se.height,Ee,Ve,Se.data):t.texImage2D(i.TEXTURE_2D,j,be,Se.width,Se.height,0,Ee,Ve,Se.data);_.generateMipmaps=!1}else H?(Y&&t.texStorage2D(i.TEXTURE_2D,ae,be,le.width,le.height),A&&te(_,le,Ee,Ve)):t.texImage2D(i.TEXTURE_2D,0,be,le.width,le.height,0,Ee,Ve,le.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){H&&Y&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ae,be,Xe[0].width,Xe[0].height,le.depth);for(let j=0,fe=Xe.length;j<fe;j++)if(Se=Xe[j],_.format!==Vn)if(Ee!==null)if(H){if(A)if(_.layerUpdates.size>0){let ge=bc(Se.width,Se.height,_.format,_.type);for(let se of _.layerUpdates){let Fe=Se.data.subarray(se*ge/Se.data.BYTES_PER_ELEMENT,(se+1)*ge/Se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,se,Se.width,Se.height,1,Ee,Fe)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,0,Se.width,Se.height,le.depth,Ee,Se.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,j,be,Se.width,Se.height,le.depth,0,Se.data,0,0);else Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else H?A&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,0,Se.width,Se.height,le.depth,Ee,Ve,Se.data):t.texImage3D(i.TEXTURE_2D_ARRAY,j,be,Se.width,Se.height,le.depth,0,Ee,Ve,Se.data);_.layerUpdates.size>0&&_.clearLayerUpdates()}else{H&&Y&&t.texStorage2D(i.TEXTURE_2D,ae,be,Xe[0].width,Xe[0].height);for(let j=0,fe=Xe.length;j<fe;j++)Se=Xe[j],_.format!==Vn?Ee!==null?H?A&&t.compressedTexSubImage2D(i.TEXTURE_2D,j,0,0,Se.width,Se.height,Ee,Se.data):t.compressedTexImage2D(i.TEXTURE_2D,j,be,Se.width,Se.height,0,Se.data):Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):H?A&&t.texSubImage2D(i.TEXTURE_2D,j,0,0,Se.width,Se.height,Ee,Ve,Se.data):t.texImage2D(i.TEXTURE_2D,j,be,Se.width,Se.height,0,Ee,Ve,Se.data)}else if(_.isDataArrayTexture)if(H){if(Y&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ae,be,le.width,le.height,le.depth),A)if(_.layerUpdates.size>0){let j=bc(le.width,le.height,_.format,_.type);for(let fe of _.layerUpdates){let ge=le.data.subarray(fe*j/le.data.BYTES_PER_ELEMENT,(fe+1)*j/le.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,fe,le.width,le.height,1,Ee,Ve,ge)}_.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,le.width,le.height,le.depth,Ee,Ve,le.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,be,le.width,le.height,le.depth,0,Ee,Ve,le.data);else if(_.isData3DTexture)H?(Y&&t.texStorage3D(i.TEXTURE_3D,ae,be,le.width,le.height,le.depth),A&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,le.width,le.height,le.depth,Ee,Ve,le.data)):t.texImage3D(i.TEXTURE_3D,0,be,le.width,le.height,le.depth,0,Ee,Ve,le.data);else if(_.isFramebufferTexture){if(Y)if(H)t.texStorage2D(i.TEXTURE_2D,ae,be,le.width,le.height);else{let j=le.width,fe=le.height;for(let ge=0;ge<ae;ge++)t.texImage2D(i.TEXTURE_2D,ge,be,j,fe,0,Ee,Ve,null),j>>=1,fe>>=1}}else if(_.isHTMLTexture){if("texElementImage2D"in i){let j=i.canvas;if(j.hasAttribute("layoutsubtree")||j.setAttribute("layoutsubtree","true"),le.parentNode!==j){j.appendChild(le),u.add(_),j.onpaint=fe=>{let ge=fe.changedElements;for(let se of u)ge.includes(se.image)&&(se.needsUpdate=!0)},j.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,le);else{let ge=i.RGBA,se=i.RGBA,Fe=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ge,se,Fe,le)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Xe.length>0){if(H&&Y){let j=we(Xe[0]);t.texStorage2D(i.TEXTURE_2D,ae,be,j.width,j.height)}for(let j=0,fe=Xe.length;j<fe;j++)Se=Xe[j],H?A&&t.texSubImage2D(i.TEXTURE_2D,j,0,0,Ee,Ve,Se):t.texImage2D(i.TEXTURE_2D,j,be,Ee,Ve,Se);_.generateMipmaps=!1}else if(H){if(Y){let j=we(le);t.texStorage2D(i.TEXTURE_2D,ae,be,j.width,j.height)}A&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ee,Ve,le)}else t.texImage2D(i.TEXTURE_2D,0,be,Ee,Ve,le);p(_)&&b(W),me.__version=de.version,_.onUpdate&&_.onUpdate(_)}T.__version=_.version}function Ge(T,_,G){if(_.image.length!==6)return;let W=Ne(T,_),ee=_.source;t.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+G);let de=n.get(ee);if(ee.version!==de.__version||W===!0){t.activeTexture(i.TEXTURE0+G);let me=yt.getPrimaries(yt.workingColorSpace),ne=_.colorSpace===Pi?null:yt.getPrimaries(_.colorSpace),le=_.colorSpace===Pi||me===ne?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,le);let Ee=_.isCompressedTexture||_.image[0].isCompressedTexture,Ve=_.image[0]&&_.image[0].isDataTexture,be=[];for(let se=0;se<6;se++)!Ee&&!Ve?be[se]=m(_.image[se],!0,s.maxCubemapSize):be[se]=Ve?_.image[se].image:_.image[se],be[se]=ke(_,be[se]);let Se=be[0],Xe=r.convert(_.format,_.colorSpace),H=r.convert(_.type),Y=M(_.internalFormat,Xe,H,_.normalized,_.colorSpace),A=_.isVideoTexture!==!0,ae=de.__version===void 0||W===!0,j=ee.dataReady,fe=S(_,Se);je(i.TEXTURE_CUBE_MAP,_);let ge;if(Ee){A&&ae&&t.texStorage2D(i.TEXTURE_CUBE_MAP,fe,Y,Se.width,Se.height);for(let se=0;se<6;se++){ge=be[se].mipmaps;for(let Fe=0;Fe<ge.length;Fe++){let De=ge[Fe];_.format!==Vn?Xe!==null?A?j&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Fe,0,0,De.width,De.height,Xe,De.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Fe,Y,De.width,De.height,0,De.data):Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):A?j&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Fe,0,0,De.width,De.height,Xe,H,De.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Fe,Y,De.width,De.height,0,Xe,H,De.data)}}}else{if(ge=_.mipmaps,A&&ae){ge.length>0&&fe++;let se=we(be[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,fe,Y,se.width,se.height)}for(let se=0;se<6;se++)if(Ve){A?j&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,be[se].width,be[se].height,Xe,H,be[se].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,Y,be[se].width,be[se].height,0,Xe,H,be[se].data);for(let Fe=0;Fe<ge.length;Fe++){let gt=ge[Fe].image[se].image;A?j&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Fe+1,0,0,gt.width,gt.height,Xe,H,gt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Fe+1,Y,gt.width,gt.height,0,Xe,H,gt.data)}}else{A?j&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,Xe,H,be[se]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,Y,Xe,H,be[se]);for(let Fe=0;Fe<ge.length;Fe++){let De=ge[Fe];A?j&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Fe+1,0,0,Xe,H,De.image[se]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Fe+1,Y,Xe,H,De.image[se])}}}p(_)&&b(i.TEXTURE_CUBE_MAP),de.__version=ee.version,_.onUpdate&&_.onUpdate(_)}T.__version=_.version}function ve(T,_,G,W,ee,de){let me=r.convert(G.format,G.colorSpace),ne=r.convert(G.type),le=M(G.internalFormat,me,ne,G.normalized,G.colorSpace),Ee=n.get(_),Ve=n.get(G);if(Ve.__renderTarget=_,!Ee.__hasExternalTextures){let be=Math.max(1,_.width>>de),Se=Math.max(1,_.height>>de);ee===i.TEXTURE_3D||ee===i.TEXTURE_2D_ARRAY?t.texImage3D(ee,de,le,be,Se,_.depth,0,me,ne,null):t.texImage2D(ee,de,le,be,Se,0,me,ne,null)}t.bindFramebuffer(i.FRAMEBUFFER,T),We(_)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,W,ee,Ve.__webglTexture,0,lt(_)):(ee===i.TEXTURE_2D||ee>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,W,ee,Ve.__webglTexture,de),t.bindFramebuffer(i.FRAMEBUFFER,null)}function J(T,_,G){if(i.bindRenderbuffer(i.RENDERBUFFER,T),_.depthBuffer){let W=_.depthTexture,ee=W&&W.isDepthTexture?W.type:null,de=E(_.stencilBuffer,ee),me=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;We(_)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,lt(_),de,_.width,_.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,lt(_),de,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,de,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,me,i.RENDERBUFFER,T)}else{let W=_.textures;for(let ee=0;ee<W.length;ee++){let de=W[ee],me=r.convert(de.format,de.colorSpace),ne=r.convert(de.type),le=M(de.internalFormat,me,ne,de.normalized,de.colorSpace);We(_)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,lt(_),le,_.width,_.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,lt(_),le,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,le,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function oe(T,_,G){let W=_.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,T),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ee=n.get(_.depthTexture);if(ee.__renderTarget=_,(!ee.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),W){if(ee.__webglInit===void 0&&(ee.__webglInit=!0,_.depthTexture.addEventListener("dispose",P)),ee.__webglTexture===void 0){ee.__webglTexture=i.createTexture(),t.bindTexture(i.TEXTURE_CUBE_MAP,ee.__webglTexture),je(i.TEXTURE_CUBE_MAP,_.depthTexture);let Ee=r.convert(_.depthTexture.format),Ve=r.convert(_.depthTexture.type),be;_.depthTexture.format===di?be=i.DEPTH_COMPONENT24:_.depthTexture.format===Ji&&(be=i.DEPTH24_STENCIL8);for(let Se=0;Se<6;Se++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,be,_.width,_.height,0,Ee,Ve,null)}}else he(_.depthTexture,0);let de=ee.__webglTexture,me=lt(_),ne=W?i.TEXTURE_CUBE_MAP_POSITIVE_X+G:i.TEXTURE_2D,le=_.depthTexture.format===Ji?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(_.depthTexture.format===di)We(_)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,le,ne,de,0,me):i.framebufferTexture2D(i.FRAMEBUFFER,le,ne,de,0);else if(_.depthTexture.format===Ji)We(_)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,le,ne,de,0,me):i.framebufferTexture2D(i.FRAMEBUFFER,le,ne,de,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ue(T){let _=n.get(T),G=T.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==T.depthTexture){let W=T.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),W){let ee=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,W.removeEventListener("dispose",ee)};W.addEventListener("dispose",ee),_.__depthDisposeCallback=ee}_.__boundDepthTexture=W}if(T.depthTexture&&!_.__autoAllocateDepthBuffer)if(G)for(let W=0;W<6;W++)oe(_.__webglFramebuffer[W],T,W);else{let W=T.texture.mipmaps;W&&W.length>0?oe(_.__webglFramebuffer[0],T,0):oe(_.__webglFramebuffer,T,0)}else if(G){_.__webglDepthbuffer=[];for(let W=0;W<6;W++)if(t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[W]),_.__webglDepthbuffer[W]===void 0)_.__webglDepthbuffer[W]=i.createRenderbuffer(),J(_.__webglDepthbuffer[W],T,!1);else{let ee=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=_.__webglDepthbuffer[W];i.bindRenderbuffer(i.RENDERBUFFER,de),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,de)}}else{let W=T.texture.mipmaps;if(W&&W.length>0?t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),J(_.__webglDepthbuffer,T,!1);else{let ee=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,de),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,de)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Te(T,_,G){let W=n.get(T);_!==void 0&&ve(W.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&ue(T)}function Be(T){let _=T.texture,G=n.get(T),W=n.get(_);T.addEventListener("dispose",x);let ee=T.textures,de=T.isWebGLCubeRenderTarget===!0,me=ee.length>1;if(me||(W.__webglTexture===void 0&&(W.__webglTexture=i.createTexture()),W.__version=_.version,a.memory.textures++),de){G.__webglFramebuffer=[];for(let ne=0;ne<6;ne++)if(_.mipmaps&&_.mipmaps.length>0){G.__webglFramebuffer[ne]=[];for(let le=0;le<_.mipmaps.length;le++)G.__webglFramebuffer[ne][le]=i.createFramebuffer()}else G.__webglFramebuffer[ne]=i.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){G.__webglFramebuffer=[];for(let ne=0;ne<_.mipmaps.length;ne++)G.__webglFramebuffer[ne]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(me)for(let ne=0,le=ee.length;ne<le;ne++){let Ee=n.get(ee[ne]);Ee.__webglTexture===void 0&&(Ee.__webglTexture=i.createTexture(),a.memory.textures++)}if(T.samples>0&&We(T)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let ne=0;ne<ee.length;ne++){let le=ee[ne];G.__webglColorRenderbuffer[ne]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[ne]);let Ee=r.convert(le.format,le.colorSpace),Ve=r.convert(le.type),be=M(le.internalFormat,Ee,Ve,le.normalized,le.colorSpace,T.isXRRenderTarget===!0),Se=lt(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,Se,be,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ne,i.RENDERBUFFER,G.__webglColorRenderbuffer[ne])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),J(G.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(de){t.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture),je(i.TEXTURE_CUBE_MAP,_);for(let ne=0;ne<6;ne++)if(_.mipmaps&&_.mipmaps.length>0)for(let le=0;le<_.mipmaps.length;le++)ve(G.__webglFramebuffer[ne][le],T,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,le);else ve(G.__webglFramebuffer[ne],T,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0);p(_)&&b(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(me){for(let ne=0,le=ee.length;ne<le;ne++){let Ee=ee[ne],Ve=n.get(Ee),be=i.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(be=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(be,Ve.__webglTexture),je(be,Ee),ve(G.__webglFramebuffer,T,Ee,i.COLOR_ATTACHMENT0+ne,be,0),p(Ee)&&b(be)}t.unbindTexture()}else{let ne=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(ne=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ne,W.__webglTexture),je(ne,_),_.mipmaps&&_.mipmaps.length>0)for(let le=0;le<_.mipmaps.length;le++)ve(G.__webglFramebuffer[le],T,_,i.COLOR_ATTACHMENT0,ne,le);else ve(G.__webglFramebuffer,T,_,i.COLOR_ATTACHMENT0,ne,0);p(_)&&b(ne),t.unbindTexture()}T.depthBuffer&&ue(T)}function _e(T){let _=T.textures;for(let G=0,W=_.length;G<W;G++){let ee=_[G];if(p(ee)){let de=C(T),me=n.get(ee).__webglTexture;t.bindTexture(de,me),b(de),t.unbindTexture()}}}let nt=[],it=[];function rt(T){if(T.samples>0){if(We(T)===!1){let _=T.textures,G=T.width,W=T.height,ee=i.COLOR_BUFFER_BIT,de=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,me=n.get(T),ne=_.length>1;if(ne)for(let Ee=0;Ee<_.length;Ee++)t.bindFramebuffer(i.FRAMEBUFFER,me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,me.__webglMultisampledFramebuffer);let le=T.texture.mipmaps;le&&le.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,me.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,me.__webglFramebuffer);for(let Ee=0;Ee<_.length;Ee++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(ee|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(ee|=i.STENCIL_BUFFER_BIT)),ne){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,me.__webglColorRenderbuffer[Ee]);let Ve=n.get(_[Ee]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ve,0)}i.blitFramebuffer(0,0,G,W,0,0,G,W,ee,i.NEAREST),c===!0&&(nt.length=0,it.length=0,nt.push(i.COLOR_ATTACHMENT0+Ee),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&(nt.push(de),it.push(de),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,it)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,nt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ne)for(let Ee=0;Ee<_.length;Ee++){t.bindFramebuffer(i.FRAMEBUFFER,me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.RENDERBUFFER,me.__webglColorRenderbuffer[Ee]);let Ve=n.get(_[Ee]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.TEXTURE_2D,Ve,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,me.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&c){let _=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function lt(T){return Math.min(s.maxSamples,T.samples)}function We(T){let _=n.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function R(T){let _=a.render.frame;d.get(T)!==_&&(d.set(T,_),T.update())}function ke(T,_){let G=T.colorSpace,W=T.format,ee=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||G!==fr&&G!==Pi&&(yt.getTransfer(G)===Rt?(W!==Vn||ee!==Cn)&&Ze("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ke("WebGLTextures: Unsupported texture color space:",G)),_}function we(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(o.width=T.naturalWidth||T.width,o.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(o.width=T.displayWidth,o.height=T.displayHeight):(o.width=T.width,o.height=T.height),o}this.allocateTextureUnit=K,this.resetTextureUnits=q,this.getTextureUnits=N,this.setTextureUnits=X,this.setTexture2D=he,this.setTexture2DArray=Q,this.setTexture3D=re,this.setTextureCube=ce,this.rebindTextures=Te,this.setupRenderTarget=Be,this.updateRenderTargetMipmap=_e,this.updateMultisampleRenderTarget=rt,this.setupDepthRenderbuffer=ue,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=We,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function K0(i,e){function t(n,s=Pi){let r,a=yt.getTransfer(s);if(n===Cn)return i.UNSIGNED_BYTE;if(n===go)return i.UNSIGNED_SHORT_4_4_4_4;if(n===_o)return i.UNSIGNED_SHORT_5_5_5_1;if(n===uc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===dc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===cc)return i.BYTE;if(n===hc)return i.SHORT;if(n===Ys)return i.UNSIGNED_SHORT;if(n===mo)return i.INT;if(n===ii)return i.UNSIGNED_INT;if(n===Hn)return i.FLOAT;if(n===si)return i.HALF_FLOAT;if(n===fc)return i.ALPHA;if(n===pc)return i.RGB;if(n===Vn)return i.RGBA;if(n===di)return i.DEPTH_COMPONENT;if(n===Ji)return i.DEPTH_STENCIL;if(n===xo)return i.RED;if(n===yo)return i.RED_INTEGER;if(n===ji)return i.RG;if(n===vo)return i.RG_INTEGER;if(n===Mo)return i.RGBA_INTEGER;if(n===zr||n===kr||n===Hr||n===Vr)if(a===Rt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===zr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===kr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Vr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===zr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===kr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Hr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Vr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===bo||n===So||n===wo||n===Eo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===bo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===So)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===wo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Eo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===To||n===Ao||n===Ro||n===Co||n===Po||n===Gr||n===Io)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===To||n===Ao)return a===Rt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ro)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Co)return r.COMPRESSED_R11_EAC;if(n===Po)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Gr)return r.COMPRESSED_RG11_EAC;if(n===Io)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Lo||n===Do||n===No||n===Fo||n===Uo||n===Oo||n===Bo||n===zo||n===ko||n===Ho||n===Vo||n===Go||n===Wo||n===Xo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Lo)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Do)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===No)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Fo)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Uo)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Oo)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Bo)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===zo)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ko)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ho)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Vo)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Go)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Wo)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Xo)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===qo||n===Yo||n===$o)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===qo)return a===Rt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Yo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===$o)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Zo||n===Jo||n===Wr||n===jo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Zo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Jo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Wr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===jo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===$s?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Q0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,e_=`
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

}`,Uc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Sr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Fn({vertexShader:Q0,fragmentShader:e_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new at(new Ai(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Oc=class extends Jn{constructor(e,t){super();let n=this,s=null,r=1,a=null,l="local-floor",c=1,o=null,d=null,u=null,h=null,g=null,f=null,v=typeof XRWebGLBinding<"u",m=new Uc,p={},b=t.getContextAttributes(),C=null,M=null,E=[],S=[],P=new Ye,x=null,w=null,I=new dn;I.viewport=new Ht;let U=new dn;U.viewport=new Ht;let k=[I,U],q=new lo,N=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let te=E[$];return te===void 0&&(te=new Bs,E[$]=te),te.getTargetRaySpace()},this.getControllerGrip=function($){let te=E[$];return te===void 0&&(te=new Bs,E[$]=te),te.getGripSpace()},this.getHand=function($){let te=E[$];return te===void 0&&(te=new Bs,E[$]=te),te.getHandSpace()};function K($){let te=S.indexOf($.inputSource);if(te===-1)return;let Me=E[te];Me!==void 0&&(Me.update($.inputSource,$.frame,o||a),Me.dispatchEvent({type:$.type,data:$.inputSource}))}function Z(){s.removeEventListener("select",K),s.removeEventListener("selectstart",K),s.removeEventListener("selectend",K),s.removeEventListener("squeeze",K),s.removeEventListener("squeezestart",K),s.removeEventListener("squeezeend",K),s.removeEventListener("end",Z),s.removeEventListener("inputsourceschange",he);for(let $=0;$<E.length;$++){let te=S[$];te!==null&&(S[$]=null,E[$].disconnect(te))}N=null,X=null,m.reset();for(let $ in p)delete p[$];if(e.setRenderTarget(C),g=null,h=null,u=null,s=null,M=null,Ne.stop(),n.isPresenting=!1,e.setPixelRatio(x),e.setSize(P.width,P.height,!1),w!==null){let $=w.camera;$.fov=w.fov,$.zoom=w.zoom,$.updateProjectionMatrix(),w=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&Ze("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){l=$,n.isPresenting===!0&&Ze("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return o||a},this.setReferenceSpace=function($){o=$},this.getBaseLayer=function(){return h!==null?h:g},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return f},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(C=e.getRenderTarget(),s.addEventListener("select",K),s.addEventListener("selectstart",K),s.addEventListener("selectend",K),s.addEventListener("squeeze",K),s.addEventListener("squeezestart",K),s.addEventListener("squeezeend",K),s.addEventListener("end",Z),s.addEventListener("inputsourceschange",he),b.xrCompatible!==!0&&await t.makeXRCompatible(),x=e.getPixelRatio(),e.getSize(P),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Me=null,Ge=null,ve=null;b.depth&&(ve=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Me=b.stencil?Ji:di,Ge=b.stencil?$s:ii);let J={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:r};u=this.getBinding(),h=u.createProjectionLayer(J),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),M=new Rn(h.textureWidth,h.textureHeight,{format:Vn,type:Cn,depthTexture:new ki(h.textureWidth,h.textureHeight,Ge,void 0,void 0,void 0,void 0,void 0,void 0,Me),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let Me={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,t,Me),s.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),M=new Rn(g.framebufferWidth,g.framebufferHeight,{format:Vn,type:Cn,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),o=null,a=await s.requestReferenceSpace(l),Ne.setContext(s),Ne.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function he($){for(let te=0;te<$.removed.length;te++){let Me=$.removed[te],Ge=S.indexOf(Me);Ge>=0&&(S[Ge]=null,E[Ge].disconnect(Me))}for(let te=0;te<$.added.length;te++){let Me=$.added[te],Ge=S.indexOf(Me);if(Ge===-1){for(let J=0;J<E.length;J++)if(J>=S.length){S.push(Me),Ge=J;break}else if(S[J]===null){S[J]=Me,Ge=J;break}if(Ge===-1)break}let ve=E[Ge];ve&&ve.connect(Me)}}let Q=new D,re=new D;function ce($,te,Me){Q.setFromMatrixPosition(te.matrixWorld),re.setFromMatrixPosition(Me.matrixWorld);let Ge=Q.distanceTo(re),ve=te.projectionMatrix.elements,J=Me.projectionMatrix.elements,oe=ve[14]/(ve[10]-1),ue=ve[14]/(ve[10]+1),Te=(ve[9]+1)/ve[5],Be=(ve[9]-1)/ve[5],_e=(ve[8]-1)/ve[0],nt=(J[8]+1)/J[0],it=oe*_e,rt=oe*nt,lt=Ge/(-_e+nt),We=lt*-_e;if(te.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(We),$.translateZ(lt),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),ve[10]===-1)$.projectionMatrix.copy(te.projectionMatrix),$.projectionMatrixInverse.copy(te.projectionMatrixInverse);else{let R=oe+lt,ke=ue+lt,we=it-We,T=rt+(Ge-We),_=Te*ue/ke*R,G=Be*ue/ke*R;$.projectionMatrix.makePerspective(we,T,_,G,R,ke),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function Pe($,te){te===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(te.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let te=$.near,Me=$.far;m.texture!==null&&(m.depthNear>0&&(te=m.depthNear),m.depthFar>0&&(Me=m.depthFar)),q.near=U.near=I.near=te,q.far=U.far=I.far=Me,(N!==q.near||X!==q.far)&&(s.updateRenderState({depthNear:q.near,depthFar:q.far}),N=q.near,X=q.far),q.layers.mask=$.layers.mask|6,I.layers.mask=q.layers.mask&-5,U.layers.mask=q.layers.mask&-3;let Ge=$.parent,ve=q.cameras;Pe(q,Ge);for(let J=0;J<ve.length;J++)Pe(ve[J],Ge);ve.length===2?ce(q,I,U):q.projectionMatrix.copy(I.projectionMatrix),w===null&&$.isPerspectiveCamera&&(w={camera:$,fov:$.fov,zoom:$.zoom}),Ae($,q,Ge)};function Ae($,te,Me){Me===null?$.matrix.copy(te.matrixWorld):($.matrix.copy(Me.matrixWorld),$.matrix.invert(),$.matrix.multiply(te.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(te.projectionMatrix),$.projectionMatrixInverse.copy(te.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Fs*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return q},this.getFoveation=function(){if(!(h===null&&g===null))return c},this.setFoveation=function($){c=$,h!==null&&(h.fixedFoveation=$),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(q)},this.getCameraTexture=function($){return p[$]};let ot=null;function je($,te){if(d=te.getViewerPose(o||a),f=te,d!==null){let Me=d.views;g!==null&&(e.setRenderTargetFramebuffer(M,g.framebuffer),e.setRenderTarget(M));let Ge=!1;Me.length!==q.cameras.length&&(q.cameras.length=0,Ge=!0);for(let ue=0;ue<Me.length;ue++){let Te=Me[ue],Be=null;if(g!==null)Be=g.getViewport(Te);else{let nt=u.getViewSubImage(h,Te);Be=nt.viewport,ue===0&&(e.setRenderTargetTextures(M,nt.colorTexture,nt.depthStencilTexture),e.setRenderTarget(M))}let _e=k[ue];_e===void 0&&(_e=new dn,_e.layers.enable(ue),_e.viewport=new Ht,k[ue]=_e),_e.matrix.fromArray(Te.transform.matrix),_e.matrix.decompose(_e.position,_e.quaternion,_e.scale),_e.projectionMatrix.fromArray(Te.projectionMatrix),_e.projectionMatrixInverse.copy(_e.projectionMatrix).invert(),_e.viewport.set(Be.x,Be.y,Be.width,Be.height),ue===0&&(q.matrix.copy(_e.matrix),q.matrix.decompose(q.position,q.quaternion,q.scale)),Ge===!0&&q.cameras.push(_e)}let ve=s.enabledFeatures;if(ve&&ve.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=n.getBinding();let ue=u.getDepthInformation(Me[0]);ue&&ue.isValid&&ue.texture&&m.init(ue,s.renderState)}if(ve&&ve.includes("camera-access")&&v){e.state.unbindTexture(),u=n.getBinding();for(let ue=0;ue<Me.length;ue++){let Te=Me[ue].camera;if(Te){let Be=p[Te];Be||(Be=new Sr,p[Te]=Be);let _e=u.getCameraImage(Te);Be.sourceTexture=_e}}}}for(let Me=0;Me<E.length;Me++){let Ge=S[Me],ve=E[Me];Ge!==null&&ve!==void 0&&ve.update(Ge,te,o||a)}ot&&ot($,te),te.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:te}),f=null}let Ne=new zu;Ne.setAnimationLoop(je),this.setAnimationLoop=function($){ot=$},this.dispose=function(){}}},t_=new wt,Xu=new Qe;Xu.set(-1,0,0,0,1,0,0,0,1);function n_(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,yc(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,b,C,M){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),d(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),h(m,p),p.isMeshPhysicalMaterial&&g(m,p,M)):p.isMeshMatcapMaterial?(r(m,p),f(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&l(m,p)):p.isPointsMaterial?c(m,p,b,C):p.isSpriteMaterial?o(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===pn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===pn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let b=e.get(p),C=b.envMap,M=b.envMapRotation;C&&(m.envMap.value=C,m.envMapRotation.value.setFromMatrix4(t_.makeRotationFromEuler(M)).transpose(),C.isCubeTexture&&C.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Xu),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function l(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,b,C){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*b,m.scale.value=C*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function d(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function h(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function g(m,p,b){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===pn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function f(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){let b=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function i_(i,e,t,n){let s={},r={},a=[],l=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,E){let S=E.program;n.uniformBlockBinding(M,S)}function o(M,E){let S=s[M.id];S===void 0&&(m(M),S=d(M),s[M.id]=S,M.addEventListener("dispose",b));let P=E.program;n.updateUBOMapping(M,P);let x=e.render.frame;r[M.id]!==x&&(h(M),r[M.id]=x)}function d(M){let E=u();M.__bindingPointIndex=E;let S=i.createBuffer(),P=M.__size,x=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,P,x),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,E,S),S}function u(){for(let M=0;M<l;M++)if(a.indexOf(M)===-1)return a.push(M),M;return Ke("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(M){let E=s[M.id],S=M.uniforms,P=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let x=0,w=S.length;x<w;x++){let I=S[x];if(Array.isArray(I))for(let U=0,k=I.length;U<k;U++)g(I[U],x,U,P);else g(I,x,0,P)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function g(M,E,S,P){if(v(M,E,S,P)===!0){let x=M.__offset,w=M.value;if(Array.isArray(w)){let I=0;for(let U=0;U<w.length;U++){let k=w[U],q=p(k);f(k,M.__data,I),typeof k!="number"&&typeof k!="boolean"&&!k.isMatrix3&&!ArrayBuffer.isView(k)&&(I+=q.storage/Float32Array.BYTES_PER_ELEMENT)}}else f(w,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,x,M.__data)}}function f(M,E,S){typeof M=="number"||typeof M=="boolean"?E[0]=M:M.isMatrix3?(E[0]=M.elements[0],E[1]=M.elements[1],E[2]=M.elements[2],E[3]=0,E[4]=M.elements[3],E[5]=M.elements[4],E[6]=M.elements[5],E[7]=0,E[8]=M.elements[6],E[9]=M.elements[7],E[10]=M.elements[8],E[11]=0):ArrayBuffer.isView(M)?E.set(new M.constructor(M.buffer,M.byteOffset,E.length)):M.toArray(E,S)}function v(M,E,S,P){let x=M.value,w=E+"_"+S;if(P[w]===void 0)return typeof x=="number"||typeof x=="boolean"?P[w]=x:ArrayBuffer.isView(x)?P[w]=x.slice():P[w]=x.clone(),!0;{let I=P[w];if(typeof x=="number"||typeof x=="boolean"){if(I!==x)return P[w]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(I.equals(x)===!1)return I.copy(x),!0}}return!1}function m(M){let E=M.uniforms,S=0,P=16;for(let w=0,I=E.length;w<I;w++){let U=Array.isArray(E[w])?E[w]:[E[w]];for(let k=0,q=U.length;k<q;k++){let N=U[k],X=Array.isArray(N.value)?N.value:[N.value];for(let K=0,Z=X.length;K<Z;K++){let he=X[K],Q=p(he),re=S%P,ce=re%Q.boundary,Pe=re+ce;S+=ce,Pe!==0&&P-Pe<Q.storage&&(S+=P-Pe),N.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=S,S+=Q.storage}}}let x=S%P;return x>0&&(S+=P-x),M.__size=S,M.__cache={},this}function p(M){let E={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(E.boundary=4,E.storage=4):M.isVector2?(E.boundary=8,E.storage=8):M.isVector3||M.isColor?(E.boundary=16,E.storage=12):M.isVector4?(E.boundary=16,E.storage=16):M.isMatrix3?(E.boundary=48,E.storage=48):M.isMatrix4?(E.boundary=64,E.storage=64):M.isTexture?Ze("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(E.boundary=16,E.storage=M.byteLength):Ze("WebGLRenderer: Unsupported uniform value type.",M),E}function b(M){let E=M.target;E.removeEventListener("dispose",b);let S=a.indexOf(E.__bindingPointIndex);a.splice(S,1),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function C(){for(let M in s)i.deleteBuffer(s[M]);a=[],s={},r={}}return{bind:c,update:o,dispose:C}}var s_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),gi=null;function r_(){return gi===null&&(gi=new yr(s_,16,16,ji,si),gi.name="DFG_LUT",gi.minFilter=fn,gi.magFilter=fn,gi.wrapS=ui,gi.wrapT=ui,gi.generateMipmaps=!1,gi.needsUpdate=!0),gi}var il=class{constructor(e={}){let{canvas:t=hu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:o=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:h=!1,outputBufferType:g=Cn}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;let v=g,m=new Set([Mo,vo,yo]),p=new Set([Cn,ii,Ys,$s,go,_o]),b=new Uint32Array(4),C=new Int32Array(4),M=new D,E=null,S=null,P=[],x=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ni,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,U=!1,k=null,q=null,N=null,X=null;this._outputColorSpace=En;let K=0,Z=0,he=null,Q=-1,re=null,ce=new Ht,Pe=new Ht,Ae=null,ot=new qe(0),je=0,Ne=t.width,$=t.height,te=1,Me=null,Ge=null,ve=new Ht(0,0,Ne,$),J=new Ht(0,0,Ne,$),oe=!1,ue=new zs,Te=!1,Be=!1,_e=new wt,nt=new D,it=new Ht,rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},lt=!1;function We(){return he===null?te:1}let R=n;function ke(y,L){return t.getContext(y,L)}let we,T,_,G,W,ee,de,me,ne,le,Ee,Ve,be,Se,Xe,H,Y,A,ae,j,fe,ge,se;try{let y={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:c,preserveDrawingBuffer:o,powerPreference:d,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"186"}`),t.addEventListener("webglcontextlost",gt,!1),t.addEventListener("webglcontextrestored",ct,!1),t.addEventListener("webglcontextcreationerror",Wt,!1),R===null){let L="webgl2";if(R=ke(L,y),R===null)throw ke(L)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Fe()}catch(y){throw t.removeEventListener("webglcontextlost",gt,!1),t.removeEventListener("webglcontextrestored",ct,!1),t.removeEventListener("webglcontextcreationerror",Wt,!1),Ke("WebGLRenderer: "+y.message),y}function Fe(){we=new dg(R),we.init(),fe=new K0(R,we),T=new ng(R,we,e,fe),_=new J0(R,we),T.reversedDepthBuffer&&h&&_.buffers.depth.setReversed(!0),q=R.createFramebuffer(),N=R.createFramebuffer(),X=R.createFramebuffer(),G=new mg(R),W=new U0,ee=new j0(R,we,_,W,T,fe,G),de=new ug(I),me=new _f(R),ge=new eg(R,me),ne=new fg(R,me,G,ge),le=new _g(R,ne,me,ge,G),A=new gg(R,T,ee),Xe=new ig(W),Ee=new F0(I,de,we,T,ge,Xe),Ve=new n_(I,W),be=new B0,Se=new W0(we),Y=new Qm(I,de,_,le,f,c),H=new Z0(I,le,T),se=new i_(R,G,T,_),ae=new tg(R,we,G),j=new pg(R,we,G),G.programs=Ee.programs,I.capabilities=T,I.extensions=we,I.properties=W,I.renderLists=be,I.shadowMap=H,I.state=_,I.info=G}v!==Cn&&(w=new yg(v,t.width,t.height,l,s,r));let De=new Oc(I,R);this.xr=De,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let y=we.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=we.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return te},this.setPixelRatio=function(y){y!==void 0&&(te=y,this.setSize(Ne,$,!1))},this.getSize=function(y){return y.set(Ne,$)},this.setSize=function(y,L,B=!0){if(De.isPresenting){Ze("WebGLRenderer: Can't change size while VR device is presenting.");return}Ne=y,$=L,t.width=Math.floor(y*te),t.height=Math.floor(L*te),B===!0&&(t.style.width=y+"px",t.style.height=L+"px"),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,y,L)},this.getDrawingBufferSize=function(y){return y.set(Ne*te,$*te).floor()},this.setDrawingBufferSize=function(y,L,B){Ne=y,$=L,te=B,t.width=Math.floor(y*B),t.height=Math.floor(L*B),this.setViewport(0,0,y,L)},this.setEffects=function(y){if(v===Cn){Ke("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let L=0;L<y.length;L++)if(y[L].isOutputPass===!0){Ze("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}w.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(ce)},this.getViewport=function(y){return y.copy(ve)},this.setViewport=function(y,L,B,V){y.isVector4?ve.set(y.x,y.y,y.z,y.w):ve.set(y,L,B,V),_.viewport(ce.copy(ve).multiplyScalar(te).round())},this.getScissor=function(y){return y.copy(J)},this.setScissor=function(y,L,B,V){y.isVector4?J.set(y.x,y.y,y.z,y.w):J.set(y,L,B,V),_.scissor(Pe.copy(J).multiplyScalar(te).round())},this.getScissorTest=function(){return oe},this.setScissorTest=function(y){_.setScissorTest(oe=y)},this.setOpaqueSort=function(y){Me=y},this.setTransparentSort=function(y){Ge=y},this.getClearColor=function(y){return y.copy(Y.getClearColor())},this.setClearColor=function(){Y.setClearColor(...arguments)},this.getClearAlpha=function(){return Y.getClearAlpha()},this.setClearAlpha=function(){Y.setClearAlpha(...arguments)},this.clear=function(y=!0,L=!0,B=!0){let V=0;if(y){let z=!1;if(he!==null){let pe=he.texture.format;z=m.has(pe)}if(z){let pe=he.texture.type,xe=p.has(pe),ye=Y.getClearColor(),Re=Y.getClearAlpha(),Ie=ye.r,He=ye.g,Je=ye.b;xe?(b[0]=Ie,b[1]=He,b[2]=Je,b[3]=Re,R.clearBufferuiv(R.COLOR,0,b)):(C[0]=Ie,C[1]=He,C[2]=Je,C[3]=Re,R.clearBufferiv(R.COLOR,0,C))}else V|=R.COLOR_BUFFER_BIT}L&&(V|=R.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),B&&(V|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&R.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),k=y},this.dispose=function(){t.removeEventListener("webglcontextlost",gt,!1),t.removeEventListener("webglcontextrestored",ct,!1),t.removeEventListener("webglcontextcreationerror",Wt,!1),Y.dispose(),be.dispose(),Se.dispose(),W.dispose(),de.dispose(),le.dispose(),ge.dispose(),se.dispose(),Ee.dispose(),De.dispose(),De.removeEventListener("sessionstart",an),De.removeEventListener("sessionend",Zt),Jt.stop()};function gt(y){y.preventDefault(),gc("WebGLRenderer: Context Lost."),U=!0}function ct(){gc("WebGLRenderer: Context Restored."),U=!1;let y=G.autoReset,L=H.enabled,B=H.autoUpdate,V=H.needsUpdate,z=H.type;Fe(),G.autoReset=y,H.enabled=L,H.autoUpdate=B,H.needsUpdate=V,H.type=z}function Wt(y){Ke("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function zt(y){let L=y.target;L.removeEventListener("dispose",zt),gn(L)}function gn(y){rn(y),W.remove(y)}function rn(y){let L=W.get(y).programs;L!==void 0&&(L.forEach(function(B){Ee.releaseProgram(B)}),y.isShaderMaterial&&Ee.releaseShaderCache(y))}this.renderBufferDirect=function(y,L,B,V,z,pe){L===null&&(L=rt);let xe=z.isMesh&&z.matrixWorld.determinantAffine()<0,ye=et(y,L,B,V,z);_.setMaterial(V,xe);let Re=B.index,Ie=1;if(V.wireframe===!0){if(Re=ne.getWireframeAttribute(B),Re===void 0)return;Ie=2}let He=B.drawRange,Je=B.attributes.position,O=He.start*Ie,Le=(He.start+He.count)*Ie;pe!==null&&(O=Math.max(O,pe.start*Ie),Le=Math.min(Le,(pe.start+pe.count)*Ie)),Re!==null?(O=Math.max(O,0),Le=Math.min(Le,Re.count)):Je!=null&&(O=Math.max(O,0),Le=Math.min(Le,Je.count));let xt=Le-O;if(xt<0||xt===1/0)return;ge.setup(z,V,ye,B,Re);let Tt,It=ae;if(Re!==null&&(Tt=me.get(Re),It=j,It.setIndex(Tt)),z.isMesh)V.wireframe===!0?(_.setLineWidth(V.wireframeLinewidth*We()),It.setMode(R.LINES)):It.setMode(R.TRIANGLES);else if(z.isLine){let _n=V.linewidth;_n===void 0&&(_n=1),_.setLineWidth(_n*We()),z.isLineSegments?It.setMode(R.LINES):z.isLineLoop?It.setMode(R.LINE_LOOP):It.setMode(R.LINE_STRIP)}else z.isPoints?It.setMode(R.POINTS):z.isSprite&&It.setMode(R.TRIANGLES);if(z.isBatchedMesh)if(we.get("WEBGL_multi_draw"))It.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let _n=z._multiDrawStarts,ze=z._multiDrawCounts,Sn=z._multiDrawCount,bt=Re?me.get(Re).bytesPerElement:1,Bn=W.get(V).currentProgram.getUniforms();for(let ci=0;ci<Sn;ci++)Bn.setValue(R,"_gl_DrawID",ci),It.render(_n[ci]/bt,ze[ci])}else if(z.isInstancedMesh)It.renderInstances(O,xt,z.count);else if(B.isInstancedBufferGeometry){let _n=B._maxInstanceCount!==void 0?B._maxInstanceCount:1/0,ze=Math.min(B.instanceCount,_n);It.renderInstances(O,xt,ze)}else It.render(O,xt)};function hn(y,L,B,V){k!==null&&y.isNodeMaterial&&k.setObject(V,y),Te===!0&&Xe.setState(y,B,!1),y.transparent===!0&&y.side===Ot&&y.forceSinglePass===!1?(y.side=pn,y.needsUpdate=!0,vt(y,L,V),y.side=ti,y.needsUpdate=!0,vt(y,L,V),y.side=Ot):vt(y,L,V)}this.compile=function(y,L,B=null){B===null&&(B=y),k!==null&&k.renderStart(y,L,B),S=Se.get(B),S.init(L),x.push(S),B.traverseVisible(function(z){z.isLight&&z.layers.test(L.layers)&&(S.pushLight(z),z.castShadow&&S.pushShadow(z))}),y!==B&&y.traverseVisible(function(z){z.isLight&&z.layers.test(L.layers)&&(S.pushLight(z),z.castShadow&&S.pushShadow(z))}),S.setupLights(),k!==null&&k.updateLights(S.state.lightsArray),Be=this.localClippingEnabled,Te=Xe.init(this.clippingPlanes,Be),Te===!0&&Xe.setGlobalState(this.clippingPlanes,L),k!==null&&H.render(S.state.shadowsArray,B,L);let V=new Set;return y.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let pe=z.material;if(pe)if(Array.isArray(pe))for(let xe=0;xe<pe.length;xe++){let ye=pe[xe];hn(ye,B,L,z),V.add(ye)}else hn(pe,B,L,z),V.add(pe)}),S=x.pop(),k!==null&&k.renderEnd(),V},this.compileAsync=function(y,L,B=null){let V=this.compile(y,L,B);return new Promise(z=>{function pe(){if(V.forEach(function(xe){let Re=W.get(xe).currentProgram;(Re===void 0||Re.isReady())&&V.delete(xe)}),V.size===0){z(y);return}setTimeout(pe,10)}we.get("KHR_parallel_shader_compile")!==null?pe():setTimeout(pe,10)})};let dt=null;function St(y){dt&&dt(y)}function an(){Jt.stop()}function Zt(){Jt.start()}let Jt=new zu;Jt.setAnimationLoop(St),typeof self<"u"&&Jt.setContext(self),this.setAnimationLoop=function(y){dt=y,De.setAnimationLoop(y),y===null?Jt.stop():Jt.start()},De.addEventListener("sessionstart",an),De.addEventListener("sessionend",Zt),this.render=function(y,L){/*__cantus3d__*/if(typeof window!=="undefined"&&window.__cantus3dMount)window.__cantus3dMount(y,L,this);if(L!==void 0&&L.isCamera!==!0){Ke("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;k!==null&&k.renderStart(y,L);let B=De.enabled===!0&&De.isPresenting===!0,V=w!==null&&(he===null||B)&&w.begin(I,he);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),De.enabled===!0&&De.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(De.cameraAutoUpdate===!0&&De.updateCamera(L),L=De.getCamera()),y.isScene===!0&&y.onBeforeRender(I,y,L,he),S=Se.get(y,x.length),S.init(L),S.state.textureUnits=ee.getTextureUnits(),x.push(S),_e.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),ue.setFromProjectionMatrix(_e,Zn,L.reversedDepth),Be=this.localClippingEnabled,Te=Xe.init(this.clippingPlanes,Be),E=be.get(y,P.length),E.init(),P.push(E),De.enabled===!0&&De.isPresenting===!0){let xe=I.xr.getDepthSensingMesh();xe!==null&&ie(xe,L,-1/0,I.sortObjects)}ie(y,L,0,I.sortObjects),E.finish(),k!==null&&k.updateLights(S.state.lightsArray),I.sortObjects===!0&&E.sort(Me,Ge),lt=De.enabled===!1||De.isPresenting===!1||De.hasDepthSensing()===!1,lt&&Y.addToRenderList(E,y),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),Te===!0&&Xe.beginShadows();let z=S.state.shadowsArray;if(H.render(z,y,L),Te===!0&&Xe.endShadows(),(V&&w.hasRenderPass())===!1){let xe=E.opaque,ye=E.transmissive;if(S.setupLights(),L.isArrayCamera){let Re=L.cameras;if(ye.length>0)for(let Ie=0,He=Re.length;Ie<He;Ie++){let Je=Re[Ie];st(xe,ye,y,Je)}lt&&Y.render(y);for(let Ie=0,He=Re.length;Ie<He;Ie++){let Je=Re[Ie];Ue(E,y,Je,Je.viewport)}}else ye.length>0&&st(xe,ye,y,L),lt&&Y.render(y),Ue(E,y,L)}he!==null&&Z===0&&(ee.updateMultisampleRenderTarget(he),ee.updateRenderTargetMipmap(he)),V&&w.end(I),y.isScene===!0&&y.onAfterRender(I,y,L),ge.resetDefaultState(),Q=-1,re=null,x.pop(),x.length>0?(S=x[x.length-1],ee.setTextureUnits(S.state.textureUnits),Te===!0&&Xe.setGlobalState(I.clippingPlanes,S.state.camera)):S=null,P.pop(),P.length>0?E=P[P.length-1]:E=null,k!==null&&k.renderEnd()};function ie(y,L,B,V){if(y.visible===!1)return;if(y.layers.test(L.layers)){if(y.isGroup)B=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(L);else if(y.isLightProbeGrid)S.pushLightProbeGrid(y);else if(y.isLight)S.pushLight(y),y.castShadow&&S.pushShadow(y);else if(y.isSprite){if(!y.frustumCulled||y.intersectsFrustum(ue)){V&&it.setFromMatrixPosition(y.matrixWorld).applyMatrix4(_e);let xe=le.update(y),ye=y.material;ye.visible&&E.push(y,xe,ye,B,it.z,null,L)}}else if((y.isMesh||y.isLine||y.isPoints)&&(!y.frustumCulled||y.intersectsFrustum(ue))){let xe=le.update(y),ye=y.material;if(V&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),it.copy(y.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),it.copy(xe.boundingSphere.center)),it.applyMatrix4(y.matrixWorld).applyMatrix4(_e)),Array.isArray(ye)){let Re=xe.groups;for(let Ie=0,He=Re.length;Ie<He;Ie++){let Je=Re[Ie],O=ye[Je.materialIndex];O&&O.visible&&E.push(y,xe,O,B,it.z,Je,L)}}else ye.visible&&E.push(y,xe,ye,B,it.z,null,L)}}let pe=y.children;for(let xe=0,ye=pe.length;xe<ye;xe++)ie(pe[xe],L,B,V)}function Ue(y,L,B,V){let{opaque:z,transmissive:pe,transparent:xe}=y;S.setupLightsView(B),Te===!0&&Xe.setGlobalState(I.clippingPlanes,B),V&&_.viewport(ce.copy(V)),z.length>0&&Oe(z,L,B),pe.length>0&&Oe(pe,L,B),xe.length>0&&Oe(xe,L,B),_.buffers.depth.setTest(!0),_.buffers.depth.setMask(!0),_.buffers.color.setMask(!0),_.setPolygonOffset(!1)}function st(y,L,B,V){if((B.isScene===!0?B.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[V.id]===void 0){let O=we.has("EXT_color_buffer_half_float")||we.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[V.id]=new Rn(1,1,{generateMipmaps:!0,type:O?si:Cn,minFilter:Zi,samples:Math.max(4,T.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:yt.workingColorSpace})}let pe=S.state.transmissionRenderTarget[V.id],xe=V.viewport||ce;pe.setSize(xe.z*I.transmissionResolutionScale,xe.w*I.transmissionResolutionScale);let ye=I.getRenderTarget(),Re=I.getActiveCubeFace(),Ie=I.getActiveMipmapLevel();I.setRenderTarget(pe),I.getClearColor(ot),je=I.getClearAlpha(),je<1&&I.setClearColor(16777215,.5),I.clear(),lt&&Y.render(B);let He=I.toneMapping;I.toneMapping=ni;let Je=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),S.setupLightsView(V),Te===!0&&Xe.setGlobalState(I.clippingPlanes,V),Oe(y,B,V),ee.updateMultisampleRenderTarget(pe),ee.updateRenderTargetMipmap(pe),we.has("WEBGL_multisampled_render_to_texture")===!1){let O=!1;for(let Le=0,xt=L.length;Le<xt;Le++){let Tt=L[Le],{object:It,geometry:_n,material:ze,group:Sn}=Tt;if(ze.side===Ot&&It.layers.test(V.layers)){let bt=ze.side;ze.side=pn,ze.needsUpdate=!0,_t(It,B,V,_n,ze,Sn),ze.side=bt,ze.needsUpdate=!0,O=!0}}O===!0&&(ee.updateMultisampleRenderTarget(pe),ee.updateRenderTargetMipmap(pe))}I.setRenderTarget(ye,Re,Ie),I.setClearColor(ot,je),Je!==void 0&&(V.viewport=Je),I.toneMapping=He}function Oe(y,L,B){let V=L.isScene===!0?L.overrideMaterial:null;for(let z=0,pe=y.length;z<pe;z++){let xe=y[z],{object:ye,geometry:Re,group:Ie}=xe,He=xe.material;He.allowOverride===!0&&V!==null&&(He=V),ye.layers.test(B.layers)&&_t(ye,L,B,Re,He,Ie)}}function _t(y,L,B,V,z,pe){k!==null&&z.isNodeMaterial&&k.setObject(y,z),y.onBeforeRender(I,L,B,V,z,pe),y.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),z.onBeforeRender(I,L,B,V,y,pe),z.transparent===!0&&z.side===Ot&&z.forceSinglePass===!1?(z.side=pn,z.needsUpdate=!0,I.renderBufferDirect(B,L,V,z,y,pe),z.side=ti,z.needsUpdate=!0,I.renderBufferDirect(B,L,V,z,y,pe),z.side=Ot):I.renderBufferDirect(B,L,V,z,y,pe),y.onAfterRender(I,L,B,V,z,pe)}function vt(y,L,B){L.isScene!==!0&&(L=rt);let V=W.get(y),z=S.state.lights,pe=S.state.shadowsArray,xe=z.state.version,ye=Ee.getParameters(y,z.state,pe,L,B,S.state.lightProbeGridArray),Re=Ee.getProgramCacheKey(ye),Ie=V.programs;V.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?L.environment:null,V.fog=L.fog;let He=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;V.envMap=de.get(y.envMap||V.environment,He),V.envMapRotation=V.environment!==null&&y.envMap===null?L.environmentRotation:y.envMapRotation,Ie===void 0&&(y.addEventListener("dispose",zt),Ie=new Map,V.programs=Ie);let Je=Ie.get(Re);if(Je!==void 0){if(V.currentProgram===Je&&V.lightsStateVersion===xe)return Ft(y,ye),Je}else ye.uniforms=Ee.getUniforms(y),k!==null&&y.isNodeMaterial&&k.build(y,B,ye),y.onBeforeCompile(ye,I),Je=Ee.acquireProgram(ye,Re),Ie.set(Re,Je),V.uniforms=ye.uniforms;let O=V.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(O.clippingPlanes=Xe.uniform),Ft(y,ye),V.needsLights=tt(y),V.lightsStateVersion=xe,V.needsLights&&(O.ambientLightColor.value=z.state.ambient,O.lightProbe.value=z.state.probe,O.sunLights.value=z.state.sun,O.sunLightShadows.value=z.state.sunShadow,O.directionalLights.value=z.state.directional,O.directionalLightShadows.value=z.state.directionalShadow,O.spotLights.value=z.state.spot,O.spotLightShadows.value=z.state.spotShadow,O.rectAreaLights.value=z.state.rectArea,O.ltc_1.value=z.state.rectAreaLTC1,O.ltc_2.value=z.state.rectAreaLTC2,O.pointLights.value=z.state.point,O.pointLightShadows.value=z.state.pointShadow,O.hemisphereLights.value=z.state.hemi,O.sunShadowMatrix.value=z.state.sunShadowMatrix,O.sunShadowCascade.value=z.state.sunShadowCascade,O.directionalShadowMatrix.value=z.state.directionalShadowMatrix,O.spotLightMatrix.value=z.state.spotLightMatrix,O.spotLightMap.value=z.state.spotLightMap,O.pointShadowMatrix.value=z.state.pointShadowMatrix),V.lightProbeGrid=S.state.lightProbeGridArray.length>0,V.currentProgram=Je,V.uniformsList=null,Je}function Pt(y){if(y.uniformsList===null){let L=y.currentProgram.getUniforms();y.uniformsList=Ks.seqWithValue(L.seq,y.uniforms)}return y.uniformsList}function Ft(y,L){let B=W.get(y);B.outputColorSpace=L.outputColorSpace,B.batching=L.batching,B.batchingColor=L.batchingColor,B.instancing=L.instancing,B.instancingColor=L.instancingColor,B.instancingMorph=L.instancingMorph,B.skinning=L.skinning,B.morphTargets=L.morphTargets,B.morphNormals=L.morphNormals,B.morphColors=L.morphColors,B.morphTargetsCount=L.morphTargetsCount,B.numClippingPlanes=L.numClippingPlanes,B.numIntersection=L.numClipIntersection,B.vertexAlphas=L.vertexAlphas,B.vertexTangents=L.vertexTangents,B.toneMapping=L.toneMapping}function un(y,L){if(y.length===0)return null;if(y.length===1)return y[0].texture!==null?y[0]:null;M.setFromMatrixPosition(L.matrixWorld);for(let B=0,V=y.length;B<V;B++){let z=y[B];if(z.texture!==null&&z.boundingBox.containsPoint(M))return z}return null}function et(y,L,B,V,z){L.isScene!==!0&&(L=rt),ee.resetTextureUnits();let pe=L.fog,xe=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?L.environment:null,ye=he===null?I.outputColorSpace:he.isXRRenderTarget===!0?he.texture.colorSpace:yt.workingColorSpace,Re=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Ie=de.get(V.envMap||xe,Re),He=V.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,Je=!!B.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),O=!!B.morphAttributes.position,Le=!!B.morphAttributes.normal,xt=!!B.morphAttributes.color,Tt=ni;V.toneMapped&&(he===null||he.isXRRenderTarget===!0)&&(Tt=I.toneMapping);let It=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,_n=It!==void 0?It.length:0,ze=W.get(V),Sn=S.state.lights;if(Te===!0&&(Be===!0||y!==re)){let Ut=y===re&&V.id===Q;Xe.setState(V,y,Ut)}let bt=!1;V.version===ze.__version?(ze.needsLights&&ze.lightsStateVersion!==Sn.state.version||ze.outputColorSpace!==ye||z.isBatchedMesh&&ze.batching===!1||!z.isBatchedMesh&&ze.batching===!0||z.isBatchedMesh&&ze.batchingColor===!0&&z._colorsTexture===null||z.isBatchedMesh&&ze.batchingColor===!1&&z._colorsTexture!==null||z.isInstancedMesh&&ze.instancing===!1||!z.isInstancedMesh&&ze.instancing===!0||z.isSkinnedMesh&&ze.skinning===!1||!z.isSkinnedMesh&&ze.skinning===!0||z.isInstancedMesh&&ze.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&ze.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&ze.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&ze.instancingMorph===!1&&z.morphTexture!==null||ze.envMap!==Ie||V.fog===!0&&ze.fog!==pe||ze.numClippingPlanes!==void 0&&(ze.numClippingPlanes!==Xe.numPlanes||ze.numIntersection!==Xe.numIntersection)||ze.vertexAlphas!==He||ze.vertexTangents!==Je||ze.morphTargets!==O||ze.morphNormals!==Le||ze.morphColors!==xt||ze.toneMapping!==Tt||ze.morphTargetsCount!==_n||!!ze.lightProbeGrid!=S.state.lightProbeGridArray.length>0)&&(bt=!0):(bt=!0,ze.__version=V.version);let Bn=ze.currentProgram;bt===!0&&(Bn=vt(V,L,z),k&&V.isNodeMaterial&&k.onUpdateProgram(V,Bn,ze));let ci=!1,Ii=!1,fs=!1,Nt=Bn.getUniforms(),Yt=ze.uniforms;if(_.useProgram(Bn.program)&&(ci=!0,Ii=!0,fs=!0),V.id!==Q&&(Q=V.id,Ii=!0),ze.needsLights){let Ut=un(S.state.lightProbeGridArray,z);ze.lightProbeGrid!==Ut&&(ze.lightProbeGrid=Ut,Ii=!0)}if(ci||re!==y){_.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),Nt.setValue(R,"projectionMatrix",y.projectionMatrix),Nt.setValue(R,"viewMatrix",y.matrixWorldInverse);let Di=Nt.map.cameraPosition;Di!==void 0&&Di.setValue(R,nt.setFromMatrixPosition(y.matrixWorld)),T.logarithmicDepthBuffer&&Nt.setValue(R,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&Nt.setValue(R,"isOrthographic",y.isOrthographicCamera===!0),re!==y&&(re=y,Ii=!0,fs=!0)}if(ze.needsLights&&(Sn.state.sunShadowMap.length>0&&Nt.setValue(R,"sunShadowMap",Sn.state.sunShadowMap,ee),Sn.state.directionalShadowMap.length>0&&Nt.setValue(R,"directionalShadowMap",Sn.state.directionalShadowMap,ee),Sn.state.spotShadowMap.length>0&&Nt.setValue(R,"spotShadowMap",Sn.state.spotShadowMap,ee),Sn.state.pointShadowMap.length>0&&Nt.setValue(R,"pointShadowMap",Sn.state.pointShadowMap,ee)),z.isSkinnedMesh){Nt.setOptional(R,z,"bindMatrix"),Nt.setOptional(R,z,"bindMatrixInverse");let Ut=z.skeleton;Ut&&(Ut.boneTexture===null&&Ut.computeBoneTexture(),Nt.setValue(R,"boneTexture",Ut.boneTexture,ee))}z.isBatchedMesh&&(Nt.setOptional(R,z,"batchingTexture"),Nt.setValue(R,"batchingTexture",z._matricesTexture,ee),Nt.setOptional(R,z,"batchingIdTexture"),Nt.setValue(R,"batchingIdTexture",z._indirectTexture,ee),Nt.setOptional(R,z,"batchingColorTexture"),z._colorsTexture!==null&&Nt.setValue(R,"batchingColorTexture",z._colorsTexture,ee));let Li=B.morphAttributes;if((Li.position!==void 0||Li.normal!==void 0||Li.color!==void 0)&&A.update(z,B,Bn),(Ii||ze.receiveShadow!==z.receiveShadow)&&(ze.receiveShadow=z.receiveShadow,Nt.setValue(R,"receiveShadow",z.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&L.environment!==null&&(Yt.envMapIntensity.value=L.environmentIntensity),Yt.dfgLUT!==void 0&&(Yt.dfgLUT.value=r_()),Ii){if(Nt.setValue(R,"toneMappingExposure",I.toneMappingExposure),ze.needsLights&&$e(Yt,fs),pe&&V.fog===!0&&Ve.refreshFogUniforms(Yt,pe),Ve.refreshMaterialUniforms(Yt,V,te,$,S.state.transmissionRenderTarget[y.id]),ze.needsLights&&ze.lightProbeGrid){let Ut=ze.lightProbeGrid;Yt.probesSH.value=Ut.texture,Yt.probesMin.value.copy(Ut.boundingBox.min),Yt.probesMax.value.copy(Ut.boundingBox.max),Yt.probesResolution.value.copy(Ut.resolution)}Ks.upload(R,Pt(ze),Yt,ee)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Ks.upload(R,Pt(ze),Yt,ee),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&Nt.setValue(R,"center",z.center),Nt.setValue(R,"modelViewMatrix",z.modelViewMatrix),Nt.setValue(R,"normalMatrix",z.normalMatrix),Nt.setValue(R,"modelMatrix",z.matrixWorld),V.uniformsGroups!==void 0){let Ut=V.uniformsGroups;for(let Di=0,ps=Ut.length;Di<ps;Di++){let Qc=Ut[Di];se.update(Qc,Bn),se.bind(Qc,Bn)}}return Bn}function $e(y,L){y.ambientLightColor.needsUpdate=L,y.lightProbe.needsUpdate=L,y.sunLights.needsUpdate=L,y.sunLightShadows.needsUpdate=L,y.directionalLights.needsUpdate=L,y.directionalLightShadows.needsUpdate=L,y.pointLights.needsUpdate=L,y.pointLightShadows.needsUpdate=L,y.spotLights.needsUpdate=L,y.spotLightShadows.needsUpdate=L,y.rectAreaLights.needsUpdate=L,y.hemisphereLights.needsUpdate=L}function tt(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return K},this.getActiveMipmapLevel=function(){return Z},this.getRenderTarget=function(){return he},this.setRenderTargetTextures=function(y,L,B){let V=W.get(y);V.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),W.get(y.texture).__webglTexture=L,W.get(y.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:B,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,L){let B=W.get(y);B.__webglFramebuffer=L,B.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(y,L=0,B=0){he=y,K=L,Z=B;let V=null,z=!1,pe=!1;if(y){let ye=W.get(y);if(ye.__useDefaultFramebuffer!==void 0){_.bindFramebuffer(R.FRAMEBUFFER,ye.__webglFramebuffer),ce.copy(y.viewport),Pe.copy(y.scissor),Ae=y.scissorTest,_.viewport(ce),_.scissor(Pe),_.setScissorTest(Ae),Q=-1;return}else if(ye.__webglFramebuffer===void 0)ee.setupRenderTarget(y);else if(ye.__hasExternalTextures)ee.rebindTextures(y,W.get(y.texture).__webglTexture,W.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let He=y.depthTexture;if(ye.__boundDepthTexture!==He){if(He!==null&&W.has(He)&&(y.width!==He.image.width||y.height!==He.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ee.setupDepthRenderbuffer(y)}}let Re=y.texture;(Re.isData3DTexture||Re.isDataArrayTexture||Re.isCompressedArrayTexture)&&(pe=!0);let Ie=W.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Ie[L])?V=Ie[L][B]:V=Ie[L],z=!0):y.samples>0&&ee.useMultisampledRTT(y)===!1?V=W.get(y).__webglMultisampledFramebuffer:Array.isArray(Ie)?V=Ie[B]:V=Ie,ce.copy(y.viewport),Pe.copy(y.scissor),Ae=y.scissorTest}else ce.copy(ve).multiplyScalar(te).floor(),Pe.copy(J).multiplyScalar(te).floor(),Ae=oe;if(B!==0&&(V=q),_.bindFramebuffer(R.FRAMEBUFFER,V)&&_.drawBuffers(y,V),_.viewport(ce),_.scissor(Pe),_.setScissorTest(Ae),z){let ye=W.get(y.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+L,ye.__webglTexture,B)}else if(pe){let ye=L;for(let Re=0;Re<y.textures.length;Re++){let Ie=W.get(y.textures[Re]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+Re,Ie.__webglTexture,B,ye)}}else if(y!==null&&B!==0){let ye=W.get(y.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,ye.__webglTexture,B)}Q=-1};function pt(y){let L=W.get(y);return(L.__readFormat!==y.format||L.__readType!==y.type)&&(L.__readFormat=y.format,L.__readType=y.type,L.__formatReadable=T.textureFormatReadable(y.format),L.__typeReadable=T.textureTypeReadable(y.type)),L}this.readRenderTargetPixels=function(y,L,B,V,z,pe,xe,ye=0){if(!(y&&y.isWebGLRenderTarget)){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Re=W.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&xe!==void 0&&(Re=Re[xe]),Re){_.bindFramebuffer(R.FRAMEBUFFER,Re);try{let Ie=y.textures[ye],He=Ie.format,Je=Ie.type;y.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+ye);let O=pt(Ie);if(O.__formatReadable===!1){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(O.__typeReadable===!1){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=y.width-V&&B>=0&&B<=y.height-z&&R.readPixels(L,B,V,z,fe.convert(He),fe.convert(Je),pe)}finally{let Ie=he!==null?W.get(he).__webglFramebuffer:null;_.bindFramebuffer(R.FRAMEBUFFER,Ie)}}},this.readRenderTargetPixelsAsync=async function(y,L,B,V,z,pe,xe,ye=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Re=W.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&xe!==void 0&&(Re=Re[xe]),Re)if(L>=0&&L<=y.width-V&&B>=0&&B<=y.height-z){_.bindFramebuffer(R.FRAMEBUFFER,Re);let Ie=y.textures[ye],He=Ie.format,Je=Ie.type;y.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+ye);let O=pt(Ie);if(O.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(O.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Le=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,Le),R.bufferData(R.PIXEL_PACK_BUFFER,pe.byteLength,R.STREAM_READ),R.readPixels(L,B,V,z,fe.convert(He),fe.convert(Je),0),R.bindBuffer(R.PIXEL_PACK_BUFFER,null);let xt=he!==null?W.get(he).__webglFramebuffer:null;_.bindFramebuffer(R.FRAMEBUFFER,xt);let Tt=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await du(R,Tt,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,Le),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,pe),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),R.deleteBuffer(Le),R.deleteSync(Tt),pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,L=null,B=0){let V=Math.pow(2,-B),z=Math.floor(y.image.width*V),pe=Math.floor(y.image.height*V),xe=L!==null?L.x:0,ye=L!==null?L.y:0;ee.setTexture2D(y,0),R.copyTexSubImage2D(R.TEXTURE_2D,B,0,0,xe,ye,z,pe),_.unbindTexture()},this.copyTextureToTexture=function(y,L,B=null,V=null,z=0,pe=0){let xe,ye,Re,Ie,He,Je,O,Le,xt,Tt=y.isCompressedTexture?y.mipmaps[pe]:y.image;if(B!==null)xe=B.max.x-B.min.x,ye=B.max.y-B.min.y,Re=B.isBox3?B.max.z-B.min.z:1,Ie=B.min.x,He=B.min.y,Je=B.isBox3?B.min.z:0;else{let Yt=Math.pow(2,-z);xe=Math.floor(Tt.width*Yt),ye=Math.floor(Tt.height*Yt),y.isDataArrayTexture?Re=Tt.depth:y.isData3DTexture?Re=Math.floor(Tt.depth*Yt):Re=1,Ie=0,He=0,Je=0}V!==null?(O=V.x,Le=V.y,xt=V.z):(O=0,Le=0,xt=0);let It=fe.convert(L.format),_n=fe.convert(L.type),ze;L.isData3DTexture?(ee.setTexture3D(L,0),ze=R.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(ee.setTexture2DArray(L,0),ze=R.TEXTURE_2D_ARRAY):(ee.setTexture2D(L,0),ze=R.TEXTURE_2D),_.activeTexture(R.TEXTURE0),_.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,L.flipY),_.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),_.pixelStorei(R.UNPACK_ALIGNMENT,L.unpackAlignment);let Sn=_.getParameter(R.UNPACK_ROW_LENGTH),bt=_.getParameter(R.UNPACK_IMAGE_HEIGHT),Bn=_.getParameter(R.UNPACK_SKIP_PIXELS),ci=_.getParameter(R.UNPACK_SKIP_ROWS),Ii=_.getParameter(R.UNPACK_SKIP_IMAGES);_.pixelStorei(R.UNPACK_ROW_LENGTH,Tt.width),_.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Tt.height),_.pixelStorei(R.UNPACK_SKIP_PIXELS,Ie),_.pixelStorei(R.UNPACK_SKIP_ROWS,He),_.pixelStorei(R.UNPACK_SKIP_IMAGES,Je);let fs=y.isDataArrayTexture||y.isData3DTexture,Nt=L.isDataArrayTexture||L.isData3DTexture;if(y.isDepthTexture){let Yt=W.get(y),Li=W.get(L),Ut=W.get(Yt.__renderTarget),Di=W.get(Li.__renderTarget);_.bindFramebuffer(R.READ_FRAMEBUFFER,Ut.__webglFramebuffer),_.bindFramebuffer(R.DRAW_FRAMEBUFFER,Di.__webglFramebuffer);for(let ps=0;ps<Re;ps++)fs&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,W.get(y).__webglTexture,z,Je+ps),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,W.get(L).__webglTexture,pe,xt+ps)),R.blitFramebuffer(Ie,He,xe,ye,O,Le,xe,ye,R.DEPTH_BUFFER_BIT,R.NEAREST);_.bindFramebuffer(R.READ_FRAMEBUFFER,null),_.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(z!==0||y.isRenderTargetTexture||W.has(y)){let Yt=W.get(y),Li=W.get(L);_.bindFramebuffer(R.READ_FRAMEBUFFER,N),_.bindFramebuffer(R.DRAW_FRAMEBUFFER,X);for(let Ut=0;Ut<Re;Ut++)fs?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Yt.__webglTexture,z,Je+Ut):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Yt.__webglTexture,z),Nt?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Li.__webglTexture,pe,xt+Ut):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Li.__webglTexture,pe),z!==0?R.blitFramebuffer(Ie,He,xe,ye,O,Le,xe,ye,R.COLOR_BUFFER_BIT,R.NEAREST):Nt?R.copyTexSubImage3D(ze,pe,O,Le,xt+Ut,Ie,He,xe,ye):R.copyTexSubImage2D(ze,pe,O,Le,Ie,He,xe,ye);_.bindFramebuffer(R.READ_FRAMEBUFFER,null),_.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else Nt?y.isDataTexture||y.isData3DTexture?R.texSubImage3D(ze,pe,O,Le,xt,xe,ye,Re,It,_n,Tt.data):L.isCompressedArrayTexture?R.compressedTexSubImage3D(ze,pe,O,Le,xt,xe,ye,Re,It,Tt.data):R.texSubImage3D(ze,pe,O,Le,xt,xe,ye,Re,It,_n,Tt):y.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,pe,O,Le,xe,ye,It,_n,Tt.data):y.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,pe,O,Le,Tt.width,Tt.height,It,Tt.data):R.texSubImage2D(R.TEXTURE_2D,pe,O,Le,xe,ye,It,_n,Tt);_.pixelStorei(R.UNPACK_ROW_LENGTH,Sn),_.pixelStorei(R.UNPACK_IMAGE_HEIGHT,bt),_.pixelStorei(R.UNPACK_SKIP_PIXELS,Bn),_.pixelStorei(R.UNPACK_SKIP_ROWS,ci),_.pixelStorei(R.UNPACK_SKIP_IMAGES,Ii),pe===0&&L.generateMipmaps&&R.generateMipmap(ze),_.unbindTexture()},this.initRenderTarget=function(y){W.get(y).__webglFramebuffer===void 0&&ee.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?ee.setTextureCube(y,0):y.isData3DTexture?ee.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?ee.setTexture2DArray(y,0):ee.setTexture2D(y,0),_.unbindTexture()},this.resetState=function(){K=0,Z=0,he=null,_.reset(),ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=yt._getDrawingBufferColorSpace(e),t.unpackColorSpace=yt._getUnpackColorSpace()}};var qu={type:"change"},kc={type:"start"},$u={type:"end"},al=new zi,Yu=new Tn,a_=Math.cos(70*xc.DEG2RAD),sn=new D,Pn=2*Math.PI,Dt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},zc=1e-6,ol=class extends Nr{constructor(e,t=null){super(e,t),this.state=Dt.NONE,this.target=new D,this.cursor=new D,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Xi.ROTATE,MIDDLE:Xi.DOLLY,RIGHT:Xi.PAN},this.touches={ONE:qi.ROTATE,TWO:qi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new D,this._lastQuaternion=new kt,this._lastTargetPosition=new D,this._quat=new kt().setFromUnitVectors(e.up,new D(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Ws,this._sphericalDelta=new Ws,this._scale=1,this._panOffset=new D,this._rotateStart=new Ye,this._rotateEnd=new Ye,this._rotateDelta=new Ye,this._panStart=new Ye,this._panEnd=new Ye,this._panDelta=new Ye,this._dollyStart=new Ye,this._dollyEnd=new Ye,this._dollyDelta=new Ye,this._dollyDirection=new D,this._mouse=new Ye,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=l_.bind(this),this._onPointerDown=o_.bind(this),this._onPointerUp=c_.bind(this),this._onContextMenu=g_.bind(this),this._onMouseWheel=d_.bind(this),this._onKeyDown=f_.bind(this),this._onTouchStart=p_.bind(this),this._onTouchMove=m_.bind(this),this._onMouseDown=h_.bind(this),this._onMouseMove=u_.bind(this),this._interceptControlDown=__.bind(this),this._interceptControlUp=x_.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Dt.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents();let e=this.domElement.getRootNode();e.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),e.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(qu),this.update(),this.state=Dt.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;sn.copy(t).sub(this.target),sn.applyQuaternion(this._quat),this._spherical.setFromVector3(sn),this.autoRotate&&this.state===Dt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Pn:n>Math.PI&&(n-=Pn),s<-Math.PI?s+=Pn:s>Math.PI&&(s-=Pn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(sn.setFromSpherical(this._spherical),sn.applyQuaternion(this._quatInverse),t.copy(this.target).add(sn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let l=sn.length();a=this._clampDistance(l*this._scale);let c=l-a;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){let l=new D(this._mouse.x,this._mouse.y,0);l.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;let o=new D(this._mouse.x,this._mouse.y,0);o.unproject(this.object),this.object.position.sub(o).add(l),this.object.updateMatrixWorld(),a=sn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(al.origin.copy(this.object.position),al.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(al.direction))<a_?this.object.lookAt(this.target):(Yu.setFromNormalAndCoplanarPoint(this.object.up,this.target),al.intersectPlane(Yu,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>zc||8*(1-this._lastQuaternion.dot(this.object.quaternion))>zc||this._lastTargetPosition.distanceToSquared(this.target)>zc?(this.dispatchEvent(qu),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Pn/60*this.autoRotateSpeed*e:Pn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){sn.setFromMatrixColumn(t,0),sn.multiplyScalar(-e),this._panOffset.add(sn)}_panUp(e,t){this.screenSpacePanning===!0?sn.setFromMatrixColumn(t,1):(sn.setFromMatrixColumn(t,0),sn.crossVectors(this.object.up,sn)),sn.multiplyScalar(e),this._panOffset.add(sn)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;sn.copy(s).sub(this.target);let r=sn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,a=n.width,l=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/l)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Pn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Pn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Pn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Pn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Pn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Pn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Pn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Pn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,l=(e.pageY+t.y)*.5;this._updateZoomParameters(a,l)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Ye,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function o_(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function l_(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function c_(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent($u),this.state=Dt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function h_(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Xi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Dt.DOLLY;break;case Xi.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Dt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Dt.ROTATE}break;case Xi.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Dt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Dt.PAN}break;default:this.state=Dt.NONE}this.state!==Dt.NONE&&this.dispatchEvent(kc)}function u_(i){switch(this.state){case Dt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Dt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Dt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function d_(i){this.enabled===!1||this.enableZoom===!1||this.state!==Dt.NONE||(i.preventDefault(),this.dispatchEvent(kc),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent($u))}function f_(i){this.enabled!==!1&&this._handleKeyDown(i)}function p_(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case qi.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=Dt.TOUCH_ROTATE;break;case qi.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=Dt.TOUCH_PAN;break;default:this.state=Dt.NONE}break;case 2:switch(this.touches.TWO){case qi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Dt.TOUCH_DOLLY_PAN;break;case qi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Dt.TOUCH_DOLLY_ROTATE;break;default:this.state=Dt.NONE}break;default:this.state=Dt.NONE}this.state!==Dt.NONE&&this.dispatchEvent(kc)}function m_(i){switch(this._trackPointer(i),this.state){case Dt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Dt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Dt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Dt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Dt.NONE}}function g_(i){this.enabled!==!1&&i.preventDefault()}function __(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function x_(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var ll=class extends as{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new fi;e.deleteAttribute("uv");let t=new ei({side:pn}),n=new ei,s=new Ci(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new at(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new Mr(e,n,6),l=new Kt;l.position.set(-10.906,2.009,1.846),l.rotation.set(0,-.195,0),l.scale.set(2.328,7.905,4.651),l.updateMatrix(),a.setMatrixAt(0,l.matrix),l.position.set(-5.607,-.754,-.758),l.rotation.set(0,.994,0),l.scale.set(1.97,1.534,3.955),l.updateMatrix(),a.setMatrixAt(1,l.matrix),l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),l.updateMatrix(),a.setMatrixAt(2,l.matrix),l.position.set(-2.017,.018,6.124),l.rotation.set(0,.333,0),l.scale.set(2.002,4.566,2.064),l.updateMatrix(),a.setMatrixAt(3,l.matrix),l.position.set(2.291,-.756,-2.621),l.rotation.set(0,-.286,0),l.scale.set(1.546,1.552,1.496),l.updateMatrix(),a.setMatrixAt(4,l.matrix),l.position.set(-2.193,-.369,-5.547),l.rotation.set(0,.516,0),l.scale.set(3.875,3.487,2.986),l.updateMatrix(),a.setMatrixAt(5,l.matrix),this.add(a);let c=new at(e,tr(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let o=new at(e,tr(50));o.position.set(-16.109,18.021,-8.207),o.scale.set(.1,2.425,2.751),this.add(o);let d=new at(e,tr(17));d.position.set(14.904,12.198,-1.832),d.scale.set(.15,4.265,6.331),this.add(d);let u=new at(e,tr(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let h=new at(e,tr(20));h.position.set(3.235,11.486,-12.541),h.scale.set(2.5,2,.1),this.add(h);let g=new at(e,tr(100));g.position.set(0,20,0),g.scale.set(1,.1,1),this.add(g)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function tr(i){return new Rr({color:0,emissive:16777215,emissiveIntensity:i})}var $t=D,y_=Math.PI/180,Ki=i=>i*y_,Mn=(i,e,t)=>Math.min(t,Math.max(e,i)),ri=i=>{let e=Mn(i,0,1);return e*e*e*(e*(e*6-15)+10)},cn=(i,e,t)=>ri((i-e)/(t-e)),cl=[{id:"jaw_4bar",name:"\u4E0B\u988C 17-4PH \u54AC\u5408\u603B\u6210",shortName:"17-4PH \u4E0B\u988C",subsystem:"\u988C\u90E8\u54AC\u5408\u673A\u6784",material:"17-4PH H900 \u4E0D\u9508\u94A2 + 6061 \u56DB\u8FDE\u6746",mass_g:248,cadId:"PX7-JAW-01",draggable:!0,dragHint:"\u4E0A\u4E0B\u62D6\u62FD\u8C03\u8282\u4E0B\u988C\u5F20\u5408\u89D2 (0\xB0\u201336\xB0)",anchorKey:"jaw"},{id:"teeth_array",name:"\u53CC\u6392\u4EFF\u751F\u952F\u9F7F\u9635\u5217",shortName:"\u53CC\u6392\u952F\u9F7F",subsystem:"\u988C\u90E8\u54AC\u5408\u673A\u6784",material:"316L \u5203\u82AF + \u900F\u660E\u590D\u5408\u9F7F\u51A0",mass_g:64,cadId:"PX7-TOOTH-02",draggable:!0,dragHint:"\u62D6\u62FD\u8054\u52A8\u4E0B\u988C\u5F20\u5408\u4E0E\u9F7F\u5217\u556E\u5408",anchorKey:"fang"},{id:"head_shell",name:"\u5934\u90E8\u6D41\u7EBF\u578B\u8010\u538B\u9F3B\u9525\u58F3",shortName:"\u5934\u90E8\u8010\u538B\u58F3",subsystem:"\u8010\u538B\u5916\u58F3\u4E0E\u6C34\u5BC6\u8231",material:"PA12-CF \u78B3\u7EA4\u589E\u5F3A\u5C3C\u9F99 (SLS)",mass_g:312,cadId:"PX7-HEAD-03",draggable:!1,dragHint:"\u6574\u673A\u6D41\u7EBF\u9F3B\u9525\uFF0C\u627F\u53D7\u9A7B\u70B9\u6C34\u52A8\u538B",anchorKey:"brow"},{id:"eye_optical",name:"\u53CC\u76EE\u5149\u5B66\u6F5C\u671B\u955C\u773C\u7EC4",shortName:"\u5149\u5B66\u955C\u773C",subsystem:"\u611F\u77E5\u4E0E\u822A\u7535\u6A21\u5757",material:"\u84DD\u5B9D\u77F3\u5E73\u51F8\u955C + 6061 \u9633\u6781\u955C\u7B52",mass_g:96,cadId:"PX7-EYE-04",draggable:!0,dragHint:"\u5DE6\u53F3\u62D6\u62FD\u5C55\u5F00\u955C\u7EC4\u5149\u8F74\u4E0E\u8679\u819C\u5149\u5708",anchorKey:"iris"},{id:"glass_covers",name:"\u900F\u660E\u805A\u78B3\u9178\u916F\u4FA7\u8231\u76D6\u677F",shortName:"PC \u900F\u660E\u4FA7\u8231",subsystem:"\u8010\u538B\u5916\u58F3\u4E0E\u6C34\u5BC6\u8231",material:"\u5149\u5B66\u7EA7 PC (\u9ED8\u8BA4\u58C1\u539A 4.5 mm)",mass_g:186,cadId:"PX7-PCWIN-05",draggable:!0,dragHint:"\u62D6\u62FD\u5916\u63A8\u5F00\u542F/\u95ED\u5408\u5DE6\u53F3\u900F\u660E\u4FA7\u8231\u76D6\u677F",anchorKey:"flank"},{id:"mech_gears",name:"\u5185\u90E8\u4F20\u52A8\u9F7F\u8F6E\u4E0E\u56DB\u8FDE\u6746\u63A8\u6746",shortName:"\u5185\u90E8\u9F7F\u8F6E\u4F20\u52A8",subsystem:"\u9A71\u52A8\u4E0E\u4F20\u52A8\u7CFB\u7EDF",material:"17-4PH \u6A21\u6570\u9F7F\u8F6E + \u9AD8\u626D\u77E9\u9632\u6C34\u8235\u673A",mass_g:284,cadId:"PX7-GEAR-06",draggable:!0,dragHint:"\u62D6\u62FD\u5C55\u5F00\u4FA7\u8231\u5C55\u793A\u9F7F\u8F6E\u556E\u5408\u4E0E\u63A8\u6746",anchorKey:"gear"},{id:"coils_drive",name:"\u538B\u8231\u7535\u6C60\u5305\u4E0E\u65E0\u5237\u63A8\u8FDB\u6838\u5FC3",shortName:"\u538B\u8231\u7535\u82AF/\u7535\u673A",subsystem:"\u80FD\u6E90\u4E0E\u91CD\u5FC3\u538B\u8231",material:"4S 18650 \u7535\u6C60\u5305 + Ti-6Al-4V \u4E0B\u7F6E\u538B\u8231\u5757",mass_g:468,cadId:"PX7-BATT-07",draggable:!0,dragHint:"\u51B3\u5B9A\u4F4E\u91CD\u5FC3 CG\uFF0C\u63D0\u4F9B 15.8 mm \u6B63\u7A33\u5FC3\u9AD8",anchorKey:"coil"},{id:"hull_core",name:"\u4E2D\u6BB5\u8010\u538B\u4E3B\u8231\u4E0E\u808B\u677F\u9AA8\u67B6",shortName:"\u4E2D\u6BB5\u8010\u538B\u4E3B\u8231",subsystem:"\u8010\u538B\u5916\u58F3\u4E0E\u6C34\u5BC6\u8231",material:"6061-T6 \u94DD\u5408\u91D1 CNC + \u6C1F\u6A61\u80F6 O \u5708",mass_g:342,cadId:"PX7-HULL-08",draggable:!1,dragHint:"\u6838\u5FC3\u6C34\u5BC6\u627F\u538B\u4E3B\u7ED3\u6784 (\u989D\u5B9A 50 m \u6F5C\u6DF1)",anchorKey:"core"},{id:"pec_fins",name:"\u5DE6\u53F3\u80F8\u9CCD\u6C34\u7FFC\u8235\u9762\u603B\u6210",shortName:"\u80F8\u9CCD\u6C34\u7FFC",subsystem:"\u59FF\u6001\u4E0E\u4FEF\u4EF0\u63A7\u5236",material:"T300 \u78B3\u7EA4\u9884\u6D78\u6599 + TPU \u67D4\u6027\u7FFC\u7F18",mass_g:132,cadId:"PX7-PEC-09",draggable:!0,dragHint:"\u4E0A\u4E0B\u62D6\u62FD\u8C03\u8282\u80F8\u9CCD\u4FEF\u4EF0\u89D2 (-30\xB0..+30\xB0) \u5E76\u9A71\u52A8\u6574\u673A\u6F5C\u6D6E",anchorKey:"finHub"},{id:"dorsal_fin",name:"\u80CC\u9CCD\u7A33\u5B9A\u7FFC\u4E0E\u58F0\u5450\u9CCD\u7247",shortName:"\u80CC\u9CCD\u7A33\u5B9A\u7FFC",subsystem:"\u59FF\u6001\u4E0E\u4FEF\u4EF0\u63A7\u5236",material:"PA12-CF \u78B3\u7EA4\u5C3C\u9F99 + 316L \u9501\u56FA\u9500",mass_g:78,cadId:"PX7-DORSAL-10",draggable:!1,dragHint:"\u63D0\u4F9B\u822A\u5411\u504F\u822A\u963B\u5C3C\u4E0E\u4FA7\u503E\u7A33\u5B9A\u6027",anchorKey:"spine"},{id:"stalk_peduncle",name:"\u4E09\u8282\u884C\u6CE2\u5C3E\u67C4\u8235\u673A\u94FE",shortName:"\u884C\u6CE2\u5C3E\u67C4",subsystem:"BCF \u5C3E\u9CCD\u63A8\u8FDB\u7CFB\u7EDF",material:"6061 \u5173\u8282\u58F3 + 3\xD7 \u9AD8\u901F\u9632\u6C34\u4F3A\u670D\u8235\u673A",mass_g:164,cadId:"PX7-STALK-11",draggable:!0,dragHint:"\u5DE6\u53F3\u62D6\u62FD\u5F2F\u66F2\u4E09\u8282\u5C3E\u67C4 (-24\xB0..+24\xB0)",anchorKey:"joint"},{id:"caudal_fin",name:"\u4EFF\u751F\u65B0\u6708\u5F62\u5C3E\u9CCD\u63A8\u8FDB\u9762",shortName:"\u65B0\u6708\u5F62\u5C3E\u9CCD",subsystem:"BCF \u5C3E\u9CCD\u63A8\u8FDB\u7CFB\u7EDF",material:"\u78B3\u7EA4\u9AA8\u67B6 + 85A TPU \u67D4\u6027\u5C3E\u819C",mass_g:86,cadId:"PX7-CAUDAL-12",draggable:!0,dragHint:"\u5DE6\u53F3\u62D6\u62FD\u9A71\u52A8\u5C3E\u9CCD\u884C\u6CE2\u6446\u52A8",anchorKey:"tail"}],Qi=Object.fromEntries(cl.map(i=>[i.id,i]));async function Zu(i){let e=new DecompressionStream("gzip"),t=new Response(i).body.pipeThrough(e);return new Uint8Array(await new Response(t).arrayBuffer())}function Ju(i){let e=new DataView(i.buffer,i.byteOffset,i.byteLength);if(i[0]!==80||i[1]!==88||i[2]!==55||i[3]!==66)throw new Error("Invalid PX7B header");let t=e.getUint32(4,!0),n=JSON.parse(new TextDecoder().decode(i.subarray(8,8+t))),s=8+t+(4-t%4)%4;return{header:n,bin:i.subarray(s)}}function ju(i,e,t,n){let[s,r,a,l,c,o,d,u,h,g,f,v,m]=i,p=new Float32Array(s*3),b=s*3,C=d/t,M=u/t,E=h/t,S=0,P=0,x=0,w=g,I=g+b;for(let Ne=0;Ne<s;Ne++){S=S+(e[w+Ne]<<8|e[I+Ne])&65535,P=P+(e[w+s+Ne]<<8|e[I+s+Ne])&65535,x=x+(e[w+2*s+Ne]<<8|e[I+2*s+Ne])&65535;let $=Ne*3;p[$]=l+S*C,p[$+1]=c+P*M,p[$+2]=o+x*E}let U=new Float32Array(s*3),k=s*2,q=f,N=f+k,X=1/n,K=0,Z=0;for(let Ne=0;Ne<s;Ne++){K=K+(e[q+Ne]<<8|e[N+Ne])&65535,Z=Z+(e[q+s+Ne]<<8|e[N+s+Ne])&65535;let $=(K-n)*X,te=(Z-n)*X,Me=1-Math.abs($)-Math.abs(te);if(Me<0){let J=(1-Math.abs(te))*($>=0?1:-1),oe=(1-Math.abs($))*(te>=0?1:-1);$=J,te=oe}let Ge=Math.hypot($,te,Me)||1,ve=Ne*3;U[ve]=$/Ge,U[ve+1]=te/Ge,U[ve+2]=Me/Ge}let he=new Uint16Array(r),Q=m,re=m+r,ce=0;for(let Ne=0;Ne<r;Ne++)ce=ce+(e[Q+Ne]<<8|e[re+Ne])&65535,he[Ne]=ce;let Pe=new Mt;if(Pe.setAttribute("position",new Ct(p,3)),Pe.setAttribute("normal",new Ct(U,3)),a>0&&v>=0){let Ne=new Float32Array(s*a),$=1/255;for(let te=0;te<Ne.length;te++)Ne[te]=e[v+te]*$;Pe.setAttribute("color",new Ct(Ne,a))}Pe.setIndex(new Ct(he,1)),Pe.boundingBox=new Dn(new $t(l,c,o),new $t(l+d,c+u,o+h));let Ae=l+d*.5,ot=c+u*.5,je=o+h*.5;return Pe.boundingSphere=new jn(new $t(Ae,ot,je),Math.hypot(d,u,h)*.5),Pe}function v_(i,e=.4){let t=new qe(i),n={};return t.getHSL(n),(n.h<.15||n.h>.96)&&n.s>e&&t.setHSL(.455,Math.min(.86,n.s),n.l),t}function M_(){let i=s=>new Ar(s),e=s=>new ei(s),t="#0fb59b",n={shell:i({color:"#ecefe9",roughness:.3,metalness:.04,clearcoat:1,clearcoatRoughness:.06,envMapIntensity:1.15}),shellIn:i({color:"#c8d1cd",roughness:.58,metalness:.06,clearcoat:.25,clearcoatRoughness:.4,side:Ot}),orange:i({color:t,roughness:.28,metalness:.05,clearcoat:1,clearcoatRoughness:.08,envMapIntensity:1.2}),orangeFilm:i({color:t,roughness:.3,metalness:.05,clearcoat:1,clearcoatRoughness:.08,side:Ot,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),graphite:e({color:"#2b343b",roughness:.34,metalness:.76,envMapIntensity:1.25}),gunmetal:e({color:"#58646d",roughness:.26,metalness:.9,envMapIntensity:1.3}),black:i({color:"#14191d",roughness:.3,metalness:.2,clearcoat:.75,clearcoatRoughness:.14}),rubber:e({color:"#1b2024",roughness:.72,metalness:0}),steel:e({color:"#d4dce0",roughness:.18,metalness:.96,envMapIntensity:1.35}),lens:i({color:"#04080b",roughness:.05,metalness:0,clearcoat:1,clearcoatRoughness:.02,envMapIntensity:1.6}),lensGlass:i({color:"#7bc6d4",roughness:.03,metalness:.08,transparent:!0,opacity:.38,ior:1.52,reflectivity:.95,clearcoat:1,clearcoatRoughness:.02,envMapIntensity:2.2,depthWrite:!1}),amber:e({color:"#000000",emissive:new qe("#20e0be"),emissiveIntensity:3.4}),pcb:e({color:"#132a24",roughness:.5,metalness:.14}),glass:i({color:"#e6faf7",roughness:.04,metalness:.06,transparent:!0,opacity:.28,ior:1.586,reflectivity:.95,clearcoat:1,clearcoatRoughness:.02,envMapIntensity:2,depthWrite:!1}),membrane:i({color:"#dff2ef",roughness:.34,metalness:0,transparent:!0,opacity:.36,depthWrite:!1,side:Ot,clearcoat:1,clearcoatRoughness:.05,iridescence:.42,iridescenceIOR:1.33}),rim:i({color:"#d9ece9",roughness:.14,metalness:0,clearcoat:1,clearcoatRoughness:.04,transparent:!0,opacity:.58,depthWrite:!1}),vein:e({color:"#4d5860",roughness:.46,metalness:.28,transparent:!0,opacity:.76}),veinCore:e({color:"#616d76",roughness:.44,metalness:.32}),led:e({color:"#000000",emissive:new qe("#0fb59b"),emissiveIntensity:2.1}),tooth:i({color:"#eef3f2",vertexColors:!0,roughness:.12,metalness:.34,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:2.1}),toothTip:e({color:"#000000",emissive:v_("#ff8a34"),emissiveIntensity:2.2}),fin:i({color:"#dcebe8",roughness:.34,metalness:0,transparent:!0,opacity:.74,depthWrite:!1,side:Ot,clearcoat:1,clearcoatRoughness:.04,iridescence:.42,iridescenceIOR:1.33}),finEdge:i({color:"#ffffff",vertexColors:!0,transparent:!0,depthWrite:!1,side:Ot,emissive:new qe("#0fb59b"),emissiveIntensity:.85,roughness:.3,metalness:0,clearcoat:1,clearcoatRoughness:.06,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),finVein:e({color:"#788890",roughness:.46,metalness:.24,transparent:!0,opacity:.56}),glow:e({color:"#000000",emissive:new qe("#19d2b0"),emissiveIntensity:2.2}),coil:e({color:"#0a1e1a",emissive:new qe("#15cfa9"),emissiveIntensity:2.6,roughness:.35}),bezel:e({color:"#000000",emissive:new qe("#38bdf8"),emissiveIntensity:3.2}),lining:e({color:"#10161a",roughness:.56,metalness:.28,envMapIntensity:.6}),liningDouble:e({color:"#10161a",roughness:.56,metalness:.28,envMapIntensity:.6,side:Ot}),flank:i({color:"#e5faf6",roughness:.05,metalness:.02,transparent:!0,opacity:.24,depthWrite:!1,ior:1.49,thickness:.14,clearcoat:1,clearcoatRoughness:.02,specularIntensity:1,envMapIntensity:1.8,side:Ot}),glint:new Xt({color:"#e6fffb",transparent:!0,opacity:.65,depthWrite:!1}),glintSoft:new Xt({color:"#b7f5ec",transparent:!0,opacity:.24,depthWrite:!1})};for(let s of Object.values(n))s.userData.origSide=s.side,s.clipShadows=!0;return n}function b_(i){let e={};for(let[t,n]of Object.entries(i)){if(n.isMeshBasicMaterial){e[t]=n;continue}if(t==="flank"){e[t]=new ei({color:"#dffaf5",roughness:.08,metalness:.05,transparent:!0,opacity:.2,depthWrite:!1,side:Ot}),e[t].userData.origSide=Ot,e[t].clipShadows=!0;continue}let s=(n.metalness||0)>.5;e[t]=new ei({color:n.color?n.color.clone():new qe("#ffffff"),emissive:n.emissive?n.emissive.clone():new qe(0),emissiveIntensity:n.emissiveIntensity??1,roughness:s?Math.max(.28,n.roughness):n.roughness,metalness:s?.35:n.metalness||0,transparent:!!n.transparent,opacity:n.opacity??1,depthWrite:n.depthWrite??!0,side:n.side??ti,vertexColors:!!n.vertexColors,polygonOffset:!!n.polygonOffset,polygonOffsetFactor:n.polygonOffsetFactor||0,polygonOffsetUnits:n.polygonOffsetUnits||0}),e[t].userData.origSide=e[t].side,e[t].clipShadows=!0}return e}async function Ku(i){let e=await Zu(i),{header:t,bin:n}=Ju(e),{rig:s,geos:r,meshes:a,mats:l,bits:c,nmax:o}=t,d=(1<<c)-1,u=o||1023,h=M_(),g=b_(h),f=s.nodes.map(H=>{let Y;if(H.length>12&&H[12]){let A=H[12];Y=new Ci(A.c,A.i,A.d,A.dc)}else Y=new Lt;return Y.visible=!!H[1],Y.position.set(H[2],H[3],H[4]),Y.quaternion.set(H[5],H[6],H[7],H[8]),Y.scale.set(H[9],H[10],H[11]),Y});for(let H=0;H<f.length;H++){let Y=s.nodes[H][0];Y>=0&&f[Y].add(f[H])}let v=f[0],m=s.ids,p=s.nodes.map(H=>H[0]),b=new Set(m.teeth.map(H=>H[0])),C=new Set(m.glass.map(H=>H[0])),M=new Set(m.mech.map(H=>H[0])),E=new Set(m.coils.map(H=>H[0])),S=new Set(m.eyes),P=new Set([230,234,...m.pecs.map(H=>H[0])]),x=new Set([m.tail,m.tailFan]);function w(H){let Y=H;for(;Y>=0;){if(b.has(Y))return"teeth_array";if(x.has(Y))return"caudal_fin";if(C.has(Y))return"glass_covers";if(M.has(Y))return"mech_gears";if(E.has(Y))return"coils_drive";if(S.has(Y))return"eye_optical";if(P.has(Y))return"pec_fins";if(Y===m.jaw)return"jaw_4bar";if(Y===m.stalk)return"stalk_peduncle";if(Y===m.dorsal)return"dorsal_fin";if(Y===157||Y===m.throat)return"hull_core";if(Y===1)return"head_shell";if(Y===237||Y===241||Y===244)return"hull_core";Y=p[Y]}return"hull_core"}let I=f.map((H,Y)=>w(Y)),U=new Map(cl.map(H=>[H.id,[]])),k=r.map(H=>ju(H,n,d,u)),q="lean",N=[],X=[],K=H=>q==="studio"?h[H]:g[H];for(let[H,Y,A,ae,j]of a){let fe=l[A],ge=I[H],se=new at(k[Y],K(fe));se.userData.matKey=fe,se.userData.tier=1,se.userData.partId=ge,se.userData.ownerId=H,se.castShadow=!!(ae&2),se.receiveShadow=!!(ae&4),se.renderOrder=j,f[H].add(se),X.push(se),U.get(ge)?.push(se)}let Z=f[m.jaw],he=f[m.stalk],Q=f[m.tail],re=f[m.tailFan],ce=f[m.throat],Pe=f[m.kitG],Ae=f[m.dorsal],ot=f[m.spikeG],je=m.brows.map(H=>f[H]),Ne=m.eyes.map(H=>f[H]),$=m.pecs.map(([H,Y])=>({hub:f[H],orient:f[Y]})),te=m.smalls.map(H=>f[H]),Me=m.glass.map(([H,Y])=>({o:f[H],side:Y})),Ge=m.ribs.map(([H,Y,A,ae,j])=>({o:f[H],side:Y,gill:!!A,a:ae,k:j})),ve=m.mech.map(([H,Y,A,ae,j,fe])=>({o:f[H],wheel:f[Y],home:f[H].position.clone(),side:A,rate:ae,out:j,s:fe})),J=m.coils.map(([H,Y,A])=>({o:f[H],side:Y,s:A})),oe=m.plates.map(([H,Y,A,ae])=>({o:f[H],dir:new $t(Y,A,ae)})),ue=m.eyeAxes.map(([H,Y,A])=>new $t(H,Y,A)),Te=m.teeth.map(([H,Y,A,ae,j,fe,ge,se,Fe,De,gt,ct])=>({o:f[H],home:f[H].position.clone(),q0:f[H].quaternion.clone(),out:new $t(Y,A,ae),down:new $t(j,fe,ge),along:se,side:Fe,row:De?"up":"lo",L:gt,spin:ct})),Be={parts:m.eyeRig.parts.map(([H,Y,A,ae])=>({o:f[H],home:f[H].position.clone(),q0:f[H].quaternion.clone(),off:Y,spin:A,s:ae})),extra:f[m.eyeRig.extra],rings:m.eyeRig.rings.map(([H,Y,A])=>[f[H],Y,A]),iris:f[m.eyeRig.iris],blades:m.eyeRig.blades.map(([H,Y])=>({o:f[H],a:Y}))},_e=m.stalkSegs.map(([H,Y,A,ae])=>({g:f[H],p0:f[H].position.clone(),q0:f[H].quaternion.clone(),k:Y,servo:A>=0?f[A]:null,gear:ae>=0?f[ae]:null})),nt=m.debris.map(([H,Y,A,ae,j,fe,ge,se,Fe,De])=>({obj:f[H],home:f[H].position.clone(),q0:f[H].quaternion.clone(),dir:new $t(Y,A,ae),dist:j,axis:new $t(fe,ge,se),ang:Fe,s:De})),it=f[1],rt=f[157],lt=new Map;for(let H of[it,rt,Z,he,Q,re,ce,Pe,Ae,ot,...je,...Ne,...$.map(Y=>Y.hub),...$.map(Y=>Y.orient),...te,...Me.map(Y=>Y.o),...Ge.map(Y=>Y.o),...J.map(Y=>Y.o),...oe.map(Y=>Y.o)])H&&lt.set(H,{p:H.position.clone(),q:H.quaternion.clone(),s:H.scale.clone()});let We=H=>{let Y=lt.get(H);return Y&&(H.position.copy(Y.p),H.quaternion.copy(Y.q),H.scale.copy(Y.s)),H},R=.7,ke=new kt,we=new kt,T=new $t(1,0,0),_=new $t(0,1,0),G=new $t(0,0,1),W=new $t,ee=new $t;function de(H,Y){return H==null?1:Mn(H-(Y-1),0,1)}function me(H){let Y=H.time||0,A=Mn(H.explode||0,0,1),ae=Mn(H.coverOpen||0,0,1),j=Mn(H.stalkExtend||0,0,1),fe=Mn(H.eyeInspect||0,0,1),ge=Mn(H.jawGapeDeg??14,0,36),se=Mn(H.tailSwingDeg??0,-24,24),Fe=Mn(H.pecPitchDeg??0,-30,30),De=Mn(H.caudal_aspect_ratio??3.36,2.4,4.6),gt=Mn(H.tail_amplitude_deg??22,12,32),ct=Mn(H.jaw_lever_ratio??1.41,1.05,1.85),Wt=Mn(H.pc_wall_mm??4.5,2.5,7),zt=Mn(H.pec_span_mm??112,80,150),gn=!!H.swimPlaying,rn=Mn(H.tail_freq_hz??2.6,1,5),hn=H.swimPhase||0,dt=H.overlayStress?.5+.5*Math.sin(Y*5.2):0,St=H.assemblyStep,an=de(St,1),Zt=de(St,2),Jt=de(St,3),ie=de(St,4),Ue=de(St,5),st=de(St,6),Oe=cn(A,.35,1),_t=Math.max(fe,cn(A,.05,.5)),vt=cn(A,0,.45),Pt=Math.max(j,cn(A,.1,.55)),Ft=Math.max(ae,cn(A,0,.5)),un=cn(A,.08,.55),et=cn(A,.12,.62);We(it),St!=null?(it.visible=Jt>.01,it.position.x+=(1-ri(Jt))*1.35):it.visible=!0,We(rt),St!=null?(rt.visible=an>.01,rt.position.y+=(1-ri(an))*.6):rt.visible=!0,We(Z);let $e=ct-1.41;Z.scale.set(1+$e*.38,1+$e*.22,1+$e*.08);let tt=gn?1.2*Math.sin(hn*.5):.45*Math.sin(Y*1.4);Z.rotation.z=-Ki(ge+tt+14*un),Z.position.add(W.set(.16*un+.5*Oe,-.32*un-.32*Oe,0)),St!=null?(Z.visible=Jt>.01,Z.position.add(W.set((1-ri(Jt))*1.45,-(1-ri(Jt))*.75,0))):Z.visible=!0;for(let O of Te){let Le=.06+.3*O.along+(O.row==="up"?.05:0),xt=cn(et,Le,Le+.55);if(O.o.position.copy(O.home),O.o.quaternion.copy(O.q0),xt>0){let Tt=(.26+.16*O.L)*xt*(1+1.25*Oe);ee.crossVectors(O.down,O.out).normalize(),O.o.position.addScaledVector(O.out,Tt).addScaledVector(O.down,.07*xt),O.o.quaternion.setFromAxisAngle(ee,-.42*xt).multiply(ke.setFromAxisAngle(O.down,O.spin*xt))}}if(ce){We(ce).position.add(W.set(.1*Oe,-.35*Oe,0));for(let O of ce.children)O.isPointLight&&(O.intensity=1.4+1.4*dt)}for(let O of Be.parts){let Le=cn(_t,O.s,Math.min(1,O.s+.72));O.o.position.copy(O.home),O.o.quaternion.copy(O.q0),O.o.position.x+=O.off*Le*(1+.5*Oe),O.spin&&O.o.quaternion.premultiply(ke.setFromAxisAngle(T,O.spin*Le*(1+.25*Y)))}Be.extra.visible=_t>.002;let pt=cn(_t,.14,.86);for(let[O,Le,xt]of Be.rings)O.position.x=Le*pt*(1+.45*Oe),O.rotation.x=xt*pt*(1+.25*Y);let y=cn(_t,.5,1);Be.iris.rotation.x=.7*y;for(let O of Be.blades)O.o.rotation.x=O.a+Ki(12+64*y);Ne.forEach((O,Le)=>We(O).position.addScaledVector(ue[Le],.95*Oe)),je.forEach(O=>We(O).position.add(W.set(.1*Oe,.72*Oe,0))),We(ot).position.y+=.85*Oe;let L=zt/112;$.forEach((O,Le)=>{We(O.hub),We(O.orient),O.orient.scale.set(L,.78+.22*L,1);let xt=gn?.14*Math.sin(hn*.85+Le*Math.PI):.03*Math.sin(Y*1.8+Le);O.orient.rotation.x=Ki(-14)+xt,O.orient.rotation.y=Ki(20)+.08*Math.sin(hn*.5+Le),O.orient.rotation.z=Ki(Fe*1.05),O.hub.position.add(W.set(.55*vt-.65*Oe,-.25*vt-.28*Oe,.85*vt+.45*Oe)),St!=null?(O.hub.visible=Ue>.01,O.hub.position.z+=(1-ri(Ue))*1.45):O.hub.visible=!0}),We(he),he.position.x-=.35*Oe,St!=null?(he.visible=ie>.01,he.position.x-=(1-ri(ie))*1.65):he.visible=!0;let B=Ki(se),V=Ki(gt),z=[.16,.24,.32,.38];for(let O of _e){let Le=cn(Pt,O.k*.08,O.k*.08+.5),xt=.16*Le*(1+.55*Oe);O.g.position.copy(O.p0),O.g.position.x-=xt;let Tt=B*(z[O.k]||.25);if(gn){let It=z[O.k]||.25;Tt+=V*It*1.15*Math.sin(hn-O.k*.62)}else Tt+=.02*Math.sin(Y*1.5-O.k*.55);O.g.quaternion.copy(O.q0).multiply(ke.setFromAxisAngle(_,Tt)),O.servo&&(O.servo.visible=Le>.01,O.servo.position.x=xt*.5,O.servo.scale.setScalar(Math.max(.001,Math.min(1,Le*2))),O.gear.rotation.x=Y*(gn?rn*1.6:1.5)*(O.k%2?1:-1))}We(Q);let pe=B*.42;gn?pe+=V*.72*Math.sin(hn-2.45):pe+=.04*Math.sin(Y*1.5-2.1),Q.rotation.y=pe,Q.position.x-=.58*Oe,We(re);let xe=De/3.36,ye=Math.sqrt(xe),Re=1/Math.sqrt(xe);re.scale.set(Re,ye,1),We(Ae),Ae.position.y+=.72*Oe,Ae.rotation.z=(gn?.06*Math.sin(hn):.02*Math.sin(Y*1.3))+.18*Oe,St!=null?(Ae.visible=Ue>.01,Ae.position.y+=(1-ri(Ue))*1.1):Ae.visible=!0,te.forEach((O,Le)=>{We(O),O.position.y-=.58*Oe,O.rotation.z=gn?.14*Math.sin(hn+Le):.04*Math.sin(Y*2.1+Le)});for(let O of oe)We(O.o).position.addScaledVector(O.dir,.48*Oe);let Ie=Mn((Wt-2.5)/4.5,0,1);h.flank&&(h.flank.thickness=.04+Ie*.22,h.flank.opacity=.17+Ie*.22,h.flank.color.setRGB(.95-Ie*.2,.99-Ie*.05,.98-Ie*.05)),g.flank&&(g.flank.opacity=.16+Ie*.2);for(let O of Me){let Le=cn(Ft,0,.65);We(O.o),O.o.position.add(W.set(.05*Le,.32*Le+.28*Oe,(.72*Le+.58*Oe)/R)),O.o.rotation.x=-.24*Le,St!=null?(O.o.visible=st>.01,O.o.position.z+=(1-ri(st))*1.5/R):O.o.visible=!0}for(let O of Ge){let Le=cn(Ft,.12+O.k*.03,.72+O.k*.03);We(O.o),O.gill?O.o.position.add(W.set(.04*Le,.05*Le*Math.cos(O.a),(.28*Le+.65*Oe)/R)):(O.o.rotation.x=-Ki(62)*Le,O.o.position.z+=(.12*Le+.65*Oe)/R)}let He=gn?rn*1.3:.9;for(let O of ve){let Le=cn(Ft,.22+O.s*.6,.85+O.s*.5);O.o.position.copy(O.home),O.o.position.z+=O.out*.65*Le*(1+1.15*Oe)/R,O.wheel.rotation.z=O.rate*Y*He*(1+2.5*Le),St!=null?(O.o.visible=Zt>.01,O.o.position.z+=(1-ri(Zt))*1.35/R):O.o.visible=!0}for(let O of J){let Le=cn(Ft,O.s*.6,O.s*.6+.55);We(O.o),O.o.position.z+=(.22*Le+.75*Oe)/R,O.o.rotation.y=.25*Le*Math.sin(Y*.9+O.s*6),St!=null?(O.o.visible=Zt>.01,O.o.position.z+=(1-ri(Zt))*1.1/R):O.o.visible=!0}let Je=2.6+(gn?rn*.35:0)+dt*1.2;h.coil.emissiveIntensity=Je,g.coil.emissiveIntensity=Je,Pe&&We(Pe).scale.setScalar(1+.1*Oe);for(let O of nt){let Le=Math.pow(cn(A,O.s,.95),.75);O.obj.position.copy(O.home).addScaledVector(O.dir,O.dist*Le),O.obj.quaternion.copy(O.q0).multiply(we.setFromAxisAngle(O.axis,O.ang*Le));let xt=cn(A,O.s*.5,O.s*.5+.08);O.obj.scale.setScalar(Math.max(1e-4,xt)),O.obj.visible=xt>.001&&St==null}}let ne={};for(let[H,[Y,A,ae,j]]of Object.entries(s.anchors))ne[H]={obj:f[Y],at:new $t(A,ae,j)};let le=(H,Y=new $t)=>{let A=ne[H];return A?(A.obj.updateWorldMatrix(!0,!1),Y.copy(A.at).applyMatrix4(A.obj.matrixWorld)):Y.set(.7,.1,0)};function Ee(H,Y=new $t){let A=Qi[H];if(A&&A.anchorKey&&ne[A.anchorKey])return le(A.anchorKey,Y);let ae=U.get(H);if(!ae||!ae.length)return Y.set(.7,.1,0);let j=new Dn;for(let fe of ae)if(fe.updateWorldMatrix(!0,!1),fe.geometry.boundingBox){let ge=fe.geometry.boundingBox.clone().applyMatrix4(fe.matrixWorld);j.union(ge)}return j.getCenter(Y)}function Ve(H){if(q!==H){q=H;for(let Y of X)Y.material=K(Y.userData.matKey)}}let be=!1;function Se(H){N=H||[];let Y=N.length>0,A=Y!==be;be=Y;for(let ae of[h,g])for(let j of Object.values(ae))j.clippingPlanes=N,A&&(j.transparent||(j.side=Y?Ot:j.userData.origSide??ti),j.needsUpdate=!0)}async function Xe(H){let Y=await Zu(H),{header:A,bin:ae}=Ju(Y),j=(1<<A.bits)-1,fe=A.nmax||1023,ge=A.geos.map(rn=>ju(rn,ae,j,fe));for(let[rn,hn,dt,St,an]of A.meshes){let Zt=A.mats[dt],Jt=I[rn]||"hull_core",ie=new at(ge[hn],K(Zt));ie.userData.matKey=Zt,ie.userData.tier=2,ie.userData.partId=Jt,ie.userData.ownerId=rn,ie.castShadow=!!(St&2),ie.receiveShadow=!!(St&4),ie.renderOrder=an,f[rn].add(ie),X.push(ie),U.get(Jt)?.push(ie)}let se=new wt,Fe=new Qe,De=new $t,gt=new $t,ct=new kt,Wt=new $t,zt=new $t,gn=320;for(let[rn,hn,dt,St,an,Zt,Jt]of A.kitGroups||[]){let ie=I[rn]||"hull_core";for(let Ue=0;Ue<dt;Ue+=gn){let st=Math.min(dt,Ue+gn),Oe=ae.subarray(St,St+dt),_t=new Int16Array(ae.buffer,ae.byteOffset+an,dt*3),vt=new Uint16Array(ae.buffer,ae.byteOffset+Zt,dt*3),Pt=new Int8Array(ae.buffer,ae.byteOffset+Jt,dt*4),Ft=0,un=0;for(let z=Ue;z<st;z++){let pe=ge[Oe[z]];Ft+=pe.attributes.position.count,un+=pe.index.count}let et=new Float32Array(Ft*3),$e=new Float32Array(Ft*3),tt=Ft>65535?new Uint32Array(un):new Uint16Array(un),pt=0,y=0;for(let z=Ue;z<st;z++){let pe=ge[Oe[z]];De.set(_t[z]/8e3,_t[dt+z]/8e3,_t[2*dt+z]/8e3),gt.set(vt[z]/16e3,vt[dt+z]/16e3,vt[2*dt+z]/16e3),ct.set(Pt[z]/127,Pt[dt+z]/127,Pt[2*dt+z]/127,Pt[3*dt+z]/127).normalize(),se.compose(De,ct,gt),Fe.getNormalMatrix(se);let xe=pe.attributes.position.array,ye=pe.attributes.normal.array,Re=pe.index.array,Ie=pe.attributes.position.count;for(let He=0;He<Ie;He++){let Je=He*3,O=(pt+He)*3;Wt.set(xe[Je],xe[Je+1],xe[Je+2]).applyMatrix4(se),et[O]=Wt.x,et[O+1]=Wt.y,et[O+2]=Wt.z,zt.set(ye[Je],ye[Je+1],ye[Je+2]).applyMatrix3(Fe).normalize(),$e[O]=zt.x,$e[O+1]=zt.y,$e[O+2]=zt.z}for(let He=0;He<Re.length;He++)tt[y+He]=Re[He]+pt;pt+=Ie,y+=Re.length}let L=new Mt;L.setAttribute("position",new Ct(et,3)),L.setAttribute("normal",new Ct($e,3)),L.setIndex(new Ct(tt,1)),L.computeBoundingBox(),L.computeBoundingSphere();let B=A.mats[hn],V=new at(L,K(B));V.userData.matKey=B,V.userData.tier=2,V.userData.kit=!0,V.userData.partId=ie,V.userData.ownerId=rn,V.castShadow=!1,V.receiveShadow=!0,f[rn].add(V),X.push(V),U.get(ie)?.push(V)}}return N.length>0&&Se(N),X.length}return{root:v,nodes:f,ids:m,handles:{jaw:Z,teeth:Te,stalk:he,stalkSegs:_e,tail:Q,tailFan:re,pecs:$,glass:Me,ribs:Ge,mech:ve,coils:J,plates:oe,brows:je,eyes:Ne,eyeRig:Be,dorsal:Ae,throat:ce,smalls:te,headNode:it,hullNode:rt},M:h,MLean:g,anchors:ne,anchorAt:le,floorY:s.floorY,allMeshes:X,partMeshes:U,getPartWorldCenter:Ee,applyRigPose:me,setMaterialMode:Ve,setClippingPlanes:Se,mountDetailPack:Xe}}var On=(i,e,t)=>Math.min(t,Math.max(e,i)),Zr=[{key:"caudal_aspect_ratio",label:"\u5C3E\u9CCD\u5C55\u5F26\u6BD4 AR",cadName:"CAUDAL_AR",min:2.4,max:4.6,step:.04,def:3.36,unit:"",digits:2,desc:"\u65B0\u6708\u5F62\u5C3E\u9CCD\u5C55\u5F26\u6BD4 H\xB2/S\uFF0C\u76F4\u63A5\u51B3\u5B9A\u6C34\u52A8\u529B\u63A8\u529B\u7CFB\u6570\u4E0E Froude \u6548\u7387"},{key:"tail_amplitude_deg",label:"\u5C3E\u67C4\u884C\u6CE2\u632F\u5E45",cadName:"TAIL_SWEEP_DEG",min:12,max:32,step:1,def:22,unit:"\xB0",digits:0,desc:"\u4E09\u8282\u5C3E\u67C4\u6700\u5927\u884C\u6CE2\u504F\u8F6C\u534A\u89D2\uFF0C\u63A7\u5236\u5C3E\u5C16\u626B\u63A0\u5E45\u503C A \u4E0E Strouhal \u6570"},{key:"jaw_lever_ratio",label:"\u56DB\u8FDE\u6746\u988C\u90E8\u529B\u81C2\u6BD4",cadName:"JAW_4BAR_RATIO",min:1.05,max:1.85,step:.02,def:1.41,unit:":1",digits:2,desc:"\u8235\u673A\u66F2\u67C4\u2014\u4E0B\u988C\u6447\u6746\u673A\u68B0\u589E\u76CA\u6BD4\uFF0C\u5F71\u54CD\u5CF0\u503C\u54AC\u5408\u529B\u4E0E\u94F0\u94FE Von Mises \u5E94\u529B"},{key:"pc_wall_mm",label:"\u900F\u660E PC \u4FA7\u8231\u58C1\u539A",cadName:"PC_HULL_WALL_MM",min:2.5,max:7,step:.1,def:4.5,unit:"mm",digits:1,desc:"\u5149\u5B66\u805A\u78B3\u9178\u916F\u89C2\u7784\u4FA7\u8231\u58C1\u539A\uFF0C\u63A7\u5236 50 m \u9759\u6C34\u538B\u6297\u5C48\u66F2\u5B89\u5168\u7CFB\u6570\u4E0E\u8D28\u91CF"},{key:"pec_span_mm",label:"\u80F8\u9CCD\u6C34\u7FFC\u5355\u4FA7\u5C55\u957F",cadName:"PEC_WING_SPAN_MM",min:80,max:150,step:2,def:112,unit:"mm",digits:0,desc:"\u78B3\u7EA4\u80F8\u9CCD\u6C34\u7FFC\u5355\u4FA7\u8DE8\u5EA6\uFF0C\u63A7\u5236\u4FEF\u4EF0\u4E0B\u6F5C/\u4E0A\u6D6E\u6C34\u52A8\u529B\u77E9\u4E0E\u6EDA\u8F6C\u963B\u5C3C"}],hl=Object.fromEntries(Zr.map(i=>[i.key,i.def])),Hc={tail_freq_hz:2.6,bite_load_n:180,depth_m:30},Vc=null;function ed(i){i&&typeof i=="object"&&(Vc=i)}function Qu(i,e,t){if(!Array.isArray(i)||i.length===0)return null;let n=[...i].filter(s=>Number.isFinite(Number(s[e]))).sort((s,r)=>Number(s[e])-Number(r[e]));if(!n.length)return null;if(t<=Number(n[0][e]))return n[0];if(t>=Number(n[n.length-1][e]))return n[n.length-1];for(let s=0;s<n.length-1;s++){let r=n[s],a=n[s+1],l=Number(r[e]),c=Number(a[e]);if(t>=l&&t<=c){let o=c===l?0:(t-l)/(c-l),d={};for(let u of Object.keys(r)){let h=Number(r[u]),g=Number(a[u]);d[u]=Number.isFinite(h)&&Number.isFinite(g)?h+(g-h)*o:r[u]}return d}}return n[0]}function S_(){let i=Vc;if(!i)return null;let e=i.hydro||i.hydrodynamics||i.cfd||i.bcf||{},t=i.fea||i.jaw_fea||i.structural||i.bite||{},n=i.hydrostatic||i.hull||i.pressure||i.stability||{},s=i.kpis||i.summary||{},r=e.sweep||e.freq_sweep||e.curves||i.hydro_sweep||i.freq_sweep||null,a=t.bite_sweep||t.sweep||t.load_sweep||i.jaw_sweep||i.fea_sweep||null,l=n.sweep||n.depth_sweep||i.depth_sweep||i.hull_sweep||null;return{hydro:e,fea:t,hstat:n,kpis:s,hydroSweep:r,jawSweep:a,depthSweep:l}}function ul(i,e,t={}){let n=On(i.caudal_aspect_ratio??3.36,2.4,4.6),s=On(i.tail_amplitude_deg??22,12,32),r=On(i.jaw_lever_ratio??1.41,1.05,1.85),a=On(i.pc_wall_mm??4.5,2.5,7),l=On(i.pec_span_mm??112,80,150),c=On(e.tail_freq_hz??2.6,1,5),o=On(e.bite_load_n??180,40,220),d=On(e.depth_m??30,0,50),u=S_(),h=Math.pow(n/3.36,.34),g=Math.pow(s/22,.62),f=.9557*(c/3.2),v=.8002*Math.pow(c/3.2,1.98),m=.8002*Math.pow(f/.9557,1.98),p=62.97;if(u?.hydroSweep){let ke=u.hydroSweep[0]?.freq_hz!==void 0?"freq_hz":u.hydroSweep[0]?.tail_freq_hz!==void 0?"tail_freq_hz":"freq",we=Qu(u.hydroSweep,ke,c);if(we){let T=Number(we.speed_ms??we.cruise_speed_ms??we.velocity_ms??we.u_ms),_=Number(we.thrust_n??we.thrust_N??we.mean_thrust_n),G=Number(we.drag_n??we.drag_N),W=Number(we.eta_p_pct??we.froude_eff_pct??we.efficiency_pct??(we.eta_p<=1.05?we.eta_p*100:we.eta_p));Number.isFinite(T)&&T>0&&(f=T),Number.isFinite(_)&&_>0&&(v=_),Number.isFinite(G)&&G>0&&(m=G),Number.isFinite(W)&&W>0&&(p=W)}}else if(u?.kpis){let ke=Number(u.kpis.cruise_speed_ms??u.kpis.speed_ms);Number.isFinite(ke)&&ke>0&&(f=ke*(c/2.6))}let b=+(f*Math.pow(h*g,.52)).toFixed(2),C=.0813*(s/22),M=+On(c*C/Math.max(.18,b),.14,.58).toFixed(3),E=+(v*h*Math.pow(s/22,1.18)).toFixed(2),S=+(m*Math.pow(b/Math.max(.15,f),1.88)*(1+(l-112)*8e-4)).toFixed(2),P=Math.abs(M-.285)*42,x=+On(p+(n-3.36)*2.8-P,42,86).toFixed(1),w=1170,I=265.78;if(u?.fea){let ke=Number(u.fea.yield_mpa??u.fea.sigma_y_mpa??u.fea.yield_strength_mpa);Number.isFinite(ke)&&ke>100&&(w=ke);let we=Number(u.fea.sf_180n??u.fea.safety_factor??u.kpis?.jaw_sf),T=Number(u.fea.von_mises_mpa??u.fea.peak_vm_mpa??u.fea.max_stress_mpa);Number.isFinite(T)&&T>10?I=T:Number.isFinite(we)&&we>.5&&(I=w/we)}let U=I*(o/180);if(u?.jawSweep){let ke=u.jawSweep[0]?.load_n!==void 0?"load_n":u.jawSweep[0]?.bite_load_n!==void 0?"bite_load_n":"force_n",we=Qu(u.jawSweep,ke,o);if(we){let T=Number(we.von_mises_mpa??we.peak_vm_mpa??we.stress_mpa);Number.isFinite(T)&&T>1&&(U=T)}}let k=+(180*(r/1.41)).toFixed(1),q=+(U*Math.pow(r/1.41,.72)).toFixed(1),N=+(w/Math.max(1,q)).toFixed(2),Z=+(998.2*9.80665*d/1e6).toFixed(3),he=65,Q=8.17;if(u?.hstat){let ke=Number(u.hstat.pc_yield_mpa??u.hstat.yield_mpa);Number.isFinite(ke)&&ke>20&&(he=ke);let we=Number(u.hstat.pc_stress_50m_mpa??u.hstat.max_stress_mpa);Number.isFinite(we)&&we>1&&(Q=we)}let re=Math.pow(4.5/a,1.82),ce=+Math.max(.2,Q*(d/50)*re).toFixed(2),Pe=+Math.min(99,he/Math.max(.2,ce)).toFixed(2),Ae=+(Q*re).toFixed(2),ot=+(he/Math.max(.5,Ae)).toFixed(2),je=15.8;if(u?.hstat){let ke=Number(u.hstat.bg_mm??u.hstat.metacentric_bg_mm??u.kpis?.bg_mm);Number.isFinite(ke)&&ke>1&&(je=ke)}let Ne=(a-4.5)*34.5,$=(l-112)*.82,te=(r-1.41)*42,Me=(n-3.36)*14,Ge=+(2460+Ne+$+te+Me).toFixed(1),ve=2460,J=+(ve-Ge).toFixed(1),oe=+On(je-Ne*.008+te*.012-Math.abs(l-112)*.004,9.5,22).toFixed(1),ue=t.jawGapeDeg??14,Te=Math.abs(t.tailSwingDeg??0),Be=Math.abs(t.pecPitchDeg??0),_e=+(1.6+ue*.92).toFixed(1),nt=+On(6.8-Te*.14,2.2,6.8).toFixed(1),it=+On(8.5-Be*.15,3.1,8.5).toFixed(1),rt=+Math.min(_e,nt,it).toFixed(1),lt=+Math.min(N,d>0?Pe:ot).toFixed(2),We=N<2||ot<2||d>0&&Pe<2,R=!We&&(N<2.5||ot<2.5);return{cruiseSpeedMs:b,thrustN:E,dragN:S,strouhal:M,froudeEffPct:x,peakBiteCapacityN:k,jawVonMisesMPa:q,jawSF:N,jawYieldMPa:w,hydroPressureMPa:Z,hullStressMPa:ce,hullSFAtCurrentDepth:Pe,hullStress50m:Ae,hullSF50m:ot,totalMassG:Ge,displacedWaterG:ve,netBuoyancyG:J,bgMm:oe,bvhCollisions:0,minClearanceMm:rt,activeMinSF:lt,overload:We,warning:R,solverBacked:!!Vc}}function td(i){let e=[];for(let t=0;t<=16;t++){let n=+(1+t*.25).toFixed(2),s=ul(i,{tail_freq_hz:n,bite_load_n:180,depth_m:30});e.push({freqHz:n,thrustN:s.thrustN,dragN:s.dragN,speedMs:s.cruiseSpeedMs,etaPct:s.froudeEffPct,st:s.strouhal})}return e}var mt=D,ai=(i,e,t)=>Math.min(t,Math.max(e,i));function nd(i,e=new qe){let t=ai(i,0,1);if(t<.25){let n=t/.25;e.setRGB(.08+.04*n,.32+.48*n,.85+.12*n)}else if(t<.52){let n=(t-.25)/.27;e.setRGB(.12-.02*n,.8+.1*n,.97-.52*n)}else if(t<.78){let n=(t-.52)/.26;e.setRGB(.1+.86*n,.9-.22*n,.45-.36*n)}else{let n=(t-.78)/.22;e.setRGB(.96-.02*n,.68-.5*n,.09+.12*n)}return e}function id({scene:i,assemblyGroup:e,rig:t}){let n=new Lt;n.name="PX7Overlays",e.add(n);let s=new Lt;s.renderOrder=20,i.add(s);let r=new WeakMap,a=new Vt({color:1435328,transparent:!0,opacity:.92,depthTest:!0,depthWrite:!1}),l=new Vt({color:16777215,transparent:!0,opacity:.28,depthTest:!1,depthWrite:!1}),c=[],o=null;function d(ie){if(ie===o)return;for(o=ie;s.children.length;)s.remove(s.children[0]);if(c=[],!ie)return;let st=(t.partMeshes.get(ie)||[]).filter(Oe=>!Oe.userData.kit&&Oe.geometry&&Oe.geometry.attributes?.position?.count>8).slice(0,36);for(let Oe of st){let _t=r.get(Oe.geometry);_t||(_t=new Hi(Oe.geometry,26),r.set(Oe.geometry,_t));let vt=new Qn(_t,a),Pt=new Qn(_t,l);vt.matrixAutoUpdate=!1,Pt.matrixAutoUpdate=!1,vt.frustumCulled=!1,Pt.frustumCulled=!1,s.add(vt,Pt),c.push({mesh:Oe,lineMain:vt,lineGhost:Pt})}}function u(){if(c.length)for(let ie of c){ie.mesh.updateWorldMatrix(!0,!1);let Ue=ie.mesh.visible;ie.lineMain.visible=Ue,ie.lineGhost.visible=Ue,Ue&&(ie.lineMain.matrix.copy(ie.mesh.matrixWorld),ie.lineGhost.matrix.copy(ie.mesh.matrixWorld))}}let h=new Lt;n.add(h);let g=new Lt;h.add(g);let f=9,v=new Float32Array(f*3),m=new Mt;m.setAttribute("position",new Ct(v,3));let p=new Nn(m,new Vt({color:1435328,transparent:!0,opacity:.96,depthTest:!1}));p.renderOrder=15,g.add(p);let b=[],C=new Ri(.055,12,10),M=new Xt({color:3718648,transparent:!0,opacity:.95,depthTest:!1}),E=new Xt({color:1435328,transparent:!0,opacity:.98,depthTest:!1});for(let ie=0;ie<f;ie++){let Ue=new at(C,ie>=3&&ie<=7?E:M);Ue.renderOrder=16,g.add(Ue),b.push(Ue)}let S=new Mt,P=new Float32Array(18);S.setAttribute("position",new Ct(P,3));let x=new Qn(S,new Vt({color:3718648,transparent:!0,opacity:.85,depthTest:!1}));x.renderOrder=15,g.add(x);let w=new Lt;n.add(w);let I=new Float32Array(30),U=new Mt;U.setAttribute("position",new Ct(I,3));let k=new Qn(U,new Vt({color:16096779,transparent:!0,opacity:.95,depthTest:!1}));k.renderOrder=17,w.add(k);let q=new Ri(.042,10,8),N=new Xt({color:16707722,depthTest:!1}),X=Array.from({length:5},()=>{let ie=new at(q,N);return ie.renderOrder=18,w.add(ie),ie}),K=new pi(new mt(0,1,0),new mt(-1.05,-.45,0),.55,15680580,.16,.11);K.renderOrder=18,w.add(K);let Z=new Lt;h.add(Z);let he=new Vt({color:2278750,transparent:!0,opacity:.42,depthWrite:!1}),Q=[{pos:[-.62,.42,0],size:[1.15,1.08,1.12]},{pos:[-.66,-.46,0],size:[1.35,.82,.96]},{pos:[.64,.1,0],size:[1.95,1.72,1.24]},{pos:[.46,-.58,.8],size:[1.05,.55,.65]},{pos:[.46,-.58,-.8],size:[1.05,.55,.65]},{pos:[2.25,.1,0],size:[1.45,2.25,.46]}];for(let ie of Q){let Ue=new fi(ie.size[0],ie.size[1],ie.size[2]),st=new Hi(Ue);Ue.dispose();let Oe=new Qn(st,he);Oe.position.set(ie.pos[0],ie.pos[1],ie.pos[2]),Z.add(Oe)}let re=new Lt;n.add(re);let ce=new at(new Er(.11,0),new Xt({color:3718648,transparent:!0,opacity:.95,depthTest:!1})),Pe=new at(new Ri(.1,14,12),new Xt({color:16096779,transparent:!0,opacity:.95,depthTest:!1})),Ae=new Ti(new Mt().setFromPoints(Array.from({length:24},(ie,Ue)=>{let st=Ue/24*Math.PI*2;return new mt(Math.cos(st)*.17,0,Math.sin(st)*.17)})),new Vt({color:3718648,transparent:!0,opacity:.7,depthTest:!1})),ot=new Ti(new Mt().setFromPoints(Array.from({length:24},(ie,Ue)=>{let st=Ue/24*Math.PI*2;return new mt(Math.cos(st)*.16,0,Math.sin(st)*.16)})),new Vt({color:16096779,transparent:!0,opacity:.7,depthTest:!1})),je=new Mt().setFromPoints([new mt(0,0,0),new mt(0,-.35,0)]),Ne=new Nn(je,new Vt({color:15463665,transparent:!0,opacity:.9,depthTest:!1})),$=new pi(new mt(0,1,0),new mt(.56,.28,0),.78,3718648,.18,.11),te=new pi(new mt(0,-1,0),new mt(.56,-.06,0),.78,16096779,.18,.11);[ce,Pe,Ae,ot,Ne,$,te].forEach(ie=>{ie.renderOrder=19,re.add(ie)});let Me=new Lt;n.add(Me);let Ge=7,ve=32,J=[];for(let ie=0;ie<Ge;ie++){let Ue=(ie/(Ge-1)-.5)*1.85,st=(ie%2===0?1:-1)*.08*(1-Math.abs(Ue)*.45),Oe=new Float32Array(ve*3),_t=new Float32Array(ve*3),vt=new Mt;vt.setAttribute("position",new Ct(Oe,3)),vt.setAttribute("color",new Ct(_t,3));let Pt=new Vt({vertexColors:!0,transparent:!0,opacity:.85,blending:qs,depthWrite:!1}),Ft=new Nn(vt,Pt);Me.add(Ft),J.push({line:Ft,geo:vt,yOff:Ue,zOff:st,idx:ie})}let oe=6,ue=[],Te=new Hs(.32,.016,8,28);for(let ie=0;ie<oe;ie++){let Ue=new Xt({color:ie%2===0?1435328:3718648,transparent:!0,opacity:.5,blending:qs,depthWrite:!1}),st=new at(Te,Ue);Me.add(st),ue.push({mesh:st,mat:Ue,sign:ie%2===0?1:-1,slot:ie})}let Be=new Lt;n.add(Be);let _e=new pi(new mt(0,-1,0),new mt(.45,-.58,.82),.72,3718648,.18,.11),nt=new pi(new mt(0,-1,0),new mt(.45,-.58,-.82),.72,3718648,.18,.11),it=Array.from({length:24},(ie,Ue)=>{let st=(-32+Ue/23*64)*(Math.PI/180);return new mt(-1.62*Math.cos(st)+.15,-1.62*Math.sin(st),0)}),rt=new Nn(new Mt().setFromPoints(it),new Vt({color:3718648,transparent:!0,opacity:.65}));Be.add(_e,nt,rt);let lt=new Lt;t.handles.jaw.add(lt);let We=new Ri(.62,28,18),R=We.attributes.position,ke=new Float32Array(R.count*3),we=new Float32Array(R.count);for(let ie=0;ie<R.count;ie++){let Ue=R.getX(ie)/.62,st=R.getY(ie)/.62,Oe=R.getZ(ie)/.62,_t=.28+Ue*.66,vt=ai(1.06-Ue*.34,.48,1.15),Pt=-.22+st*.25*vt,Ft=Oe*.52*vt;R.setXYZ(ie,_t,Pt,Ft);let un=Math.hypot((_t-.02)*1.4,(Pt+.06)*2.2,(Math.abs(Ft)-.34)*1.8),et=Math.hypot((_t-.45)*1.6,(Pt+.24)*2.5,(Math.abs(Ft)-.28)*1.9),$e=Math.hypot((_t-.82)*1.8,(Pt+.14)*2.4,(Math.abs(Ft)-.25)*1.8);we[ie]=ai(.98*Math.exp(-un*un*2.4)+.72*Math.exp(-et*et*2.6)+.52*Math.exp(-$e*$e*2.5)+.1,.06,1)}We.setAttribute("color",new Ct(ke,3)),We.computeVertexNormals();let T=new at(We,new Xt({vertexColors:!0,transparent:!0,opacity:.54,side:Ot,depthWrite:!1,blending:Yi})),_=new at(We,new Xt({vertexColors:!0,wireframe:!0,transparent:!0,opacity:.26,depthWrite:!1}));lt.add(T,_);let G=new Lt;n.add(G);let W=new Ri(.95,32,22),ee=W.attributes.position,de=new Float32Array(ee.count*3),me=new Float32Array(ee.count);for(let ie=0;ie<ee.count;ie++){let Ue=ee.getX(ie)/.95,st=ee.getY(ie)/.95,Oe=ee.getZ(ie)/.95,_t=.65+Ue*.92,vt=.1+st*.88*(1-.16*Ue*Ue),Pt=Oe*.68*(1-.22*Ue*Ue);ee.setXYZ(ie,_t,vt,Pt);let Ft=Math.pow(Math.abs(Oe),1.4)*Math.exp(-Ue*Ue*1.4-st*st*1.5);me[ie]=ai(.24+.76*Ft,.18,1)}W.setAttribute("color",new Ct(de,3)),W.computeVertexNormals();let ne=new at(W,new Xt({vertexColors:!0,transparent:!0,opacity:.42,side:Ot,depthWrite:!1}));G.add(ne);let le=[],Ee=[[.2,.35],[.68,.42],[1.12,.28],[.2,-.2],[.68,-.22],[1.12,-.15]];for(let ie of[-1,1])for(let[Ue,st]of Ee){let Oe=new mt(Ue,st,ie*1.18),_t=new mt(0,0,-ie),vt=new pi(_t,Oe,.42,3718648,.12,.08);G.add(vt),le.push({arr:vt,side:ie,ax:Ue,ay:st})}let Ve=new Lt;n.add(Ve);let be=new Mt,Se=new Float32Array(99);be.setAttribute("position",new Ct(Se,3));let Xe=new Nn(be,new Vt({color:1029531,transparent:!0,opacity:.78}));Ve.add(Xe);let H=new Hs(.62,.022,10,48),Y=new Xt({color:3718648,transparent:!0,opacity:.6}),A=new at(H,Y);A.position.set(.68,.1,.64),A.scale.set(1.18,1.32,1),Ve.add(A);let ae=new Lt;i.add(ae);let j=new Ai(4.2,3.2),fe=new at(j,new Xt({color:1029531,transparent:!0,opacity:.08,side:Ot,depthWrite:!1})),ge=new Qn(new Hi(j),new Vt({color:1435328,transparent:!0,opacity:.9}));ae.add(fe,ge),ae.visible=!1;let se=new Lt;n.add(se);let Fe=new at(new Ai(4.6,2.4),new Xt({color:3718648,transparent:!0,opacity:.12,side:Ot,depthWrite:!1}));Fe.rotation.x=-Math.PI/2;let De=new Qn(new Hi(new Ai(4.6,2.4)),new Vt({color:3718648,transparent:!0,opacity:.88}));De.rotation.x=-Math.PI/2;let gt=new Lt,ct=[];for(let ie=0;ie<18;ie++){let Ue=ie/17,st=-1.15+Ue*2.45,Oe=1.65*Math.sin(ai(Ue*Math.PI,.14,Math.PI-.14)),_t=.62*Math.sin(ai(Ue*Math.PI,.14,Math.PI-.14)),vt=Array.from({length:36},(Ft,un)=>{let et=un/36*Math.PI*2;return new mt(.55+Math.cos(et)*Oe,st,Math.sin(et)*_t)}),Pt=new Ti(new Mt().setFromPoints(vt),new Vt({color:1435328,transparent:!0,opacity:.68}));gt.add(Pt),ct.push({loop:Pt,frac:Ue})}se.add(Fe,De,gt),se.visible=!1;let Wt=new Lt;n.add(Wt);let zt=[];for(let ie=0;ie<5;ie++){let Ue=-.82+ie*.21,st=.68-ie*.05;for(let Oe=0;Oe<=36;Oe++){let _t=Oe/36*Math.PI*1.45-Math.PI*.72;zt.push(new mt(-.55-Math.cos(_t)*st*1.25,Ue,Math.sin(_t)*st*.85))}}let gn=new Nn(new Mt().setFromPoints(zt),new Vt({color:2278750,transparent:!0,opacity:.86})),rn=new at(new ks(.032,.024,.55,12),new Xt({color:16096779,transparent:!0,opacity:.94}));Wt.add(gn,rn),Wt.visible=!1;let hn=new wt,dt=new mt,St=new mt,an=new qe;function Zt(ie,Ue=new mt){return Ue.copy(ie).applyMatrix4(hn)}function Jt(ie,Ue){let st=ie.time||0;e.updateWorldMatrix(!0,!0),hn.copy(e.matrixWorld).invert(),u();let Oe=ie.avatarSkeleton,_t=ie.avatarProxy,vt=ie.avatarStability,Pt=Oe||ie.coverOpen>.3||ie.overlayStress;if(h.visible=Oe||_t,g.visible=Oe,Z.visible=_t,w.visible=Pt,re.visible=vt,Oe){let et=[t.anchorAt("brow",dt).clone(),t.anchorAt("core",dt).clone(),t.handles.stalk.getWorldPosition(dt).clone(),t.handles.stalkSegs[0].g.getWorldPosition(dt).clone(),t.handles.stalkSegs[1].g.getWorldPosition(dt).clone(),t.handles.stalkSegs[2].g.getWorldPosition(dt).clone(),t.handles.stalkSegs[3].g.getWorldPosition(dt).clone(),t.handles.tail.getWorldPosition(dt).clone(),t.anchorAt("tail",dt).clone()];for(let B=0;B<f;B++)Zt(et[B],St),B<2&&(St.z=0),v[B*3]=St.x,v[B*3+1]=St.y,v[B*3+2]=St.z,b[B].position.copy(St);m.attributes.position.needsUpdate=!0;let $e=b[1].position,tt=Zt(t.handles.pecs[0].hub.getWorldPosition(dt),new mt),pt=Zt(t.handles.pecs[1].hub.getWorldPosition(dt),new mt),y=Zt(t.handles.jaw.getWorldPosition(dt),new mt),L=[$e,tt,$e,pt,$e,y];for(let B=0;B<L.length;B++)P[B*3]=L[B].x,P[B*3+1]=L[B].y,P[B*3+2]=L[B].z;S.attributes.position.needsUpdate=!0}if(Pt){let et=Zt(t.handles.jaw.getWorldPosition(dt),new mt),$e=new mt(et.x+.56,et.y+.24,.34),tt=new mt(et.x,et.y,.34),pt=(ie.jaw_lever_ratio??1.41)/1.41,y=(ie.jawGapeDeg??14)*(Math.PI/180),L=.55-y*1.45,B=.24*pt,V=new mt($e.x+Math.cos(L)*B,$e.y+Math.sin(L)*B,.34),z=.32*pt,pe=-Math.PI*.68-y,xe=new mt(tt.x+Math.cos(pe)*z,tt.y+Math.sin(pe)*z,.34),ye=Zt(t.anchorAt("fang",dt),new mt),Re=[$e,tt,$e,V,V,xe,tt,xe,xe,ye];for(let He=0;He<Re.length;He++)I[He*3]=Re[He].x,I[He*3+1]=Re[He].y,I[He*3+2]=Re[He].z;U.attributes.position.needsUpdate=!0,[$e,V,xe,tt,ye].forEach((He,Je)=>X[Je].position.copy(He));let Ie=.28+(ie.bite_load_n??180)/220*.58;K.position.copy(ye),K.setDirection(new mt(.22,.97,0).normalize()),K.setLength(Ie,.15,.1),K.setColor(Ue.jawSF<2.2?15680580:16096779)}if(vt){let et=(Ue.bgMm??15.8)/15.8,$e=new mt(.56,.28,0),tt=new mt(.56,.28-.36*et,0);ce.position.copy($e),Ae.position.copy($e),Pe.position.copy(tt),ot.position.copy(tt);let pt=je.attributes.position;pt.setXYZ(0,$e.x,$e.y,$e.z),pt.setXYZ(1,tt.x,tt.y,tt.z),pt.needsUpdate=!0;let y=e.quaternion.clone().invert(),L=new mt(0,1,0).applyQuaternion(y).normalize(),B=L.clone().negate();$.position.copy($e),$.setDirection(L),te.position.copy(tt),te.setDirection(B)}if(Me.visible=!!ie.overlayWake,ie.overlayWake){let et=ie.tail_freq_hz??2.6,$e=(ie.tail_amplitude_deg??22)/22,tt=et*Math.PI*2,pt=ie.swimPlaying?ie.swimPhase:st*tt*.85,y=Zt(t.anchorAt("tail",dt),new mt),L=Math.max(2.35,y.x-.15);for(let B of J){let V=B.geo.attributes.position,z=B.geo.attributes.color;for(let pe=0;pe<ve;pe++){let xe=pe/(ve-1),ye=L+xe*3.85,Re=(.14+.55*xe)*$e,Ie=Math.sin(xe*9.5-pt+B.idx*.35),He=.1+B.yOff*(1+xe*.25)+.08*Math.cos(xe*6-pt),Je=y.z*(1-xe*.65)+B.zOff+Re*Ie;V.setXYZ(pe,ye,He,Je);let O=(1-xe)*.92,Le=.5+.5*Math.abs(Ie);z.setXYZ(pe,.08*O,(.68+.28*Le)*O,(.74+.24*(1-Le))*O)}V.needsUpdate=!0,z.needsUpdate=!0}for(let B of ue){let V=(pt/(Math.PI*2)*.45+B.slot/oe)%1;B.mesh.position.set(L+.3+V*3.4,.1+B.sign*.14*Math.sin(V*Math.PI),B.sign*(.28+.36*V)*$e),B.mesh.rotation.set(0,Math.PI*.5+B.sign*.48,V*2.2*B.sign);let z=.65+V*.85;B.mesh.scale.setScalar(z),B.mat.opacity=Math.sin(V*Math.PI)*.55}}let Ft=ie.pecPitchDeg??0;if(Be.visible=Math.abs(Ft)>=3,Be.visible){let et=Ft<0,$e=new mt(.18,et?-1:1,0).normalize(),tt=.35+Math.abs(Ft)/30*.58,pt=et?3718648:1435328;_e.setDirection($e),nt.setDirection($e),_e.setLength(tt,.16,.1),nt.setLength(tt,.16,.1),_e.setColor(pt),nt.setColor(pt)}if(lt.visible=!!ie.overlayStress,ie.overlayStress){let et=ai(Ue.jawVonMisesMPa/440,.18,1.12),$e=We.attributes.color;for(let tt=0;tt<we.length;tt++)nd(we[tt]*et,an),$e.setXYZ(tt,an.r,an.g,an.b);$e.needsUpdate=!0}if(G.visible=!!ie.overlayPressure,ie.overlayPressure){let et=ai((ie.depth_m??30)/50,.04,1),$e=ai(Ue.hullStressMPa/32,.1,1.15),tt=W.attributes.color;for(let L=0;L<me.length;L++)nd(me[L]*$e,an),tt.setXYZ(L,an.r,an.g,an.b);tt.needsUpdate=!0;let pt=.22+et*.42,y=Ue.hullSFAtCurrentDepth<2?15680580:Ue.hullSFAtCurrentDepth<3?16096779:3718648;for(let L of le)L.arr.setLength(pt,.11,.075),L.arr.setColor(y)}let un=ie.activeTab==="parametric";if(Ve.visible=un,un){let et=(ie.tail_amplitude_deg??22)*Math.PI/180,$e=1.65,tt=1.42,pt=be.attributes.position;for(let L=0;L<=32;L++){let B=-et*1.25+L/32*(et*2.5);pt.setXYZ(L,tt+Math.cos(B)*$e,.1,Math.sin(B)*$e)}pt.needsUpdate=!0;let y=(ie.pc_wall_mm??4.5)/4.5;A.scale.set(1.18,1.32,.7+y*.85),Y.color.setHex(Ue.hullSF50m<2?15680580:1029531)}if(ie.sectionEnabled){ae.visible=!0;let et=ie.sectionAxis||"x",$e=ai(ie.sectionPos??0,-1,1);ae.rotation.set(0,0,0),et==="x"?(ae.position.set(.75+$e*2.15,.1,0),ae.rotation.y=Math.PI/2):et==="y"?(ae.position.set(.75,.1+$e*1.45,0),ae.rotation.x=Math.PI/2):ae.position.set(.75,.1,$e*1.18)}else ae.visible=!1;if(se.visible=!!ie.printSliceOn,ie.printSliceOn){let et=ai(ie.printSlicePct??55,0,100)/100,$e=-1.15+et*2.45;Fe.position.set(.65,$e,0),De.position.set(.65,$e,0);for(let tt of ct){tt.loop.visible=tt.frac<=et+.02;let pt=Math.abs(tt.frac-et)<.06;tt.loop.material.color.setHex(pt?16096779:1435328),tt.loop.material.opacity=pt?.96:.42}}if(Wt.visible=!!ie.cncPreviewOn,ie.cncPreviewOn&&zt.length>1){let et=st*28%(zt.length-1),$e=Math.floor(et),tt=et-$e,pt=St.lerpVectors(zt[$e],zt[$e+1],tt);rn.position.set(pt.x,pt.y+.28,pt.z)}}return{rootOverlay:n,setSelectedPart:d,update:Jt}}var mn=(i,e,t)=>Math.min(t,Math.max(e,i));function w_(i){let e=String(i).match(/([+-]?\d+(?:\.\d+)?)/);return e?parseFloat(e[1]):null}function sd({state:i,applyControlSignal:e,getLiveState:t,resetAll:n,setMode:s,setActiveTab:r,setCameraPreset:a}){function l(c){let o=String(c||"").trim();if(!o)return{ok:!1,matched:"empty",summary:"\u8BF7\u8F93\u5165\u4E2D\u6587\u5DE5\u7A0B\u6307\u4EE4",state:t()};let d=o.toLowerCase(),u=w_(o),h=/再|增加|增大|提高|减小|降低|加大|多|继续|稍微/.test(o),g=/减小|降低|收拢|合上|关闭|缩小|取消|停止|隐藏/.test(o);if(/恢复默认|重置|复位|还原|reset|default/.test(d))return n(),{ok:!0,matched:"reset",summary:"\u5DF2\u6062\u590D PX-7 \u9ED8\u8BA4\u59FF\u6001\u3001\u5C3A\u5BF8\u4E0E\u6807\u51C6\u89C6\u89D2",state:t()};if(/摆尾|游动|巡航|尾涡|流线|hz|频率|swim|wake/.test(d)){let f=i.tail_freq_hz;u!=null&&/hz|频率|摆尾|游动|巡航/.test(d)?f=h?f+(g?-Math.abs(u):Math.abs(u)):u:h?f+=g?-.4:.4:/3\.2/.test(o)?f=3.2:g||(f=3.2),f=+mn(f,1,5).toFixed(2);let v=!/隐藏尾涡|关闭尾涡|关闭流线/.test(o),m=!/停止游动|暂停游动/.test(o);e({tail_freq_hz:f,swimPlaying:m,overlayWake:v,assemblyStep:null}),r("sim");let p=t();return{ok:!0,matched:"bcf_swim_wake",summary:`\u5DF2\u542F\u52A8 ${f.toFixed(1)} Hz \u884C\u6CE2\u6446\u5C3E\u5DE1\u822A\uFF08\u5DE1\u822A ${p.sim.metrics.cruiseSpeedMs} m/s \xB7 St ${p.sim.metrics.strouhal}\uFF09\u5E76\u5F00\u542F\u5C3E\u6DA1\u6D41\u7EBF`,state:p}}if(/咬合|应力云图|下颌应力|von\s*mises|bite|stress|张嘴|闭嘴|下颌/.test(d)){if(/张嘴|张开下颌|闭嘴|张合/.test(o)&&!/咬合|应力|n\b|牛/.test(d)){let p=i.jawGapeDeg;return/闭嘴/.test(o)?p=2:u!=null?p=h?p+(g?-Math.abs(u):Math.abs(u)):u:p=g?p-10:p+10,p=+mn(p,0,36).toFixed(1),e({jawGapeDeg:p,selectedPartId:"jaw_4bar"}),{ok:!0,matched:"jaw_gape",summary:`\u4E0B\u988C\u56DB\u8FDE\u6746\u5F20\u5408\u89D2\u5DF2\u8C03\u81F3 ${p.toFixed(1)}\xB0`,state:t()}}let v=i.bite_load_n;u!=null?v=h?v+(g?-Math.abs(u):Math.abs(u)):u:h?v+=g?-30:30:v=180,v=+mn(v,40,220).toFixed(0),e({bite_load_n:v,jawGapeDeg:4,overlayStress:!0,swimPlaying:!1,selectedPartId:"jaw_4bar",assemblyStep:null}),r("sim"),a("jaw");let m=t();return{ok:!0,matched:"jaw_bite_stress",summary:`\u5DF2\u6267\u884C ${v} N \u54AC\u5408\u6D4B\u8BD5\uFF0817-4PH \u4E0B\u988C\u5CF0\u503C ${m.sim.metrics.jawVonMisesMPa} MPa \xB7 SF ${m.sim.metrics.jawSF}\uFF09\u5E76\u53E0\u52A0\u5E94\u529B\u4E91\u56FE`,state:m}}if(/侧舱|盖板/.test(o)&&/稳心|骨架|重心|浮心/.test(o)){s("avatar"),e({coverOpen:1,avatarSkeleton:!0,avatarProxy:!0,avatarStability:!0,selectedPartId:"mech_gears",assemblyStep:null}),a("flank");let f=t();return{ok:!0,matched:"cover_and_stability",summary:`\u5DF2\u5F00\u542F\u900F\u660E\u4FA7\u8231\u76D6\u677F\u5E76\u6FC0\u6D3B\u9AA8\u67B6\u7EBF\u67B6\u4E0E\u7A33\u5FC3\u9065\u6D4B\uFF08BG = ${f.sim.metrics.bgMm} mm \xB7 0 \u7A7F\u6A21\uFF09`,state:f}}if(/侧舱|盖板|侧盖|内部舵机|传动连杆|齿轮舱|cover|hatch/.test(d)){let f=i.coverOpen;if(/关|合上|闭合/.test(o))f=0;else if(u!=null){let v=u>1?u/100:u;f=h?f+(g?-v:v):v}else h?f+=g?-.25:.25:f=1;return f=+mn(f,0,1).toFixed(2),e({coverOpen:f,selectedPartId:f>.2?"mech_gears":"glass_covers",assemblyStep:null}),f>.4&&a("flank"),{ok:!0,matched:"side_cover",summary:f>0?`\u5DF2\u5F00\u542F\u900F\u660E PC \u4FA7\u8231\u76D6\u677F (${Math.round(f*100)}%)\uFF0C\u6E05\u6670\u5C55\u793A\u5185\u90E8\u9F7F\u8F6E\u3001\u538B\u8231\u7EBF\u5708\u4E0E\u56DB\u8FDE\u6746\u63A8\u6746`:"\u5DF2\u95ED\u5408\u5DE6\u53F3\u900F\u660E PC \u4FA7\u8231\u76D6\u677F",state:t()}}if(/胸鳍|下潜|上浮|俯仰|dive|climb|pitch|pectoral/.test(d)){if(/米|m\b|潜深|静水压|耐压/.test(d)&&!/度|°|胸鳍|姿态/.test(d)){let b=mn(u!=null?h?i.depth_m+(g?-u:u):u:50,0,50);e({depth_m:b,overlayPressure:!0,assemblyStep:null}),r("sim");let C=t();return{ok:!0,matched:"hydrostatic_depth",summary:`\u5DF2\u8BBE\u5B9A\u6F5C\u6DF1 ${b} m\uFF08\u9759\u6C34\u538B ${C.sim.metrics.hydroPressureMPa} MPa \xB7 PC \u8231 SF ${C.sim.metrics.hullSFAtCurrentDepth}\uFF09\u5E76\u53E0\u52A0\u538B\u8231\u4E91\u56FE`,state:C}}let f=/上浮|抬头|爬升|抬高|climb/.test(d),v=/下潜|低头|俯冲|dive/.test(d),m=i.pecPitchDeg,p=u!=null?Math.abs(u):15;if(h){let b=f?p:v||g?-p:p;m+=b}else m=f?p:v?-p:u??-15;return m=+mn(m,-30,30).toFixed(1),e({pecPitchDeg:m,selectedPartId:"pec_fins",assemblyStep:null}),{ok:!0,matched:"pectoral_pitch",summary:`\u80F8\u9CCD\u8235\u9762\u5DF2\u504F\u8F6C\u81F3 ${m>0?"+":""}${m.toFixed(1)}\xB0\uFF08${m<0?"\u4E0B\u6F5C\u4FEF\u51B2":m>0?"\u4E0A\u6D6E\u722C\u5347":"\u6C34\u5E73\u5B9A\u6DF1"}\u59FF\u6001\uFF09`,state:t()}}if(/重心|浮心|稳心|骨架|avatar|线架|碰撞代理|遥测/.test(d)){let f=/关闭|隐藏|退出/.test(o);s(f?"orbit":"avatar"),e({avatarSkeleton:!f,avatarProxy:!f,avatarStability:!f}),r("control");let v=t();return{ok:!0,matched:"avatar_stability",summary:f?"\u5DF2\u5173\u95ED\u9AA8\u67B6\u7EBF\u67B6\u4E0E\u7A33\u5FC3\u6807\u5C3A":`\u5DF2\u5207\u6362\u81F3\u9AA8\u67B6 Avatar \u4E0E\u7A33\u5FC3\u9065\u6D4B\uFF08BG = ${v.sim.metrics.bgMm} mm \xB7 BVH 0 \u7A7F\u6A21\uFF09`,state:v}}if(/爆炸|拆解|展开|explode/.test(d)){let f=i.explode;if(g&&u==null)f=Math.max(0,f-.25);else if(u!=null){let v=u>1?u/100:u;f=h?f+(g?-v:v):v}else h?f+=.2:f=.45;return f=+mn(f,0,1).toFixed(2),s(f>.01?"explode":"orbit"),e({explode:f,assemblyStep:null}),{ok:!0,matched:"explode",summary:`\u6574\u673A\u7206\u70B8\u62C6\u89E3\u5DF2\u8BBE\u4E3A ${Math.round(f*100)}%`,state:t()}}if(/剖切|切片面|截面|section|clip/.test(d)){if(/取消|关闭/.test(o))return e({sectionEnabled:!1}),s("orbit"),{ok:!0,matched:"section_off",summary:"\u5DF2\u5173\u95ED\u5B9E\u65F6\u5256\u5207\u5E73\u9762",state:t()};let f=i.sectionAxis||"x";/x\s*轴|沿\s*x|x轴/i.test(o)?f="x":/y\s*轴|沿\s*y|y轴/i.test(o)?f="y":/z\s*轴|沿\s*z|z轴/i.test(o)&&(f="z");let v=0;return u!=null&&(o.includes("%")||Math.abs(u)>1?v=u<0?mn(u/100,-1,1):mn((u-50)/50,-1,1):v=mn(u,-1,1),h&&(v=mn(i.sectionPos+(g?-.2:.2),-1,1))),s("section"),e({sectionEnabled:!0,sectionAxis:f,sectionPos:+v.toFixed(2)}),{ok:!0,matched:"section",summary:`\u5DF2\u542F\u7528\u6CBF ${f.toUpperCase()} \u8F74\u5B9E\u65F6\u5256\u5207\uFF08\u4F4D\u7F6E ${Math.round(v*50+50)}%\uFF09`,state:t()}}if(/静水压|潜深|深水|压舱云图|pressure|depth/.test(d)){let f=mn(u!=null?h?i.depth_m+(g?-u:u):u:50,0,50);e({depth_m:f,overlayPressure:!g,assemblyStep:null}),r("sim");let v=t();return{ok:!0,matched:"hydrostatic_pressure",summary:`\u5DF2\u66F4\u65B0\u6C34\u4E0B\u6F5C\u6DF1 ${f} m\uFF08\u5916\u538B ${v.sim.metrics.hydroPressureMPa} MPa \xB7 PC \u4FA7\u8231 SF ${v.sim.metrics.hullSFAtCurrentDepth}\uFF09`,state:v}}if(/打印|切片|层纹|slice/.test(d)){let f=mn(u??60,0,100);return e({printSliceOn:!g,printSlicePct:f,cncPreviewOn:!1}),r("mfg"),{ok:!0,matched:"print_slice",summary:g?"\u5DF2\u5173\u95ED 3D \u6253\u5370\u5207\u7247\u5C42\u7EB9\u9884\u89C8":`\u5DF2\u5F00\u542F PA12-CF 3D \u6253\u5370\u5207\u7247\u9884\u89C8 (${Math.round(f)}%)`,state:t()}}if(/cnc|刀路|铣削|加工/.test(d))return e({cncPreviewOn:!g,printSliceOn:!1}),r("mfg"),a("jaw"),{ok:!0,matched:"cnc_toolpath",summary:g?"\u5DF2\u5173\u95ED CNC \u5200\u8DEF\u9884\u89C8":"\u5DF2\u5F00\u542F 17-4PH \u4E0B\u988C CNC \u4E09\u8F74\u7CBE\u94E3\u5200\u8DEF\u9884\u89C8",state:t()};if(/装配|分步/.test(d)){let f=u!=null?mn(u,1,6):1;return e({assemblyStep:f,assemblyPlaying:!0,explode:0}),r("mfg"),{ok:!0,matched:"assembly_playback",summary:`\u5DF2\u542F\u52A8 6 \u6B65\u603B\u88C5\u52A8\u753B\u6F14\u793A\uFF08\u5F53\u524D\u7B2C ${Math.round(f)}/6 \u6B65\uFF09`,state:t()}}if(/壁厚|pc.*mm/.test(d)&&u!=null){let f=+mn(u,2.5,7).toFixed(1);e({pc_wall_mm:f}),r("parametric");let v=t();return{ok:!0,matched:"param_pc_wall",summary:`\u900F\u660E PC \u4FA7\u8231\u58C1\u539A\u5DF2\u66F4\u65B0\u4E3A ${f} mm\uFF0850m SF ${v.sim.metrics.hullSF50m} \xB7 \u603B\u91CD ${v.sim.metrics.totalMassG} g\uFF09`,state:v}}if(/展弦比/.test(d)&&u!=null){let f=+mn(u,2.4,4.6).toFixed(2);e({caudal_aspect_ratio:f}),r("parametric");let v=t();return{ok:!0,matched:"param_ar",summary:`\u5C3E\u9CCD\u5C55\u5F26\u6BD4\u5DF2\u8C03\u81F3 ${f}\uFF08\u5DE1\u822A ${v.sim.metrics.cruiseSpeedMs} m/s \xB7 \u03B7_p ${v.sim.metrics.froudeEffPct}%\uFF09`,state:v}}if(/摆动|尾柄|tail/.test(d)){let f=mn(u!=null?h?i.tailSwingDeg+u:u:18,-24,24);return e({tailSwingDeg:f,selectedPartId:"stalk_peduncle"}),{ok:!0,matched:"tail_swing",summary:`\u4E09\u8282\u5C3E\u67C4\u6446\u89D2\u5DF2\u8C03\u81F3 ${f.toFixed(1)}\xB0`,state:t()}}return{ok:!0,matched:"inspect_hint",summary:`\u5DF2\u6536\u5230\u6307\u4EE4\u201C${o}\u201D\uFF0C\u53EF\u5C1D\u8BD5\u201C3.2 Hz \u6446\u5C3E\u6D41\u7EBF / 180 N \u54AC\u5408\u5E94\u529B / \u5F00\u542F\u4FA7\u8231\u76D6\u677F / 15 \u5EA6\u4E0B\u6F5C / \u9AA8\u67B6\u7A33\u5FC3 / \u7206\u70B8 45% / X \u8F74\u5256\u5207 50%\u201D`,state:t()}}return{execNaturalLanguage:l}}var dl=[{step:1,title:"Step 1 \xB7 \u4E2D\u6BB5 6061-T6 \u8010\u538B\u4E3B\u8231\u4E0E\u808B\u677F\u5B9A\u4F4D",desc:"\u57FA\u51C6\u6C34\u5BC6\u8231\u4F53\u88C5\u5939\uFF0C\u5B89\u88C5\u6C1F\u6A61\u80F6\u4E3B\u5BC6\u5C01 O \u5708\u4E0E\u9F99\u9AA8\u808B\u677F\u3002"},{step:2,title:"Step 2 \xB7 \u4E0B\u7F6E\u538B\u8231\u7535\u82AF\u3001\u63A8\u8FDB\u7535\u673A\u4E0E\u9F7F\u8F6E\u7EC4\u5B89\u88C5",desc:"4S 18650 \u7535\u6C60\u4E0E Ti-6Al-4V \u914D\u91CD\u5757\u4E0B\u6C89\u9501\u7D27\uFF0C\u4FDD\u8BC1 15.8 mm \u7A33\u5FC3\u9AD8 BG\u3002"},{step:3,title:"Step 3 \xB7 \u5934\u90E8\u8010\u538B\u58F3\u3001\u53CC\u76EE\u955C\u773C\u4E0E 17-4PH \u54AC\u5408\u603B\u6210",desc:"\u88C5\u914D\u56DB\u8FDE\u6746\u63A8\u6746\u300117-4PH \u94F0\u94FE\u9500\u4E0E\u53CC\u6392\u4EFF\u751F\u952F\u9F7F\uFF0C\u6821\u6838 0 \u5E72\u6D89\u3002"},{step:4,title:"Step 4 \xB7 \u4E09\u8282\u884C\u6CE2\u5C3E\u67C4\u8235\u673A\u94FE\u4E0E\u65B0\u6708\u5F62\u5C3E\u9CCD\u5BF9\u63A5",desc:"\u4E32\u884C\u5BF9\u63A5 3\xD7 \u9632\u6C34\u6570\u5B57\u8235\u673A\u4E0E\u78B3\u7EA4/TPU \u5C3E\u9CCD\uFF0C\u6807\u5B9A\u884C\u6CE2\u76F8\u4F4D\u5DEE\u3002"},{step:5,title:"Step 5 \xB7 \u80F8\u9CCD\u6C34\u7FFC\u4E0E\u80CC\u9CCD\u7A33\u5B9A\u7FFC\u9501\u56FA",desc:"\u5B89\u88C5\u5DE6\u53F3\u78B3\u7EA4\u80F8\u9CCD\u8235\u673A\u4E0E\u80CC\u9CCD\u58F0\u5450\u7A33\u5B9A\u7247\uFF0C\u9A8C\u8BC1 \xB130\xB0 \u4FEF\u4EF0\u9650\u4F4D\u3002"},{step:6,title:"Step 6 \xB7 \u900F\u660E PC \u4FA7\u8231\u76D6\u677F\u538B\u7D27\u4E0E 50 m \u6C34\u5BC6\u68C0\u9A8C",desc:"\u7D27\u56FA 4.5 mm \u5149\u5B66\u805A\u78B3\u9178\u916F\u53CC\u4FA7\u76D6\u677F\uFF0C\u6574\u673A\u4E2D\u6027\u6D6E\u529B 2460.0 g \u8FBE\u6807\u3002"}],E_=[{id:"PX7-HULL-08",name:"\u4E2D\u6BB5\u8010\u538B\u4E3B\u8231\u4E0E\u808B\u677F\u9AA8\u67B6",sub:"\u8010\u538B\u5916\u58F3",mat:"6061-T6 CNC",process:"CNC 3\u8F74 (\u58C1\u539A 3.2 mm)",qty:1,mass_g:342},{id:"PX7-HEAD-03",name:"\u5934\u90E8\u6D41\u7EBF\u578B\u8010\u538B\u9F3B\u9525\u58F3",sub:"\u8010\u538B\u5916\u58F3",mat:"PA12-CF SLS",process:"3D\u6253\u5370 (\u58C1\u539A 2.8 mm / 35% Gyroid)",qty:1,mass_g:312},{id:"PX7-PCWIN-05",name:"\u900F\u660E\u805A\u78B3\u9178\u916F\u4FA7\u8231\u76D6\u677F (L/R)",sub:"\u8010\u538B\u5916\u58F3",mat:"\u5149\u5B66\u7EA7 PC",process:"CNC+\u629B\u5149 (\u58C1\u539A 4.5 mm)",qty:2,mass_g:186},{id:"PX7-JAW-01",name:"\u4E0B\u988C 17-4PH \u54AC\u5408\u603B\u6210\u4E0E\u56DB\u8FDE\u6746",sub:"\u988C\u90E8\u54AC\u5408",mat:"17-4PH H900 / 6061",process:"CNC 3\u8F74\u7CBE\u94E3",qty:1,mass_g:248},{id:"PX7-TOOTH-02",name:"\u53CC\u6392\u4EFF\u751F\u952F\u9F7F\u9635\u5217 (64 \u9F7F)",sub:"\u988C\u90E8\u54AC\u5408",mat:"316L + \u590D\u5408\u9F7F\u51A0",process:"MIM + \u5149\u5B66\u6811\u8102",qty:1,mass_g:64},{id:"PX7-BATT-07",name:"\u538B\u8231\u7535\u6C60\u5305\u4E0E\u65E0\u5237\u63A8\u8FDB\u6838\u5FC3",sub:"\u80FD\u6E90\u4E0E\u538B\u8231",mat:"4S 18650 + Ti-6Al-4V",process:"\u5916\u8D2D\u7535\u82AF + \u914D\u91CD\u5757",qty:1,mass_g:468},{id:"PX7-GEAR-06",name:"\u5185\u90E8\u4F20\u52A8\u9F7F\u8F6E\u4E0E\u9632\u6C34\u8235\u673A (4\xD7)",sub:"\u9A71\u52A8\u4F20\u52A8",mat:"17-4PH + \u949B\u9F7F\u8F6E\u8235\u673A",process:"\u9F7F\u8F6E\u6EDA\u9F7F + \u5916\u8D2D\u4EF6",qty:1,mass_g:284},{id:"PX7-STALK-11",name:"\u4E09\u8282\u884C\u6CE2\u5C3E\u67C4\u8235\u673A\u94FE",sub:"BCF \u63A8\u8FDB",mat:"6061 + 3\xD7 \u9632\u6C34\u8235\u673A",process:"CNC + \u5916\u8D2D\u8235\u673A",qty:1,mass_g:164},{id:"PX7-PEC-09",name:"\u5DE6\u53F3\u80F8\u9CCD\u6C34\u7FFC\u8235\u9762\u603B\u6210",sub:"\u59FF\u6001\u63A7\u5236",mat:"T300 \u78B3\u7EA4 + TPU",process:"\u70ED\u538B\u7F50 + \u6CE8\u5851",qty:2,mass_g:132},{id:"PX7-EYE-04",name:"\u53CC\u76EE\u5149\u5B66\u6F5C\u671B\u955C\u773C\u7EC4",sub:"\u611F\u77E5\u822A\u7535",mat:"\u84DD\u5B9D\u77F3\u955C\u7247 + 6061",process:"\u5149\u5B66\u7814\u78E8 + \u8F66\u94E3",qty:2,mass_g:96},{id:"PX7-CAUDAL-12",name:"\u4EFF\u751F\u65B0\u6708\u5F62\u5C3E\u9CCD\u63A8\u8FDB\u9762",sub:"BCF \u63A8\u8FDB",mat:"\u78B3\u7EA4\u9AA8\u67B6 + 85A TPU",process:"\u590D\u6750\u6210\u578B",qty:1,mass_g:86},{id:"PX7-DORSAL-10",name:"\u80CC\u9CCD\u7A33\u5B9A\u7FFC\u4E0E\u58F0\u5450\u9CCD\u7247",sub:"\u59FF\u6001\u63A7\u5236",mat:"PA12-CF + 316L",process:"SLS 3D\u6253\u5370",qty:1,mass_g:78}];function T_(i){return!Number.isFinite(i)||i<=0?"":i<1024?`${i} B`:i<1024*1024?`${(i/1024).toFixed(1)} KB`:`${(i/(1024*1024)).toFixed(2)} MB`}function bn(i){return String(i??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function Jr(i){return i<2?"danger":i<2.5?"warn":"ok"}function rd({state:i,applyControlSignal:e,setMode:t,setActiveTab:n,resetAll:s,resetParams:r,execNL:a,focusPart:l,getMetrics:c}){let o=J=>document.getElementById(J),d=o("kpi-speed"),u=o("kpi-sf"),h=o("kpi-bg"),g=o("ce-drawer"),f=o("btn-toggle-drawer"),v=o("btn-reset"),m=Array.from(document.querySelectorAll(".ce-mode-btn")),p=Array.from(document.querySelectorAll(".ce-tab")),b={control:o("panel-control"),parametric:o("panel-parametric"),sim:o("panel-sim"),mfg:o("panel-mfg")},C=o("mode-popup"),M=o("nl-input"),E=o("nl-send"),S=o("nl-toast"),P=o("nl-toast-text"),x=o("nl-toast-close"),w=o("drag-hint"),I=null,U=null,k="",q="";function N(J,oe=!1){!S||!P||(P.textContent=J,S.classList.toggle("is-error",oe),S.hidden=!1,clearTimeout(U),U=setTimeout(()=>{S.classList.add("is-faded")},6500),S.classList.remove("is-faded"))}x&&(x.onclick=()=>{S.hidden=!0});function X(){let J=!i.drawerOpen;g.classList.toggle("collapsed",J),document.body.classList.toggle("drawer-collapsed",J),f&&(f.setAttribute("aria-expanded",String(!J)),f.classList.toggle("is-active",!J))}f&&(f.onclick=()=>{i.drawerOpen=!i.drawerOpen,X()}),v&&(v.onclick=()=>{s(),N("\u5DF2\u91CD\u7F6E PX-7 \u59FF\u6001\u3001\u53C2\u6570\u4E0E\u6807\u51C6\u89C6\u89D2")});for(let J of m)J.onclick=()=>{let oe=J.dataset.mode;oe==="avatar"?i.mode==="avatar"?(t("orbit"),e({avatarSkeleton:!1,avatarProxy:!1,avatarStability:!1})):(t("avatar"),e({avatarSkeleton:!0,avatarProxy:!0,avatarStability:!0})):t(oe)};for(let J of p)J.onclick=()=>{n(J.dataset.tab),i.drawerOpen||(i.drawerOpen=!0,X())};function K(){let J=M.value.trim();if(!J)return;let oe=a(J);N(oe.summary,!oe.ok),M.value=""}E&&(E.onclick=K),M&&M.addEventListener("keydown",J=>{J.key==="Enter"&&(J.preventDefault(),K())});for(let J of document.querySelectorAll(".ce-nl-chip"))J.onclick=()=>{let oe=J.dataset.cmd,ue=a(oe);N(ue.summary,!ue.ok)};let Z=[{key:"jawGapeDeg",label:"\u4E0B\u988C\u5F20\u5408\u89D2",min:0,max:36,step:.5,unit:"\xB0",digits:1},{key:"tailSwingDeg",label:"\u5C3E\u67C4\u884C\u6CE2\u6446\u89D2",min:-24,max:24,step:.5,unit:"\xB0",digits:1},{key:"pecPitchDeg",label:"\u80F8\u9CCD\u4FEF\u4EF0\u504F\u8F6C",min:-30,max:30,step:.5,unit:"\xB0",digits:1},{key:"coverOpen",label:"\u900F\u660E\u4FA7\u8231\u5F00\u542F",min:0,max:100,step:1,unit:"%",digits:0,scale:100},{key:"stalkExtend",label:"\u5C3E\u67C4\u4F38\u7F29\u68C0\u4FEE",min:0,max:100,step:1,unit:"%",digits:0,scale:100}];function he(){let J=b.control;J.innerHTML=`
      <div class="ce-card">
        <div class="ce-card-title">\u5173\u952E\u5173\u8282\u4E0E\u8231\u76D6\u64CD\u63A7</div>
        <div class="ce-slider-stack" id="joint-sliders">
          ${Z.map(oe=>`
            <label class="ce-slider-row">
              <div class="ce-slider-head">
                <span>${oe.label}</span>
                <strong class="ce-num" id="val-${oe.key}">0</strong>
              </div>
              <input type="range" id="rng-${oe.key}" min="${oe.min}" max="${oe.max}" step="${oe.step}" />
            </label>`).join("")}
        </div>
      </div>

      <div class="ce-card">
        <div class="ce-card-title">\u9AA8\u67B6 Avatar \xB7 \u9759\u6C34\u7A33\u5FC3 \xB7 BVH \u78B0\u649E\u68C0\u6D4B</div>
        <div class="ce-toggle-grid">
          <button type="button" class="ce-pill-toggle" id="tog-skeleton">\u9AA8\u67B6\u7EBF\u67B6</button>
          <button type="button" class="ce-pill-toggle" id="tog-proxy">\u78B0\u649E\u4EE3\u7406</button>
          <button type="button" class="ce-pill-toggle" id="tog-stability">CG/CB \u7A33\u5FC3</button>
        </div>
        <div class="ce-bvh-banner" id="bvh-status-bar">
          <span class="ce-dot ok"></span>
          <span>BVH \u5B9E\u65F6\u68C0\u6D4B\uFF1A<strong class="ce-num" id="bvh-text">0 \u65B0\u589E\u7A7F\u6A21 \xB7 \u6700\u5C0F\u95F4\u9699 2.4 mm</strong></span>
        </div>
        <div class="ce-mini-grid">
          <div class="ce-mini-stat"><span>\u7A33\u5FC3\u9AD8 BG</span><strong class="ce-num" id="ctrl-bg">15.8 mm</strong></div>
          <div class="ce-mini-stat"><span>\u51C0\u6D6E\u529B \u0394B</span><strong class="ce-num" id="ctrl-buoy">0.0 g</strong></div>
        </div>
      </div>

      <div class="ce-card">
        <div class="ce-card-head-row">
          <span class="ce-card-title" style="margin:0">12 \u90E8\u4EF6\u5DE5\u7A0B\u76EE\u5F55</span>
          <span class="ce-dim-tag ce-num">2460.0 g</span>
        </div>
        <input id="part-search" class="ce-search-input" type="search" placeholder="\u7B5B\u9009\u90E8\u4EF6\u540D\u3001\u6750\u8D28\u6216\u5B50\u7CFB\u7EDF\u2026" />
        <div id="part-list" class="ce-part-list"></div>
      </div>
    `;for(let oe of Z){let ue=o(`rng-${oe.key}`);ue.oninput=()=>{let Te=parseFloat(ue.value),Be=oe.scale?Te/oe.scale:Te,_e={[oe.key]:Be,assemblyStep:null};oe.key==="tailSwingDeg"&&(_e.swimPlaying=!1),e(_e)}}o("tog-skeleton").onclick=()=>e({avatarSkeleton:!i.avatarSkeleton}),o("tog-proxy").onclick=()=>e({avatarProxy:!i.avatarProxy}),o("tog-stability").onclick=()=>e({avatarStability:!i.avatarStability}),o("part-search").oninput=oe=>{k=oe.target.value.trim().toLowerCase(),Q()},Q()}function Q(){let J=o("part-list");if(!J)return;let oe=cl.filter(ue=>k?`${ue.name} ${ue.shortName} ${ue.material} ${ue.subsystem} ${ue.cadId}`.toLowerCase().includes(k):!0);J.innerHTML=oe.map(ue=>`
      <button type="button" class="ce-part-item ${i.selectedPartId===ue.id?"selected":""}" data-part="${ue.id}">
        <div class="ce-part-top">
          <span class="ce-part-name">${bn(ue.name)}</span>
          <span class="ce-part-mass ce-num">${ue.mass_g.toFixed(0)} g</span>
        </div>
        <div class="ce-part-sub">${bn(ue.material)}${ue.draggable?" \xB7 <em>\u53EF\u62D6\u62FD</em>":""}</div>
      </button>`).join("");for(let ue of J.querySelectorAll(".ce-part-item"))ue.onclick=()=>{let Te=ue.dataset.part;e({selectedPartId:i.selectedPartId===Te?null:Te})},ue.ondblclick=()=>{l(ue.dataset.part)}}function re(){let J=b.parametric;J.innerHTML=`
      <div class="ce-card">
        <div class="ce-card-head-row">
          <span class="ce-card-title" style="margin:0">\u5728\u7EBF\u53C2\u6570\u5316\u51E0\u4F55\u5C3A\u5BF8 (\u5B9E\u65F6\u91CD\u5EFA)</span>
          <button type="button" id="btn-reset-params" class="ce-inline-btn">\u6062\u590D\u9ED8\u8BA4\u5C3A\u5BF8</button>
        </div>
        <div class="ce-slider-stack">
          ${Zr.map(oe=>`
            <label class="ce-slider-row">
              <div class="ce-slider-head">
                <span>${bn(oe.label)} <code class="ce-cad-code">${bn(oe.cadName)}</code></span>
                <strong class="ce-num" id="pval-${oe.key}">${oe.def.toFixed(oe.digits)}${oe.unit?" "+oe.unit:""}</strong>
              </div>
              <input type="range" id="prng-${oe.key}" min="${oe.min}" max="${oe.max}" step="${oe.step}" value="${oe.def}" />
              <span class="ce-slider-desc">${bn(oe.desc)}</span>
            </label>`).join("")}
        </div>
      </div>

      <div class="ce-card">
        <div class="ce-card-title">\u8054\u52A8\u91CD\u7B97\u6838\u5FC3\u5DE5\u7A0B\u6307\u6807</div>
        <div class="ce-metric-grid">
          <div class="ce-metric-cell"><span>Strouhal \u6570 St</span><strong class="ce-num" id="pm-st">0.286</strong></div>
          <div class="ce-metric-cell"><span>Froude \u6548\u7387 \u03B7_p</span><strong class="ce-num" id="pm-eta">74.2%</strong></div>
          <div class="ce-metric-cell"><span>\u5CF0\u503C\u54AC\u5408\u529B</span><strong class="ce-num" id="pm-bite">180.0 N</strong></div>
          <div class="ce-metric-cell"><span>\u988C\u90E8\u5B89\u5168\u7CFB\u6570</span><strong class="ce-num" id="pm-jawsf">3.42</strong></div>
          <div class="ce-metric-cell"><span>50 m \u8231\u58F3 SF</span><strong class="ce-num" id="pm-hullsf">3.16</strong></div>
          <div class="ce-metric-cell"><span>\u6574\u673A\u8D28\u91CF / BG</span><strong class="ce-num" id="pm-massbg">2460.0 g \xB7 15.8 mm</strong></div>
        </div>
      </div>
    `;for(let oe of Zr){let ue=o(`prng-${oe.key}`);ue.oninput=()=>{e({[oe.key]:parseFloat(ue.value)})}}o("btn-reset-params").onclick=()=>{r(),N("\u5DF2\u6062\u590D 5 \u9879 CAD \u9ED8\u8BA4\u51E0\u4F55\u5C3A\u5BF8")}}function ce(){let J=b.sim;J.innerHTML=`
      <div class="ce-card">
        <div class="ce-card-head-row">
          <span class="ce-card-title" style="margin:0">\u6C34\u4E0B\u591A\u7269\u7406\u573A\u5DE5\u51B5</span>
          <span class="ce-source-pill" id="sim-source-badge">\u7269\u7406\u6838\u6821\u9A8C\u4E2D\u2026</span>
        </div>
        <div class="ce-slider-stack">
          <label class="ce-slider-row">
            <div class="ce-slider-head"><span>\u6446\u5C3E\u9891\u7387 f</span><strong class="ce-num" id="sval-freq">2.6 Hz</strong></div>
            <input type="range" id="srng-freq" min="1.0" max="5.0" step="0.1" value="2.6" />
          </label>
          <label class="ce-slider-row">
            <div class="ce-slider-head"><span>\u988C\u90E8\u54AC\u5408\u8F7D\u8377 F</span><strong class="ce-num" id="sval-bite">180 N</strong></div>
            <input type="range" id="srng-bite" min="40" max="220" step="5" value="180" />
          </label>
          <label class="ce-slider-row">
            <div class="ce-slider-head"><span>\u6C34\u4E0B\u6F5C\u6DF1 H</span><strong class="ce-num" id="sval-depth">30 m</strong></div>
            <input type="range" id="srng-depth" min="0" max="50" step="1" value="30" />
          </label>
        </div>
        <div class="ce-sim-actions">
          <button type="button" id="btn-swim-play" class="ce-primary-btn">\u25B6 \u64AD\u653E\u6E38\u52A8\u5468\u671F</button>
        </div>
      </div>

      <div class="ce-card">
        <div class="ce-card-title">\u4E09\u7EF4\u7269\u7406\u573A\u4E91\u56FE\u53E0\u52A0</div>
        <div class="ce-toggle-grid">
          <button type="button" class="ce-pill-toggle" id="ov-wake">\u5C3E\u6DA1\u6D41\u7EBF</button>
          <button type="button" class="ce-pill-toggle" id="ov-stress">\u4E0B\u988C\u5E94\u529B\u4E91\u56FE</button>
          <button type="button" class="ce-pill-toggle" id="ov-pressure">\u538B\u8231\u9759\u6C34\u538B\u4E91\u56FE</button>
        </div>
        <div class="ce-legend-bar" id="sim-legend" hidden>
          <div class="ce-legend-grad"></div>
          <div class="ce-legend-labels ce-num"><span id="leg-lo">20 MPa</span><span id="leg-mid">180 MPa</span><span id="leg-hi">360 MPa</span></div>
        </div>
      </div>

      <div class="ce-card">
        <div class="ce-card-head-row">
          <span class="ce-card-title" style="margin:0">\u5B89\u5168\u7CFB\u6570\u4E0E\u8FC7\u8F7D\u76D1\u6D4B</span>
          <span class="ce-num ce-dim-tag" id="sim-pressure-tag">0.302 MPa</span>
        </div>
        <div id="sim-overload-alert" class="ce-alert-banner" hidden>
          \u26A0 \u8D85\u9650\u544A\u8B66\uFF1A\u5F53\u524D\u5DE5\u51B5\u5B89\u5168\u7CFB\u6570 SF &lt; 2.0\uFF0C\u5EFA\u8BAE\u52A0\u539A PC \u4FA7\u8231\u58C1\u539A\u6216\u964D\u4F4E\u5CF0\u503C\u54AC\u5408\u8F7D\u8377\uFF01
        </div>
        <div class="ce-sf-row">
          <div class="ce-sf-head"><span>17-4PH \u4E0B\u988C\u54AC\u5408 SF</span><strong class="ce-num" id="sf-jaw-val">3.42</strong></div>
          <div class="ce-sf-track"><i id="sf-jaw-bar"></i></div>
          <div class="ce-sf-meta ce-num" id="sf-jaw-meta">\u5CF0\u503C 292.4 MPa / \u5C48\u670D 1000 MPa</div>
        </div>
        <div class="ce-sf-row" style="margin-top:8px">
          <div class="ce-sf-head"><span>PC \u900F\u660E\u4FA7\u8231\u8010\u538B SF</span><strong class="ce-num" id="sf-hull-val">5.27</strong></div>
          <div class="ce-sf-track"><i id="sf-hull-bar"></i></div>
          <div class="ce-sf-meta ce-num" id="sf-hull-meta">\u5F53\u524D 11.8 MPa \xB7 50m \u6EE1\u6DF1 SF 3.16</div>
        </div>
      </div>

      <div class="ce-card">
        <div class="ce-card-head-row">
          <span class="ce-card-title" style="margin:0">BCF \u63A8\u529B vs \u963B\u529B &amp; \u63A8\u8FDB\u6548\u7387\u66F2\u7EBF</span>
          <span class="ce-num ce-dim-tag" id="sim-hydro-tag">T 4.25 N \xB7 \u03B7 74.2%</span>
        </div>
        <svg id="hydro-chart" class="ce-svg-chart" viewBox="0 0 310 128" role="img" aria-label="\u63A8\u529B\u4E0E\u6548\u7387\u66F2\u7EBF"></svg>
      </div>
    `,o("srng-freq").oninput=oe=>e({tail_freq_hz:parseFloat(oe.target.value)}),o("srng-bite").oninput=oe=>e({bite_load_n:parseFloat(oe.target.value)}),o("srng-depth").oninput=oe=>e({depth_m:parseFloat(oe.target.value)}),o("btn-swim-play").onclick=()=>{let oe=!i.swimPlaying;e({swimPlaying:oe,assemblyStep:null})},o("ov-wake").onclick=()=>e({overlayWake:!i.overlayWake}),o("ov-stress").onclick=()=>e({overlayStress:!i.overlayStress}),o("ov-pressure").onclick=()=>e({overlayPressure:!i.overlayPressure})}function Pe(J){let oe=o("hydro-chart");if(!oe)return;let ue=td(i),Te=30,Be=28,_e=12,nt=22,it=310-Te-Be,rt=128-_e-nt,lt=18,We=de=>Te+(de-1)/4*it,R=de=>_e+rt-Math.min(lt,de)/lt*rt,ke=de=>_e+rt-Math.min(100,Math.max(0,de))/100*rt,we=ue.map((de,me)=>`${me===0?"M":"L"}${We(de.freqHz).toFixed(1)},${R(de.thrustN).toFixed(1)}`).join(" "),T=ue.map((de,me)=>`${me===0?"M":"L"}${We(de.freqHz).toFixed(1)},${R(de.dragN).toFixed(1)}`).join(" "),_=ue.map((de,me)=>`${me===0?"M":"L"}${We(de.freqHz).toFixed(1)},${ke(de.etaPct).toFixed(1)}`).join(" "),G=We(i.tail_freq_hz),W=R(J.thrustN),ee=ke(J.froudeEffPct);oe.innerHTML=`
      <g stroke="rgba(176,212,204,0.12)" stroke-width="1">
        <line x1="${Te}" y1="${_e}" x2="${Te+it}" y2="${_e}" />
        <line x1="${Te}" y1="${_e+rt*.5}" x2="${Te+it}" y2="${_e+rt*.5}" />
        <line x1="${Te}" y1="${_e+rt}" x2="${Te+it}" y2="${_e+rt}" />
        <line x1="${G.toFixed(1)}" y1="${_e}" x2="${G.toFixed(1)}" y2="${_e+rt}" stroke="rgba(15,181,155,0.45)" stroke-dasharray="3,2" />
      </g>
      <path d="${T}" fill="none" stroke="#f59e0b" stroke-width="1.5" stroke-dasharray="4,2" opacity="0.82" />
      <path d="${we}" fill="none" stroke="#0fb59b" stroke-width="2" />
      <path d="${_}" fill="none" stroke="#38bdf8" stroke-width="1.8" />
      <circle cx="${G.toFixed(1)}" cy="${W.toFixed(1)}" r="3.6" fill="#0fb59b" stroke="#06211c" stroke-width="1.2" />
      <circle cx="${G.toFixed(1)}" cy="${ee.toFixed(1)}" r="3.2" fill="#38bdf8" stroke="#06211c" stroke-width="1.2" />
      <g fill="#8ea59f" font-size="9" font-family="ui-monospace,monospace">
        <text x="2" y="${_e+4}">18N</text>
        <text x="4" y="${_e+rt}">0N</text>
        <text x="${Te+it+3}" y="${_e+4}" fill="#38bdf8">100%</text>
        <text x="${Te+it+3}" y="${_e+rt}" fill="#38bdf8">0%</text>
        <text x="${Te}" y="122">1.0 Hz</text>
        <text x="${Te+it*.44}" y="122">3.0 Hz</text>
        <text x="${Te+it-26}" y="122">5.0 Hz</text>
      </g>
      <g font-size="9" fill="#ebf4f1">
        <rect x="${Te+4}" y="2" width="8" height="2" fill="#0fb59b" /><text x="${Te+15}" y="6">\u63A8\u529B T</text>
        <rect x="${Te+56}" y="2" width="8" height="2" fill="#f59e0b" /><text x="${Te+67}" y="6">\u963B\u529B D</text>
        <rect x="${Te+108}" y="2" width="8" height="2" fill="#38bdf8" /><text x="${Te+119}" y="6">\u6548\u7387 \u03B7_p</text>
      </g>
    `}function Ae(){let J=b.mfg;J.innerHTML=`
      <div class="ce-card">
        <div class="ce-card-head-row">
          <span class="ce-card-title" style="margin:0">3D \u5206\u6B65\u88C5\u914D\u52A8\u753B (6 \u6B65)</span>
          <strong class="ce-num ce-accent-txt" id="asm-step-label">\u603B\u88C5\u5B8C\u6210 (6/6)</strong>
        </div>
        <div class="ce-asm-controls">
          <button type="button" id="btn-asm-play" class="ce-inline-btn">\u25B6 \u64AD\u653E\u88C5\u914D</button>
          <input type="range" id="rng-asm-step" min="1" max="6" step="0.05" value="6" />
          <button type="button" id="btn-asm-exit" class="ce-inline-btn">\u603B\u88C5\u6001</button>
        </div>
        <div class="ce-asm-note" id="asm-step-note">${bn(dl[5].title)} \u2014 ${bn(dl[5].desc)}</div>
      </div>

      <div class="ce-card">
        <div class="ce-card-title">\u5DE5\u827A\u9884\u6F14 \xB7 3D \u6253\u5370\u5207\u7247\u4E0E CNC \u5200\u8DEF</div>
        <div class="ce-toggle-grid two">
          <button type="button" class="ce-pill-toggle" id="tog-slice">3D \u6253\u5370\u5207\u7247\u5C42\u7EB9</button>
          <button type="button" class="ce-pill-toggle" id="tog-cnc">CNC \u4E09\u8F74\u7CBE\u94E3\u5200\u8DEF</button>
        </div>
        <div id="slice-control-wrap" class="ce-sub-panel" hidden>
          <div class="ce-slider-head">
            <span>SLS PA12-CF \u5207\u7247\u5C42\u8FDB\u5EA6 (0.12 mm/\u5C42)</span>
            <strong class="ce-num" id="slice-pct-val">55% \xB7 L118/215</strong>
          </div>
          <input type="range" id="rng-slice-pct" min="5" max="100" step="1" value="55" />
        </div>
        <div id="cnc-info-wrap" class="ce-sub-panel" hidden>
          <div class="ce-mini-note">17-4PH H900 \u4E0B\u988C &amp; 6061 \u56DB\u8FDE\u6746 \xB7 \xD84 mm TiAlN \u56DB\u5203\u7ACB\u94E3\u5200 \xB7 S8200 / F640 mm/min \xB7 \u7C97\u52A0\u5DE5+\u7B49\u9AD8\u7CBE\u94E3</div>
        </div>
      </div>

      <div class="ce-card">
        <div class="ce-card-head-row">
          <span class="ce-card-title" style="margin:0">\u591A\u7EA7 BOM \u4E0E 2460.0 g \u4E2D\u6027\u6D6E\u529B\u5BF9\u8D26</span>
          <span class="ce-dim-tag ce-num" id="bom-total-badge">2460.0 g</span>
        </div>
        <div class="ce-buoy-reconcile" id="bom-reconcile">
          <span>\u7ED3\u6784\u4EF6/\u6253\u5370/CNC <strong class="ce-num">1418 g</strong></span>
          <span>\u5916\u8D2D\u8235\u673A/\u7535\u82AF/\u914D\u91CD <strong class="ce-num">1042 g</strong></span>
          <span>\u6392\u6C34\u91CF <strong class="ce-num">2460.0 g</strong></span>
        </div>
        <input id="bom-search" class="ce-search-input" type="search" placeholder="\u7B5B\u9009 BOM \u7269\u6599\u7F16\u53F7\u3001\u6750\u8D28\u6216\u5DE5\u827A\u2026" />
        <div id="bom-list" class="ce-bom-list"></div>
      </div>

      <div class="ce-card">
        <div class="ce-card-head-row">
          <span class="ce-card-title" style="margin:0">\u5B8C\u6574\u5DE5\u7A0B\u4EA4\u4ED8\u5305\u4E0B\u8F7D</span>
          <span class="ce-dim-tag" id="dl-count-badge">\u52A0\u8F7D\u4E2D\u2026</span>
        </div>
        <div id="download-list" class="ce-dl-list"></div>
      </div>
    `,o("btn-asm-play").onclick=()=>{let oe=!i.assemblyPlaying,ue=i.assemblyStep==null||i.assemblyStep>=5.95?1:i.assemblyStep;e({assemblyPlaying:oe,assemblyStep:ue,explode:0,swimPlaying:!1})},o("btn-asm-exit").onclick=()=>{e({assemblyPlaying:!1,assemblyStep:null})},o("rng-asm-step").oninput=oe=>{e({assemblyPlaying:!1,assemblyStep:parseFloat(oe.target.value),explode:0})},o("tog-slice").onclick=()=>{let oe=!i.printSliceOn;e({printSliceOn:oe,cncPreviewOn:oe?!1:i.cncPreviewOn})},o("tog-cnc").onclick=()=>{let oe=!i.cncPreviewOn;e({cncPreviewOn:oe,printSliceOn:oe?!1:i.printSliceOn})},o("rng-slice-pct").oninput=oe=>{e({printSliceOn:!0,printSlicePct:parseFloat(oe.target.value)})},o("bom-search").oninput=oe=>{q=oe.target.value.trim().toLowerCase(),je()},je(),Ne()}function ot(){let J=I?.bom?.items||I?.bom||I?.bom_items||I?.bill_of_materials||I?.parts,oe=Array.isArray(J)?J:null;return Array.isArray(oe)&&oe.length>0?oe.map((ue,Te)=>({id:ue.part_no||ue.id||ue.code||`PX7-${String(Te+1).padStart(2,"0")}`,name:ue.name||ue.title||ue.part_name||"\u90E8\u4EF6",sub:ue.subsystem||ue.category||ue.group||"\u5B50\u7CFB\u7EDF",mat:ue.material||ue.mat||"\u5DE5\u7A0B\u6750\u6599",process:ue.process||ue.mfg_process||ue.wall_infill||ue.notes||"",qty:ue.qty??ue.quantity??1,mass_g:Number(ue.total_mass_g??ue.mass_g??Number(ue.unit_mass_g||0)*Number(ue.qty||1))||0})):E_}function je(){let J=o("bom-list");if(!J)return;let oe=ot(),ue=oe.reduce((_e,nt)=>_e+(Number.isFinite(nt.mass_g)?nt.mass_g:0),0),Te=o("bom-total-badge");Te&&ue>0&&(Te.textContent=`${ue.toFixed(1)} g`);let Be=oe.filter(_e=>q?`${_e.id} ${_e.name} ${_e.sub} ${_e.mat} ${_e.process}`.toLowerCase().includes(q):!0);J.innerHTML=Be.map(_e=>`
      <div class="ce-bom-row">
        <div class="ce-bom-main">
          <span class="ce-bom-name">${bn(_e.name)}</span>
          <span class="ce-num ce-bom-mass">${_e.mass_g.toFixed(1)} g</span>
        </div>
        <div class="ce-bom-sub">${bn(_e.id)} \xB7 ${bn(_e.mat)}${_e.process?" \xB7 "+bn(_e.process):""} \xB7 \xD7${_e.qty}</div>
      </div>`).join("")}function Ne(){let J=o("download-list"),oe=o("dl-count-badge");if(!J)return;let ue=I?.downloads?.items||I?.downloads||I?.files||I?.artifacts||I?.deliverables,Te=Array.isArray(ue)?ue:null;if(!Array.isArray(Te)||Te.length===0){oe&&(oe.textContent="\u7B49\u5F85\u5236\u9020\u6570\u636E\u5305\u2026"),J.innerHTML='<div class="ce-empty-note">\u6B63\u5728\u8BFB\u53D6 <code>./data/mfg_bundle.json</code> \u5236\u9020\u4E0E CAD \u4EA4\u4ED8\u5305\u7D22\u5F15\u2026</div>';return}oe&&(oe.textContent=`\u5171 ${Te.length} \u9879`),J.innerHTML=Te.map(Be=>{let _e=Be.badge||Be.type||Be.format||"FILE",nt=Be.title||Be.label||Be.name||Be.filename||"\u5DE5\u7A0B\u6587\u4EF6",it=Be.size_human||T_(Number(Be.size_bytes??Be.bytes))||"",rt=Be.desc||Be.description||"",lt=Be.href||Be.url||(Be.filename?`./downloads/${Be.filename}`:"#");return`
        <a class="ce-dl-item" href="${bn(lt)}" download>
          <div class="ce-dl-top">
            <span class="ce-dl-badge">${bn(_e)}</span>
            <span class="ce-dl-title">${bn(nt)}</span>
            <span class="ce-dl-size ce-num">${bn(it)}</span>
          </div>
          ${rt?`<div class="ce-dl-desc">${bn(rt)}</div>`:""}
        </a>`}).join("")}function $(){if(C)if(i.mode==="explode"){C.hidden=!1;let J=Math.round(i.explode*100);C.innerHTML=`
        <span class="ce-pop-label">\u7206\u70B8\u62C6\u89E3</span>
        <input type="range" id="pop-explode" min="0" max="100" step="1" value="${J}" />
        <strong class="ce-num ce-pop-val" id="pop-explode-val">${J}%</strong>
      `,o("pop-explode").oninput=oe=>{let ue=parseFloat(oe.target.value)/100;e({explode:ue,assemblyStep:null})}}else if(i.mode==="section"){C.hidden=!1;let J=Math.round((i.sectionPos||0)*100);C.innerHTML=`
        <span class="ce-pop-label">\u5B9E\u65F6\u5256\u5207</span>
        <div class="ce-axis-group">
          ${["x","y","z"].map(oe=>`<button type="button" class="ce-axis-btn ${i.sectionAxis===oe?"active":""}" data-ax="${oe}">${oe.toUpperCase()}</button>`).join("")}
        </div>
        <input type="range" id="pop-sec" min="-100" max="100" step="1" value="${J}" />
        <strong class="ce-num ce-pop-val" id="pop-sec-val">${J}%</strong>
      `;for(let oe of C.querySelectorAll(".ce-axis-btn"))oe.onclick=()=>e({sectionEnabled:!0,sectionAxis:oe.dataset.ax});o("pop-sec").oninput=oe=>{e({sectionEnabled:!0,sectionPos:parseFloat(oe.target.value)/100})}}else C.hidden=!0,C.innerHTML=""}let te="",Me="";function Ge(){let J=c();d&&(d.textContent=`${J.cruiseSpeedMs.toFixed(2)} m/s`),u&&(u.textContent=J.jawSF.toFixed(2),u.className=`ce-num sf-${Jr(J.jawSF)}`),h&&(h.textContent=`${J.bgMm.toFixed(1)} mm \xB7 ${J.bvhCollisions} \u7A7F\u6A21`);for(let R of m){let ke=R.dataset.mode==="avatar"?i.mode==="avatar"||i.avatarSkeleton:i.mode===R.dataset.mode;R.classList.toggle("active",ke),R.setAttribute("aria-pressed",String(ke))}if(i.mode!==te||i.sectionAxis!==Me)te=i.mode,Me=i.sectionAxis,$();else if(i.mode==="explode"){let R=o("pop-explode"),ke=o("pop-explode-val"),we=Math.round(i.explode*100);R&&Number(R.value)!==we&&(R.value=String(we)),ke&&(ke.textContent=`${we}%`)}else if(i.mode==="section"){let R=o("pop-sec"),ke=o("pop-sec-val"),we=Math.round((i.sectionPos||0)*100);R&&Number(R.value)!==we&&(R.value=String(we)),ke&&(ke.textContent=`${we}%`)}if(w)if(i.mode==="partdrag"){let R=i.selectedPartId?Qi[i.selectedPartId]:null;w.hidden=!1,w.textContent=R?`\u96F6\u4EF6\u62D6\u62FD \xB7 ${R.shortName}\uFF1A${R.dragHint}`:"\u96F6\u4EF6\u62D6\u62FD\u6A21\u5F0F\uFF1A\u76F4\u63A5\u6309\u4F4F\u4E0B\u988C / \u5C3E\u67C4 / \u80F8\u9CCD / \u900F\u660E\u4FA7\u8231 / \u955C\u773C\u62D6\u62FD\u64CD\u63A7\u5173\u8282"}else i.mode==="sixdof"?(w.hidden=!1,w.textContent="\u6574\u673A 6-DoF \u6A21\u5F0F\uFF1A\u5DE6\u952E\u81EA\u7531\u65CB\u8F6C\u59FF\u6001 \xB7 Shift+\u62D6\u62FD\u6216\u53F3\u952E\u7A7A\u95F4\u5E73\u79FB \xB7 \u6EDA\u8F6E\u7F29\u653E"):w.hidden=!0;for(let R of p){let ke=R.dataset.tab===i.activeTab;R.classList.toggle("active",ke),R.setAttribute("aria-selected",String(ke))}for(let[R,ke]of Object.entries(b))ke&&(ke.hidden=R!==i.activeTab);for(let R of Z){let ke=R.scale?i[R.key]*R.scale:i[R.key],we=o(`rng-${R.key}`),T=o(`val-${R.key}`);we&&(we.value=String(ke)),T&&(T.textContent=`${ke.toFixed(R.digits)}${R.unit}`)}o("tog-skeleton")?.classList.toggle("active",!!i.avatarSkeleton),o("tog-proxy")?.classList.toggle("active",!!i.avatarProxy),o("tog-stability")?.classList.toggle("active",!!i.avatarStability);let oe=o("bvh-text");oe&&(oe.textContent=`${J.bvhCollisions} \u65B0\u589E\u7A7F\u6A21 \xB7 \u6700\u5C0F\u95F4\u9699 ${J.minClearanceMm.toFixed(1)} mm`),o("ctrl-bg")&&(o("ctrl-bg").textContent=`${J.bgMm.toFixed(1)} mm`),o("ctrl-buoy")&&(o("ctrl-buoy").textContent=`${J.netBuoyancyG>=0?"+":""}${J.netBuoyancyG.toFixed(1)} g`);for(let R of document.querySelectorAll(".ce-part-item"))R.classList.toggle("selected",R.dataset.part===i.selectedPartId);for(let R of Zr){let ke=i[R.key],we=o(`prng-${R.key}`),T=o(`pval-${R.key}`);we&&(we.value=String(ke)),T&&(T.textContent=`${Number(ke).toFixed(R.digits)}${R.unit?" "+R.unit:""}`)}o("pm-st")&&(o("pm-st").textContent=J.strouhal.toFixed(3)),o("pm-eta")&&(o("pm-eta").textContent=`${J.froudeEffPct.toFixed(1)}%`),o("pm-bite")&&(o("pm-bite").textContent=`${J.peakBiteCapacityN.toFixed(1)} N`),o("pm-jawsf")&&(o("pm-jawsf").textContent=J.jawSF.toFixed(2),o("pm-jawsf").className=`ce-num sf-${Jr(J.jawSF)}`),o("pm-hullsf")&&(o("pm-hullsf").textContent=J.hullSF50m.toFixed(2),o("pm-hullsf").className=`ce-num sf-${Jr(J.hullSF50m)}`),o("pm-massbg")&&(o("pm-massbg").textContent=`${J.totalMassG.toFixed(1)} g \xB7 ${J.bgMm.toFixed(1)} mm`),o("srng-freq")&&(o("srng-freq").value=String(i.tail_freq_hz)),o("sval-freq")&&(o("sval-freq").textContent=`${i.tail_freq_hz.toFixed(1)} Hz`),o("srng-bite")&&(o("srng-bite").value=String(i.bite_load_n)),o("sval-bite")&&(o("sval-bite").textContent=`${Math.round(i.bite_load_n)} N`),o("srng-depth")&&(o("srng-depth").value=String(i.depth_m)),o("sval-depth")&&(o("sval-depth").textContent=`${Math.round(i.depth_m)} m`);let ue=o("btn-swim-play");ue&&(ue.textContent=i.swimPlaying?"\u23F8 \u6682\u505C\u6E38\u52A8\u5468\u671F":"\u25B6 \u64AD\u653E\u6E38\u52A8\u5468\u671F",ue.classList.toggle("playing",!!i.swimPlaying)),o("ov-wake")?.classList.toggle("active",!!i.overlayWake),o("ov-stress")?.classList.toggle("active",!!i.overlayStress),o("ov-pressure")?.classList.toggle("active",!!i.overlayPressure);let Te=o("sim-legend");Te&&(i.overlayStress?(Te.hidden=!1,o("leg-lo").textContent="20 MPa",o("leg-mid").textContent=`${Math.round(J.jawVonMisesMPa*.55)} MPa`,o("leg-hi").textContent=`${J.jawVonMisesMPa.toFixed(0)} MPa (Von Mises)`):i.overlayPressure?(Te.hidden=!1,o("leg-lo").textContent="0 MPa",o("leg-mid").textContent=`${(J.hullStressMPa*.5).toFixed(1)} MPa`,o("leg-hi").textContent=`${J.hullStressMPa.toFixed(1)} MPa (${Math.round(i.depth_m)} m)`):Te.hidden=!0);let Be=o("sim-source-badge");Be&&(Be.textContent=J.solverBacked?"sim_bundle \u771F\u5B9E\u6C42\u89E3":"\u7269\u7406\u6838\u5B9E\u65F6\u89E3\u6790",Be.classList.toggle("synced",J.solverBacked)),o("sim-pressure-tag")&&(o("sim-pressure-tag").textContent=`\u5916\u538B ${J.hydroPressureMPa.toFixed(3)} MPa`),o("sim-overload-alert")&&(o("sim-overload-alert").hidden=!J.overload);let _e=Jr(J.jawSF),nt=Jr(Math.min(J.hullSFAtCurrentDepth,J.hullSF50m));o("sf-jaw-val")&&(o("sf-jaw-val").textContent=J.jawSF.toFixed(2),o("sf-jaw-val").className=`ce-num sf-${_e}`),o("sf-jaw-bar")&&(o("sf-jaw-bar").style.width=`${Math.min(100,J.jawSF/5*100).toFixed(0)}%`,o("sf-jaw-bar").className=`bar-${_e}`),o("sf-jaw-meta")&&(o("sf-jaw-meta").textContent=`\u5CF0\u503C ${J.jawVonMisesMPa.toFixed(1)} MPa / \u5C48\u670D ${J.jawYieldMPa.toFixed(0)} MPa`);let it=i.depth_m>0?J.hullSFAtCurrentDepth:J.hullSF50m;o("sf-hull-val")&&(o("sf-hull-val").textContent=it.toFixed(2),o("sf-hull-val").className=`ce-num sf-${nt}`),o("sf-hull-bar")&&(o("sf-hull-bar").style.width=`${Math.min(100,it/6*100).toFixed(0)}%`,o("sf-hull-bar").className=`bar-${nt}`),o("sf-hull-meta")&&(o("sf-hull-meta").textContent=`\u5F53\u524D ${J.hullStressMPa.toFixed(1)} MPa \xB7 50 m \u6EE1\u6DF1 SF ${J.hullSF50m.toFixed(2)}`),o("sim-hydro-tag")&&(o("sim-hydro-tag").textContent=`T ${J.thrustN.toFixed(2)} N \xB7 \u03B7 ${J.froudeEffPct.toFixed(1)}%`),Pe(J);let rt=I?.assembly_steps||dl,lt=i.assemblyStep==null?6:Math.min(6,Math.max(1,Math.ceil(i.assemblyStep))),We=rt[lt-1]||dl[lt-1];if(o("asm-step-label")&&(o("asm-step-label").textContent=i.assemblyStep==null?"\u603B\u88C5\u5B8C\u6210 (6/6)":`\u88C5\u914D\u7B2C ${lt}/6 \u6B65`),o("rng-asm-step")&&(o("rng-asm-step").value=String(i.assemblyStep==null?6:i.assemblyStep)),o("btn-asm-play")&&(o("btn-asm-play").textContent=i.assemblyPlaying?"\u23F8 \u6682\u505C":"\u25B6 \u64AD\u653E\u88C5\u914D"),o("asm-step-note")&&We&&(o("asm-step-note").textContent=`${We.title||We.name||""} \u2014 ${We.desc||We.notes||""}`),o("tog-slice")?.classList.toggle("active",!!i.printSliceOn),o("tog-cnc")?.classList.toggle("active",!!i.cncPreviewOn),o("slice-control-wrap")&&(o("slice-control-wrap").hidden=!i.printSliceOn),o("cnc-info-wrap")&&(o("cnc-info-wrap").hidden=!i.cncPreviewOn),o("rng-slice-pct")&&(o("rng-slice-pct").value=String(Math.round(i.printSlicePct))),o("slice-pct-val")){let R=Math.max(1,Math.round(i.printSlicePct/100*215));o("slice-pct-val").textContent=`${Math.round(i.printSlicePct)}% \xB7 L${R}/215`}X()}function ve(J){I=J,je(),Ne(),Ge()}return he(),re(),ce(),Ae(),Ge(),{syncUI:Ge,showToast:N,hydrateMfgBundle:ve,syncDrawerState:X}}var ft=(i,e,t)=>Math.min(t,Math.max(e,i)),A_=Math.PI/180,Gc=180/Math.PI,R_=fetch("./assets/px7-base.bin").then(i=>{if(!i.ok)throw new Error(`px7-base.bin HTTP ${i.status}`);return i.arrayBuffer()}),C_=fetch("./assets/px7-detail.bin").then(i=>i.ok?i.arrayBuffer():null).catch(()=>null),P_=fetch("./data/sim_bundle.json").then(i=>i.ok?i.json():null).catch(()=>null),I_=fetch("./data/mfg_bundle.json").then(i=>i.ok?i.json():null).catch(()=>null),L_=window.innerWidth<=820,F={mode:"orbit",uiVisible:!0,drawerOpen:!L_,activeTab:"control",selectedPartId:null,jawGapeDeg:14,tailSwingDeg:0,pecPitchDeg:0,coverOpen:0,stalkExtend:0,eyeInspect:0,explode:0,posePos:new D(0,0,0),poseQuat:new kt,sectionEnabled:!1,sectionAxis:"x",sectionPos:0,avatarSkeleton:!1,avatarProxy:!1,avatarStability:!1,...hl,...Hc,swimPlaying:!1,swimPhase:0,overlayWake:!1,overlayStress:!1,overlayPressure:!1,assemblyStep:null,assemblyPlaying:!1,printSliceOn:!1,printSlicePct:55,cncPreviewOn:!1,time:0,loadedBase:!1,loadedDetail:!1,loadedSimBundle:!1,loadedMfgBundle:!1},en=document.getElementById("viewport"),fl=document.getElementById("loading-badge"),nr=document.getElementById("part-tag-svg"),D_=document.getElementById("part-tag-line"),ad=document.getElementById("part-tag-dot"),es=document.getElementById("part-tag-pill"),Wn=new il({canvas:en,antialias:!0,alpha:!0,powerPreference:"high-performance",preserveDrawingBuffer:!0});Wn.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5));Wn.setSize(window.innerWidth,window.innerHeight,!1);Wn.outputColorSpace=En;Wn.toneMapping=Ur;Wn.toneMappingExposure=1.12;Wn.shadowMap.enabled=!0;Wn.shadowMap.type=co;Wn.localClippingEnabled=!0;var oi=new as,qt=new dn(36,window.innerWidth/window.innerHeight,.08,90),N_=new D(-.46,.21,.862).normalize();function qc(){let i=window.innerWidth,e=window.innerHeight,n=(F.uiVisible&&F.drawerOpen&&i>820?i-352:i)/Math.max(1,e),s=F.uiVisible?7.9:6.9,r=n<1.15?s*(1.02/Math.max(.42,n)):s,a=F.uiVisible?i<=820?-.05:-.14:.08,l=new D(.68,a,0),c=l.clone().addScaledVector(N_,r);return{target:l,pos:c}}var dd=qc();qt.position.copy(dd.pos);var Gt=new ol(qt,en);Gt.enableDamping=!0;Gt.dampingFactor=.08;Gt.minDistance=1.9;Gt.maxDistance=26;Gt.target.copy(dd.target);Gt.update();var F_=new Pr("#a6f2e8","#09151a",.95);oi.add(F_);var li=new os("#f4fbf9",2.45);li.position.set(-4,6.2,5.2);li.castShadow=!0;li.shadow.mapSize.set(1024,1024);li.shadow.camera.near=1;li.shadow.camera.far=20;li.shadow.camera.left=-4.2;li.shadow.camera.right=4.2;li.shadow.camera.top=3.2;li.shadow.camera.bottom=-3.2;li.shadow.bias=-6e-4;oi.add(li);var fd=new os("#38bdf8",1.65);fd.position.set(4.8,2.8,-4.6);oi.add(fd);var pd=new os("#15cfa9",.65);pd.position.set(1.2,-3.2,3.8);oi.add(pd);var pl=new Ci("#22e0c4",1.8,12,1.4);pl.position.set(.4,3.8,1.8);oi.add(pl);var ea=new Lt;ea.position.set(.55,-1.42,0);var od=[1.4,2.3,3.2];for(let i=0;i<od.length;i++){let e=od[i],t=Array.from({length:72},(s,r)=>{let a=r/72*Math.PI*2;return new D(Math.cos(a)*e,0,Math.sin(a)*e)}),n=new Ti(new Mt().setFromPoints(t),new Vt({color:1029531,transparent:!0,opacity:.16-i*.04}));ea.add(n)}var Yc=new at(new wr(3.4,48),new Tr({opacity:.28}));Yc.rotation.x=-Math.PI/2;Yc.receiveShadow=!0;ea.add(Yc);oi.add(ea);var ds=new Lt;ds.name="SerrasalPX7Assembly";oi.add(ds);var jr=new Tn(new D(-1,0,0),.75),Qt=null,ta=null,Xn=null,$c=null,Kr=ul(F,F,F),Gn=null,ld={hero:{target:new D(.55,.08,0),pos:new D(-2.35,1.35,5.25)},front:{target:new D(.35,.04,0),pos:new D(-4.4,.45,.65)},side:{target:new D(.65,.1,0),pos:new D(.65,.3,6.2)},top:{target:new D(.65,.1,0),pos:new D(.4,6.2,1.2)},jaw:{target:new D(-.62,-.26,.06),pos:new D(-2.35,.35,2.65)},flank:{target:new D(.58,.12,.12),pos:new D(-.25,.95,4.45)},tail:{target:new D(1.9,.1,0),pos:new D(.95,1.15,4.85)}};function Xc(i,e,t=.45){Gn={startPos:qt.position.clone(),endPos:e.clone(),startTarget:Gt.target.clone(),endTarget:i.clone(),elapsed:0,dur:t}}function Zc(i="hero"){if(i==="hero"){let t=qc();Xc(t.target,t.pos,.45);return}let e=ld[i]||ld.hero;Xc(e.target,e.pos,.45)}Gt.addEventListener("start",()=>{Gn=null});function Jc(){let i=window.innerWidth,e=window.innerHeight,t=F.uiVisible&&F.drawerOpen&&i>820?176:0;qt.aspect=i/e,t>0?qt.setViewOffset(i,e,t,0,i,e):qt.clearViewOffset(),qt.updateProjectionMatrix()}function ml(){if(!Qt)return;if(!F.sectionEnabled){Qt.setClippingPlanes([]);return}let i=F.sectionAxis||"x",e=ft(F.sectionPos||0,-1,1);i==="x"?jr.set(new D(-1,0,0),.75+e*2.15):i==="y"?jr.set(new D(0,-1,0),.1+e*1.45):jr.set(new D(0,0,-1),e*1.18),Qt.setClippingPlanes([jr])}function ir(){return Kr=ul(F,F,F),Kr}function U_(){return Kr}function gl(i){let t=["orbit","sixdof","partdrag","explode","section","avatar"].includes(i)?i:"orbit";F.mode=t,t==="explode"&&F.explode<.05&&(F.explode=.45,F.assemblyStep=null),t==="section"?F.sectionEnabled=!0:t!=="partdrag"&&F.sectionEnabled&&t!=="section"&&(F.sectionEnabled=!1),t==="avatar"&&(F.avatarSkeleton=!0,F.avatarStability=!0),Gt.enabled=t!=="sixdof",ml(),ir(),Xn?.syncUI()}function jc(i){["control","parametric","sim","mfg"].includes(i)&&(F.activeTab=i,Xn?.syncUI())}function xi(i={}){if(!i||typeof i!="object")return Qr();let e=["jawGapeDeg","tailSwingDeg","pecPitchDeg","coverOpen","stalkExtend","eyeInspect","explode","sectionPos","caudal_aspect_ratio","tail_amplitude_deg","jaw_lever_ratio","pc_wall_mm","pec_span_mm","tail_freq_hz","bite_load_n","depth_m","printSlicePct"];for(let n of e)i[n]!==void 0&&Number.isFinite(Number(i[n]))&&(F[n]=Number(i[n]));i.jaw_gape_deg!==void 0&&(F.jawGapeDeg=ft(Number(i.jaw_gape_deg),0,36)),i.tail_swing_deg!==void 0&&(F.tailSwingDeg=ft(Number(i.tail_swing_deg),-24,24)),i.pec_pitch_deg!==void 0&&(F.pecPitchDeg=ft(Number(i.pec_pitch_deg),-30,30)),i.cover_open!==void 0&&(F.coverOpen=ft(Number(i.cover_open),0,1)),F.jawGapeDeg=ft(F.jawGapeDeg,0,36),F.tailSwingDeg=ft(F.tailSwingDeg,-24,24),F.pecPitchDeg=ft(F.pecPitchDeg,-30,30),F.coverOpen=ft(F.coverOpen,0,1),F.stalkExtend=ft(F.stalkExtend,0,1),F.eyeInspect=ft(F.eyeInspect,0,1),F.explode=ft(F.explode,0,1),F.sectionPos=ft(F.sectionPos,-1,1),F.caudal_aspect_ratio=ft(F.caudal_aspect_ratio,2.4,4.6),F.tail_amplitude_deg=ft(F.tail_amplitude_deg,12,32),F.jaw_lever_ratio=ft(F.jaw_lever_ratio,1.05,1.85),F.pc_wall_mm=ft(F.pc_wall_mm,2.5,7),F.pec_span_mm=ft(F.pec_span_mm,80,150),F.tail_freq_hz=ft(F.tail_freq_hz,1,5),F.bite_load_n=ft(F.bite_load_n,40,220),F.depth_m=ft(F.depth_m,0,50),F.printSlicePct=ft(F.printSlicePct,0,100);let t=["sectionEnabled","avatarSkeleton","avatarProxy","avatarStability","swimPlaying","overlayWake","overlayStress","overlayPressure","assemblyPlaying","printSliceOn","cncPreviewOn"];for(let n of t)i[n]!==void 0&&(F[n]=!!i[n]);return i.sectionAxis&&["x","y","z"].includes(String(i.sectionAxis).toLowerCase())&&(F.sectionAxis=String(i.sectionAxis).toLowerCase()),i.selectedPartId!==void 0&&(F.selectedPartId=i.selectedPartId&&Qi[i.selectedPartId]?i.selectedPartId:null,ta?.setSelectedPart(F.selectedPartId)),i.assemblyStep!==void 0&&(F.assemblyStep=i.assemblyStep==null?null:ft(Number(i.assemblyStep),1,6)),i.mode&&gl(i.mode),i.activeTab&&jc(i.activeTab),Array.isArray(i.posePosition)&&i.posePosition.length===3&&F.posePos.set(ft(Number(i.posePosition[0]),-2.2,2.2),ft(Number(i.posePosition[1]),-1.6,1.6),ft(Number(i.posePosition[2]),-2.2,2.2)),ml(),ir(),Xn?.syncUI(),Qr()}function O_(){Object.assign(F,hl),ir(),Xn?.syncUI()}function Kc(){F.mode="orbit",F.selectedPartId=null,F.jawGapeDeg=14,F.tailSwingDeg=0,F.pecPitchDeg=0,F.coverOpen=0,F.stalkExtend=0,F.eyeInspect=0,F.explode=0,F.posePos.set(0,0,0),F.poseQuat.identity(),F.sectionEnabled=!1,F.sectionAxis="x",F.sectionPos=0,F.avatarSkeleton=!1,F.avatarProxy=!1,F.avatarStability=!1,Object.assign(F,hl,Hc),F.swimPlaying=!1,F.overlayWake=!1,F.overlayStress=!1,F.overlayPressure=!1,F.assemblyStep=null,F.assemblyPlaying=!1,F.printSliceOn=!1,F.printSlicePct=55,F.cncPreviewOn=!1,Gt.enabled=!0,ta?.setSelectedPart(null),ml(),ir(),Zc("hero"),Xn?.syncUI()}function B_(i){if(F.uiVisible=!!i,document.body.classList.toggle("ce-ui-hidden",!F.uiVisible),Jc(),!F.uiVisible){let e=qc();Gn=null,qt.position.copy(e.pos),Gt.target.copy(e.target),Gt.update()}}function md(i){if(!Qt||!Qi[i])return;F.selectedPartId=i,ta?.setSelectedPart(i);let e=Qt.getPartWorldCenter(i,new D),t=qt.position.clone().sub(Gt.target).normalize();Xc(e,e.clone().addScaledVector(t,3.1),.42),Xn?.syncUI()}function Qr(){let i=ir(),e=new kn().setFromQuaternion(F.poseQuat,"YXZ");return qt.updateMatrixWorld(),{slug:"serrasal",mode:F.mode,uiVisible:F.uiVisible,drawerOpen:F.drawerOpen,activeTab:F.activeTab,selectedPartId:F.selectedPartId,joints:{jawGapeDeg:+F.jawGapeDeg.toFixed(2),tailSwingDeg:+F.tailSwingDeg.toFixed(2),pecPitchDeg:+F.pecPitchDeg.toFixed(2),coverOpen:+F.coverOpen.toFixed(3),stalkExtend:+F.stalkExtend.toFixed(3),eyeInspect:+F.eyeInspect.toFixed(3)},pose6Dof:{position:F.posePos.toArray().map(t=>+t.toFixed(3)),rotationDeg:[+(e.x*Gc).toFixed(1),+(e.y*Gc).toFixed(1),+(e.z*Gc).toFixed(1)]},explode:+F.explode.toFixed(3),section:{enabled:F.sectionEnabled,axis:F.sectionAxis,pos:+F.sectionPos.toFixed(3)},avatar:{enabled:F.mode==="avatar"||F.avatarSkeleton||F.avatarProxy||F.avatarStability,skeleton:F.avatarSkeleton,proxy:F.avatarProxy,stability:F.avatarStability},parametric:{caudal_aspect_ratio:F.caudal_aspect_ratio,tail_amplitude_deg:F.tail_amplitude_deg,jaw_lever_ratio:F.jaw_lever_ratio,pc_wall_mm:F.pc_wall_mm,pec_span_mm:F.pec_span_mm},sim:{tail_freq_hz:F.tail_freq_hz,bite_load_n:F.bite_load_n,depth_m:F.depth_m,playing:F.swimPlaying,overlays:{wake:F.overlayWake,stress:F.overlayStress,pressure:F.overlayPressure},metrics:i},mfg:{assemblyStep:F.assemblyStep,assemblyPlaying:F.assemblyPlaying,printSliceOn:F.printSliceOn,printSlicePct:F.printSlicePct,cncPreviewOn:F.cncPreviewOn},bvh:{collisions:i.bvhCollisions,minClearanceMm:i.minClearanceMm},camera:{position:qt.position.toArray().map(t=>+t.toFixed(3)),target:Gt.target.toArray().map(t=>+t.toFixed(3)),viewMatrix:Array.from(qt.matrixWorldInverse.elements).map(t=>+t.toFixed(4))},loaded:{base:F.loadedBase,detail:F.loadedDetail,simBundle:F.loadedSimBundle,mfgBundle:F.loadedMfgBundle}}}var cd=new Dr,Wc=new Ye;function _l(i,e){if(!Qt)return null;let t=en.getBoundingClientRect();Wc.x=(i-t.left)/t.width*2-1,Wc.y=-((e-t.top)/t.height)*2+1,cd.setFromCamera(Wc,qt);let n=cd.intersectObjects(Qt.allMeshes,!1);for(let s of n)if(s.object.visible&&!(F.sectionEnabled&&jr.distanceToPoint(s.point)<-.005))return s;return null}var Et={active:!1,kind:null,partId:null,pointerId:null,startX:0,startY:0,lastX:0,lastY:0,moved:0};en.addEventListener("contextmenu",i=>{F.mode==="sixdof"&&i.preventDefault()});en.addEventListener("pointerdown",i=>{if(Qt){if(Et.startX=i.clientX,Et.startY=i.clientY,Et.lastX=i.clientX,Et.lastY=i.clientY,Et.moved=0,Et.pointerId=i.pointerId,F.mode==="sixdof"){Et.active=!0,Et.kind=i.button===2||i.shiftKey?"sixdof-pan":"sixdof-rot",Gt.enabled=!1,en.setPointerCapture(i.pointerId),en.style.cursor="grabbing";return}if(F.mode==="partdrag"){let e=_l(i.clientX,i.clientY);if(e){let t=e.object.userData.partId||"hull_core";Et.active=!0,Et.kind="part",Et.partId=t,Gt.enabled=!1,en.setPointerCapture(i.pointerId),en.style.cursor="grabbing",xi({selectedPartId:t,assemblyStep:null});return}Gt.enabled=!0;return}Et.active=!0,Et.kind="click"}});en.addEventListener("pointermove",i=>{if(!Qt)return;let e=i.clientX-Et.lastX,t=i.clientY-Et.lastY;if(Et.lastX=i.clientX,Et.lastY=i.clientY,Et.moved+=Math.hypot(e,t),!Et.active){if(F.mode==="partdrag"){let n=_l(i.clientX,i.clientY);en.style.cursor=n?"grab":"default"}else F.mode==="sixdof"?en.style.cursor="move":en.style.cursor="default";return}if(Et.kind==="sixdof-rot"){let n=new kt().setFromAxisAngle(new D(0,1,0),e*.0085),s=new D(1,0,0).applyQuaternion(qt.quaternion),r=new kt().setFromAxisAngle(s,t*.0085);F.poseQuat.premultiply(n).premultiply(r).normalize();return}if(Et.kind==="sixdof-pan"){let s=qt.position.distanceTo(Gt.target)*.0018,r=new D(1,0,0).applyQuaternion(qt.quaternion),a=new D(0,1,0).applyQuaternion(qt.quaternion);F.posePos.addScaledVector(r,e*s).addScaledVector(a,-t*s),F.posePos.x=ft(F.posePos.x,-2.2,2.2),F.posePos.y=ft(F.posePos.y,-1.5,1.5),F.posePos.z=ft(F.posePos.z,-2.2,2.2);return}if(Et.kind==="part"){let n=Et.partId;if(n==="jaw_4bar"||n==="teeth_array")xi({jawGapeDeg:ft(F.jawGapeDeg+t*.24,0,36)});else if(n==="stalk_peduncle"||n==="caudal_fin")xi({tailSwingDeg:ft(F.tailSwingDeg+e*.24,-24,24),swimPlaying:!1});else if(n==="pec_fins")xi({pecPitchDeg:ft(F.pecPitchDeg-t*.24,-30,30)});else if(n==="glass_covers"||n==="mech_gears"||n==="coils_drive")xi({coverOpen:ft(F.coverOpen+(e-t*.65)*.0048,0,1)});else if(n==="eye_optical")xi({eyeInspect:ft(F.eyeInspect+e*.0055,0,1)});else{let s=new kt().setFromAxisAngle(new D(0,1,0),e*.006),r=new kt().setFromAxisAngle(new D(0,0,1),t*.006);F.poseQuat.premultiply(s).premultiply(r).normalize()}}});function gd(i){if(!Et.active)return;let e=Et.kind==="click"&&Et.moved<5;if(Et.active=!1,Et.kind=null,Et.pointerId!=null&&en.hasPointerCapture(Et.pointerId)&&en.releasePointerCapture(Et.pointerId),Et.pointerId=null,Gt.enabled=F.mode!=="sixdof",en.style.cursor=F.mode==="sixdof"?"move":"default",e){let t=_l(i.clientX,i.clientY),n=t?t.object.userData.partId:null;xi({selectedPartId:n===F.selectedPartId?null:n})}}en.addEventListener("pointerup",gd);en.addEventListener("pointercancel",gd);en.addEventListener("dblclick",i=>{let e=_l(i.clientX,i.clientY);e&&e.object.userData.partId&&md(e.object.userData.partId)});en.addEventListener("wheel",i=>{if(F.mode!=="sixdof")return;i.preventDefault();let e=qt.position.clone().sub(Gt.target),t=ft(e.length()*(1+Math.sign(i.deltaY)*.08),1.9,26);qt.position.copy(Gt.target).add(e.normalize().multiplyScalar(t))},{passive:!1});var z_=new D;function k_(i,e){switch(i){case"jaw_4bar":case"teeth_array":return`\u5F20\u5408 ${F.jawGapeDeg.toFixed(1)}\xB0 \xB7 \u54AC\u5408 SF ${e.jawSF.toFixed(2)}`;case"stalk_peduncle":case"caudal_fin":return`\u6446\u89D2 ${F.tailSwingDeg.toFixed(1)}\xB0 \xB7 AR ${F.caudal_aspect_ratio.toFixed(2)} \xB7 \u5DE1\u822A ${e.cruiseSpeedMs} m/s`;case"pec_fins":return`\u4FEF\u4EF0 ${F.pecPitchDeg>0?"+":""}${F.pecPitchDeg.toFixed(1)}\xB0 \xB7 \u5C55\u957F ${F.pec_span_mm} mm`;case"glass_covers":return`\u5F00\u542F ${Math.round(F.coverOpen*100)}% \xB7 \u58C1\u539A ${F.pc_wall_mm.toFixed(1)} mm \xB7 50m SF ${e.hullSF50m}`;case"coils_drive":return`\u7A33\u5FC3\u9AD8 BG ${e.bgMm.toFixed(1)} mm \xB7 \u51C0\u6D6E\u529B ${e.netBuoyancyG.toFixed(1)} g`;case"mech_gears":return`\u56DB\u8FDE\u6746\u529B\u81C2\u6BD4 ${F.jaw_lever_ratio.toFixed(2)}:1 \xB7 0 \u7A7F\u6A21`;default:return`${Qi[i]?.cadId||"PX-7"} \xB7 \u6574\u673A ${e.totalMassG.toFixed(1)} g`}}function H_(){if(!es||!nr||!Qt||!F.selectedPartId||!F.uiVisible){es&&(es.hidden=!0),nr&&(nr.style.display="none");return}let i=Qi[F.selectedPartId];if(!i)return;let e=Qt.getPartWorldCenter(F.selectedPartId,z_);if(e.project(qt),e.z>1||e.z<-1){es.hidden=!0,nr.style.display="none";return}let t=window.innerWidth,n=window.innerHeight,s=F.drawerOpen&&t>820?352:0,r=(e.x*.5+.5)*t,a=(-e.y*.5+.5)*n,l=ft(r+(r>(t-s)*.55?-185:68),16,Math.max(24,t-s-228)),c=ft(a-56,62,n-150);nr.style.display="",nr.setAttribute("viewBox",`0 0 ${t} ${n}`),ad.setAttribute("cx",r.toFixed(1)),ad.setAttribute("cy",a.toFixed(1));let o=l+(l>r?0:210),d=c+22,u=r+(o-r)*.45;D_.setAttribute("d",`M${r.toFixed(1)},${a.toFixed(1)} L${u.toFixed(1)},${d.toFixed(1)} L${o.toFixed(1)},${d.toFixed(1)}`),es.hidden=!1,es.style.left=`${l.toFixed(0)}px`,es.style.top=`${c.toFixed(0)}px`;let h=Kr;es.innerHTML=`
    <div class="pt-head"><strong>${i.name}</strong><span class="ce-num">${i.mass_g.toFixed(0)} g</span></div>
    <div class="pt-mat">${i.material}</div>
    <div class="pt-metric ce-num">${k_(i.id,h)}</div>
  `}$c=sd({state:F,applyControlSignal:xi,getLiveState:Qr,resetAll:Kc,setMode:gl,setActiveTab:jc,setCameraPreset:Zc});Xn=rd({state:F,applyControlSignal:xi,setMode:gl,setActiveTab:jc,resetAll:Kc,resetParams:O_,execNL:i=>$c.execNaturalLanguage(i),focusPart:md,getMetrics:U_});window.CANTUS_ENG={execNaturalLanguage:i=>{let e=$c.execNaturalLanguage(i);return Xn?.showToast(e.summary,!e.ok),e},execNL:i=>window.CANTUS_ENG.execNaturalLanguage(i),executeNL:i=>window.CANTUS_ENG.execNaturalLanguage(i),applyControlSignal:xi,getLiveState:Qr,getState:Qr,setMode:gl,setUiVisible:B_,setCameraPreset:Zc,reset:Kc};window.addEventListener("resize",()=>{Wn.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),Wn.setSize(window.innerWidth,window.innerHeight,!1),window.innerWidth<=820&&F.drawerOpen,Jc()});Jc();var hd=new kt,V_=new D(0,0,1),ud=performance.now();function _d(i){requestAnimationFrame(_d);let e=Math.min(.05,(i-ud)*.001);if(ud=i,F.time+=e,F.swimPlaying&&(F.swimPhase+=e*F.tail_freq_hz*Math.PI*2),F.assemblyPlaying){let r=(F.assemblyStep==null?1:F.assemblyStep)+e*.72;r>=6?(F.assemblyStep=6,F.assemblyPlaying=!1,Xn?.syncUI()):(F.assemblyStep=r,Xn?.syncUI())}pl.position.x=.4+Math.sin(F.time*.9)*1.1,pl.position.z=1.6+Math.cos(F.time*.7)*.9;let t=-F.pecPitchDeg*.85*A_;hd.setFromAxisAngle(V_,t),ds.quaternion.copy(F.poseQuat).multiply(hd);let n=F.swimPlaying?Math.sin(F.swimPhase*.5)*.035:Math.sin(F.time*1.3)*.015;if(ds.position.copy(F.posePos),ds.position.y+=n,Gn){Gn.elapsed+=e;let s=ft(Gn.elapsed/Gn.dur,0,1),r=s*s*(3-2*s);qt.position.lerpVectors(Gn.startPos,Gn.endPos,r),Gt.target.lerpVectors(Gn.startTarget,Gn.endTarget,r),s>=1&&(Gn=null)}Gt.enabled&&Gt.update(),ea.visible=qt.position.y>-1.32,Qt&&(Qt.applyRigPose(F),ta?.update(F,Kr),H_()),Wn.render(oi,qt)}async function G_(){try{let i=await R_;Qt=await Ku(i),ds.add(Qt.root),ta=id({scene:oi,assemblyGroup:ds,rig:Qt}),F.loadedBase=!0,Qt.applyRigPose(F),ml(),fl&&(fl.hidden=!0),requestAnimationFrame(()=>{try{let e=new Qs(Wn),t=new ll,n=e.fromScene(t,.04);oi.environment=n.texture,oi.environmentIntensity=.88,t.dispose(),e.dispose(),Qt.setMaterialMode("studio")}catch(e){console.warn("PMREM fallback to lean PBR:",e)}}),C_.then(async e=>{!e||!Qt||(await Qt.mountDetailPack(e),F.loadedDetail=!0)}),P_.then(e=>{e&&(ed(e),F.loadedSimBundle=!0,ir(),Xn?.syncUI())}),I_.then(e=>{e&&(F.loadedMfgBundle=!0,Xn?.hydrateMfgBundle(e))})}catch(i){console.error("PX-7 load error:",i),fl&&(fl.textContent="\u4E09\u7EF4\u6837\u673A\u52A0\u8F7D\u5931\u8D25\uFF0C\u8BF7\u5237\u65B0\u91CD\u8BD5")}}requestAnimationFrame(_d);G_();})();
