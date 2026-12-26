var $p=0,Fd=1,Jp=2;var rl=1,Kp=2,Vo=3,ts=0,$n=1,an=2,Xs=0,xr=1,ps=2,Bd=3,Od=4,rh=5;var qs=100,Qp=101,jp=102,tm=103,em=104,nm=200,oh=201,im=202,sm=203,zd=204,kd=205,rm=206,om=207,am=208,ah=209,lm=210,cm=211,hm=212,um=213,dm=214,wc=0,Ac=1,Rc=2,wo=3,Cc=4,Ic=5,Pc=6,Lc=7,Hd=0,fm=1,pm=2,ms=0,ol=1,al=2,ll=3,cl=4,_r=5,hl=6,ul=7;var Gd=300,gs=301,Wo=302,lh=303,ch=304,Dc=1e3,us=1001,Nc=1002,Yn=1003,mm=1004;var dl=1005;var Zn=1006,hh=1007;var Gi=1008;var vi=1009,Vd=1010,Wd=1011,Xo=1012,uh=1013,es=1014,Mi=1015,cn=1016,dh=1017,fh=1018,Vr=1020,Xd=35902,qd=35899,Yd=1021,Zd=1022,Jn=1023,Us=1026,Ys=1027,ph=1028,mh=1029,yr=1030,gh=1031;var xh=1033,fl=33776,pl=33777,ml=33778,gl=33779,_h=35840,yh=35841,vh=35842,Mh=35843,Sh=36196,bh=37492,Eh=37496,Th=37488,wh=37489,xl=37490,Ah=37491,Rh=37808,Ch=37809,Ih=37810,Ph=37811,Lh=37812,Dh=37813,Nh=37814,Uh=37815,Fh=37816,Bh=37817,Oh=37818,zh=37819,kh=37820,Hh=37821,Gh=36492,Vh=36494,Wh=36495,Xh=36283,qh=36284,_l=36285,Yh=36286;var Ca=2300,Uc=2301,Ec=2302,Ed=2303,Td=2400,wd=2401,Ad=2402;var gm=3200;var Zh=0,xm=1,Zs="",On="srgb",cr="srgb-linear",Ia="linear",Je="srgb";var Tc=7680;var _m=519,ym=512,vm=513,Mm=514,$d=515,Sm=516,bm=517,Jd=518,Kd=519,Qd=35044;var jd="300 es",zi=2e3,Ao=2001;function ix(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function sx(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Pa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Em(){let i=Pa("canvas");return i.style.display="block",i}var dp={},Ro=null;function La(...i){let t="THREE."+i.shift();Ro?Ro("log",t,...i):console.log(t,...i)}function Tm(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function _e(...i){i=Tm(i);let t="THREE."+i.shift();if(Ro)Ro("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ve(...i){i=Tm(i);let t="THREE."+i.shift();if(Ro)Ro("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function zr(...i){let t=i.join(" ");t in dp||(dp[t]=!0,_e(...i))}function wm(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Am={[wc]:wc,[Rc]:Pc,[Cc]:Cc,[wo]:Ic,[Ac]:Ac,[Pc]:Rc,[Lc]:Lc,[Ic]:wo},ds=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},ni=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],fp=1234567,Ta=Math.PI/180,Co=180/Math.PI;function $s(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ni[i&255]+ni[i>>8&255]+ni[i>>16&255]+ni[i>>24&255]+"-"+ni[t&255]+ni[t>>8&255]+"-"+ni[t>>16&15|64]+ni[t>>24&255]+"-"+ni[e&63|128]+ni[e>>8&255]+"-"+ni[e>>16&255]+ni[e>>24&255]+ni[n&255]+ni[n>>8&255]+ni[n>>16&255]+ni[n>>24&255]).toLowerCase()}function Ue(i,t,e){return Math.max(t,Math.min(e,i))}function tf(i,t){return(i%t+t)%t}function rx(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function ox(i,t,e){return i!==t?(e-i)/(t-i):0}function wa(i,t,e){return(1-e)*i+e*t}function ax(i,t,e,n){return wa(i,t,1-Math.exp(-e*n))}function lx(i,t=1){return t-Math.abs(tf(i,t*2)-t)}function cx(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function hx(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function ux(i,t){return i+Math.floor(Math.random()*(t-i+1))}function dx(i,t){return i+Math.random()*(t-i)}function fx(i){return i*(.5-Math.random())}function px(i){i!==void 0&&(fp=i);let t=fp+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function mx(i){return i*Ta}function gx(i){return i*Co}function xx(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function _x(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function ef(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function yx(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),d=o((t-n)/2),f=r((n-t)/2),m=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*u,l*d,a*c);break;case"YZY":i.set(l*d,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*d,a*h,a*c);break;case"XZX":i.set(a*h,l*m,l*f,a*c);break;case"YXY":i.set(l*f,a*h,l*m,a*c);break;case"ZYZ":i.set(l*m,l*f,a*h,a*c);break;default:_e("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function $h(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function nf(i,t){if(t.constructor===Float32Array)return i;let e=$h(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function sf(i,t){if(t.constructor===Float32Array)return i;let e=$h(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Jh={DEG2RAD:Ta,RAD2DEG:Co,generateUUID:$s,clamp:Ue,euclideanModulo:tf,mapLinear:rx,inverseLerp:ox,lerp:wa,damp:ax,pingpong:lx,smoothstep:cx,smootherstep:hx,randInt:ux,randFloat:dx,randFloatSpread:fx,seededRandom:px,degToRad:mx,radToDeg:gx,isPowerOfTwo:xx,ceilPowerOfTwo:_x,floorPowerOfTwo:ef,setQuaternionFromProperEuler:yx,normalize:sf,denormalize:nf},hf=class hf{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ue(this.x,t.x,e.x),this.y=Ue(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ue(this.x,t,e),this.y=Ue(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};hf.prototype.isVector2=!0;var _t=hf,Ke=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],m=r[o+2],x=r[o+3];if(u!==x||l!==d||c!==f||h!==m){let g=l*d+c*f+h*m+u*x;g<0&&(d=-d,f=-f,m=-m,x=-x,g=-g);let p=1-a;if(g<.9995){let y=Math.acos(g),S=Math.sin(y);p=Math.sin(p*y)/S,a=Math.sin(a*y)/S,l=l*p+d*a,c=c*p+f*a,h=h*p+m*a,u=u*p+x*a}else{l=l*p+d*a,c=c*p+f*a,h=h*p+m*a,u=u*p+x*a;let y=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=y,c*=y,h*=y,u*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],m=r[o+3];return t[e]=a*m+h*u+l*f-c*d,t[e+1]=l*m+h*d+c*u-a*f,t[e+2]=c*m+h*f+a*d-l*u,t[e+3]=h*m-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),d=l(n/2),f=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"YZX":this._x=d*h*u+c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u-d*f*m;break;case"XZY":this._x=d*h*u-c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u+d*f*m;break;default:_e("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ue(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},uf=class uf{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(pp.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(pp.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ue(this.x,t.x,e.x),this.y=Ue(this.y,t.y,e.y),this.z=Ue(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ue(this.x,t,e),this.y=Ue(this.y,t,e),this.z=Ue(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return td.copy(this).projectOnVector(t),this.sub(td)}reflect(t){return this.sub(td.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};uf.prototype.isVector3=!0;var C=uf,td=new C,pp=new Ke,df=class df{constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],m=n[8],x=s[0],g=s[3],p=s[6],y=s[1],S=s[4],M=s[7],T=s[2],v=s[5],_=s[8];return r[0]=o*x+a*y+l*T,r[3]=o*g+a*S+l*v,r[6]=o*p+a*M+l*_,r[1]=c*x+h*y+u*T,r[4]=c*g+h*S+u*v,r[7]=c*p+h*M+u*_,r[2]=d*x+f*y+m*T,r[5]=d*g+f*S+m*v,r[8]=d*p+f*M+m*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,m=e*u+n*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=u*x,t[1]=(s*c-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=d*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=f*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return zr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ed.makeScale(t,e)),this}rotate(t){return zr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ed.makeRotation(-t)),this}translate(t,e){return zr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ed.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};df.prototype.isMatrix3=!0;var Ae=df,ed=new Ae,mp=new Ae().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),gp=new Ae().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function vx(){let i={enabled:!0,workingColorSpace:cr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Je&&(s.r=Ns(s.r),s.g=Ns(s.g),s.b=Ns(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Je&&(s.r=To(s.r),s.g=To(s.g),s.b=To(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Zs?Ia:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[cr]:{primaries:t,whitePoint:n,transfer:Ia,toXYZ:mp,fromXYZ:gp,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:On},outputColorSpaceConfig:{drawingBufferColorSpace:On}},[On]:{primaries:t,whitePoint:n,transfer:Je,toXYZ:mp,fromXYZ:gp,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:On}}}),i}var Ge=vx();function Ns(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function To(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var oo,Fc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{oo===void 0&&(oo=Pa("canvas")),oo.width=t.width,oo.height=t.height;let s=oo.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=oo}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Pa("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ns(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ns(e[n]/255)*255):e[n]=Ns(e[n]);return{data:e,width:t.width,height:t.height}}else return _e("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Mx=0,Io=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Mx++}),this.uuid=$s(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(nd(s[o].image)):r.push(nd(s[o]))}else r=nd(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function nd(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Fc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(_e("Texture: Unable to serialize Texture."),{})}var Sx=0,id=new C,ri=class i extends ds{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=us,s=us,r=Zn,o=Gi,a=Jn,l=vi,c=i.DEFAULT_ANISOTROPY,h=Zs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Sx++}),this.uuid=$s(),this.name="",this.source=new Io(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new _t(0,0),this.repeat=new _t(1,1),this.center=new _t(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ae,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(id).x}get height(){return this.source.getSize(id).y}get depth(){return this.source.getSize(id).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){_e(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){_e(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Gd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Dc:t.x=t.x-Math.floor(t.x);break;case us:t.x=t.x<0?0:1;break;case Nc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Dc:t.y=t.y-Math.floor(t.y);break;case us:t.y=t.y<0?0:1;break;case Nc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ri.DEFAULT_IMAGE=null;ri.DEFAULT_MAPPING=Gd;ri.DEFAULT_ANISOTROPY=1;var ff=class ff{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],m=l[9],x=l[2],g=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,M=(f+1)/2,T=(p+1)/2,v=(h+d)/4,_=(u+x)/4,E=(m+g)/4;return S>M&&S>T?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=v/n,r=_/n):M>T?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=v/s,r=E/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=_/r,s=E/r),this.set(n,s,r,e),this}let y=Math.sqrt((g-m)*(g-m)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(g-m)/y,this.y=(u-x)/y,this.z=(d-h)/y,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ue(this.x,t.x,e.x),this.y=Ue(this.y,t.y,e.y),this.z=Ue(this.z,t.z,e.z),this.w=Ue(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ue(this.x,t,e),this.y=Ue(this.y,t,e),this.z=Ue(this.z,t,e),this.w=Ue(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};ff.prototype.isVector4=!0;var _n=ff,Bc=class extends ds{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Zn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new _n(0,0,t,e),this.scissorTest=!1,this.viewport=new _n(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new ri({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Zn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Io(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},mn=class extends Bc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Da=class extends ri{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Yn,this.minFilter=Yn,this.wrapR=us,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Oc=class extends ri{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Yn,this.minFilter=Yn,this.wrapR=us,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var sh=class sh{constructor(t,e,n,s,r,o,a,l,c,h,u,d,f,m,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,u,d,f,m,x,g)}set(t,e,n,s,r,o,a,l,c,h,u,d,f,m,x,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new sh().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/ao.setFromMatrixColumn(t,0).length(),r=1/ao.setFromMatrixColumn(t,1).length(),o=1/ao.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,f=o*u,m=a*h,x=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+m*c,e[5]=d-x*c,e[9]=-a*l,e[2]=x-d*c,e[6]=m+f*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,m=c*h,x=c*u;e[0]=d+x*a,e[4]=m*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-m,e[6]=x+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,m=c*h,x=c*u;e[0]=d-x*a,e[4]=-o*u,e[8]=m+f*a,e[1]=f+m*a,e[5]=o*h,e[9]=x-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,f=o*u,m=a*h,x=a*u;e[0]=l*h,e[4]=m*c-f,e[8]=d*c+x,e[1]=l*u,e[5]=x*c+d,e[9]=f*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*c,m=a*l,x=a*c;e[0]=l*h,e[4]=x-d*u,e[8]=m*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+m,e[10]=d-x*u}else if(t.order==="XZY"){let d=o*l,f=o*c,m=a*l,x=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+x,e[5]=o*h,e[9]=f*u-m,e[2]=m*u-f,e[6]=a*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(bx,t,Ex)}lookAt(t,e,n){let s=this.elements;return Ai.subVectors(t,e),Ai.lengthSq()===0&&(Ai.z=1),Ai.normalize(),sr.crossVectors(n,Ai),sr.lengthSq()===0&&(Math.abs(n.z)===1?Ai.x+=1e-4:Ai.z+=1e-4,Ai.normalize(),sr.crossVectors(n,Ai)),sr.normalize(),Ql.crossVectors(Ai,sr),s[0]=sr.x,s[4]=Ql.x,s[8]=Ai.x,s[1]=sr.y,s[5]=Ql.y,s[9]=Ai.y,s[2]=sr.z,s[6]=Ql.z,s[10]=Ai.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],m=n[2],x=n[6],g=n[10],p=n[14],y=n[3],S=n[7],M=n[11],T=n[15],v=s[0],_=s[4],E=s[8],P=s[12],R=s[1],b=s[5],D=s[9],B=s[13],L=s[2],V=s[6],et=s[10],O=s[14],K=s[3],W=s[7],$=s[11],J=s[15];return r[0]=o*v+a*R+l*L+c*K,r[4]=o*_+a*b+l*V+c*W,r[8]=o*E+a*D+l*et+c*$,r[12]=o*P+a*B+l*O+c*J,r[1]=h*v+u*R+d*L+f*K,r[5]=h*_+u*b+d*V+f*W,r[9]=h*E+u*D+d*et+f*$,r[13]=h*P+u*B+d*O+f*J,r[2]=m*v+x*R+g*L+p*K,r[6]=m*_+x*b+g*V+p*W,r[10]=m*E+x*D+g*et+p*$,r[14]=m*P+x*B+g*O+p*J,r[3]=y*v+S*R+M*L+T*K,r[7]=y*_+S*b+M*V+T*W,r[11]=y*E+S*D+M*et+T*$,r[15]=y*P+S*B+M*O+T*J,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],m=t[3],x=t[7],g=t[11],p=t[15],y=l*f-c*d,S=a*f-c*u,M=a*d-l*u,T=o*f-c*h,v=o*d-l*h,_=o*u-a*h;return e*(x*y-g*S+p*M)-n*(m*y-g*T+p*v)+s*(m*S-x*T+p*_)-r*(m*M-x*v+g*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],m=t[12],x=t[13],g=t[14],p=t[15],y=e*a-n*o,S=e*l-s*o,M=e*c-r*o,T=n*l-s*a,v=n*c-r*a,_=s*c-r*l,E=h*x-u*m,P=h*g-d*m,R=h*p-f*m,b=u*g-d*x,D=u*p-f*x,B=d*p-f*g,L=y*B-S*D+M*b+T*R-v*P+_*E;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/L;return t[0]=(a*B-l*D+c*b)*V,t[1]=(s*D-n*B-r*b)*V,t[2]=(x*_-g*v+p*T)*V,t[3]=(d*v-u*_-f*T)*V,t[4]=(l*R-o*B-c*P)*V,t[5]=(e*B-s*R+r*P)*V,t[6]=(g*M-m*_-p*S)*V,t[7]=(h*_-d*M+f*S)*V,t[8]=(o*D-a*R+c*E)*V,t[9]=(n*R-e*D-r*E)*V,t[10]=(m*v-x*M+p*y)*V,t[11]=(u*M-h*v-f*y)*V,t[12]=(a*P-o*b-l*E)*V,t[13]=(e*b-n*P+s*E)*V,t[14]=(x*S-m*T-g*y)*V,t[15]=(h*T-u*S+d*y)*V,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,m=r*u,x=o*h,g=o*u,p=a*u,y=l*c,S=l*h,M=l*u,T=n.x,v=n.y,_=n.z;return s[0]=(1-(x+p))*T,s[1]=(f+M)*T,s[2]=(m-S)*T,s[3]=0,s[4]=(f-M)*v,s[5]=(1-(d+p))*v,s[6]=(g+y)*v,s[7]=0,s[8]=(m+S)*_,s[9]=(g-y)*_,s[10]=(1-(d+x))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=ao.set(s[0],s[1],s[2]).length(),a=ao.set(s[4],s[5],s[6]).length(),l=ao.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Zi.copy(this);let c=1/o,h=1/a,u=1/l;return Zi.elements[0]*=c,Zi.elements[1]*=c,Zi.elements[2]*=c,Zi.elements[4]*=h,Zi.elements[5]*=h,Zi.elements[6]*=h,Zi.elements[8]*=u,Zi.elements[9]*=u,Zi.elements[10]*=u,e.setFromRotationMatrix(Zi),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=zi,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),m,x;if(l)m=r/(o-r),x=o*r/(o-r);else if(a===zi)m=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Ao)m=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=zi,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s),m,x;if(l)m=1/(o-r),x=o/(o-r);else if(a===zi)m=-2/(o-r),x=-(o+r)/(o-r);else if(a===Ao)m=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};sh.prototype.isMatrix4=!0;var he=sh,ao=new C,Zi=new he,bx=new C(0,0,0),Ex=new C(1,1,1),sr=new C,Ql=new C,Ai=new C,xp=new he,_p=new Ke,Qi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Ue(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ue(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ue(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ue(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ue(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Ue(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:_e("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return xp.makeRotationFromQuaternion(t),this.setFromRotationMatrix(xp,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return _p.setFromEuler(this),this.setFromQuaternion(_p,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Qi.DEFAULT_ORDER="XYZ";var Po=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Tx=0,yp=new C,lo=new Ke,ws=new he,jl=new C,ma=new C,wx=new C,Ax=new Ke,vp=new C(1,0,0),Mp=new C(0,1,0),Sp=new C(0,0,1),bp={type:"added"},Rx={type:"removed"},co={type:"childadded",child:null},sd={type:"childremoved",child:null},Qn=class i extends ds{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Tx++}),this.uuid=$s(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new C,e=new Qi,n=new Ke,s=new C(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new he},normalMatrix:{value:new Ae}}),this.matrix=new he,this.matrixWorld=new he,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Po,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return lo.setFromAxisAngle(t,e),this.quaternion.multiply(lo),this}rotateOnWorldAxis(t,e){return lo.setFromAxisAngle(t,e),this.quaternion.premultiply(lo),this}rotateX(t){return this.rotateOnAxis(vp,t)}rotateY(t){return this.rotateOnAxis(Mp,t)}rotateZ(t){return this.rotateOnAxis(Sp,t)}translateOnAxis(t,e){return yp.copy(t).applyQuaternion(this.quaternion),this.position.add(yp.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(vp,t)}translateY(t){return this.translateOnAxis(Mp,t)}translateZ(t){return this.translateOnAxis(Sp,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ws.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?jl.copy(t):jl.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ma.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ws.lookAt(ma,jl,this.up):ws.lookAt(jl,ma,this.up),this.quaternion.setFromRotationMatrix(ws),s&&(ws.extractRotation(s.matrixWorld),lo.setFromRotationMatrix(ws),this.quaternion.premultiply(lo.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ve("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(bp),co.child=t,this.dispatchEvent(co),co.child=null):ve("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Rx),sd.child=t,this.dispatchEvent(sd),sd.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ws.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ws.multiply(t.parent.matrixWorld)),t.applyMatrix4(ws),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(bp),co.child=t,this.dispatchEvent(co),co.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ma,t,wx),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ma,Ax,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Qn.DEFAULT_UP=new C(0,1,0);Qn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Qn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var se=class extends Qn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Cx={type:"move"},Lo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new se,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new se,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new se,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,n),p=this._getHandJoint(c,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;c.inputState.pinching&&d>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Cx)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new se;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Rm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},rr={h:0,s:0,l:0},tc={h:0,s:0,l:0};function rd(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var le=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=On){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ge.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Ge.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ge.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Ge.workingColorSpace){if(t=tf(t,1),e=Ue(e,0,1),n=Ue(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=rd(o,r,t+1/3),this.g=rd(o,r,t),this.b=rd(o,r,t-1/3)}return Ge.colorSpaceToWorking(this,s),this}setStyle(t,e=On){function n(r){r!==void 0&&parseFloat(r)<1&&_e("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:_e("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);_e("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=On){let n=Rm[t.toLowerCase()];return n!==void 0?this.setHex(n,e):_e("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ns(t.r),this.g=Ns(t.g),this.b=Ns(t.b),this}copyLinearToSRGB(t){return this.r=To(t.r),this.g=To(t.g),this.b=To(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=On){return Ge.workingToColorSpace(ii.copy(this),t),Math.round(Ue(ii.r*255,0,255))*65536+Math.round(Ue(ii.g*255,0,255))*256+Math.round(Ue(ii.b*255,0,255))}getHexString(t=On){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ge.workingColorSpace){Ge.workingToColorSpace(ii.copy(this),e);let n=ii.r,s=ii.g,r=ii.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Ge.workingColorSpace){return Ge.workingToColorSpace(ii.copy(this),e),t.r=ii.r,t.g=ii.g,t.b=ii.b,t}getStyle(t=On){Ge.workingToColorSpace(ii.copy(this),t);let e=ii.r,n=ii.g,s=ii.b;return t!==On?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(rr),this.setHSL(rr.h+t,rr.s+e,rr.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(rr),t.getHSL(tc);let n=wa(rr.h,tc.h,e),s=wa(rr.s,tc.s,e),r=wa(rr.l,tc.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ii=new le;le.NAMES=Rm;var ji=class extends Qn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Qi,this.environmentIntensity=1,this.environmentRotation=new Qi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},$i=new C,As=new C,od=new C,Rs=new C,ho=new C,uo=new C,Ep=new C,ad=new C,ld=new C,cd=new C,hd=new _n,ud=new _n,dd=new _n,Ps=class i{constructor(t=new C,e=new C,n=new C){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),$i.subVectors(t,e),s.cross($i);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){$i.subVectors(s,e),As.subVectors(n,e),od.subVectors(t,e);let o=$i.dot($i),a=$i.dot(As),l=$i.dot(od),c=As.dot(As),h=As.dot(od),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,m=(o*h-a*l)*d;return r.set(1-f-m,m,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Rs)===null?!1:Rs.x>=0&&Rs.y>=0&&Rs.x+Rs.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Rs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Rs.x),l.addScaledVector(o,Rs.y),l.addScaledVector(a,Rs.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return hd.setScalar(0),ud.setScalar(0),dd.setScalar(0),hd.fromBufferAttribute(t,e),ud.fromBufferAttribute(t,n),dd.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(hd,r.x),o.addScaledVector(ud,r.y),o.addScaledVector(dd,r.z),o}static isFrontFacing(t,e,n,s){return $i.subVectors(n,e),As.subVectors(t,e),$i.cross(As).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return $i.subVectors(this.c,this.b),As.subVectors(this.a,this.b),$i.cross(As).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;ho.subVectors(s,n),uo.subVectors(r,n),ad.subVectors(t,n);let l=ho.dot(ad),c=uo.dot(ad);if(l<=0&&c<=0)return e.copy(n);ld.subVectors(t,s);let h=ho.dot(ld),u=uo.dot(ld);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(ho,o);cd.subVectors(t,r);let f=ho.dot(cd),m=uo.dot(cd);if(m>=0&&f<=m)return e.copy(r);let x=f*c-l*m;if(x<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(n).addScaledVector(uo,a);let g=h*m-f*u;if(g<=0&&u-h>=0&&f-m>=0)return Ep.subVectors(r,s),a=(u-h)/(u-h+(f-m)),e.copy(s).addScaledVector(Ep,a);let p=1/(g+x+d);return o=x*p,a=d*p,e.copy(n).addScaledVector(ho,o).addScaledVector(uo,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},jn=class{constructor(t=new C(1/0,1/0,1/0),e=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ji.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ji.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ji.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ji):Ji.fromBufferAttribute(r,o),Ji.applyMatrix4(t.matrixWorld),this.expandByPoint(Ji);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ec.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ec.copy(n.boundingBox)),ec.applyMatrix4(t.matrixWorld),this.union(ec)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ji),Ji.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ga),nc.subVectors(this.max,ga),fo.subVectors(t.a,ga),po.subVectors(t.b,ga),mo.subVectors(t.c,ga),or.subVectors(po,fo),ar.subVectors(mo,po),Ur.subVectors(fo,mo);let e=[0,-or.z,or.y,0,-ar.z,ar.y,0,-Ur.z,Ur.y,or.z,0,-or.x,ar.z,0,-ar.x,Ur.z,0,-Ur.x,-or.y,or.x,0,-ar.y,ar.x,0,-Ur.y,Ur.x,0];return!fd(e,fo,po,mo,nc)||(e=[1,0,0,0,1,0,0,0,1],!fd(e,fo,po,mo,nc))?!1:(ic.crossVectors(or,ar),e=[ic.x,ic.y,ic.z],fd(e,fo,po,mo,nc))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ji).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ji).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Cs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Cs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Cs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Cs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Cs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Cs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Cs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Cs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Cs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Cs=[new C,new C,new C,new C,new C,new C,new C,new C],Ji=new C,ec=new jn,fo=new C,po=new C,mo=new C,or=new C,ar=new C,Ur=new C,ga=new C,nc=new C,ic=new C,Fr=new C;function fd(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Fr.fromArray(i,r);let a=s.x*Math.abs(Fr.x)+s.y*Math.abs(Fr.y)+s.z*Math.abs(Fr.z),l=t.dot(Fr),c=e.dot(Fr),h=n.dot(Fr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Ls=Ix();function Ix(){let i=new ArrayBuffer(4),t=new Float32Array(i),e=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function Px(i){Math.abs(i)>65504&&_e("DataUtils.toHalfFloat(): Value out of range."),i=Ue(i,-65504,65504),Ls.floatView[0]=i;let t=Ls.uint32View[0],e=t>>23&511;return Ls.baseTable[e]+((t&8388607)>>Ls.shiftTable[e])}function Lx(i){let t=i>>10;return Ls.uint32View[0]=Ls.mantissaTable[Ls.offsetTable[t]+(i&1023)]+Ls.exponentTable[t],Ls.floatView[0]}var Na=class{static toHalfFloat(t){return Px(t)}static fromHalfFloat(t){return Lx(t)}},Un=new C,sc=new _t,Dx=0,sn=class extends ds{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Dx++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Qd,this.updateRanges=[],this.gpuType=Mi,this.version=0,this._normalizationScale=t!==void 0?$h(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)sc.fromBufferAttribute(this,e),sc.applyMatrix3(t),this.setXY(e,sc.x,sc.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Un.fromBufferAttribute(this,e),Un.applyMatrix3(t),this.setXYZ(e,Un.x,Un.y,Un.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Un.fromBufferAttribute(this,e),Un.applyMatrix4(t),this.setXYZ(e,Un.x,Un.y,Un.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Un.fromBufferAttribute(this,e),Un.applyNormalMatrix(t),this.setXYZ(e,Un.x,Un.y,Un.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Un.fromBufferAttribute(this,e),Un.transformDirection(t),this.setXYZ(e,Un.x,Un.y,Un.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):nf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):sf(t,this.array)}};var Ua=class extends sn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Fa=class extends sn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ge=class extends sn{constructor(t,e,n){super(new Float32Array(t),e,n)}},Nx=new jn,xa=new C,pd=new C,hr=class{constructor(t=new C,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Nx.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;xa.subVectors(t,this.center);let e=xa.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(xa,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(pd.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(xa.copy(t.center).add(pd)),this.expandByPoint(xa.copy(t.center).sub(pd))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Ux=0,Oi=new he,md=new Qn,go=new C,Ri=new jn,_a=new jn,qn=new C,We=class i extends ds{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ux++}),this.uuid=$s(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ix(t)?Fa:Ua)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ae().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Oi.makeRotationFromQuaternion(t),this.applyMatrix4(Oi),this}rotateX(t){return Oi.makeRotationX(t),this.applyMatrix4(Oi),this}rotateY(t){return Oi.makeRotationY(t),this.applyMatrix4(Oi),this}rotateZ(t){return Oi.makeRotationZ(t),this.applyMatrix4(Oi),this}translate(t,e,n){return Oi.makeTranslation(t,e,n),this.applyMatrix4(Oi),this}scale(t,e,n){return Oi.makeScale(t,e,n),this.applyMatrix4(Oi),this}lookAt(t){return md.lookAt(t),md.updateMatrix(),this.applyMatrix4(md.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(go).negate(),this.translate(go.x,go.y,go.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ge(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&_e("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new jn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ve("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Ri.setFromBufferAttribute(r),this.morphTargetsRelative?(qn.addVectors(this.boundingBox.min,Ri.min),this.boundingBox.expandByPoint(qn),qn.addVectors(this.boundingBox.max,Ri.max),this.boundingBox.expandByPoint(qn)):(this.boundingBox.expandByPoint(Ri.min),this.boundingBox.expandByPoint(Ri.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ve('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hr);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ve("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(t){let n=this.boundingSphere.center;if(Ri.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];_a.setFromBufferAttribute(a),this.morphTargetsRelative?(qn.addVectors(Ri.min,_a.min),Ri.expandByPoint(qn),qn.addVectors(Ri.max,_a.max),Ri.expandByPoint(qn)):(Ri.expandByPoint(_a.min),Ri.expandByPoint(_a.max))}Ri.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)qn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(qn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)qn.fromBufferAttribute(a,c),l&&(go.fromBufferAttribute(t,c),qn.add(go)),s=Math.max(s,n.distanceToSquared(qn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ve('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ve("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new sn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)a[P]=new C,l[P]=new C;let h=new C,u=new C,d=new C,f=new _t,m=new _t,x=new _t,g=new C,p=new C;function y(P,R,b){c[P]=c[R]=c[b]=1,h.fromBufferAttribute(n,P),u.fromBufferAttribute(n,R),d.fromBufferAttribute(n,b),f.fromBufferAttribute(r,P),m.fromBufferAttribute(r,R),x.fromBufferAttribute(r,b),u.sub(h),d.sub(h),m.sub(f),x.sub(f);let D=1/(m.x*x.y-x.x*m.y);isFinite(D)&&(g.copy(u).multiplyScalar(x.y).addScaledVector(d,-m.y).multiplyScalar(D),p.copy(d).multiplyScalar(m.x).addScaledVector(u,-x.x).multiplyScalar(D),a[P].add(g),a[R].add(g),a[b].add(g),l[P].add(p),l[R].add(p),l[b].add(p))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let P=0,R=S.length;P<R;++P){let b=S[P],D=b.start,B=b.count;for(let L=D,V=D+B;L<V;L+=3)y(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let M=new C,T=new C,v=new C,_=new C;function E(P){v.fromBufferAttribute(s,P),_.copy(v);let R=a[P];M.copy(R),M.sub(v.multiplyScalar(v.dot(R))).normalize(),T.crossVectors(_,R);let D=T.dot(l[P])<0?-1:1;o.setXYZW(P,M.x,M.y,M.z,D)}for(let P=0,R=n.count;P<R;++P)c[P]&&E(P);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new sn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new C,r=new C,o=new C,a=new C,l=new C,c=new C,h=new C,u=new C;if(t)for(let d=0,f=t.count;d<f;d+=3){let m=t.getX(d+0),x=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)qn.fromBufferAttribute(t,e),qn.normalize(),t.setXYZ(e,qn.x,qn.y,qn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,m=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*h;for(let p=0;p<h;p++)d[m++]=c[f++]}return new sn(d,h,u)}if(this.index===null)return _e("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ba=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Qd,this.updateRanges=[],this.version=0,this.uuid=$s()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Tp(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Tp(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Tp(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=$s()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var fi=new C,Do=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?$h(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)fi.fromBufferAttribute(this,e),fi.applyMatrix4(t),this.setXYZ(e,fi.x,fi.y,fi.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)fi.fromBufferAttribute(this,e),fi.applyNormalMatrix(t),this.setXYZ(e,fi.x,fi.y,fi.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)fi.fromBufferAttribute(this,e),fi.transformDirection(t),this.setXYZ(e,fi.x,fi.y,fi.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){La("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new sn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){La("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):nf(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):sf(t,this.data.array)}},gd=new C,Fx=new C,Bx=new Ae,Ki=class{constructor(t=new C(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=gd.subVectors(n,e).cross(Fx.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(gd),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Bx.getNormalMatrix(t),s=this.coplanarPoint(gd).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Ox=0,Ci=class extends ds{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ox++}),this.uuid=$s(),this.name="",this.type="Material",this.blending=xr,this.side=ts,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=zd,this.blendDst=kd,this.blendEquation=qs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new le(0,0,0),this.blendAlpha=0,this.depthFunc=wo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=_m,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Tc,this.stencilZFail=Tc,this.stencilZPass=Tc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){_e(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){_e(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new le().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Ki().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new _t().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new _t().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Fs=class extends Ci{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new le(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},xo,ya=new C,_o=new C,yo=new C,vo=new _t,va=new _t,Cm=new he,rc=new C,Ma=new C,oc=new C,wp=new _t,xd=new _t,Ap=new _t,fs=class extends Qn{constructor(t=new Fs){if(super(),this.isSprite=!0,this.type="Sprite",xo===void 0){xo=new We;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ba(e,5);xo.setIndex([0,1,2,0,2,3]),xo.setAttribute("position",new Do(n,3,0,!1)),xo.setAttribute("uv",new Do(n,2,3,!1))}this.geometry=xo,this.material=t,this.center=new _t(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&ve('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),_o.setFromMatrixScale(this.matrixWorld),Cm.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),yo.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&_o.multiplyScalar(-yo.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;ac(rc.set(-.5,-.5,0),yo,o,_o,s,r),ac(Ma.set(.5,-.5,0),yo,o,_o,s,r),ac(oc.set(.5,.5,0),yo,o,_o,s,r),wp.set(0,0),xd.set(1,0),Ap.set(1,1);let a=t.ray.intersectTriangle(rc,Ma,oc,!1,ya);if(a===null&&(ac(Ma.set(-.5,.5,0),yo,o,_o,s,r),xd.set(0,1),a=t.ray.intersectTriangle(rc,oc,Ma,!1,ya),a===null))return;let l=t.ray.origin.distanceTo(ya);l<t.near||l>t.far||e.push({distance:l,point:ya.clone(),uv:Ps.getInterpolation(ya,rc,Ma,oc,wp,xd,Ap,new _t),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function ac(i,t,e,n,s,r){vo.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(va.x=r*vo.x-s*vo.y,va.y=s*vo.x+r*vo.y):va.copy(vo),i.copy(t),i.x+=va.x,i.y+=va.y,i.applyMatrix4(Cm)}var Is=new C,_d=new C,lc=new C,cc=new C,Oa=class{constructor(t=new C,e=new C(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Is)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Is.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Is.copy(this.origin).addScaledVector(this.direction,e),Is.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){_d.copy(t).add(e).multiplyScalar(.5),lc.copy(e).sub(t).normalize(),cc.copy(this.origin).sub(_d);let r=t.distanceTo(e)*.5,o=-this.direction.dot(lc),a=cc.dot(this.direction),l=-cc.dot(lc),c=cc.lengthSq(),h=Math.abs(1-o*o),u,d,f,m;if(h>0)if(u=o*l-a,d=o*a-l,m=r*h,u>=0)if(d>=-m)if(d<=m){let x=1/h;u*=x,d*=x,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(_d).addScaledVector(lc,d),f}intersectSphere(t,e){if(t.radius<0)return null;Is.subVectors(t.center,this.origin);let n=Is.dot(this.direction),s=Is.dot(Is)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Is)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=t.x-o.x,d=t.y-o.y,f=t.z-o.z,m=e.x-o.x,x=e.y-o.y,g=e.z-o.z,p=n.x-o.x,y=n.y-o.y,S=n.z-o.z,M=Math.abs(l),T=Math.abs(c),v=Math.abs(h),_,E,P,R,b,D,B,L,V,et,O,K;if(M>=T&&M>=v?(P=l,D=u,V=m,K=p,l>=0?(_=c,E=h,R=d,b=f,B=x,L=g,et=y,O=S):(_=h,E=c,R=f,b=d,B=g,L=x,et=S,O=y)):T>=v?(P=c,D=d,V=x,K=y,c>=0?(_=h,E=l,R=f,b=u,B=g,L=m,et=S,O=p):(_=l,E=h,R=u,b=f,B=m,L=g,et=p,O=S)):(P=h,D=f,V=g,K=S,h>=0?(_=l,E=c,R=u,b=d,B=m,L=x,et=p,O=y):(_=c,E=l,R=d,b=u,B=x,L=m,et=y,O=p)),P===0)return null;let W=_/P,$=E/P,J=1/P,dt=R-W*D,nt=b-$*D,z=B-W*V,ut=L-$*V,yt=et-W*K,It=O-$*K,vt=yt*ut-It*z,Bt=dt*It-nt*yt,Jt=z*nt-ut*dt;if(s){if(vt<0||Bt<0||Jt<0)return null}else if((vt<0||Bt<0||Jt<0)&&(vt>0||Bt>0||Jt>0))return null;let Tt=vt+Bt+Jt;if(Tt===0)return null;let ee=J*(vt*D+Bt*V+Jt*K);return(Tt>0?ee<0:ee>0)?null:this.at(ee/Tt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ii=class extends Ci{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qi,this.combine=Hd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Rp=new he,Br=new Oa,hc=new hr,Cp=new C,uc=new C,dc=new C,fc=new C,yd=new C,pc=new C,Ip=new C,mc=new C,Te=class extends Qn{constructor(t=new We,e=new Ii){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){pc.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(yd.fromBufferAttribute(u,t),o?pc.addScaledVector(yd,h):pc.addScaledVector(yd.sub(e),h))}e.add(pc)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),hc.copy(n.boundingSphere),hc.applyMatrix4(r),Br.copy(t.ray).recast(t.near),!(hc.containsPoint(Br.origin)===!1&&(Br.intersectSphere(hc,Cp)===null||Br.origin.distanceToSquared(Cp)>(t.far-t.near)**2))&&(Rp.copy(r).invert(),Br.copy(t.ray).applyMatrix4(Rp),!(n.boundingBox!==null&&Br.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Br)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){let g=d[m],p=o[g.materialIndex],y=Math.max(g.start,f.start),S=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let M=y,T=S;M<T;M+=3){let v=a.getX(M),_=a.getX(M+1),E=a.getX(M+2);s=gc(this,p,t,n,c,h,u,v,_,E),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let y=a.getX(g),S=a.getX(g+1),M=a.getX(g+2);s=gc(this,o,t,n,c,h,u,y,S,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){let g=d[m],p=o[g.materialIndex],y=Math.max(g.start,f.start),S=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let M=y,T=S;M<T;M+=3){let v=M,_=M+1,E=M+2;s=gc(this,p,t,n,c,h,u,v,_,E),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let y=g,S=g+1,M=g+2;s=gc(this,o,t,n,c,h,u,y,S,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function zx(i,t,e,n,s,r,o,a){let l;if(t.side===$n?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===ts,a),l===null)return null;mc.copy(a),mc.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(mc);return c<e.near||c>e.far?null:{distance:c,point:mc.clone(),object:i}}function gc(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,uc),i.getVertexPosition(l,dc),i.getVertexPosition(c,fc);let h=zx(i,t,e,n,uc,dc,fc,Ip);if(h){let u=new C;Ps.getBarycoord(Ip,uc,dc,fc,u),s&&(h.uv=Ps.getInterpolatedAttribute(s,a,l,c,u,new _t)),r&&(h.uv1=Ps.getInterpolatedAttribute(r,a,l,c,u,new _t)),o&&(h.normal=Ps.getInterpolatedAttribute(o,a,l,c,u,new C),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new C,materialIndex:0};Ps.getNormal(uc,dc,fc,d.normal),h.face=d,h.barycoord=u}return h}var Bs=class extends ri{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Yn,h=Yn,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ki=class extends sn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Mo=new he,Pp=new he,xc=[],Lp=new jn,kx=new he,Sa=new Te,ba=new hr,Os=class extends Te{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ki(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,kx)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new jn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Mo),Lp.copy(t.boundingBox).applyMatrix4(Mo),this.boundingBox.union(Lp)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new hr),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Mo),ba.copy(t.boundingSphere).applyMatrix4(Mo),this.boundingSphere.union(ba)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Sa.geometry=this.geometry,Sa.material=this.material,Sa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ba.copy(this.boundingSphere),ba.applyMatrix4(n),t.ray.intersectsSphere(ba)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Mo),Pp.multiplyMatrices(n,Mo),Sa.matrixWorld=Pp,Sa.raycast(t,xc);for(let o=0,a=xc.length;o<a;o++){let l=xc[o];l.instanceId=r,l.object=this,e.push(l)}xc.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new ki(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Bs(new Float32Array(s*this.count),s,this.count,ph,Mi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Or=new hr,Hx=new _t(.5,.5),_c=new C,ur=class{constructor(t=new Ki,e=new Ki,n=new Ki,s=new Ki,r=new Ki,o=new Ki){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=zi,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],m=r[8],x=r[9],g=r[10],p=r[11],y=r[12],S=r[13],M=r[14],T=r[15];if(s[0].setComponents(c-o,f-h,p-m,T-y).normalize(),s[1].setComponents(c+o,f+h,p+m,T+y).normalize(),s[2].setComponents(c+a,f+u,p+x,T+S).normalize(),s[3].setComponents(c-a,f-u,p-x,T-S).normalize(),n)s[4].setComponents(l,d,g,M).normalize(),s[5].setComponents(c-l,f-d,p-g,T-M).normalize();else if(s[4].setComponents(c-l,f-d,p-g,T-M).normalize(),e===zi)s[5].setComponents(c+l,f+d,p+g,T+M).normalize();else if(e===Ao)s[5].setComponents(l,d,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Or.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Or.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Or)}intersectsSprite(t){Or.center.set(0,0,0);let e=Hx.distanceTo(t.center);return Or.radius=.7071067811865476+e,Or.applyMatrix4(t.matrixWorld),this.intersectsSphere(Or)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(_c.x=s.normal.x>0?t.max.x:t.min.x,_c.y=s.normal.y>0?t.max.y:t.min.y,_c.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(_c)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Dp=new he,zc=class i{constructor(){this.coordinateSystem=zi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Dp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ur),n[s].setFromProjectionMatrix(Dp,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ur),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var No=class extends ri{constructor(t=[],e,n,s,r,o,a,l,c,h,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isCompressedTexture=!0,this.image={width:e,height:n},this.mipmaps=t,this.flipY=!1,this.generateMipmaps=!1}};var za=class extends ri{constructor(t=[],e=gs,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},kr=class extends ri{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var zs=class extends ri{constructor(t,e,n=es,s,r,o,a=Yn,l=Yn,c,h=Us,u=1){if(h!==Us&&h!==Ys)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Io(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ka=class extends zs{constructor(t,e=es,n=gs,s,r,o=Yn,a=Yn,l,c=Us){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ha=class extends ri{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ks=class i extends We{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,s,o,2),m("x","z","y",1,-1,t,n,-e,s,o,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ge(c,3)),this.setAttribute("normal",new ge(h,3)),this.setAttribute("uv",new ge(u,2));function m(x,g,p,y,S,M,T,v,_,E,P){let R=M/_,b=T/E,D=M/2,B=T/2,L=v/2,V=_+1,et=E+1,O=0,K=0,W=new C;for(let $=0;$<et;$++){let J=$*b-B;for(let dt=0;dt<V;dt++){let nt=dt*R-D;W[x]=nt*y,W[g]=J*S,W[p]=L,c.push(W.x,W.y,W.z),W[x]=0,W[g]=0,W[p]=v>0?1:-1,h.push(W.x,W.y,W.z),u.push(dt/_),u.push(1-$/E),O+=1}}for(let $=0;$<E;$++)for(let J=0;J<_;J++){let dt=d+J+V*$,nt=d+J+V*($+1),z=d+(J+1)+V*($+1),ut=d+(J+1)+V*$;l.push(dt,nt,ut),l.push(nt,z,ut),K+=6}a.addGroup(f,K,P),f+=K,d+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Uo=class i extends We{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=e/2,u=Math.PI/2*t,d=e,f=2*u+d,m=n*2+r,x=s+1,g=new C,p=new C;for(let y=0;y<=m;y++){let S=0,M=0,T=0,v=0;if(y<=n){let P=y/n,R=P*Math.PI/2;M=-h-t*Math.cos(R),T=t*Math.sin(R),v=-t*Math.cos(R),S=P*u}else if(y<=n+r){let P=(y-n)/r;M=-h+P*e,T=t,v=0,S=u+P*d}else{let P=(y-n-r)/n,R=P*Math.PI/2;M=h+t*Math.sin(R),T=t*Math.cos(R),v=t*Math.sin(R),S=u+d+P*u}let _=Math.max(0,Math.min(1,S/f)),E=0;y===0?E=.5/s:y===m&&(E=-.5/s);for(let P=0;P<=s;P++){let R=P/s,b=R*Math.PI*2,D=Math.sin(b),B=Math.cos(b);p.x=-T*B,p.y=M,p.z=T*D,a.push(p.x,p.y,p.z),g.set(-T*B,v,T*D),g.normalize(),l.push(g.x,g.y,g.z),c.push(R+E,_)}if(y>0){let P=(y-1)*x;for(let R=0;R<s;R++){let b=P+R,D=P+R+1,B=y*x+R,L=y*x+R+1;o.push(b,D,B),o.push(D,L,B)}}}this.setIndex(o),this.setAttribute("position",new ge(a,3)),this.setAttribute("normal",new ge(l,3)),this.setAttribute("uv",new ge(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Fo=class i extends We{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new C,h=new _t;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=n+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ge(o,3)),this.setAttribute("normal",new ge(a,3)),this.setAttribute("uv",new ge(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Qe=class i extends We{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],m=0,x=[],g=n/2,p=0;y(),o===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new ge(u,3)),this.setAttribute("normal",new ge(d,3)),this.setAttribute("uv",new ge(f,2));function y(){let M=new C,T=new C,v=0,_=(e-t)/n;for(let E=0;E<=r;E++){let P=[],R=E/r,b=R*(e-t)+t;for(let D=0;D<=s;D++){let B=D/s,L=B*l+a,V=Math.sin(L),et=Math.cos(L);T.x=b*V,T.y=-R*n+g,T.z=b*et,u.push(T.x,T.y,T.z),M.set(V,_,et).normalize(),d.push(M.x,M.y,M.z),f.push(B,1-R),P.push(m++)}x.push(P)}for(let E=0;E<s;E++)for(let P=0;P<r;P++){let R=x[P][E],b=x[P+1][E],D=x[P+1][E+1],B=x[P][E+1];(t>0||P!==0)&&(h.push(R,b,B),v+=3),(e>0||P!==r-1)&&(h.push(b,D,B),v+=3)}c.addGroup(p,v,0),p+=v}function S(M){let T=m,v=new _t,_=new C,E=0,P=M===!0?t:e,R=M===!0?1:-1;for(let D=1;D<=s;D++)u.push(0,g*R,0),d.push(0,R,0),f.push(.5,.5),m++;let b=m;for(let D=0;D<=s;D++){let L=D/s*l+a,V=Math.cos(L),et=Math.sin(L);_.x=P*et,_.y=g*R,_.z=P*V,u.push(_.x,_.y,_.z),d.push(0,R,0),v.x=V*.5+.5,v.y=et*.5*R+.5,f.push(v.x,v.y),m++}for(let D=0;D<s;D++){let B=T+D,L=b+D;M===!0?h.push(L,L+1,B):h.push(L+1,L,B),E+=3}c.addGroup(p,E,M===!0?1:2),p+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ga=class i extends Qe{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Pi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){_e("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new _t:new C);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new C,s=[],r=[],o=[],a=new C,l=new he;for(let f=0;f<=t;f++){let m=f/t;s[f]=this.getTangentAt(m,new C)}r[0]=new C,o[0]=new C;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(Ue(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,m))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Ue(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],f*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Bo=class extends Pi{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new _t){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},kc=class extends Bo{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function rf(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Np=new C,Up=new C,vd=new rf,Md=new rf,Sd=new rf,Hi=class extends Pi{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new C){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Up.subVectors(s[0],s[1]).add(s[0]),c=Up);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Np.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Np),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),vd.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,m,x,g),Md.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,m,x,g),Sd.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,m,x,g)}else this.curveType==="catmullrom"&&(vd.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Md.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Sd.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(vd.calc(l),Md.calc(l),Sd.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new C().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Fp(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function Gx(i,t){let e=1-i;return e*e*t}function Vx(i,t){return 2*(1-i)*i*t}function Wx(i,t){return i*i*t}function Aa(i,t,e,n){return Gx(i,t)+Vx(i,e)+Wx(i,n)}function Xx(i,t){let e=1-i;return e*e*e*t}function qx(i,t){let e=1-i;return 3*e*e*i*t}function Yx(i,t){return 3*(1-i)*i*i*t}function Zx(i,t){return i*i*i*t}function Ra(i,t,e,n,s){return Xx(i,t)+qx(i,e)+Yx(i,n)+Zx(i,s)}var Va=class extends Pi{constructor(t=new _t,e=new _t,n=new _t,s=new _t){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new _t){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ra(t,s.x,r.x,o.x,a.x),Ra(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Hc=class extends Pi{constructor(t=new C,e=new C,n=new C,s=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new C){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ra(t,s.x,r.x,o.x,a.x),Ra(t,s.y,r.y,o.y,a.y),Ra(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Wa=class extends Pi{constructor(t=new _t,e=new _t){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new _t){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new _t){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Gc=class extends Pi{constructor(t=new C,e=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new C){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new C){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Xa=class extends Pi{constructor(t=new _t,e=new _t,n=new _t){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new _t){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Aa(t,s.x,r.x,o.x),Aa(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},qa=class extends Pi{constructor(t=new C,e=new C,n=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new C){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Aa(t,s.x,r.x,o.x),Aa(t,s.y,r.y,o.y),Aa(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ya=class extends Pi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new _t){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Fp(a,l.x,c.x,h.x,u.x),Fp(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new _t().fromArray(s))}return this}},Vc=Object.freeze({__proto__:null,ArcCurve:kc,CatmullRomCurve3:Hi,CubicBezierCurve:Va,CubicBezierCurve3:Hc,EllipseCurve:Bo,LineCurve:Wa,LineCurve3:Gc,QuadraticBezierCurve:Xa,QuadraticBezierCurve3:qa,SplineCurve:Ya}),Wc=class extends Pi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Vc[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Vc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},dr=class extends Wc{constructor(t){super(),this.type="Path",this.currentPoint=new _t,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Wa(this.currentPoint.clone(),new _t(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Xa(this.currentPoint.clone(),new _t(t,e),new _t(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Va(this.currentPoint.clone(),new _t(t,e),new _t(n,s),new _t(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Ya(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new Bo(t,e,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},fr=class extends dr{constructor(t){super(t),this.uuid=$s(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new dr().fromJSON(s))}return this}};function $x(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Im(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=t_(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let h=a,u=l;for(let d=e;d<s;d+=e){let f=i[d],m=i[d+1];f<a&&(a=f),m<l&&(l=m),f>h&&(h=f),m>u&&(u=m)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return Za(r,o,e,a,l,c,0),o}function Im(i,t,e,n,s){let r;if(s===u_(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Bp(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Bp(o/n|0,i[o],i[o+1],r);return r&&Oo(r,r.next)&&(Ja(r),r=r.next),r}function Hr(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Oo(e,e.next)||Sn(e.prev,e,e.next)===0)){if(Ja(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Za(i,t,e,n,s,r,o){if(!i)return;!o&&r&&r_(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Kx(i,n,s,r):Jx(i)){t.push(l.i,i.i,c.i),Ja(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Qx(Hr(i),t),Za(i,t,e,n,s,r,2)):o===2&&jx(i,t,e,n,s,r):Za(Hr(i),t,e,n,s,r,1);break}}}function Jx(i){let t=i.prev,e=i,n=i.next;if(Sn(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),u=Math.min(a,l,c),d=Math.max(s,r,o),f=Math.max(a,l,c),m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=f&&Ea(s,a,r,l,o,c,m.x,m.y)&&Sn(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Kx(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Sn(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,d=o.y,f=Math.min(a,l,c),m=Math.min(h,u,d),x=Math.max(a,l,c),g=Math.max(h,u,d),p=Rd(f,m,t,e,n),y=Rd(x,g,t,e,n),S=i.prevZ,M=i.nextZ;for(;S&&S.z>=p&&M&&M.z<=y;){if(S.x>=f&&S.x<=x&&S.y>=m&&S.y<=g&&S!==s&&S!==o&&Ea(a,h,l,u,c,d,S.x,S.y)&&Sn(S.prev,S,S.next)>=0||(S=S.prevZ,M.x>=f&&M.x<=x&&M.y>=m&&M.y<=g&&M!==s&&M!==o&&Ea(a,h,l,u,c,d,M.x,M.y)&&Sn(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;S&&S.z>=p;){if(S.x>=f&&S.x<=x&&S.y>=m&&S.y<=g&&S!==s&&S!==o&&Ea(a,h,l,u,c,d,S.x,S.y)&&Sn(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;M&&M.z<=y;){if(M.x>=f&&M.x<=x&&M.y>=m&&M.y<=g&&M!==s&&M!==o&&Ea(a,h,l,u,c,d,M.x,M.y)&&Sn(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Qx(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Oo(n,s)&&Lm(n,e,e.next,s)&&$a(n,s)&&$a(s,n)&&(t.push(n.i,e.i,s.i),Ja(e),Ja(e.next),e=i=s),e=e.next}while(e!==i);return Hr(e)}function jx(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&l_(o,a)){let l=Dm(o,a);o=Hr(o,o.next),l=Hr(l,l.next),Za(o,t,e,n,s,r,0),Za(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function t_(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=Im(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(a_(c))}s.sort(e_);for(let r=0;r<s.length;r++)e=n_(s[r],e);return e}function e_(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function n_(i,t){let e=i_(i,t);if(!e)return t;let n=Dm(e,i);return Hr(n,n.next),Hr(e,e.next)}function i_(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(Oo(i,e))return e;do{if(Oo(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Pm(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);$a(e,i)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&s_(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function s_(i,t){return Sn(i.prev,i,t.prev)<0&&Sn(t.next,i,i.next)<0}function r_(i,t,e,n){let s=i;do s.z===0&&(s.z=Rd(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,o_(s)}function o_(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Rd(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function a_(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Pm(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Ea(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&Pm(i,t,e,n,s,r,o,a)}function l_(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!c_(i,t)&&($a(i,t)&&$a(t,i)&&h_(i,t)&&(Sn(i.prev,i,t.prev)||Sn(i,t.prev,t))||Oo(i,t)&&Sn(i.prev,i,i.next)>0&&Sn(t.prev,t,t.next)>0)}function Sn(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Oo(i,t){return i.x===t.x&&i.y===t.y}function Lm(i,t,e,n){let s=vc(Sn(i,t,e)),r=vc(Sn(i,t,n)),o=vc(Sn(e,n,i)),a=vc(Sn(e,n,t));return!!(s!==r&&o!==a||s===0&&yc(i,e,t)||r===0&&yc(i,n,t)||o===0&&yc(e,i,n)||a===0&&yc(e,t,n))}function yc(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function vc(i){return i>0?1:i<0?-1:0}function c_(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Lm(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function $a(i,t){return Sn(i.prev,i,i.next)<0?Sn(i,t,i.next)>=0&&Sn(i,i.prev,t)>=0:Sn(i,t,i.prev)<0||Sn(i,i.next,t)<0}function h_(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Dm(i,t){let e=Cd(i.i,i.x,i.y),n=Cd(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Bp(i,t,e,n){let s=Cd(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ja(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Cd(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function u_(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Id=class{static triangulate(t,e,n=2){return $x(t,e,n)}},Ds=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Op(t),zp(n,t);let o=t.length;e.forEach(Op);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,zp(n,e[l]);let a=Id.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Op(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function zp(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Gr=class i extends We{constructor(t=new fr([new _t(.5,.5),new _t(-.5,.5),new _t(-.5,-.5),new _t(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new ge(s,3)),this.setAttribute("uv",new ge(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:d_,S,M=!1,T,v,_,E;if(p){S=p.getSpacedPoints(h),M=!0,d=!1;let at=p.isCatmullRomCurve3?p.closed:!1;T=p.computeFrenetFrames(h,at),v=new C,_=new C,E=new C}d||(g=0,f=0,m=0,x=0);let P=a.extractPoints(c),R=P.shape,b=P.holes;if(!Ds.isClockWise(R)){R=R.reverse();for(let at=0,St=b.length;at<St;at++){let wt=b[at];Ds.isClockWise(wt)&&(b[at]=wt.reverse())}}function B(at){let wt=10000000000000001e-36,Lt=at[0];for(let Pt=1;Pt<=at.length;Pt++){let ce=Pt%at.length,Kt=at[ce],jt=Kt.x-Lt.x,xe=Kt.y-Lt.y,be=jt*jt+xe*xe,U=Math.max(Math.abs(Kt.x),Math.abs(Kt.y),Math.abs(Lt.x),Math.abs(Lt.y)),Ct=wt*U*U;if(be<=Ct){at.splice(ce,1),Pt--;continue}Lt=Kt}}B(R),b.forEach(B);let L=b.length,V=R;for(let at=0;at<L;at++){let St=b[at];R=R.concat(St)}function et(at,St,wt){return St||ve("ExtrudeGeometry: vec does not exist"),at.clone().addScaledVector(St,wt)}let O=R.length;function K(at,St,wt){let Lt,Pt,ce,Kt=at.x-St.x,jt=at.y-St.y,xe=wt.x-at.x,be=wt.y-at.y,U=Kt*Kt+jt*jt,Ct=Kt*be-jt*xe;if(Math.abs(Ct)>Number.EPSILON){let Mt=Math.sqrt(U),Xt=Math.sqrt(xe*xe+be*be),gt=St.x-jt/Mt,me=St.y+Kt/Mt,zt=wt.x-be/Xt,ie=wt.y+xe/Xt,I=((zt-gt)*be-(ie-me)*xe)/(Kt*be-jt*xe);Lt=gt+Kt*I-at.x,Pt=me+jt*I-at.y;let w=Lt*Lt+Pt*Pt;if(w<=2)return new _t(Lt,Pt);ce=Math.sqrt(w/2)}else{let Mt=!1;Kt>Number.EPSILON?xe>Number.EPSILON&&(Mt=!0):Kt<-Number.EPSILON?xe<-Number.EPSILON&&(Mt=!0):Math.sign(jt)===Math.sign(be)&&(Mt=!0),Mt?(Lt=-jt,Pt=Kt,ce=Math.sqrt(U)):(Lt=Kt,Pt=jt,ce=Math.sqrt(U/2))}return new _t(Lt/ce,Pt/ce)}let W=[];for(let at=0,St=V.length,wt=St-1,Lt=at+1;at<St;at++,wt++,Lt++)wt===St&&(wt=0),Lt===St&&(Lt=0),W[at]=K(V[at],V[wt],V[Lt]);let $=[],J,dt=W.concat();for(let at=0,St=L;at<St;at++){let wt=b[at];J=[];for(let Lt=0,Pt=wt.length,ce=Pt-1,Kt=Lt+1;Lt<Pt;Lt++,ce++,Kt++)ce===Pt&&(ce=0),Kt===Pt&&(Kt=0),J[Lt]=K(wt[Lt],wt[ce],wt[Kt]);$.push(J),dt=dt.concat(J)}let nt;if(g===0)nt=Ds.triangulateShape(V,b);else{let at=[],St=[];for(let wt=0;wt<g;wt++){let Lt=wt/g,Pt=f*Math.cos(Lt*Math.PI/2),ce=m*Math.sin(Lt*Math.PI/2)+x;for(let Kt=0,jt=V.length;Kt<jt;Kt++){let xe=et(V[Kt],W[Kt],ce);Bt(xe.x,xe.y,-Pt),Lt===0&&at.push(xe)}for(let Kt=0,jt=L;Kt<jt;Kt++){let xe=b[Kt];J=$[Kt];let be=[];for(let U=0,Ct=xe.length;U<Ct;U++){let Mt=et(xe[U],J[U],ce);Bt(Mt.x,Mt.y,-Pt),Lt===0&&be.push(Mt)}Lt===0&&St.push(be)}}nt=Ds.triangulateShape(at,St)}let z=nt.length,ut=m+x;for(let at=0;at<O;at++){let St=d?et(R[at],dt[at],ut):R[at];M?(_.copy(T.normals[0]).multiplyScalar(St.x),v.copy(T.binormals[0]).multiplyScalar(St.y),E.copy(S[0]).add(_).add(v),Bt(E.x,E.y,E.z)):Bt(St.x,St.y,0)}for(let at=1;at<=h;at++)for(let St=0;St<O;St++){let wt=d?et(R[St],dt[St],ut):R[St];M?(_.copy(T.normals[at]).multiplyScalar(wt.x),v.copy(T.binormals[at]).multiplyScalar(wt.y),E.copy(S[at]).add(_).add(v),Bt(E.x,E.y,E.z)):Bt(wt.x,wt.y,u/h*at)}for(let at=g-1;at>=0;at--){let St=at/g,wt=f*Math.cos(St*Math.PI/2),Lt=m*Math.sin(St*Math.PI/2)+x;for(let Pt=0,ce=V.length;Pt<ce;Pt++){let Kt=et(V[Pt],W[Pt],Lt);Bt(Kt.x,Kt.y,u+wt)}for(let Pt=0,ce=b.length;Pt<ce;Pt++){let Kt=b[Pt];J=$[Pt];for(let jt=0,xe=Kt.length;jt<xe;jt++){let be=et(Kt[jt],J[jt],Lt);M?Bt(be.x,be.y+S[h-1].y,S[h-1].x+wt):Bt(be.x,be.y,u+wt)}}}yt(),It();function yt(){let at=s.length/3;if(d){let St=0,wt=O*St;for(let Lt=0;Lt<z;Lt++){let Pt=nt[Lt];Jt(Pt[2]+wt,Pt[1]+wt,Pt[0]+wt)}St=h+g*2,wt=O*St;for(let Lt=0;Lt<z;Lt++){let Pt=nt[Lt];Jt(Pt[0]+wt,Pt[1]+wt,Pt[2]+wt)}}else{for(let St=0;St<z;St++){let wt=nt[St];Jt(wt[2],wt[1],wt[0])}for(let St=0;St<z;St++){let wt=nt[St];Jt(wt[0]+O*h,wt[1]+O*h,wt[2]+O*h)}}n.addGroup(at,s.length/3-at,0)}function It(){let at=s.length/3,St=0;vt(V,St),St+=V.length;for(let wt=0,Lt=b.length;wt<Lt;wt++){let Pt=b[wt];vt(Pt,St),St+=Pt.length}n.addGroup(at,s.length/3-at,1)}function vt(at,St){let wt=at.length;for(;--wt>=0;){let Lt=wt,Pt=wt-1;Pt<0&&(Pt=at.length-1);for(let ce=0,Kt=h+g*2;ce<Kt;ce++){let jt=O*ce,xe=O*(ce+1),be=St+Lt+jt,U=St+Pt+jt,Ct=St+Pt+xe,Mt=St+Lt+xe;Tt(be,U,Ct,Mt)}}}function Bt(at,St,wt){l.push(at),l.push(St),l.push(wt)}function Jt(at,St,wt){ee(at),ee(St),ee(wt);let Lt=s.length/3,Pt=y.generateTopUV(n,s,Lt-3,Lt-2,Lt-1);pe(Pt[0]),pe(Pt[1]),pe(Pt[2])}function Tt(at,St,wt,Lt){ee(at),ee(St),ee(Lt),ee(St),ee(wt),ee(Lt);let Pt=s.length/3,ce=y.generateSideWallUV(n,s,Pt-6,Pt-3,Pt-2,Pt-1);pe(ce[0]),pe(ce[1]),pe(ce[3]),pe(ce[1]),pe(ce[2]),pe(ce[3])}function ee(at){s.push(l[at*3+0]),s.push(l[at*3+1]),s.push(l[at*3+2])}function pe(at){r.push(at.x),r.push(at.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return f_(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Vc[s.type]().fromJSON(s)),new i(n,t.options)}},d_={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new _t(r,o),new _t(a,l),new _t(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[s*3],f=t[s*3+1],m=t[s*3+2],x=t[r*3],g=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new _t(o,1-l),new _t(c,1-u),new _t(d,1-m),new _t(x,1-p)]:[new _t(a,1-l),new _t(h,1-u),new _t(f,1-m),new _t(g,1-p)]}};function f_(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var zo=class i extends We{constructor(t=[new _t(0,-.5),new _t(.5,0),new _t(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Ue(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,u=new C,d=new _t,f=new C,m=new C,x=new C,g=0,p=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:g=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,f.x=p*1,f.y=-g,f.z=p*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:g=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,f.x=p*1,f.y=-g,f.z=p*0,m.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(m)}for(let y=0;y<=e;y++){let S=n+y*h*s,M=Math.sin(S),T=Math.cos(S);for(let v=0;v<=t.length-1;v++){u.x=t[v].x*M,u.y=t[v].y,u.z=t[v].x*T,o.push(u.x,u.y,u.z),d.x=y/e,d.y=v/(t.length-1),a.push(d.x,d.y);let _=l[3*v+0]*M,E=l[3*v+1],P=l[3*v+0]*T;c.push(_,E,P)}}for(let y=0;y<e;y++)for(let S=0;S<t.length-1;S++){let M=S+y*t.length,T=M,v=M+t.length,_=M+t.length+1,E=M+1;r.push(T,v,E),r.push(_,E,v)}this.setIndex(r),this.setAttribute("position",new ge(o,3)),this.setAttribute("uv",new ge(a,2)),this.setAttribute("normal",new ge(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Hs=class i extends We{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,d=e/l,f=[],m=[],x=[],g=[];for(let p=0;p<h;p++){let y=p*d-o;for(let S=0;S<c;S++){let M=S*u-r;m.push(M,-y,0),x.push(0,0,1),g.push(S/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<a;y++){let S=y+c*p,M=y+c*(p+1),T=y+1+c*(p+1),v=y+1+c*p;f.push(S,M,v),f.push(M,T,v)}this.setIndex(f),this.setAttribute("position",new ge(m,3)),this.setAttribute("normal",new ge(x,3)),this.setAttribute("uv",new ge(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Ka=class i extends We{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=t,d=(e-t)/s,f=new C,m=new _t;for(let x=0;x<=s;x++){for(let g=0;g<=n;g++){let p=r+g/n*o;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),m.x=(f.x/e+1)/2,m.y=(f.y/e+1)/2,h.push(m.x,m.y)}u+=d}for(let x=0;x<s;x++){let g=x*(n+1);for(let p=0;p<n;p++){let y=p+g,S=y,M=y+n+1,T=y+n+2,v=y+1;a.push(S,M,v),a.push(M,T,v)}}this.setIndex(a),this.setAttribute("position",new ge(l,3)),this.setAttribute("normal",new ge(c,3)),this.setAttribute("uv",new ge(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var yn=class i extends We{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new C,d=new C,f=[],m=[],x=[],g=[];for(let p=0;p<=n;p++){let y=[],S=p/n,M=o+S*a,T=t*Math.cos(M),v=Math.sqrt(t*t-T*T),_=0;p===0&&o===0?_=.5/e:p===n&&l===Math.PI&&(_=-.5/e);for(let E=0;E<=e;E++){let P=E/e,R=s+P*r;u.x=-v*Math.cos(R),u.y=T,u.z=v*Math.sin(R),m.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),g.push(P+_,1-S),y.push(c++)}h.push(y)}for(let p=0;p<n;p++)for(let y=0;y<e;y++){let S=h[p][y+1],M=h[p][y],T=h[p+1][y],v=h[p+1][y+1];(p!==0||o>0)&&f.push(S,M,v),(p!==n-1||l<Math.PI)&&f.push(M,T,v)}this.setIndex(f),this.setAttribute("position",new ge(m,3)),this.setAttribute("normal",new ge(x,3)),this.setAttribute("uv",new ge(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var zn=class i extends We{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=new C,f=new C,m=new C;for(let x=0;x<=n;x++){let g=o+x/n*a;for(let p=0;p<=s;p++){let y=p/s*r;f.x=(t+e*Math.cos(g))*Math.cos(y),f.y=(t+e*Math.cos(g))*Math.sin(y),f.z=e*Math.sin(g),c.push(f.x,f.y,f.z),d.x=t*Math.cos(y),d.y=t*Math.sin(y),m.subVectors(f,d).normalize(),h.push(m.x,m.y,m.z),u.push(p/s),u.push(x/n)}}for(let x=1;x<=n;x++)for(let g=1;g<=s;g++){let p=(s+1)*x+g-1,y=(s+1)*(x-1)+g-1,S=(s+1)*(x-1)+g,M=(s+1)*x+g;l.push(p,y,M),l.push(y,S,M)}this.setIndex(l),this.setAttribute("position",new ge(c,3)),this.setAttribute("normal",new ge(h,3)),this.setAttribute("uv",new ge(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Gs=class i extends We{constructor(t=new qa(new C(-1,-1,0),new C(-1,1,0),new C(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new C,l=new C,c=new _t,h=new C,u=[],d=[],f=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new ge(u,3)),this.setAttribute("normal",new ge(d,3)),this.setAttribute("uv",new ge(f,2));function x(){for(let S=0;S<e;S++)g(S);g(r===!1?e:0),y(),p()}function g(S){h=t.getPointAt(S/e,h);let M=o.normals[S],T=o.binormals[S];for(let v=0;v<=s;v++){let _=v/s*Math.PI*2,E=Math.sin(_),P=-Math.cos(_);l.x=P*M.x+E*T.x,l.y=P*M.y+E*T.y,l.z=P*M.z+E*T.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function p(){for(let S=1;S<=e;S++)for(let M=1;M<=s;M++){let T=(s+1)*(S-1)+(M-1),v=(s+1)*S+(M-1),_=(s+1)*S+M,E=(s+1)*(S-1)+M;m.push(T,v,E),m.push(v,_,E)}}function y(){for(let S=0;S<=e;S++)for(let M=0;M<=s;M++)c.x=S/e,c.y=M/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Vc[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Wr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(kp(s))s.isRenderTargetTexture?(_e("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(kp(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function oi(i){let t={};for(let e=0;e<i.length;e++){let n=Wr(i[e]);for(let s in n)t[s]=n[s]}return t}function kp(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function p_(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function of(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ge.workingColorSpace}var Js={clone:Wr,merge:oi},m_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,g_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,bn=class extends Ci{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=m_,this.fragmentShader=g_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Wr(t.uniforms),this.uniformsGroups=p_(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new le().setHex(s.value);break;case"v2":this.uniforms[n].value=new _t().fromArray(s.value);break;case"v3":this.uniforms[n].value=new C().fromArray(s.value);break;case"v4":this.uniforms[n].value=new _n().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ae().fromArray(s.value);break;case"m4":this.uniforms[n].value=new he().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ko=class extends bn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Re=class extends Ci{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new le(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Zh,this.normalScale=new _t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},kn=class extends Re{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new _t(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ue(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new le(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new le(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new le(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return zr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){zr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Xc=class extends Ci{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=gm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},qc=class extends Ci{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function So(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Mc(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var pr=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Yc=class extends pr{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Td,endingEnd:Td}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case wd:r=t,a=2*e-n;break;case Ad:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case wd:o=t,l=2*n-e;break;case Ad:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-e)/(s-e),x=m*m,g=x*m,p=-d*g+2*d*x-d*m,y=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*m+1,S=(-1-f)*g+(1.5+f)*x+.5*m,M=f*g-f*x;for(let T=0;T!==a;++T)r[T]=p*o[h+T]+y*o[c+T]+S*o[l+T]+M*o[u+T];return r}},Zc=class extends pr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},$c=class extends pr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Jc=class extends pr{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let m=(n-e)/(s-e),x=1-m;for(let g=0;g!==a;++g)r[g]=o[c+g]*x+o[l+g]*m;return r}let d=a*2,f=t-1;for(let m=0;m!==a;++m){let x=o[c+m],g=o[l+m],p=f*d+m*2,y=u[p],S=u[p+1],M=t*d+m*2,T=h[M],v=h[M+1],_=__(n,e,y,T,s);r[m]=Nm(_,x,S,v,g)}return r}};function Nm(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function x_(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function __(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=Nm(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=x_(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Li=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=So(e,this.TimeBufferType),this.values=So(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:So(t.times,Array),values:So(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Mc(t.settings)&&(n.settings={inTangents:So(t.settings.inTangents,Array),outTangents:So(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new $c(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Zc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Yc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Jc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ca:e=this.InterpolantFactoryMethodDiscrete;break;case Uc:e=this.InterpolantFactoryMethodLinear;break;case Ec:e=this.InterpolantFactoryMethodSmooth;break;case Ed:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return _e("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ca;case this.InterpolantFactoryMethodLinear:return Uc;case this.InterpolantFactoryMethodSmooth:return Ec;case this.InterpolantFactoryMethodBezier:return Ed}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Mc(this.settings)&&(Hp(this.settings.inTangents,t),Hp(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Mc(this.settings)&&(Gp(this.settings.inTangents,t),Gp(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ve("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ve("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){ve("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){ve("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&sx(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){ve("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ec,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*n,d=u-n,f=u+n;for(let m=0;m!==n;++m){let x=e[u+m];if(x!==e[d+m]||x!==e[f+m]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Mc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Hp(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Gp(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Li.prototype.ValueTypeName="";Li.prototype.TimeBufferType=Float32Array;Li.prototype.ValueBufferType=Float32Array;Li.prototype.DefaultInterpolation=Uc;var mr=class extends Li{constructor(t,e,n){super(t,e,n)}};mr.prototype.ValueTypeName="bool";mr.prototype.ValueBufferType=Array;mr.prototype.DefaultInterpolation=Ca;mr.prototype.InterpolantFactoryMethodLinear=void 0;mr.prototype.InterpolantFactoryMethodSmooth=void 0;var Kc=class extends Li{constructor(t,e,n,s){super(t,e,n,s)}};Kc.prototype.ValueTypeName="color";var Qc=class extends Li{constructor(t,e,n,s){super(t,e,n,s)}};Qc.prototype.ValueTypeName="number";var jc=class extends pr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Ke.slerpFlat(r,0,o,c-a,o,c,l);return r}},Qa=class extends Li{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new jc(this.times,this.values,this.getValueSize(),t)}};Qa.prototype.ValueTypeName="quaternion";Qa.prototype.InterpolantFactoryMethodSmooth=void 0;var gr=class extends Li{constructor(t,e,n){super(t,e,n)}};gr.prototype.ValueTypeName="string";gr.prototype.ValueBufferType=Array;gr.prototype.DefaultInterpolation=Ca;gr.prototype.InterpolantFactoryMethodLinear=void 0;gr.prototype.InterpolantFactoryMethodSmooth=void 0;var th=class extends Li{constructor(t,e,n,s){super(t,e,n,s)}};th.prototype.ValueTypeName="vector";var eh=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],m=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Um=new eh,nh=class{constructor(t){this.manager=t!==void 0?t:Um,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};nh.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ho=class extends Qn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new le(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},ja=class extends Ho{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Qn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new le(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},bd=new he,Vp=new C,Wp=new C,tl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new _t(512,512),this.mapType=vi,this.map=null,this.mapPass=null,this.matrix=new he,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ur,this._frameExtents=new _t(1,1),this._viewportCount=1,this._viewports=[new _n(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Vp.setFromMatrixPosition(t.matrixWorld),e.position.copy(Vp),Wp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Wp),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){bd.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(bd,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Ao||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(bd)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Sc=new C,bc=new Ke,hs=new C,el=class extends Qn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new he,this.projectionMatrix=new he,this.projectionMatrixInverse=new he,this.coordinateSystem=zi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Sc,bc,hs),hs.x===1&&hs.y===1&&hs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Sc,bc,hs.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Sc,bc,hs),hs.x===1&&hs.y===1&&hs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Sc,bc,hs.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},lr=new C,Xp=new _t,qp=new _t,si=class extends el{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Co*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ta*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Co*2*Math.atan(Math.tan(Ta*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){lr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(lr.x,lr.y).multiplyScalar(-t/lr.z),lr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(lr.x,lr.y).multiplyScalar(-t/lr.z)}getViewSize(t,e){return this.getViewBounds(t,Xp,qp),e.subVectors(qp,Xp)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ta*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Pd=class extends tl{constructor(){super(new si(90,1,.5,500)),this.isPointLightShadow=!0}},Vs=class extends Ho{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Pd}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Ws=class extends el{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ld=class extends tl{constructor(){super(new Ws(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},nl=class extends Ho{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Qn.DEFAULT_UP),this.updateMatrix(),this.target=new Qn,this.shadow=new Ld}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var bo=-90,Eo=1,Go=class extends Qn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new si(bo,Eo,t,e);s.layers=this.layers,this.add(s);let r=new si(bo,Eo,t,e);r.layers=this.layers,this.add(r);let o=new si(bo,Eo,t,e);o.layers=this.layers,this.add(o);let a=new si(bo,Eo,t,e);a.layers=this.layers,this.add(a);let l=new si(bo,Eo,t,e);l.layers=this.layers,this.add(l);let c=new si(bo,Eo,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===zi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ao)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},ih=class extends si{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},il=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=y_.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function y_(){this._document.hidden===!1&&this.reset()}var af="\\[\\]\\.:\\/",v_=new RegExp("["+af+"]","g"),lf="[^"+af+"]",M_="[^"+af.replace("\\.","")+"]",S_=/((?:WC+[\/:])*)/.source.replace("WC",lf),b_=/(WCOD+)?/.source.replace("WCOD",M_),E_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",lf),T_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",lf),w_=new RegExp("^"+S_+b_+E_+T_+"$"),A_=["material","materials","bones","map"],Dd=class{constructor(t,e,n){let s=n||pn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},pn=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(v_,"")}static parseTrackName(t){let e=w_.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);A_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){_e("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){ve("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ve("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ve("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ve("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ve("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ve("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){ve("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;ve("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ve("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ve("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};pn.Composite=Dd;pn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};pn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};pn.prototype.GetterByBindingType=[pn.prototype._getValue_direct,pn.prototype._getValue_array,pn.prototype._getValue_arrayElement,pn.prototype._getValue_toArray];pn.prototype.SetterByBindingTypeAndVersioning=[[pn.prototype._setValue_direct,pn.prototype._setValue_direct_setNeedsUpdate,pn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[pn.prototype._setValue_array,pn.prototype._setValue_array_setNeedsUpdate,pn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[pn.prototype._setValue_arrayElement,pn.prototype._setValue_arrayElement_setNeedsUpdate,pn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[pn.prototype._setValue_fromArray,pn.prototype._setValue_fromArray_setNeedsUpdate,pn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var db=new Float32Array(1);var Yp=new he,sl=class{constructor(t,e,n=0,s=1/0){this.ray=new Oa(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Po,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):ve("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Yp.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Yp),this}intersectObject(t,e=!0,n=[]){return Nd(t,this,n,e),n.sort(Zp),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Nd(t[s],this,n,e);return n.sort(Zp),n}};function Zp(i,t){return i.distance-t.distance}function Nd(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Nd(r[o],t,e,!0)}}var pf=class pf{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};pf.prototype.isMatrix2=!0;var Ud=pf;function cf(i,t,e,n){let s=R_(n);switch(e){case Yd:return i*t;case ph:return i*t/s.components*s.byteLength;case mh:return i*t/s.components*s.byteLength;case yr:return i*t*2/s.components*s.byteLength;case gh:return i*t*2/s.components*s.byteLength;case Zd:return i*t*3/s.components*s.byteLength;case Jn:return i*t*4/s.components*s.byteLength;case xh:return i*t*4/s.components*s.byteLength;case fl:case pl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ml:case gl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case yh:case Mh:return Math.max(i,16)*Math.max(t,8)/4;case _h:case vh:return Math.max(i,8)*Math.max(t,8)/2;case Sh:case bh:case Th:case wh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Eh:case xl:case Ah:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Rh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ch:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ih:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ph:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Lh:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Dh:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Nh:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Uh:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Fh:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Bh:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Oh:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case zh:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case kh:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Hh:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Gh:case Vh:case Wh:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Xh:case qh:return Math.ceil(i/4)*Math.ceil(t/4)*8;case _l:case Yh:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function R_(i){switch(i){case vi:case Vd:return{byteLength:1,components:1};case Xo:case Wd:case cn:return{byteLength:2,components:1};case dh:case fh:return{byteLength:2,components:4};case es:case uh:case Mi:return{byteLength:4,components:1};case Xd:case qd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?_e("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function i0(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function D_(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){let m=u[d],x=u[f];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){let x=u[f];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var N_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,U_=`#ifdef USE_ALPHAHASH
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
#endif`,F_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,B_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,O_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,z_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,k_=`#ifdef USE_AOMAP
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
#endif`,H_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,G_=`#ifdef USE_BATCHING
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
#endif`,V_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,W_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,X_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,q_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Y_=`#ifdef USE_IRIDESCENCE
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
#endif`,Z_=`#ifdef USE_BUMPMAP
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
#endif`,$_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,J_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,K_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Q_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,j_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ty=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ey=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ny=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,iy=`#define PI 3.141592653589793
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
} // validated`,sy=`vec3 transformedNormal = objectNormal;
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
#endif`,ry=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,oy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ay=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ly=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,cy="gl_FragColor = linearToOutputTexel( gl_FragColor );",hy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,uy=`#ifdef USE_ENVMAP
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
#endif`,dy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,fy=`#ifdef USE_ENVMAP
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
#endif`,py=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,my=`#ifdef USE_ENVMAP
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
#endif`,gy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,xy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_y=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,yy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,vy=`#ifdef USE_GRADIENTMAP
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
}`,My=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Sy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,by=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ey=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Ty=`#ifdef USE_ENVMAP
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
#endif`,wy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ay=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ry=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Cy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Iy=`PhysicalMaterial material;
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
#endif`,Py=`uniform sampler2D dfgLUT;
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
}`,Ly=`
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
#endif`,Dy=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ny=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Uy=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Fy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,By=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Oy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ky=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Hy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Gy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Vy=`#if defined( USE_POINTS_UV )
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
#endif`,Wy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Xy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,qy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Yy=`#if defined( USE_MORPHCOLORS )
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
#endif`,Zy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$y=`#ifdef USE_MORPHTARGETS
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
#endif`,Jy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ky=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Qy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,jy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ev=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,nv=`#ifdef USE_NORMALMAP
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
#endif`,iv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,sv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,rv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ov=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,av=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,lv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,cv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,hv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,uv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,fv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,pv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,mv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,_v=`float getShadowMask() {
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
}`,yv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,vv=`#ifdef USE_SKINNING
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
#endif`,Mv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Sv=`#ifdef USE_SKINNING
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
#endif`,bv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ev=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Tv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,wv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Av=`#ifdef USE_TRANSMISSION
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
#endif`,Rv=`#ifdef USE_TRANSMISSION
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
#endif`,Cv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Iv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Dv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Nv=`uniform sampler2D t2D;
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
}`,Uv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fv=`uniform float backgroundBlurriness;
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
}`,Bv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ov=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zv=`#include <common>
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
}`,kv=`#if DEPTH_PACKING == 3200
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
}`,Hv=`#define DISTANCE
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
}`,Gv=`#define DISTANCE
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
}`,Vv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Wv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xv=`uniform float scale;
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
}`,qv=`uniform vec3 diffuse;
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
}`,Yv=`#include <common>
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
}`,Zv=`uniform vec3 diffuse;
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
}`,$v=`#define LAMBERT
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
}`,Jv=`#define LAMBERT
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
}`,Kv=`#define MATCAP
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
}`,Qv=`#define MATCAP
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
}`,jv=`#define NORMAL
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
}`,tM=`#define NORMAL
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
}`,eM=`#define PHONG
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
}`,nM=`#define PHONG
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
}`,iM=`#define STANDARD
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
}`,sM=`#define STANDARD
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
}`,rM=`#define TOON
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
}`,oM=`#define TOON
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
}`,aM=`uniform float size;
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
}`,lM=`uniform vec3 diffuse;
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
}`,cM=`#include <common>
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
}`,hM=`uniform vec3 color;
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
}`,uM=`uniform float rotation;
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
}`,dM=`uniform vec3 diffuse;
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
}`,Ce={alphahash_fragment:N_,alphahash_pars_fragment:U_,alphamap_fragment:F_,alphamap_pars_fragment:B_,alphatest_fragment:O_,alphatest_pars_fragment:z_,aomap_fragment:k_,aomap_pars_fragment:H_,batching_pars_vertex:G_,batching_vertex:V_,begin_vertex:W_,beginnormal_vertex:X_,bsdfs:q_,iridescence_fragment:Y_,bumpmap_pars_fragment:Z_,clipping_planes_fragment:$_,clipping_planes_pars_fragment:J_,clipping_planes_pars_vertex:K_,clipping_planes_vertex:Q_,color_fragment:j_,color_pars_fragment:ty,color_pars_vertex:ey,color_vertex:ny,common:iy,defaultnormal_vertex:sy,displacementmap_pars_vertex:ry,displacementmap_vertex:oy,emissivemap_fragment:ay,emissivemap_pars_fragment:ly,colorspace_fragment:cy,colorspace_pars_fragment:hy,envmap_fragment:uy,envmap_common_pars_fragment:dy,envmap_pars_fragment:fy,envmap_pars_vertex:py,envmap_physical_pars_fragment:Ty,envmap_vertex:my,fog_vertex:gy,fog_pars_vertex:xy,fog_fragment:_y,fog_pars_fragment:yy,gradientmap_pars_fragment:vy,lightmap_pars_fragment:My,lights_lambert_fragment:Sy,lights_lambert_pars_fragment:by,lights_pars_begin:Ey,lights_toon_fragment:wy,lights_toon_pars_fragment:Ay,lights_phong_fragment:Ry,lights_phong_pars_fragment:Cy,lights_physical_fragment:Iy,lights_physical_pars_fragment:Py,lights_fragment_begin:Ly,lights_fragment_maps:Dy,lights_fragment_end:Ny,lightprobes_pars_fragment:Uy,logdepthbuf_fragment:Fy,logdepthbuf_pars_fragment:By,logdepthbuf_pars_vertex:Oy,logdepthbuf_vertex:zy,map_fragment:ky,map_pars_fragment:Hy,map_particle_fragment:Gy,map_particle_pars_fragment:Vy,metalnessmap_fragment:Wy,metalnessmap_pars_fragment:Xy,morphinstance_vertex:qy,morphcolor_vertex:Yy,morphnormal_vertex:Zy,morphtarget_pars_vertex:$y,morphtarget_vertex:Jy,normal_fragment_begin:Ky,normal_fragment_maps:Qy,normal_pars_fragment:jy,normal_pars_vertex:tv,normal_vertex:ev,normalmap_pars_fragment:nv,clearcoat_normal_fragment_begin:iv,clearcoat_normal_fragment_maps:sv,clearcoat_pars_fragment:rv,iridescence_pars_fragment:ov,opaque_fragment:av,packing:lv,premultiplied_alpha_fragment:cv,project_vertex:hv,dithering_fragment:uv,dithering_pars_fragment:dv,roughnessmap_fragment:fv,roughnessmap_pars_fragment:pv,shadowmap_pars_fragment:mv,shadowmap_pars_vertex:gv,shadowmap_vertex:xv,shadowmask_pars_fragment:_v,skinbase_vertex:yv,skinning_pars_vertex:vv,skinning_vertex:Mv,skinnormal_vertex:Sv,specularmap_fragment:bv,specularmap_pars_fragment:Ev,tonemapping_fragment:Tv,tonemapping_pars_fragment:wv,transmission_fragment:Av,transmission_pars_fragment:Rv,uv_pars_fragment:Cv,uv_pars_vertex:Iv,uv_vertex:Pv,worldpos_vertex:Lv,background_vert:Dv,background_frag:Nv,backgroundCube_vert:Uv,backgroundCube_frag:Fv,cube_vert:Bv,cube_frag:Ov,depth_vert:zv,depth_frag:kv,distance_vert:Hv,distance_frag:Gv,equirect_vert:Vv,equirect_frag:Wv,linedashed_vert:Xv,linedashed_frag:qv,meshbasic_vert:Yv,meshbasic_frag:Zv,meshlambert_vert:$v,meshlambert_frag:Jv,meshmatcap_vert:Kv,meshmatcap_frag:Qv,meshnormal_vert:jv,meshnormal_frag:tM,meshphong_vert:eM,meshphong_frag:nM,meshphysical_vert:iM,meshphysical_frag:sM,meshtoon_vert:rM,meshtoon_frag:oM,points_vert:aM,points_frag:lM,shadow_vert:cM,shadow_frag:hM,sprite_vert:uM,sprite_frag:dM},Gt={common:{diffuse:{value:new le(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ae},alphaMap:{value:null},alphaMapTransform:{value:new Ae},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ae}},envmap:{envMap:{value:null},envMapRotation:{value:new Ae},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ae}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ae}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ae},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ae},normalScale:{value:new _t(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ae},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ae}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ae}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ae}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new le(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ae},alphaTest:{value:0},uvTransform:{value:new Ae}},sprite:{diffuse:{value:new le(16777215)},opacity:{value:1},center:{value:new _t(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ae},alphaMap:{value:null},alphaMapTransform:{value:new Ae},alphaTest:{value:0}}},_s={basic:{uniforms:oi([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.fog]),vertexShader:Ce.meshbasic_vert,fragmentShader:Ce.meshbasic_frag},lambert:{uniforms:oi([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,Gt.lights,{emissive:{value:new le(0)},envMapIntensity:{value:1}}]),vertexShader:Ce.meshlambert_vert,fragmentShader:Ce.meshlambert_frag},phong:{uniforms:oi([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,Gt.lights,{emissive:{value:new le(0)},specular:{value:new le(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ce.meshphong_vert,fragmentShader:Ce.meshphong_frag},standard:{uniforms:oi([Gt.common,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.roughnessmap,Gt.metalnessmap,Gt.fog,Gt.lights,{emissive:{value:new le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ce.meshphysical_vert,fragmentShader:Ce.meshphysical_frag},toon:{uniforms:oi([Gt.common,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.gradientmap,Gt.fog,Gt.lights,{emissive:{value:new le(0)}}]),vertexShader:Ce.meshtoon_vert,fragmentShader:Ce.meshtoon_frag},matcap:{uniforms:oi([Gt.common,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,{matcap:{value:null}}]),vertexShader:Ce.meshmatcap_vert,fragmentShader:Ce.meshmatcap_frag},points:{uniforms:oi([Gt.points,Gt.fog]),vertexShader:Ce.points_vert,fragmentShader:Ce.points_frag},dashed:{uniforms:oi([Gt.common,Gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ce.linedashed_vert,fragmentShader:Ce.linedashed_frag},depth:{uniforms:oi([Gt.common,Gt.displacementmap]),vertexShader:Ce.depth_vert,fragmentShader:Ce.depth_frag},normal:{uniforms:oi([Gt.common,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,{opacity:{value:1}}]),vertexShader:Ce.meshnormal_vert,fragmentShader:Ce.meshnormal_frag},sprite:{uniforms:oi([Gt.sprite,Gt.fog]),vertexShader:Ce.sprite_vert,fragmentShader:Ce.sprite_frag},background:{uniforms:{uvTransform:{value:new Ae},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ce.background_vert,fragmentShader:Ce.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ae}},vertexShader:Ce.backgroundCube_vert,fragmentShader:Ce.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ce.cube_vert,fragmentShader:Ce.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ce.equirect_vert,fragmentShader:Ce.equirect_frag},distance:{uniforms:oi([Gt.common,Gt.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ce.distance_vert,fragmentShader:Ce.distance_frag},shadow:{uniforms:oi([Gt.lights,Gt.fog,{color:{value:new le(0)},opacity:{value:1}}]),vertexShader:Ce.shadow_vert,fragmentShader:Ce.shadow_frag}};_s.physical={uniforms:oi([_s.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ae},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ae},clearcoatNormalScale:{value:new _t(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ae},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ae},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ae},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ae},sheen:{value:0},sheenColor:{value:new le(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ae},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ae},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ae},transmissionSamplerSize:{value:new _t},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ae},attenuationDistance:{value:0},attenuationColor:{value:new le(0)},specularColor:{value:new le(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ae},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ae},anisotropyVector:{value:new _t},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ae}}]),vertexShader:Ce.meshphysical_vert,fragmentShader:Ce.meshphysical_frag};var Kh={r:0,b:0,g:0},fM=new he,s0=new Ae;s0.set(-1,0,0,0,1,0,0,0,1);function pM(i,t,e,n,s,r){let o=new le(0),a=s===!0?0:1,l,c,h=null,u=0,d=null;function f(y){let S=y.isScene===!0?y.background:null;if(S&&S.isTexture){let M=y.backgroundBlurriness>0;S=t.get(S,M)}return S}function m(y){let S=!1,M=f(y);M===null?g(o,a):M&&M.isColor&&(g(M,1),S=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(y,S){let M=f(S);M&&M.isCubeTexture?(c===void 0&&(c=new Te(new ks(1,1,1),new bn({name:"BackgroundCubeMaterial",uniforms:Wr(_s.backgroundCube.uniforms),vertexShader:_s.backgroundCube.vertexShader,fragmentShader:_s.backgroundCube.fragmentShader,side:$n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,v,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(fM.makeRotationFromEuler(S.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(s0),c.material.toneMapped=Ge.getTransfer(M.colorSpace)!==Je,(h!==M||u!==M.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=M,u=M.version,d=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new Te(new Hs(2,2),new bn({name:"BackgroundMaterial",uniforms:Wr(_s.background.uniforms),vertexShader:_s.background.vertexShader,fragmentShader:_s.background.fragmentShader,side:ts,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=Ge.getTransfer(M.colorSpace)!==Je,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||u!==M.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=M,u=M.version,d=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function g(y,S){y.getRGB(Kh,of(i)),e.buffers.color.setClear(Kh.r,Kh.g,Kh.b,S,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,S=1){o.set(y),a=S,g(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,g(o,a)},render:m,addToRenderList:x,dispose:p}}function mM(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(b,D,B,L,V){let et=!1,O=u(b,L,B,D);r!==O&&(r=O,c(r.object)),et=f(b,L,B,V),et&&m(b,L,B,V),V!==null&&t.update(V,i.ELEMENT_ARRAY_BUFFER),(et||o)&&(o=!1,M(b,D,B,L),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return i.createVertexArray()}function c(b){return i.bindVertexArray(b)}function h(b){return i.deleteVertexArray(b)}function u(b,D,B,L){let V=L.wireframe===!0,et=n[D.id];et===void 0&&(et={},n[D.id]=et);let O=b.isInstancedMesh===!0?b.id:0,K=et[O];K===void 0&&(K={},et[O]=K);let W=K[B.id];W===void 0&&(W={},K[B.id]=W);let $=W[V];return $===void 0&&($=d(l()),W[V]=$),$}function d(b){let D=[],B=[],L=[];for(let V=0;V<e;V++)D[V]=0,B[V]=0,L[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:B,attributeDivisors:L,object:b,attributes:{},index:null}}function f(b,D,B,L){let V=r.attributes,et=D.attributes,O=0,K=B.getAttributes();for(let W in K)if(K[W].location>=0){let J=V[W],dt=et[W];if(dt===void 0&&(W==="instanceMatrix"&&b.instanceMatrix&&(dt=b.instanceMatrix),W==="instanceColor"&&b.instanceColor&&(dt=b.instanceColor)),J===void 0||J.attribute!==dt||dt&&J.data!==dt.data)return!0;O++}return r.attributesNum!==O||r.index!==L}function m(b,D,B,L){let V={},et=D.attributes,O=0,K=B.getAttributes();for(let W in K)if(K[W].location>=0){let J=et[W];J===void 0&&(W==="instanceMatrix"&&b.instanceMatrix&&(J=b.instanceMatrix),W==="instanceColor"&&b.instanceColor&&(J=b.instanceColor));let dt={};dt.attribute=J,J&&J.data&&(dt.data=J.data),V[W]=dt,O++}r.attributes=V,r.attributesNum=O,r.index=L}function x(){let b=r.newAttributes;for(let D=0,B=b.length;D<B;D++)b[D]=0}function g(b){p(b,0)}function p(b,D){let B=r.newAttributes,L=r.enabledAttributes,V=r.attributeDivisors;B[b]=1,L[b]===0&&(i.enableVertexAttribArray(b),L[b]=1),V[b]!==D&&(i.vertexAttribDivisor(b,D),V[b]=D)}function y(){let b=r.newAttributes,D=r.enabledAttributes;for(let B=0,L=D.length;B<L;B++)D[B]!==b[B]&&(i.disableVertexAttribArray(B),D[B]=0)}function S(b,D,B,L,V,et,O){O===!0?i.vertexAttribIPointer(b,D,B,V,et):i.vertexAttribPointer(b,D,B,L,V,et)}function M(b,D,B,L){x();let V=L.attributes,et=B.getAttributes(),O=D.defaultAttributeValues;for(let K in et){let W=et[K];if(W.location>=0){let $=V[K];if($===void 0&&(K==="instanceMatrix"&&b.instanceMatrix&&($=b.instanceMatrix),K==="instanceColor"&&b.instanceColor&&($=b.instanceColor)),$!==void 0){let J=$.normalized,dt=$.itemSize,nt=t.get($);if(nt===void 0)continue;let z=nt.buffer,ut=nt.type,yt=nt.bytesPerElement,It=ut===i.INT||ut===i.UNSIGNED_INT||$.gpuType===uh;if($.isInterleavedBufferAttribute){let vt=$.data,Bt=vt.isInterleavedBuffer===!0?vt.stride:vt.itemSize,Jt=$.offset;if(vt.isInstancedInterleavedBuffer||vt.isInstancedBufferAttribute){for(let Tt=0;Tt<W.locationSize;Tt++)p(W.location+Tt,vt.meshPerAttribute);b.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=vt.meshPerAttribute*vt.count)}else for(let Tt=0;Tt<W.locationSize;Tt++)g(W.location+Tt);i.bindBuffer(i.ARRAY_BUFFER,z);for(let Tt=0;Tt<W.locationSize;Tt++)S(W.location+Tt,dt/W.locationSize,ut,J,Bt*yt,(Jt+dt/W.locationSize*Tt)*yt,It)}else{if($.isInstancedBufferAttribute){for(let vt=0;vt<W.locationSize;vt++)p(W.location+vt,$.meshPerAttribute);b.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let vt=0;vt<W.locationSize;vt++)g(W.location+vt);i.bindBuffer(i.ARRAY_BUFFER,z);for(let vt=0;vt<W.locationSize;vt++)S(W.location+vt,dt/W.locationSize,ut,J,dt*yt,dt/W.locationSize*vt*yt,It)}}else if(O!==void 0){let J=O[K];if(J!==void 0)switch(J.length){case 2:i.vertexAttrib2fv(W.location,J);break;case 3:i.vertexAttrib3fv(W.location,J);break;case 4:i.vertexAttrib4fv(W.location,J);break;default:i.vertexAttrib1fv(W.location,J)}}}}y()}function T(){P();for(let b in n){let D=n[b];for(let B in D){let L=D[B];for(let V in L){let et=L[V];for(let O in et)h(et[O].object),delete et[O];delete L[V]}}delete n[b]}}function v(b){if(n[b.id]===void 0)return;let D=n[b.id];for(let B in D){let L=D[B];for(let V in L){let et=L[V];for(let O in et)h(et[O].object),delete et[O];delete L[V]}}delete n[b.id]}function _(b){for(let D in n){let B=n[D];for(let L in B){let V=B[L];if(V[b.id]===void 0)continue;let et=V[b.id];for(let O in et)h(et[O].object),delete et[O];delete V[b.id]}}}function E(b){for(let D in n){let B=n[D],L=b.isInstancedMesh===!0?b.id:0,V=B[L];if(V!==void 0){for(let et in V){let O=V[et];for(let K in O)h(O[K].object),delete O[K];delete V[et]}delete B[L],Object.keys(B).length===0&&delete n[D]}}}function P(){R(),o=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:R,dispose:T,releaseStatesOfGeometry:v,releaseStatesOfObject:E,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:g,disableUnusedAttributes:y}}function gM(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function xM(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(_){return!(_!==Jn&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let E=_===cn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==vi&&_!==Mi&&!E&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(_e("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&_e("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&_e("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),v=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:y,maxVaryings:S,maxFragmentUniforms:M,maxSamples:T,samples:v}}function _M(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Ki,a=new Ae,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let m=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,p=i.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let y=r?0:n,S=y*4,M=p.clippingState||null;l.value=M,M=h(m,d,S,f);for(let T=0;T!==S;++T)M[T]=e[T];p.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,m){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=l.value,m!==!0||g===null){let p=f+x*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<p)&&(g=new Float32Array(p));for(let S=0,M=f;S!==x;++S,M+=4)o.copy(u[S]).applyMatrix4(y,a),o.normal.toArray(g,M),g[M+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}var Ml=class extends mn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new za(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ks(5,5,5),r=new bn({name:"CubemapFromEquirect",uniforms:Wr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:$n,blending:Xs});r.uniforms.tEquirect.value=e;let o=new Te(s,r),a=e.minFilter;return e.minFilter===Gi&&(e.minFilter=Zn),new Go(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Fm=256,yM=3,vM=20,r0=256,o0=16,MM=3,SM=new C,bM=new le,jh=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Go(1,10,null),this._boxMesh=new Te(new ks(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=SM}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,m=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(bM));let g=new Go(n,s,h);return g.position.copy(a),g.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=m,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Om(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Fm,ef(t))}_fromTexture(t,e){t.mapping===gs||t.mapping===Wo?this._setSize(t.image.length===0?Fm:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Bm(t,!1,!1),n=Math.log2(t)-yM;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Bm(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===gs||t.mapping===Wo?(this._cubemapMaterial===null&&(this._cubemapMaterial=zm()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Om()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=EM(),this._integrationMaterial=TM());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/o0);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-MM)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(r0*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=wM());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function Bm(i,t,e){return new Ml(i,{minFilter:Gi,generateMipmaps:t,type:cn,colorSpace:cr,depthBuffer:e})}function Sl(i,t,e){return new bn({name:i,uniforms:t,vertexShader:Ce.cube_vert,fragmentShader:e,side:$n,blending:Xs,depthTest:!1,depthWrite:!1})}function EM(){return Sl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${r0}u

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
	`)}function TM(){return Sl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:o0}},`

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
	`)}function wM(){return Sl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${vM}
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
	`)}function Om(){return Sl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function zm(){return Sl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function AM(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===lh||f===ch)if(t.has(d)){let m=t.get(d).texture;return a(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let x=new Ml(m.height);return x.fromEquirectangularTexture(i,d),t.set(d,x),d.addEventListener("dispose",c),a(x.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,m=f===lh||f===ch,x=f===gs||f===Wo;if(m||x){let g=e.get(d),p=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return n===null&&(n=new jh(i)),g=m?n.fromEquirectangular(d,g):n.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),g.texture;if(g!==void 0)return g.texture;{let y=d.image;return m&&y&&y.height>0||x&&y&&l(y)?(n===null&&(n=new jh(i)),g=m?n.fromEquirectangular(d):n.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),d.addEventListener("dispose",h),g.texture):null}}}return d}function a(d,f){return f===lh?d.mapping=gs:f===ch&&(d.mapping=Wo),d}function l(d){let f=0,m=6;for(let x=0;x<m;x++)d[x]!==void 0&&f++;return f===m}function c(d){let f=d.target;f.removeEventListener("dispose",c);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function RM(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&zr("WebGLRenderer: "+n+" extension not supported."),s}}}function CM(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(m=>delete s[m]);function a(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let g in m.attributes)t.remove(m.attributes[g]);m.removeEventListener("dispose",a),delete s[m.id],o.unregister(m);let x=r.get(m);x&&(t.remove(x),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),e.memory.geometries++),x}function h(m){let x=m.attributes;for(let g in x)t.update(x[g],i.ARRAY_BUFFER)}function u(m){let x=m.index,g=m.attributes.position,p=0;if(g===void 0)return;let y=x!==null?x.array.length:g.array.length/3-1,S=g.count>=65535?Fa:Ua,M=new S(Math.ceil(y/3)*6,1),T=M.array;if(x!==null){let _=x.array;p=x.version;for(let E=0,P=0;E<y;E+=3){let R=_[E+0],b=_[E+1],D=_[E+2];T[P++]=R,T[P++]=b,T[P++]=b,T[P++]=D,T[P++]=D,T[P++]=R}}else{p=g.version;for(let _=0,E=0;_<y;_+=3){let P=_+0,R=_+1,b=_+2;T[E++]=P,T[E++]=R,T[E++]=R,T[E++]=b,T[E++]=b,T[E++]=P}}M.version=p;let v=r.get(m);v&&t.remove(v),r.set(m,M)}function d(m){let x=r.get(m);if(x){let g=m.index;g!==null&&x.version<g.version&&u(m)}else u(m);return r.get(m)}function f(){for(let m in s){let x=s[m].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function IM(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*o),e.update(d,n,1)}function c(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*o,f),e.update(d,n,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let x=0;for(let g=0;g<f;g++)x+=d[g];e.update(x,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function PM(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:ve("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function LM(i,t,e){let n=new WeakMap,s=new _n;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let P=function(){_.dispose(),n.delete(a),a.removeEventListener("dispose",P)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],S=0;f===!0&&(S=1),m===!0&&(S=2),x===!0&&(S=3);let M=a.attributes.position.count*S,T=1;M>t.maxTextureSize&&(T=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let v=new Float32Array(M*T*4*u),_=new Da(v,M,T,u);_.type=Mi,_.needsUpdate=!0;let E=S*4;for(let R=0;R<u;R++){let b=g[R],D=p[R],B=y[R],L=M*T*4*R;for(let V=0;V<b.count;V++){let et=V*E;f===!0&&(s.fromBufferAttribute(b,V),v[L+et+0]=s.x,v[L+et+1]=s.y,v[L+et+2]=s.z,v[L+et+3]=0),m===!0&&(s.fromBufferAttribute(D,V),v[L+et+4]=s.x,v[L+et+5]=s.y,v[L+et+6]=s.z,v[L+et+7]=0),x===!0&&(s.fromBufferAttribute(B,V),v[L+et+8]=s.x,v[L+et+9]=s.y,v[L+et+10]=s.z,v[L+et+11]=B.itemSize===4?s.w:1)}}d={count:u,texture:_,size:new _t(M,T)},n.set(a,d),a.addEventListener("dispose",P)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let m=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function DM(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var NM={[ol]:"LINEAR_TONE_MAPPING",[al]:"REINHARD_TONE_MAPPING",[ll]:"CINEON_TONE_MAPPING",[cl]:"ACES_FILMIC_TONE_MAPPING",[hl]:"AGX_TONE_MAPPING",[ul]:"NEUTRAL_TONE_MAPPING",[_r]:"CUSTOM_TONE_MAPPING"};function UM(i,t,e,n,s,r){let o=new mn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new We;h.setAttribute("position",new ge([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ge([0,2,0,0,2,0],2));let u=new ko({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Te(h,u),f=new Ws(-1,1,1,-1,0,1),m=null,x=null,g=!1,p,y=null,S=[],M=!1;this.setSize=function(T,v){o.setSize(T,v),a!==null&&a.setSize(T,v),l!==null&&l.setSize(T,v);for(let _=0;_<S.length;_++){let E=S[_];E.setSize&&E.setSize(T,v)}},this.setEffects=function(T){S=T,M=S.length>0&&S[0].isRenderPass===!0;let v=o.width,_=o.height;S.length>0&&a===null&&(a=new mn(v,_,{type:cn,depthBuffer:!1,stencilBuffer:!1}),l=new mn(v,_,{type:cn,depthBuffer:!1,stencilBuffer:!1}));let E=s===!0&&S.some(P=>P.needsDepthTexture===!0);E!==(o.depthTexture!==null)&&(E===!0&&c===null&&(c=new zs(v,_),r===!0&&(c.format=Ys,c.type=Vr)),o.dispose(),o.depthTexture=E?c:null,o.resolveDepthBuffer=E,o.storeMultisampledDepthBuffer=E);for(let P=0;P<S.length;P++){let R=S[P];R.setSize&&R.setSize(v,_),E&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(T,v){if(g||T.toneMapping===ms&&S.length===0)return!1;if(y=v,v!==null){let _=v.width,E=v.height;(o.width!==_||o.height!==E)&&this.setSize(_,E)}return M===!1&&T.setRenderTarget(o),p=T.toneMapping,T.toneMapping=ms,!0},this.hasRenderPass=function(){return M},this.end=function(T,v){T.toneMapping=p,g=!0;let _=o,E=a;for(let P=0;P<S.length;P++){let R=S[P];R.enabled!==!1&&(R.render(T,E,_,v),R.needsSwap!==!1&&(_=E,E=E===a?l:a))}if(m!==T.outputColorSpace||x!==T.toneMapping){m=T.outputColorSpace,x=T.toneMapping,u.defines={},Ge.getTransfer(m)===Je&&(u.defines.SRGB_TRANSFER="");let P=NM[x];P&&(u.defines[P]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=_.texture,T.setRenderTarget(y),T.render(d,f),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var a0=new ri,l0=new zs(1,1),c0=new ka(1),h0=new Da,u0=new Oc,d0=new za,km=[],Hm=[],Gm=new Float32Array(16),Vm=new Float32Array(9),Wm=new Float32Array(4);function Yo(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=km[s];if(r===void 0&&(r=new Float32Array(s),km[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Hn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Gn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function eu(i,t){let e=Hm[t];e===void 0&&(e=new Int32Array(t),Hm[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function FM(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function BM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Hn(e,t))return;i.uniform2fv(this.addr,t),Gn(e,t)}}function OM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Hn(e,t))return;i.uniform3fv(this.addr,t),Gn(e,t)}}function zM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Hn(e,t))return;i.uniform4fv(this.addr,t),Gn(e,t)}}function kM(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Hn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Gn(e,t)}else{if(Hn(e,n))return;Wm.set(n),i.uniformMatrix2fv(this.addr,!1,Wm),Gn(e,n)}}function HM(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Hn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Gn(e,t)}else{if(Hn(e,n))return;Vm.set(n),i.uniformMatrix3fv(this.addr,!1,Vm),Gn(e,n)}}function GM(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Hn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Gn(e,t)}else{if(Hn(e,n))return;Gm.set(n),i.uniformMatrix4fv(this.addr,!1,Gm),Gn(e,n)}}function VM(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function WM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Hn(e,t))return;i.uniform2iv(this.addr,t),Gn(e,t)}}function XM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Hn(e,t))return;i.uniform3iv(this.addr,t),Gn(e,t)}}function qM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Hn(e,t))return;i.uniform4iv(this.addr,t),Gn(e,t)}}function YM(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function ZM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Hn(e,t))return;i.uniform2uiv(this.addr,t),Gn(e,t)}}function $M(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Hn(e,t))return;i.uniform3uiv(this.addr,t),Gn(e,t)}}function JM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Hn(e,t))return;i.uniform4uiv(this.addr,t),Gn(e,t)}}function nu(i){return i.version===0&&(i.compareFunction=Kd,i.needsUpdate=!0),i}function KM(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=nu(l0):r=a0,e.setTexture2D(t||r,s)}function QM(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||u0,s)}function jM(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=nu(c0):r=d0,e.setTextureCube(t||r,s)}function tS(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||h0,s)}function eS(i){switch(i){case 5126:return FM;case 35664:return BM;case 35665:return OM;case 35666:return zM;case 35674:return kM;case 35675:return HM;case 35676:return GM;case 5124:case 35670:return VM;case 35667:case 35671:return WM;case 35668:case 35672:return XM;case 35669:case 35673:return qM;case 5125:return YM;case 36294:return ZM;case 36295:return $M;case 36296:return JM;case 35678:case 36198:case 36298:case 36306:case 35682:return KM;case 35679:case 36299:case 36307:return QM;case 35680:case 36300:case 36308:case 36293:return jM;case 36289:case 36303:case 36311:case 36292:return tS}}function nS(i,t){i.uniform1fv(this.addr,t)}function iS(i,t){let e=Yo(t,this.size,2);i.uniform2fv(this.addr,e)}function sS(i,t){let e=Yo(t,this.size,3);i.uniform3fv(this.addr,e)}function rS(i,t){let e=Yo(t,this.size,4);i.uniform4fv(this.addr,e)}function oS(i,t){let e=Yo(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function aS(i,t){let e=Yo(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function lS(i,t){let e=Yo(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function cS(i,t){i.uniform1iv(this.addr,t)}function hS(i,t){i.uniform2iv(this.addr,t)}function uS(i,t){i.uniform3iv(this.addr,t)}function dS(i,t){i.uniform4iv(this.addr,t)}function fS(i,t){i.uniform1uiv(this.addr,t)}function pS(i,t){i.uniform2uiv(this.addr,t)}function mS(i,t){i.uniform3uiv(this.addr,t)}function gS(i,t){i.uniform4uiv(this.addr,t)}function xS(i,t,e){let n=this.cache,s=t.length,r=eu(e,s);Hn(n,r)||(i.uniform1iv(this.addr,r),Gn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=nu(l0):o=a0;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function _S(i,t,e){let n=this.cache,s=t.length,r=eu(e,s);Hn(n,r)||(i.uniform1iv(this.addr,r),Gn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||u0,r[o])}function yS(i,t,e){let n=this.cache,s=t.length,r=eu(e,s);Hn(n,r)||(i.uniform1iv(this.addr,r),Gn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=nu(c0):o=d0;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function vS(i,t,e){let n=this.cache,s=t.length,r=eu(e,s);Hn(n,r)||(i.uniform1iv(this.addr,r),Gn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||h0,r[o])}function MS(i){switch(i){case 5126:return nS;case 35664:return iS;case 35665:return sS;case 35666:return rS;case 35674:return oS;case 35675:return aS;case 35676:return lS;case 5124:case 35670:return cS;case 35667:case 35671:return hS;case 35668:case 35672:return uS;case 35669:case 35673:return dS;case 5125:return fS;case 36294:return pS;case 36295:return mS;case 36296:return gS;case 35678:case 36198:case 36298:case 36306:case 35682:return xS;case 35679:case 36299:case 36307:return _S;case 35680:case 36300:case 36308:case 36293:return yS;case 36289:case 36303:case 36311:case 36292:return vS}}var xf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=eS(e.type)}},_f=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=MS(e.type)}},yf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},mf=/(\w+)(\])?(\[|\.)?/g;function Xm(i,t){i.seq.push(t),i.map[t.id]=t}function SS(i,t,e){let n=i.name,s=n.length;for(mf.lastIndex=0;;){let r=mf.exec(n),o=mf.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Xm(e,c===void 0?new xf(a,i,t):new _f(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new yf(a),Xm(e,u)),e=u}}}var qo=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);SS(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function qm(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var bS=37297,ES=0;function TS(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Ym=new Ae;function wS(i){Ge._getMatrix(Ym,Ge.workingColorSpace,i);let t=`mat3( ${Ym.elements.map(e=>e.toFixed(4))} )`;switch(Ge.getTransfer(i)){case Ia:return[t,"LinearTransferOETF"];case Je:return[t,"sRGBTransferOETF"];default:return _e("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Zm(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+TS(i.getShaderSource(t),a)}else return r}function AS(i,t){let e=wS(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var RS={[ol]:"Linear",[al]:"Reinhard",[ll]:"Cineon",[cl]:"ACESFilmic",[hl]:"AgX",[ul]:"Neutral",[_r]:"Custom"};function CS(i,t){let e=RS[t];return e===void 0?(_e("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Qh=new C;function IS(){Ge.getLuminanceCoefficients(Qh);let i=Qh.x.toFixed(4),t=Qh.y.toFixed(4),e=Qh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function PS(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(vl).join(`
`)}function LS(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function DS(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function vl(i){return i!==""}function $m(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Jm(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var NS=/^[ \t]*#include +<([\w\d./]+)>/gm;function vf(i){return i.replace(NS,US)}function US(i,t){let e=Ce[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return vf(e)}var FS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Km(i){return i.replace(FS,BS)}function BS(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Qm(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var OS={[rl]:"SHADOWMAP_TYPE_PCF",[Vo]:"SHADOWMAP_TYPE_VSM"};function zS(i){return OS[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var kS={[Wo]:"ENVMAP_MODE_REFRACTION"};function HS(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":kS[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var GS={[Hd]:"ENVMAP_BLENDING_MULTIPLY",[fm]:"ENVMAP_BLENDING_MIX",[pm]:"ENVMAP_BLENDING_ADD"};function VS(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":GS[i.combine]||"ENVMAP_BLENDING_NONE"}function WS(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=zS(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=HS(e),u=VS(e),d=PS(e),f=LS(r),m=s.createProgram(),x,g,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(vl).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(vl).join(`
`),g.length>0&&(g+=`
`)):(x=[Qm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(vl).join(`
`),g=[Qm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ms?"#define TONE_MAPPING":"",e.toneMapping!==ms?Ce.tonemapping_pars_fragment:"",e.toneMapping!==ms?CS("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ce.colorspace_pars_fragment,AS("linearToOutputTexel",e.outputColorSpace),IS(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(vl).join(`
`)),o=vf(o),o=$m(o,e),o=Jm(o,e),a=vf(a),a=$m(a,e),a=Jm(a,e),o=Km(o),a=Km(a),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",e.glslVersion===jd?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===jd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let y=p+x+o,S=p+g+a,M=qm(s,s.VERTEX_SHADER,y),T=qm(s,s.FRAGMENT_SHADER,S);s.attachShader(m,M),s.attachShader(m,T),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function v(R){if(i.debug.checkShaderErrors){let b=s.getProgramInfoLog(m)||"",D=s.getShaderInfoLog(M)||"",B=s.getShaderInfoLog(T)||"",L=b.trim(),V=D.trim(),et=B.trim(),O=!0,K=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,M,T);else{let W=Zm(s,M,"vertex"),$=Zm(s,T,"fragment");ve("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+L+`
`+W+`
`+$)}else L!==""?_e("WebGLProgram: Program Info Log:",L):(V===""||et==="")&&(K=!1);K&&(R.diagnostics={runnable:O,programLog:L,vertexShader:{log:V,prefix:x},fragmentShader:{log:et,prefix:g}})}s.deleteShader(M),s.deleteShader(T),_=new qo(s,m),E=DS(s,m)}let _;this.getUniforms=function(){return _===void 0&&v(this),_};let E;this.getAttributes=function(){return E===void 0&&v(this),E};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(m,bS)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ES++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=M,this.fragmentShader=T,this}var XS=0,Mf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Sf(t),e.set(t,n)),n}},Sf=class{constructor(t){this.id=XS++,this.code=t,this.usedTimes=0}};function qS(i){return i===yr||i===xl||i===_l}function YS(i,t,e,n,s,r){let o=new Po,a=new Mf,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function m(_,E,P,R,b,D){let B=R.fog,L=b.geometry,V=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?R.environment:null,et=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,O=t.get(_.envMap||V,et),K=d[_.type],W=n.precision;_.precision!==null&&(W=n.getMaxPrecision(_.precision),W!==_.precision&&_e("WebGLProgram.getParameters:",_.precision,"not supported, using",W,"instead."));let $=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,J=$!==void 0?$.length:0,dt=0;L.morphAttributes.position!==void 0&&(dt=1),L.morphAttributes.normal!==void 0&&(dt=2),L.morphAttributes.color!==void 0&&(dt=3);let nt,z,ut,yt;if(K){let Ot=_s[K];nt=Ot.vertexShader,z=Ot.fragmentShader}else{nt=_.vertexShader,z=_.fragmentShader;let Ot=a.getVertexShaderStage(_),qe=a.getFragmentShaderStage(_);a.update(_,Ot,qe),ut=Ot.id,yt=qe.id}let It=i.getRenderTarget(),vt=i.state.buffers.depth.getReversed(),Bt=b.isInstancedMesh===!0,Jt=b.isBatchedMesh===!0,Tt=!!_.map,ee=!!_.matcap,pe=!!O,at=pe&&O.isPMREMTexture===!0,St=!!_.aoMap,wt=!!_.lightMap,Lt=!!_.bumpMap&&_.wireframe===!1,Pt=!!_.normalMap,ce=!!_.displacementMap,Kt=!!_.emissiveMap,jt=!!_.metalnessMap,xe=!!_.roughnessMap,be=_.anisotropy>0,U=_.clearcoat>0,Ct=_.diffuseRoughness>0,Mt=_.dispersion>0,Xt=_.retroreflectivity>0,gt=_.iridescence>0,me=_.sheen>0,zt=_.transmission>0,ie=be&&!!_.anisotropyMap,I=U&&!!_.clearcoatMap,w=U&&!!_.clearcoatNormalMap,Z=U&&!!_.clearcoatRoughnessMap,tt=Ct&&!!_.diffuseRoughnessMap,N=gt&&!!_.iridescenceMap,X=gt&&!!_.iridescenceThicknessMap,ht=me&&!!_.sheenColorMap,H=me&&!!_.sheenRoughnessMap,q=!!_.specularMap,mt=!!_.specularColorMap,F=!!_.specularIntensityMap,ct=zt&&!!_.transmissionMap,Q=zt&&!!_.thicknessMap,xt=!!_.gradientMap,Rt=!!_.alphaMap,At=_.alphaTest>0,qt=!!_.alphaHash,Ee=!!_.extensions,Et=ms;_.toneMapped&&(It===null||It.isXRRenderTarget===!0)&&(Et=i.toneMapping);let re=at?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,Me={shaderID:K,shaderType:_.type,shaderName:_.name,vertexShader:nt,fragmentShader:z,defines:_.defines,customVertexShaderID:ut,customFragmentShaderID:yt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:W,batching:Jt,batchingColor:Jt&&b._colorsTexture!==null,instancing:Bt,instancingColor:Bt&&b.instanceColor!==null,instancingMorph:Bt&&b.morphTexture!==null,outputColorSpace:It===null?i.outputColorSpace:It.isXRRenderTarget===!0?It.texture.colorSpace:Ge.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Tt,matcap:ee,envMap:pe,envMapMode:pe&&O.mapping,envMapPMREM:at,envMapMaxLod:at?re.length-1:null,envMapSize:at?re[0].width:null,aoMap:St,lightMap:wt,bumpMap:Lt,normalMap:Pt,displacementMap:ce,emissiveMap:Kt,normalMapObjectSpace:Pt&&_.normalMapType===xm,normalMapTangentSpace:Pt&&_.normalMapType===Zh,packedNormalMap:Pt&&_.normalMapType===Zh&&qS(_.normalMap.format),metalnessMap:jt,roughnessMap:xe,anisotropy:be,anisotropyMap:ie,clearcoat:U,clearcoatMap:I,clearcoatNormalMap:w,clearcoatRoughnessMap:Z,diffuseRoughness:Ct,diffuseRoughnessMap:tt,dispersion:Mt,retroreflection:Xt,iridescence:gt,iridescenceMap:N,iridescenceThicknessMap:X,sheen:me,sheenColorMap:ht,sheenRoughnessMap:H,specularMap:q,specularColorMap:mt,specularIntensityMap:F,transmission:zt,transmissionMap:ct,thicknessMap:Q,gradientMap:xt,opaque:_.transparent===!1&&_.blending===xr&&_.alphaToCoverage===!1,alphaMap:Rt,alphaTest:At,alphaHash:qt,combine:_.combine,mapUv:Tt&&f(_.map.channel),aoMapUv:St&&f(_.aoMap.channel),lightMapUv:wt&&f(_.lightMap.channel),bumpMapUv:Lt&&f(_.bumpMap.channel),normalMapUv:Pt&&f(_.normalMap.channel),displacementMapUv:ce&&f(_.displacementMap.channel),emissiveMapUv:Kt&&f(_.emissiveMap.channel),metalnessMapUv:jt&&f(_.metalnessMap.channel),roughnessMapUv:xe&&f(_.roughnessMap.channel),anisotropyMapUv:ie&&f(_.anisotropyMap.channel),clearcoatMapUv:I&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:w&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Z&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:tt&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:N&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:X&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:ht&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:H&&f(_.sheenRoughnessMap.channel),specularMapUv:q&&f(_.specularMap.channel),specularColorMapUv:mt&&f(_.specularColorMap.channel),specularIntensityMapUv:F&&f(_.specularIntensityMap.channel),transmissionMapUv:ct&&f(_.transmissionMap.channel),thicknessMapUv:Q&&f(_.thicknessMap.channel),alphaMapUv:Rt&&f(_.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(Pt||be),vertexNormals:!!L.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:b.isPoints===!0&&!!L.attributes.uv&&(Tt||Rt),fog:!!B,useFog:_.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||L.attributes.normal===void 0&&Pt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:vt,skinning:b.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:dt,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:D.filter(Ot=>Ot.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:Et,decodeVideoTexture:Tt&&_.map.isVideoTexture===!0&&Ge.getTransfer(_.map.colorSpace)===Je,decodeVideoTextureEmissive:Kt&&_.emissiveMap.isVideoTexture===!0&&Ge.getTransfer(_.emissiveMap.colorSpace)===Je,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===an,flipSided:_.side===$n,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Ee&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ee&&_.extensions.multiDraw===!0||Jt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Me.vertexUv1s=l.has(1),Me.vertexUv2s=l.has(2),Me.vertexUv3s=l.has(3),l.clear(),Me}function x(_){let E=[];if(_.shaderID?E.push(_.shaderID):(E.push(_.customVertexShaderID),E.push(_.customFragmentShaderID)),_.defines!==void 0)for(let P in _.defines)E.push(P),E.push(_.defines[P]);return _.isRawShaderMaterial===!1&&(g(E,_),p(E,_),E.push(i.outputColorSpace)),E.push(_.customProgramCacheKey),E.join()}function g(_,E){_.push(E.precision),_.push(E.outputColorSpace),_.push(E.envMapMode),_.push(E.envMapPMREM),_.push(E.envMapMaxLod),_.push(E.envMapSize),_.push(E.mapUv),_.push(E.alphaMapUv),_.push(E.lightMapUv),_.push(E.aoMapUv),_.push(E.bumpMapUv),_.push(E.normalMapUv),_.push(E.displacementMapUv),_.push(E.emissiveMapUv),_.push(E.metalnessMapUv),_.push(E.roughnessMapUv),_.push(E.anisotropyMapUv),_.push(E.clearcoatMapUv),_.push(E.clearcoatNormalMapUv),_.push(E.clearcoatRoughnessMapUv),_.push(E.diffuseRoughnessMapUv),_.push(E.iridescenceMapUv),_.push(E.iridescenceThicknessMapUv),_.push(E.sheenColorMapUv),_.push(E.sheenRoughnessMapUv),_.push(E.specularMapUv),_.push(E.specularColorMapUv),_.push(E.specularIntensityMapUv),_.push(E.transmissionMapUv),_.push(E.thicknessMapUv),_.push(E.combine),_.push(E.fogExp2),_.push(E.sizeAttenuation),_.push(E.morphTargetsCount),_.push(E.numSunLights),_.push(E.numDirLights),_.push(E.numPointLights),_.push(E.numSpotLights),_.push(E.numSpotLightMaps),_.push(E.numHemiLights),_.push(E.numRectAreaLights),_.push(E.numSunLightShadows),_.push(E.numDirLightShadows),_.push(E.numPointLightShadows),_.push(E.numSpotLightShadows),_.push(E.numSpotLightShadowsWithMaps),_.push(E.numLightProbes),_.push(E.numLightProbeGrids),_.push(E.shadowMapType),_.push(E.toneMapping),_.push(E.numClippingPlanes),_.push(E.numClipIntersection),_.push(E.depthPacking)}function p(_,E){o.disableAll(),E.instancing&&o.enable(0),E.instancingColor&&o.enable(1),E.instancingMorph&&o.enable(2),E.matcap&&o.enable(3),E.envMap&&o.enable(4),E.normalMapObjectSpace&&o.enable(5),E.normalMapTangentSpace&&o.enable(6),E.clearcoat&&o.enable(7),E.iridescence&&o.enable(8),E.alphaTest&&o.enable(9),E.vertexColors&&o.enable(10),E.vertexAlphas&&o.enable(11),E.vertexUv1s&&o.enable(12),E.vertexUv2s&&o.enable(13),E.vertexUv3s&&o.enable(14),E.vertexTangents&&o.enable(15),E.anisotropy&&o.enable(16),E.alphaHash&&o.enable(17),E.batching&&o.enable(18),E.dispersion&&o.enable(19),E.retroreflection&&o.enable(24),E.diffuseRoughness&&o.enable(25),E.batchingColor&&o.enable(20),E.gradientMap&&o.enable(21),E.packedNormalMap&&o.enable(22),E.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reversedDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),E.numLightProbeGrids>0&&o.enable(22),E.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function y(_){let E=d[_.type],P;if(E){let R=_s[E];P=Js.clone(R.uniforms)}else P=_.uniforms;return P}function S(_,E){let P=h.get(E);return P!==void 0?++P.usedTimes:(P=new WS(i,E,_,s),c.push(P),h.set(E,P)),P}function M(_){if(--_.usedTimes===0){let E=c.indexOf(_);c[E]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function T(_){a.remove(_)}function v(){a.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:y,acquireProgram:S,releaseProgram:M,releaseShaderCache:T,programs:c,dispose:v}}function ZS(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function $S(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function jm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function t0(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,m,x,g,p){let y=i[t];return y===void 0?(y={id:d.id,object:d,geometry:f,material:m,materialVariant:o(d),groupOrder:x,renderOrder:d.renderOrder,z:g,group:p},i[t]=y):(y.id=d.id,y.object=d,y.geometry=f,y.material=m,y.materialVariant=o(d),y.groupOrder=x,y.renderOrder=d.renderOrder,y.z=g,y.group=p),t++,y}function l(d,f,m,x,g,p,y){y.reversedDepth===!0&&(g=-g);let S=a(d,f,m,x,g,p);m.transmission>0?n.push(S):m.transparent===!0?s.push(S):e.push(S)}function c(d,f,m,x,g,p){let y=a(d,f,m,x,g,p);m.transmission>0?n.unshift(y):m.transparent===!0?s.unshift(y):e.unshift(y)}function h(d,f){e.length>1&&e.sort(d||$S),n.length>1&&n.sort(f||jm),s.length>1&&s.sort(f||jm)}function u(){for(let d=t,f=i.length;d<f;d++){let m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function JS(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new t0,i.set(n,[o])):s>=r.length?(o=new t0,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function KS(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new C,color:new le};break;case"SpotLight":e={position:new C,direction:new C,color:new le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new C,color:new le,distance:0,decay:0};break;case"HemisphereLight":e={direction:new C,skyColor:new le,groundColor:new le};break;case"RectAreaLight":e={color:new le,position:new C,halfWidth:new C,halfHeight:new C};break}return i[t.id]=e,e}}}function QS(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var jS=0;function t1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function e1(i){let t=new KS,e=QS(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new C);let s=new C,r=new he,o=new he;function a(c){let h=0,u=0,d=0;for(let D=0;D<9;D++)n.probe[D].set(0,0,0);let f=0,m=0,x=0,g=0,p=0,y=0,S=0,M=0,T=0,v=0,_=0,E=0,P=0,R=0;c.sort(t1);for(let D=0,B=c.length;D<B;D++){let L=c[D],V=L.color,et=L.intensity,O=L.distance,K=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===yr?K=L.shadow.map.texture:K=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=V.r*et,u+=V.g*et,d+=V.b*et;else if(L.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(L.sh.coefficients[W],et);R++}else if(L.isSunLight){let W=t.get(L);if(W.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let $=L.shadow,J=e.get(L);J.shadowIntensity=$.intensity,J.shadowBias=$.bias,J.shadowNormalBias=$.normalBias,J.shadowRadius=$.radius,J.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),n.sunShadow[m]=J,n.sunShadowMap[m]=K;let dt=$.getViewportCount();for(let nt=0;nt<dt;nt++)n.sunShadowMatrix[x+nt]=$.getMatrix(nt),n.sunShadowCascade[x+nt]=$._cascadeData[nt];x+=dt,m++}n.sun[f]=W,f++}else if(L.isDirectionalLight){let W=t.get(L);if(W.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let $=L.shadow,J=e.get(L);J.shadowIntensity=$.intensity,J.shadowBias=$.bias,J.shadowNormalBias=$.normalBias,J.shadowRadius=$.radius,J.shadowMapSize=$.mapSize,n.directionalShadow[g]=J,n.directionalShadowMap[g]=K,n.directionalShadowMatrix[g]=L.shadow.matrix,T++}n.directional[g]=W,g++}else if(L.isSpotLight){let W=t.get(L);W.position.setFromMatrixPosition(L.matrixWorld),W.color.copy(V).multiplyScalar(et),W.distance=O,W.coneCos=Math.cos(L.angle),W.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),W.decay=L.decay,n.spot[y]=W;let $=L.shadow;if(L.map&&(n.spotLightMap[E]=L.map,E++,$.updateMatrices(L),L.castShadow&&P++),n.spotLightMatrix[y]=$.matrix,L.castShadow){let J=e.get(L);J.shadowIntensity=$.intensity,J.shadowBias=$.bias,J.shadowNormalBias=$.normalBias,J.shadowRadius=$.radius,J.shadowMapSize=$.mapSize,n.spotShadow[y]=J,n.spotShadowMap[y]=K,_++}y++}else if(L.isRectAreaLight){let W=t.get(L);W.color.copy(V).multiplyScalar(et),W.halfWidth.set(L.width*.5,0,0),W.halfHeight.set(0,L.height*.5,0),n.rectArea[S]=W,S++}else if(L.isPointLight){let W=t.get(L);if(W.color.copy(L.color).multiplyScalar(L.intensity),W.distance=L.distance,W.decay=L.decay,L.castShadow){let $=L.shadow,J=e.get(L);J.shadowIntensity=$.intensity,J.shadowBias=$.bias,J.shadowNormalBias=$.normalBias,J.shadowRadius=$.radius,J.shadowMapSize=$.mapSize,J.shadowCameraNear=$.camera.near,J.shadowCameraFar=$.camera.far,n.pointShadow[p]=J,n.pointShadowMap[p]=K,n.pointShadowMatrix[p]=L.shadow.matrix,v++}n.point[p]=W,p++}else if(L.isHemisphereLight){let W=t.get(L);W.skyColor.copy(L.color).multiplyScalar(et),W.groundColor.copy(L.groundColor).multiplyScalar(et),n.hemi[M]=W,M++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Gt.LTC_FLOAT_1,n.rectAreaLTC2=Gt.LTC_FLOAT_2):(n.rectAreaLTC1=Gt.LTC_HALF_1,n.rectAreaLTC2=Gt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let b=n.hash;(b.sunLength!==f||b.directionalLength!==g||b.pointLength!==p||b.spotLength!==y||b.rectAreaLength!==S||b.hemiLength!==M||b.numSunShadows!==m||b.numDirectionalShadows!==T||b.numPointShadows!==v||b.numSpotShadows!==_||b.numSpotMaps!==E||b.numLightProbes!==R)&&(n.sun.length=f,n.directional.length=g,n.spot.length=y,n.rectArea.length=S,n.point.length=p,n.hemi.length=M,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=v,n.pointShadowMap.length=v,n.pointShadowMatrix.length=v,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+E-P,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=P,n.numLightProbes=R,b.sunLength=f,b.directionalLength=g,b.pointLength=p,b.spotLength=y,b.rectAreaLength=S,b.hemiLength=M,b.numSunShadows=m,b.numDirectionalShadows=T,b.numPointShadows=v,b.numSpotShadows=_,b.numSpotMaps=E,b.numLightProbes=R,n.version=jS++)}function l(c,h){let u=0,d=0,f=0,m=0,x=0,g=0,p=h.matrixWorldInverse;for(let y=0,S=c.length;y<S;y++){let M=c[y];if(M.isSunLight){let T=n.sun[u];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(p),u++}else if(M.isDirectionalLight){let T=n.directional[d];T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(p),d++}else if(M.isSpotLight){let T=n.spot[m];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(p),T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(p),m++}else if(M.isRectAreaLight){let T=n.rectArea[x];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(p),o.identity(),r.copy(M.matrixWorld),r.premultiply(p),o.extractRotation(r),T.halfWidth.set(M.width*.5,0,0),T.halfHeight.set(0,M.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),x++}else if(M.isPointLight){let T=n.point[f];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(p),f++}else if(M.isHemisphereLight){let T=n.hemi[g];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(p),g++}}}return{setup:a,setupView:l,state:n}}function e0(i){let t=new e1(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):e.push(u)}function a(u){n.push(u)}function l(){t.setup(e),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function n1(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new e0(i),t.set(s,[a])):r>=o.length?(a=new e0(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var i1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,s1=`uniform sampler2D shadow_pass;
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
}`,r1=[new C(1,0,0),new C(-1,0,0),new C(0,1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1)],o1=[new C(0,-1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1),new C(0,-1,0),new C(0,-1,0)],n0=new he,yl=new C,gf=new C;function a1(i,t,e){let n=new ur,s=new _t,r=new _t,o=new _n,a=new Xc,l=new qc,c={},h=e.maxTextureSize,u={[ts]:$n,[$n]:ts,[an]:an},d=new bn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _t},radius:{value:4}},vertexShader:i1,fragmentShader:s1}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new We;m.setAttribute("position",new sn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Te(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=rl;let p=this.type;this.render=function(v,_,E){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||v.length===0)return;this.type===Kp&&(_e("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=rl);let P=i.getRenderTarget(),R=i.getActiveCubeFace(),b=i.getActiveMipmapLevel(),D=i.state;D.setBlending(Xs),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let B=p!==this.type;B&&_.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(V=>V.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,V=v.length;L<V;L++){let et=v[L],O=et.shadow;if(O===void 0){_e("WebGLShadowMap:",et,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let K=O.getFrameExtents();s.multiply(K),r.copy(O.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/K.x),s.x=r.x*K.x,O.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/K.y),s.y=r.y*K.y,O.mapSize.y=r.y));let W=i.state.buffers.depth.getReversed();if(O.camera._reversedDepth=W,O.map===null||B===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===Vo){if(et.isPointLight){_e("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new mn(s.x,s.y,{format:yr,type:cn,minFilter:Zn,magFilter:Zn,generateMipmaps:!1}),O.map.texture.name=et.name+".shadowMap",O.map.depthTexture=new zs(s.x,s.y,Mi),O.map.depthTexture.name=et.name+".shadowMapDepth",O.map.depthTexture.format=Us,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Yn,O.map.depthTexture.magFilter=Yn}else et.isPointLight?(O.map=new Ml(s.x),O.map.depthTexture=new ka(s.x,es)):(O.map=new mn(s.x,s.y),O.map.depthTexture=new zs(s.x,s.y,es)),O.map.depthTexture.name=et.name+".shadowMap",O.map.depthTexture.format=Us,this.type===rl?(O.map.depthTexture.compareFunction=W?Jd:$d,O.map.depthTexture.minFilter=Zn,O.map.depthTexture.magFilter=Zn):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Yn,O.map.depthTexture.magFilter=Yn);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==s.x||O.map.height!==s.y)&&O.map.setSize(s.x,s.y);let $=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();et.isPointLight!==!0&&O.updateMatrices(et,E);let J=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:E.layers;for(let dt=0;dt<$;dt++){let nt=O.getCamera(dt);if(et.isPointLight){let z=O.camera,ut=O.matrix,yt=et.distance||z.far;yt!==z.far&&(z.far=yt,z.updateProjectionMatrix()),yl.setFromMatrixPosition(et.matrixWorld),z.position.copy(yl),gf.copy(z.position),gf.add(r1[dt]),z.up.copy(o1[dt]),z.lookAt(gf),z.updateMatrixWorld(),ut.makeTranslation(-yl.x,-yl.y,-yl.z),n0.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),O._frustum.setFromProjectionMatrix(n0,z.coordinateSystem,z.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)i.setRenderTarget(O.map,dt),i.clear();else{dt===0&&(i.setRenderTarget(O.map),i.clear());let z=O.getViewport(dt);o.set(r.x*z.x,r.y*z.y,r.x*z.z,r.y*z.w),D.viewport(o)}n=O.getFrustum(dt),M(_,E,nt,et,J,this.type)}O.isPointLightShadow!==!0&&this.type===Vo&&y(O,E),O.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(P,R,b)};function y(v,_){let E=t.update(x);d.defines.VSM_SAMPLES!==v.blurSamples&&(d.defines.VSM_SAMPLES=v.blurSamples,f.defines.VSM_SAMPLES=v.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),v.mapPass===null?v.mapPass=new mn(s.x,s.y,{format:yr,type:cn}):(v.mapPass.width!==v.map.width||v.mapPass.height!==v.map.height)&&v.mapPass.setSize(v.map.width,v.map.height),d.uniforms.shadow_pass.value=v.map.depthTexture,d.uniforms.resolution.value.set(v.map.width,v.map.height),d.uniforms.radius.value=v.radius,i.setRenderTarget(v.mapPass),i.clear(),i.renderBufferDirect(_,null,E,d,x,null),f.uniforms.shadow_pass.value=v.mapPass.texture,f.uniforms.resolution.value.set(v.map.width,v.map.height),f.uniforms.radius.value=v.radius,i.setRenderTarget(v.map),i.clear(),i.renderBufferDirect(_,null,E,f,x,null)}function S(v,_,E,P){let R=null,b=E.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(b!==void 0)R=b;else if(R=E.isPointLight===!0?l:a,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let D=R.uuid,B=_.uuid,L=c[D];L===void 0&&(L={},c[D]=L);let V=L[B];V===void 0&&(V=R.clone(),L[B]=V,_.addEventListener("dispose",T)),R=V}if(R.visible=_.visible,R.wireframe=_.wireframe,P===Vo?R.side=_.shadowSide!==null?_.shadowSide:_.side:R.side=_.shadowSide!==null?_.shadowSide:u[_.side],R.alphaMap=_.alphaMap,R.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,R.map=_.map,R.clipShadows=_.clipShadows,R.clippingPlanes=_.clippingPlanes,R.clipIntersection=_.clipIntersection,R.displacementMap=_.displacementMap,R.displacementScale=_.displacementScale,R.displacementBias=_.displacementBias,R.wireframeLinewidth=_.wireframeLinewidth,R.linewidth=_.linewidth,E.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let D=i.properties.get(R);D.light=E}return R}function M(v,_,E,P,R,b){if(v.visible===!1)return;if(v.layers.test(R)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&b===Vo)&&(!v.frustumCulled||v.intersectsFrustum(n))){v.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,v.matrixWorld);let L=t.update(v),V=v.material;if(Array.isArray(V)){let et=L.groups;for(let O=0,K=et.length;O<K;O++){let W=et[O],$=V[W.materialIndex];if($&&$.visible){let J=S(v,$,P,b);v.onBeforeShadow(i,v,_,E,L,J,W),i.renderBufferDirect(E,null,L,J,v,W),v.onAfterShadow(i,v,_,E,L,J,W)}}}else if(V.visible){let et=S(v,V,P,b);v.onBeforeShadow(i,v,_,E,L,et,null),i.renderBufferDirect(E,null,L,et,v,null),v.onAfterShadow(i,v,_,E,L,et,null)}}let B=v.children;for(let L=0,V=B.length;L<V;L++)M(B[L],_,E,P,R,b)}function T(v){v.target.removeEventListener("dispose",T);for(let E in c){let P=c[E],R=v.target.uuid;R in P&&(P[R].dispose(),delete P[R])}}}function l1(i,t){function e(){let F=!1,ct=new _n,Q=null,xt=new _n(0,0,0,0);return{setMask:function(Rt){Q!==Rt&&!F&&(i.colorMask(Rt,Rt,Rt,Rt),Q=Rt)},setLocked:function(Rt){F=Rt},setClear:function(Rt,At,qt,Ee,Et){Et===!0&&(Rt*=Ee,At*=Ee,qt*=Ee),ct.set(Rt,At,qt,Ee),xt.equals(ct)===!1&&(i.clearColor(Rt,At,qt,Ee),xt.copy(ct))},reset:function(){F=!1,Q=null,xt.set(-1,0,0,0)}}}function n(){let F=!1,ct=!1,Q=null,xt=null,Rt=null;return{setReversed:function(At){if(ct!==At){let qt=t.get("EXT_clip_control");At?qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.ZERO_TO_ONE_EXT):qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.NEGATIVE_ONE_TO_ONE_EXT),ct=At;let Ee=Rt;Rt=null,this.setClear(Ee)}},getReversed:function(){return ct},setTest:function(At){At?vt(i.DEPTH_TEST):Bt(i.DEPTH_TEST)},setMask:function(At){Q!==At&&!F&&(i.depthMask(At),Q=At)},setFunc:function(At){if(ct&&(At=Am[At]),xt!==At){switch(At){case wc:i.depthFunc(i.NEVER);break;case Ac:i.depthFunc(i.ALWAYS);break;case Rc:i.depthFunc(i.LESS);break;case wo:i.depthFunc(i.LEQUAL);break;case Cc:i.depthFunc(i.EQUAL);break;case Ic:i.depthFunc(i.GEQUAL);break;case Pc:i.depthFunc(i.GREATER);break;case Lc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}xt=At}},setLocked:function(At){F=At},setClear:function(At){Rt!==At&&(Rt=At,ct&&(At=1-At),i.clearDepth(At))},reset:function(){F=!1,Q=null,xt=null,Rt=null,ct=!1}}}function s(){let F=!1,ct=null,Q=null,xt=null,Rt=null,At=null,qt=null,Ee=null,Et=null;return{setTest:function(re){F||(re?vt(i.STENCIL_TEST):Bt(i.STENCIL_TEST))},setMask:function(re){ct!==re&&!F&&(i.stencilMask(re),ct=re)},setFunc:function(re,Me,Ot){(Q!==re||xt!==Me||Rt!==Ot)&&(i.stencilFunc(re,Me,Ot),Q=re,xt=Me,Rt=Ot)},setOp:function(re,Me,Ot){(At!==re||qt!==Me||Ee!==Ot)&&(i.stencilOp(re,Me,Ot),At=re,qt=Me,Ee=Ot)},setLocked:function(re){F=re},setClear:function(re){Et!==re&&(i.clearStencil(re),Et=re)},reset:function(){F=!1,ct=null,Q=null,xt=null,Rt=null,At=null,qt=null,Ee=null,Et=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,m=[],x=null,g=!1,p=null,y=null,S=null,M=null,T=null,v=null,_=null,E=new le(0,0,0),P=0,R=!1,b=null,D=null,B=null,L=null,V=null,et=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,K=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(W)[1]),O=K>=1):W.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),O=K>=2);let $=null,J={},dt=i.getParameter(i.SCISSOR_BOX),nt=i.getParameter(i.VIEWPORT),z=new _n().fromArray(dt),ut=new _n().fromArray(nt);function yt(F,ct,Q,xt){let Rt=new Uint8Array(4),At=i.createTexture();i.bindTexture(F,At),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let qt=0;qt<Q;qt++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(ct,0,i.RGBA,1,1,xt,0,i.RGBA,i.UNSIGNED_BYTE,Rt):i.texImage2D(ct+qt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Rt);return At}let It={};It[i.TEXTURE_2D]=yt(i.TEXTURE_2D,i.TEXTURE_2D,1),It[i.TEXTURE_CUBE_MAP]=yt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),It[i.TEXTURE_2D_ARRAY]=yt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),It[i.TEXTURE_3D]=yt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),vt(i.DEPTH_TEST),o.setFunc(wo),Lt(!1),Pt(Fd),vt(i.CULL_FACE),St(Xs);function vt(F){h[F]!==!0&&(i.enable(F),h[F]=!0)}function Bt(F){h[F]!==!1&&(i.disable(F),h[F]=!1)}function Jt(F,ct){return d[F]!==ct?(i.bindFramebuffer(F,ct),d[F]=ct,F===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=ct),F===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=ct),!0):!1}function Tt(F,ct){let Q=m,xt=!1;if(F){Q=f.get(ct),Q===void 0&&(Q=[],f.set(ct,Q));let Rt=F.textures;if(Q.length!==Rt.length||Q[0]!==i.COLOR_ATTACHMENT0){for(let At=0,qt=Rt.length;At<qt;At++)Q[At]=i.COLOR_ATTACHMENT0+At;Q.length=Rt.length,xt=!0}}else Q[0]!==i.BACK&&(Q[0]=i.BACK,xt=!0);xt&&i.drawBuffers(Q)}function ee(F){return x!==F?(i.useProgram(F),x=F,!0):!1}let pe={[qs]:i.FUNC_ADD,[Qp]:i.FUNC_SUBTRACT,[jp]:i.FUNC_REVERSE_SUBTRACT};pe[tm]=i.MIN,pe[em]=i.MAX;let at={[nm]:i.ZERO,[oh]:i.ONE,[im]:i.SRC_COLOR,[zd]:i.SRC_ALPHA,[lm]:i.SRC_ALPHA_SATURATE,[am]:i.DST_COLOR,[rm]:i.DST_ALPHA,[sm]:i.ONE_MINUS_SRC_COLOR,[kd]:i.ONE_MINUS_SRC_ALPHA,[ah]:i.ONE_MINUS_DST_COLOR,[om]:i.ONE_MINUS_DST_ALPHA,[cm]:i.CONSTANT_COLOR,[hm]:i.ONE_MINUS_CONSTANT_COLOR,[um]:i.CONSTANT_ALPHA,[dm]:i.ONE_MINUS_CONSTANT_ALPHA};function St(F,ct,Q,xt,Rt,At,qt,Ee,Et,re){if(F===Xs){g===!0&&(Bt(i.BLEND),g=!1);return}if(g===!1&&(vt(i.BLEND),g=!0),F!==rh){if(F!==p||re!==R){if((y!==qs||T!==qs)&&(i.blendEquation(i.FUNC_ADD),y=qs,T=qs),re)switch(F){case xr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ps:i.blendFunc(i.ONE,i.ONE);break;case Bd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Od:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ve("WebGLState: Invalid blending: ",F);break}else switch(F){case xr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ps:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Bd:ve("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Od:ve("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ve("WebGLState: Invalid blending: ",F);break}S=null,M=null,v=null,_=null,E.set(0,0,0),P=0,p=F,R=re}return}Rt=Rt||ct,At=At||Q,qt=qt||xt,(ct!==y||Rt!==T)&&(i.blendEquationSeparate(pe[ct],pe[Rt]),y=ct,T=Rt),(Q!==S||xt!==M||At!==v||qt!==_)&&(i.blendFuncSeparate(at[Q],at[xt],at[At],at[qt]),S=Q,M=xt,v=At,_=qt),(Ee.equals(E)===!1||Et!==P)&&(i.blendColor(Ee.r,Ee.g,Ee.b,Et),E.copy(Ee),P=Et),p=F,R=!1}function wt(F,ct){F.side===an?Bt(i.CULL_FACE):vt(i.CULL_FACE);let Q=F.side===$n;ct&&(Q=!Q),Lt(Q),F.blending===xr&&F.transparent===!1?St(Xs):St(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);let xt=F.stencilWrite;a.setTest(xt),xt&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Kt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?vt(i.SAMPLE_ALPHA_TO_COVERAGE):Bt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Lt(F){b!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),b=F)}function Pt(F){F!==$p?(vt(i.CULL_FACE),F!==D&&(F===Fd?i.cullFace(i.BACK):F===Jp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Bt(i.CULL_FACE),D=F}function ce(F){F!==B&&(O&&i.lineWidth(F),B=F)}function Kt(F,ct,Q){F?(vt(i.POLYGON_OFFSET_FILL),(L!==ct||V!==Q)&&(L=ct,V=Q,o.getReversed()&&(ct=-ct,Q=-Q),i.polygonOffset(ct,Q))):Bt(i.POLYGON_OFFSET_FILL)}function jt(F){F?vt(i.SCISSOR_TEST):Bt(i.SCISSOR_TEST)}function xe(F){F===void 0&&(F=i.TEXTURE0+et-1),$!==F&&(i.activeTexture(F),$=F)}function be(F,ct,Q){Q===void 0&&($===null?Q=i.TEXTURE0+et-1:Q=$);let xt=J[Q];xt===void 0&&(xt={type:void 0,texture:void 0},J[Q]=xt),(xt.type!==F||xt.texture!==ct)&&($!==Q&&(i.activeTexture(Q),$=Q),i.bindTexture(F,ct||It[F]),xt.type=F,xt.texture=ct)}function U(){let F=J[$];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function Ct(){try{i.compressedTexImage2D(...arguments)}catch(F){ve("WebGLState:",F)}}function Mt(){try{i.compressedTexImage3D(...arguments)}catch(F){ve("WebGLState:",F)}}function Xt(){try{i.texSubImage2D(...arguments)}catch(F){ve("WebGLState:",F)}}function gt(){try{i.texSubImage3D(...arguments)}catch(F){ve("WebGLState:",F)}}function me(){try{i.compressedTexSubImage2D(...arguments)}catch(F){ve("WebGLState:",F)}}function zt(){try{i.compressedTexSubImage3D(...arguments)}catch(F){ve("WebGLState:",F)}}function ie(){try{i.texStorage2D(...arguments)}catch(F){ve("WebGLState:",F)}}function I(){try{i.texStorage3D(...arguments)}catch(F){ve("WebGLState:",F)}}function w(){try{i.texImage2D(...arguments)}catch(F){ve("WebGLState:",F)}}function Z(){try{i.texImage3D(...arguments)}catch(F){ve("WebGLState:",F)}}function tt(F){return u[F]!==void 0?u[F]:i.getParameter(F)}function N(F,ct){u[F]!==ct&&(i.pixelStorei(F,ct),u[F]=ct)}function X(F){z.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),z.copy(F))}function ht(F){ut.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),ut.copy(F))}function H(F,ct){let Q=c.get(ct);Q===void 0&&(Q=new WeakMap,c.set(ct,Q));let xt=Q.get(F);xt===void 0&&(xt=i.getUniformBlockIndex(ct,F.name),i.uniformBlockBinding(ct,xt,xt),Q.set(F,xt))}function q(F,ct,Q){let Rt=c.get(ct).get(F);l[Rt]!==Q&&(i.bindBufferBase(i.UNIFORM_BUFFER,Rt,Q),l[Rt]=Q)}function mt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},$=null,J={},d={},l={},f=new WeakMap,m=[],x=null,g=!1,p=null,y=null,S=null,M=null,T=null,v=null,_=null,E=new le(0,0,0),P=0,R=!1,b=null,D=null,B=null,L=null,V=null,z.set(0,0,i.canvas.width,i.canvas.height),ut.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:vt,disable:Bt,bindFramebuffer:Jt,drawBuffers:Tt,useProgram:ee,setBlending:St,setMaterial:wt,setFlipSided:Lt,setCullFace:Pt,setLineWidth:ce,setPolygonOffset:Kt,setScissorTest:jt,activeTexture:xe,bindTexture:be,unbindTexture:U,compressedTexImage2D:Ct,compressedTexImage3D:Mt,texImage2D:w,texImage3D:Z,pixelStorei:N,getParameter:tt,updateUBOMapping:H,uniformBlockBinding:q,texStorage2D:ie,texStorage3D:I,texSubImage2D:Xt,texSubImage3D:gt,compressedTexSubImage2D:me,compressedTexSubImage3D:zt,scissor:X,viewport:ht,reset:mt}}function c1(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new _t,h=new WeakMap,u=new Set,d,f=new WeakMap,m=new Set,x=new FinalizationRegistry(I=>m.delete(I)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(I,w){return g?new OffscreenCanvas(I,w):Pa("canvas")}function y(I,w,Z){let tt=1,N=ie(I);if((N.width>Z||N.height>Z)&&(tt=Z/Math.max(N.width,N.height)),tt<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let X=Math.floor(tt*N.width),ht=Math.floor(tt*N.height);d===void 0&&(d=p(X,ht));let H=w?p(X,ht):d;return H.width=X,H.height=ht,H.getContext("2d").drawImage(I,0,0,X,ht),_e("WebGLRenderer: Texture has been resized from ("+N.width+"x"+N.height+") to ("+X+"x"+ht+")."),H}else return"data"in I&&_e("WebGLRenderer: Image in DataTexture is too big ("+N.width+"x"+N.height+")."),I;return I}function S(I){return I.generateMipmaps}function M(I){i.generateMipmap(I)}function T(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(I,w,Z,tt,N,X=!1){if(I!==null){if(i[I]!==void 0)return i[I];_e("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let ht;tt&&(ht=t.get("EXT_texture_norm16"),ht||_e("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let H=w;if(w===i.RED&&(Z===i.FLOAT&&(H=i.R32F),Z===i.HALF_FLOAT&&(H=i.R16F),Z===i.UNSIGNED_BYTE&&(H=i.R8),Z===i.UNSIGNED_SHORT&&ht&&(H=ht.R16_EXT),Z===i.SHORT&&ht&&(H=ht.R16_SNORM_EXT)),w===i.RED_INTEGER&&(Z===i.UNSIGNED_BYTE&&(H=i.R8UI),Z===i.UNSIGNED_SHORT&&(H=i.R16UI),Z===i.UNSIGNED_INT&&(H=i.R32UI),Z===i.BYTE&&(H=i.R8I),Z===i.SHORT&&(H=i.R16I),Z===i.INT&&(H=i.R32I)),w===i.RG&&(Z===i.FLOAT&&(H=i.RG32F),Z===i.HALF_FLOAT&&(H=i.RG16F),Z===i.UNSIGNED_BYTE&&(H=i.RG8),Z===i.UNSIGNED_SHORT&&ht&&(H=ht.RG16_EXT),Z===i.SHORT&&ht&&(H=ht.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(Z===i.UNSIGNED_BYTE&&(H=i.RG8UI),Z===i.UNSIGNED_SHORT&&(H=i.RG16UI),Z===i.UNSIGNED_INT&&(H=i.RG32UI),Z===i.BYTE&&(H=i.RG8I),Z===i.SHORT&&(H=i.RG16I),Z===i.INT&&(H=i.RG32I)),w===i.RGB_INTEGER&&(Z===i.UNSIGNED_BYTE&&(H=i.RGB8UI),Z===i.UNSIGNED_SHORT&&(H=i.RGB16UI),Z===i.UNSIGNED_INT&&(H=i.RGB32UI),Z===i.BYTE&&(H=i.RGB8I),Z===i.SHORT&&(H=i.RGB16I),Z===i.INT&&(H=i.RGB32I)),w===i.RGBA_INTEGER&&(Z===i.UNSIGNED_BYTE&&(H=i.RGBA8UI),Z===i.UNSIGNED_SHORT&&(H=i.RGBA16UI),Z===i.UNSIGNED_INT&&(H=i.RGBA32UI),Z===i.BYTE&&(H=i.RGBA8I),Z===i.SHORT&&(H=i.RGBA16I),Z===i.INT&&(H=i.RGBA32I)),w===i.RGB&&(Z===i.UNSIGNED_SHORT&&ht&&(H=ht.RGB16_EXT),Z===i.SHORT&&ht&&(H=ht.RGB16_SNORM_EXT),Z===i.UNSIGNED_INT_5_9_9_9_REV&&(H=i.RGB9_E5),Z===i.UNSIGNED_INT_10F_11F_11F_REV&&(H=i.R11F_G11F_B10F)),w===i.RGBA){let q=X?Ia:Ge.getTransfer(N);Z===i.FLOAT&&(H=i.RGBA32F),Z===i.HALF_FLOAT&&(H=i.RGBA16F),Z===i.UNSIGNED_BYTE&&(H=q===Je?i.SRGB8_ALPHA8:i.RGBA8),Z===i.UNSIGNED_SHORT&&ht&&(H=ht.RGBA16_EXT),Z===i.SHORT&&ht&&(H=ht.RGBA16_SNORM_EXT),Z===i.UNSIGNED_SHORT_4_4_4_4&&(H=i.RGBA4),Z===i.UNSIGNED_SHORT_5_5_5_1&&(H=i.RGB5_A1)}return(H===i.R16F||H===i.R32F||H===i.RG16F||H===i.RG32F||H===i.RGBA16F||H===i.RGBA32F)&&t.get("EXT_color_buffer_float"),H}function _(I,w){let Z;return I?w===null||w===es||w===Vr?Z=i.DEPTH24_STENCIL8:w===Mi?Z=i.DEPTH32F_STENCIL8:w===Xo&&(Z=i.DEPTH24_STENCIL8,_e("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===es||w===Vr?Z=i.DEPTH_COMPONENT24:w===Mi?Z=i.DEPTH_COMPONENT32F:w===Xo&&(Z=i.DEPTH_COMPONENT16),Z}function E(I,w){return S(I)===!0||I.isFramebufferTexture&&I.minFilter!==Yn&&I.minFilter!==Zn?Math.log2(Math.max(w.width,w.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?w.mipmaps.length:1}function P(I){let w=new WeakRef(I);n.get(I).__ref=w,m.add(w),x.register(I,w,w)}function R(I){let w=n.get(I).__ref;w!==void 0&&(m.delete(w),x.unregister(w))}function b(I){B(I.target)}function D(I){L(I.target)}function B(I){I.removeEventListener("dispose",b),R(I),et(I),I.isVideoTexture&&h.delete(I),I.isHTMLTexture&&u.delete(I)}function L(I){I.removeEventListener("dispose",D),R(I),K(I)}function V(){for(let I of m){let w=I.deref();w!==void 0&&(w.isRenderTarget===!0?L(w):B(w))}m.clear(),u.clear()}function et(I){let w=n.get(I);if(w.__webglInit===void 0)return;let Z=I.source,tt=f.get(Z);if(tt){let N=tt[w.__cacheKey];N.usedTimes--,N.usedTimes===0&&O(I),Object.keys(tt).length===0&&f.delete(Z)}n.remove(I)}function O(I){let w=n.get(I);i.deleteTexture(w.__webglTexture);let Z=I.source,tt=f.get(Z);delete tt[w.__cacheKey],o.memory.textures--}function K(I){let w=n.get(I);w.__depthDisposeCallback&&w.__depthDisposeCallback();let Z=I.depthTexture;if(Z&&Z.renderTarget===I&&B(Z),I.isWebGLCubeRenderTarget)for(let N=0;N<6;N++){if(Array.isArray(w.__webglFramebuffer[N]))for(let X=0;X<w.__webglFramebuffer[N].length;X++)i.deleteFramebuffer(w.__webglFramebuffer[N][X]);else i.deleteFramebuffer(w.__webglFramebuffer[N]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[N])}else{if(Array.isArray(w.__webglFramebuffer))for(let N=0;N<w.__webglFramebuffer.length;N++)i.deleteFramebuffer(w.__webglFramebuffer[N]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let N=0;N<w.__webglColorRenderbuffer.length;N++)w.__webglColorRenderbuffer[N]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[N]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let tt=I.textures;for(let N=0,X=tt.length;N<X;N++){let ht=n.get(tt[N]);ht.__webglTexture&&(i.deleteTexture(ht.__webglTexture),o.memory.textures--),n.remove(tt[N])}n.remove(I)}let W=0;function $(){W=0}function J(){return W}function dt(I){W=I}function nt(){let I=W;return I>=s.maxTextures&&_e("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,I}function z(I){let w=[];return w.push(I.wrapS),w.push(I.wrapT),w.push(I.wrapR||0),w.push(I.magFilter),w.push(I.minFilter),w.push(I.anisotropy),w.push(I.internalFormat),w.push(I.format),w.push(I.type),w.push(I.generateMipmaps),w.push(I.mipmapsAutoUpdate),w.push(I.premultiplyAlpha),w.push(I.flipY),w.push(I.unpackAlignment),w.push(I.colorSpace),w.join()}function ut(I,w){let Z=n.get(I);if(I.isVideoTexture&&me(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&Z.__version!==I.version){let tt=I.image;if(tt===null)_e("WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)_e("WebGLRenderer: Texture marked for update but image is incomplete");else{wt(Z,I,w);return}}else I.isExternalTexture&&(Z.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,Z.__webglTexture,i.TEXTURE0+w)}function yt(I,w){let Z=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&Z.__version!==I.version){wt(Z,I,w);return}else I.isExternalTexture&&(Z.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,Z.__webglTexture,i.TEXTURE0+w)}function It(I,w){let Z=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&Z.__version!==I.version){wt(Z,I,w);return}e.bindTexture(i.TEXTURE_3D,Z.__webglTexture,i.TEXTURE0+w)}function vt(I,w){let Z=n.get(I);if(I.version>0&&Z.__version!==I.version){Lt(Z,I,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture,i.TEXTURE0+w)}let Bt={[Dc]:i.REPEAT,[us]:i.CLAMP_TO_EDGE,[Nc]:i.MIRRORED_REPEAT},Jt={[Yn]:i.NEAREST,[mm]:i.NEAREST_MIPMAP_NEAREST,[dl]:i.NEAREST_MIPMAP_LINEAR,[Zn]:i.LINEAR,[hh]:i.LINEAR_MIPMAP_NEAREST,[Gi]:i.LINEAR_MIPMAP_LINEAR},Tt={[ym]:i.NEVER,[Kd]:i.ALWAYS,[vm]:i.LESS,[$d]:i.LEQUAL,[Mm]:i.EQUAL,[Jd]:i.GEQUAL,[Sm]:i.GREATER,[bm]:i.NOTEQUAL};function ee(I,w){if(w.type===Mi&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===Zn||w.magFilter===hh||w.magFilter===dl||w.magFilter===Gi||w.minFilter===Zn||w.minFilter===hh||w.minFilter===dl||w.minFilter===Gi)&&_e("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,Bt[w.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,Bt[w.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,Bt[w.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,Jt[w.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,Jt[w.minFilter]),w.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,Tt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Yn||w.minFilter!==dl&&w.minFilter!==Gi||w.type===Mi&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let Z=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function pe(I,w){let Z=!1;I.__webglInit===void 0&&(I.__webglInit=!0,w.addEventListener("dispose",b),P(w));let tt=w.source,N=f.get(tt);N===void 0&&(N={},f.set(tt,N));let X=z(w);if(X!==I.__cacheKey){N[X]===void 0&&(N[X]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Z=!0),N[X].usedTimes++;let ht=N[I.__cacheKey];ht!==void 0&&(N[I.__cacheKey].usedTimes--,ht.usedTimes===0&&O(w)),I.__cacheKey=X,I.__webglTexture=N[X].texture}return Z}function at(I,w,Z){return Math.floor(Math.floor(I/Z)/w)}function St(I,w,Z,tt){let X=I.updateRanges;if(X.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,Z,tt,w.data);else{X.sort((F,ct)=>F.start-ct.start);let ht=0;for(let F=1;F<X.length;F++){let ct=X[ht],Q=X[F],xt=ct.start+ct.count,Rt=at(Q.start,w.width,4),At=at(ct.start,w.width,4);Q.start<=xt+1&&Rt===At&&at(Q.start+Q.count-1,w.width,4)===Rt?ct.count=Math.max(ct.count,Q.start+Q.count-ct.start):(++ht,X[ht]=Q)}X.length=ht+1;let H=e.getParameter(i.UNPACK_ROW_LENGTH),q=e.getParameter(i.UNPACK_SKIP_PIXELS),mt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let F=0,ct=X.length;F<ct;F++){let Q=X[F],xt=Math.floor(Q.start/4),Rt=Math.ceil(Q.count/4),At=xt%w.width,qt=Math.floor(xt/w.width),Ee=Rt,Et=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,At),e.pixelStorei(i.UNPACK_SKIP_ROWS,qt),e.texSubImage2D(i.TEXTURE_2D,0,At,qt,Ee,Et,Z,tt,w.data)}I.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,H),e.pixelStorei(i.UNPACK_SKIP_PIXELS,q),e.pixelStorei(i.UNPACK_SKIP_ROWS,mt)}}function wt(I,w,Z){let tt=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(tt=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(tt=i.TEXTURE_3D);let N=pe(I,w),X=w.source;e.bindTexture(tt,I.__webglTexture,i.TEXTURE0+Z);let ht=n.get(X);if(X.version!==ht.__version||N===!0){if(e.activeTexture(i.TEXTURE0+Z),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let Et=Ge.getPrimaries(Ge.workingColorSpace),re=w.colorSpace===Zs?null:Ge.getPrimaries(w.colorSpace),Me=w.colorSpace===Zs||Et===re?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me)}e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let q=y(w.image,!1,s.maxTextureSize);q=zt(w,q);let mt=r.convert(w.format,w.colorSpace),F=r.convert(w.type),ct=v(w.internalFormat,mt,F,w.normalized,w.colorSpace,w.isVideoTexture);ee(tt,w);let Q,xt=w.mipmaps,Rt=w.isVideoTexture!==!0,At=ht.__version===void 0||N===!0,qt=X.dataReady,Ee=E(w,q);if(w.isDepthTexture)ct=_(w.format===Ys,w.type),At&&(Rt?e.texStorage2D(i.TEXTURE_2D,1,ct,q.width,q.height):e.texImage2D(i.TEXTURE_2D,0,ct,q.width,q.height,0,mt,F,null));else if(w.isDataTexture)if(xt.length>0){Rt&&At&&e.texStorage2D(i.TEXTURE_2D,Ee,ct,xt[0].width,xt[0].height);for(let Et=0,re=xt.length;Et<re;Et++)Q=xt[Et],Rt?qt&&e.texSubImage2D(i.TEXTURE_2D,Et,0,0,Q.width,Q.height,mt,F,Q.data):e.texImage2D(i.TEXTURE_2D,Et,ct,Q.width,Q.height,0,mt,F,Q.data);w.generateMipmaps=!1}else Rt?(At&&e.texStorage2D(i.TEXTURE_2D,Ee,ct,q.width,q.height),qt&&St(w,q,mt,F)):e.texImage2D(i.TEXTURE_2D,0,ct,q.width,q.height,0,mt,F,q.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Rt&&At&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ee,ct,xt[0].width,xt[0].height,q.depth);for(let Et=0,re=xt.length;Et<re;Et++)if(Q=xt[Et],w.format!==Jn)if(mt!==null)if(Rt){if(qt)if(w.layerUpdates.size>0){let Me=cf(Q.width,Q.height,w.format,w.type);for(let Ot of w.layerUpdates){let qe=Q.data.subarray(Ot*Me/Q.data.BYTES_PER_ELEMENT,(Ot+1)*Me/Q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Et,0,0,Ot,Q.width,Q.height,1,mt,qe)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Et,0,0,0,Q.width,Q.height,q.depth,mt,Q.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Et,ct,Q.width,Q.height,q.depth,0,Q.data,0,0);else _e("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Rt?qt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Et,0,0,0,Q.width,Q.height,q.depth,mt,F,Q.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Et,ct,Q.width,Q.height,q.depth,0,mt,F,Q.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{Rt&&At&&e.texStorage2D(i.TEXTURE_2D,Ee,ct,xt[0].width,xt[0].height);for(let Et=0,re=xt.length;Et<re;Et++)Q=xt[Et],w.format!==Jn?mt!==null?Rt?qt&&e.compressedTexSubImage2D(i.TEXTURE_2D,Et,0,0,Q.width,Q.height,mt,Q.data):e.compressedTexImage2D(i.TEXTURE_2D,Et,ct,Q.width,Q.height,0,Q.data):_e("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Rt?qt&&e.texSubImage2D(i.TEXTURE_2D,Et,0,0,Q.width,Q.height,mt,F,Q.data):e.texImage2D(i.TEXTURE_2D,Et,ct,Q.width,Q.height,0,mt,F,Q.data)}else if(w.isDataArrayTexture)if(Rt){if(At&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ee,ct,q.width,q.height,q.depth),qt)if(w.layerUpdates.size>0){let Et=cf(q.width,q.height,w.format,w.type);for(let re of w.layerUpdates){let Me=q.data.subarray(re*Et/q.data.BYTES_PER_ELEMENT,(re+1)*Et/q.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,re,q.width,q.height,1,mt,F,Me)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,q.width,q.height,q.depth,mt,F,q.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,ct,q.width,q.height,q.depth,0,mt,F,q.data);else if(w.isData3DTexture)Rt?(At&&e.texStorage3D(i.TEXTURE_3D,Ee,ct,q.width,q.height,q.depth),qt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,q.width,q.height,q.depth,mt,F,q.data)):e.texImage3D(i.TEXTURE_3D,0,ct,q.width,q.height,q.depth,0,mt,F,q.data);else if(w.isFramebufferTexture){if(At)if(Rt)e.texStorage2D(i.TEXTURE_2D,Ee,ct,q.width,q.height);else{let Et=q.width,re=q.height;for(let Me=0;Me<Ee;Me++)e.texImage2D(i.TEXTURE_2D,Me,ct,Et,re,0,mt,F,null),Et>>=1,re>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in i){let Et=i.canvas;if(Et.hasAttribute("layoutsubtree")||Et.setAttribute("layoutsubtree","true"),q.parentNode!==Et){Et.appendChild(q),u.add(w),Et.onpaint=re=>{let Me=re.changedElements;for(let Ot of u)Me.includes(Ot.image)&&(Ot.needsUpdate=!0)},Et.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,q);else{let Me=i.RGBA,Ot=i.RGBA,qe=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Me,Ot,qe,q)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(xt.length>0){if(Rt&&At){let Et=ie(xt[0]);e.texStorage2D(i.TEXTURE_2D,Ee,ct,Et.width,Et.height)}for(let Et=0,re=xt.length;Et<re;Et++)Q=xt[Et],Rt?qt&&e.texSubImage2D(i.TEXTURE_2D,Et,0,0,mt,F,Q):e.texImage2D(i.TEXTURE_2D,Et,ct,mt,F,Q);w.generateMipmaps=!1}else if(Rt){if(At){let Et=ie(q);e.texStorage2D(i.TEXTURE_2D,Ee,ct,Et.width,Et.height)}qt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,mt,F,q)}else e.texImage2D(i.TEXTURE_2D,0,ct,mt,F,q);S(w)&&w.mipmapsAutoUpdate===!0&&M(tt),ht.__version=X.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function Lt(I,w,Z){if(w.image.length!==6)return;let tt=pe(I,w),N=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+Z);let X=n.get(N);if(N.version!==X.__version||tt===!0){e.activeTexture(i.TEXTURE0+Z);let ht=Ge.getPrimaries(Ge.workingColorSpace),H=w.colorSpace===Zs?null:Ge.getPrimaries(w.colorSpace),q=w.colorSpace===Zs||ht===H?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,q);let mt=w.isCompressedTexture||w.image[0].isCompressedTexture,F=w.image[0]&&w.image[0].isDataTexture,ct=[];for(let Ot=0;Ot<6;Ot++)!mt&&!F?ct[Ot]=y(w.image[Ot],!0,s.maxCubemapSize):ct[Ot]=F?w.image[Ot].image:w.image[Ot],ct[Ot]=zt(w,ct[Ot]);let Q=ct[0],xt=r.convert(w.format,w.colorSpace),Rt=r.convert(w.type),At=v(w.internalFormat,xt,Rt,w.normalized,w.colorSpace),qt=w.isVideoTexture!==!0,Ee=X.__version===void 0||tt===!0,Et=N.dataReady,re=E(w,Q);ee(i.TEXTURE_CUBE_MAP,w);let Me;if(w.isDepthTexture){if(At=_(w.format===Ys,w.type),Ee)if(qt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,At,Q.width,Q.height);else for(let Ot=0;Ot<6;Ot++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,At,Q.width,Q.height,0,xt,Rt,null)}else if(mt){qt&&Ee&&e.texStorage2D(i.TEXTURE_CUBE_MAP,re,At,Q.width,Q.height);for(let Ot=0;Ot<6;Ot++){Me=ct[Ot].mipmaps;for(let qe=0;qe<Me.length;qe++){let Tn=Me[qe];w.format!==Jn?xt!==null?qt?Et&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,qe,0,0,Tn.width,Tn.height,xt,Tn.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,qe,At,Tn.width,Tn.height,0,Tn.data):_e("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):qt?Et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,qe,0,0,Tn.width,Tn.height,xt,Rt,Tn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,qe,At,Tn.width,Tn.height,0,xt,Rt,Tn.data)}}}else{if(Me=w.mipmaps,qt&&Ee){Me.length>0&&re++;let Ot=ie(ct[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,re,At,Ot.width,Ot.height)}for(let Ot=0;Ot<6;Ot++)if(F){qt?Et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,0,0,ct[Ot].width,ct[Ot].height,xt,Rt,ct[Ot].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,At,ct[Ot].width,ct[Ot].height,0,xt,Rt,ct[Ot].data);for(let qe=0;qe<Me.length;qe++){let _i=Me[qe].image[Ot].image;qt?Et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,qe+1,0,0,_i.width,_i.height,xt,Rt,_i.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,qe+1,At,_i.width,_i.height,0,xt,Rt,_i.data)}}else{qt?Et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,0,0,xt,Rt,ct[Ot]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,At,xt,Rt,ct[Ot]);for(let qe=0;qe<Me.length;qe++){let Tn=Me[qe];qt?Et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,qe+1,0,0,xt,Rt,Tn.image[Ot]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,qe+1,At,xt,Rt,Tn.image[Ot])}}}S(w)&&w.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),X.__version=N.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function Pt(I,w,Z,tt,N,X){let ht=r.convert(Z.format,Z.colorSpace),H=r.convert(Z.type),q=v(Z.internalFormat,ht,H,Z.normalized,Z.colorSpace),mt=n.get(w),F=n.get(Z);if(F.__renderTarget=w,!mt.__hasExternalTextures){let ct=Math.max(1,w.width>>X),Q=Math.max(1,w.height>>X);N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?e.texImage3D(N,X,q,ct,Q,w.depth,0,ht,H,null):e.texImage2D(N,X,q,ct,Q,0,ht,H,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),gt(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,tt,N,F.__webglTexture,0,Xt(w)):(N===i.TEXTURE_2D||N>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&N<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,tt,N,F.__webglTexture,X),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ce(I,w,Z){if(i.bindRenderbuffer(i.RENDERBUFFER,I),w.depthBuffer){let tt=w.depthTexture,N=tt&&tt.isDepthTexture?tt.type:null,X=_(w.stencilBuffer,N),ht=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;gt(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Xt(w),X,w.width,w.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,Xt(w),X,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,X,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ht,i.RENDERBUFFER,I)}else{let tt=w.textures;for(let N=0;N<tt.length;N++){let X=tt[N],ht=r.convert(X.format,X.colorSpace),H=r.convert(X.type),q=v(X.internalFormat,ht,H,X.normalized,X.colorSpace);gt(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Xt(w),q,w.width,w.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,Xt(w),q,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,q,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Kt(I,w,Z){let tt=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let N=n.get(w.depthTexture);N.__renderTarget=w;let X=tt?w.depthTexture.image[0]:w.depthTexture.image;(!N.__webglTexture||X.width!==w.width||X.height!==w.height)&&(X.width=w.width,X.height=w.height,w.depthTexture.needsUpdate=!0),tt?vt(w.depthTexture,0):ut(w.depthTexture,0);let ht=N.__webglTexture,H=Xt(w),q=tt?i.TEXTURE_CUBE_MAP_POSITIVE_X+Z:i.TEXTURE_2D,mt=w.depthTexture.format===Ys?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===Us)gt(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,mt,q,ht,0,H):i.framebufferTexture2D(i.FRAMEBUFFER,mt,q,ht,0);else if(w.depthTexture.format===Ys)gt(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,mt,q,ht,0,H):i.framebufferTexture2D(i.FRAMEBUFFER,mt,q,ht,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function jt(I){let w=n.get(I),Z=I.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==I.depthTexture){let tt=I.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),tt){let N=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,tt.removeEventListener("dispose",N)};tt.addEventListener("dispose",N),w.__depthDisposeCallback=N}w.__boundDepthTexture=tt}if(I.depthTexture&&!w.__autoAllocateDepthBuffer)if(Z)for(let tt=0;tt<6;tt++)Kt(w.__webglFramebuffer[tt],I,tt);else I.texture.mipmaps.length>0?Kt(w.__webglFramebuffer[0],I,0):Kt(w.__webglFramebuffer,I,0);else if(Z){w.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[tt]),w.__webglDepthbuffer[tt]===void 0)w.__webglDepthbuffer[tt]=i.createRenderbuffer(),ce(w.__webglDepthbuffer[tt],I,!1);else{let N=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=w.__webglDepthbuffer[tt];i.bindRenderbuffer(i.RENDERBUFFER,X),i.framebufferRenderbuffer(i.FRAMEBUFFER,N,i.RENDERBUFFER,X)}}else if(I.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),ce(w.__webglDepthbuffer,I,!1);else{let N=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,X),i.framebufferRenderbuffer(i.FRAMEBUFFER,N,i.RENDERBUFFER,X)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function xe(I,w,Z){let tt=n.get(I);w!==void 0&&Pt(tt.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Z!==void 0&&jt(I)}function be(I){let w=I.texture,Z=n.get(I),tt=n.get(w);I.addEventListener("dispose",D),P(I);let N=I.textures,X=I.isWebGLCubeRenderTarget===!0,ht=N.length>1;if(ht||(tt.__webglTexture===void 0&&(tt.__webglTexture=i.createTexture()),tt.__version=w.version,o.memory.textures++),X){Z.__webglFramebuffer=[];for(let H=0;H<6;H++)if(w.mipmaps.length>0){Z.__webglFramebuffer[H]=[];for(let q=0;q<w.mipmaps.length;q++)Z.__webglFramebuffer[H][q]=i.createFramebuffer()}else Z.__webglFramebuffer[H]=i.createFramebuffer()}else{if(w.mipmaps.length>0){Z.__webglFramebuffer=[];for(let H=0;H<w.mipmaps.length;H++)Z.__webglFramebuffer[H]=i.createFramebuffer()}else Z.__webglFramebuffer=i.createFramebuffer();if(ht)for(let H=0,q=N.length;H<q;H++){let mt=n.get(N[H]);mt.__webglTexture===void 0&&(mt.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&gt(I)===!1){Z.__webglMultisampledFramebuffer=i.createFramebuffer(),Z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let H=0;H<N.length;H++){let q=N[H];Z.__webglColorRenderbuffer[H]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Z.__webglColorRenderbuffer[H]);let mt=r.convert(q.format,q.colorSpace),F=r.convert(q.type),ct=v(q.internalFormat,mt,F,q.normalized,q.colorSpace,I.isXRRenderTarget===!0),Q=Xt(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,Q,ct,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+H,i.RENDERBUFFER,Z.__webglColorRenderbuffer[H])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(Z.__webglDepthRenderbuffer=i.createRenderbuffer(),ce(Z.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(X){e.bindTexture(i.TEXTURE_CUBE_MAP,tt.__webglTexture),ee(i.TEXTURE_CUBE_MAP,w);for(let H=0;H<6;H++)if(w.mipmaps.length>0)for(let q=0;q<w.mipmaps.length;q++)Pt(Z.__webglFramebuffer[H][q],I,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+H,q);else Pt(Z.__webglFramebuffer[H],I,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+H,0);S(w)?M(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}else if(ht){for(let H=0,q=N.length;H<q;H++){let mt=N[H],F=n.get(mt),ct=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ct=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ct,F.__webglTexture),ee(ct,mt),Pt(Z.__webglFramebuffer,I,mt,i.COLOR_ATTACHMENT0+H,ct,0),S(mt)&&M(ct)}e.unbindTexture()}else{let H=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(H=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(H,tt.__webglTexture),ee(H,w),w.mipmaps.length>0)for(let q=0;q<w.mipmaps.length;q++)Pt(Z.__webglFramebuffer[q],I,w,i.COLOR_ATTACHMENT0,H,q);else Pt(Z.__webglFramebuffer,I,w,i.COLOR_ATTACHMENT0,H,0);S(w)?M(H):w.mipmaps.length>0&&i.texParameteri(H,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}I.depthBuffer&&jt(I)}function U(I){let w=I.textures;for(let Z=0,tt=w.length;Z<tt;Z++){let N=w[Z];if(S(N)&&N.mipmapsAutoUpdate===!0){let X=T(I),ht=n.get(N).__webglTexture;e.bindTexture(X,ht),M(X),e.unbindTexture()}}}let Ct=[];function Mt(I){if(I.samples>0){if(gt(I)===!1){let w=I.textures,Z=I.width,tt=I.height,N=i.COLOR_BUFFER_BIT,X=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=n.get(I),H=w.length>1;if(H)for(let mt=0;mt<w.length;mt++)e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ht.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ht.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ht.__webglFramebuffer);for(let mt=0;mt<w.length;mt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(N|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(N|=i.STENCIL_BUFFER_BIT)),H){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ht.__webglColorRenderbuffer[mt]);let F=n.get(w[mt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,F,0)}i.blitFramebuffer(0,0,Z,tt,0,0,Z,tt,N,i.NEAREST),l===!0&&(Ct.length=0,Ct.push(i.COLOR_ATTACHMENT0+mt),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&Ct.push(X),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ct))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),H)for(let mt=0;mt<w.length;mt++){e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.RENDERBUFFER,ht.__webglColorRenderbuffer[mt]);let F=n.get(w[mt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.TEXTURE_2D,F,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ht.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let w=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function Xt(I){return Math.min(s.maxSamples,I.samples)}function gt(I){let w=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function me(I){let w=o.render.frame;h.get(I)!==w&&(h.set(I,w),I.update())}function zt(I,w){let Z=I.colorSpace,tt=I.format,N=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||Z!==cr&&Z!==Zs&&(Ge.getTransfer(Z)===Je?(tt!==Jn||N!==vi)&&_e("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ve("WebGLTextures: Unsupported texture color space:",Z)),w}function ie(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=nt,this.resetTextureUnits=$,this.getTextureUnits=J,this.setTextureUnits=dt,this.setTexture2D=ut,this.setTexture2DArray=yt,this.setTexture3D=It,this.setTextureCube=vt,this.rebindTextures=xe,this.setupRenderTarget=be,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=Mt,this.setupDepthRenderbuffer=jt,this.setupFrameBufferTexture=Pt,this.useMultisampledRTT=gt,this.dispose=V}function h1(i,t){function e(n,s=Zs){let r,o=Ge.getTransfer(s);if(n===vi)return i.UNSIGNED_BYTE;if(n===dh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===fh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Xd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===qd)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Vd)return i.BYTE;if(n===Wd)return i.SHORT;if(n===Xo)return i.UNSIGNED_SHORT;if(n===uh)return i.INT;if(n===es)return i.UNSIGNED_INT;if(n===Mi)return i.FLOAT;if(n===cn)return i.HALF_FLOAT;if(n===Yd)return i.ALPHA;if(n===Zd)return i.RGB;if(n===Jn)return i.RGBA;if(n===Us)return i.DEPTH_COMPONENT;if(n===Ys)return i.DEPTH_STENCIL;if(n===ph)return i.RED;if(n===mh)return i.RED_INTEGER;if(n===yr)return i.RG;if(n===gh)return i.RG_INTEGER;if(n===xh)return i.RGBA_INTEGER;if(n===fl||n===pl||n===ml||n===gl)if(o===Je)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===fl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===pl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ml)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===gl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===fl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===pl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ml)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===gl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===_h||n===yh||n===vh||n===Mh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===_h)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===yh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===vh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Mh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Sh||n===bh||n===Eh||n===Th||n===wh||n===xl||n===Ah)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Sh||n===bh)return o===Je?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Eh)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Th)return r.COMPRESSED_R11_EAC;if(n===wh)return r.COMPRESSED_SIGNED_R11_EAC;if(n===xl)return r.COMPRESSED_RG11_EAC;if(n===Ah)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Rh||n===Ch||n===Ih||n===Ph||n===Lh||n===Dh||n===Nh||n===Uh||n===Fh||n===Bh||n===Oh||n===zh||n===kh||n===Hh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Rh)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ch)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ih)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ph)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Lh)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Dh)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Nh)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Uh)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Fh)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Bh)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Oh)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===zh)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===kh)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Hh)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Gh||n===Vh||n===Wh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Gh)return o===Je?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Vh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Wh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Xh||n===qh||n===_l||n===Yh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Xh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===qh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===_l)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Yh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Vr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var u1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,d1=`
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

}`,bf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ha(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new bn({vertexShader:u1,fragmentShader:d1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Te(new Hs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ef=class extends ds{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,m=null,x=typeof XRWebGLBinding<"u",g=new bf,p={},y=e.getContextAttributes(),S=null,M=null,T=[],v=[],_=new _t,E=null,P=null,R=new si;R.viewport=new _n;let b=new si;b.viewport=new _n;let D=[R,b],B=new ih,L=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let ut=T[z];return ut===void 0&&(ut=new Lo,T[z]=ut),ut.getTargetRaySpace()},this.getControllerGrip=function(z){let ut=T[z];return ut===void 0&&(ut=new Lo,T[z]=ut),ut.getGripSpace()},this.getHand=function(z){let ut=T[z];return ut===void 0&&(ut=new Lo,T[z]=ut),ut.getHandSpace()};function et(z){let ut=v.indexOf(z.inputSource);if(ut===-1)return;let yt=T[ut];yt!==void 0&&(yt.update(z.inputSource,z.frame,c||o),yt.dispatchEvent({type:z.type,data:z.inputSource}))}function O(){s.removeEventListener("select",et),s.removeEventListener("selectstart",et),s.removeEventListener("selectend",et),s.removeEventListener("squeeze",et),s.removeEventListener("squeezestart",et),s.removeEventListener("squeezeend",et),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",K);for(let z=0;z<T.length;z++){let ut=v[z];ut!==null&&(v[z]=null,T[z].disconnect(ut))}L=null,V=null,g.reset();for(let z in p)delete p[z];if(t.setRenderTarget(S),f=null,d=null,u=null,s=null,M=null,nt.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(_.width,_.height,!1),P!==null){let z=P.camera;z.fov=P.fov,z.zoom=P.zoom,z.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){r=z,n.isPresenting===!0&&_e("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){a=z,n.isPresenting===!0&&_e("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(z){c=z},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(z){if(s=z,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",et),s.addEventListener("selectstart",et),s.addEventListener("selectend",et),s.addEventListener("squeeze",et),s.addEventListener("squeezestart",et),s.addEventListener("squeezeend",et),s.addEventListener("end",O),s.addEventListener("inputsourceschange",K),y.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let yt=null,It=null,vt=null;y.depth&&(vt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,yt=y.stencil?Ys:Us,It=y.stencil?Vr:es);let Bt={colorFormat:e.RGBA8,depthFormat:vt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Bt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new mn(d.textureWidth,d.textureHeight,{format:Jn,type:vi,depthTexture:new zs(d.textureWidth,d.textureHeight,It,void 0,void 0,void 0,void 0,void 0,void 0,yt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let yt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,yt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new mn(f.framebufferWidth,f.framebufferHeight,{format:Jn,type:vi,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),nt.setContext(s),nt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function K(z){for(let ut=0;ut<z.removed.length;ut++){let yt=z.removed[ut],It=v.indexOf(yt);It>=0&&(v[It]=null,T[It].disconnect(yt))}for(let ut=0;ut<z.added.length;ut++){let yt=z.added[ut],It=v.indexOf(yt);if(It===-1){for(let Bt=0;Bt<T.length;Bt++)if(Bt>=v.length){v.push(yt),It=Bt;break}else if(v[Bt]===null){v[Bt]=yt,It=Bt;break}if(It===-1)break}let vt=T[It];vt&&vt.connect(yt)}}function W(z,ut){ut===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(ut.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(s===null)return;let ut=z.near,yt=z.far;g.texture!==null&&(g.depthNear>0&&(ut=g.depthNear),g.depthFar>0&&(yt=g.depthFar)),B.near=b.near=R.near=ut,B.far=b.far=R.far=yt,(L!==B.near||V!==B.far)&&(s.updateRenderState({depthNear:B.near,depthFar:B.far}),L=B.near,V=B.far),B.layers.mask=z.layers.mask|6,R.layers.mask=B.layers.mask&-5,b.layers.mask=B.layers.mask&-3;let It=z.parent,vt=B.cameras;W(B,It);for(let Bt=0;Bt<vt.length;Bt++)W(vt[Bt],It);B.projectionMatrix.copy(R.projectionMatrix),B.projectionMatrixInverse.copy(R.projectionMatrixInverse),P===null&&z.isPerspectiveCamera&&(P={camera:z,fov:z.fov,zoom:z.zoom}),$(z,B,It)};function $(z,ut,yt){yt===null?z.matrix.copy(ut.matrixWorld):(z.matrix.copy(yt.matrixWorld),z.matrix.invert(),z.matrix.multiply(ut.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(ut.projectionMatrix),z.projectionMatrixInverse.copy(ut.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=Co*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(z){l=z,d!==null&&(d.fixedFoveation=z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=z)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(B)},this.getCameraTexture=function(z){return p[z]};let J=null;function dt(z,ut){if(h=ut.getViewerPose(c||o),m=ut,h!==null){let yt=h.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let It=!1;yt.length!==B.cameras.length&&(B.cameras.length=0,It=!0);for(let Tt=0;Tt<yt.length;Tt++){let ee=yt[Tt],pe=null;if(f!==null)pe=f.getViewport(ee);else{let St=u.getViewSubImage(d,ee);pe=St.viewport,Tt===0&&(t.setRenderTargetTextures(M,St.colorTexture,St.depthStencilTexture),t.setRenderTarget(M))}let at=D[Tt];at===void 0&&(at=new si,at.layers.enable(Tt),at.viewport=new _n,D[Tt]=at),at.matrix.fromArray(ee.transform.matrix),at.matrix.decompose(at.position,at.quaternion,at.scale),at.projectionMatrix.fromArray(ee.projectionMatrix),at.projectionMatrixInverse.copy(at.projectionMatrix).invert(),at.viewport.set(pe.x,pe.y,pe.width,pe.height),Tt===0&&(B.matrix.copy(at.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),It===!0&&B.cameras.push(at)}let vt=s.enabledFeatures;if(vt&&vt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let Tt=u.getDepthInformation(yt[0]);Tt&&Tt.isValid&&Tt.texture&&g.init(Tt,s.renderState)}if(vt&&vt.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let Tt=0;Tt<yt.length;Tt++){let ee=yt[Tt].camera;if(ee){let pe=p[ee];pe||(pe=new Ha,p[ee]=pe);let at=u.getCameraImage(ee);pe.sourceTexture=at}}}}for(let yt=0;yt<T.length;yt++){let It=v[yt],vt=T[yt];It!==null&&vt!==void 0&&vt.update(It,ut,c||o)}J&&J(z,ut),ut.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ut}),m=null}let nt=new i0;nt.setAnimationLoop(dt),this.setAnimationLoop=function(z){J=z},this.dispose=function(){}}},f1=new he,f0=new Ae;f0.set(-1,0,0,0,1,0,0,0,1);function p1(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,of(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,y,S,M){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(g,p):p.isMeshLambertMaterial?(r(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,M)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,y,S):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===$n&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===$n&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let y=t.get(p),S=y.envMap,M=y.envMapRotation;S&&(g.envMap.value=S,g.envMapRotation.value.setFromMatrix4(f1.makeRotationFromEuler(M)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(f0),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,y,S){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*y,g.scale.value=S*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,y){g.ior.value=p.ior,p.diffuseRoughness>0&&(g.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===$n&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let y=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function m1(i,t,e,n){let s={},r={};function o(y,S){let M=S.program;n.uniformBlockBinding(y,M,s[y.id])}function a(y,S){let M=s[y.id];M===void 0&&(m(y),M=l(y),s[y.id]=M,y.addEventListener("dispose",g));let T=S.program;n.updateUBOMapping(y,T);let v=t.render.frame;r[y.id]!==v&&(c(y),r[y.id]=v)}function l(y){let S=i.createBuffer(),M=y.__size,T=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,M,T),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function c(y){let S=s[y.id],M=y.uniforms,T=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let v=0,_=M.length;v<_;v++){let E=M[v];if(Array.isArray(E))for(let P=0,R=E.length;P<R;P++)h(E[P],v,P,T);else h(E,v,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,S,M,T){if(d(y,S,M,T)===!0){let v=y.__offset,_=y.value;if(Array.isArray(_)){let E=0;for(let P=0;P<_.length;P++){let R=_[P],b=x(R,!0);u(R,y.__data,E),E+=b.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,v,y.__data)}}function u(y,S,M){typeof y=="number"||typeof y=="boolean"?S[M]=y:y.isMatrix3?(S[M]=y.elements[0],S[M+1]=y.elements[1],S[M+2]=y.elements[2],S[M+3]=0,S[M+4]=y.elements[3],S[M+5]=y.elements[4],S[M+6]=y.elements[5],S[M+7]=0,S[M+8]=y.elements[6],S[M+9]=y.elements[7],S[M+10]=y.elements[8],S[M+11]=0):ArrayBuffer.isView(y)?S.set(y.subarray(0,S.length-M),M):y.toArray(S,M)}function d(y,S,M,T){let v=y.value,_=S+"_"+M;if(Array.isArray(v)){T[_]===void 0&&(T[_]=[]);let E=T[_],P=!1;for(let R=0;R<v.length;R++)f(v[R],E,R)===!0&&(P=!0);return P}return f(v,T,_)}function f(y,S,M){if(S[M]===void 0)return typeof y=="number"||typeof y=="boolean"?S[M]=y:ArrayBuffer.isView(y)?S[M]=y.slice():S[M]=y.clone(),!0;{let T=S[M];if(typeof y=="number"||typeof y=="boolean"){if(T!==y)return S[M]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(T.equals(y)===!1)return T.copy(y),!0}}return!1}function m(y){let S=y.uniforms,M=0,T=16;for(let _=0,E=S.length;_<E;_++){let P=Array.isArray(S[_])?S[_]:[S[_]];for(let R=0,b=P.length;R<b;R++){let D=P[R],B=Array.isArray(D.value)?D.value:[D.value],L=Array.isArray(S[_])||Array.isArray(D.value),V=M;for(let O=0,K=B.length;O<K;O++){let W=B[O],$=x(W,L),J=M%T,dt=J%$.boundary,nt=J+dt;M+=dt,nt!==0&&T-nt<$.storage&&(M+=T-nt),O===0&&(V=M),M+=$.storage}let et=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new et((M-V)/Float32Array.BYTES_PER_ELEMENT),D.__offset=V}}let v=M%T;return v>0&&(M+=T-v),y.__size=M,y.__cache={},this}function x(y,S){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=16,M.storage=48):y.isMatrix4?(M.boundary=16,M.storage=64):y.isTexture?_e("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(M.boundary=16,M.storage=y.byteLength):_e("WebGLRenderer: Unsupported uniform value type.",y),S===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function g(y){let S=y.target;S.removeEventListener("dispose",g),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function p(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:p}}var g1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),xs=null;function x1(){return xs===null&&(xs=new Bs(g1,16,16,yr,cn),xs.name="DFG_LUT",xs.minFilter=Zn,xs.magFilter=Zn,xs.wrapS=us,xs.wrapT=us,xs.generateMipmaps=!1,xs.needsUpdate=!0),xs}var tu=class{constructor(t={}){let{canvas:e=Em(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=vi}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let x=f,g=new Set([xh,gh,mh]),p=new Set([vi,es,Xo,Vr,dh,fh]),y=new Uint32Array(4),S=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},T=null,v=null,_=[],E=[],P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ms,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,b=!1,D=null,B=null,L=null,V=null;this._outputColorSpace=On;let et=0,O=0,K=null,W=-1,$=null,J=new _n,dt=new _n,nt=null,z=new le(0),ut=0,yt=e.width,It=e.height,vt=1,Bt=null,Jt=null,Tt=new _n(0,0,yt,It),ee=new _n(0,0,yt,It),pe=!1,at=new ur,St=new zc,wt=!1,Lt=!1,Pt=new he,ce=new C,Kt=new _n,jt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},xe=!1;function be(){return K===null?vt:1}let U=n;function Ct(A,G){return e.getContext(A,G)}let Mt,Xt,gt,me,zt,ie,I,w,Z,tt,N,X,ht,H,q,mt,F,ct,Q,xt,Rt,At,qt;try{let A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",re,!1),e.addEventListener("webglcontextrestored",Me,!1),e.addEventListener("webglcontextcreationerror",Ot,!1),U===null){let G="webgl2";if(U=Ct(G,A),U===null)throw Ct(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ee()}catch(A){throw e.removeEventListener("webglcontextlost",re,!1),e.removeEventListener("webglcontextrestored",Me,!1),e.removeEventListener("webglcontextcreationerror",Ot,!1),ve("WebGLRenderer: "+A.message),A}function Ee(){Mt=new RM(U),Mt.init(),Rt=new h1(U,Mt),Xt=new xM(U,Mt,t,Rt),gt=new l1(U,Mt),Xt.reversedDepthBuffer&&d&&gt.buffers.depth.setReversed(!0),B=U.createFramebuffer(),L=U.createFramebuffer(),V=U.createFramebuffer(),me=new PM(U),zt=new ZS,ie=new c1(U,Mt,gt,zt,Xt,Rt,me),I=new AM(R),w=new D_(U),At=new mM(U,w),Z=new CM(U,w,me,At),tt=new DM(U,Z,w,At,me),ct=new LM(U,Xt,ie),q=new _M(zt),N=new YS(R,I,Mt,Xt,At,q),X=new p1(R,zt),ht=new JS,H=new n1(Mt),F=new pM(R,I,gt,tt,m,l),mt=new a1(R,tt,Xt),qt=new m1(U,me,Xt,gt),Q=new gM(U,Mt,me),xt=new IM(U,Mt,me),me.programs=N.programs,R.capabilities=Xt,R.extensions=Mt,R.properties=zt,R.renderLists=ht,R.shadowMap=mt,R.state=gt,R.info=me}x!==vi&&(P=new UM(x,e.width,e.height,a,s,r));let Et=new Ef(R,U);this.xr=Et,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let A=Mt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Mt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return vt},this.setPixelRatio=function(A){A!==void 0&&(vt=A,this.setSize(yt,It,!1))},this.getSize=function(A){return A.set(yt,It)},this.setSize=function(A,G,st=!0){if(Et.isPresenting){_e("WebGLRenderer: Can't change size while VR device is presenting.");return}yt=A,It=G,e.width=Math.floor(A*vt),e.height=Math.floor(G*vt),st===!0&&(e.style.width=A+"px",e.style.height=G+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,A,G)},this.getDrawingBufferSize=function(A){return A.set(yt*vt,It*vt).floor()},this.setDrawingBufferSize=function(A,G,st){yt=A,It=G,vt=st,e.width=Math.floor(A*st),e.height=Math.floor(G*st),this.setViewport(0,0,A,G)},this.setEffects=function(A){if(x===vi){ve("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let G=0;G<A.length;G++)if(A[G].isOutputPass===!0){_e("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(J)},this.getViewport=function(A){return A.copy(Tt)},this.setViewport=function(A,G,st,j){A.isVector4?Tt.set(A.x,A.y,A.z,A.w):Tt.set(A,G,st,j),gt.viewport(J.copy(Tt).multiplyScalar(be()).round())},this.getScissor=function(A){return A.copy(ee)},this.setScissor=function(A,G,st,j){A.isVector4?ee.set(A.x,A.y,A.z,A.w):ee.set(A,G,st,j),gt.scissor(dt.copy(ee).multiplyScalar(be()).round())},this.getScissorTest=function(){return pe},this.setScissorTest=function(A){gt.setScissorTest(pe=A)},this.setOpaqueSort=function(A){Bt=A},this.setTransparentSort=function(A){Jt=A},this.getClearColor=function(A){return A.copy(F.getClearColor())},this.setClearColor=function(){F.setClearColor(...arguments)},this.getClearAlpha=function(){return F.getClearAlpha()},this.setClearAlpha=function(){F.setClearAlpha(...arguments)},this.clear=function(A=!0,G=!0,st=!0){let j=0;if(A){let it=!1;if(K!==null){let Ft=K.texture.format;it=g.has(Ft)}if(it){let Ft=K.texture.type,Zt=p.has(Ft),Nt=F.getClearColor(),kt=F.getClearAlpha(),ne=Nt.r,we=Nt.g,Se=Nt.b;Zt?(y[0]=ne,y[1]=we,y[2]=Se,y[3]=kt,U.clearBufferuiv(U.COLOR,0,y)):(S[0]=ne,S[1]=we,S[2]=Se,S[3]=kt,U.clearBufferiv(U.COLOR,0,S))}else j|=U.COLOR_BUFFER_BIT}G&&(j|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),st&&(j|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j!==0&&U.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),D=A},this.dispose=function(){e.removeEventListener("webglcontextlost",re,!1),e.removeEventListener("webglcontextrestored",Me,!1),e.removeEventListener("webglcontextcreationerror",Ot,!1),F.dispose(),ht.dispose(),H.dispose(),ie.dispose(),zt.dispose(),I.dispose(),tt.dispose(),Z.dispose(),At.dispose(),qt.dispose(),N.dispose(),Et.dispose(),Et.removeEventListener("sessionstart",qi),Et.removeEventListener("sessionend",di),An.stop()};function re(A){A.preventDefault(),La("WebGLRenderer: Context Lost."),b=!0}function Me(){La("WebGLRenderer: Context Restored."),b=!1;let A=me.autoReset,G=mt.enabled,st=mt.autoUpdate,j=mt.needsUpdate,it=mt.type;Ee(),me.autoReset=A,mt.enabled=G,mt.autoUpdate=st,mt.needsUpdate=j,mt.type=it}function Ot(A){ve("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function qe(A){let G=A.target;G.removeEventListener("dispose",qe),Tn(G)}function Tn(A){_i(A),zt.remove(A)}function _i(A){let G=zt.get(A).programs;G!==void 0&&(G.forEach(function(st){N.releaseProgram(st)}),A.isShaderMaterial&&N.releaseShaderCache(A))}this.renderBufferDirect=function(A,G,st,j,it,Ft){G===null&&(G=jt);let Zt=it.isMesh&&it.matrixWorld.determinantAffine()<0,Nt=Gl(A,G,st,j,it);gt.setMaterial(j,Zt);let kt=st.index,ne=1;if(j.wireframe===!0){if(kt=Z.getWireframeAttribute(st),kt===void 0)return;ne=2}let we=st.drawRange,Se=st.attributes.position,Qt=we.start*ne,ze=(we.start+we.count)*ne;Ft!==null&&(Qt=Math.max(Qt,Ft.start*ne),ze=Math.min(ze,(Ft.start+Ft.count)*ne)),kt!==null?(Qt=Math.max(Qt,0),ze=Math.min(ze,kt.count)):Se!=null&&(Qt=Math.max(Qt,0),ze=Math.min(ze,Se.count));let gn=ze-Qt;if(gn<0||gn===1/0)return;At.setup(it,j,Nt,st,kt);let je,$e=Q;if(kt!==null&&(je=w.get(kt),$e=xt,$e.setIndex(je)),it.isMesh)j.wireframe===!0?(gt.setLineWidth(j.wireframeLinewidth*be()),$e.setMode(U.LINES)):$e.setMode(U.TRIANGLES);else if(it.isLine){let Dn=j.linewidth;Dn===void 0&&(Dn=1),gt.setLineWidth(Dn*be()),it.isLineSegments?$e.setMode(U.LINES):it.isLineLoop?$e.setMode(U.LINE_LOOP):$e.setMode(U.LINE_STRIP)}else it.isPoints?$e.setMode(U.POINTS):it.isSprite&&$e.setMode(U.TRIANGLES);if(it.isBatchedMesh)if(Mt.get("WEBGL_multi_draw"))$e.renderMultiDraw(it._multiDrawStarts,it._multiDrawCounts,it._multiDrawCount);else{let Dn=it._multiDrawStarts,$t=it._multiDrawCounts,xn=it._multiDrawCount,Fe=kt?w.get(kt).bytesPerElement:1,bs=zt.get(j).currentProgram.getUniforms();for(let Xn=0;Xn<xn;Xn++)bs.setValue(U,"_gl_DrawID",Xn),$e.render(Dn[Xn]/Fe,$t[Xn])}else if(it.isInstancedMesh)$e.renderInstances(Qt,gn,it.count);else if(st.isInstancedBufferGeometry){let Dn=st._maxInstanceCount!==void 0?st._maxInstanceCount:1/0,$t=Math.min(st.instanceCount,Dn);$e.renderInstances(Qt,gn,$t)}else $e.render(Qt,gn)};function Fn(A,G,st,j){D!==null&&A.isNodeMaterial&&D.setObject(j,A),wt===!0&&q.setState(A,st,!1),A.transparent===!0&&A.side===an&&A.forceSinglePass===!1?(A.side=$n,A.needsUpdate=!0,ei(A,G,j),A.side=ts,A.needsUpdate=!0,ei(A,G,j),A.side=an):ei(A,G,j)}this.compile=function(A,G,st=null){st===null&&(st=A),D!==null&&D.renderStart(A,G,st),v=H.get(st),v.init(G),E.push(v),st.traverseVisible(function(it){it.isLight&&it.layers.test(G.layers)&&(v.pushLight(it),it.castShadow&&v.pushShadow(it))}),A!==st&&A.traverseVisible(function(it){it.isLight&&it.layers.test(G.layers)&&(v.pushLight(it),it.castShadow&&v.pushShadow(it))}),v.setupLights(),D!==null&&D.updateLights(v.state.lightsArray),Lt=this.localClippingEnabled,wt=q.init(this.clippingPlanes,Lt),wt===!0&&q.setGlobalState(this.clippingPlanes,G),D!==null&&mt.render(v.state.shadowsArray,st,G);let j=new Set;return A.traverse(function(it){if(!(it.isMesh||it.isPoints||it.isLine||it.isSprite))return;let Ft=it.material;if(Ft)if(Array.isArray(Ft))for(let Zt=0;Zt<Ft.length;Zt++){let Nt=Ft[Zt];Fn(Nt,st,G,it),j.add(Nt)}else Fn(Ft,st,G,it),j.add(Ft)}),v=E.pop(),D!==null&&D.renderEnd(),j},this.compileAsync=function(A,G,st=null){let j=this.compile(A,G,st);return new Promise(it=>{function Ft(){if(j.forEach(function(Zt){let kt=zt.get(Zt).currentProgram;(kt===void 0||kt.isReady())&&j.delete(Zt)}),j.size===0){it(A);return}setTimeout(Ft,10)}Mt.get("KHR_parallel_shader_compile")!==null?Ft():setTimeout(Ft,10)})};let ui=null;function Ss(A){ui&&ui(A)}function qi(){An.stop()}function di(){An.start()}let An=new i0;An.setAnimationLoop(Ss),typeof self<"u"&&An.setContext(self),this.setAnimationLoop=function(A){ui=A,Et.setAnimationLoop(A),A===null?An.stop():An.start()},Et.addEventListener("sessionstart",qi),Et.addEventListener("sessionend",di),this.render=function(A,G){/*__cantus3d__*/if(typeof window!=="undefined"&&window.__cantus3dMount)window.__cantus3dMount(A,G,this);if(G!==void 0&&G.isCamera!==!0){ve("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;D!==null&&D.renderStart(A,G);let st=Et.enabled===!0&&Et.isPresenting===!0,j=P!==null&&(K===null||st)&&P.begin(R,K);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),Et.enabled===!0&&Et.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(Et.cameraAutoUpdate===!0&&Et.updateCamera(G),G=Et.getCamera()),A.isScene===!0&&A.onBeforeRender(R,A,G,K),v=H.get(A,E.length),v.init(G),v.state.textureUnits=ie.getTextureUnits(),E.push(v),Pt.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?St.setFromArrayCamera(G):at.setFromProjectionMatrix(Pt,zi,G.reversedDepth),Lt=this.localClippingEnabled,wt=q.init(this.clippingPlanes,Lt),T=ht.get(A,_.length),T.init(),_.push(T),this.info.render.frame++,Et.enabled===!0&&Et.isPresenting===!0){let Zt=R.xr.getDepthSensingMesh();Zt!==null&&na(Zt,G,-1/0,R.sortObjects)}na(A,G,0,R.sortObjects),T.finish(),D!==null&&D.updateLights(v.state.lightsArray),R.sortObjects===!0&&T.sort(Bt,Jt),xe=Et.enabled===!1||Et.isPresenting===!1||Et.hasDepthSensing()===!1,xe&&F.addToRenderList(T,A),this.info.autoReset===!0&&this.info.reset(),wt===!0&&q.beginShadows();let it=v.state.shadowsArray;if(mt.render(it,A,G),wt===!0&&q.endShadows(),(j&&P.hasRenderPass())===!1){let Zt=T.opaque,Nt=T.transmissive;if(v.setupLights(),G.isArrayCamera){let kt=G.cameras;if(Nt.length>0)for(let ne=0,we=kt.length;ne<we;ne++){let Se=kt[ne];kl(Zt,Nt,A,Se)}xe&&F.render(A);for(let ne=0,we=kt.length;ne<we;ne++){let Se=kt[ne];zl(T,A,Se,Se.viewport)}}else Nt.length>0&&kl(Zt,Nt,A,G),xe&&F.render(A),zl(T,A,G)}K!==null&&O===0&&(ie.updateMultisampleRenderTarget(K),ie.updateRenderTargetMipmap(K)),j&&P.end(R),A.isScene===!0&&A.onAfterRender(R,A,G),At.resetDefaultState(),W=-1,$=null,E.pop(),E.length>0?(v=E[E.length-1],ie.setTextureUnits(v.state.textureUnits),wt===!0&&q.setGlobalState(R.clippingPlanes,v.state.camera)):v=null,_.pop(),_.length>0?T=_[_.length-1]:T=null,D!==null&&D.renderEnd()};function na(A,G,st,j){if(A.visible===!1)return;if(A.layers.test(G.layers)){if(A.isGroup)st=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(G);else if(A.isLight)v.pushLight(A),A.castShadow&&v.pushShadow(A);else if(A.isSprite){let Zt=G.isArrayCamera?St:at;if(!A.frustumCulled||A.intersectsFrustum(Zt)){j&&Kt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Pt);let Nt=tt.update(A),kt=A.material;kt.visible&&T.push(A,Nt,kt,st,Kt.z,null,G)}}else if(A.isMesh||A.isLine||A.isPoints){let Zt=G.isArrayCamera?St:at;if(!A.frustumCulled||A.intersectsFrustum(Zt)){let Nt=tt.update(A),kt=A.material;if(j&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Kt.copy(A.boundingSphere.center)):(Nt.boundingSphere===null&&Nt.computeBoundingSphere(),Kt.copy(Nt.boundingSphere.center)),Kt.applyMatrix4(A.matrixWorld).applyMatrix4(Pt)),Array.isArray(kt)){let ne=Nt.groups;for(let we=0,Se=ne.length;we<Se;we++){let Qt=ne[we],ze=kt[Qt.materialIndex];ze&&ze.visible&&T.push(A,Nt,ze,st,Kt.z,Qt,G)}}else kt.visible&&T.push(A,Nt,kt,st,Kt.z,null,G)}}}let Ft=A.children;for(let Zt=0,Nt=Ft.length;Zt<Nt;Zt++)na(Ft[Zt],G,st,j)}function zl(A,G,st,j){let{opaque:it,transmissive:Ft,transparent:Zt}=A;v.setupLightsView(st),wt===!0&&q.setGlobalState(R.clippingPlanes,st),j&&gt.viewport(J.copy(j)),it.length>0&&yi(it,G,st),Ft.length>0&&yi(Ft,G,st),Zt.length>0&&yi(Zt,G,st),gt.buffers.depth.setTest(!0),gt.buffers.depth.setMask(!0),gt.buffers.color.setMask(!0),gt.setPolygonOffset(!1)}function kl(A,G,st,j){if((st.isScene===!0?st.overrideMaterial:null)!==null)return;if(v.state.transmissionRenderTarget[j.id]===void 0){let Qt=Mt.has("EXT_color_buffer_half_float")||Mt.has("EXT_color_buffer_float");v.state.transmissionRenderTarget[j.id]=new mn(1,1,{generateMipmaps:!0,type:Qt?cn:vi,minFilter:Gi,samples:Math.max(4,Xt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ge.workingColorSpace})}let Ft=v.state.transmissionRenderTarget[j.id],Zt=j.viewport||J;Ft.setSize(Zt.z*R.transmissionResolutionScale,Zt.w*R.transmissionResolutionScale);let Nt=R.getRenderTarget(),kt=R.getActiveCubeFace(),ne=R.getActiveMipmapLevel();R.setRenderTarget(Ft),R.getClearColor(z),ut=R.getClearAlpha(),ut<1&&R.setClearColor(16777215,.5),R.clear(),xe&&F.render(st);let we=R.toneMapping;R.toneMapping=ms;let Se=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),v.setupLightsView(j),wt===!0&&q.setGlobalState(R.clippingPlanes,j),yi(A,st,j),ie.updateMultisampleRenderTarget(Ft),ie.updateRenderTargetMipmap(Ft),Mt.has("WEBGL_multisampled_render_to_texture")===!1){let Qt=!1;for(let ze=0,gn=G.length;ze<gn;ze++){let je=G[ze],{object:$e,geometry:Dn,material:$t,group:xn}=je;if($t.side===an&&$e.layers.test(j.layers)){let Fe=$t.side;$t.side=$n,$t.needsUpdate=!0,ia($e,st,j,Dn,$t,xn),$t.side=Fe,$t.needsUpdate=!0,Qt=!0}}Qt===!0&&(ie.updateMultisampleRenderTarget(Ft),ie.updateRenderTargetMipmap(Ft))}R.setRenderTarget(Nt,kt,ne),R.setClearColor(z,ut),Se!==void 0&&(j.viewport=Se),R.toneMapping=we}function yi(A,G,st){let j=G.isScene===!0?G.overrideMaterial:null;for(let it=0,Ft=A.length;it<Ft;it++){let Zt=A[it],{object:Nt,geometry:kt,group:ne}=Zt,we=Zt.material;we.allowOverride===!0&&j!==null&&(we=j),Nt.layers.test(st.layers)&&ia(Nt,G,st,kt,we,ne)}}function ia(A,G,st,j,it,Ft){D!==null&&it.isNodeMaterial&&D.setObject(A,it),A.onBeforeRender(R,G,st,j,it,Ft),A.modelViewMatrix.multiplyMatrices(st.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),it.onBeforeRender(R,G,st,j,A,Ft),it.transparent===!0&&it.side===an&&it.forceSinglePass===!1?(it.side=$n,it.needsUpdate=!0,R.renderBufferDirect(st,G,j,it,A,Ft),it.side=ts,it.needsUpdate=!0,R.renderBufferDirect(st,G,j,it,A,Ft),it.side=an):R.renderBufferDirect(st,G,j,it,A,Ft),A.onAfterRender(R,G,st,j,it,Ft)}function sa(A){let G=0;for(let st of A)st.texture!==null&&G++;return G}function ei(A,G,st){G.isScene!==!0&&(G=jt);let j=zt.get(A),it=v.state.lights,Ft=v.state.shadowsArray,Zt=it.state.version,Nt=N.getParameters(A,it.state,Ft,G,st,v.state.lightProbeGridArray),kt=N.getProgramCacheKey(Nt),ne=j.programs;j.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?G.environment:null,j.fog=G.fog;let we=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;j.envMap=I.get(A.envMap||j.environment,we),j.envMapRotation=j.environment!==null&&A.envMap===null?G.environmentRotation:A.envMapRotation,ne===void 0&&(A.addEventListener("dispose",qe),ne=new Map,j.programs=ne,j.programVariants=new Map);let Se=ne.get(kt);if(Se!==void 0){if(j.currentProgram===Se&&j.lightsStateVersion===Zt)return oa(A,Nt),Se}else Nt.uniforms=N.getUniforms(A),D!==null&&A.isNodeMaterial&&D.build(A,st,Nt),A.onBeforeCompile(Nt,R),Se=N.acquireProgram(Nt,kt),ne.set(kt,Se),j.uniforms=Nt.uniforms;let Qt=j.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Qt.clippingPlanes=q.uniform),oa(A,Nt),j.needsLights=Wl(A),j.lightsStateVersion=Zt,j.needsLights&&(Qt.ambientLightColor.value=it.state.ambient,Qt.lightProbe.value=it.state.probe,Qt.sunLights.value=it.state.sun,Qt.sunLightShadows.value=it.state.sunShadow,Qt.directionalLights.value=it.state.directional,Qt.directionalLightShadows.value=it.state.directionalShadow,Qt.spotLights.value=it.state.spot,Qt.spotLightShadows.value=it.state.spotShadow,Qt.rectAreaLights.value=it.state.rectArea,Qt.ltc_1.value=it.state.rectAreaLTC1,Qt.ltc_2.value=it.state.rectAreaLTC2,Qt.pointLights.value=it.state.point,Qt.pointLightShadows.value=it.state.pointShadow,Qt.hemisphereLights.value=it.state.hemi,Qt.sunShadowMatrix.value=it.state.sunShadowMatrix,Qt.sunShadowCascade.value=it.state.sunShadowCascade,Qt.directionalShadowMatrix.value=it.state.directionalShadowMatrix,Qt.spotLightMatrix.value=it.state.spotLightMatrix,Qt.spotLightMap.value=it.state.spotLightMap,Qt.pointShadowMatrix.value=it.state.pointShadowMatrix),j.numLightProbeGrids=sa(v.state.lightProbeGridArray),j.currentProgram=Se,j.uniformsList=null,Se}function Hl(A,G,st,j,it){let Ft=zt.get(A),Zt=Ft.currentProgram.id+","+j+","+it,Nt=Ft.programVariants.get(Zt);return Nt===void 0?(Nt=ei(A,G,st),Ft.programVariants.set(Zt,Nt)):(Ft.currentProgram=Nt,Ft.uniformsList=null,Ft.outputColorSpace=j,Ft.toneMapping=it),Nt}function ra(A){if(A.uniformsList===null){let G=A.currentProgram.getUniforms();A.uniformsList=qo.seqWithValue(G.seq,A.uniforms)}return A.uniformsList}function oa(A,G){let st=zt.get(A);st.outputColorSpace=G.outputColorSpace,st.batching=G.batching,st.batchingColor=G.batchingColor,st.instancing=G.instancing,st.instancingColor=G.instancingColor,st.instancingMorph=G.instancingMorph,st.skinning=G.skinning,st.morphTargets=G.morphTargets,st.morphNormals=G.morphNormals,st.morphColors=G.morphColors,st.morphTargetsCount=G.morphTargetsCount,st.numClippingPlanes=G.numClippingPlanes,st.numIntersection=G.numClipIntersection,st.vertexAlphas=G.vertexAlphas,st.vertexTangents=G.vertexTangents,st.toneMapping=G.toneMapping}function Gl(A,G,st,j,it){G.isScene!==!0&&(G=jt),ie.resetTextureUnits();let Ft=G.fog,Zt=j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial?G.environment:null,Nt=K===null?R.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:Ge.workingColorSpace,kt=j.isMeshStandardMaterial||j.isMeshLambertMaterial&&!j.envMap||j.isMeshPhongMaterial&&!j.envMap,ne=I.get(j.envMap||Zt,kt),we=j.vertexColors===!0&&!!st.attributes.color&&st.attributes.color.itemSize===4,Se=!!st.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Qt=!!st.morphAttributes.position,ze=!!st.morphAttributes.normal,gn=!!st.morphAttributes.color,je=ms;j.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(je=R.toneMapping);let $e=st.morphAttributes.position||st.morphAttributes.normal||st.morphAttributes.color,Dn=$e!==void 0?$e.length:0,$t=zt.get(j),xn=v.state.lights;if(wt===!0&&(Lt===!0||A!==$)){let fn=A===$&&j.id===W;q.setState(j,A,fn)}let Fe=!1,bs=!1;j.version===$t.__version?$t.needsLights&&$t.lightsStateVersion!==xn.state.version||it.isBatchedMesh&&$t.batching===!1||!it.isBatchedMesh&&$t.batching===!0||it.isBatchedMesh&&$t.batchingColor===!0&&it._colorsTexture===null||it.isBatchedMesh&&$t.batchingColor===!1&&it._colorsTexture!==null||it.isInstancedMesh&&$t.instancing===!1||!it.isInstancedMesh&&$t.instancing===!0||it.isSkinnedMesh&&$t.skinning===!1||!it.isSkinnedMesh&&$t.skinning===!0||it.isInstancedMesh&&$t.instancingColor===!0&&it.instanceColor===null||it.isInstancedMesh&&$t.instancingColor===!1&&it.instanceColor!==null||it.isInstancedMesh&&$t.instancingMorph===!0&&it.morphTexture===null||it.isInstancedMesh&&$t.instancingMorph===!1&&it.morphTexture!==null||$t.envMap!==ne||j.fog===!0&&$t.fog!==Ft||$t.numClippingPlanes!==void 0&&($t.numClippingPlanes!==q.numPlanes||$t.numIntersection!==q.numIntersection)||$t.vertexAlphas!==we||$t.vertexTangents!==Se||$t.morphTargets!==Qt||$t.morphNormals!==ze||$t.morphColors!==gn||$t.morphTargetsCount!==Dn||$t.numLightProbeGrids!==sa(v.state.lightProbeGridArray)?Fe=!0:($t.outputColorSpace!==Nt||$t.toneMapping!==je)&&(bs=!0):(Fe=!0,$t.__version=j.version);let Xn=$t.currentProgram;(Fe===!0||bs===!0)&&(Xn=bs===!0?Hl(j,G,it,Nt,je):ei(j,G,it),D&&j.isNodeMaterial&&D.onUpdateProgram(j,Xn,$t));let Pr=!1,Ei=!1,Es=!1,Xe=Xn.getUniforms(),dn=$t.uniforms;if(gt.useProgram(Xn.program)&&(Pr=!0,Ei=!0,Es=!0),j.id!==W&&(W=j.id,Ei=!0),Pr||$!==A){gt.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Xe.setValue(U,"projectionMatrix",A.projectionMatrix),Xe.setValue(U,"viewMatrix",A.matrixWorldInverse);let Nn=Xe.map.cameraPosition;Nn!==void 0&&Nn.setValue(U,ce.setFromMatrixPosition(A.matrixWorld)),Xt.logarithmicDepthBuffer&&Xe.setValue(U,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&Xe.setValue(U,"isOrthographic",A.isOrthographicCamera===!0),$!==A&&($=A,Ei=!0,Es=!0)}if($t.needsLights&&(xn.state.sunShadowMap.length>0&&Xe.setValue(U,"sunShadowMap",xn.state.sunShadowMap,ie),xn.state.directionalShadowMap.length>0&&Xe.setValue(U,"directionalShadowMap",xn.state.directionalShadowMap,ie),xn.state.spotShadowMap.length>0&&Xe.setValue(U,"spotShadowMap",xn.state.spotShadowMap,ie),xn.state.pointShadowMap.length>0&&Xe.setValue(U,"pointShadowMap",xn.state.pointShadowMap,ie)),it.isSkinnedMesh){Xe.setOptional(U,it,"bindMatrix"),Xe.setOptional(U,it,"bindMatrixInverse");let fn=it.skeleton;fn&&(fn.boneTexture===null&&fn.computeBoneTexture(),Xe.setValue(U,"boneTexture",fn.boneTexture,ie))}it.isBatchedMesh&&(Xe.setOptional(U,it,"batchingTexture"),Xe.setValue(U,"batchingTexture",it._matricesTexture,ie),Xe.setOptional(U,it,"batchingIdTexture"),Xe.setValue(U,"batchingIdTexture",it._indirectTexture,ie),Xe.setOptional(U,it,"batchingColorTexture"),it._colorsTexture!==null&&Xe.setValue(U,"batchingColorTexture",it._colorsTexture,ie));let Ti=st.morphAttributes;if((Ti.position!==void 0||Ti.normal!==void 0||Ti.color!==void 0)&&ct.update(it,st,Xn),(Ei||$t.receiveShadow!==it.receiveShadow)&&($t.receiveShadow=it.receiveShadow,Xe.setValue(U,"receiveShadow",it.receiveShadow)),(j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial)&&j.envMap===null&&G.environment!==null&&(dn.envMapIntensity.value=G.environmentIntensity),dn.dfgLUT!==void 0&&(dn.dfgLUT.value=x1()),Ei){if(Xe.setValue(U,"toneMappingExposure",R.toneMappingExposure),$t.needsLights&&Vl(dn,Es),Ft&&j.fog===!0&&X.refreshFogUniforms(dn,Ft),X.refreshMaterialUniforms(dn,j,vt,It,v.state.transmissionRenderTarget[A.id]),$t.needsLights&&$t.numLightProbeGrids>0){let fn=M,Nn=0;for(let Yi of v.state.lightProbeGridArray)Yi.texture!==null&&(fn.textures[Nn]=Yi.texture,fn.min[Nn]=Yi.boundingBox.min,fn.max[Nn]=Yi.boundingBox.max,fn.resolution[Nn]=Yi.resolution,Nn++);for(let Yi in fn)fn[Yi].length=Nn;dn.probesSH.value=fn.textures,dn.probesMin.value=fn.min,dn.probesMax.value=fn.max,dn.probesResolution.value=fn.resolution}qo.upload(U,ra($t),dn,ie)}if(j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(qo.upload(U,ra($t),dn,ie),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&Xe.setValue(U,"center",it.center),Xe.setValue(U,"modelViewMatrix",it.modelViewMatrix),Xe.setValue(U,"normalMatrix",it.normalMatrix),Xe.setValue(U,"modelMatrix",it.matrixWorld),j.uniformsGroups!==void 0){let fn=j.uniformsGroups;for(let Nn=0,Yi=fn.length;Nn<Yi;Nn++){let Xl=fn[Nn];qt.update(Xl,Xn),qt.bind(Xl,Xn)}}return Xn}function Vl(A,G){A.ambientLightColor.needsUpdate=G,A.lightProbe.needsUpdate=G,A.sunLights.needsUpdate=G,A.sunLightShadows.needsUpdate=G,A.directionalLights.needsUpdate=G,A.directionalLightShadows.needsUpdate=G,A.pointLights.needsUpdate=G,A.pointLightShadows.needsUpdate=G,A.spotLights.needsUpdate=G,A.spotLightShadows.needsUpdate=G,A.rectAreaLights.needsUpdate=G,A.hemisphereLights.needsUpdate=G}function Wl(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return et},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return K},this.setRenderTargetTextures=function(A,G,st){let j=zt.get(A);j.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),zt.get(A.texture).__webglTexture=G,zt.get(A.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:st,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,G){let st=zt.get(A);st.__webglFramebuffer=G,st.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(A,G=0,st=0){K=A,et=G,O=st;let j=null,it=!1,Ft=!1;if(A){let Nt=zt.get(A);if(Nt.__useDefaultFramebuffer!==void 0){gt.bindFramebuffer(U.FRAMEBUFFER,Nt.__webglFramebuffer),J.copy(A.viewport),dt.copy(A.scissor),nt=A.scissorTest,gt.viewport(J),gt.scissor(dt),gt.setScissorTest(nt),W=-1;return}else if(Nt.__webglFramebuffer===void 0)ie.setupRenderTarget(A);else if(Nt.__hasExternalTextures)ie.rebindTextures(A,zt.get(A.texture).__webglTexture,zt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let we=A.depthTexture;if(Nt.__boundDepthTexture!==we){if(we!==null&&zt.has(we)&&(A.width!==we.image.width||A.height!==we.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ie.setupDepthRenderbuffer(A)}}let kt=A.texture;(kt.isData3DTexture||kt.isDataArrayTexture||kt.isCompressedArrayTexture)&&(Ft=!0);let ne=zt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(ne[G])?j=ne[G][st]:j=ne[G],it=!0):A.samples>0&&ie.useMultisampledRTT(A)===!1?j=zt.get(A).__webglMultisampledFramebuffer:Array.isArray(ne)?j=ne[st]:j=ne,J.copy(A.viewport),dt.copy(A.scissor),nt=A.scissorTest}else J.copy(Tt).multiplyScalar(vt).floor(),dt.copy(ee).multiplyScalar(vt).floor(),nt=pe;if(st!==0&&(j=B),gt.bindFramebuffer(U.FRAMEBUFFER,j)&&gt.drawBuffers(A,j),gt.viewport(J),gt.scissor(dt),gt.setScissorTest(nt),it){let Nt=zt.get(A.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+G,Nt.__webglTexture,st)}else if(Ft){let Nt=G;for(let kt=0;kt<A.textures.length;kt++){let ne=zt.get(A.textures[kt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+kt,ne.__webglTexture,st,Nt)}}else if(A!==null&&st!==0){let Nt=zt.get(A.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Nt.__webglTexture,st)}W=-1};function Ir(A){let G=zt.get(A);return(G.__readFormat!==A.format||G.__readType!==A.type)&&(G.__readFormat=A.format,G.__readType=A.type,G.__formatReadable=Xt.textureFormatReadable(A.format),G.__typeReadable=Xt.textureTypeReadable(A.type)),G}this.readRenderTargetPixels=function(A,G,st,j,it,Ft,Zt,Nt=0){if(!(A&&A.isWebGLRenderTarget)){ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let kt=zt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Zt!==void 0&&(kt=kt[Zt],Array.isArray(kt)&&(kt=kt[0])),kt){gt.bindFramebuffer(U.FRAMEBUFFER,kt);try{let ne=A.textures[Nt],we=ne.format,Se=ne.type;A.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Nt);let Qt=Ir(ne);if(Qt.__formatReadable===!1){ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Qt.__typeReadable===!1){ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=A.width-j&&st>=0&&st<=A.height-it&&U.readPixels(G,st,j,it,Rt.convert(we),Rt.convert(Se),Ft)}finally{let ne=K!==null?zt.get(K).__webglFramebuffer:null;gt.bindFramebuffer(U.FRAMEBUFFER,ne)}}},this.readRenderTargetPixelsAsync=async function(A,G,st,j,it,Ft,Zt,Nt=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let kt=zt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Zt!==void 0&&(kt=kt[Zt],Array.isArray(kt)&&(kt=kt[0])),kt)if(G>=0&&G<=A.width-j&&st>=0&&st<=A.height-it){gt.bindFramebuffer(U.FRAMEBUFFER,kt);let ne=A.textures[Nt],we=ne.format,Se=ne.type;A.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Nt);let Qt=Ir(ne);if(Qt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Qt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ze=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,ze),U.bufferData(U.PIXEL_PACK_BUFFER,Ft.byteLength,U.STREAM_READ),U.readPixels(G,st,j,it,Rt.convert(we),Rt.convert(Se),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null);let gn=K!==null?zt.get(K).__webglFramebuffer:null;gt.bindFramebuffer(U.FRAMEBUFFER,gn);let je=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await wm(U,je,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,ze),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,Ft),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(ze),U.deleteSync(je),Ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,G=null,st=0){let j=Math.pow(2,-st),it=Math.floor(A.image.width*j),Ft=Math.floor(A.image.height*j),Zt=G!==null?G.x:0,Nt=G!==null?G.y:0;ie.setTexture2D(A,0),U.copyTexSubImage2D(U.TEXTURE_2D,st,0,0,Zt,Nt,it,Ft),gt.unbindTexture()},this.copyTextureToTexture=function(A,G,st=null,j=null,it=0,Ft=0){let Zt,Nt,kt,ne,we,Se,Qt,ze,gn,je=A.isCompressedTexture?A.mipmaps[Ft]:A.image;if(st!==null)Zt=st.max.x-st.min.x,Nt=st.max.y-st.min.y,kt=st.isBox3?st.max.z-st.min.z:1,ne=st.min.x,we=st.min.y,Se=st.isBox3?st.min.z:0;else{let Xe=Math.pow(2,-it);Zt=Math.floor(je.width*Xe),Nt=Math.floor(je.height*Xe),A.isDataArrayTexture?kt=je.depth:A.isData3DTexture?kt=Math.floor(je.depth*Xe):kt=1,ne=0,we=0,Se=0}j!==null?(Qt=j.x,ze=j.y,gn=j.z):(Qt=0,ze=0,gn=0);let $e=Rt.convert(G.format),Dn=Rt.convert(G.type),$t;G.isData3DTexture?(ie.setTexture3D(G,0),$t=U.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(ie.setTexture2DArray(G,0),$t=U.TEXTURE_2D_ARRAY):(ie.setTexture2D(G,0),$t=U.TEXTURE_2D),gt.activeTexture(U.TEXTURE0),gt.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,G.flipY),gt.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),gt.pixelStorei(U.UNPACK_ALIGNMENT,G.unpackAlignment);let xn=gt.getParameter(U.UNPACK_ROW_LENGTH),Fe=gt.getParameter(U.UNPACK_IMAGE_HEIGHT),bs=gt.getParameter(U.UNPACK_SKIP_PIXELS),Xn=gt.getParameter(U.UNPACK_SKIP_ROWS),Pr=gt.getParameter(U.UNPACK_SKIP_IMAGES);gt.pixelStorei(U.UNPACK_ROW_LENGTH,je.width),gt.pixelStorei(U.UNPACK_IMAGE_HEIGHT,je.height),gt.pixelStorei(U.UNPACK_SKIP_PIXELS,ne),gt.pixelStorei(U.UNPACK_SKIP_ROWS,we),gt.pixelStorei(U.UNPACK_SKIP_IMAGES,Se);let Ei=A.isDataArrayTexture||A.isData3DTexture,Es=G.isDataArrayTexture||G.isData3DTexture;if(A.isDepthTexture){let Xe=zt.get(A),dn=zt.get(G),Ti=zt.get(Xe.__renderTarget),fn=zt.get(dn.__renderTarget);gt.bindFramebuffer(U.READ_FRAMEBUFFER,Ti.__webglFramebuffer),gt.bindFramebuffer(U.DRAW_FRAMEBUFFER,fn.__webglFramebuffer);for(let Nn=0;Nn<kt;Nn++)Ei&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,zt.get(A).__webglTexture,it,Se+Nn),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,zt.get(G).__webglTexture,Ft,gn+Nn)),U.blitFramebuffer(ne,we,ne+Zt,we+Nt,Qt,ze,Qt+Zt,ze+Nt,U.DEPTH_BUFFER_BIT,U.NEAREST);gt.bindFramebuffer(U.READ_FRAMEBUFFER,null),gt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(it!==0||A.isRenderTargetTexture||zt.has(A)){let Xe=zt.get(A),dn=zt.get(G);gt.bindFramebuffer(U.READ_FRAMEBUFFER,L),gt.bindFramebuffer(U.DRAW_FRAMEBUFFER,V);for(let Ti=0;Ti<kt;Ti++)Ei?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Xe.__webglTexture,it,Se+Ti):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Xe.__webglTexture,it),Es?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,dn.__webglTexture,Ft,gn+Ti):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,dn.__webglTexture,Ft),it!==0?U.blitFramebuffer(ne,we,ne+Zt,we+Nt,Qt,ze,Qt+Zt,ze+Nt,U.COLOR_BUFFER_BIT,U.NEAREST):Es?U.copyTexSubImage3D($t,Ft,Qt,ze,gn+Ti,ne,we,Zt,Nt):U.copyTexSubImage2D($t,Ft,Qt,ze,ne,we,Zt,Nt);gt.bindFramebuffer(U.READ_FRAMEBUFFER,null),gt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Es?A.isDataTexture||A.isData3DTexture?U.texSubImage3D($t,Ft,Qt,ze,gn,Zt,Nt,kt,$e,Dn,je.data):G.isCompressedArrayTexture?U.compressedTexSubImage3D($t,Ft,Qt,ze,gn,Zt,Nt,kt,$e,je.data):U.texSubImage3D($t,Ft,Qt,ze,gn,Zt,Nt,kt,$e,Dn,je):A.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,Ft,Qt,ze,Zt,Nt,$e,Dn,je.data):A.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,Ft,Qt,ze,je.width,je.height,$e,je.data):U.texSubImage2D(U.TEXTURE_2D,Ft,Qt,ze,Zt,Nt,$e,Dn,je);gt.pixelStorei(U.UNPACK_ROW_LENGTH,xn),gt.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Fe),gt.pixelStorei(U.UNPACK_SKIP_PIXELS,bs),gt.pixelStorei(U.UNPACK_SKIP_ROWS,Xn),gt.pixelStorei(U.UNPACK_SKIP_IMAGES,Pr),Ft===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&U.generateMipmap($t),gt.unbindTexture()},this.initRenderTarget=function(A){zt.get(A).__webglFramebuffer===void 0&&ie.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?ie.setTextureCube(A,0):A.isData3DTexture?ie.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?ie.setTexture2DArray(A,0):ie.setTexture2D(A,0),gt.unbindTexture()},this.resetState=function(){et=0,O=0,K=null,gt.reset(),At.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ge._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ge._getUnpackColorSpace()}};var fe=Math.PI*2,Ut=Math.PI/180,Vi=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),ue=(i,t,e)=>i+(t-i)*e,vr=i=>(i=Vi(i),i*i*i*(i*(i*6-15)+10));var p0=i=>1-Math.pow(1-Vi(i),3);var Tf=i=>(i=Vi(i),i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2);function Si(i=1){let t=i>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}var Oe=(i,t,e)=>vr((i-t)/(e-t)),wf=new Ke,iu=class{constructor({reach:t=.62,seed:e=9}={}){this.reach=t,this.parts=[],this.debris=[],this.rand=Si(e)}add(t,{dir:e=[0,1,0],dist:n=.5,s=0,f:r=1,spin:o=null,rate:a=0,raxis:l=[0,1,0],layer:c="body",name:h="",count:u=1}={}){return this.parts.push({obj:t,layer:c,name:h||t.name||c,count:u,dir:new C(...e).normalize(),dist:n,s,f:r,rate:a,raxis:new C(...l).normalize(),spin:o?{axis:new C(...o.axis).normalize(),ang:o.ang}:null,home:t.position.clone(),q0:t.quaternion.clone()}),t}addDebris(t,e,n){let s=this.rand;return t.rotation.set(s()*6.28,s()*6.28,s()*6.28),this.debris.push({obj:t,home:t.position.clone(),q0:t.quaternion.clone(),dir:new C(s()*2-1,s()*1.6-.5,s()*2-1).normalize(),dist:e+(n-e)*s(),spin:new C(s()-.5,s()-.5,s()-.5).normalize(),ang:1+s()*2.5,s:s()*.15}),t}freeze(){for(let t of this.parts)t.home.copy(t.obj.position),t.q0.copy(t.obj.quaternion);for(let t of this.debris)t.home.copy(t.obj.position),t.q0.copy(t.obj.quaternion);return this.total=this.parts.reduce((t,e)=>t+e.count,0),this}pose(t,e=0){t=Vi(t);let n=this.reach,s=0,r={};for(let o of this.parts){let a=Oe(t,o.s,o.f);o.obj.position.copy(o.home).addScaledVector(o.dir,o.dist*a*n),(o.spin||o.rate)&&(o.obj.quaternion.copy(o.q0),o.spin&&o.obj.quaternion.multiply(wf.setFromAxisAngle(o.spin.axis,o.spin.ang*a)),o.rate&&o.obj.quaternion.multiply(wf.setFromAxisAngle(o.raxis,o.rate*e))),r[o.layer]??={placed:0,total:0},r[o.layer].total+=o.count,a<.02&&(s+=o.count,r[o.layer].placed+=o.count)}for(let o of this.debris){let a=Math.pow(Oe(t,o.s,.95),.75);o.obj.position.copy(o.home).addScaledVector(o.dir,o.dist*a*n),o.obj.quaternion.copy(o.q0).multiply(wf.setFromAxisAngle(o.spin,o.ang*a+.9*e*a));let l=Oe(t,o.s*.5,o.s*.5+.1);o.obj.scale.setScalar(Math.max(1e-4,l)),o.obj.visible=l>.001}return{placed:s,total:this.total,perLayer:r}}};function m0(i,t,e=330){let n=i+.2,s=t+1.5;return r=>{if(r<=n)return 0;let o=.6,a=s-n,l=e/(a-o),c=Math.min(r,s)-n;if(c<o)return l*c*c/(2*o);if(c<a-o)return l*(c-o/2);let h=c-(a-o);return l*(a-1.5*o)+l*h-l*h*h/(2*o)}}function g0(i,t){let e=.004166666666666667,n=[0];for(let s=1;s*e<=t+1;s++)n.push(n[s-1]+(1+5*i((s-.5)*e))*e);return s=>{if(s<0)return s;let r=Math.max(0,Math.min(n.length-2,s/e)),o=Math.floor(r);return n[o]+(n[o+1]-n[o])*(r-o)}}var M0=0,S0=24.5,Qs=S0/12,Af=Qs/4,_1=[{t:Qs,act:"drop"},{t:2*Qs,act:"build"},{t:5*Qs,act:"power"},{t:5*Qs+3*Af,act:"eye"},{t:7*Qs,act:"shell"},{t:8*Qs+Af,act:"exploded"},{t:9*Qs+2*Af,act:"assemble"},{t:10*Qs,act:"hero"}];var y1=1;var ns={windows:{core:[0,1],frame:[.95,1.35],shell:[1.3,2.1],eyes:[2.05,2.6],palps:[2.55,2.9],legs:[2.85,4.25],claws:[4.15,4.55],fan:[4.45,5.75]},durs:{core:.55,frame:.45,shell:.5,eyes:.45,palps:.42,legs:.5,claws:.4,fan:.5},end:5.9,fall:.3,collapse:1.4,hold:.6,lead:.1},v1=ns.fall+ns.collapse+ns.hold,x0={eye:{open:[.35,1.5],close:[2.2,2.6]},shell:{open:[.3,1.45],close:[2.15,2.6]},leg:{open:[.3,1.7],close:[2.25,2.7]}},M1=2.75,Xr=1e6,su=i=>[12+5*i,24,ue(37.5,38.5,Math.min(1,i/4)),0,.2,.4,0,12],_0=i=>i&&i.flat?[4,86,i.flat.dist,i.flat.x,i.flat.y-M0,i.flat.z,50,-21]:su(0),y0=i=>{let t=Oe(i,3.6,6);return[30+4*i,ue(38,26,t),ue(23,37.5,t),0,ue(.5,.2,t),ue(-.3,.4,t),0,ue(8,12,t)]},Rf=(i,t,e)=>i.map((n,s)=>typeof n=="number"?ue(n,t[s],e):n),v0={idle:i=>{let t=Oe(i,0,2.2);return[ue(32.4,14,t),24,ue(38.5,37.5,t),0,.2,.4,0,12]},drop:(i,t)=>Rf(su(i),_0(t),Oe(i,.45,1.75)),build:(i,t)=>Rf(_0(t),y0(i),Oe(i,.2,1.9)),power:i=>Rf(y0(ns.end+i),su(i),Oe(i,0,1.2)),eye:i=>[-6+5*i,16,ue(10.2,9.2,Oe(i,0,1.6)),0,0,0,0,0,"eye"],shell:i=>[62+8*i,46,ue(17,15.5,Oe(i,0,1.6)),.35,.35,-1.3,0,18],leg:i=>[70-6*i,16,ue(14,13,Oe(i,0,1.6)),2.4,0,2.6,0,0,"knee"],exploded:i=>[30+6*i,28,ue(34,39,Oe(i,0,2)),0,.6,0,0,0],hero:su,hold:i=>[14+5*i,24,37.5,0,.2,.4,0,12]};function S1(i,t){let e=.008333333333333333,n=[0];for(let s=1;s*e<=t+1;s++)n.push(n[s-1]+i((s-.5)*e)*e);return s=>{let r=Math.max(0,Math.min(n.length-2,s/e)),o=Math.floor(r);return n[o]+(n[o+1]-n[o])*(r-o)}}function b1({script:i=_1,duration:t=S0,manual:e=!1}={}){let n=[...i].sort((b,D)=>b.t-D.t),s=b=>n.filter(D=>D.act===b).map(D=>D.t),r=s("build").pop(),o=null;if(r!==void 0){let b=s("drop").filter(V=>V<=r).pop(),D=b??r,B=[D+ns.fall,D+ns.fall+ns.collapse],L=b!==void 0?Math.max(r+ns.lead,B[1]):r+v1;o={t:D,press:r,a0:L,collapse:B,windows:Object.fromEntries(Object.entries(ns.windows).map(([V,[et,O]])=>[V,[L+et,L+O]])),durs:ns.durs,end:L+ns.end}}let a=o?s("power").find(b=>b>=o.end)??o.end+.25:-Xr,l=b=>!o||b<o.t?1:Math.max(1-Oe(b,o.t,o.t+.5),Oe(b,a,a+.7)),c=b=>!o||b<o.t?1:Math.max(1-Oe(b,o.t,o.t+.35),Oe(b,a+.3,a+1.4)),h=b=>!o||b<o.t?0:Math.min(Oe(b,o.t,o.t+.45),1-Oe(b,a+.1,a+.9)),u=b=>!o||b<o.t?1:Math.max(1-Oe(b,o.t,o.t+.6),Oe(b,a+.15,a+1.1)),d=b=>u(b)*(1-.8*f("shell",b)),f=(b,D)=>{let B=x0[b],L=0;for(let V of s(b))L=Math.max(L,Oe(D,V+B.open[0],V+B.open[1])*(1-Oe(D,V+B.close[0],V+B.close[1])));return L},m=b=>{let D=0;for(let B of s("hero")){let L=e?B+3.2:t-.15;D=Math.max(D,Oe(b,B+.15,B+.75)*(1-Oe(b,L-.7,L)))}return D},x=[];for(let b of n){let D=x[x.length-1];b.act==="exploded"&&!(D&&D.A===Xr)&&x.push({T:b.t,A:Xr}),b.act==="assemble"&&D&&D.A===Xr&&(D.A=b.t)}let g=b=>{let D=0;for(let{T:B,A:L}of x)D=Math.max(D,Oe(b,B+.2,B+1.8)*(1-Oe(b,L,L+1)));return D},p=!e&&x.length===1&&x[0].A!==Xr?m0(x[0].T,x[0].A,330):S1(b=>{let D=0;for(let{T:B,A:L}of x)D=Math.max(D,Oe(b,B+.2,B+.8)*(1-Oe(b,L+.2,L+1.5)));return 70*D},t),y=b=>Math.max(f("eye",b),f("shell",b),f("leg",b),g(b),.6*m(b)),S=g0(b=>y(b)*l(b),t),M=b=>{let D=c(b),B=m(b),L=(1-Math.min(1,g(b)*2.5))*D,V=.025*Math.sin(b*2.9)*L-.3*h(b)+.06*B*Math.abs(Math.sin(Math.PI*1.4*b)),et=p(b)+5*B*Math.sin(2*Math.PI*.7*b),O=3*B*Math.sin(2*Math.PI*1.4*b);return{pos:{x:0,y:V,z:0},yaw:et,pitch:-2*h(b),roll:O,calm:L}},T=[{t:-1,key:e?"hold":"idle"}];n.forEach((b,D)=>{let B=n[D+1]?.t??Xr;if(b.act==="drop")T.push({t:b.t,key:"drop"});else if(b.act==="build")!o||b.t!==o.press?T.push({t:b.t,key:e?"hold":"hero"}):o.t<b.t?T.push({t:b.t,key:"build"}):T.push({t:b.t,key:"drop"},{t:o.a0-.1,key:"build"}),e&&o&&b.t===o.press&&a<B&&T.push({t:a,key:"power"});else{let L=b.act==="assemble"?"exploded":b.act==="hero"?e?"hold":"hero":b.act;if(T.push({t:b.t,key:L}),e){let V=x0[b.act]?b.t+M1:b.act==="assemble"?b.t+1.4:null;V!==null&&V<B&&T.push({t:V,key:"hold"})}}}),T.sort((b,D)=>b.t-D.t);let v=b=>{let D=0;for(;D<T.length-1&&T[D+1].t<=b;)D++;return D},_=(b,D,B)=>v0[b.key](D-(b.t<0?0:b.t),B),E=(b,D,B={})=>{let L=v(b),V=_(T[L],b,B);if(T[L].key==="exploded"&&L>0&&T[L-1].key==="exploded")V=_(T[L-1],b,B);else if(L>0){let W=Oe(b,T[L].t,T[L].t+.85);if(W<1){let $=_(T[L-1],b,B),J=((V[0]-$[0])%360+540)%360-180,dt=V.map((nt,z)=>typeof nt=="number"?ue($[z]??nt,nt,W):nt);dt[0]=$[0]+J*W,dt[2]+=1.2*Math.sin(Math.PI*W),V=dt}}let et=[V[3],M0+V[4]+.5*D.pos.y,V[5]],O=W=>W&&v0[W.key](0,B)[8],K=[T[L],T[L-1]].find(W=>O(W));if(K&&B[O(K)]){let W=B[O(K)],$=K===T[L]?Oe(b,T[L].t,T[L].t+.85):1-Oe(b,T[L].t,T[L].t+.85);et=et.map((J,dt)=>ue(J,W[dt],$))}return{az:V[0]*Ut,el:V[1]*Ut,dist:V[2],target:et,shift:[V[6],V[7]]}},P=b=>!o||b<o.t?null:b<o.collapse[0]?"down":b<o.collapse[1]?"drop":b<o.a0?"flat":b<o.end?"build":b<a?"check":b<a+.9?"power":null;return{duration:t,events:n,state:b=>{let D=M(b),B=g(b),L=v(b),V=x.find(({T:$,A:J})=>b>=$&&b<J+1.2),et=l(b),K=o&&(b>o.t&&b<o.t+.5||b>a&&b<a+.7)?.7+.3*Math.sin(b*60):1,W=!o||b<o.t?1:b<o.end?1-Oe(b,o.t,o.t+.3):Oe(b,a+.2,a+.5);return{t:b,body:D,apart:B,spinT:S(b),turn:(p(b)%360+360)%360,motor:(1+5*y(b))*et,life:D.calm,glow:et*K*(.75+.25*Math.sin(b*2.2)),eyes:.9*Math.min(et,W)*K,power:et,eye:f("eye",b),shell:f("shell",b),leg:f("leg",b),legIndex:y1,dance:m(b),fan:d(b),sink:h(b),view:T[L].key,torn:!!(V&&V.A===Xr),reassembling:!!(V&&b>=V.A&&B>.02),build:P(b),snap:!!(o&&b>=o.press-.02&&b<a+.9),plan:o}},camAt:E,keys:T,plan:o,tPower:a}}var ru=b1();function js(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new We;l.morphTargetsRelative=a;let c=0;for(let h=0;h<i.length;++h){let u=i[h],d=0,f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in u.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(u.attributes[m]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in u.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[m].length!==i[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;o[m]===void 0&&(o[m]=[]),o[m].push(u.morphAttributes[m]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let m;if(e)m=u.index.count;else if(u.attributes.position!==void 0)m=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,h),c+=m}}if(e){let h=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let m=0;m<f.count;++m)u.push(f.getX(m)+h);h+=i[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=b0(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let x=0;x<o[h].length;++x)f.push(o[h][x][d]);let m=b0(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}}return l}function b0(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new sn(o,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let d=0,f=h.count;d<f;d++)for(let m=0;m<e;m++){let x=h.getComponent(d,m);a.setComponent(d+u,m,x)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var ou={cyan:{accent:"#22c6e3",glow:"#4ceffe",deep:"#1999b6"},magenta:{accent:"#ff1f8e",glow:"#c040ff",deep:"#c4126a"},violet:{accent:"#7b2cff",glow:"#a46bff",deep:"#5418c9"},cobalt:{accent:"#1f4dff",glow:"#5a85ff",deep:"#1636b8"},lime:{accent:"#bff21a",glow:"#d8ff3c",deep:"#7fae00"}};function E0(i,{darkEnv:t=null}={}){let e=r=>new kn(r),n=r=>new Re(r),s={color:"#eef1f6",roughness:.42,metalness:0,transparent:!0,opacity:.55,depthWrite:!1,side:an,clearcoat:1,clearcoatRoughness:.06,iridescence:.3,iridescenceIOR:1.3};return{pal:i,shell:e({color:"#eceef1",roughness:.3,metalness:0,clearcoat:1,clearcoatRoughness:.06}),shellIn:e({color:"#dfe2e7",roughness:.55,metalness:0,clearcoat:.3,clearcoatRoughness:.3}),accent:e({color:i.accent,roughness:.26,metalness:0,clearcoat:1,clearcoatRoughness:.06}),anodized:e({color:i.accent,roughness:.3,metalness:.6,clearcoat:.6,clearcoatRoughness:.12}),glow:n({color:"#000000",emissive:i.glow,emissiveIntensity:2.2}),graphite:n({color:"#2b2f36",roughness:.38,metalness:.7}),gunmetal:n({color:"#4d545e",roughness:.28,metalness:.9}),black:e({color:"#0b0c0f",roughness:.3,metalness:.1,clearcoat:.8,clearcoatRoughness:.12,envMap:t}),steel:n({color:"#c3c9d1",roughness:.2,metalness:1}),rubber:n({color:"#17181b",roughness:.78,metalness:0}),pcb:n({color:"#121a26",roughness:.55,metalness:.15}),lens:e({color:"#020203",roughness:.04,metalness:0,clearcoat:1,clearcoatRoughness:.02,envMap:t,envMapIntensity:1.4}),glass:e({color:"#ffffff",roughness:.02,metalness:0,transmission:1,thickness:.04,ior:1.45,specularIntensity:.7,clearcoat:1,clearcoatRoughness:0,envMapIntensity:1}),frost:e(s),frostTint:e({...s,color:"#ffffff",vertexColors:!0}),jelly:e({color:i.accent,roughness:.22,metalness:0,transparent:!0,opacity:.42,depthWrite:!1,side:an,clearcoat:1,clearcoatRoughness:.08,emissive:i.accent,emissiveIntensity:.05}),jellyEdge:n({color:i.deep,emissive:i.accent,emissiveIntensity:.5,roughness:.3}),clearPlastic:e({color:"#f4fbff",roughness:.12,metalness:0,transparent:!0,opacity:.45,depthWrite:!1,side:an,clearcoat:1,clearcoatRoughness:.04}),chrome:n({color:"#e9edf2",roughness:.12,metalness:1}),deep:e({color:i.deep,roughness:.3,metalness:.4,clearcoat:.6,clearcoatRoughness:.12})}}function au(i,t=.03,{ribs:e=40,depth:n=.18,seg:s=null,radial:r=10}={}){let o=new Hi(i.map(f=>f.isVector3?f:new C(...f))),a=o.getLength(),l=s??Math.max(24,Math.round(a*e*4)),c=new Gs(o,l,t,r,!1),h=c.attributes.position,u=new C,d=new C;for(let f=0;f<=l;f++){o.getPointAt(f/l,u);let m=1+n*Math.sin(f/l*a*e*Math.PI*2);for(let x=0;x<=r;x++){let g=f*(r+1)+x;d.fromBufferAttribute(h,g).sub(u).multiplyScalar(m).add(u),h.setXYZ(g,d.x,d.y,d.z)}}return c.computeVertexNormals(),c}function lu(i,t,e,n=32,s=10){let r=new Hi(i.map(h=>h.isVector3?h:new C(...h))),o=new Gs(r,n,1,s,!1),a=o.attributes.position,l=new C,c=new C;for(let h=0;h<=n;h++){r.getPointAt(h/n,l);let u=t+(e-t)*Math.pow(h/n,.8);for(let d=0;d<=s;d++){let f=h*(s+1)+d;c.fromBufferAttribute(a,f).sub(l).multiplyScalar(u).add(l),a.setXYZ(f,c.x,c.y,c.z)}}return o.computeVertexNormals(),o}function Dt(i,t,{cast:e=!0,receive:n=!0}={}){let s=new Te(i,t);return s.castShadow=e,s.receiveShadow=n,s}var cu=i=>js(i.map(t=>t.index?t.toNonIndexed():t),!1);function Di(i,{u:t=[0,1,16],v:e=[0,1,16],thick:n=.02}={}){let[s,r,o]=t,[a,l,c]=e,h=(v,_)=>i(s+(r-s)*(v/o),a+(l-a)*(_/c)),u=Math.abs(r-s)*.001,d=Math.abs(l-a)*.001,f=(v,_,E)=>Math.max(Math.min(_,E),v),m=(v,_,E)=>Math.min(Math.max(_,E),v),x=(v,_)=>{let E=s+(r-s)*(v/o),P=a+(l-a)*(_/c),R=Math.sign(r-s)||1,b=Math.sign(l-a)||1,D=i(m(E+R*u,s,r),P).sub(i(f(E-R*u,s,r),P)).multiplyScalar(R),B=i(E,m(P+b*d,a,l)).sub(i(E,f(P-b*d,a,l))).multiplyScalar(b);return D.cross(B).normalize()},g=[],p=[],y=v=>{let _=g.length/3;for(let E=0;E<=c;E++)for(let P=0;P<=o;P++){let R=h(P,E).addScaledVector(x(P,E),v*n/2);g.push(R.x,R.y,R.z)}for(let E=0;E<c;E++)for(let P=0;P<o;P++){let R=_+E*(o+1)+P,b=R+1,D=R+(o+1),B=D+1;v>0?p.push(R,b,B,R,B,D):p.push(R,B,b,R,D,B)}};y(1),y(-1);let S=v=>{let _=g.length/3;for(let[E,P]of v){let R=h(E,P),b=x(E,P),D=R.clone().addScaledVector(b,n/2),B=R.clone().addScaledVector(b,-n/2);g.push(D.x,D.y,D.z,B.x,B.y,B.z)}for(let E=0;E<v.length-1;E++){let P=_+E*2;p.push(P,P+1,P+3,P,P+3,P+2)}},M=v=>Array.from({length:v+1},(_,E)=>E);S(M(o).map(v=>[v,0])),S(M(o).map(v=>[v,c]).reverse()),S(M(c).map(v=>[0,v]).reverse()),S(M(c).map(v=>[o,v]));let T=new We;return T.setAttribute("position",new ge(g,3)),T.setIndex(p),T.computeVertexNormals(),T}function Mr({teeth:i=24,r:t=.3,depth:e=null,thick:n=.04,hole:s=null,spokes:r=0}={}){e=e??t*.09;let o=new fr,a=i*4;for(let h=0;h<=a;h++){let u=h/a*Math.PI*2,d=h%4,f=d===1||d===2?t:t-e,m=Math.cos(u)*f,x=Math.sin(u)*f;h===0?o.moveTo(m,x):o.lineTo(m,x)}let l=s??t*.32;if(l>0){let h=new dr;h.absarc(0,0,l,0,Math.PI*2,!0),o.holes.push(h)}if(r>0){let h=t-e*2.6;for(let u=0;u<r;u++){let d=u/r*Math.PI*2+.22,f=(u+1)/r*Math.PI*2-.22,m=new dr;m.absarc(0,0,h,d,f,!1),m.absarc(0,0,l*1.6,f,d,!0),o.holes.push(m)}}let c=new Gr(o,{depth:n,bevelEnabled:!0,bevelThickness:n*.12,bevelSize:n*.1,bevelSegments:1,curveSegments:6});return c.translate(0,0,-n/2),c.rotateX(-Math.PI/2),c}function T0(i=.018,t=.012,e=.03){let n=new Qe(i,i,t,6).translate(0,t/2,0),s=new Qe(i*.55,i*.62,t*.35,16).translate(0,t+t*.17,0),r=new Qe(i*.42,i*.42,e,10).translate(0,-e/2,0);return cu([n,s,r])}function hu(i,t=.012,e=48,n=8){let s=new Hi(i.map(r=>r.isVector3?r:new C(...r)));return new Gs(s,e,t,n,!1)}var A0=new TextDecoder;function uu(i,t){let e=0,n=0,s;do s=i[t.o++],e|=(s&127)<<n,n+=7;while(s&128);return e>>>1^-(e&1)}function E1(i,t,e,n){let s=(i>127?i-256:i)/127,r=(t>127?t-256:t)/127,o=1-Math.abs(s)-Math.abs(r);if(o<0){let l=(1-Math.abs(r))*(s>=0?1:-1),c=(1-Math.abs(s))*(r>=0?1:-1);s=l,r=c}let a=Math.hypot(s,r,o)||1;e[n]=s/a,e[n+1]=r/a,e[n+2]=o/a}function Cf(i,t,e,n){let s=i[e.o++],r=s?A0.decode(i.subarray(e.o,e.o+s)):"";e.o+=s;let o=t.getFloat32(e.o,!0),a=t.getFloat32(e.o+4,!0),l=t.getFloat32(e.o+8,!0),c=t.getFloat32(e.o+12,!0),h=t.getFloat32(e.o+16,!0),u=t.getFloat32(e.o+20,!0),d=t.getUint32(e.o+24,!0),f=t.getUint32(e.o+28,!0);e.o+=32;let m=1/((1<<n)-1),x=new Float32Array(d*3),g=0,p=0,y=0;for(let _=0;_<d;_++){g+=uu(i,e),p+=uu(i,e),y+=uu(i,e);let E=_*3;x[E]=o+g*m*c,x[E+1]=a+p*m*h,x[E+2]=l+y*m*u}let S=new Float32Array(d*3);for(let _=0;_<d;_++)E1(i[e.o++],i[e.o++],S,_*3);let M=d>65535?new Uint32Array(f):new Uint16Array(f),T=0;for(let _=0;_<f;_++)T+=uu(i,e),M[_]=T;let v=new We;return v.setAttribute("position",new sn(x,3)),v.setAttribute("normal",new sn(S,3)),v.setIndex(new sn(M,1)),[r,v]}function R0(i=32,t=3){let e=Array.from({length:6},()=>[]);for(let r=0;r<t;r++){let o=i>>r,a=new Uint16Array(o*o*4);for(let l=0;l<6;l++)e[l].push({width:o,height:o,data:a})}let n=e.map(r=>({width:i,height:i,mipmaps:r})),s=new No(e[0],i,i,Jn,cn,gs);return s.image=n,s.mipmaps=e[0],s.isPMREMTexture=!0,s.colorSpace=cr,s.minFilter=Gi,s.magFilter=Zn,s.generateMipmaps=!1,s.flipY=!1,s.needsUpdate=!0,s}function w0(i,t,e,n,s){let r=Na.toHalfFloat(1),o=Array.from({length:6},()=>[]);for(let c=0;c<s;c++){let h=n>>c,u=h*h;for(let d=0;d<6;d++){let f=new Uint16Array(u*4);for(let m=0;m<u;m++){let x=m*4;f[x]=t.getUint16(e.o,!0),f[x+1]=t.getUint16(e.o+2,!0),f[x+2]=t.getUint16(e.o+4,!0),f[x+3]=r,e.o+=6}o[d].push({width:h,height:h,data:f})}}let a=o.map(c=>({width:n,height:n,mipmaps:c})),l=new No(o[0],n,n,Jn,cn,gs);return l.image=a,l.mipmaps=o[0],l.isPMREMTexture=!0,l.colorSpace=cr,l.minFilter=Gi,l.magFilter=Zn,l.generateMipmaps=!1,l.flipY=!1,l.needsUpdate=!0,l}async function If(i){if(!i.ok)throw Error("HTTP "+i.status);return new Response(i.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}function C0(i){let t=new Uint8Array(i),e=new DataView(i);if(t[0]!==77||t[1]!==82||t[2]!==56||t[3]!==70)throw Error("bad MR8F magic");let n=t[4],s=e.getUint16(5,!0),r=e.getUint16(7,!0),o=e.getUint16(9,!0),a={o:11},l=new Map;for(let T=0;T<s;T++){let[v,_]=Cf(t,e,a,n);l.set(v,_)}let c=new Array(o);for(let T=0;T<o;T++){let[,v]=Cf(t,e,a,10);c[T]=v}let h=e.getUint32(a.o,!0);a.o+=4;let u=JSON.parse(A0.decode(t.subarray(a.o,a.o+h)));a.o+=h;let d=new jn(new C(e.getFloat32(a.o,!0),e.getFloat32(a.o+4,!0),e.getFloat32(a.o+8,!0)),new C(e.getFloat32(a.o+12,!0),e.getFloat32(a.o+16,!0),e.getFloat32(a.o+20,!0)));a.o+=24;let f=new Float32Array(r*7);for(let T=0;T<f.length;T++)f[T]=e.getFloat32(a.o,!0),a.o+=4;let m=[];for(let T=0;T<8;T++){let v=e.getUint16(a.o,!0);a.o+=2;let _=new Float32Array(v*3);for(let E=0;E<_.length;E++)_[E]=e.getFloat32(a.o,!0),a.o+=4;m.push(_)}let x=[];for(let T=0;T<2;T++){let v=e.getUint16(a.o,!0);a.o+=2;let _=new Float32Array(v*3);for(let E=0;E<_.length;E++)_[E]=e.getFloat32(a.o,!0),a.o+=4;x.push(_)}let g=e.getUint32(a.o,!0);if(a.o+=4,g<8||t[a.o]!==80||t[a.o+1]!==77)throw Error("bad PMRM");let p=e.getUint16(a.o+4,!0),y=e.getUint16(a.o+6,!0);a.o+=8;let S=w0(t,e,a,p,y),M=w0(t,e,a,p,y);return{lib:{get:T=>l.get(T)?.clone()||null,raw:T=>l.get(T)||null,names:()=>[...l.keys()]},kitGeos:c,kitDesc:u,fpBaked:{floorBox:d,poses:f,count:r},clawSupports:m,palpSupports:x,roomEnv:S,darkEnv:M}}function du(i,t,e){let n;if(i.g!==void 0?(n=new Te(e[i.g],t[i.m]),n.castShadow=!1,n.receiveShadow=!1):n=new se,i.n&&(n.name=i.n),i.p&&n.position.set(i.p[0],i.p[1],i.p[2]),i.q&&n.quaternion.set(i.q[0],i.q[1],i.q[2],i.q[3]),i.s&&n.scale.set(i.s[0],i.s[1],i.s[2]),i.kd&&(n.userData.kind=i.kd),i.um&&(n.userData.meshes=i.um),i.c)for(let s=0;s<i.c.length;s++)n.add(du(i.c[s],t,e));return n}function Sr(i,t){let e=i[t[0]];for(let n=1;n<t.length&&e;n++)e=e.children[t[n]];return e}function I0(i){let t=new Uint8Array(i),e=new DataView(i);if(t[0]!==77||t[1]!==82||t[2]!==56||t[3]!==72)throw Error("bad MR8H magic");let n=t[4],s=t[5],r={o:8},o=new Map,a=0;return{total:s,get done(){return a>=s},step(l=4){let c=performance.now();for(;a<s;){let[h,u]=Cf(t,e,r,n);if(o.set(h,u),a++,performance.now()-c>=l)break}return a>=s},get:l=>o.get(l)?.clone()||null}}var Pf=new C(0,1,0),bl=new he,fu=new he,Mw=new he,Sw=new C,bw=new Ke,T1=new C,w1=new Ke,A1=new C;function R1(i,t=4e3){i.updateWorldMatrix(!0,!0),fu.copy(i.matrixWorld).invert();let e=[],n=new C,s=0;i.traverse(o=>{o.isMesh&&(s+=o.geometry.attributes.position.count)});let r=Math.max(1,Math.floor(s/t));return i.traverse(o=>{if(!o.isMesh)return;bl.multiplyMatrices(fu,o.matrixWorld);let a=o.geometry.attributes.position;for(let l=0;l<a.count;l+=r)e.push(n.fromBufferAttribute(a,l).applyMatrix4(bl).clone())}),e}function C1(i){let t=new C;for(let s of i)t.add(s);t.divideScalar(i.length);let e=[[0,0,0],[0,0,0],[0,0,0]];for(let s of i){let r=[s.x-t.x,s.y-t.y,s.z-t.z];for(let o=0;o<3;o++)for(let a=0;a<3;a++)e[o][a]+=r[o]*r[a]}let n=[[1,0,0],[0,1,0],[0,0,1]];for(let s=0;s<24;s++)for(let[r,o]of[[0,1],[0,2],[1,2]]){if(Math.abs(e[r][o])<1e-12)continue;let a=.5*Math.atan2(2*e[r][o],e[o][o]-e[r][r]),l=Math.cos(a),c=Math.sin(a);for(let h=0;h<3;h++){let u=e[h][r],d=e[h][o];e[h][r]=l*u-c*d,e[h][o]=c*u+l*d}for(let h=0;h<3;h++){let u=e[r][h],d=e[o][h];e[r][h]=l*u-c*d,e[o][h]=c*u+l*d}for(let h=0;h<3;h++){let u=n[h][r],d=n[h][o];n[h][r]=l*u-c*d,n[h][o]=c*u+l*d}}return[0,1,2].map(s=>({val:e[s][s],dir:new C(n[0][s],n[1][s],n[2][s]).normalize()})).sort((s,r)=>s.val-r.val)}function I1(i,t){let e=R1(i).map(x=>x.multiply(t)),[n,s,r]=C1(e),o=e.reduce((x,g)=>x+g.dot(n.dir),0)/e.length,a=e.reduce((x,g)=>x+(g.dot(n.dir)-o)**3,0),l=n.dir.clone().multiplyScalar(a<0?-1:1),c=r.dir.clone().sub(l.clone().multiplyScalar(r.dir.dot(l))).normalize(),h=new C().crossVectors(c,l).normalize(),u=new he().set(c.x,c.y,c.z,0,l.x,l.y,l.z,0,h.x,h.y,h.z,0,0,0,0,1),d=new Ke().setFromRotationMatrix(u),f=new jn;for(let x of e)f.expandByPoint(x.clone().applyQuaternion(d));let m=f.getSize(new C);return{quat:d,box:f,w:m.x,h:m.y,d:m.z}}var P1=(i,t,e,n,s,r)=>{let o=1-r;return i.set(0,0,0).addScaledVector(t,o*o*o).addScaledVector(e,3*o*o*r).addScaledVector(n,3*o*r*r).addScaledVector(s,r*r*r)},pu=class{constructor({floorY:t=-1.5,gap:e=.05,shelfGap:n=.12}={}){this.floorY=t,this.gap=e,this.shelfGap=n,this.parts=[]}add(t,{layer:e,from:n=[0,1,0],dist:s=.35,spin:r=0,group:o=null,cols:a=null,seq:l=null,name:c="",count:h=1}={}){return this.parts.push({obj:t,layer:e,from:new C(...n).normalize(),dist:s,spin:r,count:h,group:o??`${e}#${this.parts.length}`,cols:a,seq:l,name:c||t.name||e}),t}byLayer(t){return this.parts.filter(e=>e.layer===t)}freeze({root:t,layers:e,center:n=[0,0],width:s=7,plan:r={}}){this.root=t,this.layers=e,t.updateWorldMatrix(!0,!0);let o=new Map(e.map((p,y)=>[p,y])),a=new Map;for(let p of[...this.parts].sort((y,S)=>(o.get(y.layer)??99)-(o.get(S.layer)??99)))a.has(p.group)||a.set(p.group,[]),a.get(p.group).push(p);for(let p of this.parts){let y=p.obj;p.homeLocal={pos:y.position.clone(),quat:y.quaternion.clone(),scale:y.scale.clone()},p.homeScale=new C,y.matrixWorld.decompose(new C,new Ke,p.homeScale),p.lay=I1(y,p.homeScale);let S=(r[p.group]?.rot??0)+(r[p.group]?.flip?180:0);if(S){let M=new Ke().setFromAxisAngle(Pf,S*Math.PI/180);p.lay.quat.premultiply(M),p.lay.box.applyMatrix4(new he().makeRotationFromQuaternion(M));let T=p.lay.box.getSize(new C);p.lay.w=T.x,p.lay.d=T.z}}let l=(p,y,S)=>{let M=p.lay.box.getCenter(new C);p.flat={pos:new C(y-M.x,this.floorY-p.lay.box.min.y+.002,S-M.z),quat:p.lay.quat.clone()}},c=new jn,h=(p,y={})=>{if(y.chain){let E=y.gap??.004,P=y.flip?[...p].reverse():p;return{items:P,chain:!0,g:E,w:P.reduce((R,b)=>R+b.lay.w,0)+E*(P.length-1),d:Math.max(...P.map(R=>R.lay.d))}}let S=Math.max(1,Math.min(y.cols??p[0].cols??p.length,p.length)),M=Math.max(...p.map(E=>E.lay.w)),T=Math.max(...p.map(E=>E.lay.d)),v=y.gap??Math.max(.012,Math.min(this.gap,.35*Math.max(M,T)));y.w&&S>1&&(v=Math.max(.004,(y.w-S*M)/(S-1)));let _=Math.ceil(p.length/S);return{items:p,cols:S,cw:M,cd:T,g:v,w:S*M+(S-1)*v,d:_*T+(_-1)*v}},u=(p,y,S)=>{if(p.chain){let M=y;for(let T of p.items)l(T,M+T.lay.w/2,S+p.d/2),M+=T.lay.w+p.g}else p.items.forEach((M,T)=>l(M,y+T%p.cols*(p.cw+p.g)+p.cw/2,S+Math.floor(T/p.cols)*(p.cd+p.g)+p.cd/2));c.expandByPoint(new C(y,this.floorY,S)),c.expandByPoint(new C(y+p.w,this.floorY,S+p.d))},d=[];for(let[p,y]of a){let S=r[p];S?u(h(y,S),S.x,S.z):d.push(h(y))}let f=[],m=null;for(let p of d){let y=Math.max(this.gap*1.6,p.g*3);!m||m.w+y+p.w>s?(m={blocks:[],w:0,d:0},f.push(m)):m.w+=y,p.x=m.w,m.w+=p.w,m.d=Math.max(m.d,p.d),m.blocks.push(p)}let x=f.reduce((p,y)=>p+y.d,0)+this.shelfGap*Math.max(0,f.length-1),g=c.isEmpty()?n[1]-x/2:c.max.z+this.shelfGap*2;for(let p of f){let y=n[0]-p.w/2;for(let S of p.blocks)u(S,y+S.x,g+(p.d-S.d)/2);g+=p.d+this.shelfGap}return this.floorBox=c,this.total=this.parts.reduce((p,y)=>p+y.count,0),this}schedule({collapse:t=null,windows:e,dur:n=.8,durs:s={}}){let r=Si(7);for(let o of this.parts)if(o.c0=o.c1=-1,t){let[a,l]=t,c=Math.min(.9,(l-a)*.7);o.c0=a+r()*(l-a-c),o.c1=o.c0+c}for(let o of this.layers){let a=e[o],l=this.byLayer(o);if(!a){for(let d of l)d.a0=d.a1=-1;continue}let c=s[o]??n,h=[...new Set(l.map((d,f)=>d.seq??f))].sort((d,f)=>d-f),u=Math.max(0,a[1]-a[0]-c);l.forEach((d,f)=>{let m=h.indexOf(d.seq??f);d.a0=a[0]+(h.length>1?u*(m/(h.length-1)):0),d.a1=d.a0+c})}return this.events=this.parts.filter(o=>o.a1>0).map(o=>({t:o.a1,layer:o.layer,part:o})).sort((o,a)=>o.t-a.t),this.landings=this.parts.filter(o=>o.c1>0).map(o=>o.c1).sort((o,a)=>o-a),this}phase(t,e){return t.c0>=0&&e<t.c0?["home",1]:t.c0>=0&&e<t.c1?["collapse",(e-t.c0)/(t.c1-t.c0)]:t.a0<0||e<t.a0?t.c0>=0||t.a0>=0?["floor",0]:["home",1]:e<t.a1?["build",(e-t.a0)/(t.a1-t.a0)]:["home",1]}restore(){for(let t of this.parts)t.obj.position.copy(t.homeLocal.pos),t.obj.quaternion.copy(t.homeLocal.quat),t.obj.scale.copy(t.homeLocal.scale)}at(t,e,n,s,r,o){let a=n.pos.clone().addScaledVector(s,t.dist),l=.78;if(e<l){let c=Tf(e/l),h=.5+.12*t.flat.pos.distanceTo(a),u=t.flat.pos.clone().addScaledVector(Pf,h),d=a.clone().addScaledVector(s,t.dist*.9).addScaledVector(Pf,.15);P1(r,t.flat.pos,u,d,a,c),o.slerpQuaternions(t.flat.quat,n.quat,vr((e/l-.05)/.85))}else{let c=p0((e-l)/(1-l));r.copy(a).lerp(n.pos,c),o.copy(n.quat),t.spin&&o.premultiply(w1.setFromAxisAngle(s,t.spin*Math.PI*2*(1-c)))}}apply(t){this.root.updateWorldMatrix(!0,!0);let e=this.root.getWorldQuaternion(new Ke),n=new C,s=new Ke,r={pos:new C,quat:new Ke},o=new C,a=0,l={};for(let c of this.parts){let[h,u]=this.phase(c,t);if(l[c.layer]??={placed:0,total:0},l[c.layer].total+=c.count,h==="home"){a+=c.count,l[c.layer].placed+=c.count;continue}let d=c.obj;h==="floor"?(n.copy(c.flat.pos),s.copy(c.flat.quat)):(d.updateWorldMatrix(!0,!1),d.matrixWorld.decompose(r.pos,r.quat,T1),o.copy(c.from).applyQuaternion(e),this.at(c,h==="collapse"?1-Tf(u):u,r,o,n,s)),bl.compose(n,s,c.homeScale),fu.copy(d.parent.matrixWorld).invert(),bl.premultiply(fu),bl.decompose(d.position,d.quaternion,A1),d.updateMatrixWorld(!0)}return{placed:a,total:this.total,perLayer:l}}};var L1=Math.PI/180,D1=14,L0=1<<D1,P0=L0-1,mu=new Int32Array(L0),El=new Int32Array(4096),gu=new Int32Array(4096),xu=new Int32Array(4096),_u=new Int32Array(4096),yu=new Int32Array(4096),tr=new Float32Array(4096),Ni=new Float32Array(4096);function N1(i,t){if(El.length<i){let e=El.length;for(;e<i;)e<<=1;El=new Int32Array(e),gu=new Int32Array(e),xu=new Int32Array(e),_u=new Int32Array(e),yu=new Int32Array(e)}if(tr.length<t*3){let e=tr.length;for(;e<t*3;)e<<=1;tr=new Float32Array(e),Ni=new Float32Array(e)}}function Lf(i,t=30){let n=(i.index?i.toNonIndexed():i).attributes.position.array,s=n.length/3,r=s/3|0;N1(s,r);for(let h=0;h<r;h++){let u=h*9,d=n[u+3],f=n[u+4],m=n[u+5],x=n[u+6]-d,g=n[u+7]-f,p=n[u+8]-m,y=n[u]-d,S=n[u+1]-f,M=n[u+2]-m,T=g*M-p*S,v=p*y-x*M,_=x*S-g*y,E=Math.hypot(T,v,_),P=h*3;if(tr[P]=T,tr[P+1]=v,tr[P+2]=_,E>0){let R=1/E;Ni[P]=T*R,Ni[P+1]=v*R,Ni[P+2]=_*R}else Ni[P]=0,Ni[P+1]=0,Ni[P+2]=0}mu.fill(-1);let o=1e4;for(let h=0;h<s;h++){let u=h*3,d=Math.round(n[u]*o)|0,f=Math.round(n[u+1]*o)|0,m=Math.round(n[u+2]*o)|0;gu[h]=d,xu[h]=f,_u[h]=m,yu[h]=h/3|0;let x=(Math.imul(d,73856093)^Math.imul(f,19349663)^Math.imul(m,83492791))&P0;El[h]=mu[x],mu[x]=h}let a=Math.cos(t*L1),l=new Float32Array(s*3);for(let h=0;h<s;h++){let u=yu[h]*3,d=Ni[u],f=Ni[u+1],m=Ni[u+2],x=gu[h],g=xu[h],p=_u[h],y=(Math.imul(x,73856093)^Math.imul(g,19349663)^Math.imul(p,83492791))&P0,S=0,M=0,T=0;for(let P=mu[y];P!==-1;P=El[P])if(gu[P]===x&&xu[P]===g&&_u[P]===p){let R=yu[P]*3;d*Ni[R]+f*Ni[R+1]+m*Ni[R+2]>=a&&(S+=tr[R],M+=tr[R+1],T+=tr[R+2])}let _=1/(Math.hypot(S,M,T)||1),E=h*3;l[E]=S*_,l[E+1]=M*_,l[E+2]=T*_}let c=new We;return c.setAttribute("position",new sn(new Float32Array(n),3)),c.setAttribute("normal",new sn(l,3)),c}var Al=1,Tr=(i,t=6)=>Math.max(t,Math.round(i*Al)),Ie=(i,t,e)=>new he().makeTranslation(i,t,e),G0=i=>new he().makeRotationX(i),Su=i=>new he().makeRotationY(i),V0=i=>new he().makeRotationZ(i),li=(...i)=>i.reduce((t,e)=>t.multiply(e),new he),br=()=>V0(-Math.PI/2),W0=()=>V0(Math.PI/2),D0=()=>G0(Math.PI/2),U1=()=>new he().set(0,1,0,0,0,0,-1,0,-1,0,0,0,0,0,0,1),Df=()=>G0(Math.PI/2);function bu(i){let t=i.index?i.toNonIndexed():i,e=new We;return e.setAttribute("position",t.attributes.position),e.setAttribute("normal",t.attributes.normal),e}function Nf(i,t,e,n){let s=e[0]-t[0],r=e[1]-t[1],o=e[2]-t[2],a=n[0]-t[0],l=n[1]-t[1],c=n[2]-t[2],h=r*c-o*l,u=o*a-s*c,d=s*l-r*a;h*h+u*u+d*d<1e-18||i.push(t[0],t[1],t[2],e[0],e[1],e[2],n[0],n[1],n[2])}var ys=(i,t,e,n,s)=>{Nf(i,t,e,n),Nf(i,t,n,s)};function Bf(i,t){let e=new We;return e.setAttribute("position",new ge(i,3)),Lf(e,t)}function ai(i,{bottom:t=!1,topOnly:e=!1}={}){let n=[];for(let[s,r,o,a,l,c]of i){let h=a-s/2,u=a+s/2,d=l-r/2,f=l+r/2,m=c-o/2,x=c+o/2;ys(n,[h,f,x],[u,f,x],[u,f,m],[h,f,m]),!e&&(ys(n,[u,d,x],[u,d,m],[u,f,m],[u,f,x]),ys(n,[h,d,m],[h,d,x],[h,f,x],[h,f,m]),ys(n,[h,d,x],[u,d,x],[u,f,x],[h,f,x]),ys(n,[u,d,m],[h,d,m],[h,f,m],[u,f,m]),t&&ys(n,[h,d,m],[u,d,m],[u,d,x],[h,d,x]))}return Bf(n,30)}function Of(i,t=!0,e=30){let n=[],s=i.length;for(let r=0;r<(t?s:s-1);r++){let o=i[r],a=i[(r+1)%s];for(let l=0;l<o.length-1;l++)ys(n,o[l],a[l],a[l+1],o[l+1])}return Bf(n,e)}var X0=(i,t=0)=>Array.from({length:i},(e,n)=>t+n/i*fe);function zf(i,t,e=30){return Of(i.map((n,s)=>t(n,s).map(([r,o])=>[r*Math.cos(n),o,-r*Math.sin(n)])),!0,e)}var Pe=(i,t=16,e=30)=>zf(X0(Tr(t,6)),()=>i,e),N0=(i,t,e,n)=>[[e,n-t],[i+.045,n-t],[i+.045,n-t+.02],[i,n-.02],[i,n+.02],[i+.045,n+t-.02],[i+.045,n+t],[e,n+t]];function Eu(i,t,e=16,n=6,s=!1){let r=new Hi(i.map(o=>o.isVector3?o:new C(...o)),s,"catmullrom",.5);return bu(new Gs(r,Tr(e,6),t,Tr(n,4),s))}function q0(i,t,e,n,s=10,{endPitch:r=0,phase:o=0}={}){let a=Math.round(n*s),l=[];for(let m=0;m<a;m++){let x=(m+.5)/s;l.push(r>0?vr(Math.min(x,n-x)/.9):1)}let c=e-t,h=l.reduce((m,x)=>m+x,0),u=r>0?r+(c*s-a*r)/h:c/n,d=[[t,i*Math.cos(o),i*Math.sin(o)]],f=t;for(let m=0;m<a;m++){f+=(r>0?r+(u-r)*l[m]:u)/s;let x=o+(m+1)/s*fe;d.push([f,i*Math.cos(x),i*Math.sin(x)])}return d}var pi=(i,t,e=0,n=0)=>[e+i*Math.cos(t),n+i*Math.sin(t)],qr=(i,t,e=0)=>[i*Math.cos(t),e,-i*Math.sin(t)],mi=(i,t=16,e=0,n=0,s=0)=>{let r=Tr(t,6);return Array.from({length:r},(o,a)=>pi(i,s+a/r*fe,e,n))};function Tl(i,t,e,n=2,s=0,r=0){let o=[],a=[[i/2-e,t/2-e,0],[-i/2+e,t/2-e,.5],[-i/2+e,-t/2+e,1],[i/2-e,-t/2+e,1.5]];for(let[l,c,h]of a)for(let u=0;u<=n;u++)o.push(pi(e,(h+.5*u/n)*Math.PI,s+l,r+c));return o}function U0(i){let t=0;for(let e=0;e<i.length;e++){let[n,s]=i[e],[r,o]=i[(e+1)%i.length];t+=n*o-r*s}return t}function F0(i){let t=[];for(let e of i){let n=t[t.length-1];(!n||Math.hypot(e[0]-n[0],e[1]-n[1])>1e-7)&&t.push(e)}for(;t.length>2&&Math.hypot(t[0][0]-t[t.length-1][0],t[0][1]-t[t.length-1][1])<1e-7;)t.pop();return t}function Y0(i){let t=[...i].sort((r,o)=>r[0]-o[0]||r[1]-o[1]),e=(r,o,a)=>(o[0]-r[0])*(a[1]-r[1])-(o[1]-r[1])*(a[0]-r[0]),n=[];for(let r of t){for(;n.length>=2&&e(n[n.length-2],n[n.length-1],r)<=0;)n.pop();n.push(r)}let s=[];for(let r=t.length-1;r>=0;r--){let o=t[r];for(;s.length>=2&&e(s[s.length-2],s[s.length-1],o)<=0;)s.pop();s.push(o)}return n.slice(0,-1).concat(s.slice(0,-1))}function Z0(i,t,e,n,s=3){let r=[],o=Tr(s,2);for(let l=0;l<=o;l++)r.push(pi(t,ue(e,n,l/o)));let a=Math.max(1,Math.round(o*i/t));for(let l=0;l<=a;l++)r.push(pi(i,ue(n,e,l/a)));return r}function F1(i,t,e,n,s=6){let r=Math.asin(Vi((n-t)/e,-1,1)),o=Tr(s,4),a=Array.from({length:o+1},(l,c)=>pi(e,-r-c/o*(Math.PI-2*r),0,n));return[[-i,0],[i,0],[i,t],...a,[-i,t]]}function B0(i,t){let e=i.length;return i.map((n,s)=>{let r=i[(s-1+e)%e],o=i[(s+1)%e],a=n[0]-r[0],l=n[1]-r[1],c=o[0]-n[0],h=o[1]-n[1],u=Math.hypot(a,l)||1,d=Math.hypot(c,h)||1,f=-l/u,m=a/u,x=-h/d,g=c/d,p=f+x,y=m+g,S=Math.hypot(p,y);S<1e-9?(p=f,y=m):(p/=S,y/=S);let M=t/Math.max(.35,p*f+y*m);return[n[0]+p*M,n[1]+y*M]})}function O0(i,t,e,n){let s=a=>a.map(([l,c])=>new _t(l,c)),r=t.flat(),o=Ds.triangulateShape(s(t[0]),t.slice(1).map(s));for(let[a,l,c]of o){let h=r[a],u=r[l],d=r[c],f=(u[0]-h[0])*(d[1]-h[1])-(u[1]-h[1])*(d[0]-h[0])>0,[m,x,g]=f===n?[h,u,d]:[h,d,u];Nf(i,[m[0],e,-m[1]],[x[0],e,-x[1]],[g[0],e,-g[1]])}}function ci(i,t=[],e=.1,{bevel:n=0,back:s=0,holeBevel:r=!0,bottom:o=!0,deg:a=30}={}){i=F0(i),U0(i)<0&&i.reverse(),t=t.map(F0).map(x=>U0(x)>0?x.reverse():x);let l=[i,...t],c=x=>x===0||r?n:0,h=x=>x===0||r?s:0,u=l.map((x,g)=>c(g)>0?B0(x,c(g)):x),d=l.map((x,g)=>h(g)>0?B0(x,h(g)):x),f=(x,g)=>[x[0],g,-x[1]],m=[];return l.forEach((x,g)=>{let p=h(g),y=e-c(g);for(let S=0;S<x.length;S++){let M=(S+1)%x.length;ys(m,f(x[S],p),f(x[M],p),f(x[M],y),f(x[S],y)),c(g)>0&&ys(m,f(x[S],y),f(x[M],y),f(u[g][M],e),f(u[g][S],e)),h(g)>0&&ys(m,f(d[g][S],0),f(d[g][M],0),f(x[M],p),f(x[S],p))}}),O0(m,u,e,!0),o&&O0(m,d,0,!1),Bf(m,a)}var Er=.8,Rl=1;function wl(i,t,{internal:e=!1,phase:n=0}={}){let s=t*i/2,r=s*Math.cos(20*Ut),o=e?s-Er*t:s+Er*t,a=e?s+Rl*t:s-Rl*t,l=Math.tan(20*Ut)-20*Ut,c=f=>{let m=Math.acos(r/Math.max(f,r));return Math.PI/(2*i)+l-(Math.tan(m)-m)},h=(e?.14:.04)*t,u=f=>(e?Math.PI/i-c(f):c(f))-h/f,d=[];for(let f=0;f<i;f++){let m=n+f/i*fe;d.push(pi(a,m-u(a)),pi(o,m-u(o)),pi(o,m+u(o)),pi(a,m+u(a)))}return d}var Uf=(i,t,e,n)=>n+Math.PI+i/e*(n-t)-Math.PI/e,B1=(i,t,e,n)=>n+i/e*(t-n)-Math.PI/e;function Ff(i,t,e,n,{style:s="holes",n:r=4,bore:o=.1,hub:a=.22,shaft:l=.06,lift:c=0,mat:h,hubMat:u,phase:d=0,bottom:f=!0}={}){let m=e*(t/2-Rl),x=Math.min(.028,.28*e,n*.22),g=[mi(o,8)],p=a+.02,y=m-Math.max(.9*e,.05);if(s!=="solid"&&r>0&&y-p>.1){let M=(p+y)/2;if(s==="spokes"){let T=Math.min(.6,.11/M);for(let v=0;v<r;v++)g.push(Z0(p+.01,y,d+v/r*fe+T/2,d+(v+1)/r*fe-T/2,2))}else{let T=Math.min((y-p)*.36,Math.PI*M/r*.55);for(let v=0;v<r;v++)g.push(mi(T,8,...pi(M,d+(v+.5)/r*fe)))}}i.add(h,ci(wl(t,e,{phase:d}),g,n,{bevel:x,holeBevel:!1,bottom:f}));let S=n+.045;i.add(u,Pe([[a,n-.005],[a-.03,S],[l,S],[l,S+.05],[l-.016,S+.066],[0,S+.066]],8)),c>0&&i.add(u,Pe([[l,-c],[l,0]],6))}function Cl(i,t,{top:e=30,bot:n=0,hole:s=0,k:r=1,bottom:o=!0}={}){let a=i/Math.sqrt(3),l=i/2*.97,c=Math.tan(e*Ut),h=Math.tan(n*Ut),u=[];for(let d=0;d<6;d++){let f=pi(a,d/6*fe),m=pi(a,(d+1)/6*fe);for(let x=0;x<r;x++){let g=ue(f[0],m[0],x/r),p=ue(f[1],m[1],x/r),y=Math.hypot(g,p),S=g/y,M=-p/y,T=n?Math.max(0,y-l)*h:0,v=t-(e?Math.max(0,y-l)*c:0),_=n?Math.min(l,y):y,E=e?Math.min(l,y):y,P=[[g,T,-p],[g,v,-p],[E*S,t,E*M],[s*S,t,s*M]],R=o?[[s*S,0,s*M],[_*S,0,_*M],...P]:P;s&&o&&R.push([s*S,0,s*M]),u.push(R)}}return Of(u,!0,24)}function O1(i=1,t=1.1,{sock:e=.5,depth:n=.5}={}){let s=e*i*Math.cos(Math.PI/6),r=.1*i,o=Math.PI/3;return zf(X0(12),a=>{let l=s/Math.cos((a%o+o)%o-o/2);return[[i,0],[i,t-r],[i-r,t],[l,t],[0,t-n*t]]},40)}function z1(i=1,t=.7,{arm:e=.12,len:n=.54,depth:s=.55}={}){let r=Math.atan2(e,n),o=Math.PI/4,a=[0,1,2,3].flatMap(c=>[0,r,o,Math.PI/2-r].map(h=>h+c*Math.PI/2)),l=c=>{let h=c%(Math.PI/2);return h>o&&(h=Math.PI/2-h),h<=r+1e-6?n/Math.cos(h):e/Math.sin(h)};return zf(a,c=>{let h=l(c)*i;return[[i,0],[.9*i,.72*t],[h,t-.05*t],[0,t-s*t]]},50)}var is=(i,t)=>Cl(i,t,{top:30,bottom:!1}),Mu=class{constructor(){this.m=new Map}add(t,e,n=null){return n&&e.applyMatrix4(n),this.m.has(t)||this.m.set(t,[]),this.m.get(t).push(e),this}},Vn=class{constructor(t){this.mats=t,this.root=new se,this.bags=new Map([[this.root,new Mu]]),this.spinners=[],this.slides=[],this.feet=[]}get B(){return this.bags.get(this.root)}node(t,e=this.root){let n=new se;return n.name=t,e.add(n),this.bags.set(n,new Mu),n}bag(t){return this.bags.get(t)}spin(t,e,n){this.spinners.push({name:t.name,axis:e,rate:n})}slide(t,e,n){this.slides.push({name:t.name,axis:e,travel:n})}done(){let{glow:t,glass:e}=this.mats;for(let[n,s]of this.bags)for(let[r,o]of s.m){let a=o.length===1?o[0]:js(o,!1),l=r===t||r===e,c=Dt(a,r,{cast:!l,receive:!l});r===e&&(c.userData.clear=!0),n.add(c)}return this}};function kf(i,t,e,n){i.add(t,Pe([[e*.78,-n],[e,-n+.14],[e,.02]],6))}var ti={};ti.hexBolt=(i,t)=>{let{M:e}=i,n=new Vn(i),s=t()<.35?e.graphite:e.chrome;return n.B.add(e.chrome,Pe([[1,0],[1,.1],[.55,.16]],12,40)),n.B.add(s,Cl(1.3,.52,{top:30,bottom:!1}),Ie(0,.14,0)),kf(n.B,s,.4,1.1),n};ti.capScrew=(i,t)=>{let{M:e}=i,n=new Vn(i),s=t()<.55?e.graphite:e.chrome;return n.B.add(s,O1(1,.95)),kf(n.B,s,.6,1.2),n};ti.panScrew=(i,t)=>{let{M:e}=i,n=new Vn(i),s=t()<.75?e.chrome:e.graphite;return n.B.add(s,z1(1,.7)),kf(n.B,s,.5,1.1),n};ti.spurGear=(i,t,{lift:e=.22}={})=>{let{M:n}=i,s=new Vn(i),r=10+Math.floor(t()*5),o=2/(r+2*Er),a=t()<.45,l=s.node("spin0");return l.position.y=e,Ff(s.bag(l),r,o,.2,{style:["solid","spokes","holes"][Math.floor(t()*3)],n:4,bore:.09,hub:.22,shaft:.07,lift:e,mat:a?n.chrome:n.gunmetal,hubMat:n.chrome}),s.B.add(n.black,Pe([[.24,0],[.24,.05],[.2,.07],[.09,.07]],10)),s.spin(l,[0,1,0],1),s};ti.gearPair=(i,t)=>{let{M:e}=i,n=new Vn(i),s=[[18,10],[16,10],[16,11],[16,12],[15,10],[17,11]],[r,o]=s[Math.floor(t()*s.length)],a=.08,l=2*(1-a)/(r+o+2*Er),c=l*(r+2*Er)/2,h=l*(o+2*Er)/2,u=-(1-a)+c,d=u+l*(r+o)/2,f=.15,m=.11;n.B.add(e.black,ci(Y0([...mi(c+a*.75,14,u,0),...mi(h+a*.75,10,d,0)]),[],.07,{bevel:.02,bottom:!1}));let x=(u+c+d-h)/2;for(let S of[1,-1])n.B.add(e.chrome,is(.07,.03),Ie(x,.07,S*Math.min(c,h)*1.02));let g=t()<.5,p=n.node("spin0");p.position.set(u,m,0),Ff(n.bag(p),r,l,f,{style:t()<.5?"spokes":"holes",n:4,bore:.07,hub:.17,shaft:.06,lift:m-.07,mat:g?e.chrome:e.gunmetal,hubMat:e.chrome});let y=n.node("spin1");return y.position.set(d,m,0),y.rotation.y=Uf(r,0,o,0),Ff(n.bag(y),o,l,f,{style:"solid",bore:.055,hub:.12,shaft:.048,lift:m-.07,mat:g?e.gunmetal:e.chrome,hubMat:g?e.gunmetal:e.chrome}),n.spin(p,[0,1,0],1),n.spin(y,[0,1,0],-r/o),n.feet=[[u,0],[d,0]],n};ti.planetary=(i,t)=>{let{M:e,glow:n}=i,s=new Vn(i),[r,o]=t()<.6?[12,9]:[15,9],a=r+2*o,l=1/(a/2+Rl+2.6),c=l*(r+o)/2,h=.18,u=l*(a/2+Rl),d=Math.min(.026,.26*l),f=Uf(r,0,o,0),m=B1(o,f,a,0);s.B.add(e.graphite,ci(mi(1,16),[wl(a,l,{internal:!0,phase:m})],h+.06,{bevel:.03,holeBevel:!1,bottom:!1}));let x=(u+1)/2,g=Math.min(.09,(1-u)*.62);for(let v=0;v<6;v++)s.B.add(e.graphite,is(g,g*.45),Ie(...qr(x,(v+.5)/6*fe+m,h+.06)));let p=s.node("sun");p.position.y=.07,s.bag(p).add(e.chrome,ci(wl(r,l),[],h,{bevel:d,bottom:!1})),s.bag(p).add(e.chrome,Pe([[.06,h],[.06,h+.09],[.045,h+.105],[0,h+.105]],8)),s.bag(p).add(e.chrome,Cl(.15,.04,{hole:.06,bottom:!1}),Ie(0,h+.02,0));let y=r/(r+a),S=s.node("carrier");S.position.y=.03;let M=s.bag(S),T=Math.min(l*(a/2-Er)-.02,c+l*o*.4);M.add(e.gunmetal,Pe([[T,0],[T,.03],[T-.012,.04],[.07,.04]],16)),s.B.add(n,Pe([[c+.014,.072],[c-.014,.072]],16));for(let v=0;v<3;v++){let _=v/3*fe,E=s.node(`planet${v}`,S);E.position.set(...qr(c,_,.04)),E.rotation.y=Uf(r,0,o,_),s.bag(E).add(e.gunmetal,ci(wl(o,l),[],h,{bevel:d,bottom:!1})),M.add(e.gunmetal,Pe([[.046,.04],[.046,h+.1],[.032,h+.115],[0,h+.115]],6),Ie(...qr(c,_,0))),s.spin(E,[0,1,0],-(1-y)*(r/o))}return s.spin(p,[0,1,0],1),s.spin(S,[0,1,0],y),s.feet=[0,1,2].map(v=>qr(.82,(v+.25)/3*fe)).map(([v,,_])=>[v,_]),s};function $0(i,t,e,{w:n=.5,sweep:s=.3,pitch:r=[38,24],y:o=0,camber:a=.02,thick:l=.02,phase:c=0}={}){let h=[];for(let u=0;u<i;u++){let d=c+u/i*fe;h.push(Lf(Di((f,m)=>{let x=ue(t,e,m),g=ue(n,n*.78,m),p=d+s*m+(f-.5)*g,y=ue(r[0],r[1],m)*Ut,S=o+(f-.5)*g*x*Math.tan(y)+a*Math.sin(Math.PI*f);return new C(x*Math.cos(p),S,-x*Math.sin(p))},{u:[0,1,2],v:[0,1,Al<1?2:3],thick:l}),35))}return js(h,!1)}ti.rotor=(i,t)=>{let{M:e,glow:n}=i,s=new Vn(i);s.B.add(e.black,Pe([[1,0],[1,.27],[.975,.3],[.915,.3],[.9,.285],[.9,.06],[0,.06]],20)),s.B.add(n,Pe([[.8,.066],[.36,.066]],20)),s.B.add(n,Pe([[.892,.235],[.892,.255],[.88,.255]],20));let r=[];for(let u=0;u<5;u++)r.push(ai([[.48,.045,.035,.6,.085,0]]).applyMatrix4(Su(u/5*fe+.2)));s.B.add(e.black,js(r,!1)),s.B.add(e.black,Pe([[.16,.06],[.16,.1],[.14,.12],[0,.12]],10));let o=s.node("spin0"),a=s.bag(o),l=7+Math.floor(t()*3);a.add(e.graphite,$0(l,.2,.76,{w:.48,sweep:.22,pitch:[40,26],y:.185,camber:.012,thick:.022}));let c=24,h=2*.875/(c+2*Er);return a.add(e.graphite,ci(wl(c,h),[mi(.74,16)],.11,{bevel:.02,holeBevel:!1,bottom:!1}),Ie(0,.13,0)),a.add(e.chrome,Pe([[.22,.13],[.22,.21],[.19,.24],[.12,.26],[.1,.275],[0,.275]],12)),a.add(e.chrome,is(.13,.03),Ie(0,.272,0)),s.spin(o,[0,1,0],1),s.feet=[0,1,2].map(u=>qr(.72,(u+.5)/3*fe)).map(([u,,d])=>[u,d]),s};ti.glowCoil=(i,t)=>{let{M:e,glow:n,glass:s}=i,r=new Vn(i),o=.37;for(let c of[1,-1])r.B.add(e.black,ci(F1(.43,o-.06,.335,o),[],.15,{bevel:.018,bottom:!1}),li(Ie(c*.62-.075,0,0),U1())),r.B.add(e.chrome,is(.08,.04),Ie(c*.62,o-.06,c*.38));let a=[[0,0],[.31,0],[.33,.02],[.33,.2],[.31,.22],[.15,.22],[.13,.25],[0,.25]];for(let c of[1,-1]){let h=u=>li(Ie(c*.58,o,0),c>0?br():W0(),u||new he);r.B.add(e.chrome,Pe(a,12),h());for(let u=0;u<2;u++)r.B.add(e.chrome,is(.07,.035),h(Ie(...qr(.225,u*Math.PI+Math.PI/2,.22))))}r.B.add(s,Pe([[.245,-.58],[.245,.58]],14),li(Ie(0,o,0),br())),r.B.add(s,Pe([[.215,.58],[.215,-.58]],14),li(Ie(0,o,0),br())),r.B.add(e.chrome,Pe([[.032,-.6],[.032,.6]],6),li(Ie(0,o,0),br()));let l=r.node("spin0");return l.position.y=o,r.bag(l).add(n,Eu(q0(.15,-.54,.54,4.5,12),.038,54,5)),r.spin(l,[1,0,0],1),r.feet=[[-.62,0],[.62,0]],r};ti.spring=(i,t)=>{let{M:e,glow:n}=i,s=new Vn(i),r=.33,o=.042,a=6;s.B.add(e.chrome,Eu(q0(.21,-.58,.58,a,8,{endPitch:o*2.15}),o,a*8,4),Ie(0,r,0)),s.B.add(n,Pe([[.065,-.66],[.065,.66]],8),li(Ie(0,r,0),br()));let l=[[.07,0],[.275,0],[.275,.07],[.17,.09],[.17,.21],[.07,.23]];for(let c of[1,-1])s.B.add(e.chrome,Pe(l,8),li(Ie(c*.6,r,0),c>0?br():W0())),s.B.add(e.black,ai([[.12,r-.12,.34,c*.72,(r-.12)/2,0]]));return s.feet=[[-.72,0],[.72,0]],s};ti.piston=(i,t)=>{let{M:e}=i,n=new Vn(i),s=.27,r=l=>li(Ie(0,s,0),br(),l||new he);n.B.add(e.graphite,Pe([[.19,-.61],[.19,.19]],12),r()),n.B.add(e.graphite,Pe([[0,-.76],[.21,-.76],[.235,-.735],[.235,-.625],[.215,-.6],[.19,-.6]],12),r()),n.B.add(e.graphite,Pe([[.19,.18],[.235,.2],[.235,.29],[.215,.31],[.09,.31],[.072,.325]],12),r());for(let l of[-.42,-.12])n.B.add(e.chrome,Pe([[.19,l-.03],[.205,l-.02],[.205,l+.02],[.19,l+.03]],12),r());let o=n.node("rod"),a=n.bag(o);a.add(e.chrome,Pe([[.068,.3],[.068,.79],[.095,.79],[.095,.85],[.085,.86],[0,.86]],10),r()),a.add(e.chrome,ci([...Array.from({length:6},(l,c)=>pi(.1,-Math.PI/2+c/5*Math.PI,.93,0)),[.83,.1],[.83,-.1]],[mi(.035,6,.93,0)],.08,{bevel:.014,back:.014,holeBevel:!1}),li(Ie(0,s,-.04),Df())),a.add(e.chrome,Pe([[0,-.085],[.03,-.075],[.03,.075],[0,.085]],8),li(Ie(.93,s,0),D0())),n.slide(o,[1,0,0],.16),n.B.add(e.graphite,ci([...Array.from({length:6},(l,c)=>pi(.1,Math.PI/2+c/5*Math.PI,-.86,0)),[-.76,-.1],[-.76,.1]],[mi(.035,6,-.86,0)],.08,{bevel:.014,back:.014,holeBevel:!1}),li(Ie(0,s,-.04),Df()));for(let l of[-.075,.075]){let c=[[-.98,0],[-.74,0],[-.74,.06],...Array.from({length:6},(h,u)=>pi(.11,u/5*Math.PI,-.86,s))];n.B.add(e.black,ci(c,[mi(.035,6,-.86,s)],.035,{bevel:.01,holeBevel:!1,bottom:!1}),li(Ie(0,0,l+(l>0?0:-.035)),Df()))}n.B.add(e.chrome,Pe([[0,-.14],[.03,-.13],[.03,.13],[0,.14]],8),li(Ie(-.86,s,0),D0()));for(let[l,c]of[[-.68,1],[.245,-1]])n.B.add(e.chrome,is(.09,.05),Ie(l,s+.235,0)),n.B.add(e.black,Eu([[l,s+.28,0],[l,s+.36,0],[l+c*.06,s+.41,.03],[l+c*.2,s+.43,.08]],.034,8,5)),n.B.add(e.chrome,Pe([[0,0],[.046,.01],[.046,.06],[.036,.075],[0,.075]],6),li(Ie(l+c*.2,s+.43,.08),Su(c>0?-.36:Math.PI+.36),br()));return n.feet=[[-.86,0],[.245,0]],n};ti.hose=(i,t)=>{let{M:e}=i,n=new Vn(i),s=(t()-.5)*.7,r=.5+t()*.22;for(let c of[-.72,.72])n.B.add(e.chrome,Cl(.2,.09,{top:30,bottom:!1}),Ie(c,0,0)),n.B.add(e.chrome,Pe([[.085,.09],[.098,.1],[.098,.2],[.085,.225],[.07,.225]],8),Ie(c,0,0));let o=[[-.72,.19,0],[-.72,.3,0],[-.68,.42*r/.6,s*.3],[-.45,r,s*.85],[0,r+.02,s],[.45,r,s*.85],[.68,.42*r/.6,s*.3],[.72,.3,0],[.72,.19,0]],a=new Hi(o.map(c=>new C(...c))),l=Math.round(10*Math.sqrt(Al));return n.B.add(e.rubber,bu(au(o,.07,{ribs:l/a.getLength(),depth:.18,seg:l*4,radial:Tr(5,4)}))),n};ti.cables=(i,t)=>{let{M:e,glow:n}=i,s=new Vn(i),r=3+Math.floor(t()*2),o=Math.floor(t()*r),a=(t()-.5)*.6,l=new Hi([[-.7,.07,0],[-.4,.1,a*.4],[0,.14,a],[.4,.1,a*.5],[.7,.07,0]].map(u=>new C(...u))),c=.088;for(let u=0;u<r;u++){let d=(u-(r-1)/2)*c,f=[];for(let m=0;m<=6;m++){let x=m/6,g=l.getPointAt(x),p=l.getTangentAt(x);f.push(g.addScaledVector(new C(-p.z,0,p.x).normalize(),d))}s.B.add(u===o?n:e.black,Eu(f,.038,10,4))}let h=r*c+.06;for(let u of[1,-1])s.B.add(e.black,ai([[.2,.15,h,u*.82,.075,0]])),s.B.add(n,ai([[.04,.02,.04,u*.86,.16,h*.3]],{topOnly:!1}));for(let u of[.3,.7]){let d=l.getPointAt(u),f=l.getTangentAt(u),m=Math.atan2(-f.z,f.x),x=d.y+.06,g=li(Ie(d.x,0,d.z),Su(m+Math.PI/2));s.B.add(e.graphite,ai([[h+.04,.03,.05,0,x-.015,0],[.025,x-.03,.05,-(h/2+.008),(x-.03)/2,0],[.025,x-.03,.05,h/2+.008,(x-.03)/2,0],[.11,.02,.09,h/2+.07,.01,0]]).applyMatrix4(g)),s.B.add(e.chrome,is(.05,.02).applyMatrix4(li(g,Ie(h/2+.08,.02,0))))}return s};ti.board=(i,t,{lift:e=.14}={})=>{let{M:n,glow:s}=i,r=new Vn(i),o=1.48,a=1,l=.05,c=[[o/2-.09,a/2-.09],[-o/2+.09,a/2-.09],[-o/2+.09,-a/2+.09],[o/2-.09,-a/2+.09]];r.B.add(n.pcb,ci(Tl(o,a,.07,2),c.map(([S,M])=>mi(.035,4,S,M,Math.PI/4)),l,{bevel:.01,holeBevel:!1}),Ie(0,e,0));let h=e+l;r.B.add(n.chrome,ai(c.map(([S,M])=>[.06,e,.06,S,e/2,-M])));for(let[S,M]of c)r.B.add(n.chrome,is(.09,.03),Ie(S,h,-M));let u=-.2+t()*.1,d=-.05;r.B.add(n.black,ci(Tl(.4,.4,.03,1),[],.06,{bevel:.016,bottom:!1}),Ie(u,h,d));let f=[];for(let S=0;S<4;S++)for(let M=0;M<4;M++){let T=(M-1.5)*.08,[v,,_]=new C(.225,0,T).applyAxisAngle(new C(0,1,0),S*Math.PI/2).toArray();f.push(S%2?[.026,.016,.06,u+v,h+.012,d+_]:[.06,.016,.026,u+v,h+.012,d+_])}let m=.36,x=.22;for(let S of[1,-1])for(let M=0;M<3;M++)f.push([.03,.014,.04,m-.07+M*.07,h+.01,x+S*.085]);r.B.add(n.chrome,ai(f)),t()<.5&&r.B.add(n.black,ai([[.34,.03,.34,u,h+.075,d],...Array.from({length:5},(S,M)=>[.026,.09,.32,u-.13+M*.065,h+.135,d])])),r.B.add(n.black,ci(Tl(.26,.14,.012,1),[],.045,{bevel:.012,bottom:!1}),Ie(m,h,x));for(let[S,M]of[[.42,-.25],[.6,-.08]])r.B.add(n.black,Pe([[.075,0],[.075,.19],[.066,.2],[0,.2]],8),Ie(S,h,M)),r.B.add(n.chrome,ai([[.1,.004,.014,S,h+.2,M],[.014,.004,.1,S,h+.2,M]],{topOnly:!0}));let g=[],p=[];for(let S=0;S<4;S++){let M=.12+S%2*.14,T=-.36+Math.floor(S/2)*.09;g.push([.05,.03,.035,M,h+.015,T]);for(let v of[1,-1])p.push([.016,.032,.037,M+v*.032,h+.016,T])}r.B.add(n.black,ai(g)),r.B.add(n.chrome,ai(p)),r.B.add(s,ai(Array.from({length:4},(S,M)=>[.045,.025,.03,-.62+M*.07,h+.0125,.4]))),r.B.add(n.black,ai([[.07,.06,.4,-.6,h+.03,.02]])),r.B.add(n.chrome,ai(Array.from({length:5},(S,M)=>[.02,.1,.02,-.6,h+.08,-.14+M*.07])));let y=[];for(let S=0;S<4;S++)y.push([u-.26+.54,.004,.012,(u-.26-.54)/2,h+.002,d-.09+S*.06]);for(let S=0;S<3;S++)y.push([.012,.004,.18,u-.06+S*.06,h+.002,d+.32]);return r.B.add(n.accent,ai(y,{topOnly:!0})),r.feet=c.map(([S,M])=>[S,-M]),r};ti.motor=(i,t)=>{let{M:e}=i,n=new Vn(i),s=-.47,r=.5,o=.12,a=.25,l=.06;n.B.add(e.black,ci(Tl(1.86,.84,.1,2),[],l,{bevel:.016,bottom:!1}));for(let[y,S]of[[-.85,.34],[.85,-.34]])n.B.add(e.chrome,is(.07,.03),Ie(y,l,S));let c=[[.33,l],[.345,l+.03],[.345,.14],[.41,.15],[.41,.19],[.345,.2],[.345,.23],[.41,.24],[.41,.28],[.345,.29],[.345,.43],[.36,.45],[.36,.64],[.345,.66],[.345,.7],[.32,.72]];n.B.add(e.graphite,Pe(c,14),Ie(s,0,0)),n.B.add(e.accent,Pe([[.362,.535],[.362,.55]],14),Ie(s,0,0));let h=Array.from({length:4},(y,S)=>Z0(.14,.25,S/4*fe+.2,(S+1)/4*fe-.2,3));n.B.add(e.graphite,ci(mi(.32,16),h,.05,{bevel:.014,holeBevel:!1,bottom:!1}),Ie(s,.72,0)),n.B.add(e.black,Pe([[.32,.72],[0,.72]],8),Ie(s,0,0)),n.B.add(e.chrome,Pe([[.1,.77],[.1,.8],[.085,.815],[0,.815]],10),Ie(s,0,0));for(let y of[Math.PI/4,5*Math.PI/4])n.B.add(e.chrome,is(.06,.025),Ie(s+.285*Math.cos(y),.77,-.285*Math.sin(y)));let u=.92,d=n.node("spin0");d.position.x=s,n.bag(d).add(e.chrome,Pe([...N0(o,.07,.045,u).slice(0,-1),[.075,u+.07],[.075,u+.11],[.06,u+.12],[.045,u+.12],[.045,u+.14],[0,u+.14]],10)),n.bag(d).add(e.chrome,Pe([[.045,.8],[.045,u-.07]],6));let f=n.node("spin1");f.position.x=r,n.bag(f).add(e.chrome,Pe([...N0(a,.07,a-.05,u),[a-.05,u+.025],[.085,u+.025],[.085,u+.06],[.07,u+.075],[.04,u+.075],[.04,u+.09],[0,u+.09]],14)),n.B.add(e.graphite,Pe([[.2,l],[.2,l+.05],[.11,l+.08],[.1,u-.12],[.12,u-.1],[.12,u-.07]],12),Ie(r,0,0));let m=Y0([...mi(o,10,s,0),...mi(a,14,r,0)]),x=.05,g=.035,p=m.map((y,S)=>{let M=m[(S-1+m.length)%m.length],T=m[(S+1)%m.length],v=T[0]-M[0],_=T[1]-M[1],E=Math.hypot(v,_),P=_/E,R=-v/E,b=(D,B)=>[y[0]+P*D,B,-(y[1]+R*D)];return[b(.005,u-x/2),b(g,u-x/2),b(g,u+x/2),b(.005,u+x/2)]});return n.B.add(e.black,Of(p,!0,40)),n.spin(d,[0,1,0],1),n.spin(f,[0,1,0],o/a),n.feet=[[s,0],[r,0]],n};ti.bearing=(i,t)=>{let{M:e}=i,n=new Vn(i),s=.34,r=s/2,o=.1,a=.633;n.B.add(e.chrome,Pe([[1,0],[1,s-.03],[.97,s],[.735,s],[.72,s-.02],[.72,.04]],14));let l=n.node("spin0");n.bag(l).add(e.chrome,Pe([[.545,.04],[.545,s-.02],[.53,s],[.32,s],[.3,s-.02],[.3,0]],16));let c=n.node("spin1"),h=8,u=[];for(let d=0;d<h;d++)u.push(bu(new yn(o,Tr(6,5),3).translate(...qr(a,d/h*fe,r))));return n.bag(c).add(e.chrome,js(u,!1)),n.bag(c).add(e.chrome,Pe([[.695,r+.035],[.575,r+.035]],14)),n.spin(l,[0,1,0],1),n.spin(c,[0,1,0],.53/(.53+.737)),n};ti.fan=(i,t)=>{let{M:e,glow:n}=i,s=new Vn(i),r=.7,o=.24,a=[[1,1],[-1,1],[-1,-1],[1,-1]].map(([u,d])=>[u*(r-.09),d*(r-.09)]);s.B.add(e.black,ci(Tl(2*r,2*r,.1,2),[mi(.625,24),...a.map(([u,d])=>mi(.04,4,u,d,Math.PI/4))],o,{bevel:.025,holeBevel:!1,bottom:!1}));for(let[u,d]of a)s.B.add(e.chrome,is(.1,.035),Ie(u,o,-d));let l=[];for(let u=0;u<4;u++)l.push(ai([[.42,.035,.05,.42,.03,0]]).applyMatrix4(Su(u/4*fe+Math.PI/4)));s.B.add(e.black,js(l,!1)),s.B.add(e.black,Pe([[.215,.01],[.215,.06],[.2,.07],[0,.07]],12)),s.B.add(n,Pe([[.215,.205],[.215,.214],[.17,.214]],16));let c=s.node("spin0"),h=s.bag(c);return h.add(e.graphite,$0(7,.2,.6,{w:.62,sweep:.42,pitch:[42,28],y:.14,camber:.016,thick:.016})),h.add(e.graphite,Pe([[.2,.07],[.2,.19],[.185,.21],[.05,.21],[.04,.222],[0,.222]],14)),s.spin(c,[0,1,0],1),s.feet=a.map(([u,d])=>[u,-d]),s};var k1={spurGear:1.2,gearPair:1.2,planetary:1.6,rotor:3,glowCoil:2.5,motor:4,bearing:2,fan:7},z0=new WeakMap;function vu(i,t,e){let n=z0.get(t.M);n||z0.set(t.M,n=new Map);let s=`${i}|${t.glow.uuid}|${t.glass.uuid}|${JSON.stringify(e)}`,r=n.get(s);if(r)return r;Al=Vi(e.detail??1,.3,1.5);let o;try{o=ti[i](t,Si((e.seed??1)*2654435761>>>0),e).done()}finally{Al=1}o.root.updateMatrixWorld(!0);let a=new jn().setFromObject(o.root,!0),l=0;return o.root.traverse(c=>{c.isMesh&&(l+=c.geometry.attributes.position.count/3)}),r={root:o.root,spinners:o.spinners,slides:o.slides,feet:o.feet,box:a,h:a.max.y,tris:Math.round(l)},n.set(s,r),r}function H1(i,t,e,n){let s=t.root.clone(!0);s.traverse(o=>{o!==s&&(o.position.multiplyScalar(e),o.isMesh&&o.scale.setScalar(e))}),s.name=i;let r=[];return s.traverse(o=>{o.isMesh&&o.userData.clear&&r.push(o)}),s.userData={kind:i,size:e,h:t.h*e,tris:t.tris,feet:t.feet.map(([o,a])=>[o*e,a*e]),spinners:t.spinners.map(o=>({obj:s.getObjectByName(o.name),axis:[...o.axis],rate:o.rate*n})),slides:t.slides.map(o=>({obj:s.getObjectByName(o.name),axis:[...o.axis],travel:o.travel*e})),clear:r},s}function G1(i,{points:t,h:e,r:n=.012}){let s=new Vn(i);for(let[a,l]of t)s.B.add(i.M.graphite,Cl(n*2,e,{top:30,bottom:!1}),Ie(a,0,l));s.done();let r=s.root;r.name="standoffs";let o=0;return r.traverse(a=>{a.isMesh&&(o+=a.geometry.attributes.position.count/3)}),r.userData={kind:"standoffs",size:0,h:e,tris:Math.round(o),feet:[],spinners:[],slides:[],clear:[]},r}function V1(i){let t=i.box,e=Math.max(-t.min.x,t.max.x),n=Math.max(-t.min.z,t.max.z);if(e>1.3*n||n>1.3*e){let s=e>n,r=s?e:n,o=s?n:e,a=1+2*Math.ceil((r-o)/(1.3*o));return Array.from({length:a},(l,c)=>{let h=a>1?ue(-(r-o),r-o,c/(a-1)):0;return s?[h,0,o]:[0,h,o]})}return[[0,0,Math.max(e,n)]]}var k0=["gearPair","planetary","rotor","glowCoil"],W1=[["spurGear",1.2,[.3,.4]],["bearing",.7,[.24,.32]],["spring",1,[.4,.52]],["piston",1,[.4,.52]],["motor",.7,[.36,.46]],["fan",.7,[.3,.38]],["rotor",.4,[.3,.38]],["glowCoil",.6,[.38,.48]]],X1=[["hexBolt",3,[.07,.1]],["capScrew",2.4,[.06,.085]],["panScrew",2.4,[.06,.085]],["hose",1.1,[.3,.42]],["cables",1.1,[.32,.46]],["board",.8,[.24,.32]],["bearing",.3,[.13,.19]],["spurGear",.3,[.14,.21]]],H0=(i,t)=>{let e=i.reduce((s,r)=>s+r[1],0),n=t()*e;for(let s of i)if((n-=s[1])<=0)return s;return i[i.length-1]};function J0({M:i,glow:t,glass:e,radius:n=.25,seed:s=1,depth:r=.25,density:o=1,detail:a=1}={}){let l={M:i,glow:t,glass:e},c=n,h=Si(s*7919+17>>>0),u=new se;u.name="mech-window";let d=[],f=[],m=[],x=-r,g=-.025*c,p=()=>1+Math.floor(h()*5),y=(O,K,W,$,J)=>V1(O).map(([dt,nt,z])=>{let ut=Math.cos(J),yt=Math.sin(J);return[W+(dt*ut+nt*yt)*K,$+(-dt*yt+nt*ut)*K,z*K]}),S=(O,K,W)=>O.every(([$,J,dt])=>Math.hypot($,J)+dt<=c*K)&&O.every(([$,J,dt])=>m.every(([nt,z,ut])=>Math.hypot($-nt,J-z)>=(dt+ut)*W)),M=(O,K,{lim:W=1,slack:$=.92,tries:J=40,maxD:dt=c}={})=>{let nt=null;for(let z=0;z<J;z++){let ut=h()*fe,yt=Math.sqrt(h())*dt,It=yt*Math.cos(ut),vt=yt*Math.sin(ut),Bt=h()*fe,Jt=y(O,K,It,vt,Bt);if(!S(Jt,W,$))continue;let Tt=1/0;for(let[ee,pe,at]of Jt)for(let[St,wt,Lt]of m)Tt=Math.min(Tt,Math.hypot(ee-St,pe-wt)-at-Lt);(!nt||Tt>nt.gap)&&(nt={x:It,z:vt,yaw:Bt,cs:Jt,gap:Tt})}return nt},T=(O,K,W,$,J,dt)=>{let nt=vu(K,l,W),z=H1(K,nt,$,(k1[K]??1)*(.7+.6*h())*(h()<.5?-1:1));return z.position.set(J.x,dt,J.z),z.rotation.y=J.yaw,u.add(z),O.push(z),m.push(...J.cs),z},v=(O,K,W,$)=>{if($-x<.06*c||!O.feet.length)return;let J=Math.cos(W.yaw),dt=Math.sin(W.yaw),nt=O.feet.map(([ut,yt])=>[W.x+(ut*J+yt*dt)*K,W.z+(-ut*dt+yt*J)*K]),z=G1(l,{points:nt,h:$-x,r:Math.max(.005,.075*K)});z.position.y=x,u.add(z),f.push(z)},_=()=>({seed:p(),detail:a});{let O=k0[Math.floor(h()*k0.length)],K=_(),W=vu(O,l,K),$=c*ue(.66,.82,h());$=Math.min($,r*.92/W.h);let J=null;for(let dt=0;dt<6&&!J;dt++)J=M(W,$,{lim:1.03,maxD:c*.3,tries:30}),J||($*=.92);if(J){let dt=g-W.h*$;T(d,O,K,$,J,dt),v(W,$,J,dt)}}if(h()<.55+.4*Math.min(1,o)){let[O,,[K,W]]=H0(W1,h),$=_(),J=vu(O,l,$),dt=c*ue(K,W,h());dt=Math.min(dt,r*.8/J.h);let nt=null;for(let z=0;z<5&&!nt;z++)nt=M(J,dt,{lim:1.03}),nt||(dt*=.85);if(nt){let z=g-r*ue(.06,.3,h()),ut=J.h*dt>.45*r?x:Math.max(x,z-J.h*dt);T(d,O,$,dt,nt,ut),v(J,dt,nt,ut)}}let E=Math.max(2,Math.round(ue(7,14,h())*o));for(let O=0;O<E;O++){let[K,,[W,$]]=H0(X1,h),J=_(),dt=vu(K,l,J),nt=c*ue(W,$,h());nt=Math.min(nt,r*.85/dt.h);let z=null;for(let ut=0;ut<3&&!z;ut++)z=M(dt,nt,{lim:1.06,slack:.9,tries:24}),z||(nt*=.82);z&&T(f,K,J,nt,z,x)}u.updateMatrixWorld(!0);let P=new Map,R=0,b=O=>{let K=O.material===i.rubber?i.black:O.material===i.accent?t:O.material;P.has(K)||P.set(K,[]),P.get(K).push(bu(O.geometry.clone().applyMatrix4(O.matrixWorld)))},D=[];for(let O of f)if(R++,!O.userData.spinners.length&&!O.userData.slides.length)O.traverse(K=>{K.isMesh&&b(K)}),u.remove(O);else{for(let K of[...O.children])K.isMesh&&(b(K),O.remove(K));D.push(O)}let B=[...d,...D];if(P.size){let O=new se;O.name="cluster";let K=0,W=x;for(let[$,J]of P){let dt=js(J,!1);dt.computeBoundingBox(),W=Math.max(W,dt.boundingBox.max.y),K+=dt.attributes.position.count/3;let nt=$===t||$===e;O.add(Dt(dt,$,{cast:!nt,receive:!nt}))}O.userData={kind:"cluster",size:c,h:W-x,tris:Math.round(K),count:R,feet:[],spinners:[],slides:[],clear:[]},u.add(O),B.push(O)}let L=B.flatMap(O=>O.userData.spinners),V=B.flatMap(O=>O.userData.slides),et=B.flatMap(O=>O.userData.clear);return{group:u,parts:B,spinners:L,slides:V,clear:et}}var ss={head:{c:[0,.16,1.2],r:[1.47,.97,1.23]},abd:{c:[0,.6,-1.74],r:[1.6,1.36,1.6],pitch:18},leg:{lc:.42,lf:1.75,lt:1.4875,ls:1.25,thc:26,tht:-70,thick:1.6},eyes:[{a:17.7,e:16,r:.41},{a:-17.7,e:16,r:.41},{a:47,e:18,r:.235},{a:-47,e:18,r:.235},{a:64,e:24,r:.17},{a:-64,e:24,r:.17}],mask:{k:1.03,a0:-72,a1:72,e0:-20,e1:30,thick:.085},headPlates:{psi0:44,psi1:-64,phi:40,w:.07,k:1.06,thick:.05},headSides:{phi0:58,phi1:96,psi0:4,psi1:-58,k:1.05,thick:.045},bands:{phi:[0,40,-40,80,-80],w0:4.5,wTop:5,psi0:-76,psi1:64,k:1,thick:.1},shells:{coxa_shell:{y0:.04,y1:.46,r0:.2827,r1:.2678,arc:140,thick:.034,grooves:[.5]},tibia_top:{y0:.119,y1:.4314,r0:.2723,r1:.2576,arc:128,thick:.038,grooves:[.5]},tibia_cuff:{y0:1.0561,y1:1.4875,r0:.2604,r1:.2306,arc:128,thick:.038,bulge:.06,grooves:[.35,.7]},tarsus_cuff:{y0:.125,y1:.475,r0:.2128,r1:.1854,arc:170,thick:.032,grooves:[.5]},femur_shell_a:{y0:.07,y1:.8225,r0:.2944,r1:.2696,arc:118,thick:.042,bulge:.1,grooves:[.5]},femur_shell_b:{y0:.9275,y1:1.6275,r0:.2659,r1:.2429,arc:118,thick:.042,bulge:.1,grooves:[.35,.7]}},claw:{len:.625,r0:.16},palp:{a:35,e:-36,k:.84,out:.16,down:.8,fwd:.6,scale:2.4,len:.6,r:.145,r0:.03,wrap:.78,thick:.03,hairs:320,hairLen:[.1,.2],hairR:.015,hood:.74}};var K0=new Ke;function Y1(i,t,e=.5-.5*Math.cos(t)){for(let n of i.spinners)K0.setFromAxisAngle(n.ax,n.rate*t),n.obj.quaternion.copy(n.rest).multiply(K0);for(let n of i.slides)n.obj.position.copy(n.rest).addScaledVector(n.ax,n.travel*e)}var Dl=["core","frame","shell","eyes","palps","legs","claws","fan"];var Z1=new C(1,0,0),gi=new C(0,1,0),Yr=new C(0,0,1);function og(i,t,e=0){let n=new Ke().setFromAxisAngle(new C(1,0,0),e),s=(r,o,a=1)=>new C(t.x*a*Math.cos(o)*Math.sin(r),t.y*a*Math.cos(o)*Math.cos(r),t.z*a*Math.sin(o));return{c:i,R:t,q:n,pitch:e,local:s,point:(r,o,a=1)=>s(r,o,a).applyQuaternion(n).add(i),normal:(r,o)=>{let a=s(r,o);return new C(a.x/(t.x*t.x),a.y/(t.y*t.y),a.z/(t.z*t.z)).applyQuaternion(n).normalize()},localNormal:(r,o)=>{let a=s(r,o);return new C(a.x/(t.x*t.x),a.y/(t.y*t.y),a.z/(t.z*t.z)).normalize()}}}var hn=og(new C(...ss.head.c),new C(...ss.head.r)),Rn=og(new C(...ss.abd.c),new C(...ss.abd.r),ss.abd.pitch*Ut),Ll=(i,t,e=1)=>new C(hn.R.x*e*Math.cos(t)*Math.sin(i),hn.R.y*e*Math.sin(t),hn.R.z*e*Math.cos(t)*Math.cos(i)).add(hn.c),Q0=(i,t)=>{let e=Ll(i,t).sub(hn.c);return new C(e.x/hn.R.x**2,e.y/hn.R.y**2,e.z/hn.R.z**2).normalize()},rn={lc:.42,lf:1.75,lt:1.4875,ls:1.25,thc:14*Ut,tht:-70*Ut,thick:1.6},$1=[{psi:0,foot:{L:[1.44,8.6],R:[-1.32,7.95]},bend:{L:.95,R:.93}},{psi:-26,foot:{L:[4.01,5.57],R:[-2.55,3.83]},bend:{L:.9,R:.74}},{psi:-53,foot:{L:[5.49,3.66],R:[-4.2,2.1]},bend:{L:.9,R:.86}},{psi:-80,foot:{L:[5.48,.99],R:[-4.3,-.5]},bend:{L:.9,R:.86}}],Hf=[[1.46,-.6,1.68],[1.55,-.55,.92],[1.55,-.5,.2],[1.25,-.45,-.32]],J1=[1.3,1.17,1.06,1],Tu=new C(0,.3,0),Gf=-14.5*Ut,K1=20*Ut,Il=13,wu=100*Ut,Vf=22*Ut,Ui=1.8,Q1=[112,125,138];function hi(i,t,e){i.computeBoundingBox();let n=i.boundingBox.getCenter(new C);i.translate(-n.x,-n.y,-n.z);let s=Dt(i,t,e);return s.position.copy(n),s.userData._center=n,s}function Zf(i,t,e){let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new kr(n);return s.colorSpace=On,s.anisotropy=4,s}function Wf({rings:i,ticks:t=0,tickR:e=[.55,.62],dots:n=0,dotR:s=.86,core:r=.2,halo:o=!0,base:a="#000"}){return Zf(256,256,(l,c)=>{let h=c/2;if(l.fillStyle=a,l.fillRect(0,0,c,c),o){let u=l.createRadialGradient(h,h,h*.35,h,h,h);u.addColorStop(0,"rgba(0,0,0,0)"),u.addColorStop(.8,"rgba(40,190,235,0.35)"),u.addColorStop(1,"rgba(0,0,0,0)"),l.fillStyle=u,l.fillRect(0,0,c,c)}for(let[u,d,f,m]of i)l.globalAlpha=m??1,l.strokeStyle=f,l.lineWidth=d,l.beginPath(),l.arc(h,h,u*h,0,fe),l.stroke();l.globalAlpha=.9,l.strokeStyle="#5beaff",l.lineWidth=2.2;for(let u=0;u<t;u++){let d=u/t*fe;l.beginPath(),l.moveTo(h+e[0]*h*Math.cos(d),h+e[0]*h*Math.sin(d)),l.lineTo(h+e[1]*h*Math.cos(d),h+e[1]*h*Math.sin(d)),l.stroke()}l.fillStyle="#8ff6ff";for(let u=0;u<n;u++){let d=u/n*fe;l.beginPath(),l.arc(h+s*h*Math.cos(d),h+s*h*Math.sin(d),3.2,0,fe),l.fill()}if(r>0){let u=l.createRadialGradient(h,h,0,h,h,r*h);u.addColorStop(0,"#ffffff"),u.addColorStop(.35,"#a6fbff"),u.addColorStop(1,"rgba(0,0,0,0)"),l.globalAlpha=1,l.fillStyle=u,l.beginPath(),l.arc(h,h,r*h,0,fe),l.fill()}l.globalAlpha=1})}var j0=i=>i<.7?.16+.84*Math.pow(Math.sin(Math.PI/2*(i/.7)),.9):Math.sqrt(Math.max(0,1-((i-.7)/.3)**2)),tg=new Map;function Xf(i=.1,t=14,e=30){let n=`${i}:${t}:${e}`,s=tg.get(n);if(s)return s;let r=[],o=[],a=[];for(let l=0;l<=e;l++){let c=l/e,h=j0(c)/2;for(let u=0;u<=t;u++){let d=u/t*2-1;r.push(d*h,c,i*d*d*j0(c)),o.push((d+1)/2,c)}}for(let l=0;l<e;l++)for(let c=0;c<t;c++){let h=l*(t+1)+c;a.push(h,h+1,h+t+1,h+1,h+t+2,h+t+1)}return s=new We,s.setAttribute("position",new ge(r,3)),s.setAttribute("uv",new ge(o,2)),s.setIndex(a),s.computeVertexNormals(),tg.set(n,s),s}var eg=(i=1)=>Zf(128,256,(t,e,n)=>{let s=h=>Math.min(1,h*i),r=t.createLinearGradient(0,n,0,0);r.addColorStop(0,`rgba(5,34,42,${s(1)})`),r.addColorStop(.26,`rgba(10,82,98,${s(1)})`),r.addColorStop(.5,`rgba(19,149,171,${s(.98)})`),r.addColorStop(.8,`rgba(38,207,224,${s(.96)})`),r.addColorStop(1,`rgba(112,224,236,${s(.95)})`),t.fillStyle=r,t.fillRect(0,0,e,n);let o=t.createLinearGradient(0,0,e,0);o.addColorStop(.28,"rgba(120,240,255,0)"),o.addColorStop(.5,`rgba(160,246,255,${s(.38)})`),o.addColorStop(.72,"rgba(120,240,255,0)"),t.fillStyle=o,t.fillRect(0,0,e,n),t.strokeStyle="#e8feff";for(let h=1;h<18;h++){let u=h/18*e;t.globalAlpha=h===9?.95:.5,t.lineWidth=h===9?2.4:.9,t.beginPath(),t.moveTo(u,n*.95),t.lineTo(u,2),t.stroke()}let a=Si(9);t.lineWidth=1,t.globalAlpha=.42;for(let h=0;h<12;h++){let u=n*(.05+.05*a()),d=h/12*e,f=(h+1)/12*e;for(;u<n*.9;)t.beginPath(),t.moveTo(d,u),t.quadraticCurveTo((d+f)/2,u-3-4*a(),f,u+(a()-.5)*6),t.stroke(),u+=n*(.08+.08*a())}t.globalAlpha=1;let l=(h,u)=>{let d=t.createLinearGradient(h,0,u,0);d.addColorStop(0,"rgba(232,255,255,1)"),d.addColorStop(1,"rgba(120,235,255,0)"),t.fillStyle=d,t.fillRect(Math.min(h,u),0,Math.abs(u-h),n)};l(2,11),l(e-2,e-11);let c=t.createLinearGradient(0,2,0,18);c.addColorStop(0,"rgba(232,255,255,1)"),c.addColorStop(1,"rgba(120,235,255,0)"),t.fillStyle=c,t.fillRect(0,2,e,16),t.fillStyle="rgba(6,44,54,0.95)",t.fillRect(0,0,2.5,n),t.fillRect(e-2.5,0,2.5,n),t.fillRect(0,0,e,2.5)}),j1=()=>Zf(128,128,(i,t)=>{let e=t/2,n=i.createRadialGradient(e,e,0,e,e,e);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.12,"rgba(210,252,255,0.85)"),n.addColorStop(.4,"rgba(90,225,255,0.18)"),n.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=n,i.fillRect(0,0,t,t),i.globalCompositeOperation="lighter";for(let[s,r]of[[1,0],[0,1]]){let o=i.createLinearGradient(e-s*e,e-r*e,e+s*e,e+r*e);o.addColorStop(0,"rgba(0,0,0,0)"),o.addColorStop(.5,"rgba(255,255,255,1)"),o.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=o,s?i.fillRect(0,e-2.5,t,5):i.fillRect(e-2.5,0,5,t)}});function Pl(i,t,e,n,s=230*Ut,r=.022,o=24,a=16,l=0){return Di((c,h)=>{let u=ue(i,t,h),d=Math.pow(Math.abs(2*h-1),6),f=ue(e,n,h)*(1+l*Math.sin(Math.PI*h))*(1-.16*d),m=Math.PI+c*s/2;return new C(f*Math.cos(m),u,f*Math.sin(m))},{u:[-1,1,o],v:[0,1,a],thick:r})}var ng=new Map,vs=(i,t)=>{let e=ng.get(i);return e||(e=t(),ng.set(i,e)),e};function qf(i,t,e=-15*Ut,n=195*Ut,s=.035,r=.02){return vs(`cr:${i.toFixed(4)}:${t.toFixed(4)}:${e.toFixed(3)}:${n.toFixed(3)}:${s}:${r}`,()=>{let o=new fr;o.absarc(0,0,i,e,n,!1),o.absarc(0,r,t,n,e,!0);let a=new Gr(o,{depth:s,bevelEnabled:!0,bevelThickness:s*.3,bevelSize:s*.3,bevelSegments:2,curveSegments:24});return a.translate(0,0,-s/2),a})}function Yf(i,t,e,n){let s=e-t;return vs(`rb:${i.toFixed(4)}:${s.toFixed(4)}:${n}`,()=>{let o=[];for(let a=0;a<n;a++){let l=ue(0,s,n>1?a/(n-1):.5);o.push(new zn(i,i*.16,8,28).rotateX(Math.PI/2).translate(0,l,0))}return o.push(new Qe(i*.88,i*.88,s+i*.3,20).translate(0,s/2,0)),cu(o)}).clone().translate(0,t,0)}var Wi=(i,t,e)=>new he().makeTranslation(i,t,e);function tb(i){let t=(n,s,r=14)=>new Qe(n,n,s,r),e=(n,s,r)=>new ks(n,s,r);return[n=>[[t(.016*n,.07*n).applyMatrix4(Wi(0,.035*n,0)),i.black],[t(.006*n,.03*n,8).applyMatrix4(Wi(0,.08*n,0)),i.steel]],(n,s)=>{let r=.07*n,o=s()<.5?i.graphite:i.black;return[[hu([[-r,.004,0],[-r*.3,.035*n,r*.2],[r*.4,.03*n,r*.3],[r,.004,r*.1]],.007*n,16,6),o]]},(n,s)=>{let r=[[e(.1*n,.008,.066*n).applyMatrix4(Wi(0,.004,0)),i.pcb]];for(let o=0;o<3;o++)r.push([e(.02*n,.009,.018*n).applyMatrix4(Wi((-.03+o*.03)*n,.012,(s()-.5)*.03*n)),o===1?i.accent:i.black]);return r},(n,s)=>[[e(.06*n,.03*n,.04*n).applyMatrix4(Wi(0,.015*n,0)),s()<.5?i.graphite:i.black],[t(.008*n,.012*n,10).applyMatrix4(Wi(.012*n,.035*n,0)),i.steel]],(n,s)=>[[Mr({teeth:10+Math.floor(s()*6),r:.032*n,thick:.01*n}).applyMatrix4(Wi(0,.012*n,0)),i.graphite],[t(.01*n,.024*n,12).applyMatrix4(Wi(0,.012*n,0)),i.gunmetal]],(n,s)=>{let r=[],o=3+Math.floor(s()*2);for(let a=0;a<o;a++){let l=(a-(o-1)/2)*.011*n;r.push([hu([[-.08*n,.006,l],[-.02*n,.022*n,l*1.4],[.04*n,.018*n,l*1.2],[.09*n,.006,l]],.0045*n,14,6),a%3===2?i.accent:i.black])}return r},n=>[[e(.04*n,.03*n,.034*n).applyMatrix4(Wi(0,.015*n,0)),i.black],[t(.007*n,.01*n,6).applyMatrix4(Wi(.006*n,.035*n,.004*n)),i.steel]],n=>[[t(.02*n,.012*n,14).applyMatrix4(Wi(0,.006*n,0)),i.black],[t(.014*n,.03*n,14).applyMatrix4(Wi(0,.02*n,0)),i.steel]]]}var Au={uTime:{value:0},uAmp:{value:.02}};function ig(i,t=""){let e=new Re({color:i,emissive:"#26CFE0",emissiveIntensity:.2,roughness:.32,metalness:0});return e.onBeforeCompile=n=>{n.uniforms.uTime=Au.uTime,n.uniforms.uAmp=Au.uAmp,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
${t?"// "+t+`
`:""}attribute float aPh;
attribute vec3 aDir;
uniform float uTime;
uniform float uAmp;`).replace("#include <begin_vertex>",`#include <begin_vertex>
float hh = position.y * position.y;
transformed += aDir * hh * uAmp * ( 0.65 * sin( uTime * 5.1 + aPh ) + 0.35 * sin( uTime * 8.7 + aPh * 1.7 ) );`)},e.customProgramCacheKey=()=>"spider-hair"+t,e}var sg=new Map;function rg(i,t,e,n=.0065){let s=sg.get(n);s||(s=new Ga(n,1,3,3,!0).translate(0,.5,0),sg.set(n,s));let r=new We;r.setAttribute("position",s.attributes.position),r.setAttribute("normal",s.attributes.normal),r.setIndex(s.index);let o=t.length,a=new Float32Array(o),l=new Float32Array(o*3),c=new Os(r,i,o),h=new Ke,u=new he,d=new C,f=new C;return t.forEach((m,x)=>{h.setFromUnitVectors(gi,m.dir),d.set(1,m.len,1),u.compose(m.p,h,d),c.setMatrixAt(x,u),f.copy(e).applyQuaternion(h.clone().invert()),f.y=0,f.lengthSq()<1e-6&&f.set(1,0,0),f.normalize(),l.set([f.x,0,f.z],x*3),a[x]=m.ph}),r.setAttribute("aPh",new ki(a,1)),r.setAttribute("aDir",new ki(l,3)),c.castShadow=!1,c.receiveShadow=!1,c.instanceMatrix.needsUpdate=!0,c.computeBoundingSphere(),c}var eb={armor:"#ECEDED",armorLight:"#F7FAFA",armorShadow:"#B1B5B5",graphite:"#171F1F",deepBlack:"#060808",metal:"#394A4B",cyan:"#26CFE0",cyanDark:"#1395AB",cyanGlass:"#7FE2EB",cyanGlow:"#8CF7FF"};function ag(i,{bodyY:t=0,floorY:e=-1.6,lib:n=null,baked:s=null,darkEnv:r=null,bust:o="",reactorLight:a=null,crownLight:l=null}={}){let c=eb,h=[],u=(k,Y,ot="batched")=>(h.push({fast:k,hi:Y,kind:ot}),k),d=new Re({color:c.graphite,metalness:.85,roughness:.3}),f=new Re({color:c.metal,metalness:.85,roughness:.3}),m=new kn({color:c.deepBlack,metalness:.6,roughness:.3,clearcoat:.6,clearcoatRoughness:.15}),x=u(new Re({color:c.deepBlack,metalness:.6,roughness:.28}),m),g=new kn({color:c.cyan,roughness:.2,clearcoat:1,clearcoatRoughness:.05,emissive:c.cyan,emissiveIntensity:.15}),p=u(new Re({color:c.cyan,roughness:.18,metalness:0,emissive:c.cyan,emissiveIntensity:.15}),g),y=new kn({color:i.pal.accent,roughness:.3,metalness:.6,clearcoat:.6,clearcoatRoughness:.12}),S=u(new Re({color:i.pal.accent,roughness:.28,metalness:.6}),y),M=new kn({color:i.pal.deep,roughness:.3,metalness:.4,clearcoat:.6,clearcoatRoughness:.12}),T=u(new Re({color:i.pal.deep,roughness:.28,metalness:.4}),M),v=Object.assign({},i,{graphite:d,gunmetal:f,black:x,accent:p,anodized:S,deep:T}),_=new kn({color:c.armor,roughness:.28,metalness:0,clearcoat:1,clearcoatRoughness:.14,envMapIntensity:.62}),E=u(new Re({color:c.armor,roughness:.24,metalness:0,envMapIntensity:.68}),_),P=new kn({color:c.armor,roughness:.28,metalness:0,clearcoat:.35,clearcoatRoughness:.3,envMapIntensity:.62}),R=u(new Re({color:c.armor,roughness:.27,metalness:0,envMapIntensity:.64}),P),b=new kn({color:c.cyan,roughness:.1,metalness:.35,clearcoat:1,clearcoatRoughness:.03,emissive:c.cyan,emissiveIntensity:.3}),D=u(new Re({color:c.cyan,roughness:.1,metalness:.35,emissive:c.cyan,emissiveIntensity:.3}),b),B=new kn({color:c.graphite,roughness:.08,metalness:.1,clearcoat:1,clearcoatRoughness:.03,emissive:c.cyan,emissiveIntensity:.9}),L=u(new Re({color:c.graphite,roughness:.08,metalness:.1,emissive:c.cyan,emissiveIntensity:.9}),B),V=new kn({color:c.deepBlack,roughness:.1,metalness:.1,clearcoat:1,clearcoatRoughness:.05,emissive:c.cyanDark,emissiveIntensity:.55}),et=u(new Re({color:c.deepBlack,roughness:.1,metalness:.1,emissive:c.cyanDark,emissiveIntensity:.55}),V),O=new Re({color:"#000000",emissive:c.cyanGlow,emissiveIntensity:2.4}),K=new Re({color:"#000000",emissive:c.cyanGlow,emissiveIntensity:2.4}),W=new Re({color:"#000000",emissive:c.cyan,emissiveIntensity:2}),$=new Re({color:"#000000",emissive:"#ffffff",emissiveMap:Wf({rings:[[.7,5,c.cyan],[.88,2,c.cyanDark,.5],[.5,2,c.cyanDark,.4]],ticks:60,tickR:[.76,.82],core:.15,halo:!1,base:c.deepBlack}),emissiveIntensity:1.2,roughness:.6}),J=new Re({color:"#000000",emissive:"#ffffff",emissiveMap:Wf({rings:[[.55,7,c.cyanGlow],[.93,2,c.cyanDark,.7],[.36,2,c.cyanDark,.45]],ticks:36,tickR:[.62,.68],core:.12,halo:!0,base:c.graphite}),emissiveIntensity:1.3,roughness:.6}),dt=new Re({color:"#000000",emissive:"#ffffff",emissiveMap:Wf({rings:[[.95,5,c.cyan],[.84,9,c.cyanDark,.9],[.66,3,c.cyanGlow],[.5,6,c.cyan],[.34,2,c.cyanGlow]],ticks:72,tickR:[.72,.8],dots:24,dotR:.9,core:.14}),emissiveIntensity:1.2,roughness:.5}),nt=new kn({color:c.cyanGlass,roughness:.08,metalness:0,transmission:.9,thickness:.18,ior:1.45,clearcoat:1,clearcoatRoughness:.04,emissive:c.cyan,emissiveIntensity:.6,side:an,attenuationColor:new le(c.cyanDark),attenuationDistance:.6}),z=new kn({color:c.cyanGlass,roughness:.06,metalness:.05,clearcoat:1,clearcoatRoughness:.04,transparent:!0,opacity:.42,depthWrite:!1,emissive:c.cyan,emissiveIntensity:.6,side:an,forceSinglePass:!0}),ut=new Re({color:c.cyanGlass,roughness:.08,metalness:0,transparent:!0,opacity:.36,depthWrite:!1,emissive:c.cyan,emissiveIntensity:.6,side:an,forceSinglePass:!0});h.push({fast:ut,hi:nt,mobileHi:z,kind:"transmission"});let yt=new kn({color:"#020809",roughness:.03,metalness:0,transparent:!0,opacity:.5,clearcoat:1,clearcoatRoughness:.02,envMap:r,envMapIntensity:.55,depthWrite:!1}),It=u(new Re({color:"#020809",roughness:.04,metalness:0,transparent:!0,opacity:.5,envMap:r,envMapIntensity:.62,depthWrite:!1}),yt,"direct"),vt=eg(1),Bt=eg(.8),Jt=(k,Y,ot)=>{let rt=new kn({color:k,map:vt,emissive:"#26CFE0",emissiveMap:Bt,emissiveIntensity:ot,roughness:.22,metalness:0,clearcoat:1,clearcoatRoughness:.08,transparent:!0,opacity:Y,depthWrite:!1,side:an,forceSinglePass:!0}),pt=new Re({color:k,map:vt,emissive:"#26CFE0",emissiveMap:Bt,emissiveIntensity:ot,roughness:.2,metalness:0,transparent:!0,opacity:Y,depthWrite:!1,side:an,forceSinglePass:!0});return u(pt,rt,"direct")},Tt=Jt(c.cyanGlass,1,.3),ee=Jt(c.cyanGlass,1,.65),pe=Jt(c.cyanGlass,1,.75),at=Jt(c.armorLight,.62,.12),St=ig("#26CFE0",o),wt=u(new Re({color:"#26CFE0",emissive:"#26CFE0",emissiveIntensity:.2,roughness:.32,metalness:0}),St,"hair"),Lt=ig(c.cyan,o),Pt=u(new Re({color:c.cyan,emissive:"#26CFE0",emissiveIntensity:.2,roughness:.32,metalness:0}),Lt,"hair"),ce=.53,Kt=j1(),jt=[],xe=(k,Y)=>n&&n.get(k)||Y(),be=new se;be.name="maratus",be.position.y=t;let U=e-t,Ct=new iu({reach:.85}),Mt=new pu({floorY:e,gap:.05,shelfGap:.14}),Xt=[],gt=Si(77),me={shell:[.05,.85],eyes:[.12,.92],palps:[.1,.9],legs:[.08,.95],claws:[.12,1],fan:[.15,.95],frame:[.3,1],core:[.3,1]},zt={shell:1.5,eyes:1.4,palps:1.3,legs:1.25,claws:1.7,fan:1.45,frame:.7,core:.85},ie={shell:.5,eyes:2,palps:1.2,legs:.9,claws:1.6,fan:.6,frame:.2,core:1.2},I=Rn.c.clone().sub(Tu).applyAxisAngle(gi,Gf).add(Tu),w=new Ke,Z=new C,tt=(k,Y,ot=be)=>{ot.add(k),ot.updateWorldMatrix(!0,!1);let rt=new C(...Y.from).normalize(),pt=rt.clone();if(Y.layer==="core"&&!Y.keepDir){k.updateWorldMatrix(!0,!1);let oe=k.getWorldPosition(Z).sub(be.position).sub(I);oe.lengthSq()>1e-4&&(pt=oe.normalize().lerp(rt,.3).normalize())}ot.getWorldQuaternion(w).invert();let ft=pt.clone().applyQuaternion(w),lt=/BOLT|SCREW|RIVET/.test(Y.name||""),[Vt,Ht]=me[Y.layer],de=null,Yt=Y.spinAmt??ie[Y.layer];return Yt&&(de={axis:new C().crossVectors(ft,Math.abs(ft.y)<.9?gi:Yr).normalize().toArray(),ang:Yt*(gt()<.5?-1:1)}),Y.noFlat||Mt.add(k,{layer:Y.layer,from:Y.from,dist:Y.dist??.35,spin:Y.spin||0,group:Y.group,cols:Y.cols,seq:Y.seq,name:Y.name,count:Y.count??1}),Ct.add(k,{dir:ft.toArray(),dist:(Y.xdist??zt[Y.layer])*(lt?1.3:.85+.3*gt()),s:Vt+(lt?.04:0),f:Ht,spin:de,rate:k.userData.rate||0,raxis:k.userData.raxis||[0,1,0],layer:Y.layer,name:Y.name,count:Y.count??1})},N=new se;be.add(N);let X=new se;X.position.copy(Tu),X.rotation.y=Gf,be.add(X);let ht=new se;ht.position.copy(Tu).negate(),X.add(ht);let H=new se;H.position.copy(Rn.c),H.quaternion.copy(Rn.q),ht.add(H);let q=(k,Y,ot=1)=>Rn.local(k,Y,ot),mt=[],F=[],ct=4,Q=new se;Q.scale.setScalar(1.5),H.add(Q);function xt(k){return k.clone().applyQuaternion(Rn.q).applyAxisAngle(gi,Gf).toArray()}let Rt=hi(xe("p_headPan",()=>Di((k,Y)=>hn.local(Math.PI+k*(Math.PI/2+.25),ue(-80,82,Y)*Ut,.9).add(hn.c),{u:[-1,1,36],v:[0,1,30],thick:.03})),v.black);tt(Rt,{layer:"frame",from:[0,-1,0],dist:.5,group:"pans",cols:2,name:"HEAD PAN"},N);let At=hi(xe("p_abdPan",()=>Di((k,Y)=>Rn.local(Math.PI+k*(Math.PI/2+.25),ue(-80,82,Y)*Ut,.88),{u:[-1,1,36],v:[0,1,30],thick:.03})),v.black);tt(At,{layer:"frame",from:[0,-1,0],dist:.5,group:"pans",cols:2,name:"BELLY PAN"},H);let qt=new se;qt.add(Dt(new Qe(.3,.34,.5,32).rotateX(Math.PI/2),v.black)),qt.add(Dt(new zn(.31,.035,10,40),v.accent)),qt.add(Dt(new zn(.32,.016,8,40).translate(0,0,.14),O,{cast:!1})),qt.position.set(0,.3,-.02),tt(qt,{layer:"frame",from:[0,-1,0],dist:.4,group:"waist",name:"WAIST JOINT"});let Ee=Dt(new Qe(.27,.27,.46,48).rotateX(Math.PI/2),v.black);tt(Ee,{layer:"core",from:[0,1,0],dist:.6,seq:0,group:"engine",name:"ENGINE DRUM"},Q);let Et=new se;Et.add(Dt(new Qe(.21,.21,.03,48).rotateX(Math.PI/2),dt,{cast:!1})),Et.add(Dt(new zn(.22,.018,10,48),v.chrome)),Et.position.set(0,0,.245),Et.userData.rate=1.6,Et.userData.raxis=[0,0,1],tt(Et,{layer:"core",from:[0,0,1],dist:.5,seq:1,group:"engine",name:"CORE DISC"},Q);let re=[],Me=new Qe(.075,.075,.22,24).translate(0,.11,0),Ot=[0,1,2,3,4].map(k=>new Qe(.1,.1,.012,24).translate(0,.04+k*.035,0)),qe=new Qe(.06,.08,.05,24).translate(0,.245,0),Tn=new Qe(.03,.03,.2,16).translate(0,.1,0);for(let k=0;k<6;k++){let Y=k/6*fe+fe/12,ot=new C(Math.cos(Y),Math.sin(Y),0),rt=new se;rt.add(Dt(Me,v.gunmetal));for(let ft=0;ft<5;ft++)rt.add(Dt(Ot[ft],v.black));rt.add(Dt(qe,k%2?v.accent:v.chrome)),rt.position.copy(ot.clone().multiplyScalar(.26)),rt.quaternion.setFromUnitVectors(gi,ot),tt(rt,{layer:"core",from:xt(ot),dist:.4,seq:2,group:"cylinders",cols:6,name:"CYLINDER"},Q);let pt=Dt(Tn,v.chrome);pt.position.copy(ot.clone().multiplyScalar(.33)),pt.quaternion.copy(rt.quaternion),pt.userData.out=ot.clone(),pt.userData.ph=k*1.05,tt(pt,{layer:"core",from:xt(ot),dist:.35,seq:3,group:"pistons",cols:6,name:"PISTON ROD"},Q),re.push(pt)}let _i=[];[[.21,30,5,0,0,-.27,v.graphite,.9,"p_eg0"],[.13,18,0,.27,.12,-.27,v.gunmetal,-1.45,"p_eg1"],[.11,16,0,-.25,-.1,-.26,v.deep,-1.7,"p_eg2"]].forEach(([k,Y,ot,rt,pt,ft,lt,Vt,Ht])=>{let de=Dt(n?.raw(Ht)||Mr({teeth:Y,r:k,thick:.035,spokes:ot}).rotateX(Math.PI/2),lt);de.position.set(rt,pt,ft),de.userData.rate=Vt,de.userData.raxis=[0,0,1],tt(de,{layer:"core",from:xt(new C(0,0,-1)),dist:.4,seq:4,group:"gears",cols:3,name:"GEAR"},Q),_i.push(de)}),[[0,.33,.05,22,.1,v.anodized,1.2,"p_tg0"],[.12,.36,-.12,14,.065,v.chrome,-1.9,"p_tg1"],[-.13,.35,.14,14,.065,v.graphite,-1.9,"p_tg1"]].forEach(([k,Y,ot,rt,pt,ft,lt,Vt])=>{let Ht=Dt(n?.raw(Vt)||Mr({teeth:rt,r:pt,thick:.03}),ft);Ht.position.set(k,Y,ot),Ht.userData.rate=lt,tt(Ht,{layer:"core",from:xt(gi),dist:.35,seq:5,group:"gear-train",cols:3,name:"TRAIN GEAR"},Q)});let Fn=n?.raw("p_hose");for(let k=0;k<6;k++){let Y=k/6*fe+fe/12,ot;if(Fn)ot=hi(Fn.clone().rotateZ(k/6*fe),k%2?O:v.black);else{let rt=Y+fe/6,pt=[];for(let ft=0;ft<=8;ft++){let lt=ue(Y,rt,ft/8),Vt=.5+.06*Math.sin(Math.PI*ft/8);pt.push(new C(Vt*Math.cos(lt),Vt*Math.sin(lt),.06*Math.sin(Math.PI*ft/8)))}ot=hi(au(pt,.024,{ribs:30,depth:.2}),k%2?O:v.black)}tt(ot,{layer:"core",from:xt(new C(Math.cos(Y+.5),Math.sin(Y+.5),0)),dist:.35,seq:6,group:"hoses",cols:6,name:"HOSE"},Q)}let ui=[],Ss=new Qe(.42,.42,.04,64).rotateX(Math.PI/2),qi=n?.raw("p_turbGear")||Mr({teeth:56,r:.47,thick:.05,hole:.41}).rotateX(Math.PI/2),di=new zn(.435,.016,8,72),An=new Qe(.1,.1,.1,32).rotateX(Math.PI/2);for(let k of[1,-1]){let Y=k*100*Ut,ot=2*Ut,rt=new se;rt.add(Dt(Ss,dt,{cast:!1})),rt.add(Dt(qi,v.graphite)),rt.add(Dt(di,v.chrome)),rt.add(Dt(An,v.gunmetal)),rt.position.copy(q(Y,ot,.93)),rt.quaternion.setFromUnitVectors(Yr,Rn.localNormal(Y,ot)),rt.userData.rate=1.1*k,rt.userData.raxis=[0,0,1],tt(rt,{layer:"core",from:xt(Rn.localNormal(Y,ot)),dist:.5,seq:7,group:"turbines",cols:2,name:"TURBINE",keepDir:!0},H),ui.push(rt)}let na=[],zl=new yn(.16,32,16,0,fe,0,Math.PI/2),kl=new zn(.16,.022,10,36).rotateX(Math.PI/2);for(let k=0;k<4;k++){let Y=[-62,-34,34,62][k]*Ut,ot=-44*Ut,rt=new se;rt.add(Dt(zl,L)),rt.add(Dt(kl,v.chrome)),rt.position.copy(q(Y,ot,.95)),rt.quaternion.setFromUnitVectors(gi,Rn.localNormal(Y,ot)),tt(rt,{layer:"core",from:xt(Rn.localNormal(Y,ot)),dist:.4,seq:8,group:"bulbs",cols:4,name:"GLOW BULB",keepDir:!0},H),na.push(rt)}let yi=[],ia=tb(v);function sa(k,Y,ot,rt,pt,ft){let lt=Si(Y),Vt=new C(0,1,0);for(let Ht=0;Ht<k;Ht++){let{pos:de,normal:Yt}=rt(lt,Ht),oe=ot[0]+lt()*(ot[1]-ot[0]),te=Math.floor(lt()*ia.length),ae=[];te===1||te===3?ae.push(lt()):te===2?ae.push(lt(),lt(),lt()):(te===4||te===5)&&ae.push(lt());let ke=lt()*Math.PI*2,De=new se;De.quaternion.setFromUnitVectors(Vt,Yt.clone().normalize()),De.rotateY(ke),De.position.copy(de),De.userData.kind=te;let He=ft?De.position.clone().sub(hn.c).normalize().toArray():xt(De.position.clone().normalize());tt(De,{layer:"core",from:He,dist:.3,seq:9+Math.floor(Ht/15),group:`mech-${te}`,cols:12,name:"MECH",keepDir:ft},pt),yi.push(()=>{let Ne=0,ln=()=>ae[Ne++]??.5,bt=new Map;for(let[Ye,Ve]of ia[te](oe,ln))bt.has(Ve)||bt.set(Ve,[]),bt.get(Ve).push(Ye);let Be=[];for(let[Ye,Ve]of bt){let ye=Dt(cu(Ve),Ye);De.add(ye),Be.push(ye)}return Be})}}sa(150,31,[1.9,3.2],k=>{let Y=(k()*2-1)*118*Ut,ot=ue(-70,60,k())*Ut;return{pos:q(Y,ot,.84),normal:Rn.localNormal(Y,ot)}},H,!1),sa(140,41,[1.6,2.6],k=>{let Y=(k()*2-1)*105*Ut,ot=ue(-60,46,k())*Ut;return{pos:hn.point(Y,ot,.97),normal:hn.normal(Y,ot)}},N,!0);let ei=new se,Hl=0,ra=-8*Ut;ei.add(Dt(new Qe(.4,.4,.04,64),dt,{cast:!1})),ei.add(Dt(n?.raw("p_crownGear")||Mr({teeth:52,r:.45,thick:.05,hole:.4}),v.graphite)),ei.add(Dt(new zn(.415,.016,8,72).rotateX(Math.PI/2).translate(0,.025,0),v.chrome)),ei.position.copy(hn.point(Hl,ra,.97)),ei.quaternion.setFromUnitVectors(gi,hn.normal(Hl,ra)),ei.userData.rate=.7,tt(ei,{layer:"core",from:[0,1,0],dist:.5,seq:1,group:"crown",name:"CROWN DISC",keepDir:!0},N);let oa=1.03,Gl=(k,Y,ot)=>{let rt=k<0?"mask_L":"mask_R",pt=xe(rt,()=>Di((lt,Vt)=>Ll(ue(k,Y,lt),ue(-28,46,Vt)*Ut,oa),{u:[0,1,30],v:[0,1,22],thick:.085})),ft=hi(pt,E);return jt.push({mesh:ft,name:rt,k:1,f:1,center:ft.userData._center}),tt(ft,{layer:"shell",from:[Math.sign(k+Y)*.4,0,1],dist:.5,group:"mask",cols:2,name:ot,count:1},N),ft},Vl=Gl(-72*Ut,0,"FACE MASK L"),Wl=Gl(0,72*Ut,"FACE MASK R"),Ir=[];for(let k of[1,-1]){let Y=k>0?"headplate_R":"headplate_L",ot=xe(Y,()=>Di((Vt,Ht)=>{let de=ue(44,-64,Ht)*Ut,Yt=.15*Math.sqrt(Math.max(.05,1-Math.pow(Math.abs(2*Ht-1),8)));return hn.point(k*40*Ut+Vt*Yt,de,1.06)},{u:[-1,1,8],v:[0,1,30],thick:.05})),rt=hi(ot,E);jt.push({mesh:rt,name:Y,k:1,f:1,center:rt.userData._center}),tt(rt,{layer:"shell",from:[k*.4,1,0],dist:.45,group:"head-plates",cols:2,name:"HEAD PLATE"},N),rt.userData.hinge=hn.point(k*40*Ut,44*Ut,1.06).sub(rt.position),rt.userData.axis=new C(1,0,0),rt.userData.sign=1,Ir.push(rt);let pt=k>0?"headside_R":"headside_L",ft=xe(pt,()=>Di((Vt,Ht)=>hn.point(k*ue(58,96,Vt)*Ut,ue(4,-58,Ht)*Ut,1.05),{u:[0,1,10],v:[0,1,24],thick:.045})),lt=hi(ft,E);jt.push({mesh:lt,name:pt,k:1,f:1,center:lt.userData._center}),tt(lt,{layer:"shell",from:[k,.3,0],dist:.45,group:"head-plates",cols:2,name:"SIDE PLATE"},N),Ir.push(lt),lt.userData.hinge=hn.point(k*96*Ut,-27*Ut,1.05).sub(lt.position),lt.userData.axis=new C(0,0,1),lt.userData.sign=-k}let A=new yn(.03,12,8),G=new yn(.018,10,8),st=new yn(.012,10,8),j=[];ss.bands.phi.forEach((k,Y)=>{let ot=k*Ut,rt=(Y===0?ss.bands.wTop:ss.bands.w0)*Ut,pt=(Ht,de)=>{let Yt=ue(-76,64,de)*Ut,oe=rt*Math.sqrt(Math.max(.3,1-Math.pow(Math.abs(2*de-1),12)));return q(ot+Ht*oe,Yt,1)},ft=`band_${Y}`,lt=hi(xe(ft,()=>Di(pt,{u:[-1,1,8],v:[0,1,44],thick:.1})),E);jt.push({mesh:lt,name:ft,k:1,f:1,center:lt.userData._center});for(let Ht=0;Ht<3;Ht++){let de=.22+Ht*.28,Yt=pt(0,de).add(Rn.localNormal(ot,ue(-76,64,de)*Ut).multiplyScalar(.06)).sub(lt.position),oe=Dt(A,v.accent,{cast:!1});oe.position.copy(Yt),lt.add(oe)}let Vt=Rn.localNormal(ot,0);tt(lt,{layer:"shell",from:xt(Vt),dist:.5,seq:Y,group:"bands",cols:5,name:"ABDOMEN PLATE",count:4},H),lt.userData.hinge=pt(0,0).sub(lt.position),lt.userData.axis=new C().crossVectors(Yr,Vt).normalize(),lt.userData.out=Vt.clone(),lt.userData.k=Y,j.push(lt)});let Ft=[],Zt=[20,-20,60,-60,100,-100],Nt=new Qe(.29,.29,.03,48).rotateX(Math.PI/2),kt=n?.raw("p_portGear")||Mr({teeth:44,r:.33,thick:.04,hole:.29}).rotateX(Math.PI/2),ne=new zn(.3,.016,8,56),we=new Qe(.06,.06,.07,24).rotateX(Math.PI/2);Zt.forEach((k,Y)=>{let ot=k*Ut,rt=[];for(let ft=0;ft<=40;ft++)rt.push(q(ot,ue(-66,56,ft/40)*Ut,.8));let pt=Dt(hu(rt,.03,60,8),O,{cast:!1});if(tt(pt,{layer:"core",from:xt(Rn.localNormal(ot,0)),dist:.3,seq:12,group:"glow-strips",cols:6,name:"GLOW STRIP",keepDir:!0},H),Ft.push(pt),!(Math.abs(k)>90))for(let ft of[ct*Ut]){let lt=new se;lt.add(Dt(Nt,dt,{cast:!1})),lt.add(Dt(kt,v.graphite)),lt.add(Dt(ne,v.chrome)),lt.add(Dt(we,v.gunmetal)),lt.position.copy(q(ot,ft,.95)),lt.quaternion.setFromUnitVectors(Yr,Rn.localNormal(ot,ft)),lt.userData.rate=(Y%2?-1:1)*1.3,lt.userData.raxis=[0,0,1],tt(lt,{layer:"core",from:xt(Rn.localNormal(ot,ft)),dist:.35,seq:12,group:"glow-discs",cols:6,name:"REACTOR PORT",keepDir:!0},H)}});let Se={...v,chrome:new Re({color:"#d2d9dc",roughness:.3,metalness:1}),steel:new Re({color:"#aab3b8",roughness:.36,metalness:1}),gunmetal:new Re({color:"#2b3537",roughness:.4,metalness:.7}),graphite:new Re({color:"#111717",roughness:.45,metalness:.5}),black:new Re({color:"#050707",roughness:.5,metalness:.2})},Qt=[-50,-24,ct,30,52],ze=0;for(let k of Zt)for(let Y of Qt){let ot=Math.abs(k)>90;if(Y===ct||ot&&(Y===-50||Y===52))continue;let rt=k*Ut,pt=Y*Ut,ft=Rn.localNormal(rt,pt),lt=q(rt-15*Ut,pt).distanceTo(q(rt+15*Ut,pt))/2,Vt=q(rt,pt-13*Ut).distanceTo(q(rt,pt+13*Ut))/2,Ht=Vi(Math.min(lt,Vt)*1.3,.2,.52),de=xt(ft),Yt=ze,oe=k===20&&(Y===30||Y===52),te=(De,He)=>{let Ne=s?.kitDesc?.wins?.[String(Yt)],ln=[],bt,Be,Ye,Ve;if(Ne){let ye={chrome:Se.chrome,steel:Se.steel,graphite:Se.graphite,gunmetal:Se.gunmetal,black:Se.black,accent:Se.accent,anodized:Se.anodized,deep:Se.deep,pcb:Se.pcb,glow:O,glass:ut},en=Ne.children.map(Le=>du(Le,ye,s.kitGeos));for(let Le of en)De.add(Le);bt=Ne.parts.map(Le=>Sr(en,Le)).filter(Boolean),Be=Ne.spinners.map(Le=>({obj:Sr(en,Le.path),axis:Le.axis,rate:Le.rate})).filter(Le=>Le.obj),Ye=Ne.slides.map(Le=>({obj:Sr(en,Le.path),axis:Le.axis,travel:Le.travel})).filter(Le=>Le.obj),Ve=Ne.clear.map(Le=>Sr(en,Le)).filter(Boolean)}else{let ye=J0({M:Se,glow:O,glass:ut,radius:Ht,seed:301+Yt,depth:.28,density:1,detail:ot?.7:1});for(let en of[...ye.group.children])De.add(en);bt=ye.parts,Be=ye.spinners,Ye=ye.slides,Ve=ye.clear}bt.forEach(ye=>{tt(ye,{layer:"core",from:de,dist:.28,seq:1+Yt%8,group:`win-${ye.userData.kind||"stand"}`,cols:14,name:String(ye.userData.kind||"standoff").toUpperCase(),spinAmt:.6,noFlat:!0,keepDir:!0},De);let en=Ct.parts[Ct.parts.length-1];en.home.copy(ye.position),en.q0.copy(ye.quaternion),ye.traverse(Le=>{Le.isMesh&&(Le.receiveShadow=!1,ln.push(Le))})}),He&&(He.count=bt.length);for(let ye of Be)ye.obj&&mt.push({obj:ye.obj,ax:new C(...ye.axis),rate:ye.rate,rest:ye.obj.quaternion.clone()});for(let ye of Ye)ye.obj&&F.push({obj:ye.obj,ax:new C(...ye.axis),travel:ye.travel,rest:ye.obj.position.clone(),ph:F.length*1.7});return Xt.push(...Ve),ln},ae=new se;ae.name="mech-window",ae.position.copy(q(rt,pt,.965)),ae.quaternion.setFromUnitVectors(gi,ft),ae.rotateY(Yt*2.39),H.add(ae),Mt.add(ae,{layer:"core",from:de,dist:.3,group:"window-units",cols:12,seq:Yt%8,name:"MECH UNIT",count:1});let ke=Mt.parts[Mt.parts.length-1];oe?te(ae,ke):yi.push(()=>te(ae,ke)),ze++}let gn=new Re({color:"#000000",emissive:c.cyan,emissiveIntensity:1.1}),je=Dt(new yn(.42,32,20),gn,{cast:!1});tt(je,{layer:"core",from:xt(gi),dist:.4,seq:0,group:"engine",name:"REACTOR CORE",keepDir:!0},H);let $e=new Ii({color:new le(.004,.035,.045),transparent:!0,opacity:.96,depthWrite:!1}),Dn=Dt(new yn(1,48,32).scale(Rn.R.x*.84,Rn.R.y*.84,Rn.R.z*.84),$e,{cast:!1,receive:!1});H.add(Dn),Xt.push(Dn);let $t=Dt(new yn(1,32,24).scale(hn.R.x*.8,hn.R.y*.8,hn.R.z*.8).translate(hn.c.x,hn.c.y,hn.c.z),$e,{cast:!1,receive:!1});N.add($t),$t.visible=!1,Xt.push($t);let xn=a||new Vs(v.pal.glow,30,4.5,2);xn.color.set(v.pal.glow),xn.intensity=30,xn.distance=4.5,xn.decay=2,xn.position.set(0,0,0),H.add(xn);let Fe=l||new Vs(v.pal.glow,12,2.6,2);Fe.color.set(v.pal.glow),Fe.intensity=12,Fe.distance=2.6,Fe.decay=2,Fe.position.copy(hn.point(0,-8*Ut,.6)),N.add(Fe);let bs=hi(Di((k,Y)=>q(k*fe,ue(-90,-72,Y)*Ut,1.01),{u:[0,1,40],v:[0,1,6],thick:.05}),E);tt(bs,{layer:"shell",from:xt(new C(0,0,-1)),dist:.4,group:"caps",name:"TAIL CAP"},H);let Xn=hi(Di((k,Y)=>q(k*fe,ue(74,90,Y)*Ut,1),{u:[0,1,40],v:[0,1,6],thick:.05}),v.graphite);tt(Xn,{layer:"shell",from:[0,-.5,1],dist:.3,group:"caps",name:"WAIST CAP"},H);let Pr=ss.eyes,Ei=[],Es=T0(.016,.011,.026);Pr.forEach((k,Y)=>{let ot=k.a*Ut,rt=k.e*Ut,pt=Q0(ot,rt),ft=new se;ft.position.copy(Ll(ot,rt,oa)).addScaledVector(pt,.03),ft.quaternion.setFromUnitVectors(Yr,pt),N.add(ft);let lt=k.r,Vt=vs(`eb:${lt}`,()=>{let De=[[lt*.95,-.25*lt],[lt*1.1,-.25*lt],[lt*1.1,.1*lt],[lt*1.07,.24*lt],[lt*1,.27*lt],[lt*.97,.18*lt],[lt*.96,-.1*lt]].map(([He,Ne])=>new _t(He,Ne));return new zo(De,48).rotateX(Math.PI/2)}),Ht=Dt(Vt,v.chrome);tt(Ht,{layer:"eyes",from:pt.toArray(),dist:.4,seq:Y,group:"bezels",cols:4,name:"EYE BEZEL"},ft);let de=Dt(vs(`ec:${lt}`,()=>new yn(lt*.99,28,14,0,fe,Math.PI/2,Math.PI/2).rotateX(Math.PI/2).scale(1,1,.6)),v.black);tt(de,{layer:"eyes",from:pt.toArray(),dist:.3,seq:Y,group:"eye-cups",cols:4,name:"EYE CUP"},ft);let Yt=new se,oe=Dt(vs(`ei:${lt}`,()=>new Fo(lt*.96,48)),$,{cast:!1});oe.position.z=0;let te=Dt(vs(`el:${lt}`,()=>new yn(lt*.98,36,18,0,fe,0,Math.PI/2).rotateX(Math.PI/2).scale(1,1,.5)),It,{cast:!1}),ae=Dt(vs(`er:${lt}`,()=>new zn(lt*.7,lt*.022,8,48)),K,{cast:!1});ae.position.z=.06*lt;let ke=Dt(vs(`ep:${lt}`,()=>new yn(lt*.12,16,10)),K,{cast:!1});ke.position.z=lt*.42,Yt.add(oe,ae,te,ke),Yt.position.z=.08*lt,Yt.userData.layersZ=Yt.children.map(De=>De.position.z),tt(Yt,{layer:"eyes",from:pt.toArray(),dist:.45,seq:8+Y,group:"eyeballs",cols:4,name:"EYEBALL",count:4},ft),Xt.push(te);for(let De of[-1,1]){let He=Dt(Es,v.chrome);He.position.set(De*lt*.73,lt*.73,.25*lt),He.quaternion.setFromUnitVectors(gi,Yr),tt(He,{layer:"eyes",from:pt.toArray(),dist:.2,spin:3,seq:16+Y,group:"eye-screws",cols:16,name:"EYE SCREW"},ft)}Ei.push({anchor:ft,ball:Yt,base:ft.position.clone(),n:pt,k:Y,R:lt})});let Xe=-30*Ut,dn=new se;dn.position.copy(Ll(0,Xe,.93)),dn.quaternion.setFromUnitVectors(Yr,Q0(0,Xe)),N.add(dn);let Ti=Dt(new yn(1,40,24).scale(.66,.36,.34),v.black);tt(Ti,{layer:"frame",from:[0,-.6,1],dist:.4,group:"jaw",name:"JAW"},dn);for(let k=0;k<5;k++){let Y=.17-k*.08,ot=.92*Math.sqrt(Math.max(.1,1-(Y/.36)**2)),rt=Dt(new Uo(.026,ot,4,14).rotateZ(Math.PI/2),k%2?v.graphite:v.gunmetal);if(rt.position.set(0,Y,.3*Math.sqrt(Math.max(.05,1-(Y/.36)**2))+.012),tt(rt,{layer:"frame",from:[0,-.4,1],dist:.35,seq:k,group:"jaw-ribs",cols:5,name:"JAW RIB"},dn),k<4){let pt=Y-.04,ft=.8*Math.sqrt(Math.max(.1,1-(pt/.36)**2)),lt=Dt(new ks(ft,.016,.012),O,{cast:!1});lt.position.set(0,pt,.3*Math.sqrt(Math.max(.05,1-(pt/.36)**2))-.006),tt(lt,{layer:"core",from:[0,-.4,1],dist:.3,seq:13,group:"jaw-lights",cols:4,name:"JAW LIGHT",keepDir:!0},dn)}}let fn=[],Nn=lu([[0,0,0],[0,-.15,.05],[0,-.3,.02]],.06,.006,20,12),Yi=new yn(.016,10,8).translate(0,-.3,.02),Xl=Yf(.07,-.02,.04,2);for(let k of[1,-1]){let Y=new se;Y.add(Dt(Nn,v.black)),Y.add(Dt(Yi,O,{cast:!1})),Y.add(Dt(Xl,v.gunmetal)),Y.position.set(k*.15,-.12,.26),tt(Y,{layer:"palps",from:[k*.2,-1,.6],dist:.3,group:"fangs",cols:2,name:"FANG",count:3},dn),fn.push(Y)}let on=ss.palp,zu=k=>on.r0+on.r*Math.sqrt(Math.sin(Math.PI*(.15+.85*k)))*(1-.6*k),bg=k=>.075*(1-.45*k),ql=[],Eg=lu([[0,0,0],[0,-.12,.035],[0,-.25,.1]],.055,.004,20,12),Tg=n?.raw("p_palpRib")||Yf(.075,-on.len+.06,-.06,11),wg=new Qe(.018,.018,on.len*.8,10).translate(0,-on.len*.45,-.05),op=0;for(let k of[1,-1]){let Y=new se;Y.position.copy(Ll(k*on.a*Ut,on.e*Ut,on.k)),Y.quaternion.setFromUnitVectors(new C(0,-1,0),new C(k*on.out,-on.down,on.fwd).normalize()),Y.scale.setScalar(on.scale),N.add(Y);let ot=new se;ot.add(Dt(vs("ps0",()=>new yn(.085,20,14)),v.gunmetal)),ot.add(Dt(vs("pt0",()=>new zn(.075,.016,10,28).rotateX(Math.PI/2).translate(0,-.04,0)),v.chrome)),tt(ot,{layer:"palps",from:[k*.3,-.4,1],dist:.3,group:"palp-joints",cols:2,name:"PALP JOINT",count:2},Y);let rt=new se;rt.add(Dt(Tg,v.black)),rt.add(Dt(wg,O,{cast:!1})),tt(rt,{layer:"palps",from:[k*.3,-.6,1],dist:.35,group:"palp-cores",cols:2,name:"PALP CORE",count:10},Y);let pt=hi(xe("palp_hood",()=>Di((Yt,oe)=>{let te=-.04-on.len*oe,ae=zu(oe),ke=Math.PI/2+Yt*on.wrap;return new C(ae*Math.cos(ke),te,ae*Math.sin(ke)+.04*oe)},{u:[-1,1,22],v:[0,1,26],thick:on.thick})),E);jt.push({mesh:pt,name:"palp_hood",k:1,f:1,center:pt.userData._center});for(let[Yt,oe]of[[.22,-.5],[.22,.5],[.5,0],[.75,-.35],[.75,.35]]){let te=Dt(st,v.accent,{cast:!1}),ae=Math.PI/2+oe*on.wrap,ke=zu(Yt)+on.thick*.6;te.position.set(ke*Math.cos(ae),-.04-on.len*Yt,ke*Math.sin(ae)+.04*Yt).sub(pt.position),pt.add(te)}tt(pt,{layer:"palps",from:[k*.3,-.2,1],dist:.4,group:"palp-hoods",cols:2,name:"PALP HOOD",count:6},Y);let ft=[],lt=Si(60+k);for(let Yt=0;Yt<on.hairs;Yt++){let oe=.08+.86*lt(),te=lt()*fe,ae=Math.cos(te-Math.PI/2)>Math.cos(on.wrap*.8);if(ae)continue;let ke=bg(oe)+.02,De=new C(ke*Math.cos(te),-.04-on.len*oe,ke*Math.sin(te)+(ae?.04*oe:0)),He=new C(Math.cos(te),-.6-.35*lt(),Math.sin(te)).normalize(),Ne=(on.hairLen[0]+(on.hairLen[1]-on.hairLen[0])*lt())*(ae?.75:1.15)*(.7+.45*Math.sin(Math.PI*Math.min(1,oe*1.1)));ft.push({p:De,dir:He,len:Ne,ph:3*oe+lt()})}let Vt=new se;Vt.add(rg(Pt,ft,new C(0,-1,0),on.hairR)),tt(Vt,{layer:"palps",from:[k*.3,-.6,1],dist:.4,group:"palp-tufts",cols:2,name:"BRISTLE TUFT",count:on.hairs},Y),Xt.push(Vt.children[0]);let Ht=Dt(Eg,D);Ht.position.set(0,-.04-on.len+.02,zu(1)+.02),tt(Ht,{layer:"claws",from:[k*.2,-1,.5],dist:.3,group:"palp-claws",cols:2,name:"PALP CLAW"},Y);let de=s?.palpSupports?.[op]||new Float32Array([0,-.5,0]);ql.push({anchor:Y,base:Y.quaternion.clone(),s:k,support:de}),op++}let Yl=new se;Yl.add(Dt(new yn(1,44,20).scale(1.52,.36,1.62).translate(0,-.5,.78),v.black));for(let[k,Y]of[[1,-.27],[.72,-.24]])Yl.add(Dt(new zn(k,.022,8,56).rotateX(Math.PI/2).scale(1.45,1,1.5).translate(0,Y,.78),v.chrome));Yl.add(Dt(new zn(.86,.012,8,56).rotateX(Math.PI/2).scale(1.45,1,1.5).translate(0,-.25,.78),O,{cast:!1})),tt(Yl,{layer:"frame",from:[0,-1,.2],dist:.45,group:"sternum",name:"STERNUM",count:4},N);let Qr=[],Zl=[],ub={M:v,glow:O,glass:ut},ku=[],jr=(k,Y,ot,rt=1)=>{let pt=n&&n.get(k);return pt?((ot!==1||rt!==1)&&pt.scale(rt,ot,rt),pt):Y()},Hu=0;for(let k=0;k<4;k++)for(let Y of[1,-1]){let ot=$1[k],rt=Y>0?"L":"R",pt=J1[k],ft=rn.thick*pt,lt=new C(Y*Hf[k][0],Hf[k][1],Hf[k][2]),Vt=ot.foot[rt],Ht=new C(Vt[0],U,Vt[1]),de=Ht.clone().sub(lt).setY(0).normalize(),Yt=Vg(lt,Ht,ot.bend[rt]),oe=rn.lf*Yt,te=rn.lt*Yt,ae=rn.ls*(.6+.4*Yt),ke=new se;ke.position.copy(lt),ke.rotation.y=Math.atan2(-de.z,de.x),N.add(ke);let De=new se;ke.add(De);let He=new se;He.position.y=rn.lc,De.add(He);let Ne=new se;Ne.position.y=oe,He.add(Ne);let ln=new se;ln.position.y=te,Ne.add(ln);let bt={i:k,s:Y,hip:lt,out:de,legRoot:ke,coxa:De,femur:He,tibia:Ne,tarsus:ln,rest:Ht.clone(),pieces:[],len:{lc:rn.lc,lf:oe,lt:te,ls:ae}};Qr.push(bt),Gu(bt,Ht),ke.updateWorldMatrix(!0,!0);let Be=new C(de.x,.25,de.z).normalize(),Ye=0,Ve=(tn,wi,so)=>{let fa=gi.clone().applyQuaternion(wi.getWorldQuaternion(new Ke)),pa=Be.clone().addScaledVector(fa,.55).normalize();return tn.userData.order=Ye,tt(tn,{...so,from:pa.toArray(),xdist:(so.xdist??.9)+.16*Ye,seq:Ye,group:so.group,cols:so.cols??8},wi),bt.pieces.push(tn),Ye++,tn},ye=100+k*10,en=s.kitDesc.legs[Hu],Le={chrome:v.chrome,steel:v.steel,graphite:v.graphite,gunmetal:v.gunmetal,black:v.black,accent:v.accent,anodized:v.anodized,deep:v.deep,pcb:v.pcb,glow:O,glass:ut},Bn=en.pieces.map(tn=>du(tn.tree,Le,s.kitGeos)),Ze={pieces:en.pieces.map((tn,wi)=>({bone:tn.bone,name:tn.name,obj:Bn[wi]})),spinners:en.spinners.map(tn=>{let wi=Sr(Bn,tn.path);return{obj:wi,axis:tn.axis,rate:tn.rate,rest:wi.quaternion.clone(),ax:new C(...tn.axis)}}),slides:en.slides.map(tn=>{let wi=Sr(Bn,tn.path);return{obj:wi,axis:tn.axis,travel:tn.travel,rest:wi.position.clone(),ax:new C(...tn.axis)}}),clear:en.clear.map(tn=>Sr(Bn,tn)).filter(Boolean)},cs={coxa:He,femur:He,tibia:Ne,tarsus:ln},tx={"HIP JOINT":"hip-joints","FEMUR MECHANISM":"femur-mech","KNEE JOINT":"knee-joints","TIBIA MECHANISM":"tibia-mech","GLASS RAM":"glass-tubes",ANKLE:"ankles",NECK:"ankles"};for(let tn of Ze.pieces)Ve(tn.obj,cs[tn.bone],{layer:"legs",name:tn.name,group:tx[tn.name],count:Math.max(1,Math.round((tn.obj.userData.meshes||2)/2))});ku.push(Ze),Xt.push(...Ze.clear);let Kl=hi(jr("coxa_shell",()=>Pl(.04,rn.lc+.04,.177*ft,.167*ft,140*Ut,.034),1,pt),E);jt.push({mesh:Kl,name:"coxa_shell",k:1,f:pt,center:Kl.userData._center}),aa(Kl,.04,rn.lc+.04,.177*ft,.167*ft,[.5],0,.6),Ve(Kl,De,{layer:"legs",name:"COXA PLATE",group:"coxa-plates",count:3});for(let[tn,wi,so,fa,pa]of[["femur_shell_a",.04,.47,.2,.183],["femur_shell_b",.53,.93,.181,.165]]){let Qu=wi*oe,ju=so*oe,ro=hi(jr(tn,()=>Pl(Qu,ju,.92*fa*ft,.92*pa*ft,118*Ut,.042,20,16,.1),Yt,pt),E);jt.push({mesh:ro,name:tn,k:Yt,f:pt,center:ro.userData._center}),aa(ro,Qu,ju,.92*fa*ft,.92*pa*ft,[.3,.75],.1,.55),ro.add($l(ro,Qu+.03,ju-.03,.92*fa*ft,.92*pa*ft,118*Ut,60,.14,.26,ye+(wi>.5?7:0),.1)),Ve(ro,He,{layer:"legs",name:"FEMUR SHELL",group:"femur-shells",count:64})}let Wu=.08*te,Xu=.29*te,eo=hi(jr("tibia_top",()=>Pl(Wu,Xu,.17*ft,.161*ft,128*Ut,.038),Yt,pt),E);jt.push({mesh:eo,name:"tibia_top",k:Yt,f:pt,center:eo.userData._center}),aa(eo,Wu,Xu,.17*ft,.161*ft,[.5],0,.6),eo.add($l(eo,Wu+.02,Xu-.02,.17*ft,.161*ft,128*Ut,30,.12,.22,ye+1)),Ve(eo,Ne,{layer:"legs",name:"TIBIA PLATE",group:"tibia-plates",count:32});let ex=.31*te,nx=.68*te,qu=new se;qu.add(ap(ex+.06,nx-.06,.125*ft,.125*ft,250*Ut,56,.12,.2,ye+2)),Xt.push(qu.children[0]),Ve(qu,Ne,{layer:"legs",name:"BRISTLE STRIP",group:"bristle-strips",count:70});let Yu=.71*te,Zu=te,no=hi(jr("tibia_cuff",()=>Pl(Yu,Zu,.163*ft,.144*ft,128*Ut,.038,24,16,.06),Yt,pt),E);jt.push({mesh:no,name:"tibia_cuff",k:Yt,f:pt,center:no.userData._center}),aa(no,Yu,Zu,.163*ft,.144*ft,[.3,.7],.06,.6),no.add($l(no,Yu+.02,Zu-.03,.163*ft,.144*ft,128*Ut,40,.14,.24,ye+3,.06)),Ve(no,Ne,{layer:"legs",name:"TIBIA CUFF",group:"tibia-cuffs",count:44});let $u=.1*ae,Ju=.38*ae,io=hi(jr("tarsus_cuff",()=>Pl($u,Ju,.133*ft,.116*ft,170*Ut,.032),ae/rn.ls,pt),E);jt.push({mesh:io,name:"tarsus_cuff",k:ae/rn.ls,f:pt,center:io.userData._center}),aa(io,$u,Ju,.133*ft,.116*ft,[.5]),io.add($l(io,$u+.02,Ju-.02,.133*ft,.116*ft,170*Ut,28,.1,.18,ye+4)),Ve(io,ln,{layer:"legs",name:"TARSUS CUFF",group:"tarsus-cuffs",count:30});let up=.5*ae,Ku=ae-up,Nr=Dt(jr("claw",()=>lu([[0,0,0],[.01,Ku*.45,0],[.045,Ku,0]],.1*ft,.004,32,18),ae/rn.ls,pt),D);Nr.position.y=up,jt.push({mesh:Nr,name:"claw",k:ae/rn.ls,f:pt,center:null});let da=new fs(new Fs({map:Kt,color:new le(2.4,3.2,3.4),blending:ps,depthWrite:!1,transparent:!0}));da.position.set(.04,Ku-.05,0),da.scale.setScalar(.08),Nr.add(da),Xt.push(da),Zl.push({sp:da,ph:gt()*fe,w:.17+.09*gt()}),Ve(Nr,ln,{layer:"claws",name:"CLAW",group:"claws",cols:8,xdist:1.2}),Nr.updateMatrix(),bt.blade=Nr,bt.bladeHome=Nr.matrix.clone(),bt.bladeSupport=s?.clawSupports?.[Hu]||null,Hu++}function aa(k,Y,ot,rt,pt,ft,lt=0,Vt=.7){for(let Ht of ft)for(let de of[-Vt,Vt]){let Yt=Math.PI+de*1.6,oe=ue(rt,pt,Ht)*(1+lt*Math.sin(Math.PI*Ht))+.034,te=Dt(G,v.accent,{cast:!1});te.position.set(oe*Math.cos(Yt),ue(Y,ot,Ht),oe*Math.sin(Yt)).sub(k.position),k.add(te)}}function ap(k,Y,ot,rt,pt,ft,lt,Vt,Ht,de=0){let Yt=Si(Ht),oe=[],te=Math.round(ft*.69);for(let ae=0;ae<te;ae++){let ke=(ae+Yt())/te,De=Yt()<.7,He=De?(Yt()<.5?-1:1)*(.8+.18*Yt()):(Yt()*2-1)*.9,Ne=Math.PI+He*pt/2,ln=ue(ot,rt,ke)*(1+de*Math.sin(Math.PI*ke))+.03,bt=new C(ln*Math.cos(Ne),ue(k,Y,ke),ln*Math.sin(Ne)),Be=new C(Math.cos(Ne),0,Math.sin(Ne)),Ye=(38+18*Yt())*Ut,Ve=Be.multiplyScalar(Math.cos(Ye)).addScaledVector(gi,Math.sin(Ye)).normalize();oe.push({p:bt,dir:Ve,len:ue(lt,Vt,Yt())*(De?1:.6),ph:9*bt.y+Yt()*.8})}return rg(wt,oe,gi,.015)}function $l(k,Y,ot,rt,pt,ft,lt,Vt,Ht,de,Yt=0){let oe=ap(Y,ot,rt,pt,ft,lt,Vt,Ht,de,Yt);return oe.position.copy(k.position).negate(),Xt.push(oe),oe}let la=new se;la.position.copy(Rn.point(0,-52*Ut,.96)).add(new C(0,-.05,0)),la.rotation.y=K1;let Lr=new se;la.add(Lr),ht.add(la);let ca=new se;ca.add(Dt(new Qe(.29,.32,.28,36).rotateX(Math.PI/2),v.gunmetal)),ca.add(Dt(new zn(.31,.045,10,44),v.graphite)),ca.add(Dt(new Qe(.14,.14,.3,24).rotateX(Math.PI/2),O,{cast:!1}));let lp=Dt(n?.raw("p_hubGear")||Mr({teeth:32,r:.39,thick:.05,hole:.31}).rotateX(Math.PI/2),v.graphite);lp.position.z=-.08,ca.add(lp),tt(ca,{layer:"fan",from:[0,1,-.4],dist:.4,group:"fan-hub",name:"FAN HUB",spinAmt:.4,count:4},Lr);let ha=new se;ha.add(Dt(new Fo(1.15*Ui,56,-.45,Math.PI+.9).translate(0,0,-.16),v.graphite,{cast:!1})),ha.add(Dt(new Ka(1.1*Ui,1.17*Ui,56,1,-.45,Math.PI+.9).translate(0,0,-.15),v.black,{cast:!1}));let Ag=new yn(.07,14,10);for(let k=0;k<9;k++){let Y=k/8*Math.PI,ot=Dt(Ag,L,{cast:!1});ot.position.set(.78*Ui*Math.cos(Y),.78*Ui*Math.sin(Y),-.12),ha.add(ot)}tt(ha,{layer:"fan",from:[0,1,-.5],dist:.35,group:"fan-hub",name:"FAN BASE",count:10},Lr);let cp=ha,ua=[],Rg=new yn(.09,18,14),Cg=new Qe(.05,.05,.12,14).translate(0,-.08,0),Ig=qf(.21,.13,-40*Ut,220*Ut,.12,0),Pg=qf(.26,.16,-4*Ut,184*Ut,.07,.05),Lg=new yn(.045,14,10).translate(0,-.03,.02),Dg=new yn(.25,28,14,0,fe,0,Math.PI/2).rotateX(Math.PI/2).scale(1,1.2,.45),Ng=new zn(.25,.016,8,40).scale(1,1.2,1),Ug=new Qe(ce,ce,.04,52).rotateX(Math.PI/2),Fg=new zn(ce*1.01,.03,10,52),Bg=qf(ce*1.26,ce*1.05,0*Ut,180*Ut,.08,.05),Og=new Qe(.055,.055,.035,16),zg=Yf(.05,0,.06,2),kg=Xf(-.07),Hg=Xf(-.06),Gg=Xf(-.05);for(let k=0;k<Il;k++){let Y=ue(-wu,wu,k/(Il-1)),ot=Ui*(1.98+.42*Math.pow(Math.max(0,Math.cos(Y*.92)),1.2))*(k%2?.8:1.06),rt=new se;rt.rotation.z=-Y,Lr.add(rt),rt.updateWorldMatrix(!0,!1);let ft=new C(Math.sin(Y),Math.cos(Y),0).applyAxisAngle(new C(1,0,0),-Vf).clone().add(new C(0,0,.35)).normalize().toArray(),lt=k%2?-.03:0,Vt=new se;if(Vt.add(Dt(Rg,v.chrome)),Vt.add(Dt(Cg,v.gunmetal)),k%2===0){let He=Dt(Ig,R);He.position.set(0,.2,.04),Vt.add(He)}let Ht=Dt(A,v.accent,{cast:!1});Ht.position.set(0,.36,.11),Vt.add(Ht),Vt.position.y=.42,tt(Vt,{layer:"fan",from:ft,dist:.3,seq:0,group:"fan-joints",cols:13,name:"SPOKE JOINT",count:3},rt);let de=new se,Yt=.075+lt,oe=ot*.96*.8-.1;de.add(Dt(new Qe(.034,.042,oe,14).translate(0,.32+oe/2,Yt),v.graphite)),de.add(Dt(new Qe(.052,.058,.26*ot,16).translate(0,.42+.13*ot,Yt),v.gunmetal));for(let He of[.36,.55,.74]){let Ne=Dt(Og,v.chrome);Ne.position.set(0,.32+He*oe,Yt),de.add(Ne);let ln=Dt(zg,v.black);ln.position.set(0,.32+He*oe+.03,Yt),de.add(ln)}tt(de,{layer:"fan",from:ft,dist:.4,seq:1,group:"fan-spokes",cols:13,name:"SPOKE",count:3},rt);let te=Dt(kg,Tt,{cast:!1});te.scale.set(.9*Ui,ot*.96,.9*Ui),te.position.set(0,.34,-.06+lt),te.renderOrder=1,tt(te,{layer:"fan",from:ft,dist:.5,seq:2,group:"fan-feathers",cols:13,name:"FEATHER",spinAmt:.25},rt),Xt.push(te);let ae=Dt(Hg,ee,{cast:!1});ae.scale.set(.68*Ui,ot*.58,.68*Ui),ae.position.set(0,.32,.03+lt),ae.renderOrder=2,tt(ae,{layer:"fan",from:ft,dist:.45,seq:3,group:"fan-middle",cols:13,name:"MID FEATHER",spinAmt:.25},rt),Xt.push(ae);let ke=new se;if(ke.add(Dt(Pg,R)),ke.add(Dt(Lg,O,{cast:!1})),ke.position.set(0,.32+ot*.58-.24,.1+lt),tt(ke,{layer:"fan",from:ft,dist:.45,seq:5,group:"fan-crescents",cols:13,name:"CRESCENT",count:2},rt),k<Il-1&&k>0&&k<Il-2){let He=ue(-wu,wu,(k+.5)/(Il-1)),Ne=new se;Ne.rotation.z=-(He-Y);let ln=Dt(Dg,et,{cast:!1});ln.position.set(0,.3+.27*ot,0),Ne.add(ln);let bt=Dt(Ng,O,{cast:!1});bt.position.copy(ln.position),Ne.add(bt),tt(Ne,{layer:"fan",from:ft,dist:.4,seq:4,group:"fan-domes",cols:10,name:"GLASS DOME",count:2,spinAmt:.25},rt)}let De=null;if(k%2===0){De=new se,De.add(Dt(Ug,J,{cast:!1})),De.add(Dt(Fg,v.chrome));let He=Dt(Bg,R);He.position.z=.012,De.add(He),De.position.set(0,.34+ot*.96*.76,.06+lt),tt(De,{layer:"fan",from:ft,dist:.55,seq:7,group:"eye-spots",cols:7,name:"EYE SPOT",count:3},rt)}ua.push({spoke:rt,g0:Y,L:ot,spot:De,spotR:ce})}for(let k of[1,-1])Q1.forEach((Y,ot)=>{let rt=k*Y*Ut,pt=Ui*(1.25-.14*ot),ft=new se;ft.rotation.z=-rt,Lr.add(ft);let Vt=new C(Math.sin(rt),Math.cos(rt),0).applyAxisAngle(new C(1,0,0),-Vf).clone().add(new C(0,0,.35)).normalize().toArray(),Ht=Dt(Gg,at,{cast:!1});Ht.scale.set(.82*Ui,pt,.82*Ui),Ht.position.set(0,.3,-.1-.02*ot),Ht.renderOrder=0,tt(Ht,{layer:"fan",from:Vt,dist:.45,seq:2,group:"fan-lobes",cols:6,name:"FROSTED LOBE",spinAmt:.25},ft),Xt.push(Ht);let de=Dt(new Qe(.03,.04,pt*.8,12).translate(0,.3+pt*.4,-.02),R);tt(de,{layer:"fan",from:Vt,dist:.4,seq:1,group:"fan-spokes",cols:13,name:"LOBE RIB"},ft),ua.push({spoke:ft,g0:rt,L:pt,spot:null,spotR:ce})});function Vg(k,Y,ot){let rt=Math.hypot(Y.x-k.x,Y.z-k.z),pt=Y.y-k.y,ft=Ht=>{let de=rn.ls*(.6+.4*Ht),Yt=rt-de*Math.cos(rn.tht)-rn.lc*Math.cos(rn.thc),oe=pt-de*Math.sin(rn.tht)-rn.lc*Math.sin(rn.thc);return Math.hypot(Yt,oe)-ot*(rn.lf+rn.lt)*Ht},lt=.5,Vt=3.5;for(let Ht=0;Ht<40;Ht++){let de=(lt+Vt)/2;ft(de)>0?lt=de:Vt=de}return(lt+Vt)/2}function Gu(k,Y){let ot=k.len,rt=Y.x-k.hip.x,pt=Y.z-k.hip.z;k.legRoot.rotation.y=Math.atan2(-pt,rt);let ft=Math.hypot(rt,pt),lt=Y.y-k.hip.y,Vt=ot.lc*Math.cos(rn.thc),Ht=ot.lc*Math.sin(rn.thc),de=ft-ot.ls*Math.cos(rn.tht),Yt=lt-ot.ls*Math.sin(rn.tht),oe=de-Vt,te=Yt-Ht,ae=Math.hypot(oe,te),ke=ot.lf+ot.lt-.001;ae>ke&&(oe*=ke/ae,te*=ke/ae,ae=ke);let De=Math.atan2(te,oe),He=Vi((ot.lf*ot.lf+ae*ae-ot.lt*ot.lt)/(2*ot.lf*ae),-1,1),Ne=De+Math.acos(He),ln=Vt+ot.lf*Math.cos(Ne),bt=Ht+ot.lf*Math.sin(Ne),Be=Math.atan2(Ht+te-bt,Vt+oe-ln);k.coxa.rotation.z=rn.thc-Math.PI/2,k.femur.rotation.z=Ne-rn.thc,k.tibia.rotation.z=Be-Ne,k.tarsus.rotation.z=rn.tht-Be}let Wg=Pr.map((k,Y)=>{let ot=Si(500+Y),rt=[],pt=-2;for(;pt<70;)rt.push({t:pt,yaw:(ot()*2-1)*.5,pitch:(ot()*2-1)*.32}),pt+=.45+ot()*1.2;return rt}),Xg=(k,Y)=>{let ot=Wg[k],rt=(Y%60+60)%60,pt=0;for(;pt<ot.length-1&&ot[pt+1].t<=rt;)pt++;let ft=ot[Math.max(0,pt-1)],lt=ot[pt],Vt=vr(Vi((rt-lt.t)/.12));return{yaw:ue(ft.yaw,lt.yaw,Vt),pitch:ue(ft.pitch,lt.pitch,Vt)}};Ct.freeze();let Ts=new Ke,Jl=new Qi,qg=new he,Vu=new he,Yg=new he,to=new C,ls=new C,Zg=new C(0,t,0),hp=({t:k=0,turn:Y=0,life:ot=0,power:rt=1,glow:pt=.5,eyes:ft=.8,eye:lt=0,shell:Vt=0,leg:Ht=0,legIndex:de=1,apart:Yt=0,spinT:oe=0,dance:te=0,fan:ae=1,sink:ke=0,rootInv:De=null}={})=>{O.emissiveIntensity=rt*(2+1*Math.max(pt,.7*Vt)),W.emissiveIntensity=rt*(1.6+.8*pt),K.emissiveIntensity=.2*rt+4*ft,$.emissiveIntensity=.1+1.1*ft,J.emissiveIntensity=rt*(1.2+1.3*pt+.8*te),dt.emissiveIntensity=rt*(.6+1*pt+.6*Vt),L.emissiveIntensity=B.emissiveIntensity=rt*(.4+1.1*pt),ut.emissiveIntensity=nt.emissiveIntensity=z.emissiveIntensity=.12+rt*(.4+.25*pt),Tt.emissiveIntensity=Tt._hiRef.emissiveIntensity=.15+rt*(.6+.2*te),ee.emissiveIntensity=ee._hiRef.emissiveIntensity=.15+rt*(.65+.2*te),pe.emissiveIntensity=pe._hiRef.emissiveIntensity=.08+rt*(.35+.25*te),wt.emissiveIntensity=St.emissiveIntensity=.04+.1*rt,Pt.emissiveIntensity=Lt.emissiveIntensity=.12+.3*rt,Au.uTime.value=k,Au.uAmp.value=.012+.03*ot+.05*te+.03*Ht;let He=0;Zl.forEach(bt=>{let Be=Math.pow(Math.max(0,Math.sin(fe*bt.w*k+bt.ph)),70)*rt,Ye=Math.pow(Math.max(0,Math.sin(fe*(bt.w*.5)*k+bt.ph*1.7)),12)*.25*rt,Ve=Math.max(Be,Ye);bt.sp.scale.setScalar(.04+.42*Ve),bt.sp.material.rotation=.6*k+bt.ph,bt.sp.material.opacity=Math.min(1,.15+1.2*Ve)*(1-Yt*.5),He=Math.max(He,Be)}),D.emissiveIntensity=b.emissiveIntensity=.15+.35*rt+.6*He,De&&qg.copy(De),N.updateWorldMatrix(!0,!1),Vu.copy(N.matrixWorld).invert();for(let bt of Qr){ls.copy(bt.rest).applyAxisAngle(gi,Y*Ut).add(Zg);let Be=.35*ke;if(ls.addScaledVector(bt.out,Be),bt.i===2){let Ze=te*(1.15+.25*Math.sin(fe*1.4*k+(bt.s>0?0:Math.PI)));ls.y+=Ze,ls.addScaledVector(bt.out,-.35*te)}if(bt.i===0){let Ze=(k*.55+(bt.s>0?0:.5))%1,cs=ot*(Ze<.16?Math.sin(Math.PI*Ze/.16):0);ls.y+=.22*cs,ls.addScaledVector(bt.out,.08*cs)}bt.i===de&&bt.s>0&&(ls.y+=.9*Ht,ls.addScaledVector(bt.out,.25*Ht));let Ye=ls.y,Ve=ls.applyMatrix4(Vu);Gu(bt,Ve),bt.tarsus.updateWorldMatrix(!0,!1);let ye=Yg.multiplyMatrices(bt.tarsus.matrixWorld,bt.bladeHome).elements,en=1/0,Le=bt.bladeSupport;if(Le)for(let Ze=0;Ze<Le.length;Ze+=3)en=Math.min(en,ye[1]*Le[Ze]+ye[5]*Le[Ze+1]+ye[9]*Le[Ze+2]+ye[13]);else{let Ze=bt.blade.geometry.attributes.position;for(let cs=0;cs<Ze.count;cs++)en=Math.min(en,ye[1]*Ze.getX(cs)+ye[5]*Ze.getY(cs)+ye[9]*Ze.getZ(cs)+ye[13])}let Bn=Ye-en;if(Math.abs(Bn)<.06){let Ze=Vu.elements;Ve.x+=Ze[4]*Bn,Ve.y+=Ze[5]*Bn,Ve.z+=Ze[6]*Bn,Gu(bt,Ve)}}for(let bt of Qr){let Be=bt.i===de&&bt.s>0?Ht:0;if(!(Be<=0))for(let Ye of bt.pieces)Ye.position.y+=.07*Ye.userData.order*Be}let Ne=te*Math.sin(fe*.7*k);Lr.rotation.set(-Vf-.25*(1-ae)+.12*te*Math.sin(fe*1.4*k),.32*Ne,0),cp.scale.set(.12+.88*ae,.12+.88*ae,1),ua.forEach((bt,Be)=>{let Ye=ot*.025*Math.sin(fe*.6*k+Be*.5)+te*.05*Math.sin(fe*2.1*k+Be*.7);bt.spoke.rotation.z=-(bt.g0*(.08+.92*ae)+Ye)}),Ei.forEach((bt,Be)=>{let Ye=Xg(Be,k+Be*3.7),Ve=Math.max(ot,.3)*(1+.6*lt);Jl.set(-Ye.pitch*Ve,Ye.yaw*Ve,0),bt.ball.quaternion.multiply(Ts.setFromEuler(Jl)),bt.anchor.position.copy(bt.base).addScaledVector(bt.n,.32*lt*(Be<2?1:.75));let ye=[0,.05,.2,.3];bt.ball.children.forEach((Le,Bn)=>{Le.position.z=bt.ball.userData.layersZ[Bn]+(ye[Bn]??0)*lt*(bt.R/.165)});let en=1+.07*Math.sin(fe*.9*k+Be)*ot;bt.ball.children[0].scale.setScalar(en)}),Vl.position.x-=.28*lt,Wl.position.x+=.28*lt,j.forEach(bt=>{let Be=bt.userData.k,Ye=Oe(Vt,.03*Be,.7+.03*Be);Ye<1e-4||(Ts.setFromAxisAngle(bt.userData.axis,1.05*Ye),to.copy(bt.userData.hinge),bt.position.add(to).sub(to.clone().applyQuaternion(Ts)),bt.quaternion.premultiply(Ts),bt.position.addScaledVector(bt.userData.out,.1*Ye))}),xn.intensity=rt*(8+5*pt+22*Vt)*(1-.5*Yt),Fe.intensity=rt*(2+2*pt);let ln=rt*(1-Oe(Vt,.05,.5))*(1-Oe(Yt,0,.25));if($e.opacity=.92*ln,Dn.visible=ln>.01,$e.color.setRGB(.004,.035*(.85+.3*pt),.045*(.85+.3*pt)),je.scale.setScalar(1+.06*Math.sin(fe*1.1*k)*rt),gn.emissiveIntensity=rt*(.8+.4*pt+.9*Vt),Ir.forEach(bt=>{let Be=Oe(Vt,.1,.8);Be<1e-4||(Ts.setFromAxisAngle(bt.userData.axis,bt.userData.sign*.9*Be),to.copy(bt.userData.hinge),bt.position.add(to).sub(to.clone().applyQuaternion(Ts)),bt.quaternion.premultiply(Ts))}),ei.position.y+=.18*Oe(Vt,.2,.9),Vt>.01||Yt>.01){re.forEach(bt=>bt.position.addScaledVector(bt.userData.out,.035*Math.sin(oe*9+bt.userData.ph)*rt));for(let bt of mt)bt.obj.quaternion.copy(bt.rest).multiply(Ts.setFromAxisAngle(bt.ax,bt.rate*oe));for(let bt of F)bt.obj.position.copy(bt.rest).addScaledVector(bt.ax,bt.travel*(.5+.5*Math.sin(oe*6+bt.ph))*rt)}for(let bt of ku)Y1(bt,oe,(.5-.5*Math.cos(oe*4))*rt);return ql.forEach((bt,Be)=>{Jl.set(ot*.1*Math.sin(fe*.8*k+Be*1.9)+.12*te*Math.sin(fe*1.4*k+Be),0,ot*.04*Math.sin(fe*.5*k+Be)),bt.anchor.quaternion.copy(bt.base).multiply(Ts.setFromEuler(Jl));let Ye=bt.anchor.quaternion.clone(),Ve=bt.support,ye=en=>{bt.anchor.quaternion.setFromAxisAngle(Z1,-en).multiply(Ye),bt.anchor.updateWorldMatrix(!0,!1);let Le=bt.anchor.matrixWorld.elements,Bn=1/0;for(let Ze=0;Ze<Ve.length;Ze+=3)Bn=Math.min(Bn,Ve[Ze]*Le[1]+Ve[Ze+1]*Le[5]+Ve[Ze+2]*Le[9]+Le[13]);return Bn-e-.018-.05*ot*(1-Math.sin(fe*.8*k+Be*1.9))};if(ye(0)<0){let en=0,Le=.84;for(let Bn=0;Bn<11;Bn++){let Ze=(en+Le)/2;ye(Ze)<0?en=Ze:Le=Ze}ye(Le)}}),{}};for(let k of h)k.fast._hiRef=k.hi;hp();function $g(k,Y){be.position.set(0,0,0),be.rotation.set(0,0,0),be.updateWorldMatrix(!0,!0),Mt.root=be,Mt.layers=Dl;let ot=k.poses;if(Mt.parts.length!==k.count)throw Error(`fp count mismatch ${Mt.parts.length} vs ${k.count}`);let rt=new C,pt=new Ke;for(let ft=0;ft<Mt.parts.length;ft++){let lt=Mt.parts[ft],Vt=lt.obj;lt.homeLocal={pos:Vt.position.clone(),quat:Vt.quaternion.clone(),scale:Vt.scale.clone()},lt.homeScale=new C,Vt.matrixWorld.decompose(rt,pt,lt.homeScale);let Ht=ft*7;lt.flat={pos:new C(ot[Ht],ot[Ht+1],ot[Ht+2]),quat:new Ke(ot[Ht+3],ot[Ht+4],ot[Ht+5],ot[Ht+6])}}Mt.floorBox=k.floorBox.clone(),Mt.total=Mt.parts.reduce((ft,lt)=>ft+lt.count,0),Mt.schedule(Y)}let Dr=0;function Jg(k=6){let Y=[],ot=performance.now();for(;Dr<yi.length;){let rt=yi[Dr++]();if(rt&&rt.length&&Y.push(...rt),performance.now()-ot>=k)break}return Dr>=yi.length&&(Ct.total=Ct.parts.reduce((rt,pt)=>rt+pt.count,0),Mt.total=Mt.parts.reduce((rt,pt)=>rt+pt.count,0)),{added:Y,done:Dr>=yi.length}}function Kg(){let k=[];for(;Dr<yi.length;){let Y=yi[Dr++]();Y&&Y.length&&k.push(...Y)}return Ct.total=Ct.parts.reduce((Y,ot)=>Y+ot.count,0),Mt.total=Mt.parts.reduce((Y,ot)=>Y+ot.count,0),k}let Qg={eye:Ei[0].ball,engine:Et,crown:ei,turbine:ui[0],spot:ua[6].spot,claw:Qr[0].pieces[Qr[0].pieces.length-1],gears:_i[0]},jg=[N,X,ht,H,Q,la,Lr,cp,Vl,Wl,ei,je,...j,...Ir,...re,...ql.map(k=>k.anchor),...Zl.map(k=>k.sp),...mt.map(k=>k.obj),...F.map(k=>k.obj),...ku.flatMap(k=>[...k.spinners.map(Y=>Y.obj),...k.slides.map(Y=>Y.obj)])];return{root:be,head:N,ex:Ct,fp:Mt,clear:Xt,pose:hp,eyes:Ei,legs:Qr,palps:ql,spokes:ua,anchors:Qg,matUpgrades:h,shellBindings:jt,dynamicNodes:jg,spinners:mt,slides:F,applyBakedFlatpack:$g,stepDeferred:Jg,flushDeferred:Kg,get deferredDone(){return Dr>=yi.length},materials:{coreGlow:O,eyeGlow:K,jointGlow:W,irisMat:$,spotMat:J,discMat:dt,bulbMat:L,domeMat:et,reactorMat:gn,armor:E,fanArmor:R,clawMat:D,chrome:v.chrome,steel:v.steel,gunmetal:v.gunmetal,graphite:v.graphite,black:v.black,accent:v.accent,mechChrome:Se.chrome,mechSteel:Se.steel,glassTube:ut,glassTubeMobileHi:z,glassTubeHi:nt},lights:{reactorLight:xn,crownLight:Fe},glowObjects:{reactor:je,sparkles:Zl}}}var Zo={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var Fi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},nb=new Ws(-1,1,1,-1,0,1),$f=class extends We{constructor(){super(),this.setAttribute("position",new ge([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ge([0,2,0,0,2,0],2))}},ib=new $f,wr=class{constructor(t){this._mesh=new Te(ib,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,nb)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Ru=class extends Fi{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof bn?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Js.clone(t.uniforms),this.material=new bn({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new wr(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Nl=class extends Fi{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Cu=class extends Fi{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var Iu=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new _t);this._width=n.width,this._height=n.height,e=new mn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:cn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Ru(Zo),this.copyPass.material.blending=Xs,this.timer=new il}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Nl!==void 0&&(o instanceof Nl?n=!0:o instanceof Cu&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new _t);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Pu=class extends Fi{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new le}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}};var lg={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new le(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var $o=class i extends Fi{constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new _t(t.x,t.y):new _t(256,256),this.clearColor=new le(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new mn(r,o,{type:cn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new mn(r,o,{type:cn,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let d=new mn(r,o,{type:cn,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}let a=lg;this.highPassUniforms=Js.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new bn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new _t(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new C(1,1,1),new C(1,1,1),new C(1,1,1),new C(1,1,1),new C(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Js.clone(Zo.uniforms),this.blendMaterial=new bn({uniforms:this.copyUniforms,vertexShader:Zo.vertexShader,fragmentShader:Zo.fragmentShader,premultipliedAlpha:!0,blending:ps,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new le,this._oldClearAlpha=1,this._basic=new Ii,this._fsQuad=new wr(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new _t(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){let e=[],n=t/3;for(let o=0;o<t;o++)e.push(.39894*Math.exp(-.5*o*o/(n*n))/n);let s=[],r=[];for(let o=1;o<t;o+=2){let a=e[o],l=o+1<t?e[o+1]:0,c=a+l;s.push((o*a+(o+1)*l)/c),r.push(c)}return new bn({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new _t(.5,.5)},direction:{value:new _t(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(t){return new bn({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};$o.BlurDirectionX=new _t(1,0);$o.BlurDirectionY=new _t(0,1);var Ul={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var Lu=class extends Fi{constructor(){super(),this.isOutputPass=!0,this.uniforms=Js.clone(Ul.uniforms),this.material=new ko({name:Ul.name,uniforms:this.uniforms,vertexShader:Ul.vertexShader,fragmentShader:Ul.fragmentShader}),this._fsQuad=new wr(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Ge.getTransfer(this._outputColorSpace)===Je&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===ol?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===al?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===ll?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===cl?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===hl?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===ul?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===_r&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var nn=typeof location<"u"&&new URLSearchParams(location.search).get("bust")||"";function hg(){Ce.tonemapping_pars_fragment.includes("mix(c,1.-.2*(1.-x)*(1.-x)")||(Ce.tonemapping_pars_fragment=Ce.tonemapping_pars_fragment.replace("vec3 CustomToneMapping( vec3 color ) { return color; }","vec3 CustomToneMapping( vec3 c ) { vec3 x=clamp((c-0.8)/0.45,0.,1.); return mix(c,1.-.2*(1.-x)*(1.-x),step(.8,c)); }"))}function Du(i,t,e){let n=i.clone(),s=`mr8-p3-${e}${nn?"-"+nn:""}`;return n.customProgramCacheKey=()=>s,n.onBeforeCompile=r=>{r.uniforms.poses={value:t};let o=nn?`// bust:${nn}
`:"";r.vertexShader=r.vertexShader.replace("#include <batching_pars_vertex>",`${o}attribute float partID; uniform highp sampler2D poses;`).replace("#include <batching_vertex>",`
#define USE_BATCHING
        int x=(int(partID)%64)*4;int y=int(partID)/64;
        mat4 batchingMatrix=mat4(texelFetch(poses,ivec2(x,y),0),texelFetch(poses,ivec2(x+1,y),0),texelFetch(poses,ivec2(x+2,y),0),texelFetch(poses,ivec2(x+3,y),0));
      `)},n}function Wn(i){if(!nn||!i||i._mr8Busted)return i;if(i._mr8Busted=!0,i.isShaderMaterial||i.isRawShaderMaterial)return i.fragmentShader&&!i.fragmentShader.includes("bust:")&&(i.fragmentShader=`// bust:${nn}
`+i.fragmentShader),i;let t=i.onBeforeCompile,e=i.customProgramCacheKey;return i.customProgramCacheKey=()=>{let n=e&&e!==Ci.prototype.customProgramCacheKey?e.call(i):"";return n?`${n}-b${nn}`:`mr8-b${nn}`},i.onBeforeCompile=(n,s)=>{t&&t!==Ci.prototype.onBeforeCompile&&t.call(i,n,s),n.fragmentShader=`// bust:${nn}
`+n.fragmentShader},i}function Jf(){let i=new We;return i.setAttribute("position",new ge([0,0,0,.1,0,0,0,.1,0],3)),i.setAttribute("normal",new ge([0,0,1,0,0,1,0,0,1],3)),i.setAttribute("uv",new ge([0,0,1,0,0,1],2)),i.setAttribute("partID",new ge([0,0,0],1)),i}function ug(){let i=new Float32Array(32768),t=new Bs(i,256,32,Jn,Mi);return{data:i,tex:t}}function dg(i,t,e,n,s){hg(),i.toneMapping=_r;let r=Jf(),o=r.clone(),a=new Bs(new Uint8Array([255,255,255,255]),1,1,Jn);a.colorSpace=On,a.needsUpdate=!0;let l=new se,c=Du(new Re({color:16777215,roughness:.3,metalness:.5}),n,"f-std");l.add(new Te(r,c));let h=Du(new Re({color:0,emissive:16777215,emissiveMap:a,roughness:.6}),n,"f-em");l.add(new Te(r,h));let u=Wn(new Re({color:16777215,roughness:.3,metalness:.5}));l.add(new Te(r,u));let d=Wn(new Re({color:133129,roughness:.04,transparent:!0,opacity:.5,envMap:s,depthWrite:!1}));l.add(new Te(r,d));let f=Wn(new Re({color:8381163,roughness:.08,transparent:!0,opacity:.36,depthWrite:!1,side:an,forceSinglePass:!0}));l.add(new Te(r,f));let m=Wn(new Re({color:8381163,map:a,emissive:2543584,emissiveMap:a,roughness:.2,transparent:!0,opacity:1,depthWrite:!1,side:an,forceSinglePass:!0}));l.add(new Te(r,m));let x=Wn(new Re({color:2543584,emissive:2543584,roughness:.32})),g=new Os(o,x,1);g.setMatrixAt(0,new he),l.add(g);let p=Wn(new Ii({map:a,transparent:!0,depthWrite:!1,toneMapped:!1}));l.add(new Te(r,p));let y=Wn(new Ii({color:67852,transparent:!0,opacity:.96,depthWrite:!1}));l.add(new Te(r,y));let S=Wn(new Fs({map:a,transparent:!0,depthWrite:!1,blending:ps}));return l.add(new fs(S)),i.setRenderTarget(null),i.compileAsync(l,e,t)}function cg(i,t,e){let n=0,s=0;for(let m of i){let x=m.geometry;n+=x.attributes.position.count,s+=x.index?.count||x.attributes.position.count}let r=new Float32Array(n*3),o=new Float32Array(n*3),a=new Float32Array(n*2),l=new Uint16Array(n),c=n>65534?new Uint32Array(s):new Uint16Array(s),h=e?new Float32Array(n*3):null,u=0,d=0;for(let m=0;m<i.length;m++){let x=i[m],g=x.geometry,{position:p,normal:y,uv:S,color:M}=g.attributes;if(r.set(p.array,u*3),y&&o.set(y.array,u*3),S&&a.set(S.array,u*2),h&&M&&h.set(M.array,u*3),l.fill(t[m],u,u+p.count),g.index){let T=g.index.array;for(let v=0;v<T.length;v++)c[d++]=T[v]+u}else for(let T=0;T<p.count;T++)c[d++]=T+u;u+=p.count}let f=new We;return f.setIndex(new sn(c,1)),f.setAttribute("position",new sn(r,3)),f.setAttribute("normal",new sn(o,3)),f.setAttribute("uv",new sn(a,2)),f.setAttribute("partID",new sn(l,1)),h&&f.setAttribute("color",new sn(h,3)),f}function fg(i,t,e,n=new Map){let{data:s,tex:r}=e,o=new he().makeScale(0,0,0),a=[],l=[],c=new Map,h=[];function u(R){let b=R.material;return R.isMesh&&!R.isInstancedMesh&&R.geometry&&b&&!b.transparent&&!Array.isArray(b)&&(b.onBeforeCompile===Ci.prototype.onBeforeCompile||b._mr8Busted)&&R.matrixWorld.determinant()>=0}function d(R,b){if(!b.length)return null;let D=[];for(let W of b)D.push(a.length),a.push(W),W.layers.set(2);if(a.length>2048)throw Error("transform table capacity exceeded: "+a.length);let B=cg(b,D,R.vertexColors),L=c.get(R),V=L?.[0]?.fastMat||Du(R,r,"f-"+(R.emissiveMap?"em":"std")),et=L?.[0]?.hiMat||V,O=new Te(B,et);O.frustumCulled=!1,i.add(O);let K={mesh:O,src:R,activeMat:et,fastMat:V,hiMat:L?.[0]?.hiMat||null,objects:b,partIds:D,fastGeo:B,hiGeo:null};return l.push(K),c.has(R)||c.set(R,[]),c.get(R).push(K),K}t.updateMatrixWorld(!0);let f=new Map;t.traverse(R=>{if(u(R)){let b=R.material;f.has(b)||f.set(b,[]),f.get(b).push(R)}else(R.isMesh||R.isSprite)&&(h.push(R),nn&&Wn(R.material))});for(let[R,b]of f){if(b.length<2){h.push(...b),nn&&Wn(R);continue}let D=n.get(R)||0;if(D>0&&b.length>D)for(let B=0;B<b.length;B+=D)d(R,b.slice(B,B+D));else d(R,b)}let m=[],x=new Map;function g(R){for(let b of R)if(b.updateWorldMatrix(!0,!1),u(b)){let D=b.material;b.layers.set(2);let B=x.get(D);B||(B={objs:[],tris:0},x.set(D,B));let L=(b.geometry.index?b.geometry.index.count:b.geometry.attributes.position.count)/3;B.objs.length&&B.tris+L>16e3&&(m.push([D,B.objs]),B={objs:[],tris:0},x.set(D,B)),B.objs.push(b),B.tris+=L}else b.isMesh&&(h.push(b),nn&&Wn(b.material))}function p(){for(let[R,b]of x)b.objs.length&&m.push([R,b.objs]);x.clear()}function y(){if(!m.length&&x.size&&p(),!m.length)return!1;let[R,b]=m.shift();return d(R,b),m.length>0||x.size>0}let S=null;function M(R){S=[];for(let b of R){let D=c.get(b);if(D)for(let B of D)S.push(B)}}function T(){if(!S||!S.length)return!0;let R=S.shift();return R.hiGeo=cg(R.objects,R.partIds,R.src.vertexColors),S.length===0}function v(R){for(let b of l)b.hiGeo&&(b.mesh.geometry=R?b.fastGeo:b.hiGeo)}function _(R=!1){if(R)for(let b=0;b<a.length;b++)a[b].matrixWorld.toArray(s,b*16);else for(let b=0;b<a.length;b++){let D=a[b],B=D;for(;B&&B.visible;)B=B.parent;(B?o:D.matrixWorld).toArray(s,b*16)}r.needsUpdate=!0;for(let b of l){let D=b.src,B=b.activeMat;B.emissiveIntensity=D.emissiveIntensity,B.opacity=D.opacity}}function E(R,b){let D=c.get(R);if(!D||!D.length)return null;let B=Du(b,r,"h-"+(b.clearcoat>0?"cc":"std"));return{slots:D,hiMat:B,hiSrc:b}}function P(R){if(R)for(let b of R.slots)b.hiMat=R.hiMat,b.mesh.material=R.hiMat,b.activeMat=R.hiMat,b.activeMat.emissiveIntensity=b.src.emissiveIntensity}return{sync:_,queueDeferred:g,sealDeferredChunks:p,flushOneDeferredChunk:y,get hasPendingDeferred(){return m.length>0||x.size>0},queueHiMaterials:M,stepHiSlotBuild:T,setMotionLOD:v,prepareBatchedHiMat:E,commitBatchedHiMat:P,srcToBatches:c,singleMeshes:h,matSlots:l,posesTex:r}}function sb(i,t,e,n,s,r){let o=nn?`// bust:${nn}
`:"",a={uCamPos:{value:new C},uReactorPos:{value:new C},uReactorCol:{value:new le(5042174)},uReactorInt:{value:12},uCrownPos:{value:new C},uCrownCol:{value:new le(5042174)},uCrownInt:{value:3.5}},l=new C,c=new C,h=`${o}
    attribute float partID;
    uniform highp sampler2D poses;
    varying vec3 vWorldPos;
    varying vec3 vWorldNormal;
    varying vec2 vUv;
    void main() {
      int x = (int(partID) % 64) * 4;
      int y = int(partID) / 64;
      mat4 bm = mat4(
        texelFetch(poses, ivec2(x, y), 0),
        texelFetch(poses, ivec2(x + 1, y), 0),
        texelFetch(poses, ivec2(x + 2, y), 0),
        texelFetch(poses, ivec2(x + 3, y), 0)
      );
      vec4 wp = bm * vec4(position, 1.0);
      vWorldPos = wp.xyz;
      vWorldNormal = normalize(mat3(bm) * normal + vec3(0.0, 0.0, 1e-6));
      vUv = uv;
      gl_Position = projectionMatrix * viewMatrix * wp;
    }
  `,u=`${o}
    varying vec3 vWorldPos;
    varying vec3 vWorldNormal;
    varying vec2 vUv;
    void main() {
      vec4 wp = modelMatrix * vec4(position, 1.0);
      vWorldPos = wp.xyz;
      vWorldNormal = normalize(mat3(modelMatrix) * normal + vec3(0.0, 0.0, 1e-6));
      vUv = uv;
      gl_Position = projectionMatrix * viewMatrix * wp;
    }
  `,d=`
    precision highp float;
    uniform vec3 uCamPos;
    uniform vec3 uReactorPos;
    uniform vec3 uReactorCol;
    uniform float uReactorInt;
    uniform vec3 uCrownPos;
    uniform vec3 uCrownCol;
    uniform float uCrownInt;
    uniform vec3 uEmissive;
    uniform float uEmIntensity;
    uniform vec3 uDiffColor;
    uniform vec3 uSpecColor;
    uniform float uRoughness;
    uniform float uClearcoat;
    uniform float uLitWeight;
    varying vec3 vWorldPos;
    varying vec3 vWorldNormal;
    varying vec2 vUv;

    vec3 evalGGX(vec3 L, vec3 N, vec3 V, float ndl, float ndv, vec3 irr) {
      vec3 H = normalize(L + V);
      float ndh = max(dot(N, H), 0.0);
      float vdh = max(dot(V, H), 0.0);
      float a = max(uRoughness * uRoughness, 0.016);
      float a2 = a * a;
      float dn = ndh * ndh * (a2 - 1.0) + 1.0;
      float D = a2 / (3.14159 * dn * dn);
      float V_vis = 0.5 / max(ndv * (ndl * (1.0 - a) + a) + ndl * (ndv * (1.0 - a) + a), 0.001);
      float f5 = pow(1.0 - vdh, 5.0);
      vec3 F = uSpecColor + (1.0 - uSpecColor) * f5;
      vec3 spec = F * (D * V_vis) * irr;
      if (uClearcoat > 0.0) {
        float ac = 0.022;
        float ac2 = ac * ac;
        float dnc = ndh * ndh * (ac2 - 1.0) + 1.0;
        float Dc = ac2 / (3.14159 * dnc * dnc);
        float Vc = 0.5 / max(ndv * (ndl * (1.0 - ac) + ac) + ndl * (ndv * (1.0 - ac) + ac), 0.001);
        float Fc = 0.04 + 0.96 * f5;
        spec += vec3(uClearcoat * Fc * Dc * Vc) * irr;
      }
      return spec;
    }

    vec3 evalPoint(vec3 lPos, vec3 lCol, float lInt, float lDist, vec3 N, vec3 V, float ndv) {
      vec3 lv = lPos - vWorldPos;
      float d = length(lv);
      if (d >= lDist) return vec3(0.0);
      vec3 L = lv / max(d, 0.0001);
      float ndl = max(dot(N, L), 0.0);
      if (ndl <= 0.0) return vec3(0.0);
      float ratio = d / lDist;
      float r2 = ratio * ratio;
      float win = clamp(1.0 - r2 * r2, 0.0, 1.0);
      float att = (win * win) / max(d * d, 0.01);
      vec3 irr = lCol * lInt * att * ndl;
      vec3 diff = uDiffColor * (0.31831 * irr);
      return diff + evalGGX(L, N, V, ndl, ndv, irr);
    }

    vec3 evalDirSpec(vec3 L, float lInt, vec3 N, vec3 V, float ndv) {
      float ndl = max(dot(N, L), 0.0);
      if (ndl <= 0.0) return vec3(0.0);
      return evalGGX(L, N, V, ndl, ndv, vec3(lInt * ndl));
    }
  `,f=`${o}
    ${d}
    void main() {
      vec3 rad = uEmissive * uEmIntensity;
      if (uLitWeight > 0.0) {
        vec3 N = normalize(vWorldNormal);
        vec3 V = normalize(uCamPos - vWorldPos);
        float ndv = max(dot(N, V), 0.001);
        vec3 lit = evalPoint(uReactorPos, uReactorCol, uReactorInt, 4.5, N, V, ndv)
                 + evalPoint(uCrownPos, uCrownCol, uCrownInt, 2.6, N, V, ndv);
        lit += evalDirSpec(normalize(vec3(-4.2, 8.6, 4.8)), 0.8, N, V, ndv);
        lit += evalDirSpec(normalize(vec3(2.0, 3.5, -6.0)), 0.9, N, V, ndv);
        rad += lit * uLitWeight;
      }
      float lum = dot(rad, vec3(0.2126, 0.7152, 0.0722));
      float a = smoothstep(2.0, 2.01, lum);
      gl_FragColor = vec4(rad * a, 1.0);
    }
  `,m=`${o}
    ${d}
    uniform sampler2D uEmMap;
    void main() {
      vec3 emTex = texture2D(uEmMap, vUv).rgb;
      vec3 rad = uEmissive * emTex * uEmIntensity;
      if (uLitWeight > 0.0) {
        vec3 N = normalize(vWorldNormal);
        vec3 V = normalize(uCamPos - vWorldPos);
        float ndv = max(dot(N, V), 0.001);
        rad += (evalPoint(uReactorPos, uReactorCol, uReactorInt, 4.5, N, V, ndv)
              + evalPoint(uCrownPos, uCrownCol, uCrownInt, 2.6, N, V, ndv)) * uLitWeight;
      }
      float lum = dot(rad, vec3(0.2126, 0.7152, 0.0722));
      float a = smoothstep(2.0, 2.01, lum);
      gl_FragColor = vec4(rad * a, 1.0);
    }
  `,x=`${o}
    varying vec2 vUv;
    void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
  `,g=`${o}
    precision highp float;
    uniform sampler2D tSrc;
    uniform vec2 uStep;
    varying vec2 vUv;
    void main() {
      vec3 s = texture2D(tSrc, vUv).rgb * 0.227027;
      vec2 o1 = uStep * 1.384615;
      vec2 o2 = uStep * 3.230769;
      s += (texture2D(tSrc, vUv + o1).rgb + texture2D(tSrc, vUv - o1).rgb) * 0.316216;
      s += (texture2D(tSrc, vUv + o2).rgb + texture2D(tSrc, vUv - o2).rgb) * 0.070270;
      gl_FragColor = vec4(s, 1.0);
    }
  `,p=`${o}
    precision highp float;
    uniform sampler2D tRaw;
    uniform sampler2D tMip0;
    uniform sampler2D tMip1;
    uniform sampler2D tMip2;
    uniform float uFade;
    varying vec2 vUv;
    vec3 customTM(vec3 c) {
      vec3 x = clamp((c - 0.8) / 0.45, 0.0, 1.0);
      return mix(c, 1.0 - 0.2 * (1.0 - x) * (1.0 - x), step(0.8, c));
    }
    vec3 linToSRGB(vec3 c) {
      vec3 lo = c * 12.92;
      vec3 hi = 1.055 * pow(max(c, vec3(0.0)), vec3(1.0 / 2.4)) - 0.055;
      return mix(lo, hi, step(vec3(0.0031308), c));
    }
    void main() {
      vec3 bloom = 3.0 * 0.27 * (
        0.55 * texture2D(tRaw, vUv).rgb +
        0.72 * texture2D(tMip0, vUv).rgb +
        0.62 * texture2D(tMip1, vUv).rgb +
        0.74 * texture2D(tMip2, vUv).rgb
      );
      const float BASE_LIN = 0.04;
      const float BASE_SRGB = 0.2224;
      vec3 mapped = max(linToSRGB(clamp(customTM(vec3(BASE_LIN) + bloom), 0.0, 1.0)) - vec3(BASE_SRGB), vec3(0.0)) / (1.0 - BASE_SRGB);
      gl_FragColor = vec4(mapped * uFade, 1.0);
    }
  `,y=e.materials,S=new Map(e.matUpgrades.map(U=>[U.fast,U.hi]));function M(U){let Ct=S.get(U)||U,Mt=(Ct.metalness||0)>.45,Xt=Ct.color?Ct.color.clone():new le(0),gt=Mt?Xt.clone().multiplyScalar(1-Ct.metalness):Xt.clone(),me=Mt?Xt.clone():new le(.04,.04,.04),zt=Math.max(.08,Ct.roughness??.35),ie=Ct.clearcoat||0,I=Ct.emissive?Ct.emissive.clone():new le(0),Z=U===y.coreGlow||U===y.eyeGlow||U===y.jointGlow||U===y.reactorMat?0:1;return{diffCol:gt,specCol:me,rough:zt,cc:ie,em:I,litW:Z,emMap:Ct.emissiveMap||null}}function T(U,Ct){let Mt=M(U),Xt=!!Mt.emMap,gt={...a,uEmissive:{value:Mt.em},uEmIntensity:{value:U.emissiveIntensity||0},uDiffColor:{value:Mt.diffCol},uSpecColor:{value:Mt.specCol},uRoughness:{value:Mt.rough},uClearcoat:{value:Mt.cc},uLitWeight:{value:Mt.litW}};Ct&&(gt.poses={value:n.posesTex}),Xt&&(gt.uEmMap={value:Mt.emMap});let me=new bn({uniforms:gt,vertexShader:Ct?h:u,fragmentShader:Xt?m:f,depthTest:!0,depthWrite:!0,toneMapped:!1});return me.customProgramCacheKey=()=>`mr8-mglow-${Ct?"b":"s"}-${Xt?"m":"n"}${nn?"-"+nn:""}`,me}let v=e.clear.find(U=>U.isMesh&&U.material&&U.material.isMeshBasicMaterial&&!U.material.map),_=new bn({uniforms:{uAlpha:{value:.92}},vertexShader:`${o}void main(){ gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`${o}precision highp float; uniform float uAlpha; void main(){ gl_FragColor = vec4(0.0, 0.0, 0.0, uAlpha); }`,transparent:!0,depthTest:!0,depthWrite:!1,blending:xr,toneMapped:!1});_.customProgramCacheKey=()=>`mr8-mglow-skin${nn?"-"+nn:""}`;let E=e.glowObjects?.sparkles?.[0]?.sp,P=E?new Fs({map:E.material.map,color:new le(2.4,3.2,3.4),blending:ps,depthTest:!0,depthWrite:!1,transparent:!0,toneMapped:!1}):null;P&&nn&&Wn(P);let R=new ji;R.matrixWorldAutoUpdate=!1;let b=new Map,D=[],B=0,L=n.matSlots.length,V=new Set([y.irisMat,y.domeMat]),et=new Set([y.coreGlow,y.mechChrome,y.mechSteel]);function O(){for(;B<n.matSlots.length;){let U=B++,Ct=n.matSlots[U];if(U<L&&V.has(Ct.src)||U>=L&&!et.has(Ct.src))continue;let Mt=b.get(Ct.src);Mt||(Mt=T(Ct.src,!0),b.set(Ct.src,Mt));let Xt=new Te(Ct.fastGeo,Mt);Xt.frustumCulled=!1,Xt.renderOrder=0,R.add(Xt),D.push({slot:Ct,mesh:Xt,gMat:Mt})}}O();let K=[],W=new Map,$=e.glowObjects?.reactor;if($){let U=T($.material,!1);W.set($.material,U);let Ct=new Te($.geometry,U);Ct.frustumCulled=!1,Ct.matrixAutoUpdate=!1,Ct.renderOrder=0,R.add(Ct),K.push({srcMesh:$,mesh:Ct,gMat:U,srcMat:$.material})}for(let U of n.singleMeshes){if(!U.isMesh||U.isInstancedMesh||U===$||U.material.transparent)continue;let Ct=W.get(U.material);Ct||(Ct=T(U.material,!1),W.set(U.material,Ct));let Mt=new Te(U.geometry,Ct);Mt.frustumCulled=!1,Mt.matrixAutoUpdate=!1,Mt.renderOrder=0,R.add(Mt),K.push({srcMesh:U,mesh:Mt,gMat:Ct,srcMat:U.material})}let J=null;v&&(J=new Te(v.geometry,_),J.frustumCulled=!1,J.matrixAutoUpdate=!1,J.renderOrder=1,R.add(J));let dt=[];if(P&&e.glowObjects?.sparkles)for(let U of e.glowObjects.sparkles){let Ct=P.clone();Ct.onBeforeCompile=P.onBeforeCompile,Ct.customProgramCacheKey=P.customProgramCacheKey,Ct._mr8Busted=P._mr8Busted;let Mt=new fs(Ct);Mt.frustumCulled=!1,Mt.matrixAutoUpdate=!1,Mt.renderOrder=2,R.add(Mt),dt.push({src:U.sp,sp:Mt,mat:Ct})}let nt=new bn({uniforms:{tSrc:{value:null},uStep:{value:new _t(1/128,0)}},vertexShader:x,fragmentShader:g,depthTest:!1,depthWrite:!1,toneMapped:!1});nt.customProgramCacheKey=()=>`mr8-mglow-blur${nn?"-"+nn:""}`;let z=new bn({uniforms:{tRaw:{value:null},tMip0:{value:null},tMip1:{value:null},tMip2:{value:null},uFade:{value:0}},vertexShader:x,fragmentShader:p,depthTest:!1,depthWrite:!1,transparent:!0,blending:rh,blendEquation:qs,blendSrc:ah,blendDst:oh,toneMapped:!1});z.customProgramCacheKey=()=>`mr8-mglow-comp${nn?"-"+nn:""}`;let ut=new ji;ut.matrixWorldAutoUpdate=!1;let yt=new Te(s,nt);yt.frustumCulled=!1,ut.add(yt);let It=null,vt=null,Bt=0,Jt=0,Tt=!1,ee=0,pe=0,at=0,St=!1,wt=[1.15,1.5,2.1];function Lt(U,Ct){if(It&&U===Bt&&Ct===Jt)return;Bt=U,Jt=Ct,St=!1;let Mt=Math.max(64,Math.round(U/4)),Xt=Math.max(64,Math.round(Ct/4));if(It){It.setSize(Mt,Xt);let gt=Mt,me=Xt;for(let zt=0;zt<3;zt++)vt[zt].w=gt,vt[zt].h=me,vt[zt].hRT.setSize(gt,me),vt[zt].vRT.setSize(gt,me),gt=Math.max(16,Math.round(gt/2)),me=Math.max(16,Math.round(me/2))}else{It=new mn(Mt,Xt,{type:cn,depthBuffer:!0,stencilBuffer:!1}),It.texture.generateMipmaps=!1,vt=[];let gt=Mt,me=Xt;for(let zt=0;zt<3;zt++){let ie=new mn(gt,me,{type:cn,depthBuffer:!1,stencilBuffer:!1}),I=new mn(gt,me,{type:cn,depthBuffer:!1,stencilBuffer:!1});ie.texture.generateMipmaps=!1,I.texture.generateMipmaps=!1,vt.push({w:gt,h:me,hRT:ie,vRT:I}),gt=Math.max(16,Math.round(gt/2)),me=Math.max(16,Math.round(me/2))}z.uniforms.tRaw.value=It.texture,z.uniforms.tMip0.value=vt[0].vRT.texture,z.uniforms.tMip1.value=vt[1].vRT.texture,z.uniforms.tMip2.value=vt[2].vRT.texture}}function Pt(){let U=i.domElement;Lt(U.width||320,U.height||504);let Ct=i.getRenderTarget(),Mt=i.autoClear;i.autoClear=!1,i.getClearColor(xe);let Xt=i.getClearAlpha();i.setClearColor(0,0),i.setRenderTarget(It),i.clear(!0,!0,!1);for(let gt=0;gt<3;gt++)i.setRenderTarget(vt[gt].hRT),i.clear(!0,!1,!1),i.setRenderTarget(vt[gt].vRT),i.clear(!0,!1,!1);i.setRenderTarget(Ct),i.setClearColor(xe,Xt),i.autoClear=Mt}function ce(U){let Ct=Jf(),Mt=new se,Xt=new Bs(new Uint8Array([255,255,255,255]),1,1,Jn);Xt.needsUpdate=!0;let gt=D.find(I=>!I.slot.src.emissiveMap)?.gMat,me=D.find(I=>!!I.slot.src.emissiveMap)?.gMat;gt&&Mt.add(new Te(Ct,gt)),me&&Mt.add(new Te(Ct,me)),K[0]&&Mt.add(new Te(Ct,K[0].gMat)),Mt.add(new Te(Ct,_)),P&&Mt.add(new fs(P));let zt=i.getRenderTarget();i.setRenderTarget(U);let ie=i.compileAsync(Mt,t);return i.setRenderTarget(zt),ie}function Kt(U){let Ct=i.domElement;Lt(Ct.width||320,Ct.height||504);let Mt=new ji;Mt.add(new Te(s,nt));let Xt=new ji;Xt.add(new Te(s,z));let gt=i.getRenderTarget();i.setRenderTarget(U);let me=i.compileAsync(Mt,r);i.setRenderTarget(null);let zt=i.compileAsync(Xt,r);return i.setRenderTarget(gt),Promise.all([me,zt])}function jt(){Tt=!0,pe=performance.now(),ee=.05}let xe=new le;function be(U,Ct,Mt=!0){if(!Tt)return;Lt(U,Ct),O(),ee<1&&(ee=Math.min(1,(performance.now()-pe)/280));let Xt=i.autoClear;if(i.autoClear=!1,!St||Mt||ee<1||(at++&1)===0){St=!0,a.uCamPos.value.copy(t.position);let me=e.lights.reactorLight,zt=e.lights.crownLight;me.getWorldPosition(l),zt.getWorldPosition(c),a.uReactorPos.value.copy(l),a.uReactorInt.value=me.intensity,a.uCrownPos.value.copy(c),a.uCrownInt.value=zt.intensity;for(let[tt,N]of b)N.uniforms.uEmIntensity.value=tt.emissiveIntensity||0;for(let tt=0;tt<K.length;tt++){let N=K[tt];N.gMat.uniforms.uEmIntensity.value=N.srcMat.emissiveIntensity||0;let X=N.srcMesh,ht=!0;for(;X;){if(!X.visible){ht=!1;break}X=X.parent}N.mesh.visible=ht,ht&&N.mesh.matrixWorld.copy(N.srcMesh.matrixWorld)}J&&(J.visible=v.visible,J.visible&&(J.matrixWorld.copy(v.matrixWorld),_.uniforms.uAlpha.value=v.material.opacity));for(let tt=0;tt<dt.length;tt++){let N=dt[tt];N.sp.visible=N.src.material.opacity>.05,N.sp.visible&&(N.sp.matrixWorld.copy(N.src.matrixWorld),N.mat.opacity=N.src.material.opacity,N.mat.rotation=N.src.material.rotation)}i.getClearColor(xe);let ie=i.getClearAlpha();i.setClearColor(0,0);let I=i.info.render.calls,w=i.info.render.triangles;i.setRenderTarget(It),i.clear(!0,!0,!1),i.render(R,t),yt.material=nt;let Z=It.texture;for(let tt=0;tt<3;tt++){let N=vt[tt],X=wt[tt];nt.uniforms.tSrc.value=Z,nt.uniforms.uStep.value.set(X/N.w,0),i.setRenderTarget(N.hRT),i.render(ut,r),nt.uniforms.tSrc.value=N.hRT.texture,nt.uniforms.uStep.value.set(0,X/N.h),i.setRenderTarget(N.vRT),i.render(ut,r),Z=N.vRT.texture}i.setClearColor(xe,ie),window.__MR8_PERF&&(window.__MR8_PERF.glowStats={slotMirrors:D.length,singleMirrors:K.length,glowDraws:i.info.render.calls-I+1,glowTris:i.info.render.triangles-w+2,gw:It.width,gh:It.height})}z.uniforms.uFade.value=ee,yt.material=z,i.setRenderTarget(null),i.render(ut,r),i.autoClear=Xt}return{compileSceneShadersAsync:ce,compilePostShadersAsync:Kt,warmTargets:Pt,activate:jt,renderOverlay:be,invalidate(){St=!1},get ready(){return Tt},get fading(){return Tt&&ee<1}}}function pg(i,t,e,n,s,r=!0){hg(),i.toneMapping=_r,i.info.autoReset=!1;let o=new mn(1,1,{type:cn}),a=new Ws(-1,1,1,-1,0,1),l=new Hs(2,2);l.deleteAttribute("normal");let c=Jf(),h=c.clone();h.setAttribute("aPh",new ki(new Float32Array([0]),1)),h.setAttribute("aDir",new ki(new Float32Array([1,0,0]),3));function u(nt,z){if((z.transparent||z.transmission>0)&&z.side===an&&!z.forceSinglePass){for(let ut of[$n,ts,an]){let yt=z.clone();yt.side=ut,yt._mr8Busted=!1,nn&&Wn(yt),nt.add(new Te(c,yt))}return!0}return!1}function d(nt,z=!1,ut=null){let yt=new se;if(z){let Bt=new Os(h,nt,1);Bt.setMatrixAt(0,new he),yt.add(Bt)}else u(yt,nt)||yt.add(new Te(c,nt));let It=i.getRenderTarget();i.setRenderTarget(ut);let vt=i.compileAsync(yt,e,t);return i.setRenderTarget(It),vt}let f=null,m=!1,x=!1,g=!1,p=0,y=0,S=[],M=null,T=null,v=null,_=r,E=r?null:sb(i,e,n,s,l,a),P=[],R=n.matUpgrades.filter(nt=>nt.kind==="batched");if(R.length){let nt=R.map(z=>s.prepareBatchedHiMat(z.fast,z.hi)).filter(Boolean);nt.length&&P.push({tag:"sh-batched",start:()=>d(nt[0].hiMat,!1,null),commit:()=>{for(let z of nt)s.commitBatchedHiMat(z)}})}let b=n.matUpgrades.filter(nt=>nt.kind==="direct");for(let nt of b)nn&&Wn(nt.hi);let D=b.filter(nt=>nt.fast.map),B=b.filter(nt=>!nt.fast.map);D.length&&P.push({tag:"sh-feather",start:()=>d(D[0].hi,!1,null),commit:()=>{let nt=new Map(D.map(z=>[z.fast,z.hi]));n.root.traverse(z=>{z.isMesh&&nt.has(z.material)&&(z.material=nt.get(z.material))})}}),B.length&&P.push({tag:"sh-lens",start:()=>d(B[0].hi,!1,null),commit:()=>{let nt=new Map(B.map(z=>[z.fast,z.hi]));n.root.traverse(z=>{z.isMesh&&nt.has(z.material)&&(z.material=nt.get(z.material))})}});let L=n.matUpgrades.filter(nt=>nt.kind==="hair");L.length&&P.push({tag:"sh-hair",start:()=>d(L[0].hi,!0,null),commit:()=>{let nt=new Map(L.map(z=>[z.fast,z.hi]));n.root.traverse(z=>{z.isInstancedMesh&&nt.has(z.material)&&(z.material=nt.get(z.material))})}});let V=n.matUpgrades.find(nt=>nt.kind==="transmission");if(V&&(nn&&(Wn(V.hi),Wn(V.mobileHi)),M=V.fast,T=V.hi,v=V.mobileHi,P.push({tag:"sh-glass-mob",start:()=>d(v,!1,null),commit:()=>{et(),x=!0}})),E&&(P.push({tag:"sh-mglow-scene",start:()=>E.compileSceneShadersAsync(o),commit:()=>{}}),P.push({tag:"sh-mglow-post",start:()=>E.compilePostShadersAsync(o),commit:()=>{E.warmTargets()}}),P.push({tag:"sh-mglow-on",start:()=>Promise.resolve(),commit:()=>{E.activate()}})),r){let z=function(){let yt=[],It=new Set;t.traverse(Jt=>{if(!Jt.isMesh&&!Jt.isSprite||!Jt.material||!e.layers.test(Jt.layers)||It.has(Jt.material))return;It.add(Jt.material);let Tt=Jt.material;if(Jt.isSprite)yt.push(new fs(Tt));else if((Tt.transparent||Tt.transmission>0)&&Tt.side===an&&!Tt.forceSinglePass)for(let ee of[$n,ts,an]){let pe=Tt.clone();pe.side=ee,pe._mr8Busted=!1,nn&&Wn(pe),yt.push(new Te(c,pe))}else if(Jt.isInstancedMesh){let ee=new Os(h,Tt,1);ee.setMatrixAt(0,new he),yt.push(ee)}else yt.push(new Te(Jt.geometry,Tt))});let vt=Math.max(3,Math.ceil(yt.length/4)),Bt=[];for(let Jt=0;Jt<yt.length;Jt+=vt)Bt.push(yt.slice(Jt,Jt+vt));return Bt},nt=null;for(let yt=0;yt<4;yt++)P.push({tag:"sh-rt-"+yt,start:()=>{nt||(nt=z());let It=nt[yt];if(!It||!It.length)return Promise.resolve();let vt=new se;for(let Tt of It)vt.add(Tt);let Bt=i.getRenderTarget();i.setRenderTarget(o);let Jt=i.compileAsync(vt,e,t);return i.setRenderTarget(Bt),Jt},commit:()=>{}});let ut=null;P.push({tag:"sh-bloom",start:()=>{let yt=i.domElement;p=yt.width,y=yt.height;let It=new mn(p,y,{type:cn,samples:2}),vt=new Iu(i,It),Bt=new $o(new _t(320,180),.32,.4,2),Jt=new Lu;Jt._outputColorSpace=i.outputColorSpace,Jt._toneMapping=i.toneMapping,Jt.material.defines={SRGB_TRANSFER:"",CUSTOM_TONE_MAPPING:""},Jt.material.needsUpdate=!0,vt.addPass(new Pu(t,e)),vt.addPass(Bt),vt.addPass(Jt),vt.setSize(p,y),ut=vt;let Tt=[Bt.materialHighPassFilter,...Bt.separableBlurMaterials,Bt.compositeMaterial,Bt.blendMaterial],ee=new ji;for(let Lt of Tt)nn&&Wn(Lt),ee.add(new Te(l,Lt));nn&&Wn(Jt.material);let pe=new Te(l,Jt.material),at=i.getRenderTarget();i.setRenderTarget(o);let St=i.compileAsync(ee,a);i.setRenderTarget(null);let wt=i.compileAsync(pe,a);return i.setRenderTarget(at),Promise.all([St,wt])},commit:()=>{f=ut,ut=null,m=!0}}),T&&P.push({tag:"sh-trans",start:()=>d(T,!1,o),commit:()=>{g=!0}})}function et(){M&&(S=[],n.root.traverse(nt=>{nt.isMesh&&(nt.material===M||nt.material===T||nt.material===v)&&S.push(nt)}))}let O=0,K=!1,W=null;function $(){if(W){let z=W;return W=null,z.commit(),O++,{tag:z.tag+":commit",changed:!0}}if(K||O>=P.length)return{tag:null,changed:!1};let nt=P[O];return K=!0,Promise.resolve(nt.start()).then(()=>{W=nt,K=!1}).catch(z=>{console.warn("shader step skipped:",nt.tag,z),K=!1,O++}),{tag:nt.tag+":kick",changed:!1}}function J(nt){_=r&&!!nt}function dt(nt,z=!0){i.info.reset();let ut=i.domElement;if(f&&(ut.width!==p||ut.height!==y)&&(p=ut.width,y=ut.height,f.setSize(p,y)),s.setMotionLOD(nt),x){let yt=nt?M:_&&g&&m?T:v;for(let It=0;It<S.length;It++)S[It].material=yt}nt||!m?(i.setRenderTarget(null),i.render(t,e),nt&&E&&E.invalidate(),!nt&&E&&E.ready&&E.renderOverlay(ut.width,ut.height,z)):f.render(),ut.dataset.draws=i.info.render.calls,ut.dataset.triangles=i.info.render.triangles}return{render:dt,stepShaderUpgrade:$,refreshGlassMeshes:et,setAllowTransmission:J,get shadersDone(){return!K&&!W&&O>=P.length},get shaderCount(){return i.info.programs?.length||0},get glowFading(){return E?E.fading:!1}}}var Wt=i=>document.getElementById(i),$r=C,Ar=Math.PI/180,xi=Jh.clamp,En=Wt("view"),Ko=Wt("stage"),vn={t0:performance.now(),maxUpgradeStall:0,maxRenderMs:0,maxRafGap:0,stalls:[],renderSpikes:[]};window.__MR8_PERF=vn;var Fl=[["\u6574\u673A\u6982\u89C8","\u516B\u6761\u6B65\u8DB3\u652F\u6491\u673A\u8EAB\u3002\u5C3E\u6247\u5C55\u5F00\u65F6\uFF0C\u4E03\u679A\u773C\u6591\u6CBF\u5F27\u7EBF\u6392\u5217\u3002",31,24,39,[0,.49,.35]],["\u590D\u773C\u7CFB\u7EDF","\u4E24\u679A\u5927\u53E3\u5F84\u4E3B\u955C\u5934\u671D\u5411\u6B63\u524D\u65B9\u3002\u56DB\u679A\u4FA7\u955C\u5934\u5206\u5E03\u5728\u4E24\u4FA7\uFF0C\u5404\u81EA\u7ED5\u72EC\u7ACB\u8F6C\u8F74\u6446\u52A8\u3002",4,16,13.9,[0,.33,2.28]],["\u6B65\u8DB3\u8FDE\u6746","\u4ECE\u9ACB\u90E8\u5230\u722A\u5C16\uFF0C\u6BCF\u6761\u817F\u90FD\u7531\u591A\u6BB5\u8FDE\u6746\u94F0\u63A5\u3002\u89C2\u5BDF\u62AC\u8D77\u7684\u6B65\u8DB3\uFF0C\u770B\u770B\u5173\u8282\u5982\u4F55\u6539\u53D8\u843D\u70B9\u3002",67,23,23,[2.7,-.25,3.6]],["\u52A8\u529B\u6838\u5FC3","\u8179\u90E8\u7684\u5F27\u5F62\u7532\u7247\u6CBF\u94F0\u94FE\u7FFB\u5F00\uFF0C\u9732\u51FA\u53D1\u5149\u6838\u5FC3\u3001\u516D\u7EC4\u6C14\u7F38\u548C\u5468\u56F4\u7684\u4F20\u52A8\u9F7F\u8F6E\u3002",70,46,19,[.35,.35,-1.3]],["\u5C55\u793A\u5C3E\u6247","\u5341\u4E09\u6839\u4E3B\u8F90\u6761\u56F4\u7ED5\u5E95\u5EA7\u8F6C\u52A8\u3002\u957F\u77ED\u6247\u7247\u4EA4\u9519\u5C55\u5F00\uFF0C\u5176\u4E2D\u4E03\u7247\u9876\u7AEF\u5E26\u6709\u73AF\u5F62\u773C\u6591\u3002",15,14,25,[.57,3.19,-2.45]]],bi=(i,t)=>{let e=Wt(i);e&&e.textContent!==t&&(e.textContent=t)},os=0,nr=!1,yg=0,Ln=!0,Uu=!0,Mn=0,Xi=0,Bi=ip(0),In=ip(0),Rr=0,mg=0,un=1,wn=1,Pn=!1,rs=!1,Cn=null,Fu=0,Jo=!1,Ms=[1,0,0,0,0],er=new Map;function ip(i){let[,,t,e,n,s]=Fl[i];return{az:t,el:e,dist:n,target:new $r(...s)}}var gg=[...Wt("steps").querySelectorAll("button")],rb=Fl.map(([i],t)=>{let e=gg[t]||document.createElement("button");return gg[t]||(e.innerHTML="<span>0"+(t+1)+"</span><b>"+i+'</b><svg><use href="#forward"/></svg>',Wt("steps").append(e)),e.onclick=()=>as(t),e}),jo=!1,Kn=!1,ir=0,Qf=-1e3,Bu=null,Nu=!1,ob=["\u52A8\u529B\u6838\u5FC3","\u673A\u67B6","\u7532\u58F3","\u590D\u773C","\u89E6\u80A2","\u6B65\u8DB3","\u722A\u5C16","\u5C3E\u6247"],Kf=Dl.map((i,t)=>{let e=document.createElement("div");return e.className="row",e.innerHTML="<span>"+ob[t]+"</span><b></b><i></i>",Wt("bill").append(e),e}),ab=Array.from({length:8},()=>{let i=document.createElement("i");return Wt("loads").append(i),i}),jf=[];{let i=Wt("eyeGrid");if(i){let t="http://www.w3.org/2000/svg";for(let r=0;r<6;r++){let o=r%3*60+30,a=Math.floor(r/3)*30+15,l=document.createElementNS(t,"circle");l.setAttribute("cx",o),l.setAttribute("cy",a),l.setAttribute("r","10.5"),l.setAttribute("fill","#f2f5f6"),l.setAttribute("stroke","#d7dfe2"),l.setAttribute("stroke-width","1.4");let c=document.createElementNS(t,"line");c.setAttribute("x1",o),c.setAttribute("y1",a),c.setAttribute("x2",o),c.setAttribute("y2",a),c.setAttribute("stroke","#1597a6"),c.setAttribute("stroke-width","1.4"),c.setAttribute("opacity",".55");let h=document.createElementNS(t,"circle");h.setAttribute("cx",o),h.setAttribute("cy",a),h.setAttribute("r","3.6"),h.setAttribute("fill","#1597a6"),i.append(l,c,h),jf.push({cx:o,cy:a,line:c,dot:h})}}}function sp(i){Wt("gauges").hidden=!i,document.body.classList.toggle("meters",i),Wt("panel").setAttribute("aria-pressed",String(i)),Qf=-1e3,Sg(),Ln=!0}Wt("panel").onclick=()=>{Bu=Wt("gauges").hidden,sp(Bu)};Wt("closeGauges")&&(Wt("closeGauges").onclick=()=>{Bu=!1,sp(!1)});function Kr(i){jo=i,Wt("turn").setAttribute("aria-pressed",String(i)),Ln=!0}Wt("turn").onclick=()=>{jo||Jr(),Kr(!jo)};Wt("tags").setAttribute("aria-pressed","true");var lb=[["\u51B0\u84DD",0,"#05b5cc"],["\u6731\u6A59",-184,"#fc6829"],["\u9752\u7EFF",-45,"#34bc75"],["\u94B4\u84DD",45,"#516dec"],["\u73AB\u7EA2",143,"#e33d8f"]],xg=[...Wt("colors").querySelectorAll(".paint")];for(let[i,[t,e,n]]of lb.entries()){let s=xg[i]||document.createElement("button");xg[i]||(s.className="paint",s.title=t,s.setAttribute("aria-label",t),s.style.background=n,s.setAttribute("aria-pressed",String(!i)),Wt("colors").append(s)),s.onclick=()=>{En.style.filter=e?"hue-rotate("+e+"deg)":"none";for(let r of Wt("colors").children)r.setAttribute("aria-pressed",String(r===s))}}var tp=null;function ea(){tp&&tp()}function rp(i){i&&ea(),nr=i,Ln=!0,yg=performance.now()-ir*1e3;let t=nr?"\u6682\u505C\u5BFC\u89C8":Kn?"\u7EE7\u7EED\u5BFC\u89C8":"\u81EA\u52A8\u5BFC\u89C8";Wt("tour").setAttribute("aria-pressed",String(i)),Wt("tour").setAttribute("aria-label",t),Wt("tour").title=t,Wt("tour").querySelector("b").textContent=t,Wt("tour").querySelector("use").setAttribute("href",nr?"#pause":"#play"),document.body.classList.toggle("touring",i)}function Jr(){nr&&rp(!1)}function vg(i){Kn=i,Wt("filmBar").hidden=!i,document.body.classList.toggle("filming",i),Bu===null&&sp(i&&!Pn),bi("hint",i?"\u62D6\u52A8\u65F6\u95F4\u8F74\u5B9A\u4F4D  \xB7  \u70B9\u9009\u7AE0\u8282\u9000\u51FA\u5BFC\u89C8":"\u62D6\u52A8\u65CB\u8F6C  \xB7  \u6EDA\u8F6E\u6216\u53CC\u6307\u7F29\u653E")}function Mg(i){os=i,rb.forEach((t,e)=>{t.classList.toggle("active",e===os),t.setAttribute("aria-current",e===os?"step":"false")}),bi("index","0"+(i+1)+" / 05"),bi("caption",Fl[i][0]),bi("detail",Fl[i][1])}function as(i){i===3&&ea(),Kn&&(vg(!1),ir=0,Mn=0),rp(!1),Kr(!1),Mg((i+5)%5),In=ip(os),Xi=0,Fu=0,Ln=!0}function ep(){if(nr)return Jr();ea(),Kn||(ir=0,vg(!0)),ir>=24.495&&(ir=0),Kr(!1),Ou=!0,rp(!0)}var Ou=!1;Wt("time").oninput=()=>{Jr(),ea(),ir=Number(Wt("time").value),Ou=Ln=!0};function np(){let i=[18.5,13.5,16,15.5,16][os];return Math.max(i,24.5*xi((-In.el+12)/61,0,1))}function Bl(i){Jr(),Kr(!1),In.dist=xi(In.dist*i,np(),Math.max(60,Bi.dist)),Ln=!0}as(0);Wt("tour").onclick=ep;Wt("split").oninput=()=>{ea(),Kr(!1),Xi=Number(Wt("split").value)/100,Ln=!0};Wt("explode").onclick=()=>{ea(),Kn&&as(0),Kr(!1),Xi=Xi>.02?0:1,Ln=!0};Wt("tags").onclick=()=>{Uu=!Uu,Wt("tags").setAttribute("aria-pressed",String(Uu)),Ln=!0};Wt("zoomIn").onclick=()=>Bl(.8);Wt("zoomOut").onclick=()=>Bl(1.25);Wt("resetView").onclick=()=>as(0);var Ol=!1;function ta(i=!1){Ol=i;let t=i?"\u9000\u51FA\u7F51\u9875\u5168\u5C4F":document.fullscreenElement?"\u9000\u51FA\u5168\u5C4F":document.fullscreenEnabled?"\u5168\u5C4F":"\u7F51\u9875\u5168\u5C4F";document.body.classList.toggle("fit",i),Wt("full").setAttribute("aria-pressed",String(i||!!document.fullscreenElement)),Wt("full").title=t,Wt("full").setAttribute("aria-label",t),Ln=!0}ta();document.addEventListener("fullscreenchange",()=>ta());Wt("full").onclick=async()=>{if(Ol)return ta();if(document.fullscreenElement)return document.exitFullscreen().catch(()=>ta());if(document.fullscreenEnabled)try{await document.documentElement.requestFullscreen();return}catch{}ta(!0)};Wt("about").onclick=()=>{Jr(),Wt("help").showModal()};Wt("close").onclick=()=>Wt("help").close();Wt("help").onclick=i=>{i.target===Wt("help")&&i.clientX<Wt("help").getBoundingClientRect().left&&Wt("help").close()};addEventListener("keydown",i=>{if(Ol&&i.key==="Escape"){ta();return}if(!(Wt("help").open||i.target.tagName==="INPUT"||i.altKey||i.ctrlKey||i.metaKey)){if(i.key.toLowerCase()==="t")ep();else if(i.key.toLowerCase()==="e")Wt("explode").click();else if(/^[1-5]$/.test(i.key))as(+i.key-1);else if(i.key==="ArrowRight")as(os+1);else if(i.key==="ArrowLeft")as(os-1);else if(i.code==="Space"&&i.target.tagName!=="BUTTON")ep();else if(i.key.toLowerCase()==="r")as(0);else if(i.key==="+"||i.key==="=")Bl(.8);else if(i.key==="-")Bl(1.25);else return;i.preventDefault()}});var Cr=null,Qo=null;function Sg(){let i=Ko.getBoundingClientRect(),t=document.querySelector(".readout")?.getBoundingClientRect();t&&t.width>0&&(Cr={left:t.left-i.left,top:t.top-i.top,right:t.right-i.left,bottom:t.bottom-i.top});let e=Wt("gauges").hidden?null:Wt("gauges").getBoundingClientRect();Qo=e&&e.width>0?{left:e.left-i.left,top:e.top-i.top,right:e.right-i.left,bottom:e.bottom-i.top}:null}var cb=new $r;function Zr(i,t,e,n,s){let r=document.createElement("button");r.className="pin",r.innerHTML="<i></i><b>"+t+"</b>",r.onclick=()=>as(e),r.setAttribute("aria-label",t),Wt("labels").append(r);let o=document.createElementNS("http://www.w3.org/2000/svg","g");return o.innerHTML='<path fill="none" stroke="#555e58" stroke-opacity=".66" stroke-width="1"/><circle r="4.5" stroke="#fff" stroke-width="1.8" fill="#f45c2c"/>',Wt("wires").append(o),(a,l)=>{let c=i.getWorldPosition(cb).project(a),h=(c.x+1)*un/2,u=(1-c.y)*wn/2,d=Pn?.36:rs?.52:xi(un/1440,.62,1.26),f=(r.offsetWidth||66)/2,m=(r.offsetHeight||28)/2,x=xi(h+n*d,Pn?38:un*.255,un-(Pn?45:rs?68:118)),g=xi(u+s*d,Pn?wn*.18:rs?24:52,wn*(Pn?.66:rs?.74:.79));if(Cr&&!Pn){let M=f+14,T=m+12;if(x+M>Cr.left&&x-M<Cr.right&&g+T>Cr.top&&g-T<Cr.bottom){let v=Cr.bottom+m+12;v<wn*.72?(g=v,x=Math.min(x,un-(rs?78:118))):x=Math.max(un*.28,Cr.left-M-8)}}let p=Qo&&!Pn&&x+f+8>Qo.left&&x-f-8<Qo.right&&g+m+8>Qo.top&&g-m-8<Qo.bottom,y=l||p||c.z>1||c.z<-1||h<0||h>un||u<0||u>wn||Math.hypot(h-x,g-u)<28;if(r.style.display=o.style.display=y?"none":"",y)return;r.style.left=x+"px",r.style.top=g+"px",o.firstChild.setAttribute("d","M"+h+","+u+" L"+(x-Math.sign(x-h||n)*Math.min(56,Math.abs(x-h)*.48))+","+g+" H"+x);let S=o.lastChild;S.setAttribute("cx",h),S.setAttribute("cy",u)}}var _g=()=>new Promise(i=>setTimeout(i,0));async function hb(){let i=new URLSearchParams(location.search).get("bust")||"",t=fetch(new URL("./shells-fast.bin",import.meta.url)).then(If);un=Ko.clientWidth,wn=Ko.clientHeight,Pn=un<=760||un<=1024&&un<wn,rs=!Pn&&wn<=520&&un>wn;let e=Pn||rs,n=new tu({canvas:En,antialias:e,alpha:!1,powerPreference:"high-performance"});n.outputColorSpace=On,n.setClearColor(16777215),n.transmissionResolutionScale=.55;let s=new ji,r=new si(24,un/Math.max(1,wn),.1,600);for(let[N,X,ht,H]of[[-4.2,8.6,4.8,.8],[5,1.5,3.5,.55],[2,3.5,-6,.9]]){let q=new nl(16777215,H);q.position.set(N,X,ht),q.updateMatrixWorld(!0),q.target.updateMatrixWorld(!0),s.add(q)}let o=new ja(15989503,15459802,.45);o.updateMatrixWorld(!0),s.add(o);let a=new Vs(ou.cyan.glow,30,4.5,2),l=new Vs(ou.cyan.glow,12,2.6,2);s.add(a,l);let c=R0(32,3);s.environment=c,s.environmentIntensity=.24;let h=ug(),u=dg(n,s,r,h.tex,c);vn.tEarlyShadersKicked=performance.now();let d=await t;vn.tFastFetched=performance.now();let f=C0(d);vn.tFastDecoded=performance.now(),await _g(),s.environment=f.roomEnv,c.dispose();let m=E0(ou.cyan,{darkEnv:f.darkEnv}),x=ag(m,{bodyY:0,floorY:-1.6,lib:f.lib,baked:f,darkEnv:f.darkEnv,bust:i,reactorLight:a,crownLight:l});vn.tSpiderBuilt=performance.now();let{root:g,ex:p,fp:y,legs:S,eyes:M,spokes:T,anchors:v}=x;g.rotation.order="YXZ",s.add(g);let _=p.parts.filter(N=>N.rate||N.layer==="eyes"||N.layer==="shell"||N.layer==="legs"||N.name==="PISTON ROD"||N.name==="CROWN DISC"),E=!0,P=new Ke,R=null;function b(){let N={},X=0;for(let ht of p.parts){let H=N[ht.layer]||(N[ht.layer]={placed:0,total:0});H.placed+=ht.count,H.total+=ht.count,X+=ht.count}return{placed:X,total:X,perLayer:N}}let D=document.createElement("canvas");D.width=D.height=128;let B=D.getContext("2d"),L=B.createRadialGradient(64,64,0,64,64,64);L.addColorStop(0,"rgba(27,38,44,.8)"),L.addColorStop(.47,"rgba(27,38,44,.34)"),L.addColorStop(1,"rgba(27,38,44,0)"),B.fillStyle=L,B.fillRect(0,0,128,128);let V=new kr(D),et=(N,X,ht)=>{let H=new Te(new Hs(N,X),new Ii({map:V,transparent:!0,depthWrite:!1,opacity:ht,toneMapped:!1}));return H.rotation.x=-Math.PI/2,H.position.y=-1.61,H.updateMatrixWorld(!0),s.add(H),H},O=et(11,15,.29);O.position.z=1.5,O.updateMatrixWorld(!0);let K=S.map(()=>et(1.5,1.55,.31));x.applyBakedFlatpack(f.fpBaked,ru.plan);let W=y.floorBox,$=W.getCenter(new $r),J=W.getSize(new $r),dt={x:$.x,y:-1.6,z:$.z,dist:0},nt=new Map(p.parts.map(N=>[N.obj,N.layer])),z=new sl;z.layers.enable(2);let ut=[Zr(M[1].ball,"\u590D\u773C",1,-183,-45),Zr(T[8].spot,"\u5C3E\u6247",4,134,12),Zr(S[2].tibia,"\u6B65\u8DB3",2,185,38)],yt=[null,Zr(M[0].ball,"\u4E3B\u955C\u7247",1,172,-99),Zr(S[2].tibia,"\u819D\u5173\u8282",2,180,-67),Zr(v.engine,"\u52A8\u529B\u6838\u5FC3",3,156,-106),Zr(T[8].spot,"\u773C\u6591",4,141,-66)];function It(){un=Ko.clientWidth,wn=Ko.clientHeight,Pn=un<=760||un<=1024&&un<wn,rs=!Pn&&wn<=520&&un>wn,n.setPixelRatio(Math.min(devicePixelRatio,Math.sqrt(23e5/Math.max(1,un*wn)),2)),n.setSize(un,wn,!1),r.aspect=un/Math.max(1,wn),r.updateProjectionMatrix(),Sg(),Ln=!0}It(),new ResizeObserver(It).observe(Ko);function vt(N){let X=En.getBoundingClientRect();z.setFromCamera(new _t((N.clientX-X.left)/X.width*2-1,1-(N.clientY-X.top)/X.height*2),r);for(let ht of z.intersectObject(g)){let H,q=ht.object,mt=!0;for(;q;)q.visible||(mt=!1),H??=nt.get(q),q=q.parent;if(mt&&H){as({fan:4,legs:2,claws:2,eyes:1,palps:1,shell:3,core:3,frame:3}[H]||0);return}}}function Bt(){let[N,X]=er.values();return X?Math.hypot(N.x-X.x,N.y-X.y):0}En.addEventListener("pointerdown",N=>{Jr(),Kr(!1),En.setPointerCapture(N.pointerId),er.set(N.pointerId,{x:N.clientX,y:N.clientY}),Cn={x:N.clientX,y:N.clientY,d:Bt(),m:er.size>1?99:0},En.style.cursor="grabbing"}),En.addEventListener("pointermove",N=>{if(!Cn||!er.has(N.pointerId))return;let X=N.clientX-Cn.x,ht=N.clientY-Cn.y;if(er.set(N.pointerId,{x:N.clientX,y:N.clientY}),Cn.x=N.clientX,Cn.y=N.clientY,Cn.m+=Math.hypot(X,ht),Ln=!0,er.size>1){let H=Bt();H>1&&Cn.d>1&&(In.dist=xi(In.dist*Cn.d/H,np(),Math.max(60,Bi.dist))),Cn.d=H}else In.az-=X*210/Math.min(un,wn),In.el=xi(In.el+ht*170/Math.min(un,wn),-75,87),In.dist=Math.max(np(),In.dist)});function Jt(N){er.delete(N.pointerId),er.size?Cn={...[...er.values()][0],m:99,d:Bt()}:(!Kn&&N.type==="pointerup"&&Cn&&Cn.m<5&&vt(N),Cn=null,Ln=!0,En.style.cursor="grab")}En.addEventListener("pointerup",Jt),En.addEventListener("pointercancel",Jt),En.addEventListener("wheel",N=>{N.preventDefault(),Bl(Math.exp(xi(N.deltaY,-150,150)*.00165))},{passive:!1}),En.ondblclick=()=>as(0),await _g();let Tt=new Set([g]);for(let N of p.parts)Tt.add(N.obj);for(let N of y.parts)Tt.add(N.obj);for(let N of S)Tt.add(N.legRoot),Tt.add(N.coxa),Tt.add(N.femur),Tt.add(N.tibia),Tt.add(N.tarsus),Tt.add(N.blade);for(let N of M){Tt.add(N.anchor),Tt.add(N.ball);for(let X of N.ball.children)Tt.add(X)}for(let N of T)Tt.add(N.spoke);for(let N of x.dynamicNodes||[])Tt.add(N);function ee(N){N.traverse(X=>{X.isMesh&&!Tt.has(X)&&(X.updateMatrix(),X.matrixAutoUpdate=!1)})}ee(g);let pe=new Map([[x.materials.armor,5],[x.materials.clawMat,4]]),at=fg(s,g,h,pe),St=pg(n,s,r,x,at,!e);s.updateMatrixWorld(!0),s.matrixWorldAutoUpdate=!1,vn.tBatched=performance.now(),await u,vn.tFrame1Compiled=performance.now(),tp=()=>{if(x.deferredDone&&!at.hasPendingDeferred)return;let N=x.flushDeferred();if(N.length){for(let X of x.spinners)Tt.add(X.obj);for(let X of x.slides)Tt.add(X.obj);for(let X of N)Tt.has(X)||(X.updateMatrix(),X.matrixAutoUpdate=!1);at.queueDeferred(N)}for(at.sealDeferredChunks();at.hasPendingDeferred;)at.flushOneDeferredChunk();for(let X of p.parts)nt.has(X.obj)||nt.set(X.obj,X.layer);R=null,St.refreshGlassMeshes(),g.updateMatrixWorld(!0),at.sync(!1),Ln=!0};let wt=!1,Lt=null,Pt=!1,ce=0,Kt=!1,jt="fast";En.dataset.stage=jt;function xe(){wt||(wt=!0,fetch(new URL("./shells-hi.bin",import.meta.url)).then(If).then(N=>{Lt=I0(N),vn.tHiFetched=performance.now()}).catch(N=>console.warn("shells-hi skipped:",N)))}function be(){if(Cn)return;let N=performance.now();if(wt||xe(),!St.shadersDone){let X=St.stepShaderUpgrade();if(X.changed&&(Ln=!0),St.shadersDone&&(vn.tShadersDone=performance.now(),jt==="fast"&&(jt="shaded",En.dataset.stage=jt)),X.tag){U(X.tag,performance.now()-N);return}}if(Lt&&!Pt){if(!Lt.done){Lt.step(6),U("hi-decode",performance.now()-N);return}if(ce<x.shellBindings.length){let ht=Math.min(x.shellBindings.length,ce+10);for(;ce<ht;ce++){let H=x.shellBindings[ce],q=Lt.get(H.name);q&&((H.k!==1||H.f!==1)&&q.scale(H.f,H.k,H.f),H.center&&q.translate(-H.center.x,-H.center.y,-H.center.z),H.mesh.geometry=q)}U("hi-bind",performance.now()-N);return}Kt||(Kt=!0,at.queueHiMaterials([x.materials.armor,x.materials.clawMat]));let X=at.stepHiSlotBuild();Ln=!0,X&&(Pt=!0,vn.tHiDone=performance.now(),En.dataset.lod="2"),U("hi-slot",performance.now()-N);return}if(!x.deferredDone){let{added:X,done:ht}=x.stepDeferred(6);if(X.length){for(let H of x.spinners)Tt.add(H.obj);for(let H of x.slides)Tt.add(H.obj);for(let H of X)Tt.has(H)||(H.updateMatrix(),H.matrixAutoUpdate=!1);at.queueDeferred(X)}if(ht){at.sealDeferredChunks();for(let H of p.parts)nt.has(H.obj)||nt.set(H.obj,H.layer);R=null,vn.tDeferredBuilt=performance.now()}U("def-build",performance.now()-N);return}if(at.hasPendingDeferred){at.flushOneDeferredChunk(),at.hasPendingDeferred||(St.refreshGlassMeshes(),vn.tDeferredUploaded=performance.now(),g.updateMatrixWorld(!0),at.sync(!Kn&&Mn<.001),Ln=!0),U("def-upload",performance.now()-N);return}St.shadersDone&&x.deferredDone&&!at.hasPendingDeferred&&Pt&&jt!=="full"&&(jt="full",En.dataset.stage=jt)}function U(N,X){vn.stalls.push([N,+X.toFixed(1)]),X>vn.maxUpgradeStall&&(vn.maxUpgradeStall=+X.toFixed(1)),En.dataset.maxStall=String(vn.maxUpgradeStall)}let Ct=new $r,Mt=new he,Xt=new $r,gt=[["\u6574\u673A\u5F85\u673A",0],["\u65AD\u7535\u6536\u6247",2.04],["\u6563\u4EF6\u94FA\u6392",2.34],["\u5206\u5C42\u88C5\u914D",4.185],["\u901A\u7535\u5C55\u5F00",10.19],["\u590D\u773C\u626B\u63CF",11.73],["\u6253\u5F00\u7532\u58F3",14.29],["\u65CB\u8F6C\u62C6\u89E3",16.84],["\u91CD\u65B0\u7EC4\u88C5",19.39],["\u5C55\u793A\u821E",20.42]],me=null,zt=null;function ie(N,X){me=N,zt=X}function I(){let N=ir,X=ru.state(N),ht=X.body;g.position.copy(ht.pos),g.rotation.set(ht.pitch*Ar,ht.yaw*Ar,ht.roll*Ar),g.updateMatrixWorld(!0),y.restore();let H=p.pose(X.apart,X.spinT);x.pose({...X,rootInv:Mt.copy(g.matrixWorld).invert()});let q=y.apply(N);H.placed=0;for(let At of Dl){let qt=H.perLayer[At],Ee=q.perLayer[At];qt&&(Ee&&(qt.placed=Math.min(qt.placed,Math.round(Ee.placed/Math.max(1,Ee.total)*qt.total))),H.placed+=qt.placed)}ie(X,H);let mt=gt.filter(At=>N>=At[1]).at(-1)[0];if(Wt("phase").textContent!==mt){bi("phase",mt),En.dataset.phase=mt;let At=N>=20.42?4:N>=16.84?0:N>=14.29?3:N>=11.73?1:N>=10.19?4:0;Mg(At),At===0&&(bi("caption",mt),bi("detail",N<2.04?Fl[0][1]:N<4.185?"\u6B65\u8DB3\u6536\u62E2\uFF0C\u7532\u7247\u4E0E\u8FDE\u6746\u6309\u88C5\u914D\u7EC4\u5E73\u94FA\u3002":N<10.19?"\u5148\u88C5\u6838\u5FC3\u4E0E\u673A\u67B6\uFF0C\u518D\u88C5\u7532\u58F3\u3001\u590D\u773C\u3001\u6B65\u8DB3\u548C\u5C3E\u6247\u3002":"\u673A\u8EAB\u7ED5\u7AD6\u8F74\u65CB\u8F6C\uFF0C\u5404\u7EC4\u4EF6\u6309\u5C42\u5206\u5F00\uFF0C\u518D\u56DE\u5230\u539F\u4F4D\u3002"))}let F=2*Math.tan(12*Ar),ct=Math.max(1,(Pn?.97:1.38)/r.aspect);dt.dist=Math.max((J.z+.4)/(.69*F),(J.x+.4)/((Pn?.78:.6)*F*r.aspect))/ct;let Q=ru.camAt(N,ht,{eye:v.eye.getWorldPosition(Ct).toArray(),flat:dt}),xt=xi((Q.dist-40)/Math.max(1,dt.dist-40),0,1),Rt=(Pn?1.32:1.15)*(1-xt)+xt;In={az:Q.az/Ar,el:Q.el/Ar,dist:Q.dist*Rt,target:new $r(...Q.target)},Bi={...In,target:In.target.clone()},Mn=X.apart,Wt("time").value=N,bi("clock",N.toFixed(1)+" / 24.5 s"),Wt("meter").style.transform="scaleX("+N/24.5+")",En.dataset.time=N.toFixed(3)}function w(N){if(Wt("gauges").hidden||N-Qf<86||!me)return;Qf=N;let X=me;if(jf.length){let ht=X.eyes>.3?X.eye>.1?"\u590D\u773C\u5F00\u542F":"\u626B\u63CF\u4E2D":"\u4F11\u7720";bi("eyeStatus",ht);for(let H=0;H<6;H++){let q=x.eyes[H],mt=jf[H];if(!q||!mt)continue;Xt.set(0,0,1).applyQuaternion(q.ball.quaternion);let F=xi(Xt.x*2.4,-1,1),ct=xi(-Xt.y*2.4,-1,1),Q=(mt.cx+6.5*F).toFixed(1),xt=(mt.cy+6.5*ct).toFixed(1);mt.dot.setAttribute("cx",Q),mt.dot.setAttribute("cy",xt),mt.dot.setAttribute("opacity",(.25+.75*xi(X.eyes,0,1)).toFixed(2)),mt.line.setAttribute("x2",Q),mt.line.setAttribute("y2",xt)}}bi("rpm",Math.round(1300*X.motor).toLocaleString("en-US")+" rpm"),bi("spread",Math.round(192*X.fan*(1+.04*X.dance))+"\xB0"),bi("power",Math.round(X.power*(97-.06*(X.t%24.5)))+"%"),S.forEach((ht,H)=>{let q=ht.blade.matrixWorld.elements,mt=ht.bladeSupport,F=1/0;if(mt)for(let Q=0;Q<mt.length;Q+=3)F=Math.min(F,q[1]*mt[Q]+q[5]*mt[Q+1]+q[9]*mt[Q+2]+q[13]);else{let Q=ht.blade.geometry.attributes.position;for(let xt=0;xt<Q.count;xt++)F=Math.min(F,q[1]*Q.getX(xt)+q[5]*Q.getY(xt)+q[9]*Q.getZ(xt)+q[13])}let ct=X.apart>.02||["drop","flat","build"].includes(X.build)?0:xi(1-(F+1.6)/.025,0,1)*(.55+.25*Math.sin(X.t*3.1+ht.i*1.3+(ht.s>0?0:1.7))*X.life+.2*X.power);ab[H].style.transform="scaleY("+Math.max(.07,ct)+")"}),Dl.forEach((ht,H)=>{let q=zt?.perLayer?.[ht];if(!q)return;let mt=ht==="core"&&!x.deferredDone?400:q.total,F=ht==="core"&&!x.deferredDone?400:q.placed,ct=F+" / "+mt;Kf[H].children[1].textContent!==ct&&(Kf[H].children[1].textContent=ct,Kf[H].lastChild.style.transform="scaleX("+F/Math.max(1,mt)+")")})}let Z=0;function tt(N){if(requestAnimationFrame(tt),document.hidden)return;if(Jo&&Z>0&&jt!=="full"){let Fn=+(N-Z).toFixed(1);Fn>vn.maxRafGap&&(vn.maxRafGap=Fn)}if(Z=N,Jo&&jt!=="full"&&be(),!Ln&&!nr&&!jo&&!Cn&&Kn&&!St.glowFading)return;let X=Math.min(.09,(N-mg||16)/1e3),ht=1-Math.exp(-X*(Cn?26:8));mg=N,Rr+=X,Fu+=X;let H=!1;if(Kn&&(nr||Ou))nr&&(ir=xi((N-yg)/1e3,0,24.5)),I(),H=!0,Ou=!1,Nu=!0,Ln=!1,ir===24.5&&nr&&Jr();else{jo&&(In.az+=X*19);let Fn=((In.az-Bi.az+540)%360+360)%360-180;if(Bi.az+=Fn*ht,Bi.el+=(In.el-Bi.el)*ht,Bi.dist+=(In.dist-Bi.dist)*ht,Bi.target.lerp(In.target,ht),!Kn&&(!Cn||!zt||Nu||Mn!==Xi)){Nu&&(y.restore(),Nu=!1,E=!0,g.rotation.set(0,0,0),Wt("meter").style.transform="scaleX(0)"),Ms.forEach((di,An)=>Ms[An]+=((An===os?1:0)-di)*ht),Mn+=(Xi-Mn)*(1-Math.exp(-X*6)),Math.abs(Xi-Mn)<.001&&(Mn=Xi);let ui=Ms[4]*(.55+.45*Math.sin(Fu*2.4))*(1-Mn);g.position.y=.018*Math.sin(Rr*2.8),g.rotation.set(0,0,ui*.028*Math.sin(Rr*3.4)),g.updateMatrix(),g.matrixWorld.copy(g.matrix);let Ss;if(Mn===0&&!E){for(let di=0;di<_.length;di++){let An=_[di];An.obj.position.copy(An.home),An.obj.quaternion.copy(An.q0),An.rate&&An.obj.quaternion.multiply(P.setFromAxisAngle(An.raxis,An.rate*Rr))}R||(R=b()),Ss=R}else Ss=p.pose(Mn,Rr),E=Mn>0;let qi={t:Rr,rootInv:Mt.copy(g.matrixWorld).invert(),apart:Mn,spinT:Rr,life:.75,power:1,glow:.75+.17*Math.sin(Rr*2.4),eyes:.92,eye:Ms[1]*(1-Mn)*.78,shell:Ms[3]*(1-Mn),leg:Ms[2]*.26*(1-Mn),legIndex:1,dance:ui,fan:1-.8*Ms[3]-.42*Ms[4]*Math.exp(-1.4*Fu),motor:1+5*Math.max(Ms[1],Ms[3],ui*.6)};x.pose(qi),ie(qi,Ss),H=!0}Ln=Math.abs(Fn)>.05||Math.abs(Bi.dist-In.dist)>.01||Math.abs(Bi.el-In.el)>.05||!Kn&&Mn!==Xi||!!Cn}if(H){g.updateMatrixWorld(!0),at.sync(!Kn&&Mn<.001);let Fn=Kn&&["drop","flat","build"].includes(me.build);O.material.opacity=Fn?.05:.29-.16*Mn,S.forEach((ui,Ss)=>{let qi=ui.tarsus.localToWorld(Ct.set(0,ui.len.ls,0)),di=K[Ss];di.position.x=qi.x,di.position.z=qi.z,di.updateMatrixWorld(),di.material.opacity=Fn?0:.34*(1-Mn)*xi(1-(qi.y+1.6)*1.7,0,1)})}let{az:q,el:mt,dist:F,target:ct}=Bi,Q=q*Ar,xt=mt*Ar,Rt=(F+(Kn?0:Mn*13))*Math.max(1,(Pn?.97:1.38)/r.aspect);r.position.set(Math.sin(Q)*Math.cos(xt),Math.sin(xt),Math.cos(Q)*Math.cos(xt)).multiplyScalar(Rt).add(ct),r.lookAt(ct);let At=Pn&&!Wt("gauges").hidden?.175:.083,qt=Ol?0:Pn?At:rs?.035:.058,Ee=Ol||Pn?0:rs&&!Wt("gauges").hidden?-.045:Kn?.028:os===0?.066:.099;r.setViewOffset(un,wn,-un*Ee,wn*qt,un,wn);let Et=performance.now();r.updateMatrixWorld();let re=St.shaderCount;St.setAllowTransmission(!Pn&&!rs),St.render(!!Cn,Ln||Kn||jo);let Me=performance.now()-Et;if(Jo&&Me>vn.maxRenderMs&&(vn.maxRenderMs=+Me.toFixed(1)),Jo&&Me>25&&vn.renderSpikes.push([jt,vn.stalls.at(-1)?.[0]||"",+Me.toFixed(1),re,St.shaderCount]),En.dataset.cost=Me.toFixed(2),En.dataset.orbit=[q.toFixed(2),mt.toFixed(2),F.toFixed(2)].join(","),En.dataset.azimuth=q.toFixed(2),En.dataset.shaders=String(St.shaderCount),Jo||(vn.tFirstFrame=performance.now(),vn.firstFrameShaders=St.shaderCount,document.body.classList.add("ready"),Jo=!0,xe()),Cn){Wt("labels").hidden=!0,Wt("wires").style.display="none";return}Wt("labels").hidden=!1,Wt("wires").style.display="";let Ot=!Uu||Kn||Mn>.04;ut.forEach(Fn=>Fn(r,Ot||os!==0||F<28||mt<0)),yt.forEach((Fn,ui)=>{Fn&&Fn(r,Ot||ui!==os)});let qe=Math.round(Mn*100),Tn=!x.deferredDone&&Mn<.02&&!Kn?4002:zt.placed;bi("count",Tn.toLocaleString("en-US")),bi("extent",qe+"%"),Wt("split").style.setProperty("--progress",Xi*100+"%"),Wt("split").value=Xi*100;let _i=Xi>.02?"\u7EC4\u88C5":"\u62C6\u89E3";Wt("explode").querySelector("b").textContent!==_i&&(Wt("explode").querySelector("b").textContent=_i),w(N)}requestAnimationFrame(tt)}hb().catch(i=>{console.error(i),Wt("load").textContent="\u65E0\u6CD5\u52A0\u8F7D\u4E09\u7EF4\u6A21\u578B\uFF0C\u70B9\u51FB\u91CD\u8BD5",Wt("load").onclick=()=>location.reload(),Wt("load").style.pointerEvents="auto"});
