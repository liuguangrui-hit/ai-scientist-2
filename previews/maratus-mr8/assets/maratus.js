var $p=0,Qu=1,jp=2;var Ha=1,Qp=2,Eo=3,Wi=0,Tn=1,on=2,vr=0,To=1,ka=2,ed=3,td=4,em=5;var Mr=100,tm=101,nm=102,im=103,sm=104,rm=200,om=201,am=202,cm=203,nd=204,id=205,lm=206,hm=207,um=208,dm=209,fm=210,pm=211,mm=212,gm=213,_m=214,il=0,sl=1,rl=2,no=3,ol=4,al=5,cl=6,ll=7,Nl=0,xm=1,ym=2,Xi=0,sd=1,rd=2,od=3,ad=4,cd=5,ld=6,Ga=7,Ou="attached",vm="detached",hd=300,Sr=301,wo=302,Dl=303,Ul=304,Ps=1e3,ui=1001,io=1002,rn=1003,Fl=1004;var br=1005;var fn=1006,Ao=1007;var gi=1008;var ti=1009,ud=1010,dd=1011,Ro=1012,Ol=1013,Ci=1014,ci=1015,Ii=1016,Bl=1017,zl=1018,Er=1020,fd=35902,pd=35899,md=1021,gd=1022,_i=1023,cs=1026,gs=1027,Hl=1028,kl=1029,Hs=1030,Gl=1031;var Vl=1033,Va=33776,Wa=33777,Xa=33778,qa=33779,Wl=35840,Xl=35841,ql=35842,Yl=35843,Kl=36196,Zl=37492,Jl=37496,$l=37488,jl=37489,Ya=37490,Ql=37491,eh=37808,th=37809,nh=37810,ih=37811,sh=37812,rh=37813,oh=37814,ah=37815,ch=37816,lh=37817,hh=37818,uh=37819,dh=37820,fh=37821,ph=36492,mh=36494,gh=36495,_h=36283,xh=36284,Ka=36285,yh=36286;var lr=2300,hr=2301,tl=2302,Bu=2303,zu=2400,Hu=2401,ku=2402,Mm=2500;var _d=0,Za=1,Co=2,Sm=3200;var Ja=0,bm=1,_s="",en="srgb",Vn="srgb-linear",aa="linear",zt="srgb";var nl=7680;var Em=519,Tm=512,wm=513,Am=514,xd=515,Rm=516,Cm=517,yd=518,vd=519,Md=35044;var Sd="300 es",di=2e3,so=2001;function yg(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function vg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ro(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Im(){let i=ro("canvas");return i.style.display="block",i}var tp={},oo=null;function ca(...i){let e="THREE."+i.shift();oo?oo("log",e,...i):console.log(e,...i)}function Pm(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function tt(...i){i=Pm(i);let e="THREE."+i.shift();if(oo)oo("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function dt(...i){i=Pm(i);let e="THREE."+i.shift();if(oo)oo("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function cr(...i){let e=i.join(" ");e in tp||(tp[e]=!0,tt(...i))}function Lm(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Nm={[il]:il,[rl]:cl,[ol]:ol,[no]:al,[sl]:sl,[cl]:rl,[ll]:ll,[al]:no},zi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],np=1234567,ia=Math.PI/180,ur=180/Math.PI;function Pi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Cn[i&255]+Cn[i>>8&255]+Cn[i>>16&255]+Cn[i>>24&255]+"-"+Cn[e&255]+Cn[e>>8&255]+"-"+Cn[e>>16&15|64]+Cn[e>>24&255]+"-"+Cn[t&63|128]+Cn[t>>8&255]+"-"+Cn[t>>16&255]+Cn[t>>24&255]+Cn[n&255]+Cn[n>>8&255]+Cn[n>>16&255]+Cn[n>>24&255]).toLowerCase()}function Tt(i,e,t){return Math.max(e,Math.min(t,i))}function bd(i,e){return(i%e+e)%e}function Mg(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Sg(i,e,t){return i!==e?(t-i)/(e-i):0}function sa(i,e,t){return(1-t)*i+t*e}function bg(i,e,t,n){return sa(i,e,1-Math.exp(-t*n))}function Eg(i,e=1){return e-Math.abs(bd(i,e*2)-e)}function Tg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function wg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Ag(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Rg(i,e){return i+Math.random()*(e-i)}function Cg(i){return i*(.5-Math.random())}function Ig(i){i!==void 0&&(np=i);let e=np+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Pg(i){return i*ia}function Lg(i){return i*ur}function Ng(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Dg(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Ed(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Ug(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),p=o((n-e)/2);switch(s){case"XYX":i.set(a*h,c*u,c*d,a*l);break;case"YZY":i.set(c*d,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*d,a*h,a*l);break;case"XZX":i.set(a*h,c*p,c*f,a*l);break;case"YXY":i.set(c*f,a*h,c*p,a*l);break;case"ZYZ":i.set(c*p,c*f,a*h,a*l);break;default:tt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function vh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Td(i,e){if(e.constructor===Float32Array)return i;let t=vh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function wd(i,e){if(e.constructor===Float32Array)return i;let t=vh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Io={DEG2RAD:ia,RAD2DEG:ur,generateUUID:Pi,clamp:Tt,euclideanModulo:bd,mapLinear:Mg,inverseLerp:Sg,lerp:sa,damp:bg,pingpong:Eg,smoothstep:Tg,smootherstep:wg,randInt:Ag,randFloat:Rg,randFloatSpread:Cg,seededRandom:Ig,degToRad:Pg,radToDeg:Lg,isPowerOfTwo:Ng,ceilPowerOfTwo:Dg,floorPowerOfTwo:Ed,setQuaternionFromProperEuler:Ug,normalize:wd,denormalize:Td},Ld=class Ld{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Tt(this.x,e.x,t.x),this.y=Tt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Tt(this.x,e,t),this.y=Tt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Ld.prototype.isVector2=!0;var pe=Ld,Ft=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],p=r[o+2],_=r[o+3];if(u!==_||c!==d||l!==f||h!==p){let g=c*d+l*f+h*p+u*_;g<0&&(d=-d,f=-f,p=-p,_=-_,g=-g);let m=1-a;if(g<.9995){let M=Math.acos(g),x=Math.sin(M);m=Math.sin(m*M)/x,a=Math.sin(a*M)/x,c=c*m+d*a,l=l*m+f*a,h=h*m+p*a,u=u*m+_*a}else{c=c*m+d*a,l=l*m+f*a,h=h*m+p*a,u=u*m+_*a;let M=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=M,l*=M,h*=M,u*=M}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],p=r[o+3];return e[t]=a*p+h*u+c*f-l*d,e[t+1]=c*p+h*d+l*u-a*f,e[t+2]=l*p+h*f+a*d-c*u,e[t+3]=h*p-a*u-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),d=c(n/2),f=c(s/2),p=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*f*p,this._y=l*f*u-d*h*p,this._z=l*h*p+d*f*u,this._w=l*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+l*f*p,this._y=l*f*u-d*h*p,this._z=l*h*p-d*f*u,this._w=l*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-l*f*p,this._y=l*f*u+d*h*p,this._z=l*h*p+d*f*u,this._w=l*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-l*f*p,this._y=l*f*u+d*h*p,this._z=l*h*p-d*f*u,this._w=l*h*u+d*f*p;break;case"YZX":this._x=d*h*u+l*f*p,this._y=l*f*u+d*h*p,this._z=l*h*p-d*f*u,this._w=l*h*u-d*f*p;break;case"XZY":this._x=d*h*u-l*f*p,this._y=l*f*u-d*h*p,this._z=l*h*p+d*f*u,this._w=l*h*u+d*f*p;break;default:tt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Tt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-t;if(a<.9995){let l=Math.acos(a),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Nd=class Nd{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ip.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ip.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Tt(this.x,e.x,t.x),this.y=Tt(this.y,e.y,t.y),this.z=Tt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Tt(this.x,e,t),this.y=Tt(this.y,e,t),this.z=Tt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return lu.copy(this).projectOnVector(e),this.sub(lu)}reflect(e){return this.sub(lu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Nd.prototype.isVector3=!0;var A=Nd,lu=new A,ip=new Ft,Dd=class Dd{constructor(e,t,n,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],_=s[0],g=s[3],m=s[6],M=s[1],x=s[4],v=s[7],w=s[2],b=s[5],y=s[8];return r[0]=o*_+a*M+c*w,r[3]=o*g+a*x+c*b,r[6]=o*m+a*v+c*y,r[1]=l*_+h*M+u*w,r[4]=l*g+h*x+u*b,r[7]=l*m+h*v+u*y,r[2]=d*_+f*M+p*w,r[5]=d*g+f*x+p*b,r[8]=d*m+f*v+p*y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,d=a*c-h*r,f=l*r-o*c,p=t*u+n*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return e[0]=u*_,e[1]=(s*l-h*n)*_,e[2]=(a*n-s*o)*_,e[3]=d*_,e[4]=(h*t-s*c)*_,e[5]=(s*r-a*t)*_,e[6]=f*_,e[7]=(n*c-l*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return cr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(hu.makeScale(e,t)),this}rotate(e){return cr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(hu.makeRotation(-e)),this}translate(e,t){return cr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(hu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Dd.prototype.isMatrix3=!0;var yt=Dd,hu=new yt,sp=new yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),rp=new yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Fg(){let i={enabled:!0,workingColorSpace:Vn,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===zt&&(s.r=as(s.r),s.g=as(s.g),s.b=as(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===zt&&(s.r=to(s.r),s.g=to(s.g),s.b=to(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===_s?aa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Vn]:{primaries:e,whitePoint:n,transfer:aa,toXYZ:sp,fromXYZ:rp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:en},outputColorSpaceConfig:{drawingBufferColorSpace:en}},[en]:{primaries:e,whitePoint:n,transfer:zt,toXYZ:sp,fromXYZ:rp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:en}}}),i}var Ct=Fg();function as(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function to(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Or,hl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Or===void 0&&(Or=ro("canvas")),Or.width=e.width,Or.height=e.height;let s=Or.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Or}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ro("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=as(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(as(t[n]/255)*255):t[n]=as(t[n]);return{data:t,width:e.width,height:e.height}}else return tt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Og=0,ao=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Og++}),this.uuid=Pi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(uu(s[o].image)):r.push(uu(s[o]))}else r=uu(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function uu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?hl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(tt("Texture: Unable to serialize Texture."),{})}var Bg=0,du=new A,pn=class i extends zi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ui,s=ui,r=fn,o=gi,a=_i,c=ti,l=i.DEFAULT_ANISOTROPY,h=_s){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Bg++}),this.uuid=Pi(),this.name="",this.source=new ao(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new pe(0,0),this.repeat=new pe(1,1),this.center=new pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new yt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(du).x}get height(){return this.source.getSize(du).y}get depth(){return this.source.getSize(du).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){tt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){tt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==hd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ps:e.x=e.x-Math.floor(e.x);break;case ui:e.x=e.x<0?0:1;break;case io:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ps:e.y=e.y-Math.floor(e.y);break;case ui:e.y=e.y<0?0:1;break;case io:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};pn.DEFAULT_IMAGE=null;pn.DEFAULT_MAPPING=hd;pn.DEFAULT_ANISOTROPY=1;var Ud=class Ud{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],p=c[9],_=c[2],g=c[6],m=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(p+g)<.1&&Math.abs(l+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(l+1)/2,v=(f+1)/2,w=(m+1)/2,b=(h+d)/4,y=(u+_)/4,S=(p+g)/4;return x>v&&x>w?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=b/n,r=y/n):v>w?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=b/s,r=S/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=y/r,s=S/r),this.set(n,s,r,t),this}let M=Math.sqrt((g-p)*(g-p)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(g-p)/M,this.y=(u-_)/M,this.z=(d-h)/M,this.w=Math.acos((l+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Tt(this.x,e.x,t.x),this.y=Tt(this.y,e.y,t.y),this.z=Tt(this.z,e.z,t.z),this.w=Tt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Tt(this.x,e,t),this.y=Tt(this.y,e,t),this.z=Tt(this.z,e,t),this.w=Tt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Ud.prototype.isVector4=!0;var kt=Ud,ul=class extends zi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:fn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new kt(0,0,e,t),this.scissorTest=!1,this.viewport=new kt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new pn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:fn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ao(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},oi=class extends ul{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},la=class extends pn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=rn,this.minFilter=rn,this.wrapR=ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var dl=class extends pn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=rn,this.minFilter=rn,this.wrapR=ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ll=class Ll{constructor(e,t,n,s,r,o,a,c,l,h,u,d,f,p,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,h,u,d,f,p,_,g)}set(e,t,n,s,r,o,a,c,l,h,u,d,f,p,_,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=p,m[11]=_,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ll().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Br.setFromMatrixColumn(e,0).length(),r=1/Br.setFromMatrixColumn(e,1).length(),o=1/Br.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,f=o*u,p=a*h,_=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=f+p*l,t[5]=d-_*l,t[9]=-a*c,t[2]=_-d*l,t[6]=p+f*l,t[10]=o*c}else if(e.order==="YXZ"){let d=c*h,f=c*u,p=l*h,_=l*u;t[0]=d+_*a,t[4]=p*a-f,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-p,t[6]=_+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*h,f=c*u,p=l*h,_=l*u;t[0]=d-_*a,t[4]=-o*u,t[8]=p+f*a,t[1]=f+p*a,t[5]=o*h,t[9]=_-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*h,f=o*u,p=a*h,_=a*u;t[0]=c*h,t[4]=p*l-f,t[8]=d*l+_,t[1]=c*u,t[5]=_*l+d,t[9]=f*l-p,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,f=o*l,p=a*c,_=a*l;t[0]=c*h,t[4]=_-d*u,t[8]=p*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=f*u+p,t[10]=d-_*u}else if(e.order==="XZY"){let d=o*c,f=o*l,p=a*c,_=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+_,t[5]=o*h,t[9]=f*u-p,t[2]=p*u-f,t[6]=a*h,t[10]=_*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(zg,e,Hg)}lookAt(e,t,n){let s=this.elements;return si.subVectors(e,t),si.lengthSq()===0&&(si.z=1),si.normalize(),Ts.crossVectors(n,si),Ts.lengthSq()===0&&(Math.abs(n.z)===1?si.x+=1e-4:si.z+=1e-4,si.normalize(),Ts.crossVectors(n,si)),Ts.normalize(),Tc.crossVectors(si,Ts),s[0]=Ts.x,s[4]=Tc.x,s[8]=si.x,s[1]=Ts.y,s[5]=Tc.y,s[9]=si.y,s[2]=Ts.z,s[6]=Tc.z,s[10]=si.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],_=n[6],g=n[10],m=n[14],M=n[3],x=n[7],v=n[11],w=n[15],b=s[0],y=s[4],S=s[8],P=s[12],R=s[1],N=s[5],G=s[9],Y=s[13],U=s[2],B=s[6],X=s[10],I=s[14],q=s[3],z=s[7],V=s[11],D=s[15];return r[0]=o*b+a*R+c*U+l*q,r[4]=o*y+a*N+c*B+l*z,r[8]=o*S+a*G+c*X+l*V,r[12]=o*P+a*Y+c*I+l*D,r[1]=h*b+u*R+d*U+f*q,r[5]=h*y+u*N+d*B+f*z,r[9]=h*S+u*G+d*X+f*V,r[13]=h*P+u*Y+d*I+f*D,r[2]=p*b+_*R+g*U+m*q,r[6]=p*y+_*N+g*B+m*z,r[10]=p*S+_*G+g*X+m*V,r[14]=p*P+_*Y+g*I+m*D,r[3]=M*b+x*R+v*U+w*q,r[7]=M*y+x*N+v*B+w*z,r[11]=M*S+x*G+v*X+w*V,r[15]=M*P+x*Y+v*I+w*D,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],f=e[14],p=e[3],_=e[7],g=e[11],m=e[15],M=c*f-l*d,x=a*f-l*u,v=a*d-c*u,w=o*f-l*h,b=o*d-c*h,y=o*u-a*h;return t*(_*M-g*x+m*v)-n*(p*M-g*w+m*b)+s*(p*x-_*w+m*y)-r*(p*v-_*b+g*y)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],c=e[2],l=e[6],h=e[10];return t*(o*h-a*l)-n*(r*h-a*c)+s*(r*l-o*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],f=e[11],p=e[12],_=e[13],g=e[14],m=e[15],M=t*a-n*o,x=t*c-s*o,v=t*l-r*o,w=n*c-s*a,b=n*l-r*a,y=s*l-r*c,S=h*_-u*p,P=h*g-d*p,R=h*m-f*p,N=u*g-d*_,G=u*m-f*_,Y=d*m-f*g,U=M*Y-x*G+v*N+w*R-b*P+y*S;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/U;return e[0]=(a*Y-c*G+l*N)*B,e[1]=(s*G-n*Y-r*N)*B,e[2]=(_*y-g*b+m*w)*B,e[3]=(d*b-u*y-f*w)*B,e[4]=(c*R-o*Y-l*P)*B,e[5]=(t*Y-s*R+r*P)*B,e[6]=(g*v-p*y-m*x)*B,e[7]=(h*y-d*v+f*x)*B,e[8]=(o*G-a*R+l*S)*B,e[9]=(n*R-t*G-r*S)*B,e[10]=(p*b-_*v+m*M)*B,e[11]=(u*v-h*b-f*M)*B,e[12]=(a*P-o*N-c*S)*B,e[13]=(t*N-n*P+s*S)*B,e[14]=(_*x-p*w-g*M)*B,e[15]=(h*w-u*x+d*M)*B,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,d=r*l,f=r*h,p=r*u,_=o*h,g=o*u,m=a*u,M=c*l,x=c*h,v=c*u,w=n.x,b=n.y,y=n.z;return s[0]=(1-(_+m))*w,s[1]=(f+v)*w,s[2]=(p-x)*w,s[3]=0,s[4]=(f-v)*b,s[5]=(1-(d+m))*b,s[6]=(g+M)*b,s[7]=0,s[8]=(p+x)*y,s[9]=(g-M)*y,s[10]=(1-(d+_))*y,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Br.set(s[0],s[1],s[2]).length(),a=Br.set(s[4],s[5],s[6]).length(),c=Br.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Ei.copy(this);let l=1/o,h=1/a,u=1/c;return Ei.elements[0]*=l,Ei.elements[1]*=l,Ei.elements[2]*=l,Ei.elements[4]*=h,Ei.elements[5]*=h,Ei.elements[6]*=h,Ei.elements[8]*=u,Ei.elements[9]*=u,Ei.elements[10]*=u,t.setFromRotationMatrix(Ei),n.x=o,n.y=a,n.z=c,this}makePerspective(e,t,n,s,r,o,a=di,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),p,_;if(c)p=r/(o-r),_=o*r/(o-r);else if(a===di)p=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===so)p=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=di,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),p,_;if(c)p=1/(o-r),_=o/(o-r);else if(a===di)p=-2/(o-r),_=-(o+r)/(o-r);else if(a===so)p=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=p,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Ll.prototype.isMatrix4=!0;var He=Ll,Br=new A,Ei=new He,zg=new A(0,0,0),Hg=new A(1,1,1),Ts=new A,Tc=new A,si=new A,op=new He,ap=new Ft,fi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Tt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Tt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Tt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Tt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Tt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Tt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:tt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return op.makeRotationFromQuaternion(e),this.setFromRotationMatrix(op,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ap.setFromEuler(this),this.setFromQuaternion(ap,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};fi.DEFAULT_ORDER="XYZ";var co=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},kg=0,cp=new A,zr=new Ft,Qi=new He,wc=new A,Wo=new A,Gg=new A,Vg=new Ft,lp=new A(1,0,0),hp=new A(0,1,0),up=new A(0,0,1),dp={type:"added"},Wg={type:"removed"},Hr={type:"childadded",child:null},fu={type:"childremoved",child:null},Yt=class i extends zi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:kg++}),this.uuid=Pi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new A,t=new fi,n=new Ft,s=new A(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new He},normalMatrix:{value:new yt}}),this.matrix=new He,this.matrixWorld=new He,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new co,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return zr.setFromAxisAngle(e,t),this.quaternion.multiply(zr),this}rotateOnWorldAxis(e,t){return zr.setFromAxisAngle(e,t),this.quaternion.premultiply(zr),this}rotateX(e){return this.rotateOnAxis(lp,e)}rotateY(e){return this.rotateOnAxis(hp,e)}rotateZ(e){return this.rotateOnAxis(up,e)}translateOnAxis(e,t){return cp.copy(e).applyQuaternion(this.quaternion),this.position.add(cp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(lp,e)}translateY(e){return this.translateOnAxis(hp,e)}translateZ(e){return this.translateOnAxis(up,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Qi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?wc.copy(e):wc.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Wo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qi.lookAt(Wo,wc,this.up):Qi.lookAt(wc,Wo,this.up),this.quaternion.setFromRotationMatrix(Qi),s&&(Qi.extractRotation(s.matrixWorld),zr.setFromRotationMatrix(Qi),this.quaternion.premultiply(zr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(dt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(dp),Hr.child=e,this.dispatchEvent(Hr),Hr.child=null):dt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Wg),fu.child=e,this.dispatchEvent(fu),fu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Qi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Qi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Qi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(dp),Hr.child=e,this.dispatchEvent(Hr),Hr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wo,e,Gg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wo,Vg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Yt.DEFAULT_UP=new A(0,1,0);Yt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Yt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var je=class extends Yt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Xg={type:"move"},lo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new je,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new je,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new je,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let _ of e.hand.values()){let g=t.getJointPose(_,n),m=this._getHandJoint(l,_);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;l.inputState.pinching&&d>f+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Xg)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new je;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Dm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ws={h:0,s:0,l:0},Ac={h:0,s:0,l:0};function pu(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Qe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=en){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ct.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Ct.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ct.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Ct.workingColorSpace){if(e=bd(e,1),t=Tt(t,0,1),n=Tt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=pu(o,r,e+1/3),this.g=pu(o,r,e),this.b=pu(o,r,e-1/3)}return Ct.colorSpaceToWorking(this,s),this}setStyle(e,t=en){function n(r){r!==void 0&&parseFloat(r)<1&&tt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:tt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);tt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=en){let n=Dm[e.toLowerCase()];return n!==void 0?this.setHex(n,t):tt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=as(e.r),this.g=as(e.g),this.b=as(e.b),this}copyLinearToSRGB(e){return this.r=to(e.r),this.g=to(e.g),this.b=to(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=en){return Ct.workingToColorSpace(In.copy(this),e),Math.round(Tt(In.r*255,0,255))*65536+Math.round(Tt(In.g*255,0,255))*256+Math.round(Tt(In.b*255,0,255))}getHexString(e=en){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ct.workingColorSpace){Ct.workingToColorSpace(In.copy(this),t);let n=In.r,s=In.g,r=In.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=Ct.workingColorSpace){return Ct.workingToColorSpace(In.copy(this),t),e.r=In.r,e.g=In.g,e.b=In.b,e}getStyle(e=en){Ct.workingToColorSpace(In.copy(this),e);let t=In.r,n=In.g,s=In.b;return e!==en?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ws),this.setHSL(ws.h+e,ws.s+t,ws.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ws),e.getHSL(Ac);let n=sa(ws.h,Ac.h,t),s=sa(ws.s,Ac.s,t),r=sa(ws.l,Ac.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},In=new Qe;Qe.NAMES=Dm;var Ls=class extends Yt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fi,this.environmentIntensity=1,this.environmentRotation=new fi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ti=new A,es=new A,mu=new A,ts=new A,kr=new A,Gr=new A,fp=new A,gu=new A,_u=new A,xu=new A,yu=new kt,vu=new kt,Mu=new kt,rs=class i{constructor(e=new A,t=new A,n=new A){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Ti.subVectors(e,t),s.cross(Ti);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Ti.subVectors(s,t),es.subVectors(n,t),mu.subVectors(e,t);let o=Ti.dot(Ti),a=Ti.dot(es),c=Ti.dot(mu),l=es.dot(es),h=es.dot(mu),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-a*h)*d,p=(o*h-a*c)*d;return r.set(1-f-p,p,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ts)===null?!1:ts.x>=0&&ts.y>=0&&ts.x+ts.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,ts)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ts.x),c.addScaledVector(o,ts.y),c.addScaledVector(a,ts.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return yu.setScalar(0),vu.setScalar(0),Mu.setScalar(0),yu.fromBufferAttribute(e,t),vu.fromBufferAttribute(e,n),Mu.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(yu,r.x),o.addScaledVector(vu,r.y),o.addScaledVector(Mu,r.z),o}static isFrontFacing(e,t,n,s){return Ti.subVectors(n,t),es.subVectors(e,t),Ti.cross(es).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ti.subVectors(this.c,this.b),es.subVectors(this.a,this.b),Ti.cross(es).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;kr.subVectors(s,n),Gr.subVectors(r,n),gu.subVectors(e,n);let c=kr.dot(gu),l=Gr.dot(gu);if(c<=0&&l<=0)return t.copy(n);_u.subVectors(e,s);let h=kr.dot(_u),u=Gr.dot(_u);if(h>=0&&u<=h)return t.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0&&c-h>0)return o=c/(c-h),t.copy(n).addScaledVector(kr,o);xu.subVectors(e,r);let f=kr.dot(xu),p=Gr.dot(xu);if(p>=0&&f<=p)return t.copy(r);let _=f*l-c*p;if(_<=0&&l>=0&&p<=0)return a=l/(l-p),t.copy(n).addScaledVector(Gr,a);let g=h*p-f*u;if(g<=0&&u-h>=0&&f-p>=0)return fp.subVectors(r,s),a=(u-h)/(u-h+(f-p)),t.copy(s).addScaledVector(fp,a);let m=1/(g+_+d);return o=_*m,a=d*m,t.copy(n).addScaledVector(kr,o).addScaledVector(Gr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},un=class{constructor(e=new A(1/0,1/0,1/0),t=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(wi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(wi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=wi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,wi):wi.fromBufferAttribute(r,o),wi.applyMatrix4(e.matrixWorld),this.expandByPoint(wi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Rc.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Rc.copy(n.boundingBox)),Rc.applyMatrix4(e.matrixWorld),this.union(Rc)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,wi),wi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Xo),Cc.subVectors(this.max,Xo),Vr.subVectors(e.a,Xo),Wr.subVectors(e.b,Xo),Xr.subVectors(e.c,Xo),As.subVectors(Wr,Vr),Rs.subVectors(Xr,Wr),sr.subVectors(Vr,Xr);let t=[0,-As.z,As.y,0,-Rs.z,Rs.y,0,-sr.z,sr.y,As.z,0,-As.x,Rs.z,0,-Rs.x,sr.z,0,-sr.x,-As.y,As.x,0,-Rs.y,Rs.x,0,-sr.y,sr.x,0];return!Su(t,Vr,Wr,Xr,Cc)||(t=[1,0,0,0,1,0,0,0,1],!Su(t,Vr,Wr,Xr,Cc))?!1:(Ic.crossVectors(As,Rs),t=[Ic.x,Ic.y,Ic.z],Su(t,Vr,Wr,Xr,Cc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,wi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(wi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ns[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ns[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ns[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ns[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ns[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ns[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ns[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ns[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ns),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ns=[new A,new A,new A,new A,new A,new A,new A,new A],wi=new A,Rc=new un,Vr=new A,Wr=new A,Xr=new A,As=new A,Rs=new A,sr=new A,Xo=new A,Cc=new A,Ic=new A,rr=new A;function Su(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){rr.fromArray(i,r);let a=s.x*Math.abs(rr.x)+s.y*Math.abs(rr.y)+s.z*Math.abs(rr.z),c=e.dot(rr),l=t.dot(rr),h=n.dot(rr);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var hn=new A,Pc=new pe,qg=0,Qt=class extends zi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:qg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Md,this.updateRanges=[],this.gpuType=ci,this.version=0,this._normalizationScale=e!==void 0?vh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Pc.fromBufferAttribute(this,t),Pc.applyMatrix3(e),this.setXY(t,Pc.x,Pc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.applyMatrix3(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.applyMatrix4(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.applyNormalMatrix(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.transformDirection(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Td(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):wd(e,this.array)}};var ha=class extends Qt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ua=class extends Qt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ft=class extends Qt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Yg=new un,qo=new A,bu=new A,jn=class{constructor(e=new A,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Yg.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;qo.subVectors(e,this.center);let t=qo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(qo,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(bu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(qo.copy(e.center).add(bu)),this.expandByPoint(qo.copy(e.center).sub(bu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Kg=0,hi=new He,Eu=new Yt,qr=new A,ri=new un,Yo=new un,Sn=new A,Dt=class i extends zi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Kg++}),this.uuid=Pi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(yg(e)?ua:ha)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new yt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return hi.makeRotationFromQuaternion(e),this.applyMatrix4(hi),this}rotateX(e){return hi.makeRotationX(e),this.applyMatrix4(hi),this}rotateY(e){return hi.makeRotationY(e),this.applyMatrix4(hi),this}rotateZ(e){return hi.makeRotationZ(e),this.applyMatrix4(hi),this}translate(e,t,n){return hi.makeTranslation(e,t,n),this.applyMatrix4(hi),this}scale(e,t,n){return hi.makeScale(e,t,n),this.applyMatrix4(hi),this}lookAt(e){return Eu.lookAt(e),Eu.updateMatrix(),this.applyMatrix4(Eu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qr).negate(),this.translate(qr.x,qr.y,qr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ft(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&tt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new un);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){dt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];ri.setFromBufferAttribute(r),this.morphTargetsRelative?(Sn.addVectors(this.boundingBox.min,ri.min),this.boundingBox.expandByPoint(Sn),Sn.addVectors(this.boundingBox.max,ri.max),this.boundingBox.expandByPoint(Sn)):(this.boundingBox.expandByPoint(ri.min),this.boundingBox.expandByPoint(ri.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&dt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new jn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){dt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new A,1/0);return}if(e){let n=this.boundingSphere.center;if(ri.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Yo.setFromBufferAttribute(a),this.morphTargetsRelative?(Sn.addVectors(ri.min,Yo.min),ri.expandByPoint(Sn),Sn.addVectors(ri.max,Yo.max),ri.expandByPoint(Sn)):(ri.expandByPoint(Yo.min),ri.expandByPoint(Yo.max))}ri.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Sn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Sn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Sn.fromBufferAttribute(a,l),c&&(qr.fromBufferAttribute(e,l),Sn.add(qr)),s=Math.max(s,n.distanceToSquared(Sn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&dt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){dt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Qt(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(n.count);for(let P=0;P<n.count;P++)a[P]=new A,c[P]=new A;let h=new A,u=new A,d=new A,f=new pe,p=new pe,_=new pe,g=new A,m=new A;function M(P,R,N){l[P]=l[R]=l[N]=1,h.fromBufferAttribute(n,P),u.fromBufferAttribute(n,R),d.fromBufferAttribute(n,N),f.fromBufferAttribute(r,P),p.fromBufferAttribute(r,R),_.fromBufferAttribute(r,N),u.sub(h),d.sub(h),p.sub(f),_.sub(f);let G=1/(p.x*_.y-_.x*p.y);isFinite(G)&&(g.copy(u).multiplyScalar(_.y).addScaledVector(d,-p.y).multiplyScalar(G),m.copy(d).multiplyScalar(p.x).addScaledVector(u,-_.x).multiplyScalar(G),a[P].add(g),a[R].add(g),a[N].add(g),c[P].add(m),c[R].add(m),c[N].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let P=0,R=x.length;P<R;++P){let N=x[P],G=N.start,Y=N.count;for(let U=G,B=G+Y;U<B;U+=3)M(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let v=new A,w=new A,b=new A,y=new A;function S(P){b.fromBufferAttribute(s,P),y.copy(b);let R=a[P];v.copy(R),v.sub(b.multiplyScalar(b.dot(R))).normalize(),w.crossVectors(y,R);let G=w.dot(c[P])<0?-1:1;o.setXYZW(P,v.x,v.y,v.z,G)}for(let P=0,R=n.count;P<R;++P)l[P]&&S(P);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Qt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new A,r=new A,o=new A,a=new A,c=new A,l=new A,h=new A,u=new A;if(e)for(let d=0,f=e.count;d<f;d+=3){let p=e.getX(d+0),_=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Sn.fromBufferAttribute(e,t),Sn.normalize(),e.setXYZ(t,Sn.x,Sn.y,Sn.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),f=0,p=0;for(let _=0,g=c.length;_<g;_++){a.isInterleavedBufferAttribute?f=c[_]*a.data.stride+a.offset:f=c[_]*h;for(let m=0;m<h;m++)d[p++]=l[f++]}return new Qt(d,h,u)}if(this.index===null)return tt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=e(d,n);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},dr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Md,this.updateRanges=[],this.version=0,this.uuid=Pi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=pp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=pp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function pp(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Pi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Gn=new A,Ns=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?vh(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Gn.fromBufferAttribute(this,t),Gn.applyMatrix4(e),this.setXYZ(t,Gn.x,Gn.y,Gn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Gn.fromBufferAttribute(this,t),Gn.applyNormalMatrix(e),this.setXYZ(t,Gn.x,Gn.y,Gn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Gn.fromBufferAttribute(this,t),Gn.transformDirection(e),this.setXYZ(t,Gn.x,Gn.y,Gn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){ca("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Qt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){ca("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Td(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):wd(e,this.data.array)}},Tu=new A,Zg=new A,Jg=new yt,Ai=class{constructor(e=new A(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Tu.subVectors(n,t).cross(Zg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Tu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Jg.getNormalMatrix(e),s=this.coplanarPoint(Tu).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},$g=0,Pn=class extends zi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$g++}),this.uuid=Pi(),this.name="",this.type="Material",this.blending=To,this.side=Wi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=nd,this.blendDst=id,this.blendEquation=Mr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qe(0,0,0),this.blendAlpha=0,this.depthFunc=no,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Em,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=nl,this.stencilZFail=nl,this.stencilZPass=nl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){tt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){tt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Qe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Ai().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new pe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new pe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ho=class extends Pn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Qe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Yr,Ko=new A,Kr=new A,Zr=new A,Jr=new pe,Zo=new pe,Um=new He,Lc=new A,Jo=new A,Nc=new A,mp=new pe,wu=new pe,gp=new pe,da=class extends Yt{constructor(e=new ho){if(super(),this.isSprite=!0,this.type="Sprite",Yr===void 0){Yr=new Dt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new dr(t,5);Yr.setIndex([0,1,2,0,2,3]),Yr.setAttribute("position",new Ns(n,3,0,!1)),Yr.setAttribute("uv",new Ns(n,2,3,!1))}this.geometry=Yr,this.material=e,this.center=new pe(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&dt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Kr.setFromMatrixScale(this.matrixWorld),Um.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Zr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Kr.multiplyScalar(-Zr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Dc(Lc.set(-.5,-.5,0),Zr,o,Kr,s,r),Dc(Jo.set(.5,-.5,0),Zr,o,Kr,s,r),Dc(Nc.set(.5,.5,0),Zr,o,Kr,s,r),mp.set(0,0),wu.set(1,0),gp.set(1,1);let a=e.ray.intersectTriangle(Lc,Jo,Nc,!1,Ko);if(a===null&&(Dc(Jo.set(-.5,.5,0),Zr,o,Kr,s,r),wu.set(0,1),a=e.ray.intersectTriangle(Lc,Nc,Jo,!1,Ko),a===null))return;let c=e.ray.origin.distanceTo(Ko);c<e.near||c>e.far||t.push({distance:c,point:Ko.clone(),uv:rs.getInterpolation(Ko,Lc,Jo,Nc,mp,wu,gp,new pe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function Dc(i,e,t,n,s,r){Jr.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Zo.x=r*Jr.x-s*Jr.y,Zo.y=s*Jr.x+r*Jr.y):Zo.copy(Jr),i.copy(e),i.x+=Zo.x,i.y+=Zo.y,i.applyMatrix4(Um)}var is=new A,Au=new A,Uc=new A,Fc=new A,Ds=class{constructor(e=new A,t=new A(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,is)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=is.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(is.copy(this.origin).addScaledVector(this.direction,t),is.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Au.copy(e).add(t).multiplyScalar(.5),Uc.copy(t).sub(e).normalize(),Fc.copy(this.origin).sub(Au);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Uc),a=Fc.dot(this.direction),c=-Fc.dot(Uc),l=Fc.lengthSq(),h=Math.abs(1-o*o),u,d,f,p;if(h>0)if(u=o*c-a,d=o*a-c,p=r*h,u>=0)if(d>=-p)if(d<=p){let _=1/h;u*=_,d*=_,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-p?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=p?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Au).addScaledVector(Uc,d),f}intersectSphere(e,t){if(e.radius<0)return null;is.subVectors(e.center,this.origin);let n=is.dot(this.direction),s=is.dot(is)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,is)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,h=a.z,u=e.x-o.x,d=e.y-o.y,f=e.z-o.z,p=t.x-o.x,_=t.y-o.y,g=t.z-o.z,m=n.x-o.x,M=n.y-o.y,x=n.z-o.z,v=Math.abs(c),w=Math.abs(l),b=Math.abs(h),y,S,P,R,N,G,Y,U,B,X,I,q;if(v>=w&&v>=b?(P=c,G=u,B=p,q=m,c>=0?(y=l,S=h,R=d,N=f,Y=_,U=g,X=M,I=x):(y=h,S=l,R=f,N=d,Y=g,U=_,X=x,I=M)):w>=b?(P=l,G=d,B=_,q=M,l>=0?(y=h,S=c,R=f,N=u,Y=g,U=p,X=x,I=m):(y=c,S=h,R=u,N=f,Y=p,U=g,X=m,I=x)):(P=h,G=f,B=g,q=x,h>=0?(y=c,S=l,R=u,N=d,Y=p,U=_,X=m,I=M):(y=l,S=c,R=d,N=u,Y=_,U=p,X=M,I=m)),P===0)return null;let z=y/P,V=S/P,D=1/P,Z=R-z*G,ie=N-V*G,O=Y-z*B,ee=U-V*B,fe=X-z*q,Ue=I-V*q,de=fe*ee-Ue*O,Ie=Z*Ue-ie*fe,_t=O*ie-ee*Z;if(s){if(de<0||Ie<0||_t<0)return null}else if((de<0||Ie<0||_t<0)&&(de>0||Ie>0||_t>0))return null;let We=de+Ie+_t;if(We===0)return null;let at=D*(de*G+Ie*B+_t*q);return(We>0?at<0:at>0)?null:this.at(at/We,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Wn=class extends Pn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fi,this.combine=Nl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},_p=new He,or=new Ds,Oc=new jn,xp=new A,Bc=new A,zc=new A,Hc=new A,Ru=new A,kc=new A,yp=new A,Gc=new A,Wt=class extends Yt{constructor(e=new Dt,t=new Wn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){kc.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(Ru.fromBufferAttribute(u,e),o?kc.addScaledVector(Ru,h):kc.addScaledVector(Ru.sub(t),h))}t.add(kc)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Oc.copy(n.boundingSphere),Oc.applyMatrix4(r),or.copy(e.ray).recast(e.near),!(Oc.containsPoint(or.origin)===!1&&(or.intersectSphere(Oc,xp)===null||or.origin.distanceToSquared(xp)>(e.far-e.near)**2))&&(_p.copy(r).invert(),or.copy(e.ray).applyMatrix4(_p),!(n.boundingBox!==null&&or.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,or)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,_=d.length;p<_;p++){let g=d[p],m=o[g.materialIndex],M=Math.max(g.start,f.start),x=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let v=M,w=x;v<w;v+=3){let b=a.getX(v),y=a.getX(v+1),S=a.getX(v+2);s=Vc(this,m,e,n,l,h,u,b,y,S),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let g=p,m=_;g<m;g+=3){let M=a.getX(g),x=a.getX(g+1),v=a.getX(g+2);s=Vc(this,o,e,n,l,h,u,M,x,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,_=d.length;p<_;p++){let g=d[p],m=o[g.materialIndex],M=Math.max(g.start,f.start),x=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let v=M,w=x;v<w;v+=3){let b=v,y=v+1,S=v+2;s=Vc(this,m,e,n,l,h,u,b,y,S),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let g=p,m=_;g<m;g+=3){let M=g,x=g+1,v=g+2;s=Vc(this,o,e,n,l,h,u,M,x,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function jg(i,e,t,n,s,r,o,a){let c;if(e.side===Tn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===Wi,a),c===null)return null;Gc.copy(a),Gc.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Gc);return l<t.near||l>t.far?null:{distance:l,point:Gc.clone(),object:i}}function Vc(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,Bc),i.getVertexPosition(c,zc),i.getVertexPosition(l,Hc);let h=jg(i,e,t,n,Bc,zc,Hc,yp);if(h){let u=new A;rs.getBarycoord(yp,Bc,zc,Hc,u),s&&(h.uv=rs.getInterpolatedAttribute(s,a,c,l,u,new pe)),r&&(h.uv1=rs.getInterpolatedAttribute(r,a,c,l,u,new pe)),o&&(h.normal=rs.getInterpolatedAttribute(o,a,c,l,u,new A),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new A,materialIndex:0};rs.getNormal(Bc,zc,Hc,d.normal),h.face=d,h.barycoord=u}return h}var $o=new kt,vp=new kt,Mp=new kt,Qg=new kt,Sp=new He,Wc=new A,Cu=new jn,bp=new He,Iu=new Ds,fa=class extends Wt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ou,this.bindMatrix=new He,this.bindMatrixInverse=new He,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new un),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Wc),this.boundingBox.expandByPoint(Wc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new jn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Wc),this.boundingSphere.expandByPoint(Wc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Cu.copy(this.boundingSphere),Cu.applyMatrix4(s),e.ray.intersectsSphere(Cu)!==!1&&(bp.copy(s).invert(),Iu.copy(e.ray).applyMatrix4(bp),!(this.boundingBox!==null&&Iu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Iu)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new kt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Ou?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===vm?this.bindMatrixInverse.copy(this.bindMatrix).invert():tt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;vp.fromBufferAttribute(s.attributes.skinIndex,e),Mp.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?($o.copy(t),t.set(0,0,0,0)):($o.set(t.x,t.y,t.z,1),t.set(0,0,0)),$o.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=Mp.getComponent(r);if(o!==0){let a=vp.getComponent(r);Sp.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Qg.copy($o).applyMatrix4(Sp),o)}}return t.isVector4&&(t.w=$o.w),t.applyMatrix4(this.bindMatrixInverse)}},uo=class extends Yt{constructor(){super(),this.isBone=!0,this.type="Bone"}},fo=class extends pn{constructor(e=null,t=1,n=1,s,r,o,a,c,l=rn,h=rn,u,d){super(null,o,a,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ep=new He,e_=new He,pa=class i{constructor(e=[],t=[]){this.uuid=Pi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){tt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new He)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new He;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:e_;Ep.multiplyMatrices(a,t[r]),Ep.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new fo(t,e,e,_i,ci);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(tt("Skeleton: No bone found with UUID:",r),o=new uo),this.bones.push(o),this.boneInverses.push(new He().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},pi=class extends Qt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},$r=new He,Tp=new He,Xc=[],wp=new un,t_=new He,jo=new Wt,Qo=new jn,ls=class extends Wt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new pi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,t_)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new un),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,$r),wp.copy(e.boundingBox).applyMatrix4($r),this.boundingBox.union(wp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new jn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,$r),Qo.copy(e.boundingSphere).applyMatrix4($r),this.boundingSphere.union(Qo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(jo.geometry=this.geometry,jo.material=this.material,jo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Qo.copy(this.boundingSphere),Qo.applyMatrix4(n),e.ray.intersectsSphere(Qo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,$r),Tp.multiplyMatrices(n,$r),jo.matrixWorld=Tp,jo.raycast(e,Xc);for(let o=0,a=Xc.length;o<a;o++){let c=Xc[o];c.instanceId=r,c.object=this,t.push(c)}Xc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new pi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new fo(new Float32Array(s*this.count),s,this.count,Hl,ci));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;return r[c]=a,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ar=new jn,n_=new pe(.5,.5),qc=new A,Us=class{constructor(e=new Ai,t=new Ai,n=new Ai,s=new Ai,r=new Ai,o=new Ai){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=di,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],_=r[9],g=r[10],m=r[11],M=r[12],x=r[13],v=r[14],w=r[15];if(s[0].setComponents(l-o,f-h,m-p,w-M).normalize(),s[1].setComponents(l+o,f+h,m+p,w+M).normalize(),s[2].setComponents(l+a,f+u,m+_,w+x).normalize(),s[3].setComponents(l-a,f-u,m-_,w-x).normalize(),n)s[4].setComponents(c,d,g,v).normalize(),s[5].setComponents(l-c,f-d,m-g,w-v).normalize();else if(s[4].setComponents(l-c,f-d,m-g,w-v).normalize(),t===di)s[5].setComponents(l+c,f+d,m+g,w+v).normalize();else if(t===so)s[5].setComponents(c,d,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ar.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ar.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ar)}intersectsSprite(e){ar.center.set(0,0,0);let t=n_.distanceTo(e.center);return ar.radius=.7071067811865476+t,ar.applyMatrix4(e.matrixWorld),this.intersectsSphere(ar)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(qc.x=s.normal.x>0?e.max.x:e.min.x,qc.y=s.normal.y>0?e.max.y:e.min.y,qc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(qc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ap=new He,fl=class i{constructor(){this.coordinateSystem=di,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Ap.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Us),n[s].setFromProjectionMatrix(Ap,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Us),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var po=class extends Pn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Qe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},pl=new A,ml=new A,Rp=new He,ea=new Ds,Yc=new jn,Pu=new A,Cp=new A,fr=class extends Yt{constructor(e=new Dt,t=new po){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)pl.fromBufferAttribute(t,s-1),ml.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=pl.distanceTo(ml);e.setAttribute("lineDistance",new ft(n,1))}else tt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Yc.copy(n.boundingSphere),Yc.applyMatrix4(s),Yc.radius+=r,e.ray.intersectsSphere(Yc)===!1)return;Rp.copy(s).invert(),ea.copy(e.ray).applyMatrix4(Rp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let _=f,g=p-1;_<g;_+=l){let m=h.getX(_),M=h.getX(_+1),x=Kc(this,e,ea,c,m,M,_);x&&t.push(x)}if(this.isLineLoop){let _=h.getX(p-1),g=h.getX(f),m=Kc(this,e,ea,c,_,g,p-1);m&&t.push(m)}}else{let f=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let _=f,g=p-1;_<g;_+=l){let m=Kc(this,e,ea,c,_,_+1,_);m&&t.push(m)}if(this.isLineLoop){let _=Kc(this,e,ea,c,p-1,f,p-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Kc(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(pl.fromBufferAttribute(a,s),ml.fromBufferAttribute(a,r),t.distanceSqToSegment(pl,ml,Pu,Cp)>n)return;Pu.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Pu);if(!(l<e.near||l>e.far))return{distance:l,point:Cp.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Ip=new A,Pp=new A,ma=class extends fr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Ip.fromBufferAttribute(t,s),Pp.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Ip.distanceTo(Pp);e.setAttribute("lineDistance",new ft(n,1))}else tt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},ga=class extends fr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},mo=class extends Pn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Qe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Lp=new He,Gu=new Ds,Zc=new jn,Jc=new A,_a=class extends Yt{constructor(e=new Dt,t=new mo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Zc.copy(n.boundingSphere),Zc.applyMatrix4(s),Zc.radius+=r,e.ray.intersectsSphere(Zc)===!1)return;Lp.copy(s).invert(),Gu.copy(e.ray).applyMatrix4(Lp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let p=d,_=f;p<_;p++){let g=l.getX(p);Jc.fromBufferAttribute(u,g),Np(Jc,g,c,s,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let p=d,_=f;p<_;p++)Jc.fromBufferAttribute(u,p),Np(Jc,p,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Np(i,e,t,n,s,r,o){let a=Gu.distanceSqToPoint(i);if(a<t){let c=new A;Gu.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var xa=class extends pn{constructor(e=[],t=Sr,n,s,r,o,a,c,l,h){super(e,t,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},pr=class extends pn{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var hs=class extends pn{constructor(e,t,n=Ci,s,r,o,a=rn,c=rn,l,h=cs,u=1){if(h!==cs&&h!==gs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ao(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ya=class extends hs{constructor(e,t=Ci,n=Sr,s,r,o=rn,a=rn,c,l=cs){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,o,a,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},va=class extends pn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},mi=class i extends Dt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,s,o,2),p("x","z","y",1,-1,e,n,-t,s,o,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ft(l,3)),this.setAttribute("normal",new ft(h,3)),this.setAttribute("uv",new ft(u,2));function p(_,g,m,M,x,v,w,b,y,S,P){let R=v/y,N=w/S,G=v/2,Y=w/2,U=b/2,B=y+1,X=S+1,I=0,q=0,z=new A;for(let V=0;V<X;V++){let D=V*N-Y;for(let Z=0;Z<B;Z++){let ie=Z*R-G;z[_]=ie*M,z[g]=D*x,z[m]=U,l.push(z.x,z.y,z.z),z[_]=0,z[g]=0,z[m]=b>0?1:-1,h.push(z.x,z.y,z.z),u.push(Z/y),u.push(1-V/S),I+=1}}for(let V=0;V<S;V++)for(let D=0;D<y;D++){let Z=d+D+B*V,ie=d+D+B*(V+1),O=d+(D+1)+B*(V+1),ee=d+(D+1)+B*V;c.push(Z,ie,ee),c.push(ie,O,ee),q+=6}a.addGroup(f,q,P),f+=q,d+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},go=class i extends Dt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],c=[],l=[],h=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+r,_=s+1,g=new A,m=new A;for(let M=0;M<=p;M++){let x=0,v=0,w=0,b=0;if(M<=n){let P=M/n,R=P*Math.PI/2;v=-h-e*Math.cos(R),w=e*Math.sin(R),b=-e*Math.cos(R),x=P*u}else if(M<=n+r){let P=(M-n)/r;v=-h+P*t,w=e,b=0,x=u+P*d}else{let P=(M-n-r)/n,R=P*Math.PI/2;v=h+e*Math.sin(R),w=e*Math.cos(R),b=e*Math.sin(R),x=u+d+P*u}let y=Math.max(0,Math.min(1,x/f)),S=0;M===0?S=.5/s:M===p&&(S=-.5/s);for(let P=0;P<=s;P++){let R=P/s,N=R*Math.PI*2,G=Math.sin(N),Y=Math.cos(N);m.x=-w*Y,m.y=v,m.z=w*G,a.push(m.x,m.y,m.z),g.set(-w*Y,b,w*G),g.normalize(),c.push(g.x,g.y,g.z),l.push(R+S,y)}if(M>0){let P=(M-1)*_;for(let R=0;R<s;R++){let N=P+R,G=P+R+1,Y=M*_+R,U=M*_+R+1;o.push(N,G,Y),o.push(G,U,Y)}}}this.setIndex(o),this.setAttribute("position",new ft(a,3)),this.setAttribute("normal",new ft(c,3)),this.setAttribute("uv",new ft(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},_o=class i extends Dt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new A,h=new pe;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=n+u/t*s;l.x=e*Math.cos(f),l.y=e*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ft(o,3)),this.setAttribute("normal",new ft(a,3)),this.setAttribute("uv",new ft(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Ot=class i extends Dt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],p=0,_=[],g=n/2,m=0;M(),o===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new ft(u,3)),this.setAttribute("normal",new ft(d,3)),this.setAttribute("uv",new ft(f,2));function M(){let v=new A,w=new A,b=0,y=(t-e)/n;for(let S=0;S<=r;S++){let P=[],R=S/r,N=R*(t-e)+e;for(let G=0;G<=s;G++){let Y=G/s,U=Y*c+a,B=Math.sin(U),X=Math.cos(U);w.x=N*B,w.y=-R*n+g,w.z=N*X,u.push(w.x,w.y,w.z),v.set(B,y,X).normalize(),d.push(v.x,v.y,v.z),f.push(Y,1-R),P.push(p++)}_.push(P)}for(let S=0;S<s;S++)for(let P=0;P<r;P++){let R=_[P][S],N=_[P+1][S],G=_[P+1][S+1],Y=_[P][S+1];(e>0||P!==0)&&(h.push(R,N,Y),b+=3),(t>0||P!==r-1)&&(h.push(N,G,Y),b+=3)}l.addGroup(m,b,0),m+=b}function x(v){let w=p,b=new pe,y=new A,S=0,P=v===!0?e:t,R=v===!0?1:-1;for(let G=1;G<=s;G++)u.push(0,g*R,0),d.push(0,R,0),f.push(.5,.5),p++;let N=p;for(let G=0;G<=s;G++){let U=G/s*c+a,B=Math.cos(U),X=Math.sin(U);y.x=P*X,y.y=g*R,y.z=P*B,u.push(y.x,y.y,y.z),d.push(0,R,0),b.x=B*.5+.5,b.y=X*.5*R+.5,f.push(b.x,b.y),p++}for(let G=0;G<s;G++){let Y=w+G,U=N+G;v===!0?h.push(U,U+1,Y):h.push(U+1,U,Y),S+=3}l.addGroup(m,S,v===!0?1:2),m+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ma=class i extends Ot{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var ai=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){tt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new pe:new A);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new A,s=[],r=[],o=[],a=new A,c=new He;for(let f=0;f<=e;f++){let p=f/e;s[f]=this.getTangentAt(p,new A)}r[0]=new A,o[0]=new A;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(Tt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,p))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(Tt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let p=1;p<=e;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],f*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},xo=class extends ai{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new pe){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},gl=class extends xo{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Ad(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+u)+(c-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Dp=new A,Up=new A,Lu=new Ad,Nu=new Ad,Du=new Ad,Qn=class extends ai{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new A){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Up.subVectors(s[0],s[1]).add(s[0]),l=Up);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Dp.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Dp),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),p<1e-4&&(p=_),g<1e-4&&(g=_),Lu.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,p,_,g),Nu.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,p,_,g),Du.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,p,_,g)}else this.curveType==="catmullrom"&&(Lu.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),Nu.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),Du.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(Lu.calc(c),Nu.calc(c),Du.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new A().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Fp(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*i+t}function i_(i,e){let t=1-i;return t*t*e}function s_(i,e){return 2*(1-i)*i*e}function r_(i,e){return i*i*e}function ra(i,e,t,n){return i_(i,e)+s_(i,t)+r_(i,n)}function o_(i,e){let t=1-i;return t*t*t*e}function a_(i,e){let t=1-i;return 3*t*t*i*e}function c_(i,e){return 3*(1-i)*i*i*e}function l_(i,e){return i*i*i*e}function oa(i,e,t,n,s){return o_(i,e)+a_(i,t)+c_(i,n)+l_(i,s)}var Sa=class extends ai{constructor(e=new pe,t=new pe,n=new pe,s=new pe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new pe){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(oa(e,s.x,r.x,o.x,a.x),oa(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},_l=class extends ai{constructor(e=new A,t=new A,n=new A,s=new A){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new A){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(oa(e,s.x,r.x,o.x,a.x),oa(e,s.y,r.y,o.y,a.y),oa(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ba=class extends ai{constructor(e=new pe,t=new pe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new pe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new pe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xl=class extends ai{constructor(e=new A,t=new A){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new A){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new A){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ea=class extends ai{constructor(e=new pe,t=new pe,n=new pe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new pe){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(ra(e,s.x,r.x,o.x),ra(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ta=class extends ai{constructor(e=new A,t=new A,n=new A){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new A){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(ra(e,s.x,r.x,o.x),ra(e,s.y,r.y,o.y),ra(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wa=class extends ai{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new pe){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Fp(a,c.x,l.x,h.x,u.x),Fp(a,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new pe().fromArray(s))}return this}},yl=Object.freeze({__proto__:null,ArcCurve:gl,CatmullRomCurve3:Qn,CubicBezierCurve:Sa,CubicBezierCurve3:_l,EllipseCurve:xo,LineCurve:ba,LineCurve3:xl,QuadraticBezierCurve:Ea,QuadraticBezierCurve3:Ta,SplineCurve:wa}),vl=class extends ai{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new yl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new yl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Fs=class extends vl{constructor(e){super(),this.type="Path",this.currentPoint=new pe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ba(this.currentPoint.clone(),new pe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Ea(this.currentPoint.clone(),new pe(e,t),new pe(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Sa(this.currentPoint.clone(),new pe(e,t),new pe(n,s),new pe(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new wa(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,s,r,o,a,c),this}absellipse(e,t,n,s,r,o,a,c){let l=new xo(e,t,n,s,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Os=class extends Fs{constructor(e){super(e),this.uuid=Pi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Fs().fromJSON(s))}return this}};function h_(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Fm(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=m_(i,e,r,t)),i.length>80*t){a=i[0],c=i[1];let h=a,u=c;for(let d=t;d<s;d+=t){let f=i[d],p=i[d+1];f<a&&(a=f),p<c&&(c=p),f>h&&(h=f),p>u&&(u=p)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return Aa(r,o,t,a,c,l,0),o}function Fm(i,e,t,n,s){let r;if(s===w_(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=Op(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Op(o/n|0,i[o],i[o+1],r);return r&&yo(r,r.next)&&(Ca(r),r=r.next),r}function mr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(yo(t,t.next)||tn(t.prev,t,t.next)===0)){if(Ca(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Aa(i,e,t,n,s,r,o){if(!i)return;!o&&r&&v_(i,n,s,r);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?d_(i,n,s,r):u_(i)){e.push(c.i,i.i,l.i),Ca(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=f_(mr(i),e),Aa(i,e,t,n,s,r,2)):o===2&&p_(i,e,t,n,s,r):Aa(mr(i),e,t,n,s,r,1);break}}}function u_(i){let e=i.prev,t=i,n=i.next;if(tn(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,h=Math.min(s,r,o),u=Math.min(a,c,l),d=Math.max(s,r,o),f=Math.max(a,c,l),p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&ta(s,a,r,c,o,l,p.x,p.y)&&tn(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function d_(i,e,t,n){let s=i.prev,r=i,o=i.next;if(tn(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,d=o.y,f=Math.min(a,c,l),p=Math.min(h,u,d),_=Math.max(a,c,l),g=Math.max(h,u,d),m=Vu(f,p,e,t,n),M=Vu(_,g,e,t,n),x=i.prevZ,v=i.nextZ;for(;x&&x.z>=m&&v&&v.z<=M;){if(x.x>=f&&x.x<=_&&x.y>=p&&x.y<=g&&x!==s&&x!==o&&ta(a,h,c,u,l,d,x.x,x.y)&&tn(x.prev,x,x.next)>=0||(x=x.prevZ,v.x>=f&&v.x<=_&&v.y>=p&&v.y<=g&&v!==s&&v!==o&&ta(a,h,c,u,l,d,v.x,v.y)&&tn(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;x&&x.z>=m;){if(x.x>=f&&x.x<=_&&x.y>=p&&x.y<=g&&x!==s&&x!==o&&ta(a,h,c,u,l,d,x.x,x.y)&&tn(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;v&&v.z<=M;){if(v.x>=f&&v.x<=_&&v.y>=p&&v.y<=g&&v!==s&&v!==o&&ta(a,h,c,u,l,d,v.x,v.y)&&tn(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function f_(i,e){let t=i;do{let n=t.prev,s=t.next.next;!yo(n,s)&&Bm(n,t,t.next,s)&&Ra(n,s)&&Ra(s,n)&&(e.push(n.i,t.i,s.i),Ca(t),Ca(t.next),t=i=s),t=t.next}while(t!==i);return mr(t)}function p_(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&b_(o,a)){let c=zm(o,a);o=mr(o,o.next),c=mr(c,c.next),Aa(o,e,t,n,s,r,0),Aa(c,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function m_(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,c=r<o-1?e[r+1]*n:i.length,l=Fm(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(S_(l))}s.sort(g_);for(let r=0;r<s.length;r++)t=__(s[r],t);return t}function g_(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function __(i,e){let t=x_(i,e);if(!t)return e;let n=zm(t,i);return mr(n,n.next),mr(t,t.next)}function x_(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(yo(i,t))return t;do{if(yo(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=c&&n!==t.x&&Om(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);Ra(t,i)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&y_(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function y_(i,e){return tn(i.prev,i,e.prev)<0&&tn(e.next,i,i.next)<0}function v_(i,e,t,n){let s=i;do s.z===0&&(s.z=Vu(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,M_(s)}function M_(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function Vu(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function S_(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Om(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function ta(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&Om(i,e,t,n,s,r,o,a)}function b_(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!E_(i,e)&&(Ra(i,e)&&Ra(e,i)&&T_(i,e)&&(tn(i.prev,i,e.prev)||tn(i,e.prev,e))||yo(i,e)&&tn(i.prev,i,i.next)>0&&tn(e.prev,e,e.next)>0)}function tn(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function yo(i,e){return i.x===e.x&&i.y===e.y}function Bm(i,e,t,n){let s=jc(tn(i,e,t)),r=jc(tn(i,e,n)),o=jc(tn(t,n,i)),a=jc(tn(t,n,e));return!!(s!==r&&o!==a||s===0&&$c(i,t,e)||r===0&&$c(i,n,e)||o===0&&$c(t,i,n)||a===0&&$c(t,e,n))}function $c(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function jc(i){return i>0?1:i<0?-1:0}function E_(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Bm(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Ra(i,e){return tn(i.prev,i,i.next)<0?tn(i,e,i.next)>=0&&tn(i,i.prev,e)>=0:tn(i,e,i.prev)<0||tn(i,i.next,e)<0}function T_(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function zm(i,e){let t=Wu(i.i,i.x,i.y),n=Wu(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Op(i,e,t,n){let s=Wu(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ca(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Wu(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function w_(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Xu=class{static triangulate(e,t,n=2){return h_(e,t,n)}},os=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Bp(e),zp(n,e);let o=e.length;t.forEach(Bp);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,zp(n,t[c]);let a=Xu.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Bp(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function zp(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var gr=class i extends Dt{constructor(e=new Os([new pe(.5,.5),new pe(-.5,.5),new pe(-.5,-.5),new pe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new ft(s,3)),this.setAttribute("uv",new ft(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:f-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:A_,x,v=!1,w,b,y,S;if(m){x=m.getSpacedPoints(h),v=!0,d=!1;let he=m.isCatmullRomCurve3?m.closed:!1;w=m.computeFrenetFrames(h,he),b=new A,y=new A,S=new A}d||(g=0,f=0,p=0,_=0);let P=a.extractPoints(l),R=P.shape,N=P.holes;if(!os.isClockWise(R)){R=R.reverse();for(let he=0,Me=N.length;he<Me;he++){let ge=N[he];os.isClockWise(ge)&&(N[he]=ge.reverse())}}function Y(he){let ge=10000000000000001e-36,Oe=he[0];for(let Ce=1;Ce<=he.length;Ce++){let ot=Ce%he.length,Ze=he[ot],lt=Ze.x-Oe.x,At=Ze.y-Oe.y,Ut=lt*lt+At*At,k=Math.max(Math.abs(Ze.x),Math.abs(Ze.y),Math.abs(Oe.x),Math.abs(Oe.y)),sn=ge*k*k;if(Ut<=sn){he.splice(ot,1),Ce--;continue}Oe=Ze}}Y(R),N.forEach(Y);let U=N.length,B=R;for(let he=0;he<U;he++){let Me=N[he];R=R.concat(Me)}function X(he,Me,ge){return Me||dt("ExtrudeGeometry: vec does not exist"),he.clone().addScaledVector(Me,ge)}let I=R.length;function q(he,Me,ge){let Oe,Ce,ot,Ze=he.x-Me.x,lt=he.y-Me.y,At=ge.x-he.x,Ut=ge.y-he.y,k=Ze*Ze+lt*lt,sn=Ze*Ut-lt*At;if(Math.abs(sn)>Number.EPSILON){let Rt=Math.sqrt(k),Lt=Math.sqrt(At*At+Ut*Ut),Pe=Me.x-lt/Rt,Jt=Me.y+Ze/Rt,rt=ge.x-Ut/Lt,ut=ge.y+At/Lt,C=((rt-Pe)*Ut-(ut-Jt)*At)/(Ze*Ut-lt*At);Oe=Pe+Ze*C-he.x,Ce=Jt+lt*C-he.y;let E=Oe*Oe+Ce*Ce;if(E<=2)return new pe(Oe,Ce);ot=Math.sqrt(E/2)}else{let Rt=!1;Ze>Number.EPSILON?At>Number.EPSILON&&(Rt=!0):Ze<-Number.EPSILON?At<-Number.EPSILON&&(Rt=!0):Math.sign(lt)===Math.sign(Ut)&&(Rt=!0),Rt?(Oe=-lt,Ce=Ze,ot=Math.sqrt(k)):(Oe=Ze,Ce=lt,ot=Math.sqrt(k/2))}return new pe(Oe/ot,Ce/ot)}let z=[];for(let he=0,Me=B.length,ge=Me-1,Oe=he+1;he<Me;he++,ge++,Oe++)ge===Me&&(ge=0),Oe===Me&&(Oe=0),z[he]=q(B[he],B[ge],B[Oe]);let V=[],D,Z=z.concat();for(let he=0,Me=U;he<Me;he++){let ge=N[he];D=[];for(let Oe=0,Ce=ge.length,ot=Ce-1,Ze=Oe+1;Oe<Ce;Oe++,ot++,Ze++)ot===Ce&&(ot=0),Ze===Ce&&(Ze=0),D[Oe]=q(ge[Oe],ge[ot],ge[Ze]);V.push(D),Z=Z.concat(D)}let ie;if(g===0)ie=os.triangulateShape(B,N);else{let he=[],Me=[];for(let ge=0;ge<g;ge++){let Oe=ge/g,Ce=f*Math.cos(Oe*Math.PI/2),ot=p*Math.sin(Oe*Math.PI/2)+_;for(let Ze=0,lt=B.length;Ze<lt;Ze++){let At=X(B[Ze],z[Ze],ot);Ie(At.x,At.y,-Ce),Oe===0&&he.push(At)}for(let Ze=0,lt=U;Ze<lt;Ze++){let At=N[Ze];D=V[Ze];let Ut=[];for(let k=0,sn=At.length;k<sn;k++){let Rt=X(At[k],D[k],ot);Ie(Rt.x,Rt.y,-Ce),Oe===0&&Ut.push(Rt)}Oe===0&&Me.push(Ut)}}ie=os.triangulateShape(he,Me)}let O=ie.length,ee=p+_;for(let he=0;he<I;he++){let Me=d?X(R[he],Z[he],ee):R[he];v?(y.copy(w.normals[0]).multiplyScalar(Me.x),b.copy(w.binormals[0]).multiplyScalar(Me.y),S.copy(x[0]).add(y).add(b),Ie(S.x,S.y,S.z)):Ie(Me.x,Me.y,0)}for(let he=1;he<=h;he++)for(let Me=0;Me<I;Me++){let ge=d?X(R[Me],Z[Me],ee):R[Me];v?(y.copy(w.normals[he]).multiplyScalar(ge.x),b.copy(w.binormals[he]).multiplyScalar(ge.y),S.copy(x[he]).add(y).add(b),Ie(S.x,S.y,S.z)):Ie(ge.x,ge.y,u/h*he)}for(let he=g-1;he>=0;he--){let Me=he/g,ge=f*Math.cos(Me*Math.PI/2),Oe=p*Math.sin(Me*Math.PI/2)+_;for(let Ce=0,ot=B.length;Ce<ot;Ce++){let Ze=X(B[Ce],z[Ce],Oe);Ie(Ze.x,Ze.y,u+ge)}for(let Ce=0,ot=N.length;Ce<ot;Ce++){let Ze=N[Ce];D=V[Ce];for(let lt=0,At=Ze.length;lt<At;lt++){let Ut=X(Ze[lt],D[lt],Oe);v?Ie(Ut.x,Ut.y+x[h-1].y,x[h-1].x+ge):Ie(Ut.x,Ut.y,u+ge)}}}fe(),Ue();function fe(){let he=s.length/3;if(d){let Me=0,ge=I*Me;for(let Oe=0;Oe<O;Oe++){let Ce=ie[Oe];_t(Ce[2]+ge,Ce[1]+ge,Ce[0]+ge)}Me=h+g*2,ge=I*Me;for(let Oe=0;Oe<O;Oe++){let Ce=ie[Oe];_t(Ce[0]+ge,Ce[1]+ge,Ce[2]+ge)}}else{for(let Me=0;Me<O;Me++){let ge=ie[Me];_t(ge[2],ge[1],ge[0])}for(let Me=0;Me<O;Me++){let ge=ie[Me];_t(ge[0]+I*h,ge[1]+I*h,ge[2]+I*h)}}n.addGroup(he,s.length/3-he,0)}function Ue(){let he=s.length/3,Me=0;de(B,Me),Me+=B.length;for(let ge=0,Oe=N.length;ge<Oe;ge++){let Ce=N[ge];de(Ce,Me),Me+=Ce.length}n.addGroup(he,s.length/3-he,1)}function de(he,Me){let ge=he.length;for(;--ge>=0;){let Oe=ge,Ce=ge-1;Ce<0&&(Ce=he.length-1);for(let ot=0,Ze=h+g*2;ot<Ze;ot++){let lt=I*ot,At=I*(ot+1),Ut=Me+Oe+lt,k=Me+Ce+lt,sn=Me+Ce+At,Rt=Me+Oe+At;We(Ut,k,sn,Rt)}}}function Ie(he,Me,ge){c.push(he),c.push(Me),c.push(ge)}function _t(he,Me,ge){at(he),at(Me),at(ge);let Oe=s.length/3,Ce=M.generateTopUV(n,s,Oe-3,Oe-2,Oe-1);ct(Ce[0]),ct(Ce[1]),ct(Ce[2])}function We(he,Me,ge,Oe){at(he),at(Me),at(Oe),at(Me),at(ge),at(Oe);let Ce=s.length/3,ot=M.generateSideWallUV(n,s,Ce-6,Ce-3,Ce-2,Ce-1);ct(ot[0]),ct(ot[1]),ct(ot[3]),ct(ot[1]),ct(ot[2]),ct(ot[3])}function at(he){s.push(c[he*3+0]),s.push(c[he*3+1]),s.push(c[he*3+2])}function ct(he){r.push(he.x),r.push(he.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return R_(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new yl[s.type]().fromJSON(s)),new i(n,e.options)}},A_={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[s*3],h=e[s*3+1];return[new pe(r,o),new pe(a,c),new pe(l,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[s*3],f=e[s*3+1],p=e[s*3+2],_=e[r*3],g=e[r*3+1],m=e[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new pe(o,1-c),new pe(l,1-u),new pe(d,1-p),new pe(_,1-m)]:[new pe(a,1-c),new pe(h,1-u),new pe(f,1-p),new pe(g,1-m)]}};function R_(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var vo=class i extends Dt{constructor(e=[new pe(0,-.5),new pe(.5,0),new pe(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Tt(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/t,u=new A,d=new pe,f=new A,p=new A,_=new A,g=0,m=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:g=e[M+1].x-e[M].x,m=e[M+1].y-e[M].y,f.x=m*1,f.y=-g,f.z=m*0,_.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case e.length-1:_.normalize(),c.push(_.x,_.y,_.z);break;default:g=e[M+1].x-e[M].x,m=e[M+1].y-e[M].y,f.x=m*1,f.y=-g,f.z=m*0,p.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),c.push(f.x,f.y,f.z),_.copy(p)}for(let M=0;M<=t;M++){let x=n+M*h*s,v=Math.sin(x),w=Math.cos(x);for(let b=0;b<=e.length-1;b++){u.x=e[b].x*v,u.y=e[b].y,u.z=e[b].x*w,o.push(u.x,u.y,u.z),d.x=M/t,d.y=b/(e.length-1),a.push(d.x,d.y);let y=c[3*b+0]*v,S=c[3*b+1],P=c[3*b+0]*w;l.push(y,S,P)}}for(let M=0;M<t;M++)for(let x=0;x<e.length-1;x++){let v=x+M*e.length,w=v,b=v+e.length,y=v+e.length+1,S=v+1;r.push(w,b,S),r.push(y,S,b)}this.setIndex(r),this.setAttribute("position",new ft(o,3)),this.setAttribute("uv",new ft(a,2)),this.setAttribute("normal",new ft(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Bs=class i extends Dt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=e/a,d=t/c,f=[],p=[],_=[],g=[];for(let m=0;m<h;m++){let M=m*d-o;for(let x=0;x<l;x++){let v=x*u-r;p.push(v,-M,0),_.push(0,0,1),g.push(x/a),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let M=0;M<a;M++){let x=M+l*m,v=M+l*(m+1),w=M+1+l*(m+1),b=M+1+l*m;f.push(x,v,b),f.push(v,w,b)}this.setIndex(f),this.setAttribute("position",new ft(p,3)),this.setAttribute("normal",new ft(_,3)),this.setAttribute("uv",new ft(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Ia=class i extends Dt{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],h=[],u=e,d=(t-e)/s,f=new A,p=new pe;for(let _=0;_<=s;_++){for(let g=0;g<=n;g++){let m=r+g/n*o;f.x=u*Math.cos(m),f.y=u*Math.sin(m),c.push(f.x,f.y,f.z),l.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,h.push(p.x,p.y)}u+=d}for(let _=0;_<s;_++){let g=_*(n+1);for(let m=0;m<n;m++){let M=m+g,x=M,v=M+n+1,w=M+n+2,b=M+1;a.push(x,v,b),a.push(v,w,b)}}this.setIndex(a),this.setAttribute("position",new ft(c,3)),this.setAttribute("normal",new ft(l,3)),this.setAttribute("uv",new ft(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var $t=class i extends Dt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new A,d=new A,f=[],p=[],_=[],g=[];for(let m=0;m<=n;m++){let M=[],x=m/n,v=o+x*a,w=e*Math.cos(v),b=Math.sqrt(e*e-w*w),y=0;m===0&&o===0?y=.5/t:m===n&&c===Math.PI&&(y=-.5/t);for(let S=0;S<=t;S++){let P=S/t,R=s+P*r;u.x=-b*Math.cos(R),u.y=w,u.z=b*Math.sin(R),p.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),g.push(P+y,1-x),M.push(l++)}h.push(M)}for(let m=0;m<n;m++)for(let M=0;M<t;M++){let x=h[m][M+1],v=h[m][M],w=h[m+1][M],b=h[m+1][M+1];(m!==0||o>0)&&f.push(x,v,b),(m!==n-1||c<Math.PI)&&f.push(v,w,b)}this.setIndex(f),this.setAttribute("position",new ft(p,3)),this.setAttribute("normal",new ft(_,3)),this.setAttribute("uv",new ft(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var mn=class i extends Dt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],h=[],u=[],d=new A,f=new A,p=new A;for(let _=0;_<=n;_++){let g=o+_/n*a;for(let m=0;m<=s;m++){let M=m/s*r;f.x=(e+t*Math.cos(g))*Math.cos(M),f.y=(e+t*Math.cos(g))*Math.sin(M),f.z=t*Math.sin(g),l.push(f.x,f.y,f.z),d.x=e*Math.cos(M),d.y=e*Math.sin(M),p.subVectors(f,d).normalize(),h.push(p.x,p.y,p.z),u.push(m/s),u.push(_/n)}}for(let _=1;_<=n;_++)for(let g=1;g<=s;g++){let m=(s+1)*_+g-1,M=(s+1)*(_-1)+g-1,x=(s+1)*(_-1)+g,v=(s+1)*_+g;c.push(m,M,v),c.push(M,x,v)}this.setIndex(c),this.setAttribute("position",new ft(l,3)),this.setAttribute("normal",new ft(h,3)),this.setAttribute("uv",new ft(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var Ri=class i extends Dt{constructor(e=new Ta(new A(-1,-1,0),new A(-1,1,0),new A(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new A,c=new A,l=new pe,h=new A,u=[],d=[],f=[],p=[];_(),this.setIndex(p),this.setAttribute("position",new ft(u,3)),this.setAttribute("normal",new ft(d,3)),this.setAttribute("uv",new ft(f,2));function _(){for(let x=0;x<t;x++)g(x);g(r===!1?t:0),M(),m()}function g(x){h=e.getPointAt(x/t,h);let v=o.normals[x],w=o.binormals[x];for(let b=0;b<=s;b++){let y=b/s*Math.PI*2,S=Math.sin(y),P=-Math.cos(y);c.x=P*v.x+S*w.x,c.y=P*v.y+S*w.y,c.z=P*v.z+S*w.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function m(){for(let x=1;x<=t;x++)for(let v=1;v<=s;v++){let w=(s+1)*(x-1)+(v-1),b=(s+1)*x+(v-1),y=(s+1)*x+v,S=(s+1)*(x-1)+v;p.push(w,b,S),p.push(b,y,S)}}function M(){for(let x=0;x<=t;x++)for(let v=0;v<=s;v++)l.x=x/t,l.y=v/s,f.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new yl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Tr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Hp(s))s.isRenderTargetTexture?(tt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Hp(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Ln(i){let e={};for(let t=0;t<i.length;t++){let n=Tr(i[t]);for(let s in n)e[s]=n[s]}return e}function Hp(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function C_(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Rd(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ct.workingColorSpace}var Hm={clone:Tr,merge:Ln},I_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,P_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Hi=class extends Pn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=I_,this.fragmentShader=P_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Tr(e.uniforms),this.uniformsGroups=C_(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Qe().setHex(s.value);break;case"v2":this.uniforms[n].value=new pe().fromArray(s.value);break;case"v3":this.uniforms[n].value=new A().fromArray(s.value);break;case"v4":this.uniforms[n].value=new kt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new yt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new He().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ml=class extends Hi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Kt=class extends Pn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ja,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Gt=class extends Kt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new pe(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Tt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Qe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Qe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Qe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return cr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){cr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Pa=class extends Pn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ja,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fi,this.combine=Nl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Sl=class extends Pn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Sm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},bl=class extends Pn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Is(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function na(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function L_(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function kp(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let c=0;c!==e;++c)s[o++]=i[a+c]}return s}function N_(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var ki=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},El=class extends ki{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:zu,endingEnd:zu}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Hu:r=e,a=2*t-n;break;case ku:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Hu:o=e,c=2*n-t;break;case ku:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(s-t),_=p*p,g=_*p,m=-d*g+2*d*_-d*p,M=(1+d)*g+(-1.5-2*d)*_+(-.5+d)*p+1,x=(-1-f)*g+(1.5+f)*_+.5*p,v=f*g-f*_;for(let w=0;w!==a;++w)r[w]=m*o[h+w]+M*o[l+w]+x*o[c+w]+v*o[u+w];return r}},Tl=class extends ki{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*u+o[c+d]*h;return r}},wl=class extends ki{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Al=class extends ki{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-t)/(s-t),_=1-p;for(let g=0;g!==a;++g)r[g]=o[l+g]*_+o[c+g]*p;return r}let d=a*2,f=e-1;for(let p=0;p!==a;++p){let _=o[l+p],g=o[c+p],m=f*d+p*2,M=u[m],x=u[m+1],v=e*d+p*2,w=h[v],b=h[v+1],y=U_(n,t,M,w,s);r[p]=km(y,_,x,b,g)}return r}};function km(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function D_(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function U_(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=km(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let c=D_(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var ei=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Is(t,this.TimeBufferType),this.values=Is(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Is(e.times,Array),values:Is(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),na(e.settings)&&(n.settings={inTangents:Is(e.settings.inTangents,Array),outTangents:Is(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new wl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Tl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new El(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Al(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case lr:t=this.InterpolantFactoryMethodDiscrete;break;case hr:t=this.InterpolantFactoryMethodLinear;break;case tl:t=this.InterpolantFactoryMethodSmooth;break;case Bu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return tt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return lr;case this.InterpolantFactoryMethodLinear:return hr;case this.InterpolantFactoryMethodSmooth:return tl;case this.InterpolantFactoryMethodBezier:return Bu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;na(this.settings)&&(Gp(this.settings.inTangents,e),Gp(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;na(this.settings)&&(Vp(this.settings.inTangents,e),Vp(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(dt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(dt("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){dt("KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){dt("KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&vg(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){dt("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===tl,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{let u=a*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){let _=t[u+p];if(_!==t[d+p]||_!==t[f+p]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,na(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Gp(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Vp(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}ei.prototype.ValueTypeName="";ei.prototype.TimeBufferType=Float32Array;ei.prototype.ValueBufferType=Float32Array;ei.prototype.DefaultInterpolation=hr;var us=class extends ei{constructor(e,t,n){super(e,t,n)}};us.prototype.ValueTypeName="bool";us.prototype.ValueBufferType=Array;us.prototype.DefaultInterpolation=lr;us.prototype.InterpolantFactoryMethodLinear=void 0;us.prototype.InterpolantFactoryMethodSmooth=void 0;var La=class extends ei{constructor(e,t,n,s){super(e,t,n,s)}};La.prototype.ValueTypeName="color";var ds=class extends ei{constructor(e,t,n,s){super(e,t,n,s)}};ds.prototype.ValueTypeName="number";var Rl=class extends ki{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let h=l+a;l!==h;l+=4)Ft.slerpFlat(r,0,o,l-a,o,l,c);return r}},fs=class extends ei{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Rl(this.times,this.values,this.getValueSize(),e)}};fs.prototype.ValueTypeName="quaternion";fs.prototype.InterpolantFactoryMethodSmooth=void 0;var ps=class extends ei{constructor(e,t,n){super(e,t,n)}};ps.prototype.ValueTypeName="string";ps.prototype.ValueBufferType=Array;ps.prototype.DefaultInterpolation=lr;ps.prototype.InterpolantFactoryMethodLinear=void 0;ps.prototype.InterpolantFactoryMethodSmooth=void 0;var zs=class extends ei{constructor(e,t,n,s){super(e,t,n,s)}};zs.prototype.ValueTypeName="vector";var Na=class{constructor(e="",t=-1,n=[],s=Mm){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Pi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(O_(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(ei.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let h=L_(c);c=kp(c,1,h),l=kp(l,1,h),!s&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new ds(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],h=l.name.match(r);if(h&&h.length>1){let u=h[1],d=s[u];d||(s[u]=d=[]),d.push(l)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function F_(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ds;case"vector":case"vector2":case"vector3":case"vector4":return zs;case"color":return La;case"quaternion":return fs;case"bool":case"boolean":return us;case"string":return ps}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function O_(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=F_(i.type);if(i.times===void 0){let n=[],s=[];N_(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),na(i.settings)&&(t.settings={inTangents:Is(i.settings.inTangents,Float32Array),outTangents:Is(i.settings.outTangents,Float32Array)}),t}var Bi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Wp(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Wp(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Wp(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Cl=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],p=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Gm=new Cl,Gi=class{constructor(e){this.manager=e!==void 0?e:Gm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Gi.DEFAULT_MATERIAL_NAME="__DEFAULT";var ss={},qu=class extends Error{constructor(e,t){super(e),this.response=t}},Mo=class extends Gi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Bi.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(ss[e]!==void 0){ss[e].push({onLoad:t,onProgress:n,onError:s});return}ss[e]=[],ss[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&tt("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=ss[e],u=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=d?parseInt(d):0,p=f!==0,_=0,g=new ReadableStream({start(m){M();function M(){u.read().then(({done:x,value:v})=>{if(x)m.close();else{_+=v.byteLength;let w=new ProgressEvent("progress",{lengthComputable:p,loaded:_,total:f});for(let b=0,y=h.length;b<y;b++){let S=h[b];S.onProgress&&S.onProgress(w)}m.enqueue(v),M()}},x=>{m.error(x)})}}});return new Response(g)}else throw new qu(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a==="")return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return l.arrayBuffer().then(p=>f.decode(p))}}}).then(l=>{Bi.add(`file:${e}`,l);let h=ss[e];delete ss[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(l)}}).catch(l=>{let h=ss[e];if(h===void 0)throw this.manager.itemError(e),l;delete ss[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var jr=new WeakMap,Il=class extends Gi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Bi.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=jr.get(o);u===void 0&&(u=[],jr.set(o,u)),u.push({onLoad:t,onError:s})}return o}let a=ro("img");function c(){h(),t&&t(this);let u=jr.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}jr.delete(this),r.manager.itemEnd(e)}function l(u){h(),s&&s(u),Bi.remove(`image:${e}`);let d=jr.get(this)||[];for(let f=0;f<d.length;f++){let p=d[f];p.onError&&p.onError(u)}jr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Bi.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var Da=class extends Gi{constructor(e){super(e)}load(e,t,n,s){let r=new pn,o=new Il(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},_r=class extends Yt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Qe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ua=class extends _r{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Yt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Qe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Uu=new He,Xp=new A,qp=new A,So=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pe(512,512),this.mapType=ti,this.map=null,this.mapPass=null,this.matrix=new He,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Us,this._frameExtents=new pe(1,1),this._viewportCount=1,this._viewports=[new kt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Xp.setFromMatrixPosition(e.matrixWorld),t.position.copy(Xp),qp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(qp),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Uu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Uu,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===so||e.reversedDepth?t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),t.multiply(Uu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Qc=new A,el=new Ft,Oi=new A,Fa=class extends Yt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new He,this.projectionMatrix=new He,this.projectionMatrixInverse=new He,this.coordinateSystem=di,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Qc,el,Oi),Oi.x===1&&Oi.y===1&&Oi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Qc,el,Oi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Qc,el,Oi),Oi.x===1&&Oi.y===1&&Oi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Qc,el,Oi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Cs=new A,Yp=new pe,Kp=new pe,dn=class extends Fa{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ur*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ia*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ur*2*Math.atan(Math.tan(ia*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Cs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Cs.x,Cs.y).multiplyScalar(-e/Cs.z),Cs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Cs.x,Cs.y).multiplyScalar(-e/Cs.z)}getViewSize(e,t){return this.getViewBounds(e,Yp,Kp),t.subVectors(Kp,Yp)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ia*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Yu=class extends So{constructor(){super(new dn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=ur*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Oa=class extends _r{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Yt.DEFAULT_UP),this.updateMatrix(),this.target=new Yt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Yu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Ku=class extends So{constructor(){super(new dn(90,1,.5,500)),this.isPointLightShadow=!0}},Vi=class extends _r{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Ku}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},xr=class extends Fa{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Zu=class extends So{constructor(){super(new xr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},yr=class extends _r{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Yt.DEFAULT_UP),this.updateMatrix(),this.target=new Yt,this.shadow=new Zu}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var ms=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Fu=new WeakMap,Ba=class extends Gi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&tt("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&tt("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Bi.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{Fu.has(o)===!0?(s&&s(Fu.get(o)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(l),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);return}let a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Bi.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),Fu.set(c,l),Bi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Bi.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Qr=-90,eo=1,bo=class extends Yt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new dn(Qr,eo,e,t);s.layers=this.layers,this.add(s);let r=new dn(Qr,eo,e,t);r.layers=this.layers,this.add(r);let o=new dn(Qr,eo,e,t);o.layers=this.layers,this.add(o);let a=new dn(Qr,eo,e,t);a.layers=this.layers,this.add(a);let c=new dn(Qr,eo,e,t);c.layers=this.layers,this.add(c);let l=new dn(Qr,eo,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===di)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===so)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Pl=class extends dn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Cd="\\[\\]\\.:\\/",B_=new RegExp("["+Cd+"]","g"),Id="[^"+Cd+"]",z_="[^"+Cd.replace("\\.","")+"]",H_=/((?:WC+[\/:])*)/.source.replace("WC",Id),k_=/(WCOD+)?/.source.replace("WCOD",z_),G_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Id),V_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Id),W_=new RegExp("^"+H_+k_+G_+V_+"$"),X_=["material","materials","bones","map"],Ju=class{constructor(e,t,n){let s=n||qt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},qt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(B_,"")}static parseTrackName(e){let t=W_.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);X_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){tt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){dt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){dt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){dt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){dt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){dt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){dt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){dt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;dt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){dt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){dt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};qt.Composite=Ju;qt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};qt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};qt.prototype.GetterByBindingType=[qt.prototype._getValue_direct,qt.prototype._getValue_array,qt.prototype._getValue_arrayElement,qt.prototype._getValue_toArray];qt.prototype.SetterByBindingTypeAndVersioning=[[qt.prototype._setValue_direct,qt.prototype._setValue_direct_setNeedsUpdate,qt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[qt.prototype._setValue_array,qt.prototype._setValue_array_setNeedsUpdate,qt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[qt.prototype._setValue_arrayElement,qt.prototype._setValue_arrayElement_setNeedsUpdate,qt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[qt.prototype._setValue_fromArray,qt.prototype._setValue_fromArray_setNeedsUpdate,qt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var L1=new Float32Array(1);var Zp=new He,za=class{constructor(e,t,n=0,s=1/0){this.ray=new Ds(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new co,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):dt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Zp.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Zp),this}intersectObject(e,t=!0,n=[]){return $u(e,this,n,t),n.sort(Jp),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)$u(e[s],this,n,t);return n.sort(Jp),n}};function Jp(i,e){return i.distance-e.distance}function $u(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)$u(r[o],e,t,!0)}}var Fd=class Fd{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Fd.prototype.isMatrix2=!0;var ju=Fd;function Pd(i,e,t,n){let s=q_(n);switch(t){case md:return i*e;case Hl:return i*e/s.components*s.byteLength;case kl:return i*e/s.components*s.byteLength;case Hs:return i*e*2/s.components*s.byteLength;case Gl:return i*e*2/s.components*s.byteLength;case gd:return i*e*3/s.components*s.byteLength;case _i:return i*e*4/s.components*s.byteLength;case Vl:return i*e*4/s.components*s.byteLength;case Va:case Wa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Xa:case qa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Xl:case Yl:return Math.max(i,16)*Math.max(e,8)/4;case Wl:case ql:return Math.max(i,8)*Math.max(e,8)/2;case Kl:case Zl:case $l:case jl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Jl:case Ya:case Ql:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case eh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case th:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case nh:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ih:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case sh:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case rh:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case oh:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ah:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ch:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case lh:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case hh:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case uh:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case dh:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case fh:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ph:case mh:case gh:return Math.ceil(i/4)*Math.ceil(e/4)*16;case _h:case xh:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ka:case yh:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function q_(i){switch(i){case ti:case ud:return{byteLength:1,components:1};case Ro:case dd:case Ii:return{byteLength:2,components:1};case Bl:case zl:return{byteLength:2,components:4};case Ci:case Ol:case ci:return{byteLength:4,components:1};case fd:case pd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?tt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function h0(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function K_(i){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<u.length;f++){let p=u[d],_=u[f];_.start<=p.start+p.count+1?p.count=Math.max(p.count,_.start+_.count-p.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,p=u.length;f<p;f++){let _=u[f];i.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Z_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,J_=`#ifdef USE_ALPHAHASH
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
#endif`,$_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,j_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Q_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ex=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,tx=`#ifdef USE_AOMAP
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
#endif`,nx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ix=`#ifdef USE_BATCHING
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
#endif`,sx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,rx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ox=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ax=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,cx=`#ifdef USE_IRIDESCENCE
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
#endif`,lx=`#ifdef USE_BUMPMAP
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
#endif`,hx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ux=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,dx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,fx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,px=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,mx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,gx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,_x=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,xx=`#define PI 3.141592653589793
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
} // validated`,yx=`vec3 transformedNormal = objectNormal;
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
#endif`,vx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Mx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Sx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,bx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ex="gl_FragColor = linearToOutputTexel( gl_FragColor );",Tx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,wx=`#ifdef USE_ENVMAP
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
#endif`,Ax=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Rx=`#ifdef USE_ENVMAP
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
#endif`,Cx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ix=`#ifdef USE_ENVMAP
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
#endif`,Px=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Lx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Nx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Dx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ux=`#ifdef USE_GRADIENTMAP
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
}`,Fx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ox=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Bx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,zx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Hx=`#ifdef USE_ENVMAP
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
#endif`,kx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Gx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Vx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Wx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Xx=`PhysicalMaterial material;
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
#endif`,qx=`uniform sampler2D dfgLUT;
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
}`,Yx=`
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
#endif`,Kx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Zx=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Jx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,$x=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,jx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ey=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ty=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ny=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,iy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,sy=`#if defined( USE_POINTS_UV )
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
#endif`,ry=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,oy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ay=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,cy=`#if defined( USE_MORPHCOLORS )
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
#endif`,ly=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hy=`#ifdef USE_MORPHTARGETS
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
#endif`,uy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,fy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,py=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,my=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,_y=`#ifdef USE_NORMALMAP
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
#endif`,xy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,yy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,vy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,My=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Sy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,by=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ey=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ty=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,wy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ay=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ry=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Cy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Iy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Py=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ly=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ny=`float getShadowMask() {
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
}`,Dy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Uy=`#ifdef USE_SKINNING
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
#endif`,Fy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Oy=`#ifdef USE_SKINNING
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
#endif`,By=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,zy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Hy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ky=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Gy=`#ifdef USE_TRANSMISSION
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
#endif`,Vy=`#ifdef USE_TRANSMISSION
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
#endif`,Wy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ky=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Zy=`uniform sampler2D t2D;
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
}`,Jy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$y=`uniform float backgroundBlurriness;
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
}`,jy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ev=`#include <common>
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
}`,tv=`#if DEPTH_PACKING == 3200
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
}`,nv=`#define DISTANCE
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
}`,iv=`#define DISTANCE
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
}`,sv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,rv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ov=`uniform float scale;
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
}`,av=`uniform vec3 diffuse;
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
}`,cv=`#include <common>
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
}`,lv=`uniform vec3 diffuse;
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
}`,hv=`#define LAMBERT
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
}`,uv=`#define LAMBERT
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
}`,dv=`#define MATCAP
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
}`,fv=`#define MATCAP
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
}`,pv=`#define NORMAL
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
}`,mv=`#define NORMAL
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
}`,gv=`#define PHONG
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
}`,_v=`#define PHONG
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
}`,xv=`#define STANDARD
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
}`,yv=`#define STANDARD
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
}`,vv=`#define TOON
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
}`,Mv=`#define TOON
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
}`,Sv=`uniform float size;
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
}`,bv=`uniform vec3 diffuse;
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
}`,Ev=`#include <common>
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
}`,Tv=`uniform vec3 color;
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
}`,wv=`uniform float rotation;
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
}`,Av=`uniform vec3 diffuse;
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
}`,wt={alphahash_fragment:Z_,alphahash_pars_fragment:J_,alphamap_fragment:$_,alphamap_pars_fragment:j_,alphatest_fragment:Q_,alphatest_pars_fragment:ex,aomap_fragment:tx,aomap_pars_fragment:nx,batching_pars_vertex:ix,batching_vertex:sx,begin_vertex:rx,beginnormal_vertex:ox,bsdfs:ax,iridescence_fragment:cx,bumpmap_pars_fragment:lx,clipping_planes_fragment:hx,clipping_planes_pars_fragment:ux,clipping_planes_pars_vertex:dx,clipping_planes_vertex:fx,color_fragment:px,color_pars_fragment:mx,color_pars_vertex:gx,color_vertex:_x,common:xx,defaultnormal_vertex:yx,displacementmap_pars_vertex:vx,displacementmap_vertex:Mx,emissivemap_fragment:Sx,emissivemap_pars_fragment:bx,colorspace_fragment:Ex,colorspace_pars_fragment:Tx,envmap_fragment:wx,envmap_common_pars_fragment:Ax,envmap_pars_fragment:Rx,envmap_pars_vertex:Cx,envmap_physical_pars_fragment:Hx,envmap_vertex:Ix,fog_vertex:Px,fog_pars_vertex:Lx,fog_fragment:Nx,fog_pars_fragment:Dx,gradientmap_pars_fragment:Ux,lightmap_pars_fragment:Fx,lights_lambert_fragment:Ox,lights_lambert_pars_fragment:Bx,lights_pars_begin:zx,lights_toon_fragment:kx,lights_toon_pars_fragment:Gx,lights_phong_fragment:Vx,lights_phong_pars_fragment:Wx,lights_physical_fragment:Xx,lights_physical_pars_fragment:qx,lights_fragment_begin:Yx,lights_fragment_maps:Kx,lights_fragment_end:Zx,lightprobes_pars_fragment:Jx,logdepthbuf_fragment:$x,logdepthbuf_pars_fragment:jx,logdepthbuf_pars_vertex:Qx,logdepthbuf_vertex:ey,map_fragment:ty,map_pars_fragment:ny,map_particle_fragment:iy,map_particle_pars_fragment:sy,metalnessmap_fragment:ry,metalnessmap_pars_fragment:oy,morphinstance_vertex:ay,morphcolor_vertex:cy,morphnormal_vertex:ly,morphtarget_pars_vertex:hy,morphtarget_vertex:uy,normal_fragment_begin:dy,normal_fragment_maps:fy,normal_pars_fragment:py,normal_pars_vertex:my,normal_vertex:gy,normalmap_pars_fragment:_y,clearcoat_normal_fragment_begin:xy,clearcoat_normal_fragment_maps:yy,clearcoat_pars_fragment:vy,iridescence_pars_fragment:My,opaque_fragment:Sy,packing:by,premultiplied_alpha_fragment:Ey,project_vertex:Ty,dithering_fragment:wy,dithering_pars_fragment:Ay,roughnessmap_fragment:Ry,roughnessmap_pars_fragment:Cy,shadowmap_pars_fragment:Iy,shadowmap_pars_vertex:Py,shadowmap_vertex:Ly,shadowmask_pars_fragment:Ny,skinbase_vertex:Dy,skinning_pars_vertex:Uy,skinning_vertex:Fy,skinnormal_vertex:Oy,specularmap_fragment:By,specularmap_pars_fragment:zy,tonemapping_fragment:Hy,tonemapping_pars_fragment:ky,transmission_fragment:Gy,transmission_pars_fragment:Vy,uv_pars_fragment:Wy,uv_pars_vertex:Xy,uv_vertex:qy,worldpos_vertex:Yy,background_vert:Ky,background_frag:Zy,backgroundCube_vert:Jy,backgroundCube_frag:$y,cube_vert:jy,cube_frag:Qy,depth_vert:ev,depth_frag:tv,distance_vert:nv,distance_frag:iv,equirect_vert:sv,equirect_frag:rv,linedashed_vert:ov,linedashed_frag:av,meshbasic_vert:cv,meshbasic_frag:lv,meshlambert_vert:hv,meshlambert_frag:uv,meshmatcap_vert:dv,meshmatcap_frag:fv,meshnormal_vert:pv,meshnormal_frag:mv,meshphong_vert:gv,meshphong_frag:_v,meshphysical_vert:xv,meshphysical_frag:yv,meshtoon_vert:vv,meshtoon_frag:Mv,points_vert:Sv,points_frag:bv,shadow_vert:Ev,shadow_frag:Tv,sprite_vert:wv,sprite_frag:Av},ke={common:{diffuse:{value:new Qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new yt},alphaMap:{value:null},alphaMapTransform:{value:new yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new yt}},envmap:{envMap:{value:null},envMapRotation:{value:new yt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new yt},normalScale:{value:new pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new yt},alphaTest:{value:0},uvTransform:{value:new yt}},sprite:{diffuse:{value:new Qe(16777215)},opacity:{value:1},center:{value:new pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new yt},alphaMap:{value:null},alphaMapTransform:{value:new yt},alphaTest:{value:0}}},Yi={basic:{uniforms:Ln([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.fog]),vertexShader:wt.meshbasic_vert,fragmentShader:wt.meshbasic_frag},lambert:{uniforms:Ln([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new Qe(0)},envMapIntensity:{value:1}}]),vertexShader:wt.meshlambert_vert,fragmentShader:wt.meshlambert_frag},phong:{uniforms:Ln([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new Qe(0)},specular:{value:new Qe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:wt.meshphong_vert,fragmentShader:wt.meshphong_frag},standard:{uniforms:Ln([ke.common,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.roughnessmap,ke.metalnessmap,ke.fog,ke.lights,{emissive:{value:new Qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:wt.meshphysical_vert,fragmentShader:wt.meshphysical_frag},toon:{uniforms:Ln([ke.common,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.gradientmap,ke.fog,ke.lights,{emissive:{value:new Qe(0)}}]),vertexShader:wt.meshtoon_vert,fragmentShader:wt.meshtoon_frag},matcap:{uniforms:Ln([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,{matcap:{value:null}}]),vertexShader:wt.meshmatcap_vert,fragmentShader:wt.meshmatcap_frag},points:{uniforms:Ln([ke.points,ke.fog]),vertexShader:wt.points_vert,fragmentShader:wt.points_frag},dashed:{uniforms:Ln([ke.common,ke.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:wt.linedashed_vert,fragmentShader:wt.linedashed_frag},depth:{uniforms:Ln([ke.common,ke.displacementmap]),vertexShader:wt.depth_vert,fragmentShader:wt.depth_frag},normal:{uniforms:Ln([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,{opacity:{value:1}}]),vertexShader:wt.meshnormal_vert,fragmentShader:wt.meshnormal_frag},sprite:{uniforms:Ln([ke.sprite,ke.fog]),vertexShader:wt.sprite_vert,fragmentShader:wt.sprite_frag},background:{uniforms:{uvTransform:{value:new yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:wt.background_vert,fragmentShader:wt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new yt}},vertexShader:wt.backgroundCube_vert,fragmentShader:wt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:wt.cube_vert,fragmentShader:wt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:wt.equirect_vert,fragmentShader:wt.equirect_frag},distance:{uniforms:Ln([ke.common,ke.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:wt.distance_vert,fragmentShader:wt.distance_frag},shadow:{uniforms:Ln([ke.lights,ke.fog,{color:{value:new Qe(0)},opacity:{value:1}}]),vertexShader:wt.shadow_vert,fragmentShader:wt.shadow_frag}};Yi.physical={uniforms:Ln([Yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new yt},clearcoatNormalScale:{value:new pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new yt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new yt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new yt},sheen:{value:0},sheenColor:{value:new Qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new yt},transmissionSamplerSize:{value:new pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new yt},attenuationDistance:{value:0},attenuationColor:{value:new Qe(0)},specularColor:{value:new Qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new yt},anisotropyVector:{value:new pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new yt}}]),vertexShader:wt.meshphysical_vert,fragmentShader:wt.meshphysical_frag};var Mh={r:0,b:0,g:0},Rv=new He,u0=new yt;u0.set(-1,0,0,0,1,0,0,0,1);function Cv(i,e,t,n,s,r){let o=new Qe(0),a=s===!0?0:1,c,l,h=null,u=0,d=null;function f(M){let x=M.isScene===!0?M.background:null;if(x&&x.isTexture){let v=M.backgroundBlurriness>0;x=e.get(x,v)}return x}function p(M){let x=!1,v=f(M);v===null?g(o,a):v&&v.isColor&&(g(v,1),x=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||x)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(M,x){let v=f(x);v&&v.isCubeTexture?(l===void 0&&(l=new Wt(new mi(1,1,1),new Hi({name:"BackgroundCubeMaterial",uniforms:Tr(Yi.backgroundCube.uniforms),vertexShader:Yi.backgroundCube.vertexShader,fragmentShader:Yi.backgroundCube.fragmentShader,side:Tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(w,b,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=v,l.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Rv.makeRotationFromEuler(x.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(u0),l.material.toneMapped=Ct.getTransfer(v.colorSpace)!==zt,(h!==v||u!==v.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=v,u=v.version,d=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new Wt(new Bs(2,2),new Hi({name:"BackgroundMaterial",uniforms:Tr(Yi.background.uniforms),vertexShader:Yi.background.vertexShader,fragmentShader:Yi.background.fragmentShader,side:Wi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=Ct.getTransfer(v.colorSpace)!==zt,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||u!==v.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=v,u=v.version,d=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function g(M,x){M.getRGB(Mh,Rd(i)),t.buffers.color.setClear(Mh.r,Mh.g,Mh.b,x,r)}function m(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(M,x=1){o.set(M),a=x,g(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(M){a=M,g(o,a)},render:p,addToRenderList:_,dispose:m}}function Iv(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(N,G,Y,U,B){let X=!1,I=u(N,U,Y,G);r!==I&&(r=I,l(r.object)),X=f(N,U,Y,B),X&&p(N,U,Y,B),B!==null&&e.update(B,i.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,v(N,G,Y,U),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function c(){return i.createVertexArray()}function l(N){return i.bindVertexArray(N)}function h(N){return i.deleteVertexArray(N)}function u(N,G,Y,U){let B=U.wireframe===!0,X=n[G.id];X===void 0&&(X={},n[G.id]=X);let I=N.isInstancedMesh===!0?N.id:0,q=X[I];q===void 0&&(q={},X[I]=q);let z=q[Y.id];z===void 0&&(z={},q[Y.id]=z);let V=z[B];return V===void 0&&(V=d(c()),z[B]=V),V}function d(N){let G=[],Y=[],U=[];for(let B=0;B<t;B++)G[B]=0,Y[B]=0,U[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:Y,attributeDivisors:U,object:N,attributes:{},index:null}}function f(N,G,Y,U){let B=r.attributes,X=G.attributes,I=0,q=Y.getAttributes();for(let z in q)if(q[z].location>=0){let D=B[z],Z=X[z];if(Z===void 0&&(z==="instanceMatrix"&&N.instanceMatrix&&(Z=N.instanceMatrix),z==="instanceColor"&&N.instanceColor&&(Z=N.instanceColor)),D===void 0||D.attribute!==Z||Z&&D.data!==Z.data)return!0;I++}return r.attributesNum!==I||r.index!==U}function p(N,G,Y,U){let B={},X=G.attributes,I=0,q=Y.getAttributes();for(let z in q)if(q[z].location>=0){let D=X[z];D===void 0&&(z==="instanceMatrix"&&N.instanceMatrix&&(D=N.instanceMatrix),z==="instanceColor"&&N.instanceColor&&(D=N.instanceColor));let Z={};Z.attribute=D,D&&D.data&&(Z.data=D.data),B[z]=Z,I++}r.attributes=B,r.attributesNum=I,r.index=U}function _(){let N=r.newAttributes;for(let G=0,Y=N.length;G<Y;G++)N[G]=0}function g(N){m(N,0)}function m(N,G){let Y=r.newAttributes,U=r.enabledAttributes,B=r.attributeDivisors;Y[N]=1,U[N]===0&&(i.enableVertexAttribArray(N),U[N]=1),B[N]!==G&&(i.vertexAttribDivisor(N,G),B[N]=G)}function M(){let N=r.newAttributes,G=r.enabledAttributes;for(let Y=0,U=G.length;Y<U;Y++)G[Y]!==N[Y]&&(i.disableVertexAttribArray(Y),G[Y]=0)}function x(N,G,Y,U,B,X,I){I===!0?i.vertexAttribIPointer(N,G,Y,B,X):i.vertexAttribPointer(N,G,Y,U,B,X)}function v(N,G,Y,U){_();let B=U.attributes,X=Y.getAttributes(),I=G.defaultAttributeValues;for(let q in X){let z=X[q];if(z.location>=0){let V=B[q];if(V===void 0&&(q==="instanceMatrix"&&N.instanceMatrix&&(V=N.instanceMatrix),q==="instanceColor"&&N.instanceColor&&(V=N.instanceColor)),V!==void 0){let D=V.normalized,Z=V.itemSize,ie=e.get(V);if(ie===void 0)continue;let O=ie.buffer,ee=ie.type,fe=ie.bytesPerElement,Ue=ee===i.INT||ee===i.UNSIGNED_INT||V.gpuType===Ol;if(V.isInterleavedBufferAttribute){let de=V.data,Ie=de.isInterleavedBuffer===!0?de.stride:de.itemSize,_t=V.offset;if(de.isInstancedInterleavedBuffer||de.isInstancedBufferAttribute){for(let We=0;We<z.locationSize;We++)m(z.location+We,de.meshPerAttribute);N.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let We=0;We<z.locationSize;We++)g(z.location+We);i.bindBuffer(i.ARRAY_BUFFER,O);for(let We=0;We<z.locationSize;We++)x(z.location+We,Z/z.locationSize,ee,D,Ie*fe,(_t+Z/z.locationSize*We)*fe,Ue)}else{if(V.isInstancedBufferAttribute){for(let de=0;de<z.locationSize;de++)m(z.location+de,V.meshPerAttribute);N.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let de=0;de<z.locationSize;de++)g(z.location+de);i.bindBuffer(i.ARRAY_BUFFER,O);for(let de=0;de<z.locationSize;de++)x(z.location+de,Z/z.locationSize,ee,D,Z*fe,Z/z.locationSize*de*fe,Ue)}}else if(I!==void 0){let D=I[q];if(D!==void 0)switch(D.length){case 2:i.vertexAttrib2fv(z.location,D);break;case 3:i.vertexAttrib3fv(z.location,D);break;case 4:i.vertexAttrib4fv(z.location,D);break;default:i.vertexAttrib1fv(z.location,D)}}}}M()}function w(){P();for(let N in n){let G=n[N];for(let Y in G){let U=G[Y];for(let B in U){let X=U[B];for(let I in X)h(X[I].object),delete X[I];delete U[B]}}delete n[N]}}function b(N){if(n[N.id]===void 0)return;let G=n[N.id];for(let Y in G){let U=G[Y];for(let B in U){let X=U[B];for(let I in X)h(X[I].object),delete X[I];delete U[B]}}delete n[N.id]}function y(N){for(let G in n){let Y=n[G];for(let U in Y){let B=Y[U];if(B[N.id]===void 0)continue;let X=B[N.id];for(let I in X)h(X[I].object),delete X[I];delete B[N.id]}}}function S(N){for(let G in n){let Y=n[G],U=N.isInstancedMesh===!0?N.id:0,B=Y[U];if(B!==void 0){for(let X in B){let I=B[X];for(let q in I)h(I[q].object),delete I[q];delete B[X]}delete Y[U],Object.keys(Y).length===0&&delete n[G]}}}function P(){R(),o=!0,r!==s&&(r=s,l(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:R,dispose:w,releaseStatesOfGeometry:b,releaseStatesOfObject:S,releaseStatesOfProgram:y,initAttributes:_,enableAttribute:g,disableUnusedAttributes:M}}function Pv(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function o(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),t.update(l,n,h))}function a(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let d=0;for(let f=0;f<h;f++)d+=l[f];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Lv(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let y=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(y){return!(y!==_i&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(y){let S=y===Ii&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==ti&&y!==ci&&!S&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(y){if(y==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(tt("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&tt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&tt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:M,maxVaryings:x,maxFragmentUniforms:v,maxSamples:w,samples:b}}function Nv(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Ai,a=new yt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,_=u.clipIntersection,g=u.clipShadows,m=i.get(u);if(!s||p===null||p.length===0||r&&!g)r?h(null):l();else{let M=r?0:n,x=M*4,v=m.clippingState||null;c.value=v,v=h(p,d,x,f);for(let w=0;w!==x;++w)v[w]=t[w];m.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,p){let _=u!==null?u.length:0,g=null;if(_!==0){if(g=c.value,p!==!0||g===null){let m=f+_*4,M=d.matrixWorldInverse;a.getNormalMatrix(M),(g===null||g.length<m)&&(g=new Float32Array(m));for(let x=0,v=f;x!==_;++x,v+=4)o.copy(u[x]).applyMatrix4(M,a),o.normal.toArray(g,v),g[v+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,g}}var Qa=class extends oi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new xa(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new mi(5,5,5),r=new Hi({name:"CubemapFromEquirect",uniforms:Tr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Tn,blending:vr});r.uniforms.tEquirect.value=t;let o=new Wt(s,r),a=t.minFilter;return t.minFilter===gi&&(t.minFilter=fn),new bo(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Vm=256,Dv=3,Uv=20,d0=256,f0=16,Fv=3,Ov=new A,Bv=new Qe,Lo=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new bo(1,10,null),this._boxMesh=new Wt(new mi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=Ov}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,d=c.autoClearColor,f=c.autoClearDepth,p=c.autoClearStencil,_=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,_===null&&(e.background=c.getClearColor(Bv));let g=new bo(n,s,h);return g.position.copy(a),g.update(c,e),c.autoClear=u,c.autoClearColor=d,c.autoClearDepth=f,c.autoClearStencil=p,e.background=_,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=qm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Xm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Vm,Ed(e))}_fromTexture(e,t){e.mapping===Sr||e.mapping===wo?this._setSize(e.image.length===0?Vm:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Wm(e,!1,!1),n=Math.log2(e)-Dv;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Wm(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Sr||e.mapping===wo?(this._cubemapMaterial===null&&(this._cubemapMaterial=qm()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Xm()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=zv(),this._integrationMaterial=Hv());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/f0);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-Fv)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let c=a>0?Math.log2(t)+.5*Math.log2(6/(d0*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=kv());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function Wm(i,e,t){return new Qa(i,{minFilter:gi,generateMipmaps:e,type:Ii,colorSpace:Vn,depthBuffer:t})}function ec(i,e,t){return new Hi({name:i,uniforms:e,vertexShader:wt.cube_vert,fragmentShader:t,side:Tn,blending:vr,depthTest:!1,depthWrite:!1})}function zv(){return ec("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${d0}u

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
	`)}function Hv(){return ec("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:f0}},`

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
	`)}function kv(){return ec("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Uv}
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
	`)}function Xm(){return ec("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function qm(){return ec("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Gv(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Dl||f===Ul)if(e.has(d)){let p=e.get(d).texture;return a(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let _=new Qa(p.height);return _.fromEquirectangularTexture(i,d),e.set(d,_),d.addEventListener("dispose",l),a(_.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===Dl||f===Ul,_=f===Sr||f===wo;if(p||_){let g=t.get(d),m=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return n===null&&(n=new Lo(i)),g=p?n.fromEquirectangular(d,g):n.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),g.texture;if(g!==void 0)return g.texture;{let M=d.image;return p&&M&&M.height>0||_&&M&&c(M)?(n===null&&(n=new Lo(i)),g=p?n.fromEquirectangular(d):n.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),d.addEventListener("dispose",h),g.texture):null}}}return d}function a(d,f){return f===Dl?d.mapping=Sr:f===Ul&&(d.mapping=wo),d}function c(d){let f=0,p=6;for(let _=0;_<p;_++)d[_]!==void 0&&f++;return f===p}function l(d){let f=d.target;f.removeEventListener("dispose",l);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function Vv(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&cr("WebGLRenderer: "+n+" extension not supported."),s}}}function Wv(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){c(p.target)}function c(p){p.index!==null&&e.remove(p.index);for(let g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let _=r.get(p);_&&(e.remove(_),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function l(p,_){return s[_.id]!==void 0||(_.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),t.memory.geometries++),_}function h(p){let _=p.attributes;for(let g in _)e.update(_[g],i.ARRAY_BUFFER)}function u(p){let _=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let M=_!==null?_.array.length:g.array.length/3-1,x=g.count>=65535?ua:ha,v=new x(Math.ceil(M/3)*6,1),w=v.array;if(_!==null){let y=_.array;m=_.version;for(let S=0,P=0;S<M;S+=3){let R=y[S+0],N=y[S+1],G=y[S+2];w[P++]=R,w[P++]=N,w[P++]=N,w[P++]=G,w[P++]=G,w[P++]=R}}else{m=g.version;for(let y=0,S=0;y<M;y+=3){let P=y+0,R=y+1,N=y+2;w[S++]=P,w[S++]=R,w[S++]=R,w[S++]=N,w[S++]=N,w[S++]=P}}v.version=m;let b=r.get(p);b&&e.remove(b),r.set(p,v)}function d(p){let _=r.get(p);if(_){let g=p.index;g!==null&&_.version<g.version&&u(p)}else u(p);return r.get(p)}function f(){for(let p in s){let _=s[p].deref();_!==void 0&&c(_)}}return{get:l,update:h,getWireframeAttribute:d,dispose:f}}function Xv(i,e,t){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function c(u,d){i.drawElements(n,d,r,u*o),t.update(d,n,1)}function l(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*o,f),t.update(d,n,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let _=0;for(let g=0;g<f;g++)_+=d[g];t.update(_,n,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function qv(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:dt("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Yv(i,e,t){let n=new WeakMap,s=new kt;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let P=function(){y.dispose(),n.delete(a),a.removeEventListener("dispose",P)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],x=0;f===!0&&(x=1),p===!0&&(x=2),_===!0&&(x=3);let v=a.attributes.position.count*x,w=1;v>e.maxTextureSize&&(w=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let b=new Float32Array(v*w*4*u),y=new la(b,v,w,u);y.type=ci,y.needsUpdate=!0;let S=x*4;for(let R=0;R<u;R++){let N=g[R],G=m[R],Y=M[R],U=v*w*4*R;for(let B=0;B<N.count;B++){let X=B*S;f===!0&&(s.fromBufferAttribute(N,B),b[U+X+0]=s.x,b[U+X+1]=s.y,b[U+X+2]=s.z,b[U+X+3]=0),p===!0&&(s.fromBufferAttribute(G,B),b[U+X+4]=s.x,b[U+X+5]=s.y,b[U+X+6]=s.z,b[U+X+7]=0),_===!0&&(s.fromBufferAttribute(Y,B),b[U+X+8]=s.x,b[U+X+9]=s.y,b[U+X+10]=s.z,b[U+X+11]=Y.itemSize===4?s.w:1)}}d={count:u,texture:y,size:new pe(v,w)},n.set(a,d),a.addEventListener("dispose",P)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let _=0;_<l.length;_++)f+=l[_];let p=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",p),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Kv(i,e,t,n,s){let r=new WeakMap;function o(l){let h=s.render.frame,u=l.geometry,d=e.get(l,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function a(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var Zv={[sd]:"LINEAR_TONE_MAPPING",[rd]:"REINHARD_TONE_MAPPING",[od]:"CINEON_TONE_MAPPING",[ad]:"ACES_FILMIC_TONE_MAPPING",[ld]:"AGX_TONE_MAPPING",[Ga]:"NEUTRAL_TONE_MAPPING",[cd]:"CUSTOM_TONE_MAPPING"};function Jv(i,e,t,n,s,r){let o=new oi(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,h=new Dt;h.setAttribute("position",new ft([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ft([0,2,0,0,2,0],2));let u=new Ml({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Wt(h,u),f=new xr(-1,1,1,-1,0,1),p=null,_=null,g=!1,m,M=null,x=[],v=!1;this.setSize=function(w,b){o.setSize(w,b),a!==null&&a.setSize(w,b),c!==null&&c.setSize(w,b);for(let y=0;y<x.length;y++){let S=x[y];S.setSize&&S.setSize(w,b)}},this.setEffects=function(w){x=w,v=x.length>0&&x[0].isRenderPass===!0;let b=o.width,y=o.height;x.length>0&&a===null&&(a=new oi(b,y,{type:Ii,depthBuffer:!1,stencilBuffer:!1}),c=new oi(b,y,{type:Ii,depthBuffer:!1,stencilBuffer:!1}));let S=s===!0&&x.some(P=>P.needsDepthTexture===!0);S!==(o.depthTexture!==null)&&(S===!0&&l===null&&(l=new hs(b,y),r===!0&&(l.format=gs,l.type=Er)),o.dispose(),o.depthTexture=S?l:null,o.resolveDepthBuffer=S,o.storeMultisampledDepthBuffer=S);for(let P=0;P<x.length;P++){let R=x[P];R.setSize&&R.setSize(b,y),S&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(l)}},this.begin=function(w,b){if(g||w.toneMapping===Xi&&x.length===0)return!1;if(M=b,b!==null){let y=b.width,S=b.height;(o.width!==y||o.height!==S)&&this.setSize(y,S)}return v===!1&&w.setRenderTarget(o),m=w.toneMapping,w.toneMapping=Xi,!0},this.hasRenderPass=function(){return v},this.end=function(w,b){w.toneMapping=m,g=!0;let y=o,S=a;for(let P=0;P<x.length;P++){let R=x[P];R.enabled!==!1&&(R.render(w,S,y,b),R.needsSwap!==!1&&(y=S,S=S===a?c:a))}if(p!==w.outputColorSpace||_!==w.toneMapping){p=w.outputColorSpace,_=w.toneMapping,u.defines={},Ct.getTransfer(p)===zt&&(u.defines.SRGB_TRANSFER="");let P=Zv[_];P&&(u.defines[P]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=y.texture,w.setRenderTarget(M),w.render(d,f),M=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var p0=new pn,m0=new hs(1,1),g0=new ya(1),_0=new la,x0=new dl,y0=new xa,Ym=[],Km=[],Zm=new Float32Array(16),Jm=new Float32Array(9),$m=new Float32Array(4);function No(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Ym[s];if(r===void 0&&(r=new Float32Array(s),Ym[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function gn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function _n(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Eh(i,e){let t=Km[e];t===void 0&&(t=new Int32Array(e),Km[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function $v(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function jv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gn(t,e))return;i.uniform2fv(this.addr,e),_n(t,e)}}function Qv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(gn(t,e))return;i.uniform3fv(this.addr,e),_n(t,e)}}function eM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gn(t,e))return;i.uniform4fv(this.addr,e),_n(t,e)}}function tM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(gn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),_n(t,e)}else{if(gn(t,n))return;$m.set(n),i.uniformMatrix2fv(this.addr,!1,$m),_n(t,n)}}function nM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(gn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),_n(t,e)}else{if(gn(t,n))return;Jm.set(n),i.uniformMatrix3fv(this.addr,!1,Jm),_n(t,n)}}function iM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(gn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),_n(t,e)}else{if(gn(t,n))return;Zm.set(n),i.uniformMatrix4fv(this.addr,!1,Zm),_n(t,n)}}function sM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function rM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gn(t,e))return;i.uniform2iv(this.addr,e),_n(t,e)}}function oM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(gn(t,e))return;i.uniform3iv(this.addr,e),_n(t,e)}}function aM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gn(t,e))return;i.uniform4iv(this.addr,e),_n(t,e)}}function cM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function lM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gn(t,e))return;i.uniform2uiv(this.addr,e),_n(t,e)}}function hM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(gn(t,e))return;i.uniform3uiv(this.addr,e),_n(t,e)}}function uM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gn(t,e))return;i.uniform4uiv(this.addr,e),_n(t,e)}}function Th(i){return i.version===0&&(i.compareFunction=vd,i.needsUpdate=!0),i}function dM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Th(m0):r=p0,t.setTexture2D(e||r,s)}function fM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||x0,s)}function pM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Th(g0):r=y0,t.setTextureCube(e||r,s)}function mM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||_0,s)}function gM(i){switch(i){case 5126:return $v;case 35664:return jv;case 35665:return Qv;case 35666:return eM;case 35674:return tM;case 35675:return nM;case 35676:return iM;case 5124:case 35670:return sM;case 35667:case 35671:return rM;case 35668:case 35672:return oM;case 35669:case 35673:return aM;case 5125:return cM;case 36294:return lM;case 36295:return hM;case 36296:return uM;case 35678:case 36198:case 36298:case 36306:case 35682:return dM;case 35679:case 36299:case 36307:return fM;case 35680:case 36300:case 36308:case 36293:return pM;case 36289:case 36303:case 36311:case 36292:return mM}}function _M(i,e){i.uniform1fv(this.addr,e)}function xM(i,e){let t=No(e,this.size,2);i.uniform2fv(this.addr,t)}function yM(i,e){let t=No(e,this.size,3);i.uniform3fv(this.addr,t)}function vM(i,e){let t=No(e,this.size,4);i.uniform4fv(this.addr,t)}function MM(i,e){let t=No(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function SM(i,e){let t=No(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function bM(i,e){let t=No(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function EM(i,e){i.uniform1iv(this.addr,e)}function TM(i,e){i.uniform2iv(this.addr,e)}function wM(i,e){i.uniform3iv(this.addr,e)}function AM(i,e){i.uniform4iv(this.addr,e)}function RM(i,e){i.uniform1uiv(this.addr,e)}function CM(i,e){i.uniform2uiv(this.addr,e)}function IM(i,e){i.uniform3uiv(this.addr,e)}function PM(i,e){i.uniform4uiv(this.addr,e)}function LM(i,e,t){let n=this.cache,s=e.length,r=Eh(t,s);gn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Th(m0):o=p0;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function NM(i,e,t){let n=this.cache,s=e.length,r=Eh(t,s);gn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||x0,r[o])}function DM(i,e,t){let n=this.cache,s=e.length,r=Eh(t,s);gn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Th(g0):o=y0;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function UM(i,e,t){let n=this.cache,s=e.length,r=Eh(t,s);gn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||_0,r[o])}function FM(i){switch(i){case 5126:return _M;case 35664:return xM;case 35665:return yM;case 35666:return vM;case 35674:return MM;case 35675:return SM;case 35676:return bM;case 5124:case 35670:return EM;case 35667:case 35671:return TM;case 35668:case 35672:return wM;case 35669:case 35673:return AM;case 5125:return RM;case 36294:return CM;case 36295:return IM;case 36296:return PM;case 35678:case 36198:case 36298:case 36306:case 35682:return LM;case 35679:case 36299:case 36307:return NM;case 35680:case 36300:case 36308:case 36293:return DM;case 36289:case 36303:case 36311:case 36292:return UM}}var zd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=gM(t.type)}},Hd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=FM(t.type)}},kd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Od=/(\w+)(\])?(\[|\.)?/g;function jm(i,e){i.seq.push(e),i.map[e.id]=e}function OM(i,e,t){let n=i.name,s=n.length;for(Od.lastIndex=0;;){let r=Od.exec(n),o=Od.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){jm(t,l===void 0?new zd(a,i,e):new Hd(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new kd(a),jm(t,u)),t=u}}}var Po=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),c=e.getUniformLocation(t,a.name);OM(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Qm(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var BM=37297,zM=0;function HM(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var e0=new yt;function kM(i){Ct._getMatrix(e0,Ct.workingColorSpace,i);let e=`mat3( ${e0.elements.map(t=>t.toFixed(4))} )`;switch(Ct.getTransfer(i)){case aa:return[e,"LinearTransferOETF"];case zt:return[e,"sRGBTransferOETF"];default:return tt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function t0(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+HM(i.getShaderSource(e),a)}else return r}function GM(i,e){let t=kM(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var VM={[sd]:"Linear",[rd]:"Reinhard",[od]:"Cineon",[ad]:"ACESFilmic",[ld]:"AgX",[Ga]:"Neutral",[cd]:"Custom"};function WM(i,e){let t=VM[e];return t===void 0?(tt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Sh=new A;function XM(){Ct.getLuminanceCoefficients(Sh);let i=Sh.x.toFixed(4),e=Sh.y.toFixed(4),t=Sh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function qM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ja).join(`
`)}function YM(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function KM(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function ja(i){return i!==""}function n0(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function i0(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var ZM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Gd(i){return i.replace(ZM,JM)}function JM(i,e){let t=wt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Gd(t)}var $M=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function s0(i){return i.replace($M,jM)}function jM(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function r0(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var QM={[Ha]:"SHADOWMAP_TYPE_PCF",[Eo]:"SHADOWMAP_TYPE_VSM"};function eS(i){return QM[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var tS={[wo]:"ENVMAP_MODE_REFRACTION"};function nS(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":tS[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var iS={[Nl]:"ENVMAP_BLENDING_MULTIPLY",[xm]:"ENVMAP_BLENDING_MIX",[ym]:"ENVMAP_BLENDING_ADD"};function sS(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":iS[i.combine]||"ENVMAP_BLENDING_NONE"}function rS(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=eS(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=nS(t),u=sS(t),d=qM(t),f=YM(r),p=s.createProgram(),_,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(ja).join(`
`),_.length>0&&(_+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(ja).join(`
`),g.length>0&&(g+=`
`)):(_=[r0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ja).join(`
`),g=[r0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Xi?"#define TONE_MAPPING":"",t.toneMapping!==Xi?wt.tonemapping_pars_fragment:"",t.toneMapping!==Xi?WM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",wt.colorspace_pars_fragment,GM("linearToOutputTexel",t.outputColorSpace),XM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ja).join(`
`)),o=Gd(o),o=n0(o,t),o=i0(o,t),a=Gd(a),a=n0(a,t),a=i0(a,t),o=s0(o),a=s0(a),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["#define varying in",t.glslVersion===Sd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Sd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let M=m+_+o,x=m+g+a,v=Qm(s,s.VERTEX_SHADER,M),w=Qm(s,s.FRAGMENT_SHADER,x);s.attachShader(p,v),s.attachShader(p,w),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function b(R){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(p)||"",G=s.getShaderInfoLog(v)||"",Y=s.getShaderInfoLog(w)||"",U=N.trim(),B=G.trim(),X=Y.trim(),I=!0,q=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(I=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,v,w);else{let z=t0(s,v,"vertex"),V=t0(s,w,"fragment");dt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+U+`
`+z+`
`+V)}else U!==""?tt("WebGLProgram: Program Info Log:",U):(B===""||X==="")&&(q=!1);q&&(R.diagnostics={runnable:I,programLog:U,vertexShader:{log:B,prefix:_},fragmentShader:{log:X,prefix:g}})}s.deleteShader(v),s.deleteShader(w),y=new Po(s,p),S=KM(s,p)}let y;this.getUniforms=function(){return y===void 0&&b(this),y};let S;this.getAttributes=function(){return S===void 0&&b(this),S};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(p,BM)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=zM++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=v,this.fragmentShader=w,this}var oS=0,Vd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Wd(e),t.set(e,n)),n}},Wd=class{constructor(e){this.id=oS++,this.code=e,this.usedTimes=0}};function aS(i){return i===Hs||i===Ya||i===Ka}function cS(i,e,t,n,s,r){let o=new co,a=new Vd,c=new Set,l=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(y){return c.add(y),y===0?"uv":`uv${y}`}function p(y,S,P,R,N,G){let Y=R.fog,U=N.geometry,B=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?R.environment:null,X=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,I=e.get(y.envMap||B,X),q=d[y.type],z=n.precision;y.precision!==null&&(z=n.getMaxPrecision(y.precision),z!==y.precision&&tt("WebGLProgram.getParameters:",y.precision,"not supported, using",z,"instead."));let V=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,D=V!==void 0?V.length:0,Z=0;U.morphAttributes.position!==void 0&&(Z=1),U.morphAttributes.normal!==void 0&&(Z=2),U.morphAttributes.color!==void 0&&(Z=3);let ie,O,ee,fe;if(q){let Be=Yi[q];ie=Be.vertexShader,O=Be.fragmentShader}else{ie=y.vertexShader,O=y.fragmentShader;let Be=a.getVertexShaderStage(y),Nt=a.getFragmentShaderStage(y);a.update(y,Be,Nt),ee=Be.id,fe=Nt.id}let Ue=i.getRenderTarget(),de=i.state.buffers.depth.getReversed(),Ie=N.isInstancedMesh===!0,_t=N.isBatchedMesh===!0,We=!!y.map,at=!!y.matcap,ct=!!I,he=ct&&I.isPMREMTexture===!0,Me=!!y.aoMap,ge=!!y.lightMap,Oe=!!y.bumpMap&&y.wireframe===!1,Ce=!!y.normalMap,ot=!!y.displacementMap,Ze=!!y.emissiveMap,lt=!!y.metalnessMap,At=!!y.roughnessMap,Ut=y.anisotropy>0,k=y.clearcoat>0,sn=y.diffuseRoughness>0,Rt=y.dispersion>0,Lt=y.retroreflectivity>0,Pe=y.iridescence>0,Jt=y.sheen>0,rt=y.transmission>0,ut=Ut&&!!y.anisotropyMap,C=k&&!!y.clearcoatMap,E=k&&!!y.clearcoatNormalMap,J=k&&!!y.clearcoatRoughnessMap,me=sn&&!!y.diffuseRoughnessMap,ue=Pe&&!!y.iridescenceMap,Re=Pe&&!!y.iridescenceThicknessMap,Le=Jt&&!!y.sheenColorMap,ae=Jt&&!!y.sheenRoughnessMap,ce=!!y.specularMap,Se=!!y.specularColorMap,F=!!y.specularIntensityMap,le=rt&&!!y.transmissionMap,oe=rt&&!!y.thicknessMap,Ee=!!y.gradientMap,ye=!!y.alphaMap,Te=y.alphaTest>0,Je=!!y.alphaHash,bt=!!y.extensions,_e=Xi;y.toneMapped&&(Ue===null||Ue.isXRRenderTarget===!0)&&(_e=i.toneMapping);let st=he?I.isCompressedCubeTexture?I.image[0].mipmaps:I.mipmaps:null,xt={shaderID:q,shaderType:y.type,shaderName:y.name,vertexShader:ie,fragmentShader:O,defines:y.defines,customVertexShaderID:ee,customFragmentShaderID:fe,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:z,batching:_t,batchingColor:_t&&N._colorsTexture!==null,instancing:Ie,instancingColor:Ie&&N.instanceColor!==null,instancingMorph:Ie&&N.morphTexture!==null,outputColorSpace:Ue===null?i.outputColorSpace:Ue.isXRRenderTarget===!0?Ue.texture.colorSpace:Ct.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:We,matcap:at,envMap:ct,envMapMode:ct&&I.mapping,envMapPMREM:he,envMapMaxLod:he?st.length-1:null,envMapSize:he?st[0].width:null,aoMap:Me,lightMap:ge,bumpMap:Oe,normalMap:Ce,displacementMap:ot,emissiveMap:Ze,normalMapObjectSpace:Ce&&y.normalMapType===bm,normalMapTangentSpace:Ce&&y.normalMapType===Ja,packedNormalMap:Ce&&y.normalMapType===Ja&&aS(y.normalMap.format),metalnessMap:lt,roughnessMap:At,anisotropy:Ut,anisotropyMap:ut,clearcoat:k,clearcoatMap:C,clearcoatNormalMap:E,clearcoatRoughnessMap:J,diffuseRoughness:sn,diffuseRoughnessMap:me,dispersion:Rt,retroreflection:Lt,iridescence:Pe,iridescenceMap:ue,iridescenceThicknessMap:Re,sheen:Jt,sheenColorMap:Le,sheenRoughnessMap:ae,specularMap:ce,specularColorMap:Se,specularIntensityMap:F,transmission:rt,transmissionMap:le,thicknessMap:oe,gradientMap:Ee,opaque:y.transparent===!1&&y.blending===To&&y.alphaToCoverage===!1,alphaMap:ye,alphaTest:Te,alphaHash:Je,combine:y.combine,mapUv:We&&f(y.map.channel),aoMapUv:Me&&f(y.aoMap.channel),lightMapUv:ge&&f(y.lightMap.channel),bumpMapUv:Oe&&f(y.bumpMap.channel),normalMapUv:Ce&&f(y.normalMap.channel),displacementMapUv:ot&&f(y.displacementMap.channel),emissiveMapUv:Ze&&f(y.emissiveMap.channel),metalnessMapUv:lt&&f(y.metalnessMap.channel),roughnessMapUv:At&&f(y.roughnessMap.channel),anisotropyMapUv:ut&&f(y.anisotropyMap.channel),clearcoatMapUv:C&&f(y.clearcoatMap.channel),clearcoatNormalMapUv:E&&f(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&f(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:me&&f(y.diffuseRoughnessMap.channel),iridescenceMapUv:ue&&f(y.iridescenceMap.channel),iridescenceThicknessMapUv:Re&&f(y.iridescenceThicknessMap.channel),sheenColorMapUv:Le&&f(y.sheenColorMap.channel),sheenRoughnessMapUv:ae&&f(y.sheenRoughnessMap.channel),specularMapUv:ce&&f(y.specularMap.channel),specularColorMapUv:Se&&f(y.specularColorMap.channel),specularIntensityMapUv:F&&f(y.specularIntensityMap.channel),transmissionMapUv:le&&f(y.transmissionMap.channel),thicknessMapUv:oe&&f(y.thicknessMap.channel),alphaMapUv:ye&&f(y.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(Ce||Ut),vertexNormals:!!U.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!U.attributes.uv&&(We||ye),fog:!!Y,useFog:y.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||U.attributes.normal===void 0&&Ce===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:de,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:D,morphTextureStride:Z,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:G.filter(Be=>Be.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:_e,decodeVideoTexture:We&&y.map.isVideoTexture===!0&&Ct.getTransfer(y.map.colorSpace)===zt,decodeVideoTextureEmissive:Ze&&y.emissiveMap.isVideoTexture===!0&&Ct.getTransfer(y.emissiveMap.colorSpace)===zt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===on,flipSided:y.side===Tn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:bt&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(bt&&y.extensions.multiDraw===!0||_t)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return xt.vertexUv1s=c.has(1),xt.vertexUv2s=c.has(2),xt.vertexUv3s=c.has(3),c.clear(),xt}function _(y){let S=[];if(y.shaderID?S.push(y.shaderID):(S.push(y.customVertexShaderID),S.push(y.customFragmentShaderID)),y.defines!==void 0)for(let P in y.defines)S.push(P),S.push(y.defines[P]);return y.isRawShaderMaterial===!1&&(g(S,y),m(S,y),S.push(i.outputColorSpace)),S.push(y.customProgramCacheKey),S.join()}function g(y,S){y.push(S.precision),y.push(S.outputColorSpace),y.push(S.envMapMode),y.push(S.envMapPMREM),y.push(S.envMapMaxLod),y.push(S.envMapSize),y.push(S.mapUv),y.push(S.alphaMapUv),y.push(S.lightMapUv),y.push(S.aoMapUv),y.push(S.bumpMapUv),y.push(S.normalMapUv),y.push(S.displacementMapUv),y.push(S.emissiveMapUv),y.push(S.metalnessMapUv),y.push(S.roughnessMapUv),y.push(S.anisotropyMapUv),y.push(S.clearcoatMapUv),y.push(S.clearcoatNormalMapUv),y.push(S.clearcoatRoughnessMapUv),y.push(S.diffuseRoughnessMapUv),y.push(S.iridescenceMapUv),y.push(S.iridescenceThicknessMapUv),y.push(S.sheenColorMapUv),y.push(S.sheenRoughnessMapUv),y.push(S.specularMapUv),y.push(S.specularColorMapUv),y.push(S.specularIntensityMapUv),y.push(S.transmissionMapUv),y.push(S.thicknessMapUv),y.push(S.combine),y.push(S.fogExp2),y.push(S.sizeAttenuation),y.push(S.morphTargetsCount),y.push(S.numSunLights),y.push(S.numDirLights),y.push(S.numPointLights),y.push(S.numSpotLights),y.push(S.numSpotLightMaps),y.push(S.numHemiLights),y.push(S.numRectAreaLights),y.push(S.numSunLightShadows),y.push(S.numDirLightShadows),y.push(S.numPointLightShadows),y.push(S.numSpotLightShadows),y.push(S.numSpotLightShadowsWithMaps),y.push(S.numLightProbes),y.push(S.numLightProbeGrids),y.push(S.shadowMapType),y.push(S.toneMapping),y.push(S.numClippingPlanes),y.push(S.numClipIntersection),y.push(S.depthPacking)}function m(y,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),y.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),y.push(o.mask)}function M(y){let S=d[y.type],P;if(S){let R=Yi[S];P=Hm.clone(R.uniforms)}else P=y.uniforms;return P}function x(y,S){let P=h.get(S);return P!==void 0?++P.usedTimes:(P=new rS(i,S,y,s),l.push(P),h.set(S,P)),P}function v(y){if(--y.usedTimes===0){let S=l.indexOf(y);l[S]=l[l.length-1],l.pop(),h.delete(y.cacheKey),y.destroy()}}function w(y){a.remove(y)}function b(){a.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:M,acquireProgram:x,releaseProgram:v,releaseShaderCache:w,programs:l,dispose:b}}function lS(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function hS(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function o0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function a0(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,p,_,g,m){let M=i[e];return M===void 0?(M={id:d.id,object:d,geometry:f,material:p,materialVariant:o(d),groupOrder:_,renderOrder:d.renderOrder,z:g,group:m},i[e]=M):(M.id=d.id,M.object=d,M.geometry=f,M.material=p,M.materialVariant=o(d),M.groupOrder=_,M.renderOrder=d.renderOrder,M.z=g,M.group=m),e++,M}function c(d,f,p,_,g,m,M){M.reversedDepth===!0&&(g=-g);let x=a(d,f,p,_,g,m);p.transmission>0?n.push(x):p.transparent===!0?s.push(x):t.push(x)}function l(d,f,p,_,g,m){let M=a(d,f,p,_,g,m);p.transmission>0?n.unshift(M):p.transparent===!0?s.unshift(M):t.unshift(M)}function h(d,f){t.length>1&&t.sort(d||hS),n.length>1&&n.sort(f||o0),s.length>1&&s.sort(f||o0)}function u(){for(let d=e,f=i.length;d<f;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:u,sort:h}}function uS(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new a0,i.set(n,[o])):s>=r.length?(o=new a0,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function dS(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new A,color:new Qe};break;case"SpotLight":t={position:new A,direction:new A,color:new Qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new A,color:new Qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new A,skyColor:new Qe,groundColor:new Qe};break;case"RectAreaLight":t={color:new Qe,position:new A,halfWidth:new A,halfHeight:new A};break}return i[e.id]=t,t}}}function fS(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var pS=0;function mS(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function gS(i){let e=new dS,t=fS(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new A);let s=new A,r=new He,o=new He;function a(l){let h=0,u=0,d=0;for(let G=0;G<9;G++)n.probe[G].set(0,0,0);let f=0,p=0,_=0,g=0,m=0,M=0,x=0,v=0,w=0,b=0,y=0,S=0,P=0,R=0;l.sort(mS);for(let G=0,Y=l.length;G<Y;G++){let U=l[G],B=U.color,X=U.intensity,I=U.distance,q=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===Hs?q=U.shadow.map.texture:q=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)h+=B.r*X,u+=B.g*X,d+=B.b*X;else if(U.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(U.sh.coefficients[z],X);R++}else if(U.isSunLight){let z=e.get(U);if(z.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let V=U.shadow,D=t.get(U);D.shadowIntensity=V.intensity,D.shadowBias=V.bias,D.shadowNormalBias=V.normalBias,D.shadowRadius=V.radius,D.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),n.sunShadow[p]=D,n.sunShadowMap[p]=q;let Z=V.getViewportCount();for(let ie=0;ie<Z;ie++)n.sunShadowMatrix[_+ie]=V.getMatrix(ie),n.sunShadowCascade[_+ie]=V._cascadeData[ie];_+=Z,p++}n.sun[f]=z,f++}else if(U.isDirectionalLight){let z=e.get(U);if(z.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let V=U.shadow,D=t.get(U);D.shadowIntensity=V.intensity,D.shadowBias=V.bias,D.shadowNormalBias=V.normalBias,D.shadowRadius=V.radius,D.shadowMapSize=V.mapSize,n.directionalShadow[g]=D,n.directionalShadowMap[g]=q,n.directionalShadowMatrix[g]=U.shadow.matrix,w++}n.directional[g]=z,g++}else if(U.isSpotLight){let z=e.get(U);z.position.setFromMatrixPosition(U.matrixWorld),z.color.copy(B).multiplyScalar(X),z.distance=I,z.coneCos=Math.cos(U.angle),z.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),z.decay=U.decay,n.spot[M]=z;let V=U.shadow;if(U.map&&(n.spotLightMap[S]=U.map,S++,V.updateMatrices(U),U.castShadow&&P++),n.spotLightMatrix[M]=V.matrix,U.castShadow){let D=t.get(U);D.shadowIntensity=V.intensity,D.shadowBias=V.bias,D.shadowNormalBias=V.normalBias,D.shadowRadius=V.radius,D.shadowMapSize=V.mapSize,n.spotShadow[M]=D,n.spotShadowMap[M]=q,y++}M++}else if(U.isRectAreaLight){let z=e.get(U);z.color.copy(B).multiplyScalar(X),z.halfWidth.set(U.width*.5,0,0),z.halfHeight.set(0,U.height*.5,0),n.rectArea[x]=z,x++}else if(U.isPointLight){let z=e.get(U);if(z.color.copy(U.color).multiplyScalar(U.intensity),z.distance=U.distance,z.decay=U.decay,U.castShadow){let V=U.shadow,D=t.get(U);D.shadowIntensity=V.intensity,D.shadowBias=V.bias,D.shadowNormalBias=V.normalBias,D.shadowRadius=V.radius,D.shadowMapSize=V.mapSize,D.shadowCameraNear=V.camera.near,D.shadowCameraFar=V.camera.far,n.pointShadow[m]=D,n.pointShadowMap[m]=q,n.pointShadowMatrix[m]=U.shadow.matrix,b++}n.point[m]=z,m++}else if(U.isHemisphereLight){let z=e.get(U);z.skyColor.copy(U.color).multiplyScalar(X),z.groundColor.copy(U.groundColor).multiplyScalar(X),n.hemi[v]=z,v++}}x>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ke.LTC_FLOAT_1,n.rectAreaLTC2=ke.LTC_FLOAT_2):(n.rectAreaLTC1=ke.LTC_HALF_1,n.rectAreaLTC2=ke.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let N=n.hash;(N.sunLength!==f||N.directionalLength!==g||N.pointLength!==m||N.spotLength!==M||N.rectAreaLength!==x||N.hemiLength!==v||N.numSunShadows!==p||N.numDirectionalShadows!==w||N.numPointShadows!==b||N.numSpotShadows!==y||N.numSpotMaps!==S||N.numLightProbes!==R)&&(n.sun.length=f,n.directional.length=g,n.spot.length=M,n.rectArea.length=x,n.point.length=m,n.hemi.length=v,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=y,n.spotShadowMap.length=y,n.spotLightMatrix.length=y+S-P,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=P,n.numLightProbes=R,N.sunLength=f,N.directionalLength=g,N.pointLength=m,N.spotLength=M,N.rectAreaLength=x,N.hemiLength=v,N.numSunShadows=p,N.numDirectionalShadows=w,N.numPointShadows=b,N.numSpotShadows=y,N.numSpotMaps=S,N.numLightProbes=R,n.version=pS++)}function c(l,h){let u=0,d=0,f=0,p=0,_=0,g=0,m=h.matrixWorldInverse;for(let M=0,x=l.length;M<x;M++){let v=l[M];if(v.isSunLight){let w=n.sun[u];w.direction.setFromMatrixPosition(v.matrixWorld),w.direction.transformDirection(m),u++}else if(v.isDirectionalLight){let w=n.directional[d];w.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),d++}else if(v.isSpotLight){let w=n.spot[p];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(m),w.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),p++}else if(v.isRectAreaLight){let w=n.rectArea[_];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(m),o.identity(),r.copy(v.matrixWorld),r.premultiply(m),o.extractRotation(r),w.halfWidth.set(v.width*.5,0,0),w.halfHeight.set(0,v.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),_++}else if(v.isPointLight){let w=n.point[f];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(m),f++}else if(v.isHemisphereLight){let w=n.hemi[g];w.direction.setFromMatrixPosition(v.matrixWorld),w.direction.transformDirection(m),g++}}}return{setup:a,setupView:c,state:n}}function c0(i){let e=new gS(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):t.push(u)}function a(u){n.push(u)}function c(){e.setup(t),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function l(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function _S(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new c0(i),e.set(s,[a])):r>=o.length?(a=new c0(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var xS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,yS=`uniform sampler2D shadow_pass;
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
}`,vS=[new A(1,0,0),new A(-1,0,0),new A(0,1,0),new A(0,-1,0),new A(0,0,1),new A(0,0,-1)],MS=[new A(0,-1,0),new A(0,-1,0),new A(0,0,1),new A(0,0,-1),new A(0,-1,0),new A(0,-1,0)],l0=new He,$a=new A,Bd=new A;function SS(i,e,t){let n=new Us,s=new pe,r=new pe,o=new kt,a=new Sl,c=new bl,l={},h=t.maxTextureSize,u={[Wi]:Tn,[Tn]:Wi,[on]:on},d=new Hi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pe},radius:{value:4}},vertexShader:xS,fragmentShader:yS}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new Dt;p.setAttribute("position",new Qt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Wt(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ha;let m=this.type;this.render=function(b,y,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;this.type===Qp&&(tt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ha);let P=i.getRenderTarget(),R=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),G=i.state;G.setBlending(vr),G.buffers.depth.getReversed()===!0?G.buffers.color.setClear(0,0,0,0):G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let Y=m!==this.type;Y&&y.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(B=>B.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,B=b.length;U<B;U++){let X=b[U],I=X.shadow;if(I===void 0){tt("WebGLShadowMap:",X,"has no shadow.");continue}if(I.autoUpdate===!1&&I.needsUpdate===!1)continue;s.copy(I.mapSize);let q=I.getFrameExtents();s.multiply(q),r.copy(I.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/q.x),s.x=r.x*q.x,I.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/q.y),s.y=r.y*q.y,I.mapSize.y=r.y));let z=i.state.buffers.depth.getReversed();if(I.camera._reversedDepth=z,I.map===null||Y===!0){if(I.map!==null&&(I.map.depthTexture!==null&&(I.map.depthTexture.dispose(),I.map.depthTexture=null),I.map.dispose()),this.type===Eo){if(X.isPointLight){tt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}I.map=new oi(s.x,s.y,{format:Hs,type:Ii,minFilter:fn,magFilter:fn,generateMipmaps:!1}),I.map.texture.name=X.name+".shadowMap",I.map.depthTexture=new hs(s.x,s.y,ci),I.map.depthTexture.name=X.name+".shadowMapDepth",I.map.depthTexture.format=cs,I.map.depthTexture.compareFunction=null,I.map.depthTexture.minFilter=rn,I.map.depthTexture.magFilter=rn}else X.isPointLight?(I.map=new Qa(s.x),I.map.depthTexture=new ya(s.x,Ci)):(I.map=new oi(s.x,s.y),I.map.depthTexture=new hs(s.x,s.y,Ci)),I.map.depthTexture.name=X.name+".shadowMap",I.map.depthTexture.format=cs,this.type===Ha?(I.map.depthTexture.compareFunction=z?yd:xd,I.map.depthTexture.minFilter=fn,I.map.depthTexture.magFilter=fn):(I.map.depthTexture.compareFunction=null,I.map.depthTexture.minFilter=rn,I.map.depthTexture.magFilter=rn);I.camera.updateProjectionMatrix()}I.map.isWebGLCubeRenderTarget!==!0&&(I.map.width!==s.x||I.map.height!==s.y)&&I.map.setSize(s.x,s.y);let V=I.map.isWebGLCubeRenderTarget?6:I.getViewportCount();X.isPointLight!==!0&&I.updateMatrices(X,S);let D=(I.camera.layers.mask&4294967294)!==0?I.camera.layers:S.layers;for(let Z=0;Z<V;Z++){let ie=I.getCamera(Z);if(X.isPointLight){let O=I.camera,ee=I.matrix,fe=X.distance||O.far;fe!==O.far&&(O.far=fe,O.updateProjectionMatrix()),$a.setFromMatrixPosition(X.matrixWorld),O.position.copy($a),Bd.copy(O.position),Bd.add(vS[Z]),O.up.copy(MS[Z]),O.lookAt(Bd),O.updateMatrixWorld(),ee.makeTranslation(-$a.x,-$a.y,-$a.z),l0.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),I._frustum.setFromProjectionMatrix(l0,O.coordinateSystem,O.reversedDepth)}if(I.map.isWebGLCubeRenderTarget)i.setRenderTarget(I.map,Z),i.clear();else{Z===0&&(i.setRenderTarget(I.map),i.clear());let O=I.getViewport(Z);o.set(r.x*O.x,r.y*O.y,r.x*O.z,r.y*O.w),G.viewport(o)}n=I.getFrustum(Z),v(y,S,ie,X,D,this.type)}I.isPointLightShadow!==!0&&this.type===Eo&&M(I,S),I.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(P,R,N)};function M(b,y){let S=e.update(_);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null?b.mapPass=new oi(s.x,s.y,{format:Hs,type:Ii}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),d.uniforms.shadow_pass.value=b.map.depthTexture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(y,null,S,d,_,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(y,null,S,f,_,null)}function x(b,y,S,P){let R=null,N=S.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(N!==void 0)R=N;else if(R=S.isPointLight===!0?c:a,i.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let G=R.uuid,Y=y.uuid,U=l[G];U===void 0&&(U={},l[G]=U);let B=U[Y];B===void 0&&(B=R.clone(),U[Y]=B,y.addEventListener("dispose",w)),R=B}if(R.visible=y.visible,R.wireframe=y.wireframe,P===Eo?R.side=y.shadowSide!==null?y.shadowSide:y.side:R.side=y.shadowSide!==null?y.shadowSide:u[y.side],R.alphaMap=y.alphaMap,R.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,R.map=y.map,R.clipShadows=y.clipShadows,R.clippingPlanes=y.clippingPlanes,R.clipIntersection=y.clipIntersection,R.displacementMap=y.displacementMap,R.displacementScale=y.displacementScale,R.displacementBias=y.displacementBias,R.wireframeLinewidth=y.wireframeLinewidth,R.linewidth=y.linewidth,S.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let G=i.properties.get(R);G.light=S}return R}function v(b,y,S,P,R,N){if(b.visible===!1)return;if(b.layers.test(R)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&N===Eo)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,b.matrixWorld);let U=e.update(b),B=b.material;if(Array.isArray(B)){let X=U.groups;for(let I=0,q=X.length;I<q;I++){let z=X[I],V=B[z.materialIndex];if(V&&V.visible){let D=x(b,V,P,N);b.onBeforeShadow(i,b,y,S,U,D,z),i.renderBufferDirect(S,null,U,D,b,z),b.onAfterShadow(i,b,y,S,U,D,z)}}}else if(B.visible){let X=x(b,B,P,N);b.onBeforeShadow(i,b,y,S,U,X,null),i.renderBufferDirect(S,null,U,X,b,null),b.onAfterShadow(i,b,y,S,U,X,null)}}let Y=b.children;for(let U=0,B=Y.length;U<B;U++)v(Y[U],y,S,P,R,N)}function w(b){b.target.removeEventListener("dispose",w);for(let S in l){let P=l[S],R=b.target.uuid;R in P&&(P[R].dispose(),delete P[R])}}}function bS(i,e){function t(){let F=!1,le=new kt,oe=null,Ee=new kt(0,0,0,0);return{setMask:function(ye){oe!==ye&&!F&&(i.colorMask(ye,ye,ye,ye),oe=ye)},setLocked:function(ye){F=ye},setClear:function(ye,Te,Je,bt,_e){_e===!0&&(ye*=bt,Te*=bt,Je*=bt),le.set(ye,Te,Je,bt),Ee.equals(le)===!1&&(i.clearColor(ye,Te,Je,bt),Ee.copy(le))},reset:function(){F=!1,oe=null,Ee.set(-1,0,0,0)}}}function n(){let F=!1,le=!1,oe=null,Ee=null,ye=null;return{setReversed:function(Te){if(le!==Te){let Je=e.get("EXT_clip_control");Te?Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.ZERO_TO_ONE_EXT):Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.NEGATIVE_ONE_TO_ONE_EXT),le=Te;let bt=ye;ye=null,this.setClear(bt)}},getReversed:function(){return le},setTest:function(Te){Te?de(i.DEPTH_TEST):Ie(i.DEPTH_TEST)},setMask:function(Te){oe!==Te&&!F&&(i.depthMask(Te),oe=Te)},setFunc:function(Te){if(le&&(Te=Nm[Te]),Ee!==Te){switch(Te){case il:i.depthFunc(i.NEVER);break;case sl:i.depthFunc(i.ALWAYS);break;case rl:i.depthFunc(i.LESS);break;case no:i.depthFunc(i.LEQUAL);break;case ol:i.depthFunc(i.EQUAL);break;case al:i.depthFunc(i.GEQUAL);break;case cl:i.depthFunc(i.GREATER);break;case ll:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ee=Te}},setLocked:function(Te){F=Te},setClear:function(Te){ye!==Te&&(ye=Te,le&&(Te=1-Te),i.clearDepth(Te))},reset:function(){F=!1,oe=null,Ee=null,ye=null,le=!1}}}function s(){let F=!1,le=null,oe=null,Ee=null,ye=null,Te=null,Je=null,bt=null,_e=null;return{setTest:function(st){F||(st?de(i.STENCIL_TEST):Ie(i.STENCIL_TEST))},setMask:function(st){le!==st&&!F&&(i.stencilMask(st),le=st)},setFunc:function(st,xt,Be){(oe!==st||Ee!==xt||ye!==Be)&&(i.stencilFunc(st,xt,Be),oe=st,Ee=xt,ye=Be)},setOp:function(st,xt,Be){(Te!==st||Je!==xt||bt!==Be)&&(i.stencilOp(st,xt,Be),Te=st,Je=xt,bt=Be)},setLocked:function(st){F=st},setClear:function(st){_e!==st&&(i.clearStencil(st),_e=st)},reset:function(){F=!1,le=null,oe=null,Ee=null,ye=null,Te=null,Je=null,bt=null,_e=null}}}let r=new t,o=new n,a=new s,c={},l=new WeakMap,h={},u={},d={},f=new WeakMap,p=[],_=null,g=!1,m=null,M=null,x=null,v=null,w=null,b=null,y=null,S=new Qe(0,0,0),P=0,R=!1,N=null,G=null,Y=null,U=null,B=null,X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),I=!1,q=0,z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(z)[1]),I=q>=1):z.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),I=q>=2);let V=null,D={},Z=i.getParameter(i.SCISSOR_BOX),ie=i.getParameter(i.VIEWPORT),O=new kt().fromArray(Z),ee=new kt().fromArray(ie);function fe(F,le,oe,Ee){let ye=new Uint8Array(4),Te=i.createTexture();i.bindTexture(F,Te),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Je=0;Je<oe;Je++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(le,0,i.RGBA,1,1,Ee,0,i.RGBA,i.UNSIGNED_BYTE,ye):i.texImage2D(le+Je,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ye);return Te}let Ue={};Ue[i.TEXTURE_2D]=fe(i.TEXTURE_2D,i.TEXTURE_2D,1),Ue[i.TEXTURE_CUBE_MAP]=fe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ue[i.TEXTURE_2D_ARRAY]=fe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ue[i.TEXTURE_3D]=fe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),de(i.DEPTH_TEST),o.setFunc(no),Oe(!1),Ce(Qu),de(i.CULL_FACE),Me(vr);function de(F){h[F]!==!0&&(i.enable(F),h[F]=!0)}function Ie(F){h[F]!==!1&&(i.disable(F),h[F]=!1)}function _t(F,le){return d[F]!==le?(i.bindFramebuffer(F,le),d[F]=le,F===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=le),F===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=le),!0):!1}function We(F,le){let oe=p,Ee=!1;if(F){oe=f.get(le),oe===void 0&&(oe=[],f.set(le,oe));let ye=F.textures;if(oe.length!==ye.length||oe[0]!==i.COLOR_ATTACHMENT0){for(let Te=0,Je=ye.length;Te<Je;Te++)oe[Te]=i.COLOR_ATTACHMENT0+Te;oe.length=ye.length,Ee=!0}}else oe[0]!==i.BACK&&(oe[0]=i.BACK,Ee=!0);Ee&&i.drawBuffers(oe)}function at(F){return _!==F?(i.useProgram(F),_=F,!0):!1}let ct={[Mr]:i.FUNC_ADD,[tm]:i.FUNC_SUBTRACT,[nm]:i.FUNC_REVERSE_SUBTRACT};ct[im]=i.MIN,ct[sm]=i.MAX;let he={[rm]:i.ZERO,[om]:i.ONE,[am]:i.SRC_COLOR,[nd]:i.SRC_ALPHA,[fm]:i.SRC_ALPHA_SATURATE,[um]:i.DST_COLOR,[lm]:i.DST_ALPHA,[cm]:i.ONE_MINUS_SRC_COLOR,[id]:i.ONE_MINUS_SRC_ALPHA,[dm]:i.ONE_MINUS_DST_COLOR,[hm]:i.ONE_MINUS_DST_ALPHA,[pm]:i.CONSTANT_COLOR,[mm]:i.ONE_MINUS_CONSTANT_COLOR,[gm]:i.CONSTANT_ALPHA,[_m]:i.ONE_MINUS_CONSTANT_ALPHA};function Me(F,le,oe,Ee,ye,Te,Je,bt,_e,st){if(F===vr){g===!0&&(Ie(i.BLEND),g=!1);return}if(g===!1&&(de(i.BLEND),g=!0),F!==em){if(F!==m||st!==R){if((M!==Mr||w!==Mr)&&(i.blendEquation(i.FUNC_ADD),M=Mr,w=Mr),st)switch(F){case To:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ka:i.blendFunc(i.ONE,i.ONE);break;case ed:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case td:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:dt("WebGLState: Invalid blending: ",F);break}else switch(F){case To:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ka:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ed:dt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case td:dt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:dt("WebGLState: Invalid blending: ",F);break}x=null,v=null,b=null,y=null,S.set(0,0,0),P=0,m=F,R=st}return}ye=ye||le,Te=Te||oe,Je=Je||Ee,(le!==M||ye!==w)&&(i.blendEquationSeparate(ct[le],ct[ye]),M=le,w=ye),(oe!==x||Ee!==v||Te!==b||Je!==y)&&(i.blendFuncSeparate(he[oe],he[Ee],he[Te],he[Je]),x=oe,v=Ee,b=Te,y=Je),(bt.equals(S)===!1||_e!==P)&&(i.blendColor(bt.r,bt.g,bt.b,_e),S.copy(bt),P=_e),m=F,R=!1}function ge(F,le){F.side===on?Ie(i.CULL_FACE):de(i.CULL_FACE);let oe=F.side===Tn;le&&(oe=!oe),Oe(oe),F.blending===To&&F.transparent===!1?Me(vr):Me(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);let Ee=F.stencilWrite;a.setTest(Ee),Ee&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Ze(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?de(i.SAMPLE_ALPHA_TO_COVERAGE):Ie(i.SAMPLE_ALPHA_TO_COVERAGE)}function Oe(F){N!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),N=F)}function Ce(F){F!==$p?(de(i.CULL_FACE),F!==G&&(F===Qu?i.cullFace(i.BACK):F===jp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ie(i.CULL_FACE),G=F}function ot(F){F!==Y&&(I&&i.lineWidth(F),Y=F)}function Ze(F,le,oe){F?(de(i.POLYGON_OFFSET_FILL),(U!==le||B!==oe)&&(U=le,B=oe,o.getReversed()&&(le=-le,oe=-oe),i.polygonOffset(le,oe))):Ie(i.POLYGON_OFFSET_FILL)}function lt(F){F?de(i.SCISSOR_TEST):Ie(i.SCISSOR_TEST)}function At(F){F===void 0&&(F=i.TEXTURE0+X-1),V!==F&&(i.activeTexture(F),V=F)}function Ut(F,le,oe){oe===void 0&&(V===null?oe=i.TEXTURE0+X-1:oe=V);let Ee=D[oe];Ee===void 0&&(Ee={type:void 0,texture:void 0},D[oe]=Ee),(Ee.type!==F||Ee.texture!==le)&&(V!==oe&&(i.activeTexture(oe),V=oe),i.bindTexture(F,le||Ue[F]),Ee.type=F,Ee.texture=le)}function k(){let F=D[V];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function sn(){try{i.compressedTexImage2D(...arguments)}catch(F){dt("WebGLState:",F)}}function Rt(){try{i.compressedTexImage3D(...arguments)}catch(F){dt("WebGLState:",F)}}function Lt(){try{i.texSubImage2D(...arguments)}catch(F){dt("WebGLState:",F)}}function Pe(){try{i.texSubImage3D(...arguments)}catch(F){dt("WebGLState:",F)}}function Jt(){try{i.compressedTexSubImage2D(...arguments)}catch(F){dt("WebGLState:",F)}}function rt(){try{i.compressedTexSubImage3D(...arguments)}catch(F){dt("WebGLState:",F)}}function ut(){try{i.texStorage2D(...arguments)}catch(F){dt("WebGLState:",F)}}function C(){try{i.texStorage3D(...arguments)}catch(F){dt("WebGLState:",F)}}function E(){try{i.texImage2D(...arguments)}catch(F){dt("WebGLState:",F)}}function J(){try{i.texImage3D(...arguments)}catch(F){dt("WebGLState:",F)}}function me(F){return u[F]!==void 0?u[F]:i.getParameter(F)}function ue(F,le){u[F]!==le&&(i.pixelStorei(F,le),u[F]=le)}function Re(F){O.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),O.copy(F))}function Le(F){ee.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),ee.copy(F))}function ae(F,le){let oe=l.get(le);oe===void 0&&(oe=new WeakMap,l.set(le,oe));let Ee=oe.get(F);Ee===void 0&&(Ee=i.getUniformBlockIndex(le,F.name),i.uniformBlockBinding(le,Ee,Ee),oe.set(F,Ee))}function ce(F,le,oe){let ye=l.get(le).get(F);c[ye]!==oe&&(i.bindBufferBase(i.UNIFORM_BUFFER,ye,oe),c[ye]=oe)}function Se(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},V=null,D={},d={},c={},f=new WeakMap,p=[],_=null,g=!1,m=null,M=null,x=null,v=null,w=null,b=null,y=null,S=new Qe(0,0,0),P=0,R=!1,N=null,G=null,Y=null,U=null,B=null,O.set(0,0,i.canvas.width,i.canvas.height),ee.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:de,disable:Ie,bindFramebuffer:_t,drawBuffers:We,useProgram:at,setBlending:Me,setMaterial:ge,setFlipSided:Oe,setCullFace:Ce,setLineWidth:ot,setPolygonOffset:Ze,setScissorTest:lt,activeTexture:At,bindTexture:Ut,unbindTexture:k,compressedTexImage2D:sn,compressedTexImage3D:Rt,texImage2D:E,texImage3D:J,pixelStorei:ue,getParameter:me,updateUBOMapping:ae,uniformBlockBinding:ce,texStorage2D:ut,texStorage3D:C,texSubImage2D:Lt,texSubImage3D:Pe,compressedTexSubImage2D:Jt,compressedTexSubImage3D:rt,scissor:Re,viewport:Le,reset:Se}}function ES(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new pe,h=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,_=new FinalizationRegistry(C=>p.delete(C)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,E){return g?new OffscreenCanvas(C,E):ro("canvas")}function M(C,E,J){let me=1,ue=ut(C);if((ue.width>J||ue.height>J)&&(me=J/Math.max(ue.width,ue.height)),me<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let Re=Math.floor(me*ue.width),Le=Math.floor(me*ue.height);d===void 0&&(d=m(Re,Le));let ae=E?m(Re,Le):d;return ae.width=Re,ae.height=Le,ae.getContext("2d").drawImage(C,0,0,Re,Le),tt("WebGLRenderer: Texture has been resized from ("+ue.width+"x"+ue.height+") to ("+Re+"x"+Le+")."),ae}else return"data"in C&&tt("WebGLRenderer: Image in DataTexture is too big ("+ue.width+"x"+ue.height+")."),C;return C}function x(C){return C.generateMipmaps}function v(C){i.generateMipmap(C)}function w(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(C,E,J,me,ue,Re=!1){if(C!==null){if(i[C]!==void 0)return i[C];tt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Le;me&&(Le=e.get("EXT_texture_norm16"),Le||tt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ae=E;if(E===i.RED&&(J===i.FLOAT&&(ae=i.R32F),J===i.HALF_FLOAT&&(ae=i.R16F),J===i.UNSIGNED_BYTE&&(ae=i.R8),J===i.UNSIGNED_SHORT&&Le&&(ae=Le.R16_EXT),J===i.SHORT&&Le&&(ae=Le.R16_SNORM_EXT)),E===i.RED_INTEGER&&(J===i.UNSIGNED_BYTE&&(ae=i.R8UI),J===i.UNSIGNED_SHORT&&(ae=i.R16UI),J===i.UNSIGNED_INT&&(ae=i.R32UI),J===i.BYTE&&(ae=i.R8I),J===i.SHORT&&(ae=i.R16I),J===i.INT&&(ae=i.R32I)),E===i.RG&&(J===i.FLOAT&&(ae=i.RG32F),J===i.HALF_FLOAT&&(ae=i.RG16F),J===i.UNSIGNED_BYTE&&(ae=i.RG8),J===i.UNSIGNED_SHORT&&Le&&(ae=Le.RG16_EXT),J===i.SHORT&&Le&&(ae=Le.RG16_SNORM_EXT)),E===i.RG_INTEGER&&(J===i.UNSIGNED_BYTE&&(ae=i.RG8UI),J===i.UNSIGNED_SHORT&&(ae=i.RG16UI),J===i.UNSIGNED_INT&&(ae=i.RG32UI),J===i.BYTE&&(ae=i.RG8I),J===i.SHORT&&(ae=i.RG16I),J===i.INT&&(ae=i.RG32I)),E===i.RGB_INTEGER&&(J===i.UNSIGNED_BYTE&&(ae=i.RGB8UI),J===i.UNSIGNED_SHORT&&(ae=i.RGB16UI),J===i.UNSIGNED_INT&&(ae=i.RGB32UI),J===i.BYTE&&(ae=i.RGB8I),J===i.SHORT&&(ae=i.RGB16I),J===i.INT&&(ae=i.RGB32I)),E===i.RGBA_INTEGER&&(J===i.UNSIGNED_BYTE&&(ae=i.RGBA8UI),J===i.UNSIGNED_SHORT&&(ae=i.RGBA16UI),J===i.UNSIGNED_INT&&(ae=i.RGBA32UI),J===i.BYTE&&(ae=i.RGBA8I),J===i.SHORT&&(ae=i.RGBA16I),J===i.INT&&(ae=i.RGBA32I)),E===i.RGB&&(J===i.UNSIGNED_SHORT&&Le&&(ae=Le.RGB16_EXT),J===i.SHORT&&Le&&(ae=Le.RGB16_SNORM_EXT),J===i.UNSIGNED_INT_5_9_9_9_REV&&(ae=i.RGB9_E5),J===i.UNSIGNED_INT_10F_11F_11F_REV&&(ae=i.R11F_G11F_B10F)),E===i.RGBA){let ce=Re?aa:Ct.getTransfer(ue);J===i.FLOAT&&(ae=i.RGBA32F),J===i.HALF_FLOAT&&(ae=i.RGBA16F),J===i.UNSIGNED_BYTE&&(ae=ce===zt?i.SRGB8_ALPHA8:i.RGBA8),J===i.UNSIGNED_SHORT&&Le&&(ae=Le.RGBA16_EXT),J===i.SHORT&&Le&&(ae=Le.RGBA16_SNORM_EXT),J===i.UNSIGNED_SHORT_4_4_4_4&&(ae=i.RGBA4),J===i.UNSIGNED_SHORT_5_5_5_1&&(ae=i.RGB5_A1)}return(ae===i.R16F||ae===i.R32F||ae===i.RG16F||ae===i.RG32F||ae===i.RGBA16F||ae===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ae}function y(C,E){let J;return C?E===null||E===Ci||E===Er?J=i.DEPTH24_STENCIL8:E===ci?J=i.DEPTH32F_STENCIL8:E===Ro&&(J=i.DEPTH24_STENCIL8,tt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Ci||E===Er?J=i.DEPTH_COMPONENT24:E===ci?J=i.DEPTH_COMPONENT32F:E===Ro&&(J=i.DEPTH_COMPONENT16),J}function S(C,E){return x(C)===!0||C.isFramebufferTexture&&C.minFilter!==rn&&C.minFilter!==fn?Math.log2(Math.max(E.width,E.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?E.mipmaps.length:1}function P(C){let E=new WeakRef(C);n.get(C).__ref=E,p.add(E),_.register(C,E,E)}function R(C){let E=n.get(C).__ref;E!==void 0&&(p.delete(E),_.unregister(E))}function N(C){Y(C.target)}function G(C){U(C.target)}function Y(C){C.removeEventListener("dispose",N),R(C),X(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&u.delete(C)}function U(C){C.removeEventListener("dispose",G),R(C),q(C)}function B(){for(let C of p){let E=C.deref();E!==void 0&&(E.isRenderTarget===!0?U(E):Y(E))}p.clear(),u.clear()}function X(C){let E=n.get(C);if(E.__webglInit===void 0)return;let J=C.source,me=f.get(J);if(me){let ue=me[E.__cacheKey];ue.usedTimes--,ue.usedTimes===0&&I(C),Object.keys(me).length===0&&f.delete(J)}n.remove(C)}function I(C){let E=n.get(C);i.deleteTexture(E.__webglTexture);let J=C.source,me=f.get(J);delete me[E.__cacheKey],o.memory.textures--}function q(C){let E=n.get(C);E.__depthDisposeCallback&&E.__depthDisposeCallback();let J=C.depthTexture;if(J&&J.renderTarget===C&&Y(J),C.isWebGLCubeRenderTarget)for(let ue=0;ue<6;ue++){if(Array.isArray(E.__webglFramebuffer[ue]))for(let Re=0;Re<E.__webglFramebuffer[ue].length;Re++)i.deleteFramebuffer(E.__webglFramebuffer[ue][Re]);else i.deleteFramebuffer(E.__webglFramebuffer[ue]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[ue])}else{if(Array.isArray(E.__webglFramebuffer))for(let ue=0;ue<E.__webglFramebuffer.length;ue++)i.deleteFramebuffer(E.__webglFramebuffer[ue]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let ue=0;ue<E.__webglColorRenderbuffer.length;ue++)E.__webglColorRenderbuffer[ue]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[ue]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let me=C.textures;for(let ue=0,Re=me.length;ue<Re;ue++){let Le=n.get(me[ue]);Le.__webglTexture&&(i.deleteTexture(Le.__webglTexture),o.memory.textures--),n.remove(me[ue])}n.remove(C)}let z=0;function V(){z=0}function D(){return z}function Z(C){z=C}function ie(){let C=z;return C>=s.maxTextures&&tt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),z+=1,C}function O(C){let E=[];return E.push(C.wrapS),E.push(C.wrapT),E.push(C.wrapR||0),E.push(C.magFilter),E.push(C.minFilter),E.push(C.anisotropy),E.push(C.internalFormat),E.push(C.format),E.push(C.type),E.push(C.generateMipmaps),E.push(C.mipmapsAutoUpdate),E.push(C.premultiplyAlpha),E.push(C.flipY),E.push(C.unpackAlignment),E.push(C.colorSpace),E.join()}function ee(C,E){let J=n.get(C);if(C.isVideoTexture&&Jt(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&J.__version!==C.version){let me=C.image;if(me===null)tt("WebGLRenderer: Texture marked for update but no image data found.");else if(me.complete===!1)tt("WebGLRenderer: Texture marked for update but image is incomplete");else{ge(J,C,E);return}}else C.isExternalTexture&&(J.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,J.__webglTexture,i.TEXTURE0+E)}function fe(C,E){let J=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&J.__version!==C.version){ge(J,C,E);return}else C.isExternalTexture&&(J.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,J.__webglTexture,i.TEXTURE0+E)}function Ue(C,E){let J=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&J.__version!==C.version){ge(J,C,E);return}t.bindTexture(i.TEXTURE_3D,J.__webglTexture,i.TEXTURE0+E)}function de(C,E){let J=n.get(C);if(C.version>0&&J.__version!==C.version){Oe(J,C,E);return}t.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture,i.TEXTURE0+E)}let Ie={[Ps]:i.REPEAT,[ui]:i.CLAMP_TO_EDGE,[io]:i.MIRRORED_REPEAT},_t={[rn]:i.NEAREST,[Fl]:i.NEAREST_MIPMAP_NEAREST,[br]:i.NEAREST_MIPMAP_LINEAR,[fn]:i.LINEAR,[Ao]:i.LINEAR_MIPMAP_NEAREST,[gi]:i.LINEAR_MIPMAP_LINEAR},We={[Tm]:i.NEVER,[vd]:i.ALWAYS,[wm]:i.LESS,[xd]:i.LEQUAL,[Am]:i.EQUAL,[yd]:i.GEQUAL,[Rm]:i.GREATER,[Cm]:i.NOTEQUAL};function at(C,E){if(E.type===ci&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===fn||E.magFilter===Ao||E.magFilter===br||E.magFilter===gi||E.minFilter===fn||E.minFilter===Ao||E.minFilter===br||E.minFilter===gi)&&tt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,Ie[E.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,Ie[E.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,Ie[E.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,_t[E.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,_t[E.minFilter]),E.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,We[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===rn||E.minFilter!==br&&E.minFilter!==gi||E.type===ci&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let J=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function ct(C,E){let J=!1;C.__webglInit===void 0&&(C.__webglInit=!0,E.addEventListener("dispose",N),P(E));let me=E.source,ue=f.get(me);ue===void 0&&(ue={},f.set(me,ue));let Re=O(E);if(Re!==C.__cacheKey){ue[Re]===void 0&&(ue[Re]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,J=!0),ue[Re].usedTimes++;let Le=ue[C.__cacheKey];Le!==void 0&&(ue[C.__cacheKey].usedTimes--,Le.usedTimes===0&&I(E)),C.__cacheKey=Re,C.__webglTexture=ue[Re].texture}return J}function he(C,E,J){return Math.floor(Math.floor(C/J)/E)}function Me(C,E,J,me){let Re=C.updateRanges;if(Re.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,J,me,E.data);else{Re.sort((F,le)=>F.start-le.start);let Le=0;for(let F=1;F<Re.length;F++){let le=Re[Le],oe=Re[F],Ee=le.start+le.count,ye=he(oe.start,E.width,4),Te=he(le.start,E.width,4);oe.start<=Ee+1&&ye===Te&&he(oe.start+oe.count-1,E.width,4)===ye?le.count=Math.max(le.count,oe.start+oe.count-le.start):(++Le,Re[Le]=oe)}Re.length=Le+1;let ae=t.getParameter(i.UNPACK_ROW_LENGTH),ce=t.getParameter(i.UNPACK_SKIP_PIXELS),Se=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let F=0,le=Re.length;F<le;F++){let oe=Re[F],Ee=Math.floor(oe.start/4),ye=Math.ceil(oe.count/4),Te=Ee%E.width,Je=Math.floor(Ee/E.width),bt=ye,_e=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Te),t.pixelStorei(i.UNPACK_SKIP_ROWS,Je),t.texSubImage2D(i.TEXTURE_2D,0,Te,Je,bt,_e,J,me,E.data)}C.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ae),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ce),t.pixelStorei(i.UNPACK_SKIP_ROWS,Se)}}function ge(C,E,J){let me=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(me=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(me=i.TEXTURE_3D);let ue=ct(C,E),Re=E.source;t.bindTexture(me,C.__webglTexture,i.TEXTURE0+J);let Le=n.get(Re);if(Re.version!==Le.__version||ue===!0){if(t.activeTexture(i.TEXTURE0+J),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let _e=Ct.getPrimaries(Ct.workingColorSpace),st=E.colorSpace===_s?null:Ct.getPrimaries(E.colorSpace),xt=E.colorSpace===_s||_e===st?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,xt)}t.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let ce=M(E.image,!1,s.maxTextureSize);ce=rt(E,ce);let Se=r.convert(E.format,E.colorSpace),F=r.convert(E.type),le=b(E.internalFormat,Se,F,E.normalized,E.colorSpace,E.isVideoTexture);at(me,E);let oe,Ee=E.mipmaps,ye=E.isVideoTexture!==!0,Te=Le.__version===void 0||ue===!0,Je=Re.dataReady,bt=S(E,ce);if(E.isDepthTexture)le=y(E.format===gs,E.type),Te&&(ye?t.texStorage2D(i.TEXTURE_2D,1,le,ce.width,ce.height):t.texImage2D(i.TEXTURE_2D,0,le,ce.width,ce.height,0,Se,F,null));else if(E.isDataTexture)if(Ee.length>0){ye&&Te&&t.texStorage2D(i.TEXTURE_2D,bt,le,Ee[0].width,Ee[0].height);for(let _e=0,st=Ee.length;_e<st;_e++)oe=Ee[_e],ye?Je&&t.texSubImage2D(i.TEXTURE_2D,_e,0,0,oe.width,oe.height,Se,F,oe.data):t.texImage2D(i.TEXTURE_2D,_e,le,oe.width,oe.height,0,Se,F,oe.data);E.generateMipmaps=!1}else ye?(Te&&t.texStorage2D(i.TEXTURE_2D,bt,le,ce.width,ce.height),Je&&Me(E,ce,Se,F)):t.texImage2D(i.TEXTURE_2D,0,le,ce.width,ce.height,0,Se,F,ce.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){ye&&Te&&t.texStorage3D(i.TEXTURE_2D_ARRAY,bt,le,Ee[0].width,Ee[0].height,ce.depth);for(let _e=0,st=Ee.length;_e<st;_e++)if(oe=Ee[_e],E.format!==_i)if(Se!==null)if(ye){if(Je)if(E.layerUpdates.size>0){let xt=Pd(oe.width,oe.height,E.format,E.type);for(let Be of E.layerUpdates){let Nt=oe.data.subarray(Be*xt/oe.data.BYTES_PER_ELEMENT,(Be+1)*xt/oe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_e,0,0,Be,oe.width,oe.height,1,Se,Nt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_e,0,0,0,oe.width,oe.height,ce.depth,Se,oe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,_e,le,oe.width,oe.height,ce.depth,0,oe.data,0,0);else tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ye?Je&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,_e,0,0,0,oe.width,oe.height,ce.depth,Se,F,oe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,_e,le,oe.width,oe.height,ce.depth,0,Se,F,oe.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{ye&&Te&&t.texStorage2D(i.TEXTURE_2D,bt,le,Ee[0].width,Ee[0].height);for(let _e=0,st=Ee.length;_e<st;_e++)oe=Ee[_e],E.format!==_i?Se!==null?ye?Je&&t.compressedTexSubImage2D(i.TEXTURE_2D,_e,0,0,oe.width,oe.height,Se,oe.data):t.compressedTexImage2D(i.TEXTURE_2D,_e,le,oe.width,oe.height,0,oe.data):tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ye?Je&&t.texSubImage2D(i.TEXTURE_2D,_e,0,0,oe.width,oe.height,Se,F,oe.data):t.texImage2D(i.TEXTURE_2D,_e,le,oe.width,oe.height,0,Se,F,oe.data)}else if(E.isDataArrayTexture)if(ye){if(Te&&t.texStorage3D(i.TEXTURE_2D_ARRAY,bt,le,ce.width,ce.height,ce.depth),Je)if(E.layerUpdates.size>0){let _e=Pd(ce.width,ce.height,E.format,E.type);for(let st of E.layerUpdates){let xt=ce.data.subarray(st*_e/ce.data.BYTES_PER_ELEMENT,(st+1)*_e/ce.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,st,ce.width,ce.height,1,Se,F,xt)}E.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ce.width,ce.height,ce.depth,Se,F,ce.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,le,ce.width,ce.height,ce.depth,0,Se,F,ce.data);else if(E.isData3DTexture)ye?(Te&&t.texStorage3D(i.TEXTURE_3D,bt,le,ce.width,ce.height,ce.depth),Je&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ce.width,ce.height,ce.depth,Se,F,ce.data)):t.texImage3D(i.TEXTURE_3D,0,le,ce.width,ce.height,ce.depth,0,Se,F,ce.data);else if(E.isFramebufferTexture){if(Te)if(ye)t.texStorage2D(i.TEXTURE_2D,bt,le,ce.width,ce.height);else{let _e=ce.width,st=ce.height;for(let xt=0;xt<bt;xt++)t.texImage2D(i.TEXTURE_2D,xt,le,_e,st,0,Se,F,null),_e>>=1,st>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in i){let _e=i.canvas;if(_e.hasAttribute("layoutsubtree")||_e.setAttribute("layoutsubtree","true"),ce.parentNode!==_e){_e.appendChild(ce),u.add(E),_e.onpaint=st=>{let xt=st.changedElements;for(let Be of u)xt.includes(Be.image)&&(Be.needsUpdate=!0)},_e.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ce);else{let xt=i.RGBA,Be=i.RGBA,Nt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,xt,Be,Nt,ce)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ee.length>0){if(ye&&Te){let _e=ut(Ee[0]);t.texStorage2D(i.TEXTURE_2D,bt,le,_e.width,_e.height)}for(let _e=0,st=Ee.length;_e<st;_e++)oe=Ee[_e],ye?Je&&t.texSubImage2D(i.TEXTURE_2D,_e,0,0,Se,F,oe):t.texImage2D(i.TEXTURE_2D,_e,le,Se,F,oe);E.generateMipmaps=!1}else if(ye){if(Te){let _e=ut(ce);t.texStorage2D(i.TEXTURE_2D,bt,le,_e.width,_e.height)}Je&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Se,F,ce)}else t.texImage2D(i.TEXTURE_2D,0,le,Se,F,ce);x(E)&&E.mipmapsAutoUpdate===!0&&v(me),Le.__version=Re.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function Oe(C,E,J){if(E.image.length!==6)return;let me=ct(C,E),ue=E.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+J);let Re=n.get(ue);if(ue.version!==Re.__version||me===!0){t.activeTexture(i.TEXTURE0+J);let Le=Ct.getPrimaries(Ct.workingColorSpace),ae=E.colorSpace===_s?null:Ct.getPrimaries(E.colorSpace),ce=E.colorSpace===_s||Le===ae?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ce);let Se=E.isCompressedTexture||E.image[0].isCompressedTexture,F=E.image[0]&&E.image[0].isDataTexture,le=[];for(let Be=0;Be<6;Be++)!Se&&!F?le[Be]=M(E.image[Be],!0,s.maxCubemapSize):le[Be]=F?E.image[Be].image:E.image[Be],le[Be]=rt(E,le[Be]);let oe=le[0],Ee=r.convert(E.format,E.colorSpace),ye=r.convert(E.type),Te=b(E.internalFormat,Ee,ye,E.normalized,E.colorSpace),Je=E.isVideoTexture!==!0,bt=Re.__version===void 0||me===!0,_e=ue.dataReady,st=S(E,oe);at(i.TEXTURE_CUBE_MAP,E);let xt;if(E.isDepthTexture){if(Te=y(E.format===gs,E.type),bt)if(Je)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Te,oe.width,oe.height);else for(let Be=0;Be<6;Be++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,Te,oe.width,oe.height,0,Ee,ye,null)}else if(Se){Je&&bt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,st,Te,oe.width,oe.height);for(let Be=0;Be<6;Be++){xt=le[Be].mipmaps;for(let Nt=0;Nt<xt.length;Nt++){let cn=xt[Nt];E.format!==_i?Ee!==null?Je?_e&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,Nt,0,0,cn.width,cn.height,Ee,cn.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,Nt,Te,cn.width,cn.height,0,cn.data):tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Je?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,Nt,0,0,cn.width,cn.height,Ee,ye,cn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,Nt,Te,cn.width,cn.height,0,Ee,ye,cn.data)}}}else{if(xt=E.mipmaps,Je&&bt){xt.length>0&&st++;let Be=ut(le[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,st,Te,Be.width,Be.height)}for(let Be=0;Be<6;Be++)if(F){Je?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,0,0,le[Be].width,le[Be].height,Ee,ye,le[Be].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,Te,le[Be].width,le[Be].height,0,Ee,ye,le[Be].data);for(let Nt=0;Nt<xt.length;Nt++){let Fi=xt[Nt].image[Be].image;Je?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,Nt+1,0,0,Fi.width,Fi.height,Ee,ye,Fi.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,Nt+1,Te,Fi.width,Fi.height,0,Ee,ye,Fi.data)}}else{Je?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,0,0,Ee,ye,le[Be]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,Te,Ee,ye,le[Be]);for(let Nt=0;Nt<xt.length;Nt++){let cn=xt[Nt];Je?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,Nt+1,0,0,Ee,ye,cn.image[Be]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,Nt+1,Te,Ee,ye,cn.image[Be])}}}x(E)&&E.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),Re.__version=ue.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function Ce(C,E,J,me,ue,Re){let Le=r.convert(J.format,J.colorSpace),ae=r.convert(J.type),ce=b(J.internalFormat,Le,ae,J.normalized,J.colorSpace),Se=n.get(E),F=n.get(J);if(F.__renderTarget=E,!Se.__hasExternalTextures){let le=Math.max(1,E.width>>Re),oe=Math.max(1,E.height>>Re);ue===i.TEXTURE_3D||ue===i.TEXTURE_2D_ARRAY?t.texImage3D(ue,Re,ce,le,oe,E.depth,0,Le,ae,null):t.texImage2D(ue,Re,ce,le,oe,0,Le,ae,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),Pe(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,me,ue,F.__webglTexture,0,Lt(E)):(ue===i.TEXTURE_2D||ue>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ue<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,me,ue,F.__webglTexture,Re),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ot(C,E,J){if(i.bindRenderbuffer(i.RENDERBUFFER,C),E.depthBuffer){let me=E.depthTexture,ue=me&&me.isDepthTexture?me.type:null,Re=y(E.stencilBuffer,ue),Le=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Pe(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Lt(E),Re,E.width,E.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,Lt(E),Re,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,Re,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Le,i.RENDERBUFFER,C)}else{let me=E.textures;for(let ue=0;ue<me.length;ue++){let Re=me[ue],Le=r.convert(Re.format,Re.colorSpace),ae=r.convert(Re.type),ce=b(Re.internalFormat,Le,ae,Re.normalized,Re.colorSpace);Pe(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Lt(E),ce,E.width,E.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,Lt(E),ce,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,ce,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ze(C,E,J){let me=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ue=n.get(E.depthTexture);ue.__renderTarget=E;let Re=me?E.depthTexture.image[0]:E.depthTexture.image;(!ue.__webglTexture||Re.width!==E.width||Re.height!==E.height)&&(Re.width=E.width,Re.height=E.height,E.depthTexture.needsUpdate=!0),me?de(E.depthTexture,0):ee(E.depthTexture,0);let Le=ue.__webglTexture,ae=Lt(E),ce=me?i.TEXTURE_CUBE_MAP_POSITIVE_X+J:i.TEXTURE_2D,Se=E.depthTexture.format===gs?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===cs)Pe(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Se,ce,Le,0,ae):i.framebufferTexture2D(i.FRAMEBUFFER,Se,ce,Le,0);else if(E.depthTexture.format===gs)Pe(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Se,ce,Le,0,ae):i.framebufferTexture2D(i.FRAMEBUFFER,Se,ce,Le,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function lt(C){let E=n.get(C),J=C.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==C.depthTexture){let me=C.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),me){let ue=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,me.removeEventListener("dispose",ue)};me.addEventListener("dispose",ue),E.__depthDisposeCallback=ue}E.__boundDepthTexture=me}if(C.depthTexture&&!E.__autoAllocateDepthBuffer)if(J)for(let me=0;me<6;me++)Ze(E.__webglFramebuffer[me],C,me);else C.texture.mipmaps.length>0?Ze(E.__webglFramebuffer[0],C,0):Ze(E.__webglFramebuffer,C,0);else if(J){E.__webglDepthbuffer=[];for(let me=0;me<6;me++)if(t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[me]),E.__webglDepthbuffer[me]===void 0)E.__webglDepthbuffer[me]=i.createRenderbuffer(),ot(E.__webglDepthbuffer[me],C,!1);else{let ue=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Re=E.__webglDepthbuffer[me];i.bindRenderbuffer(i.RENDERBUFFER,Re),i.framebufferRenderbuffer(i.FRAMEBUFFER,ue,i.RENDERBUFFER,Re)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),ot(E.__webglDepthbuffer,C,!1);else{let ue=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Re=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Re),i.framebufferRenderbuffer(i.FRAMEBUFFER,ue,i.RENDERBUFFER,Re)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function At(C,E,J){let me=n.get(C);E!==void 0&&Ce(me.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),J!==void 0&&lt(C)}function Ut(C){let E=C.texture,J=n.get(C),me=n.get(E);C.addEventListener("dispose",G),P(C);let ue=C.textures,Re=C.isWebGLCubeRenderTarget===!0,Le=ue.length>1;if(Le||(me.__webglTexture===void 0&&(me.__webglTexture=i.createTexture()),me.__version=E.version,o.memory.textures++),Re){J.__webglFramebuffer=[];for(let ae=0;ae<6;ae++)if(E.mipmaps.length>0){J.__webglFramebuffer[ae]=[];for(let ce=0;ce<E.mipmaps.length;ce++)J.__webglFramebuffer[ae][ce]=i.createFramebuffer()}else J.__webglFramebuffer[ae]=i.createFramebuffer()}else{if(E.mipmaps.length>0){J.__webglFramebuffer=[];for(let ae=0;ae<E.mipmaps.length;ae++)J.__webglFramebuffer[ae]=i.createFramebuffer()}else J.__webglFramebuffer=i.createFramebuffer();if(Le)for(let ae=0,ce=ue.length;ae<ce;ae++){let Se=n.get(ue[ae]);Se.__webglTexture===void 0&&(Se.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&Pe(C)===!1){J.__webglMultisampledFramebuffer=i.createFramebuffer(),J.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let ae=0;ae<ue.length;ae++){let ce=ue[ae];J.__webglColorRenderbuffer[ae]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,J.__webglColorRenderbuffer[ae]);let Se=r.convert(ce.format,ce.colorSpace),F=r.convert(ce.type),le=b(ce.internalFormat,Se,F,ce.normalized,ce.colorSpace,C.isXRRenderTarget===!0),oe=Lt(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,oe,le,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.RENDERBUFFER,J.__webglColorRenderbuffer[ae])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(J.__webglDepthRenderbuffer=i.createRenderbuffer(),ot(J.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Re){t.bindTexture(i.TEXTURE_CUBE_MAP,me.__webglTexture),at(i.TEXTURE_CUBE_MAP,E);for(let ae=0;ae<6;ae++)if(E.mipmaps.length>0)for(let ce=0;ce<E.mipmaps.length;ce++)Ce(J.__webglFramebuffer[ae][ce],C,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,ce);else Ce(J.__webglFramebuffer[ae],C,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0);x(E)?v(i.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}else if(Le){for(let ae=0,ce=ue.length;ae<ce;ae++){let Se=ue[ae],F=n.get(Se),le=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(le=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(le,F.__webglTexture),at(le,Se),Ce(J.__webglFramebuffer,C,Se,i.COLOR_ATTACHMENT0+ae,le,0),x(Se)&&v(le)}t.unbindTexture()}else{let ae=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ae=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ae,me.__webglTexture),at(ae,E),E.mipmaps.length>0)for(let ce=0;ce<E.mipmaps.length;ce++)Ce(J.__webglFramebuffer[ce],C,E,i.COLOR_ATTACHMENT0,ae,ce);else Ce(J.__webglFramebuffer,C,E,i.COLOR_ATTACHMENT0,ae,0);x(E)?v(ae):E.mipmaps.length>0&&i.texParameteri(ae,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&lt(C)}function k(C){let E=C.textures;for(let J=0,me=E.length;J<me;J++){let ue=E[J];if(x(ue)&&ue.mipmapsAutoUpdate===!0){let Re=w(C),Le=n.get(ue).__webglTexture;t.bindTexture(Re,Le),v(Re),t.unbindTexture()}}}let sn=[];function Rt(C){if(C.samples>0){if(Pe(C)===!1){let E=C.textures,J=C.width,me=C.height,ue=i.COLOR_BUFFER_BIT,Re=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Le=n.get(C),ae=E.length>1;if(ae)for(let Se=0;Se<E.length;Se++)t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Le.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Le.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Le.__webglFramebuffer);for(let Se=0;Se<E.length;Se++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(ue|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(ue|=i.STENCIL_BUFFER_BIT)),ae){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Le.__webglColorRenderbuffer[Se]);let F=n.get(E[Se]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,F,0)}i.blitFramebuffer(0,0,J,me,0,0,J,me,ue,i.NEAREST),c===!0&&(sn.length=0,sn.push(i.COLOR_ATTACHMENT0+Se),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&sn.push(Re),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,sn))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ae)for(let Se=0;Se<E.length;Se++){t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.RENDERBUFFER,Le.__webglColorRenderbuffer[Se]);let F=n.get(E[Se]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.TEXTURE_2D,F,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Le.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&c){let E=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function Lt(C){return Math.min(s.maxSamples,C.samples)}function Pe(C){let E=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Jt(C){let E=o.render.frame;h.get(C)!==E&&(h.set(C,E),C.update())}function rt(C,E){let J=C.colorSpace,me=C.format,ue=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||J!==Vn&&J!==_s&&(Ct.getTransfer(J)===zt?(me!==_i||ue!==ti)&&tt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):dt("WebGLTextures: Unsupported texture color space:",J)),E}function ut(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=ie,this.resetTextureUnits=V,this.getTextureUnits=D,this.setTextureUnits=Z,this.setTexture2D=ee,this.setTexture2DArray=fe,this.setTexture3D=Ue,this.setTextureCube=de,this.rebindTextures=At,this.setupRenderTarget=Ut,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=Rt,this.setupDepthRenderbuffer=lt,this.setupFrameBufferTexture=Ce,this.useMultisampledRTT=Pe,this.dispose=B}function TS(i,e){function t(n,s=_s){let r,o=Ct.getTransfer(s);if(n===ti)return i.UNSIGNED_BYTE;if(n===Bl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===zl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===fd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===pd)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ud)return i.BYTE;if(n===dd)return i.SHORT;if(n===Ro)return i.UNSIGNED_SHORT;if(n===Ol)return i.INT;if(n===Ci)return i.UNSIGNED_INT;if(n===ci)return i.FLOAT;if(n===Ii)return i.HALF_FLOAT;if(n===md)return i.ALPHA;if(n===gd)return i.RGB;if(n===_i)return i.RGBA;if(n===cs)return i.DEPTH_COMPONENT;if(n===gs)return i.DEPTH_STENCIL;if(n===Hl)return i.RED;if(n===kl)return i.RED_INTEGER;if(n===Hs)return i.RG;if(n===Gl)return i.RG_INTEGER;if(n===Vl)return i.RGBA_INTEGER;if(n===Va||n===Wa||n===Xa||n===qa)if(o===zt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Va)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Va)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Wa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Xa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===qa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Wl||n===Xl||n===ql||n===Yl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Wl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Xl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ql)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Yl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Kl||n===Zl||n===Jl||n===$l||n===jl||n===Ya||n===Ql)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Kl||n===Zl)return o===zt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Jl)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===$l)return r.COMPRESSED_R11_EAC;if(n===jl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ya)return r.COMPRESSED_RG11_EAC;if(n===Ql)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===eh||n===th||n===nh||n===ih||n===sh||n===rh||n===oh||n===ah||n===ch||n===lh||n===hh||n===uh||n===dh||n===fh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===eh)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===th)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===nh)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ih)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===sh)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===rh)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===oh)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ah)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ch)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===lh)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===hh)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===uh)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===dh)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===fh)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ph||n===mh||n===gh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ph)return o===zt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===mh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===gh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===_h||n===xh||n===Ka||n===yh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===_h)return r.COMPRESSED_RED_RGTC1_EXT;if(n===xh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ka)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===yh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Er?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var wS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,AS=`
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

}`,Xd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new va(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Hi({vertexShader:wS,fragmentShader:AS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Wt(new Bs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},qd=class extends zi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,p=null,_=typeof XRWebGLBinding<"u",g=new Xd,m={},M=t.getContextAttributes(),x=null,v=null,w=[],b=[],y=new pe,S=null,P=null,R=new dn;R.viewport=new kt;let N=new dn;N.viewport=new kt;let G=[R,N],Y=new Pl,U=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(O){let ee=w[O];return ee===void 0&&(ee=new lo,w[O]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(O){let ee=w[O];return ee===void 0&&(ee=new lo,w[O]=ee),ee.getGripSpace()},this.getHand=function(O){let ee=w[O];return ee===void 0&&(ee=new lo,w[O]=ee),ee.getHandSpace()};function X(O){let ee=b.indexOf(O.inputSource);if(ee===-1)return;let fe=w[ee];fe!==void 0&&(fe.update(O.inputSource,O.frame,l||o),fe.dispatchEvent({type:O.type,data:O.inputSource}))}function I(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",I),s.removeEventListener("inputsourceschange",q);for(let O=0;O<w.length;O++){let ee=b[O];ee!==null&&(b[O]=null,w[O].disconnect(ee))}U=null,B=null,g.reset();for(let O in m)delete m[O];if(e.setRenderTarget(x),f=null,d=null,u=null,s=null,v=null,ie.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(y.width,y.height,!1),P!==null){let O=P.camera;O.fov=P.fov,O.zoom=P.zoom,O.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(O){r=O,n.isPresenting===!0&&tt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(O){a=O,n.isPresenting===!0&&tt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(O){l=O},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(O){if(s=O,s!==null){if(x=e.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",I),s.addEventListener("inputsourceschange",q),M.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(y),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let fe=null,Ue=null,de=null;M.depth&&(de=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,fe=M.stencil?gs:cs,Ue=M.stencil?Er:Ci);let Ie={colorFormat:t.RGBA8,depthFormat:de,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Ie),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),v=new oi(d.textureWidth,d.textureHeight,{format:_i,type:ti,depthTexture:new hs(d.textureWidth,d.textureHeight,Ue,void 0,void 0,void 0,void 0,void 0,void 0,fe),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let fe={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,fe),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new oi(f.framebufferWidth,f.framebufferHeight,{format:_i,type:ti,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),ie.setContext(s),ie.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function q(O){for(let ee=0;ee<O.removed.length;ee++){let fe=O.removed[ee],Ue=b.indexOf(fe);Ue>=0&&(b[Ue]=null,w[Ue].disconnect(fe))}for(let ee=0;ee<O.added.length;ee++){let fe=O.added[ee],Ue=b.indexOf(fe);if(Ue===-1){for(let Ie=0;Ie<w.length;Ie++)if(Ie>=b.length){b.push(fe),Ue=Ie;break}else if(b[Ie]===null){b[Ie]=fe,Ue=Ie;break}if(Ue===-1)break}let de=w[Ue];de&&de.connect(fe)}}function z(O,ee){ee===null?O.matrixWorld.copy(O.matrix):O.matrixWorld.multiplyMatrices(ee.matrixWorld,O.matrix),O.matrixWorldInverse.copy(O.matrixWorld).invert()}this.updateCamera=function(O){if(s===null)return;let ee=O.near,fe=O.far;g.texture!==null&&(g.depthNear>0&&(ee=g.depthNear),g.depthFar>0&&(fe=g.depthFar)),Y.near=N.near=R.near=ee,Y.far=N.far=R.far=fe,(U!==Y.near||B!==Y.far)&&(s.updateRenderState({depthNear:Y.near,depthFar:Y.far}),U=Y.near,B=Y.far),Y.layers.mask=O.layers.mask|6,R.layers.mask=Y.layers.mask&-5,N.layers.mask=Y.layers.mask&-3;let Ue=O.parent,de=Y.cameras;z(Y,Ue);for(let Ie=0;Ie<de.length;Ie++)z(de[Ie],Ue);Y.projectionMatrix.copy(R.projectionMatrix),Y.projectionMatrixInverse.copy(R.projectionMatrixInverse),P===null&&O.isPerspectiveCamera&&(P={camera:O,fov:O.fov,zoom:O.zoom}),V(O,Y,Ue)};function V(O,ee,fe){fe===null?O.matrix.copy(ee.matrixWorld):(O.matrix.copy(fe.matrixWorld),O.matrix.invert(),O.matrix.multiply(ee.matrixWorld)),O.matrix.decompose(O.position,O.quaternion,O.scale),O.updateMatrixWorld(!0),O.projectionMatrix.copy(ee.projectionMatrix),O.projectionMatrixInverse.copy(ee.projectionMatrixInverse),O.isPerspectiveCamera&&(O.fov=ur*2*Math.atan(1/O.projectionMatrix.elements[5]),O.zoom=1)}this.getCamera=function(){return Y},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(O){c=O,d!==null&&(d.fixedFoveation=O),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=O)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(Y)},this.getCameraTexture=function(O){return m[O]};let D=null;function Z(O,ee){if(h=ee.getViewerPose(l||o),p=ee,h!==null){let fe=h.views;f!==null&&(e.setRenderTargetFramebuffer(v,f.framebuffer),e.setRenderTarget(v));let Ue=!1;fe.length!==Y.cameras.length&&(Y.cameras.length=0,Ue=!0);for(let We=0;We<fe.length;We++){let at=fe[We],ct=null;if(f!==null)ct=f.getViewport(at);else{let Me=u.getViewSubImage(d,at);ct=Me.viewport,We===0&&(e.setRenderTargetTextures(v,Me.colorTexture,Me.depthStencilTexture),e.setRenderTarget(v))}let he=G[We];he===void 0&&(he=new dn,he.layers.enable(We),he.viewport=new kt,G[We]=he),he.matrix.fromArray(at.transform.matrix),he.matrix.decompose(he.position,he.quaternion,he.scale),he.projectionMatrix.fromArray(at.projectionMatrix),he.projectionMatrixInverse.copy(he.projectionMatrix).invert(),he.viewport.set(ct.x,ct.y,ct.width,ct.height),We===0&&(Y.matrix.copy(he.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale)),Ue===!0&&Y.cameras.push(he)}let de=s.enabledFeatures;if(de&&de.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let We=u.getDepthInformation(fe[0]);We&&We.isValid&&We.texture&&g.init(We,s.renderState)}if(de&&de.includes("camera-access")&&_){e.state.unbindTexture(),u=n.getBinding();for(let We=0;We<fe.length;We++){let at=fe[We].camera;if(at){let ct=m[at];ct||(ct=new va,m[at]=ct);let he=u.getCameraImage(at);ct.sourceTexture=he}}}}for(let fe=0;fe<w.length;fe++){let Ue=b[fe],de=w[fe];Ue!==null&&de!==void 0&&de.update(Ue,ee,l||o)}D&&D(O,ee),ee.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ee}),p=null}let ie=new h0;ie.setAnimationLoop(Z),this.setAnimationLoop=function(O){D=O},this.dispose=function(){}}},RS=new He,v0=new yt;v0.set(-1,0,0,0,1,0,0,0,1);function CS(i,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Rd(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,M,x,v){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&f(g,m,v)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),_(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?c(g,m,M,x):m.isSpriteMaterial?l(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Tn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Tn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let M=e.get(m),x=M.envMap,v=M.envMapRotation;x&&(g.envMap.value=x,g.envMapRotation.value.setFromMatrix4(RS.makeRotationFromEuler(v)).transpose(),x.isCubeTexture&&x.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(v0),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,M,x){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*M,g.scale.value=x*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,M){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Tn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function _(g,m){let M=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function IS(i,e,t,n){let s={},r={};function o(M,x){let v=x.program;n.uniformBlockBinding(M,v,s[M.id])}function a(M,x){let v=s[M.id];v===void 0&&(p(M),v=c(M),s[M.id]=v,M.addEventListener("dispose",g));let w=x.program;n.updateUBOMapping(M,w);let b=e.render.frame;r[M.id]!==b&&(l(M),r[M.id]=b)}function c(M){let x=i.createBuffer(),v=M.__size,w=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,v,w),i.bindBuffer(i.UNIFORM_BUFFER,null),x}function l(M){let x=s[M.id],v=M.uniforms,w=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let b=0,y=v.length;b<y;b++){let S=v[b];if(Array.isArray(S))for(let P=0,R=S.length;P<R;P++)h(S[P],b,P,w);else h(S,b,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(M,x,v,w){if(d(M,x,v,w)===!0){let b=M.__offset,y=M.value;if(Array.isArray(y)){let S=0;for(let P=0;P<y.length;P++){let R=y[P],N=_(R,!0);u(R,M.__data,S),S+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else u(y,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,M.__data)}}function u(M,x,v){typeof M=="number"||typeof M=="boolean"?x[v]=M:M.isMatrix3?(x[v]=M.elements[0],x[v+1]=M.elements[1],x[v+2]=M.elements[2],x[v+3]=0,x[v+4]=M.elements[3],x[v+5]=M.elements[4],x[v+6]=M.elements[5],x[v+7]=0,x[v+8]=M.elements[6],x[v+9]=M.elements[7],x[v+10]=M.elements[8],x[v+11]=0):ArrayBuffer.isView(M)?x.set(M.subarray(0,x.length-v),v):M.toArray(x,v)}function d(M,x,v,w){let b=M.value,y=x+"_"+v;if(Array.isArray(b)){w[y]===void 0&&(w[y]=[]);let S=w[y],P=!1;for(let R=0;R<b.length;R++)f(b[R],S,R)===!0&&(P=!0);return P}return f(b,w,y)}function f(M,x,v){if(x[v]===void 0)return typeof M=="number"||typeof M=="boolean"?x[v]=M:ArrayBuffer.isView(M)?x[v]=M.slice():x[v]=M.clone(),!0;{let w=x[v];if(typeof M=="number"||typeof M=="boolean"){if(w!==M)return x[v]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(w.equals(M)===!1)return w.copy(M),!0}}return!1}function p(M){let x=M.uniforms,v=0,w=16;for(let y=0,S=x.length;y<S;y++){let P=Array.isArray(x[y])?x[y]:[x[y]];for(let R=0,N=P.length;R<N;R++){let G=P[R],Y=Array.isArray(G.value)?G.value:[G.value],U=Array.isArray(x[y])||Array.isArray(G.value),B=v;for(let I=0,q=Y.length;I<q;I++){let z=Y[I],V=_(z,U),D=v%w,Z=D%V.boundary,ie=D+Z;v+=Z,ie!==0&&w-ie<V.storage&&(v+=w-ie),I===0&&(B=v),v+=V.storage}let X=G.type==="int"?Int32Array:G.type==="uint"?Uint32Array:Float32Array;G.__data=new X((v-B)/Float32Array.BYTES_PER_ELEMENT),G.__offset=B}}let b=v%w;return b>0&&(v+=w-b),M.__size=v,M.__cache={},this}function _(M,x){let v={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(v.boundary=4,v.storage=4):M.isVector2?(v.boundary=8,v.storage=8):M.isVector3||M.isColor?(v.boundary=16,v.storage=12):M.isVector4?(v.boundary=16,v.storage=16):M.isMatrix3?(v.boundary=16,v.storage=48):M.isMatrix4?(v.boundary=16,v.storage=64):M.isTexture?tt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(v.boundary=16,v.storage=M.byteLength):tt("WebGLRenderer: Unsupported uniform value type.",M),x===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function g(M){let x=M.target;x.removeEventListener("dispose",g),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function m(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:o,update:a,dispose:m}}var PS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),qi=null;function LS(){return qi===null&&(qi=new fo(PS,16,16,Hs,Ii),qi.name="DFG_LUT",qi.minFilter=fn,qi.magFilter=fn,qi.wrapS=ui,qi.wrapT=ui,qi.generateMipmaps=!1,qi.needsUpdate=!0),qi}var bh=class{constructor(e={}){let{canvas:t=Im(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=ti}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let _=f,g=new Set([Vl,Gl,kl]),m=new Set([ti,Ci,Ro,Er,Bl,zl]),M=new Uint32Array(4),x=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},w=null,b=null,y=[],S=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Xi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,N=!1,G=null,Y=null,U=null,B=null;this._outputColorSpace=en;let X=0,I=0,q=null,z=-1,V=null,D=new kt,Z=new kt,ie=null,O=new Qe(0),ee=0,fe=t.width,Ue=t.height,de=1,Ie=null,_t=null,We=new kt(0,0,fe,Ue),at=new kt(0,0,fe,Ue),ct=!1,he=new Us,Me=new fl,ge=!1,Oe=!1,Ce=new He,ot=new A,Ze=new kt,lt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},At=!1;function Ut(){return q===null?de:1}let k=n;function sn(T,H){return t.getContext(T,H)}let Rt,Lt,Pe,Jt,rt,ut,C,E,J,me,ue,Re,Le,ae,ce,Se,F,le,oe,Ee,ye,Te,Je;try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",st,!1),t.addEventListener("webglcontextrestored",xt,!1),t.addEventListener("webglcontextcreationerror",Be,!1),k===null){let H="webgl2";if(k=sn(H,T),k===null)throw sn(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}bt()}catch(T){throw t.removeEventListener("webglcontextlost",st,!1),t.removeEventListener("webglcontextrestored",xt,!1),t.removeEventListener("webglcontextcreationerror",Be,!1),dt("WebGLRenderer: "+T.message),T}function bt(){Rt=new Vv(k),Rt.init(),ye=new TS(k,Rt),Lt=new Lv(k,Rt,e,ye),Pe=new bS(k,Rt),Lt.reversedDepthBuffer&&d&&Pe.buffers.depth.setReversed(!0),Y=k.createFramebuffer(),U=k.createFramebuffer(),B=k.createFramebuffer(),Jt=new qv(k),rt=new lS,ut=new ES(k,Rt,Pe,rt,Lt,ye,Jt),C=new Gv(R),E=new K_(k),Te=new Iv(k,E),J=new Wv(k,E,Jt,Te),me=new Kv(k,J,E,Te,Jt),le=new Yv(k,Lt,ut),ce=new Nv(rt),ue=new cS(R,C,Rt,Lt,Te,ce),Re=new CS(R,rt),Le=new uS,ae=new _S(Rt),F=new Cv(R,C,Pe,me,p,c),Se=new SS(R,me,Lt),Je=new IS(k,Jt,Lt,Pe),oe=new Pv(k,Rt,Jt),Ee=new Xv(k,Rt,Jt),Jt.programs=ue.programs,R.capabilities=Lt,R.extensions=Rt,R.properties=rt,R.renderLists=Le,R.shadowMap=Se,R.state=Pe,R.info=Jt}_!==ti&&(P=new Jv(_,t.width,t.height,a,s,r));let _e=new qd(R,k);this.xr=_e,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let T=Rt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Rt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return de},this.setPixelRatio=function(T){T!==void 0&&(de=T,this.setSize(fe,Ue,!1))},this.getSize=function(T){return T.set(fe,Ue)},this.setSize=function(T,H,te=!0){if(_e.isPresenting){tt("WebGLRenderer: Can't change size while VR device is presenting.");return}fe=T,Ue=H,t.width=Math.floor(T*de),t.height=Math.floor(H*de),te===!0&&(t.style.width=T+"px",t.style.height=H+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,T,H)},this.getDrawingBufferSize=function(T){return T.set(fe*de,Ue*de).floor()},this.setDrawingBufferSize=function(T,H,te){fe=T,Ue=H,de=te,t.width=Math.floor(T*te),t.height=Math.floor(H*te),this.setViewport(0,0,T,H)},this.setEffects=function(T){if(_===ti){dt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let H=0;H<T.length;H++)if(T[H].isOutputPass===!0){tt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(D)},this.getViewport=function(T){return T.copy(We)},this.setViewport=function(T,H,te,$){T.isVector4?We.set(T.x,T.y,T.z,T.w):We.set(T,H,te,$),Pe.viewport(D.copy(We).multiplyScalar(Ut()).round())},this.getScissor=function(T){return T.copy(at)},this.setScissor=function(T,H,te,$){T.isVector4?at.set(T.x,T.y,T.z,T.w):at.set(T,H,te,$),Pe.scissor(Z.copy(at).multiplyScalar(Ut()).round())},this.getScissorTest=function(){return ct},this.setScissorTest=function(T){Pe.setScissorTest(ct=T)},this.setOpaqueSort=function(T){Ie=T},this.setTransparentSort=function(T){_t=T},this.getClearColor=function(T){return T.copy(F.getClearColor())},this.setClearColor=function(){F.setClearColor(...arguments)},this.getClearAlpha=function(){return F.getClearAlpha()},this.setClearAlpha=function(){F.setClearAlpha(...arguments)},this.clear=function(T=!0,H=!0,te=!0){let $=0;if(T){let j=!1;if(q!==null){let ve=q.texture.format;j=g.has(ve)}if(j){let ve=q.texture.type,qe=m.has(ve),we=F.getClearColor(),ze=F.getClearAlpha(),Ye=we.r,mt=we.g,Pt=we.b;qe?(M[0]=Ye,M[1]=mt,M[2]=Pt,M[3]=ze,k.clearBufferuiv(k.COLOR,0,M)):(x[0]=Ye,x[1]=mt,x[2]=Pt,x[3]=ze,k.clearBufferiv(k.COLOR,0,x))}else $|=k.COLOR_BUFFER_BIT}H&&($|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),te&&($|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$!==0&&k.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),G=T},this.dispose=function(){t.removeEventListener("webglcontextlost",st,!1),t.removeEventListener("webglcontextrestored",xt,!1),t.removeEventListener("webglcontextcreationerror",Be,!1),F.dispose(),Le.dispose(),ae.dispose(),ut.dispose(),rt.dispose(),C.dispose(),me.dispose(),J.dispose(),Te.dispose(),Je.dispose(),ue.dispose(),_e.dispose(),_e.removeEventListener("sessionstart",Lr),_e.removeEventListener("sessionend",js),$n.stop()};function st(T){T.preventDefault(),ca("WebGLRenderer: Context Lost."),N=!0}function xt(){ca("WebGLRenderer: Context Restored."),N=!1;let T=Jt.autoReset,H=Se.enabled,te=Se.autoUpdate,$=Se.needsUpdate,j=Se.type;bt(),Jt.autoReset=T,Se.enabled=H,Se.autoUpdate=te,Se.needsUpdate=$,Se.type=j}function Be(T){dt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Nt(T){let H=T.target;H.removeEventListener("dispose",Nt),cn(H)}function cn(T){Fi(T),rt.remove(T)}function Fi(T){let H=rt.get(T).programs;H!==void 0&&(H.forEach(function(te){ue.releaseProgram(te)}),T.isShaderMaterial&&ue.releaseShaderCache(T))}this.renderBufferDirect=function(T,H,te,$,j,ve){H===null&&(H=lt);let qe=j.isMesh&&j.matrixWorld.determinantAffine()<0,we=Es(T,H,te,$,j);Pe.setMaterial($,qe);let ze=te.index,Ye=1;if($.wireframe===!0){if(ze=J.getWireframeAttribute(te),ze===void 0)return;Ye=2}let mt=te.drawRange,Pt=te.attributes.position,L=mt.start*Ye,W=(mt.start+mt.count)*Ye;ve!==null&&(L=Math.max(L,ve.start*Ye),W=Math.min(W,(ve.start+ve.count)*Ye)),ze!==null?(L=Math.max(L,0),W=Math.min(W,ze.count)):Pt!=null&&(L=Math.max(L,0),W=Math.min(W,Pt.count));let ne=W-L;if(ne<0||ne===1/0)return;Te.setup(j,$,we,te,ze);let Q,se=oe;if(ze!==null&&(Q=E.get(ze),se=Ee,se.setIndex(Q)),j.isMesh)$.wireframe===!0?(Pe.setLineWidth($.wireframeLinewidth*Ut()),se.setMode(k.LINES)):se.setMode(k.TRIANGLES);else if(j.isLine){let re=$.linewidth;re===void 0&&(re=1),Pe.setLineWidth(re*Ut()),j.isLineSegments?se.setMode(k.LINES):j.isLineLoop?se.setMode(k.LINE_LOOP):se.setMode(k.LINE_STRIP)}else j.isPoints?se.setMode(k.POINTS):j.isSprite&&se.setMode(k.TRIANGLES);if(j.isBatchedMesh)if(Rt.get("WEBGL_multi_draw"))se.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let re=j._multiDrawStarts,K=j._multiDrawCounts,Ne=j._multiDrawCount,Ae=ze?E.get(ze).bytesPerElement:1,Xe=rt.get($).currentProgram.getUniforms();for(let Fe=0;Fe<Ne;Fe++)Xe.setValue(k,"_gl_DrawID",Fe),se.render(re[Fe]/Ae,K[Fe])}else if(j.isInstancedMesh)se.renderInstances(L,ne,j.count);else if(te.isInstancedBufferGeometry){let re=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,K=Math.min(te.instanceCount,re);se.renderInstances(L,ne,K)}else se.render(L,ne)};function Bt(T,H,te,$){G!==null&&T.isNodeMaterial&&G.setObject($,T),ge===!0&&ce.setState(T,te,!1),T.transparent===!0&&T.side===on&&T.forceSinglePass===!1?(T.side=Tn,T.needsUpdate=!0,ji(T,H,$),T.side=Wi,T.needsUpdate=!0,ji(T,H,$),T.side=on):ji(T,H,$)}this.compile=function(T,H,te=null){te===null&&(te=T),G!==null&&G.renderStart(T,H,te),b=ae.get(te),b.init(H),S.push(b),te.traverseVisible(function(j){j.isLight&&j.layers.test(H.layers)&&(b.pushLight(j),j.castShadow&&b.pushShadow(j))}),T!==te&&T.traverseVisible(function(j){j.isLight&&j.layers.test(H.layers)&&(b.pushLight(j),j.castShadow&&b.pushShadow(j))}),b.setupLights(),G!==null&&G.updateLights(b.state.lightsArray),Oe=this.localClippingEnabled,ge=ce.init(this.clippingPlanes,Oe),ge===!0&&ce.setGlobalState(this.clippingPlanes,H),G!==null&&Se.render(b.state.shadowsArray,te,H);let $=new Set;return T.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let ve=j.material;if(ve)if(Array.isArray(ve))for(let qe=0;qe<ve.length;qe++){let we=ve[qe];Bt(we,te,H,j),$.add(we)}else Bt(ve,te,H,j),$.add(ve)}),b=S.pop(),G!==null&&G.renderEnd(),$},this.compileAsync=function(T,H,te=null){let $=this.compile(T,H,te);return new Promise(j=>{function ve(){if($.forEach(function(qe){let ze=rt.get(qe).currentProgram;(ze===void 0||ze.isReady())&&$.delete(qe)}),$.size===0){j(T);return}setTimeout(ve,10)}Rt.get("KHR_parallel_shader_compile")!==null?ve():setTimeout(ve,10)})};let $s=null;function jh(T){$s&&$s(T)}function Lr(){$n.stop()}function js(){$n.start()}let $n=new h0;$n.setAnimationLoop(jh),typeof self<"u"&&$n.setContext(self),this.setAnimationLoop=function(T){$s=T,_e.setAnimationLoop(T),T===null?$n.stop():$n.start()},_e.addEventListener("sessionstart",Lr),_e.addEventListener("sessionend",js),this.render=function(T,H){if(H!==void 0&&H.isCamera!==!0){dt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;G!==null&&G.renderStart(T,H);let te=_e.enabled===!0&&_e.isPresenting===!0,$=P!==null&&(q===null||te)&&P.begin(R,q);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),_e.enabled===!0&&_e.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(_e.cameraAutoUpdate===!0&&_e.updateCamera(H),H=_e.getCamera()),T.isScene===!0&&T.onBeforeRender(R,T,H,q),b=ae.get(T,S.length),b.init(H),b.state.textureUnits=ut.getTextureUnits(),S.push(b),Ce.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?Me.setFromArrayCamera(H):he.setFromProjectionMatrix(Ce,di,H.reversedDepth),Oe=this.localClippingEnabled,ge=ce.init(this.clippingPlanes,Oe),w=Le.get(T,y.length),w.init(),y.push(w),this.info.render.frame++,_e.enabled===!0&&_e.isPresenting===!0){let qe=R.xr.getDepthSensingMesh();qe!==null&&Nr(qe,H,-1/0,R.sortObjects)}Nr(T,H,0,R.sortObjects),w.finish(),G!==null&&G.updateLights(b.state.lightsArray),R.sortObjects===!0&&w.sort(Ie,_t),At=_e.enabled===!1||_e.isPresenting===!1||_e.hasDepthSensing()===!1,At&&F.addToRenderList(w,T),this.info.autoReset===!0&&this.info.reset(),ge===!0&&ce.beginShadows();let j=b.state.shadowsArray;if(Se.render(j,T,H),ge===!0&&ce.endShadows(),($&&P.hasRenderPass())===!1){let qe=w.opaque,we=w.transmissive;if(b.setupLights(),H.isArrayCamera){let ze=H.cameras;if(we.length>0)for(let Ye=0,mt=ze.length;Ye<mt;Ye++){let Pt=ze[Ye];vc(qe,we,T,Pt)}At&&F.render(T);for(let Ye=0,mt=ze.length;Ye<mt;Ye++){let Pt=ze[Ye];Qh(w,T,Pt,Pt.viewport)}}else we.length>0&&vc(qe,we,T,H),At&&F.render(T),Qh(w,T,H)}q!==null&&I===0&&(ut.updateMultisampleRenderTarget(q),ut.updateRenderTargetMipmap(q)),$&&P.end(R),T.isScene===!0&&T.onAfterRender(R,T,H),Te.resetDefaultState(),z=-1,V=null,S.pop(),S.length>0?(b=S[S.length-1],ut.setTextureUnits(b.state.textureUnits),ge===!0&&ce.setGlobalState(R.clippingPlanes,b.state.camera)):b=null,y.pop(),y.length>0?w=y[y.length-1]:w=null,G!==null&&G.renderEnd()};function Nr(T,H,te,$){if(T.visible===!1)return;if(T.layers.test(H.layers)){if(T.isGroup)te=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(H);else if(T.isLight)b.pushLight(T),T.castShadow&&b.pushShadow(T);else if(T.isSprite){let qe=H.isArrayCamera?Me:he;if(!T.frustumCulled||T.intersectsFrustum(qe)){$&&Ze.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Ce);let we=me.update(T),ze=T.material;ze.visible&&w.push(T,we,ze,te,Ze.z,null,H)}}else if(T.isMesh||T.isLine||T.isPoints){let qe=H.isArrayCamera?Me:he;if(!T.frustumCulled||T.intersectsFrustum(qe)){let we=me.update(T),ze=T.material;if($&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ze.copy(T.boundingSphere.center)):(we.boundingSphere===null&&we.computeBoundingSphere(),Ze.copy(we.boundingSphere.center)),Ze.applyMatrix4(T.matrixWorld).applyMatrix4(Ce)),Array.isArray(ze)){let Ye=we.groups;for(let mt=0,Pt=Ye.length;mt<Pt;mt++){let L=Ye[mt],W=ze[L.materialIndex];W&&W.visible&&w.push(T,we,W,te,Ze.z,L,H)}}else ze.visible&&w.push(T,we,ze,te,Ze.z,null,H)}}}let ve=T.children;for(let qe=0,we=ve.length;qe<we;qe++)Nr(ve[qe],H,te,$)}function Qh(T,H,te,$){let{opaque:j,transmissive:ve,transparent:qe}=T;b.setupLightsView(te),ge===!0&&ce.setGlobalState(R.clippingPlanes,te),$&&Pe.viewport(D.copy($)),j.length>0&&Qs(j,H,te),ve.length>0&&Qs(ve,H,te),qe.length>0&&Qs(qe,H,te),Pe.buffers.depth.setTest(!0),Pe.buffers.depth.setMask(!0),Pe.buffers.color.setMask(!0),Pe.setPolygonOffset(!1)}function vc(T,H,te,$){if((te.isScene===!0?te.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[$.id]===void 0){let L=Rt.has("EXT_color_buffer_half_float")||Rt.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[$.id]=new oi(1,1,{generateMipmaps:!0,type:L?Ii:ti,minFilter:gi,samples:Math.max(4,Lt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ct.workingColorSpace})}let ve=b.state.transmissionRenderTarget[$.id],qe=$.viewport||D;ve.setSize(qe.z*R.transmissionResolutionScale,qe.w*R.transmissionResolutionScale);let we=R.getRenderTarget(),ze=R.getActiveCubeFace(),Ye=R.getActiveMipmapLevel();R.setRenderTarget(ve),R.getClearColor(O),ee=R.getClearAlpha(),ee<1&&R.setClearColor(16777215,.5),R.clear(),At&&F.render(te);let mt=R.toneMapping;R.toneMapping=Xi;let Pt=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),b.setupLightsView($),ge===!0&&ce.setGlobalState(R.clippingPlanes,$),Qs(T,te,$),ut.updateMultisampleRenderTarget(ve),ut.updateRenderTargetMipmap(ve),Rt.has("WEBGL_multisampled_render_to_texture")===!1){let L=!1;for(let W=0,ne=H.length;W<ne;W++){let Q=H[W],{object:se,geometry:re,material:K,group:Ne}=Q;if(K.side===on&&se.layers.test($.layers)){let Ae=K.side;K.side=Tn,K.needsUpdate=!0,$i(se,te,$,re,K,Ne),K.side=Ae,K.needsUpdate=!0,L=!0}}L===!0&&(ut.updateMultisampleRenderTarget(ve),ut.updateRenderTargetMipmap(ve))}R.setRenderTarget(we,ze,Ye),R.setClearColor(O,ee),Pt!==void 0&&($.viewport=Pt),R.toneMapping=mt}function Qs(T,H,te){let $=H.isScene===!0?H.overrideMaterial:null;for(let j=0,ve=T.length;j<ve;j++){let qe=T[j],{object:we,geometry:ze,group:Ye}=qe,mt=qe.material;mt.allowOverride===!0&&$!==null&&(mt=$),we.layers.test(te.layers)&&$i(we,H,te,ze,mt,Ye)}}function $i(T,H,te,$,j,ve){G!==null&&j.isNodeMaterial&&G.setObject(T,j),T.onBeforeRender(R,H,te,$,j,ve),T.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),j.onBeforeRender(R,H,te,$,T,ve),j.transparent===!0&&j.side===on&&j.forceSinglePass===!1?(j.side=Tn,j.needsUpdate=!0,R.renderBufferDirect(te,H,$,j,T,ve),j.side=Wi,j.needsUpdate=!0,R.renderBufferDirect(te,H,$,j,T,ve),j.side=on):R.renderBufferDirect(te,H,$,j,T,ve),T.onAfterRender(R,H,te,$,j,ve)}function bs(T){let H=0;for(let te of T)te.texture!==null&&H++;return H}function ji(T,H,te){H.isScene!==!0&&(H=lt);let $=rt.get(T),j=b.state.lights,ve=b.state.shadowsArray,qe=j.state.version,we=ue.getParameters(T,j.state,ve,H,te,b.state.lightProbeGridArray),ze=ue.getProgramCacheKey(we),Ye=$.programs;$.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?H.environment:null,$.fog=H.fog;let mt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;$.envMap=C.get(T.envMap||$.environment,mt),$.envMapRotation=$.environment!==null&&T.envMap===null?H.environmentRotation:T.envMapRotation,Ye===void 0&&(T.addEventListener("dispose",Nt),Ye=new Map,$.programs=Ye,$.programVariants=new Map);let Pt=Ye.get(ze);if(Pt!==void 0){if($.currentProgram===Pt&&$.lightsStateVersion===qe)return er(T,we),Pt}else we.uniforms=ue.getUniforms(T),G!==null&&T.isNodeMaterial&&G.build(T,te,we),T.onBeforeCompile(we,R),Pt=ue.acquireProgram(we,ze),Ye.set(ze,Pt),$.uniforms=we.uniforms;let L=$.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(L.clippingPlanes=ce.uniform),er(T,we),$.needsLights=nr(T),$.lightsStateVersion=qe,$.needsLights&&(L.ambientLightColor.value=j.state.ambient,L.lightProbe.value=j.state.probe,L.sunLights.value=j.state.sun,L.sunLightShadows.value=j.state.sunShadow,L.directionalLights.value=j.state.directional,L.directionalLightShadows.value=j.state.directionalShadow,L.spotLights.value=j.state.spot,L.spotLightShadows.value=j.state.spotShadow,L.rectAreaLights.value=j.state.rectArea,L.ltc_1.value=j.state.rectAreaLTC1,L.ltc_2.value=j.state.rectAreaLTC2,L.pointLights.value=j.state.point,L.pointLightShadows.value=j.state.pointShadow,L.hemisphereLights.value=j.state.hemi,L.sunShadowMatrix.value=j.state.sunShadowMatrix,L.sunShadowCascade.value=j.state.sunShadowCascade,L.directionalShadowMatrix.value=j.state.directionalShadowMatrix,L.spotLightMatrix.value=j.state.spotLightMatrix,L.spotLightMap.value=j.state.spotLightMap,L.pointShadowMatrix.value=j.state.pointShadowMatrix),$.numLightProbeGrids=bs(b.state.lightProbeGridArray),$.currentProgram=Pt,$.uniformsList=null,Pt}function Dr(T,H,te,$,j){let ve=rt.get(T),qe=ve.currentProgram.id+","+$+","+j,we=ve.programVariants.get(qe);return we===void 0?(we=ji(T,H,te),ve.programVariants.set(qe,we)):(ve.currentProgram=we,ve.uniformsList=null,ve.outputColorSpace=$,ve.toneMapping=j),we}function eu(T){if(T.uniformsList===null){let H=T.currentProgram.getUniforms();T.uniformsList=Po.seqWithValue(H.seq,T.uniforms)}return T.uniformsList}function er(T,H){let te=rt.get(T);te.outputColorSpace=H.outputColorSpace,te.batching=H.batching,te.batchingColor=H.batchingColor,te.instancing=H.instancing,te.instancingColor=H.instancingColor,te.instancingMorph=H.instancingMorph,te.skinning=H.skinning,te.morphTargets=H.morphTargets,te.morphNormals=H.morphNormals,te.morphColors=H.morphColors,te.morphTargetsCount=H.morphTargetsCount,te.numClippingPlanes=H.numClippingPlanes,te.numIntersection=H.numClipIntersection,te.vertexAlphas=H.vertexAlphas,te.vertexTangents=H.vertexTangents,te.toneMapping=H.toneMapping}function Es(T,H,te,$,j){H.isScene!==!0&&(H=lt),ut.resetTextureUnits();let ve=H.fog,qe=$.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial?H.environment:null,we=q===null?R.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:Ct.workingColorSpace,ze=$.isMeshStandardMaterial||$.isMeshLambertMaterial&&!$.envMap||$.isMeshPhongMaterial&&!$.envMap,Ye=C.get($.envMap||qe,ze),mt=$.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,Pt=!!te.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),L=!!te.morphAttributes.position,W=!!te.morphAttributes.normal,ne=!!te.morphAttributes.color,Q=Xi;$.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(Q=R.toneMapping);let se=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,re=se!==void 0?se.length:0,K=rt.get($),Ne=b.state.lights;if(ge===!0&&(Oe===!0||T!==V)){let $e=T===V&&$.id===z;ce.setState($,T,$e)}let Ae=!1,Xe=!1;$.version===K.__version?K.needsLights&&K.lightsStateVersion!==Ne.state.version||j.isBatchedMesh&&K.batching===!1||!j.isBatchedMesh&&K.batching===!0||j.isBatchedMesh&&K.batchingColor===!0&&j._colorsTexture===null||j.isBatchedMesh&&K.batchingColor===!1&&j._colorsTexture!==null||j.isInstancedMesh&&K.instancing===!1||!j.isInstancedMesh&&K.instancing===!0||j.isSkinnedMesh&&K.skinning===!1||!j.isSkinnedMesh&&K.skinning===!0||j.isInstancedMesh&&K.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&K.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&K.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&K.instancingMorph===!1&&j.morphTexture!==null||K.envMap!==Ye||$.fog===!0&&K.fog!==ve||K.numClippingPlanes!==void 0&&(K.numClippingPlanes!==ce.numPlanes||K.numIntersection!==ce.numIntersection)||K.vertexAlphas!==mt||K.vertexTangents!==Pt||K.morphTargets!==L||K.morphNormals!==W||K.morphColors!==ne||K.morphTargetsCount!==re||K.numLightProbeGrids!==bs(b.state.lightProbeGridArray)?Ae=!0:(K.outputColorSpace!==we||K.toneMapping!==Q)&&(Xe=!0):(Ae=!0,K.__version=$.version);let Fe=K.currentProgram;(Ae===!0||Xe===!0)&&(Fe=Xe===!0?Dr($,H,j,we,Q):ji($,H,j),G&&$.isNodeMaterial&&G.onUpdateProgram($,Fe,K));let ht=!1,Ve=!1,nt=!1,Ge=Fe.getUniforms(),it=K.uniforms;if(Pe.useProgram(Fe.program)&&(ht=!0,Ve=!0,nt=!0),$.id!==z&&(z=$.id,Ve=!0),ht||V!==T){Pe.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Ge.setValue(k,"projectionMatrix",T.projectionMatrix),Ge.setValue(k,"viewMatrix",T.matrixWorldInverse);let gt=Ge.map.cameraPosition;gt!==void 0&&gt.setValue(k,ot.setFromMatrixPosition(T.matrixWorld)),Lt.logarithmicDepthBuffer&&Ge.setValue(k,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&Ge.setValue(k,"isOrthographic",T.isOrthographicCamera===!0),V!==T&&(V=T,Ve=!0,nt=!0)}if(K.needsLights&&(Ne.state.sunShadowMap.length>0&&Ge.setValue(k,"sunShadowMap",Ne.state.sunShadowMap,ut),Ne.state.directionalShadowMap.length>0&&Ge.setValue(k,"directionalShadowMap",Ne.state.directionalShadowMap,ut),Ne.state.spotShadowMap.length>0&&Ge.setValue(k,"spotShadowMap",Ne.state.spotShadowMap,ut),Ne.state.pointShadowMap.length>0&&Ge.setValue(k,"pointShadowMap",Ne.state.pointShadowMap,ut)),j.isSkinnedMesh){Ge.setOptional(k,j,"bindMatrix"),Ge.setOptional(k,j,"bindMatrixInverse");let $e=j.skeleton;$e&&($e.boneTexture===null&&$e.computeBoneTexture(),Ge.setValue(k,"boneTexture",$e.boneTexture,ut))}j.isBatchedMesh&&(Ge.setOptional(k,j,"batchingTexture"),Ge.setValue(k,"batchingTexture",j._matricesTexture,ut),Ge.setOptional(k,j,"batchingIdTexture"),Ge.setValue(k,"batchingIdTexture",j._indirectTexture,ut),Ge.setOptional(k,j,"batchingColorTexture"),j._colorsTexture!==null&&Ge.setValue(k,"batchingColorTexture",j._colorsTexture,ut));let et=te.morphAttributes;if((et.position!==void 0||et.normal!==void 0||et.color!==void 0)&&le.update(j,te,Fe),(Ve||K.receiveShadow!==j.receiveShadow)&&(K.receiveShadow=j.receiveShadow,Ge.setValue(k,"receiveShadow",j.receiveShadow)),($.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial)&&$.envMap===null&&H.environment!==null&&(it.envMapIntensity.value=H.environmentIntensity),it.dfgLUT!==void 0&&(it.dfgLUT.value=LS()),Ve){if(Ge.setValue(k,"toneMappingExposure",R.toneMappingExposure),K.needsLights&&tr(it,nt),ve&&$.fog===!0&&Re.refreshFogUniforms(it,ve),Re.refreshMaterialUniforms(it,$,de,Ue,b.state.transmissionRenderTarget[T.id]),K.needsLights&&K.numLightProbeGrids>0){let $e=v,gt=0;for(let Vt of b.state.lightProbeGridArray)Vt.texture!==null&&($e.textures[gt]=Vt.texture,$e.min[gt]=Vt.boundingBox.min,$e.max[gt]=Vt.boundingBox.max,$e.resolution[gt]=Vt.resolution,gt++);for(let Vt in $e)$e[Vt].length=gt;it.probesSH.value=$e.textures,it.probesMin.value=$e.min,it.probesMax.value=$e.max,it.probesResolution.value=$e.resolution}Po.upload(k,eu(K),it,ut)}if($.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Po.upload(k,eu(K),it,ut),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&Ge.setValue(k,"center",j.center),Ge.setValue(k,"modelViewMatrix",j.modelViewMatrix),Ge.setValue(k,"normalMatrix",j.normalMatrix),Ge.setValue(k,"modelMatrix",j.matrixWorld),$.uniformsGroups!==void 0){let $e=$.uniformsGroups;for(let gt=0,Vt=$e.length;gt<Vt;gt++){let xe=$e[gt];Je.update(xe,Fe),Je.bind(xe,Fe)}}return Fe}function tr(T,H){T.ambientLightColor.needsUpdate=H,T.lightProbe.needsUpdate=H,T.sunLights.needsUpdate=H,T.sunLightShadows.needsUpdate=H,T.directionalLights.needsUpdate=H,T.directionalLightShadows.needsUpdate=H,T.pointLights.needsUpdate=H,T.pointLightShadows.needsUpdate=H,T.spotLights.needsUpdate=H,T.spotLightShadows.needsUpdate=H,T.rectAreaLights.needsUpdate=H,T.hemisphereLights.needsUpdate=H}function nr(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return q},this.setRenderTargetTextures=function(T,H,te){let $=rt.get(T);$.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),rt.get(T.texture).__webglTexture=H,rt.get(T.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:te,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,H){let te=rt.get(T);te.__webglFramebuffer=H,te.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(T,H=0,te=0){q=T,X=H,I=te;let $=null,j=!1,ve=!1;if(T){let we=rt.get(T);if(we.__useDefaultFramebuffer!==void 0){Pe.bindFramebuffer(k.FRAMEBUFFER,we.__webglFramebuffer),D.copy(T.viewport),Z.copy(T.scissor),ie=T.scissorTest,Pe.viewport(D),Pe.scissor(Z),Pe.setScissorTest(ie),z=-1;return}else if(we.__webglFramebuffer===void 0)ut.setupRenderTarget(T);else if(we.__hasExternalTextures)ut.rebindTextures(T,rt.get(T.texture).__webglTexture,rt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let mt=T.depthTexture;if(we.__boundDepthTexture!==mt){if(mt!==null&&rt.has(mt)&&(T.width!==mt.image.width||T.height!==mt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ut.setupDepthRenderbuffer(T)}}let ze=T.texture;(ze.isData3DTexture||ze.isDataArrayTexture||ze.isCompressedArrayTexture)&&(ve=!0);let Ye=rt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ye[H])?$=Ye[H][te]:$=Ye[H],j=!0):T.samples>0&&ut.useMultisampledRTT(T)===!1?$=rt.get(T).__webglMultisampledFramebuffer:Array.isArray(Ye)?$=Ye[te]:$=Ye,D.copy(T.viewport),Z.copy(T.scissor),ie=T.scissorTest}else D.copy(We).multiplyScalar(de).floor(),Z.copy(at).multiplyScalar(de).floor(),ie=ct;if(te!==0&&($=Y),Pe.bindFramebuffer(k.FRAMEBUFFER,$)&&Pe.drawBuffers(T,$),Pe.viewport(D),Pe.scissor(Z),Pe.setScissorTest(ie),j){let we=rt.get(T.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+H,we.__webglTexture,te)}else if(ve){let we=H;for(let ze=0;ze<T.textures.length;ze++){let Ye=rt.get(T.textures[ze]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+ze,Ye.__webglTexture,te,we)}}else if(T!==null&&te!==0){let we=rt.get(T.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,we.__webglTexture,te)}z=-1};function Mc(T){let H=rt.get(T);return(H.__readFormat!==T.format||H.__readType!==T.type)&&(H.__readFormat=T.format,H.__readType=T.type,H.__formatReadable=Lt.textureFormatReadable(T.format),H.__typeReadable=Lt.textureTypeReadable(T.type)),H}this.readRenderTargetPixels=function(T,H,te,$,j,ve,qe,we=0){if(!(T&&T.isWebGLRenderTarget)){dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ze=rt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&qe!==void 0&&(ze=ze[qe],Array.isArray(ze)&&(ze=ze[0])),ze){Pe.bindFramebuffer(k.FRAMEBUFFER,ze);try{let Ye=T.textures[we],mt=Ye.format,Pt=Ye.type;T.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+we);let L=Mc(Ye);if(L.__formatReadable===!1){dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(L.__typeReadable===!1){dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=T.width-$&&te>=0&&te<=T.height-j&&k.readPixels(H,te,$,j,ye.convert(mt),ye.convert(Pt),ve)}finally{let Ye=q!==null?rt.get(q).__webglFramebuffer:null;Pe.bindFramebuffer(k.FRAMEBUFFER,Ye)}}},this.readRenderTargetPixelsAsync=async function(T,H,te,$,j,ve,qe,we=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ze=rt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&qe!==void 0&&(ze=ze[qe],Array.isArray(ze)&&(ze=ze[0])),ze)if(H>=0&&H<=T.width-$&&te>=0&&te<=T.height-j){Pe.bindFramebuffer(k.FRAMEBUFFER,ze);let Ye=T.textures[we],mt=Ye.format,Pt=Ye.type;T.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+we);let L=Mc(Ye);if(L.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(L.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let W=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,W),k.bufferData(k.PIXEL_PACK_BUFFER,ve.byteLength,k.STREAM_READ),k.readPixels(H,te,$,j,ye.convert(mt),ye.convert(Pt),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null);let ne=q!==null?rt.get(q).__webglFramebuffer:null;Pe.bindFramebuffer(k.FRAMEBUFFER,ne);let Q=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Lm(k,Q,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,W),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,ve),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(W),k.deleteSync(Q),ve}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,H=null,te=0){let $=Math.pow(2,-te),j=Math.floor(T.image.width*$),ve=Math.floor(T.image.height*$),qe=H!==null?H.x:0,we=H!==null?H.y:0;ut.setTexture2D(T,0),k.copyTexSubImage2D(k.TEXTURE_2D,te,0,0,qe,we,j,ve),Pe.unbindTexture()},this.copyTextureToTexture=function(T,H,te=null,$=null,j=0,ve=0){let qe,we,ze,Ye,mt,Pt,L,W,ne,Q=T.isCompressedTexture?T.mipmaps[ve]:T.image;if(te!==null)qe=te.max.x-te.min.x,we=te.max.y-te.min.y,ze=te.isBox3?te.max.z-te.min.z:1,Ye=te.min.x,mt=te.min.y,Pt=te.isBox3?te.min.z:0;else{let Ge=Math.pow(2,-j);qe=Math.floor(Q.width*Ge),we=Math.floor(Q.height*Ge),T.isDataArrayTexture?ze=Q.depth:T.isData3DTexture?ze=Math.floor(Q.depth*Ge):ze=1,Ye=0,mt=0,Pt=0}$!==null?(L=$.x,W=$.y,ne=$.z):(L=0,W=0,ne=0);let se=ye.convert(H.format),re=ye.convert(H.type),K;H.isData3DTexture?(ut.setTexture3D(H,0),K=k.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(ut.setTexture2DArray(H,0),K=k.TEXTURE_2D_ARRAY):(ut.setTexture2D(H,0),K=k.TEXTURE_2D),Pe.activeTexture(k.TEXTURE0),Pe.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,H.flipY),Pe.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),Pe.pixelStorei(k.UNPACK_ALIGNMENT,H.unpackAlignment);let Ne=Pe.getParameter(k.UNPACK_ROW_LENGTH),Ae=Pe.getParameter(k.UNPACK_IMAGE_HEIGHT),Xe=Pe.getParameter(k.UNPACK_SKIP_PIXELS),Fe=Pe.getParameter(k.UNPACK_SKIP_ROWS),ht=Pe.getParameter(k.UNPACK_SKIP_IMAGES);Pe.pixelStorei(k.UNPACK_ROW_LENGTH,Q.width),Pe.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Q.height),Pe.pixelStorei(k.UNPACK_SKIP_PIXELS,Ye),Pe.pixelStorei(k.UNPACK_SKIP_ROWS,mt),Pe.pixelStorei(k.UNPACK_SKIP_IMAGES,Pt);let Ve=T.isDataArrayTexture||T.isData3DTexture,nt=H.isDataArrayTexture||H.isData3DTexture;if(T.isDepthTexture){let Ge=rt.get(T),it=rt.get(H),et=rt.get(Ge.__renderTarget),$e=rt.get(it.__renderTarget);Pe.bindFramebuffer(k.READ_FRAMEBUFFER,et.__webglFramebuffer),Pe.bindFramebuffer(k.DRAW_FRAMEBUFFER,$e.__webglFramebuffer);for(let gt=0;gt<ze;gt++)Ve&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,rt.get(T).__webglTexture,j,Pt+gt),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,rt.get(H).__webglTexture,ve,ne+gt)),k.blitFramebuffer(Ye,mt,Ye+qe,mt+we,L,W,L+qe,W+we,k.DEPTH_BUFFER_BIT,k.NEAREST);Pe.bindFramebuffer(k.READ_FRAMEBUFFER,null),Pe.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(j!==0||T.isRenderTargetTexture||rt.has(T)){let Ge=rt.get(T),it=rt.get(H);Pe.bindFramebuffer(k.READ_FRAMEBUFFER,U),Pe.bindFramebuffer(k.DRAW_FRAMEBUFFER,B);for(let et=0;et<ze;et++)Ve?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ge.__webglTexture,j,Pt+et):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Ge.__webglTexture,j),nt?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,it.__webglTexture,ve,ne+et):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,it.__webglTexture,ve),j!==0?k.blitFramebuffer(Ye,mt,Ye+qe,mt+we,L,W,L+qe,W+we,k.COLOR_BUFFER_BIT,k.NEAREST):nt?k.copyTexSubImage3D(K,ve,L,W,ne+et,Ye,mt,qe,we):k.copyTexSubImage2D(K,ve,L,W,Ye,mt,qe,we);Pe.bindFramebuffer(k.READ_FRAMEBUFFER,null),Pe.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else nt?T.isDataTexture||T.isData3DTexture?k.texSubImage3D(K,ve,L,W,ne,qe,we,ze,se,re,Q.data):H.isCompressedArrayTexture?k.compressedTexSubImage3D(K,ve,L,W,ne,qe,we,ze,se,Q.data):k.texSubImage3D(K,ve,L,W,ne,qe,we,ze,se,re,Q):T.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,ve,L,W,qe,we,se,re,Q.data):T.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,ve,L,W,Q.width,Q.height,se,Q.data):k.texSubImage2D(k.TEXTURE_2D,ve,L,W,qe,we,se,re,Q);Pe.pixelStorei(k.UNPACK_ROW_LENGTH,Ne),Pe.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Ae),Pe.pixelStorei(k.UNPACK_SKIP_PIXELS,Xe),Pe.pixelStorei(k.UNPACK_SKIP_ROWS,Fe),Pe.pixelStorei(k.UNPACK_SKIP_IMAGES,ht),ve===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&k.generateMipmap(K),Pe.unbindTexture()},this.initRenderTarget=function(T){rt.get(T).__webglFramebuffer===void 0&&ut.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?ut.setTextureCube(T,0):T.isData3DTexture?ut.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?ut.setTexture2DArray(T,0):ut.setTexture2D(T,0),Pe.unbindTexture()},this.resetState=function(){X=0,I=0,q=null,Pe.reset(),Te.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ct._getUnpackColorSpace()}};var wh=class extends Ls{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new mi;e.deleteAttribute("uv");let t=new Kt({side:Tn}),n=new Kt,s=new Vi(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Wt(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new ls(e,n,6),a=new Yt;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let c=new Wt(e,Do(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let l=new Wt(e,Do(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);let h=new Wt(e,Do(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new Wt(e,Do(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new Wt(e,Do(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new Wt(e,Do(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Do(i){return new Pa({color:0,emissive:16777215,emissiveIntensity:i})}function Li(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new Dt;c.morphTargetsRelative=a;let l=0;for(let h=0;h<i.length;++h){let u=i[h],d=0,f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(u.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,h),l+=p}}if(t){let h=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+h);h+=i[d].attributes.position.count}c.setIndex(u)}for(let h in r){let u=M0(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let _=0;_<o[h].length;++_)f.push(o[h][_][d]);let p=M0(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(p)}}}return c}function M0(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new Qt(o,t,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let u=c/t;for(let d=0,f=h.count;d<f;d++)for(let p=0;p<t;p++){let _=h.getComponent(d,p);a.setComponent(d+u,p,_)}}else o.set(h.array,c);c+=h.count*t}return s!==void 0&&(a.gpuType=s),a}function Yd(i,e){if(e===_d)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Co||e===Za){let t=i.getIndex();if(t===null){let r=[],o=i.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)r.push(a);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Co)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var S0={cyan:{accent:"#22c6e3",glow:"#4ceffe",deep:"#1999b6"},magenta:{accent:"#ff1f8e",glow:"#c040ff",deep:"#c4126a"},violet:{accent:"#7b2cff",glow:"#a46bff",deep:"#5418c9"},cobalt:{accent:"#1f4dff",glow:"#5a85ff",deep:"#1636b8"},lime:{accent:"#bff21a",glow:"#d8ff3c",deep:"#7fae00"}};function b0(i,{darkEnv:e=null}={}){let t=r=>new Gt(r),n=r=>new Kt(r),s={color:"#eef1f6",roughness:.42,metalness:0,transparent:!0,opacity:.55,depthWrite:!1,side:on,clearcoat:1,clearcoatRoughness:.06,iridescence:.3,iridescenceIOR:1.3};return{pal:i,shell:t({color:"#eceef1",roughness:.3,metalness:0,clearcoat:1,clearcoatRoughness:.06}),shellIn:t({color:"#dfe2e7",roughness:.55,metalness:0,clearcoat:.3,clearcoatRoughness:.3}),accent:t({color:i.accent,roughness:.26,metalness:0,clearcoat:1,clearcoatRoughness:.06}),anodized:t({color:i.accent,roughness:.3,metalness:.6,clearcoat:.6,clearcoatRoughness:.12}),glow:n({color:"#000000",emissive:i.glow,emissiveIntensity:2.2}),graphite:n({color:"#2b2f36",roughness:.38,metalness:.7}),gunmetal:n({color:"#4d545e",roughness:.28,metalness:.9}),black:t({color:"#0b0c0f",roughness:.3,metalness:.1,clearcoat:.8,clearcoatRoughness:.12,envMap:e}),steel:n({color:"#c3c9d1",roughness:.2,metalness:1}),rubber:n({color:"#17181b",roughness:.78,metalness:0}),pcb:n({color:"#121a26",roughness:.55,metalness:.15}),lens:t({color:"#020203",roughness:.04,metalness:0,clearcoat:1,clearcoatRoughness:.02,envMap:e,envMapIntensity:1.4}),glass:t({color:"#ffffff",roughness:.02,metalness:0,transmission:1,thickness:.04,ior:1.45,specularIntensity:.7,clearcoat:1,clearcoatRoughness:0,envMapIntensity:1}),frost:t(s),frostTint:t({...s,color:"#ffffff",vertexColors:!0}),jelly:t({color:i.accent,roughness:.22,metalness:0,transparent:!0,opacity:.42,depthWrite:!1,side:on,clearcoat:1,clearcoatRoughness:.08,emissive:i.accent,emissiveIntensity:.05}),jellyEdge:n({color:i.deep,emissive:i.accent,emissiveIntensity:.5,roughness:.3}),clearPlastic:t({color:"#f4fbff",roughness:.12,metalness:0,transparent:!0,opacity:.45,depthWrite:!1,side:on,clearcoat:1,clearcoatRoughness:.04}),chrome:n({color:"#e9edf2",roughness:.12,metalness:1}),deep:t({color:i.deep,roughness:.3,metalness:.4,clearcoat:.6,clearcoatRoughness:.12})}}function Ah(i,e=.03,{ribs:t=40,depth:n=.18,seg:s=null,radial:r=10}={}){let o=new Qn(i.map(f=>f.isVector3?f:new A(...f))),a=o.getLength(),c=s??Math.max(24,Math.round(a*t*4)),l=new Ri(o,c,e,r,!1),h=l.attributes.position,u=new A,d=new A;for(let f=0;f<=c;f++){o.getPointAt(f/c,u);let p=1+n*Math.sin(f/c*a*t*Math.PI*2);for(let _=0;_<=r;_++){let g=f*(r+1)+_;d.fromBufferAttribute(h,g).sub(u).multiplyScalar(p).add(u),h.setXYZ(g,d.x,d.y,d.z)}}return l.computeVertexNormals(),l}function Rh(i,e,t,n=32,s=10){let r=new Qn(i.map(h=>h.isVector3?h:new A(...h))),o=new Ri(r,n,1,s,!1),a=o.attributes.position,c=new A,l=new A;for(let h=0;h<=n;h++){r.getPointAt(h/n,c);let u=e+(t-e)*Math.pow(h/n,.8);for(let d=0;d<=s;d++){let f=h*(s+1)+d;l.fromBufferAttribute(a,f).sub(c).multiplyScalar(u).add(c),a.setXYZ(f,l.x,l.y,l.z)}}return o.computeVertexNormals(),o}function be(i,e,{cast:t=!0,receive:n=!0}={}){let s=new Wt(i,e);return s.castShadow=t,s.receiveShadow=n,s}var tc=i=>Li(i.map(e=>e.index?e.toNonIndexed():e),!1);function xi(i,{u:e=[0,1,16],v:t=[0,1,16],thick:n=.02}={}){let[s,r,o]=e,[a,c,l]=t,h=(b,y)=>i(s+(r-s)*(b/o),a+(c-a)*(y/l)),u=Math.abs(r-s)*.001,d=Math.abs(c-a)*.001,f=(b,y,S)=>Math.max(Math.min(y,S),b),p=(b,y,S)=>Math.min(Math.max(y,S),b),_=(b,y)=>{let S=s+(r-s)*(b/o),P=a+(c-a)*(y/l),R=Math.sign(r-s)||1,N=Math.sign(c-a)||1,G=i(p(S+R*u,s,r),P).sub(i(f(S-R*u,s,r),P)).multiplyScalar(R),Y=i(S,p(P+N*d,a,c)).sub(i(S,f(P-N*d,a,c))).multiplyScalar(N);return G.cross(Y).normalize()},g=[],m=[],M=b=>{let y=g.length/3;for(let S=0;S<=l;S++)for(let P=0;P<=o;P++){let R=h(P,S).addScaledVector(_(P,S),b*n/2);g.push(R.x,R.y,R.z)}for(let S=0;S<l;S++)for(let P=0;P<o;P++){let R=y+S*(o+1)+P,N=R+1,G=R+(o+1),Y=G+1;b>0?m.push(R,N,Y,R,Y,G):m.push(R,Y,N,R,G,Y)}};M(1),M(-1);let x=b=>{let y=g.length/3;for(let[S,P]of b){let R=h(S,P),N=_(S,P),G=R.clone().addScaledVector(N,n/2),Y=R.clone().addScaledVector(N,-n/2);g.push(G.x,G.y,G.z,Y.x,Y.y,Y.z)}for(let S=0;S<b.length-1;S++){let P=y+S*2;m.push(P,P+1,P+3,P,P+3,P+2)}},v=b=>Array.from({length:b+1},(y,S)=>S);x(v(o).map(b=>[b,0])),x(v(o).map(b=>[b,l]).reverse()),x(v(l).map(b=>[0,b]).reverse()),x(v(l).map(b=>[o,b]));let w=new Dt;return w.setAttribute("position",new ft(g,3)),w.setIndex(m),w.computeVertexNormals(),w}function xs({teeth:i=24,r:e=.3,depth:t=null,thick:n=.04,hole:s=null,spokes:r=0}={}){t=t??e*.09;let o=new Os,a=i*4;for(let h=0;h<=a;h++){let u=h/a*Math.PI*2,d=h%4,f=d===1||d===2?e:e-t,p=Math.cos(u)*f,_=Math.sin(u)*f;h===0?o.moveTo(p,_):o.lineTo(p,_)}let c=s??e*.32;if(c>0){let h=new Fs;h.absarc(0,0,c,0,Math.PI*2,!0),o.holes.push(h)}if(r>0){let h=e-t*2.6;for(let u=0;u<r;u++){let d=u/r*Math.PI*2+.22,f=(u+1)/r*Math.PI*2-.22,p=new Fs;p.absarc(0,0,h,d,f,!1),p.absarc(0,0,c*1.6,f,d,!0),o.holes.push(p)}}let l=new gr(o,{depth:n,bevelEnabled:!0,bevelThickness:n*.12,bevelSize:n*.1,bevelSegments:1,curveSegments:6});return l.translate(0,0,-n/2),l.rotateX(-Math.PI/2),l}function E0(i=.018,e=.012,t=.03){let n=new Ot(i,i,e,6).translate(0,e/2,0),s=new Ot(i*.55,i*.62,e*.35,16).translate(0,e+e*.17,0),r=new Ot(i*.42,i*.42,t,10).translate(0,-t/2,0);return tc([n,s,r])}function nc(i,e=.012,t=48,n=8){let s=new Qn(i.map(r=>r.isVector3?r:new A(...r)));return new Ri(s,t,e,n,!1)}var Ke=Math.PI*2,De=Math.PI/180,Nn=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),pt=(i,e,t)=>i+(e-i)*t,Gs=i=>(i=Nn(i),i*i*i*(i*(i*6-15)+10));var T0=i=>1-Math.pow(1-Nn(i),3);var Kd=i=>(i=Nn(i),i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2);function bn(i=1){let e=i>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}var ys=(i,e,t)=>Gs((i-e)/(t-e)),Zd=new Ft,Ch=class{constructor({reach:e=.62,seed:t=9}={}){this.reach=e,this.parts=[],this.debris=[],this.rand=bn(t)}add(e,{dir:t=[0,1,0],dist:n=.5,s=0,f:r=1,spin:o=null,rate:a=0,raxis:c=[0,1,0],layer:l="body",name:h="",count:u=1}={}){return this.parts.push({obj:e,layer:l,name:h||e.name||l,count:u,dir:new A(...t).normalize(),dist:n,s,f:r,rate:a,raxis:new A(...c).normalize(),spin:o?{axis:new A(...o.axis).normalize(),ang:o.ang}:null,home:e.position.clone(),q0:e.quaternion.clone()}),e}addDebris(e,t,n){let s=this.rand;return e.rotation.set(s()*6.28,s()*6.28,s()*6.28),this.debris.push({obj:e,home:e.position.clone(),q0:e.quaternion.clone(),dir:new A(s()*2-1,s()*1.6-.5,s()*2-1).normalize(),dist:t+(n-t)*s(),spin:new A(s()-.5,s()-.5,s()-.5).normalize(),ang:1+s()*2.5,s:s()*.15}),e}freeze(){for(let e of this.parts)e.home.copy(e.obj.position),e.q0.copy(e.obj.quaternion);for(let e of this.debris)e.home.copy(e.obj.position),e.q0.copy(e.obj.quaternion);return this.total=this.parts.reduce((e,t)=>e+t.count,0),this}pose(e,t=0){e=Nn(e);let n=this.reach,s=0,r={};for(let o of this.parts){let a=ys(e,o.s,o.f);o.obj.position.copy(o.home).addScaledVector(o.dir,o.dist*a*n),(o.spin||o.rate)&&(o.obj.quaternion.copy(o.q0),o.spin&&o.obj.quaternion.multiply(Zd.setFromAxisAngle(o.spin.axis,o.spin.ang*a)),o.rate&&o.obj.quaternion.multiply(Zd.setFromAxisAngle(o.raxis,o.rate*t))),r[o.layer]??={placed:0,total:0},r[o.layer].total+=o.count,a<.02&&(s+=o.count,r[o.layer].placed+=o.count)}for(let o of this.debris){let a=Math.pow(ys(e,o.s,.95),.75);o.obj.position.copy(o.home).addScaledVector(o.dir,o.dist*a*n),o.obj.quaternion.copy(o.q0).multiply(Zd.setFromAxisAngle(o.spin,o.ang*a+.9*t*a));let c=ys(e,o.s*.5,o.s*.5+.1);o.obj.scale.setScalar(Math.max(1e-4,c)),o.obj.visible=c>.001}return{placed:s,total:this.total,perLayer:r}}};var Jd=new A(0,1,0),ic=new He,Ih=new He,MT=new He,ST=new A,bT=new Ft,NS=new A,DS=new Ft,US=new A;function FS(i,e=4e3){i.updateWorldMatrix(!0,!0),Ih.copy(i.matrixWorld).invert();let t=[],n=new A,s=0;i.traverse(o=>{o.isMesh&&(s+=o.geometry.attributes.position.count)});let r=Math.max(1,Math.floor(s/e));return i.traverse(o=>{if(!o.isMesh)return;ic.multiplyMatrices(Ih,o.matrixWorld);let a=o.geometry.attributes.position;for(let c=0;c<a.count;c+=r)t.push(n.fromBufferAttribute(a,c).applyMatrix4(ic).clone())}),t}function OS(i){let e=new A;for(let s of i)e.add(s);e.divideScalar(i.length);let t=[[0,0,0],[0,0,0],[0,0,0]];for(let s of i){let r=[s.x-e.x,s.y-e.y,s.z-e.z];for(let o=0;o<3;o++)for(let a=0;a<3;a++)t[o][a]+=r[o]*r[a]}let n=[[1,0,0],[0,1,0],[0,0,1]];for(let s=0;s<24;s++)for(let[r,o]of[[0,1],[0,2],[1,2]]){if(Math.abs(t[r][o])<1e-12)continue;let a=.5*Math.atan2(2*t[r][o],t[o][o]-t[r][r]),c=Math.cos(a),l=Math.sin(a);for(let h=0;h<3;h++){let u=t[h][r],d=t[h][o];t[h][r]=c*u-l*d,t[h][o]=l*u+c*d}for(let h=0;h<3;h++){let u=t[r][h],d=t[o][h];t[r][h]=c*u-l*d,t[o][h]=l*u+c*d}for(let h=0;h<3;h++){let u=n[h][r],d=n[h][o];n[h][r]=c*u-l*d,n[h][o]=l*u+c*d}}return[0,1,2].map(s=>({val:t[s][s],dir:new A(n[0][s],n[1][s],n[2][s]).normalize()})).sort((s,r)=>s.val-r.val)}function BS(i,e){let t=FS(i).map(_=>_.multiply(e)),[n,s,r]=OS(t),o=t.reduce((_,g)=>_+g.dot(n.dir),0)/t.length,a=t.reduce((_,g)=>_+(g.dot(n.dir)-o)**3,0),c=n.dir.clone().multiplyScalar(a<0?-1:1),l=r.dir.clone().sub(c.clone().multiplyScalar(r.dir.dot(c))).normalize(),h=new A().crossVectors(l,c).normalize(),u=new He().set(l.x,l.y,l.z,0,c.x,c.y,c.z,0,h.x,h.y,h.z,0,0,0,0,1),d=new Ft().setFromRotationMatrix(u),f=new un;for(let _ of t)f.expandByPoint(_.clone().applyQuaternion(d));let p=f.getSize(new A);return{quat:d,box:f,w:p.x,h:p.y,d:p.z}}var zS=(i,e,t,n,s,r)=>{let o=1-r;return i.set(0,0,0).addScaledVector(e,o*o*o).addScaledVector(t,3*o*o*r).addScaledVector(n,3*o*r*r).addScaledVector(s,r*r*r)},Ph=class{constructor({floorY:e=-1.5,gap:t=.05,shelfGap:n=.12}={}){this.floorY=e,this.gap=t,this.shelfGap=n,this.parts=[]}add(e,{layer:t,from:n=[0,1,0],dist:s=.35,spin:r=0,group:o=null,cols:a=null,seq:c=null,name:l="",count:h=1}={}){return this.parts.push({obj:e,layer:t,from:new A(...n).normalize(),dist:s,spin:r,count:h,group:o??`${t}#${this.parts.length}`,cols:a,seq:c,name:l||e.name||t}),e}byLayer(e){return this.parts.filter(t=>t.layer===e)}freeze({root:e,layers:t,center:n=[0,0],width:s=7,plan:r={}}){this.root=e,this.layers=t,e.updateWorldMatrix(!0,!0);let o=new Map(t.map((m,M)=>[m,M])),a=new Map;for(let m of[...this.parts].sort((M,x)=>(o.get(M.layer)??99)-(o.get(x.layer)??99)))a.has(m.group)||a.set(m.group,[]),a.get(m.group).push(m);for(let m of this.parts){let M=m.obj;m.homeLocal={pos:M.position.clone(),quat:M.quaternion.clone(),scale:M.scale.clone()},m.homeScale=new A,M.matrixWorld.decompose(new A,new Ft,m.homeScale),m.lay=BS(M,m.homeScale);let x=(r[m.group]?.rot??0)+(r[m.group]?.flip?180:0);if(x){let v=new Ft().setFromAxisAngle(Jd,x*Math.PI/180);m.lay.quat.premultiply(v),m.lay.box.applyMatrix4(new He().makeRotationFromQuaternion(v));let w=m.lay.box.getSize(new A);m.lay.w=w.x,m.lay.d=w.z}}let c=(m,M,x)=>{let v=m.lay.box.getCenter(new A);m.flat={pos:new A(M-v.x,this.floorY-m.lay.box.min.y+.002,x-v.z),quat:m.lay.quat.clone()}},l=new un,h=(m,M={})=>{if(M.chain){let S=M.gap??.004,P=M.flip?[...m].reverse():m;return{items:P,chain:!0,g:S,w:P.reduce((R,N)=>R+N.lay.w,0)+S*(P.length-1),d:Math.max(...P.map(R=>R.lay.d))}}let x=Math.max(1,Math.min(M.cols??m[0].cols??m.length,m.length)),v=Math.max(...m.map(S=>S.lay.w)),w=Math.max(...m.map(S=>S.lay.d)),b=M.gap??Math.max(.012,Math.min(this.gap,.35*Math.max(v,w)));M.w&&x>1&&(b=Math.max(.004,(M.w-x*v)/(x-1)));let y=Math.ceil(m.length/x);return{items:m,cols:x,cw:v,cd:w,g:b,w:x*v+(x-1)*b,d:y*w+(y-1)*b}},u=(m,M,x)=>{if(m.chain){let v=M;for(let w of m.items)c(w,v+w.lay.w/2,x+m.d/2),v+=w.lay.w+m.g}else m.items.forEach((v,w)=>c(v,M+w%m.cols*(m.cw+m.g)+m.cw/2,x+Math.floor(w/m.cols)*(m.cd+m.g)+m.cd/2));l.expandByPoint(new A(M,this.floorY,x)),l.expandByPoint(new A(M+m.w,this.floorY,x+m.d))},d=[];for(let[m,M]of a){let x=r[m];x?u(h(M,x),x.x,x.z):d.push(h(M))}let f=[],p=null;for(let m of d){let M=Math.max(this.gap*1.6,m.g*3);!p||p.w+M+m.w>s?(p={blocks:[],w:0,d:0},f.push(p)):p.w+=M,m.x=p.w,p.w+=m.w,p.d=Math.max(p.d,m.d),p.blocks.push(m)}let _=f.reduce((m,M)=>m+M.d,0)+this.shelfGap*Math.max(0,f.length-1),g=l.isEmpty()?n[1]-_/2:l.max.z+this.shelfGap*2;for(let m of f){let M=n[0]-m.w/2;for(let x of m.blocks)u(x,M+x.x,g+(m.d-x.d)/2);g+=m.d+this.shelfGap}return this.floorBox=l,this.total=this.parts.reduce((m,M)=>m+M.count,0),this}schedule({collapse:e=null,windows:t,dur:n=.8,durs:s={}}){let r=bn(7);for(let o of this.parts)if(o.c0=o.c1=-1,e){let[a,c]=e,l=Math.min(.9,(c-a)*.7);o.c0=a+r()*(c-a-l),o.c1=o.c0+l}for(let o of this.layers){let a=t[o],c=this.byLayer(o);if(!a){for(let d of c)d.a0=d.a1=-1;continue}let l=s[o]??n,h=[...new Set(c.map((d,f)=>d.seq??f))].sort((d,f)=>d-f),u=Math.max(0,a[1]-a[0]-l);c.forEach((d,f)=>{let p=h.indexOf(d.seq??f);d.a0=a[0]+(h.length>1?u*(p/(h.length-1)):0),d.a1=d.a0+l})}return this.events=this.parts.filter(o=>o.a1>0).map(o=>({t:o.a1,layer:o.layer,part:o})).sort((o,a)=>o.t-a.t),this.landings=this.parts.filter(o=>o.c1>0).map(o=>o.c1).sort((o,a)=>o-a),this}phase(e,t){return e.c0>=0&&t<e.c0?["home",1]:e.c0>=0&&t<e.c1?["collapse",(t-e.c0)/(e.c1-e.c0)]:e.a0<0||t<e.a0?e.c0>=0||e.a0>=0?["floor",0]:["home",1]:t<e.a1?["build",(t-e.a0)/(e.a1-e.a0)]:["home",1]}restore(){for(let e of this.parts)e.obj.position.copy(e.homeLocal.pos),e.obj.quaternion.copy(e.homeLocal.quat),e.obj.scale.copy(e.homeLocal.scale)}at(e,t,n,s,r,o){let a=n.pos.clone().addScaledVector(s,e.dist),c=.78;if(t<c){let l=Kd(t/c),h=.5+.12*e.flat.pos.distanceTo(a),u=e.flat.pos.clone().addScaledVector(Jd,h),d=a.clone().addScaledVector(s,e.dist*.9).addScaledVector(Jd,.15);zS(r,e.flat.pos,u,d,a,l),o.slerpQuaternions(e.flat.quat,n.quat,Gs((t/c-.05)/.85))}else{let l=T0((t-c)/(1-c));r.copy(a).lerp(n.pos,l),o.copy(n.quat),e.spin&&o.premultiply(DS.setFromAxisAngle(s,e.spin*Math.PI*2*(1-l)))}}apply(e){this.root.updateWorldMatrix(!0,!0);let t=this.root.getWorldQuaternion(new Ft),n=new A,s=new Ft,r={pos:new A,quat:new Ft},o=new A,a=0,c={};for(let l of this.parts){let[h,u]=this.phase(l,e);if(c[l.layer]??={placed:0,total:0},c[l.layer].total+=l.count,h==="home"){a+=l.count,c[l.layer].placed+=l.count;continue}let d=l.obj;h==="floor"?(n.copy(l.flat.pos),s.copy(l.flat.quat)):(d.updateWorldMatrix(!0,!1),d.matrixWorld.decompose(r.pos,r.quat,NS),o.copy(l.from).applyQuaternion(t),this.at(l,h==="collapse"?1-Kd(u):u,r,o,n,s)),ic.compose(n,s,l.homeScale),Ih.copy(d.parent.matrixWorld).invert(),ic.premultiply(Ih),ic.decompose(d.position,d.quaternion,US),d.updateMatrixWorld(!0)}return{placed:a,total:this.total,perLayer:c}}};var yi=(i,e,t)=>new He().makeTranslation(i,e,t);function HS(i){let e=(n,s,r=14)=>new Ot(n,n,s,r),t=(n,s,r)=>new mi(n,s,r);return[(n,s)=>[[e(.016*n,.07*n).applyMatrix4(yi(0,.035*n,0)),i.black],[e(.006*n,.03*n,8).applyMatrix4(yi(0,.08*n,0)),i.steel]],(n,s)=>{let r=.07*n,o=s()<.5?i.graphite:i.black;return[[nc([[-r,.004,0],[-r*.3,.035*n,r*.2],[r*.4,.03*n,r*.3],[r,.004,r*.1]],.007*n,20,6),o]]},(n,s)=>{let r=[[t(.1*n,.008,.066*n).applyMatrix4(yi(0,.004,0)),i.pcb]];for(let o=0;o<3;o++)r.push([t(.02*n,.009,.018*n).applyMatrix4(yi((-.03+o*.03)*n,.012,(s()-.5)*.03*n)),o===1?i.accent:i.black]);return r},(n,s)=>[[t(.06*n,.03*n,.04*n).applyMatrix4(yi(0,.015*n,0)),s()<.5?i.graphite:i.black],[e(.008*n,.012*n,10).applyMatrix4(yi(.012*n,.035*n,0)),i.steel]],(n,s)=>[[xs({teeth:10+Math.floor(s()*6),r:.032*n,thick:.01*n}).applyMatrix4(yi(0,.012*n,0)),i.graphite],[e(.01*n,.024*n,12).applyMatrix4(yi(0,.012*n,0)),i.gunmetal]],(n,s)=>{let r=[],o=3+Math.floor(s()*2);for(let a=0;a<o;a++){let c=(a-(o-1)/2)*.011*n;r.push([nc([[-.08*n,.006,c],[-.02*n,.022*n,c*1.4],[.04*n,.018*n,c*1.2],[.09*n,.006,c]],.0045*n,18,6),a%3===2?i.accent:i.black])}return r},(n,s)=>[[t(.04*n,.03*n,.034*n).applyMatrix4(yi(0,.015*n,0)),i.black],[e(.007*n,.01*n,6).applyMatrix4(yi(.006*n,.035*n,.004*n)),i.steel]],(n,s)=>[[e(.02*n,.012*n,16).applyMatrix4(yi(0,.006*n,0)),i.black],[e(.014*n,.03*n,16).applyMatrix4(yi(0,.02*n,0)),i.steel]]]}function $d(i,{count:e=120,place:t,seed:n=5,size:s=[.9,1.5]}){let r=bn(n),o=HS(i),a=[],c=new A(0,1,0);for(let l=0;l<e;l++){let{pos:h,normal:u}=t(r,l),d=s[0]+r()*(s[1]-s[0]),f=Math.floor(r()*o.length),p=new Map;for(let[g,m]of o[f](d,r))p.has(m)||p.set(m,[]),p.get(m).push(g);let _=new je;for(let[g,m]of p)_.add(be(tc(m),g));_.quaternion.setFromUnitVectors(c,u.clone().normalize()),_.rotateY(r()*Math.PI*2),_.position.copy(h),_.userData.kind=f,a.push(_)}return a}var oc=1,Xs=(i,e=6)=>Math.max(e,Math.round(i*oc)),Mt=(i,e,t)=>new He().makeTranslation(i,e,t),U0=i=>new He().makeRotationX(i),Dh=i=>new He().makeRotationY(i),F0=i=>new He().makeRotationZ(i),Un=(...i)=>i.reduce((e,t)=>e.multiply(t),new He),Vs=()=>F0(-Math.PI/2),O0=()=>F0(Math.PI/2),w0=()=>U0(Math.PI/2),kS=()=>new He().set(0,1,0,0,0,0,-1,0,-1,0,0,0,0,0,0,1),jd=()=>U0(Math.PI/2);function B0(i,e=30){let n=(i.index?i.toNonIndexed():i).attributes.position.array,s=n.length/3,r=s/3,o=new Float64Array(r*3),a=new Float64Array(r*3);for(let p=0;p<r;p++){let _=p*9,g=n[_+3],m=n[_+4],M=n[_+5],x=n[_+6]-g,v=n[_+7]-m,w=n[_+8]-M,b=n[_]-g,y=n[_+1]-m,S=n[_+2]-M,P=v*S-w*y,R=w*b-x*S,N=x*y-v*b,G=Math.hypot(P,R,N);o[p*3]=P,o[p*3+1]=R,o[p*3+2]=N,G>0&&(a[p*3]=P/G,a[p*3+1]=R/G,a[p*3+2]=N/G)}let c=1e5,l=new Map,h=new Array(s);for(let p=0;p<s;p++){let _=`${Math.round(n[p*3]*c)},${Math.round(n[p*3+1]*c)},${Math.round(n[p*3+2]*c)}`;h[p]=_;let g=l.get(_);g?g.push(p/3|0):l.set(_,[p/3|0])}let u=Math.cos(e*De),d=new Float32Array(s*3);for(let p=0;p<s;p++){let _=p/3|0,g=a[_*3],m=a[_*3+1],M=a[_*3+2],x=0,v=0,w=0;for(let y of l.get(h[p]))g*a[y*3]+m*a[y*3+1]+M*a[y*3+2]>=u&&(x+=o[y*3],v+=o[y*3+1],w+=o[y*3+2]);let b=Math.hypot(x,v,w)||1;d[p*3]=x/b,d[p*3+1]=v/b,d[p*3+2]=w/b}let f=new Dt;return f.setAttribute("position",new Qt(new Float32Array(n),3)),f.setAttribute("normal",new Qt(d,3)),f}function Uh(i){let e=i.index?i.toNonIndexed():i,t=new Dt;return t.setAttribute("position",e.attributes.position),t.setAttribute("normal",e.attributes.normal),t}function Qd(i,e,t,n){let s=t[0]-e[0],r=t[1]-e[1],o=t[2]-e[2],a=n[0]-e[0],c=n[1]-e[1],l=n[2]-e[2],h=r*l-o*c,u=o*a-s*l,d=s*c-r*a;h*h+u*u+d*d<1e-18||i.push(e[0],e[1],e[2],t[0],t[1],t[2],n[0],n[1],n[2])}var Ki=(i,e,t,n,s)=>{Qd(i,e,t,n),Qd(i,e,n,s)};function nf(i,e){let t=new Dt;return t.setAttribute("position",new ft(i,3)),B0(t,e)}function Dn(i,{bottom:e=!1,topOnly:t=!1}={}){let n=[];for(let[s,r,o,a,c,l]of i){let h=a-s/2,u=a+s/2,d=c-r/2,f=c+r/2,p=l-o/2,_=l+o/2;Ki(n,[h,f,_],[u,f,_],[u,f,p],[h,f,p]),!t&&(Ki(n,[u,d,_],[u,d,p],[u,f,p],[u,f,_]),Ki(n,[h,d,p],[h,d,_],[h,f,_],[h,f,p]),Ki(n,[h,d,_],[u,d,_],[u,f,_],[h,f,_]),Ki(n,[u,d,p],[h,d,p],[h,f,p],[u,f,p]),e&&Ki(n,[h,d,p],[u,d,p],[u,d,_],[h,d,_]))}return nf(n,30)}function sf(i,e=!0,t=30){let n=[],s=i.length;for(let r=0;r<(e?s:s-1);r++){let o=i[r],a=i[(r+1)%s];for(let c=0;c<o.length-1;c++)Ki(n,o[c],a[c],a[c+1],o[c+1])}return nf(n,t)}var z0=(i,e=0)=>Array.from({length:i},(t,n)=>e+n/i*Ke);function rf(i,e,t=30){return sf(i.map((n,s)=>e(n,s).map(([r,o])=>[r*Math.cos(n),o,-r*Math.sin(n)])),!0,t)}var St=(i,e=16,t=30)=>rf(z0(Xs(e,6)),()=>i,t),A0=(i,e,t,n)=>[[t,n-e],[i+.045,n-e],[i+.045,n-e+.02],[i,n-.02],[i,n+.02],[i+.045,n+e-.02],[i+.045,n+e],[t,n+e]];function Fh(i,e,t=16,n=6,s=!1){let r=new Qn(i.map(o=>o.isVector3?o:new A(...o)),s,"catmullrom",.5);return Uh(new Ri(r,Xs(t,6),e,Xs(n,4),s))}function H0(i,e,t,n,s=10,{endPitch:r=0,phase:o=0}={}){let a=Math.round(n*s),c=[];for(let p=0;p<a;p++){let _=(p+.5)/s;c.push(r>0?Gs(Math.min(_,n-_)/.9):1)}let l=t-e,h=c.reduce((p,_)=>p+_,0),u=r>0?r+(l*s-a*r)/h:l/n,d=[[e,i*Math.cos(o),i*Math.sin(o)]],f=e;for(let p=0;p<a;p++){f+=(r>0?r+(u-r)*c[p]:u)/s;let _=o+(p+1)/s*Ke;d.push([f,i*Math.cos(_),i*Math.sin(_)])}return d}var Xn=(i,e,t=0,n=0)=>[t+i*Math.cos(e),n+i*Math.sin(e)],wr=(i,e,t=0)=>[i*Math.cos(e),t,-i*Math.sin(e)],qn=(i,e=16,t=0,n=0,s=0)=>{let r=Xs(e,6);return Array.from({length:r},(o,a)=>Xn(i,s+a/r*Ke,t,n))};function sc(i,e,t,n=2,s=0,r=0){let o=[],a=[[i/2-t,e/2-t,0],[-i/2+t,e/2-t,.5],[-i/2+t,-e/2+t,1],[i/2-t,-e/2+t,1.5]];for(let[c,l,h]of a)for(let u=0;u<=n;u++)o.push(Xn(t,(h+.5*u/n)*Math.PI,s+c,r+l));return o}function R0(i){let e=0;for(let t=0;t<i.length;t++){let[n,s]=i[t],[r,o]=i[(t+1)%i.length];e+=n*o-r*s}return e}function C0(i){let e=[];for(let t of i){let n=e[e.length-1];(!n||Math.hypot(t[0]-n[0],t[1]-n[1])>1e-7)&&e.push(t)}for(;e.length>2&&Math.hypot(e[0][0]-e[e.length-1][0],e[0][1]-e[e.length-1][1])<1e-7;)e.pop();return e}function k0(i){let e=[...i].sort((r,o)=>r[0]-o[0]||r[1]-o[1]),t=(r,o,a)=>(o[0]-r[0])*(a[1]-r[1])-(o[1]-r[1])*(a[0]-r[0]),n=[];for(let r of e){for(;n.length>=2&&t(n[n.length-2],n[n.length-1],r)<=0;)n.pop();n.push(r)}let s=[];for(let r=e.length-1;r>=0;r--){let o=e[r];for(;s.length>=2&&t(s[s.length-2],s[s.length-1],o)<=0;)s.pop();s.push(o)}return n.slice(0,-1).concat(s.slice(0,-1))}function G0(i,e,t,n,s=3){let r=[],o=Xs(s,2);for(let c=0;c<=o;c++)r.push(Xn(e,pt(t,n,c/o)));let a=Math.max(1,Math.round(o*i/e));for(let c=0;c<=a;c++)r.push(Xn(i,pt(n,t,c/a)));return r}function GS(i,e,t,n,s=6){let r=Math.asin(Nn((n-e)/t,-1,1)),o=Xs(s,4),a=Array.from({length:o+1},(c,l)=>Xn(t,-r-l/o*(Math.PI-2*r),0,n));return[[-i,0],[i,0],[i,e],...a,[-i,e]]}function I0(i,e){let t=i.length;return i.map((n,s)=>{let r=i[(s-1+t)%t],o=i[(s+1)%t],a=n[0]-r[0],c=n[1]-r[1],l=o[0]-n[0],h=o[1]-n[1],u=Math.hypot(a,c)||1,d=Math.hypot(l,h)||1,f=-c/u,p=a/u,_=-h/d,g=l/d,m=f+_,M=p+g,x=Math.hypot(m,M);x<1e-9?(m=f,M=p):(m/=x,M/=x);let v=e/Math.max(.35,m*f+M*p);return[n[0]+m*v,n[1]+M*v]})}function P0(i,e,t,n){let s=a=>a.map(([c,l])=>new pe(c,l)),r=e.flat(),o=os.triangulateShape(s(e[0]),e.slice(1).map(s));for(let[a,c,l]of o){let h=r[a],u=r[c],d=r[l],f=(u[0]-h[0])*(d[1]-h[1])-(u[1]-h[1])*(d[0]-h[0])>0,[p,_,g]=f===n?[h,u,d]:[h,d,u];Qd(i,[p[0],t,-p[1]],[_[0],t,-_[1]],[g[0],t,-g[1]])}}function Fn(i,e=[],t=.1,{bevel:n=0,back:s=0,holeBevel:r=!0,bottom:o=!0,deg:a=30}={}){i=C0(i),R0(i)<0&&i.reverse(),e=e.map(C0).map(_=>R0(_)>0?_.reverse():_);let c=[i,...e],l=_=>_===0||r?n:0,h=_=>_===0||r?s:0,u=c.map((_,g)=>l(g)>0?I0(_,l(g)):_),d=c.map((_,g)=>h(g)>0?I0(_,h(g)):_),f=(_,g)=>[_[0],g,-_[1]],p=[];return c.forEach((_,g)=>{let m=h(g),M=t-l(g);for(let x=0;x<_.length;x++){let v=(x+1)%_.length;Ki(p,f(_[x],m),f(_[v],m),f(_[v],M),f(_[x],M)),l(g)>0&&Ki(p,f(_[x],M),f(_[v],M),f(u[g][v],t),f(u[g][x],t)),h(g)>0&&Ki(p,f(d[g][x],0),f(d[g][v],0),f(_[v],m),f(_[x],m))}}),P0(p,u,t,!0),o&&P0(p,d,0,!1),nf(p,a)}var Ws=.8,ac=1;function rc(i,e,{internal:t=!1,phase:n=0}={}){let s=e*i/2,r=s*Math.cos(20*De),o=t?s-Ws*e:s+Ws*e,a=t?s+ac*e:s-ac*e,c=Math.tan(20*De)-20*De,l=f=>{let p=Math.acos(r/Math.max(f,r));return Math.PI/(2*i)+c-(Math.tan(p)-p)},h=(t?.14:.04)*e,u=f=>(t?Math.PI/i-l(f):l(f))-h/f,d=[];for(let f=0;f<i;f++){let p=n+f/i*Ke;d.push(Xn(a,p-u(a)),Xn(o,p-u(o)),Xn(o,p+u(o)),Xn(a,p+u(a)))}return d}var ef=(i,e,t,n)=>n+Math.PI+i/t*(n-e)-Math.PI/t,VS=(i,e,t,n)=>n+i/t*(e-n)-Math.PI/t;function tf(i,e,t,n,{style:s="holes",n:r=4,bore:o=.1,hub:a=.22,shaft:c=.06,lift:l=0,mat:h,hubMat:u,phase:d=0,bottom:f=!0}={}){let p=t*(e/2-ac),_=Math.min(.028,.28*t,n*.22),g=[qn(o,8)],m=a+.02,M=p-Math.max(.9*t,.05);if(s!=="solid"&&r>0&&M-m>.1){let v=(m+M)/2;if(s==="spokes"){let w=Math.min(.6,.11/v);for(let b=0;b<r;b++)g.push(G0(m+.01,M,d+b/r*Ke+w/2,d+(b+1)/r*Ke-w/2,2))}else{let w=Math.min((M-m)*.36,Math.PI*v/r*.55);for(let b=0;b<r;b++)g.push(qn(w,8,...Xn(v,d+(b+.5)/r*Ke)))}}i.add(h,Fn(rc(e,t,{phase:d}),g,n,{bevel:_,holeBevel:!1,bottom:f}));let x=n+.045;i.add(u,St([[a,n-.005],[a-.03,x],[c,x],[c,x+.05],[c-.016,x+.066],[0,x+.066]],8)),l>0&&i.add(u,St([[c,-l],[c,0]],6))}function cc(i,e,{top:t=30,bot:n=0,hole:s=0,k:r=1,bottom:o=!0}={}){let a=i/Math.sqrt(3),c=i/2*.97,l=Math.tan(t*De),h=Math.tan(n*De),u=[];for(let d=0;d<6;d++){let f=Xn(a,d/6*Ke),p=Xn(a,(d+1)/6*Ke);for(let _=0;_<r;_++){let g=pt(f[0],p[0],_/r),m=pt(f[1],p[1],_/r),M=Math.hypot(g,m),x=g/M,v=-m/M,w=n?Math.max(0,M-c)*h:0,b=e-(t?Math.max(0,M-c)*l:0),y=n?Math.min(c,M):M,S=t?Math.min(c,M):M,P=[[g,w,-m],[g,b,-m],[S*x,e,S*v],[s*x,e,s*v]],R=o?[[s*x,0,s*v],[y*x,0,y*v],...P]:P;s&&o&&R.push([s*x,0,s*v]),u.push(R)}}return sf(u,!0,24)}function WS(i=1,e=1.1,{sock:t=.5,depth:n=.5}={}){let s=t*i*Math.cos(Math.PI/6),r=.1*i,o=Math.PI/3;return rf(z0(12),a=>{let c=s/Math.cos((a%o+o)%o-o/2);return[[i,0],[i,e-r],[i-r,e],[c,e],[0,e-n*e]]},40)}function XS(i=1,e=.7,{arm:t=.12,len:n=.54,depth:s=.55}={}){let r=Math.atan2(t,n),o=Math.PI/4,a=[0,1,2,3].flatMap(l=>[0,r,o,Math.PI/2-r].map(h=>h+l*Math.PI/2)),c=l=>{let h=l%(Math.PI/2);return h>o&&(h=Math.PI/2-h),h<=r+1e-6?n/Math.cos(h):t/Math.sin(h)};return rf(a,l=>{let h=c(l)*i;return[[i,0],[.9*i,.72*e],[h,e-.05*e],[0,e-s*e]]},50)}var Ni=(i,e)=>cc(i,e,{top:30,bottom:!1}),Nh=class{constructor(){this.m=new Map}add(e,t,n=null){return n&&t.applyMatrix4(n),this.m.has(e)||this.m.set(e,[]),this.m.get(e).push(t),this}},xn=class{constructor(e){this.mats=e,this.root=new je,this.bags=new Map([[this.root,new Nh]]),this.spinners=[],this.slides=[],this.feet=[]}get B(){return this.bags.get(this.root)}node(e,t=this.root){let n=new je;return n.name=e,t.add(n),this.bags.set(n,new Nh),n}bag(e){return this.bags.get(e)}spin(e,t,n){this.spinners.push({name:e.name,axis:t,rate:n})}slide(e,t,n){this.slides.push({name:e.name,axis:t,travel:n})}done(){let{glow:e,glass:t}=this.mats;for(let[n,s]of this.bags)for(let[r,o]of s.m){let a=o.length===1?o[0]:Li(o,!1),c=r===e||r===t,l=be(a,r,{cast:!c,receive:!c});r===t&&(l.userData.clear=!0),n.add(l)}return this}};function of(i,e,t,n){i.add(e,St([[t*.78,-n],[t,-n+.14],[t,.02]],6))}var wn={};wn.hexBolt=(i,e)=>{let{M:t}=i,n=new xn(i),s=e()<.35?t.graphite:t.chrome;return n.B.add(t.chrome,St([[1,0],[1,.1],[.55,.16]],12,40)),n.B.add(s,cc(1.3,.52,{top:30,bottom:!1}),Mt(0,.14,0)),of(n.B,s,.4,1.1),n};wn.capScrew=(i,e)=>{let{M:t}=i,n=new xn(i),s=e()<.55?t.graphite:t.chrome;return n.B.add(s,WS(1,.95)),of(n.B,s,.6,1.2),n};wn.panScrew=(i,e)=>{let{M:t}=i,n=new xn(i),s=e()<.75?t.chrome:t.graphite;return n.B.add(s,XS(1,.7)),of(n.B,s,.5,1.1),n};wn.spurGear=(i,e,{lift:t=.22}={})=>{let{M:n}=i,s=new xn(i),r=10+Math.floor(e()*5),o=2/(r+2*Ws),a=e()<.45,c=s.node("spin0");return c.position.y=t,tf(s.bag(c),r,o,.2,{style:["solid","spokes","holes"][Math.floor(e()*3)],n:4,bore:.09,hub:.22,shaft:.07,lift:t,mat:a?n.chrome:n.gunmetal,hubMat:n.chrome}),s.B.add(n.black,St([[.24,0],[.24,.05],[.2,.07],[.09,.07]],10)),s.spin(c,[0,1,0],1),s};wn.gearPair=(i,e)=>{let{M:t}=i,n=new xn(i),s=[[18,10],[16,10],[16,11],[16,12],[15,10],[17,11]],[r,o]=s[Math.floor(e()*s.length)],a=.08,c=2*(1-a)/(r+o+2*Ws),l=c*(r+2*Ws)/2,h=c*(o+2*Ws)/2,u=-(1-a)+l,d=u+c*(r+o)/2,f=.15,p=.11;n.B.add(t.black,Fn(k0([...qn(l+a*.75,14,u,0),...qn(h+a*.75,10,d,0)]),[],.07,{bevel:.02,bottom:!1}));let _=(u+l+d-h)/2;for(let x of[1,-1])n.B.add(t.chrome,Ni(.07,.03),Mt(_,.07,x*Math.min(l,h)*1.02));let g=e()<.5,m=n.node("spin0");m.position.set(u,p,0),tf(n.bag(m),r,c,f,{style:e()<.5?"spokes":"holes",n:4,bore:.07,hub:.17,shaft:.06,lift:p-.07,mat:g?t.chrome:t.gunmetal,hubMat:t.chrome});let M=n.node("spin1");return M.position.set(d,p,0),M.rotation.y=ef(r,0,o,0),tf(n.bag(M),o,c,f,{style:"solid",bore:.055,hub:.12,shaft:.048,lift:p-.07,mat:g?t.gunmetal:t.chrome,hubMat:g?t.gunmetal:t.chrome}),n.spin(m,[0,1,0],1),n.spin(M,[0,1,0],-r/o),n.feet=[[u,0],[d,0]],n};wn.planetary=(i,e)=>{let{M:t,glow:n}=i,s=new xn(i),[r,o]=e()<.6?[12,9]:[15,9],a=r+2*o,c=1/(a/2+ac+2.6),l=c*(r+o)/2,h=.18,u=c*(a/2+ac),d=Math.min(.026,.26*c),f=ef(r,0,o,0),p=VS(o,f,a,0);s.B.add(t.graphite,Fn(qn(1,16),[rc(a,c,{internal:!0,phase:p})],h+.06,{bevel:.03,holeBevel:!1,bottom:!1}));let _=(u+1)/2,g=Math.min(.09,(1-u)*.62);for(let b=0;b<6;b++)s.B.add(t.graphite,Ni(g,g*.45),Mt(...wr(_,(b+.5)/6*Ke+p,h+.06)));let m=s.node("sun");m.position.y=.07,s.bag(m).add(t.chrome,Fn(rc(r,c),[],h,{bevel:d,bottom:!1})),s.bag(m).add(t.chrome,St([[.06,h],[.06,h+.09],[.045,h+.105],[0,h+.105]],8)),s.bag(m).add(t.chrome,cc(.15,.04,{hole:.06,bottom:!1}),Mt(0,h+.02,0));let M=r/(r+a),x=s.node("carrier");x.position.y=.03;let v=s.bag(x),w=Math.min(c*(a/2-Ws)-.02,l+c*o*.4);v.add(t.gunmetal,St([[w,0],[w,.03],[w-.012,.04],[.07,.04]],16)),s.B.add(n,St([[l+.014,.072],[l-.014,.072]],16));for(let b=0;b<3;b++){let y=b/3*Ke,S=s.node(`planet${b}`,x);S.position.set(...wr(l,y,.04)),S.rotation.y=ef(r,0,o,y),s.bag(S).add(t.gunmetal,Fn(rc(o,c),[],h,{bevel:d,bottom:!1})),v.add(t.gunmetal,St([[.046,.04],[.046,h+.1],[.032,h+.115],[0,h+.115]],6),Mt(...wr(l,y,0))),s.spin(S,[0,1,0],-(1-M)*(r/o))}return s.spin(m,[0,1,0],1),s.spin(x,[0,1,0],M),s.feet=[0,1,2].map(b=>wr(.82,(b+.25)/3*Ke)).map(([b,,y])=>[b,y]),s};function V0(i,e,t,{w:n=.5,sweep:s=.3,pitch:r=[38,24],y:o=0,camber:a=.02,thick:c=.02,phase:l=0}={}){let h=[];for(let u=0;u<i;u++){let d=l+u/i*Ke;h.push(B0(xi((f,p)=>{let _=pt(e,t,p),g=pt(n,n*.78,p),m=d+s*p+(f-.5)*g,M=pt(r[0],r[1],p)*De,x=o+(f-.5)*g*_*Math.tan(M)+a*Math.sin(Math.PI*f);return new A(_*Math.cos(m),x,-_*Math.sin(m))},{u:[0,1,2],v:[0,1,oc<1?2:3],thick:c}),35))}return Li(h,!1)}wn.rotor=(i,e)=>{let{M:t,glow:n}=i,s=new xn(i);s.B.add(t.black,St([[1,0],[1,.27],[.975,.3],[.915,.3],[.9,.285],[.9,.06],[0,.06]],20)),s.B.add(n,St([[.8,.066],[.36,.066]],20)),s.B.add(n,St([[.892,.235],[.892,.255],[.88,.255]],20));let r=[];for(let u=0;u<5;u++)r.push(Dn([[.48,.045,.035,.6,.085,0]]).applyMatrix4(Dh(u/5*Ke+.2)));s.B.add(t.black,Li(r,!1)),s.B.add(t.black,St([[.16,.06],[.16,.1],[.14,.12],[0,.12]],10));let o=s.node("spin0"),a=s.bag(o),c=7+Math.floor(e()*3);a.add(t.graphite,V0(c,.2,.76,{w:.48,sweep:.22,pitch:[40,26],y:.185,camber:.012,thick:.022}));let l=24,h=2*.875/(l+2*Ws);return a.add(t.graphite,Fn(rc(l,h),[qn(.74,16)],.11,{bevel:.02,holeBevel:!1,bottom:!1}),Mt(0,.13,0)),a.add(t.chrome,St([[.22,.13],[.22,.21],[.19,.24],[.12,.26],[.1,.275],[0,.275]],12)),a.add(t.chrome,Ni(.13,.03),Mt(0,.272,0)),s.spin(o,[0,1,0],1),s.feet=[0,1,2].map(u=>wr(.72,(u+.5)/3*Ke)).map(([u,,d])=>[u,d]),s};wn.glowCoil=(i,e)=>{let{M:t,glow:n,glass:s}=i,r=new xn(i),o=.37;for(let l of[1,-1])r.B.add(t.black,Fn(GS(.43,o-.06,.335,o),[],.15,{bevel:.018,bottom:!1}),Un(Mt(l*.62-.075,0,0),kS())),r.B.add(t.chrome,Ni(.08,.04),Mt(l*.62,o-.06,l*.38));let a=[[0,0],[.31,0],[.33,.02],[.33,.2],[.31,.22],[.15,.22],[.13,.25],[0,.25]];for(let l of[1,-1]){let h=u=>Un(Mt(l*.58,o,0),l>0?Vs():O0(),u||new He);r.B.add(t.chrome,St(a,12),h());for(let u=0;u<2;u++)r.B.add(t.chrome,Ni(.07,.035),h(Mt(...wr(.225,u*Math.PI+Math.PI/2,.22))))}r.B.add(s,St([[.245,-.58],[.245,.58]],14),Un(Mt(0,o,0),Vs())),r.B.add(s,St([[.215,.58],[.215,-.58]],14),Un(Mt(0,o,0),Vs())),r.B.add(t.chrome,St([[.032,-.6],[.032,.6]],6),Un(Mt(0,o,0),Vs()));let c=r.node("spin0");return c.position.y=o,r.bag(c).add(n,Fh(H0(.15,-.54,.54,4.5,12),.038,54,5)),r.spin(c,[1,0,0],1),r.feet=[[-.62,0],[.62,0]],r};wn.spring=(i,e)=>{let{M:t,glow:n}=i,s=new xn(i),r=.33,o=.042,a=6;s.B.add(t.chrome,Fh(H0(.21,-.58,.58,a,8,{endPitch:o*2.15}),o,a*8,4),Mt(0,r,0)),s.B.add(n,St([[.065,-.66],[.065,.66]],8),Un(Mt(0,r,0),Vs()));let c=[[.07,0],[.275,0],[.275,.07],[.17,.09],[.17,.21],[.07,.23]];for(let l of[1,-1])s.B.add(t.chrome,St(c,8),Un(Mt(l*.6,r,0),l>0?Vs():O0())),s.B.add(t.black,Dn([[.12,r-.12,.34,l*.72,(r-.12)/2,0]]));return s.feet=[[-.72,0],[.72,0]],s};wn.piston=(i,e)=>{let{M:t}=i,n=new xn(i),s=.27,r=c=>Un(Mt(0,s,0),Vs(),c||new He);n.B.add(t.graphite,St([[.19,-.61],[.19,.19]],12),r()),n.B.add(t.graphite,St([[0,-.76],[.21,-.76],[.235,-.735],[.235,-.625],[.215,-.6],[.19,-.6]],12),r()),n.B.add(t.graphite,St([[.19,.18],[.235,.2],[.235,.29],[.215,.31],[.09,.31],[.072,.325]],12),r());for(let c of[-.42,-.12])n.B.add(t.chrome,St([[.19,c-.03],[.205,c-.02],[.205,c+.02],[.19,c+.03]],12),r());let o=n.node("rod"),a=n.bag(o);a.add(t.chrome,St([[.068,.3],[.068,.79],[.095,.79],[.095,.85],[.085,.86],[0,.86]],10),r()),a.add(t.chrome,Fn([...Array.from({length:6},(c,l)=>Xn(.1,-Math.PI/2+l/5*Math.PI,.93,0)),[.83,.1],[.83,-.1]],[qn(.035,6,.93,0)],.08,{bevel:.014,back:.014,holeBevel:!1}),Un(Mt(0,s,-.04),jd())),a.add(t.chrome,St([[0,-.085],[.03,-.075],[.03,.075],[0,.085]],8),Un(Mt(.93,s,0),w0())),n.slide(o,[1,0,0],.16),n.B.add(t.graphite,Fn([...Array.from({length:6},(c,l)=>Xn(.1,Math.PI/2+l/5*Math.PI,-.86,0)),[-.76,-.1],[-.76,.1]],[qn(.035,6,-.86,0)],.08,{bevel:.014,back:.014,holeBevel:!1}),Un(Mt(0,s,-.04),jd()));for(let c of[-.075,.075]){let l=[[-.98,0],[-.74,0],[-.74,.06],...Array.from({length:6},(h,u)=>Xn(.11,u/5*Math.PI,-.86,s))];n.B.add(t.black,Fn(l,[qn(.035,6,-.86,s)],.035,{bevel:.01,holeBevel:!1,bottom:!1}),Un(Mt(0,0,c+(c>0?0:-.035)),jd()))}n.B.add(t.chrome,St([[0,-.14],[.03,-.13],[.03,.13],[0,.14]],8),Un(Mt(-.86,s,0),w0()));for(let[c,l]of[[-.68,1],[.245,-1]])n.B.add(t.chrome,Ni(.09,.05),Mt(c,s+.235,0)),n.B.add(t.black,Fh([[c,s+.28,0],[c,s+.36,0],[c+l*.06,s+.41,.03],[c+l*.2,s+.43,.08]],.034,8,5)),n.B.add(t.chrome,St([[0,0],[.046,.01],[.046,.06],[.036,.075],[0,.075]],6),Un(Mt(c+l*.2,s+.43,.08),Dh(l>0?-.36:Math.PI+.36),Vs()));return n.feet=[[-.86,0],[.245,0]],n};wn.hose=(i,e)=>{let{M:t}=i,n=new xn(i),s=(e()-.5)*.7,r=.5+e()*.22;for(let l of[-.72,.72])n.B.add(t.chrome,cc(.2,.09,{top:30,bottom:!1}),Mt(l,0,0)),n.B.add(t.chrome,St([[.085,.09],[.098,.1],[.098,.2],[.085,.225],[.07,.225]],8),Mt(l,0,0));let o=[[-.72,.19,0],[-.72,.3,0],[-.68,.42*r/.6,s*.3],[-.45,r,s*.85],[0,r+.02,s],[.45,r,s*.85],[.68,.42*r/.6,s*.3],[.72,.3,0],[.72,.19,0]],a=new Qn(o.map(l=>new A(...l))),c=Math.round(10*Math.sqrt(oc));return n.B.add(t.rubber,Uh(Ah(o,.07,{ribs:c/a.getLength(),depth:.18,seg:c*4,radial:Xs(5,4)}))),n};wn.cables=(i,e)=>{let{M:t,glow:n}=i,s=new xn(i),r=3+Math.floor(e()*2),o=Math.floor(e()*r),a=(e()-.5)*.6,c=new Qn([[-.7,.07,0],[-.4,.1,a*.4],[0,.14,a],[.4,.1,a*.5],[.7,.07,0]].map(u=>new A(...u))),l=.088;for(let u=0;u<r;u++){let d=(u-(r-1)/2)*l,f=[];for(let p=0;p<=6;p++){let _=p/6,g=c.getPointAt(_),m=c.getTangentAt(_);f.push(g.addScaledVector(new A(-m.z,0,m.x).normalize(),d))}s.B.add(u===o?n:t.black,Fh(f,.038,10,4))}let h=r*l+.06;for(let u of[1,-1])s.B.add(t.black,Dn([[.2,.15,h,u*.82,.075,0]])),s.B.add(n,Dn([[.04,.02,.04,u*.86,.16,h*.3]],{topOnly:!1}));for(let u of[.3,.7]){let d=c.getPointAt(u),f=c.getTangentAt(u),p=Math.atan2(-f.z,f.x),_=d.y+.06,g=Un(Mt(d.x,0,d.z),Dh(p+Math.PI/2));s.B.add(t.graphite,Dn([[h+.04,.03,.05,0,_-.015,0],[.025,_-.03,.05,-(h/2+.008),(_-.03)/2,0],[.025,_-.03,.05,h/2+.008,(_-.03)/2,0],[.11,.02,.09,h/2+.07,.01,0]]).applyMatrix4(g)),s.B.add(t.chrome,Ni(.05,.02).applyMatrix4(Un(g,Mt(h/2+.08,.02,0))))}return s};wn.board=(i,e,{lift:t=.14}={})=>{let{M:n,glow:s}=i,r=new xn(i),o=1.48,a=1,c=.05,l=[[o/2-.09,a/2-.09],[-o/2+.09,a/2-.09],[-o/2+.09,-a/2+.09],[o/2-.09,-a/2+.09]];r.B.add(n.pcb,Fn(sc(o,a,.07,2),l.map(([x,v])=>qn(.035,4,x,v,Math.PI/4)),c,{bevel:.01,holeBevel:!1}),Mt(0,t,0));let h=t+c;r.B.add(n.chrome,Dn(l.map(([x,v])=>[.06,t,.06,x,t/2,-v])));for(let[x,v]of l)r.B.add(n.chrome,Ni(.09,.03),Mt(x,h,-v));let u=-.2+e()*.1,d=-.05;r.B.add(n.black,Fn(sc(.4,.4,.03,1),[],.06,{bevel:.016,bottom:!1}),Mt(u,h,d));let f=[];for(let x=0;x<4;x++)for(let v=0;v<4;v++){let w=(v-1.5)*.08,[b,,y]=new A(.225,0,w).applyAxisAngle(new A(0,1,0),x*Math.PI/2).toArray();f.push(x%2?[.026,.016,.06,u+b,h+.012,d+y]:[.06,.016,.026,u+b,h+.012,d+y])}let p=.36,_=.22;for(let x of[1,-1])for(let v=0;v<3;v++)f.push([.03,.014,.04,p-.07+v*.07,h+.01,_+x*.085]);r.B.add(n.chrome,Dn(f)),e()<.5&&r.B.add(n.black,Dn([[.34,.03,.34,u,h+.075,d],...Array.from({length:5},(x,v)=>[.026,.09,.32,u-.13+v*.065,h+.135,d])])),r.B.add(n.black,Fn(sc(.26,.14,.012,1),[],.045,{bevel:.012,bottom:!1}),Mt(p,h,_));for(let[x,v]of[[.42,-.25],[.6,-.08]])r.B.add(n.black,St([[.075,0],[.075,.19],[.066,.2],[0,.2]],8),Mt(x,h,v)),r.B.add(n.chrome,Dn([[.1,.004,.014,x,h+.2,v],[.014,.004,.1,x,h+.2,v]],{topOnly:!0}));let g=[],m=[];for(let x=0;x<4;x++){let v=.12+x%2*.14,w=-.36+Math.floor(x/2)*.09;g.push([.05,.03,.035,v,h+.015,w]);for(let b of[1,-1])m.push([.016,.032,.037,v+b*.032,h+.016,w])}r.B.add(n.black,Dn(g)),r.B.add(n.chrome,Dn(m)),r.B.add(s,Dn(Array.from({length:4},(x,v)=>[.045,.025,.03,-.62+v*.07,h+.0125,.4]))),r.B.add(n.black,Dn([[.07,.06,.4,-.6,h+.03,.02]])),r.B.add(n.chrome,Dn(Array.from({length:5},(x,v)=>[.02,.1,.02,-.6,h+.08,-.14+v*.07])));let M=[];for(let x=0;x<4;x++)M.push([u-.26+.54,.004,.012,(u-.26-.54)/2,h+.002,d-.09+x*.06]);for(let x=0;x<3;x++)M.push([.012,.004,.18,u-.06+x*.06,h+.002,d+.32]);return r.B.add(n.accent,Dn(M,{topOnly:!0})),r.feet=l.map(([x,v])=>[x,-v]),r};wn.motor=(i,e)=>{let{M:t}=i,n=new xn(i),s=-.47,r=.5,o=.12,a=.25,c=.06;n.B.add(t.black,Fn(sc(1.86,.84,.1,2),[],c,{bevel:.016,bottom:!1}));for(let[M,x]of[[-.85,.34],[.85,-.34]])n.B.add(t.chrome,Ni(.07,.03),Mt(M,c,x));let l=[[.33,c],[.345,c+.03],[.345,.14],[.41,.15],[.41,.19],[.345,.2],[.345,.23],[.41,.24],[.41,.28],[.345,.29],[.345,.43],[.36,.45],[.36,.64],[.345,.66],[.345,.7],[.32,.72]];n.B.add(t.graphite,St(l,14),Mt(s,0,0)),n.B.add(t.accent,St([[.362,.535],[.362,.55]],14),Mt(s,0,0));let h=Array.from({length:4},(M,x)=>G0(.14,.25,x/4*Ke+.2,(x+1)/4*Ke-.2,3));n.B.add(t.graphite,Fn(qn(.32,16),h,.05,{bevel:.014,holeBevel:!1,bottom:!1}),Mt(s,.72,0)),n.B.add(t.black,St([[.32,.72],[0,.72]],8),Mt(s,0,0)),n.B.add(t.chrome,St([[.1,.77],[.1,.8],[.085,.815],[0,.815]],10),Mt(s,0,0));for(let M of[Math.PI/4,5*Math.PI/4])n.B.add(t.chrome,Ni(.06,.025),Mt(s+.285*Math.cos(M),.77,-.285*Math.sin(M)));let u=.92,d=n.node("spin0");d.position.x=s,n.bag(d).add(t.chrome,St([...A0(o,.07,.045,u).slice(0,-1),[.075,u+.07],[.075,u+.11],[.06,u+.12],[.045,u+.12],[.045,u+.14],[0,u+.14]],10)),n.bag(d).add(t.chrome,St([[.045,.8],[.045,u-.07]],6));let f=n.node("spin1");f.position.x=r,n.bag(f).add(t.chrome,St([...A0(a,.07,a-.05,u),[a-.05,u+.025],[.085,u+.025],[.085,u+.06],[.07,u+.075],[.04,u+.075],[.04,u+.09],[0,u+.09]],14)),n.B.add(t.graphite,St([[.2,c],[.2,c+.05],[.11,c+.08],[.1,u-.12],[.12,u-.1],[.12,u-.07]],12),Mt(r,0,0));let p=k0([...qn(o,10,s,0),...qn(a,14,r,0)]),_=.05,g=.035,m=p.map((M,x)=>{let v=p[(x-1+p.length)%p.length],w=p[(x+1)%p.length],b=w[0]-v[0],y=w[1]-v[1],S=Math.hypot(b,y),P=y/S,R=-b/S,N=(G,Y)=>[M[0]+P*G,Y,-(M[1]+R*G)];return[N(.005,u-_/2),N(g,u-_/2),N(g,u+_/2),N(.005,u+_/2)]});return n.B.add(t.black,sf(m,!0,40)),n.spin(d,[0,1,0],1),n.spin(f,[0,1,0],o/a),n.feet=[[s,0],[r,0]],n};wn.bearing=(i,e)=>{let{M:t}=i,n=new xn(i),s=.34,r=s/2,o=.1,a=.633;n.B.add(t.chrome,St([[1,0],[1,s-.03],[.97,s],[.735,s],[.72,s-.02],[.72,.04]],14));let c=n.node("spin0");n.bag(c).add(t.chrome,St([[.545,.04],[.545,s-.02],[.53,s],[.32,s],[.3,s-.02],[.3,0]],16));let l=n.node("spin1"),h=8,u=[];for(let d=0;d<h;d++)u.push(Uh(new $t(o,Xs(6,5),3).translate(...wr(a,d/h*Ke,r))));return n.bag(l).add(t.chrome,Li(u,!1)),n.bag(l).add(t.chrome,St([[.695,r+.035],[.575,r+.035]],14)),n.spin(c,[0,1,0],1),n.spin(l,[0,1,0],.53/(.53+.737)),n};wn.fan=(i,e)=>{let{M:t,glow:n}=i,s=new xn(i),r=.7,o=.24,a=[[1,1],[-1,1],[-1,-1],[1,-1]].map(([u,d])=>[u*(r-.09),d*(r-.09)]);s.B.add(t.black,Fn(sc(2*r,2*r,.1,2),[qn(.625,24),...a.map(([u,d])=>qn(.04,4,u,d,Math.PI/4))],o,{bevel:.025,holeBevel:!1,bottom:!1}));for(let[u,d]of a)s.B.add(t.chrome,Ni(.1,.035),Mt(u,o,-d));let c=[];for(let u=0;u<4;u++)c.push(Dn([[.42,.035,.05,.42,.03,0]]).applyMatrix4(Dh(u/4*Ke+Math.PI/4)));s.B.add(t.black,Li(c,!1)),s.B.add(t.black,St([[.215,.01],[.215,.06],[.2,.07],[0,.07]],12)),s.B.add(n,St([[.215,.205],[.215,.214],[.17,.214]],16));let l=s.node("spin0"),h=s.bag(l);return h.add(t.graphite,V0(7,.2,.6,{w:.62,sweep:.42,pitch:[42,28],y:.14,camber:.016,thick:.016})),h.add(t.graphite,St([[.2,.07],[.2,.19],[.185,.21],[.05,.21],[.04,.222],[0,.222]],14)),s.spin(l,[0,1,0],1),s.feet=a.map(([u,d])=>[u,-d]),s};var qS={spurGear:1.2,gearPair:1.2,planetary:1.6,rotor:3,glowCoil:2.5,motor:4,bearing:2,fan:7},L0=new WeakMap;function Lh(i,e,t){let n=L0.get(e.M);n||L0.set(e.M,n=new Map);let s=`${i}|${e.glow.uuid}|${e.glass.uuid}|${JSON.stringify(t)}`,r=n.get(s);if(r)return r;oc=Nn(t.detail??1,.3,1.5);let o;try{o=wn[i](e,bn((t.seed??1)*2654435761>>>0),t).done()}finally{oc=1}o.root.updateMatrixWorld(!0);let a=new un().setFromObject(o.root,!0),c=0;return o.root.traverse(l=>{l.isMesh&&(c+=l.geometry.attributes.position.count/3)}),r={root:o.root,spinners:o.spinners,slides:o.slides,feet:o.feet,box:a,h:a.max.y,tris:Math.round(c)},n.set(s,r),r}function YS(i,e,t,n){let s=e.root.clone(!0);s.traverse(o=>{o!==s&&(o.position.multiplyScalar(t),o.isMesh&&o.scale.setScalar(t))}),s.name=i;let r=[];return s.traverse(o=>{o.isMesh&&o.userData.clear&&r.push(o)}),s.userData={kind:i,size:t,h:e.h*t,tris:e.tris,feet:e.feet.map(([o,a])=>[o*t,a*t]),spinners:e.spinners.map(o=>({obj:s.getObjectByName(o.name),axis:[...o.axis],rate:o.rate*n})),slides:e.slides.map(o=>({obj:s.getObjectByName(o.name),axis:[...o.axis],travel:o.travel*t})),clear:r},s}function KS(i,{points:e,h:t,r:n=.012}){let s=new xn(i);for(let[a,c]of e)s.B.add(i.M.graphite,cc(n*2,t,{top:30,bottom:!1}),Mt(a,0,c));s.done();let r=s.root;r.name="standoffs";let o=0;return r.traverse(a=>{a.isMesh&&(o+=a.geometry.attributes.position.count/3)}),r.userData={kind:"standoffs",size:0,h:t,tris:Math.round(o),feet:[],spinners:[],slides:[],clear:[]},r}function ZS(i){let e=i.box,t=Math.max(-e.min.x,e.max.x),n=Math.max(-e.min.z,e.max.z);if(t>1.3*n||n>1.3*t){let s=t>n,r=s?t:n,o=s?n:t,a=1+2*Math.ceil((r-o)/(1.3*o));return Array.from({length:a},(c,l)=>{let h=a>1?pt(-(r-o),r-o,l/(a-1)):0;return s?[h,0,o]:[0,h,o]})}return[[0,0,Math.max(t,n)]]}var N0=["gearPair","planetary","rotor","glowCoil"],JS=[["spurGear",1.2,[.3,.4]],["bearing",.7,[.24,.32]],["spring",1,[.4,.52]],["piston",1,[.4,.52]],["motor",.7,[.36,.46]],["fan",.7,[.3,.38]],["rotor",.4,[.3,.38]],["glowCoil",.6,[.38,.48]]],$S=[["hexBolt",3,[.07,.1]],["capScrew",2.4,[.06,.085]],["panScrew",2.4,[.06,.085]],["hose",1.1,[.3,.42]],["cables",1.1,[.32,.46]],["board",.8,[.24,.32]],["bearing",.3,[.13,.19]],["spurGear",.3,[.14,.21]]],D0=(i,e)=>{let t=i.reduce((s,r)=>s+r[1],0),n=e()*t;for(let s of i)if((n-=s[1])<=0)return s;return i[i.length-1]};function W0({M:i,glow:e,glass:t,radius:n=.25,seed:s=1,depth:r=.25,density:o=1,detail:a=1}={}){let c={M:i,glow:e,glass:t},l=n,h=bn(s*7919+17>>>0),u=new je;u.name="mech-window";let d=[],f=[],p=[],_=-r,g=-.025*l,m=()=>1+Math.floor(h()*5),M=(I,q,z,V,D)=>ZS(I).map(([Z,ie,O])=>{let ee=Math.cos(D),fe=Math.sin(D);return[z+(Z*ee+ie*fe)*q,V+(-Z*fe+ie*ee)*q,O*q]}),x=(I,q,z)=>I.every(([V,D,Z])=>Math.hypot(V,D)+Z<=l*q)&&I.every(([V,D,Z])=>p.every(([ie,O,ee])=>Math.hypot(V-ie,D-O)>=(Z+ee)*z)),v=(I,q,{lim:z=1,slack:V=.92,tries:D=40,maxD:Z=l}={})=>{let ie=null;for(let O=0;O<D;O++){let ee=h()*Ke,fe=Math.sqrt(h())*Z,Ue=fe*Math.cos(ee),de=fe*Math.sin(ee),Ie=h()*Ke,_t=M(I,q,Ue,de,Ie);if(!x(_t,z,V))continue;let We=1/0;for(let[at,ct,he]of _t)for(let[Me,ge,Oe]of p)We=Math.min(We,Math.hypot(at-Me,ct-ge)-he-Oe);(!ie||We>ie.gap)&&(ie={x:Ue,z:de,yaw:Ie,cs:_t,gap:We})}return ie},w=(I,q,z,V,D,Z)=>{let ie=Lh(q,c,z),O=YS(q,ie,V,(qS[q]??1)*(.7+.6*h())*(h()<.5?-1:1));return O.position.set(D.x,Z,D.z),O.rotation.y=D.yaw,u.add(O),I.push(O),p.push(...D.cs),O},b=(I,q,z,V)=>{if(V-_<.06*l||!I.feet.length)return;let D=Math.cos(z.yaw),Z=Math.sin(z.yaw),ie=I.feet.map(([ee,fe])=>[z.x+(ee*D+fe*Z)*q,z.z+(-ee*Z+fe*D)*q]),O=KS(c,{points:ie,h:V-_,r:Math.max(.005,.075*q)});O.position.y=_,u.add(O),f.push(O)},y=()=>({seed:m(),detail:a});{let I=N0[Math.floor(h()*N0.length)],q=y(),z=Lh(I,c,q),V=l*pt(.66,.82,h());V=Math.min(V,r*.92/z.h);let D=null;for(let Z=0;Z<6&&!D;Z++)D=v(z,V,{lim:1.03,maxD:l*.3,tries:30}),D||(V*=.92);if(D){let Z=g-z.h*V;w(d,I,q,V,D,Z),b(z,V,D,Z)}}if(h()<.55+.4*Math.min(1,o)){let[I,,[q,z]]=D0(JS,h),V=y(),D=Lh(I,c,V),Z=l*pt(q,z,h());Z=Math.min(Z,r*.8/D.h);let ie=null;for(let O=0;O<5&&!ie;O++)ie=v(D,Z,{lim:1.03}),ie||(Z*=.85);if(ie){let O=g-r*pt(.06,.3,h()),ee=D.h*Z>.45*r?_:Math.max(_,O-D.h*Z);w(d,I,V,Z,ie,ee),b(D,Z,ie,ee)}}let S=Math.max(2,Math.round(pt(7,14,h())*o));for(let I=0;I<S;I++){let[q,,[z,V]]=D0($S,h),D=y(),Z=Lh(q,c,D),ie=l*pt(z,V,h());ie=Math.min(ie,r*.85/Z.h);let O=null;for(let ee=0;ee<3&&!O;ee++)O=v(Z,ie,{lim:1.06,slack:.9,tries:24}),O||(ie*=.82);O&&w(f,q,D,ie,O,_)}u.updateMatrixWorld(!0);let P=new Map,R=0,N=I=>{let q=I.material===i.rubber?i.black:I.material===i.accent?e:I.material;P.has(q)||P.set(q,[]),P.get(q).push(Uh(I.geometry.clone().applyMatrix4(I.matrixWorld)))},G=[];for(let I of f)if(R++,!I.userData.spinners.length&&!I.userData.slides.length)I.traverse(q=>{q.isMesh&&N(q)}),u.remove(I);else{for(let q of[...I.children])q.isMesh&&(N(q),I.remove(q));G.push(I)}let Y=[...d,...G];if(P.size){let I=new je;I.name="cluster";let q=0,z=_;for(let[V,D]of P){let Z=Li(D,!1);Z.computeBoundingBox(),z=Math.max(z,Z.boundingBox.max.y),q+=Z.attributes.position.count/3;let ie=V===e||V===t;I.add(be(Z,V,{cast:!ie,receive:!ie}))}I.userData={kind:"cluster",size:l,h:z-_,tris:Math.round(q),count:R,feet:[],spinners:[],slides:[],clear:[]},u.add(I),Y.push(I)}let U=Y.flatMap(I=>I.userData.spinners),B=Y.flatMap(I=>I.userData.slides),X=Y.flatMap(I=>I.userData.clear);return{group:u,parts:Y,spinners:U,slides:B,clear:X}}var af=1,Bh=(i,e=6)=>Math.max(e,Math.round(i*af));var vi=(i,e,t)=>new He().makeTranslation(i,e,t),J0=i=>new He().makeRotationX(i);var jS=i=>new He().makeRotationZ(i),Ar=(...i)=>i.reduce((e,t)=>e.multiply(t),new He),qs=()=>J0(Math.PI/2),cf=()=>J0(-Math.PI/2),QS=()=>jS(-Math.PI/2);function e1(i,e=30){let n=(i.index?i.toNonIndexed():i).attributes.position.array,s=n.length/3,r=s/3,o=new Float64Array(r*3),a=new Float64Array(r*3);for(let p=0;p<r;p++){let _=p*9,g=n[_+3],m=n[_+4],M=n[_+5],x=n[_+6]-g,v=n[_+7]-m,w=n[_+8]-M,b=n[_]-g,y=n[_+1]-m,S=n[_+2]-M,P=v*S-w*y,R=w*b-x*S,N=x*y-v*b,G=Math.hypot(P,R,N);o[p*3]=P,o[p*3+1]=R,o[p*3+2]=N,G>0&&(a[p*3]=P/G,a[p*3+1]=R/G,a[p*3+2]=N/G)}let c=1e5,l=new Map,h=new Array(s);for(let p=0;p<s;p++){let _=`${Math.round(n[p*3]*c)},${Math.round(n[p*3+1]*c)},${Math.round(n[p*3+2]*c)}`;h[p]=_;let g=l.get(_);g?g.push(p/3|0):l.set(_,[p/3|0])}let u=Math.cos(e*De),d=new Float32Array(s*3);for(let p=0;p<s;p++){let _=p/3|0,g=a[_*3],m=a[_*3+1],M=a[_*3+2],x=0,v=0,w=0;for(let y of l.get(h[p]))g*a[y*3]+m*a[y*3+1]+M*a[y*3+2]>=u&&(x+=o[y*3],v+=o[y*3+1],w+=o[y*3+2]);let b=Math.hypot(x,v,w)||1;d[p*3]=x/b,d[p*3+1]=v/b,d[p*3+2]=w/b}let f=new Dt;return f.setAttribute("position",new Qt(new Float32Array(n),3)),f.setAttribute("normal",new Qt(d,3)),f}function t1(i){let e=i.index?i.toNonIndexed():i,t=new Dt;return t.setAttribute("position",e.attributes.position),t.setAttribute("normal",e.attributes.normal),t}function zh(i,e,t,n){let s=t[0]-e[0],r=t[1]-e[1],o=t[2]-e[2],a=n[0]-e[0],c=n[1]-e[1],l=n[2]-e[2],h=r*l-o*c,u=o*a-s*l,d=s*c-r*a;h*h+u*u+d*d<1e-18||i.push(e[0],e[1],e[2],t[0],t[1],t[2],n[0],n[1],n[2])}var Yn=(i,e,t,n,s)=>{zh(i,e,t,n),zh(i,e,n,s)};function X0(i,e,t,n,s,r){let o=n[0]-t[0],a=n[1]-t[1],c=n[2]-t[2],l=s[0]-t[0],h=s[1]-t[1],u=s[2]-t[2];(a*u-c*h)*e[0]+(c*l-o*u)*e[1]+(o*h-a*l)*e[2]>=0?Yn(i,t,n,s,r):Yn(i,t,r,s,n)}function hc(i,e){let t=new Dt;return t.setAttribute("position",new ft(i,3)),e1(t,e)}function Fo(i){let e=[];for(let[t,n,s,r,o,a]of i){let c=r-t/2,l=r+t/2,h=o-n/2,u=o+n/2,d=a-s/2,f=a+s/2;Yn(e,[c,u,f],[l,u,f],[l,u,d],[c,u,d]),Yn(e,[l,h,f],[l,h,d],[l,u,d],[l,u,f]),Yn(e,[c,h,d],[c,h,f],[c,u,f],[c,u,d]),Yn(e,[c,h,f],[l,h,f],[l,u,f],[c,u,f]),Yn(e,[l,h,d],[c,h,d],[c,u,d],[l,u,d]),Yn(e,[c,h,d],[l,h,d],[l,h,f],[c,h,f])}return hc(e,30)}var Uo=(i,e,t)=>Fo([[i,e,t,0,0,0]]);function n1(i,e=!0,t=30){let n=[],s=i.length;for(let r=0;r<(e?s:s-1);r++){let o=i[r],a=i[(r+1)%s];for(let c=0;c<o.length-1;c++)Yn(n,o[c],a[c],a[c+1],o[c+1])}return hc(n,t)}var i1=(i,e=0)=>Array.from({length:i},(t,n)=>e+n/i*Ke);function Zt(i,e=16,t=30,n=0,s=6){let r=Bh(e,s),o=i1(r,n);return n1(o.map(a=>i.map(([c,l])=>[c*Math.cos(a),l,-c*Math.sin(a)])),!0,Math.max(t,360/r+5))}function s1(i,e,t,n,s,r,o=3){let a=[],c=(h,u,d)=>[h*Math.cos(u),d,-h*Math.sin(u)],l=Bh(o,2);for(let h=0;h<l;h++){let u=pt(s,r,h/l),d=pt(s,r,(h+1)/l);Yn(a,c(e,u,t),c(e,d,t),c(e,d,n),c(e,u,n)),Yn(a,c(e,u,n),c(e,d,n),c(i,d,n),c(i,u,n)),Yn(a,c(i,u,n),c(i,d,n),c(i,d,t),c(i,u,t))}return X0(a,[Math.sin(s),0,Math.cos(s)],c(i,s,t),c(e,s,t),c(e,s,n),c(i,s,n)),X0(a,[-Math.sin(r),0,-Math.cos(r)],c(i,r,t),c(e,r,t),c(e,r,n),c(i,r,n)),hc(a,40)}function lc(i,e,t=16,n=6){let s=new Qn(i.map(r=>r.isVector3?r:new A(...r)),!1,"catmullrom",.5);return t1(new Ri(s,Bh(t,4),e,Bh(n,4),!1))}function r1(i,e,t,n,s=8,r=0){let o=Math.round(n*s),a=[];for(let c=0;c<=o;c++){let l=r+c/s*Ke;a.push([i*Math.cos(l),pt(e,t,c/o),-i*Math.sin(l)])}return a}function Oh(i,e,t=!1){let n=i/Math.sqrt(3),s=[],r=[];for(let c=0;c<6;c++){let l=c/6*Ke+Math.PI/6;r.push([n*Math.cos(l),-n*Math.sin(l)])}let o=t?e*.68:e,a=t?.74:1;for(let c=0;c<6;c++){let[l,h]=r[c],[u,d]=r[(c+1)%6];Yn(s,[l,0,h],[u,0,d],[u,o,d],[l,o,h]),t&&Yn(s,[l,o,h],[u,o,d],[u*a,e,d*a],[l*a,e,h*a]),zh(s,[l*a,e,h*a],[u*a,e,d*a],[0,e*.6,0])}return hc(s,40)}function o1(i,e,t,n){let s=[],r=[],o=Ke/i;for(let c=0;c<i;c++){let l=c*o;r.push([e,l-.29*o],[t,l-.15*o],[t,l+.15*o],[e,l+.29*o])}let a=([c,l],h)=>[c*Math.cos(l),h,-c*Math.sin(l)];for(let c=0;c<r.length;c++){let l=r[c],h=r[(c+1)%r.length];Yn(s,a(l,0),a(h,0),a(h,n),a(l,n)),zh(s,a(l,n),a(h,n),[0,n,0])}return hc(s,30)}var Hh=class{constructor(){this.m=new Map}add(e,t,n=null){return n&&t.applyMatrix4(n),this.m.has(e)||this.m.set(e,[]),this.m.get(e).push(t),this}},Oo=class{constructor(e){this.mats=e,this.root=new je,this.bags=new Map([[this.root,new Hh]]),this.spinners=[],this.slides=[]}get B(){return this.bags.get(this.root)}node(e,t=this.root){let n=new je;return n.name=e,t.add(n),this.bags.set(n,new Hh),n}bag(e){return this.bags.get(e)}spin(e,t,n){this.spinners.push({name:e.name,axis:t,rate:n})}slide(e,t,n){this.slides.push({name:e.name,axis:t,travel:n})}done(){let{glow:e,glass:t}=this.mats;for(let[n,s]of this.bags)for(let[r,o]of s.m){let a=o.length===1?o[0]:Li(o,!1),c=r===e||r===t,l=be(a,r,{cast:!c,receive:!c});r===t&&(l.userData.clear=!0),n.add(l)}return this}};function lf(i,e,{y0:t,y1:n,r:s,rc:r=.8*s,n:o=3,lit:a=-1,segs:c=12,ends:l=!0}){let{M:h,glow:u}=e,d=(n-t)/(o-.32),f=.68*d;l&&(i.add(h.black,Zt([[.5*r,t],[r,t]],c)),i.add(h.black,Zt([[r,n],[.5*r,n]],c)));for(let p=0;p<o;p++){let _=t+p*d,g=_+f;if(i.add(h.black,Zt([[r,_],[s,_+.24*f],[s,g-.3*f]],c)),i.add(h.chrome,Zt([[s,g-.3*f],[r,g]],c)),p<o-1){let m=p===a;i.add(m?u:h.black,Zt([[r*(m?1.015:1),g],[r*(m?1.015:1),_+d]],c))}}}var uc={};uc.jointCap=(i,e,t)=>{let{M:n,glow:s,glass:r}=i,o=new Oo(i),a=t.r,c=t.w??.5*a,l=t.faces===1?[1]:[1,-1],h=t.screws??5,u=e()*Ke,d=16;o.B.add(n.graphite,Zt([[.78*a,-c],[.95*a,-c],[a,-c+.05*a],[a,c-.05*a],[.95*a,c],[.78*a,c]],d,30,0,10),qs()),l.length===1&&(o.B.add(n.graphite,Zt([[0,-c],[.78*a,-c]],d),qs()),o.B.add(n.chrome,Zt([[0,-c-.06*a],[.2*a,-c-.06*a],[.26*a,-c]],10),qs())),o.B.add(n.chrome,Zt([[a,-.035*a],[1.025*a,0],[a,.035*a]],d,30,0,10),qs());let f=o.node("lens"),p=o.bag(f),_=[[.8*a,c-.01*a],...[0,1,2,3].map(g=>{let m=g/3*Math.PI;return[.6825*a+.1175*a*Math.cos(m),c+.07*a*Math.sin(m)]}),[.565*a,c-.09*a]];for(let g of l){let m=M=>M?Ar(g>0?qs():cf(),M):g>0?qs():cf();o.B.add(n.chrome,Zt(_,d,65,0,10),m());for(let M=0;M<h;M++){let x=u+(M+.5)/h*Ke;o.B.add(n.chrome,Oh(.085*a,.045*a,!1),m(vi(.875*a*Math.cos(x),c,-.875*a*Math.sin(x))))}o.B.add(n.accent,Zt([[.6*a,c-.08*a],[0,c-.08*a]],d),m()),o.B.add(s,Zt([[.355*a,c-.072*a],[.305*a,c-.072*a]],d),m()),o.B.add(s,Zt([[.09*a,c-.072*a],[0,c-.05*a]],10),m()),o.B.add(r,Zt([[.6*a,c-.05*a],[.3*a,c-.022*a],[0,c-.015*a]],d),m()),p.add(n.black,Zt([[.25*a,c-.006*a],[.165*a,c-.006*a]],d),m());for(let M=0;M<3;M++){let x=u+M/3*Ke+.22,v=u+(M+1)/3*Ke-.22;p.add(n.black,s1(.42*a,.54*a,c-.045*a,c-.012*a,x,v,2),m())}}return o.spin(f,[0,0,1],1),o};uc.segmentMech=(i,e,t)=>{let{M:n,glow:s}=i,r=new Oo(i),o=r.B,a=t.len,c=t.r,l=t.r1??.82*c,h=B=>pt(c,l,Nn(B/a)),u=a*(t.t0??.05),d=a*(t.t1??.95),f=B=>pt(u,d,B),p=h((u+d)/2),_=t.core?[t.core[0]*a,t.core[1]*a]:null,g=t.coreR??.72*c,m=e()<.5?1:-1,M=()=>(e()-.5)*.06,x=.075*c,v=B=>B>0?qs():cf(),w=(B,X,I)=>o.add(n.black,Zt([[0,B],[I*h(B),B],[I*h(X),X],[0,X]],10)),b=(B,X,I,q,z=!0)=>{o.add(n.graphite,Uo((I-X)*p,x,2*q*p),vi((X+I)/2*p,B,0)),z&&o.add(n.chrome,Uo(.035*p,x*.7,1.8*q*p),vi((I+.0175)*p,B,0))},y=(B,X,I,q)=>{let z=I/p+.03,V=z+.13;b(B,-.1,.45,.58,!1);let D=.45*p,Z=q+.08*p;o.add(n.chrome,Fo([[.15*p,x*.9,.3*p,q,B,.57*p],[.15*p,x*.9,.3*p,q,B,-.57*p]]));let ie=(z+V)/2*p,O=(V-z)*p;o.add(n.graphite,Fo([[Z-D,x,O,(D+Z)/2,B,ie],[Z-D,x,O,(D+Z)/2,B,-ie]])),o.add(n.chrome,Fo([[.03*p,x*.7,O*.85,Z+.015*p,B,ie],[.03*p,x*.7,O*.85,Z+.015*p,B,-ie]])),o.add(n.chrome,Zt([[0,-(V+.03)*p],[.05*c,-(V+.03)*p],[.05*c,(V+.03)*p],[0,(V+.03)*p]],8),Ar(vi(X,B,0),qs()))},S=(B,X,I,q,z,V=!1)=>{let D=Math.sign(q);o.add(n.graphite,Uo(1.5*z,x,Math.abs(q-I)),vi(X,B,(I+q)/2)),o.add(n.chrome,Oh(.075*c,.04*c),Ar(vi(X,B,q),v(D))),V&&o.add(s,Uo(.3*z,.45*x,.02*c),vi(X-.5*z,B,q+D*.01*c))},P=(B,X,I,q,z=[.18,.76],V=10,D=n.graphite)=>{let Z=new A(...B),ie=new A(...X).sub(Z),O=ie.length();ie.normalize();let ee=new Ft().setFromUnitVectors(new A(0,1,0),ie),fe=()=>new He().compose(Z,ee,new A(1,1,1)),Ue=.58*O,de=.16*I;o.add(D,Zt([[.5*I,0],[I-de,0],[I,de],[I,Ue-de],[I-de,Ue],[.56*I,Ue],[.56*I,Ue+.55*I],[.36*I,Ue+.65*I]],V),fe());for(let at of z)o.add(n.chrome,Zt([[I,at*Ue-.09*I],[1.09*I,at*Ue],[I,at*Ue+.09*I]],V),fe());o.add(n.graphite,Uo(.95*I,.36*I,.95*I),Ar(fe(),vi(0,-.18*I,0)));let Ie=.085*O,_t=O-Ie,We=r.node(q);r.bag(We).add(n.chrome,Zt([[.3*I,Ue-1.4*Ie],[.3*I,_t-.45*I],[.5*I,_t-.36*I],[.5*I,_t],[0,_t]],8),fe()),r.slide(We,ie.toArray(),Ie)},R=(B,X)=>o.add(n.black,lc(B,X,12,5)),N=(B,X,I,q,z)=>{let V=.045*p;o.add(n.graphite,Fo([[V,.08*c,2*I,z,B,X],[z-q,.08*c,V,(q+z)/2,B,X+I-V/2],[z-q,.08*c,V,(q+z)/2,B,X-I+V/2]])),o.add(n.chrome,Oh(.06*c,.03*c),Ar(vi(z+V/2,B,X+.45*I*m),QS()))},G=(B,X,I,q)=>{for(let z=0;z<X;z++){let V=(z-(X-1)/2)*q;o.add(z===1?n.gunmetal:n.black,lc(B.map(([D,Z,ie])=>[D+V,Z,ie]),I,8,4))}},Y=(B,X,I,q,z,V=!1)=>{let D=Math.sign(I),Z=I+D*.07*c;o.add(n.graphite,Fo([[z,.07*c,.035*c,B,X,Z],[.04*c,.07*c,Math.abs(Z-q),B-z/2,X,(Z+q)/2]])),o.add(n.chrome,Oh(.055*c,.03*c),Ar(vi(B+.22*z,X,Z+D*.0175*c),v(D))),V&&o.add(s,Uo(.05*c,.035*c,.02*c),vi(B-.18*z,X,Z+D*.0275*c))},U=(B,X,I,q,z,V,D,Z,ie,O=0)=>{let ee=D*(V+1.6)/2,fe=D*(V-2)/2,Ue=.06*c,de=r.node(B);de.position.set(X,I,q),de.rotation.z=O;let Ie=r.bag(de);Ie.add(Z,o1(V,fe,ee,Ue),v(z)),Ie.add(Z,Zt([[.34*ee,Ue-.005],[.12*ee,Ue+.04*c],[0,Ue+.045*c]],7),v(z)),o.add(n.black,Zt([[.2*ee,-.18*c],[.2*ee,.005]],8),Ar(vi(X,I,q),v(z))),r.spin(de,[0,0,1],ie*z)};if(_){let B=[u+x/2,d-x/2];_[0]-u>.03&&w(u,_[0]-.01,.36),d-_[1]>.03&&w(_[1]+.01,d,.36),b(B[0],-.1,.92,.2),b(B[1],-.1,.92,.2);let X=.12*c,I=.78*p,q=m*.6*p;P([I,B[0]+x/2,q],[I,B[1]-x/2,q],X,"rod"),S(B[0],I,m*.18*p,m*.8*p,X),S(B[1],I,m*.18*p,m*.8*p,X);let z=.07*c,V=g+.05*c+z,D=-m*.14*p;R([B[0],_[0]-.02*a,(_[0]+_[1])/2,_[1]+.02*a,B[1]].map((ie,O)=>[O===0||O===4?.6*p:V+(O===2?.01*c:0),ie,D*[.6,.95,1,.95,.6][O]]),z),o.add(s,lc([[V-.01*c,f(.1),m*.1*p],[V-.01*c,f(.9),m*.1*p]],.032*c,1,6));for(let ie of[_[0]+.035*a,_[1]-.035*a])N(ie,-m*.02*p,.28*p,g,V+z+.03*c);let Z=m*.9*p;G([0,.33,.66,1].map((ie,O)=>[[.46,.5,.5,.46][O]*p,f(ie),Z]),2,.042*c,.09*c);for(let ie of[.33,.66])Y(.5*p,f(ie),Z,m*.8*p,.3*c);U("gear",.55*p,f(.84),-m*.62*p,-m,10,.035*c,n.gunmetal,1.2)}else{w(u,d,.36);let B=.3*c,X=O=>pt(1.1,.7,O)*p,I=[f(0)+x/2,f(.35+M()),f(.66+M()),f(1)-x/2],q=O=>X(O)+.26*p;y(I[0],X(0),B,q(0)),y(I[3],X(1),B,q(1)),b(I[1],-.1,.38,.58,!1),b(I[2],-.1,.38,.58,!1),o.add(s,lc([[.6*p,f(.04),0],[.41*p,f(.8),0]],.03*c,1,6)),P([X(0),I[0]+x/2,0],[X(1),I[3]-x/2,0],B,"rod",[.12,.5,.86],12);let z=.07*c;for(let O of[1,-1])R([0,.33,.66,1].map((ee,fe)=>[q(ee)+[0,.02,.025,0][fe]*p,pt(I[0],I[3],ee),O*(.6+[0,.02,.02,0][fe]*O*m)*p]),z);N(f(.5),0,.72*p,X(.5)-.05*p,X(.5)+.39*p);let V=.45*p,D=-m*.82*p,Z=.12*c;P([V,I[3]-x/2,D],[V,I[1]+x/2,D],Z,"rod2",[.18,.76],10,n.gunmetal),S(I[3],V,-m*.5*p,-m*.97*p,Z,!0),S(I[1],V,-m*.5*p,-m*.97*p,Z,!0);let ie=m*.8*p;G([0,.3,.6,.74].map((O,ee)=>[[.48,.54,.54,.48][ee]*p,f(O),ie]),3,.042*c,.088*c);for(let O of[I[1],I[2]])Y(.52*p,O,ie,m*.55*p,.34*c,!0);{let O=f(.84),ee=m*.74*p,fe=.042*c,Ue=11,de=8;U("gearA",.74*p,O,ee,m,Ue,fe,n.gunmetal,1);let Ie=fe*(Ue+de)/2,_t=-.3,We=Math.atan2(Math.cos(_t),Math.sin(_t));U("gearB",.74*p+Ie*Math.sin(_t),O+Ie*Math.cos(_t),ee,m,de,fe,n.chrome,-Ue/de,We+Math.PI+Ue/de*We-Math.PI/de)}U("gearC",.76*p,f(.18),-m*.74*p,-m,10,.04*c,n.gunmetal,1.3)}return r};uc.glassRam=(i,e,t)=>{let{M:n,glow:s,glass:r}=i,o=new Oo(i),a=t.len,c=t.r,l=Math.min(.13*a,.75*c),h=1.2*c;lf(o.B,i,{y0:0,y1:l,r:h,rc:.9*h,n:2,segs:12}),lf(o.B,i,{y0:a-l,y1:a,r:h,rc:.9*h,n:2,segs:12}),o.B.add(r,Zt([[c,l-.01*a],[c,a-l+.01*a]],18)),o.B.add(n.black,Zt([[.36*c,.5*l],[.36*c,a-.5*l]],10));let u=l+.015*a,d=a-l-.015*a,f=Nn(Math.round((d-u)/(.4*c)),5,14);o.B.add(n.black,lc(r1(.66*c,u,d,f,5,e()*Ke),.085*c,f*5,4));let p=d-u,_=u+.06*p,g=_+.3*p,m=(_+g)/2,M=o.node("sleeve");return o.bag(M).add(n.graphite,Zt([[.36*c,_],[.43*c,_],[.5*c,_+.06*c],[.5*c,g-.06*c],[.43*c,g],[.36*c,g]],12)),o.bag(M).add(s,Zt([[.51*c,m-.05*c],[.51*c,m+.05*c]],12)),o.slide(M,[0,1,0],.58*p),o};uc.ribbedNeck=(i,e,t)=>{let n=new Oo(i),s=t.n??3;return lf(n.B,i,{y0:0,y1:t.len,r:t.r,rc:.8*t.r,n:s,lit:t.lit??Math.min(1,s-2),segs:12}),n};var q0=new WeakMap,a1=i=>JSON.stringify(i,(e,t)=>typeof t=="number"?Math.round(t*1e4)/1e4:t);function c1(i,e,t){let n=q0.get(e.M);n||q0.set(e.M,n=new Map);let s=`${i}|${e.glow.uuid}|${e.glass.uuid}|${a1(t)}`,r=n.get(s);if(r)return r;af=Nn(t.detail??1,.3,1.5);let o;try{o=uc[i](e,bn((t.seed??1)*2654435761>>>0),t).done()}finally{af=1}let a=0,c=0;o.root.traverse(h=>{h.isMesh&&(a+=h.geometry.attributes.position.count/3,c++)}),o.root.updateMatrixWorld(!0);let l=new un().setFromObject(o.root,!0).getCenter(new A).toArray();return r={root:o.root,spinners:o.spinners,slides:o.slides,tris:Math.round(a),meshes:c,center:l},n.set(s,r),r}function l1(i,e,t,n=1){let s=e.root.clone(!0);s.name=i;let r=[];s.traverse(c=>{c.isMesh&&c.userData.clear&&r.push(c)});let o=e.spinners.map(c=>{let l=s.getObjectByName(c.name);return{obj:l,axis:[...c.axis],rate:c.rate*n,rest:l.quaternion.clone(),ax:new A(...c.axis)}}),a=e.slides.map(c=>{let l=s.getObjectByName(c.name);return{obj:l,axis:[...c.axis],travel:c.travel,rest:l.position.clone(),ax:new A(...c.axis)}});return s.userData={kind:i,r:t.r,len:t.len??0,tris:e.tris,meshes:e.meshes,center:[...e.center],spinners:o,slides:a,clear:r},s}function kh(i,e,t,n){return l1(i,c1(i,e,t),t,n)}function Y0(i,{r:e=.32,w:t=null,seed:n=1,detail:s=1,faces:r=2,screws:o=5,rate:a=1}={}){return kh("jointCap",i,{r:e,w:t??.5*e,seed:n,detail:s,faces:r,screws:o},a)}function K0(i,{len:e=1.75,r:t=.32,r1:n=null,t0:s=.05,t1:r=.95,seed:o=1,detail:a=1,core:c=null,coreR:l=null,rate:h=1}={}){return kh("segmentMech",i,{len:e,r:t,r1:n??.82*t,t0:s,t1:r,seed:o,detail:a,core:c,coreR:l??.72*t},h)}function h1(i,{len:e=.65,r:t=.18,seed:n=1,detail:s=1}={}){return kh("glassRam",i,{len:e,r:t,seed:n,detail:s})}function Z0(i,{len:e=.15,r:t=.19,n=3,seed:s=1,detail:r=1,lit:o=null}={}){return kh("ribbedNeck",i,{len:e,r:t,n,seed:s,detail:r,lit:o??Math.min(1,n-2)})}function $0(i,{lens:e,r:t=1.6,seed:n=1,detail:s=1,faces:r=2}={}){let{lf:o,lt:a,ls:c}=e,l=t,h=.2*l,u=Y0(i,{r:.21*l,w:.2*l,seed:n,detail:.85*s,faces:r}),d=Y0(i,{r:h,w:.19*l,seed:n+1,detail:s,faces:r}),f=K0(i,{len:o,r:.2*l,r1:.165*l,t0:.05,t1:1-(h+.14)/o,seed:n,detail:s}),p=K0(i,{len:a,r:.185*l,r1:.16*l,t0:(h+.08)/a,t1:.95,core:[.31,.68],coreR:.14*l,seed:n+2,detail:s}),_=h1(i,{len:.37*a,r:.115*l,seed:n,detail:s});_.position.y=.31*a;let g=Z0(i,{len:.1*c,r:.13*l,n:2,seed:n,detail:s,lit:-1}),m=Z0(i,{len:.11*c,r:.1*l,n:3,seed:n,detail:s});m.position.y=.39*c;let M=[{bone:"coxa",name:"HIP JOINT",obj:u},{bone:"femur",name:"FEMUR MECHANISM",obj:f},{bone:"tibia",name:"KNEE JOINT",obj:d},{bone:"tibia",name:"TIBIA MECHANISM",obj:p},{bone:"tibia",name:"GLASS RAM",obj:_},{bone:"tarsus",name:"ANKLE",obj:g},{bone:"tarsus",name:"NECK",obj:m}];for(let v of M)v.center=new A(...v.obj.userData.center).add(v.obj.position).toArray();let x=v=>M.flatMap(w=>w.obj.userData[v]);return{coxa:[u],femur:[f],tibia:[d,p,_],tarsus:[g,m],pieces:M,spinners:x("spinners"),slides:x("slides"),clear:x("clear"),tris:M.reduce((v,w)=>v+w.obj.userData.tris,0),meshes:M.reduce((v,w)=>v+w.obj.userData.meshes,0)}}var u1=new Ft;function j0(i,e,t=.5-.5*Math.cos(e)){let n=i.isObject3D?i.userData:i;for(let s of n.spinners)s.obj.quaternion.copy(s.rest).multiply(u1.setFromAxisAngle(s.ax,s.rate*e));for(let s of n.slides)s.obj.position.copy(s.rest).addScaledVector(s.ax,s.travel*t)}var Di={head:{c:[0,.16,1.2],r:[1.47,.97,1.23]},abd:{c:[0,.6,-1.74],r:[1.6,1.36,1.6],pitch:18},leg:{lc:.42,lf:1.75,lt:1.4875,ls:1.25,thc:26,tht:-70,thick:1.6},eyes:[{a:17.7,e:16,r:.41},{a:-17.7,e:16,r:.41},{a:47,e:18,r:.235},{a:-47,e:18,r:.235},{a:64,e:24,r:.17},{a:-64,e:24,r:.17}],mask:{k:1.03,a0:-72,a1:72,e0:-20,e1:30,thick:.085},headPlates:{psi0:44,psi1:-64,phi:40,w:.07,k:1.06,thick:.05},headSides:{phi0:58,phi1:96,psi0:4,psi1:-58,k:1.05,thick:.045},bands:{phi:[0,40,-40,80,-80],w0:4.5,wTop:5,psi0:-76,psi1:64,k:1,thick:.1},shells:{coxa_shell:{y0:.04,y1:.46,r0:.2827,r1:.2678,arc:140,thick:.034,grooves:[.5]},tibia_top:{y0:.119,y1:.4314,r0:.2723,r1:.2576,arc:128,thick:.038,grooves:[.5]},tibia_cuff:{y0:1.0561,y1:1.4875,r0:.2604,r1:.2306,arc:128,thick:.038,bulge:.06,grooves:[.35,.7]},tarsus_cuff:{y0:.125,y1:.475,r0:.2128,r1:.1854,arc:170,thick:.032,grooves:[.5]},femur_shell_a:{y0:.07,y1:.8225,r0:.2944,r1:.2696,arc:118,thick:.042,bulge:.1,grooves:[.5]},femur_shell_b:{y0:.9275,y1:1.6275,r0:.2659,r1:.2429,arc:118,thick:.042,bulge:.1,grooves:[.35,.7]}},claw:{len:.625,r0:.16},palp:{a:35,e:-36,k:.84,out:.16,down:.8,fwd:.6,scale:2.4,len:.6,r:.145,r0:.03,wrap:.78,thick:.03,hairs:320,hairLen:[.1,.2],hairR:.015,hood:.74}};var f1=new A(1,0,0),Zn=new A(0,1,0),Rr=new A(0,0,1);function sg(i,e,t=0){let n=new Ft().setFromAxisAngle(new A(1,0,0),t),s=(r,o,a=1)=>new A(e.x*a*Math.cos(o)*Math.sin(r),e.y*a*Math.cos(o)*Math.cos(r),e.z*a*Math.sin(o));return{c:i,R:e,q:n,pitch:t,local:s,point:(r,o,a=1)=>s(r,o,a).applyQuaternion(n).add(i),normal:(r,o)=>{let a=s(r,o);return new A(a.x/(e.x*e.x),a.y/(e.y*e.y),a.z/(e.z*e.z)).applyQuaternion(n).normalize()},localNormal:(r,o)=>{let a=s(r,o);return new A(a.x/(e.x*e.x),a.y/(e.y*e.y),a.z/(e.z*e.z)).normalize()}}}var jt=sg(new A(...Di.head.c),new A(...Di.head.r)),an=sg(new A(...Di.abd.c),new A(...Di.abd.r),Di.abd.pitch*De),pc=(i,e,t=1)=>new A(jt.R.x*t*Math.cos(e)*Math.sin(i),jt.R.y*t*Math.sin(e),jt.R.z*t*Math.cos(e)*Math.cos(i)).add(jt.c),Q0=(i,e)=>{let t=pc(i,e).sub(jt.c);return new A(t.x/jt.R.x**2,t.y/jt.R.y**2,t.z/jt.R.z**2).normalize()},Xt={lc:.42,lf:1.75,lt:1.4875,ls:1.25,thc:14*De,tht:-70*De,thick:1.6},p1=[{psi:0,foot:{L:[1.44,8.6],R:[-1.32,7.95]},bend:{L:.95,R:.93}},{psi:-26,foot:{L:[4.01,5.57],R:[-2.55,3.83]},bend:{L:.9,R:.74}},{psi:-53,foot:{L:[5.49,3.66],R:[-4.2,2.1]},bend:{L:.9,R:.86}},{psi:-80,foot:{L:[5.48,.99],R:[-4.3,-.5]},bend:{L:.9,R:.86}}],hf=[[1.46,-.6,1.68],[1.55,-.55,.92],[1.55,-.5,.2],[1.25,-.45,-.32]],m1=[1.3,1.17,1.06,1],Gh=new A(0,.3,0),uf=-14.5*De,g1=20*De,dc=13,Vh=100*De,df=22*De,Zi=1.8,_1=[112,125,138];function Kn(i,e,t){i.computeBoundingBox();let n=i.boundingBox.getCenter(new A);i.translate(-n.x,-n.y,-n.z);let s=be(i,e,t);return s.position.copy(n),s}function _f(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);let s=new pr(n);return s.colorSpace=en,s.anisotropy=8,s}function ff({rings:i,ticks:e=0,tickR:t=[.55,.62],dots:n=0,dotR:s=.86,core:r=.2,halo:o=!0,base:a="#000"}){return _f(256,256,(c,l)=>{let h=l/2;if(c.fillStyle=a,c.fillRect(0,0,l,l),o){let u=c.createRadialGradient(h,h,h*.35,h,h,h);u.addColorStop(0,"rgba(0,0,0,0)"),u.addColorStop(.8,"rgba(40,190,235,0.35)"),u.addColorStop(1,"rgba(0,0,0,0)"),c.fillStyle=u,c.fillRect(0,0,l,l)}for(let[u,d,f,p]of i)c.globalAlpha=p??1,c.strokeStyle=f,c.lineWidth=d,c.beginPath(),c.arc(h,h,u*h,0,Ke),c.stroke();c.globalAlpha=.9,c.strokeStyle="#5beaff",c.lineWidth=2.2;for(let u=0;u<e;u++){let d=u/e*Ke;c.beginPath(),c.moveTo(h+t[0]*h*Math.cos(d),h+t[0]*h*Math.sin(d)),c.lineTo(h+t[1]*h*Math.cos(d),h+t[1]*h*Math.sin(d)),c.stroke()}c.fillStyle="#8ff6ff";for(let u=0;u<n;u++){let d=u/n*Ke;c.beginPath(),c.arc(h+s*h*Math.cos(d),h+s*h*Math.sin(d),3.2,0,Ke),c.fill()}if(r>0){let u=c.createRadialGradient(h,h,0,h,h,r*h);u.addColorStop(0,"#ffffff"),u.addColorStop(.35,"#a6fbff"),u.addColorStop(1,"rgba(0,0,0,0)"),c.globalAlpha=1,c.fillStyle=u,c.beginPath(),c.arc(h,h,r*h,0,Ke),c.fill()}c.globalAlpha=1})}var eg=i=>i<.7?.16+.84*Math.pow(Math.sin(Math.PI/2*(i/.7)),.9):Math.sqrt(Math.max(0,1-((i-.7)/.3)**2));function pf(i,e,t=.1,n=14,s=30){let r=[],o=[],a=[];for(let l=0;l<=s;l++){let h=l/s,u=eg(h)*e/2;for(let d=0;d<=n;d++){let f=d/n*2-1,p=f*u;r.push(p,h*i,t*e*f*f*eg(h)),o.push((f+1)/2,h)}}for(let l=0;l<s;l++)for(let h=0;h<n;h++){let u=l*(n+1)+h;a.push(u,u+1,u+n+1,u+1,u+n+2,u+n+1)}let c=new Dt;return c.setAttribute("position",new ft(r,3)),c.setAttribute("uv",new ft(o,2)),c.setIndex(a),c.computeVertexNormals(),c}var tg=(i=1)=>_f(128,256,(e,t,n)=>{let s=h=>Math.min(1,h*i),r=e.createLinearGradient(0,n,0,0);r.addColorStop(0,`rgba(5,34,42,${s(1)})`),r.addColorStop(.26,`rgba(10,82,98,${s(1)})`),r.addColorStop(.5,`rgba(19,149,171,${s(.98)})`),r.addColorStop(.8,`rgba(38,207,224,${s(.96)})`),r.addColorStop(1,`rgba(112,224,236,${s(.95)})`),e.fillStyle=r,e.fillRect(0,0,t,n);let o=e.createLinearGradient(0,0,t,0);o.addColorStop(.28,"rgba(120,240,255,0)"),o.addColorStop(.5,`rgba(160,246,255,${s(.38)})`),o.addColorStop(.72,"rgba(120,240,255,0)"),e.fillStyle=o,e.fillRect(0,0,t,n),e.strokeStyle="#e8feff";for(let h=1;h<18;h++){let u=h/18*t;e.globalAlpha=h===9?.95:.5,e.lineWidth=h===9?2.4:.9,e.beginPath(),e.moveTo(u,n*.95),e.lineTo(u,2),e.stroke()}let a=bn(9);e.lineWidth=1,e.globalAlpha=.42;for(let h=0;h<12;h++){let u=n*(.05+.05*a()),d=h/12*t,f=(h+1)/12*t;for(;u<n*.9;)e.beginPath(),e.moveTo(d,u),e.quadraticCurveTo((d+f)/2,u-3-4*a(),f,u+(a()-.5)*6),e.stroke(),u+=n*(.08+.08*a())}e.globalAlpha=1;let c=(h,u)=>{let d=e.createLinearGradient(h,0,u,0);d.addColorStop(0,"rgba(232,255,255,1)"),d.addColorStop(1,"rgba(120,235,255,0)"),e.fillStyle=d,e.fillRect(Math.min(h,u),0,Math.abs(u-h),n)};c(2,11),c(t-2,t-11);let l=e.createLinearGradient(0,2,0,18);l.addColorStop(0,"rgba(232,255,255,1)"),l.addColorStop(1,"rgba(120,235,255,0)"),e.fillStyle=l,e.fillRect(0,2,t,16),e.fillStyle="rgba(6,44,54,0.95)",e.fillRect(0,0,2.5,n),e.fillRect(t-2.5,0,2.5,n),e.fillRect(0,0,t,2.5)}),x1=()=>_f(128,128,(i,e)=>{let t=e/2,n=i.createRadialGradient(t,t,0,t,t,t);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.12,"rgba(210,252,255,0.85)"),n.addColorStop(.4,"rgba(90,225,255,0.18)"),n.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=n,i.fillRect(0,0,e,e),i.globalCompositeOperation="lighter";for(let[s,r]of[[1,0],[0,1]]){let o=i.createLinearGradient(t-s*t,t-r*t,t+s*t,t+r*t);o.addColorStop(0,"rgba(0,0,0,0)"),o.addColorStop(.5,"rgba(255,255,255,1)"),o.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=o,s?i.fillRect(0,t-2.5,e,5):i.fillRect(t-2.5,0,5,e)}});function fc(i,e,t,n,s=230*De,r=.022,o=24,a=16,c=0){return xi((l,h)=>{let u=pt(i,e,h),d=Math.pow(Math.abs(2*h-1),6),f=pt(t,n,h)*(1+c*Math.sin(Math.PI*h))*(1-.16*d),p=Math.PI+l*s/2;return new A(f*Math.cos(p),u,f*Math.sin(p))},{u:[-1,1,o],v:[0,1,a],thick:r})}function mf(i,e,t=-15*De,n=195*De,s=.035,r=.02){let o=new Os;o.absarc(0,0,i,t,n,!1),o.absarc(0,r,e,n,t,!0);let a=new gr(o,{depth:s,bevelEnabled:!0,bevelThickness:s*.3,bevelSize:s*.3,bevelSegments:2,curveSegments:24});return a.translate(0,0,-s/2),a}function gf(i,e,t,n){let s=[];for(let r=0;r<n;r++){let o=pt(e,t,n>1?r/(n-1):.5);s.push(new mn(i,i*.16,8,32).rotateX(Math.PI/2).translate(0,o,0))}return s.push(new Ot(i*.88,i*.88,t-e+i*.3,24).translate(0,(e+t)/2,0)),tc(s)}var Wh={uTime:{value:0},uAmp:{value:.02}};function ng(i){let e=new Kt({color:"#26CFE0",emissive:"#26CFE0",emissiveIntensity:.2,roughness:.32,metalness:0});return e.onBeforeCompile=t=>{t.uniforms.uTime=Wh.uTime,t.uniforms.uAmp=Wh.uAmp,t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
attribute float aPh;
attribute vec3 aDir;
uniform float uTime;
uniform float uAmp;`).replace("#include <begin_vertex>",`#include <begin_vertex>
float hh = position.y * position.y;
transformed += aDir * hh * uAmp * ( 0.65 * sin( uTime * 5.1 + aPh ) + 0.35 * sin( uTime * 8.7 + aPh * 1.7 ) );`)},e.customProgramCacheKey=()=>"spider-hair",e}function ig(i,e,t,n=.0065){let s=new Ma(n,1,3,3,!0).translate(0,.5,0),r=e.length,o=new Float32Array(r),a=new Float32Array(r*3),c=new ls(s,i,r),l=new Ft,h=new He,u=new A,d=new A;return e.forEach((f,p)=>{l.setFromUnitVectors(Zn,f.dir),u.set(1,f.len,1),h.compose(f.p,l,u),c.setMatrixAt(p,h),d.copy(t).applyQuaternion(l.clone().invert()),d.y=0,d.lengthSq()<1e-6&&d.set(1,0,0),d.normalize(),a.set([d.x,0,d.z],p*3),o[p]=f.ph}),s.setAttribute("aPh",new pi(o,1)),s.setAttribute("aDir",new pi(a,3)),c.castShadow=!1,c.receiveShadow=!1,c.instanceMatrix.needsUpdate=!0,c.computeBoundingSphere(),c}var y1={armor:"#ECEDED",armorLight:"#F7FAFA",armorShadow:"#B1B5B5",graphite:"#171F1F",deepBlack:"#060808",metal:"#394A4B",cyan:"#26CFE0",cyanDark:"#1395AB",cyanGlass:"#7FE2EB",cyanGlow:"#8CF7FF"};function rg(i,{bodyY:e=0,floorY:t=-1.3,lib:n=null}={}){let s=y1;i=Object.assign({},i,{graphite:new Gt({color:s.graphite,metalness:.85,roughness:.3}),gunmetal:new Gt({color:s.metal,metalness:.85,roughness:.3}),black:new Gt({color:s.deepBlack,metalness:.6,roughness:.3,clearcoat:.6,clearcoatRoughness:.15}),accent:new Gt({color:s.cyan,roughness:.2,clearcoat:1,clearcoatRoughness:.05,emissive:s.cyan,emissiveIntensity:.15})});let r=(L,W)=>n&&n.get(L)||W(),o=new je;o.name="maratus",o.position.y=e;let a=t-e,c=new Ch({reach:.85}),l=new Ph({floorY:t,gap:.05,shelfGap:.14}),h=[],u=bn(77),d=bn(4),f={shell:[.05,.85],eyes:[.12,.92],palps:[.1,.9],legs:[.08,.95],claws:[.12,1],fan:[.15,.95],frame:[.3,1],core:[.3,1]},p={shell:1.5,eyes:1.4,palps:1.3,legs:1.25,claws:1.7,fan:1.45,frame:.7,core:.85},_={shell:.5,eyes:2,palps:1.2,legs:.9,claws:1.6,fan:.6,frame:.2,core:1.2},g=an.c.clone().sub(Gh).applyAxisAngle(Zn,uf).add(Gh),m=new Ft,M=new A,x=(L,W,ne=o)=>{ne.add(L),ne.updateWorldMatrix(!0,!1);let Q=new A(...W.from).normalize(),se=Q.clone();if(W.layer==="core"&&!W.keepDir){L.updateWorldMatrix(!0,!1);let ht=L.getWorldPosition(M).sub(o.position).sub(g);ht.lengthSq()>1e-4&&(se=ht.normalize().lerp(Q,.3).normalize())}ne.getWorldQuaternion(m).invert();let re=se.clone().applyQuaternion(m),K=/BOLT|SCREW|RIVET/.test(W.name||""),[Ne,Ae]=f[W.layer],Xe=null,Fe=W.spinAmt??_[W.layer];return Fe&&(Xe={axis:new A().crossVectors(re,Math.abs(re.y)<.9?Zn:Rr).normalize().toArray(),ang:Fe*(u()<.5?-1:1)}),W.noFlat||l.add(L,{layer:W.layer,from:W.from,dist:W.dist??.35,spin:W.spin||0,group:W.group,cols:W.cols,seq:W.seq,name:W.name,count:W.count??1}),c.add(L,{dir:re.toArray(),dist:(W.xdist??p[W.layer])*(K?1.3:.85+.3*u()),s:Ne+(K?.04:0),f:Ae,spin:Xe,rate:L.userData.rate||0,raxis:L.userData.raxis||[0,1,0],layer:W.layer,name:W.name,count:W.count??1})},v=new Kt({color:"#000000",emissive:s.cyanGlow,emissiveIntensity:2.4}),w=new Kt({color:"#000000",emissive:s.cyanGlow,emissiveIntensity:2.4}),b=new Kt({color:"#000000",emissive:s.cyan,emissiveIntensity:2}),y=new Kt({color:"#000000",emissive:"#ffffff",emissiveMap:ff({rings:[[.7,5,s.cyan],[.88,2,s.cyanDark,.5],[.5,2,s.cyanDark,.4]],ticks:60,tickR:[.76,.82],core:.15,halo:!1,base:s.deepBlack}),emissiveIntensity:1.2,roughness:.6}),S=new Kt({color:"#000000",emissive:"#ffffff",emissiveMap:ff({rings:[[.55,7,s.cyanGlow],[.93,2,s.cyanDark,.7],[.36,2,s.cyanDark,.45]],ticks:36,tickR:[.62,.68],core:.12,halo:!0,base:s.graphite}),emissiveIntensity:1.3,roughness:.6}),P=.53,R=new Gt({color:s.deepBlack,roughness:.1,metalness:.1,clearcoat:1,clearcoatRoughness:.05,emissive:s.cyanDark,emissiveIntensity:.55}),N=new Kt({color:"#000000",emissive:"#ffffff",emissiveMap:ff({rings:[[.95,5,s.cyan],[.84,9,s.cyanDark,.9],[.66,3,s.cyanGlow],[.5,6,s.cyan],[.34,2,s.cyanGlow]],ticks:72,tickR:[.72,.8],dots:24,dotR:.9,core:.14}),emissiveIntensity:1.2,roughness:.5}),G=new Gt({color:s.cyanGlass,roughness:.08,metalness:0,transmission:.9,thickness:.18,ior:1.45,clearcoat:1,clearcoatRoughness:.04,emissive:s.cyan,emissiveIntensity:.6,side:on,attenuationColor:new Qe(s.cyanDark),attenuationDistance:.6}),Y=new Gt({color:s.cyan,roughness:.1,metalness:.35,clearcoat:1,clearcoatRoughness:.03,emissive:s.cyan,emissiveIntensity:.3}),U=new Gt({color:"#020809",roughness:.03,metalness:0,transparent:!0,opacity:.5,clearcoat:1,clearcoatRoughness:.02,envMap:i.lens.envMap,envMapIntensity:.55,depthWrite:!1}),B=new Gt({color:"#ffffff",map:tg(1),emissive:"#26CFE0",emissiveMap:tg(.8),emissiveIntensity:.3,roughness:.22,metalness:0,clearcoat:1,clearcoatRoughness:.08,transparent:!0,depthWrite:!1,side:on}),X=B.clone();X.emissiveIntensity=.75;let I=B.clone();I.opacity=.62,I.emissiveIntensity=.12;let q=ng(i),z=ng(i);z.color.set(s.cyan);let V=new Gt({color:s.armor,roughness:.28,metalness:0,clearcoat:1,clearcoatRoughness:.14,envMapIntensity:.62}),D=V.clone();D.color.set(s.armor),D.clearcoat=.35,D.clearcoatRoughness=.3;let Z=B.clone();Z.emissiveIntensity=.65;for(let L of[B,Z,X])L.color.set(s.cyanGlass);I.color.set(s.armorLight);let ie=new Gt({color:s.graphite,roughness:.08,metalness:.1,clearcoat:1,clearcoatRoughness:.03,emissive:s.cyan,emissiveIntensity:.9}),O=x1(),ee=new je;o.add(ee);let fe=new je;fe.position.copy(Gh),fe.rotation.y=uf,o.add(fe);let Ue=new je;Ue.position.copy(Gh).negate(),fe.add(Ue);let de=new je;de.position.copy(an.c),de.quaternion.copy(an.q),Ue.add(de);let Ie=(L,W,ne=1)=>an.local(L,W,ne),_t=[],We=[],at=4,ct=new je;ct.scale.setScalar(1.5),de.add(ct);let he=(L,W,ne)=>xi((se,re)=>{let K=Math.PI+se*(Math.PI/2+.25),Ne=pt(-80,82,re)*De;return ne?L.local(K,Ne,W):L.local(K,Ne,W).add(L.c)},{u:[-1,1,36],v:[0,1,30],thick:.03}),Me=Kn(he(jt,.9,!1),i.black);x(Me,{layer:"frame",from:[0,-1,0],dist:.5,group:"pans",cols:2,name:"HEAD PAN"},ee);let ge=Kn(he(an,.88,!0),i.black);x(ge,{layer:"frame",from:[0,-1,0],dist:.5,group:"pans",cols:2,name:"BELLY PAN"},de);let Oe=new je;Oe.add(be(new Ot(.3,.34,.5,32).rotateX(Math.PI/2),i.black)),Oe.add(be(new mn(.31,.035,10,40),i.accent)),Oe.add(be(new mn(.32,.016,8,40).translate(0,0,.14),v,{cast:!1})),Oe.position.set(0,.3,-.02),x(Oe,{layer:"frame",from:[0,-1,0],dist:.4,group:"waist",name:"WAIST JOINT"});let Ce=be(new Ot(.27,.27,.46,48).rotateX(Math.PI/2),i.black);x(Ce,{layer:"core",from:[0,1,0],dist:.6,seq:0,group:"engine",name:"ENGINE DRUM"},ct);let ot=new je;ot.add(be(new Ot(.21,.21,.03,48).rotateX(Math.PI/2),N,{cast:!1})),ot.add(be(new mn(.22,.018,10,48),i.chrome)),ot.position.set(0,0,.245),ot.userData.rate=1.6,ot.userData.raxis=[0,0,1],x(ot,{layer:"core",from:[0,0,1],dist:.5,seq:1,group:"engine",name:"CORE DISC"},ct);let Ze=[];for(let L=0;L<6;L++){let W=L/6*Ke+Ke/12,ne=new A(Math.cos(W),Math.sin(W),0),Q=new je;Q.add(be(new Ot(.075,.075,.22,24).translate(0,.11,0),i.gunmetal));for(let re=0;re<5;re++)Q.add(be(new Ot(.1,.1,.012,24).translate(0,.04+re*.035,0),i.black));Q.add(be(new Ot(.06,.08,.05,24).translate(0,.245,0),L%2?i.accent:i.chrome)),Q.position.copy(ne.clone().multiplyScalar(.26)),Q.quaternion.setFromUnitVectors(Zn,ne),x(Q,{layer:"core",from:lt(ne),dist:.4,seq:2,group:"cylinders",cols:6,name:"CYLINDER"},ct);let se=be(new Ot(.03,.03,.2,16).translate(0,.1,0),i.chrome);se.position.copy(ne.clone().multiplyScalar(.33)),se.quaternion.copy(Q.quaternion),se.userData.out=ne.clone(),se.userData.ph=L*1.05,x(se,{layer:"core",from:lt(ne),dist:.35,seq:3,group:"pistons",cols:6,name:"PISTON ROD"},ct),Ze.push(se)}function lt(L){return L.clone().applyQuaternion(an.q).applyAxisAngle(Zn,uf).toArray()}let At=[];[[.21,30,5,0,0,-.27,i.graphite,.9],[.13,18,0,.27,.12,-.27,i.gunmetal,-1.45],[.11,16,0,-.25,-.1,-.26,i.deep,-1.7]].forEach(([L,W,ne,Q,se,re,K,Ne],Ae)=>{let Xe=be(xs({teeth:W,r:L,thick:.035,spokes:ne}).rotateX(Math.PI/2),K);Xe.position.set(Q,se,re),Xe.userData.rate=Ne,Xe.userData.raxis=[0,0,1],x(Xe,{layer:"core",from:lt(new A(0,0,-1)),dist:.4,seq:4,group:"gears",cols:3,name:"GEAR"},ct),At.push(Xe)}),[[0,.33,.05,22,.1,i.anodized,1.2],[.12,.36,-.12,14,.065,i.chrome,-1.9],[-.13,.35,.14,14,.065,i.graphite,-1.9]].forEach(([L,W,ne,Q,se,re,K])=>{let Ne=be(xs({teeth:Q,r:se,thick:.03}),re);Ne.position.set(L,W,ne),Ne.userData.rate=K,x(Ne,{layer:"core",from:lt(Zn),dist:.35,seq:5,group:"gear-train",cols:3,name:"TRAIN GEAR"},ct)});for(let L=0;L<6;L++){let W=L/6*Ke+Ke/12,ne=W+Ke/6,Q=[];for(let se=0;se<=8;se++){let re=pt(W,ne,se/8),K=.5+.06*Math.sin(Math.PI*se/8);Q.push(new A(K*Math.cos(re),K*Math.sin(re),.06*Math.sin(Math.PI*se/8)))}x(Kn(Ah(Q,.024,{ribs:30,depth:.2}),L%2?v:i.black),{layer:"core",from:lt(new A(Math.cos(W+.5),Math.sin(W+.5),0)),dist:.35,seq:6,group:"hoses",cols:6,name:"HOSE"},ct)}let Ut=[];for(let L of[1,-1]){let W=L*100*De,ne=2*De,Q=new je;Q.add(be(new Ot(.42,.42,.04,64).rotateX(Math.PI/2),N,{cast:!1})),Q.add(be(xs({teeth:56,r:.47,thick:.05,hole:.41}).rotateX(Math.PI/2),i.graphite)),Q.add(be(new mn(.435,.016,8,72),i.chrome)),Q.add(be(new Ot(.1,.1,.1,32).rotateX(Math.PI/2),i.gunmetal)),Q.position.copy(Ie(W,ne,.93)),Q.quaternion.setFromUnitVectors(Rr,an.localNormal(W,ne)),Q.userData.rate=1.1*L,Q.userData.raxis=[0,0,1],x(Q,{layer:"core",from:lt(an.localNormal(W,ne)),dist:.5,seq:7,group:"turbines",cols:2,name:"TURBINE",keepDir:!0},de),Ut.push(Q)}let k=[];for(let L=0;L<4;L++){let W=[-62,-34,34,62][L]*De,ne=-44*De,Q=new je;Q.add(be(new $t(.16,32,16,0,Ke,0,Math.PI/2),ie)),Q.add(be(new mn(.16,.022,10,36).rotateX(Math.PI/2),i.chrome)),Q.position.copy(Ie(W,ne,.95)),Q.quaternion.setFromUnitVectors(Zn,an.localNormal(W,ne)),x(Q,{layer:"core",from:lt(an.localNormal(W,ne)),dist:.4,seq:8,group:"bulbs",cols:4,name:"GLOW BULB",keepDir:!0},de),k.push(Q)}$d(i,{count:150,seed:31,size:[1.9,3.2],place:L=>{let W=(L()*2-1)*118*De,ne=pt(-70,60,L())*De;return{pos:Ie(W,ne,.84),normal:an.localNormal(W,ne)}}}).forEach((L,W)=>x(L,{layer:"core",from:lt(L.position.clone().normalize()),dist:.3,seq:9+Math.floor(W/15),group:`mech-${L.userData.kind}`,cols:12,name:"MECH"},de)),$d(i,{count:140,seed:41,size:[1.6,2.6],place:L=>{let W=(L()*2-1)*105*De,ne=pt(-60,46,L())*De;return{pos:jt.point(W,ne,.97),normal:jt.normal(W,ne)}}}).forEach((L,W)=>x(L,{layer:"core",from:L.position.clone().sub(jt.c).normalize().toArray(),dist:.3,seq:9+Math.floor(W/15),group:`mech-${L.userData.kind}`,cols:12,name:"MECH",keepDir:!0},ee));let Lt=new je,Pe=0,Jt=-8*De;Lt.add(be(new Ot(.4,.4,.04,64),N,{cast:!1})),Lt.add(be(xs({teeth:52,r:.45,thick:.05,hole:.4}),i.graphite)),Lt.add(be(new mn(.415,.016,8,72).rotateX(Math.PI/2).translate(0,.025,0),i.chrome)),Lt.position.copy(jt.point(Pe,Jt,.97)),Lt.quaternion.setFromUnitVectors(Zn,jt.normal(Pe,Jt)),Lt.userData.rate=.7,x(Lt,{layer:"core",from:[0,1,0],dist:.5,seq:1,group:"crown",name:"CROWN DISC",keepDir:!0},ee);let rt=1.03,ut=(L,W,ne)=>{let Q=r(L<0?"mask_L":"mask_R",()=>xi((re,K)=>pc(pt(L,W,re),pt(-28,46,K)*De,rt),{u:[0,1,30],v:[0,1,22],thick:.085})),se=Kn(Q,V);return x(se,{layer:"shell",from:[Math.sign(L+W)*.4,0,1],dist:.5,group:"mask",cols:2,name:ne,count:1},ee),se},C=ut(-72*De,0,"FACE MASK L"),E=ut(0,72*De,"FACE MASK R"),J=[];for(let L of[1,-1]){let W=r(L>0?"headplate_R":"headplate_L",()=>xi((re,K)=>{let Ne=pt(44,-64,K)*De,Ae=.15*Math.sqrt(Math.max(.05,1-Math.pow(Math.abs(2*K-1),8)));return jt.point(L*40*De+re*Ae,Ne,1.06)},{u:[-1,1,8],v:[0,1,30],thick:.05})),ne=Kn(W,V);x(ne,{layer:"shell",from:[L*.4,1,0],dist:.45,group:"head-plates",cols:2,name:"HEAD PLATE"},ee),ne.userData.hinge=jt.point(L*40*De,44*De,1.06).sub(ne.position),ne.userData.axis=new A(1,0,0),ne.userData.sign=1,J.push(ne);let Q=r(L>0?"headside_R":"headside_L",()=>xi((re,K)=>jt.point(L*pt(58,96,re)*De,pt(4,-58,K)*De,1.05),{u:[0,1,10],v:[0,1,24],thick:.045})),se=Kn(Q,V);x(se,{layer:"shell",from:[L,.3,0],dist:.45,group:"head-plates",cols:2,name:"SIDE PLATE"},ee),J.push(se),se.userData.hinge=jt.point(L*96*De,-27*De,1.05).sub(se.position),se.userData.axis=new A(0,0,1),se.userData.sign=-L}let me=[];Di.bands.phi.forEach((L,W)=>{let ne=L*De,Q=(W===0?Di.bands.wTop:Di.bands.w0)*De,se=(Ne,Ae)=>{let Xe=pt(-76,64,Ae)*De,Fe=Q*Math.sqrt(Math.max(.3,1-Math.pow(Math.abs(2*Ae-1),12)));return Ie(ne+Ne*Fe,Xe,1)},re=Kn(r(`band_${W}`,()=>xi(se,{u:[-1,1,8],v:[0,1,44],thick:.1})),V);for(let Ne=0;Ne<3;Ne++){let Ae=.22+Ne*.28,Xe=se(0,Ae).add(an.localNormal(ne,pt(-76,64,Ae)*De).multiplyScalar(.06)).sub(re.position),Fe=be(new $t(.03,12,8),i.accent,{cast:!1});Fe.position.copy(Xe),re.add(Fe)}let K=an.localNormal(ne,0);x(re,{layer:"shell",from:lt(K),dist:.5,seq:W,group:"bands",cols:5,name:"ABDOMEN PLATE",count:4},de),re.userData.hinge=se(0,0).sub(re.position),re.userData.axis=new A().crossVectors(Rr,K).normalize(),re.userData.out=K.clone(),re.userData.k=W,me.push(re)});let Re=[],Le=[20,-20,60,-60,100,-100];Le.forEach((L,W)=>{let ne=L*De,Q=[];for(let re=0;re<=40;re++)Q.push(Ie(ne,pt(-66,56,re/40)*De,.8));let se=be(nc(Q,.03,80,8),v,{cast:!1});if(x(se,{layer:"core",from:lt(an.localNormal(ne,0)),dist:.3,seq:12,group:"glow-strips",cols:6,name:"GLOW STRIP",keepDir:!0},de),Re.push(se),!(Math.abs(L)>90))for(let re of[at*De]){let K=new je;K.add(be(new Ot(.29,.29,.03,48).rotateX(Math.PI/2),N,{cast:!1})),K.add(be(xs({teeth:44,r:.33,thick:.04,hole:.29}).rotateX(Math.PI/2),i.graphite)),K.add(be(new mn(.3,.016,8,56),i.chrome)),K.add(be(new Ot(.06,.06,.07,24).rotateX(Math.PI/2),i.gunmetal)),K.position.copy(Ie(ne,re,.95)),K.quaternion.setFromUnitVectors(Rr,an.localNormal(ne,re)),K.userData.rate=(W%2?-1:1)*1.3,K.userData.raxis=[0,0,1],x(K,{layer:"core",from:lt(an.localNormal(ne,re)),dist:.35,seq:12,group:"glow-discs",cols:6,name:"REACTOR PORT",keepDir:!0},de)}});let ae={...i,chrome:new Kt({color:"#d2d9dc",roughness:.3,metalness:1}),steel:new Kt({color:"#aab3b8",roughness:.36,metalness:1}),gunmetal:new Kt({color:"#2b3537",roughness:.4,metalness:.7}),graphite:new Kt({color:"#111717",roughness:.45,metalness:.5}),black:new Kt({color:"#050707",roughness:.5,metalness:.2})},ce=[-50,-24,at,30,52],Se=0;for(let L of Le)for(let W of ce){let ne=Math.abs(L)>90;if(W===at||ne&&(W===-50||W===52))continue;let Q=L*De,se=W*De,re=an.localNormal(Q,se),K=Ie(Q-15*De,se).distanceTo(Ie(Q+15*De,se))/2,Ne=Ie(Q,se-13*De).distanceTo(Ie(Q,se+13*De))/2,Ae=Nn(Math.min(K,Ne)*1.3,.2,.52),Xe=W0({M:ae,glow:v,glass:G,radius:Ae,seed:301+Se,depth:.28,density:1,detail:ne?.7:1}),Fe=Xe.group;Fe.position.copy(Ie(Q,se,.965)),Fe.quaternion.setFromUnitVectors(Zn,re),Fe.rotateY(Se*2.39),de.add(Fe);let ht=lt(re);Xe.parts.forEach(Ve=>{x(Ve,{layer:"core",from:ht,dist:.28,seq:1+Se%8,group:`win-${Ve.userData.kind||"stand"}`,cols:14,name:String(Ve.userData.kind||"standoff").toUpperCase(),spinAmt:.6,noFlat:!0,keepDir:!0},Fe)}),l.add(Fe,{layer:"core",from:ht,dist:.3,group:"window-units",cols:12,seq:Se%8,name:"MECH UNIT",count:Xe.parts.length});for(let Ve of Xe.spinners)Ve.obj&&_t.push({obj:Ve.obj,ax:new A(...Ve.axis),rate:Ve.rate,rest:Ve.obj.quaternion.clone()});for(let Ve of Xe.slides)Ve.obj&&We.push({obj:Ve.obj,ax:new A(...Ve.axis),travel:Ve.travel,rest:Ve.obj.position.clone(),ph:We.length*1.7});h.push(...Xe.clear),Fe.traverse(Ve=>{Ve.isMesh&&(Ve.receiveShadow=!1)}),Se++}let F=new Kt({color:"#000000",emissive:s.cyan,emissiveIntensity:1.1}),le=be(new $t(.42,32,20),F,{cast:!1});x(le,{layer:"core",from:lt(Zn),dist:.4,seq:0,group:"engine",name:"REACTOR CORE",keepDir:!0},de);let oe=new Wn({color:new Qe(.004,.035,.045),transparent:!0,opacity:.96,depthWrite:!1}),Ee=be(new $t(1,64,40).scale(an.R.x*.84,an.R.y*.84,an.R.z*.84),oe,{cast:!1,receive:!1});de.add(Ee),h.push(Ee);let ye=be(new $t(1,48,32).scale(jt.R.x*.8,jt.R.y*.8,jt.R.z*.8).translate(jt.c.x,jt.c.y,jt.c.z),oe,{cast:!1,receive:!1});ee.add(ye),ye.visible=!1,h.push(ye);let Te=new Vi(i.pal.glow,30,4.5,2);de.add(Te);let Je=new Vi(i.pal.glow,12,2.6,2);Je.position.copy(jt.point(0,-8*De,.6)),ee.add(Je);let bt=Kn(xi((L,W)=>Ie(L*Ke,pt(-90,-72,W)*De,1.01),{u:[0,1,40],v:[0,1,6],thick:.05}),V);x(bt,{layer:"shell",from:lt(new A(0,0,-1)),dist:.4,group:"caps",name:"TAIL CAP"},de);let _e=Kn(xi((L,W)=>Ie(L*Ke,pt(74,90,W)*De,1),{u:[0,1,40],v:[0,1,6],thick:.05}),i.graphite);x(_e,{layer:"shell",from:[0,-.5,1],dist:.3,group:"caps",name:"WAIST CAP"},de);let st=Di.eyes,xt=[];st.forEach((L,W)=>{let ne=L.a*De,Q=L.e*De,se=Q0(ne,Q),re=new je;re.position.copy(pc(ne,Q,rt)).addScaledVector(se,.03),re.quaternion.setFromUnitVectors(Rr,se),ee.add(re);let K=L.r,Ne=[[K*.95,-.25*K],[K*1.1,-.25*K],[K*1.1,.1*K],[K*1.07,.24*K],[K*1,.27*K],[K*.97,.18*K],[K*.96,-.1*K]].map(([it,et])=>new pe(it,et)),Ae=be(new vo(Ne,64).rotateX(Math.PI/2),i.chrome);x(Ae,{layer:"eyes",from:se.toArray(),dist:.4,seq:W,group:"bezels",cols:4,name:"EYE BEZEL"},re);let Xe=be(new $t(K*.99,32,16,0,Ke,Math.PI/2,Math.PI/2).rotateX(Math.PI/2).scale(1,1,.6),i.black);x(Xe,{layer:"eyes",from:se.toArray(),dist:.3,seq:W,group:"eye-cups",cols:4,name:"EYE CUP"},re);let Fe=new je,ht=be(new _o(K*.96,56),y,{cast:!1});ht.position.z=0;let Ve=be(new $t(K*.98,40,20,0,Ke,0,Math.PI/2).rotateX(Math.PI/2).scale(1,1,.5),U,{cast:!1}),nt=be(new mn(K*.7,K*.022,8,56),w,{cast:!1});nt.position.z=.06*K;let Ge=be(new $t(K*.12,16,10),w,{cast:!1});Ge.position.z=K*.42,Fe.add(ht,nt,Ve,Ge),Fe.position.z=.08*K,Fe.userData.layersZ=Fe.children.map(it=>it.position.z),x(Fe,{layer:"eyes",from:se.toArray(),dist:.45,seq:8+W,group:"eyeballs",cols:4,name:"EYEBALL",count:4},re),h.push(Ve);for(let it of[-1,1]){let et=be(E0(.016,.011,.026),i.chrome);et.position.set(it*K*.73,K*.73,.25*K),et.quaternion.setFromUnitVectors(Zn,Rr),x(et,{layer:"eyes",from:se.toArray(),dist:.2,spin:3,seq:16+W,group:"eye-screws",cols:16,name:"EYE SCREW"},re)}xt.push({anchor:re,ball:Fe,base:re.position.clone(),n:se,k:W,R:K})});let Be=-30*De,Nt=new je;Nt.position.copy(pc(0,Be,.93)),Nt.quaternion.setFromUnitVectors(Rr,Q0(0,Be)),ee.add(Nt);let cn=be(new $t(1,48,28).scale(.66,.36,.34),i.black);x(cn,{layer:"frame",from:[0,-.6,1],dist:.4,group:"jaw",name:"JAW"},Nt);for(let L=0;L<5;L++){let W=.17-L*.08,ne=.92*Math.sqrt(Math.max(.1,1-(W/.36)**2)),Q=be(new go(.026,ne,4,14).rotateZ(Math.PI/2),L%2?i.graphite:i.gunmetal);if(Q.position.set(0,W,.3*Math.sqrt(Math.max(.05,1-(W/.36)**2))+.012),x(Q,{layer:"frame",from:[0,-.4,1],dist:.35,seq:L,group:"jaw-ribs",cols:5,name:"JAW RIB"},Nt),L<4){let se=W-.04,re=.8*Math.sqrt(Math.max(.1,1-(se/.36)**2)),K=be(new mi(re,.016,.012),v,{cast:!1});K.position.set(0,se,.3*Math.sqrt(Math.max(.05,1-(se/.36)**2))-.006),x(K,{layer:"core",from:[0,-.4,1],dist:.3,seq:13,group:"jaw-lights",cols:4,name:"JAW LIGHT",keepDir:!0},Nt)}}let Fi=[];for(let L of[1,-1]){let W=new je;W.add(be(Rh([[0,0,0],[0,-.15,.05],[0,-.3,.02]],.06,.006,20,12),i.black)),W.add(be(new $t(.016,10,8).translate(0,-.3,.02),v,{cast:!1})),W.add(be(gf(.07,-.02,.04,2),i.gunmetal)),W.position.set(L*.15,-.12,.26),x(W,{layer:"palps",from:[L*.2,-1,.6],dist:.3,group:"fangs",cols:2,name:"FANG",count:3},Nt),Fi.push(W)}let Bt=Di.palp,$s=L=>Bt.r0+Bt.r*Math.sqrt(Math.sin(Math.PI*(.15+.85*L)))*(1-.6*L),jh=L=>.075*(1-.45*L),Lr=[];for(let L of[1,-1]){let W=new je;W.position.copy(pc(L*Bt.a*De,Bt.e*De,Bt.k)),W.quaternion.setFromUnitVectors(new A(0,-1,0),new A(L*Bt.out,-Bt.down,Bt.fwd).normalize()),W.scale.setScalar(Bt.scale),ee.add(W);let ne=new je;ne.add(be(new $t(.085,24,16),i.gunmetal)),ne.add(be(new mn(.075,.016,10,32).rotateX(Math.PI/2).translate(0,-.04,0),i.chrome)),x(ne,{layer:"palps",from:[L*.3,-.4,1],dist:.3,group:"palp-joints",cols:2,name:"PALP JOINT",count:2},W);let Q=new je;Q.add(be(gf(.075,-Bt.len+.06,-.06,11),i.black)),Q.add(be(new Ot(.018,.018,Bt.len*.8,10).translate(0,-Bt.len*.45,-.05),v,{cast:!1})),x(Q,{layer:"palps",from:[L*.3,-.6,1],dist:.35,group:"palp-cores",cols:2,name:"PALP CORE",count:10},W);let se=Kn(r("palp_hood",()=>xi((nt,Ge)=>{let it=-.04-Bt.len*Ge,et=$s(Ge),$e=Math.PI/2+nt*Bt.wrap;return new A(et*Math.cos($e),it,et*Math.sin($e)+.04*Ge)},{u:[-1,1,22],v:[0,1,26],thick:Bt.thick})),V);for(let[nt,Ge]of[[.22,-.5],[.22,.5],[.5,0],[.75,-.35],[.75,.35]]){let it=be(new $t(.012,10,8),i.accent,{cast:!1}),et=Math.PI/2+Ge*Bt.wrap,$e=$s(nt)+Bt.thick*.6;it.position.set($e*Math.cos(et),-.04-Bt.len*nt,$e*Math.sin(et)+.04*nt).sub(se.position),se.add(it)}x(se,{layer:"palps",from:[L*.3,-.2,1],dist:.4,group:"palp-hoods",cols:2,name:"PALP HOOD",count:6},W);let re=[],K=bn(60+L);for(let nt=0;nt<Bt.hairs;nt++){let Ge=.08+.86*K(),it=K()*Ke,et=Math.cos(it-Math.PI/2)>Math.cos(Bt.wrap*.8);if(et)continue;let $e=jh(Ge)+.02,gt=new A($e*Math.cos(it),-.04-Bt.len*Ge,$e*Math.sin(it)+(et?.04*Ge:0)),Vt=new A(Math.cos(it),-.6-.35*K(),Math.sin(it)).normalize(),xe=(Bt.hairLen[0]+(Bt.hairLen[1]-Bt.hairLen[0])*K())*(et?.75:1.15)*(.7+.45*Math.sin(Math.PI*Math.min(1,Ge*1.1)));re.push({p:gt,dir:Vt,len:xe,ph:3*Ge+K()})}let Ne=new je;Ne.add(ig(z,re,new A(0,-1,0),Bt.hairR)),x(Ne,{layer:"palps",from:[L*.3,-.6,1],dist:.4,group:"palp-tufts",cols:2,name:"BRISTLE TUFT",count:Bt.hairs},W),h.push(Ne.children[0]);let Ae=be(Rh([[0,0,0],[0,-.12,.035],[0,-.25,.1]],.055,.004,24,14),Y);Ae.position.set(0,-.04-Bt.len+.02,$s(1)+.02),x(Ae,{layer:"claws",from:[L*.2,-1,.5],dist:.3,group:"palp-claws",cols:2,name:"PALP CLAW"},W);let Xe=[],Fe=new A,ht=new He;W.updateWorldMatrix(!0,!0);let Ve=W.matrixWorld.clone().invert();W.traverse(nt=>{if(!nt.isMesh)return;let Ge=Ve.clone().multiply(nt.matrixWorld),it=nt.geometry.attributes.position;for(let et=0;et<(nt.isInstancedMesh?nt.count:1);et++){let $e=Ge.clone();nt.isInstancedMesh&&(nt.getMatrixAt(et,ht),$e.multiply(ht));for(let gt=0;gt<it.count;gt++)Fe.fromBufferAttribute(it,gt).applyMatrix4($e),Fe.y<-.28&&Xe.push(Fe.x,Fe.y,Fe.z)}}),Lr.push({anchor:W,base:W.quaternion.clone(),s:L,support:Float32Array.from(Xe)})}let js=new je;js.add(be(new $t(1,56,24).scale(1.52,.36,1.62).translate(0,-.5,.78),i.black));for(let[L,W]of[[1,-.27],[.72,-.24]])js.add(be(new mn(L,.022,8,64).rotateX(Math.PI/2).scale(1.45,1,1.5).translate(0,W,.78),i.chrome));js.add(be(new mn(.86,.012,8,64).rotateX(Math.PI/2).scale(1.45,1,1.5).translate(0,-.25,.78),v,{cast:!1})),x(js,{layer:"frame",from:[0,-1,.2],dist:.45,group:"sternum",name:"STERNUM",count:4},ee);let $n=[],Nr=[],Qh=Xt.thick,vc={M:i,glow:v,glass:G},Qs=[],$i=(L,W,ne,Q=1)=>{let se=n&&n.get(L);return se?((ne!==1||Q!==1)&&se.scale(Q,ne,Q),se):W()};for(let L=0;L<4;L++)for(let W of[1,-1]){let ne=p1[L],Q=W>0?"L":"R",se=m1[L],re=Xt.thick*se,K=new A(W*hf[L][0],hf[L][1],hf[L][2]),Ne=ne.foot[Q],Ae=new A(Ne[0],a,Ne[1]),Xe=Ae.clone().sub(K).setY(0).normalize(),Fe=H(K,Ae,ne.bend[Q]),ht=Xt.lf*Fe,Ve=Xt.lt*Fe,nt=Xt.ls*(.6+.4*Fe),Ge=new je;Ge.position.copy(K),Ge.rotation.y=Math.atan2(-Xe.z,Xe.x),ee.add(Ge);let it=new je;Ge.add(it);let et=new je;et.position.y=Xt.lc,it.add(et);let $e=new je;$e.position.y=ht,et.add($e);let gt=new je;gt.position.y=Ve,$e.add(gt);let Vt={i:L,s:W,hip:K,out:Xe,legRoot:Ge,coxa:it,femur:et,tibia:$e,tarsus:gt,rest:Ae.clone(),pieces:[],len:{lc:Xt.lc,lf:ht,lt:Ve,ls:nt}};$n.push(Vt),te(Vt,Ae),Ge.updateWorldMatrix(!0,!0);let xe=new A(Xe.x,.25,Xe.z).normalize(),Et=0,Ht=(li,ko,Fr)=>{let Go=Zn.clone().applyQuaternion(ko.getWorldQuaternion(new Ft)),Vo=xe.clone().addScaledVector(Go,.55).normalize();return li.userData.order=Et,x(li,{...Fr,from:Vo.toArray(),xdist:(Fr.xdist??.9)+.16*Et,seq:Et,group:Fr.group,cols:Fr.cols??8},ko),Vt.pieces.push(li),Et++,li},yn=100+L*10+(W>0?0:5),ln=$0(vc,{lens:{lc:Xt.lc,lf:ht,lt:Ve,ls:nt},r:re,seed:yn,detail:W<0&&L>1?.65:1}),ii={coxa:et,femur:et,tibia:$e,tarsus:gt},En={"HIP JOINT":"hip-joints","FEMUR MECHANISM":"femur-mech","KNEE JOINT":"knee-joints","TIBIA MECHANISM":"tibia-mech","GLASS RAM":"glass-tubes",ANKLE:"ankles",NECK:"ankles"};ln.pieces[0].obj.scale.z=.62,ln.pieces[2].obj.scale.z=.72;for(let li of ln.pieces)Ht(li.obj,ii[li.bone],{layer:"legs",name:li.name,group:En[li.name],count:Math.max(1,Math.round(li.obj.userData.meshes/2))});Qs.push(ln),h.push(...ln.clear);let Rn=Kn($i("coxa_shell",()=>fc(.04,Xt.lc+.04,.177*re,.167*re,140*De,.034),1,se),V);bs(Rn,.04,Xt.lc+.04,.177*re,.167*re,[.5],0,.6),Ht(Rn,it,{layer:"legs",name:"COXA PLATE",group:"coxa-plates",count:3});for(let[li,ko,Fr,Go,Vo]of[["femur_shell_a",.04,.47,.2,.183],["femur_shell_b",.53,.93,.181,.165]]){let au=ko*ht,cu=Fr*ht,Ec=Kn($i(li,()=>fc(au,cu,.92*Go*re,.92*Vo*re,118*De,.042,20,16,.1),Fe,se),V);bs(Ec,au,cu,.92*Go*re,.92*Vo*re,[.3,.75],.1,.55),Ec.add(Dr(Ec,au+.03,cu-.03,.92*Go*re,.92*Vo*re,118*De,60,.14,.26,yn+(ko>.5?7:0),.1)),Ht(Ec,et,{layer:"legs",name:"FEMUR SHELL",group:"femur-shells",count:64})}let vn=.08*Ve,Mn=.29*Ve,ir=Kn($i("tibia_top",()=>fc(vn,Mn,.17*re,.161*re,128*De,.038),Fe,se),V);bs(ir,vn,Mn,.17*re,.161*re,[.5],0,.6),ir.add(Dr(ir,vn+.02,Mn-.02,.17*re,.161*re,128*De,30,.12,.22,yn+1)),Ht(ir,$e,{layer:"legs",name:"TIBIA PLATE",group:"tibia-plates",count:32});let _g=.31*Ve,xg=.68*Ve,tu=new je;tu.add(ji(_g+.06,xg-.06,.125*re,.125*re,250*De,56,.12,.2,yn+2)),h.push(tu.children[0]),Ht(tu,$e,{layer:"legs",name:"BRISTLE STRIP",group:"bristle-strips",count:70});let nu=.71*Ve,iu=Ve,Sc=Kn($i("tibia_cuff",()=>fc(nu,iu,.163*re,.144*re,128*De,.038,24,16,.06),Fe,se),V);bs(Sc,nu,iu,.163*re,.144*re,[.3,.7],.06,.6),Sc.add(Dr(Sc,nu+.02,iu-.03,.163*re,.144*re,128*De,40,.14,.24,yn+3,.06)),Ht(Sc,$e,{layer:"legs",name:"TIBIA CUFF",group:"tibia-cuffs",count:44});let su=.1*nt,ru=.38*nt,bc=Kn($i("tarsus_cuff",()=>fc(su,ru,.133*re,.116*re,170*De,.032),nt/Xt.ls,se),V);bs(bc,su,ru,.133*re,.116*re,[.5]),bc.add(Dr(bc,su+.02,ru-.02,.133*re,.116*re,170*De,28,.1,.18,yn+4)),Ht(bc,gt,{layer:"legs",name:"TARSUS CUFF",group:"tarsus-cuffs",count:30});let ep=.5*nt,ou=nt-ep,Ur=be($i("claw",()=>Rh([[0,0,0],[.01,ou*.45,0],[.045,ou,0]],.1*re,.004,32,18),nt/Xt.ls,se),Y);Ur.position.y=ep;let Ho=new da(new ho({map:O,color:new Qe(2.4,3.2,3.4),blending:ka,depthWrite:!1,transparent:!0}));Ho.position.set(.04,ou-.05,0),Ho.scale.setScalar(.08),Ur.add(Ho),h.push(Ho),Nr.push({sp:Ho,ph:u()*Ke,w:.17+.09*u()}),Ht(Ur,gt,{layer:"claws",name:"CLAW",group:"claws",cols:8,xdist:1.2}),Ur.updateMatrix(),Vt.blade=Ur,Vt.bladeHome=Ur.matrix.clone()}function bs(L,W,ne,Q,se,re,K=0,Ne=.7){for(let Ae of re)for(let Xe of[-Ne,Ne]){let Fe=Math.PI+Xe*1.6,ht=pt(Q,se,Ae)*(1+K*Math.sin(Math.PI*Ae))+.034,Ve=be(new $t(.018,10,8),i.accent,{cast:!1});Ve.position.set(ht*Math.cos(Fe),pt(W,ne,Ae),ht*Math.sin(Fe)).sub(L.position),L.add(Ve)}}function ji(L,W,ne,Q,se,re,K,Ne,Ae,Xe=0){let Fe=bn(Ae),ht=[],Ve=Math.round(re*.69);for(let nt=0;nt<Ve;nt++){let Ge=(nt+Fe())/Ve,it=Fe()<.7,et=it?(Fe()<.5?-1:1)*(.8+.18*Fe()):(Fe()*2-1)*.9,$e=Math.PI+et*se/2,gt=pt(ne,Q,Ge)*(1+Xe*Math.sin(Math.PI*Ge))+.03,Vt=new A(gt*Math.cos($e),pt(L,W,Ge),gt*Math.sin($e)),xe=new A(Math.cos($e),0,Math.sin($e)),Et=(38+18*Fe())*De,Ht=xe.multiplyScalar(Math.cos(Et)).addScaledVector(Zn,Math.sin(Et)).normalize();ht.push({p:Vt,dir:Ht,len:pt(K,Ne,Fe())*(it?1:.6),ph:9*Vt.y+Fe()*.8})}return ig(q,ht,Zn,.015)}function Dr(L,W,ne,Q,se,re,K,Ne,Ae,Xe,Fe=0){let ht=ji(W,ne,Q,se,re,K,Ne,Ae,Xe,Fe);return ht.position.copy(L.position).negate(),h.push(ht),ht}function eu(L,W,ne,Q,se,re,K,Ne,Ae,Xe=0){let Fe=ji(W,ne,Q,se,250*De,re,K,Ne,Ae,Xe);return Fe.position.copy(L.position).negate(),h.push(Fe),Fe}let er=new je;er.position.copy(an.point(0,-52*De,.96)).add(new A(0,-.05,0)),er.rotation.y=g1;let Es=new je;er.add(Es),Ue.add(er);let tr=new je;tr.add(be(new Ot(.29,.32,.28,40).rotateX(Math.PI/2),i.gunmetal)),tr.add(be(new mn(.31,.045,12,48),i.graphite)),tr.add(be(new Ot(.14,.14,.3,24).rotateX(Math.PI/2),v,{cast:!1})),tr.add(be(xs({teeth:32,r:.39,thick:.05,hole:.31}).rotateX(Math.PI/2).translate(0,0,-.08),i.graphite)),x(tr,{layer:"fan",from:[0,1,-.4],dist:.4,group:"fan-hub",name:"FAN HUB",spinAmt:.4,count:4},Es);let nr=new je;nr.add(be(new _o(1.15*Zi,64,-.45,Math.PI+.9).translate(0,0,-.16),i.graphite,{cast:!1})),nr.add(be(new Ia(1.1*Zi,1.17*Zi,64,1,-.45,Math.PI+.9).translate(0,0,-.15),i.black,{cast:!1}));for(let L=0;L<9;L++){let W=L/8*Math.PI;nr.add(be(new $t(.07,14,10).translate(.78*Zi*Math.cos(W),.78*Zi*Math.sin(W),-.12),ie,{cast:!1}))}x(nr,{layer:"fan",from:[0,1,-.5],dist:.35,group:"fan-hub",name:"FAN BASE",count:10},Es);let Mc=nr,T=[];for(let L=0;L<dc;L++){let W=pt(-Vh,Vh,L/(dc-1)),ne=Zi*(1.98+.42*Math.pow(Math.max(0,Math.cos(W*.92)),1.2))*(L%2?.8:1.06),Q=new je;Q.rotation.z=-W,Es.add(Q),Q.updateWorldMatrix(!0,!1);let re=new A(Math.sin(W),Math.cos(W),0).applyAxisAngle(new A(1,0,0),-df).clone().add(new A(0,0,.35)).normalize().toArray(),K=L%2?-.03:0,Ne=new je;if(Ne.add(be(new $t(.09,22,16),i.chrome)),Ne.add(be(new Ot(.05,.05,.12,16).translate(0,-.08,0),i.gunmetal)),L%2===0){let et=be(mf(.21,.13,-40*De,220*De,.12,0),D);et.position.set(0,.2,.04),Ne.add(et)}let Ae=be(new $t(.03,12,8),i.accent,{cast:!1});Ae.position.set(0,.36,.11),Ne.add(Ae),Ne.position.y=.42,x(Ne,{layer:"fan",from:re,dist:.3,seq:0,group:"fan-joints",cols:13,name:"SPOKE JOINT",count:3},Q);let Xe=new je,Fe=.075+K,ht=ne*.96*.8-.1;Xe.add(be(new Ot(.034,.042,ht,14).translate(0,.32+ht/2,Fe),i.graphite)),Xe.add(be(new Ot(.052,.058,.26*ne,18).translate(0,.42+.13*ne,Fe),i.gunmetal));for(let et of[.36,.55,.74])Xe.add(be(new Ot(.055,.055,.035,18).translate(0,.32+et*ht,Fe),i.chrome)),Xe.add(be(gf(.05,.32+et*ht+.03,.32+et*ht+.09,2).translate(0,0,Fe),i.black));x(Xe,{layer:"fan",from:re,dist:.4,seq:1,group:"fan-spokes",cols:13,name:"SPOKE",count:3},Q);let Ve=be(pf(ne*.96,.9*Zi,-.07),B,{cast:!1});Ve.position.set(0,.34,-.06+K),Ve.renderOrder=1,x(Ve,{layer:"fan",from:re,dist:.5,seq:2,group:"fan-feathers",cols:13,name:"FEATHER",spinAmt:.25},Q),h.push(Ve);let nt=be(pf(ne*.58,.68*Zi,-.06),Z,{cast:!1});nt.position.set(0,.32,.03+K),nt.renderOrder=2,x(nt,{layer:"fan",from:re,dist:.45,seq:3,group:"fan-middle",cols:13,name:"MID FEATHER",spinAmt:.25},Q),h.push(nt);let Ge=new je;if(Ge.add(be(mf(.26,.16,-4*De,184*De,.07,.05),D)),Ge.add(be(new $t(.045,14,10).translate(0,-.03,.02),v,{cast:!1})),Ge.position.set(0,.32+ne*.58-.24,.1+K),x(Ge,{layer:"fan",from:re,dist:.45,seq:5,group:"fan-crescents",cols:13,name:"CRESCENT",count:2},Q),L<dc-1&&L>0&&L<dc-2){let et=pt(-Vh,Vh,(L+.5)/(dc-1)),$e=new je;$e.rotation.z=-(et-W);let gt=be(new $t(.25,32,16,0,Ke,0,Math.PI/2).rotateX(Math.PI/2).scale(1,1.2,.45),R,{cast:!1});gt.position.set(0,.3+.27*ne,0),$e.add(gt);let Vt=be(new mn(.25,.016,8,48).scale(1,1.2,1),v,{cast:!1});Vt.position.copy(gt.position),$e.add(Vt),x($e,{layer:"fan",from:re,dist:.4,seq:4,group:"fan-domes",cols:10,name:"GLASS DOME",count:2,spinAmt:.25},Q)}let it=null;if(L%2===0){it=new je,it.add(be(new Ot(P,P,.04,64).rotateX(Math.PI/2),S,{cast:!1})),it.add(be(new mn(P*1.01,.03,10,64),i.chrome));let et=be(mf(P*1.26,P*1.05,0*De,180*De,.08,.05),D);et.position.z=.012,it.add(et),it.position.set(0,.34+ne*.96*.76,.06+K),x(it,{layer:"fan",from:re,dist:.55,seq:7,group:"eye-spots",cols:7,name:"EYE SPOT",count:3},Q)}T.push({spoke:Q,g0:W,L:ne,spot:it,spotR:P})}for(let L of[1,-1])_1.forEach((W,ne)=>{let Q=L*W*De,se=Zi*(1.25-.14*ne),re=new je;re.rotation.z=-Q,Es.add(re);let Ne=new A(Math.sin(Q),Math.cos(Q),0).applyAxisAngle(new A(1,0,0),-df).clone().add(new A(0,0,.35)).normalize().toArray(),Ae=be(pf(se,.82*Zi,-.05),I,{cast:!1});Ae.position.set(0,.3,-.1-.02*ne),Ae.renderOrder=0,x(Ae,{layer:"fan",from:Ne,dist:.45,seq:2,group:"fan-lobes",cols:6,name:"FROSTED LOBE",spinAmt:.25},re),h.push(Ae);let Xe=be(new Ot(.03,.04,se*.8,12).translate(0,.3+se*.4,-.02),D);x(Xe,{layer:"fan",from:Ne,dist:.4,seq:1,group:"fan-spokes",cols:13,name:"LOBE RIB"},re),T.push({spoke:re,g0:Q,L:se,spot:null,spotR:P})});function H(L,W,ne){let Q=Math.hypot(W.x-L.x,W.z-L.z),se=W.y-L.y,re=Ae=>{let Xe=Xt.ls*(.6+.4*Ae),Fe=Q-Xe*Math.cos(Xt.tht)-Xt.lc*Math.cos(Xt.thc),ht=se-Xe*Math.sin(Xt.tht)-Xt.lc*Math.sin(Xt.thc);return Math.hypot(Fe,ht)-ne*(Xt.lf+Xt.lt)*Ae},K=.5,Ne=3.5;for(let Ae=0;Ae<40;Ae++){let Xe=(K+Ne)/2;re(Xe)>0?K=Xe:Ne=Xe}return(K+Ne)/2}function te(L,W){let ne=L.len,Q=W.x-L.hip.x,se=W.z-L.hip.z;L.legRoot.rotation.y=Math.atan2(-se,Q);let re=Math.hypot(Q,se),K=W.y-L.hip.y,Ne=ne.lc*Math.cos(Xt.thc),Ae=ne.lc*Math.sin(Xt.thc),Xe=re-ne.ls*Math.cos(Xt.tht),Fe=K-ne.ls*Math.sin(Xt.tht),ht=Xe-Ne,Ve=Fe-Ae,nt=Math.hypot(ht,Ve),Ge=ne.lf+ne.lt-.001;nt>Ge&&(ht*=Ge/nt,Ve*=Ge/nt,nt=Ge);let it=Math.atan2(Ve,ht),et=Nn((ne.lf*ne.lf+nt*nt-ne.lt*ne.lt)/(2*ne.lf*nt),-1,1),$e=it+Math.acos(et),gt=Ne+ne.lf*Math.cos($e),Vt=Ae+ne.lf*Math.sin($e),xe=Math.atan2(Ae+Ve-Vt,Ne+ht-gt);L.coxa.rotation.z=Xt.thc-Math.PI/2,L.femur.rotation.z=$e-Xt.thc,L.tibia.rotation.z=xe-$e,L.tarsus.rotation.z=Xt.tht-xe}let $=st.map((L,W)=>{let ne=bn(500+W),Q=[],se=-2;for(;se<70;)Q.push({t:se,yaw:(ne()*2-1)*.5,pitch:(ne()*2-1)*.32}),se+=.45+ne()*1.2;return Q}),j=(L,W)=>{let ne=$[L],Q=(W%60+60)%60,se=0;for(;se<ne.length-1&&ne[se+1].t<=Q;)se++;let re=ne[Math.max(0,se-1)],K=ne[se],Ne=Gs(Nn((Q-K.t)/.12));return{yaw:pt(re.yaw,K.yaw,Ne),pitch:pt(re.pitch,K.pitch,Ne)}};c.freeze();let ve=new Ft,qe=new A,we=new fi,ze=new He,Ye=new He,mt=({t:L=0,turn:W=0,life:ne=0,power:Q=1,glow:se=.5,eyes:re=.8,eye:K=0,shell:Ne=0,leg:Ae=0,legIndex:Xe=1,apart:Fe=0,spinT:ht=0,dance:Ve=0,fan:nt=1,sink:Ge=0,rootInv:it=null}={})=>{v.emissiveIntensity=Q*(2+1*Math.max(se,.7*Ne)),b.emissiveIntensity=Q*(1.6+.8*se),w.emissiveIntensity=.2*Q+4*re,y.emissiveIntensity=.1+1.1*re,S.emissiveIntensity=Q*(1.2+1.3*se+.8*Ve),N.emissiveIntensity=Q*(.6+1*se+.6*Ne),ie.emissiveIntensity=Q*(.4+1.1*se),G.emissiveIntensity=.12+Q*(.4+.25*se),B.emissiveIntensity=.15+Q*(.6+.2*Ve),Z.emissiveIntensity=.15+Q*(.65+.2*Ve),X.emissiveIntensity=.08+Q*(.35+.25*Ve),q.emissiveIntensity=.04+.1*Q,z.emissiveIntensity=.12+.3*Q,Wh.uTime.value=L,Wh.uAmp.value=.012+.03*ne+.05*Ve+.03*Ae;let et=0;Nr.forEach((xe,Et)=>{let Ht=Math.pow(Math.max(0,Math.sin(Ke*xe.w*L+xe.ph)),70)*Q,yn=Math.pow(Math.max(0,Math.sin(Ke*(xe.w*.5)*L+xe.ph*1.7)),12)*.25*Q,ln=Math.max(Ht,yn);xe.sp.scale.setScalar(.04+.42*ln),xe.sp.material.rotation=.6*L+xe.ph,xe.sp.material.opacity=Math.min(1,.15+1.2*ln)*(1-Fe*.5),et=Math.max(et,Ht)}),Y.emissiveIntensity=.15+.35*Q+.6*et,it&&ze.copy(it),ee.updateWorldMatrix(!0,!1),Ye.copy(ee.matrixWorld).invert();for(let xe of $n){let Et=xe.rest.clone().applyAxisAngle(Zn,W*De).add(new A(0,e,0)),Ht=.35*Ge;if(Et.addScaledVector(xe.out,Ht),xe.i===2){let Mn=Ve*(1.15+.25*Math.sin(Ke*1.4*L+(xe.s>0?0:Math.PI)));Et.y+=Mn,Et.addScaledVector(xe.out,-.35*Ve)}if(xe.i===0){let Mn=(L*.55+(xe.s>0?0:.5))%1,ir=ne*(Mn<.16?Math.sin(Math.PI*Mn/.16):0);Et.y+=.22*ir,Et.addScaledVector(xe.out,.08*ir)}xe.i===Xe&&xe.s>0&&(Et.y+=.9*Ae,Et.addScaledVector(xe.out,.25*Ae));let yn=Et.y,ln=Et.applyMatrix4(Ye);te(xe,ln),xe.tarsus.updateWorldMatrix(!0,!1);let ii=new He().multiplyMatrices(xe.tarsus.matrixWorld,xe.bladeHome).elements,En=xe.blade.geometry.attributes.position,Rn=1/0;for(let Mn=0;Mn<En.count;Mn++)Rn=Math.min(Rn,ii[1]*En.getX(Mn)+ii[5]*En.getY(Mn)+ii[9]*En.getZ(Mn)+ii[13]);let vn=yn-Rn;if(Math.abs(vn)<.06){let Mn=Ye.elements;ln.x+=Mn[4]*vn,ln.y+=Mn[5]*vn,ln.z+=Mn[6]*vn,te(xe,ln)}}for(let xe of $n){let Et=xe.i===Xe&&xe.s>0?Ae:0;if(!(Et<=0))for(let Ht of xe.pieces)Ht.position.y+=.07*Ht.userData.order*Et}let $e=Ve*Math.sin(Ke*.7*L);Es.rotation.set(-df-.25*(1-nt)+.12*Ve*Math.sin(Ke*1.4*L),.32*$e,0),Mc.scale.set(.12+.88*nt,.12+.88*nt,1),T.forEach((xe,Et)=>{let Ht=ne*.025*Math.sin(Ke*.6*L+Et*.5)+Ve*.05*Math.sin(Ke*2.1*L+Et*.7);xe.spoke.rotation.z=-(xe.g0*(.08+.92*nt)+Ht)}),xt.forEach((xe,Et)=>{let Ht=j(Et,L+Et*3.7),yn=Math.max(ne,.3)*(1+.6*K);we.set(-Ht.pitch*yn,Ht.yaw*yn,0),xe.ball.quaternion.multiply(ve.setFromEuler(we)),xe.anchor.position.copy(xe.base).addScaledVector(xe.n,.32*K*(Et<2?1:.75));let ln=[0,.05,.2,.3];xe.ball.children.forEach((En,Rn)=>{En.position.z=xe.ball.userData.layersZ[Rn]+(ln[Rn]??0)*K*(xe.R/.165)});let ii=1+.07*Math.sin(Ke*.9*L+Et)*ne;xe.ball.children[0].scale.setScalar(ii)}),C.position.x-=.28*K,E.position.x+=.28*K;let gt=new A;me.forEach(xe=>{let Et=xe.userData.k,Ht=ys(Ne,.03*Et,.7+.03*Et);Ht<1e-4||(ve.setFromAxisAngle(xe.userData.axis,1.05*Ht),gt.copy(xe.userData.hinge),xe.position.add(gt).sub(gt.clone().applyQuaternion(ve)),xe.quaternion.premultiply(ve),xe.position.addScaledVector(xe.userData.out,.1*Ht))}),Te.intensity=Q*(8+5*se+22*Ne)*(1-.5*Fe),Je.intensity=Q*(2+2*se);let Vt=Q*(1-ys(Ne,.05,.5))*(1-ys(Fe,0,.25));oe.opacity=.92*Vt,Ee.visible=Vt>.01,oe.color.setRGB(.004,.035*(.85+.3*se),.045*(.85+.3*se)),le.scale.setScalar(1+.06*Math.sin(Ke*1.1*L)*Q),F.emissiveIntensity=Q*(.8+.4*se+.9*Ne),J.forEach(xe=>{let Et=ys(Ne,.1,.8);Et<1e-4||(ve.setFromAxisAngle(xe.userData.axis,xe.userData.sign*.9*Et),gt.copy(xe.userData.hinge),xe.position.add(gt).sub(gt.clone().applyQuaternion(ve)),xe.quaternion.premultiply(ve))}),Lt.position.y+=.18*ys(Ne,.2,.9),Ze.forEach(xe=>xe.position.addScaledVector(xe.userData.out,.035*Math.sin(ht*9+xe.userData.ph)*Q));for(let xe of _t)xe.obj.quaternion.copy(xe.rest).multiply(ve.setFromAxisAngle(xe.ax,xe.rate*ht));for(let xe of Qs)j0(xe,ht,(.5-.5*Math.cos(ht*4))*Q);for(let xe of We)xe.obj.position.copy(xe.rest).addScaledVector(xe.ax,xe.travel*(.5+.5*Math.sin(ht*6+xe.ph))*Q);return Lr.forEach((xe,Et)=>{we.set(ne*.1*Math.sin(Ke*.8*L+Et*1.9)+.12*Ve*Math.sin(Ke*1.4*L+Et),0,ne*.04*Math.sin(Ke*.5*L+Et)),xe.anchor.quaternion.copy(xe.base).multiply(ve.setFromEuler(we));let Ht=xe.anchor.quaternion.clone(),yn=xe.support,ln=ii=>{xe.anchor.quaternion.setFromAxisAngle(f1,-ii).multiply(Ht),xe.anchor.updateWorldMatrix(!0,!1);let En=xe.anchor.matrixWorld.elements,Rn=1/0;for(let vn=0;vn<yn.length;vn+=3)Rn=Math.min(Rn,yn[vn]*En[1]+yn[vn+1]*En[5]+yn[vn+2]*En[9]+En[13]);return Rn-t-.018-.05*ne*(1-Math.sin(Ke*.8*L+Et*1.9))};if(ln(0)<0){let ii=0,En=.84;for(let Rn=0;Rn<11;Rn++){let vn=(ii+En)/2;ln(vn)<0?ii=vn:En=vn}ln(En)}}),{}};mt();let Pt={eye:xt[0].ball,engine:ot,crown:Lt,turbine:Ut[0],spot:T[6].spot,claw:$n[0].pieces[$n[0].pieces.length-1],gears:At[0]};return{root:o,head:ee,ex:c,fp:l,clear:h,pose:mt,eyes:xt,legs:$n,palps:Lr,spokes:T,anchors:Pt,materials:{coreGlow:v,eyeGlow:w,irisMat:y,spotMat:S}}}function og(i){let e=new Map,t=new Map,n=i.clone();return ag(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,o=e.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function ag(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)ag(i.children[n],e.children[n],t)}var Xh=class extends Gi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Ef(t)}),this.register(function(t){return new Tf(t)}),this.register(function(t){return new wf(t)}),this.register(function(t){return new Uf(t)}),this.register(function(t){return new Ff(t)}),this.register(function(t){return new Of(t)}),this.register(function(t){return new Rf(t)}),this.register(function(t){return new Cf(t)}),this.register(function(t){return new If(t)}),this.register(function(t){return new Pf(t)}),this.register(function(t){return new bf(t)}),this.register(function(t){return new Lf(t)}),this.register(function(t){return new Af(t)}),this.register(function(t){return new Df(t)}),this.register(function(t){return new Nf(t)}),this.register(function(t){return new Mf(t)}),this.register(function(t){return new qh(t,It.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new qh(t,It.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Bf(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=ms.extractUrlBase(e);o=ms.resolveURL(l,this.path)}else o=ms.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Mo(this.manager);c.setPriority(this.priority),c.setCache(this.cache),c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===dg){try{o[It.KHR_BINARY_GLTF]=new zf(e)}catch(u){s&&s(u);return}r=JSON.parse(o[It.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new qf(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case It.KHR_MATERIALS_UNLIT:o[u]=new Sf;break;case It.KHR_DRACO_MESH_COMPRESSION:o[u]=new Hf(r,this.dracoLoader);break;case It.KHR_TEXTURE_TRANSFORM:o[u]=new kf;break;case It.KHR_MESH_QUANTIZATION:o[u]=new Gf;break;default:d.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function v1(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function nn(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var It={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Mf=class{constructor(e){this.parser=e,this.name=It.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new Qe(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],Vn);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new yr(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Vi(h),l.distance=u;break;case"spot":l=new Oa(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),Ji(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},Sf=class{constructor(){this.name=It.KHR_MATERIALS_UNLIT}getMaterialType(){return Wn}extendParams(e,t,n){let s=[];e.color=new Qe(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Vn),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,en))}return Promise.all(s)}},bf=class{constructor(e){this.parser=e,this.name=It.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=nn(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Ef=class{constructor(e){this.parser=e,this.name=It.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return nn(this.parser,e,this.name)!==null?Gt:null}extendMaterialParams(e,t){let n=nn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new pe(r,r)}return Promise.all(s)}},Tf=class{constructor(e){this.parser=e,this.name=It.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return nn(this.parser,e,this.name)!==null?Gt:null}extendMaterialParams(e,t){let n=nn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},wf=class{constructor(e){this.parser=e,this.name=It.KHR_MATERIALS_DISPERSION}getMaterialType(e){return nn(this.parser,e,this.name)!==null?Gt:null}extendMaterialParams(e,t){let n=nn(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Af=class{constructor(e){this.parser=e,this.name=It.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return nn(this.parser,e,this.name)!==null?Gt:null}extendMaterialParams(e,t){let n=nn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},Rf=class{constructor(e){this.parser=e,this.name=It.KHR_MATERIALS_SHEEN}getMaterialType(e){return nn(this.parser,e,this.name)!==null?Gt:null}extendMaterialParams(e,t){let n=nn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new Qe(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Vn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,en)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},Cf=class{constructor(e){this.parser=e,this.name=It.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return nn(this.parser,e,this.name)!==null?Gt:null}extendMaterialParams(e,t){let n=nn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},If=class{constructor(e){this.parser=e,this.name=It.KHR_MATERIALS_VOLUME}getMaterialType(e){return nn(this.parser,e,this.name)!==null?Gt:null}extendMaterialParams(e,t){let n=nn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Qe().setRGB(r[0],r[1],r[2],Vn),Promise.all(s)}},Pf=class{constructor(e){this.parser=e,this.name=It.KHR_MATERIALS_IOR}getMaterialType(e){return nn(this.parser,e,this.name)!==null?Gt:null}extendMaterialParams(e,t){let n=nn(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Lf=class{constructor(e){this.parser=e,this.name=It.KHR_MATERIALS_SPECULAR}getMaterialType(e){return nn(this.parser,e,this.name)!==null?Gt:null}extendMaterialParams(e,t){let n=nn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Qe().setRGB(r[0],r[1],r[2],Vn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,en)),Promise.all(s)}},Nf=class{constructor(e){this.parser=e,this.name=It.EXT_MATERIALS_BUMP}getMaterialType(e){return nn(this.parser,e,this.name)!==null?Gt:null}extendMaterialParams(e,t){let n=nn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},Df=class{constructor(e){this.parser=e,this.name=It.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return nn(this.parser,e,this.name)!==null?Gt:null}extendMaterialParams(e,t){let n=nn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},Uf=class{constructor(e){this.parser=e,this.name=It.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Ff=class{constructor(e){this.parser=e,this.name=It.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},Of=class{constructor(e){this.parser=e,this.name=It.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},qh=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=s.byteOffset||0,l=s.byteLength||0,h=s.count,u=s.byteStride,d=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,d,s.mode,s.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(f),h,u,d,s.mode,s.filter),f})})}else return null}},Bf=class{constructor(e){this.name=It.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==Mi.TRIANGLES&&l.mode!==Mi.TRIANGLE_STRIP&&l.mode!==Mi.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(h=>(c[l]=h,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],d=l[0].count,f=[];for(let p of u){let _=new He,g=new A,m=new Ft,M=new A(1,1,1),x=new ls(p.geometry,p.material,d);for(let w=0;w<d;w++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,w),c.ROTATION&&m.fromBufferAttribute(c.ROTATION,w),c.SCALE&&M.fromBufferAttribute(c.SCALE,w),x.setMatrixAt(w,_.compose(g,m,M));let v=null;for(let w in c)if(w==="_COLOR_0"){let b=c[w];x.instanceColor=new pi(b.array,b.itemSize,b.normalized)}else if(w!=="TRANSLATION"&&w!=="ROTATION"&&w!=="SCALE"){if(v===null){let y=x.geometry;v=new Dt,v.name=y.name;for(let S in y.attributes)v.setAttribute(S,y.attributes[S]);for(let S in y.morphAttributes)v.morphAttributes[S]=y.morphAttributes[S];y.index!==null&&v.setIndex(y.index),v.morphTargetsRelative=y.morphTargetsRelative;for(let S of y.groups)v.addGroup(S.start,S.count,S.materialIndex);y.boundingBox!==null&&(v.boundingBox=y.boundingBox.clone()),y.boundingSphere!==null&&(v.boundingSphere=y.boundingSphere.clone()),v.drawRange.start=y.drawRange.start,v.drawRange.count=y.drawRange.count,v.userData=Object.assign({},y.userData),x.geometry=v}let b=c[w];v.setAttribute(w,new pi(b.array,b.itemSize,b.normalized))}Yt.prototype.copy.call(x,p),this.parser.assignFinalMaterial(x),f.push(x)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},dg="glTF",mc=12,cg={JSON:1313821514,BIN:5130562},zf=class{constructor(e){this.name=It.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,mc),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==dg)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-mc,r=new DataView(e,mc),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===cg.JSON){let l=new Uint8Array(e,mc+o,a);this.content=n.decode(l)}else if(c===cg.BIN){let l=mc+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Hf=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=It.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let h in o){let u=Wf[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=Wf[h]||h.toLowerCase();if(o[h]!==void 0){let d=n.accessors[e.attributes[h]],f=Bo[d.componentType];l[u]=f.name,c[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){s.decodeDracoFile(h,function(f){for(let p in f.attributes){let _=f.attributes[p],g=c[p];g!==void 0&&(_.normalized=g)}u(f)},a,l,Vn,d)})})}},kf=class{constructor(){this.name=It.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Gf=class{constructor(){this.name=It.KHR_MESH_QUANTIZATION}},Yh=class extends ki{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,h=s-t,u=(n-t)/h,d=u*u,f=d*u,p=e*l,_=p-l,g=-2*f+3*d,m=f-d,M=1-g,x=m-d+u;for(let v=0;v!==a;v++){let w=o[_+v+a],b=o[_+v+c]*h,y=o[p+v+a],S=o[p+v]*h;r[v]=M*w+x*b+g*y+m*S}return r}},M1=new Ft,Vf=class extends Yh{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return M1.fromArray(r).normalize().toArray(r),r}},Mi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Bo={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},lg={9728:rn,9729:fn,9984:Fl,9985:Ao,9986:br,9987:gi},hg={33071:ui,33648:io,10497:Ps},xf={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Wf={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ys={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},S1={CUBICSPLINE:void 0,LINEAR:hr,STEP:lr},yf={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function b1(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Kt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Wi})),i.DefaultMaterial}function Cr(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Ji(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function E1(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],c=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;o.push(d)}if(s){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;a.push(d)}if(r){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;c.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],d=l[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function T1(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function w1(i){let e,t=i.extensions&&i.extensions[It.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+vf(t.attributes):e=i.indices+":"+vf(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+vf(i.targets[n]);return e}function vf(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Xf(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function A1(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var R1=new He,qf=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new v1,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?(this.textureLoader=new Da(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Ba(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Mo(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return Cr(r,a,s),Ji(a,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,h]of o.children.entries())r(h,a.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[It.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(ms.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=xf[s.type],a=Bo[s.componentType],c=s.normalized===!0,l=new a(s.count*o);return Promise.resolve(new Qt(l,o,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=xf[s.type],l=Bo[s.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,d=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0,_,g;if(f&&f!==u){let m=Math.floor(d/f),M="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+m+":"+s.count,x=t.cache.get(M);x||(_=new l(a,m*f,s.count*f/h),x=new dr(_,f/h),t.cache.add(M,x)),g=new Ns(x,c,d%f/h,p)}else a===null?_=new l(s.count*c):_=new l(a,d,s.count*c),g=new Qt(_,c,p);if(s.sparse!==void 0){let m=xf.SCALAR,M=Bo[s.sparse.indices.componentType],x=s.sparse.indices.byteOffset||0,v=s.sparse.values.byteOffset||0,w=new M(o[1],x,s.sparse.count*m),b=new l(o[2],v,s.sparse.count*c);a!==null&&(g=new Qt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let y=0,S=w.length;y<S;y++){let P=w[y];if(g.setX(P,b[y*c]),c>=2&&g.setY(P,b[y*c+1]),c>=3&&g.setZ(P,b[y*c+2]),c>=4&&g.setW(P,b[y*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=p}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let d=(r.samplers||{})[o.sampler]||{};return h.magFilter=lg[d.magFilter]||fn,h.minFilter=lg[d.minFilter]||gi,h.wrapS=hg[d.wrapS]||Ps,h.wrapT=hg[d.wrapT]||Ps,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==rn&&h.minFilter!==fn,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let o=s.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1,h;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)h=n.getDependency("bufferView",o.bufferView).then(function(d){return new Promise(function(f,p){t.parse(d,f,p)})});else{if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(d){l=!0;let f=new Blob([d],{type:o.mimeType});return c=a.createObjectURL(f),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(c).then(function(d){return new Promise(function(f,p){let _=f;t.isImageBitmapLoader===!0&&(_=function(g){let m=new pn(g);m.needsUpdate=!0,f(m)}),t.load(ms.resolveURL(d,r.path),_,void 0,p)})})}let u=h.then(function(d){return l===!0&&a.revokeObjectURL(c),Ji(d,o),d.userData.mimeType=o.mimeType||A1(o.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),d});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[It.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[It.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[It.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new mo,Pn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new po,Pn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Kt}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},c=r.extensions||{},l=[];if(c[It.KHR_MATERIALS_UNLIT]){let u=s[It.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),l.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new Qe(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],Vn),a.opacity=d[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",u.baseColorTexture,en)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=on);let h=r.alphaMode||yf.OPAQUE;if(h===yf.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===yf.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Wn&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new pe(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==Wn&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Wn){let u=r.emissiveFactor;a.emissive=new Qe().setRGB(u[0],u[1],u[2],Vn)}return r.emissiveTexture!==void 0&&o!==Wn&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,en)),Promise.all(l).then(function(){let u=new o(a);return r.name&&(u.name=r.name),Ji(u,r),t.associations.set(u,{materials:e}),r.extensions&&Cr(s,u,r),u})}createUniqueName(e){let t=qt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[It.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return ug(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],h=w1(l),u=s[h];if(u)o.push(u.promise);else{let d;l.extensions&&l.extensions[It.KHR_DRACO_MESH_COMPRESSION]?d=r(l):d=ug(new Dt,l,t),l.mode===Mi.TRIANGLE_STRIP?d=d.then(f=>Yd(f,Za)):l.mode===Mi.TRIANGLE_FAN&&(d=d.then(f=>Yd(f,Co))),s[h]={primitive:l,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let h=o[c].material===void 0?b1(this.cache):this.getDependency("material",o[c].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(async function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let f=0,p=h.length;f<p;f++){let _=h[f],g=o[f],m,M=l[f];if(g.mode===Mi.TRIANGLES||g.mode===Mi.TRIANGLE_STRIP||g.mode===Mi.TRIANGLE_FAN||g.mode===void 0){let x=r.isSkinnedMesh===!0,v=_.hasAttribute("skinIndex")&&_.hasAttribute("skinWeight");x&&v===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),m=x&&v?new fa(_,M):new Wt(_,M),m.isSkinnedMesh===!0&&m.normalizeSkinWeights()}else if(g.mode===Mi.LINES)m=new ma(_,M);else if(g.mode===Mi.LINE_STRIP)m=new fr(_,M);else if(g.mode===Mi.LINE_LOOP)m=new ga(_,M);else if(g.mode===Mi.POINTS)m=new _a(_,M);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&T1(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),Ji(m,r),g.extensions&&Cr(s,m,g),t.assignFinalMaterial(m),u.push(m)}for(let f=0,p=u.length;f<p;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&Cr(s,u[0],r),u[0];let d=new je;r.extensions&&Cr(s,d,r),t.associations.set(d,{meshes:e});for(let f=0,p=u.length;f<p;f++)d.add(u[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new dn(Io.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new xr(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Ji(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],c=[];for(let l=0,h=o.length;l<h;l++){let u=o[l];if(u){a.push(u);let d=new He;r!==null&&d.fromArray(r.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new pa(a,c)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],c=[],l=[],h=[];for(let u=0,d=s.channels.length;u<d;u++){let f=s.channels[u],p=s.samplers[f.sampler],_=f.target,g=_.node,m=s.parameters!==void 0?s.parameters[p.input]:p.input,M=s.parameters!==void 0?s.parameters[p.output]:p.output;_.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",m)),c.push(this.getDependency("accessor",M)),l.push(p),h.push(_))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],p=u[2],_=u[3],g=u[4],m=[];for(let x=0,v=d.length;x<v;x++){let w=d[x],b=f[x],y=p[x],S=_[x],P=g[x];if(w===void 0)continue;w.updateMatrix&&w.updateMatrix();let R=n._createAnimationTracks(w,b,y,S,P);if(R)for(let N=0;N<R.length;N++)m.push(R[N])}let M=new Na(r,void 0,m);return Ji(M,s),M})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=s.weights.length;c<l;c++)a.morphTargetInfluences[c]=s.weights[c]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let l=0,h=a.length;l<h;l++)o.push(n.getDependency("node",a[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let h=l[0],u=l[1],d=l[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,R1)});for(let f=0,p=u.length;f<p;f++)h.add(u[f]);if(h.userData.pivot!==void 0&&u.length>0){let f=h.userData.pivot,p=u[0];h.pivot=new A().fromArray(f),h.position.x-=f[0],h.position.y-=f[1],h.position.z-=f[2],p.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let h;if(r.isBone===!0?h=new uo:l.length>1?h=new je:l.length===1?h=l[0]:h=new Yt,h!==l[0])for(let u=0,d=l.length;u<d;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=o),Ji(h,r),r.extensions&&Cr(n,h,r),r.matrix!==void 0){let u=new He;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let u=s.associations.get(h);s.associations.set(h,{...u})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new je;n.name&&(r.name=s.createUniqueName(n.name)),Ji(r,n),n.extensions&&Cr(t,r,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(s.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let h=0,u=c.length;h<u;h++){let d=c[h];d.parent!==null?r.add(og(d)):r.add(d)}let l=h=>{let u=new Map;for(let[d,f]of s.associations)(d instanceof Pn||d instanceof pn)&&u.set(d,f);return h.traverse(d=>{let f=s.associations.get(d);f!=null&&u.set(d,f)}),u};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,c=[];function l(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}Ys[r.path]===Ys.weights?(l(e),e.isGroup&&e.children.forEach(l)):c.push(a);let h;switch(Ys[r.path]){case Ys.weights:h=ds;break;case Ys.rotation:h=fs;break;case Ys.translation:case Ys.scale:h=zs;break;default:n.itemSize===1?h=ds:h=zs;break}let u=s.interpolation!==void 0?S1[s.interpolation]:hr,d=this._getArrayFromAccessor(n);for(let f=0,p=c.length;f<p;f++){let _=new h(c[f]+"."+Ys[r.path],t.array,d,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(_),o.push(_)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Xf(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof fs?Vf:Yh;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function C1(i,e,t){let n=e.attributes,s=new un;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(s.set(new A(c[0],c[1],c[2]),new A(l[0],l[1],l[2])),a.normalized){let h=Xf(Bo[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new A,c=new A;for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,p=d.max;if(f!==void 0&&p!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(p[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(p[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(p[2]))),d.normalized){let _=Xf(Bo[d.componentType]);c.multiplyScalar(_)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new jn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function ug(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){i.setAttribute(a,c)})}for(let o in n){let a=Wf[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return Ct.workingColorSpace!==Vn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Ct.workingColorSpace}" not supported.`),Ji(i,e),C1(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?E1(i,e.targets,t):i})}var vt=i=>document.getElementById(i),jf=A,Yf=Math.PI/180,Zs=Io.clamp,Jn=vt("view"),Kf=vt("stage"),zo=[["\u6574\u673A\u6982\u89C8","\u516B\u6761\u6B65\u8DB3\u652F\u6491\u673A\u8EAB\u3002\u5C3E\u6247\u5C55\u5F00\u65F6\uFF0C\u4E03\u679A\u773C\u6591\u6CBF\u5F27\u7EBF\u6392\u5217\u3002",31,24,39,[0,.49,.35]],["\u590D\u773C\u7CFB\u7EDF","\u4E24\u679A\u5927\u53E3\u5F84\u4E3B\u955C\u5934\u671D\u5411\u6B63\u524D\u65B9\u3002\u56DB\u679A\u4FA7\u955C\u5934\u5206\u5E03\u5728\u4E24\u4FA7\uFF0C\u5404\u81EA\u7ED5\u72EC\u7ACB\u8F6C\u8F74\u6446\u52A8\u3002",-9,11,15,[0,.27,2.24]],["\u6B65\u8DB3\u8FDE\u6746","\u4ECE\u9ACB\u90E8\u5230\u722A\u5C16\uFF0C\u6BCF\u6761\u817F\u90FD\u7531\u591A\u6BB5\u8FDE\u6746\u94F0\u63A5\u3002\u89C2\u5BDF\u62AC\u8D77\u7684\u6B65\u8DB3\uFF0C\u770B\u770B\u5173\u8282\u5982\u4F55\u6539\u53D8\u843D\u70B9\u3002",67,23,23,[2.7,-.25,3.6]],["\u52A8\u529B\u6838\u5FC3","\u8179\u90E8\u7684\u5F27\u5F62\u7532\u7247\u6CBF\u94F0\u94FE\u7FFB\u5F00\uFF0C\u9732\u51FA\u53D1\u5149\u6838\u5FC3\u3001\u516D\u7EC4\u6C14\u7F38\u548C\u5468\u56F4\u7684\u4F20\u52A8\u9F7F\u8F6E\u3002",76,39,20,[.28,.72,-1.6]],["\u5C55\u793A\u5C3E\u6247","\u5341\u4E09\u6839\u4E3B\u8F90\u6761\u56F4\u7ED5\u5E95\u5EA7\u8F6C\u52A8\u3002\u957F\u77ED\u6247\u7247\u4EA4\u9519\u5C55\u5F00\uFF0C\u5176\u4E2D\u4E03\u7247\u9876\u7AEF\u5E26\u6709\u73AF\u5F62\u773C\u6591\u3002",15,14,25,[.57,3.19,-2.45]]],gc=(i,e)=>vt(i).textContent=e,Hn=0,Ss=!1,$h=0,kn=!0,Kh=!0,On=0,bi=0,Si=Qf(0),zn=Qf(0),Ir=0,fg=0,An=1,ni=1,Ms=!1,Bn=null,Zh=0,pg=!1,Ks=[1,0,0,0,0],vs=new Map;function Qf(i){let[,,e,t,n,s]=zo[i];return{az:e,el:t,dist:n,target:new jf(...s)}}var gg=zo.map(([i],e)=>{let t=document.createElement("button");return t.innerHTML="<span>0"+(e+1)+"</span><b>"+i+'</b><svg><use href="#forward"/></svg>',t.onclick=()=>Ui(e),vt("steps").append(t),t}),_c=!1,Jh=0,Jf=0,mg=-1,Pr=-1;function yc(i){_c=i,vt("turn").setAttribute("aria-pressed",String(i)),kn=!0}vt("turn").onclick=()=>{_c||Js(!1),yc(!_c)};vt("tags").setAttribute("aria-pressed","true");for(let[i,e]of gg.entries())e.onpointerenter=t=>{t.pointerType==="mouse"&&(Pr=i,kn=!0)},e.onpointerleave=()=>{Pr=-1,kn=!0};var I1=[["\u51B0\u84DD",0],["\u6731\u6A59",-184],["\u9752\u7EFF",-45],["\u94B4\u84DD",45],["\u73AB\u7EA2",143]];I1.forEach(([i,e],t)=>{let n=document.createElement("button");n.className="paint",n.title=i,n.setAttribute("aria-label",i),n.style.background=["#05b5cc","#fc6829","#34bc75","#516dec","#e33d8f"][t],n.setAttribute("aria-pressed",String(t===0)),n.onclick=()=>{Jn.style.filter=e?"hue-rotate("+e+"deg)":"none";for(let s of vt("colors").children)s.setAttribute("aria-pressed",String(s===n))},vt("colors").append(n)});function Js(i){i&&yc(!1),Ss&&!i&&(Jh=performance.now()-$h),i&&!Ss&&(Jf=Jh),!i&&Ss&&(Si.az+=Math.sin(Jh*64e-5)*9,zn.az=Si.az),Ss=i,$h=performance.now()-(i?Jf:0),kn=!0,vt("tour").title=i?"\u6682\u505C\u5BFC\u89C8":"\u81EA\u52A8\u5BFC\u89C8",vt("tour").setAttribute("aria-label",vt("tour").title),vt("tour").setAttribute("aria-pressed",String(i)),document.body.classList.toggle("touring",i),vt("tour").querySelector("use").setAttribute("href",i?"#pause":"#play"),vt("tour").querySelector("b").textContent=i?"\u6682\u505C\u5BFC\u89C8":"\u81EA\u52A8\u5BFC\u89C8"}function Ui(i,e=!1){e||(Js(!1),yc(!1)),Jh=Jf=0,Hn=(i+zo.length)%zo.length,$h=performance.now(),gg.forEach((t,n)=>{t.classList.toggle("active",n===Hn),t.setAttribute("aria-current",n===Hn?"step":"false")}),gc("index","0"+(Hn+1)+" / 05"),gc("caption",zo[Hn][0]),gc("detail",zo[Hn][1]),zn=Qf(Hn),bi=0,Zh=0,kn=!0}function xc(i){yc(!1),Js(!1),zn.dist=Zs(zn.dist*i,6.5,86),kn=!0}function $f(){Js(!Ss)}Ui(0);vt("tour").onclick=$f;vt("split").oninput=()=>{Js(!1),bi=Number(vt("split").value)/100,kn=!0};vt("explode").onclick=()=>{Js(!1),bi=bi>.02?0:1,kn=!0};vt("tags").onclick=()=>{Kh=!Kh,vt("tags").setAttribute("aria-pressed",String(Kh)),kn=!0};vt("zoomIn").onclick=()=>xc(.8);vt("zoomOut").onclick=()=>xc(1.25);vt("resetView").onclick=()=>Ui(0);vt("full").onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{vt("full").hidden=!0}};document.fullscreenEnabled||(vt("full").hidden=!0);vt("about").onclick=()=>{Js(!1),vt("help").showModal()};vt("close").onclick=()=>vt("help").close();vt("help").onclick=i=>{i.target===vt("help")&&i.clientX<vt("help").getBoundingClientRect().left&&vt("help").close()};addEventListener("keydown",i=>{if(!(vt("help").open||i.target.tagName==="INPUT"||i.altKey||i.ctrlKey||i.metaKey)){if(i.key.toLowerCase()==="t")$f();else if(i.key.toLowerCase()==="e")vt("explode").click();else if(/^[1-5]$/.test(i.key))Ui(+i.key-1);else if(i.key==="ArrowRight")Ui(Hn+1);else if(i.key==="ArrowLeft")Ui(Hn-1);else if(i.code==="Space"&&i.target.tagName!=="BUTTON")$f();else if(i.key.toLowerCase()==="r")Ui(0);else if(i.key==="+"||i.key==="=")xc(.8);else if(i.key==="-")xc(1.25);else return;i.preventDefault()}});function Zf(i,e,t,n,s){let r=document.createElement("button");r.className="pin",r.innerHTML="<i></i><b>"+e+"</b>",r.onclick=()=>{Pr=-1,Ui(t)},r.onpointerenter=a=>{a.pointerType==="mouse"&&(Pr=t,kn=!0)},r.onpointerleave=()=>{Pr=-1,kn=!0},r.setAttribute("aria-label",e),vt("labels").append(r);let o=document.createElementNS("http://www.w3.org/2000/svg","g");return o.innerHTML='<path fill="none" stroke="#555e58" stroke-opacity=".66" stroke-width="1"/><circle r="4.5" stroke="#fff" stroke-width="1.8" fill="#f45c2c"/>',vt("wires").append(o),(a,c)=>{let l=i.getWorldPosition(new jf).project(a),h=(l.x+1)*An/2,u=(1-l.y)*ni/2,d=Ms?.36:Zs(An/1440,.62,1.26),f=Zs(h+n*d,Ms?38:An*.255,An-(Ms?45:118)),p=Zs(u+s*d,Ms?ni*.18:52,ni*(Ms?.66:.79)),_=c||l.z>1||l.z<-1||h<0||h>An||u<0||u>ni||Math.hypot(h-f,p-u)<35;if(r.style.display=o.style.display=_?"none":"",_)return;r.style.left=f+"px",r.style.top=p+"px",o.firstChild.setAttribute("d","M"+h+","+u+" L"+(f-Math.sign(n)*Math.min(56,Math.abs(f-h)*.48))+","+p+" H"+f);let g=o.lastChild;g.setAttribute("cx",h),g.setAttribute("cy",u)}}async function P1(){let i=fetch(new URL("./shells.bin",import.meta.url)).then(async D=>{if(!D.ok)throw Error("shell mesh HTTP "+D.status);let Z=await new Response(D.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),ie=await new Xh().parseAsync(Z,""),O=new Map;return ie.scene.updateMatrixWorld(!0),ie.scene.traverse(ee=>{ee.isMesh&&O.set(ee.name,ee.geometry.clone().applyMatrix4(ee.matrixWorld))}),{get:ee=>O.get(ee)?.clone()||null,names:()=>[...O.keys()]}}),e=new bh({canvas:Jn,antialias:!0,alpha:!1,powerPreference:"high-performance"});e.outputColorSpace=en,e.toneMapping=Ga,e.setClearColor(16777215),e.transmissionResolutionScale=.6;let t=new Ls,n=new dn(24,1,.08,240),s=new Lo(e),r=new wh;t.environment=s.fromScene(r,.04).texture,t.environmentIntensity=.36,r.dispose();let o=new Ls;o.background=new Qe(395788);for(let[D,Z,ie,O,ee]of[[9,4,-3,10,5],[2,9,-10,2,3],[3,3,7,6,7]]){let fe=new Wt(new Bs(D,Z),new Wn({color:new Qe(5,5,5),side:on}));fe.position.set(ie,O,ee),fe.lookAt(0,0,0),o.add(fe)}let a=s.fromScene(o,.025).texture;s.dispose();let c=b0(S0.cyan,{darkEnv:a}),l=await i;performance.mark("mr8-mesh");let h=rg(c,{bodyY:0,floorY:-1.6,lib:l});performance.mark("mr8-assembled");let{root:u,ex:d,legs:f,eyes:p,spokes:_,anchors:g}=h;u.rotation.order="YXZ",t.add(u);for(let[D,Z,ie,O]of[[-4,8,5,1.5],[4,2,3,.64],[3,4,-6,1.4]]){let ee=new yr(16777215,O);ee.position.set(D,Z,ie),t.add(ee)}t.add(new Ua(15989503,15459802,.55));let m=document.createElement("canvas");m.width=m.height=128;let M=m.getContext("2d"),x=M.createRadialGradient(64,64,0,64,64,64);x.addColorStop(0,"rgba(27,38,44,.8)"),x.addColorStop(.47,"rgba(27,38,44,.34)"),x.addColorStop(1,"rgba(27,38,44,0)"),M.fillStyle=x,M.fillRect(0,0,128,128);let v=new pr(m),w=(D,Z,ie)=>{let O=new Wt(new Bs(D,Z),new Wn({map:v,transparent:!0,depthWrite:!1,opacity:ie,toneMapped:!1}));return O.rotation.x=-Math.PI/2,O.position.y=-1.61,t.add(O),O},b=w(11,15,.29);b.position.z=1.5;let y=f.map(()=>w(1.5,1.55,.31)),S=new Map(d.parts.map(D=>[D.obj,D.layer])),P={fan:4,legs:2,claws:2,eyes:1,palps:1,shell:3,core:3,frame:3},R=new Map,N=[];u.traverse(D=>{if(!D.isMesh||!D.material?.emissive||D.material.transmission)return;let Z=D,ie;for(;Z&&!ie;)ie=S.get(Z),Z=Z.parent;let O=P[ie];if(!O)return;let ee=D.material;N.push([D,ee,O])});function G(D){if(D!==mg){mg=D;for(let[Z,ie,O]of N){if(D!==O){Z.material=ie;continue}if(!R.has(ie)){let ee=ie.clone();ee.emissive.copy(ie.emissive).multiplyScalar(ie.emissiveIntensity).add(new Qe(.22,.052,.005)),ee.emissiveIntensity=1,R.set(ie,ee)}Z.material=R.get(ie)}Jn.dataset.highlight=String(D||0)}}let Y=new za,U=[Zf(p[1].ball,"\u590D\u773C",1,-183,-45),Zf(_[8].spot,"\u5C3E\u6247",4,154,-25),Zf(f[2].tibia,"\u6B65\u8DB3",2,185,38)];function B(){An=Kf.clientWidth,ni=Kf.clientHeight,Ms=An<=760||An<=1024&&An<ni,e.setPixelRatio(Math.min(devicePixelRatio,Math.sqrt(23e5/(An*ni)),2)),e.setSize(An,ni,!1),n.aspect=An/ni,n.updateProjectionMatrix(),kn=!0}B(),new ResizeObserver(B).observe(Kf);function X(D){let Z=Jn.getBoundingClientRect();Y.setFromCamera(new pe((D.clientX-Z.left)/Z.width*2-1,1-(D.clientY-Z.top)/Z.height*2),n);for(let ie of Y.intersectObject(u)){let O,ee=ie.object,fe=!0;for(;ee;)ee.visible||(fe=!1),O??=S.get(ee),ee=ee.parent;if(fe&&O){Ui({fan:4,legs:2,claws:2,eyes:1,palps:1,shell:3,core:3,frame:3}[O]||0);return}}}function I(){let[D,Z]=vs.values();return Z?Math.hypot(D.x-Z.x,D.y-Z.y):0}Jn.addEventListener("pointerdown",D=>{yc(!1),Js(!1),Jn.setPointerCapture(D.pointerId),vs.set(D.pointerId,{x:D.clientX,y:D.clientY}),Bn={x:D.clientX,y:D.clientY,d:I(),m:vs.size>1?99:0},Jn.style.cursor="grabbing"}),Jn.addEventListener("pointermove",D=>{if(!Bn||!vs.has(D.pointerId))return;let Z=D.clientX-Bn.x,ie=D.clientY-Bn.y;if(vs.set(D.pointerId,{x:D.clientX,y:D.clientY}),Bn.x=D.clientX,Bn.y=D.clientY,Bn.m+=Math.hypot(Z,ie),kn=!0,vs.size>1){let O=I();O>1&&Bn.d>1&&(zn.dist=Zs(zn.dist*Bn.d/O,6.5,86)),Bn.d=O}else zn.az-=Z*210/Math.min(An,ni),zn.el=Zs(zn.el+ie*170/Math.min(An,ni),-75,87)});function q(D){vs.delete(D.pointerId),vs.size?Bn={...[...vs.values()][0],m:99,d:I()}:(D.type==="pointerup"&&Bn&&Bn.m<5&&X(D),Bn=null,Jn.style.cursor="grab")}Jn.addEventListener("pointerup",q),Jn.addEventListener("pointercancel",q),Jn.addEventListener("wheel",D=>{D.preventDefault(),xc(Math.exp(Zs(D.deltaY,-150,150)*.00165))},{passive:!1}),Jn.ondblclick=()=>Ui(0);let z=-1;function V(D){if(requestAnimationFrame(V),document.hidden)return;let Z=(D-$h)/1e3;if(Ss&&(Hn===4&&Z>3.4&&(bi=Z<5.75?1:0),Z>(Hn===4?7.8:4.7)&&Ui(Hn+1,!0)),!kn&&!Ss&&!_c&&D-z<65)return;z=D;let ie=Math.min(.09,(D-fg||16)/1e3),O=1-Math.exp(-ie*7.5);fg=D,Ir+=ie,Zh+=ie,_c&&(zn.az+=ie*19,kn=!0),G(Pr>=0?Pr:Hn),vt("meter").style.transform="scaleX("+(Ss?Math.min(1,Z/(Hn===4?7.8:4.7)):0)+")";let ee=((zn.az-Si.az+540)%360+360)%360-180;Si.az+=ee*O,Si.el+=(zn.el-Si.el)*O,Si.dist+=(zn.dist-Si.dist)*O,Si.target.lerp(zn.target,O),Ks.forEach((ge,Oe)=>Ks[Oe]+=((Oe===Hn?1:0)-ge)*O),On+=(bi-On)*(1-Math.exp(-ie*6)),Math.abs(bi-On)<.001&&(On=bi),kn=Math.abs(ee)>.1||Math.abs(Si.dist-zn.dist)>.02||Math.abs(zn.el-Si.el)>.1||On!==bi||!!Bn;let fe=Ks[4]*(.55+.45*Math.sin(Zh*2.4))*(1-On);u.position.y=.018*Math.sin(Ir*2.8),u.rotation.set(0,0,fe*.028*Math.sin(Ir*3.4)),u.updateMatrixWorld(!0);let Ue=d.pose(On,Ir);h.pose({t:Ir,rootInv:u.matrixWorld.clone().invert(),apart:On,spinT:Ir,life:.75,power:1,glow:.72+.14*Math.sin(Ir*2.4),eyes:.92,eye:Ks[1]*(1-On)*.72,shell:Ks[3]*(1-On),leg:Ks[2]*.26*(1-On),legIndex:1,dance:fe,fan:1-.66*Ks[3]-.42*Ks[4]*Math.exp(-1.4*Zh)}),u.updateMatrixWorld(!0),b.material.opacity=.29-.16*On,f.forEach((ge,Oe)=>{let Ce=ge.tarsus.localToWorld(new jf(0,ge.len.ls,0)),ot=y[Oe];ot.position.x=Ce.x,ot.position.z=Ce.z,ot.material.opacity=.34*(1-On)*Zs(1-(Ce.y+1.6)*1.7,0,1)});let{az:de,el:Ie,dist:_t,target:We}=Si,at=(de+(Ss?Math.sin(Z*.64)*9:0))*Yf,ct=Ie*Yf,he=(_t+On*13)*Math.max(1,(Ms?.97:1.38)/n.aspect);n.position.set(Math.sin(at)*Math.cos(ct),Math.sin(ct),Math.cos(at)*Math.cos(ct)).multiplyScalar(he).add(We),n.lookAt(We),n.setViewOffset(An,ni,-An*(Ms?0:.066),ni*(Ms?.06:.058),An,ni),e.render(t,n),Jn.dataset.azimuth=(at/Yf).toFixed(2),Jn.dataset.orbit=[de.toFixed(2),Ie.toFixed(2),_t.toFixed(2)].join(","),U.forEach(ge=>ge(n,!Kh||Hn!==0||On>.04||_t<28||!!Bn||Ie<0));let Me=Math.round(On*100);gc("count",Ue.placed.toLocaleString("en-US")),gc("extent",Me+"%"),vt("split").style.setProperty("--progress",bi*100+"%"),vt("split").value=bi*100,vt("explode").querySelector("b").textContent=bi>.02?"\u7EC4\u88C5":"\u62C6\u89E3",pg||(performance.mark("mr8-frame"),document.body.classList.add("ready"),pg=!0)}requestAnimationFrame(V)}P1().catch(i=>{console.error(i),vt("load").textContent="\u65E0\u6CD5\u52A0\u8F7D\u4E09\u7EF4\u6A21\u578B\uFF0C\u70B9\u51FB\u91CD\u8BD5",vt("load").onclick=()=>location.reload(),vt("load").style.pointerEvents="auto"});
