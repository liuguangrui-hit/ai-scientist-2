(()=>{var Su=0,Mc=1,Eu=2;var Es=1,Tu=2,rr=3,bn=0,rn=1,Ot=2,Ts=0,or=1,Zr=2,Sc=3,Ec=4,wu=5;var ws=100,Au=101,Ru=102,Cu=103,Pu=104,Iu=200,Lu=201,Du=202,Nu=203,Tc=204,wc=205,Uu=206,Fu=207,Ou=208,Bu=209,zu=210,ku=211,Hu=212,Gu=213,Vu=214,Zo=0,Ko=1,jo=2,$s=3,Qo=4,ea=5,ta=6,na=7,Ac=0,Wu=1,Xu=2,hi=0,Rc=1,Cc=2,Pc=3,Kr=4,Ic=5,Lc=6,Dc=7;var Nc=300,As=301,ar=302,Ua=303,Fa=304,ia=1e3,ai=1001,fs=1002,jt=1003,qu=1004;var jr=1005;var Qt=1006,Oa=1007;var Ci=1008;var Tn=1009,Uc=1010,Fc=1011,lr=1012,Ba=1013,jn=1014,Qn=1015,ei=1016,za=1017,ka=1018,Rs=1020,Oc=35902,Bc=35899,zc=1021,kc=1022,ti=1023,Ei=1026,Pi=1027,Hc=1028,Ha=1029,Ki=1030,Ga=1031;var Va=1033,Qr=33776,eo=33777,to=33778,no=33779,Wa=35840,Xa=35841,qa=35842,Ya=35843,$a=36196,Ja=37492,Za=37496,Ka=37488,ja=37489,io=37490,Qa=37491,el=37808,tl=37809,nl=37810,il=37811,sl=37812,rl=37813,ol=37814,al=37815,ll=37816,cl=37817,hl=37818,ul=37819,dl=37820,fl=37821,pl=36492,ml=36494,gl=36495,xl=36283,_l=36284,so=36285,yl=36286;var Cr=2300,sa=2301,$o=2302,uc=2303,dc=2400,fc=2401,pc=2402;var Yu=3200;var vl=0,$u=1,Ii="",Lt="srgb",Pr="srgb-linear",Ir="linear",pt="srgb";var Jo=7680;var Ju=519,Zu=512,Ku=513,ju=514,Gc=515,Qu=516,ed=517,Vc=518,Wc=519,td=35044;var Xc="300 es",Hn=2e3,Js=2001;function Gf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Vf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Lr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function nd(){let i=Lr("canvas");return i.style.display="block",i}var Hh={},Zs=null;function qc(...i){let e="THREE."+i.shift();Zs?Zs("log",e,...i):console.log(e,...i)}function id(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ke(...i){i=id(i);let e="THREE."+i.shift();if(Zs)Zs("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function We(...i){i=id(i);let e="THREE."+i.shift();if(Zs)Zs("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Tr(...i){let e=i.join(" ");e in Hh||(Hh[e]=!0,ke(...i))}function sd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var rd={[Zo]:Zo,[jo]:ta,[Qo]:Qo,[$s]:ea,[Ko]:Ko,[ta]:jo,[na]:na,[ea]:$s},li=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Gh=1234567,qs=Math.PI/180,Ks=180/Math.PI;function cr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(hn[i&255]+hn[i>>8&255]+hn[i>>16&255]+hn[i>>24&255]+"-"+hn[e&255]+hn[e>>8&255]+"-"+hn[e>>16&15|64]+hn[e>>24&255]+"-"+hn[t&63|128]+hn[t>>8&255]+"-"+hn[t>>16&255]+hn[t>>24&255]+hn[n&255]+hn[n>>8&255]+hn[n>>16&255]+hn[n>>24&255]).toLowerCase()}function ot(i,e,t){return Math.max(e,Math.min(t,i))}function Yc(i,e){return(i%e+e)%e}function Wf(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Xf(i,e,t){return i!==e?(t-i)/(e-i):0}function wr(i,e,t){return(1-t)*i+t*e}function qf(i,e,t,n){return wr(i,e,1-Math.exp(-t*n))}function Yf(i,e=1){return e-Math.abs(Yc(i,e*2)-e)}function $f(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Jf(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Zf(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Kf(i,e){return i+Math.random()*(e-i)}function jf(i){return i*(.5-Math.random())}function Qf(i){i!==void 0&&(Gh=i);let e=Gh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function ep(i){return i*qs}function tp(i){return i*Ks}function np(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function ip(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function $c(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function sp(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),f=o((e+n)/2),u=r((e-n)/2),d=o((e-n)/2),m=r((n-e)/2),p=o((n-e)/2);switch(s){case"XYX":i.set(a*f,l*u,l*d,a*c);break;case"YZY":i.set(l*d,a*f,l*u,a*c);break;case"ZXZ":i.set(l*u,l*d,a*f,a*c);break;case"XZX":i.set(a*f,l*p,l*m,a*c);break;case"YXY":i.set(l*m,a*f,l*p,a*c);break;case"ZYZ":i.set(l*p,l*m,a*f,a*c);break;default:ke("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Jc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function od(i,e){if(e.constructor===Float32Array)return i;let t=Jc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function ad(i,e){if(e.constructor===Float32Array)return i;let t=Jc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var bl={DEG2RAD:qs,RAD2DEG:Ks,generateUUID:cr,clamp:ot,euclideanModulo:Yc,mapLinear:Wf,inverseLerp:Xf,lerp:wr,damp:qf,pingpong:Yf,smoothstep:$f,smootherstep:Jf,randInt:Zf,randFloat:Kf,randFloatSpread:jf,seededRandom:Qf,degToRad:ep,radToDeg:tp,isPowerOfTwo:np,ceilPowerOfTwo:ip,floorPowerOfTwo:$c,setQuaternionFromProperEuler:sp,normalize:ad,denormalize:od},th=class th{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};th.prototype.isVector2=!0;var Fe=th,yn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],f=n[s+2],u=n[s+3],d=r[o+0],m=r[o+1],p=r[o+2],y=r[o+3];if(u!==y||l!==d||c!==m||f!==p){let h=l*d+c*m+f*p+u*y;h<0&&(d=-d,m=-m,p=-p,y=-y,h=-h);let g=1-a;if(h<.9995){let S=Math.acos(h),b=Math.sin(S);g=Math.sin(g*S)/b,a=Math.sin(a*S)/b,l=l*g+d*a,c=c*g+m*a,f=f*g+p*a,u=u*g+y*a}else{l=l*g+d*a,c=c*g+m*a,f=f*g+p*a,u=u*g+y*a;let S=1/Math.sqrt(l*l+c*c+f*f+u*u);l*=S,c*=S,f*=S,u*=S}}e[t]=l,e[t+1]=c,e[t+2]=f,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],f=n[s+3],u=r[o],d=r[o+1],m=r[o+2],p=r[o+3];return e[t]=a*p+f*u+l*m-c*d,e[t+1]=l*p+f*d+c*u-a*m,e[t+2]=c*p+f*m+a*d-l*u,e[t+3]=f*p-a*u-l*d-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),f=a(s/2),u=a(r/2),d=l(n/2),m=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=d*f*u+c*m*p,this._y=c*m*u-d*f*p,this._z=c*f*p+d*m*u,this._w=c*f*u-d*m*p;break;case"YXZ":this._x=d*f*u+c*m*p,this._y=c*m*u-d*f*p,this._z=c*f*p-d*m*u,this._w=c*f*u+d*m*p;break;case"ZXY":this._x=d*f*u-c*m*p,this._y=c*m*u+d*f*p,this._z=c*f*p+d*m*u,this._w=c*f*u-d*m*p;break;case"ZYX":this._x=d*f*u-c*m*p,this._y=c*m*u+d*f*p,this._z=c*f*p-d*m*u,this._w=c*f*u+d*m*p;break;case"YZX":this._x=d*f*u+c*m*p,this._y=c*m*u+d*f*p,this._z=c*f*p-d*m*u,this._w=c*f*u-d*m*p;break;case"XZY":this._x=d*f*u-c*m*p,this._y=c*m*u-d*f*p,this._z=c*f*p+d*m*u,this._w=c*f*u+d*m*p;break;default:ke("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],f=t[6],u=t[10],d=n+a+u;if(d>0){let m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(f-l)*m,this._y=(r-c)*m,this._z=(o-s)*m}else if(n>a&&n>u){let m=2*Math.sqrt(1+n-a-u);this._w=(f-l)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+c)/m}else if(a>u){let m=2*Math.sqrt(1+a-n-u);this._w=(r-c)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(l+f)/m}else{let m=2*Math.sqrt(1+u-n-a);this._w=(o-s)/m,this._x=(r+c)/m,this._y=(l+f)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ot(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,f=t._w;return this._x=n*f+o*a+s*c-r*l,this._y=s*f+o*l+r*a-n*c,this._z=r*f+o*c+n*l-s*a,this._w=o*f-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),f=Math.sin(c);l=Math.sin(l*c)/f,t=Math.sin(t*c)/f,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},nh=class nh{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Vh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Vh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),f=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*f,this.y=n+l*f+a*c-r*u,this.z=s+l*u+r*f-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return kl.copy(this).projectOnVector(e),this.sub(kl)}reflect(e){return this.sub(kl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};nh.prototype.isVector3=!0;var N=nh,kl=new N,Vh=new yn,ih=class ih{constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let f=this.elements;return f[0]=e,f[1]=s,f[2]=a,f[3]=t,f[4]=r,f[5]=l,f[6]=n,f[7]=o,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],f=n[4],u=n[7],d=n[2],m=n[5],p=n[8],y=s[0],h=s[3],g=s[6],S=s[1],b=s[4],v=s[7],x=s[2],M=s[5],_=s[8];return r[0]=o*y+a*S+l*x,r[3]=o*h+a*b+l*M,r[6]=o*g+a*v+l*_,r[1]=c*y+f*S+u*x,r[4]=c*h+f*b+u*M,r[7]=c*g+f*v+u*_,r[2]=d*y+m*S+p*x,r[5]=d*h+m*b+p*M,r[8]=d*g+m*v+p*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],f=e[8];return t*o*f-t*a*c-n*r*f+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],f=e[8],u=f*o-a*c,d=a*l-f*r,m=c*r-o*l,p=t*u+n*d+s*m;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/p;return e[0]=u*y,e[1]=(s*c-f*n)*y,e[2]=(a*n-s*o)*y,e[3]=d*y,e[4]=(f*t-s*l)*y,e[5]=(s*r-a*t)*y,e[6]=m*y,e[7]=(n*l-c*t)*y,e[8]=(o*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Tr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Hl.makeScale(e,t)),this}rotate(e){return Tr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Hl.makeRotation(-e)),this}translate(e,t){return Tr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Hl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};ih.prototype.isMatrix3=!0;var $e=ih,Hl=new $e,Wh=new $e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Xh=new $e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function rp(){let i={enabled:!0,workingColorSpace:Pr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===pt&&(s.r=Si(s.r),s.g=Si(s.g),s.b=Si(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===pt&&(s.r=Ys(s.r),s.g=Ys(s.g),s.b=Ys(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ii?Ir:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Pr]:{primaries:e,whitePoint:n,transfer:Ir,toXYZ:Wh,fromXYZ:Xh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Lt},outputColorSpaceConfig:{drawingBufferColorSpace:Lt}},[Lt]:{primaries:e,whitePoint:n,transfer:pt,toXYZ:Wh,fromXYZ:Xh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Lt}}}),i}var ht=rp();function Si(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ys(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ds,ra=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ds===void 0&&(Ds=Lr("canvas")),Ds.width=e.width,Ds.height=e.height;let s=Ds.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ds}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Lr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Si(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Si(t[n]/255)*255):t[n]=Si(t[n]);return{data:t,width:e.width,height:e.height}}else return ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},op=0,js=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:op++}),this.uuid=cr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Gl(s[o].image)):r.push(Gl(s[o]))}else r=Gl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Gl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ra.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ke("Texture: Unable to serialize Texture."),{})}var ap=0,Vl=new N,vn=class i extends li{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ai,s=ai,r=Qt,o=Ci,a=ti,l=Tn,c=i.DEFAULT_ANISOTROPY,f=Ii){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ap++}),this.uuid=cr(),this.name="",this.source=new js(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Fe(0,0),this.repeat=new Fe(1,1),this.center=new Fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $e,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Vl).x}get height(){return this.source.getSize(Vl).y}get depth(){return this.source.getSize(Vl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){ke(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ke(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Nc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ia:e.x=e.x-Math.floor(e.x);break;case ai:e.x=e.x<0?0:1;break;case fs:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ia:e.y=e.y-Math.floor(e.y);break;case ai:e.y=e.y<0?0:1;break;case fs:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};vn.DEFAULT_IMAGE=null;vn.DEFAULT_MAPPING=Nc;vn.DEFAULT_ANISOTROPY=1;var sh=class sh{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],f=l[4],u=l[8],d=l[1],m=l[5],p=l[9],y=l[2],h=l[6],g=l[10];if(Math.abs(f-d)<.01&&Math.abs(u-y)<.01&&Math.abs(p-h)<.01){if(Math.abs(f+d)<.1&&Math.abs(u+y)<.1&&Math.abs(p+h)<.1&&Math.abs(c+m+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,v=(m+1)/2,x=(g+1)/2,M=(f+d)/4,_=(u+y)/4,E=(p+h)/4;return b>v&&b>x?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=M/n,r=_/n):v>x?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=M/s,r=E/s):x<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(x),n=_/r,s=E/r),this.set(n,s,r,t),this}let S=Math.sqrt((h-p)*(h-p)+(u-y)*(u-y)+(d-f)*(d-f));return Math.abs(S)<.001&&(S=1),this.x=(h-p)/S,this.y=(u-y)/S,this.z=(d-f)/S,this.w=Math.acos((c+m+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this.w=ot(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this.w=ot(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};sh.prototype.isVector4=!0;var At=sh,oa=class extends li{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new At(0,0,e,t),this.scissorTest=!1,this.viewport=new At(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new vn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Qt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new js(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pn=class extends oa{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Dr=class extends vn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=jt,this.minFilter=jt,this.wrapR=ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var aa=class extends vn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=jt,this.minFilter=jt,this.wrapR=ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Na=class Na{constructor(e,t,n,s,r,o,a,l,c,f,u,d,m,p,y,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,f,u,d,m,p,y,h)}set(e,t,n,s,r,o,a,l,c,f,u,d,m,p,y,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=f,g[10]=u,g[14]=d,g[3]=m,g[7]=p,g[11]=y,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Na().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Ns.setFromMatrixColumn(e,0).length(),r=1/Ns.setFromMatrixColumn(e,1).length(),o=1/Ns.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),f=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*f,m=o*u,p=a*f,y=a*u;t[0]=l*f,t[4]=-l*u,t[8]=c,t[1]=m+p*c,t[5]=d-y*c,t[9]=-a*l,t[2]=y-d*c,t[6]=p+m*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*f,m=l*u,p=c*f,y=c*u;t[0]=d+y*a,t[4]=p*a-m,t[8]=o*c,t[1]=o*u,t[5]=o*f,t[9]=-a,t[2]=m*a-p,t[6]=y+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*f,m=l*u,p=c*f,y=c*u;t[0]=d-y*a,t[4]=-o*u,t[8]=p+m*a,t[1]=m+p*a,t[5]=o*f,t[9]=y-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*f,m=o*u,p=a*f,y=a*u;t[0]=l*f,t[4]=p*c-m,t[8]=d*c+y,t[1]=l*u,t[5]=y*c+d,t[9]=m*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,m=o*c,p=a*l,y=a*c;t[0]=l*f,t[4]=y-d*u,t[8]=p*u+m,t[1]=u,t[5]=o*f,t[9]=-a*f,t[2]=-c*f,t[6]=m*u+p,t[10]=d-y*u}else if(e.order==="XZY"){let d=o*l,m=o*c,p=a*l,y=a*c;t[0]=l*f,t[4]=-u,t[8]=c*f,t[1]=d*u+y,t[5]=o*f,t[9]=m*u-p,t[2]=p*u-m,t[6]=a*f,t[10]=y*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(lp,e,cp)}lookAt(e,t,n){let s=this.elements;return Rn.subVectors(e,t),Rn.lengthSq()===0&&(Rn.z=1),Rn.normalize(),Bi.crossVectors(n,Rn),Bi.lengthSq()===0&&(Math.abs(n.z)===1?Rn.x+=1e-4:Rn.z+=1e-4,Rn.normalize(),Bi.crossVectors(n,Rn)),Bi.normalize(),bo.crossVectors(Rn,Bi),s[0]=Bi.x,s[4]=bo.x,s[8]=Rn.x,s[1]=Bi.y,s[5]=bo.y,s[9]=Rn.y,s[2]=Bi.z,s[6]=bo.z,s[10]=Rn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],f=n[1],u=n[5],d=n[9],m=n[13],p=n[2],y=n[6],h=n[10],g=n[14],S=n[3],b=n[7],v=n[11],x=n[15],M=s[0],_=s[4],E=s[8],I=s[12],R=s[1],D=s[5],O=s[9],G=s[13],L=s[2],z=s[6],A=s[10],P=s[14],k=s[3],U=s[7],V=s[11],$=s[15];return r[0]=o*M+a*R+l*L+c*k,r[4]=o*_+a*D+l*z+c*U,r[8]=o*E+a*O+l*A+c*V,r[12]=o*I+a*G+l*P+c*$,r[1]=f*M+u*R+d*L+m*k,r[5]=f*_+u*D+d*z+m*U,r[9]=f*E+u*O+d*A+m*V,r[13]=f*I+u*G+d*P+m*$,r[2]=p*M+y*R+h*L+g*k,r[6]=p*_+y*D+h*z+g*U,r[10]=p*E+y*O+h*A+g*V,r[14]=p*I+y*G+h*P+g*$,r[3]=S*M+b*R+v*L+x*k,r[7]=S*_+b*D+v*z+x*U,r[11]=S*E+b*O+v*A+x*V,r[15]=S*I+b*G+v*P+x*$,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],f=e[2],u=e[6],d=e[10],m=e[14],p=e[3],y=e[7],h=e[11],g=e[15],S=l*m-c*d,b=a*m-c*u,v=a*d-l*u,x=o*m-c*f,M=o*d-l*f,_=o*u-a*f;return t*(y*S-h*b+g*v)-n*(p*S-h*x+g*M)+s*(p*b-y*x+g*_)-r*(p*v-y*M+h*_)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],f=e[10];return t*(o*f-a*c)-n*(r*f-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],f=e[8],u=e[9],d=e[10],m=e[11],p=e[12],y=e[13],h=e[14],g=e[15],S=t*a-n*o,b=t*l-s*o,v=t*c-r*o,x=n*l-s*a,M=n*c-r*a,_=s*c-r*l,E=f*y-u*p,I=f*h-d*p,R=f*g-m*p,D=u*h-d*y,O=u*g-m*y,G=d*g-m*h,L=S*G-b*O+v*D+x*R-M*I+_*E;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/L;return e[0]=(a*G-l*O+c*D)*z,e[1]=(s*O-n*G-r*D)*z,e[2]=(y*_-h*M+g*x)*z,e[3]=(d*M-u*_-m*x)*z,e[4]=(l*R-o*G-c*I)*z,e[5]=(t*G-s*R+r*I)*z,e[6]=(h*v-p*_-g*b)*z,e[7]=(f*_-d*v+m*b)*z,e[8]=(o*O-a*R+c*E)*z,e[9]=(n*R-t*O-r*E)*z,e[10]=(p*M-y*v+g*S)*z,e[11]=(u*v-f*M-m*S)*z,e[12]=(a*I-o*D-l*E)*z,e[13]=(t*D-n*I+s*E)*z,e[14]=(y*b-p*x-h*S)*z,e[15]=(f*x-u*b+d*S)*z,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,f=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,f*a+n,f*l-s*o,0,c*l-s*a,f*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,f=o+o,u=a+a,d=r*c,m=r*f,p=r*u,y=o*f,h=o*u,g=a*u,S=l*c,b=l*f,v=l*u,x=n.x,M=n.y,_=n.z;return s[0]=(1-(y+g))*x,s[1]=(m+v)*x,s[2]=(p-b)*x,s[3]=0,s[4]=(m-v)*M,s[5]=(1-(d+g))*M,s[6]=(h+S)*M,s[7]=0,s[8]=(p+b)*_,s[9]=(h-S)*_,s[10]=(1-(d+y))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Ns.set(s[0],s[1],s[2]).length(),a=Ns.set(s[4],s[5],s[6]).length(),l=Ns.set(s[8],s[9],s[10]).length();r<0&&(o=-o),$n.copy(this);let c=1/o,f=1/a,u=1/l;return $n.elements[0]*=c,$n.elements[1]*=c,$n.elements[2]*=c,$n.elements[4]*=f,$n.elements[5]*=f,$n.elements[6]*=f,$n.elements[8]*=u,$n.elements[9]*=u,$n.elements[10]*=u,t.setFromRotationMatrix($n),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=Hn,l=!1){let c=this.elements,f=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),m=(n+s)/(n-s),p,y;if(l)p=r/(o-r),y=o*r/(o-r);else if(a===Hn)p=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===Js)p=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Hn,l=!1){let c=this.elements,f=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),m=-(n+s)/(n-s),p,y;if(l)p=1/(o-r),y=o/(o-r);else if(a===Hn)p=-2/(o-r),y=-(o+r)/(o-r);else if(a===Js)p=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Na.prototype.isMatrix4=!0;var mt=Na,Ns=new N,$n=new mt,lp=new N(0,0,0),cp=new N(1,1,1),Bi=new N,bo=new N,Rn=new N,qh=new mt,Yh=new yn,In=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],f=s[9],u=s[2],d=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(ot(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ot(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ot(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ot(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ot(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-ot(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-f,m),this._y=0);break;default:ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return qh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(qh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Yh.setFromEuler(this),this.setFromQuaternion(Yh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};In.DEFAULT_ORDER="XYZ";var Qs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},hp=0,$h=new N,Us=new yn,xi=new mt,Mo=new N,yr=new N,up=new N,dp=new yn,Jh=new N(1,0,0),Zh=new N(0,1,0),Kh=new N(0,0,1),jh={type:"added"},fp={type:"removed"},Fs={type:"childadded",child:null},Wl={type:"childremoved",child:null},nn=class i extends li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:hp++}),this.uuid=cr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new N,t=new In,n=new yn,s=new N(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new mt},normalMatrix:{value:new $e}}),this.matrix=new mt,this.matrixWorld=new mt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Qs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Us.setFromAxisAngle(e,t),this.quaternion.multiply(Us),this}rotateOnWorldAxis(e,t){return Us.setFromAxisAngle(e,t),this.quaternion.premultiply(Us),this}rotateX(e){return this.rotateOnAxis(Jh,e)}rotateY(e){return this.rotateOnAxis(Zh,e)}rotateZ(e){return this.rotateOnAxis(Kh,e)}translateOnAxis(e,t){return $h.copy(e).applyQuaternion(this.quaternion),this.position.add($h.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Jh,e)}translateY(e){return this.translateOnAxis(Zh,e)}translateZ(e){return this.translateOnAxis(Kh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(xi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Mo.copy(e):Mo.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),yr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xi.lookAt(yr,Mo,this.up):xi.lookAt(Mo,yr,this.up),this.quaternion.setFromRotationMatrix(xi),s&&(xi.extractRotation(s.matrixWorld),Us.setFromRotationMatrix(xi),this.quaternion.premultiply(Us.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(We("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(jh),Fs.child=e,this.dispatchEvent(Fs),Fs.child=null):We("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(fp),Wl.child=e,this.dispatchEvent(Wl),Wl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),xi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),xi.multiply(e.parent.matrixWorld)),e.applyMatrix4(xi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(jh),Fs.child=e,this.dispatchEvent(Fs),Fs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yr,e,up),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yr,dp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),f=o(e.images),u=o(e.shapes),d=o(e.skeletons),m=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),f.length>0&&(n.images=f),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),m.length>0&&(n.animations=m),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let f=a[c];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};nn.DEFAULT_UP=new N(0,1,0);nn.DEFAULT_MATRIX_AUTO_UPDATE=!0;nn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var at=class extends nn{constructor(){super(),this.isGroup=!0,this.type="Group"}},pp={type:"move"},er=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new at,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new at,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new at,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let y of e.hand.values()){let h=t.getJointPose(y,n),g=this._getHandJoint(c,y);h!==null&&(g.matrix.fromArray(h.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=h.radius),g.visible=h!==null}let f=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=f.position.distanceTo(u.position),m=.02,p=.005;c.inputState.pinching&&d>m+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=m-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(pp)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new at;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ld={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zi={h:0,s:0,l:0},So={h:0,s:0,l:0};function Xl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Qe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Lt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ht.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ht.workingColorSpace){return this.r=e,this.g=t,this.b=n,ht.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ht.workingColorSpace){if(e=Yc(e,1),t=ot(t,0,1),n=ot(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Xl(o,r,e+1/3),this.g=Xl(o,r,e),this.b=Xl(o,r,e-1/3)}return ht.colorSpaceToWorking(this,s),this}setStyle(e,t=Lt){function n(r){r!==void 0&&parseFloat(r)<1&&ke("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:ke("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);ke("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Lt){let n=ld[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ke("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Si(e.r),this.g=Si(e.g),this.b=Si(e.b),this}copyLinearToSRGB(e){return this.r=Ys(e.r),this.g=Ys(e.g),this.b=Ys(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Lt){return ht.workingToColorSpace(un.copy(this),e),Math.round(ot(un.r*255,0,255))*65536+Math.round(ot(un.g*255,0,255))*256+Math.round(ot(un.b*255,0,255))}getHexString(e=Lt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ht.workingColorSpace){ht.workingToColorSpace(un.copy(this),t);let n=un.r,s=un.g,r=un.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,f=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=f<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=f,e}getRGB(e,t=ht.workingColorSpace){return ht.workingToColorSpace(un.copy(this),t),e.r=un.r,e.g=un.g,e.b=un.b,e}getStyle(e=Lt){ht.workingToColorSpace(un.copy(this),e);let t=un.r,n=un.g,s=un.b;return e!==Lt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(zi),this.setHSL(zi.h+e,zi.s+t,zi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(zi),e.getHSL(So);let n=wr(zi.h,So.h,t),s=wr(zi.s,So.s,t),r=wr(zi.l,So.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},un=new Qe;Qe.NAMES=ld;var Nr=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Qe(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ps=class extends nn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new In,this.environmentIntensity=1,this.environmentRotation=new In,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Jn=new N,_i=new N,ql=new N,yi=new N,Os=new N,Bs=new N,Qh=new N,Yl=new N,$l=new N,Jl=new N,Zl=new At,Kl=new At,jl=new At,Mi=class i{constructor(e=new N,t=new N,n=new N){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Jn.subVectors(e,t),s.cross(Jn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Jn.subVectors(s,t),_i.subVectors(n,t),ql.subVectors(e,t);let o=Jn.dot(Jn),a=Jn.dot(_i),l=Jn.dot(ql),c=_i.dot(_i),f=_i.dot(ql),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,m=(c*l-a*f)*d,p=(o*f-a*l)*d;return r.set(1-m-p,p,m)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,yi)===null?!1:yi.x>=0&&yi.y>=0&&yi.x+yi.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,yi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,yi.x),l.addScaledVector(o,yi.y),l.addScaledVector(a,yi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Zl.setScalar(0),Kl.setScalar(0),jl.setScalar(0),Zl.fromBufferAttribute(e,t),Kl.fromBufferAttribute(e,n),jl.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Zl,r.x),o.addScaledVector(Kl,r.y),o.addScaledVector(jl,r.z),o}static isFrontFacing(e,t,n,s){return Jn.subVectors(n,t),_i.subVectors(e,t),Jn.cross(_i).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Jn.subVectors(this.c,this.b),_i.subVectors(this.a,this.b),Jn.cross(_i).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Os.subVectors(s,n),Bs.subVectors(r,n),Yl.subVectors(e,n);let l=Os.dot(Yl),c=Bs.dot(Yl);if(l<=0&&c<=0)return t.copy(n);$l.subVectors(e,s);let f=Os.dot($l),u=Bs.dot($l);if(f>=0&&u<=f)return t.copy(s);let d=l*u-f*c;if(d<=0&&l>=0&&f<=0&&l-f>0)return o=l/(l-f),t.copy(n).addScaledVector(Os,o);Jl.subVectors(e,r);let m=Os.dot(Jl),p=Bs.dot(Jl);if(p>=0&&m<=p)return t.copy(r);let y=m*c-l*p;if(y<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(n).addScaledVector(Bs,a);let h=f*p-m*u;if(h<=0&&u-f>=0&&m-p>=0)return Qh.subVectors(r,s),a=(u-f)/(u-f+(m-p)),t.copy(s).addScaledVector(Qh,a);let g=1/(h+y+d);return o=y*g,a=d*g,t.copy(n).addScaledVector(Os,o).addScaledVector(Bs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Vi=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Zn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Zn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Zn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Zn):Zn.fromBufferAttribute(r,o),Zn.applyMatrix4(e.matrixWorld),this.expandByPoint(Zn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Eo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Eo.copy(n.boundingBox)),Eo.applyMatrix4(e.matrixWorld),this.union(Eo)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Zn),Zn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(vr),To.subVectors(this.max,vr),zs.subVectors(e.a,vr),ks.subVectors(e.b,vr),Hs.subVectors(e.c,vr),ki.subVectors(ks,zs),Hi.subVectors(Hs,ks),cs.subVectors(zs,Hs);let t=[0,-ki.z,ki.y,0,-Hi.z,Hi.y,0,-cs.z,cs.y,ki.z,0,-ki.x,Hi.z,0,-Hi.x,cs.z,0,-cs.x,-ki.y,ki.x,0,-Hi.y,Hi.x,0,-cs.y,cs.x,0];return!Ql(t,zs,ks,Hs,To)||(t=[1,0,0,0,1,0,0,0,1],!Ql(t,zs,ks,Hs,To))?!1:(wo.crossVectors(ki,Hi),t=[wo.x,wo.y,wo.z],Ql(t,zs,ks,Hs,To))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Zn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Zn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(vi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},vi=[new N,new N,new N,new N,new N,new N,new N,new N],Zn=new N,Eo=new Vi,zs=new N,ks=new N,Hs=new N,ki=new N,Hi=new N,cs=new N,vr=new N,To=new N,wo=new N,hs=new N;function Ql(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){hs.fromArray(i,r);let a=s.x*Math.abs(hs.x)+s.y*Math.abs(hs.y)+s.z*Math.abs(hs.z),l=e.dot(hs),c=t.dot(hs),f=n.dot(hs);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>a)return!1}return!0}var Gt=new N,Ao=new Fe,mp=0,_n=class extends li{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:mp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=td,this.updateRanges=[],this.gpuType=Qn,this.version=0,this._normalizationScale=e!==void 0?Jc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ao.fromBufferAttribute(this,t),Ao.applyMatrix3(e),this.setXY(t,Ao.x,Ao.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix3(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix4(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyNormalMatrix(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.transformDirection(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):od(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):ad(e,this.array)}};var ms=class extends _n{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var gs=class extends _n{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Xe=class extends _n{constructor(e,t,n){super(new Float32Array(e),t,n)}},gp=new Vi,br=new N,ec=new N,xs=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):gp.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;br.subVectors(e,this.center);let t=br.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(br,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ec.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(br.copy(e.center).add(ec)),this.expandByPoint(br.copy(e.center).sub(ec))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},xp=0,kn=new mt,tc=new nn,Gs=new N,Cn=new Vi,Mr=new Vi,Kt=new N,Rt=class i extends li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:xp++}),this.uuid=cr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Gf(e)?gs:ms)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new $e().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return kn.makeRotationFromQuaternion(e),this.applyMatrix4(kn),this}rotateX(e){return kn.makeRotationX(e),this.applyMatrix4(kn),this}rotateY(e){return kn.makeRotationY(e),this.applyMatrix4(kn),this}rotateZ(e){return kn.makeRotationZ(e),this.applyMatrix4(kn),this}translate(e,t,n){return kn.makeTranslation(e,t,n),this.applyMatrix4(kn),this}scale(e,t,n){return kn.makeScale(e,t,n),this.applyMatrix4(kn),this}lookAt(e){return tc.lookAt(e),tc.updateMatrix(),this.applyMatrix4(tc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gs).negate(),this.translate(Gs.x,Gs.y,Gs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Xe(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){We("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Cn.setFromBufferAttribute(r),this.morphTargetsRelative?(Kt.addVectors(this.boundingBox.min,Cn.min),this.boundingBox.expandByPoint(Kt),Kt.addVectors(this.boundingBox.max,Cn.max),this.boundingBox.expandByPoint(Kt)):(this.boundingBox.expandByPoint(Cn.min),this.boundingBox.expandByPoint(Cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&We('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){We("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){let n=this.boundingSphere.center;if(Cn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Mr.setFromBufferAttribute(a),this.morphTargetsRelative?(Kt.addVectors(Cn.min,Mr.min),Cn.expandByPoint(Kt),Kt.addVectors(Cn.max,Mr.max),Cn.expandByPoint(Kt)):(Cn.expandByPoint(Mr.min),Cn.expandByPoint(Mr.max))}Cn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Kt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Kt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,f=a.count;c<f;c++)Kt.fromBufferAttribute(a,c),l&&(Gs.fromBufferAttribute(e,c),Kt.add(Gs)),s=Math.max(s,n.distanceToSquared(Kt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&We('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){We("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new _n(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)a[I]=new N,l[I]=new N;let f=new N,u=new N,d=new N,m=new Fe,p=new Fe,y=new Fe,h=new N,g=new N;function S(I,R,D){c[I]=c[R]=c[D]=1,f.fromBufferAttribute(n,I),u.fromBufferAttribute(n,R),d.fromBufferAttribute(n,D),m.fromBufferAttribute(r,I),p.fromBufferAttribute(r,R),y.fromBufferAttribute(r,D),u.sub(f),d.sub(f),p.sub(m),y.sub(m);let O=1/(p.x*y.y-y.x*p.y);isFinite(O)&&(h.copy(u).multiplyScalar(y.y).addScaledVector(d,-p.y).multiplyScalar(O),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-y.x).multiplyScalar(O),a[I].add(h),a[R].add(h),a[D].add(h),l[I].add(g),l[R].add(g),l[D].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let I=0,R=b.length;I<R;++I){let D=b[I],O=D.start,G=D.count;for(let L=O,z=O+G;L<z;L+=3)S(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let v=new N,x=new N,M=new N,_=new N;function E(I){M.fromBufferAttribute(s,I),_.copy(M);let R=a[I];v.copy(R),v.sub(M.multiplyScalar(M.dot(R))).normalize(),x.crossVectors(_,R);let O=x.dot(l[I])<0?-1:1;o.setXYZW(I,v.x,v.y,v.z,O)}for(let I=0,R=n.count;I<R;++I)c[I]&&E(I);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new _n(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,m=n.count;d<m;d++)n.setXYZ(d,0,0,0);let s=new N,r=new N,o=new N,a=new N,l=new N,c=new N,f=new N,u=new N;if(e)for(let d=0,m=e.count;d<m;d+=3){let p=e.getX(d+0),y=e.getX(d+1),h=e.getX(d+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,y),o.fromBufferAttribute(t,h),f.subVectors(o,r),u.subVectors(s,r),f.cross(u),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,h),a.add(f),l.add(f),c.add(f),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(h,c.x,c.y,c.z)}else for(let d=0,m=t.count;d<m;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),f.subVectors(o,r),u.subVectors(s,r),f.cross(u),n.setXYZ(d+0,f.x,f.y,f.z),n.setXYZ(d+1,f.x,f.y,f.z),n.setXYZ(d+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Kt.fromBufferAttribute(e,t),Kt.normalize(),e.setXYZ(t,Kt.x,Kt.y,Kt.z)}toNonIndexed(){function e(a,l){let c=a.array,f=a.itemSize,u=a.normalized,d=new c.constructor(l.length*f),m=0,p=0;for(let y=0,h=l.length;y<h;y++){a.isInterleavedBufferAttribute?m=l[y]*a.data.stride+a.offset:m=l[y]*f;for(let g=0;g<f;g++)d[p++]=c[m++]}return new _n(d,f,u)}if(this.index===null)return ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let f=0,u=c.length;f<u;f++){let d=c[f],m=e(d,n);l.push(m)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let u=0,d=c.length;u<d;u++){let m=c[u];f.push(m.toJSON(e.data))}f.length>0&&(s[l]=f,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let f=s[c];this.setAttribute(c,f.clone(t))}let r=e.morphAttributes;for(let c in r){let f=[],u=r[c];for(let d=0,m=u.length;d<m;d++)f.push(u[d].clone(t));this.morphAttributes[c]=f}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,f=o.length;c<f;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var nc=new N,_p=new N,yp=new $e,gn=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=nc.subVectors(n,t).cross(_p.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(nc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||yp.getNormalMatrix(e),s=this.coplanarPoint(nc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},vp=0,Ti=class extends li{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vp++}),this.uuid=cr(),this.name="",this.type="Material",this.blending=or,this.side=bn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Tc,this.blendDst=wc,this.blendEquation=ws,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qe(0,0,0),this.blendAlpha=0,this.depthFunc=$s,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ju,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Jo,this.stencilZFail=Jo,this.stencilZPass=Jo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){ke(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ke(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Qe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new gn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Fe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Fe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var bi=new N,ic=new N,Ro=new N,Co=new N,tr=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,bi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=bi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(bi.copy(this.origin).addScaledVector(this.direction,t),bi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){ic.copy(e).add(t).multiplyScalar(.5),Ro.copy(t).sub(e).normalize(),Co.copy(this.origin).sub(ic);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Ro),a=Co.dot(this.direction),l=-Co.dot(Ro),c=Co.lengthSq(),f=Math.abs(1-o*o),u,d,m,p;if(f>0)if(u=o*l-a,d=o*a-l,p=r*f,u>=0)if(d>=-p)if(d<=p){let y=1/f;u*=y,d*=y,m=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),m=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),m=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),m=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),m=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),m=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),m=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ic).addScaledVector(Ro,d),m}intersectSphere(e,t){if(e.radius<0)return null;bi.subVectors(e.center,this.origin);let n=bi.dot(this.direction),s=bi.dot(bi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,f=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),f>=0?(r=(e.min.y-d.y)*f,o=(e.max.y-d.y)*f):(r=(e.max.y-d.y)*f,o=(e.min.y-d.y)*f),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,bi)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,f=a.z,u=e.x-o.x,d=e.y-o.y,m=e.z-o.z,p=t.x-o.x,y=t.y-o.y,h=t.z-o.z,g=n.x-o.x,S=n.y-o.y,b=n.z-o.z,v=Math.abs(l),x=Math.abs(c),M=Math.abs(f),_,E,I,R,D,O,G,L,z,A,P,k;if(v>=x&&v>=M?(I=l,O=u,z=p,k=g,l>=0?(_=c,E=f,R=d,D=m,G=y,L=h,A=S,P=b):(_=f,E=c,R=m,D=d,G=h,L=y,A=b,P=S)):x>=M?(I=c,O=d,z=y,k=S,c>=0?(_=f,E=l,R=m,D=u,G=h,L=p,A=b,P=g):(_=l,E=f,R=u,D=m,G=p,L=h,A=g,P=b)):(I=f,O=m,z=h,k=b,f>=0?(_=l,E=c,R=u,D=d,G=p,L=y,A=g,P=S):(_=c,E=l,R=d,D=u,G=y,L=p,A=S,P=g)),I===0)return null;let U=_/I,V=E/I,$=1/I,ce=R-U*O,Te=D-V*O,Z=G-U*z,he=L-V*z,ie=A-U*k,be=P-V*k,ae=ie*he-be*Z,Le=ce*be-Te*ie,Ke=Z*Te-he*ce;if(s){if(ae<0||Le<0||Ke<0)return null}else if((ae<0||Le<0||Ke<0)&&(ae>0||Le>0||Ke>0))return null;let Re=ae+Le+Ke;if(Re===0)return null;let je=$*(ae*O+Le*z+Ke*k);return(Re>0?je<0:je>0)?null:this.at(je/Re,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ft=class extends Ti{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.combine=Ac,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},eu=new mt,us=new tr,Po=new xs,tu=new N,Io=new N,Lo=new N,Do=new N,sc=new N,No=new N,nu=new N,Uo=new N,Oe=class extends nn{constructor(e=new Rt,t=new Ft){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){No.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let f=a[l],u=r[l];f!==0&&(sc.fromBufferAttribute(u,e),o?No.addScaledVector(sc,f):No.addScaledVector(sc.sub(t),f))}t.add(No)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Po.copy(n.boundingSphere),Po.applyMatrix4(r),us.copy(e.ray).recast(e.near),!(Po.containsPoint(us.origin)===!1&&(us.intersectSphere(Po,tu)===null||us.origin.distanceToSquared(tu)>(e.far-e.near)**2))&&(eu.copy(r).invert(),us.copy(e.ray).applyMatrix4(eu),!(n.boundingBox!==null&&us.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,us)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,f=r.attributes.uv1,u=r.attributes.normal,d=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,y=d.length;p<y;p++){let h=d[p],g=o[h.materialIndex],S=Math.max(h.start,m.start),b=Math.min(a.count,Math.min(h.start+h.count,m.start+m.count));for(let v=S,x=b;v<x;v+=3){let M=a.getX(v),_=a.getX(v+1),E=a.getX(v+2);s=Fo(this,g,e,n,c,f,u,M,_,E),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=h.materialIndex,t.push(s))}}else{let p=Math.max(0,m.start),y=Math.min(a.count,m.start+m.count);for(let h=p,g=y;h<g;h+=3){let S=a.getX(h),b=a.getX(h+1),v=a.getX(h+2);s=Fo(this,o,e,n,c,f,u,S,b,v),s&&(s.faceIndex=Math.floor(h/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,y=d.length;p<y;p++){let h=d[p],g=o[h.materialIndex],S=Math.max(h.start,m.start),b=Math.min(l.count,Math.min(h.start+h.count,m.start+m.count));for(let v=S,x=b;v<x;v+=3){let M=v,_=v+1,E=v+2;s=Fo(this,g,e,n,c,f,u,M,_,E),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=h.materialIndex,t.push(s))}}else{let p=Math.max(0,m.start),y=Math.min(l.count,m.start+m.count);for(let h=p,g=y;h<g;h+=3){let S=h,b=h+1,v=h+2;s=Fo(this,o,e,n,c,f,u,S,b,v),s&&(s.faceIndex=Math.floor(h/3),t.push(s))}}}};function bp(i,e,t,n,s,r,o,a){let l;if(e.side===rn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===bn,a),l===null)return null;Uo.copy(a),Uo.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Uo);return c<t.near||c>t.far?null:{distance:c,point:Uo.clone(),object:i}}function Fo(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,Io),i.getVertexPosition(l,Lo),i.getVertexPosition(c,Do);let f=bp(i,e,t,n,Io,Lo,Do,nu);if(f){let u=new N;Mi.getBarycoord(nu,Io,Lo,Do,u),s&&(f.uv=Mi.getInterpolatedAttribute(s,a,l,c,u,new Fe)),r&&(f.uv1=Mi.getInterpolatedAttribute(r,a,l,c,u,new Fe)),o&&(f.normal=Mi.getInterpolatedAttribute(o,a,l,c,u,new N),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new N,materialIndex:0};Mi.getNormal(Io,Lo,Do,d.normal),f.face=d,f.barycoord=u}return f}var la=class extends vn{constructor(e=null,t=1,n=1,s,r,o,a,l,c=jt,f=jt,u,d){super(null,o,a,l,c,f,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ds=new xs,Mp=new Fe(.5,.5),Oo=new N,Wi=class{constructor(e=new gn,t=new gn,n=new gn,s=new gn,r=new gn,o=new gn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Hn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],f=r[4],u=r[5],d=r[6],m=r[7],p=r[8],y=r[9],h=r[10],g=r[11],S=r[12],b=r[13],v=r[14],x=r[15];if(s[0].setComponents(c-o,m-f,g-p,x-S).normalize(),s[1].setComponents(c+o,m+f,g+p,x+S).normalize(),s[2].setComponents(c+a,m+u,g+y,x+b).normalize(),s[3].setComponents(c-a,m-u,g-y,x-b).normalize(),n)s[4].setComponents(l,d,h,v).normalize(),s[5].setComponents(c-l,m-d,g-h,x-v).normalize();else if(s[4].setComponents(c-l,m-d,g-h,x-v).normalize(),t===Hn)s[5].setComponents(c+l,m+d,g+h,x+v).normalize();else if(t===Js)s[5].setComponents(l,d,h,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ds.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ds.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ds)}intersectsSprite(e){ds.center.set(0,0,0);let t=Mp.distanceTo(e.center);return ds.radius=.7071067811865476+t,ds.applyMatrix4(e.matrixWorld),this.intersectsSphere(ds)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Oo.x=s.normal.x>0?e.max.x:e.min.x,Oo.y=s.normal.y>0?e.max.y:e.min.y,Oo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Oo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},iu=new mt,ca=class i{constructor(){this.coordinateSystem=Hn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];iu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Wi),n[s].setFromProjectionMatrix(iu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Wi),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Ln=class extends Ti{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Qe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ha=new N,ua=new N,su=new mt,Sr=new tr,Bo=new xs,rc=new N,ru=new N,_s=class extends nn{constructor(e=new Rt,t=new Ln){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)ha.fromBufferAttribute(t,s-1),ua.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=ha.distanceTo(ua);e.setAttribute("lineDistance",new Xe(n,1))}else ke("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Bo.copy(n.boundingSphere),Bo.applyMatrix4(s),Bo.radius+=r,e.ray.intersectsSphere(Bo)===!1)return;su.copy(s).invert(),Sr.copy(e.ray).applyMatrix4(su);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,f=n.index,d=n.attributes.position;if(f!==null){let m=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let y=m,h=p-1;y<h;y+=c){let g=f.getX(y),S=f.getX(y+1),b=zo(this,e,Sr,l,g,S,y);b&&t.push(b)}if(this.isLineLoop){let y=f.getX(p-1),h=f.getX(m),g=zo(this,e,Sr,l,y,h,p-1);g&&t.push(g)}}else{let m=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let y=m,h=p-1;y<h;y+=c){let g=zo(this,e,Sr,l,y,y+1,y);g&&t.push(g)}if(this.isLineLoop){let y=zo(this,e,Sr,l,p-1,m,p-1);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function zo(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(ha.fromBufferAttribute(a,s),ua.fromBufferAttribute(a,r),t.distanceSqToSegment(ha,ua,rc,ru)>n)return;rc.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(rc);if(!(c<e.near||c>e.far))return{distance:c,point:ru.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var ou=new N,au=new N,wi=class extends _s{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)ou.fromBufferAttribute(t,s),au.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+ou.distanceTo(au);e.setAttribute("lineDistance",new Xe(n,1))}else ke("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ur=class extends vn{constructor(e=[],t=As,n,s,r,o,a,l,c,f){super(e,t,n,s,r,o,a,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Kn=class extends vn{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ai=class extends vn{constructor(e,t,n=jn,s,r,o,a=jt,l=jt,c,f=Ei,u=1){if(f!==Ei&&f!==Pi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,o,a,l,f,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new js(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Fr=class extends Ai{constructor(e,t=jn,n=As,s,r,o=jt,a=jt,l,c=Ei){let f={width:e,height:e,depth:1},u=[f,f,f,f,f,f];super(e,e,t,n,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Or=class extends vn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Nt=class i extends Rt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],f=[],u=[],d=0,m=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,s,o,2),p("x","z","y",1,-1,e,n,-t,s,o,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Xe(c,3)),this.setAttribute("normal",new Xe(f,3)),this.setAttribute("uv",new Xe(u,2));function p(y,h,g,S,b,v,x,M,_,E,I){let R=v/_,D=x/E,O=v/2,G=x/2,L=M/2,z=_+1,A=E+1,P=0,k=0,U=new N;for(let V=0;V<A;V++){let $=V*D-G;for(let ce=0;ce<z;ce++){let Te=ce*R-O;U[y]=Te*S,U[h]=$*b,U[g]=L,c.push(U.x,U.y,U.z),U[y]=0,U[h]=0,U[g]=M>0?1:-1,f.push(U.x,U.y,U.z),u.push(ce/_),u.push(1-V/E),P+=1}}for(let V=0;V<E;V++)for(let $=0;$<_;$++){let ce=d+$+z*V,Te=d+$+z*(V+1),Z=d+($+1)+z*(V+1),he=d+($+1)+z*V;l.push(ce,Te,he),l.push(Te,Z,he),k+=6}a.addGroup(m,k,I),m+=k,d+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var ys=class i extends Rt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new N,f=new Fe;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let m=n+u/t*s;c.x=e*Math.cos(m),c.y=e*Math.sin(m),o.push(c.x,c.y,c.z),a.push(0,0,1),f.x=(o[d]/e+1)/2,f.y=(o[d+1]/e+1)/2,l.push(f.x,f.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Xe(o,3)),this.setAttribute("normal",new Xe(a,3)),this.setAttribute("uv",new Xe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Xi=class i extends Rt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let f=[],u=[],d=[],m=[],p=0,y=[],h=n/2,g=0;S(),o===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(f),this.setAttribute("position",new Xe(u,3)),this.setAttribute("normal",new Xe(d,3)),this.setAttribute("uv",new Xe(m,2));function S(){let v=new N,x=new N,M=0,_=(t-e)/n;for(let E=0;E<=r;E++){let I=[],R=E/r,D=R*(t-e)+e;for(let O=0;O<=s;O++){let G=O/s,L=G*l+a,z=Math.sin(L),A=Math.cos(L);x.x=D*z,x.y=-R*n+h,x.z=D*A,u.push(x.x,x.y,x.z),v.set(z,_,A).normalize(),d.push(v.x,v.y,v.z),m.push(G,1-R),I.push(p++)}y.push(I)}for(let E=0;E<s;E++)for(let I=0;I<r;I++){let R=y[I][E],D=y[I+1][E],O=y[I+1][E+1],G=y[I][E+1];(e>0||I!==0)&&(f.push(R,D,G),M+=3),(t>0||I!==r-1)&&(f.push(D,O,G),M+=3)}c.addGroup(g,M,0),g+=M}function b(v){let x=p,M=new Fe,_=new N,E=0,I=v===!0?e:t,R=v===!0?1:-1;for(let O=1;O<=s;O++)u.push(0,h*R,0),d.push(0,R,0),m.push(.5,.5),p++;let D=p;for(let O=0;O<=s;O++){let L=O/s*l+a,z=Math.cos(L),A=Math.sin(L);_.x=I*A,_.y=h*R,_.z=I*z,u.push(_.x,_.y,_.z),d.push(0,R,0),M.x=z*.5+.5,M.y=A*.5*R+.5,m.push(M.x,M.y),p++}for(let O=0;O<s;O++){let G=x+O,L=D+O;v===!0?f.push(L,L+1,G):f.push(L+1,L,G),E+=3}c.addGroup(g,E,v===!0?1:2),g+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},vs=class i extends Xi{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var ko=new N,Ho=new N,oc=new N,Go=new Mi,Ri=class extends Rt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let s=Math.pow(10,4),r=Math.cos(qs*t),o=e.getIndex(),a=e.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],f=["a","b","c"],u=new Array(3),d=new Map,m=[];for(let p=0;p<l;p+=3){o?(c[0]=o.getX(p),c[1]=o.getX(p+1),c[2]=o.getX(p+2)):(c[0]=p,c[1]=p+1,c[2]=p+2);let{a:y,b:h,c:g}=Go;if(y.fromBufferAttribute(a,c[0]),h.fromBufferAttribute(a,c[1]),g.fromBufferAttribute(a,c[2]),Go.getNormal(oc),u[0]=`${Math.round(y.x*s)},${Math.round(y.y*s)},${Math.round(y.z*s)}`,u[1]=`${Math.round(h.x*s)},${Math.round(h.y*s)},${Math.round(h.z*s)}`,u[2]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let S=0;S<3;S++){let b=(S+1)%3,v=u[S],x=u[b],M=Go[f[S]],_=Go[f[b]],E=`${v}_${x}`,I=`${x}_${v}`,R=d.get(I);R?(oc.dot(R.normal)<=r&&(m.push(M.x,M.y,M.z),m.push(_.x,_.y,_.z)),d.set(I,null)):d.has(E)||d.set(E,{index0:c[S],index1:c[b],normal:oc.clone()})}}for(let p of d.values())if(p){let{index0:y,index1:h}=p;ko.fromBufferAttribute(a,y),Ho.fromBufferAttribute(a,h),m.push(ko.x,ko.y,ko.z),m.push(Ho.x,Ho.y,Ho.z)}this.setAttribute("position",new Xe(m,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Gn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ke("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let f=n[s],d=n[s+1]-f,m=(o-f)/d;return(s+m)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new Fe:new N);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new N,s=[],r=[],o=[],a=new N,l=new mt;for(let m=0;m<=e;m++){let p=m/e;s[m]=this.getTangentAt(p,new N)}r[0]=new N,o[0]=new N;let c=Number.MAX_VALUE,f=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);f<=c&&(c=f,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let m=1;m<=e;m++){if(r[m]=r[m-1].clone(),o[m]=o[m-1].clone(),a.crossVectors(s[m-1],s[m]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(ot(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(l.makeRotationAxis(a,p))}o[m].crossVectors(s[m],r[m])}if(t===!0){let m=Math.acos(ot(r[0].dot(r[e]),-1,1));m/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(m=-m);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],m*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Br=class extends Gn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Fe){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let f=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,m=c-this.aY;l=d*f-m*u+this.aX,c=d*u+m*f+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},da=class extends Br{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Zc(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,f,u){let d=(o-r)/c-(a-r)/(c+f)+(a-o)/f,m=(a-o)/f-(l-o)/(f+u)+(l-a)/u;d*=f,m*=f,s(o,a,d,m)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var lu=new N,cu=new N,ac=new Zc,lc=new Zc,cc=new Zc,ci=class extends Gn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new N){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,f;this.closed||a>0?c=s[(a-1)%r]:(cu.subVectors(s[0],s[1]).add(s[0]),c=cu);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?f=s[(a+2)%r]:(lu.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=lu),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),m),y=Math.pow(u.distanceToSquared(d),m),h=Math.pow(d.distanceToSquared(f),m);y<1e-4&&(y=1),p<1e-4&&(p=y),h<1e-4&&(h=y),ac.initNonuniformCatmullRom(c.x,u.x,d.x,f.x,p,y,h),lc.initNonuniformCatmullRom(c.y,u.y,d.y,f.y,p,y,h),cc.initNonuniformCatmullRom(c.z,u.z,d.z,f.z,p,y,h)}else this.curveType==="catmullrom"&&(ac.initCatmullRom(c.x,u.x,d.x,f.x,this.tension),lc.initCatmullRom(c.y,u.y,d.y,f.y,this.tension),cc.initCatmullRom(c.z,u.z,d.z,f.z,this.tension));return n.set(ac.calc(l),lc.calc(l),cc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new N().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function hu(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function Sp(i,e){let t=1-i;return t*t*e}function Ep(i,e){return 2*(1-i)*i*e}function Tp(i,e){return i*i*e}function Ar(i,e,t,n){return Sp(i,e)+Ep(i,t)+Tp(i,n)}function wp(i,e){let t=1-i;return t*t*t*e}function Ap(i,e){let t=1-i;return 3*t*t*i*e}function Rp(i,e){return 3*(1-i)*i*i*e}function Cp(i,e){return i*i*i*e}function Rr(i,e,t,n,s){return wp(i,e)+Ap(i,t)+Rp(i,n)+Cp(i,s)}var fa=class extends Gn{constructor(e=new Fe,t=new Fe,n=new Fe,s=new Fe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Fe){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Rr(e,s.x,r.x,o.x,a.x),Rr(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},pa=class extends Gn{constructor(e=new N,t=new N,n=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new N){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Rr(e,s.x,r.x,o.x,a.x),Rr(e,s.y,r.y,o.y,a.y),Rr(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ma=class extends Gn{constructor(e=new Fe,t=new Fe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Fe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Fe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ga=class extends Gn{constructor(e=new N,t=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new N){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new N){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xa=class extends Gn{constructor(e=new Fe,t=new Fe,n=new Fe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Fe){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Ar(e,s.x,r.x,o.x),Ar(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},zr=class extends Gn{constructor(e=new N,t=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new N){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Ar(e,s.x,r.x,o.x),Ar(e,s.y,r.y,o.y),Ar(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_a=class extends Gn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Fe){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],f=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(hu(a,l.x,c.x,f.x,u.x),hu(a,l.y,c.y,f.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Fe().fromArray(s))}return this}},Pp=Object.freeze({__proto__:null,ArcCurve:da,CatmullRomCurve3:ci,CubicBezierCurve:fa,CubicBezierCurve3:pa,EllipseCurve:Br,LineCurve:ma,LineCurve3:ga,QuadraticBezierCurve:xa,QuadraticBezierCurve3:zr,SplineCurve:_a});function Ip(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=cd(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Fp(i,e,r,t)),i.length>80*t){a=i[0],l=i[1];let f=a,u=l;for(let d=t;d<s;d+=t){let m=i[d],p=i[d+1];m<a&&(a=m),p<l&&(l=p),m>f&&(f=m),p>u&&(u=p)}c=Math.max(f-a,u-l),c=c!==0?32767/c:0}return kr(r,o,t,a,l,c,0),o}function cd(i,e,t,n,s){let r;if(s===Yp(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=uu(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=uu(o/n|0,i[o],i[o+1],r);return r&&nr(r,r.next)&&(Gr(r),r=r.next),r}function bs(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(nr(t,t.next)||Dt(t.prev,t,t.next)===0)){if(Gr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function kr(i,e,t,n,s,r,o){if(!i)return;!o&&r&&Hp(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Dp(i,n,s,r):Lp(i)){e.push(l.i,i.i,c.i),Gr(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Np(bs(i),e),kr(i,e,t,n,s,r,2)):o===2&&Up(i,e,t,n,s,r):kr(bs(i),e,t,n,s,r,1);break}}}function Lp(i){let e=i.prev,t=i,n=i.next;if(Dt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,f=Math.min(s,r,o),u=Math.min(a,l,c),d=Math.max(s,r,o),m=Math.max(a,l,c),p=n.next;for(;p!==e;){if(p.x>=f&&p.x<=d&&p.y>=u&&p.y<=m&&Er(s,a,r,l,o,c,p.x,p.y)&&Dt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Dp(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Dt(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,f=s.y,u=r.y,d=o.y,m=Math.min(a,l,c),p=Math.min(f,u,d),y=Math.max(a,l,c),h=Math.max(f,u,d),g=mc(m,p,e,t,n),S=mc(y,h,e,t,n),b=i.prevZ,v=i.nextZ;for(;b&&b.z>=g&&v&&v.z<=S;){if(b.x>=m&&b.x<=y&&b.y>=p&&b.y<=h&&b!==s&&b!==o&&Er(a,f,l,u,c,d,b.x,b.y)&&Dt(b.prev,b,b.next)>=0||(b=b.prevZ,v.x>=m&&v.x<=y&&v.y>=p&&v.y<=h&&v!==s&&v!==o&&Er(a,f,l,u,c,d,v.x,v.y)&&Dt(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;b&&b.z>=g;){if(b.x>=m&&b.x<=y&&b.y>=p&&b.y<=h&&b!==s&&b!==o&&Er(a,f,l,u,c,d,b.x,b.y)&&Dt(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;v&&v.z<=S;){if(v.x>=m&&v.x<=y&&v.y>=p&&v.y<=h&&v!==s&&v!==o&&Er(a,f,l,u,c,d,v.x,v.y)&&Dt(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Np(i,e){let t=i;do{let n=t.prev,s=t.next.next;!nr(n,s)&&ud(n,t,t.next,s)&&Hr(n,s)&&Hr(s,n)&&(e.push(n.i,t.i,s.i),Gr(t),Gr(t.next),t=i=s),t=t.next}while(t!==i);return bs(t)}function Up(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Wp(o,a)){let l=dd(o,a);o=bs(o,o.next),l=bs(l,l.next),kr(o,e,t,n,s,r,0),kr(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Fp(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=cd(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Vp(c))}s.sort(Op);for(let r=0;r<s.length;r++)t=Bp(s[r],t);return t}function Op(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Bp(i,e){let t=zp(i,e);if(!t)return e;let n=dd(t,i);return bs(n,n.next),bs(t,t.next)}function zp(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(nr(i,t))return t;do{if(nr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,f=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&hd(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);Hr(t,i)&&(u<f||u===f&&(t.x>o.x||t.x===o.x&&kp(o,t)))&&(o=t,f=u)}t=t.next}while(t!==a);return o}function kp(i,e){return Dt(i.prev,i,e.prev)<0&&Dt(e.next,i,i.next)<0}function Hp(i,e,t,n){let s=i;do s.z===0&&(s.z=mc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Gp(s)}function Gp(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function mc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Vp(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function hd(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function Er(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&hd(i,e,t,n,s,r,o,a)}function Wp(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Xp(i,e)&&(Hr(i,e)&&Hr(e,i)&&qp(i,e)&&(Dt(i.prev,i,e.prev)||Dt(i,e.prev,e))||nr(i,e)&&Dt(i.prev,i,i.next)>0&&Dt(e.prev,e,e.next)>0)}function Dt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function nr(i,e){return i.x===e.x&&i.y===e.y}function ud(i,e,t,n){let s=Wo(Dt(i,e,t)),r=Wo(Dt(i,e,n)),o=Wo(Dt(t,n,i)),a=Wo(Dt(t,n,e));return!!(s!==r&&o!==a||s===0&&Vo(i,t,e)||r===0&&Vo(i,n,e)||o===0&&Vo(t,i,n)||a===0&&Vo(t,e,n))}function Vo(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Wo(i){return i>0?1:i<0?-1:0}function Xp(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&ud(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Hr(i,e){return Dt(i.prev,i,i.next)<0?Dt(i,e,i.next)>=0&&Dt(i,i.prev,e)>=0:Dt(i,e,i.prev)<0||Dt(i,i.next,e)<0}function qp(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function dd(i,e){let t=gc(i.i,i.x,i.y),n=gc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function uu(i,e,t,n){let s=gc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Gr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function gc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Yp(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var xc=class{static triangulate(e,t,n=2){return Ip(e,t,n)}},Ms=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];du(e),fu(n,e);let o=e.length;t.forEach(du);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,fu(n,t[l]);let a=xc.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function du(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function fu(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var sn=class i extends Rt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,f=l+1,u=e/a,d=t/l,m=[],p=[],y=[],h=[];for(let g=0;g<f;g++){let S=g*d-o;for(let b=0;b<c;b++){let v=b*u-r;p.push(v,-S,0),y.push(0,0,1),h.push(b/a),h.push(1-g/l)}}for(let g=0;g<l;g++)for(let S=0;S<a;S++){let b=S+c*g,v=S+c*(g+1),x=S+1+c*(g+1),M=S+1+c*g;m.push(b,v,M),m.push(v,x,M)}this.setIndex(m),this.setAttribute("position",new Xe(p,3)),this.setAttribute("normal",new Xe(y,3)),this.setAttribute("uv",new Xe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},qi=class i extends Rt{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],f=[],u=e,d=(t-e)/s,m=new N,p=new Fe;for(let y=0;y<=s;y++){for(let h=0;h<=n;h++){let g=r+h/n*o;m.x=u*Math.cos(g),m.y=u*Math.sin(g),l.push(m.x,m.y,m.z),c.push(0,0,1),p.x=(m.x/t+1)/2,p.y=(m.y/t+1)/2,f.push(p.x,p.y)}u+=d}for(let y=0;y<s;y++){let h=y*(n+1);for(let g=0;g<n;g++){let S=g+h,b=S,v=S+n+1,x=S+n+2,M=S+1;a.push(b,v,M),a.push(v,x,M)}}this.setIndex(a),this.setAttribute("position",new Xe(l,3)),this.setAttribute("normal",new Xe(c,3)),this.setAttribute("uv",new Xe(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Vn=class i extends Rt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,f=[],u=new N,d=new N,m=[],p=[],y=[],h=[];for(let g=0;g<=n;g++){let S=[],b=g/n,v=o+b*a,x=e*Math.cos(v),M=Math.sqrt(e*e-x*x),_=0;g===0&&o===0?_=.5/t:g===n&&l===Math.PI&&(_=-.5/t);for(let E=0;E<=t;E++){let I=E/t,R=s+I*r;u.x=-M*Math.cos(R),u.y=x,u.z=M*Math.sin(R),p.push(u.x,u.y,u.z),d.copy(u).normalize(),y.push(d.x,d.y,d.z),h.push(I+_,1-b),S.push(c++)}f.push(S)}for(let g=0;g<n;g++)for(let S=0;S<t;S++){let b=f[g][S+1],v=f[g][S],x=f[g+1][S],M=f[g+1][S+1];(g!==0||o>0)&&m.push(b,v,M),(g!==n-1||l<Math.PI)&&m.push(v,x,M)}this.setIndex(m),this.setAttribute("position",new Xe(p,3)),this.setAttribute("normal",new Xe(y,3)),this.setAttribute("uv",new Xe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Yi=class i extends Rt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],f=[],u=[],d=new N,m=new N,p=new N;for(let y=0;y<=n;y++){let h=o+y/n*a;for(let g=0;g<=s;g++){let S=g/s*r;m.x=(e+t*Math.cos(h))*Math.cos(S),m.y=(e+t*Math.cos(h))*Math.sin(S),m.z=t*Math.sin(h),c.push(m.x,m.y,m.z),d.x=e*Math.cos(S),d.y=e*Math.sin(S),p.subVectors(m,d).normalize(),f.push(p.x,p.y,p.z),u.push(g/s),u.push(y/n)}}for(let y=1;y<=n;y++)for(let h=1;h<=s;h++){let g=(s+1)*y+h-1,S=(s+1)*(y-1)+h-1,b=(s+1)*(y-1)+h,v=(s+1)*y+h;l.push(g,S,v),l.push(S,b,v)}this.setIndex(l),this.setAttribute("position",new Xe(c,3)),this.setAttribute("normal",new Xe(f,3)),this.setAttribute("uv",new Xe(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var Vr=class i extends Rt{constructor(e=new zr(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new N,l=new N,c=new Fe,f=new N,u=[],d=[],m=[],p=[];y(),this.setIndex(p),this.setAttribute("position",new Xe(u,3)),this.setAttribute("normal",new Xe(d,3)),this.setAttribute("uv",new Xe(m,2));function y(){for(let b=0;b<t;b++)h(b);h(r===!1?t:0),S(),g()}function h(b){f=e.getPointAt(b/t,f);let v=o.normals[b],x=o.binormals[b];for(let M=0;M<=s;M++){let _=M/s*Math.PI*2,E=Math.sin(_),I=-Math.cos(_);l.x=I*v.x+E*x.x,l.y=I*v.y+E*x.y,l.z=I*v.z+E*x.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=f.x+n*l.x,a.y=f.y+n*l.y,a.z=f.z+n*l.z,u.push(a.x,a.y,a.z)}}function g(){for(let b=1;b<=t;b++)for(let v=1;v<=s;v++){let x=(s+1)*(b-1)+(v-1),M=(s+1)*b+(v-1),_=(s+1)*b+v,E=(s+1)*(b-1)+v;p.push(x,M,E),p.push(M,_,E)}}function S(){for(let b=0;b<=t;b++)for(let v=0;v<=s;v++)c.x=b/t,c.y=v/s,m.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Pp[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Cs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(pu(s))s.isRenderTargetTexture?(ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(pu(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function fn(i){let e={};for(let t=0;t<i.length;t++){let n=Cs(i[t]);for(let s in n)e[s]=n[s]}return e}function pu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function $p(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Kc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ht.workingColorSpace}var fd={clone:Cs,merge:fn},Jp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Zp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,dn=class extends Ti{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Jp,this.fragmentShader=Zp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Cs(e.uniforms),this.uniformsGroups=$p(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Qe().setHex(s.value);break;case"v2":this.uniforms[n].value=new Fe().fromArray(s.value);break;case"v3":this.uniforms[n].value=new N().fromArray(s.value);break;case"v4":this.uniforms[n].value=new At().fromArray(s.value);break;case"m3":this.uniforms[n].value=new $e().fromArray(s.value);break;case"m4":this.uniforms[n].value=new mt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ya=class extends dn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Vt=class extends Ti{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=vl,this.normalScale=new Fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var va=class extends Ti{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Yu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ba=class extends Ti{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};var Wr=class extends Ln{constructor(e){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}};function Vs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Xo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var $i=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ma=class extends $i{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:dc,endingEnd:dc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case fc:r=e,a=2*t-n;break;case pc:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case fc:o=e,l=2*n-t;break;case pc:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,f=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*f,this._offsetNext=o*f}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,f=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,m=this._weightNext,p=(n-t)/(s-t),y=p*p,h=y*p,g=-d*h+2*d*y-d*p,S=(1+d)*h+(-1.5-2*d)*y+(-.5+d)*p+1,b=(-1-m)*h+(1.5+m)*y+.5*p,v=m*h-m*y;for(let x=0;x!==a;++x)r[x]=g*o[f+x]+S*o[c+x]+b*o[l+x]+v*o[u+x];return r}},Sa=class extends $i{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,f=(n-t)/(s-t),u=1-f;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*f;return r}},Ea=class extends $i{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Ta=class extends $i{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,f=this.inTangents,u=this.outTangents;if(!f||!u){let p=(n-t)/(s-t),y=1-p;for(let h=0;h!==a;++h)r[h]=o[c+h]*y+o[l+h]*p;return r}let d=a*2,m=e-1;for(let p=0;p!==a;++p){let y=o[c+p],h=o[l+p],g=m*d+p*2,S=u[g],b=u[g+1],v=e*d+p*2,x=f[v],M=f[v+1],_=jp(n,t,S,x,s);r[p]=pd(_,y,b,M,h)}return r}};function pd(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Kp(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function jp(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=pd(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=Kp(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Dn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Vs(t,this.TimeBufferType),this.values=Vs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Vs(e.times,Array),values:Vs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Xo(e.settings)&&(n.settings={inTangents:Vs(e.settings.inTangents,Array),outTangents:Vs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ea(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Sa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ma(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ta(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Cr:t=this.InterpolantFactoryMethodDiscrete;break;case sa:t=this.InterpolantFactoryMethodLinear;break;case $o:t=this.InterpolantFactoryMethodSmooth;break;case uc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ke("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Cr;case this.InterpolantFactoryMethodLinear:return sa;case this.InterpolantFactoryMethodSmooth:return $o;case this.InterpolantFactoryMethodBezier:return uc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Xo(this.settings)&&(mu(this.settings.inTangents,e),mu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Xo(this.settings)&&(gu(this.settings.inTangents,e),gu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(We("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(We("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){We("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){We("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&Vf(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){We("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===$o,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],f=e[a+1];if(c!==f&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*n,d=u-n,m=u+n;for(let p=0;p!==n;++p){let y=t[u+p];if(y!==t[d+p]||y!==t[m+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,d=o*n;for(let m=0;m!==n;++m)t[d+m]=t[u+m]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Xo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function mu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function gu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Dn.prototype.ValueTypeName="";Dn.prototype.TimeBufferType=Float32Array;Dn.prototype.ValueBufferType=Float32Array;Dn.prototype.DefaultInterpolation=sa;var Ji=class extends Dn{constructor(e,t,n){super(e,t,n)}};Ji.prototype.ValueTypeName="bool";Ji.prototype.ValueBufferType=Array;Ji.prototype.DefaultInterpolation=Cr;Ji.prototype.InterpolantFactoryMethodLinear=void 0;Ji.prototype.InterpolantFactoryMethodSmooth=void 0;var wa=class extends Dn{constructor(e,t,n,s){super(e,t,n,s)}};wa.prototype.ValueTypeName="color";var Aa=class extends Dn{constructor(e,t,n,s){super(e,t,n,s)}};Aa.prototype.ValueTypeName="number";var Ra=class extends $i{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let f=c+a;c!==f;c+=4)yn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Xr=class extends Dn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Ra(this.times,this.values,this.getValueSize(),e)}};Xr.prototype.ValueTypeName="quaternion";Xr.prototype.InterpolantFactoryMethodSmooth=void 0;var Zi=class extends Dn{constructor(e,t,n){super(e,t,n)}};Zi.prototype.ValueTypeName="string";Zi.prototype.ValueBufferType=Array;Zi.prototype.DefaultInterpolation=Cr;Zi.prototype.InterpolantFactoryMethodLinear=void 0;Zi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ca=class extends Dn{constructor(e,t,n,s){super(e,t,n,s)}};Ca.prototype.ValueTypeName="vector";var Pa=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(f){a++,r===!1&&s.onStart!==void 0&&s.onStart(f,o,a),r=!0},this.itemEnd=function(f){o++,s.onProgress!==void 0&&s.onProgress(f,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,u){return c.push(f,u),this},this.removeHandler=function(f){let u=c.indexOf(f);return u!==-1&&c.splice(u,2),this},this.getHandler=function(f){for(let u=0,d=c.length;u<d;u+=2){let m=c[u],p=c[u+1];if(m.global&&(m.lastIndex=0),m.test(f))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},md=new Pa,Ia=class{constructor(e){this.manager=e!==void 0?e:md,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ia.DEFAULT_MATERIAL_NAME="__DEFAULT";var qr=class extends nn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Qe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ir=class extends qr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(nn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Qe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},hc=new mt,xu=new N,_u=new N,La=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Fe(512,512),this.mapType=Tn,this.map=null,this.mapPass=null,this.matrix=new mt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Wi,this._frameExtents=new Fe(1,1),this._viewportCount=1,this._viewports=[new At(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;xu.setFromMatrixPosition(e.matrixWorld),t.position.copy(xu),_u.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(_u),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){hc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(hc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Js||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(hc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},qo=new N,Yo=new yn,oi=new N,Yr=class extends nn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new mt,this.projectionMatrix=new mt,this.projectionMatrixInverse=new mt,this.coordinateSystem=Hn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(qo,Yo,oi),oi.x===1&&oi.y===1&&oi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(qo,Yo,oi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(qo,Yo,oi),oi.x===1&&oi.y===1&&oi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(qo,Yo,oi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Gi=new N,yu=new Fe,vu=new Fe,xn=class extends Yr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ks*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(qs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ks*2*Math.atan(Math.tan(qs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Gi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Gi.x,Gi.y).multiplyScalar(-e/Gi.z),Gi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Gi.x,Gi.y).multiplyScalar(-e/Gi.z)}getViewSize(e,t){return this.getViewBounds(e,yu,vu),t.subVectors(vu,yu)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(qs*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var $r=class extends Yr{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=f*this.view.offsetY,l=a-f*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},_c=class extends La{constructor(){super(new $r(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ss=class extends qr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(nn.DEFAULT_UP),this.updateMatrix(),this.target=new nn,this.shadow=new _c}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Ws=-90,Xs=1,sr=class extends nn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new xn(Ws,Xs,e,t);s.layers=this.layers,this.add(s);let r=new xn(Ws,Xs,e,t);r.layers=this.layers,this.add(r);let o=new xn(Ws,Xs,e,t);o.layers=this.layers,this.add(o);let a=new xn(Ws,Xs,e,t);a.layers=this.layers,this.add(a);let l=new xn(Ws,Xs,e,t);l.layers=this.layers,this.add(l);let c=new xn(Ws,Xs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Hn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Js)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,f]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;e.isWebGLRenderer===!0?h=e.state.buffers.depth.getReversed():h=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=y,e.setRenderTarget(n,5,s),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(u,d,m),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Da=class extends xn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var jc="\\[\\]\\.:\\/",Qp=new RegExp("["+jc+"]","g"),Qc="[^"+jc+"]",e0="[^"+jc.replace("\\.","")+"]",t0=/((?:WC+[\/:])*)/.source.replace("WC",Qc),n0=/(WCOD+)?/.source.replace("WCOD",e0),i0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Qc),s0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Qc),r0=new RegExp("^"+t0+n0+i0+s0+"$"),o0=["material","materials","bones","map"],yc=class{constructor(e,t,n){let s=n||St.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},St=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Qp,"")}static parseTrackName(e){let t=r0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);o0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ke("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){We("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){We("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){We("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===c){c=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){We("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){We("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){We("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){We("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;We("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){We("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){We("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};St.Composite=yc;St.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};St.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};St.prototype.GetterByBindingType=[St.prototype._getValue_direct,St.prototype._getValue_array,St.prototype._getValue_arrayElement,St.prototype._getValue_toArray];St.prototype.SetterByBindingTypeAndVersioning=[[St.prototype._setValue_direct,St.prototype._setValue_direct_setNeedsUpdate,St.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[St.prototype._setValue_array,St.prototype._setValue_array_setNeedsUpdate,St.prototype._setValue_array_setMatrixWorldNeedsUpdate],[St.prototype._setValue_arrayElement,St.prototype._setValue_arrayElement_setNeedsUpdate,St.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[St.prototype._setValue_fromArray,St.prototype._setValue_fromArray_setNeedsUpdate,St.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var E3=new Float32Array(1);var bu=new mt,Jr=class{constructor(e,t,n=0,s=1/0){this.ray=new tr(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Qs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):We("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return bu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(bu),this}intersectObject(e,t=!0,n=[]){return vc(e,this,n,t),n.sort(Mu),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)vc(e[s],this,n,t);return n.sort(Mu),n}};function Mu(i,e){return i.distance-e.distance}function vc(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)vc(r[o],e,t,!0)}}var rh=class rh{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};rh.prototype.isMatrix2=!0;var bc=rh;function eh(i,e,t,n){let s=a0(n);switch(t){case zc:return i*e;case Hc:return i*e/s.components*s.byteLength;case Ha:return i*e/s.components*s.byteLength;case Ki:return i*e*2/s.components*s.byteLength;case Ga:return i*e*2/s.components*s.byteLength;case kc:return i*e*3/s.components*s.byteLength;case ti:return i*e*4/s.components*s.byteLength;case Va:return i*e*4/s.components*s.byteLength;case Qr:case eo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case to:case no:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Xa:case Ya:return Math.max(i,16)*Math.max(e,8)/4;case Wa:case qa:return Math.max(i,8)*Math.max(e,8)/2;case $a:case Ja:case Ka:case ja:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Za:case io:case Qa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case el:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case tl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case nl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case il:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case sl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case rl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case ol:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case al:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ll:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case cl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case hl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ul:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case dl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case fl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case pl:case ml:case gl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case xl:case _l:return Math.ceil(i/4)*Math.ceil(e/4)*8;case so:case yl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function a0(i){switch(i){case Tn:case Uc:return{byteLength:1,components:1};case lr:case Fc:case ei:return{byteLength:2,components:1};case za:case ka:return{byteLength:2,components:4};case jn:case Ba:case Qn:return{byteLength:4,components:1};case Oc:case Bc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Od(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function c0(i){let e=new WeakMap;function t(a,l){let c=a.array,f=a.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,f),a.onUploadCallback();let m;if(c instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)m=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=i.SHORT;else if(c instanceof Uint32Array)m=i.UNSIGNED_INT;else if(c instanceof Int32Array)m=i.INT;else if(c instanceof Int8Array)m=i.BYTE;else if(c instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let f=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,f);else{u.sort((m,p)=>m.start-p.start);let d=0;for(let m=1;m<u.length;m++){let p=u[d],y=u[m];y.start<=p.start+p.count+1?p.count=Math.max(p.count,y.start+y.count-p.start):(++d,u[d]=y)}u.length=d+1;for(let m=0,p=u.length;m<p;m++){let y=u[m];i.bufferSubData(c,y.start*f.BYTES_PER_ELEMENT,f,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let f=e.get(a);(!f||f.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var h0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,u0=`#ifdef USE_ALPHAHASH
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
#endif`,d0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,f0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,p0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,m0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,g0=`#ifdef USE_AOMAP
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
#endif`,x0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,_0=`#ifdef USE_BATCHING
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
#endif`,y0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,v0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,b0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,M0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,S0=`#ifdef USE_IRIDESCENCE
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
#endif`,E0=`#ifdef USE_BUMPMAP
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
#endif`,T0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,w0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,A0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,R0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,C0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,P0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,I0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,L0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,D0=`#define PI 3.141592653589793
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
} // validated`,N0=`vec3 transformedNormal = objectNormal;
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
#endif`,U0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,F0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,O0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,B0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,z0="gl_FragColor = linearToOutputTexel( gl_FragColor );",k0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,H0=`#ifdef USE_ENVMAP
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
#endif`,G0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,V0=`#ifdef USE_ENVMAP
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
#endif`,W0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,X0=`#ifdef USE_ENVMAP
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
#endif`,q0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Y0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,J0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Z0=`#ifdef USE_GRADIENTMAP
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
}`,K0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,j0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Q0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,em=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,tm=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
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
				#ifdef ENVMAP_TYPE_PMREM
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
#endif`,nm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,im=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,sm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,rm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,om=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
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
#endif`,am=`uniform sampler2D dfgLUT;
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
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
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
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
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
}`,lm=`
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
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,cm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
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
#endif`,hm=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,um=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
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
#endif`,dm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,fm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,gm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,xm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,_m=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ym=`#if defined( USE_POINTS_UV )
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
#endif`,vm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,bm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Mm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Sm=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Em=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tm=`#ifdef USE_MORPHTARGETS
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
#endif`,wm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Am=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Rm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Cm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Im=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Lm=`#ifdef USE_NORMALMAP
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
#endif`,Dm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Nm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Um=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Fm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Om=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Bm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,zm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,km=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Hm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Gm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Vm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Wm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Xm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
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
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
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
#endif`,qm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ym=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,$m=`float getShadowMask() {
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
}`,Jm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Zm=`#ifdef USE_SKINNING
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
#endif`,Km=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,jm=`#ifdef USE_SKINNING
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
#endif`,Qm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,e1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,t1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,n1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,i1=`#ifdef USE_TRANSMISSION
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
#endif`,s1=`#ifdef USE_TRANSMISSION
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
#endif`,r1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,o1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,a1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,l1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,c1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,h1=`uniform sampler2D t2D;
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
}`,u1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,d1=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,f1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,p1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,m1=`#include <common>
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
}`,g1=`#if DEPTH_PACKING == 3200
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
}`,x1=`#define DISTANCE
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
}`,_1=`#define DISTANCE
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
}`,y1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,v1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,b1=`uniform float scale;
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
}`,M1=`uniform vec3 diffuse;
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
}`,S1=`#include <common>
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
}`,E1=`uniform vec3 diffuse;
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
}`,T1=`#define LAMBERT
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
}`,w1=`#define LAMBERT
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
}`,A1=`#define MATCAP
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
}`,R1=`#define MATCAP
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
}`,C1=`#define NORMAL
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
}`,P1=`#define NORMAL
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
}`,I1=`#define PHONG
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
}`,L1=`#define PHONG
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
}`,D1=`#define STANDARD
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
}`,N1=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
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
}`,U1=`#define TOON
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
}`,F1=`#define TOON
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
}`,O1=`uniform float size;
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
}`,B1=`uniform vec3 diffuse;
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
}`,z1=`#include <common>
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
}`,k1=`uniform vec3 color;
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
}`,H1=`uniform float rotation;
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
}`,G1=`uniform vec3 diffuse;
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
}`,it={alphahash_fragment:h0,alphahash_pars_fragment:u0,alphamap_fragment:d0,alphamap_pars_fragment:f0,alphatest_fragment:p0,alphatest_pars_fragment:m0,aomap_fragment:g0,aomap_pars_fragment:x0,batching_pars_vertex:_0,batching_vertex:y0,begin_vertex:v0,beginnormal_vertex:b0,bsdfs:M0,iridescence_fragment:S0,bumpmap_pars_fragment:E0,clipping_planes_fragment:T0,clipping_planes_pars_fragment:w0,clipping_planes_pars_vertex:A0,clipping_planes_vertex:R0,color_fragment:C0,color_pars_fragment:P0,color_pars_vertex:I0,color_vertex:L0,common:D0,defaultnormal_vertex:N0,displacementmap_pars_vertex:U0,displacementmap_vertex:F0,emissivemap_fragment:O0,emissivemap_pars_fragment:B0,colorspace_fragment:z0,colorspace_pars_fragment:k0,envmap_fragment:H0,envmap_common_pars_fragment:G0,envmap_pars_fragment:V0,envmap_pars_vertex:W0,envmap_physical_pars_fragment:tm,envmap_vertex:X0,fog_vertex:q0,fog_pars_vertex:Y0,fog_fragment:$0,fog_pars_fragment:J0,gradientmap_pars_fragment:Z0,lightmap_pars_fragment:K0,lights_lambert_fragment:j0,lights_lambert_pars_fragment:Q0,lights_pars_begin:em,lights_toon_fragment:nm,lights_toon_pars_fragment:im,lights_phong_fragment:sm,lights_phong_pars_fragment:rm,lights_physical_fragment:om,lights_physical_pars_fragment:am,lights_fragment_begin:lm,lights_fragment_maps:cm,lights_fragment_end:hm,lightprobes_pars_fragment:um,logdepthbuf_fragment:dm,logdepthbuf_pars_fragment:fm,logdepthbuf_pars_vertex:pm,logdepthbuf_vertex:mm,map_fragment:gm,map_pars_fragment:xm,map_particle_fragment:_m,map_particle_pars_fragment:ym,metalnessmap_fragment:vm,metalnessmap_pars_fragment:bm,morphinstance_vertex:Mm,morphcolor_vertex:Sm,morphnormal_vertex:Em,morphtarget_pars_vertex:Tm,morphtarget_vertex:wm,normal_fragment_begin:Am,normal_fragment_maps:Rm,normal_pars_fragment:Cm,normal_pars_vertex:Pm,normal_vertex:Im,normalmap_pars_fragment:Lm,clearcoat_normal_fragment_begin:Dm,clearcoat_normal_fragment_maps:Nm,clearcoat_pars_fragment:Um,iridescence_pars_fragment:Fm,opaque_fragment:Om,packing:Bm,premultiplied_alpha_fragment:zm,project_vertex:km,dithering_fragment:Hm,dithering_pars_fragment:Gm,roughnessmap_fragment:Vm,roughnessmap_pars_fragment:Wm,shadowmap_pars_fragment:Xm,shadowmap_pars_vertex:qm,shadowmap_vertex:Ym,shadowmask_pars_fragment:$m,skinbase_vertex:Jm,skinning_pars_vertex:Zm,skinning_vertex:Km,skinnormal_vertex:jm,specularmap_fragment:Qm,specularmap_pars_fragment:e1,tonemapping_fragment:t1,tonemapping_pars_fragment:n1,transmission_fragment:i1,transmission_pars_fragment:s1,uv_pars_fragment:r1,uv_pars_vertex:o1,uv_vertex:a1,worldpos_vertex:l1,background_vert:c1,background_frag:h1,backgroundCube_vert:u1,backgroundCube_frag:d1,cube_vert:f1,cube_frag:p1,depth_vert:m1,depth_frag:g1,distance_vert:x1,distance_frag:_1,equirect_vert:y1,equirect_frag:v1,linedashed_vert:b1,linedashed_frag:M1,meshbasic_vert:S1,meshbasic_frag:E1,meshlambert_vert:T1,meshlambert_frag:w1,meshmatcap_vert:A1,meshmatcap_frag:R1,meshnormal_vert:C1,meshnormal_frag:P1,meshphong_vert:I1,meshphong_frag:L1,meshphysical_vert:D1,meshphysical_frag:N1,meshtoon_vert:U1,meshtoon_frag:F1,points_vert:O1,points_frag:B1,shadow_vert:z1,shadow_frag:k1,sprite_vert:H1,sprite_frag:G1},Ee={common:{diffuse:{value:new Qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},envMapRotation:{value:new $e},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new Fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new Qe(16777215)},opacity:{value:1},center:{value:new Fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},di={basic:{uniforms:fn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:it.meshbasic_vert,fragmentShader:it.meshbasic_frag},lambert:{uniforms:fn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Qe(0)},envMapIntensity:{value:1}}]),vertexShader:it.meshlambert_vert,fragmentShader:it.meshlambert_frag},phong:{uniforms:fn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Qe(0)},specular:{value:new Qe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:it.meshphong_vert,fragmentShader:it.meshphong_frag},standard:{uniforms:fn([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new Qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag},toon:{uniforms:fn([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new Qe(0)}}]),vertexShader:it.meshtoon_vert,fragmentShader:it.meshtoon_frag},matcap:{uniforms:fn([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:it.meshmatcap_vert,fragmentShader:it.meshmatcap_frag},points:{uniforms:fn([Ee.points,Ee.fog]),vertexShader:it.points_vert,fragmentShader:it.points_frag},dashed:{uniforms:fn([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:it.linedashed_vert,fragmentShader:it.linedashed_frag},depth:{uniforms:fn([Ee.common,Ee.displacementmap]),vertexShader:it.depth_vert,fragmentShader:it.depth_frag},normal:{uniforms:fn([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:it.meshnormal_vert,fragmentShader:it.meshnormal_frag},sprite:{uniforms:fn([Ee.sprite,Ee.fog]),vertexShader:it.sprite_vert,fragmentShader:it.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:it.background_vert,fragmentShader:it.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $e}},vertexShader:it.backgroundCube_vert,fragmentShader:it.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:it.cube_vert,fragmentShader:it.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:it.equirect_vert,fragmentShader:it.equirect_frag},distance:{uniforms:fn([Ee.common,Ee.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:it.distance_vert,fragmentShader:it.distance_frag},shadow:{uniforms:fn([Ee.lights,Ee.fog,{color:{value:new Qe(0)},opacity:{value:1}}]),vertexShader:it.shadow_vert,fragmentShader:it.shadow_frag}};di.physical={uniforms:fn([di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new Fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new $e},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new Qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new Fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new Qe(0)},specularColor:{value:new Qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new Fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag};var Ml={r:0,b:0,g:0},V1=new mt,Bd=new $e;Bd.set(-1,0,0,0,1,0,0,0,1);function W1(i,e,t,n,s,r){let o=new Qe(0),a=s===!0?0:1,l,c,f=null,u=0,d=null;function m(S){let b=S.isScene===!0?S.background:null;if(b&&b.isTexture){let v=S.backgroundBlurriness>0;b=e.get(b,v)}return b}function p(S){let b=!1,v=m(S);v===null?h(o,a):v&&v.isColor&&(h(v,1),b=!0);let x=i.xr.getEnvironmentBlendMode();x==="additive"?t.buffers.color.setClear(0,0,0,1,r):x==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(S,b){let v=m(b);v&&v.isCubeTexture?(c===void 0&&(c=new Oe(new Nt(1,1,1),new dn({name:"BackgroundCubeMaterial",uniforms:Cs(di.backgroundCube.uniforms),vertexShader:di.backgroundCube.vertexShader,fragmentShader:di.backgroundCube.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(x,M,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(V1.makeRotationFromEuler(b.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Bd),c.material.toneMapped=ht.getTransfer(v.colorSpace)!==pt,(f!==v||u!==v.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,f=v,u=v.version,d=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Oe(new sn(2,2),new dn({name:"BackgroundMaterial",uniforms:Cs(di.background.uniforms),vertexShader:di.background.vertexShader,fragmentShader:di.background.fragmentShader,side:bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=ht.getTransfer(v.colorSpace)!==pt,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(f!==v||u!==v.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,f=v,u=v.version,d=i.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function h(S,b){S.getRGB(Ml,Kc(i)),t.buffers.color.setClear(Ml.r,Ml.g,Ml.b,b,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(S,b=1){o.set(S),a=b,h(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(S){a=S,h(o,a)},render:p,addToRenderList:y,dispose:g}}function X1(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(D,O,G,L,z){let A=!1,P=u(D,L,G,O);r!==P&&(r=P,c(r.object)),A=m(D,L,G,z),A&&p(D,L,G,z),z!==null&&e.update(z,i.ELEMENT_ARRAY_BUFFER),(A||o)&&(o=!1,v(D,O,G,L),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function l(){return i.createVertexArray()}function c(D){return i.bindVertexArray(D)}function f(D){return i.deleteVertexArray(D)}function u(D,O,G,L){let z=L.wireframe===!0,A=n[O.id];A===void 0&&(A={},n[O.id]=A);let P=D.isInstancedMesh===!0?D.id:0,k=A[P];k===void 0&&(k={},A[P]=k);let U=k[G.id];U===void 0&&(U={},k[G.id]=U);let V=U[z];return V===void 0&&(V=d(l()),U[z]=V),V}function d(D){let O=[],G=[],L=[];for(let z=0;z<t;z++)O[z]=0,G[z]=0,L[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:G,attributeDivisors:L,object:D,attributes:{},index:null}}function m(D,O,G,L){let z=r.attributes,A=O.attributes,P=0,k=G.getAttributes();for(let U in k)if(k[U].location>=0){let $=z[U],ce=A[U];if(ce===void 0&&(U==="instanceMatrix"&&D.instanceMatrix&&(ce=D.instanceMatrix),U==="instanceColor"&&D.instanceColor&&(ce=D.instanceColor)),$===void 0||$.attribute!==ce||ce&&$.data!==ce.data)return!0;P++}return r.attributesNum!==P||r.index!==L}function p(D,O,G,L){let z={},A=O.attributes,P=0,k=G.getAttributes();for(let U in k)if(k[U].location>=0){let $=A[U];$===void 0&&(U==="instanceMatrix"&&D.instanceMatrix&&($=D.instanceMatrix),U==="instanceColor"&&D.instanceColor&&($=D.instanceColor));let ce={};ce.attribute=$,$&&$.data&&(ce.data=$.data),z[U]=ce,P++}r.attributes=z,r.attributesNum=P,r.index=L}function y(){let D=r.newAttributes;for(let O=0,G=D.length;O<G;O++)D[O]=0}function h(D){g(D,0)}function g(D,O){let G=r.newAttributes,L=r.enabledAttributes,z=r.attributeDivisors;G[D]=1,L[D]===0&&(i.enableVertexAttribArray(D),L[D]=1),z[D]!==O&&(i.vertexAttribDivisor(D,O),z[D]=O)}function S(){let D=r.newAttributes,O=r.enabledAttributes;for(let G=0,L=O.length;G<L;G++)O[G]!==D[G]&&(i.disableVertexAttribArray(G),O[G]=0)}function b(D,O,G,L,z,A,P){P===!0?i.vertexAttribIPointer(D,O,G,z,A):i.vertexAttribPointer(D,O,G,L,z,A)}function v(D,O,G,L){y();let z=L.attributes,A=G.getAttributes(),P=O.defaultAttributeValues;for(let k in A){let U=A[k];if(U.location>=0){let V=z[k];if(V===void 0&&(k==="instanceMatrix"&&D.instanceMatrix&&(V=D.instanceMatrix),k==="instanceColor"&&D.instanceColor&&(V=D.instanceColor)),V!==void 0){let $=V.normalized,ce=V.itemSize,Te=e.get(V);if(Te===void 0)continue;let Z=Te.buffer,he=Te.type,ie=Te.bytesPerElement,be=he===i.INT||he===i.UNSIGNED_INT||V.gpuType===Ba;if(V.isInterleavedBufferAttribute){let ae=V.data,Le=ae.isInterleavedBuffer===!0?ae.stride:ae.itemSize,Ke=V.offset;if(ae.isInstancedInterleavedBuffer||ae.isInstancedBufferAttribute){for(let Re=0;Re<U.locationSize;Re++)g(U.location+Re,ae.meshPerAttribute);D.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let Re=0;Re<U.locationSize;Re++)h(U.location+Re);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let Re=0;Re<U.locationSize;Re++)b(U.location+Re,ce/U.locationSize,he,$,Le*ie,(Ke+ce/U.locationSize*Re)*ie,be)}else{if(V.isInstancedBufferAttribute){for(let ae=0;ae<U.locationSize;ae++)g(U.location+ae,V.meshPerAttribute);D.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let ae=0;ae<U.locationSize;ae++)h(U.location+ae);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let ae=0;ae<U.locationSize;ae++)b(U.location+ae,ce/U.locationSize,he,$,ce*ie,ce/U.locationSize*ae*ie,be)}}else if(P!==void 0){let $=P[k];if($!==void 0)switch($.length){case 2:i.vertexAttrib2fv(U.location,$);break;case 3:i.vertexAttrib3fv(U.location,$);break;case 4:i.vertexAttrib4fv(U.location,$);break;default:i.vertexAttrib1fv(U.location,$)}}}}S()}function x(){I();for(let D in n){let O=n[D];for(let G in O){let L=O[G];for(let z in L){let A=L[z];for(let P in A)f(A[P].object),delete A[P];delete L[z]}}delete n[D]}}function M(D){if(n[D.id]===void 0)return;let O=n[D.id];for(let G in O){let L=O[G];for(let z in L){let A=L[z];for(let P in A)f(A[P].object),delete A[P];delete L[z]}}delete n[D.id]}function _(D){for(let O in n){let G=n[O];for(let L in G){let z=G[L];if(z[D.id]===void 0)continue;let A=z[D.id];for(let P in A)f(A[P].object),delete A[P];delete z[D.id]}}}function E(D){for(let O in n){let G=n[O],L=D.isInstancedMesh===!0?D.id:0,z=G[L];if(z!==void 0){for(let A in z){let P=z[A];for(let k in P)f(P[k].object),delete P[k];delete z[A]}delete G[L],Object.keys(G).length===0&&delete n[O]}}}function I(){R(),o=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:R,dispose:x,releaseStatesOfGeometry:M,releaseStatesOfObject:E,releaseStatesOfProgram:_,initAttributes:y,enableAttribute:h,disableUnusedAttributes:S}}function q1(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,f){f!==0&&(i.drawArraysInstanced(n,l,c,f),t.update(c,n,f))}function a(l,c,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,f);let d=0;for(let m=0;m<f;m++)d+=c[m];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Y1(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(_){return!(_!==ti&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let E=_===ei&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==Tn&&_!==Qn&&!E&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",f=l(c);f!==c&&(ke("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&ke("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&ke("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),h=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),x=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:m,maxVertexTextures:p,maxTextureSize:y,maxCubemapSize:h,maxAttributes:g,maxVertexUniforms:S,maxVaryings:b,maxFragmentUniforms:v,maxSamples:x,samples:M}}function $1(i){let e=this,t=null,n=0,s=!1,r=!1,o=new gn,a=new $e,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let m=u.length!==0||d||n!==0||s;return s=d,n=u.length,m},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=f(u,d,0)},this.setState=function(u,d,m){let p=u.clippingPlanes,y=u.clipIntersection,h=u.clipShadows,g=i.get(u);if(!s||p===null||p.length===0||r&&!h)r?f(null):c();else{let S=r?0:n,b=S*4,v=g.clippingState||null;l.value=v,v=f(p,d,b,m);for(let x=0;x!==b;++x)v[x]=t[x];g.clippingState=v,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function f(u,d,m,p){let y=u!==null?u.length:0,h=null;if(y!==0){if(h=l.value,p!==!0||h===null){let g=m+y*4,S=d.matrixWorldInverse;a.getNormalMatrix(S),(h===null||h.length<g)&&(h=new Float32Array(g));for(let b=0,v=m;b!==y;++b,v+=4)o.copy(u[b]).applyMatrix4(S,a),o.normal.toArray(h,v),h[v+3]=o.constant}l.value=h,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,h}}var ao=class extends Pn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Ur(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Nt(5,5,5),r=new dn({name:"CubemapFromEquirect",uniforms:Cs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:rn,blending:Ts});r.uniforms.tEquirect.value=t;let o=new Oe(s,r),a=t.minFilter;return t.minFilter===Ci&&(t.minFilter=Qt),new sr(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},gd=256,J1=3,Z1=20,zd=256,kd=16,K1=3,j1=new N,Q1=new Qe,ur=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new sr(1,10,null),this._boxMesh=new Oe(new Nt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=j1}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),f=this._getSourceTarget(!0);t>0&&(f.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,m=l.autoClearDepth,p=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(Q1));let h=new sr(n,s,f);return h.position.copy(a),h.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=m,l.autoClearStencil=p,e.background=y,t>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=yd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_d(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(gd,$c(e))}_fromTexture(e,t){e.mapping===As||e.mapping===ar?this._setSize(e.image.length===0?gd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=xd(e,!1,!1),n=Math.log2(e)-J1;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=xd(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===As||e.mapping===ar?(this._cubemapMaterial===null&&(this._cubemapMaterial=yd()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=_d()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=e2(),this._integrationMaterial=t2());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/kd);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-K1)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(zd*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=n2());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function xd(i,e,t){return new ao(i,{minFilter:Ci,generateMipmaps:e,type:ei,colorSpace:Pr,depthBuffer:t})}function lo(i,e,t){return new dn({name:i,uniforms:e,vertexShader:it.cube_vert,fragmentShader:t,side:rn,blending:Ts,depthTest:!1,depthWrite:!1})}function e2(){return lo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${zd}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function t2(){return lo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:kd}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function n2(){return lo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Z1}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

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

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function _d(){return lo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function yd(){return lo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function i2(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,m=!1){return d==null?null:m?o(d):r(d)}function r(d){if(d&&d.isTexture){let m=d.mapping;if(m===Ua||m===Fa)if(e.has(d)){let p=e.get(d).texture;return a(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let y=new ao(p.height);return y.fromEquirectangularTexture(i,d),e.set(d,y),d.addEventListener("dispose",c),a(y.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let m=d.mapping,p=m===Ua||m===Fa,y=m===As||m===ar;if(p||y){let h=t.get(d),g=h!==void 0?h.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new ur(i)),h=p?n.fromEquirectangular(d,h):n.fromCubemap(d,h),h.texture.pmremVersion=d.pmremVersion,t.set(d,h),h.texture;if(h!==void 0)return h.texture;{let S=d.image;return p&&S&&S.height>0||y&&S&&l(S)?(n===null&&(n=new ur(i)),h=p?n.fromEquirectangular(d):n.fromCubemap(d),h.texture.pmremVersion=d.pmremVersion,t.set(d,h),d.addEventListener("dispose",f),h.texture):null}}}return d}function a(d,m){return m===Ua?d.mapping=As:m===Fa&&(d.mapping=ar),d}function l(d){let m=0,p=6;for(let y=0;y<p;y++)d[y]!==void 0&&m++;return m===p}function c(d){let m=d.target;m.removeEventListener("dispose",c);let p=e.get(m);p!==void 0&&(e.delete(m),p.dispose())}function f(d){let m=d.target;m.removeEventListener("dispose",f);let p=t.get(m);p!==void 0&&(t.delete(m),p.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function s2(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Tr("WebGLRenderer: "+n+" extension not supported."),s}}}function r2(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let h in p.attributes)e.remove(p.attributes[h]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let y=r.get(p);y&&(e.remove(y),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,y){return s[y.id]!==void 0||(y.addEventListener("dispose",a),s[y.id]=new WeakRef(y),o.register(y,y.id,y),t.memory.geometries++),y}function f(p){let y=p.attributes;for(let h in y)e.update(y[h],i.ARRAY_BUFFER)}function u(p){let y=p.index,h=p.attributes.position,g=0;if(h===void 0)return;let S=y!==null?y.array.length:h.array.length/3-1,b=h.count>=65535?gs:ms,v=new b(Math.ceil(S/3)*6,1),x=v.array;if(y!==null){let _=y.array;g=y.version;for(let E=0,I=0;E<S;E+=3){let R=_[E+0],D=_[E+1],O=_[E+2];x[I++]=R,x[I++]=D,x[I++]=D,x[I++]=O,x[I++]=O,x[I++]=R}}else{g=h.version;for(let _=0,E=0;_<S;_+=3){let I=_+0,R=_+1,D=_+2;x[E++]=I,x[E++]=R,x[E++]=R,x[E++]=D,x[E++]=D,x[E++]=I}}v.version=g;let M=r.get(p);M&&e.remove(M),r.set(p,v)}function d(p){let y=r.get(p);if(y){let h=p.index;h!==null&&y.version<h.version&&u(p)}else u(p);return r.get(p)}function m(){for(let p in s){let y=s[p].deref();y!==void 0&&l(y)}}return{get:c,update:f,getWireframeAttribute:d,dispose:m}}function o2(i,e,t){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*o),t.update(d,n,1)}function c(u,d,m){m!==0&&(i.drawElementsInstanced(n,d,r,u*o,m),t.update(d,n,m))}function f(u,d,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,m);let y=0;for(let h=0;h<m;h++)y+=d[h];t.update(y,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=f}function a2(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:We("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function l2(i,e,t){let n=new WeakMap,s=new At;function r(o,a,l){let c=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=f!==void 0?f.length:0,d=n.get(a);if(d===void 0||d.count!==u){let I=function(){_.dispose(),n.delete(a),a.removeEventListener("dispose",I)};d!==void 0&&d.texture.dispose();let m=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,h=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],b=0;m===!0&&(b=1),p===!0&&(b=2),y===!0&&(b=3);let v=a.attributes.position.count*b,x=1;v>e.maxTextureSize&&(x=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let M=new Float32Array(v*x*4*u),_=new Dr(M,v,x,u);_.type=Qn,_.needsUpdate=!0;let E=b*4;for(let R=0;R<u;R++){let D=h[R],O=g[R],G=S[R],L=v*x*4*R;for(let z=0;z<D.count;z++){let A=z*E;m===!0&&(s.fromBufferAttribute(D,z),M[L+A+0]=s.x,M[L+A+1]=s.y,M[L+A+2]=s.z,M[L+A+3]=0),p===!0&&(s.fromBufferAttribute(O,z),M[L+A+4]=s.x,M[L+A+5]=s.y,M[L+A+6]=s.z,M[L+A+7]=0),y===!0&&(s.fromBufferAttribute(G,z),M[L+A+8]=s.x,M[L+A+9]=s.y,M[L+A+10]=s.z,M[L+A+11]=G.itemSize===4?s.w:1)}}d={count:u,texture:_,size:new Fe(v,x)},n.set(a,d),a.addEventListener("dispose",I)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let m=0;for(let y=0;y<c.length;y++)m+=c[y];let p=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function c2(i,e,t,n,s){let r=new WeakMap;function o(c){let f=s.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==f&&(e.update(d),r.set(d,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==f&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,f))),c.isSkinnedMesh){let m=c.skeleton;r.get(m)!==f&&(m.update(),r.set(m,f))}return d}function a(){r=new WeakMap}function l(c){let f=c.target;f.removeEventListener("dispose",l),n.releaseStatesOfObject(f),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:o,dispose:a}}var h2={[Rc]:"LINEAR_TONE_MAPPING",[Cc]:"REINHARD_TONE_MAPPING",[Pc]:"CINEON_TONE_MAPPING",[Kr]:"ACES_FILMIC_TONE_MAPPING",[Lc]:"AGX_TONE_MAPPING",[Dc]:"NEUTRAL_TONE_MAPPING",[Ic]:"CUSTOM_TONE_MAPPING"};function u2(i,e,t,n,s,r){let o=new Pn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,f=new Rt;f.setAttribute("position",new Xe([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new Xe([0,2,0,0,2,0],2));let u=new ya({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Oe(f,u),m=new $r(-1,1,1,-1,0,1),p=null,y=null,h=!1,g,S=null,b=[],v=!1;this.setSize=function(x,M){o.setSize(x,M),a!==null&&a.setSize(x,M),l!==null&&l.setSize(x,M);for(let _=0;_<b.length;_++){let E=b[_];E.setSize&&E.setSize(x,M)}},this.setEffects=function(x){b=x,v=b.length>0&&b[0].isRenderPass===!0;let M=o.width,_=o.height;b.length>0&&a===null&&(a=new Pn(M,_,{type:ei,depthBuffer:!1,stencilBuffer:!1}),l=new Pn(M,_,{type:ei,depthBuffer:!1,stencilBuffer:!1}));let E=s===!0&&b.some(I=>I.needsDepthTexture===!0);E!==(o.depthTexture!==null)&&(E===!0&&c===null&&(c=new Ai(M,_),r===!0&&(c.format=Pi,c.type=Rs)),o.dispose(),o.depthTexture=E?c:null,o.resolveDepthBuffer=E,o.storeMultisampledDepthBuffer=E);for(let I=0;I<b.length;I++){let R=b[I];R.setSize&&R.setSize(M,_),E&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(x,M){if(h||x.toneMapping===hi&&b.length===0)return!1;if(S=M,M!==null){let _=M.width,E=M.height;(o.width!==_||o.height!==E)&&this.setSize(_,E)}return v===!1&&x.setRenderTarget(o),g=x.toneMapping,x.toneMapping=hi,!0},this.hasRenderPass=function(){return v},this.end=function(x,M){x.toneMapping=g,h=!0;let _=o,E=a;for(let I=0;I<b.length;I++){let R=b[I];R.enabled!==!1&&(R.render(x,E,_,M),R.needsSwap!==!1&&(_=E,E=E===a?l:a))}if(p!==x.outputColorSpace||y!==x.toneMapping){p=x.outputColorSpace,y=x.toneMapping,u.defines={},ht.getTransfer(p)===pt&&(u.defines.SRGB_TRANSFER="");let I=h2[y];I&&(u.defines[I]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=_.texture,x.setRenderTarget(S),x.render(d,m),S=null,h=!1},this.isCompositing=function(){return h},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),f.dispose(),u.dispose()}}var Hd=new vn,Gd=new Ai(1,1),Vd=new Fr(1),Wd=new Dr,Xd=new aa,qd=new Ur,vd=[],bd=[],Md=new Float32Array(16),Sd=new Float32Array(9),Ed=new Float32Array(4);function dr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=vd[s];if(r===void 0&&(r=new Float32Array(s),vd[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Xt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function qt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Tl(i,e){let t=bd[e];t===void 0&&(t=new Int32Array(e),bd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function d2(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function f2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2fv(this.addr,e),qt(t,e)}}function p2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Xt(t,e))return;i.uniform3fv(this.addr,e),qt(t,e)}}function m2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4fv(this.addr,e),qt(t,e)}}function g2(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),qt(t,e)}else{if(Xt(t,n))return;Ed.set(n),i.uniformMatrix2fv(this.addr,!1,Ed),qt(t,n)}}function x2(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),qt(t,e)}else{if(Xt(t,n))return;Sd.set(n),i.uniformMatrix3fv(this.addr,!1,Sd),qt(t,n)}}function _2(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),qt(t,e)}else{if(Xt(t,n))return;Md.set(n),i.uniformMatrix4fv(this.addr,!1,Md),qt(t,n)}}function y2(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function v2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2iv(this.addr,e),qt(t,e)}}function b2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;i.uniform3iv(this.addr,e),qt(t,e)}}function M2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4iv(this.addr,e),qt(t,e)}}function S2(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function E2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2uiv(this.addr,e),qt(t,e)}}function T2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;i.uniform3uiv(this.addr,e),qt(t,e)}}function w2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4uiv(this.addr,e),qt(t,e)}}function wl(i){return i.version===0&&(i.compareFunction=Wc,i.needsUpdate=!0),i}function A2(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=wl(Gd):r=Hd,t.setTexture2D(e||r,s)}function R2(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Xd,s)}function C2(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=wl(Vd):r=qd,t.setTextureCube(e||r,s)}function P2(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Wd,s)}function I2(i){switch(i){case 5126:return d2;case 35664:return f2;case 35665:return p2;case 35666:return m2;case 35674:return g2;case 35675:return x2;case 35676:return _2;case 5124:case 35670:return y2;case 35667:case 35671:return v2;case 35668:case 35672:return b2;case 35669:case 35673:return M2;case 5125:return S2;case 36294:return E2;case 36295:return T2;case 36296:return w2;case 35678:case 36198:case 36298:case 36306:case 35682:return A2;case 35679:case 36299:case 36307:return R2;case 35680:case 36300:case 36308:case 36293:return C2;case 36289:case 36303:case 36311:case 36292:return P2}}function L2(i,e){i.uniform1fv(this.addr,e)}function D2(i,e){let t=dr(e,this.size,2);i.uniform2fv(this.addr,t)}function N2(i,e){let t=dr(e,this.size,3);i.uniform3fv(this.addr,t)}function U2(i,e){let t=dr(e,this.size,4);i.uniform4fv(this.addr,t)}function F2(i,e){let t=dr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function O2(i,e){let t=dr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function B2(i,e){let t=dr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function z2(i,e){i.uniform1iv(this.addr,e)}function k2(i,e){i.uniform2iv(this.addr,e)}function H2(i,e){i.uniform3iv(this.addr,e)}function G2(i,e){i.uniform4iv(this.addr,e)}function V2(i,e){i.uniform1uiv(this.addr,e)}function W2(i,e){i.uniform2uiv(this.addr,e)}function X2(i,e){i.uniform3uiv(this.addr,e)}function q2(i,e){i.uniform4uiv(this.addr,e)}function Y2(i,e,t){let n=this.cache,s=e.length,r=Tl(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=wl(Gd):o=Hd;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function $2(i,e,t){let n=this.cache,s=e.length,r=Tl(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Xd,r[o])}function J2(i,e,t){let n=this.cache,s=e.length,r=Tl(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=wl(Vd):o=qd;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function Z2(i,e,t){let n=this.cache,s=e.length,r=Tl(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Wd,r[o])}function K2(i){switch(i){case 5126:return L2;case 35664:return D2;case 35665:return N2;case 35666:return U2;case 35674:return F2;case 35675:return O2;case 35676:return B2;case 5124:case 35670:return z2;case 35667:case 35671:return k2;case 35668:case 35672:return H2;case 35669:case 35673:return G2;case 5125:return V2;case 36294:return W2;case 36295:return X2;case 36296:return q2;case 35678:case 36198:case 36298:case 36306:case 35682:return Y2;case 35679:case 36299:case 36307:return $2;case 35680:case 36300:case 36308:case 36293:return J2;case 36289:case 36303:case 36311:case 36292:return Z2}}var lh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=I2(t.type)}},ch=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=K2(t.type)}},hh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},oh=/(\w+)(\])?(\[|\.)?/g;function Td(i,e){i.seq.push(e),i.map[e.id]=e}function j2(i,e,t){let n=i.name,s=n.length;for(oh.lastIndex=0;;){let r=oh.exec(n),o=oh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Td(t,c===void 0?new lh(a,i,e):new ch(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new hh(a),Td(t,u)),t=u}}}var hr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);j2(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function wd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Q2=37297,eg=0;function tg(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Ad=new $e;function ng(i){ht._getMatrix(Ad,ht.workingColorSpace,i);let e=`mat3( ${Ad.elements.map(t=>t.toFixed(4))} )`;switch(ht.getTransfer(i)){case Ir:return[e,"LinearTransferOETF"];case pt:return[e,"sRGBTransferOETF"];default:return ke("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Rd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+tg(i.getShaderSource(e),a)}else return r}function ig(i,e){let t=ng(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var sg={[Rc]:"Linear",[Cc]:"Reinhard",[Pc]:"Cineon",[Kr]:"ACESFilmic",[Lc]:"AgX",[Dc]:"Neutral",[Ic]:"Custom"};function rg(i,e){let t=sg[e];return t===void 0?(ke("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Sl=new N;function og(){ht.getLuminanceCoefficients(Sl);let i=Sl.x.toFixed(4),e=Sl.y.toFixed(4),t=Sl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ag(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(oo).join(`
`)}function lg(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function cg(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function oo(i){return i!==""}function Cd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Pd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var hg=/^[ \t]*#include +<([\w\d./]+)>/gm;function uh(i){return i.replace(hg,ug)}function ug(i,e){let t=it[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return uh(t)}var dg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Id(i){return i.replace(dg,fg)}function fg(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ld(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var pg={[Es]:"SHADOWMAP_TYPE_PCF",[rr]:"SHADOWMAP_TYPE_VSM"};function mg(i){return pg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var gg={[ar]:"ENVMAP_MODE_REFRACTION"};function xg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":gg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var _g={[Ac]:"ENVMAP_BLENDING_MULTIPLY",[Wu]:"ENVMAP_BLENDING_MIX",[Xu]:"ENVMAP_BLENDING_ADD"};function yg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":_g[i.combine]||"ENVMAP_BLENDING_NONE"}function vg(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=mg(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=xg(t),u=yg(t),d=ag(t),m=lg(r),p=s.createProgram(),y,h,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(oo).join(`
`),y.length>0&&(y+=`
`),h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(oo).join(`
`),h.length>0&&(h+=`
`)):(y=[Ld(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(oo).join(`
`),h=[Ld(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+f:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==hi?"#define TONE_MAPPING":"",t.toneMapping!==hi?it.tonemapping_pars_fragment:"",t.toneMapping!==hi?rg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",it.colorspace_pars_fragment,ig("linearToOutputTexel",t.outputColorSpace),og(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(oo).join(`
`)),o=uh(o),o=Cd(o,t),o=Pd(o,t),a=uh(a),a=Cd(a,t),a=Pd(a,t),o=Id(o),a=Id(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,y=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,h=["#define varying in",t.glslVersion===Xc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Xc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);let S=g+y+o,b=g+h+a,v=wd(s,s.VERTEX_SHADER,S),x=wd(s,s.FRAGMENT_SHADER,b);s.attachShader(p,v),s.attachShader(p,x),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function M(R){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(p)||"",O=s.getShaderInfoLog(v)||"",G=s.getShaderInfoLog(x)||"",L=D.trim(),z=O.trim(),A=G.trim(),P=!0,k=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(P=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,v,x);else{let U=Rd(s,v,"vertex"),V=Rd(s,x,"fragment");We("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+L+`
`+U+`
`+V)}else L!==""?ke("WebGLProgram: Program Info Log:",L):(z===""||A==="")&&(k=!1);k&&(R.diagnostics={runnable:P,programLog:L,vertexShader:{log:z,prefix:y},fragmentShader:{log:A,prefix:h}})}s.deleteShader(v),s.deleteShader(x),_=new hr(s,p),E=cg(s,p)}let _;this.getUniforms=function(){return _===void 0&&M(this),_};let E;this.getAttributes=function(){return E===void 0&&M(this),E};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(p,Q2)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=eg++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=v,this.fragmentShader=x,this}var bg=0,dh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new fh(e),t.set(e,n)),n}},fh=class{constructor(e){this.id=bg++,this.code=e,this.usedTimes=0}};function Mg(i){return i===Ki||i===io||i===so}function Sg(i,e,t,n,s,r){let o=new Qs,a=new dh,l=new Set,c=[],f=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,E,I,R,D,O){let G=R.fog,L=D.geometry,z=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?R.environment:null,A=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,P=e.get(_.envMap||z,A),k=d[_.type],U=n.precision;_.precision!==null&&(U=n.getMaxPrecision(_.precision),U!==_.precision&&ke("WebGLProgram.getParameters:",_.precision,"not supported, using",U,"instead."));let V=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,$=V!==void 0?V.length:0,ce=0;L.morphAttributes.position!==void 0&&(ce=1),L.morphAttributes.normal!==void 0&&(ce=2),L.morphAttributes.color!==void 0&&(ce=3);let Te,Z,he,ie;if(k){let Se=di[k];Te=Se.vertexShader,Z=Se.fragmentShader}else{Te=_.vertexShader,Z=_.fragmentShader;let Se=a.getVertexShaderStage(_),xt=a.getFragmentShaderStage(_);a.update(_,Se,xt),he=Se.id,ie=xt.id}let be=i.getRenderTarget(),ae=i.state.buffers.depth.getReversed(),Le=D.isInstancedMesh===!0,Ke=D.isBatchedMesh===!0,Re=!!_.map,je=!!_.matcap,rt=!!P,Ye=rt&&P.isPMREMTexture===!0,Pt=!!_.aoMap,_t=!!_.lightMap,Ut=!!_.bumpMap&&_.wireframe===!1,vt=!!_.normalMap,kt=!!_.displacementMap,$t=!!_.emissiveMap,Fn=!!_.metalnessMap,On=!!_.roughnessMap,Bn=_.anisotropy>0,H=_.clearcoat>0,zn=_.diffuseRoughness>0,Tt=_.dispersion>0,wt=_.retroreflectivity>0,Me=_.iridescence>0,Wt=_.sheen>0,Ge=_.transmission>0,Je=Bn&&!!_.anisotropyMap,C=H&&!!_.clearcoatMap,T=H&&!!_.clearcoatNormalMap,X=H&&!!_.clearcoatRoughnessMap,le=zn&&!!_.diffuseRoughnessMap,se=Me&&!!_.iridescenceMap,pe=Me&&!!_.iridescenceThicknessMap,ye=Wt&&!!_.sheenColorMap,Q=Wt&&!!_.sheenRoughnessMap,ee=!!_.specularMap,ge=!!_.specularColorMap,F=!!_.specularIntensityMap,ne=Ge&&!!_.transmissionMap,j=Ge&&!!_.thicknessMap,xe=!!_.gradientMap,fe=!!_.alphaMap,me=_.alphaTest>0,Be=!!_.alphaHash,nt=!!_.extensions,ue=hi;_.toneMapped&&(be===null||be.isXRRenderTarget===!0)&&(ue=i.toneMapping);let ze=Ye?P.isCompressedCubeTexture?P.image[0].mipmaps:P.mipmaps:null,et={shaderID:k,shaderType:_.type,shaderName:_.name,vertexShader:Te,fragmentShader:Z,defines:_.defines,customVertexShaderID:he,customFragmentShaderID:ie,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:U,batching:Ke,batchingColor:Ke&&D._colorsTexture!==null,instancing:Le,instancingColor:Le&&D.instanceColor!==null,instancingMorph:Le&&D.morphTexture!==null,outputColorSpace:be===null?i.outputColorSpace:be.isXRRenderTarget===!0?be.texture.colorSpace:ht.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Re,matcap:je,envMap:rt,envMapMode:rt&&P.mapping,envMapPMREM:Ye,envMapMaxLod:Ye?ze.length-1:null,envMapSize:Ye?ze[0].width:null,aoMap:Pt,lightMap:_t,bumpMap:Ut,normalMap:vt,displacementMap:kt,emissiveMap:$t,normalMapObjectSpace:vt&&_.normalMapType===$u,normalMapTangentSpace:vt&&_.normalMapType===vl,packedNormalMap:vt&&_.normalMapType===vl&&Mg(_.normalMap.format),metalnessMap:Fn,roughnessMap:On,anisotropy:Bn,anisotropyMap:Je,clearcoat:H,clearcoatMap:C,clearcoatNormalMap:T,clearcoatRoughnessMap:X,diffuseRoughness:zn,diffuseRoughnessMap:le,dispersion:Tt,retroreflection:wt,iridescence:Me,iridescenceMap:se,iridescenceThicknessMap:pe,sheen:Wt,sheenColorMap:ye,sheenRoughnessMap:Q,specularMap:ee,specularColorMap:ge,specularIntensityMap:F,transmission:Ge,transmissionMap:ne,thicknessMap:j,gradientMap:xe,opaque:_.transparent===!1&&_.blending===or&&_.alphaToCoverage===!1,alphaMap:fe,alphaTest:me,alphaHash:Be,combine:_.combine,mapUv:Re&&m(_.map.channel),aoMapUv:Pt&&m(_.aoMap.channel),lightMapUv:_t&&m(_.lightMap.channel),bumpMapUv:Ut&&m(_.bumpMap.channel),normalMapUv:vt&&m(_.normalMap.channel),displacementMapUv:kt&&m(_.displacementMap.channel),emissiveMapUv:$t&&m(_.emissiveMap.channel),metalnessMapUv:Fn&&m(_.metalnessMap.channel),roughnessMapUv:On&&m(_.roughnessMap.channel),anisotropyMapUv:Je&&m(_.anisotropyMap.channel),clearcoatMapUv:C&&m(_.clearcoatMap.channel),clearcoatNormalMapUv:T&&m(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&m(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:le&&m(_.diffuseRoughnessMap.channel),iridescenceMapUv:se&&m(_.iridescenceMap.channel),iridescenceThicknessMapUv:pe&&m(_.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&m(_.sheenColorMap.channel),sheenRoughnessMapUv:Q&&m(_.sheenRoughnessMap.channel),specularMapUv:ee&&m(_.specularMap.channel),specularColorMapUv:ge&&m(_.specularColorMap.channel),specularIntensityMapUv:F&&m(_.specularIntensityMap.channel),transmissionMapUv:ne&&m(_.transmissionMap.channel),thicknessMapUv:j&&m(_.thicknessMap.channel),alphaMapUv:fe&&m(_.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(vt||Bn),vertexNormals:!!L.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!L.attributes.uv&&(Re||fe),fog:!!G,useFog:_.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||L.attributes.normal===void 0&&vt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ae,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:ce,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:O.filter(Se=>Se.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:ue,decodeVideoTexture:Re&&_.map.isVideoTexture===!0&&ht.getTransfer(_.map.colorSpace)===pt,decodeVideoTextureEmissive:$t&&_.emissiveMap.isVideoTexture===!0&&ht.getTransfer(_.emissiveMap.colorSpace)===pt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Ot,flipSided:_.side===rn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:nt&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(nt&&_.extensions.multiDraw===!0||Ke)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return et.vertexUv1s=l.has(1),et.vertexUv2s=l.has(2),et.vertexUv3s=l.has(3),l.clear(),et}function y(_){let E=[];if(_.shaderID?E.push(_.shaderID):(E.push(_.customVertexShaderID),E.push(_.customFragmentShaderID)),_.defines!==void 0)for(let I in _.defines)E.push(I),E.push(_.defines[I]);return _.isRawShaderMaterial===!1&&(h(E,_),g(E,_),E.push(i.outputColorSpace)),E.push(_.customProgramCacheKey),E.join()}function h(_,E){_.push(E.precision),_.push(E.outputColorSpace),_.push(E.envMapMode),_.push(E.envMapPMREM),_.push(E.envMapMaxLod),_.push(E.envMapSize),_.push(E.mapUv),_.push(E.alphaMapUv),_.push(E.lightMapUv),_.push(E.aoMapUv),_.push(E.bumpMapUv),_.push(E.normalMapUv),_.push(E.displacementMapUv),_.push(E.emissiveMapUv),_.push(E.metalnessMapUv),_.push(E.roughnessMapUv),_.push(E.anisotropyMapUv),_.push(E.clearcoatMapUv),_.push(E.clearcoatNormalMapUv),_.push(E.clearcoatRoughnessMapUv),_.push(E.diffuseRoughnessMapUv),_.push(E.iridescenceMapUv),_.push(E.iridescenceThicknessMapUv),_.push(E.sheenColorMapUv),_.push(E.sheenRoughnessMapUv),_.push(E.specularMapUv),_.push(E.specularColorMapUv),_.push(E.specularIntensityMapUv),_.push(E.transmissionMapUv),_.push(E.thicknessMapUv),_.push(E.combine),_.push(E.fogExp2),_.push(E.sizeAttenuation),_.push(E.morphTargetsCount),_.push(E.numSunLights),_.push(E.numDirLights),_.push(E.numPointLights),_.push(E.numSpotLights),_.push(E.numSpotLightMaps),_.push(E.numHemiLights),_.push(E.numRectAreaLights),_.push(E.numSunLightShadows),_.push(E.numDirLightShadows),_.push(E.numPointLightShadows),_.push(E.numSpotLightShadows),_.push(E.numSpotLightShadowsWithMaps),_.push(E.numLightProbes),_.push(E.numLightProbeGrids),_.push(E.shadowMapType),_.push(E.toneMapping),_.push(E.numClippingPlanes),_.push(E.numClipIntersection),_.push(E.depthPacking)}function g(_,E){o.disableAll(),E.instancing&&o.enable(0),E.instancingColor&&o.enable(1),E.instancingMorph&&o.enable(2),E.matcap&&o.enable(3),E.envMap&&o.enable(4),E.normalMapObjectSpace&&o.enable(5),E.normalMapTangentSpace&&o.enable(6),E.clearcoat&&o.enable(7),E.iridescence&&o.enable(8),E.alphaTest&&o.enable(9),E.vertexColors&&o.enable(10),E.vertexAlphas&&o.enable(11),E.vertexUv1s&&o.enable(12),E.vertexUv2s&&o.enable(13),E.vertexUv3s&&o.enable(14),E.vertexTangents&&o.enable(15),E.anisotropy&&o.enable(16),E.alphaHash&&o.enable(17),E.batching&&o.enable(18),E.dispersion&&o.enable(19),E.retroreflection&&o.enable(24),E.diffuseRoughness&&o.enable(25),E.batchingColor&&o.enable(20),E.gradientMap&&o.enable(21),E.packedNormalMap&&o.enable(22),E.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reversedDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),E.numLightProbeGrids>0&&o.enable(22),E.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function S(_){let E=d[_.type],I;if(E){let R=di[E];I=fd.clone(R.uniforms)}else I=_.uniforms;return I}function b(_,E){let I=f.get(E);return I!==void 0?++I.usedTimes:(I=new vg(i,E,_,s),c.push(I),f.set(E,I)),I}function v(_){if(--_.usedTimes===0){let E=c.indexOf(_);c[E]=c[c.length-1],c.pop(),f.delete(_.cacheKey),_.destroy()}}function x(_){a.remove(_)}function M(){a.dispose()}return{getParameters:p,getProgramCacheKey:y,getUniforms:S,acquireProgram:b,releaseProgram:v,releaseShaderCache:x,programs:c,dispose:M}}function Eg(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Tg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Dd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Nd(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(d){let m=0;return d.isInstancedMesh&&(m+=2),d.isSkinnedMesh&&(m+=1),m}function a(d,m,p,y,h,g){let S=i[e];return S===void 0?(S={id:d.id,object:d,geometry:m,material:p,materialVariant:o(d),groupOrder:y,renderOrder:d.renderOrder,z:h,group:g},i[e]=S):(S.id=d.id,S.object=d,S.geometry=m,S.material=p,S.materialVariant=o(d),S.groupOrder=y,S.renderOrder=d.renderOrder,S.z=h,S.group=g),e++,S}function l(d,m,p,y,h,g,S){S.reversedDepth===!0&&(h=-h);let b=a(d,m,p,y,h,g);p.transmission>0?n.push(b):p.transparent===!0?s.push(b):t.push(b)}function c(d,m,p,y,h,g){let S=a(d,m,p,y,h,g);p.transmission>0?n.unshift(S):p.transparent===!0?s.unshift(S):t.unshift(S)}function f(d,m){t.length>1&&t.sort(d||Tg),n.length>1&&n.sort(m||Dd),s.length>1&&s.sort(m||Dd)}function u(){for(let d=e,m=i.length;d<m;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:f}}function wg(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Nd,i.set(n,[o])):s>=r.length?(o=new Nd,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Ag(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new N,color:new Qe};break;case"SpotLight":t={position:new N,direction:new N,color:new Qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new Qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new Qe,groundColor:new Qe};break;case"RectAreaLight":t={color:new Qe,position:new N,halfWidth:new N,halfHeight:new N};break}return i[e.id]=t,t}}}function Rg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Cg=0;function Pg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Ig(i){let e=new Ag,t=Rg(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new N);let s=new N,r=new mt,o=new mt;function a(c){let f=0,u=0,d=0;for(let O=0;O<9;O++)n.probe[O].set(0,0,0);let m=0,p=0,y=0,h=0,g=0,S=0,b=0,v=0,x=0,M=0,_=0,E=0,I=0,R=0;c.sort(Pg);for(let O=0,G=c.length;O<G;O++){let L=c[O],z=L.color,A=L.intensity,P=L.distance,k=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Ki?k=L.shadow.map.texture:k=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)f+=z.r*A,u+=z.g*A,d+=z.b*A;else if(L.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(L.sh.coefficients[U],A);R++}else if(L.isSunLight){let U=e.get(L);if(U.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let V=L.shadow,$=t.get(L);$.shadowIntensity=V.intensity,$.shadowBias=V.bias,$.shadowNormalBias=V.normalBias,$.shadowRadius=V.radius,$.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),n.sunShadow[p]=$,n.sunShadowMap[p]=k;let ce=V.getViewportCount();for(let Te=0;Te<ce;Te++)n.sunShadowMatrix[y+Te]=V.getMatrix(Te),n.sunShadowCascade[y+Te]=V._cascadeData[Te];y+=ce,p++}n.sun[m]=U,m++}else if(L.isDirectionalLight){let U=e.get(L);if(U.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let V=L.shadow,$=t.get(L);$.shadowIntensity=V.intensity,$.shadowBias=V.bias,$.shadowNormalBias=V.normalBias,$.shadowRadius=V.radius,$.shadowMapSize=V.mapSize,n.directionalShadow[h]=$,n.directionalShadowMap[h]=k,n.directionalShadowMatrix[h]=L.shadow.matrix,x++}n.directional[h]=U,h++}else if(L.isSpotLight){let U=e.get(L);U.position.setFromMatrixPosition(L.matrixWorld),U.color.copy(z).multiplyScalar(A),U.distance=P,U.coneCos=Math.cos(L.angle),U.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),U.decay=L.decay,n.spot[S]=U;let V=L.shadow;if(L.map&&(n.spotLightMap[E]=L.map,E++,V.updateMatrices(L),L.castShadow&&I++),n.spotLightMatrix[S]=V.matrix,L.castShadow){let $=t.get(L);$.shadowIntensity=V.intensity,$.shadowBias=V.bias,$.shadowNormalBias=V.normalBias,$.shadowRadius=V.radius,$.shadowMapSize=V.mapSize,n.spotShadow[S]=$,n.spotShadowMap[S]=k,_++}S++}else if(L.isRectAreaLight){let U=e.get(L);U.color.copy(z).multiplyScalar(A),U.halfWidth.set(L.width*.5,0,0),U.halfHeight.set(0,L.height*.5,0),n.rectArea[b]=U,b++}else if(L.isPointLight){let U=e.get(L);if(U.color.copy(L.color).multiplyScalar(L.intensity),U.distance=L.distance,U.decay=L.decay,L.castShadow){let V=L.shadow,$=t.get(L);$.shadowIntensity=V.intensity,$.shadowBias=V.bias,$.shadowNormalBias=V.normalBias,$.shadowRadius=V.radius,$.shadowMapSize=V.mapSize,$.shadowCameraNear=V.camera.near,$.shadowCameraFar=V.camera.far,n.pointShadow[g]=$,n.pointShadowMap[g]=k,n.pointShadowMatrix[g]=L.shadow.matrix,M++}n.point[g]=U,g++}else if(L.isHemisphereLight){let U=e.get(L);U.skyColor.copy(L.color).multiplyScalar(A),U.groundColor.copy(L.groundColor).multiplyScalar(A),n.hemi[v]=U,v++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ee.LTC_FLOAT_1,n.rectAreaLTC2=Ee.LTC_FLOAT_2):(n.rectAreaLTC1=Ee.LTC_HALF_1,n.rectAreaLTC2=Ee.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=u,n.ambient[2]=d;let D=n.hash;(D.sunLength!==m||D.directionalLength!==h||D.pointLength!==g||D.spotLength!==S||D.rectAreaLength!==b||D.hemiLength!==v||D.numSunShadows!==p||D.numDirectionalShadows!==x||D.numPointShadows!==M||D.numSpotShadows!==_||D.numSpotMaps!==E||D.numLightProbes!==R)&&(n.sun.length=m,n.directional.length=h,n.spot.length=S,n.rectArea.length=b,n.point.length=g,n.hemi.length=v,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.directionalShadowMatrix.length=x,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+E-I,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=I,n.numLightProbes=R,D.sunLength=m,D.directionalLength=h,D.pointLength=g,D.spotLength=S,D.rectAreaLength=b,D.hemiLength=v,D.numSunShadows=p,D.numDirectionalShadows=x,D.numPointShadows=M,D.numSpotShadows=_,D.numSpotMaps=E,D.numLightProbes=R,n.version=Cg++)}function l(c,f){let u=0,d=0,m=0,p=0,y=0,h=0,g=f.matrixWorldInverse;for(let S=0,b=c.length;S<b;S++){let v=c[S];if(v.isSunLight){let x=n.sun[u];x.direction.setFromMatrixPosition(v.matrixWorld),x.direction.transformDirection(g),u++}else if(v.isDirectionalLight){let x=n.directional[d];x.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),d++}else if(v.isSpotLight){let x=n.spot[p];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(g),x.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),p++}else if(v.isRectAreaLight){let x=n.rectArea[y];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(g),o.identity(),r.copy(v.matrixWorld),r.premultiply(g),o.extractRotation(r),x.halfWidth.set(v.width*.5,0,0),x.halfHeight.set(0,v.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),y++}else if(v.isPointLight){let x=n.point[m];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(g),m++}else if(v.isHemisphereLight){let x=n.hemi[h];x.direction.setFromMatrixPosition(v.matrixWorld),x.direction.transformDirection(g),h++}}}return{setup:a,setupView:l,state:n}}function Ud(i){let e=new Ig(i),t=[],n=[],s=[];function r(u){f.camera=u,t.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):t.push(u)}function a(u){n.push(u)}function l(){e.setup(t),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(t,u)}let f={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Lg(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Ud(i),e.set(s,[a])):r>=o.length?(a=new Ud(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Dg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ng=`uniform sampler2D shadow_pass;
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
}`,Ug=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],Fg=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],Fd=new mt,ro=new N,ah=new N;function Og(i,e,t){let n=new Wi,s=new Fe,r=new Fe,o=new At,a=new va,l=new ba,c={},f=t.maxTextureSize,u={[bn]:rn,[rn]:bn,[Ot]:Ot},d=new dn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Fe},radius:{value:4}},vertexShader:Dg,fragmentShader:Ng}),m=d.clone();m.defines.HORIZONTAL_PASS=1;let p=new Rt;p.setAttribute("position",new _n(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Oe(p,d),h=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Es;let g=this.type;this.render=function(M,_,E){if(h.enabled===!1||h.autoUpdate===!1&&h.needsUpdate===!1||M.length===0)return;this.type===Tu&&(ke("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Es);let I=i.getRenderTarget(),R=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),O=i.state;O.setBlending(Ts),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let G=g!==this.type;G&&_.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(z=>z.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,z=M.length;L<z;L++){let A=M[L],P=A.shadow;if(P===void 0){ke("WebGLShadowMap:",A,"has no shadow.");continue}if(P.autoUpdate===!1&&P.needsUpdate===!1)continue;s.copy(P.mapSize);let k=P.getFrameExtents();s.multiply(k),r.copy(P.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/k.x),s.x=r.x*k.x,P.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/k.y),s.y=r.y*k.y,P.mapSize.y=r.y));let U=i.state.buffers.depth.getReversed();if(P.camera._reversedDepth=U,P.map===null||G===!0){if(P.map!==null&&(P.map.depthTexture!==null&&(P.map.depthTexture.dispose(),P.map.depthTexture=null),P.map.dispose()),this.type===rr){if(A.isPointLight){ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}P.map=new Pn(s.x,s.y,{format:Ki,type:ei,minFilter:Qt,magFilter:Qt,generateMipmaps:!1}),P.map.texture.name=A.name+".shadowMap",P.map.depthTexture=new Ai(s.x,s.y,Qn),P.map.depthTexture.name=A.name+".shadowMapDepth",P.map.depthTexture.format=Ei,P.map.depthTexture.compareFunction=null,P.map.depthTexture.minFilter=jt,P.map.depthTexture.magFilter=jt}else A.isPointLight?(P.map=new ao(s.x),P.map.depthTexture=new Fr(s.x,jn)):(P.map=new Pn(s.x,s.y),P.map.depthTexture=new Ai(s.x,s.y,jn)),P.map.depthTexture.name=A.name+".shadowMap",P.map.depthTexture.format=Ei,this.type===Es?(P.map.depthTexture.compareFunction=U?Vc:Gc,P.map.depthTexture.minFilter=Qt,P.map.depthTexture.magFilter=Qt):(P.map.depthTexture.compareFunction=null,P.map.depthTexture.minFilter=jt,P.map.depthTexture.magFilter=jt);P.camera.updateProjectionMatrix()}P.map.isWebGLCubeRenderTarget!==!0&&(P.map.width!==s.x||P.map.height!==s.y)&&P.map.setSize(s.x,s.y);let V=P.map.isWebGLCubeRenderTarget?6:P.getViewportCount();A.isPointLight!==!0&&P.updateMatrices(A,E);let $=(P.camera.layers.mask&4294967294)!==0?P.camera.layers:E.layers;for(let ce=0;ce<V;ce++){let Te=P.getCamera(ce);if(A.isPointLight){let Z=P.camera,he=P.matrix,ie=A.distance||Z.far;ie!==Z.far&&(Z.far=ie,Z.updateProjectionMatrix()),ro.setFromMatrixPosition(A.matrixWorld),Z.position.copy(ro),ah.copy(Z.position),ah.add(Ug[ce]),Z.up.copy(Fg[ce]),Z.lookAt(ah),Z.updateMatrixWorld(),he.makeTranslation(-ro.x,-ro.y,-ro.z),Fd.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),P._frustum.setFromProjectionMatrix(Fd,Z.coordinateSystem,Z.reversedDepth)}if(P.map.isWebGLCubeRenderTarget)i.setRenderTarget(P.map,ce),i.clear();else{ce===0&&(i.setRenderTarget(P.map),i.clear());let Z=P.getViewport(ce);o.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),O.viewport(o)}n=P.getFrustum(ce),v(_,E,Te,A,$,this.type)}P.isPointLightShadow!==!0&&this.type===rr&&S(P,E),P.needsUpdate=!1}g=this.type,h.needsUpdate=!1,i.setRenderTarget(I,R,D)};function S(M,_){let E=e.update(y);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,m.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),M.mapPass===null?M.mapPass=new Pn(s.x,s.y,{format:Ki,type:ei}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),d.uniforms.shadow_pass.value=M.map.depthTexture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(_,null,E,d,y,null),m.uniforms.shadow_pass.value=M.mapPass.texture,m.uniforms.resolution.value.set(M.map.width,M.map.height),m.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(_,null,E,m,y,null)}function b(M,_,E,I){let R=null,D=E.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(D!==void 0)R=D;else if(R=E.isPointLight===!0?l:a,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let O=R.uuid,G=_.uuid,L=c[O];L===void 0&&(L={},c[O]=L);let z=L[G];z===void 0&&(z=R.clone(),L[G]=z,_.addEventListener("dispose",x)),R=z}if(R.visible=_.visible,R.wireframe=_.wireframe,I===rr?R.side=_.shadowSide!==null?_.shadowSide:_.side:R.side=_.shadowSide!==null?_.shadowSide:u[_.side],R.alphaMap=_.alphaMap,R.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,R.map=_.map,R.clipShadows=_.clipShadows,R.clippingPlanes=_.clippingPlanes,R.clipIntersection=_.clipIntersection,R.displacementMap=_.displacementMap,R.displacementScale=_.displacementScale,R.displacementBias=_.displacementBias,R.wireframeLinewidth=_.wireframeLinewidth,R.linewidth=_.linewidth,E.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let O=i.properties.get(R);O.light=E}return R}function v(M,_,E,I,R,D){if(M.visible===!1)return;if(M.layers.test(R)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&D===rr)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,M.matrixWorld);let L=e.update(M),z=M.material;if(Array.isArray(z)){let A=L.groups;for(let P=0,k=A.length;P<k;P++){let U=A[P],V=z[U.materialIndex];if(V&&V.visible){let $=b(M,V,I,D);M.onBeforeShadow(i,M,_,E,L,$,U),i.renderBufferDirect(E,null,L,$,M,U),M.onAfterShadow(i,M,_,E,L,$,U)}}}else if(z.visible){let A=b(M,z,I,D);M.onBeforeShadow(i,M,_,E,L,A,null),i.renderBufferDirect(E,null,L,A,M,null),M.onAfterShadow(i,M,_,E,L,A,null)}}let G=M.children;for(let L=0,z=G.length;L<z;L++)v(G[L],_,E,I,R,D)}function x(M){M.target.removeEventListener("dispose",x);for(let E in c){let I=c[E],R=M.target.uuid;R in I&&(I[R].dispose(),delete I[R])}}}function Bg(i,e){function t(){let F=!1,ne=new At,j=null,xe=new At(0,0,0,0);return{setMask:function(fe){j!==fe&&!F&&(i.colorMask(fe,fe,fe,fe),j=fe)},setLocked:function(fe){F=fe},setClear:function(fe,me,Be,nt,ue){ue===!0&&(fe*=nt,me*=nt,Be*=nt),ne.set(fe,me,Be,nt),xe.equals(ne)===!1&&(i.clearColor(fe,me,Be,nt),xe.copy(ne))},reset:function(){F=!1,j=null,xe.set(-1,0,0,0)}}}function n(){let F=!1,ne=!1,j=null,xe=null,fe=null;return{setReversed:function(me){if(ne!==me){let Be=e.get("EXT_clip_control");me?Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.ZERO_TO_ONE_EXT):Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.NEGATIVE_ONE_TO_ONE_EXT),ne=me;let nt=fe;fe=null,this.setClear(nt)}},getReversed:function(){return ne},setTest:function(me){me?ae(i.DEPTH_TEST):Le(i.DEPTH_TEST)},setMask:function(me){j!==me&&!F&&(i.depthMask(me),j=me)},setFunc:function(me){if(ne&&(me=rd[me]),xe!==me){switch(me){case Zo:i.depthFunc(i.NEVER);break;case Ko:i.depthFunc(i.ALWAYS);break;case jo:i.depthFunc(i.LESS);break;case $s:i.depthFunc(i.LEQUAL);break;case Qo:i.depthFunc(i.EQUAL);break;case ea:i.depthFunc(i.GEQUAL);break;case ta:i.depthFunc(i.GREATER);break;case na:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}xe=me}},setLocked:function(me){F=me},setClear:function(me){fe!==me&&(fe=me,ne&&(me=1-me),i.clearDepth(me))},reset:function(){F=!1,j=null,xe=null,fe=null,ne=!1}}}function s(){let F=!1,ne=null,j=null,xe=null,fe=null,me=null,Be=null,nt=null,ue=null;return{setTest:function(ze){F||(ze?ae(i.STENCIL_TEST):Le(i.STENCIL_TEST))},setMask:function(ze){ne!==ze&&!F&&(i.stencilMask(ze),ne=ze)},setFunc:function(ze,et,Se){(j!==ze||xe!==et||fe!==Se)&&(i.stencilFunc(ze,et,Se),j=ze,xe=et,fe=Se)},setOp:function(ze,et,Se){(me!==ze||Be!==et||nt!==Se)&&(i.stencilOp(ze,et,Se),me=ze,Be=et,nt=Se)},setLocked:function(ze){F=ze},setClear:function(ze){ue!==ze&&(i.clearStencil(ze),ue=ze)},reset:function(){F=!1,ne=null,j=null,xe=null,fe=null,me=null,Be=null,nt=null,ue=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,f={},u={},d={},m=new WeakMap,p=[],y=null,h=!1,g=null,S=null,b=null,v=null,x=null,M=null,_=null,E=new Qe(0,0,0),I=0,R=!1,D=null,O=null,G=null,L=null,z=null,A=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),P=!1,k=0,U=i.getParameter(i.VERSION);U.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(U)[1]),P=k>=1):U.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),P=k>=2);let V=null,$={},ce=i.getParameter(i.SCISSOR_BOX),Te=i.getParameter(i.VIEWPORT),Z=new At().fromArray(ce),he=new At().fromArray(Te);function ie(F,ne,j,xe){let fe=new Uint8Array(4),me=i.createTexture();i.bindTexture(F,me),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Be=0;Be<j;Be++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(ne,0,i.RGBA,1,1,xe,0,i.RGBA,i.UNSIGNED_BYTE,fe):i.texImage2D(ne+Be,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,fe);return me}let be={};be[i.TEXTURE_2D]=ie(i.TEXTURE_2D,i.TEXTURE_2D,1),be[i.TEXTURE_CUBE_MAP]=ie(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),be[i.TEXTURE_2D_ARRAY]=ie(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),be[i.TEXTURE_3D]=ie(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ae(i.DEPTH_TEST),o.setFunc($s),Ut(!1),vt(Mc),ae(i.CULL_FACE),Pt(Ts);function ae(F){f[F]!==!0&&(i.enable(F),f[F]=!0)}function Le(F){f[F]!==!1&&(i.disable(F),f[F]=!1)}function Ke(F,ne){return d[F]!==ne?(i.bindFramebuffer(F,ne),d[F]=ne,F===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=ne),F===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=ne),!0):!1}function Re(F,ne){let j=p,xe=!1;if(F){j=m.get(ne),j===void 0&&(j=[],m.set(ne,j));let fe=F.textures;if(j.length!==fe.length||j[0]!==i.COLOR_ATTACHMENT0){for(let me=0,Be=fe.length;me<Be;me++)j[me]=i.COLOR_ATTACHMENT0+me;j.length=fe.length,xe=!0}}else j[0]!==i.BACK&&(j[0]=i.BACK,xe=!0);xe&&i.drawBuffers(j)}function je(F){return y!==F?(i.useProgram(F),y=F,!0):!1}let rt={[ws]:i.FUNC_ADD,[Au]:i.FUNC_SUBTRACT,[Ru]:i.FUNC_REVERSE_SUBTRACT};rt[Cu]=i.MIN,rt[Pu]=i.MAX;let Ye={[Iu]:i.ZERO,[Lu]:i.ONE,[Du]:i.SRC_COLOR,[Tc]:i.SRC_ALPHA,[zu]:i.SRC_ALPHA_SATURATE,[Ou]:i.DST_COLOR,[Uu]:i.DST_ALPHA,[Nu]:i.ONE_MINUS_SRC_COLOR,[wc]:i.ONE_MINUS_SRC_ALPHA,[Bu]:i.ONE_MINUS_DST_COLOR,[Fu]:i.ONE_MINUS_DST_ALPHA,[ku]:i.CONSTANT_COLOR,[Hu]:i.ONE_MINUS_CONSTANT_COLOR,[Gu]:i.CONSTANT_ALPHA,[Vu]:i.ONE_MINUS_CONSTANT_ALPHA};function Pt(F,ne,j,xe,fe,me,Be,nt,ue,ze){if(F===Ts){h===!0&&(Le(i.BLEND),h=!1);return}if(h===!1&&(ae(i.BLEND),h=!0),F!==wu){if(F!==g||ze!==R){if((S!==ws||x!==ws)&&(i.blendEquation(i.FUNC_ADD),S=ws,x=ws),ze)switch(F){case or:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Zr:i.blendFunc(i.ONE,i.ONE);break;case Sc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ec:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:We("WebGLState: Invalid blending: ",F);break}else switch(F){case or:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Zr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Sc:We("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ec:We("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:We("WebGLState: Invalid blending: ",F);break}b=null,v=null,M=null,_=null,E.set(0,0,0),I=0,g=F,R=ze}return}fe=fe||ne,me=me||j,Be=Be||xe,(ne!==S||fe!==x)&&(i.blendEquationSeparate(rt[ne],rt[fe]),S=ne,x=fe),(j!==b||xe!==v||me!==M||Be!==_)&&(i.blendFuncSeparate(Ye[j],Ye[xe],Ye[me],Ye[Be]),b=j,v=xe,M=me,_=Be),(nt.equals(E)===!1||ue!==I)&&(i.blendColor(nt.r,nt.g,nt.b,ue),E.copy(nt),I=ue),g=F,R=!1}function _t(F,ne){F.side===Ot?Le(i.CULL_FACE):ae(i.CULL_FACE);let j=F.side===rn;ne&&(j=!j),Ut(j),F.blending===or&&F.transparent===!1?Pt(Ts):Pt(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);let xe=F.stencilWrite;a.setTest(xe),xe&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),$t(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?ae(i.SAMPLE_ALPHA_TO_COVERAGE):Le(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ut(F){D!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),D=F)}function vt(F){F!==Su?(ae(i.CULL_FACE),F!==O&&(F===Mc?i.cullFace(i.BACK):F===Eu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Le(i.CULL_FACE),O=F}function kt(F){F!==G&&(P&&i.lineWidth(F),G=F)}function $t(F,ne,j){F?(ae(i.POLYGON_OFFSET_FILL),(L!==ne||z!==j)&&(L=ne,z=j,o.getReversed()&&(ne=-ne,j=-j),i.polygonOffset(ne,j))):Le(i.POLYGON_OFFSET_FILL)}function Fn(F){F?ae(i.SCISSOR_TEST):Le(i.SCISSOR_TEST)}function On(F){F===void 0&&(F=i.TEXTURE0+A-1),V!==F&&(i.activeTexture(F),V=F)}function Bn(F,ne,j){j===void 0&&(V===null?j=i.TEXTURE0+A-1:j=V);let xe=$[j];xe===void 0&&(xe={type:void 0,texture:void 0},$[j]=xe),(xe.type!==F||xe.texture!==ne)&&(V!==j&&(i.activeTexture(j),V=j),i.bindTexture(F,ne||be[F]),xe.type=F,xe.texture=ne)}function H(){let F=$[V];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function zn(){try{i.compressedTexImage2D(...arguments)}catch(F){We("WebGLState:",F)}}function Tt(){try{i.compressedTexImage3D(...arguments)}catch(F){We("WebGLState:",F)}}function wt(){try{i.texSubImage2D(...arguments)}catch(F){We("WebGLState:",F)}}function Me(){try{i.texSubImage3D(...arguments)}catch(F){We("WebGLState:",F)}}function Wt(){try{i.compressedTexSubImage2D(...arguments)}catch(F){We("WebGLState:",F)}}function Ge(){try{i.compressedTexSubImage3D(...arguments)}catch(F){We("WebGLState:",F)}}function Je(){try{i.texStorage2D(...arguments)}catch(F){We("WebGLState:",F)}}function C(){try{i.texStorage3D(...arguments)}catch(F){We("WebGLState:",F)}}function T(){try{i.texImage2D(...arguments)}catch(F){We("WebGLState:",F)}}function X(){try{i.texImage3D(...arguments)}catch(F){We("WebGLState:",F)}}function le(F){return u[F]!==void 0?u[F]:i.getParameter(F)}function se(F,ne){u[F]!==ne&&(i.pixelStorei(F,ne),u[F]=ne)}function pe(F){Z.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),Z.copy(F))}function ye(F){he.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),he.copy(F))}function Q(F,ne){let j=c.get(ne);j===void 0&&(j=new WeakMap,c.set(ne,j));let xe=j.get(F);xe===void 0&&(xe=i.getUniformBlockIndex(ne,F.name),i.uniformBlockBinding(ne,xe,xe),j.set(F,xe))}function ee(F,ne,j){let fe=c.get(ne).get(F);l[fe]!==j&&(i.bindBufferBase(i.UNIFORM_BUFFER,fe,j),l[fe]=j)}function ge(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),f={},u={},V=null,$={},d={},l={},m=new WeakMap,p=[],y=null,h=!1,g=null,S=null,b=null,v=null,x=null,M=null,_=null,E=new Qe(0,0,0),I=0,R=!1,D=null,O=null,G=null,L=null,z=null,Z.set(0,0,i.canvas.width,i.canvas.height),he.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ae,disable:Le,bindFramebuffer:Ke,drawBuffers:Re,useProgram:je,setBlending:Pt,setMaterial:_t,setFlipSided:Ut,setCullFace:vt,setLineWidth:kt,setPolygonOffset:$t,setScissorTest:Fn,activeTexture:On,bindTexture:Bn,unbindTexture:H,compressedTexImage2D:zn,compressedTexImage3D:Tt,texImage2D:T,texImage3D:X,pixelStorei:se,getParameter:le,updateUBOMapping:Q,uniformBlockBinding:ee,texStorage2D:Je,texStorage3D:C,texSubImage2D:wt,texSubImage3D:Me,compressedTexSubImage2D:Wt,compressedTexSubImage3D:Ge,scissor:pe,viewport:ye,reset:ge}}function zg(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Fe,f=new WeakMap,u=new Set,d,m=new WeakMap,p=new Set,y=new FinalizationRegistry(C=>p.delete(C)),h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,T){return h?new OffscreenCanvas(C,T):Lr("canvas")}function S(C,T,X){let le=1,se=Je(C);if((se.width>X||se.height>X)&&(le=X/Math.max(se.width,se.height)),le<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let pe=Math.floor(le*se.width),ye=Math.floor(le*se.height);d===void 0&&(d=g(pe,ye));let Q=T?g(pe,ye):d;return Q.width=pe,Q.height=ye,Q.getContext("2d").drawImage(C,0,0,pe,ye),ke("WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+pe+"x"+ye+")."),Q}else return"data"in C&&ke("WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),C;return C}function b(C){return C.generateMipmaps}function v(C){i.generateMipmap(C)}function x(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(C,T,X,le,se,pe=!1){if(C!==null){if(i[C]!==void 0)return i[C];ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ye;le&&(ye=e.get("EXT_texture_norm16"),ye||ke("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=T;if(T===i.RED&&(X===i.FLOAT&&(Q=i.R32F),X===i.HALF_FLOAT&&(Q=i.R16F),X===i.UNSIGNED_BYTE&&(Q=i.R8),X===i.UNSIGNED_SHORT&&ye&&(Q=ye.R16_EXT),X===i.SHORT&&ye&&(Q=ye.R16_SNORM_EXT)),T===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(Q=i.R8UI),X===i.UNSIGNED_SHORT&&(Q=i.R16UI),X===i.UNSIGNED_INT&&(Q=i.R32UI),X===i.BYTE&&(Q=i.R8I),X===i.SHORT&&(Q=i.R16I),X===i.INT&&(Q=i.R32I)),T===i.RG&&(X===i.FLOAT&&(Q=i.RG32F),X===i.HALF_FLOAT&&(Q=i.RG16F),X===i.UNSIGNED_BYTE&&(Q=i.RG8),X===i.UNSIGNED_SHORT&&ye&&(Q=ye.RG16_EXT),X===i.SHORT&&ye&&(Q=ye.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(Q=i.RG8UI),X===i.UNSIGNED_SHORT&&(Q=i.RG16UI),X===i.UNSIGNED_INT&&(Q=i.RG32UI),X===i.BYTE&&(Q=i.RG8I),X===i.SHORT&&(Q=i.RG16I),X===i.INT&&(Q=i.RG32I)),T===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),X===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),X===i.UNSIGNED_INT&&(Q=i.RGB32UI),X===i.BYTE&&(Q=i.RGB8I),X===i.SHORT&&(Q=i.RGB16I),X===i.INT&&(Q=i.RGB32I)),T===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),X===i.UNSIGNED_INT&&(Q=i.RGBA32UI),X===i.BYTE&&(Q=i.RGBA8I),X===i.SHORT&&(Q=i.RGBA16I),X===i.INT&&(Q=i.RGBA32I)),T===i.RGB&&(X===i.UNSIGNED_SHORT&&ye&&(Q=ye.RGB16_EXT),X===i.SHORT&&ye&&(Q=ye.RGB16_SNORM_EXT),X===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),X===i.UNSIGNED_INT_10F_11F_11F_REV&&(Q=i.R11F_G11F_B10F)),T===i.RGBA){let ee=pe?Ir:ht.getTransfer(se);X===i.FLOAT&&(Q=i.RGBA32F),X===i.HALF_FLOAT&&(Q=i.RGBA16F),X===i.UNSIGNED_BYTE&&(Q=ee===pt?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT&&ye&&(Q=ye.RGBA16_EXT),X===i.SHORT&&ye&&(Q=ye.RGBA16_SNORM_EXT),X===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function _(C,T){let X;return C?T===null||T===jn||T===Rs?X=i.DEPTH24_STENCIL8:T===Qn?X=i.DEPTH32F_STENCIL8:T===lr&&(X=i.DEPTH24_STENCIL8,ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===jn||T===Rs?X=i.DEPTH_COMPONENT24:T===Qn?X=i.DEPTH_COMPONENT32F:T===lr&&(X=i.DEPTH_COMPONENT16),X}function E(C,T){return b(C)===!0||C.isFramebufferTexture&&C.minFilter!==jt&&C.minFilter!==Qt?Math.log2(Math.max(T.width,T.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?T.mipmaps.length:1}function I(C){let T=new WeakRef(C);n.get(C).__ref=T,p.add(T),y.register(C,T,T)}function R(C){let T=n.get(C).__ref;T!==void 0&&(p.delete(T),y.unregister(T))}function D(C){G(C.target)}function O(C){L(C.target)}function G(C){C.removeEventListener("dispose",D),R(C),A(C),C.isVideoTexture&&f.delete(C),C.isHTMLTexture&&u.delete(C)}function L(C){C.removeEventListener("dispose",O),R(C),k(C)}function z(){for(let C of p){let T=C.deref();T!==void 0&&(T.isRenderTarget===!0?L(T):G(T))}p.clear(),u.clear()}function A(C){let T=n.get(C);if(T.__webglInit===void 0)return;let X=C.source,le=m.get(X);if(le){let se=le[T.__cacheKey];se.usedTimes--,se.usedTimes===0&&P(C),Object.keys(le).length===0&&m.delete(X)}n.remove(C)}function P(C){let T=n.get(C);i.deleteTexture(T.__webglTexture);let X=C.source,le=m.get(X);delete le[T.__cacheKey],o.memory.textures--}function k(C){let T=n.get(C);T.__depthDisposeCallback&&T.__depthDisposeCallback();let X=C.depthTexture;if(X&&X.renderTarget===C&&G(X),C.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(T.__webglFramebuffer[se]))for(let pe=0;pe<T.__webglFramebuffer[se].length;pe++)i.deleteFramebuffer(T.__webglFramebuffer[se][pe]);else i.deleteFramebuffer(T.__webglFramebuffer[se]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[se])}else{if(Array.isArray(T.__webglFramebuffer))for(let se=0;se<T.__webglFramebuffer.length;se++)i.deleteFramebuffer(T.__webglFramebuffer[se]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let se=0;se<T.__webglColorRenderbuffer.length;se++)T.__webglColorRenderbuffer[se]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[se]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let le=C.textures;for(let se=0,pe=le.length;se<pe;se++){let ye=n.get(le[se]);ye.__webglTexture&&(i.deleteTexture(ye.__webglTexture),o.memory.textures--),n.remove(le[se])}n.remove(C)}let U=0;function V(){U=0}function $(){return U}function ce(C){U=C}function Te(){let C=U;return C>=s.maxTextures&&ke("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),U+=1,C}function Z(C){let T=[];return T.push(C.wrapS),T.push(C.wrapT),T.push(C.wrapR||0),T.push(C.magFilter),T.push(C.minFilter),T.push(C.anisotropy),T.push(C.internalFormat),T.push(C.format),T.push(C.type),T.push(C.generateMipmaps),T.push(C.mipmapsAutoUpdate),T.push(C.premultiplyAlpha),T.push(C.flipY),T.push(C.unpackAlignment),T.push(C.colorSpace),T.join()}function he(C,T){let X=n.get(C);if(C.isVideoTexture&&Wt(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&X.__version!==C.version){let le=C.image;if(le===null)ke("WebGLRenderer: Texture marked for update but no image data found.");else if(le.complete===!1)ke("WebGLRenderer: Texture marked for update but image is incomplete");else{_t(X,C,T);return}}else C.isExternalTexture&&(X.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+T)}function ie(C,T){let X=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&X.__version!==C.version){_t(X,C,T);return}else C.isExternalTexture&&(X.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+T)}function be(C,T){let X=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&X.__version!==C.version){_t(X,C,T);return}t.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+T)}function ae(C,T){let X=n.get(C);if(C.version>0&&X.__version!==C.version){Ut(X,C,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+T)}let Le={[ia]:i.REPEAT,[ai]:i.CLAMP_TO_EDGE,[fs]:i.MIRRORED_REPEAT},Ke={[jt]:i.NEAREST,[qu]:i.NEAREST_MIPMAP_NEAREST,[jr]:i.NEAREST_MIPMAP_LINEAR,[Qt]:i.LINEAR,[Oa]:i.LINEAR_MIPMAP_NEAREST,[Ci]:i.LINEAR_MIPMAP_LINEAR},Re={[Zu]:i.NEVER,[Wc]:i.ALWAYS,[Ku]:i.LESS,[Gc]:i.LEQUAL,[ju]:i.EQUAL,[Vc]:i.GEQUAL,[Qu]:i.GREATER,[ed]:i.NOTEQUAL};function je(C,T){if(T.type===Qn&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Qt||T.magFilter===Oa||T.magFilter===jr||T.magFilter===Ci||T.minFilter===Qt||T.minFilter===Oa||T.minFilter===jr||T.minFilter===Ci)&&ke("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,Le[T.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,Le[T.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,Le[T.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,Ke[T.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,Ke[T.minFilter]),T.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,Re[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===jt||T.minFilter!==jr&&T.minFilter!==Ci||T.type===Qn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let X=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function rt(C,T){let X=!1;C.__webglInit===void 0&&(C.__webglInit=!0,T.addEventListener("dispose",D),I(T));let le=T.source,se=m.get(le);se===void 0&&(se={},m.set(le,se));let pe=Z(T);if(pe!==C.__cacheKey){se[pe]===void 0&&(se[pe]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,X=!0),se[pe].usedTimes++;let ye=se[C.__cacheKey];ye!==void 0&&(se[C.__cacheKey].usedTimes--,ye.usedTimes===0&&P(T)),C.__cacheKey=pe,C.__webglTexture=se[pe].texture}return X}function Ye(C,T,X){return Math.floor(Math.floor(C/X)/T)}function Pt(C,T,X,le){let pe=C.updateRanges;if(pe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,X,le,T.data);else{pe.sort((F,ne)=>F.start-ne.start);let ye=0;for(let F=1;F<pe.length;F++){let ne=pe[ye],j=pe[F],xe=ne.start+ne.count,fe=Ye(j.start,T.width,4),me=Ye(ne.start,T.width,4);j.start<=xe+1&&fe===me&&Ye(j.start+j.count-1,T.width,4)===fe?ne.count=Math.max(ne.count,j.start+j.count-ne.start):(++ye,pe[ye]=j)}pe.length=ye+1;let Q=t.getParameter(i.UNPACK_ROW_LENGTH),ee=t.getParameter(i.UNPACK_SKIP_PIXELS),ge=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let F=0,ne=pe.length;F<ne;F++){let j=pe[F],xe=Math.floor(j.start/4),fe=Math.ceil(j.count/4),me=xe%T.width,Be=Math.floor(xe/T.width),nt=fe,ue=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,me),t.pixelStorei(i.UNPACK_SKIP_ROWS,Be),t.texSubImage2D(i.TEXTURE_2D,0,me,Be,nt,ue,X,le,T.data)}C.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Q),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ee),t.pixelStorei(i.UNPACK_SKIP_ROWS,ge)}}function _t(C,T,X){let le=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(le=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(le=i.TEXTURE_3D);let se=rt(C,T),pe=T.source;t.bindTexture(le,C.__webglTexture,i.TEXTURE0+X);let ye=n.get(pe);if(pe.version!==ye.__version||se===!0){if(t.activeTexture(i.TEXTURE0+X),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let ue=ht.getPrimaries(ht.workingColorSpace),ze=T.colorSpace===Ii?null:ht.getPrimaries(T.colorSpace),et=T.colorSpace===Ii||ue===ze?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,et)}t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let ee=S(T.image,!1,s.maxTextureSize);ee=Ge(T,ee);let ge=r.convert(T.format,T.colorSpace),F=r.convert(T.type),ne=M(T.internalFormat,ge,F,T.normalized,T.colorSpace,T.isVideoTexture);je(le,T);let j,xe=T.mipmaps,fe=T.isVideoTexture!==!0,me=ye.__version===void 0||se===!0,Be=pe.dataReady,nt=E(T,ee);if(T.isDepthTexture)ne=_(T.format===Pi,T.type),me&&(fe?t.texStorage2D(i.TEXTURE_2D,1,ne,ee.width,ee.height):t.texImage2D(i.TEXTURE_2D,0,ne,ee.width,ee.height,0,ge,F,null));else if(T.isDataTexture)if(xe.length>0){fe&&me&&t.texStorage2D(i.TEXTURE_2D,nt,ne,xe[0].width,xe[0].height);for(let ue=0,ze=xe.length;ue<ze;ue++)j=xe[ue],fe?Be&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,j.width,j.height,ge,F,j.data):t.texImage2D(i.TEXTURE_2D,ue,ne,j.width,j.height,0,ge,F,j.data);T.generateMipmaps=!1}else fe?(me&&t.texStorage2D(i.TEXTURE_2D,nt,ne,ee.width,ee.height),Be&&Pt(T,ee,ge,F)):t.texImage2D(i.TEXTURE_2D,0,ne,ee.width,ee.height,0,ge,F,ee.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){fe&&me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,nt,ne,xe[0].width,xe[0].height,ee.depth);for(let ue=0,ze=xe.length;ue<ze;ue++)if(j=xe[ue],T.format!==ti)if(ge!==null)if(fe){if(Be)if(T.layerUpdates.size>0){let et=eh(j.width,j.height,T.format,T.type);for(let Se of T.layerUpdates){let xt=j.data.subarray(Se*et/j.data.BYTES_PER_ELEMENT,(Se+1)*et/j.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,Se,j.width,j.height,1,ge,xt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,0,j.width,j.height,ee.depth,ge,j.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ue,ne,j.width,j.height,ee.depth,0,j.data,0,0);else ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else fe?Be&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,0,j.width,j.height,ee.depth,ge,F,j.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ue,ne,j.width,j.height,ee.depth,0,ge,F,j.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{fe&&me&&t.texStorage2D(i.TEXTURE_2D,nt,ne,xe[0].width,xe[0].height);for(let ue=0,ze=xe.length;ue<ze;ue++)j=xe[ue],T.format!==ti?ge!==null?fe?Be&&t.compressedTexSubImage2D(i.TEXTURE_2D,ue,0,0,j.width,j.height,ge,j.data):t.compressedTexImage2D(i.TEXTURE_2D,ue,ne,j.width,j.height,0,j.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):fe?Be&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,j.width,j.height,ge,F,j.data):t.texImage2D(i.TEXTURE_2D,ue,ne,j.width,j.height,0,ge,F,j.data)}else if(T.isDataArrayTexture)if(fe){if(me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,nt,ne,ee.width,ee.height,ee.depth),Be)if(T.layerUpdates.size>0){let ue=eh(ee.width,ee.height,T.format,T.type);for(let ze of T.layerUpdates){let et=ee.data.subarray(ze*ue/ee.data.BYTES_PER_ELEMENT,(ze+1)*ue/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ze,ee.width,ee.height,1,ge,F,et)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,ge,F,ee.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ne,ee.width,ee.height,ee.depth,0,ge,F,ee.data);else if(T.isData3DTexture)fe?(me&&t.texStorage3D(i.TEXTURE_3D,nt,ne,ee.width,ee.height,ee.depth),Be&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,ge,F,ee.data)):t.texImage3D(i.TEXTURE_3D,0,ne,ee.width,ee.height,ee.depth,0,ge,F,ee.data);else if(T.isFramebufferTexture){if(me)if(fe)t.texStorage2D(i.TEXTURE_2D,nt,ne,ee.width,ee.height);else{let ue=ee.width,ze=ee.height;for(let et=0;et<nt;et++)t.texImage2D(i.TEXTURE_2D,et,ne,ue,ze,0,ge,F,null),ue>>=1,ze>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in i){let ue=i.canvas;if(ue.hasAttribute("layoutsubtree")||ue.setAttribute("layoutsubtree","true"),ee.parentNode!==ue){ue.appendChild(ee),u.add(T),ue.onpaint=ze=>{let et=ze.changedElements;for(let Se of u)et.includes(Se.image)&&(Se.needsUpdate=!0)},ue.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ee);else{let et=i.RGBA,Se=i.RGBA,xt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,et,Se,xt,ee)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(xe.length>0){if(fe&&me){let ue=Je(xe[0]);t.texStorage2D(i.TEXTURE_2D,nt,ne,ue.width,ue.height)}for(let ue=0,ze=xe.length;ue<ze;ue++)j=xe[ue],fe?Be&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,ge,F,j):t.texImage2D(i.TEXTURE_2D,ue,ne,ge,F,j);T.generateMipmaps=!1}else if(fe){if(me){let ue=Je(ee);t.texStorage2D(i.TEXTURE_2D,nt,ne,ue.width,ue.height)}Be&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ge,F,ee)}else t.texImage2D(i.TEXTURE_2D,0,ne,ge,F,ee);b(T)&&T.mipmapsAutoUpdate===!0&&v(le),ye.__version=pe.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function Ut(C,T,X){if(T.image.length!==6)return;let le=rt(C,T),se=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+X);let pe=n.get(se);if(se.version!==pe.__version||le===!0){t.activeTexture(i.TEXTURE0+X);let ye=ht.getPrimaries(ht.workingColorSpace),Q=T.colorSpace===Ii?null:ht.getPrimaries(T.colorSpace),ee=T.colorSpace===Ii||ye===Q?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let ge=T.isCompressedTexture||T.image[0].isCompressedTexture,F=T.image[0]&&T.image[0].isDataTexture,ne=[];for(let Se=0;Se<6;Se++)!ge&&!F?ne[Se]=S(T.image[Se],!0,s.maxCubemapSize):ne[Se]=F?T.image[Se].image:T.image[Se],ne[Se]=Ge(T,ne[Se]);let j=ne[0],xe=r.convert(T.format,T.colorSpace),fe=r.convert(T.type),me=M(T.internalFormat,xe,fe,T.normalized,T.colorSpace),Be=T.isVideoTexture!==!0,nt=pe.__version===void 0||le===!0,ue=se.dataReady,ze=E(T,j);je(i.TEXTURE_CUBE_MAP,T);let et;if(T.isDepthTexture){if(me=_(T.format===Pi,T.type),nt)if(Be)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,me,j.width,j.height);else for(let Se=0;Se<6;Se++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,me,j.width,j.height,0,xe,fe,null)}else if(ge){Be&&nt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ze,me,j.width,j.height);for(let Se=0;Se<6;Se++){et=ne[Se].mipmaps;for(let xt=0;xt<et.length;xt++){let Jt=et[xt];T.format!==ti?xe!==null?Be?ue&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,xt,0,0,Jt.width,Jt.height,xe,Jt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,xt,me,Jt.width,Jt.height,0,Jt.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Be?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,xt,0,0,Jt.width,Jt.height,xe,fe,Jt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,xt,me,Jt.width,Jt.height,0,xe,fe,Jt.data)}}}else{if(et=T.mipmaps,Be&&nt){et.length>0&&ze++;let Se=Je(ne[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ze,me,Se.width,Se.height)}for(let Se=0;Se<6;Se++)if(F){Be?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,ne[Se].width,ne[Se].height,xe,fe,ne[Se].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,me,ne[Se].width,ne[Se].height,0,xe,fe,ne[Se].data);for(let xt=0;xt<et.length;xt++){let Fi=et[xt].image[Se].image;Be?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,xt+1,0,0,Fi.width,Fi.height,xe,fe,Fi.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,xt+1,me,Fi.width,Fi.height,0,xe,fe,Fi.data)}}else{Be?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,xe,fe,ne[Se]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,me,xe,fe,ne[Se]);for(let xt=0;xt<et.length;xt++){let Jt=et[xt];Be?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,xt+1,0,0,xe,fe,Jt.image[Se]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,xt+1,me,xe,fe,Jt.image[Se])}}}b(T)&&T.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),pe.__version=se.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function vt(C,T,X,le,se,pe){let ye=r.convert(X.format,X.colorSpace),Q=r.convert(X.type),ee=M(X.internalFormat,ye,Q,X.normalized,X.colorSpace),ge=n.get(T),F=n.get(X);if(F.__renderTarget=T,!ge.__hasExternalTextures){let ne=Math.max(1,T.width>>pe),j=Math.max(1,T.height>>pe);se===i.TEXTURE_3D||se===i.TEXTURE_2D_ARRAY?t.texImage3D(se,pe,ee,ne,j,T.depth,0,ye,Q,null):t.texImage2D(se,pe,ee,ne,j,0,ye,Q,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),Me(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,le,se,F.__webglTexture,0,wt(T)):(se===i.TEXTURE_2D||se>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,le,se,F.__webglTexture,pe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function kt(C,T,X){if(i.bindRenderbuffer(i.RENDERBUFFER,C),T.depthBuffer){let le=T.depthTexture,se=le&&le.isDepthTexture?le.type:null,pe=_(T.stencilBuffer,se),ye=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Me(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,wt(T),pe,T.width,T.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,wt(T),pe,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,pe,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ye,i.RENDERBUFFER,C)}else{let le=T.textures;for(let se=0;se<le.length;se++){let pe=le[se],ye=r.convert(pe.format,pe.colorSpace),Q=r.convert(pe.type),ee=M(pe.internalFormat,ye,Q,pe.normalized,pe.colorSpace);Me(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,wt(T),ee,T.width,T.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,wt(T),ee,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,ee,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function $t(C,T,X){let le=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let se=n.get(T.depthTexture);se.__renderTarget=T;let pe=le?T.depthTexture.image[0]:T.depthTexture.image;(!se.__webglTexture||pe.width!==T.width||pe.height!==T.height)&&(pe.width=T.width,pe.height=T.height,T.depthTexture.needsUpdate=!0),le?ae(T.depthTexture,0):he(T.depthTexture,0);let ye=se.__webglTexture,Q=wt(T),ee=le?i.TEXTURE_CUBE_MAP_POSITIVE_X+X:i.TEXTURE_2D,ge=T.depthTexture.format===Pi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===Ei)Me(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ge,ee,ye,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,ge,ee,ye,0);else if(T.depthTexture.format===Pi)Me(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ge,ee,ye,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,ge,ee,ye,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Fn(C){let T=n.get(C),X=C.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==C.depthTexture){let le=C.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),le){let se=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,le.removeEventListener("dispose",se)};le.addEventListener("dispose",se),T.__depthDisposeCallback=se}T.__boundDepthTexture=le}if(C.depthTexture&&!T.__autoAllocateDepthBuffer)if(X)for(let le=0;le<6;le++)$t(T.__webglFramebuffer[le],C,le);else C.texture.mipmaps.length>0?$t(T.__webglFramebuffer[0],C,0):$t(T.__webglFramebuffer,C,0);else if(X){T.__webglDepthbuffer=[];for(let le=0;le<6;le++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[le]),T.__webglDepthbuffer[le]===void 0)T.__webglDepthbuffer[le]=i.createRenderbuffer(),kt(T.__webglDepthbuffer[le],C,!1);else{let se=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=T.__webglDepthbuffer[le];i.bindRenderbuffer(i.RENDERBUFFER,pe),i.framebufferRenderbuffer(i.FRAMEBUFFER,se,i.RENDERBUFFER,pe)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),kt(T.__webglDepthbuffer,C,!1);else{let se=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,pe),i.framebufferRenderbuffer(i.FRAMEBUFFER,se,i.RENDERBUFFER,pe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function On(C,T,X){let le=n.get(C);T!==void 0&&vt(le.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&Fn(C)}function Bn(C){let T=C.texture,X=n.get(C),le=n.get(T);C.addEventListener("dispose",O),I(C);let se=C.textures,pe=C.isWebGLCubeRenderTarget===!0,ye=se.length>1;if(ye||(le.__webglTexture===void 0&&(le.__webglTexture=i.createTexture()),le.__version=T.version,o.memory.textures++),pe){X.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(T.mipmaps.length>0){X.__webglFramebuffer[Q]=[];for(let ee=0;ee<T.mipmaps.length;ee++)X.__webglFramebuffer[Q][ee]=i.createFramebuffer()}else X.__webglFramebuffer[Q]=i.createFramebuffer()}else{if(T.mipmaps.length>0){X.__webglFramebuffer=[];for(let Q=0;Q<T.mipmaps.length;Q++)X.__webglFramebuffer[Q]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(ye)for(let Q=0,ee=se.length;Q<ee;Q++){let ge=n.get(se[Q]);ge.__webglTexture===void 0&&(ge.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&Me(C)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let Q=0;Q<se.length;Q++){let ee=se[Q];X.__webglColorRenderbuffer[Q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[Q]);let ge=r.convert(ee.format,ee.colorSpace),F=r.convert(ee.type),ne=M(ee.internalFormat,ge,F,ee.normalized,ee.colorSpace,C.isXRRenderTarget===!0),j=wt(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,j,ne,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.RENDERBUFFER,X.__webglColorRenderbuffer[Q])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),kt(X.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(pe){t.bindTexture(i.TEXTURE_CUBE_MAP,le.__webglTexture),je(i.TEXTURE_CUBE_MAP,T);for(let Q=0;Q<6;Q++)if(T.mipmaps.length>0)for(let ee=0;ee<T.mipmaps.length;ee++)vt(X.__webglFramebuffer[Q][ee],C,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ee);else vt(X.__webglFramebuffer[Q],C,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);b(T)?v(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(ye){for(let Q=0,ee=se.length;Q<ee;Q++){let ge=se[Q],F=n.get(ge),ne=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ne=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ne,F.__webglTexture),je(ne,ge),vt(X.__webglFramebuffer,C,ge,i.COLOR_ATTACHMENT0+Q,ne,0),b(ge)&&v(ne)}t.unbindTexture()}else{let Q=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Q=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Q,le.__webglTexture),je(Q,T),T.mipmaps.length>0)for(let ee=0;ee<T.mipmaps.length;ee++)vt(X.__webglFramebuffer[ee],C,T,i.COLOR_ATTACHMENT0,Q,ee);else vt(X.__webglFramebuffer,C,T,i.COLOR_ATTACHMENT0,Q,0);b(T)?v(Q):T.mipmaps.length>0&&i.texParameteri(Q,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&Fn(C)}function H(C){let T=C.textures;for(let X=0,le=T.length;X<le;X++){let se=T[X];if(b(se)&&se.mipmapsAutoUpdate===!0){let pe=x(C),ye=n.get(se).__webglTexture;t.bindTexture(pe,ye),v(pe),t.unbindTexture()}}}let zn=[];function Tt(C){if(C.samples>0){if(Me(C)===!1){let T=C.textures,X=C.width,le=C.height,se=i.COLOR_BUFFER_BIT,pe=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ye=n.get(C),Q=T.length>1;if(Q)for(let ge=0;ge<T.length;ge++)t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ye.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ye.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let ge=0;ge<T.length;ge++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(se|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(se|=i.STENCIL_BUFFER_BIT)),Q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ye.__webglColorRenderbuffer[ge]);let F=n.get(T[ge]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,F,0)}i.blitFramebuffer(0,0,X,le,0,0,X,le,se,i.NEAREST),l===!0&&(zn.length=0,zn.push(i.COLOR_ATTACHMENT0+ge),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&zn.push(pe),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,zn))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Q)for(let ge=0;ge<T.length;ge++){t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,ye.__webglColorRenderbuffer[ge]);let F=n.get(T[ge]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.TEXTURE_2D,F,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ye.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let T=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function wt(C){return Math.min(s.maxSamples,C.samples)}function Me(C){let T=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Wt(C){let T=o.render.frame;f.get(C)!==T&&(f.set(C,T),C.update())}function Ge(C,T){let X=C.colorSpace,le=C.format,se=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||X!==Pr&&X!==Ii&&(ht.getTransfer(X)===pt?(le!==ti||se!==Tn)&&ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):We("WebGLTextures: Unsupported texture color space:",X)),T}function Je(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Te,this.resetTextureUnits=V,this.getTextureUnits=$,this.setTextureUnits=ce,this.setTexture2D=he,this.setTexture2DArray=ie,this.setTexture3D=be,this.setTextureCube=ae,this.rebindTextures=On,this.setupRenderTarget=Bn,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=Tt,this.setupDepthRenderbuffer=Fn,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=Me,this.dispose=z}function kg(i,e){function t(n,s=Ii){let r,o=ht.getTransfer(s);if(n===Tn)return i.UNSIGNED_BYTE;if(n===za)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ka)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Oc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Bc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Uc)return i.BYTE;if(n===Fc)return i.SHORT;if(n===lr)return i.UNSIGNED_SHORT;if(n===Ba)return i.INT;if(n===jn)return i.UNSIGNED_INT;if(n===Qn)return i.FLOAT;if(n===ei)return i.HALF_FLOAT;if(n===zc)return i.ALPHA;if(n===kc)return i.RGB;if(n===ti)return i.RGBA;if(n===Ei)return i.DEPTH_COMPONENT;if(n===Pi)return i.DEPTH_STENCIL;if(n===Hc)return i.RED;if(n===Ha)return i.RED_INTEGER;if(n===Ki)return i.RG;if(n===Ga)return i.RG_INTEGER;if(n===Va)return i.RGBA_INTEGER;if(n===Qr||n===eo||n===to||n===no)if(o===pt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Qr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===to)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===no)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Qr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===eo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===to)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===no)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Wa||n===Xa||n===qa||n===Ya)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Wa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Xa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===qa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ya)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===$a||n===Ja||n===Za||n===Ka||n===ja||n===io||n===Qa)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===$a||n===Ja)return o===pt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Za)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ka)return r.COMPRESSED_R11_EAC;if(n===ja)return r.COMPRESSED_SIGNED_R11_EAC;if(n===io)return r.COMPRESSED_RG11_EAC;if(n===Qa)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===el||n===tl||n===nl||n===il||n===sl||n===rl||n===ol||n===al||n===ll||n===cl||n===hl||n===ul||n===dl||n===fl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===el)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===tl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===nl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===il)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===sl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===rl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ol)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===al)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ll)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===cl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===hl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ul)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===dl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===fl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===pl||n===ml||n===gl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===pl)return o===pt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ml)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===gl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===xl||n===_l||n===so||n===yl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===xl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===_l)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===so)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===yl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Rs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Hg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Gg=`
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

}`,ph=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Or(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new dn({vertexShader:Hg,fragmentShader:Gg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Oe(new sn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},mh=class extends li{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,f=null,u=null,d=null,m=null,p=null,y=typeof XRWebGLBinding<"u",h=new ph,g={},S=t.getContextAttributes(),b=null,v=null,x=[],M=[],_=new Fe,E=null,I=null,R=new xn;R.viewport=new At;let D=new xn;D.viewport=new At;let O=[R,D],G=new Da,L=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let he=x[Z];return he===void 0&&(he=new er,x[Z]=he),he.getTargetRaySpace()},this.getControllerGrip=function(Z){let he=x[Z];return he===void 0&&(he=new er,x[Z]=he),he.getGripSpace()},this.getHand=function(Z){let he=x[Z];return he===void 0&&(he=new er,x[Z]=he),he.getHandSpace()};function A(Z){let he=M.indexOf(Z.inputSource);if(he===-1)return;let ie=x[he];ie!==void 0&&(ie.update(Z.inputSource,Z.frame,c||o),ie.dispatchEvent({type:Z.type,data:Z.inputSource}))}function P(){s.removeEventListener("select",A),s.removeEventListener("selectstart",A),s.removeEventListener("selectend",A),s.removeEventListener("squeeze",A),s.removeEventListener("squeezestart",A),s.removeEventListener("squeezeend",A),s.removeEventListener("end",P),s.removeEventListener("inputsourceschange",k);for(let Z=0;Z<x.length;Z++){let he=M[Z];he!==null&&(M[Z]=null,x[Z].disconnect(he))}L=null,z=null,h.reset();for(let Z in g)delete g[Z];if(e.setRenderTarget(b),m=null,d=null,u=null,s=null,v=null,Te.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(_.width,_.height,!1),I!==null){let Z=I.camera;Z.fov=I.fov,Z.zoom=I.zoom,Z.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",A),s.addEventListener("selectstart",A),s.addEventListener("selectend",A),s.addEventListener("squeeze",A),s.addEventListener("squeezestart",A),s.addEventListener("squeezeend",A),s.addEventListener("end",P),s.addEventListener("inputsourceschange",k),S.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(_),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let ie=null,be=null,ae=null;S.depth&&(ae=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ie=S.stencil?Pi:Ei,be=S.stencil?Rs:jn);let Le={colorFormat:t.RGBA8,depthFormat:ae,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Le),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),v=new Pn(d.textureWidth,d.textureHeight,{format:ti,type:Tn,depthTexture:new Ai(d.textureWidth,d.textureHeight,be,void 0,void 0,void 0,void 0,void 0,void 0,ie),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let ie={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,ie),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),v=new Pn(m.framebufferWidth,m.framebufferHeight,{format:ti,type:Tn,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Te.setContext(s),Te.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function k(Z){for(let he=0;he<Z.removed.length;he++){let ie=Z.removed[he],be=M.indexOf(ie);be>=0&&(M[be]=null,x[be].disconnect(ie))}for(let he=0;he<Z.added.length;he++){let ie=Z.added[he],be=M.indexOf(ie);if(be===-1){for(let Le=0;Le<x.length;Le++)if(Le>=M.length){M.push(ie),be=Le;break}else if(M[Le]===null){M[Le]=ie,be=Le;break}if(be===-1)break}let ae=x[be];ae&&ae.connect(ie)}}function U(Z,he){he===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(he.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let he=Z.near,ie=Z.far;h.texture!==null&&(h.depthNear>0&&(he=h.depthNear),h.depthFar>0&&(ie=h.depthFar)),G.near=D.near=R.near=he,G.far=D.far=R.far=ie,(L!==G.near||z!==G.far)&&(s.updateRenderState({depthNear:G.near,depthFar:G.far}),L=G.near,z=G.far),G.layers.mask=Z.layers.mask|6,R.layers.mask=G.layers.mask&-5,D.layers.mask=G.layers.mask&-3;let be=Z.parent,ae=G.cameras;U(G,be);for(let Le=0;Le<ae.length;Le++)U(ae[Le],be);G.projectionMatrix.copy(R.projectionMatrix),G.projectionMatrixInverse.copy(R.projectionMatrixInverse),I===null&&Z.isPerspectiveCamera&&(I={camera:Z,fov:Z.fov,zoom:Z.zoom}),V(Z,G,be)};function V(Z,he,ie){ie===null?Z.matrix.copy(he.matrixWorld):(Z.matrix.copy(ie.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(he.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(he.projectionMatrix),Z.projectionMatrixInverse.copy(he.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Ks*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return G},this.getFoveation=function(){if(!(d===null&&m===null))return l},this.setFoveation=function(Z){l=Z,d!==null&&(d.fixedFoveation=Z),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=Z)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(G)},this.getCameraTexture=function(Z){return g[Z]};let $=null;function ce(Z,he){if(f=he.getViewerPose(c||o),p=he,f!==null){let ie=f.views;m!==null&&(e.setRenderTargetFramebuffer(v,m.framebuffer),e.setRenderTarget(v));let be=!1;ie.length!==G.cameras.length&&(G.cameras.length=0,be=!0);for(let Re=0;Re<ie.length;Re++){let je=ie[Re],rt=null;if(m!==null)rt=m.getViewport(je);else{let Pt=u.getViewSubImage(d,je);rt=Pt.viewport,Re===0&&(e.setRenderTargetTextures(v,Pt.colorTexture,Pt.depthStencilTexture),e.setRenderTarget(v))}let Ye=O[Re];Ye===void 0&&(Ye=new xn,Ye.layers.enable(Re),Ye.viewport=new At,O[Re]=Ye),Ye.matrix.fromArray(je.transform.matrix),Ye.matrix.decompose(Ye.position,Ye.quaternion,Ye.scale),Ye.projectionMatrix.fromArray(je.projectionMatrix),Ye.projectionMatrixInverse.copy(Ye.projectionMatrix).invert(),Ye.viewport.set(rt.x,rt.y,rt.width,rt.height),Re===0&&(G.matrix.copy(Ye.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale)),be===!0&&G.cameras.push(Ye)}let ae=s.enabledFeatures;if(ae&&ae.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){u=n.getBinding();let Re=u.getDepthInformation(ie[0]);Re&&Re.isValid&&Re.texture&&h.init(Re,s.renderState)}if(ae&&ae.includes("camera-access")&&y){e.state.unbindTexture(),u=n.getBinding();for(let Re=0;Re<ie.length;Re++){let je=ie[Re].camera;if(je){let rt=g[je];rt||(rt=new Or,g[je]=rt);let Ye=u.getCameraImage(je);rt.sourceTexture=Ye}}}}for(let ie=0;ie<x.length;ie++){let be=M[ie],ae=x[ie];be!==null&&ae!==void 0&&ae.update(be,he,c||o)}$&&$(Z,he),he.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:he}),p=null}let Te=new Od;Te.setAnimationLoop(ce),this.setAnimationLoop=function(Z){$=Z},this.dispose=function(){}}},Vg=new mt,Yd=new $e;Yd.set(-1,0,0,0,1,0,0,0,1);function Wg(i,e){function t(h,g){h.matrixAutoUpdate===!0&&h.updateMatrix(),g.value.copy(h.matrix)}function n(h,g){g.color.getRGB(h.fogColor.value,Kc(i)),g.isFog?(h.fogNear.value=g.near,h.fogFar.value=g.far):g.isFogExp2&&(h.fogDensity.value=g.density)}function s(h,g,S,b,v){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(h,g):g.isMeshLambertMaterial?(r(h,g),g.envMap&&(h.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(h,g),u(h,g)):g.isMeshPhongMaterial?(r(h,g),f(h,g),g.envMap&&(h.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(h,g),d(h,g),g.isMeshPhysicalMaterial&&m(h,g,v)):g.isMeshMatcapMaterial?(r(h,g),p(h,g)):g.isMeshDepthMaterial?r(h,g):g.isMeshDistanceMaterial?(r(h,g),y(h,g)):g.isMeshNormalMaterial?r(h,g):g.isLineBasicMaterial?(o(h,g),g.isLineDashedMaterial&&a(h,g)):g.isPointsMaterial?l(h,g,S,b):g.isSpriteMaterial?c(h,g):g.isShadowMaterial?(h.color.value.copy(g.color),h.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(h,g){h.opacity.value=g.opacity,g.color&&h.diffuse.value.copy(g.color),g.emissive&&h.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(h.map.value=g.map,t(g.map,h.mapTransform)),g.alphaMap&&(h.alphaMap.value=g.alphaMap,t(g.alphaMap,h.alphaMapTransform)),g.bumpMap&&(h.bumpMap.value=g.bumpMap,t(g.bumpMap,h.bumpMapTransform),h.bumpScale.value=g.bumpScale,g.side===rn&&(h.bumpScale.value*=-1)),g.normalMap&&(h.normalMap.value=g.normalMap,t(g.normalMap,h.normalMapTransform),h.normalScale.value.copy(g.normalScale),g.side===rn&&h.normalScale.value.negate()),g.displacementMap&&(h.displacementMap.value=g.displacementMap,t(g.displacementMap,h.displacementMapTransform),h.displacementScale.value=g.displacementScale,h.displacementBias.value=g.displacementBias),g.emissiveMap&&(h.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,h.emissiveMapTransform)),g.specularMap&&(h.specularMap.value=g.specularMap,t(g.specularMap,h.specularMapTransform)),g.alphaTest>0&&(h.alphaTest.value=g.alphaTest);let S=e.get(g),b=S.envMap,v=S.envMapRotation;b&&(h.envMap.value=b,h.envMapRotation.value.setFromMatrix4(Vg.makeRotationFromEuler(v)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&h.envMapRotation.value.premultiply(Yd),h.reflectivity.value=g.reflectivity,h.ior.value=g.ior,h.refractionRatio.value=g.refractionRatio),g.lightMap&&(h.lightMap.value=g.lightMap,h.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,h.lightMapTransform)),g.aoMap&&(h.aoMap.value=g.aoMap,h.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,h.aoMapTransform))}function o(h,g){h.diffuse.value.copy(g.color),h.opacity.value=g.opacity,g.map&&(h.map.value=g.map,t(g.map,h.mapTransform))}function a(h,g){h.dashSize.value=g.dashSize,h.totalSize.value=g.dashSize+g.gapSize,h.scale.value=g.scale}function l(h,g,S,b){h.diffuse.value.copy(g.color),h.opacity.value=g.opacity,h.size.value=g.size*S,h.scale.value=b*.5,g.map&&(h.map.value=g.map,t(g.map,h.uvTransform)),g.alphaMap&&(h.alphaMap.value=g.alphaMap,t(g.alphaMap,h.alphaMapTransform)),g.alphaTest>0&&(h.alphaTest.value=g.alphaTest)}function c(h,g){h.diffuse.value.copy(g.color),h.opacity.value=g.opacity,h.rotation.value=g.rotation,g.map&&(h.map.value=g.map,t(g.map,h.mapTransform)),g.alphaMap&&(h.alphaMap.value=g.alphaMap,t(g.alphaMap,h.alphaMapTransform)),g.alphaTest>0&&(h.alphaTest.value=g.alphaTest)}function f(h,g){h.specular.value.copy(g.specular),h.shininess.value=Math.max(g.shininess,1e-4)}function u(h,g){g.gradientMap&&(h.gradientMap.value=g.gradientMap)}function d(h,g){h.metalness.value=g.metalness,g.metalnessMap&&(h.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,h.metalnessMapTransform)),h.roughness.value=g.roughness,g.roughnessMap&&(h.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,h.roughnessMapTransform)),g.envMap&&(h.envMapIntensity.value=g.envMapIntensity)}function m(h,g,S){h.ior.value=g.ior,g.diffuseRoughness>0&&(h.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(h.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,h.diffuseRoughnessMapTransform))),g.sheen>0&&(h.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),h.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(h.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,h.sheenColorMapTransform)),g.sheenRoughnessMap&&(h.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,h.sheenRoughnessMapTransform))),g.clearcoat>0&&(h.clearcoat.value=g.clearcoat,h.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(h.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,h.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(h.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,h.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(h.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,h.clearcoatNormalMapTransform),h.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===rn&&h.clearcoatNormalScale.value.negate())),g.dispersion>0&&(h.dispersion.value=g.dispersion),g.retroreflectivity>0&&(h.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(h.iridescence.value=g.iridescence,h.iridescenceIOR.value=g.iridescenceIOR,h.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,h.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(h.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,h.iridescenceMapTransform)),g.iridescenceThicknessMap&&(h.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,h.iridescenceThicknessMapTransform))),g.transmission>0&&(h.transmission.value=g.transmission,h.transmissionSamplerMap.value=S.texture,h.transmissionSamplerSize.value.set(S.width,S.height),g.transmissionMap&&(h.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,h.transmissionMapTransform)),h.thickness.value=g.thickness,g.thicknessMap&&(h.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,h.thicknessMapTransform)),h.attenuationDistance.value=g.attenuationDistance,h.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(h.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(h.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,h.anisotropyMapTransform))),h.specularIntensity.value=g.specularIntensity,h.specularColor.value.copy(g.specularColor),g.specularColorMap&&(h.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,h.specularColorMapTransform)),g.specularIntensityMap&&(h.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,h.specularIntensityMapTransform))}function p(h,g){g.matcap&&(h.matcap.value=g.matcap)}function y(h,g){let S=e.get(g).light;h.referencePosition.value.setFromMatrixPosition(S.matrixWorld),h.nearDistance.value=S.shadow.camera.near,h.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Xg(i,e,t,n){let s={},r={};function o(S,b){let v=b.program;n.uniformBlockBinding(S,v,s[S.id])}function a(S,b){let v=s[S.id];v===void 0&&(p(S),v=l(S),s[S.id]=v,S.addEventListener("dispose",h));let x=b.program;n.updateUBOMapping(S,x);let M=e.render.frame;r[S.id]!==M&&(c(S),r[S.id]=M)}function l(S){let b=i.createBuffer(),v=S.__size,x=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,v,x),i.bindBuffer(i.UNIFORM_BUFFER,null),b}function c(S){let b=s[S.id],v=S.uniforms,x=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let M=0,_=v.length;M<_;M++){let E=v[M];if(Array.isArray(E))for(let I=0,R=E.length;I<R;I++)f(E[I],M,I,x);else f(E,M,0,x)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(S,b,v,x){if(d(S,b,v,x)===!0){let M=S.__offset,_=S.value;if(Array.isArray(_)){let E=0;for(let I=0;I<_.length;I++){let R=_[I],D=y(R,!0);u(R,S.__data,E),E+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,S.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,S.__data)}}function u(S,b,v){typeof S=="number"||typeof S=="boolean"?b[v]=S:S.isMatrix3?(b[v]=S.elements[0],b[v+1]=S.elements[1],b[v+2]=S.elements[2],b[v+3]=0,b[v+4]=S.elements[3],b[v+5]=S.elements[4],b[v+6]=S.elements[5],b[v+7]=0,b[v+8]=S.elements[6],b[v+9]=S.elements[7],b[v+10]=S.elements[8],b[v+11]=0):ArrayBuffer.isView(S)?b.set(S.subarray(0,b.length-v),v):S.toArray(b,v)}function d(S,b,v,x){let M=S.value,_=b+"_"+v;if(Array.isArray(M)){x[_]===void 0&&(x[_]=[]);let E=x[_],I=!1;for(let R=0;R<M.length;R++)m(M[R],E,R)===!0&&(I=!0);return I}return m(M,x,_)}function m(S,b,v){if(b[v]===void 0)return typeof S=="number"||typeof S=="boolean"?b[v]=S:ArrayBuffer.isView(S)?b[v]=S.slice():b[v]=S.clone(),!0;{let x=b[v];if(typeof S=="number"||typeof S=="boolean"){if(x!==S)return b[v]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(x.equals(S)===!1)return x.copy(S),!0}}return!1}function p(S){let b=S.uniforms,v=0,x=16;for(let _=0,E=b.length;_<E;_++){let I=Array.isArray(b[_])?b[_]:[b[_]];for(let R=0,D=I.length;R<D;R++){let O=I[R],G=Array.isArray(O.value)?O.value:[O.value],L=Array.isArray(b[_])||Array.isArray(O.value),z=v;for(let P=0,k=G.length;P<k;P++){let U=G[P],V=y(U,L),$=v%x,ce=$%V.boundary,Te=$+ce;v+=ce,Te!==0&&x-Te<V.storage&&(v+=x-Te),P===0&&(z=v),v+=V.storage}let A=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new A((v-z)/Float32Array.BYTES_PER_ELEMENT),O.__offset=z}}let M=v%x;return M>0&&(v+=x-M),S.__size=v,S.__cache={},this}function y(S,b){let v={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(v.boundary=4,v.storage=4):S.isVector2?(v.boundary=8,v.storage=8):S.isVector3||S.isColor?(v.boundary=16,v.storage=12):S.isVector4?(v.boundary=16,v.storage=16):S.isMatrix3?(v.boundary=16,v.storage=48):S.isMatrix4?(v.boundary=16,v.storage=64):S.isTexture?ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(v.boundary=16,v.storage=S.byteLength):ke("WebGLRenderer: Unsupported uniform value type.",S),b===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function h(S){let b=S.target;b.removeEventListener("dispose",h),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function g(){for(let S in s)i.deleteBuffer(s[S]);s={},r={}}return{bind:o,update:a,dispose:g}}var qg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ui=null;function Yg(){return ui===null&&(ui=new la(qg,16,16,Ki,ei),ui.name="DFG_LUT",ui.minFilter=Qt,ui.magFilter=Qt,ui.wrapS=ai,ui.wrapT=ai,ui.generateMipmaps=!1,ui.needsUpdate=!0),ui}var El=class{constructor(e={}){let{canvas:t=nd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:m=Tn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let y=m,h=new Set([Va,Ga,Ha]),g=new Set([Tn,jn,lr,Rs,za,ka]),S=new Uint32Array(4),b=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},x=null,M=null,_=[],E=[],I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=hi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,D=!1,O=null,G=null,L=null,z=null;this._outputColorSpace=Lt;let A=0,P=0,k=null,U=-1,V=null,$=new At,ce=new At,Te=null,Z=new Qe(0),he=0,ie=t.width,be=t.height,ae=1,Le=null,Ke=null,Re=new At(0,0,ie,be),je=new At(0,0,ie,be),rt=!1,Ye=new Wi,Pt=new ca,_t=!1,Ut=!1,vt=new mt,kt=new N,$t=new At,Fn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},On=!1;function Bn(){return k===null?ae:1}let H=n;function zn(w,B){return t.getContext(w,B)}let Tt,wt,Me,Wt,Ge,Je,C,T,X,le,se,pe,ye,Q,ee,ge,F,ne,j,xe,fe,me,Be;try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",ze,!1),t.addEventListener("webglcontextrestored",et,!1),t.addEventListener("webglcontextcreationerror",Se,!1),H===null){let B="webgl2";if(H=zn(B,w),H===null)throw zn(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}nt()}catch(w){throw t.removeEventListener("webglcontextlost",ze,!1),t.removeEventListener("webglcontextrestored",et,!1),t.removeEventListener("webglcontextcreationerror",Se,!1),We("WebGLRenderer: "+w.message),w}function nt(){Tt=new s2(H),Tt.init(),fe=new kg(H,Tt),wt=new Y1(H,Tt,e,fe),Me=new Bg(H,Tt),wt.reversedDepthBuffer&&d&&Me.buffers.depth.setReversed(!0),G=H.createFramebuffer(),L=H.createFramebuffer(),z=H.createFramebuffer(),Wt=new a2(H),Ge=new Eg,Je=new zg(H,Tt,Me,Ge,wt,fe,Wt),C=new i2(R),T=new c0(H),me=new X1(H,T),X=new r2(H,T,Wt,me),le=new c2(H,X,T,me,Wt),ne=new l2(H,wt,Je),ee=new $1(Ge),se=new Sg(R,C,Tt,wt,me,ee),pe=new Wg(R,Ge),ye=new wg,Q=new Lg(Tt),F=new W1(R,C,Me,le,p,l),ge=new Og(R,le,wt),Be=new Xg(H,Wt,wt,Me),j=new q1(H,Tt,Wt),xe=new o2(H,Tt,Wt),Wt.programs=se.programs,R.capabilities=wt,R.extensions=Tt,R.properties=Ge,R.renderLists=ye,R.shadowMap=ge,R.state=Me,R.info=Wt}y!==Tn&&(I=new u2(y,t.width,t.height,a,s,r));let ue=new mh(R,H);this.xr=ue,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let w=Tt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Tt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return ae},this.setPixelRatio=function(w){w!==void 0&&(ae=w,this.setSize(ie,be,!1))},this.getSize=function(w){return w.set(ie,be)},this.setSize=function(w,B,J=!0){if(ue.isPresenting){ke("WebGLRenderer: Can't change size while VR device is presenting.");return}ie=w,be=B,t.width=Math.floor(w*ae),t.height=Math.floor(B*ae),J===!0&&(t.style.width=w+"px",t.style.height=B+"px"),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,w,B)},this.getDrawingBufferSize=function(w){return w.set(ie*ae,be*ae).floor()},this.setDrawingBufferSize=function(w,B,J){ie=w,be=B,ae=J,t.width=Math.floor(w*J),t.height=Math.floor(B*J),this.setViewport(0,0,w,B)},this.setEffects=function(w){if(y===Tn){We("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let B=0;B<w.length;B++)if(w[B].isOutputPass===!0){ke("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy($)},this.getViewport=function(w){return w.copy(Re)},this.setViewport=function(w,B,J,W){w.isVector4?Re.set(w.x,w.y,w.z,w.w):Re.set(w,B,J,W),Me.viewport($.copy(Re).multiplyScalar(Bn()).round())},this.getScissor=function(w){return w.copy(je)},this.setScissor=function(w,B,J,W){w.isVector4?je.set(w.x,w.y,w.z,w.w):je.set(w,B,J,W),Me.scissor(ce.copy(je).multiplyScalar(Bn()).round())},this.getScissorTest=function(){return rt},this.setScissorTest=function(w){Me.setScissorTest(rt=w)},this.setOpaqueSort=function(w){Le=w},this.setTransparentSort=function(w){Ke=w},this.getClearColor=function(w){return w.copy(F.getClearColor())},this.setClearColor=function(){F.setClearColor(...arguments)},this.getClearAlpha=function(){return F.getClearAlpha()},this.setClearAlpha=function(){F.setClearAlpha(...arguments)},this.clear=function(w=!0,B=!0,J=!0){let W=0;if(w){let q=!1;if(k!==null){let ve=k.texture.format;q=h.has(ve)}if(q){let ve=k.texture.type,Ie=g.has(ve),_e=F.getClearColor(),we=F.getClearAlpha(),Ue=_e.r,Ze=_e.g,lt=_e.b;Ie?(S[0]=Ue,S[1]=Ze,S[2]=lt,S[3]=we,H.clearBufferuiv(H.COLOR,0,S)):(b[0]=Ue,b[1]=Ze,b[2]=lt,b[3]=we,H.clearBufferiv(H.COLOR,0,b))}else W|=H.COLOR_BUFFER_BIT}B&&(W|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(W|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&H.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),O=w},this.dispose=function(){t.removeEventListener("webglcontextlost",ze,!1),t.removeEventListener("webglcontextrestored",et,!1),t.removeEventListener("webglcontextcreationerror",Se,!1),F.dispose(),ye.dispose(),Q.dispose(),Je.dispose(),Ge.dispose(),C.dispose(),le.dispose(),X.dispose(),me.dispose(),Be.dispose(),se.dispose(),ue.dispose(),ue.removeEventListener("sessionstart",Ih),ue.removeEventListener("sessionend",Lh),os.stop()};function ze(w){w.preventDefault(),qc("WebGLRenderer: Context Lost."),D=!0}function et(){qc("WebGLRenderer: Context Restored."),D=!1;let w=Wt.autoReset,B=ge.enabled,J=ge.autoUpdate,W=ge.needsUpdate,q=ge.type;nt(),Wt.autoReset=w,ge.enabled=B,ge.autoUpdate=J,ge.needsUpdate=W,ge.type=q}function Se(w){We("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function xt(w){let B=w.target;B.removeEventListener("dispose",xt),Jt(B)}function Jt(w){Fi(w),Ge.remove(w)}function Fi(w){let B=Ge.get(w).programs;B!==void 0&&(B.forEach(function(J){se.releaseProgram(J)}),w.isShaderMaterial&&se.releaseShaderCache(w))}this.renderBufferDirect=function(w,B,J,W,q,ve){B===null&&(B=Fn);let Ie=q.isMesh&&q.matrixWorld.determinantAffine()<0,_e=zf(w,B,J,W,q);Me.setMaterial(W,Ie);let we=J.index,Ue=1;if(W.wireframe===!0){if(we=X.getWireframeAttribute(J),we===void 0)return;Ue=2}let Ze=J.drawRange,lt=J.attributes.position,De=Ze.start*Ue,ct=(Ze.start+Ze.count)*Ue;ve!==null&&(De=Math.max(De,ve.start*Ue),ct=Math.min(ct,(ve.start+ve.count)*Ue)),we!==null?(De=Math.max(De,0),ct=Math.min(ct,we.count)):lt!=null&&(De=Math.max(De,0),ct=Math.min(ct,lt.count));let Ht=ct-De;if(Ht<0||Ht===1/0)return;me.setup(q,W,_e,J,we);let bt,yt=j;if(we!==null&&(bt=T.get(we),yt=xe,yt.setIndex(bt)),q.isMesh)W.wireframe===!0?(Me.setLineWidth(W.wireframeLinewidth*Bn()),yt.setMode(H.LINES)):yt.setMode(H.TRIANGLES);else if(q.isLine){let ln=W.linewidth;ln===void 0&&(ln=1),Me.setLineWidth(ln*Bn()),q.isLineSegments?yt.setMode(H.LINES):q.isLineLoop?yt.setMode(H.LINE_LOOP):yt.setMode(H.LINE_STRIP)}else q.isPoints?yt.setMode(H.POINTS):q.isSprite&&yt.setMode(H.TRIANGLES);if(q.isBatchedMesh)if(Tt.get("WEBGL_multi_draw"))yt.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let ln=q._multiDrawStarts,Ne=q._multiDrawCounts,mn=q._multiDrawCount,dt=we?T.get(we).bytesPerElement:1,as=Ge.get(W).currentProgram.getUniforms();for(let cn=0;cn<mn;cn++)as.setValue(H,"_gl_DrawID",cn),yt.render(ln[cn]/dt,Ne[cn])}else if(q.isInstancedMesh)yt.renderInstances(De,Ht,q.count);else if(J.isInstancedBufferGeometry){let ln=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Ne=Math.min(J.instanceCount,ln);yt.renderInstances(De,Ht,Ne)}else yt.render(De,Ht)};function Ph(w,B,J,W){O!==null&&w.isNodeMaterial&&O.setObject(W,w),_t===!0&&ee.setState(w,J,!1),w.transparent===!0&&w.side===Ot&&w.forceSinglePass===!1?(w.side=rn,w.needsUpdate=!0,_r(w,B,W),w.side=bn,w.needsUpdate=!0,_r(w,B,W),w.side=Ot):_r(w,B,W)}this.compile=function(w,B,J=null){J===null&&(J=w),O!==null&&O.renderStart(w,B,J),M=Q.get(J),M.init(B),E.push(M),J.traverseVisible(function(q){q.isLight&&q.layers.test(B.layers)&&(M.pushLight(q),q.castShadow&&M.pushShadow(q))}),w!==J&&w.traverseVisible(function(q){q.isLight&&q.layers.test(B.layers)&&(M.pushLight(q),q.castShadow&&M.pushShadow(q))}),M.setupLights(),O!==null&&O.updateLights(M.state.lightsArray),Ut=this.localClippingEnabled,_t=ee.init(this.clippingPlanes,Ut),_t===!0&&ee.setGlobalState(this.clippingPlanes,B),O!==null&&ge.render(M.state.shadowsArray,J,B);let W=new Set;return w.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let ve=q.material;if(ve)if(Array.isArray(ve))for(let Ie=0;Ie<ve.length;Ie++){let _e=ve[Ie];Ph(_e,J,B,q),W.add(_e)}else Ph(ve,J,B,q),W.add(ve)}),M=E.pop(),O!==null&&O.renderEnd(),W},this.compileAsync=function(w,B,J=null){let W=this.compile(w,B,J);return new Promise(q=>{function ve(){if(W.forEach(function(Ie){let we=Ge.get(Ie).currentProgram;(we===void 0||we.isReady())&&W.delete(Ie)}),W.size===0){q(w);return}setTimeout(ve,10)}Tt.get("KHR_parallel_shader_compile")!==null?ve():setTimeout(ve,10)})};let Bl=null;function Of(w){Bl&&Bl(w)}function Ih(){os.stop()}function Lh(){os.start()}let os=new Od;os.setAnimationLoop(Of),typeof self<"u"&&os.setContext(self),this.setAnimationLoop=function(w){Bl=w,ue.setAnimationLoop(w),w===null?os.stop():os.start()},ue.addEventListener("sessionstart",Ih),ue.addEventListener("sessionend",Lh),this.render=function(w,B){/*__cantus3d__*/if(typeof window!=="undefined"&&window.__cantus3dMount)window.__cantus3dMount(w,B,this);if(B!==void 0&&B.isCamera!==!0){We("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;O!==null&&O.renderStart(w,B);let J=ue.enabled===!0&&ue.isPresenting===!0,W=I!==null&&(k===null||J)&&I.begin(R,k);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),ue.enabled===!0&&ue.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(ue.cameraAutoUpdate===!0&&ue.updateCamera(B),B=ue.getCamera()),w.isScene===!0&&w.onBeforeRender(R,w,B,k),M=Q.get(w,E.length),M.init(B),M.state.textureUnits=Je.getTextureUnits(),E.push(M),vt.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?Pt.setFromArrayCamera(B):Ye.setFromProjectionMatrix(vt,Hn,B.reversedDepth),Ut=this.localClippingEnabled,_t=ee.init(this.clippingPlanes,Ut),x=ye.get(w,_.length),x.init(),_.push(x),this.info.render.frame++,ue.enabled===!0&&ue.isPresenting===!0){let Ie=R.xr.getDepthSensingMesh();Ie!==null&&zl(Ie,B,-1/0,R.sortObjects)}zl(w,B,0,R.sortObjects),x.finish(),O!==null&&O.updateLights(M.state.lightsArray),R.sortObjects===!0&&x.sort(Le,Ke),On=ue.enabled===!1||ue.isPresenting===!1||ue.hasDepthSensing()===!1,On&&F.addToRenderList(x,w),this.info.autoReset===!0&&this.info.reset(),_t===!0&&ee.beginShadows();let q=M.state.shadowsArray;if(ge.render(q,w,B),_t===!0&&ee.endShadows(),(W&&I.hasRenderPass())===!1){let Ie=x.opaque,_e=x.transmissive;if(M.setupLights(),B.isArrayCamera){let we=B.cameras;if(_e.length>0)for(let Ue=0,Ze=we.length;Ue<Ze;Ue++){let lt=we[Ue];Nh(Ie,_e,w,lt)}On&&F.render(w);for(let Ue=0,Ze=we.length;Ue<Ze;Ue++){let lt=we[Ue];Dh(x,w,lt,lt.viewport)}}else _e.length>0&&Nh(Ie,_e,w,B),On&&F.render(w),Dh(x,w,B)}k!==null&&P===0&&(Je.updateMultisampleRenderTarget(k),Je.updateRenderTargetMipmap(k)),W&&I.end(R),w.isScene===!0&&w.onAfterRender(R,w,B),me.resetDefaultState(),U=-1,V=null,E.pop(),E.length>0?(M=E[E.length-1],Je.setTextureUnits(M.state.textureUnits),_t===!0&&ee.setGlobalState(R.clippingPlanes,M.state.camera)):M=null,_.pop(),_.length>0?x=_[_.length-1]:x=null,O!==null&&O.renderEnd()};function zl(w,B,J,W){if(w.visible===!1)return;if(w.layers.test(B.layers)){if(w.isGroup)J=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(B);else if(w.isLight)M.pushLight(w),w.castShadow&&M.pushShadow(w);else if(w.isSprite){let Ie=B.isArrayCamera?Pt:Ye;if(!w.frustumCulled||w.intersectsFrustum(Ie)){W&&$t.setFromMatrixPosition(w.matrixWorld).applyMatrix4(vt);let _e=le.update(w),we=w.material;we.visible&&x.push(w,_e,we,J,$t.z,null,B)}}else if(w.isMesh||w.isLine||w.isPoints){let Ie=B.isArrayCamera?Pt:Ye;if(!w.frustumCulled||w.intersectsFrustum(Ie)){let _e=le.update(w),we=w.material;if(W&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),$t.copy(w.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),$t.copy(_e.boundingSphere.center)),$t.applyMatrix4(w.matrixWorld).applyMatrix4(vt)),Array.isArray(we)){let Ue=_e.groups;for(let Ze=0,lt=Ue.length;Ze<lt;Ze++){let De=Ue[Ze],ct=we[De.materialIndex];ct&&ct.visible&&x.push(w,_e,ct,J,$t.z,De,B)}}else we.visible&&x.push(w,_e,we,J,$t.z,null,B)}}}let ve=w.children;for(let Ie=0,_e=ve.length;Ie<_e;Ie++)zl(ve[Ie],B,J,W)}function Dh(w,B,J,W){let{opaque:q,transmissive:ve,transparent:Ie}=w;M.setupLightsView(J),_t===!0&&ee.setGlobalState(R.clippingPlanes,J),W&&Me.viewport($.copy(W)),q.length>0&&yo(q,B,J),ve.length>0&&yo(ve,B,J),Ie.length>0&&yo(Ie,B,J),Me.buffers.depth.setTest(!0),Me.buffers.depth.setMask(!0),Me.buffers.color.setMask(!0),Me.setPolygonOffset(!1)}function Nh(w,B,J,W){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[W.id]===void 0){let De=Tt.has("EXT_color_buffer_half_float")||Tt.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[W.id]=new Pn(1,1,{generateMipmaps:!0,type:De?ei:Tn,minFilter:Ci,samples:Math.max(4,wt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ht.workingColorSpace})}let ve=M.state.transmissionRenderTarget[W.id],Ie=W.viewport||$;ve.setSize(Ie.z*R.transmissionResolutionScale,Ie.w*R.transmissionResolutionScale);let _e=R.getRenderTarget(),we=R.getActiveCubeFace(),Ue=R.getActiveMipmapLevel();R.setRenderTarget(ve),R.getClearColor(Z),he=R.getClearAlpha(),he<1&&R.setClearColor(16777215,.5),R.clear(),On&&F.render(J);let Ze=R.toneMapping;R.toneMapping=hi;let lt=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),M.setupLightsView(W),_t===!0&&ee.setGlobalState(R.clippingPlanes,W),yo(w,J,W),Je.updateMultisampleRenderTarget(ve),Je.updateRenderTargetMipmap(ve),Tt.has("WEBGL_multisampled_render_to_texture")===!1){let De=!1;for(let ct=0,Ht=B.length;ct<Ht;ct++){let bt=B[ct],{object:yt,geometry:ln,material:Ne,group:mn}=bt;if(Ne.side===Ot&&yt.layers.test(W.layers)){let dt=Ne.side;Ne.side=rn,Ne.needsUpdate=!0,Uh(yt,J,W,ln,Ne,mn),Ne.side=dt,Ne.needsUpdate=!0,De=!0}}De===!0&&(Je.updateMultisampleRenderTarget(ve),Je.updateRenderTargetMipmap(ve))}R.setRenderTarget(_e,we,Ue),R.setClearColor(Z,he),lt!==void 0&&(W.viewport=lt),R.toneMapping=Ze}function yo(w,B,J){let W=B.isScene===!0?B.overrideMaterial:null;for(let q=0,ve=w.length;q<ve;q++){let Ie=w[q],{object:_e,geometry:we,group:Ue}=Ie,Ze=Ie.material;Ze.allowOverride===!0&&W!==null&&(Ze=W),_e.layers.test(J.layers)&&Uh(_e,B,J,we,Ze,Ue)}}function Uh(w,B,J,W,q,ve){O!==null&&q.isNodeMaterial&&O.setObject(w,q),w.onBeforeRender(R,B,J,W,q,ve),w.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),q.onBeforeRender(R,B,J,W,w,ve),q.transparent===!0&&q.side===Ot&&q.forceSinglePass===!1?(q.side=rn,q.needsUpdate=!0,R.renderBufferDirect(J,B,W,q,w,ve),q.side=bn,q.needsUpdate=!0,R.renderBufferDirect(J,B,W,q,w,ve),q.side=Ot):R.renderBufferDirect(J,B,W,q,w,ve),w.onAfterRender(R,B,J,W,q,ve)}function Fh(w){let B=0;for(let J of w)J.texture!==null&&B++;return B}function _r(w,B,J){B.isScene!==!0&&(B=Fn);let W=Ge.get(w),q=M.state.lights,ve=M.state.shadowsArray,Ie=q.state.version,_e=se.getParameters(w,q.state,ve,B,J,M.state.lightProbeGridArray),we=se.getProgramCacheKey(_e),Ue=W.programs;W.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?B.environment:null,W.fog=B.fog;let Ze=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;W.envMap=C.get(w.envMap||W.environment,Ze),W.envMapRotation=W.environment!==null&&w.envMap===null?B.environmentRotation:w.envMapRotation,Ue===void 0&&(w.addEventListener("dispose",xt),Ue=new Map,W.programs=Ue,W.programVariants=new Map);let lt=Ue.get(we);if(lt!==void 0){if(W.currentProgram===lt&&W.lightsStateVersion===Ie)return Bh(w,_e),lt}else _e.uniforms=se.getUniforms(w),O!==null&&w.isNodeMaterial&&O.build(w,J,_e),w.onBeforeCompile(_e,R),lt=se.acquireProgram(_e,we),Ue.set(we,lt),W.uniforms=_e.uniforms;let De=W.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(De.clippingPlanes=ee.uniform),Bh(w,_e),W.needsLights=Hf(w),W.lightsStateVersion=Ie,W.needsLights&&(De.ambientLightColor.value=q.state.ambient,De.lightProbe.value=q.state.probe,De.sunLights.value=q.state.sun,De.sunLightShadows.value=q.state.sunShadow,De.directionalLights.value=q.state.directional,De.directionalLightShadows.value=q.state.directionalShadow,De.spotLights.value=q.state.spot,De.spotLightShadows.value=q.state.spotShadow,De.rectAreaLights.value=q.state.rectArea,De.ltc_1.value=q.state.rectAreaLTC1,De.ltc_2.value=q.state.rectAreaLTC2,De.pointLights.value=q.state.point,De.pointLightShadows.value=q.state.pointShadow,De.hemisphereLights.value=q.state.hemi,De.sunShadowMatrix.value=q.state.sunShadowMatrix,De.sunShadowCascade.value=q.state.sunShadowCascade,De.directionalShadowMatrix.value=q.state.directionalShadowMatrix,De.spotLightMatrix.value=q.state.spotLightMatrix,De.spotLightMap.value=q.state.spotLightMap,De.pointShadowMatrix.value=q.state.pointShadowMatrix),W.numLightProbeGrids=Fh(M.state.lightProbeGridArray),W.currentProgram=lt,W.uniformsList=null,lt}function Bf(w,B,J,W,q){let ve=Ge.get(w),Ie=ve.currentProgram.id+","+W+","+q,_e=ve.programVariants.get(Ie);return _e===void 0?(_e=_r(w,B,J),ve.programVariants.set(Ie,_e)):(ve.currentProgram=_e,ve.uniformsList=null,ve.outputColorSpace=W,ve.toneMapping=q),_e}function Oh(w){if(w.uniformsList===null){let B=w.currentProgram.getUniforms();w.uniformsList=hr.seqWithValue(B.seq,w.uniforms)}return w.uniformsList}function Bh(w,B){let J=Ge.get(w);J.outputColorSpace=B.outputColorSpace,J.batching=B.batching,J.batchingColor=B.batchingColor,J.instancing=B.instancing,J.instancingColor=B.instancingColor,J.instancingMorph=B.instancingMorph,J.skinning=B.skinning,J.morphTargets=B.morphTargets,J.morphNormals=B.morphNormals,J.morphColors=B.morphColors,J.morphTargetsCount=B.morphTargetsCount,J.numClippingPlanes=B.numClippingPlanes,J.numIntersection=B.numClipIntersection,J.vertexAlphas=B.vertexAlphas,J.vertexTangents=B.vertexTangents,J.toneMapping=B.toneMapping}function zf(w,B,J,W,q){B.isScene!==!0&&(B=Fn),Je.resetTextureUnits();let ve=B.fog,Ie=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?B.environment:null,_e=k===null?R.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:ht.workingColorSpace,we=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Ue=C.get(W.envMap||Ie,we),Ze=W.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,lt=!!J.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),De=!!J.morphAttributes.position,ct=!!J.morphAttributes.normal,Ht=!!J.morphAttributes.color,bt=hi;W.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(bt=R.toneMapping);let yt=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,ln=yt!==void 0?yt.length:0,Ne=Ge.get(W),mn=M.state.lights;if(_t===!0&&(Ut===!0||w!==V)){let It=w===V&&W.id===U;ee.setState(W,w,It)}let dt=!1,as=!1;W.version===Ne.__version?Ne.needsLights&&Ne.lightsStateVersion!==mn.state.version||q.isBatchedMesh&&Ne.batching===!1||!q.isBatchedMesh&&Ne.batching===!0||q.isBatchedMesh&&Ne.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Ne.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Ne.instancing===!1||!q.isInstancedMesh&&Ne.instancing===!0||q.isSkinnedMesh&&Ne.skinning===!1||!q.isSkinnedMesh&&Ne.skinning===!0||q.isInstancedMesh&&Ne.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Ne.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Ne.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Ne.instancingMorph===!1&&q.morphTexture!==null||Ne.envMap!==Ue||W.fog===!0&&Ne.fog!==ve||Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==ee.numPlanes||Ne.numIntersection!==ee.numIntersection)||Ne.vertexAlphas!==Ze||Ne.vertexTangents!==lt||Ne.morphTargets!==De||Ne.morphNormals!==ct||Ne.morphColors!==Ht||Ne.morphTargetsCount!==ln||Ne.numLightProbeGrids!==Fh(M.state.lightProbeGridArray)?dt=!0:(Ne.outputColorSpace!==_e||Ne.toneMapping!==bt)&&(as=!0):(dt=!0,Ne.__version=W.version);let cn=Ne.currentProgram;(dt===!0||as===!0)&&(cn=as===!0?Bf(W,B,q,_e,bt):_r(W,B,q),O&&W.isNodeMaterial&&O.onUpdateProgram(W,cn,Ne));let vo=!1,Oi=!1,ls=!1,ut=cn.getUniforms(),tn=Ne.uniforms;if(Me.useProgram(cn.program)&&(vo=!0,Oi=!0,ls=!0),W.id!==U&&(U=W.id,Oi=!0),vo||V!==w){Me.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),ut.setValue(H,"projectionMatrix",w.projectionMatrix),ut.setValue(H,"viewMatrix",w.matrixWorldInverse);let Zt=ut.map.cameraPosition;Zt!==void 0&&Zt.setValue(H,kt.setFromMatrixPosition(w.matrixWorld)),wt.logarithmicDepthBuffer&&ut.setValue(H,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&ut.setValue(H,"isOrthographic",w.isOrthographicCamera===!0),V!==w&&(V=w,Oi=!0,ls=!0)}if(Ne.needsLights&&(mn.state.sunShadowMap.length>0&&ut.setValue(H,"sunShadowMap",mn.state.sunShadowMap,Je),mn.state.directionalShadowMap.length>0&&ut.setValue(H,"directionalShadowMap",mn.state.directionalShadowMap,Je),mn.state.spotShadowMap.length>0&&ut.setValue(H,"spotShadowMap",mn.state.spotShadowMap,Je),mn.state.pointShadowMap.length>0&&ut.setValue(H,"pointShadowMap",mn.state.pointShadowMap,Je)),q.isSkinnedMesh){ut.setOptional(H,q,"bindMatrix"),ut.setOptional(H,q,"bindMatrixInverse");let It=q.skeleton;It&&(It.boneTexture===null&&It.computeBoneTexture(),ut.setValue(H,"boneTexture",It.boneTexture,Je))}q.isBatchedMesh&&(ut.setOptional(H,q,"batchingTexture"),ut.setValue(H,"batchingTexture",q._matricesTexture,Je),ut.setOptional(H,q,"batchingIdTexture"),ut.setValue(H,"batchingIdTexture",q._indirectTexture,Je),ut.setOptional(H,q,"batchingColorTexture"),q._colorsTexture!==null&&ut.setValue(H,"batchingColorTexture",q._colorsTexture,Je));let Yn=J.morphAttributes;if((Yn.position!==void 0||Yn.normal!==void 0||Yn.color!==void 0)&&ne.update(q,J,cn),(Oi||Ne.receiveShadow!==q.receiveShadow)&&(Ne.receiveShadow=q.receiveShadow,ut.setValue(H,"receiveShadow",q.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&B.environment!==null&&(tn.envMapIntensity.value=B.environmentIntensity),tn.dfgLUT!==void 0&&(tn.dfgLUT.value=Yg()),Oi){if(ut.setValue(H,"toneMappingExposure",R.toneMappingExposure),Ne.needsLights&&kf(tn,ls),ve&&W.fog===!0&&pe.refreshFogUniforms(tn,ve),pe.refreshMaterialUniforms(tn,W,ae,be,M.state.transmissionRenderTarget[w.id]),Ne.needsLights&&Ne.numLightProbeGrids>0){let It=v,Zt=0;for(let gi of M.state.lightProbeGridArray)gi.texture!==null&&(It.textures[Zt]=gi.texture,It.min[Zt]=gi.boundingBox.min,It.max[Zt]=gi.boundingBox.max,It.resolution[Zt]=gi.resolution,Zt++);for(let gi in It)It[gi].length=Zt;tn.probesSH.value=It.textures,tn.probesMin.value=It.min,tn.probesMax.value=It.max,tn.probesResolution.value=It.resolution}hr.upload(H,Oh(Ne),tn,Je)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(hr.upload(H,Oh(Ne),tn,Je),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&ut.setValue(H,"center",q.center),ut.setValue(H,"modelViewMatrix",q.modelViewMatrix),ut.setValue(H,"normalMatrix",q.normalMatrix),ut.setValue(H,"modelMatrix",q.matrixWorld),W.uniformsGroups!==void 0){let It=W.uniformsGroups;for(let Zt=0,gi=It.length;Zt<gi;Zt++){let kh=It[Zt];Be.update(kh,cn),Be.bind(kh,cn)}}return cn}function kf(w,B){w.ambientLightColor.needsUpdate=B,w.lightProbe.needsUpdate=B,w.sunLights.needsUpdate=B,w.sunLightShadows.needsUpdate=B,w.directionalLights.needsUpdate=B,w.directionalLightShadows.needsUpdate=B,w.pointLights.needsUpdate=B,w.pointLightShadows.needsUpdate=B,w.spotLights.needsUpdate=B,w.spotLightShadows.needsUpdate=B,w.rectAreaLights.needsUpdate=B,w.hemisphereLights.needsUpdate=B}function Hf(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(w,B,J){let W=Ge.get(w);W.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Ge.get(w.texture).__webglTexture=B,Ge.get(w.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:J,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,B){let J=Ge.get(w);J.__webglFramebuffer=B,J.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(w,B=0,J=0){k=w,A=B,P=J;let W=null,q=!1,ve=!1;if(w){let _e=Ge.get(w);if(_e.__useDefaultFramebuffer!==void 0){Me.bindFramebuffer(H.FRAMEBUFFER,_e.__webglFramebuffer),$.copy(w.viewport),ce.copy(w.scissor),Te=w.scissorTest,Me.viewport($),Me.scissor(ce),Me.setScissorTest(Te),U=-1;return}else if(_e.__webglFramebuffer===void 0)Je.setupRenderTarget(w);else if(_e.__hasExternalTextures)Je.rebindTextures(w,Ge.get(w.texture).__webglTexture,Ge.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Ze=w.depthTexture;if(_e.__boundDepthTexture!==Ze){if(Ze!==null&&Ge.has(Ze)&&(w.width!==Ze.image.width||w.height!==Ze.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Je.setupDepthRenderbuffer(w)}}let we=w.texture;(we.isData3DTexture||we.isDataArrayTexture||we.isCompressedArrayTexture)&&(ve=!0);let Ue=Ge.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ue[B])?W=Ue[B][J]:W=Ue[B],q=!0):w.samples>0&&Je.useMultisampledRTT(w)===!1?W=Ge.get(w).__webglMultisampledFramebuffer:Array.isArray(Ue)?W=Ue[J]:W=Ue,$.copy(w.viewport),ce.copy(w.scissor),Te=w.scissorTest}else $.copy(Re).multiplyScalar(ae).floor(),ce.copy(je).multiplyScalar(ae).floor(),Te=rt;if(J!==0&&(W=G),Me.bindFramebuffer(H.FRAMEBUFFER,W)&&Me.drawBuffers(w,W),Me.viewport($),Me.scissor(ce),Me.setScissorTest(Te),q){let _e=Ge.get(w.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+B,_e.__webglTexture,J)}else if(ve){let _e=B;for(let we=0;we<w.textures.length;we++){let Ue=Ge.get(w.textures[we]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+we,Ue.__webglTexture,J,_e)}}else if(w!==null&&J!==0){let _e=Ge.get(w.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,_e.__webglTexture,J)}U=-1};function zh(w){let B=Ge.get(w);return(B.__readFormat!==w.format||B.__readType!==w.type)&&(B.__readFormat=w.format,B.__readType=w.type,B.__formatReadable=wt.textureFormatReadable(w.format),B.__typeReadable=wt.textureTypeReadable(w.type)),B}this.readRenderTargetPixels=function(w,B,J,W,q,ve,Ie,_e=0){if(!(w&&w.isWebGLRenderTarget)){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let we=Ge.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ie!==void 0&&(we=we[Ie],Array.isArray(we)&&(we=we[0])),we){Me.bindFramebuffer(H.FRAMEBUFFER,we);try{let Ue=w.textures[_e],Ze=Ue.format,lt=Ue.type;w.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+_e);let De=zh(Ue);if(De.__formatReadable===!1){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(De.__typeReadable===!1){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=w.width-W&&J>=0&&J<=w.height-q&&H.readPixels(B,J,W,q,fe.convert(Ze),fe.convert(lt),ve)}finally{let Ue=k!==null?Ge.get(k).__webglFramebuffer:null;Me.bindFramebuffer(H.FRAMEBUFFER,Ue)}}},this.readRenderTargetPixelsAsync=async function(w,B,J,W,q,ve,Ie,_e=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=Ge.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ie!==void 0&&(we=we[Ie],Array.isArray(we)&&(we=we[0])),we)if(B>=0&&B<=w.width-W&&J>=0&&J<=w.height-q){Me.bindFramebuffer(H.FRAMEBUFFER,we);let Ue=w.textures[_e],Ze=Ue.format,lt=Ue.type;w.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+_e);let De=zh(Ue);if(De.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(De.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ct=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,ct),H.bufferData(H.PIXEL_PACK_BUFFER,ve.byteLength,H.STREAM_READ),H.readPixels(B,J,W,q,fe.convert(Ze),fe.convert(lt),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null);let Ht=k!==null?Ge.get(k).__webglFramebuffer:null;Me.bindFramebuffer(H.FRAMEBUFFER,Ht);let bt=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await sd(H,bt,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,ct),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,ve),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(ct),H.deleteSync(bt),ve}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,B=null,J=0){let W=Math.pow(2,-J),q=Math.floor(w.image.width*W),ve=Math.floor(w.image.height*W),Ie=B!==null?B.x:0,_e=B!==null?B.y:0;Je.setTexture2D(w,0),H.copyTexSubImage2D(H.TEXTURE_2D,J,0,0,Ie,_e,q,ve),Me.unbindTexture()},this.copyTextureToTexture=function(w,B,J=null,W=null,q=0,ve=0){let Ie,_e,we,Ue,Ze,lt,De,ct,Ht,bt=w.isCompressedTexture?w.mipmaps[ve]:w.image;if(J!==null)Ie=J.max.x-J.min.x,_e=J.max.y-J.min.y,we=J.isBox3?J.max.z-J.min.z:1,Ue=J.min.x,Ze=J.min.y,lt=J.isBox3?J.min.z:0;else{let ut=Math.pow(2,-q);Ie=Math.floor(bt.width*ut),_e=Math.floor(bt.height*ut),w.isDataArrayTexture?we=bt.depth:w.isData3DTexture?we=Math.floor(bt.depth*ut):we=1,Ue=0,Ze=0,lt=0}W!==null?(De=W.x,ct=W.y,Ht=W.z):(De=0,ct=0,Ht=0);let yt=fe.convert(B.format),ln=fe.convert(B.type),Ne;B.isData3DTexture?(Je.setTexture3D(B,0),Ne=H.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Je.setTexture2DArray(B,0),Ne=H.TEXTURE_2D_ARRAY):(Je.setTexture2D(B,0),Ne=H.TEXTURE_2D),Me.activeTexture(H.TEXTURE0),Me.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,B.flipY),Me.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),Me.pixelStorei(H.UNPACK_ALIGNMENT,B.unpackAlignment);let mn=Me.getParameter(H.UNPACK_ROW_LENGTH),dt=Me.getParameter(H.UNPACK_IMAGE_HEIGHT),as=Me.getParameter(H.UNPACK_SKIP_PIXELS),cn=Me.getParameter(H.UNPACK_SKIP_ROWS),vo=Me.getParameter(H.UNPACK_SKIP_IMAGES);Me.pixelStorei(H.UNPACK_ROW_LENGTH,bt.width),Me.pixelStorei(H.UNPACK_IMAGE_HEIGHT,bt.height),Me.pixelStorei(H.UNPACK_SKIP_PIXELS,Ue),Me.pixelStorei(H.UNPACK_SKIP_ROWS,Ze),Me.pixelStorei(H.UNPACK_SKIP_IMAGES,lt);let Oi=w.isDataArrayTexture||w.isData3DTexture,ls=B.isDataArrayTexture||B.isData3DTexture;if(w.isDepthTexture){let ut=Ge.get(w),tn=Ge.get(B),Yn=Ge.get(ut.__renderTarget),It=Ge.get(tn.__renderTarget);Me.bindFramebuffer(H.READ_FRAMEBUFFER,Yn.__webglFramebuffer),Me.bindFramebuffer(H.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let Zt=0;Zt<we;Zt++)Oi&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Ge.get(w).__webglTexture,q,lt+Zt),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Ge.get(B).__webglTexture,ve,Ht+Zt)),H.blitFramebuffer(Ue,Ze,Ue+Ie,Ze+_e,De,ct,De+Ie,ct+_e,H.DEPTH_BUFFER_BIT,H.NEAREST);Me.bindFramebuffer(H.READ_FRAMEBUFFER,null),Me.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(q!==0||w.isRenderTargetTexture||Ge.has(w)){let ut=Ge.get(w),tn=Ge.get(B);Me.bindFramebuffer(H.READ_FRAMEBUFFER,L),Me.bindFramebuffer(H.DRAW_FRAMEBUFFER,z);for(let Yn=0;Yn<we;Yn++)Oi?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,ut.__webglTexture,q,lt+Yn):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,ut.__webglTexture,q),ls?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,tn.__webglTexture,ve,Ht+Yn):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,tn.__webglTexture,ve),q!==0?H.blitFramebuffer(Ue,Ze,Ue+Ie,Ze+_e,De,ct,De+Ie,ct+_e,H.COLOR_BUFFER_BIT,H.NEAREST):ls?H.copyTexSubImage3D(Ne,ve,De,ct,Ht+Yn,Ue,Ze,Ie,_e):H.copyTexSubImage2D(Ne,ve,De,ct,Ue,Ze,Ie,_e);Me.bindFramebuffer(H.READ_FRAMEBUFFER,null),Me.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else ls?w.isDataTexture||w.isData3DTexture?H.texSubImage3D(Ne,ve,De,ct,Ht,Ie,_e,we,yt,ln,bt.data):B.isCompressedArrayTexture?H.compressedTexSubImage3D(Ne,ve,De,ct,Ht,Ie,_e,we,yt,bt.data):H.texSubImage3D(Ne,ve,De,ct,Ht,Ie,_e,we,yt,ln,bt):w.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,ve,De,ct,Ie,_e,yt,ln,bt.data):w.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,ve,De,ct,bt.width,bt.height,yt,bt.data):H.texSubImage2D(H.TEXTURE_2D,ve,De,ct,Ie,_e,yt,ln,bt);Me.pixelStorei(H.UNPACK_ROW_LENGTH,mn),Me.pixelStorei(H.UNPACK_IMAGE_HEIGHT,dt),Me.pixelStorei(H.UNPACK_SKIP_PIXELS,as),Me.pixelStorei(H.UNPACK_SKIP_ROWS,cn),Me.pixelStorei(H.UNPACK_SKIP_IMAGES,vo),ve===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&H.generateMipmap(Ne),Me.unbindTexture()},this.initRenderTarget=function(w){Ge.get(w).__webglFramebuffer===void 0&&Je.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Je.setTextureCube(w,0):w.isData3DTexture?Je.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Je.setTexture2DArray(w,0):Je.setTexture2D(w,0),Me.unbindTexture()},this.resetState=function(){A=0,P=0,k=null,Me.reset(),me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ht._getDrawingBufferColorSpace(e),t.unpackColorSpace=ht._getUnpackColorSpace()}};var $g=i=>i<=.04045?i/12.92:((i+.055)/1.055)**2.4,Jg=i=>i<=.0031308?i*12.92:1.055*i**.4166666666666667-.055,Jd=i=>{let[e,t,n,s,r,o,a,l,c]=i,f=e*(r*c-o*l)-t*(s*c-o*a)+n*(s*l-r*a);return[r*c-o*l,n*l-t*c,t*o-n*r,o*a-s*c,e*c-n*a,n*s-e*o,s*l-r*a,t*a-e*l,e*r-t*s].map(u=>u/f)},$d=(i,e)=>[i[0]*e[0]+i[1]*e[1]+i[2]*e[2],i[3]*e[0]+i[4]*e[1]+i[5]*e[2],i[6]*e[0]+i[7]*e[1]+i[8]*e[2]],Zg=[.59719,.35458,.04823,.076,.90834,.01566,.0284,.13383,.83777],Kg=[1.60475,-.53108,-.07367,-.10208,1.10813,-.00605,-.00327,-.07276,1.07602],jg=Jd(Zg),Qg=Jd(Kg),e3=[1.93,1.72,1.6];function t3(i){if(Array.isArray(i))return i;let e=parseInt(i.slice(1),16);return[e>>16,e>>8&255,e&255]}function n3(i){let t=$d(Qg,t3(i).map(n=>$g(n/255))).map(n=>Math.min(Math.max(n,0),.985)).map(n=>{let s=1-.983729*n,r=.0245786-.432951*n,o=-(90537e-9+.238081*n);return(-r+Math.sqrt(Math.max(r*r-4*s*o,0)))/(2*s)});return $d(jg,t).map(n=>Math.max(n,0)*.6)}var pn=i=>n3(i).map((e,t)=>Math.min(Math.max(e/e3[t],6e-4),.97)),re=(i,e=1)=>{let t=pn(i).map(n=>Math.round(Jg(n)*255));return`rgba(${t[0]},${t[1]},${t[2]},${e})`};var B4=new N(.32,1,.7).normalize(),ji=.34,Qi={value:Array.from({length:160},()=>new N)};function Zd(i,e){let t=new El({canvas:i,antialias:!0,powerPreference:"high-performance"});return t.outputColorSpace=Lt,t.toneMapping=Kr,t.toneMappingExposure=1,t.shadowMap.enabled=!0,t.shadowMap.type=Es,t.shadowMap.autoUpdate=!1,t}function Kd(i){let e=new ps,t=new Vn(10,48,32);e.add(new Oe(t,new dn({side:rn,vertexShader:"varying vec3 d; void main(){ d=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`varying vec3 d; void main(){ vec3 n=normalize(d); float y=n.y;
      vec3 c=mix(vec3(.30,.235,.20),vec3(.62,.56,.55),smoothstep(-.05,.35,y)); c=mix(c,vec3(1.25,1.2,1.22),smoothstep(.35,.95,y));
      c=mix(c,vec3(.17,.115,.085),smoothstep(.0,-.35,y));
      float k=smoothstep(.86,.95,dot(n,normalize(vec3(.32,1.,.70)))); c+=k*vec3(3.4,3.1,2.8);
      float w=smoothstep(.55,.75,n.x)*smoothstep(.05,.2,y)*smoothstep(.75,.55,y); c+=w*vec3(.75,.72,.78);
      gl_FragColor=vec4(c,1.); }`})));let n=new ur(i),s=n.fromScene(e,.02);return n.dispose(),t.dispose(),s.texture}function jd(i,e,t={}){let n=new Vt({map:i,vertexColors:!0,roughness:1,metalness:1,envMap:e,envMapIntensity:ji,shadowSide:bn,...t});return n.onBeforeCompile=s=>{s.uniforms.uE=Qi,s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 aq; varying vec3 vq; varying vec3 vE; uniform vec3 uE[160];`).replace("#include <begin_vertex>",`#include <begin_vertex>
vq=aq; int ei=int(aq.z+.5); vE=ei>0?uE[ei]:vec3(0.);`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vq; varying vec3 vE;`).replace("#include <roughnessmap_fragment>","float roughnessFactor=vq.x;").replace("#include <metalnessmap_fragment>","float metalnessFactor=vq.y;").replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=vE;`)},n}var Al=class{constructor(){this.R=[],this.key=new Map}put(e,t,n,s={}){if(s.key&&this.key.has(s.key))return this.key.get(s.key);let r={w:e,d:t,draw:n,k:s.k||1,x:0,y:0,W:0,H:0};return this.R.push(r),s.key&&this.key.set(s.key,r),r}layout(e,t){let s=48,r=0,o=48;for(let a of this.sorted){let l=Math.ceil(a.w*t*a.k)+6,c=Math.ceil(a.d*t*a.k)+6;if(l>e||(s+l>e&&(s=0,r+=o,o=0),r+c>e))return!1;a.px=s+3,a.py=r+3,a.pw=l-6,a.ph=c-6,s+=l,o=Math.max(o,c)}return!0}pack(e,t=18){this.sorted=[...this.R].sort((r,o)=>o.d*o.k-r.d*r.k);let n=1,s=t;if(!this.layout(e,s)){for(let r=0;r<14;r++){let o=(n+s)/2;this.layout(e,o)?n=o:s=o}this.layout(e,n),s=n}this.scale=s,this.size=e,this.canvas=document.createElement("canvas"),this.canvas.width=this.canvas.height=e,this.ctx=this.canvas.getContext("2d"),this.ctx.fillStyle="#fff",this.ctx.fillRect(0,0,48,48);for(let r of this.R)r.x=r.px/e,r.y=1-r.py/e,r.W=r.pw/e,r.H=-r.ph/e}*paint(){let e=this.ctx,t=3;for(let n of this.sorted)e.save(),e.beginPath(),e.rect(n.px-t,n.py-t,n.pw+2*t,n.ph+2*t),e.clip(),e.translate(n.px,n.py),e.scale(n.pw/n.w,n.ph/n.d),n.draw(e,n.w,n.d),e.restore(),yield}},i3='"JetBrains Mono"';function te(i,e,t,n,s,r={}){i.save(),i.translate(t,n),r.rot&&i.rotate(r.rot);let o=s/100;i.scale(o*(r.sx||1),o),i.font=`${r.i?"italic ":""}${r.w||800} 100px ${r.font||i3}`,i.textAlign=r.al||"center",i.textBaseline=r.base||"middle",r.sp&&(i.letterSpacing=r.sp+"px"),i.fillStyle=r.col||"#fff",i.fillText(e,0,r.base?0:6),i.restore()}function Li(i,e,t,n,s,r){i.beginPath(),i.roundRect(e,t,n,s,r)}function Bt(i,e,t,n,s){i.fillStyle=s,i.beginPath(),i.arc(e,t,n,0,7),i.fill()}function gt(i,e,t,n,s){i.strokeStyle=n,i.lineWidth=t,i.lineJoin=i.lineCap="round",i.beginPath(),e.forEach((r,o)=>o?i.lineTo(r[0],r[1]):i.moveTo(r[0],r[1])),s&&i.closePath(),i.stroke()}function pr(i){let e=i*2654435761>>>0||1;return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var oe=(i,e=.62,t=0,n=0)=>({c:t?Array.isArray(i)?i:pn(i):pn(i),r:e,m:t,e:n});var st=(i=.55,e=0,t=0)=>({c:[1,1,1],r:i,m:e,e:t}),gh=(i,e)=>[i[1]*e[2]-i[2]*e[1],i[2]*e[0]-i[0]*e[2],i[0]*e[1]-i[1]*e[0]],xh=i=>{let e=Math.hypot(i[0],i[1],i[2])||1;return[i[0]/e,i[1]/e,i[2]/e]},fr=(i,e)=>[i[0]-e[0],i[1]-e[1],i[2]-e[2]],es=class i{constructor(e){this.at=e,this.p=[],this.n=[],this.c=[],this.q=[],this.R=[],this.t=[],this.i=[],this.k=0,this.M=new mt,this.S=[]}push(e=0,t=0,n=0,s=0,r=0,o=0){return this.S.push(this.M.clone()),this.M.multiply(new mt().makeRotationFromEuler(new In(r,s,o,"YXZ")).setPosition(e,t,n)),this}pop(){return this.M=this.S.pop(),this}at_(e,t,n,s,r){return this.push(e,t,n,...Array.isArray(s)?s:[s]),r(this),this.pop()}v(e,t,n,s,r,o,a,l,c,f){let u=this.M.elements;return this.p.push(u[0]*e+u[4]*t+u[8]*n+u[12],u[1]*e+u[5]*t+u[9]*n+u[13],u[2]*e+u[6]*t+u[10]*n+u[14]),this.n.push(u[0]*s+u[4]*r+u[8]*o,u[1]*s+u[5]*r+u[9]*o,u[2]*s+u[6]*r+u[10]*o),this.c.push(a.c[0],a.c[1],a.c[2]),this.q.push(a.r,a.m,a.e),this.R.push(l||null),this.t.push(c||0,f||0),this.k++}tri(e,t,n){this.i.push(e,t,n)}quad(e,t,n,s){s=s||xh(gh(fr(e[1],e[0]),fr(e[2],e[0])));let r=[[0,0],[0,1],[1,1],[1,0]],o=e.map((a,l)=>this.v(a[0],a[1],a[2],s[0],s[1],s[2],n?{...t,c:n.keep?t.c:[1,1,1]}:t,n,...r[l]));this.i.push(o[0],o[1],o[2],o[0],o[2],o[3])}box(e,t,n,s,r,o,a,l={}){let c=e-s/2,f=e+s/2,u=t,d=t+r,m=n-o/2,p=n+o/2;return this.quad([[c,d,m],[c,d,p],[f,d,p],[f,d,m]],l.mt||a,l.top),this.quad([[c,d,p],[c,u,p],[f,u,p],[f,d,p]],l.mf||a,l.front),this.quad([[f,d,p],[f,u,p],[f,u,m],[f,d,m]],a,l.right),this.quad([[c,d,m],[c,u,m],[c,u,p],[c,d,p]],a,l.left),this.quad([[f,d,m],[f,u,m],[c,u,m],[c,d,m]],a,l.back),l.bot&&this.quad([[c,u,p],[c,u,m],[f,u,m],[f,u,p]],a),this}static ring(e,t,n,s){n=Math.max(Math.min(n,e/2-1e-4,t/2-1e-4),1e-4);let r=[];for(let[o,a,l]of[[e/2-n,t/2-n,0],[-e/2+n,t/2-n,1],[-e/2+n,-t/2+n,2],[e/2-n,-t/2+n,3]])for(let c=0;c<=s;c++){let f=(l+c/s)*Math.PI/2;r.push([o+n*Math.cos(f),a+n*Math.sin(f),Math.cos(f),Math.sin(f)])}return r}slab(e,t,n,s,r,o,a,l,c={}){let f=c.n||4,u=c.b||0,d=c.side||l,m=c.bs||2,p=[];if(u)for(let x=0;x<=m;x++){let M=x/m*Math.PI/2;p.push([u*(1-Math.sin(M)),r-u+u*Math.cos(M),Math.cos(M),Math.sin(M)])}let h=(u?[...p.map(x=>[x[0],x[1],x[2],x[3]]),...c.bb===0?[[0,0,0,1]]:[[0,u,0,1],[u*.6,0,-.7,.7]]]:[[0,r,0,1],[0,0,0,1]]).map(([x,M,_,E])=>i.ring(s-2*x,o-2*x,Math.max(a-x,.01),f).map(I=>this.v(e+I[0],t+M,n+I[1],I[2]*E,_,I[3]*E,d)));for(let x=0;x+1<h.length;x++){let M=h[x],_=h[x+1],E=M.length;for(let I=0;I<E;I++){let R=(I+1)%E;this.i.push(M[I],M[R],_[I],M[R],_[R],_[I])}}let g=i.ring(s-2*u,o-2*u,Math.max(a-u,.01),f),S=c.top?{...l,c:c.top.keep?l.c:[1,1,1]}:c.mt||l,b=this.v(e,t+r,n,0,1,0,S,c.top,.5,.5),v=g.map(x=>this.v(e+x[0],t+r,n+x[1],0,1,0,S,c.top,x[0]/s+.5,x[1]/o+.5));for(let x=0;x<v.length;x++)this.i.push(b,v[(x+1)%v.length],v[x]);return this}prism(e,t,n,s,r={}){let o=h=>new Fe(h[0],h[1]),a=e.map(o),l=(r.holes||[]).map(h=>h.map(o));Ms.isClockWise(a)&&a.reverse(),l.forEach(h=>{Ms.isClockWise(h)||h.reverse()});let c=Ms.triangulateShape(a,l),f=[a,...l].flat(),u=r.uv||(()=>{let h=a.map(S=>S.x),g=a.map(S=>S.y);return[Math.min(...h),Math.min(...g),Math.max(...h),Math.max(...g)]})(),d=r.top?{...s,c:[1,1,1]}:r.mt||s,m=f.map(h=>this.v(h.x,t+n,h.y,0,1,0,d,r.top,(h.x-u[0])/(u[2]-u[0]),(h.y-u[1])/(u[3]-u[1])));if(c.forEach(h=>this.i.push(m[h[0]],m[h[2]],m[h[1]])),r.bot){let h=f.map(g=>this.v(g.x,t,g.y,0,-1,0,s));c.forEach(g=>this.i.push(h[g[0]],h[g[1]],h[g[2]]))}let p=r.side||s,y=Math.cos(r.crease??.6);for(let h of[a,...l]){let g=h.length,S=h.map((b,v)=>{let x=h[(v+1)%g],M=x.x-b.x,_=x.y-b.y,E=Math.hypot(M,_)||1;return[_/E,-M/E]});for(let b=0;b<g;b++){let v=(b+1)%g,x=S[(b+g-1)%g],M=S[b],_=S[v],E=(z,A)=>{if(z[0]*A[0]+z[1]*A[1]<y)return M;let P=Math.hypot(z[0]+A[0],z[1]+A[1])||1;return[(z[0]+A[0])/P,(z[1]+A[1])/P]},I=E(x,M),R=E(M,_),D=this.v(h[b].x,t+n,h[b].y,I[0],0,I[1],p),O=this.v(h[b].x,t,h[b].y,I[0],0,I[1],p),G=this.v(h[v].x,t,h[v].y,R[0],0,R[1],p),L=this.v(h[v].x,t+n,h[v].y,R[0],0,R[1],p);this.i.push(D,G,O,D,L,G)}}return this}lathe(e,t,n,s,r,o={}){let a=o.seg||24,l=Math.cos(o.crease??.62),c=s.length-1,f=[];for(let d=0;d<c;d++){let m=s[d+1][0]-s[d][0],p=s[d+1][1]-s[d][1],y=Math.hypot(m,p)||1;f.push([-p/y,m/y])}let u=(d,m)=>{let p=Math.hypot(d[0]+m[0],d[1]+m[1])||1;return[(d[0]+m[0])/p,(d[1]+m[1])/p]};for(let d=0;d<c;d++){let m=f[d],p=d&&!o.flat&&f[d-1][0]*m[0]+f[d-1][1]*m[1]>l?u(f[d-1],m):m,y=d<c-1&&!o.flat&&f[d+1][0]*m[0]+f[d+1][1]*m[1]>l?u(m,f[d+1]):m,h=o.m&&o.m[d]||r,g=o.top&&d===0?o.top:null,S=g?{...h,c:g.keep?h.c:[1,1,1]}:h,b=[],v=[],x=g?s[1][0]:1;for(let M=0;M<=a;M++){let _=(o.flat,0),E=M/a*2*Math.PI+(o.a0||0),I=Math.cos(E),R=Math.sin(E),D=(O,G)=>this.v(e+O[0]*I,t+O[1],n+O[0]*R,I*G[0],G[1],R*G[0],S,g,.5+O[0]/x/2*I,.5+O[0]/x/2*R);b.push(D(s[d],p)),v.push(D(s[d+1],y))}for(let M=0;M<a;M++)s[d][0]>1e-5&&this.i.push(b[M],b[M+1],v[M]),s[d+1][0]>1e-5&&this.i.push(b[M+1],v[M+1],v[M])}return this}cyl(e,t,n,s,r,o,a={}){let l=a.b||0,c=a.r2??s;return this.lathe(e,t,n,l?[[0,r],[s-l,r],[s-l*.3,r-l*.3],[s,r-l],[c,0]]:[[0,r],[s,r],[c,0]],o,{crease:.3,...a})}facet(e,t,n,s,r,o,a={}){for(let l=0;l+1<s.length;l++)for(let c=0;c<r;c++){let f=(y,h)=>{let g=h/r*2*Math.PI+(a.a0||0);return[e+y[0]*Math.cos(g),t+y[1],n+y[0]*Math.sin(g)]},u=f(s[l],c),d=f(s[l],c+1),m=f(s[l+1],c+1),p=f(s[l+1],c);if(s[l][0]<1e-5){let y=xh(gh(fr(m,u),fr(p,u))),h=[u,m,p].map(g=>this.v(...g,...y,o));this.i.push(...h)}else if(s[l+1][0]<1e-5){let y=xh(gh(fr(d,u),fr(p,u))),h=[u,d,p].map(g=>this.v(...g,...y,o));this.i.push(...h)}else this.quad([u,d,m,p],o)}return this}tube(e,t,n,s={}){let r=s.seg||8,o=s.raw?null:new ci(e.map(u=>new N(...u)),!1,"centripetal"),a=s.n||e.length*6,l=o?o.getPoints(a):e.map(u=>new N(...u)),c=_h(l),f=[];l.forEach((u,d)=>{let m=[];for(let p=0;p<=r;p++){let y=p/r*2*Math.PI,h=Math.cos(y),g=Math.sin(y),S=c.n[d],b=c.b[d],v=S.x*h+b.x*g,x=S.y*h+b.y*g,M=S.z*h+b.z*g,_=typeof t=="function"?t(d/(l.length-1)):t;m.push(this.v(u.x+v*_,u.y+x*_,u.z+M*_,v,x,M,s.mf?s.mf(d/(l.length-1)):n))}f.push(m)});for(let u=0;u+1<f.length;u++)for(let d=0;d<r;d++)this.i.push(f[u][d],f[u][d+1],f[u+1][d],f[u][d+1],f[u+1][d+1],f[u+1][d]);if(s.cap)for(let[u,d]of[[0,-1],[l.length-1,1]]){let m=c.t[u],p=typeof t=="function"?t(u?1:0):t,y=this.v(l[u].x,l[u].y,l[u].z,m.x*d,m.y*d,m.z*d,n),h=[];for(let g=0;g<=r;g++){let S=g/r*2*Math.PI,b=c.n[u],v=c.b[u];h.push(this.v(l[u].x+p*(b.x*Math.cos(S)+v.x*Math.sin(S)),l[u].y+p*(b.y*Math.cos(S)+v.y*Math.sin(S)),l[u].z+p*(b.z*Math.cos(S)+v.z*Math.sin(S)),m.x*d,m.y*d,m.z*d,n))}for(let g=0;g<r;g++)d>0?this.i.push(y,h[g],h[g+1]):this.i.push(y,h[g+1],h[g])}return this}arc(e,t,n,s,r,o,a,l,c=32){let f=[];for(let u=0;u<=c;u++){let d=o+(a-o)*u/c,m=Math.cos(d),p=Math.sin(d);f.push(this.v(e+s*m,t,n+s*p,0,1,0,l),this.v(e+r*m,t,n+r*p,0,1,0,l))}for(let u=0;u<c;u++){let d=u*2;this.i.push(f[d],f[d+3],f[d+1],f[d],f[d+2],f[d+3])}return this}build(){let e=new Rt,t=this.at,n=new Float32Array(this.k*2),s=24/t.size;for(let r=0;r<this.k;r++){let o=this.R[r];o?(n[2*r]=o.x+this.t[2*r]*o.W,n[2*r+1]=o.y+this.t[2*r+1]*o.H):(n[2*r]=s,n[2*r+1]=1-s)}return e.setAttribute("position",new Xe(this.p,3)),e.setAttribute("normal",new Xe(this.n,3)),e.setAttribute("color",new Xe(this.c,3)),e.setAttribute("aq",new Xe(this.q,3)),e.setAttribute("uv",new _n(n,2)),e.setIndex(this.k>65535?new gs(this.i,1):new ms(this.i,1)),this.p=this.n=this.c=this.q=this.R=this.t=this.i=null,e}};function _h(i){let e=i.map((r,o)=>i[Math.min(o+1,i.length-1)].clone().sub(i[Math.max(o-1,0)]).normalize()),t=[],n=[],s=Math.abs(e[0].y)>.9?new N(1,0,0):new N(0,1,0);t[0]=s.sub(e[0].clone().multiplyScalar(s.dot(e[0]))).normalize();for(let r=0;r<i.length;r++)r&&(t[r]=t[r-1].clone().sub(e[r].clone().multiplyScalar(t[r-1].dot(e[r]))).normalize()),n[r]=e[r].clone().cross(t[r]);return{t:e,n:t,b:n}}var Yt={u0:-15,u1:765,v0:-55,v1:465,t:2},Qd=(i,e={})=>{let t=new Kn(i);return t.colorSpace=Lt,t.anisotropy=8,Object.assign(t,e)},ef=(i,e)=>Object.assign(document.createElement("canvas"),{width:i,height:e});function s3(i){let e=Yt.u1-Yt.u0,t=Yt.v1-Yt.v0,n=ef(i,Math.round(i*t/e)),s=n.getContext("2d"),r=i/e,o=pr(12);s.fillStyle=re([128,87,213]),s.fillRect(0,0,n.width,n.height),s.scale(r,r),s.translate(-Yt.u0,-Yt.v0);for(let f=0;f<560;f++){let u=Yt.u0+o()*e,d=Yt.v0+o()*t,m=4+o()**1.6*17;s.fillStyle=o()<.5?`rgba(190,150,255,${.014+o()*.022})`:`rgba(28,8,120,${.018+o()*.03})`,s.beginPath(),s.arc(u,d,m,0,7),s.fill()}let a="rgba(214,190,246,.55)",l="rgba(205,176,246,.24)";for(let f=0;f<=750;f+=5)gt(s,[[f,450],[f,450+(f%50===0?5:f%10===0?3.2:2)]],f%50===0?.55:.42,a);for(let f=-40;f<=450;f+=5)gt(s,[[750,f],[750+(f%50===0?5:f%10===0?3.2:2),f]],f%50===0?.55:.42,a);for(let f=0;f<=750;f+=50)te(s,String((750-f)/10),f,460.2,3.9,{col:"rgba(222,203,248,.86)"});for(let f=0;f<=450;f+=50)te(s,String((450-f)/10),760.2,f,3.9,{col:"rgba(222,203,248,.86)",rot:-Math.PI/2});te(s,"1 SQUARE = 10 MM",0,-48.8,4.1,{col:"rgba(222,203,248,.8)",al:"left"}),te(s,"PG-12 BENCH \xB7 SELF HEALING \xB7 780 \xD7 520",748,-48.8,3.95,{col:"rgba(222,203,248,.8)",al:"right"}),s.setLineDash([3.4,2.6]),s.lineCap="butt";let c=(f,u)=>{s.strokeStyle=l,s.lineWidth=.24,s.beginPath(),s.moveTo(...f),s.lineTo(...u),s.stroke()};c([750,-40],[260,450]),c([750,-40],[750-490/Math.tan(Math.PI/3),450]),c([0,-40],[490,450]),c([0,-40],[490/Math.tan(Math.PI/3),450]),s.setLineDash([]),s.strokeStyle=a,s.lineWidth=.42;for(let f of[40,60])s.beginPath(),s.arc(0,450,f,-Math.PI/2,0),s.stroke();for(let f=0;f<=90;f+=5){let u=f*Math.PI/180,d=f%45===0?50:f%15===0?53:56;gt(s,[[d*Math.cos(u),450-d*Math.sin(u)],[60*Math.cos(u),450-60*Math.sin(u)]],.42,a)}return n}function r3(i,e){let t=ef(i,e),n=t.getContext("2d"),s=pr(5),r=i/2048,o=0,a=0;for(;o<e;){let l=(118+s()*46)*r*1.6,c=(s()-.5)*7;n.fillStyle=re([236+c,222+c,200+c]),n.fillRect(0,o,i,l+1),n.save(),n.beginPath(),n.rect(0,o,i,l),n.clip();for(let f=0;f<95;f++){let u=o+s()*l,d=-s()*i*.5,m=i*(.25+s()*1.2),p=(s()-.5)*9*r,y=s()<.24;n.strokeStyle=y?`rgba(172,116,62,${.13+s()*.24})`:s()<.55?`rgba(196,150,98,${.07+s()*.12})`:`rgba(255,246,228,${.1+s()*.2})`,n.lineWidth=(y?.7+s()*2:1+s()*7)*r,n.beginPath(),n.moveTo(d,u),n.bezierCurveTo(d+m*.3,u+p,d+m*.6,u-p,d+m,u+p*.4),n.stroke()}n.restore(),n.strokeStyle="rgba(150,104,62,.34)",n.lineWidth=1.1*r,n.beginPath(),n.moveTo(0,o),n.lineTo(i,o),n.stroke(),o+=l,a++}return t}function tf(i,e,t){let n=Qd(r3(t?1024:2048,t?1024:2048),{wrapS:fs,wrapT:fs}),s=new sn(3840,2560);s.rotateX(-Math.PI/2),n.repeat.set(3,2);let r=new Oe(s,new Vt({map:n,roughness:.62,metalness:0,envMap:e,envMapIntensity:ji}));r.position.set(375,-Yt.t-.02,205),r.receiveShadow=!0,i.add(r);let o=Yt.u1-Yt.u0,a=Yt.v1-Yt.v0,l=(Yt.u0+Yt.u1)/2,c=(Yt.v0+Yt.v1)/2,f={c:pn([44,22,96]),r:.8,m:0,e:0},u=new es({size:1}),d={x:0,y:1,W:1,H:-1};u.slab(l,-Yt.t,c,o,Yt.t,a,12,{c:[1,1,1],r:.7,m:0,e:0},{top:d,side:f,n:10});let m=u.build(),p=new Vt({map:Qd(s3(t?2048:3584)),vertexColors:!0,roughness:.72,metalness:0,envMap:e,envMapIntensity:ji});p.onBeforeCompile=v=>{v.uniforms.cA={value:new N(...pn([157,116,236]))},v.uniforms.cB={value:new N(...pn([213,179,255]))},v.vertexShader=v.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vP=position;`),v.fragmentShader=v.fragmentShader.replace("#include <common>",`#include <common>
      varying vec3 vP; uniform vec3 cA,cB;
      float cov(float d,float w,float h){ return clamp((min(d+.5*w,h)-max(d-.5*w,-h))/w,0.,1.); }`).replace("#include <color_fragment>",`#include <color_fragment>
      if(vP.y>-.01){ vec2 P=vP.xz, w=max(fwidth(P),vec2(1e-4)); float on=step(-.3,P.x)*step(P.x,750.3)*step(-40.3,P.y)*step(P.y,450.3);
        vec2 a=abs(fract(P/10.+.5)-.5)*10., b=abs(fract(P/50.+.5)-.5)*50.;
        float t=max(cov(a.x,w.x,.2),cov(a.y,w.y,.2)), k=max(cov(b.x,w.x,.33),cov(b.y,w.y,.33));
        diffuseColor.rgb=mix(diffuseColor.rgb,cA,t*on*.92); diffuseColor.rgb=mix(diffuseColor.rgb,cB,k*on); }`)};let y=new Oe(m,p);y.receiveShadow=!0,i.add(y);let h=new es({size:1}),g={c:pn([36,34,35]),r:.55,m:0,e:0},S={c:pn([184,152,114]),r:.42,m:.55,e:0};h.cyl(-84,-2,355,27,4.2,g,{seg:36,b:.4}),h.cyl(-84,2.2,355,18.5,36,S,{seg:36}),h.cyl(-84,38.2,355,27,4.2,g,{seg:36,b:.4}),h.cyl(-84,42.4,355,8.5,.2,{c:pn([16,14,14]),r:.8,m:0,e:0},{seg:20}),h.push(610,3.2,460,-.18,0,Math.PI/2),h.cyl(0,-48,0,6.2,56,{c:pn([66,118,224]),r:.42,m:0,e:0},{seg:18,b:1.5}),h.cyl(0,8,0,2,64,{c:[.68,.65,.62],r:.3,m:.85,e:0},{seg:14}),h.pop();let b=new Oe(h.build(),new Vt({vertexColors:!0,roughness:.55,metalness:.15,envMap:e,envMapIntensity:ji,shadowSide:bn}));return b.castShadow=b.receiveShadow=!0,i.add(b),{table:r,mat:y,props:b}}var yh=[],Ae=(i,e,t,n,s,r={})=>yh.push({id:i,name:e,u:t,v:n,build:s,...r});var Y=3.7,Wn=Math.PI,K={black:oe([41,39,39],.62),ic:oe([44,43,43],.55),rubber:oe([34,31,32],.82),house:oe([37,35,35],.65),gloss:oe([28,26,28],.36),gold:{c:[.56,.34,.12],r:.38,m:.55,e:0},pin:{c:[.38,.27,.11],r:.42,m:.5,e:0},leg:{c:[.62,.6,.57],r:.42,m:.35,e:0},steel:{c:[.62,.58,.54],r:.34,m:.85,e:0},silver:{c:[.66,.63,.6],r:.36,m:.6,e:0},alu:{c:[.6,.575,.55],r:.42,m:.7,e:0},tin:{c:[.6,.58,.55],r:.4,m:.45,e:0},white:oe([240,236,232],.6),cream:oe([232,220,180],.55),tan:oe([206,164,112],.6),blueT:oe([78,134,224],.5),blueP:oe([66,118,216],.5),greenT:oe([92,190,100],.5),yellow:oe([246,214,78],.5),red:oe([238,66,58],.5),dark:oe([22,20,22],.7),slot:oe([14,12,12],.8)},He={blue:{c:[84,140,226],side:[70,126,214],ln:[176,210,250]},green:{c:[80,172,104],side:[66,156,86],ln:[160,224,172]},red:{c:[238,76,72],side:[226,60,56],ln:[252,156,148]},violet:{c:[132,64,190],side:[112,50,168],ln:[204,150,236]},black:{c:[46,43,43],side:[38,35,35],ln:[112,108,106]},navy:{c:[34,72,160],side:[28,62,146],ln:[90,130,210]}},Ce="rgba(255,255,255,.93)";function co(i,e,t,n=2.4,s=1.25,r=[232,219,176]){Bt(i,e,t,n,re(r)),Bt(i,e,t,s,re([38,32,32]))}function o3(i,e,t,n,s=1,r=Math.round(e*t/34),o){let a=pr(s+7),[l,c,f,u]=o||[-e/2+1,-t/2+1,e/2-1,t/2-1],d=()=>[l+a()*(f-l),c+a()*(u-c)],m=Math.hypot(f-l,u-c);i.save(),i.beginPath(),i.rect(l,c,f-l,u-c),i.clip();for(let p=0;p<r;p++){let y=d(),h=d();Math.hypot(y[0]-h[0],y[1]-h[1])>m*.62&&(h=[(y[0]+h[0])/2,(y[1]+h[1])/2]);let g=.2+a()*.24,S=re(n.ln,.2+a()*.42);if(a()<.62)gt(i,[y,h],g,S);else{let b=Math.min(Math.abs(h[0]-y[0]),Math.abs(h[1]-y[1]))*(.3+a()*.7);gt(i,[y,[y[0]+Math.sign(h[0]-y[0])*b,y[1]+Math.sign(h[1]-y[1])*b],h],g,S)}}for(let p=0;p<r*.42;p++){let y=d();i.strokeStyle=re(n.ln,.75),i.lineWidth=.26,i.beginPath(),i.arc(y[0],y[1],.44,0,7),i.stroke(),Bt(i,y[0],y[1],.24,re([36,34,40],.8))}i.restore()}function vh(i,e,t=2.1,n=1.9){for(let s of e)i.cyl(s[0],0,s[1],s[2]||n,t,K.rubber,{seg:14})}function Ve(i,e,t,n,s={}){let r=s.y??Y,o=s.t??1.6,a=s.x||0,l=s.z||0,c=i.at.put(e,t,f=>{f.fillStyle=re(n.c),f.fillRect(-2,-2,e+4,t+4),f.translate(e/2,t/2),s.n!==0&&o3(f,e,t,n,s.seed,s.n,s.web),s.under&&s.under(f,e,t),(s.holes||[]).forEach(u=>co(f,u[0],u[1],u[2],u[3])),s.draw&&s.draw(f,e,t)},{k:s.k});if(s.poly?i.push(a,0,l).prism(s.poly,r-o,o,st(.48),{top:c,side:oe(n.side,.5),uv:[-e/2,-t/2,e/2,t/2],holes:s.cut}).pop():i.slab(a,r-o,l,e,o,t,s.rc??1.2,st(.48),{top:c,side:oe(n.side,.5)}),s.feet!==0){let f=s.feet||[[-e/2+2,-t/2+2],[e/2-2,-t/2+2],[-e/2+2,t/2-2],[e/2-2,t/2-2]];i.push(a,0,l),vh(i,f,r-o,s.fr),i.pop()}return c}function on(i,e,t,n,s,r,o={}){for(let a=0;a<n;a++){let l=e+s*a,c=t+r*a;o.r?co(i,l,c,o.r,o.h||o.r*.5):(i.fillStyle=re([238,232,220],.95),i.fillRect(l-(o.w||.5),c-(o.d||.4),2*(o.w||.5),2*(o.d||.4)))}}function tt(i,e,t,n,s="x",r={}){let a=r.y??Y,l=n*2.54,c=r.rows||1,f=r.h??2.5,u=r.up??6;i.push(e,a,t,s==="z"?-Wn/2:0),i.slab(0,0,0,l,f,c*2.54,.45,K.black,{b:.25,n:1,bs:1});for(let d=0;d<c;d++)for(let m=0;m<n;m++)r.skip&&r.skip(m,d)||a3(i,(m-(n-1)/2)*2.54,f-.1,(d-(c-1)/2)*2.54,u);i.pop()}function a3(i,e,t,n,s,r=.66){let o=r/2,a=o*.45,l=t+s,c=l-.7,f=K.pin,u=(p,y)=>i.quad([p[0],p[1],y[1],y[0]],f),d=[[-o,o],[o,o],[o,-o],[-o,-o]].map(p=>[e+p[0],n+p[1]]),m=[[-a,a],[a,a],[a,-a],[-a,-a]].map(p=>[e+p[0],n+p[1]]);for(let p=0;p<4;p++){let y=(p+1)%4;u([[d[p][0],c,d[p][1]],[d[p][0],t,d[p][1]]],[[d[y][0],c,d[y][1]],[d[y][0],t,d[y][1]]]),u([[m[p][0],l,m[p][1]],[d[p][0],c,d[p][1]]],[[m[y][0],l,m[y][1]],[d[y][0],c,d[y][1]]])}i.quad([[m[3][0],l,m[3][1]],[m[0][0],l,m[0][1]],[m[1][0],l,m[1][1]],[m[2][0],l,m[2][1]]],f)}function zt(i,e,t,n,s,r={}){let a=r.y??Y,l={"+z":0,"-z":Wn,"+x":Wn/2,"-x":-Wn/2}[s],c=r.len??7.2;i.push(e,a,t,l),i.slab(0,0,0,n*2.54,2.6,2.5,.35,K.black,{b:.2,n:1,bs:1});for(let f=0;f<n;f++)i.box((f-(n-1)/2)*2.54,1,1.2+c/2,.66,.66,c,K.pin);i.pop()}function ho(i,e,t,n,s="x",r={}){let a=r.y??Y,l=r.h??8.4,c=n*2.54+.4;i.push(e,a,t,s==="z"?-Wn/2:0);let f=i.at.put(c,2.6,u=>{u.fillStyle=re([50,48,47]),u.fillRect(-1,-1,c+2,5);for(let d=0;d<n;d++)u.fillStyle=re([18,15,15]),u.fillRect(.2+2.54*(d+.5)-.62,.68,1.24,1.24)},{key:"sock"+n});i.slab(0,0,0,c,l,2.6,.25,K.black,{top:f,n:1}),i.pop()}function qe(i,e,t,n,s,r=1.6,o={}){let a=o.y??Y,l=a+(o.gap??.15),c=o.legs||0,f=o.legsx||0,u=i.at.put(n,s,d=>{d.fillStyle=re([50,49,49]),d.fillRect(-1,-1,n+2,s+2),d.translate(n/2,s/2),o.tr&&d.rotate(o.tr);let m=o.tr?s:n;o.dot!==0&&Bt(d,-m/2+Math.min(n,s)*.16,(o.tr?n:s)/2-Math.min(n,s)*.16,Math.min(n,s)*.055,re([92,90,88])),(o.t||[]).forEach((p,y,h)=>te(d,p[0],0,(y-(h.length-1)/2)*(o.lh||p[1]*1.25)+(o.dy||0),p[1],{col:p[2]||"rgba(232,230,226,.95)",w:p[3]||800}))});i.at_(e,0,t,o.rot||0,()=>{i.slab(0,l,0,n,r,s,.12,st(.46),{top:u,side:K.ic,b:.14,n:1,bs:1});let d=o.lw||.42,m=.24,p=o.ext??1,y=l+r*.45,h=(S,b,v,x)=>{let M=Math.abs(v);i.box(S+v*p*.35,y,b+x*p*.35,M?p*.7:d,m,M?d:p*.7,K.leg),i.box(S+v*p*.62,a+.02,b+x*p*.62,M?m:d,y-a+m-.02,M?d:m,K.leg),i.box(S+v*(p*.85),a+.02,b+x*(p*.85),M?p*.5:d,m*.8,M?d:p*.5,K.leg)},g=(S,b)=>b*(o.fill||.84)/Math.max(S-1,1);for(let S=0;S<c;S++){let b=(S-(c-1)/2)*(o.p||g(c,n));h(b,s/2,0,1),h(b,-s/2,0,-1)}for(let S=0;S<f;S++){let b=(S-(f-1)/2)*(o.p||g(f,s));h(n/2,b,1,0),h(-n/2,b,-1,0)}})}function Di(i,e,t,n,s={}){let o=s.y??9,a=n*2.54+(s.over??.6),l=s.d||6.4,c=s.h||3.3,f=s.row||7.62,u=i.at.put(a,l,d=>{d.fillStyle=re([49,48,48]),d.fillRect(-1,-1,a+2,l+2),d.translate(a/2,l/2),d.strokeStyle=re([30,29,29]),d.lineWidth=.35,d.beginPath(),d.arc(-a/2,0,1.1,-Wn/2,Wn/2),d.stroke(),Bt(d,-a/2+2.1,l/2-1.5,.42,re([84,82,80])),(s.t||[]).forEach((m,p,y)=>te(d,m[0],0,(p-(y.length-1)/2)*(s.lh||m[1]*1.3),m[1],{col:"rgba(232,230,226,.95)"}))});i.at_(e,0,t,s.rot||0,()=>{i.slab(0,o+.5,0,a,c,l,.1,st(.46),{top:u,side:K.ic,b:.3,n:1,bs:1});for(let d=0;d<n;d++)for(let m of[-1,1]){let p=(d-(n-1)/2)*2.54;i.box(p,o+.5+c*.42,m*(l/2+(f-l)/4),1.3,.3,(f-l)/2+.3,K.leg),i.box(p,o-.2,m*f/2,1.3,c*.42+1,.3,K.leg)}})}var nf={c:[206,164,112],r:[44,42,42],w:[226,222,214],y:[240,196,70],b:[70,130,230],g:[120,220,150],o:[226,120,70]},sf={};for(let i in nf)sf[i]=oe(nf[i],.55);var l3=oe([226,214,190],.4);function Pe(i,e,t,n="c",s={}){let r=s.w||1.9,o=s.d||1.15,a=s.h||(n==="r"?.55:.95),l=s.y??Y;i.push(e,l,t,s.rot||0),i.box(0,0,0,r*.56,a,o,sf[n]);for(let c of[-1,1])i.box(c*r*.39,0,0,r*.22,a*1.03,o*1.02,l3);i.pop()}function pi(i,e,t,n,s,r,o,a={}){let l=pr(o+31),c=a.k||"cccrrrw",f=[],u=0;for(;f.length<e&&u++<e*14;){let d=t+l()*(s-t),m=n+l()*(r-n);f.some(p=>Math.hypot(p[0]-d,p[1]-m)<2.5)||(a.no||[]).some(p=>d>p[0]-1.2&&d<p[2]+1.2&&m>p[1]-1.2&&m<p[3]+1.2)||(f.push([d,m]),Pe(i,d,m,c[Math.floor(l()*c.length)],{rot:l()<.5?0:Wn/2,w:1.5+l()*.8,d:.9+l()*.4,y:a.y}))}}function Mn(i,e,t,n,s,r={}){let o=r.y??Y,a=i.at.put(2*n,2*n,l=>{l.fillStyle=re([186,184,180]),l.fillRect(-1,-1,2*n+2,2*n+2),l.translate(n,n),l.strokeStyle=re([120,116,112]),l.lineWidth=n*.09,l.beginPath(),l.moveTo(-n*.72,0),l.lineTo(n*.72,0),l.moveTo(0,-n*.72),l.lineTo(0,n*.72),l.stroke()},{key:"cap"+n,k:.8});if(i.lathe(e,o,t,[[0,s],[n*.86,s],[n*.93,s+.12],[n,s-.35],[n,.9],[n*.95,.65],[n,.4],[n,0]],r.m||oe([46,44,46],.5),{seg:22,top:a,crease:.5}),r.st!==0)for(let l=0;l<1;l++){let c=r.a??.9;i.at_(e,0,t,-c,()=>i.box(n+.02,o+1.2,0,.05,s-2,n*.7,oe([206,204,200],.5)))}}function Nn(i,e,t,n,s,r,o,a={}){let l=a.y??Y,c=i.at.put(n,s,f=>{f.fillStyle=re([204,202,198]),f.fillRect(-1,-1,n+2,s+2),te(f,o,n/2,s/2,a.h||s*.44,{col:"rgba(74,70,70,.9)"})});i.at_(e,0,t,a.rot||0,()=>{i.slab(0,l,0,n+.7,.5,s+.7,s/2,K.silver,{n:7}),i.slab(0,l+.4,0,n,r-.4,s,s/2,st(.36,.35),{top:c,side:K.steel,b:.4,n:7})})}function Xn(i,e,t,n,s={}){let r=s.p||5.08,o=s.y??Y,a=n*r,l=s.h||10,c=s.d||7.8,f=s.m||K.blueT;i.at_(e,0,t,s.rot||0,()=>{i.box(0,o,0,a,l*.56,c,f);let u=-c/2+.4,d=c/2-1.6,m=o+l*.56,p=o+l;i.quad([[-a/2,p,u],[-a/2,p,d],[a/2,p,d],[a/2,p,u]],f),i.quad([[-a/2,p,d],[-a/2,m,c/2],[a/2,m,c/2],[a/2,p,d]],f),i.quad([[a/2,p,u],[a/2,m,-c/2],[-a/2,m,-c/2],[-a/2,p,u]],f);for(let y of[-1,1]){let h=y*a/2,g=[[h,p,u],[h,m,-c/2],[h,m,c/2],[h,p,d]];i.quad(y>0?[g[3],g[2],g[1],g[0]]:g,f)}for(let y=0;y<n;y++){let h=(y-(n-1)/2)*r;bh(i,h,p,(u+d)/2,r*.33),i.box(h,o+.7,c/2-.02,r*.62,l*.4,.05,K.slot)}})}function bh(i,e,t,n,s,r={}){let o=i.at.put(2*s,2*s,a=>{a.fillStyle=re([196,193,188]),a.fillRect(-1,-1,2*s+2,2*s+2),a.translate(s,s),a.rotate(r.a??.25),a.fillStyle=re([44,40,38]),a.fillRect(-s*.8,-s*.15,s*1.6,s*.3),r.x&&a.fillRect(-s*.15,-s*.8,s*.3,s*1.6)},{key:`scr${s.toFixed(2)}${r.a??""}${r.x||""}`});i.lathe(e,t,n,[[0,.12],[s,.12],[s,-.1]],K.silver,{seg:18,top:o})}function wn(i,e,t,n=6,s={}){let r=s.y??Y,o=s.h||n*.58;i.slab(e,r,t,n,o,n,.3,s.m||K.silver,{b:.15,n:1,bs:1});for(let[a,l]of[[-1,-1],[1,-1],[1,1],[-1,1]])i.cyl(e+a*n*.37,r+o,t+l*n*.37,n*.06,.12,K.black,{seg:8});i.cyl(e,r+o,t,n*.29,s.up||n*.26,s.c||K.black,{seg:16,b:.12})}function Rl(i,e,t,n,s,r,o={}){let a=o.y??Y;i.slab(e,a,t,n,r,s,.2,o.m||K.blueP,{b:.15,n:1,bs:1});let l=o.r||Math.min(n,s)*.34;i.lathe(e+(o.sx||0),a+r,t+(o.sz||0),[[0,.35],[l,.35],[l,0]],K.white,{seg:18}),i.box(e+(o.sx||0),a+r+.36,t+(o.sz||0),l*.24,.02,l*1.5,K.slot)}function Cl(i,e,t,n,s,r=0,o=2.5,a={}){let l={...oe(s,.22),e:r};if(i.lathe(e,t,n,[[0,o*3.3],[o*.38,o*3.22],[o*.7,o*3],[o*.92,o*2.68],[o,o*2.3],[o,.9],[o*1.16,.9],[o*1.16,0],[0,0]],l,{seg:20,crease:.7}),a.legs)for(let c of[-1,1])i.box(e+c*1.27,t-a.legs,n,.5,a.legs,.5,K.leg)}var c3={k:[40,36,36],n:[140,78,40],r:[226,60,56],o:[240,140,50],y:[240,214,70],g:[80,170,90],b:[70,110,220],v:[150,90,200],e:[150,146,142],w:[240,238,234],d:[206,166,80]};function uo(i,e,t,n,s,r={}){let o=r.L||6.2,a=r.r||1.05,l=t[0]-e[0],c=t[1]-e[1],f=Math.hypot(l,c),u=Math.atan2(-c,l),d=oe(r.c||[214,226,222],.45),m=[[-.5,.5],[-.47,.86],[-.4,1],[-.24,1],[-.2,.86],[.2,.86],[.24,1],[.4,1],[.47,.86],[.5,.5]];i.push((e[0]+t[0])/2,n,(e[1]+t[1])/2,u),i.push(0,a,0,0,0,-Wn/2);let p=[-.32,-.12,.02,.16,.32],y=[],h=[],g=b=>{for(let v=1;v<m.length;v++)if(b<=m[v][0])return m[v-1][1]+(m[v][1]-m[v-1][1])*(b-m[v-1][0])/(m[v][0]-m[v-1][0]);return .5},S=[...new Set([...m.map(b=>b[0]),...p.slice(0,s.length).flatMap(b=>[b-.045,b+.045])])].sort((b,v)=>v-b);S.forEach((b,v)=>{if(y.push([a*g(b),b*o]),v){let x=(b+S[v-1])/2,M=p.findIndex((_,E)=>E<s.length&&Math.abs(_-x)<.045);h.push(M>=0?oe(c3[s[M]],.45):d)}}),i.lathe(0,0,0,[[0,o*.5],...y,[0,-o*.5]],d,{seg:12,m:[d,...h,d],crease:.9}),i.pop();for(let b of[-1,1]){let v=b*o/2,x=b*f/2;i.tube([[v,a,0],[x-b*.6,a,0],[x-b*.12,a-.25,0],[x,a-1,0],[x,-(r.down||.6),0]],.27,K.leg,{seg:6,n:12})}i.pop()}function Sn(i,e,t,n,s,r,o,a={}){let l={"+z":0,"-z":Wn,"+x":Wn/2,"-x":-Wn/2}[n],c=a.y??Y;i.push(e,c,t,l),i.slab(0,0,0,s,r,o,.12,a.m||K.steel,{b:.35,n:1,bs:2}),i.box(0,r*.2,o/2,s*.78,r*.6,.06,K.slot),a.tongue&&i.box(0,r*.44,o/2+.01,s*.5,r*.16,.06,K.white),i.pop()}function Et(i,e,t,n,s,r){return i.at.put(e,t,o=>{o.fillStyle=re(n),o.fillRect(-1,-1,e+2,t+2),o.translate(e/2,t/2),s(o,e,t)},r)}var Il={},Pl=1,h3={r:[255,120,110],g:[150,240,160],b:[130,170,255],y:[255,230,130],o:[255,180,110],w:[240,238,234]},Mh=class{constructor(e,t){Object.assign(this,{id:e.id,name:e.name,u:e.u,v:e.v}),this.atlas=t,this.root=new at,this.root.position.set(e.u,0,e.v),this.geos=[],this.screens={},this.movers={},this.at=[0,6,0],this.pts={},this.g=this.geo(this.root)}geo(e){let t=new es(this.atlas);return this.geos.push([t,e]),t}ch(e,t=1){Il[e]=Pl;let n=Pl;return Pl+=t,n}led(e,t,n,s,r,o={}){let a=this.ch(e),l={...oe(h3[r],.35),e:a};return(o.g||this.g).box(t,n,s,o.w||1.7,o.h||.75,o.d||1,l),a}anchor(e,t,n){this.at=[e,t,n]}point(e,t,n,s){this.pts[e]=[t,n,s]}mover(e,t,n,s,r,o){let a=new at;return a.position.set(t,n,s),(o||this.root).add(a),this.movers[e]=a,r(this.geo(a),a),a}screen(e,t,n,s,r,o,a={}){this.screens[e]={x:t,y:n,z:s,w:r,d:o,...a}}};function*rf(i,e,t){let n=new Al,s=[];for(let c of yh){let f=new Mh(c,n);c.build(f.g,f),s.push(f),yield}n.pack(t.atlas),yield;for(let c of n.paint())yield;let r=new Kn(n.canvas);r.colorSpace=Lt,r.anisotropy=t.aniso;let o=jd(r,e),a=0,l=0;for(let c of s){for(let[f,u]of c.geos){if(!f.k)continue;let d=f.build();a+=d.index.count/3,l+=d.attributes.position.count;let m=new Oe(d,o);m.castShadow=m.receiveShadow=!0,m.userData.part=c,u.add(m)}c.geos=null,i.add(c.root),yield}return{parts:s,by:Object.fromEntries(s.map(c=>[c.id,c])),atlas:n,material:o,tri:a,ver:l,channels:Pl}}var Ni={wires:[["#fa5643",1.35,[[32.47,19.5,14.23],[32.47,23.5,14.23],[31.59,37.36,33.24],[29.48,41.27,61.67],[25.98,37.36,89.96],[23.12,23.5,108.77],[23.12,19.5,108.77]]],["#372d2e",1.35,[[35.01,19.5,14.07],[35.01,23.5,14.07],[35.63,35.29,30.04],[35.38,38.62,53.93],[33.03,35.29,77.7],[30.67,23.5,93.51],[30.67,19.5,93.51]]],["#efda65",1.35,[[37.26,19.5,14.33],[37.26,23.5,14.33],[36.82,32.4,33.34],[37.49,34.91,61.76],[40.49,32.4,90.04],[43.38,23.5,108.83],[43.38,19.5,108.83]]],["#3a63cd",1.35,[[40.8,19.5,14.71],[40.8,23.5,14.71],[43.34,33.64,33.46],[46.35,36.5,61.65],[47.96,33.64,89.95],[48.51,23.5,108.86],[48.51,19.5,108.86]]],["#5fce7a",1.35,[[42.63,19.5,14.17],[42.63,23.5,14.17],[46.07,35.94,29.89],[49.79,39.45,53.62],[50.99,35.94,77.61],[50.84,23.5,93.7],[50.84,19.5,93.7]]],["#f68434",1.35,[[45.2,19.5,14.27],[45.2,23.5,14.27],[45.11,35.09,33.24],[45.97,38.36,61.62],[48.61,35.09,89.9],[51.04,23.5,108.71],[51.04,19.5,108.71]]],["#f3e9e9",1.35,[[47.61,19.5,13.93],[47.61,23.5,13.93],[48.29,37.8,29.85],[48.9,41.83,53.73],[48.77,37.8,77.61],[48.41,23.5,93.54],[48.41,19.5,93.54]]],["#372d2e",1.35,[[25.63,19.5,108.76],[25.63,23.5,108.76],[31.38,35.83,113.93],[40,39.31,121.68],[48.62,35.83,129.42],[54.37,23.5,134.59],[54.37,19.5,134.59]]],["#fa5643",1.35,[[30.79,19.5,108.67],[30.79,23.5,108.67],[35.91,36.94,114.02],[43.7,40.73,121.95],[51.66,36.94,129.7],[57.03,23.5,134.8],[57.03,19.5,134.8]]],["#5fce7a",1.35,[[43.21,19.5,93.74],[43.21,23.5,93.74],[46.92,34.5,101.76],[52.14,37.6,113.93],[56.72,34.5,126.35],[59.54,23.5,134.73],[59.54,19.5,134.73]]],["#3a63cd",1.35,[[33.52,19.5,93.89],[33.52,23.5,93.89],[33.65,41.89,118.71],[33.88,47.08,155.95],[34.2,41.89,193.19],[34.44,23.5,218.01],[34.44,19.5,218.01]]],["#efda65",1.35,[[35.87,19.5,93.71],[35.87,23.5,93.71],[36.53,44.54,118.6],[36.36,50.47,155.9],[34.15,44.54,193.14],[31.9,23.5,217.94],[31.9,19.5,217.94]]],["#84492a",1.35,[[28.23,19.5,93.49],[28.23,23.5,93.49],[31.61,48.05,132.52],[35.37,54.98,191.14],[36.81,48.05,249.85],[36.89,23.5,289.03],[36.89,19.5,289.03]]],["#fa5643",1.35,[[26.75,19.5,218.38],[26.75,23.5,218.38],[28.61,39.68,232.17],[31.92,44.24,252.77],[36.14,39.68,273.2],[39.31,23.5,286.75],[39.31,19.5,286.75]]],["#372d2e",1.35,[[29.23,19.5,218.33],[29.23,23.5,218.33],[31.85,38.3,231.76],[34.87,42.48,251.99],[36.29,38.3,272.41],[36.62,23.5,286.08],[36.62,19.5,286.08]]],["#372d2e",1.35,[[36.65,19.5,276.37],[36.65,23.5,276.37],[66.44,47.1,274.07],[111.11,53.76,272.79],[155.71,47.1,275.33],[185.43,23.5,278.47],[185.43,19.5,278.47]]],["#efda65",1.35,[[42.15,19.5,276.13],[42.15,23.5,276.13],[64.8,44.51,272.4],[98.72,50.43,266.52],[132.55,44.51,260.14],[155.07,23.5,255.7],[155.07,19.5,255.7]]],["#3a63cd",1.35,[[44.46,19.5,276.49],[44.46,23.5,276.49],[67.82,42.31,270.44],[103.12,47.61,262.86],[138.89,42.31,257.93],[162.91,23.5,255.64],[162.91,19.5,255.64]]],["#f68434",1.35,[[46.89,19.5,276.41],[46.89,23.5,276.41],[75.11,39.55,272.16],[117.46,44.08,265.88],[159.84,39.55,259.78],[188.1,23.5,255.77],[188.1,19.5,255.77]]],["#f68434",1.05,[[41.9,19.39,325.52],[41.9,23.25,325.52],[55.43,32.07,339.88],[75.16,34.56,361.89],[93.9,32.07,384.74],[106.03,3.86,400.3],[100.93,3.86,400.3]]],["#fa5643",1.05,[[39.35,19.44,325.44],[39.35,23.38,325.44],[51.4,31.37,341.76],[70.49,33.62,365.34],[91.35,31.37,387.38],[105.93,3.87,401.48],[100.91,3.87,401.48]]],["#84492a",1.05,[[36.85,19.47,325.43],[36.85,23.44,325.43],[52.26,30.73,339.51],[74.12,32.79,361.75],[93.79,30.73,385.96],[106.06,3.9,402.85],[100.95,3.9,402.85]]],["#f68434",1.05,[[41.95,19.47,327.91],[41.95,23.44,327.91],[43.09,33.83,342.38],[44.15,36.76,364.09],[44.11,33.83,385.83],[43.66,3.9,400.33],[38.82,3.9,400.33]]],["#fa5643",1.05,[[39.38,19.47,327.93],[39.38,23.43,327.93],[40.44,33.02,342.65],[41.86,35.72,364.73],[42.99,33.02,386.83],[43.64,3.89,401.57],[38.82,3.89,401.57]]],["#84492a",1.05,[[36.87,19.48,327.91],[36.87,23.46,327.91],[39.29,32.47,342.8],[42.07,35.01,365.22],[43.39,32.47,387.77],[43.71,3.9,402.86],[38.85,3.9,402.86]]],["#fa5643",1.7,[[36.64,7.65,239.41],[36.64,7.65,245.32],[32.19,30.69,246.66],[25.52,32.79,248.69],[18.85,30.69,250.73],[14.41,23.26,252.1],[14.41,19.38,252.1]]],["#fa5643",1.7,[[31.7,6.2,239.5],[31.7,6.2,245.5],[38.64,13.24,257.8],[49.05,15,276.25],[59.46,13.24,294.7],[66.4,7,307],[59.4,7,307]]],["#372d2e",1.7,[[14,19.5,255.1],[14,23.5,255.1],[23.2,32.08,267.36],[37.7,34.5,285.12],[53.44,32.08,301.8],[64.4,7,312.5],[58.4,7,312.5]]],["#372d2e",1.35,[[118.86,19.3,223.41],[118.86,23.3,223.41],[132.59,38.68,229.06],[152.88,43.02,238.2],[172.66,38.68,248.39],[185.64,23.3,255.62],[185.64,19.3,255.62]]],["#fa5643",1.35,[[121.4,19.3,223.41],[121.4,23.3,223.41],[135.38,44.57,233.66],[155.84,50.57,249.68],[175.46,44.57,266.72],[188.2,23.3,278.49],[188.2,19.3,278.49]]],["#efda65",1.35,[[123.94,19.3,223.41],[123.94,23.3,223.41],[131.78,33.83,230.41],[143.9,36.8,240.45],[156.6,33.83,249.74],[165.32,23.3,255.62],[165.32,19.3,255.62]]],["#5fce7a",1.35,[[126.48,19.3,223.41],[126.48,23.3,223.41],[132.15,31.95,229.49],[140.29,34.39,238.91],[147.84,31.95,248.82],[152.62,23.3,255.62],[152.62,19.3,255.62]]],["#f68434",1.35,[[129.02,19.3,223.41],[129.02,23.3,223.41],[137.39,35.83,229.12],[149.44,39.36,238.3],[160.69,35.83,248.45],[167.86,23.3,255.62],[167.86,19.3,255.62]]],["#a349d6",1.35,[[131.56,19.3,223.41],[131.56,23.3,223.41],[139.38,37.71,229.78],[151.07,41.77,239.41],[162.69,37.71,249.11],[170.4,23.3,255.62],[170.4,19.3,255.62]]],["#a5e6f0",1.35,[[124.81,19.3,160.34],[124.81,23.3,160.34],[132.65,43.17,180.3],[145.91,48.77,209.48],[161.53,43.17,237.46],[172.94,23.3,255.62],[172.94,19.3,255.62]]],["#3a63cd",1.35,[[124.81,19.3,162.88],[124.81,23.3,162.88],[134.72,45.55,181.55],[149.78,51.82,209.45],[165.13,45.55,237.19],[175.48,23.3,255.62],[175.48,19.3,255.62]]],["#efda65",1.35,[[133.91,4.87,87.21],[133.91,4.87,91.21],[129.38,38.2,102.65],[122.31,42.4,119.68],[114.76,38.2,136.5],[109.54,23.3,147.63],[109.54,19.3,147.63]]],["#3a63cd",1.35,[[136.45,4.87,87.21],[136.45,4.87,91.21],[130.49,35.52,101.7],[122.04,38.97,117.68],[114.35,35.52,134.03],[109.54,23.3,145.09],[109.54,19.3,145.09]]],["#f68434",1.35,[[138.99,4.87,87.21],[138.99,4.87,91.21],[132.14,33.3,98.21],[122.66,36.12,109.31],[114.47,33.3,121.39],[109.54,23.3,129.85],[109.54,19.3,129.85]]],["#372d2e",1.35,[[141.53,4.87,87.21],[141.53,4.87,91.21],[134.32,31.9,104.67],[124.19,34.33,125.15],[115.13,31.9,146.14],[109.54,23.3,160.33],[109.54,19.3,160.33]]],["#f3e9e9",1.35,[[171.09,4.87,51.33],[167.09,4.87,51.33],[158.65,44.57,71.61],[145.97,50.56,102.03],[133.28,44.57,132.45],[124.81,23.3,152.72],[124.81,19.3,152.72]]],["#f85a93",1.35,[[171.09,4.87,53.87],[167.09,4.87,53.87],[160.22,42.02,73.82],[148.59,47.3,103.18],[134.85,42.02,131.61],[124.81,23.3,150.18],[124.81,19.3,150.18]]],["#fa5643",1.35,[[171.09,4.87,56.41],[167.09,4.87,56.41],[153.91,39.5,75.2],[135.52,44.07,104.2],[119.37,39.5,134.51],[109.54,23.3,155.25],[109.54,19.3,155.25]]],["#372d2e",1.35,[[171.09,4.87,58.95],[167.09,4.87,58.95],[157.3,37.03,77.62],[143.72,40.9,106.13],[131.93,37.03,135.41],[124.81,23.3,155.26],[124.81,19.3,155.26]]],["#f3e9e9",1.35,[[185.56,19.3,119.4],[185.56,23.3,119.4],[208.68,51.82,131.48],[243.57,58.96,149.16],[278.81,51.82,166.15],[302.44,26.5,177.19],[302.44,22.5,177.19]]],["#fa5643",1.35,[[185.56,19.3,121.94],[185.56,23.3,121.94],[198.53,45.42,136.61],[218.62,50.76,157.98],[239.73,45.42,178.35],[254.23,26.5,191.5],[254.23,22.5,191.5]]],["#372d2e",1.35,[[185.56,19.3,124.48],[185.56,23.3,124.48],[198.11,49.21,138.63],[217.93,55.61,158.82],[239.32,49.21,177.32],[254.23,26.5,188.96],[254.23,22.5,188.96]]],["#5fce7a",1.35,[[232.25,1.7,196.89],[237.02,3.6,200.71],[250.19,42.99,200.13],[269.87,47.64,198.62],[289.44,42.99,196.06],[302.44,26.5,193.92],[302.44,22.5,193.92]]],["#fa5643",1.35,[[229.86,1.7,199.44],[233.97,3.6,203.96],[237.6,38.04,198.11],[243.4,41.3,189.6],[249.76,38.04,181.49],[254.23,26.5,176.26],[254.23,22.5,176.26]]],["#372d2e",1.35,[[227.07,1.7,201.59],[230.4,3.6,206.71],[244.08,46.69,198.28],[265.21,52.38,186.89],[287.3,46.69,177.52],[302.44,26.5,172.11],[302.44,22.5,172.11]]],["#a349d6",1.35,[[170.42,19.3,278.49],[170.42,23.3,278.49],[177.24,43.92,304.16],[185.74,49.73,342.98],[191.48,43.92,382.31],[194.16,23.3,408.73],[194.16,19.3,408.73]]],["#3d3237",1.35,[[252.42,6.78,81.9],[252.42,6.78,77.9],[267.24,46.53,95.93],[290.74,52.49,121.67],[316.24,46.53,145.31],[334.08,25.4,160.2],[334.08,21.4,160.2]]],["#feb55b",1.35,[[254.96,6.78,81.9],[254.96,6.78,77.9],[256.31,45.65,98.61],[257.07,50.96,129.65],[255.79,45.65,160.68],[254.08,26.85,181.36],[254.08,22.85,181.36]]],["#f5e180",1.35,[[257.5,6.78,81.9],[257.5,6.78,77.9],[253.78,54.36,104.1],[250.73,62.12,143.46],[251.73,54.36,182.94],[254.08,26.85,209.3],[254.08,22.85,209.3]]],["#6289e7",1.35,[[260.04,6.78,81.9],[260.04,6.78,77.9],[255.76,51.82,103.52],[251.92,58.86,142.08],[252.19,51.82,180.84],[254.08,26.85,206.76],[254.08,22.85,206.76]]],["#9a633f",1.35,[[245.78,4.33,69.8],[245.78,4.33,73.8],[265.5,41.01,92.34],[294.63,45.41,120.58],[323.05,41.01,149.51],[341.7,25.4,169.09],[341.7,21.4,169.09]]],["#fd6255",1.35,[[248.32,4.33,69.8],[248.32,4.33,73.8],[270.28,42.69,91.07],[301.75,47.57,118.46],[330.88,42.69,148.24],[349.32,25.4,169.09],[349.32,21.4,169.09]]],["#fcb45e",1.35,[[250.86,4.33,69.8],[250.86,4.33,73.8],[270.06,43.26,92.84],[298.85,48.3,121.41],[327.62,43.26,150.01],[346.78,25.4,169.09],[346.78,21.4,169.09]]],["#fae083",1.35,[[253.4,4.33,69.8],[253.4,4.33,73.8],[271.85,45.02,94.64],[300.98,50.56,124.42],[332.45,45.02,151.82],[354.4,25.4,169.09],[354.4,21.4,169.09]]],["#7fd38a",1.35,[[255.94,4.33,69.8],[255.94,4.33,73.8],[271.44,46.32,93.81],[295.65,52.22,123.04],[321.38,46.32,150.99],[339.16,25.4,169.09],[339.16,21.4,169.09]]],["#6d8eed",1.35,[[258.48,4.33,69.8],[258.48,4.33,73.8],[279.49,47.76,94.22],[312.03,54.07,123.72],[346.19,47.76,151.4],[369.64,25.4,169.09],[369.64,21.4,169.09]]],["#c366e8",1.35,[[261.02,4.33,69.8],[261.02,4.33,73.8],[286.18,48.94,90.62],[322.33,55.58,117.71],[355.93,48.94,147.79],[377.26,25.4,169.09],[377.26,21.4,169.09]]],["#d1c8cf",1.35,[[263.56,4.33,69.8],[263.56,4.33,73.8],[284,50.4,94.86],[316.15,57.45,124.79],[350.7,50.4,152.04],[374.72,25.4,169.09],[374.72,21.4,169.09]]],["#32292d",1.35,[[268.64,4.33,69.8],[268.64,4.33,73.8],[282.92,38.88,89.9],[302.92,42.69,115.03],[320.66,38.88,141.74],[331.54,25.4,160.2],[331.54,21.4,160.2]]],["#fc6054",1.35,[[254.08,22.85,183.9],[254.08,26.85,183.9],[269.23,45.57,178.41],[292.24,50.85,171.22],[315.7,45.57,165.71],[331.54,25.4,162.74],[331.54,21.4,162.74]]],["#3d373a",1.35,[[254.08,22.85,186.44],[254.08,26.85,186.44],[268.79,43.17,180.41],[291.08,47.77,172.02],[313.74,43.17,164.67],[329,25.4,160.2],[329,21.4,160.2]]],["#c969eb",1.35,[[254.08,22.85,196.6],[254.08,26.85,196.6],[296.45,55.51,195.49],[359.62,63.59,190.59],[422.17,55.51,180.51],[463.62,25.4,171.63],[463.62,21.4,171.63]]],["#fcb55e",1.35,[[254.08,22.85,204.22],[254.08,26.85,204.22],[287.8,56.85,191.06],[337.66,65.31,169.68],[386.34,56.85,145.7],[418.3,5.4,128.62],[422.3,5.4,128.62]]],["#f2e184",1.35,[[302.31,22.85,164.6],[302.31,26.85,164.6],[306.2,43.04,156.03],[311.61,47.61,142.98],[316.36,43.04,129.61],[319.24,5.75,120.57],[323.24,5.75,120.57]]],["#5b7fe3",1.35,[[302.31,22.85,167.14],[302.31,26.85,167.14],[304.89,40.72,156.97],[309.43,44.63,142.01],[315.05,40.72,127.51],[319.24,5.75,118.03],[323.24,5.75,118.03]]],["#f3de7d",1.35,[[302.31,22.85,174.76],[302.31,26.85,174.76],[311.69,38.17,175.77],[325.77,41.36,176.77],[339.89,38.17,176.94],[349.32,25.4,176.71],[349.32,21.4,176.71]]],["#6dca7c",1.35,[[302.31,22.85,179.84],[302.31,26.85,179.84],[310.22,36.03,178.95],[322.06,38.62,177.41],[333.86,36.03,175.55],[341.7,25.4,174.17],[341.7,21.4,174.17]]],["#fdb25d",1.35,[[302.31,22.85,182.38],[302.31,26.85,182.38],[311.17,35.21,180.95],[324.48,37.56,179.06],[337.85,35.21,177.55],[346.78,25.4,176.71],[346.78,21.4,176.71]]],["#fd93bf",1.35,[[302.31,22.85,184.92],[302.31,26.85,184.92],[338.87,54.49,198.4],[394.12,62.28,217.31],[450.04,54.49,234.15],[487.6,25.4,244.5],[487.6,21.4,244.5]]],["#c967e8",1.35,[[302.31,22.85,196.6],[302.31,26.85,196.6],[344.41,63.25,185.46],[408.05,73.52,171.47],[472.5,63.25,161.82],[515.8,24.7,157.2],[515.8,20.7,157.2]]],["#fdb55c",1.35,[[302.31,22.85,201.68],[302.31,26.85,201.68],[327.75,45.5,208.75],[366.21,50.76,218.04],[405.13,45.5,225.22],[431.28,3.47,229.12],[425.18,3.47,229.12]]],["#e53940",1.35,[[339.03,22.42,171.57],[339.03,25.42,171.57],[350.36,34.72,174.14],[367.24,37.79,178.39],[383.95,34.72,183.27],[395.01,25.28,186.78],[395.01,22.28,186.78]]],["#f59d4e",1.35,[[336.61,22.4,194.45],[336.61,25.4,194.45],[349.76,31.17,192.92],[369.52,33.34,191.05],[389.33,31.17,189.86],[402.56,25.49,189.36],[402.56,22.49,189.36]]],["#f7e178",1.35,[[339.01,22.48,191.88],[339.01,25.48,191.88],[353.37,33.47,192.74],[374.79,36.2,192.47],[396.04,33.47,189.68],[410.12,25.52,186.78],[410.12,22.52,186.78]]],["#b7d56c",1.35,[[341.63,22.42,194.54],[341.63,25.42,194.54],[356.78,33.92,192.57],[379.55,36.78,190.39],[402.42,33.92,189.49],[417.69,25.46,189.42],[417.69,22.46,189.42]]],["#83d293",1.35,[[344.05,22.5,191.89],[344.05,25.5,191.89],[360.23,33.72,189.67],[384.58,36.53,187.34],[409.03,33.72,186.62],[425.37,25.49,186.82],[425.37,22.49,186.82]]],["#92d9e9",1.35,[[346.65,22.43,194.54],[346.65,25.43,194.54],[363.93,38.12,193.87],[389.82,42.03,192.57],[415.69,38.12,190.79],[432.92,25.48,189.41],[432.92,22.48,189.41]]],["#6391e0",1.35,[[349.17,22.49,191.87],[349.17,25.49,191.87],[367.54,39.22,192.52],[395.03,43.41,192.12],[422.39,39.22,189.51],[440.58,25.48,186.85],[440.58,22.48,186.85]]],["#e08fec",1.35,[[351.79,22.44,194.53],[351.79,25.44,194.53],[371.14,40.51,194.65],[400.11,45.02,193.88],[429,40.51,191.57],[448.23,25.47,189.38],[448.23,22.47,189.38]]],["#6391e0",1.35,[[366.98,22.46,176.69],[366.98,25.46,176.69],[394.79,40.37,176.66],[436.4,44.84,178.12],[477.86,40.37,182.01],[505.44,24.97,185.61],[505.44,21.97,185.61]]],["#fb7fb2",1.35,[[364.4,22.59,191.93],[364.4,25.59,191.93],[392.71,39.39,194.25],[435.09,43.58,195.14],[477.35,39.39,191.88],[505.48,23.25,187.99],[505.48,20.25,187.99]]],["#f7e178",1.35,[[366.9,22.51,191.87],[366.9,25.51,191.87],[394.62,41.68,192.27],[436.19,46.47,192.35],[477.75,41.68,191.58],[505.46,24.98,190.72],[505.46,21.98,190.72]]],["#f59d4e",1.35,[[369.52,22.44,192.01],[369.52,25.08,192.01],[396.63,43.22,191.45],[437.3,48.42,191.27],[477.96,43.22,192.13],[505.06,24.55,193.13],[505.06,20.71,193.13]]],["#fb7fb2",1.35,[[372.06,22.46,194.53],[372.06,25.46,194.53],[401.54,46.46,187.75],[445.59,52.46,176.96],[489.38,46.46,165.17],[518.47,23.87,156.9],[518.47,20.87,156.9]]],["#92d9e9",1.35,[[374.57,22.47,194.47],[374.57,25.47,194.47],[403.58,44.41,185.85],[447.32,49.9,173.84],[491.43,44.41,163.28],[521,23.92,156.85],[521,20.92,156.85]]],["#c863e7",1.35,[[302.29,23.9,196.88],[302.29,26.9,196.88],[344.4,63.27,185.56],[408.07,73.11,171.36],[472.58,63.27,161.59],[515.93,23.92,156.92],[515.93,20.92,156.92]]],["#e53940",1.35,[[421.38,4.22,120.66],[418.38,4.22,120.66],[424.79,32.48,128.45],[433.65,34.98,140.64],[441.28,32.48,153.63],[445.85,25.51,162.63],[445.85,22.51,162.63]]],["#372d2e",1.35,[[421.42,4.19,123.3],[418.42,4.19,123.3],[424.2,32.75,131.27],[433.44,35.31,142.71],[443.6,32.75,153.36],[450.75,25.49,160.11],[450.75,22.49,160.11]]],["#83d293",1.35,[[421.36,4.14,125.87],[418.36,4.14,125.87],[402.56,37.31,134.29],[379.22,41.01,147.53],[356.45,37.31,161.73],[341.51,25.48,171.6],[341.51,22.48,171.6]]],["#f59d4e",1.35,[[421.42,4.14,128.49],[418.42,4.14,128.49],[386.32,56.55,145.57],[337.45,64.73,169.63],[287.42,56.55,191.18],[253.58,26.85,204.49],[253.58,23.85,204.49]]],["#f7e178",1.35,[[421.39,4.19,130.92],[418.39,4.19,130.92],[405.33,36.03,140.4],[385.07,39.41,153.5],[363.76,36.03,164.81],[349.11,25.48,171.6],[349.11,22.48,171.6]]],["#372d2e",1.35,[[322.3,5.1,112.9],[319.3,5.1,112.9],[323.54,34.13,122.05],[329.21,37.04,136.03],[333.81,34.13,150.4],[336.42,25.5,160.14],[336.42,22.5,160.14]]],["#e53940",1.35,[[322.32,5.1,115.52],[319.32,5.1,115.52],[321.57,34.44,125.18],[325.51,37.43,139.49],[330.36,34.44,153.51],[333.98,25.5,162.74],[333.98,22.5,162.74]]],["#6391e0",1.35,[[322.25,5.13,117.92],[319.25,5.13,117.92],[315.04,40.37,127.53],[309.41,44.63,142.18],[304.87,40.37,157.21],[302.3,26.34,167.39],[302.3,23.34,167.39]]],["#f7e178",1.35,[[322.2,5.1,120.53],[319.2,5.1,120.53],[316.33,42.39,129.58],[311.6,47.16,143],[306.2,42.39,156.15],[302.31,26.3,164.82],[302.31,23.3,164.82]]],["#372d2e",1.35,[[311.47,4.16,237.16],[314.47,4.16,237.16],[317.32,26.95,230.25],[322.45,28.05,220.42],[328.95,26.95,211.43],[333.85,25.55,205.79],[333.85,22.55,205.79]]],["#e53940",1.35,[[311.6,4.14,239.36],[314.6,4.14,239.36],[317.75,36.21,231.78],[323.08,39.65,220.73],[329.36,36.21,210.2],[333.96,25.47,203.4],[333.96,22.47,203.4]]],["#6391e0",1.35,[[253.77,24.04,199.32],[253.77,27.04,199.32],[266.01,45.48,207.7],[284.25,50.83,220.44],[302.3,45.48,233.45],[314.24,4.14,242.24],[311.24,4.14,242.24]]],["#92d9e9",1.35,[[253.74,24.2,201.91],[253.74,27.2,201.91],[265.43,42.89,211.05],[283.33,47.57,224.25],[301.79,42.89,236.65],[314.34,4.85,244.58],[311.34,4.85,244.58]]],["#e53940",1.35,[[328.85,22.5,203.28],[328.85,25.5,203.28],[327.89,32.08,205.22],[326.7,34.47,208.2],[325.92,32.08,211.32],[325.58,6.76,213.45],[325.58,6.76,216.45]]],["#f1e3e0",1.35,[[302.24,23.92,204.32],[302.24,26.92,204.32],[307.66,41.89,205.66],[315.64,46.38,208.12],[323.35,41.89,211.31],[328.38,6.83,213.74],[328.38,6.83,216.74]]],["#372d2e",1.35,[[331.34,22.5,205.84],[331.34,25.5,205.84],[331.45,33.68,207.4],[331.39,36.48,209.71],[330.98,33.68,211.99],[330.57,6.75,213.5],[330.57,6.75,216.5]]],["#b7d56c",1.35,[[302.34,24.35,199.4],[302.34,27.35,199.4],[313.77,40.69,202.4],[330.94,44.77,206.81],[348.14,40.69,211.08],[359.63,2.98,213.87],[359.63,2.98,216.87]]],["#e53940",1.35,[[361.85,22.5,203.31],[361.85,25.5,203.31],[362.17,32.26,205.33],[362.43,34.7,208.36],[362.34,32.26,211.4],[362.14,3.29,213.43],[362.14,3.29,216.43]]],["#372d2e",1.35,[[364.34,22.5,205.87],[364.34,25.5,205.87],[364.3,32.45,207.4],[364.31,34.94,209.69],[364.45,32.45,211.98],[364.59,3.28,213.51],[364.59,3.28,216.51]]],["#92d9e9",1.35,[[302.31,23.91,191.7],[302.31,26.91,191.7],[335.49,51.78,208.69],[384.16,58.75,236],[431.06,51.78,266.24],[461.6,25.52,287.62],[461.6,22.52,287.62]]],["#6391e0",1.35,[[302.37,23.88,187.59],[302.37,26.88,187.59],[335.37,49.2,204.44],[383.5,55.52,231.93],[429.41,49.2,262.96],[459.11,25.52,285.13],[459.11,22.52,285.13]]],["#fb7fb2",1.35,[[302.31,23.67,184.73],[302.31,26.67,184.73],[338.77,54.4,198.21],[393.86,62.08,217.15],[449.61,54.4,234.04],[487.06,25.48,244.44],[487.06,22.48,244.44]]],["#e53940",1.35,[[473.69,22.53,203.33],[473.69,25.53,203.33],[469.22,33.39,209.33],[462.74,36.1,218.48],[456.64,33.39,227.9],[452.73,25.5,234.28],[452.73,22.5,234.28]]],["#372d2e",1.35,[[471,22.47,205.83],[471,25.47,205.83],[466.42,32.52,212.28],[459.91,35.03,222.17],[453.99,32.52,232.41],[450.28,25.47,239.4],[450.28,22.47,239.4]]],["#372d2e",1.35,[[450.23,22.48,295.18],[450.23,25.48,295.18],[459.37,35.57,295.61],[473.08,38.84,295.92],[486.79,35.57,295.71],[495.93,25.48,295.35],[495.93,22.48,295.35]]],["#e53940",1.35,[[471.15,22.18,203.41],[471.15,25.18,203.41],[477.93,34.2,204.55],[488.14,37.21,205.5],[498.38,34.2,205.23],[505.22,23.47,204.54],[505.22,20.47,204.54]]],["#372d2e",1.35,[[481.31,22.45,205.89],[481.31,25.45,205.89],[486.07,33.41,204.94],[493.23,36.16,203.68],[500.43,33.41,202.68],[505.25,23.41,202.11],[505.25,20.41,202.11]]],["#e53940",1.35,[[481.35,22.51,203.39],[481.35,25.51,203.39],[481.43,38.79,195.26],[481.47,42.86,183.07],[481.36,38.79,170.87],[481.22,25.49,162.75],[481.22,22.49,162.75]]],["#372d2e",1.35,[[476.19,22.51,205.88],[476.19,25.51,205.88],[476.16,36.47,196.75],[476.14,39.96,183.06],[476.16,36.47,169.37],[476.18,25.46,160.24],[476.18,22.46,160.24]]],["#e53940",1.35,[[475.99,22.5,203.57],[475.99,25.33,203.57],[486.3,37.35,194.69],[502.75,41.06,182.99],[520.76,37.35,173.89],[533.43,8.3,166.04],[533.43,8.3,162.48]]],["#f59d4e",1.35,[[302.44,24.06,201.92],[302.44,27.06,201.92],[327.56,45.82,208.97],[365.54,51.26,218.1],[404,45.82,224.91],[429.84,3.31,228.48],[426.84,3.31,228.48]]],["#e53940",1.35,[[426.57,2.99,230.42],[430.76,2.99,230.42],[430.64,13.59,225.04],[427.93,14.78,216.89],[425.66,13.59,208.6],[424.33,11.21,203.02],[424.33,8.83,203.02]]],["#8a5a3c",1.35,[[426.4,4.14,231.89],[429.48,4.14,231.89],[430.04,15.51,226.66],[427.19,17.14,218.72],[424.83,15.51,210.62],[423.46,12.73,205.15],[423.46,8.97,205.15]]],["#c863e7",1.35,[[254.36,23.89,196.37],[254.36,26.89,196.37],[296.75,55.5,195.32],[359.94,63.4,190.49],[422.52,55.5,180.45],[463.98,25.5,171.59],[463.98,22.5,171.59]]],["#e53940",1.05,[[336.42,8.5,162.68],[336.42,10,163.06],[336.42,10,168.65],[336.42,8.5,169.03]]],["#e53940",1.05,[[351.66,8.5,162.68],[351.66,10,163.06],[351.66,10,168.65],[351.66,8.5,169.03]]],["#e53940",1.05,[[361.82,8.5,162.68],[361.97,10,163.06],[364.21,10,168.65],[364.36,8.5,169.03]]],["#e53940",1.05,[[379.6,8.5,162.68],[379.6,10,163.06],[379.6,10,168.65],[379.6,8.5,169.03]]],["#372d2e",1.05,[[354.2,8.5,160.14],[354.2,10,160.67],[354.2,10,168.5],[354.2,8.5,169.03]]],["#372d2e",1.05,[[374.52,8.5,160.14],[374.52,10,160.67],[374.52,10,168.5],[374.52,8.5,169.03]]],["#372d2e",1.05,[[354.2,8.5,196.97],[354.2,10,197.5],[354.2,10,205.33],[354.2,8.5,205.86]]],["#372d2e",1.05,[[382.14,8.5,196.97],[382.14,10,197.5],[382.14,10,205.33],[382.14,8.5,205.86]]],["#f59d4e",1.05,[[349.12,8.5,171.57],[350.64,10,171.57],[373,10,171.57],[374.52,8.5,171.57]]],["#f7e178",1.05,[[349.12,8.5,174.11],[350.8,10,174.11],[375.38,10,174.11],[377.06,8.5,174.11]]],["#83d293",1.05,[[354.2,8.5,176.65],[355.11,10,176.65],[368.53,10,176.65],[369.44,8.5,176.65]]],["#e53940",1.05,[[460.88,8.5,162.68],[460.88,10,163.06],[460.88,10,168.65],[460.88,8.5,169.03]]],["#372d2e",1.05,[[465.96,8.5,160.14],[465.96,10,160.67],[465.96,10,168.5],[465.96,8.5,169.03]]],["#e53940",1.05,[[453,8.5,289.3],[453.44,10,289.3],[459.86,10,289.3],[460.3,8.5,289.3]]],["#372d2e",1.05,[[450.2,8.5,282.6],[450.81,10,282.6],[459.69,10,282.6],[460.3,8.5,282.6]]],["#372d2e",1.05,[[489.9,8.5,235],[490.28,10,235.08],[495.92,10,236.22],[496.3,8.5,236.3]]],["#ea3334",1.35,[[381,20,62.68],[381,23.44,62.68],[397.75,43.39,59.59],[423.17,49.1,55.54],[448.86,43.39,52.66],[465.72,23.44,51.19],[465.72,20,51.19]]],["#2b283a",1.35,[[383.54,20,62.68],[383.54,23.44,62.68],[399.86,34.24,60.98],[424.57,37.71,58.74],[449.44,34.24,57.11],[465.72,23.44,56.27],[465.72,20,56.27]]],["#ea3334",1.35,[[386.08,20,62.68],[386.08,23.44,62.68],[377.9,42.11,63.85],[365.65,47.51,66.17],[353.6,42.11,69.59],[345.82,23.44,72.19],[345.82,20,72.19]]],["#983dc6",1.35,[[388.62,20,62.68],[388.62,23.44,62.68],[418.4,49.06,67.93],[463.33,56.16,76.57],[508.17,49.06,86.54],[537.4,1.76,93.52],[540.84,1.76,93.52]]],["#6984f1",1.35,[[391.16,20,62.68],[391.16,23.44,62.68],[420.82,48.93,66.84],[465.26,55.99,75.06],[509.06,48.93,86.99],[537.4,1.76,96.06],[540.84,1.76,96.06]]],["#43af69",1.35,[[393.7,20,62.68],[393.7,23.44,62.68],[423.12,46.32,66.52],[466.98,52.74,74.9],[509.82,46.32,88.2],[537.4,1.76,98.6],[540.84,1.76,98.6]]],["#eec96b",1.35,[[396.24,20,62.68],[396.24,23.44,62.68],[423.9,45.51,71.89],[466.08,51.74,84.63],[509.07,45.51,95.1],[537.4,1.76,101.14],[540.84,1.76,101.14]]],["#f9b15c",1.35,[[398.78,20,62.68],[398.78,23.44,62.68],[426.26,44,71.18],[467.91,49.86,83.79],[509.9,44,95.93],[537.4,1.76,103.68],[540.84,1.76,103.68]]],["#ea3334",1.35,[[401.32,20,62.68],[401.32,23.44,62.68],[428.6,42.37,70.71],[469.71,47.83,83.35],[510.7,42.37,96.98],[537.4,1.76,106.22],[540.84,1.76,106.22]]],["#8a5a3c",1.35,[[403.86,20,62.68],[403.86,23.44,62.68],[429.64,42.14,74.14],[469.25,47.55,89.71],[510.21,42.14,101.95],[537.4,1.76,108.76],[540.84,1.76,108.76]]],["#cec6d3",1.35,[[406.4,20,62.68],[406.4,23.44,62.68],[432.87,50.16,66.44],[472.6,57.53,73.58],[511.91,50.16,83.52],[537.4,1.76,90.98],[540.84,1.76,90.98]]],["#5cc8ee",1.35,[[414.02,20,62.68],[414.02,23.44,62.68],[404.1,36.36,59.7],[389.06,40.35,55.3],[373.9,36.36,51.07],[363.97,5.2,48.37],[360.53,5.2,48.37]]],["#ff70b4",1.35,[[416.56,20,62.68],[416.56,23.44,62.68],[406.36,37.36,59.14],[390.73,41.6,54.71],[374.63,37.36,52.03],[363.97,5.2,50.91],[360.53,5.2,50.91]]],["#f2ddf9",1.35,[[419.1,20,62.68],[419.1,23.44,62.68],[428.2,39.34,60],[442.11,44.06,56.65],[456.33,39.34,54.6],[465.72,23.44,53.73],[465.72,20,53.73]]],["#43af69",1.35,[[421.64,20,62.68],[421.64,23.44,62.68],[430.39,37.87,63.71],[443.64,42.23,64.66],[456.98,37.87,64.44],[465.72,23.44,63.89],[465.72,20,63.89]]],["#6984f1",1.35,[[424.18,20,62.68],[424.18,23.44,62.68],[432.46,36.53,62.95],[444.98,40.56,62.94],[457.52,36.53,62.14],[465.72,23.44,61.35],[465.72,20,61.35]]],["#f9b15c",1.35,[[426.72,20,62.68],[426.72,23.44,62.68],[434.44,35.11,63.77],[446.16,38.8,65.16],[457.97,35.11,66.04],[465.72,23.44,66.43],[465.72,20,66.43]]],["#eec96b",1.35,[[429.26,20,62.68],[429.26,23.44,62.68],[436.65,33.36,63.15],[447.72,36.62,64.46],[458.64,33.36,66.94],[465.72,23.44,68.97],[465.72,20,68.97]]],["#ea3334",1.35,[[386.13,20,47.36],[386.13,23.44,47.36],[380.52,35.83,41.16],[371.64,39.7,32.2],[361.99,35.83,24],[355.42,23.44,18.92],[355.42,20,18.92]]],["#983dc6",1.35,[[398.9,20,47.55],[398.9,23.44,47.55],[391.12,38.04,40.86],[379.07,42.44,31.12],[366.42,38.04,22.06],[357.96,23.44,16.38],[357.96,20,16.38]]],["#43af69",1.35,[[401.44,20,47.55],[401.44,23.44,47.55],[391.7,35.15,41.64],[377.41,38.85,32.09],[363.93,35.15,21.3],[355.42,23.44,13.84],[355.42,20,13.84]]],["#6984f1",1.35,[[403.98,20,47.55],[403.98,23.44,47.55],[394.18,33.21,41.16],[379.84,36.43,30.85],[366.41,33.21,19.29],[357.96,23.44,11.3],[357.96,20,11.3]]],["#f9b15c",1.35,[[406.52,20,47.55],[406.52,23.44,47.55],[396.47,32.01,41.4],[381.57,34.95,31.66],[367.17,32.01,21.06],[357.96,23.44,13.84],[357.96,20,13.84]]],["#eec96b",1.35,[[409.06,20,47.55],[409.06,23.44,47.55],[398.9,36.56,40.46],[383.14,40.61,30.42],[366.54,36.56,21.65],[355.42,23.44,16.38],[355.42,20,16.38]]],["#5cc8ee",1.35,[[411.6,20,47.55],[411.6,23.44,47.55],[398.26,37.26,53.45],[378.27,41.47,62.78],[358.57,37.26,72.92],[345.82,23.44,79.81],[345.82,20,79.81]]],["#6984f1",1.35,[[414.14,20,47.55],[414.14,23.44,47.55],[401.08,39.77,55.51],[380.9,44.6,66.76],[359.85,39.77,76.51],[345.82,23.44,82.35],[345.82,20,82.35]]],["#2b283a",1.35,[[381.05,20,47.36],[381.05,23.44,47.36],[376.3,34.49,41.82],[369.25,38.03,33.35],[362.37,34.49,24.66],[357.96,23.44,18.92],[357.96,20,18.92]]],["#2b283a",1.35,[[383.59,20,47.36],[383.59,23.44,47.36],[379.65,34.44,47.44],[373.73,37.97,47.27],[367.82,34.44,46.52],[363.97,5.2,45.83],[360.53,5.2,45.83]]],["#f9b15c",1.35,[[365.16,5.22,58.9],[361.72,5.22,58.9],[364.3,11.76,49.6],[365.97,13.13,35.61],[363.39,11.76,21.7],[360.22,6.13,12.65],[363.66,6.13,12.65]]],["#983dc6",1.35,[[365.16,5.22,56.36],[361.72,5.22,56.36],[364.29,11.76,48.56],[365.96,13.13,36.85],[363.39,11.76,25.25],[360.22,6.13,17.73],[363.66,6.13,17.73]]],["#f2ddf9",1.35,[[365.16,5.22,53.82],[361.72,5.22,53.82],[364.29,11.76,47.02],[365.96,13.13,36.82],[363.39,11.76,26.77],[360.22,6.13,20.27],[363.66,6.13,20.27]]],["#2b283a",1.35,[[365.16,5.22,51.28],[361.72,5.22,51.28],[364.29,11.76,43.98],[365.96,13.13,33.03],[363.39,11.76,22.2],[360.22,6.13,15.19],[363.66,6.13,15.19]]],["#ea3334",1.35,[[360.53,5.2,43.29],[363.97,5.2,43.29],[359.37,47.59,66.85],[353.69,53.74,102.65],[350.4,47.59,138.91],[349.1,25.84,162.72],[349.1,22.4,162.72]]],["#2b283a",1.35,[[345.71,20,89.96],[345.71,23.44,89.96],[346.66,43.57,103.93],[347.47,48.73,125.07],[347.09,43.57,146.31],[346.43,25.84,160.2],[346.43,22.4,160.2]]],["#fdb25d",1.35,[[269.99,19.56,318.34],[270.44,10.8,318.06],[270.59,24.27,318.21],[283.2,45.59,317.4],[299.9,50.7,315.32],[315.7,44.94,311.56],[326.41,26.02,308.53],[327.31,19.36,308.33],[327.24,19.3,308.39]]],["#f0cf62",1.35,[[264.84,19.6,318.35],[265.15,22.11,317.86],[273.91,37.12,319.83],[282.38,42.58,321.3],[298.67,44.01,323.63],[311.29,39.16,324.95],[321.71,24.26,326.22],[322.01,17.07,325.14],[322,19.37,325.59]]],["#3f7fe0",1.35,[[262.27,19.56,318.28],[263.56,24.7,318.22],[268.25,30.39,318.03],[278.54,35.74,317.94],[293.22,38.2,318.97],[308.3,36.23,321.58],[319.11,30.95,324.37],[323.82,25.1,325.65],[324.93,19.29,325.67]]],["#2b2a2a",1.35,[[267.43,19.59,318.28],[267.64,23.06,318.52],[272.12,29.65,319.07],[281.14,35.48,320.23],[296.41,37.74,322.88],[307.05,35.42,324.31],[315.08,29.61,325.36],[318.89,24.01,325.66],[319.69,19.33,325.59]]],["#f0cf62",1.35,[[309.54,20.02,307.86],[308.99,24.69,309.17],[300.27,36.57,322.42],[288.93,44.78,340.55],[273.76,47.24,364.39],[255.05,44.83,391.83],[241.86,35.82,410.85],[233.3,24.16,423.03],[232.21,19.27,424.23]]],["#ff4d3f",1.35,[[234.82,19.33,424.18],[236.63,24.72,422.14],[248.12,35.3,407.6],[266.11,43.33,385.61],[293.74,45.46,355.01],[315.53,44.21,333.53],[337.82,39.28,313.97],[359.08,28.91,297.45],[361.12,22.05,294.44]]],["#ff4d3f",1.35,[[334.98,19.89,307.93],[334.92,24.43,308.33],[340.65,5.97,299.78],[328.09,39.71,318.39],[313.66,47.28,339.12],[297.04,41.16,358.33],[286.14,8.56,368.81],[287.89,4.89,369.48],[293.01,5.05,369.95]]],["#2b2a2a",1.35,[[332.23,19.84,308.26],[332.71,15.99,308.21],[331.09,26.96,309.1],[324.68,37.52,316.43],[312.02,44.41,332.01],[298.99,40.93,344.56],[289.59,25.77,352.95],[286.68,6.18,356.75],[292.93,5.15,357.04]]],["#2b2a2a",1.35,[[292.97,5.14,357.15],[286.98,6.61,356.99],[270.21,27.62,363.46],[259.81,33.86,369],[247.22,35.36,375.85],[211.13,31.82,392.99],[190.96,27.18,404.64],[184.22,23.05,408.5],[183.84,19.37,408.54]]],["#ff4d3f",1.35,[[292.99,5,370],[287.2,6.24,369.85],[271.32,28.34,374.39],[262.69,34.44,377.8],[253,36.48,381.83],[213.31,33.72,396.72],[196.88,29.62,404.26],[187.3,23.79,408.36],[186.33,19.33,408.66]]],["#2b2a2a",1.35,[[237.39,19.27,424.07],[238.9,24.51,422.83],[245.72,31.27,416.31],[267.02,41.01,393.59],[297.79,44.24,361.36],[332.17,41.06,323.71],[355.4,32.28,299.62],[360.35,27.03,293.85],[361.12,22,291.99]]],["#2b2a2a",1.35,[[331.93,19.9,326],[331.92,19.96,325.92],[332.66,24.88,325.98],[338.11,34.79,328.54],[344.48,38.14,332.2],[353.74,35.94,335.47],[359.92,27.76,337.64],[360.83,23.73,338.02],[360.52,22,337.8]]],["#3f7fe0",1.35,[[334.79,19.91,326],[334.97,22.64,325.48],[337.61,28.4,325.76],[344.48,36.79,326.03],[356.31,41.33,326.25],[369.58,39.81,325.28],[378.27,33.6,324.11],[383.49,25.33,323.5],[383.82,21.88,323.92]]],["#5cc8ee",1.35,[[337.15,19.89,325.99],[335.2,7.6,325.8],[339.15,27.9,325.88],[348.55,41.18,326.5],[361.93,44.7,326.63],[375.6,40.89,325.52],[383.36,31.65,324.4],[386.37,24.05,323.88],[386.25,21.9,323.88]]],["#9a3fd8",1.35,[[376.1,21.9,321.35],[377.21,26.62,321.25],[391.22,41.18,324.78],[405.84,48.56,330.3],[421.84,50.3,336.17],[437.52,46.85,340.49],[450,39.03,344.68],[460.72,25.13,349.93],[461.85,19.7,350.01]]],["#fdb25d",1.35,[[378.63,21.91,321.27],[378.58,25.16,321.79],[383.18,31.68,324.1],[396.67,40.09,329.63],[418.53,43.05,338.78],[436.63,40.84,344.46],[448.81,33.15,347.95],[456.46,23.29,349.69],[456.46,19.77,349.8]]],["#f0cf62",1.35,[[381.1,21.9,321.32],[381.22,25.93,322.11],[388.27,37.38,325.95],[400.5,45.53,332.36],[417.87,47.65,339.13],[442,41.32,344.66],[456.07,28.46,348.97],[459.14,22.4,349.75],[459,19.78,349.76]]],["#2b2a2a",1.35,[[426.83,21.91,337.89],[425.15,24.2,337.25],[429.1,28.27,337.71],[431.2,30.01,339.19],[437.03,34.77,342.57],[444.11,33.14,346.62],[447.87,26.92,349.04],[449.22,19.98,349.93],[449.29,19.74,349.96]]],["#ff4d3f",1.35,[[426.83,21.91,335.36],[427.64,23.87,333.18],[431.95,28.13,335.11],[436.73,37.15,340.69],[440.83,38.75,344.23],[445.8,37.26,346.8],[449.69,33.41,347.98],[453.98,23.15,349.53],[454,19.71,349.9]]],["#2b2a2a",1.35,[[363.38,21.9,292.19],[363.38,25.9,292.19],[363.38,37.19,301.33],[363.38,41.01,315.05],[363.38,37.19,328.77],[363.38,25.9,337.91],[363.38,21.9,337.91]]],["#ff4d3f",1.35,[[426.88,21.9,294.73],[426.88,25.9,294.73],[426.37,36.83,302.86],[425.61,40.56,315.05],[424.85,36.83,327.24],[424.34,25.9,335.37],[424.34,21.9,335.37]]],["#ff4d3f",1.35,[[424.34,21.9,294.73],[424.34,25.9,294.73],[450.93,43.54,297.84],[490.82,48.95,302.51],[530.71,43.54,307.19],[557.3,23.5,310.3],[557.3,19.5,310.3]]],["#2b2a2a",1.35,[[424.34,21.9,292.19],[424.34,25.9,292.19],[450.93,43.62,296.83],[490.82,49.05,303.78],[530.71,43.62,310.74],[557.3,23.5,315.38],[557.3,19.5,315.38]]],["#ff4d3f",1.35,[[429.42,21.9,294.73],[429.42,25.9,294.73],[444.14,39.67,301.05],[466.21,44.11,310.52],[488.28,39.67,320],[503,23.5,326.32],[503,19.5,326.32]]],["#2b2a2a",1.35,[[429.42,21.9,292.19],[429.42,25.9,292.19],[444.14,39.67,298.51],[466.21,44.11,307.99],[488.28,39.67,317.46],[503,23.5,323.78],[503,19.5,323.78]]],["#ff4d3f",1.35,[[429.42,21.9,335.37],[429.42,25.9,335.37],[454.28,37.1,339.88],[491.56,40.9,346.64],[528.84,37.1,353.41],[553.7,4.5,357.92],[557.7,4.5,357.92]]],["#2b2a2a",1.35,[[424.34,21.9,337.91],[424.34,25.9,337.91],[450.21,35.5,342.42],[489.02,38.9,349.19],[527.83,35.5,355.95],[553.7,4.5,360.46],[557.7,4.5,360.46]]],["#2b2a2a",1.35,[[429.42,21.9,337.91],[429.42,25.9,337.91],[449.28,41.05,337.99],[479.06,45.84,338.11],[508.84,41.05,338.22],[528.7,23.8,338.3],[528.7,19.8,338.3]]],["#ff70b4",1.35,[[557.3,19.5,312.84],[557.3,23.5,312.84],[549.44,35.61,319.92],[537.65,39.56,330.55],[525.86,35.61,341.18],[518,23.8,348.26],[518,19.8,348.26]]],["#3f7fe0",1.35,[[503,19.5,318.7],[503,23.5,318.7],[506,34.35,325.12],[510.5,37.99,334.75],[515,34.35,344.38],[518,23.8,350.8],[518,19.8,350.8]]],["#f0cf62",1.35,[[503,19.5,321.24],[503,23.5,321.24],[506,33.87,326.14],[510.5,37.38,333.48],[515,33.87,340.82],[518,23.8,345.72],[518,19.8,345.72]]],["#ece8e2",1.35,[[557.7,4.5,352.84],[553.7,4.5,352.84],[546.56,34.79,350.4],[535.85,38.54,346.74],[525.14,34.79,343.08],[518,23.8,340.64],[518,19.8,340.64]]],["#2fae5a",1.35,[[557.7,4.5,350.3],[553.7,4.5,350.3],[546.56,34.7,348.88],[535.85,38.43,346.74],[525.14,34.7,344.6],[518,23.8,343.18],[518,19.8,343.18]]],["#9a3fd8",1.35,[[557.7,4.5,355.38],[553.7,4.5,355.38],[546.56,34.92,351.92],[535.85,38.7,346.74],[525.14,34.92,341.56],[518,23.8,338.1],[518,19.8,338.1]]],["#2b2a2a",1.35,[[191,5,426.2],[186,8,425],[175,11,419.5],[165,9,413],[158.6,5,410.4]]],["#ff4d3f",1.35,[[194.5,5,426.8],[189,8,427],[177,11,424],[165,9,418.5],[158.5,5,415.5]]],["#2b2a2a",1.35,[[333.1,5,357.3],[338,7.5,358.5],[346,9.5,364],[353.5,9,369.8],[358.6,7,372.8]]],["#ff4d3f",1.35,[[333.1,5,370],[338,7.5,371],[346,9.5,376],[353,9,380.8],[358,7,383.4]]],["#f3e9e9",1.35,[[661,2.1,121.69],[656.97,5.8,126.78],[660.27,38.13,147.44],[666.96,42.12,178.05],[676.53,38.09,207.14],[684.03,24.12,226.21],[684.24,20.4,226.65]]],["#a349d6",1.35,[[656.8,2.3,117],[651.6,5.6,120.5],[659.93,39.5,141.17],[671.84,44.24,173.87],[681.1,39.93,204.65],[687,24.3,226.9],[687,20.4,226.9]]],["#efda65",1.35,[[672.35,2.28,126.6],[671.66,5.77,133.03],[678.32,34.78,151.46],[687.49,37.95,179.32],[694.99,34.9,207.43],[699.34,24.17,226.24],[699.59,20.4,226.99]]],["#5fce7a",1.35,[[666.33,2.22,124.97],[663.97,5.81,130.91],[670.96,36.22,150.33],[682.62,39.88,180.43],[693.49,36.78,206.6],[701.61,24.48,225.91],[702.65,20.4,227.42]]],["#fa5643",1.35,[[693.75,3.19,116.32],[699,5.5,119.6],[700.53,38.73,105.8],[701.99,41.94,87.03],[706.77,38.86,63.72],[710.48,24.73,49.36],[710.78,20.4,48.25]]],["#efda65",1.35,[[696,2.34,98.22],[702.09,5.8,96.46],[703.32,36.55,86.19],[705.94,40.88,71.91],[708.54,36.38,55.92],[710.67,23.78,46.36],[710.81,20.4,46.24]]],["#f3e9e9",1.35,[[693.29,2.65,92.59],[698.54,5.64,89.27],[701.11,33.04,80.61],[706.44,39.06,64.82],[709.31,33.59,51.39],[710.53,23.93,43.92],[711,20.4,43.56]]],["#372d2e",1.35,[[689.75,2.64,121.13],[694.02,5.5,126.06],[696.86,37.21,108.94],[701.48,41.36,83.82],[707.04,37.76,57.81],[710.63,23.69,41.37],[711,20.4,41.02]]],["#372d2e",1.35,[[721.4,3.9,148.5],[721.43,7.19,142.2],[715.63,14.8,138.77],[705.6,16.61,132.85],[699.15,14.19,129.06],[693.95,5.6,126.33],[689.75,2.3,121.13]]],["#fa5643",1.35,[[732.51,3.9,148.5],[732.85,7.18,142.23],[725.72,15.89,137.38],[715.39,18.23,130.38],[706.38,16.01,124.45],[698.11,4.54,118.97],[693.75,2.29,116.33]]],["#372d2e",1.35,[[724.89,4.4,148.5],[724.83,5.32,146.09],[723.95,3.97,143.74],[722.9,1.32,140.69],[723.34,1.06,133.71],[723.43,1.03,131.15],[723.65,1.81,127.8]]],["#fa5643",1.35,[[729.45,3.9,148.5],[729.35,5.07,145.53],[731.46,1.69,141.05],[731.69,1.68,138.64],[731.11,1.13,134.68],[730.68,1.63,128.61],[730.52,1.49,127.8]]],["#fa5643",1.05,[[739.8,4.4,38.45],[742.44,5.48,38.68],[743.9,5.83,37.09],[744.31,6.98,31.49],[743.47,8.82,15.59],[744.6,11.05,-3.94],[743.54,11.18,-7.17],[740.8,11.2,-8.24]]],["#372d2e",1.05,[[739.8,4.4,41],[744,5.83,41.49],[745.07,7.1,38.41],[745.14,7.71,32.01],[744.4,9.55,16.18],[745.84,11.29,-5.12],[744.27,11.2,-8.69],[740.8,11.2,-9.28]]],["#f3e9e9",1.05,[[739.8,4.4,43.6],[744.46,6.11,43.91],[746.02,7.39,40.59],[746,8.27,33.43],[745.33,10.24,16.71],[747.17,11.59,-5.47],[745.32,11.25,-10.01],[740.8,11.2,-10.26]]],["#5fce7a",1.05,[[739.8,4.4,46.15],[745.32,6.11,46.25],[747.19,8.03,42.56],[747.06,8.78,34.76],[746.39,10.66,16.99],[748.54,11.72,-7.08],[746.13,10.74,-11.8],[740.8,11.2,-11.3]]],["#688ce2",1.35,[[676.2,20.6,216.9],[677.5,25.8,218.2],[689.4,34,231.6],[709.4,38,253.7],[726,37.8,273],[735.7,32,284.1],[740.9,26.5,290.1]]],["#fa5643",1.35,[[676,20.6,214.4],[677.2,25.5,215.6],[687,33,227],[699,38,240.9],[715,38.3,260.5],[728,36,275.8],[735.9,30.5,285.2],[739.8,25,289.4]]],["#372d2e",1.35,[[676.1,20.6,211.7],[677.2,25.3,212.9],[678.35,28.5,215.7],[685.65,34.2,224.73],[693.83,36.9,232.97],[727.5,36,274.8],[735.75,28.5,287.63],[738.35,25,290.96]]],["#5fce7a",1.35,[[676.2,20.4,209],[677.4,24.6,210.2],[687.1,31.5,222.1],[698.6,35.5,236.3],[711.1,37,252.6],[727,35.8,273.5],[735.9,29,286],[739,26,289.8]]],["#f68434",1.35,[[694.66,20.4,226.9],[694.6,24.5,226.9],[694.95,27.6,226.85],[695.9,28.8,226.8],[696.9,27.6,226.85],[697.25,24.5,226.9],[697.2,20.4,226.9]]]],cables:[["#3a3334",3.05,[[5.6,5.4,101.2],[-2,4,99.3],[-10,2.6,99.6],[-21.3,1,100.1],[-31.8,0,101.2]]],["#3a3334",3.05,[[-17.5,5,255.2],[-24.8,2.5,255.7],[-35.2,1,255.9],[-44.5,.3,258],[-59.5,0,262.1],[-71,0,265.1],[-80.5,0,267.2],[-88.9,0,268.7]]],["#3a3334",3.07,[[74.7,0,-136],[80.9,0,-100.1],[84.96,0,-71.91],[89.21,0,-45.92],[94.03,0,-20.02],[99.71,0,5.24],[105.82,0,30.56],[109.29,.16,46.16],[114.23,1.18,69.98],[116.75,2.45,85.02],[117.17,5.4,100],[117.17,5.4,107.2]]],["#3a3334",3.05,[[129,5.4,267],[121.1,3.4,265.9],[115.6,1,265.3],[110.3,0,265.5],[104.5,0,264.6],[95.9,0,261.6],[84,0,253],[72.6,0,241],[67.2,0,230],[61.4,0,218.7],[53.6,0,209.9],[46.9,0,205.9],[32.8,0,202.7],[19.1,0,201.7],[5.2,0,200.3],[-14.1,0,199],[-41.7,0,196.9],[-77.2,0,194.2]]],["#1a1a1c",3.95,[[295.3,6.5,106.2],[296,5.4,90],[295.4,3.9,70],[293.7,2.5,50],[291.7,2,30],[288.7,2,10],[285.6,2,-10],[281.5,2.1,-35],[276.3,2.3,-60],[270,2.5,-90],[262.9,2.7,-120],[255.1,2.8,-150],[240.5,2.8,-207]]],["#1a1a1c",3.5,[[257,6,-24],[257.2,4.2,-30],[254.5,3.6,-45],[250.6,3.1,-70],[246.2,2.7,-100],[241.7,2.3,-125],[230,2.3,-190]]],["#372d2e",2.4,[[538.6,8.2,162.4],[538.6,7.4,167],[541,5,170.8],[551,3.5,174],[560,3,176],[566,3,177]]],["#e53940",2.4,[[543.7,8.2,162.4],[543.9,7.4,166.5],[547,5,169.3],[555.5,3.5,170.5],[563,3,172.2],[568,3,174]]],["#372d2e",2,[[573,6,170],[572,4,173],[569,3,176],[566,3,177]]],["#e53940",2,[[582,6,170],[579,4,173],[573,3,174.5],[568,3,174]]],["#e53940",2,[[568,3,174],[590,2.5,184],[620,2.5,194],[650,3,199],[669,4.5,200]]],["#372d2e",2,[[566,3,177],[588,2.5,187.5],[618,2.5,197.5],[648,3,202.5],[669,4.5,203.5]]],["#e53940",2,[[552.4,8.2,139.3],[557,8,141],[558.5,6,152],[558.6,5,165],[558.8,6,178],[554,8.5,181],[549,10,177],[554,11,180.5],[560.5,11,183]]],["#372d2e",2,[[552.4,8.2,144.4],[556,7.5,146],[557.5,5.5,155],[557.5,5,172],[559.5,5.5,191],[553,8,193],[546.5,10,193],[553,11,193],[559.8,11,192]]],["#e53940",1.2,[[519.6,7,206.5],[520,7,210],[522.1,6.5,214],[524,7,219]]],["#f59d4e",1.2,[[522.05,7,206.5],[522.45,7,210],[524.33,6.5,214],[526,7,219]]],["#f7e178",1.2,[[524.5,7,206.5],[524.9,7,210],[526.55,6.5,214],[528,7,219]]],["#fb7fb2",1.2,[[526.95,7,206.5],[527.35,7,210],[528.77,6.5,214],[530,7,219]]],["#6391e0",1.2,[[529.4,7,206.5],[529.8,7,210],[531,6.5,214],[532,7,219]]],["#302c30",4,[[458,5.5,14.5],[463,4.5,13.3],[467.7,3,13],[476.8,2.2,16.7],[484.9,2.2,11.8],[494.3,2.2,-.6],[500.5,2.2,-16.4],[504.2,2.2,-37.3],[505.9,2.2,-50.3],[511.8,2.2,-82.4]]],["#2c2a2c",4,[[455,5,412],[455,3,424],[455,2.2,440],[455,2.2,470]]],["#2c2a2c",4,[[526,5,392],[526,3,404],[526,2.2,420],[526,2.2,450]]],["#fa5643",2,[[543.6,9,162.2],[543.4,8.5,170.3],[569,20.1,182.9],[642.1,13.2,198.2],[698.6,9.3,214.4],[719.5,7.2,220.7],[711.8,9,222.6]]],["#372d2e",2,[[538.5,8.6,162.2],[538.3,8.4,170.4],[564.2,17.9,186.7],[626.6,11.5,197.4],[695,10.5,218.8],[719.8,8.2,226.5],[711.8,9,227.6]]],["#1a1a1c",3.8,[[726,5.5,192],[727,4,200],[733,2.5,212],[746,2,226],[766,2,243],[790,2,258]]]],plugs:[["#262425",[31.25,6.24,12.98,48.93,19.5,15.42],[0,1,0]],["#262425",[21.89,6.24,107.55,26.87,19.5,109.99],[0,1,0]],["#262425",[29.51,6.24,107.55,31.95,19.5,109.99],[0,1,0]],["#262425",[42.21,6.24,107.55,44.65,19.5,109.99],[0,1,0]],["#262425",[47.29,6.24,107.55,52.27,19.5,109.99],[0,1,0]],["#262425",[26.97,6.24,92.31,37.03,19.5,94.75],[0,1,0]],["#262425",[42.21,6.24,92.31,44.65,19.5,94.75],[0,1,0]],["#262425",[47.29,6.24,92.31,52.27,19.5,94.75],[0,1,0]],["#262425",[53.2,6.24,133.48,60.72,19.5,135.92],[0,1,0]],["#262425",[25.53,6.24,216.98,35.59,19.5,219.42],[0,1,0]],["#262425",[12.98,6.24,251.08,15.42,19.5,256.06],[0,1,0]],["#262425",[35.58,6.24,275.18,38.02,19.5,277.62],[0,1,0]],["#262425",[40.66,6.24,275.18,48.18,19.5,277.62],[0,1,0]],["#262425",[35.71,6.24,285.48,38.15,19.5,290.46],[0,1,0]],["#262425",[38.18,6.24,285.53,40.62,19.5,287.97],[0,1,0]],["#262425",[35.68,6.24,324.23,43.2,19.5,326.67],[0,1,0]],["#262425",[35.68,6.24,326.68,43.2,19.5,329.12],[0,1,0]],["#43443f",[5.6,3,97.3,20.5,7.8,105],[0,1,0]],["#43443f",[-1.5,2.6,97.6,5.6,7,102.4],[0,1,0]],["#43443f",[-17.5,2.8,251.4,-3.4,7,259],[0,1,0]],["#43443f",[-24.5,2,253.2,-17.5,6,257.5],[0,1,0]],["#262425",[108.32,6.2,128.63,110.76,19.3,131.07],[0,1,0]],["#262425",[108.32,6.2,143.87,110.76,19.3,148.85],[0,1,0]],["#262425",[108.32,6.2,154.03,110.76,19.3,156.47],[0,1,0]],["#262425",[108.32,6.2,159.11,110.76,19.3,161.55],[0,1,0]],["#262425",[123.59,6.2,148.96,126.03,19.3,156.48],[0,1,0]],["#262425",[123.59,6.2,159.12,126.03,19.3,164.1],[0,1,0]],["#262425",[117.64,6.2,222.19,132.78,19.3,224.63],[0,1,0]],["#262425",[151.4,6.2,254.4,156.38,19.3,256.84],[0,1,0]],["#262425",[161.56,6.2,254.4,176.7,19.3,256.84],[0,1,0]],["#262425",[184.42,6.2,254.4,189.4,19.3,256.84],[0,1,0]],["#262425",[169.2,6.2,277.27,171.64,19.3,279.71],[0,1,0]],["#262425",[184.44,6.2,277.27,189.42,19.3,279.71],[0,1,0]],["#262425",[132.7,3.5,73.4,142.8,5.9,87.2],[0,0,1]],["#262425",[171.05,3.5,50.3,184.3,5.9,60.4],[-1,0,0]],["#262425",[184.34,6.2,118.18,186.78,19.3,125.7],[0,1,0]],["#262425",[192.98,6.2,407.58,195.42,19.3,410.02],[0,1,0]],["#43443f",[113.3,3,107.2,121,7.8,121.75],[0,1,0]],["#43443f",[115.1,3.3,100,119.2,7.5,107.2],[0,1,0]],["#43443f",[129,3,263.4,143.7,7.8,270.6],[0,1,0]],["#43443f",[121.1,1.6,264.4,129,6.5,269.2],[0,1,0]],["#262425",[252.83,9.85,175.01,255.33,23.35,177.55],[0,1,0]],["#262425",[252.83,9.85,180.09,255.33,23.35,192.79],[0,1,0]],["#262425",[252.83,9.85,195.33,255.33,23.35,210.57],[0,1,0]],["#262425",[301.06,9.85,163.33,303.56,23.35,168.41],[0,1,0]],["#262425",[301.06,9.85,170.95,303.56,23.35,188.73],[0,1,0]],["#262425",[301.06,9.85,190.25,303.56,23.35,205.49],[0,1,0]],["#262425",[251.17,5.53,81.4,261.29,8.03,94.9],[0,0,-1]],["#262425",[244.53,3.08,56.9,264.81,5.58,70.4],[0,0,1]],["#262425",[267.39,3.08,56.9,269.89,5.58,70.4],[0,0,1]],["#262425",[322.74,4.5,111.68,336.24,7,121.82],[-1,0,0]],["#262425",[421.8,4.15,119.73,435.3,6.65,132.43],[-1,0,0]],["#262425",[514.55,7.7,155.95,522.09,21.2,158.45],[0,1,0]],["#262425",[337.91,8.4,167.84,342.95,21.9,170.34],[0,1,0]],["#262425",[345.53,8.4,167.84,350.57,21.9,170.34],[0,1,0]],["#262425",[353.15,8.4,167.84,355.65,21.9,170.34],[0,1,0]],["#262425",[368.39,8.4,167.84,370.89,21.9,170.34],[0,1,0]],["#262425",[373.47,8.4,167.84,378.51,21.9,170.34],[0,1,0]],["#262425",[340.45,8.4,172.92,342.95,21.9,175.42],[0,1,0]],["#262425",[345.53,8.4,175.46,350.57,21.9,177.96],[0,1,0]],["#262425",[462.37,8.4,170.38,464.87,21.9,172.88],[0,1,0]],["#262425",[327.75,8.4,158.95,337.87,21.9,161.45],[0,1,0]],["#262425",[330.29,8.4,161.49,335.33,21.9,163.99],[0,1,0]],["#262425",[486.35,8.4,243.25,488.85,21.9,245.75],[0,1,0]],["#1a1a1c",[289.75,2.5,115.2,301.75,12.75,139.35],[0,1,0]],["#1a1a1c",[292,3.2,106.2,298.6,9.8,115.2],[0,1,0]],["#1a1a1c",[253,2.5,-24,261,9.5,-10],[0,1,0]],["#262425",[337.74,8.5,170.35,340.18,22.5,172.79],[0,1,0]],["#262425",[393.62,8.5,185.59,396.06,22.5,188.03],[0,1,0]],["#262425",[335.2,8.5,193.21,337.64,22.5,195.65],[0,1,0]],["#262425",[401.24,8.5,188.13,403.68,22.5,190.57],[0,1,0]],["#262425",[337.74,8.5,190.67,340.18,22.5,193.11],[0,1,0]],["#262425",[408.86,8.5,185.59,411.3,22.5,188.03],[0,1,0]],["#262425",[340.28,8.5,193.21,342.72,22.5,195.65],[0,1,0]],["#262425",[416.48,8.5,188.13,418.92,22.5,190.57],[0,1,0]],["#262425",[342.82,8.5,190.67,345.26,22.5,193.11],[0,1,0]],["#262425",[424.1,8.5,185.59,426.54,22.5,188.03],[0,1,0]],["#262425",[345.36,8.5,193.21,347.8,22.5,195.65],[0,1,0]],["#262425",[431.72,8.5,188.13,434.16,22.5,190.57],[0,1,0]],["#262425",[347.9,8.5,190.67,350.34,22.5,193.11],[0,1,0]],["#262425",[439.34,8.5,185.59,441.78,22.5,188.03],[0,1,0]],["#262425",[350.44,8.5,193.21,352.88,22.5,195.65],[0,1,0]],["#262425",[446.96,8.5,188.13,449.4,22.5,190.57],[0,1,0]],["#262425",[365.68,8.5,175.43,368.12,22.5,177.87],[0,1,0]],["#262425",[363.14,8.5,190.67,365.58,22.5,193.11],[0,1,0]],["#262425",[365.68,8.5,190.67,368.12,22.5,193.11],[0,1,0]],["#262425",[368.22,8.5,190.67,370.66,22.5,193.11],[0,1,0]],["#262425",[370.76,8.5,193.21,373.2,22.5,195.65],[0,1,0]],["#262425",[373.3,8.5,193.21,375.74,22.5,195.65],[0,1,0]],["#262425",[444.42,8.5,161.46,446.86,22.5,163.9],[0,1,0]],["#262425",[449.5,8.5,158.92,451.94,22.5,161.36],[0,1,0]],["#262425",[340.28,8.5,170.35,342.72,22.5,172.79],[0,1,0]],["#262425",[347.9,8.5,170.35,350.34,22.5,172.79],[0,1,0]],["#262425",[335.2,8.5,158.92,337.64,22.5,161.36],[0,1,0]],["#262425",[332.66,8.5,161.46,335.1,22.5,163.9],[0,1,0]],["#262425",[332.66,8.5,204.64,335.1,22.5,207.08],[0,1,0]],["#262425",[332.66,8.5,202.1,335.1,22.5,204.54],[0,1,0]],["#262425",[327.58,8.5,202.1,330.02,22.5,204.54],[0,1,0]],["#262425",[330.12,8.5,204.64,332.56,22.5,207.08],[0,1,0]],["#262425",[360.6,8.5,202.1,363.04,22.5,204.54],[0,1,0]],["#262425",[363.14,8.5,204.64,365.58,22.5,207.08],[0,1,0]],["#262425",[472.36,8.5,202.1,474.8,22.5,204.54],[0,1,0]],["#262425",[469.82,8.5,204.64,472.26,22.5,207.08],[0,1,0]],["#262425",[469.82,8.5,202.1,472.26,22.5,204.54],[0,1,0]],["#262425",[479.98,8.5,204.64,482.42,22.5,207.08],[0,1,0]],["#262425",[479.98,8.5,202.1,482.42,22.5,204.54],[0,1,0]],["#262425",[479.98,8.5,161.46,482.42,22.5,163.9],[0,1,0]],["#262425",[474.9,8.5,204.64,477.34,22.5,207.08],[0,1,0]],["#262425",[474.9,8.5,158.92,477.34,22.5,161.36],[0,1,0]],["#262425",[474.9,8.5,202.1,477.34,22.5,204.54],[0,1,0]],["#262425",[462.2,8.5,170.35,464.64,22.5,172.79],[0,1,0]],["#262425",[460.38,8.5,286.38,462.82,22.5,288.82],[0,1,0]],["#262425",[457.88,8.5,283.88,460.32,22.5,286.32],[0,1,0]],["#262425",[485.78,8.5,243.18,488.22,22.5,245.62],[0,1,0]],["#262425",[451.48,8.5,233.08,453.92,22.5,235.52],[0,1,0]],["#262425",[448.98,8.5,238.18,451.42,22.5,240.62],[0,1,0]],["#262425",[448.98,8.5,293.98,451.42,22.5,296.42],[0,1,0]],["#262425",[494.68,8.5,293.98,497.12,22.5,296.42],[0,1,0]],["#262425",[503.9,6.4,184.3,506.4,20.4,194.4],[0,1,0]],["#262425",[503.9,6.4,200.9,506.4,20.4,205.9],[0,1,0]],["#262425",[514.65,6.4,155.7,522.2,20.4,158.1],[0,1,0]],["#262425",[322.3,3.85,111.6,336.3,6.35,121.8],[-1,0,0]],["#262425",[421.5,2.95,119.3,435.5,5.45,132.1],[-1,0,0]],["#262425",[297.2,3.8,235.8,311.2,6.3,245.9],[1,0,0]],["#262425",[324.4,5.5,216.8,332,8,230.8],[0,0,-1]],["#262425",[358.4,2,216.9,366,4.5,230.9],[0,0,-1]],["#262425",[419,2.2,227.5,426.3,4.8,233.4],[1,0,0]],["#262425",[379.73,6,61.34,407.67,20,63.88],[0,1,0]],["#262425",[412.75,6,61.34,430.53,20,63.88],[0,1,0]],["#262425",[379.76,6,46.1,387.38,20,48.64],[0,1,0]],["#262425",[397.51,6,46.1,415.29,20,48.64],[0,1,0]],["#262425",[365.16,3.95,50.01,379.16,6.49,60.17],[-1,0,0]],["#262425",[346.53,3.85,42.02,360.53,6.39,52.18],[1,0,0]],["#262425",[540.84,1,90,554.84,3.54,110.32],[-1,0,0]],["#262425",[464.44,6,49.79,466.98,20,70.11],[0,1,0]],["#262425",[353.98,6,10.05,359.06,20,20.21],[0,1,0]],["#262425",[363.66,4.86,11.38,377.66,7.4,21.54],[-1,0,0]],["#262425",[344.44,6,71,346.98,20,73.55],[0,1,0]],["#262425",[344.44,6,78.45,346.98,20,83.53],[0,1,0]],["#262425",[344.44,6,88.7,346.98,20,91.25],[0,1,0]],["#262425",[261.09,6.2,317.01,271.25,19.64,319.55],[0,1,0]],["#262425",[308,6.2,306.98,310.54,19.7,309.52],[0,1,0]],["#262425",[325.78,6.2,306.98,328.32,19.7,309.52],[0,1,0]],["#262425",[330.86,6.2,306.98,335.94,19.7,309.52],[0,1,0]],["#262425",[318.33,6.2,324.51,325.95,19.7,327.05],[0,1,0]],["#262425",[330.86,6.2,324.53,338.48,19.7,327.07],[0,1,0]],["#262425",[182.73,6.2,407.32,187.81,19.28,409.86],[0,1,0]],["#262425",[192.89,6.2,407.33,195.43,19.3,409.87],[0,1,0]],["#262425",[231.32,6.2,422.78,238.94,19.2,425.32],[0,1,0]],["#262425",[359.57,8.4,290.92,364.65,21.9,293.46],[0,1,0]],["#262425",[359.57,8.4,293.46,362.11,21.9,296],[0,1,0]],["#262425",[423.07,8.4,293.46,430.69,21.9,296],[0,1,0]],["#262425",[423.07,8.4,290.92,430.69,21.9,293.46],[0,1,0]],["#262425",[359.57,8.4,336.64,364.65,21.9,339.18],[0,1,0]],["#262425",[423.07,8.4,336.64,430.69,21.9,339.18],[0,1,0]],["#262425",[423.07,8.4,334.1,430.69,21.9,336.64],[0,1,0]],["#262425",[374.82,8.4,320.11,382.44,21.9,322.65],[0,1,0]],["#262425",[382.44,8.4,322.65,387.52,21.9,325.19],[0,1,0]],["#262425",[452.91,6.2,348.73,463.07,19.7,351.27],[0,1,0]],["#262425",[447.83,6.2,348.73,450.37,19.7,351.27],[0,1,0]],["#262425",[556.03,6.2,309.03,558.57,19.5,316.65],[0,1,0]],["#262425",[501.73,6.2,317.42,504.27,19.5,327.58],[0,1,0]],["#262425",[516.73,6.2,336.83,519.27,19.8,352.07],[0,1,0]],["#262425",[527.43,6.2,337.03,529.97,19.8,339.57],[0,1,0]],["#262425",[557.7,3.3,348.95,571.7,5.8,361.65],[-1,0,0]],["#2c2a2c",[447.5,1,386,462.5,9,404],[0,1,0]],["#2c2a2c",[451.5,2.5,404,458.5,7.5,412],[0,1,0]],["#262425",[683.2,6.2,225.6,688.3,20.4,228.2],[0,1,0]],["#262425",[693.4,6.2,225.6,703.6,20.4,228.2],[0,1,0]],["#262425",[674.9,6.2,207.7,677.4,20.4,218.2],[0,1,0]],["#262425",[709.7,6.2,39.75,712.3,20.4,49.9],[0,1,0]],["#262425",[737.2,8.7,-11.4,740.6,13.8,-7.1],[1,0,0]],["#1a1a1c",[720.5,2.2,175,731.5,8.8,188],[0,1,0]],["#1a1a1c",[723.8,3.2,188,728.2,7.8,193],[0,1,0]]]};var Ll=i=>{let e=Math.min(Math.max(i,0),1);return e*e*(3-2*e)};function d3(i){let e=p=>{let y=p[Math.floor(p.length/2)]||p[0],h=Math.hypot((y[0]-360)*.8,(y[2]-175)*1.15);return Math.min(.76,h/420)},t=[...Ni.wires.map(p=>({rgb:p[0],r:p[1]*.5,pts:p[2],seg:7,steps:22,ord:e(p[2]),cable:0})),...Ni.cables.map((p,y)=>({rgb:p[0],r:p[1]*.5,pts:p[2],seg:8,steps:20,ord:.78+.22*(y/Math.max(Ni.cables.length,1)),cable:1}))],n=[],s=[],r=[],o=[],a=[],l=0;for(let p of t){let h=new ci(p.pts.map(x=>new N(x[0],x[1],x[2])),!1,"centripetal").getPoints(p.steps),g=_h(h),S=pn(p.rgb),b=p.seg,v=[];for(let x=0;x<h.length;x++){let M=x/(h.length-1),_=h[x],E=g.n[x],I=g.b[x],R=[];for(let D=0;D<=b;D++){let O=D/b*Math.PI*2,G=Math.cos(O),L=Math.sin(O),z=E.x*G+I.x*L,A=E.y*G+I.y*L,P=E.z*G+I.z*L;n.push(_.x+z*p.r,_.y+A*p.r,_.z+P*p.r),s.push(z,A,P),r.push(S[0],S[1],S[2]),o.push(M,p.ord,p.cable),R.push(l++)}v.push(R)}for(let x=0;x+1<v.length;x++)for(let M=0;M<b;M++){let _=v[x][M],E=v[x+1][M],I=v[x][M+1],R=v[x+1][M+1];a.push(_,I,E,I,R,E)}}let c=new Rt;c.setAttribute("position",new Xe(n,3)),c.setAttribute("normal",new Xe(s,3)),c.setAttribute("color",new Xe(r,3)),c.setAttribute("aW",new Xe(o,3)),c.setIndex(a);let f={value:1},u={value:0},d=new Vt({vertexColors:!0,roughness:.56,metalness:0,envMap:i,envMapIntensity:ji,shadowSide:bn});d.onBeforeCompile=p=>{p.uniforms.uGrow=f,p.uniforms.uRetract=u,p.vertexShader=p.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 aW; varying vec3 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW=aW;`),p.fragmentShader=p.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW; uniform float uGrow; uniform float uRetract;`).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
        float gEnd = clamp((uGrow - vW.y * 0.65) / 0.35, 0.0, 1.0);
        float rStart = clamp((uRetract - (1.0 - vW.y) * 0.45) / 0.55, 0.0, 1.0);
        if (vW.x > gEnd || vW.x < rStart) discard;`)};let m=new Oe(c,d);return m.castShadow=m.receiveShadow=!0,m.frustumCulled=!1,{mesh:m,uGrow:f,uRetract:u,tri:a.length/3,ver:l}}function f3(i){let e=[],t=[],n=[],s=[],r=[],o=0,a=(m,p,y,h)=>{let g=m.map(S=>(e.push(S[0],S[1],S[2]),t.push(p[0],p[1],p[2]),n.push(y[0],y[1],y[2]),s.push(h[0],h[1],h[2],h[3]),o++));r.push(g[0],g[1],g[2],g[0],g[2],g[3])},l=Ni.plugs.length;Ni.plugs.forEach((m,p)=>{let y=pn(m[0]),h=m[1],g=m[2],S=p/Math.max(l,1),b=Math.min(h[0],h[3]),v=Math.max(h[0],h[3]),x=Math.min(h[1],h[4]),M=Math.max(h[1],h[4]),_=Math.min(h[2],h[5]),E=Math.max(h[2],h[5]),I=[g[0],g[1],g[2],S];a([[b,M,_],[b,M,E],[v,M,E],[v,M,_]],[0,1,0],y,I),a([[b,M,E],[b,x,E],[v,x,E],[v,M,E]],[0,0,1],y,I),a([[v,M,E],[v,x,E],[v,x,_],[v,M,_]],[1,0,0],y,I),a([[b,M,_],[b,x,_],[b,x,E],[b,M,E]],[-1,0,0],y,I),a([[v,M,_],[v,x,_],[b,x,_],[b,M,_]],[0,0,-1],y,I)});let c=new Rt;c.setAttribute("position",new Xe(e,3)),c.setAttribute("normal",new Xe(t,3)),c.setAttribute("color",new Xe(n,3)),c.setAttribute("aPop",new Xe(s,4)),c.setIndex(r);let f={value:0},u=new Vt({vertexColors:!0,roughness:.62,metalness:0,envMap:i,envMapIntensity:ji,shadowSide:bn});u.onBeforeCompile=m=>{m.uniforms.uLift=f,m.vertexShader=m.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aPop; uniform float uLift;`).replace("#include <begin_vertex>",`#include <begin_vertex>
float l = max(uLift - aPop.w * 4.0, 0.0); transformed += aPop.xyz * l;`)};let d=new Oe(c,u);return d.castShadow=d.receiveShadow=!0,d.frustumCulled=!1,{mesh:d,uLift:f,tri:r.length/3,ver:o}}function of(i,e){let t=d3(e),n=f3(e);return i.add(t.mesh,n.mesh),{wires:t,plugs:n,count:Ni.wires.length,cableCount:Ni.cables.length,plugCount:Ni.plugs.length,tri:t.tri+n.tri,ver:t.ver+n.ver,update(s){let r=s*60;r<266||r>=1515?n.mesh.visible=!1:(n.mesh.visible=!0,r<288?n.uLift.value=26*(1-Ll((r-266)/22)):r>1502?n.uLift.value=24*Ll((r-1502)/13):n.uLift.value=0),r<278||r>=1510?t.mesh.visible=!1:(t.mesh.visible=!0,t.uGrow.value=r<342?Ll((r-278)/64):1,t.uRetract.value=r>1494?Ll((r-1494)/16):0)}}}var Mt=Math.PI;function af(i,e,t,n,s,r=Y){let o=i.at.put(5,5,a=>{a.fillStyle=re([238,236,230]),a.fillRect(-1,-1,7,7),a.fillStyle=re([206,202,196]),a.beginPath(),a.moveTo(5,5),a.lineTo(3.9,5),a.lineTo(5,3.9),a.fill()},{key:"px"});i.at_(e,0,t,n,()=>{i.slab(0,r,0,5,1.5,5,.3,st(.5,0,s),{top:o,side:{...K.white,e:s},n:2}),i.lathe(0,r+1.5,0,[[0,.03],[1.78,.03],[1.78,0]],{...oe([30,26,26],.3),e:s+1},{seg:22});for(let a of[-1,1])for(let l of[-1.5,1.5])i.box(a*2.62,r,l,.5,.5,.9,K.leg)})}Ae("gc9a01","GC9A01",39.6,36.4,(i,e)=>{let t=[];for(let n=0;n<=60;n++){let s=-Mt/2+.52+n/60*(2*Mt-1.04);t.push([19.8*Math.cos(s),19.8*Math.sin(s)])}t.push([-9.6,-24.6],[9.6,-24.6]),Ve(i,39.6,49.2,He.blue,{poly:t.map(n=>[n[0],n[1]]),z:0,seed:3,n:26,web:[-19,-24,19,20],feet:[[-14,12.5],[14,12.5],[0,18]],draw:n=>{on(n,-7.62,-20.6,7,2.54,0,{w:.5,d:.55}),["VCC","GND","SCL","SDA","DC","CS","RST"].forEach((s,r)=>te(n,s,-7.62+r*2.54,-18.9,.85,{col:Ce})),te(n,"GC9A01 \xB7 1.28 TFT",0,18.9,1,{col:Ce})}}),tt(i,0,-23.2,7),i.lathe(0,Y,0,[[0,3.1],[17.3,3.1],[17.9,2.95],[18.2,2.5],[18.2,0]],oe([20,19,22],.44),{seg:64,crease:.9}),e.screen("tft",0,Y+3.14,0,33.4,33.4,{round:!0}),e.anchor(0,Y+3.2,0)});Ae("promicro","PRO MICRO",36.4,102.4,(i,e)=>{Ve(i,36.2,19.2,He.red,{rc:.8,seed:8,n:26,web:[-13,-6.5,17,6.5],feet:[[-14,8],[15.5,8],[-14,-8],[15.5,-8]],draw:t=>{te(t,"PRO MICRO",11.6,.4,1.25,{col:Ce,rot:Mt/2}),on(t,-14,5.6,12,2.54,0,{w:.3,d:.42}),on(t,-14,-5.6,12,2.54,0,{w:.3,d:.42})}}),tt(i,.4,-8,12),tt(i,.4,8,12),Sn(i,-15.6,0,"-x",7.6,2.9,5.8),qe(i,1.9,.2,7,7,1.1,{rot:Mt/4,legs:11,legsx:11,lw:.26,ext:.8,t:[["MEGA",1.15],["32U4",1.5]]}),Nn(i,-7.8,-2.6,3.2,2.5,.9,"16",{h:1}),Pe(i,-7.6,2.8,"c"),Pe(i,-4.2,4.2,"r"),Pe(i,8.2,-4.2,"c",{rot:Mt/2}),Pe(i,8.6,3.8,"r"),Pe(i,-10.6,3.7,"c",{rot:Mt/2}),Pe(i,6,5,"w",{w:1.4}),e.led("pmRx",13.6,Y,4.6,"y"),e.led("pmTx",13.6,Y,-4.6,"g"),e.anchor(1.9,Y+1.4,.2)});Ae("stick","WS2812 \xD7 8",58.2,160.8,(i,e)=>{Ve(i,10.2,54.4,He.black,{rc:.9,n:8,seed:2,feet:[[-3.4,-25.2],[3.4,-25.2],[-3.4,25.2],[3.4,25.2]],fr:1.5,draw:t=>{for(let n=0;n<8;n++)te(t,String(n),-4.1,-20+n*6.12,.9,{col:Ce,rot:Mt/2})}}),tt(i,0,-26,4);for(let t=0;t<8;t++)af(i,-1.1,-20+t*6.12,0,e.ch("stick"+t,2)),Pe(i,3.6,-17.4+t*6.12,"y",{w:1.5,d:.8,h:.6});e.anchor(-1.1,Y+1.6,-1.6)});Ae("ds3231","DS3231",135.4,56.5,(i,e)=>{Ve(i,22.4,39.6,He.blue,{rc:.8,seed:11,n:34,web:[-10,-2,10,14],holes:[[-9.2,14.3,1.9,1],[9.2,14.3,1.9,1]],draw:n=>{["32K","SQW","SCL","SDA","VCC","GND"].forEach((s,r)=>te(n,s,-6.35+r*2.54,11,.95,{col:Ce,rot:-Mt/2})),te(n,"DS3231 AT24C32",0,-18.6,1.1,{col:Ce})}}),i.lathe(-1.2,Y,-7.6,[[9.9,4.4],[10.3,4.4],[10.3,0]],K.steel,{seg:44}),i.lathe(-1.2,Y,-7.6,[[0,3.1],[9.95,3.1],[9.95,4.4]],K.alu,{seg:44});let t=Et(i,14.2,14.2,[240,238,236],n=>{te(n,"CR2032 +",0,-.6,1.75,{col:"rgba(96,92,92,.9)"}),te(n,"3 V",0,1.7,1.3,{col:"rgba(120,116,116,.9)"})});i.lathe(-1.2,Y,-7.6,[[0,3.75],[7.1,3.75],[7.1,3]],K.white,{seg:36,top:t}),i.box(-1.2,Y+4.1,.2,21.6,.5,1.9,K.steel);for(let n of[-1,1])i.box(-1.2+n*10.5,Y,.2,.6,4.4,2.4,K.steel);qe(i,-4.2,2.6,10.4,7.4,2.3,{legs:8,t:[["DS3231SN",1.45],["2126A2",1.1]]}),qe(i,5.8,3.4,5,3.9,1.5,{legs:4,t:[["24C32",.95]]}),Pe(i,3.2,9,"r"),Pe(i,7.6,8.6,"c"),Pe(i,-8.6,9,"c",{rot:Mt/2}),Pe(i,-2,9,"w"),e.led("rtc",9,Y,10.4,"r"),zt(i,0,15.4,6,"+z"),e.anchor(-1.2,Y+4,-7.6)});Ae("nano","NANO",117.2,145.8,(i,e)=>{Ve(i,18.2,43.6,He.blue,{rc:.8,seed:21,n:46,web:[-6,-20,6,20],holes:[[-7.6,-20.3,1.35,.8],[7.6,-20.3,1.35,.8],[-7.6,20.3,1.35,.8],[7.6,20.3,1.35,.8]],feet:[[-7.4,-19.6],[7.4,-19.6],[-7.4,19.6],[7.4,19.6]],fr:1.6,draw:t=>{te(t,"NANO",0,17.4,1.5,{col:Ce}),on(t,-5.9,-15.5,13,0,2.54,{w:.42,d:.3}),on(t,5.9,-15.5,13,0,2.54,{w:.42,d:.3})}}),tt(i,-7.62,0,15,"z"),tt(i,7.62,0,15,"z"),Sn(i,0,-19.4,"-z",7.7,4,9.2),qe(i,-1,-10.4,9.9,3.9,1.5,{legs:8,lw:.38,t:[["CH340G",1.25]]}),wn(i,-.4,-1.3,4.6,{h:1.6,up:1.1,c:K.white}),qe(i,-.2,8.2,7,7,1.1,{legs:8,legsx:8,lw:.34,ext:.9,t:[["MEGA328P",1],["ATMEL",.9]],tr:Mt/2}),Nn(i,-3.6,14.4,3.2,2.4,.9,"16",{h:.9}),Pe(i,3.4,14.8,"r",{w:2.6,d:1.7,h:1}),Pe(i,3.8,-4.4,"c"),Pe(i,-4.2,-5.4,"r"),Pe(i,4,2.2,"c",{rot:Mt/2}),Pe(i,-4.4,2.4,"w",{w:1.3}),Pe(i,.6,-14.6,"c"),Pe(i,-4,-14.8,"r"),e.led("nanoL",3.7,Y,-6.6,"o"),e.led("nanoPwr",-2.4,Y,-6.4,"g"),e.led("nanoTx",1.6,Y,-6.6,"r"),e.anchor(-.2,Y+1.4,8.2)});Ae("microsd","MICRO SD",125.5,205.6,(i,e)=>{Ve(i,24.4,42,He.blue,{rc:1,seed:31,n:40,web:[-9,-3,9,14],holes:[[-9.3,-18.2,2.6,1.3],[9.3,-18.2,2.6,1.3],[-9.3,17.6,2.6,1.3],[9.3,17.6,2.6,1.3]],draw:n=>{["GND","VCC","MISO","MOSI","SCK","CS"].forEach((s,r)=>te(n,s,-6.35+r*2.54,13,.95,{col:Ce,rot:-Mt/2}))}});let t=Et(i,15.2,14.8,[226,223,220],n=>{for(let s=0;s<4;s++)gt(n,[[-4.8+s*3.2,-6],[-4.8+s*3.2,6]],.16,"rgba(120,116,116,.55)");te(n,"PUSH",5.3,0,1.3,{col:"rgba(110,106,106,.85)",rot:Mt})});i.slab(-.4,Y,-13,15.2,2,14.8,.3,st(.4,.15),{top:t,side:K.steel}),i.box(-.2,Y+.5,-20.2,11,1,5.4,K.black),i.box(-3.6,Y+1.52,-21.6,3.6,.03,2.6,oe([232,62,58],.5));{let n=Et(i,5,2.2,[48,46,46],s=>te(s,"32GB",0,0,1.15,{col:Ce,rot:Mt}));i.quad([[0,Y+1.53,-22.7],[0,Y+1.53,-20.5],[5,Y+1.53,-20.5],[5,Y+1.53,-22.7]],st(.5),n)}Pe(i,-7.3,-1.7,"y",{w:3.4,d:2.1,h:1.7,rot:Mt/2}),Pe(i,7.2,-1.7,"y",{w:3.4,d:2.1,h:1.7,rot:Mt/2}),qe(i,4.6,3.8,9,3.9,1.5,{legs:7,lw:.4,t:[["LVC125",1.05]]}),qe(i,-7.4,4.6,6.4,3.6,1.6,{legs:3,lw:.75,ext:1.5,t:[["1117 3.3",.8]]}),Pe(i,-1.9,1.2,"r"),Pe(i,-1.6,6.6,"r",{rot:Mt/2}),Pe(i,1,9.4,"c"),Pe(i,-5.6,9.6,"r"),Pe(i,5.4,9.2,"r"),tt(i,0,17,6),e.anchor(-.4,Y+2,-13)});Ae("esp32","ESP32",170.2,267.2,(i,e)=>{Ve(i,52,28.8,He.black,{rc:1,seed:41,n:50,web:[-22,-9.5,-1.5,9.5],holes:[[-23.8,-12.4,1.9,.95],[-23.8,11.8,1.9,.95]],draw:n=>{on(n,-17.8,13.4,15,2.54,0,{w:.42,d:.42}),te(n,"ESP32 DEVKIT V1",-9.6,-9.8,1.25,{col:Ce}),gt(n,[[16.6,-10.3],[25.2,-10.3],[25.2,9.4],[16.6,9.4]],.3,Ce);let s=[];for(let r=0;r<9;r++){let o=-8.6+r*1.95;s.push(r%2?[24,o]:[17.6,o],r%2?[17.6,o]:[24,o])}gt(n,s,.72,re([222,178,78]))}}),tt(i,0,-11.4,15,"x",{h:2.5}),tt(i,0,11.4,15);let t=Et(i,18,16,[232,229,226],n=>{n.strokeStyle="rgba(140,136,136,.75)",n.lineWidth=.34;for(let s of[2.7,1.8,.9])n.beginPath(),n.arc(-4.8,1,s,.5,5.9),n.stroke();te(n,"ESP32-WROOM-32",1.8,-5.2,1.3,{col:"rgba(96,92,92,.95)"}),te(n,"ESPRESSIF",3.2,-2.9,1.05,{col:"rgba(120,116,116,.9)"}),te(n,"FCC ID 2AC7Z",3.4,.6,.8,{col:"rgba(140,136,136,.9)"}),te(n,"WiFi \xB7 BT",3.4,2.3,.8,{col:"rgba(140,136,136,.9)"})});i.slab(7.6,Y,-2.2+0,18,3.1,16,.5,st(.38,.1),{top:t,side:K.steel,b:.3}),Sn(i,-24.2,-1.5,"-x",8.2,3,6.2),wn(i,-23.4,-8.9,4.2,{h:1.9,up:1}),wn(i,-23.4,6.9,4.2,{h:1.9,up:1}),qe(i,-12.2,-2.8,5.2,5.2,.9,{legs:7,legsx:7,lw:.26,ext:.35,t:[["CP2102",1.1]]}),qe(i,-5.6,-6.6,6.2,3.5,1.6,{legs:3,lw:.75,ext:1.4,t:[["1117",1]]}),i.slab(-6,Y,-.4,3.4,1.4,3,.2,K.silver),pi(i,15,-21,-6.4,-3,8,6,{no:[[-15,-5.6,-9.4,0],[-9,-9,-2.2,-4.4],[-8,-2.4,-4,1.6]],k:"cccrw"}),e.led("espPwr",-19.4,Y,4.8,"r"),e.led("espIo2",-19.4,Y,-5.4,"b"),e.anchor(7.6,Y+3.1,-2.2)});Ae("tm1637","TM1637",205.2,55.2,(i,e)=>{Ve(i,42,24.6,He.blue,{rc:1,seed:51,n:24,holes:[[-18.4,-9.8,2.6,1.35],[18.4,-9.8,2.6,1.35],[-18.4,9.6,2.6,1.35],[18.4,9.6,2.6,1.35]],draw:t=>{te(t,"4-DGT LED \xB7 TM1637",2,10.2,1.35,{col:Ce}),["CLK","DIO","VCC","GND"].forEach((n,s)=>te(t,n,-16.6,-3.81+s*2.54,.95,{col:Ce}))}}),i.slab(1.2,Y,-.6,30.2,7.4,14.2,.25,K.white,{mt:oe([30,26,26],.35)}),e.screen("seg7",1.2,Y+7.43,-.6,29.6,13.7),zt(i,-19.6,0,4,"-x"),e.anchor(1.2,Y+7.5,-.6)});Ae("relay","RELAY",204.2,121.6,(i,e)=>{Ve(i,50,26.8,He.blue,{rc:1.2,seed:61,n:46,web:[-21,-11.5,13,11.5],holes:[[-22,-10.4,2.6,1.35],[22,-10.4,2.6,1.35],[-22,10.3,2.6,1.35],[22,10.3,2.6,1.35]],draw:n=>{["IN","GND","VCC"].forEach((s,r)=>te(n,s,-16.6,-4+r*2.54,1.05,{col:Ce})),["NO","COM","NC"].forEach((s,r)=>te(n,s,13.2,-5.1+r*5.1,1.25,{col:Ce})),gt(n,[[-8.4,-8.6],[12.2,-8.6],[12.2,8.4],[-8.4,8.4]],.24,"rgba(255,255,255,.5)",1)}}),tt(i,-20,-1.4,3,"z");let t=Et(i,19.4,15.6,[90,144,228],n=>{te(n,"10A 30VDC",0,-4.6,1.55,{col:"rgba(236,240,250,.95)"}),te(n,"10A 250VAC",0,-1.6,1.55,{col:"rgba(236,240,250,.95)"}),te(n,"SRD-05VDC-SL-C",0,2.8,1.75,{col:"#fff"})});i.slab(1.6,Y,-.3,19.4,15.4,15.6,.35,st(.42),{top:t,side:oe([78,134,224],.42),b:.25,n:2}),Xn(i,18.4,-.4,3,{rot:Mt/2,p:5.08,h:10.4,d:7.6}),i.cyl(-10.6,Y,5.6,2.3,4.6,K.black,{seg:22,b:.3});{let n=[[-12.6,-6.6]];for(let s of n)i.box(s[0],Y,s[1],3.4,1.5,1.7,K.black),i.box(s[0]-1,Y,s[1],.5,1.53,1.73,K.white)}Pe(i,-16.2,-8.6,"r",{w:2.2}),Pe(i,-13.4,9.6,"o",{w:2}),Pe(i,-16.6,6.6,"r",{rot:Mt/2}),e.led("relayPwr",-14.2,Y,1.4,"r"),e.led("relayOn",-9.6,Y,-9.4,"g"),e.anchor(1.6,Y+15.5,-.3)});Ae("ring","WS2812 \xD7 16",215.2,183.7,(i,e)=>{let t=i.at.put(44,44,s=>{s.fillStyle=re(He.black.c),s.fillRect(-1,-1,46,46),s.translate(22,22);for(let r=0;r<16;r++){let o=(r+.5)/16*2*Mt;Bt(s,20.9*Math.cos(o),20.9*Math.sin(o),.4,re([190,186,180]))}}),n=(s,r=72)=>Array.from({length:r},(o,a)=>[s*Math.cos(a/r*2*Mt),s*Math.sin(a/r*2*Mt)]);i.prism(n(22),.9,1.6,st(.5),{holes:[n(15.7)],top:t,side:oe(He.black.side,.5)});for(let s=0;s<16;s++){let r=-Mt/2+s/16*2*Mt,o=19.1;af(i,o*Math.cos(r),o*Math.sin(r),-r-Mt/2,e.ch("ring"+s,2),2.5);let a=r+Mt/16;i.at_(18.8*Math.cos(a),0,18.8*Math.sin(a),-a,()=>Pe(i,0,0,"y",{y:2.5,w:1.6,d:.85,h:.6}))}vh(i,[[-13.4,-13.4],[13.4,-13.4],[-13.4,13.4],[13.4,13.4]],.9,1.6),e.anchor(0,4,-19.1)});Ae("tray","ICs \xB7 SPARES",188,337.5,(i,e)=>{i.slab(0,0,0,74,8.6,49.5,1.6,oe([54,50,52],.85),{b:.7,side:oe([50,46,48],.85)});let r=[[-17.6,-15.6,4,["24LC256",""]],[3,-15.6,8,["74HC595N",""]],[25.4,-15.6,4,["LM358P",""]],[-23.6,-.6,4,["25PU","ATTINY85"]],[-3.4,-.6,7,["74HC04N",""]],[20.4,-.6,8,["74HC165N",""]],[-28.8,14,4,["LM386N",""]],[-15,14,4,["NE555P",""]],[14.6,14,14,["328P","ATMEGA328P-PU"]]];for(let[a,l,c,f]of r)Di(i,a,l,c,{y:8.6-.7,t:f[1]?[[f[0],1.15],[f[1],1.35]]:[[f[0],1.5]],h:3.2});let o=Et(i,22,5,[240,237,234],a=>{te(a,"ICs \xB7 SPARES \xB7 PG-12",0,0,1.45,{col:re([226,70,70])})});i.quad([[12.4,8.6+.06,-24.4],[12.4,8.6+.06,-19.2],[34.6,8.6+.06,-19.2],[34.6,8.6+.06,-24.4]],st(.6),o),i.at_(-32.6,8.6,-19,.5,()=>{i.cyl(0,0,0,3.4,3.6,K.black,{seg:12,b:.4}),i.cyl(2.4,0,4.4,2.6,4.4,K.black,{seg:9,b:.3}),i.cyl(-3,0,-3,2.2,3,K.black,{seg:9,b:.3})}),e.anchor(0,8.6+3,0)});var ni=Math.PI;function fo(i,e,t,n={}){let r=n.w||(e===63?164.8:81.2),o=n.d||54.6,a=n.h||8.5,l=n.rot||0,c=oe([222,213,204],.62),f=[239,234,230],u=i.at.put(r,o,d=>{d.fillStyle=re(f),d.fillRect(-2,-2,r+4,o+4),d.translate(r/2,o/2),d.fillStyle=re([220,214,208]),d.fillRect(-r/2,-2,r,4),d.fillStyle=re([198,192,186]),d.fillRect(-r/2,-2,r,.55),d.fillStyle=re([248,244,240]),d.fillRect(-r/2,1.5,r,.5),d.fillStyle=re([216,210,204]),d.fillRect(-r/2,-16.6,r,.45),d.fillRect(-r/2,16.2,r,.45);let m=-(t*6-1)*2.54/2-2.5,p=-m,y=re([86,134,218]),h=re([226,78,74]),g=re([34,30,30]),S=re([140,134,128]);gt(d,[[m,-24.7],[p,-24.7]],.55,y),gt(d,[[m,-17.6],[p,-17.6]],.55,h),gt(d,[[m,17.6],[p,17.6]],.55,h),gt(d,[[m,24.7],[p,24.7]],.55,y);for(let x of[-1,1])te(d,"-",x*(p+1.8),-24.5,2.2,{col:y}),te(d,"+",x*(p+1.8),-17.6,2.2,{col:h}),te(d,"+",x*(p+1.8),17.6,2.2,{col:h}),te(d,"-",x*(p+1.8),24.5,2.2,{col:y});d.fillStyle=g;let b=-(t*6-2)*2.54/2;for(let x=0;x<t;x++)for(let M=0;M<5;M++){let _=b+(x*6+M)*2.54;for(let E of[-22.4,-19.86,19.86,22.4])d.fillRect(_-.55,E-.55,1.1,1.1)}let v=-(e-1)*2.54/2;for(let x=0;x<e;x++){let M=v+x*2.54;for(let E=0;E<5;E++){let I=3.81+E*2.54;d.fillRect(M-.55,-I-.55,1.1,1.1),d.fillRect(M-.55,I-.55,1.1,1.1)}let _=x+1;(_===1||_%5===0)&&(te(d,String(_),M,-15.5,1.4,{col:S,w:700}),te(d,String(_),M,15.6,1.4,{col:S,w:700}))}},{key:"bb_"+e,k:1.4});i.push(0,0,0,l),i.slab(0,0,0,r,a,o,.8,st(.58),{top:u,side:c,b:.35,n:2,bs:1}),i.box(-r/2-.5,0,0,1.1,a-.6,5.2,c),i.box(r/2+.5,0,0,1.1,a-.6,5.2,c),i.pop()}function Dl(i,e,t={}){let n=t.r||25.4,s=t.dy??26.8,r=t.hy??34.8,o=t.hz??-1.5,a=oe([72,128,222],.45),l=oe([54,108,204],.48),c=[237,236,232];i.slab(t.bx??4.2,0,o+5,22.8,s,12.2,.6,a,{side:l,b:.3,n:2}),i.slab(t.bx??4.2,s-3.2,o+5,32,2.4,12.2,.4,a,{side:l,n:1});let f=[];for(let d=0;d<=48;d++){let m=d/48*ni;f.push([n*Math.cos(m),n*Math.sin(m)])}let u=i.at.put(2*n,n,d=>{d.fillStyle=re(c),d.fillRect(-2,-2,2*n+4,n+4),d.translate(n,0),gt(d,[[-n+.4,.4],[-n+8,.4]],.55,re([226,74,68])),gt(d,[[n-8,.4],[n-.4,.4]],.55,re([226,74,68]));for(let m=15;m<=165;m+=15){let p=m*ni/180,y=m===90?7.2:m%30===0?5.2:3.2,h=m===90?re([226,74,68]):re([92,88,86]);gt(d,[[(n-y)*Math.cos(p),(n-y)*Math.sin(p)],[(n-.6)*Math.cos(p),(n-.6)*Math.sin(p)]],m===90?.5:.36,h)}te(d,"0",-n+12,3,2.6,{col:re([76,72,70])}),te(d,"180",n-12.5,3,2.6,{col:re([76,72,70])}),te(d,"90",0,n-9.4,2.6,{col:re([76,72,70])}),t.label&&te(d,t.label,0,n*.45,2.1,{col:re([108,104,102])})},{key:"dial_"+(t.label||"a")+n,k:1.4});i.prism(f,s,1.6,st(.55),{top:u,side:oe([212,210,206],.6),uv:[-n,0,n,n]}),i.cyl(0,s+1.5,o,6,r-s-1.5,a,{seg:28,b:.3}),i.cyl(5.8,s+1.5,o,3,r-s-2.6,a,{seg:18,b:.25}),e.mover("horn",0,r,o,d=>{let m=oe([241,233,231],.45);d.cyl(0,0,0,3.7,2.4,m,{seg:20,b:.25});let p=[[-3.1,0],[3.1,0],[1.7,18.8],[-1.7,18.8]],y=d.at.put(7,20,h=>{h.fillStyle=re([241,233,231]),h.fillRect(-1,-1,9,22),h.translate(3.5,0);for(let g=0;g<4;g++)Bt(h,0,6.2+g*3.1,.52,re([42,38,38]))},{key:"shorn"});d.prism(p,.5,1.8,st(.45),{top:y,side:m,uv:[-3.5,0,3.5,20]}),d.cyl(0,.5,18.8,1.7,1.8,m,{seg:14,b:.15}),bh(d,0,2.42,0,1.5,{x:1})})}Ae("bbA","BREADBOARD \xB7 830",405.1,183.5,(i,e)=>{fo(i,63,10,{w:164.8,d:54.6,h:8.5}),e.anchor(0,8.6,0)});Ae("uno","UNO R3 \xB7 CH340",278.5,182.1,(i,e)=>{Ve(i,53.3,68.6,He.blue,{rc:1,seed:71,n:80,web:[-21,-30,21,30],holes:[[-24.2,-20.4,2.6,1.5],[-19,31.2,2.6,1.5],[8.7,31.2,2.6,1.5],[24.2,-22.5,2.2,1.2]],feet:[[-23,-31],[23,-31],[-23,31],[23,31]],draw:t=>{te(t,"UNO",8,9.5,6.2,{col:Ce,rot:ni/2,w:800}),t.strokeStyle=Ce,t.lineWidth=.65,t.beginPath(),t.arc(2.5,6.8,1.8,0,7),t.stroke(),t.beginPath(),t.arc(2.5,11.4,1.8,0,7),t.stroke(),te(t,"DIGITAL (PWM~)",15.6,6.5,1.45,{col:Ce,rot:ni/2}),te(t,"POWER",-17.6,-2.5,1.3,{col:Ce,rot:ni/2}),te(t,"ANALOG IN",-17.6,19.5,1.3,{col:Ce,rot:ni/2}),te(t,"ON",-8.8,23.6,1.1,{col:Ce}),te(t,"L",17.2,-11.4,1,{col:Ce}),te(t,"TX",12,-11.4,1,{col:Ce}),te(t,"RX",12,-3.4,1,{col:Ce}),te(t,"ICSP",-.2,24.5,1.05,{col:Ce})}}),i.slab(-18.5,Y,-28.6,9,11.2,14,.35,K.black,{b:.25,n:1}),i.cyl(-18.5,Y+5.2,-35.62,2.8,.1,K.slot,{seg:14}),i.slab(15.2,Y,-31,12,11.2,16,.25,K.steel,{b:.3,n:1}),i.box(15.2,Y+1.8,-39.02,8.2,7.2,.1,K.slot),wn(i,20.8,-25.1,4.6,{h:1.7,up:1.5,c:K.red}),ho(i,-24.4,-2.5,8,"z",{h:8.5}),ho(i,-24.4,19,6,"z",{h:8.5}),ho(i,24.4,-5.6,10,"z",{h:8.5}),ho(i,24.4,19.8,8,"z",{h:8.5}),Mn(i,-18.8,-20.4,3.1,5.2,{m:K.silver,st:0}),Mn(i,-18.8,-13.8,3.1,5.2,{m:K.silver,st:0}),qe(i,-8.3,-22.5,6.4,3.6,1.6,{legs:3,lw:.75,ext:1.3,t:[["1117",.9]]}),Nn(i,3.5,-21.1,7.2,3.2,2.6,"12.000",{rot:ni/2,h:1.1}),qe(i,9.5,-13.3,10.2,3.9,1.5,{rot:ni/2,legs:8,lw:.35,t:[["CH340G",1.1]]}),qe(i,-8.5,-1.5,5,3.8,1.4,{rot:ni/2,legs:4,lw:.38,t:[["LM358",.85]]}),qe(i,-3.8,9.1,7.2,7.2,1.1,{rot:ni/4,legs:8,legsx:8,lw:.28,ext:.85,t:[["328P",1.2],["ATMEGA",.95]]}),Nn(i,-4.5,21.4,10.4,4.1,2.8,"16.000",{h:1.3}),tt(i,-.2,28.4,3,"x",{rows:2}),pi(i,20,-16,-24,16,26,71,{no:[[-13,-26,-3,-18],[0,-25,14,-6],[-12,-6,-4,4],[-10,2,3,16],[-11,18,2,25],[-6,24,6,32]],k:"cccrrw"}),e.led("unoOn",-8.8,Y,26.6,"g"),e.led("unoL",17.2,Y,-8.8,"y"),e.led("unoTx",12,Y,-8.9,"o"),e.led("unoRx",12,Y,-5.8,"o"),e.anchor(0,Y+3.5,0)});Ae("sr595","2 \xD7 74HC595",360.1,183.5,(i,e)=>{Di(i,-14.7,0,8,{y:8.5,over:1,t:[["74HC595N",1.45]]}),Di(i,13.2,0,8,{y:8.5,over:1,t:[["74HC595N",1.45]]}),e.anchor(0,12.5,0)});Ae("leds8","8 LEDS \xB7 220 OHM",423.6,193,(i,e)=>{let t=[[245,70,58],[248,146,52],[248,224,68],[178,232,72],[78,218,108],[108,234,236],[78,134,242],[218,110,236]];for(let n=0;n<8;n++){let s=(n-3.5)*7.82;Cl(i,s,9.5,-4,t[n],e.ch("led"+n),2.55,{legs:1.2}),uo(i,[s,4],[s,12.8],8.6,"rrnd",{L:6,r:1.15,c:[212,220,218]})}e.anchor(0,14.5,-4)});Ae("pot","POT \xB7 10K",464,174.5,(i,e)=>{i.slab(0,8.5,0,10.4,5.2,10.4,.35,oe([64,120,218],.5),{b:.2,n:1}),i.cyl(0,13.7,0,3.4,2.6,K.silver,{seg:18}),e.mover("knob",0,15.2,0,t=>{let a=[];for(let c=0;c<32;c++){let f=c/32*2*ni,u=c%2?6.5*.91:6.5;a.push([u*Math.cos(f),u*Math.sin(f)])}t.prism(a,0,15.5,oe([36,34,35],.58),{side:oe([32,30,31],.62)}),t.cyl(0,0,0,7.2*.94,1.5,oe([34,32,33],.6),{seg:24});let l=Et(t,11,11,[254,148,197],c=>{c.rotate(.5),gt(c,[[0,0],[0,-5.2]],.9,re([252,228,240]))},{key:"potcap"});t.lathe(0,15.5,0,[[0,.35],[5.3,.35],[5.5,0]],st(.45),{seg:32,top:l})}),e.anchor(0,31,0)});Ae("logic8","LOGIC 8 \xB7 24 MHZ",256.8,29.5,(i,e)=>{let r=i.at.put(26.6,50.6,o=>{o.fillStyle=re([38,36,37]),o.fillRect(-2,-2,30.6,54.6),o.translate(13.3,25.3),te(o,"LOGIC 8",0,-9.2,3.6,{col:"#fff",w:800}),te(o,"24 MHZ \xB7 8 CH",0,-2,1.65,{col:"rgba(210,208,206,.9)",w:700}),gt(o,[[-9.2,6.2],[-6.8,6.2],[-6.8,2.8],[-3.4,2.8],[-3.4,6.2],[-.4,6.2],[-.4,2.8],[2.8,2.8],[2.8,6.2],[5.4,6.2],[5.4,2.8],[8,2.8],[8,6.2],[9.6,6.2]],.72,re([92,222,138])),o.fillStyle="rgba(225,222,218,.88)";for(let a=0;a<10;a++)o.fillRect(-10.6+a*2.24,16.5,1.25,1.8)},{key:"logic8_top",k:1.5});i.slab(0,0,0,26.6,14.2,50.6,2,st(.45),{top:r,side:oe([34,32,33],.52),b:1,n:3,bs:2}),zt(i,0,50.6/2-.5,10,"+z",{y:2.2,len:7.4}),Sn(i,0,-50.6/2+1,"-z",7.8,3.8,4,{y:2.8}),e.led("logicLed",7.5,14.2,-19.2,"w",{w:2.2,d:1.6,h:.35}),e.anchor(0,14.2+.5,0)});Ae("lcd","LCD 1602 \xB7 I2C",379.2,124.2,(i,e)=>{let r=oe([172,114,52],.5);for(let[y,h]of[[-37,-15.2],[37,-15.2],[-37,15.2],[37,15.2]])i.cyl(y,0,h,2.2,11.6-1.6,r,{seg:6});Ve(i,80,36,He.green,{y:11.6,rc:1,seed:81,n:36,feet:0,holes:[[-37,-15.2,2.4,1.3],[37,-15.2,2.4,1.3],[-37,15.2,2.4,1.3],[37,15.2,2.4,1.3]],draw:y=>{on(y,-28,-15.4,16,2.54,0,{r:1,h:.5}),te(y,"1",-30.5,-15.4,1.4,{col:Ce}),te(y,"16",13.2,-15.4,1.4,{col:Ce})}}),i.slab(-24,11.6-5.2,-1,26,3.8,18,.4,K.black,{n:1}),zt(i,-80/2+1,-1.2,4,"-x",{y:11.6-4,len:7.2});let o=71.4,a=24.4,l=6.8,c=64.4,f=15.8,u=oe([214,212,208],.42),d=oe([168,166,162],.45),m=(o-c)/2,p=(a-f)/2;i.box(0,11.6,-(f+p)/2,o,l,p,d,{mt:u}),i.box(0,11.6,(f+p)/2,o,l,p,d,{mt:u}),i.box(-(c+m)/2,11.6,0,m,l,f,d,{mt:u}),i.box((c+m)/2,11.6,0,m,l,f,d,{mt:u}),i.box(0,11.6,0,c+.4,l-.8,f+.4,oe([44,72,114],.35)),e.screen("lcd",0,11.6+l-.72,0,c,f),e.anchor(0,11.6+l+.5,0)});Ae("oled","OLED 0.96",255.8,108.4,(i,e)=>{i.slab(0,0,0,31.2,4.6,32,1,K.black,{b:.35,n:2});let t=6.2;Ve(i,27.4,27.8,He.blue,{y:t,rc:.8,seed:91,n:18,feet:0,holes:[[-11.2,-11.4,2,1],[11.2,-11.4,2,1],[-11.2,11.4,2,1],[11.2,11.4,2,1]],draw:n=>{["GND","VCC","SCL","SDA"].forEach((s,r)=>te(n,s,-3.81+r*2.54,-9.8,.95,{col:Ce}))}}),zt(i,0,-12,4,"-z",{y:t,len:5.5}),i.box(0,t,11.4,12,.35,2.2,K.gold),i.slab(0,t,1,26.2,1.4,20.2,.25,oe([20,19,22],.32),{b:.15,n:1}),e.screen("oled",0,t+1.44,1,24.4,14.5),e.anchor(0,t+2,0)});Ae("servoA","SG90 SERVO",406.6,231,(i,e)=>{Dl(i,e,{r:25.4,dy:26.8,hy:34.8,hz:-1.5,bx:4.5}),e.anchor(0,36,2)});var Nl=Math.PI;function Sh(i,e,t,n,s,r=7,o=re([222,178,78]),a=.72){let l=[],c=(s-t)/(r-1);for(let f=0;f<r;f++){let u=t+f*c;l.push(f%2?[n,u]:[e,u],f%2?[e,u]:[n,u])}gt(i,l,a,o)}Ae("bluepill","BLUE PILL \xB7 STM32F103",405.3,56.4,(i,e)=>{Ve(i,53,22.8,He.blue,{rc:.8,seed:101,n:46,web:[-23,-8,23,8],feet:[[-23.5,-9],[23.5,-9],[-23.5,9],[23.5,9]],fr:1.5,draw:t=>{on(t,-24.13,-7.2,20,2.54,0,{w:.32,d:.36}),on(t,-24.13,7.2,20,2.54,0,{w:.32,d:.36}),te(t,"STM32F103C8T6",-6.5,7.6,1,{col:Ce})}}),tt(i,0,-8.9,20),tt(i,0,8.9,20),zt(i,-26,0,4,"-x"),Sn(i,24.4,0,"+x",7.6,2.9,5.8),qe(i,-6.5,.2,7,7,1.4,{rot:Nl/4,legs:12,legsx:12,lw:.24,ext:.75,t:[["STM32",1.1],["F103C8",.9]]}),Nn(i,-16,-.5,8.8,3.6,2.8,"8.000",{rot:Nl/2,h:1.1}),i.slab(6.4,Y,-1.6,5.2,6.2,7.4,.35,K.yellow,{b:.25,n:1}),i.box(6.4,Y+6.2,-1.6,3.4,.08,5.4,oe([195,166,48],.6)),wn(i,16.5,1.6,4.2,{h:1.6,up:1.1,c:K.white}),qe(i,14.5,-3.5,4.2,2.8,1.2,{legs:3,lw:.5,ext:.9}),pi(i,12,-22,-6,20,6,101,{no:[[-19,-6,-13,5],[-12,-5,-1,6],[2,-6,10,3],[13,-6,20,5]],k:"cccrrw"}),e.led("bpPwr",12.2,Y,4.4,"r"),e.led("bpPc13",16.5,Y,-4.4,"g"),e.anchor(-6.5,Y+2,0)});Ae("stlink","ST-LINK V2",405,15.8,(i,e)=>{let r=i.at.put(52.6,18.4,o=>{o.fillStyle=re([217,34,39]),o.fillRect(-2,-2,56.6,22.4),o.translate(26.3,9.2),o.fillStyle=re([252,84,72]),Li(o,-23.5,-7.2,47,14.4,1.4),o.fill(),o.strokeStyle="rgba(255,244,242,.78)",o.lineWidth=.25,o.strokeRect(-21.2,-5.6,11.4,11.2),[["3.3V","3.3V"],["SWCLK","SWDIO"],["GND","GND"],["5.0V","5.0V"]].forEach((l,c)=>{te(o,l[0],-18.3,-4+c*2.65,1.05,{col:"#fff"}),te(o,l[1],-12.6,-4+c*2.65,1.05,{col:"#fff"})}),te(o,"MINI \xB7 USB 2.0",6.5,-4.4,1.25,{col:"rgba(255,240,238,.9)"}),te(o,"ST-LINK/V2",6.5,2.2,3,{col:"#fff",w:800});for(let l=0;l<4;l++)o.fillStyle="rgba(255,255,255,.88)",o.fillRect(-4.5+l*6.5,-1.5,3.2,1.2)},{key:"stlink_top",k:1.5});i.slab(0,0,0,52.6,9.6,18.4,2.2,st(.42),{top:r,side:oe([172,16,22],.45),b:1,n:3,bs:2}),i.slab(-52.6/2-1,1,0,2.6,8.6,14.2,.4,K.black,{n:1}),i.slab(52.6/2+3,2.6,0,6.8,5,12.2,.25,K.steel,{n:1}),i.slab(52.6/2+14.4,.8,0,16.4,9.2,15.8,.8,K.black,{b:.4,n:2}),i.slab(52.6/2+25,2.2,0,5.8,6.2,8.2,.6,K.house,{b:.3,n:2}),e.led("stLed",19.5,9.6,0,"r",{w:1.8,d:1.8,h:.3}),e.anchor(0,9.6+.5,0)});Ae("rc522","RC522 \xB7 13.56 MHZ",493.2,59.8,(i,e)=>{Ve(i,59.8,40,He.blue,{rc:1.2,seed:111,n:34,web:[-26,-15,-6,15],holes:[[-26,-16.5,2.6,1.4],[26,-16.5,2.6,1.4],[-26,16.5,2.6,1.4],[26,16.5,2.6,1.4]],draw:t=>{t.strokeStyle="rgba(232,240,255,.88)",t.lineWidth=.65;for(let n=0;n<4;n++)Li(t,-6.5+n*2.1,-16.2+n*2.1,33.4-n*4.2,32.4-n*4.2,4.5-n*.6),t.stroke();te(t,"RFID-RC522",4,17.6,1.35,{col:Ce}),["SDA","SCK","MOSI","MISO","IRQ","GND","RST","3.3V"].forEach((n,s)=>te(t,n,-23,-12.4+s*2.54,.85,{col:Ce}))}}),tt(i,-27.2,-3.5,8,"z"),Nn(i,-16.5,-10.5,10,4.2,2.8,"27.12",{h:1.25}),qe(i,-17,2.6,5.2,5.2,1,{legs:8,legsx:8,lw:.2,ext:.35,t:[["MFRC522",.8]]}),Pe(i,-19.5,10.8,"c"),Pe(i,-16.5,10.8,"r"),Pe(i,-13.5,10.8,"c"),e.led("rc522Led",-21.5,Y,10.8,"r"),i.at_(8.6,Y+.1,-2.5,-.55,()=>{let t=[];for(let r=0;r<=32;r++){let o=-Nl*.72+r/32*Nl*1.44;t.push([13.6*Math.cos(o),13.6*Math.sin(o)])}t.push([-18.5,5.2],[-20.5,1.8],[-20.5,-1.8],[-18.5,-5.2]);let n=t.map(r=>[-r[0],r[1]]),s=Et(i,42,30,[107,144,229],r=>{te(r,"RFID",-3,0,2,{col:"rgba(235,244,255,.85)"}),Bt(r,15.2,0,2.3,re([52,82,160]))},{key:"rfid_fob"});i.prism(n,0,3.6,st(.42),{top:s,side:oe([84,118,206],.46),uv:[-21,-15,21,15]})}),e.anchor(8.6,Y+4,-3.2)});Ae("keypad","KEYPAD \xB7 4 \xD7 4",588.9,46.5,(i,e)=>{let r=i.at.put(68,75.5,f=>{f.fillStyle=re([40,38,39]),f.fillRect(-2,-2,72,79.5),f.translate(34,37.75),te(f,"PG-12 \xB7 4 \xD7 4",0,33.2,2.2,{col:"rgba(220,218,214,.85)",w:700})},{key:"kp_base",k:1.2});i.slab(0,0,0,68,2.6,75.5,2.2,st(.55),{top:r,side:oe([30,28,29],.6),b:.4,n:3});let o=[["1","2","3","A"],["4","5","6","B"],["7","8","9","C"],["*","0","#","D"]],a=[-23.1,-7.7,7.7,23.1],l=[-28.5,-12.2,4.1,20.4];for(let f=0;f<4;f++)for(let u=0;u<4;u++){let d=o[f][u],m=u===3,p=f===3&&(u===0||u===2),y=m?[249,103,84]:p?[108,147,231]:[242,239,234],h=m||p?"#fff":re([42,40,40]),g=i.at.put(12.8,11.8,S=>{S.fillStyle=re(y),S.fillRect(-1,-1,15,14),te(S,d,6.4,5.9,6.2,{col:h,w:800})},{key:"kpk_"+d});i.slab(a[u],2.6,l[f],12.8,.9,11.8,1.3,st(.48),{top:g,side:oe(y.map(S=>Math.max(S-28,0)),.55),b:.25,n:2})}let c=oe([236,234,230],.55);i.box(0,.2,75.5/2+8,20,.5,16.5,c),i.box(-10,.25,75.5/2+14.5,40,.5,19.8,c),i.slab(-32.5,0,75.5/2+14.5,5.4,3,21.2,.3,K.black,{n:1}),e.anchor(0,2.6+1.5,0)});Ae("nrf24","NRF24L01+ \xB7 2.4 GHZ",345,15.8,(i,e)=>{Ve(i,29,16.7,He.black,{rc:.6,seed:121,n:14,web:[-2,-6,9,6],feet:[[-12.5,-6.5],[12.5,-6.5],[-12.5,6.5],[12.5,6.5]],fr:1.3,draw:t=>{Sh(t,-13.2,-6.6,-3.2,6.6,8),te(t,"NRF24L01+",2.8,6.8,.9,{col:Ce})}}),qe(i,1.8,-.5,4.4,4.4,1,{t:[["NRF24",.75]]}),Nn(i,1.6,-5.2,3.4,2.2,.9,"16",{h:.85}),Pe(i,5.4,3.6,"c"),Pe(i,-1.6,3.6,"r"),Pe(i,5.4,-4.5,"c"),tt(i,11.4,0,4,"z",{rows:2}),e.anchor(0,Y+1.5,0)});Ae("hc05","HC-05 \xB7 BLUETOOTH",327,48.1,(i,e)=>{Ve(i,44,18.8,He.blue,{rc:.8,seed:131,n:26,feet:[[-19.5,-7.2],[19.5,-7.2],[-19.5,7.2],[19.5,7.2]],fr:1.4,draw:n=>{["EN","VCC","GND","TXD","RXD","STATE"].forEach((s,r)=>te(n,s,17.5,-6.35+r*2.54,.8,{col:Ce}))}}),Ve(i,27,13.4,{c:[128,198,236],side:[104,174,214],ln:[195,232,250]},{x:-6.2,z:-.5,y:Y+2.1,t:1.2,rc:.4,seed:132,n:12,feet:0,draw:n=>{Sh(n,-12,-5.2,-7,5.2,7,Ce,.55)}}),qe(i,-6.4,-.4,6.2,6.2,1.1,{y:Y+2.1,t:[["BC417",1.05],["CSR",.9]]}),qe(i,1.5,-2.5,4.4,3.6,1,{y:Y+2.1,t:[["25Q80",.7]]}),wn(i,10.6,-5.2,3.6,{h:1.4,up:1,c:K.black}),qe(i,11.4,2.8,5,3.2,1.3,{legs:3,lw:.6,ext:1}),zt(i,20.8,0,6,"+x"),e.led("hc05Led",15.6,Y,-5.2,"r"),e.anchor(-5,Y+3.5,0)});Ae("esp01","ESP-01 \xB7 ESP8266",333,82,(i,e)=>{Ve(i,30,24,He.blue,{rc:.8,seed:141,n:22,feet:[[-12.5,-9.5],[12.5,-9.5],[-12.5,9.5],[12.5,9.5]],fr:1.4}),Mn(i,6.6,7.2,2.4,5),tt(i,12.6,0,8,"z"),i.slab(-1.8,Y,-2.8,6,5,11,.25,K.black,{n:1});let t=Y+5.2;Ve(i,24.8,14.4,He.black,{x:-7.6,z:-2.8,y:t,t:1.4,rc:.5,seed:142,n:8,feet:0,draw:n=>{Sh(n,-11.4,-5.6,-5.2,5.6,8),te(n,"AI-THINKER",2,5.6,.9,{col:Ce})}}),qe(i,-6.2,-2.8,5,5,.9,{y:t,t:[["ESP8266",.72]]}),qe(i,-.5,-5.4,3.8,3.2,.9,{y:t}),e.led("esp01Pwr",2.4,t,1.8,"r"),e.led("esp01Tx",2.4,t,-.6,"b"),e.anchor(-7.6,t+1.5,-2.8)});Ae("max7219","MAX7219 \xB7 8\xD78",461,125.5,(i,e)=>{Ve(i,50,33,He.blue,{rc:1,seed:151,n:26,holes:[[-22.2,-13.6,2.2,1.1],[22.2,-13.6,2.2,1.1],[-22.2,13.6,2.2,1.1],[22.2,13.6,2.2,1.1]],draw:o=>{["VCC","GND","DIN","CS","CLK"].forEach((a,l)=>te(o,a,-20.2,-5.08+l*2.54,.9,{col:Ce}))}}),zt(i,-23.8,0,5,"-x"),zt(i,23.8,0,5,"+x");let t=32.2,n=12.6,s=Y+n,r=i.at.put(t,t,o=>{o.fillStyle=re([46,32,32]),o.fillRect(-1,-1,t+2,t+2);for(let a=0;a<8;a++)for(let l=0;l<8;l++)Bt(o,2.1+l*4,2.1+a*4,1.45,re([78,46,44]))},{key:"max_off",k:1.4});i.slab(.1,Y,-1.2,t,n,t,.35,st(.45),{top:r,side:oe([34,28,28],.55),b:.25,n:1}),e.screen("matrix",.1,s+.04,-1.2,31.2,31.2),e.anchor(.1,s+.5,-1.2)});var an=Math.PI;Ae("bbC","BREADBOARD \xB7 400",472.9,266.3,(i,e)=>{fo(i,30,5,{w:80.8,d:54,h:8.5,rot:an/2}),e.anchor(0,8.6,0)});Ae("hcsr04","HC-SR04 \xB7 SONAR",467,279,(i,e)=>{for(let l=0;l<4;l++)i.box(0,8.5-.5,(l-1.5)*2.54,.7,3.2,.7,K.pin);let o=i.at.put(45.2,20,l=>{l.fillStyle=re(He.blue.c),l.fillRect(-1,-1,45.2+2,22),te(l,"HC-SR04",45.2/2,3,2,{col:Ce}),te(l,"T",10.5,17.5,1.8,{col:Ce}),te(l,"R",45.2-10.5,17.5,1.8,{col:Ce})},{key:"hcsr04_pcb"});i.box(0,8.5+2,0,1.8,20,45.2,oe(He.blue.side,.5),{right:o,left:o}),i.box(1.8/2+1.4,8.5+17,0,2.8,3.4,9.6,K.steel);let a=i.at.put(16,16,l=>{l.fillStyle=re([38,36,36]),l.fillRect(-1,-1,18,18),l.strokeStyle=re([135,132,128]),l.lineWidth=.45;for(let c=-8;c<=24;c+=1.6)gt(l,[[c,0],[c-8,16]],.35,re([145,142,138])),gt(l,[[c,0],[c+8,16]],.35,re([145,142,138]));l.strokeStyle=re([198,196,192]),l.lineWidth=1.6,l.beginPath(),l.arc(8,8,7.2,0,7),l.stroke()},{key:"sonar_mesh",k:1.5});for(let l of[-13.2,13.2])i.push(1.8/2,8.5+10.6,l,0,0,-an/2),i.lathe(0,0,0,[[0,11.8],[7.8,11.8],[8,11.2],[8,0]],K.alu,{seg:28,top:a,crease:.4}),i.pop();e.anchor(6,8.5+22,0)});Ae("piezo","PIEZO",481.5,240,(i,e)=>{let r=Et(i,13,13,[38,36,36],o=>{Bt(o,0,0,1.8,re([14,12,12])),te(o,"+",3.8,0,2.2,{col:"#fff"})},{key:"piezo_top"});i.lathe(0,8.5,0,[[0,9.5],[6.5-.4,9.5],[6.5,9.5-.4],[6.5,0]],K.black,{seg:28,top:r,crease:.4}),e.anchor(0,8.5+9.5+.5,0)});Ae("ky040","KY-040 \xB7 ENCODER",587,355.2,(i,e)=>{Ve(i,32,19.5,He.black,{rc:.8,seed:161,n:14,holes:[[12.6,-6.6,2.4,1.3],[12.6,6.6,2.4,1.3]],feet:[[-13.5,-7.5],[13.5,-7.5],[-13.5,7.5],[13.5,7.5]],fr:1.4,draw:s=>{["CLK","DT","SW","+","GND"].forEach((r,o)=>te(s,r,-10.8,-5.08+o*2.54,.85,{col:Ce}))}}),zt(i,-14.8,0,5,"-x"),Pe(i,-7.8,-4.5,"r"),Pe(i,-7.8,0,"r"),Pe(i,-7.8,4.5,"r");let t=3,n=-.4;i.slab(t,Y,n,12.2,6.6,12.2,.4,K.alu,{b:.25,n:1}),i.cyl(t,Y+6.6,n,3.6,4.4,K.steel,{seg:18}),e.mover("knob",t,Y+11,n,s=>{let a=Et(s,14.8,14.8,[208,205,200],l=>{gt(l,[[0,-1],[0,-6.6000000000000005]],1,re([36,34,34]))},{key:"ky_knob"});s.lathe(0,0,0,[[0,15.7],[7.4-.5,15.7],[7.4,15.7-.6],[7.4,0]],oe([122,114,110],.45),{seg:28,top:a,crease:.4})}),e.anchor(t,30.8,n)});Ae("l298n","L298N",529.2,140.5,(i,e)=>{Ve(i,43.5,43.5,He.red,{rc:1,seed:171,n:36,holes:[[-18.6,-18.6,2.4,1.3],[18.6,-18.6,2.4,1.3],[-18.6,18.6,2.4,1.3],[18.6,18.6,2.4,1.3]],draw:r=>{te(r,"L298N",-11.5,19.2,1.5,{col:Ce})}});let t=oe([36,35,33],.52),n=24.3;i.box(0,Y,-10.8,23,n,3.6,t);for(let r=0;r<6;r++)i.box(-10.2+r*4.08,Y,-16.8,2,n,10.2,t);let s=Et(i,19.6,5.2,[42,40,40],r=>te(r,"L298N",0,0,2.2,{col:"#fff"}),{key:"l298_ic"});i.slab(0,Y+2.5,-6.4,19.6,15.8,5,.25,st(.5),{top:s,side:K.ic,n:1});for(let r=0;r<8;r++)i.box(-7.5+r*2.14,Y,-3.6,.6,4,1.4,K.leg);Xn(i,-17.6,-1.5,2,{rot:-an/2,h:10.2,d:7.8}),Xn(i,17.6,-1.5,2,{rot:an/2,h:10.2,d:7.8}),Xn(i,10,16.5,3,{rot:0,h:10.2,d:7.8}),Mn(i,.2,5.2,4.2,10.8),Mn(i,17.8,-14.8,3.6,10),qe(i,-9.8,7.2,6.4,6,2.2,{legs:3,lw:.7,ext:1.2});for(let r=0;r<4;r++)i.box(7.8,Y,-2.5+r*2.4,3.2,1.5,1.6,K.black),i.box(9,Y,-2.5+r*2.4,.5,1.52,1.62,K.silver);tt(i,-8,17.4,6),e.led("l298Led",-14.5,Y,10.5,"r"),e.anchor(0,Y+n+.5,-14)});Ae("ttmotor","TT MOTOR \xB7 WHEEL",606.2,208,(i,e)=>{let t=oe([172,114,52],.5),n=21.5,s=-9.5;for(let[l,c]of[[-32.5,s-12.5],[22.5,s-12.5],[-32.5,s+12.5],[22.5,s+12.5]])i.cyl(l,0,c,2,n,t,{seg:6});i.slab(-5,n,s,62,2.8,32,2,oe([212,214,222],.45),{b:.3,n:2});let r=n+2.8;i.push(-25,r+11.2,s,0,0,an/2),i.cyl(0,-13,0,10.2,24,oe([224,219,216],.48),{seg:24,b:.4}),i.cyl(0,11,0,10,4,K.black,{seg:24,b:.3}),i.pop();let o=oe([228,208,119],.48),a=oe([204,182,92],.52);i.slab(-1,r,s,27,23.2,19.6,1,o,{side:a,b:.4,n:2}),i.slab(13.5,r+4,s,6,14.5,14,.8,o,{side:a,n:1}),i.push(0,38.8,s+9.5,0,an/2,0),i.cyl(0,0,0,3.6,30,K.white,{seg:16}),i.pop(),e.mover("wheel",0,38.8,32.2,l=>{let m=oe([25,24,23],.78),p=oe([230,196,72],.48),y=oe([202,156,36],.52);l.push(0,0,0,0,an/2,0);let h=(g,S=48)=>Array.from({length:S},(b,v)=>[g*Math.cos(v/S*2*an),g*Math.sin(v/S*2*an)]);l.prism(h(33.2,48),-14.5,2*14.5,m,{holes:[h(29,48)],bot:1,side:m});for(let g=0;g<24;g++){let S=g/24*2*an;l.at_(0,0,0,-S,()=>{let b=g===0;l.box(33.2+.45,-14.5+.4,0,1.1,2*14.5-.8,b?5.6:2.6,b?K.white:m),b&&l.box((29+33.2)/2,-14.5-.12,0,33.2-29+.8,2*14.5+.24,5.4,K.white)})}l.cyl(0,-14.5+3,0,25.4,2*14.5-6,p,{seg:36,b:.4}),l.cyl(0,14.5-3.2,0,4.4,2.8,y,{seg:18,b:.25});for(let g=0;g<16;g++){let S=g/16*2*an;l.at_(0,0,0,-S,()=>{l.box((25.4+29)/2,-14.5+1.5,0,29-25.4+1.2,2*14.5-3,1.3,m)})}l.pop()}),e.anchor(0,72,32.2)});Ae("bat9v","9 V BATTERY",574.2,140.2,(i,e)=>{let r=i.at.put(26,46,o=>{o.fillStyle=re([39,38,39]),o.fillRect(-1,-1,28,27.76),o.fillStyle=re([222,172,80]),o.fillRect(-1,25.3,28,23.619999999999997),o.translate(13,23),te(o,"ALKALINE",2.4,-10.5,3,{col:re([228,186,94]),rot:an/2,w:800}),te(o,"6LR61 \xB7 9V POWER",-4.2,-10.5,1.5,{col:"rgba(220,214,200,.85)",rot:an/2}),te(o,"9V",0,12.2,9.2,{col:re([34,32,32]),rot:an/2,w:800})},{key:"bat9v_top",k:1.5});i.slab(0,0,0,26,17.5,46,1.6,st(.45),{top:r,side:oe([44,42,42],.5),b:.8,n:3}),i.box(0,.2,46*.275,26+.12,17.5-1.2,46*.45,oe([202,152,66],.46)),i.slab(0,1.6,46/2+4,22,14.2,8.2,.8,K.black,{b:.35,n:2}),e.anchor(0,17.5+.5,0)});Ae("uln2003","ULN2003",520.5,192.8,(i,e)=>{Ve(i,35,32.3,He.green,{rc:.9,seed:181,n:26,holes:[[-14.6,-13.2,2.2,1.1],[14.6,-13.2,2.2,1.1],[-14.6,13.2,2.2,1.1],[14.6,13.2,2.2,1.1]],draw:t=>{te(t,"ULN2003",-2,-14.2,1.25,{col:Ce})}}),Di(i,2,-3.5,8,{rot:an/2,y:Y,t:[["ULN2003A",1.3]]}),i.slab(2.5,Y,11.2,14,6.8,6.2,.25,K.white,{b:.2,n:1}),i.box(2.5,Y+6.82,11.2,11.2,.08,3.6,K.slot),e.led("ulnA",9.6,Y,-5.7,"r",{w:2,d:1.8,h:1.4}),e.led("ulnB",9.6,Y,-1.6,"r",{w:2,d:1.8,h:1.4}),e.led("ulnC",9.6,Y,2.6,"r",{w:2,d:1.8,h:1.4}),e.led("ulnD",9.6,Y,6.8,"r",{w:2,d:1.8,h:1.4}),tt(i,-14,-5.2,4,"z"),tt(i,-12.6,8.6,2,"z"),e.anchor(2,Y+5,0)});Ae("stepper28","28BYJ-48",531.6,241.5,(i,e)=>{let s=Et(i,28,28,[182,179,178],r=>{r.fillStyle=re([232,230,226]),Li(r,-8.5,-11.2,17,7.6,.8),r.fill(),te(r,"5V DC",0,-9.2,1.5,{col:re([90,86,86])}),te(r,"28BYJ-48",0,-6.2,2,{col:re([48,46,46]),w:800})},{key:"st28_top",k:1.4});i.lathe(0,0,0,[[0,23.5],[14-.5,23.5],[14,23.5-.6],[14,0]],oe([124,108,98],.45),{seg:36,top:s,crease:.45});for(let r of[-1,1])i.slab(r*16.5,23.5-1.6,0,8.2,1.6,7,3.4,K.alu,{n:6}),i.cyl(r*18.2,23.5,0,1.8,.08,K.slot,{seg:12});i.slab(0,3,-15.2,17.5,17.5,5.4,.6,K.blueP,{b:.3,n:1}),i.cyl(0,23.5,4.2,4.4,2.4,K.gold,{seg:20,b:.2}),e.mover("shaft",0,23.5+2.4,4.2,r=>{let o=oe([254,148,197],.45),a=oe([222,108,162],.5);r.cyl(0,0,0,4.2,3.4,o,{seg:20,b:.3});let l=[[0,-2.6],[11.5,-2.6],[11.5,-5.2],[19.2,0],[11.5,5.2],[11.5,2.6],[0,2.6]];r.prism(l,.6,2.8,o,{side:a})}),e.anchor(0,23.5+6.5,4.2)});Ae("a4988","A4988 \xB7 STEPPER DRIVER",693.2,213.4,(i,e)=>{Ve(i,46.5,36.7,He.red,{rc:1,seed:191,n:28,holes:[[-20.2,-15.2,2.2,1.2],[20.2,-15.2,2.2,1.2],[-20.2,15.2,2.2,1.2],[20.2,15.2,2.2,1.2]],draw:n=>{te(n,"A4988",-12,15.6,1.4,{col:Ce})}}),i.slab(-6.5,Y,-5,15.5,4.5,20.5,.25,K.black,{n:1}),Ve(i,15.5,20.5,He.violet,{x:-6.5,z:-5,y:Y+6,t:1.5,rc:.4,seed:192,n:10,feet:0});let t=Y+6;i.box(-8,t,-8.2,9,1.6,9,K.alu);for(let n=0;n<5;n++)i.box(-11.6+n*1.8,t+1.6,-8.2,.75,5.2,9,K.alu);i.cyl(-.8,t,-12.8,1.6,1.6,K.silver,{seg:14}),i.slab(13.5,Y,-10.5,8.6,4.6,8.2,.3,K.red,{b:.2,n:1});for(let n=0;n<3;n++)i.box(10.8+n*2.7,Y+4.6,-10.5,1.4,.6,4.2,K.black),i.box(10.8+n*2.7,Y+5.1,-9.6,1.2,.7,1.6,K.white);Mn(i,13,-1.2,3.8,9.8),Xn(i,13.5,9.2,2,{rot:an/2,h:10,d:7.8}),tt(i,-18.5,1.5,6,"z"),tt(i,-6.5,10.5,4),e.anchor(-6.5,t+7.5,-8.2)});Ae("nema17","NEMA 17",713.1,297,(i,e)=>{let r=[[-16.15,-21.15],[16.15,-21.15],[21.15,-16.15],[21.15,16.15],[16.15,21.15],[-16.15,21.15],[-21.15,16.15],[-21.15,-16.15]],o=oe([30,26,28],.55),a=oe([110,96,85],.45);i.prism(r,0,9,o),i.prism(r,9,22,a),i.prism(r,31,9,o);let l=Et(i,24,11,[221,216,211],c=>{te(c,"STEPPER MOTOR",0,-2.6,1.8,{col:re([90,86,84])}),te(c,"17HS4401",0,1.8,3.4,{col:re([36,34,34]),w:800})},{key:"nema_lbl"});i.quad([[-12,26,21.15+.08],[-12,15,21.15+.08],[12,15,21.15+.08],[12,26,21.15+.08]],st(.5),l);for(let[c,f]of[[-15.5,-15.5],[15.5,-15.5],[-15.5,15.5],[15.5,15.5]])i.cyl(c,40,f,2.8,.8,K.silver,{seg:6}),i.cyl(c,40.82,f,1.6,.1,K.slot,{seg:6});i.cyl(0,40,0,11.4,2.2,o,{seg:32,b:.3}),e.mover("shaft",0,42.2,0,c=>{c.cyl(0,0,0,8.6,1.5,K.alu,{seg:28});let f=[],u=16;for(let m=0;m<u*2;m++){let p=m/(u*2)*2*an,y=m%2?6.6:7.5;f.push([y*Math.cos(p),y*Math.sin(p)])}c.prism(f,1.5,8.2,K.alu,{side:oe([142,134,126],.42)}),c.cyl(0,9.7,0,8.6,1.6,K.silver,{seg:28,b:.2}),c.cyl(0,11.3,0,2.5,3.2,K.steel,{seg:18,b:.2});let d=oe([254,148,197],.4);c.box(12.2,2,0,11,7.6,1.6,d)}),e.anchor(0,54.5,0)});var Eh=Math.PI;Ae("ina219","INA219 \xB7 CURRENT",33.4,225.8,(i,e)=>{Ve(i,24.8,25.5,He.violet,{rc:1,seed:201,n:18,holes:[[-9.6,-9.8,2.2,1.1],[9.6,-9.8,2.2,1.1],[-9.6,9.8,2.2,1.1],[9.6,9.8,2.2,1.1]],draw:t=>{te(t,"INA219",-6.2,9.8,1.35,{col:Ce}),["VCC","GND","SCL","SDA","VIN-","VIN+"].forEach((n,s)=>te(t,n,-6.35+s*2.54,-7.8,.72,{col:Ce}))}}),tt(i,0,-10.5,6),Xn(i,1.8,2.6,2,{rot:0,h:9.8,d:9}),qe(i,-6.2,-3.2,6.4,3.2,1.2,{t:[["R100",1.15]]}),qe(i,-6.2,3.6,4.8,3.6,1.3,{legs:4,lw:.35,t:[["219",.9]]}),Pe(i,-2.5,-5.8,"c"),Pe(i,4,-5.8,"r"),e.led("inaLed",7.5,Y,-5.8,"g"),e.anchor(0,Y+5,0)});Ae("pca9685","PCA9685 \xB7 16 CH PWM",43.2,305.2,(i,e)=>{Ve(i,25.5,62.5,He.blue,{rc:1.2,seed:211,n:44,holes:[[-9.8,-28.4,2.4,1.3],[9.8,-28.4,2.4,1.3],[-9.8,28.4,2.4,1.3],[9.8,28.4,2.4,1.3]],draw:t=>{te(t,"PCA9685 \xB7 16CH",7.8,-14,1.15,{col:Ce,rot:Eh/2})}}),tt(i,0,-28.4,6),tt(i,-4.4,-1,16,"z",{rows:3}),Xn(i,11.4,2.5,2,{rot:Eh/2,m:K.greenT,h:10.2,d:8.2}),qe(i,4.2,2.5,4.4,9.6,1.2,{legsx:10,lw:.24,ext:.7,t:[["PCA9685",.85]],tr:Eh/2}),Mn(i,8.2,19.6,4.2,10.6),pi(i,8,2,-22,10,-8,211,{k:"ccrrw"}),e.led("pcaLed",6.5,Y,-20,"r"),e.anchor(0,Y+5,0)});Ae("usbc","USB-C",7,257.5,(i,e)=>{Ve(i,18,15,He.black,{rc:.6,seed:221,n:10,feet:[[-7,-5.5],[7,-5.5],[-7,5.5],[7,5.5]],fr:1.2,draw:t=>{te(t,"USB-C \xB7 5V",1.5,5.6,.9,{col:Ce})}}),Sn(i,-5.2,-.5,"-x",9,3.4,7.8),tt(i,7.4,0,6,"z"),Pe(i,2,-3.5,"r"),Pe(i,2,2.5,"r"),e.led("usbcLed",3.5,Y,-5.2,"g"),e.anchor(0,Y+2,0)});Ae("servoPan","SG90 \xB7 CH14",84.5,399,(i,e)=>{Dl(i,e,{r:26.5,dy:28.5,hy:35.8,hz:-1.5,bx:4.5,label:"PCA CH14 PAN"}),e.anchor(0,36.8,0)});Ae("servoTilt","SG90 \xB7 CH15",19,399,(i,e)=>{Dl(i,e,{r:26.5,dy:28.5,hy:35.8,hz:-1.5,bx:4.5,label:"PCA CH15 TILT"}),e.anchor(0,36.8,0)});var ts=Math.PI;Ae("lilypad","LILYPAD \xB7 328",674.5,105.5,(i,e)=>{let s=Array.from({length:64},(r,o)=>[24.8*Math.cos(o/64*2*ts),24.8*Math.sin(o/64*2*ts)]);Ve(i,2*24.8,2*24.8,He.violet,{poly:s,seed:231,n:32,feet:[[-14,-14],[14,-14],[-14,14],[14,14]],fr:1.5,draw:r=>{for(let o=0;o<22;o++){let a=o/22*2*ts,l=21.4*Math.cos(a),c=21.4*Math.sin(a);co(r,l,c,2.7,1.3)}te(r,"LilyPad",2,-7.8,2.2,{col:Ce,i:1}),te(r,"328 \xB7 8MHz",0,12.8,1.25,{col:Ce})}}),qe(i,0,-.5,7,7,1.1,{rot:.25,legs:8,legsx:8,lw:.28,ext:.8,t:[["ATMEGA",.95],["328P",1.15]]}),wn(i,4.2,7.2,3.8,{h:1.5,up:1,c:K.white}),Pe(i,-6.5,-5.5,"c"),Pe(i,6.8,-5.8,"r"),Pe(i,-6.8,6.2,"c"),e.led("lilyLed",12.2,Y,-3.9,"w",{w:2,d:1.4,h:.85}),e.anchor(0,Y+1.5,0)});Ae("tp4056","TP4056 \xB7 CHARGER",725.7,159.7,(i,e)=>{Ve(i,18,26.6,He.blue,{rc:.8,seed:241,n:18,feet:[[-7.2,-11.2],[7.2,-11.2],[-7.2,11.2],[7.2,11.2]],fr:1.2,draw:t=>{for(let n=0;n<4;n++)co(t,-6+n*4,-11.2,1.5,.7);te(t,"TP4056",0,-6.5,1.15,{col:Ce})}}),Sn(i,0,10.6,"+z",8.4,3.2,6.4),qe(i,-1.8,1.5,5.2,4,1.4,{legs:4,lw:.35,t:[["4056",.85]]}),qe(i,-3.6,-5,3.6,2.8,1.1,{legs:3,lw:.35}),qe(i,3.4,-4.8,4.4,3.2,1.2,{legs:4,lw:.35}),Pe(i,4.2,1.6,"c"),Pe(i,-6,6,"r"),e.led("tpRed",4.8,Y,4.6,"r",{w:1.8,d:1.1,h:.8}),e.led("tpBlue",4.8,Y,7,"b",{w:1.8,d:1.1,h:.8}),e.anchor(0,Y+2,0)});Ae("lipo","LIPO \xB7 500 MAH",727.4,105.2,(i,e)=>{let r=i.at.put(31.3,34.3,o=>{o.fillStyle=re([212,210,208]),o.fillRect(-2,-2,35.3,38.3),o.translate(15.65,17.15),o.fillStyle=re([38,42,52]),Li(o,-12.4,-13.4,24.8,26.8,1.4),o.fill(),te(o,"+ RED   - BLACK",-6.8,0,1.1,{col:"rgba(218,220,224,.88)",rot:-ts/2}),te(o,"DO NOT PUNCTURE \xB7 PG-12",-3.6,0,1,{col:"rgba(180,186,196,.8)",rot:-ts/2}),te(o,"502535 \xB7 1.85 Wh",.2,0,1.15,{col:"rgba(215,218,222,.9)",rot:-ts/2}),te(o,"3.7 V \xB7 500 mAh",3.6,0,1.45,{col:"#fff",rot:-ts/2,w:800}),te(o,"LiPo",7.8,0,2.7,{col:re([246,214,78]),rot:-ts/2,w:800})},{key:"lipo_top",k:1.4});i.slab(0,0,0,31.3,6.2,34.3,2,st(.38,.25),{top:r,side:oe([176,174,172],.42,.35),b:.7,n:3}),i.slab(0,.4,34.3/2+2.5,26.8,5,5.2,.4,oe([244,212,74],.45),{b:.25,n:1}),e.anchor(0,6.2+.5,0)});Ae("hx711","HX711 \xB7 24 BIT",725,44.8,(i,e)=>{Ve(i,34,20.5,He.green,{rc:.8,seed:251,n:22,feet:[[-14.5,-8],[14.5,-8],[-14.5,8],[14.5,8]],fr:1.3,draw:t=>{on(t,14.4,-6.35,6,0,2.54,{r:1.15,h:.6}),te(t,"HX711 \xB7 24 BIT ADC",-1,-8.4,.95,{col:Ce})}}),qe(i,-.5,.8,10.6,4,1.5,{legs:8,lw:.35,t:[["HX711",1.15]]}),zt(i,-16,0,4,"-x"),Pe(i,-8.5,-4.5,"c"),Pe(i,6.2,-4.8,"r"),Pe(i,6.5,5.2,"c"),Pe(i,-8.2,5.2,"r"),qe(i,-10.5,-5,3,2,1,{legs:2}),e.anchor(-.5,Y+2,.8)});Ae("loadcell","LOAD CELL \xB7 5 KG",686,-14,(i,e)=>{i.slab(42.5,0,1.5,17.5,6.4,17.5,.8,K.black,{b:.3,n:1});let t=i.at.put(64,17,a=>{a.fillStyle=re([203,204,199]),a.fillRect(-1,-1,66,19),a.fillStyle=re([238,238,236]),Li(a,6,2.5,19.5,11.5,1.2),a.fill(),Bt(a,44,8.5,2.6,re([32,30,30])),Bt(a,53,8.5,2.6,re([32,30,30]))},{key:"lc_bar",k:1.4}),n=Et(i,24,9,[238,236,232],a=>{te(a,"5 KG \xB7 1.0 mV/V",0,0,2,{col:re([52,50,50])})},{key:"lc_front"});i.box(19,6.4,1.5,64,13,17,oe([176,176,172],.42,.55),{top:t,mt:st(.4,.45),front:n});let s=19.4;i.slab(-34,s,-1.5,52,3,48,2.8,oe([236,237,232],.48),{side:oe([214,215,210],.52),b:.4,n:3});let r={c:[.68,.41,.13],r:.28,m:.78,e:0},o=s+3;i.lathe(-25,o,3.5,[[0,23.5],[7.2,23.5],[7.8,22.8],[7.8,20],[6.2,17.8],[6.2,16],[11.6,15.4],[12.4,14.4],[12.4,.4],[11.8,0]],r,{seg:36,crease:.65}),e.anchor(-20,o+23.5,3.5)});var po=Math.PI;Ae("pico","PICO \xB7 RP2040",313,314.5,(i,e)=>{Ve(i,51,21,He.green,{rc:.8,seed:261,n:40,web:[-22,-7.5,22,7.5],feet:[[-22.5,-8.5],[22.5,-8.5],[-22.5,8.5],[22.5,8.5]],fr:1.4,draw:t=>{on(t,-24.13,-7.6,20,2.54,0,{w:.32,d:.34}),on(t,-24.13,7.6,20,2.54,0,{w:.32,d:.34}),te(t,"Raspberry Pi Pico",-6,-5.8,1,{col:Ce})}}),tt(i,0,-8.9,20),tt(i,0,8.9,20),tt(i,-23.6,0,3,"z"),Sn(i,23.8,0,"+x",7.6,2.9,5.8),qe(i,-2.5,.5,7,7,1,{t:[["RP2040",1.15]]}),qe(i,9.5,1.8,4.8,3.8,1,{t:[["25Q16",.75]]}),wn(i,14.4,-3.4,4,{h:1.5,up:1.2,c:K.white}),Nn(i,-10.5,1,3.2,2.5,.9,"12",{h:.9}),pi(i,10,-20,-6,18,6,261,{no:[[-7,-4,3,5],[6,-6,18,6]],k:"cccrrw"}),e.led("picoLed",14,Y,4.4,"g"),e.anchor(-2.5,Y+1.5,.5)});Ae("bbB","BREADBOARD \xB7 400",395.2,315.5,(i,e)=>{fo(i,30,5,{w:81,d:54.4,h:8.5}),e.anchor(0,8.6,0)});Ae("atmega","ATMEGA328P-PU \xB7 16 MHZ",391.3,315.5,(i,e)=>{Di(i,1.5,0,14,{y:8.5,t:[["2248 \xB7 328",1.1],["ATMEGA328P-PU",1.4]]}),wn(i,-24.8,-.5,6.2,{y:8.5,h:3.4,up:1.6,m:K.black,c:K.black}),Nn(i,6.5,7.2,10.6,4.2,3.2,"16.000",{y:8.5,h:1.3}),i.slab(2.9,8.5,-11.4,3.6,4.2,2.4,.6,K.blueP,{n:2}),uo(i,[8.2,-12.6],[23.5,-12.6],8.5+.3,"rrnd",{L:5.8,r:1,c:[212,220,218]}),Cl(i,24.7,8.5+1.2,-9.2,[245,70,58],e.ch("atmLed"),2.55,{legs:1.4}),uo(i,[-15.3,10.5],[-15.3,18.2],8.5+.3,"nkkd",{L:5.2,r:1,c:[214,212,208]}),i.slab(5.5,8.5,14.2,2.4,4.2,1.4,.5,K.yellow,{n:2}),i.slab(8.2,8.5,14.2,2.4,4.2,1.4,.5,K.yellow,{n:2}),e.anchor(1.5,8.5+4.5,0)});Ae("ft232","FT232RL \xB7 USB-TTL",455.2,367,(i,e)=>{Ve(i,18.3,32.5,He.violet,{rc:.7,seed:271,n:20,feet:[[-7.2,-14.2],[7.2,-14.2],[-7.2,14.2],[7.2,14.2]],fr:1.3,draw:t=>{te(t,"FT232RL",0,5.2,1.1,{col:Ce})}}),zt(i,0,-15.4,6,"-z"),i.slab(5.6,Y,-10.2,5,5.8,5.6,.3,K.yellow,{b:.2,n:1}),qe(i,0,-1.2,10.2,5.4,1.5,{legs:10,lw:.28,t:[["FT232RL",1.1]]}),Sn(i,0,12,"+z",7.8,3.8,9.2),Pe(i,-5.8,-9.8,"c"),Pe(i,-5.8,5.8,"r"),e.led("ftTx",-6.2,Y,10.4,"r"),e.led("ftRx",6.2,Y,10.4,"g"),e.anchor(0,Y+2.5,0)});Ae("bat18650","2 \xD7 18650 \xB7 7.4 V",397,377.5,(i,e)=>{let o=oe([50,44,46],.6),a=oe([32,24,25],.65);i.box(0,0,0,78,2.4,47,o),i.box(0,2.4,-47/2+2.4/2,78,18.8-2.4,2.4,a,{mt:o}),i.box(0,2.4,47/2-2.4/2,78,18.8-2.4,2.4,a,{mt:o}),i.box(-78/2+2.4/2,2.4,0,2.4,18.8-2.4,47-2*2.4,a,{mt:o}),i.box(78/2-2.4/2,2.4,0,2.4,18.8-2.4,47-2*2.4,a,{mt:o}),i.box(0,2.4,0,78-2*2.4,14,1.6,a,{mt:o});let l=oe([116,194,134],.42),c=oe([44,38,36],.48),f=Et(i,10,12,[44,38,36],u=>{te(u,"3.7V 2600",0,-2,1.4,{col:"#fff"}),te(u,"18650",0,1.6,2.4,{col:"#fff",w:800})},{key:"b18650_band"});for(let u of[-10.8,10.8])i.push(0,11.6,u,0,0,-po/2),i.cyl(0,-32.6,0,8.9,65.2,l,{seg:28,b:.6}),i.cyl(0,-30.2,0,9,1.6,K.white,{seg:28}),i.cyl(0,28.6,0,9,1.6,K.white,{seg:28}),i.cyl(0,2,0,9.05,9.6,c,{seg:28}),i.cyl(0,-34.2,0,3.8,1.8,K.steel,{seg:16}),i.cyl(0,32.6,0,4.4,1.8,K.steel,{seg:16}),i.pop(),i.quad([[2.2,20.72,u-4.2],[2.2,20.72,u+4.2],[11.4,20.72,u+4.2],[11.4,20.72,u-4.2]],st(.5),f);i.box(-78/2-1.2,8,-3.5,2.2,4,5.2,K.black),i.box(-78/2-1.4,8.5,6.2,1.6,2.8,2.8,K.red),e.anchor(0,21,0)});Ae("lm2596","LM2596 \xB7 5 V",313.1,363,(i,e)=>{Ve(i,43,22,He.blue,{rc:.9,seed:281,n:24,holes:[[-19.5,-5.5,2.1,1],[19.5,-5.5,2.1,1],[-19.5,5.5,2.1,1],[19.5,5.5,2.1,1]],draw:n=>{te(n,"IN+",-19,-8.8,.9,{col:Ce}),te(n,"OUT+",18,-8.8,.9,{col:Ce})}}),Mn(i,-15.6,-6.4,3.6,9.2),Mn(i,14.8,-6.2,3.6,9.2);let t=Et(i,11.6,11.6,[44,42,42],n=>te(n,"330",0,0,3.6,{col:"#fff",w:800}),{key:"ind330"});i.lathe(-7.6,Y,.8,[[0,7.6],[5.8,7.6],[6.2,7],[6.2,0]],K.black,{seg:28,top:t,crease:.45}),Rl(i,3.2,-7.4,9.6,4.6,9.8,{sx:3,r:1.5}),qe(i,6.8,1.8,10,9.2,4.2,{legs:5,lw:.65,ext:1.4,t:[["-ADJ",1.25],["LM2596S",1.5]]}),i.box(-17.4,Y,5.6,4.6,2.2,2.8,K.black),e.led("lmLed",14.5,Y,5.8,"r"),e.anchor(-7.6,Y+8,.8)});Ae("mpu6050","MPU-6050 \xB7 6 AXIS",261.1,313.4,(i,e)=>{Ve(i,21.2,16.7,He.blue,{rc:.8,seed:291,n:16,holes:[[-7.6,-5.2,2.2,1.1],[7.6,-5.2,2.2,1.1]],draw:t=>{te(t,"GY-521",0,-5.6,1,{col:Ce})}}),tt(i,0,5.6,8),qe(i,0,-1,4.2,4.2,1,{t:[["6050",.8]]}),Pe(i,-6,.5,"c"),Pe(i,6,.5,"r"),Pe(i,-4.5,-5,"c"),e.led("mpuLed",5.2,Y,-5.2,"g"),e.anchor(0,Y+2,0)});Ae("digispark","DIGISPARK \xB7 ATTINY85",525.2,345.5,(i,e)=>{Ve(i,18.3,16,He.black,{rc:.6,seed:301,n:10,feet:[[-7.2,-6.2],[7.2,-6.2],[-7.2,6.2],[7.2,6.2]],fr:1.2,draw:n=>{te(n,"DIGISPARK",1,5.8,.9,{col:Ce})}}),tt(i,-6.6,0,6,"z"),tt(i,4.4,-5.6,3),qe(i,1.6,-1.2,5.2,4.2,1.5,{legs:4,lw:.4,t:[["T85",.95]]}),qe(i,1.6,4.4,4.2,2.4,1.2,{legs:3,lw:.5}),i.box(0,Y-1.4,10.5,12,1.6,6,K.black);let t=Et(i,18.4,24.4,[38,36,37],n=>te(n,"USB 2.0",0,0,2,{col:"rgba(210,208,204,.88)"}),{key:"digi_usb"});i.slab(0,.6,25,18.4,9.4,24.4,.8,st(.5),{top:t,side:K.black,b:.4,n:2}),i.push(0,5,37.2,0,po/2,0),i.cyl(0,0,0,3.6,6.2,K.house,{seg:16}),i.pop(),e.led("digiPwr",-2,Y,-5.2,"r"),e.led("digiLed",-2,Y,3.5,"g"),e.anchor(0,Y+3,4)});Ae("bme280","BME280",496.8,323.5,(i,e)=>{Ve(i,13.5,11,He.violet,{rc:.6,seed:311,n:8,holes:[[-4.1,-2.8,1.9,.95]],feet:[[-5,-3.8],[5,-3.8],[-5,3.8],[5,3.8]],fr:1.1}),i.box(-.5,Y,1,2.8,1.1,2.8,K.steel),Pe(i,-4,2.5,"c"),Pe(i,.5,-2.8,"r"),tt(i,4.8,0,4,"z"),e.anchor(0,Y+2,0)});Ae("ttp223","TTP223 \xB7 TOUCH",563.2,313.8,(i,e)=>{Ve(i,15,12.5,He.red,{rc:.6,seed:321,n:6,feet:[[-5.8,-4.5],[5.8,-4.5],[-5.8,4.5],[5.8,4.5]],fr:1.1,draw:t=>{t.strokeStyle="rgba(255,244,242,.92)",t.lineWidth=.7,t.beginPath(),t.arc(2,0,4.4,0,7),t.stroke(),t.beginPath(),t.arc(2,0,2.3,0,7),t.stroke(),Bt(t,2,0,.8,"#fff")}}),tt(i,-5.4,0,3,"z"),e.led("ttpLed",-2.6,Y,3.6,"r"),e.anchor(2,Y+1.5,0)});Ae("dht11","DHT11",362.1,249,(i,e)=>{Ve(i,14.2,28.6,He.blue,{rc:.8,seed:331,n:10,holes:[[0,11.4,2,1]],feet:[[-5.2,-12],[5.2,-12],[-5.2,12],[5.2,12]],fr:1.2}),zt(i,0,-13,3,"-z");let t=i.at.put(12.2,15.6,n=>{n.fillStyle=re([132,198,238]),n.fillRect(-1,-1,14.2,17.6),n.fillStyle=re([74,124,168]);for(let s=0;s<3;s++)for(let r=0;r<4;r++)n.fillRect(1.4+r*2.5,2.4+s*3.8,1.6,2.4)},{key:"dht11_cage"});i.slab(0,Y,1.6,12.2,5.6,15.6,.4,st(.48),{top:t,side:oe([104,168,214],.52),b:.25,n:1}),e.anchor(0,Y+6,1.6)});Ae("pir","PIR \xB7 HC-SR501",328.2,251.6,(i,e)=>{i.slab(0,0,0,26.2,2.4,35.2,.8,K.black,{n:1}),Ve(i,25.8,34.8,He.green,{y:4,rc:.8,seed:341,n:16,feet:0}),zt(i,0,-16.8,3,"-z",{y:4}),Rl(i,9,-13.4,5.4,5.4,4.4,{y:4}),Rl(i,9,11.4,5.4,5.4,4.4,{y:4});let t=oe([235,230,226],.52);i.slab(-.4,4,-.8,23.2,1.8,23.2,.4,t,{n:1});let n=11.4,s=10.6,r=[[0,s],[n*.36,s*.94],[n*.68,s*.74],[n*.9,s*.44],[n,0]];i.facet(-.4,5.8,-.8,r,10,t),e.anchor(-.4,16.5,-.8)});Ae("joystick","JOYSTICK",277.6,243.3,(i,e)=>{Ve(i,36.3,30,He.black,{rc:1,seed:351,n:16,holes:[[-14.2,-11.2,2.4,1.2],[14.2,-11.2,2.4,1.2],[-14.2,11.2,2.4,1.2],[14.2,11.2,2.4,1.2]],draw:t=>{["GND","+5V","VRx","VRy","SW"].forEach((n,s)=>te(t,n,11.5,-6.5+s*2.54,.85,{col:Ce}))}}),zt(i,16.6,-1.5,5,"+x"),i.slab(-13.4,Y,-1.8,5.8,7.6,13,.3,K.blueP,{b:.2,n:1}),i.slab(-2,Y,10.6,12.2,7.6,5.8,.3,K.blueP,{b:.2,n:1}),i.slab(-2,Y,-1.8,15.6,9.2,15.6,.5,K.black,{b:.25,n:1}),e.mover("stick",-2,Y+8.6,-1.8,t=>{t.lathe(0,0,0,[[0,9.2],[5.4,8.8],[7.6,6.8],[8.6,3.6],[8.6,0]],K.alu,{seg:28,crease:.8}),t.lathe(0,9,0,[[0,9.8],[6.4,9.6],[9.2,10.6],[10.6,9],[10.8,5.2],[9.4,2],[6,0]],oe([36,34,35],.55),{seg:28,crease:.7})}),e.anchor(-2,32,-1.8)});Ae("ds18b20","DS18B20 \xB7 PROBE",235,419.2,(i,e)=>{Ve(i,22,15.5,He.green,{rc:.8,seed:361,n:12,feet:[[-8.5,-5.8],[8.5,-5.8],[-8.5,5.8],[8.5,5.8]],fr:1.2}),Xn(i,0,-3.6,3,{rot:po,p:5.08,h:9.8,d:7.8}),tt(i,0,4.2,3),Pe(i,-7.2,4,"r");let t=[[0,7.6,-8],[2,7.4,-15.5],[12,6.2,-19.5],[26,4.6,-15.5],[44,3.2,-7.2],[64,3,-4.6],[82,3.2,-4.8]];i.tube(t,2.1,K.black,{seg:10,n:28}),i.push(82,3.2,-4.8,0,0,-po/2),i.lathe(0,0,0,[[0,54],[2.4,53.6],[3,52],[3,0]],K.steel,{seg:20,crease:.7}),i.pop(),e.anchor(95,6.5,-4.8)});Ae("pam8403","PAM8403 \xB7 3 W",188.8,417.2,(i,e)=>{Ve(i,23.9,21.5,He.green,{rc:.8,seed:371,n:18,feet:[[-9.6,-8.5],[9.6,-8.5],[-9.6,8.5],[9.6,8.5]],fr:1.2,draw:a=>{te(a,"PAM8403",-2.5,8.6,1,{col:Ce})}}),Mn(i,-8.6,-.4,3,6.4),qe(i,-1.6,-2.2,5.2,4,1.3,{legs:5,lw:.32,t:[["8403",.85]]}),tt(i,0,-8.5,3);let t=6.4,n=-1;i.slab(t,Y,n,9.6,3.6,9.6,.3,K.white,{n:1});let s=Et(i,11.4,11.4,[76,134,228],a=>{gt(a,[[0,.6],[0,4.8]],.9,"#fff")},{key:"pam_knob"}),r=[],o=16;for(let a=0;a<o*2;a++){let l=a/(o*2)*2*po,c=a%2?5.2:5.8;r.push([t+c*Math.cos(l),n+c*Math.sin(l)])}i.prism(r,Y+3.6,6.2,st(.45),{top:s,side:oe([56,112,206],.48),uv:[t-5.7,n-5.7,t+5.7,n+5.7]}),e.led("pamLed",-6.8,Y,6.2,"r"),e.anchor(0,Y+6,0)});Ae("speaker","SPEAKER \xB7 40 MM",137.5,413,(i,e)=>{let t=oe([34,32,33],.62),n=oe([26,24,25],.72),s=oe([44,42,43],.48);i.lathe(0,0,0,[[0,6.4],[5.8,6.2],[9.6,5.2],[10.4,4.6],[17.8,8.6],[19.6,9.5],[21.8,9.5],[21.8,7.6],[19.2,5.4],[15.5,2.2],[14,0]],n,{seg:48,crease:.75,m:[t,t,t,n,s,s,t,t,t,t]});let r=Et(i,5.8,10.2,[232,224,206],o=>{Bt(o,.6,-2.5,1.1,re([190,184,176])),Bt(o,.6,2.5,1.1,re([190,184,176])),te(o,"-",-1.6,-2.5,1.6,{col:re([50,48,48])}),te(o,"+",-1.6,2.5,1.6,{col:re([220,62,58])})},{key:"spk_tab"});i.slab(22.4,1.2,0,5.8,2.2,10.2,.4,st(.55),{top:r,side:K.cream,n:1}),e.anchor(0,9.6,0)});var ns={mcu:{label:"\u4E3B\u63A7\u9635\u5217",color:"#38bdf8",step:3,explodeY:66},power:{label:"\u7535\u6E90\u4E0E\u9A71\u52A8",color:"#ef4444",step:4,explodeY:54},actuator:{label:"\u6267\u884C\u673A\u6784",color:"#f59e0b",step:5,explodeY:82},display:{label:"\u663E\u793A\u4E0E\u706F\u6548",color:"#0fb59b",step:5,explodeY:94},sensor:{label:"\u4F20\u611F\u4E0E\u4EBA\u673A",color:"#22c55e",step:5,explodeY:74},rf:{label:"\u5C04\u9891\u4E0E\u8C03\u8BD5",color:"#a855f7",step:5,explodeY:88},interconnect:{label:"\u9762\u5305\u677F\u4E0E\u5668\u4EF6",color:"#94a3b8",step:3,explodeY:36}},p3={uno:{zh:"UNO R3 \u4E3B\u63A7\u677F",sub:"mcu",massG:25.4,rail:"5V",buses:["SPI","I2C","UART","PWM"],pluggable:!0,note:"ATmega328P \xB7 CH340G \u6838\u5FC3\u8C03\u5EA6\u5668"},bluepill:{zh:"Blue Pill STM32",sub:"mcu",massG:8.6,rail:"3.3V",buses:["SPI","I2C","UART"],pluggable:!0,note:"STM32F103C8T6 72MHz ARM Cortex-M3"},esp32:{zh:"ESP32-WROOM-32",sub:"mcu",massG:10.4,rail:"3.3V",buses:["UART","SPI","I2C"],pluggable:!0,note:"\u53CC\u6838 240MHz Wi-Fi/BLE 2.4GHz \u5C04\u9891\u4E3B\u63A7"},nano:{zh:"Arduino Nano",sub:"mcu",massG:6.8,rail:"5V",buses:["UART","PWM"],pluggable:!0,note:"\u7D27\u51D1\u578B ATmega328P \u534F\u5904\u7406\u5668"},promicro:{zh:"Pro Micro 32U4",sub:"mcu",massG:5.4,rail:"5V",buses:["UART","I2C"],pluggable:!0,note:"\u539F\u751F USB HID \u534F\u63A7\u677F"},pico:{zh:"Raspberry Pi Pico",sub:"mcu",massG:4.9,rail:"3.3V",buses:["SPI","I2C","PWM"],pluggable:!0,note:"RP2040 \u53CC\u6838 PIO \u5B9E\u65F6\u6CE2\u5F62\u53D1\u751F\u5668"},atmega:{zh:"ATmega328P-PU \u88F8\u7247",sub:"mcu",massG:3.2,rail:"5V",buses:["UART"],pluggable:!0,note:"16MHz \u6700\u5C0F\u7CFB\u7EDF\u9A8C\u8BC1\u82AF\u7247"},lilypad:{zh:"LilyPad 328",sub:"mcu",massG:4.5,rail:"5V",buses:["PWM"],pluggable:!0,note:"\u5706\u5F62\u53EF\u7A7F\u6234\u8282\u70B9\u63A7\u5236\u5668"},digispark:{zh:"Digispark ATtiny85",sub:"mcu",massG:2.8,rail:"5V",buses:["PWM"],pluggable:!0,note:"\u5FAE\u578B USB \u8F85\u52A9\u89E6\u53D1\u5668"},l298n:{zh:"L298N \u53CCH\u6865\u9A71\u52A8",sub:"power",massG:28.5,rail:"9V",buses:["PWM"],pluggable:!0,note:"\u53CC\u5168\u6865 2A/\u76F8 \xB7 6\u7FC5\u7247\u9633\u6781\u94DD\u6563\u70ED\u5668"},a4988:{zh:"A4988 \u6B65\u8FDB\u9A71\u52A8",sub:"power",massG:4.8,rail:"9V",buses:["PWM"],pluggable:!0,note:"1/16 \u5FAE\u6B65\u6052\u6D41\u65A9\u6CE2\u9A71\u52A8\u677F"},uln2003:{zh:"ULN2003 \u8FBE\u6797\u987F\u9635",sub:"power",massG:7.4,rail:"5V",buses:["PWM"],pluggable:!0,note:"\u56DB\u76F8\u6B65\u8FDB\u9A71\u52A8\u4E0E A/B/C/D \u76F8\u5E8F\u6307\u793A"},lm2596:{zh:"LM2596 \u964D\u538B\u7A33\u538B",sub:"power",massG:12.6,rail:"9V",buses:[],pluggable:!0,note:"9V/7.4V \u2192 5.0V 3A \u9AD8\u6548 DC-DC"},bat9v:{zh:"9V \u529F\u7387\u7535\u6C60",sub:"power",massG:46,rail:"9V",buses:[],pluggable:!0,note:"\u9AD8\u538B\u7535\u673A\u603B\u7EBF\u72EC\u7ACB\u4F9B\u7535\u6E90"},bat18650:{zh:"2\xD718650 \u7535\u6C60\u76D2",sub:"power",massG:108.5,rail:"9V",buses:[],pluggable:!0,note:"7.4V \u4E32\u8054\u4E3B\u50A8\u80FD\u7535\u6C60\u7EC4"},lipo:{zh:"500mAh LiPo \u7535\u6C60",sub:"power",massG:14.2,rail:"3.3V",buses:[],pluggable:!0,note:"3.7V \u4FBF\u643A\u4F20\u611F\u5B50\u7CFB\u7EDF\u4F9B\u7535"},tp4056:{zh:"TP4056 \u9502\u7535\u5145\u4FDD",sub:"power",massG:3.1,rail:"5V",buses:[],pluggable:!0,note:"1A \u7EBF\u6027\u6052\u6D41\u6052\u538B\u5145\u7535\u7BA1\u7406"},usbc:{zh:"USB-C \u7535\u6E90\u5165\u53E3",sub:"power",massG:2.6,rail:"5V",buses:[],pluggable:!0,note:"5V \u903B\u8F91\u4E3B\u603B\u7EBF\u8F93\u5165\u63A5\u53E3"},ina219:{zh:"INA219 \u7535\u6D41\u91C7\u6837",sub:"power",massG:3.6,rail:"5V",buses:["I2C"],pluggable:!0,note:"\u9AD8\u4FA7 12-bit \u529F\u7387/\u7535\u6D41\u5B9E\u65F6\u76D1\u6D4B"},relay:{zh:"5V \u529F\u7387\u7EE7\u7535\u5668",sub:"power",massG:18.2,rail:"5V",buses:["PWM"],pluggable:!0,note:"SRD-05VDC 10A \u9694\u79BB\u901A\u65AD\u6267\u884C\u5668"},pca9685:{zh:"PCA9685 16\u8DEFPWM",sub:"power",massG:7.8,rail:"5V",buses:["I2C","PWM"],pluggable:!0,note:"12-bit I2C \u6269\u5C55\u8235\u673A\u9635\u5217\u63A7\u5236\u5668"},nema17:{zh:"NEMA 17 \u6B65\u8FDB\u7535\u673A",sub:"actuator",massG:282,rail:"9V",buses:["PWM"],pluggable:!0,note:"17HS4401 42mm \xB7 0.42 N\xB7m \xB7 GT2 \u540C\u6B65\u8F6E"},stepper28:{zh:"28BYJ-48 \u51CF\u901F\u6B65\u8FDB",sub:"actuator",massG:34,rail:"5V",buses:["PWM"],pluggable:!0,note:"5V 1/64 \u9F7F\u8F6E\u51CF\u901F\u56DB\u76F8\u6B65\u8FDB\u7535\u673A"},ttmotor:{zh:"TT \u51CF\u901F\u76F4\u6D41\u8F6E",sub:"actuator",massG:48.5,rail:"9V",buses:["PWM"],pluggable:!0,note:"6V \u51CF\u901F\u7BB1 + 65mm \u6A61\u80F6\u7F16\u7801\u6D4B\u901F\u8F6E"},servoA:{zh:"SG90 \u523B\u5EA6\u8235\u673A",sub:"actuator",massG:14.5,rail:"5V",buses:["PWM"],pluggable:!0,interactive:"servo",note:"D10 PWM 0\u2013180\xB0 \u53EF\u76F4\u63A5\u62D6\u62FD\u62E8\u52A8\u6446\u81C2"},servoPan:{zh:"SG90 \u6C34\u5E73\u4E91\u53F0\u8235\u673A",sub:"actuator",massG:14.2,rail:"5V",buses:["PWM"],pluggable:!0,note:"PCA9685 CH14 \u6C34\u5E73\u626B\u63CF\u8235\u673A"},servoTilt:{zh:"SG90 \u4FEF\u4EF0\u4E91\u53F0\u8235\u673A",sub:"actuator",massG:14.2,rail:"5V",buses:["PWM"],pluggable:!0,note:"PCA9685 CH15 \u4FEF\u4EF0\u626B\u63CF\u8235\u673A"},speaker:{zh:"40mm \u626C\u58F0\u5668",sub:"actuator",massG:16.8,rail:"5V",buses:["PWM"],pluggable:!0,note:"PAM8403 3W \u97F3\u9891\u529F\u653E\u7EC8\u7AEF"},lcd:{zh:"LCD 1602 \u5B57\u7B26\u5C4F",sub:"display",massG:34.5,rail:"5V",buses:["I2C"],pluggable:!0,note:"I2C 16\xD72 \u84DD\u5E95\u80CC\u5149\u72B6\u6001\u7EC8\u7AEF"},oled:{zh:"OLED 0.96 \u82F1\u5BF8\u5C4F",sub:"display",massG:5.8,rail:"3.3V",buses:["I2C"],pluggable:!0,note:"SSD1306 128\xD764 \u53CC\u8272\u6CE2\u5F62\u4E0E\u8109\u5BBD\u76D1\u6D4B"},gc9a01:{zh:"GC9A01 \u5706\u5F62\u5F69\u5C4F",sub:"display",massG:11.4,rail:"3.3V",buses:["SPI"],pluggable:!0,note:'1.28" 240\xD7240 SPI \u4EEA\u8868\u7535\u6D41\u8868\u76D8'},tm1637:{zh:"TM1637 \u56DB\u4F4D\u6570\u7801\u7BA1",sub:"display",massG:8.2,rail:"5V",buses:["I2C"],pluggable:!0,note:"4-Digit 7\u6BB5\u8BA1\u6570\u5668\u4E0E\u7F16\u7801\u5668\u8BFB\u6570"},max7219:{zh:"MAX7219 8\xD78 \u70B9\u9635",sub:"display",massG:13.6,rail:"5V",buses:["SPI"],pluggable:!0,note:"SPI \u7EA7\u8054 64 \u70B9\u9891\u8C31/\u72B6\u6001\u70B9\u9635"},ring:{zh:"WS2812\xD716 \u5F69\u706F\u73AF",sub:"display",massG:6.4,rail:"5V",buses:["PWM"],pluggable:!0,note:"\u5355\u7EBF\u5BFB\u5740\u5168\u5F69 RGB \u73AF\u5F62\u706F\u5E26"},stick:{zh:"WS2812\xD78 \u5F69\u706F\u6761",sub:"display",massG:3.2,rail:"5V",buses:["PWM"],pluggable:!0,note:"8 \u9897\u4E32\u8054 VU \u7535\u5E73/\u72B6\u6001\u706F\u6761"},leds8:{zh:"8 \u8DEF\u76F4\u63D2 LED \u6392\u706F",sub:"display",massG:3.4,rail:"5V",buses:["SPI"],pluggable:!0,note:"74HC595 \u9A71\u52A8 8 \u4F4D\u79FB\u4F4D\u6D41\u6C34\u6307\u793A"},ky040:{zh:"KY-040 \u65CB\u8F6C\u7F16\u7801\u5668",sub:"sensor",massG:9.2,rail:"5V",buses:["PWM"],pluggable:!0,interactive:"ky040",note:"\u6B63\u4EA4\u7F16\u7801\u65CB\u94AE\uFF08\u53EF\u76F4\u63A5\u62D6\u62FD\u65CB\u8F6C\uFF09"},joystick:{zh:"\u53CC\u8F74\u6447\u6746\u6A21\u5757",sub:"sensor",massG:11.6,rail:"5V",buses:[],pluggable:!0,interactive:"joystick",note:"X/Y \u6A21\u62DF\u7535\u4F4D\u5668\u6447\u6746\uFF08\u53EF\u76F4\u63A5\u62D6\u62FD\u503E\u659C\uFF09"},pot:{zh:"10K \u65CB\u8F6C\u7535\u4F4D\u5668",sub:"sensor",massG:6.5,rail:"5V",buses:[],pluggable:!0,interactive:"pot",note:"A0 \u6A21\u62DF\u91C7\u6837\u4E0E PWM \u5360\u7A7A\u6BD4\u65CB\u94AE"},keypad:{zh:"4\xD74 \u77E9\u9635\u952E\u76D8",sub:"sensor",massG:15.8,rail:"5V",buses:[],pluggable:!0,note:"16 \u952E\u8584\u819C\u8F93\u5165\uFF08\u70B9\u51FB\u89E6\u53D1\u97F3\u8C03\u6309\u952E\uFF09"},hcsr04:{zh:"HC-SR04 \u8D85\u58F0\u6CE2\u6D4B\u8DDD",sub:"sensor",massG:8.9,rail:"5V",buses:["PWM"],pluggable:!0,note:"40kHz \u58F0\u7EB3\u56DE\u6CE2\u975E\u63A5\u89E6\u6D4B\u8DDD"},mpu6050:{zh:"MPU-6050 \u516D\u8F74 IMU",sub:"sensor",massG:2.4,rail:"3.3V",buses:["I2C"],pluggable:!0,note:"3\u8F74\u9640\u87BA\u4EEA + 3\u8F74\u52A0\u901F\u5EA6\u8BA1"},bme280:{zh:"BME280 \u6E29\u6E7F\u6C14\u538B",sub:"sensor",massG:1.9,rail:"3.3V",buses:["I2C"],pluggable:!0,note:"\u9AD8\u7CBE\u5EA6\u73AF\u5883\u6E29\u6E7F\u5EA6\u4E0E\u5927\u6C14\u538B\u4F20\u611F"},dht11:{zh:"DHT11 \u6E29\u6E7F\u5EA6\u6A21\u5757",sub:"sensor",massG:3.1,rail:"5V",buses:[],pluggable:!0,note:"\u5355\u603B\u7EBF\u73AF\u5883\u76D1\u6D4B\u53C2\u8003\u8282\u70B9"},pir:{zh:"HC-SR501 \u4EBA\u4F53\u7EA2\u5916",sub:"sensor",massG:7.2,rail:"5V",buses:[],pluggable:!0,note:"\u83F2\u6D85\u5C14\u900F\u955C\u70ED\u91CA\u7535\u89E6\u53D1\u5668"},ttp223:{zh:"TTP223 \u7535\u5BB9\u89E6\u6478",sub:"sensor",massG:1.8,rail:"5V",buses:[],pluggable:!0,note:"\u5355\u70B9\u7535\u5BB9\u5F0F\u89E6\u6478\u5F00\u5173"},ds3231:{zh:"DS3231 \u7CBE\u5BC6\u65F6\u949F",sub:"sensor",massG:8.4,rail:"3.3V",buses:["I2C"],pluggable:!0,note:"\u6E29\u8865\u6676\u632F RTC + CR2032 \u5907\u4EFD\u7535\u6C60"},ds18b20:{zh:"DS18B20 \u6E29\u5EA6\u63A2\u5934",sub:"sensor",massG:4.2,rail:"5V",buses:[],pluggable:!0,note:"1-Wire \u6563\u70ED\u7247\u8868\u9762\u6E29\u5EA6\u63A2\u6D4B"},hx711:{zh:"HX711 24\u4F4D\u79F0\u91CDADC",sub:"sensor",massG:3.1,rail:"5V",buses:[],pluggable:!0,note:"\u60E0\u65AF\u901A\u7535\u6865\u9AD8\u7CBE\u5EA6\u4EEA\u8868\u653E\u5927"},loadcell:{zh:"5kg \u60AC\u81C2\u79F0\u91CD\u4F20\u611F",sub:"sensor",massG:32.5,rail:"5V",buses:[],pluggable:!0,note:"\u94DD\u5408\u91D1\u5E94\u53D8\u7247\u63A8\u529B/\u8F7D\u8377\u6807\u5B9A\u6881"},piezo:{zh:"\u65E0\u6E90\u8702\u9E23\u5668",sub:"sensor",massG:4.1,rail:"5V",buses:["PWM"],pluggable:!0,note:"PWM \u97F3\u9891\u65B9\u6CE2\u62A5\u8B66\u5668"},pam8403:{zh:"PAM8403 3W \u529F\u653E",sub:"sensor",massG:2.8,rail:"5V",buses:["PWM"],pluggable:!0,note:"\u53CC\u58F0\u9053 D \u7C7B\u97F3\u9891\u9A71\u52A8"},nrf24:{zh:"nRF24L01+ 2.4GHz",sub:"rf",massG:2.4,rail:"3.3V",buses:["SPI"],pluggable:!0,note:"2.4GHz ISM \u9891\u6BB5 PCB \u86C7\u5F62\u5929\u7EBF\u6536\u53D1\u5668"},hc05:{zh:"HC-05 \u84DD\u7259\u900F\u4F20",sub:"rf",massG:3.8,rail:"5V",buses:["UART"],pluggable:!0,note:"2.4GHz \u84DD\u7259\u4E32\u53E3\u65E0\u7EBF\u8C03\u8BD5"},esp01:{zh:"ESP-01 Wi-Fi \u6A21\u5757",sub:"rf",massG:2.2,rail:"3.3V",buses:["UART"],pluggable:!0,note:"ESP8266 \u65E0\u7EBF\u9065\u6D4B\u8F85\u52A9\u94FE\u8DEF"},rc522:{zh:"RC522 NFC/RFID",sub:"rf",massG:11.2,rail:"3.3V",buses:["SPI"],pluggable:!0,note:"13.56MHz \u5E73\u9762\u7EBF\u5708\u5C04\u9891\u8BFB\u5361\u5668"},microsd:{zh:"MicroSD \u5B58\u50A8\u5361\u69FD",sub:"rf",massG:3.6,rail:"3.3V",buses:["SPI"],pluggable:!0,note:"SPI \u9AD8\u901F\u65E5\u5FD7\u4E0E\u56FA\u4EF6\u9ED1\u5323\u5B50"},logic8:{zh:"Logic 8 \u903B\u8F91\u5206\u6790\u4EEA",sub:"rf",massG:36.4,rail:"5V",buses:["SPI","I2C","UART","PWM"],pluggable:!0,note:"24MHz 8\u901A\u9053\u5B9E\u65F6\u6570\u5B57\u6CE2\u5F62\u6355\u83B7"},stlink:{zh:"ST-LINK V2 \u4EFF\u771F\u5668",sub:"rf",massG:13.8,rail:"3.3V",buses:["UART"],pluggable:!0,note:"STM32 SWD \u5728\u7EBF\u70E7\u5F55\u4E0E\u5355\u6B65\u8C03\u8BD5"},ft232:{zh:"FT232RL USB-TTL",sub:"rf",massG:5.2,rail:"5V",buses:["UART"],pluggable:!0,note:"\u9694\u79BB\u4E32\u53E3\u6865\u63A5\u4E0E\u56FA\u4EF6\u4E0B\u8F7D\u5668"},bbA:{zh:"830\u5B54\u4E3B\u9762\u5305\u677F A",sub:"interconnect",massG:84,rail:"5V",buses:["SPI","I2C","PWM"],pluggable:!1,note:"\u4E2D\u592E\u603B\u7EBF\u5206\u914D\u4E0E\u5206\u7ACB\u5143\u4EF6\u539F\u578B\u533A"},bbB:{zh:"400\u5B54\u526F\u9762\u5305\u677F B",sub:"interconnect",massG:42.5,rail:"5V",buses:["UART"],pluggable:!1,note:"ATmega328P \u88F8\u7247\u4E0E\u7535\u5E73\u8F6C\u6362\u539F\u578B\u533A"},bbC:{zh:"400\u5B54\u4F20\u611F\u9762\u5305\u677F C",sub:"interconnect",massG:42.5,rail:"5V",buses:["PWM"],pluggable:!1,note:"\u8D85\u58F0/\u8702\u9E23\u5668\u4F20\u611F\u8C03\u7406\u9762\u5305\u677F"},sr595:{zh:"2\xD774HC595 \u79FB\u4F4D\u82AF\u7247",sub:"interconnect",massG:2.6,rail:"5V",buses:["SPI"],pluggable:!0,note:"SPI \u4E32\u5165\u5E76\u51FA IO \u6269\u5C55\u5BC4\u5B58\u5668"},tray:{zh:"\u5907\u7528 IC \u9632\u9759\u7535\u6D77\u7EF5\u76D8",sub:"interconnect",massG:18,rail:"GND",buses:[],pluggable:!0,note:"9 \u9897\u5907\u7528\u903B\u8F91\u4E0E\u8FD0\u653E\u82AF\u7247\u6536\u7EB3\u6258\u76D8"}},Th=[{rail:"9V",from:"bat9v",to:"l298n"},{rail:"9V",from:"bat9v",to:"a4988"},{rail:"9V",from:"l298n",to:"nema17"},{rail:"9V",from:"l298n",to:"ttmotor"},{rail:"9V",from:"a4988",to:"nema17"},{rail:"9V",from:"bat18650",to:"lm2596"},{rail:"5V",from:"lm2596",to:"uno"},{rail:"5V",from:"usbc",to:"ina219"},{rail:"5V",from:"ina219",to:"pca9685"},{rail:"5V",from:"pca9685",to:"servoPan"},{rail:"5V",from:"pca9685",to:"servoTilt"},{rail:"5V",from:"uno",to:"bbA"},{rail:"5V",from:"bbA",to:"lcd"},{rail:"5V",from:"bbA",to:"servoA"},{rail:"5V",from:"bbA",to:"max7219"},{rail:"5V",from:"bbA",to:"uln2003"},{rail:"5V",from:"uln2003",to:"stepper28"},{rail:"5V",from:"uno",to:"ring"},{rail:"5V",from:"ring",to:"relay"},{rail:"5V",from:"ring",to:"stick"},{rail:"5V",from:"relay",to:"tm1637"},{rail:"5V",from:"uno",to:"nano"},{rail:"5V",from:"uno",to:"logic8"},{rail:"3.3V",from:"uno",to:"oled"},{rail:"3.3V",from:"uno",to:"esp32"},{rail:"3.3V",from:"uno",to:"pico"},{rail:"3.3V",from:"pico",to:"mpu6050"},{rail:"3.3V",from:"bluepill",to:"nrf24"},{rail:"3.3V",from:"bluepill",to:"rc522"},{rail:"3.3V",from:"bluepill",to:"stlink"},{rail:"3.3V",from:"esp32",to:"microsd"},{rail:"3.3V",from:"nano",to:"gc9a01"},{rail:"3.3V",from:"tp4056",to:"lipo"},{rail:"3.3V",from:"lipo",to:"lilypad"}],lf=[{bus:"SPI",from:"uno",to:"max7219"},{bus:"SPI",from:"uno",to:"sr595"},{bus:"SPI",from:"sr595",to:"leds8"},{bus:"SPI",from:"bluepill",to:"nrf24"},{bus:"SPI",from:"bluepill",to:"rc522"},{bus:"SPI",from:"esp32",to:"microsd"},{bus:"SPI",from:"nano",to:"gc9a01"},{bus:"I2C",from:"uno",to:"oled"},{bus:"I2C",from:"uno",to:"lcd"},{bus:"I2C",from:"uno",to:"pca9685"},{bus:"I2C",from:"pca9685",to:"ina219"},{bus:"I2C",from:"uno",to:"mpu6050"},{bus:"I2C",from:"bbB",to:"bme280"},{bus:"I2C",from:"oled",to:"ds3231"},{bus:"UART",from:"uno",to:"esp32"},{bus:"UART",from:"uno",to:"hc05"},{bus:"UART",from:"hc05",to:"esp01"},{bus:"UART",from:"uno",to:"logic8"},{bus:"UART",from:"atmega",to:"ft232"},{bus:"PWM",from:"uno",to:"servoA"},{bus:"PWM",from:"uno",to:"l298n"},{bus:"PWM",from:"uno",to:"ring"},{bus:"PWM",from:"uno",to:"stick"},{bus:"PWM",from:"bbC",to:"piezo"},{bus:"PWM",from:"bbC",to:"hcsr04"},{bus:"PWM",from:"bbB",to:"ky040"},{bus:"PWM",from:"uno",to:"joystick"},{bus:"PWM",from:"pca9685",to:"servoPan"},{bus:"PWM",from:"pca9685",to:"servoTilt"}],cf=[{id:"servoA",type:"rotY",r:22,yOff:34.5,color:"#0fb59b",label:"D10 PWM"},{id:"servoPan",type:"rotY",r:20,yOff:34.5,color:"#f59e0b",label:"CH14 PAN"},{id:"servoTilt",type:"rotY",r:20,yOff:34.5,color:"#38bdf8",label:"CH15 TILT"},{id:"nema17",type:"rotY",r:23,yOff:46,color:"#ef4444",label:"STEPPER"},{id:"stepper28",type:"rotY",r:16,yOff:27,color:"#f59e0b",label:"28BYJ"},{id:"ttmotor",type:"rotZ",r:34,yOff:38.5,color:"#ef4444",label:"DC WHEEL"},{id:"ky040",type:"rotY",r:13,yOff:26,color:"#22c55e",label:"ENC"},{id:"pot",type:"rotY",r:12,yOff:22,color:"#a855f7",label:"A0 POT"},{id:"joystick",type:"gimbal",r:15,yOff:28,color:"#38bdf8",label:"X/Y"}],hf=["uno","bluepill","esp32","l298n","oled","lcd","gc9a01","nema17","nrf24","rc522","logic8","pico","nano","a4988","pca9685"];function is(i,e=""){let t=p3[i];return t||{zh:e||i,sub:"interconnect",massG:6,rail:"5V",buses:[],pluggable:!0,note:"PEREGRINE PG-12 \u6A21\u5757"}}var En=(i,e,t)=>Math.min(Math.max(i,e),t),mo={heatsink_fin_h_mm:24,pcb_cu_oz:2,tray_wall_mm:3.2,slot_clearance_mm:.25,cable_hole_d_mm:12},Ul={motorCurrentA:2,ambientC:35,pwmKhz:20},Ps=null;function df(i){!i||typeof i!="object"||(Ps=i)}function uf(i,e,t,n){if(!Array.isArray(i)||!i.length)return null;if(n<=i[0][e])return i[0][t];if(n>=i[i.length-1][e])return i[i.length-1][t];for(let s=0;s<i.length-1;s++){let r=i[s],o=i[s+1];if(n>=r[e]&&n<=o[e]){let a=(n-r[e])/Math.max(o[e]-r[e],1e-9);return r[t]*(1-a)+o[t]*a}}return i[0][t]}function wh(i,e,t=160){let n=En(e.motorCurrentA,.2,2.5),s=En(e.ambientC,15,55),r=En(e.pwmKhz,1,50),o=En(i.heatsink_fin_h_mm,14,36),a=En(i.pcb_cu_oz,1,3),l=En(i.tray_wall_mm,2,5),c=En(i.slot_clearance_mm,.15,.5),f=En(i.cable_hole_d_mm,8,18),d=(1.24+.78*n)*n*(1+.0012*(r-20)),m=Ps?.thermal_fea,p=m?.v2_heatsink_2a_35c?.t_j_c??88.548,y=m?.v2_heatsink_2a_35c?.t_tab_avg_c??67.268,h=m?.v2_heatsink_2a_35c?.r_th_sa_eff_kw??5.762,g=3.8,S=h*Math.pow(24/o,.085);if(Array.isArray(m?.heatsink_fin_sweep)&&m.heatsink_fin_sweep.length>=2){let kt=uf(m.heatsink_fin_sweep,"fin_h_mm","r_th_sa_eff_kw",o);typeof kt=="number"&&Number.isFinite(kt)&&(S=kt)}let b=Math.pow(2/a,.18);S=S*b;let v=g+S,x=s+d*v,M=35+(1.24+.78*2)*2*(g+h);x+=(p-M)*(d/5.6);let _=s+(x-s)*((y-35)/Math.max(p-35,1)),E=110,I=130,R=E-x,G=(Ps?.power_rails?.baseline_2oz?.rails?.motor_9v?.v2_drop_mv??32.63)*(n/2.2)*(2/a)*(1+.00393*(s-35)),L=G/9e3*100,z=Ps?.em_si_emi?.rf_24ghz,A=z?.microstrip_design?.z0_at_2442mhz_ohm??50,P=z?.ism_band_2400_2485_summary?.v2_worst_s11_db??-19.05,k=A-(a-2)*1.25,U=Math.abs((k-50)/(k+50)),V=Math.pow(10,P/20),$=Math.min(.85,Math.hypot(V,U*1.45)),ce=En(20*Math.log10(Math.max($,.015)),-40,-2),Te=Ps?.electromech?.nema17?.torque_speed_curve,Z=.4*En(n/1.7,.2,1.15),he=Z/Math.sqrt(1+Math.pow(t/285,2));if(Array.isArray(Te)&&Te.length>=2){let kt=uf(Te,"rpm","l298n_9v_torque_nm",t);typeof kt=="number"&&(he=kt*En(n/2,.2,1.12))}let ie=1379.5,be=516.3+(a-2)*28.4,ae=1379.8+(l-3.2)*142-(f-12)*2.4,Le=67.95+(o-24)*.88,Ke=110.1,Re=ie+be+ae+Le+Ke,je=En(6.8*Math.pow(.25/c,1.18),2.1,14.5),rt=42,Ye=Math.PI*(f*.5)*(f*.5),Pt=En(rt/Ye*100,12,96),_t=x>=E,Ut=L>3;return{pLossW:d,rthJa:v,rthSa:S,l298nTjC:x,heatsinkCaseC:_,thermalMarginC:R,tjWarnLimitC:E,tjMaxLimitC:I,irDropMv:G,irDropPct:L,z0Ohm:k,rfS11Db:ce,holdingTorqueNm:Z,liveTorqueNm:he,modulesMassG:ie,carrierPcbMassG:be,trayBaseMassG:ae,harnessMassG:Ke,totalMassG:Re,insertionForceN:je,cableFillPct:Pt,thermalAlert:_t,irAlert:Ut,anyAlert:_t||Ut}}function ff(i,e,t){let n=[],s=42*Math.pow(i.heatsink_fin_h_mm/24,.35);for(let r=0;r<=40;r++){let o=r*4.5,a=e.ambientC+(t.l298nTjC-e.ambientC)*(1-Math.exp(-o/s));n.push({x:o,y:a})}return n}function pf(i,e){let t=Ps?.em_si_emi?.rf_24ghz?.s_param_sweep;if(Array.isArray(t)&&t.length>=10&&Math.abs(i.pcb_cu_oz-2)<.05)return t.filter(a=>a.freq_ghz>=2.2&&a.freq_ghz<=2.7).map(a=>({x:a.freq_ghz,y:En(a.v2_s11_db,-26,0)}));let n=[],s=2.442+(i.pcb_cu_oz-2)*.012,r=.055,o=Math.max(8,-e.rfS11Db-2);for(let a=0;a<=50;a++){let l=2.2+a/50*.5,c=(l-s)/r,f=-2-o/(1+c*c*2.1);n.push({x:l,y:En(f,-26,-1.2)})}return n}function mf(i){let e=Ps?.electromech?.nema17?.torque_speed_curve;if(Array.isArray(e)&&e.length>=5)return e.filter(n=>n.rpm<=600).map(n=>({x:n.rpm,y:n.l298n_9v_torque_nm}));let t=[];for(let n=0;n<=40;n++){let s=n*15,r=s/285,o=i.holdingTorqueNm/Math.sqrt(1+r*r);t.push({x:s,y:o})}return t}var mr=375,gr=205;function gf(i,e,t,n=8){let s=document.createElement("canvas");s.width=i,s.height=e;let r=s.getContext("2d");t(r,i,e);let o=new Kn(s);return o.colorSpace=Lt,o.anisotropy=n,o}function xf(i,e,t=8){let o=new at;o.position.set(mr,-3.8,gr),i.add(o);let a=gf(1840,1240,(x,M,_)=>{let E=M/460,I=_/310;x.save(),x.scale(E,I);let R=x.createLinearGradient(0,0,460,310);R.addColorStop(0,"#0a201c"),R.addColorStop(.5,"#0d2924"),R.addColorStop(1,"#081a17"),x.fillStyle=R,x.fillRect(0,0,460,310),x.strokeStyle="rgba(20, 120, 102, 0.14)",x.lineWidth=.6;for(let z=8;z<460;z+=10)x.beginPath(),x.moveTo(z,6),x.lineTo(z,304),x.stroke();for(let z=8;z<310;z+=10)x.beginPath(),x.moveTo(6,z),x.lineTo(454,z),x.stroke();x.strokeStyle="rgba(232, 246, 242, 0.72)",x.lineWidth=1,x.strokeRect(4,4,452,302),x.fillStyle="rgba(198, 92, 54, 0.24)",x.fillRect(285,52,155,118),x.strokeStyle="rgba(239, 120, 82, 0.75)",x.lineWidth=.9,x.strokeRect(285,52,155,118),x.fillStyle="rgba(218, 165, 58, 0.16)",x.fillRect(72,92,200,112),x.fillStyle="rgba(40, 164, 212, 0.16)",x.fillRect(24,18,178,94),x.strokeStyle="rgba(56, 189, 248, 0.55)",x.strokeRect(24,18,178,94);let D=186,O=22;x.strokeStyle="#e6b85c",x.lineWidth=1.25,x.beginPath(),x.moveTo(D,O+30),x.lineTo(D+18,O+30);for(let z=0;z<6;z++){let A=D+22+z*11;x.lineTo(A,O+(z%2===0?10:32)),x.lineTo(A+6,O+(z%2===0?10:32))}x.lineTo(D+92,O+16),x.stroke(),x.fillStyle="#e8c474";for(let z=D+14;z<=D+94;z+=6)for(let A of[O+5,O+37])x.beginPath(),x.arc(z,A,1,0,Math.PI*2),x.fill(),x.fillStyle="#091513",x.beginPath(),x.arc(z,A,.45,0,Math.PI*2),x.fill(),x.fillStyle="#e8c474";let G=[[[82,138],[160,138],[182,116],[285,116]],[[82,146],[156,146],[178,124],[285,124]],[[82,154],[152,154],[174,132],[285,132]],[[105,84],[105,128],[130,153],[248,153]],[[115,84],[115,124],[136,145],[248,145]],[[42,224],[132,224],[164,192],[264,192]],[[298,168],[298,224],[352,278],[418,278]],[[308,168],[308,218],[358,268],[418,268]]];x.strokeStyle="rgba(222, 186, 98, 0.72)",x.lineWidth=1.1;for(let z of G)x.beginPath(),z.forEach((A,P)=>P===0?x.moveTo(A[0],A[1]):x.lineTo(A[0],A[1])),x.stroke();let L=(z,A,P,k,U)=>{let V=z-(mr-230),$=A-(gr-310/2);if(!(V<16||V>444||$<16||$>294)){x.strokeStyle="rgba(235, 244, 241, 0.65)",x.lineWidth=.7,x.strokeRect(V-P*1.4-3,$-k*1.4-3,P*2.8+6,k*2.8+6);for(let ce=0;ce<k;ce++)for(let Te=0;Te<P;Te++){let Z=V+(Te-(P-1)/2)*2.54,he=$+(ce-(k-1)/2)*2.54;x.fillStyle="#e5be62",x.beginPath(),x.arc(Z,he,.95,0,Math.PI*2),x.fill(),x.fillStyle="#081412",x.beginPath(),x.arc(Z,he,.45,0,Math.PI*2),x.fill()}x.fillStyle="rgba(235, 244, 241, 0.88)",x.font="700 5.5px ui-monospace, Menlo, monospace",x.textAlign="center",x.fillText(U,V,$-k*1.4-5.5)}};L(278.5,182.1,14,2,"J1 \xB7 UNO R3 BUS"),L(405.3,56.4,16,2,"J2 \xB7 STM32F103"),L(170.2,267.2,15,2,"J3 \xB7 ESP32 RF"),L(529.2,140.5,8,2,"J4 \xB7 L298N 9V PWR"),L(379.2,124.2,6,1,"J5 \xB7 I2C LCD"),L(255.8,108.4,4,1,"J6 \xB7 OLED"),L(313,314.5,14,2,"J7 \xB7 RP2040 PICO"),L(493.2,59.8,8,1,"J8 \xB7 RC522 SPI");for(let[z,A]of[[14,14],[446,14],[14,296],[446,296],[460/2,14],[460/2,296]])x.fillStyle="#e4be64",x.beginPath(),x.arc(z,A,4.2,0,Math.PI*2),x.fill(),x.fillStyle="#071012",x.beginPath(),x.arc(z,A,2,0,Math.PI*2),x.fill();x.fillStyle="#ebf4f1",x.font="800 9.5px ui-monospace, Menlo, monospace",x.textAlign="left",x.fillText("PEREGRINE PG-12 \xB7 4L CARRIER MOTHERBOARD REV 2.0",26,286),x.fillStyle="#0fb59b",x.font="700 6.8px ui-monospace, Menlo, monospace",x.fillText("460 \xD7 310 \xD7 1.6 mm \xB7 FR4 TG170 \xB7 ENIG \xB7 50\u03A9 RF COPLANAR \xB7 9V/5V/3.3V SPLIT PLANES",26,297),x.fillStyle="#f59e0b",x.font="700 7px ui-monospace, Menlo, monospace",x.fillText("9V HIGH-CURRENT BUS (2oz Cu)",294,64),x.fillStyle="#38bdf8",x.fillText("3.3V LOW-NOISE RF ZONE \xB7 Z0=50\u03A9",32,30),x.restore()},t),l=new Vt({color:994598,roughness:.52,metalness:.12,envMap:e,envMapIntensity:.45}),c=new Vt({map:a,roughness:.4,metalness:.18,envMap:e,envMapIntensity:.55}),f=new Nt(460,1.6,310),u=new Oe(f,[l,l,c,l,l,l]);u.castShadow=!0,u.receiveShadow=!0,o.add(u);let d=new Vt({color:14256714,roughness:.28,metalness:.88,envMap:e,envMapIntensity:.85}),m=new at;m.position.y=1.6*.5,o.add(m);let y=[[125,-42,130,5.5],[186,-10,5.5,92],[-38,-2,165,4.5],[-95,-82,140,3.6],[0,128,340,4]].map(([x,M,_,E])=>{let I=new Nt(_,1,E);I.translate(0,.5,0);let R=new Oe(I,d);return R.position.set(x,0,M),R.castShadow=!0,m.add(R),R}),h=new at;h.visible=!1,o.add(h);let S=[{name:"F.Cu",col:1029531,yBase:.9,yExp:18},{name:"In1.GND",col:16096779,yBase:.2,yExp:6},{name:"In2.PWR",col:15680580,yBase:-.4,yExp:-6},{name:"B.Cu",col:3718648,yBase:-1,yExp:-18}].map(x=>{let M=new at,_=new Ft({color:x.col,transparent:!0,opacity:.14,side:Ot,depthWrite:!1}),E=new Oe(new sn(454,304),_);E.rotation.x=-Math.PI/2,M.add(E);let I=new wi(new Ri(new Nt(456,.2,306)),new Ln({color:x.col,transparent:!0,opacity:.85,toneMapped:!1}));return M.add(I),M.position.y=x.yBase,h.add(M),{sub:M,spec:x}});function b(x){let M=.6+(x-1)*.6;for(let _ of y)_.scale.y=M}b(2);function v(x,M=1){h.visible=x||M>.02;for(let _ of S)_.sub.position.y=_.spec.yBase+(_.spec.yExp-_.spec.yBase)*M}return{group:o,setCopperOz:b,updateGerber:v,W:460,D:310,T:1.6}}function _f(i,e){let r=new at;r.position.set(mr,-18.8,gr),i.add(r);let o=new gn(new N(0,-1,0),9999),a=[],l=(D,O=.64,G=.08)=>{let L=new Vt({color:D,roughness:O,metalness:G,envMap:e,envMapIntensity:.42});return a.push(L),L},c=l(2172973,.66,.08),f=l(1844008,.68,.08),u=l(2897469,.56,.14),d=l(883304,.45,.22),m=l(1251612,.72,.05),p=l(3358792,.5,.18),y=new at;r.add(y);let h=new at;h.visible=!1,r.add(h);let g=new Ri(new Nt(640+1.5,.45,440+1.5)),S=new wi(g,new Ln({color:1429417,transparent:!0,opacity:.95,toneMapped:!1}));h.add(S);let b=new Oe(new sn(640,440),new Ft({color:1029531,transparent:!0,opacity:.14,side:Ot,depthWrite:!1}));b.rotation.x=-Math.PI/2,h.add(b);let v=new at,x=new Oe(new vs(3.2,8,12),new Vt({color:15119436,roughness:.3,metalness:.85,envMap:e}));x.rotation.x=Math.PI,x.position.y=4.2;let M=new Oe(new Nt(14,9,14),new Vt({color:3885138,roughness:.4,metalness:.7,envMap:e}));M.position.y=12;let _=new Oe(new Vn(2,12,10),new Ft({color:2291147,toneMapped:!1}));_.position.y=.5,v.add(x,M,_),h.add(v);function E(D){for(;D.children.length;){let O=D.children[0];D.remove(O),O.geometry&&O.geometry.dispose()}}function I(D=3.2,O=.25,G=12){E(y);let L=640/3,z=440/2,A=1.2,P=Math.min(5.2,Math.max(2.6,D*1.15));for(let ie=0;ie<2;ie++)for(let be=0;be<3;be++){let ae=-320+(be+.5)*L,Le=-440/2+(ie+.5)*z,Ke=new Oe(new Nt(L-A,P,z-A),(ie+be)%2===0?c:f);Ke.position.set(ae,P*.5,Le),Ke.castShadow=!0,Ke.receiveShadow=!0,y.add(Ke)}for(let ie of[-640/6,640/6])for(let be of[-145,-45,45,145]){let ae=new Oe(new Nt(16,P+1.8,12),p);ae.position.set(ie,(P+1.8)*.5,be),y.add(ae)}for(let ie of[-240,-105,0,105,240]){let be=new Oe(new Nt(14,P+1.8,16),p);be.position.set(ie,(P+1.8)*.5,0),y.add(be)}let k=Math.max(2,D*2.4),U=(ie,be,ae,Le,Ke=14,Re=u)=>{let je=new Oe(new Nt(ae,Ke,Le),Re);je.position.set(ie,Ke*.5,be),je.castShadow=!0,je.receiveShadow=!0,y.add(je)};U(0,-440/2+k/2,640,k),U(0,440/2-k/2,640,k),U(-640/2+k/2,0,k,440-k*2),U(640/2-k/2,0,k,440-k*2);let V=Math.max(2,D*1.45);U(-640/6,0,V,440-k*2,14-1.6,c),U(640/6,0,V,440-k*2,14-1.6,c),U(0,0,640-k*2,V,14-1.6,c);let $=(O-.15)*10,ce=[{wx:278.5,wz:182.1,pw:74,pd:58},{wx:405.1,wz:183.5,pw:170,pd:60},{wx:529.2,wz:140.5,pw:48,pd:48},{wx:170.2,wz:267.2,pw:56,pd:34},{wx:405.3,wz:56.4,pw:58,pd:28},{wx:379.2,wz:124.2,pw:84,pd:40},{wx:588.9,wz:46.5,pw:74,pd:80},{wx:397,wz:377.5,pw:82,pd:46}];for(let ie of ce){let be=ie.wx-mr,ae=ie.wz-gr,Le=ie.pw+$,Ke=ie.pd+$,Re=2.4,je=4.6,rt=P+je*.5,Ye=[[be,ae-Ke/2,Le+Re,Re],[be,ae+Ke/2,Le+Re,Re],[be-Le/2,ae,Re,Ke],[be+Le/2,ae,Re,Ke]];for(let[Pt,_t,Ut,vt]of Ye){let kt=new Oe(new Nt(Ut,je,vt),d);kt.position.set(Pt,rt,_t),y.add(kt)}}let Te=G*.5+3.2,Z=Math.max(3.5,G*.5),he=[[-180,-110],[0,-110],[180,-110],[-180,110],[0,110],[180,110]];for(let[ie,be]of he){let ae=new Oe(new Xi(Z,Z,P+.8,20),m);ae.position.set(ie,P*.5+.25,be),y.add(ae);let Le=new Oe(new Yi((Te+Z)*.5,(Te-Z)*.5,10,24),d);Le.rotation.x=Math.PI/2,Le.position.set(ie,P+.9,be),y.add(Le)}}I(3.2,.25,12);function R(D,O,G,L){if(h.visible=D,!D){for(let Te of a)Te.clippingPlanes=null;return}let z=Math.max(.4,O*14),A=new N(0,z,0);r.localToWorld(A);let P=new N(0,-1,0).applyQuaternion(L?L.quaternion:new yn).normalize();o.setFromNormalAndCoplanarPoint(P,A);for(let Te of a)Te.clippingPlanes=[o];S.position.y=z,b.position.y=z;let k=G*.55%4,U=640*.46,V=440*.46,$=0,ce=0;k<1?($=-U+k*2*U,ce=-V):k<2?($=U,ce=-V+(k-1)*2*V):k<3?($=U-(k-2)*2*U,ce=V):($=-U,ce=V-(k-3)*2*V),v.position.set($,z,ce)}return{group:r,rebuild:I,updatePrintPreview:R,W:640,D:440,H:14}}function yf(i,e,t,n){if(t?.table){let l=t.table.material.map;l&&(l.repeat.set(1.2,.85),l.needsUpdate=!0),t.table.geometry.dispose();let c=new Nt(1040,18,640);t.table.geometry=c,t.table.material.color.setHex(12100492),t.table.material.roughness=.68,t.table.material.metalness=.04,t.table.position.set(mr,-28,gr),t.table.castShadow=!0,t.table.receiveShadow=!0}t?.mat?.material&&(t.mat.material.transparent=!0,t.mat.material.opacity=1,t.mat.material.depthWrite=!0);let s=gf(512,512,(l,c,f)=>{let u=l.createRadialGradient(c/2,f/2,18,c/2,f/2,c*.5);u.addColorStop(0,"#1a2a32"),u.addColorStop(.42,"#121d23"),u.addColorStop(.78,"#0c1418"),u.addColorStop(1,"#090f12"),l.fillStyle=u,l.fillRect(0,0,c,f)},4),r=new ys(2400,64);r.rotateX(-Math.PI/2);let o=new Vt({map:s,roughness:.92,metalness:.05,envMap:n,envMapIntensity:.18}),a=new Oe(r,o);return a.position.set(mr,-46,gr),a.receiveShadow=!0,i.add(a),{studioFloor:a}}function vf(i){let e=i.by.l298n;if(!e)return{setFinHeight(){}};let t=3.7,n=24.3,s=[];e.root.traverse(a=>{if(!a.isMesh||!a.geometry)return;let l=a.geometry.attributes.position;if(!l)return;let c=[],f=[];for(let u=0;u<l.count;u++){let d=l.getX(u),m=l.getY(u),p=l.getZ(u);Math.abs(d)<12.1&&p<-8.95&&m>t+.15&&(c.push(u),f.push(m))}c.length>0&&s.push({geom:a.geometry,pos:l,idxs:c,y0s:f})});let r=n;function o(a){if(Math.abs(a-r)<.01)return;r=a;let l=a/n;for(let c of s){for(let f=0;f<c.idxs.length;f++)c.pos.setY(c.idxs[f],t+(c.y0s[f]-t)*l);c.pos.needsUpdate=!0,c.geom.computeBoundingBox(),c.geom.computeBoundingSphere()}e.at=[0,t+a+.5,-14]}return{setFinHeight:o}}var Is=(i,e,t)=>Math.min(Math.max(i,e),t),Ls="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace";function xr(i,e){let t=document.createElement("canvas");t.width=i,t.height=e;let n=new Kn(t);return n.colorSpace=Lt,n.minFilter=Qt,n.magFilter=Qt,{c:t,ctx:t.getContext("2d"),tex:n,w:i,h:e}}function go(i,e,t){let n=i?.screens?.[e];if(!n)return null;let s=n.round?new ys(n.w/2,48):new sn(n.w,n.d);s.rotateX(-Math.PI/2);let r=new Ft({map:t.tex,toneMapped:!1}),o=new Oe(s,r);return o.position.set(n.x,n.y+.08,n.z),i.root.add(o),o}var m3={0:126,1:48,2:109,3:121,4:51,5:91,6:95,7:112,8:127,9:123,d:61,o:29,n:21,E:79,"-":1," ":0};function Fl(i,e,t,n,s,r,o,a){let l=m3[r]||0,c=s*.13,f=n,u=s/2,d=(m,p,y,h,g)=>{i.fillStyle=m?o:a,i.beginPath(),i.roundRect(p,y,h,g,c*.4),i.fill()};d(l&64,e+c*.7,t,f-c*1.4,c),d(l&32,e+f-c,t+c*.7,c,u-c*1.1),d(l&16,e+f-c,t+u+c*.4,c,u-c*1.1),d(l&8,e+c*.7,t+s-c,f-c*1.4,c),d(l&4,e,t+u+c*.4,c,u-c*1.1),d(l&2,e,t+c*.7,c,u-c*1.1),d(l&1,e+c*.7,t+u-c*.5,f-c*1.4,c)}function bf(i,e,t){let n=Math.floor(i*6),s=i*6-n,r=t*(1-e),o=t*(1-s*e),a=t*(1-(1-s)*e),l=(n%6+6)%6;return l===0?[t,a,r]:l===1?[o,t,r]:l===2?[r,t,a]:l===3?[r,o,t]:l===4?[a,r,t]:[t,r,o]}function ft(i,e,t,n){let s=Il[i];s>0&&s<Qi.value.length&&Qi.value[s].set(e,t,n)}function Mf(i){let e={tft:xr(256,256),oled:xr(256,128),lcd:xr(512,128),seg7:xr(256,112),matrix:xr(256,256),logic8:xr(256,160)};if(i.by.gc9a01&&go(i.by.gc9a01,"tft",e.tft),i.by.oled&&go(i.by.oled,"oled",e.oled),i.by.lcd&&go(i.by.lcd,"lcd",e.lcd),i.by.tm1637&&go(i.by.tm1637,"seg7",e.seg7),i.by.max7219&&go(i.by.max7219,"matrix",e.matrix),i.by.logic8){let o=new sn(21.4,15.6);o.rotateX(-Math.PI/2);let a=new Oe(o,new Ft({map:e.logic8.tex,toneMapped:!1}));a.position.set(0,14.28,7),i.by.logic8.root.add(a)}let t=-1,n="";function s(o,a){let l=Math.floor(a*24),c=`${o.power?1:0}_${Math.round(o.servoAngle)}_${Math.round(o.ky040Angle)}_${Math.round(o.joyX)}_${Math.round(o.joyY)}_${Math.round(o.nemaRpm)}_${Math.round(o.l298nTjC)}_${o.burnInRunning?1:0}_${o.ws2812Rainbow?1:0}`;if(l===t&&c===n)return;t=l,n=c;let f=o.power,u=Math.round(o.servoAngle),d=Is(u/180*.78+.12,.08,.96),m=o.burnInRunning?Math.round(o.motorCurrentA*1e3*(.94+.06*Math.sin(a*5.2))):Math.round(145+o.nemaRpm/600*680+(o.ws2812Rainbow?190:0));{let{ctx:p,w:y,h,tex:g}=e.tft;if(p.fillStyle="#0a1016",p.fillRect(0,0,y,h),f){let S=y/2,b=h/2,v=p.createRadialGradient(S,b,10,S,b,124);v.addColorStop(0,"#102832"),v.addColorStop(.78,"#0b1820"),v.addColorStop(1,"#070e12"),p.fillStyle=v,p.fillRect(0,0,y,h);let x=Is(m/2200,.06,1);p.strokeStyle="#18323c",p.lineWidth=14,p.lineCap="round",p.beginPath(),p.arc(S,b,102,Math.PI*.78,Math.PI*2.22),p.stroke(),p.strokeStyle=o.l298nTjC>=110?"#ef4444":m>1200?"#f59e0b":"#0fb59b",p.beginPath(),p.arc(S,b,102,Math.PI*.78,Math.PI*(.78+1.44*x)),p.stroke(),p.fillStyle="#ebf4f1",p.font=`800 54px ${Ls}`,p.textAlign="center",p.textBaseline="middle",p.fillText(String(m),S,b-16),p.fillStyle="#7bd9c7",p.font=`700 17px ${Ls}`,p.fillText(`mA \xB7 ${(9-o.irDropMv/1e3).toFixed(2)}V`,S,b+26);let M=(_,E,I,R)=>{p.strokeStyle="#1b3540",p.lineWidth=5,p.beginPath(),p.arc(_,196,20,Math.PI,Math.PI*2),p.stroke(),p.strokeStyle=R,p.beginPath(),p.arc(_,196,20,Math.PI,Math.PI+Math.PI*Is(I/180,0,1)),p.stroke(),p.fillStyle="#a4c8c0",p.font=`700 11px ${Ls}`,p.fillText(E,_,214)};M(86,`SRV ${u}`,u,"#0fb59b"),M(170,`Tj ${Math.round(o.l298nTjC)}`,Is((o.l298nTjC-20)*1.5,0,180),o.l298nTjC>=110?"#ef4444":"#f59e0b")}g.needsUpdate=!0}{let{ctx:p,w:y,h,tex:g}=e.oled;if(p.fillStyle="#090c10",p.fillRect(0,0,y,h),f){p.fillStyle="#ffe568",p.font=`700 20px ${Ls}`,p.textAlign="left",p.textBaseline="top",p.fillText("PG-12",10,6),p.textAlign="right",p.fillText(`S:${u}\xB0`,y-10,6),p.strokeStyle="#74f0ff",p.lineWidth=2.4,p.beginPath();let S=46,b=a*68%S;for(let x=10;x<=y-10;x+=2){let E=(x+b)%S/S<d?46:78;x===10?p.moveTo(x,E):p.lineTo(x,E)}p.stroke(),p.fillStyle="#9dd8f2",p.font=`700 13px ${Ls}`,p.textAlign="left",p.textBaseline="bottom",p.fillText(`JX:${Math.round(o.joyX)} JY:${Math.round(o.joyY)}`,10,101),p.textAlign="right",p.fillText(`${(1+u/180).toFixed(2)}ms`,y-10,101),p.strokeStyle="#74f0ff",p.lineWidth=2,p.strokeRect(10,106,y-20,12);let v=Math.round((y-24)*d);p.fillStyle="#0fb59b",p.fillRect(12,108,v,8)}g.needsUpdate=!0}{let{ctx:p,w:y,h,tex:g}=e.lcd;if(!f)p.fillStyle="#2d3a4f",p.fillRect(0,0,y,h);else{let S=p.createLinearGradient(0,0,0,h);S.addColorStop(0,"#5a9be0"),S.addColorStop(1,"#3d7cc4"),p.fillStyle=S,p.fillRect(0,0,y,h),p.fillStyle="rgba(255,255,255,0.10)";for(let x=0;x<2;x++)for(let M=0;M<16;M++)p.fillRect(14+M*30.4,14+x*54,25.5,44);let b,v;o.burnInRunning?(b=`L298N ${o.l298nTjC.toFixed(1)}C ${o.motorCurrentA.toFixed(1)}A`,v=`SERVO ${u}\xB0 D10`):Math.abs(o.joyX)>6||Math.abs(o.joyY)>6?(b=`JOY X:${Math.round(o.joyX)} Y:${Math.round(o.joyY)}`,v=`SERVO ${u}\xB0 D10`):(b=`SERVO ${u}\xB0 D10`,v=`RPM ${Math.round(o.nemaRpm)} Tj ${Math.round(o.l298nTjC)}C`),p.fillStyle="#f2f9ff",p.font=`700 33px ${Ls}`,p.textAlign="left",p.textBaseline="middle";for(let x=0;x<Math.min(b.length,16);x++)p.fillText(b[x],16+x*30.4,38);for(let x=0;x<Math.min(v.length,16);x++)p.fillText(v[x],16+x*30.4,92)}g.needsUpdate=!0}{let{ctx:p,w:y,h,tex:g}=e.seg7;p.fillStyle="#181415",p.fillRect(0,0,y,h);let S="#2d2324",b="#ff6b35",v="    ",x=!1;if(f){let M=Math.round((o.ky040Angle%360+360)%360);if(M>0||o.ky040Touched)v=String(M).padStart(4,"0"),x=!1;else{let _=Math.floor(a)%3600,E=Math.floor(_/60),I=_%60;v=String(E).padStart(2,"0")+String(I).padStart(2,"0"),x=Math.floor(a*2)%2===0}}Fl(p,14,14,46,84,v[0],b,S),Fl(p,70,14,46,84,v[1],b,S),Fl(p,140,14,46,84,v[2],b,S),Fl(p,196,14,46,84,v[3],b,S),p.fillStyle=x?b:S,p.beginPath(),p.arc(128,38,5,0,Math.PI*2),p.arc(128,74,5,0,Math.PI*2),p.fill(),g.needsUpdate=!0}{let{ctx:p,w:y,h,tex:g}=e.matrix;p.fillStyle="#241a1b",p.fillRect(0,0,y,h);for(let S=0;S<8;S++)for(let b=0;b<8;b++){let v=!1;if(f){let _=o.burnInRunning?1.25:.85,E=Is(Math.round((2+4.8*Math.abs(Math.sin(a*3.8+b*.72+o.servoAngle*.03)))*_),1,8);v=7-S<E}let x=16+b*32,M=16+S*32;if(v){let _=p.createRadialGradient(x,M,2,x,M,13);_.addColorStop(0,"#ffe3be"),_.addColorStop(.65,"#ff7740"),_.addColorStop(1,"#68241c"),p.fillStyle=_}else p.fillStyle="#482425";p.beginPath(),p.arc(x,M,11.2,0,Math.PI*2),p.fill()}g.needsUpdate=!0}{let{ctx:p,w:y,h,tex:g}=e.logic8;p.fillStyle="#0d1316",p.fillRect(0,0,y,h),p.strokeStyle="rgba(15,181,155,0.22)",p.lineWidth=1;for(let S=32;S<y;S+=32)p.beginPath(),p.moveTo(S,4),p.lineTo(S,h-4),p.stroke();f&&[{lbl:"D10",col:"#0fb59b",duty:d,freq:1},{lbl:"STP",col:"#f59e0b",duty:.5,freq:Is(.6+o.nemaRpm/110,.6,5.5)},{lbl:"I2C",col:"#38bdf8",duty:.38,freq:3.1},{lbl:"SPI",col:"#c084fc",duty:.45,freq:4.4}].forEach((b,v)=>{let x=28+v*36;p.fillStyle=b.col,p.font=`700 12px ${Ls}`,p.textAlign="left",p.textBaseline="middle",p.fillText(b.lbl,6,x-6),p.strokeStyle=b.col,p.lineWidth=2.2,p.beginPath();let M=76/b.freq,_=a*48*b.freq%M;for(let E=36;E<=y-8;E+=2){let D=(E+_)%M/M<b.duty?x-14:x+2;E===36?p.moveTo(E,D):p.lineTo(E,D)}p.stroke()}),g.needsUpdate=!0}}function r(o,a){for(let m=0;m<Qi.value.length;m++)Qi.value[m].set(0,0,0);if(!o.power)return;let l=(m,p,y,h)=>{let g=Il[m];g&&(Qi.value[g].set(p*.5,y*.5,h*.5),Qi.value[g+1].set(p*1.25,y*1.25,h*1.25))};if(o.ws2812Rainbow){let m=a*.42;for(let p=0;p<16;p++){let y=((p/16-m)%1+1)%1,[h,g,S]=bf(y,.94,1.12);l("ring"+p,h,g,S)}for(let p=0;p<8;p++){let y=((p/8+m*1.2)%1+1)%1,[h,g,S]=bf(y,.92,1.08);l("stick"+p,h,g,S)}}else{let m=Math.floor(o.servoAngle/180*15);for(let y=0;y<16;y++){let h=Math.min(Math.abs(y-m),16-Math.abs(y-m));h===0?l("ring"+y,.12,1.15,.96):h<=2?l("ring"+y,.06,.42,.36):l("ring"+y,.02,.14,.14)}let p=Is(Math.round(o.motorCurrentA/2.2*8),1,8);for(let y=0;y<p;y++)y<4?l("stick"+y,.12,1.05,.45):y<6?l("stick"+y,1.15,.85,.12):l("stick"+y,1.25,.22,.14)}let c=[[1.2,.28,.22],[1.2,.65,.22],[1.2,1.05,.3],[.75,1.15,.3],[.3,1.15,.48],[.35,1.15,1.2],[.35,.55,1.25],[.95,.42,1.2]],f=Math.floor(a*5.2)%8;for(let m=0;m<8;m++){let p=m===f?1.25:.22;ft("led"+m,c[m][0]*p,c[m][1]*p,c[m][2]*p)}let u=Math.floor(a*8)%8,d=[1,3,2,6,4,12,8,9][u];d&1&&ft("ulnA",1.35,.32,.24),d&2&&ft("ulnB",1.35,.32,.24),d&4&&ft("ulnC",1.35,.32,.24),d&8&&ft("ulnD",1.35,.32,.24),ft("unoOn",.28,1.15,.52),(Math.floor(a*6)%2===0||performance.now()<o.unoBlinkUntil)&&ft("unoL",1.25,1.05,.35),Math.floor(a*10)%3===0&&ft("unoTx",1.25,.62,.2),ft("nanoPwr",.28,.95,.52),ft("espPwr",1.1,.3,.24),Math.floor(a*4)%2===0&&ft("espIo2",.28,.72,1.35),ft("relayPwr",1.05,.26,.2),ft("relayOn",.28,1.25,.68),ft("logicLed",1.2,1.25,1.25),ft("stLed",.85,1.1,1.35),ft("esp01Pwr",1.05,.28,.22),ft("picoLed",.28,1.18,.48),ft("bpPwr",1.05,.28,.22),ft("bpPc13",.28,1.2,.55),ft("inaLed",.28,1.1,.45),ft("pcaLed",1,.28,.22),ft("usbcLed",.28,1.15,.48),ft("l298Led",o.l298nTjC>=110?1.8:1.15,.25,.2),ft("lmLed",1,.28,.22),ft("mpuLed",.28,1.1,.45),ft("rtc",1,.28,.22),ft("rc522Led",1,.28,.22),ft("pamLed",1,.28,.22),ft("digiPwr",1,.28,.22),ft("tpBlue",.3,.68,1.4),performance.now()<o.touchUntil&&ft("ttpLed",1.6,.22,.22)}return{S:e,updateScreens:s,updateLEDs:r}}var An=Math.PI,g3={"9V":15680580,"5V":16096779,"3.3V":3718648},x3={SPI:11032055,I2C:2278750,UART:440020,PWM:16020150};function Ah(i,e=4){if(!i)return new N(375,10,205);let t=i.root.position;return new N(t.x+(i.at?.[0]||0),t.y+Math.max(i.at?.[1]||6,4)+e,t.z+(i.at?.[2]||0))}function Sf(i,e){let t=new at;t.visible=!1,i.add(t);let n=new at,s=new at,r=new at;t.add(n,s,r);let o=18,a=(g,S,b)=>{let v=new Rt;v.setAttribute("position",new _n(new Float32Array((o+1)*3),3));let x=new Ln({color:g,transparent:!0,opacity:.92,toneMapped:!1}),M=new _s(v,x);M.frustumCulled=!1,M.renderOrder=14,b.add(M);let _=new Oe(new Vn(2.1,10,8),new Ft({color:g,toneMapped:!1}));return _.renderOrder=15,b.add(_),{geo:v,line:M,bead:_,liftH:S}},l=Th.map((g,S)=>({...g,...a(g3[g.rail]||1029531,g.rail==="9V"?30:g.rail==="5V"?22:16,n),phase:S*.19})),c=lf.map((g,S)=>({...g,...a(x3[g.bus]||3718648,g.bus==="SPI"?38:g.bus==="I2C"?32:g.bus==="UART"?26:20,s),phase:S*.23})),f=new Vn(2.6,12,10),u=new Map,d=new Set;for(let g of Th)d.add(g.from),d.add(g.to);for(let g of d){if(!e.by[g])continue;let b=new Oe(f,new Ft({color:15463665,toneMapped:!1}));b.renderOrder=15,n.add(b),u.set(g,b)}let m=[];for(let g of hf){if(!e.by[g])continue;let b=new at,v=new Oe(new Xi(.65,.65,28,8),new Ft({color:1029531,transparent:!0,opacity:.85,toneMapped:!1}));v.position.y=14;let x=new Oe(new vs(2.2,5.5,10),new Ft({color:1429417,toneMapped:!1}));x.position.y=30.5;let M=new Oe(new qi(4,5.2,24),new Ft({color:1029531,side:Ot,transparent:!0,opacity:.75,toneMapped:!1}));M.rotation.x=-An/2,M.position.y=.5,b.add(v,x,M),r.add(b),m.push({id:g,sub:b})}let p=[];for(let g of cf){if(!e.by[g.id])continue;let b=new Qe(g.color).getHex(),v=new at,x=new Oe(new qi(g.r-1.3,g.r,36),new Ft({color:b,side:Ot,transparent:!0,opacity:.9,toneMapped:!1}));g.type!=="rotZ"&&(x.rotation.x=-An/2),v.add(x);let M=new at,_=new Oe(new Nt(g.r*.95,1.1,1.4),new Ft({color:15463665,toneMapped:!1}));_.position.x=g.r*.45,M.add(_),v.add(M),r.add(v),p.push({...g,sub:v,ptrGrp:M})}function y(g,S){let b=new N,v=new N,x=new N,M=new N;for(let _ of g){let E=e.by[_.from],I=e.by[_.to];if(!E||!I||!E.root.visible||!I.root.visible){_.line.visible=!1,_.bead.visible=!1;continue}_.line.visible=!0,_.bead.visible=!0,b.copy(Ah(E,2.5)),v.copy(Ah(I,2.5)),x.addVectors(b,v).multiplyScalar(.5),x.y=Math.max(b.y,v.y)+_.liftH;let R=_.geo.attributes.position.array;for(let G=0;G<=o;G++){let L=G/o,z=1-L,A=z*z*b.x+2*z*L*x.x+L*L*v.x,P=z*z*b.y+2*z*L*x.y+L*L*v.y,k=z*z*b.z+2*z*L*x.z+L*L*v.z;R[G*3]=A,R[G*3+1]=P,R[G*3+2]=k}_.geo.attributes.position.needsUpdate=!0;let D=(S*.55+_.phase)%1,O=1-D;M.set(O*O*b.x+2*O*D*x.x+D*D*v.x,O*O*b.y+2*O*D*x.y+D*D*v.y,O*O*b.z+2*O*D*x.z+D*D*v.z),_.bead.position.copy(M)}}function h(g,S,b){if(t.visible=!!g.enabled,!!t.visible){if(n.visible=!!g.powerTree,s.visible=!!g.signalBus,r.visible=!!g.jointAxes,n.visible){y(l,b);for(let[v,x]of u){let M=e.by[v];if(!M||!M.root.visible){x.visible=!1;continue}x.visible=!0,x.position.copy(Ah(M,2.5))}}if(s.visible&&y(c,b),r.visible){for(let v of m){let x=e.by[v.id];if(!x||!x.root.visible){v.sub.visible=!1;continue}v.sub.visible=!0,v.sub.position.set(x.root.position.x,x.root.position.y+4,x.root.position.z)}for(let v of p){let x=e.by[v.id];if(!x||!x.root.visible){v.sub.visible=!1;continue}v.sub.visible=!0,v.sub.position.set(x.root.position.x,x.root.position.y+v.yOff,x.root.position.z),v.id==="servoA"?v.ptrGrp.rotation.y=(S.servoAngle-90)*An/180:v.id==="servoPan"?v.ptrGrp.rotation.y=(S.panAngle-90)*An/180:v.id==="servoTilt"?v.ptrGrp.rotation.y=(S.tiltAngle-90)*An/180:v.id==="nema17"?v.ptrGrp.rotation.y=-S.nemaAng:v.id==="stepper28"?v.ptrGrp.rotation.y=-S.st28Ang:v.id==="ttmotor"?v.ptrGrp.rotation.z=S.ttAng:v.id==="ky040"?v.ptrGrp.rotation.y=S.ky040Angle*An/180:v.id==="pot"?v.ptrGrp.rotation.y=-((S.potPct-50)*2.4)*An/180:v.id==="joystick"&&(v.ptrGrp.rotation.x=S.joyY/100*.4,v.ptrGrp.rotation.z=-(S.joyX/100)*.4)}}}}return{root:t,update:h}}function Ef(i,e){let t=new at;t.visible=!1,i.add(t);let n={uTempNorm:{value:.72},uTime:{value:0}},s=new dn({uniforms:n,transparent:!0,depthWrite:!1,side:Ot,clipping:!0,vertexShader:`
      #include <common>
      #include <clipping_planes_pars_vertex>
      varying vec3 vLocalPos;
      varying vec3 vNormalDir;
      void main() {
        vLocalPos = position;
        vNormalDir = normalize(normalMatrix * normal);
        vec3 transformed = position;
        vec4 mvPosition = modelViewMatrix * vec4(transformed, 1.0);
        gl_Position = projectionMatrix * mvPosition;
        #include <clipping_planes_vertex>
      }
    `,fragmentShader:`
      #include <common>
      #include <clipping_planes_pars_fragment>
      uniform float uTempNorm;
      uniform float uTime;
      varying vec3 vLocalPos;
      varying vec3 vNormalDir;

      vec3 ironbow(float t) {
        t = clamp(t, 0.0, 1.0);
        vec3 c0 = vec3(0.08, 0.14, 0.45);
        vec3 c1 = vec3(0.52, 0.12, 0.56);
        vec3 c2 = vec3(0.88, 0.24, 0.16);
        vec3 c3 = vec3(0.98, 0.66, 0.08);
        vec3 c4 = vec3(1.00, 0.96, 0.65);
        if (t < 0.25) return mix(c0, c1, t / 0.25);
        if (t < 0.52) return mix(c1, c2, (t - 0.25) / 0.27);
        if (t < 0.78) return mix(c2, c3, (t - 0.52) / 0.26);
        return mix(c3, c4, (t - 0.78) / 0.22);
      }

      void main() {
        #include <clipping_planes_fragment>
        // Height/radial thermal gradient: hottest near Multiwatt-15 die base, cooler toward fin tips
        float hFrac = clamp((vLocalPos.y + 12.0) / 30.0, 0.0, 1.0);
        float distCore = length(vLocalPos.xz) / 28.0;
        float pulse = 0.03 * sin(uTime * 3.2 - hFrac * 4.0);
        float localT = clamp(uTempNorm * (1.06 - 0.36 * hFrac - 0.34 * distCore) + pulse, 0.06, 1.0);
        vec3 col = ironbow(localT);
        // Subtle contour isotherms
        float iso = smoothstep(0.92, 0.99, abs(sin(localT * 28.0)));
        col = mix(col, vec3(1.0), iso * 0.22);
        gl_FragColor = vec4(col, 0.74);
      }
    `}),r=new at;t.add(r);let o=new Nt(25.2,24.3,15.6);o.translate(0,12.15,0);let a=new Oe(o,s);a.position.set(0,3.7,-14.8),r.add(a);let l=new Oe(new Nt(21,16.5,6.2),s);l.position.set(0,14.5,-6.4),r.add(l);let c=new dn({uniforms:n,transparent:!0,depthWrite:!1,side:Ot,clipping:!0,vertexShader:`
      #include <common>
      #include <clipping_planes_pars_vertex>
      varying vec2 vUv;
      void main() {
        vUv = uv;
        vec3 transformed = position;
        vec4 mvPosition = modelViewMatrix * vec4(transformed, 1.0);
        gl_Position = projectionMatrix * mvPosition;
        #include <clipping_planes_vertex>
      }
    `,fragmentShader:`
      #include <common>
      #include <clipping_planes_pars_fragment>
      uniform float uTempNorm;
      varying vec2 vUv;
      void main() {
        #include <clipping_planes_fragment>
        float r = length(vUv - vec2(0.5)) * 2.0;
        if (r > 1.0) discard;
        float t = clamp(uTempNorm * (1.0 - r * 0.85), 0.0, 1.0);
        vec3 col = mix(vec3(0.18, 0.22, 0.65), vec3(0.98, 0.34, 0.12), smoothstep(0.1, 0.65, t));
        col = mix(col, vec3(1.0, 0.92, 0.45), smoothstep(0.65, 1.0, t));
        float alpha = (1.0 - smoothstep(0.15, 1.0, r)) * 0.68;
        gl_FragColor = vec4(col, alpha);
      }
    `}),f=new Oe(new sn(78,78),c);f.rotation.x=-An/2,f.position.set(0,4.1,-6),r.add(f);let u=new Oe(new Nt(44.2,34,44.2),s);t.add(u);let d=new ci([new N(574.2,12,140.2),new N(552,18,140.5),new N(529.2,14,140.5),new N(620,22,218),new N(713.1,20,297)]),m=new Oe(new Vr(d,36,2.2,8,!1),s);t.add(m);function p(y,h,g,S){if(t.visible=!!y,!!y&&(n.uTempNorm.value=bl.clamp((h-35)/85,.12,1),n.uTime.value=S,e.by.l298n&&(r.position.copy(e.by.l298n.root.position),a.scale.y=g/24.3),e.by.nema17)){let b=e.by.nema17.root.position;u.position.set(b.x,b.y+20,b.z)}}return{group:t,update:p}}function Tf(i,e){let t=new at;t.visible=!1,i.add(t);let n={uTime:{value:0},uMatch:{value:.85}},s=new dn({uniforms:n,transparent:!0,depthWrite:!1,side:Ot,blending:Zr,clipping:!0,vertexShader:`
      #include <common>
      #include <clipping_planes_pars_vertex>
      varying vec3 vNormalV;
      varying vec3 vViewPos;
      varying vec3 vLocal;
      void main() {
        vLocal = position;
        vNormalV = normalize(normalMatrix * normal);
        vec3 transformed = position;
        vec4 mvPosition = modelViewMatrix * vec4(transformed, 1.0);
        vViewPos = -mvPosition.xyz;
        gl_Position = projectionMatrix * mvPosition;
        #include <clipping_planes_vertex>
      }
    `,fragmentShader:`
      #include <common>
      #include <clipping_planes_pars_fragment>
      uniform float uTime;
      uniform float uMatch;
      varying vec3 vNormalV;
      varying vec3 vViewPos;
      varying vec3 vLocal;
      void main() {
        #include <clipping_planes_fragment>
        vec3 viewDir = normalize(vViewPos);
        float fresnel = pow(1.0 - abs(dot(normalize(vNormalV), viewDir)), 1.9);
        float r = length(vLocal);
        float wave = 0.55 + 0.45 * sin(r * 0.24 - uTime * 5.2);
        vec3 cGood = vec3(0.08, 0.78, 0.96);
        vec3 cPeak = vec3(0.06, 0.92, 0.68);
        vec3 col = mix(cGood, cPeak, wave * uMatch);
        float alpha = (0.14 + 0.56 * fresnel) * (0.65 + 0.35 * wave);
        gl_FragColor = vec4(col, alpha);
      }
    `}),r=new at,o=new Oe(new Yi(34,18,18,42),s);o.rotation.x=An/2;let a=new Oe(new Vn(26,24,16),s);a.scale.set(1.3,.78,1.15),r.add(o,a),t.add(r);let l=new at,c=new Oe(new Yi(42,20,18,42),s);c.rotation.x=An/2;let f=new Oe(new Vn(30,24,16),s);f.scale.set(1.25,.72,1.25),l.add(c,f),t.add(l);let u=new Ft({color:3718648,transparent:!0,opacity:.48,side:Ot,depthWrite:!1,toneMapped:!1}),d=[];for(let p=0;p<4;p++){let y=new Oe(new qi(.94,1,48),u.clone());y.rotation.x=-An/2,t.add(y),d.push(y)}function m(p,y,h){if(t.visible=!!p,!!p){if(n.uTime.value=h,n.uMatch.value=bl.clamp((-y-6)/14,.2,1),e.by.nrf24){let g=e.by.nrf24.root.position;r.position.set(g.x-6,g.y+12,g.z)}if(e.by.esp32){let g=e.by.esp32.root.position;l.position.set(g.x+18,g.y+12,g.z)}for(let g=0;g<d.length;g++){let S=g<2?r.position:l.position,b=(h*.72+g%2*.5)%1,v=14+b*95;d[g].position.set(S.x,S.y-4,S.z),d[g].scale.set(v,v,1),d[g].material.opacity=.55*(1-b)}}}return{group:t,update:m}}function wf(i){let e=new at;e.visible=!1,i.add(e);let t=new Ft({color:1029531,transparent:!0,opacity:.06,side:Ot,depthWrite:!1,clippingPlanes:[]}),n=new Ln({color:1429417,transparent:!0,opacity:.85,toneMapped:!1,clippingPlanes:[]}),s=new Oe(new sn(1,1),t),r=new wi(new Ri(new sn(1,1)),n);e.add(s,r);function o(a,l,c){e.visible=!!a,a&&(l==="X"?(e.position.set(c,24,205),e.rotation.set(0,An/2,0),e.scale.set(580,180,1)):l==="Y"?(e.position.set(375,c,205),e.rotation.set(-An/2,0,0),e.scale.set(820,560,1)):(e.position.set(375,24,c),e.rotation.set(0,0,0),e.scale.set(820,180,1)))}return{group:e,update:o}}function Af(i){let e=new at;e.visible=!1,i.add(e);let t=new Rt;t.setAttribute("position",new _n(new Float32Array(6),3));let n=new Wr({color:1429417,dashSize:3.5,gapSize:2.5,transparent:!0,opacity:.92,toneMapped:!1}),s=new _s(t,n),r=new Oe(new qi(10,12.2,32),new Ft({color:1029531,side:Ot,transparent:!0,opacity:.72,toneMapped:!1}));r.rotation.x=-An/2,r.position.y=.5,e.add(s,r);function o(a,l){if(!a||l<.5){e.visible=!1;return}e.visible=!0;let c=a.u,f=a.v,u=t.attributes.position.array;u[0]=c,u[1]=.5,u[2]=f,u[3]=c,u[4]=a.root.position.y+4,u[5]=f,t.attributes.position.needsUpdate=!0,s.computeLineDistances(),r.position.set(c,.5,f)}return{group:e,update:o}}function Rf(){let i=new Ln({color:1437896,transparent:!0,opacity:.96,toneMapped:!1}),e=new Ln({color:15267570,transparent:!0,opacity:.78,toneMapped:!1}),t=new Map;function n(r){if(!r)return null;if(t.has(r.id))return t.get(r.id);let o=new at;return o.renderOrder=16,r.root.traverse(a=>{if(a.isMesh&&a.geometry&&a.parent===r.root){let l=new Ri(a.geometry,30),c=new wi(l,i);c.scale.setScalar(1.004),o.add(c)}}),o.visible=!1,r.root.add(o),t.set(r.id,o),o}function s(r,o){for(let[a,l]of t){let c=r&&r.id===a,f=o&&o.id===a;if(l.visible=c||f,l.visible){let u=c?i:e;for(let d of l.children)d.material=u}}if(o){let a=n(o);if(a){a.visible=!0;let l=r===o?i:e;for(let c of a.children)c.material=l}}if(r){let a=n(r);if(a){a.visible=!0;for(let l of a.children)l.material=i}}}return{sync:s}}var en=(i,e,t)=>Math.min(Math.max(i,e),t),Rh={tx:375,ty:12,tz:210,yaw:.24,pitch:-.78,dist:860};function Cf(i,e,t,n,s,r,o){let a=new Jr,l=new Fe,c=[],f=new Map;for(let A of s.parts)A.root.traverse(P=>{P.isMesh&&(c.push(P),f.set(P,A))});let u={...Rh},d=null;function m(){if(d){let Te=performance.now(),Z=en((Te-d.t0)/d.dur,0,1),he=1-Math.pow(1-Z,3);for(let ie of["tx","ty","tz","yaw","pitch","dist"])u[ie]=d.from[ie]+(d.to[ie]-d.from[ie])*he;Z>=1&&(d=null)}let A=Math.cos(u.pitch),P=-Math.sin(u.pitch),k=Math.sin(u.yaw),U=Math.cos(u.yaw),V=u.tx+u.dist*A*k,$=Math.max(18,u.ty+u.dist*P),ce=u.tz+u.dist*A*U;t.position.set(V,$,ce),t.lookAt(u.tx,u.ty,u.tz)}function p(A,P=520){d={t0:performance.now(),dur:P,from:{...u},to:{...u,...A}}}function y(A=!1){A?(Object.assign(u,Rh),d=null,m()):p(Rh,480)}function h(A){if(!A)return;let P=new N(A.u,A.root.position.y+(A.at?.[1]||10),A.v);n.children[0].localToWorld(P),p({tx:P.x,ty:P.y,tz:P.z,dist:310,pitch:-.74},460)}function g(A,P){let k=i.getBoundingClientRect();l.x=(A-k.left)/Math.max(k.width,1)*2-1,l.y=-((P-k.top)/Math.max(k.height,1))*2+1,a.setFromCamera(l,t);let U=a.intersectObjects(c,!1);for(let V of U){let $=f.get(V.object);if($&&$.root.visible)return{part:$,point:V.point}}return null}let S=new Map,b="none",v=null,x=0,M=0,_=0,E=0,I=!1,R=0,D=0,O=0;i.addEventListener("contextmenu",A=>A.preventDefault()),i.addEventListener("pointerdown",A=>{if(!(A.target.id!=="gl"&&A.target!==i)){d=null;try{i.setPointerCapture(A.pointerId)}catch{}if(S.set(A.pointerId,{x:A.clientX,y:A.clientY}),S.size===1){if(x=_=A.clientX,M=E=A.clientY,I=!1,v=null,r.mode==="6dof")b=A.button===2||A.shiftKey||r.sixDofSub==="translate"?"6dof-trans":"6dof-rot";else if(r.mode==="part-drag"&&A.button===0){let P=g(A.clientX,A.clientY);P?(v=P.part,o.onSelectPart?.(v,!1),!A.shiftKey&&v.id==="servoA"?b="part-servo":!A.shiftKey&&v.id==="ky040"?b="part-ky040":!A.shiftKey&&v.id==="joystick"?b="part-joy":!A.shiftKey&&v.id==="pot"?b="part-pot":b="part-lift"):b=A.shiftKey?"pan":"orbit"}else A.button===2||A.shiftKey?b="pan":b="orbit";i.classList.add("dragging")}else if(S.size===2){b="pinch",I=!0;let[P,k]=[...S.values()];R=Math.hypot(P.x-k.x,P.y-k.y),D=(P.x+k.x)/2,O=(P.y+k.y)/2}}}),i.addEventListener("pointermove",A=>{if(S.has(A.pointerId)){if(S.set(A.pointerId,{x:A.clientX,y:A.clientY}),S.size===1){let P=A.clientX-_,k=A.clientY-E;if(_=A.clientX,E=A.clientY,!I&&Math.hypot(A.clientX-x,A.clientY-M)>4&&(I=!0),!I)return;if(b==="orbit")u.yaw-=P*.0054,u.pitch=en(u.pitch-k*.0048,-1.5,-.1);else if(b==="pan"){let U=u.dist*.0011,V=Math.cos(u.yaw),$=Math.sin(u.yaw);u.tx=en(u.tx+(-P*V-k*$)*U,-80,840),u.tz=en(u.tz+(P*$-k*V)*U,-100,520)}else if(b==="6dof-rot"){let U=new N(1,0,0).applyQuaternion(t.quaternion).normalize(),V=new N(0,1,0).applyQuaternion(t.quaternion).normalize(),$=new yn().setFromAxisAngle(V,P*.0065),ce=new yn().setFromAxisAngle(U,k*.0065);n.quaternion.premultiply($).premultiply(ce).normalize(),o.onPose6DofChange?.()}else if(b==="6dof-trans"){let U=new N(1,0,0).applyQuaternion(t.quaternion).normalize(),V=new N(0,1,0).applyQuaternion(t.quaternion).normalize(),$=u.dist*.00115;n.position.addScaledVector(U,P*$),n.position.addScaledVector(V,-k*$),n.position.x=en(n.position.x,120,630),n.position.y=en(n.position.y,-110,180),n.position.z=en(n.position.z,-40,450),o.onPose6DofChange?.()}else if(b==="part-servo"){let U=en(r.servoAngle+(P-k*.35)*.65,0,180);o.onDragServo?.(U)}else if(b==="part-ky040"){let U=((r.ky040Angle+(P-k*.3)*1.35)%360+360)%360;o.onDragKy040?.(U)}else if(b==="part-joy"){let U=en(r.joyX+P*1.2,-100,100),V=en(r.joyY-k*1.2,-100,100);o.onDragJoystick?.(U,V)}else if(b==="part-pot"){let U=en(r.potPct+(P-k)*.45,0,100);o.onDragPot?.(U)}else if(b==="part-lift"&&v){let U=r.plugLifts[v.id]||0,V=en(U-k*.24,0,38);o.onDragPlugLift?.(v.id,V)}}else if(S.size===2&&b==="pinch"){let[P,k]=[...S.values()],U=Math.hypot(P.x-k.x,P.y-k.y),V=(P.x+k.x)/2,$=(P.y+k.y)/2;R>4&&(u.dist=en(u.dist*(R/Math.max(U,4)),140,1480));let ce=u.dist*.001,Te=Math.cos(u.yaw),Z=Math.sin(u.yaw),he=V-D,ie=$-O;u.tx=en(u.tx+(-he*Te-ie*Z)*ce,-80,840),u.tz=en(u.tz+(he*Z-ie*Te)*ce,-100,520),R=U,D=V,O=$}}else if(A.pointerType==="mouse"&&(A.target.id==="gl"||A.target===i)){let P=g(A.clientX,A.clientY),k=P?P.part:null;k!==r.hoverPart&&(r.hoverPart=k,o.onHoverPart?.(k)),i.style.cursor=k?r.mode==="part-drag"?"grab":"pointer":r.mode==="6dof"?"move":"grab"}});let G=A=>{if(!S.has(A.pointerId))return;let P=S.size===1&&!I;if(S.delete(A.pointerId),S.size===0&&(b="none",v=null,i.classList.remove("dragging"),P)){let k=g(A.clientX,A.clientY);o.onSelectPart?.(k?k.part:null,!0)}};i.addEventListener("pointerup",G),i.addEventListener("pointercancel",G),i.addEventListener("wheel",A=>{A.preventDefault(),d=null,u.dist=en(u.dist*Math.exp(A.deltaY*.0011),140,1480)},{passive:!1});let L=new N;function z(){if(!e)return;let A=Math.min(window.devicePixelRatio||1,2),P=Math.max(2,i.clientWidth),k=Math.max(2,i.clientHeight);(e.width!==Math.round(P*A)||e.height!==Math.round(k*A))&&(e.width=Math.round(P*A),e.height=Math.round(k*A));let U=e.getContext("2d");if(U.setTransform(A,0,0,A,0,0),U.clearRect(0,0,P,k),document.body.classList.contains("clean-shot"))return;let V=r.selectedPart||r.hoverPart;if(!V||!V.root.visible||(L.set(V.root.position.x+(V.at?.[0]||0),V.root.position.y+(V.at?.[1]||10)+4,V.root.position.z+(V.at?.[2]||0)),n.children[0].localToWorld(L),L.project(t),L.z<-1||L.z>1))return;let $=(L.x*.5+.5)*P,ce=(-L.y*.5+.5)*k;if($<16||$>P-16||ce<56||ce>k-100)return;let Te=is(V.id,V.name),Z=ns[Te.sub]||{label:"\u6A21\u5757",color:"#0fb59b"},he=r.plugLifts[V.id]||0,ie=`${Te.rail} \xB7 ${Te.massG.toFixed(1)} g`;V.id==="servoA"?ie=`\u6446\u89D2 ${Math.round(r.servoAngle)}\xB0 \xB7 ${(1+r.servoAngle/180).toFixed(2)} ms`:V.id==="ky040"?ie=`\u65CB\u94AE ${Math.round(r.ky040Angle)}\xB0 \xB7 \u6B63\u4EA4\u7F16\u7801`:V.id==="joystick"?ie=`X ${Math.round(r.joyX)}% \xB7 Y ${Math.round(r.joyY)}%`:V.id==="l298n"?ie=`Tj ${r.phys.l298nTjC.toFixed(1)}\xB0C \xB7 \u7FC5\u9AD8 ${r.cad.heatsink_fin_h_mm.toFixed(0)}mm`:V.id==="nema17"?ie=`${Math.round(r.nemaRpm)} RPM \xB7 ${r.phys.liveTorqueNm.toFixed(2)} N\xB7m`:he>.5&&(ie=`\u62D4\u63D2\u62AC\u5347 +${he.toFixed(1)} mm \xB7 BVH 0 \u7A7F\u6A21`);let be=`${Te.zh} (${V.id.toUpperCase()})`;U.font='700 12px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';let ae=U.measureText(be).width;U.font="600 11px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";let Le=U.measureText(ie).width,Ke=Math.max(ae,Le)+26,Re=42,je=$<P*.58,rt=en($+(je?36:-36-Ke),14,P-Ke-14),Ye=en(ce-54,58,k-Re-120),Pt=je?rt:rt+Ke,_t=Ye+Re*.5,Ut=r.selectedPart===V?"#15f0c8":"#ebf4f1";U.strokeStyle=Ut,U.lineWidth=1.3,U.beginPath(),U.moveTo($,ce),U.lineTo($+(je?16:-16),_t),U.lineTo(Pt,_t),U.stroke(),U.fillStyle=Ut,U.beginPath(),U.arc($,ce,3.2,0,Math.PI*2),U.fill(),U.strokeStyle="#091316",U.lineWidth=1.2,U.stroke(),U.fillStyle="rgba(11, 18, 22, 0.90)",U.strokeStyle=r.selectedPart===V?"rgba(15, 181, 155, 0.65)":"rgba(176, 212, 204, 0.30)",U.lineWidth=1,U.beginPath(),U.roundRect(rt,Ye,Ke,Re,8),U.fill(),U.stroke(),U.fillStyle=Z.color,U.beginPath(),U.roundRect(rt+5,Ye+7,3,Re-14,2),U.fill(),U.fillStyle="#ebf4f1",U.font='700 12px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif',U.textAlign="left",U.textBaseline="top",U.fillText(be,rt+14,Ye+6),U.fillStyle="#8ea59f",U.font="600 11px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",U.fillText(ie,rt+14,Ye+23)}return{orb:u,applyCamera:m,flyTo:p,resetCamera:y,focusPart:h,renderCallout:z}}var Ct=(i,e,t)=>Math.min(Math.max(i,e),t);function ii(i,e){let t=i.match(e);if(!t)return null;let n=parseFloat(t[1]);return Number.isFinite(n)?n:null}function Pf(i){function e(n){let s=String(n||"").trim();if(!s)return{ok:!1,action:"empty",summary:"\u8BF7\u8F93\u5165\u4E2D\u6587\u5DE5\u7A0B\u6307\u4EE4",state:i.getLiveState()};let r=s.toLowerCase(),o="unknown",a="";if(/重置|恢复默认|复位|归零|复原|reset/i.test(s))i.resetAll(),o="reset",a="\u5DF2\u6062\u590D\u9ED8\u8BA4\u5DE5\u7A0B\u89C6\u89D2\u3001\u5C3A\u5BF8\u53C2\u6570\u4E0E\u6B63\u5E38\u8FD0\u884C\u72B6\u6001";else if(/装配|落位|通电自检|开机自检|post|分步演示|assembly/i.test(s))i.startAssemblyDemo(),o="assembly_post",a="\u5DF2\u542F\u52A8 65 \u6A21\u5757\u6309\u5E8F\u88C5\u914D\u843D\u4F4D \u2192 234 \u7EBF\u675F\u63D2\u63A5 \u2192 \u901A\u7535\u81EA\u68C0 (POST) \u6F14\u793A";else if(/热力|热场|拷机|满载|温升|结温|thermal/i.test(s)&&!/散热片.*?(mm|毫米|高)/i.test(s)){let l=ii(s,/([0-9]+(?:\.[0-9]+)?)\s*[aA安]/),c=ii(s,/环境.*?([0-9]+(?:\.[0-9]+)?)/);i.runThermalBurnIn({currentA:l!==null?Ct(l,.3,2.2):2,ambientC:c!==null?Ct(c,20,45):35}),o="thermal_burnin";let f=i.getLiveState();a=`\u5DF2\u5F00\u542F L298N \u9A71\u52A8 NEMA 17 ${f.sim.motorCurrentA.toFixed(1)}A \u6EE1\u8F7D\u62F7\u673A\u4E0E 3D \u70ED\u529B\u573A\u4E91\u56FE\uFF08\u7A33\u6001 Tj ${f.sim.l298nTjC.toFixed(1)}\xB0C\uFF09`}else if(/骨架|拓扑|供电树|avatar|总线|电气/i.test(s)){let l=/关闭|隐藏|取消|关掉/.test(s);i.setAvatar(!l,{powerTree:!0,signalBus:!0,jointAxes:!0}),o="skeleton_avatar",a=l?"\u5DF2\u5173\u95ED\u4F9B\u7535\u6811\u4E0E\u7535\u6C14\u62D3\u6251\u9AA8\u67B6":"\u5DF2\u5207\u6362 9V/5V/3.3V \u4F9B\u7535\u6811 + SPI/I2C/UART/PWM \u7535\u6C14\u62D3\u6251\u9AA8\u67B6\u4E0E\u5173\u8282\u8F74"}else if(/舵机|servo|ws2812|灯环|彩灯|彩虹/i.test(s)){let l=/ws2812|灯环|彩灯|点亮|彩虹|rainbow/i.test(s),c=s.match(/(?:再转|增加|加|逆时针|顺时针|偏移|转)\s*([+-]\s*[0-9]+(?:\.[0-9]+)?)\s*(?:度|°)?/),f=s.match(/(?:减少|减|回转)\s*([0-9]+(?:\.[0-9]+)?)\s*(?:度|°)?/),u=ii(s,/(?:转到|设为|到|调到|角度)\s*([0-9]+(?:\.[0-9]+)?)/)??ii(s,/([0-9]+(?:\.[0-9]+)?)\s*(?:度|°)/),d=i.state.servoAngle;c?d=Ct(d+parseFloat(c[1].replace(/\s+/g,"")),0,180):f?d=Ct(d-parseFloat(f[1]),0,180):u!==null?d=Ct(u,0,180):/舵机|servo/i.test(s)&&(d=135),i.setServoAndRing(d,l?!0:i.state.ws2812Rainbow),o="servo_ws2812",a=`Dial Servo \u5DF2\u8F6C\u81F3 ${Math.round(d)}\xB0\uFF08\u540C\u6B65\u5237\u65B0 LCD/OLED/Logic 8\uFF09`+(l?"\uFF0CWS2812 \u5F69\u8272\u706F\u73AF\u4E0E\u706F\u6761\u5DF2\u70B9\u4EAE":"")}else if(/母板|托盘|四层|拉高|卡槽|底板|carrier|tray/i.test(s)&&!/铜厚|壁厚|间隙|导孔/i.test(s)){let l=/gerber|透视|层叠/i.test(s);i.revealCarrierAndTray(!0,l),o=l?"gerber_view":"reveal_carrier",a=l?"\u5DF2\u5207\u6362\u56DB\u5C42\u5B9A\u5236\u6BCD\u677F Gerber \u900F\u89C6\uFF08F.Cu / In1 GND / In2 PWR / B.Cu\uFF09":"\u5DF2\u62C9\u9AD8 65 \u7535\u5B50\u6A21\u5757\uFF0C\u5B8C\u6574\u5C55\u793A\u56DB\u5C42\u5B9A\u5236\u6574\u5408\u6BCD\u677F\uFF08460\xD7310mm\uFF09\u4E0E 6 \u5757\u62FC\u63A5 ESD-PETG \u5B9A\u4F4D\u6258\u76D8"}else if(/爆炸|拆解|explode/i.test(s)){let l=/收起|合并|关闭|取消/.test(s),c=ii(s,/([0-9]+(?:\.[0-9]+)?)\s*%/),f=l?0:c!==null?Ct(c/100,0,1):.45;i.setExplode(f),o="explode",a=f===0?"\u5DF2\u6536\u8D77\u7206\u70B8\u62C6\u89E3\u89C6\u56FE":`\u5DF2\u5C55\u5F00\u7206\u70B8\u62C6\u89E3\u81F3 ${Math.round(f*100)}%\uFF08\u6258\u76D8/\u56DB\u5C42\u6BCD\u677F/\u6A21\u5757/234 \u5BFC\u7EBF\u5206\u5C42\u5C55\u793A\uFF09`}else if(/剖切|切片|切面|截面|section/i.test(s)&&!/打印/i.test(s))if(/关闭|取消|退出/.test(s))i.setSection(!1,i.state.sectionAxis,i.state.sectionFrac),o="section_off",a="\u5DF2\u5173\u95ED\u5B9E\u65F6\u5256\u5207\u5E73\u9762";else{let c=/y\s*轴|y轴|水平/i.test(s)?"Y":/z\s*轴|z轴|纵向|前后/i.test(s)?"Z":"X",f=ii(s,/([0-9]+(?:\.[0-9]+)?)\s*%/),u=f!==null?Ct(f/100,.05,.95):.5;i.setSection(!0,c,u),o="section",a=`\u5DF2\u5F00\u542F\u6CBF ${c} \u8F74 ${Math.round(u*100)}% \u5B9E\u65F6\u4E09\u7EF4\u5256\u5207`}else if(/2\.4|射频|辐射|emi|天线|s11|rf/i.test(s)){let l=/关闭|隐藏/.test(s);i.setEmiOverlay(!l),o="emi_overlay";let c=i.getLiveState();a=l?"\u5DF2\u5173\u95ED 2.4 GHz \u8FD1\u573A\u5C04\u9891\u8F90\u5C04\u4E91\u56FE":`\u5DF2\u663E\u793A nRF24L01+ \u4E0E ESP32 2.4 GHz \u8FD1\u573A\u8F90\u5C04\u4E91\u56FE\uFF08S11 ${c.sim.rfS11Db.toFixed(1)} dB \xB7 Z0 ${c.sim.z0Ohm.toFixed(1)} \u03A9\uFF09`}else if(/打印|分层|层纹|fdm|petg/i.test(s)){let l=/关闭|停止|取消/.test(s);i.setPrintPreview(!l),o="print_preview",a=l?"\u5DF2\u9000\u51FA 3D \u6253\u5370\u5206\u5C42\u9884\u89C8":"\u5DF2\u5F00\u542F 6 \u5757\u62FC\u63A5 ESD-PETG \u6258\u76D8 3D \u6253\u5370\u5206\u5C42\u9884\u89C8\uFF080.20mm \u5C42\u9AD8 \xB7 70 \u5C42\uFF09"}else if(/散热片|翅片|铜厚|壁厚|间隙|导孔/i.test(s)){let l=ii(s,/([0-9]+(?:\.[0-9]+)?)\s*(?:mm|毫米|oz|盎司)/i)??ii(s,/(?:调高到|调低到|调到|设为|改为|改|到)\s*([0-9]+(?:\.[0-9]+)?)/);/散热片|翅片/.test(s)&&l!==null?(i.setCadParam("heatsink_fin_h_mm",Ct(l,14,36)),o="cad_heatsink",a=`\u5DF2\u5C06 L298N \u94DD\u6563\u70ED\u7247\u7FC5\u7247\u9AD8\u5EA6\u91CD\u5EFA\u4E3A ${Ct(l,14,36).toFixed(1)} mm\uFF08Tj ${i.getLiveState().sim.l298nTjC.toFixed(1)}\xB0C\uFF09`):/铜厚/.test(s)&&l!==null?(i.setCadParam("pcb_cu_oz",Ct(l,1,3)),o="cad_copper",a=`\u5DF2\u5C06\u56DB\u5C42\u6BCD\u677F\u94DC\u539A\u8C03\u6574\u4E3A ${Ct(l,1,3).toFixed(1)} oz\uFF08IR \u538B\u964D ${i.getLiveState().sim.irDropPct.toFixed(2)}%\uFF09`):/壁厚/.test(s)&&l!==null?(i.setCadParam("tray_wall_mm",Ct(l,2,5)),o="cad_wall",a=`\u5DF2\u5C06 3D \u6253\u5370\u6258\u76D8\u58C1\u539A\u91CD\u5EFA\u4E3A ${Ct(l,2,5).toFixed(1)} mm`):/间隙/.test(s)&&l!==null?(i.setCadParam("slot_clearance_mm",Ct(l,.15,.5)),o="cad_clearance",a=`\u5DF2\u5C06\u6A21\u5757\u5B9A\u4F4D\u69FD\u95F4\u9699\u8C03\u6574\u4E3A ${Ct(l,.15,.5).toFixed(2)} mm`):/导孔/.test(s)&&l!==null?(i.setCadParam("cable_hole_d_mm",Ct(l,8,18)),o="cad_hole",a=`\u5DF2\u5C06\u7406\u7EBF\u5BFC\u5B54\u76F4\u5F84\u8C03\u6574\u4E3A ${Ct(l,8,18).toFixed(1)} mm`):(i.openTab("cad"),o="open_cad",a="\u5DF2\u6253\u5F00\u53C2\u6570\u5316\u5EFA\u6A21\u9762\u677F\uFF0C\u53EF\u62D6\u52A8\u6ED1\u5757\u5B9E\u65F6\u91CD\u5EFA\u51E0\u4F55")}else if(/旋钮|编码器|ky-?040/i.test(s)){let l=s.match(/([+-]\s*[0-9]+(?:\.[0-9]+)?)/),c=ii(s,/([0-9]+(?:\.[0-9]+)?)/),f=l?((i.state.ky040Angle+parseFloat(l[1].replace(/\s+/g,"")))%360+360)%360:c!==null?c%360:(i.state.ky040Angle+45)%360;i.setKy040Angle(f),o="ky040",a=`KY-040 \u65CB\u8F6C\u7F16\u7801\u5668\u5DF2\u8F6C\u81F3 ${Math.round(f)}\xB0\uFF08\u540C\u6B65\u5237\u65B0 TM1637\uFF09`}else if(/摇杆|joystick/i.test(s)){let l=i.state.joyX,c=i.state.joyY;/右/.test(s)?l=75:/左/.test(s)&&(l=-75),/上|前/.test(s)?c=75:/下|后/.test(s)&&(c=-75),/中|归零/.test(s)&&(l=0,c=0),i.setJoystick(l,c),o="joystick",a=`\u53CC\u8F74\u6447\u6746\u5DF2\u504F\u8F6C\u81F3 X=${Math.round(l)}%, Y=${Math.round(c)}%`}else if(/拔插|拔起|抬高|插拔|拖拽/i.test(s)){let l=ii(s,/([0-9]+(?:\.[0-9]+)?)\s*(?:mm|毫米)/i)??ii(s,/(?:拔起|抬高|拔插|至|到)\s*([0-9]+(?:\.[0-9]+)?)/);if(i.setMode("part-drag"),l!==null){let c=i.findPartByText(r)?.id||i.state.selectedPart?.id||i.state.selectedPartId||"uno";i.setPartPlugLift(c,Ct(l,0,35)),o="plug_lift",a=`\u5DF2\u5C06 ${c.toUpperCase()} \u62D4\u63D2\u62AC\u9AD8\u81F3 ${Ct(l,0,35).toFixed(1)} mm\uFF08\u96F6\u4EF6\u62D6\u62FD\u6A21\u5F0F\uFF09`}else o="mode_part_drag",a="\u5DF2\u8FDB\u5165\u96F6\u4EF6\u62D6\u62FD\u6A21\u5F0F\uFF1A\u53EF\u76F4\u63A5\u62D6\u62FD\u6A21\u5757\u62D4\u63D2\uFF0C\u6216\u62E8\u52A8\u8235\u673A/\u65CB\u94AE/\u6447\u6746"}else if(/6-?dof|整机/i.test(s))i.setMode("6dof"),o="mode_6dof",a="\u5DF2\u8FDB\u5165\u6574\u673A 6-DoF \u6A21\u5F0F\uFF1A\u5DE6\u952E\u7A7A\u95F4\u65CB\u8F6C\uFF0C\u53F3\u952E/\u5E73\u79FB\u952E\u81EA\u7531\u79FB\u52A8\u6574\u673A";else if(/轨道|orbit/i.test(s))i.setMode("orbit"),o="mode_orbit",a="\u5DF2\u5207\u6362\u56DE\u8F68\u9053\u89C6\u89D2\u6A21\u5F0F";else{let l=i.findPartByText(r);l?(i.selectAndFocusPart(l.id),o="focus_part",a=`\u5DF2\u5B9A\u4F4D\u5E76\u63CF\u8FB9\u9AD8\u4EAE\u6A21\u5757\uFF1A${l.name}`):(o="hint",a="\u652F\u6301\u6307\u4EE4\uFF1A\u88C5\u914D\u843D\u4F4D\u81EA\u68C0 / \u6EE1\u8F7D2A\u70ED\u529B\u573A / \u4F9B\u7535\u6811\u9AA8\u67B6 / \u8235\u673A135\u5EA6+WS2812 / \u62C9\u9AD8\u56DB\u5C42\u6BCD\u677F\u4E0E\u6258\u76D8 / \u7206\u70B840% / X\u8F74\u5256\u520750%")}return i.showToast(a,o!=="hint"),{ok:o!=="hint",action:o,summary:a,state:i.getLiveState()}}function t(n){if(!n||typeof n!="object")return{ok:!1,state:i.getLiveState()};if(typeof n.text=="string")return e(n.text);if(n.mode&&i.setMode(n.mode),typeof n.servoAngle=="number"&&i.setServoAndRing(Ct(n.servoAngle,0,180),n.ws2812Rainbow??i.state.ws2812Rainbow),typeof n.ky040Angle=="number"&&i.setKy040Angle(n.ky040Angle),(typeof n.joyX=="number"||typeof n.joyY=="number")&&i.setJoystick(n.joyX??i.state.joyX,n.joyY??i.state.joyY),typeof n.nemaRpm=="number"&&i.setNemaRpm(Ct(n.nemaRpm,0,600)),typeof n.explode=="number"&&i.setExplode(Ct(n.explode,0,1)),n.section&&i.setSection(!!n.section.enabled,n.section.axis||"X",Ct(n.section.frac??.5,.05,.95)),n.avatar!==void 0&&i.setAvatar(!!n.avatar),n.cad&&typeof n.cad=="object")for(let[s,r]of Object.entries(n.cad))i.setCadParam(s,r);return n.sim&&typeof n.sim=="object"&&i.setSimParams(n.sim),n.plugLift&&n.partId&&i.setPartPlugLift(n.partId,Ct(n.plugLift,0,35)),typeof n.revealCarrier=="boolean"&&i.revealCarrierAndTray(n.revealCarrier,!!n.gerberView),n.reset&&i.resetAll(),{ok:!0,state:i.getLiveState()}}return{execNaturalLanguage:e,applyControlSignal:t}}function Ol(i,e,t,n,s,r,o){if(!i)return;let a=Math.min(window.devicePixelRatio||1,2),l=i.getBoundingClientRect(),c=Math.max(260,Math.round(l.width||310)),f=Math.max(148,Math.round(l.height||162));(i.width!==Math.round(c*a)||i.height!==Math.round(f*a))&&(i.width=Math.round(c*a),i.height=Math.round(f*a));let u=i.getContext("2d");u.save(),u.scale(a,a),u.fillStyle="rgba(7, 13, 16, 0.85)",u.fillRect(0,0,c,f);let d={l:40,r:12,t:22,b:26},m=c-d.l-d.r,p=f-d.t-d.b,y=(b,v,x)=>d.l+(b-v)/Math.max(x-v,1e-6)*m,h=(b,v,x)=>d.t+p-(b-v)/Math.max(x-v,1e-6)*p,g=(b,v,x,M,_,E,I,R,D)=>{u.strokeStyle="rgba(176, 212, 204, 0.11)",u.lineWidth=1,u.font="600 10px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",u.fillStyle="#8ea59f";for(let O of E){let G=h(O,M,_);u.beginPath(),u.moveTo(d.l,G),u.lineTo(c-d.r,G),u.stroke(),u.textAlign="right",u.textBaseline="middle",u.fillText(String(O),d.l-5,G)}for(let O of x){let G=y(O,b,v);u.beginPath(),u.moveTo(G,d.t),u.lineTo(G,f-d.b),u.stroke(),u.textAlign="center",u.textBaseline="top",u.fillText(String(O),G,f-d.b+5)}u.strokeStyle="rgba(176, 212, 204, 0.25)",u.strokeRect(d.l,d.t,m,p),u.fillStyle="#ebf4f1",u.font='700 10.5px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif',u.textAlign="left",u.textBaseline="top",u.fillText(D,d.l,5),u.fillStyle="#637974",u.textAlign="right",u.fillText(`${R} / ${I}`,c-d.r,5)},S=(b,v,x,M,_,E,I)=>{b.length&&(u.beginPath(),b.forEach((R,D)=>{let O=y(R.x,v,x),G=h(R.y,M,_);D===0?u.moveTo(O,G):u.lineTo(O,G)}),u.strokeStyle=E,u.lineWidth=2,u.stroke(),I&&(u.lineTo(y(b[b.length-1].x,v,x),f-d.b),u.lineTo(y(b[0].x,v,x),f-d.b),u.closePath(),u.fillStyle=I,u.fill()))};if(e==="thermal"){let b=ff(t,n,s),v=20,x=140;g(0,180,[0,45,90,135,180],v,x,[20,50,80,110,140],"s","\xB0C","L298N \u77AC\u6001\u7ED3\u6E29\u66F2\u7EBF Tj(t)");let M=h(110,v,x);u.save(),u.setLineDash([4,3]),u.strokeStyle="#f59e0b",u.lineWidth=1.2,u.beginPath(),u.moveTo(d.l,M),u.lineTo(c-d.r,M),u.stroke(),u.fillStyle="#f59e0b",u.font="700 9.5px ui-monospace, monospace",u.textAlign="right",u.textBaseline="bottom",u.fillText("\u544A\u8B66 110\xB0C",c-d.r-3,M-2);let _=h(130,v,x);u.strokeStyle="#ef4444",u.beginPath(),u.moveTo(d.l,_),u.lineTo(c-d.r,_),u.stroke(),u.restore();let E=s.l298nTjC>=110?"#ef4444":s.l298nTjC>=95?"#f59e0b":"#0fb59b";S(b,0,180,v,x,E,s.l298nTjC>=110?"rgba(239,68,68,0.16)":"rgba(15,181,155,0.14)");let I=Math.min(180,o>0?o:165),R=42*Math.pow(t.heatsink_fin_h_mm/24,.35),D=n.ambientC+(s.l298nTjC-n.ambientC)*(1-Math.exp(-I/R)),O=y(I,0,180),G=h(D,v,x);u.fillStyle=E,u.beginPath(),u.arc(O,G,4,0,Math.PI*2),u.fill(),u.strokeStyle="#ebf4f1",u.lineWidth=1.5,u.stroke(),u.fillStyle="#ebf4f1",u.font="700 10px ui-monospace, monospace",u.textAlign="right",u.textBaseline="top",u.fillText(`\u7A33\u6001 ${s.l298nTjC.toFixed(1)}\xB0C`,c-d.r-4,d.t+4)}else if(e==="rf"){let b=pf(t,s),v=-26,x=0;g(2.2,2.7,[2.2,2.35,2.44,2.55,2.7],v,x,[-25,-20,-15,-10,-5,0],"GHz","dB","2.4GHz \u5FAE\u5E26\u5929\u7EBF\u56DE\u6CE2\u635F\u8017 S11");let M=h(-10,v,x);u.save(),u.setLineDash([4,3]),u.strokeStyle="#22c55e",u.lineWidth=1.2,u.beginPath(),u.moveTo(d.l,M),u.lineTo(c-d.r,M),u.stroke(),u.fillStyle="#22c55e",u.font="700 9.5px ui-monospace, monospace",u.textAlign="left",u.textBaseline="bottom",u.fillText("-10 dB (VSWR 2:1)",d.l+4,M-2),u.restore(),S(b,2.2,2.7,v,x,"#38bdf8","rgba(56,189,248,0.14)");let _=2.44+(t.pcb_cu_oz-2)*.012,E=y(_,2.2,2.7),I=h(s.rfS11Db,v,x);u.fillStyle="#0fb59b",u.beginPath(),u.arc(E,I,4,0,Math.PI*2),u.fill(),u.strokeStyle="#ebf4f1",u.lineWidth=1.5,u.stroke(),u.fillStyle="#ebf4f1",u.font="700 10px ui-monospace, monospace",u.textAlign="right",u.textBaseline="top",u.fillText(`${s.rfS11Db.toFixed(1)} dB @ ${_.toFixed(2)}G`,c-d.r-4,d.t+4)}else{let b=mf(s),v=0,x=.6;g(0,600,[0,150,300,450,600],v,x,[0,.15,.3,.45,.6],"RPM","N\xB7m","NEMA 17 (17HS4401) \u7275\u51FA\u8F6C\u77E9-\u8F6C\u901F"),S(b,0,600,v,x,"#f59e0b","rgba(245,158,11,0.15)");let M=y(r,0,600),_=h(s.liveTorqueNm,v,x);u.fillStyle="#0fb59b",u.beginPath(),u.arc(M,_,4.2,0,Math.PI*2),u.fill(),u.strokeStyle="#ebf4f1",u.lineWidth=1.5,u.stroke(),u.fillStyle="#ebf4f1",u.font="700 10px ui-monospace, monospace",u.textAlign="right",u.textBaseline="top",u.fillText(`${Math.round(r)} RPM \xB7 ${s.liveTorqueNm.toFixed(2)} N\xB7m`,c-d.r-4,d.t+4)}u.restore()}var _3=[{step:1,title:"1. ESD \u5B9A\u4F4D\u6258\u76D8",desc:"1. ESD \u5B9A\u4F4D\u6258\u76D8\uFF1A6 \u5757\u62FC\u63A5 ESD-PETG \u5361\u69FD\u5E95\u5EA7\u843D\u4F4D\uFF0C\u71D5\u5C3E\u69AB\u4E92\u9501\u5E76\u7559\u51FA \xD812mm \u7406\u7EBF\u901A\u9053"},{step:2,title:"2. \u56DB\u5C42\u5B9A\u5236\u6BCD\u677F",desc:"2. \u56DB\u5C42\u5B9A\u5236\u6BCD\u677F\uFF1A460\xD7310\xD71.6mm FR4 \u6574\u5408\u6BCD\u677F\uFF082oz Cu + 50\u03A9 RF\uFF09\u4E0E\u9632\u9759\u7535\u57AB\u5C31\u4F4D"},{step:3,title:"3. \u4E3B\u63A7\u9635\u5217\u843D\u4F4D",desc:"3. \u4E3B\u63A7\u9635\u5217\u843D\u4F4D\uFF1AUNO R3\u3001Blue Pill STM32\u3001ESP32\u3001Pico\u3001Nano \u7B49 9 \u9897\u4E3B\u63A7\u53CA\u9762\u5305\u677F\u843D\u4F4D"},{step:4,title:"4. \u7535\u6E90\u4E0E\u529F\u7387\u9A71\u52A8",desc:"4. \u7535\u6E90\u4E0E\u529F\u7387\u9A71\u52A8\uFF1AL298N \u53CCH\u6865\u3001A4988\u3001ULN2003\u3001LM2596\u3001\u7EE7\u7535\u5668\u4E0E\u7535\u6C60\u7EC4\u843D\u4F4D"},{step:5,title:"5. \u663E\u793A\u4E0E\u4F20\u611F\u5916\u8BBE",desc:"5. \u663E\u793A\u4E0E\u4F20\u611F\u5916\u8BBE\uFF1ANEMA 17\u3001\u8235\u673A\u30016 \u5757\u52A8\u6001\u5C4F\u3001WS2812\u3001\u5C04\u9891\u4E0E\u4F20\u611F\u5668\u5168\u90E8\u843D\u4F4D\uFF0865/65\uFF09"},{step:6,title:"6. 234 \u7EBF\u675F\u63D2\u63A5",desc:"6. 234 \u7EBF\u675F\u63D2\u63A5\uFF1A174 \u4E2A\u675C\u90A6\u63A5\u63D2\u4EF6\u5782\u76F4\u843D\u63D2\uFF0C234 \u6839\u8DF3\u7EBF\u4E0E 25 \u6839\u7EBF\u7F06\u5B8C\u6210\u7A7A\u95F4\u5E03\u7EBF"},{step:7,title:"7. \u901A\u7535\u81EA\u68C0 (POST)",desc:"7. \u901A\u7535\u81EA\u68C0 (POST)\uFF1A9V/5V/3.3V \u4E0A\u7535\uFF0CGC9A01/OLED/LCD/TM1637/MAX7219/Logic 8 \u4E0E\u706F\u73AF\u81EA\u68C0\u901A\u8FC7"}],de=i=>document.getElementById(i);function If(i,e,t){let n={drawer:de("drawer"),btnDrawer:de("btn-drawer"),btnReset:de("btn-reset"),kpiPillTj:de("kpi-pill-tj"),kpiTj:de("kpi-tj"),kpiS11:de("kpi-s11"),kpiBvh:de("kpi-bvh"),subExplode:de("subbar-explode"),slExplode:de("sl-explode"),valExplode:de("val-explode"),subSection:de("subbar-section"),slSection:de("sl-section"),valSection:de("val-section"),sub6dof:de("subbar-6dof"),val6dof:de("val-6dof"),btn6dofZero:de("btn-6dof-zero"),nlForm:de("nl-form"),nlInput:de("nl-input"),nlToast:de("nl-toast"),nlToastText:de("nl-toast-text"),nlToastClose:de("nl-toast-close"),legendThermal:de("legend-thermal"),legendTjVal:de("legend-tj-val"),legendAvatar:de("legend-avatar"),legendPrint:de("legend-print"),legendPrintVal:de("legend-print-val"),slServo:de("sl-servo"),valServo:de("val-servo"),slKy040:de("sl-ky040"),valKy040:de("val-ky040"),slJoyX:de("sl-joyx"),valJoyX:de("val-joyx"),slJoyY:de("sl-joyy"),valJoyY:de("val-joyy"),slRpm:de("sl-rpm"),valRpm:de("val-rpm"),slPlug:de("sl-plug"),valPlug:de("val-plug"),lblPlugTarget:de("lbl-plug-target"),btnWs2812:de("btn-ws2812"),btnPlugZero:de("btn-plug-zero"),chkPower:de("chk-power"),chkSignal:de("chk-signal"),chkJoints:de("chk-joints"),partSearch:de("part-search"),partList:de("part-list"),slFinH:de("sl-finh"),valFinH:de("val-finh"),slCuOz:de("sl-cuoz"),valCuOz:de("val-cuoz"),slWall:de("sl-wall"),valWall:de("val-wall"),slClear:de("sl-clear"),valClear:de("val-clear"),slHole:de("sl-hole"),valHole:de("val-hole"),btnCadReset:de("btn-cad-reset"),cadTj:de("cad-tj"),cadIr:de("cad-ir"),cadZ0:de("cad-z0"),cadMass:de("cad-mass"),cadMargin:de("cad-margin"),cadFit:de("cad-fit"),simAlertBanner:de("sim-alert-banner"),simAlertText:de("sim-alert-text"),simSrcTag:de("sim-src-tag"),slCur:de("sl-cur"),valCur:de("val-cur"),slAmb:de("sl-amb"),valAmb:de("val-amb"),slPwm:de("sl-pwm"),valPwm:de("val-pwm"),btnThermal:de("btn-thermal"),btnEmi:de("btn-emi"),btnBurnin:de("btn-burnin"),simChart:de("sim-chart"),simPloss:de("sim-ploss"),simRth:de("sim-rth"),simS11:de("sim-s11"),simTq:de("sim-tq"),btnAsmPlay:de("btn-asm-play"),slAsm:de("sl-asm"),valAsm:de("val-asm"),asmStepDesc:de("asm-step-desc"),btnPrintPrev:de("btn-print-prev"),btnGerberView:de("btn-gerber-view"),btnRevealCarrier:de("btn-reveal-carrier"),bomBreakdown:de("bom-breakdown"),downloadsList:de("downloads-list")},r=!window.matchMedia("(max-width: 820px)").matches;function o(){n.drawer.classList.toggle("collapsed",!r),document.body.classList.toggle("drawer-collapsed",!r),n.btnDrawer.classList.toggle("active",r),n.btnDrawer.setAttribute("aria-expanded",String(r))}o(),n.btnDrawer.addEventListener("click",()=>{r=!r,o()}),n.btnReset.addEventListener("click",()=>t.resetAll());let a=[...document.querySelectorAll(".ce-tab")],l=[...document.querySelectorAll(".pg-panel")];function c(x){for(let M of a){let _=M.dataset.tab===x;M.classList.toggle("active",_),M.setAttribute("aria-selected",String(_))}for(let M of l)M.classList.toggle("active",M.dataset.panel===x);x==="sim"&&requestAnimationFrame(()=>Ol(n.simChart,e.chartMode,e.cad,e.sim,e.phys,e.nemaRpm,e.burnElapsedSec))}for(let x of a)x.addEventListener("click",()=>c(x.dataset.tab));let f=[...document.querySelectorAll(".ce-mode-btn")];for(let x of f)x.addEventListener("click",()=>t.setMode(x.dataset.mode));n.slExplode.addEventListener("input",()=>t.setExplode(parseFloat(n.slExplode.value)/100)),n.slSection.addEventListener("input",()=>t.setSection(!0,e.sectionAxis,parseFloat(n.slSection.value)/100));for(let x of document.querySelectorAll("#subbar-section .pg-pill"))x.addEventListener("click",()=>t.setSection(!0,x.dataset.axis,e.sectionFrac));for(let x of document.querySelectorAll("#subbar-6dof [data-6dof]"))x.addEventListener("click",()=>t.setSixDofSub(x.dataset["6dof"]));n.btn6dofZero.addEventListener("click",()=>t.zeroSixDof()),n.nlForm.addEventListener("submit",x=>{x.preventDefault();let M=n.nlInput.value.trim();M&&(t.execNL(M),n.nlInput.value="")});for(let x of document.querySelectorAll(".pg-chip"))x.addEventListener("click",()=>t.execNL(x.dataset.cmd));let u=null;function d(x,M=!0){n.nlToastText.textContent=x,n.nlToast.style.borderColor=M?"rgba(15, 181, 155, 0.55)":"rgba(245, 158, 11, 0.55)",n.nlToast.hidden=!1,u&&clearTimeout(u),u=setTimeout(()=>{n.nlToast.hidden=!0},6800)}n.nlToastClose.addEventListener("click",()=>{n.nlToast.hidden=!0}),n.slServo.addEventListener("input",()=>t.setServoAndRing(parseFloat(n.slServo.value),e.ws2812Rainbow)),n.slKy040.addEventListener("input",()=>t.setKy040Angle(parseFloat(n.slKy040.value))),n.slJoyX.addEventListener("input",()=>t.setJoystick(parseFloat(n.slJoyX.value),e.joyY)),n.slJoyY.addEventListener("input",()=>t.setJoystick(e.joyX,parseFloat(n.slJoyY.value))),n.slRpm.addEventListener("input",()=>t.setNemaRpm(parseFloat(n.slRpm.value))),n.slPlug.addEventListener("input",()=>{let x=e.selectedPart?.id||"uno";t.setPartPlugLift(x,parseFloat(n.slPlug.value))}),n.btnWs2812.addEventListener("click",()=>t.setServoAndRing(e.servoAngle,!e.ws2812Rainbow)),n.btnPlugZero.addEventListener("click",()=>t.zeroAllPlugLifts());let m=()=>{t.setAvatarLayers({powerTree:n.chkPower.checked,signalBus:n.chkSignal.checked,jointAxes:n.chkJoints.checked})};n.chkPower.addEventListener("change",m),n.chkSignal.addEventListener("change",m),n.chkJoints.addEventListener("change",m);let p=new Map;function y(x=""){let M=x.trim().toLowerCase();n.partList.innerHTML="",p.clear();for(let _ of i.parts){let E=is(_.id,_.name),I=ns[E.sub]||{label:"\u6A21\u5757",color:"#0fb59b"},R=`${_.id} ${_.name} ${E.zh} ${I.label} ${E.rail}`.toLowerCase();if(M&&!R.includes(M))continue;let D=document.createElement("button");D.type="button",D.className="pg-part-item"+(e.selectedPart?.id===_.id?" active":""),D.innerHTML=`<span>${E.zh}</span><span class="pg-pi-sub">${_.id.toUpperCase()} \xB7 ${E.rail}</span>`,D.addEventListener("click",()=>t.selectAndFocusPart(_.id)),n.partList.appendChild(D),p.set(_.id,D)}}y(""),n.partSearch.addEventListener("input",()=>y(n.partSearch.value)),n.slFinH.addEventListener("input",()=>t.setCadParam("heatsink_fin_h_mm",parseFloat(n.slFinH.value))),n.slCuOz.addEventListener("input",()=>t.setCadParam("pcb_cu_oz",parseFloat(n.slCuOz.value))),n.slWall.addEventListener("input",()=>t.setCadParam("tray_wall_mm",parseFloat(n.slWall.value))),n.slClear.addEventListener("input",()=>t.setCadParam("slot_clearance_mm",parseFloat(n.slClear.value))),n.slHole.addEventListener("input",()=>t.setCadParam("cable_hole_d_mm",parseFloat(n.slHole.value))),n.btnCadReset.addEventListener("click",()=>t.resetCadParams()),n.slCur.addEventListener("input",()=>t.setSimParams({motorCurrentA:parseFloat(n.slCur.value)})),n.slAmb.addEventListener("input",()=>t.setSimParams({ambientC:parseFloat(n.slAmb.value)})),n.slPwm.addEventListener("input",()=>t.setSimParams({pwmKhz:parseFloat(n.slPwm.value)})),n.btnThermal.addEventListener("click",()=>t.toggleThermalOverlay()),n.btnEmi.addEventListener("click",()=>t.toggleEmiOverlay()),n.btnBurnin.addEventListener("click",()=>t.toggleBurnIn());let h=[...document.querySelectorAll(".pg-ctab")];for(let x of h)x.addEventListener("click",()=>{e.chartMode=x.dataset.chart;for(let M of h)M.classList.toggle("active",M===x);Ol(n.simChart,e.chartMode,e.cad,e.sim,e.phys,e.nemaRpm,e.burnElapsedSec)});n.btnAsmPlay.addEventListener("click",()=>t.toggleAssemblyPlay()),n.slAsm.addEventListener("input",()=>t.setAssemblyStep(parseInt(n.slAsm.value,10))),n.btnPrintPrev.addEventListener("click",()=>t.setPrintPreview(!e.printPreview)),n.btnGerberView.addEventListener("click",()=>t.revealCarrierAndTray(!e.gerberView,!e.gerberView)),n.btnRevealCarrier.addEventListener("click",()=>t.revealCarrierAndTray(!e.revealCarrier,!1));function g(x){let M={},_={};for(let I of Object.keys(ns))M[I]=0,_[I]=0;for(let I of i.parts){let R=is(I.id,I.name);M[R.sub]=(M[R.sub]||0)+1,_[R.sub]=(_[R.sub]||0)+R.massG}let E=[...Object.entries(ns).map(([I,R])=>({color:R.color,name:`${R.label} (${M[I]} \u4EF6)`,val:`${_[I].toFixed(0)} g`})),{color:"#0fb59b",name:"\u56DB\u5C42\u5B9A\u5236\u6BCD\u677F (460\xD7310mm)",val:`${x.carrierPcbMassG.toFixed(0)} g`},{color:"#64748b",name:"6\u5757\u62FC\u63A5 ESD-PETG \u6258\u76D8",val:`${x.trayBaseMassG.toFixed(0)} g`},{color:"#cbd5e1",name:"234 \u7EBF\u675F + 174 \u63A5\u63D2\u4EF6",val:`${x.harnessMassG.toFixed(0)} g`},{color:"#ebf4f1",name:"\u6574\u673A\u5BF9\u8D26\u603B\u8D28\u91CF (65+3 \u9879)",val:`${x.totalMassG.toFixed(0)} g`}];n.bomBreakdown.innerHTML=E.map(I=>`<div class="pg-bom-row"><span><i style="background:${I.color}"></i>${I.name}</span><strong class="ce-num">${I.val}</strong></div>`).join("")}function S(x){let M=x?.downloads||x?.files||x?.artifacts||[];if(!Array.isArray(M)||M.length===0){n.downloadsList.innerHTML='<div class="pg-muted-note">\u5236\u9020\u4EA4\u4ED8\u5305\u6E05\u5355\uFF08STEP / STL / Gerber / BOM / \u5DE5\u7A0B\u56FE\u7EB8\uFF09\u7531\u6253\u5305\u7BA1\u7EBF\u751F\u6210\u540E\u81EA\u52A8\u6302\u8F7D\u81F3\u6B64\u3002</div>';return}n.downloadsList.innerHTML=M.map(_=>{let E=_.title||_.label||_.name||"\u5DE5\u7A0B\u6587\u4EF6",I=_.badge||_.type||_.format||"FILE",R=_.size_human||_.size||"",D=_.href||_.url||"#",O=_.desc||_.description||"";return`<a class="pg-dl-item" href="${D}" download>
        <div class="pg-dl-meta">
          <div class="pg-dl-title">${E}</div>
          ${O?`<div class="pg-dl-desc">${O}</div>`:""}
        </div>
        <div class="pg-dl-right">
          <span class="pg-dl-badge">${I}</span>
          ${R?`<span class="pg-dl-size">${R}</span>`:""}
        </div>
      </a>`}).join("")}function b(){let x=e.phys;n.kpiTj.textContent=`${x.l298nTjC.toFixed(1)}\xB0C`,n.kpiTj.className="ce-num "+(x.l298nTjC>=110?"pg-danger":x.l298nTjC>=95?"pg-warn":"pg-ok"),n.kpiPillTj.classList.toggle("is-danger",x.l298nTjC>=110),n.kpiPillTj.classList.toggle("is-warn",x.l298nTjC>=95&&x.l298nTjC<110),n.kpiS11.textContent=`${x.rfS11Db.toFixed(1)} dB`,n.kpiBvh.textContent=`${e.bvhClashes} \u7A7F\u6A21`;for(let R of f){let D=R.dataset.mode,O=D==="avatar"?e.avatar.enabled:e.mode===D;R.classList.toggle("active",O),R.setAttribute("aria-pressed",String(O))}n.subExplode.hidden=e.mode!=="explode",n.slExplode.value=String(Math.round(e.explode*100)),n.valExplode.textContent=`${Math.round(e.explode*100)}%`,n.subSection.hidden=e.mode!=="section",n.slSection.value=String(Math.round(e.sectionFrac*100)),n.valSection.textContent=`${Math.round(e.sectionFrac*100)}%`;for(let R of document.querySelectorAll("#subbar-section .pg-pill"))R.classList.toggle("active",R.dataset.axis===e.sectionAxis);n.sub6dof.hidden=e.mode!=="6dof";for(let R of document.querySelectorAll("#subbar-6dof [data-6dof]"))R.classList.toggle("active",R.dataset["6dof"]===e.sixDofSub);let M=e.pose6DoF;n.val6dof.textContent=`\u0394(${M.dx.toFixed(0)},${M.dy.toFixed(0)},${M.dz.toFixed(0)})mm`,n.legendThermal.hidden=!e.thermalOverlay,n.legendTjVal.textContent=`${x.l298nTjC.toFixed(1)}\xB0C`,n.legendAvatar.hidden=!e.avatar.enabled,n.legendPrint.hidden=!e.printPreview,n.legendPrintVal.textContent=`L ${Math.round(e.printProgress*70)} / 70`,n.slServo.value=String(Math.round(e.servoAngle)),n.valServo.textContent=`${Math.round(e.servoAngle)}\xB0`,n.slKy040.value=String(Math.round(e.ky040Angle)),n.valKy040.textContent=`${Math.round(e.ky040Angle)}\xB0`,n.slJoyX.value=String(Math.round(e.joyX)),n.valJoyX.textContent=`${Math.round(e.joyX)}%`,n.slJoyY.value=String(Math.round(e.joyY)),n.valJoyY.textContent=`${Math.round(e.joyY)}%`,n.slRpm.value=String(Math.round(e.nemaRpm)),n.valRpm.textContent=`${Math.round(e.nemaRpm)} rpm`;let _=e.selectedPart?.id||"uno",E=e.plugLifts[_]||0;n.lblPlugTarget.textContent=_.toUpperCase(),n.slPlug.value=String(E),n.valPlug.textContent=`${E.toFixed(1)} mm`,n.btnWs2812.classList.toggle("active",e.ws2812Rainbow),n.chkPower.checked=e.avatar.powerTree,n.chkSignal.checked=e.avatar.signalBus,n.chkJoints.checked=e.avatar.jointAxes;for(let[R,D]of p)D.classList.toggle("active",e.selectedPart?.id===R);if(n.slFinH.value=String(e.cad.heatsink_fin_h_mm),n.valFinH.textContent=`${e.cad.heatsink_fin_h_mm.toFixed(1)} mm`,n.slCuOz.value=String(e.cad.pcb_cu_oz),n.valCuOz.textContent=`${e.cad.pcb_cu_oz.toFixed(1)} oz`,n.slWall.value=String(e.cad.tray_wall_mm),n.valWall.textContent=`${e.cad.tray_wall_mm.toFixed(1)} mm`,n.slClear.value=String(e.cad.slot_clearance_mm),n.valClear.textContent=`${e.cad.slot_clearance_mm.toFixed(2)} mm`,n.slHole.value=String(e.cad.cable_hole_d_mm),n.valHole.textContent=`${e.cad.cable_hole_d_mm.toFixed(1)} mm`,n.cadTj.textContent=`${x.l298nTjC.toFixed(1)}\xB0C`,n.cadTj.className="ce-num "+(x.l298nTjC>=110?"pg-danger":x.l298nTjC>=95?"pg-warn":"pg-ok"),n.cadIr.textContent=`${x.irDropMv.toFixed(0)} mV (${x.irDropPct.toFixed(2)}%)`,n.cadIr.className="ce-num "+(x.irAlert?"pg-danger":""),n.cadZ0.textContent=`${x.z0Ohm.toFixed(1)} \u03A9`,n.cadMass.textContent=`${x.totalMassG.toFixed(0)} g`,n.cadMargin.textContent=`${x.thermalMarginC>=0?"+":""}${x.thermalMarginC.toFixed(1)}\xB0C`,n.cadMargin.className="ce-num "+(x.thermalMarginC<0?"pg-danger":x.thermalMarginC<12?"pg-warn":"pg-ok"),n.cadFit.textContent=`${x.insertionForceN.toFixed(1)} N \xB7 ${x.cableFillPct.toFixed(0)}%`,n.slCur.value=String(e.sim.motorCurrentA),n.valCur.textContent=`${e.sim.motorCurrentA.toFixed(2)} A`,n.slAmb.value=String(e.sim.ambientC),n.valAmb.textContent=`${Math.round(e.sim.ambientC)} \xB0C`,n.slPwm.value=String(e.sim.pwmKhz),n.valPwm.textContent=`${Math.round(e.sim.pwmKhz)} kHz`,n.btnThermal.classList.toggle("active",e.thermalOverlay),n.btnEmi.classList.toggle("active",e.emiOverlay),n.btnBurnin.classList.toggle("active",e.burnInRunning),n.btnBurnin.textContent=e.burnInRunning?"\u23F8 \u6682\u505C\u6EE1\u8F7D\u62F7\u673A":"\u25B6 \u8FD0\u884C\u6EE1\u8F7D\u62F7\u673A",n.simAlertBanner.hidden=!x.anyAlert,x.anyAlert){let R=[];x.thermalAlert&&R.push(`L298N Tj=${x.l298nTjC.toFixed(1)}\xB0C \u2265 110\xB0C`),x.irAlert&&R.push(`9V IR \u538B\u964D ${x.irDropPct.toFixed(2)}% > 3.0%`),n.simAlertText.textContent=`\u8D85\u9650\u544A\u8B66\uFF1A${R.join(" \xB7 ")}`}n.simPloss.textContent=`${x.pLossW.toFixed(2)} W`,n.simRth.textContent=`${x.rthJa.toFixed(1)} K/W`,n.simS11.textContent=`${x.rfS11Db.toFixed(1)} dB`,n.simTq.textContent=`${x.liveTorqueNm.toFixed(2)} N\xB7m`;let I=_3[Math.max(0,Math.min(6,e.assemblyStep-1))];n.slAsm.value=String(e.assemblyStep),n.valAsm.textContent=`${e.assemblyStep}/7`,n.asmStepDesc.textContent=I.desc,n.btnAsmPlay.textContent=e.assemblyPlaying?"\u23F8 \u6682\u505C":"\u25B6 \u64AD\u653E\u88C5\u914D",n.btnPrintPrev.classList.toggle("active",e.printPreview),n.btnGerberView.classList.toggle("active",e.gerberView),n.btnRevealCarrier.classList.toggle("active",e.revealCarrier&&!e.gerberView),g(x),Ol(n.simChart,e.chartMode,e.cad,e.sim,e.phys,e.nemaRpm,e.burnElapsedSec)}function v(x="sim_bundle"){n.simSrcTag.textContent=x}return{syncUI:b,openTab:c,showToast:d,renderDownloads:S,markSimBundleLoaded:v,setDrawerOpen(x){r=!!x,o()}}}var Uf=Math.PI,ss=Uf/180,Ui=(i,e,t)=>Math.min(Math.max(i,e),t),Ch=(i,e,t)=>i+(e-i)*t,si=375,ri=205,Lf={X:[-20,770],Y:[-24,72],Z:[-50,460]},y3=new URLSearchParams(location.search),Df=document.getElementById("stage"),v3=document.getElementById("gl"),b3=document.getElementById("ov"),Ff=matchMedia("(max-width: 820px)").matches;y3.get("clean")==="1"&&document.body.classList.add("clean-shot");var mi=Zd(v3,Ff);mi.localClippingEnabled=!0;var rs=new ps;rs.background=new Qe(989213);rs.fog=new Nr(989213,22e-5);var xo=new xn(32,16/10,15,4200);function M3(i,e){let t=new Ss(16773340,3.65);t.position.set(si+290,880,ri+620),t.target.position.set(si,0,ri),t.castShadow=!0;let n=t.shadow.camera;n.left=-520,n.right=520,n.top=380,n.bottom=-380,n.near=250,n.far=1750,t.shadow.mapSize.set(e,e),t.shadow.bias=-4e-4,t.shadow.normalBias=.25,t.shadow.radius=2.2;let s=new Ss(10214642,1.15);s.position.set(si-540,480,ri-560),s.target.position.set(si,10,ri);let r=new ir(13952232,1713708,1.35);return i.add(t,t.target,s,s.target,r),{key:t,rim:s,hemi:r}}var Un=new at;Un.position.set(si,0,ri);rs.add(Un);var qn=new at;qn.position.set(-si,0,-ri);Un.add(qn);var _o=new gn(new N(-1,0,0),1e6);mi.clippingPlanes=[_o];async function S3(){let i=performance.now(),e=Kd(mi);M3(rs,1024);let t=tf(qn,e,!0);yf(rs,qn,t,e),t.props&&(t.props.position.y=-17);let n=Math.min(8,mi.capabilities.getMaxAnisotropy()),s=xf(qn,e,n),r=_f(qn,e),o;for(let A=rf(qn,e,{atlas:Ff?1536:2048,aniso:n});;){let P=A.next();if(P.done){o=P.value;break}}let a=vf(o),l=of(qn,e);l.wires.mesh.visible=!0,l.plugs.mesh.visible=!0,l.wires.uGrow.value=1,l.wires.uRetract.value=0,l.plugs.uLift.value=0;let c=Mf(o),f=Sf(qn,o),u=Ef(qn,o),d=Tf(qn,o),m=wf(rs),p=Af(qn),y=Rf(),h={mode:"orbit",sixDofSub:"rotate",explode:0,explodeVis:0,sectionEnabled:!1,sectionAxis:"X",sectionFrac:.55,avatar:{enabled:!1,powerTree:!0,signalBus:!0,jointAxes:!0},pose6DoF:{dx:0,dy:0,dz:0,rx:0,ry:0,rz:0},power:!0,servoAngle:90,panAngle:90,tiltAngle:90,ky040Angle:0,ky040Touched:!1,joyX:0,joyY:0,potPct:52,nemaRpm:160,nemaAng:0,st28Ang:0,ttAng:0,ws2812Rainbow:!1,unoBlinkUntil:0,touchUntil:0,selectedPart:null,hoverPart:null,plugLifts:{},bvhClashes:0,cad:{...mo},sim:{...Ul},phys:wh(mo,Ul,160),thermalOverlay:!1,emiOverlay:!1,burnInRunning:!1,burnElapsedSec:0,chartMode:"thermal",assemblyStep:7,assemblyPlaying:!1,assemblyTimer:0,printPreview:!1,printProgress:.65,gerberView:!1,gerberVis:0,revealCarrier:!1,revealVis:0};function g(){h.phys=wh(h.cad,h.sim,h.nemaRpm)}function S(){if(!h.sectionEnabled){_o.set(new N(-1,0,0),1e6),m.update(!1,h.sectionAxis,0);return}let[A,P]=Lf[h.sectionAxis]||Lf.X,k=A+(P-A)*h.sectionFrac;h.sectionAxis==="X"?_o.set(new N(-1,0,0),k):h.sectionAxis==="Y"?_o.set(new N(0,-1,0),k):_o.set(new N(0,0,-1),k),m.update(!0,h.sectionAxis,k)}function b(){let A=new In().setFromQuaternion(Un.quaternion,"YXZ");h.pose6DoF={dx:Un.position.x-si,dy:Un.position.y,dz:Un.position.z-ri,rx:A.x/ss,ry:A.y/ss,rz:A.z/ss}}let v={setMode(A){if(A==="avatar"){h.avatar.enabled=!h.avatar.enabled,h.avatar.enabled&&(h.avatar.powerTree=!0,h.avatar.signalBus=!0,h.avatar.jointAxes=!0),M.syncUI();return}h.mode=A,A==="explode"&&h.explode<.05&&(h.explode=.45),A==="section"?(h.sectionEnabled=!0,S()):(h.sectionEnabled=!1,S()),M.syncUI()},setSixDofSub(A){h.sixDofSub=A==="translate"?"translate":"rotate",M.syncUI()},zeroSixDof(){Un.position.set(si,0,ri),Un.quaternion.identity(),b(),M.syncUI()},setExplode(A){h.explode=Ui(A,0,1),h.explode>.01&&(h.mode="explode"),h.explode>.01&&(h.revealCarrier=!1,h.gerberView=!1,h.printPreview=!1),M.syncUI()},setSection(A,P="X",k=.55){h.sectionEnabled=!!A,h.sectionAxis=["X","Y","Z"].includes(P)?P:"X",h.sectionFrac=Ui(k,.05,.95),h.mode=A?"section":h.mode==="section"?"orbit":h.mode,S(),M.syncUI()},setAvatar(A,P){h.avatar.enabled=!!A,P&&Object.assign(h.avatar,P),M.syncUI()},setAvatarLayers(A){Object.assign(h.avatar,A),(A.powerTree||A.signalBus||A.jointAxes)&&(h.avatar.enabled=!0),M.syncUI()},setServoAndRing(A,P){h.servoAngle=Ui(A,0,180),h.ws2812Rainbow=!!P,h.power=!0,h.assemblyStep=7,h.assemblyPlaying=!1,M.syncUI()},setKy040Angle(A){h.ky040Angle=(A%360+360)%360,h.ky040Touched=!0,M.syncUI()},setJoystick(A,P){h.joyX=Ui(A,-100,100),h.joyY=Ui(P,-100,100),M.syncUI()},setNemaRpm(A){h.nemaRpm=Ui(A,0,600),g(),M.syncUI()},setPartPlugLift(A,P){let k=o.by[A];k&&(h.selectedPart=k,h.plugLifts[A]=Ui(P,0,38),y.sync(h.selectedPart,h.hoverPart),M.syncUI())},zeroAllPlugLifts(){h.plugLifts={},M.syncUI()},selectAndFocusPart(A){let P=o.by[A]||null;h.selectedPart=P,y.sync(h.selectedPart,h.hoverPart),P&&E.focusPart(P),M.syncUI()},setCadParam(A,P){A in h.cad&&(h.cad[A]=P,A==="heatsink_fin_h_mm"&&a.setFinHeight(P),A==="pcb_cu_oz"&&s.setCopperOz(P),(A==="tray_wall_mm"||A==="slot_clearance_mm"||A==="cable_hole_d_mm")&&r.rebuild(h.cad.tray_wall_mm,h.cad.slot_clearance_mm,h.cad.cable_hole_d_mm),g(),M.syncUI())},resetCadParams(){h.cad={...mo},a.setFinHeight(h.cad.heatsink_fin_h_mm),s.setCopperOz(h.cad.pcb_cu_oz),r.rebuild(h.cad.tray_wall_mm,h.cad.slot_clearance_mm,h.cad.cable_hole_d_mm),g(),M.syncUI()},setSimParams(A){Object.assign(h.sim,A),g(),M.syncUI()},toggleThermalOverlay(){h.thermalOverlay=!h.thermalOverlay,h.thermalOverlay&&E.flyTo({tx:545,ty:24,tz:175,yaw:.42,pitch:-.68,dist:380},500),M.syncUI()},toggleEmiOverlay(){h.emiOverlay=!h.emiOverlay,h.emiOverlay&&E.flyTo({tx:270,ty:24,tz:145,yaw:.16,pitch:-.76,dist:560},500),M.syncUI()},setEmiOverlay(A){h.emiOverlay=!!A,A&&(M.openTab("sim"),h.chartMode="rf",E.flyTo({tx:270,ty:24,tz:145,yaw:.16,pitch:-.76,dist:560},500)),M.syncUI()},toggleBurnIn(){h.burnInRunning=!h.burnInRunning,h.burnInRunning&&(h.nemaRpm=Math.max(h.nemaRpm,220),h.power=!0,h.assemblyStep=7),g(),M.syncUI()},runThermalBurnIn({currentA:A=2,ambientC:P=35}={}){h.sim.motorCurrentA=A,h.sim.ambientC=P,h.burnInRunning=!0,h.thermalOverlay=!0,h.nemaRpm=240,h.power=!0,h.assemblyStep=7,h.assemblyPlaying=!1,h.chartMode="thermal",g(),M.openTab("sim"),E.flyTo({tx:555,ty:24,tz:185,yaw:.44,pitch:-.66,dist:410},520),M.syncUI()},setAssemblyStep(A){h.assemblyStep=Ui(A,1,7),h.assemblyPlaying=!1,h.power=h.assemblyStep>=7,h.printPreview=!1,h.revealCarrier=!1,h.gerberView=!1,M.syncUI()},toggleAssemblyPlay(){h.assemblyPlaying=!h.assemblyPlaying,h.assemblyPlaying&&(h.assemblyStep>=7&&(h.assemblyStep=1),h.assemblyTimer=0,h.printPreview=!1,h.revealCarrier=!1,h.gerberView=!1,h.explode=0),M.syncUI()},startAssemblyDemo(){h.assemblyStep=1,h.assemblyPlaying=!0,h.assemblyTimer=0,h.printPreview=!1,h.revealCarrier=!1,h.gerberView=!1,h.explode=0,h.sectionEnabled=!1,S(),M.openTab("mfg"),E.resetCamera(!1),M.syncUI()},setPrintPreview(A){h.printPreview=!!A,h.printPreview&&(h.printProgress=.08,h.revealCarrier=!1,h.gerberView=!1,h.explode=0,M.openTab("mfg"),E.flyTo({tx:si,ty:0,tz:ri,yaw:.36,pitch:-.64,dist:760},520)),M.syncUI()},revealCarrierAndTray(A,P=!1){h.revealCarrier=!!A,h.gerberView=!!A&&!!P,h.revealCarrier&&(h.printPreview=!1,h.explode=0,h.assemblyStep=7,h.assemblyPlaying=!1,E.flyTo({tx:si,ty:26,tz:ri,yaw:.32,pitch:-.56,dist:810},540)),M.syncUI()},resetAll(){h.mode="orbit",h.sixDofSub="rotate",h.explode=0,h.sectionEnabled=!1,h.sectionAxis="X",h.sectionFrac=.55,h.avatar={enabled:!1,powerTree:!0,signalBus:!0,jointAxes:!0},h.power=!0,h.servoAngle=90,h.ky040Angle=0,h.ky040Touched=!1,h.joyX=0,h.joyY=0,h.potPct=52,h.nemaRpm=160,h.ws2812Rainbow=!1,h.selectedPart=null,h.plugLifts={},h.cad={...mo},h.sim={...Ul},h.thermalOverlay=!1,h.emiOverlay=!1,h.burnInRunning=!1,h.burnElapsedSec=0,h.assemblyStep=7,h.assemblyPlaying=!1,h.printPreview=!1,h.gerberView=!1,h.revealCarrier=!1,a.setFinHeight(h.cad.heatsink_fin_h_mm),s.setCopperOz(h.cad.pcb_cu_oz),r.rebuild(h.cad.tray_wall_mm,h.cad.slot_clearance_mm,h.cad.cable_hole_d_mm),Un.position.set(si,0,ri),Un.quaternion.identity(),b(),S(),y.sync(null,null),g(),E.resetCamera(!1),M.syncUI()},openTab(A){M.openTab(A)},showToast(A,P){M.showToast(A,P)},execNL(A){return _.execNaturalLanguage(A)},findPartByText(A){for(let P of o.parts){let k=is(P.id,P.name);if(A.includes(P.id.toLowerCase())||A.includes(k.zh.toLowerCase()))return P}return null},getLiveState:x};function x(){return{slug:"peregrine-2130743148",mode:h.mode,explode:Number(h.explode.toFixed(3)),section:{enabled:h.sectionEnabled,axis:h.sectionAxis,frac:Number(h.sectionFrac.toFixed(3))},avatar:{...h.avatar},pose6DoF:{dx:Number(h.pose6DoF.dx.toFixed(1)),dy:Number(h.pose6DoF.dy.toFixed(1)),dz:Number(h.pose6DoF.dz.toFixed(1)),rx:Number(h.pose6DoF.rx.toFixed(1)),ry:Number(h.pose6DoF.ry.toFixed(1)),rz:Number(h.pose6DoF.rz.toFixed(1))},controls:{servoAngle:Number(h.servoAngle.toFixed(1)),ky040Angle:Number(h.ky040Angle.toFixed(1)),joyX:Number(h.joyX.toFixed(1)),joyY:Number(h.joyY.toFixed(1)),nemaRpm:Number(h.nemaRpm.toFixed(1)),potPct:Number(h.potPct.toFixed(1)),selectedPartId:h.selectedPart?.id||null,plugLiftMm:Number((h.selectedPart&&h.plugLifts[h.selectedPart.id]||0).toFixed(1)),ws2812Rainbow:h.ws2812Rainbow},cad:{...h.cad},sim:{motorCurrentA:Number(h.sim.motorCurrentA.toFixed(2)),ambientC:Number(h.sim.ambientC.toFixed(1)),pwmKhz:Number(h.sim.pwmKhz.toFixed(1)),burnInRunning:h.burnInRunning,thermalOverlay:h.thermalOverlay,emiOverlay:h.emiOverlay,l298nTjC:Number(h.phys.l298nTjC.toFixed(2)),irDropMv:Number(h.phys.irDropMv.toFixed(1)),irDropPct:Number(h.phys.irDropPct.toFixed(2)),rfS11Db:Number(h.phys.rfS11Db.toFixed(2)),z0Ohm:Number(h.phys.z0Ohm.toFixed(2)),thermalMarginC:Number(h.phys.thermalMarginC.toFixed(2)),totalMassG:Number(h.phys.totalMassG.toFixed(1)),bvhClashes:h.bvhClashes},mfg:{assemblyStep:h.assemblyStep,assemblyPlaying:h.assemblyPlaying,printPreview:h.printPreview,gerberView:h.gerberView,revealCarrier:h.revealCarrier}}}let M=If(o,h,v),_=Pf({state:h,...v}),E=Cf(Df,b3,xo,Un,o,h,{onSelectPart(A,P){h.selectedPart=A,y.sync(h.selectedPart,h.hoverPart),P&&A&&(A.id==="uno"&&(h.unoBlinkUntil=performance.now()+900),A.id==="ttp223"&&(h.touchUntil=performance.now()+900)),M.syncUI()},onHoverPart(A){y.sync(h.selectedPart,A)},onPose6DofChange(){b(),M.syncUI()},onDragServo(A){v.setServoAndRing(A,h.ws2812Rainbow)},onDragKy040(A){v.setKy040Angle(A)},onDragJoystick(A,P){v.setJoystick(A,P)},onDragPot(A){h.potPct=A,M.syncUI()},onDragPlugLift(A,P){v.setPartPlugLift(A,P)}});window.CANTUS_ENG={execNaturalLanguage:A=>_.execNaturalLanguage(A),applyControlSignal:A=>_.applyControlSignal(A),getLiveState:x,setMode:A=>v.setMode(A),setCleanShot:A=>{document.body.classList.toggle("clean-shot",!!A),A&&(h.selectedPart=null,h.hoverPart=null,y.sync(null,null))}},fetch("./data/sim_bundle.json",{cache:"no-cache"}).then(A=>A.ok?A.json():null).then(A=>{A&&(df(A),g(),M.markSimBundleLoaded("sim_bundle.json"),M.syncUI())}).catch(()=>{}),fetch("./data/mfg_bundle.json",{cache:"no-cache"}).then(A=>A.ok?A.json():null).then(A=>{A?M.renderDownloads(A):M.renderDownloads(null)}).catch(()=>M.renderDownloads(null));function I(){let A=Df.getBoundingClientRect(),P=Math.min(window.devicePixelRatio||1,1.75),k=Math.max(2,Math.round(A.width)),U=Math.max(2,Math.round(A.height));mi.setPixelRatio(P),mi.setSize(k,U,!1),xo.aspect=k/U,xo.updateProjectionMatrix()}I(),window.addEventListener("resize",I),M.syncUI();let R=performance.now(),D=0,O=0,G=0,L=-1e3;function z(A){if(requestAnimationFrame(z),A-R<30)return;let P=Math.min(.08,(A-R)/1e3);if(R=A,D+=P,h.explodeVis=Ch(h.explodeVis,h.explode,Math.min(1,P*8.5)),h.revealVis=Ch(h.revealVis,h.revealCarrier?1:0,Math.min(1,P*7.5)),h.gerberVis=Ch(h.gerberVis,h.gerberView?1:0,Math.min(1,P*7.5)),h.assemblyPlaying&&(h.assemblyTimer+=P,h.assemblyTimer>=1.45&&(h.assemblyTimer=0,h.assemblyStep<7?(h.assemblyStep++,h.power=h.assemblyStep>=7,M.syncUI()):(h.assemblyPlaying=!1,h.power=!0,M.syncUI()))),h.printPreview&&(h.printProgress=(h.printProgress+P*.16)%1.02,A-G>120)){G=A;let ie=document.getElementById("legend-print-val");ie&&(ie.textContent=`L ${Math.min(70,Math.round(h.printProgress*70))} / 70`)}h.burnInRunning&&(h.burnElapsedSec=Math.min(180,h.burnElapsedSec+P*18));let k=h.nemaRpm/60*2*Uf;h.power&&(h.nemaAng+=k*P,h.st28Ang+=(h.burnInRunning?1.4:.55)*P,h.ttAng+=(h.burnInRunning?5.2:1.6)*P,h.panAngle=90+Math.sin(D*.9)*22,h.tiltAngle=90+Math.cos(D*.7)*18);let U=h.explodeVis,V=h.revealVis,$=h.printPreview,ce=h.assemblyStep;if(t.table&&(t.table.position.y=-28-54*U-16*V),t.props&&(t.props.position.y=-17-54*U-16*V,t.props.visible=!$),r.group.visible=ce>=1,r.group.position.y=$?-6:-18.8-38*U-14*V,r.updatePrintPreview($,Math.min(1,h.printProgress),D,Un),s.group.visible=ce>=2&&!$,s.group.position.y=-3.8+24*U+16*V,s.updateGerber(h.gerberView,h.gerberVis),t.mat){let ie=$?0:Ui(1-.62*U-.92*V,0,1);t.mat.visible=ce>=2&&ie>.03,t.mat.material.opacity=ie,t.mat.position.y=-12*U-18*V}for(let ie of o.parts){let be=is(ie.id,ie.name),ae=ns[be.sub]||{step:5,explodeY:60},Le=!$&&ce>=ae.step;if(ie.root.visible=Le,!Le)continue;let Ke=h.plugLifts[ie.id]||0,Re=(ae.explodeY+22)*U+92*V+Ke;ie.root.position.set(ie.u,Re,ie.v),ie.root.rotation.set(0,0,0)}let Te=!$&&ce>=6;if(l.wires.mesh.visible=Te,l.plugs.mesh.visible=Te,Te){let ie=128*U+114*V;l.wires.mesh.position.y=ie,l.plugs.mesh.position.y=ie,l.wires.uGrow.value=1,l.wires.uRetract.value=0,l.plugs.uLift.value=0}o.by.servoA?.movers.horn&&(o.by.servoA.movers.horn.rotation.y=(h.servoAngle-90)*ss),o.by.servoPan?.movers.horn&&(o.by.servoPan.movers.horn.rotation.y=(h.panAngle-90)*ss),o.by.servoTilt?.movers.horn&&(o.by.servoTilt.movers.horn.rotation.y=(h.tiltAngle-90)*ss),o.by.ky040?.movers.knob&&(o.by.ky040.movers.knob.rotation.y=h.ky040Angle*ss),o.by.pot?.movers.knob&&(o.by.pot.movers.knob.rotation.y=-((h.potPct-50)*2.4)*ss),o.by.nema17?.movers.shaft&&(o.by.nema17.movers.shaft.rotation.y=-h.nemaAng),o.by.stepper28?.movers.shaft&&(o.by.stepper28.movers.shaft.rotation.y=-h.st28Ang),o.by.ttmotor?.movers.wheel&&(o.by.ttmotor.movers.wheel.rotation.z=h.ttAng),o.by.joystick?.movers.stick&&(o.by.joystick.movers.stick.rotation.x=h.joyY/100*.36,o.by.joystick.movers.stick.rotation.z=-(h.joyX/100)*.36);let Z={power:h.power&&!$,servoAngle:h.servoAngle,ky040Angle:h.ky040Angle,ky040Touched:h.ky040Touched,joyX:h.joyX,joyY:h.joyY,nemaRpm:h.nemaRpm,l298nTjC:h.phys.l298nTjC,irDropMv:h.phys.irDropMv,motorCurrentA:h.sim.motorCurrentA,burnInRunning:h.burnInRunning,ws2812Rainbow:h.ws2812Rainbow,unoBlinkUntil:h.unoBlinkUntil,touchUntil:h.touchUntil};A-L>=160&&(L=A,c.updateScreens(Z,D)),c.updateLEDs(Z,D),f.update(h.avatar,h,D),u.update(h.thermalOverlay&&!$,h.phys.l298nTjC,h.cad.heatsink_fin_h_mm,D),d.update(h.emiOverlay&&!$,h.phys.rfS11Db,D);let he=h.selectedPart&&h.plugLifts[h.selectedPart.id]||0;p.update(h.selectedPart,he),E.applyCamera(),O++%24===0&&(mi.shadowMap.needsUpdate=!0),mi.render(rs,xo),E.renderCallout()}c.updateScreens({power:!0,servoAngle:h.servoAngle,ky040Angle:0,ky040Touched:!1,joyX:0,joyY:0,nemaRpm:h.nemaRpm,l298nTjC:h.phys.l298nTjC,irDropMv:h.phys.irDropMv,motorCurrentA:h.sim.motorCurrentA,burnInRunning:!1,ws2812Rainbow:!1,unoBlinkUntil:0,touchUntil:0},0),c.updateLEDs({power:!0,ws2812Rainbow:!1,unoBlinkUntil:0,touchUntil:0},0),mi.shadowMap.needsUpdate=!0,E.applyCamera(),mi.render(rs,xo),requestAnimationFrame(z),window.CANTUS_ENG_READY={ms:Math.round(performance.now()-i),parts:o.parts.length,wires:l.count,plugs:l.plugCount}}var Nf=()=>setTimeout(()=>S3().catch(i=>{window.CANTUS_ENG_ERR=String(i?.stack||i),console.error(i)}),20);document.readyState==="complete"?Nf():window.addEventListener("load",Nf,{once:!0});})();
