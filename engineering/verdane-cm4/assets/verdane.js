(()=>{/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Oi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Bi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Uu=0,Uc=1,Fu=2;var ds=1,Ou=2,sr=3,zi=0,rn=1,un=2,Qn=0,rr=1,Fc=2,Oc=3,Bc=4,Bu=5;var fs=100,zu=101,ku=102,Vu=103,Gu=104,Hu=200,Wu=201,Xu=202,qu=203,zc=204,kc=205,Yu=206,Zu=207,Ju=208,Ku=209,ju=210,Qu=211,$u=212,td=213,ed=214,Qo=0,$o=1,ta=2,Hs=3,ea=4,na=5,ia=6,sa=7,Vc=0,nd=1,id=2,Hn=0,Gc=1,Hc=2,Wc=3,Xc=4,qc=5,Yc=6,io=7;var Zc=300,ki=301,ps=302,Ua=303,Fa=304,ms=306,ra=1e3,Jn=1001,oa=1002,ze=1003,sd=1004;var so=1005;var Le=1006,Oa=1007;var Vi=1008;var dn=1009,Jc=1010,Kc=1011,or=1012,Ba=1013,Wn=1014,Xn=1015,En=1016,za=1017,ka=1018,ar=1020,jc=35902,Qc=35899,$c=1021,th=1022,fn=1023,Kn=1026,Gi=1027,eh=1028,Va=1029,Hi=1030,Ga=1031;var Ha=1033,ro=33776,oo=33777,ao=33778,lo=33779,Wa=35840,Xa=35841,qa=35842,Ya=35843,Za=36196,Ja=37492,Ka=37496,ja=37488,Qa=37489,co=37490,$a=37491,tl=37808,el=37809,nl=37810,il=37811,sl=37812,rl=37813,ol=37814,al=37815,ll=37816,cl=37817,hl=37818,ul=37819,dl=37820,fl=37821,pl=36492,ml=36494,gl=36495,_l=36283,xl=36284,ho=36285,yl=36286;var Ar=2300,aa=2301,Ko=2302,Tc=2303,wc=2400,Ec=2401,Ac=2402;var rd=3200;var vl=0,od=1,pi="",He="srgb",rs="srgb-linear",Cr="linear",he="srgb";var jo=7680;var ad=519,ld=512,cd=513,hd=514,Ml=515,ud=516,dd=517,Sl=518,fd=519,pd=35044;var nh="300 es",kn=2e3,Ws=2001;function Xf(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function qf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Rr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function md(){let i=Rr("canvas");return i.style.display="block",i}var eu={},Xs=null;function ih(...i){let t="THREE."+i.shift();Xs?Xs("log",t,...i):console.log(t,...i)}function gd(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Wt(...i){i=gd(i);let t="THREE."+i.shift();if(Xs)Xs("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Zt(...i){i=gd(i);let t="THREE."+i.shift();if(Xs)Xs("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function ss(...i){let t=i.join(" ");t in eu||(eu[t]=!0,Wt(...i))}function _d(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var xd={[Qo]:$o,[ta]:ia,[ea]:sa,[Hs]:na,[$o]:Qo,[ia]:ta,[sa]:ea,[na]:Hs},Vn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Je=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],nu=1234567,Vs=Math.PI/180,qs=180/Math.PI;function gs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Je[i&255]+Je[i>>8&255]+Je[i>>16&255]+Je[i>>24&255]+"-"+Je[t&255]+Je[t>>8&255]+"-"+Je[t>>16&15|64]+Je[t>>24&255]+"-"+Je[e&63|128]+Je[e>>8&255]+"-"+Je[e>>16&255]+Je[e>>24&255]+Je[n&255]+Je[n>>8&255]+Je[n>>16&255]+Je[n>>24&255]).toLowerCase()}function jt(i,t,e){return Math.max(t,Math.min(e,i))}function sh(i,t){return(i%t+t)%t}function Yf(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Zf(i,t,e){return i!==t?(e-i)/(t-i):0}function Tr(i,t,e){return(1-e)*i+e*t}function Jf(i,t,e,n){return Tr(i,t,1-Math.exp(-e*n))}function Kf(i,t=1){return t-Math.abs(sh(i,t*2)-t)}function jf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Qf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function $f(i,t){return i+Math.floor(Math.random()*(t-i+1))}function tp(i,t){return i+Math.random()*(t-i)}function ep(i){return i*(.5-Math.random())}function np(i){i!==void 0&&(nu=i);let t=nu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function ip(i){return i*Vs}function sp(i){return i*qs}function rp(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function op(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function ap(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function lp(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),h=o((t+n)/2),d=r((t-n)/2),u=o((t-n)/2),f=r((n-t)/2),m=o((n-t)/2);switch(s){case"XYX":i.set(a*h,c*d,c*u,a*l);break;case"YZY":i.set(c*u,a*h,c*d,a*l);break;case"ZXZ":i.set(c*d,c*u,a*h,a*l);break;case"XZX":i.set(a*h,c*m,c*f,a*l);break;case"YXY":i.set(c*f,a*h,c*m,a*l);break;case"ZYZ":i.set(c*m,c*f,a*h,a*l);break;default:Wt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ks(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:case Uint8ClampedArray:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function en(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var _s={DEG2RAD:Vs,RAD2DEG:qs,generateUUID:gs,clamp:jt,euclideanModulo:sh,mapLinear:Yf,inverseLerp:Zf,lerp:Tr,damp:Jf,pingpong:Kf,smoothstep:jf,smootherstep:Qf,randInt:$f,randFloat:tp,randFloatSpread:ep,seededRandom:np,degToRad:ip,radToDeg:sp,isPowerOfTwo:rp,ceilPowerOfTwo:op,floorPowerOfTwo:ap,setQuaternionFromProperEuler:lp,normalize:en,denormalize:ks},dt=class i{static{i.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},We=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],d=n[s+3],u=r[o+0],f=r[o+1],m=r[o+2],x=r[o+3];if(d!==x||c!==u||l!==f||h!==m){let g=c*u+l*f+h*m+d*x;g<0&&(u=-u,f=-f,m=-m,x=-x,g=-g);let p=1-a;if(g<.9995){let T=Math.acos(g),A=Math.sin(T);p=Math.sin(p*T)/A,a=Math.sin(a*T)/A,c=c*p+u*a,l=l*p+f*a,h=h*p+m*a,d=d*p+x*a}else{c=c*p+u*a,l=l*p+f*a,h=h*p+m*a,d=d*p+x*a;let T=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=T,l*=T,h*=T,d*=T}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],d=r[o],u=r[o+1],f=r[o+2],m=r[o+3];return t[e]=a*m+h*d+c*f-l*u,t[e+1]=c*m+h*u+l*d-a*f,t[e+2]=l*m+h*f+a*u-c*d,t[e+3]=h*m-a*d-c*u-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),d=a(r/2),u=c(n/2),f=c(s/2),m=c(r/2);switch(o){case"XYZ":this._x=u*h*d+l*f*m,this._y=l*f*d-u*h*m,this._z=l*h*m+u*f*d,this._w=l*h*d-u*f*m;break;case"YXZ":this._x=u*h*d+l*f*m,this._y=l*f*d-u*h*m,this._z=l*h*m-u*f*d,this._w=l*h*d+u*f*m;break;case"ZXY":this._x=u*h*d-l*f*m,this._y=l*f*d+u*h*m,this._z=l*h*m+u*f*d,this._w=l*h*d-u*f*m;break;case"ZYX":this._x=u*h*d-l*f*m,this._y=l*f*d+u*h*m,this._z=l*h*m-u*f*d,this._w=l*h*d+u*f*m;break;case"YZX":this._x=u*h*d+l*f*m,this._y=l*f*d+u*h*m,this._z=l*h*m-u*f*d,this._w=l*h*d-u*f*m;break;case"XZY":this._x=u*h*d-l*f*m,this._y=l*f*d-u*h*m,this._z=l*h*m+u*f*d,this._w=l*h*d+u*f*m;break;default:Wt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],d=e[10],u=n+a+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(n>a&&n>d){let f=2*Math.sqrt(1+n-a-d);this._w=(h-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>d){let f=2*Math.sqrt(1+a-n-d);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+d-n-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(jt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-e;if(a<.9995){let l=Math.acos(a),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class i{static{i.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(iu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(iu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),d=2*(r*n-o*e);return this.x=e+c*l+o*d-a*h,this.y=n+c*h+a*l-r*d,this.z=s+c*d+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this.z=jt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this.z=jt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ql.copy(this).projectOnVector(t),this.sub(Ql)}reflect(t){return this.sub(Ql.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ql=new D,iu=new We,Kt=class i{static{i.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],d=n[7],u=n[2],f=n[5],m=n[8],x=s[0],g=s[3],p=s[6],T=s[1],A=s[4],v=s[7],M=s[2],b=s[5],L=s[8];return r[0]=o*x+a*T+c*M,r[3]=o*g+a*A+c*b,r[6]=o*p+a*v+c*L,r[1]=l*x+h*T+d*M,r[4]=l*g+h*A+d*b,r[7]=l*p+h*v+d*L,r[2]=u*x+f*T+m*M,r[5]=u*g+f*A+m*b,r[8]=u*p+f*v+m*L,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=h*o-a*l,u=a*c-h*r,f=l*r-o*c,m=e*d+n*u+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=d*x,t[1]=(s*l-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=u*x,t[4]=(h*e-s*c)*x,t[5]=(s*r-a*e)*x,t[6]=f*x,t[7]=(n*c-l*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return ss("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply($l.makeScale(t,e)),this}rotate(t){return ss("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply($l.makeRotation(-t)),this}translate(t,e){return ss("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply($l.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},$l=new Kt,su=new Kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ru=new Kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function cp(){let i={enabled:!0,workingColorSpace:rs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===he&&(s.r=ui(s.r),s.g=ui(s.g),s.b=ui(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===he&&(s.r=Gs(s.r),s.g=Gs(s.g),s.b=Gs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===pi?Cr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return ss("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return ss("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[rs]:{primaries:t,whitePoint:n,transfer:Cr,toXYZ:su,fromXYZ:ru,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:He},outputColorSpaceConfig:{drawingBufferColorSpace:He}},[He]:{primaries:t,whitePoint:n,transfer:he,toXYZ:su,fromXYZ:ru,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:He}}}),i}var ie=cp();function ui(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Gs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var As,la=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{As===void 0&&(As=Rr("canvas")),As.width=t.width,As.height=t.height;let s=As.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=As}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Rr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ui(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ui(e[n]/255)*255):e[n]=ui(e[n]);return{data:e,width:t.width,height:t.height}}else return Wt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},hp=0,Ys=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:hp++}),this.uuid=gs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(tc(s[o].image)):r.push(tc(s[o]))}else r=tc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function tc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?la.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Wt("Texture: Unable to serialize Texture."),{})}var up=0,ec=new D,nn=class i extends Vn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Jn,s=Jn,r=Le,o=Vi,a=fn,c=dn,l=i.DEFAULT_ANISOTROPY,h=pi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:up++}),this.uuid=gs(),this.name="",this.source=new Ys(t),this.mipmaps=[],this['mapping']=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new dt(0,0),this.repeat=new dt(1,1),this.center=new dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Kt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(ec).x}get height(){return this.source.getSize(ec).y}get depth(){return this.source.getSize(ec).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this['mapping']=t['mapping'],this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Wt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Wt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this['mapping'],channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this['mapping']!==Zc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ra:t.x=t.x-Math.floor(t.x);break;case Jn:t.x=t.x<0?0:1;break;case oa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ra:t.y=t.y-Math.floor(t.y);break;case Jn:t.y=t.y<0?0:1;break;case oa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};nn.DEFAULT_IMAGE=null;nn.DEFAULT_MAPPING=Zc;nn.DEFAULT_ANISOTROPY=1;var be=class i{static{i.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],d=c[8],u=c[1],f=c[5],m=c[9],x=c[2],g=c[6],p=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(m+g)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let A=(l+1)/2,v=(f+1)/2,M=(p+1)/2,b=(h+u)/4,L=(d+x)/4,_=(m+g)/4;return A>v&&A>M?A<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(A),s=b/n,r=L/n):v>M?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=b/s,r=_/s):M<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),n=L/r,s=_/r),this.set(n,s,r,e),this}let T=Math.sqrt((g-m)*(g-m)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(T)<.001&&(T=1),this.x=(g-m)/T,this.y=(d-x)/T,this.z=(u-h)/T,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this.z=jt(this.z,t.z,e.z),this.w=jt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this.z=jt(this.z,t,e),this.w=jt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ca=class extends Vn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Le,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new be(0,0,t,e),this.scissorTest=!1,this.viewport=new be(0,0,t,e),this.textures=[];let s={width:t,height:e,depth:n.depth},r=new nn(s),o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Le,generateMipmaps:!1,flipY:!1,internalFormat:null};t['mapping']!==void 0&&(e['mapping']=t['mapping']),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ys(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},cn=class extends ca{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Pr=class extends nn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ze,this.minFilter=ze,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ha=class extends nn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ze,this.minFilter=ze,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ue=class i{static{i.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,c,l,h,d,u,f,m,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,d,u,f,m,x,g)}set(t,e,n,s,r,o,a,c,l,h,d,u,f,m,x,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Cs.setFromMatrixColumn(t,0).length(),r=1/Cs.setFromMatrixColumn(t,1).length(),o=1/Cs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=o*h,f=o*d,m=a*h,x=a*d;e[0]=c*h,e[4]=-c*d,e[8]=l,e[1]=f+m*l,e[5]=u-x*l,e[9]=-a*c,e[2]=x-u*l,e[6]=m+f*l,e[10]=o*c}else if(t.order==="YXZ"){let u=c*h,f=c*d,m=l*h,x=l*d;e[0]=u+x*a,e[4]=m*a-f,e[8]=o*l,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=f*a-m,e[6]=x+u*a,e[10]=o*c}else if(t.order==="ZXY"){let u=c*h,f=c*d,m=l*h,x=l*d;e[0]=u-x*a,e[4]=-o*d,e[8]=m+f*a,e[1]=f+m*a,e[5]=o*h,e[9]=x-u*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let u=o*h,f=o*d,m=a*h,x=a*d;e[0]=c*h,e[4]=m*l-f,e[8]=u*l+x,e[1]=c*d,e[5]=x*l+u,e[9]=f*l-m,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let u=o*c,f=o*l,m=a*c,x=a*l;e[0]=c*h,e[4]=x-u*d,e[8]=m*d+f,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=f*d+m,e[10]=u-x*d}else if(t.order==="XZY"){let u=o*c,f=o*l,m=a*c,x=a*l;e[0]=c*h,e[4]=-d,e[8]=l*h,e[1]=u*d+x,e[5]=o*h,e[9]=f*d-m,e[2]=m*d-f,e[6]=a*h,e[10]=x*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(dp,t,fp)}lookAt(t,e,n){let s=this.elements;return yn.subVectors(t,e),yn.lengthSq()===0&&(yn.z=1),yn.normalize(),Ei.crossVectors(n,yn),Ei.lengthSq()===0&&(Math.abs(n.z)===1?yn.x+=1e-4:yn.z+=1e-4,yn.normalize(),Ei.crossVectors(n,yn)),Ei.normalize(),To.crossVectors(yn,Ei),s[0]=Ei.x,s[4]=To.x,s[8]=yn.x,s[1]=Ei.y,s[5]=To.y,s[9]=yn.y,s[2]=Ei.z,s[6]=To.z,s[10]=yn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],d=n[5],u=n[9],f=n[13],m=n[2],x=n[6],g=n[10],p=n[14],T=n[3],A=n[7],v=n[11],M=n[15],b=s[0],L=s[4],_=s[8],w=s[12],C=s[1],U=s[5],I=s[9],N=s[13],R=s[2],O=s[6],G=s[10],W=s[14],q=s[3],X=s[7],Z=s[11],J=s[15];return r[0]=o*b+a*C+c*R+l*q,r[4]=o*L+a*U+c*O+l*X,r[8]=o*_+a*I+c*G+l*Z,r[12]=o*w+a*N+c*W+l*J,r[1]=h*b+d*C+u*R+f*q,r[5]=h*L+d*U+u*O+f*X,r[9]=h*_+d*I+u*G+f*Z,r[13]=h*w+d*N+u*W+f*J,r[2]=m*b+x*C+g*R+p*q,r[6]=m*L+x*U+g*O+p*X,r[10]=m*_+x*I+g*G+p*Z,r[14]=m*w+x*N+g*W+p*J,r[3]=T*b+A*C+v*R+M*q,r[7]=T*L+A*U+v*O+M*X,r[11]=T*_+A*I+v*G+M*Z,r[15]=T*w+A*N+v*W+M*J,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],d=t[6],u=t[10],f=t[14],m=t[3],x=t[7],g=t[11],p=t[15],T=c*f-l*u,A=a*f-l*d,v=a*u-c*d,M=o*f-l*h,b=o*u-c*h,L=o*d-a*h;return e*(x*T-g*A+p*v)-n*(m*T-g*M+p*b)+s*(m*A-x*M+p*L)-r*(m*v-x*b+g*L)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],c=t[2],l=t[6],h=t[10];return e*(o*h-a*l)-n*(r*h-a*c)+s*(r*l-o*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=t[9],u=t[10],f=t[11],m=t[12],x=t[13],g=t[14],p=t[15],T=e*a-n*o,A=e*c-s*o,v=e*l-r*o,M=n*c-s*a,b=n*l-r*a,L=s*l-r*c,_=h*x-d*m,w=h*g-u*m,C=h*p-f*m,U=d*g-u*x,I=d*p-f*x,N=u*p-f*g,R=T*N-A*I+v*U+M*C-b*w+L*_;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/R;return t[0]=(a*N-c*I+l*U)*O,t[1]=(s*I-n*N-r*U)*O,t[2]=(x*L-g*b+p*M)*O,t[3]=(u*b-d*L-f*M)*O,t[4]=(c*C-o*N-l*w)*O,t[5]=(e*N-s*C+r*w)*O,t[6]=(g*v-m*L-p*A)*O,t[7]=(h*L-u*v+f*A)*O,t[8]=(o*I-a*C+l*_)*O,t[9]=(n*C-e*I-r*_)*O,t[10]=(m*b-x*v+p*T)*O,t[11]=(d*v-h*b-f*T)*O,t[12]=(a*w-o*U-c*_)*O,t[13]=(e*U-n*w+s*_)*O,t[14]=(x*A-m*M-g*T)*O,t[15]=(h*M-d*A+u*T)*O,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,d=a+a,u=r*l,f=r*h,m=r*d,x=o*h,g=o*d,p=a*d,T=c*l,A=c*h,v=c*d,M=n.x,b=n.y,L=n.z;return s[0]=(1-(x+p))*M,s[1]=(f+v)*M,s[2]=(m-A)*M,s[3]=0,s[4]=(f-v)*b,s[5]=(1-(u+p))*b,s[6]=(g+T)*b,s[7]=0,s[8]=(m+A)*L,s[9]=(g-T)*L,s[10]=(1-(u+x))*L,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Cs.set(s[0],s[1],s[2]).length(),a=Cs.set(s[4],s[5],s[6]).length(),c=Cs.set(s[8],s[9],s[10]).length();r<0&&(o=-o),On.copy(this);let l=1/o,h=1/a,d=1/c;return On.elements[0]*=l,On.elements[1]*=l,On.elements[2]*=l,On.elements[4]*=h,On.elements[5]*=h,On.elements[6]*=h,On.elements[8]*=d,On.elements[9]*=d,On.elements[10]*=d,e.setFromRotationMatrix(On),n.x=o,n.y=a,n.z=c,this}makePerspective(t,e,n,s,r,o,a=kn,c=!1){let l=this.elements,h=2*r/(e-t),d=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),m,x;if(c)m=r/(o-r),x=o*r/(o-r);else if(a===kn)m=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Ws)m=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=d,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=kn,c=!1){let l=this.elements,h=2/(e-t),d=2/(n-s),u=-(e+t)/(e-t),f=-(n+s)/(n-s),m,x;if(c)m=1/(o-r),x=o/(o-r);else if(a===kn)m=-2/(o-r),x=-(o+r)/(o-r);else if(a===Ws)m=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=d,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Cs=new D,On=new ue,dp=new D(0,0,0),fp=new D(1,1,1),Ei=new D,To=new D,yn=new D,ou=new ue,au=new We,Gn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-jt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(jt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-jt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(jt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Wt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ou.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ou,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return au.setFromEuler(this),this.setFromQuaternion(au,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Gn.DEFAULT_ORDER="XYZ";var Zs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},pp=0,lu=new D,Rs=new We,ri=new ue,wo=new D,xr=new D,mp=new D,gp=new We,cu=new D(1,0,0),hu=new D(0,1,0),uu=new D(0,0,1),du={type:"added"},_p={type:"removed"},Ps={type:"childadded",child:null},nc={type:"childremoved",child:null},Xe=class i extends Vn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:pp++}),this.uuid=gs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new D,e=new Gn,n=new We,s=new D(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ue},normalMatrix:{value:new Kt}}),this.matrix=new ue,this.matrixWorld=new ue,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Zs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Rs.setFromAxisAngle(t,e),this.quaternion.multiply(Rs),this}rotateOnWorldAxis(t,e){return Rs.setFromAxisAngle(t,e),this.quaternion.premultiply(Rs),this}rotateX(t){return this.rotateOnAxis(cu,t)}rotateY(t){return this.rotateOnAxis(hu,t)}rotateZ(t){return this.rotateOnAxis(uu,t)}translateOnAxis(t,e){return lu.copy(t).applyQuaternion(this.quaternion),this.position.add(lu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(cu,t)}translateY(t){return this.translateOnAxis(hu,t)}translateZ(t){return this.translateOnAxis(uu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ri.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?wo.copy(t):wo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),xr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ri.lookAt(xr,wo,this.up):ri.lookAt(wo,xr,this.up),this.quaternion.setFromRotationMatrix(ri),s&&(ri.extractRotation(s.matrixWorld),Rs.setFromRotationMatrix(ri),this.quaternion.premultiply(Rs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Zt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(du),Ps.child=t,this.dispatchEvent(Ps),Ps.child=null):Zt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(_p),nc.child=t,this.dispatchEvent(nc),nc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ri.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ri.multiply(t.parent.matrixWorld)),t.applyMatrix4(ri),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(du),Ps.child=t,this.dispatchEvent(Ps),Ps.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xr,t,mp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xr,gp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo['map'](a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo['map'](a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),d=o(t.shapes),u=o(t.skeletons),f=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Xe.DEFAULT_UP=new D(0,1,0);Xe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Xe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ee=class extends Xe{constructor(){super(),this.isGroup=!0,this.type="Group"}},xp={type:"move"},Js=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ee,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ee,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ee,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,n),p=this._getHandJoint(l,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,m=.005;l.inputState.pinching&&u>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(xp)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ee;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},yd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ai={h:0,s:0,l:0},Eo={h:0,s:0,l:0};function ic(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Qt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=He){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ie.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ie.workingColorSpace){return this.r=t,this.g=e,this.b=n,ie.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ie.workingColorSpace){if(t=sh(t,1),e=jt(e,0,1),n=jt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=ic(o,r,t+1/3),this.g=ic(o,r,t),this.b=ic(o,r,t-1/3)}return ie.colorSpaceToWorking(this,s),this}setStyle(t,e=He){function n(r){r!==void 0&&parseFloat(r)<1&&Wt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Wt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Wt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=He){let n=yd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Wt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ui(t.r),this.g=ui(t.g),this.b=ui(t.b),this}copyLinearToSRGB(t){return this.r=Gs(t.r),this.g=Gs(t.g),this.b=Gs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=He){return ie.workingToColorSpace(Ke.copy(this),t),Math.round(jt(Ke.r*255,0,255))*65536+Math.round(jt(Ke.g*255,0,255))*256+Math.round(jt(Ke.b*255,0,255))}getHexString(t=He){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ie.workingColorSpace){ie.workingToColorSpace(Ke.copy(this),e);let n=Ke.r,s=Ke.g,r=Ke.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let d=o-a;switch(l=h<=.5?d/(o+a):d/(2-o-a),o){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ie.workingColorSpace){return ie.workingToColorSpace(Ke.copy(this),e),t.r=Ke.r,t.g=Ke.g,t.b=Ke.b,t}getStyle(t=He){ie.workingToColorSpace(Ke.copy(this),t);let e=Ke.r,n=Ke.g,s=Ke.b;return t!==He?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ai),this.setHSL(Ai.h+t,Ai.s+e,Ai.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ai),t.getHSL(Eo);let n=Tr(Ai.h,Eo.h,e),s=Tr(Ai.s,Eo.s,e),r=Tr(Ai.l,Eo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ke=new Qt;Qt.NAMES=yd;var Ir=class extends Xe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gn,this.environmentIntensity=1,this.environmentRotation=new Gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Bn=new D,oi=new D,sc=new D,ai=new D,Is=new D,Ls=new D,fu=new D,rc=new D,oc=new D,ac=new D,lc=new be,cc=new be,hc=new be,hi=class i{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Bn.subVectors(t,e),s.cross(Bn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Bn.subVectors(s,e),oi.subVectors(n,e),sc.subVectors(t,e);let o=Bn.dot(Bn),a=Bn.dot(oi),c=Bn.dot(sc),l=oi.dot(oi),h=oi.dot(sc),d=o*l-a*a;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(l*c-a*h)*u,m=(o*h-a*c)*u;return r.set(1-f-m,m,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ai)===null?!1:ai.x>=0&&ai.y>=0&&ai.x+ai.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,ai)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ai.x),c.addScaledVector(o,ai.y),c.addScaledVector(a,ai.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return lc.setScalar(0),cc.setScalar(0),hc.setScalar(0),lc.fromBufferAttribute(t,e),cc.fromBufferAttribute(t,n),hc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(lc,r.x),o.addScaledVector(cc,r.y),o.addScaledVector(hc,r.z),o}static isFrontFacing(t,e,n,s){return Bn.subVectors(n,e),oi.subVectors(t,e),Bn.cross(oi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Bn.subVectors(this.c,this.b),oi.subVectors(this.a,this.b),Bn.cross(oi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Is.subVectors(s,n),Ls.subVectors(r,n),rc.subVectors(t,n);let c=Is.dot(rc),l=Ls.dot(rc);if(c<=0&&l<=0)return e.copy(n);oc.subVectors(t,s);let h=Is.dot(oc),d=Ls.dot(oc);if(h>=0&&d<=h)return e.copy(s);let u=c*d-h*l;if(u<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(Is,o);ac.subVectors(t,r);let f=Is.dot(ac),m=Ls.dot(ac);if(m>=0&&f<=m)return e.copy(r);let x=f*l-c*m;if(x<=0&&l>=0&&m<=0)return a=l/(l-m),e.copy(n).addScaledVector(Ls,a);let g=h*m-f*d;if(g<=0&&d-h>=0&&f-m>=0)return fu.subVectors(r,s),a=(d-h)/(d-h+(f-m)),e.copy(s).addScaledVector(fu,a);let p=1/(g+x+u);return o=x*p,a=u*p,e.copy(n).addScaledVector(Is,o).addScaledVector(Ls,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Mn=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(zn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(zn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=zn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,zn):zn.fromBufferAttribute(r,o),zn.applyMatrix4(t.matrixWorld),this.expandByPoint(zn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ao.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ao.copy(n.boundingBox)),Ao.applyMatrix4(t.matrixWorld),this.union(Ao)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,zn),zn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(yr),Co.subVectors(this.max,yr),Ds.subVectors(t.a,yr),Ns.subVectors(t.b,yr),Us.subVectors(t.c,yr),Ci.subVectors(Ns,Ds),Ri.subVectors(Us,Ns),$i.subVectors(Ds,Us);let e=[0,-Ci.z,Ci.y,0,-Ri.z,Ri.y,0,-$i.z,$i.y,Ci.z,0,-Ci.x,Ri.z,0,-Ri.x,$i.z,0,-$i.x,-Ci.y,Ci.x,0,-Ri.y,Ri.x,0,-$i.y,$i.x,0];return!uc(e,Ds,Ns,Us,Co)||(e=[1,0,0,0,1,0,0,0,1],!uc(e,Ds,Ns,Us,Co))?!1:(Ro.crossVectors(Ci,Ri),e=[Ro.x,Ro.y,Ro.z],uc(e,Ds,Ns,Us,Co))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,zn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(zn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(li),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},li=[new D,new D,new D,new D,new D,new D,new D,new D],zn=new D,Ao=new Mn,Ds=new D,Ns=new D,Us=new D,Ci=new D,Ri=new D,$i=new D,yr=new D,Co=new D,Ro=new D,ts=new D;function uc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ts.fromArray(i,r);let a=s.x*Math.abs(ts.x)+s.y*Math.abs(ts.y)+s.z*Math.abs(ts.z),c=t.dot(ts),l=e.dot(ts),h=n.dot(ts);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Ie=new D,Po=new dt,yp=0,ln=class extends Vn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:yp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=pd,this.updateRanges=[],this.gpuType=Xn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Po.fromBufferAttribute(this,e),Po.applyMatrix3(t),this.setXY(e,Po.x,Po.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix3(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix4(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyNormalMatrix(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.transformDirection(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ks(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=en(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ks(e,this.array)),e}setX(t,e){return this.normalized&&(e=en(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ks(e,this.array)),e}setY(t,e){return this.normalized&&(e=en(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ks(e,this.array)),e}setZ(t,e){return this.normalized&&(e=en(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ks(e,this.array)),e}setW(t,e){return this.normalized&&(e=en(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=en(e,this.array),n=en(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=en(e,this.array),n=en(n,this.array),s=en(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=en(e,this.array),n=en(n,this.array),s=en(s,this.array),r=en(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}};var Lr=class extends ln{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Dr=class extends ln{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var kt=class extends ln{constructor(t,e,n){super(new Float32Array(t),e,n)}},vp=new Mn,vr=new D,dc=new D,os=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):vp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;vr.subVectors(t,this.center);let e=vr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(vr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(dc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(vr.copy(t.center).add(dc)),this.expandByPoint(vr.copy(t.center).sub(dc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Mp=0,Pn=new ue,fc=new Xe,Fs=new D,vn=new Mn,Mr=new Mn,Be=new D,se=class i extends Vn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Mp++}),this.uuid=gs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Xf(t)?Dr:Lr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Kt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Pn.makeRotationFromQuaternion(t),this.applyMatrix4(Pn),this}rotateX(t){return Pn.makeRotationX(t),this.applyMatrix4(Pn),this}rotateY(t){return Pn.makeRotationY(t),this.applyMatrix4(Pn),this}rotateZ(t){return Pn.makeRotationZ(t),this.applyMatrix4(Pn),this}translate(t,e,n){return Pn.makeTranslation(t,e,n),this.applyMatrix4(Pn),this}scale(t,e,n){return Pn.makeScale(t,e,n),this.applyMatrix4(Pn),this}lookAt(t){return fc.lookAt(t),fc.updateMatrix(),this.applyMatrix4(fc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fs).negate(),this.translate(Fs.x,Fs.y,Fs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new kt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Wt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Mn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Zt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];vn.setFromBufferAttribute(r),this.morphTargetsRelative?(Be.addVectors(this.boundingBox.min,vn.min),this.boundingBox.expandByPoint(Be),Be.addVectors(this.boundingBox.max,vn.max),this.boundingBox.expandByPoint(Be)):(this.boundingBox.expandByPoint(vn.min),this.boundingBox.expandByPoint(vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Zt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new os);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Zt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let n=this.boundingSphere.center;if(vn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Mr.setFromBufferAttribute(a),this.morphTargetsRelative?(Be.addVectors(vn.min,Mr.min),vn.expandByPoint(Be),Be.addVectors(vn.max,Mr.max),vn.expandByPoint(Be)):(vn.expandByPoint(Mr.min),vn.expandByPoint(Mr.max))}vn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Be.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Be));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Be.fromBufferAttribute(a,l),c&&(Fs.fromBufferAttribute(t,l),Be.add(Fs)),s=Math.max(s,n.distanceToSquared(Be))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Zt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Zt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new ln(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[];for(let _=0;_<n.count;_++)a[_]=new D,c[_]=new D;let l=new D,h=new D,d=new D,u=new dt,f=new dt,m=new dt,x=new D,g=new D;function p(_,w,C){l.fromBufferAttribute(n,_),h.fromBufferAttribute(n,w),d.fromBufferAttribute(n,C),u.fromBufferAttribute(r,_),f.fromBufferAttribute(r,w),m.fromBufferAttribute(r,C),h.sub(l),d.sub(l),f.sub(u),m.sub(u);let U=1/(f.x*m.y-m.x*f.y);isFinite(U)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(d,-f.y).multiplyScalar(U),g.copy(d).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(U),a[_].add(x),a[w].add(x),a[C].add(x),c[_].add(g),c[w].add(g),c[C].add(g))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let _=0,w=T.length;_<w;++_){let C=T[_],U=C.start,I=C.count;for(let N=U,R=U+I;N<R;N+=3)p(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let A=new D,v=new D,M=new D,b=new D;function L(_){M.fromBufferAttribute(s,_),b.copy(M);let w=a[_];A.copy(w),A.sub(M.multiplyScalar(M.dot(w))).normalize(),v.crossVectors(b,w);let U=v.dot(c[_])<0?-1:1;o.setXYZW(_,A.x,A.y,A.z,U)}for(let _=0,w=T.length;_<w;++_){let C=T[_],U=C.start,I=C.count;for(let N=U,R=U+I;N<R;N+=3)L(t.getX(N+0)),L(t.getX(N+1)),L(t.getX(N+2))}this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new ln(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new D,r=new D,o=new D,a=new D,c=new D,l=new D,h=new D,d=new D;if(t)for(let u=0,f=t.count;u<f;u+=3){let m=t.getX(u+0),x=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Be.fromBufferAttribute(t,e),Be.normalize(),t.setXYZ(e,Be.x,Be.y,Be.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,d=a.normalized,u=new l.constructor(c.length*h),f=0,m=0;for(let x=0,g=c.length;x<g;x++){a.isInterleavedBufferAttribute?f=c[x]*a.data.stride+a.offset:f=c[x]*h;for(let p=0;p<h;p++)u[m++]=l[f++]}return new ln(u,h,d)}if(this.index===null)return Wt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,d=l.length;h<d;h++){let u=l[h],f=t(u,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){let f=l[d];h.push(f.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],d=r[l];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var pc=new D,Sp=new D,bp=new Kt,je=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=pc.subVectors(n,e).cross(Sp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(pc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||bp.getNormalMatrix(t),s=this.coplanarPoint(pc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Tp=0,di=class extends Vn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Tp++}),this.uuid=gs(),this.name="",this.type="Material",this.blending=rr,this.side=zi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=zc,this.blendDst=kc,this.blendEquation=fs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qt(0,0,0),this.blendAlpha=0,this.depthFunc=Hs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ad,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=jo,this.stencilZFail=jo,this.stencilZPass=jo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Wt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Wt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this['map']&&this['map'].isTexture&&(n['map']=this['map'].toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes['map'](r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Qt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes['map'](n=>new je().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t['map']!==void 0&&(this['map']=e[t['map']]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new dt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new dt().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ci=new D,mc=new D,Io=new D,Lo=new D,Ii=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ci)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ci.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ci.copy(this.origin).addScaledVector(this.direction,e),ci.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){mc.copy(t).add(e).multiplyScalar(.5),Io.copy(e).sub(t).normalize(),Lo.copy(this.origin).sub(mc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Io),a=Lo.dot(this.direction),c=-Lo.dot(Io),l=Lo.lengthSq(),h=Math.abs(1-o*o),d,u,f,m;if(h>0)if(d=o*c-a,u=o*a-c,m=r*h,d>=0)if(u>=-m)if(u<=m){let x=1/h;d*=x,u*=x,f=d*(d+o*u+2*a)+u*(o*d+u+2*c)+l}else u=r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;else u=-r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;else u<=-m?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l):u<=m?(d=0,u=Math.min(Math.max(-r,-c),r),f=u*(u+2*c)+l):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(mc).addScaledVector(Io,u),f}intersectSphere(t,e){if(t.radius<0)return null;ci.subVectors(t.center,this.origin);let n=ci.dot(this.direction),s=ci.dot(ci)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-u.z)*d,c=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,c=(t.min.z-u.z)*d),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ci)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,h=a.z,d=t.x-o.x,u=t.y-o.y,f=t.z-o.z,m=e.x-o.x,x=e.y-o.y,g=e.z-o.z,p=n.x-o.x,T=n.y-o.y,A=n.z-o.z,v=Math.abs(c),M=Math.abs(l),b=Math.abs(h),L,_,w,C,U,I,N,R,O,G,W,q;if(v>=M&&v>=b?(w=c,I=d,O=m,q=p,c>=0?(L=l,_=h,C=u,U=f,N=x,R=g,G=T,W=A):(L=h,_=l,C=f,U=u,N=g,R=x,G=A,W=T)):M>=b?(w=l,I=u,O=x,q=T,l>=0?(L=h,_=c,C=f,U=d,N=g,R=m,G=A,W=p):(L=c,_=h,C=d,U=f,N=m,R=g,G=p,W=A)):(w=h,I=f,O=g,q=A,h>=0?(L=c,_=l,C=d,U=u,N=m,R=x,G=p,W=T):(L=l,_=c,C=u,U=d,N=x,R=m,G=T,W=p)),w===0)return null;let X=L/w,Z=_/w,J=1/w,Mt=C-X*I,yt=U-Z*I,It=N-X*O,Rt=R-Z*O,Xt=G-X*q,tt=W-Z*q,ot=Xt*Rt-tt*It,gt=Mt*tt-yt*Xt,bt=It*yt-Rt*Mt;if(s){if(ot<0||gt<0||bt<0)return null}else if((ot<0||gt<0||bt<0)&&(ot>0||gt>0||bt>0))return null;let vt=ot+gt+bt;if(vt===0)return null;let Lt=J*(ot*I+gt*O+bt*q);return(vt>0?Lt<0:Lt>0)?null:this.at(Lt/vt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},In=class extends di{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Qt(16777215),this['map']=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.combine=Vc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this['map']=t['map'],this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},pu=new ue,es=new Ii,Do=new os,mu=new D,No=new D,Uo=new D,Fo=new D,gc=new D,Oo=new D,gu=new D,Bo=new D,ye=class extends Xe{constructor(t=new se,e=new In){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Oo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],d=r[c];h!==0&&(gc.fromBufferAttribute(d,t),o?Oo.addScaledVector(gc,h):Oo.addScaledVector(gc.sub(e),h))}e.add(Oo)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Do.copy(n.boundingSphere),Do.applyMatrix4(r),es.copy(t.ray).recast(t.near),!(Do.containsPoint(es.origin)===!1&&(es.intersectSphere(Do,mu)===null||es.origin.distanceToSquared(mu)>(t.far-t.near)**2))&&(pu.copy(r).invert(),es.copy(t.ray).applyMatrix4(pu),!(n.boundingBox!==null&&es.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,es)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=u.length;m<x;m++){let g=u[m],p=o[g.materialIndex],T=Math.max(g.start,f.start),A=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let v=T,M=A;v<M;v+=3){let b=a.getX(v),L=a.getX(v+1),_=a.getX(v+2);s=zo(this,p,t,n,l,h,d,b,L,_),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let T=a.getX(g),A=a.getX(g+1),v=a.getX(g+2);s=zo(this,o,t,n,l,h,d,T,A,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,x=u.length;m<x;m++){let g=u[m],p=o[g.materialIndex],T=Math.max(g.start,f.start),A=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let v=T,M=A;v<M;v+=3){let b=v,L=v+1,_=v+2;s=zo(this,p,t,n,l,h,d,b,L,_),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let T=g,A=g+1,v=g+2;s=zo(this,o,t,n,l,h,d,T,A,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function wp(i,t,e,n,s,r,o,a){let c;if(t.side===rn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===zi,a),c===null)return null;Bo.copy(a),Bo.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Bo);return l<e.near||l>e.far?null:{distance:l,point:Bo.clone(),object:i}}function zo(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,No),i.getVertexPosition(c,Uo),i.getVertexPosition(l,Fo);let h=wp(i,t,e,n,No,Uo,Fo,gu);if(h){let d=new D;hi.getBarycoord(gu,No,Uo,Fo,d),s&&(h.uv=hi.getInterpolatedAttribute(s,a,c,l,d,new dt)),r&&(h.uv1=hi.getInterpolatedAttribute(r,a,c,l,d,new dt)),o&&(h.normal=hi.getInterpolatedAttribute(o,a,c,l,d,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:c,c:l,normal:new D,materialIndex:0};hi.getNormal(No,Uo,Fo,u.normal),h.face=u,h.barycoord=d}return h}var Ks=class extends nn{constructor(t=null,e=1,n=1,s,r,o,a,c,l=ze,h=ze,d,u){super(null,o,a,c,l,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ns=new os,Ep=new dt(.5,.5),ko=new D,js=class{constructor(t=new je,e=new je,n=new je,s=new je,r=new je,o=new je){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=kn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],d=r[5],u=r[6],f=r[7],m=r[8],x=r[9],g=r[10],p=r[11],T=r[12],A=r[13],v=r[14],M=r[15];if(s[0].setComponents(l-o,f-h,p-m,M-T).normalize(),s[1].setComponents(l+o,f+h,p+m,M+T).normalize(),s[2].setComponents(l+a,f+d,p+x,M+A).normalize(),s[3].setComponents(l-a,f-d,p-x,M-A).normalize(),n)s[4].setComponents(c,u,g,v).normalize(),s[5].setComponents(l-c,f-u,p-g,M-v).normalize();else if(s[4].setComponents(l-c,f-u,p-g,M-v).normalize(),e===kn)s[5].setComponents(l+c,f+u,p+g,M+v).normalize();else if(e===Ws)s[5].setComponents(c,u,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ns.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ns.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ns)}intersectsSprite(t){ns.center.set(0,0,0);let e=Ep.distanceTo(t.center);return ns.radius=.7071067811865476+e,ns.applyMatrix4(t.matrixWorld),this.intersectsSphere(ns)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ko.x=s.normal.x>0?t.max.x:t.min.x,ko.y=s.normal.y>0?t.max.y:t.min.y,ko.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ko)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var as=class extends di{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Qt(16777215),this['map']=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this['map']=t['map'],this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},ua=new D,da=new D,_u=new ue,Sr=new Ii,Vo=new os,_c=new D,xu=new D,Qs=class extends Xe{constructor(t=new se,e=new as){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)ua.fromBufferAttribute(e,s-1),da.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=ua.distanceTo(da);t.setAttribute("lineDistance",new kt(n,1))}else Wt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Vo.copy(n.boundingSphere),Vo.applyMatrix4(s),Vo.radius+=r,t.ray.intersectsSphere(Vo)===!1)return;_u.copy(s).invert(),Sr.copy(t.ray).applyMatrix4(_u);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let x=f,g=m-1;x<g;x+=l){let p=h.getX(x),T=h.getX(x+1),A=Go(this,t,Sr,c,p,T,x);A&&e.push(A)}if(this.isLineLoop){let x=h.getX(m-1),g=h.getX(f),p=Go(this,t,Sr,c,x,g,m-1);p&&e.push(p)}}else{let f=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let x=f,g=m-1;x<g;x+=l){let p=Go(this,t,Sr,c,x,x+1,x);p&&e.push(p)}if(this.isLineLoop){let x=Go(this,t,Sr,c,m-1,f,m-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Go(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(ua.fromBufferAttribute(a,s),da.fromBufferAttribute(a,r),e.distanceSqToSegment(ua,da,_c,xu)>n)return;_c.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(_c);if(!(l<t.near||l>t.far))return{distance:l,point:xu.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var yu=new D,vu=new D,Nr=class extends Qs{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)yu.fromBufferAttribute(e,s),vu.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+yu.distanceTo(vu);t.setAttribute("lineDistance",new kt(n,1))}else Wt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ur=class extends nn{constructor(t=[],e=ki,n,s,r,o,a,c,l,h){super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Fr=class extends nn{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Li=class extends nn{constructor(t,e,n=Wn,s,r,o,a=ze,c=ze,l,h=Kn,d=1){if(h!==Kn&&h!==Gi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ys(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},fa=class extends Li{constructor(t,e=Wn,n=ki,s,r,o=ze,a=ze,c,l=Kn){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Or=class extends nn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ke=class i extends se{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],d=[],u=0,f=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,s,o,2),m("x","z","y",1,-1,t,n,-e,s,o,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new kt(l,3)),this.setAttribute("normal",new kt(h,3)),this.setAttribute("uv",new kt(d,2));function m(x,g,p,T,A,v,M,b,L,_,w){let C=v/L,U=M/_,I=v/2,N=M/2,R=b/2,O=L+1,G=_+1,W=0,q=0,X=new D;for(let Z=0;Z<G;Z++){let J=Z*U-N;for(let Mt=0;Mt<O;Mt++){let yt=Mt*C-I;X[x]=yt*T,X[g]=J*A,X[p]=R,l.push(X.x,X.y,X.z),X[x]=0,X[g]=0,X[p]=b>0?1:-1,h.push(X.x,X.y,X.z),d.push(Mt/L),d.push(1-Z/_),W+=1}}for(let Z=0;Z<_;Z++)for(let J=0;J<L;J++){let Mt=u+J+O*Z,yt=u+J+O*(Z+1),It=u+(J+1)+O*(Z+1),Rt=u+(J+1)+O*Z;c.push(Mt,yt,Rt),c.push(yt,It,Rt),q+=6}a.addGroup(f,q,w),f+=q,u+=W}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Br=class i extends se{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],c=[],l=[],h=e/2,d=Math.PI/2*t,u=e,f=2*d+u,m=n*2+r,x=s+1,g=new D,p=new D;for(let T=0;T<=m;T++){let A=0,v=0,M=0,b=0;if(T<=n){let w=T/n,C=w*Math.PI/2;v=-h-t*Math.cos(C),M=t*Math.sin(C),b=-t*Math.cos(C),A=w*d}else if(T<=n+r){let w=(T-n)/r;v=-h+w*e,M=t,b=0,A=d+w*u}else{let w=(T-n-r)/n,C=w*Math.PI/2;v=h+t*Math.sin(C),M=t*Math.cos(C),b=t*Math.sin(C),A=d+u+w*d}let L=Math.max(0,Math.min(1,A/f)),_=0;T===0?_=.5/s:T===m&&(_=-.5/s);for(let w=0;w<=s;w++){let C=w/s,U=C*Math.PI*2,I=Math.sin(U),N=Math.cos(U);p.x=-M*N,p.y=v,p.z=M*I,a.push(p.x,p.y,p.z),g.set(-M*N,b,M*I),g.normalize(),c.push(g.x,g.y,g.z),l.push(C+_,L)}if(T>0){let w=(T-1)*x;for(let C=0;C<s;C++){let U=w+C,I=w+C+1,N=T*x+C,R=T*x+C+1;o.push(U,I,N),o.push(I,R,N)}}}this.setIndex(o),this.setAttribute("position",new kt(a,3)),this.setAttribute("normal",new kt(c,3)),this.setAttribute("uv",new kt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},zr=class i extends se{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new D,h=new dt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){let f=n+d/e*s;l.x=t*Math.cos(f),l.y=t*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,c.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new kt(o,3)),this.setAttribute("normal",new kt(a,3)),this.setAttribute("uv",new kt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},sn=class i extends se{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],m=0,x=[],g=n/2,p=0;T(),o===!1&&(t>0&&A(!0),e>0&&A(!1)),this.setIndex(h),this.setAttribute("position",new kt(d,3)),this.setAttribute("normal",new kt(u,3)),this.setAttribute("uv",new kt(f,2));function T(){let v=new D,M=new D,b=0,L=(e-t)/n;for(let _=0;_<=r;_++){let w=[],C=_/r,U=C*(e-t)+t;for(let I=0;I<=s;I++){let N=I/s,R=N*c+a,O=Math.sin(R),G=Math.cos(R);M.x=U*O,M.y=-C*n+g,M.z=U*G,d.push(M.x,M.y,M.z),v.set(O,L,G).normalize(),u.push(v.x,v.y,v.z),f.push(N,1-C),w.push(m++)}x.push(w)}for(let _=0;_<s;_++)for(let w=0;w<r;w++){let C=x[w][_],U=x[w+1][_],I=x[w+1][_+1],N=x[w][_+1];(t>0||w!==0)&&(h.push(C,U,N),b+=3),(e>0||w!==r-1)&&(h.push(U,I,N),b+=3)}l.addGroup(p,b,0),p+=b}function A(v){let M=m,b=new dt,L=new D,_=0,w=v===!0?t:e,C=v===!0?1:-1;for(let I=1;I<=s;I++)d.push(0,g*C,0),u.push(0,C,0),f.push(.5,.5),m++;let U=m;for(let I=0;I<=s;I++){let R=I/s*c+a,O=Math.cos(R),G=Math.sin(R);L.x=w*G,L.y=g*C,L.z=w*O,d.push(L.x,L.y,L.z),u.push(0,C,0),b.x=O*.5+.5,b.y=G*.5*C+.5,f.push(b.x,b.y),m++}for(let I=0;I<s;I++){let N=M+I,R=U+I;v===!0?h.push(R,R+1,N):h.push(R+1,R,N),_+=3}l.addGroup(p,_,v===!0?1:2),p+=_}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Ho=new D,Wo=new D,xc=new D,Xo=new hi,kr=class extends se{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let s=Math.pow(10,4),r=Math.cos(Vs*e),o=t.getIndex(),a=t.getAttribute("position"),c=o?o.count:a.count,l=[0,0,0],h=["a","b","c"],d=new Array(3),u={},f=[];for(let m=0;m<c;m+=3){o?(l[0]=o.getX(m),l[1]=o.getX(m+1),l[2]=o.getX(m+2)):(l[0]=m,l[1]=m+1,l[2]=m+2);let{a:x,b:g,c:p}=Xo;if(x.fromBufferAttribute(a,l[0]),g.fromBufferAttribute(a,l[1]),p.fromBufferAttribute(a,l[2]),Xo.getNormal(xc),d[0]=`${Math.round(x.x*s)},${Math.round(x.y*s)},${Math.round(x.z*s)}`,d[1]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,d[2]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,!(d[0]===d[1]||d[1]===d[2]||d[2]===d[0]))for(let T=0;T<3;T++){let A=(T+1)%3,v=d[T],M=d[A],b=Xo[h[T]],L=Xo[h[A]],_=`${v}_${M}`,w=`${M}_${v}`;w in u&&u[w]?(xc.dot(u[w].normal)<=r&&(f.push(b.x,b.y,b.z),f.push(L.x,L.y,L.z)),u[w]=null):_ in u||(u[_]={index0:l[T],index1:l[A],normal:xc.clone()})}}for(let m in u)if(u[m]){let{index0:x,index1:g}=u[m];Ho.fromBufferAttribute(a,x),Wo.fromBufferAttribute(a,g),f.push(Ho.x,Ho.y,Ho.z),f.push(Wo.x,Wo.y,Wo.z)}this.setAttribute("position",new kt(f,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},Sn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Wt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,f=(o-h)/u;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new dt:new D);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new D,s=[],r=[],o=[],a=new D,c=new ue;for(let f=0;f<=t;f++){let m=f/t;s[f]=this.getTangentAt(m,new D)}r[0]=new D,o[0]=new D;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),u<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(jt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,m))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(jt(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let m=1;m<=t;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],f*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},$s=class extends Sn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new dt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=c-this.aX,f=l-this.aY;c=u*h-f*d+this.aX,l=u*d+f*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},pa=class extends $s{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function rh(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,d){let u=(o-r)/l-(a-r)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+d)+(c-a)/d;u*=h,f*=h,s(o,a,u,f)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Mu=new D,Su=new D,yc=new rh,vc=new rh,Mc=new rh,Ln=class extends Sn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new D){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Su.subVectors(s[0],s[1]).add(s[0]),l=Su);let d=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Mu.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Mu),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(h),f);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),yc.initNonuniformCatmullRom(l.x,d.x,u.x,h.x,m,x,g),vc.initNonuniformCatmullRom(l.y,d.y,u.y,h.y,m,x,g),Mc.initNonuniformCatmullRom(l.z,d.z,u.z,h.z,m,x,g)}else this.curveType==="catmullrom"&&(yc.initCatmullRom(l.x,d.x,u.x,h.x,this.tension),vc.initCatmullRom(l.y,d.y,u.y,h.y,this.tension),Mc.initCatmullRom(l.z,d.z,u.z,h.z,this.tension));return n.set(yc.calc(c),vc.calc(c),Mc.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new D().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function bu(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function Ap(i,t){let e=1-i;return e*e*t}function Cp(i,t){return 2*(1-i)*i*t}function Rp(i,t){return i*i*t}function wr(i,t,e,n){return Ap(i,t)+Cp(i,e)+Rp(i,n)}function Pp(i,t){let e=1-i;return e*e*e*t}function Ip(i,t){let e=1-i;return 3*e*e*i*t}function Lp(i,t){return 3*(1-i)*i*i*t}function Dp(i,t){return i*i*i*t}function Er(i,t,e,n,s){return Pp(i,t)+Ip(i,e)+Lp(i,n)+Dp(i,s)}var Vr=class extends Sn{constructor(t=new dt,e=new dt,n=new dt,s=new dt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new dt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Er(t,s.x,r.x,o.x,a.x),Er(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ma=class extends Sn{constructor(t=new D,e=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new D){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Er(t,s.x,r.x,o.x,a.x),Er(t,s.y,r.y,o.y,a.y),Er(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Gr=class extends Sn{constructor(t=new dt,e=new dt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new dt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new dt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ga=class extends Sn{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Hr=class extends Sn{constructor(t=new dt,e=new dt,n=new dt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new dt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(wr(t,s.x,r.x,o.x),wr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Wr=class extends Sn{constructor(t=new D,e=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new D){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(wr(t,s.x,r.x,o.x),wr(t,s.y,r.y,o.y),wr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Xr=class extends Sn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new dt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(bu(a,c.x,l.x,h.x,d.x),bu(a,c.y,l.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new dt().fromArray(s))}return this}},_a=Object.freeze({__proto__:null,ArcCurve:pa,CatmullRomCurve3:Ln,CubicBezierCurve:Vr,CubicBezierCurve3:ma,EllipseCurve:$s,LineCurve:Gr,LineCurve3:ga,QuadraticBezierCurve:Hr,QuadraticBezierCurve3:Wr,SplineCurve:Xr}),xa=class extends Sn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new _a[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new _a[s.type]().fromJSON(s))}return this}},jn=class extends xa{constructor(t){super(),this.type="Path",this.currentPoint=new dt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Gr(this.currentPoint.clone(),new dt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Hr(this.currentPoint.clone(),new dt(t,e),new dt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Vr(this.currentPoint.clone(),new dt(t,e),new dt(n,s),new dt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Xr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){let l=new $s(t,e,n,s,r,o,a,c);if(this.curves.length>0){let d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Di=class extends jn{constructor(t){super(t),this.uuid=gs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new jn().fromJSON(s))}return this}};function Np(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=vd(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=zp(i,t,r,e)),i.length>80*e){a=i[0],c=i[1];let h=a,d=c;for(let u=e;u<s;u+=e){let f=i[u],m=i[u+1];f<a&&(a=f),m<c&&(c=m),f>h&&(h=f),m>d&&(d=m)}l=Math.max(h-a,d-c),l=l!==0?32767/l:0}return qr(r,o,e,a,c,l,0),o}function vd(i,t,e,n,s){let r;if(s===Kp(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Tu(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Tu(o/n|0,i[o],i[o+1],r);return r&&tr(r,r.next)&&(Zr(r),r=r.next),r}function ls(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(tr(e,e.next)||we(e.prev,e,e.next)===0)){if(Zr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function qr(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Wp(i,n,s,r);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?Fp(i,n,s,r):Up(i)){t.push(c.i,i.i,l.i),Zr(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=Op(ls(i),t),qr(i,t,e,n,s,r,2)):o===2&&Bp(i,t,e,n,s,r):qr(ls(i),t,e,n,s,r,1);break}}}function Up(i){let t=i.prev,e=i,n=i.next;if(we(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=Math.min(s,r,o),d=Math.min(a,c,l),u=Math.max(s,r,o),f=Math.max(a,c,l),m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=u&&m.y>=d&&m.y<=f&&br(s,a,r,c,o,l,m.x,m.y)&&we(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Fp(i,t,e,n){let s=i.prev,r=i,o=i.next;if(we(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,d=r.y,u=o.y,f=Math.min(a,c,l),m=Math.min(h,d,u),x=Math.max(a,c,l),g=Math.max(h,d,u),p=Cc(f,m,t,e,n),T=Cc(x,g,t,e,n),A=i.prevZ,v=i.nextZ;for(;A&&A.z>=p&&v&&v.z<=T;){if(A.x>=f&&A.x<=x&&A.y>=m&&A.y<=g&&A!==s&&A!==o&&br(a,h,c,d,l,u,A.x,A.y)&&we(A.prev,A,A.next)>=0||(A=A.prevZ,v.x>=f&&v.x<=x&&v.y>=m&&v.y<=g&&v!==s&&v!==o&&br(a,h,c,d,l,u,v.x,v.y)&&we(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;A&&A.z>=p;){if(A.x>=f&&A.x<=x&&A.y>=m&&A.y<=g&&A!==s&&A!==o&&br(a,h,c,d,l,u,A.x,A.y)&&we(A.prev,A,A.next)>=0)return!1;A=A.prevZ}for(;v&&v.z<=T;){if(v.x>=f&&v.x<=x&&v.y>=m&&v.y<=g&&v!==s&&v!==o&&br(a,h,c,d,l,u,v.x,v.y)&&we(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Op(i,t){let e=i;do{let n=e.prev,s=e.next.next;!tr(n,s)&&Sd(n,e,e.next,s)&&Yr(n,s)&&Yr(s,n)&&(t.push(n.i,e.i,s.i),Zr(e),Zr(e.next),e=i=s),e=e.next}while(e!==i);return ls(e)}function Bp(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Yp(o,a)){let c=bd(o,a);o=ls(o,o.next),c=ls(c,c.next),qr(o,t,e,n,s,r,0),qr(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function zp(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=vd(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(qp(l))}s.sort(kp);for(let r=0;r<s.length;r++)e=Vp(s[r],e);return e}function kp(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Vp(i,t){let e=Gp(i,t);if(!e)return t;let n=bd(e,i);return ls(n,n.next),ls(e,e.next)}function Gp(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(tr(i,e))return e;do{if(tr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,o=e.x<e.next.x?e:e.next,d===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&Md(s<l?n:r,s,c,l,s<l?r:n,s,e.x,e.y)){let d=Math.abs(s-e.y)/(n-e.x);Yr(e,i)&&(d<h||d===h&&(e.x>o.x||e.x===o.x&&Hp(o,e)))&&(o=e,h=d)}e=e.next}while(e!==a);return o}function Hp(i,t){return we(i.prev,i,t.prev)<0&&we(t.next,i,i.next)<0}function Wp(i,t,e,n){let s=i;do s.z===0&&(s.z=Cc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Xp(s)}function Xp(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Cc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function qp(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Md(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function br(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&Md(i,t,e,n,s,r,o,a)}function Yp(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Zp(i,t)&&(Yr(i,t)&&Yr(t,i)&&Jp(i,t)&&(we(i.prev,i,t.prev)||we(i,t.prev,t))||tr(i,t)&&we(i.prev,i,i.next)>0&&we(t.prev,t,t.next)>0)}function we(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function tr(i,t){return i.x===t.x&&i.y===t.y}function Sd(i,t,e,n){let s=Yo(we(i,t,e)),r=Yo(we(i,t,n)),o=Yo(we(e,n,i)),a=Yo(we(e,n,t));return!!(s!==r&&o!==a||s===0&&qo(i,e,t)||r===0&&qo(i,n,t)||o===0&&qo(e,i,n)||a===0&&qo(e,t,n))}function qo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Yo(i){return i>0?1:i<0?-1:0}function Zp(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Sd(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Yr(i,t){return we(i.prev,i,i.next)<0?we(i,t,i.next)>=0&&we(i,i.prev,t)>=0:we(i,t,i.prev)<0||we(i,i.next,t)<0}function Jp(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function bd(i,t){let e=Rc(i.i,i.x,i.y),n=Rc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Tu(i,t,e,n){let s=Rc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Zr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Rc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Kp(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Pc=class{static triangulate(t,e,n=2){return Np(t,e,n)}},is=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];wu(t),Eu(n,t);let o=t.length;e.forEach(wu);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,Eu(n,e[c]);let a=Pc.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function wu(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Eu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var cs=class i extends se{constructor(t=new Di([new dt(.5,.5),new dt(-.5,.5),new dt(-.5,-.5),new dt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new kt(s,3)),this.setAttribute("uv",new kt(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,T=e.UVGenerator!==void 0?e.UVGenerator:jp,A,v=!1,M,b,L,_;if(p){A=p.getSpacedPoints(h),v=!0,u=!1;let at=p.isCatmullRomCurve3?p.closed:!1;M=p.computeFrenetFrames(h,at),b=new D,L=new D,_=new D}u||(g=0,f=0,m=0,x=0);let w=a.extractPoints(l),C=w.shape,U=w.holes;if(!is.isClockWise(C)){C=C.reverse();for(let at=0,ct=U.length;at<ct;at++){let ut=U[at];is.isClockWise(ut)&&(U[at]=ut.reverse())}}function N(at){let ut=10000000000000001e-36,pt=at[0];for(let _t=1;_t<=at.length;_t++){let zt=_t%at.length,Ot=at[zt],Ht=Ot.x-pt.x,Jt=Ot.y-pt.y,z=Ht*Ht+Jt*Jt,ae=Math.max(Math.abs(Ot.x),Math.abs(Ot.y),Math.abs(pt.x),Math.abs(pt.y)),ee=ut*ae*ae;if(z<=ee){at.splice(zt,1),_t--;continue}pt=Ot}}N(C),U.forEach(N);let R=U.length,O=C;for(let at=0;at<R;at++){let ct=U[at];C=C.concat(ct)}function G(at,ct,ut){return ct||Zt("ExtrudeGeometry: vec does not exist"),at.clone().addScaledVector(ct,ut)}let W=C.length;function q(at,ct,ut){let pt,_t,zt,Ot=at.x-ct.x,Ht=at.y-ct.y,Jt=ut.x-at.x,z=ut.y-at.y,ae=Ot*Ot+Ht*Ht,ee=Ot*z-Ht*Jt;if(Math.abs(ee)>Number.EPSILON){let P=Math.sqrt(ae),y=Math.sqrt(Jt*Jt+z*z),E=ct.x-Ht/P,F=ct.y+Ot/P,k=ut.x-z/y,j=ut.y+Jt/y,et=((k-E)*z-(j-F)*Jt)/(Ot*z-Ht*Jt);pt=E+Ot*et-at.x,_t=F+Ht*et-at.y;let Y=pt*pt+_t*_t;if(Y<=2)return new dt(pt,_t);zt=Math.sqrt(Y/2)}else{let P=!1;Ot>Number.EPSILON?Jt>Number.EPSILON&&(P=!0):Ot<-Number.EPSILON?Jt<-Number.EPSILON&&(P=!0):Math.sign(Ht)===Math.sign(z)&&(P=!0),P?(pt=-Ht,_t=Ot,zt=Math.sqrt(ae)):(pt=Ot,_t=Ht,zt=Math.sqrt(ae/2))}return new dt(pt/zt,_t/zt)}let X=[];for(let at=0,ct=O.length,ut=ct-1,pt=at+1;at<ct;at++,ut++,pt++)ut===ct&&(ut=0),pt===ct&&(pt=0),X[at]=q(O[at],O[ut],O[pt]);let Z=[],J,Mt=X.concat();for(let at=0,ct=R;at<ct;at++){let ut=U[at];J=[];for(let pt=0,_t=ut.length,zt=_t-1,Ot=pt+1;pt<_t;pt++,zt++,Ot++)zt===_t&&(zt=0),Ot===_t&&(Ot=0),J[pt]=q(ut[pt],ut[zt],ut[Ot]);Z.push(J),Mt=Mt.concat(J)}let yt;if(g===0)yt=is.triangulateShape(O,U);else{let at=[],ct=[];for(let ut=0;ut<g;ut++){let pt=ut/g,_t=f*Math.cos(pt*Math.PI/2),zt=m*Math.sin(pt*Math.PI/2)+x;for(let Ot=0,Ht=O.length;Ot<Ht;Ot++){let Jt=G(O[Ot],X[Ot],zt);gt(Jt.x,Jt.y,-_t),pt===0&&at.push(Jt)}for(let Ot=0,Ht=R;Ot<Ht;Ot++){let Jt=U[Ot];J=Z[Ot];let z=[];for(let ae=0,ee=Jt.length;ae<ee;ae++){let P=G(Jt[ae],J[ae],zt);gt(P.x,P.y,-_t),pt===0&&z.push(P)}pt===0&&ct.push(z)}}yt=is.triangulateShape(at,ct)}let It=yt.length,Rt=m+x;for(let at=0;at<W;at++){let ct=u?G(C[at],Mt[at],Rt):C[at];v?(L.copy(M.normals[0]).multiplyScalar(ct.x),b.copy(M.binormals[0]).multiplyScalar(ct.y),_.copy(A[0]).add(L).add(b),gt(_.x,_.y,_.z)):gt(ct.x,ct.y,0)}for(let at=1;at<=h;at++)for(let ct=0;ct<W;ct++){let ut=u?G(C[ct],Mt[ct],Rt):C[ct];v?(L.copy(M.normals[at]).multiplyScalar(ut.x),b.copy(M.binormals[at]).multiplyScalar(ut.y),_.copy(A[at]).add(L).add(b),gt(_.x,_.y,_.z)):gt(ut.x,ut.y,d/h*at)}for(let at=g-1;at>=0;at--){let ct=at/g,ut=f*Math.cos(ct*Math.PI/2),pt=m*Math.sin(ct*Math.PI/2)+x;for(let _t=0,zt=O.length;_t<zt;_t++){let Ot=G(O[_t],X[_t],pt);gt(Ot.x,Ot.y,d+ut)}for(let _t=0,zt=U.length;_t<zt;_t++){let Ot=U[_t];J=Z[_t];for(let Ht=0,Jt=Ot.length;Ht<Jt;Ht++){let z=G(Ot[Ht],J[Ht],pt);v?gt(z.x,z.y+A[h-1].y,A[h-1].x+ut):gt(z.x,z.y,d+ut)}}}Xt(),tt();function Xt(){let at=s.length/3;if(u){let ct=0,ut=W*ct;for(let pt=0;pt<It;pt++){let _t=yt[pt];bt(_t[2]+ut,_t[1]+ut,_t[0]+ut)}ct=h+g*2,ut=W*ct;for(let pt=0;pt<It;pt++){let _t=yt[pt];bt(_t[0]+ut,_t[1]+ut,_t[2]+ut)}}else{for(let ct=0;ct<It;ct++){let ut=yt[ct];bt(ut[2],ut[1],ut[0])}for(let ct=0;ct<It;ct++){let ut=yt[ct];bt(ut[0]+W*h,ut[1]+W*h,ut[2]+W*h)}}n.addGroup(at,s.length/3-at,0)}function tt(){let at=s.length/3,ct=0;ot(O,ct),ct+=O.length;for(let ut=0,pt=U.length;ut<pt;ut++){let _t=U[ut];ot(_t,ct),ct+=_t.length}n.addGroup(at,s.length/3-at,1)}function ot(at,ct){let ut=at.length;for(;--ut>=0;){let pt=ut,_t=ut-1;_t<0&&(_t=at.length-1);for(let zt=0,Ot=h+g*2;zt<Ot;zt++){let Ht=W*zt,Jt=W*(zt+1),z=ct+pt+Ht,ae=ct+_t+Ht,ee=ct+_t+Jt,P=ct+pt+Jt;vt(z,ae,ee,P)}}}function gt(at,ct,ut){c.push(at),c.push(ct),c.push(ut)}function bt(at,ct,ut){Lt(at),Lt(ct),Lt(ut);let pt=s.length/3,_t=T.generateTopUV(n,s,pt-3,pt-2,pt-1);Gt(_t[0]),Gt(_t[1]),Gt(_t[2])}function vt(at,ct,ut,pt){Lt(at),Lt(ct),Lt(pt),Lt(ct),Lt(ut),Lt(pt);let _t=s.length/3,zt=T.generateSideWallUV(n,s,_t-6,_t-3,_t-2,_t-1);Gt(zt[0]),Gt(zt[1]),Gt(zt[3]),Gt(zt[1]),Gt(zt[2]),Gt(zt[3])}function Lt(at){s.push(c[at*3+0]),s.push(c[at*3+1]),s.push(c[at*3+2])}function Gt(at){r.push(at.x),r.push(at.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Qp(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new _a[s.type]().fromJSON(s)),new i(n,t.options)}},jp={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new dt(r,o),new dt(a,c),new dt(l,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],d=t[n*3+2],u=t[s*3],f=t[s*3+1],m=t[s*3+2],x=t[r*3],g=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new dt(o,1-c),new dt(l,1-d),new dt(u,1-m),new dt(x,1-p)]:[new dt(a,1-c),new dt(h,1-d),new dt(f,1-m),new dt(g,1-p)]}};function Qp(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var hs=class i extends se{constructor(t=[new dt(0,-.5),new dt(.5,0),new dt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=jt(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/e,d=new D,u=new dt,f=new D,m=new D,x=new D,g=0,p=0;for(let T=0;T<=t.length-1;T++)switch(T){case 0:g=t[T+1].x-t[T].x,p=t[T+1].y-t[T].y,f.x=p*1,f.y=-g,f.z=p*0,x.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case t.length-1:c.push(x.x,x.y,x.z);break;default:g=t[T+1].x-t[T].x,p=t[T+1].y-t[T].y,f.x=p*1,f.y=-g,f.z=p*0,m.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),c.push(f.x,f.y,f.z),x.copy(m)}for(let T=0;T<=e;T++){let A=n+T*h*s,v=Math.sin(A),M=Math.cos(A);for(let b=0;b<=t.length-1;b++){d.x=t[b].x*v,d.y=t[b].y,d.z=t[b].x*M,o.push(d.x,d.y,d.z),u.x=T/e,u.y=b/(t.length-1),a.push(u.x,u.y);let L=c[3*b+0]*v,_=c[3*b+1],w=c[3*b+0]*M;l.push(L,_,w)}}for(let T=0;T<e;T++)for(let A=0;A<t.length-1;A++){let v=A+T*t.length,M=v,b=v+t.length,L=v+t.length+1,_=v+1;r.push(M,b,_),r.push(L,_,b)}this.setIndex(r),this.setAttribute("position",new kt(o,3)),this.setAttribute("uv",new kt(a,2)),this.setAttribute("normal",new kt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Jr=class i extends se{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,d=t/a,u=e/c,f=[],m=[],x=[],g=[];for(let p=0;p<h;p++){let T=p*u-o;for(let A=0;A<l;A++){let v=A*d-r;m.push(v,-T,0),x.push(0,0,1),g.push(A/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let T=0;T<a;T++){let A=T+l*p,v=T+l*(p+1),M=T+1+l*(p+1),b=T+1+l*p;f.push(A,v,b),f.push(v,M,b)}this.setIndex(f),this.setAttribute("position",new kt(m,3)),this.setAttribute("normal",new kt(x,3)),this.setAttribute("uv",new kt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Kr=class i extends se{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],h=[],d=t,u=(e-t)/s,f=new D,m=new dt;for(let x=0;x<=s;x++){for(let g=0;g<=n;g++){let p=r+g/n*o;f.x=d*Math.cos(p),f.y=d*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),m.x=(f.x/e+1)/2,m.y=(f.y/e+1)/2,h.push(m.x,m.y)}d+=u}for(let x=0;x<s;x++){let g=x*(n+1);for(let p=0;p<n;p++){let T=p+g,A=T,v=T+n+1,M=T+n+2,b=T+1;a.push(A,v,b),a.push(v,M,b)}}this.setIndex(a),this.setAttribute("position",new kt(c,3)),this.setAttribute("normal",new kt(l,3)),this.setAttribute("uv",new kt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var bn=class i extends se{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],d=new D,u=new D,f=[],m=[],x=[],g=[];for(let p=0;p<=n;p++){let T=[],A=p/n,v=o+A*a,M=t*Math.cos(v),b=Math.sqrt(t*t-M*M),L=0;p===0&&o===0?L=.5/e:p===n&&c===Math.PI&&(L=-.5/e);for(let _=0;_<=e;_++){let w=_/e,C=s+w*r;d.x=-b*Math.cos(C),d.y=M,d.z=b*Math.sin(C),m.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),g.push(w+L,1-A),T.push(l++)}h.push(T)}for(let p=0;p<n;p++)for(let T=0;T<e;T++){let A=h[p][T+1],v=h[p][T],M=h[p+1][T],b=h[p+1][T+1];(p!==0||o>0)&&f.push(A,v,b),(p!==n-1||c<Math.PI)&&f.push(v,M,b)}this.setIndex(f),this.setAttribute("position",new kt(m,3)),this.setAttribute("normal",new kt(x,3)),this.setAttribute("uv",new kt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var us=class i extends se{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],h=[],d=[],u=new D,f=new D,m=new D;for(let x=0;x<=n;x++){let g=o+x/n*a;for(let p=0;p<=s;p++){let T=p/s*r;f.x=(t+e*Math.cos(g))*Math.cos(T),f.y=(t+e*Math.cos(g))*Math.sin(T),f.z=e*Math.sin(g),l.push(f.x,f.y,f.z),u.x=t*Math.cos(T),u.y=t*Math.sin(T),m.subVectors(f,u).normalize(),h.push(m.x,m.y,m.z),d.push(p/s),d.push(x/n)}}for(let x=1;x<=n;x++)for(let g=1;g<=s;g++){let p=(s+1)*x+g-1,T=(s+1)*(x-1)+g-1,A=(s+1)*(x-1)+g,v=(s+1)*x+g;c.push(p,T,v),c.push(T,A,v)}this.setIndex(c),this.setAttribute("position",new kt(l,3)),this.setAttribute("normal",new kt(h,3)),this.setAttribute("uv",new kt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var fi=class i extends se{constructor(t=new Wr(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new D,c=new D,l=new dt,h=new D,d=[],u=[],f=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new kt(d,3)),this.setAttribute("normal",new kt(u,3)),this.setAttribute("uv",new kt(f,2));function x(){for(let A=0;A<e;A++)g(A);g(r===!1?e:0),T(),p()}function g(A){h=t.getPointAt(A/e,h);let v=o.normals[A],M=o.binormals[A];for(let b=0;b<=s;b++){let L=b/s*Math.PI*2,_=Math.sin(L),w=-Math.cos(L);c.x=w*v.x+_*M.x,c.y=w*v.y+_*M.y,c.z=w*v.z+_*M.z,c.normalize(),u.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,d.push(a.x,a.y,a.z)}}function p(){for(let A=1;A<=e;A++)for(let v=1;v<=s;v++){let M=(s+1)*(A-1)+(v-1),b=(s+1)*A+(v-1),L=(s+1)*A+v,_=(s+1)*(A-1)+v;m.push(M,b,_),m.push(b,L,_)}}function T(){for(let A=0;A<=e;A++)for(let v=0;v<=s;v++)l.x=A/e,l.y=v/s,f.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new _a[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function xs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Au(s))s.isRenderTargetTexture?(Wt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Au(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function $e(i){let t={};for(let e=0;e<i.length;e++){let n=xs(i[e]);for(let s in n)t[s]=n[s]}return t}function Au(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function $p(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function oh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ie.workingColorSpace}var Td={clone:xs,merge:$e},tm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,em=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Tn=class extends di{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=tm,this.fragmentShader=em,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=xs(t.uniforms),this.uniformsGroups=$p(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Qt().setHex(s.value);break;case"v2":this.uniforms[n].value=new dt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new D().fromArray(s.value);break;case"v4":this.uniforms[n].value=new be().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Kt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ue().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ya=class extends Tn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},hn=class extends di{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Qt(16777215),this.roughness=1,this.metalness=0,this['map']=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=vl,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this['map']=t['map'],this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var va=class extends di{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=rd,this['map']=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this['map']=t['map'],this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ma=class extends di{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this['map']=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this['map']=t['map'],this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Os(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Sc(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ni=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Sa=class extends Ni{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:wc,endingEnd:wc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ec:r=t,a=2*e-n;break;case Ac:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Ec:o=t,c=2*n-e;break;case Ac:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,m=(n-e)/(s-e),x=m*m,g=x*m,p=-u*g+2*u*x-u*m,T=(1+u)*g+(-1.5-2*u)*x+(-.5+u)*m+1,A=(-1-f)*g+(1.5+f)*x+.5*m,v=f*g-f*x;for(let M=0;M!==a;++M)r[M]=p*o[h+M]+T*o[l+M]+A*o[c+M]+v*o[d+M];return r}},ba=class extends Ni{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),d=1-h;for(let u=0;u!==a;++u)r[u]=o[l+u]*d+o[c+u]*h;return r}},Ta=class extends Ni{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},wa=class extends Ni{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this.inTangents,d=this.outTangents;if(!h||!d){let m=(n-e)/(s-e),x=1-m;for(let g=0;g!==a;++g)r[g]=o[l+g]*x+o[c+g]*m;return r}let u=a*2,f=t-1;for(let m=0;m!==a;++m){let x=o[l+m],g=o[c+m],p=f*u+m*2,T=d[p],A=d[p+1],v=t*u+m*2,M=h[v],b=h[v+1],L=im(n,e,T,M,s);r[m]=wd(L,x,A,b,g)}return r}};function wd(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function nm(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function im(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=wd(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let c=nm(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var wn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Os(e,this.TimeBufferType),this.values=Os(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Os(t.times,Array),values:Os(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Sc(t.settings)&&(n.settings={inTangents:Os(t.settings.inTangents,Array),outTangents:Os(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ta(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ba(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Sa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new wa(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ar:e=this.InterpolantFactoryMethodDiscrete;break;case aa:e=this.InterpolantFactoryMethodLinear;break;case Ko:e=this.InterpolantFactoryMethodSmooth;break;case Tc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Wt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ar;case this.InterpolantFactoryMethodLinear:return aa;case this.InterpolantFactoryMethodSmooth:return Ko;case this.InterpolantFactoryMethodBezier:return Tc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Sc(this.settings)&&(Cu(this.settings.inTangents,t),Cu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Zt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Zt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){Zt("KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){Zt("KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&qf(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){Zt("KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ko,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let d=a*n,u=d-n,f=d+n;for(let m=0;m!==n;++m){let x=e[d+m];if(x!==e[u+m]||x!==e[f+m]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let d=a*n,u=o*n;for(let f=0;f!==n;++f)e[u+f]=e[d+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Sc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Cu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}wn.prototype.ValueTypeName="";wn.prototype.TimeBufferType=Float32Array;wn.prototype.ValueBufferType=Float32Array;wn.prototype.DefaultInterpolation=aa;var Ui=class extends wn{constructor(t,e,n){super(t,e,n)}};Ui.prototype.ValueTypeName="bool";Ui.prototype.ValueBufferType=Array;Ui.prototype.DefaultInterpolation=Ar;Ui.prototype.InterpolantFactoryMethodLinear=void 0;Ui.prototype.InterpolantFactoryMethodSmooth=void 0;var Ea=class extends wn{constructor(t,e,n,s){super(t,e,n,s)}};Ea.prototype.ValueTypeName="color";var Aa=class extends wn{constructor(t,e,n,s){super(t,e,n,s)}};Aa.prototype.ValueTypeName="number";var Ca=class extends Ni{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)We.slerpFlat(r,0,o,l-a,o,l,c);return r}},jr=class extends wn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Ca(this.times,this.values,this.getValueSize(),t)}};jr.prototype.ValueTypeName="quaternion";jr.prototype.InterpolantFactoryMethodSmooth=void 0;var Fi=class extends wn{constructor(t,e,n){super(t,e,n)}};Fi.prototype.ValueTypeName="string";Fi.prototype.ValueBufferType=Array;Fi.prototype.DefaultInterpolation=Ar;Fi.prototype.InterpolantFactoryMethodLinear=void 0;Fi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ra=class extends wn{constructor(t,e,n,s){super(t,e,n,s)}};Ra.prototype.ValueTypeName="vector";var Pa=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=l.length;d<u;d+=2){let f=l[d],m=l[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ed=new Pa,Ia=class{constructor(t){this.manager=t!==void 0?t:Ed,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Ia.DEFAULT_MATERIAL_NAME="__DEFAULT";var Qr=class extends Xe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Qt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},$r=class extends Qr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Xe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Qt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},bc=new ue,Ru=new D,Pu=new D,La=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this['mapSize']=new dt(512,512),this['mapType']=dn,this['map']=null,this['mapPass']=null,this.matrix=new ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new js,this._frameExtents=new dt(1,1),this._viewportCount=1,this._viewports=[new be(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Ru.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ru),Pu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Pu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){bc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(bc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===Ws||t.reversedDepth?e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),e.multiply(bc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this['map']&&this['map'].dispose(),this['mapPass']&&this['mapPass'].dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this['mapSize'].copy(t['mapSize']),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t['mapSize']=this['mapSize'].toArray(),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Zo=new D,Jo=new We,Zn=new D,to=class extends Xe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ue,this.projectionMatrix=new ue,this.projectionMatrixInverse=new ue,this.coordinateSystem=kn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Zo,Jo,Zn),Zn.x===1&&Zn.y===1&&Zn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Zo,Jo,Zn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Zo,Jo,Zn),Zn.x===1&&Zn.y===1&&Zn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Zo,Jo,Zn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Pi=new D,Iu=new dt,Lu=new dt,Qe=class extends to{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=qs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Vs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return qs*2*Math.atan(Math.tan(Vs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Pi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Pi.x,Pi.y).multiplyScalar(-t/Pi.z),Pi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Pi.x,Pi.y).multiplyScalar(-t/Pi.z)}getViewSize(t,e){return this.getViewBounds(t,Iu,Lu),e.subVectors(Lu,Iu)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Vs*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var er=class extends to{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ic=class extends La{constructor(){super(new er(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},nr=class extends Qr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Xe.DEFAULT_UP),this.updateMatrix(),this.target=new Xe,this.shadow=new Ic}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Bs=-90,zs=1,Da=class extends Xe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Qe(Bs,zs,t,e);s.layers=this.layers,this.add(s);let r=new Qe(Bs,zs,t,e);r.layers=this.layers,this.add(r);let o=new Qe(Bs,zs,t,e);o.layers=this.layers,this.add(o);let a=new Qe(Bs,zs,t,e);a.layers=this.layers,this.add(a);let c=new Qe(Bs,zs,t,e);c.layers=this.layers,this.add(c);let l=new Qe(Bs,zs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===kn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Ws)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Na=class extends Qe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var ah="\\[\\]\\.:\\/",sm=new RegExp("["+ah+"]","g"),lh="[^"+ah+"]",rm="[^"+ah.replace("\\.","")+"]",om=/((?:WC+[\/:])*)/.source.replace("WC",lh),am=/(WCOD+)?/.source.replace("WCOD",rm),lm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",lh),cm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",lh),hm=new RegExp("^"+om+am+lm+cm+"$"),um=["material","materials","bones","map"],Lc=class{constructor(t,e,n){let s=n||Se.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Se=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(sm,"")}static parseTrackName(t){let e=hm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);um.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Wt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){Zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Zt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Zt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t['map'];break}if(!t.material){Zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material['map']){Zt("PropertyBinding: Can not bind to material['map'] as node.material does not have a map.",this);return}t=t.material['map'];break;default:if(t[n]===void 0){Zt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){Zt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;Zt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Se.Composite=Lc;Se.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Se.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Se.prototype.GetterByBindingType=[Se.prototype._getValue_direct,Se.prototype._getValue_array,Se.prototype._getValue_arrayElement,Se.prototype._getValue_toArray];Se.prototype.SetterByBindingTypeAndVersioning=[[Se.prototype._setValue_direct,Se.prototype._setValue_direct_setNeedsUpdate,Se.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_array,Se.prototype._setValue_array_setNeedsUpdate,Se.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_arrayElement,Se.prototype._setValue_arrayElement_setNeedsUpdate,Se.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_fromArray,Se.prototype._setValue_fromArray_setNeedsUpdate,Se.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var cv=new Float32Array(1);var Du=new ue,eo=class{constructor(t,e,n=0,s=1/0){this.ray=new Ii(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Zs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Zt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Du.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Du),this}intersectObject(t,e=!0,n=[]){return Dc(t,this,n,e),n.sort(Nu),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Dc(t[s],this,n,e);return n.sort(Nu),n}};function Nu(i,t){return i.distance-t.distance}function Dc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Dc(r[o],t,e,!0)}}var ir=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=jt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(jt(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Nc=class i{static{i.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};var no=class extends Vn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function ch(i,t,e,n){let s=dm(n);switch(e){case $c:return i*t;case eh:return i*t/s.components*s.byteLength;case Va:return i*t/s.components*s.byteLength;case Hi:return i*t*2/s.components*s.byteLength;case Ga:return i*t*2/s.components*s.byteLength;case th:return i*t*3/s.components*s.byteLength;case fn:return i*t*4/s.components*s.byteLength;case Ha:return i*t*4/s.components*s.byteLength;case ro:case oo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ao:case lo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Xa:case Ya:return Math.max(i,16)*Math.max(t,8)/4;case Wa:case qa:return Math.max(i,8)*Math.max(t,8)/2;case Za:case Ja:case ja:case Qa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ka:case co:case $a:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case tl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case el:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case nl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case il:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case sl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case rl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ol:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case al:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ll:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case cl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case hl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ul:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case dl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case fl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case pl:case ml:case gl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case _l:case xl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ho:case yl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function dm(i){switch(i){case dn:case Jc:return{byteLength:1,components:1};case or:case Kc:case En:return{byteLength:2,components:1};case za:case ka:return{byteLength:2,components:4};case Wn:case Ba:case Xn:return{byteLength:4,components:1};case jc:case Qc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?Wt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Zd(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function vm(i){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,d=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,c,l){let h=c.array,d=c.updateRanges;if(i.bindBuffer(l,a),d.length===0)i.bufferSubData(l,0,h);else{d.sort((f,m)=>f.start-m.start);let u=0;for(let f=1;f<d.length;f++){let m=d[u],x=d[f];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++u,d[u]=x)}d.length=u+1;for(let f=0,m=d.length;f<m;f++){let x=d[f];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Mm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Sm=`#ifdef USE_ALPHAHASH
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
#endif`,bm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Tm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,wm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Em=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Am=`#ifdef USE_AOMAP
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
#endif`,Cm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Rm=`#ifdef USE_BATCHING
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
#endif`,Pm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Im=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Lm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Dm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Nm=`#ifdef USE_IRIDESCENCE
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
#endif`,Um=`#ifdef USE_BUMPMAP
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
#endif`,Fm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Om=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Bm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,zm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,km=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Vm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Gm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Hm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Wm=`#define PI 3.141592653589793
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
} // validated`,Xm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,qm=`vec3 transformedNormal = objectNormal;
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
#endif`,Ym=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Zm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Jm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Km=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,jm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Qm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,$m=`#ifdef USE_ENVMAP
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
#endif`,tg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,eg=`#ifdef USE_ENVMAP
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
#endif`,ng=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ig=`#ifdef USE_ENVMAP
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
#endif`,sg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,rg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,og=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ag=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,lg=`#ifdef USE_GRADIENTMAP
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
}`,cg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,hg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ug=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,dg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,fg=`#ifdef USE_ENVMAP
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
#endif`,pg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,mg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,gg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_g=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,xg=`PhysicalMaterial material;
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
#endif`,yg=`uniform sampler2D dfgLUT;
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
}`,vg=`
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
#endif`,Mg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Sg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,bg=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,Tg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,wg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Eg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ag=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Cg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Rg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Pg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ig=`#if defined( USE_POINTS_UV )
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
#endif`,Lg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Dg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ng=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ug=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Fg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Og=`#ifdef USE_MORPHTARGETS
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
#endif`,Bg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,kg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Vg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Wg=`#ifdef USE_NORMALMAP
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
#endif`,Xg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,qg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Yg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Zg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Jg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Kg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,jg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Qg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$g=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,t0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,e0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,n0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,i0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,s0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,r0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,o0=`float getShadowMask() {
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
}`,a0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,l0=`#ifdef USE_SKINNING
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
#endif`,c0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,h0=`#ifdef USE_SKINNING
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
#endif`,u0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,d0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,f0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,p0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,m0=`#ifdef USE_TRANSMISSION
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
#endif`,g0=`#ifdef USE_TRANSMISSION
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
#endif`,_0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,x0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,y0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,v0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,M0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,S0=`uniform sampler2D t2D;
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
}`,b0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,T0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,w0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,E0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,A0=`#include <common>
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
}`,C0=`#if DEPTH_PACKING == 3200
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
}`,R0=`#define DISTANCE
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
}`,P0=`#define DISTANCE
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
}`,I0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,L0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,D0=`uniform float scale;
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
}`,N0=`uniform vec3 diffuse;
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
}`,U0=`#include <common>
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
}`,F0=`uniform vec3 diffuse;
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
}`,O0=`#define LAMBERT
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
}`,B0=`#define LAMBERT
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
}`,z0=`#define MATCAP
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
}`,k0=`#define MATCAP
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
}`,V0=`#define NORMAL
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
}`,G0=`#define NORMAL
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
}`,H0=`#define PHONG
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
}`,W0=`#define PHONG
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
}`,X0=`#define STANDARD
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
}`,q0=`#define STANDARD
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
}`,Y0=`#define TOON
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
}`,Z0=`#define TOON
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
}`,J0=`uniform float size;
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
}`,K0=`uniform vec3 diffuse;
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
}`,j0=`#include <common>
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
}`,Q0=`uniform vec3 color;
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
}`,$0=`uniform float rotation;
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
}`,t_=`uniform vec3 diffuse;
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
}`,te={alphahash_fragment:Mm,alphahash_pars_fragment:Sm,alphamap_fragment:bm,alphamap_pars_fragment:Tm,alphatest_fragment:wm,alphatest_pars_fragment:Em,aomap_fragment:Am,aomap_pars_fragment:Cm,batching_pars_vertex:Rm,batching_vertex:Pm,begin_vertex:Im,beginnormal_vertex:Lm,bsdfs:Dm,iridescence_fragment:Nm,bumpmap_pars_fragment:Um,clipping_planes_fragment:Fm,clipping_planes_pars_fragment:Om,clipping_planes_pars_vertex:Bm,clipping_planes_vertex:zm,color_fragment:km,color_pars_fragment:Vm,color_pars_vertex:Gm,color_vertex:Hm,common:Wm,cube_uv_reflection_fragment:Xm,defaultnormal_vertex:qm,displacementmap_pars_vertex:Ym,displacementmap_vertex:Zm,emissivemap_fragment:Jm,emissivemap_pars_fragment:Km,colorspace_fragment:jm,colorspace_pars_fragment:Qm,envmap_fragment:$m,envmap_common_pars_fragment:tg,envmap_pars_fragment:eg,envmap_pars_vertex:ng,envmap_physical_pars_fragment:fg,envmap_vertex:ig,fog_vertex:sg,fog_pars_vertex:rg,fog_fragment:og,fog_pars_fragment:ag,gradientmap_pars_fragment:lg,lightmap_pars_fragment:cg,lights_lambert_fragment:hg,lights_lambert_pars_fragment:ug,lights_pars_begin:dg,lights_toon_fragment:pg,lights_toon_pars_fragment:mg,lights_phong_fragment:gg,lights_phong_pars_fragment:_g,lights_physical_fragment:xg,lights_physical_pars_fragment:yg,lights_fragment_begin:vg,lights_fragment_maps:Mg,lights_fragment_end:Sg,lightprobes_pars_fragment:bg,logdepthbuf_fragment:Tg,logdepthbuf_pars_fragment:wg,logdepthbuf_pars_vertex:Eg,logdepthbuf_vertex:Ag,map_fragment:Cg,map_pars_fragment:Rg,map_particle_fragment:Pg,map_particle_pars_fragment:Ig,metalnessmap_fragment:Lg,metalnessmap_pars_fragment:Dg,morphinstance_vertex:Ng,morphcolor_vertex:Ug,morphnormal_vertex:Fg,morphtarget_pars_vertex:Og,morphtarget_vertex:Bg,normal_fragment_begin:zg,normal_fragment_maps:kg,normal_pars_fragment:Vg,normal_pars_vertex:Gg,normal_vertex:Hg,normalmap_pars_fragment:Wg,clearcoat_normal_fragment_begin:Xg,clearcoat_normal_fragment_maps:qg,clearcoat_pars_fragment:Yg,iridescence_pars_fragment:Zg,opaque_fragment:Jg,packing:Kg,premultiplied_alpha_fragment:jg,project_vertex:Qg,dithering_fragment:$g,dithering_pars_fragment:t0,roughnessmap_fragment:e0,roughnessmap_pars_fragment:n0,shadowmap_pars_fragment:i0,shadowmap_pars_vertex:s0,shadowmap_vertex:r0,shadowmask_pars_fragment:o0,skinbase_vertex:a0,skinning_pars_vertex:l0,skinning_vertex:c0,skinnormal_vertex:h0,specularmap_fragment:u0,specularmap_pars_fragment:d0,tonemapping_fragment:f0,tonemapping_pars_fragment:p0,transmission_fragment:m0,transmission_pars_fragment:g0,uv_pars_fragment:_0,uv_pars_vertex:x0,uv_vertex:y0,worldpos_vertex:v0,background_vert:M0,background_frag:S0,backgroundCube_vert:b0,backgroundCube_frag:T0,cube_vert:w0,cube_frag:E0,depth_vert:A0,depth_frag:C0,distance_vert:R0,distance_frag:P0,equirect_vert:I0,equirect_frag:L0,linedashed_vert:D0,linedashed_frag:N0,meshbasic_vert:U0,meshbasic_frag:F0,meshlambert_vert:O0,meshlambert_frag:B0,meshmatcap_vert:z0,meshmatcap_frag:k0,meshnormal_vert:V0,meshnormal_frag:G0,meshphong_vert:H0,meshphong_frag:W0,meshphysical_vert:X0,meshphysical_frag:q0,meshtoon_vert:Y0,meshtoon_frag:Z0,points_vert:J0,points_frag:K0,shadow_vert:j0,shadow_frag:Q0,sprite_vert:$0,sprite_frag:t_},wt={common:{diffuse:{value:new Qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Kt}},envmap:{envMap:{value:null},envMapRotation:{value:new Kt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Kt},normalScale:{value:new dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new D},probesMax:{value:new D},probesResolution:{value:new D}},points:{diffuse:{value:new Qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0},uvTransform:{value:new Kt}},sprite:{diffuse:{value:new Qt(16777215)},opacity:{value:1},center:{value:new dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}}},ti={basic:{uniforms:$e([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.fog]),vertexShader:te.meshbasic_vert,fragmentShader:te.meshbasic_frag},lambert:{uniforms:$e([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new Qt(0)},envMapIntensity:{value:1}}]),vertexShader:te.meshlambert_vert,fragmentShader:te.meshlambert_frag},phong:{uniforms:$e([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new Qt(0)},specular:{value:new Qt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:te.meshphong_vert,fragmentShader:te.meshphong_frag},standard:{uniforms:$e([wt.common,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.roughnessmap,wt.metalnessmap,wt.fog,wt.lights,{emissive:{value:new Qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag},toon:{uniforms:$e([wt.common,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.gradientmap,wt.fog,wt.lights,{emissive:{value:new Qt(0)}}]),vertexShader:te.meshtoon_vert,fragmentShader:te.meshtoon_frag},matcap:{uniforms:$e([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,{matcap:{value:null}}]),vertexShader:te.meshmatcap_vert,fragmentShader:te.meshmatcap_frag},points:{uniforms:$e([wt.points,wt.fog]),vertexShader:te.points_vert,fragmentShader:te.points_frag},dashed:{uniforms:$e([wt.common,wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:te.linedashed_vert,fragmentShader:te.linedashed_frag},depth:{uniforms:$e([wt.common,wt.displacementmap]),vertexShader:te.depth_vert,fragmentShader:te.depth_frag},normal:{uniforms:$e([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,{opacity:{value:1}}]),vertexShader:te.meshnormal_vert,fragmentShader:te.meshnormal_frag},sprite:{uniforms:$e([wt.sprite,wt.fog]),vertexShader:te.sprite_vert,fragmentShader:te.sprite_frag},background:{uniforms:{uvTransform:{value:new Kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:te.background_vert,fragmentShader:te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Kt}},vertexShader:te.backgroundCube_vert,fragmentShader:te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:te.cube_vert,fragmentShader:te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:te.equirect_vert,fragmentShader:te.equirect_frag},distance:{uniforms:$e([wt.common,wt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:te.distance_vert,fragmentShader:te.distance_frag},shadow:{uniforms:$e([wt.lights,wt.fog,{color:{value:new Qt(0)},opacity:{value:1}}]),vertexShader:te.shadow_vert,fragmentShader:te.shadow_frag}};ti.physical={uniforms:$e([ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Kt},clearcoatNormalScale:{value:new dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Kt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Kt},sheen:{value:0},sheenColor:{value:new Qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Kt},transmissionSamplerSize:{value:new dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Kt},attenuationDistance:{value:0},attenuationColor:{value:new Qt(0)},specularColor:{value:new Qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Kt},anisotropyVector:{value:new dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Kt}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag};var bl={r:0,b:0,g:0},e_=new ue,Jd=new Kt;Jd.set(-1,0,0,0,1,0,0,0,1);function n_(i,t,e,n,s,r){let o=new Qt(0),a=s===!0?0:1,c,l,h=null,d=0,u=null;function f(T){let A=T.isScene===!0?T.background:null;if(A&&A.isTexture){let v=T.backgroundBlurriness>0;A=t.get(A,v)}return A}function m(T){let A=!1,v=f(T);v===null?g(o,a):v&&v.isColor&&(g(v,1),A=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?e.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||A)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(T,A){let v=f(A);v&&(v.isCubeTexture||v['mapping']===ms)?(l===void 0&&(l=new ye(new ke(1,1,1),new Tn({name:"BackgroundCubeMaterial",uniforms:xs(ti.backgroundCube.uniforms),vertexShader:ti.backgroundCube.vertexShader,fragmentShader:ti.backgroundCube.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(M,b,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=v,l.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(e_.makeRotationFromEuler(A.backgroundRotation)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Jd),l.material.toneMapped=ie.getTransfer(v.colorSpace)!==he,(h!==v||d!==v.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=v,d=v.version,u=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new ye(new Jr(2,2),new Tn({name:"BackgroundMaterial",uniforms:xs(ti.background.uniforms),vertexShader:ti.background.vertexShader,fragmentShader:ti.background.fragmentShader,side:zi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.toneMapped=ie.getTransfer(v.colorSpace)!==he,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||d!==v.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=v,d=v.version,u=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null))}function g(T,A){T.getRGB(bl,oh(i)),e.buffers.color.setClear(bl.r,bl.g,bl.b,A,r)}function p(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(T,A=1){o.set(T),a=A,g(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(T){a=T,g(o,a)},render:m,addToRenderList:x,dispose:p}}function i_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(U,I,N,R,O){let G=!1,W=d(U,R,N,I);r!==W&&(r=W,l(r.object)),G=f(U,R,N,O),G&&m(U,R,N,O),O!==null&&t.update(O,i.ELEMENT_ARRAY_BUFFER),(G||o)&&(o=!1,v(U,I,N,R),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function c(){return i.createVertexArray()}function l(U){return i.bindVertexArray(U)}function h(U){return i.deleteVertexArray(U)}function d(U,I,N,R){let O=R.wireframe===!0,G=n[I.id];G===void 0&&(G={},n[I.id]=G);let W=U.isInstancedMesh===!0?U.id:0,q=G[W];q===void 0&&(q={},G[W]=q);let X=q[N.id];X===void 0&&(X={},q[N.id]=X);let Z=X[O];return Z===void 0&&(Z=u(c()),X[O]=Z),Z}function u(U){let I=[],N=[],R=[];for(let O=0;O<e;O++)I[O]=0,N[O]=0,R[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:N,attributeDivisors:R,object:U,attributes:{},index:null}}function f(U,I,N,R){let O=r.attributes,G=I.attributes,W=0,q=N.getAttributes();for(let X in q)if(q[X].location>=0){let J=O[X],Mt=G[X];if(Mt===void 0&&(X==="instanceMatrix"&&U.instanceMatrix&&(Mt=U.instanceMatrix),X==="instanceColor"&&U.instanceColor&&(Mt=U.instanceColor)),J===void 0||J.attribute!==Mt||Mt&&J.data!==Mt.data)return!0;W++}return r.attributesNum!==W||r.index!==R}function m(U,I,N,R){let O={},G=I.attributes,W=0,q=N.getAttributes();for(let X in q)if(q[X].location>=0){let J=G[X];J===void 0&&(X==="instanceMatrix"&&U.instanceMatrix&&(J=U.instanceMatrix),X==="instanceColor"&&U.instanceColor&&(J=U.instanceColor));let Mt={};Mt.attribute=J,J&&J.data&&(Mt.data=J.data),O[X]=Mt,W++}r.attributes=O,r.attributesNum=W,r.index=R}function x(){let U=r.newAttributes;for(let I=0,N=U.length;I<N;I++)U[I]=0}function g(U){p(U,0)}function p(U,I){let N=r.newAttributes,R=r.enabledAttributes,O=r.attributeDivisors;N[U]=1,R[U]===0&&(i.enableVertexAttribArray(U),R[U]=1),O[U]!==I&&(i.vertexAttribDivisor(U,I),O[U]=I)}function T(){let U=r.newAttributes,I=r.enabledAttributes;for(let N=0,R=I.length;N<R;N++)I[N]!==U[N]&&(i.disableVertexAttribArray(N),I[N]=0)}function A(U,I,N,R,O,G,W){W===!0?i.vertexAttribIPointer(U,I,N,O,G):i.vertexAttribPointer(U,I,N,R,O,G)}function v(U,I,N,R){x();let O=R.attributes,G=N.getAttributes(),W=I.defaultAttributeValues;for(let q in G){let X=G[q];if(X.location>=0){let Z=O[q];if(Z===void 0&&(q==="instanceMatrix"&&U.instanceMatrix&&(Z=U.instanceMatrix),q==="instanceColor"&&U.instanceColor&&(Z=U.instanceColor)),Z!==void 0){let J=Z.normalized,Mt=Z.itemSize,yt=t.get(Z);if(yt===void 0)continue;let It=yt.buffer,Rt=yt.type,Xt=yt.bytesPerElement,tt=Rt===i.INT||Rt===i.UNSIGNED_INT||Z.gpuType===Ba;if(Z.isInterleavedBufferAttribute){let ot=Z.data,gt=ot.stride,bt=Z.offset;if(ot.isInstancedInterleavedBuffer){for(let vt=0;vt<X.locationSize;vt++)p(X.location+vt,ot.meshPerAttribute);U.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let vt=0;vt<X.locationSize;vt++)g(X.location+vt);i.bindBuffer(i.ARRAY_BUFFER,It);for(let vt=0;vt<X.locationSize;vt++)A(X.location+vt,Mt/X.locationSize,Rt,J,gt*Xt,(bt+Mt/X.locationSize*vt)*Xt,tt)}else{if(Z.isInstancedBufferAttribute){for(let ot=0;ot<X.locationSize;ot++)p(X.location+ot,Z.meshPerAttribute);U.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let ot=0;ot<X.locationSize;ot++)g(X.location+ot);i.bindBuffer(i.ARRAY_BUFFER,It);for(let ot=0;ot<X.locationSize;ot++)A(X.location+ot,Mt/X.locationSize,Rt,J,Mt*Xt,Mt/X.locationSize*ot*Xt,tt)}}else if(W!==void 0){let J=W[q];if(J!==void 0)switch(J.length){case 2:i.vertexAttrib2fv(X.location,J);break;case 3:i.vertexAttrib3fv(X.location,J);break;case 4:i.vertexAttrib4fv(X.location,J);break;default:i.vertexAttrib1fv(X.location,J)}}}}T()}function M(){w();for(let U in n){let I=n[U];for(let N in I){let R=I[N];for(let O in R){let G=R[O];for(let W in G)h(G[W].object),delete G[W];delete R[O]}}delete n[U]}}function b(U){if(n[U.id]===void 0)return;let I=n[U.id];for(let N in I){let R=I[N];for(let O in R){let G=R[O];for(let W in G)h(G[W].object),delete G[W];delete R[O]}}delete n[U.id]}function L(U){for(let I in n){let N=n[I];for(let R in N){let O=N[R];if(O[U.id]===void 0)continue;let G=O[U.id];for(let W in G)h(G[W].object),delete G[W];delete O[U.id]}}}function _(U){for(let I in n){let N=n[I],R=U.isInstancedMesh===!0?U.id:0,O=N[R];if(O!==void 0){for(let G in O){let W=O[G];for(let q in W)h(W[q].object),delete W[q];delete O[G]}delete N[R],Object.keys(N).length===0&&delete n[I]}}}function w(){C(),o=!0,r!==s&&(r=s,l(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:w,resetDefaultState:C,dispose:M,releaseStatesOfGeometry:b,releaseStatesOfObject:_,releaseStatesOfProgram:L,initAttributes:x,enableAttribute:g,disableUnusedAttributes:T}}function s_(i,t,e){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function o(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),e.update(l,n,h))}function a(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let u=0;for(let f=0;f<h;f++)u+=l[f];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function r_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let L=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(L){return!(L!==fn&&n.convert(L)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(L){let _=L===En&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(L!==dn&&L!==Xn&&!_&&n.convert(L)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(L){if(L==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(Wt("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let d=e.logarithmicDepthBuffer===!0,u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control");e.reversedDepthBuffer===!0&&u===!1&&Wt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),T=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),M=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:T,maxVaryings:A,maxFragmentUniforms:v,maxSamples:M,samples:b}}function o_(i){let t=this,e=null,n=0,s=!1,r=!1,o=new je,a=new Kt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let m=d.clippingPlanes,x=d.clipIntersection,g=d.clipShadows,p=i.get(d);if(!s||m===null||m.length===0||r&&!g)r?h(null):l();else{let T=r?0:n,A=T*4,v=p.clippingState||null;c.value=v,v=h(m,u,A,f);for(let M=0;M!==A;++M)v[M]=e[M];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=T}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,m){let x=d!==null?d.length:0,g=null;if(x!==0){if(g=c.value,m!==!0||g===null){let p=f+x*4,T=u.matrixWorldInverse;a.getNormalMatrix(T),(g===null||g.length<p)&&(g=new Float32Array(p));for(let A=0,v=f;A!==x;++A,v+=4)o.copy(d[A]).applyMatrix4(T,a),o.normal.toArray(g,v),g[v+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}var cr=4,a_=6,l_=20,c_=256,uo=new er,Ad=new Qt,hh=null,uh=0,dh=0,fh=!1,h_=new D,ys=new D,wl=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=h_}=r;hh=this._renderer.getRenderTarget(),uh=this._renderer.getActiveCubeFace(),dh=this._renderer.getActiveMipmapLevel(),fh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Pd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Rd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(hh,uh,dh),this._renderer.xr.enabled=fh,t.scissorTest=!1,lr(t,0,0,t.width,t.height)}_fromTexture(t,e){t['mapping']===ki||t['mapping']===ps?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),hh=this._renderer.getRenderTarget(),uh=this._renderer.getActiveCubeFace(),dh=this._renderer.getActiveMipmapLevel(),fh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Le,minFilter:Le,generateMipmaps:!1,type:En,format:fn,colorSpace:rs,depthBuffer:!1},s=Cd(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Cd(t,e,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=u_(r)),this._blurMaterial=f_(r,t,e),this._ggxMaterial=d_(r,t,e)}return s}_compileMaterial(t){let e=new ye(new se,t);this._renderer.compile(e,uo)}_sceneToCubeUV(t,e,n,s,r){let c=new Qe(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,f=d.toneMapping;d.getClearColor(Ad),d.toneMapping=Hn,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new ye(new ke,new In({name:"PMREM.Background",side:rn,depthWrite:!1,depthTest:!1})));let x=this._backgroundBox,g=x.material,p=!1,T=t.background;T?T.isColor&&(g.color.copy(T),t.background=null,p=!0):(g.color.copy(Ad),p=!0);for(let A=0;A<6;A++){let v=A%3;v===0?(c.up.set(0,l[A],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[A],r.y,r.z)):v===1?(c.up.set(0,0,l[A]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[A],r.z)):(c.up.set(0,l[A],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[A]));let M=this._cubeSize;lr(s,v*M,A>2?M:0,M,M),d.setRenderTarget(s),p&&d.render(x,c),d.render(t,c)}d.toneMapping=f,d.autoClear=u,t.background=T}_textureToCubeUV(t,e){let n=this._renderer,s=t['mapping']===ki||t['mapping']===ps;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Pd()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Rd());let r=s?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=r;let a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;lr(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,uo)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(t,r-1,r);e.autoClear=n}_applyGGXFilter(t,e,n){let s=this._renderer,r=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[n];a.material=o;let c=o.uniforms,l=n/(this._lodMeshes.length-1),h=e/(this._lodMeshes.length-1),d=Math.sqrt(l*l-h*h),u=l*1.25,f=d*u,{_lodMax:m}=this,x=this._sizeLods[n],g=3*x*(n>m-cr?n-m+cr:0),p=4*(this._cubeSize-x);c.envMap.value=t.texture,c.roughness.value=f,c.mipInt.value=m-e,lr(r,g,p,3*x,2*x),s.setRenderTarget(r),s.render(a,uo),c.envMap.value=r.texture,c.roughness.value=0,c.mipInt.value=m-n,lr(t,g,p,3*x,2*x),s.setRenderTarget(t),s.render(a,uo)}_blur(t,e,n,s){let r=this._pingPongRenderTarget,o=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(t,r,e,n,o),this._blurPass(r,t,n,n,o)}_blurPass(t,e,n,s,r){let o=this._renderer,a=this._blurMaterial,c=this._lodMeshes[s];c.material=a;let l=a.uniforms;l.envMap.value=t.texture,l.sigma.value=r,l.mipInt.value=this._lodMax-n;let h=this._sizeLods[s],d=3*h*(s>this._lodMax-cr?s-this._lodMax+cr:0),u=4*(this._cubeSize-h);lr(e,d,u,3*h,2*h),o.setRenderTarget(e),o.render(c,uo)}};function u_(i){let t=[],e=[],n=i,s=i-cr+1+a_;for(let r=0;r<s;r++){let o=Math.pow(2,n);t.push(o);let a=1/(o-2),c=-a,l=1+a,h=[c,c,l,c,l,l,c,c,l,l,c,l],d=6,u=6,f=3,m=new Float32Array(f*u*d),x=new Float32Array(f*u*d);for(let p=0;p<d;p++){let T=p%3*2/3-1,A=p>2?0:-1,v=[T,A,0,T+2/3,A,0,T+2/3,A+1,0,T,A,0,T+2/3,A+1,0,T,A+1,0];m.set(v,f*u*p);for(let M=0;M<u;M++){let b=h[M*2]*2-1,L=h[M*2+1]*2-1;p===0?ys.set(1,L,b):p===1?ys.set(-b,1,-L):p===2?ys.set(-b,L,1):p===3?ys.set(-1,L,-b):p===4?ys.set(-b,-1,L):ys.set(b,L,-1),ys.toArray(x,(p*u+M)*f)}}let g=new se;g.setAttribute("position",new ln(m,f)),g.setAttribute("outputDirection",new ln(x,f)),e.push(new ye(g,null)),n>cr&&n--}return{lodMeshes:e,sizeLods:t}}function Cd(i,t,e){let n=new cn(i,t,e);return n.texture['mapping']=ms,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function lr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function d_(i,t,e){return new Tn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:c_,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Cl(),fragmentShader:`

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
			// https://jcgt.org/published/0007/04/01/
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
		`,blending:Qn,depthTest:!1,depthWrite:!1})}function f_(i,t,e){return new Tn({name:"SphericalGaussianBlur",defines:{SAMPLES:l_,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:Cl(),fragmentShader:`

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
		`,blending:Qn,depthTest:!1,depthWrite:!1})}function Rd(){return new Tn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Cl(),fragmentShader:`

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
		`,blending:Qn,depthTest:!1,depthWrite:!1})}function Pd(){return new Tn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Cl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Qn,depthTest:!1,depthWrite:!1})}function Cl(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var El=class extends cn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ur(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ke(5,5,5),r=new Tn({name:"CubemapFromEquirect",uniforms:xs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:rn,blending:Qn});r.uniforms.tEquirect.value=e;let o=new ye(s,r),a=e.minFilter;return e.minFilter===Vi&&(e.minFilter=Le),new Da(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}};function p_(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?o(u):r(u)}function r(u){if(u&&u.isTexture){let f=u['mapping'];if(f===Ua||f===Fa)if(t.has(u)){let m=t.get(u).texture;return a(m,u['mapping'])}else{let m=u.image;if(m&&m.height>0){let x=new El(m.height);return x.fromEquirectangularTexture(i,u),t.set(u,x),u.addEventListener("dispose",l),a(x.texture,u['mapping'])}else return null}}return u}function o(u){if(u&&u.isTexture){let f=u['mapping'],m=f===Ua||f===Fa,x=f===ki||f===ps;if(m||x){let g=e.get(u),p=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return n===null&&(n=new wl(i)),g=m?n.fromEquirectangular(u,g):n.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),g.texture;if(g!==void 0)return g.texture;{let T=u.image;return m&&T&&T.height>0||x&&T&&c(T)?(n===null&&(n=new wl(i)),g=m?n.fromEquirectangular(u):n.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function a(u,f){return f===Ua?u['mapping']=ki:f===Fa&&(u['mapping']=ps),u}function c(u){let f=0,m=6;for(let x=0;x<m;x++)u[x]!==void 0&&f++;return f===m}function l(u){let f=u.target;f.removeEventListener("dispose",l);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function m_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ss("WebGLRenderer: "+n+" extension not supported."),s}}}function g_(i,t,e,n){let s={},r=new WeakMap;function o(d){let u=d.target;u.index!==null&&t.remove(u.index);for(let m in u.attributes)t.remove(u.attributes[m]);u.removeEventListener("dispose",o),delete s[u.id];let f=r.get(u);f&&(t.remove(f),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(d,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function c(d){let u=d.attributes;for(let f in u)t.update(u[f],i.ARRAY_BUFFER)}function l(d){let u=[],f=d.index,m=d.attributes.position,x=0;if(m===void 0)return;if(f!==null){let T=f.array;x=f.version;for(let A=0,v=T.length;A<v;A+=3){let M=T[A+0],b=T[A+1],L=T[A+2];u.push(M,b,b,L,L,M)}}else{let T=m.array;x=m.version;for(let A=0,v=T.length/3-1;A<v;A+=3){let M=A+0,b=A+1,L=A+2;u.push(M,b,b,L,L,M)}}let g=new(m.count>=65535?Dr:Lr)(u,1);g.version=x;let p=r.get(d);p&&t.remove(p),r.set(d,g)}function h(d){let u=r.get(d);if(u){let f=d.index;f!==null&&u.version<f.version&&l(d)}else l(d);return r.get(d)}return{get:a,update:c,getWireframeAttribute:h}}function __(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,u){i.drawElements(n,u,r,d*o),e.update(u,n,1)}function l(d,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,d*o,f),e.update(u,n,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let x=0;for(let g=0;g<f;g++)x+=u[g];e.update(x,n,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function x_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:Zt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function y_(i,t,e){let n=new WeakMap,s=new be;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==d){let w=function(){L.dispose(),n.delete(a),a.removeEventListener("dispose",w)};u!==void 0&&u.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],T=a.morphAttributes.color||[],A=0;f===!0&&(A=1),m===!0&&(A=2),x===!0&&(A=3);let v=a.attributes.position.count*A,M=1;v>t.maxTextureSize&&(M=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let b=new Float32Array(v*M*4*d),L=new Pr(b,v,M,d);L.type=Xn,L.needsUpdate=!0;let _=A*4;for(let C=0;C<d;C++){let U=g[C],I=p[C],N=T[C],R=v*M*4*C;for(let O=0;O<U.count;O++){let G=O*_;f===!0&&(s.fromBufferAttribute(U,O),b[R+G+0]=s.x,b[R+G+1]=s.y,b[R+G+2]=s.z,b[R+G+3]=0),m===!0&&(s.fromBufferAttribute(I,O),b[R+G+4]=s.x,b[R+G+5]=s.y,b[R+G+6]=s.z,b[R+G+7]=0),x===!0&&(s.fromBufferAttribute(N,O),b[R+G+8]=s.x,b[R+G+9]=s.y,b[R+G+10]=s.z,b[R+G+11]=N.itemSize===4?s.w:1)}}u={count:d,texture:L,size:new dt(v,M)},n.set(a,u),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let x=0;x<l.length;x++)f+=l[x];let m=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function v_(i,t,e,n,s){let r=new WeakMap;function o(l){let h=s.render.frame,d=l.geometry,u=t.get(l,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function a(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var M_={[Gc]:"LINEAR_TONE_MAPPING",[Hc]:"REINHARD_TONE_MAPPING",[Wc]:"CINEON_TONE_MAPPING",[Xc]:"ACES_FILMIC_TONE_MAPPING",[Yc]:"AGX_TONE_MAPPING",[io]:"NEUTRAL_TONE_MAPPING",[qc]:"CUSTOM_TONE_MAPPING"};function S_(i,t,e,n,s,r){let o=new cn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=new se;l.setAttribute("position",new kt([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute("uv",new kt([0,2,0,0,2,0],2));let h=new ya({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new ye(l,h),u=new er(-1,1,1,-1,0,1),f=null,m=null,x=!1,g,p=null,T=[],A=!1;this.setSize=function(v,M){o.setSize(v,M),a!==null&&a.setSize(v,M),c!==null&&c.setSize(v,M);for(let b=0;b<T.length;b++){let L=T[b];L.setSize&&L.setSize(v,M)}},this.setEffects=function(v){T=v,A=T.length>0&&T[0].isRenderPass===!0;let M=o.width,b=o.height;T.length>0&&a===null&&(a=new cn(M,b,{type:En,depthBuffer:!1,stencilBuffer:!1}),c=new cn(M,b,{type:En,depthBuffer:!1,stencilBuffer:!1}));for(let L=0;L<T.length;L++){let _=T[L];_.setSize&&_.setSize(M,b)}},this.begin=function(v,M){if(x||v.toneMapping===Hn&&T.length===0)return!1;if(p=M,M!==null){let b=M.width,L=M.height;(o.width!==b||o.height!==L)&&this.setSize(b,L)}return A===!1&&v.setRenderTarget(o),g=v.toneMapping,v.toneMapping=Hn,!0},this.hasRenderPass=function(){return A},this.end=function(v,M){v.toneMapping=g,x=!0;let b=o,L=a;for(let _=0;_<T.length;_++){let w=T[_];w.enabled!==!1&&(w.render(v,L,b,M),w.needsSwap!==!1&&(b=L,L=L===a?c:a))}if(f!==v.outputColorSpace||m!==v.toneMapping){f=v.outputColorSpace,m=v.toneMapping,h.defines={},ie.getTransfer(f)===he&&(h.defines.SRGB_TRANSFER="");let _=M_[m];_&&(h.defines[_]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=b.texture,v.setRenderTarget(p),v.render(d,u),p=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),l.dispose(),h.dispose()}}var Kd=new nn,gh=new Li(1,1),jd=new Pr,Qd=new ha,$d=new Ur,Id=[],Ld=[],Dd=new Float32Array(16),Nd=new Float32Array(9),Ud=new Float32Array(4);function ur(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Id[s];if(r===void 0&&(r=new Float32Array(s),Id[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function De(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ne(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Rl(i,t){let e=Ld[t];e===void 0&&(e=new Int32Array(t),Ld[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function b_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function T_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;i.uniform2fv(this.addr,t),Ne(e,t)}}function w_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(De(e,t))return;i.uniform3fv(this.addr,t),Ne(e,t)}}function E_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;i.uniform4fv(this.addr,t),Ne(e,t)}}function A_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ne(e,t)}else{if(De(e,n))return;Ud.set(n),i.uniformMatrix2fv(this.addr,!1,Ud),Ne(e,n)}}function C_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ne(e,t)}else{if(De(e,n))return;Nd.set(n),i.uniformMatrix3fv(this.addr,!1,Nd),Ne(e,n)}}function R_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ne(e,t)}else{if(De(e,n))return;Dd.set(n),i.uniformMatrix4fv(this.addr,!1,Dd),Ne(e,n)}}function P_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function I_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;i.uniform2iv(this.addr,t),Ne(e,t)}}function L_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;i.uniform3iv(this.addr,t),Ne(e,t)}}function D_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;i.uniform4iv(this.addr,t),Ne(e,t)}}function N_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function U_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;i.uniform2uiv(this.addr,t),Ne(e,t)}}function F_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;i.uniform3uiv(this.addr,t),Ne(e,t)}}function O_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;i.uniform4uiv(this.addr,t),Ne(e,t)}}function B_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(gh.compareFunction=e.isReversedDepthBuffer()?Sl:Ml,r=gh):r=Kd,e.setTexture2D(t||r,s)}function z_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Qd,s)}function k_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||$d,s)}function V_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||jd,s)}function G_(i){switch(i){case 5126:return b_;case 35664:return T_;case 35665:return w_;case 35666:return E_;case 35674:return A_;case 35675:return C_;case 35676:return R_;case 5124:case 35670:return P_;case 35667:case 35671:return I_;case 35668:case 35672:return L_;case 35669:case 35673:return D_;case 5125:return N_;case 36294:return U_;case 36295:return F_;case 36296:return O_;case 35678:case 36198:case 36298:case 36306:case 35682:return B_;case 35679:case 36299:case 36307:return z_;case 35680:case 36300:case 36308:case 36293:return k_;case 36289:case 36303:case 36311:case 36292:return V_}}function H_(i,t){i.uniform1fv(this.addr,t)}function W_(i,t){let e=ur(t,this.size,2);i.uniform2fv(this.addr,e)}function X_(i,t){let e=ur(t,this.size,3);i.uniform3fv(this.addr,e)}function q_(i,t){let e=ur(t,this.size,4);i.uniform4fv(this.addr,e)}function Y_(i,t){let e=ur(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Z_(i,t){let e=ur(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function J_(i,t){let e=ur(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function K_(i,t){i.uniform1iv(this.addr,t)}function j_(i,t){i.uniform2iv(this.addr,t)}function Q_(i,t){i.uniform3iv(this.addr,t)}function $_(i,t){i.uniform4iv(this.addr,t)}function tx(i,t){i.uniform1uiv(this.addr,t)}function ex(i,t){i.uniform2uiv(this.addr,t)}function nx(i,t){i.uniform3uiv(this.addr,t)}function ix(i,t){i.uniform4uiv(this.addr,t)}function sx(i,t,e){let n=this.cache,s=t.length,r=Rl(e,s);De(n,r)||(i.uniform1iv(this.addr,r),Ne(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=gh:o=Kd;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function rx(i,t,e){let n=this.cache,s=t.length,r=Rl(e,s);De(n,r)||(i.uniform1iv(this.addr,r),Ne(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Qd,r[o])}function ox(i,t,e){let n=this.cache,s=t.length,r=Rl(e,s);De(n,r)||(i.uniform1iv(this.addr,r),Ne(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||$d,r[o])}function ax(i,t,e){let n=this.cache,s=t.length,r=Rl(e,s);De(n,r)||(i.uniform1iv(this.addr,r),Ne(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||jd,r[o])}function lx(i){switch(i){case 5126:return H_;case 35664:return W_;case 35665:return X_;case 35666:return q_;case 35674:return Y_;case 35675:return Z_;case 35676:return J_;case 5124:case 35670:return K_;case 35667:case 35671:return j_;case 35668:case 35672:return Q_;case 35669:case 35673:return $_;case 5125:return tx;case 36294:return ex;case 36295:return nx;case 36296:return ix;case 35678:case 36198:case 36298:case 36306:case 35682:return sx;case 35679:case 36299:case 36307:return rx;case 35680:case 36300:case 36308:case 36293:return ox;case 36289:case 36303:case 36311:case 36292:return ax}}var _h=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=G_(e.type)}},xh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=lx(e.type)}},yh=class{constructor(t){this.id=t,this.seq=[],this['map']={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},ph=/(\w+)(\])?(\[|\.)?/g;function Fd(i,t){i.seq.push(t),i['map'][t.id]=t}function cx(i,t,e){let n=i.name,s=n.length;for(ph.lastIndex=0;;){let r=ph.exec(n),o=ph.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Fd(e,l===void 0?new _h(a,i,t):new xh(a,i,t));break}else{let d=e['map'][a];d===void 0&&(d=new yh(a),Fd(e,d)),e=d}}}var hr=class{constructor(t,e){this.seq=[],this['map']={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),c=t.getUniformLocation(e,a.name);cx(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this['map'][e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Od(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var hx=37297,ux=0;function dx(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Bd=new Kt;function fx(i){ie._getMatrix(Bd,ie.workingColorSpace,i);let t=`mat3( ${Bd.elements['map'](e=>e.toFixed(4))} )`;switch(ie.getTransfer(i)){case Cr:return[t,"LinearTransferOETF"];case he:return[t,"sRGBTransferOETF"];default:return Wt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function zd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+dx(i.getShaderSource(t),a)}else return r}function px(i,t){let e=fx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}var mx={[Gc]:"Linear",[Hc]:"Reinhard",[Wc]:"Cineon",[Xc]:"ACESFilmic",[Yc]:"AgX",[io]:"Neutral",[qc]:"Custom"};function gx(i,t){let e=mx[t];return e===void 0?(Wt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Tl=new D;function _x(){ie.getLuminanceCoefficients(Tl);let i=Tl.x.toFixed(4),t=Tl.y.toFixed(4),e=Tl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function xx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(po).join(`
`)}function yx(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function vx(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function po(i){return i!==""}function kd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Vd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Mx=/^[ \t]*#include +<([\w\d./]+)>/gm;function vh(i){return i.replace(Mx,bx)}var Sx=new Map;function bx(i,t){let e=te[t];if(e===void 0){let n=Sx.get(t);if(n!==void 0)e=te[n],Wt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">")}return vh(e)}var Tx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gd(i){return i.replace(Tx,wx)}function wx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Hd(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Ex={[ds]:"SHADOWMAP_TYPE_PCF",[sr]:"SHADOWMAP_TYPE_VSM"};function Ax(i){return Ex[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Cx={[ki]:"ENVMAP_TYPE_CUBE",[ps]:"ENVMAP_TYPE_CUBE",[ms]:"ENVMAP_TYPE_CUBE_UV"};function Rx(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":Cx[i.envMapMode]||"ENVMAP_TYPE_CUBE"}var Px={[ps]:"ENVMAP_MODE_REFRACTION"};function Ix(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Px[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Lx={[Vc]:"ENVMAP_BLENDING_MULTIPLY",[nd]:"ENVMAP_BLENDING_MIX",[id]:"ENVMAP_BLENDING_ADD"};function Dx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Lx[i.combine]||"ENVMAP_BLENDING_NONE"}function Nx(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Ux(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=Ax(e),l=Rx(e),h=Ix(e),d=Dx(e),u=Nx(e),f=xx(e),m=yx(r),x=s.createProgram(),g,p,T=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(po).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(po).join(`
`),p.length>0&&(p+=`
`)):(g=[Hd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e['map']?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e['mapUv']?"#define MAP_UV "+e['mapUv']:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(po).join(`
`),p=[Hd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e['map']?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Hn?"#define TONE_MAPPING":"",e.toneMapping!==Hn?te.tonemapping_pars_fragment:"",e.toneMapping!==Hn?gx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",te.colorspace_pars_fragment,px("linearToOutputTexel",e.outputColorSpace),_x(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(po).join(`
`)),o=vh(o),o=kd(o,e),o=Vd(o,e),a=vh(a),a=kd(a,e),a=Vd(a,e),o=Gd(o),a=Gd(a),e.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===nh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===nh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let A=T+g+o,v=T+p+a,M=Od(s,s.VERTEX_SHADER,A),b=Od(s,s.FRAGMENT_SHADER,v);s.attachShader(x,M),s.attachShader(x,b),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function L(U){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(x)||"",N=s.getShaderInfoLog(M)||"",R=s.getShaderInfoLog(b)||"",O=I.trim(),G=N.trim(),W=R.trim(),q=!0,X=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,M,b);else{let Z=zd(s,M,"vertex"),J=zd(s,b,"fragment");Zt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+O+`
`+Z+`
`+J)}else O!==""?Wt("WebGLProgram: Program Info Log:",O):(G===""||W==="")&&(X=!1);X&&(U.diagnostics={runnable:q,programLog:O,vertexShader:{log:G,prefix:g},fragmentShader:{log:W,prefix:p}})}s.deleteShader(M),s.deleteShader(b),_=new hr(s,x),w=vx(s,x)}let _;this.getUniforms=function(){return _===void 0&&L(this),_};let w;this.getAttributes=function(){return w===void 0&&L(this),w};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(x,hx)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ux++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=M,this.fragmentShader=b,this}var Fx=0,Mh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Sh(t),e.set(t,n)),n}},Sh=class{constructor(t){this.id=Fx++,this.code=t,this.usedTimes=0}};function Ox(i){return i===Hi||i===co||i===ho}function Bx(i,t,e,n,s,r){let o=new Zs,a=new Mh,c=new Set,l=[],h=new Map,d=n.logarithmicDepthBuffer,u=n.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(_){return c.add(_),_===0?"uv":`uv${_}`}function x(_,w,C,U,I,N){let R=U.fog,O=I.geometry,G=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?U.environment:null,W=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,q=t.get(_.envMap||G,W),X=q&&q['mapping']===ms?q.image.height:null,Z=f[_.type];_.precision!==null&&(u=n.getMaxPrecision(_.precision),u!==_.precision&&Wt("WebGLProgram.getParameters:",_.precision,"not supported, using",u,"instead."));let J=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,Mt=J!==void 0?J.length:0,yt=0;O.morphAttributes.position!==void 0&&(yt=1),O.morphAttributes.normal!==void 0&&(yt=2),O.morphAttributes.color!==void 0&&(yt=3);let It,Rt,Xt,tt;if(Z){let _e=ti[Z];It=_e.vertexShader,Rt=_e.fragmentShader}else{It=_.vertexShader,Rt=_.fragmentShader;let _e=a.getVertexShaderStage(_),le=a.getFragmentShaderStage(_);a.update(_,_e,le),Xt=_e.id,tt=le.id}let ot=i.getRenderTarget(),gt=i.state.buffers.depth.getReversed(),bt=I.isInstancedMesh===!0,vt=I.isBatchedMesh===!0,Lt=!!_['map'],Gt=!!_.matcap,at=!!q,ct=!!_.aoMap,ut=!!_.lightMap,pt=!!_.bumpMap&&_.wireframe===!1,_t=!!_.normalMap,zt=!!_.displacementMap,Ot=!!_.emissiveMap,Ht=!!_.metalnessMap,Jt=!!_.roughnessMap,z=_.anisotropy>0,ae=_.clearcoat>0,ee=_.dispersion>0,P=_.retroreflectivity>0,y=_.iridescence>0,E=_.sheen>0,F=_.transmission>0,k=z&&!!_.anisotropyMap,j=ae&&!!_.clearcoatMap,et=ae&&!!_.clearcoatNormalMap,Y=ae&&!!_.clearcoatRoughnessMap,K=y&&!!_.iridescenceMap,lt=y&&!!_.iridescenceThicknessMap,ft=E&&!!_.sheenColorMap,it=E&&!!_.sheenRoughnessMap,st=!!_.specularMap,mt=!!_.specularColorMap,Tt=!!_.specularIntensityMap,Yt=F&&!!_.transmissionMap,V=F&&!!_.thicknessMap,xt=!!_.gradientMap,rt=!!_.alphaMap,St=_.alphaTest>0,Ct=!!_.alphaHash,ht=!!_.extensions,Vt=Hn;_.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(Vt=i.toneMapping);let Ft={shaderID:Z,shaderType:_.type,shaderName:_.name,vertexShader:It,fragmentShader:Rt,defines:_.defines,customVertexShaderID:Xt,customFragmentShaderID:tt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:u,batching:vt,batchingColor:vt&&I._colorsTexture!==null,instancing:bt,instancingColor:bt&&I.instanceColor!==null,instancingMorph:bt&&I.morphTexture!==null,outputColorSpace:ot===null?i.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:ie.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Lt,matcap:Gt,envMap:at,envMapMode:at&&q['mapping'],envMapCubeUVHeight:X,aoMap:ct,lightMap:ut,bumpMap:pt,normalMap:_t,displacementMap:zt,emissiveMap:Ot,normalMapObjectSpace:_t&&_.normalMapType===od,normalMapTangentSpace:_t&&_.normalMapType===vl,packedNormalMap:_t&&_.normalMapType===vl&&Ox(_.normalMap.format),metalnessMap:Ht,roughnessMap:Jt,anisotropy:z,anisotropyMap:k,clearcoat:ae,clearcoatMap:j,clearcoatNormalMap:et,clearcoatRoughnessMap:Y,dispersion:ee,retroreflection:P,iridescence:y,iridescenceMap:K,iridescenceThicknessMap:lt,sheen:E,sheenColorMap:ft,sheenRoughnessMap:it,specularMap:st,specularColorMap:mt,specularIntensityMap:Tt,transmission:F,transmissionMap:Yt,thicknessMap:V,gradientMap:xt,opaque:_.transparent===!1&&_.blending===rr&&_.alphaToCoverage===!1,alphaMap:rt,alphaTest:St,alphaHash:Ct,combine:_.combine,mapUv:Lt&&m(_['map'].channel),aoMapUv:ct&&m(_.aoMap.channel),lightMapUv:ut&&m(_.lightMap.channel),bumpMapUv:pt&&m(_.bumpMap.channel),normalMapUv:_t&&m(_.normalMap.channel),displacementMapUv:zt&&m(_.displacementMap.channel),emissiveMapUv:Ot&&m(_.emissiveMap.channel),metalnessMapUv:Ht&&m(_.metalnessMap.channel),roughnessMapUv:Jt&&m(_.roughnessMap.channel),anisotropyMapUv:k&&m(_.anisotropyMap.channel),clearcoatMapUv:j&&m(_.clearcoatMap.channel),clearcoatNormalMapUv:et&&m(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&m(_.clearcoatRoughnessMap.channel),iridescenceMapUv:K&&m(_.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&m(_.iridescenceThicknessMap.channel),sheenColorMapUv:ft&&m(_.sheenColorMap.channel),sheenRoughnessMapUv:it&&m(_.sheenRoughnessMap.channel),specularMapUv:st&&m(_.specularMap.channel),specularColorMapUv:mt&&m(_.specularColorMap.channel),specularIntensityMapUv:Tt&&m(_.specularIntensityMap.channel),transmissionMapUv:Yt&&m(_.transmissionMap.channel),thicknessMapUv:V&&m(_.thicknessMap.channel),alphaMapUv:rt&&m(_.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(_t||z),vertexNormals:!!O.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!O.attributes.uv&&(Lt||rt),fog:!!R,useFog:_.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||O.attributes.normal===void 0&&_t===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:gt,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:Mt,morphTextureStride:yt,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:N.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:Vt,decodeVideoTexture:Lt&&_['map'].isVideoTexture===!0&&ie.getTransfer(_['map'].colorSpace)===he,decodeVideoTextureEmissive:Ot&&_.emissiveMap.isVideoTexture===!0&&ie.getTransfer(_.emissiveMap.colorSpace)===he,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===un,flipSided:_.side===rn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:ht&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ht&&_.extensions.multiDraw===!0||vt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Ft.vertexUv1s=c.has(1),Ft.vertexUv2s=c.has(2),Ft.vertexUv3s=c.has(3),c.clear(),Ft}function g(_){let w=[];if(_.shaderID?w.push(_.shaderID):(w.push(_.customVertexShaderID),w.push(_.customFragmentShaderID)),_.defines!==void 0)for(let C in _.defines)w.push(C),w.push(_.defines[C]);return _.isRawShaderMaterial===!1&&(p(w,_),T(w,_),w.push(i.outputColorSpace)),w.push(_.customProgramCacheKey),w.join()}function p(_,w){_.push(w.precision),_.push(w.outputColorSpace),_.push(w.envMapMode),_.push(w.envMapCubeUVHeight),_.push(w['mapUv']),_.push(w.alphaMapUv),_.push(w.lightMapUv),_.push(w.aoMapUv),_.push(w.bumpMapUv),_.push(w.normalMapUv),_.push(w.displacementMapUv),_.push(w.emissiveMapUv),_.push(w.metalnessMapUv),_.push(w.roughnessMapUv),_.push(w.anisotropyMapUv),_.push(w.clearcoatMapUv),_.push(w.clearcoatNormalMapUv),_.push(w.clearcoatRoughnessMapUv),_.push(w.iridescenceMapUv),_.push(w.iridescenceThicknessMapUv),_.push(w.sheenColorMapUv),_.push(w.sheenRoughnessMapUv),_.push(w.specularMapUv),_.push(w.specularColorMapUv),_.push(w.specularIntensityMapUv),_.push(w.transmissionMapUv),_.push(w.thicknessMapUv),_.push(w.combine),_.push(w.fogExp2),_.push(w.sizeAttenuation),_.push(w.morphTargetsCount),_.push(w.morphAttributeCount),_.push(w.numSunLights),_.push(w.numDirLights),_.push(w.numPointLights),_.push(w.numSpotLights),_.push(w.numSpotLightMaps),_.push(w.numHemiLights),_.push(w.numRectAreaLights),_.push(w.numSunLightShadows),_.push(w.numDirLightShadows),_.push(w.numPointLightShadows),_.push(w.numSpotLightShadows),_.push(w.numSpotLightShadowsWithMaps),_.push(w.numLightProbes),_.push(w.shadowMapType),_.push(w.toneMapping),_.push(w.numClippingPlanes),_.push(w.numClipIntersection),_.push(w.depthPacking)}function T(_,w){o.disableAll(),w.instancing&&o.enable(0),w.instancingColor&&o.enable(1),w.instancingMorph&&o.enable(2),w.matcap&&o.enable(3),w.envMap&&o.enable(4),w.normalMapObjectSpace&&o.enable(5),w.normalMapTangentSpace&&o.enable(6),w.clearcoat&&o.enable(7),w.iridescence&&o.enable(8),w.alphaTest&&o.enable(9),w.vertexColors&&o.enable(10),w.vertexAlphas&&o.enable(11),w.vertexUv1s&&o.enable(12),w.vertexUv2s&&o.enable(13),w.vertexUv3s&&o.enable(14),w.vertexTangents&&o.enable(15),w.anisotropy&&o.enable(16),w.alphaHash&&o.enable(17),w.batching&&o.enable(18),w.dispersion&&o.enable(19),w.retroreflection&&o.enable(24),w.batchingColor&&o.enable(20),w.gradientMap&&o.enable(21),w.packedNormalMap&&o.enable(22),w.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),w.numLightProbeGrids>0&&o.enable(22),w.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function A(_){let w=f[_.type],C;if(w){let U=ti[w];C=Td.clone(U.uniforms)}else C=_.uniforms;return C}function v(_,w){let C=h.get(w);return C!==void 0?++C.usedTimes:(C=new Ux(i,w,_,s),l.push(C),h.set(w,C)),C}function M(_){if(--_.usedTimes===0){let w=l.indexOf(_);l[w]=l[l.length-1],l.pop(),h.delete(_.cacheKey),_.destroy()}}function b(_){a.remove(_)}function L(){a.dispose()}return{getParameters:x,getProgramCacheKey:g,getUniforms:A,acquireProgram:v,releaseProgram:M,releaseShaderCache:b,programs:l,dispose:L}}function zx(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function kx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Wd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Xd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function a(u,f,m,x,g,p){let T=i[t];return T===void 0?(T={id:u.id,object:u,geometry:f,material:m,materialVariant:o(u),groupOrder:x,renderOrder:u.renderOrder,z:g,group:p},i[t]=T):(T.id=u.id,T.object=u,T.geometry=f,T.material=m,T.materialVariant=o(u),T.groupOrder=x,T.renderOrder=u.renderOrder,T.z=g,T.group=p),t++,T}function c(u,f,m,x,g,p,T){T.reversedDepth===!0&&(g=-g);let A=a(u,f,m,x,g,p);m.transmission>0?n.push(A):m.transparent===!0?s.push(A):e.push(A)}function l(u,f,m,x,g,p){let T=a(u,f,m,x,g,p);m.transmission>0?n.unshift(T):m.transparent===!0?s.unshift(T):e.unshift(T)}function h(u,f){e.length>1&&e.sort(u||kx),n.length>1&&n.sort(f||Wd),s.length>1&&s.sort(f||Wd)}function d(){for(let u=t,f=i.length;u<f;u++){let m=i[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:d,sort:h}}function Vx(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Xd,i.set(n,[o])):s>=r.length?(o=new Xd,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Gx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new D,color:new Qt};break;case"SpotLight":e={position:new D,direction:new D,color:new Qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new Qt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new Qt,groundColor:new Qt};break;case"RectAreaLight":e={color:new Qt,position:new D,halfWidth:new D,halfHeight:new D};break}return i[t.id]=e,e}}}function Hx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Wx=0;function Xx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t['map']?1:0)-(i['map']?1:0)}function qx(i){let t=new Gx,e=Hx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new D);let s=new D,r=new ue,o=new ue;function a(l){let h=0,d=0,u=0;for(let I=0;I<9;I++)n.probe[I].set(0,0,0);let f=0,m=0,x=0,g=0,p=0,T=0,A=0,v=0,M=0,b=0,L=0,_=0,w=0,C=0;l.sort(Xx);for(let I=0,N=l.length;I<N;I++){let R=l[I],O=R.color,G=R.intensity,W=R.distance,q=null;if(R.shadow&&R.shadow['map']&&(R.shadow['map'].texture.format===Hi?q=R.shadow['map'].texture:q=R.shadow['map'].depthTexture||R.shadow['map'].texture),R.isAmbientLight)h+=O.r*G,d+=O.g*G,u+=O.b*G;else if(R.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(R.sh.coefficients[X],G);C++}else if(R.isSunLight){let X=t.get(R);if(X.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let Z=R.shadow,J=e.get(R);J.shadowIntensity=Z.intensity,J.shadowBias=Z.bias,J.shadowNormalBias=Z.normalBias,J.shadowRadius=Z.radius,J.shadowMapSize.copy(Z['mapSize']).multiply(Z.getFrameExtents()),n.sunShadow[m]=J,n.sunShadowMap[m]=q;let Mt=Z.getViewportCount();for(let yt=0;yt<Mt;yt++)n.sunShadowMatrix[x+yt]=Z.getMatrix(yt),n.sunShadowCascade[x+yt]=Z._cascadeData[yt];x+=Mt,m++}n.sun[f]=X,f++}else if(R.isDirectionalLight){let X=t.get(R);if(X.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let Z=R.shadow,J=e.get(R);J.shadowIntensity=Z.intensity,J.shadowBias=Z.bias,J.shadowNormalBias=Z.normalBias,J.shadowRadius=Z.radius,J.shadowMapSize=Z['mapSize'],n.directionalShadow[g]=J,n.directionalShadowMap[g]=q,n.directionalShadowMatrix[g]=R.shadow.matrix,M++}n.directional[g]=X,g++}else if(R.isSpotLight){let X=t.get(R);X.position.setFromMatrixPosition(R.matrixWorld),X.color.copy(O).multiplyScalar(G),X.distance=W,X.coneCos=Math.cos(R.angle),X.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),X.decay=R.decay,n.spot[T]=X;let Z=R.shadow;if(R['map']&&(n.spotLightMap[_]=R['map'],_++,Z.updateMatrices(R),R.castShadow&&w++),n.spotLightMatrix[T]=Z.matrix,R.castShadow){let J=e.get(R);J.shadowIntensity=Z.intensity,J.shadowBias=Z.bias,J.shadowNormalBias=Z.normalBias,J.shadowRadius=Z.radius,J.shadowMapSize=Z['mapSize'],n.spotShadow[T]=J,n.spotShadowMap[T]=q,L++}T++}else if(R.isRectAreaLight){let X=t.get(R);X.color.copy(O).multiplyScalar(G),X.halfWidth.set(R.width*.5,0,0),X.halfHeight.set(0,R.height*.5,0),n.rectArea[A]=X,A++}else if(R.isPointLight){let X=t.get(R);if(X.color.copy(R.color).multiplyScalar(R.intensity),X.distance=R.distance,X.decay=R.decay,R.castShadow){let Z=R.shadow,J=e.get(R);J.shadowIntensity=Z.intensity,J.shadowBias=Z.bias,J.shadowNormalBias=Z.normalBias,J.shadowRadius=Z.radius,J.shadowMapSize=Z['mapSize'],J.shadowCameraNear=Z.camera.near,J.shadowCameraFar=Z.camera.far,n.pointShadow[p]=J,n.pointShadowMap[p]=q,n.pointShadowMatrix[p]=R.shadow.matrix,b++}n.point[p]=X,p++}else if(R.isHemisphereLight){let X=t.get(R);X.skyColor.copy(R.color).multiplyScalar(G),X.groundColor.copy(R.groundColor).multiplyScalar(G),n.hemi[v]=X,v++}}A>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=wt.LTC_FLOAT_1,n.rectAreaLTC2=wt.LTC_FLOAT_2):(n.rectAreaLTC1=wt.LTC_HALF_1,n.rectAreaLTC2=wt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let U=n.hash;(U.sunLength!==f||U.directionalLength!==g||U.pointLength!==p||U.spotLength!==T||U.rectAreaLength!==A||U.hemiLength!==v||U.numSunShadows!==m||U.numDirectionalShadows!==M||U.numPointShadows!==b||U.numSpotShadows!==L||U.numSpotMaps!==_||U.numLightProbes!==C)&&(n.sun.length=f,n.directional.length=g,n.spot.length=T,n.rectArea.length=A,n.point.length=p,n.hemi.length=v,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.directionalShadowMatrix.length=M,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=L,n.spotShadowMap.length=L,n.spotLightMatrix.length=L+_-w,n.spotLightMap.length=_,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=C,U.sunLength=f,U.directionalLength=g,U.pointLength=p,U.spotLength=T,U.rectAreaLength=A,U.hemiLength=v,U.numSunShadows=m,U.numDirectionalShadows=M,U.numPointShadows=b,U.numSpotShadows=L,U.numSpotMaps=_,U.numLightProbes=C,n.version=Wx++)}function c(l,h){let d=0,u=0,f=0,m=0,x=0,g=0,p=h.matrixWorldInverse;for(let T=0,A=l.length;T<A;T++){let v=l[T];if(v.isSunLight){let M=n.sun[d];M.direction.setFromMatrixPosition(v.matrixWorld),M.direction.transformDirection(p),d++}else if(v.isDirectionalLight){let M=n.directional[u];M.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(p),u++}else if(v.isSpotLight){let M=n.spot[m];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(p),M.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(p),m++}else if(v.isRectAreaLight){let M=n.rectArea[x];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(p),o.identity(),r.copy(v.matrixWorld),r.premultiply(p),o.extractRotation(r),M.halfWidth.set(v.width*.5,0,0),M.halfHeight.set(0,v.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),x++}else if(v.isPointLight){let M=n.point[f];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(p),f++}else if(v.isHemisphereLight){let M=n.hemi[g];M.direction.setFromMatrixPosition(v.matrixWorld),M.direction.transformDirection(p),g++}}}return{setup:a,setupView:c,state:n}}function qd(i){let t=new qx(i),e=[],n=[],s=[];function r(u){d.camera=u,e.length=0,n.length=0,s.length=0}function o(u){e.push(u)}function a(u){n.push(u)}function c(u){s.push(u)}function l(){t.setup(e)}function h(u){t.setupView(e,u)}let d={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:l,setupLightsView:h,pushLight:o,pushShadow:a,pushLightProbeGrid:c}}function Yx(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new qd(i),t.set(s,[a])):r>=o.length?(a=new qd(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Zx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Jx=`uniform sampler2D shadow_pass;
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
}`,Kx=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],jx=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],Yd=new ue,fo=new D,mh=new D;function Qx(i,t,e){let n=new js,s=new dt,r=new dt,o=new be,a=new va,c=new Ma,l={},h=e.maxTextureSize,d={[zi]:rn,[rn]:zi,[un]:un},u=new Tn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new dt},radius:{value:4}},vertexShader:Zx,fragmentShader:Jx}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let m=new se;m.setAttribute("position",new ln(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ye(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ds;let p=this.type;this.render=function(b,L,_){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;this.type===Ou&&(Wt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ds);let w=i.getRenderTarget(),C=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),I=i.state;I.setBlending(Qn),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let N=p!==this.type;N&&L.traverse(function(R){R.material&&(Array.isArray(R.material)?R.material.forEach(O=>O.needsUpdate=!0):R.material.needsUpdate=!0)});for(let R=0,O=b.length;R<O;R++){let G=b[R],W=G.shadow;if(W===void 0){Wt("WebGLShadowMap:",G,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W['mapSize']);let q=W.getFrameExtents();s.multiply(q),r.copy(W['mapSize']),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/q.x),s.x=r.x*q.x,W['mapSize'].x=r.x),s.y>h&&(r.y=Math.floor(h/q.y),s.y=r.y*q.y,W['mapSize'].y=r.y));let X=i.state.buffers.depth.getReversed();if(W.camera._reversedDepth=X,W['map']===null||N===!0){if(W['map']!==null&&(W['map'].depthTexture!==null&&(W['map'].depthTexture.dispose(),W['map'].depthTexture=null),W['map'].dispose()),this.type===sr){if(G.isPointLight){Wt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W['map']=new cn(s.x,s.y,{format:Hi,type:En,minFilter:Le,magFilter:Le,generateMipmaps:!1}),W['map'].texture.name=G.name+".shadowMap",W['map'].depthTexture=new Li(s.x,s.y,Xn),W['map'].depthTexture.name=G.name+".shadowMapDepth",W['map'].depthTexture.format=Kn,W['map'].depthTexture.compareFunction=null,W['map'].depthTexture.minFilter=ze,W['map'].depthTexture.magFilter=ze}else G.isPointLight?(W['map']=new El(s.x),W['map'].depthTexture=new fa(s.x,Wn)):(W['map']=new cn(s.x,s.y),W['map'].depthTexture=new Li(s.x,s.y,Wn)),W['map'].depthTexture.name=G.name+".shadowMap",W['map'].depthTexture.format=Kn,this.type===ds?(W['map'].depthTexture.compareFunction=X?Sl:Ml,W['map'].depthTexture.minFilter=Le,W['map'].depthTexture.magFilter=Le):(W['map'].depthTexture.compareFunction=null,W['map'].depthTexture.minFilter=ze,W['map'].depthTexture.magFilter=ze);W.camera.updateProjectionMatrix()}W['map'].isWebGLCubeRenderTarget!==!0&&(W['map'].width!==s.x||W['map'].height!==s.y)&&W['map'].setSize(s.x,s.y);let Z=W['map'].isWebGLCubeRenderTarget?6:W.getViewportCount();G.isPointLight!==!0&&W.updateMatrices(G,_);for(let J=0;J<Z;J++){let Mt=W.getCamera(J);if(G.isPointLight){let yt=W.camera,It=W.matrix,Rt=G.distance||yt.far;Rt!==yt.far&&(yt.far=Rt,yt.updateProjectionMatrix()),fo.setFromMatrixPosition(G.matrixWorld),yt.position.copy(fo),mh.copy(yt.position),mh.add(Kx[J]),yt.up.copy(jx[J]),yt.lookAt(mh),yt.updateMatrixWorld(),It.makeTranslation(-fo.x,-fo.y,-fo.z),Yd.multiplyMatrices(yt.projectionMatrix,yt.matrixWorldInverse),W._frustum.setFromProjectionMatrix(Yd,yt.coordinateSystem,yt.reversedDepth)}if(W['map'].isWebGLCubeRenderTarget)i.setRenderTarget(W['map'],J),i.clear();else{J===0&&(i.setRenderTarget(W['map']),i.clear());let yt=W.getViewport(J);o.set(r.x*yt.x,r.y*yt.y,r.x*yt.z,r.y*yt.w),I.viewport(o)}n=W.getFrustum(J),v(L,_,Mt,G,this.type)}W.isPointLightShadow!==!0&&this.type===sr&&T(W,_),W.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(w,C,U)};function T(b,L){let _=t.update(x);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),b['mapPass']===null?b['mapPass']=new cn(s.x,s.y,{format:Hi,type:En}):(b['mapPass'].width!==b['map'].width||b['mapPass'].height!==b['map'].height)&&b['mapPass'].setSize(b['map'].width,b['map'].height),u.uniforms.shadow_pass.value=b['map'].depthTexture,u.uniforms.resolution.value.set(b['map'].width,b['map'].height),u.uniforms.radius.value=b.radius,i.setRenderTarget(b['mapPass']),i.clear(),i.renderBufferDirect(L,null,_,u,x,null),f.uniforms.shadow_pass.value=b['mapPass'].texture,f.uniforms.resolution.value.set(b['map'].width,b['map'].height),f.uniforms.radius.value=b.radius,i.setRenderTarget(b['map']),i.clear(),i.renderBufferDirect(L,null,_,f,x,null)}function A(b,L,_,w){let C=null,U=_.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(U!==void 0)C=U;else if(C=_.isPointLight===!0?c:a,i.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L['map']&&L.alphaTest>0||L.alphaToCoverage===!0){let I=C.uuid,N=L.uuid,R=l[I];R===void 0&&(R={},l[I]=R);let O=R[N];O===void 0&&(O=C.clone(),R[N]=O,L.addEventListener("dispose",M)),C=O}if(C.visible=L.visible,C.wireframe=L.wireframe,w===sr?C.side=L.shadowSide!==null?L.shadowSide:L.side:C.side=L.shadowSide!==null?L.shadowSide:d[L.side],C.alphaMap=L.alphaMap,C.alphaTest=L.alphaToCoverage===!0?.5:L.alphaTest,C['map']=L['map'],C.clipShadows=L.clipShadows,C.clippingPlanes=L.clippingPlanes,C.clipIntersection=L.clipIntersection,C.displacementMap=L.displacementMap,C.displacementScale=L.displacementScale,C.displacementBias=L.displacementBias,C.wireframeLinewidth=L.wireframeLinewidth,C.linewidth=L.linewidth,_.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let I=i.properties.get(C);I.light=_}return C}function v(b,L,_,w,C){if(b.visible===!1)return;if(b.layers.test(L.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&C===sr)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,b.matrixWorld);let N=t.update(b),R=b.material;if(Array.isArray(R)){let O=N.groups;for(let G=0,W=O.length;G<W;G++){let q=O[G],X=R[q.materialIndex];if(X&&X.visible){let Z=A(b,X,w,C);b.onBeforeShadow(i,b,L,_,N,Z,q),i.renderBufferDirect(_,null,N,Z,b,q),b.onAfterShadow(i,b,L,_,N,Z,q)}}}else if(R.visible){let O=A(b,R,w,C);b.onBeforeShadow(i,b,L,_,N,O,null),i.renderBufferDirect(_,null,N,O,b,null),b.onAfterShadow(i,b,L,_,N,O,null)}}let I=b.children;for(let N=0,R=I.length;N<R;N++)v(I[N],L,_,w,C)}function M(b){b.target.removeEventListener("dispose",M);for(let _ in l){let w=l[_],C=b.target.uuid;C in w&&(w[C].dispose(),delete w[C])}}}function $x(i,t){function e(){let V=!1,xt=new be,rt=null,St=new be(0,0,0,0);return{setMask:function(Ct){rt!==Ct&&!V&&(i.colorMask(Ct,Ct,Ct,Ct),rt=Ct)},setLocked:function(Ct){V=Ct},setClear:function(Ct,ht,Vt,Ft,_e){_e===!0&&(Ct*=Ft,ht*=Ft,Vt*=Ft),xt.set(Ct,ht,Vt,Ft),St.equals(xt)===!1&&(i.clearColor(Ct,ht,Vt,Ft),St.copy(xt))},reset:function(){V=!1,rt=null,St.set(-1,0,0,0)}}}function n(){let V=!1,xt=!1,rt=null,St=null,Ct=null;return{setReversed:function(ht){if(xt!==ht){let Vt=t.get("EXT_clip_control");ht?Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.ZERO_TO_ONE_EXT):Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.NEGATIVE_ONE_TO_ONE_EXT),xt=ht;let Ft=Ct;Ct=null,this.setClear(Ft)}},getReversed:function(){return xt},setTest:function(ht){ht?ot(i.DEPTH_TEST):gt(i.DEPTH_TEST)},setMask:function(ht){rt!==ht&&!V&&(i.depthMask(ht),rt=ht)},setFunc:function(ht){if(xt&&(ht=xd[ht]),St!==ht){switch(ht){case Qo:i.depthFunc(i.NEVER);break;case $o:i.depthFunc(i.ALWAYS);break;case ta:i.depthFunc(i.LESS);break;case Hs:i.depthFunc(i.LEQUAL);break;case ea:i.depthFunc(i.EQUAL);break;case na:i.depthFunc(i.GEQUAL);break;case ia:i.depthFunc(i.GREATER);break;case sa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}St=ht}},setLocked:function(ht){V=ht},setClear:function(ht){Ct!==ht&&(Ct=ht,xt&&(ht=1-ht),i.clearDepth(ht))},reset:function(){V=!1,rt=null,St=null,Ct=null,xt=!1}}}function s(){let V=!1,xt=null,rt=null,St=null,Ct=null,ht=null,Vt=null,Ft=null,_e=null;return{setTest:function(le){V||(le?ot(i.STENCIL_TEST):gt(i.STENCIL_TEST))},setMask:function(le){xt!==le&&!V&&(i.stencilMask(le),xt=le)},setFunc:function(le,Fn,qn){(rt!==le||St!==Fn||Ct!==qn)&&(i.stencilFunc(le,Fn,qn),rt=le,St=Fn,Ct=qn)},setOp:function(le,Fn,qn){(ht!==le||Vt!==Fn||Ft!==qn)&&(i.stencilOp(le,Fn,qn),ht=le,Vt=Fn,Ft=qn)},setLocked:function(le){V=le},setClear:function(le){_e!==le&&(i.clearStencil(le),_e=le)},reset:function(){V=!1,xt=null,rt=null,St=null,Ct=null,ht=null,Vt=null,Ft=null,_e=null}}}let r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},d={},u={},f=new WeakMap,m=[],x=null,g=!1,p=null,T=null,A=null,v=null,M=null,b=null,L=null,_=new Qt(0,0,0),w=0,C=!1,U=null,I=null,N=null,R=null,O=null,G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,q=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(X)[1]),W=q>=1):X.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),W=q>=2);let Z=null,J={},Mt=i.getParameter(i.SCISSOR_BOX),yt=i.getParameter(i.VIEWPORT),It=new be().fromArray(Mt),Rt=new be().fromArray(yt);function Xt(V,xt,rt,St){let Ct=new Uint8Array(4),ht=i.createTexture();i.bindTexture(V,ht),i.texParameteri(V,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(V,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Vt=0;Vt<rt;Vt++)V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?i.texImage3D(xt,0,i.RGBA,1,1,St,0,i.RGBA,i.UNSIGNED_BYTE,Ct):i.texImage2D(xt+Vt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ct);return ht}let tt={};tt[i.TEXTURE_2D]=Xt(i.TEXTURE_2D,i.TEXTURE_2D,1),tt[i.TEXTURE_CUBE_MAP]=Xt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),tt[i.TEXTURE_2D_ARRAY]=Xt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),tt[i.TEXTURE_3D]=Xt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ot(i.DEPTH_TEST),o.setFunc(Hs),pt(!1),_t(Uc),ot(i.CULL_FACE),ct(Qn);function ot(V){h[V]!==!0&&(i.enable(V),h[V]=!0)}function gt(V){h[V]!==!1&&(i.disable(V),h[V]=!1)}function bt(V,xt){return u[V]!==xt?(i.bindFramebuffer(V,xt),u[V]=xt,V===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=xt),V===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=xt),!0):!1}function vt(V,xt){let rt=m,St=!1;if(V){rt=f.get(xt),rt===void 0&&(rt=[],f.set(xt,rt));let Ct=V.textures;if(rt.length!==Ct.length||rt[0]!==i.COLOR_ATTACHMENT0){for(let ht=0,Vt=Ct.length;ht<Vt;ht++)rt[ht]=i.COLOR_ATTACHMENT0+ht;rt.length=Ct.length,St=!0}}else rt[0]!==i.BACK&&(rt[0]=i.BACK,St=!0);St&&i.drawBuffers(rt)}function Lt(V){return x!==V?(i.useProgram(V),x=V,!0):!1}let Gt={[fs]:i.FUNC_ADD,[zu]:i.FUNC_SUBTRACT,[ku]:i.FUNC_REVERSE_SUBTRACT};Gt[Vu]=i.MIN,Gt[Gu]=i.MAX;let at={[Hu]:i.ZERO,[Wu]:i.ONE,[Xu]:i.SRC_COLOR,[zc]:i.SRC_ALPHA,[ju]:i.SRC_ALPHA_SATURATE,[Ju]:i.DST_COLOR,[Yu]:i.DST_ALPHA,[qu]:i.ONE_MINUS_SRC_COLOR,[kc]:i.ONE_MINUS_SRC_ALPHA,[Ku]:i.ONE_MINUS_DST_COLOR,[Zu]:i.ONE_MINUS_DST_ALPHA,[Qu]:i.CONSTANT_COLOR,[$u]:i.ONE_MINUS_CONSTANT_COLOR,[td]:i.CONSTANT_ALPHA,[ed]:i.ONE_MINUS_CONSTANT_ALPHA};function ct(V,xt,rt,St,Ct,ht,Vt,Ft,_e,le){if(V===Qn){g===!0&&(gt(i.BLEND),g=!1);return}if(g===!1&&(ot(i.BLEND),g=!0),V!==Bu){if(V!==p||le!==C){if((T!==fs||M!==fs)&&(i.blendEquation(i.FUNC_ADD),T=fs,M=fs),le)switch(V){case rr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Fc:i.blendFunc(i.ONE,i.ONE);break;case Oc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Bc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Zt("WebGLState: Invalid blending: ",V);break}else switch(V){case rr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Fc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Oc:Zt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Bc:Zt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Zt("WebGLState: Invalid blending: ",V);break}A=null,v=null,b=null,L=null,_.set(0,0,0),w=0,p=V,C=le}return}Ct=Ct||xt,ht=ht||rt,Vt=Vt||St,(xt!==T||Ct!==M)&&(i.blendEquationSeparate(Gt[xt],Gt[Ct]),T=xt,M=Ct),(rt!==A||St!==v||ht!==b||Vt!==L)&&(i.blendFuncSeparate(at[rt],at[St],at[ht],at[Vt]),A=rt,v=St,b=ht,L=Vt),(Ft.equals(_)===!1||_e!==w)&&(i.blendColor(Ft.r,Ft.g,Ft.b,_e),_.copy(Ft),w=_e),p=V,C=!1}function ut(V,xt){V.side===un?gt(i.CULL_FACE):ot(i.CULL_FACE);let rt=V.side===rn;xt&&(rt=!rt),pt(rt),V.blending===rr&&V.transparent===!1?ct(Qn):ct(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),o.setFunc(V.depthFunc),o.setTest(V.depthTest),o.setMask(V.depthWrite),r.setMask(V.colorWrite);let St=V.stencilWrite;a.setTest(St),St&&(a.setMask(V.stencilWriteMask),a.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),a.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),Ot(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?ot(i.SAMPLE_ALPHA_TO_COVERAGE):gt(i.SAMPLE_ALPHA_TO_COVERAGE)}function pt(V){U!==V&&(V?i.frontFace(i.CW):i.frontFace(i.CCW),U=V)}function _t(V){V!==Uu?(ot(i.CULL_FACE),V!==I&&(V===Uc?i.cullFace(i.BACK):V===Fu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):gt(i.CULL_FACE),I=V}function zt(V){V!==N&&(W&&i.lineWidth(V),N=V)}function Ot(V,xt,rt){V?(ot(i.POLYGON_OFFSET_FILL),(R!==xt||O!==rt)&&(R=xt,O=rt,o.getReversed()&&(xt=-xt),i.polygonOffset(xt,rt))):gt(i.POLYGON_OFFSET_FILL)}function Ht(V){V?ot(i.SCISSOR_TEST):gt(i.SCISSOR_TEST)}function Jt(V){V===void 0&&(V=i.TEXTURE0+G-1),Z!==V&&(i.activeTexture(V),Z=V)}function z(V,xt,rt){rt===void 0&&(Z===null?rt=i.TEXTURE0+G-1:rt=Z);let St=J[rt];St===void 0&&(St={type:void 0,texture:void 0},J[rt]=St),(St.type!==V||St.texture!==xt)&&(Z!==rt&&(i.activeTexture(rt),Z=rt),i.bindTexture(V,xt||tt[V]),St.type=V,St.texture=xt)}function ae(){let V=J[Z];V!==void 0&&V.type!==void 0&&(i.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function ee(){try{i.compressedTexImage2D(...arguments)}catch(V){Zt("WebGLState:",V)}}function P(){try{i.compressedTexImage3D(...arguments)}catch(V){Zt("WebGLState:",V)}}function y(){try{i.texSubImage2D(...arguments)}catch(V){Zt("WebGLState:",V)}}function E(){try{i.texSubImage3D(...arguments)}catch(V){Zt("WebGLState:",V)}}function F(){try{i.compressedTexSubImage2D(...arguments)}catch(V){Zt("WebGLState:",V)}}function k(){try{i.compressedTexSubImage3D(...arguments)}catch(V){Zt("WebGLState:",V)}}function j(){try{i.texStorage2D(...arguments)}catch(V){Zt("WebGLState:",V)}}function et(){try{i.texStorage3D(...arguments)}catch(V){Zt("WebGLState:",V)}}function Y(){try{i.texImage2D(...arguments)}catch(V){Zt("WebGLState:",V)}}function K(){try{i.texImage3D(...arguments)}catch(V){Zt("WebGLState:",V)}}function lt(V){return d[V]!==void 0?d[V]:i.getParameter(V)}function ft(V,xt){d[V]!==xt&&(i.pixelStorei(V,xt),d[V]=xt)}function it(V){It.equals(V)===!1&&(i.scissor(V.x,V.y,V.z,V.w),It.copy(V))}function st(V){Rt.equals(V)===!1&&(i.viewport(V.x,V.y,V.z,V.w),Rt.copy(V))}function mt(V,xt){let rt=l.get(xt);rt===void 0&&(rt=new WeakMap,l.set(xt,rt));let St=rt.get(V);St===void 0&&(St=i.getUniformBlockIndex(xt,V.name),rt.set(V,St))}function Tt(V,xt){let St=l.get(xt).get(V);c.get(xt)!==St&&(i.uniformBlockBinding(xt,St,V.__bindingPointIndex),c.set(xt,St))}function Yt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},Z=null,J={},u={},f=new WeakMap,m=[],x=null,g=!1,p=null,T=null,A=null,v=null,M=null,b=null,L=null,_=new Qt(0,0,0),w=0,C=!1,U=null,I=null,N=null,R=null,O=null,It.set(0,0,i.canvas.width,i.canvas.height),Rt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ot,disable:gt,bindFramebuffer:bt,drawBuffers:vt,useProgram:Lt,setBlending:ct,setMaterial:ut,setFlipSided:pt,setCullFace:_t,setLineWidth:zt,setPolygonOffset:Ot,setScissorTest:Ht,activeTexture:Jt,bindTexture:z,unbindTexture:ae,compressedTexImage2D:ee,compressedTexImage3D:P,texImage2D:Y,texImage3D:K,pixelStorei:ft,getParameter:lt,updateUBOMapping:mt,uniformBlockBinding:Tt,texStorage2D:j,texStorage3D:et,texSubImage2D:y,texSubImage3D:E,compressedTexSubImage2D:F,compressedTexSubImage3D:k,scissor:it,viewport:st,reset:Yt}}function ty(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new dt,h=new WeakMap,d=new Set,u,f=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(P,y){return m?new OffscreenCanvas(P,y):Rr("canvas")}function g(P,y,E){let F=1,k=ee(P);if((k.width>E||k.height>E)&&(F=E/Math.max(k.width,k.height)),F<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let j=Math.floor(F*k.width),et=Math.floor(F*k.height);u===void 0&&(u=x(j,et));let Y=y?x(j,et):u;return Y.width=j,Y.height=et,Y.getContext("2d").drawImage(P,0,0,j,et),Wt("WebGLRenderer: Texture has been resized from ("+k.width+"x"+k.height+") to ("+j+"x"+et+")."),Y}else return"data"in P&&Wt("WebGLRenderer: Image in DataTexture is too big ("+k.width+"x"+k.height+")."),P;return P}function p(P){return P.generateMipmaps}function T(P){i.generateMipmap(P)}function A(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(P,y,E,F,k,j=!1){if(P!==null){if(i[P]!==void 0)return i[P];Wt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let et;F&&(et=t.get("EXT_texture_norm16"),et||Wt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Y=y;if(y===i.RED&&(E===i.FLOAT&&(Y=i.R32F),E===i.HALF_FLOAT&&(Y=i.R16F),E===i.UNSIGNED_BYTE&&(Y=i.R8),E===i.UNSIGNED_SHORT&&et&&(Y=et.R16_EXT),E===i.SHORT&&et&&(Y=et.R16_SNORM_EXT)),y===i.RED_INTEGER&&(E===i.UNSIGNED_BYTE&&(Y=i.R8UI),E===i.UNSIGNED_SHORT&&(Y=i.R16UI),E===i.UNSIGNED_INT&&(Y=i.R32UI),E===i.BYTE&&(Y=i.R8I),E===i.SHORT&&(Y=i.R16I),E===i.INT&&(Y=i.R32I)),y===i.RG&&(E===i.FLOAT&&(Y=i.RG32F),E===i.HALF_FLOAT&&(Y=i.RG16F),E===i.UNSIGNED_BYTE&&(Y=i.RG8),E===i.UNSIGNED_SHORT&&et&&(Y=et.RG16_EXT),E===i.SHORT&&et&&(Y=et.RG16_SNORM_EXT)),y===i.RG_INTEGER&&(E===i.UNSIGNED_BYTE&&(Y=i.RG8UI),E===i.UNSIGNED_SHORT&&(Y=i.RG16UI),E===i.UNSIGNED_INT&&(Y=i.RG32UI),E===i.BYTE&&(Y=i.RG8I),E===i.SHORT&&(Y=i.RG16I),E===i.INT&&(Y=i.RG32I)),y===i.RGB_INTEGER&&(E===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),E===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),E===i.UNSIGNED_INT&&(Y=i.RGB32UI),E===i.BYTE&&(Y=i.RGB8I),E===i.SHORT&&(Y=i.RGB16I),E===i.INT&&(Y=i.RGB32I)),y===i.RGBA_INTEGER&&(E===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),E===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),E===i.UNSIGNED_INT&&(Y=i.RGBA32UI),E===i.BYTE&&(Y=i.RGBA8I),E===i.SHORT&&(Y=i.RGBA16I),E===i.INT&&(Y=i.RGBA32I)),y===i.RGB&&(E===i.UNSIGNED_SHORT&&et&&(Y=et.RGB16_EXT),E===i.SHORT&&et&&(Y=et.RGB16_SNORM_EXT),E===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),E===i.UNSIGNED_INT_10F_11F_11F_REV&&(Y=i.R11F_G11F_B10F)),y===i.RGBA){let K=j?Cr:ie.getTransfer(k);E===i.FLOAT&&(Y=i.RGBA32F),E===i.HALF_FLOAT&&(Y=i.RGBA16F),E===i.UNSIGNED_BYTE&&(Y=K===he?i.SRGB8_ALPHA8:i.RGBA8),E===i.UNSIGNED_SHORT&&et&&(Y=et.RGBA16_EXT),E===i.SHORT&&et&&(Y=et.RGBA16_SNORM_EXT),E===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),E===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function M(P,y){let E;return P?y===null||y===Wn||y===ar?E=i.DEPTH24_STENCIL8:y===Xn?E=i.DEPTH32F_STENCIL8:y===or&&(E=i.DEPTH24_STENCIL8,Wt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Wn||y===ar?E=i.DEPTH_COMPONENT24:y===Xn?E=i.DEPTH_COMPONENT32F:y===or&&(E=i.DEPTH_COMPONENT16),E}function b(P,y){return p(P)===!0||P.isFramebufferTexture&&P.minFilter!==ze&&P.minFilter!==Le?Math.log2(Math.max(y.width,y.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?y.mipmaps.length:1}function L(P){let y=P.target;y.removeEventListener("dispose",L),w(y),y.isVideoTexture&&h.delete(y),y.isHTMLTexture&&d.delete(y)}function _(P){let y=P.target;y.removeEventListener("dispose",_),U(y)}function w(P){let y=n.get(P);if(y.__webglInit===void 0)return;let E=P.source,F=f.get(E);if(F){let k=F[y.__cacheKey];k.usedTimes--,k.usedTimes===0&&C(P),Object.keys(F).length===0&&f.delete(E)}n.remove(P)}function C(P){let y=n.get(P);i.deleteTexture(y.__webglTexture);let E=P.source,F=f.get(E);delete F[y.__cacheKey],o.memory.textures--}function U(P){let y=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let F=0;F<6;F++){if(Array.isArray(y.__webglFramebuffer[F]))for(let k=0;k<y.__webglFramebuffer[F].length;k++)i.deleteFramebuffer(y.__webglFramebuffer[F][k]);else i.deleteFramebuffer(y.__webglFramebuffer[F]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[F])}else{if(Array.isArray(y.__webglFramebuffer))for(let F=0;F<y.__webglFramebuffer.length;F++)i.deleteFramebuffer(y.__webglFramebuffer[F]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let F=0;F<y.__webglColorRenderbuffer.length;F++)y.__webglColorRenderbuffer[F]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[F]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let E=P.textures;for(let F=0,k=E.length;F<k;F++){let j=n.get(E[F]);j.__webglTexture&&(i.deleteTexture(j.__webglTexture),o.memory.textures--),n.remove(E[F])}n.remove(P)}let I=0;function N(){I=0}function R(){return I}function O(P){I=P}function G(){let P=I;return P>=s.maxTextures&&Wt("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),I+=1,P}function W(P){let y=[];return y.push(P.wrapS),y.push(P.wrapT),y.push(P.wrapR||0),y.push(P.magFilter),y.push(P.minFilter),y.push(P.anisotropy),y.push(P.internalFormat),y.push(P.format),y.push(P.type),y.push(P.generateMipmaps),y.push(P.premultiplyAlpha),y.push(P.flipY),y.push(P.unpackAlignment),y.push(P.colorSpace),y.join()}function q(P,y){let E=n.get(P);if(P.isVideoTexture&&z(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&E.__version!==P.version){let F=P.image;if(F===null)Wt("WebGLRenderer: Texture marked for update but no image data found.");else if(F.complete===!1)Wt("WebGLRenderer: Texture marked for update but image is incomplete");else{gt(E,P,y);return}}else P.isExternalTexture&&(E.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,E.__webglTexture,i.TEXTURE0+y)}function X(P,y){let E=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&E.__version!==P.version){gt(E,P,y);return}else P.isExternalTexture&&(E.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,E.__webglTexture,i.TEXTURE0+y)}function Z(P,y){let E=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&E.__version!==P.version){gt(E,P,y);return}e.bindTexture(i.TEXTURE_3D,E.__webglTexture,i.TEXTURE0+y)}function J(P,y){let E=n.get(P);if(P.isCubeDepthTexture!==!0&&P.version>0&&E.__version!==P.version){bt(E,P,y);return}e.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+y)}let Mt={[ra]:i.REPEAT,[Jn]:i.CLAMP_TO_EDGE,[oa]:i.MIRRORED_REPEAT},yt={[ze]:i.NEAREST,[sd]:i.NEAREST_MIPMAP_NEAREST,[so]:i.NEAREST_MIPMAP_LINEAR,[Le]:i.LINEAR,[Oa]:i.LINEAR_MIPMAP_NEAREST,[Vi]:i.LINEAR_MIPMAP_LINEAR},It={[ld]:i.NEVER,[fd]:i.ALWAYS,[cd]:i.LESS,[Ml]:i.LEQUAL,[hd]:i.EQUAL,[Sl]:i.GEQUAL,[ud]:i.GREATER,[dd]:i.NOTEQUAL};function Rt(P,y){if(y.type===Xn&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===Le||y.magFilter===Oa||y.magFilter===so||y.magFilter===Vi||y.minFilter===Le||y.minFilter===Oa||y.minFilter===so||y.minFilter===Vi)&&Wt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,Mt[y.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,Mt[y.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,Mt[y.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,yt[y.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,yt[y.minFilter]),y.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,It[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===ze||y.minFilter!==so&&y.minFilter!==Vi||y.type===Xn&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let E=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,E.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function Xt(P,y){let E=!1;P.__webglInit===void 0&&(P.__webglInit=!0,y.addEventListener("dispose",L));let F=y.source,k=f.get(F);k===void 0&&(k={},f.set(F,k));let j=W(y);if(j!==P.__cacheKey){k[j]===void 0&&(k[j]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,E=!0),k[j].usedTimes++;let et=k[P.__cacheKey];et!==void 0&&(k[P.__cacheKey].usedTimes--,et.usedTimes===0&&C(y)),P.__cacheKey=j,P.__webglTexture=k[j].texture}return E}function tt(P,y,E){return Math.floor(Math.floor(P/E)/y)}function ot(P,y,E,F){let j=P.updateRanges;if(j.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,E,F,y.data);else{j.sort((ft,it)=>ft.start-it.start);let et=0;for(let ft=1;ft<j.length;ft++){let it=j[et],st=j[ft],mt=it.start+it.count,Tt=tt(st.start,y.width,4),Yt=tt(it.start,y.width,4);st.start<=mt+1&&Tt===Yt&&tt(st.start+st.count-1,y.width,4)===Tt?it.count=Math.max(it.count,st.start+st.count-it.start):(++et,j[et]=st)}j.length=et+1;let Y=e.getParameter(i.UNPACK_ROW_LENGTH),K=e.getParameter(i.UNPACK_SKIP_PIXELS),lt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let ft=0,it=j.length;ft<it;ft++){let st=j[ft],mt=Math.floor(st.start/4),Tt=Math.ceil(st.count/4),Yt=mt%y.width,V=Math.floor(mt/y.width),xt=Tt,rt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Yt),e.pixelStorei(i.UNPACK_SKIP_ROWS,V),e.texSubImage2D(i.TEXTURE_2D,0,Yt,V,xt,rt,E,F,y.data)}P.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Y),e.pixelStorei(i.UNPACK_SKIP_PIXELS,K),e.pixelStorei(i.UNPACK_SKIP_ROWS,lt)}}function gt(P,y,E){let F=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(F=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(F=i.TEXTURE_3D);let k=Xt(P,y),j=y.source;e.bindTexture(F,P.__webglTexture,i.TEXTURE0+E);let et=n.get(j);if(j.version!==et.__version||k===!0){if(e.activeTexture(i.TEXTURE0+E),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let rt=ie.getPrimaries(ie.workingColorSpace),St=y.colorSpace===pi?null:ie.getPrimaries(y.colorSpace),Ct=y.colorSpace===pi||rt===St?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct)}e.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment);let K=g(y.image,!1,s.maxTextureSize);K=ae(y,K);let lt=r.convert(y.format,y.colorSpace),ft=r.convert(y.type),it=v(y.internalFormat,lt,ft,y.normalized,y.colorSpace,y.isVideoTexture);Rt(F,y);let st,mt=y.mipmaps,Tt=y.isVideoTexture!==!0,Yt=et.__version===void 0||k===!0,V=j.dataReady,xt=b(y,K);if(y.isDepthTexture)it=M(y.format===Gi,y.type),Yt&&(Tt?e.texStorage2D(i.TEXTURE_2D,1,it,K.width,K.height):e.texImage2D(i.TEXTURE_2D,0,it,K.width,K.height,0,lt,ft,null));else if(y.isDataTexture)if(mt.length>0){Tt&&Yt&&e.texStorage2D(i.TEXTURE_2D,xt,it,mt[0].width,mt[0].height);for(let rt=0,St=mt.length;rt<St;rt++)st=mt[rt],Tt?V&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,st.width,st.height,lt,ft,st.data):e.texImage2D(i.TEXTURE_2D,rt,it,st.width,st.height,0,lt,ft,st.data);y.generateMipmaps=!1}else Tt?(Yt&&e.texStorage2D(i.TEXTURE_2D,xt,it,K.width,K.height),V&&ot(y,K,lt,ft)):e.texImage2D(i.TEXTURE_2D,0,it,K.width,K.height,0,lt,ft,K.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){Tt&&Yt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,xt,it,mt[0].width,mt[0].height,K.depth);for(let rt=0,St=mt.length;rt<St;rt++)if(st=mt[rt],y.format!==fn)if(lt!==null)if(Tt){if(V)if(y.layerUpdates.size>0){let Ct=ch(st.width,st.height,y.format,y.type);for(let ht of y.layerUpdates){let Vt=st.data.subarray(ht*Ct/st.data.BYTES_PER_ELEMENT,(ht+1)*Ct/st.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,ht,st.width,st.height,1,lt,Vt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,0,st.width,st.height,K.depth,lt,st.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,rt,it,st.width,st.height,K.depth,0,st.data,0,0);else Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Tt?V&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,0,st.width,st.height,K.depth,lt,ft,st.data):e.texImage3D(i.TEXTURE_2D_ARRAY,rt,it,st.width,st.height,K.depth,0,lt,ft,st.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{Tt&&Yt&&e.texStorage2D(i.TEXTURE_2D,xt,it,mt[0].width,mt[0].height);for(let rt=0,St=mt.length;rt<St;rt++)st=mt[rt],y.format!==fn?lt!==null?Tt?V&&e.compressedTexSubImage2D(i.TEXTURE_2D,rt,0,0,st.width,st.height,lt,st.data):e.compressedTexImage2D(i.TEXTURE_2D,rt,it,st.width,st.height,0,st.data):Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Tt?V&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,st.width,st.height,lt,ft,st.data):e.texImage2D(i.TEXTURE_2D,rt,it,st.width,st.height,0,lt,ft,st.data)}else if(y.isDataArrayTexture)if(Tt){if(Yt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,xt,it,K.width,K.height,K.depth),V)if(y.layerUpdates.size>0){let rt=ch(K.width,K.height,y.format,y.type);for(let St of y.layerUpdates){let Ct=K.data.subarray(St*rt/K.data.BYTES_PER_ELEMENT,(St+1)*rt/K.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,St,K.width,K.height,1,lt,ft,Ct)}y.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,lt,ft,K.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,it,K.width,K.height,K.depth,0,lt,ft,K.data);else if(y.isData3DTexture)Tt?(Yt&&e.texStorage3D(i.TEXTURE_3D,xt,it,K.width,K.height,K.depth),V&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,lt,ft,K.data)):e.texImage3D(i.TEXTURE_3D,0,it,K.width,K.height,K.depth,0,lt,ft,K.data);else if(y.isFramebufferTexture){if(Yt)if(Tt)e.texStorage2D(i.TEXTURE_2D,xt,it,K.width,K.height);else{let rt=K.width,St=K.height;for(let Ct=0;Ct<xt;Ct++)e.texImage2D(i.TEXTURE_2D,Ct,it,rt,St,0,lt,ft,null),rt>>=1,St>>=1}}else if(y.isHTMLTexture){if("texElementImage2D"in i){let rt=i.canvas;if(rt.hasAttribute("layoutsubtree")||rt.setAttribute("layoutsubtree","true"),K.parentNode!==rt){rt.appendChild(K),d.add(y),rt.onpaint=St=>{let Ct=St.changedElements;for(let ht of d)Ct.includes(ht.image)&&(ht.needsUpdate=!0)},rt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,K);else{let Ct=i.RGBA,ht=i.RGBA,Vt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Ct,ht,Vt,K)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(mt.length>0){if(Tt&&Yt){let rt=ee(mt[0]);e.texStorage2D(i.TEXTURE_2D,xt,it,rt.width,rt.height)}for(let rt=0,St=mt.length;rt<St;rt++)st=mt[rt],Tt?V&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,lt,ft,st):e.texImage2D(i.TEXTURE_2D,rt,it,lt,ft,st);y.generateMipmaps=!1}else if(Tt){if(Yt){let rt=ee(K);e.texStorage2D(i.TEXTURE_2D,xt,it,rt.width,rt.height)}V&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,lt,ft,K)}else e.texImage2D(i.TEXTURE_2D,0,it,lt,ft,K);p(y)&&T(F),et.__version=j.version,y.onUpdate&&y.onUpdate(y)}P.__version=y.version}function bt(P,y,E){if(y.image.length!==6)return;let F=Xt(P,y),k=y.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+E);let j=n.get(k);if(k.version!==j.__version||F===!0){e.activeTexture(i.TEXTURE0+E);let et=ie.getPrimaries(ie.workingColorSpace),Y=y.colorSpace===pi?null:ie.getPrimaries(y.colorSpace),K=y.colorSpace===pi||et===Y?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let lt=y.isCompressedTexture||y.image[0].isCompressedTexture,ft=y.image[0]&&y.image[0].isDataTexture,it=[];for(let ht=0;ht<6;ht++)!lt&&!ft?it[ht]=g(y.image[ht],!0,s.maxCubemapSize):it[ht]=ft?y.image[ht].image:y.image[ht],it[ht]=ae(y,it[ht]);let st=it[0],mt=r.convert(y.format,y.colorSpace),Tt=r.convert(y.type),Yt=v(y.internalFormat,mt,Tt,y.normalized,y.colorSpace),V=y.isVideoTexture!==!0,xt=j.__version===void 0||F===!0,rt=k.dataReady,St=b(y,st);Rt(i.TEXTURE_CUBE_MAP,y);let Ct;if(lt){V&&xt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,St,Yt,st.width,st.height);for(let ht=0;ht<6;ht++){Ct=it[ht].mipmaps;for(let Vt=0;Vt<Ct.length;Vt++){let Ft=Ct[Vt];y.format!==fn?mt!==null?V?rt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Vt,0,0,Ft.width,Ft.height,mt,Ft.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Vt,Yt,Ft.width,Ft.height,0,Ft.data):Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):V?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Vt,0,0,Ft.width,Ft.height,mt,Tt,Ft.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Vt,Yt,Ft.width,Ft.height,0,mt,Tt,Ft.data)}}}else{if(Ct=y.mipmaps,V&&xt){Ct.length>0&&St++;let ht=ee(it[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,St,Yt,ht.width,ht.height)}for(let ht=0;ht<6;ht++)if(ft){V?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,it[ht].width,it[ht].height,mt,Tt,it[ht].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,Yt,it[ht].width,it[ht].height,0,mt,Tt,it[ht].data);for(let Vt=0;Vt<Ct.length;Vt++){let _e=Ct[Vt].image[ht].image;V?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Vt+1,0,0,_e.width,_e.height,mt,Tt,_e.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Vt+1,Yt,_e.width,_e.height,0,mt,Tt,_e.data)}}else{V?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,mt,Tt,it[ht]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,Yt,mt,Tt,it[ht]);for(let Vt=0;Vt<Ct.length;Vt++){let Ft=Ct[Vt];V?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Vt+1,0,0,mt,Tt,Ft.image[ht]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Vt+1,Yt,mt,Tt,Ft.image[ht])}}}p(y)&&T(i.TEXTURE_CUBE_MAP),j.__version=k.version,y.onUpdate&&y.onUpdate(y)}P.__version=y.version}function vt(P,y,E,F,k,j){let et=r.convert(E.format,E.colorSpace),Y=r.convert(E.type),K=v(E.internalFormat,et,Y,E.normalized,E.colorSpace),lt=n.get(y),ft=n.get(E);if(ft.__renderTarget=y,!lt.__hasExternalTextures){let it=Math.max(1,y.width>>j),st=Math.max(1,y.height>>j);k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?e.texImage3D(k,j,K,it,st,y.depth,0,et,Y,null):e.texImage2D(k,j,K,it,st,0,et,Y,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),Jt(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,F,k,ft.__webglTexture,0,Ht(y)):(k===i.TEXTURE_2D||k>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&k<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,F,k,ft.__webglTexture,j),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Lt(P,y,E){if(i.bindRenderbuffer(i.RENDERBUFFER,P),y.depthBuffer){let F=y.depthTexture,k=F&&F.isDepthTexture?F.type:null,j=M(y.stencilBuffer,k),et=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Jt(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ht(y),j,y.width,y.height):E?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ht(y),j,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,j,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,P)}else{let F=y.textures;for(let k=0;k<F.length;k++){let j=F[k],et=r.convert(j.format,j.colorSpace),Y=r.convert(j.type),K=v(j.internalFormat,et,Y,j.normalized,j.colorSpace);Jt(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ht(y),K,y.width,y.height):E?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ht(y),K,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,K,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Gt(P,y,E){let F=y.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let k=n.get(y.depthTexture);if(k.__renderTarget=y,(!k.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),F){if(k.__webglInit===void 0&&(k.__webglInit=!0,y.depthTexture.addEventListener("dispose",L)),k.__webglTexture===void 0){k.__webglTexture=i.createTexture(),e.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture),Rt(i.TEXTURE_CUBE_MAP,y.depthTexture);let lt=r.convert(y.depthTexture.format),ft=r.convert(y.depthTexture.type),it;y.depthTexture.format===Kn?it=i.DEPTH_COMPONENT24:y.depthTexture.format===Gi&&(it=i.DEPTH24_STENCIL8);for(let st=0;st<6;st++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,it,y.width,y.height,0,lt,ft,null)}}else q(y.depthTexture,0);let j=k.__webglTexture,et=Ht(y),Y=F?i.TEXTURE_CUBE_MAP_POSITIVE_X+E:i.TEXTURE_2D,K=y.depthTexture.format===Gi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(y.depthTexture.format===Kn)Jt(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,Y,j,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,K,Y,j,0);else if(y.depthTexture.format===Gi)Jt(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,Y,j,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,K,Y,j,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function at(P){let y=n.get(P),E=P.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==P.depthTexture){let F=P.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),F){let k=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,F.removeEventListener("dispose",k)};F.addEventListener("dispose",k),y.__depthDisposeCallback=k}y.__boundDepthTexture=F}if(P.depthTexture&&!y.__autoAllocateDepthBuffer)if(E)for(let F=0;F<6;F++)Gt(y.__webglFramebuffer[F],P,F);else{let F=P.texture.mipmaps;F&&F.length>0?Gt(y.__webglFramebuffer[0],P,0):Gt(y.__webglFramebuffer,P,0)}else if(E){y.__webglDepthbuffer=[];for(let F=0;F<6;F++)if(e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[F]),y.__webglDepthbuffer[F]===void 0)y.__webglDepthbuffer[F]=i.createRenderbuffer(),Lt(y.__webglDepthbuffer[F],P,!1);else{let k=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=y.__webglDepthbuffer[F];i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,k,i.RENDERBUFFER,j)}}else{let F=P.texture.mipmaps;if(F&&F.length>0?e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),Lt(y.__webglDepthbuffer,P,!1);else{let k=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,k,i.RENDERBUFFER,j)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ct(P,y,E){let F=n.get(P);y!==void 0&&vt(F.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),E!==void 0&&at(P)}function ut(P){let y=P.texture,E=n.get(P),F=n.get(y);P.addEventListener("dispose",_);let k=P.textures,j=P.isWebGLCubeRenderTarget===!0,et=k.length>1;if(et||(F.__webglTexture===void 0&&(F.__webglTexture=i.createTexture()),F.__version=y.version,o.memory.textures++),j){E.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(y.mipmaps&&y.mipmaps.length>0){E.__webglFramebuffer[Y]=[];for(let K=0;K<y.mipmaps.length;K++)E.__webglFramebuffer[Y][K]=i.createFramebuffer()}else E.__webglFramebuffer[Y]=i.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){E.__webglFramebuffer=[];for(let Y=0;Y<y.mipmaps.length;Y++)E.__webglFramebuffer[Y]=i.createFramebuffer()}else E.__webglFramebuffer=i.createFramebuffer();if(et)for(let Y=0,K=k.length;Y<K;Y++){let lt=n.get(k[Y]);lt.__webglTexture===void 0&&(lt.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&Jt(P)===!1){E.__webglMultisampledFramebuffer=i.createFramebuffer(),E.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,E.__webglMultisampledFramebuffer);for(let Y=0;Y<k.length;Y++){let K=k[Y];E.__webglColorRenderbuffer[Y]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,E.__webglColorRenderbuffer[Y]);let lt=r.convert(K.format,K.colorSpace),ft=r.convert(K.type),it=v(K.internalFormat,lt,ft,K.normalized,K.colorSpace,P.isXRRenderTarget===!0),st=Ht(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,st,it,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Y,i.RENDERBUFFER,E.__webglColorRenderbuffer[Y])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(E.__webglDepthRenderbuffer=i.createRenderbuffer(),Lt(E.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(j){e.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture),Rt(i.TEXTURE_CUBE_MAP,y);for(let Y=0;Y<6;Y++)if(y.mipmaps&&y.mipmaps.length>0)for(let K=0;K<y.mipmaps.length;K++)vt(E.__webglFramebuffer[Y][K],P,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,K);else vt(E.__webglFramebuffer[Y],P,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);p(y)&&T(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(et){for(let Y=0,K=k.length;Y<K;Y++){let lt=k[Y],ft=n.get(lt),it=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(it=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(it,ft.__webglTexture),Rt(it,lt),vt(E.__webglFramebuffer,P,lt,i.COLOR_ATTACHMENT0+Y,it,0),p(lt)&&T(it)}e.unbindTexture()}else{let Y=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Y=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Y,F.__webglTexture),Rt(Y,y),y.mipmaps&&y.mipmaps.length>0)for(let K=0;K<y.mipmaps.length;K++)vt(E.__webglFramebuffer[K],P,y,i.COLOR_ATTACHMENT0,Y,K);else vt(E.__webglFramebuffer,P,y,i.COLOR_ATTACHMENT0,Y,0);p(y)&&T(Y),e.unbindTexture()}P.depthBuffer&&at(P)}function pt(P){let y=P.textures;for(let E=0,F=y.length;E<F;E++){let k=y[E];if(p(k)){let j=A(P),et=n.get(k).__webglTexture;e.bindTexture(j,et),T(j),e.unbindTexture()}}}let _t=[],zt=[];function Ot(P){if(P.samples>0){if(Jt(P)===!1){let y=P.textures,E=P.width,F=P.height,k=i.COLOR_BUFFER_BIT,j=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,et=n.get(P),Y=y.length>1;if(Y)for(let lt=0;lt<y.length;lt++)e.bindFramebuffer(i.FRAMEBUFFER,et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,et.__webglMultisampledFramebuffer);let K=P.texture.mipmaps;K&&K.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,et.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,et.__webglFramebuffer);for(let lt=0;lt<y.length;lt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(k|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(k|=i.STENCIL_BUFFER_BIT)),Y){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,et.__webglColorRenderbuffer[lt]);let ft=n.get(y[lt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ft,0)}i.blitFramebuffer(0,0,E,F,0,0,E,F,k,i.NEAREST),c===!0&&(_t.length=0,zt.length=0,_t.push(i.COLOR_ATTACHMENT0+lt),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&(_t.push(j),zt.push(j),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,zt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,_t))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Y)for(let lt=0;lt<y.length;lt++){e.bindFramebuffer(i.FRAMEBUFFER,et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,et.__webglColorRenderbuffer[lt]);let ft=n.get(y[lt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.TEXTURE_2D,ft,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,et.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&c){let y=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function Ht(P){return Math.min(s.maxSamples,P.samples)}function Jt(P){let y=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function z(P){let y=o.render.frame;h.get(P)!==y&&(h.set(P,y),P.update())}function ae(P,y){let E=P.colorSpace,F=P.format,k=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||E!==rs&&E!==pi&&(ie.getTransfer(E)===he?(F!==fn||k!==dn)&&Wt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Zt("WebGLTextures: Unsupported texture color space:",E)),y}function ee(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=G,this.resetTextureUnits=N,this.getTextureUnits=R,this.setTextureUnits=O,this.setTexture2D=q,this.setTexture2DArray=X,this.setTexture3D=Z,this.setTextureCube=J,this.rebindTextures=ct,this.setupRenderTarget=ut,this.updateRenderTargetMipmap=pt,this.updateMultisampleRenderTarget=Ot,this.setupDepthRenderbuffer=at,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=Jt,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function ey(i,t){function e(n,s=pi){let r,o=ie.getTransfer(s);if(n===dn)return i.UNSIGNED_BYTE;if(n===za)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ka)return i.UNSIGNED_SHORT_5_5_5_1;if(n===jc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Qc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Jc)return i.BYTE;if(n===Kc)return i.SHORT;if(n===or)return i.UNSIGNED_SHORT;if(n===Ba)return i.INT;if(n===Wn)return i.UNSIGNED_INT;if(n===Xn)return i.FLOAT;if(n===En)return i.HALF_FLOAT;if(n===$c)return i.ALPHA;if(n===th)return i.RGB;if(n===fn)return i.RGBA;if(n===Kn)return i.DEPTH_COMPONENT;if(n===Gi)return i.DEPTH_STENCIL;if(n===eh)return i.RED;if(n===Va)return i.RED_INTEGER;if(n===Hi)return i.RG;if(n===Ga)return i.RG_INTEGER;if(n===Ha)return i.RGBA_INTEGER;if(n===ro||n===oo||n===ao||n===lo)if(o===he)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ro)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ao)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ro)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===oo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ao)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===lo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Wa||n===Xa||n===qa||n===Ya)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Wa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Xa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===qa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ya)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Za||n===Ja||n===Ka||n===ja||n===Qa||n===co||n===$a)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Za||n===Ja)return o===he?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ka)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ja)return r.COMPRESSED_R11_EAC;if(n===Qa)return r.COMPRESSED_SIGNED_R11_EAC;if(n===co)return r.COMPRESSED_RG11_EAC;if(n===$a)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===tl||n===el||n===nl||n===il||n===sl||n===rl||n===ol||n===al||n===ll||n===cl||n===hl||n===ul||n===dl||n===fl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===tl)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===el)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===nl)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===il)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===sl)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===rl)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ol)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===al)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ll)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===cl)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===hl)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ul)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===dl)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===fl)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===pl||n===ml||n===gl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===pl)return o===he?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ml)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===gl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===_l||n===xl||n===ho||n===yl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===_l)return r.COMPRESSED_RED_RGTC1_EXT;if(n===xl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ho)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===yl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ar?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var ny=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,iy=`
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

}`,bh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Or(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Tn({vertexShader:ny,fragmentShader:iy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ye(new Jr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Th=class extends Vn{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,d=null,u=null,f=null,m=null,x=typeof XRWebGLBinding<"u",g=new bh,p={},T=e.getContextAttributes(),A=null,v=null,M=[],b=[],L=new dt,_=null,w=null,C=new Qe;C.viewport=new be;let U=new Qe;U.viewport=new be;let I=[C,U],N=new Na,R=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(tt){let ot=M[tt];return ot===void 0&&(ot=new Js,M[tt]=ot),ot.getTargetRaySpace()},this.getControllerGrip=function(tt){let ot=M[tt];return ot===void 0&&(ot=new Js,M[tt]=ot),ot.getGripSpace()},this.getHand=function(tt){let ot=M[tt];return ot===void 0&&(ot=new Js,M[tt]=ot),ot.getHandSpace()};function G(tt){let ot=b.indexOf(tt.inputSource);if(ot===-1)return;let gt=M[ot];gt!==void 0&&(gt.update(tt.inputSource,tt.frame,l||o),gt.dispatchEvent({type:tt.type,data:tt.inputSource}))}function W(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",q);for(let tt=0;tt<M.length;tt++){let ot=b[tt];ot!==null&&(b[tt]=null,M[tt].disconnect(ot))}R=null,O=null,g.reset();for(let tt in p)delete p[tt];if(t.setRenderTarget(A),f=null,u=null,d=null,s=null,v=null,Xt.stop(),n.isPresenting=!1,t.setPixelRatio(_),t.setSize(L.width,L.height,!1),w!==null){let tt=w.camera;tt.fov=w.fov,tt.zoom=w.zoom,tt.updateProjectionMatrix(),w=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(tt){r=tt,n.isPresenting===!0&&Wt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(tt){a=tt,n.isPresenting===!0&&Wt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(tt){l=tt},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(tt){if(s=tt,s!==null){if(A=t.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",W),s.addEventListener("inputsourceschange",q),T.xrCompatible!==!0&&await e.makeXRCompatible(),_=t.getPixelRatio(),t.getSize(L),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let gt=null,bt=null,vt=null;T.depth&&(vt=T.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,gt=T.stencil?Gi:Kn,bt=T.stencil?ar:Wn);let Lt={colorFormat:e.RGBA8,depthFormat:vt,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Lt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),v=new cn(u.textureWidth,u.textureHeight,{format:fn,type:dn,depthTexture:new Li(u.textureWidth,u.textureHeight,bt,void 0,void 0,void 0,void 0,void 0,void 0,gt),stencilBuffer:T.stencil,colorSpace:t.outputColorSpace,samples:T.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let gt={antialias:T.antialias,alpha:!0,depth:T.depth,stencil:T.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,gt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new cn(f.framebufferWidth,f.framebufferHeight,{format:fn,type:dn,colorSpace:t.outputColorSpace,stencilBuffer:T.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Xt.setContext(s),Xt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function q(tt){for(let ot=0;ot<tt.removed.length;ot++){let gt=tt.removed[ot],bt=b.indexOf(gt);bt>=0&&(b[bt]=null,M[bt].disconnect(gt))}for(let ot=0;ot<tt.added.length;ot++){let gt=tt.added[ot],bt=b.indexOf(gt);if(bt===-1){for(let Lt=0;Lt<M.length;Lt++)if(Lt>=b.length){b.push(gt),bt=Lt;break}else if(b[Lt]===null){b[Lt]=gt,bt=Lt;break}if(bt===-1)break}let vt=M[bt];vt&&vt.connect(gt)}}let X=new D,Z=new D;function J(tt,ot,gt){X.setFromMatrixPosition(ot.matrixWorld),Z.setFromMatrixPosition(gt.matrixWorld);let bt=X.distanceTo(Z),vt=ot.projectionMatrix.elements,Lt=gt.projectionMatrix.elements,Gt=vt[14]/(vt[10]-1),at=vt[14]/(vt[10]+1),ct=(vt[9]+1)/vt[5],ut=(vt[9]-1)/vt[5],pt=(vt[8]-1)/vt[0],_t=(Lt[8]+1)/Lt[0],zt=Gt*pt,Ot=Gt*_t,Ht=bt/(-pt+_t),Jt=Ht*-pt;if(ot.matrixWorld.decompose(tt.position,tt.quaternion,tt.scale),tt.translateX(Jt),tt.translateZ(Ht),tt.matrixWorld.compose(tt.position,tt.quaternion,tt.scale),tt.matrixWorldInverse.copy(tt.matrixWorld).invert(),vt[10]===-1)tt.projectionMatrix.copy(ot.projectionMatrix),tt.projectionMatrixInverse.copy(ot.projectionMatrixInverse);else{let z=Gt+Ht,ae=at+Ht,ee=zt-Jt,P=Ot+(bt-Jt),y=ct*at/ae*z,E=ut*at/ae*z;tt.projectionMatrix.makePerspective(ee,P,y,E,z,ae),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert()}}function Mt(tt,ot){ot===null?tt.matrixWorld.copy(tt.matrix):tt.matrixWorld.multiplyMatrices(ot.matrixWorld,tt.matrix),tt.matrixWorldInverse.copy(tt.matrixWorld).invert()}this.updateCamera=function(tt){if(s===null)return;let ot=tt.near,gt=tt.far;g.texture!==null&&(g.depthNear>0&&(ot=g.depthNear),g.depthFar>0&&(gt=g.depthFar)),N.near=U.near=C.near=ot,N.far=U.far=C.far=gt,(R!==N.near||O!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),R=N.near,O=N.far),N.layers.mask=tt.layers.mask|6,C.layers.mask=N.layers.mask&-5,U.layers.mask=N.layers.mask&-3;let bt=tt.parent,vt=N.cameras;Mt(N,bt);for(let Lt=0;Lt<vt.length;Lt++)Mt(vt[Lt],bt);vt.length===2?J(N,C,U):N.projectionMatrix.copy(C.projectionMatrix),w===null&&tt.isPerspectiveCamera&&(w={camera:tt,fov:tt.fov,zoom:tt.zoom}),yt(tt,N,bt)};function yt(tt,ot,gt){gt===null?tt.matrix.copy(ot.matrixWorld):(tt.matrix.copy(gt.matrixWorld),tt.matrix.invert(),tt.matrix.multiply(ot.matrixWorld)),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.updateMatrixWorld(!0),tt.projectionMatrix.copy(ot.projectionMatrix),tt.projectionMatrixInverse.copy(ot.projectionMatrixInverse),tt.isPerspectiveCamera&&(tt.fov=qs*2*Math.atan(1/tt.projectionMatrix.elements[5]),tt.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(tt){c=tt,u!==null&&(u.fixedFoveation=tt),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=tt)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(N)},this.getCameraTexture=function(tt){return p[tt]};let It=null;function Rt(tt,ot){if(h=ot.getViewerPose(l||o),m=ot,h!==null){let gt=h.views;f!==null&&(t.setRenderTargetFramebuffer(v,f.framebuffer),t.setRenderTarget(v));let bt=!1;gt.length!==N.cameras.length&&(N.cameras.length=0,bt=!0);for(let at=0;at<gt.length;at++){let ct=gt[at],ut=null;if(f!==null)ut=f.getViewport(ct);else{let _t=d.getViewSubImage(u,ct);ut=_t.viewport,at===0&&(t.setRenderTargetTextures(v,_t.colorTexture,_t.depthStencilTexture),t.setRenderTarget(v))}let pt=I[at];pt===void 0&&(pt=new Qe,pt.layers.enable(at),pt.viewport=new be,I[at]=pt),pt.matrix.fromArray(ct.transform.matrix),pt.matrix.decompose(pt.position,pt.quaternion,pt.scale),pt.projectionMatrix.fromArray(ct.projectionMatrix),pt.projectionMatrixInverse.copy(pt.projectionMatrix).invert(),pt.viewport.set(ut.x,ut.y,ut.width,ut.height),at===0&&(N.matrix.copy(pt.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),bt===!0&&N.cameras.push(pt)}let vt=s.enabledFeatures;if(vt&&vt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=n.getBinding();let at=d.getDepthInformation(gt[0]);at&&at.isValid&&at.texture&&g.init(at,s.renderState)}if(vt&&vt.includes("camera-access")&&x){t.state.unbindTexture(),d=n.getBinding();for(let at=0;at<gt.length;at++){let ct=gt[at].camera;if(ct){let ut=p[ct];ut||(ut=new Or,p[ct]=ut);let pt=d.getCameraImage(ct);ut.sourceTexture=pt}}}}for(let gt=0;gt<M.length;gt++){let bt=b[gt],vt=M[gt];bt!==null&&vt!==void 0&&vt.update(bt,ot,l||o)}It&&It(tt,ot),ot.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ot}),m=null}let Xt=new Zd;Xt.setAnimationLoop(Rt),this.setAnimationLoop=function(tt){It=tt},this.dispose=function(){}}},sy=new ue,tf=new Kt;tf.set(-1,0,0,0,1,0,0,0,1);function ry(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,oh(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,T,A,v){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(g,p):p.isMeshLambertMaterial?(r(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(g,p),d(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(g,p),u(g,p),p.isMeshPhysicalMaterial&&f(g,p,v)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,T,A):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p['map']&&(g['map'].value=p['map'],e(p['map'],g['mapTransform'])),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===rn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===rn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let T=t.get(p),A=T.envMap,v=T.envMapRotation;A&&(g.envMap.value=A,g.envMapRotation.value.setFromMatrix4(sy.makeRotationFromEuler(v)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(tf),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p['map']&&(g['map'].value=p['map'],e(p['map'],g['mapTransform']))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,T,A){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*T,g.scale.value=A*.5,p['map']&&(g['map'].value=p['map'],e(p['map'],g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p['map']&&(g['map'].value=p['map'],e(p['map'],g['mapTransform'])),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function d(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,T){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===rn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=T.texture,g.transmissionSamplerSize.value.set(T.width,T.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let T=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(T.matrixWorld),g.nearDistance.value=T.shadow.camera.near,g.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function oy(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,M){let b=M.program;n.uniformBlockBinding(v,b)}function l(v,M){let b=s[v.id];b===void 0&&(g(v),b=h(v),s[v.id]=b,v.addEventListener("dispose",T));let L=M.program;n.updateUBOMapping(v,L);let _=t.render.frame;r[v.id]!==_&&(u(v),r[v.id]=_)}function h(v){let M=d();v.__bindingPointIndex=M;let b=i.createBuffer(),L=v.__size,_=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,L,_),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,b),b}function d(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return Zt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(v){let M=s[v.id],b=v.uniforms,L=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let _=0,w=b.length;_<w;_++){let C=b[_];if(Array.isArray(C))for(let U=0,I=C.length;U<I;U++)f(C[U],_,U,L);else f(C,_,0,L)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(v,M,b,L){if(x(v,M,b,L)===!0){let _=v.__offset,w=v.value;if(Array.isArray(w)){let C=0;for(let U=0;U<w.length;U++){let I=w[U],N=p(I);m(I,v.__data,C),typeof I!="number"&&typeof I!="boolean"&&!I.isMatrix3&&!ArrayBuffer.isView(I)&&(C+=N.storage/Float32Array.BYTES_PER_ELEMENT)}}else m(w,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,_,v.__data)}}function m(v,M,b){typeof v=="number"||typeof v=="boolean"?M[0]=v:v.isMatrix3?(M[0]=v.elements[0],M[1]=v.elements[1],M[2]=v.elements[2],M[3]=0,M[4]=v.elements[3],M[5]=v.elements[4],M[6]=v.elements[5],M[7]=0,M[8]=v.elements[6],M[9]=v.elements[7],M[10]=v.elements[8],M[11]=0):ArrayBuffer.isView(v)?M.set(new v.constructor(v.buffer,v.byteOffset,M.length)):v.toArray(M,b)}function x(v,M,b,L){let _=v.value,w=M+"_"+b;if(L[w]===void 0)return typeof _=="number"||typeof _=="boolean"?L[w]=_:ArrayBuffer.isView(_)?L[w]=_.slice():L[w]=_.clone(),!0;{let C=L[w];if(typeof _=="number"||typeof _=="boolean"){if(C!==_)return L[w]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(C.equals(_)===!1)return C.copy(_),!0}}return!1}function g(v){let M=v.uniforms,b=0,L=16;for(let w=0,C=M.length;w<C;w++){let U=Array.isArray(M[w])?M[w]:[M[w]];for(let I=0,N=U.length;I<N;I++){let R=U[I],O=Array.isArray(R.value)?R.value:[R.value];for(let G=0,W=O.length;G<W;G++){let q=O[G],X=p(q),Z=b%L,J=Z%X.boundary,Mt=Z+J;b+=J,Mt!==0&&L-Mt<X.storage&&(b+=L-Mt),R.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),R.__offset=b,b+=X.storage}}}let _=b%L;return _>0&&(b+=L-_),v.__size=b,v.__cache={},this}function p(v){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=48,M.storage=48):v.isMatrix4?(M.boundary=64,M.storage=64):v.isTexture?Wt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):Wt("WebGLRenderer: Unsupported uniform value type.",v),M}function T(v){let M=v.target;M.removeEventListener("dispose",T);let b=o.indexOf(M.__bindingPointIndex);o.splice(b,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function A(){for(let v in s)i.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:c,update:l,dispose:A}}var ay=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),$n=null;function ly(){return $n===null&&($n=new Ks(ay,16,16,Hi,En),$n.name="DFG_LUT",$n.minFilter=Le,$n.magFilter=Le,$n.wrapS=Jn,$n.wrapT=Jn,$n.generateMipmaps=!1,$n.needsUpdate=!0),$n}var Al=class{constructor(t={}){let{canvas:e=md(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=dn}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let x=f,g=new Set([Ha,Ga,Va]),p=new Set([dn,Wn,or,ar,za,ka]),T=new Uint32Array(4),A=new Int32Array(4),v=new D,M=null,b=null,L=[],_=[],w=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Hn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,U=!1,I=null,N=null,R=null,O=null;this._outputColorSpace=He;let G=0,W=0,q=null,X=-1,Z=null,J=new be,Mt=new be,yt=null,It=new Qt(0),Rt=0,Xt=e.width,tt=e.height,ot=1,gt=null,bt=null,vt=new be(0,0,Xt,tt),Lt=new be(0,0,Xt,tt),Gt=!1,at=new js,ct=!1,ut=!1,pt=new ue,_t=new D,zt=new be,Ot={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ht=!1;function Jt(){return q===null?ot:1}let z=n;function ae(S,H){return e.getContext(S,H)}let ee,P,y,E,F,k,j,et,Y,K,lt,ft,it,st,mt,Tt,Yt,V,xt,rt,St,Ct,ht;try{let S={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"186"}`),e.addEventListener("webglcontextlost",_e,!1),e.addEventListener("webglcontextrestored",le,!1),e.addEventListener("webglcontextcreationerror",Fn,!1),z===null){let H="webgl2";if(z=ae(H,S),z===null)throw ae(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Vt()}catch(S){throw e.removeEventListener("webglcontextlost",_e,!1),e.removeEventListener("webglcontextrestored",le,!1),e.removeEventListener("webglcontextcreationerror",Fn,!1),Zt("WebGLRenderer: "+S.message),S}function Vt(){ee=new m_(z),ee.init(),St=new ey(z,ee),P=new r_(z,ee,t,St),y=new $x(z,ee),P.reversedDepthBuffer&&u&&y.buffers.depth.setReversed(!0),N=z.createFramebuffer(),R=z.createFramebuffer(),O=z.createFramebuffer(),E=new x_(z),F=new zx,k=new ty(z,ee,y,F,P,St,E),j=new p_(C),et=new vm(z),Ct=new i_(z,et),Y=new g_(z,et,E,Ct),K=new v_(z,Y,et,Ct,E),V=new y_(z,P,k),mt=new o_(F),lt=new Bx(C,j,ee,P,Ct,mt),ft=new ry(C,F),it=new Vx,st=new Yx(ee),Yt=new n_(C,j,y,K,m,c),Tt=new Qx(C,K,P),ht=new oy(z,E,P,y),xt=new s_(z,ee,E),rt=new __(z,ee,E),E.programs=lt.programs,C.capabilities=P,C.extensions=ee,C.properties=F,C.renderLists=it,C.shadowMap=Tt,C.state=y,C.info=E}x!==dn&&(w=new S_(x,e.width,e.height,a,s,r));let Ft=new Th(C,z);this.xr=Ft,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let S=ee.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=ee.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return ot},this.setPixelRatio=function(S){S!==void 0&&(ot=S,this.setSize(Xt,tt,!1))},this.getSize=function(S){return S.set(Xt,tt)},this.setSize=function(S,H,nt=!0){if(Ft.isPresenting){Wt("WebGLRenderer: Can't change size while VR device is presenting.");return}Xt=S,tt=H,e.width=Math.floor(S*ot),e.height=Math.floor(H*ot),nt===!0&&(e.style.width=S+"px",e.style.height=H+"px"),w!==null&&w.setSize(e.width,e.height),this.setViewport(0,0,S,H)},this.getDrawingBufferSize=function(S){return S.set(Xt*ot,tt*ot).floor()},this.setDrawingBufferSize=function(S,H,nt){Xt=S,tt=H,ot=nt,e.width=Math.floor(S*nt),e.height=Math.floor(H*nt),this.setViewport(0,0,S,H)},this.setEffects=function(S){if(x===dn){Zt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let H=0;H<S.length;H++)if(S[H].isOutputPass===!0){Wt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}w.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(J)},this.getViewport=function(S){return S.copy(vt)},this.setViewport=function(S,H,nt,Q){S.isVector4?vt.set(S.x,S.y,S.z,S.w):vt.set(S,H,nt,Q),y.viewport(J.copy(vt).multiplyScalar(ot).round())},this.getScissor=function(S){return S.copy(Lt)},this.setScissor=function(S,H,nt,Q){S.isVector4?Lt.set(S.x,S.y,S.z,S.w):Lt.set(S,H,nt,Q),y.scissor(Mt.copy(Lt).multiplyScalar(ot).round())},this.getScissorTest=function(){return Gt},this.setScissorTest=function(S){y.setScissorTest(Gt=S)},this.setOpaqueSort=function(S){gt=S},this.setTransparentSort=function(S){bt=S},this.getClearColor=function(S){return S.copy(Yt.getClearColor())},this.setClearColor=function(){Yt.setClearColor(...arguments)},this.getClearAlpha=function(){return Yt.getClearAlpha()},this.setClearAlpha=function(){Yt.setClearAlpha(...arguments)},this.clear=function(S=!0,H=!0,nt=!0){let Q=0;if(S){let $=!1;if(q!==null){let At=q.texture.format;$=g.has(At)}if($){let At=q.texture.type,Dt=p.has(At),Et=Yt.getClearColor(),Nt=Yt.getClearAlpha(),Bt=Et.r,$t=Et.g,ne=Et.b;Dt?(T[0]=Bt,T[1]=$t,T[2]=ne,T[3]=Nt,z.clearBufferuiv(z.COLOR,0,T)):(A[0]=Bt,A[1]=$t,A[2]=ne,A[3]=Nt,z.clearBufferiv(z.COLOR,0,A))}else Q|=z.COLOR_BUFFER_BIT}H&&(Q|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),nt&&(Q|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q!==0&&z.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),I=S},this.dispose=function(){e.removeEventListener("webglcontextlost",_e,!1),e.removeEventListener("webglcontextrestored",le,!1),e.removeEventListener("webglcontextcreationerror",Fn,!1),Yt.dispose(),it.dispose(),st.dispose(),F.dispose(),j.dispose(),K.dispose(),Ct.dispose(),ht.dispose(),lt.dispose(),Ft.dispose(),Ft.removeEventListener("sessionstart",qh),Ft.removeEventListener("sessionend",Yh),Qi.stop()};function _e(S){S.preventDefault(),ih("WebGLRenderer: Context Lost."),U=!0}function le(){ih("WebGLRenderer: Context Restored."),U=!1;let S=E.autoReset,H=Tt.enabled,nt=Tt.autoUpdate,Q=Tt.needsUpdate,$=Tt.type;Vt(),E.autoReset=S,Tt.enabled=H,Tt.autoUpdate=nt,Tt.needsUpdate=Q,Tt.type=$}function Fn(S){Zt("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function qn(S){let H=S.target;H.removeEventListener("dispose",qn),Bf(H)}function Bf(S){zf(S),F.remove(S)}function zf(S){let H=F.get(S).programs;H!==void 0&&(H.forEach(function(nt){lt.releaseProgram(nt)}),S.isShaderMaterial&&lt.releaseShaderCache(S))}this.renderBufferDirect=function(S,H,nt,Q,$,At){H===null&&(H=Ot);let Dt=$.isMesh&&$.matrixWorld.determinantAffine()<0,Et=Gf(S,H,nt,Q,$);y.setMaterial(Q,Dt);let Nt=nt.index,Bt=1;if(Q.wireframe===!0){if(Nt=Y.getWireframeAttribute(nt),Nt===void 0)return;Bt=2}let $t=nt.drawRange,ne=nt.attributes.position,Ut=$t.start*Bt,ce=($t.start+$t.count)*Bt;At!==null&&(Ut=Math.max(Ut,At.start*Bt),ce=Math.min(ce,(At.start+At.count)*Bt)),Nt!==null?(Ut=Math.max(Ut,0),ce=Math.min(ce,Nt.count)):ne!=null&&(Ut=Math.max(Ut,0),ce=Math.min(ce,ne.count));let Pe=ce-Ut;if(Pe<0||Pe===1/0)return;Ct.setup($,Q,Et,nt,Nt);let Me,me=xt;if(Nt!==null&&(Me=et.get(Nt),me=rt,me.setIndex(Me)),$.isMesh)Q.wireframe===!0?(y.setLineWidth(Q.wireframeLinewidth*Jt()),me.setMode(z.LINES)):me.setMode(z.TRIANGLES);else if($.isLine){let Ze=Q.linewidth;Ze===void 0&&(Ze=1),y.setLineWidth(Ze*Jt()),$.isLineSegments?me.setMode(z.LINES):$.isLineLoop?me.setMode(z.LINE_LOOP):me.setMode(z.LINE_STRIP)}else $.isPoints?me.setMode(z.POINTS):$.isSprite&&me.setMode(z.TRIANGLES);if($.isBatchedMesh)if(ee.get("WEBGL_multi_draw"))me.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let Ze=$._multiDrawStarts,Pt=$._multiDrawCounts,tn=$._multiDrawCount,oe=Nt?et.get(Nt).bytesPerElement:1,Rn=F.get(Q).currentProgram.getUniforms();for(let Yn=0;Yn<tn;Yn++)Rn.setValue(z,"_gl_DrawID",Yn),me.render(Ze[Yn]/oe,Pt[Yn])}else if($.isInstancedMesh)me.renderInstances(Ut,Pe,$.count);else if(nt.isInstancedBufferGeometry){let Ze=nt._maxInstanceCount!==void 0?nt._maxInstanceCount:1/0,Pt=Math.min(nt.instanceCount,Ze);me.renderInstances(Ut,Pe,Pt)}else me.render(Ut,Pe)};function Xh(S,H,nt,Q){I!==null&&S.isNodeMaterial&&I.setObject(Q,S),ct===!0&&mt.setState(S,nt,!1),S.transparent===!0&&S.side===un&&S.forceSinglePass===!1?(S.side=rn,S.needsUpdate=!0,bo(S,H,Q),S.side=zi,S.needsUpdate=!0,bo(S,H,Q),S.side=un):bo(S,H,Q)}this.compile=function(S,H,nt=null){nt===null&&(nt=S),I!==null&&I.renderStart(S,H,nt),b=st.get(nt),b.init(H),_.push(b),nt.traverseVisible(function($){$.isLight&&$.layers.test(H.layers)&&(b.pushLight($),$.castShadow&&b.pushShadow($))}),S!==nt&&S.traverseVisible(function($){$.isLight&&$.layers.test(H.layers)&&(b.pushLight($),$.castShadow&&b.pushShadow($))}),b.setupLights(),I!==null&&I.updateLights(b.state.lightsArray),ut=this.localClippingEnabled,ct=mt.init(this.clippingPlanes,ut),ct===!0&&mt.setGlobalState(this.clippingPlanes,H),I!==null&&Tt.render(b.state.shadowsArray,nt,H);let Q=new Set;return S.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let At=$.material;if(At)if(Array.isArray(At))for(let Dt=0;Dt<At.length;Dt++){let Et=At[Dt];Xh(Et,nt,H,$),Q.add(Et)}else Xh(At,nt,H,$),Q.add(At)}),b=_.pop(),I!==null&&I.renderEnd(),Q},this.compileAsync=function(S,H,nt=null){let Q=this.compile(S,H,nt);return new Promise($=>{function At(){if(Q.forEach(function(Dt){let Nt=F.get(Dt).currentProgram;(Nt===void 0||Nt.isReady())&&Q.delete(Dt)}),Q.size===0){$(S);return}setTimeout(At,10)}ee.get("KHR_parallel_shader_compile")!==null?At():setTimeout(At,10)})};let Kl=null;function kf(S){Kl&&Kl(S)}function qh(){Qi.stop()}function Yh(){Qi.start()}let Qi=new Zd;Qi.setAnimationLoop(kf),typeof self<"u"&&Qi.setContext(self),this.setAnimationLoop=function(S){Kl=S,Ft.setAnimationLoop(S),S===null?Qi.stop():Qi.start()},Ft.addEventListener("sessionstart",qh),Ft.addEventListener("sessionend",Yh),this.render=function(S,H){/*__cantus3d__*/if(typeof window!=="undefined"&&window.__cantus3dMount)window.__cantus3dMount(S,H,this);if(H!==void 0&&H.isCamera!==!0){Zt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;I!==null&&I.renderStart(S,H);let nt=Ft.enabled===!0&&Ft.isPresenting===!0,Q=w!==null&&(q===null||nt)&&w.begin(C,q);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),Ft.enabled===!0&&Ft.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(Ft.cameraAutoUpdate===!0&&Ft.updateCamera(H),H=Ft.getCamera()),S.isScene===!0&&S.onBeforeRender(C,S,H,q),b=st.get(S,_.length),b.init(H),b.state.textureUnits=k.getTextureUnits(),_.push(b),pt.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),at.setFromProjectionMatrix(pt,kn,H.reversedDepth),ut=this.localClippingEnabled,ct=mt.init(this.clippingPlanes,ut),M=it.get(S,L.length),M.init(),L.push(M),Ft.enabled===!0&&Ft.isPresenting===!0){let Dt=C.xr.getDepthSensingMesh();Dt!==null&&jl(Dt,H,-1/0,C.sortObjects)}jl(S,H,0,C.sortObjects),M.finish(),I!==null&&I.updateLights(b.state.lightsArray),C.sortObjects===!0&&M.sort(gt,bt),Ht=Ft.enabled===!1||Ft.isPresenting===!1||Ft.hasDepthSensing()===!1,Ht&&Yt.addToRenderList(M,S),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),ct===!0&&mt.beginShadows();let $=b.state.shadowsArray;if(Tt.render($,S,H),ct===!0&&mt.endShadows(),(Q&&w.hasRenderPass())===!1){let Dt=M.opaque,Et=M.transmissive;if(b.setupLights(),H.isArrayCamera){let Nt=H.cameras;if(Et.length>0)for(let Bt=0,$t=Nt.length;Bt<$t;Bt++){let ne=Nt[Bt];Jh(Dt,Et,S,ne)}Ht&&Yt.render(S);for(let Bt=0,$t=Nt.length;Bt<$t;Bt++){let ne=Nt[Bt];Zh(M,S,ne,ne.viewport)}}else Et.length>0&&Jh(Dt,Et,S,H),Ht&&Yt.render(S),Zh(M,S,H)}q!==null&&W===0&&(k.updateMultisampleRenderTarget(q),k.updateRenderTargetMipmap(q)),Q&&w.end(C),S.isScene===!0&&S.onAfterRender(C,S,H),Ct.resetDefaultState(),X=-1,Z=null,_.pop(),_.length>0?(b=_[_.length-1],k.setTextureUnits(b.state.textureUnits),ct===!0&&mt.setGlobalState(C.clippingPlanes,b.state.camera)):b=null,L.pop(),L.length>0?M=L[L.length-1]:M=null,I!==null&&I.renderEnd()};function jl(S,H,nt,Q){if(S.visible===!1)return;if(S.layers.test(H.layers)){if(S.isGroup)nt=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(H);else if(S.isLightProbeGrid)b.pushLightProbeGrid(S);else if(S.isLight)b.pushLight(S),S.castShadow&&b.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||S.intersectsFrustum(at)){Q&&zt.setFromMatrixPosition(S.matrixWorld).applyMatrix4(pt);let Dt=K.update(S),Et=S.material;Et.visible&&M.push(S,Dt,Et,nt,zt.z,null,H)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||S.intersectsFrustum(at))){let Dt=K.update(S),Et=S.material;if(Q&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),zt.copy(S.boundingSphere.center)):(Dt.boundingSphere===null&&Dt.computeBoundingSphere(),zt.copy(Dt.boundingSphere.center)),zt.applyMatrix4(S.matrixWorld).applyMatrix4(pt)),Array.isArray(Et)){let Nt=Dt.groups;for(let Bt=0,$t=Nt.length;Bt<$t;Bt++){let ne=Nt[Bt],Ut=Et[ne.materialIndex];Ut&&Ut.visible&&M.push(S,Dt,Ut,nt,zt.z,ne,H)}}else Et.visible&&M.push(S,Dt,Et,nt,zt.z,null,H)}}let At=S.children;for(let Dt=0,Et=At.length;Dt<Et;Dt++)jl(At[Dt],H,nt,Q)}function Zh(S,H,nt,Q){let{opaque:$,transmissive:At,transparent:Dt}=S;b.setupLightsView(nt),ct===!0&&mt.setGlobalState(C.clippingPlanes,nt),Q&&y.viewport(J.copy(Q)),$.length>0&&So($,H,nt),At.length>0&&So(At,H,nt),Dt.length>0&&So(Dt,H,nt),y.buffers.depth.setTest(!0),y.buffers.depth.setMask(!0),y.buffers.color.setMask(!0),y.setPolygonOffset(!1)}function Jh(S,H,nt,Q){if((nt.isScene===!0?nt.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[Q.id]===void 0){let Ut=ee.has("EXT_color_buffer_half_float")||ee.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[Q.id]=new cn(1,1,{generateMipmaps:!0,type:Ut?En:dn,minFilter:Vi,samples:Math.max(4,P.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ie.workingColorSpace})}let At=b.state.transmissionRenderTarget[Q.id],Dt=Q.viewport||J;At.setSize(Dt.z*C.transmissionResolutionScale,Dt.w*C.transmissionResolutionScale);let Et=C.getRenderTarget(),Nt=C.getActiveCubeFace(),Bt=C.getActiveMipmapLevel();C.setRenderTarget(At),C.getClearColor(It),Rt=C.getClearAlpha(),Rt<1&&C.setClearColor(16777215,.5),C.clear(),Ht&&Yt.render(nt);let $t=C.toneMapping;C.toneMapping=Hn;let ne=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),b.setupLightsView(Q),ct===!0&&mt.setGlobalState(C.clippingPlanes,Q),So(S,nt,Q),k.updateMultisampleRenderTarget(At),k.updateRenderTargetMipmap(At),ee.has("WEBGL_multisampled_render_to_texture")===!1){let Ut=!1;for(let ce=0,Pe=H.length;ce<Pe;ce++){let Me=H[ce],{object:me,geometry:Ze,material:Pt,group:tn}=Me;if(Pt.side===un&&me.layers.test(Q.layers)){let oe=Pt.side;Pt.side=rn,Pt.needsUpdate=!0,Kh(me,nt,Q,Ze,Pt,tn),Pt.side=oe,Pt.needsUpdate=!0,Ut=!0}}Ut===!0&&(k.updateMultisampleRenderTarget(At),k.updateRenderTargetMipmap(At))}C.setRenderTarget(Et,Nt,Bt),C.setClearColor(It,Rt),ne!==void 0&&(Q.viewport=ne),C.toneMapping=$t}function So(S,H,nt){let Q=H.isScene===!0?H.overrideMaterial:null;for(let $=0,At=S.length;$<At;$++){let Dt=S[$],{object:Et,geometry:Nt,group:Bt}=Dt,$t=Dt.material;$t.allowOverride===!0&&Q!==null&&($t=Q),Et.layers.test(nt.layers)&&Kh(Et,H,nt,Nt,$t,Bt)}}function Kh(S,H,nt,Q,$,At){I!==null&&$.isNodeMaterial&&I.setObject(S,$),S.onBeforeRender(C,H,nt,Q,$,At),S.modelViewMatrix.multiplyMatrices(nt.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),$.onBeforeRender(C,H,nt,Q,S,At),$.transparent===!0&&$.side===un&&$.forceSinglePass===!1?($.side=rn,$.needsUpdate=!0,C.renderBufferDirect(nt,H,Q,$,S,At),$.side=zi,$.needsUpdate=!0,C.renderBufferDirect(nt,H,Q,$,S,At),$.side=un):C.renderBufferDirect(nt,H,Q,$,S,At),S.onAfterRender(C,H,nt,Q,$,At)}function bo(S,H,nt){H.isScene!==!0&&(H=Ot);let Q=F.get(S),$=b.state.lights,At=b.state.shadowsArray,Dt=$.state.version,Et=lt.getParameters(S,$.state,At,H,nt,b.state.lightProbeGridArray),Nt=lt.getProgramCacheKey(Et),Bt=Q.programs;Q.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?H.environment:null,Q.fog=H.fog;let $t=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;Q.envMap=j.get(S.envMap||Q.environment,$t),Q.envMapRotation=Q.environment!==null&&S.envMap===null?H.environmentRotation:S.envMapRotation,Bt===void 0&&(S.addEventListener("dispose",qn),Bt=new Map,Q.programs=Bt);let ne=Bt.get(Nt);if(ne!==void 0){if(Q.currentProgram===ne&&Q.lightsStateVersion===Dt)return Qh(S,Et),ne}else Et.uniforms=lt.getUniforms(S),I!==null&&S.isNodeMaterial&&I.build(S,nt,Et),S.onBeforeCompile(Et,C),ne=lt.acquireProgram(Et,Nt),Bt.set(Nt,ne),Q.uniforms=Et.uniforms;let Ut=Q.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Ut.clippingPlanes=mt.uniform),Qh(S,Et),Q.needsLights=Wf(S),Q.lightsStateVersion=Dt,Q.needsLights&&(Ut.ambientLightColor.value=$.state.ambient,Ut.lightProbe.value=$.state.probe,Ut.sunLights.value=$.state.sun,Ut.sunLightShadows.value=$.state.sunShadow,Ut.directionalLights.value=$.state.directional,Ut.directionalLightShadows.value=$.state.directionalShadow,Ut.spotLights.value=$.state.spot,Ut.spotLightShadows.value=$.state.spotShadow,Ut.rectAreaLights.value=$.state.rectArea,Ut.ltc_1.value=$.state.rectAreaLTC1,Ut.ltc_2.value=$.state.rectAreaLTC2,Ut.pointLights.value=$.state.point,Ut.pointLightShadows.value=$.state.pointShadow,Ut.hemisphereLights.value=$.state.hemi,Ut.sunShadowMatrix.value=$.state.sunShadowMatrix,Ut.sunShadowCascade.value=$.state.sunShadowCascade,Ut.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Ut.spotLightMatrix.value=$.state.spotLightMatrix,Ut.spotLightMap.value=$.state.spotLightMap,Ut.pointShadowMatrix.value=$.state.pointShadowMatrix),Q.lightProbeGrid=b.state.lightProbeGridArray.length>0,Q.currentProgram=ne,Q.uniformsList=null,ne}function jh(S){if(S.uniformsList===null){let H=S.currentProgram.getUniforms();S.uniformsList=hr.seqWithValue(H.seq,S.uniforms)}return S.uniformsList}function Qh(S,H){let nt=F.get(S);nt.outputColorSpace=H.outputColorSpace,nt.batching=H.batching,nt.batchingColor=H.batchingColor,nt.instancing=H.instancing,nt.instancingColor=H.instancingColor,nt.instancingMorph=H.instancingMorph,nt.skinning=H.skinning,nt.morphTargets=H.morphTargets,nt.morphNormals=H.morphNormals,nt.morphColors=H.morphColors,nt.morphTargetsCount=H.morphTargetsCount,nt.numClippingPlanes=H.numClippingPlanes,nt.numIntersection=H.numClipIntersection,nt.vertexAlphas=H.vertexAlphas,nt.vertexTangents=H.vertexTangents,nt.toneMapping=H.toneMapping}function Vf(S,H){if(S.length===0)return null;if(S.length===1)return S[0].texture!==null?S[0]:null;v.setFromMatrixPosition(H.matrixWorld);for(let nt=0,Q=S.length;nt<Q;nt++){let $=S[nt];if($.texture!==null&&$.boundingBox.containsPoint(v))return $}return null}function Gf(S,H,nt,Q,$){H.isScene!==!0&&(H=Ot),k.resetTextureUnits();let At=H.fog,Dt=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial?H.environment:null,Et=q===null?C.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:ie.workingColorSpace,Nt=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial&&!Q.envMap||Q.isMeshPhongMaterial&&!Q.envMap,Bt=j.get(Q.envMap||Dt,Nt),$t=Q.vertexColors===!0&&!!nt.attributes.color&&nt.attributes.color.itemSize===4,ne=!!nt.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Ut=!!nt.morphAttributes.position,ce=!!nt.morphAttributes.normal,Pe=!!nt.morphAttributes.color,Me=Hn;Q.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(Me=C.toneMapping);let me=nt.morphAttributes.position||nt.morphAttributes.normal||nt.morphAttributes.color,Ze=me!==void 0?me.length:0,Pt=F.get(Q),tn=b.state.lights;if(ct===!0&&(ut===!0||S!==Z)){let xe=S===Z&&Q.id===X;mt.setState(Q,S,xe)}let oe=!1;Q.version===Pt.__version?(Pt.needsLights&&Pt.lightsStateVersion!==tn.state.version||Pt.outputColorSpace!==Et||$.isBatchedMesh&&Pt.batching===!1||!$.isBatchedMesh&&Pt.batching===!0||$.isBatchedMesh&&Pt.batchingColor===!0&&$._colorsTexture===null||$.isBatchedMesh&&Pt.batchingColor===!1&&$._colorsTexture!==null||$.isInstancedMesh&&Pt.instancing===!1||!$.isInstancedMesh&&Pt.instancing===!0||$.isSkinnedMesh&&Pt.skinning===!1||!$.isSkinnedMesh&&Pt.skinning===!0||$.isInstancedMesh&&Pt.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Pt.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Pt.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Pt.instancingMorph===!1&&$.morphTexture!==null||Pt.envMap!==Bt||Q.fog===!0&&Pt.fog!==At||Pt.numClippingPlanes!==void 0&&(Pt.numClippingPlanes!==mt.numPlanes||Pt.numIntersection!==mt.numIntersection)||Pt.vertexAlphas!==$t||Pt.vertexTangents!==ne||Pt.morphTargets!==Ut||Pt.morphNormals!==ce||Pt.morphColors!==Pe||Pt.toneMapping!==Me||Pt.morphTargetsCount!==Ze||!!Pt.lightProbeGrid!=b.state.lightProbeGridArray.length>0)&&(oe=!0):(oe=!0,Pt.__version=Q.version);let Rn=Pt.currentProgram;oe===!0&&(Rn=bo(Q,H,$),I&&Q.isNodeMaterial&&I.onUpdateProgram(Q,Rn,Pt));let Yn=!1,bi=!1,ws=!1,pe=Rn.getUniforms(),Ce=Pt.uniforms;if(y.useProgram(Rn.program)&&(Yn=!0,bi=!0,ws=!0),Q.id!==X&&(X=Q.id,bi=!0),Pt.needsLights){let xe=Vf(b.state.lightProbeGridArray,$);Pt.lightProbeGrid!==xe&&(Pt.lightProbeGrid=xe,bi=!0)}if(Yn||Z!==S){y.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),pe.setValue(z,"projectionMatrix",S.projectionMatrix),pe.setValue(z,"viewMatrix",S.matrixWorldInverse);let wi=pe['map'].cameraPosition;wi!==void 0&&wi.setValue(z,_t.setFromMatrixPosition(S.matrixWorld)),P.logarithmicDepthBuffer&&pe.setValue(z,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&pe.setValue(z,"isOrthographic",S.isOrthographicCamera===!0),Z!==S&&(Z=S,bi=!0,ws=!0)}if(Pt.needsLights&&(tn.state.sunShadowMap.length>0&&pe.setValue(z,"sunShadowMap",tn.state.sunShadowMap,k),tn.state.directionalShadowMap.length>0&&pe.setValue(z,"directionalShadowMap",tn.state.directionalShadowMap,k),tn.state.spotShadowMap.length>0&&pe.setValue(z,"spotShadowMap",tn.state.spotShadowMap,k),tn.state.pointShadowMap.length>0&&pe.setValue(z,"pointShadowMap",tn.state.pointShadowMap,k)),$.isSkinnedMesh){pe.setOptional(z,$,"bindMatrix"),pe.setOptional(z,$,"bindMatrixInverse");let xe=$.skeleton;xe&&(xe.boneTexture===null&&xe.computeBoneTexture(),pe.setValue(z,"boneTexture",xe.boneTexture,k))}$.isBatchedMesh&&(pe.setOptional(z,$,"batchingTexture"),pe.setValue(z,"batchingTexture",$._matricesTexture,k),pe.setOptional(z,$,"batchingIdTexture"),pe.setValue(z,"batchingIdTexture",$._indirectTexture,k),pe.setOptional(z,$,"batchingColorTexture"),$._colorsTexture!==null&&pe.setValue(z,"batchingColorTexture",$._colorsTexture,k));let Ti=nt.morphAttributes;if((Ti.position!==void 0||Ti.normal!==void 0||Ti.color!==void 0)&&V.update($,nt,Rn),(bi||Pt.receiveShadow!==$.receiveShadow)&&(Pt.receiveShadow=$.receiveShadow,pe.setValue(z,"receiveShadow",$.receiveShadow)),(Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial)&&Q.envMap===null&&H.environment!==null&&(Ce.envMapIntensity.value=H.environmentIntensity),Ce.dfgLUT!==void 0&&(Ce.dfgLUT.value=ly()),bi){if(pe.setValue(z,"toneMappingExposure",C.toneMappingExposure),Pt.needsLights&&Hf(Ce,ws),At&&Q.fog===!0&&ft.refreshFogUniforms(Ce,At),ft.refreshMaterialUniforms(Ce,Q,ot,tt,b.state.transmissionRenderTarget[S.id]),Pt.needsLights&&Pt.lightProbeGrid){let xe=Pt.lightProbeGrid;Ce.probesSH.value=xe.texture,Ce.probesMin.value.copy(xe.boundingBox.min),Ce.probesMax.value.copy(xe.boundingBox.max),Ce.probesResolution.value.copy(xe.resolution)}hr.upload(z,jh(Pt),Ce,k)}if(Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(hr.upload(z,jh(Pt),Ce,k),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&pe.setValue(z,"center",$.center),pe.setValue(z,"modelViewMatrix",$.modelViewMatrix),pe.setValue(z,"normalMatrix",$.normalMatrix),pe.setValue(z,"modelMatrix",$.matrixWorld),Q.uniformsGroups!==void 0){let xe=Q.uniformsGroups;for(let wi=0,Es=xe.length;wi<Es;wi++){let tu=xe[wi];ht.update(tu,Rn),ht.bind(tu,Rn)}}return Rn}function Hf(S,H){S.ambientLightColor.needsUpdate=H,S.lightProbe.needsUpdate=H,S.sunLights.needsUpdate=H,S.sunLightShadows.needsUpdate=H,S.directionalLights.needsUpdate=H,S.directionalLightShadows.needsUpdate=H,S.pointLights.needsUpdate=H,S.pointLightShadows.needsUpdate=H,S.spotLights.needsUpdate=H,S.spotLightShadows.needsUpdate=H,S.rectAreaLights.needsUpdate=H,S.hemisphereLights.needsUpdate=H}function Wf(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return q},this.setRenderTargetTextures=function(S,H,nt){let Q=F.get(S);Q.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),F.get(S.texture).__webglTexture=H,F.get(S.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:nt,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,H){let nt=F.get(S);nt.__webglFramebuffer=H,nt.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(S,H=0,nt=0){q=S,G=H,W=nt;let Q=null,$=!1,At=!1;if(S){let Et=F.get(S);if(Et.__useDefaultFramebuffer!==void 0){y.bindFramebuffer(z.FRAMEBUFFER,Et.__webglFramebuffer),J.copy(S.viewport),Mt.copy(S.scissor),yt=S.scissorTest,y.viewport(J),y.scissor(Mt),y.setScissorTest(yt),X=-1;return}else if(Et.__webglFramebuffer===void 0)k.setupRenderTarget(S);else if(Et.__hasExternalTextures)k.rebindTextures(S,F.get(S.texture).__webglTexture,F.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let $t=S.depthTexture;if(Et.__boundDepthTexture!==$t){if($t!==null&&F.has($t)&&(S.width!==$t.image.width||S.height!==$t.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");k.setupDepthRenderbuffer(S)}}let Nt=S.texture;(Nt.isData3DTexture||Nt.isDataArrayTexture||Nt.isCompressedArrayTexture)&&(At=!0);let Bt=F.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Bt[H])?Q=Bt[H][nt]:Q=Bt[H],$=!0):S.samples>0&&k.useMultisampledRTT(S)===!1?Q=F.get(S).__webglMultisampledFramebuffer:Array.isArray(Bt)?Q=Bt[nt]:Q=Bt,J.copy(S.viewport),Mt.copy(S.scissor),yt=S.scissorTest}else J.copy(vt).multiplyScalar(ot).floor(),Mt.copy(Lt).multiplyScalar(ot).floor(),yt=Gt;if(nt!==0&&(Q=N),y.bindFramebuffer(z.FRAMEBUFFER,Q)&&y.drawBuffers(S,Q),y.viewport(J),y.scissor(Mt),y.setScissorTest(yt),$){let Et=F.get(S.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+H,Et.__webglTexture,nt)}else if(At){let Et=H;for(let Nt=0;Nt<S.textures.length;Nt++){let Bt=F.get(S.textures[Nt]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Nt,Bt.__webglTexture,nt,Et)}}else if(S!==null&&nt!==0){let Et=F.get(S.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Et.__webglTexture,nt)}X=-1};function $h(S){let H=F.get(S);return(H.__readFormat!==S.format||H.__readType!==S.type)&&(H.__readFormat=S.format,H.__readType=S.type,H.__formatReadable=P.textureFormatReadable(S.format),H.__typeReadable=P.textureTypeReadable(S.type)),H}this.readRenderTargetPixels=function(S,H,nt,Q,$,At,Dt,Et=0){if(!(S&&S.isWebGLRenderTarget)){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Nt=F.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Dt!==void 0&&(Nt=Nt[Dt]),Nt){y.bindFramebuffer(z.FRAMEBUFFER,Nt);try{let Bt=S.textures[Et],$t=Bt.format,ne=Bt.type;S.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Et);let Ut=$h(Bt);if(Ut.__formatReadable===!1){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ut.__typeReadable===!1){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=S.width-Q&&nt>=0&&nt<=S.height-$&&z.readPixels(H,nt,Q,$,St.convert($t),St.convert(ne),At)}finally{let Bt=q!==null?F.get(q).__webglFramebuffer:null;y.bindFramebuffer(z.FRAMEBUFFER,Bt)}}},this.readRenderTargetPixelsAsync=async function(S,H,nt,Q,$,At,Dt,Et=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Nt=F.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Dt!==void 0&&(Nt=Nt[Dt]),Nt)if(H>=0&&H<=S.width-Q&&nt>=0&&nt<=S.height-$){y.bindFramebuffer(z.FRAMEBUFFER,Nt);let Bt=S.textures[Et],$t=Bt.format,ne=Bt.type;S.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Et);let Ut=$h(Bt);if(Ut.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ut.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ce=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,ce),z.bufferData(z.PIXEL_PACK_BUFFER,At.byteLength,z.STREAM_READ),z.readPixels(H,nt,Q,$,St.convert($t),St.convert(ne),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null);let Pe=q!==null?F.get(q).__webglFramebuffer:null;y.bindFramebuffer(z.FRAMEBUFFER,Pe);let Me=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await _d(z,Me,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,ce),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,At),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(ce),z.deleteSync(Me),At}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,H=null,nt=0){let Q=Math.pow(2,-nt),$=Math.floor(S.image.width*Q),At=Math.floor(S.image.height*Q),Dt=H!==null?H.x:0,Et=H!==null?H.y:0;k.setTexture2D(S,0),z.copyTexSubImage2D(z.TEXTURE_2D,nt,0,0,Dt,Et,$,At),y.unbindTexture()},this.copyTextureToTexture=function(S,H,nt=null,Q=null,$=0,At=0){let Dt,Et,Nt,Bt,$t,ne,Ut,ce,Pe,Me=S.isCompressedTexture?S.mipmaps[At]:S.image;if(nt!==null)Dt=nt.max.x-nt.min.x,Et=nt.max.y-nt.min.y,Nt=nt.isBox3?nt.max.z-nt.min.z:1,Bt=nt.min.x,$t=nt.min.y,ne=nt.isBox3?nt.min.z:0;else{let Ce=Math.pow(2,-$);Dt=Math.floor(Me.width*Ce),Et=Math.floor(Me.height*Ce),S.isDataArrayTexture?Nt=Me.depth:S.isData3DTexture?Nt=Math.floor(Me.depth*Ce):Nt=1,Bt=0,$t=0,ne=0}Q!==null?(Ut=Q.x,ce=Q.y,Pe=Q.z):(Ut=0,ce=0,Pe=0);let me=St.convert(H.format),Ze=St.convert(H.type),Pt;H.isData3DTexture?(k.setTexture3D(H,0),Pt=z.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(k.setTexture2DArray(H,0),Pt=z.TEXTURE_2D_ARRAY):(k.setTexture2D(H,0),Pt=z.TEXTURE_2D),y.activeTexture(z.TEXTURE0),y.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,H.flipY),y.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),y.pixelStorei(z.UNPACK_ALIGNMENT,H.unpackAlignment);let tn=y.getParameter(z.UNPACK_ROW_LENGTH),oe=y.getParameter(z.UNPACK_IMAGE_HEIGHT),Rn=y.getParameter(z.UNPACK_SKIP_PIXELS),Yn=y.getParameter(z.UNPACK_SKIP_ROWS),bi=y.getParameter(z.UNPACK_SKIP_IMAGES);y.pixelStorei(z.UNPACK_ROW_LENGTH,Me.width),y.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Me.height),y.pixelStorei(z.UNPACK_SKIP_PIXELS,Bt),y.pixelStorei(z.UNPACK_SKIP_ROWS,$t),y.pixelStorei(z.UNPACK_SKIP_IMAGES,ne);let ws=S.isDataArrayTexture||S.isData3DTexture,pe=H.isDataArrayTexture||H.isData3DTexture;if(S.isDepthTexture){let Ce=F.get(S),Ti=F.get(H),xe=F.get(Ce.__renderTarget),wi=F.get(Ti.__renderTarget);y.bindFramebuffer(z.READ_FRAMEBUFFER,xe.__webglFramebuffer),y.bindFramebuffer(z.DRAW_FRAMEBUFFER,wi.__webglFramebuffer);for(let Es=0;Es<Nt;Es++)ws&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,F.get(S).__webglTexture,$,ne+Es),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,F.get(H).__webglTexture,At,Pe+Es)),z.blitFramebuffer(Bt,$t,Dt,Et,Ut,ce,Dt,Et,z.DEPTH_BUFFER_BIT,z.NEAREST);y.bindFramebuffer(z.READ_FRAMEBUFFER,null),y.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if($!==0||S.isRenderTargetTexture||F.has(S)){let Ce=F.get(S),Ti=F.get(H);y.bindFramebuffer(z.READ_FRAMEBUFFER,R),y.bindFramebuffer(z.DRAW_FRAMEBUFFER,O);for(let xe=0;xe<Nt;xe++)ws?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ce.__webglTexture,$,ne+xe):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Ce.__webglTexture,$),pe?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ti.__webglTexture,At,Pe+xe):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Ti.__webglTexture,At),$!==0?z.blitFramebuffer(Bt,$t,Dt,Et,Ut,ce,Dt,Et,z.COLOR_BUFFER_BIT,z.NEAREST):pe?z.copyTexSubImage3D(Pt,At,Ut,ce,Pe+xe,Bt,$t,Dt,Et):z.copyTexSubImage2D(Pt,At,Ut,ce,Bt,$t,Dt,Et);y.bindFramebuffer(z.READ_FRAMEBUFFER,null),y.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else pe?S.isDataTexture||S.isData3DTexture?z.texSubImage3D(Pt,At,Ut,ce,Pe,Dt,Et,Nt,me,Ze,Me.data):H.isCompressedArrayTexture?z.compressedTexSubImage3D(Pt,At,Ut,ce,Pe,Dt,Et,Nt,me,Me.data):z.texSubImage3D(Pt,At,Ut,ce,Pe,Dt,Et,Nt,me,Ze,Me):S.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,At,Ut,ce,Dt,Et,me,Ze,Me.data):S.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,At,Ut,ce,Me.width,Me.height,me,Me.data):z.texSubImage2D(z.TEXTURE_2D,At,Ut,ce,Dt,Et,me,Ze,Me);y.pixelStorei(z.UNPACK_ROW_LENGTH,tn),y.pixelStorei(z.UNPACK_IMAGE_HEIGHT,oe),y.pixelStorei(z.UNPACK_SKIP_PIXELS,Rn),y.pixelStorei(z.UNPACK_SKIP_ROWS,Yn),y.pixelStorei(z.UNPACK_SKIP_IMAGES,bi),At===0&&H.generateMipmaps&&z.generateMipmap(Pt),y.unbindTexture()},this.initRenderTarget=function(S){F.get(S).__webglFramebuffer===void 0&&k.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?k.setTextureCube(S,0):S.isData3DTexture?k.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?k.setTexture2DArray(S,0):k.setTexture2D(S,0),y.unbindTexture()},this.resetState=function(){G=0,W=0,q=null,y.reset(),Ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ie._getDrawingBufferColorSpace(t),e.unpackColorSpace=ie._getUnpackColorSpace()}};function ef(i,t){let{white:e,ivory:n,red:s,black:r,steel:o,chrome:a,rubber:c,gold:l,lens:h,glow:d}=t,u=Math.PI,f=2*u,m=(...E)=>new D(...E),x=m(1,0,0),g=m(0,0,1),p=E=>(E=Math.min(1,Math.max(0,E)),E*E*(3-2*E)),T=new Map,A=(E,F)=>(T.has(E)||T.set(E,F()),T.get(E));function v(E,F,k,j=0,et=0,Y=0){return k.name=F,k.position.set(j,et,Y),E.add(k),k}let M=(E,F,...k)=>v(E,F,new Ee,...k),b=(E,F,k,j,...et)=>v(E,F,new ye(k,j),...et);function L(E,F,k,j,et,Y,K,lt,ft,it=0){let st=b(E,F,A("box",()=>new ke),k,j,et,Y);return st.scale.set(K,lt,ft),st.rotation.z=it,st}function _(E,F,k,j,et,Y,K,lt=K,ft=K,it=16){let st=A("sphere"+it,()=>new bn(1,it,Math.max(6,it*.625|0))),mt=b(E,F,st,k,j,et,Y);return mt.scale.set(K,lt,ft),mt}function w(E,F,k,j,et=0,Y=0,K=0,lt=48,ft=0,it=f){let st=A("spin"+[lt,ft,it,...j],()=>{let mt=new hs(j['map'](Tt=>new dt(...Tt)),lt,ft,it).rotateX(u/2);if(j.some(Tt=>Tt[0]===0)){let Tt=mt.index.array,Yt=mt.attributes.position,V=[],xt=rt=>Math.hypot(Yt.getX(rt),Yt.getY(rt))<1e-7;for(let rt=0;rt<Tt.length;rt+=3)xt(Tt[rt])+xt(Tt[rt+1])+xt(Tt[rt+2])<2&&V.push(Tt[rt],Tt[rt+1],Tt[rt+2]);mt.setIndex(V)}return mt});return b(E,F,st,k,et,Y,K)}function C(E,F,k,j,et,Y,K,lt,ft=32){let it=A("disk"+ft,()=>new sn(1,1,1,ft).rotateX(u/2)),st=b(E,F,it,k,Y,K,lt);return st.scale.set(j,j,et),st}function U(E,F,k,j,et,Y,K=0,lt=0,ft=0,it=48){let st=Math.min(.32,Y*.24,(et-j)*.28),mt=Y/2;return w(E,F,k,[[j,-mt+st],[j+st,-mt],[et-st,-mt],[et,-mt+st],[et,mt-st],[et-st,mt],[j+st,mt],[j,mt-st],[j,-mt+st]],K,lt,ft,it)}function I(E,F,k,j,et,Y,K=8){let lt=m(...et),ft=m(...Y),it=lt.clone().lerp(ft,.5),st=ft.sub(lt),mt=C(E,F,k,j,st.length(),it.x,it.y,it.z,K);return mt.quaternion.setFromUnitVectors(g,st.normalize()),mt}function N(E,F,k,j,et,Y=12,K=7){let lt=new Ln(et['map'](ft=>m(...ft)));return b(E,F,new fi(lt,Y,j,K,!1),k)}function R(E,F,k,j,et,Y,K=.25,lt=null){let ft=new Di(j['map'](([st,mt])=>new dt(st,mt)));lt&&ft.holes.push(new jn(lt['map'](([st,mt])=>new dt(st,mt))));let it=new cs(ft,{depth:Y,bevelEnabled:K>0,bevelThickness:K,bevelSize:K,bevelSegments:2,curveSegments:2});return b(E,F,it,k,0,0,et)}function O(E,F,k,j,et=32){let Y=[],K=[];for(let it=0;it<j.length;it++){let[st,mt,Tt,Yt]=j[it];for(let V=0;V<et;V++){let xt=f*V/et;if(Y.push(st,mt+Tt*Math.cos(xt),Yt*Math.sin(xt)),it){let rt=(it-1)*et+V,St=(it-1)*et+(V+1)%et;K.push(rt,St,St+et,rt,St+et,rt+et)}}}let lt=(j.length-1)*et;for(let it=1;it<et-1;it++)K.push(0,it+1,it,lt,lt+it,lt+it+1);let ft=new se;return ft.setAttribute("position",new kt(Y,3)),ft.setIndex(K),ft.computeVertexNormals(),b(E,F,ft,k)}let G=M(i,"01 \xB7 Neck yaw bearing",44,73,0),W=M(G,"CM4 \xB7 Optical head",-44,-73,0),q=M(W,"01A \xB7 Cranium and sweep drive"),X=M(W,"01B \xB7 Crown chassis"),Z=M(W,"02A \xB7 Lower jaw hinge",70,51,0),J=M(Z,"Enamel strike ramp",-70,-51,0),Mt=[],yt=[],It=new hn({name:"Head \xB7 lacquered carbon",color:3749690,metalness:.44,roughness:.34}),Rt=new hn({name:"Optics \xB7 anodized copper",color:9519398,metalness:.61,roughness:.28}),Xt=new hn({name:"Casque \xB7 smoked inspection glass",color:10200235,metalness:.21,roughness:.14,transparent:!0,opacity:.3,depthWrite:!1}),tt=new In({name:"Optics \xB7 softbox reflection",color:16776436,toneMapped:!1}),ot=new hn({name:"Optics \xB7 amber photodiode",color:16229190,emissive:14179592,emissiveIntensity:.7,metalness:.13,roughness:.28}),gt=M(q,"Yaw clutch",44,73,0);gt.rotation.y=u/2,C(gt,"Rotary joint",c,18.1,15,0,0,-2);for(let E=0;E<5;E++)U(gt,"Bearing race",E===2?s:o,16.1,18.85,1.1,0,0,-7+E*2.8);O(q,"Occipital cowl",n,[[41,73,13,13],[43,74,18,17],[48,74,20,19],[49,74,20,18]]),O(q,"Brow saddle",e,[[49,86,4,15],[58,92.5,3.7,17],[72,95.8,3.2,19],[85,92.1,3.98,18],[97,80,4.5,15],[104,78,2,10]]),w(q,"Feed race",It,[[21.72,-12],[22.88,-12],[22.88,12],[21.72,12],[21.72,-12]],71,71.17,0,66,.83,f-.83),O(J,"Articulated underbeak",n,[[62,51,1.46,12],[67,48,1.65,15],[74,45.7,1.93,16],[83,42.34,1.09,16],[91,42.1,1,15.6],[99,43.53,1.31,13.2],[104,45.78,1.74,11],[108,48.05,2.41,9],[110,51.35,1.28,6]]);for(let E of[1,-1]){let F=E>0?"R":"L";C(q,"Jaw spindle "+F,r,3.8,3.5,70,51,E*16),C(q,"Jaw hub "+F,s,2.4,3.8,70,51,E*16);let k=E>0?11.86:-15.02;R(J,"Jaw sidewall",n,[[64,52],[73,55],[104,54.1],[105,50.9],[98,44],[91,42.6],[82,43.47],[70,47]],k,3.16,.28),R(q,"Cassette guide",It,[[48,67],[62,49],[87,48],[92,67],[91,86],[72,95],[51,88]],k,3.16,.24);for(let j=0;j<4;j++)C(J,"Jaw anchor",r,.46,.65,77+j*7,48-(j===0?0:.15),E*15.36,8)}O(J,"Chin return",n,[[102.6,49.9,2.85,11],[104.45,50.62,3.14,10.7],[107.8,51.39,2.93,9.1],[109.91,52.24,1.89,6.5],[110.22,52.8,.64,5.2]]);let bt=M(q,"Triangulation \xB7 axial rangefinder",90,68.96,0);bt.rotation.y=u/2,w(bt,"Scanner shell",e,[[0,3.6],[14.95,3.6],[15.81,4.17],[15.7,8],[14.5,16.8],[13.9,18],[12,18.7],[11,18.4],[10.7,16.8],[0,16.8]]),U(bt,"Nose seam",r,14.8,15.97,.62,0,0,6.2),U(bt,"Retaining collet",o,9.2,12.2,2.7,0,0,18.55),U(bt,"Lidar seal",s,9.25,10.13,1.07,0,0,19.82),C(bt,"Receiver tray",c,9.3,1.8,0,0,18.5,48),_(bt,"Range lens",h,0,0,19.1,8.45,8.45,2.38,40),C(bt,"Lidar emitter",ot,.77,.18,0,0,21.46,20),U(bt,"Lens shim",It,7.64,8.27,.33,0,0,20.21,64),_(bt,"Range catchlight",tt,3.9,3.2,21.12,.25,.22,.1,8),N(bt,"Arc reflection",tt,.098,[[-3,5,20.91],[-2.35,4.4,21.09],[-1.86,3.06,21.3],[-1.71,2.36,21.37]],8,5),L(bt,"Sight mark",s,0,15.32,11,1,.56,5);for(let E of[1,-1]){let F=M(q,"Brow fairing "+(E>0?"R":"L")),k=E>0?14.5:-17.7;R(F,"Bridge vanes",e,[[85,79],[88,81],[104,74],[111,70],[106,71],[92,76]],k,3.2,.19),L(F,"Vane seal",r,99.5,75.12,E*17.99,22.5,.43,.41,-.378),L(F,"Alignment stripe",s,101.44,74.98,E*18.04,7.43,1.22,.55,-.39),R(F,"Lower cheek",n,[[88,57],[91,60],[105,57.5],[101,56],[92,55]],k,3.2,.21),L(F,"Guide pin",s,102,58.03,E*17.95,1.31,1.31,1.1);for(let j=0;j<4;j++)L(F,"Heat outlet",r,98.03+j*1.87,72.7-j*.61,E*(15.5-j*.19),.89,4.3,.9,-.53);for(let[j,et,Y]of[[93.9,75.7,18],[98.9,74,18],[97.6,63,15.5],[99.5,61,14.3],[95,57.2,18]])C(F,"M1 rivet",r,.56,.55,j,et,E*Y,8)}let vt=[[41.7,90.5],[41.5,108.8],[43.5,124],[46.6,129.5],[50.8,129.2],[93.6,87.7],[91.3,84.7],[73,89.6],[58.8,86.2]],Lt=[[44.5,93.7],[44.9,110.6],[51.3,122.05],[79.2,95.55],[69.7,94.3],[58.4,91.2]],Gt=M(X,"Casque \xB7 bus cradle");R(Gt,"Dorsal spillway",It,[[42.4,90.1],[44,126.8],[48.4,129.8],[99.6,80.3],[94,79.6],[75.3,93.87],[42.5,91.05]],-6.6,13.2,.25),R(Gt,"Hinge spine",e,[[41,90],[40.7,112],[42,124.36],[44.6,129.5],[47.2,131.2],[50.8,130.3],[47.6,122.4],[45.6,111],[45,91]],-9.64,19.28,.48),R(Gt,"Top rail",e,[[47.2,131.05],[50.1,131.06],[58.5,124.3],[88.85,96.32],[96.6,87.7],[100.6,81.58],[96.5,79.2],[90,84.2],[49,124.7]],-9.64,19.28,.4);let at=[];for(let E=0;E<5;E++){let F=[54,64,74,84,93][E],k=[127.9,118.95,109.72,100.48,91.38][E],j=[-.67,-.748,-.748,-.748,-.873][E],et=M(X,"Casque guard "+(E+1),F,k,0);et.rotation.z=j,at.push({tile:et,x:F,y:k,a:j}),L(et,"Ceramic shield",e,0,-.98,0,E===4?11.4:13.18,3.01,19.85);let Y=E===4?[.3]:[-2.6,2.6];for(let K of Y)L(et,"Red heat sink",s,K,.88,0,4.08,.78,6.9);for(let K of[-1,1])for(let lt of[-4.39,4.39]){let ft=C(et,"Socket button",r,.48,.55,lt,.78,K*7.68,8);ft.rotation.x=-u/2}}for(let[E,[F,k,j]]of[[53,100,6.6],[56.2,111.8,5.3],[65,101.4,5.1]].entries()){C(Gt,"Encoder "+E,c,j,13.95,F,k,0,24);for(let et of[1,-1]){U(Gt,"Servo seal",s,j*.786,j,.87,F,k,et*7.3,24),C(Gt,"Stepper flange",o,j*.56,1.32,F,k,et*7.2,10),C(Gt,"Spindle",r,1.26,1.68,F,k,et*7.48,8);for(let Y=0;Y<3;Y++)C(Gt,"Index stud",a,.39,.5,F+Math.cos(Y*f/3)*j*.395,k+Math.sin(Y*f/3)*j*.395,et*7.9,6)}}for(let E of[1,-1]){let F=E>0?"R":"L",k=M(X,"Hatch "+F,43,99,E*9.81);yt.push({p:k,d:E});let j=M(k,"Exoskeleton "+F,-43,-99,0);R(j,"Side rail",e,vt,-1.08,2.16,.32,Lt),R(j,"Smoked window",Xt,Lt,-.22,.44,.03);for(let et=0;et<Lt.length;et++){let Y=Lt[et],K=Lt[(et+1)%Lt.length];I(j,"Window seal",It,.55,[...Y,E*1.21],[...K,E*1.21])}for(let[et,Y]of[[43.58,96.1],[43.6,106],[44.8,114],[45.5,120.8],[48,126],[51,124.5],[56.2,119.65],[61,115.43],[66,110.7],[71,105.6],[76,100.73],[81,95.88],[85,91.6],[49,90.8],[53,90.12]])C(j,"Fastener",r,.48,.64,et,Y,E*1.32,8);for(let et of[99,114])I(j,"Recessed hinge",o,1.1,[42.1,et-3,E*1.31],[42.1,et+3,E*1.31]);N(Gt,"Encoder ribbon",s,.68,[[46.3,94,E*8.36],[46.8,100,E*8.53],[51.2,107.7,E*8.56],[52.8,114.4,E*8.66],[54,117,E*8.1]]),N(Gt,"Signal loom",r,.81,[[55,91,E*8.42],[53,99,E*8.31],[60,105,E*8.5],[70,99.7,E*8.2]]),N(Gt,"Power rail",s,.5,[[69.9,95,E*8.45],[60.9,99,E*8.45],[59.6,103,E*8.55],[63.3,107,E*8.55]])}for(let E of[1,-1]){let F=E>0?"R":"L",k=M(W,"01C \xB7 Turret socket "+F,73,72,20.45*E);E<0&&(k.rotation.y=u);let j=M(k,"Lower cradle"),et=M(k,"Brow release");C(k,"Bearing backplate",It,24.7,6.7,0,0,-2.1,64),U(k,"Chassis perimeter",n,21.9,25.5,6.09,0,0,-1.38,64),U(k,"Rubber seam",r,22.1,26.25,.92,0,0,1.57,64),U(k,"Race",o,13.8,19.4,2.58,0,0,1.93,64),U(k,"Bearing track",c,12.64,15.52,1.63,0,0,3.27);for(let it=0;it<16;it++){let st=f*(it+.23)/16,mt=16.4*Math.cos(st),Tt=16.4*Math.sin(st);C(k,"Roller",it%3===1?s:It,1.94,2.65,mt,Tt,4.1,10),C(k,"Roller spindle",it%3===1?r:o,.56,1.04,mt,Tt,5.09,8)}for(let it of[1,-1]){let st=it===1?et:j;w(st,"Split turret cowl",e,[[18.2,2.07],[25.6,2.06],[26.04,2.49],[26.03,3.65],[25.25,5.61],[23.89,6.85],[21.34,7.54],[20.34,7.58],[19.05,7.02],[18.28,6.31],[18.06,5.08],[18.2,2.07]],0,0,0,44,it*u/2+.006,u-.012),w(st,"Lip trim",n,[[18.14,3.29],[18.19,5.82],[17.59,5.5],[17.49,3.29],[18.14,3.29]],0,0,0,36,it*u/2+.006,u-.012);for(let Tt=0;Tt<9;Tt++){let Yt=(Tt+.5)*u/9,V=Math.cos(Yt)*23.59,xt=Math.sin(Yt)*23.59*it;C(st,"Recessed M1",r,.533,1.05,V,xt,6.77,10)}let mt=it>0?-1:1;L(st,"Cardinal tab",s,E*mt*2,it*25.1,5.78,2.82,1.56,2.15,.078*mt)}for(let it of[-1,0,1]){let st=-E*(25.04-1.26*Math.abs(it));I(k,"Suspension pin",a,.53,[st,it*8,-5],[st,it*8,9]),C(k,"Cap",r,.9,1.38,st,it*8,9.05,8)}let Y=M(W,"Gimbal "+F,106,101,E*16);Y.userData.part="eye"+F,Y.scale.setScalar(.52),_(Y,"Socket",It,0,0,0,14.1),I(q,"Turret pillar",o,3.44,[98,81,14*E],[106,95,16*E],24),I(q,"Cable boot",r,4.12,[104,90,16*E],[106,95,16*E],24),U(q,"Bearing insert",l,2,5,1.3,106,93,16*E,32).rotation.x=u/2;let K=M(Y,"Turret "+F);w(K,"White optical turret",e,[[0,-10],[8,-9.4],[11.65,-6.45],[13.2,-3.12],[13.61,1.34],[13.36,8.4],[13,11.5],[12.66,13.46],[11.98,14.21],[11.2,15],[9.84,15],[8.72,14.55],[8.41,11.88],[8.41,6],[0,5.99]],0,0,0,64),U(K,"Traverse seam",It,11.93,13.26,.85,0,0,10.6),U(K,"Thread seat",o,7.61,9.51,3,0,0,12.6),C(K,"Receiver dark",c,7.82,4.37,0,0,9.71),C(K,"Signal contact",l,1.6,.75,0,0,12.07,16);for(let it=0;it<12;it++){let st=f*(it+.5)/12,mt=Math.cos(st),Tt=Math.sin(st);C(K,"Optic screw",r,.432,1.26,11.4*mt,11.4*Tt,14.38,8),it%3===0&&L(K,"Index mark",s,13.52*mt,13.52*Tt,4.78,.45,1.42,2.8,st)}let lt=Array.from({length:4},(it,st)=>M(K,["01 \xB7 Lockring","02 \xB7 Ferrule","03 \xB7 Focusing ring","04 \xB7 Front element"][st]));U(lt[0],"Safety orange retainer",s,8.46,11.12,2.72,0,0,15.41,64),U(lt[1],"Axial spacer",a,8.53,10.65,1.08,0,0,17.03,64),U(lt[2],"Lens barrel",It,8.16,10.57,2.99,0,0,18.45,64),U(lt[2],"Front bevel",o,8.25,9.92,.78,0,0,19.82,64),U(lt[2],"Filter gasket",c,8.24,9.35,.33,0,0,20.2,64),U(lt[2],"Filter retaining wire",a,9.32,9.47,.19,0,0,20.22,64);for(let it=0;it<6;it++){let st=it*f/6+.27;L(lt[2],"Spanner socket",r,9.77*Math.cos(st),9.77*Math.sin(st),20.19,.43,.86,.19,st)}let ft=lt[3];_(ft,"Black objective",h,0,0,18.85,8.47,8.47,3.98,44),w(ft,"Copper iris",Rt,[[3.41,22.4],[4.55,22.02],[4.32,22.39],[3.49,22.62],[3.41,22.4]],0,0,0,56),C(ft,"Pupil",h,3.25,.52,0,0,22.7),U(ft,"Iris retaining ring",It,3.05,3.28,.22,0,0,22.96,48),C(ft,"Amber sensor",ot,.93,.38,0,0,22.98,24),N(ft,"Edge glint",tt,.094,[[-6.4*E,3.24,21.12],[-6.82*E,1.97,21.11],[-7.02*E,.21,21.12],[-6.86*E,-1.44,21.17]],10,6),_(ft,"Iris reflection",tt,2.93*E,-1.02,23.09,.23,.22,.14,10),L(ft,"Large reflection",tt,-E*2.75,5.92,21.49,1.97,.87,.17,-.14*E),L(ft,"Small reflection",tt,E*4.72,3.85,21.8,.74,.69,.1,.06*E),_(ft,"Catchlight",tt,E*3.21,1.21,22.64,.227,.225,.16,8),Mt.push({d:E,aim:Y,carriage:K,lower:j,upper:et,stack:lt})}let ct=M(W,"Tongue cartridge");ct.userData.part="tongue";let ut=M(ct,"301 \xB7 clock spring",71,71,0),pt=M(ut,"Strip"),_t=[];for(let E=0;E<=300;E++){let F=5*f*E/300,k=5.8+2.8*E/300;_t.push(m(k*Math.cos(F),k*Math.sin(F),0))}let zt=[],Ot=[];_t.forEach((E,F)=>{for(let k of[-5,5])zt.push(E.x,E.y,k);if(F){let k=(F-1)*2;Ot.push(k,k+1,k+2,k+1,k+3,k+2)}});let Ht=new se;Ht.setAttribute("position",new kt(zt,3)),Ht.setIndex(Ot),Ht.computeVertexNormals();let Jt=a.clone();Jt.side=un,b(pt,"301 \xB7 0.30 mm",Ht,Jt),C(ut,"Arbor",o,1.5,23,0,0,0),C(ut,"Boss",l,5.66,12.6,0,0,0),U(ut,"Ratchet",o,2.1,7.4,2.3,0,0,-7.4);for(let E=0;E<20;E++){let F=E*f/20;L(ut,"Tooth",l,7.5*Math.cos(F),7.5*Math.sin(F),-7.4,1.12,1.2,2,F+.3)}let z=M(ct,"Pawl",58,77,-7.4);R(z,"Sear",s,[[-1,-1],[2,-1],[6,-4],[7,-3],[6,0],[-.7,2]],-1,2,.14),C(z,"Pawl \xD83",r,1.5,3.8,0,0,0),C(ut,"Reel",c,8,4.7,0,0,8.4);for(let E of[6.5,10.6])U(ut,"Flange",l,5.8,9,.72,0,0,E);for(let E of[-1,1]){let F=M(q,"Winch bezel "+E,73,72,23*E);E<0&&(F.rotation.y=u),C(F,"Servo face",It,13.55,1.02,0,0,0),U(F,"Service seal",s,10.1,11.43,1.12,0,0,.75),U(F,"Rotor",o,4.6,8.5,2.3,0,0,1.21,16),C(F,"Spindle",l,2.45,1.76,0,0,1.5,10);for(let k=0;k<8;k++)C(F,"M1",r,.61,1.61,6.3*Math.cos(k*f/8),6.3*Math.sin(k*f/8),1.95,6);I(ct,"Rail 6061",a,1.4,[79,53,7.6*E],[110,53,7.6*E],18),L(ct,"Guide shoe",l,98,53,7.6*E,6,3.6,3.6)}N(ct,"Lead",c,.42,[[79,71,8.4],[81,64,8.4],[79,56,6.4],[82,53,3.2]]);let ae=L(ct,"TPU \xB7 4 \xD7 0.5",s,95,53,0,30,.5,4),ee=L(ct,"Rewind line",a,95,53,3.2,30,.65,.65),P=M(ct,"Silicone tip",112,53,0);P.userData.part="tongue",P.rotation.y=u/2,_(P,"Silicone pad",s,0,0,0,4.6,4.6,3.1,26),U(P,"Rim",n,3.68,4.59,.84,0,0,.6),U(P,"Suction lip",s,2.1,3.84,.95,0,0,2.45),C(P,"Force coupler",o,3.28,2.48,0,0,-2.97);function y(E){let F=E.explode/100,k=E.fk;G.position.set(44,73,0).add(k.head),X.position.set(5*F,46*F,0);for(let{p:j,d:et}of yt)j.rotation.y=-et*.66*F,j.position.z=et*(9.81+4.65*F);for(let{tile:j,x:et,y:Y,a:K}of at)j.position.set(et-Math.sin(K)*5.16*F,Y+Math.cos(K)*5.16*F,0);for(let{aim:j,d:et,carriage:Y,lower:K,upper:lt,stack:ft}of Mt){let it=k.eyes.find(st=>st.sign===et);j.rotation.set(-Math.asin(it.dir.y),Math.atan2(it.dir.x,it.dir.z),0,"YXZ"),K.position.set(0,-7.6*F,10.8*F),lt.position.set(-1.64*et*F,7.56*F,14*F),lt.rotation.x=.365*F,Y.position.z=18*F;for(let st=0;st<4;st++)ft[st].position.z=[4,14,25,38][st]*F,ft[st].rotation.z=et*(.76+st*.37)*Math.PI*F}Z.rotation.z=-.21-.18*Math.min(1,E.tongue/15)-.28*F,Z.position.y=51-3.41*F,bt.position.y=74.3,ut.rotation.z=(E.preload-Math.min(E.preload,E.tongue))/8,z.rotation.z=Math.min(1,E.tongue/7)*.67,pt.scale.z=E.k/300,P.position.x=112+E.tongue,P.scale.setScalar(Math.cbrt(E.mass/4));for(let j of[ae,ee])j.position.x=97+E.tongue/2,j.scale.x=30+E.tongue}return y}function nf(i,t){let e=Math.PI/180,n=Math.PI*2,s=new Map,{white:r,ivory:o,black:a,steel:c,chrome:l,red:h,rubber:d}=t,u=(I,N)=>(s.has(I)||s.set(I,N()),s.get(I)),f=(I,N,R=0,O=0,G=0)=>{let W=new Ee;return W.name=N,W.position.set(R,O,G),I.add(W),W},m=(I,N,R,O,G=0,W=0,q=0,X="y")=>{let Z=new ye(R,O);return Z.name=N,Z.position.set(G,W,q),X==="z"&&(Z.rotation.x=Math.PI/2),X==="x"&&(Z.rotation.z=-Math.PI/2),Z.castShadow=Z.receiveShadow=!0,I.add(Z),Z},x=(I,N,R,O,G,W,q,X,Z)=>{let J=m(I,N,u("block",()=>new ke),R,O,G,W);return J.scale.set(q,X,Z),J},g=(I,N,R,O,G,W,q)=>{let X=m(I,N,u("sphere",()=>new bn(1,14,10)),R,O,G,W);return X.scale.setScalar(q),X},p=(I,N,R,O,G,W,q,X,Z="y",J=16)=>{let Mt=m(I,N,u("pin"+J,()=>new sn(1,1,1,J)),R,O,G,W,Z);return Mt.scale.set(q,X,q),Mt};function T(I,N=24,R=!1,O=!1){return u(JSON.stringify([I,N,R,O]),()=>{let G=[],W=[],q=[],X=I.length;for(let J=0;J<X;J++){let[Mt,yt]=I[J],It=I[(J+X-1)%X],Rt=I[(J+1)%X],Xt=Math.hypot(Mt-It[0],yt-It[1]),tt=Math.hypot(Rt[0]-Mt,Rt[1]-yt),ot=J||R?1/Xt:0,gt=J<X-1||R?1/tt:0,bt=(Mt-It[0])*ot+(Rt[0]-Mt)*gt,vt=(It[1]-yt)*ot+(yt-Rt[1])*gt,Lt=Math.hypot(bt,vt);for(let Gt=0;Gt<N;Gt++){let at=n*(Gt+.5)/N,ct=Math.cos(at),ut=Math.sin(at);if(G.push(ct*yt,Mt,ut*yt),W.push(ct*bt/Lt,vt/Lt,ut*bt/Lt),J<X-1||R){let pt=J*N+Gt,_t=(J+1)%X*N+Gt,zt=J*N+(Gt+1)%N,Ot=(J+1)%X*N+(Gt+1)%N;q.push(pt,_t,zt,zt,_t,Ot)}}}if(!R)for(let J of[0,1]){let[Mt,yt]=I[J*(X-1)],It=G.length/3;G.push(0,Mt,0),W.push(0,J?1:-1,0);for(let Rt=0;Rt<N;Rt++){let Xt=n*(Rt+.5)/N,tt=It+Rt+1,ot=It+1+(Rt+1)%N;G.push(yt*Math.cos(Xt),Mt,yt*Math.sin(Xt)),W.push(0,J?1:-1,0),q.push(It,J?ot:tt,J?tt:ot)}}let Z=new se;if(Z.setAttribute("position",new kt(G,3)),Z.setAttribute("normal",new kt(W,3)),Z.setIndex(q),O){let J=Z.toNonIndexed();return J.computeVertexNormals(),J}return Z})}let A=u("studs",()=>{let I=new sn(.067,.073,.064,8).rotateX(Math.PI/2),N=[],R=[],O=[];for(let W of[-1,1])for(let q=0;q<6;q++){let X=n*q/6,Z=N.length/3,J=I.clone().translate(.49*Math.cos(X),.49*Math.sin(X),W*.703);N.push(...J.attributes.position.array),R.push(...J.attributes.normal.array);for(let Mt of J.index.array)O.push(Z+Mt)}let G=new se;return G.setAttribute("position",new kt(N,3)),G.setAttribute("normal",new kt(R,3)),G.setIndex(O),G});function v(I,N,R,O,G,W){let q=f(I,N);q.scale.set(R,R,G==="ankle"?R*1.16:R),m(q,"Filleted motor housing",T([[-.61,.81],[-.58,.9],[-.49,.974],[-.37,1],[.37,1],[.49,.974],[.58,.9],[.61,.81]],28),a,0,0,0,"z");let X=T([[-.048,.91],[-.035,.944],[.027,.944],[.055,.91],[.055,.677],[.035,.65],[-.046,.65]],28,!0);for(let Z of[-1,1]){let J=m(q,"Retainer "+Z,X,Z===O?h:d,0,0,Z*.605,"z");J.rotation.x*=Z,p(q,"Faceplate "+Z,a,0,0,Z*.635,.654,.126,"z",24),p(q,"Drive axle "+Z,c,0,0,Z*.708,.187,.07,"z",12)}if(m(q,"Socket screws 2x6",A,c),G!=="hip"&&(p(q,"Index stripe",h,0,0,0,1.012,.276,"z",28),W&&G==="knee"))for(let Z=0;Z<13;Z++){let J=n*Z/13,Mt=x(q,"Gear tooth "+Z,d,Math.cos(J),Math.sin(J),0,.103,.25,.52);Mt.rotation.z=J}return q}function M(I,N,R,O,G,W,q=r,X=10){return m(I,N,T([[0,G-.3],[.32,G],[O-R-.4,W],[O-R,W-.29]],X,!1,!0),q,R,0,0,"x")}function b(I,N){p(I,"Torque spindle",d,N/2,0,0,2.72,N-2,"x"),p(I,"Proximal bush",c,6.25,0,0,3.87,1.36,"x"),p(I,"Distal bush",c,N-5.1,0,0,3.54,1.38,"x");let R=f(I,"Humeral fairing");M(R,"Faceted shell",5.75,N-4.85,5.81,5.05);let O=N-11.9;x(R,"Dorsal seam",a,N/2+.34,4.62,-2.27,O,.165,.3).rotation.z=-.047;for(let G of[-1,1])p(R,"Panel screw A "+G,a,8.1,0,5.48*G,.41,.51,"z",8),p(R,"Panel screw B "+G,a,N-7.1,0,5.02*G,.41,.44,"z",8),p(R,"Deck screw "+G,a,N/2+4*G,5.34-G*.19,0,.45,.48,"y",8);return R}function L(I,N){let R=N*.538;p(I,"Tibial rod",c,N*.5,0,0,1.98,N-2,"x"),p(I,"Seal",a,R,0,0,4.53,3.2,"x",22),p(I,"Scraper",l,R+.99,0,0,4.57,.27,"x",22),M(I,"Tibial shell",4.39,R-1.21,5.75,4.96),M(I,"Piston sleeve",R+1.39,N-4.49,4.29,3.87,o),p(I,"Ankle ferrule",h,N-4.59,0,0,3.8,.9,"x");for(let q of[-1,1])p(I,"Countersunk pin "+q,a,8.75,0,5.14*q,.43,.57,"z",8),p(I,"Shock mount "+q,h,R-3.01,-2.01,4.46*q,1.12,.65,"z",14),p(I,"Cover screw "+q,a,N-7,0,3.78*q,.41,.47,"z",8),x(I,"Piston seam "+q,a,(N+R-3.3)*.5,1.1,3.76*q,N-R-6.9,.26,.21),p(I,"Access bolt "+q,a,11.4,4.91,1.57*q,.41,.48,"y",8);p(I,"Locking pin",a,R+3.14,4.05,0,.41,.45,"y",8),p(I,"Probe",a,N-7.32,3.81,0,.35,.43,"y",8);let O=-5.86;p(I,"Shock barrel",a,10,O,0,1.28,11.2,"x"),p(I,"Damper piston",l,(N+8)/2,O,0,.6,N-18,"x"),p(I,"Lower eye",c,N-6.22,-4.57,0,1.03,4.54),p(I,"Upper eye",a,6.1,-4.79,0,1.26,3.9);let G=N-8.15,W=u("coil"+N,()=>{let q=[];for(let X=0;X<=84;X++){let Z=X/84,J=7*Z*n;q.push(new D(14.8+(G-14.8)*Z,O+1.19*Math.cos(J),1.19*Math.sin(J)))}return new fi(new Ln(q),84,.25,6,!1)});m(I,"Return spring",W,a);for(let q of[14.8,G])p(I,"Spring seat",a,q,O,0,1.59,.63,"x")}let _=[],w=new D(0,1,0),C=new D(1,0,0);for(let I=0;I<4;I++){let N=["FL","FR","HL","HR"][I],R=I%2===0?-1:1,O=f(i,N+" \xB7 IK"),G=f(O,"Upper"),W=f(O,"Tibia");O.userData.part="leg"+N;let q=v(G,"Hip carrier",6.2,R,"hip",I>=2),X=v(W,"Knee",5.68,R,"knee",I>=2);b(G,25.6),L(W,33.8);let Z=f(O,"Ankle");Z.userData.part="claw"+N;let J=v(Z,"Ankle",4.1,R,"ankle",I>=2);p(Z,"Clevis",l,0,-4.3,0,2.3,3.25);let Mt=x(Z,"Sliding rack",c,0,-5,0,5.7,3.1,40),yt=[];for(let It of[-1,1]){let Rt=f(Z,"Opposed toe "+It,0,-5,0),Xt=m(Rt,"24 \xD7 5 \xD7 8",new ke(8,24,5,7,20,1),r,0,-12,0),tt=new In({vertexColors:!0});x(Rt,"Root knuckle",a,0,0,0,8.6,4.85,6),p(Rt,"Actuator ring",h,0,-.28,0,1.93,9.2,"x"),p(Rt,"Pin",c,0,-.28,0,.94,9.7,"x"),x(Rt,"Wear stripe",h,0,-19.95,It*2.45,7.7,1.53,.37);for(let gt of[-1,1])p(Rt,"Countersink",a,gt*2.13,-5,It*2.44,.44,.7,"z",8);x(Rt,"Insert",c,0,-23.4,0,7.9,4.98,4.96);let ot=m(Rt,"Anti-slip silicone",new ke(8,8,2,19,24,1),d,0,-24,-It*3.5);for(let gt=0;gt<5;gt++)x(Rt,"Tread",a,gt*1.39-2.78,-24,-It*4.44,.38,7.88,.16);yt.push({toe:Rt,sign:It,arm:Xt,pad:ot,heat:tt})}_.push({upper:G,shin:W,end:Z,rail:Mt,toes:yt})}function U(I){_.forEach(({upper:N,shin:R,end:O,rail:G,toes:W},q)=>{let{H:X,K:Z,A:J,gap:Mt}=I.fk.legsPose[q];for(let[yt,It,Rt]of[[N,X,Z],[R,Z,J]]){yt.position.copy(It);let Xt=Rt.clone().sub(It).normalize(),tt=new D().crossVectors(Z.clone().sub(X),J.clone().sub(Z)).normalize();tt.z<0&&tt.negate();let ot=new D().crossVectors(tt,Xt).normalize();yt.quaternion.setFromRotationMatrix(new ue().makeBasis(Xt,ot,tt))}O.position.copy(J),G.scale.z=Mt*2+8.8;for(let{toe:yt,sign:It,arm:Rt,pad:Xt,heat:tt}of W)if(yt.position.z=It*(Mt+4.5),I.cloud&&I.cloudData){let{geometry:ot}=Rt,gt=ot.attributes.position;if(ot.attributes.color||ot.setAttribute("color",new kt(new Float32Array(gt.count*3),3)),I.cloudKey!==Rt.userData.field){let bt=ot.attributes.color;for(let vt=0;vt<gt.count;vt++){let Lt=I.cloudData(.5-gt.getY(vt)/24,.5+It*gt.getZ(vt)/5);bt.setXYZ(vt,Lt.r,Lt.g,Lt.b)}bt.needsUpdate=!0,Rt.userData.field=I.cloudKey}if(Rt.material=tt,I.pressureField){let bt=Xt.geometry,vt=bt.attributes.position;if(bt.attributes.color||bt.setAttribute("color",new kt(new Float32Array(vt.count*3),3)),I.cloudKey!==Xt.userData.field){let Lt=bt.attributes.color;for(let Gt=0;Gt<vt.count;Gt++){let at=I.pressureField(.5+vt.getY(Gt)/8);Lt.setXYZ(Gt,at.r,at.g,at.b)}Lt.needsUpdate=!0,Xt.userData.field=I.cloudKey}Xt.material=tt}}else Rt.material=r,Xt.material=d})}return U}var mo=new D;function Dn(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;mo.copy(t),mo[n]=0,mo.normalize();let l=.5*o/(o+a),h=1-mo.angleTo(i)/c;return Math.sign(mo[e])===1?h*l:a/(o+a)+l+l*(1-h)}var Pl=class i extends ke{constructor(t=1,e=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new D,l=new D,h=new D(t,e,n).divideScalar(2).subScalar(r),d=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,m=d.length/6,x=new D,g=.5/o;for(let p=0,T=0;p<d.length;p+=3,T+=2)switch(c.fromArray(d,p),l.copy(c),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),d[p+0]=h.x*Math.sign(c.x)+l.x*r,d[p+1]=h.y*Math.sign(c.y)+l.y*r,d[p+2]=h.z*Math.sign(c.z)+l.z*r,u[p+0]=l.x,u[p+1]=l.y,u[p+2]=l.z,Math.floor(p/m)){case 0:x.set(1,0,0),f[T+0]=Dn(x,l,"z","y",r,n),f[T+1]=1-Dn(x,l,"y","z",r,e);break;case 1:x.set(-1,0,0),f[T+0]=1-Dn(x,l,"z","y",r,n),f[T+1]=1-Dn(x,l,"y","z",r,e);break;case 2:x.set(0,1,0),f[T+0]=1-Dn(x,l,"x","z",r,t),f[T+1]=Dn(x,l,"z","x",r,n);break;case 3:x.set(0,-1,0),f[T+0]=1-Dn(x,l,"x","z",r,t),f[T+1]=1-Dn(x,l,"z","x",r,n);break;case 4:x.set(0,0,1),f[T+0]=1-Dn(x,l,"x","y",r,t),f[T+1]=1-Dn(x,l,"y","x",r,e);break;case 5:x.set(0,0,-1),f[T+0]=Dn(x,l,"x","y",r,t),f[T+1]=1-Dn(x,l,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};function rf(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new se,l=0;for(let h=0;h<i.length;++h){let d=i[h],u=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in d.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(d.attributes[f]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in d.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(d.morphAttributes[f])}if(t){let f;if(e)f=d.index.count;else if(d.attributes.position!==void 0)f=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,h),l+=f}}if(e){let h=0,d=[];for(let u=0;u<i.length;++u){let f=i[u].index;for(let m=0;m<f.count;++m)d.push(f.getX(m)+h);h+=i[u].attributes.position.count}c.setIndex(d)}for(let h in r){let d=sf(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,d)}for(let h in o){let d=o[h][0].length;if(d!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let u=0;u<d;++u){let f=[];for(let x=0;x<o[h].length;++x)f.push(o[h][x][u]);let m=sf(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(m)}}}return c}function sf(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new ln(o,e,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let d=c/e;for(let u=0,f=h.count;u<f;u++)for(let m=0;m<e;m++){let x=h.getComponent(u,m);a.setComponent(u+d,m,x)}}else o.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var qt=(i=0,t=0,e=0)=>new D(i,t,e),{sin:Re,cos:Ve,PI:ei,sqrt:gb,abs:_b,max:of,min:cy}=Math,mi=qt(1),Il=qt(0,1),Nn=qt(0,0,1),gi=2*ei,Wi=(i,t,e)=>i+(t-i)*e,wh=i=>cy(1,of(0,i)),Ll=(i,t=Il)=>new We().setFromUnitVectors(t,i.clone().normalize()),af=i=>i>0?"Port":"Starboard",dr=i=>String(i+1).padStart(2,"0"),qe=(i,t,e=qt())=>{let n=new Ee;return n.name=t,n.position.copy(e),i.add(n),n};function An(i){let t=new Map;function e(l,h,d=qt(),u){u&&l.applyQuaternion(u),l.translate(d.x,d.y,d.z),t.has(h)||t.set(h,[]),t.get(h).push(l)}let n=(l,h,d,u,f,m,x=0)=>{e(x?new Pl(h,d,u,1,x):new ke(h,d,u),f,l,m)},s=(l,h,d,u=6,f=l.length*2)=>{e(new fi(new Ln(l),f,h,u,!1),d)},r=(l,h,d,u,f,m=16,x=d)=>{e(new sn(x,d,u,m),f,l,Ll(h))};return{add:e,box:n,tube:s,cylinder:r,rod:(l,h,d,u,f=8)=>r(l.clone().lerp(h,.5),h.clone().sub(l),d,l.distanceTo(h),u,f),ring:(l,h,d,u,f,m=28)=>e(new us(d,u,6,m),f,l,Ll(h,Nn)),commit:()=>{for(let[l,h]of t){let d=h['map'](m=>{let x=m.index?m.toNonIndexed():m;return m!==x&&m.dispose(),x}),u=d.length===1?d[0]:rf(d);d.length>1&&d.forEach(m=>m.dispose());let f=new ye(u,l);f.name=i.name+" / "+(l.name||l.color.getHexString()),f.castShadow=f.receiveShadow=!0,i.add(f)}t.clear()}}}function Eh(i){let t=i/53;return[75-1.65*t,32.4-14.4*t*t-3.8*t**4+1.75*t,29.5-10.4*t*t-3*t**4+1.2*t]}function pn(i,t,e=0){let[n,s,r]=Eh(i);return qt(i,n+(s+e)*Ve(t),(r+e)*Re(t))}var lf=[[-48.8,-35.4,-50.5,-44.1,1.92,.655],[-34.7,-12.1,-37.8,-29.1,2.35,.628],[-11.4,9.2,-15.4,-6.7,2.18,.642],[9.9,32.6,5.2,14.9,2.31,.623],[33.3,46.2,31.6,39.4,1.98,.605]];function cf(i,t,e,n,s=0){let[r,o,a,c,l]=lf[i],h=.15*n+.85*(1-Ve(n*ei*.5)),d=Wi(Wi(r,a,h),Wi(o,c,h),e),u=Wi(Math.asin(4.25/Eh(d)[2]),l,n);return pn(d,t*u,s+.28*Re(e*ei)*Re(n*ei))}function Dl(i,t,e,n,s,r){let o=[],a=[],c=[];function l(d,u,f,m){let x=o.length/3;for(let g=0;g<=u;g++)for(let p=0;p<=d;p++){let T=p/d,A=g/u;if(o.push(...f(T,A).toArray()),c.push(T,A),p<d&&g<u){let v=x+g*(d+1)+p,M=v+1,b=v+d+1,L=b+1;m?a.push(v,b,M,b,L,M):a.push(v,M,b,b,M,L)}}}l(t,e,(d,u)=>i(d,u,r),n>0),l(t,e,(d,u)=>i(d,u,s),n<0);for(let d of[0,1])l(t,1,(u,f)=>i(u,d,Wi(s,r,f)),d?n<0:n>0),l(e,1,(u,f)=>i(d,u,Wi(s,r,f)),d?n>0:n<0);let h=new se;return h.setAttribute("position",new kt(o,3)),h.setAttribute("uv",new kt(c,2)),h.setIndex(a),h.computeVertexNormals(),h}function hf(i,t,e){let n=new Di;for(let r=0;r<i;r++)for(let[o,a]of[[-.5,.81],[-.29,.81],[-.205,1],[.205,1],[.29,.81]]){let c=(r+o)*gi/i;n[r===0&&o===-.5?"moveTo":"lineTo"](Ve(c)*a*t*.5,Re(c)*a*t*.5)}n.closePath();let s=new jn;s.absarc(0,0,t*.14,0,gi,!0),n.holes.push(s);for(let r=0;r<6;r++){let o=r*ei/3,a=new jn;a.absarc(Ve(o)*t*.29,Re(o)*t*.29,t*.052,0,gi,!0),n.holes.push(a)}return new cs(n,{depth:e,curveSegments:4,bevelEnabled:!1}).translate(0,0,-e*.5)}function hy(i,t,e,n,s){let r=An(i),o=(f,m,x)=>cf(e,n,f,m,x).sub(s),a=(f,m,x)=>o(f,m,x),c=lf[e][5];r.add(Dl(a,8,26,n,-1.57,0),t.white);let l=(f,m,x,g,p,T,A,v=2,M=18)=>{r.add(Dl((b,L,_)=>o(Wi(f,m,b),Wi(x,g,L),_),v,M,n,T,A),p)};if(l(.067,.92,.038,.944,t.ivory,-1.9,-1.5,4,20),l(.02,.976,c-.0048,c+.0048,t.black,-.07,.092,8,1),l(.813,.838,.023,c-.012,t.black,-.04,.081,1,16),l(.865,.892,c+.014,.973,t.black,-.065,.061,1,12),e===1||e===3?l(.003,.075,.012,c-.096,t.red,-.055,.63,2,16):(e===2||e===4)&&l(.899,.975,.042,.263,t.red,-.065,.34,2,9),e===2)for(let f=0;f<3;f++)l(.31+f*.15,.348+f*.15,.77,.825,t.black,-.05,.085,1,4);function h(f,m,x=.46,g=t.black){let p=o(f,m,0),T=o(f+.001,m,0).sub(o(f-.001,m,0)),A=o(f,m+.001,0).sub(o(f,m-.001,0)),v=T.cross(A).normalize().multiplyScalar(-n);r.cylinder(p.clone().addScaledVector(v,.067),v,x,.27,g,8,.87*x)}[[.108,.102],[.75,.077],[.09,c-.073],[.52,c+.031],[.806,c+.031],[.075,.825]].forEach(([f,m])=>h(f,m)),(e===0||e===4)&&h(.53,.445,.96,t.red);let d=o(.13,.034,-1.15),u=o(.88,.034,-1.15);r.rod(d,u,1.05,t.black,14),r.rod(d.clone().lerp(u,.22),d.clone().lerp(u,.73),1.29,t.steel,14),r.commit()}function uy(i,t){let e=qe(i,"Dorsal bridge / 18 vertebrae"),n=An(e),s=Array.from({length:28},(r,o)=>pn(-49+94*o/27,0,-2));n.tube(s,4.22,t.black,12,40);for(let r of[-1,1])n.tube(s['map'](o=>o.clone().add(qt(0,-.68,4*r))),.69,t.steel,7,36);n.commit();for(let r=0;r<18;r++){let o=-46.35+5.18*r,a=pn(o,0,1.08),c=qe(e,"Vertebra "+dr(r),a);c.rotation.z=Math.atan((pn(o+.02,0).y-pn(o-.02,0).y)/.04);let l=An(c),h=6.84+1.6*Re(r/17*ei),d=[3,7,15].includes(r);if(l.box(qt(0,0,0),4.46,4.96,h,t.white,null,.63),d){l.box(qt(0,1.45,0),2.9,4.92,h+.34,t.red,null,.32);for(let u of[-1,1])l.cylinder(qt(0,1.75,u*(h/2+.21)),Nn,.48,.28,t.black,8)}else r%3!==2&&l.box(qt(0,2.52,0),3.17,.8,h*.59,t.red,null,.3);for(let u of[-1,1])l.cylinder(qt(.46,2.48,u*(h*.401)),Il,.31,.24,t.black,8);l.commit()}}function dy(i,t){let e=An(qe(i,"Caudal thrust bearing"));for(let[s,r,o,a]of[[-46,10,14,t.steel],[-50.6,11.38,2.5,t.rubber],[-52,10.65,1.55,t.black],[-49.4,11.12,.7,t.red]])e.cylinder(qt(s,78,0),mi,r,o,a,32);for(let s=0;s<12;s++){let r=gi*s/12,o=(a,c,l=0)=>qt(a,78+c*Ve(r+l),c*Re(r+l));e.rod(o(-51.1,10),o(-42,14,.25),.82,t.black),e.rod(o(-50.9,8.72),o(-42.4,14,-.29),.42,t.chrome),e.cylinder(o(-52.89,9.7),mi,.53,.35,t.steel,8)}e.commit();let n=An(qe(i,"Cervical gimbal"));n.cylinder(qt(45,73,0),mi,16,14,t.black,36),n.cylinder(qt(48,73,0),mi,15.86,10,t.steel,36);for(let s=0;s<5;s++)n.ring(qt(46.7+s*1.5,73,0),mi,16.9-s*.35,.87,t.rubber,36);n.ring(qt(44.6,73,0),mi,17.5,1.09,t.red,36),n.cylinder(qt(44.7,73,0),mi,19.08,4.98,t.ivory,36,18.71),n.ring(qt(47.15,73,0),mi,18.31,.48,t.black,36);for(let s=0;s<16;s++){let r=s*gi/16,o=qt(0,Ve(r),Re(r));n.cylinder(qt(44.7,73,0).addScaledVector(o,18.9),o,.45,.5,t.black,8)}n.commit()}function fy(i,t,e){let n=qe(i,af(e)+" / Power transmission"),s=An(qe(n,"Truss and harness")),r=(h,d,u)=>pn(h,e*d,u);for(let h=0;h<7;h++){let d=[];for(let u=0;u<27;u++){let f=-47+u*91/26,m=1.12+h*.28+.079*Ve(u*1.15+h)+.04*Re(.9*u);d.push(r(f,m,-4.33+.31*Ve(u*.79+h)))}s.tube(d,h===3?.8:.57,h===3?t.red:h%2?t.black:t.rubber,7,62)}let o=[];for(let h=0;h<21;h++)o.push(r(-44+h*4.3,1.834-.078*Re(h*.98),-2.49));s.tube(o,.76,t.red,8,58);for(let h=0;h<16;h++){let d=-43.5+5.58*h,u=r(d,1.235,-4.1),f=r(d,2.65,-3.98),m=r(d+(h%2?2.4:-2.4),1.85,-2.95);s.rod(u,m,.77,t.black),s.rod(m,f,.64,t.steel),s.rod(r(d-1.3,2.53,-4),r(d+2.56,2.73,-3.56),.49,t.chrome);for(let x=0;x<4;x++){let g=1.25+x*.46+.054*Re(h*3.2+x),p=new We().setFromAxisAngle(mi,e*g);s.box(r(d,g,-4.1),2.3,1.55,3.06,x%2?t.rubber:t.black,p),s.cylinder(r(d,g,-3.29),qt(0,Ve(g),e*Re(g)),.38,.31,t.steel,6)}}for(let h=0;h<5;h++){let d=-37+h*17;s.tube([r(d-4,2.39,-2.65),r(d,2.84,-.26),r(d+3,3.1,-2),r(d+8,2.73,-2.82)],.71,h===1?t.red:t.black)}for(let[h,d,u]of[[-40,56,18],[33,53,21]]){let f=qt(h,d,u*e);s.cylinder(f.clone().add(qt(0,0,-e*5)),Nn,6.61,12.1,t.rubber,24),s.ring(f.clone().add(qt(0,0,-e*1.4)),Nn,6.07,.95,t.red),s.rod(f.clone().add(qt(0,0,-e*3)),r(.78*h,2,-7),3.69,t.black,12)}s.commit();let a=hf(18,10.5,1.37),c=[[-39.9,1.96],[-24.1,2.086],[.1,2.006],[20.8,2.04],[39.7,1.972]];for(let h=0;h<5;h++){let[d,u]=c[h],f=r(d,u,-4.03),m=qt(d*.005,-.178,e).normalize(),x=qe(n,"Servo "+dr(h)+" / 18T",f);x.quaternion.copy(Ll(m,Nn));let g=An(x);g.cylinder(qt(0,0,-.48),Nn,4.95,5.06,t.rubber,24),g.add(a.clone(),t.steel,qt(0,0,.86)),g.cylinder(qt(0,0,1.9),Nn,4.34,1.78,t.black,28),g.cylinder(qt(0,0,2.92),Nn,3.934,.91,t.red,32),g.cylinder(qt(0,0,3.47),Nn,3.08,.49,t.black,24),g.cylinder(qt(0,0,3.85),Nn,.92,.42,t.chrome,10);for(let p=0;p<5;p++)g.cylinder(qt(2.24*Ve(p*gi/5+.16),2.24*Re(p*gi/5+.16),3.79),Nn,.35,.36,t.steel,6);g.commit()}a.dispose();let l=An(qe(n,"Return idlers"));for(let h=0;h<9;h++){let d=-42.7+h*10.19,u=h%2?1.31:2.557,f=r(d,u,-4.53),m=qt(.008*d,Ve(u),e*Re(u)).normalize(),x=h===4?4.6:3.12;l.cylinder(f,m,x,4.3,t.black,20),l.ring(f.clone().addScaledVector(m,2.2),m,x*.765,.44,t.red,20),l.cylinder(f.clone().addScaledVector(m,2.3),m,x*.28,.83,t.steel,9);for(let g=0;g<6;g++){let p=qt(x*.576*Ve(g*ei/3),x*.576*Re(g*ei/3),2.19).applyQuaternion(Ll(m,Nn)).add(f);l.cylinder(p,m,.24,.21,t.chrome,6)}}l.commit()}function py(i,t){let e=An(qe(i,"Graphite monocoque and crossmembers")),n=[],s=[],r=[],o=28,a=40;for(let l=0;l<=o;l++){let h=-49.9+l*94.6/o;for(let d=0;d<a;d++){let u=d*gi/a;if(n.push(...pn(h,u,-5.65).toArray()),r.push(l/o,d/a),l<o){let f=l*a+d,m=l*a+(d+1)%a;s.push(f,m,f+a,m,m+a,f+a)}}}for(let l of[0,o]){let h=-49.9+l*94.6/o,d=n.length/3;n.push(h,Eh(h)[0],0),r.push(.5,.5);for(let u=0;u<a;u++){let f=l*a+u,m=l*a+(u+1)%a;l?s.push(d,f,m):s.push(d,m,f)}}let c=new se;c.setAttribute("position",new kt(n,3)),c.setAttribute("uv",new kt(r,2)),c.setIndex(s),c.computeVertexNormals(),e.add(c,t.rubber);for(let l=0;l<10;l++){let h=-42.5+l*9.3,d=Array.from({length:37},(u,f)=>pn(h,f*gi/36,-4.58));e.tube(d,1.08,l%3?t.black:t.steel,7,42)}for(let l of[-28,28])for(let h of[-1,1])e.add(Dl((d,u,f)=>pn(l+6*(d-.5),h*(2.371+u*.63),f),2,8,h,-3.2,-1.75),t.ivory),e.cylinder(pn(l,h*2.65,-1.74),qt(0,Ve(2.65),h*Re(2.65)),.54,.38,t.black,8),e.add(Dl((d,u,f)=>pn(l+2.93*(d-.5),h*(2.81+u*.09),f),2,3,h,-1.85,-1.48),t.red);e.commit()}function my(i,t,e){let n=qe(i,"Power and service hardware");function s(o,a,c){e.push([o,o.position.clone(),o.quaternion.clone(),a,c])}let r=An(qe(n,"CPU and IMU"));r.box(qt(0,98.2,0),23,6.1,18,t.black,null,.8),r.box(qt(0,101.4,0),10,.75,10,t.steel,null,.28);for(let o=0;o<6;o++)r.box(qt(o*1.6-4,102,0),.61,.88,8.4,t.black);r.commit();for(let o=0;o<4;o++){let a=o<2?1:-1,c=pn(o%2?16:-15,a*.77,-5.38),l=qe(n,"Li cell "+dr(o),c);l.rotation.z=ei*.5;let h=An(l);h.box(qt(),4.71,13.59,4.46,t.red,null,.68);for(let d of[-1,1])h.box(qt(0,d*6.49,0),4.89,1.79,4.69,t.black,null,.29),h.cylinder(qt(0,d*7.39,0),Il,1.26,.43,t.chrome,12);h.commit(),s(l,qt((o%2?1:-1)*(36+o*7),[31,12,20,39][o],a*(67+o*9)),qt(.56+o*1.3,.49+o,-1.07+o*.86))}for(let o=0;o<6;o++){let a=o%2?1:-1,c=qe(n,"Spur pinion "+dr(o),pn(-32+13.3*o,a*1.49,-3.57)),l=An(c);l.add(hf(14,7.76,1.46),t.black),l.commit(),s(c,qt(55*Re(o*1.79),11+52*Ve(o*2.43),a*(46+23*Re(o*2))),qt(o*.67,.28+o*1.21,1.4+o*.67))}for(let o=0;o<30;o++){let a=o%2?1:-1,c=pn(-44+6.14*Math.floor(o/2),a*(.68+.18*Re(o*5)),-3.22),l=qe(n,"Captive fastener "+dr(o),c),h=An(l);h.add(new bn(o%3===0?1.38:.94,10,7),t.black),o%4===1&&h.cylinder(qt(0,-1.62,0),Il,.48,3.23,t.chrome,8),h.commit(),s(l,qt(63*Ve(o*2.4),10+53*Re(o*1.69),a*(36+39*(.5+.5*Ve(o*3.51)))),qt(1+o*.18,o*.543,-o*.27))}}function gy(i,t){let e=new We,n=new Gn;return function(r){let o=wh(r.explode/100),a=wh(r.torso||0),c=wh((o-.23)/.77),l=c*c*(3-2*c),h=of(a,l);for(let[d,u,f,m]of i)d.position.copy(u),d.position.x+=(m-2)*(2.75*h+5.8*l),d.position.y+=h*4.8+l*(16+2.8*Ve((m-2)*1.25)),d.position.z+=f*(h*3.4+l*(18.5+2.9*Ve(m*ei))),d.rotation.set(-f*((.98+.051*Re(m*2.1))*h+.245*l),0,0);for(let[d,u,f,m,x]of t)d.position.copy(u).addScaledVector(m,o),e.setFromEuler(n.set(o*x.x,o*x.y,o*x.z)),d.quaternion.copy(f).premultiply(e)}}function uf(i,t){let e=qe(i,"CM-4 / Torso"),n=qe(e,"Articulated fairings"),s=[],r=[];py(e,t),dy(e,t),uy(e,t),my(e,t,r);for(let o of[-1,1]){fy(e,t,o);for(let a=0;a<5;a++){let c=cf(a,o,.5,0,-1.57),l=qe(n,af(o)+" / Shell "+dr(a),c);hy(l,t,a,o,c),s.push([l,c,o,a])}}return gy(s,r)}var qi=D,Xi=Math.PI,_y=[[-52,78],[-67,78.3],[-86,81],[-104,86],[-121,95],[-136,108],[-147,125],[-153,144],[-153.4,163],[-149.5,180],[-140,192],[-129.5,197.4],[-119,196.2],[-111.5,190],[-108.2,180],[-109.4,171],[-114,165.2],[-120,163.8],[-125,166],[-127.6,171],[-127,176.5],[-124,180.4],[-120,181.5],[-117.6,180]],ff=new Ln(_y['map'](([i,t])=>new qi(i-10.8*Math.min(1,(-52-i)/60),78+(t-78)*.903,0)));ff.arcLengthDivisions=1500;var Ch=Array.from({length:36},(i,t)=>1-.79*(t/35)),xy=Ch.reduce((i,t)=>i+t),Ah=[0];for(let i of Ch)Ah.push(Ah.at(-1)+i/xy);var df=Ah['map'](i=>ff.getPointAt(i)),yb=df.slice(1)['map']((i,t)=>{let e=df[t],n=i.clone().sub(e);return{start:e,end:i,dir:n.clone().normalize(),L:n.length(),r:12.2*Math.pow(Ch[t],1.11)}});function pf(i,t){let e=new Ee;e.name="05 Tail spiral \u2022 6 tendon links",i.add(e);let n=new Map,s=[],r=new qi(0,1,0),o=new qi(0,0,1),a=new qi,c=new qi,l=new qi,h=new qi,d=new qi,u=new ue;function f(_,w){return n.has(_)||n.set(_,w()),n.get(_)}let m=f("cy",()=>new sn(1,1,1,32)),x=new ke,g=new bn(1,22,12);function p(_,w,C,U,I=0,N=0,R=0,O=1,G=1,W=1){let q=new ye(C,U);return q.name=w,q.position.set(I,N,R),q.scale.set(O,G,W),_.add(q),q}function T(_,w,C,U,I,N){return p(_,w,m,C,0,U,0,I,N,I)}function A(_,w,C,U,I,N,R=0){let O=f("drum"+R,()=>{let G=R===1?.09:.045;return new hs([[.71,-.5],[1-G,-.5],[.993,-.47],[1,-.42],[1,.42],[.993,.47],[1-G,.5],[.71,.5],[.71,-.5]]['map'](W=>new dt(...W)),32)});return p(_,w,O,C,0,U,0,I,N,I)}function v(_,w,C,U,I,N,R,O,G){let W=p(_,w,x,C,Math.sin(U)*I,N,Math.cos(U)*I,R,O,G);return W.rotation.y=U,W}function M(_,w,C,U,I=t.black){let N=p(_,"Flush fastener",m,I,Math.sin(w)*U,C,Math.cos(w)*U,.036,.022,.036);N.rotation.order="YXZ",N.rotation.set(Xi/2,w,0)}let b=f("sides",()=>new sn(1,1,1,20,1,!0,.24,Xi-.48)),L=[3,8,14,21,28];for(let _=0;_<6;_++){let w=new Ee;e.add(w),w.name="T"+(_+1),w.userData.part="tail";let C=[8.3,7.6,6.8,5.8,4.8,3.8][_];p(w,"Servo swivel",g,t.rubber,0,0,0,C*.86,C*.86,C*.86);let U=p(w,"Pivot",m,t.steel,0,0,0,C*.45,C*1.84,C*.45);U.rotation.x=Xi/2;for(let R of[-1,1]){let O=p(w,"Pin",m,t.red,0,0,R*C*.91,C*.29,.74,C*.29);O.rotation.x=Xi/2}T(w,"Spindle",t.black,11,C*.68,20);let I=[t.steel,t.ivory,t.red,t.white,t.white,t.steel];for(let R=0;R<6;R++){let O=5+R*2.37,G=C*(1-.028*R);if(A(w,"Scale "+(R+1),_%2===1&&R===2?t.steel:I[R],O,G,2.19,1),R===1||R===4)for(let W=0;W<6;W++)v(w,"Rivet",t.black,W*Xi/3+.38,G,O,.7,.7,.22)}if(_===5){let R=p(w,"Return sheave",m,t.steel,0,18.55,0,2.92,4,2.92);R.rotation.x=Xi/2;let O=p(w,"Cable return",new us(3.02,.39,8,28,Math.PI),t.gold,0,18.55,0);for(let G of[-1,1]){let W=p(w,"Cable guard",m,t.ivory,0,18.55,G*1.62,3.29,.85,3.29);W.rotation.x=Xi/2;let q=p(w,"Return axle",m,t.red,0,18.55,G*2.12,1.41,.52,1.41);q.rotation.x=Xi/2}}let N=[-1,1]['map'](R=>p(w,"Tendon",m,t.gold,0,11,0,.45,21,.45));s.push({g:w,cables:N,r:C})}return _=>{s.forEach(({g:w,cables:C,r:U},I)=>{let N=_.fk.tail[I],R=_.fk.tail[I+1];w.position.copy(N),l.subVectors(R,N).normalize(),c.crossVectors(l,o).normalize(),a.crossVectors(c,l).normalize(),u.makeBasis(c,l,a),w.quaternion.setFromRotationMatrix(u),C.forEach((O,G)=>{let W=G===0?-1:1,q=W*(_.lever+.6);if(O.position.x=q,I===5){let X=3.02*W-q;O.position.set(q+X/2,9.275,0),O.scale.y=Math.hypot(X,18.55),O.rotation.z=-Math.atan2(X,18.55)}})})}}function yy(){let i={white:["Porcelain enamel",16447472,.09,.41],ivory:["Warm ceramic",15590877,.13,.43],red:["Signal vermilion",16732951,.17,.4],black:["Carbon chassis",3157554,.39,.38],steel:["Blued steel",5526104,.75,.33],chrome:["Nickel",11974586,.92,.22],rubber:["Rubber",2170659,.02,.54],gold:["Copper",13466680,.71,.32],glass:["Smoked borosilicate",6314846,.32,.19,{transparent:!0,opacity:.46,depthWrite:!1,side:un}],lens:["Optical glass",723215,.34,.093],glow:["Photodiode",16741155,.12,.25,{emissive:16730629,emissiveIntensity:.7}]},t={};for(let[e,[n,s,r,o,a]]of Object.entries(i))t[e]=new hn({name:n,color:s,metalness:r,roughness:o,...a});return t}function vy(i,t,e,n){let s=0,r=0;return i.traverse(o=>{o.isMesh&&(o.castShadow=!o.material.transparent,o.receiveShadow=!0,s++,r+=(o.geometry.index||o.geometry.attributes.position).count/3)}),{root:i,groups:t,M:e,count:s,tris:r,pose(o){t.tail.userData.part="tail",t.head.userData.part="head",t.torso.userData.part="spine",t.torso.scale.x=o.pitch/20;for(let a of n)a(o);i.updateMatrixWorld(!0)}}}function mf(){let i=yy(),t=new Ee;t.name="Verdane CM-4";let e={},n=[];for(let[s,r,o]of[["head",ef,"01 Optics & 02 Strike clamp"],["grip",nf,"03 Gripping system"],["torso",uf,"04 Torso & 06 Control core"],["tail",pf,"05 Caudal mechanism"]]){let a=e[s]=new Ee;a.name=o,t.add(a),n.push(r(a,i))}return vy(t,e,i,n)}var gf={type:"change"},Ph={type:"start"},xf={type:"end"},Nl=new Ii,_f=new je,My=Math.cos(70*_s.DEG2RAD),Ue=new D,mn=2*Math.PI,de={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Rh=1e-6,Ul=class extends no{constructor(t,e=null){super(t,e),this.state=de.NONE,this.target=new D,this.cursor=new D,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Oi.ROTATE,MIDDLE:Oi.DOLLY,RIGHT:Oi.PAN},this.touches={ONE:Bi.ROTATE,TWO:Bi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new D,this._lastQuaternion=new We,this._lastTargetPosition=new D,this._quat=new We().setFromUnitVectors(t.up,new D(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new ir,this._sphericalDelta=new ir,this._scale=1,this._panOffset=new D,this._rotateStart=new dt,this._rotateEnd=new dt,this._rotateDelta=new dt,this._panStart=new dt,this._panEnd=new dt,this._panDelta=new dt,this._dollyStart=new dt,this._dollyEnd=new dt,this._dollyDelta=new dt,this._dollyDirection=new D,this._mouse=new dt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=by.bind(this),this._onPointerDown=Sy.bind(this),this._onPointerUp=Ty.bind(this),this._onContextMenu=Iy.bind(this),this._onMouseWheel=Ay.bind(this),this._onKeyDown=Cy.bind(this),this._onTouchStart=Ry.bind(this),this._onTouchMove=Py.bind(this),this._onMouseDown=wy.bind(this),this._onMouseMove=Ey.bind(this),this._interceptControlDown=Ly.bind(this),this._interceptControlUp=Dy.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=de.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents();let t=this.domElement.getRootNode();t.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),t.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(gf),this.update(),this.state=de.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;Ue.copy(e).sub(this.target),Ue.applyQuaternion(this._quat),this._spherical.setFromVector3(Ue),this.autoRotate&&this.state===de.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=mn:n>Math.PI&&(n-=mn),s<-Math.PI?s+=mn:s>Math.PI&&(s-=mn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Ue.setFromSpherical(this._spherical),Ue.applyQuaternion(this._quatInverse),e.copy(this.target).add(Ue),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Ue.length();o=this._clampDistance(a*this._scale);let c=a-o;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){let a=new D(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;let l=new D(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),o=Ue.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Nl.origin.copy(this.object.position),Nl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Nl.direction))<My?this.object.lookAt(this.target):(_f.setFromNormalAndCoplanarPoint(this.object.up,this.target),Nl.intersectPlane(_f,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Rh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Rh||this._lastTargetPosition.distanceToSquared(this.target)>Rh?(this.dispatchEvent(gf),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?mn/60*this.autoRotateSpeed*t:mn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Ue.setFromMatrixColumn(e,0),Ue.multiplyScalar(-t),this._panOffset.add(Ue)}_panUp(t,e){this.screenSpacePanning===!0?Ue.setFromMatrixColumn(e,1):(Ue.setFromMatrixColumn(e,0),Ue.crossVectors(this.object.up,Ue)),Ue.multiplyScalar(t),this._panOffset.add(Ue)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Ue.copy(s).sub(this.target);let r=Ue.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(mn*this._rotateDelta.x/e.clientHeight),this._rotateUp(mn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(mn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-mn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(mn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-mn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(mn*this._rotateDelta.x/e.clientHeight),this._rotateUp(mn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new dt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function Sy(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function by(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Ty(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(xf),this.state=de.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function wy(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Oi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=de.DOLLY;break;case Oi.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=de.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=de.ROTATE}break;case Oi.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=de.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=de.PAN}break;default:this.state=de.NONE}this.state!==de.NONE&&this.dispatchEvent(Ph)}function Ey(i){switch(this.state){case de.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case de.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case de.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Ay(i){this.enabled===!1||this.enableZoom===!1||this.state!==de.NONE||(i.preventDefault(),this.dispatchEvent(Ph),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(xf))}function Cy(i){this.enabled!==!1&&this._handleKeyDown(i)}function Ry(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Bi.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=de.TOUCH_ROTATE;break;case Bi.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=de.TOUCH_PAN;break;default:this.state=de.NONE}break;case 2:switch(this.touches.TWO){case Bi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=de.TOUCH_DOLLY_PAN;break;case Bi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=de.TOUCH_DOLLY_ROTATE;break;default:this.state=de.NONE}break;default:this.state=de.NONE}this.state!==de.NONE&&this.dispatchEvent(Ph)}function Py(i){switch(this._trackPointer(i),this.state){case de.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case de.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case de.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case de.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=de.NONE}}function Iy(i){this.enabled!==!1&&i.preventDefault()}function Ly(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Dy(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Ge=Math.PI/180,re=(i,t,e)=>Math.max(t,Math.min(e,i)),Yi=["FL","FR","HL","HR"],Ny=[65,40,-40,-65],Uy=[[33,53,-21],[33,53,21],[-40,56,-18],[-40,56,18]],Fy=[25.6,33.8];var Oy=[8.3,7.6,6.8,5.8,4.8,3.8],By=[164,130,86,25,-55,-140],go=()=>({k:300,mass:4,d:28,pitch:20,lever:5,preload:32,mu:.65,depth:220,aiming:!1,eyeL:[-7,2],eyeR:[44,3],tongue:0,curl:100,balance:0,gait:0,branch:!0,explode:0,cloud:!1,avatar:!1,proxy:!1,cones:!1,section:!1,axis:"Z",cut:0,mode:"orbit",selected:"",move:[0,0,0,0,0,0],...Object.fromEntries(Yi.flatMap(i=>[["claw"+i,0],["leg"+i,[0,0]]]))});function Lh(i){let t=[],e=i.explode/100,n=i.pitch/20,s=new D(44*(n-1)+40*e,6*e,0),r=[new D(-52*n-13*e,78,0)];for(let l=0;l<6;l++){let h=(180+(By[l]-180)*i.curl/100)*Ge,d=-i.balance*Ge*(l+1)/6;r.push(r[l].clone().addScaledVector(new D(Math.cos(h)*Math.cos(d),Math.sin(h),-Math.cos(h)*Math.sin(d)),22+8*e))}let o=[];for(let l of[-1,1]){let h=l>0?"eyeR":"eyeL",[d,u]=i[h]['map'](f=>f*Ge);o.push({name:h,sign:l,pos:new D(106,101,16*l).add(s),dir:new D(Math.cos(d)*Math.cos(u),Math.sin(u),Math.sin(d)*Math.cos(u))})}let a=i.gait*12,c=i.gait%4;for(let l=0;l<4;l++){let h=Yi[l],d=l%2===0?-1:1,u=l<2?1:-1,f=new D(...Uy[l]);f.x*=n;let m=re(c-[1,3,0,2][l],0,1),x=Math.min(1,m*5,(1-m)*5),[g,p]=i["leg"+h],T=new D(Ny[l]+g+12*re((m-.2)/.6,0,1)-3*c,29+p+2*x,0),A=T.clone().sub(f),v=A.length(),M=A.normalize(),b=new D(M.x,M.y,0).normalize(),L=new D(0,0,d),_=b.clone().multiplyScalar(-M.dot(L)).addScaledVector(L,b.dot(M)),w=new D(-b.y,b.x,0),U=re((48-v)/16,0,1)*1.14*(l%2?-1:1);_.multiplyScalar(Math.cos(U)).addScaledVector(w,Math.sin(U));let[I,N]=Fy,R=(v*v+I*I-N*N)/(2*v),O=f.clone().addScaledVector(M,R).addScaledVector(_,Math.sqrt(Math.max(0,I*I-R*R))),G=new D(u*21*e,12*e,d*43*e);f.add(G),O.add(G),T.add(G);let W=i.d*.5+3*x+8*i["claw"+h]/100+5*e;t.push({tag:h,side:d,H:f,K:O,A:T,gap:W})}return{legsPose:t,eyes:o,tail:r,head:s,travel:a}}var Fl=(i,t,e)=>new D(i,t,e);function Ol(i,t=Lh(i)){let e=[];function n(r,o,a,c,l=[]){e.push({id:r,a:o,b:a,r:c,links:l,box:new Mn().setFromPoints([o,a]).expandByScalar(c)})}let s=(r,o,a)=>Fl(r,o,a).add(t.head);for(let{name:r,pos:o,dir:a}of t.eyes)n(r,o,o.clone().addScaledVector(a,6.4),7.4);n("cassette",s(71,71,0),s(73,71,0),12),n("crown",s(52,114,0),s(82,92,0),10),n("nose",s(98,74,0),s(102,73,0),12);for(let r of[-1,1])n("rail"+r,s(81,53,7.6*r),s(109,53,7.6*r),1.4);n("tape",s(82,53,0),s(110+i.tongue,53,0),2.05,["tip"]),n("tip",s(112+i.tongue,53,0),s(112+i.tongue,53,0),4.7*Math.cbrt(i.mass/4));for(let r=0;r<5;r++){let o=(r-2)*i.pitch;n("spine"+r,Fl(o,69,0),Fl(o,82,0),r===0?10:14,["spine"+(r-1),"spine"+(r+1)])}for(let r=0;r<6;r++){let o=t.tail[r],a=t.tail[r+1],c=Oy[r],l=c*.86/o.distanceTo(a);n("tail"+r,o.clone().lerp(a,l),a.clone().lerp(o,l),c,["tail"+(r-1),"tail"+(r+1),...r===0?["spine0"]:[]])}for(let{tag:r,H:o,K:a,A:c,gap:l}of t.legsPose){n(r+"upper",o,a,5.92,[r+"shin"]),n(r+"shin",a,c,4.95,[r+"palm"]);let h=(d,u)=>c.clone().add(Fl(0,d,u));n(r+"palm",h(-5,-l-4.5),h(-5,l+4.5),2.8,[r+"outer",r+"inner"]);for(let d of[-1,1]){let u=r+(d===1?"outer":"inner");n(u,h(-6,d*(l+4.5)),h(-29,d*(l+4.5)),2.65,[u+"pad"]),n(u+"pad",h(-29,d*(l+1)),h(-29,d*(l+1)),1)}}return e}function zy(i,t){let e=i.b.clone().sub(i.a),n=t.b.clone().sub(t.a),s=i.a.clone().sub(t.a),r=e.lengthSq(),o=e.dot(n),a=n.lengthSq(),c=e.dot(s),l=n.dot(s),h=r*a-o*o,d=h>1e-9?re((o*l-a*c)/h,0,1):0,u=a?re((o*d+l)/a,0,1):0;return d=r?re((o*u-c)/r,0,1):0,s.addScaledVector(e,d).addScaledVector(n,-u).length()-i.r-t.r}function Ih(i){if(i.length===1)return i[0];let t=new Mn;for(let r of i)t.union(r.box);let e=t.getSize(new D),n=e.x>e.y&&e.x>e.z?"x":e.y>e.z?"y":"z";i.sort((r,o)=>r.a[n]+r.b[n]-o.a[n]-o.b[n]);let s=i.length>>1;return{box:t,l:Ih(i.slice(0,s)),r:Ih(i.slice(s))}}function Dh(i){let t=Ih(i),e=[],n=0;function s(r,o){if(!r.box.intersectsBox(o.box))return;if(r===o){r.l&&(s(r.l,r.l),s(r.l,r.r),s(r.r,r.r));return}if(r.l){s(r.l,o),s(r.r,o);return}if(o.l){s(r,o.l),s(r,o.r);return}if(r.links.includes(o.id)||o.links.includes(r.id))return;n++;let a=zy(r,o);a<-1e-5&&e.push({pair:[r.id,o.id].sort().join("/"),depth_mm:-a})}return s(t,t),{hits:e,tested:n}}var yf="7b3rjixJkh7mZu4eEZlVda7dPZzLamcEEKBEUYIEQX/0T9Ab6IXIh9BL6BkIChIg8Yd+cQVRSyx3Oduz3J7p7jm3qsrMCL+YZGbuHh5ZdXpmh6KUo6o41zonKzPjS3M3c7PPPvsnYAwYY0j/aNfmi3LR+d/ImN8aAESLFhEAQX4rV3tiMkSU1585J/mZc8x/0l4LPvvq/GrUXhyo//d/bC7rovO/QvcFPPKoHkyFSlEjgyZj5t/O7pzWq8EpaKaUMn83PfhE6cHb5As2ONOjD7wgPPXd/uBtrf9E3W+ZiPEkxIwZ+Of2OzosGc5UzFPgVDCp2fJnFgZ/gxHbNwTmB97fBQAK9TboEUg/D6YuQxALZTzJ8reBIipXs1xFk7EkykmtM6WYGU44M096bL3nFGLu9pP6+nShcMJqIWAevavzvbOudiSTxWQYUmuLgQIaAqgA9eYp1snGGVMiMkhlX9iu+DOccgpLzAYRUC+1AbpAPDNbEXSLrjPOzy/3tncKerlAZtlGGUaBlADowXpPbJ455cjWaQxCKo6LHneLZfOMy7IkRLSA1vJrUDF8c6H7J1Qwf2AbO9862dqyZUPMlNEWQJHxJBRYH+yfzTjFOgEAkyxgcTXdJtq/PJkcQjgF4kACHfGWgubC8VQTgbNt7JHl11a7OOqcHftdBjRbtIREyObDxlnWO60Lvm6dMcaUs+BjQ90Te0i3S4NSXOaQjIEEmAwgu78C5+X5d4L6YzXSz+xj62InI2DmnAfx7eJfLKGlbLOEohVOjXVM2zrFOAucvHhjDVsBsEJ6tnOnsIQliePiNWApt+V+mfsnqSc2K6Rb8+xw1bXO+GgIyU7dGMKsi59DJpvRYsET1nC+BvGMZkqJ0PF+aBPHAlh+Ipj+5cs7jCHMsURJGigIogInXR6eCmfBtEC6WfTnATTbI4mtiYMWT5RBLDQ7RAlDxURX/57rJWjGmEhci7PIAT1IfMXOWwLMrYFSimEO1B+26o+L3D9J/If+xsGT4AqPvlNqp8csbpqXG+qCtikpaNaRRDS6hCuc1OBMMQWGk/dOaxGThLD88lCCIfH31MVKMSxZHJyG8lS3z8tc7yuafFdUUN2eqdthqBpGg1MiTXbrNmWT5T6d3DNSwVPuP2fdYgXOEAnAWsvmiS0GEDNlkOUMtMZsOUXePKEz3GygmufFAZo0sNHdDoqtUO+a1rNQl9yQIyYbEnKkZIlczjUMlZM2wQPDXk/yBqxT8wRYQwYykHk7BujXh4StpseTyvH2Qv1Rh6f8URDt11xnnevpUe4NBFC2R2uzfFku9S7l7iHLC6Ee8AGNc2yfsmMW5MsSSAYMlo23WHeWLRbqNgD88m29X6J9NkALpkYzbfD43ln2T7VO+R40HChRzmDExXD6Tg+FauLsjhUPpzE/GOfQySMRCLYvko2Bbrehsq1IPqC6eGhwXhyegQ3pdwO6hVPvAzT9gRksEaJ1yaCzlrfAEoKWeImQN1z+ymuKAJzlBxbQt59bNtsXZzwFTWweNNeYjXeCC7uWNZ6uC76HE/oTUR+pmLrlSnrOyoETKp7W1mes+wMAJEhqoeRN2Tyx+qMNoHS23hXP9khK2OWnL88+13C6GGpZydsotMeTLabEl3KWFr/M26hhlJzAWZ9NzVnOn6l5e1N3zxXPuluXrDG04CLnXJa7RB9ssMm0ZP/F2edRQz6ovySihgf7Z1nvzT9jc2DiYMhmK3bEhufWANRAMU/BhJ/AivfnHUGsE5E2gNL5BsrLuuLZTkg5az415Yuzz6O4XVsD8BKGQwdq8ezU1S0APZm2P0iJw2areK4OCQqE6o6KTybBvVqnYL6muNh3p0TrLi7LO8v7QdBkA9U0gJ4QLg3PwxriVAxgdU2d2XR4GrToyoarEZA+iZF1LN7IFqw0ts858V+t0bOpMRVwhO4wpjFvDLnfxcvugtYC6FGLD6BBq3kppUvDc87E71aDl3bgK9lL6BNKVA/iBHakZsNQvK/gWZ6BfZKGn7reW+ouI28NBjRh0iCvSS22zJwSrZ+m/C+i9Y6fPmdOhGTO3vFJK6UQLi6eTwKoBjDQYnED7YbaObMcwzX8ayVh2UM118t46pPIc0GNP7WIyWGT1EMs5+WxOCPo0q/l9fIWT353wzB44NRIjGQohrAwoEsI86XhiVl3pRIC1bI5wMYpqGfVLHHLXkAtbWBuzqzB2fsjQ3yOFEDliESmbSwAXXWV30f1dB2eYIdp5xGMVAOS0boe77Tp8vDk+gGHg6472PQOyawpdk5zKgYW2nkSaF3xbEvQzpurP5KFrp6d/4PQrNs0dhEEkG4YBA1QwRPd6C3q++CMH4HlN+Rycvbi8JS0jsJpqxtp0f0GT8GDVzy4+ig9JdG6i5atVH/D6k8yH0n16C7GvNr3GpXpMiDgsskGT90DJORclhBOMRm0xY/ReGl4egPZyOZp12XaAC37Z+fbGVFQcg3qvlC30vUby99K9ojPhJmtsgBa4jF9+nXBi3PnRLTEXR2gZEw6ReTMXYhhCclYI2VRMBeYYLJsXuXQzTEJ1si+s5ASLWWNzAGNIt8e0FIq3SUL1zlMMeYGYbdjVkSxs08jWVNbnJ2poRRBosBvQiolBJaPWvqfw8XhieTULVvroKTZYFtPq/bJRSJ2TFn3xuKei6tqzqxD112/nMLth8VQZ/CbbJYxsMm6SF6lmm338rmUoJgkBVIeSZytpcu0T6091ARFLVVs8RSfkgnYQA2utBeFs2SbTFvJAph98aOb/A6/X8o/9UHtujlueHUkYRdsDrxUYynFshxdxZVeXj654LlGn1BX8gM8gTQ24urGJtapf+mSUgrt7uYVmeNtfPxUCOeVYQ3IHuJZdhx+aT63Qi6v6S4wX6d4Wmu3R86H8bwedNilZIPFTX2G7tBSRUmicfhcKfA84wKaOUazXR01voBCNMvrR3h5691BIkBXz4ktEHoYLxUOppA/iJOQ2HLmFfK1Ki6PTodba25vl7wpnNHmM8i1JlKoPrlLbG9PZzWvDBVTMuQuLh+Cut5LKG9hmxExGwdfbpvZNZHZnoAt30yt6NZxwNJ7P5sP7xYtlLdsyvoTjFlKkq5kqE2mttOCRc3AS9KzZGK6AIufw18knsLYrtbZWWjLJ69w8mnRZIoJbQkBa72xPYiTFnKl42/uzd2pZH7VGVeXTGXFH9vntZYI9C+4e+VMPsWUEeN8ah9H3Vit0WDg0vAkTWZwyAQdng3QTTyfkbKcpHMsoVGBSVHNtj4OeOWawwIha3W5/F5NtFSVzX2t6kkdy6xxqt3/5MsJNG283H6bYn0DdetEc4n5+ZLMsAXOvp9gE8/3i5WzG0mrDUA92CA/OeNBWd3xUqvLFdQeT17vs7gs5CBdQS2nCRz/3n/wxYSaUT69M4djbp9nNXAn7+TS8ktYquY1yYHtUNhlfkwBwwhcnOcxPTClhkwgUIJYp2n5pUa3qaZqKvzFH0niFDYNInj19ou3o8IVT3B4v7CtCpwKKKdn7OXFS8gftKTYFMyVot7nk8WlF9ctgGLxEtA1bmQmhWkpU/KArb6ZtQshl3Q07wRSBCFN/ZXC3PpD8Bz2u2mHhXOx3+9dFB50e3Vh7F8kntTuZ0V0E88Xxh3xDeXSFSM3hNSSkYWCk5OcBmt1vlo2Cd9Jij5cildOrECKRvduJdhBy5uCc97Zcrp33g82t1OabCikp9PLw1OJMKVgXPOWfY2TKk1MugfYLPmcJOnhsg/k0lekFYmsK5g6Pliq5TNd8yYJftWr13IoFjz5c0ADNX1fmLdJ0ZRXF5okl1UvMB+CBtr96Am+80ZQA/VCHZLUm5CeGMzcAkMqxca0FuEQW72jliOTNsok4H0WRucE2PKS3avX2KnP3stLGqPlfv08CQAvz79L+bDPBaPzg22Ha8oxJKoEMVQKmd5RJXc2CxSKOxMWW2Sz8UdKn0+JC5wIMN1MNv2VKYsDoSFbywOmR1OOrdg+T1zD0UuMPzs6K+6ur0e38ofC4XBMjW9XDEIw5QWv7IKyoPnGU63y8kZa1rsCyhVJptRy8Zj3zOs31yP8c6g7zHm9+rx5D+rL6+eJ4vku0D5zH3Ii2Onlm5eja+yrNH+ikFdCDFJ7LDvqXFy7GJ7R+Ia40UPNU12IICq0efk988nGuen61d5KGmCbiq7Z/jM4oX95o68PcHF4mlYd08U+XL16/WKyK/tqNqdjzCsbFFt6GFvnW9kYS8sNs2pKt0Yj0Sbt5JKyOe+zGHHcX++H7kDW1a6q5RGc2WddILLixTNdHJ7GdAUyQD+O0zS6lhCL5B0Crs1cpZkQtLJZWzKFG8/ZP91US5HStH6EsnWmmHKKhgBjstbvBhT6LLRV35ko1YYD9Tyt3NmDTpeIZ6tN8i1ZjvucW5O5kmnOXc5ycx4tsXqSxaz+qNgoYMVzPR9xRzHbMe+fKTLtewthhxTkGH3jXOTGqIfCzFeneHn2SbB+6F06Ymu/AGdfQjXQtQFbGghblrf0iXWJuq6+kU1EOM4h0Xmprstwhnk2su1Qmk9LbLFwKamQ2dIhLgfQh/ezFiIa17or5XQ+uDR2ye7JZATrXGPX1XKdMbZZt9OcZeS4/3R/mGd/Zp7re0mngw1lszwdT0sJ7TW8Nw/pJRe13rd1xz6BrltYNTzQn6U5QMPTpM6o0spsxbPrh2XfwSYMGaLEEMnkvNzd3u8GWGujNUWof013H+JYnmG5vw8KpSGz/fAvEE9aDaOmNHNznEJdreFggbPeEi++ujUasNwEo4k/BOw/GSk225QwZW3ZZI4nhfcvrga7oe7X1LzgeW/noeAZj/fRwPpxmlaYvsSrP17KjphSbIGKeBqC0stNrTUJSh5P/FAWnoxW8asyS00BrMlOm5B/MKK82ebbb4XlZbpyPLRgA2i5DSVBxQzFXBljWgQ17cO/QPtsjgJKO+9CHfv/tCSqWdDak6hegZTeLnCiJqUrZQf7fu2S7WQeRMIkJspaF8ff7u3a/AAdsrI1xzy3rUcWgL6+dpq2MO8S3VFtQFA4l/loPK72udyfcnEGVOkLK5dR+w41Gi+NHZsUqlmTx3wAZf2AnBjYlOn0Pba0C2z3ckE09eXAdXGsucTLXO8r3ZLfdJjvYPErjTDPx7nysfVuKiNELKZ0HkJZ7NjnhOt5U62TSh8xZNYFiJgy3dbo1/RtJQ+q+qURDroP9DHRpksBk3pXb/KCNNqOTBBPqZ3et+wa9VdS4cWVntcWvKmMLk2OMFNGLDnJT8SY4wd4dAeC8/zSmtNeXx0uE046e1M5LbT0bAZWPjrv5uxoHbJfVMp8h2fPmIHaCywJYU5BcbccpES30+dlwR6+UeqgPac+Xd5VJRAi1d7LTstjy+pohA+lyKwUb+xKFqaF4Fr3U+0wwT+VY06Kf6c3+INfXhqaCql0+EiyjVaFFtowP9YvxDwRQKvNvXn29Hsq9Y9ae8q2MfEgFfZc0caCFuWe05s2gmTU8VEuE0xdkFAAlbKChuumEw2hpilDa/t5lQNcy2kIm/Joa4bX3sRSn+w8epEXgwopwVaGiVZJhk7Whi7ZMrXsW91nTcZDZ5/UAdruT7tZanvdWkHf9Cc3vYeiblcAVURdhdOsL79uk9DYPmbVENjyqS4STqoYtfuh3vdveg3XkpHczRZO3JbyYBV0U1WSCmfGFp9pjK5w9XD2+oxnXLK8kqEuDs3r1a1qOF9uIZVEOmqiXFIdFR/AsuGllPYtcswmle7A9dm0uplyVwNV4AxI4sSNyAfaIFp2pRPHFrmhtTO384F8CoNNt/MFOvWH2nGURRFN+9T5RE+cJ8ZzGSbV5ITuOL+Vo5I/LdqctVWRq8lZSCX1PIWF06XbNm+fllCq81KyQ/NQkIm2/eOXt9w7LNtBPafIfYiOax2GcoiUTKcTWXk0RJtWZFBKLWyOXgoSm3zGxIppwm1CbZ2F1J7EVLUyW1u99NOER8RcyXRxx6XBeW6eouLBrRRc+mBGCwHnjE1HbqFWZzNmQ3c/g7NCqvQtjsKyHpR4VXMLWYUEVqYp1PwqYuI+szO5R9ooHFxk2PlALZKkmcJ6rz2rZCynLtOqlrQGMVsHpIycB9ojmn3mRc7ZvYSMJ0vctI6sTpWl6fqygfKhHx+J4akH9uLwfKAWaaSjWmoXJXK0UqLYNnx04cpqnkxtJ4CHKUGoakIZmXvPlZFNM2yJq8TZ1/CCW7ssPnYqoksVrFzX5yaKRtakwKYmBy5ykbJ0ZHYdsmfZEVM6YOGRqor8o+WsMspegrU6vzm5Q0/H5yR0pgcSlr0W1KXhmaE7u0PTqlSS7XqXwAJ1zJPpZa3O76YkeTM82EPrwRO4oxBtBuUjr6mtB98giSxl7m0c0rk4zOWdNGF7bq7NaJUNW4reLqknge5mMhFsq3ryfcKw/2wpVQrz1QEB1Zx7d14H6pMujzTa0OWaZ9P/bKdsgl4nqN0j2kicWCfTdygUVVuCjUJ4pjPB3j7Xugpi1oWObSMmOEsMwlYDrA+T/gj0aalfdrRlr4G1ytTe7J/1EQRrjG/obAPtdQX7dKsGath1JpmqQFoJvFAUmXqFxzUhcomCgKpXuQJa00pFymI9jLLUXEmarD9wk1hrQsnJfr4I0Ak3yt/Z6SnDvmHadhGqaoqbld4LlV3kem96Ry1bpryBDWEArGXpjg2crSTc0MyUQ3qMht3LLPVfEpQwVDgReW0pglrHJDr3Q5esT5t7FcD13Ci/ctUA0RAKax/cBs9NOCqc2YSPtl30MkursYq6lUgrNVbuNg3XNOo2UVLNHV6snmpno6uCcu5UqYyo6G81AYHqlqZgCrkhGZfosYBpW/8pXySRD1KxlcwN2EIKV5XKAifAI9Z5qQaaWjMHPFSq5CNmme5Qso793ZjKbpX/DZUdT9Z2xTX6QUCBomjilOcpMvWklCg1TOoqLBtRQnOReqphlUjZlmGLjUq2WMwkldxluRvd6eohJ4clCoMeHFjvOrWfbcD0YMkvK1+v9eFRUVtO4v6yOYs7u/bxy9T/7FpgTdOCLncO4i9q62U/LYY3tj6NkZMICXGW2ONnvPsGUPlt5jk8tb5cXn/FVJjP55tnoeSrPswF2ufahVrPgOsQD1bdTlC1ijeDoTYkWRFcNNBUkc+IRdt4afN5RtZTnIzFlR4CrayRM5NuzVYMm9r4nwtc74dVLH5ddmv+jcXkHJxVkOr9pCIDIL9GmxhPUat4hGkAW0CLgRLdOx4qZSbCRpqrSVPMpV5y3oPf1sdF6lWeaVVWXW7dUrnPPcJ5SY5S6RzsDFSUUXGjy/g4oNtK4MHOI7fRDK7qPpm1kSHzZJmUqctn0dqPly4Rz49aVajdfmitr2K+mmfi7sDNkJjSg6mS/h0xy5L5LJg9oJ2BUk6f3MDjTqaR30Mp+pXtglKa5yBsSdpIbqydoDFeHJ7scJS5KXfkd64pBokAGrHaT4tkSjQjc4ykXten6swPU5DOLZTtPN4PYRnDcRz4XXB5BRA0c89jjxaWV9sIi5v2eeowkEvD8z5yR4x1jhUBrfXTQCo8p5aGLBi77lralZVi4K5Bss4PXb7ud/LdttGSnqbYHzIHzUlBSQik/KdIs/Dr5PPZNmaNVC9xvcdjSIB+GJ13g7VmMBrBN/s0lNoyE8NMIYQ4L9HYEcGZ35cf9yCvxas1K09cuLNEWWVYC7mMd4NsNkOpxIO1/JcUTy4NT4cUyIMOiyg0447PJVtqpjKmoAowlX4t73x/FHp8ICp9xkCJRxYaO3DzWNUetUWR0eSmhdcc18rDFzlm3d8vLx/ix2yMHabBD9wXN9iq91tSR4CuCKkwMS6lWDuqLQx+GNznlvZjwXxvnjkvIZHjz8Q7rG02G4nxTqCs80ZZPtKchEJ6eQxQn8mSG/0weNlEXZ1tUDrZENGvjp3T9BhZugXZtgbrHl/t8Bk/tJYyKISQ0WDZuLFvZEDYxKI9nEwukclzOm7BXxyeIxlv0PtRwZQaMfb2YbH0XBeVBUTknixMxo7O+d9hnZ8JPQutCQzLhNi1LwRXBagzRcAq2aRUfGbii2t3l2efJoL1g2P9E2UZYC+nipIt4htBIcxwDUkWZSLnnXd/GIu9jaQ1zhfmzVbgpueHFu1B5eFLfUbH9P5QsPv/2WUHY43zoiajI7OKUC80h9SMA6VjsOgPZOK1ah/fMn/n2Qgk3W9yllctjSHlp4HzkRdrRK8SpELZuUzGt6OBx5M47+W+fJ1c0Na78gNLDxH3DyU9ivKEQm/xDzFMEfJ2OUei5HTiR9G4UY3Bvl1urRwXzUoSfdp8qe2GjiV0GU4W/LWlh6gPmLQaUbWTC+ld3T9vDn/gy/Jon8T1jTpABR6fd7EdaijRpy0KoByXXB6eXtp/1TqdalJjfz5SEibrgZB2uNWKEhIKQe4PvcC6nCltpFyxbx3eNJj0x3fsFEAv7rIeMthqndVQ1ptRfjKVMv0qXszCKBb/YPsU82YXb7HBaTdShM1AH5tvA48UUy7j4mF6oOkQV9qIsBuBlGVcwaperHahe6DOuv7DDZRPCqkNlirR/MMJNw+Tn1K2ggu1TwXVlsizjNbq1ztqD01RL24OosiC/+FwGpm2q/tL0XLtay+b5uENnEiVIXWJ9in7Z13sdSxR18JrUwn9SvGtFOCUifB39u/bcqeT48E6YXIjP9rvn1D5ZypZyeqN9jIJIsxshzqkTForivhBOXsDz3/oxJNXqybAjT/qanPwQyh2MWhzRhY37Uu4jT/rHGBQBVJVrVTi0+XpK1rdCPmGFE6qI3iVdoM2r5oAGz6tKAltmIZ/1yXPjnDVV1x7wrrNs7B8K8VqlQDNeInl92qfbc4OZyKx6/xhsfla7NZlptrFVqYafkY/7rHWywf/AEIEhW6cbGv+3MTzUBUz6/a0EQG9PDxBc7pF1pQRzOsBXmk2SitAXWZUpFTBWNgQZzdkx8fhPGcag+1kAOuJsxcYKG+hI5SciYBeGp4intYfTwzVFho1CSznEvGqVZpWRpfBD+gb0qP55EeC0KL5WbDENVfXi1qsfFBSEdAyFQwvEE+rU7VWOb7zUWRQN0/tYS9SpgxsG0dK8KhVPkig0yMpe2zqoysRYJsRWfVxV8nMOmTt8vQ/M66au22uKW45CVCVyrNO3ysMZNXshd8vOPrMf+Iq/7mN5rcd9Mr0pRYYqAroJeoBsr7eKhAL1TGcD9IpcLZpZVUt3nzWQD8L4TYGXQ/tG73KrUfa9majyWcK+ZeEp9pZEau0ZYjug9oMi5dWAS/ZSrXZF3/Qsf8uc5UzApzPSTufXyenBq4t5xXQVYL0MvFUyffraTB5WfJWL72EmG0ypGrDgik8jo04xe+x+rdKJCobuO43DwEFP01o8jzPSyu3S8e4KDxeLJ6I45u3Lzykw8dPsV9tVTWuLXWqJ/nH/Ptn75A+9/pdTdOsX6ysMhxfXHnIy+H2/mRKWl73zouUq2x4jl/+9O31CPF+5z6EbgBR6aOhVauP6oC3Lv4k+GFAtyyPlesBnxNUbRUCu395NSIte0d5oTNN1wv0R7oVoXv70x+/uRpN2CPlj3k7Ar50bEGHQJGoaQh2XTPwA8Z5zmE6A9Ns2b38Im6crgc0YaAQtHe+/xguD8/y9m7efvHm9c6ZAMv97WEh6McjmA5Jqh3vZ/fT5UPMZ8+bvYuns/27Cxw6583FVz9aY800DSHBmabrBeIpgpru6tX1fto5g8GPvpeoLYG0LD0U4dRO+bTvvOzPm+YRGbpHIybYTpAEcz5OtfJuLPrBc89OLwIKl6hHLW9t/2K/n5xDWidJQZ+LkOEIDg2F05I7s/p8+Em/IwCl4llMN1+iB7R9IiyybkzMWaXdV01Xc5kOSZjvgx9QciExinQItV6Ptt5hdzNamu8/3i9mMx3zD4rnOxG6XmBoO45XThIqTJ2YqVymAdaRyZeXnq+LipkeOQaANB/uDqdkHqx3Y/yrN1fezHe7jx8OuelMbg9I5veNP7ttocdvhbe17uT5HoODvJzmVKRwtNH0Yu1T1i6F+QjRxMPtp4/H+AgucP367Y038W6aLN7lNgVz694/hyh9ZgvdtDluAK2IpiPGyQHF00malag121yofeof8XSAiBTvP33/caZHTh64e/XqeoQwMc+JyMStY/+7xUt07pZ6OHu9XKb83i0n3ovCHHJtlCVzNhL40q4w39JpgHw8fvp4MLDKHTYdGbcfp/0Ag+c9dmbFc3gc0I0QwQ84eKr6/OdEXNjSRymdZlEpkM6avt/mAv17RWK+zSfvKC7zKRDQOo2gdZ2D84MbMJvdcjrubmsmr1vyj4syfM5I6WFy2WyGALY1T50gxEZw+FIvNgFzkr6tTI2ZTND3+ZWGKwvOe+/H8f4x//759fcgpifzexTQtxNq/zgu+fQDpWORQ9Xm6d4K9GZU0w7yObWNoEPyc16CHhWX3W4FQL9vvoguWUlVGtGS4cmuKCWu/FAzTuTnlmVeIBFrx+dMa/P52Wrf6im1jfK8JXY70oLWhF+T22lCtQ3AXuSCLhRUldXkSLlwg0wZGHqOZz7d72x2Jh7nEJZwTLCa2YP9kx57lcdgXlUCoPvxaDWPaKsccpGA/mw7mmd7r4bMb0UVkHkc9vBvftmUPtL00xRCjIe3fZ28YdfU/cw/Nk/rImoHETKPACqCkn3yxGirf4ohRG6ubBM92qO40QCrlv9Tu3LxAUBnPVi6oDJKV3b2PBPO6qaQ1ya5XEdkNckRMrQcstD14I/IKf8/diUtBT3iKcQHRcfKIDnngTkMOn4mK5ycaEK3WKxPUKiv8f4228FPA1wkwej/BfuE3sZM2/ooxZj2lNMcckqDs1nKYNzYG0JYTku2bjwpR2799ny8m01Ydj4DPUE848q3pDPJd86QkWetlTmMKTknEpNstCGG4zynwQ0uGp3LZevpdD6ceOphEs3kp4knbgveVXMlLNz+O1BOyyyNxZH5idz+HpfTfAjcv2mj8BvRDl6/O893ZGWwezKUnyCesAF0tU5KkfXprPE5DbnWyGHVlLHTMDoX5CzKmQptYlDnzn3/UebCPjU8j6W/sAO0tp5mGc3BbehTxpFP7SzdR9kFllCfaBiZJV7yJTko+UaavmT2djAyMvaJXfeoTVybqZCFjCy0JrI+xQkHRU/Wu/BfiAbPW2oNBWJRb+J5ZmyfiyqnPTU834E0wpYGC5VeKb3Z0yT2achHQj96FaNn1Q49JA3SAVbaWeKJ1EADfzocFCx8fopPDc9PARgqtrQm/UcyW3z0SugmtC7j4LwfmO/JHS4c03vidtgyttlkc1QlPINuN9oU5vsPp9NynJ8anigiHcLKoFXAVEY8czMSWGOzdSys7wZuPla/nZ313NoGInBDhdalUf3+9WTifYxhXg53H58anjtKfhJfg4VuLGvZ2jR4xpMnwkijEceYzoJJsoU6ERcqU3U5s2S9ska5qyXQ8XAX3A4oxU9PDE+/T475LKUHXUcWZtZE5aRSmwpfhpVOb+YPZHORGFEZEVnwGAercvWUPlCeQ2ShHHh6CZEBshtYZMa6KsvFla8UpTO9zVwvnOw3/yj/i98UxoEOeC8Nh8S98NDmbVpS8nJ+cniOkEXswtkq7iuhksUEJlX6cU0UUYTzjs2aeyc1z6K8am0QtPOTi5ccZMeSPU1GQPfPDJhO2SJ8oSJnqEHU+39pvsu5F6y8Fb0kBGkscK/xGGGeWR9Jzvpp9+TwNNZ676tgTw2XOK0Z7rLBPy3KYJQjJpi/NiwDmIqGHBG9z1XYAdH9x/+RJ5r/4s8i5KLoR08PT1a7UFGUFn8mlHMi61EUlVjD2RAwej4KkZsDss0ZKfCwlKKpMv3iTydDx+Wv7kTMh4i1SZ4cnuSqOkPFU8Z0KLBGBABjooA6mIPzTiGmkAKrhYkaopNvd4B+Gr2hvNvN8kye8mf0mf5/fFkygoezw96J4PZJUswMJ6t/8dqOMUI9Gqnq4RLjQs6/fWn/WjR+1Z3ptDcebyrUCDkGPDk8ub+Hr+tffMniVOnjL29FOoblDjMZLr2FsIh3yQJqTnFZwhwI9z/90/0/L6u9HQdMkZMnAfTJ4cnnc9atcG9/8gXjGYffCLmTbLbZykjIEMIskpJegJJqxzzPGdLV25erXAUy606yd2yoltH/d9G/+WPFU0c3IrIgoByYRPOLkGQ0mUkpLGGOLtmcwIp+XBLl5Bzs4WS8HEmlfd4iHG9HoPlE+iExwk8u/wlIVeaszstBHTPI/8Zp9hCjGYdBYlSpv5fU3pwPv3l/3asr0Dc4GLP8OrJ0gvaEPjn7bA0AFOZogNIpgbZHanjPtAUzOc/ZEau7aLaJ3ddpyX/xxbj2XiLQtwfO3N9nbN8PT2+9K1uO7t4FNqb08QRraxGYEJPxlk/4gieo7C/HR9bPH/931x7Lv4UPmgs1j0j+PB0L1abMu387Sb3iFKFNNWT7TMY5L6l4VYkWVRZd5W7+ZmpdQgKenuZhnXYIT2+9F5ZRvD0+lDEjSMY6WeuunJ+KkoAZeI0vfzsa8wRZSj901eRG0bUxLdWhcv2FXqdwQo1ZTRkNG7ajzMH0o8WfIJ2hDC/KRZkOy9BLTnfIVCeDRWgVsSuAIpGtm0WZjJSLVqAK7qs6/FME9KpsgDkHZiDz5ulGlnmGYSCKyxVjmPJSOZ1Zmny5hY4VJ93k4nIMLFXLOaq1ogfOT4aeIJ9h5XYaOs1mmGyal1JlK4aLUlavfdLo+YSEkecqDN4qPTTzgd7yXIB65sxAT5FeJ/N26/i9jNPkIKU5qFa+7KAiaCyp+YIoknF+WWzCcbIgY+I548yDqXAJOwdFX/JCBzr+e8ezNT7DaFmPBYclcFVD/VQNerBo7wn8PLpkiXZ0MgsWsOqxEWSth/QTzZ/WlbrA24vWPFgXojRR5Vw7E0SAGrupJxa4yql2CEhtgFfMbZrWU8az9KCKCKSBIUTRXaNsLLR+w+jXhhgQ5p381ckWWuMjUCWhdWDeU8Mz9noIKj5trC1kWFodU1rCtHqudfozDR5S5J4kQRBkBFo3+ump4Rl6DegE1jGgbikzetDsuKgmGWSXW6m4SmAQUHCTB2XUM6ZACagfm/fU8DwyC6nqgQlvxlIKuUxAIffCUF4OCx87oRtj3hp978lab7UoyiNOKPZTCJ8i/1OH5WAdAu2gzhMVDvyPmTFn3SRspm65l05fup3JssQ+50/HnOL9UunN+gxPDc/vy8QcLBW1k8hnZz4C8Xg2CTr9i1wk6c+Wu6H03bCkm7ERcvMy5zqKLMUYnpx9/k12o/eD270etV3rjk/uKaVlWUKAnQSc1j4+0YjS/M3+/tOLwe8dDgPm0+EgnkyH5cVwCk8Nz8O7ZXix34+IwgcjXALvhMtyPNydhjf7fnbhg1njYYZkcvjo/b3j6SiQuMakLDCbJWX/1PDc7c047sbJKyGM/Gg5/86Rfcbd9dgi+CaW0HDNyz1cXU17YY9ym1wWem0ZNmpt0JPqE8svpWm4nnbDTge0Gjc4znfIrK5xmPb9Kj8zUQrB23E38NgzYdxqg4j0KTKDFC08PTynHMZpz51ZMjiOLDfEWR/Y5Q9258/h7CcRe5fjTho/+AeUqTQqV62D+54enrvsh904cPeG8DvsKB1wUhKe7eCNeXSqGLt3HMbTzHBqN0PHH+U8H0+ZM+OTw9Pv0jCOA3NqpSznmNEVUxSOBwzDD4mo4RTDMEgq2WLHH9VwCZ4i3dt4IsdkBaW/A3nHjojnhY4E4HW9P4RUvZIdj97pAE2LhT9fCaTJwFOs1A1EfuRxZ0WN3HqFUxSDYOjY3XQmQMlB/RCVK94qTIonylNwY83Ts89Mg3XOw5KloSB7XqqJK0WOtmx5ejBzCOxelBh0Pg2s9lk6G9zTy4egJ55uiFhkVBA5eOQcE2eLKn+TVqXajY3yTCiZlutsj2clkJJ7cnhapmm6MlNUOTZM9iZyyfJEnoe6s+tfJTff4Gxzj3OdjsmjpJ8cnpmzyMOX4/FU+4+k+4WyS5nX+7nY3xmsvG/WoVBioO6lnz8dhEHKkeyTW+9o0O7+81/s3v/59wZLMg4tlalEWME8F6ui8gcW6mftUDY3P7+Ov/7lgdtoM+LT2z+R0P79f/gT//L+NlRJbSSlfBkdxnc2AmFd7aTzTOq4HzlwXr16mejdTMIAxSe33gWCv/fyGlQApAjdXA+ndwlWvX6Cz82FalNh6lTZHAPBgHVkzJOzT8bThfv8/kNsx+3pH7wOX//Vb6Oq3pwv917vSvE03ZiI++9O5m5eZaWfnIGSodtf352++To1cvYXP/8ivxj/5XcJ1r1zq5/YhvKdTYkwZv7VBPPBXOr8gn/vcDI1+Zfv8HSX1uDy+uraxI+//pAqkGfrfSveqXtEGwGwLCzlAtuk1JO5OHtxv/yGE27qjDk9FOaAYNvZnWCjk7rRT3xEGpXoCXNsRbgKu5kIjOf99+AOszJAHtFPzEmnFlFXGha6Day8JXqidNqfYR8JUX7v9sNw/DMwKS5v9sfj65YUzqaoKCO3E1YdsdFOg7QupXCcTwvc1CiByTr/92ngn5T5C4XTRLP1424cBwin5bCY/e2ahDZN77sod/MLcGvJtPMeUpjnYOy/rUNtqNAmzkaz/cg6TtFwJ1pMOeZfqqG0kedmnRUg+/tPqmpHYRx83Y0BFKFZs84c4Ae+adOdla/x263IM+utmSaMThTtnPdytklSkpuiLVOw0r33QDljLyOWEwYh2FgTl+V4Ml8erY7NonTicR8J9fmp0naYIW5ymk1a5iWPN+9RpsEaiolEB4tD3sLpFwuP/Pgx8NywSM4naeYxyqUUBkuG3hswUZXr2PzeUi3/149nm8zR7oHcrUteeW2cALV0xTogqHRpQXt7hKbNORE8Fy3DKT55WfbpLsSdRxPD/f0n96NP1jt5/+8+uC+GnI1tpXhpNd4dFm5AtpTi4bC8+NGfc4KEa5+fDm4/UIL+8SnmHYVscrLc2BTc1culTFGNczTOks4CLfachWCWFsrRQo6RqSixpF2EyUcmu+1kSwGUyDFQMdOqcF2FmHvwdUBi4lnsOsIx57yGJR0BC8oISCgHvgwFf8rQ2bOuv3JO5E/8NMPrHN/PV5Oj5XT7wX3x4jsCZijB6T3GYFIyOrBdXj8tkV5m1gaaLMXl+H64frEYsIMDM9/F5LnJoem8cB0lkzenwGUVE+OJKwPRKKDLnJCSyVgGSJb7MT7kyDxIQzFy5iUR8GPkuUTv9WxWKDfocwN/IQO3GNsINNQNXlFJPrZ+I9RWYfznOpNa2gIy1W/QF7EInYY2y/PROoqcxNd8GiQ3JN+fI+JA4TQMPL8p+WHvF0smHSOaBRyx6ifn9jQRxbwHg4NJIs5EkAEHbpynmB2YJVlgReBSCtH3Rwa4wZMHUPMom8y+DVipgL80MuvZl4mcStIDGCEkYiGTFFPJrWIhnQqPRcatV7vjW2ZQ+Bsz5bZI5fWZPrTunUK5RCG8SjdF2T/5kCxjhFd7LXjKo+tKLrpKRLTuD7KZ09+aafLOITckpJsderoK483emxOatPMnZwwtd4hpmNLHu0O8Ae3k5P2e9oMdTU7+ejfQCcO1p29ZPCweAdLg0/3xGN4AqnAo24dzuOfcqN95Yqlwmj+CWFKyhDYuc8ivTR2nStK0OPLdWOsIUqLMGQadbs6dEUtaBx4WOFEIq6TcfyMz+1hQW94vN6JSNydEdKVknSaAGpWUUc5QZFRyqN6oJCRlz9A4RvBEs9kfTPgw3exGxjMtyyuPnuK43+8HshTmYbAeyMQTIvz46sO33/72u/9qdtNe8E8RrjwOOU3Dfn+d7yhER7c8cirPBu3N/tOH9x9PLyKK8B0LE3Dqecc2sL+6ptscKd9ltGJJzlg6HE+H+KoOtJKZyWh3QqCaBnOinAOw+BsyMwDy8SQSkAwLqAeTMXjJpDLDVlofEXleGlNXolvYatfpQIwnmnUAhHwKjj8v3tJyjqnJopbdE5qnaWFhO2jr8qdrmbrpAXJcgh95FLy3w/gP4r8axK48GpNuHNDdx4N/BbBHtx/3nqW/FnIOpxS98zc/y18vJ2bgsTNK1zBC/nAw4z6zZNswsUJgFpGHq+Ci9deviZZTgjzz23TD/gbDp7ScWM8JuOUJKKYkOq05kXHjaChizpGYOjHubyYMd3ccifH9y7LlcgKvBVl2jKfMigdr/TBMo4MUuP+PxeVqIUH2w3YeKYR1BlntOSOPg0BYkxNlX62Yqn8vs6wNoZCQr+y427EWVU7DEk9Y3aAvTRoL59r3/vW83PNaMjtvd9PA/j8NMS/oiy/Weh7gwgHE/ke/wPd/zYvRTlkCVCaVLtkkUtHgwjZFhERody9//BXefsO9orMz1vPny6IQXHLWaKHM4hYWH/qr16+ucB4gEw+aQucGayiGxPUZ7trvYiOyzvtptxsgHXmp88gs3f+l00Jna1T7NLoknHSml62zCHm1yaD9DA6q8bjuD1KamHDcjYxPjhaPH/3PUgp+tv8HLXNgaaDv0m4a9v/Jf+u+/h+OLHYxRb8bWLs7xRnC0bOUGM23X9PdElmi7Y68H17+o//UfZOPnG7ekRuvryaIhxnnFNWQwp2h2yXjtLd/A24cX//0Z/Z9PoVsTyP48Wo3Yjjd25itxgU4G5qT8c5x+DVOVy9vcKaw8D+h9JJDDi4kQFcXrjSe8LRJb/0wTh4i74eGZ9yWCFGTt93cBfmpQn3WGkxS/dJ85JrxyX0ySDxm229FLH3CcZxubiB9Yh3KbFiNwVgKNB8PB/zqxS+HcZzczY17OTGh7mqKfnzx45dw+vaeV3ZelnC0SAstx0O8/vnuL3l5X1+/sIebfaRoBuOv33x5g4fv3xuaM3HYacDMZj5m/+q1+3Owftpd79xyNbrJ2An81fWLCZY7xgQgsTYRUTAxEG+biM5P0zTYPAzDZDKwetToufsEokGbi3/Xvc0oPiKX7az1jBe2+E3jpYJ/+aFlBuRjAnLFBpttqupcXOdkaH6tCqfI/5vswQ9X/81bc/c/30KOo5mX+9tA0Zpwf3f/4r/8k//V+kE4I+RTTkN06Pc/+oev4UDR5ER0mA9HC/lk8uEUXv781T8FPzhLERK4ga7sAOP+7Vev4I6DVUp0f1oCgbEUQxyvXnmLTHzOyURCN3B5b5yu9jvwaVmYExHmyJF7IhYnsoMWVzgOzgTOTSZa4aeANEIQgHRG6PqVm7TNeAyi4+NIHaGjeCYyWzz1+CFuyzQS0ZqQ7Ge4yOPrKMYyE9QSf8CiEkbORbMcT3YYLBo3TPNvf/Njh8y0+/Wfud9yD5d3Ljk3em4t9ExrpLvjCVholTs26fb+hQVnXf7239h3t+jj4DyH98wHt9ZFb8z9IbLP4qgJ8ykwtYR1CJy9u0+Iw5j54cIftz6QgeMSROC6sJ4ZHkPLyeIpZBlgqXUWUNVmYB+SzZoP0N5+PkYmiZ8UzppbFOVsWgetFFBqQkce8MN41jwl1TCAaa/5V+/NMamZn0727X4cLMVhGu//6UudiXT439j+JZIgMMfvDnC6V/s/zvZqxw200fr793+px5v03YxHfoDx/PhwNGZeNPS9DWbwg4ccIaa7D1k4FId3EY63IYPdzexaA8LMfYxoYA4ZnQPCyN25KKS1MB8ixmPgjEtELD3OKt2RVok3NUDgyAcJ8iKtfJtJ6LIfbqbW6IxpOUpRNTmzyZf3613O+KvIfJ1QGP+1hzo0Z7a7aRwtLxQAe/hnUNObudVH8v2vRggnGeZmFpzGcWKiIxPyfpW1sW55b1KQGWlgTLjDexPu9UYDG/6AnFeBeA9BVBvnjydcjpxZEYWngMlEHrUCBCHxAoGcHOUUJPLOYbnzkJaljKotBy1NHSVqyUX5JeLE0STIUcfPVZJqTWNRt3jJVIHeXA18nQJcqxlrMbI8vquv8bJL0S7Z8hTWFAlwGnm5AyGTZeA9iOIaMKEzxZSQY4ITeWRhkcQ3NA3TfsSQDD8+fC3p0QjJpMD/z3tXnD94k4IkogzZ4WqaYF6kPH83q6CTWSDFRQ6kQGkmx3iKyUXRy4bICkY8RYzhi8ccgI9HMp2NnwBFBUHupo2x1AiGW0xzlHxTLka8yTERde66HNf1/GnKJ1QrD6tx9v79vGIx7cCwL5/HPbqbeNhjPp2MyYc5xwzDMJ4Ox2lnpTC331PKk4F0SCHxzngV5gnz4d4YOnF0xV3vYV6YrMe2tdvxrdLppG2eTJ6IlPjpiUJKGu3l0+m+UFMA87uw1kRlw9RwtYhGcABmyq5WC6/U5trU+LrLXhJtJhUQmZ2kERoa5MymHGa+PxsL+FICBmrjyOxZ2/RH02WwuCVO3NmdezsvA+cM+MwQCez1Vbo/4ZVjK5yPOF6zofEdWumKwyFFZ4TlyTE5mN3Ibd6j5aRjmHHYlYxWVJEh7YjnM4ywQoEG1hk0iEmfw/ki1Z6oAlryE9U6FAeQypS8qpYK3DoJTWawdcNdoKrDlOqDxusZmjWujVQG6nywNjqvSlH0tK0HpE1oIx5rkiVIgHDtwXziNe9E0XtxnC54uQdLJ2OBQp4HL8rKiTNaaDgneuS8MHtigxElzmMS7sJBWDDRDvr4lMWd8nlDUxSFCanRC5+/AChCNjpdMYlblI0ta8atiu2QqAfnVGrYpCm17KhbrUTrEODCv0z6clTxbEfwog1nusmMDGjuBnzKkuGDJJwDCv2QvLXtGgycyrwJC3YxiQZ+k3GWUhwMZChcm5m3sgTatkG2yIEZEygTs29JpEElnCWK48Q7p0lB8kbJCHWcB/1JxhLrXbHF8a6X+MTNGo4q5Zb4AANlzlLdz0r+XCBKxZ+TZtjyrq5EcfHUD1Xm44nJZUhBtUpbtgjazvODUnhcB9mVxCeWovjvqjDWScGfvIQgMDipt0w7Or7P+2L/hsxH98WLHE/HEEXlP5DKroGHEHMy/orCMY1q9JyWv7N7a9Jyirw5pBi803wBkvhXFrwUP6EWRDAb7+XwnVRXfJJTIAdROdNaTSqe2EC0YjPqgHMx027a6WYKL2bGE7sNEizROi2xT/adE4sqQKh7RrXkCjZtLLWNXYavcdr5ncP3RqbwjG/Bv7VawuKHLr98F68He+W+W1KMyzE6GIdh58wtN8DNef8W7F4lMWTzSd8c4tWAI3wIrGM7x2twznlOtwSuEPm3oA6lmIm5SzR6tCkk6XBkRVtNYvLGamqj7qqQFUo8pF4iGyRNzWXtZYbu0VQUtqg6LKN6vCwY23BotlwttLGQ9Ady/2WR6OpHXsI6Hbyr2Bn45lcvvvzJa4sfPoT7T9/ufgYaM2o3dr73v/pq2U/jIHLJaT7ewdG9+PLGmbvbeb4/ulcryYnhXPDbed6No5Xoi83aBLu78kjLMUSTzACm1CNBztjmLiyTt5wJYJ1WbhjlEBOlfzQbtKvBaUpI5gNJMosTJST48MLWglsz5g0NuBVM2dzUobPqwcY+oaAJbRB7LWoWzmXLXOteQNupjgVNgNfx6u2L0eEVxGl07kXzVOKSj/u3r27GcbAaRjvrQvI7lvXdJ29N9oPp6nsmx900MPPbOO4KmxFmLkc67ymHnE7RutV81EKiiwGNNY44e0rg+czmUdh5HWXNNF+sJ0FJqLKGjjeQpTRlalCmYFBXdINyhieZF8z/lCCDHoDW968mhOtTaBo5q4VqQkB7/qGr68HGOgFemP3L652DvVu8s3DdeSwgO51e3ux3XvOjzltjZ+tfv5y8mWHmnbR/PC/UeH2z08cTBWdxsB53+2lg18UdiL5tQ+XbJj9M0r6UU7RuzqPNHDxFyVVksIVn0TYqrnZxxog/vJiyGZDLmNlyb3i1OAVUbdO1AonG51YhTkVIYjWyoo+ADclinqZuDJJveUAgQtOdogzAtdlf7ZyFHdeFyUxbuvz+/mraD5IfYfsEAu/G3eitmdCNiDBuWj9gCNfjfhg1vy1Sq/vgdrsJaAfOz4GGDeERgKZx8oMOAgoL2jRlsA6ydRL5bicj8z0PXEDw1jrGk09l6EhL7Zm289U0pPFaSbMasDGeEgVhylhdfEVTXBLCemAo6x1b5ZS64J3MugE36zQw0rSzR48eAytbjGYNHPg0cLWb/DjJICkuMmY+r9/seCNEjgcEf4JVitUPkx9HzvvaZeHnGYf96306BA85jHN2KxFKDtNmN9lh4l5RH+8cznmAYbQUDnxaSEui8/6nEVn82ktz+AkzSAsJT2LMKvFWXXUpL5hBip7WOcicKhFnD5qok3gsrVPRxaZtgRNrEVRGjLLVZirELWifAueb6/5QLHrIw9uf/y0hh+15oLFOYy4nOPDcUOgd+q/ev+OEp01f/v2vfv1tIkxmTHkgs9JL+C0NA/cuDnb/5eEbTlTsxi++ur7/9jY6C6fbgF32gBQfPzrnp5vrYD+SyZMbrly6ywGdWWadR9UiRhJ9OLSOM+4R4ZSN4sl5Mj09xDWfJt/iBE+uslgrxaNit3pak6J83T+1hwKgVpiac5Pksu7Tajydu+v3B/4G567/uz/9X/4FGuN8dBLumuK/NL7gzco7fPNffPqfuKTs8Of/2Ve7u2OGmxcfvjn1lDHFh4cDeOde/+LuuKSQx+u3X+39xyNMN7u7d7eB2laoQ0H20rzk3f7lMp+Cy97vRxt9ADdgnA8htvhQTXXkGhtbqOejbTJS0ckiT0w8+jt2w+ilv0qcum6gfPMoY1l5CFEGzFR05Fb7V38l5xXoo9BcAO1mVcsrYG+dXF/BN/buPX/15X/91//shNSkVjRGtjKnx8L914tm9t1k7u+SQfuz//Ad/I0t9llTDDxUTnar0/eBBb6zm5wJczI4vn5xY+lIm4ws0XXioypCPCah8nDpRurAbnIJzDGuBUgpqu/4hM9JTY4JnYTsGrvwEcBBahzLcs8ST8mJi4rk7louzlI+ruGYnouKfcJKe6AySaeURpq6AtUtq2ydNVZ4/z+Ge5sNvf2Tq3/9F53YSq72L59Q+lfMrgAw9tNf2m9OBuHqzfDu07xmb5V/ty/x2+FX6aSn5eWj+XhKYOyAN4e0VPqWZu/o6iQ12XTI+aRcswRmDlmW2ZDSfbHnWmQbU9CcHZtWOfrUgxGafnPWXc6VHDGVoF0TcGrCWDw21MN7qb+ZZm0NaFM05/qp6wIomsYQKf98+mvnPZj83f8Z3uyU6iR8uiN6NOTkJIJV0BMofPuBGQMmvfub7F6+E+8nNKxF+IlXRxHHYdZNkPPi8vGejoeM4TgaHMdTIceQJE+BdkkcCcyBGXb8PHPIISbMgVenNNhRVRnloQskFsmsBRn6qWk9UqqXjA80Nf6UbQhb+N2dZkw7nq98mZLCwzWWV6tXN9XHm80nrfmC1Tr/e/N8PV/P1/P1fD1fz9fz9Xw9X8/X8/V8PV/P1/P1fD1fz9fz9Xw9X8/X8/V8PV/P1/P1fD1fz9fz9Xw9X8/X8/V8PV/P1/P1fP0xXf8X";var Gy=8*Ge,Ub=90*Ge;function vf(i){let t=D,e=document.getElementById("stage"),n=new Al({canvas:e,alpha:!0,antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!1});n.toneMapping=io,n.toneMappingExposure=.96,n.setClearColor(0,0);let s=new Ir;s.add(i.root);let r=new Qe(16.5,16/9,5,12e3),o=new Ul(r,e);o.enableDamping=!1,o.minDistance=105,o.maxDistance=5e3,o.minPolarAngle=Gy,o.maxPolarAngle=170*Ge,o.rotateSpeed=.74,o.zoomSpeed=1.1;let a=new nr(16775665,2.06);a.position.set(160,390,210),a.target.position.set(-20,55,0),s.add(a,a.target),a.castShadow=innerWidth>740,Object.assign(a.shadow.camera,{left:-224,right:224,top:211,bottom:-211,near:80,far:790}),a.shadow['mapSize'].set(1536,1536),a.shadow.normalBias=.27,a.shadow.bias=-18e-5,a.shadow.radius=2.8,n.shadowMap.enabled=a.castShadow,n.shadowMap.type=ds;let c=new nr(16774118,1.3);c.position.set(-2,3,-3);let l=new $r(16775935,16443349,.58);s.add(c,l);let h=!1;async function d(){if(h)return;h=!0;let x=atob(yf),g=new Uint8Array(x.length);for(let b=0;b<x.length;b++)g[b]=x.charCodeAt(b);let p=new Uint8Array(await new Response(new Blob([g]).stream().pipeThrough(new DecompressionStream("deflate-raw"))).arrayBuffer()),T=336*256,A=new Uint8Array(T);for(let b=0;b<256;b++){let L=b*336;for(let _=0;_<336;_++){let w=L+_,C=_?A[w-1]:0,U=b?A[w-336]:0,I=_&&b?A[w-336-1]:0,N=C+U-I,R=Math.abs(N-C),O=Math.abs(N-U),G=Math.abs(N-I),W=R<=O&&R<=G?C:O<=G?U:I;A[w]=p[w]+W&255}}let v=new Uint16Array(T*4);for(let b=0,L=0;b<T;b++,L+=4){let _=A[b]?Math.round(7800+A[b]*51.5):0;v[L]=v[L+1]=v[L+2]=_,v[L+3]=15360}let M=new Ks(v,336,256,fn,En,ms);M.minFilter=Le,M.magFilter=Le,M.generateMipmaps=!1,M.colorSpace=rs,M.flipY=!1,M.needsUpdate=!0,s.environment=M,s.environmentIntensity=.73}function u(x,g,p=!1){if(o.minDistance=x,o.maxDistance=g,p){let T=o.getDistance(),A=_s.clamp(T,x,g);Math.abs(A-T)>.001&&(r.position.sub(o.target).setLength(A).add(o.target),o.update())}}function f([x,g,p,T,A,v]){let M=90-o.maxPolarAngle/Ge,b=90-o.minPolarAngle/Ge,L=_s.clamp(g,M,b),_=p*.5/Math.tan(r.fov*Ge*.5);_=_s.clamp(_,o.minDistance,o.maxDistance),o.target.set(T,A,v),r.position.setFromSphericalCoords(_,(90-L)*Ge,x*Ge).add(o.target),r.lookAt(o.target),o.update()}function m(){let x=Math.max(1,e.parentElement.clientWidth),g=Math.max(1,e.parentElement.clientHeight);a.castShadow=innerWidth>740,n.shadowMap.enabled=a.castShadow,n.setPixelRatio(Math.min(Math.max(devicePixelRatio,1.25),2,2100/Math.max(x,g))),n.setSize(x,g,!1),r.aspect=x/g,r.updateProjectionMatrix()}return m(),{buildEnv:d,setBounds:u,controls:o,position:f,resize:m,renderer:n,camera:r,scene:s}}var Te=i=>document.getElementById(i),Af=i=>document.querySelector(i),Mi=i=>[...document.querySelectorAll(i)],ve=(i,t)=>{Te(i)&&(Te(i).textContent=t)},fe=(i,t=2)=>Number.isFinite(i)?i.toFixed(t):"\u2014",on=(...i)=>new D(...i),pr=document.body.classList.contains("cover"),yo=mf(),{renderer:zl,camera:Yl,scene:Gh,controls:Hh,resize:Hy,position:Wy,buildEnv:Xy}=vf(yo),ii=Te("stage"),B=go(),qy="./data/sim_bundle.json",Yy="./data/mfg_bundle.json",bs={head:"\u51A0\u9876\u4E0E\u4E0B\u988C",eyeL:"\u5DE6\u76EE\u4E91\u53F0",eyeR:"\u53F3\u76EE\u4E91\u53F0",tongue:"\u5F39\u5C04\u820C\u4E0E\u53D1\u6761",spine:"\u810A\u67F1\u4E0E\u9CDE\u7532",tail:"\u516D\u8282\u5377\u5C3E"};for(let[i,t]of Yi.entries()){let e=["\u5DE6\u524D","\u53F3\u524D","\u5DE6\u540E","\u53F3\u540E"][i];bs["leg"+t]=e+"\u80A2 IK",bs["claw"+t]=e+"\u5BF9\u8DBE\u94B3"}var kl=0,_n={},Si={},xn=null,Cf=!1,yi=0,vo=0,Vl=0,Ae,Fe,Wh={},ge="",Uh=!1,ni=null;var Ms;var Ji=new Ee;Gh.add(Ji);Ji.add(yo.root);var mr=new Ee;Gh.add(mr);var Zl=document.createElement("canvas");Zl.width=256;Zl.height=1024;var Zi=Zl.getContext("2d"),Mf=38,_i=()=>(Mf=Mf*16807%2147483647)/2147483647;Zi.fillStyle="#604633";Zi.fillRect(0,0,256,1024);for(let i=0;i<5500;i++){let t=_i(),e=_i()*256,n=_i()*1190-170;Zi.beginPath(),Zi.moveTo(e,n),Zi.quadraticCurveTo(e+_i()*9-5,n+_i()*60,e+_i()*5-3,n+_i()*172),Zi.strokeStyle=_i()<.5?"rgba(36,22,15,"+t*.45+")":"rgba(205,159,105,"+t*.46+")",Zi.lineWidth=.3+_i()*3,Zi.stroke()}var Gl=new Fr(Zl);Gl.colorSpace=He;Gl.anisotropy=4;var Zy=new hn({map:Gl,bumpMap:Gl,bumpScale:1.15,roughness:.87}),Jl=new ye(new sn(1,1,1,72),Zy);Jl.rotation.z=-Math.PI/2;mr.add(Jl);Jl.receiveShadow=!0;for(let i=0;i<2;i++){let t=new ye(new zr(1,72),new hn({color:11307107,roughness:.9}));t.rotation.y=(i===0?-1:1)*Math.PI/2,t.position.x=i===0?-186.1:186.1,mr.add(t);for(let e=0;e<12;e++){let n=new ye(new Kr(e*.08+.032,e*.08+.045,48),new hn({color:8676167}));n.position.z=.01,t.add(n)}}var Ss=new Ee;Ji.add(Ss);var Sf=new bn(1.5,10,6),Jy=new as({color:3597757,depthTest:!1,transparent:!0,toneMapped:!1}),Ky=new In({color:14942202,depthTest:!1,transparent:!0,toneMapped:!1}),jy=new In({color:7263480,depthTest:!1,wireframe:!0,transparent:!0,opacity:.19,toneMapped:!1});function Qy(i){for(;Ss.children.length;){let n=Ss.children[0];Ss.remove(n),n.geometry!==Sf&&n.geometry.dispose()}let t=(n,s=Jy)=>{let r=new Qs(new se().setFromPoints(n),s);r.renderOrder=6,Ss.add(r)};function e(n){t(n);for(let s of n){let r=new ye(Sf,Ky);r.position.copy(s),r.renderOrder=7,Ss.add(r)}}if(B.avatar){e([i.tail[0],...[-2,-1,0,1,2]['map'](n=>on(n*B.pitch,74,0)),on(72,72,0).add(i.head)]),e(i.tail);for(let{H:n,K:s,A:r,gap:o}of i.legsPose){e([on(n.x,74,0),n,s,r]);for(let a of[-1,1])e([r,r.clone().add(on(0,-5,(o+4)*a)),r.clone().add(on(0,-29,(o+4)*a))])}e([on(71,71,0).add(i.head),on(83,53,0).add(i.head),on(112+B.tongue,53,0).add(i.head)])}if(B.avatar||B.cones)for(let{pos:n,dir:s}of i.eyes){let r=n.clone().addScaledVector(s,B.aiming?Math.hypot(B.target,16):B.target||100),o=on(0,1,0).cross(s).normalize(),a=s.clone().cross(o),c=Array.from({length:25},(l,h)=>r.clone().addScaledVector(o,Math.sin(h*Math.PI/12)*18).addScaledVector(a,Math.cos(h*Math.PI/12)*18));t(c);for(let l=0;l<24;l+=6)t([n,c[l]]);e([n,r])}if(B.proxy)for(let{a:n,b:s,r}of Ol(B,i)){let o=new ye(new Br(r,n.distanceTo(s),3,8),jy);o.quaternion.setFromUnitVectors(on(0,1,0),s.clone().sub(n).normalize()),o.position.lerpVectors(n,s,.5),o.renderOrder=5,Ss.add(o)}}var Fh=new Mn,$y=new as({color:7138258,transparent:!0,opacity:.91,depthTest:!1,toneMapped:!1}),bf=new eo,Tf=new je,tv=new je,kb=on(0,1,0),gr=[];function Mo(i){for(;i;){if(i.userData.part)return i.userData.part;i=i.parent}return""}function Rf(i){let t=ii.getBoundingClientRect(),e=i.clone().project(Yl);return{x:t.x+(e.x+1)*t.width/2,y:t.y+(1-e.y)*t.height/2}}function Pf(i,t){let e=ii.getBoundingClientRect();return bf.setFromCamera({x:(i-e.x)/e.width*2-1,y:1-(t-e.y)/e.height*2},Yl),bf.intersectObjects(gr,!1).find(n=>zl.clippingPlanes.every(s=>s.distanceToPoint(n.point)>=0))?.object}function If(i){Fh.makeEmpty();for(let t of gr)Mo(t)===i&&(t.geometry.boundingBox||t.geometry.computeBoundingBox(),Fh.union(t.geometry.boundingBox.clone().applyMatrix4(t.matrixWorld)));return Fh}function ev(i){let t=Rf(If(i).getCenter(on()));for(let e=0;e<8;e++)for(let n=0;n<10;n++){let s=n*Math.PI/5,r=t.x+Math.cos(s)*e*4,o=t.y+Math.sin(s)*e*4;if(Mo(Pf(r,o))===i)return{x:r,y:o}}return t}var nv;function _r(i,t){if(Ms&&(Ms.removeFromParent(),Ms.geometry.dispose(),Ms=null),B.selected=bs[i]?i:"",nv=t,!B.selected){Te("callout").hidden=!0;return}t=t||gr.find(e=>Mo(e)===i&&/objective|shield|cuff|Silicone pad|24 ×|Faceted|shell/i.test(e.name))||gr.find(e=>Mo(e)===i),t&&(Ms=new Nr(new kr(t.geometry,19),$y),Ms.renderOrder=9,t.add(Ms))}function iv(){let i=Te("callout");if(i.toggleAttribute("hidden",!B.selected||pr),!B.selected||pr)return;let t=ii.getBoundingClientRect(),e=Rf(If(B.selected).getCenter(on())),n=e.x-t.left,s=e.y-t.top,r=n>t.width/2?-1:1,o=re(n+r*54,r<0?124:16,r>0?t.width-124:t.width-16),a=re(s-45,22,t.height-115),[c,l,h]=i.children;c.setAttribute("d","M"+n+" "+s+"L"+o+" "+a+"h"+r*28),l.setAttribute("cx",n),l.setAttribute("cy",s),h.setAttribute("x",o+r*32),h.setAttribute("y",a+4),h.setAttribute("text-anchor",r===1?"start":"end"),h.textContent=bs[B.selected]}function Oe(){Hy();let i=Yl.aspect,t=innerWidth<=820&&!pr,s=Math.max(pr?195:221,(pr?319:t?270:348)/i),r=[t?14:0,pr?62:46,0],o=26,a=15;ge==="head"&&(s=Math.max(118,157/i),r=[79,84,0],o=6,a=4),ge==="claw"&&(s=Math.max(112,164/i),r=[36,14,0],o=60,a=8),ge==="shot"&&(s=Math.max(236,576/i),r=[129,42,0],o=14,a=5),ge==="explode"&&(s=Math.max(325,471/i),r=[9,64,0],o=28,a=19),ge==="tail"&&(s=Math.max(204,262/i),r=[-73,60,0],o=16),t&&!document.body.classList.contains("closed")&&(r[1]+=14),Wy([o,a,s,...r]),si()}var Oh=new Map;function Ki(){if(!_n.shots?.length||(Ae=_n.shots.find(e=>e.k_N_m===B.k&&e.tip_g===B.mass&&e.preload_mm===B.preload),Fe=_n.grip.find(e=>e.diameter_mm===B.d&&Math.abs(e.mu-B.mu)<1e-4),!Ae||!Fe))return;let i=(Si.total_g||420)+B.mass-4+(B.k/300-1)*5.380584+(B.pitch-20)*1.769636,t=Fe.slip_sf*(Si.total_g||420)/i;if(Wh={mass_g:i,hit_ms:Ae.hit_ms,peak_m_s:Ae.vmax_m_s,peak_m_s2:Ae.amax_m_s2,range_mm:Ae.range_mm,slip_sf:t,stress_MPa:Fe.stress_MPa,stress_sf:Fe.stress_sf,margin_Nmm:Fe.margin_Nmm-(i-Si.total_g)*.001*_n.cases.robot.g*_n.cases.robot.gravity_factor*(B.d/2+Math.abs(_n.gait.at(-1).offset_mm))},B.cloud&&_n.cloud?.length){B.cloudKey=B.d+"-"+B.mu;let e=_n.cloud.reduce((o,a)=>Math.max(o,a[2]),0),n=Math.max(..._n.grip['map'](o=>o.stress_MPa)),s=Fe.stress_MPa/(e*n),r=Fe.pressure_profile;r?.length&&(B.pressureField=o=>new Qt().setHSL(.58-.58*re(r[Math.round(o*(r.length-1))][1]/Fe.contact_MPa,0,1),.94,.47,He)),B.cloudData=(o,a)=>{let c=o+","+a;if(!Oh.has(c)){let l=1/0,h=0;for(let[d,u,f]of _n.cloud){let m=(o-d)**2+(a-u)**2;m<l&&(l=m,h=f)}Oh.set(c,h)}return new Qt().setHSL(.58-.58*re(Oh.get(c)*s,0,1),.94,.47,He)},ve("scale","\u6307\u6839 "+fe(Fe.stress_MPa)+" / "+fe(n)+" MPa\u3000\u57AB\u538B 0\u2013"+fe(Fe.contact_MPa,3)+" MPa")}else ve("scale","")}function Hl(){B.fk=Lh(B),yo.pose(B);let[i,t,e,n,s,r]=B.move;yo.root.position.set(0,0,0),Ji.position.set(i,t,e),Ji.rotation.set(n*Ge,s*Ge,r*Ge,"YXZ"),mr.visible=B.branch&&!B.explode&&B.mode!=="move"&&!B.move.some(Boolean),Jl.scale.set(B.d/2,372,B.d/2),mr.children.slice(1).forEach(c=>c.scale.setScalar(B.d/2)),mr.position.x=-(B.gait%4)*12;let o=[];if(Ji.updateMatrixWorld(!0),B.section){let c=on();c[B.axis.toLowerCase()]=-1,Tf.set(c,B.cut).applyMatrix4(Ji.matrixWorld),o.push(Tf)}B.slice!==void 0&&B.slice<100&&o.push(tv.set(on(0,-1,0),-26+B.slice*1.7).applyMatrix4(Ji.matrixWorld)),zl.clippingPlanes=o,gr.length||yo.root.traverse(c=>{c.isMesh&&gr.push(c)});let a=Dh(Ol(B,B.fk));B.conflicts=a.hits.length,Qy(B.fk),zl.render(Gh,Yl),iv(),ji()}function si(){Uh||(Uh=!0,requestAnimationFrame(i=>{Uh=!1,Hl()}))}Hh.addEventListener("change",si);new ResizeObserver(Oe).observe(ii.parentElement);var zh=["\u53CC\u76EE\u4F1A\u805A\u9501\u5B9A 220 \u6BEB\u7C73\uFF0C40 \u6BEB\u79D2\u5F39\u5C04","\u5DE6\u53F3\u773C\u72EC\u7ACB\u626B\u89C6\u524D\u540E\uFF0C\u663E\u793A\u89C6\u573A\u9525","\u6536\u7D27\u56DB\u722A\u62B1\u6B7B 28 \u6BEB\u7C73\u6811\u679D\uFF0C\u663E\u793A\u5E94\u529B\u4E91\u56FE","\u5377\u8D77\u5C3E\u5DF4\u914D\u5E73\u91CD\u5FC3\uFF0C\u6162\u901F\u679D\u5E72\u722C\u884C","\u5256\u5F00\u5934\u90E8\u67E5\u770B\u5377\u7C27\u4E0E\u68D8\u8F6E"],Lf={orbit:"\u62D6\u52A8\u65CB\u8F6C \xB7 \u6EDA\u8F6E\u7F29\u653E \xB7 \u53F3\u952E\u5E73\u79FB",move:"\u62D6\u52A8\u5E73\u79FB \xB7 Shift \u65CB\u8F6C \xB7 \u6EDA\u8F6E\u8C03\u6DF1\u5EA6",part:"\u62D6\u52A8\u773C\u3001\u817F\u3001\u722A\u3001\u5C3E\u6216\u4E0B\u988C \xB7 \u7A7A\u767D\u5904\u65CB\u8F6C",explode:"\u79FB\u52A8\u5206\u89E3\u6ED1\u5757 \xB7 \u62D6\u52A8\u753B\u9762\u5207\u6362\u89C2\u5BDF\u89D2\u5EA6",section:"\u79FB\u52A8\u5256\u9762 \xB7 \u70B9\u51FB\u5750\u6807\u8F74\u5207\u6362\u5207\u5411",avatar:"\u5B9E\u5FC3\u70B9\u4E3A\u5173\u8282 \xB7 \u9752\u7EBF\u4E3A\u9AA8\u67B6\u4E0E\u89C6\u9525"},kh;function wf(i){clearTimeout(kh),ve("notice",i),Te("notice").hidden=!1,kh=setTimeout(()=>Te("notice").hidden=!0,3200)}var Cn=(i,t,e)=>'<section class="ce-card"><div class="ce-card-title"><em>'+i+"</em>"+t+"</div>"+e+"</section>",_o=i=>'<div class="hint">'+i+"</div>",Ye=(i,t)=>'<button class="chip" id="'+t+'">'+i+"</button>",xo=(...i)=>'<div class="buttons">'+i.join("")+"</div>",Df=(i,t)=>'<div class="row">'+i+'<strong id="'+t+'"></strong></div>',Bl=(...i)=>i['map'](t=>Df(...t)).join("");function xi(i,t,e,n,s,r,o="",a=""){return'<label class="row" for="'+i+'">'+e+(a?"<em>"+a+"</em>":"")+'<output data-show="'+t+'" data-unit="'+o+'"></output></label><input type="range" id="'+i+'" data-key="'+t+'" min="'+n+'" max="'+s+'" step="'+r+'">'}var gn=(i,t,e,n,s=1,r="")=>xi("c-"+i,i,t,e,n,s,r);function Wl(i){kl=i,Mi(".ce-tab").forEach((n,s)=>n.classList.toggle("active",s===kl));let t=Af(".ce-drawer-body"),e="";i===0?(e+=Cn("01","\u59FF\u6001\u63A7\u5236",xo(Ye("\u53CC\u76EE\u4F1A\u805A","lock"),Ye("\u6355\u98DF\u56DE\u653E","fire"),Ye("\u679D\u5E72\u6B65\u6001","walk"))+gn("eyeL.0","\u5DE6\u76EE\u65B9\u4F4D",-155,12,1,"\xB0")+gn("eyeL.1","\u5DE6\u76EE\u4FEF\u4EF0",-20,20,1,"\xB0")+gn("eyeR.0","\u53F3\u76EE\u65B9\u4F4D",-12,155,1,"\xB0")+gn("eyeR.1","\u53F3\u76EE\u4FEF\u4EF0",-20,20,1,"\xB0")+gn("tongue","\u820C\u5C16\u884C\u7A0B",0,270,1," mm")+gn("curl","\u5377\u5C3E\u66F2\u7387",0,100,1,"%")+gn("balance","\u4FA7\u5411\u914D\u5E73",-66,66,1,"\xB0")+gn("claws","\u56DB\u8DB3\u5F20\u5F00",0,100,1,"%")),e+=Cn("02","\u8FD0\u52A8\u5B66\u4E0E\u63A5\u89E6",xo(Ye("\u9AA8\u67B6","avatar"),Ye("\u78B0\u649E\u4EE3\u7406","proxy"),Ye("\u89C6\u573A\u9525","cones"),Ye("\u6811\u679D","branch"))+Df("BVH \xB7 \u5F53\u524D\u521A\u4F53\u4EE3\u7406","conflicts")+_o("\u6309\u672B\u7AEF\u62D6\u52A8\u5F00\u722A\uFF0C\u6309\u5C0F\u817F\u8C03\u6574\u843D\u8DB3\u70B9\u3002\u53CC\u76EE\u65B9\u4F4D\u5411\u53F3\u4E3A\u6B63\u3002")),e+=Cn("03","\u96F6\u4EF6\u5B9A\u4F4D",'<input type="search" id="search" placeholder="\u641C\u7D22\u96F6\u4EF6\u540D" aria-label="\u641C\u7D22\u96F6\u4EF6"><div class="buttons" style="margin-top:9px">'+Object.entries(bs)['map'](([n,s])=>'<button class="part" data-part="'+n+'">'+s+"</button>").join("")+"</div>"),e+=Cn("04","\u5E38\u7528\u6307\u4EE4",'<div class="rows">'+zh['map'](n=>'<button class="jump" data-nl="'+n+'">'+n+"</button>").join("")+"</div>")):i===1?(e+=Cn("01","\u8BBE\u8BA1\u53D8\u91CF \xB7 CAD",xi("p-k","k","\u5377\u7C27\u521A\u5EA6",240,360,30," N/m","k_N_m")+xi("p-mass","mass","\u820C\u5C16\u8D28\u91CF",3,5,.5," g","tip_g")+xi("p-d","d","\u9002\u914D\u679D\u5F84",18,40,2," mm","branch_mm")+xi("p-pitch","pitch","\u810A\u67F1\u8282\u8DDD",18,22,.5," mm","spine_mm")+xi("p-lever","lever","\u5C3E\u7EF3\u529B\u81C2",4,6,.5," mm","tail_arm_mm")+xo(Ye("\u6062\u590D\u9ED8\u8BA4\u5C3A\u5BF8","nominal"),Ye("\u67E5\u770B\u5377\u7C27","coil"),Ye("\u67E5\u770B\u6574\u673A","whole"))),e+=Cn("02","\u8054\u52A8\u6821\u6838",Bl(["\u4F30\u8BA1\u8D28\u91CF","pmass"],["301 \u5E26\u5BBD","band"],["\u5CF0\u503C\u52A0\u901F\u5EA6","accel"],["40 ms \u5C04\u7A0B","range"],["\u6297\u6ED1\u5B89\u5168\u7CFB\u6570","psf"],["\u6297\u503E\u8986\u529B\u77E9\u4F59\u91CF","pbal"])+_o("\u8D28\u91CF\u6309\u96F6\u4EF6\u8868\u589E\u91CF\u4F30\u8BA1\uFF0C\u8F7D\u8377\u6309 2.5 \u500D\u81EA\u91CD\u6298\u7B97\u3002\u5C04\u7A0B\u53D7\u6709\u6548\u820C\u957F\u9650\u5236\uFF0C\u59FF\u6001\u56DE\u653E\u4F7F\u7528\u989D\u5B9A\u6784\u578B\u3002"))):i===2?(e+=Cn("01","\u6C42\u89E3\u5DE5\u51B5",xi("s-preload","preload","\u9884\u7D27\u91CF",26,38,2," mm")+xi("s-d","d","\u679D\u5E72\u76F4\u5F84",18,40,2," mm")+xi("s-mu","mu","\u6469\u64E6\u7CFB\u6570",.25,.85,.05)+xo(Ye("\u64AD\u653E / \u6682\u505C","run"),Ye("\u5E94\u529B\u4E91\u56FE","cloud"),Ye("\u5939\u6301\u7279\u5199","gripZoom"))),e+=Cn("02","\u5F39\u5C04\u77AC\u6001 \xB7 \u6162\u653E",'<canvas width="560" height="342" id="plot"></canvas>'+Bl(["220 mm \u81F3\u9776\u65F6\u95F4","thit220"],["250 mm \u81F3\u9776\u65F6\u95F4","thit"],["220 mm \u4EF0\u89D2\u8865\u507F\u4F30\u7B97","compensate"],["\u5CF0\u503C\u901F\u5EA6","vmax"],["\u5CF0\u503C\u52A0\u901F\u5EA6","accel"],["\u53CD\u51B2\u51B2\u91CF","impulse"],["\u56DE\u5377\u80FD\u8017","energy"])),e+=Cn("03","\u53CC\u76EE\u4E09\u89D2\u6D4B\u8DDD",gn("depth","\u8DDD\u79BB",100,350,10," mm")+Bl(["\u57FA\u7EBF","base"],["\u4F1A\u805A\u89D2","angle"],["\u6700\u574F\u7EB5\u6DF1\u8BEF\u5DEE","depthErr"],["\u843D\u70B9\u8BEF\u5DEE","error"])+_o("\u4F1A\u805A\u89D2\u6270\u52A8 \xB10.2\xB0\uFF0C\u89C6\u8F74\u504F\u5DEE \xB10.1\xB0\u3002\u6ED1\u52A8\u8DDD\u79BB\u8054\u52A8\u53CC\u76EE\u7784\u51C6\u3002")),e+=Cn("04","2.5 \u500D\u81EA\u91CD \xB7 \u94B3\u722A\u4E0E\u914D\u5E73",'<canvas width="560" height="166" id="pressure"></canvas>'+Bl(["\u5355\u6307\u6CD5\u5411\u529B","normal"],["\u63A5\u89E6\u5CF0\u538B","pressurePeak"],["\u6307\u6839\u7B49\u6548\u5E94\u529B","vm"],["\u6307\u6839\u5F3A\u5EA6\u5B89\u5168\u7CFB\u6570","stressSF"],["\u6297\u6ED1\u5B89\u5168\u7CFB\u6570","psf"],["\u6297\u503E\u8986\u529B\u77E9\u4F59\u91CF","pbal"])+_o("\u5B89\u5168\u7CFB\u6570\u4F4E\u4E8E 2 \u6216\u4F59\u91CF\u4E0D\u8DB3\u65F6\u6807\u7EA2\u3002\u4E09\u7EF4\u7740\u8272\u4E3A\u6307\u81C2\u7B49\u6548\u5E94\u529B\u4E0E\u7845\u80F6\u57AB\u63A5\u89E6\u538B\u529B\uFF0C\u5206\u522B\u5F52\u4E00\u3002\u529B\u77E9\u4F59\u91CF\u6309\u4EFF\u771F\u914D\u5E73\u59FF\u6001\u3002"))):(e+=Cn("01","\u88C5\u914D\u4E0E\u5DE5\u827A",xo(Ye("\u5206\u6B65\u88C5\u914D","assembly"),Ye("\u5C42\u7EB9\u5207\u7247","layer"),Ye("\u8FD4\u56DE\u6574\u673A","whole"))+gn("explode","\u5206\u89E3\u91CF",0,100,1,"%")+gn("slice","\u6253\u5370\u5256\u5C42",0,100,1,"%")+'<canvas id="cnc" width="560" height="208"></canvas>'+_o("\u5BFC\u8F68\u5200\u8DEF \xB7 XY \u6295\u5F71\u3002NC \u6587\u4EF6\u4E0A\u673A\u524D\u8BF7\u4EBA\u5DE5\u590D\u6838\u3002")),e+=Cn("02","\u5DE5\u7A0B\u6587\u4EF6",(Si.downloads||[])['map'](n=>'<a class="download" download href="'+n.href+'"><span>\u2193 '+n.size_human+"</span>"+n.label+"<small>"+n.badge+"</small></a>").join("")),e+=Cn("03","\u591A\u7EA7 BOM \xB7 "+(Si.total_g||420)+" g",'<input type="search" id="bomSearch" aria-label="\u68C0\u7D22 BOM" placeholder="\u540D\u79F0 / \u96F6\u4EF6\u53F7 / \u6750\u6599"><div id="bom">'+(Si.bom||[])['map'](n=>'<div class="row"><div>'+n.name+" \xD7 "+n.qty+"<small>"+n.id+" \xB7 "+n.group+" \xB7 "+n.material+"</small></div><strong>"+fe(n.mass_g,2)+" g</strong></div>").join("")+"</div>")),t.innerHTML=e,t.scrollTop=0,ji()}function Vh(i){if(i==="claws")return Math.round(Yi.reduce((n,s)=>n+B["claw"+s],0)/4);let[t,e]=i.split(".");return(e==null?B[t]:B[t][+e])??100}function Nf(i,t){if(i==="claws")for(let e of Yi)B["claw"+e]=t;else if(i.includes(".")){let[e,n]=i.split(".");B[e][+n]=t}else B[i]=t}function Ts(){let i="";B.mode==="explode"&&(i=gn("explode","\u5206\u89E3",0,100,1,"%")),B.mode==="section"&&(i=["X","Y","Z"]['map'](t=>Ye(t,"axis"+t)).join("")+gn("cut","\u5256\u9762",...{X:[-200,390],Y:[-30,160],Z:[-85,85]}[B.axis],1," mm")),B.mode==="move"&&(i='<select id="dof" aria-label="\u5E73\u79FB\u6216\u65CB\u8F6C" style="width:auto"><option value="-1">\u81EA\u7531\u62D6\u52A8</option>'+["X \u5E73\u79FB","Y \u5E73\u79FB","Z \u5E73\u79FB","X \u65CB\u8F6C","Y \u65CB\u8F6C","Z \u65CB\u8F6C"]['map']((t,e)=>'<option value="'+e+'" '+(e===B.dof?"selected":"")+">"+t+"</option>").join("")+"</select>"+(B.dof>=0?gn("move."+B.dof,"",-180,180,1,B.dof>=3?"\xB0":" mm"):"")),Te("context").innerHTML=i,Te("context").hidden=!i}function ji(){ve("instruction",xn==="walk"&&Number.isFinite(B.comY)?"MuJoCo \xB7 \u6A2A\u504F "+fe(B.comY)+" mm \xB7 \u6A2A\u6EDA "+fe(B.roll)+"\xB0":Lf[B.mode]),Mi(".ce-mode-btn").forEach(e=>e.classList.toggle("active",e.dataset.mode===B.mode||e.dataset.mode==="avatar"&&B.avatar)),Mi("[data-key]").forEach(e=>{(e!==document.activeElement||!ni)&&(e.value=Vh(e.dataset.key))}),Mi("[data-show]").forEach(e=>e.textContent=Number(Vh(e.dataset.show).toFixed(2))+e.dataset.unit),Mi("[data-part]").forEach(e=>e.classList.toggle("active",e.dataset.part===B.selected));for(let e of["avatar","proxy","branch","cones","cloud"])Te(e)?.classList.toggle("active",B[e]);for(let e of["X","Y","Z"])Te("axis"+e)?.classList.toggle("active",B.axis===e);if(ve("conflicts",(B.conflicts||0)+" \u5904\u63A5\u89E6"),Te("conflicts")?.classList.toggle("bad",!!B.conflicts),!Ae||!Fe)return;let i=Wh,t=_n.stereo.find(e=>e.distance_mm===B.depth);t&&(ve("base","32 mm"),ve("angle",fe(t.angle_deg)+"\xB0"),ve("depthErr",fe(t.error_mm)+" mm"),ve("error",fe(t.miss_mm)+" mm"));for(let e of["weight","pmass"])ve(e,fe(i.mass_g,1)+" g");for(let e of["hit","thit"])ve(e,Ae.hit_ms?fe(Ae.hit_ms)+" ms":"\u672A\u5230\u8FBE");for(let e of["sf","psf"])ve(e,fe(i.slip_sf)),Te(e)?.classList.toggle("bad",i.slip_sf<2);ve("pbal",fe(i.margin_Nmm,1)+" N\xB7mm"),Te("pbal")?.classList.toggle("bad",i.margin_Nmm<0),ve("band",fe(B.k/30,1)+" mm"),ve("range",fe(Ae.range_mm,1)+" mm"),ve("accel",fe(Ae.amax_m_s2,0)+" m/s\xB2"),ve("vmax",fe(Ae.vmax_m_s)+" m/s"),ve("impulse",fe(Ae.impulse_Ns,4)+" N\xB7s"),ve("energy",fe(Ae.energy_J,3)+" J"),ve("thit220",fe(Ae.hit220_ms)+" ms"),ve("compensate",fe(Math.atan2(9.80665*5e-4*Ae.hit220_ms**2,220)/Ge)+"\xB0"),ve("normal",fe(Fe.normal_N)+" N"),ve("vm",fe(Fe.stress_MPa)+" MPa"),ve("pressurePeak",fe(Fe.contact_MPa,3)+" MPa"),ve("stressSF",fe(Fe.stress_sf)),Te("stressSF")?.classList.toggle("bad",Fe.stress_sf<2),Te("plot")&&Bh("plot",Ae.curve,["x \xB7 mm","v \xB7 m/s","a \xB7 m/s\xB2"],"ms",B.time),Te("pressure")&&Fe.pressure_profile&&Bh("pressure",Fe.pressure_profile,["p \xB7 MPa"],"mm"),Te("cnc")&&Si.cnc_path?.length&&Bh("cnc",Si.cnc_path,["Y \xB7 mm"],"X \xB7 mm",null,!0)}function Bh(i,t,e,n,s,r=!1){if(!t?.length)return;let o=Te(i),a=o.getContext("2d"),c=o.width/2,l=o.height/2,h=51,d=Math.min(...t['map'](x=>x[0])),u=Math.max(...t['map'](x=>x[0])),f=(c-h-10)/(u-d||1);a.setTransform(2,0,0,2,0,0),a.clearRect(0,0,c,l),a.font="10px monospace";let m=(l-18)/e.length;e.forEach((x,g)=>{let p=Math.min(...t['map'](M=>M[g+1])),T=Math.max(...t['map'](M=>M[g+1])),A=["#58e6c1","#71c4f7","#ffba66"][g],v=g*m;a.strokeStyle="#293a3d",a.lineWidth=.6,a.beginPath();for(let M=0;M<=4;M++){let b=h+(c-h-10)*M/4;a.moveTo(b,v+6),a.lineTo(b,v+m-2)}a.moveTo(h,v+m-2),a.lineTo(c-10,v+m-2),a.stroke(),a.fillStyle=A,a.fillText(x,0,v+13),a.fillStyle="#a8bcb6",a.fillText(Number(T.toPrecision(3)),0,v+m/2+2),a.fillText(Number(p.toPrecision(3)),0,v+m-3),a.beginPath(),a.lineWidth=1.4,a.strokeStyle=A;for(let M of t)a.lineTo(h+(M[0]-d)*f,v+m-2-(m-9)*(M[g+1]-p)/(T-p||1));a.stroke()}),s!=null&&(a.fillStyle="#effff9",a.fillRect(h+(s-d)*f,5,1,l-23)),a.fillStyle="#a1b9b3",a.fillText(Number(d.toFixed(1)),h,l-3),a.fillText(Number(u.toFixed(1))+" "+n,c-76,l-3)}function Un(){xn=null,vo=0,Cf=!1}function Xl(){clearTimeout(kh),Te("notice").hidden=!0,Un();for(let i of Object.keys(B))delete B[i];Object.assign(B,go()),_r(""),ge="",Ts(),Ki(),Oe(),ji()}function an(i){let t=(typeof i=="number"?Mi(".ce-mode-btn")[i]:Mi(".ce-mode-btn").find(e=>e.textContent===i))?.dataset.mode||{drag:"part",parts:"part",cut:"section",skeleton:"avatar",body:"move",robot:"move",assembly:"explode"}[i]||i;return Object.hasOwn(Lf,t)?(Un(),B.slice=100,t==="avatar"?(B.avatar=!B.avatar,B.mode=B.avatar?"avatar":"orbit"):(B.mode=t,t==="orbit"&&(B.avatar=!1)),B.section=B.mode==="section",ge="",B.section&&(B.cut=0,B.axis="Z"),B.explode=t==="explode"?B.explode||55:0,B.explode&&(ge="explode"),B.mode==="part"&&_r(""),Ts(),Oe(),ji(),!0):!1}function Uf(i){let t=Math.atan2(16,i)/Ge;B.eyeL=[t,0],B.eyeR=[-t,0],B.target=i,B.depth=10*Math.round(i/10),B.cones=!0,B.aiming=!0}function ql(i){Un(),yi=0,vo=0,xn=i,i==="walk"&&(B.branch=!0,B.gait=0,B.balance=66,B.curl=0,Yi.forEach(t=>{B["leg"+t]=[0,0],B["claw"+t]=0})),(i==="fire"||i==="run")&&(B.tongue=0,B.time=0,ge="shot",Oe()),i==="assembly"&&(Cf=!0,ge="explode",B.slice=100,Oe()),Vl||(Vl=requestAnimationFrame(Ff))}function Ff(i){if(Vl=0,!xn)return;let t=vo?Math.min(80,i-vo):0;if(vo=i,yi+=t,xn==="walk"){B.gait=yi/800%4,B.balance=66,B.curl=0;let e=_n.gait?.at(-1)?.curve;if(e?.length){let n=e[Math.min(e.length-1,Math.round(B.gait/4*(e.length-1)))];B.comY=n[5],B.roll=n[4]}}if(xn==="assembly"){let e=yi/3600;B.explode=100*re(1-(Math.floor(e*5)+re(e*5%1*1.5,0,1))/5,0,1),e>=1&&(Un(),ge="",Oe())}if(xn==="fire"||xn==="run"){let e=Ae.curve,n=xn==="fire"?B.target||220:250,s=e.findIndex(l=>l[1]>=n),r=e[s<0?e.length-1:s][0];B.time=Math.min(r,yi/25);let o=e.findIndex(l=>l[0]>=B.time);o<=0&&(o=o===0?1:e.length-1);let[a,c]=[e[o-1],e[o]];if(B.tongue=re(Math.min(n,a[1]+(c[1]-a[1])*(B.time-a[0])/(c[0]-a[0])),0,270),yi/25>r+24){let l=re((yi/25-r-24)/36,0,1),h=_n.shots.find(d=>d.rewind)?.rewind;if(h?.length){let d=l*(h.length-1),u=Math.floor(d),f=Math.min(h.length-1,u+1);B.tongue*=(h[u][1]+(h[f][1]-h[u][1])*(d-u))/h[0][1]}else B.tongue*=1-l;if(l===1){let d=xn==="fire";Un(),d&&(ge="",Oe())}}}Hl(),xn&&(Vl=requestAnimationFrame(Ff))}function vi(i){let t=String(i).trim(),e=Number(t.match(/\d+(?:\.\d+)?/)?.[0]),n=/再|增加|减少|继续|多|少|往|向|调高|调低|加大|减小|多拉/.test(t),s=/减少|少|调低|减小|回缩|收回|向左|向下/.test(t)?-1:1;if(!t)return!1;let r="";if(/恢复默认|重置|复位/.test(t))Xl(),r="\u56DE\u5230\u989D\u5B9A\u5DE5\u51B5";else if(/剖切|切开|剖开|剖面|卷簧|棘轮/.test(t))an("section"),B.axis=(t.match(/[xyz]/i)?.[0]||"z").toUpperCase(),/头|卷簧|棘轮/.test(t)?(B.cloud=!1,B.cones=!1,B.cut=-.4,ge="head",B.tongue=26,_r("tongue")):B.cut=Number.isFinite(e)?e:B.axis==="Y"?63:0,Ts(),Oe(),r="\u6CBF "+B.axis+" \u5256\u5207 \xB7 "+B.cut+" mm";else if(/爆炸|拆解|分解/.test(t)){let o=B.explode;an("explode"),B.explode=re((n?o:0)+(e||50)*s,0,100),r="\u5206\u89E3 "+B.explode+"%"}else if(/扫视|前后|视场|视锥/.test(t))an("orbit"),B.aiming=!1,B.eyeL=[-142,-7],B.eyeR=[12,8],B.cones=!0,B.target=98,r="\u5DE6\u76EE\u540E\u89C6\uFF0C\u53F3\u76EE\u524D\u89C6 \xB7 \u53CC\u89C6\u9525\u5DF2\u5F00";else if(/左眼|右眼|左目|右目/.test(t)){let o=/左眼|左目/.test(t)?"eyeL":"eyeR",a=/上|下|俯仰/.test(t)?1:0;B.aiming=!1,B[o][a]=re((n?B[o][a]:0)+(e||10)*s,...a?[-20,20]:o==="eyeL"?[-155,12]:[-12,155]),_r(o),r=bs[o]+" "+B[o]['map'](c=>fe(c,1)+"\xB0").join(" / ")}else if(/爬行|配平|步态|攀爬/.test(t))an("orbit"),ql("walk"),r="\u4FA7\u5411\u914D\u5E73 \xB7 \u56DB\u8DB3\u9519\u76F8\u6362\u6B65";else if(/爪|夹紧|抓握|云图|抱死/.test(t)){an("orbit"),B.branch=!0,B.gait=0,/毫米|mm|直径/i.test(t)&&e&&(B.d=re(Math.round(e/2)*2,18,40));let o=Yi.find(l=>t.includes(bs["claw"+l].slice(0,2))),a=o?"claw"+o:"claws",c=/收紧|闭合|夹紧|抱死/.test(t)?-1:1;Nf(a,re((n?Vh(a):0)+((/毫米|mm/i.test(t)?0:e)||100)*c,0,100)),B.cloud=/应力|云图/.test(t),B.cloud&&(Wl(2),ge="claw",Oe()),r="\u679D\u5F84 "+B.d+" mm \xB7 "+(B.cloud?"\u6307\u6839\u7B49\u6548\u5E94\u529B":"\u8C03\u6574\u5939\u53E3")}else if(/尾/.test(t))Un(),B.curl=n?re(B.curl+(e||10)*(/展|松|放|少|减/.test(t)?-1:1),0,100):re(/展|松|放/.test(t)?100-(e||100):e||100,0,100),ge="tail",Oe(),r="\u5377\u5C3E "+fe(B.curl,0)+"%";else if(/舌/.test(t)&&/拉|伸|缩|收|增加|减少/.test(t))Un(),B.tongue=re((n?B.tongue:0)+s*(e||40),0,270),ge="shot",Oe(),r="\u820C\u5C16\u884C\u7A0B "+fe(B.tongue,1)+" mm";else if(/会聚|聚焦|锁定|捕食|弹射|发射/.test(t)){an("orbit");let o=re(Number(t.match(/(\d+)\s*(?:毫米|mm)/i)?.[1])||220,100,350);if(Uf(o),r="\u4F1A\u805A "+o+" mm",/捕食|弹射|发射/.test(t)&&Ae){/40\s*毫秒/.test(t)&&(B.k=300,B.mass=4,B.preload=32,Ki());let a=Ae.curve.find(c=>c[1]>=o-.001);r+=a?" \xB7 "+fe(o===220?Ae.hit220_ms:a[0],2)+" ms \u81F3\u9776\uFF0C25 \u500D\u6162\u653E":" \xB7 \u8D85\u51FA\u5F53\u524D\u66F2\u7EBF\uFF0C\u56DE\u653E\u81F3\u8F68\u8FF9\u7EC8\u70B9",ql("fire")}}else if(/骨架/.test(t))B.avatar===/关|隐藏/.test(t)&&an("avatar"),r="\u9AA8\u67B6\u5DF2"+(B.avatar?"\u5F00":"\u5173");else if(/暂停|停止/.test(t))Un(),r="\u5DF2\u6682\u505C";else return wf("\u672A\u8BC6\u522B\u3002\u8BD5\u8BD5\u300C\u5377\u5C3E\u722C\u884C\u300D\u6216\u300C\u5256\u5F00\u5934\u90E8\u300D"),!1;return Ki(),wf(r),ji(),si(),!0}function sv(i){if(typeof i=="string")return vi(i);if(i.mode&&an(i.mode),i.text)return vi(i.text);let t=i.key?{[i.key]:i.value}:i;for(let[e,n]of Object.entries(t))e==="mode"||!Object.hasOwn(go(),e)||(Array.isArray(B[e])&&Array.isArray(n)&&B[e].length===n.length&&n.every(Number.isFinite)?B[e]=n.slice():typeof B[e]==typeof n&&!Array.isArray(B[e])&&(B[e]=n));["X","Y","Z"].includes(B.axis)||(B.axis="Z");for(let[e,n,s,r]of[["k",240,360,30],["mass",3,5,.5],["preload",26,38,2],["mu",.25,.85,.05],["d",18,40,2],["pitch",18,22,.5],["lever",4,6,.5],["tongue",0,270,1],["curl",0,100,1],["explode",0,100,1]])B[e]=+re(Math.round(B[e]/r)*r,n,s).toFixed(3);return Ki(),Ts(),ji(),si(),!0}function Of(){return JSON.parse(JSON.stringify({...Object.fromEntries(Object.keys(go())['map'](i=>[i,B[i]])),time:B.time,target:B.target,comY:B.comY,roll:B.roll,anim:xn,metrics:Wh,conflicts:B.conflicts,tab:kl,webgl2:!!zl.capabilities.isWebGL2}))}function rv(i){an(i),i==="part"&&(ge="")}function ov(){document.body.classList.toggle("closed"),Oe()}document.addEventListener("click",i=>{let t=i.target.closest("button");if(t){if(t.dataset.nl){vi(t.dataset.nl);return}if(t.dataset.mode){rv(t.dataset.mode);return}if(t.classList.contains("ce-tab")){Wl(Mi(".ce-tab").indexOf(t));return}if(t.dataset.part){an("part"),_r(t.dataset.part),si();return}if(t.id==="toggle"){ov();return}if(t.id==="reset"){Xl();return}if(/^axis/.test(t.id)&&(B.axis=t.id.at(-1),B.cut=B.axis==="Y"?62:0,Ts()),["branch","proxy","cones","cloud"].includes(t.id)&&(B[t.id]=!B[t.id]),t.id==="avatar"&&an("avatar"),t.id==="lock"&&vi("\u4F1A\u805A220\u6BEB\u7C73"),t.id==="walk"&&(xn==="walk"?Un():vi("\u5377\u5C3E\u722C\u884C")),t.id==="fire"&&vi(zh[0]),t.id==="coil"&&vi(zh[4]),t.id==="gripZoom"&&(B.cloud=!0,ge=ge==="claw"?"":"claw",Oe()),t.id==="run"){if(xn==="run")B.paused=yi,Un();else if(Ae){let e=B.paused;ql("run"),yi=e||0,B.paused=0}}t.id==="assembly"&&(an("explode"),ql("assembly")),t.id==="layer"&&(an("orbit"),B.slice=52),t.id==="whole"&&an("orbit"),t.id==="nominal"&&Xl(),Ki(),si()}});document.addEventListener("input",i=>{let t=i.target,e=t.dataset.key;if(e&&(Un(),Nf(e,+t.value),e==="explode"&&kl===3&&B.mode!=="explode"&&(ge="explode",Oe()),e==="tongue"&&B.tongue>46&&ge!=="shot"&&(ge="shot",Oe()),e==="curl"&&B.curl<65&&ge!=="tail"&&(ge="tail",Oe()),e==="preload"&&(B.paused=0),e==="depth"&&(Uf(+t.value),ge="shot",Oe()),e.startsWith("eye")&&(B.aiming=!1),Ki(),ji(),si()),t.id==="dof"&&(B.dof=+t.value,Ts(),ji()),t.id==="search"||t.id==="bomSearch")for(let n of Mi(t.id==="search"?".part":"#bom .row"))n.hidden=!n.textContent.toLowerCase().includes(t.value.trim().toLowerCase())});Af(".ce-nl-bar").onsubmit=i=>{i.preventDefault(),vi(Te("nl").value)&&(Te("nl").value="")};ii.addEventListener("pointerdown",i=>{let t=B.mode==="part"?Pf(i.clientX,i.clientY):null;if(!t&&B.mode!=="move")return;i.stopImmediatePropagation(),Hh.enabled=!1,ii.setPointerCapture(i.pointerId);let e=Mo(t);Un(),e&&_r(e,t),ni={x:i.clientX,y:i.clientY,k:e,id:i.pointerId,initial:Of(),rotate:i.shiftKey||i.button===2},si()},!0);ii.addEventListener("pointermove",i=>{if(!ni||i.pointerId!==ni.id)return;let{x:t,y:e,k:n,initial:s}=ni,r=i.clientX-t,o=i.clientY-e,a=Math.abs(r)>Math.abs(o)?r:-o;if(B.mode==="move")if(!ni.rotate&&B.dof>=0){let c=B.dof;B.move[c]=re(s.move[c]+a*(c<3?.4:.5),-180,180)}else ni.rotate?(B.move[4]=s.move[4]+r*.5,B.move[3]=s.move[3]+o*.5):(B.move[0]=s.move[0]+r*.4,B.move[1]=s.move[1]-o*.4);else n.startsWith("eye")?(B.aiming=!1,B[n]=[re(s[n][0]-r*.6,n==="eyeL"?-155:-12,n==="eyeL"?12:155),re(s[n][1]-o*.42,-20,20)]):n.startsWith("claw")?B[n]=re(s[n]+a*1.7,0,100):n.startsWith("leg")?B[n]=[re(s[n][0]+r*.15,-6,6),re(s[n][1]-o*.12,0,6)]:n==="tail"?B.curl=re(s.curl+a*.79,0,100):n==="tongue"||n==="head"?B.tongue=re(s.tongue+r*.58,0,270):n==="spine"&&(B.pitch=re(Math.round(2*(s.pitch+a*.024))/2,18,22));Dh(Ol(B)).hits.length&&(n&&Object.hasOwn(s,n)&&(B[n]=s[n]),n==="spine"&&(B.pitch=s.pitch)),Ki(),si()});function av(){if(!ni)return;let i=ni.k;if(ni=null,Hh.enabled=!0,(i==="tongue"||i==="head")&&B.tongue>60)ge="shot";else if(i==="tail"&&B.curl<65)ge="tail";else return;Oe()}for(let i of["pointerup","pointercancel","lostpointercapture"])ii.addEventListener(i,av);ii.addEventListener("wheel",i=>{B.mode==="move"&&(i.preventDefault(),i.stopImmediatePropagation(),B.move[2]=re(B.move[2]-i.deltaY*.1,-180,180),si())},{capture:!0,passive:!1});ii.addEventListener("contextmenu",i=>i.preventDefault());var Ef=async i=>{let t=await fetch(i,{cache:"no-cache"});if(!t.ok)throw Error("Engineering dataset unavailable");return await t.json()};async function lv(){await Xy(),Oe(),Ts(),Wl(0),Hl(),Te("loading").hidden=!0,[_n,Si]=await Promise.all([Ef(qy),Ef(Yy)]),Ki(),Wl(0),Hl(),window.CANTUS_ENG={execNaturalLanguage:vi,applyControlSignal:sv,getLiveState:Of,setMode:an,pickPoint:ev,reset:Xl},document.documentElement.dataset.ready="true"}lv().catch(i=>{Te("loading").hidden=!1,ve("loading","\u88C5\u914D\u672A\u5B8C\u6210\uFF0C\u8BF7\u91CD\u65B0\u52A0\u8F7D"),console.error(i)});})();
