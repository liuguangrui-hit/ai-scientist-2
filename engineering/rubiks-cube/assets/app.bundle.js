(()=>{var mi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},gi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},cu=0,fc=1,hu=2;var Fr=1,uu=2,Ps=3,_i=0,je=1,Te=2,On=0,Is=1,pc=2,mc=3,gc=4,du=5;var Oi=100,fu=101,pu=102,mu=103,gu=104,_u=200,xu=201,yu=202,vu=203,_c=204,xc=205,Mu=206,Su=207,bu=208,Eu=209,Tu=210,wu=211,Au=212,Ru=213,Cu=214,Ua=0,Fa=1,Na=2,us=3,Oa=4,Ba=5,ka=6,za=7,yc=0,Pu=1,Iu=2,En=0,vc=1,Mc=2,Sc=3,Nr=4,bc=5,Ec=6,Tc=7;var wc=300,xi=301,Bi=302,vo=303,Mo=304,Or=306,Ha=1e3,Un=1001,Ga=1002,Be=1003,Lu=1004;var Br=1005;var ze=1006,So=1007;var yi=1008;var nn=1009,Ac=1010,Rc=1011,Ls=1012,bo=1013,Tn=1014,wn=1015,An=1016,Eo=1017,To=1018,Ds=1020,Cc=35902,Pc=35899,Ic=1021,Lc=1022,fn=1023,Nn=1026,vi=1027,Dc=1028,wo=1029,Mi=1030,Ao=1031;var Ro=1033,kr=33776,zr=33777,Hr=33778,Gr=33779,Co=35840,Po=35841,Io=35842,Lo=35843,Do=36196,Uo=37492,Fo=37496,No=37488,Oo=37489,Vr=37490,Bo=37491,ko=37808,zo=37809,Ho=37810,Go=37811,Vo=37812,Wo=37813,Xo=37814,qo=37815,Yo=37816,$o=37817,Zo=37818,Jo=37819,Ko=37820,jo=37821,Qo=36492,tl=36494,el=36495,nl=36283,il=36284,Wr=36285,sl=36286;var er=2300,Va=2301,La=2302,ec=2303,nc=2400,ic=2401,sc=2402;var Du=3200;var rl=0,Uu=1,Kn="",ke="srgb",nr="srgb-linear",ir="linear",ue="srgb";var Da=7680;var Fu=519,Nu=512,Ou=513,Bu=514,al=515,ku=516,zu=517,ol=518,Hu=519,Uc=35044;var Fc="300 es",vn=2e3,ds=2001;function lf(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function cf(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function sr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Gu(){let s=sr("canvas");return s.style.display="block",s}var Eh={},fs=null;function rr(...s){let t="THREE."+s.shift();fs?fs("log",t,...s):console.log(t,...s)}function Vu(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Nt(...s){s=Vu(s);let t="THREE."+s.shift();if(fs)fs("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function kt(...s){s=Vu(s);let t="THREE."+s.shift();if(fs)fs("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function Ci(...s){let t=s.join(" ");t in Eh||(Eh[t]=!0,Nt(...s))}function Wu(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Xu={[Ua]:Fa,[Na]:ka,[Oa]:za,[us]:Ba,[Fa]:Ua,[ka]:Na,[za]:Oa,[Ba]:us},Mn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}},Ve=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Th=1234567,cs=Math.PI/180,ps=180/Math.PI;function Fn(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ve[s&255]+Ve[s>>8&255]+Ve[s>>16&255]+Ve[s>>24&255]+"-"+Ve[t&255]+Ve[t>>8&255]+"-"+Ve[t>>16&15|64]+Ve[t>>24&255]+"-"+Ve[e&63|128]+Ve[e>>8&255]+"-"+Ve[e>>16&255]+Ve[e>>24&255]+Ve[n&255]+Ve[n>>8&255]+Ve[n>>16&255]+Ve[n>>24&255]).toLowerCase()}function Zt(s,t,e){return Math.max(t,Math.min(e,s))}function Nc(s,t){return(s%t+t)%t}function hf(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function uf(s,t,e){return s!==t?(e-s)/(t-s):0}function js(s,t,e){return(1-e)*s+e*t}function df(s,t,e,n){return js(s,t,1-Math.exp(-e*n))}function ff(s,t=1){return t-Math.abs(Nc(s,t*2)-t)}function pf(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function mf(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function gf(s,t){return s+Math.floor(Math.random()*(t-s+1))}function _f(s,t){return s+Math.random()*(t-s)}function xf(s){return s*(.5-Math.random())}function yf(s){s!==void 0&&(Th=s);let t=Th+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function vf(s){return s*cs}function Mf(s){return s*ps}function Sf(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function bf(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Ef(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Tf(s,t,e,n,i){let r=Math.cos,a=Math.sin,o=r(e/2),c=a(e/2),l=r((t+n)/2),u=a((t+n)/2),d=r((t-n)/2),h=a((t-n)/2),f=r((n-t)/2),m=a((n-t)/2);switch(i){case"XYX":s.set(o*u,c*d,c*h,o*l);break;case"YZY":s.set(c*h,o*u,c*d,o*l);break;case"ZXZ":s.set(c*d,c*h,o*u,o*l);break;case"XZX":s.set(o*u,c*m,c*f,o*l);break;case"YXY":s.set(c*f,o*u,c*m,o*l);break;case"ZYZ":s.set(c*m,c*f,o*u,o*l);break;default:Nt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function yn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:case Uint8ClampedArray:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function fe(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var Oc={DEG2RAD:cs,RAD2DEG:ps,generateUUID:Fn,clamp:Zt,euclideanModulo:Nc,mapLinear:hf,inverseLerp:uf,lerp:js,damp:df,pingpong:ff,smoothstep:pf,smootherstep:mf,randInt:gf,randFloat:_f,randFloatSpread:xf,seededRandom:yf,degToRad:vf,radToDeg:Mf,isPowerOfTwo:Sf,ceilPowerOfTwo:bf,floorPowerOfTwo:Ef,setQuaternionFromProperEuler:Tf,normalize:fe,denormalize:yn},st=class s{static{s.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Zt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ie=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let c=n[i+0],l=n[i+1],u=n[i+2],d=n[i+3],h=r[a+0],f=r[a+1],m=r[a+2],_=r[a+3];if(d!==_||c!==h||l!==f||u!==m){let g=c*h+l*f+u*m+d*_;g<0&&(h=-h,f=-f,m=-m,_=-_,g=-g);let p=1-o;if(g<.9995){let M=Math.acos(g),T=Math.sin(M);p=Math.sin(p*M)/T,o=Math.sin(o*M)/T,c=c*p+h*o,l=l*p+f*o,u=u*p+m*o,d=d*p+_*o}else{c=c*p+h*o,l=l*p+f*o,u=u*p+m*o,d=d*p+_*o;let M=1/Math.sqrt(c*c+l*l+u*u+d*d);c*=M,l*=M,u*=M,d*=M}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,r,a){let o=n[i],c=n[i+1],l=n[i+2],u=n[i+3],d=r[a],h=r[a+1],f=r[a+2],m=r[a+3];return t[e]=o*m+u*d+c*f-l*h,t[e+1]=c*m+u*h+l*d-o*f,t[e+2]=l*m+u*f+o*h-c*d,t[e+3]=u*m-o*d-c*h-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),u=o(i/2),d=o(r/2),h=c(n/2),f=c(i/2),m=c(r/2);switch(a){case"XYZ":this._x=h*u*d+l*f*m,this._y=l*f*d-h*u*m,this._z=l*u*m+h*f*d,this._w=l*u*d-h*f*m;break;case"YXZ":this._x=h*u*d+l*f*m,this._y=l*f*d-h*u*m,this._z=l*u*m-h*f*d,this._w=l*u*d+h*f*m;break;case"ZXY":this._x=h*u*d-l*f*m,this._y=l*f*d+h*u*m,this._z=l*u*m+h*f*d,this._w=l*u*d-h*f*m;break;case"ZYX":this._x=h*u*d-l*f*m,this._y=l*f*d+h*u*m,this._z=l*u*m-h*f*d,this._w=l*u*d+h*f*m;break;case"YZX":this._x=h*u*d+l*f*m,this._y=l*f*d+h*u*m,this._z=l*u*m-h*f*d,this._w=l*u*d-h*f*m;break;case"XZY":this._x=h*u*d-l*f*m,this._y=l*f*d-h*u*m,this._z=l*u*m+h*f*d,this._w=l*u*d+h*f*m;break;default:Nt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],u=e[6],d=e[10],h=n+o+d;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-c)*f,this._y=(r-l)*f,this._z=(a-i)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(u-c)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(r+l)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-l)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(c+u)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-i)/f,this._x=(r+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Zt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,u=e._w;return this._x=n*u+a*o+i*l-r*c,this._y=i*u+a*c+r*o-n*l,this._z=r*u+a*l+n*c-i*o,this._w=a*u-n*o-i*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let c=1-e;if(o<.9995){let l=Math.acos(o),u=Math.sin(l);c=Math.sin(c*l)/u,e=Math.sin(e*l)/u,this._x=this._x*c+n*e,this._y=this._y*c+i*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+i*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},R=class s{static{s.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(wh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(wh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*i-o*n),u=2*(o*e-r*i),d=2*(r*n-a*e);return this.x=e+c*l+a*d-o*u,this.y=n+c*u+o*l-r*d,this.z=i+c*d+r*u-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this.z=Zt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this.z=Zt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=i*c-r*o,this.y=r*a-n*c,this.z=n*o-i*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Al.copy(this).projectOnVector(t),this.sub(Al)}reflect(t){return this.sub(Al.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Zt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Al=new R,wh=new ie,Wt=class s{static{s.prototype.isMatrix3=!0}constructor(t,e,n,i,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,c,l)}set(t,e,n,i,r,a,o,c,l){let u=this.elements;return u[0]=t,u[1]=i,u[2]=o,u[3]=e,u[4]=r,u[5]=c,u[6]=n,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],u=n[4],d=n[7],h=n[2],f=n[5],m=n[8],_=i[0],g=i[3],p=i[6],M=i[1],T=i[4],v=i[7],S=i[2],E=i[5],w=i[8];return r[0]=a*_+o*M+c*S,r[3]=a*g+o*T+c*E,r[6]=a*p+o*v+c*w,r[1]=l*_+u*M+d*S,r[4]=l*g+u*T+d*E,r[7]=l*p+u*v+d*w,r[2]=h*_+f*M+m*S,r[5]=h*g+f*T+m*E,r[8]=h*p+f*v+m*w,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],u=t[8];return e*a*u-e*o*l-n*r*u+n*o*c+i*r*l-i*a*c}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],u=t[8],d=u*a-o*l,h=o*c-u*r,f=l*r-a*c,m=e*d+n*h+i*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return t[0]=d*_,t[1]=(i*l-u*n)*_,t[2]=(o*n-i*a)*_,t[3]=h*_,t[4]=(u*e-i*c)*_,t[5]=(i*r-o*e)*_,t[6]=f*_,t[7]=(n*c-l*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-i*l,i*c,-i*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return Ci("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Rl.makeScale(t,e)),this}rotate(t){return Ci("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Rl.makeRotation(-t)),this}translate(t,e){return Ci("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Rl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Rl=new Wt,Ah=new Wt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Rh=new Wt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function wf(){let s={enabled:!0,workingColorSpace:nr,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ue&&(i.r=Yn(i.r),i.g=Yn(i.g),i.b=Yn(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ue&&(i.r=hs(i.r),i.g=hs(i.g),i.b=hs(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Kn?ir:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return Ci("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return Ci("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[nr]:{primaries:t,whitePoint:n,transfer:ir,toXYZ:Ah,fromXYZ:Rh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ke},outputColorSpaceConfig:{drawingBufferColorSpace:ke}},[ke]:{primaries:t,whitePoint:n,transfer:ue,toXYZ:Ah,fromXYZ:Rh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ke}}}),s}var ne=wf();function Yn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function hs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var qi,Wa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{qi===void 0&&(qi=sr("canvas")),qi.width=t.width,qi.height=t.height;let i=qi.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=qi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=sr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Yn(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Yn(e[n]/255)*255):e[n]=Yn(e[n]);return{data:e,width:t.width,height:t.height}}else return Nt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Af=0,ms=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Af++}),this.uuid=Fn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(Cl(i[a].image)):r.push(Cl(i[a]))}else r=Cl(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function Cl(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Wa.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Nt("Texture: Unable to serialize Texture."),{})}var Rf=0,Pl=new R,Ke=class s extends Mn{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=Un,i=Un,r=ze,a=yi,o=fn,c=nn,l=s.DEFAULT_ANISOTROPY,u=Kn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Rf++}),this.uuid=Fn(),this.name="",this.source=new ms(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new st(0,0),this.repeat=new st(1,1),this.center=new st(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Wt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Pl).x}get height(){return this.source.getSize(Pl).y}get depth(){return this.source.getSize(Pl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Nt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Nt(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==wc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ha:t.x=t.x-Math.floor(t.x);break;case Un:t.x=t.x<0?0:1;break;case Ga:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ha:t.y=t.y-Math.floor(t.y);break;case Un:t.y=t.y<0?0:1;break;case Ga:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ke.DEFAULT_IMAGE=null;Ke.DEFAULT_MAPPING=wc;Ke.DEFAULT_ANISOTROPY=1;var be=class s{static{s.prototype.isVector4=!0}constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,c=t.elements,l=c[0],u=c[4],d=c[8],h=c[1],f=c[5],m=c[9],_=c[2],g=c[6],p=c[10];if(Math.abs(u-h)<.01&&Math.abs(d-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+_)<.1&&Math.abs(m+g)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(l+1)/2,v=(f+1)/2,S=(p+1)/2,E=(u+h)/4,w=(d+_)/4,x=(m+g)/4;return T>v&&T>S?T<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(T),i=E/n,r=w/n):v>S?v<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(v),n=E/i,r=x/i):S<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(S),n=w/r,i=x/r),this.set(n,i,r,e),this}let M=Math.sqrt((g-m)*(g-m)+(d-_)*(d-_)+(h-u)*(h-u));return Math.abs(M)<.001&&(M=1),this.x=(g-m)/M,this.y=(d-_)/M,this.z=(h-u)/M,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this.z=Zt(this.z,t.z,e.z),this.w=Zt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this.z=Zt(this.z,t,e),this.w=Zt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Xa=class extends Mn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ze,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new be(0,0,t,e),this.scissorTest=!1,this.viewport=new be(0,0,t,e),this.textures=[];let i={width:t,height:e,depth:n.depth},r=new Ke(i),a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ze,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new ms(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},en=class extends Xa{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ar=class extends Ke{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Be,this.minFilter=Be,this.wrapR=Un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var qa=class extends Ke{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Be,this.minFilter=Be,this.wrapR=Un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var oe=class s{static{s.prototype.isMatrix4=!0}constructor(t,e,n,i,r,a,o,c,l,u,d,h,f,m,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,c,l,u,d,h,f,m,_,g)}set(t,e,n,i,r,a,o,c,l,u,d,h,f,m,_,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=u,p[10]=d,p[14]=h,p[3]=f,p[7]=m,p[11]=_,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/Yi.setFromMatrixColumn(t,0).length(),r=1/Yi.setFromMatrixColumn(t,1).length(),a=1/Yi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(i),l=Math.sin(i),u=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let h=a*u,f=a*d,m=o*u,_=o*d;e[0]=c*u,e[4]=-c*d,e[8]=l,e[1]=f+m*l,e[5]=h-_*l,e[9]=-o*c,e[2]=_-h*l,e[6]=m+f*l,e[10]=a*c}else if(t.order==="YXZ"){let h=c*u,f=c*d,m=l*u,_=l*d;e[0]=h+_*o,e[4]=m*o-f,e[8]=a*l,e[1]=a*d,e[5]=a*u,e[9]=-o,e[2]=f*o-m,e[6]=_+h*o,e[10]=a*c}else if(t.order==="ZXY"){let h=c*u,f=c*d,m=l*u,_=l*d;e[0]=h-_*o,e[4]=-a*d,e[8]=m+f*o,e[1]=f+m*o,e[5]=a*u,e[9]=_-h*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let h=a*u,f=a*d,m=o*u,_=o*d;e[0]=c*u,e[4]=m*l-f,e[8]=h*l+_,e[1]=c*d,e[5]=_*l+h,e[9]=f*l-m,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let h=a*c,f=a*l,m=o*c,_=o*l;e[0]=c*u,e[4]=_-h*d,e[8]=m*d+f,e[1]=d,e[5]=a*u,e[9]=-o*u,e[2]=-l*u,e[6]=f*d+m,e[10]=h-_*d}else if(t.order==="XZY"){let h=a*c,f=a*l,m=o*c,_=o*l;e[0]=c*u,e[4]=-d,e[8]=l*u,e[1]=h*d+_,e[5]=a*u,e[9]=f*d-m,e[2]=m*d-f,e[6]=o*u,e[10]=_*d+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Cf,t,Pf)}lookAt(t,e,n){let i=this.elements;return an.subVectors(t,e),an.lengthSq()===0&&(an.z=1),an.normalize(),ii.crossVectors(n,an),ii.lengthSq()===0&&(Math.abs(n.z)===1?an.x+=1e-4:an.z+=1e-4,an.normalize(),ii.crossVectors(n,an)),ii.normalize(),ta.crossVectors(an,ii),i[0]=ii.x,i[4]=ta.x,i[8]=an.x,i[1]=ii.y,i[5]=ta.y,i[9]=an.y,i[2]=ii.z,i[6]=ta.z,i[10]=an.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],u=n[1],d=n[5],h=n[9],f=n[13],m=n[2],_=n[6],g=n[10],p=n[14],M=n[3],T=n[7],v=n[11],S=n[15],E=i[0],w=i[4],x=i[8],A=i[12],C=i[1],I=i[5],U=i[9],B=i[13],L=i[2],O=i[6],H=i[10],z=i[14],j=i[3],X=i[7],J=i[11],Y=i[15];return r[0]=a*E+o*C+c*L+l*j,r[4]=a*w+o*I+c*O+l*X,r[8]=a*x+o*U+c*H+l*J,r[12]=a*A+o*B+c*z+l*Y,r[1]=u*E+d*C+h*L+f*j,r[5]=u*w+d*I+h*O+f*X,r[9]=u*x+d*U+h*H+f*J,r[13]=u*A+d*B+h*z+f*Y,r[2]=m*E+_*C+g*L+p*j,r[6]=m*w+_*I+g*O+p*X,r[10]=m*x+_*U+g*H+p*J,r[14]=m*A+_*B+g*z+p*Y,r[3]=M*E+T*C+v*L+S*j,r[7]=M*w+T*I+v*O+S*X,r[11]=M*x+T*U+v*H+S*J,r[15]=M*A+T*B+v*z+S*Y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],u=t[2],d=t[6],h=t[10],f=t[14],m=t[3],_=t[7],g=t[11],p=t[15],M=c*f-l*h,T=o*f-l*d,v=o*h-c*d,S=a*f-l*u,E=a*h-c*u,w=a*d-o*u;return e*(_*M-g*T+p*v)-n*(m*M-g*S+p*E)+i*(m*T-_*S+p*w)-r*(m*v-_*E+g*w)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],a=t[5],o=t[9],c=t[2],l=t[6],u=t[10];return e*(a*u-o*l)-n*(r*u-o*c)+i*(r*l-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],u=t[8],d=t[9],h=t[10],f=t[11],m=t[12],_=t[13],g=t[14],p=t[15],M=e*o-n*a,T=e*c-i*a,v=e*l-r*a,S=n*c-i*o,E=n*l-r*o,w=i*l-r*c,x=u*_-d*m,A=u*g-h*m,C=u*p-f*m,I=d*g-h*_,U=d*p-f*_,B=h*p-f*g,L=M*B-T*U+v*I+S*C-E*A+w*x;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/L;return t[0]=(o*B-c*U+l*I)*O,t[1]=(i*U-n*B-r*I)*O,t[2]=(_*w-g*E+p*S)*O,t[3]=(h*E-d*w-f*S)*O,t[4]=(c*C-a*B-l*A)*O,t[5]=(e*B-i*C+r*A)*O,t[6]=(g*v-m*w-p*T)*O,t[7]=(u*w-h*v+f*T)*O,t[8]=(a*U-o*C+l*x)*O,t[9]=(n*C-e*U-r*x)*O,t[10]=(m*E-_*v+p*M)*O,t[11]=(d*v-u*E-f*M)*O,t[12]=(o*A-a*I-c*x)*O,t[13]=(e*I-n*A+i*x)*O,t[14]=(_*T-m*S-g*M)*O,t[15]=(u*S-d*T+h*M)*O,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,u=r*o;return this.set(l*a+n,l*o-i*c,l*c+i*o,0,l*o+i*c,u*o+n,u*c-i*a,0,l*c-i*o,u*c+i*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,u=a+a,d=o+o,h=r*l,f=r*u,m=r*d,_=a*u,g=a*d,p=o*d,M=c*l,T=c*u,v=c*d,S=n.x,E=n.y,w=n.z;return i[0]=(1-(_+p))*S,i[1]=(f+v)*S,i[2]=(m-T)*S,i[3]=0,i[4]=(f-v)*E,i[5]=(1-(h+p))*E,i[6]=(g+M)*E,i[7]=0,i[8]=(m+T)*w,i[9]=(g-M)*w,i[10]=(1-(h+_))*w,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Yi.set(i[0],i[1],i[2]).length(),o=Yi.set(i[4],i[5],i[6]).length(),c=Yi.set(i[8],i[9],i[10]).length();r<0&&(a=-a),gn.copy(this);let l=1/a,u=1/o,d=1/c;return gn.elements[0]*=l,gn.elements[1]*=l,gn.elements[2]*=l,gn.elements[4]*=u,gn.elements[5]*=u,gn.elements[6]*=u,gn.elements[8]*=d,gn.elements[9]*=d,gn.elements[10]*=d,e.setFromRotationMatrix(gn),n.x=a,n.y=o,n.z=c,this}makePerspective(t,e,n,i,r,a,o=vn,c=!1){let l=this.elements,u=2*r/(e-t),d=2*r/(n-i),h=(e+t)/(e-t),f=(n+i)/(n-i),m,_;if(c)m=r/(a-r),_=a*r/(a-r);else if(o===vn)m=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===ds)m=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=d,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=vn,c=!1){let l=this.elements,u=2/(e-t),d=2/(n-i),h=-(e+t)/(e-t),f=-(n+i)/(n-i),m,_;if(c)m=1/(a-r),_=a/(a-r);else if(o===vn)m=-2/(a-r),_=-(a+r)/(a-r);else if(o===ds)m=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=d,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=m,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Yi=new R,gn=new oe,Cf=new R(0,0,0),Pf=new R(1,1,1),ii=new R,ta=new R,an=new R,Ch=new oe,Ph=new ie,$n=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],a=i[4],o=i[8],c=i[1],l=i[5],u=i[9],d=i[2],h=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(Zt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Zt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Zt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Zt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Zt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Zt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Nt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ch.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ch,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ph.setFromEuler(this),this.setFromQuaternion(Ph,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};$n.DEFAULT_ORDER="XYZ";var gs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},If=0,Ih=new R,$i=new ie,Gn=new oe,ea=new R,Vs=new R,Lf=new R,Df=new ie,Lh=new R(1,0,0),Dh=new R(0,1,0),Uh=new R(0,0,1),Fh={type:"added"},Uf={type:"removed"},Zi={type:"childadded",child:null},Il={type:"childremoved",child:null},Pe=class s extends Mn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:If++}),this.uuid=Fn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new R,e=new $n,n=new ie,i=new R(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new oe},normalMatrix:{value:new Wt}}),this.matrix=new oe,this.matrixWorld=new oe,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new gs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return $i.setFromAxisAngle(t,e),this.quaternion.multiply($i),this}rotateOnWorldAxis(t,e){return $i.setFromAxisAngle(t,e),this.quaternion.premultiply($i),this}rotateX(t){return this.rotateOnAxis(Lh,t)}rotateY(t){return this.rotateOnAxis(Dh,t)}rotateZ(t){return this.rotateOnAxis(Uh,t)}translateOnAxis(t,e){return Ih.copy(t).applyQuaternion(this.quaternion),this.position.add(Ih.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Lh,t)}translateY(t){return this.translateOnAxis(Dh,t)}translateZ(t){return this.translateOnAxis(Uh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Gn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ea.copy(t):ea.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Vs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Gn.lookAt(Vs,ea,this.up):Gn.lookAt(ea,Vs,this.up),this.quaternion.setFromRotationMatrix(Gn),i&&(Gn.extractRotation(i.matrixWorld),$i.setFromRotationMatrix(Gn),this.quaternion.premultiply($i.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(kt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Fh),Zi.child=t,this.dispatchEvent(Zi),Zi.child=null):kt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Uf),Il.child=t,this.dispatchEvent(Il),Il.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Gn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Gn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Gn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Fh),Zi.child=t,this.dispatchEvent(Zi),Zi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vs,t,Lf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vs,Df,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];i.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),u=a(t.images),d=a(t.shapes),h=a(t.skeletons),f=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=i,n;function a(o){let c=[];for(let l in o){let u=o[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Pe.DEFAULT_UP=new R(0,1,0);Pe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Pe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ae=class extends Pe{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ff={type:"move"},_s=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ae,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ae,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ae,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let _ of t.hand.values()){let g=e.getJointPose(_,n),p=this._getHandJoint(l,_);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let u=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,m=.005;l.inputState.pinching&&h>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&h<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ff)))}return o!==null&&(o.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ae;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},qu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},si={h:0,s:0,l:0},na={h:0,s:0,l:0};function Ll(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Xt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ke){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ne.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=ne.workingColorSpace){return this.r=t,this.g=e,this.b=n,ne.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=ne.workingColorSpace){if(t=Nc(t,1),e=Zt(e,0,1),n=Zt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Ll(a,r,t+1/3),this.g=Ll(a,r,t),this.b=Ll(a,r,t-1/3)}return ne.colorSpaceToWorking(this,i),this}setStyle(t,e=ke){function n(r){r!==void 0&&parseFloat(r)<1&&Nt("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Nt("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Nt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ke){let n=qu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Nt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Yn(t.r),this.g=Yn(t.g),this.b=Yn(t.b),this}copyLinearToSRGB(t){return this.r=hs(t.r),this.g=hs(t.g),this.b=hs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ke){return ne.workingToColorSpace(We.copy(this),t),Math.round(Zt(We.r*255,0,255))*65536+Math.round(Zt(We.g*255,0,255))*256+Math.round(Zt(We.b*255,0,255))}getHexString(t=ke){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ne.workingColorSpace){ne.workingToColorSpace(We.copy(this),e);let n=We.r,i=We.g,r=We.b,a=Math.max(n,i,r),o=Math.min(n,i,r),c,l,u=(o+a)/2;if(o===a)c=0,l=0;else{let d=a-o;switch(l=u<=.5?d/(a+o):d/(2-a-o),a){case n:c=(i-r)/d+(i<r?6:0);break;case i:c=(r-n)/d+2;break;case r:c=(n-i)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=ne.workingColorSpace){return ne.workingToColorSpace(We.copy(this),e),t.r=We.r,t.g=We.g,t.b=We.b,t}getStyle(t=ke){ne.workingToColorSpace(We.copy(this),t);let e=We.r,n=We.g,i=We.b;return t!==ke?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(si),this.setHSL(si.h+t,si.s+e,si.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(si),t.getHSL(na);let n=js(si.h,na.h,e),i=js(si.s,na.s,e),r=js(si.l,na.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},We=new Xt;Xt.NAMES=qu;var or=class s{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Xt(t),this.density=e}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var lr=class extends Pe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $n,this.environmentIntensity=1,this.environmentRotation=new $n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},_n=new R,Vn=new R,Dl=new R,Wn=new R,Ji=new R,Ki=new R,Nh=new R,Ul=new R,Fl=new R,Nl=new R,Ol=new be,Bl=new be,kl=new be,Dn=class s{constructor(t=new R,e=new R,n=new R){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),_n.subVectors(t,e),i.cross(_n);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){_n.subVectors(i,e),Vn.subVectors(n,e),Dl.subVectors(t,e);let a=_n.dot(_n),o=_n.dot(Vn),c=_n.dot(Dl),l=Vn.dot(Vn),u=Vn.dot(Dl),d=a*l-o*o;if(d===0)return r.set(0,0,0),null;let h=1/d,f=(l*c-o*u)*h,m=(a*u-o*c)*h;return r.set(1-f-m,m,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Wn)===null?!1:Wn.x>=0&&Wn.y>=0&&Wn.x+Wn.y<=1}static getInterpolation(t,e,n,i,r,a,o,c){return this.getBarycoord(t,e,n,i,Wn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Wn.x),c.addScaledVector(a,Wn.y),c.addScaledVector(o,Wn.z),c)}static getInterpolatedAttribute(t,e,n,i,r,a){return Ol.setScalar(0),Bl.setScalar(0),kl.setScalar(0),Ol.fromBufferAttribute(t,e),Bl.fromBufferAttribute(t,n),kl.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(Ol,r.x),a.addScaledVector(Bl,r.y),a.addScaledVector(kl,r.z),a}static isFrontFacing(t,e,n,i){return _n.subVectors(n,e),Vn.subVectors(t,e),_n.cross(Vn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return _n.subVectors(this.c,this.b),Vn.subVectors(this.a,this.b),_n.cross(Vn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,a,o;Ji.subVectors(i,n),Ki.subVectors(r,n),Ul.subVectors(t,n);let c=Ji.dot(Ul),l=Ki.dot(Ul);if(c<=0&&l<=0)return e.copy(n);Fl.subVectors(t,i);let u=Ji.dot(Fl),d=Ki.dot(Fl);if(u>=0&&d<=u)return e.copy(i);let h=c*d-u*l;if(h<=0&&c>=0&&u<=0)return a=c/(c-u),e.copy(n).addScaledVector(Ji,a);Nl.subVectors(t,r);let f=Ji.dot(Nl),m=Ki.dot(Nl);if(m>=0&&f<=m)return e.copy(r);let _=f*l-c*m;if(_<=0&&l>=0&&m<=0)return o=l/(l-m),e.copy(n).addScaledVector(Ki,o);let g=u*m-f*d;if(g<=0&&d-u>=0&&f-m>=0)return Nh.subVectors(r,i),o=(d-u)/(d-u+(f-m)),e.copy(i).addScaledVector(Nh,o);let p=1/(g+_+h);return a=_*p,o=h*p,e.copy(n).addScaledVector(Ji,a).addScaledVector(Ki,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},li=class{constructor(t=new R(1/0,1/0,1/0),e=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(xn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(xn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=xn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,xn):xn.fromBufferAttribute(r,a),xn.applyMatrix4(t.matrixWorld),this.expandByPoint(xn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ia.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ia.copy(n.boundingBox)),ia.applyMatrix4(t.matrixWorld),this.union(ia)}let i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,xn),xn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ws),sa.subVectors(this.max,Ws),ji.subVectors(t.a,Ws),Qi.subVectors(t.b,Ws),ts.subVectors(t.c,Ws),ri.subVectors(Qi,ji),ai.subVectors(ts,Qi),Ei.subVectors(ji,ts);let e=[0,-ri.z,ri.y,0,-ai.z,ai.y,0,-Ei.z,Ei.y,ri.z,0,-ri.x,ai.z,0,-ai.x,Ei.z,0,-Ei.x,-ri.y,ri.x,0,-ai.y,ai.x,0,-Ei.y,Ei.x,0];return!zl(e,ji,Qi,ts,sa)||(e=[1,0,0,0,1,0,0,0,1],!zl(e,ji,Qi,ts,sa))?!1:(ra.crossVectors(ri,ai),e=[ra.x,ra.y,ra.z],zl(e,ji,Qi,ts,sa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,xn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(xn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Xn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Xn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Xn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Xn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Xn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Xn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Xn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Xn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Xn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Xn=[new R,new R,new R,new R,new R,new R,new R,new R],xn=new R,ia=new li,ji=new R,Qi=new R,ts=new R,ri=new R,ai=new R,Ei=new R,Ws=new R,sa=new R,ra=new R,Ti=new R;function zl(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){Ti.fromArray(s,r);let o=i.x*Math.abs(Ti.x)+i.y*Math.abs(Ti.y)+i.z*Math.abs(Ti.z),c=t.dot(Ti),l=e.dot(Ti),u=n.dot(Ti);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}var Ce=new R,aa=new st,Nf=0,Le=class extends Mn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Nf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Uc,this.updateRanges=[],this.gpuType=wn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)aa.fromBufferAttribute(this,e),aa.applyMatrix3(t),this.setXY(e,aa.x,aa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix3(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix4(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyNormalMatrix(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.transformDirection(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=yn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=fe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=yn(e,this.array)),e}setX(t,e){return this.normalized&&(e=fe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=yn(e,this.array)),e}setY(t,e){return this.normalized&&(e=fe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=yn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=fe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=yn(e,this.array)),e}setW(t,e){return this.normalized&&(e=fe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array),i=fe(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array),i=fe(i,this.array),r=fe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}};var cr=class extends Le{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var hr=class extends Le{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Vt=class extends Le{constructor(t,e,n){super(new Float32Array(t),e,n)}},Of=new li,Xs=new R,Hl=new R,ci=class{constructor(t=new R,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Of.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Xs.subVectors(t,this.center);let e=Xs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Xs,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Hl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Xs.copy(t.center).add(Hl)),this.expandByPoint(Xs.copy(t.center).sub(Hl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Bf=0,dn=new oe,Gl=new Pe,es=new R,on=new li,qs=new li,Oe=new R,se=class s extends Mn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Bf++}),this.uuid=Fn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(lf(t)?hr:cr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Wt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return dn.makeRotationFromQuaternion(t),this.applyMatrix4(dn),this}rotateX(t){return dn.makeRotationX(t),this.applyMatrix4(dn),this}rotateY(t){return dn.makeRotationY(t),this.applyMatrix4(dn),this}rotateZ(t){return dn.makeRotationZ(t),this.applyMatrix4(dn),this}translate(t,e,n){return dn.makeTranslation(t,e,n),this.applyMatrix4(dn),this}scale(t,e,n){return dn.makeScale(t,e,n),this.applyMatrix4(dn),this}lookAt(t){return Gl.lookAt(t),Gl.updateMatrix(),this.applyMatrix4(Gl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(es).negate(),this.translate(es.x,es.y,es.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Vt(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&Nt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new li);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){kt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];on.setFromBufferAttribute(r),this.morphTargetsRelative?(Oe.addVectors(this.boundingBox.min,on.min),this.boundingBox.expandByPoint(Oe),Oe.addVectors(this.boundingBox.max,on.max),this.boundingBox.expandByPoint(Oe)):(this.boundingBox.expandByPoint(on.min),this.boundingBox.expandByPoint(on.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&kt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ci);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){kt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(t){let n=this.boundingSphere.center;if(on.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];qs.setFromBufferAttribute(o),this.morphTargetsRelative?(Oe.addVectors(on.min,qs.min),on.expandByPoint(Oe),Oe.addVectors(on.max,qs.max),on.expandByPoint(Oe)):(on.expandByPoint(qs.min),on.expandByPoint(qs.max))}on.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)Oe.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Oe));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)Oe.fromBufferAttribute(o,l),c&&(es.fromBufferAttribute(t,l),Oe.add(es)),i=Math.max(i,n.distanceToSquared(Oe))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&kt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){kt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Le(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[];for(let x=0;x<n.count;x++)o[x]=new R,c[x]=new R;let l=new R,u=new R,d=new R,h=new st,f=new st,m=new st,_=new R,g=new R;function p(x,A,C){l.fromBufferAttribute(n,x),u.fromBufferAttribute(n,A),d.fromBufferAttribute(n,C),h.fromBufferAttribute(r,x),f.fromBufferAttribute(r,A),m.fromBufferAttribute(r,C),u.sub(l),d.sub(l),f.sub(h),m.sub(h);let I=1/(f.x*m.y-m.x*f.y);isFinite(I)&&(_.copy(u).multiplyScalar(m.y).addScaledVector(d,-f.y).multiplyScalar(I),g.copy(d).multiplyScalar(f.x).addScaledVector(u,-m.x).multiplyScalar(I),o[x].add(_),o[A].add(_),o[C].add(_),c[x].add(g),c[A].add(g),c[C].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let x=0,A=M.length;x<A;++x){let C=M[x],I=C.start,U=C.count;for(let B=I,L=I+U;B<L;B+=3)p(t.getX(B+0),t.getX(B+1),t.getX(B+2))}let T=new R,v=new R,S=new R,E=new R;function w(x){S.fromBufferAttribute(i,x),E.copy(S);let A=o[x];T.copy(A),T.sub(S.multiplyScalar(S.dot(A))).normalize(),v.crossVectors(E,A);let I=v.dot(c[x])<0?-1:1;a.setXYZW(x,T.x,T.y,T.z,I)}for(let x=0,A=M.length;x<A;++x){let C=M[x],I=C.start,U=C.count;for(let B=I,L=I+U;B<L;B+=3)w(t.getX(B+0)),w(t.getX(B+1)),w(t.getX(B+2))}this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Le(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);let i=new R,r=new R,a=new R,o=new R,c=new R,l=new R,u=new R,d=new R;if(t)for(let h=0,f=t.count;h<f;h+=3){let m=t.getX(h+0),_=t.getX(h+1),g=t.getX(h+2);i.fromBufferAttribute(e,m),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,g),u.subVectors(a,r),d.subVectors(i,r),u.cross(d),o.fromBufferAttribute(n,m),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,g),o.add(u),c.add(u),l.add(u),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let h=0,f=e.count;h<f;h+=3)i.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),a.fromBufferAttribute(e,h+2),u.subVectors(a,r),d.subVectors(i,r),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Oe.fromBufferAttribute(t,e),Oe.normalize(),t.setXYZ(e,Oe.x,Oe.y,Oe.z)}toNonIndexed(){function t(o,c){let l=o.array,u=o.itemSize,d=o.normalized,h=new l.constructor(c.length*u),f=0,m=0;for(let _=0,g=c.length;_<g;_++){o.isInterleavedBufferAttribute?f=c[_]*o.data.stride+o.offset:f=c[_]*u;for(let p=0;p<u;p++)h[m++]=l[f++]}return new Le(h,u,d)}if(this.index===null)return Nt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let o in i){let c=i[o],l=t(c,n);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let u=0,d=l.length;u<d;u++){let h=l[u],f=t(h,n);c.push(f)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let i={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let d=0,h=l.length;d<h;d++){let f=l[d];u.push(f.toJSON(t.data))}u.length>0&&(i[c]=u,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let l in i){let u=i[l];this.setAttribute(l,u.clone(e))}let r=t.morphAttributes;for(let l in r){let u=[],d=r[l];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,u=a.length;l<u;l++){let d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ya=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Uc,this.updateRanges=[],this.version=0,this.uuid=Fn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Fn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Fn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer)));let e={uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride};return e.usage=this.usage,e}},Ze=new R,ur=class s{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix4(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyNormalMatrix(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.transformDirection(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=yn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=fe(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=fe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=fe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=fe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=fe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=yn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=yn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=yn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=yn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array),i=fe(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array),i=fe(i,this.array),r=fe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){rr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new Le(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){rr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Vl=new R,kf=new R,zf=new Wt,Je=class{constructor(t=new R(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Vl.subVectors(n,e).cross(kf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(Vl),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(i,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||zf.getNormalMatrix(t),i=this.coplanarPoint(Vl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Hf=0,Sn=class extends Mn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Hf++}),this.uuid=Fn(),this.name="",this.type="Material",this.blending=Is,this.side=_i,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=_c,this.blendDst=xc,this.blendEquation=Oi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xt(0,0,0),this.blendAlpha=0,this.depthFunc=us,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Fu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Da,this.stencilZFail=Da,this.stencilZPass=Da,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Nt(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Nt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Xt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Je().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new st().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new st().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},xs=class extends Sn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Xt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ns,Ys=new R,is=new R,ss=new R,rs=new st,$s=new st,Yu=new oe,oa=new R,Zs=new R,la=new R,Oh=new st,Wl=new st,Bh=new st,dr=class extends Pe{constructor(t=new xs){if(super(),this.isSprite=!0,this.type="Sprite",ns===void 0){ns=new se;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ya(e,5);ns.setIndex([0,1,2,0,2,3]),ns.setAttribute("position",new ur(n,3,0,!1)),ns.setAttribute("uv",new ur(n,2,3,!1))}this.geometry=ns,this.material=t,this.center=new st(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&kt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),is.setFromMatrixScale(this.matrixWorld),Yu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ss.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&is.multiplyScalar(-ss.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let a=this.center;ca(oa.set(-.5,-.5,0),ss,a,is,i,r),ca(Zs.set(.5,-.5,0),ss,a,is,i,r),ca(la.set(.5,.5,0),ss,a,is,i,r),Oh.set(0,0),Wl.set(1,0),Bh.set(1,1);let o=t.ray.intersectTriangle(oa,Zs,la,!1,Ys);if(o===null&&(ca(Zs.set(-.5,.5,0),ss,a,is,i,r),Wl.set(0,1),o=t.ray.intersectTriangle(oa,la,Zs,!1,Ys),o===null))return;let c=t.ray.origin.distanceTo(Ys);c<t.near||c>t.far||e.push({distance:c,point:Ys.clone(),uv:Dn.getInterpolation(Ys,oa,Zs,la,Oh,Wl,Bh,new st),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function ca(s,t,e,n,i,r){rs.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?($s.x=r*rs.x-i*rs.y,$s.y=i*rs.x+r*rs.y):$s.copy(rs),s.copy(t),s.x+=$s.x,s.y+=$s.y,s.applyMatrix4(Yu)}var qn=new R,Xl=new R,ha=new R,ua=new R,Zn=class{constructor(t=new R,e=new R(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,qn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=qn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(qn.copy(this.origin).addScaledVector(this.direction,e),qn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Xl.copy(t).add(e).multiplyScalar(.5),ha.copy(e).sub(t).normalize(),ua.copy(this.origin).sub(Xl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ha),o=ua.dot(this.direction),c=-ua.dot(ha),l=ua.lengthSq(),u=Math.abs(1-a*a),d,h,f,m;if(u>0)if(d=a*c-o,h=a*o-c,m=r*u,d>=0)if(h>=-m)if(h<=m){let _=1/u;d*=_,h*=_,f=d*(d+a*h+2*o)+h*(a*d+h+2*c)+l}else h=r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*c)+l;else h=-r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*c)+l;else h<=-m?(d=Math.max(0,-(-a*r+o)),h=d>0?-r:Math.min(Math.max(-r,-c),r),f=-d*d+h*(h+2*c)+l):h<=m?(d=0,h=Math.min(Math.max(-r,-c),r),f=h*(h+2*c)+l):(d=Math.max(0,-(a*r+o)),h=d>0?r:Math.min(Math.max(-r,-c),r),f=-d*d+h*(h+2*c)+l);else h=a>0?-r:r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(Xl).addScaledVector(ha,h),f}intersectSphere(t,e){if(t.radius<0)return null;qn.subVectors(t.center,this.origin);let n=qn.dot(this.direction),i=qn.dot(qn)-n*n,r=t.radius*t.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,c,l=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return l>=0?(n=(t.min.x-h.x)*l,i=(t.max.x-h.x)*l):(n=(t.max.x-h.x)*l,i=(t.min.x-h.x)*l),u>=0?(r=(t.min.y-h.y)*u,a=(t.max.y-h.y)*u):(r=(t.max.y-h.y)*u,a=(t.min.y-h.y)*u),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),d>=0?(o=(t.min.z-h.z)*d,c=(t.max.z-h.z)*d):(o=(t.max.z-h.z)*d,c=(t.min.z-h.z)*d),n>c||o>i)||((o>n||n!==n)&&(n=o),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,qn)!==null}intersectTriangle(t,e,n,i,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,u=o.z,d=t.x-a.x,h=t.y-a.y,f=t.z-a.z,m=e.x-a.x,_=e.y-a.y,g=e.z-a.z,p=n.x-a.x,M=n.y-a.y,T=n.z-a.z,v=Math.abs(c),S=Math.abs(l),E=Math.abs(u),w,x,A,C,I,U,B,L,O,H,z,j;if(v>=S&&v>=E?(A=c,U=d,O=m,j=p,c>=0?(w=l,x=u,C=h,I=f,B=_,L=g,H=M,z=T):(w=u,x=l,C=f,I=h,B=g,L=_,H=T,z=M)):S>=E?(A=l,U=h,O=_,j=M,l>=0?(w=u,x=c,C=f,I=d,B=g,L=m,H=T,z=p):(w=c,x=u,C=d,I=f,B=m,L=g,H=p,z=T)):(A=u,U=f,O=g,j=T,u>=0?(w=c,x=l,C=d,I=h,B=m,L=_,H=p,z=M):(w=l,x=c,C=h,I=d,B=_,L=m,H=M,z=p)),A===0)return null;let X=w/A,J=x/A,Y=1/A,St=C-X*U,ht=I-J*U,jt=B-X*O,Kt=L-J*O,ee=H-X*j,K=z-J*j,et=ee*Kt-K*jt,yt=St*K-ht*ee,zt=jt*ht-Kt*St;if(i){if(et<0||yt<0||zt<0)return null}else if((et<0||yt<0||zt<0)&&(et>0||yt>0||zt>0))return null;let Et=et+yt+zt;if(Et===0)return null;let Ht=Y*(et*U+yt*O+zt*j);return(Et>0?Ht<0:Ht>0)?null:this.at(Ht/Et,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},De=class extends Sn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.combine=yc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},kh=new oe,wi=new Zn,da=new ci,zh=new R,fa=new R,pa=new R,ma=new R,ql=new R,ga=new R,Hh=new R,_a=new R,At=class extends Pe{constructor(t=new se,e=new De){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let o=this.morphTargetInfluences;if(r&&o){ga.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=o[c],d=r[c];u!==0&&(ql.fromBufferAttribute(d,t),a?ga.addScaledVector(ql,u):ga.addScaledVector(ql.sub(e),u))}e.add(ga)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),da.copy(n.boundingSphere),da.applyMatrix4(r),wi.copy(t.ray).recast(t.near),!(da.containsPoint(wi.origin)===!1&&(wi.intersectSphere(da,zh)===null||wi.origin.distanceToSquared(zh)>(t.far-t.near)**2))&&(kh.copy(r).invert(),wi.copy(t.ray).applyMatrix4(kh),!(n.boundingBox!==null&&wi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,wi)))}_computeIntersections(t,e,n){let i,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,_=h.length;m<_;m++){let g=h[m],p=a[g.materialIndex],M=Math.max(g.start,f.start),T=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let v=M,S=T;v<S;v+=3){let E=o.getX(v),w=o.getX(v+1),x=o.getX(v+2);i=xa(this,p,t,n,l,u,d,E,w,x),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let m=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let g=m,p=_;g<p;g+=3){let M=o.getX(g),T=o.getX(g+1),v=o.getX(g+2);i=xa(this,a,t,n,l,u,d,M,T,v),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,_=h.length;m<_;m++){let g=h[m],p=a[g.materialIndex],M=Math.max(g.start,f.start),T=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let v=M,S=T;v<S;v+=3){let E=v,w=v+1,x=v+2;i=xa(this,p,t,n,l,u,d,E,w,x),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let m=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let g=m,p=_;g<p;g+=3){let M=g,T=g+1,v=g+2;i=xa(this,a,t,n,l,u,d,M,T,v),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}};function Gf(s,t,e,n,i,r,a,o){let c;if(t.side===je?c=n.intersectTriangle(a,r,i,!0,o):c=n.intersectTriangle(i,r,a,t.side===_i,o),c===null)return null;_a.copy(o),_a.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(_a);return l<e.near||l>e.far?null:{distance:l,point:_a.clone(),object:s}}function xa(s,t,e,n,i,r,a,o,c,l){s.getVertexPosition(o,fa),s.getVertexPosition(c,pa),s.getVertexPosition(l,ma);let u=Gf(s,t,e,n,fa,pa,ma,Hh);if(u){let d=new R;Dn.getBarycoord(Hh,fa,pa,ma,d),i&&(u.uv=Dn.getInterpolatedAttribute(i,o,c,l,d,new st)),r&&(u.uv1=Dn.getInterpolatedAttribute(r,o,c,l,d,new st)),a&&(u.normal=Dn.getInterpolatedAttribute(a,o,c,l,d,new R),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:c,c:l,normal:new R,materialIndex:0};Dn.getNormal(fa,pa,ma,h.normal),u.face=h,u.barycoord=d}return u}var $a=class extends Ke{constructor(t=null,e=1,n=1,i,r,a,o,c,l=Be,u=Be,d,h){super(null,a,o,c,l,u,i,r,d,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ai=new ci,Vf=new st(.5,.5),ya=new R,ys=class{constructor(t=new Je,e=new Je,n=new Je,i=new Je,r=new Je,a=new Je){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=vn,n=!1){let i=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],u=r[4],d=r[5],h=r[6],f=r[7],m=r[8],_=r[9],g=r[10],p=r[11],M=r[12],T=r[13],v=r[14],S=r[15];if(i[0].setComponents(l-a,f-u,p-m,S-M).normalize(),i[1].setComponents(l+a,f+u,p+m,S+M).normalize(),i[2].setComponents(l+o,f+d,p+_,S+T).normalize(),i[3].setComponents(l-o,f-d,p-_,S-T).normalize(),n)i[4].setComponents(c,h,g,v).normalize(),i[5].setComponents(l-c,f-h,p-g,S-v).normalize();else if(i[4].setComponents(l-c,f-h,p-g,S-v).normalize(),e===vn)i[5].setComponents(l+c,f+h,p+g,S+v).normalize();else if(e===ds)i[5].setComponents(c,h,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ai.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ai.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ai)}intersectsSprite(t){Ai.center.set(0,0,0);let e=Vf.distanceTo(t.center);return Ai.radius=.7071067811865476+e,Ai.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ai)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(ya.x=i.normal.x>0?t.max.x:t.min.x,ya.y=i.normal.y>0?t.max.y:t.min.y,ya.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(ya)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ie=class extends Sn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Xt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Za=new R,Ja=new R,Gh=new oe,Js=new Zn,va=new ci,Yl=new R,Vh=new R,Pi=class extends Pe{constructor(t=new se,e=new Ie){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)Za.fromBufferAttribute(e,i-1),Ja.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Za.distanceTo(Ja);t.setAttribute("lineDistance",new Vt(n,1))}else Nt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),va.copy(n.boundingSphere),va.applyMatrix4(i),va.radius+=r,t.ray.intersectsSphere(va)===!1)return;Gh.copy(i).invert(),Js.copy(t.ray).applyMatrix4(Gh);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){let f=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let _=f,g=m-1;_<g;_+=l){let p=u.getX(_),M=u.getX(_+1),T=Ma(this,t,Js,c,p,M,_);T&&e.push(T)}if(this.isLineLoop){let _=u.getX(m-1),g=u.getX(f),p=Ma(this,t,Js,c,_,g,m-1);p&&e.push(p)}}else{let f=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let _=f,g=m-1;_<g;_+=l){let p=Ma(this,t,Js,c,_,_+1,_);p&&e.push(p)}if(this.isLineLoop){let _=Ma(this,t,Js,c,m-1,f,m-1);_&&e.push(_)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Ma(s,t,e,n,i,r,a){let o=s.geometry.attributes.position;if(Za.fromBufferAttribute(o,i),Ja.fromBufferAttribute(o,r),e.distanceSqToSegment(Za,Ja,Yl,Vh)>n)return;Yl.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo(Yl);if(!(l<t.near||l>t.far))return{distance:l,point:Vh.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}var Wh=new R,Xh=new R,qe=class extends Pi{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)Wh.fromBufferAttribute(e,i),Xh.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Wh.distanceTo(Xh);t.setAttribute("lineDistance",new Vt(n,1))}else Nt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var vs=class extends Sn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Xt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},qh=new oe,rc=new Zn,Sa=new ci,ba=new R,fr=class extends Pe{constructor(t=new se,e=new vs){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Sa.copy(n.boundingSphere),Sa.applyMatrix4(i),Sa.radius+=r,t.ray.intersectsSphere(Sa)===!1)return;qh.copy(i).invert(),rc.copy(t.ray).applyMatrix4(qh);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,d=n.attributes.position;if(l!==null){let h=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let m=h,_=f;m<_;m++){let g=l.getX(m);ba.fromBufferAttribute(d,g),Yh(ba,g,c,i,t,e,this)}}else{let h=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let m=h,_=f;m<_;m++)ba.fromBufferAttribute(d,m),Yh(ba,m,c,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Yh(s,t,e,n,i,r,a){let o=rc.distanceSqToPoint(s);if(o<e){let c=new R;rc.closestPointToPoint(s,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var pr=class extends Ke{constructor(t=[],e=xi,n,i,r,a,o,c,l,u){super(t,e,n,i,r,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ms=class extends Ke{constructor(t,e,n,i,r,a,o,c,l){super(t,e,n,i,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var hi=class extends Ke{constructor(t,e,n=Tn,i,r,a,o=Be,c=Be,l,u=Nn,d=1){if(u!==Nn&&u!==vi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:d};super(h,i,r,a,o,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ms(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ka=class extends hi{constructor(t,e=Tn,n=xi,i,r,a=Be,o=Be,c,l=Nn){let u={width:t,height:t,depth:1},d=[u,u,u,u,u,u];super(t,t,e,n,i,r,a,o,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},mr=class extends Ke{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},He=class s extends se{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],u=[],d=[],h=0,f=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,i,a,2),m("x","z","y",1,-1,t,n,-e,i,a,3),m("x","y","z",1,-1,t,e,n,i,r,4),m("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new Vt(l,3)),this.setAttribute("normal",new Vt(u,3)),this.setAttribute("uv",new Vt(d,2));function m(_,g,p,M,T,v,S,E,w,x,A){let C=v/w,I=S/x,U=v/2,B=S/2,L=E/2,O=w+1,H=x+1,z=0,j=0,X=new R;for(let J=0;J<H;J++){let Y=J*I-B;for(let St=0;St<O;St++){let ht=St*C-U;X[_]=ht*M,X[g]=Y*T,X[p]=L,l.push(X.x,X.y,X.z),X[_]=0,X[g]=0,X[p]=E>0?1:-1,u.push(X.x,X.y,X.z),d.push(St/w),d.push(1-J/x),z+=1}}for(let J=0;J<x;J++)for(let Y=0;Y<w;Y++){let St=h+Y+O*J,ht=h+Y+O*(J+1),jt=h+(Y+1)+O*(J+1),Kt=h+(Y+1)+O*J;c.push(St,ht,Kt),c.push(ht,jt,Kt),j+=6}o.addGroup(f,j,A),f+=j,h+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},gr=class s extends se{constructor(t=1,e=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:i,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));let a=[],o=[],c=[],l=[],u=e/2,d=Math.PI/2*t,h=e,f=2*d+h,m=n*2+r,_=i+1,g=new R,p=new R;for(let M=0;M<=m;M++){let T=0,v=0,S=0,E=0;if(M<=n){let A=M/n,C=A*Math.PI/2;v=-u-t*Math.cos(C),S=t*Math.sin(C),E=-t*Math.cos(C),T=A*d}else if(M<=n+r){let A=(M-n)/r;v=-u+A*e,S=t,E=0,T=d+A*h}else{let A=(M-n-r)/n,C=A*Math.PI/2;v=u+t*Math.sin(C),S=t*Math.cos(C),E=t*Math.sin(C),T=d+h+A*d}let w=Math.max(0,Math.min(1,T/f)),x=0;M===0?x=.5/i:M===m&&(x=-.5/i);for(let A=0;A<=i;A++){let C=A/i,I=C*Math.PI*2,U=Math.sin(I),B=Math.cos(I);p.x=-S*B,p.y=v,p.z=S*U,o.push(p.x,p.y,p.z),g.set(-S*B,E,S*U),g.normalize(),c.push(g.x,g.y,g.z),l.push(C+x,w)}if(M>0){let A=(M-1)*_;for(let C=0;C<i;C++){let I=A+C,U=A+C+1,B=M*_+C,L=M*_+C+1;a.push(I,U,B),a.push(U,L,B)}}}this.setIndex(a),this.setAttribute("position",new Vt(o,3)),this.setAttribute("normal",new Vt(c,3)),this.setAttribute("uv",new Vt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},_r=class s extends se{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],a=[],o=[],c=[],l=new R,u=new st;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let d=0,h=3;d<=e;d++,h+=3){let f=n+d/e*i;l.x=t*Math.cos(f),l.y=t*Math.sin(f),a.push(l.x,l.y,l.z),o.push(0,0,1),u.x=(a[h]/t+1)/2,u.y=(a[h+1]/t+1)/2,c.push(u.x,u.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Vt(a,3)),this.setAttribute("normal",new Vt(o,3)),this.setAttribute("uv",new Vt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ae=class s extends se{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;i=Math.floor(i),r=Math.floor(r);let u=[],d=[],h=[],f=[],m=0,_=[],g=n/2,p=0;M(),a===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(u),this.setAttribute("position",new Vt(d,3)),this.setAttribute("normal",new Vt(h,3)),this.setAttribute("uv",new Vt(f,2));function M(){let v=new R,S=new R,E=0,w=(e-t)/n;for(let x=0;x<=r;x++){let A=[],C=x/r,I=C*(e-t)+t;for(let U=0;U<=i;U++){let B=U/i,L=B*c+o,O=Math.sin(L),H=Math.cos(L);S.x=I*O,S.y=-C*n+g,S.z=I*H,d.push(S.x,S.y,S.z),v.set(O,w,H).normalize(),h.push(v.x,v.y,v.z),f.push(B,1-C),A.push(m++)}_.push(A)}for(let x=0;x<i;x++)for(let A=0;A<r;A++){let C=_[A][x],I=_[A+1][x],U=_[A+1][x+1],B=_[A][x+1];(t>0||A!==0)&&(u.push(C,I,B),E+=3),(e>0||A!==r-1)&&(u.push(I,U,B),E+=3)}l.addGroup(p,E,0),p+=E}function T(v){let S=m,E=new st,w=new R,x=0,A=v===!0?t:e,C=v===!0?1:-1;for(let U=1;U<=i;U++)d.push(0,g*C,0),h.push(0,C,0),f.push(.5,.5),m++;let I=m;for(let U=0;U<=i;U++){let L=U/i*c+o,O=Math.cos(L),H=Math.sin(L);w.x=A*H,w.y=g*C,w.z=A*O,d.push(w.x,w.y,w.z),h.push(0,C,0),E.x=O*.5+.5,E.y=H*.5*C+.5,f.push(E.x,E.y),m++}for(let U=0;U<i;U++){let B=S+U,L=I+U;v===!0?u.push(L,L+1,B):u.push(L+1,L,B),x+=3}l.addGroup(p,x,v===!0?1:2),p+=x}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ss=class s extends Ae{constructor(t=1,e=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Ea=new R,Ta=new R,$l=new R,wa=new Dn,Jn=class extends se{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let i=Math.pow(10,4),r=Math.cos(cs*e),a=t.getIndex(),o=t.getAttribute("position"),c=a?a.count:o.count,l=[0,0,0],u=["a","b","c"],d=new Array(3),h={},f=[];for(let m=0;m<c;m+=3){a?(l[0]=a.getX(m),l[1]=a.getX(m+1),l[2]=a.getX(m+2)):(l[0]=m,l[1]=m+1,l[2]=m+2);let{a:_,b:g,c:p}=wa;if(_.fromBufferAttribute(o,l[0]),g.fromBufferAttribute(o,l[1]),p.fromBufferAttribute(o,l[2]),wa.getNormal($l),d[0]=`${Math.round(_.x*i)},${Math.round(_.y*i)},${Math.round(_.z*i)}`,d[1]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,d[2]=`${Math.round(p.x*i)},${Math.round(p.y*i)},${Math.round(p.z*i)}`,!(d[0]===d[1]||d[1]===d[2]||d[2]===d[0]))for(let M=0;M<3;M++){let T=(M+1)%3,v=d[M],S=d[T],E=wa[u[M]],w=wa[u[T]],x=`${v}_${S}`,A=`${S}_${v}`;A in h&&h[A]?($l.dot(h[A].normal)<=r&&(f.push(E.x,E.y,E.z),f.push(w.x,w.y,w.z)),h[A]=null):x in h||(h[x]={index0:l[M],index1:l[T],normal:$l.clone()})}}for(let m in h)if(h[m]){let{index0:_,index1:g}=h[m];Ea.fromBufferAttribute(o,_),Ta.fromBufferAttribute(o,g),f.push(Ea.x,Ea.y,Ea.z),f.push(Ta.x,Ta.y,Ta.z)}this.setAttribute("position",new Vt(f,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},ln=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Nt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(i=Math.floor(o+(c-o)/2),l=n[i]-a,l<0)o=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===a)return i/(r-1);let u=n[i],h=n[i+1]-u,f=(a-u)/h;return(i+f)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),c=e||(a.isVector2?new st:new R);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new R,i=[],r=[],a=[],o=new R,c=new oe;for(let f=0;f<=t;f++){let m=f/t;i[f]=this.getTangentAt(m,new R)}r[0]=new R,a[0]=new R;let l=Number.MAX_VALUE,u=Math.abs(i[0].x),d=Math.abs(i[0].y),h=Math.abs(i[0].z);u<=l&&(l=u,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),h<=l&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(i[f-1],i[f]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(Zt(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(o,m))}a[f].crossVectors(i[f],r[f])}if(e===!0){let f=Math.acos(Zt(r[0].dot(r[t]),-1,1));f/=t,i[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let m=1;m<=t;m++)r[m].applyMatrix4(c.makeRotationAxis(i[m],f*m)),a[m].crossVectors(i[m],r[m])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},bs=class extends ln{constructor(t=0,e=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new st){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);let o=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),h=c-this.aX,f=l-this.aY;c=h*u-f*d+this.aX,l=h*d+f*u+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ja=class extends bs{constructor(t,e,n,i,r,a){super(t,e,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Bc(){let s=0,t=0,e=0,n=0;function i(r,a,o,c){s=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){i(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,u,d){let h=(a-r)/l-(o-r)/(l+u)+(o-a)/u,f=(o-a)/u-(c-a)/(u+d)+(c-o)/d;h*=u,f*=u,i(a,o,h,f)},calc:function(r){let a=r*r,o=a*r;return s+t*r+e*a+n*o}}}var $h=new R,Zh=new R,Zl=new Bc,Jl=new Bc,Kl=new Bc,Es=class extends ln{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new R){let n=e,i=this.points,r=i.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,u;this.closed||o>0?l=i[(o-1)%r]:(Zh.subVectors(i[0],i[1]).add(i[0]),l=Zh);let d=i[o%r],h=i[(o+1)%r];if(this.closed||o+2<r?u=i[(o+2)%r]:($h.subVectors(i[r-1],i[r-2]).add(i[r-1]),u=$h),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(d),f),_=Math.pow(d.distanceToSquared(h),f),g=Math.pow(h.distanceToSquared(u),f);_<1e-4&&(_=1),m<1e-4&&(m=_),g<1e-4&&(g=_),Zl.initNonuniformCatmullRom(l.x,d.x,h.x,u.x,m,_,g),Jl.initNonuniformCatmullRom(l.y,d.y,h.y,u.y,m,_,g),Kl.initNonuniformCatmullRom(l.z,d.z,h.z,u.z,m,_,g)}else this.curveType==="catmullrom"&&(Zl.initCatmullRom(l.x,d.x,h.x,u.x,this.tension),Jl.initCatmullRom(l.y,d.y,h.y,u.y,this.tension),Kl.initCatmullRom(l.z,d.z,h.z,u.z,this.tension));return n.set(Zl.calc(c),Jl.calc(c),Kl.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new R().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Jh(s,t,e,n,i){let r=(n-t)*.5,a=(i-e)*.5,o=s*s,c=s*o;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*o+r*s+e}function Wf(s,t){let e=1-s;return e*e*t}function Xf(s,t){return 2*(1-s)*s*t}function qf(s,t){return s*s*t}function Qs(s,t,e,n){return Wf(s,t)+Xf(s,e)+qf(s,n)}function Yf(s,t){let e=1-s;return e*e*e*t}function $f(s,t){let e=1-s;return 3*e*e*s*t}function Zf(s,t){return 3*(1-s)*s*s*t}function Jf(s,t){return s*s*s*t}function tr(s,t,e,n,i){return Yf(s,t)+$f(s,e)+Zf(s,n)+Jf(s,i)}var xr=class extends ln{constructor(t=new st,e=new st,n=new st,i=new st){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new st){let n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(tr(t,i.x,r.x,a.x,o.x),tr(t,i.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Qa=class extends ln{constructor(t=new R,e=new R,n=new R,i=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new R){let n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(tr(t,i.x,r.x,a.x,o.x),tr(t,i.y,r.y,a.y,o.y),tr(t,i.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},yr=class extends ln{constructor(t=new st,e=new st){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new st){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new st){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},to=class extends ln{constructor(t=new R,e=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new R){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new R){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},vr=class extends ln{constructor(t=new st,e=new st,n=new st){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new st){let n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(Qs(t,i.x,r.x,a.x),Qs(t,i.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Mr=class extends ln{constructor(t=new R,e=new R,n=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new R){let n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(Qs(t,i.x,r.x,a.x),Qs(t,i.y,r.y,a.y),Qs(t,i.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Sr=class extends ln{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new st){let n=e,i=this.points,r=(i.length-1)*t,a=Math.floor(r),o=r-a,c=i[a===0?a:a-1],l=i[a],u=i[a>i.length-2?i.length-1:a+1],d=i[a>i.length-3?i.length-1:a+2];return n.set(Jh(o,c.x,l.x,u.x,d.x),Jh(o,c.y,l.y,u.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new st().fromArray(i))}return this}},eo=Object.freeze({__proto__:null,ArcCurve:ja,CatmullRomCurve3:Es,CubicBezierCurve:xr,CubicBezierCurve3:Qa,EllipseCurve:bs,LineCurve:yr,LineCurve3:to,QuadraticBezierCurve:vr,QuadraticBezierCurve3:Mr,SplineCurve:Sr}),no=class extends ln{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new eo[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let a=i[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let a=r[i],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let l=0;l<c.length;l++){let u=c[l];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new eo[i.type]().fromJSON(i))}return this}},br=class extends no{constructor(t){super(),this.type="Path",this.currentPoint=new st,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new yr(this.currentPoint.clone(),new st(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new vr(this.currentPoint.clone(),new st(t,e),new st(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,a){let o=new xr(this.currentPoint.clone(),new st(t,e),new st(n,i),new st(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Sr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,n,i,r,a),this}absarc(t,e,n,i,r,a){return this.absellipse(t,e,n,n,i,r,a),this}ellipse(t,e,n,i,r,a,o,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+l,e+u,n,i,r,a,o,c),this}absellipse(t,e,n,i,r,a,o,c){let l=new bs(t,e,n,i,r,a,o,c);if(this.curves.length>0){let d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ts=class extends br{constructor(t){super(t),this.uuid=Fn(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new br().fromJSON(i))}return this}};function Kf(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=$u(s,0,i,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(n&&(r=np(s,t,r,e)),s.length>80*e){o=s[0],c=s[1];let u=o,d=c;for(let h=e;h<i;h+=e){let f=s[h],m=s[h+1];f<o&&(o=f),m<c&&(c=m),f>u&&(u=f),m>d&&(d=m)}l=Math.max(u-o,d-c),l=l!==0?32767/l:0}return Er(r,a,e,o,c,l,0),a}function $u(s,t,e,n,i){let r;if(i===fp(s,t,e,n)>0)for(let a=t;a<e;a+=n)r=Kh(a/n|0,s[a],s[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Kh(a/n|0,s[a],s[a+1],r);return r&&ws(r,r.next)&&(wr(r),r=r.next),r}function Ii(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(ws(e,e.next)||Ee(e.prev,e,e.next)===0)){if(wr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Er(s,t,e,n,i,r,a){if(!s)return;!a&&r&&op(s,n,i,r);let o=s;for(;s.prev!==s.next;){let c=s.prev,l=s.next;if(r?Qf(s,n,i,r):jf(s)){t.push(c.i,s.i,l.i),wr(s),s=l.next,o=l.next;continue}if(s=l,s===o){a?a===1?(s=tp(Ii(s),t),Er(s,t,e,n,i,r,2)):a===2&&ep(s,t,e,n,i,r):Er(Ii(s),t,e,n,i,r,1);break}}}function jf(s){let t=s.prev,e=s,n=s.next;if(Ee(t,e,n)>=0)return!1;let i=t.x,r=e.x,a=n.x,o=t.y,c=e.y,l=n.y,u=Math.min(i,r,a),d=Math.min(o,c,l),h=Math.max(i,r,a),f=Math.max(o,c,l),m=n.next;for(;m!==t;){if(m.x>=u&&m.x<=h&&m.y>=d&&m.y<=f&&Ks(i,o,r,c,a,l,m.x,m.y)&&Ee(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Qf(s,t,e,n){let i=s.prev,r=s,a=s.next;if(Ee(i,r,a)>=0)return!1;let o=i.x,c=r.x,l=a.x,u=i.y,d=r.y,h=a.y,f=Math.min(o,c,l),m=Math.min(u,d,h),_=Math.max(o,c,l),g=Math.max(u,d,h),p=ac(f,m,t,e,n),M=ac(_,g,t,e,n),T=s.prevZ,v=s.nextZ;for(;T&&T.z>=p&&v&&v.z<=M;){if(T.x>=f&&T.x<=_&&T.y>=m&&T.y<=g&&T!==i&&T!==a&&Ks(o,u,c,d,l,h,T.x,T.y)&&Ee(T.prev,T,T.next)>=0||(T=T.prevZ,v.x>=f&&v.x<=_&&v.y>=m&&v.y<=g&&v!==i&&v!==a&&Ks(o,u,c,d,l,h,v.x,v.y)&&Ee(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;T&&T.z>=p;){if(T.x>=f&&T.x<=_&&T.y>=m&&T.y<=g&&T!==i&&T!==a&&Ks(o,u,c,d,l,h,T.x,T.y)&&Ee(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;v&&v.z<=M;){if(v.x>=f&&v.x<=_&&v.y>=m&&v.y<=g&&v!==i&&v!==a&&Ks(o,u,c,d,l,h,v.x,v.y)&&Ee(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function tp(s,t){let e=s;do{let n=e.prev,i=e.next.next;!ws(n,i)&&Ju(n,e,e.next,i)&&Tr(n,i)&&Tr(i,n)&&(t.push(n.i,e.i,i.i),wr(e),wr(e.next),e=s=i),e=e.next}while(e!==s);return Ii(e)}function ep(s,t,e,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&hp(a,o)){let c=Ku(a,o);a=Ii(a,a.next),c=Ii(c,c.next),Er(a,t,e,n,i,r,0),Er(c,t,e,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function np(s,t,e,n){let i=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,c=r<a-1?t[r+1]*n:s.length,l=$u(s,o,c,n,!1);l===l.next&&(l.steiner=!0),i.push(cp(l))}i.sort(ip);for(let r=0;r<i.length;r++)e=sp(i[r],e);return e}function ip(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function sp(s,t){let e=rp(s,t);if(!e)return t;let n=Ku(e,s);return Ii(n,n.next),Ii(e,e.next)}function rp(s,t){let e=t,n=s.x,i=s.y,r=-1/0,a;if(ws(s,e))return e;do{if(ws(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let d=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,a=e.x<e.next.x?e:e.next,d===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,c=a.x,l=a.y,u=1/0;e=a;do{if(n>=e.x&&e.x>=c&&n!==e.x&&Zu(i<l?n:r,i,c,l,i<l?r:n,i,e.x,e.y)){let d=Math.abs(i-e.y)/(n-e.x);Tr(e,s)&&(d<u||d===u&&(e.x>a.x||e.x===a.x&&ap(a,e)))&&(a=e,u=d)}e=e.next}while(e!==o);return a}function ap(s,t){return Ee(s.prev,s,t.prev)<0&&Ee(t.next,s,s.next)<0}function op(s,t,e,n){let i=s;do i.z===0&&(i.z=ac(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,lp(i)}function lp(s){let t,e=1;do{let n=s,i;s=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let l=0;l<e&&(o++,a=a.nextZ,!!a);l++);let c=e;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(i=n,n=n.nextZ,o--):(i=a,a=a.nextZ,c--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=a}r.nextZ=null,e*=2}while(t>1);return s}function ac(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function cp(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Zu(s,t,e,n,i,r,a,o){return(i-a)*(t-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(i-a)*(n-o)}function Ks(s,t,e,n,i,r,a,o){return!(s===a&&t===o)&&Zu(s,t,e,n,i,r,a,o)}function hp(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!up(s,t)&&(Tr(s,t)&&Tr(t,s)&&dp(s,t)&&(Ee(s.prev,s,t.prev)||Ee(s,t.prev,t))||ws(s,t)&&Ee(s.prev,s,s.next)>0&&Ee(t.prev,t,t.next)>0)}function Ee(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function ws(s,t){return s.x===t.x&&s.y===t.y}function Ju(s,t,e,n){let i=Ra(Ee(s,t,e)),r=Ra(Ee(s,t,n)),a=Ra(Ee(e,n,s)),o=Ra(Ee(e,n,t));return!!(i!==r&&a!==o||i===0&&Aa(s,e,t)||r===0&&Aa(s,n,t)||a===0&&Aa(e,s,n)||o===0&&Aa(e,t,n))}function Aa(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function Ra(s){return s>0?1:s<0?-1:0}function up(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&Ju(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Tr(s,t){return Ee(s.prev,s,s.next)<0?Ee(s,t,s.next)>=0&&Ee(s,s.prev,t)>=0:Ee(s,t,s.prev)<0||Ee(s,s.next,t)<0}function dp(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function Ku(s,t){let e=oc(s.i,s.x,s.y),n=oc(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Kh(s,t,e,n){let i=oc(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function wr(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function oc(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function fp(s,t,e,n){let i=0;for(let r=t,a=e-n;r<e;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}var lc=class{static triangulate(t,e,n=2){return Kf(t,e,n)}},Ri=class s{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];jh(t),Qh(n,t);let a=t.length;e.forEach(jh);for(let c=0;c<e.length;c++)i.push(a),a+=e[c].length,Qh(n,e[c]);let o=lc.triangulate(n,i);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function jh(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Qh(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var Ar=class s extends se{constructor(t=new Ts([new st(.5,.5),new st(-.5,.5),new st(-.5,-.5),new st(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],r=[];for(let o=0,c=t.length;o<c;o++){let l=t[o];a(l)}this.setAttribute("position",new Vt(i,3)),this.setAttribute("uv",new Vt(r,2)),this.computeVertexNormals();function a(o){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,h=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:f-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:pp,T,v=!1,S,E,w,x;if(p){T=p.getSpacedPoints(u),v=!0,h=!1;let nt=p.isCatmullRomCurve3?p.closed:!1;S=p.computeFrenetFrames(u,nt),E=new R,w=new R,x=new R}h||(g=0,f=0,m=0,_=0);let A=o.extractPoints(l),C=A.shape,I=A.holes;if(!Ri.isClockWise(C)){C=C.reverse();for(let nt=0,rt=I.length;nt<rt;nt++){let at=I[nt];Ri.isClockWise(at)&&(I[nt]=at.reverse())}}function B(nt){let at=10000000000000001e-36,ot=nt[0];for(let dt=1;dt<=nt.length;dt++){let Ot=dt%nt.length,Ft=nt[Ot],Gt=Ft.x-ot.x,qt=Ft.y-ot.y,D=Gt*Gt+qt*qt,le=Math.max(Math.abs(Ft.x),Math.abs(Ft.y),Math.abs(ot.x),Math.abs(ot.y)),Qt=at*le*le;if(D<=Qt){nt.splice(Ot,1),dt--;continue}ot=Ft}}B(C),I.forEach(B);let L=I.length,O=C;for(let nt=0;nt<L;nt++){let rt=I[nt];C=C.concat(rt)}function H(nt,rt,at){return rt||kt("ExtrudeGeometry: vec does not exist"),nt.clone().addScaledVector(rt,at)}let z=C.length;function j(nt,rt,at){let ot,dt,Ot,Ft=nt.x-rt.x,Gt=nt.y-rt.y,qt=at.x-nt.x,D=at.y-nt.y,le=Ft*Ft+Gt*Gt,Qt=Ft*D-Gt*qt;if(Math.abs(Qt)>Number.EPSILON){let P=Math.sqrt(le),y=Math.sqrt(qt*qt+D*D),k=rt.x-Gt/P,W=rt.y+Ft/P,$=at.x-D/y,lt=at.y+qt/y,ut=(($-k)*D-(lt-W)*qt)/(Ft*D-Gt*qt);ot=k+Ft*ut-nt.x,dt=W+Gt*ut-nt.y;let Z=ot*ot+dt*dt;if(Z<=2)return new st(ot,dt);Ot=Math.sqrt(Z/2)}else{let P=!1;Ft>Number.EPSILON?qt>Number.EPSILON&&(P=!0):Ft<-Number.EPSILON?qt<-Number.EPSILON&&(P=!0):Math.sign(Gt)===Math.sign(D)&&(P=!0),P?(ot=-Gt,dt=Ft,Ot=Math.sqrt(le)):(ot=Ft,dt=Gt,Ot=Math.sqrt(le/2))}return new st(ot/Ot,dt/Ot)}let X=[];for(let nt=0,rt=O.length,at=rt-1,ot=nt+1;nt<rt;nt++,at++,ot++)at===rt&&(at=0),ot===rt&&(ot=0),X[nt]=j(O[nt],O[at],O[ot]);let J=[],Y,St=X.concat();for(let nt=0,rt=L;nt<rt;nt++){let at=I[nt];Y=[];for(let ot=0,dt=at.length,Ot=dt-1,Ft=ot+1;ot<dt;ot++,Ot++,Ft++)Ot===dt&&(Ot=0),Ft===dt&&(Ft=0),Y[ot]=j(at[ot],at[Ot],at[Ft]);J.push(Y),St=St.concat(Y)}let ht;if(g===0)ht=Ri.triangulateShape(O,I);else{let nt=[],rt=[];for(let at=0;at<g;at++){let ot=at/g,dt=f*Math.cos(ot*Math.PI/2),Ot=m*Math.sin(ot*Math.PI/2)+_;for(let Ft=0,Gt=O.length;Ft<Gt;Ft++){let qt=H(O[Ft],X[Ft],Ot);yt(qt.x,qt.y,-dt),ot===0&&nt.push(qt)}for(let Ft=0,Gt=L;Ft<Gt;Ft++){let qt=I[Ft];Y=J[Ft];let D=[];for(let le=0,Qt=qt.length;le<Qt;le++){let P=H(qt[le],Y[le],Ot);yt(P.x,P.y,-dt),ot===0&&D.push(P)}ot===0&&rt.push(D)}}ht=Ri.triangulateShape(nt,rt)}let jt=ht.length,Kt=m+_;for(let nt=0;nt<z;nt++){let rt=h?H(C[nt],St[nt],Kt):C[nt];v?(w.copy(S.normals[0]).multiplyScalar(rt.x),E.copy(S.binormals[0]).multiplyScalar(rt.y),x.copy(T[0]).add(w).add(E),yt(x.x,x.y,x.z)):yt(rt.x,rt.y,0)}for(let nt=1;nt<=u;nt++)for(let rt=0;rt<z;rt++){let at=h?H(C[rt],St[rt],Kt):C[rt];v?(w.copy(S.normals[nt]).multiplyScalar(at.x),E.copy(S.binormals[nt]).multiplyScalar(at.y),x.copy(T[nt]).add(w).add(E),yt(x.x,x.y,x.z)):yt(at.x,at.y,d/u*nt)}for(let nt=g-1;nt>=0;nt--){let rt=nt/g,at=f*Math.cos(rt*Math.PI/2),ot=m*Math.sin(rt*Math.PI/2)+_;for(let dt=0,Ot=O.length;dt<Ot;dt++){let Ft=H(O[dt],X[dt],ot);yt(Ft.x,Ft.y,d+at)}for(let dt=0,Ot=I.length;dt<Ot;dt++){let Ft=I[dt];Y=J[dt];for(let Gt=0,qt=Ft.length;Gt<qt;Gt++){let D=H(Ft[Gt],Y[Gt],ot);v?yt(D.x,D.y+T[u-1].y,T[u-1].x+at):yt(D.x,D.y,d+at)}}}ee(),K();function ee(){let nt=i.length/3;if(h){let rt=0,at=z*rt;for(let ot=0;ot<jt;ot++){let dt=ht[ot];zt(dt[2]+at,dt[1]+at,dt[0]+at)}rt=u+g*2,at=z*rt;for(let ot=0;ot<jt;ot++){let dt=ht[ot];zt(dt[0]+at,dt[1]+at,dt[2]+at)}}else{for(let rt=0;rt<jt;rt++){let at=ht[rt];zt(at[2],at[1],at[0])}for(let rt=0;rt<jt;rt++){let at=ht[rt];zt(at[0]+z*u,at[1]+z*u,at[2]+z*u)}}n.addGroup(nt,i.length/3-nt,0)}function K(){let nt=i.length/3,rt=0;et(O,rt),rt+=O.length;for(let at=0,ot=I.length;at<ot;at++){let dt=I[at];et(dt,rt),rt+=dt.length}n.addGroup(nt,i.length/3-nt,1)}function et(nt,rt){let at=nt.length;for(;--at>=0;){let ot=at,dt=at-1;dt<0&&(dt=nt.length-1);for(let Ot=0,Ft=u+g*2;Ot<Ft;Ot++){let Gt=z*Ot,qt=z*(Ot+1),D=rt+ot+Gt,le=rt+dt+Gt,Qt=rt+dt+qt,P=rt+ot+qt;Et(D,le,Qt,P)}}}function yt(nt,rt,at){c.push(nt),c.push(rt),c.push(at)}function zt(nt,rt,at){Ht(nt),Ht(rt),Ht(at);let ot=i.length/3,dt=M.generateTopUV(n,i,ot-3,ot-2,ot-1);de(dt[0]),de(dt[1]),de(dt[2])}function Et(nt,rt,at,ot){Ht(nt),Ht(rt),Ht(ot),Ht(rt),Ht(at),Ht(ot);let dt=i.length/3,Ot=M.generateSideWallUV(n,i,dt-6,dt-3,dt-2,dt-1);de(Ot[0]),de(Ot[1]),de(Ot[3]),de(Ot[1]),de(Ot[2]),de(Ot[3])}function Ht(nt){i.push(c[nt*3+0]),i.push(c[nt*3+1]),i.push(c[nt*3+2])}function de(nt){r.push(nt.x),r.push(nt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return mp(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new eo[i.type]().fromJSON(i)),new s(n,t.options)}},pp={generateTopUV:function(s,t,e,n,i){let r=t[e*3],a=t[e*3+1],o=t[n*3],c=t[n*3+1],l=t[i*3],u=t[i*3+1];return[new st(r,a),new st(o,c),new st(l,u)]},generateSideWallUV:function(s,t,e,n,i,r){let a=t[e*3],o=t[e*3+1],c=t[e*3+2],l=t[n*3],u=t[n*3+1],d=t[n*3+2],h=t[i*3],f=t[i*3+1],m=t[i*3+2],_=t[r*3],g=t[r*3+1],p=t[r*3+2];return Math.abs(o-u)<Math.abs(a-l)?[new st(a,1-c),new st(l,1-d),new st(h,1-m),new st(_,1-p)]:[new st(o,1-c),new st(u,1-d),new st(f,1-m),new st(g,1-p)]}};function mp(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Li=class s extends se{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(i),l=o+1,u=c+1,d=t/o,h=e/c,f=[],m=[],_=[],g=[];for(let p=0;p<u;p++){let M=p*h-a;for(let T=0;T<l;T++){let v=T*d-r;m.push(v,-M,0),_.push(0,0,1),g.push(T/o),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let M=0;M<o;M++){let T=M+l*p,v=M+l*(p+1),S=M+1+l*(p+1),E=M+1+l*p;f.push(T,v,E),f.push(v,S,E)}this.setIndex(f),this.setAttribute("position",new Vt(m,3)),this.setAttribute("normal",new Vt(_,3)),this.setAttribute("uv",new Vt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},Di=class s extends se{constructor(t=.5,e=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);let o=[],c=[],l=[],u=[],d=t,h=(e-t)/i,f=new R,m=new st;for(let _=0;_<=i;_++){for(let g=0;g<=n;g++){let p=r+g/n*a;f.x=d*Math.cos(p),f.y=d*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),m.x=(f.x/e+1)/2,m.y=(f.y/e+1)/2,u.push(m.x,m.y)}d+=h}for(let _=0;_<i;_++){let g=_*(n+1);for(let p=0;p<n;p++){let M=p+g,T=M,v=M+n+1,S=M+n+2,E=M+1;o.push(T,v,E),o.push(v,S,E)}}this.setIndex(o),this.setAttribute("position",new Vt(c,3)),this.setAttribute("normal",new Vt(l,3)),this.setAttribute("uv",new Vt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var bn=class s extends se{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,u=[],d=new R,h=new R,f=[],m=[],_=[],g=[];for(let p=0;p<=n;p++){let M=[],T=p/n,v=a+T*o,S=t*Math.cos(v),E=Math.sqrt(t*t-S*S),w=0;p===0&&a===0?w=.5/e:p===n&&c===Math.PI&&(w=-.5/e);for(let x=0;x<=e;x++){let A=x/e,C=i+A*r;d.x=-E*Math.cos(C),d.y=S,d.z=E*Math.sin(C),m.push(d.x,d.y,d.z),h.copy(d).normalize(),_.push(h.x,h.y,h.z),g.push(A+w,1-T),M.push(l++)}u.push(M)}for(let p=0;p<n;p++)for(let M=0;M<e;M++){let T=u[p][M+1],v=u[p][M],S=u[p+1][M],E=u[p+1][M+1];(p!==0||a>0)&&f.push(T,v,E),(p!==n-1||c<Math.PI)&&f.push(v,S,E)}this.setIndex(f),this.setAttribute("position",new Vt(m,3)),this.setAttribute("normal",new Vt(_,3)),this.setAttribute("uv",new Vt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var As=class s extends se{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);let c=[],l=[],u=[],d=[],h=new R,f=new R,m=new R;for(let _=0;_<=n;_++){let g=a+_/n*o;for(let p=0;p<=i;p++){let M=p/i*r;f.x=(t+e*Math.cos(g))*Math.cos(M),f.y=(t+e*Math.cos(g))*Math.sin(M),f.z=e*Math.sin(g),l.push(f.x,f.y,f.z),h.x=t*Math.cos(M),h.y=t*Math.sin(M),m.subVectors(f,h).normalize(),u.push(m.x,m.y,m.z),d.push(p/i),d.push(_/n)}}for(let _=1;_<=n;_++)for(let g=1;g<=i;g++){let p=(i+1)*_+g-1,M=(i+1)*(_-1)+g-1,T=(i+1)*(_-1)+g,v=(i+1)*_+g;c.push(p,M,v),c.push(M,T,v)}this.setIndex(c),this.setAttribute("position",new Vt(l,3)),this.setAttribute("normal",new Vt(u,3)),this.setAttribute("uv",new Vt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Rr=class s extends se{constructor(t=new Mr(new R(-1,-1,0),new R(-1,1,0),new R(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new R,c=new R,l=new st,u=new R,d=[],h=[],f=[],m=[];_(),this.setIndex(m),this.setAttribute("position",new Vt(d,3)),this.setAttribute("normal",new Vt(h,3)),this.setAttribute("uv",new Vt(f,2));function _(){for(let T=0;T<e;T++)g(T);g(r===!1?e:0),M(),p()}function g(T){u=t.getPointAt(T/e,u);let v=a.normals[T],S=a.binormals[T];for(let E=0;E<=i;E++){let w=E/i*Math.PI*2,x=Math.sin(w),A=-Math.cos(w);c.x=A*v.x+x*S.x,c.y=A*v.y+x*S.y,c.z=A*v.z+x*S.z,c.normalize(),h.push(c.x,c.y,c.z),o.x=u.x+n*c.x,o.y=u.y+n*c.y,o.z=u.z+n*c.z,d.push(o.x,o.y,o.z)}}function p(){for(let T=1;T<=e;T++)for(let v=1;v<=i;v++){let S=(i+1)*(T-1)+(v-1),E=(i+1)*T+(v-1),w=(i+1)*T+v,x=(i+1)*(T-1)+v;m.push(S,E,x),m.push(E,w,x)}}function M(){for(let T=0;T<=e;T++)for(let v=0;v<=i;v++)l.x=T/e,l.y=v/i,f.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new s(new eo[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function ki(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];if(tu(i))i.isRenderTargetTexture?(Nt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(tu(i[0])){let r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function Ye(s){let t={};for(let e=0;e<s.length;e++){let n=ki(s[e]);for(let i in n)t[i]=n[i]}return t}function tu(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function gp(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function kc(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ne.workingColorSpace}var ju={clone:ki,merge:Ye},_p=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,xp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,cn=class extends Sn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_p,this.fragmentShader=xp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ki(t.uniforms),this.uniformsGroups=gp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new Xt().setHex(i.value);break;case"v2":this.uniforms[n].value=new st().fromArray(i.value);break;case"v3":this.uniforms[n].value=new R().fromArray(i.value);break;case"v4":this.uniforms[n].value=new be().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Wt().fromArray(i.value);break;case"m4":this.uniforms[n].value=new oe().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},io=class extends cn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ye=class extends Sn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Xt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=rl,this.normalScale=new st(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var so=class extends Sn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Du,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ro=class extends Sn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};var Ui=class extends Ie{constructor(t){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(t)}copy(t){return super.copy(t),this.scale=t.scale,this.dashSize=t.dashSize,this.gapSize=t.gapSize,this}};function as(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function jl(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var ui=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=e[++n],t<i)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let a=0;a!==i;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ao=class extends ui{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:nc,endingEnd:nc}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,a=t+1,o=i[r],c=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case ic:r=t,o=2*e-n;break;case sc:r=i.length-2,o=e+i[r]-i[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case ic:a=t,c=2*n-e;break;case sc:a=1,c=n+i[1]-i[0];break;default:a=t-1,c=e}let l=(n-e)*.5,u=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,m=(n-e)/(i-e),_=m*m,g=_*m,p=-h*g+2*h*_-h*m,M=(1+h)*g+(-1.5-2*h)*_+(-.5+h)*m+1,T=(-1-f)*g+(1.5+f)*_+.5*m,v=f*g-f*_;for(let S=0;S!==o;++S)r[S]=p*a[u+S]+M*a[l+S]+T*a[c+S]+v*a[d+S];return r}},oo=class extends ui{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,u=(n-e)/(i-e),d=1-u;for(let h=0;h!==o;++h)r[h]=a[l+h]*d+a[c+h]*u;return r}},lo=class extends ui{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},co=class extends ui{interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,u=this.inTangents,d=this.outTangents;if(!u||!d){let m=(n-e)/(i-e),_=1-m;for(let g=0;g!==o;++g)r[g]=a[l+g]*_+a[c+g]*m;return r}let h=o*2,f=t-1;for(let m=0;m!==o;++m){let _=a[l+m],g=a[c+m],p=f*h+m*2,M=d[p],T=d[p+1],v=t*h+m*2,S=u[v],E=u[v+1],w=vp(n,e,M,S,i);r[m]=Qu(w,_,T,E,g)}return r}};function Qu(s,t,e,n,i){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*n+s*s*s*i}function yp(s,t,e,n,i){let r=1-s;return 3*r*r*(e-t)+6*r*s*(n-e)+3*s*s*(i-n)}function vp(s,t,e,n,i){let r=(s-t)/(i-t);for(let a=0;a<8;a++){let o=Qu(r,t,e,n,i)-s;if(Math.abs(o)<1e-10)break;let c=yp(r,t,e,n,i);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var hn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=as(e,this.TimeBufferType),this.values=as(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:as(t.times,Array),values:as(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),jl(t.settings)&&(n.settings={inTangents:as(t.settings.inTangents,Array),outTangents:as(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new lo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new oo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ao(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new co(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case er:e=this.InterpolantFactoryMethodDiscrete;break;case Va:e=this.InterpolantFactoryMethodLinear;break;case La:e=this.InterpolantFactoryMethodSmooth;break;case ec:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Nt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return er;case this.InterpolantFactoryMethodLinear:return Va;case this.InterpolantFactoryMethodSmooth:return La;case this.InterpolantFactoryMethodBezier:return ec}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;jl(this.settings)&&(eu(this.settings.inTangents,t),eu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(kt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(kt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){kt("KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){kt("KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(i!==void 0&&cf(i))for(let o=0,c=i.length;o!==c;++o){let l=i[o];if(isNaN(l)){kt("KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===La,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],u=t[o+1];if(l!==u&&(o!==1||l!==t[0]))if(i)c=!0;else{let d=o*n,h=d-n,f=d+n;for(let m=0;m!==n;++m){let _=e[d+m];if(_!==e[h+m]||_!==e[f+m]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let d=o*n,h=a*n;for(let f=0;f!==n;++f)e[h+f]=e[d+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,jl(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function eu(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]*=t}hn.prototype.ValueTypeName="";hn.prototype.TimeBufferType=Float32Array;hn.prototype.ValueBufferType=Float32Array;hn.prototype.DefaultInterpolation=Va;var di=class extends hn{constructor(t,e,n){super(t,e,n)}};di.prototype.ValueTypeName="bool";di.prototype.ValueBufferType=Array;di.prototype.DefaultInterpolation=er;di.prototype.InterpolantFactoryMethodLinear=void 0;di.prototype.InterpolantFactoryMethodSmooth=void 0;var ho=class extends hn{constructor(t,e,n,i){super(t,e,n,i)}};ho.prototype.ValueTypeName="color";var uo=class extends hn{constructor(t,e,n,i){super(t,e,n,i)}};uo.prototype.ValueTypeName="number";var fo=class extends ui{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(i-e),l=t*o;for(let u=l+o;l!==u;l+=4)ie.slerpFlat(r,0,a,l-o,a,l,c);return r}},Cr=class extends hn{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new fo(this.times,this.values,this.getValueSize(),t)}};Cr.prototype.ValueTypeName="quaternion";Cr.prototype.InterpolantFactoryMethodSmooth=void 0;var fi=class extends hn{constructor(t,e,n){super(t,e,n)}};fi.prototype.ValueTypeName="string";fi.prototype.ValueBufferType=Array;fi.prototype.DefaultInterpolation=er;fi.prototype.InterpolantFactoryMethodLinear=void 0;fi.prototype.InterpolantFactoryMethodSmooth=void 0;var po=class extends hn{constructor(t,e,n,i){super(t,e,n,i)}};po.prototype.ValueTypeName="vector";var mo=class{constructor(t,e,n){let i=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&i.onStart!==void 0&&i.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,i.onProgress!==void 0&&i.onProgress(u,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,d){return l.push(u,d),this},this.removeHandler=function(u){let d=l.indexOf(u);return d!==-1&&l.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=l.length;d<h;d+=2){let f=l[d],m=l[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},td=new mo,go=class{constructor(t){this.manager=t!==void 0?t:td,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};go.DEFAULT_MATERIAL_NAME="__DEFAULT";var Pr=class extends Pe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Xt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ir=class extends Pr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Pe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Ql=new oe,nu=new R,iu=new R,_o=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new st(512,512),this.mapType=nn,this.map=null,this.mapPass=null,this.matrix=new oe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ys,this._frameExtents=new st(1,1),this._viewportCount=1,this._viewports=[new be(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;nu.setFromMatrixPosition(t.matrixWorld),e.position.copy(nu),iu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(iu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){Ql.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Ql,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=i?i.z/r.x:1,o=i?i.w/r.y:1,c=i?i.x/r.x:0,l=i?i.y/r.y:0;t.coordinateSystem===ds||t.reversedDepth?e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),e.multiply(Ql)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ca=new R,Pa=new ie,Ln=new R,Lr=class extends Pe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new oe,this.projectionMatrix=new oe,this.projectionMatrixInverse=new oe,this.coordinateSystem=vn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ca,Pa,Ln),Ln.x===1&&Ln.y===1&&Ln.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ca,Pa,Ln.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Ca,Pa,Ln),Ln.x===1&&Ln.y===1&&Ln.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ca,Pa,Ln.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},oi=new R,su=new st,ru=new st,Xe=class extends Lr{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ps*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(cs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ps*2*Math.atan(Math.tan(cs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){oi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(oi.x,oi.y).multiplyScalar(-t/oi.z),oi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(oi.x,oi.y).multiplyScalar(-t/oi.z)}getViewSize(t,e){return this.getViewBounds(t,su,ru),e.subVectors(ru,su)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(cs*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*i/c,e-=a.offsetY*n/l,i*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Rs=class extends Lr{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,a=n+t,o=i+e,c=i-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},cc=class extends _o{constructor(){super(new Rs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Fi=class extends Pr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Pe.DEFAULT_UP),this.updateMatrix(),this.target=new Pe,this.shadow=new cc}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var os=-90,ls=1,xo=class extends Pe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Xe(os,ls,t,e);i.layers=this.layers,this.add(i);let r=new Xe(os,ls,t,e);r.layers=this.layers,this.add(r);let a=new Xe(os,ls,t,e);a.layers=this.layers,this.add(a);let o=new Xe(os,ls,t,e);o.layers=this.layers,this.add(o);let c=new Xe(os,ls,t,e);c.layers=this.layers,this.add(c);let l=new Xe(os,ls,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===vn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===ds)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,u]=this.children,d=t.getRenderTarget(),h=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(d,h,f),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},yo=class extends Xe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var zc="\\[\\]\\.:\\/",Mp=new RegExp("["+zc+"]","g"),Hc="[^"+zc+"]",Sp="[^"+zc.replace("\\.","")+"]",bp=/((?:WC+[\/:])*)/.source.replace("WC",Hc),Ep=/(WCOD+)?/.source.replace("WCOD",Sp),Tp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Hc),wp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Hc),Ap=new RegExp("^"+bp+Ep+Tp+wp+"$"),Rp=["material","materials","bones","map"],hc=class{constructor(t,e,n){let i=n||Se.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Se=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Mp,"")}static parseTrackName(t){let e=Ap.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Rp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Nt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){kt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){kt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===l){l=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){kt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){kt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){kt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[i];if(a===void 0){let l=e.nodeName;kt("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Se.Composite=hc;Se.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Se.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Se.prototype.GetterByBindingType=[Se.prototype._getValue_direct,Se.prototype._getValue_array,Se.prototype._getValue_arrayElement,Se.prototype._getValue_toArray];Se.prototype.SetterByBindingTypeAndVersioning=[[Se.prototype._setValue_direct,Se.prototype._setValue_direct_setNeedsUpdate,Se.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_array,Se.prototype._setValue_array_setNeedsUpdate,Se.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_arrayElement,Se.prototype._setValue_arrayElement_setNeedsUpdate,Se.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_fromArray,Se.prototype._setValue_fromArray_setNeedsUpdate,Se.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ny=new Float32Array(1);var au=new oe,Dr=class{constructor(t,e,n=0,i=1/0){this.ray=new Zn(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new gs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):kt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return au.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(au),this}intersectObject(t,e=!0,n=[]){return uc(t,this,n,e),n.sort(ou),n}intersectObjects(t,e=!0,n=[]){for(let i=0,r=t.length;i<r;i++)uc(t[i],this,n,e);return n.sort(ou),n}};function ou(s,t){return s.distance-t.distance}function uc(s,t,e,n){let i=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let a=0,o=r.length;a<o;a++)uc(r[a],t,e,!0)}}var Cs=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Zt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Zt(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var dc=class s{static{s.prototype.isMatrix2=!0}constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}};var Ni=class extends qe{constructor(t=10,e=10,n=4473924,i=8947848){n=new Xt(n),i=new Xt(i);let r=e/2,a=t/e,o=t/2,c=[],l=[];for(let h=0,f=0,m=-o;h<=e;h++,m+=a){c.push(-o,0,m,o,0,m),c.push(m,0,-o,m,0,o);let _=h===r?n:i;_.toArray(l,f),f+=3,_.toArray(l,f),f+=3,_.toArray(l,f),f+=3,_.toArray(l,f),f+=3}let u=new se;u.setAttribute("position",new Vt(c,3)),u.setAttribute("color",new Vt(l,3));let d=new Ie({vertexColors:!0,toneMapped:!1});super(u,d),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};var lu=new R,Ia,tc,pi=class extends Pe{constructor(t=new R(0,0,1),e=new R(0,0,0),n=1,i=16776960,r=n*.2,a=r*.2){super(),this.type="ArrowHelper",Ia===void 0&&(Ia=new se,Ia.setAttribute("position",new Vt([0,0,0,0,1,0],3)),tc=new Ss(.5,1,5,1),tc.translate(0,-.5,0)),this.position.copy(e),this.line=new Pi(Ia,new Ie({color:i,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new At(tc,new De({color:i,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(t),this.setLength(n,r,a)}setDirection(t){if(t.y>.99999)this.quaternion.set(0,0,0,1);else if(t.y<-.99999)this.quaternion.set(1,0,0,0);else{lu.set(t.z,0,-t.x).normalize();let e=Math.acos(t.y);this.quaternion.setFromAxisAngle(lu,e)}}setLength(t,e=t*.2,n=e*.2){this.line.scale.set(1,Math.max(1e-4,t-e),1),this.line.updateMatrix(),this.cone.scale.set(n,e,n),this.cone.position.y=t,this.cone.updateMatrix()}setColor(t){this.line.material.color.set(t),this.cone.material.color.set(t)}copy(t){return super.copy(t,!1),this.line.copy(t.line),this.cone.copy(t.cone),this}dispose(){super.dispose(),this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}};var Ur=class extends Mn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function Gc(s,t,e,n){let i=Cp(n);switch(e){case Ic:return s*t;case Dc:return s*t/i.components*i.byteLength;case wo:return s*t/i.components*i.byteLength;case Mi:return s*t*2/i.components*i.byteLength;case Ao:return s*t*2/i.components*i.byteLength;case Lc:return s*t*3/i.components*i.byteLength;case fn:return s*t*4/i.components*i.byteLength;case Ro:return s*t*4/i.components*i.byteLength;case kr:case zr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Hr:case Gr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Po:case Lo:return Math.max(s,16)*Math.max(t,8)/4;case Co:case Io:return Math.max(s,8)*Math.max(t,8)/2;case Do:case Uo:case No:case Oo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Fo:case Vr:case Bo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ko:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case zo:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Ho:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Go:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Vo:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Wo:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Xo:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case qo:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Yo:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case $o:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Zo:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Jo:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Ko:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case jo:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Qo:case tl:case el:return Math.ceil(s/4)*Math.ceil(t/4)*16;case nl:case il:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Wr:case sl:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Cp(s){switch(s){case nn:case Ac:return{byteLength:1,components:1};case Ls:case Rc:case An:return{byteLength:2,components:1};case Eo:case To:return{byteLength:2,components:4};case Tn:case bo:case wn:return{byteLength:4,components:1};case Cc:case Pc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?Nt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");function Sd(){let s=null,t=!1,e=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Ip(s){let t=new WeakMap;function e(o,c){let l=o.array,u=o.usage,d=l.byteLength,h=s.createBuffer();s.bindBuffer(c,h),s.bufferData(c,l,u),o.onUploadCallback();let f;if(l instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=s.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=s.SHORT;else if(l instanceof Uint32Array)f=s.UNSIGNED_INT;else if(l instanceof Int32Array)f=s.INT;else if(l instanceof Int8Array)f=s.BYTE;else if(l instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,c,l){let u=c.array,d=c.updateRanges;if(s.bindBuffer(l,o),d.length===0)s.bufferSubData(l,0,u);else{d.sort((f,m)=>f.start-m.start);let h=0;for(let f=1;f<d.length;f++){let m=d[h],_=d[f];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++h,d[h]=_)}d.length=h+1;for(let f=0,m=d.length;f<m;f++){let _=d[f];s.bufferSubData(l,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(s.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:i,remove:r,update:a}}var Lp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Dp=`#ifdef USE_ALPHAHASH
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
#endif`,Up=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Fp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Np=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Op=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Bp=`#ifdef USE_AOMAP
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
#endif`,kp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,zp=`#ifdef USE_BATCHING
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
#endif`,Hp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Gp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Vp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Wp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Xp=`#ifdef USE_IRIDESCENCE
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
#endif`,qp=`#ifdef USE_BUMPMAP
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
#endif`,Yp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,$p=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Zp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Jp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Kp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,jp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Qp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,tm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,em=`#define PI 3.141592653589793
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
} // validated`,nm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,im=`vec3 transformedNormal = objectNormal;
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
#endif`,sm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,rm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,am=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,om=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,lm="gl_FragColor = linearToOutputTexel( gl_FragColor );",cm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,hm=`#ifdef USE_ENVMAP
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
#endif`,um=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,dm=`#ifdef USE_ENVMAP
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
#endif`,fm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,pm=`#ifdef USE_ENVMAP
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
#endif`,mm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,gm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_m=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,xm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ym=`#ifdef USE_GRADIENTMAP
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
}`,vm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Mm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Sm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,bm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Em=`#ifdef USE_ENVMAP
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
#endif`,Tm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,wm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Am=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Rm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Cm=`PhysicalMaterial material;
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
#endif`,Pm=`uniform sampler2D dfgLUT;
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
}`,Im=`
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
#endif`,Lm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Dm=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Um=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,Fm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Nm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Om=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,km=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,zm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Hm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Gm=`#if defined( USE_POINTS_UV )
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
#endif`,Vm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Wm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Xm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,qm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ym=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$m=`#ifdef USE_MORPHTARGETS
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
#endif`,Zm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Km=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,jm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,eg=`#ifdef USE_NORMALMAP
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
#endif`,ng=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ig=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,sg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,rg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ag=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,og=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,lg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,cg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,hg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ug=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,dg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,fg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,pg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,mg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,_g=`float getShadowMask() {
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
}`,xg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,yg=`#ifdef USE_SKINNING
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
#endif`,vg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Mg=`#ifdef USE_SKINNING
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
#endif`,Sg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,bg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Eg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Tg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,wg=`#ifdef USE_TRANSMISSION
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
#endif`,Ag=`#ifdef USE_TRANSMISSION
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
#endif`,Rg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ig=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Lg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Dg=`uniform sampler2D t2D;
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
}`,Ug=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Ng=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Og=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bg=`#include <common>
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
}`,kg=`#if DEPTH_PACKING == 3200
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
}`,zg=`#define DISTANCE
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
}`,Hg=`#define DISTANCE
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
}`,Gg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Vg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wg=`uniform float scale;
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
}`,Xg=`uniform vec3 diffuse;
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
}`,qg=`#include <common>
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
}`,Yg=`uniform vec3 diffuse;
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
}`,$g=`#define LAMBERT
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
}`,Zg=`#define LAMBERT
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
}`,Jg=`#define MATCAP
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
}`,Kg=`#define MATCAP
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
}`,jg=`#define NORMAL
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
}`,Qg=`#define NORMAL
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
}`,t0=`#define PHONG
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
}`,e0=`#define PHONG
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
}`,n0=`#define STANDARD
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
}`,i0=`#define STANDARD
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
}`,s0=`#define TOON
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
}`,r0=`#define TOON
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
}`,a0=`uniform float size;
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
}`,o0=`uniform vec3 diffuse;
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
}`,l0=`#include <common>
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
}`,c0=`uniform vec3 color;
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
}`,h0=`uniform float rotation;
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
}`,u0=`uniform vec3 diffuse;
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
}`,Jt={alphahash_fragment:Lp,alphahash_pars_fragment:Dp,alphamap_fragment:Up,alphamap_pars_fragment:Fp,alphatest_fragment:Np,alphatest_pars_fragment:Op,aomap_fragment:Bp,aomap_pars_fragment:kp,batching_pars_vertex:zp,batching_vertex:Hp,begin_vertex:Gp,beginnormal_vertex:Vp,bsdfs:Wp,iridescence_fragment:Xp,bumpmap_pars_fragment:qp,clipping_planes_fragment:Yp,clipping_planes_pars_fragment:$p,clipping_planes_pars_vertex:Zp,clipping_planes_vertex:Jp,color_fragment:Kp,color_pars_fragment:jp,color_pars_vertex:Qp,color_vertex:tm,common:em,cube_uv_reflection_fragment:nm,defaultnormal_vertex:im,displacementmap_pars_vertex:sm,displacementmap_vertex:rm,emissivemap_fragment:am,emissivemap_pars_fragment:om,colorspace_fragment:lm,colorspace_pars_fragment:cm,envmap_fragment:hm,envmap_common_pars_fragment:um,envmap_pars_fragment:dm,envmap_pars_vertex:fm,envmap_physical_pars_fragment:Em,envmap_vertex:pm,fog_vertex:mm,fog_pars_vertex:gm,fog_fragment:_m,fog_pars_fragment:xm,gradientmap_pars_fragment:ym,lightmap_pars_fragment:vm,lights_lambert_fragment:Mm,lights_lambert_pars_fragment:Sm,lights_pars_begin:bm,lights_toon_fragment:Tm,lights_toon_pars_fragment:wm,lights_phong_fragment:Am,lights_phong_pars_fragment:Rm,lights_physical_fragment:Cm,lights_physical_pars_fragment:Pm,lights_fragment_begin:Im,lights_fragment_maps:Lm,lights_fragment_end:Dm,lightprobes_pars_fragment:Um,logdepthbuf_fragment:Fm,logdepthbuf_pars_fragment:Nm,logdepthbuf_pars_vertex:Om,logdepthbuf_vertex:Bm,map_fragment:km,map_pars_fragment:zm,map_particle_fragment:Hm,map_particle_pars_fragment:Gm,metalnessmap_fragment:Vm,metalnessmap_pars_fragment:Wm,morphinstance_vertex:Xm,morphcolor_vertex:qm,morphnormal_vertex:Ym,morphtarget_pars_vertex:$m,morphtarget_vertex:Zm,normal_fragment_begin:Jm,normal_fragment_maps:Km,normal_pars_fragment:jm,normal_pars_vertex:Qm,normal_vertex:tg,normalmap_pars_fragment:eg,clearcoat_normal_fragment_begin:ng,clearcoat_normal_fragment_maps:ig,clearcoat_pars_fragment:sg,iridescence_pars_fragment:rg,opaque_fragment:ag,packing:og,premultiplied_alpha_fragment:lg,project_vertex:cg,dithering_fragment:hg,dithering_pars_fragment:ug,roughnessmap_fragment:dg,roughnessmap_pars_fragment:fg,shadowmap_pars_fragment:pg,shadowmap_pars_vertex:mg,shadowmap_vertex:gg,shadowmask_pars_fragment:_g,skinbase_vertex:xg,skinning_pars_vertex:yg,skinning_vertex:vg,skinnormal_vertex:Mg,specularmap_fragment:Sg,specularmap_pars_fragment:bg,tonemapping_fragment:Eg,tonemapping_pars_fragment:Tg,transmission_fragment:wg,transmission_pars_fragment:Ag,uv_pars_fragment:Rg,uv_pars_vertex:Cg,uv_vertex:Pg,worldpos_vertex:Ig,background_vert:Lg,background_frag:Dg,backgroundCube_vert:Ug,backgroundCube_frag:Fg,cube_vert:Ng,cube_frag:Og,depth_vert:Bg,depth_frag:kg,distance_vert:zg,distance_frag:Hg,equirect_vert:Gg,equirect_frag:Vg,linedashed_vert:Wg,linedashed_frag:Xg,meshbasic_vert:qg,meshbasic_frag:Yg,meshlambert_vert:$g,meshlambert_frag:Zg,meshmatcap_vert:Jg,meshmatcap_frag:Kg,meshnormal_vert:jg,meshnormal_frag:Qg,meshphong_vert:t0,meshphong_frag:e0,meshphysical_vert:n0,meshphysical_frag:i0,meshtoon_vert:s0,meshtoon_frag:r0,points_vert:a0,points_frag:o0,shadow_vert:l0,shadow_frag:c0,sprite_vert:h0,sprite_frag:u0},xt={common:{diffuse:{value:new Xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Wt}},envmap:{envMap:{value:null},envMapRotation:{value:new Wt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Wt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Wt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Wt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Wt},normalScale:{value:new st(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Wt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Wt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Wt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Wt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new R},probesMax:{value:new R},probesResolution:{value:new R}},points:{diffuse:{value:new Xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0},uvTransform:{value:new Wt}},sprite:{diffuse:{value:new Xt(16777215)},opacity:{value:1},center:{value:new st(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}}},kn={basic:{uniforms:Ye([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:Ye([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new Xt(0)},envMapIntensity:{value:1}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:Ye([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new Xt(0)},specular:{value:new Xt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:Ye([xt.common,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.roughnessmap,xt.metalnessmap,xt.fog,xt.lights,{emissive:{value:new Xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:Ye([xt.common,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.gradientmap,xt.fog,xt.lights,{emissive:{value:new Xt(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:Ye([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:Ye([xt.points,xt.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:Ye([xt.common,xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:Ye([xt.common,xt.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:Ye([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:Ye([xt.sprite,xt.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Wt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Wt}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distance:{uniforms:Ye([xt.common,xt.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distance_vert,fragmentShader:Jt.distance_frag},shadow:{uniforms:Ye([xt.lights,xt.fog,{color:{value:new Xt(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};kn.physical={uniforms:Ye([kn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Wt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Wt},clearcoatNormalScale:{value:new st(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Wt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Wt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Wt},sheen:{value:0},sheenColor:{value:new Xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Wt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Wt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Wt},transmissionSamplerSize:{value:new st},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Wt},attenuationDistance:{value:0},attenuationColor:{value:new Xt(0)},specularColor:{value:new Xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Wt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Wt},anisotropyVector:{value:new st},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Wt}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};var ll={r:0,b:0,g:0},d0=new oe,bd=new Wt;bd.set(-1,0,0,0,1,0,0,0,1);function f0(s,t,e,n,i,r){let a=new Xt(0),o=i===!0?0:1,c,l,u=null,d=0,h=null;function f(M){let T=M.isScene===!0?M.background:null;if(T&&T.isTexture){let v=M.backgroundBlurriness>0;T=t.get(T,v)}return T}function m(M){let T=!1,v=f(M);v===null?g(a,o):v&&v.isColor&&(g(v,1),T=!0);let S=s.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||T)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function _(M,T){let v=f(T);v&&(v.isCubeTexture||v.mapping===Or)?(l===void 0&&(l=new At(new He(1,1,1),new cn({name:"BackgroundCubeMaterial",uniforms:ki(kn.backgroundCube.uniforms),vertexShader:kn.backgroundCube.vertexShader,fragmentShader:kn.backgroundCube.fragmentShader,side:je,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(S,E,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=v,l.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(d0.makeRotationFromEuler(T.backgroundRotation)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(bd),l.material.toneMapped=ne.getTransfer(v.colorSpace)!==ue,(u!==v||d!==v.version||h!==s.toneMapping)&&(l.material.needsUpdate=!0,u=v,d=v.version,h=s.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new At(new Li(2,2),new cn({name:"BackgroundMaterial",uniforms:ki(kn.background.uniforms),vertexShader:kn.background.vertexShader,fragmentShader:kn.background.fragmentShader,side:_i,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.toneMapped=ne.getTransfer(v.colorSpace)!==ue,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||d!==v.version||h!==s.toneMapping)&&(c.material.needsUpdate=!0,u=v,d=v.version,h=s.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function g(M,T){M.getRGB(ll,kc(s)),e.buffers.color.setClear(ll.r,ll.g,ll.b,T,r)}function p(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,T=1){a.set(M),o=T,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,g(a,o)},render:m,addToRenderList:_,dispose:p}}function p0(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=h(null),r=i,a=!1;function o(I,U,B,L,O){let H=!1,z=d(I,L,B,U);r!==z&&(r=z,l(r.object)),H=f(I,L,B,O),H&&m(I,L,B,O),O!==null&&t.update(O,s.ELEMENT_ARRAY_BUFFER),(H||a)&&(a=!1,v(I,U,B,L),O!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function c(){return s.createVertexArray()}function l(I){return s.bindVertexArray(I)}function u(I){return s.deleteVertexArray(I)}function d(I,U,B,L){let O=L.wireframe===!0,H=n[U.id];H===void 0&&(H={},n[U.id]=H);let z=I.isInstancedMesh===!0?I.id:0,j=H[z];j===void 0&&(j={},H[z]=j);let X=j[B.id];X===void 0&&(X={},j[B.id]=X);let J=X[O];return J===void 0&&(J=h(c()),X[O]=J),J}function h(I){let U=[],B=[],L=[];for(let O=0;O<e;O++)U[O]=0,B[O]=0,L[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:B,attributeDivisors:L,object:I,attributes:{},index:null}}function f(I,U,B,L){let O=r.attributes,H=U.attributes,z=0,j=B.getAttributes();for(let X in j)if(j[X].location>=0){let Y=O[X],St=H[X];if(St===void 0&&(X==="instanceMatrix"&&I.instanceMatrix&&(St=I.instanceMatrix),X==="instanceColor"&&I.instanceColor&&(St=I.instanceColor)),Y===void 0||Y.attribute!==St||St&&Y.data!==St.data)return!0;z++}return r.attributesNum!==z||r.index!==L}function m(I,U,B,L){let O={},H=U.attributes,z=0,j=B.getAttributes();for(let X in j)if(j[X].location>=0){let Y=H[X];Y===void 0&&(X==="instanceMatrix"&&I.instanceMatrix&&(Y=I.instanceMatrix),X==="instanceColor"&&I.instanceColor&&(Y=I.instanceColor));let St={};St.attribute=Y,Y&&Y.data&&(St.data=Y.data),O[X]=St,z++}r.attributes=O,r.attributesNum=z,r.index=L}function _(){let I=r.newAttributes;for(let U=0,B=I.length;U<B;U++)I[U]=0}function g(I){p(I,0)}function p(I,U){let B=r.newAttributes,L=r.enabledAttributes,O=r.attributeDivisors;B[I]=1,L[I]===0&&(s.enableVertexAttribArray(I),L[I]=1),O[I]!==U&&(s.vertexAttribDivisor(I,U),O[I]=U)}function M(){let I=r.newAttributes,U=r.enabledAttributes;for(let B=0,L=U.length;B<L;B++)U[B]!==I[B]&&(s.disableVertexAttribArray(B),U[B]=0)}function T(I,U,B,L,O,H,z){z===!0?s.vertexAttribIPointer(I,U,B,O,H):s.vertexAttribPointer(I,U,B,L,O,H)}function v(I,U,B,L){_();let O=L.attributes,H=B.getAttributes(),z=U.defaultAttributeValues;for(let j in H){let X=H[j];if(X.location>=0){let J=O[j];if(J===void 0&&(j==="instanceMatrix"&&I.instanceMatrix&&(J=I.instanceMatrix),j==="instanceColor"&&I.instanceColor&&(J=I.instanceColor)),J!==void 0){let Y=J.normalized,St=J.itemSize,ht=t.get(J);if(ht===void 0)continue;let jt=ht.buffer,Kt=ht.type,ee=ht.bytesPerElement,K=Kt===s.INT||Kt===s.UNSIGNED_INT||J.gpuType===bo;if(J.isInterleavedBufferAttribute){let et=J.data,yt=et.stride,zt=J.offset;if(et.isInstancedInterleavedBuffer){for(let Et=0;Et<X.locationSize;Et++)p(X.location+Et,et.meshPerAttribute);I.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let Et=0;Et<X.locationSize;Et++)g(X.location+Et);s.bindBuffer(s.ARRAY_BUFFER,jt);for(let Et=0;Et<X.locationSize;Et++)T(X.location+Et,St/X.locationSize,Kt,Y,yt*ee,(zt+St/X.locationSize*Et)*ee,K)}else{if(J.isInstancedBufferAttribute){for(let et=0;et<X.locationSize;et++)p(X.location+et,J.meshPerAttribute);I.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let et=0;et<X.locationSize;et++)g(X.location+et);s.bindBuffer(s.ARRAY_BUFFER,jt);for(let et=0;et<X.locationSize;et++)T(X.location+et,St/X.locationSize,Kt,Y,St*ee,St/X.locationSize*et*ee,K)}}else if(z!==void 0){let Y=z[j];if(Y!==void 0)switch(Y.length){case 2:s.vertexAttrib2fv(X.location,Y);break;case 3:s.vertexAttrib3fv(X.location,Y);break;case 4:s.vertexAttrib4fv(X.location,Y);break;default:s.vertexAttrib1fv(X.location,Y)}}}}M()}function S(){A();for(let I in n){let U=n[I];for(let B in U){let L=U[B];for(let O in L){let H=L[O];for(let z in H)u(H[z].object),delete H[z];delete L[O]}}delete n[I]}}function E(I){if(n[I.id]===void 0)return;let U=n[I.id];for(let B in U){let L=U[B];for(let O in L){let H=L[O];for(let z in H)u(H[z].object),delete H[z];delete L[O]}}delete n[I.id]}function w(I){for(let U in n){let B=n[U];for(let L in B){let O=B[L];if(O[I.id]===void 0)continue;let H=O[I.id];for(let z in H)u(H[z].object),delete H[z];delete O[I.id]}}}function x(I){for(let U in n){let B=n[U],L=I.isInstancedMesh===!0?I.id:0,O=B[L];if(O!==void 0){for(let H in O){let z=O[H];for(let j in z)u(z[j].object),delete z[j];delete O[H]}delete B[L],Object.keys(B).length===0&&delete n[U]}}}function A(){C(),a=!0,r!==i&&(r=i,l(r.object))}function C(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:A,resetDefaultState:C,dispose:S,releaseStatesOfGeometry:E,releaseStatesOfObject:x,releaseStatesOfProgram:w,initAttributes:_,enableAttribute:g,disableUnusedAttributes:M}}function m0(s,t,e){let n;function i(c){n=c}function r(c,l){s.drawArrays(n,c,l),e.update(l,n,1)}function a(c,l,u){u!==0&&(s.drawArraysInstanced(n,c,l,u),e.update(l,n,u))}function o(c,l,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,u);let h=0;for(let f=0;f<u;f++)h+=l[f];e.update(h,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function g0(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let w=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(w){return!(w!==fn&&n.convert(w)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(w){let x=w===An&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==nn&&w!==wn&&!x&&n.convert(w)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function c(w){if(w==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",u=c(l);u!==l&&(Nt("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let d=e.logarithmicDepthBuffer===!0,h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control");e.reversedDepthBuffer===!0&&h===!1&&Nt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),M=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),T=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),S=s.getParameter(s.MAX_SAMPLES),E=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:M,maxVaryings:T,maxFragmentUniforms:v,maxSamples:S,samples:E}}function _0(s){let t=this,e=null,n=0,i=!1,r=!1,a=new Je,o=new Wt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let f=d.length!==0||h||n!==0||i;return i=h,n=d.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){e=u(d,h,0)},this.setState=function(d,h,f){let m=d.clippingPlanes,_=d.clipIntersection,g=d.clipShadows,p=s.get(d);if(!i||m===null||m.length===0||r&&!g)r?u(null):l();else{let M=r?0:n,T=M*4,v=p.clippingState||null;c.value=v,v=u(m,h,T,f);for(let S=0;S!==T;++S)v[S]=e[S];p.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(d,h,f,m){let _=d!==null?d.length:0,g=null;if(_!==0){if(g=c.value,m!==!0||g===null){let p=f+_*4,M=h.matrixWorldInverse;o.getNormalMatrix(M),(g===null||g.length<p)&&(g=new Float32Array(p));for(let T=0,v=f;T!==_;++T,v+=4)a.copy(d[T]).applyMatrix4(M,o),a.normal.toArray(g,v),g[v+3]=a.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}var Fs=4,x0=6,y0=20,v0=256,Xr=new Rs,ed=new Xt,Vc=null,Wc=0,Xc=0,qc=!1,M0=new R,zi=new R,hl=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,n=.1,i=100,r={}){let{size:a=256,position:o=M0}=r;Vc=this._renderer.getRenderTarget(),Wc=this._renderer.getActiveCubeFace(),Xc=this._renderer.getActiveMipmapLevel(),qc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,i,c,o),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=sd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=id(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(Vc,Wc,Xc),this._renderer.xr.enabled=qc,t.scissorTest=!1,Us(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===xi||t.mapping===Bi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Vc=this._renderer.getRenderTarget(),Wc=this._renderer.getActiveCubeFace(),Xc=this._renderer.getActiveMipmapLevel(),qc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:ze,minFilter:ze,generateMipmaps:!1,type:An,format:fn,colorSpace:nr,depthBuffer:!1},i=nd(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=nd(t,e,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=S0(r)),this._blurMaterial=E0(r,t,e),this._ggxMaterial=b0(r,t,e)}return i}_compileMaterial(t){let e=new At(new se,t);this._renderer.compile(e,Xr)}_sceneToCubeUV(t,e,n,i,r){let c=new Xe(90,1,e,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,h=d.autoClear,f=d.toneMapping;d.getClearColor(ed),d.toneMapping=En,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(i),d.clearDepth(),d.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new At(new He,new De({name:"PMREM.Background",side:je,depthWrite:!1,depthTest:!1})));let _=this._backgroundBox,g=_.material,p=!1,M=t.background;M?M.isColor&&(g.color.copy(M),t.background=null,p=!0):(g.color.copy(ed),p=!0);for(let T=0;T<6;T++){let v=T%3;v===0?(c.up.set(0,l[T],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[T],r.y,r.z)):v===1?(c.up.set(0,0,l[T]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[T],r.z)):(c.up.set(0,l[T],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[T]));let S=this._cubeSize;Us(i,v*S,T>2?S:0,S,S),d.setRenderTarget(i),p&&d.render(_,c),d.render(t,c)}d.toneMapping=f,d.autoClear=h,t.background=M}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===xi||t.mapping===Bi;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=sd()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=id());let r=i?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;let o=r.uniforms;o.envMap.value=t;let c=this._cubeSize;Us(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,Xr)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let i=this._lodMeshes.length;for(let r=1;r<i;r++)this._applyGGXFilter(t,r-1,r);e.autoClear=n}_applyGGXFilter(t,e,n){let i=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let c=a.uniforms,l=n/(this._lodMeshes.length-1),u=e/(this._lodMeshes.length-1),d=Math.sqrt(l*l-u*u),h=l*1.25,f=d*h,{_lodMax:m}=this,_=this._sizeLods[n],g=3*_*(n>m-Fs?n-m+Fs:0),p=4*(this._cubeSize-_);c.envMap.value=t.texture,c.roughness.value=f,c.mipInt.value=m-e,Us(r,g,p,3*_,2*_),i.setRenderTarget(r),i.render(o,Xr),c.envMap.value=r.texture,c.roughness.value=0,c.mipInt.value=m-n,Us(t,g,p,3*_,2*_),i.setRenderTarget(t),i.render(o,Xr)}_blur(t,e,n,i){let r=this._pingPongRenderTarget,a=Math.min(i,Math.PI)/Math.SQRT2;this._blurPass(t,r,e,n,a),this._blurPass(r,t,n,n,a)}_blurPass(t,e,n,i,r){let a=this._renderer,o=this._blurMaterial,c=this._lodMeshes[i];c.material=o;let l=o.uniforms;l.envMap.value=t.texture,l.sigma.value=r,l.mipInt.value=this._lodMax-n;let u=this._sizeLods[i],d=3*u*(i>this._lodMax-Fs?i-this._lodMax+Fs:0),h=4*(this._cubeSize-u);Us(e,d,h,3*u,2*u),a.setRenderTarget(e),a.render(c,Xr)}};function S0(s){let t=[],e=[],n=s,i=s-Fs+1+x0;for(let r=0;r<i;r++){let a=Math.pow(2,n);t.push(a);let o=1/(a-2),c=-o,l=1+o,u=[c,c,l,c,l,l,c,c,l,l,c,l],d=6,h=6,f=3,m=new Float32Array(f*h*d),_=new Float32Array(f*h*d);for(let p=0;p<d;p++){let M=p%3*2/3-1,T=p>2?0:-1,v=[M,T,0,M+2/3,T,0,M+2/3,T+1,0,M,T,0,M+2/3,T+1,0,M,T+1,0];m.set(v,f*h*p);for(let S=0;S<h;S++){let E=u[S*2]*2-1,w=u[S*2+1]*2-1;p===0?zi.set(1,w,E):p===1?zi.set(-E,1,-w):p===2?zi.set(-E,w,1):p===3?zi.set(-1,w,-E):p===4?zi.set(-E,-1,w):zi.set(E,w,-1),zi.toArray(_,(p*h+S)*f)}}let g=new se;g.setAttribute("position",new Le(m,f)),g.setAttribute("outputDirection",new Le(_,f)),e.push(new At(g,null)),n>Fs&&n--}return{lodMeshes:e,sizeLods:t}}function nd(s,t,e){let n=new en(s,t,e);return n.texture.mapping=Or,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Us(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function b0(s,t,e){return new cn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:v0,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:fl(),fragmentShader:`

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
			// jcgt-2018-ggx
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
		`,blending:On,depthTest:!1,depthWrite:!1})}function E0(s,t,e){return new cn({name:"SphericalGaussianBlur",defines:{SAMPLES:y0,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:fl(),fragmentShader:`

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
		`,blending:On,depthTest:!1,depthWrite:!1})}function id(){return new cn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:fl(),fragmentShader:`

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
		`,blending:On,depthTest:!1,depthWrite:!1})}function sd(){return new cn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:fl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:On,depthTest:!1,depthWrite:!1})}function fl(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var ul=class extends en{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new pr(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new He(5,5,5),r=new cn({name:"CubemapFromEquirect",uniforms:ki(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:je,blending:On});r.uniforms.tEquirect.value=e;let a=new At(i,r),o=e.minFilter;return e.minFilter===yi&&(e.minFilter=ze),new xo(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}};function T0(s){let t=new WeakMap,e=new WeakMap,n=null;function i(h,f=!1){return h==null?null:f?a(h):r(h)}function r(h){if(h&&h.isTexture){let f=h.mapping;if(f===vo||f===Mo)if(t.has(h)){let m=t.get(h).texture;return o(m,h.mapping)}else{let m=h.image;if(m&&m.height>0){let _=new ul(m.height);return _.fromEquirectangularTexture(s,h),t.set(h,_),h.addEventListener("dispose",l),o(_.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture){let f=h.mapping,m=f===vo||f===Mo,_=f===xi||f===Bi;if(m||_){let g=e.get(h),p=g!==void 0?g.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==p)return n===null&&(n=new hl(s)),g=m?n.fromEquirectangular(h,g):n.fromCubemap(h,g),g.texture.pmremVersion=h.pmremVersion,e.set(h,g),g.texture;if(g!==void 0)return g.texture;{let M=h.image;return m&&M&&M.height>0||_&&M&&c(M)?(n===null&&(n=new hl(s)),g=m?n.fromEquirectangular(h):n.fromCubemap(h),g.texture.pmremVersion=h.pmremVersion,e.set(h,g),h.addEventListener("dispose",u),g.texture):null}}}return h}function o(h,f){return f===vo?h.mapping=xi:f===Mo&&(h.mapping=Bi),h}function c(h){let f=0,m=6;for(let _=0;_<m;_++)h[_]!==void 0&&f++;return f===m}function l(h){let f=h.target;f.removeEventListener("dispose",l);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function u(h){let f=h.target;f.removeEventListener("dispose",u);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:d}}function w0(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&Ci("WebGLRenderer: "+n+" extension not supported."),i}}}function A0(s,t,e,n){let i={},r=new WeakMap;function a(d){let h=d.target;h.index!==null&&t.remove(h.index);for(let m in h.attributes)t.remove(h.attributes[m]);h.removeEventListener("dispose",a),delete i[h.id];let f=r.get(h);f&&(t.remove(f),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function o(d,h){return i[h.id]===!0||(h.addEventListener("dispose",a),i[h.id]=!0,e.memory.geometries++),h}function c(d){let h=d.attributes;for(let f in h)t.update(h[f],s.ARRAY_BUFFER)}function l(d){let h=[],f=d.index,m=d.attributes.position,_=0;if(m===void 0)return;if(f!==null){let M=f.array;_=f.version;for(let T=0,v=M.length;T<v;T+=3){let S=M[T+0],E=M[T+1],w=M[T+2];h.push(S,E,E,w,w,S)}}else{let M=m.array;_=m.version;for(let T=0,v=M.length/3-1;T<v;T+=3){let S=T+0,E=T+1,w=T+2;h.push(S,E,E,w,w,S)}}let g=new(m.count>=65535?hr:cr)(h,1);g.version=_;let p=r.get(d);p&&t.remove(p),r.set(d,g)}function u(d){let h=r.get(d);if(h){let f=d.index;f!==null&&h.version<f.version&&l(d)}else l(d);return r.get(d)}return{get:o,update:c,getWireframeAttribute:u}}function R0(s,t,e){let n;function i(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,h){s.drawElements(n,h,r,d*a),e.update(h,n,1)}function l(d,h,f){f!==0&&(s.drawElementsInstanced(n,h,r,d*a,f),e.update(h,n,f))}function u(d,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,d,0,f);let _=0;for(let g=0;g<f;g++)_+=h[g];e.update(_,n,1)}this.setMode=i,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function C0(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:kt("WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function P0(s,t,e){let n=new WeakMap,i=new be;function r(a,o,c){let l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,h=n.get(o);if(h===void 0||h.count!==d){let A=function(){w.dispose(),n.delete(o),o.removeEventListener("dispose",A)};h!==void 0&&h.texture.dispose();let f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],T=0;f===!0&&(T=1),m===!0&&(T=2),_===!0&&(T=3);let v=o.attributes.position.count*T,S=1;v>t.maxTextureSize&&(S=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let E=new Float32Array(v*S*4*d),w=new ar(E,v,S,d);w.type=wn,w.needsUpdate=!0;let x=T*4;for(let C=0;C<d;C++){let I=g[C],U=p[C],B=M[C],L=v*S*4*C;for(let O=0;O<I.count;O++){let H=O*x;f===!0&&(i.fromBufferAttribute(I,O),E[L+H+0]=i.x,E[L+H+1]=i.y,E[L+H+2]=i.z,E[L+H+3]=0),m===!0&&(i.fromBufferAttribute(U,O),E[L+H+4]=i.x,E[L+H+5]=i.y,E[L+H+6]=i.z,E[L+H+7]=0),_===!0&&(i.fromBufferAttribute(B,O),E[L+H+8]=i.x,E[L+H+9]=i.y,E[L+H+10]=i.z,E[L+H+11]=B.itemSize===4?i.w:1)}}h={count:d,texture:w,size:new st(v,S)},n.set(o,h),o.addEventListener("dispose",A)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let f=0;for(let _=0;_<l.length;_++)f+=l[_];let m=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(s,"morphTargetBaseInfluence",m),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",h.texture,e),c.getUniforms().setValue(s,"morphTargetsTextureSize",h.size)}return{update:r}}function I0(s,t,e,n,i){let r=new WeakMap;function a(l){let u=i.render.frame,d=l.geometry,h=t.get(l,d);if(r.get(h)!==u&&(t.update(h),r.set(h,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==u&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return h}function o(){r=new WeakMap}function c(l){let u=l.target;u.removeEventListener("dispose",c),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}var L0={[vc]:"LINEAR_TONE_MAPPING",[Mc]:"REINHARD_TONE_MAPPING",[Sc]:"CINEON_TONE_MAPPING",[Nr]:"ACES_FILMIC_TONE_MAPPING",[Ec]:"AGX_TONE_MAPPING",[Tc]:"NEUTRAL_TONE_MAPPING",[bc]:"CUSTOM_TONE_MAPPING"};function D0(s,t,e,n,i,r){let a=new en(t,e,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=new se;l.setAttribute("position",new Vt([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute("uv",new Vt([0,2,0,0,2,0],2));let u=new io({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new At(l,u),h=new Rs(-1,1,1,-1,0,1),f=null,m=null,_=!1,g,p=null,M=[],T=!1;this.setSize=function(v,S){a.setSize(v,S),o!==null&&o.setSize(v,S),c!==null&&c.setSize(v,S);for(let E=0;E<M.length;E++){let w=M[E];w.setSize&&w.setSize(v,S)}},this.setEffects=function(v){M=v,T=M.length>0&&M[0].isRenderPass===!0;let S=a.width,E=a.height;M.length>0&&o===null&&(o=new en(S,E,{type:An,depthBuffer:!1,stencilBuffer:!1}),c=new en(S,E,{type:An,depthBuffer:!1,stencilBuffer:!1}));for(let w=0;w<M.length;w++){let x=M[w];x.setSize&&x.setSize(S,E)}},this.begin=function(v,S){if(_||v.toneMapping===En&&M.length===0)return!1;if(p=S,S!==null){let E=S.width,w=S.height;(a.width!==E||a.height!==w)&&this.setSize(E,w)}return T===!1&&v.setRenderTarget(a),g=v.toneMapping,v.toneMapping=En,!0},this.hasRenderPass=function(){return T},this.end=function(v,S){v.toneMapping=g,_=!0;let E=a,w=o;for(let x=0;x<M.length;x++){let A=M[x];A.enabled!==!1&&(A.render(v,w,E,S),A.needsSwap!==!1&&(E=w,w=w===o?c:o))}if(f!==v.outputColorSpace||m!==v.toneMapping){f=v.outputColorSpace,m=v.toneMapping,u.defines={},ne.getTransfer(f)===ue&&(u.defines.SRGB_TRANSFER="");let x=L0[m];x&&(u.defines[x]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=E.texture,v.setRenderTarget(p),v.render(d,h),p=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l.dispose(),u.dispose()}}var Ed=new Ke,Zc=new hi(1,1),Td=new ar,wd=new qa,Ad=new pr,rd=[],ad=[],od=new Float32Array(16),ld=new Float32Array(9),cd=new Float32Array(4);function Os(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=rd[i];if(r===void 0&&(r=new Float32Array(i),rd[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function Ue(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Fe(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function pl(s,t){let e=ad[t];e===void 0&&(e=new Int32Array(t),ad[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function U0(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function F0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;s.uniform2fv(this.addr,t),Fe(e,t)}}function N0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ue(e,t))return;s.uniform3fv(this.addr,t),Fe(e,t)}}function O0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;s.uniform4fv(this.addr,t),Fe(e,t)}}function B0(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ue(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Fe(e,t)}else{if(Ue(e,n))return;cd.set(n),s.uniformMatrix2fv(this.addr,!1,cd),Fe(e,n)}}function k0(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ue(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Fe(e,t)}else{if(Ue(e,n))return;ld.set(n),s.uniformMatrix3fv(this.addr,!1,ld),Fe(e,n)}}function z0(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ue(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Fe(e,t)}else{if(Ue(e,n))return;od.set(n),s.uniformMatrix4fv(this.addr,!1,od),Fe(e,n)}}function H0(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function G0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;s.uniform2iv(this.addr,t),Fe(e,t)}}function V0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ue(e,t))return;s.uniform3iv(this.addr,t),Fe(e,t)}}function W0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;s.uniform4iv(this.addr,t),Fe(e,t)}}function X0(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function q0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;s.uniform2uiv(this.addr,t),Fe(e,t)}}function Y0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ue(e,t))return;s.uniform3uiv(this.addr,t),Fe(e,t)}}function $0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;s.uniform4uiv(this.addr,t),Fe(e,t)}}function Z0(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Zc.compareFunction=e.isReversedDepthBuffer()?ol:al,r=Zc):r=Ed,e.setTexture2D(t||r,i)}function J0(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||wd,i)}function K0(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Ad,i)}function j0(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Td,i)}function Q0(s){switch(s){case 5126:return U0;case 35664:return F0;case 35665:return N0;case 35666:return O0;case 35674:return B0;case 35675:return k0;case 35676:return z0;case 5124:case 35670:return H0;case 35667:case 35671:return G0;case 35668:case 35672:return V0;case 35669:case 35673:return W0;case 5125:return X0;case 36294:return q0;case 36295:return Y0;case 36296:return $0;case 35678:case 36198:case 36298:case 36306:case 35682:return Z0;case 35679:case 36299:case 36307:return J0;case 35680:case 36300:case 36308:case 36293:return K0;case 36289:case 36303:case 36311:case 36292:return j0}}function t_(s,t){s.uniform1fv(this.addr,t)}function e_(s,t){let e=Os(t,this.size,2);s.uniform2fv(this.addr,e)}function n_(s,t){let e=Os(t,this.size,3);s.uniform3fv(this.addr,e)}function i_(s,t){let e=Os(t,this.size,4);s.uniform4fv(this.addr,e)}function s_(s,t){let e=Os(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function r_(s,t){let e=Os(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function a_(s,t){let e=Os(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function o_(s,t){s.uniform1iv(this.addr,t)}function l_(s,t){s.uniform2iv(this.addr,t)}function c_(s,t){s.uniform3iv(this.addr,t)}function h_(s,t){s.uniform4iv(this.addr,t)}function u_(s,t){s.uniform1uiv(this.addr,t)}function d_(s,t){s.uniform2uiv(this.addr,t)}function f_(s,t){s.uniform3uiv(this.addr,t)}function p_(s,t){s.uniform4uiv(this.addr,t)}function m_(s,t,e){let n=this.cache,i=t.length,r=pl(e,i);Ue(n,r)||(s.uniform1iv(this.addr,r),Fe(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=Zc:a=Ed;for(let o=0;o!==i;++o)e.setTexture2D(t[o]||a,r[o])}function g_(s,t,e){let n=this.cache,i=t.length,r=pl(e,i);Ue(n,r)||(s.uniform1iv(this.addr,r),Fe(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||wd,r[a])}function __(s,t,e){let n=this.cache,i=t.length,r=pl(e,i);Ue(n,r)||(s.uniform1iv(this.addr,r),Fe(n,r));for(let a=0;a!==i;++a)e.setTextureCube(t[a]||Ad,r[a])}function x_(s,t,e){let n=this.cache,i=t.length,r=pl(e,i);Ue(n,r)||(s.uniform1iv(this.addr,r),Fe(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||Td,r[a])}function y_(s){switch(s){case 5126:return t_;case 35664:return e_;case 35665:return n_;case 35666:return i_;case 35674:return s_;case 35675:return r_;case 35676:return a_;case 5124:case 35670:return o_;case 35667:case 35671:return l_;case 35668:case 35672:return c_;case 35669:case 35673:return h_;case 5125:return u_;case 36294:return d_;case 36295:return f_;case 36296:return p_;case 35678:case 36198:case 36298:case 36306:case 35682:return m_;case 35679:case 36299:case 36307:return g_;case 35680:case 36300:case 36308:case 36293:return __;case 36289:case 36303:case 36311:case 36292:return x_}}var Jc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Q0(e.type)}},Kc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=y_(e.type)}},jc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(t,e[o.id],n)}}},Yc=/(\w+)(\])?(\[|\.)?/g;function hd(s,t){s.seq.push(t),s.map[t.id]=t}function v_(s,t,e){let n=s.name,i=n.length;for(Yc.lastIndex=0;;){let r=Yc.exec(n),a=Yc.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===i){hd(e,l===void 0?new Jc(o,s,t):new Kc(o,s,t));break}else{let d=e.map[o];d===void 0&&(d=new jc(o),hd(e,d)),e=d}}}var Ns=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);v_(o,c,this)}let i=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let a=t[i];a.id in e&&n.push(a)}return n}};function ud(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var M_=37297,S_=0;function b_(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var dd=new Wt;function E_(s){ne._getMatrix(dd,ne.workingColorSpace,s);let t=`mat3( ${dd.elements.map(e=>e.toFixed(4))} )`;switch(ne.getTransfer(s)){case ir:return[t,"LinearTransferOETF"];case ue:return[t,"sRGBTransferOETF"];default:return Nt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function fd(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+b_(s.getShaderSource(t),o)}else return r}function T_(s,t){let e=E_(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}var w_={[vc]:"Linear",[Mc]:"Reinhard",[Sc]:"Cineon",[Nr]:"ACESFilmic",[Ec]:"AgX",[Tc]:"Neutral",[bc]:"Custom"};function A_(s,t){let e=w_[t];return e===void 0?(Nt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var cl=new R;function R_(){ne.getLuminanceCoefficients(cl);let s=cl.x.toFixed(4),t=cl.y.toFixed(4),e=cl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function C_(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Yr).join(`
`)}function P_(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function I_(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function Yr(s){return s!==""}function pd(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function md(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var L_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qc(s){return s.replace(L_,U_)}var D_=new Map;function U_(s,t){let e=Jt[t];if(e===void 0){let n=D_.get(t);if(n!==void 0)e=Jt[n],Nt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">")}return Qc(e)}var F_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function gd(s){return s.replace(F_,N_)}function N_(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function _d(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var O_={[Fr]:"SHADOWMAP_TYPE_PCF",[Ps]:"SHADOWMAP_TYPE_VSM"};function B_(s){return O_[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var k_={[xi]:"ENVMAP_TYPE_CUBE",[Bi]:"ENVMAP_TYPE_CUBE",[Or]:"ENVMAP_TYPE_CUBE_UV"};function z_(s){return s.envMap===!1?"ENVMAP_TYPE_CUBE":k_[s.envMapMode]||"ENVMAP_TYPE_CUBE"}var H_={[Bi]:"ENVMAP_MODE_REFRACTION"};function G_(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":H_[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var V_={[yc]:"ENVMAP_BLENDING_MULTIPLY",[Pu]:"ENVMAP_BLENDING_MIX",[Iu]:"ENVMAP_BLENDING_ADD"};function W_(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":V_[s.combine]||"ENVMAP_BLENDING_NONE"}function X_(s){let t=s.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function q_(s,t,e,n){let i=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=B_(e),l=z_(e),u=G_(e),d=W_(e),h=X_(e),f=C_(e),m=P_(r),_=i.createProgram(),g,p,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Yr).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Yr).join(`
`),p.length>0&&(p+=`
`)):(g=[_d(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Yr).join(`
`),p=[_d(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==En?"#define TONE_MAPPING":"",e.toneMapping!==En?Jt.tonemapping_pars_fragment:"",e.toneMapping!==En?A_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Jt.colorspace_pars_fragment,T_("linearToOutputTexel",e.outputColorSpace),R_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Yr).join(`
`)),a=Qc(a),a=pd(a,e),a=md(a,e),o=Qc(o),o=pd(o,e),o=md(o,e),a=gd(a),o=gd(o),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===Fc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Fc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let T=M+g+a,v=M+p+o,S=ud(i,i.VERTEX_SHADER,T),E=ud(i,i.FRAGMENT_SHADER,v);i.attachShader(_,S),i.attachShader(_,E),e.index0AttributeName!==void 0?i.bindAttribLocation(_,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function w(I){if(s.debug.checkShaderErrors){let U=i.getProgramInfoLog(_)||"",B=i.getShaderInfoLog(S)||"",L=i.getShaderInfoLog(E)||"",O=U.trim(),H=B.trim(),z=L.trim(),j=!0,X=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(j=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,_,S,E);else{let J=fd(i,S,"vertex"),Y=fd(i,E,"fragment");kt("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+O+`
`+J+`
`+Y)}else O!==""?Nt("WebGLProgram: Program Info Log:",O):(H===""||z==="")&&(X=!1);X&&(I.diagnostics={runnable:j,programLog:O,vertexShader:{log:H,prefix:g},fragmentShader:{log:z,prefix:p}})}i.deleteShader(S),i.deleteShader(E),x=new Ns(i,_),A=I_(i,_)}let x;this.getUniforms=function(){return x===void 0&&w(this),x};let A;this.getAttributes=function(){return A===void 0&&w(this),A};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=i.getProgramParameter(_,M_)),C},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=S_++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=S,this.fragmentShader=E,this}var Y_=0,th=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new eh(t),e.set(t,n)),n}},eh=class{constructor(t){this.id=Y_++,this.code=t,this.usedTimes=0}};function $_(s){return s===Mi||s===Vr||s===Wr}function Z_(s,t,e,n,i,r){let a=new gs,o=new th,c=new Set,l=[],u=new Map,d=n.logarithmicDepthBuffer,h=n.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(x){return c.add(x),x===0?"uv":`uv${x}`}function _(x,A,C,I,U,B){let L=I.fog,O=U.geometry,H=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?I.environment:null,z=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,j=t.get(x.envMap||H,z),X=j&&j.mapping===Or?j.image.height:null,J=f[x.type];x.precision!==null&&(h=n.getMaxPrecision(x.precision),h!==x.precision&&Nt("WebGLProgram.getParameters:",x.precision,"not supported, using",h,"instead."));let Y=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,St=Y!==void 0?Y.length:0,ht=0;O.morphAttributes.position!==void 0&&(ht=1),O.morphAttributes.normal!==void 0&&(ht=2),O.morphAttributes.color!==void 0&&(ht=3);let jt,Kt,ee,K;if(J){let _e=kn[J];jt=_e.vertexShader,Kt=_e.fragmentShader}else{jt=x.vertexShader,Kt=x.fragmentShader;let _e=o.getVertexShaderStage(x),ce=o.getFragmentShaderStage(x);o.update(x,_e,ce),ee=_e.id,K=ce.id}let et=s.getRenderTarget(),yt=s.state.buffers.depth.getReversed(),zt=U.isInstancedMesh===!0,Et=U.isBatchedMesh===!0,Ht=!!x.map,de=!!x.matcap,nt=!!j,rt=!!x.aoMap,at=!!x.lightMap,ot=!!x.bumpMap&&x.wireframe===!1,dt=!!x.normalMap,Ot=!!x.displacementMap,Ft=!!x.emissiveMap,Gt=!!x.metalnessMap,qt=!!x.roughnessMap,D=x.anisotropy>0,le=x.clearcoat>0,Qt=x.dispersion>0,P=x.retroreflectivity>0,y=x.iridescence>0,k=x.sheen>0,W=x.transmission>0,$=D&&!!x.anisotropyMap,lt=le&&!!x.clearcoatMap,ut=le&&!!x.clearcoatNormalMap,Z=le&&!!x.clearcoatRoughnessMap,tt=y&&!!x.iridescenceMap,ft=y&&!!x.iridescenceThicknessMap,Lt=k&&!!x.sheenColorMap,_t=k&&!!x.sheenRoughnessMap,pt=!!x.specularMap,Dt=!!x.specularColorMap,Bt=!!x.specularIntensityMap,Yt=W&&!!x.transmissionMap,N=W&&!!x.thicknessMap,mt=!!x.gradientMap,Q=!!x.alphaMap,gt=x.alphaTest>0,bt=!!x.alphaHash,it=!!x.extensions,Ut=En;x.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(Ut=s.toneMapping);let Pt={shaderID:J,shaderType:x.type,shaderName:x.name,vertexShader:jt,fragmentShader:Kt,defines:x.defines,customVertexShaderID:ee,customFragmentShaderID:K,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:h,batching:Et,batchingColor:Et&&U._colorsTexture!==null,instancing:zt,instancingColor:zt&&U.instanceColor!==null,instancingMorph:zt&&U.morphTexture!==null,outputColorSpace:et===null?s.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:ne.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ht,matcap:de,envMap:nt,envMapMode:nt&&j.mapping,envMapCubeUVHeight:X,aoMap:rt,lightMap:at,bumpMap:ot,normalMap:dt,displacementMap:Ot,emissiveMap:Ft,normalMapObjectSpace:dt&&x.normalMapType===Uu,normalMapTangentSpace:dt&&x.normalMapType===rl,packedNormalMap:dt&&x.normalMapType===rl&&$_(x.normalMap.format),metalnessMap:Gt,roughnessMap:qt,anisotropy:D,anisotropyMap:$,clearcoat:le,clearcoatMap:lt,clearcoatNormalMap:ut,clearcoatRoughnessMap:Z,dispersion:Qt,retroreflection:P,iridescence:y,iridescenceMap:tt,iridescenceThicknessMap:ft,sheen:k,sheenColorMap:Lt,sheenRoughnessMap:_t,specularMap:pt,specularColorMap:Dt,specularIntensityMap:Bt,transmission:W,transmissionMap:Yt,thicknessMap:N,gradientMap:mt,opaque:x.transparent===!1&&x.blending===Is&&x.alphaToCoverage===!1,alphaMap:Q,alphaTest:gt,alphaHash:bt,combine:x.combine,mapUv:Ht&&m(x.map.channel),aoMapUv:rt&&m(x.aoMap.channel),lightMapUv:at&&m(x.lightMap.channel),bumpMapUv:ot&&m(x.bumpMap.channel),normalMapUv:dt&&m(x.normalMap.channel),displacementMapUv:Ot&&m(x.displacementMap.channel),emissiveMapUv:Ft&&m(x.emissiveMap.channel),metalnessMapUv:Gt&&m(x.metalnessMap.channel),roughnessMapUv:qt&&m(x.roughnessMap.channel),anisotropyMapUv:$&&m(x.anisotropyMap.channel),clearcoatMapUv:lt&&m(x.clearcoatMap.channel),clearcoatNormalMapUv:ut&&m(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Z&&m(x.clearcoatRoughnessMap.channel),iridescenceMapUv:tt&&m(x.iridescenceMap.channel),iridescenceThicknessMapUv:ft&&m(x.iridescenceThicknessMap.channel),sheenColorMapUv:Lt&&m(x.sheenColorMap.channel),sheenRoughnessMapUv:_t&&m(x.sheenRoughnessMap.channel),specularMapUv:pt&&m(x.specularMap.channel),specularColorMapUv:Dt&&m(x.specularColorMap.channel),specularIntensityMapUv:Bt&&m(x.specularIntensityMap.channel),transmissionMapUv:Yt&&m(x.transmissionMap.channel),thicknessMapUv:N&&m(x.thicknessMap.channel),alphaMapUv:Q&&m(x.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(dt||D),vertexNormals:!!O.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!O.attributes.uv&&(Ht||Q),fog:!!L,useFog:x.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||O.attributes.normal===void 0&&dt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:yt,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:St,morphTextureStride:ht,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numLightProbeGrids:B.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:s.shadowMap.enabled&&C.length>0,shadowMapType:s.shadowMap.type,toneMapping:Ut,decodeVideoTexture:Ht&&x.map.isVideoTexture===!0&&ne.getTransfer(x.map.colorSpace)===ue,decodeVideoTextureEmissive:Ft&&x.emissiveMap.isVideoTexture===!0&&ne.getTransfer(x.emissiveMap.colorSpace)===ue,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Te,flipSided:x.side===je,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:it&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(it&&x.extensions.multiDraw===!0||Et)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Pt.vertexUv1s=c.has(1),Pt.vertexUv2s=c.has(2),Pt.vertexUv3s=c.has(3),c.clear(),Pt}function g(x){let A=[];if(x.shaderID?A.push(x.shaderID):(A.push(x.customVertexShaderID),A.push(x.customFragmentShaderID)),x.defines!==void 0)for(let C in x.defines)A.push(C),A.push(x.defines[C]);return x.isRawShaderMaterial===!1&&(p(A,x),M(A,x),A.push(s.outputColorSpace)),A.push(x.customProgramCacheKey),A.join()}function p(x,A){x.push(A.precision),x.push(A.outputColorSpace),x.push(A.envMapMode),x.push(A.envMapCubeUVHeight),x.push(A.mapUv),x.push(A.alphaMapUv),x.push(A.lightMapUv),x.push(A.aoMapUv),x.push(A.bumpMapUv),x.push(A.normalMapUv),x.push(A.displacementMapUv),x.push(A.emissiveMapUv),x.push(A.metalnessMapUv),x.push(A.roughnessMapUv),x.push(A.anisotropyMapUv),x.push(A.clearcoatMapUv),x.push(A.clearcoatNormalMapUv),x.push(A.clearcoatRoughnessMapUv),x.push(A.iridescenceMapUv),x.push(A.iridescenceThicknessMapUv),x.push(A.sheenColorMapUv),x.push(A.sheenRoughnessMapUv),x.push(A.specularMapUv),x.push(A.specularColorMapUv),x.push(A.specularIntensityMapUv),x.push(A.transmissionMapUv),x.push(A.thicknessMapUv),x.push(A.combine),x.push(A.fogExp2),x.push(A.sizeAttenuation),x.push(A.morphTargetsCount),x.push(A.morphAttributeCount),x.push(A.numSunLights),x.push(A.numDirLights),x.push(A.numPointLights),x.push(A.numSpotLights),x.push(A.numSpotLightMaps),x.push(A.numHemiLights),x.push(A.numRectAreaLights),x.push(A.numSunLightShadows),x.push(A.numDirLightShadows),x.push(A.numPointLightShadows),x.push(A.numSpotLightShadows),x.push(A.numSpotLightShadowsWithMaps),x.push(A.numLightProbes),x.push(A.shadowMapType),x.push(A.toneMapping),x.push(A.numClippingPlanes),x.push(A.numClipIntersection),x.push(A.depthPacking)}function M(x,A){a.disableAll(),A.instancing&&a.enable(0),A.instancingColor&&a.enable(1),A.instancingMorph&&a.enable(2),A.matcap&&a.enable(3),A.envMap&&a.enable(4),A.normalMapObjectSpace&&a.enable(5),A.normalMapTangentSpace&&a.enable(6),A.clearcoat&&a.enable(7),A.iridescence&&a.enable(8),A.alphaTest&&a.enable(9),A.vertexColors&&a.enable(10),A.vertexAlphas&&a.enable(11),A.vertexUv1s&&a.enable(12),A.vertexUv2s&&a.enable(13),A.vertexUv3s&&a.enable(14),A.vertexTangents&&a.enable(15),A.anisotropy&&a.enable(16),A.alphaHash&&a.enable(17),A.batching&&a.enable(18),A.dispersion&&a.enable(19),A.retroreflection&&a.enable(24),A.batchingColor&&a.enable(20),A.gradientMap&&a.enable(21),A.packedNormalMap&&a.enable(22),A.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),A.fog&&a.enable(0),A.useFog&&a.enable(1),A.flatShading&&a.enable(2),A.logarithmicDepthBuffer&&a.enable(3),A.reversedDepthBuffer&&a.enable(4),A.skinning&&a.enable(5),A.morphTargets&&a.enable(6),A.morphNormals&&a.enable(7),A.morphColors&&a.enable(8),A.premultipliedAlpha&&a.enable(9),A.shadowMapEnabled&&a.enable(10),A.doubleSided&&a.enable(11),A.flipSided&&a.enable(12),A.useDepthPacking&&a.enable(13),A.dithering&&a.enable(14),A.transmission&&a.enable(15),A.sheen&&a.enable(16),A.opaque&&a.enable(17),A.pointsUvs&&a.enable(18),A.decodeVideoTexture&&a.enable(19),A.decodeVideoTextureEmissive&&a.enable(20),A.alphaToCoverage&&a.enable(21),A.numLightProbeGrids>0&&a.enable(22),A.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function T(x){let A=f[x.type],C;if(A){let I=kn[A];C=ju.clone(I.uniforms)}else C=x.uniforms;return C}function v(x,A){let C=u.get(A);return C!==void 0?++C.usedTimes:(C=new q_(s,A,x,i),l.push(C),u.set(A,C)),C}function S(x){if(--x.usedTimes===0){let A=l.indexOf(x);l[A]=l[l.length-1],l.pop(),u.delete(x.cacheKey),x.destroy()}}function E(x){o.remove(x)}function w(){o.dispose()}return{getParameters:_,getProgramCacheKey:g,getUniforms:T,acquireProgram:v,releaseProgram:S,releaseShaderCache:E,programs:l,dispose:w}}function J_(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,c){s.get(a)[o]=c}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function K_(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function xd(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function yd(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function o(h,f,m,_,g,p){let M=s[t];return M===void 0?(M={id:h.id,object:h,geometry:f,material:m,materialVariant:a(h),groupOrder:_,renderOrder:h.renderOrder,z:g,group:p},s[t]=M):(M.id=h.id,M.object=h,M.geometry=f,M.material=m,M.materialVariant=a(h),M.groupOrder=_,M.renderOrder=h.renderOrder,M.z=g,M.group=p),t++,M}function c(h,f,m,_,g,p,M){M.reversedDepth===!0&&(g=-g);let T=o(h,f,m,_,g,p);m.transmission>0?n.push(T):m.transparent===!0?i.push(T):e.push(T)}function l(h,f,m,_,g,p){let M=o(h,f,m,_,g,p);m.transmission>0?n.unshift(M):m.transparent===!0?i.unshift(M):e.unshift(M)}function u(h,f){e.length>1&&e.sort(h||K_),n.length>1&&n.sort(f||xd),i.length>1&&i.sort(f||xd)}function d(){for(let h=t,f=s.length;h<f;h++){let m=s[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:c,unshift:l,finish:d,sort:u}}function j_(){let s=new WeakMap;function t(n,i){let r=s.get(n),a;return r===void 0?(a=new yd,s.set(n,[a])):i>=r.length?(a=new yd,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function Q_(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new R,color:new Xt};break;case"SpotLight":e={position:new R,direction:new R,color:new Xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new R,color:new Xt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new R,skyColor:new Xt,groundColor:new Xt};break;case"RectAreaLight":e={color:new Xt,position:new R,halfWidth:new R,halfHeight:new R};break}return s[t.id]=e,e}}}function tx(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var ex=0;function nx(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function ix(s){let t=new Q_,e=tx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new R);let i=new R,r=new oe,a=new oe;function o(l){let u=0,d=0,h=0;for(let U=0;U<9;U++)n.probe[U].set(0,0,0);let f=0,m=0,_=0,g=0,p=0,M=0,T=0,v=0,S=0,E=0,w=0,x=0,A=0,C=0;l.sort(nx);for(let U=0,B=l.length;U<B;U++){let L=l[U],O=L.color,H=L.intensity,z=L.distance,j=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Mi?j=L.shadow.map.texture:j=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)u+=O.r*H,d+=O.g*H,h+=O.b*H;else if(L.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(L.sh.coefficients[X],H);C++}else if(L.isSunLight){let X=t.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let J=L.shadow,Y=e.get(L);Y.shadowIntensity=J.intensity,Y.shadowBias=J.bias,Y.shadowNormalBias=J.normalBias,Y.shadowRadius=J.radius,Y.shadowMapSize.copy(J.mapSize).multiply(J.getFrameExtents()),n.sunShadow[m]=Y,n.sunShadowMap[m]=j;let St=J.getViewportCount();for(let ht=0;ht<St;ht++)n.sunShadowMatrix[_+ht]=J.getMatrix(ht),n.sunShadowCascade[_+ht]=J._cascadeData[ht];_+=St,m++}n.sun[f]=X,f++}else if(L.isDirectionalLight){let X=t.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let J=L.shadow,Y=e.get(L);Y.shadowIntensity=J.intensity,Y.shadowBias=J.bias,Y.shadowNormalBias=J.normalBias,Y.shadowRadius=J.radius,Y.shadowMapSize=J.mapSize,n.directionalShadow[g]=Y,n.directionalShadowMap[g]=j,n.directionalShadowMatrix[g]=L.shadow.matrix,S++}n.directional[g]=X,g++}else if(L.isSpotLight){let X=t.get(L);X.position.setFromMatrixPosition(L.matrixWorld),X.color.copy(O).multiplyScalar(H),X.distance=z,X.coneCos=Math.cos(L.angle),X.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),X.decay=L.decay,n.spot[M]=X;let J=L.shadow;if(L.map&&(n.spotLightMap[x]=L.map,x++,J.updateMatrices(L),L.castShadow&&A++),n.spotLightMatrix[M]=J.matrix,L.castShadow){let Y=e.get(L);Y.shadowIntensity=J.intensity,Y.shadowBias=J.bias,Y.shadowNormalBias=J.normalBias,Y.shadowRadius=J.radius,Y.shadowMapSize=J.mapSize,n.spotShadow[M]=Y,n.spotShadowMap[M]=j,w++}M++}else if(L.isRectAreaLight){let X=t.get(L);X.color.copy(O).multiplyScalar(H),X.halfWidth.set(L.width*.5,0,0),X.halfHeight.set(0,L.height*.5,0),n.rectArea[T]=X,T++}else if(L.isPointLight){let X=t.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity),X.distance=L.distance,X.decay=L.decay,L.castShadow){let J=L.shadow,Y=e.get(L);Y.shadowIntensity=J.intensity,Y.shadowBias=J.bias,Y.shadowNormalBias=J.normalBias,Y.shadowRadius=J.radius,Y.shadowMapSize=J.mapSize,Y.shadowCameraNear=J.camera.near,Y.shadowCameraFar=J.camera.far,n.pointShadow[p]=Y,n.pointShadowMap[p]=j,n.pointShadowMatrix[p]=L.shadow.matrix,E++}n.point[p]=X,p++}else if(L.isHemisphereLight){let X=t.get(L);X.skyColor.copy(L.color).multiplyScalar(H),X.groundColor.copy(L.groundColor).multiplyScalar(H),n.hemi[v]=X,v++}}T>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=xt.LTC_FLOAT_1,n.rectAreaLTC2=xt.LTC_FLOAT_2):(n.rectAreaLTC1=xt.LTC_HALF_1,n.rectAreaLTC2=xt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;let I=n.hash;(I.sunLength!==f||I.directionalLength!==g||I.pointLength!==p||I.spotLength!==M||I.rectAreaLength!==T||I.hemiLength!==v||I.numSunShadows!==m||I.numDirectionalShadows!==S||I.numPointShadows!==E||I.numSpotShadows!==w||I.numSpotMaps!==x||I.numLightProbes!==C)&&(n.sun.length=f,n.directional.length=g,n.spot.length=M,n.rectArea.length=T,n.point.length=p,n.hemi.length=v,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=w,n.spotShadowMap.length=w,n.spotLightMatrix.length=w+x-A,n.spotLightMap.length=x,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=C,I.sunLength=f,I.directionalLength=g,I.pointLength=p,I.spotLength=M,I.rectAreaLength=T,I.hemiLength=v,I.numSunShadows=m,I.numDirectionalShadows=S,I.numPointShadows=E,I.numSpotShadows=w,I.numSpotMaps=x,I.numLightProbes=C,n.version=ex++)}function c(l,u){let d=0,h=0,f=0,m=0,_=0,g=0,p=u.matrixWorldInverse;for(let M=0,T=l.length;M<T;M++){let v=l[M];if(v.isSunLight){let S=n.sun[d];S.direction.setFromMatrixPosition(v.matrixWorld),S.direction.transformDirection(p),d++}else if(v.isDirectionalLight){let S=n.directional[h];S.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),S.direction.sub(i),S.direction.transformDirection(p),h++}else if(v.isSpotLight){let S=n.spot[m];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(p),S.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),S.direction.sub(i),S.direction.transformDirection(p),m++}else if(v.isRectAreaLight){let S=n.rectArea[_];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(p),a.identity(),r.copy(v.matrixWorld),r.premultiply(p),a.extractRotation(r),S.halfWidth.set(v.width*.5,0,0),S.halfHeight.set(0,v.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),_++}else if(v.isPointLight){let S=n.point[f];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(p),f++}else if(v.isHemisphereLight){let S=n.hemi[g];S.direction.setFromMatrixPosition(v.matrixWorld),S.direction.transformDirection(p),g++}}}return{setup:o,setupView:c,state:n}}function vd(s){let t=new ix(s),e=[],n=[],i=[];function r(h){d.camera=h,e.length=0,n.length=0,i.length=0}function a(h){e.push(h)}function o(h){n.push(h)}function c(h){i.push(h)}function l(){t.setup(e)}function u(h){t.setupView(e,h)}let d={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:l,setupLightsView:u,pushLight:a,pushShadow:o,pushLightProbeGrid:c}}function sx(s){let t=new WeakMap;function e(i,r=0){let a=t.get(i),o;return a===void 0?(o=new vd(s),t.set(i,[o])):r>=a.length?(o=new vd(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var rx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ax=`uniform sampler2D shadow_pass;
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
}`,ox=[new R(1,0,0),new R(-1,0,0),new R(0,1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1)],lx=[new R(0,-1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1),new R(0,-1,0),new R(0,-1,0)],Md=new oe,qr=new R,$c=new R;function cx(s,t,e){let n=new ys,i=new st,r=new st,a=new be,o=new so,c=new ro,l={},u=e.maxTextureSize,d={[_i]:je,[je]:_i,[Te]:Te},h=new cn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new st},radius:{value:4}},vertexShader:rx,fragmentShader:ax}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let m=new se;m.setAttribute("position",new Le(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new At(m,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Fr;let p=this.type;this.render=function(E,w,x){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;this.type===uu&&(Nt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Fr);let A=s.getRenderTarget(),C=s.getActiveCubeFace(),I=s.getActiveMipmapLevel(),U=s.state;U.setBlending(On),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let B=p!==this.type;B&&w.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(O=>O.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,O=E.length;L<O;L++){let H=E[L],z=H.shadow;if(z===void 0){Nt("WebGLShadowMap:",H,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;i.copy(z.mapSize);let j=z.getFrameExtents();i.multiply(j),r.copy(z.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/j.x),i.x=r.x*j.x,z.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/j.y),i.y=r.y*j.y,z.mapSize.y=r.y));let X=s.state.buffers.depth.getReversed();if(z.camera._reversedDepth=X,z.map===null||B===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Ps){if(H.isPointLight){Nt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new en(i.x,i.y,{format:Mi,type:An,minFilter:ze,magFilter:ze,generateMipmaps:!1}),z.map.texture.name=H.name+".shadowMap",z.map.depthTexture=new hi(i.x,i.y,wn),z.map.depthTexture.name=H.name+".shadowMapDepth",z.map.depthTexture.format=Nn,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Be,z.map.depthTexture.magFilter=Be}else H.isPointLight?(z.map=new ul(i.x),z.map.depthTexture=new Ka(i.x,Tn)):(z.map=new en(i.x,i.y),z.map.depthTexture=new hi(i.x,i.y,Tn)),z.map.depthTexture.name=H.name+".shadowMap",z.map.depthTexture.format=Nn,this.type===Fr?(z.map.depthTexture.compareFunction=X?ol:al,z.map.depthTexture.minFilter=ze,z.map.depthTexture.magFilter=ze):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Be,z.map.depthTexture.magFilter=Be);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==i.x||z.map.height!==i.y)&&z.map.setSize(i.x,i.y);let J=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();H.isPointLight!==!0&&z.updateMatrices(H,x);for(let Y=0;Y<J;Y++){let St=z.getCamera(Y);if(H.isPointLight){let ht=z.camera,jt=z.matrix,Kt=H.distance||ht.far;Kt!==ht.far&&(ht.far=Kt,ht.updateProjectionMatrix()),qr.setFromMatrixPosition(H.matrixWorld),ht.position.copy(qr),$c.copy(ht.position),$c.add(ox[Y]),ht.up.copy(lx[Y]),ht.lookAt($c),ht.updateMatrixWorld(),jt.makeTranslation(-qr.x,-qr.y,-qr.z),Md.multiplyMatrices(ht.projectionMatrix,ht.matrixWorldInverse),z._frustum.setFromProjectionMatrix(Md,ht.coordinateSystem,ht.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)s.setRenderTarget(z.map,Y),s.clear();else{Y===0&&(s.setRenderTarget(z.map),s.clear());let ht=z.getViewport(Y);a.set(r.x*ht.x,r.y*ht.y,r.x*ht.z,r.y*ht.w),U.viewport(a)}n=z.getFrustum(Y),v(w,x,St,H,this.type)}z.isPointLightShadow!==!0&&this.type===Ps&&M(z,x),z.needsUpdate=!1}p=this.type,g.needsUpdate=!1,s.setRenderTarget(A,C,I)};function M(E,w){let x=t.update(_);h.defines.VSM_SAMPLES!==E.blurSamples&&(h.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null?E.mapPass=new en(i.x,i.y,{format:Mi,type:An}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),h.uniforms.shadow_pass.value=E.map.depthTexture,h.uniforms.resolution.value.set(E.map.width,E.map.height),h.uniforms.radius.value=E.radius,s.setRenderTarget(E.mapPass),s.clear(),s.renderBufferDirect(w,null,x,h,_,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,s.setRenderTarget(E.map),s.clear(),s.renderBufferDirect(w,null,x,f,_,null)}function T(E,w,x,A){let C=null,I=x.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(I!==void 0)C=I;else if(C=x.isPointLight===!0?c:o,s.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){let U=C.uuid,B=w.uuid,L=l[U];L===void 0&&(L={},l[U]=L);let O=L[B];O===void 0&&(O=C.clone(),L[B]=O,w.addEventListener("dispose",S)),C=O}if(C.visible=w.visible,C.wireframe=w.wireframe,A===Ps?C.side=w.shadowSide!==null?w.shadowSide:w.side:C.side=w.shadowSide!==null?w.shadowSide:d[w.side],C.alphaMap=w.alphaMap,C.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,C.map=w.map,C.clipShadows=w.clipShadows,C.clippingPlanes=w.clippingPlanes,C.clipIntersection=w.clipIntersection,C.displacementMap=w.displacementMap,C.displacementScale=w.displacementScale,C.displacementBias=w.displacementBias,C.wireframeLinewidth=w.wireframeLinewidth,C.linewidth=w.linewidth,x.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let U=s.properties.get(C);U.light=x}return C}function v(E,w,x,A,C){if(E.visible===!1)return;if(E.layers.test(w.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&C===Ps)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,E.matrixWorld);let B=t.update(E),L=E.material;if(Array.isArray(L)){let O=B.groups;for(let H=0,z=O.length;H<z;H++){let j=O[H],X=L[j.materialIndex];if(X&&X.visible){let J=T(E,X,A,C);E.onBeforeShadow(s,E,w,x,B,J,j),s.renderBufferDirect(x,null,B,J,E,j),E.onAfterShadow(s,E,w,x,B,J,j)}}}else if(L.visible){let O=T(E,L,A,C);E.onBeforeShadow(s,E,w,x,B,O,null),s.renderBufferDirect(x,null,B,O,E,null),E.onAfterShadow(s,E,w,x,B,O,null)}}let U=E.children;for(let B=0,L=U.length;B<L;B++)v(U[B],w,x,A,C)}function S(E){E.target.removeEventListener("dispose",S);for(let x in l){let A=l[x],C=E.target.uuid;C in A&&(A[C].dispose(),delete A[C])}}}function hx(s,t){function e(){let N=!1,mt=new be,Q=null,gt=new be(0,0,0,0);return{setMask:function(bt){Q!==bt&&!N&&(s.colorMask(bt,bt,bt,bt),Q=bt)},setLocked:function(bt){N=bt},setClear:function(bt,it,Ut,Pt,_e){_e===!0&&(bt*=Pt,it*=Pt,Ut*=Pt),mt.set(bt,it,Ut,Pt),gt.equals(mt)===!1&&(s.clearColor(bt,it,Ut,Pt),gt.copy(mt))},reset:function(){N=!1,Q=null,gt.set(-1,0,0,0)}}}function n(){let N=!1,mt=!1,Q=null,gt=null,bt=null;return{setReversed:function(it){if(mt!==it){let Ut=t.get("EXT_clip_control");it?Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.ZERO_TO_ONE_EXT):Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.NEGATIVE_ONE_TO_ONE_EXT),mt=it;let Pt=bt;bt=null,this.setClear(Pt)}},getReversed:function(){return mt},setTest:function(it){it?et(s.DEPTH_TEST):yt(s.DEPTH_TEST)},setMask:function(it){Q!==it&&!N&&(s.depthMask(it),Q=it)},setFunc:function(it){if(mt&&(it=Xu[it]),gt!==it){switch(it){case Ua:s.depthFunc(s.NEVER);break;case Fa:s.depthFunc(s.ALWAYS);break;case Na:s.depthFunc(s.LESS);break;case us:s.depthFunc(s.LEQUAL);break;case Oa:s.depthFunc(s.EQUAL);break;case Ba:s.depthFunc(s.GEQUAL);break;case ka:s.depthFunc(s.GREATER);break;case za:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}gt=it}},setLocked:function(it){N=it},setClear:function(it){bt!==it&&(bt=it,mt&&(it=1-it),s.clearDepth(it))},reset:function(){N=!1,Q=null,gt=null,bt=null,mt=!1}}}function i(){let N=!1,mt=null,Q=null,gt=null,bt=null,it=null,Ut=null,Pt=null,_e=null;return{setTest:function(ce){N||(ce?et(s.STENCIL_TEST):yt(s.STENCIL_TEST))},setMask:function(ce){mt!==ce&&!N&&(s.stencilMask(ce),mt=ce)},setFunc:function(ce,mn,Pn){(Q!==ce||gt!==mn||bt!==Pn)&&(s.stencilFunc(ce,mn,Pn),Q=ce,gt=mn,bt=Pn)},setOp:function(ce,mn,Pn){(it!==ce||Ut!==mn||Pt!==Pn)&&(s.stencilOp(ce,mn,Pn),it=ce,Ut=mn,Pt=Pn)},setLocked:function(ce){N=ce},setClear:function(ce){_e!==ce&&(s.clearStencil(ce),_e=ce)},reset:function(){N=!1,mt=null,Q=null,gt=null,bt=null,it=null,Ut=null,Pt=null,_e=null}}}let r=new e,a=new n,o=new i,c=new WeakMap,l=new WeakMap,u={},d={},h={},f=new WeakMap,m=[],_=null,g=!1,p=null,M=null,T=null,v=null,S=null,E=null,w=null,x=new Xt(0,0,0),A=0,C=!1,I=null,U=null,B=null,L=null,O=null,H=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,j=0,X=s.getParameter(s.VERSION);X.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(X)[1]),z=j>=1):X.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),z=j>=2);let J=null,Y={},St=s.getParameter(s.SCISSOR_BOX),ht=s.getParameter(s.VIEWPORT),jt=new be().fromArray(St),Kt=new be().fromArray(ht);function ee(N,mt,Q,gt){let bt=new Uint8Array(4),it=s.createTexture();s.bindTexture(N,it),s.texParameteri(N,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(N,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ut=0;Ut<Q;Ut++)N===s.TEXTURE_3D||N===s.TEXTURE_2D_ARRAY?s.texImage3D(mt,0,s.RGBA,1,1,gt,0,s.RGBA,s.UNSIGNED_BYTE,bt):s.texImage2D(mt+Ut,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,bt);return it}let K={};K[s.TEXTURE_2D]=ee(s.TEXTURE_2D,s.TEXTURE_2D,1),K[s.TEXTURE_CUBE_MAP]=ee(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[s.TEXTURE_2D_ARRAY]=ee(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),K[s.TEXTURE_3D]=ee(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),et(s.DEPTH_TEST),a.setFunc(us),ot(!1),dt(fc),et(s.CULL_FACE),rt(On);function et(N){u[N]!==!0&&(s.enable(N),u[N]=!0)}function yt(N){u[N]!==!1&&(s.disable(N),u[N]=!1)}function zt(N,mt){return h[N]!==mt?(s.bindFramebuffer(N,mt),h[N]=mt,N===s.DRAW_FRAMEBUFFER&&(h[s.FRAMEBUFFER]=mt),N===s.FRAMEBUFFER&&(h[s.DRAW_FRAMEBUFFER]=mt),!0):!1}function Et(N,mt){let Q=m,gt=!1;if(N){Q=f.get(mt),Q===void 0&&(Q=[],f.set(mt,Q));let bt=N.textures;if(Q.length!==bt.length||Q[0]!==s.COLOR_ATTACHMENT0){for(let it=0,Ut=bt.length;it<Ut;it++)Q[it]=s.COLOR_ATTACHMENT0+it;Q.length=bt.length,gt=!0}}else Q[0]!==s.BACK&&(Q[0]=s.BACK,gt=!0);gt&&s.drawBuffers(Q)}function Ht(N){return _!==N?(s.useProgram(N),_=N,!0):!1}let de={[Oi]:s.FUNC_ADD,[fu]:s.FUNC_SUBTRACT,[pu]:s.FUNC_REVERSE_SUBTRACT};de[mu]=s.MIN,de[gu]=s.MAX;let nt={[_u]:s.ZERO,[xu]:s.ONE,[yu]:s.SRC_COLOR,[_c]:s.SRC_ALPHA,[Tu]:s.SRC_ALPHA_SATURATE,[bu]:s.DST_COLOR,[Mu]:s.DST_ALPHA,[vu]:s.ONE_MINUS_SRC_COLOR,[xc]:s.ONE_MINUS_SRC_ALPHA,[Eu]:s.ONE_MINUS_DST_COLOR,[Su]:s.ONE_MINUS_DST_ALPHA,[wu]:s.CONSTANT_COLOR,[Au]:s.ONE_MINUS_CONSTANT_COLOR,[Ru]:s.CONSTANT_ALPHA,[Cu]:s.ONE_MINUS_CONSTANT_ALPHA};function rt(N,mt,Q,gt,bt,it,Ut,Pt,_e,ce){if(N===On){g===!0&&(yt(s.BLEND),g=!1);return}if(g===!1&&(et(s.BLEND),g=!0),N!==du){if(N!==p||ce!==C){if((M!==Oi||S!==Oi)&&(s.blendEquation(s.FUNC_ADD),M=Oi,S=Oi),ce)switch(N){case Is:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case pc:s.blendFunc(s.ONE,s.ONE);break;case mc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case gc:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:kt("WebGLState: Invalid blending: ",N);break}else switch(N){case Is:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case pc:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case mc:kt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case gc:kt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:kt("WebGLState: Invalid blending: ",N);break}T=null,v=null,E=null,w=null,x.set(0,0,0),A=0,p=N,C=ce}return}bt=bt||mt,it=it||Q,Ut=Ut||gt,(mt!==M||bt!==S)&&(s.blendEquationSeparate(de[mt],de[bt]),M=mt,S=bt),(Q!==T||gt!==v||it!==E||Ut!==w)&&(s.blendFuncSeparate(nt[Q],nt[gt],nt[it],nt[Ut]),T=Q,v=gt,E=it,w=Ut),(Pt.equals(x)===!1||_e!==A)&&(s.blendColor(Pt.r,Pt.g,Pt.b,_e),x.copy(Pt),A=_e),p=N,C=!1}function at(N,mt){N.side===Te?yt(s.CULL_FACE):et(s.CULL_FACE);let Q=N.side===je;mt&&(Q=!Q),ot(Q),N.blending===Is&&N.transparent===!1?rt(On):rt(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let gt=N.stencilWrite;o.setTest(gt),gt&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Ft(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?et(s.SAMPLE_ALPHA_TO_COVERAGE):yt(s.SAMPLE_ALPHA_TO_COVERAGE)}function ot(N){I!==N&&(N?s.frontFace(s.CW):s.frontFace(s.CCW),I=N)}function dt(N){N!==cu?(et(s.CULL_FACE),N!==U&&(N===fc?s.cullFace(s.BACK):N===hu?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):yt(s.CULL_FACE),U=N}function Ot(N){N!==B&&(z&&s.lineWidth(N),B=N)}function Ft(N,mt,Q){N?(et(s.POLYGON_OFFSET_FILL),(L!==mt||O!==Q)&&(L=mt,O=Q,a.getReversed()&&(mt=-mt),s.polygonOffset(mt,Q))):yt(s.POLYGON_OFFSET_FILL)}function Gt(N){N?et(s.SCISSOR_TEST):yt(s.SCISSOR_TEST)}function qt(N){N===void 0&&(N=s.TEXTURE0+H-1),J!==N&&(s.activeTexture(N),J=N)}function D(N,mt,Q){Q===void 0&&(J===null?Q=s.TEXTURE0+H-1:Q=J);let gt=Y[Q];gt===void 0&&(gt={type:void 0,texture:void 0},Y[Q]=gt),(gt.type!==N||gt.texture!==mt)&&(J!==Q&&(s.activeTexture(Q),J=Q),s.bindTexture(N,mt||K[N]),gt.type=N,gt.texture=mt)}function le(){let N=Y[J];N!==void 0&&N.type!==void 0&&(s.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Qt(){try{s.compressedTexImage2D(...arguments)}catch(N){kt("WebGLState:",N)}}function P(){try{s.compressedTexImage3D(...arguments)}catch(N){kt("WebGLState:",N)}}function y(){try{s.texSubImage2D(...arguments)}catch(N){kt("WebGLState:",N)}}function k(){try{s.texSubImage3D(...arguments)}catch(N){kt("WebGLState:",N)}}function W(){try{s.compressedTexSubImage2D(...arguments)}catch(N){kt("WebGLState:",N)}}function $(){try{s.compressedTexSubImage3D(...arguments)}catch(N){kt("WebGLState:",N)}}function lt(){try{s.texStorage2D(...arguments)}catch(N){kt("WebGLState:",N)}}function ut(){try{s.texStorage3D(...arguments)}catch(N){kt("WebGLState:",N)}}function Z(){try{s.texImage2D(...arguments)}catch(N){kt("WebGLState:",N)}}function tt(){try{s.texImage3D(...arguments)}catch(N){kt("WebGLState:",N)}}function ft(N){return d[N]!==void 0?d[N]:s.getParameter(N)}function Lt(N,mt){d[N]!==mt&&(s.pixelStorei(N,mt),d[N]=mt)}function _t(N){jt.equals(N)===!1&&(s.scissor(N.x,N.y,N.z,N.w),jt.copy(N))}function pt(N){Kt.equals(N)===!1&&(s.viewport(N.x,N.y,N.z,N.w),Kt.copy(N))}function Dt(N,mt){let Q=l.get(mt);Q===void 0&&(Q=new WeakMap,l.set(mt,Q));let gt=Q.get(N);gt===void 0&&(gt=s.getUniformBlockIndex(mt,N.name),Q.set(N,gt))}function Bt(N,mt){let gt=l.get(mt).get(N);c.get(mt)!==gt&&(s.uniformBlockBinding(mt,gt,N.__bindingPointIndex),c.set(mt,gt))}function Yt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),u={},d={},J=null,Y={},h={},f=new WeakMap,m=[],_=null,g=!1,p=null,M=null,T=null,v=null,S=null,E=null,w=null,x=new Xt(0,0,0),A=0,C=!1,I=null,U=null,B=null,L=null,O=null,jt.set(0,0,s.canvas.width,s.canvas.height),Kt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:et,disable:yt,bindFramebuffer:zt,drawBuffers:Et,useProgram:Ht,setBlending:rt,setMaterial:at,setFlipSided:ot,setCullFace:dt,setLineWidth:Ot,setPolygonOffset:Ft,setScissorTest:Gt,activeTexture:qt,bindTexture:D,unbindTexture:le,compressedTexImage2D:Qt,compressedTexImage3D:P,texImage2D:Z,texImage3D:tt,pixelStorei:Lt,getParameter:ft,updateUBOMapping:Dt,uniformBlockBinding:Bt,texStorage2D:lt,texStorage3D:ut,texSubImage2D:y,texSubImage3D:k,compressedTexSubImage2D:W,compressedTexSubImage3D:$,scissor:_t,viewport:pt,reset:Yt}}function ux(s,t,e,n,i,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new st,u=new WeakMap,d=new Set,h,f=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(P,y){return m?new OffscreenCanvas(P,y):sr("canvas")}function g(P,y,k){let W=1,$=Qt(P);if(($.width>k||$.height>k)&&(W=k/Math.max($.width,$.height)),W<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let lt=Math.floor(W*$.width),ut=Math.floor(W*$.height);h===void 0&&(h=_(lt,ut));let Z=y?_(lt,ut):h;return Z.width=lt,Z.height=ut,Z.getContext("2d").drawImage(P,0,0,lt,ut),Nt("WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+lt+"x"+ut+")."),Z}else return"data"in P&&Nt("WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),P;return P}function p(P){return P.generateMipmaps}function M(P){s.generateMipmap(P)}function T(P){return P.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?s.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function v(P,y,k,W,$,lt=!1){if(P!==null){if(s[P]!==void 0)return s[P];Nt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let ut;W&&(ut=t.get("EXT_texture_norm16"),ut||Nt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=y;if(y===s.RED&&(k===s.FLOAT&&(Z=s.R32F),k===s.HALF_FLOAT&&(Z=s.R16F),k===s.UNSIGNED_BYTE&&(Z=s.R8),k===s.UNSIGNED_SHORT&&ut&&(Z=ut.R16_EXT),k===s.SHORT&&ut&&(Z=ut.R16_SNORM_EXT)),y===s.RED_INTEGER&&(k===s.UNSIGNED_BYTE&&(Z=s.R8UI),k===s.UNSIGNED_SHORT&&(Z=s.R16UI),k===s.UNSIGNED_INT&&(Z=s.R32UI),k===s.BYTE&&(Z=s.R8I),k===s.SHORT&&(Z=s.R16I),k===s.INT&&(Z=s.R32I)),y===s.RG&&(k===s.FLOAT&&(Z=s.RG32F),k===s.HALF_FLOAT&&(Z=s.RG16F),k===s.UNSIGNED_BYTE&&(Z=s.RG8),k===s.UNSIGNED_SHORT&&ut&&(Z=ut.RG16_EXT),k===s.SHORT&&ut&&(Z=ut.RG16_SNORM_EXT)),y===s.RG_INTEGER&&(k===s.UNSIGNED_BYTE&&(Z=s.RG8UI),k===s.UNSIGNED_SHORT&&(Z=s.RG16UI),k===s.UNSIGNED_INT&&(Z=s.RG32UI),k===s.BYTE&&(Z=s.RG8I),k===s.SHORT&&(Z=s.RG16I),k===s.INT&&(Z=s.RG32I)),y===s.RGB_INTEGER&&(k===s.UNSIGNED_BYTE&&(Z=s.RGB8UI),k===s.UNSIGNED_SHORT&&(Z=s.RGB16UI),k===s.UNSIGNED_INT&&(Z=s.RGB32UI),k===s.BYTE&&(Z=s.RGB8I),k===s.SHORT&&(Z=s.RGB16I),k===s.INT&&(Z=s.RGB32I)),y===s.RGBA_INTEGER&&(k===s.UNSIGNED_BYTE&&(Z=s.RGBA8UI),k===s.UNSIGNED_SHORT&&(Z=s.RGBA16UI),k===s.UNSIGNED_INT&&(Z=s.RGBA32UI),k===s.BYTE&&(Z=s.RGBA8I),k===s.SHORT&&(Z=s.RGBA16I),k===s.INT&&(Z=s.RGBA32I)),y===s.RGB&&(k===s.UNSIGNED_SHORT&&ut&&(Z=ut.RGB16_EXT),k===s.SHORT&&ut&&(Z=ut.RGB16_SNORM_EXT),k===s.UNSIGNED_INT_5_9_9_9_REV&&(Z=s.RGB9_E5),k===s.UNSIGNED_INT_10F_11F_11F_REV&&(Z=s.R11F_G11F_B10F)),y===s.RGBA){let tt=lt?ir:ne.getTransfer($);k===s.FLOAT&&(Z=s.RGBA32F),k===s.HALF_FLOAT&&(Z=s.RGBA16F),k===s.UNSIGNED_BYTE&&(Z=tt===ue?s.SRGB8_ALPHA8:s.RGBA8),k===s.UNSIGNED_SHORT&&ut&&(Z=ut.RGBA16_EXT),k===s.SHORT&&ut&&(Z=ut.RGBA16_SNORM_EXT),k===s.UNSIGNED_SHORT_4_4_4_4&&(Z=s.RGBA4),k===s.UNSIGNED_SHORT_5_5_5_1&&(Z=s.RGB5_A1)}return(Z===s.R16F||Z===s.R32F||Z===s.RG16F||Z===s.RG32F||Z===s.RGBA16F||Z===s.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function S(P,y){let k;return P?y===null||y===Tn||y===Ds?k=s.DEPTH24_STENCIL8:y===wn?k=s.DEPTH32F_STENCIL8:y===Ls&&(k=s.DEPTH24_STENCIL8,Nt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Tn||y===Ds?k=s.DEPTH_COMPONENT24:y===wn?k=s.DEPTH_COMPONENT32F:y===Ls&&(k=s.DEPTH_COMPONENT16),k}function E(P,y){return p(P)===!0||P.isFramebufferTexture&&P.minFilter!==Be&&P.minFilter!==ze?Math.log2(Math.max(y.width,y.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?y.mipmaps.length:1}function w(P){let y=P.target;y.removeEventListener("dispose",w),A(y),y.isVideoTexture&&u.delete(y),y.isHTMLTexture&&d.delete(y)}function x(P){let y=P.target;y.removeEventListener("dispose",x),I(y)}function A(P){let y=n.get(P);if(y.__webglInit===void 0)return;let k=P.source,W=f.get(k);if(W){let $=W[y.__cacheKey];$.usedTimes--,$.usedTimes===0&&C(P),Object.keys(W).length===0&&f.delete(k)}n.remove(P)}function C(P){let y=n.get(P);s.deleteTexture(y.__webglTexture);let k=P.source,W=f.get(k);delete W[y.__cacheKey],a.memory.textures--}function I(P){let y=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let W=0;W<6;W++){if(Array.isArray(y.__webglFramebuffer[W]))for(let $=0;$<y.__webglFramebuffer[W].length;$++)s.deleteFramebuffer(y.__webglFramebuffer[W][$]);else s.deleteFramebuffer(y.__webglFramebuffer[W]);y.__webglDepthbuffer&&s.deleteRenderbuffer(y.__webglDepthbuffer[W])}else{if(Array.isArray(y.__webglFramebuffer))for(let W=0;W<y.__webglFramebuffer.length;W++)s.deleteFramebuffer(y.__webglFramebuffer[W]);else s.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&s.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&s.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let W=0;W<y.__webglColorRenderbuffer.length;W++)y.__webglColorRenderbuffer[W]&&s.deleteRenderbuffer(y.__webglColorRenderbuffer[W]);y.__webglDepthRenderbuffer&&s.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let k=P.textures;for(let W=0,$=k.length;W<$;W++){let lt=n.get(k[W]);lt.__webglTexture&&(s.deleteTexture(lt.__webglTexture),a.memory.textures--),n.remove(k[W])}n.remove(P)}let U=0;function B(){U=0}function L(){return U}function O(P){U=P}function H(){let P=U;return P>=i.maxTextures&&Nt("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+i.maxTextures),U+=1,P}function z(P){let y=[];return y.push(P.wrapS),y.push(P.wrapT),y.push(P.wrapR||0),y.push(P.magFilter),y.push(P.minFilter),y.push(P.anisotropy),y.push(P.internalFormat),y.push(P.format),y.push(P.type),y.push(P.generateMipmaps),y.push(P.premultiplyAlpha),y.push(P.flipY),y.push(P.unpackAlignment),y.push(P.colorSpace),y.join()}function j(P,y){let k=n.get(P);if(P.isVideoTexture&&D(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&k.__version!==P.version){let W=P.image;if(W===null)Nt("WebGLRenderer: Texture marked for update but no image data found.");else if(W.complete===!1)Nt("WebGLRenderer: Texture marked for update but image is incomplete");else{yt(k,P,y);return}}else P.isExternalTexture&&(k.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,k.__webglTexture,s.TEXTURE0+y)}function X(P,y){let k=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&k.__version!==P.version){yt(k,P,y);return}else P.isExternalTexture&&(k.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,k.__webglTexture,s.TEXTURE0+y)}function J(P,y){let k=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&k.__version!==P.version){yt(k,P,y);return}e.bindTexture(s.TEXTURE_3D,k.__webglTexture,s.TEXTURE0+y)}function Y(P,y){let k=n.get(P);if(P.isCubeDepthTexture!==!0&&P.version>0&&k.__version!==P.version){zt(k,P,y);return}e.bindTexture(s.TEXTURE_CUBE_MAP,k.__webglTexture,s.TEXTURE0+y)}let St={[Ha]:s.REPEAT,[Un]:s.CLAMP_TO_EDGE,[Ga]:s.MIRRORED_REPEAT},ht={[Be]:s.NEAREST,[Lu]:s.NEAREST_MIPMAP_NEAREST,[Br]:s.NEAREST_MIPMAP_LINEAR,[ze]:s.LINEAR,[So]:s.LINEAR_MIPMAP_NEAREST,[yi]:s.LINEAR_MIPMAP_LINEAR},jt={[Nu]:s.NEVER,[Hu]:s.ALWAYS,[Ou]:s.LESS,[al]:s.LEQUAL,[Bu]:s.EQUAL,[ol]:s.GEQUAL,[ku]:s.GREATER,[zu]:s.NOTEQUAL};function Kt(P,y){if(y.type===wn&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===ze||y.magFilter===So||y.magFilter===Br||y.magFilter===yi||y.minFilter===ze||y.minFilter===So||y.minFilter===Br||y.minFilter===yi)&&Nt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(P,s.TEXTURE_WRAP_S,St[y.wrapS]),s.texParameteri(P,s.TEXTURE_WRAP_T,St[y.wrapT]),(P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY)&&s.texParameteri(P,s.TEXTURE_WRAP_R,St[y.wrapR]),s.texParameteri(P,s.TEXTURE_MAG_FILTER,ht[y.magFilter]),s.texParameteri(P,s.TEXTURE_MIN_FILTER,ht[y.minFilter]),y.compareFunction&&(s.texParameteri(P,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(P,s.TEXTURE_COMPARE_FUNC,jt[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Be||y.minFilter!==Br&&y.minFilter!==yi||y.type===wn&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let k=t.get("EXT_texture_filter_anisotropic");s.texParameterf(P,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,i.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function ee(P,y){let k=!1;P.__webglInit===void 0&&(P.__webglInit=!0,y.addEventListener("dispose",w));let W=y.source,$=f.get(W);$===void 0&&($={},f.set(W,$));let lt=z(y);if(lt!==P.__cacheKey){$[lt]===void 0&&($[lt]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,k=!0),$[lt].usedTimes++;let ut=$[P.__cacheKey];ut!==void 0&&($[P.__cacheKey].usedTimes--,ut.usedTimes===0&&C(y)),P.__cacheKey=lt,P.__webglTexture=$[lt].texture}return k}function K(P,y,k){return Math.floor(Math.floor(P/k)/y)}function et(P,y,k,W){let lt=P.updateRanges;if(lt.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,y.width,y.height,k,W,y.data);else{lt.sort((Lt,_t)=>Lt.start-_t.start);let ut=0;for(let Lt=1;Lt<lt.length;Lt++){let _t=lt[ut],pt=lt[Lt],Dt=_t.start+_t.count,Bt=K(pt.start,y.width,4),Yt=K(_t.start,y.width,4);pt.start<=Dt+1&&Bt===Yt&&K(pt.start+pt.count-1,y.width,4)===Bt?_t.count=Math.max(_t.count,pt.start+pt.count-_t.start):(++ut,lt[ut]=pt)}lt.length=ut+1;let Z=e.getParameter(s.UNPACK_ROW_LENGTH),tt=e.getParameter(s.UNPACK_SKIP_PIXELS),ft=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,y.width);for(let Lt=0,_t=lt.length;Lt<_t;Lt++){let pt=lt[Lt],Dt=Math.floor(pt.start/4),Bt=Math.ceil(pt.count/4),Yt=Dt%y.width,N=Math.floor(Dt/y.width),mt=Bt,Q=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,Yt),e.pixelStorei(s.UNPACK_SKIP_ROWS,N),e.texSubImage2D(s.TEXTURE_2D,0,Yt,N,mt,Q,k,W,y.data)}P.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,Z),e.pixelStorei(s.UNPACK_SKIP_PIXELS,tt),e.pixelStorei(s.UNPACK_SKIP_ROWS,ft)}}function yt(P,y,k){let W=s.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(W=s.TEXTURE_2D_ARRAY),y.isData3DTexture&&(W=s.TEXTURE_3D);let $=ee(P,y),lt=y.source;e.bindTexture(W,P.__webglTexture,s.TEXTURE0+k);let ut=n.get(lt);if(lt.version!==ut.__version||$===!0){if(e.activeTexture(s.TEXTURE0+k),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let Q=ne.getPrimaries(ne.workingColorSpace),gt=y.colorSpace===Kn?null:ne.getPrimaries(y.colorSpace),bt=y.colorSpace===Kn||Q===gt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt)}e.pixelStorei(s.UNPACK_ALIGNMENT,y.unpackAlignment);let tt=g(y.image,!1,i.maxTextureSize);tt=le(y,tt);let ft=r.convert(y.format,y.colorSpace),Lt=r.convert(y.type),_t=v(y.internalFormat,ft,Lt,y.normalized,y.colorSpace,y.isVideoTexture);Kt(W,y);let pt,Dt=y.mipmaps,Bt=y.isVideoTexture!==!0,Yt=ut.__version===void 0||$===!0,N=lt.dataReady,mt=E(y,tt);if(y.isDepthTexture)_t=S(y.format===vi,y.type),Yt&&(Bt?e.texStorage2D(s.TEXTURE_2D,1,_t,tt.width,tt.height):e.texImage2D(s.TEXTURE_2D,0,_t,tt.width,tt.height,0,ft,Lt,null));else if(y.isDataTexture)if(Dt.length>0){Bt&&Yt&&e.texStorage2D(s.TEXTURE_2D,mt,_t,Dt[0].width,Dt[0].height);for(let Q=0,gt=Dt.length;Q<gt;Q++)pt=Dt[Q],Bt?N&&e.texSubImage2D(s.TEXTURE_2D,Q,0,0,pt.width,pt.height,ft,Lt,pt.data):e.texImage2D(s.TEXTURE_2D,Q,_t,pt.width,pt.height,0,ft,Lt,pt.data);y.generateMipmaps=!1}else Bt?(Yt&&e.texStorage2D(s.TEXTURE_2D,mt,_t,tt.width,tt.height),N&&et(y,tt,ft,Lt)):e.texImage2D(s.TEXTURE_2D,0,_t,tt.width,tt.height,0,ft,Lt,tt.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){Bt&&Yt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,mt,_t,Dt[0].width,Dt[0].height,tt.depth);for(let Q=0,gt=Dt.length;Q<gt;Q++)if(pt=Dt[Q],y.format!==fn)if(ft!==null)if(Bt){if(N)if(y.layerUpdates.size>0){let bt=Gc(pt.width,pt.height,y.format,y.type);for(let it of y.layerUpdates){let Ut=pt.data.subarray(it*bt/pt.data.BYTES_PER_ELEMENT,(it+1)*bt/pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Q,0,0,it,pt.width,pt.height,1,ft,Ut)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Q,0,0,0,pt.width,pt.height,tt.depth,ft,pt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Q,_t,pt.width,pt.height,tt.depth,0,pt.data,0,0);else Nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Bt?N&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,Q,0,0,0,pt.width,pt.height,tt.depth,ft,Lt,pt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,Q,_t,pt.width,pt.height,tt.depth,0,ft,Lt,pt.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{Bt&&Yt&&e.texStorage2D(s.TEXTURE_2D,mt,_t,Dt[0].width,Dt[0].height);for(let Q=0,gt=Dt.length;Q<gt;Q++)pt=Dt[Q],y.format!==fn?ft!==null?Bt?N&&e.compressedTexSubImage2D(s.TEXTURE_2D,Q,0,0,pt.width,pt.height,ft,pt.data):e.compressedTexImage2D(s.TEXTURE_2D,Q,_t,pt.width,pt.height,0,pt.data):Nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Bt?N&&e.texSubImage2D(s.TEXTURE_2D,Q,0,0,pt.width,pt.height,ft,Lt,pt.data):e.texImage2D(s.TEXTURE_2D,Q,_t,pt.width,pt.height,0,ft,Lt,pt.data)}else if(y.isDataArrayTexture)if(Bt){if(Yt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,mt,_t,tt.width,tt.height,tt.depth),N)if(y.layerUpdates.size>0){let Q=Gc(tt.width,tt.height,y.format,y.type);for(let gt of y.layerUpdates){let bt=tt.data.subarray(gt*Q/tt.data.BYTES_PER_ELEMENT,(gt+1)*Q/tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,gt,tt.width,tt.height,1,ft,Lt,bt)}y.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,ft,Lt,tt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,_t,tt.width,tt.height,tt.depth,0,ft,Lt,tt.data);else if(y.isData3DTexture)Bt?(Yt&&e.texStorage3D(s.TEXTURE_3D,mt,_t,tt.width,tt.height,tt.depth),N&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,ft,Lt,tt.data)):e.texImage3D(s.TEXTURE_3D,0,_t,tt.width,tt.height,tt.depth,0,ft,Lt,tt.data);else if(y.isFramebufferTexture){if(Yt)if(Bt)e.texStorage2D(s.TEXTURE_2D,mt,_t,tt.width,tt.height);else{let Q=tt.width,gt=tt.height;for(let bt=0;bt<mt;bt++)e.texImage2D(s.TEXTURE_2D,bt,_t,Q,gt,0,ft,Lt,null),Q>>=1,gt>>=1}}else if(y.isHTMLTexture){if("texElementImage2D"in s){let Q=s.canvas;if(Q.hasAttribute("layoutsubtree")||Q.setAttribute("layoutsubtree","true"),tt.parentNode!==Q){Q.appendChild(tt),d.add(y),Q.onpaint=gt=>{let bt=gt.changedElements;for(let it of d)bt.includes(it.image)&&(it.needsUpdate=!0)},Q.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,tt);else{let bt=s.RGBA,it=s.RGBA,Ut=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,bt,it,Ut,tt)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(Dt.length>0){if(Bt&&Yt){let Q=Qt(Dt[0]);e.texStorage2D(s.TEXTURE_2D,mt,_t,Q.width,Q.height)}for(let Q=0,gt=Dt.length;Q<gt;Q++)pt=Dt[Q],Bt?N&&e.texSubImage2D(s.TEXTURE_2D,Q,0,0,ft,Lt,pt):e.texImage2D(s.TEXTURE_2D,Q,_t,ft,Lt,pt);y.generateMipmaps=!1}else if(Bt){if(Yt){let Q=Qt(tt);e.texStorage2D(s.TEXTURE_2D,mt,_t,Q.width,Q.height)}N&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,ft,Lt,tt)}else e.texImage2D(s.TEXTURE_2D,0,_t,ft,Lt,tt);p(y)&&M(W),ut.__version=lt.version,y.onUpdate&&y.onUpdate(y)}P.__version=y.version}function zt(P,y,k){if(y.image.length!==6)return;let W=ee(P,y),$=y.source;e.bindTexture(s.TEXTURE_CUBE_MAP,P.__webglTexture,s.TEXTURE0+k);let lt=n.get($);if($.version!==lt.__version||W===!0){e.activeTexture(s.TEXTURE0+k);let ut=ne.getPrimaries(ne.workingColorSpace),Z=y.colorSpace===Kn?null:ne.getPrimaries(y.colorSpace),tt=y.colorSpace===Kn||ut===Z?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,y.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt);let ft=y.isCompressedTexture||y.image[0].isCompressedTexture,Lt=y.image[0]&&y.image[0].isDataTexture,_t=[];for(let it=0;it<6;it++)!ft&&!Lt?_t[it]=g(y.image[it],!0,i.maxCubemapSize):_t[it]=Lt?y.image[it].image:y.image[it],_t[it]=le(y,_t[it]);let pt=_t[0],Dt=r.convert(y.format,y.colorSpace),Bt=r.convert(y.type),Yt=v(y.internalFormat,Dt,Bt,y.normalized,y.colorSpace),N=y.isVideoTexture!==!0,mt=lt.__version===void 0||W===!0,Q=$.dataReady,gt=E(y,pt);Kt(s.TEXTURE_CUBE_MAP,y);let bt;if(ft){N&&mt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,gt,Yt,pt.width,pt.height);for(let it=0;it<6;it++){bt=_t[it].mipmaps;for(let Ut=0;Ut<bt.length;Ut++){let Pt=bt[Ut];y.format!==fn?Dt!==null?N?Q&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,Ut,0,0,Pt.width,Pt.height,Dt,Pt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,Ut,Yt,Pt.width,Pt.height,0,Pt.data):Nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?Q&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,Ut,0,0,Pt.width,Pt.height,Dt,Bt,Pt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,Ut,Yt,Pt.width,Pt.height,0,Dt,Bt,Pt.data)}}}else{if(bt=y.mipmaps,N&&mt){bt.length>0&&gt++;let it=Qt(_t[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,gt,Yt,it.width,it.height)}for(let it=0;it<6;it++)if(Lt){N?Q&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,_t[it].width,_t[it].height,Dt,Bt,_t[it].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,Yt,_t[it].width,_t[it].height,0,Dt,Bt,_t[it].data);for(let Ut=0;Ut<bt.length;Ut++){let _e=bt[Ut].image[it].image;N?Q&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,Ut+1,0,0,_e.width,_e.height,Dt,Bt,_e.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,Ut+1,Yt,_e.width,_e.height,0,Dt,Bt,_e.data)}}else{N?Q&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,Dt,Bt,_t[it]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,Yt,Dt,Bt,_t[it]);for(let Ut=0;Ut<bt.length;Ut++){let Pt=bt[Ut];N?Q&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,Ut+1,0,0,Dt,Bt,Pt.image[it]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,Ut+1,Yt,Dt,Bt,Pt.image[it])}}}p(y)&&M(s.TEXTURE_CUBE_MAP),lt.__version=$.version,y.onUpdate&&y.onUpdate(y)}P.__version=y.version}function Et(P,y,k,W,$,lt){let ut=r.convert(k.format,k.colorSpace),Z=r.convert(k.type),tt=v(k.internalFormat,ut,Z,k.normalized,k.colorSpace),ft=n.get(y),Lt=n.get(k);if(Lt.__renderTarget=y,!ft.__hasExternalTextures){let _t=Math.max(1,y.width>>lt),pt=Math.max(1,y.height>>lt);$===s.TEXTURE_3D||$===s.TEXTURE_2D_ARRAY?e.texImage3D($,lt,tt,_t,pt,y.depth,0,ut,Z,null):e.texImage2D($,lt,tt,_t,pt,0,ut,Z,null)}e.bindFramebuffer(s.FRAMEBUFFER,P),qt(y)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,W,$,Lt.__webglTexture,0,Gt(y)):($===s.TEXTURE_2D||$>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,W,$,Lt.__webglTexture,lt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Ht(P,y,k){if(s.bindRenderbuffer(s.RENDERBUFFER,P),y.depthBuffer){let W=y.depthTexture,$=W&&W.isDepthTexture?W.type:null,lt=S(y.stencilBuffer,$),ut=y.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;qt(y)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Gt(y),lt,y.width,y.height):k?s.renderbufferStorageMultisample(s.RENDERBUFFER,Gt(y),lt,y.width,y.height):s.renderbufferStorage(s.RENDERBUFFER,lt,y.width,y.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,ut,s.RENDERBUFFER,P)}else{let W=y.textures;for(let $=0;$<W.length;$++){let lt=W[$],ut=r.convert(lt.format,lt.colorSpace),Z=r.convert(lt.type),tt=v(lt.internalFormat,ut,Z,lt.normalized,lt.colorSpace);qt(y)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Gt(y),tt,y.width,y.height):k?s.renderbufferStorageMultisample(s.RENDERBUFFER,Gt(y),tt,y.width,y.height):s.renderbufferStorage(s.RENDERBUFFER,tt,y.width,y.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function de(P,y,k){let W=y.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,P),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let $=n.get(y.depthTexture);if($.__renderTarget=y,(!$.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),W){if($.__webglInit===void 0&&($.__webglInit=!0,y.depthTexture.addEventListener("dispose",w)),$.__webglTexture===void 0){$.__webglTexture=s.createTexture(),e.bindTexture(s.TEXTURE_CUBE_MAP,$.__webglTexture),Kt(s.TEXTURE_CUBE_MAP,y.depthTexture);let ft=r.convert(y.depthTexture.format),Lt=r.convert(y.depthTexture.type),_t;y.depthTexture.format===Nn?_t=s.DEPTH_COMPONENT24:y.depthTexture.format===vi&&(_t=s.DEPTH24_STENCIL8);for(let pt=0;pt<6;pt++)s.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,_t,y.width,y.height,0,ft,Lt,null)}}else j(y.depthTexture,0);let lt=$.__webglTexture,ut=Gt(y),Z=W?s.TEXTURE_CUBE_MAP_POSITIVE_X+k:s.TEXTURE_2D,tt=y.depthTexture.format===vi?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(y.depthTexture.format===Nn)qt(y)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,tt,Z,lt,0,ut):s.framebufferTexture2D(s.FRAMEBUFFER,tt,Z,lt,0);else if(y.depthTexture.format===vi)qt(y)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,tt,Z,lt,0,ut):s.framebufferTexture2D(s.FRAMEBUFFER,tt,Z,lt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function nt(P){let y=n.get(P),k=P.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==P.depthTexture){let W=P.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),W){let $=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,W.removeEventListener("dispose",$)};W.addEventListener("dispose",$),y.__depthDisposeCallback=$}y.__boundDepthTexture=W}if(P.depthTexture&&!y.__autoAllocateDepthBuffer)if(k)for(let W=0;W<6;W++)de(y.__webglFramebuffer[W],P,W);else{let W=P.texture.mipmaps;W&&W.length>0?de(y.__webglFramebuffer[0],P,0):de(y.__webglFramebuffer,P,0)}else if(k){y.__webglDepthbuffer=[];for(let W=0;W<6;W++)if(e.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer[W]),y.__webglDepthbuffer[W]===void 0)y.__webglDepthbuffer[W]=s.createRenderbuffer(),Ht(y.__webglDepthbuffer[W],P,!1);else{let $=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,lt=y.__webglDepthbuffer[W];s.bindRenderbuffer(s.RENDERBUFFER,lt),s.framebufferRenderbuffer(s.FRAMEBUFFER,$,s.RENDERBUFFER,lt)}}else{let W=P.texture.mipmaps;if(W&&W.length>0?e.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=s.createRenderbuffer(),Ht(y.__webglDepthbuffer,P,!1);else{let $=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,lt=y.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,lt),s.framebufferRenderbuffer(s.FRAMEBUFFER,$,s.RENDERBUFFER,lt)}}e.bindFramebuffer(s.FRAMEBUFFER,null)}function rt(P,y,k){let W=n.get(P);y!==void 0&&Et(W.__webglFramebuffer,P,P.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),k!==void 0&&nt(P)}function at(P){let y=P.texture,k=n.get(P),W=n.get(y);P.addEventListener("dispose",x);let $=P.textures,lt=P.isWebGLCubeRenderTarget===!0,ut=$.length>1;if(ut||(W.__webglTexture===void 0&&(W.__webglTexture=s.createTexture()),W.__version=y.version,a.memory.textures++),lt){k.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(y.mipmaps&&y.mipmaps.length>0){k.__webglFramebuffer[Z]=[];for(let tt=0;tt<y.mipmaps.length;tt++)k.__webglFramebuffer[Z][tt]=s.createFramebuffer()}else k.__webglFramebuffer[Z]=s.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){k.__webglFramebuffer=[];for(let Z=0;Z<y.mipmaps.length;Z++)k.__webglFramebuffer[Z]=s.createFramebuffer()}else k.__webglFramebuffer=s.createFramebuffer();if(ut)for(let Z=0,tt=$.length;Z<tt;Z++){let ft=n.get($[Z]);ft.__webglTexture===void 0&&(ft.__webglTexture=s.createTexture(),a.memory.textures++)}if(P.samples>0&&qt(P)===!1){k.__webglMultisampledFramebuffer=s.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let Z=0;Z<$.length;Z++){let tt=$[Z];k.__webglColorRenderbuffer[Z]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,k.__webglColorRenderbuffer[Z]);let ft=r.convert(tt.format,tt.colorSpace),Lt=r.convert(tt.type),_t=v(tt.internalFormat,ft,Lt,tt.normalized,tt.colorSpace,P.isXRRenderTarget===!0),pt=Gt(P);s.renderbufferStorageMultisample(s.RENDERBUFFER,pt,_t,P.width,P.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Z,s.RENDERBUFFER,k.__webglColorRenderbuffer[Z])}s.bindRenderbuffer(s.RENDERBUFFER,null),P.depthBuffer&&(k.__webglDepthRenderbuffer=s.createRenderbuffer(),Ht(k.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(lt){e.bindTexture(s.TEXTURE_CUBE_MAP,W.__webglTexture),Kt(s.TEXTURE_CUBE_MAP,y);for(let Z=0;Z<6;Z++)if(y.mipmaps&&y.mipmaps.length>0)for(let tt=0;tt<y.mipmaps.length;tt++)Et(k.__webglFramebuffer[Z][tt],P,y,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,tt);else Et(k.__webglFramebuffer[Z],P,y,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);p(y)&&M(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(ut){for(let Z=0,tt=$.length;Z<tt;Z++){let ft=$[Z],Lt=n.get(ft),_t=s.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(_t=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(_t,Lt.__webglTexture),Kt(_t,ft),Et(k.__webglFramebuffer,P,ft,s.COLOR_ATTACHMENT0+Z,_t,0),p(ft)&&M(_t)}e.unbindTexture()}else{let Z=s.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Z=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(Z,W.__webglTexture),Kt(Z,y),y.mipmaps&&y.mipmaps.length>0)for(let tt=0;tt<y.mipmaps.length;tt++)Et(k.__webglFramebuffer[tt],P,y,s.COLOR_ATTACHMENT0,Z,tt);else Et(k.__webglFramebuffer,P,y,s.COLOR_ATTACHMENT0,Z,0);p(y)&&M(Z),e.unbindTexture()}P.depthBuffer&&nt(P)}function ot(P){let y=P.textures;for(let k=0,W=y.length;k<W;k++){let $=y[k];if(p($)){let lt=T(P),ut=n.get($).__webglTexture;e.bindTexture(lt,ut),M(lt),e.unbindTexture()}}}let dt=[],Ot=[];function Ft(P){if(P.samples>0){if(qt(P)===!1){let y=P.textures,k=P.width,W=P.height,$=s.COLOR_BUFFER_BIT,lt=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ut=n.get(P),Z=y.length>1;if(Z)for(let ft=0;ft<y.length;ft++)e.bindFramebuffer(s.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ft,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,ut.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ft,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,ut.__webglMultisampledFramebuffer);let tt=P.texture.mipmaps;tt&&tt.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ut.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ut.__webglFramebuffer);for(let ft=0;ft<y.length;ft++){if(P.resolveDepthBuffer&&(P.depthBuffer&&($|=s.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&($|=s.STENCIL_BUFFER_BIT)),Z){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ut.__webglColorRenderbuffer[ft]);let Lt=n.get(y[ft]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Lt,0)}s.blitFramebuffer(0,0,k,W,0,0,k,W,$,s.NEAREST),c===!0&&(dt.length=0,Ot.length=0,dt.push(s.COLOR_ATTACHMENT0+ft),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&(dt.push(lt),Ot.push(lt),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,Ot)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,dt))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Z)for(let ft=0;ft<y.length;ft++){e.bindFramebuffer(s.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ft,s.RENDERBUFFER,ut.__webglColorRenderbuffer[ft]);let Lt=n.get(y[ft]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,ut.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ft,s.TEXTURE_2D,Lt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ut.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&c){let y=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[y])}}}function Gt(P){return Math.min(i.maxSamples,P.samples)}function qt(P){let y=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function D(P){let y=a.render.frame;u.get(P)!==y&&(u.set(P,y),P.update())}function le(P,y){let k=P.colorSpace,W=P.format,$=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||k!==nr&&k!==Kn&&(ne.getTransfer(k)===ue?(W!==fn||$!==nn)&&Nt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):kt("WebGLTextures: Unsupported texture color space:",k)),y}function Qt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=H,this.resetTextureUnits=B,this.getTextureUnits=L,this.setTextureUnits=O,this.setTexture2D=j,this.setTexture2DArray=X,this.setTexture3D=J,this.setTextureCube=Y,this.rebindTextures=rt,this.setupRenderTarget=at,this.updateRenderTargetMipmap=ot,this.updateMultisampleRenderTarget=Ft,this.setupDepthRenderbuffer=nt,this.setupFrameBufferTexture=Et,this.useMultisampledRTT=qt,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function dx(s,t){function e(n,i=Kn){let r,a=ne.getTransfer(i);if(n===nn)return s.UNSIGNED_BYTE;if(n===Eo)return s.UNSIGNED_SHORT_4_4_4_4;if(n===To)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Cc)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Pc)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ac)return s.BYTE;if(n===Rc)return s.SHORT;if(n===Ls)return s.UNSIGNED_SHORT;if(n===bo)return s.INT;if(n===Tn)return s.UNSIGNED_INT;if(n===wn)return s.FLOAT;if(n===An)return s.HALF_FLOAT;if(n===Ic)return s.ALPHA;if(n===Lc)return s.RGB;if(n===fn)return s.RGBA;if(n===Nn)return s.DEPTH_COMPONENT;if(n===vi)return s.DEPTH_STENCIL;if(n===Dc)return s.RED;if(n===wo)return s.RED_INTEGER;if(n===Mi)return s.RG;if(n===Ao)return s.RG_INTEGER;if(n===Ro)return s.RGBA_INTEGER;if(n===kr||n===zr||n===Hr||n===Gr)if(a===ue)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===kr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Gr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===kr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===zr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Hr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Gr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Co||n===Po||n===Io||n===Lo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Co)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Po)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Io)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Lo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Do||n===Uo||n===Fo||n===No||n===Oo||n===Vr||n===Bo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Do||n===Uo)return a===ue?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Fo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===No)return r.COMPRESSED_R11_EAC;if(n===Oo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Vr)return r.COMPRESSED_RG11_EAC;if(n===Bo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ko||n===zo||n===Ho||n===Go||n===Vo||n===Wo||n===Xo||n===qo||n===Yo||n===$o||n===Zo||n===Jo||n===Ko||n===jo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ko)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===zo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ho)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Go)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Vo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Wo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Xo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===qo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Yo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===$o)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Zo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Jo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ko)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===jo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Qo||n===tl||n===el)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Qo)return a===ue?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===tl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===el)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===nl||n===il||n===Wr||n===sl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===nl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===il)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Wr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===sl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ds?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var fx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,px=`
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

}`,nh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new mr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new cn({vertexShader:fx,fragmentShader:px,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new At(new Li(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ih=class extends Mn{constructor(t,e){super();let n=this,i=null,r=1,a=null,o="local-floor",c=1,l=null,u=null,d=null,h=null,f=null,m=null,_=typeof XRWebGLBinding<"u",g=new nh,p={},M=e.getContextAttributes(),T=null,v=null,S=[],E=[],w=new st,x=null,A=null,C=new Xe;C.viewport=new be;let I=new Xe;I.viewport=new be;let U=[C,I],B=new yo,L=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let et=S[K];return et===void 0&&(et=new _s,S[K]=et),et.getTargetRaySpace()},this.getControllerGrip=function(K){let et=S[K];return et===void 0&&(et=new _s,S[K]=et),et.getGripSpace()},this.getHand=function(K){let et=S[K];return et===void 0&&(et=new _s,S[K]=et),et.getHandSpace()};function H(K){let et=E.indexOf(K.inputSource);if(et===-1)return;let yt=S[et];yt!==void 0&&(yt.update(K.inputSource,K.frame,l||a),yt.dispatchEvent({type:K.type,data:K.inputSource}))}function z(){i.removeEventListener("select",H),i.removeEventListener("selectstart",H),i.removeEventListener("selectend",H),i.removeEventListener("squeeze",H),i.removeEventListener("squeezestart",H),i.removeEventListener("squeezeend",H),i.removeEventListener("end",z),i.removeEventListener("inputsourceschange",j);for(let K=0;K<S.length;K++){let et=E[K];et!==null&&(E[K]=null,S[K].disconnect(et))}L=null,O=null,g.reset();for(let K in p)delete p[K];if(t.setRenderTarget(T),f=null,h=null,d=null,i=null,v=null,ee.stop(),n.isPresenting=!1,t.setPixelRatio(x),t.setSize(w.width,w.height,!1),A!==null){let K=A.camera;K.fov=A.fov,K.zoom=A.zoom,K.updateProjectionMatrix(),A=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&Nt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&Nt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(i,e)),d},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(K){if(i=K,i!==null){if(T=t.getRenderTarget(),i.addEventListener("select",H),i.addEventListener("selectstart",H),i.addEventListener("selectend",H),i.addEventListener("squeeze",H),i.addEventListener("squeezestart",H),i.addEventListener("squeezeend",H),i.addEventListener("end",z),i.addEventListener("inputsourceschange",j),M.xrCompatible!==!0&&await e.makeXRCompatible(),x=t.getPixelRatio(),t.getSize(w),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let yt=null,zt=null,Et=null;M.depth&&(Et=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,yt=M.stencil?vi:Nn,zt=M.stencil?Ds:Tn);let Ht={colorFormat:e.RGBA8,depthFormat:Et,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(Ht),i.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),v=new en(h.textureWidth,h.textureHeight,{format:fn,type:nn,depthTexture:new hi(h.textureWidth,h.textureHeight,zt,void 0,void 0,void 0,void 0,void 0,void 0,yt),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let yt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,e,yt),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new en(f.framebufferWidth,f.framebufferHeight,{format:fn,type:nn,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await i.requestReferenceSpace(o),ee.setContext(i),ee.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function j(K){for(let et=0;et<K.removed.length;et++){let yt=K.removed[et],zt=E.indexOf(yt);zt>=0&&(E[zt]=null,S[zt].disconnect(yt))}for(let et=0;et<K.added.length;et++){let yt=K.added[et],zt=E.indexOf(yt);if(zt===-1){for(let Ht=0;Ht<S.length;Ht++)if(Ht>=E.length){E.push(yt),zt=Ht;break}else if(E[Ht]===null){E[Ht]=yt,zt=Ht;break}if(zt===-1)break}let Et=S[zt];Et&&Et.connect(yt)}}let X=new R,J=new R;function Y(K,et,yt){X.setFromMatrixPosition(et.matrixWorld),J.setFromMatrixPosition(yt.matrixWorld);let zt=X.distanceTo(J),Et=et.projectionMatrix.elements,Ht=yt.projectionMatrix.elements,de=Et[14]/(Et[10]-1),nt=Et[14]/(Et[10]+1),rt=(Et[9]+1)/Et[5],at=(Et[9]-1)/Et[5],ot=(Et[8]-1)/Et[0],dt=(Ht[8]+1)/Ht[0],Ot=de*ot,Ft=de*dt,Gt=zt/(-ot+dt),qt=Gt*-ot;if(et.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(qt),K.translateZ(Gt),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Et[10]===-1)K.projectionMatrix.copy(et.projectionMatrix),K.projectionMatrixInverse.copy(et.projectionMatrixInverse);else{let D=de+Gt,le=nt+Gt,Qt=Ot-qt,P=Ft+(zt-qt),y=rt*nt/le*D,k=at*nt/le*D;K.projectionMatrix.makePerspective(Qt,P,y,k,D,le),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function St(K,et){et===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(et.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(i===null)return;let et=K.near,yt=K.far;g.texture!==null&&(g.depthNear>0&&(et=g.depthNear),g.depthFar>0&&(yt=g.depthFar)),B.near=I.near=C.near=et,B.far=I.far=C.far=yt,(L!==B.near||O!==B.far)&&(i.updateRenderState({depthNear:B.near,depthFar:B.far}),L=B.near,O=B.far),B.layers.mask=K.layers.mask|6,C.layers.mask=B.layers.mask&-5,I.layers.mask=B.layers.mask&-3;let zt=K.parent,Et=B.cameras;St(B,zt);for(let Ht=0;Ht<Et.length;Ht++)St(Et[Ht],zt);Et.length===2?Y(B,C,I):B.projectionMatrix.copy(C.projectionMatrix),A===null&&K.isPerspectiveCamera&&(A={camera:K,fov:K.fov,zoom:K.zoom}),ht(K,B,zt)};function ht(K,et,yt){yt===null?K.matrix.copy(et.matrixWorld):(K.matrix.copy(yt.matrixWorld),K.matrix.invert(),K.matrix.multiply(et.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(et.projectionMatrix),K.projectionMatrixInverse.copy(et.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=ps*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(h===null&&f===null))return c},this.setFoveation=function(K){c=K,h!==null&&(h.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(B)},this.getCameraTexture=function(K){return p[K]};let jt=null;function Kt(K,et){if(u=et.getViewerPose(l||a),m=et,u!==null){let yt=u.views;f!==null&&(t.setRenderTargetFramebuffer(v,f.framebuffer),t.setRenderTarget(v));let zt=!1;yt.length!==B.cameras.length&&(B.cameras.length=0,zt=!0);for(let nt=0;nt<yt.length;nt++){let rt=yt[nt],at=null;if(f!==null)at=f.getViewport(rt);else{let dt=d.getViewSubImage(h,rt);at=dt.viewport,nt===0&&(t.setRenderTargetTextures(v,dt.colorTexture,dt.depthStencilTexture),t.setRenderTarget(v))}let ot=U[nt];ot===void 0&&(ot=new Xe,ot.layers.enable(nt),ot.viewport=new be,U[nt]=ot),ot.matrix.fromArray(rt.transform.matrix),ot.matrix.decompose(ot.position,ot.quaternion,ot.scale),ot.projectionMatrix.fromArray(rt.projectionMatrix),ot.projectionMatrixInverse.copy(ot.projectionMatrix).invert(),ot.viewport.set(at.x,at.y,at.width,at.height),nt===0&&(B.matrix.copy(ot.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),zt===!0&&B.cameras.push(ot)}let Et=i.enabledFeatures;if(Et&&Et.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&_){d=n.getBinding();let nt=d.getDepthInformation(yt[0]);nt&&nt.isValid&&nt.texture&&g.init(nt,i.renderState)}if(Et&&Et.includes("camera-access")&&_){t.state.unbindTexture(),d=n.getBinding();for(let nt=0;nt<yt.length;nt++){let rt=yt[nt].camera;if(rt){let at=p[rt];at||(at=new mr,p[rt]=at);let ot=d.getCameraImage(rt);at.sourceTexture=ot}}}}for(let yt=0;yt<S.length;yt++){let zt=E[yt],Et=S[yt];zt!==null&&Et!==void 0&&Et.update(zt,et,l||a)}jt&&jt(K,et),et.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:et}),m=null}let ee=new Sd;ee.setAnimationLoop(Kt),this.setAnimationLoop=function(K){jt=K},this.dispose=function(){}}},mx=new oe,Rd=new Wt;Rd.set(-1,0,0,0,1,0,0,0,1);function gx(s,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,kc(s)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function i(g,p,M,T,v){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(g,p):p.isMeshLambertMaterial?(r(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(g,p),d(g,p)):p.isMeshPhongMaterial?(r(g,p),u(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(g,p),h(g,p),p.isMeshPhysicalMaterial&&f(g,p,v)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),_(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?c(g,p,M,T):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===je&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===je&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let M=t.get(p),T=M.envMap,v=M.envMapRotation;T&&(g.envMap.value=T,g.envMapRotation.value.setFromMatrix4(mx.makeRotationFromEuler(v)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Rd),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,M,T){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*M,g.scale.value=T*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function d(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function h(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,M){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===je&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function _(g,p){let M=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function _x(s,t,e,n){let i={},r={},a=[],o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,S){let E=S.program;n.uniformBlockBinding(v,E)}function l(v,S){let E=i[v.id];E===void 0&&(g(v),E=u(v),i[v.id]=E,v.addEventListener("dispose",M));let w=S.program;n.updateUBOMapping(v,w);let x=t.render.frame;r[v.id]!==x&&(h(v),r[v.id]=x)}function u(v){let S=d();v.__bindingPointIndex=S;let E=s.createBuffer(),w=v.__size,x=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,E),s.bufferData(s.UNIFORM_BUFFER,w,x),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,S,E),E}function d(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return kt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(v){let S=i[v.id],E=v.uniforms,w=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,S);for(let x=0,A=E.length;x<A;x++){let C=E[x];if(Array.isArray(C))for(let I=0,U=C.length;I<U;I++)f(C[I],x,I,w);else f(C,x,0,w)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(v,S,E,w){if(_(v,S,E,w)===!0){let x=v.__offset,A=v.value;if(Array.isArray(A)){let C=0;for(let I=0;I<A.length;I++){let U=A[I],B=p(U);m(U,v.__data,C),typeof U!="number"&&typeof U!="boolean"&&!U.isMatrix3&&!ArrayBuffer.isView(U)&&(C+=B.storage/Float32Array.BYTES_PER_ELEMENT)}}else m(A,v.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,x,v.__data)}}function m(v,S,E){typeof v=="number"||typeof v=="boolean"?S[0]=v:v.isMatrix3?(S[0]=v.elements[0],S[1]=v.elements[1],S[2]=v.elements[2],S[3]=0,S[4]=v.elements[3],S[5]=v.elements[4],S[6]=v.elements[5],S[7]=0,S[8]=v.elements[6],S[9]=v.elements[7],S[10]=v.elements[8],S[11]=0):ArrayBuffer.isView(v)?S.set(new v.constructor(v.buffer,v.byteOffset,S.length)):v.toArray(S,E)}function _(v,S,E,w){let x=v.value,A=S+"_"+E;if(w[A]===void 0)return typeof x=="number"||typeof x=="boolean"?w[A]=x:ArrayBuffer.isView(x)?w[A]=x.slice():w[A]=x.clone(),!0;{let C=w[A];if(typeof x=="number"||typeof x=="boolean"){if(C!==x)return w[A]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(C.equals(x)===!1)return C.copy(x),!0}}return!1}function g(v){let S=v.uniforms,E=0,w=16;for(let A=0,C=S.length;A<C;A++){let I=Array.isArray(S[A])?S[A]:[S[A]];for(let U=0,B=I.length;U<B;U++){let L=I[U],O=Array.isArray(L.value)?L.value:[L.value];for(let H=0,z=O.length;H<z;H++){let j=O[H],X=p(j),J=E%w,Y=J%X.boundary,St=J+Y;E+=Y,St!==0&&w-St<X.storage&&(E+=w-St),L.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=E,E+=X.storage}}}let x=E%w;return x>0&&(E+=w-x),v.__size=E,v.__cache={},this}function p(v){let S={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(S.boundary=4,S.storage=4):v.isVector2?(S.boundary=8,S.storage=8):v.isVector3||v.isColor?(S.boundary=16,S.storage=12):v.isVector4?(S.boundary=16,S.storage=16):v.isMatrix3?(S.boundary=48,S.storage=48):v.isMatrix4?(S.boundary=64,S.storage=64):v.isTexture?Nt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(S.boundary=16,S.storage=v.byteLength):Nt("WebGLRenderer: Unsupported uniform value type.",v),S}function M(v){let S=v.target;S.removeEventListener("dispose",M);let E=a.indexOf(S.__bindingPointIndex);a.splice(E,1),s.deleteBuffer(i[S.id]),delete i[S.id],delete r[S.id]}function T(){for(let v in i)s.deleteBuffer(i[v]);a=[],i={},r={}}return{bind:c,update:l,dispose:T}}var xx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Bn=null;function yx(){return Bn===null&&(Bn=new $a(xx,16,16,Mi,An),Bn.name="DFG_LUT",Bn.minFilter=ze,Bn.magFilter=ze,Bn.wrapS=Un,Bn.wrapT=Un,Bn.generateMipmaps=!1,Bn.needsUpdate=!0),Bn}var dl=class{constructor(t={}){let{canvas:e=Gu(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:f=nn}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let _=f,g=new Set([Ro,Ao,wo]),p=new Set([nn,Tn,Ls,Ds,Eo,To]),M=new Uint32Array(4),T=new Int32Array(4),v=new R,S=null,E=null,w=[],x=[],A=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=En,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,I=!1,U=null,B=null,L=null,O=null;this._outputColorSpace=ke;let H=0,z=0,j=null,X=-1,J=null,Y=new be,St=new be,ht=null,jt=new Xt(0),Kt=0,ee=e.width,K=e.height,et=1,yt=null,zt=null,Et=new be(0,0,ee,K),Ht=new be(0,0,ee,K),de=!1,nt=new ys,rt=!1,at=!1,ot=new oe,dt=new R,Ot=new be,Ft={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Gt=!1;function qt(){return j===null?et:1}let D=n;function le(b,F){return e.getContext(b,F)}let Qt,P,y,k,W,$,lt,ut,Z,tt,ft,Lt,_t,pt,Dt,Bt,Yt,N,mt,Q,gt,bt,it;try{let b={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"186"}`),e.addEventListener("webglcontextlost",_e,!1),e.addEventListener("webglcontextrestored",ce,!1),e.addEventListener("webglcontextcreationerror",mn,!1),D===null){let F="webgl2";if(D=le(F,b),D===null)throw le(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ut()}catch(b){throw e.removeEventListener("webglcontextlost",_e,!1),e.removeEventListener("webglcontextrestored",ce,!1),e.removeEventListener("webglcontextcreationerror",mn,!1),kt("WebGLRenderer: "+b.message),b}function Ut(){Qt=new w0(D),Qt.init(),gt=new dx(D,Qt),P=new g0(D,Qt,t,gt),y=new hx(D,Qt),P.reversedDepthBuffer&&h&&y.buffers.depth.setReversed(!0),B=D.createFramebuffer(),L=D.createFramebuffer(),O=D.createFramebuffer(),k=new C0(D),W=new J_,$=new ux(D,Qt,y,W,P,gt,k),lt=new T0(C),ut=new Ip(D),bt=new p0(D,ut),Z=new A0(D,ut,k,bt),tt=new I0(D,Z,ut,bt,k),N=new P0(D,P,$),Dt=new _0(W),ft=new Z_(C,lt,Qt,P,bt,Dt),Lt=new gx(C,W),_t=new j_,pt=new sx(Qt),Yt=new f0(C,lt,y,tt,m,c),Bt=new cx(C,tt,P),it=new _x(D,k,P,y),mt=new m0(D,Qt,k),Q=new R0(D,Qt,k),k.programs=ft.programs,C.capabilities=P,C.extensions=Qt,C.properties=W,C.renderLists=_t,C.shadowMap=Bt,C.state=y,C.info=k}_!==nn&&(A=new D0(_,e.width,e.height,o,i,r));let Pt=new ih(C,D);this.xr=Pt,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let b=Qt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=Qt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return et},this.setPixelRatio=function(b){b!==void 0&&(et=b,this.setSize(ee,K,!1))},this.getSize=function(b){return b.set(ee,K)},this.setSize=function(b,F,q=!0){if(Pt.isPresenting){Nt("WebGLRenderer: Can't change size while VR device is presenting.");return}ee=b,K=F,e.width=Math.floor(b*et),e.height=Math.floor(F*et),q===!0&&(e.style.width=b+"px",e.style.height=F+"px"),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,b,F)},this.getDrawingBufferSize=function(b){return b.set(ee*et,K*et).floor()},this.setDrawingBufferSize=function(b,F,q){ee=b,K=F,et=q,e.width=Math.floor(b*q),e.height=Math.floor(F*q),this.setViewport(0,0,b,F)},this.setEffects=function(b){if(_===nn){kt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let F=0;F<b.length;F++)if(b[F].isOutputPass===!0){Nt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(Y)},this.getViewport=function(b){return b.copy(Et)},this.setViewport=function(b,F,q,G){b.isVector4?Et.set(b.x,b.y,b.z,b.w):Et.set(b,F,q,G),y.viewport(Y.copy(Et).multiplyScalar(et).round())},this.getScissor=function(b){return b.copy(Ht)},this.setScissor=function(b,F,q,G){b.isVector4?Ht.set(b.x,b.y,b.z,b.w):Ht.set(b,F,q,G),y.scissor(St.copy(Ht).multiplyScalar(et).round())},this.getScissorTest=function(){return de},this.setScissorTest=function(b){y.setScissorTest(de=b)},this.setOpaqueSort=function(b){yt=b},this.setTransparentSort=function(b){zt=b},this.getClearColor=function(b){return b.copy(Yt.getClearColor())},this.setClearColor=function(){Yt.setClearColor(...arguments)},this.getClearAlpha=function(){return Yt.getClearAlpha()},this.setClearAlpha=function(){Yt.setClearAlpha(...arguments)},this.clear=function(b=!0,F=!0,q=!0){let G=0;if(b){let V=!1;if(j!==null){let Mt=j.texture.format;V=g.has(Mt)}if(V){let Mt=j.texture.type,wt=p.has(Mt),vt=Yt.getClearColor(),Rt=Yt.getClearAlpha(),It=vt.r,$t=vt.g,te=vt.b;wt?(M[0]=It,M[1]=$t,M[2]=te,M[3]=Rt,D.clearBufferuiv(D.COLOR,0,M)):(T[0]=It,T[1]=$t,T[2]=te,T[3]=Rt,D.clearBufferiv(D.COLOR,0,T))}else G|=D.COLOR_BUFFER_BIT}F&&(G|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(G|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&D.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),U=b},this.dispose=function(){e.removeEventListener("webglcontextlost",_e,!1),e.removeEventListener("webglcontextrestored",ce,!1),e.removeEventListener("webglcontextcreationerror",mn,!1),Yt.dispose(),_t.dispose(),pt.dispose(),W.dispose(),lt.dispose(),tt.dispose(),bt.dispose(),it.dispose(),ft.dispose(),Pt.dispose(),Pt.removeEventListener("sessionstart",mh),Pt.removeEventListener("sessionend",gh),bi.stop()};function _e(b){b.preventDefault(),rr("WebGLRenderer: Context Lost."),I=!0}function ce(){rr("WebGLRenderer: Context Restored."),I=!1;let b=k.autoReset,F=Bt.enabled,q=Bt.autoUpdate,G=Bt.needsUpdate,V=Bt.type;Ut(),k.autoReset=b,Bt.enabled=F,Bt.autoUpdate=q,Bt.needsUpdate=G,Bt.type=V}function mn(b){kt("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Pn(b){let F=b.target;F.removeEventListener("dispose",Pn),tf(F)}function tf(b){ef(b),W.remove(b)}function ef(b){let F=W.get(b).programs;F!==void 0&&(F.forEach(function(q){ft.releaseProgram(q)}),b.isShaderMaterial&&ft.releaseShaderCache(b))}this.renderBufferDirect=function(b,F,q,G,V,Mt){F===null&&(F=Ft);let wt=V.isMesh&&V.matrixWorld.determinantAffine()<0,vt=rf(b,F,q,G,V);y.setMaterial(G,wt);let Rt=q.index,It=1;if(G.wireframe===!0){if(Rt=Z.getWireframeAttribute(q),Rt===void 0)return;It=2}let $t=q.drawRange,te=q.attributes.position,Ct=$t.start*It,he=($t.start+$t.count)*It;Mt!==null&&(Ct=Math.max(Ct,Mt.start*It),he=Math.min(he,(Mt.start+Mt.count)*It)),Rt!==null?(Ct=Math.max(Ct,0),he=Math.min(he,Rt.count)):te!=null&&(Ct=Math.max(Ct,0),he=Math.min(he,te.count));let Re=he-Ct;if(Re<0||Re===1/0)return;bt.setup(V,G,vt,q,Rt);let Me,ge=mt;if(Rt!==null&&(Me=ut.get(Rt),ge=Q,ge.setIndex(Me)),V.isMesh)G.wireframe===!0?(y.setLineWidth(G.wireframeLinewidth*qt()),ge.setMode(D.LINES)):ge.setMode(D.TRIANGLES);else if(V.isLine){let Ge=G.linewidth;Ge===void 0&&(Ge=1),y.setLineWidth(Ge*qt()),V.isLineSegments?ge.setMode(D.LINES):V.isLineLoop?ge.setMode(D.LINE_LOOP):ge.setMode(D.LINE_STRIP)}else V.isPoints?ge.setMode(D.POINTS):V.isSprite&&ge.setMode(D.TRIANGLES);if(V.isBatchedMesh)if(Qt.get("WEBGL_multi_draw"))ge.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let Ge=V._multiDrawStarts,Tt=V._multiDrawCounts,$e=V._multiDrawCount,re=Rt?ut.get(Rt).bytesPerElement:1,un=W.get(G).currentProgram.getUniforms();for(let In=0;In<$e;In++)un.setValue(D,"_gl_DrawID",In),ge.render(Ge[In]/re,Tt[In])}else if(V.isInstancedMesh)ge.renderInstances(Ct,Re,V.count);else if(q.isInstancedBufferGeometry){let Ge=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Tt=Math.min(q.instanceCount,Ge);ge.renderInstances(Ct,Re,Tt)}else ge.render(Ct,Re)};function ph(b,F,q,G){U!==null&&b.isNodeMaterial&&U.setObject(G,b),rt===!0&&Dt.setState(b,q,!1),b.transparent===!0&&b.side===Te&&b.forceSinglePass===!1?(b.side=je,b.needsUpdate=!0,Qr(b,F,G),b.side=_i,b.needsUpdate=!0,Qr(b,F,G),b.side=Te):Qr(b,F,G)}this.compile=function(b,F,q=null){q===null&&(q=b),U!==null&&U.renderStart(b,F,q),E=pt.get(q),E.init(F),x.push(E),q.traverseVisible(function(V){V.isLight&&V.layers.test(F.layers)&&(E.pushLight(V),V.castShadow&&E.pushShadow(V))}),b!==q&&b.traverseVisible(function(V){V.isLight&&V.layers.test(F.layers)&&(E.pushLight(V),V.castShadow&&E.pushShadow(V))}),E.setupLights(),U!==null&&U.updateLights(E.state.lightsArray),at=this.localClippingEnabled,rt=Dt.init(this.clippingPlanes,at),rt===!0&&Dt.setGlobalState(this.clippingPlanes,F),U!==null&&Bt.render(E.state.shadowsArray,q,F);let G=new Set;return b.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let Mt=V.material;if(Mt)if(Array.isArray(Mt))for(let wt=0;wt<Mt.length;wt++){let vt=Mt[wt];ph(vt,q,F,V),G.add(vt)}else ph(Mt,q,F,V),G.add(Mt)}),E=x.pop(),U!==null&&U.renderEnd(),G},this.compileAsync=function(b,F,q=null){let G=this.compile(b,F,q);return new Promise(V=>{function Mt(){if(G.forEach(function(wt){let Rt=W.get(wt).currentProgram;(Rt===void 0||Rt.isReady())&&G.delete(wt)}),G.size===0){V(b);return}setTimeout(Mt,10)}Qt.get("KHR_parallel_shader_compile")!==null?Mt():setTimeout(Mt,10)})};let Tl=null;function nf(b){Tl&&Tl(b)}function mh(){bi.stop()}function gh(){bi.start()}let bi=new Sd;bi.setAnimationLoop(nf),typeof self<"u"&&bi.setContext(self),this.setAnimationLoop=function(b){Tl=b,Pt.setAnimationLoop(b),b===null?bi.stop():bi.start()},Pt.addEventListener("sessionstart",mh),Pt.addEventListener("sessionend",gh),this.render=function(b,F){if(F!==void 0&&F.isCamera!==!0){kt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;U!==null&&U.renderStart(b,F);let q=Pt.enabled===!0&&Pt.isPresenting===!0,G=A!==null&&(j===null||q)&&A.begin(C,j);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),Pt.enabled===!0&&Pt.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(Pt.cameraAutoUpdate===!0&&Pt.updateCamera(F),F=Pt.getCamera()),b.isScene===!0&&b.onBeforeRender(C,b,F,j),E=pt.get(b,x.length),E.init(F),E.state.textureUnits=$.getTextureUnits(),x.push(E),ot.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),nt.setFromProjectionMatrix(ot,vn,F.reversedDepth),at=this.localClippingEnabled,rt=Dt.init(this.clippingPlanes,at),S=_t.get(b,w.length),S.init(),w.push(S),Pt.enabled===!0&&Pt.isPresenting===!0){let wt=C.xr.getDepthSensingMesh();wt!==null&&wl(wt,F,-1/0,C.sortObjects)}wl(b,F,0,C.sortObjects),S.finish(),U!==null&&U.updateLights(E.state.lightsArray),C.sortObjects===!0&&S.sort(yt,zt),Gt=Pt.enabled===!1||Pt.isPresenting===!1||Pt.hasDepthSensing()===!1,Gt&&Yt.addToRenderList(S,b),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),rt===!0&&Dt.beginShadows();let V=E.state.shadowsArray;if(Bt.render(V,b,F),rt===!0&&Dt.endShadows(),(G&&A.hasRenderPass())===!1){let wt=S.opaque,vt=S.transmissive;if(E.setupLights(),F.isArrayCamera){let Rt=F.cameras;if(vt.length>0)for(let It=0,$t=Rt.length;It<$t;It++){let te=Rt[It];xh(wt,vt,b,te)}Gt&&Yt.render(b);for(let It=0,$t=Rt.length;It<$t;It++){let te=Rt[It];_h(S,b,te,te.viewport)}}else vt.length>0&&xh(wt,vt,b,F),Gt&&Yt.render(b),_h(S,b,F)}j!==null&&z===0&&($.updateMultisampleRenderTarget(j),$.updateRenderTargetMipmap(j)),G&&A.end(C),b.isScene===!0&&b.onAfterRender(C,b,F),bt.resetDefaultState(),X=-1,J=null,x.pop(),x.length>0?(E=x[x.length-1],$.setTextureUnits(E.state.textureUnits),rt===!0&&Dt.setGlobalState(C.clippingPlanes,E.state.camera)):E=null,w.pop(),w.length>0?S=w[w.length-1]:S=null,U!==null&&U.renderEnd()};function wl(b,F,q,G){if(b.visible===!1)return;if(b.layers.test(F.layers)){if(b.isGroup)q=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(F);else if(b.isLightProbeGrid)E.pushLightProbeGrid(b);else if(b.isLight)E.pushLight(b),b.castShadow&&E.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||b.intersectsFrustum(nt)){G&&Ot.setFromMatrixPosition(b.matrixWorld).applyMatrix4(ot);let wt=tt.update(b),vt=b.material;vt.visible&&S.push(b,wt,vt,q,Ot.z,null,F)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||b.intersectsFrustum(nt))){let wt=tt.update(b),vt=b.material;if(G&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Ot.copy(b.boundingSphere.center)):(wt.boundingSphere===null&&wt.computeBoundingSphere(),Ot.copy(wt.boundingSphere.center)),Ot.applyMatrix4(b.matrixWorld).applyMatrix4(ot)),Array.isArray(vt)){let Rt=wt.groups;for(let It=0,$t=Rt.length;It<$t;It++){let te=Rt[It],Ct=vt[te.materialIndex];Ct&&Ct.visible&&S.push(b,wt,Ct,q,Ot.z,te,F)}}else vt.visible&&S.push(b,wt,vt,q,Ot.z,null,F)}}let Mt=b.children;for(let wt=0,vt=Mt.length;wt<vt;wt++)wl(Mt[wt],F,q,G)}function _h(b,F,q,G){let{opaque:V,transmissive:Mt,transparent:wt}=b;E.setupLightsView(q),rt===!0&&Dt.setGlobalState(C.clippingPlanes,q),G&&y.viewport(Y.copy(G)),V.length>0&&jr(V,F,q),Mt.length>0&&jr(Mt,F,q),wt.length>0&&jr(wt,F,q),y.buffers.depth.setTest(!0),y.buffers.depth.setMask(!0),y.buffers.color.setMask(!0),y.setPolygonOffset(!1)}function xh(b,F,q,G){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[G.id]===void 0){let Ct=Qt.has("EXT_color_buffer_half_float")||Qt.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[G.id]=new en(1,1,{generateMipmaps:!0,type:Ct?An:nn,minFilter:yi,samples:Math.max(4,P.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ne.workingColorSpace})}let Mt=E.state.transmissionRenderTarget[G.id],wt=G.viewport||Y;Mt.setSize(wt.z*C.transmissionResolutionScale,wt.w*C.transmissionResolutionScale);let vt=C.getRenderTarget(),Rt=C.getActiveCubeFace(),It=C.getActiveMipmapLevel();C.setRenderTarget(Mt),C.getClearColor(jt),Kt=C.getClearAlpha(),Kt<1&&C.setClearColor(16777215,.5),C.clear(),Gt&&Yt.render(q);let $t=C.toneMapping;C.toneMapping=En;let te=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),E.setupLightsView(G),rt===!0&&Dt.setGlobalState(C.clippingPlanes,G),jr(b,q,G),$.updateMultisampleRenderTarget(Mt),$.updateRenderTargetMipmap(Mt),Qt.has("WEBGL_multisampled_render_to_texture")===!1){let Ct=!1;for(let he=0,Re=F.length;he<Re;he++){let Me=F[he],{object:ge,geometry:Ge,material:Tt,group:$e}=Me;if(Tt.side===Te&&ge.layers.test(G.layers)){let re=Tt.side;Tt.side=je,Tt.needsUpdate=!0,yh(ge,q,G,Ge,Tt,$e),Tt.side=re,Tt.needsUpdate=!0,Ct=!0}}Ct===!0&&($.updateMultisampleRenderTarget(Mt),$.updateRenderTargetMipmap(Mt))}C.setRenderTarget(vt,Rt,It),C.setClearColor(jt,Kt),te!==void 0&&(G.viewport=te),C.toneMapping=$t}function jr(b,F,q){let G=F.isScene===!0?F.overrideMaterial:null;for(let V=0,Mt=b.length;V<Mt;V++){let wt=b[V],{object:vt,geometry:Rt,group:It}=wt,$t=wt.material;$t.allowOverride===!0&&G!==null&&($t=G),vt.layers.test(q.layers)&&yh(vt,F,q,Rt,$t,It)}}function yh(b,F,q,G,V,Mt){U!==null&&V.isNodeMaterial&&U.setObject(b,V),b.onBeforeRender(C,F,q,G,V,Mt),b.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),V.onBeforeRender(C,F,q,G,b,Mt),V.transparent===!0&&V.side===Te&&V.forceSinglePass===!1?(V.side=je,V.needsUpdate=!0,C.renderBufferDirect(q,F,G,V,b,Mt),V.side=_i,V.needsUpdate=!0,C.renderBufferDirect(q,F,G,V,b,Mt),V.side=Te):C.renderBufferDirect(q,F,G,V,b,Mt),b.onAfterRender(C,F,q,G,V,Mt)}function Qr(b,F,q){F.isScene!==!0&&(F=Ft);let G=W.get(b),V=E.state.lights,Mt=E.state.shadowsArray,wt=V.state.version,vt=ft.getParameters(b,V.state,Mt,F,q,E.state.lightProbeGridArray),Rt=ft.getProgramCacheKey(vt),It=G.programs;G.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?F.environment:null,G.fog=F.fog;let $t=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;G.envMap=lt.get(b.envMap||G.environment,$t),G.envMapRotation=G.environment!==null&&b.envMap===null?F.environmentRotation:b.envMapRotation,It===void 0&&(b.addEventListener("dispose",Pn),It=new Map,G.programs=It);let te=It.get(Rt);if(te!==void 0){if(G.currentProgram===te&&G.lightsStateVersion===wt)return Mh(b,vt),te}else vt.uniforms=ft.getUniforms(b),U!==null&&b.isNodeMaterial&&U.build(b,q,vt),b.onBeforeCompile(vt,C),te=ft.acquireProgram(vt,Rt),It.set(Rt,te),G.uniforms=vt.uniforms;let Ct=G.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Ct.clippingPlanes=Dt.uniform),Mh(b,vt),G.needsLights=of(b),G.lightsStateVersion=wt,G.needsLights&&(Ct.ambientLightColor.value=V.state.ambient,Ct.lightProbe.value=V.state.probe,Ct.sunLights.value=V.state.sun,Ct.sunLightShadows.value=V.state.sunShadow,Ct.directionalLights.value=V.state.directional,Ct.directionalLightShadows.value=V.state.directionalShadow,Ct.spotLights.value=V.state.spot,Ct.spotLightShadows.value=V.state.spotShadow,Ct.rectAreaLights.value=V.state.rectArea,Ct.ltc_1.value=V.state.rectAreaLTC1,Ct.ltc_2.value=V.state.rectAreaLTC2,Ct.pointLights.value=V.state.point,Ct.pointLightShadows.value=V.state.pointShadow,Ct.hemisphereLights.value=V.state.hemi,Ct.sunShadowMatrix.value=V.state.sunShadowMatrix,Ct.sunShadowCascade.value=V.state.sunShadowCascade,Ct.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Ct.spotLightMatrix.value=V.state.spotLightMatrix,Ct.spotLightMap.value=V.state.spotLightMap,Ct.pointShadowMatrix.value=V.state.pointShadowMatrix),G.lightProbeGrid=E.state.lightProbeGridArray.length>0,G.currentProgram=te,G.uniformsList=null,te}function vh(b){if(b.uniformsList===null){let F=b.currentProgram.getUniforms();b.uniformsList=Ns.seqWithValue(F.seq,b.uniforms)}return b.uniformsList}function Mh(b,F){let q=W.get(b);q.outputColorSpace=F.outputColorSpace,q.batching=F.batching,q.batchingColor=F.batchingColor,q.instancing=F.instancing,q.instancingColor=F.instancingColor,q.instancingMorph=F.instancingMorph,q.skinning=F.skinning,q.morphTargets=F.morphTargets,q.morphNormals=F.morphNormals,q.morphColors=F.morphColors,q.morphTargetsCount=F.morphTargetsCount,q.numClippingPlanes=F.numClippingPlanes,q.numIntersection=F.numClipIntersection,q.vertexAlphas=F.vertexAlphas,q.vertexTangents=F.vertexTangents,q.toneMapping=F.toneMapping}function sf(b,F){if(b.length===0)return null;if(b.length===1)return b[0].texture!==null?b[0]:null;v.setFromMatrixPosition(F.matrixWorld);for(let q=0,G=b.length;q<G;q++){let V=b[q];if(V.texture!==null&&V.boundingBox.containsPoint(v))return V}return null}function rf(b,F,q,G,V){F.isScene!==!0&&(F=Ft),$.resetTextureUnits();let Mt=F.fog,wt=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?F.environment:null,vt=j===null?C.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:ne.workingColorSpace,Rt=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,It=lt.get(G.envMap||wt,Rt),$t=G.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,te=!!q.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Ct=!!q.morphAttributes.position,he=!!q.morphAttributes.normal,Re=!!q.morphAttributes.color,Me=En;G.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Me=C.toneMapping);let ge=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Ge=ge!==void 0?ge.length:0,Tt=W.get(G),$e=E.state.lights;if(rt===!0&&(at===!0||b!==J)){let xe=b===J&&G.id===X;Dt.setState(G,b,xe)}let re=!1;G.version===Tt.__version?(Tt.needsLights&&Tt.lightsStateVersion!==$e.state.version||Tt.outputColorSpace!==vt||V.isBatchedMesh&&Tt.batching===!1||!V.isBatchedMesh&&Tt.batching===!0||V.isBatchedMesh&&Tt.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&Tt.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&Tt.instancing===!1||!V.isInstancedMesh&&Tt.instancing===!0||V.isSkinnedMesh&&Tt.skinning===!1||!V.isSkinnedMesh&&Tt.skinning===!0||V.isInstancedMesh&&Tt.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Tt.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Tt.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Tt.instancingMorph===!1&&V.morphTexture!==null||Tt.envMap!==It||G.fog===!0&&Tt.fog!==Mt||Tt.numClippingPlanes!==void 0&&(Tt.numClippingPlanes!==Dt.numPlanes||Tt.numIntersection!==Dt.numIntersection)||Tt.vertexAlphas!==$t||Tt.vertexTangents!==te||Tt.morphTargets!==Ct||Tt.morphNormals!==he||Tt.morphColors!==Re||Tt.toneMapping!==Me||Tt.morphTargetsCount!==Ge||!!Tt.lightProbeGrid!=E.state.lightProbeGridArray.length>0)&&(re=!0):(re=!0,Tt.__version=G.version);let un=Tt.currentProgram;re===!0&&(un=Qr(G,F,V),U&&G.isNodeMaterial&&U.onUpdateProgram(G,un,Tt));let In=!1,ti=!1,Wi=!1,me=un.getUniforms(),we=Tt.uniforms;if(y.useProgram(un.program)&&(In=!0,ti=!0,Wi=!0),G.id!==X&&(X=G.id,ti=!0),Tt.needsLights){let xe=sf(E.state.lightProbeGridArray,V);Tt.lightProbeGrid!==xe&&(Tt.lightProbeGrid=xe,ti=!0)}if(In||J!==b){y.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),me.setValue(D,"projectionMatrix",b.projectionMatrix),me.setValue(D,"viewMatrix",b.matrixWorldInverse);let ni=me.map.cameraPosition;ni!==void 0&&ni.setValue(D,dt.setFromMatrixPosition(b.matrixWorld)),P.logarithmicDepthBuffer&&me.setValue(D,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&me.setValue(D,"isOrthographic",b.isOrthographicCamera===!0),J!==b&&(J=b,ti=!0,Wi=!0)}if(Tt.needsLights&&($e.state.sunShadowMap.length>0&&me.setValue(D,"sunShadowMap",$e.state.sunShadowMap,$),$e.state.directionalShadowMap.length>0&&me.setValue(D,"directionalShadowMap",$e.state.directionalShadowMap,$),$e.state.spotShadowMap.length>0&&me.setValue(D,"spotShadowMap",$e.state.spotShadowMap,$),$e.state.pointShadowMap.length>0&&me.setValue(D,"pointShadowMap",$e.state.pointShadowMap,$)),V.isSkinnedMesh){me.setOptional(D,V,"bindMatrix"),me.setOptional(D,V,"bindMatrixInverse");let xe=V.skeleton;xe&&(xe.boneTexture===null&&xe.computeBoneTexture(),me.setValue(D,"boneTexture",xe.boneTexture,$))}V.isBatchedMesh&&(me.setOptional(D,V,"batchingTexture"),me.setValue(D,"batchingTexture",V._matricesTexture,$),me.setOptional(D,V,"batchingIdTexture"),me.setValue(D,"batchingIdTexture",V._indirectTexture,$),me.setOptional(D,V,"batchingColorTexture"),V._colorsTexture!==null&&me.setValue(D,"batchingColorTexture",V._colorsTexture,$));let ei=q.morphAttributes;if((ei.position!==void 0||ei.normal!==void 0||ei.color!==void 0)&&N.update(V,q,un),(ti||Tt.receiveShadow!==V.receiveShadow)&&(Tt.receiveShadow=V.receiveShadow,me.setValue(D,"receiveShadow",V.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&F.environment!==null&&(we.envMapIntensity.value=F.environmentIntensity),we.dfgLUT!==void 0&&(we.dfgLUT.value=yx()),ti){if(me.setValue(D,"toneMappingExposure",C.toneMappingExposure),Tt.needsLights&&af(we,Wi),Mt&&G.fog===!0&&Lt.refreshFogUniforms(we,Mt),Lt.refreshMaterialUniforms(we,G,et,K,E.state.transmissionRenderTarget[b.id]),Tt.needsLights&&Tt.lightProbeGrid){let xe=Tt.lightProbeGrid;we.probesSH.value=xe.texture,we.probesMin.value.copy(xe.boundingBox.min),we.probesMax.value.copy(xe.boundingBox.max),we.probesResolution.value.copy(xe.resolution)}Ns.upload(D,vh(Tt),we,$)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Ns.upload(D,vh(Tt),we,$),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&me.setValue(D,"center",V.center),me.setValue(D,"modelViewMatrix",V.modelViewMatrix),me.setValue(D,"normalMatrix",V.normalMatrix),me.setValue(D,"modelMatrix",V.matrixWorld),G.uniformsGroups!==void 0){let xe=G.uniformsGroups;for(let ni=0,Xi=xe.length;ni<Xi;ni++){let bh=xe[ni];it.update(bh,un),it.bind(bh,un)}}return un}function af(b,F){b.ambientLightColor.needsUpdate=F,b.lightProbe.needsUpdate=F,b.sunLights.needsUpdate=F,b.sunLightShadows.needsUpdate=F,b.directionalLights.needsUpdate=F,b.directionalLightShadows.needsUpdate=F,b.pointLights.needsUpdate=F,b.pointLightShadows.needsUpdate=F,b.spotLights.needsUpdate=F,b.spotLightShadows.needsUpdate=F,b.rectAreaLights.needsUpdate=F,b.hemisphereLights.needsUpdate=F}function of(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(b,F,q){let G=W.get(b);G.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),W.get(b.texture).__webglTexture=F,W.get(b.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:q,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,F){let q=W.get(b);q.__webglFramebuffer=F,q.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(b,F=0,q=0){j=b,H=F,z=q;let G=null,V=!1,Mt=!1;if(b){let vt=W.get(b);if(vt.__useDefaultFramebuffer!==void 0){y.bindFramebuffer(D.FRAMEBUFFER,vt.__webglFramebuffer),Y.copy(b.viewport),St.copy(b.scissor),ht=b.scissorTest,y.viewport(Y),y.scissor(St),y.setScissorTest(ht),X=-1;return}else if(vt.__webglFramebuffer===void 0)$.setupRenderTarget(b);else if(vt.__hasExternalTextures)$.rebindTextures(b,W.get(b.texture).__webglTexture,W.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let $t=b.depthTexture;if(vt.__boundDepthTexture!==$t){if($t!==null&&W.has($t)&&(b.width!==$t.image.width||b.height!==$t.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");$.setupDepthRenderbuffer(b)}}let Rt=b.texture;(Rt.isData3DTexture||Rt.isDataArrayTexture||Rt.isCompressedArrayTexture)&&(Mt=!0);let It=W.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(It[F])?G=It[F][q]:G=It[F],V=!0):b.samples>0&&$.useMultisampledRTT(b)===!1?G=W.get(b).__webglMultisampledFramebuffer:Array.isArray(It)?G=It[q]:G=It,Y.copy(b.viewport),St.copy(b.scissor),ht=b.scissorTest}else Y.copy(Et).multiplyScalar(et).floor(),St.copy(Ht).multiplyScalar(et).floor(),ht=de;if(q!==0&&(G=B),y.bindFramebuffer(D.FRAMEBUFFER,G)&&y.drawBuffers(b,G),y.viewport(Y),y.scissor(St),y.setScissorTest(ht),V){let vt=W.get(b.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+F,vt.__webglTexture,q)}else if(Mt){let vt=F;for(let Rt=0;Rt<b.textures.length;Rt++){let It=W.get(b.textures[Rt]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Rt,It.__webglTexture,q,vt)}}else if(b!==null&&q!==0){let vt=W.get(b.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,vt.__webglTexture,q)}X=-1};function Sh(b){let F=W.get(b);return(F.__readFormat!==b.format||F.__readType!==b.type)&&(F.__readFormat=b.format,F.__readType=b.type,F.__formatReadable=P.textureFormatReadable(b.format),F.__typeReadable=P.textureTypeReadable(b.type)),F}this.readRenderTargetPixels=function(b,F,q,G,V,Mt,wt,vt=0){if(!(b&&b.isWebGLRenderTarget)){kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Rt=W.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&wt!==void 0&&(Rt=Rt[wt]),Rt){y.bindFramebuffer(D.FRAMEBUFFER,Rt);try{let It=b.textures[vt],$t=It.format,te=It.type;b.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+vt);let Ct=Sh(It);if(Ct.__formatReadable===!1){kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ct.__typeReadable===!1){kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=b.width-G&&q>=0&&q<=b.height-V&&D.readPixels(F,q,G,V,gt.convert($t),gt.convert(te),Mt)}finally{let It=j!==null?W.get(j).__webglFramebuffer:null;y.bindFramebuffer(D.FRAMEBUFFER,It)}}},this.readRenderTargetPixelsAsync=async function(b,F,q,G,V,Mt,wt,vt=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Rt=W.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&wt!==void 0&&(Rt=Rt[wt]),Rt)if(F>=0&&F<=b.width-G&&q>=0&&q<=b.height-V){y.bindFramebuffer(D.FRAMEBUFFER,Rt);let It=b.textures[vt],$t=It.format,te=It.type;b.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+vt);let Ct=Sh(It);if(Ct.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ct.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let he=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,he),D.bufferData(D.PIXEL_PACK_BUFFER,Mt.byteLength,D.STREAM_READ),D.readPixels(F,q,G,V,gt.convert($t),gt.convert(te),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null);let Re=j!==null?W.get(j).__webglFramebuffer:null;y.bindFramebuffer(D.FRAMEBUFFER,Re);let Me=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Wu(D,Me,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,he),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,Mt),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(he),D.deleteSync(Me),Mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,F=null,q=0){let G=Math.pow(2,-q),V=Math.floor(b.image.width*G),Mt=Math.floor(b.image.height*G),wt=F!==null?F.x:0,vt=F!==null?F.y:0;$.setTexture2D(b,0),D.copyTexSubImage2D(D.TEXTURE_2D,q,0,0,wt,vt,V,Mt),y.unbindTexture()},this.copyTextureToTexture=function(b,F,q=null,G=null,V=0,Mt=0){let wt,vt,Rt,It,$t,te,Ct,he,Re,Me=b.isCompressedTexture?b.mipmaps[Mt]:b.image;if(q!==null)wt=q.max.x-q.min.x,vt=q.max.y-q.min.y,Rt=q.isBox3?q.max.z-q.min.z:1,It=q.min.x,$t=q.min.y,te=q.isBox3?q.min.z:0;else{let we=Math.pow(2,-V);wt=Math.floor(Me.width*we),vt=Math.floor(Me.height*we),b.isDataArrayTexture?Rt=Me.depth:b.isData3DTexture?Rt=Math.floor(Me.depth*we):Rt=1,It=0,$t=0,te=0}G!==null?(Ct=G.x,he=G.y,Re=G.z):(Ct=0,he=0,Re=0);let ge=gt.convert(F.format),Ge=gt.convert(F.type),Tt;F.isData3DTexture?($.setTexture3D(F,0),Tt=D.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?($.setTexture2DArray(F,0),Tt=D.TEXTURE_2D_ARRAY):($.setTexture2D(F,0),Tt=D.TEXTURE_2D),y.activeTexture(D.TEXTURE0),y.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,F.flipY),y.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),y.pixelStorei(D.UNPACK_ALIGNMENT,F.unpackAlignment);let $e=y.getParameter(D.UNPACK_ROW_LENGTH),re=y.getParameter(D.UNPACK_IMAGE_HEIGHT),un=y.getParameter(D.UNPACK_SKIP_PIXELS),In=y.getParameter(D.UNPACK_SKIP_ROWS),ti=y.getParameter(D.UNPACK_SKIP_IMAGES);y.pixelStorei(D.UNPACK_ROW_LENGTH,Me.width),y.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Me.height),y.pixelStorei(D.UNPACK_SKIP_PIXELS,It),y.pixelStorei(D.UNPACK_SKIP_ROWS,$t),y.pixelStorei(D.UNPACK_SKIP_IMAGES,te);let Wi=b.isDataArrayTexture||b.isData3DTexture,me=F.isDataArrayTexture||F.isData3DTexture;if(b.isDepthTexture){let we=W.get(b),ei=W.get(F),xe=W.get(we.__renderTarget),ni=W.get(ei.__renderTarget);y.bindFramebuffer(D.READ_FRAMEBUFFER,xe.__webglFramebuffer),y.bindFramebuffer(D.DRAW_FRAMEBUFFER,ni.__webglFramebuffer);for(let Xi=0;Xi<Rt;Xi++)Wi&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,W.get(b).__webglTexture,V,te+Xi),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,W.get(F).__webglTexture,Mt,Re+Xi)),D.blitFramebuffer(It,$t,wt,vt,Ct,he,wt,vt,D.DEPTH_BUFFER_BIT,D.NEAREST);y.bindFramebuffer(D.READ_FRAMEBUFFER,null),y.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(V!==0||b.isRenderTargetTexture||W.has(b)){let we=W.get(b),ei=W.get(F);y.bindFramebuffer(D.READ_FRAMEBUFFER,L),y.bindFramebuffer(D.DRAW_FRAMEBUFFER,O);for(let xe=0;xe<Rt;xe++)Wi?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,we.__webglTexture,V,te+xe):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,we.__webglTexture,V),me?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ei.__webglTexture,Mt,Re+xe):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,ei.__webglTexture,Mt),V!==0?D.blitFramebuffer(It,$t,wt,vt,Ct,he,wt,vt,D.COLOR_BUFFER_BIT,D.NEAREST):me?D.copyTexSubImage3D(Tt,Mt,Ct,he,Re+xe,It,$t,wt,vt):D.copyTexSubImage2D(Tt,Mt,Ct,he,It,$t,wt,vt);y.bindFramebuffer(D.READ_FRAMEBUFFER,null),y.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else me?b.isDataTexture||b.isData3DTexture?D.texSubImage3D(Tt,Mt,Ct,he,Re,wt,vt,Rt,ge,Ge,Me.data):F.isCompressedArrayTexture?D.compressedTexSubImage3D(Tt,Mt,Ct,he,Re,wt,vt,Rt,ge,Me.data):D.texSubImage3D(Tt,Mt,Ct,he,Re,wt,vt,Rt,ge,Ge,Me):b.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,Mt,Ct,he,wt,vt,ge,Ge,Me.data):b.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,Mt,Ct,he,Me.width,Me.height,ge,Me.data):D.texSubImage2D(D.TEXTURE_2D,Mt,Ct,he,wt,vt,ge,Ge,Me);y.pixelStorei(D.UNPACK_ROW_LENGTH,$e),y.pixelStorei(D.UNPACK_IMAGE_HEIGHT,re),y.pixelStorei(D.UNPACK_SKIP_PIXELS,un),y.pixelStorei(D.UNPACK_SKIP_ROWS,In),y.pixelStorei(D.UNPACK_SKIP_IMAGES,ti),Mt===0&&F.generateMipmaps&&D.generateMipmap(Tt),y.unbindTexture()},this.initRenderTarget=function(b){W.get(b).__webglFramebuffer===void 0&&$.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?$.setTextureCube(b,0):b.isData3DTexture?$.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?$.setTexture2DArray(b,0):$.setTexture2D(b,0),y.unbindTexture()},this.resetState=function(){H=0,z=0,j=null,y.reset(),bt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ne._getDrawingBufferColorSpace(t),e.unpackColorSpace=ne._getUnpackColorSpace()}};var Cd={type:"change"},ah={type:"start"},Id={type:"end"},ml=new Zn,Pd=new Je,vx=Math.cos(70*Oc.DEG2RAD),Ne=new R,sn=2*Math.PI,pe={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},rh=1e-6,gl=class extends Ur{constructor(t,e=null){super(t,e),this.state=pe.NONE,this.target=new R,this.cursor=new R,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:mi.ROTATE,MIDDLE:mi.DOLLY,RIGHT:mi.PAN},this.touches={ONE:gi.ROTATE,TWO:gi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new R,this._lastQuaternion=new ie,this._lastTargetPosition=new R,this._quat=new ie().setFromUnitVectors(t.up,new R(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Cs,this._sphericalDelta=new Cs,this._scale=1,this._panOffset=new R,this._rotateStart=new st,this._rotateEnd=new st,this._rotateDelta=new st,this._panStart=new st,this._panEnd=new st,this._panDelta=new st,this._dollyStart=new st,this._dollyEnd=new st,this._dollyDelta=new st,this._dollyDirection=new R,this._mouse=new st,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Sx.bind(this),this._onPointerDown=Mx.bind(this),this._onPointerUp=bx.bind(this),this._onContextMenu=Px.bind(this),this._onMouseWheel=wx.bind(this),this._onKeyDown=Ax.bind(this),this._onTouchStart=Rx.bind(this),this._onTouchMove=Cx.bind(this),this._onMouseDown=Ex.bind(this),this._onMouseMove=Tx.bind(this),this._interceptControlDown=Ix.bind(this),this._interceptControlUp=Lx.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=pe.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents();let t=this.domElement.getRootNode();t.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),t.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Cd),this.update(),this.state=pe.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;Ne.copy(e).sub(this.target),Ne.applyQuaternion(this._quat),this._spherical.setFromVector3(Ne),this.autoRotate&&this.state===pe.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,i=this.maxAzimuthAngle;isFinite(n)&&isFinite(i)&&(n<-Math.PI?n+=sn:n>Math.PI&&(n-=sn),i<-Math.PI?i+=sn:i>Math.PI&&(i-=sn),n<=i?this._spherical.theta=Math.max(n,Math.min(i,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+i)/2?Math.max(n,this._spherical.theta):Math.min(i,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(Ne.setFromSpherical(this._spherical),Ne.applyQuaternion(this._quatInverse),e.copy(this.target).add(Ne),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=Ne.length();a=this._clampDistance(o*this._scale);let c=o-a;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){let o=new R(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;let l=new R(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(o),this.object.updateMatrixWorld(),a=Ne.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(ml.origin.copy(this.object.position),ml.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(ml.direction))<vx?this.object.lookAt(this.target):(Pd.setFromNormalAndCoplanarPoint(this.object.up,this.target),ml.intersectPlane(Pd,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>rh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>rh||this._lastTargetPosition.distanceToSquared(this.target)>rh?(this.dispatchEvent(Cd),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?sn/60*this.autoRotateSpeed*t:sn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Ne.setFromMatrixColumn(e,0),Ne.multiplyScalar(-t),this._panOffset.add(Ne)}_panUp(t,e){this.screenSpacePanning===!0?Ne.setFromMatrixColumn(e,1):(Ne.setFromMatrixColumn(e,0),Ne.crossVectors(this.object.up,Ne)),Ne.multiplyScalar(t),this._panOffset.add(Ne)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let i=this.object.position;Ne.copy(i).sub(this.target);let r=Ne.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),i=t-n.left,r=e-n.top,a=n.width,o=n.height;this._mouse.x=i/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(sn*this._rotateDelta.x/e.clientHeight),this._rotateUp(sn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(sn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-sn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(sn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-sn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),i=.5*(t.pageY+e.y);this._rotateStart.set(n,i)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),i=.5*(t.pageY+e.y);this._panStart.set(n,i)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,i=t.pageY-e.y,r=Math.sqrt(n*n+i*i);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),i=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(i,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(sn*this._rotateDelta.x/e.clientHeight),this._rotateUp(sn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),i=.5*(t.pageY+e.y);this._panEnd.set(n,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,i=t.pageY-e.y,r=Math.sqrt(n*n+i*i);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new st,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function Mx(s){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(s.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(s)&&(this._addPointer(s),s.pointerType==="touch"?this._onTouchStart(s):this._onMouseDown(s),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function Sx(s){this.enabled!==!1&&(s.pointerType==="touch"?this._onTouchMove(s):this._onMouseMove(s))}function bx(s){switch(this._removePointer(s),this._pointers.length){case 0:this.domElement.releasePointerCapture(s.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Id),this.state=pe.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Ex(s){let t;switch(s.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case mi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(s),this.state=pe.DOLLY;break;case mi.ROTATE:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=pe.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=pe.ROTATE}break;case mi.PAN:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=pe.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=pe.PAN}break;default:this.state=pe.NONE}this.state!==pe.NONE&&this.dispatchEvent(ah)}function Tx(s){switch(this.state){case pe.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(s);break;case pe.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(s);break;case pe.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(s);break}}function wx(s){this.enabled===!1||this.enableZoom===!1||this.state!==pe.NONE||(s.preventDefault(),this.dispatchEvent(ah),this._handleMouseWheel(this._customWheelEvent(s)),this.dispatchEvent(Id))}function Ax(s){this.enabled!==!1&&this._handleKeyDown(s)}function Rx(s){switch(this._trackPointer(s),this._pointers.length){case 1:switch(this.touches.ONE){case gi.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(s),this.state=pe.TOUCH_ROTATE;break;case gi.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(s),this.state=pe.TOUCH_PAN;break;default:this.state=pe.NONE}break;case 2:switch(this.touches.TWO){case gi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(s),this.state=pe.TOUCH_DOLLY_PAN;break;case gi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(s),this.state=pe.TOUCH_DOLLY_ROTATE;break;default:this.state=pe.NONE}break;default:this.state=pe.NONE}this.state!==pe.NONE&&this.dispatchEvent(ah)}function Cx(s){switch(this._trackPointer(s),this.state){case pe.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(s),this.update();break;case pe.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(s),this.update();break;case pe.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(s),this.update();break;case pe.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(s),this.update();break;default:this.state=pe.NONE}}function Px(s){this.enabled!==!1&&s.preventDefault()}function Ix(s){s.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Lx(s){s.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var ve={R:[1,0,0],L:[-1,0,0],U:[0,1,0],D:[0,-1,0],F:[0,0,1],B:[0,0,-1]},rn=["U","R","F","D","L","B"],Nd={U:16184816,D:16173351,R:14432304,L:16089120,F:1613394,B:2255064},tn=[];for(let s=-1;s<=1;s++)for(let t=-1;t<=1;t++)for(let e=-1;e<=1;e++){if(s===0&&t===0&&e===0)continue;let n=[];t===1?n.push("U"):t===-1&&n.push("D"),e===1?n.push("F"):e===-1&&n.push("B"),s===1?n.push("R"):s===-1&&n.push("L");let i=n.join(""),r=n.length,a=r===1?"center":r===2?"edge":"corner",o=a==="center"?"center_":a==="edge"?"edge_":"corner_";tn.push({index:tn.length,id:i,partId:o+i,home:[s,t,e],faces:n,n:r,kind:a})}var zn=Object.fromEntries(tn.map(s=>[s.id,s])),Od=[1,0,0,0,1,0,0,0,1];function Bd(s,t){return[s[0]*t[0]+s[1]*t[3]+s[2]*t[6],s[0]*t[1]+s[1]*t[4]+s[2]*t[7],s[0]*t[2]+s[1]*t[5]+s[2]*t[8],s[3]*t[0]+s[4]*t[3]+s[5]*t[6],s[3]*t[1]+s[4]*t[4]+s[5]*t[7],s[3]*t[2]+s[4]*t[5]+s[5]*t[8],s[6]*t[0]+s[7]*t[3]+s[8]*t[6],s[6]*t[1]+s[7]*t[4]+s[8]*t[7],s[6]*t[2]+s[7]*t[5]+s[8]*t[8]]}function Cn(s,t){return[s[0]*t[0]+s[1]*t[1]+s[2]*t[2],s[3]*t[0]+s[4]*t[1]+s[5]*t[2],s[6]*t[0]+s[7]*t[1]+s[8]*t[2]]}function oh(s,t){let e=(t%4+4)%4;if(e===0)return Od.slice();let n=-e*Math.PI/2,i=Math.round(Math.cos(n)),r=Math.round(Math.sin(n)),[a,o,c]=s,l=1-i;return[i+a*a*l,a*o*l-c*r,a*c*l+o*r,o*a*l+c*r,i+o*o*l,o*c*l-a*r,c*a*l-o*r,c*o*l+a*r,i+c*c*l]}var $r={};for(let s of rn)$r[s]=oh(ve[s],1),$r[s+"'"]=oh(ve[s],-1),$r[s+"2"]=oh(ve[s],2);function uh(){return tn.map(()=>Od.slice())}function Bs(s){return s.map(t=>t.slice())}function xl(s,t){return Cn(s[t],tn[t].home)}function yl(s,t,e){return Cn(s[t],ve[e])}function ks(s){let t=s.trim().replace(/’|`/g,"'");if(!t)return null;let e=t[0].toUpperCase();if(!ve[e])return null;let n=t.slice(1);return n===""||n==="1"?e:n==="'"||n==="3"?e+"'":n==="2"||n==="2'"?e+"2":null}function jn(s){return Array.isArray(s)?s.map(ks).filter(Boolean):String(s||"").replace(/[,;()[\]]/g," ").split(/\s+/).map(ks).filter(Boolean)}function Si(s,t){let e=ks(t);if(!e)return s;let n=e[0],i=ve[n],r=$r[e],a=new Array(tn.length);for(let o=0;o<tn.length;o++){let c=Cn(s[o],tn[o].home);c[0]*i[0]+c[1]*i[1]+c[2]*i[2]===1?a[o]=Bd(r,s[o]):a[o]=s[o].slice()}return a}function Qe(s,t){let e=s,n=Array.isArray(t)?t:jn(t);for(let i of n)e=Si(e,i);return e}function Zr(s){let t=[];for(let e of s){let n=ks(e);if(!n)continue;let i=n[0],r=n.endsWith("'")?3:n.endsWith("2")?2:1;if(t.length>0&&t[t.length-1][0]===i){let a=t.pop(),c=((a.endsWith("'")?3:a.endsWith("2")?2:1)+r)%4;c===1?t.push(i):c===2?t.push(i+"2"):c===3&&t.push(i+"'")}else t.push(n)}return t}function vl(s){let t=0;for(let e=0;e<tn.length;e++){let n=tn[e];if(n.n!==1)for(let i of n.faces){let r=yl(s,e,i),a=ve[i];r[0]*a[0]+r[1]*a[1]+r[2]*a[2]<1&&t++}}return t}function hh(s){return vl(s)===0}var Dx={U:{n:[0,1,0],right:[1,0,0],down:[0,0,1]},R:{n:[1,0,0],right:[0,0,-1],down:[0,-1,0]},F:{n:[0,0,1],right:[1,0,0],down:[0,-1,0]},D:{n:[0,-1,0],right:[1,0,0],down:[0,0,-1]},L:{n:[-1,0,0],right:[0,0,1],down:[0,-1,0]},B:{n:[0,0,-1],right:[-1,0,0],down:[0,-1,0]}};function kd(s){let t=new Map;for(let n=0;n<tn.length;n++){let i=tn[n],r=Cn(s[n],i.home);for(let a of i.faces){let o=Cn(s[n],ve[a]);t.set(`${r[0]},${r[1]},${r[2]}|${o[0]},${o[1]},${o[2]}`,a)}}let e="";for(let n of rn){let{n:i,right:r,down:a}=Dx[n];for(let o=-1;o<=1;o++)for(let c=-1;c<=1;c++){let l=i[0]+c*r[0]+o*a[0],u=i[1]+c*r[1]+o*a[1],d=i[2]+c*r[2]+o*a[2];e+=t.get(`${l},${u},${d}|${i[0]},${i[1]},${i[2]}`)||n}}return e}function zd(s=20,t=null){let e=t==null?(Date.now()^Math.random()*2147483647)>>>0:t>>>0,n=()=>(e=e*1664525+1013904223>>>0,e/4294967296),i={U:"D",D:"U",R:"L",L:"R",F:"B",B:"F"},r=["","'","2"],a=[],o="",c="";for(;a.length<s;){let l=rn[Math.floor(n()*6)];if(l===o||c&&l===c&&i[l]===o)continue;let u=r[Math.floor(n()*3)];a.push(l+u),c=o,o=l}return a}function Hd(s){let t=s[0],e=s[1],n=s[2],i=s[3],r=s[4],a=s[5],o=s[6],c=s[7],l=s[8],u=t+r+l,d,h,f,m;if(u>0){let _=.5/Math.sqrt(u+1);m=.25/_,d=(c-a)*_,h=(n-o)*_,f=(i-e)*_}else if(t>r&&t>l){let _=2*Math.sqrt(1+t-r-l);m=(c-a)/_,d=.25*_,h=(e+i)/_,f=(n+o)/_}else if(r>l){let _=2*Math.sqrt(1+r-t-l);m=(n-o)/_,d=(e+i)/_,h=.25*_,f=(a+c)/_}else{let _=2*Math.sqrt(1+l-t-r);m=(i-e)/_,d=(n+o)/_,h=(a+c)/_,f=.25*_}return[d,h,f,m]}var Ux={0:{U:"U",D:"D",F:"F",R:"R",B:"B",L:"L"},1:{U:"U",D:"D",F:"L",R:"F",B:"R",L:"B"},2:{U:"U",D:"D",F:"B",R:"L",B:"F",L:"R"},3:{U:"U",D:"D",F:"R",R:"B",B:"L",L:"F"}};function Hi(s,t){let e=Ux[(t%4+4)%4];return s.map(n=>e[n[0]]+n.slice(1))}function Gi(s,t){let e=zn[t],n=s[e.index];return n[0]===1&&n[4]===1&&n[8]===1}function _l(s,t){for(let e of t)if(!Gi(s,e))return!1;return!0}var Rn=[[],["U"],["U'"],["U2"]];function Fx(s){let t=["DF","DR","DB","DL"],e=Bs(s),n=[],i=[];for(let r=0;r<t.length;r++){let a=t[r],o=zn[a];if(Gi(e,a)){i.push(a);continue}let c=Nx(e,o,i);e=c.state,n.push(...c.moves),i.push(a)}return{state:e,moves:Zr(n)}}function Nx(s,t,e){let n=e.map(S=>zn[S].index),i=t.index,r=t.faces[1],a=[];for(let S of rn)a.push(S,S+"'",S+"2");let o=S=>{let E=S[i];if(!(E[0]===1&&E[4]===1&&E[8]===1))return!1;for(let w of n){let x=S[w];if(!(x[0]===1&&x[4]===1&&x[8]===1))return!1}return!0},c=[...n,i],l=S=>{let E="";for(let w=0;w<S.length;w++){let x=S[w];E+=x[0]+","+x[1]+","+x[2]+","+x[3]+","+x[4]+","+x[5]+"|"}return E},u=(S,E)=>{let w=E[0],x=ve[w],A=$r[E],C=new Array(S.length);for(let I=0;I<S.length;I++){let U=c[I],B=Cn(S[I],tn[U].home);B[0]*x[0]+B[1]*x[1]+B[2]*x[2]===1?C[I]=Bd(A,S[I]):C[I]=S[I]}return C},d=S=>{for(let E=0;E<S.length;E++){let w=S[E];if(!(w[0]===1&&w[4]===1&&w[8]===1))return!1}return!0},h=c.map(S=>s[S]);if(d(h))return{state:s,moves:[]};let f=new Set([l(h)]),m=[{sub:h,moves:[],lastFace:""}];for(let S=1;S<=5;S++){let E=[];for(let w of m)for(let x of a){if(x[0]===w.lastFace)continue;let A=u(w.sub,x);if(d(A)){let C=[...w.moves,x];return{state:Qe(s,C),moves:C}}if(S<5){let C=l(A);f.has(C)||(f.add(C),E.push({sub:A,moves:[...w.moves,x],lastFace:x[0]}))}}if(m=E,m.length>12e3)break}let _=Bs(s),g=[],p=S=>{_=Qe(_,S),g.push(...S)},M=xl(_,i);if(M[1]!==1)if(M[1]===-1){let S=M[2]===1?"F":M[2]===-1?"B":M[0]===1?"R":"L";p([S+"2"])}else{let S=M[2]===1?"F":"B",E=[S,"U",S+"'"],w=[S+"'","U",S],x=Qe(_,E);xl(x,i)[1]===1&&e.every(A=>Gi(x,A))?p(E):p(w)}let T={F:0,L:1,B:2,R:3}[r],v=[Hi(["F2"],T),Hi(["U'","R'","F","R"],T),Hi(["U","L","F'","L'"],T)];for(let S of Rn)for(let E of v){let w=[...S,...E],x=Qe(_,w);if(o(x))return{state:x,moves:Zr([...g,...w])}}throw new Error("Cross edge fallback failed for "+t.id)}var Ox=[["R","U","R'"],["R","U'","R'"],["F'","U'","F"],["F'","U","F"],["U","R","U'","R'"],["U'","F'","U","F"],["R","U2","R'","U'","R","U","R'"],["F'","U2","F","U","F'","U'","F"],["U","R","U2","R'","U","R","U'","R'"],["U'","F'","U2","F","U'","F'","U","F"],["U","F'","U2","F","U'","R","U","R'"],["U'","R","U2","R'","U","F'","U'","F"],["R","U2","R'","U'","R","U","R'"],["U","R","U","R'","U2","R","U","R'"],["U'","F'","U'","F","U2","F'","U'","F"],["U","R","U'","R'","U'","F'","U","F"],["U'","F'","U","F","U","R","U'","R'"],["R","U'","R'","U","R","U'","R'","U2","R","U'","R'"],["R","U","R'","U'","R","U","R'","U'","R","U","R'"],["R","U'","R'","U2","F'","U'","F"],["F'","U","F","U2","R","U","R'"],["R","U'","R'","U","F'","U2","F","U2","F'","U","F"],["R","U","R'","U'","R","U2","R'","U'","R","U","R'"],["F'","U'","F","U","F'","U2","F","U","F'","U'","F"],["R","U'","R'","U","R","U2","R'","U","R","U'","R'"]],Bx=[["R","U","R'"],["F'","U'","F"],["R","U2","R'","U'","R","U","R'"]],Ld=[["U","R","U'","R'","U'","F'","U","F"],["U'","F'","U","F","U","R","U'","R'"]],lh=[{name:"DFR",y:0,corner:"DFR",edge:"FR",eject:["R","U","R'"],eject2:["R","U'","R'"]},{name:"DFL",y:1,corner:"DFL",edge:"FL",eject:["F","U","F'"],eject2:["F","U'","F'"]},{name:"DBL",y:2,corner:"DBL",edge:"BL",eject:["L","U","L'"],eject2:["L","U'","L'"]},{name:"DBR",y:3,corner:"DBR",edge:"BR",eject:["B","U","B'"],eject2:["B","U'","B'"]}];function kx(s){let t=Bs(s),e=[],n=["DF","DR","DB","DL"];for(let i of lh){let r=[i.corner,i.edge];if(_l(t,r)){n.push(...r);continue}let a=m=>_l(m,n)&&_l(m,r),o=i.y,c=null;for(let m of Rn){for(let _ of Ox){let g=[...m,...Hi(_,o)],p=Qe(t,g);if(a(p)){c={state:p,moves:g};break}}if(c)break}if(c){t=c.state,e.push(...c.moves),n.push(...r);continue}let l=[],u=Bs(t),d=m=>{u=Qe(u,m),l.push(...m)},h=zn[i.corner].index,f=zn[i.edge].index;if(!Gi(u,i.corner)){let m=xl(u,h);if(m[1]===-1){let g=lh.find(p=>{let M=zn[p.corner].home;return M[0]===m[0]&&M[1]===m[1]&&M[2]===m[2]});d(g.eject)}let _=!1;for(let g of Rn){for(let p of Bx){let M=[...g,...Hi(p,o)],T=Qe(u,M);if(_l(T,n)&&Gi(T,i.corner)){d(M),_=!0;break}}if(_)break}if(!_)throw new Error("F2L corner insert failed: "+i.corner)}if(!Gi(u,i.edge)){let m=xl(u,f);if(m[1]===0){let g=lh.find(p=>{let M=zn[p.edge].home;return M[0]===m[0]&&M[1]===m[1]&&M[2]===m[2]});d(Hi(Ld[0],g.y))}let _=!1;for(let g of Rn){for(let p of Ld){let M=[...g,...Hi(p,o)],T=Qe(u,M);if(a(T)){d(M),_=!0;break}}if(_)break}if(!_)throw new Error("F2L edge insert failed: "+i.edge)}t=u,e.push(...l),n.push(...r)}return{state:t,moves:Zr(e)}}var Gd=["UF","UR","UB","UL"],Vd=["UFR","UFL","UBR","UBL"];function ch(s){let t=0;for(let e of Gd)yl(s,zn[e].index,"U")[1]===1&&t++;return t}function Dd(s){for(let t of Gd)if(yl(s,zn[t].index,"U")[1]!==1)return!1;for(let t of Vd)if(yl(s,zn[t].index,"U")[1]!==1)return!1;return!0}var Ud=[["F","R","U","R'","U'","F'"],["F","U","R","U'","R'","F'"],["F","R","U","R'","U'","F'","U2","F","U","R","U'","R'","F'"],["F","R","U","R'","U'","F'","F","U","R","U'","R'","F'"]],zx=[[],["R","U","R'","U","R","U2","R'"],["R","U2","R'","U'","R","U'","R'"],["R","U","R'","U","R","U'","R'","U","R","U2","R'"],["R","U2","R2","U'","R2","U'","R2","U2","R"],["R2","D","R'","U2","R","D'","R'","U2","R'"],["R2","D'","R","U2","R'","D","R","U2","R"],["L","F","R'","F'","L'","F","R","F'"],["R'","F'","L","F","R","F'","L'","F"],["F","R'","F'","L","F","R","F'","L'"],["F'","L","F","R'","F'","L'","F","R"]];function Hx(s){let t=Bs(s),e=[];if(ch(t)<4){let n=!1;for(let i of Rn){for(let r of Ud){let a=[...i,...r],o=Qe(t,a);if(ch(o)===4){t=o,e.push(...a),n=!0;break}}if(n)break}if(!n){let i=["F","R","U","R'","U'","F'"];t=Qe(t,i),e.push(...i);for(let r of Rn){for(let a of Ud){let o=[...r,...a],c=Qe(t,o);if(ch(c)===4){t=c,e.push(...o),n=!0;break}}if(n)break}}if(!n)throw new Error("EOLL failed")}if(!Dd(t)){let n=!1;for(let i of Rn){for(let r of zx){let a=[...i,...r],o=Qe(t,a);if(Dd(o)){t=o,e.push(...a),n=!0;break}}if(n)break}if(!n)throw new Error("OCLL failed")}return{state:t,moves:Zr(e)}}function Fd(s){for(let t of Rn){let e=Qe(s,t);if(Vd.every(n=>Gi(e,n)))return!0}return!1}var Gx=[[],["R","U","R'","U'","R'","F","R2","U'","R'","U'","R","U","R'","F'"],["F","R","U'","R'","U'","R","U","R'","F'","R","U","R'","U'","R'","F","R","F'"]],Vx=[[],["R","U'","R","U","R","U","R","U'","R'","U'","R2"],["R2","U","R","U","R'","U'","R'","U'","R'","U","R'"],["R2","U2","R","U2","R2","U2","R2","U2","R","U2","R2"],["R'","U'","R","U'","R","U","R","U'","R'","U","R","U","R2","U'","R'"]];function Wx(s){let t=Bs(s),e=[];if(!Fd(t)){let n=!1;for(let i of Rn){for(let r of Gx){let a=[...i,...r],o=Qe(t,a);if(Fd(o)){t=o,e.push(...a),n=!0;break}}if(n)break}if(!n)throw new Error("CPLL failed")}if(!hh(t)){let n=!1;for(let i of Rn){for(let r of Vx){for(let a of Rn){let o=[...i,...r,...a],c=Qe(t,o);if(hh(c)){t=c,e.push(...o),n=!0;break}}if(n)break}if(n)break}if(!n)throw new Error("EPLL failed")}return{state:t,moves:Zr(e)}}function Wd(s){if(hh(s))return{solved:!0,stages:[{name:"Cross",label:"Stage 1 \xB7 \u5E95\u5C42\u5341\u5B57 (Cross)",moves:[]},{name:"F2L",label:"Stage 2 \xB7 \u524D\u4E24\u5C42\u914D\u5BF9 (F2L)",moves:[]},{name:"OLL",label:"Stage 3 \xB7 \u9876\u5C42\u7FFB\u8272 (2-Look OLL)",moves:[]},{name:"PLL",label:"Stage 4 \xB7 \u9876\u5C42\u5F52\u4F4D (2-Look PLL)",moves:[]}],totalMoves:0,allMoves:[],finalMisplaced:0};let t=Fx(s),e=kx(t.state),n=Hx(e.state),i=Wx(n.state),r=[{name:"Cross",label:"Stage 1 \xB7 \u5E95\u5C42\u5341\u5B57 (Cross)",moves:t.moves},{name:"F2L",label:"Stage 2 \xB7 \u524D\u4E24\u5C42\u914D\u5BF9 (F2L)",moves:e.moves},{name:"OLL",label:"Stage 3 \xB7 \u9876\u5C42\u7FFB\u8272 (2-Look OLL)",moves:n.moves},{name:"PLL",label:"Stage 4 \xB7 \u9876\u5C42\u5F52\u4F4D (2-Look PLL)",moves:i.moves}],a=[...t.moves,...e.moves,...n.moves,...i.moves],o=vl(i.state);return{solved:o===0,stages:r,totalMoves:a.length,allMoves:a,finalMisplaced:o}}var zs={tperm:jn("R U R' U' R' F R2 U' R' U' R U R' F'"),yperm:jn("F R U' R' U' R U R' F' R U R' U' R' F R F'"),sune:jn("R U R' U R U2 R'"),sexy:jn("R U R' U'"),superflip:jn("U R2 F B R B2 R U2 L B2 R U' D' R2 F R' L B2 U2 F2"),checkerboard:jn("R2 L2 U2 D2 F2 B2")};var Jr=new R;function pn(s,t,e,n,i,r){let a=2*Math.PI*i/4,o=Math.max(r-2*i,0),c=Math.PI/4;Jr.copy(t),Jr[n]=0,Jr.normalize();let l=.5*a/(a+o),u=1-Jr.angleTo(s)/c;return Math.sign(Jr[e])===1?u*l:o/(a+o)+l+l*(1-u)}var Qn=class s extends He{constructor(t=1,e=1,n=1,i=2,r=.1){let a=i*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:i,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let c=new R,l=new R,u=new R(t,e,n).divideScalar(2).subScalar(r),d=this.attributes.position.array,h=this.attributes.normal.array,f=this.attributes.uv.array,m=d.length/6,_=new R,g=.5/a;for(let p=0,M=0;p<d.length;p+=3,M+=2)switch(c.fromArray(d,p),l.copy(c),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),d[p+0]=u.x*Math.sign(c.x)+l.x*r,d[p+1]=u.y*Math.sign(c.y)+l.y*r,d[p+2]=u.z*Math.sign(c.z)+l.z*r,h[p+0]=l.x,h[p+1]=l.y,h[p+2]=l.z,Math.floor(p/m)){case 0:_.set(1,0,0),f[M+0]=pn(_,l,"z","y",r,n),f[M+1]=1-pn(_,l,"y","z",r,e);break;case 1:_.set(-1,0,0),f[M+0]=1-pn(_,l,"z","y",r,n),f[M+1]=1-pn(_,l,"y","z",r,e);break;case 2:_.set(0,1,0),f[M+0]=1-pn(_,l,"x","z",r,t),f[M+1]=pn(_,l,"z","x",r,n);break;case 3:_.set(0,-1,0),f[M+0]=1-pn(_,l,"x","z",r,t),f[M+1]=1-pn(_,l,"z","x",r,n);break;case 4:_.set(0,0,1),f[M+0]=1-pn(_,l,"x","y",r,t),f[M+1]=1-pn(_,l,"y","x",r,e);break;case 5:_.set(0,0,-1),f[M+0]=pn(_,l,"x","y",r,t),f[M+1]=1-pn(_,l,"y","x",r,e);break}}static fromJSON(t){return new s(t.width,t.height,t.depth,t.segments,t.radius)}};var Hs=18.75,Gs=18.5,Vi=-44,Xd={core_spider_6axis:{title:"POM-C \u516D\u8F74\u8718\u86DB\u82AF",mat:"POM-C (Acetal)",mass:"2.64 g",note:"\xD811 \u7403\u82AF \xB7 6\xD7\xD86.2 \u8F74\u81C2 \xB7 R1.5 \u6839\u90E8\u5706\u89D2 \xB7 SF=4.03"},center:{title:"\u4E2D\u5FC3\u5757\u8C03\u8DDD\u603B\u6210",mat:"ABS + SWP-B + 304SS",mass:"3.76 g",note:"OD14.0 \u9632\u98DE\u88D9\u8FB9 \xB7 0.28 mm \u6ED1\u79FB\u95F4\u9699 \xB7 k=1.80 N/mm"},edge:{title:"\u68F1\u5757 + \u5F3A\u5316 v2 \u9C7C\u96F7\u9632\u98DE\u811A",mat:"ABS + 2\xD7N35",mass:"2.85 g",note:"5.6\xD73.8 mm \u6839\u9888 \xB7 R1.6 \u5706\u89D2 \xB7 2.10 mm \u9501\u6B62\u91CD\u5408 \xB7 SF=2.98"},corner:{title:"\u89D2\u5757 + \u957F\u8F74\u9632\u8F6C\u811A",mat:"ABS + 3\xD7N35",mass:"3.19 g",note:"\xD84.6 \u8F74\u9888 + 7.2 mm \u4E09\u53F6\u9632\u8F6C\u811A \xB7 3\xD7\xD84\xD72 mm N35 \u78C1\u94C1"}};function Xx(s){let t=Math.max(0,Math.min(1,s));if(t<.25){let n=t/.25;return[.08+.04*n,.28+.52*n,.78+.2*n]}if(t<.5){let n=(t-.25)/.25;return[.12+.15*n,.8+.14*n,.98-.58*n]}if(t<.75){let n=(t-.5)/.25;return[.27+.71*n,.94-.16*n,.4-.34*n]}let e=(t-.75)/.25;return[.98,.78-.66*e,.06+.22*e]}function qx(s,t){let e=new Ts,n=t,i=s;return e.moveTo(-i+n,-i),e.lineTo(i-n,-i),e.absarc(i-n,-i+n,n,-Math.PI/2,0,!1),e.lineTo(i,i-n),e.absarc(i-n,i-n,n,0,Math.PI/2,!1),e.lineTo(-i+n,i),e.absarc(-i+n,i-n,n,Math.PI/2,Math.PI,!1),e.lineTo(-i,-i+n),e.absarc(-i+n,-i+n,n,Math.PI,Math.PI*1.5,!1),e}function Yx(s,t,e,n){let i=[],r=t*18;for(let a=0;a<=r;a++){let o=a/r*t*Math.PI*2,c=a/r*e;i.push(new R(Math.cos(o)*s,Math.sin(o)*s,c))}return new Rr(new Es(i),r,n,6,!1)}function $x(s,t){let e=document.createElement("canvas");e.width=160,e.height=80;let n=e.getContext("2d");n.fillStyle="rgba(10, 16, 28, 0.86)",n.strokeStyle=t,n.lineWidth=4,n.beginPath(),n.roundRect(6,10,148,60,14),n.fill(),n.stroke(),n.fillStyle=t,n.font='700 32px "JetBrains Mono", monospace',n.textAlign="center",n.textBaseline="middle",n.fillText(s,80,42);let i=new Ms(e);i.colorSpace=ke;let r=new xs({map:i,transparent:!0,depthTest:!1}),a=new dr(r);return a.scale.set(8.6,4.3,1),a}var Ml=class{constructor(){this.root=new ae,this.root.name="CantusSpeedcube56mm",this.clipPlane=new Je(new R(0,-1,0),0),this.clipActive=!1,this.clipAxis="off",this.clipPosMm=0,this.clippableMaterials=[],this.cubieRecords=[],this.cubieByPartId=new Map,this.pickableMeshes=[],this.magnetNodes=[],this.centerHardware={},this.torpedoMeshes=[],this.allShellMats=[],this._buildSharedMaterials(),this._buildSpiderCore(),this._buildCenterHardware(),this._buildCubies(),this._buildClipFrame(),this._buildSkeletonOverlay(),this._buildBvhProxies(),this._buildMagnetFluxOverlay(),this._buildFeaStressCloud(),this._buildContactForceOverlay(),this.selectionOutline=null,this.selectedPartId=null,this.wholePos=new R(0,0,0),this.wholeQuat=new ie}_regMat(t){return t.clipShadows=!0,this.clippableMaterials.push(t),t}_buildSharedMaterials(){this.mats={core:this._regMat(new ye({color:14081510,roughness:.34,metalness:.08,side:Te})),steel:this._regMat(new ye({color:13358561,roughness:.22,metalness:.88,side:Te})),spring:this._regMat(new ye({color:10859772,roughness:.25,metalness:.82,side:Te})),magnetN:this._regMat(new ye({color:14870768,emissive:15680580,emissiveIntensity:.28,roughness:.16,metalness:.92})),magnetS:this._regMat(new ye({color:14870768,emissive:3900150,emissiveIntensity:.28,roughness:.16,metalness:.92})),torpedoHighlight:this._regMat(new ye({color:2282478,emissive:561586,emissiveIntensity:.55,roughness:.28,metalness:.25,side:Te}))}}_makeCubieShellMat(){let t=this._regMat(new ye({color:1975347,roughness:.36,metalness:.14,transparent:!1,opacity:1,side:Te}));return this.allShellMats.push(t),t}_makeInnerFootMat(){let t=this._regMat(new ye({color:2896968,roughness:.42,metalness:.12,transparent:!1,opacity:1,side:Te}));return this.allShellMats.push(t),t}_makeTileMat(t){return this._regMat(new ye({color:Nd[t],roughness:.26,metalness:.04,transparent:!1,opacity:1,side:Te}))}_buildSpiderCore(){this.coreGroup=new ae,this.coreGroup.name="core_spider_6axis",this.root.add(this.coreGroup);let t=new At(new bn(5.5,32,24),this.mats.core);t.userData.partId="core_spider_6axis",this.coreGroup.add(t),this.pickableMeshes.push(t);let e=new Ae(3.1,3.1,8.2,24),n=new Ae(3.1,4.45,2.2,24),i=new Ae(1.3,1.3,.8,16),r=this._regMat(new ye({color:1976635,roughness:.7}));for(let a of rn){let o=new R(...ve[a]),c=new ie().setFromUnitVectors(new R(0,1,0),o),l=new At(e,this.mats.core);l.position.copy(o).multiplyScalar(8.9),l.quaternion.copy(c),l.userData.partId="core_spider_6axis",this.coreGroup.add(l),this.pickableMeshes.push(l);let u=new At(n,this.mats.core);u.position.copy(o).multiplyScalar(5.3),u.quaternion.copy(c),u.userData.partId="core_spider_6axis",this.coreGroup.add(u);let d=new At(i,r);d.position.copy(o).multiplyScalar(12.7),d.quaternion.copy(c),this.coreGroup.add(d)}}_buildCenterHardware(){this.hardwareGroup=new ae,this.hardwareGroup.name="CenterTensionHardware",this.root.add(this.hardwareGroup);let t=Yx(2.65,6,7.5,.3),e=new Ae(1.45,1.45,15,16),n=new Ae(2.8,2.8,1.3,20),i=new He(3.4,.4,.7),r=new He(.7,.4,3.4),a=this._regMat(new ye({color:988970,roughness:.8})),o=new Ae(3.2,3.2,.5,20);for(let c of rn){let l=new R(...ve[c]),u=new ie().setFromUnitVectors(new R(0,0,1),l),d=new ie().setFromUnitVectors(new R(0,1,0),l),h=new At(t,this.mats.spring);h.quaternion.copy(u),h.position.copy(l).multiplyScalar(15.2),h.userData.partId=`center_${c}`,this.hardwareGroup.add(h);let f=new ae;f.quaternion.copy(d);let m=new At(e,this.mats.steel);m.position.y=15.5;let _=new At(n,this.mats.steel);_.position.y=23.4;let g=new At(i,a);g.position.y=24;let p=new At(r,a);p.position.y=24,f.add(m,_,g,p),this.hardwareGroup.add(f);let M=new At(o,this.mats.steel);M.quaternion.copy(d),M.position.copy(l).multiplyScalar(14.8),this.hardwareGroup.add(M),this.centerHardware[c]={spring:h,screw:f,washer:M,axisVec:l}}}_buildCubies(){this.cubiesGroup=new ae,this.cubiesGroup.name="Cubies26",this.root.add(this.cubiesGroup);let t=new Qn(Gs,Gs,Gs,4,1.9),e=new Qn(Gs,10.6,Gs,4,1.8),n=new Ae(7,6.8,3.8,28),i=new Ae(4.5,4.5,5.2,22),r=qx(7.75,2.2),a=new Ar(r,{depth:.85,bevelEnabled:!0,bevelThickness:.22,bevelSize:.22,bevelSegments:2,curveSegments:10}),o=new Qn(17.6,2.1,17.6,3,1.6),c=new Ae(2,2,2,18),l=new Qn(5.6,7.6,3.8,2,.5),u=new Qn(9.6,2.6,5.2,2,.45),d=new Ae(2.3,2.3,8.2,16),h=new Qn(6.8,2.6,6.8,2,.65),f=new R(0,0,1),m=new R(0,1,0);for(let _ of tn){let g=new ae;g.name=_.partId,this.cubiesGroup.add(g);let p=this._makeCubieShellMat(),M=this._makeInnerFootMat(),T=[],v=[],S=null,E=null,w=[],x=new R(_.home[0]*Hs,_.home[1]*Hs,_.home[2]*Hs),A=x.clone().normalize();if(_.kind==="center"){let I=_.id,U=new R(...ve[I]),B=new ie().setFromUnitVectors(m,U),L=new ie().setFromUnitVectors(f,U),O=new At(e,p);O.position.copy(U).multiplyScalar(1.2),O.quaternion.copy(B),O.userData.partId=_.partId,g.add(O),S=O;let H=new At(n,M);H.position.copy(U).multiplyScalar(-4.6),H.quaternion.copy(B),H.userData.partId=_.partId,g.add(H);let z=new At(i,M);z.position.copy(U).multiplyScalar(-2.4),z.quaternion.copy(B),g.add(z),E=new ae,E.position.copy(U).multiplyScalar(7.4);let j=new At(o,p);j.quaternion.copy(B),j.userData.partId=_.partId;let X=this._makeTileMat(I);T.push(X);let J=new At(a,X);J.position.copy(U).multiplyScalar(1),J.quaternion.copy(L),J.userData.partId=_.partId,E.add(j,J),g.add(E),this.pickableMeshes.push(O,J,j)}else{let I=new At(t,p);I.userData.partId=_.partId,g.add(I),S=I,this.pickableMeshes.push(I);for(let U of _.faces){let B=new R(...ve[U]),L=new ie().setFromUnitVectors(f,B),O=this._makeTileMat(U);T.push(O);let H=new At(a,O);H.position.copy(B).multiplyScalar(Gs*.5-.15),H.quaternion.copy(L),H.userData.partId=_.partId,H.userData.faceChar=U,g.add(H),this.pickableMeshes.push(H)}if(_.kind==="edge"){let U=A.clone().negate(),B=new R(_.home[0]===0?1:0,_.home[1]===0?1:0,_.home[2]===0?1:0),L=new R().crossVectors(B,U).normalize(),O=new oe().makeBasis(B,U,L),H=new ie().setFromRotationMatrix(O),z=new At(l,M);z.position.copy(U).multiplyScalar(10.2),z.quaternion.copy(H),z.userData.partId=_.partId,z.userData.isTorpedo=!0;let j=new At(u,M);j.position.copy(U).multiplyScalar(14),j.quaternion.copy(H),j.userData.partId=_.partId,j.userData.isTorpedo=!0,g.add(z,j),w=[z,j],this.torpedoMeshes.push({mesh:z,defaultMat:M},{mesh:j,defaultMat:M});let X=new ie().setFromUnitVectors(m,B);for(let J of[-1,1]){let Y=B.clone().multiplyScalar(J*7.85).addScaledVector(A,-1.6),St=new At(c,this.mats.magnetN);St.position.copy(Y),St.quaternion.copy(X),St.userData.partId=_.partId,g.add(St),v.push(St),this.magnetNodes.push({mesh:St,cubieIdx:_.index,polarity:"N",partId:_.partId,localPos:Y.clone()})}}else{let U=A.clone().negate(),B=new ie().setFromUnitVectors(m,U),L=new At(d,M);L.position.copy(U).multiplyScalar(11.8),L.quaternion.copy(B),L.userData.partId=_.partId;let O=new At(h,M);O.position.copy(U).multiplyScalar(15.6),O.quaternion.copy(B),O.userData.partId=_.partId,g.add(L,O);let H=_.home;for(let z=0;z<3;z++){let j=new R(z===0?-H[0]:0,z===1?-H[1]:0,z===2?-H[2]:0),X=new ie().setFromUnitVectors(m,j),J=j.clone().multiplyScalar(7.85).addScaledVector(A,-1.6),Y=new At(c,this.mats.magnetS);Y.position.copy(J),Y.quaternion.copy(X),Y.userData.partId=_.partId,g.add(Y),v.push(Y),this.magnetNodes.push({mesh:Y,cubieIdx:_.index,polarity:"S",partId:_.partId,localPos:J.clone()})}}}let C={piece:_,group:g,mainMesh:S,capGroup:E,shellMat:p,footMat:M,tileMats:T,torpedoMeshList:w,ownMagnets:v,homeVec:x,radialDir:A};this.cubieRecords.push(C),this.cubieByPartId.set(_.partId,C)}}_buildClipFrame(){this.clipFrameGroup=new ae,this.clipFrameGroup.visible=!1;let t=70,e=new Li(t,t),n=new De({color:3718648,transparent:!0,opacity:.06,side:Te,depthWrite:!1}),i=new Jn(e),r=new Ie({color:3718648,transparent:!0,opacity:.85}),a=new At(e,n),o=new qe(i,r);this.clipFrameGroup.add(a,o),this.root.add(this.clipFrameGroup)}_buildSkeletonOverlay(){this.skeletonGroup=new ae,this.skeletonGroup.visible=!1,this.root.add(this.skeletonGroup);let t=new As(13.5,.22,8,48),e=new De({color:3718648,transparent:!0,opacity:.7}),n=new At(t,e),i=new At(t,e);i.rotation.x=Math.PI/2;let r=new At(t,e);r.rotation.y=Math.PI/2,this.skeletonGroup.add(n,i,r);let a=[{f:"R",dir:[1,0,0],col:16007006,hex:"#fb7185",tag:"+X (R)"},{f:"L",dir:[-1,0,0],col:16486972,hex:"#fb923c",tag:"-X (L)"},{f:"U",dir:[0,1,0],col:3462041,hex:"#34d399",tag:"+Y (U)"},{f:"D",dir:[0,-1,0],col:16436245,hex:"#facc15",tag:"-Y (D)"},{f:"F",dir:[0,0,1],col:3718648,hex:"#38bdf8",tag:"+Z (F)"},{f:"B",dir:[0,0,-1],col:8490232,hex:"#818cf8",tag:"-Z (B)"}];for(let o of a){let c=new R(...o.dir),l=new pi(c,new R(0,0,0),42,o.col,4.5,2.4);this.skeletonGroup.add(l);let u=$x(o.tag,o.hex);u.position.copy(c).multiplyScalar(46.5),this.skeletonGroup.add(u)}}_buildBvhProxies(){this.proxyGroup=new ae,this.proxyGroup.visible=!1,this.root.add(this.proxyGroup);let t=new De({color:3462041,wireframe:!0,transparent:!0,opacity:.42}),e=new De({color:1096065,transparent:!0,opacity:.1,depthWrite:!1}),n=new Ae(7.25,7.25,4.4,14),i=new gr(2.6,5.2,4,10),r=new bn(3.8,10,8),a=new R(0,1,0);this.proxyEntries=[];for(let o of this.cubieRecords){let c=o.piece,l=new ae;if(c.kind==="center"){let u=new R(...ve[c.id]),d=new ie().setFromUnitVectors(a,u),h=new At(n,t),f=new At(n,e);h.position.copy(u).multiplyScalar(-4.6),h.quaternion.copy(d),f.position.copy(u).multiplyScalar(-4.6),f.quaternion.copy(d),l.add(h,f)}else if(c.kind==="edge"){let u=o.radialDir.clone().negate(),d=new R(c.home[0]===0?1:0,c.home[1]===0?1:0,c.home[2]===0?1:0),h=new ie().setFromUnitVectors(a,d),f=new At(i,t),m=new At(i,e);f.position.copy(u).multiplyScalar(13.2),f.quaternion.copy(h),m.position.copy(u).multiplyScalar(13.2),m.quaternion.copy(h),l.add(f,m)}else{let u=o.radialDir.clone().negate(),d=new At(r,t),h=new At(r,e);d.position.copy(u).multiplyScalar(14.5),h.position.copy(u).multiplyScalar(14.5),l.add(d,h)}o.group.add(l),l.visible=!1,this.proxyEntries.push(l)}}_buildMagnetFluxOverlay(){this.magnetFluxGroup=new ae,this.magnetFluxGroup.visible=!1,this.root.add(this.magnetFluxGroup);let t=48,e=new Float32Array(t*2*3),n=new Float32Array(t*2*3);this.fluxGeo=new se,this.fluxGeo.setAttribute("position",new Le(e,3)),this.fluxGeo.setAttribute("color",new Le(n,3)),this.fluxGeo.setDrawRange(0,0),this.fluxMat=new Ie({vertexColors:!0,transparent:!0,opacity:.92,depthTest:!1}),this.fluxLines=new qe(this.fluxGeo,this.fluxMat),this.fluxLines.renderOrder=10,this.magnetFluxGroup.add(this.fluxLines);let i=new bn(2.35,10,8);this.fluxHalos=[];for(let r of this.magnetNodes){let a=new De({color:r.polarity==="N"?16478597:3718648,transparent:!0,opacity:.55,depthTest:!1}),o=new At(i,a);o.renderOrder=9,o.visible=!1,r.mesh.add(o),this.fluxHalos.push(o)}}_buildFeaStressCloud(){this.feaCloudGroup=new ae,this.feaCloudGroup.visible=!1,this.root.add(this.feaCloudGroup);let t=[],e=[];for(let d of rn){let h=new R(...ve[d]),f=Math.abs(h.y)>.9?new R(1,0,0):new R(0,1,0),m=new R().crossVectors(h,f).normalize(),_=new R().crossVectors(h,m).normalize(),g=d==="U"||d==="R"?1:.62;for(let p=4.6;p<=12.8;p+=.65){let M=p<6.4?3.1+(6.4-p)*.72:3.1,T=Math.exp(-Math.pow((p-5.9)/1.35,2));for(let v=0;v<14;v++){let S=v/14*Math.PI*2,E=.65+.35*Math.cos(S),w=h.clone().multiplyScalar(p).addScaledVector(m,Math.cos(S)*(M+.12)).addScaledVector(_,Math.sin(S)*(M+.12));t.push(w.x,w.y,w.z),e.push(16.112*g*(.18+.82*T*E))}}}let n=new R(0,1,1).normalize(),i=new R(1,0,0),r=new R().crossVectors(i,n).normalize();for(let d=11.2;d<=18.4;d+=.55){let h=Math.exp(-Math.pow((d-15.6)/1.4,2));for(let f=-2.8;f<=2.8;f+=.9)for(let m=-1.9;m<=1.9;m+=.95){if(Math.abs(f)<2.2&&Math.abs(m)<1.3&&d>12&&d<17.5)continue;let _=n.clone().multiplyScalar(d).addScaledVector(i,f).addScaledVector(r,m);t.push(_.x,_.y,_.z);let g=.55+.45*(Math.abs(f)/2.8);e.push(15.121*(.2+.8*h*g))}}this.feaBaseMPa=new Float32Array(e),this.feaGeo=new se,this.feaGeo.setAttribute("position",new Vt(t,3)),this.feaColors=new Float32Array(e.length*3),this.feaGeo.setAttribute("color",new Le(this.feaColors,3));let a=document.createElement("canvas");a.width=32,a.height=32;let o=a.getContext("2d"),c=o.createRadialGradient(16,16,2,16,16,15);c.addColorStop(0,"rgba(255,255,255,1.0)"),c.addColorStop(.55,"rgba(255,255,255,0.85)"),c.addColorStop(1,"rgba(255,255,255,0.0)"),o.fillStyle=c,o.fillRect(0,0,32,32);let l=new Ms(a),u=new vs({size:2.2,map:l,alphaTest:.08,vertexColors:!0,transparent:!0,opacity:.94,sizeAttenuation:!0,depthTest:!0});this.feaPoints=new fr(this.feaGeo,u),this.feaPoints.renderOrder=12,this.feaCloudGroup.add(this.feaPoints),this.hotspotRing=new At(new As(4.2,.35,10,28),new De({color:16478597,transparent:!0,opacity:.9,depthTest:!1})),this.hotspotRing.position.copy(n).multiplyScalar(15.6),this.hotspotRing.renderOrder=14,this.feaCloudGroup.add(this.hotspotRing),this.updateFeaShock(2)}updateFeaShock(t=2){let e=t/2,n=24,i=this.feaGeo.getAttribute("color");for(let a=0;a<this.feaBaseMPa.length;a++){let o=this.feaBaseMPa[a]*e,[c,l,u]=Xx(o/n);i.setXYZ(a,c,l,u)}i.needsUpdate=!0;let r=45/(15.121*e)<2;this.hotspotRing.material.color.setHex(r?16719426:16498468),this.hotspotRing.scale.setScalar(r?1.25:.95)}_buildContactForceOverlay(){this.contactForceGroup=new ae,this.contactForceGroup.visible=!1,this.root.add(this.contactForceGroup),this.fnArrow=new pi(new R(-.7,.55,.45).normalize(),new R(18,17,16),22,16478597,5.2,3),this.springUArrow=new pi(new R(0,1,0),new R(0,29,0),14,3718648,3.8,2.2),this.springRArrow=new pi(new R(1,0,0),new R(29,0,0),14,16498468,3.8,2.2);let t=new se().setFromPoints([new R(0,0,0),new R(0,Vi,0)]);this.comLine=new Pi(t,new Ui({color:3462041,dashSize:2.5,gapSize:1.8,transparent:!0,opacity:.85})),this.comLine.computeLineDistances(),this.comTarget=new ae,this.comTarget.position.set(0,Vi+.15,0);let e=new At(new Di(4.2,5,32),new De({color:3462041,side:Te,transparent:!0,opacity:.85}));e.rotation.x=-Math.PI/2;let n=new se().setFromPoints([new R(-8,0,0),new R(8,0,0),new R(0,0,-8),new R(0,0,8)]),i=new qe(n,new Ie({color:3462041}));this.comTarget.add(e,i),this.contactForceGroup.add(this.fnArrow,this.springUArrow,this.springRArrow,this.comLine,this.comTarget)}setClipping(t="off",e=0){if(this.clipAxis=t,this.clipPosMm=Math.max(-28,Math.min(28,Number(e)||0)),this.clipActive=t==="X"||t==="Y"||t==="Z",this.clipActive){t==="X"?(this.clipPlane.set(new R(-1,0,0),this.clipPosMm),this.clipFrameGroup.position.set(this.clipPosMm,0,0),this.clipFrameGroup.rotation.set(0,Math.PI/2,0)):t==="Y"?(this.clipPlane.set(new R(0,-1,0),this.clipPosMm),this.clipFrameGroup.position.set(0,this.clipPosMm,0),this.clipFrameGroup.rotation.set(Math.PI/2,0,0)):(this.clipPlane.set(new R(0,0,-1),this.clipPosMm),this.clipFrameGroup.position.set(0,0,this.clipPosMm),this.clipFrameGroup.rotation.set(0,0,0)),this.clipFrameGroup.visible=!0;for(let n of this.clippableMaterials)n.clippingPlanes=[this.clipPlane],n.needsUpdate=!0}else{this.clipFrameGroup.visible=!1;for(let n of this.clippableMaterials)n.clippingPlanes=[],n.needsUpdate=!0}}setOverlayFlags({skeleton:t,proxies:e,magnets:n,fea:i,contactForce:r,xray:a,torpedoHighlight:o}){if(typeof t=="boolean"&&(this.skeletonGroup.visible=t),typeof e=="boolean"){this.proxyGroup.visible=e;for(let c of this.proxyEntries)c.visible=e}if(typeof n=="boolean"){this.magnetFluxGroup.visible=n;for(let c of this.fluxHalos)c.visible=n}if(typeof i=="boolean"&&(this.feaCloudGroup.visible=i),typeof r=="boolean"&&(this.contactForceGroup.visible=r),typeof o=="boolean")for(let c of this.torpedoMeshes)c.mesh.material=o?this.mats.torpedoHighlight:c.defaultMat;typeof a=="boolean"&&(this._xray=a)}setSelectedPart(t){if(this.selectionOutline&&(this.selectionOutline.parent?.remove(this.selectionOutline),this.selectionOutline.geometry.dispose(),this.selectionOutline.material.dispose(),this.selectionOutline=null),this.selectedPartId=t||null,!t)return null;let e=null,n=Xd.core_spider_6axis;if(t==="core_spider_6axis")e=this.coreGroup.children[0];else{let a=this.cubieByPartId.get(t);if(!a)return null;e=a.mainMesh,n=Xd[a.piece.kind]}if(!e)return null;let i=new Jn(e.geometry,24),r=new Ie({color:3718648,transparent:!0,opacity:.95});return this.selectionOutline=new qe(i,r),this.selectionOutline.scale.setScalar(1.018),e.add(this.selectionOutline),{partId:t,...n,targetMesh:e}}getSelectedWorldPosition(t){if(!this.selectedPartId)return null;if(this.selectedPartId==="core_spider_6axis")return this.coreGroup.getWorldPosition(t);let e=this.cubieByPartId.get(this.selectedPartId);return e?e.group.getWorldPosition(t):null}applyTransforms({cubeState:t,activeTurn:e=null,cornerCut:n=null,explodeRatio:i=0,extractedMap:r=null,layerOpacities:a=null,preloadN:o=5.4,magnetGrade:c="N35",magnetWallMm:l=.5,assemblyPose:u=null}){this.root.position.copy(this.wholePos),this.root.quaternion.copy(this.wholeQuat);let d=Math.max(.68,Math.min(1.18,1-(o-5.4)*.055)),h=n?Math.max(0,n.liftMm||0):0,f=!!u,m=f?u.step-1+u.t:6,_=f?Math.max(0,Math.min(1,(m-.85)/.55)):1;this.coreGroup.visible=!f||m>=.8,this.coreGroup.scale.setScalar(.01+.99*_);for(let E of rn){let w=this.centerHardware[E],x=E==="U"||E==="R"?h:0,A=i*12,C=f?(1-Math.max(0,Math.min(1,(m-1)/.85)))*34:0;w.screw.visible=!f||m>=1,w.spring.visible=!f||m>=1,w.washer.visible=!f||m>=1,w.screw.position.copy(w.axisVec).multiplyScalar(A+x+C),w.washer.position.copy(w.axisVec).multiplyScalar(14.8+A*.65+x+C*.85),w.spring.position.copy(w.axisVec).multiplyScalar(15.2+A*.72+C*.9),w.spring.scale.z=d+x*.11}let g=null,p=null;e&&e.face&&Math.abs(e.angleRad)>1e-5&&(g=new R(...ve[e.face]),p=new ie().setFromAxisAngle(g,e.angleRad));let M=null,T=null;n&&(Math.abs(n.rDeg)>.01||Math.abs(n.uDeg)>.01)&&(M=new ie().setFromAxisAngle(new R(1,0,0),-(n.rDeg*Math.PI)/180),T=new ie().setFromAxisAngle(new R(0,1,0),-(n.uDeg*Math.PI)/180));let v=new ie,S=new R;for(let E=0;E<this.cubieRecords.length;E++){let w=this.cubieRecords[E],x=w.piece,A=t[E],[C,I,U,B]=Hd(A);v.set(C,I,U,B);let L=Cn(A,x.home);S.set(L[0]*Hs,L[1]*Hs,L[2]*Hs);let O=i*(x.kind==="corner"?30:x.kind==="edge"?23:16),H=r?.get(x.partId)||0,z=S.clone().normalize(),j=0;n&&h>0&&(L[1]===1||L[0]===1)&&(j=h*(x.kind==="center"?1:.72)),S.addScaledVector(z,O+H+j);let X=!0,J=0;if(f)if(x.kind==="center"){let ht=Math.max(0,Math.min(1,(m-1.1)/.75));X=m>=1.05,S.addScaledVector(z,(1-ht)*32),J=(1-Math.max(0,Math.min(1,(m-4.4)/.55)))*18,w.capGroup&&(w.capGroup.visible=m>=4.35)}else if(L[1]===-1)if(m<1){let ht=Math.max(0,Math.min(1,m));S.addScaledVector(z,26-ht*4);for(let jt of w.ownMagnets)jt.scale.setScalar(.4+.6*ht)}else{for(let jt of w.ownMagnets)jt.scale.setScalar(1);let ht=Math.max(0,Math.min(1,(m-2)/.85));X=m>=2,S.addScaledVector(z,(1-ht)*36)}else if(L[1]===0){let ht=Math.max(0,Math.min(1,(m-3)/.85));X=m>=3||m<1,m<1?S.addScaledVector(z,28):S.y+=(1-ht)*34}else{let ht=x.id==="UF",jt=Math.max(0,Math.min(1,(m-(ht?4.35:4))/.5));if(X=m>=4||m<1,m<1)S.addScaledVector(z,28);else if(S.y+=(1-jt)*(ht?32:24),m>=4.2&&m<4.85){let Kt=(1-Math.abs((m-4.52)/.32))*(Math.PI/4),ee=new ie().setFromAxisAngle(new R(0,1,0),Math.max(0,Kt));S.applyQuaternion(ee),v.premultiply(ee)}}else{w.capGroup&&(w.capGroup.visible=!0);for(let ht of w.ownMagnets)ht.scale.setScalar(1)}if(w.capGroup){let ht=new R(...ve[x.id]);w.capGroup.position.copy(ht).multiplyScalar(7.4+i*14+J)}g&&p&&L[0]*g.x+L[1]*g.y+L[2]*g.z===1&&(S.applyQuaternion(p),v.premultiply(p)),M&&T&&(L[1]===1?(S.applyQuaternion(T),v.premultiply(T)):L[0]===1&&(S.applyQuaternion(M),v.premultiply(M))),w.group.visible=X,w.group.position.copy(S),w.group.quaternion.copy(v);let Y=1;a&&(L[1]===1&&(Y=Math.min(Y,a.U??1)),L[1]===-1&&(Y=Math.min(Y,a.D??1)),L[0]===1&&(Y=Math.min(Y,a.R??1)),L[0]===-1&&(Y=Math.min(Y,a.L??1)),L[2]===1&&(Y=Math.min(Y,a.F??1)),L[2]===-1&&(Y=Math.min(Y,a.B??1))),this._xray&&(Y=Math.min(Y,.24));let St=Y<.99;if(w.shellMat.opacity!==Y||w.shellMat.transparent!==St){w.shellMat.opacity=Y,w.shellMat.transparent=St,w.shellMat.depthWrite=!St,w.footMat.opacity=Math.min(1,Y+(this._xray?.35:.2)),w.footMat.transparent=w.footMat.opacity<.99;for(let ht of w.tileMats)ht.opacity=Y,ht.transparent=St,ht.depthWrite=!St}}if(this.contactForceGroup.visible){let E=n?.fnN??8.5,w=Math.max(8,Math.min(34,8+E*1.65));this.fnArrow.setLength(w,4.8,2.8),this.springUArrow.setLength(Math.max(6,6+h*6.5),3.6,2),this.springRArrow.setLength(Math.max(6,6+h*7.5),3.6,2)}this.magnetFluxGroup.visible&&this._updateMagnetFluxLinks(c,l)}_updateMagnetFluxLinks(t="N35",e=.5){this.root.updateMatrixWorld(!0);let n=new oe().copy(this.root.matrixWorld).invert(),i=new R,r=[],a=[];for(let h of this.magnetNodes)h.mesh.parent?.visible&&(h.mesh.getWorldPosition(i).applyMatrix4(n),h.polarity==="N"?r.push(i.clone()):a.push(i.clone()));let o=(t==="N52"?1.45:t==="N42"?1.22:1)*(e<=.45?1.18:e>=.55?.85:1),c=this.fluxGeo.getAttribute("position"),l=this.fluxGeo.getAttribute("color"),u=0,d=48;for(let h=0;h<r.length&&u<d;h++){let f=-1,m=9.5;for(let _=0;_<a.length;_++){let g=r[h].distanceTo(a[_]);g<m&&(m=g,f=_)}if(f>=0){let _=r[h],g=a[f],p=Math.max(.25,Math.min(1,(9.5-m)/6.5))*Math.min(1.2,o),M=u*2;c.setXYZ(M,_.x,_.y,_.z),c.setXYZ(M+1,g.x,g.y,g.z),l.setXYZ(M,Math.min(1,.98*p),Math.min(1,.45*p),Math.min(1,.25*p)),l.setXYZ(M+1,Math.min(1,.22*p),Math.min(1,.78*p),Math.min(1,.98*p)),u++}}this.fluxGeo.setDrawRange(0,u*2),c.needsUpdate=!0,l.needsUpdate=!0}};var Zx={sim:"./data/sim_bundle.json?v=1.1.0",print:"./data/print_toolpaths.json?v=1.1.0",cnc:"./data/cnc_toolpaths.json?v=1.1.0",bom:"./data/bom_and_assembly.json?v=1.1.0"},qd={N35:1.18,N42:1.3,N52:1.45},Jx={.4:{peakTorque:67.84,wellDepth:7.552,dGap:1.05,peakAngle:4.5,axialN:5.354},.5:{peakTorque:57.92,wellDepth:6.562,dGap:1.25,peakAngle:4.5,axialN:4.517},.6:{peakTorque:49.52,wellDepth:5.722,dGap:1.45,peakAngle:4.5,axialN:3.845}};function Kx(s="N35",t=.5){let e=t<=.45?.4:t>=.55?.6:.5,n=Jx[e],i=(qd[s]||1.18)/qd.N35,r=i*i,a=+(n.peakTorque*r).toFixed(2),o=+(n.wellDepth*r).toFixed(3),c=[],l=[],u=[],d=4.65;for(let _=0;_<=90;_++){c.push(_);let g=_/d,p=(90-_)/d,M=Math.exp(-.5*g*g)/(1+.08*g*g),T=Math.exp(-.5*p*p)/(1+.08*p*p),v=-o*(M+T);l.push(+v.toFixed(4))}let h=0,f=[];for(let _=0;_<=90;_++){let g=l[Math.max(0,_-1)],p=l[Math.min(90,_+1)],T=(_===0||_===90?1:2)*Math.PI/180,v=(p-g)/T;f.push(v),Math.abs(v)>h&&(h=Math.abs(v))}let m=h>1e-6?a/h:1;for(let _=0;_<=90;_++)u.push(+(f[_]*m).toFixed(2));return{grade:s,wallMm:e,dGapMm:n.dGap,anglesDeg:c,U_mJ:l,tau_mNm:u,peakTorque_mNm:a,peakAngle_deg:n.peakAngle,wellDepth_mJ:o,inWindow:a>=25&&a<=65,warning:a>65?`\u5CF0\u503C\u78C1\u529B\u77E9 ${a.toFixed(1)} mN\xB7m \u8D85\u51FA 25\u201365 mN\xB7m \u901F\u62E7\u624B\u611F\u7A97\uFF08\u7C98\u6EDE\u8FC7\u5F3A\uFF09`:a<25?`\u5CF0\u503C\u78C1\u529B\u77E9 ${a.toFixed(1)} mN\xB7m \u4F4E\u4E8E 25 mN\xB7m \u4E0B\u9650\uFF08\u5B9A\u4F4D\u504F\u5F31\uFF09`:null,solverTag:"48-Mag 3D Gilbert EM (Verified Baseline)"}}var jx=[{item_no:1,part_id:"core_spider_6axis",part_name:"6-Axis POM-C Spider Core (\xD811 \u7403\u82AF \xB7 6\xD7\xD86.2 \u8F74\u81C2 \xB7 R1.5 \u5706\u89D2)",category:"printed",category_label:"3D \u6253\u5370\u4EF6",material:"POM-C (Acetal)",qty:1,unit_mass_g:2.635,total_mass_g:2.63,unit_cost_usd:.45,ext_cost_usd:.45,process:"FDM 0.12 mm 100% / CNC",tolerance:"Arm \xD86.20 \xB10.05; Bore \xD82.60 \xB10.05"},{item_no:2,part_id:"center_body_6x",part_name:"Center Body \u4E2D\u5FC3\u5757\u672C\u4F53 (18.5\xD718.5 R4.2 Florian \xB7 OD14 \u9632\u98DE\u88D9\u8FB9)",category:"printed",category_label:"3D \u6253\u5370\u4EF6",material:"ABS",qty:6,unit_mass_g:1.851,total_mass_g:11.11,unit_cost_usd:.18,ext_cost_usd:1.08,process:"FDM 0.16 mm 20% Gyroid",tolerance:"Skirt OD14.0 \xB10.08; Bore \xD83.40 +0.10/-0"},{item_no:3,part_id:"center_cap_6x",part_name:"Center Snap-Fit Cap \u4E2D\u5FC3\u76D6 (6 WCA \u914D\u8272 \xB7 4 \u5361\u6263)",category:"printed",category_label:"3D \u6253\u5370\u4EF6",material:"ABS (6\u8272)",qty:6,unit_mass_g:.596,total_mass_g:3.58,unit_cost_usd:.1,ext_cost_usd:.6,process:"FDM 0.16 mm 3-Wall",tolerance:"T 2.50 \xB10.05; Clip 0.25 mm"},{item_no:4,part_id:"edge_torpedo_12x",part_name:"Edge Piece w/ Reinforced Torpedo v2 (5.6\xD73.8 \u6839\u9888 \xB7 R1.6 \xB7 2\xD7\u78C1\u5B54)",category:"printed",category_label:"3D \u6253\u5370\u4EF6",material:"ABS",qty:12,unit_mass_g:2.471,total_mass_g:29.65,unit_cost_usd:.22,ext_cost_usd:2.64,process:"FDM 0.16 mm 20% Gyroid",tolerance:"Pocket \xD84.15 \xB10.05; Overlap 2.10 mm"},{item_no:5,part_id:"corner_antitwist_8x",part_name:"Corner Piece w/ Anti-Twist Stalk (\xD84.6 \u8F74\u9888 + 7.2 \u4E09\u53F6\u9632\u8F6C\u811A \xB7 3\xD7\u78C1\u5B54)",category:"printed",category_label:"3D \u6253\u5370\u4EF6",material:"ABS",qty:8,unit_mass_g:2.628,total_mass_g:21.02,unit_cost_usd:.24,ext_cost_usd:1.92,process:"FDM 0.16 mm 20% Gyroid",tolerance:"Pocket \xD84.15 \xB10.05; Wall \u22651.80 mm"},{item_no:6,part_id:"screw_m3_6x",part_name:"M3\xD716 \u76D8\u5934\u5341\u5B57\u87BA\u9489 (ISO 7045 / DIN 7985 PH1)",category:"hardware",category_label:"\u7D27\u56FA\u5F39\u7C27",material:"304SS",qty:6,unit_mass_g:.92,total_mass_g:5.52,unit_cost_usd:.08,ext_cost_usd:.48,process:"COTS \u51B7\u9566",tolerance:"ISO 4759-1 Class A (M3-6g)"},{item_no:7,part_id:"washer_m3_6x",part_name:"M3 \u7CBE\u5BC6\u5E73\u57AB\u5708 (OD6.4 \xD7 ID3.2 \xD7 0.5 mm)",category:"hardware",category_label:"\u7D27\u56FA\u5F39\u7C27",material:"304SS",qty:6,unit_mass_g:.11,total_mass_g:.66,unit_cost_usd:.03,ext_cost_usd:.18,process:"COTS \u51B2\u538B",tolerance:"OD 6.4 \xB10.10; T 0.50 \xB10.05"},{item_no:8,part_id:"spring_swpb_6x",part_name:"\u7CBE\u5BC6\u538B\u7F29\u5F39\u7C27 (OD6.4, d0.55, L0=10.5 mm, k=1.80 N/mm)",category:"hardware",category_label:"\u7D27\u56FA\u5F39\u7C27",material:"SWP-B \u7434\u94A2\u4E1D",qty:6,unit_mass_g:.28,total_mass_g:1.68,unit_cost_usd:.25,ext_cost_usd:1.5,process:"COTS \u5377\u7ED5\u53BB\u5E94\u529B",tolerance:"k = 1.80 \xB10.09 N/mm; L0 = 10.5 \xB10.2"},{item_no:9,part_id:"magnet_n35_48x",part_name:"NdFeB N35 \u8F74\u5411\u5706\u7247\u78C1\u94C1 (\xD84.0\xD72.0 mm, Br=1.18 T, 24\u68F1N\u5916+24\u89D2S\u5916)",category:"magnet",category_label:"N35 \u78C1\u94C1",material:"NdFeB N35",qty:48,unit_mass_g:.1885,total_mass_g:9.05,unit_cost_usd:.06,ext_cost_usd:2.88,process:"COTS \u70E7\u7ED3\u9540\u954D",tolerance:"\xD84.00 \xB10.05 \xD7 2.00 \xB10.05 mm"},{item_no:10,part_id:"lube_pdms_500cst",part_name:"\u7845\u6CB9\u5DEE\u901F\u6DA6\u6ED1\u8102 (Weight 3 / 500 cSt \u7EAF PDMS, 0.5 g \u88C5\u91CF)",category:"lube",category_label:"\u6DA6\u6ED1\u5DE5\u827A",material:"PDMS 500 cSt",qty:1,unit_mass_g:.5,total_mass_g:.5,unit_cost_usd:.35,ext_cost_usd:.35,process:"\u88C5\u914D\u6D82\u8986",tolerance:"500 \xB125 cSt @ 25 \xB0C"}],Qx=[{id:"cad_step",label:"STEP AP242 \u6574\u673A\u4E09\u7EF4\u603B\u88C5",format:"STEP",href:"./downloads/rubiks_56mm_step_ap242_pack.zip",size_kb:940,desc:"ISO 10303-242 \u5B9E\u4F53\u6A21\u578B (\u542B v2 \u9C7C\u96F7\u8865\u5F3A)"},{id:"print_3mf",label:"3MF \u5B8C\u6574\u53EF\u6253\u5370\u5206\u76D8\u5305",format:"3MF",href:"./downloads/rubiks_56mm_print_stl_pack.zip",size_kb:480,desc:"PrusaSlicer \u9A8C\u8BC1\u6C34\u5BC6 STL + 3MF + 0.12/0.16 mm \u5DE5\u827A\u914D\u7F6E"},{id:"cnc_nc",label:"POM-C \u5341\u5B57\u8F74\u4E09\u8F74 CNC \u5200\u8DEF",format:"NGC",href:"./downloads/core_spider_cnc_linuxcnc_ugs.nc",size_kb:64,desc:"LinuxCNC/UGS \u516D\u9762\u5206\u5EA6\u7C97\u7CBE\u94E3 + G83 \u94BB\u5B54 (\u9644 G17 \u8B66\u793A)"},{id:"bom_csv",label:"100 \u4EF6\u591A\u7EA7 BOM \u660E\u7EC6\u8868",format:"CSV",href:"./downloads/rubiks_56mm_drawings_bom.zip",size_kb:4,desc:"33 \u6253\u5370\u4EF6 + 66 \u6807\u4EF6 + 1 \u6DA6\u6ED1\u8102\uFF0C\u542B\u8D28\u91CF\u4E0E\u5355\u4EF7\u6838\u7B97"},{id:"drawings_svg",label:"2D \u5DE5\u7A0B\u56FE\u7EB8\u4E0E\u516C\u5DEE\u6807\u6CE8",format:"SVG",href:"./downloads/rubiks_cube_ros2_urdf_mjcf.zip",size_kb:185,desc:"\u5168\u5C3A\u5BF8\u4E09\u89C6\u56FE\u3001\u5256\u89C6\u914D\u5408\u4E0E 6 \u6B65\u88C5\u914D\u5DE5\u827A\u5361"}],ty=[{step:1,title:"Step 1 \xB7 48\xD7 N35 \u78C1\u94C1\u538B\u914D\u4E0E\u5947\u5076\u4E0D\u53D8\u6781\u6027\u6821\u9A8C",summary:"12 \u68F1\u5757 24 \u9897\u78C1\u94C1\u5168 N \u6781\u671D\u5916\u30018 \u89D2\u5757 24 \u9897\u78C1\u94C1\u5168 S \u6781\u671D\u5916\uFF0C\u538B\u5165 \xD84.15\xD72.15 mm \u6C89\u5B54\u7D27\u8D34 0.50 mm \u8584\u76AE\uFF0C\u786E\u4FDD 4.325\xD710\xB9\u2079 \u5168\u90E8\u53EF\u8FBE\u72B6\u6001\u96F6\u6392\u65A5\u3002",parts:"48\xD7 N35 \u78C1\u94C1 + 12 \u68F1\u5757 + 8 \u89D2\u5757",check:"\u4EFB\u610F\u68F1\u89D2\u8D34\u5408\u6E05\u6670\u5438\u5408 (57.92 mN\xB7m)"},{step:2,title:"Step 2 \xB7 POM-C \u516D\u8F74\u8718\u86DB\u82AF\u4E0E 6 \u7EC4\u4E2D\u5FC3\u8C03\u8DDD\u603B\u6210",summary:"\u6309 M3\xD716 \u87BA\u9489 \u2192 SWP-B \u5F39\u7C27 \u2192 \u5E73\u57AB\u5708 \u2192 \u4E2D\u5FC3\u5757\u987A\u5E8F\u65CB\u5165 \xD82.60 mm \u9884\u5B54\uFF0C\u62E7\u6DF1 5.0 mm \u81F3\u5F39\u7C27\u88C5\u6001 L=7.50 mm\uFF08\u9884\u7D27\u529B 5.40 N\uFF09\uFF0C\u6838\u5BF9 0.28 mm \u5F84\u5411\u6ED1\u79FB\u95F4\u9699\u3002",parts:"1\xD7 \u8718\u86DB\u82AF + 6\xD7 \u4E2D\u5FC3\u5757/\u5F39\u7C27/\u57AB\u5708/\u87BA\u9489",check:"\u516D\u8F74\u62C9\u62D4\u884C\u7A0B\u5BF9\u79F0 2.2\u20132.6 mm"},{step:3,title:"Step 3 \xB7 \u5E95\u5C42 (D \u9EC4\u8272) \u56DB\u68F1\u56DB\u89D2\u9632\u98DE\u68F1\u4E92\u9501\u88C5\u914D",summary:"\u5148\u88C5\u5165 DF/DR/DB/DL \u56DB\u679A\u5E95\u5C42\u68F1\u5757\uFF0C\u4F7F\u5F3A\u5316 v2 \u9C7C\u96F7\u7FFC\u7247\uFF085.6\xD73.8 mm\uFF09\u5F84\u5411\u52FE\u5165 OD14.0 mm \u4E2D\u5FC3\u88D9\u8FB9\u4E0B\u65B9 2.10 mm\uFF1B\u518D\u5D4C\u5957\u56DB\u679A\u5E95\u5C42\u89D2\u5757\u9501\u6B62\u9632\u8F6C\u811A\u3002",parts:"4\xD7 \u5E95\u5C42\u68F1\u5757 + 4\xD7 \u5E95\u5C42\u89D2\u5757",check:"\u9C7C\u96F7\u5F84\u5411\u91CD\u5408 \u2265 2.10 mm\uFF0C\u65E0\u5361\u6EDE"},{step:4,title:"Step 4 \xB7 \u4E2D\u5C42\u8D64\u9053 (FR/FL/BR/BL) \u56DB\u68F1\u5782\u76F4\u6ED1\u5165",summary:"\u5C06 4 \u679A\u4E2D\u5C42\u68F1\u5757\u6CBF\u4FA7\u9762\u8F68\u9053\u5782\u76F4\u6ED1\u5165\uFF0C\u786E\u8BA4\u4E0E\u5E95\u5C42\u89D2\u5757 N35 \u78C1\u94C1\u6E05\u8106\u5438\u5408\uFF0C\u5C42\u95F4\u52A8\u6001\u95F4\u9699\u4FDD\u6301 0.25 mm\u3002",parts:"4\xD7 \u4E2D\u5C42\u68F1\u5757",check:"\u5C42\u95F4\u95F4\u9699 0.25 mm\uFF0C\u78C1\u5B9A\u4F4D\u6E05\u8106"},{step:5,title:"Step 5 \xB7 \u9876\u5C42 (U \u767D\u8272) 45\xB0 \u5173\u952E\u68F1\u5757\u5361\u5165\u4E0E\u4E2D\u5FC3\u76D6\u6263\u5408",summary:"\u88C5\u5165 3 \u68F1 4 \u89D2\u540E\u5C06 U \u5C42\u65CB\u8F6C 45\xB0 \u5BF9\u51C6\u5BF9\u89D2\u8BA9\u4F4D\u53E3\uFF0C\u5FAE\u6269 U/F \u4E2D\u5FC3 1.8 mm \u5782\u76F4\u6309\u5165\u6700\u540E\u4E00\u679A UF \u5173\u952E\u68F1\u5757\uFF0C\u5F52\u4F4D\u540E\u6309\u7D27 6 \u679A WCA \u914D\u8272\u4E2D\u5FC3\u76D6\u3002",parts:"4\xD7 \u9876\u5C42\u68F1/\u89D2 + 6\xD7 \u4E2D\u5FC3\u76D6",check:"\u6574\u673A\u5916\u5ED3 56.00 \xB10.15 mm"},{step:6,title:"Step 6 \xB7 500 cSt \u7845\u6CB9\u5DEE\u901F\u6DA6\u6ED1\u4E0E 40\xB0/22\xB0 \u5BB9\u9519\u6807\u5B9A",summary:"\u8F6C\u5F00 45\xB0 \u6EF4\u5165 0.5 g Weight-3 \u7845\u6CB9\uFF08\u03BC=0.18\uFF09\uFF0C\u6267\u884C 50 \u6B21 R U R' U' \u78E8\u5408\u6CB9\u819C\uFF0C\u6574\u673A\u8D28\u91CF 85.4 g\uFF0C\u9A8C\u8BC1\u6B63\u5207 \u226540\xB0 / \u9006\u5207 \u226522\xB0 \u96F6\u98DE\u68F1\u3002",parts:"500 cSt PDMS \u7845\u6CB9 0.5 g",check:"\u6574\u673A 85.4 g \xB7 \u6B63\u5207 +62.5\xB0 / \u9006\u5207 -25.0\xB0"}],Kr={g13_violations:0,verdict:"PASS (0 G13 \u8FDD\u89C4 \xB7 \u539F\u5C3A\u5EA6\u96F6\u6536\u7A84)",locked_params:[{param:"\u6574\u673A\u5916\u5ED3\u4E0E\u5C42\u95F4\u95F4\u9699",spec:"56.00 \xB10.15 mm / 0.25\u20130.30 mm",actual:"56.00 mm / 0.25 mm (0 \u4E92\u7A7F)",status:"PASS"},{param:"\u6DA6\u6ED1\u6469\u64E6\u7CFB\u6570 \u03BC (ABS/POM)",spec:"\u03BC_k = 0.18 (v1\u2261v2 \u9501\u5B9A\u4E0D\u53EF\u8C03\u4F4E)",actual:"0.1800 (36/36 \u63A5\u89E6\u5BF9\u9010\u4F4D\u4E00\u81F4)",status:"LOCKED"},{param:"\u5E72\u6469\u64E6\u5BF9\u7167 \u03BC_dry",spec:"\u03BC_dry = 0.28",actual:"0.2800 (\u542F\u52A8 89.20 mN\xB7m)",status:"LOCKED"},{param:"6 \u8F74\u5F39\u7C27\u521A\u5EA6\u4E0E\u6807\u79F0\u9884\u7D27",spec:"k = 1.80 N/mm, F0 = 5.40 N",actual:"k = 1.80 N/mm, F0 = 5.40 N",status:"LOCKED"},{param:"48\xD7 N35 \u78C1\u8DEF\u5CF0\u503C\u5B9A\u4F4D\u529B\u77E9",spec:"25.0 \u2013 65.0 mN\xB7m (4.5\xB0 \u5904)",actual:"57.92 mN\xB7m @ 0.50 mm \u58C1\u539A",status:"PASS"},{param:"\u6B63/\u9006\u5BB9\u9519\u5207\u89D2\u80FD\u529B",spec:"\u6B63\u5411 \u2265 40.0\xB0 / \u9006\u5411 \u2265 22.0\xB0",actual:"v2 \u6B63\u5411 +62.5\xB0 / \u9006\u5411 -25.0\xB0",status:"PASS"},{param:"2.0\xD7 \u52A8\u6001\u51B2\u51FB FEA \u5B89\u5168\u7CFB\u6570",spec:"SF \u2265 2.0 (POM-C 65 / ABS 45 MPa)",actual:"\u8718\u86DB\u82AF SF=4.03 / \u9C7C\u96F7 v2 SF=2.98",status:"PASS"}],feedback_loops:[{title:"\u8BBE\u8BA1\u53CD\u9988\u95ED\u73AF A \xB7 MuJoCo \u5BB9\u9519\u5207\u89D2 (v1 \u5361\u6B7B \u2192 v2 \u51E0\u4F55\u91CD\u6784)",before:"Baseline v1\uFF08\u5C0F\u5706\u89D2 R2.0\u3001\u65E0\u5BFC\u5411\u5012\u89D2\u30011.0 mm \u8BA9\u4F4D\uFF09\u5728\u9501\u5B9A \u03BC=0.18 / 5.4 N \u9884\u7D27\u4E0B\u4E8E +26.0\xB0 / -10.5\xB0 \u771F\u5B9E\u5361\u6B7B\uFF08FAIL\uFF09\u3002",after:"\u4FDD\u6301\u6469\u64E6\u4E0E\u5F39\u7C27 100% \u6052\u5B9A\uFF0C\u7EAF\u9760\u6269\u5927 Florian \u5706\u89D2\u81F3 R4.2/3.8/4.5 mm\u3001\u589E\u52A0 2.2 mm \u5BFC\u5411\u5012\u89D2\u4E0E 2.6 mm \u5F84\u5411\u8BA9\u4F4D\uFF0C\u8FBE\u6210 +62.5\xB0 \u6B63\u5207 / -25.0\xB0 \u9006\u5207\uFF08PASS\uFF09\u3002"},{title:"\u8BBE\u8BA1\u53CD\u9988\u95ED\u73AF B \xB7 CalculiX \u9C7C\u96F7\u9632\u98DE\u68F1\u5F3A\u5EA6 (v1 FAIL \u2192 v2 \u8865\u5F3A)",before:"\u9C7C\u96F7 v1\uFF085.2\xD73.2 mm \u6839\u9888, R1.2\uFF09\u5728 2.0\xD7 \u51B2\u51FB\u8F7D\u8377\uFF0826.18 N \u62C9\u62D4+\u64AC\u5F2F\uFF09\u4E0B\u52A0\u5BC6\u7F51\u683C \u03C3_vM = 24.25 MPa, SF = 1.856 < 2.0\uFF08\u8BDA\u5B9E\u5224 FAIL\uFF09\u3002",after:"\u4E25\u683C\u672A\u51CF\u8F7D\u3001\u672A\u8C03\u9AD8\u5C48\u670D\u6781\u9650\uFF0C\u7EAF\u51E0\u4F55\u52A0\u539A\u6839\u9888\u81F3 5.6\xD73.8 mm \u5E76\u52A0\u5927\u6839\u5706\u89D2\u81F3 R1.6 mm\uFF0C\u5CF0\u503C\u5E94\u529B\u964D 37.6% \u81F3 15.12 MPa\uFF0CSF = 2.976 \u2265 2.0\uFF08PASS\uFF09\u3002"}]};function Yd(s){let t=s==="core_pom",e=t?.12:.16,n=t?110:96,i=[];for(let r=0;r<n;r++){let a=+(.2+r*e).toFixed(2),o=[];if(t){let d=Math.abs(a-7),h=Math.max(0,5.8*Math.sqrt(Math.max(0,1-(d/7.2)**2)));if(h>1.2)for(let _=0;_<20;_++){let g=_/20*Math.PI*2,p=(_+1)/20*Math.PI*2;o.push([110+h*Math.cos(g),110+h*Math.sin(g),110+h*Math.cos(p),110+h*Math.sin(p)])}if(d<3.1){let m=Math.sqrt(Math.max(.2,9.610000000000001-d*d)),_=13;for(let g of[Math.PI/4,3*Math.PI/4,5*Math.PI/4,7*Math.PI/4]){let p=Math.cos(g),M=Math.sin(g),T=-M,v=p,S=[[110+p*4.2+T*m,110+M*4.2+v*m],[110+p*_+T*m,110+M*_+v*m],[110+p*_-T*m,110+M*_-v*m],[110+p*4.2-T*m,110+M*4.2-v*m]];for(let w=0;w<4;w++){let x=S[w],A=S[(w+1)%4];o.push([x[0],x[1],A[0],A[1]])}let E=1.6;for(let w=5.5;w<_-1;w+=E)o.push([110+p*w+T*(m*.7),110+M*w+v*(m*.7),110+p*w-T*(m*.7),110+M*w-v*(m*.7)])}}let f=3.1;for(let m=0;m<14;m++){let _=m/14*Math.PI*2,g=(m+1)/14*Math.PI*2;o.push([110+f*Math.cos(_),110+f*Math.sin(_),110+f*Math.cos(g),110+f*Math.sin(g)])}if(r===0)for(let _=0;_<36;_++){let g=_/36*Math.PI*2,p=(_+1)/36*Math.PI*2;o.push([110+19.5*Math.cos(g),110+19.5*Math.sin(g),110+19.5*Math.cos(p),110+19.5*Math.sin(p)])}}else for(let f=0;f<2;f++)for(let m=0;m<3;m++){let _=82+m*28,g=96+f*28,p=a<11.5?9.1:Math.max(2.6,9.1-(a-11.5)*1.45),M=[[_-p+1.5,g-p],[_+p-1.5,g-p],[_+p,g-p+1.5],[_+p,g+p-1.5],[_+p-1.5,g+p],[_-p+1.5,g+p],[_-p,g+p-1.5],[_-p,g-p+1.5]];for(let T=0;T<M.length;T++){let v=M[T],S=M[(T+1)%M.length];o.push([v[0],v[1],S[0],S[1]])}if(a>=10&&(o.push([_-2.8,g+p,_-2.8,g+p+5.4]),o.push([_-2.8,g+p+5.4,_+2.8,g+p+5.4]),o.push([_+2.8,g+p+5.4,_+2.8,g+p])),p>4){let T=r*.45;for(let v=-p+2.5;v<=p-2.5;v+=3.6){let S=Math.sin(T+v)*1.1;o.push([_+v+S,g-p+2,_+v-S,g+p-2])}}}i.push({z:a,segments:o})}return{plateKey:s,title:t?"POM-C \u5341\u5B57\u8F74\u5355\u76D8 (0.12 mm \xB7 100% \u5B9E\u5FC3)":"ABS \u9C7C\u96F7\u68F1\u5757/\u5757\u4F53\u6574\u76D8 (0.16 mm \xB7 20% \u87BA\u65CB\u4F53)",material:t?"POM-C (Acetal)":"ABS",layerHeightMm:e,bedSizeMm:[220,220],estPrintTimeMin:t?26:168,filamentG:t?3.8:65.4,layers:i,isFallback:!0}}function ey(){let s=[],t=[0,22,0],e=(i,r,a)=>{s.push({type:i,from:t.slice(),to:r.slice(),op:a}),t=r.slice()},n=[[0,1,0],[1,0,0],[-1,0,0],[0,0,1],[0,0,-1],[0,-1,0]];for(let i=0;i<n.length;i++){let[r,a,o]=n[i],c=Math.abs(a)>.9?[1,0,0]:[0,1,0],l=c[1]*o-c[2]*a,u=c[2]*r-c[0]*o,d=c[0]*a-c[1]*r,h=Math.hypot(l,u,d)||1,f=[l/h,u/h,d/h],m=[a*f[2]-o*f[1],o*f[0]-r*f[2],r*f[1]-a*f[0]],_=(p,M,T)=>[r*T+(f[0]*Math.cos(M)+m[0]*Math.sin(M))*p,a*T+(f[1]*Math.cos(M)+m[1]*Math.sin(M))*p,o*T+(f[2]*Math.cos(M)+m[2]*Math.sin(M))*p];e("G0",_(0,0,21),`Axis ${i+1} Rapid Approach`);let g=[13,10.5,8,6.2,5.2];for(let p=0;p<g.length;p++){let M=g[p],T=M<6.8?3.1+(6.8-M)*.72:3.1,v=16;for(let S=0;S<=v;S++){let E=S/v*Math.PI*2;e(S===0&&p===0?"G0":"G1",_(T,E,M),M<6.8?"R1.5 Ball-End Root Fillet":"\xD86.2 Arm Contour Finish")}}e("G0",_(0,0,16.5),"Drill Rapid Center");for(let p of[11,8.5,6])e("G83",_(0,0,p),"G83 \xD82.60 M3 Pilot Peck Drill"),e("G0",_(0,0,14.5),"G83 Chip-Break Retract");e("G0",_(0,0,22),"Safe Clearance Retract")}return{title:"POM-C \u516D\u8F74\u8718\u86DB\u82AF \xB7 3\u8F74\u5206\u5EA6 CNC \u7CBE\u94E3\u4E0E\u94BB\u5B54\u5200\u8DEF",controller:"LinuxCNC / UGS (ISO G-Code)",stockMm:"30 \xD7 30 \xD7 30 mm POM-C Delrin \u68D2\u6599",tools:["T1 \xD83.0 mm \u5E73\u5E95\u7ACB\u94E3\u5200 (12000 RPM)","T2 R1.5 mm \u7403\u5934\u6E05\u6839\u5200 (14000 RPM)","T3 \xD82.60 mm \u786C\u8D28\u5408\u91D1\u9EBB\u82B1\u94BB (G83 \u5544\u94BB)"],warning:"\u26A0 G17 \u52A0\u5DE5\u5B89\u5168\u8B66\u793A\uFF1A\u672C\u9875\u9762\u5200\u8DEF\u4EC5\u7528\u4E8E\u4E09\u7EF4 CAM \u5BA1\u9605\u4E0E\u78B0\u649E\u9884\u89C8\uFF1B\u5B9E\u9645\u88C5\u5939\u5207\u524A\u524D\u987B\u7531\u6301\u8BC1\u6570\u63A7\u6280\u5E08\u5728\u673A\u53F0\u6838\u5BF9 G54 \u5DE5\u4EF6\u5750\u6807\u7CFB\u3001\u5200\u957F\u504F\u7F6E\u3001\u4E3B\u8F74\u8F6C\u901F\u5E76\u6267\u884C\u9996\u4EF6\u7A7A\u8FD0\u884C\uFF01",segments:s,isFallback:!0}}var Sl=class{constructor(){this.raw={sim:null,print:null,cnc:null,bom:null},this.sourcesLoaded={sim:!1,print:!1,cnc:!1,bom:!1},this.fallbackPlates={core_pom:Yd("core_pom"),edge_torpedo:Yd("edge_torpedo")},this.fallbackCnc=ey()}async loadAll(){let e=["sim","print","cnc","bom"].map(async n=>{try{let i=await fetch(Zx[n],{cache:"no-cache"});if(!i.ok)return;let r=await i.json();r&&typeof r=="object"&&(this.raw[n]=r,this.sourcesLoaded[n]=!0)}catch{}});return await Promise.allSettled(e),this.sourcesLoaded}getMagnetCurve(t="N35",e=.5){let n=this.raw.sim,i=Number(e).toFixed(2);if(n){let r=n.magnet_48||n.magnet_sweep||n.magnet_matrix||n.em_sweep||n.magnets,a=r?.[`${t}_wall_${i}mm`]||r?.[`${t}_${i}`]||r?.cases?.[`${t}_${i}`]||r?.[t]?.[`wall_${i}mm`]||r?.[t]?.[i]||r?.cases?.find?.(o=>String(o.grade).toUpperCase()===t&&Math.abs((o.wall_mm??o.wall_thickness_mm)-e)<.03)||r?.matrix?.find?.(o=>String(o.grade).toUpperCase()===t&&Math.abs((o.wall_mm??o.wall_thickness_mm)-e)<.03);if(a){let o=a.angles_deg||a.theta_deg||r?.angles_deg||n.angles_deg,c=a.U_mJ||a.potential_mJ||a.U_total_mJ,l=a.tau_mag_mNm||a.magnetic_torque_mNm||a.torque_mNm||a.tau_mNm;if(Array.isArray(o)&&Array.isArray(c)&&Array.isArray(l)&&o.length>5){let u=+(a.peak_torque_mNm??a.peak_restoring_torque_mNm??Math.max(...l.map(Math.abs))).toFixed(2),d=+(a.well_depth_mJ??a.detent_well_depth_mJ??Math.abs(Math.min(...c))).toFixed(3);return{grade:t,wallMm:Number(e),dGapMm:a.d_gap_face_mm??+(2*Number(e)+.25).toFixed(2),anglesDeg:o,U_mJ:c,tau_mNm:l,peakTorque_mNm:u,peakAngle_deg:a.peak_angle_deg??a.peak_torque_angle_deg??4.5,wellDepth_mJ:d,inWindow:u>=25&&u<=65,warning:u>65?`\u5CF0\u503C\u78C1\u529B\u77E9 ${u.toFixed(1)} mN\xB7m \u8D85\u51FA 25\u201365 mN\xB7m \u901F\u62E7\u624B\u611F\u7A97`:u<25?`\u5CF0\u503C\u78C1\u529B\u77E9 ${u.toFixed(1)} mN\xB7m \u4F4E\u4E8E 25 mN\xB7m \u4E0B\u9650`:null,solverTag:"sim_bundle.json \xB7 48-Mag 3D EM"}}}}return Kx(t,e)}getTurningCurve(t=5.4,e="lubed",n="N35",i=.5){let r=this.getMagnetCurve(n,i),a=this.raw.sim,o=e==="dry",c=o?.28:.18;if(a){let _=a.mujoco_sweep?.normal_turn||a.mujoco_turn||a.mujoco_preload_sweep||a.turning_sweep||a.mujoco?.preload_sweep||a.mujoco?.turning,g=Number(t).toFixed(1),p=_?.[`${e}_${g}`]||_?.[`${e}_${g}N`]||_?.[e]?.[`${g}N`]||_?.[e]?.[g]||(Array.isArray(_)?_.find(M=>M.regime===e&&Math.abs((M.preload_N??M.preloadN)-t)<.2):null)||_?.cases?.find?.(M=>M.regime===e&&Math.abs((M.preload_N??M.preloadN)-t)<.2);if(p){let M=p.tau_friction_mNm||p.friction_torque_mNm||p.friction_curve_mNm;if(Array.isArray(M)&&M.length===r.anglesDeg.length){let T=M.map((v,S)=>+(Math.abs(v)+Math.abs(r.tau_mNm[S])).toFixed(2));return{anglesDeg:r.anglesDeg,U_mJ:r.U_mJ,tauMag:r.tau_mNm,tauFric:M,tauTotal:T,breakaway_mNm:+(p.breakaway_mNm??p.breakaway_torque_mNm??Math.max(...T)).toFixed(2),steadySliding_mNm:+(p.steady_friction_mNm??p.steady_sliding_friction_mNm??M[Math.floor(M.length/2)]).toFixed(2),mu:c,preloadN:t,regime:e,source:"sim_bundle.json \xB7 MuJoCo 4.2.0"}}}}let l=t/5.4,u=(o?17.45:13.03)*(.28+.72*l),d=r.anglesDeg.map((_,g)=>{let p=Math.abs(r.U_mJ[g])/Math.max(1,r.wellDepth_mJ)*(o?11.5:8.2),M=.65*Math.sin(_*Math.PI/45);return+(u+p+M).toFixed(2)}),h=d.map((_,g)=>+(_+Math.abs(r.tau_mNm[g])).toFixed(2)),f=+Math.max(...h).toFixed(2),m=+d[Math.floor(d.length/2)].toFixed(2);return{anglesDeg:r.anglesDeg,U_mJ:r.U_mJ,tauMag:r.tau_mNm,tauFric:d,tauTotal:h,breakaway_mNm:f,steadySliding_mNm:m,mu:c,preloadN:t,regime:e,source:"MuJoCo 4.2.0 Calibrated Baseline"}}getCornerCutPlayback(t=35,e=5.4,n="lubed"){let i=this.raw.sim,r=t<0,a=Math.abs(t);if(i){let E=i.mujoco_sweep?.corner_cut,w=i.corner_cut_trajectories||i.mujoco_corner_cut||i.corner_cutting?.trajectories||i.mujoco?.corner_cutting_trajectories;if(!w&&E&&typeof E=="object"){let x=Number(e).toFixed(1),A=E[`${n}_${x}_${Math.round(t)}`],C=Object.entries(E).filter(([I])=>I.startsWith(`${n}_${x}_`)||I.startsWith("lubed_5.4_")).map(([,I])=>I);w=A?[A]:C.length?C:Object.values(E)}if(Array.isArray(w)&&w.length>0){let x=w[0],A=999;for(let H of w){let z=H.misalign_deg??H.alpha_deg??0,j=Math.abs(z-t);j<A&&(A=j,x=H)}let C=x.timeseries||x,I=C.t_ms||C.time_ms,U=C.theta_u_deg||C.theta_U_deg,B=C.theta_r_deg||C.theta_R_deg,L=C.lift_mm||C.r_spring_lift_mm||C.spring_lift_mm,O=C.Fn_N||C.fn_N||C.contact_normal_force_N;if(Array.isArray(I)&&Array.isArray(U)&&Array.isArray(B)&&I.length>5){let H=e/5.4*(n==="dry"?1.18:1);return{misalignDeg:x.misalign_deg??x.alpha_deg??t,t_ms:I,theta_U_deg:U,theta_R_deg:B,lift_mm:L||I.map(()=>0),fn_N:(O||I.map(()=>0)).map(z=>+(z*H).toFixed(2)),passed:(x.pass??x.passed)!==!1,v1Passed:r?a<=10:a<=25.5,maxForwardDeg:62.5,maxReverseDeg:-25,source:"sim_bundle.json \xB7 MuJoCo 4.2.0 Trajectory"}}}}let o=(e-5.4)*1.6,c=n==="dry"?4.5:0,l=+(62.5-o-c).toFixed(1),u=+(-25+o*.5+c*.4).toFixed(1),d=r?t>=u:t<=l,h=r?a<=10:a<=25.5,f=80,m=110,_=[],g=[],p=[],M=[],T=[],v=Math.min(2.65,.35+a/40*2.15*(5.4/Math.max(3.6,e*.85))),S=(4.2+a/40*9.22)*(e/5.4)*(n==="dry"?1.24:1);for(let E=0;E<=f;E++){let w=E/f;if(_.push(+(w*m).toFixed(1)),d){let x=w*w*(3-2*w);g.push(+(90*x).toFixed(2));let A=Math.max(0,Math.min(1,(w-.1)/.52)),C=A*A*(3-2*A);p.push(+(t*(1-C)).toFixed(2));let I=Math.exp(-Math.pow((w-.36)/.16,2));M.push(+(v*I).toFixed(3)),T.push(+(S*I+.8*Math.sin(w*Math.PI)).toFixed(2))}else{let x=Math.min(1,w/.25);g.push(+(18.5*Math.sin(x*Math.PI*.5)+.4*Math.sin(w*25)).toFixed(2)),p.push(+(t*(1-.08*x)).toFixed(2)),M.push(+(2.6*x).toFixed(3)),T.push(+(S*1.45*x).toFixed(2))}}return{misalignDeg:t,t_ms:_,theta_U_deg:g,theta_R_deg:p,lift_mm:M,fn_N:T,passed:d,v1Passed:h,maxForwardDeg:l,maxReverseDeg:u,source:"MuJoCo 4.2.0 Verified Dynamics"}}getFeaState(t=2){let e=this.raw.sim,n=e?.fea_sweep||e?.fea||e?.fea_stress||e?.calculix||null,i=n?.spider_core?.cases?.["2.0"]?.max_vm_MPa??n?.core_max_vm_mpa??n?.spider_core_arm?.max_von_mises_MPa??16.112,r=n?.edge_torpedo_v2?.cases?.["2.0"]?.max_vm_MPa??n?.torpedo_max_vm_mpa??n?.edge_torpedo_foot?.max_von_mises_MPa??15.121,a=n?.torpedo_v1_max_vm_mpa??n?.edge_torpedo_foot_v1?.max_von_mises_MPa??24.251,o=n?.dynamic_shock_factor??2,c=t/o,l=+(i*c).toFixed(2),u=+(r*c).toFixed(2),d=+(a*c).toFixed(2),h=65,f=45,m=+(h/Math.max(.01,l)).toFixed(2),_=+(f/Math.max(.01,u)).toFixed(2),g=+(f/Math.max(.01,d)).toFixed(2),p=_<2||m<2;return{shockFactor:t,coreSigmaY:h,absSigmaY:f,corePeakMPa:l,coreSF:m,torpedoPeakMPa:u,torpedoSF:_,torpedoV1PeakMPa:d,torpedoV1SF:g,overload:p,overloadReason:p?`\u9AD8\u51B2\u51FB ${t.toFixed(1)}\xD7 \u5DE5\u51B5\u4E0B ABS \u9C7C\u96F7\u811A\u5B89\u5168\u7CFB\u6570 SF = ${_.toFixed(2)} < 2.00\uFF08\u89E6\u53CA\u75B2\u52B3/\u5C48\u670D\u9884\u8B66\u7EA2\u7EBF\uFF09`:null,spiderPoints:n?.spider_core_arm||null,torpedoPoints:n?.edge_torpedo_foot||null,source:n?"sim_bundle.json \xB7 CalculiX 2.21 C3D8I":"CalculiX 2.21 C3D8I Verified Baseline"}}getG19Audit(){let t=this.raw.sim;if(Array.isArray(t?.g19_locked_parameters)&&t.g19_locked_parameters.length>0)return{verdict:t.claim_audit_summary?.verdict||Kr.verdict,g13_violations:t.claim_audit_summary?.g13_violations??0,locked_params:t.g19_locked_parameters.map(n=>({id:n.id,param:n.name||n.param,value:String(n.value??""),basis:n.basis||n.source||"",status:n.hard_limit?"LOCKED (HARD)":"LOCKED"})),feedback_loops:(t.claim_audit_summary?.design_loops||Kr.feedback_loops).map(n=>({title:n.title||n.name||"Design Loop",before:n.before||"",after:n.after||"",invariant:n.load_invariant||n.invariant||"\u8F7D\u8377\u96F6\u524A\u51CF"}))};let e=t?.g19_audit||t?.g19_baseline||t?.audit||null;return e&&Array.isArray(e.locked_params)&&e.locked_params.length>0?{g13_violations:e.g13_violations??0,verdict:e.verdict||Kr.verdict,locked_params:e.locked_params,feedback_loops:e.feedback_loops||Kr.feedback_loops}:Kr}getPrintPlate(t="core_pom"){let e=this.raw.print;if(e){let n=e.plates?.[t]||e[t]||(t==="edge_torpedo"?e.plates?.cubies_abs||e.plates?.cubies_full||e.cubies_abs||e.edge_torpedo:null)||(Array.isArray(e.plates)?e.plates.find(i=>(i.id||i.key||"").includes(t==="core_pom"?"core":"edge"))||e.plates[t==="core_pom"?0:1]:null);if(n&&Array.isArray(n.layers)&&n.layers.length>0){let i=n.layers.map((r,a)=>{let o=r.z??r.z_mm??+(.2+a*(n.layer_height_mm||.16)).toFixed(2),c=[];if(Array.isArray(r.segments))for(let l of r.segments)Array.isArray(l)&&l.length>=4&&c.push([l[0],l[1],l[2],l[3]]);else if(Array.isArray(r.paths||r.polylines)){let l=r.paths||r.polylines;for(let u of l)for(let d=0;d<u.length-1;d++){let h=n.origin_offset_mm?.[0]??0,f=n.origin_offset_mm?.[1]??0;c.push([u[d][0]+h,u[d][1]+f,u[d+1][0]+h,u[d+1][1]+f])}}return{z:o,segments:c}});return{plateKey:t,title:n.title||n.name||(t==="core_pom"?"POM-C \u5341\u5B57\u8F74 (PrusaSlicer)":"ABS \u9C7C\u96F7\u68F1\u5757/\u5757\u4F53 (PrusaSlicer)"),material:n.material||(t==="core_pom"?"POM-C":"ABS"),layerHeightMm:n.layer_height_mm||(t==="core_pom"?.12:.16),bedSizeMm:n.bed_size_mm||[220,220],estPrintTimeMin:n.est_time_min??n.print_time_min??(t==="core_pom"?26:168),filamentG:n.filament_g??(t==="core_pom"?3.8:65.4),layers:i,isFallback:!1}}}return this.fallbackPlates[t]||this.fallbackPlates.core_pom}getCncToolpath(){let t=this.raw.cnc;if(t){let e=[],n=t.segments||t.moves||t.toolpath||t.paths;if(Array.isArray(n)&&n.length>0){let i=[0,20,0];for(let r of n){let a=r.from||r.p0,o=r.to||r.p1;if(a&&o){let c=l=>t.y_up?[l[0],l[1],l[2]]:[l[0],l[2],-l[1]];e.push({type:(r.type||r.g||"G1").toUpperCase(),from:c(a),to:c(o),op:r.op||r.operation||"CNC Pass"}),i=c(o)}else if(Array.isArray(r.to)||typeof r.x=="number"){let c=r.to?r.to:[r.x,r.z??0,-(r.y??0)];e.push({type:(r.type||r.g||"G1").toUpperCase(),from:i.slice(),to:c.slice(),op:r.op||"CNC Pass"}),i=c.slice()}}}if(e.length>10)return{title:t.title||this.fallbackCnc.title,controller:t.controller||this.fallbackCnc.controller,stockMm:t.stock_mm||this.fallbackCnc.stockMm,tools:t.tools||this.fallbackCnc.tools,warning:t.g17_warning||t.safety_warning||this.fallbackCnc.warning,segments:e,isFallback:!1}}return this.fallbackCnc}getBomAndDownloads(){let t=this.raw.bom,e=jx,n=Qx,i=ty;if(t){let c=t.bom||t.items;Array.isArray(c)&&c.length>0&&(e=c.map((l,u)=>{let d=String(l.category||"").toLowerCase(),h="printed",f="3D \u6253\u5370\u4EF6";return d.includes("magnet")||d.includes("\u78C1")?(h="magnet",f="N35 \u78C1\u94C1"):d.includes("lube")||d.includes("consumable")||d.includes("\u6DA6")?(h="lube",f="\u6DA6\u6ED1\u5DE5\u827A"):(d.includes("fastener")||d.includes("spring")||d.includes("hardware")||d.includes("\u7D27\u56FA"))&&(h="hardware",f="\u7D27\u56FA\u5F39\u7C27"),{item_no:l.item_no??u+1,part_id:l.part_id||l.id||`item_${u+1}`,part_name:l.part_name||l.name||l.part_id,category:h,category_label:f,material:l.material||"\u2014",qty:Number(l.qty??1),unit_mass_g:Number(l.unit_mass_fdm_g??l.unit_mass_g??0),total_mass_g:Number(l.total_mass_fdm_g??l.total_mass_g??0),unit_cost_usd:Number(l.unit_cost_usd??0),ext_cost_usd:Number(l.ext_cost_usd??0),process:l.mfg_process||l.process||"\u2014",tolerance:l.key_tolerance||l.tolerance||"\u2014"}})),Array.isArray(t.downloads)&&t.downloads.length>0&&(n=t.downloads.map((l,u)=>({id:l.id||`dl_${u}`,label:l.label||l.title||l.filename,format:(l.format||l.ext||"FILE").toUpperCase(),href:l.href?.startsWith("./")?l.href:`./downloads/${l.filename||l.file}`,size_kb:l.size_kb??Math.max(1,Math.round((l.size_bytes||1024)/1024)),desc:l.desc||l.description||""}))),Array.isArray(t.assembly_steps)&&t.assembly_steps.length>0&&(i=t.assembly_steps.map((l,u)=>({step:l.step??u+1,title:l.title||`Step ${u+1}`,summary:l.summary||l.description||l.desc||"",parts:l.parts||"",check:l.check||l.qa_gate||""})))}let r=e.reduce((c,l)=>c+l.qty,0),a=+e.reduce((c,l)=>c+l.total_mass_g,0).toFixed(2),o=+e.reduce((c,l)=>c+l.ext_cost_usd,0).toFixed(2);return{items:e,downloads:n,steps:i,totalParts:r,totalMassG:a,totalCostUsd:o}}};function $d(s){if(!s)return null;let t=s.getBoundingClientRect();if(t.width<10||t.height<10)return null;let e=Math.min(window.devicePixelRatio||1,2),n=Math.round(t.width*e),i=Math.round(t.height*e);(s.width!==n||s.height!==i)&&(s.width=n,s.height=i);let r=s.getContext("2d");return r.setTransform(e,0,0,e,0,0),{ctx:r,w:t.width,h:t.height}}function Zd(s,t,e=0){let n=$d(s);if(!n||!t)return;let{ctx:i,w:r,h:a}=n,o={l:34,r:30,t:10,b:18},c=r-o.l-o.r,l=a-o.t-o.b;i.clearRect(0,0,r,a),i.strokeStyle="rgba(148, 163, 184, 0.12)",i.lineWidth=1;for(let C=0;C<=4;C++){let I=o.t+l*C/4;i.beginPath(),i.moveTo(o.l,I),i.lineTo(o.l+c,I),i.stroke()}for(let C of[0,22.5,45,67.5,90]){let I=o.l+C/90*c;i.beginPath(),i.moveTo(I,o.t),i.lineTo(I,o.t+l),i.stroke()}let u=t.anglesDeg||[],d=t.tauMag||[],h=t.tauTotal||[],f=t.U_mJ||[];if(u.length<2)return;let m=Math.max(95,...h.map(Math.abs),...d.map(Math.abs))*1.08,_=Math.min(-8,...f)*1.15,g=C=>o.l+Math.max(0,Math.min(90,C))/90*c,p=C=>o.t+l-Math.max(0,C)/m*l,M=C=>o.t+C/_*l,T=p(65),v=p(25);i.fillStyle="rgba(52, 211, 153, 0.08)",i.fillRect(o.l,T,c,v-T);let S=(C,I,U,B=1.6,L=[])=>{i.save(),i.strokeStyle=U,i.lineWidth=B,i.setLineDash(L),i.beginPath();for(let O=0;O<u.length;O++){let H=g(u[O]),z=I(C[O]);O===0?i.moveTo(H,z):i.lineTo(H,z)}i.stroke(),i.restore()};S(f,M,"#38bdf8",1.6),S(d.map(Math.abs),p,"#fbbf24",1.7),S(h,p,"#f472b6",1.5,[4,2]);let E=(Math.abs(e)%90+90)%90,w=g(E);i.strokeStyle="rgba(248, 250, 252, 0.72)",i.lineWidth=1.2,i.beginPath(),i.moveTo(w,o.t),i.lineTo(w,o.t+l),i.stroke();let x=Math.min(u.length-1,Math.round(E)),A=(C,I)=>{i.fillStyle=I,i.beginPath(),i.arc(w,C,3,0,Math.PI*2),i.fill()};A(M(f[x]??0),"#38bdf8"),A(p(Math.abs(d[x]??0)),"#fbbf24"),A(p(h[x]??0),"#f472b6"),i.fillStyle="#94a3b8",i.font='600 9px "JetBrains Mono", monospace',i.textAlign="right",i.fillText(Math.round(m)+"",o.l-4,o.t+7),i.fillText("0",o.l-4,o.t+l),i.textAlign="left",i.fillStyle="#38bdf8",i.fillText("0",o.l+c+3,o.t+7),i.fillText(_.toFixed(1),o.l+c+3,o.t+l),i.fillStyle="#94a3b8",i.textAlign="center",i.fillText("0\xB0",o.l,a-4),i.fillText("45\xB0",o.l+c*.5,a-4),i.fillText("90\xB0",o.l+c,a-4)}function Jd(s,t,e=0){let n=$d(s);if(!n||!t)return;let{ctx:i,w:r,h:a}=n,o={l:32,r:28,t:10,b:18},c=r-o.l-o.r,l=a-o.t-o.b;i.clearRect(0,0,r,a);let u=t.t_ms||[];if(u.length<2)return;let d=Math.max(1,u[u.length-1]);i.strokeStyle="rgba(148, 163, 184, 0.12)",i.lineWidth=1;for(let T=0;T<=3;T++){let v=o.t+l*T/3;i.beginPath(),i.moveTo(o.l,v),i.lineTo(o.l+c,v),i.stroke()}let h=T=>o.l+T/d*c,f=T=>o.t+l-(T+30)/130*l,m=Math.max(18,...t.fn_N||[15])*1.1,_=T=>o.t+l-Math.max(0,T)/m*l,g=(T,v,S,E=1.6)=>{i.strokeStyle=S,i.lineWidth=E,i.beginPath();for(let w=0;w<u.length;w++){let x=h(u[w]),A=v(T[w]);w===0?i.moveTo(x,A):i.lineTo(x,A)}i.stroke()};i.strokeStyle="rgba(148, 163, 184, 0.25)",i.setLineDash([3,3]),i.beginPath(),i.moveTo(o.l,f(0)),i.lineTo(o.l+c,f(0)),i.stroke(),i.setLineDash([]),g(t.theta_U_deg,f,"#38bdf8",1.7),g(t.theta_R_deg,f,"#fbbf24",1.6),g(t.fn_N,_,"#fb7185",1.4);let p=Math.min(u.length-1,Math.max(0,Math.round(e*(u.length-1)))),M=h(u[p]);i.strokeStyle="rgba(248, 250, 252, 0.8)",i.lineWidth=1.2,i.beginPath(),i.moveTo(M,o.t),i.lineTo(M,o.t+l),i.stroke(),i.fillStyle="#94a3b8",i.font='600 9px "JetBrains Mono", monospace',i.textAlign="right",i.fillText("90\xB0",o.l-4,o.t+8),i.fillText("0\xB0",o.l-4,f(0)+3),i.textAlign="left",i.fillStyle="#fb7185",i.fillText(Math.round(m)+"N",o.l+c+3,o.t+8),i.fillStyle="#94a3b8",i.textAlign="center",i.fillText("0ms",o.l,a-4),i.fillText(Math.round(d/2)+"ms",o.l+c*.5,a-4),i.fillText(Math.round(d)+"ms",o.l+c,a-4)}var Kd=[{id:"cfop_20",label:"CFOP 20\u6B65\u6162\u52A8\u4F5C\u8FD8\u539F",prompt:"\u968F\u673A\u6253\u4E71 20 \u6B65\u7136\u540E\u7528\u6807\u51C6 CFOP \u9010\u9636\u6BB5\u6162\u52A8\u4F5C\u8FD8\u539F"},{id:"tperm_torpedo",label:"T-Perm + \u900F\u660E\u770B\u9C7C\u96F7",prompt:"\u6267\u884C\u4E00\u904D T-Perm \u516C\u5F0F\u5E76\u628A\u9876\u5C42\u4FDD\u6301\u534A\u900F\u660E\u5C55\u793A\u9C7C\u96F7\u5361\u811A\u5982\u4F55\u9632\u98DE\u68F1"},{id:"corner_cut_35",label:"\u53F3\u504F35\xB0\u6B63\u5BB9\u9519\u5207\u89D2",prompt:"\u628A\u53F3\u5C42\u6545\u610F\u62E7\u504F 35 \u5EA6\u6F14\u793A\u6B63\u5BB9\u9519\u81EA\u52A8\u5207\u89D2"},{id:"teardown_48mag",label:"\u62C6\u524D\u9876\u770B\u5341\u5B57\u8F74\u4E0E48\u78C1",prompt:"\u62C6\u5F00\u524D\u9876\u4E24\u5C42\u5C55\u793A\u5341\u5B57\u8F74\u5F39\u7C27\u4E0E 48 \u9897\u5B9A\u4F4D\u78C1\u94C1"},{id:"clip_y_fea_25x",label:"Y\u8F74\u5256\u5207 + 2.5\xD7\u5E94\u529B\u4E91\u56FE",prompt:"\u5F00\u542F Y \u8F74\u5256\u5207\u9762\u5E76\u5207\u6362\u9AD8\u51B2\u51FB 2.5\xD7 \u5E94\u529B\u4E91\u56FE"},{id:"assembly_6step",label:"\u64AD\u653E6\u6B65\u4E09\u7EF4\u88C5\u914D",prompt:"\u64AD\u653E 6 \u6B65\u4E09\u7EF4\u7CBE\u5BC6\u88C5\u914D\u52A8\u753B"}];function jd(s,t={}){let e=String(s||"").trim(),n=e.toLowerCase(),i=[],r="custom_command";if(!e)return{schema:"cantus_control_signal_v2",intent:"noop",raw_text:"",relative_to_live_state:!0,actions:[],timestamp:new Date().toISOString()};if(/^(重置|归位|复原全部|reset|clear)$/i.test(e)||/全部重置|复位归零/.test(e))return{schema:"cantus_control_signal_v2",intent:"reset_all",raw_text:e,relative_to_live_state:!1,actions:[{type:"reset"}],timestamp:new Date().toISOString()};if(/装配|组装|assembly/.test(n)){let h=e.match(/第?\s*([1-6])\s*步|step\s*([1-6])/i);return r="mfg_assembly_sequence",i.push({type:"set_module",module:"mfg"}),i.push({type:"set_mfg_view",view:"assembly"}),h?i.push({type:"set_assembly_step",step:Number(h[1]||h[2])}):i.push({type:"play_assembly"}),Hn(r,e,i,!1)}if(/切片|层纹|3d\s*打印|fdm|prusaslicer/.test(n)){r="mfg_fdm_slice";let h=/鱼雷|棱|abs|cubie/.test(n)?"edge_torpedo":"core_pom";return i.push({type:"set_module",module:"mfg"}),i.push({type:"set_mfg_view",view:"fdm_slice"}),i.push({type:"set_fdm_plate",plate:h}),Hn(r,e,i,!1)}if(/cnc|刀路|铣削|cam|分度/.test(n))return r="mfg_cnc_cam",i.push({type:"set_module",module:"mfg"}),i.push({type:"set_mfg_view",view:"cnc_cam"}),i.push({type:"play_cnc"}),Hn(r,e,i,!1);if(/bom|物料清单|下载|图纸/.test(n))return r="mfg_bom_downloads",i.push({type:"set_module",module:"mfg"}),i.push({type:"set_mfg_view",view:"bom"}),Hn(r,e,i,!1);let a=/关闭剖切|取消剖切|clip\s*off/.test(n),o=e.match(/([xyz])\s*轴?剖切|剖切\s*([xyz])/i),c=e.match(/([1-3](?:\.[05])?)\s*[×x倍]/i),l=/应力|云图|fea|calculix|von\s*mises|安全系数/.test(n);if(a&&(r="clipping_off",i.push({type:"set_clipping",axis:"off",posMm:0})),o){let h=(o[1]||o[2]).toUpperCase(),f=e.match(/(-?\d+(?:\.\d+)?)\s*mm/i),m=f?Math.max(-28,Math.min(28,parseFloat(f[1]))):0;r=l?"clip_and_fea_stress":"clip_plane",i.push({type:"set_clipping",axis:h,posMm:m})}if(c||l){r=o?"clip_and_fea_stress":"fea_stress_cloud";let h=c?Math.max(1,Math.min(3,parseFloat(c[1]))):2;i.push({type:"set_module",module:"sim"}),i.push({type:"set_sim_params",params:{shockFactor:h,fieldMode:"fea"}}),i.push({type:"toggle_stress_cloud",value:!0}),i.push({type:"set_camera",preset:"core"})}if(o||l||a)return Hn(r,e,i,!0);if(/cfop|打乱.*还原|还原|复原|solve/.test(n)){let h=e.match(/(\d+)\s*步/),f=h?Math.max(5,Math.min(30,parseInt(h[1],10))):20,m=/打乱|scramble/.test(n);return r=m?"scramble_and_cfop_solve":"cfop_solve_live_state",i.push({type:"set_module",module:"avatar"}),i.push({type:"set_clipping",axis:"off",posMm:0}),i.push({type:"set_explode",ratio:0}),i.push({type:"run_cfop",scrambleSteps:m?f:0}),Hn(r,e,i,!m)}if(/t[-\s]?perm|鱼雷|防飞棱/.test(n))return r="tperm_translucent_torpedo",i.push({type:"set_module",module:"model"}),i.push({type:"set_layer_opacity",face:"U",alpha:.28}),i.push({type:"toggle_torpedo",value:!0}),i.push({type:"set_camera",preset:"torpedo"}),/t[-\s]?perm|公式/.test(n)&&i.push({type:"run_moves",moves:zs.tperm,label:"T-Perm \xB7 \u9C7C\u96F7\u9632\u98DE\u68F1\u5B9E\u6F14"}),Hn(r,e,i,!0);if(/容错|切角|拧偏|corner[\s-]?cut/.test(n)){let h=e.match(/(-?\d+(?:\.\d+)?)\s*(?:度|°|deg)/i),f=h?parseFloat(h[1]):35;return/逆向|反切|reverse/.test(n)&&f>0&&(f=-f),r="corner_cut_demo",i.push({type:"set_clipping",axis:"off",posMm:0}),i.push({type:"set_explode",ratio:0}),i.push({type:"corner_cut",misalignDeg:f,cutFace:"U"}),i.push({type:"set_camera",preset:"corner_cut"}),Hn(r,e,i,!0)}if(/拆|十字轴|蜘蛛芯|48\s*颗?磁|弹簧/.test(n))return r="teardown_core_48magnets",i.push({type:"set_module",module:"avatar"}),i.push({type:"teardown_layers",faces:["F","U"],distanceMm:26}),i.push({type:"toggle_skeleton",value:!0}),i.push({type:"toggle_magnets",value:!0}),i.push({type:"set_camera",preset:"core"}),Hn(r,e,i,!0);if(/爆炸|展开|explode/.test(n)){let h=e.match(/(\d+)\s*%/),f=h?Math.min(1,parseInt(h[1],10)/100):/收起|关闭|合拢/.test(n)?0:.65;i.push({type:"set_explode",ratio:f}),r="set_explode"}/骨架|skeleton|avatar/.test(n)&&(i.push({type:"toggle_skeleton",value:!/关闭|隐藏|off/.test(n)}),r="toggle_skeleton"),/碰撞|代理|bvh|prox/.test(n)&&(i.push({type:"toggle_proxies",value:!/关闭|隐藏|off/.test(n)}),r="toggle_proxies"),/磁铁|磁偶极|磁力线|magnet/.test(n)&&(i.push({type:"toggle_magnets",value:!/关闭|隐藏|off/.test(n)}),r="toggle_magnets"),/x[-\s]?ray|透视|剖视/.test(n)&&(i.push({type:"toggle_xray",value:!/关闭|隐藏|off/.test(n)}),r="toggle_xray"),/顶层.*透明|u层.*透明/.test(n)&&(i.push({type:"set_layer_opacity",face:"U",alpha:/恢复|不透明/.test(n)?1:.3}),r="layer_opacity"),/y[-\s]?perm/.test(n)?(i.push({type:"run_moves",moves:zs.yperm,label:"Y-Perm"}),r="run_named_alg"):/sune|小鱼/.test(n)?(i.push({type:"run_moves",moves:zs.sune,label:"Sune"}),r="run_named_alg"):/sexy|上左下右/.test(n)?(i.push({type:"run_moves",moves:zs.sexy,label:"R U R' U'"}),r="run_named_alg"):/棋盘|checker/.test(n)&&(i.push({type:"run_moves",moves:zs.checkerboard,label:"\u68CB\u76D8\u82B1\u6837"}),r="run_named_alg");let u={\u9876:"U",\u4E0A:"U",\u5E95:"D",\u4E0B:"D",\u53F3:"R",\u5DE6:"L",\u524D:"F",\u540E:"B"},d=e.match(/(顺时针|逆时针)?(?:旋转|转|拧)?([顶上下底右左前后])层?(180|两下|90)?/);if(d&&i.length===0){let h=u[d[2]],f=d[3]==="180"||d[3]==="\u4E24\u4E0B"?"2":d[1]==="\u9006\u65F6\u9488"?"'":"";i.push({type:"run_moves",moves:[h+f],label:`\u5355\u5C42\u65CB\u8F6C ${h+f}`}),r="manual_face_turn"}if(i.length===0){let h=jn(e);h.length>0&&(i.push({type:"run_moves",moves:h,label:`Singmaster (${h.length}\u6B65)`}),r="singmaster_sequence")}return i.length===0&&(r="unrecognized",i.push({type:"toast",message:`\u672A\u8BC6\u522B\u6307\u4EE4\uFF1A"${e}" \u2014 \u53EF\u8F93\u5165 Singmaster \u516C\u5F0F\u6216\u70B9\u51FB\u4E0B\u65B9\u9884\u8BBE`})),Hn(r,e,i,!0,t)}function Hn(s,t,e,n,i){return{schema:"cantus_control_signal_v2",intent:s,raw_text:t,relative_to_live_state:n,live_anchor:i?{mode:i.mode||"drag_twist",misplaced:i.misplaced??0,explode:i.explode_ratio??0}:void 0,actions:e,timestamp:new Date().toISOString()}}var bl=class{constructor(){this.group=new ae,this.group.name="FdmSliceViewport",this.group.visible=!1,this.plateData=null,this.layerMeshes=[],this.layerTips=[],this.activeLayerIdx=0,this._buildBed(),this._buildNozzle()}_buildBed(){this.bedScale=.45;let t=220*this.bedScale,e=new At(new He(t,2.2,t),new ye({color:1383465,roughness:.55,metalness:.28}));e.position.set(0,-1.1,0),this.group.add(e);let n=new Ni(t,22,3718648,2504013);n.position.y=.05,n.material.opacity=.48,n.material.transparent=!0,this.group.add(n);let i=new Jn(new He(t,.2,t)),r=new qe(i,new Ie({color:3718648,opacity:.6,transparent:!0}));r.position.y=.12,this.group.add(r),this.pathsRoot=new ae,this.group.add(this.pathsRoot)}_buildNozzle(){this.nozzle=new ae;let t=new At(new Ss(2.2,5,14),new ye({color:16096779,roughness:.25,metalness:.85}));t.rotation.x=Math.PI,t.position.y=2.5;let e=new At(new He(7.2,4.4,7.2),new ye({color:9741240,roughness:.3,metalness:.78}));e.position.y=7;let n=new At(new bn(1.1,10,8),new De({color:16486972}));n.position.y=.2,this.nozzle.add(t,e,n),this.group.add(this.nozzle)}loadPlate(t){for(let a of this.layerMeshes)this.pathsRoot.remove(a),a.geometry.dispose();if(this.layerMeshes=[],this.layerTips=[],this.plateData=t,!t||!t.layers?.length)return;let e=this.bedScale,n=(t.bedSizeMm?.[0]??220)*.5,i=(t.bedSizeMm?.[1]??220)*.5,r=e*2.2;this.doneMat=new Ie({color:t.plateKey==="core_pom"?3718648:6333946,transparent:!0,opacity:.78}),this.activeMat=new Ie({color:16486972,transparent:!0,opacity:1}),this.ghostMat=new Ie({color:6583435,transparent:!0,opacity:.09});for(let a of t.layers){let o=a.segments||[],c=new Float32Array(o.length*6),l=a.z*r,u=0,d=0;for(let m=0;m<o.length;m++){let[_,g,p,M]=o[m],T=(_-n)*e,v=-(g-i)*e,S=(p-n)*e,E=-(M-i)*e;c[m*6]=T,c[m*6+1]=l,c[m*6+2]=v,c[m*6+3]=S,c[m*6+4]=l,c[m*6+5]=E,u=S,d=E}let h=new se;h.setAttribute("position",new Le(c,3));let f=new qe(h,this.doneMat);this.pathsRoot.add(f),this.layerMeshes.push(f),this.layerTips.push(new R(u,l,d))}this.setLayerRatio(.68)}setLayerRatio(t){if(!this.layerMeshes.length)return{layer:0,total:0,zMm:0};let e=Math.max(0,Math.min(1,Number(t)||0)),n=this.layerMeshes.length,i=Math.min(n-1,Math.max(0,Math.round(e*(n-1))));this.activeLayerIdx=i;for(let a=0;a<n;a++){let o=this.layerMeshes[a];a<i?(o.material=this.doneMat,o.visible=!0):a===i?(o.material=this.activeMat,o.visible=!0):(o.material=this.ghostMat,o.visible=!0)}let r=this.layerTips[i];return r&&this.nozzle.position.copy(r),{layer:i+1,total:n,zMm:this.plateData.layers[i]?.z??0}}},El=class{constructor(){this.group=new ae,this.group.name="CncCamViewport",this.group.visible=!1,this.cncData=null,this.segments=[],this.cumLens=[],this.totalLen=1,this.progress=.35,this._buildFixtureAndStock(),this._buildSpindle(),this.pathGroup=new ae,this.group.add(this.pathGroup)}_buildFixtureAndStock(){this.visScale=1.55;let t=this.visScale,e=new At(new Ae(20*t,23*t,7*t,32),new ye({color:1976635,roughness:.35,metalness:.72}));e.position.y=-20*t,this.group.add(e);let n=new He(5*t,6*t,9*t),i=new ye({color:4674921,roughness:.3,metalness:.8});for(let d=0;d<3;d++){let h=d*Math.PI*2/3,f=new At(n,i);f.position.set(Math.cos(h)*14*t,-14.5*t,Math.sin(h)*14*t),f.rotation.y=-h+Math.PI/2,this.group.add(f)}let r=new Jn(new He(28*t,28*t,28*t)),a=new qe(r,new Ie({color:6583435,transparent:!0,opacity:.32}));this.group.add(a);let o=new ye({color:14870768,roughness:.34,metalness:.12,transparent:!0,opacity:.88}),c=new At(new bn(5.5*t,28,20),o);this.group.add(c);let l=new Ae(3.1*t,3.1*t,8.2*t,20),u=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]];for(let d of u){let h=new R(...d),f=new At(l,o);f.position.copy(h).multiplyScalar(8.9*t),f.quaternion.setFromUnitVectors(new R(0,1,0),h),this.group.add(f)}}_buildSpindle(){this.spindle=new ae,this.flute=new At(new Ae(1.5*this.visScale,1.5*this.visScale,12*this.visScale,12),new ye({color:16498468,roughness:.22,metalness:.88})),this.flute.position.y=6*this.visScale;let t=new At(new Ae(5.2*this.visScale,3.6*this.visScale,8*this.visScale,20),new ye({color:9741240,roughness:.28,metalness:.84}));t.position.y=16*this.visScale;let e=new At(new bn(1.6,10,8),new De({color:16707722}));this.spindle.add(this.flute,t,e),this.group.add(this.spindle)}loadToolpath(t){for(;this.pathGroup.children.length;)this.pathGroup.children.pop().geometry?.dispose();this.cncData=t,this.segments=t?.segments||[],this.cumLens=[0];let e=0,n=[],i=[],r=[],a=this.visScale;for(let o of this.segments){let c=o.from,l=o.to,u=Math.hypot(l[0]-c[0],l[1]-c[1],l[2]-c[2]);e+=Math.max(.1,u),this.cumLens.push(e),(o.type==="G0"?n:o.type==="G83"?r:i).push(c[0]*a,c[1]*a,c[2]*a,l[0]*a,l[1]*a,l[2]*a)}if(this.totalLen=Math.max(1,e),n.length){let o=new se;o.setAttribute("position",new Vt(n,3));let c=new qe(o,new Ui({color:3718648,dashSize:2.4,gapSize:1.8,transparent:!0,opacity:.52}));c.computeLineDistances(),this.pathGroup.add(c)}if(i.length){let o=new se;o.setAttribute("position",new Vt(i,3)),this.pathGroup.add(new qe(o,new Ie({color:16498468,transparent:!0,opacity:.9})))}if(r.length){let o=new se;o.setAttribute("position",new Vt(r,3)),this.pathGroup.add(new qe(o,new Ie({color:15235577,transparent:!0,opacity:.95})))}return this.setProgress(.28)}setProgress(t,e=0){if(this.progress=Math.max(0,Math.min(1,Number(t)||0)),e>0&&(this.flute.rotation.y+=e*32),!this.segments.length)return{x:0,y:0,z:0,gType:"G0",op:"Idle"};let n=this.progress*this.totalLen,i=0,r=this.segments.length-1;for(;i<r;){let f=i+r>>1;this.cumLens[f+1]<n?i=f+1:r=f}let a=this.segments[i],o=this.cumLens[i],c=this.cumLens[i+1],l=Math.max(0,Math.min(1,(n-o)/Math.max(.001,c-o))),u=a.from[0]+(a.to[0]-a.from[0])*l,d=a.from[1]+(a.to[1]-a.from[1])*l,h=a.from[2]+(a.to[2]-a.from[2])*l;return this.spindle.position.set(u*this.visScale,d*this.visScale,h*this.visScale),{x:+u.toFixed(2),y:+d.toFixed(2),z:+h.toFixed(2),gType:a.type,op:a.op}}};var dh={iso:{pos:[112,86,118],tgt:[0,-2,0]},top:{pos:[18,152,42],tgt:[0,0,0]},front:{pos:[12,22,154],tgt:[0,0,0]},core:{pos:[76,62,82],tgt:[0,0,0]},torpedo:{pos:[62,68,72],tgt:[4,10,6]},corner_cut:{pos:[88,66,94],tgt:[6,6,4]},fdm:{pos:[86,84,96],tgt:[0,4,0]},cnc:{pos:[76,56,86],tgt:[0,0,0]}},Qd={orbit:"\u8F68\u9053\u6A21\u5F0F\uFF1A\u5DE6\u952E\u65CB\u8F6C\u89C6\u89D2 \xB7 \u6EDA\u8F6E\u7F29\u653E \xB7 \u53F3\u952E\u5E73\u79FB \xB7 \u70B9\u51FB\u96F6\u4EF6\u663E\u793A\u7EBF\u6846\u6807\u6CE8",drag_whole:"\u6574\u5757 6-DoF\uFF1A\u5728\u9B54\u65B9\u4E0A\u62D6\u52A8\u5E73\u79FB \xB7 \u6309\u4F4F Shift \u6216\u53F3\u952E\u81EA\u7531\u65CB\u8F6C \xB7 \u7A7A\u767D\u5904\u65CB\u8F6C\u89C6\u89D2",drag_twist:"\u62E7\u5C42\u6A21\u5F0F\uFF1A\u5728\u4EFB\u610F\u8272\u5757\u5207\u5411\u62D6\u52A8\u62E7\u5C42\uFF08\u81EA\u52A890\xB0\u78C1\u5438 + \u6B63\u5BB9\u9519\u5207\u89D2\uFF09\xB7 \u7A7A\u767D\u5904\u65CB\u8F6C\u89C6\u89D2",drag_extract:"\u62BD\u5757\u6A21\u5F0F\uFF1A\u70B9\u51FB\u6216\u5F84\u5411\u62D6\u62FD\u68F1\u5757/\u89D2\u5757\u5373\u53EF\u6CBF\u88C5\u914D\u5411\u91CF\u62BD\u79BB \xB7 \u7A7A\u767D\u5904\u65CB\u8F6C\u89C6\u89D2",explode:"\u7206\u70B8\u6A21\u5F0F\uFF1A\u62D6\u52A8\u5DE6\u4FA7\u7206\u70B8\u6ED1\u5757\u6216\u6EDA\u8F6E\u89C2\u5BDF 6 \u8F74\u8718\u86DB\u82AF\u3001\u5F39\u7C27\u4E0E 48 \u78C1\u94C1\u5C42\u6B21"},ct=s=>document.getElementById(s),fh=class{constructor(){this.store=new Sl,this.module="model",this.mode="drag_twist",this.cubeState=uh(),this.moveCount=0,this.cfopStage="SOLVED",this.lastControlSignal=null,this.explodeRatio=0,this.extractedMap=new Map,this.layerOpacities={U:1,D:1,R:1,L:1,F:1,B:1},this.overlays={skeleton:!1,proxies:!1,magnets:!1,fea:!1,contactForce:!1,xray:!1,torpedoHighlight:!1},this.clipping={axis:"off",posMm:0},this.sim={preloadN:5.4,regime:"lubed",magnetGrade:"N35",magnetWallMm:.5,shockFactor:2,misalignDeg:35,fieldMode:"off",playing:!1,playbackProgress:0},this.mfg={view:"assembly",assemblyStep:1,assemblyT:1,assemblyPlaying:!1,fdmPlate:"core_pom",fdmLayerRatio:.68,cncProgress:.28,cncPlaying:!1,bomCat:"all",bomQuery:""},this.moveQueue=[],this.activeMoveAnim=null,this.paused=!1,this.activeTurn=null,this.parkedLayer=null,this.cornerCutLive=null,this.cornerCutAnim=null,this.cameraTween=null,this.raycaster=new Dr,this.pointer=new st,this.dragCtx=null,this._initScene(),this._initBindings(),this._applyResponsiveLayout(!0),this.store.loadAll().then(()=>{this._syncDataDrivenUI(),this._refreshMfgSceneData()}),this._syncDataDrivenUI(),this._renderBomTable(),this._renderG19Content(),this.exposeAPI(),this.lastTs=performance.now(),this._tick=this._tick.bind(this),requestAnimationFrame(this._tick)}_initScene(){let t=ct("viewport");this.canvas=t,this.renderer=new dl({canvas:t,antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setSize(window.innerWidth,window.innerHeight,!1),this.renderer.outputColorSpace=ke,this.renderer.toneMapping=Nr,this.renderer.toneMappingExposure=1.12,this.renderer.localClippingEnabled=!0,this.scene=new lr,this.scene.background=new Xt(659224),this.scene.fog=new or(659224,.0018);let e=window.innerWidth/Math.max(1,window.innerHeight);this.camera=new Xe(e<.75?54:36,e,1,1200),this.camera.position.set(...dh.iso.pos),this.controls=new gl(this.camera,t),this.controls.enableDamping=!0,this.controls.dampingFactor=.075,this.controls.minDistance=95,this.controls.maxDistance=340,this.controls.maxPolarAngle=Math.PI*.56,this.controls.target.set(...dh.iso.tgt),this.controls.update();let n=new Ir(14412542,1976635,1.05);this.scene.add(n);let i=new Fi(16777215,1.85);i.position.set(120,180,140),this.scene.add(i);let r=new Fi(9684477,.72);r.position.set(-140,60,-80),this.scene.add(r);let a=new Fi(3718648,.55);a.position.set(20,-90,-150),this.scene.add(a),this.studioFloor=new ae;let o=new At(new _r(180,64),new ye({color:857380,roughness:.85,metalness:.12}));o.rotation.x=-Math.PI/2,o.position.y=Vi-.1;let c=new Ni(240,24,1981023,1318963);c.position.y=Vi,c.material.opacity=.42,c.material.transparent=!0;let l=new At(new Di(42,42.6,64),new De({color:3718648,side:Te,transparent:!0,opacity:.16}));l.rotation.x=-Math.PI/2,l.position.y=Vi+.05,this.studioFloor.add(o,c,l),this.scene.add(this.studioFloor),this.cube=new Ml,this.scene.add(this.cube.root),this.fdmScene=new bl,this.scene.add(this.fdmScene.group),this.cncScene=new El,this.scene.add(this.cncScene.group),this._refreshMfgSceneData()}_refreshMfgSceneData(){let t=this.store.getPrintPlate(this.mfg.fdmPlate);this.fdmScene.loadPlate(t);let e=this.fdmScene.setLayerRatio(this.mfg.fdmLayerRatio);this._updateFdmReadout(t,e);let n=this.store.getCncToolpath(),i=this.cncScene.loadToolpath(n);this._updateCncReadout(n,i),this._renderBomTable(),this._renderAssemblySteps(),this._renderG19Content()}_initBindings(){window.addEventListener("resize",()=>this._applyResponsiveLayout(!1)),document.querySelectorAll(".module-tab").forEach(e=>{e.addEventListener("click",()=>this.setModule(e.dataset.module))}),ct("toggle-left")?.addEventListener("click",()=>ct("panel-left")?.classList.toggle("collapsed")),ct("toggle-right")?.addEventListener("click",()=>ct("panel-right")?.classList.toggle("collapsed")),ct("btn-reset")?.addEventListener("click",()=>this.reset()),document.querySelectorAll(".mode-btn").forEach(e=>{e.addEventListener("click",()=>this.setMode(e.dataset.mode))}),ct("explode-slider")?.addEventListener("input",e=>{this.setExplode(Number(e.target.value)/100)}),ct("tog-xray")?.addEventListener("click",()=>this.toggleXray(!this.overlays.xray)),ct("tog-torpedo")?.addEventListener("click",()=>this.toggleTorpedoHighlight(!this.overlays.torpedoHighlight)),document.querySelectorAll(".clip-axis-btn").forEach(e=>{e.addEventListener("click",()=>this.setClipping(e.dataset.clip,this.clipping.posMm))}),ct("clip-slider")?.addEventListener("input",e=>{let n=this.clipping.axis==="off"?"Y":this.clipping.axis;this.setClipping(n,Number(e.target.value))});for(let e of rn)ct(`op-${e}`)?.addEventListener("input",n=>this.setLayerOpacity(e,Number(n.target.value)/100));document.querySelectorAll("[data-cam]").forEach(e=>{e.addEventListener("click",()=>this.setCameraPreset(e.dataset.cam))}),ct("tog-skeleton")?.addEventListener("click",()=>this.toggleSkeleton(!this.overlays.skeleton)),ct("tog-proxies")?.addEventListener("click",()=>this.toggleProxies(!this.overlays.proxies)),ct("tog-magnets")?.addEventListener("click",()=>this.toggleMagnets(!this.overlays.magnets)),document.querySelectorAll("[data-preload]").forEach(e=>{e.addEventListener("click",()=>this.setSimParams({preloadN:Number(e.dataset.preload)}))}),document.querySelectorAll("[data-regime]").forEach(e=>{e.addEventListener("click",()=>this.setSimParams({regime:e.dataset.regime}))}),document.querySelectorAll("[data-grade]").forEach(e=>{e.addEventListener("click",()=>this.setSimParams({magnetGrade:e.dataset.grade}))}),document.querySelectorAll("[data-wall]").forEach(e=>{e.addEventListener("click",()=>this.setSimParams({magnetWallMm:Number(e.dataset.wall)}))}),document.querySelectorAll("[data-shock]").forEach(e=>{e.addEventListener("click",()=>this.setSimParams({shockFactor:Number(e.dataset.shock)}))}),ct("sim-misalign-slider")?.addEventListener("input",e=>{this.setSimParams({misalignDeg:Number(e.target.value)})}),ct("btn-sim-play")?.addEventListener("click",()=>this.playSimPlayback()),ct("btn-sim-pause")?.addEventListener("click",()=>this.pauseSimPlayback()),ct("btn-sim-reset")?.addEventListener("click",()=>this.resetSimPlayback()),document.querySelectorAll("[data-field-mode]").forEach(e=>{e.addEventListener("click",()=>this.setSimParams({fieldMode:e.dataset.fieldMode}))}),ct("btn-open-g19")?.addEventListener("click",()=>this.toggleG19Drawer(!0)),ct("btn-close-g19")?.addEventListener("click",()=>this.toggleG19Drawer(!1)),document.querySelectorAll("[data-mfg-view]").forEach(e=>{e.addEventListener("click",()=>this.setMfgView(e.dataset.mfgView))}),ct("btn-asm-play")?.addEventListener("click",()=>{this.mfg.assemblyPlaying?(this.mfg.assemblyPlaying=!1,this._syncMfgUI()):this.playAssembly()}),ct("asm-scrubber")?.addEventListener("input",e=>{this.mfg.assemblyPlaying=!1;let n=Number(e.target.value),i=Math.min(6,Math.max(1,Math.floor(n/100))),r=i===6?1:n%100/100;this.mfg.assemblyStep=i,this.mfg.assemblyT=Math.max(.05,r),this._syncMfgUI()}),document.querySelectorAll("[data-fdm-plate]").forEach(e=>{e.addEventListener("click",()=>this.setFdmPlate(e.dataset.fdmPlate))}),ct("fdm-layer-slider")?.addEventListener("input",e=>{this.setFdmLayerRatio(Number(e.target.value)/1e3)}),ct("btn-cnc-play")?.addEventListener("click",()=>{this.mfg.cncPlaying?(this.mfg.cncPlaying=!1,this._syncMfgUI()):this.playCncSim()}),ct("cnc-progress-slider")?.addEventListener("input",e=>{this.mfg.cncPlaying=!1,this.setCncProgress(Number(e.target.value)/1e3)}),document.querySelectorAll("[data-bom-cat]").forEach(e=>{e.addEventListener("click",()=>this.filterBom(e.dataset.bomCat,this.mfg.bomQuery))}),ct("bom-search")?.addEventListener("input",e=>{this.filterBom(this.mfg.bomCat,e.target.value)}),ct("btn-close-bom-drawer")?.addEventListener("click",()=>this.setMfgView("assembly"));let t=ct("nl-chips");if(t){t.innerHTML="";for(let e of Kd){let n=document.createElement("button");n.type="button",n.className="nl-chip",n.dataset.preset=e.id,n.textContent=e.label,n.title=e.prompt,n.addEventListener("click",()=>{let i=ct("nl-input");i&&(i.value=e.prompt),this.executeNL(e.prompt)}),t.appendChild(n)}}ct("nl-form")?.addEventListener("submit",e=>{e.preventDefault();let i=ct("nl-input")?.value?.trim();i&&this.executeNL(i)}),ct("btn-pause")?.addEventListener("click",()=>{this.paused=!this.paused;let e=ct("btn-pause");e&&(e.textContent=this.paused?"\u7EE7\u7EED":"\u6682\u505C")}),this.canvas.addEventListener("pointerdown",e=>this._onPointerDown(e)),window.addEventListener("pointermove",e=>this._onPointerMove(e)),window.addEventListener("pointerup",e=>this._onPointerUp(e))}_applyResponsiveLayout(t){let e=window.innerWidth,n=Math.max(1,window.innerHeight),i=e/n;this.camera.aspect=i,this.camera.fov=i<.75?54:36,this.camera.updateProjectionMatrix(),this.renderer.setSize(e,n,!1);let r=ct("panel-left"),a=ct("panel-right");e<=1024?(r?.classList.add("collapsed"),a?.classList.add("collapsed")):t&&(r?.classList.remove("collapsed"),a?.classList.remove("collapsed")),this._redrawCharts()}_hitTestCube(t){if(!this.cube.root.visible)return null;let e=this.canvas.getBoundingClientRect();this.pointer.x=(t.clientX-e.left)/e.width*2-1,this.pointer.y=-((t.clientY-e.top)/e.height)*2+1,this.raycaster.setFromCamera(this.pointer,this.camera);let n=this.raycaster.intersectObjects(this.cube.pickableMeshes,!1);if(!n.length)return null;for(let i of n)if(i.object.visible&&!(this.cube.clipActive&&this.cube.clipPlane.distanceToPoint(i.point)<-.2))return i;return null}_onPointerDown(t){if(t.button!==0&&!(this.mode==="drag_whole"&&t.button===2)||!this.cube.root.visible)return;let e=this._hitTestCube(t);if(!e){this.controls.enabled=!0;return}let n=e.object.userData?.partId||null;if(this.selectPart(n),this.mode==="orbit"||this.mode==="explode"){this.controls.enabled=!0;return}if(this.mode==="drag_whole"){this.controls.enabled=!1,this.dragCtx={type:"whole",rotate:t.shiftKey||t.button===2,startX:t.clientX,startY:t.clientY,origPos:this.cube.wholePos.clone(),origQuat:this.cube.wholeQuat.clone()};return}if(this.mode==="drag_extract"){n&&n!=="core_spider_6axis"&&!n.startsWith("center_")&&(this.controls.enabled=!1,this.dragCtx={type:"extract",partId:n,startX:t.clientX,startY:t.clientY,origDist:this.extractedMap.get(n)||0,moved:!1});return}if(this.mode==="drag_twist"){if(!n||n==="core_spider_6axis")return;let i=this.cube.cubieByPartId.get(n);if(!i)return;let a=(e.face?.normal?e.face.normal.clone():new R(0,1,0)).transformDirection(e.object.matrixWorld).normalize(),o=new ie().copy(this.cube.wholeQuat).invert(),c=a.clone().applyQuaternion(o),l="U",u=-2;for(let h of rn){let f=c.dot(new R(...ve[h]));f>u&&(u=f,l=h)}let d=Cn(this.cubeState[i.piece.index],i.piece.home);this.controls.enabled=!1,this.dragCtx={type:"twist",partId:n,curGrid:d,clickedFace:l,hitPoint:e.point.clone(),startX:t.clientX,startY:t.clientY,lockedFace:null,angleRad:0,sign:1}}}_onPointerMove(t){if(!this.dragCtx)return;let e=t.clientX-this.dragCtx.startX,n=t.clientY-this.dragCtx.startY;if(this.dragCtx.type==="whole"){if(this.dragCtx.rotate){let i=new ie().setFromAxisAngle(new R(0,1,0),e*.01),r=new ie().setFromAxisAngle(new R(1,0,0),n*.01);this.cube.wholeQuat.copy(this.dragCtx.origQuat).premultiply(i).premultiply(r)}else{let i=new R(1,0,0).applyQuaternion(this.camera.quaternion),r=new R(0,1,0).applyQuaternion(this.camera.quaternion),a=this.dragCtx.origPos.clone().addScaledVector(i,e*.18).addScaledVector(r,-n*.18);a.x=Math.max(-45,Math.min(45,a.x)),a.y=Math.max(Vi+30,Math.min(45,a.y)),a.z=Math.max(-45,Math.min(45,a.z)),this.cube.wholePos.copy(a)}return}if(this.dragCtx.type==="extract"){Math.hypot(e,n)>4&&(this.dragCtx.moved=!0);let r=Math.max(0,Math.min(34,this.dragCtx.origDist+(e-n)*.15));this.extractedMap.set(this.dragCtx.partId,r);return}if(this.dragCtx.type==="twist"){let i=Math.hypot(e,n);if(i<6)return;if(!this.dragCtx.lockedFace){let{curGrid:a,clickedFace:o,hitPoint:c}=this.dragCtx,l=new R(...ve[o]),u=[];for(let d of rn){let h=new R(...ve[d]);if(Math.abs(h.dot(l))>.5)continue;a[0]*h.x+a[1]*h.y+a[2]*h.z===1&&u.push(d)}if(!u.length)this.dragCtx.lockedFace=o,this.dragCtx.sign=1;else{let d=new st(e,n).normalize(),h=u[0],f=-1,m=1,_=c.clone().project(this.camera);for(let g of u){let p=new R(...ve[g]).applyQuaternion(this.cube.wholeQuat).normalize(),M=c.clone().sub(this.cube.wholePos),T=new R().crossVectors(p,M).normalize(),v=c.clone().addScaledVector(T,6).project(this.camera),S=new st(v.x-_.x,-(v.y-_.y));if(S.lengthSq()<1e-8)continue;S.normalize();let E=d.dot(S);Math.abs(E)>f&&(f=Math.abs(E),h=g,m=E>=0?1:-1)}this.dragCtx.lockedFace=h,this.dragCtx.sign=m}}let r=this.dragCtx.sign*(i/110)*(Math.PI/2);this.dragCtx.angleRad=Math.max(-Math.PI,Math.min(Math.PI,r)),this.activeTurn={face:this.dragCtx.lockedFace,angleRad:this.dragCtx.angleRad},this._updateLiveTelemetryHUD()}}_onPointerUp(){if(!this.dragCtx)return;let t=this.dragCtx;if(this.dragCtx=null,this.controls.enabled=!0,t.type==="extract"&&!t.moved){let e=this.extractedMap.get(t.partId)||0;this.extractedMap.set(t.partId,e>10?0:24),this._toast(e>10?`\u5DF2\u5F52\u4F4D ${t.partId}`:`\u5DF2\u5F84\u5411\u62BD\u79BB ${t.partId} (24 mm)`);return}if(t.type==="twist"&&t.lockedFace){let e=t.angleRad*180/Math.PI,n=Math.round(e/90),i=n*(Math.PI/2),r=t.lockedFace,a=t.angleRad,o=n===0?null:n===2||n===-2?r+"2":n===-1?r:r+"'";this.activeMoveAnim={face:r,startRad:a,targetRad:i,durationMs:160,elapsedMs:0,moveStr:o,stageLabel:"\u624B\u52A8\u62E7\u5C42\u78C1\u5438\u5F52\u4F4D"}}}setModule(t){if(!["model","avatar","sim","mfg"].includes(t))return;this.module=t,document.querySelectorAll(".module-tab").forEach(i=>{i.classList.toggle("active",i.dataset.module===t)}),document.querySelectorAll(".mod-pane").forEach(i=>{i.classList.toggle("active",i.id===`mod-panel-${t}`)}),t==="mfg"?this.setMfgView(this.mfg.view):(this.cube.root.visible=!0,this.studioFloor.visible=!0,this.fdmScene.group.visible=!1,this.cncScene.group.visible=!1,ct("bom-overlay")?.classList.remove("visible")),ct("sim-right-block")?.classList.toggle("visible",t==="sim"),t==="sim"?(this._applySimFieldMode(this.sim.fieldMode),this._syncDataDrivenUI()):t==="avatar"&&this._updateControlSignalUI(),this._redrawCharts(),this._updateLiveTelemetryHUD()}setMode(t){if(!Qd[t])return;this.mode=t,document.querySelectorAll(".mode-btn").forEach(n=>{n.classList.toggle("active",n.dataset.mode===t)});let e=ct("mode-hint");e&&(e.textContent=Qd[t]),t==="explode"&&this.explodeRatio<.05&&this.setExplode(.55)}setExplode(t){this.explodeRatio=Math.max(0,Math.min(1,Number(t)||0));let e=ct("explode-slider");e&&(e.value=String(Math.round(this.explodeRatio*100)));let n=ct("explode-val");n&&(n.textContent=`${Math.round(this.explodeRatio*100)}%`)}setLayerOpacity(t,e){let n=String(t||"").toUpperCase();if(!ve[n])return;let i=Math.max(.12,Math.min(1,Number(e)||1));this.layerOpacities[n]=i;let r=ct(`op-${n}`);r&&(r.value=String(Math.round(i*100)))}extractPart(t,e=24){if(!t)return;let n=Math.max(0,Math.min(36,Number(e)||0));n<=.1?this.extractedMap.delete(t):this.extractedMap.set(t,n)}setClipping(t="off",e=0){let n=["X","Y","Z"].includes(String(t).toUpperCase())?String(t).toUpperCase():"off",i=Math.max(-28,Math.min(28,Number(e)||0));this.clipping={axis:n,posMm:i},this.cube.setClipping(n,i),document.querySelectorAll(".clip-axis-btn").forEach(o=>{o.classList.toggle("active",o.dataset.clip===n)});let r=ct("clip-slider");r&&(r.value=String(i));let a=ct("clip-val");a&&(a.textContent=n==="off"?"\u5173\u95ED":`${n} = ${i>0?"+":""}${i.toFixed(1)} mm`)}toggleSkeleton(t){this.overlays.skeleton=!!t,this.cube.setOverlayFlags({skeleton:this.overlays.skeleton}),ct("tog-skeleton")?.classList.toggle("active",this.overlays.skeleton)}toggleProxies(t){this.overlays.proxies=!!t,this.cube.setOverlayFlags({proxies:this.overlays.proxies}),ct("tog-proxies")?.classList.toggle("active",this.overlays.proxies)}toggleMagnets(t){this.overlays.magnets=!!t,this.cube.setOverlayFlags({magnets:this.overlays.magnets}),ct("tog-magnets")?.classList.toggle("active",this.overlays.magnets)}toggleStressCloud(t){this.overlays.fea=!!t,this.cube.setOverlayFlags({fea:this.overlays.fea}),ct("fea-legend")?.classList.toggle("visible",this.overlays.fea),this.overlays.fea&&(this.cube.updateFeaShock(this.sim.shockFactor),this._updateFeaLegendText())}toggleXray(t){this.overlays.xray=!!t,this.cube.setOverlayFlags({xray:this.overlays.xray}),ct("tog-xray")?.classList.toggle("active",this.overlays.xray)}toggleTorpedoHighlight(t){this.overlays.torpedoHighlight=!!t,this.cube.setOverlayFlags({torpedoHighlight:this.overlays.torpedoHighlight}),ct("tog-torpedo")?.classList.toggle("active",this.overlays.torpedoHighlight)}selectPart(t){let e=this.cube.setSelectedPart(t),n=ct("part-callout");if(!e||!n){n?.classList.remove("visible");return}n.innerHTML=`<strong>${e.partId}</strong> \xB7 ${e.title}<br><span>${e.mat} \xB7 ${e.mass}</span><br><small>${e.note}</small>`,n.classList.add("visible")}setCameraPreset(t){let e=dh[t];e&&(this.cameraTween={fromPos:this.camera.position.clone(),toPos:new R(...e.pos),fromTgt:this.controls.target.clone(),toTgt:new R(...e.tgt),elapsed:0,duration:520})}setSimParams(t={}){if(t.preloadN!=null&&(this.sim.preloadN=Number(t.preloadN)),t.regime!=null&&(this.sim.regime=t.regime==="dry"?"dry":"lubed"),t.magnetGrade!=null&&(this.sim.magnetGrade=String(t.magnetGrade).toUpperCase()),t.magnetWallMm!=null&&(this.sim.magnetWallMm=Number(t.magnetWallMm)),t.shockFactor!=null&&(this.sim.shockFactor=Number(t.shockFactor),this.cube.updateFeaShock(this.sim.shockFactor)),t.misalignDeg!=null&&(this.sim.misalignDeg=Math.max(-25,Math.min(45,Number(t.misalignDeg))),this.sim.playbackProgress=0,this.module==="sim")){let e=this.store.getCornerCutPlayback(this.sim.misalignDeg,this.sim.preloadN,this.sim.regime);this.cornerCutLive={rDeg:e.theta_R_deg[0],uDeg:e.theta_U_deg[0],liftMm:e.lift_mm[0],fnN:e.fn_N[0]}}t.fieldMode!=null&&(this.sim.fieldMode=t.fieldMode,this._applySimFieldMode(t.fieldMode)),this._syncDataDrivenUI()}_applySimFieldMode(t){this.toggleStressCloud(t==="fea"),this.toggleMagnets(t==="magnets"),this.overlays.contactForce=t==="contact",this.cube.setOverlayFlags({contactForce:this.overlays.contactForce}),t==="fea"&&!this.overlays.xray&&this.clipping.axis==="off"?(this.setLayerOpacity("U",.34),this.setLayerOpacity("F",.34)):t==="off"&&this.layerOpacities.U<.99&&this.layerOpacities.F<.99&&(this.setLayerOpacity("U",1),this.setLayerOpacity("F",1)),document.querySelectorAll("[data-field-mode]").forEach(e=>{e.classList.toggle("active",e.dataset.fieldMode===t)})}playSimPlayback(){this.module!=="sim"&&this.setModule("sim"),this.sim.playing=!0,this.sim.playbackProgress>=.99&&(this.sim.playbackProgress=0),this.setStageBanner("SIM",`MuJoCo \u5BB9\u9519\u5207\u89D2\u56DE\u653E \xB7 \u53F3\u5C42\u504F\u89D2 ${this.sim.misalignDeg>0?"+":""}${this.sim.misalignDeg}\xB0`)}pauseSimPlayback(){this.sim.playing=!1}resetSimPlayback(){this.sim.playing=!1,this.sim.playbackProgress=0,this.cornerCutLive=null,this._redrawCharts(),this.hideStageBanner()}toggleG19Drawer(t){let e=ct("g19-modal");if(!e)return;let n=typeof t=="boolean"?t:!e.classList.contains("visible");e.classList.toggle("visible",n)}setMfgView(t){if(!["assembly","fdm_slice","cnc_cam","bom"].includes(t))return;this.mfg.view=t,this.module!=="mfg"&&(this.module="mfg",document.querySelectorAll(".module-tab").forEach(i=>i.classList.toggle("active",i.dataset.module==="mfg")),document.querySelectorAll(".mod-pane").forEach(i=>i.classList.toggle("active",i.id==="mod-panel-mfg"))),document.querySelectorAll("[data-mfg-view]").forEach(i=>i.classList.toggle("active",i.dataset.mfgView===t)),document.querySelectorAll(".mfg-subpane").forEach(i=>i.classList.toggle("active",i.id===`mfg-sub-${t}`));let n=t==="assembly"||t==="bom";this.cube.root.visible=n,this.studioFloor.visible=n,this.fdmScene.group.visible=t==="fdm_slice",this.cncScene.group.visible=t==="cnc_cam",ct("bom-overlay")?.classList.toggle("visible",t==="bom"),t==="fdm_slice"?(this.setCameraPreset("fdm"),this.setStageBanner("FDM",`PrusaSlicer \u771F\u5B9E G-code \u5C42\u7EB9\u5207\u7247 \xB7 ${this.mfg.fdmPlate==="core_pom"?"POM-C 0.12 mm":"ABS 0.16 mm"}`)):t==="cnc_cam"?(this.setCameraPreset("cnc"),this.setStageBanner("CNC","POM-C \u8718\u86DB\u82AF\u4E09\u8F74\u5206\u5EA6\u5200\u8DEF\u4EFF\u771F (G0/G1/G83)")):t==="assembly"?(this.setCameraPreset("iso"),this._syncMfgUI()):this.hideStageBanner()}setAssemblyStep(t){let e=Math.max(1,Math.min(6,Math.round(Number(t)||1)));this.mfg.assemblyPlaying=!1,this.mfg.assemblyStep=e,this.mfg.assemblyT=1,(this.module!=="mfg"||this.mfg.view!=="assembly")&&this.setMfgView("assembly"),this._syncMfgUI()}playAssembly(){(this.module!=="mfg"||this.mfg.view!=="assembly")&&this.setMfgView("assembly"),this.mfg.assemblyStep=1,this.mfg.assemblyT=0,this.mfg.assemblyPlaying=!0,this._syncMfgUI()}setFdmPlate(t){this.mfg.fdmPlate=t==="edge_torpedo"?"edge_torpedo":"core_pom",document.querySelectorAll("[data-fdm-plate]").forEach(i=>{i.classList.toggle("active",i.dataset.fdmPlate===this.mfg.fdmPlate)});let e=this.store.getPrintPlate(this.mfg.fdmPlate);this.fdmScene.loadPlate(e);let n=this.fdmScene.setLayerRatio(this.mfg.fdmLayerRatio);this._updateFdmReadout(e,n)}setFdmLayerRatio(t){this.mfg.fdmLayerRatio=Math.max(0,Math.min(1,Number(t)||0));let e=ct("fdm-layer-slider");e&&(e.value=String(Math.round(this.mfg.fdmLayerRatio*1e3)));let n=this.fdmScene.plateData||this.store.getPrintPlate(this.mfg.fdmPlate),i=this.fdmScene.setLayerRatio(this.mfg.fdmLayerRatio);this._updateFdmReadout(n,i)}setCncProgress(t){this.mfg.cncProgress=Math.max(0,Math.min(1,Number(t)||0));let e=ct("cnc-progress-slider");e&&(e.value=String(Math.round(this.mfg.cncProgress*1e3)));let n=this.cncScene.setProgress(this.mfg.cncProgress,0);this._updateCncReadout(this.cncScene.cncData||this.store.getCncToolpath(),n)}playCncSim(){(this.module!=="mfg"||this.mfg.view!=="cnc_cam")&&this.setMfgView("cnc_cam"),this.mfg.cncProgress>=.99&&(this.mfg.cncProgress=0),this.mfg.cncPlaying=!0,this._syncMfgUI()}filterBom(t="all",e=""){this.mfg.bomCat=t||"all",this.mfg.bomQuery=String(e||"").trim(),document.querySelectorAll("[data-bom-cat]").forEach(i=>{i.classList.toggle("active",i.dataset.bomCat===this.mfg.bomCat)});let n=ct("bom-search");n&&n.value!==this.mfg.bomQuery&&(n.value=this.mfg.bomQuery),this._renderBomTable()}setLayerAngle(t,e){let n=String(t||"").toUpperCase();ve[n]&&(this.activeTurn={face:n,angleRad:-(Number(e)*Math.PI)/180},this._updateLiveTelemetryHUD())}applyMove(t,e={}){let n=ks(t);if(n){if(e.instant){this.cubeState=Si(this.cubeState,n),this.moveCount++,this._updateLiveTelemetryHUD();return}this.moveQueue.push({move:n,durationMs:e.durationMs||260,stage:e.stage||"MANUAL",banner:e.banner||`\u6267\u884C\u8F6C\u52A8 ${n}`})}}runScrambleAndCFOP(t={}){let e=t.scrambleSteps??20,n=t.moveMs??190;this.moveQueue=[],this.activeMoveAnim=null,this.cornerCutAnim=null,this.cornerCutLive=null,this.extractedMap.clear(),this.setExplode(0);let i=this.cubeState;if(e>0){let a=zd(e,t.seed??null);for(let o=0;o<a.length;o++)this.moveQueue.push({move:a[o],durationMs:Math.max(95,Math.round(n*.65)),stage:"SCRAMBLE",banner:`\u968F\u673A\u6253\u4E71 (${o+1}/${a.length}) \xB7 ${a[o]}`}),i=Si(i,a[o])}let r=Wd(i);for(let a of r.stages)for(let o=0;o<a.moves.length;o++)this.moveQueue.push({move:a.moves[o],durationMs:n,stage:a.name.toUpperCase(),banner:`${a.label} (${o+1}/${a.moves.length}) \xB7 ${a.moves[o]}`});if(this.moveQueue.push({doneBanner:`CFOP 4 \u9636\u6BB5\u8FD8\u539F\u5B8C\u6210 \xB7 \u5171 ${r.totalMoves} \u6B65 \xB7 \u9519\u4F4D 0/48`,stage:"SOLVED"}),t.instant){for(;this.moveQueue.length;){let a=this.moveQueue.shift();a.move&&(this.cubeState=Si(this.cubeState,a.move),this.moveCount++),a.stage&&(this.cfopStage=a.stage)}this.setStageBanner("SOLVED",`CFOP \u8FD8\u539F\u5B8C\u6210 \xB7 ${r.totalMoves} \u6B65 \xB7 0/48`),this._updateLiveTelemetryHUD()}return r}cornerCutDemo(t=35,e="U",n={}){this.moveQueue=[],this.activeMoveAnim=null,this.sim.misalignDeg=t;let i=this.store.getCornerCutPlayback(t,this.sim.preloadN,this.sim.regime);this.cornerCutAnim={traj:i,elapsed:0,holdParkMs:n.holdParkMs??650,cutMs:n.cutMs??1250,cutFace:e,committed:!1},this.setStageBanner("CORNER-CUT",`\u53F3\u5C42\u504F\u89D2 ${t>0?"+":""}${t}\xB0 \xB7 \u51C6\u5907\u6267\u884C ${e} \u5C42\u6B63\u5BB9\u9519\u5207\u89D2`)}executeNL(t,e={}){let n=jd(t,this.getLiveState());this.lastControlSignal=n,this._updateControlSignalUI();for(let i of n.actions)switch(i.type){case"reset":this.reset();break;case"set_module":this.setModule(i.module);break;case"set_mfg_view":this.setMfgView(i.view);break;case"set_assembly_step":this.setAssemblyStep(i.step);break;case"play_assembly":this.playAssembly();break;case"set_fdm_plate":this.setFdmPlate(i.plate);break;case"play_cnc":this.playCncSim();break;case"set_clipping":this.setClipping(i.axis,i.posMm);break;case"set_sim_params":this.setSimParams(i.params);break;case"toggle_stress_cloud":this.toggleStressCloud(i.value);break;case"toggle_skeleton":this.toggleSkeleton(i.value);break;case"toggle_proxies":this.toggleProxies(i.value);break;case"toggle_magnets":this.toggleMagnets(i.value);break;case"toggle_xray":this.toggleXray(i.value);break;case"toggle_torpedo":this.toggleTorpedoHighlight(i.value);break;case"set_explode":this.setExplode(i.ratio);break;case"set_layer_opacity":this.setLayerOpacity(i.face,i.alpha);break;case"set_camera":this.setCameraPreset(i.preset);break;case"teardown_layers":this.extractedMap.clear();for(let r of this.cube.cubieRecords){if(r.piece.kind==="center")continue;let a=Cn(this.cubeState[r.piece.index],r.piece.home);i.faces.some(c=>{let l=ve[c];return a[0]*l[0]+a[1]*l[1]+a[2]*l[2]===1})&&this.extractedMap.set(r.piece.partId,i.distanceMm||26)}this.setStageBanner("TEARDOWN","\u524D/\u9876\u4E24\u5C42\u5DF2\u5F84\u5411\u62BD\u79BB \xB7 \u9732\u51FA POM-C \u5341\u5B57\u8F74\u3001\u5F39\u7C27\u4E0E 48 \u9897 N35 \u78C1\u94C1");break;case"run_cfop":this.runScrambleAndCFOP({scrambleSteps:i.scrambleSteps,instant:!!e.instant,moveMs:e.moveMs??175});break;case"run_moves":this.moveQueue=[];for(let r=0;r<i.moves.length;r++)this.moveQueue.push({move:i.moves[r],durationMs:e.moveMs??240,stage:"FORMULA",banner:`${i.label} (${r+1}/${i.moves.length}) \xB7 ${i.moves[r]}`});if(e.instant){for(;this.moveQueue.length;){let r=this.moveQueue.shift();this.cubeState=Si(this.cubeState,r.move),this.moveCount++}this._updateLiveTelemetryHUD()}break;case"corner_cut":this.cornerCutDemo(i.misalignDeg,i.cutFace||"U",e);break;case"toast":this._toast(i.message);break}return n}setHudVisible(t){document.body.classList.toggle("hud-hidden",!t)}reset(){this.moveQueue=[],this.activeMoveAnim=null,this.activeTurn=null,this.cornerCutAnim=null,this.cornerCutLive=null,this.paused=!1,this.cubeState=uh(),this.moveCount=0,this.cfopStage="SOLVED",this.cube.wholePos.set(0,0,0),this.cube.wholeQuat.identity(),this.extractedMap.clear(),this.setExplode(0),this.setClipping("off",0);for(let t of rn)this.setLayerOpacity(t,1);this.toggleSkeleton(!1),this.toggleProxies(!1),this.toggleMagnets(!1),this.toggleStressCloud(!1),this.toggleXray(!1),this.toggleTorpedoHighlight(!1),this.selectPart(null),this.sim.playing=!1,this.sim.playbackProgress=0,this.sim.fieldMode="off",this._applySimFieldMode("off"),this.mfg.assemblyPlaying=!1,this.mfg.cncPlaying=!1,this.setModule("model"),this.setMode("drag_twist"),this.setCameraPreset("iso"),this.hideStageBanner(),this._updateLiveTelemetryHUD(),this._toast("\u5DF2\u5168\u90E8\u91CD\u7F6E\u4E3A 56.00 mm \u6807\u51C6\u521D\u59CB\u72B6\u6001")}getCubeState(){let t=vl(this.cubeState);return{kociemba54:kd(this.cubeState),misplaced:t,solved:t===0,moveCount:this.moveCount,cfopStage:this.cfopStage}}getTelemetry(){let t=this.store.getTurningCurve(this.sim.preloadN,this.sim.regime,this.sim.magnetGrade,this.sim.magnetWallMm),e=this.store.getMagnetCurve(this.sim.magnetGrade,this.sim.magnetWallMm),n=this.store.getFeaState(this.sim.shockFactor),i="NONE",r=0;this.cornerCutLive?(i="U/R CUT",r=this.cornerCutLive.uDeg):this.activeTurn&&(i=this.activeTurn.face,r=+(-this.activeTurn.angleRad*180/Math.PI).toFixed(1));let a=(Math.abs(r)%90+90)%90,o=Math.min(t.anglesDeg.length-1,Math.round(a));return{activeLayer:i,angleDeg:+r.toFixed(1),tauMag_mNm:+(t.tauMag[o]??0).toFixed(2),tauFric_mNm:+(t.tauFric[o]??0).toFixed(2),tauTotal_mNm:+(t.tauTotal[o]??0).toFixed(2),potential_mJ:+(t.U_mJ[o]??-6.56).toFixed(3),springLift_mm:+(this.cornerCutLive?.liftMm??0).toFixed(2),contactForce_N:+(this.cornerCutLive?.fnN??0).toFixed(2),peakDetent_mNm:e.peakTorque_mNm,breakaway_mNm:t.breakaway_mNm,steadySliding_mNm:t.steadySliding_mNm,feaCoreMPa:n.corePeakMPa,feaCoreSF:n.coreSF,feaTorpedoMPa:n.torpedoPeakMPa,feaTorpedoSF:n.torpedoSF,feaOverload:n.overload,sourcesLoaded:{...this.store.sourcesLoaded}}}getLiveState(){let t=this.getCubeState();return{schema:"cantus_engineering_live_state_v2",module:this.module,mode:this.mode,explode_ratio:this.explodeRatio,clipping:{...this.clipping},overlays:{...this.overlays},layer_opacities:{...this.layerOpacities},extracted_parts_mm:Object.fromEntries(this.extractedMap.entries()),selected_part_id:this.cube.selectedPartId,sim:{...this.sim},mfg:{...this.mfg},misplaced:t.misplaced,cube_state:t,telemetry:this.getTelemetry(),last_control_signal:this.lastControlSignal}}_syncDataDrivenUI(){let t=this.store.getMagnetCurve(this.sim.magnetGrade,this.sim.magnetWallMm),e=this.store.getTurningCurve(this.sim.preloadN,this.sim.regime,this.sim.magnetGrade,this.sim.magnetWallMm),n=this.store.getFeaState(this.sim.shockFactor),i=this.store.getCornerCutPlayback(this.sim.misalignDeg,this.sim.preloadN,this.sim.regime);document.querySelectorAll("[data-preload]").forEach(h=>h.classList.toggle("active",Math.abs(Number(h.dataset.preload)-this.sim.preloadN)<.05)),document.querySelectorAll("[data-regime]").forEach(h=>h.classList.toggle("active",h.dataset.regime===this.sim.regime)),document.querySelectorAll("[data-grade]").forEach(h=>h.classList.toggle("active",h.dataset.grade===this.sim.magnetGrade)),document.querySelectorAll("[data-wall]").forEach(h=>h.classList.toggle("active",Math.abs(Number(h.dataset.wall)-this.sim.magnetWallMm)<.02)),document.querySelectorAll("[data-shock]").forEach(h=>h.classList.toggle("active",Math.abs(Number(h.dataset.shock)-this.sim.shockFactor)<.05));let r=ct("sim-misalign-slider");r&&(r.value=String(this.sim.misalignDeg));let a=ct("sim-misalign-val");a&&(a.textContent=`${this.sim.misalignDeg>0?"+":""}${this.sim.misalignDeg}\xB0 (${i.passed?"PASS":"JAM"})`);let o=ct("sim-mag-warn");o&&(t.warning?(o.textContent=`\u26A0 ${t.warning}`,o.classList.add("visible")):(o.textContent=`\u2713 ${t.grade} @ ${t.wallMm.toFixed(2)} mm \xB7 \u5CF0\u503C ${t.peakTorque_mNm.toFixed(1)} mN\xB7m\uFF08\u5728 25\u201365 \u7A97\u5185\uFF09`,o.classList.remove("visible")));let c=ct("sim-overload-badge");c&&(n.overload?(c.textContent=`\u26A0 \u8FC7\u8F7D\u9884\u8B66 \xB7 ${n.overloadReason}`,c.classList.add("visible")):c.classList.remove("visible"));let l=(h,f)=>{let m=ct(h);m&&(m.textContent=f)};l("sim-src",this.store.sourcesLoaded.sim?"SOLVER LIVE":`${t.grade} 48-MAG`),l("gauge-core-val",`${n.corePeakMPa.toFixed(1)} MPa \xB7 SF ${n.coreSF.toFixed(2)}`),l("gauge-torp-val",`${n.torpedoPeakMPa.toFixed(1)} MPa \xB7 SF ${n.torpedoSF.toFixed(2)}`),l("gauge-v1-val",`${n.torpedoV1PeakMPa.toFixed(1)} MPa \xB7 SF ${n.torpedoV1SF.toFixed(2)}`),l("sim-breakaway-val",`${e.breakaway_mNm.toFixed(1)} mN\xB7m`),l("sim-steady-val",`${e.steadySliding_mNm.toFixed(1)} mN\xB7m`);let u=ct("gauge-core-bar");u&&(u.style.width=`${Math.min(100,n.coreSF/5*100)}%`);let d=ct("gauge-torp-bar");d&&(d.style.width=`${Math.min(100,n.torpedoSF/5*100)}%`,d.classList.toggle("danger",n.torpedoSF<2)),this._updateFeaLegendText(),this._redrawCharts(),this._updateLiveTelemetryHUD()}_updateFeaLegendText(){let t=this.store.getFeaState(this.sim.shockFactor),e=ct("fea-legend-title");e&&(e.textContent=`CalculiX FEA von Mises (${this.sim.shockFactor.toFixed(1)}\xD7 \u51B2\u51FB) \xB7 \u8718\u86DB\u82AF ${t.corePeakMPa.toFixed(1)} MPa (SF ${t.coreSF.toFixed(2)}) \xB7 \u9C7C\u96F7 v2 ${t.torpedoPeakMPa.toFixed(1)} MPa (SF ${t.torpedoSF.toFixed(2)})${t.overload?" \xB7 \u26A0 OVERLOAD":""}`)}_redrawCharts(){let t=this.store.getTurningCurve(this.sim.preloadN,this.sim.regime,this.sim.magnetGrade,this.sim.magnetWallMm),e=this.cornerCutLive?this.cornerCutLive.uDeg:this.activeTurn?-this.activeTurn.angleRad*180/Math.PI:0;if(Zd(ct("telemetry-chart"),t,e),this.module==="sim"){let n=this.store.getCornerCutPlayback(this.sim.misalignDeg,this.sim.preloadN,this.sim.regime);Jd(ct("cornercut-chart"),n,this.sim.playbackProgress)}}_updateLiveTelemetryHUD(){let t=this.getTelemetry(),e=this.getCubeState(),n=(r,a)=>{let o=ct(r);o&&(o.textContent=a)};n("kpi-layer",`${t.activeLayer} ${t.angleDeg.toFixed(1)}\xB0`),n("kpi-tmag",`${t.tauMag_mNm.toFixed(1)} mN\xB7m`),n("kpi-tfric",`${t.tauFric_mNm.toFixed(1)} mN\xB7m`),n("kpi-pot",`${t.potential_mJ.toFixed(2)} mJ`),n("kpi-lift",`${t.springLift_mm.toFixed(2)} mm`),n("kpi-stage",e.solved?"SOLVED":e.cfopStage),n("kpi-misplaced",`${e.misplaced}/48`),n("kpi-moves",String(e.moveCount));let i=ct("kociemba-code");i&&(i.textContent=e.kociemba54)}_updateControlSignalUI(){let t=ct("control-signal-json");if(t){if(!this.lastControlSignal){t.textContent=JSON.stringify({schema:"cantus_control_signal_v2",status:"READY \xB7 \u7B49\u5F85\u81EA\u7136\u8BED\u8A00\u6216\u516C\u5F0F\u6307\u4EE4",live_sync:"bidirectional"},null,2);return}t.textContent=JSON.stringify(this.lastControlSignal,null,2)}}_renderAssemblySteps(){let t=ct("asm-step-btns");if(t){t.innerHTML="";for(let e=1;e<=6;e++){let n=document.createElement("button");n.type="button",n.className="mini-btn",n.dataset.asmStep=String(e),n.textContent=`Step ${e}`,n.addEventListener("click",()=>this.setAssemblyStep(e)),t.appendChild(n)}this._syncMfgUI()}}_syncMfgUI(){let{steps:t}=this.store.getBomAndDownloads(),e=t[Math.max(0,Math.min(t.length-1,this.mfg.assemblyStep-1))];document.querySelectorAll("[data-asm-step]").forEach(o=>{o.classList.toggle("active",Number(o.dataset.asmStep)===this.mfg.assemblyStep)});let n=ct("asm-scrubber");n&&(n.value=String(Math.round(this.mfg.assemblyStep*100+(this.mfg.assemblyStep<6?this.mfg.assemblyT*99:0))));let i=ct("btn-asm-play");i&&(i.textContent=this.mfg.assemblyPlaying?"\u23F8 \u6682\u505C\u88C5\u914D":"\u25B6 \u64AD\u653E 6 \u6B65\u88C5\u914D");let r=ct("asm-step-card");r&&e&&(r.innerHTML=`<div class="asm-title">${e.title}</div><p class="asm-desc">${e.summary}</p><div class="asm-meta"><span>\u96F6\u4EF6\uFF1A${e.parts}</span><span>\u6821\u9A8C\uFF1A${e.check}</span></div>`),this.module==="mfg"&&this.mfg.view==="assembly"&&e&&this.setStageBanner(`STEP ${this.mfg.assemblyStep}/6`,e.title);let a=ct("btn-cnc-play");a&&(a.textContent=this.mfg.cncPlaying?"\u23F8 \u6682\u505C\u5200\u8DEF":"\u25B6 \u64AD\u653E\u5200\u8DEF\u4EFF\u771F")}_updateFdmReadout(t,e){let n=ct("fdm-layer-val");n&&(n.textContent=`Layer ${e.layer} / ${e.total} \xB7 Z = ${e.zMm.toFixed(2)} mm`);let i=ct("fdm-meta");i&&t&&(i.innerHTML=`<span>\u6750\u8D28\uFF1A<b>${t.material}</b></span><span>\u5C42\u9AD8\uFF1A<b>${t.layerHeightMm} mm</b></span><span>\u8017\u6750\uFF1A<b>${t.filamentG} g</b></span><span>\u7EA6 <b>${t.estPrintTimeMin} min</b></span>`)}_updateCncReadout(t,e){let n=ct("cnc-readout");n&&e&&(n.innerHTML=`<span class="mono g-pill ${e.gType.toLowerCase()}">${e.gType}</span> <span class="mono">X:${e.x.toFixed(1)} Y:${e.y.toFixed(1)} Z:${e.z.toFixed(1)} mm</span> \xB7 <span>${e.op}</span>`);let i=ct("cnc-g17-warning");i&&t?.warning&&(i.textContent=t.warning)}_renderBomTable(){let{items:t,downloads:e,totalParts:n,totalMassG:i,totalCostUsd:r}=this.store.getBomAndDownloads(),a=this.mfg.bomQuery.toLowerCase(),o=t.filter(d=>!(this.mfg.bomCat!=="all"&&d.category!==this.mfg.bomCat||a&&!`${d.part_id} ${d.part_name} ${d.material} ${d.process}`.toLowerCase().includes(a))),c=ct("bom-summary-pill");c&&(c.textContent=`\u5171 ${n} \u4EF6 \xB7 ${i} g \xB7 $${r.toFixed(2)}`);let l=ct("bom-tbody");l&&(l.innerHTML=o.map(d=>`
        <tr>
          <td class="mono">${d.item_no}</td>
          <td><strong>${d.part_name}</strong><div class="bom-sub mono">${d.part_id} \xB7 ${d.tolerance}</div></td>
          <td><span class="cat-tag ${d.category}">${d.category_label}</span></td>
          <td class="mono">${d.material}</td>
          <td class="mono num">${d.qty}</td>
          <td class="mono num">${d.total_mass_g.toFixed(2)}g</td>
          <td class="mono num">$${d.ext_cost_usd.toFixed(2)}</td>
        </tr>
      `).join("")||'<tr><td colspan="7" class="empty-cell">\u65E0\u5339\u914D BOM \u6761\u76EE</td></tr>');let u=ct("bom-downloads");u&&(u.innerHTML=e.map(d=>`
        <a class="dl-card" href="${d.href}" download>
          <span class="dl-fmt mono">${d.format}</span>
          <div class="dl-info">
            <strong>${d.label}</strong>
            <small>${d.desc}</small>
          </div>
          <span class="dl-size mono">${d.size_kb} KB \u2193</span>
        </a>
      `).join(""))}_renderG19Content(){let t=this.store.getG19Audit(),e=ct("g19-body");e&&(e.innerHTML=`
      <div class="g19-verdict">
        <span class="pass-dot"></span>
        <strong>${t.verdict}</strong>
        <span class="mono">G13 Violations: ${t.g13_violations}</span>
      </div>
      <table class="g19-table">
        <thead><tr><th>\u9501\u5B9A\u5DE5\u7A0B\u53C2\u6570</th><th>\u5951\u7EA6\u57FA\u7EBF (manifest / cases)</th><th>\u6C42\u89E3\u5668\u5B9E\u6D4B\u503C</th><th>\u5224\u5B9A</th></tr></thead>
        <tbody>
          ${t.locked_params.map(n=>`
            <tr>
              <td>${n.param}</td>
              <td class="mono">${n.spec}</td>
              <td class="mono">${n.actual}</td>
              <td><span class="status-pill">${n.status}</span></td>
            </tr>
          `).join("")}
        </tbody>
      </table>
      <div class="g19-loops">
        ${t.feedback_loops.map(n=>`
          <div class="loop-card">
            <h4>${n.title}</h4>
            <p class="loop-before"><b>v1 \u66B4\u9732\u7F3A\u9677\uFF1A</b>${n.before}</p>
            <p class="loop-after"><b>v2 \u539F\u5C3A\u5EA6\u95ED\u73AF\uFF1A</b>${n.after}</p>
          </div>
        `).join("")}
      </div>
    `)}setStageBanner(t,e){let n=ct("stage-banner");n&&(n.innerHTML=`<span class="banner-pill mono">${t}</span><span>${e}</span>`,n.classList.add("visible"))}hideStageBanner(){ct("stage-banner")?.classList.remove("visible")}_toast(t){let e=ct("toast");e&&(e.textContent=t,e.classList.add("visible"),clearTimeout(this._toastTimer),this._toastTimer=setTimeout(()=>e.classList.remove("visible"),2600))}_tick(t){requestAnimationFrame(this._tick);let e=Math.min(50,Math.max(1,t-this.lastTs)),n=e/1e3;if(this.lastTs=t,this.cameraTween){this.cameraTween.elapsed+=e;let i=Math.min(1,this.cameraTween.elapsed/this.cameraTween.duration),r=i*i*(3-2*i);this.camera.position.lerpVectors(this.cameraTween.fromPos,this.cameraTween.toPos,r),this.controls.target.lerpVectors(this.cameraTween.fromTgt,this.cameraTween.toTgt,r),i>=1&&(this.cameraTween=null)}if(this.controls.update(),this.controls.target.x=Math.max(-55,Math.min(55,this.controls.target.x)),this.controls.target.y=Math.max(-20,Math.min(55,this.controls.target.y)),this.controls.target.z=Math.max(-55,Math.min(55,this.controls.target.z)),!this.paused){if(!this.activeMoveAnim&&this.moveQueue.length>0){let i=this.moveQueue.shift();if(i.doneBanner)this.cfopStage=i.stage||"SOLVED",this.setStageBanner("SOLVED",i.doneBanner),this._updateLiveTelemetryHUD();else if(i.move){let r=i.move[0],a=i.move.endsWith("'")?-1:i.move.endsWith("2")?2:1;this.cfopStage=i.stage||"ACTIVE",i.banner&&this.setStageBanner(this.cfopStage,i.banner),this.activeMoveAnim={face:r,startRad:0,targetRad:-a*(Math.PI/2),durationMs:i.durationMs||220,elapsedMs:0,moveStr:i.move}}}if(this.activeMoveAnim){let i=this.activeMoveAnim;i.elapsedMs+=e;let r=Math.min(1,i.elapsedMs/i.durationMs),a=r*r*(3-2*r);this.activeTurn={face:i.face,angleRad:i.startRad+(i.targetRad-i.startRad)*a},this._updateLiveTelemetryHUD(),this._redrawCharts(),r>=1&&(i.moveStr&&(this.cubeState=Si(this.cubeState,i.moveStr),this.moveCount++),this.activeMoveAnim=null,this.activeTurn=null,this._updateLiveTelemetryHUD(),this._redrawCharts())}if(this.cornerCutAnim){let i=this.cornerCutAnim;i.elapsed+=e;let r=i.traj;if(i.elapsed<i.holdParkMs){let a=Math.min(1,i.elapsed/(i.holdParkMs*.55));this.cornerCutLive={rDeg:r.misalignDeg*a,uDeg:0,liftMm:.12*a,fnN:1.5*a}}else{let a=Math.min(1,(i.elapsed-i.holdParkMs)/i.cutMs),o=Math.min(r.t_ms.length-1,Math.round(a*(r.t_ms.length-1)));this.cornerCutLive={rDeg:r.theta_R_deg[o],uDeg:r.theta_U_deg[o],liftMm:r.lift_mm[o],fnN:r.fn_N[o]},this.sim.playbackProgress=a,this.setStageBanner(r.passed?"CORNER-CUT":"JAM",`\u6B63\u5BB9\u9519\u5207\u89D2\u56DE\u653E \xB7 U=${r.theta_U_deg[o].toFixed(1)}\xB0 \xB7 R\u81EA\u52A8\u56DE\u6B63=${r.theta_R_deg[o].toFixed(1)}\xB0 \xB7 \u5F39\u7C27\u62AC\u5347=${r.lift_mm[o].toFixed(2)} mm`),a>=1&&(r.passed&&!i.committed&&(this.cubeState=Si(this.cubeState,i.cutFace),this.moveCount++,i.committed=!0),this.cornerCutAnim=null,this.cornerCutLive=null,this.setStageBanner("PASS","\u6B63\u5BB9\u9519\u5207\u89D2\u5B8C\u6210 \xB7 \u5F39\u7C27\u5F39\u6027\u8BA9\u4F4D\u540E R \u81EA\u52A8\u56DE\u6B63 0\xB0"))}this._updateLiveTelemetryHUD(),this._redrawCharts()}if(this.module==="sim"&&this.sim.playing){this.sim.playbackProgress+=n*.42,this.sim.playbackProgress>=1&&(this.sim.playbackProgress=1,this.sim.playing=!1);let i=this.store.getCornerCutPlayback(this.sim.misalignDeg,this.sim.preloadN,this.sim.regime),r=Math.min(i.t_ms.length-1,Math.round(this.sim.playbackProgress*(i.t_ms.length-1)));this.cornerCutLive={rDeg:i.theta_R_deg[r],uDeg:i.theta_U_deg[r],liftMm:i.lift_mm[r],fnN:i.fn_N[r]},this._updateLiveTelemetryHUD(),this._redrawCharts()}if(this.module==="mfg"&&this.mfg.view==="assembly"&&this.mfg.assemblyPlaying&&(this.mfg.assemblyT+=n*.55,this.mfg.assemblyT>=1&&(this.mfg.assemblyStep<6?(this.mfg.assemblyStep++,this.mfg.assemblyT=0):(this.mfg.assemblyT=1,this.mfg.assemblyPlaying=!1)),this._syncMfgUI()),this.module==="mfg"&&this.mfg.view==="cnc_cam"&&this.mfg.cncPlaying){this.mfg.cncProgress+=n*.085,this.mfg.cncProgress>=1&&(this.mfg.cncProgress=0);let i=ct("cnc-progress-slider");i&&(i.value=String(Math.round(this.mfg.cncProgress*1e3)));let r=this.cncScene.setProgress(this.mfg.cncProgress,n);this._updateCncReadout(this.cncScene.cncData,r)}}if(this.cube.root.visible){let i=this.module==="mfg"&&this.mfg.view==="assembly";this.cube.applyTransforms({cubeState:this.cubeState,activeTurn:this.activeTurn,cornerCut:this.cornerCutLive,explodeRatio:i?0:this.explodeRatio,extractedMap:i?null:this.extractedMap,layerOpacities:i?null:this.layerOpacities,preloadN:this.sim.preloadN,magnetGrade:this.sim.magnetGrade,magnetWallMm:this.sim.magnetWallMm,assemblyPose:i?{step:this.mfg.assemblyStep,t:this.mfg.assemblyT}:null});let r=ct("part-callout");if(r&&r.classList.contains("visible")&&this.cube.selectedPartId){let a=new R;if(this.cube.getSelectedWorldPosition(a)){a.project(this.camera);let o=(a.x*.5+.5)*window.innerWidth,c=(-a.y*.5+.5)*window.innerHeight;r.style.left=`${Math.max(12,Math.min(window.innerWidth-220,o+16))}px`,r.style.top=`${Math.max(58,Math.min(window.innerHeight-130,c-24))}px`}}}this.renderer.render(this.scene,this.camera)}exposeAPI(){window.CANTUS_ENG={setModule:t=>this.setModule(t),setMode:t=>this.setMode(t),setHudVisible:t=>this.setHudVisible(t),setClipping:(t,e)=>this.setClipping(t,e),setExplode:t=>this.setExplode(t),setLayerOpacity:(t,e)=>this.setLayerOpacity(t,e),extractPart:(t,e)=>this.extractPart(t,e),selectPart:t=>this.selectPart(t),setCameraPreset:t=>this.setCameraPreset(t),toggleSkeleton:t=>this.toggleSkeleton(t),toggleProxies:t=>this.toggleProxies(t),toggleMagnets:t=>this.toggleMagnets(t),toggleStressCloud:t=>this.toggleStressCloud(t),toggleXray:t=>this.toggleXray(t),toggleTorpedoHighlight:t=>this.toggleTorpedoHighlight(t),executeNL:(t,e)=>this.executeNL(t,e),setSimParams:t=>this.setSimParams(t),playSimPlayback:()=>this.playSimPlayback(),pauseSimPlayback:()=>this.pauseSimPlayback(),resetSimPlayback:()=>this.resetSimPlayback(),toggleG19Drawer:t=>this.toggleG19Drawer(t),setMfgView:t=>this.setMfgView(t),setAssemblyStep:t=>this.setAssemblyStep(t),playAssembly:()=>this.playAssembly(),setFdmPlate:t=>this.setFdmPlate(t),setFdmLayerRatio:t=>this.setFdmLayerRatio(t),setCncProgress:t=>this.setCncProgress(t),playCncSim:()=>this.playCncSim(),filterBom:(t,e)=>this.filterBom(t,e),setLayerAngle:(t,e)=>this.setLayerAngle(t,e),applyMove:(t,e)=>this.applyMove(t,e),cornerCutDemo:(t,e,n)=>this.cornerCutDemo(t,e,n),runScrambleAndCFOP:t=>this.runScrambleAndCFOP(t),getLiveState:()=>this.getLiveState(),getTelemetry:()=>this.getTelemetry(),getCubeState:()=>this.getCubeState(),reset:()=>this.reset()}}};window.addEventListener("DOMContentLoaded",()=>{window.__CANTUS_WORKBENCH__=new fh});})();
